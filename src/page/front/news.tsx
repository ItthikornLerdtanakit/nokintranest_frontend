import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

import Navbars from '../component/navbar';
import Footer from '../component/footer';

import { FaChevronLeft } from 'react-icons/fa6';

const News = () => {
    const navigate = useNavigate();

    useEffect(() => {
        document.title = 'News';
    }, []);

    return (
        <Container fluid className='d-flex flex-column' style={{ height: '100vh' }}>
            <Navbars />
            <div className='page-scale flex-column mb-5 midpoint'>
                <div style={{ width: 1700 }}>
                    <Row className='mt-4'>
                        <Col md={12}>
                            <button className='buttonnone' style={{ display: 'inline-flex', alignItems: 'center' }} onClick={() => navigate('/newsupdates')}><FaChevronLeft style={{ marginRight: 5 }} />Back</button>
                        </Col>
                    </Row>
                    <Row>
                        <Col md={12} className='text-center'>
                            <span style={{ fontSize: 40, fontWeight: 600 }}>สายการบินนกแอร์ เปิดเที่ยวบิน ดอนเมือง - น่าน อย่างเป็นทางการ</span>
                        </Col>
                    </Row>
                    <Row className='mt-5 mx-auto'>
                        <Col md={12}>
                            <p>เพื่อการกระตุ้นเศรษฐกิจการท่องเที่ยวในช่วงHigh seasonจังหวัดน่าน วันที่ 29 ต.ค. 66 เวลา 09.30 น. ที่ท่าอากาศยานน่านนคร นาย นิวัฒน์ งามธุระ รองผู้ว่าราชการจังหวัดน่าน พร้อมหัวหน้าส่วนราชการและผู้ประกอบการธุรกิจท่องเที่ยว ร่วมต้อนรับผู้โดยสารเที่ยวบินปฐมฤกษ์สายการบินนกแอร์ เส้นทาง กรุงเทพฯ (ดอนเมือง) – น่าน อย่างเป็นทางการ</p>
                        </Col>
                    </Row>
                    <Row className='mt-5 mx-auto'>
                        <Col md={8}>
                            <p className='mb-5'>เพื่อการกระตุ้นเศรษฐกิจการท่องเที่ยวในช่วงHigh seasonจังหวัดน่าน วันที่ 29 ต.ค. 66 เวลา 09.30 น. ที่ท่าอากาศยานน่านนคร นาย นิวัฒน์ งามธุระ รองผู้ว่าราชการจังหวัดน่าน พร้อมหัวหน้าส่วนราชการและผู้ประกอบการธุรกิจท่องเที่ยว ร่วมต้อนรับผู้โดยสารเที่ยวบินปฐมฤกษ์สายการบินนกแอร์ เส้นทาง กรุงเทพฯ (ดอนเมือง) – น่าน อย่างเป็นทางการ</p>
                            <p className='mb-5'>ท่าอากาศยานน่านนครปฏิบัติตามมาตรการสาธารณสุข มีจุดคัดกรองเข้า-ออก ทำความสะอาดอาคารและสุขภัณฑ์หลังเที่ยวบินสุดท้าย เพื่อสร้างความมั่นใจด้านความปลอดภัยแก่ผู้โดยสาร</p>
                            <div className='midpoint' style={{ gap: 50, flexWrap: 'wrap' }}>
                                <img src='https://placehold.co/200x200' alt='banner' style={{ borderRadius: 25 }} />
                                <img src='https://placehold.co/200x200' alt='banner' style={{ borderRadius: 25 }} />
                                <img src='https://placehold.co/200x200' alt='banner' style={{ borderRadius: 25 }} />
                                <img src='https://placehold.co/200x200' alt='banner' style={{ borderRadius: 25 }} />
                            </div>
                        </Col>
                        <Col md={4}>
                            <img src='https://placehold.co/450x550' alt='banner' style={{ borderRadius: 25 }} />
                        </Col>
                    </Row>
                </div>
            </div>
            <Footer />
        </Container>
    )
}

export default News;