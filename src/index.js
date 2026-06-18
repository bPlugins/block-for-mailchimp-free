import { registerBlockType } from '@wordpress/blocks';

import metadata from './block.json';
import Edit from './Edit';
import './editor.scss';
import './plugin';
import icons from './utils/icons';

registerBlockType(metadata, {
	icon: icons.mailchimp,

	// Build in Functions
	edit: Edit,
	save: () => null
});