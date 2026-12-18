import { Outlet, Link, useLocation } from 'react-router-dom';
import { __ } from '@wordpress/i18n';

import Header from 'bpl-tools/Admin/Header/Free';

const navigation = [
    { name: __('Welcome', 'block-for-mailchimp'), href: '/welcome' },
    { name: __('Demos', 'block-for-mailchimp'), href: '/demos' },
    { name: __('Free vs Pro', 'block-for-mailchimp'), href: '/pricing' }
];

const Layout = (props) => {
    const location = useLocation();

    return <div className='bPlDashboard'>
        <Header {...props}>
            <nav className='bPlDashboardNav'>
                {navigation.map((item, index) => <Link
                    key={index}
                    to={item.href}
                    className={`navLink ${location.pathname === item.href ? 'active' : ''}`}
                >
                    {item.name}
                </Link>)}
            </nav>
        </Header>

        <main className='bPlDashboardMain'>
            <Outlet />
        </main>
    </div>
}
export default Layout;
