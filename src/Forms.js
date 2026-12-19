
import { useState } from 'react';
import { __ } from '@wordpress/i18n';
import AllForms from './Components/AllForms';
import { closeIcon } from './utils/icons';
import { freePlacement, freeTheme } from './utils/functions';

// Localized by PHP; pages cached before 1.1.20 still carry the old name.
const formData = () => window.bpbfmFormData || window.mcbData || {};

const Forms = ({ attributes, children }) => {

	const { elements, content, placeholder, message, config, layout, popupBtn } = attributes;
	const theme = freeTheme(attributes?.theme);
	const placement = freePlacement(layout?.placement);
	const { audienceId, endpoint_url, sig } = config;

	const [email, setEmail] = useState("");
	const [fName, setFName] = useState("");
	const [lName, setLName] = useState("");
	const [loading, setLoading] = useState();
	const [showNotice, setShowNotice] = useState();
	const [localMessage, setLocalMessage] = useState();
	const [emailValid, setEmailValid] = useState();
	const [classAddDisable, setClassAddDisable] = useState(true);

	const [isOpen, setIsOpen] = useState(false);

	const closeModal = () => setIsOpen(false);

	// B-05: More permissive email regex — supports TLDs >3 chars, plus addressing, etc.
	const ValidateEmail = (input) => {
		const validRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
		if (input.match(validRegex)) {
			setEmailValid(true);
			setClassAddDisable(true);
		} else {
			setEmailValid(false);
			setClassAddDisable(false);
		}
	};

	// Fetch the data
	const handleFormData = async () => {
		try {
			setLoading(true);
			const { ajaxUrl, nonce } = formData();
			const res = await fetch(ajaxUrl, {
				method: 'POST',
				headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
				body: new URLSearchParams({
					action: 'bpbfm_submit_form',
					nonce,
					audienceId,
					sig: sig || '',
					email,
					fName,
					lName,
					endpoint_url: endpoint_url || ''
				})
			});
			setLoading(false);

			const response = await res.json();
			statusCheck(response.status);

			setClassAddDisable(true);
			setShowNotice(true);
			setTimeout(() => {
				setShowNotice(false);
			}, 3000);
		} catch (error) {
			// P-03: Silenced in production
		}
	};

	const globalProps = { child: children, classAddDisable, elements, fName, setFName, lName, setLName, email, setEmail, placeholder, ValidateEmail, content, handleFormData, emailValid, loading, showNotice, message: localMessage };

	const statusCheck = (status) => {
		if (status === "subscribed") {
			setLocalMessage(<p className='success'>{message?.success}</p>);
			setEmail("");
			setFName("");
			setLName("");
			setClassAddDisable(false);
			setEmailValid(true);
		} else if (status === 400) {
			setLocalMessage(<p className='error'>{message?.error}</p>);
		} else if (status === 404) {
			setLocalMessage(<p className='error'>{__('Audience Id Not Found!', 'block-for-mailchimp')}</p>);
		} else if (status === 502) {
			setLocalMessage(<p className='error'>{__('Invalid API Key!', 'block-for-mailchimp')}</p>);
		} else if (status === 403) {
			setLocalMessage(<p className='error'>{__('This form could not be sent. Please reload the page and try again.', 'block-for-mailchimp')}</p>);
		} else if (status === 510) {
			setLocalMessage(<p className='error'>{__('Audience ID Required!', 'block-for-mailchimp')}</p>);
		} else {
			setLocalMessage(<p className='error'>{__('Invalid API Key!', 'block-for-mailchimp')}</p>);
		}
	};

	return (
		<div className={`mcbMailChimp ${theme}`}>
			{placement === "modal" ? (
				<div className='popupBtnArea'>
					<button className='popupBtn' onClick={() => setIsOpen(true)}>
						{popupBtn?.text}
					</button>
				</div>
			) : (
				<AllForms theme={theme} globalProps={globalProps} attributes={attributes} />
			)}
			{isOpen && (
				<Modal setIsOpen={closeModal} attributes={attributes}>
					<AllForms theme={theme} globalProps={globalProps} attributes={attributes} />
				</Modal>
			)}
		</div>
	);
};

export default Forms;

export const Modal = ({ children, setIsOpen, attributes }) => {
	const { closeBtn } = attributes;
	const { colors } = closeBtn;

	return (
		<div
			className='modalArea modalAreaNatural'
			onClick={(e) => {
				if (e.target.classList.contains('modalArea')) {
					setIsOpen();
				}
			}}
		>
			<div className="allForms">
				<div className="closeIcon" onClick={() => setIsOpen()}>
					{closeIcon(colors?.color)}
				</div>
				{children}
			</div>
		</div>
	);
};
