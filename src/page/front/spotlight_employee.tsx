import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';

import type { SpotLightItem } from '../component/interfaces';

import Navbars from '../component/navbar';
import Footer from '../component/footer';
import { get_spotlight } from '../component/connectdatabase';

import { FaChevronLeft, FaChevronRight } from 'react-icons/fa6';


const SpotlightEmployee = () => {
    const location = useLocation();
    const navigate = useNavigate();

    const [Title, setTitle] = useState('');
    useEffect(() => {
        if (!location.state) {
            navigate(-1);
        }
        const result = location.state.title.toLowerCase().replaceAll(/\b\w/g, (ch: string) => ch.toUpperCase());
        setTitle(result);
        document.title = `Spotlight - ${result}`;
        get_database();
    }, []);

    const [Spotlight, setSpotlight] = useState<SpotLightItem[]>([]);
    const [Start, setStart] = useState(0);
    const [End, setEnd] = useState(3);
    const get_database = async () => {
        const result = await get_spotlight();
        const result_filter = result.filter((item: SpotLightItem) => item.spotlight_type === location.state.redirect);
        setSpotlight(result_filter);
    }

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
                            <div className='title-main'>{Title}</div>
                            <div className='title-sub'>OF THE MONTH</div>
                        </div>
                    </Col>
                </Row>
                <Row className='mt-5 justify-content-between align-items-center'>
                    <Col md={12} className='mx-auto midpoint'>
                        <Row className='align-items-stretch' style={{ width: 1800 }}>
                            <Col xs='auto' className='d-flex align-items-center'>
                                <button className='buttonnone' onClick={() => { Start && setStart(Start - 3); setEnd(End - 3); }} disabled={!Start} style={{ opacity: Start ? 1 : 0.3 }}><FaChevronLeft size={50} /></button>
                            </Col>
                            <Col>
                                <Row className='justify-content-center g-4'>
                                    {Spotlight.slice(Start, End).map(item => (
                                        <Col key={item.spotlight_id} md={4} className='text-center mb-3'>
                                            <img src={import.meta.env.VITE_IPADDRESS + import.meta.env.VITE_FILE_SPOTLIGHT + item.spotlight_image} alt='spotlight_employee' className='img-fluid' style={{ width: 500, height: 300, borderRadius: 25, objectFit: 'cover' }} />
                                            <div className='midpoint'>
                                                <Card className='mt-2' style={{ width: 500, marginInline: 'auto' }}>
                                                    <Card.Header style={{ height: 100, borderRadius: 15, backgroundColor: '#ffca08', }}>
                                                        <span style={{ fontSize: 30, fontWeight: 'bold' }}>{item.spotlight_name}</span>
                                                    </Card.Header>
                                                    <Card.Body
                                                        className='d-flex flex-column'
                                                        style={{ minHeight: 250, backgroundColor: '#f37321', color: 'white', borderRadius: 15, marginTop: -40, fontSize: 18, textAlign: 'left' }}>
                                                        <div><span style={{ fontWeight: 600 }}>Department :</span> {item.spotlight_department}</div>
                                                        <div><span style={{ fontWeight: 600 }}>Position :</span> {item.spotlight_position}</div>
                                                        <div><span style={{ fontWeight: 600 }}>Spotlight Story :</span> {item.spotlight_story}</div>
                                                        <button className='buttonnone mt-auto' style={{ color: 'white', textDecoration: 'underline' }} onClick={() => navigate('/spotlight_employee_view', { state: { dataall: location.state, data: item, title: Title } })}>View more</button>
                                                    </Card.Body>
                                                </Card>
                                            </div>
                                        </Col>
                                    ))}
                                    {Spotlight.length === 0 && (
                                        <Col md={12} className='midpoint' style={{ height: 634 }}>
                                            <div className='midpoint' style={{ width: '70%', height: 150, borderRadius: 15, backgroundColor: '#ffeda5', }}>
                                                <span style={{ fontSize: 30, fontWeight: 'bold' }}>No spotlight data is available for this topic for the current month.</span>
                                            </div>
                                        </Col>
                                    )}
                                </Row>
                            </Col>
                            <Col xs='auto' className='d-flex align-items-center'>
                                <button className='buttonnone' onClick={() => { End < Spotlight.length && setEnd(End + 3); setStart(Start + 3) }} disabled={End >= Spotlight.length} style={{ opacity: End < Spotlight.length ? 1 : 0.3 }}><FaChevronRight size={50} /></button>
                            </Col>
                        </Row>
                    </Col>
                </Row>
            </div>
            <Footer />
        </Container>
    )
}

export default SpotlightEmployee;