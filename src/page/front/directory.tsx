import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import InputGroup from 'react-bootstrap/InputGroup';
import Form from 'react-bootstrap/Form';

import Navbars from '../component/navbar';
import Footer from '../component/footer';

import { FaChevronLeft } from 'react-icons/fa6';
import { BsSearch } from 'react-icons/bs';

const Welfare = () => {
    const navigate = useNavigate();

    useEffect(() => {
        document.title = 'Employee Directory';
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
                            <span style={{ fontSize: 60, fontWeight: 600 }}>Employee Directory</span>
                        </Col>
                    </Row>
                    <Row className='mt-4 midpoint'>
                        <Col md={10} style={{ height: 600, backgroundColor: '#ffca08' }}>
                            <Row>
                                <Col md={12} className='mt-2'>
                                    <InputGroup style={{ height: 40 }}>
                                        <InputGroup.Text style={{ background: 'white', padding: '0 10px', height: 40, display: 'flex', alignItems: 'center' }}>
                                            <BsSearch size={14} />
                                        </InputGroup.Text>
                                        <Form.Control type='text' placeholder='Search...' style={{ height: 40, paddingTop: 0, paddingBottom: 0, fontSize: 20 }} />
                                    </InputGroup>
                                </Col>
                                <Col md={12} className='mt-3'>
                                    <div style={{ height: 520, backgroundColor: '#fff5ce', padding: 40 }}>
                                        <Row>
                                            <span style={{ fontSize: 24, fontWeight: 'bold' }}>All Departments</span>
                                            <Col md='auto'>
                                                <div className='ms-5 mt-3' style={{ fontSize: 20 }}>
                                                    <div className='mb-3'>PA - CEO Office</div>
                                                    <div className='mb-3'>PE - CFO Office</div>
                                                    <div className='mb-3'>PE - CFO Office</div>
                                                    <div className='mb-3'>PL - Deputy CEO</div>
                                                    <div className='mb-3'>PO - COO Office</div>
                                                    <div className='mb-3'>PP - CPO Office</div>
                                                    <div className='mb-3'>PS - CCO Office</div>
                                                </div>
                                            </Col>
                                            <Col md='auto'>
                                                <div className='ms-5 mt-3' style={{ fontSize: 20 }}>
                                                    <div className='mb-3'>+ AB-BC - Cargo</div>
                                                    <div className='mb-3'>+ EP - Procurement</div>
                                                    <div className='mb-3'>+ PN Information Technology</div>
                                                    <div className='mb-3'>+ PQ - Corporate Secretary And IR</div>
                                                    <div className='mb-3'>+ PT - Technical</div>
                                                    <div className='mb-3'>+ PV - Corporate Safety, Security and Quality</div>
                                                    <div className='mb-3'>+ XC - Plan Administrators_Board of Directors</div>
                                                </div>
                                            </Col>
                                            <Col md='auto'>
                                                <div className='ms-5 mt-3' style={{ fontSize: 20 }}>
                                                    <div className='mb-3'>+ AB-BC - Cargo</div>
                                                    <div className='mb-3'>+ EP - Procurement</div>
                                                    <div className='mb-3'>+ PN Information Technology</div>
                                                    <div className='mb-3'>+ PQ - Corporate Secretary And IR</div>
                                                    <div className='mb-3'>+ PT - Technical</div>
                                                    <div className='mb-3'>+ PV - Corporate Safety, Security and Quality</div>
                                                    <div className='mb-3'>+ XC - Plan Administrators_Board of Directors</div>
                                                </div>
                                            </Col>
                                        </Row>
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