import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

import type { BannerItem, MenuItem } from '../component/interfaces';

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

    const [DefaultBanner, setDefaultBanner] = useState('');
    const [DefaultMenu, setDefaultMenu] = useState([{ button: '', url: '' }, { button: '', url: '' }, { button: '', url: '' }, { button: '', url: '' }]);
    const get_database = async () => {
        const result = await get_home();
        const result_banner = result.result_banner;
        const findactive = result_banner.find((item: BannerItem) => item.banner_status === 'Active');
        if (findactive.banner_type === 'link') {
            setDefaultBanner(findactive.banner_name);
        } else {
            setDefaultBanner(import.meta.env.VITE_IPADDRESS + '/uploads/banner/' + findactive.banner_name);
        }
        const result_menu = result.result_menu;
        setDefaultMenu(() => {
            const updatedMenus: any[] = [];
            for (let i = 0; i < 4; i++) {
                const findactive = result_menu.find((m: MenuItem) => m.menu_status === `Active${i + 1}`)!;
                const url = findactive.menu_type === 'link' ? findactive.menu_name : import.meta.env.VITE_IPADDRESS + '/uploads/menu/' + findactive.menu_name;
                updatedMenus.push({
                    button: findactive.menu_button,
                    url: url
                });
            }
            return updatedMenus;
        });
    }

    return (
        <Container fluid className='d-flex flex-column' style={{ height: '100vh' }}>
            <Navbars />
            <div className='page-scale marginbottomhome'>
                <Row>
                    <Col md={12} className='midpoint mt-4'>
                        <img src={DefaultBanner || undefined} alt='banner' />
                    </Col>
                </Row>
                <Row className='mt-5'>
                    <Col md={12} className='midpoint mt-4' style={{ gap: 150 }}>
                        {DefaultMenu.map((item, index) => (
                            <div key={index + 1} className='midpoint' style={{ flexDirection: 'column', gap: 20 }}>
                                <img src={item.url} alt='banner' style={{ borderRadius: 25 }} />
                                <button className='btns' onClick={() => navigate('/corporate_vision')}>{item.button}</button>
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
                        <img src='https://placehold.co/700x250' alt='banner' className='img-fluid' style={{ border: '2px solid black', borderRadius: 25 }} />
                        <h1>All Department Training Programs</h1>
                        <div style={{ width: '60%' }}>
                            <p style={{ textAlign: 'center' }}>“การอบรมคือรากฐานของความปลอดภัยและบริการ ทุกทีมได้รับการพัฒนาอย่างต่อเนื่องเพื่อยกระดับทุกเที่ยวบิน”</p>
                            <p style={{ textAlign: 'center' }}>“Training is the foundation of safety and service every team is continuously developed to elevate every flight.”</p>
                        </div>
                        <button className='btns' style={{ backgroundColor: '#ce9544', border: '2px solid #ce9544', color: 'white' }} onClick={() => navigate('/snaplearn')}>View more</button>
                    </Col>
                    <Col md={6}>
                        <Row className='g-4'>
                            <Col md={12} className='mb-3 d-flex'>
                                <img src='https://placehold.co/370x190' alt='banner' style={{ border: '2px solid black', borderRadius: 25, width: 370, height: 'auto', marginRight: 20 }} />
                                <div>
                                    <h3>Fight Operration & Cabin Crew</h3>
                                    <p style={{ maxWidth: '500px' }}>ฝึกทักษะความปลอดภัยและบริการ เพื่อสร้างประสบการณ์ที่ดีที่สุดบนเครื่อง</p>
                                </div>
                            </Col>
                        </Row>
                        <Row> 
                            <Col md={12} className='mb-3 d-flex'>
                                <img src='https://placehold.co/370x190' alt='banner' style={{ border: '2px solid black', borderRadius: 25, width: 370, height: 'auto', marginRight: 20 }} />
                                <div>
                                    <h3>Ground Operations</h3>
                                    <p style={{ maxWidth: '500px' }}>อบรมเพื่อความแม่นยำและความปลอดภัยในทุกขั้นตอนภาคพื้น</p>
                                </div>
                            </Col>
                        </Row>
                        <Row>
                            <Col md={12} className='mb-3 d-flex'>
                                <img src='https://placehold.co/370x190' alt='banner' style={{ border: '2px solid black', borderRadius: 25, width: 370, height: 'auto', marginRight: 20 }} />
                                <div>
                                    <h3>Maintenance & Engineering</h3>
                                    <p style={{ maxWidth: '500px' }}>อบรมด้านตรวจสอบและบำรุงรักษา เพื่อความพร้อมของทุกลำก่อนขึ้นบิน</p>
                                </div>
                            </Col>
                        </Row>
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
                        <div className='card-item' style={{ flexDirection: 'column', gap: 30 }}>
                            <img src='https://placehold.co/300x300' alt='banner' style={{ borderRadius: 25 }} />
                            <button className='btns'>จิตใจการให้บริการ</button>
                            <p style={{ textAlign: 'center' }}>เรามุ่งมั่นดูแลผู้โดยสารด้วยความใส่ใจ รับฟังความต้องการ และมอบบริการอบอุ่น เป็นมิตร เพื่อสร้างประสบการณ์การเดินทางที่ดีและน่าประทับใจที่สุด</p>
                        </div>
                        <div className='card-item' style={{ flexDirection: 'column', gap: 30 }}>
                            <img src='https://placehold.co/300x300' alt='banner' style={{ borderRadius: 25 }} />
                            <button className='btns'>ทำงานเป็นทีม</button>
                            <p style={{ textAlign: 'center' }}>เราทำงานร่วมกันอย่างเป็นทีม สนับสนุนและเคารพความแตกต่าง ใช้จุดแข็งของแต่ละคนเพื่อสร้างผลลัพธ์ที่ดีที่สุดสำหรับองค์กรและผู้โดยสารของเรา</p>
                        </div>
                        <div className='card-item' style={{ flexDirection: 'column', gap: 30 }}>
                            <img src='https://placehold.co/300x300' alt='banner' style={{ borderRadius: 25 }} />
                            <button className='btns'>ความมุ่งมั่น</button>
                            <p style={{ textAlign: 'center' }}>เราทำงานด้วยพลังบวก และมีความเชื่อว่า “ทำได้” พร้อมเรียนรู้ พัฒนา และปรับตัวเสมอ เราพร้อมก้าวข้ามความท้าทาย และมุ่งมั่นเพื่อสร้างผลงานที่ดีที่สุด</p>
                        </div>
                    </Col>
                </Row>
            </div>
            <Footer />
        </Container>
    )
}

export default Home;