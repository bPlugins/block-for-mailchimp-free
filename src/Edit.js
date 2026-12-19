
import { withSelect } from "@wordpress/data";
import { __ } from '@wordpress/i18n';
import { useState, useEffect } from '@wordpress/element';
import { produce } from 'immer';
import Settings from './Settings';
import Style from './Style';
import { tabController } from './utils/functions';
import useWPOptionQuery from './hooks/useWPOptionQuery';
import useWPOptionMutation from './hooks/useWPOptionMutation';
import Forms from './Forms';
import icons, { rightIcon } from './utils/icons';
import { SelectControl } from '@wordpress/components';
import { RichText, useBlockProps } from '@wordpress/block-editor';
import ClipBoard from './ClipBoard';

const mcbEvent = new CustomEvent('bpbfmEventOnEdit');

const Edit = props => {
	const blockProps = { ...useBlockProps() }

	const { attributes, setAttributes, clientId, isSelected, CPTType, currentPostId } = props;
	const { elements, content, config } = attributes;
	const { apiKey, audienceId } = config;



	useEffect(() => { clientId && setAttributes({ cId: clientId.substring(0, 10) }); }, [clientId]); // Set & Update clientId to cId

	useEffect(() => tabController(), [isSelected]);

	const [activeIndex, setActiveIndex] = useState(0);
	const [audienceList, setAudienceList] = useState([]);

	const { isLoading: loadingOnSet } = useWPOptionMutation('mcb-email-collect', { dataType: 'object' });
	const { data = {}, fetchData, isLoading } = useWPOptionQuery('mcb-email-collect');
	const { key, accessToken } = data || {};
	// Only administrators can read the saved token or key; for other roles the server says how the site is connected.
	const serverConnection = window.bpbfmEditorData?.connection || '';

	// get Audience Id 
	const getAudienceId = async () => {
		try {
			await fetch(window.bpbfmEditorData?.ajaxUrl, {
				method: 'POST',
				headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
				body: new URLSearchParams({
					action: 'bpbfm_audience_ids',
					nonce: window.bpbfmEditorData?.audienceIdNonce,
					apiKey: key || apiKey || ''
				})
			}).then(res => res.json()).then(data => {
				setAudienceList(data?.success && Array.isArray(data?.data?.lists) ? data.data.lists : []);
			});
		} catch (error) {
			// P-03: Silenced in production
		}
	}

	const getAudienceList = async () => {

		try {
			await fetch(window.bpbfmEditorData?.ajaxUrl, {
				method: 'POST',
				headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
				body: new URLSearchParams({
					action: 'bpbfm_audience_list',
					nonce: window.bpbfmEditorData?.audienceListNonce,
					accessToken: accessToken || ''
				})
			}).then(res => res.json()).then(data => {
				// An expired or revoked token comes back as an error: keep the saved endpoint and show no lists.
				if (!data?.success || !data?.data?.endpoint_url) {
					setAudienceList([]);
					return;
				}

				const endpoint_url = data.data.endpoint_url;
				const { lists } = data.data;
				setAttributes({ config: { ...config, endpoint_url } });
				setAudienceList(lists || []);
			});
		} catch (error) {
			// P-03: Silenced in production
		}
	}

	// P-04: Add cleanup function for event listener
	useEffect(() => {
		const handler = () => fetchData();
		window.addEventListener('bpbfmEvent', handler);
		return () => window.removeEventListener('bpbfmEvent', handler);
	}, [isLoading, key]);

	useEffect(() => {
		if (!loadingOnSet) {
			window.dispatchEvent(mcbEvent);
		}
	}, [loadingOnSet]);

	useEffect(() => {
		if (!loadingOnSet) {
			fetchData();
		}
	}, [loadingOnSet]);

	useEffect(() => {
		if (isLoading) {
			return;
		}
		if (accessToken || (!key?.length && !apiKey?.length && 'oauth' === serverConnection)) {
			getAudienceList();
		} else if (key?.length || apiKey?.length || 'apikey' === serverConnection) {
			getAudienceId();
		}
		else {
			setAudienceList([]);
		}
	}, [accessToken, key, apiKey, isLoading]);

	// Loadding check 
	if (isLoading) {
		return <div className='bpbfmLoading'>{icons.preloader}</div>
	}

	const updateObject = (obj, key, val, otherKey = null) => {
		const newObj = produce(attributes[obj], draft => {
			if (null !== otherKey) {
				draft[key][otherKey] = val;
			} else {
				draft[key] = val;
			}
		});
		setAttributes({ [obj]: newObj });
	}

	const shortcode = `[bpbfm-block id="${currentPostId}"]`;
	if (!accessToken && !key && !serverConnection) {
		return <div className='bpbfmAuthorizationBtn'>
			<div className='buttonAuth'>
				<div className="content" onClick={() => {
					wp.data.dispatch('core/edit-post').openGeneralSidebar('bpbfm-mailchimp/bpbfm-mailchimp');
				}}>
					<div className="text">{__('Configure', 'block-for-mailchimp')}</div>
					<div className="icon">{rightIcon}</div>
				</div>
			</div>
		</div>
	}

	// Audience list 
	const audienceOpt = audienceList?.map((audience) => {
		return { label: audience.name, value: audience.id }
	});

	const condiState = Array.isArray(audienceOpt) ? audienceOpt : [];

	// check Audience Id 
	if (audienceId === '') {
		return <div className='bpbfmAudienceNotice'>
			<h2>{__('You must select an audience', 'block-for-mailchimp')}</h2>
			<SelectControl className='' label={__('Select Audience', 'block-for-mailchimp')} options={[{ label: 'Select', value: '' }, ...condiState]} value={config?.audienceId} onChange={(val) => { setAttributes({ config: { ...config, audienceId: val } }); }} />
		</div>
	}
	const id = `mcbMailChimp-${clientId}`;
	return <div {...blockProps}>
		{CPTType === 'block-for-mailchimp' && <ClipBoard shortcode={shortcode} />}

		<Settings attributes={attributes} setAttributes={setAttributes} clientId={clientId} activeIndex={activeIndex} setActiveIndex={setActiveIndex} audienceList={audienceList} audienceOpt={audienceOpt} updateObject={updateObject} />

		{
			<div id={id}>
				<Style attributes={attributes} id={id} />

				<Forms attributes={attributes} apiKey={key} accessToken={accessToken}>
					{elements?.title && <RichText tagName="h2" className='' value={content?.title} onChange={val => setAttributes({ content: { ...content, title: val } })} placeholder={__('Title Here', 'block-for-mailchimp')} inlineToolbar />}

					{elements?.desc && <RichText tagName="p" className='' value={content?.desc} onChange={val => setAttributes({ content: { ...content, desc: val } })} placeholder={__('Description Here', 'block-for-mailchimp')} inlineToolbar />}
				</Forms>
			</div>
		}
	</div>;
};
export default withSelect((select) => {
	const currentPostId = select('core/editor').getCurrentPostId();
	const CPTType = select('core/editor').getCurrentPostType();
	return {
		currentPostId,
		CPTType
	};
})(Edit);