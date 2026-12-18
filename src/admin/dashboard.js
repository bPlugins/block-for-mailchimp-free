import { createRoot } from 'react-dom';

import './dashboard.scss';
import App from './Components/App';
import { dashboardInfo } from './utils/data';

document.addEventListener('DOMContentLoaded', () => {
    const el = document.getElementById('bpbfmDashboard');
    if (!el) return;

    let info;
    try {
        info = JSON.parse(el.dataset.info);
    } catch (e) {
        // eslint-disable-next-line no-console
        console.error('Block for Mailchimp: Invalid dashboard data', e);
        return;
    }

    createRoot(el).render(<App {...dashboardInfo(info)} />);

    el.removeAttribute('data-info');
});
