import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

import type { DocumentItem } from '../component/interfaces';

import Navbars from '../component/navbar';
import Footer from '../component/footer';
import { get_document } from '../component/connectdatabase';

import { FaChevronLeft } from 'react-icons/fa6';
import { MdOutlineFileDownload } from 'react-icons/md';

const NewsUpdates = () => {
    const navigate = useNavigate();

    useEffect(() => {
        document.title = 'Document';
        get_database();
    }, []);

    const [Document, setDocument] = useState<DocumentItem[]>([]);
    const [Count, setCount] = useState(0);
    const get_database = async () => {
        const result = await get_document();
        setDocument(result);
        setCount(20 - result.length);
    }
    const downloadfile = (filename: string) => {
        const url = import.meta.env.VITE_IPADDRESS + import.meta.env.VITE_FILE_DOCUMENT + filename;
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        a.remove()
    };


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
                            <span style={{ fontSize: 60, fontWeight: 600 }}>Document</span>
                        </Col>
                    </Row>
                    <Row className='mt-3'>
                        <div className='table-header' style={{ fontSize: 24 }}>
                            <div>Document Number</div>
                            <div>Name</div>
                            <div>Modified By</div>
                            <div>Manage</div>
                        </div>
                        {Document?.map(item => (
                            <div key={item.document_id} className='table-row'>
                                <div>{item.document_number}</div>
                                <div>{item.document_name}</div>
                                <div>{item.document_create_update}&nbsp;&nbsp;&nbsp;{item.document_created_at_show}</div>
                                <div><button className='buttonnone' onClick={() => downloadfile(item.document_filename)}><MdOutlineFileDownload size={24} /></button></div>
                            </div>
                        ))}
                        <div className='muted-lines'>
                            {Array.from({ length: Count }).map((_, i) => (
                                <div key={i + 1}></div>
                            ))}
                        </div>
                    </Row>
                </div>
            </div>
            <Footer />
        </Container>
    )
}

export default NewsUpdates;