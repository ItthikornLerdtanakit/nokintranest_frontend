import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';

import type { SnapLearnItem } from '../component/interfaces';

import Navbars from '../component/navbar';
import Footer from '../component/footer';
import { get_snaplearn } from '../component/connectdatabase';

import { FaRegCalendarAlt } from 'react-icons/fa';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa6';


const SnapLearn = () => {
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        document.title = 'Nok SnapLearn';
        if (location.state) {
            get_database(location.state);
        } else {
            get_database(new Date().toISOString().split('T')[0]);
        }
    }, []);

    const [SnapLearn, setSnapLearn] = useState<SnapLearnItem[]>([]);
    const [Start, setStart] = useState(0);
    const [End, setEnd] = useState(3);
    const get_database = async (date: string) => {
        const result = await get_snaplearn();
        const result_filter = result.filter((item: SnapLearnItem) => item.snaplearn_date === date && item.snaplearn_type === 'Traning Courses');
        setSnapLearn(result_filter);
    }

    return (
        <Container fluid className='d-flex flex-column' style={{ height: '100vh' }}>
            <Navbars />
            <div className='page-scale flex-column mb-5'>
                <Row className='mt-4'>
                    <Col md={12} className='mt-3 ps-5 position-relative'>
                        <button className='buttonnone d-flex align-items-center position-relative' style={{ zIndex: 2 }} onClick={() => navigate('/calendar')}>
                            <FaRegCalendarAlt size={50} /><span className='ms-2' style={{ fontSize: 24 }}>View more</span>
                        </button>
                        <div className='position-absolute top-50 start-50 translate-middle text-center' style={{ width: '100%', zIndex: 1 }}>
                            <span style={{ fontSize: 60, fontWeight: 600 }}>Training Courses</span>
                        </div>
                    </Col>

                </Row>
                <Row className='mt-5'>
                    <Col md={12}>
                        <Row className='align-items-stretch'>
                            <Col xs='auto' className='d-flex align-items-center'>
                                <button className='buttonnone' onClick={() => { Start && setStart(Start - 3); setEnd(End - 3); }} disabled={!Start} style={{ opacity: Start ? 1 : 0.3 }}><FaChevronLeft size={50} /></button>
                            </Col>
                            <Col>
                                <Row className='justify-content-center g-4'>
                                    {SnapLearn.slice(Start, End).map(item => (
                                        <Col key={item.snaplearn_id} md={4} className='text-center mb-3'>
                                            <img src={import.meta.env.VITE_IPADDRESS + import.meta.env.VITE_FILE_SNAPLEARN + item.snaplearn_image} alt='spotlight_employee' className='img-fluid' style={{ width: 500, height: 250, borderRadius: 25, objectFit: 'cover' }} />
                                            <div className='midpoint'>
                                                <Card className='mt-4' style={{ width: 500 }}>
                                                    <Card.Header style={{ height: 100, borderRadius: 15, backgroundColor: '#ffca08' }}>
                                                        <span style={{ fontSize: 30, fontWeight: 'bold' }}>{item.snaplearn_title}</span>
                                                    </Card.Header>
                                                    <Card.Body style={{ minHeight: 250, backgroundColor: '#f37321', color: 'white', borderRadius: 15, marginTop: -40, fontSize: 18, textAlign: 'left' }}>
                                                        <div><span style={{ fontWeight: 600 }}>Date :</span> {item.snaplearn_datefull}</div>
                                                        <div><span style={{ fontWeight: 600 }}>Time :</span> {item.snaplearn_timestart_edit} – {item.snaplearn_timeend_edit}</div>
                                                        <div><span style={{ fontWeight: 600 }}>Venue :</span> {item.snaplearn_venue}</div>
                                                        <div><span style={{ fontWeight: 600 }}>Training Details :</span> {item.snaplearn_detail}</div>
                                                    </Card.Body>
                                                </Card>
                                            </div>
                                        </Col>
                                    ))}
                                    {SnapLearn.length === 0 && (
                                        <Col md={12} className='midpoint' style={{ height: 634 }}>
                                            <div className='midpoint' style={{ width: '70%', height: 150, borderRadius: 15, backgroundColor: '#ffeda5', }}>
                                                <span style={{ fontSize: 30, fontWeight: 'bold' }}>There’s nothing scheduled for today.</span>
                                            </div>
                                        </Col>
                                    )}
                                </Row>
                            </Col>
                            <Col xs='auto' className='d-flex align-items-center'>
                                <button className='buttonnone' onClick={() => { End < SnapLearn.length && setEnd(End + 3); setStart(Start + 3) }} disabled={End >= SnapLearn.length} style={{ opacity: End < SnapLearn.length ? 1 : 0.3 }}><FaChevronRight size={50} /></button>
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