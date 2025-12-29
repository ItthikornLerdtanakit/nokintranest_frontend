import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';

import Navbars from '../component/navbar';
import Footer from '../component/footer';

import { FaRegCalendarAlt } from 'react-icons/fa';


const SnapLearn = () => {
    const navigate = useNavigate();

    useEffect(() => {
        document.title = 'Nok SnapLearn';
    }, []);

    return (
        <Container fluid className='d-flex flex-column' style={{ height: '100vh' }}>
            <Navbars />
            <div className='page-scale flex-column mb-5'>
                <Row className='mt-4'>
                    <Col md={12} className='mt-3 ps-5 position-relative'>
                        <button className='buttonnone d-flex align-items-center position-relative' style={{ zIndex: 2 }}  onClick={() => navigate('/calendar')}>
                            <FaRegCalendarAlt size={50} />
                            <span className='ms-2' style={{ fontSize: 24 }}>View more</span>
                        </button>
                        <div className='position-absolute top-50 start-50 translate-middle text-center' style={{ width: '100%', zIndex: 1 }}>
                            <span style={{ fontSize: 60, fontWeight: 600 }}>Training Courses</span>
                        </div>
                    </Col>
                </Row>
                <Row className='mt-5'>
                    <Col md={12}>
                        <Row className='midpoint gx-3 justify-content-center mx-auto' style={{ maxWidth: 1600 }}>
                            <Col md={4} className='text-center mb-3'>
                                <img src='https://placehold.co/500x300' alt='banner' className='img-fluid' style={{ borderRadius: 25 }} />
                                <div className='midpoint'>
                                    <Card className='mt-4' style={{ width: 500 }}>
                                        <Card.Header style={{ height: 100, borderRadius: 15, backgroundColor: '#ffca08' }}>
                                            <span style={{ fontSize: 30, fontWeight: 'bold' }}>Cabin Crew</span>
                                        </Card.Header>
                                        <Card.Body style={{ minHeight: 250, backgroundColor: '#f37321', color: 'white', borderRadius: 15, marginTop: -40, fontSize: 18, textAlign: 'left' }}>
                                            <div><span style={{ fontWeight: 600 }}>Date :</span> 12 December 2025</div>
                                            <div><span style={{ fontWeight: 600 }}>Time :</span> 09:00 – 12:00</div>
                                            <div><span style={{ fontWeight: 600 }}>Venue :</span> Flamingo Room, 4th Floor</div>
                                            <div><span style={{ fontWeight: 600 }}>Training Details :</span> Orientation and Introduction to Crew Regulations</div>
                                        </Card.Body>
                                    </Card>
                                </div>
                            </Col>
                            <Col md={4} className='text-center mb-3'>
                                <img src='https://placehold.co/500x300' alt='banner' className='img-fluid' style={{ borderRadius: 25 }} />
                                <div className='midpoint'>
                                    <Card className='mt-4' style={{ width: 500 }}>
                                        <Card.Header style={{ height: 100, borderRadius: 15, backgroundColor: '#ffca08' }}>
                                            <span style={{ fontSize: 30, fontWeight: 'bold' }}>Ground Operation</span>
                                        </Card.Header>
                                        <Card.Body style={{ minHeight: 250, backgroundColor: '#f37321', color: 'white', borderRadius: 15, marginTop: -40, fontSize: 18, textAlign: 'left' }}>
                                            <div><span style={{ fontWeight: 600 }}>Date :</span> 13 December 2025</div>
                                            <div><span style={{ fontWeight: 600 }}>Time :</span> 09:00 – 12:00</div>
                                            <div><span style={{ fontWeight: 600 }}>Venue :</span> Ground Ops Room, 2nd Floor</div>
                                            <div><span style={{ fontWeight: 600 }}>Training Details :</span> Ground Handling Procedures and Ramp Safety Awareness</div>
                                        </Card.Body>
                                    </Card>
                                </div>
                            </Col>
                            <Col md={4} className='text-center mb-3'>
                                <img src='https://placehold.co/500x300' alt='banner' className='img-fluid' style={{ borderRadius: 25 }} />
                                <div className='midpoint'>
                                    <Card className='mt-4' style={{ width: 500 }}>
                                        <Card.Header style={{ height: 100, borderRadius: 15, backgroundColor: '#ffca08' }}>
                                            <span style={{ fontSize: 30, fontWeight: 'bold' }}>Engineering</span>
                                        </Card.Header>
                                        <Card.Body style={{ minHeight: 250,  backgroundColor: '#f37321', color: 'white', borderRadius: 15, marginTop: -40, fontSize: 18, textAlign: 'left' }}>
                                            <div><span style={{ fontWeight: 600 }}>Date :</span> 16 December 2025</div>
                                            <div><span style={{ fontWeight: 600 }}>Time :</span> 13:00 – 16:00</div>
                                            <div><span style={{ fontWeight: 600 }}>Venue :</span> Falcon Room, 3rd Floor</div>
                                            <div><span style={{ fontWeight: 600 }}>Training Details :</span> Aircraft Systems Overview and Maintenance Safety Briefing</div>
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

export default SnapLearn;