import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

import type { AnnouncementItem } from '../component/interfaces';

import Navbars from '../component/navbar';
import Footer from '../component/footer';
import { get_announcement } from '../component/connectdatabase';

import { FaChevronLeft } from 'react-icons/fa6';

const NewsUpdates = () => {
    const navigate = useNavigate();

    useEffect(() => {
        document.title = 'Announcement';
        get_database();
    }, []);

    const [Announcement, setAnnouncement] = useState<AnnouncementItem[]>([]);
    const get_database = async () => {
        const result = await get_announcement();
        setAnnouncement(result);
    }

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
                            <span style={{ fontSize: 60, fontWeight: 600 }}>Annoucement</span>
                        </Col>
                    </Row>
                    <Row className='mt-5'>
                        <Col md={12}>
                            <Row className='midpoint justify-content-center mx-auto'>
                                {Announcement.slice(-4).length === 0 ? (
                                    <div className='midpoint mt-5'>
                                        <p style={{ fontSize: 30, fontWeight: 500 }}>No announcements available.</p>
                                    </div>
                                ) : (
                                    Announcement.slice(-4).reverse()?.map((item, index) => (
                                        <div key={index + 1} className='mb-3' style={{ width: 350 }}>
                                            <button className='buttonnone d-flex flex-column' style={{ backgroundColor: '#ffeda5', padding: 35, minHeight: 450 }} onClick={() => navigate('/announcement_detail', { state: import.meta.env.VITE_IPADDRESS + import.meta.env.VITE_FILE_ANNOUNCEMENT + item.announcement_name })}>
                                                <div className='midpoint'>
                                                    <img src={import.meta.env.VITE_IPADDRESS + import.meta.env.VITE_FILE_ANNOUNCEMENT + item.announcement_name} alt='announcement' onLoad={(e: React.SyntheticEvent<HTMLImageElement>) => { const img = e.currentTarget; if (img.naturalHeight > img.naturalWidth) { img.style.height = '200px'; img.style.width = 'auto'; } else { img.style.width = '100%'; img.style.height = 'auto'; }}} style={{ maxWidth: 400, maxHeight: 200, objectFit: 'cover', borderRadius: 8, display: 'block' }} />
                                                </div>
                                                <div className='mt-4' style={{ textAlign: 'left' }}>
                                                    <p style={{ fontSize: 24, color: '#4f2f17', fontWeight: 600 }}>{item.announcement_title}</p>
                                                </div>
                                            </button>
                                        </div>
                                    ))
                                )}
                            </Row>
                        </Col>
                    </Row>
                    <Row className='mt-5 mx-auto' style={{ maxWidth: 1800 }}>
                        {Announcement.slice(-5, -4)?.map((item, index) => (
                           <button key={index + 1} className='buttonnone' onClick={() => navigate('/announcement_detail', { state: import.meta.env.VITE_IPADDRESS + import.meta.env.VITE_FILE_ANNOUNCEMENT + item.announcement_name })}>
                                 <Col md={12} className='mb-3'>
                                    <Row className='mx-auto align-items-center' style={{ backgroundColor: '#ffeda5' }}>
                                        <Col md='auto' className='p-2 ms-2'>
                                            <img src={import.meta.env.VITE_IPADDRESS + import.meta.env.VITE_FILE_ANNOUNCEMENT + item.announcement_name} alt='banner' className='img-fluid' style={{ width: 80, height: 80 }} />
                                        </Col>
                                        <Col md={10} style={{ display: 'flex', justifyContent: 'flex-start' }}>
                                            <div style={{ fontSize: 26, color: '#4f2f17', fontWeight: 600 }}>{item.announcement_title}</div>
                                        </Col>
                                    </Row>
                                </Col>
                           </button>
                        ))}
                    </Row>
                </div>
            </div>
            <Footer />
        </Container>
    )
}

export default NewsUpdates;