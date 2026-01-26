import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

import type { BannerItem, MenuItem, TCMenuItem, CorporateMenuItem } from '../component/interfaces';

import Navbars from '../component/navbar';
import Footer from '../component/footer';
import { get_home } from '../component/connectdatabase';

import Airplane from '../../assets/image/airplane.png';

const Home = () => {
    const navigate = useNavigate();
    useEffect(() => {
        document.title = 'Home';
        get_database();
    }, []);

    const [Loading, setLoading] = useState(false);
    const get_database = async () => {
        const result = await get_home();
        get_banner(result.result_banner);
        get_menu(result.result_menu);
        get_tc_menu(result.result_tc_menu);
        get_corporate_menu(result.result_corporate_menu);
        setLoading(true);
    }

    // ดึงรูปภาพของ Banner มาโชว์
    const [DefaultBanner, setDefaultBanner] = useState('');
    const get_banner = (result_banner: BannerItem[]) => {
        if (result_banner[0].banner_type === 'link') {
            setDefaultBanner(result_banner[0].banner_name);
        } else {
            setDefaultBanner(import.meta.env.VITE_IPADDRESS + import.meta.env.VITE_FILE_BANNER + result_banner[0].banner_name);
        }
    }

    // ดึงรูปภาพของ Menu มาโชว์
    const [DefaultMenu, setDefaultMenu] = useState([{ button: '', redirect: '', url: '' }]);
    const get_menu = (result_menu: MenuItem[]) => {
        setDefaultMenu(() => {
            const updatedMenus: any[] = [];
            for (let i = 0; i < 4; i++) {
                const findactive = result_menu.find((m: MenuItem) => m.menu_status === `Active${i + 1}`)!;
                const url = findactive.menu_type === 'link' ? findactive.menu_name : import.meta.env.VITE_IPADDRESS + import.meta.env.VITE_FILE_MENU + findactive.menu_name;
                updatedMenus.push({
                    url: url,
                    button: findactive.menu_button,
                    redirect: findactive.menu_redirect,
                });
            }
            return updatedMenus;
        });
    }

    const [DefaultTCMenu, setDefaultTCMenu] = useState([{ url: '', title: '', description1: '', description2: '', status: '' }]);
    const get_tc_menu = (result_tc_menu: TCMenuItem[]) => {
        setDefaultTCMenu(() => {
            const updatedMenus: any[] = [];
            for (let i = 0; i < 4; i++) {
                const findactive = result_tc_menu.find((m: TCMenuItem) => m.tc_menu_status === `Active${i + 1}`)!;
                const url = findactive.tc_menu_type === 'link' ? findactive.tc_menu_name : import.meta.env.VITE_IPADDRESS + import.meta.env.VITE_FILE_TC_MENU + findactive.tc_menu_name;
                updatedMenus.push({
                    url: url,
                    title: findactive.tc_menu_title,
                    description1: findactive.tc_menu_description1,
                    description2: findactive.tc_menu_description2,
                    status: findactive.tc_menu_status
                });
            }
            return updatedMenus;
        });
    }

    const [DefaultCorporateMenu, setDefaultCorporateMenu] = useState([{ url: '', button: '', description: '' }]);
    const get_corporate_menu = (result_corporate_menu: CorporateMenuItem[]) => {
            setDefaultCorporateMenu(() => {
            const updatedMenus: any[] = [];
            for (let i = 0; i < 3; i++) {
                const findactive = result_corporate_menu.find((m: CorporateMenuItem) => m.corporate_menu_status === `Active${i + 1}`)!;
                const url = findactive.corporate_menu_type === 'link' ? findactive.corporate_menu_name : import.meta.env.VITE_IPADDRESS + import.meta.env.VITE_FILE_CORPORATE_MENU + findactive.corporate_menu_name;
                updatedMenus.push({
                    url: url,
                    button: findactive.corporate_menu_button,
                    description: findactive.corporate_menu_description,
                });
            }
            return updatedMenus;
        });
    }

    if (Loading) {
        return (
            <Container fluid className='d-flex flex-column' style={{ height: '100vh' }}>
                <Navbars />
                    <div className='page-scale marginbottomhome'>
                        <Row>
                            <Col md={12} className='midpoint mt-4'>
                                <img src={DefaultBanner || undefined} alt='banner' style={{ width: 1700, height: 250 }} />
                            </Col>
                        </Row>
                        <Row className='mt-5'>
                            <Col md={12} className='midpoint mt-4' style={{ gap: 150 }}>
                                {DefaultMenu.map((item, index) => (
                                    <div key={index + 1} className='midpoint' style={{ flexDirection: 'column', gap: 20 }}>
                                        <img src={item.url || undefined} alt='menu' style={{ width: 250, height: 250, borderRadius: 25 }} />
                                        <button className='btns' onClick={() => navigate('/' + item.redirect)}>{item.button}</button>
                                    </div>
                                ))}
                            </Col>
                        </Row>
                        <Row style={{ marginTop: 100 }}>
                            <Col md={12} className='midpoint'>
                                <span style={{ fontSize: 60, color: '#595045' }}>Training Courses</span>
                                <img src={Airplane} alt='airplane' className='ms-4' style={{ width: 250, transform: 'rotate(5deg)' }} />
                            </Col>
                        </Row>
                        <Row className='g-4'>
                            <Col md={6} className='d-flex justify-content-start align-items-center flex-column' style={{ gap: 20 }}>
                                <img src={DefaultTCMenu[0].url || undefined} alt='tc_menu' className='img-fluid' style={{ width: 700, height: 250, borderRadius: 25 }} />
                                <h1>{DefaultTCMenu[0].title}</h1>
                                <div style={{ width: '60%' }}>
                                    <p style={{ textAlign: 'center' }}>{DefaultTCMenu[0].description1}</p>
                                    <p style={{ textAlign: 'center' }}>{DefaultTCMenu[0].description2}</p>
                                </div>
                                <button className='btns' style={{ backgroundColor: '#ce9544', border: '2px solid #ce9544', color: 'white' }} onClick={() => navigate('/snaplearn')}>View more</button>
                            </Col>
                            <Col md={6}>
                                {DefaultTCMenu?.filter(data => data.status !== 'Active1').map((item, index) =>
                                    <Row key={index + 1} className='g-4'>
                                        <Col md={12} className='mb-3 d-flex'>
                                            <img src={item.url || undefined} alt='banner' style={{ borderRadius: 25, width: 370, height: 200, marginRight: 20 }} />
                                            <div>
                                                <h3>{item.title}</h3>
                                                <p style={{ maxWidth: '500px' }}>{item.description1}</p>
                                            </div>
                                        </Col>
                                    </Row>
                                )}
                            </Col>
                        </Row>
                        <Row style={{ marginTop: 50 }}>
                            <Col md={12} className='midpoint'>
                                <span style={{ fontSize: 60, color: '#595045' }}>Corporate Values</span>
                                <img src={Airplane} alt='airplane' className='ms-4' style={{ width: 250, transform: 'rotate(5deg)' }} />
                            </Col>
                        </Row>
                        <Row style={{ marginBottom: 100 }}>
                            <Col md={12} className='midpoint' style={{ gap: 150 }}>
                                {DefaultCorporateMenu?.map((item, index) => (
                                    <div key={index + 1} className='card-item' style={{ flexDirection: 'column', gap: 30 }}>
                                        <img src={item.url || undefined} alt='corporate_menu' style={{ width: 350, height: 200, borderRadius: 25 }} />
                                        <button className='btns' style={{ cursor: 'default' }}>{item.button}</button>
                                        <p style={{ textAlign: 'center' }}>{item.description}</p>
                                    </div>
                                ))}
                            </Col>
                        </Row>
                    </div>
                <Footer />
            </Container>
        )
    } else {
        return (
            <Container fluid className='d-flex flex-column' style={{ height: '100vh' }}>
                <Navbars />
            </Container>
        )
    }   
}

export default Home;