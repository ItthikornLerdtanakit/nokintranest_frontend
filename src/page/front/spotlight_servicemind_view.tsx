import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';

import Navbars from '../component/navbar';
import Footer from '../component/footer';

import { FaChevronLeft } from 'react-icons/fa6';


const SpotlightServicemindView = () => {
    const navigate = useNavigate();

    useEffect(() => {
        document.title = 'Spotlight View - Service Mind';
    }, []);

    return (
        <Container fluid className='d-flex flex-column' style={{ height: '100vh' }}>
            <Navbars />
            <div className='page-scale flex-column mb-5'>
                <Row className='mt-4 ms-5'>
                    <Col md={12}>
                        <button className='mb-3 buttonnone' style={{ display: 'inline-flex', alignItems: 'center' }} onClick={() => navigate('/spotlight_servicemind')}><FaChevronLeft style={{ marginRight: 5 }} />Back</button>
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
                        <Row className='gx-3 justify-content-center mx-auto' style={{ maxWidth: 1600 }}>
                            <Col className='mb-3'>
                                <div className='d-flex align-items-center gap-4'>
                                    <img src='https://placehold.co/300x500' alt='banner' className='img-fluid' style={{ borderRadius: 25 }} />
                                    <Card  style={{ width: 1300 }}>
                                        <Card.Header style={{ height: 100, borderRadius: 15, backgroundColor: '#ffca08', textAlign: 'center' }}>
                                            <span style={{ fontSize: 30, fontWeight: 'bold' }}>น.ส.ธัวลักษณ์ คริสมาส</span>
                                        </Card.Header>
                                        <Card.Body className='d-flex flex-column dot-fill'
                                            style={{ minHeight: 430, backgroundColor: '#f37321', color: 'white', borderRadius: 15, marginTop: -40, fontSize: 18, }}>
                                            <div><b>Department :</b> Onboard Experience (Cabin Crew)</div>
                                            <div><b>Position :</b> Cabin Crew</div>
                                            <div>
                                                <b>Spotlight Story :</b> supporting fellow crew members with a positive attitude
                                            </div>
                                        </Card.Body>
                                    </Card>
                                </div>
                            </Col>
                        </Row>

                    </Col>
                </Row>
            </div>
            <Footer />
        </Container>
    )
}

export default SpotlightServicemindView;