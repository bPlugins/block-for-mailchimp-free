
import { useState, useEffect } from 'react';
import { __ } from '@wordpress/i18n';
import { PanelBody, Button } from '@wordpress/components';
import { registerPlugin } from '@wordpress/plugins';
import { PluginSidebar, PluginSidebarMoreMenuItem } from '@wordpress/editor';

import useWPOptionMutation from './hooks/useWPOptionMutation';
import useWPOptionQuery from './hooks/useWPOptionQuery';
import icons from './utils/icons';
import { generateString } from './utils/functions';
import mcb_prompt from './utils/mcbPrompt';

const mcbEvent = new CustomEvent('bpbfmEvent');

const RenderPlugin = () => {

    const [mcbData, setMcbData] = useState({});
    const { accessToken } = mcbData || {};
    const canConnect = !!window.bpbfmEditorData?.canConnect;

    const { data: firstData = {}, fetchData, isLoading: loadingOnGet } = useWPOptionQuery('mcb-email-collect');
    const { isLoading: loadingOnSet, saveData } = useWPOptionMutation('mcb-email-collect', { dataType: 'object' });

    // Get first data
    useEffect(() => {
        if (!loadingOnGet) {
            setMcbData({ ...firstData });
        }
    }, [loadingOnGet]);

    useEffect(() => {
        if (!loadingOnSet) {
            window.dispatchEvent(mcbEvent);
        }
    }, [loadingOnSet]);

    // P-04: Add cleanup function for event listener
    useEffect(() => {
        const handler = () => fetchData();
        window.addEventListener('bpbfmEventOnEdit', handler);
        return () => window.removeEventListener('bpbfmEventOnEdit', handler);
    }, []);

    const unAuthorized = () => {
        setMcbData({ ...mcbData, accessToken: '' });
        saveData({ ...mcbData, accessToken: '' });
    }

    return <>
        <PluginSidebarMoreMenuItem target='bpbfm-mailchimp'>{__('MailChimp', 'block-for-mailchimp')}</PluginSidebarMoreMenuItem>

        <PluginSidebar className='bPlPluginSidebar' name='bpbfm-mailchimp' title={__('MailChimp', 'block-for-mailchimp')}>
            <PanelBody className='bPlPanelBody bpbfmPanelBody' title={__('Connection', 'block-for-mailchimp')} initialOpen={true}>

                <div className='bpbfmAuthorization mt15'>
                    {!canConnect ? <p>{window.bpbfmEditorData?.connection ? __('Mailchimp is connected. Only an administrator can change the connection.', 'block-for-mailchimp') : window.bpbfmEditorData?.connected ? __('Mailchimp is connected. Ask an editor or administrator to choose the audience for this form.', 'block-for-mailchimp') : __('Ask an administrator to connect Mailchimp.', 'block-for-mailchimp')}</p> : accessToken ? <Button onClick={unAuthorized} className="bpbfmAuthBtn">{__('Sign Out', 'block-for-mailchimp')}</Button> : <Button className='bpbfmAuthBtn' onClick={async () => {
                        const state = generateString(15);
                        const url = `https://api.bplugins.com/mailchimp-auth/?state=${encodeURIComponent(state)}`

                        mcb_prompt(url, 670, 520, function () {
                            fetch(window.bpbfmEditorData?.ajaxUrl, {
                                method: 'POST',
                                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                                body: new URLSearchParams({
                                    action: 'bpbfm_get_access_token',
                                    state,
                                    nonce: window.bpbfmEditorData?.accessTokenNonce
                                })
                            }).then(res => res.json()).then((data) => {
                                const access_token = data?.success ? data?.data?.access_token : '';
                                if (!access_token) {
                                    return;
                                }
                                setMcbData({ ...mcbData, key: '', accessToken: access_token });
                                saveData({ ...mcbData, key: '', accessToken: access_token });
                            })
                        });
                    }} >  {__('Sign in with Mailchimp', 'block-for-mailchimp')}</Button>}
                </div>

            </PanelBody>
        </PluginSidebar>
    </>
};

registerPlugin('bpbfm-mailchimp', {
    icon: icons.mailchimp,
    render: RenderPlugin
});