const path = require('path');
const defaultConfig = require('@wordpress/scripts/config/webpack.config');
const ESLintPlugin = require('eslint-webpack-plugin');
const ScopeBplCssPlugin = require('./tools/scope-bpl-css');

// The shared bpl-tools library sits next to this plugin (see "Build from source" in readme.txt); BPL_TOOLS_PATH can point elsewhere.
const bplTools = process.env.BPL_TOOLS_PATH || path.resolve(__dirname, '../bpl-tools');

const plugins = defaultConfig.plugins.filter(p => {
	if (Object.values(p).length === 2 && Object.values(p)?.[1]['filename'] && Object.values(p)?.[1]['filename'] === '[name]-rtl.css') {
		return false;
	}
	return true;
});

module.exports = {
	...defaultConfig,
	entry: {
		...defaultConfig.entry(),
		'admin-dashboard': './src/admin/dashboard.js',
	},
	resolve: {
		...defaultConfig.resolve,
		// Packages imported by bpl-tools come from this plugin's own node_modules (pinned by package-lock.json), so bpl-tools needs no install.
		modules: [path.resolve(__dirname, 'node_modules'), 'node_modules'],
		alias: {
			...defaultConfig.resolve?.alias,
			'bpl-tools': bplTools
		}
	},
	module: {
		...defaultConfig.module,
		rules: [
			...defaultConfig.module.rules,
			{
				// bpl-tools strings get this plugin's text domain at build time (the shared library is not changed).
				test: /\.js$/,
				include: bplTools,
				enforce: 'pre',
				use: [path.resolve(__dirname, 'tools/i18n-domain-loader.js')]
			}
		]
	},
	plugins: [
		...plugins,
		new ESLintPlugin(),
		// bpl-tools' global editor rules (spacing utilities, canvas width) are limited to this plugin's own UI.
		new ScopeBplCssPlugin(['index.css'])
	],
	optimization: {}
};
