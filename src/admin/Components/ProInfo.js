import { __ } from '@wordpress/i18n';

// What the Pro version adds, and a link to its pricing page on bplugins.com (opens in a new tab).
const ProInfo = ({ proFeatures = [], pages }) => {
    return <div className='bPlDashboardWelcomeProAds bPlDashboardCard'>
        <div className='content'>
            <h3>{__('What Pro adds', 'block-for-mailchimp')}</h3>

            <p>{__('Everything in the free version stays free. Pro is a separate plugin that adds:', 'block-for-mailchimp')}</p>

            {proFeatures.length > 0 && <ul>
                {proFeatures.map((feature, index) => <li key={index}>{feature}</li>)}
            </ul>}

            {pages?.pricing && <a className='button button-primary' href={pages.pricing} target='_blank' rel='noopener noreferrer'>
                {__('See Pro pricing (opens bplugins.com)', 'block-for-mailchimp')}
            </a>}
        </div>
    </div>;
};
export default ProInfo;
