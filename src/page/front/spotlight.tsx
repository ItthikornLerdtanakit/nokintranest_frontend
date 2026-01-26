import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

import type { SpotLightMenuItem } from '../component/interfaces';

import Navbars from '../component/navbar';
import Footer from '../component/footer';
import { get_spotlight_menu } from '../component/connectdatabase';

import { FaChevronLeft } from 'react-icons/fa6';


const Spotlight = () => {
    const navigate = useNavigate();

    useEffect(() => {
        document.title = 'Spotlight';
        get_database();
    }, []);


    const [DefaultSpotLightMenu, setDefaultSpotLightMenu] = useState([{ button: '', redirect: '', url: '' }]);
    const get_database = async () => {
        const result = await get_spotlight_menu();
        setDefaultSpotLightMenu(() => {
            const updatedSpotLightMenu: any[] = [];
            for (let i = 0; i < 3; i++) {
                const findactive = result.find((m: SpotLightMenuItem) => m.spotlight_menu_status === `Active${i + 1}`)!;
                const url = findactive.spotlight_menu_type === 'link' ? findactive.spotlight_menu_name : import.meta.env.VITE_IPADDRESS + import.meta.env.VITE_FILE_SPOTLIGHT_MENU + findactive.spotlight_menu_name;
                updatedSpotLightMenu.push({
                    button: findactive.spotlight_menu_button,
                    redirect: findactive.spotlight_menu_redirect,
                    url: url
                });
            }
            return updatedSpotLightMenu;
        });
    }

    return (
        <Container fluid className='d-flex flex-column' style={{ height: '100vh' }}>
            <Navbars />
            <div className='page-scale flex-column mb-5'>
                <Row className='mt-4 ms-5'>
                    <Col md={12}>
                        <button className='mb-3 buttonnone' style={{ display: 'inline-flex', alignItems: 'center' }} onClick={() => navigate('/home')}><FaChevronLeft style={{ marginRight: 5 }} />Back</button>
                    </Col>
                </Row>
                <Row>
                    <Col md={12} className='mt-3 ps-5 midpoint'>
                        <div className='d-flex align-items-center gap-4'>
                            <span style={{ fontSize: 70, fontWeight: 600, color: '#5e5343' }}>
                                NOK Spotlight
                            </span>
                            <span style={{ fontSize: 20, fontWeight: 600, color: '#5e5343', maxWidth: 700 }}>
                                A warm spotlight on the people of NOK AIR<br />
                                whose collective dedication brings meaningful journeys to life each day.
                            </span>
                        </div>
                    </Col>
                </Row>
                <Row className='mt-3 justify-content-between align-items-center'>
                    <Col md={12} className='mx-auto'>
                        <Row className='midpoint gx-3 justify-content-center mx-auto' style={{ maxWidth: 1600 }}>
                            {DefaultSpotLightMenu?.map((item, index) => (
                                <Col key={index + 1} md={4} className='text-center mb-3'>
                                    <img src={item.url} alt='banner' className='img-fluid' style={{ borderRadius: 25 }} />
                                    <div className='midpoint'>
                                        <button className='btn mt-3' style={{ height: 70, width: 400, backgroundColor: '#ffeda5', fontSize: 20 }} onClick={() => navigate('/spotlight_employee', { state: { redirect: item.redirect, title: item.button } })}>{item.button}</button>
                                    </div>
                                </Col>
                            ))}
                        </Row>
                    </Col>
                </Row>
            </div>
            <Footer />
        </Container>
    )
}

export default Spotlight