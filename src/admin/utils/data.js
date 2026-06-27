import { gridIcon, masonryIcon, sliderIcon, tickerIcon } from '../../utils/icons';
import { elementorTabIcon, gutenbergTabIcon, phpTabIcon, shortcodeTabIcon } from './icons';

const slug = 'block-for-mailchimp';

export const dashboardInfo = (info) => {
    const { version, isPremium, hasPro, licenseActiveNonce, adminUrl, deleteDataOnUninstall = false, uninstallNonce = '' } = info;


    const proSuffix = isPremium ? ' Pro' : '';

    return {
        name: `Lightbox Block${proSuffix}`,
        displayName: `Block for Mailchimp${proSuffix} – Add Email Subscription Forms and Collect Leads`,
        description: 'Add a custom email newsletter or subscription form to your WordPress site and connect it with Mailchimp to quickly grow your audience.',
        slug,
        version,
        isPremium,
        hasPro,
        displayOurPlugins: true,
        media: {
            logo: `https://ps.w.org/${slug}/assets/icon-256x256.png`,
            banner: `https://ps.w.org/${slug}/assets/banner-772x250.png`,
            thumbnail: `https://bplugins.com/wp-content/themes/b-technologies/assets/images/products/${slug}.png`,
            // proThumbnail: `https://bplugins.com/wp-content/themes/b-technologies/assets/images/products/${slug}-pro.png`,
            video: 'https://www.youtube.com/watch?v=MhrwNpjoabY',
            isYoutube: true
        },
        pages: {
            org: `https://wordpress.org/plugins/${slug}/`,
            // landing: `https://bplugins.com/products/${slug}/`,
            docs: `https://bplugins.com/docs/mailchimp-block/`,
            pricing: `https://bplugins.com/products/mailchimp-block/pricing`,
        },
        freemius: {
            product_id: 16870,
            plan_id: 28132,
            public_key: 'pk_be17ce2b79a810296764efd7ca327'
        },
        adminUrl,
        licenseActiveNonce,
        deleteDataOnUninstall,
        uninstallNonce,
        startButton: {          // ← new — drives the primary CTA button in the hero card
            label: 'Start Now',
            url: `${adminUrl}post-new.php?post_type=block-for-mailchimp`
        }
    }
}

export const demoInfo = {
    allInOneLabel: 'See All Demos',
    allInOneLink: 'https://bplugins.com/products/mailchimp-block/#demos',

    demos: [
        {
            icon: '',
            title: 'Default',
            type: 'iframe',
            url: 'https://b-slider.bplugins.com/demo/mailchimp-block-default/'
        },
        {
            icon: '',
            title: 'Theme 1',
            type: 'iframe',
            url: 'https://b-slider.bplugins.com/demo/mailchimp-block-formone/'
        },
        {
            icon: '',
            title: 'Theme 2',
            type: 'iframe',
            url: 'https://b-slider.bplugins.com/demo/mailchimp-block-form-two/'
        },
        {
            icon: '',
            title: 'Theme 3',
            type: 'iframe',
            url: 'https://b-slider.bplugins.com/demo/mailchimp-block-form-three/'
        },
        {
            icon: '',
            title: 'Theme 4',
            type: 'iframe',
            url: 'https://b-slider.bplugins.com/demo/mailchimp-block-form-four/'
        },
        {
            icon: '',
            title: 'Theme 5',
            type: 'iframe',
            url: 'https://b-slider.bplugins.com/demo/mailchimp-block-form-five/'
        },
        {
            icon: '',
            title: 'Theme 9 Customize',
            type: 'iframe',
            url: 'https://b-slider.bplugins.com/demo/mailchimp-block-theme-9-customize/'
        },
        {
            icon: '',
            title: 'Theme 10 Customize',
            type: 'iframe',
            url: 'https://b-slider.bplugins.com/demo/theme-10-customize/'
        },
        {
            icon: '',
            title: 'Floating Top',
            type: 'iframe',
            url: 'https://b-slider.bplugins.com/demo/floating-top/'
        },
        {
            icon: '',
            title: 'Theme 5 Customize',
            type: 'iframe',
            url: 'https://b-slider.bplugins.com/demo/theme-5-customize/'
        },
        {
            icon: '',
            title: 'Theme 9 Customize',
            type: 'iframe',
            url: 'https://b-slider.bplugins.com/demo/theme-9-customize/'
        },
        {
            icon: '',
            title: 'Theme 2 Customize',
            type: 'iframe',
            url: 'https://b-slider.bplugins.com/demo/theme-2-customize/'
        },
        {
            icon: '',
            title: 'Theme 1 Customize',
            type: 'iframe',
            url: 'https://b-slider.bplugins.com/demo/theme-1-customize/'
        },
        {
            icon: '',
            title: 'Theme 8',
            type: 'iframe',
            url: 'https://b-slider.bplugins.com/demo/theme-8/'
        },
        {
            icon: '',
            title: 'Theme 7',
            type: 'iframe',
            url: 'https://b-slider.bplugins.com/demo/mailchimp-block-theme-7/'
        },
        {
            icon: '',
            title: 'Theme 6',
            type: 'iframe',
            url: 'https://b-slider.bplugins.com/demo/theme-6/'
        },
        {
            icon: '',
            title: 'Theme 5',
            type: 'iframe',
            url: 'https://b-slider.bplugins.com/demo/theme-5/'
        },
        {
            icon: '',
            title: 'Theme 4',
            type: 'iframe',
            url: 'https://b-slider.bplugins.com/demo/theme-4/'
        }
    ]

}

