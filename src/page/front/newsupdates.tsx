import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

import Navbars from '../component/navbar';
import Footer from '../component/footer';

import { FaChevronLeft } from 'react-icons/fa6';

const NewsUpdates = () => {
    const navigate = useNavigate();

    useEffect(() => {
        document.title = 'News Updates';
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
                            <span style={{ fontSize: 60, fontWeight: 600 }}>News Updates</span>
                        </Col>
                    </Row>
                    <Row className='mt-5'>
                        <Col md={12}>
                            <Row className='midpoint justify-content-center mx-auto'>
                                <Col md={3} className='text-center mb-3' style={{ cursor: 'pointer' }} onClick={() => navigate('/news')}>
                                    <div style={{ backgroundColor: '#e4dcd1', padding: 35, minHeight: 750 }}>
                                        <img src='https://placehold.co/300x300' alt='banner' className='img-fluid' />
                                        <div className='mt-4' style={{ textAlign: 'left' }}>
                                            <p style={{ fontSize: 26, color: '#4f2f17', fontWeight: 600 }}>สายการบินนกแอร์ เปิดเที่ยวบิน ดอนเมือง - น่าน อย่างเป็นทางการ</p>
                                            <span style={{ color: '#121212' }}>เพื่อส่งเสริมการท่องเที่ยวในภาคเหนือและเพิ่มการเดินทางระหว่างเมืองท่องเที่ยว โดยในช่วงไฮซีซัน นกแอร์คาดว่าจะช่วยกระตุ้นเศรษฐกิจท้องถิ่นของจังหวัดน่านอีกด้วย</span>
                                        </div>
                                    </div>
                                </Col>
                                <Col md={3} className='text-center mb-3'>
                                    <div style={{ backgroundColor: '#e4dcd1', padding: 35, minHeight: 750 }}>
                                        <img src='https://placehold.co/300x300' alt='banner' className='img-fluid' />
                                        <div className='mt-4' style={{ textAlign: 'left' }}>
                                            <p style={{ fontSize: 26, color: '#4f2f17', fontWeight: 600 }}>สายการบินนกแอร์ เปิดเที่ยวบิน ดอนเมือง - น่าน อย่างเป็นทางการ</p>
                                            <span style={{ color: '#121212' }}>เพื่อส่งเสริมการท่องเที่ยวในภาคเหนือและเพิ่มการเดินทางระหว่างเมืองท่องเที่ยว โดยในช่วงไฮซีซัน นกแอร์คาดว่าจะช่วยกระตุ้นเศรษฐกิจท้องถิ่นของจังหวัดน่านอีกด้วย</span>
                                        </div>
                                    </div>
                                </Col>
                                <Col md={3} className='text-center mb-3'>
                                    <div style={{ backgroundColor: '#e4dcd1', padding: 35, minHeight: 750 }}>
                                        <img src='https://placehold.co/300x300' alt='banner' className='img-fluid' />
                                        <div className='mt-4' style={{ textAlign: 'left' }}>
                                            <p style={{ fontSize: 26, color: '#4f2f17', fontWeight: 600 }}>สายการบินนกแอร์ เปิดเที่ยวบิน ดอนเมือง - น่าน อย่างเป็นทางการ</p>
                                            <span style={{ color: '#121212' }}>เพื่อส่งเสริมการท่องเที่ยวในภาคเหนือและเพิ่มการเดินทางระหว่างเมืองท่องเที่ยว โดยในช่วงไฮซีซัน นกแอร์คาดว่าจะช่วยกระตุ้นเศรษฐกิจท้องถิ่นของจังหวัดน่านอีกด้วย</span>
                                        </div>
                                    </div>
                                </Col>
                                <Col md={3} className='text-center mb-3'>
                                    <div style={{ backgroundColor: '#e4dcd1', padding: 35, minHeight: 750 }}>
                                        <img src='https://placehold.co/300x300' alt='banner' className='img-fluid' />
                                        <div className='mt-4' style={{ textAlign: 'left' }}>
                                            <p style={{ fontSize: 26, color: '#4f2f17', fontWeight: 600 }}>สายการบินนกแอร์ เปิดเที่ยวบิน ดอนเมือง - น่าน อย่างเป็นทางการ</p>
                                            <span style={{ color: '#121212' }}>เพื่อส่งเสริมการท่องเที่ยวในภาคเหนือและเพิ่มการเดินทางระหว่างเมืองท่องเที่ยว โดยในช่วงไฮซีซัน นกแอร์คาดว่าจะช่วยกระตุ้นเศรษฐกิจท้องถิ่นของจังหวัดน่านอีกด้วย</span>
                                        </div>
                                    </div>
                                </Col>
                            </Row>
                        </Col>
                    </Row>
                    <Row className='mt-5 mx-auto' style={{ maxWidth: 1800 }}>
                        <Col md={12} className='mb-3'>
                            <Row className='mx-auto align-items-center' style={{ backgroundColor: '#e4dcd1' }}>
                                <Col md='auto' className='p-2 ms-2'>
                                    <img src='https://placehold.co/100x100' alt='banner' className='img-fluid' />
                                </Col>
                                <Col md={10}>
                                    <div style={{ fontSize: 20, color: '#4f2f17', fontWeight: 600 }}>
                                        สายการบินนกแอร์ เปิดเที่ยวบิน ดอนเมือง - น่าน อย่างเป็นทางการ
                                    </div>
                                    <div style={{ color: '#121212' }}>
                                        เพื่อส่งเสริมการท่องเที่ยวในภาคเหนือและเพิ่มการเดินทางระหว่างเมืองท่องเที่ยว
                                        โดยในช่วงไฮซีซัน นกแอร์คาดว่าจะช่วยกระตุ้นเศรษฐกิจท้องถิ่นของจังหวัดน่านอีกด้วย
                                    </div>
                                </Col>
                            </Row>
                        </Col>
                        <Col md={12} className='mb-3'>
                            <Row className='mx-auto align-items-center' style={{ backgroundColor: '#e4dcd1' }}>
                                <Col md='auto' className='p-2 ms-2'>
                                    <img src='https://placehold.co/100x100' alt='banner' className='img-fluid' />
                                </Col>
                                <Col md={10}>
                                    <div style={{ fontSize: 20, color: '#4f2f17', fontWeight: 600 }}>
                                        สายการบินนกแอร์ เปิดเที่ยวบิน ดอนเมือง - น่าน อย่างเป็นทางการ
                                    </div>
                                    <div style={{ color: '#121212' }}>
                                        เพื่อส่งเสริมการท่องเที่ยวในภาคเหนือและเพิ่มการเดินทางระหว่างเมืองท่องเที่ยว
                                        โดยในช่วงไฮซีซัน นกแอร์คาดว่าจะช่วยกระตุ้นเศรษฐกิจท้องถิ่นของจังหวัดน่านอีกด้วย
                                    </div>
                                </Col>
                            </Row>
                        </Col>
                        <Col md={12} className='mb-3'>
                            <Row className='mx-auto align-items-center' style={{ backgroundColor: '#e4dcd1' }}>
                                <Col md='auto' className='p-2 ms-2'>
                                    <img src='https://placehold.co/100x100' alt='banner' className='img-fluid' />
                                </Col>
                                <Col md={10}>
                                    <div style={{ fontSize: 20, color: '#4f2f17', fontWeight: 600 }}>
                                        สายการบินนกแอร์ เปิดเที่ยวบิน ดอนเมือง - น่าน อย่างเป็นทางการ
                                    </div>
                                    <div style={{ color: '#121212' }}>
                                        เพื่อส่งเสริมการท่องเที่ยวในภาคเหนือและเพิ่มการเดินทางระหว่างเมืองท่องเที่ยว
                                        โดยในช่วงไฮซีซัน นกแอร์คาดว่าจะช่วยกระตุ้นเศรษฐกิจท้องถิ่นของจังหวัดน่านอีกด้วย
                                    </div>
                                </Col>
                            </Row>
                        </Col>
                        <Col md={12} className='mb-3'>
                            <Row className='mx-auto align-items-center' style={{ backgroundColor: '#e4dcd1' }}>
                                <Col md='auto' className='p-2 ms-2'>
                                    <img src='https://placehold.co/100x100' alt='banner' className='img-fluid' />
                                </Col>
                                <Col md={10}>
                                    <div style={{ fontSize: 20, color: '#4f2f17', fontWeight: 600 }}>
                                        สายการบินนกแอร์ เปิดเที่ยวบิน ดอนเมือง - น่าน อย่างเป็นทางการ
                                    </div>
                                    <div style={{ color: '#121212' }}>
                                        เพื่อส่งเสริมการท่องเที่ยวในภาคเหนือและเพิ่มการเดินทางระหว่างเมืองท่องเที่ยว
                                        โดยในช่วงไฮซีซัน นกแอร์คาดว่าจะช่วยกระตุ้นเศรษฐกิจท้องถิ่นของจังหวัดน่านอีกด้วย
                                    </div>
                                </Col>
                            </Row>
                        </Col>
                        <Col md={12} className='mb-3'>
                            <Row className='mx-auto align-items-center' style={{ backgroundColor: '#e4dcd1' }}>
                                <Col md='auto' className='p-2 ms-2'>
                                    <img src='https://placehold.co/100x100' alt='banner' className='img-fluid' />
                                </Col>
                                <Col md={10}>
                                    <div style={{ fontSize: 20, color: '#4f2f17', fontWeight: 600 }}>
                                        สายการบินนกแอร์ เปิดเที่ยวบิน ดอนเมือง - น่าน อย่างเป็นทางการ
                                    </div>
                                    <div style={{ color: '#121212' }}>
                                        เพื่อส่งเสริมการท่องเที่ยวในภาคเหนือและเพิ่มการเดินทางระหว่างเมืองท่องเที่ยว
                                        โดยในช่วงไฮซีซัน นกแอร์คาดว่าจะช่วยกระตุ้นเศรษฐกิจท้องถิ่นของจังหวัดน่านอีกด้วย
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

export default NewsUpdates;