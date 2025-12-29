import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

import Navbars from '../component/navbar';
import Footer from '../component/footer';

import { FaChevronLeft } from 'react-icons/fa6';

const Welfare = () => {
    const navigate = useNavigate();

    useEffect(() => {
        document.title = 'Employee Welfare';
    }, []);

    return (
        <Container fluid className='d-flex flex-column' style={{ height: '100vh' }}>
            <Navbars />
            <div className='page-scale flex-column mb-5 midpoint'>
                <div style={{ width: 1700 }}>
                    <Row className='mt-4'>
                        <Col md={12}>
                            <button className='buttonnone' style={{ display: 'inline-flex', alignItems: 'center' }} onClick={() => navigate('/home')}><FaChevronLeft style={{ marginRight: 5 }} />Back</button>
                        </Col>
                    </Row>
                    <Row>
                        <Col md={12} className='text-center'>
                            <span style={{ fontSize: 60, fontWeight: 600 }}>Employee Welfare</span>
                        </Col>
                    </Row>
                    <Row className='mt-5'>
                        <Col md={12}>
                            <Row className='midpoint justify-content-center mx-auto' style={{ gap: 100 }}>
                                <Col md={3} className='text-center mb-3' style={{ cursor: 'pointer' }}>
                                    <div style={{ background: 'linear-gradient(180deg, #ffda6a, #fff7de)', padding: 20, minHeight: 450, borderRadius: 25 }}>
                                        <img src='https://placehold.co/500x300' alt='banner' className='img-fluid' style={{ borderRadius: 25 }} />
                                        <div className='mt-4' style={{ textAlign: 'left' }}>
                                            <p style={{ fontSize: 26, color: '#4f2f17', fontWeight: 600 }}>ประกันสังคม</p>
                                            <span style={{ color: '#121212' }}>ระบบการคุ้มครองทางสังคมที่รัฐจัดตั้งขึ้นเพื่อสร้างหลักประกันในการดำรงชีวิตและรายได้แก่ผู้ทำงาน โดยผู้ประกันตน (นายจ้าง/ลูกจ้าง/อาชีพอิสระ) จะจ่ายเงินสมทบเข้ากองทุนประกันสังคม เพื่อรับสิทธิประโยชน์ทดแทนเมื่อประสบเหตุการณ์ไม่คาดฝัน</span>
                                        </div>
                                    </div>
                                </Col>
                                <Col md={3} className='text-center mb-3' style={{ cursor: 'pointer' }}>
                                    <div style={{ background: 'linear-gradient(180deg, #ffda6a, #fff7de)', padding: 20, minHeight: 450, borderRadius: 25 }}>
                                        <img src='https://placehold.co/500x300' alt='banner' className='img-fluid' style={{ borderRadius: 25 }} />
                                        <div className='mt-4' style={{ textAlign: 'left' }}>
                                            <p style={{ fontSize: 26, color: '#4f2f17', fontWeight: 600 }}>ประกันสังคม</p>
                                            <span style={{ color: '#121212' }}>ระบบการคุ้มครองทางสังคมที่รัฐจัดตั้งขึ้นเพื่อสร้างหลักประกันในการดำรงชีวิตและรายได้แก่ผู้ทำงาน โดยผู้ประกันตน (นายจ้าง/ลูกจ้าง/อาชีพอิสระ) จะจ่ายเงินสมทบเข้ากองทุนประกันสังคม เพื่อรับสิทธิประโยชน์ทดแทนเมื่อประสบเหตุการณ์ไม่คาดฝัน</span>
                                        </div>
                                    </div>
                                </Col>
                                <Col md={3} className='text-center mb-3' style={{ cursor: 'pointer' }}>
                                    <div style={{ background: 'linear-gradient(180deg, #ffda6a, #fff7de)', padding: 20, minHeight: 450, borderRadius: 25 }}>
                                        <img src='https://placehold.co/500x300' alt='banner' className='img-fluid' style={{ borderRadius: 25 }} />
                                        <div className='mt-4' style={{ textAlign: 'left' }}>
                                            <p style={{ fontSize: 26, color: '#4f2f17', fontWeight: 600 }}>ประกันสังคม</p>
                                            <span style={{ color: '#121212' }}>ระบบการคุ้มครองทางสังคมที่รัฐจัดตั้งขึ้นเพื่อสร้างหลักประกันในการดำรงชีวิตและรายได้แก่ผู้ทำงาน โดยผู้ประกันตน (นายจ้าง/ลูกจ้าง/อาชีพอิสระ) จะจ่ายเงินสมทบเข้ากองทุนประกันสังคม เพื่อรับสิทธิประโยชน์ทดแทนเมื่อประสบเหตุการณ์ไม่คาดฝัน</span>
                                        </div>
                                    </div>
                                </Col>
                            </Row>
                        </Col>
                    </Row>
                </div>
            </div>
            <Footer />
        </Container>
    )
}

export default Welfare;