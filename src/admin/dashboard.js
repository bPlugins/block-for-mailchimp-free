import { createRoot } from 'react-dom';

import './dashboard.scss';
import App from './Components/App';
import { dashboardInfo } from './utils/data';

document.addEventListener('DOMContentLoaded', () => {
    const dashboardEl = document.getElementById('mcbDashboard');
    if (!dashboardEl) return;

    let info;
    try {
        info = JSON.parse(dashboardEl.dataset.info);
    } catch (e) {
        // eslint-disable-next-line no-console
        console.error('MCB: Invalid dashboard data', e);
        return;
    }

    createRoot(dashboardEl).render(<App {...dashboardInfo(info)} />);

    dashboardEl.removeAttribute('data-info');
});