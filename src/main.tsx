import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

// นำเข้า css ทั้งหมด
import 'bootstrap/dist/css/bootstrap.min.css';
import './css/style.css';
import './css/fullcalendar.css';
import './css/sidebar.css';

// ทั้งหมด
import ScrollToTop from './page/component/scolltotop';

// พนักงานทั่วไป
import Index from './page/index';
import Home from './page/front/home';
import CorporateVision from './page/front/corporate_vision';
import Spotlight from './page/front/spotlight';
import NewsUpdates from './page/front/newsupdates';
import News from './page/front/news';
import SpotlightServicemind from './page/front/spotlight_servicemind';
import SpotlightServicemindView from './page/front/spotlight_servicemind_view';
import SpotlightTeamwork from './page/front/spotlight_teamwork';
import SpotlightTeamworkView from './page/front/spotlight_teamwork_view';
import SpotlightDedication from './page/front/spotlight_dedication';
import SpotlightDedicationView from './page/front/spotlight_dedication_view';
import Welfare from './page/front/welfare';
import SnapLearn from './page/front/snaplearn';
import Calendar from './page/front/calendar';
import Directory from './page/front/directory';

// แอดมิน
import SettingsBanner from './page/back/settings_banner';
import SettingsMenu from './page/back/settings_menu';
import SettingsTCMenu from './page/back/settings_tc_menu';
import SettingsCorporateMenu from './page/back/settings_corporate_menu';

const Main = () => {
    return (
        <BrowserRouter>
            <ScrollToTop />
            <Routes>
                {/* User */}
                <Route path='/' element={<Index />}></Route>
                <Route path='/home' element={<Home />}></Route>
                <Route path='/corporate_vision' element={<CorporateVision />}></Route>
                <Route path='/spotlight' element={<Spotlight />}></Route>
                <Route path='/newsupdates' element={<NewsUpdates />}></Route>
                <Route path='/news' element={<News />}></Route>
                <Route path='/spotlight_servicemind' element={<SpotlightServicemind />}></Route>
                <Route path='/spotlight_servicemind_view' element={<SpotlightServicemindView />}></Route>
                <Route path='/spotlight_teamwork' element={<SpotlightTeamwork />}></Route>
                <Route path='/spotlight_teamwork_view' element={<SpotlightTeamworkView />}></Route>
                <Route path='/spotlight_dedication' element={<SpotlightDedication />}></Route>
                <Route path='/spotlight_dedication_view' element={<SpotlightDedicationView />}></Route>
                <Route path='/welfare' element={<Welfare />}></Route>
                <Route path='/snaplearn' element={<SnapLearn />}></Route>
                <Route path='/calendar' element={<Calendar />}></Route>
                <Route path='/directory' element={<Directory />}></Route>

                {/* Admin */}
                <Route path='/settings_banner' element={<SettingsBanner />}></Route>
                <Route path='/settings_menu' element={<SettingsMenu />}></Route>
                <Route path='/settings_tc_menu' element={<SettingsTCMenu />}></Route>
                <Route path='/settings_corporate_menu' element={<SettingsCorporateMenu />}></Route>
            </Routes>
        </BrowserRouter>
    )
}

createRoot(document.getElementById('root')!).render(<Main />);