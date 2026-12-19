/**
 * Keeps the editor CSS that bpl-tools brings in (bpl-tools/Components/style.scss) from reaching anything but this plugin.
 * The shared library is not changed: its rules are rewritten in this plugin's built CSS only.
 *
 * - Spacing utilities (.mt10, .gap5, ...) and the icon-button rule apply only inside this plugin's own editor UI.
 * - The full-width rule applies only to this plugin's block.
 * - The rule that widened the whole editor canvas is dropped.
 */
const postcss = require('postcss');

// This plugin's editor UI: block settings, Mailchimp sidebar, the block itself and the bpl-tools popovers it opens.
const OWN = ':where(.bpbfmTabPanel, .bpbfmPanelBody, .wp-block-mcb-mailchimp, .bPlDropdownPopover)';
const UTILITY = /^\.(gap|mt|mb|ml|mr)\d+$/;
const DROP = new Set(['.edit-post-visual-editor .editor-styles-wrapper']);
const FULL_ALIGN = /^(\.block-editor-block-list__block|\.wp-block)(\[data-align=["']?full["']?\])$/;

const rewriteSelector = selector => {
	const s = selector.trim();
	if (DROP.has(s)) {
		return null;
	}
	if (UTILITY.test(s) || '.components-button.has-icon .dashicon' === s) {
		return `${OWN} ${s}`;
	}
	const full = s.match(FULL_ALIGN);
	if (full) {
		return `${full[1]}[data-type="mcb/mailchimp"]${full[2]}`;
	}
	return s;
};

const scopeCss = css => {
	const root = postcss.parse(css);
	root.walkRules(rule => {
		if ('atrule' === rule.parent?.type && /keyframes$/i.test(rule.parent.name)) {
			return;
		}
		const selectors = rule.selectors.map(rewriteSelector).filter(Boolean);
		if (!selectors.length) {
			rule.remove();
		} else {
			rule.selectors = selectors;
		}
	});
	return root.toString();
};

class ScopeBplCssPlugin {
	constructor(files) {
		this.files = files;
	}

	apply(compiler) {
		compiler.hooks.thisCompilation.tap('ScopeBplCssPlugin', compilation => {
			const { Compilation, sources } = compiler.webpack;
			compilation.hooks.processAssets.tap({ name: 'ScopeBplCssPlugin', stage: Compilation.PROCESS_ASSETS_STAGE_SUMMARIZE }, assets => {
				Object.keys(assets).filter(file => this.files.includes(file)).forEach(file => {
					compilation.updateAsset(file, new sources.RawSource(scopeCss(assets[file].source().toString())));
				});
			});
		});
	}
}

module.exports = ScopeBplCssPlugin;
module.exports.scopeCss = scopeCss;
