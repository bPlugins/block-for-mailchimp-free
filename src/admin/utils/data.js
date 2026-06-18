import { gridIcon, masonryIcon, sliderIcon, tickerIcon } from '../../utils/icons';

const slug = 'block-for-mailchimp';

export const dashboardInfo = (info) => {
    const { version, isPremium, hasPro, licenseActiveNonce } = info;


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
        licenseActiveNonce,
        changelogs: [
            {
                version: '1.1.15 - 7 April, 2026',
                "type": 'new',
                list: [
                    'Added a new modern dashboard;'
                ]
            },
            {
                version: '1.1.14 – 10 Nov, 2025',
                type: 'update',
                list: [
                    'sdk update and readme update;',
                ]
            },
            {
                version: '1.1.13 –  27 Sept, 2025',
                type: 'update',
                list: [
                    'Wordfence issues fixed;',
                ]
            },
            {
                version: '1.1.12 –  22 Sept, 2025',
                type: 'update',
                list: [
                    'Wordfence issues fixed and mordern dashboard added;',
                ]
            },
            {
                version: '1.1.11 – 19 April, 2025',
                type: 'update',
                list: [
                    'Compatible with WordPress 6.8;',
                ]
            },


            {
                version: '1.1.9 – 9 March, 2025',
                type: 'update',
                list: [
                    'escape richtext title, and description;',
                ]
            },
            {
                version: '1.1.8 – 1 March, 2025',
                type: 'update',
                list: [
                    'Some problem fixed;',
                ]
            },
            {
                version: '1.1.7 – 19 Feb, 2025',
                type: 'update',
                list: [
                    'Shortcode issues fixed;',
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
        startButton: {
            label: 'Start Now',
            url: `wp-admin/post-new.php?post_type=block-for-mailchimp`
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