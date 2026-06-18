import { createRoot } from "react-dom";

import "./style.scss";
import Style from "./Style";
import Forms from "./Forms";
import escapeHTML from './escapeHTML';

// MailChimp Directory
document.addEventListener("DOMContentLoaded", () => {
  const allBlockDirectory = document.querySelectorAll(".wp-block-mcb-mailchimp");
  allBlockDirectory.forEach((directory) => {
    const attributes = JSON.parse(directory?.dataset?.attributes);
    const isPremium = Boolean(directory?.dataset?.mcbpipecheck ?? false);
    // const dataInfo = directory?.dataset?.mcbinfo || "{}";

    // if (!key && !apiKey || !audienceId) {
    // 	return <span> </span>
    // }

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