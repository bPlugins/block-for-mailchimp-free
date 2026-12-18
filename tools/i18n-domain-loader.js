// Build-time changes to the shared bpl-tools library (the library itself is not edited):
// adds this plugin's text domain to translation calls that have none, and removes the Google Fonts URL (this plugin never loads Google Fonts).
const DOMAIN = 'block-for-mailchimp';
const STR = String.raw`'(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*"`;

const singular = new RegExp(String.raw`\b__\(\s*(${STR})\s*\)`, 'g');
const plural = new RegExp(String.raw`\b_n\(\s*(${STR})\s*,\s*(${STR})\s*,\s*([^(),]+(?:\([^()]*\))?)\s*\)`, 'g');

const googleFontsUrl = /`https:\/\/fonts\.googleapis\.com\/[^`]*`/g;

module.exports = function (source) {
	return source
		.replace(singular, `__($1, '${DOMAIN}')`)
		.replace(plural, `_n($1, $2, $3, '${DOMAIN}')`)
		.replace(googleFontsUrl, "''");
};
