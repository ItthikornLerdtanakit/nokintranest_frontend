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
import SpotlightEmployee from './page/front/spotlight_employee';
import SpotlightEmployeeView from './page/front/spotlight_employee_view';
import Welfare from './page/front/welfare';
import SnapLearn from './page/front/snaplearn';
import Calendar from './page/front/calendar';
import Directory from './page/front/directory';
import Document from './page/front/document';
import Announcement from './page/front/announcement';
import AnnouncementDetail from './page/front/announcement_detail';

// แอดมิน
import SettingsBanner from './page/back/settings_banner';
import SettingsMenu from './page/back/settings_menu';
import SettingsTCMenu from './page/back/settings_tc_menu';
import SettingsCorporateMenu from './page/back/settings_corporate_menu';
import SettingsCorporateVision from './page/back/settings_corporate_vision';
import SettingsSpotLightMenu from './page/back/settings_spotlight_menu';
import EmployeeSpotLight from './page/back/employee_spotlight';
import ManageNews from './page/back/manage_news';
import AddDocument from './page/back/add_document';
import AddAnnouncement from './page/back/add_announcement';
import ManageCalendar from './page/back/manage_calendar';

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
                <Route path='/spotlight_employee' element={<SpotlightEmployee />}></Route>
                <Route path='/spotlight_employee_view' element={<SpotlightEmployeeView />}></Route>
                <Route path='/welfare' element={<Welfare />}></Route>
                <Route path='/snaplearn' element={<SnapLearn />}></Route>
                <Route path='/calendar' element={<Calendar />}></Route>
                <Route path='/directory' element={<Directory />}></Route>
                <Route path='/document' element={<Document />}></Route>
                <Route path='/announcement' element={<Announcement />}></Route>
                <Route path='/announcement_detail' element={<AnnouncementDetail />}></Route>

                {/* Admin */}
                <Route path='/settings_banner' element={<SettingsBanner />}></Route>
                <Route path='/settings_menu' element={<SettingsMenu />}></Route>
                <Route path='/settings_tc_menu' element={<SettingsTCMenu />}></Route>
                <Route path='/settings_corporate_menu' element={<SettingsCorporateMenu />}></Route>
                <Route path='/settings_corporate_vision' element={<SettingsCorporateVision />}></Route>
                <Route path='/settings_spotlight_menu' element={<SettingsSpotLightMenu />}></Route>
                <Route path='/employee_spotlight' element={<EmployeeSpotLight />}></Route>
                <Route path='/manage_news' element={<ManageNews />}></Route>
                <Route path='/add_document' element={<AddDocument />}></Route>
                <Route path='/add_announcement' element={<AddAnnouncement />}></Route>
                <Route path='/manage_calendar' element={<ManageCalendar />}></Route>
            </Routes>
        </BrowserRouter>
    )
}

createRoot(document.getElementById('root')!).render(<Main />);