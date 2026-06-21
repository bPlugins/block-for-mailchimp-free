import { createRoot } from "react-dom";

import "./style.scss";
import Style from "./Style";
import Forms from "./Forms";
import escapeHTML from './escapeHTML';

// MailChimp Directory
document.addEventListener("DOMContentLoaded", () => {
  const allBlockDirectory = document.querySelectorAll(".wp-block-mcb-mailchimp");
  allBlockDirectory.forEach((directory) => {
    // S-10: Wrap JSON.parse in try/catch to prevent frontend crash on malformed data
    let attributes;
    try {
      attributes = JSON.parse(directory?.dataset?.attributes);
    } catch (e) {
      // eslint-disable-next-line no-console
      console.error('MCB: Invalid block data', e);
      return;
    }
    const isPremium = Boolean(directory?.dataset?.mcbpipecheck ?? false);

    createRoot(directory).render(
      <>
        <RenderLayout attributes={attributes} id={directory?.id} isPremium={isPremium} />
      </>
    );

    directory?.removeAttribute("data-attributes");
  });
});


export const RenderLayout = ({ attributes, id, isPremium }) => {

  const { elements, content, config, theme, layout } = attributes;
  const { placement } = layout;
  const { audienceId } = config;


  if (!audienceId) {
    return <span></span>;
  }

  return <>
    <Style attributes={attributes} id={id} />

    <Forms attributes={attributes} isPremium={isPremium}>
      {elements.title && content.title.length > 0 && <h2 dangerouslySetInnerHTML={{ __html: escapeHTML(content?.title) }} />}

      {((theme !== 'form7' && placement !== "floating-top") && elements.desc && content.desc.length > 0) && <p dangerouslySetInnerHTML={{ __html: escapeHTML(content?.desc) }} />}

    </Forms></>

}