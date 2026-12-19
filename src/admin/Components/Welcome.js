import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { __ } from '@wordpress/i18n';
import Overview from 'bpl-tools/Admin/Overview';
import Changelog from 'bpl-tools/Admin/Welcome/Changelog';
import Button from 'bpl-tools/Components/Button/Button';

import ProInfo from './ProInfo';

// "Create a Form" sits with the welcome buttons. bpl-tools would build its link from the home URL and "wp-admin/",
// which is wrong when WordPress lives in a subfolder, so the link is built from admin_url() here instead.
const CreateFormButton = ({ adminUrl }) => {
    const [slot, setSlot] = useState(null);

    useEffect(() => {
        const buttons = document.querySelector('.bPlDashboardOverview .overviewLeftTop .buttons');
        if (!buttons) {
            return;
        }
        const el = document.createElement('span');
        el.style.display = 'contents';
        // Same place as before: after "Buy Now" (when shown), before "Read Documentation".
        const firstLink = [...buttons.children].find(child => 'pricing' !== child.getAttribute('href')?.replace('#', ''));
        buttons.insertBefore(el, firstLink || null);
        setSlot(el);
        return () => el.remove();
    }, []);

    return slot && adminUrl ? createPortal(
        <Button href={`${adminUrl}post-new.php?post_type=block-for-mailchimp`} target='_blank' rel='noopener noreferrer'>{__('Create a Form', 'block-for-mailchimp')}</Button>,
        slot
    ) : null;
};

const Welcome = (props) => {
    return <Overview {...props}>
        <CreateFormButton adminUrl={props.adminUrl} />

        <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(480px, 100%), 1fr))',
            gap: '32px'
        }}>
            <Changelog {...props} />

            <ProInfo {...props} />
        </div>
    </Overview>
}
export default Welcome;
