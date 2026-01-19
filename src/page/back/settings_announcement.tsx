import { useEffect, useState, useRef } from 'react';

import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import Table from 'react-bootstrap/Table';
import Form from 'react-bootstrap/Form';

import type { FileInfoTypeItem, AnnouncementItem } from '../component/interfaces';

import Sidebar from '../component/sidebar';
import { get_announcement, save_announcement, delete_announcement } from '../component/connectdatabase';
import Pagination from '../component/pagination';
import { FormatSize, checkvalueinput } from '../component/functions';
import { alertsmall, alerterror, alertquestion } from '../component/sweetalerttwo';
import Modaleditannouncement from '../component/modal/modaleditannouncement';

import { Upload, Check, X, FileImage, HardDrive, FileType, Trash2, Pencil } from 'lucide-react';

const SettingsAnnouncement = () => {
    useEffect(() => {
        document.title = 'Settings Announcement';
        get_database();
    }, [])

    const [Announcement, setAnnouncement] = useState<AnnouncementItem[]>([]);
    const get_database = async () => {
        const result = await get_announcement();
        setAnnouncement(result);
    }

    const ChooseRef = useRef<HTMLInputElement | null>(null);
    const [FileInfo, setFileInfo] = useState<FileInfoTypeItem | null>(null);
    const [Preview, setPreview] = useState('');
    const [FileAnnouncement, setFileAnnouncement] = useState<File | null>(null);

    const [CurrentNumberPage, setCurrentNumberPage] = useState(1);
    const StartIndex = (CurrentNumberPage - 1) * 4;
    const EndIndex = StartIndex + 4;
    const FilterAnnouncement = Announcement.slice(StartIndex, EndIndex);

    const SelectImage = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setFileAnnouncement(file);
            setFileInfo({
                name: file.name,
                size: file.size,
                type: file.type || 'Unknown',
                lastModified: new Date(file.lastModified).toLocaleString(),
            });
            if (file.type.startsWith('image/')) {
                const reader = new FileReader();
                reader.onload = () => setPreview(reader.result as string);
                reader.readAsDataURL(file);
            } else {
                setPreview('');
            }
        } else {
            setFileAnnouncement(null);
            setFileInfo(null);
            setPreview('');
            if (ChooseRef.current) ChooseRef.current.value = '';
        }
    };
    const handleChoose = () => ChooseRef.current?.click();

    const saveannouncement = async () => {
        const title = document.getElementById('title') as HTMLInputElement;
        if (!title.value) {
            checkvalueinput(title, title.value);
            alertsmall('warning', 'Please complete all required fields.');
            return;
        }
        const formData = new FormData();
        formData.append('announcement_title', title.value);
        formData.append('image_announcement', FileAnnouncement!);
        const result = await save_announcement(formData);
        if (result === 'success') {
            alertsmall('success', 'Add Announcement Image Successfully.');
            get_database();
            setFileAnnouncement(null);
            setFileInfo(null);
            setPreview('');
        } else {
            alerterror('You cannot log in. Please contact the system administrator for assistance.');
        }
    }

    const deletemenu = async (menu_id: number, menu_name: string) => {
        const response = await alertquestion(`Do you want to delete ${menu_name} ?`);
        if (response.isConfirmed) {
            const result = await delete_announcement(menu_id, menu_name);
            if (result === 'success') {
                alertsmall('success', 'Delete Announcement Image Successfully.');
                get_database();
            } else {
                alerterror('You cannot log in. Please contact the system administrator for assistance.');
            }
        }
    }

    const [ShowModal, setShowModal] = useState(false);
    const [AnnouncementID, setAnnouncementID] = useState(0);
    const [AnnouncementTitle, setAnnouncementTitle] = useState('');
    const OpenModalEdit = (announcement_id: number, announcement_title: string) => {
        setAnnouncementID(announcement_id);
        setAnnouncementTitle(announcement_title);
        setShowModal(true);
    }
    const handleCloseModal = () => setShowModal(false);

    return (
        <div className='d-flex'>
            <Sidebar page={9} />
            <Container fluid className='py-4 content flex-grow-1'>
                <div className='title-section' style={{ fontSize: 26 }}>Settings Announcement Home Page</div>
                <Row className='mt-4'>
                    <Col md={12}>
                        <Row>
                            <div className='mt-2 '>
                                <Col md={12} className='midpoint' style={{ gap: 30 }}>
                                    {Announcement.slice(-4)?.map((item, i) => (
                                        <div key={i + 1} className='text-center mb-3' style={{ width: 300 }}>
                                            <div style={{ backgroundColor: '#ffeda5', padding: 35, minHeight: 500 }}>
                                                <div className='midpoint'>
                                                    <img src={import.meta.env.VITE_IPADDRESS + '/uploads/announcement/' + item.announcement_name} alt='announcement' onLoad={(e: React.SyntheticEvent<HTMLImageElement>) => { const img = e.currentTarget; if (img.naturalHeight > img.naturalWidth) { img.style.height = '200px'; img.style.width = 'auto'; } else { img.style.width = '100%'; img.style.height = 'auto'; }}} style={{ maxWidth: 400, maxHeight: 200, objectFit: 'cover', borderRadius: 8, display: 'block' }} />
                                                </div>
                                                <div className='mt-4' style={{ textAlign: 'left' }}>
                                                    <p style={{ fontSize: 24, color: '#4f2f17', fontWeight: 600 }}>{item.announcement_title}</p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </Col>
                                <Col md={12} className='mt-3'>
                                    {Preview ? (
                                        <div style={{ border: '2px dashed #d3d9e3', borderRadius: 12, padding: '20px 25px' }}>
                                            <h4 className='mb-3' style={{ top: 15, left: 20, fontWeight: 600, margin: 0 }}>Upload Image</h4>
                                            <Row className='align-items-center'>
                                                <Col md={4}>
                                                    <img src={Preview} alt='menu' style={{ width: '100%' }} />
                                                </Col>
                                                <Col md={3}>
                                                    <Row>
                                                        <h4><strong>Detail Image</strong></h4>
                                                        <Col md={12} className='mt-2 d-flex align-items-center gap-2'>
                                                            <FileImage size={28} />
                                                            <div>
                                                                <strong>File Image Name</strong>
                                                                <div style={{ maxWidth: 300, wordBreak: 'break-word', overflowWrap: 'anywhere' }}>{FileInfo?.name}</div>
                                                            </div>
                                                        </Col>
                                                        <Col md={12} className='mt-2 d-flex align-items-center gap-2'>
                                                            <HardDrive />
                                                            <div>
                                                                <strong>File Image Size</strong>
                                                                <div>{FormatSize(FileInfo!.size)}</div>
                                                            </div>
                                                        </Col>
                                                        <Col md={12} className='mt-2 d-flex align-items-center gap-2'>
                                                            <FileType />
                                                            <div>
                                                                <strong>File Image Type</strong>
                                                                <div>{FileInfo?.type}</div>
                                                            </div>
                                                        </Col>
                                                    </Row>
                                                </Col>
                                                <Col md={5}>
                                                    <Form className='mb-4'>
                                                        <Form.Group>
                                                            <Form.Label>Title:</Form.Label>
                                                            <Form.Control type='text' id='title' onChange={(e) => checkvalueinput(e.target, e.target.value)} placeholder='Enter your text here...' />
                                                        </Form.Group>
                                                    </Form>
                                                </Col>
                                            </Row>
                                            <div className='mt-2 midpoint'>
                                                <Button variant='dark' className='me-2 midpoint' onClick={() => { setPreview(''); setFileInfo(null) }}><X className='me-1' />Cancel</Button>
                                                <Button variant='warning' className='me-2 midpoint' onClick={saveannouncement}><Check className='me-1' />Save</Button>
                                            </div>
                                        </div>
                                    ) : (
                                        <button className='buttonnone w-100 border-2 border-dashes rounded-lg p-6 mb-6' onClick={handleChoose}>
                                            <div className='position-relative d-flex flex-column justify-content-center align-items-center text-center' style={{ border: '2px dashed #d3d9e3', borderRadius: 12, height: 260, color: '#6b7280', padding: '20px 25px' }}>
                                                <h4 style={{ position: 'absolute', top: 15, left: 20, fontWeight: 600, color: '#374151', margin: 0 }}>Upload Image</h4>
                                                <Upload style={{ fontSize: 50 }} />
                                                <input type='file' className='d-none' accept='image/*' ref={ChooseRef} onChange={SelectImage} />
                                                <p className='mt-2 mb-1' style={{ color: '#6b7280' }}>Click to upload an image</p>
                                                <small style={{ color: '#9aa1b2' }}>Supports JPG and PNG files (recommended size: 250×250px).</small>
                                            </div>
                                        </button>
                                    )}
                                </Col>
                                <Col md={12} className='mt-2'>
                                    <Table className='text-center' style={{ width: '100%', backgroundColor: '#fff7d1', border: '3px solid #ffca2c', verticalAlign: 'middle' }}>
                                        <thead>
                                            <tr style={{ background: '#ffc107', verticalAlign: 'middle' }}>
                                                <th>Announcement No</th>
                                                <th>Announcement Name</th>
                                                <th>Announcement Title</th>
                                                <th>Announcement Size</th>
                                                <th>Announcement Date</th>
                                                <th>Manage</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {FilterAnnouncement.map((row, i) => (
                                                <tr key={row.announcement_id} style={{ background: i % 2 === 0 ? '#fff3cd' : '#ffecb5' }}>
                                                    <td>{i + 1}</td>
                                                    <td>{row.announcement_name}</td>
                                                    <td>{row.announcement_title}</td>
                                                    <td>{FormatSize(row.announcement_size)}</td>
                                                    <td>{row.announcement_created_at}</td>
                                                    <td style={{ width: 170 }}>
                                                        <Button variant='info' className='me-2' onClick={() => OpenModalEdit(Number(row.announcement_id), row.announcement_title)}><Pencil size={18} /></Button>
                                                        <Button variant='dark' onClick={() => deletemenu(Number(row.announcement_id), row.announcement_name)}><Trash2 size={18} /></Button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </Table>
                                    <Pagination CountEmployee={Announcement.length} ItemsPerPage={4} CurrentNumberPage={CurrentNumberPage} setCurrentNumberPage={setCurrentNumberPage} />
                                </Col>
                            </div>
                        </Row>
                    </Col>
                </Row>
            </Container>
            <Modaleditannouncement ShowModal={ShowModal} handleCloseModal={handleCloseModal} AnnouncementID={AnnouncementID} AnnouncementTitle={AnnouncementTitle} get_database={get_database} />
        </div>
    )
}

export default SettingsAnnouncement;