export const pricingInfo = {
    logo: `https://ps.w.org/${slug}/assets/icon-256x256.png`, // Optional
    pluginId: 16870,
    planId: 28132,
    licenses: [
        1,
        3,
        null
    ],
    button: {
        label: 'Buy Now ➜'
    },
    featured: {
        selected: 3, // choose from licenses item
    }
}

export const welcomeInfo = (adminUrl) => ({
    keywords: ['Default', 'Theme1', 'Theme2', 'Theme3', 'Theme4', 'Theme5', 'Theme6', 'Theme7', 'Theme8', 'Theme9', 'Theme10'],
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
                        link: { url: `${adminUrl}/post-new.php`, label: 'Open Editor' }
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
                        title: 'Open ShortCode Generator',
                        body: 'Go to <strong>Block for mailchimp &rsaquo; ShortCode Generator</strong> in your WordPress admin and click <strong>Add New ShortCode</strong>.',
                        link: { url: `${adminUrl}edit.php?post_type=block-for-mailchimp`, label: 'ShortCode Generator' }
                    },
                    {
                        num: 2,
                        title: 'Select Audience Id',
                        body: 'Choose your preferred audience id to configure your form.'
                    },
                    {
                        num: 3,
                        title: 'Publish & Copy the Shortcode',
                        body: 'Publish the post. Return to the ShortCode Generator list — the shortcode <code>[mcb-block id=2404]</code> is shown in the list table. Click it to copy to clipboard.'
                    },
                    {
                        num: 4,
                        title: 'Paste Anywhere',
                        body: 'Paste the copied shortcode (e.g. <code>[mcb-block id=2404]</code>) into any post, page, widget area, or block using the <strong>Shortcode</strong> block.'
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
                        body: 'Go to <strong>Block for mailchimp &rsaquo; ShortCode Generator</strong>, click <strong>Add New ShortCode</strong>, configure your layout and query, then publish. Note the shortcode from the list table.',
                        link: { url: `${adminUrl}edit.php?post_type=block-for-mailchimp`, label: 'ShortCode Generator' }
                    },
                    {
                        num: 2,
                        title: 'Add a Shortcode Widget',
                        body: 'Open the Elementor editor on any page. Search for the <strong>Shortcode</strong> widget and drag it to your desired location on the canvas.'
                    },
                    {
                        num: 3,
                        title: 'Enter & Preview',
                        body: 'Type <code>[mcb-block id=2404]</code> into the widget\'s Shortcode field (replace <em>YOUR_ID</em> with your actual post ID) and click <strong>Preview</strong> to see the posts rendered live.'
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
                        body: 'Go to <strong>Block for mailchimp &rsaquo; ShortCode Generator</strong>, click <strong>Add New ShortCode</strong>, configure your layout and query, then publish. Note the post ID shown in the list table.',
                        link: { url: `${adminUrl}edit.php?post_type=block-for-mailchimp`, label: 'ShortCode Generator' }
                    },
                    {
                        num: 2,
                        title: 'Open Your Template',
                        body: 'Open the theme template file where you want to display the posts block — for example <code>single.php</code>, <code>page.php</code>, or a custom template part.'
                    },
                    {
                        num: 3,
                        title: 'Render via do_shortcode',
                        body: 'Add <code>&lt;?php echo do_shortcode(\'[mcb-block id=YOUR_ID]\'); ?&gt;</code> in your template (replace <em>YOUR_ID</em> with your actual post ID) to render the block on the front end.'
                    }
                ]
            }
        ]
    },

    changelogsLimit: 6,
    changelogsReadMoreLabel: 'View More Changelogs',
    changelogs: [
        {
            version: '1.1.15 - 7 April, 2026',
            "type": 'new',
            list: [
                '<strong>New</strong>Added a new modern dashboard;'
            ]
        },
        {
            version: '1.1.14 – 10 Nov, 2025',
            type: 'update',
            list: [
                '<strong>Update</strong>sdk update and readme update;',
            ]
        },
        {
            version: '1.1.13 –  27 Sept, 2025',
            type: 'update',
            list: [
                '<strong>Update</strong>Wordfence issues fixed;',
            ]
        },
        {
            version: '1.1.12 –  22 Sept, 2025',
            type: 'update',
            list: [
                '<strong>Update</strong>Wordfence issues fixed and mordern dashboard added;',
            ]
        },
        {
            version: '1.1.11 – 19 April, 2025',
            type: 'update',
            list: [
                '<strong>Update</strong>Compatible with WordPress 6.8;',
            ]
        },


        {
            version: '1.1.9 – 9 March, 2025',
            type: 'update',
            list: [
                '<strong>Update</strong>escape richtext title, and description;',
            ]
        },
        {
            version: '1.1.8 – 1 March, 2025',
            type: 'update',
            list: [
                '<strong>Update</strong>Some problem fixed;',
            ]
        },
        {
            version: '1.1.7 – 19 Feb, 2025',
            type: 'update',
            list: [
                '<strong>Update</strong>Shortcode issues fixed;',
            ]
        }

    ],
    proFeatures: [
        'Five Layout Options',
        'Ten Ready-Made Themes',
        'Advanced Design Controls',
        'Shortcode Support',
        'Pattern Library',
        'Logo Upload',
        'Popup Timing Settings',
        'Regular Updates & Priority Support'
    ],
})