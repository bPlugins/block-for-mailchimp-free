=== Block for Mailchimp – Add Email Subscription Forms and Collect Leads ===
Contributors: bplugins, abuhayat, btechnologies
Donate link: https://www.buymeacoffee.com/abuhayat
Tags: block, mailchimp, email, marketing, newsletter
Requires at least: 6.5
Tested up to: 7.2
Stable tag: 1.1.21
Requires PHP: 7.4
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Add a custom email newsletter or subscription form to your WordPress site and connect it with Mailchimp to quickly grow your audience.

== Description ==

[Block for Mailchimp](https://bplugins.com/products/mailchimp-block/) helps grow your email list and manage subscribers directly inside WordPress. Once connected, you can create subscription forms that fit your website’s design, choose where they appear, and manage subscribers from your Mailchimp dashboard.

[Block for Mailchimp](https://bplugins.com/products/mailchimp-block/) | [Documentation](https://bplugins.com/docs/mailchimp-block/) | [Pricing](https://bplugins.com/products/mailchimp-block/#pricing) | [Support](https://bplugins.com/support/) | [Demo](https://bplugins.com/products/mailchimp-block/#demos)

https://www.youtube.com/watch?v=MhrwNpjoabY

The plugin includes a dedicated Gutenberg block that lets you visually build and style your forms. You can display a form inline on a page or open it in a popup from a button. Every form is responsive and adjusts automatically to mobile, tablet, and desktop screens.

All collected emails are safely stored in your Mailchimp audience. You can then use Mailchimp’s automation features to send newsletters, product updates, or event invitations. Whether you run a business, publish a blog, or manage a community, this plugin helps you stay connected with your audience.

=== Key Features – Free Version ===

- **Easy Integration**: Connect your Mailchimp account and select your audience list directly from the WordPress dashboard.

- **Dedicated Gutenberg Block**: Add the Mailchimp subscription form block to any post, page, or template.

- **Shortcode Support**: Build a form once under the Mailchimp menu and place it anywhere with its shortcode — in widgets, page builders, or theme templates.

- **Two Layouts**: Show the form inline, or open it in a popup from a button.

- **Four Form Themes**: Default, Theme 1, Theme 2, and Theme 3.

- **Fully Responsive**: Every form looks great on desktop, tablet, and mobile devices.

- **Customizable Fields**: Show or hide fields such as first name, last name, and email. Adjust labels and placeholder text easily.

- **Button Styling**: Change button text, color, padding, and border radius to match your website’s color palette.

- **Typography Control**: Adjust fonts and text sizes for form labels, inputs, and messages.

- **Success & Error Messages**: Create custom success and error messages with separate color and font options.

- **Unlimited Forms**: Use the block multiple times across posts, pages, or templates.

- **Theme Compatibility**: Works smoothly with all well-coded WordPress themes.

=== Block for Mailchimp Pro ===

The [Pro version](https://bplugins.com/products/mailchimp-block/#pricing) is a separate plugin. Everything in the free version stays free; Pro adds:

- **Three More Placements**: An auto-popup that opens after a delay you choose, a floating top bar, and a floating bottom bar.

- **Seven More Form Themes**: Ten ready-made themes in total.

- **Margin Controls**: Set the spacing of the title, description, and button.

- **Pattern Library**: Import and edit form patterns with one click.

- **Logo Upload**: Add your brand logo to the form for a consistent visual identity.

- **Popup Timing Settings**: Define when the auto-popup appears and how long it stays closed after a visitor dismisses it.

- **Priority Support**: Fast customer support.

=== How to Use Block for Mailchimp – Step-by-Step Guide ===

Getting started with Block for Mailchimp is quick and simple.

1. **Install** and **activate** the plugin.

2. Go to the page or post where you want to display your Mailchimp form.

3. Click the **+** icon in the Gutenberg editor and search for **Mailchimp**.

4. Add the Mailchimp block.

5. Connect your Mailchimp account and select your audience list.

6. Choose a layout (inline or popup) and customize the design.

7. Publish your page and start collecting subscribers.

That’s it — your form is live and ready to grow your list.

=== Who Can Benefit from Using Block for Mailchimp ===

Block for Mailchimp is built for anyone who wants to grow an email list and manage subscribers directly from WordPress. Whether you’re promoting products, events, or content, it helps you collect leads effortlessly.

It’s especially useful for:

- **Marketers and Influencers** running newsletters and campaigns

- **Online Course Creators** staying in touch with students

- **Non-profits and Community Groups** gathering email lists for updates or donations

- **Event Planners and Promoters** managing registrations and attendees

- **Real Estate Agents and Brokers** sharing listings and news

- **E-commerce Stores and Subscription Services** collecting customer leads

- **Travel Agencies and Tour Operators** promoting trips and offers

- **Restaurants and Food Businesses** advertising menus and specials

- **Health and Wellness Coaches** building client communities

- **Local Businesses, Startups, and Personal Brands** expanding their online reach

- **Artists, Photographers, and Creators** sharing portfolio updates and content

Every form is fully responsive and easy to customize. You can choose a layout, apply a theme, and connect to your Mailchimp audience in just a few clicks.

[Live Demo](https://bplugins.com/products/mailchimp-block/#demos) | [Block for Mailchimp Pro](https://bplugins.com/products/mailchimp-block/#pricing)

= Feedback =
- Do you like that plugin? Hate it? Want a new feature? [Send me some feedback](mailto:support@bplugins.com 'Send feedback')


= ⭐ Check out the Parent Plugin of this plugin- =

🔥 **[b Blocks](https://bblockswp.com/)** – Best gutenberg blocks collections for WordPress.


= ⭐ Check out our other WordPress Plugins- =

🔥 **[Html5 Audio Player](https://bplugins.com/products/html5-audio-player)** – Best audio player plugin for WordPress.

🔥 **[Html5 Video Player](https://bplugins.com/products/html5-video-player)** – Best video player plugin for WordPress.

🔥 **[PDF Poster](https://bplugins.com/products/pdf-poster)** – A fully-featured PDF Viewer Plugin for WordPress.

🔥 **[StreamCast](https://bplugins.com/products/streamcast-radio-player)** – A fully-featured Radio Player Plugin for WordPress.

🔥 **[3D Viewer](https://bplugins.com/products/3d-viewer)** – Display interactive 3D models on the webs.


== External services ==

This plugin connects to the services below. Nothing is sent to any of them until the action described for that service happens. Every request the site itself sends carries WordPress's standard User-Agent, which contains your site's address and WordPress version.

= Mailchimp API =
Mailchimp stores your audience and its subscribers.

* **Connecting your account and loading your audiences** — once a site administrator has signed in with Mailchimp or entered an API key, each time a form is opened in the block editor the site sends the access token or API key to `login.mailchimp.com` and `<data-centre>.api.mailchimp.com` to read your audience lists for the audience drop-down. Any user who can publish posts (Authors and up) can open a form; the token or key stays on your server and they receive only the audience names and IDs. Only users who can manage options can connect or disconnect Mailchimp.
* **Subscribing a visitor** — when any visitor submits a form, the site sends the email address, first name, and last name they typed to `<data-centre>.api.mailchimp.com`, with your access token or API key, to add them to the audience you chose.
* [Mailchimp Terms of Use](https://mailchimp.com/legal/terms/) · [Intuit Mailchimp Privacy Statement](https://www.intuit.com/privacy/statement/)

= bPlugins sign-in relay (api.bplugins.com) =
Mailchimp sign-in (OAuth) goes through a small service run by bPlugins, the plugin's author.

* When a site administrator clicks **Sign in with Mailchimp**, a popup opens `api.bplugins.com/mailchimp-auth/` in the administrator's browser with a random one-time code. Like any web page, this lets bPlugins see the administrator's IP address and browser, and the browser also tells it your site's address (the page the popup was opened from). After the administrator approves access on Mailchimp, the site sends that code to `api.bplugins.com/wp-json/mailchimp/v1/get-token/` and receives the Mailchimp access token, which then passes through the bPlugins server. That request carries WordPress's standard User-Agent (your site's address and WordPress version). Apart from the code and the User-Agent, nothing else from your site is sent.
* [bPlugins Terms of Service](https://bplugins.com/terms/) · [bPlugins Privacy Policy](https://bplugins.com/privacy-policy/)

= Links to other sites =
The dashboard (Mailchimp › Demo & Help) and the block settings contain ordinary links to bplugins.com, wordpress.org, youtube.com, and facebook.com. Nothing is requested from those sites unless you click a link, and every image on the dashboard is bundled with the plugin.


== Installation ==

= From Gutenberg Editor: =
1. Go to the WordPress Block/Gutenberg Editor
2. Search For **Mailchimp**
3. Click on the Mailchimp block to add it

= Download & Upload: =
1. Download the **block-for-mailchimp** plugin (*.zip file*)
2. In your admin area, go to the Plugins menu and click on **Add New**
3. Click on **Upload Plugin** and choose the **`block-for-mailchimp.zip`** file and click on **Install Now**
4. Activate the plugin and Enjoy!

= Manually: =
1. Download and upload the **block-for-mailchimp** plugin to the **`/wp-content/plugins/`** directory
2. Activate the plugin through the Plugins menu in WordPress


== Frequently Asked Questions ==

= Is Block for Mailchimp free? =

Yes. Everything described under "Key Features – Free Version" is free. A separate Pro plugin adds more placements and themes.

= Does it work with any WordPress theme? =

Yes, it will work with any standard WordPress theme.

= Can I change block settings? =

Yes, you can change block settings from the Gutenberg block editor's right sidebar.

= How many times can I reuse a block? =

You can use unlimited times as you want.

= Does the plugin load Google Fonts? =

No. Since 1.1.20 the plugin never loads fonts from Google. A form that used a Google font now uses your theme's font instead.

= Where can I get support? =

You can post your questions on the [support forum here](https://wordpress.org/support/plugin/block-for-mailchimp)

= Where do I report security bugs found in this plugin? =

Please report security bugs found in the source code of the Block for Mailchimp plugin through the [Patchstack Vulnerability Disclosure Program](https://patchstack.com/database/vdp/9e5fbc27-2a9e-4d94-90b5-9c99288f668e). The Patchstack team will assist you with verification, CVE assignment, and notify the developers of this plugin.

== Screenshots ==

1. Default theme on the front end.
2. Theme 1, with the email icon.
3. Theme 2.
4. Theme 3, with first and last name side by side.
5. Modal placement: the form opens in a popup when the visitor clicks the button.
6. Block settings in the editor: show or hide the icon, title and description.
7. Style settings: form background, padding and border.
8. Style settings: input fields.
9. Connect your Mailchimp account from the editor.
10. Saved forms, each with a shortcode to copy.


== Changelog ==

= 1.1.21 - 19 December, 2026 =
* Fix: A form set to Full width now spans the full width of the page and the editor, like other full-width blocks.

= 1.1.20 - 18 December, 2026 =
* Security: The subscribe form now accepts only a valid Mailchimp audience ID, so a request can no longer reach any other Mailchimp endpoint.
* Security: The subscribe form now adds an email only to the audience chosen for that form, not to any other list in the connected Mailchimp account.
* Security: A Mailchimp API key saved in a block by an old version is no longer printed in the page, and is removed from the saved block content (revisions included) once after the update. If the site had no Mailchimp connection of its own, that key becomes the site's key, so the forms keep working.
* Security: The `[bpbfm-block]` / `[mcb-block]` shortcode now shows only this plugin's own published forms.
* Security: Values used in the form's CSS are checked before they are output.
* Fix: The plugin no longer deactivates itself or any other plugin, and never installs or activates plugins.
* Fix: The shortcode copy button on the forms list and in the form editor works again.
* Fix: Mailchimp accounts on newer data centres (us21 and above) can connect with an API key.
* Fix: The block editor no longer breaks when a saved Mailchimp sign-in has expired.
* Fix: Only administrators see the Sign in with Mailchimp button; other roles see a note asking an administrator to connect.
* Fix: Authors and Editors can build forms again once an administrator has connected Mailchimp; they no longer see Configure.
* Fix: Old links to the Demo & Help page keep working after the update.
* Update: Google Fonts are no longer loaded; forms that used one now use the theme's font.
* Update: The form's stylesheet no longer changes anything outside the form (removed page-wide smooth scrolling and a Dashicons font rule).
* Update: The dashboard no longer embeds demos, videos, or the checkout and no longer requests anything from other sites; demos and pricing open on bplugins.com in a new tab.
* Update: New shortcode name `[bpbfm-block id=…]`; the old `[mcb-block id=…]` keeps working.
* Update: Removed the expired seasonal sale page and banner.
* Update: Removed the Freemius opt-in and usage tracking; the plugin collects no usage data.
* Update: Requires PHP 7.4.
* Update: Readme lists the external services the plugin uses and how to build it from source.

= 1.1.19 - 2 December, 2026 =
* Update: Seasonal sale page (removed in 1.1.20).

= 1.1.18 - 17 November, 2026 =
* Update: Seasonal sale banner (removed in 1.1.20).

= 1.1.17 - 25, June, 2026 =
* Added a new Dashboard;

= 1.1.16 - 22 June, 2026 =
* New placement layout modal feature added;

= 1.1.15 - 7 April, 2026 =
* Added a new modern dashboard;

= 1.1.14 - 10 Nov, 2025 =
* sdk update and readme update;

= 1.1.13 - 27 Sept, 2025 =
* Wordfence issues fixed;

= 1.1.12 - 22 Sept, 2025 =
* Wordfence issues fixed and mordern dashboard added;

= 1.1.11 - 18 April, 2025 =
* Compatible with WordPress 6.8;

= 1.1.10 - 11 April, 2025 =
* Some issues fixed;

= 1.1.9 - 9 March, 2025 =
* escape richtext title, and description;

= 1.1.8 - 1 March, 2025 =
* Some problem fixed;

= 1.1.7 - 19 Feb, 2025 =
* Shortcode issues fixed; 

= 1.1.6 - 27 Jan, 2025 =
* Freemius sdk integrate

= 1.1.5 - 13 Jan, 2025 =
* Vulnerability Problem fixed.

= 1.1.4 - 25 Dec, 2024 =
* bpl-tools added and maintainable code.
* secure access token not access other user.

= 1.1.3 - 18 Dec, 2024 =
* Plugin actions links demo and docs.

= 1.1.2 - 23 Nov, 2024 =
* _load_textdomain_just_in_time notice solved

= 1.1.1 - 5 Nov, 24 =
* New: Shortcode support for easy embedding.

= 1.1.0 - 8 July, 24 =
* OAuth authorization system added.

= 1.0.10 - 15 May,24 =
* HTTP_HOST issue solved.

= 1.0.9 - 28 March,24 =
* Added theme width and alignment options

= 1.0.8 - 9 Nov,23 =
* WordPress version update

= 1.0.7 - 27 sept, 23 =
* Some issues have been resolved.

= 1.0.6 =
* Some issues have been resolved.

= 1.0.5 =
* I have fixed the issue, and now all forms are responsive on all devices.

= 1.0.4 =
* Easiest API Key Configuration Process

= 1.0.3 =
* Show All Audience Id

= 1.0.2 =
* Opt-in form implemented
* Audience ID restricted
* Form default design changed
* Forms renamed themes and labels, and the title was renamed

= 1.0.1 =
* API key configured top right sidebar

= 1.0.0 =
* Initial Release


== Upgrade Notice ==

= 1.1.21 =
Security update: please update. Includes every change from 1.1.20: Google Fonts are no longer loaded, and the shortcode is now `[bpbfm-block]` (the old `[mcb-block]` still works). Full-width forms now span the page.

= 1.1.20 =
Security update: please update. Google Fonts are no longer loaded, and the shortcode is now `[bpbfm-block]` (the old `[mcb-block]` still works).


== Source Code ==

The built files in `build/` are compiled from the source code in these public repositories:

* **Plugin:** [github.com/bPlugins/block-for-mailchimp-free](https://github.com/bPlugins/block-for-mailchimp-free), tag `1.1.21`
* **bpl-tools** (shared editor and dashboard components): [github.com/bPlugins/bpl-tools](https://github.com/bPlugins/bpl-tools), tag `v2.3.0`

= Build from source =

1. Clone both repositories side by side, so that `bpl-tools` sits next to the plugin folder:
   `git clone --branch 1.1.21 https://github.com/bPlugins/block-for-mailchimp-free.git block-for-mailchimp`
   `git clone --branch v2.3.0 https://github.com/bPlugins/bpl-tools.git bpl-tools`
2. In the `block-for-mailchimp` folder, run `npm ci` and then `npm run build` (Node.js 20 or newer). Nothing needs to be installed in `bpl-tools`: the packages it imports come from the plugin's `package-lock.json`. If `bpl-tools` is somewhere else, set `BPL_TOOLS_PATH` to its folder before building.
3. The compiled files are written to `build/`.

= Libraries =

* **bpl-tools** — https://github.com/bPlugins/bpl-tools — GPL-2.0-or-later. Editor controls and dashboard components, compiled into `build/`.
* **DOMPurify** — https://github.com/cure53/DOMPurify — Apache-2.0 or MPL-2.0. Cleans the form title and description before they are shown.
* **Immer** — https://github.com/immerjs/immer — MIT. Updates block settings in the editor.
* **React Router** — https://github.com/remix-run/react-router — MIT. Page navigation inside the dashboard.
