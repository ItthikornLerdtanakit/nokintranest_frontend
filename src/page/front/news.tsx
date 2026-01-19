import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

import type { NewsItem } from '../component/interfaces';

import Navbars from '../component/navbar';
import Footer from '../component/footer';
import { get_images_news } from '../component/connectdatabase';

import { FaChevronLeft } from 'react-icons/fa6';

const News = () => {
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        document.title = 'News';
        if (!location.state) {
            navigate(-1);
        }
        get_database();
    }, []);

    const [Selected, setSelected] = useState<number>(0);
    const [News, setNews] = useState<NewsItem>();
    const [GetImage, setGetImage] = useState<string[]>([]);
    const get_database = async () => {
        setNews(location.state);
        const result = await get_images_news(location.state?.news_id);
        setGetImage(result);
    }

    return (
        <Container fluid className='d-flex flex-column' style={{ height: '100vh' }}>
            <Navbars />
            <div className='page-scale flex-column mb-5 midpoint'>
                <div style={{ width: 1700 }}>
                    <Row className='mt-4'>
                        <Col md={12}>
                            <button className='buttonnone' style={{ display: 'inline-flex', alignItems: 'center' }} onClick={() => navigate('/newsupdates')}><FaChevronLeft style={{ marginRight: 5 }} />Back</button>
                        </Col>
                    </Row>
                    <Row>
                        <Col md={12} className='text-center'>
                            <span style={{ fontSize: 40, fontWeight: 600 }}>{News?.news_title}</span>
                        </Col>
                    </Row>
                    <Row className='mt-5 mx-auto'>
                        <Col md={5}>
                            <div className='position-relative'>
                                <img src={GetImage[Selected]} alt='test' className={`rounded-4 border hero-variant-${Selected}`} style={{ width: 600 }} />
                            </div>
                            {GetImage.map((src, i) => (
                                <button key={i + 1} type='button' className='buttonnone me-3 mt-3' style={{ border: '1px solid black' }} onClick={() => setSelected(i)}>
                                    <img src={src} alt='test' style={{ width: 70 }} />
                                </button>
                            ))}
                        </Col>
                        <Col md={7}>
                            <p style={{ whiteSpace: 'pre-line' }}>{News?.news_content}</p>
                        </Col>
                    </Row>
                </div>
            </div>
            <Footer />
        </Container>
    )
}

export default News;