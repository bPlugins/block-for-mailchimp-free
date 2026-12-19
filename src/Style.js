

import { getBoxValue, cssVal } from './utils/functions';

import { getBackgroundCSS, getBorderCSS, getColorsCSS, getTypoCSS } from 'bpl-tools/utils/getCSS';
const Style = ({ attributes, id }) => {
	const { iconBG, icon, titleTypo, titleColor, descTypo, descColor, formBG, formPadding, formBorder, fieldTypo, fieldColors, fieldPadding, fieldBorder, fieldMargin, btnTypo, btnColors, btnHovColors, btnPadding, btnBorder, messageColors, messageTypo, themeWidth, themeAlign, popupBtn, closeBtn, titleMargin, descMargin, btnMargin, modal } = attributes;

	const { colors } = closeBtn;
	const size = parseInt(closeBtn?.size, 10) || 40;
	const iconSize = Math.ceil(size / 1.4);

	const mainEle = `#${id}`;

	const formElement = `${mainEle} .mcbMailChimp .form`;
	const popupBtnEle = `${mainEle} .mcbMailChimp`;

	return <style dangerouslySetInnerHTML={{
		__html: `

		${getTypoCSS('', popupBtn?.typo)?.googleFontLink}
		${getTypoCSS('', titleTypo)?.googleFontLink}
		${getTypoCSS('', descTypo)?.googleFontLink}
		${getTypoCSS('', fieldTypo)?.googleFontLink}
		${getTypoCSS('', btnTypo)?.googleFontLink}
		${getTypoCSS('', messageTypo)?.googleFontLink}
		${getTypoCSS(`${popupBtnEle} .popupBtn`, popupBtn?.typo)?.styles}
		${getTypoCSS(`${formElement} h2`, titleTypo)?.styles}
		${getTypoCSS(`${formElement} p`, descTypo)?.styles}
		${getTypoCSS(`${formElement} input::placeholder`, fieldTypo)?.styles}
		${getTypoCSS(`${formElement} input`, fieldTypo)?.styles}
		${getTypoCSS(`${formElement} .submitBtn button`, btnTypo)?.styles}
		${getTypoCSS(`${formElement} .noticeElement > p`, messageTypo)?.styles}

		${mainEle}:not(.alignfull) {
			width:100%;
		}

		${popupBtnEle} .popupBtn {
			${getColorsCSS(popupBtn?.colors)};
			${getBorderCSS(popupBtn?.border)};
			padding: ${getBoxValue(popupBtn?.padding)};
		}

		${popupBtnEle} .popupBtn:hover {
			${getColorsCSS(popupBtn?.hoverColors)};
		}

		${mainEle} {
			justify-content:${cssVal(themeAlign?.desktop)}; 
		}

		${mainEle} .mcbMailChimp{
			width: ${cssVal(themeWidth?.desktop)};
		}

		@media (max-width: 768px) { 
			${mainEle}{
				justify-content:${cssVal(themeAlign?.tablet)};
			}
		}

		@media (max-width: 768px) {
			${mainEle} .mcbMailChimp{
				width:${cssVal(themeWidth?.tablet)};
			}
		}

		@media (max-width: 576px) {
			${mainEle}{
				justify-content:${cssVal(themeAlign?.mobile)};
			}
		}

		@media (max-width: 576px) {
			${mainEle} .mcbMailChimp{
				width:${cssVal(themeWidth?.mobile)};
			}
		}	

		${mainEle} .form1 .iconElement .icon {
			${getBackgroundCSS(iconBG)};
		}

		${mainEle} .form1 .iconElement .icon::after {
			border-color:${cssVal(icon?.color)};
		}

		${popupBtnEle}.default .form, ${popupBtnEle}.form1 .form, ${popupBtnEle}.form2 .form, ${popupBtnEle}.form3 .form{
			${getBackgroundCSS(formBG)};
			padding: ${getBoxValue(formPadding)};
			${getBorderCSS(formBorder)};
		}

		${formElement} .noticeElement .success{
			color:${cssVal(messageColors?.success)};
		}

		${formElement} .noticeElement .error{
			color:${cssVal(messageColors?.error)};
		}

		${formElement} h2{
			color:${cssVal(titleColor)};
			margin:${getBoxValue(titleMargin)};
		}

		${formElement} p{
			color:${cssVal(descColor)};
			margin:${getBoxValue(descMargin)};
		}

		${formElement} .noticeElement p {
			margin-top: 15px;
		}

		${formElement} input::placeholder {
			${getColorsCSS(fieldColors)};
		}

		${formElement} input[type="text"], ${formElement} input[type="email"]{
			${getColorsCSS(fieldColors)};
			padding:${getBoxValue(fieldPadding)};
			${getBorderCSS(fieldBorder)};
			margin:${getBoxValue(fieldMargin)};
			
		}

		${formElement} .submitBtn button {
			${getColorsCSS(btnColors)};
			padding:${getBoxValue(btnPadding)};
			${getBorderCSS(btnBorder)};
		}

		${formElement} .submitBtn {
			margin:${getBoxValue(btnMargin)};
		}

		${formElement} .submitBtn button:hover {
			${getColorsCSS(btnHovColors)};
			opacity:0.9;
		}

		${mainEle} .form2 .form .submitBtn button {
			border-top-left-radius: 0px;
			border-bottom-left-radius: 0px;
		}

		@media all and (max-width: 575px) {
			${mainEle} .form2 .form .submitBtn button {
				${getBorderCSS(btnBorder)};
			}
		 }

		${formElement} .submitBtn .loader{
			${getBorderCSS(btnBorder)};
		}

		${formElement} .submitBtn .disable {
			opacity:0.7;
			pointer-events: none;
		}

		${popupBtnEle} .modalArea .allForms .closeIcon {
			${getColorsCSS(colors)};
			width:${size}px;
			height:${size}px;
		}

		${popupBtnEle} .modalArea .allForms .closeIcon svg{
			width: ${iconSize}px;
			height: ${iconSize}px;
		}

		${popupBtnEle} .modalArea.modalAreaNatural .allForms {
			width:${cssVal(modal?.width?.desktop)};
		}

		@media (max-width: 768px) {
			${popupBtnEle} .modalArea.modalAreaNatural .allForms {
				width:${cssVal(modal?.width?.tablet)};
			}
		}

		${popupBtnEle} .popupBtnArea {
			justify-content:${cssVal(popupBtn?.align)}
		}

		@media (max-width: 576px) {
			${popupBtnEle} .modalArea.modalAreaNatural .allForms {
				width:${cssVal(modal?.width?.mobile)};
			}
		}

		
		`.replace(/\s+/g, ' ')
	}} />;
}
export default Style;