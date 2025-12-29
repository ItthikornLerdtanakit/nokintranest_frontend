import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

import Navbars from '../component/navbar';
import Footer from '../component/footer';

import { ChevronLeft } from 'lucide-react';

import Arrowplane from '../../assets/image/arrowplane.png'


const CorporateVision = () => {
    const navigate = useNavigate();

    useEffect(() => {
        document.title = 'Corporate Vision';
    }, []);

    return (
        <Container fluid className='d-flex flex-column' style={{ height: '100vh' }}>
            <Navbars />
            <div className='page-scale flex-column midpoint'>
            <div style={{ width: 1700 }}>
                <Row className='mt-4 gx-5 gy-4' style={{ marginBottom: 220 }}>
                    <Col md={12} >
                        <button className='mb-3 ps-5 buttonnone' style={{ display: 'inline-flex', alignItems: 'center' }} onClick={() => navigate(-1)}><ChevronLeft style={{ marginRight: 5 }} />Back</button>
                    </Col>
                    <Col md={6} className='d-flex justify-content-start align-items-center' style={{ flexDirection: 'column', gap: 20 }}>
                        <span style={{ fontSize: 60, fontWeight: 600 }}>Corporate vision</span>
                        <img src='https://placehold.co/700x400' alt='banner' style={{ border: '2px solid black', borderRadius: 25 }} />
                        <img src={Arrowplane} alt='banner' className='mt-4' style={{ width: 500 }} />
                    </Col>
                    <Col md={6}>
                        <Row>
                            <Col md={12} className='mb-3 d-flex mt-5'>
                                <div style={{ minHeight: 500, width: 540, backgroundColor: '#f6e6a0ff', padding: 25, borderRadius: 25, border: '5px solid #ffcb0b' }}>
                                    <ul>
                                        <li className='mb-3'>มอบการให้บริการที่ดีเยี่ยมในรูปแบบการเป็นสายการบินไฮบริดพรีเมียมภายในภูมิภาค</li>
                                        <li className='mb-3'>มอบบริการที่ตรงกับความต้องการของผู้โดยสารทุกท่าน</li>
                                        <li className='mb-3'>สร้างความแข่งแกร่งในจุดยืนทางการเงินเพื่อความมั่นคงขององค์กร</li>
                                        <li className='mb-3'>ขยายตัวในธุรกิจใกล้เคียง และการพัฒนาอย่างยั่งยืน ภายในอุตสาหกรรมท่องเที่ยวและโลจิสติก</li>
                                        <li className='mb-3'>มุ่งมั่นและดำเนินการด้วยความปลอดภัยตามมาตรฐานระดับโลก</li>
                                        <li className='mb-3'>สร้างความยั่งยืนโดยเฉพาะในส่วนของสิ่งแวดล้อม สังคม และ การปกครอง ต่อผู้ที่มีส่วนเกี่ยวข้อง</li>
                                        <li>ให้ความสำคัญแก่พนักงานและผู้บริหาร  ตอบโจทย์ความพอใจ การพัฒนา และความเป็นอยู่ที่ดี</li>
                                    </ul>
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

export default CorporateVision;