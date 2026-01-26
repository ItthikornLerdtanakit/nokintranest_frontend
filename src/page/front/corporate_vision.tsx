import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

import type { CorporateVisionItem } from '../component/interfaces';

import Navbars from '../component/navbar';
import Footer from '../component/footer';
import { get_corporate_vision } from '../component/connectdatabase';

import { ChevronLeft } from 'lucide-react';

import Arrowplane from '../../assets/image/arrowplane.png'


const CorporateVision = () => {
    const navigate = useNavigate();

    useEffect(() => {
        document.title = 'Corporate Vision';
        get_database();
    }, []);

    const [CorporateVision, setCorporateVision] = useState<CorporateVisionItem>();
    const get_database = async () => {
        const result = await get_corporate_vision();
        const filterresult = result.find((item: CorporateVisionItem) => item.corporate_vision_status === 'Active');
        setCorporateVision(filterresult);
        
    }

    return (
        <Container fluid className='d-flex flex-column' style={{ height: '100vh' }}>
            <Navbars />
            <div className='page-scale flex-column midpoint'>
            <div style={{ width: 1700 }}>
                <Row className='mt-4 gx-5 gy-4' style={{ marginBottom: 220 }}>
                    <Col md={12} >
                        <button className='mb-3 ps-5 buttonnone' style={{ display: 'inline-flex', alignItems: 'center' }} onClick={() => navigate(-1)}><ChevronLeft style={{ marginRight: 5 }} />Back</button>
                    </Col>
                    <Col md={6} className='d-flex justify-content-start align-items-center' style={{ flexDirection: 'column', gap: 20 }}>
                        <span style={{ fontSize: 60, fontWeight: 600 }}>Corporate vision</span>
                        <video src={import.meta.env.VITE_IPADDRESS + import.meta.env.VITE_FILE_CORPORATE_VISION + CorporateVision?.corporate_vision_name } style={{ width: 600, height: 400 }} autoPlay loop muted playsInline controls> <track kind='captions' /></video>
                        <img src={Arrowplane} alt='banner' className='mt-4' style={{ width: 500 }} />
                    </Col>
                    <Col md={6}>
                        <Row>
                            <Col md={12} className='mb-3 d-flex mt-5'>
                                <div style={{ width: '100%', maxWidth: 540, minHeight: 500, backgroundColor: '#f6e6a0ff', padding: 'clamp(16px, 3vw, 25px)', borderRadius: 25, border: '5px solid #ffcb0b' }}>
                                    <div style={{ textAlign: 'left' }}>
                                        {CorporateVision?.corporate_vision_description?.split('\n').map((line, index) => (<div key={index + 1} style={{ whiteSpace: 'pre-line' }}><span className='me-2'>•</span>{line}</div>))}
                                    </div>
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

export default CorporateVision;