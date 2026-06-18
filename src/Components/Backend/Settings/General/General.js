import { __ } from '@wordpress/i18n';
import { PanelBody, TextControl, ToggleControl, SelectControl, __experimentalUnitControl as UnitControl, RangeControl, __experimentalNumberControl as NumberControl, PanelRow } from '@wordpress/components';

import { Label, HelpPanel, BtnGroup, InlineDetailMediaUpload, Notice } from '../../../../../../bpl-tools/Components';
import { BControlPro, SelectControlPro } from '../../../../../../bpl-tools/ProControls';
import options, { aligns, cacheTypeOpt, placementOpt } from '../../../../utils/options';
import { perUnit, pxUnit } from '../../../../../../bpl-tools/utils/options';
import { BDevice } from '../../../../../../bpl-tools/Components/Deprecated';
import { checkTheme, checkLayout } from '../../../../utils/functions';
import { notice } from '../../../../utils/icons';


const General = ({ isPremium, setIsProModalOpen, setAttributes, updateObject, audienceOpt, config, elements, content, message, placeholder, theme, themeWidth, themeAlign, popupBtn, brandLogo, inputLabel, layout, themeWidthDevice, setThemeWidthDevice }) => {

    const { placement, popupTimeOut, cacheTimeType, cacheTime } = layout;

    return <>
        <HelpPanel slug="block-for-mailchimp" docsLink="https://bplugins.com/docs/mailchimp-block" />

        <PanelBody className='bPlPanelBody mcbPanelBody' title={__('Config', 'block-for-mailchimp')} initialOpen={false}>
            <div className='mcbConfigApiKey'>
                <button className='mcbBtn' onClick={() => {
                    wp.data.dispatch('core/edit-post').openGeneralSidebar('mcb-mailchimp/mcb-mailchimp');
                }} >{__('Connection', 'block-for-mailchimp')}</button>
            </div>
            <SelectControl className='' label={__('Select Audience', 'block-for-mailchimp')} options={[{ label: 'Select', value: '' }, ...audienceOpt]} value={config?.audienceId} onChange={(val) => { setAttributes({ config: { ...config, audienceId: val } }); }} />
        </PanelBody>

        <PanelBody className="bPlPanelBody" title={__('Elements', 'block-for-mailchimp')} initialOpen={false}>

            {('form1' === theme || 'form2' === theme) && <ToggleControl className='mt10' label={__('Icon', 'block-for-mailchimp')} checked={elements?.icon} onChange={(val) => updateObject('elements', 'icon', val)} />}

            <ToggleControl className='mt10' label={__('Title', 'block-for-mailchimp')} checked={elements?.title} onChange={(val) => updateObject('elements', 'title', val)} />

            {'form7' !== theme && <ToggleControl className='mt10' label={__('Description', 'block-for-mailchimp')} checked={elements?.desc} onChange={(val) => updateObject('elements', 'desc', val)} />}

            {('default' === theme || 'form3' === theme || 'form4' === theme || 'form5' === theme || 'form6' === theme || 'form9' === theme || 'form10' === theme) && <>
                <ToggleControl className='mt10' label={__('First Name', 'block-for-mailchimp')} checked={elements?.fName} onChange={(val) => updateObject('elements', 'fName', val)} />

                <ToggleControl className='mt10' label={__('Last Name', 'block-for-mailchimp')} checked={elements?.lName} onChange={(val) => updateObject('elements', 'lName', val)} />
            </>}

            {
                'form8' === theme && <ToggleControl className='mt10' label={__('Input Label', 'block-for-mailchimp')} checked={inputLabel?.label} onChange={(val) => updateObject('inputLabel', 'label', val)} />
            }

        </PanelBody>

        <PanelBody className="bPlPanelBody" title={__('Layout', 'block-for-mailchimp')} initialOpen={false}>

            <SelectControl labelPosition='left' className="bPlPanelBody mt10" label={__('Placement', 'block-for-mailchimp')} options={placementOpt} value={placement} onChange={val => {
                setAttributes({ layout: { ...layout, placement: val }, ...checkLayout(val, theme) })
            }} />

            <Notice status='premium' isIcon={true}>{__('Placement auto popup, floating top, floating bottom options are available in the Premium version.', 'block-for-mailchimp')}</Notice>
        </PanelBody>

        <PanelBody className='bPlPanelBody' title={__('Button', 'block-for-mailchimp')} initialOpen={false}>
            <TextControl label='' value={content.button} onChange={(val) => setAttributes({ content: { ...content, button: val } })} />
        </PanelBody>

        {
            placement === "modal" && <PanelBody className='bPlPanelBody' title={__('Popup Button', 'block-for-mailchimp')} initialOpen={false}>
                <TextControl label={__('Text', 'block-for-mailchimp')} className='' value={popupBtn?.text} onChange={val => updateObject("popupBtn", "text", val)} />
            </PanelBody>
        }

        <PanelBody className='bPlPanelBody' title={__('Message', 'block-for-mailchimp')} initialOpen={false}>
            <Label className='mt5'>{__('Success', 'block-for-mailchimp')}</Label>
            <TextControl label='' value={message.success} onChange={(val) => { setAttributes({ message: { ...message, success: val } }) }} />

            <Label className='mt5'>{__('Error', 'block-for-mailchimp')}</Label>
            <TextControl label='' value={message?.error} onChange={(val) => { setAttributes({ message: { ...message, error: val } }) }} />
        </PanelBody>

        <PanelBody className='bPlPanelBody' title={__('Placeholder Text', 'block-for-mailchimp')} initialOpen={false}>
            {('default' === theme || 'form3' === theme) && <>

                {elements?.fName && <>
                    <Label className='mt5'>{__('First Name', 'block-for-mailchimp')}</Label>
                    <TextControl label='' value={placeholder?.fName} onChange={(val) => { setAttributes({ placeholder: { ...placeholder, fName: val } }) }} /> </>}

                {elements?.lName && <>
                    <Label className='mt5'>{__('Last Name', 'block-for-mailchimp')}</Label>
                    <TextControl label='' value={placeholder?.lName} onChange={(val) => { setAttributes({ placeholder: { ...placeholder, lName: val } }) }} /></>
                }
            </>}
            <Label className='mt5'>{__('Email', 'block-for-mailchimp')}</Label>
            <TextControl value={placeholder?.email} onChange={(val) => { setAttributes({ placeholder: { ...placeholder, email: val } }) }} />
        </PanelBody>

        <PanelBody className='bPlPanelBody' title={__('Themes', 'block-for-mailchimp')} initialOpen={false}>

            {
                placement !== 'floating-top' && <><SelectControl label={__('Select Theme', 'block-for-mailchimp')} labelPosition="side" value={theme} options={options?.forms} onChange={(val) => { setAttributes({ theme: val, ...checkTheme(val), ...checkLayout(layout?.placement, val) }) }} />
                    <div className="bpNotice"> {notice} Some settings/options will be changed while changing the theme.</div>
                </>
            }

            {
                placement === "normal" && <>

                    {/* Width define option  */}
                    <PanelRow className='m0'>
                        <Label mt='0'>{__('Width:', 'block-for-mailchimp')}</Label>
                        <BDevice device={themeWidthDevice} onChange={val => setThemeWidthDevice(val)} />
                    </PanelRow>

                    <UnitControl value={themeWidth[themeWidthDevice]} onChange={val => { setAttributes({ themeWidth: { ...themeWidth, [themeWidthDevice]: val } }) }} units={[pxUnit(550), perUnit(100)]} isResetValueOnUnitChange={true} />
                    <PanelRow className='m0'>
                        <p></p>
                        <BDevice device={themeWidthDevice} onChange={val => setThemeWidthDevice(val)} />
                    </PanelRow>
                    <PanelRow className='themeAlign m0'>
                        <Label className="m0" mt='0'>{__('Align:', 'block-for-mailchimp')}</Label>
                        <BtnGroup value={themeAlign[themeWidthDevice]} onChange={val => setAttributes({ themeAlign: { ...themeAlign, [themeWidthDevice]: val } })} options={aligns} isIcon={true} />
                    </PanelRow>
                </>
            }

            <Notice status='premium' isIcon={true}>{__('More themes and design options are available in the Premium version.', 'block-for-mailchimp')}</Notice>
        </PanelBody>
    </>

}
export default General;