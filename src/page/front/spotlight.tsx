import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

import Navbars from '../component/navbar';
import Footer from '../component/footer';

import { FaChevronLeft } from 'react-icons/fa6';


const Spotlight = () => {
    const navigate = useNavigate();

    useEffect(() => {
        document.title = 'Spotlight';
    }, []);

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
                            <Col md={4} className='text-center mb-3'>
                                <img src='https://placehold.co/400x600' alt='banner' className='img-fluid' style={{ borderRadius: 25 }} />
                                <div className='midpoint'>
                                    <button className='btn mt-3' style={{ height: 70, width: 400, backgroundColor: '#ffeda5', fontSize: 20 }} onClick={() => navigate('/spotlight_servicemind')}>SERVICE MIND</button>
                                </div>
                            </Col>
                            <Col md={4} className='text-center mb-3' style={{ width: '31%' }}>
                                <img src='https://placehold.co/400x600' alt='banner' className='img-fluid' style={{ borderRadius: 25 }} />
                                <div className='midpoint'>
                                    <button className='btn mt-3' style={{ height: 70, width: 400, backgroundColor: '#ffeda5', fontSize: 20 }} onClick={() => navigate('/spotlight_teamwork')}>TEAMWORK</button>
                                </div>
                            </Col>
                            <Col md={4} className='text-center mb-3' style={{ width: '31%' }}>
                                <img src='https://placehold.co/400x600' alt='banner' className='img-fluid' style={{ borderRadius: 25 }} />
                                <div className='midpoint'>
                                    <button className='btn mt-3' style={{ height: 70, width: 400, backgroundColor: '#ffeda5', fontSize: 20 }} onClick={() => navigate('/spotlight_dedication')}>DEDICATION</button>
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

export default Spotlight