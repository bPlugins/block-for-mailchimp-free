import Overview from 'bpl-tools/Admin/Overview';
import Changelog from 'bpl-tools/Admin/Welcome/Changelog';

import ProInfo from './ProInfo';

const Welcome = (props) => {
    return <Overview {...props}>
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
