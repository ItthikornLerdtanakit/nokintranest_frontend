import { useEffect, useState, useRef } from 'react';

import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import Table from 'react-bootstrap/Table';
import Form from 'react-bootstrap/Form';

import type { NewsItem } from '../component/interfaces';

import Sidebar from '../component/sidebar';
import { get_news, get_images_news, save_news, update_news, delete_news } from '../component/connectdatabase';
import Pagination from '../component/pagination';
import { checkvalueinput } from '../component/functions';
import { alertsmall, alerterror, alertquestion } from '../component/sweetalerttwo';

import { Trash2, Pencil } from 'lucide-react';
import { FaPlus } from 'react-icons/fa';
import { FaChevronLeft } from 'react-icons/fa6';

const AddNews = () => {
    useEffect(() => {
        document.title = 'Manage News';
        get_database();
    }, []);

    const [Page, setPage] = useState('one');
    const [News, setNews] = useState<NewsItem[]>([]);
    const [NewsSelect, setNewsSelect] = useState<NewsItem>();
    const get_database = async () => {
        const result = await get_news();
        setNews(result);
    }

    const [CurrentNumberPage, setCurrentNumberPage] = useState(1);
    const StartIndex = (CurrentNumberPage - 1) * 4;
    const EndIndex = StartIndex + 4;
    const FilterNews = News.slice(StartIndex, EndIndex);

    const placeholder_path = 'https://placehold.co/420';
    const max_image = 7;
    const [Image, setImage] = useState<File[]>([]);
    const [Preview, setPreview] = useState<string[]>([]);
    const [Selected, setSelected] = useState(0);
    const ChooseRef = useRef<HTMLInputElement | null>(null);
    const mainsrcadd = Preview.length === 0 ? placeholder_path : Preview[Selected];
    const handleChoose = () => ChooseRef.current?.click();
    const SelectImageAdd = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files;
        if (!file || file.length === 0) return;
        const remain = max_image - Image.length;
        if (remain <= 0) return;
        const picked = Array.from(file).slice(0, remain);
        const url = picked.map((f) => URL.createObjectURL(f));
        setImage((prev) => {
            const next = [...prev, ...picked];
            return next;
        });
        setPreview((prev) => [...prev, ...url]);
        e.currentTarget.value = '';
        setSelected(Preview.length);
    };

    const removeimageadd = (index: number) => {
        setPreview((prev) => {
            const next = prev.filter((_, i) => i !== index);
            // ปรับ selected ไม่ให้ชี้ index ที่หายไป
            if (Selected >= next.length) {
                setSelected(Math.max(0, next.length - 1));
            }
            return next;
        });
        setImage((prev) => {
            const next = prev.filter((_, i) => i !== index);
            // ปรับ selected ไม่ให้ชี้ index ที่หายไป
            if (Selected >= next.length) {
                setSelected(Math.max(0, next.length - 1));
            }
            return next;
        });
    };

    const savenews = async () => {
        const title = document.getElementById('title') as HTMLInputElement;
        const content = document.getElementById('content') as HTMLInputElement;
        if (!title.value || !content.value) {
            checkvalueinput(title, title.value);
            checkvalueinput(content, content.value);
            alertsmall('warning', 'Please complete all required fields.');
            return;
        } else if (Image.length === 0) {
            alertsmall('warning', 'Please upload image news.');
            return;
        }
        const formData = new FormData();
        formData.append('title', title.value);
        formData.append('content', content.value);
        formData.append('create', 'Itthikorn Lerdtanakit');
        Image.forEach((file) => formData.append('image_news', file));
        const result = await save_news(formData);
        if (result === 'success') {
            alertsmall('success', 'Add Menu Image Successfully.');
            get_database();
            setImage([]);
            setPreview([]);
            setPage('one');
        } else {
            alerterror('You cannot log in. Please contact the system administrator for assistance.');
        }
    }

    const [GetImage, setGetImage] = useState<string[]>([]);
    const [ImageUpdate, setImageUpdate] = useState<File[]>([]);
    const mainsrcupdate = GetImage.length === 0 ? placeholder_path : GetImage[Selected];
    const editnews = async (row: NewsItem) => {
        setNewsSelect(row);
        setPage('two');
        const result = await get_images_news(Number(row.news_id));
        setGetImage(result);
    }

    const SelectImageUpdate = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files;
        if (!file || file.length === 0) return;
        const remain = max_image - Image.length;
        if (remain <= 0) return;
        const picked = Array.from(file).slice(0, remain);
        const url = picked.map((f) => URL.createObjectURL(f));
        setImageUpdate((prev) => {
            const next = [...prev, ...picked];
            return next;
        });
        setGetImage((prev) => [...prev, ...url]);
        e.currentTarget.value = '';
        setSelected(GetImage.length);
    };

    const removeimageupdate = (index: number) => {
        setGetImage((prev) => {
            const next = prev.filter((_, i) => i !== index);
            // ปรับ selected ไม่ให้ชี้ index ที่หายไป
            if (Selected >= next.length) {
                setSelected(Math.max(0, next.length - 1));
                console.log(Math.max(0, next.length - 1));
            }
            return next;
        });
    };

    const updatenews = async () => {
        const title = document.getElementById('title') as HTMLInputElement;
        const content = document.getElementById('content') as HTMLInputElement;
        if (!title.value || !content.value) {
            checkvalueinput(title, title.value);
            checkvalueinput(content, content.value);
            alertsmall('warning', 'Please complete all required fields.');
            return;
        } else if (GetImage.length === 0) {
            alertsmall('warning', 'Please upload image news.');
            return;
        }
        const oldimages = GetImage.filter(
            (url) => !url.startsWith("blob:")
        );
        const formData = new FormData();
        formData.append('news_id', String(NewsSelect!.news_id))
        formData.append('title', title.value);
        formData.append('content', content.value);
        formData.append('update', 'Itthikorn Lerdtanakit');
        formData.append('old_images', JSON.stringify(oldimages));
        ImageUpdate.forEach((file) => formData.append('image_update_news', file));
        const result = await update_news(formData);
        if (result === 'success') {
            alertsmall('success', 'Add Menu Image Successfully.');
            get_database();
            setImageUpdate([]);
            setGetImage([]);
            setNewsSelect(undefined);
            setPage('one');
        } else {
            alerterror('You cannot log in. Please contact the system administrator for assistance.');
        }
    }

    const deletenews = async (news_id: number, news_name: string) => {
        const response = await alertquestion(`Do you want to delete ${news_name} ?`);
        if (response.isConfirmed) {
            const result = await delete_news(news_id);
            if (result === 'success') {
                alertsmall('success', 'Delete File Successfully.');
                get_database();
            } else {
                alerterror('You cannot log in. Please contact the system administrator for assistance.');
            }
        }
    }

    return (
        <div className='d-flex'>
            <Sidebar page={8} />
            {Page === 'one' && (
                <Container fluid className='py-4 content flex-grow-1'>
                    <div className='title-section' style={{ fontSize: 26 }}>Manage News Page</div>
                    <Row className='mt-4'>
                        <Col md={12} className='d-flex justify-content-end'>
                            <Button variant='warning' onClick={() => setPage('two')}>Add News</Button>
                        </Col>
                        <Col md={12}>
                            <Row>
                                <div className='mt-2 '>
                                    <Col md={12} className='mt-2'>
                                        <Table className='text-center' style={{ width: '100%', backgroundColor: '#fff7d1', border: '3px solid #ffca2c', verticalAlign: 'middle' }}>
                                            <thead>
                                                <tr style={{ background: '#ffc107', verticalAlign: 'middle' }}>
                                                    <th>News No</th>
                                                    <th>News Title</th>
                                                    <th>News Count Image</th>
                                                    <th>News Create</th>
                                                    <th>News Date</th>
                                                    <th>Manage</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {FilterNews.map((row, i) => (
                                                    <tr key={row.news_id} style={{ background: i % 2 === 0 ? '#fff3cd' : '#ffecb5' }}>
                                                        <td>{i + 1}</td>
                                                        <td>{row.news_title}</td>
                                                        <td>{row.news_count_image}</td>
                                                        <td>{row.news_create_update}</td>
                                                        <td>{row.news_created_at}</td>
                                                        <td style={{ width: 170 }}>
                                                            <Button variant='info' className='me-2' onClick={() => editnews(row)}><Pencil size={18} /></Button>
                                                            <Button variant='dark' onClick={() => deletenews(Number(row.news_id), row.news_title)}><Trash2 size={18} /></Button>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </Table>
                                        <Pagination CountEmployee={News.length} ItemsPerPage={10} CurrentNumberPage={CurrentNumberPage} setCurrentNumberPage={setCurrentNumberPage} />
                                    </Col>
                                </div>
                            </Row>
                        </Col>
                    </Row>
                </Container>
            )}
            {Page === 'two' && (
                <Container fluid className='py-4 content flex-grow-1'>
                    <div className='title-section' style={{ fontSize: 26 }}>{NewsSelect ? 'Edit' : 'Add'} News - Manage Page News</div>
                    <Row className='mt-4 mb-3' style={{ fontSize: 15 }}>
                        <Col md={12}>
                            <button className='buttonnone' style={{ display: 'inline-flex', alignItems: 'center' }} onClick={() => { setNewsSelect(undefined); setPage('one'); }}><FaChevronLeft style={{ marginRight: 5 }} />Back To Manage News</button>
                        </Col>
                    </Row>
                    <Row>
                        <Col md={12}>
                            <span style={{ fontSize: 30, fontWeight: 600 }}>
                                <Form>
                                    <Form.Group>
                                        <Form.Label style={{ fontSize: 20 }}>Title:</Form.Label>
                                        <Form.Control type='text' id='title' onChange={(e) => checkvalueinput(e.target, e.target.value)} defaultValue={NewsSelect?.news_title} placeholder='Enter your text here...' />
                                    </Form.Group>
                                </Form>
                            </span>
                        </Col>
                    </Row>
                    <Row className='mt-5 mx-auto'>
                        <Col md={5} className='midpoint'>
                            <div>
                                {NewsSelect ? (
                                    <>
                                        <div className='position-relative'>
                                            <img src={mainsrcupdate} alt='image_new_preview' className={`rounded-4 border`} style={{ width: 420 }} />
                                        </div>
                                        <input type='file' className='d-none' accept='image/*' ref={ChooseRef} onChange={SelectImageUpdate} />
                                        {GetImage.map((src, i) => (
                                            <button key={i + 1} type='button' className='buttonnone me-3 mt-3' style={{ border: '1px solid black' }} onClick={() => setSelected(i)}>
                                                <div className='position-relative'>
                                                    <img src={src} alt='image_new' style={{ width: 50 }} />
                                                    <input type='button' value='✕' className='position-absolute top-0 end-0 btn btn-danger rounded-circle' style={{ width: 22, height: 22, padding: 0, fontSize: 12, transform: 'translate(50%, -50%)' }} onClick={(e) => { e.stopPropagation(); removeimageupdate(i); }} />
                                                </div>
                                            </button>
                                        ))}
                                        {GetImage.length < max_image && (
                                            <button type='button' className='buttonnone me-3 mt-3' style={{ width: 50, height: 48, border: '1px dashed black', borderRadius: 5 }} onClick={handleChoose}>
                                                <FaPlus />
                                            </button>
                                        )}
                                    </>
                                ) : (
                                    <>
                                        <div className='position-relative'>
                                            <img src={mainsrcadd} alt='image_new_preview' className={`rounded-4 border`} style={{ width: 420 }} />
                                        </div>
                                        {Preview.map((src, i) => (
                                            <button key={i + 1} type='button' className='buttonnone me-3 mt-3' style={{ border: '1px solid black' }} onClick={() => setSelected(i)}>
                                                <div className='position-relative'>
                                                    <img src={src} alt='image_new' style={{ width: 50 }} />
                                                    <input type='button' value='✕' className='position-absolute top-0 end-0 btn btn-danger rounded-circle' style={{ width: 22, height: 22, padding: 0, fontSize: 12, transform: 'translate(50%, -50%)' }} onClick={() => removeimageadd(Selected)} />
                                                </div>
                                            </button>
                                        ))}
                                        <input type='file' className='d-none' accept='image/*' ref={ChooseRef} onChange={SelectImageAdd} />
                                        {Preview.length < max_image && (
                                            <button type='button' className='buttonnone me-3 mt-3' style={{ width: 50, height: 48, border: '1px dashed black', borderRadius: 5 }} onClick={handleChoose}>
                                                <FaPlus />
                                            </button>
                                        )}
                                    </>
                                )}
                            </div>
                        </Col>
                        <Col md={7}>
                            <Form className='mb-4' onSubmit={(e) => e.preventDefault()}>
                                <Form.Group>
                                    <Form.Label>Content:</Form.Label>
                                    <Form.Control as='textarea' rows={20} id='content' onChange={(e) => checkvalueinput(e.target, e.target.value)} defaultValue={NewsSelect?.news_content} placeholder='Enter your text here...' />
                                </Form.Group>
                            </Form>
                        </Col>
                        <Col md={12} className='midpoint mt-3'>
                            {NewsSelect ? (
                                <Button variant='warning' onClick={updatenews}>Update News</Button>
                            ) : (
                                <Button variant='warning' onClick={savenews}>Save News</Button>
                            )}
                        </Col>
                    </Row>
                </Container>
            )}
        </div>
    )
}

export default AddNews;