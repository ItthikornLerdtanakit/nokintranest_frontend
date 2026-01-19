import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

import type { NewsItem } from '../component/interfaces';

import Navbars from '../component/navbar';
import Footer from '../component/footer';
import { get_news, get_images_news } from '../component/connectdatabase';

import { FaChevronLeft } from 'react-icons/fa6';

const NewsUpdates = () => {
    const navigate = useNavigate();

    useEffect(() => {
        document.title = 'News Updates';
        get_database();
    }, []);

    const [News, setNews] = useState<NewsItem[]>([]);
    const [GetImage, setGetImage] = useState<Record<number, string | null>>({});
    const get_database = async () => {
        const result_news = await get_news();
        setNews(result_news);
        const image = await Promise.all(
            result_news.map(async (item: NewsItem) => {
                const images = await get_images_news(item.news_id!);
                return { id: item.news_id!, firstImage: images?.[0] || null };
            })
        ).then(results =>
            results.reduce((acc, cur) => { acc[cur.id] = cur.firstImage; return acc; }, {} as Record<number, string | null>)
        );
        setGetImage(image);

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
                            <span style={{ fontSize: 60, fontWeight: 600 }}>News Updates</span>
                        </Col>
                    </Row>
                    <Row className='mt-5'>
                        <Col md={12}>
                            <Row className='midpoint justify-content-center mx-auto'>
                                {News.slice(-4).length === 0 ? (
                                    <div className='midpoint mt-5'>
                                        <p style={{ fontSize: 30, fontWeight: 500 }}>No news available.</p>
                                    </div>
                                ) : (
                                    News.slice(-4)?.map((item, index) => (
                                        <Col md={3} key={index + 1} className='text-center mb-3' style={{ cursor: 'pointer' }} onClick={() => navigate('/news', { state: item })}>
                                            <div style={{ backgroundColor: '#e4dcd1', padding: 35, minHeight: 750 }}>
                                                <img src={GetImage[item.news_id!] || undefined} alt='banner' className='img-fluid' style={{ width: 280 }} />
                                                <div className='mt-4' style={{ textAlign: 'left' }}>
                                                    <p style={{ fontSize: 26, color: '#4f2f17', fontWeight: 600 }}>{item.news_title}</p>
                                                    <p style={{ color: '#121212' }}>{item.news_content.split('\n')[0]}</p>
                                                </div>
                                            </div>
                                        </Col>
                                    ))
                                )}
                            </Row>
                        </Col>
                    </Row>
                    <Row className='mt-5 mx-auto' style={{ maxWidth: 1800 }}>
                        {News.slice(-5, -4)?.map((item, index) => (
                            <Col key={index + 1} md={12} className='mb-3' onClick={() => navigate('/news', { state: item })}>
                                <Row className='mx-auto align-items-center' style={{ backgroundColor: '#e4dcd1' }}>
                                    <Col md='auto' className='p-2 ms-2'>
                                        <img src={GetImage[item.news_id!] || undefined} alt='banner' className='img-fluid' style={{ width: 80 }} />
                                    </Col>
                                    <Col md={10}>
                                        <div style={{ fontSize: 20, color: '#4f2f17', fontWeight: 600 }}>{item.news_title}</div>
                                        <div style={{ color: '#121212' }}>{item.news_content.split('\n')[0]}</div>
                                    </Col>
                                </Row>
                            </Col>
                        ))}
                    </Row>
                </div>
            </div>
            <Footer />
        </Container>
    )
}

export default NewsUpdates;