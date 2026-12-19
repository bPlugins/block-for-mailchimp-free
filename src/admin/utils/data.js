import { __ } from '@wordpress/i18n';
import { elementorTabIcon, gutenbergTabIcon, phpTabIcon, shortcodeTabIcon } from './icons';
import logo from '../images/logo.svg';

const slug = 'block-for-mailchimp';

export const dashboardInfo = (info) => {
    const { version, adminUrl } = info;

    return {
        name: 'Block for Mailchimp',
        displayName: 'Block for Mailchimp – Add Email Subscription Forms and Collect Leads',
        description: __('Add a custom email newsletter or subscription form to your WordPress site and connect it with Mailchimp to quickly grow your audience.', 'block-for-mailchimp'),
        slug,
        version,
        isPremium: false,
        hasPro: false,
        displayOurPlugins: true,
        // Bundled with the plugin: the dashboard requests no image from another server.
        media: {
            logo
        },
        pages: {
            org: `https://wordpress.org/plugins/${slug}/`,
            docs: 'https://bplugins.com/docs/mailchimp-block/',
            pricing: 'https://bplugins.com/products/mailchimp-block/#pricing',
        },
        adminUrl
    }
}

const demo = (title, url, isPro = false) => ({ icon: '', title: isPro ? `${title} (Pro)` : title, url });

// Each demo opens on bplugins.com in a new tab.
export const demoInfo = {
    allInOneLabel: 'See All Demos',
    allInOneLink: 'https://bplugins.com/products/mailchimp-block/#demos',

    demos: [
        demo('Default', 'https://b-slider.bplugins.com/demo/mailchimp-block-default/'),
        demo('Theme 1', 'https://b-slider.bplugins.com/demo/mailchimp-block-formone/'),
        demo('Theme 2', 'https://b-slider.bplugins.com/demo/mailchimp-block-form-two/'),
        demo('Theme 3', 'https://b-slider.bplugins.com/demo/mailchimp-block-form-three/'),
        demo('Theme 1 Customize', 'https://b-slider.bplugins.com/demo/theme-1-customize/'),
        demo('Theme 2 Customize', 'https://b-slider.bplugins.com/demo/theme-2-customize/'),
        demo('Theme 4', 'https://b-slider.bplugins.com/demo/mailchimp-block-form-four/', true),
        demo('Theme 5', 'https://b-slider.bplugins.com/demo/mailchimp-block-form-five/', true),
        demo('Theme 5 Customize', 'https://b-slider.bplugins.com/demo/theme-5-customize/', true),
        demo('Theme 6', 'https://b-slider.bplugins.com/demo/theme-6/', true),
        demo('Theme 7', 'https://b-slider.bplugins.com/demo/mailchimp-block-theme-7/', true),
        demo('Theme 8', 'https://b-slider.bplugins.com/demo/theme-8/', true),
        demo('Theme 9 Customize', 'https://b-slider.bplugins.com/demo/mailchimp-block-theme-9-customize/', true),
        demo('Theme 10 Customize', 'https://b-slider.bplugins.com/demo/theme-10-customize/', true),
        demo('Floating Top', 'https://b-slider.bplugins.com/demo/floating-top/', true)
    ]
}

