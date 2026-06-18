
import { useState } from '@wordpress/element';

import { InspectorControls } from '@wordpress/block-editor';
import { TabPanel } from '@wordpress/components';


import { tabController } from './utils/functions';
import options from './utils/options';

const { generalStyleTabs } = options;

import General from './Components/Backend/Settings/General/General';
import Style from './Components/Backend/Settings/Style/Style';


const Settings = ({ attributes, setAttributes, audienceOpt, updateObject }) => {
	const { config, elements, content, message, placeholder, theme, icon, iconBG, titleTypo, titleColor, descTypo, descColor, formBG, formPadding, formBorder, fieldTypo, fieldColors, fieldPadding, fieldBorder, fieldMargin, btnTypo, btnColors, btnHovColors, btnPadding, btnBorder, messageColors, messageTypo, themeWidth, themeAlign, popupBtn, form4LeftImage, brandLogo, inputLabel, layout, closeBtn, titleMargin, descMargin, btnMargin, modal, imgArea } = attributes;

	const [themeWidthDevice, setThemeWidthDevice] = useState('desktop');
	const [isProModalOpen, setIsProModalOpen] = useState(false);
	const isPremium = Boolean(mcbpipecheck ?? false);

	// General Props
	const generalProps = { isPremium, setIsProModalOpen, setAttributes, updateObject, audienceOpt, config, elements, content, message, placeholder, theme, themeWidth, themeAlign, popupBtn, brandLogo, inputLabel, layout, themeWidthDevice, setThemeWidthDevice };

	// Style Props
	const styleProps = { themeWidthDevice, setThemeWidthDevice, updateObject, isPremium, setIsProModalOpen, setAttributes, elements, theme, icon, iconBG, titleTypo, titleColor, descTypo, descColor, formBG, formPadding, formBorder, fieldTypo, fieldColors, fieldPadding, fieldBorder, fieldMargin, btnTypo, btnColors, btnHovColors, btnPadding, btnBorder, messageColors, messageTypo, popupBtn, form4LeftImage, inputLabel, layout, closeBtn, titleMargin, descMargin, btnMargin, modal, imgArea }

	return <>
		<InspectorControls>
			<TabPanel className='bPlTabPanel mcbTabPanel' activeClass='activeTab' tabs={generalStyleTabs} onSelect={() => tabController()}>{tab => <>
				{'general' === tab.name && <>
					<General {...generalProps} />
				</>}

				{'style' === tab.name && <>
					<Style {...styleProps} />
				</>}
			</>}</TabPanel>
		</InspectorControls>
	</>;
};
export default Settings;