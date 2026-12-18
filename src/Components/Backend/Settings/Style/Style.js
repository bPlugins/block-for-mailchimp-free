import { produce } from 'immer';
import { __ } from '@wordpress/i18n';
import { PanelBody, SelectControl, __experimentalUnitControl as UnitControl, RangeControl, __experimentalBoxControl as BoxControl, PanelRow } from '@wordpress/components';

import { Label, Background, ColorControl, ColorsControl, Typography, Notice } from 'bpl-tools/Components';
import { BDevice, BorderControl } from 'bpl-tools/Components/Deprecated/';

import { perUnit, pxUnit, emUnit } from 'bpl-tools/utils/options';
import { popupBtnOpt } from '../../../../utils/options';
import { freePlacement } from '../../../../utils/functions';

const Style = ({ themeWidthDevice, setThemeWidthDevice, updateObject, setAttributes, elements, theme, icon, iconBG, titleTypo, titleColor, descTypo, descColor, formBG, formPadding, formBorder, fieldTypo, fieldColors, fieldPadding, fieldBorder, fieldMargin, btnTypo, btnColors, btnHovColors, btnPadding, btnBorder, messageColors, messageTypo, popupBtn, layout, closeBtn, modal }) => {
    const placement = freePlacement(layout?.placement);
    return <>
        <PanelBody className='bPlPanelBody' title={__('Form', 'block-for-mailchimp')} initialOpen={false}>
            <Background className='mb10' label={__('Background:', 'block-for-mailchimp')} value={formBG} onChange={val => setAttributes({ formBG: val })} />

            <BoxControl label={__('Padding', 'block-for-mailchimp')} values={formPadding} onChange={val => setAttributes({ formPadding: val })} resetValues={{ top: '20px', right: '20px', bottom: '20px', left: '20px' }} units={[pxUnit(3), emUnit(2)]} />

            <BorderControl className='' label={__('Border', 'block-for-mailchimp')} value={formBorder}
                onChange={(val) => { setAttributes({ formBorder: val }) }} />

        </PanelBody>

        {(elements?.icon && ('form1' === theme || 'form2' === theme)) &&
            <PanelBody className='bPlPanelBody' title={__('Icon', 'block-for-mailchimp')} initialOpen={false}>
                <Background className='mb10' label={__('Background', 'block-for-mailchimp')} value={iconBG} onChange={val => setAttributes({ iconBG: val })} />

                <ColorControl className='mb10' label={__('Color', 'block-for-mailchimp')} value={icon?.color} onChange={val => setAttributes({ icon: { ...icon, color: val } })} />
            </PanelBody>}

        {elements?.title &&
            <PanelBody className='bPlPanelBody' title={__('Label', 'block-for-mailchimp')} initialOpen={false}>
                <Typography className='mt10' label={__('Typography', 'block-for-mailchimp')} value={titleTypo} onChange={val => setAttributes({ titleTypo: val })} produce={produce} />

                <ColorControl className="mb10" label={__('Color', 'block-for-mailchimp')} value={titleColor} onChange={val => setAttributes({ titleColor: val })} />

                <Notice status='premium' isIcon={true}>{__('Label margin settings are available in the Premium version.', 'block-for-mailchimp')}</Notice>
            </PanelBody>}

        {elements?.desc &&
            <PanelBody className='bPlPanelBody' title={__('Description', 'block-for-mailchimp')} initialOpen={false}>
                <Typography className='mt10' label={__('Typography', 'block-for-mailchimp')} value={descTypo} onChange={val => setAttributes({ descTypo: val })} produce={produce} />

                <ColorControl className="mb10" label={__('Color', 'block-for-mailchimp')} value={descColor} onChange={val => setAttributes({ descColor: val })} />

                <Notice status='premium' isIcon={true}>{__('Description margin settings are available in the Premium version.', 'block-for-mailchimp')}</Notice>
            </PanelBody>}


        <PanelBody className='bPlPanelBody' title={__('Input', 'block-for-mailchimp')} initialOpen={false}>

            <Typography className='mt10' label={__('Typography', 'block-for-mailchimp')} value={fieldTypo} onChange={val => setAttributes({ fieldTypo: val })} produce={produce} />

            <ColorsControl className='mb15' label={__('Colors', 'block-for-mailchimp')} value={fieldColors} onChange={val => setAttributes({ fieldColors: val })} defaults={{ color: '#fff', bg: '#000' }} />

            <BoxControl label={__('Padding', 'block-for-mailchimp')} values={fieldPadding} onChange={val => setAttributes({ fieldPadding: val })} resetValues={{ top: 0, right: 0, bottom: 0, left: 0 }} units={[pxUnit(3), emUnit(2)]} />

            <BorderControl className='mb15' label={__('Border', 'block-for-mailchimp')} value={fieldBorder}
                onChange={(val) => { setAttributes({ fieldBorder: val }) }} />

            <BoxControl label={__('Margin', 'block-for-mailchimp')} values={fieldMargin} onChange={val => setAttributes({ fieldMargin: val })} resetValues={{ top: 0, right: 0, bottom: '10px', left: 0 }} units={[pxUnit(3), emUnit(2)]} />
        </PanelBody>



        <PanelBody className='bPlPanelBody' title={__('Button', 'block-for-mailchimp')} initialOpen={false}>
            <Typography className='mt10' label={__('Typography', 'block-for-mailchimp')} value={btnTypo} onChange={val => setAttributes({ btnTypo: val })} produce={produce} />

            <ColorsControl className='' label={__('Colors', 'block-for-mailchimp')} value={btnColors} onChange={val => setAttributes({ btnColors: val })} />

            <ColorsControl className='mb10' label={__('Hovers Colors', 'block-for-mailchimp')} value={btnHovColors} onChange={val => setAttributes({ btnHovColors: val })} />

            <BoxControl label={__('Padding', 'block-for-mailchimp')} values={btnPadding} onChange={val => setAttributes({ btnPadding: val })} resetValues={{ top: 0, right: 0, bottom: 0, left: 0 }} units={[pxUnit(3), emUnit(2)]} />

            <BorderControl className='mt10 mb10' label={__('Border', 'block-for-mailchimp')} value={btnBorder}
                onChange={(val) => { setAttributes({ btnBorder: val }) }} />

            <Notice status='premium' isIcon={true}>{__('Button margin settings are available in the Premium version.', 'block-for-mailchimp')}</Notice>
        </PanelBody>

        <PanelBody className='bPlPanelBody' title={__('Message', 'block-for-mailchimp')} initialOpen={false}>

            <Typography className='mt10' label={__('Typography', 'block-for-mailchimp')} value={messageTypo} onChange={val => setAttributes({ messageTypo: val })} produce={produce} />

            <ColorControl label={__('Success', 'block-for-mailchimp')} value={messageColors?.success} onChange={(val) => { setAttributes({ messageColors: { ...messageColors, success: val } }) }} />

            <ColorControl label={__('Error', 'block-for-mailchimp')} value={messageColors?.error} onChange={(val) => { setAttributes({ messageColors: { ...messageColors, error: val } }) }} />

        </PanelBody>

        {
            placement === "modal" &&
            <PanelBody className='bPlPanelBody' title={__('Modal', 'block-for-mailchimp')} initialOpen={false}>

                <PanelRow className='m0'>
                    <Label mt='0'>{__('Width:', 'block-for-mailchimp')}</Label>
                    <BDevice device={themeWidthDevice} onChange={val => setThemeWidthDevice(val)} />
                </PanelRow>

                <UnitControl value={modal?.width[themeWidthDevice]} onChange={val => {
                    setAttributes({ modal: { ...modal, width: { ...modal?.width, [themeWidthDevice]: val } } })
                }} units={[pxUnit(400), perUnit(21)]} isResetValueOnUnitChange={true} />
            </PanelBody>
        }

        {placement === "modal" && <PanelBody className='bPlPanelBody' title={__('Popup Button', 'block-for-mailchimp')} initialOpen={false}>

            <SelectControl labelPosition='left' className='mb10' label={__('Align', 'block-for-mailchimp')} options={popupBtnOpt} value={popupBtn?.align} onChange={val => updateObject('popupBtn', 'align', val)} />

            <Typography className='mt10' label={__('Typography', 'block-for-mailchimp')} value={popupBtn?.typo} onChange={val => updateObject("popupBtn", "typo", val)} produce={produce} />

            <ColorsControl className='mb15' label={__('Colors', 'block-for-mailchimp')} value={popupBtn?.colors} onChange={val => updateObject("popupBtn", "colors", val)} defaults={{ color: '#000', bg: '#fff' }} produce={produce} />

            <ColorsControl className='mb15' label={__('Hover Colors', 'block-for-mailchimp')} value={popupBtn?.hoverColors} onChange={val => updateObject("popupBtn", "hoverColors", val)} defaults={{ color: '#fff', bg: '#000' }} produce={produce} />

            <BoxControl label={__('Padding', 'block-for-mailchimp')} values={popupBtn?.padding} onChange={val => updateObject("popupBtn", "padding", val)} resetValues={{ top: 0, right: 0, bottom: 0, left: 0 }} units={[pxUnit(3), emUnit(2)]} produce={produce} />

            <BorderControl className='' label={__('Border', 'block-for-mailchimp')} value={popupBtn?.border}
                onChange={(val) => updateObject("popupBtn", "border", val)} produce={produce} />
        </PanelBody>}

        {placement !== "normal" && <PanelBody className='bPlPanelBody' title={__('Close Icon', 'block-for-mailchimp')} initialOpen={false}>
            <RangeControl className='mt5' label={__('Size', 'block-for-mailchimp')} value={closeBtn?.size}
                onChange={(val) => updateObject('closeBtn', 'size', val)} />

            <ColorsControl className='mt10' label={__('Colors', 'block-for-mailchimp')} value={closeBtn?.colors}
                onChange={val => updateObject('closeBtn', 'colors', val)} defaults={{ color: '#fff', bg: '#000' }} />
        </PanelBody>}
    </>
}
export default Style;