export const welcomeInfo = (adminUrl) => ({
    keywords: ['Default', 'Theme1', 'Theme2', 'Theme3'],
    keywordsLabel: 'Choose a theme',
    gettingStarted: {
        tabs: [
            {
                key: 'gutenberg',
                label: 'Gutenberg',
                icon: gutenbergTabIcon,
                steps: [
                    {
                        num: 1,
                        title: 'Add the block for mailchimp',
                        body: 'Open the block editor on any post or page. Click the <strong>+</strong> icon in the top-left corner or type <strong>/block-for-mailchimp</strong> to find and insert the block for mailchimp block.',
                        link: { url: `${adminUrl}post-new.php`, label: 'Open Editor' }
                    },
                    {
                        num: 2,
                        title: 'Select Audience Id',
                        body: 'Choose your preferred audience id to configure your form.'
                    },

                    {
                        num: 3,
                        title: 'Publish',
                        body: 'Once everything is configured, click Publish. Make sure you have entered the <strong>Audience ID</strong>.'
                    }
                ]
            },
            {
                key: 'shortcode',
                label: 'ShortCode',
                icon: shortcodeTabIcon,
                steps: [
                    {
                        num: 1,
                        title: 'Create a Form',
                        body: 'Go to <strong>Mailchimp &rsaquo; Add New</strong> in your WordPress admin.',
                        link: { url: `${adminUrl}edit.php?post_type=block-for-mailchimp`, label: 'Mailchimp Forms' }
                    },
                    {
                        num: 2,
                        title: 'Select Audience Id',
                        body: 'Choose your preferred audience id to configure your form.'
                    },
                    {
                        num: 3,
                        title: 'Publish & Copy the Shortcode',
                        body: 'Publish the post. Return to the Mailchimp forms list — the shortcode <code>[bpbfm-block id=2404]</code> is shown in the list table. Click it to copy to clipboard.'
                    },
                    {
                        num: 4,
                        title: 'Paste Anywhere',
                        body: 'Paste the copied shortcode (e.g. <code>[bpbfm-block id=2404]</code>) into any post, page, widget area, or block using the <strong>Shortcode</strong> block.'
                    }
                ]
            },
            {
                key: 'elementor',
                label: 'Elementor',
                icon: elementorTabIcon,
                steps: [
                    {
                        num: 1,
                        title: 'Create a ShortCode',
                        body: 'Go to <strong>Mailchimp &rsaquo; Add New</strong>, configure the form, then publish. Note the shortcode from the list table.',
                        link: { url: `${adminUrl}edit.php?post_type=block-for-mailchimp`, label: 'Mailchimp Forms' }
                    },
                    {
                        num: 2,
                        title: 'Add a Shortcode Widget',
                        body: 'Open the Elementor editor on any page. Search for the <strong>Shortcode</strong> widget and drag it to your desired location on the canvas.'
                    },
                    {
                        num: 3,
                        title: 'Enter & Preview',
                        body: 'Type <code>[bpbfm-block id=2404]</code> into the widget\'s Shortcode field (replace <em>YOUR_ID</em> with your actual post ID) and click <strong>Preview</strong> to see the form.'
                    }
                ]
            },
            {
                key: 'php',
                label: 'Theme / PHP',
                icon: phpTabIcon,
                steps: [
                    {
                        num: 1,
                        title: 'Create a ShortCode',
                        body: 'Go to <strong>Mailchimp &rsaquo; Add New</strong>, configure the form, then publish. Note the post ID shown in the list table.',
                        link: { url: `${adminUrl}edit.php?post_type=block-for-mailchimp`, label: 'Mailchimp Forms' }
                    },
                    {
                        num: 2,
                        title: 'Open Your Template',
                        body: 'Open the theme template file where you want to display the form — for example <code>single.php</code>, <code>page.php</code>, or a custom template part.'
                    },
                    {
                        num: 3,
                        title: 'Render via do_shortcode',
                        body: 'Add <code>&lt;?php echo do_shortcode(\'[bpbfm-block id=YOUR_ID]\'); ?&gt;</code> in your template (replace <em>YOUR_ID</em> with your actual post ID) to render the block on the front end.'
                    }
                ]
            }
        ]
    },

    limit: 6,
    loadMoreLabel: 'View More Changelogs',
    changelogs: [
        {
            version: '1.1.21 - 19 December, 2026',
            type: 'fix',
            list: ['<strong>Fix</strong>Full-width forms now span the full width of the page and the editor;']
        },
        {
            version: '1.1.20 - 18 December, 2026',
            type: 'update',
            list: [
                '<strong>Security</strong>The subscribe form accepts only a valid Mailchimp audience ID and only the audience chosen for that form; old blocks no longer print or store an API key; the shortcode shows only this plugin\'s own published forms;',
                '<strong>Fix</strong>The plugin no longer deactivates itself or any other plugin; the shortcode copy button works again; us21+ Mailchimp data centres can connect; only administrators see the Mailchimp sign-in button; authors and editors can build forms once Mailchimp is connected;',
                '<strong>Update</strong>No Google Fonts; the dashboard requests nothing from other sites; new shortcode name [bpbfm-block]; removed the expired seasonal sale page;'
            ]
        },
        {
            version: '1.1.19 - 2 December, 2026',
            type: 'update',
            list: ['<strong>Update</strong>Seasonal sale page (removed in 1.1.20);']
        },
        {
            version: '1.1.18 - 17 November, 2026',
            type: 'update',
            list: ['<strong>Update</strong>Seasonal sale banner (removed in 1.1.20);']
        },
        {
            version: '1.1.17 - 25 June, 2026',
            type: 'new',
            list: ['<strong>New</strong>Added a new dashboard;']
        },
        {
            version: '1.1.16 - 22 June, 2026',
            type: 'new',
            list: ['<strong>New</strong>Modal placement layout;']
        },
        {
            version: '1.1.15 - 7 April, 2026',
            type: 'new',
            list: ['<strong>New</strong>Added a new modern dashboard;']
        },
        {
            version: '1.1.14 – 10 Nov, 2025',
            type: 'update',
            list: ['<strong>Update</strong>SDK update and readme update;']
        },
        {
            version: '1.1.13 – 27 Sept, 2025',
            type: 'update',
            list: ['<strong>Update</strong>Wordfence issues fixed;']
        }
    ],
    // Must match the Pro section of readme.txt.
    proFeatures: [
        __('Three more placements: auto-popup, floating top bar, floating bottom bar', 'block-for-mailchimp'),
        __('Seven more form themes (ten in total)', 'block-for-mailchimp'),
        __('Margin controls for the title, description and button', 'block-for-mailchimp'),
        __('Pattern library', 'block-for-mailchimp'),
        __('Logo upload', 'block-for-mailchimp'),
        __('Popup timing settings', 'block-for-mailchimp'),
        __('Priority support', 'block-for-mailchimp')
    ],
})
