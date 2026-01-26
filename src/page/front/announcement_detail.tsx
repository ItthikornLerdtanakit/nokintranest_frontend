import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

import Navbars from '../component/navbar';
import Footer from '../component/footer';

import { FaChevronLeft } from 'react-icons/fa6';

const NewsUpdates = () => {
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        document.title = 'Announcement Detail';
        if (!location.state) {
            navigate(-1);
        }
    }, []);

    return (
        <Container fluid className='d-flex flex-column' style={{ height: '100vh' }}>
            <Navbars />
            <div className='page-scale flex-column mb-5 midpoint'>
                <div style={{ width: 1700 }}>
                    <Row className='mt-4'>
                        <Col md={12}>
                            <button className='buttonnone' style={{ display: 'inline-flex', alignItems: 'center' }} onClick={() => navigate('/announcement')}><FaChevronLeft style={{ marginRight: 5 }} />Back</button>
                        </Col>
                    </Row>
                    <Row className='mt-3'>
                        <Col md={12} className='text-center'>
                            <div className='midpoint'>
                                <img src={location.state} alt='announcement' onLoad={(e: React.SyntheticEvent<HTMLImageElement>) => { const img = e.currentTarget; if (img.naturalHeight > img.naturalWidth) { img.style.height = '1000px'; img.style.width = 'auto'; } else { img.style.width = '100%'; img.style.height = 'auto'; }}} style={{ maxWidth: '100%', maxHeight: 1000, objectFit: 'cover', borderRadius: 8, display: 'block' }} />
                            </div>
                        </Col>
                    </Row>
                </div>
            </div>
            <Footer />
        </Container>
    )
}

export default NewsUpdates;