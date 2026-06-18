

import { __ } from '@wordpress/i18n';

export const cacheTypeOpt = [
	{ label: __('Minutes', 'block-for-mailchimp'), value: 'minute' },
	{ label: __('Hours', 'block-for-mailchimp'), value: 'hour' },
	{ label: __('Day', 'block-for-mailchimp'), value: 'day' }
]

export const popupBtnOpt = [
	{ label: __('Left', 'block-for-mailchimp'), value: 'left' },
	{ label: __('Center', 'block-for-mailchimp'), value: 'center' },
	{ label: __('Right', 'block-for-mailchimp'), value: 'right' }
]

export const placementOpt = [
	{ label: __('Normal', 'block-for-mailchimp'), value: 'normal' },
	{ label: __('Modal', 'block-for-mailchimp'), value: 'modal' }
]

export const aligns = [
	{ label: __('Left', 'block-for-mailchimp'), value: 'left', icon: 'editor-alignleft' },
	{ label: __('Center', 'block-for-mailchimp'), value: 'center', icon: 'editor-aligncenter' },
	{ label: __('Right', 'block-for-mailchimp'), value: 'right', icon: 'editor-alignright' }
];

const options = {
	forms: [
		{ label: __('Default', 'block-for-mailchimp'), value: 'default' },
		{ label: __('Theme 1', 'block-for-mailchimp'), value: 'form1' },
		{ label: __('Theme 2', 'block-for-mailchimp'), value: 'form2' },
		{ label: __('Theme 3', 'block-for-mailchimp'), value: 'form3' }
	],

	generalStyleTabs: [
		{ name: 'general', title: __('General', 'block-for-mailchimp') },
		{ name: 'style', title: __('Style', 'block-for-mailchimp') },
		{ name: 'patterns', title: __('Patterns', 'block-for-mailchimp') }
	],

	pxUnit: (def = 0) => ({ value: 'px', label: 'px', default: def }),
	perUnit: (def = 0) => ({ value: '%', label: '%', default: def }),
	emUnit: (def = 0) => ({ value: 'em', label: 'em', default: def }),
	remUnit: (def = 0) => ({ value: 'rem', label: 'rem', default: def }),
	vwUnit: (def = 0) => ({ value: 'vw', label: 'vw', default: def }),
	vhUnit: (def = 0) => ({ value: 'vh', label: 'vh', default: def })
}
export default options;