import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import Demos from 'bpl-tools/Admin/Demos';
import OurPlugins from 'bpl-tools/Admin/OurPlugins';

import Layout from './Layout';
import Welcome from './Welcome';
import ProInfo from './ProInfo';
import { demoInfo, welcomeInfo } from '../utils/data';

const App = (props) => {
    const { adminUrl } = props;

    return <Router>
        <Routes>
            <Route path='/' element={<Layout {...props} />}>
                <Route index element={<Welcome {...props} {...welcomeInfo(adminUrl)} />} />
                <Route path='welcome' element={<Welcome {...props} {...welcomeInfo(adminUrl)} />} />

                <Route path='demos' element={<Demos {...props} demoInfo={demoInfo} />} />

                {/* What Pro adds, with a link to the pricing page. Nothing is fetched from another server. */}
                <Route path='pricing' element={<ProInfo {...props} {...welcomeInfo(adminUrl)} />} />

                <Route path='our-plugins' element={<OurPlugins {...props} />} />

                <Route path='*' element={<Navigate to='/welcome' replace />} />
            </Route>
        </Routes>
    </Router>;
};
export default App;
