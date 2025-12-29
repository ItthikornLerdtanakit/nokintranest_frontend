import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';

import Navbars from '../component/navbar';
import Footer from '../component/footer';

import { FaChevronLeft, FaChevronRight } from 'react-icons/fa6';


const SpotlightServicemind = () => {
    const navigate = useNavigate();

    useEffect(() => {
        document.title = 'Spotlight - Service Mind';
    }, []);

    return (
        <Container fluid className='d-flex flex-column' style={{ height: '100vh' }}>
            <Navbars />
            <div className='page-scale flex-column mb-5'>
                <Row className='mt-4 ms-5'>
                    <Col md={12}>
                        <button className='mb-3 buttonnone' style={{ display: 'inline-flex', alignItems: 'center' }} onClick={() => navigate('/spotlight')}><FaChevronLeft style={{ marginRight: 5 }} />Back</button>
                    </Col>
                </Row>
                <Row>
                    <Col md={12} className='mt-3 ps-5 position-relative'>
                        <div className='spotlight text-center'>
                            <div className='title-top'>NOK Spotlight</div>
                            <div className='title-main'>Service Mind</div>
                            <div className='title-sub'>OF THE MONTH</div>
                        </div>
                    </Col>
                </Row>
                <Row className='mt-5 justify-content-between align-items-center'>
                    <Col md={12} className='mx-auto'>
                        <Row className='midpoint gx-3 justify-content-center mx-auto' style={{ maxWidth: 1600 }}>
                            <Col style={{ width: '3%', paddingRight: 40 }}>
                                <button className='buttonnone'><FaChevronLeft size={50} /></button>
                            </Col>
                            <Col className='text-center mb-3' style={{ width: '31%' }}>
                                <img src='https://placehold.co/500x300' alt='banner' className='img-fluid' style={{ borderRadius: 25 }} />
                                <div className='midpoint'>
                                    <Card className='mt-4' style={{ width: 500 }}>
                                        <Card.Header style={{ height: 100, borderRadius: 15, backgroundColor: '#ffca08' }}>
                                            <span style={{ fontSize: 30, fontWeight: 'bold' }}>น.ส.ธัวลักษณ์  คริสมาส </span>
                                        </Card.Header>
                                        <Card.Body className='d-flex flex-column' style={{ minHeight: 250, backgroundColor: '#f37321', color: 'white', borderRadius: 15, marginTop: -40, fontSize: 18, textAlign: 'left' }}>
                                            <div><span style={{ fontWeight: 600 }}>Department :</span> Onboard Experience (Cabin Crew)</div>
                                            <div><span style={{ fontWeight: 600 }}>Position :</span>  Cabin Crew</div>
                                            <div><span style={{ fontWeight: 600 }}>Spotlight Story :</span> supporting fellow crew members with a positive attitude</div>
                                            <button className='buttonnone mt-auto' style={{ color: 'white', textDecoration: 'underline' }} onClick={() => navigate('/spotlight_servicemind_view')}>View more</button>
                                        </Card.Body>
                                    </Card>
                                </div>
                            </Col>
                            <Col className='text-center mb-3' style={{ width: '31%' }}>
                                <img src='https://placehold.co/500x300' alt='banner' className='img-fluid' style={{ borderRadius: 25 }} />
                                <div className='midpoint'>
                                    <Card className='mt-4' style={{ width: 500 }}>
                                        <Card.Header style={{ height: 100, borderRadius: 15, backgroundColor: '#ffca08' }}>
                                            <span style={{ fontSize: 30, fontWeight: 'bold' }}>ชื่อ - สกุล</span>
                                        </Card.Header>
                                        <Card.Body className='d-flex flex-column' style={{ minHeight: 250, backgroundColor: '#f37321', color: 'white', borderRadius: 15, marginTop: -40, fontSize: 18, textAlign: 'left' }}>
                                            <div><span style={{ fontWeight: 600 }}>Department :</span> -</div>
                                            <div><span style={{ fontWeight: 600 }}>Position :</span> -</div>
                                            <div><span style={{ fontWeight: 600 }}>Spotlight Story :</span> -</div>
                                            <button className='buttonnone mt-auto' style={{ color: 'white', textDecoration: 'underline' }} onClick={() => navigate('/spotlight_servicemind_view')}>View more</button>
                                        </Card.Body>
                                    </Card>
                                </div>
                            </Col>
                            <Col className='text-center mb-3' style={{ width: '31%' }}>
                                <img src='https://placehold.co/500x300' alt='banner' className='img-fluid' style={{ borderRadius: 25 }} />
                                <div className='midpoint'>
                                    <Card className='mt-4' style={{ width: 500 }}>
                                        <Card.Header style={{ height: 100, borderRadius: 15, backgroundColor: '#ffca08' }}>
                                            <span style={{ fontSize: 30, fontWeight: 'bold' }}>ชื่อ - สกุล</span>
                                        </Card.Header>
                                        <Card.Body className='d-flex flex-column' style={{ minHeight: 250, backgroundColor: '#f37321', color: 'white', borderRadius: 15, marginTop: -40, fontSize: 18, textAlign: 'left' }}>
                                            <div><span style={{ fontWeight: 600 }}>Department :</span> -</div>
                                            <div><span style={{ fontWeight: 600 }}>Position :</span> -</div>
                                            <div><span style={{ fontWeight: 600 }}>Spotlight Story :</span> -</div>
                                            <button className='buttonnone mt-auto' style={{ color: 'white', textDecoration: 'underline' }} onClick={() => navigate('/spotlight_servicemind_view')}>View more</button>
                                        </Card.Body>
                                    </Card>
                                </div>
                            </Col>
                            <Col style={{ width: '3%' }}>
                                <button className='buttonnone'><FaChevronRight size={50} /></button>
                            </Col>
                        </Row>
                    </Col>
                </Row>
            </div>
            <Footer />
        </Container>
    )
}

export default SpotlightServicemind;