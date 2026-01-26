import { useEffect, useState, useRef } from 'react';

import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import Table from 'react-bootstrap/Table';
import Form from 'react-bootstrap/Form';

import type { FileInfoTypeItem, CorporateVisionItem } from '../component/interfaces';

import Sidebar from '../component/sidebar';
import { get_corporate_vision, save_corporate_vision, update_default_corporate_vision, delete_corporate_vision } from '../component/connectdatabase';
import Pagination from '../component/pagination';
import { FormatSize, checkvalueinput } from '../component/functions';
import { alertsmall, alerterror, alertquestion } from '../component/sweetalerttwo';
import Modaleditcorporatevision from '../component/modal/modaleditcorporatevision';

import { Upload, Check, X, FileImage, HardDrive, FileType, Trash2, Pencil } from 'lucide-react';

const SettingsCorporateVision = () => {
    useEffect(() => {
        document.title = 'Settings Corporate Vision';
        get_database();
    }, [])

    const [CorporateVision, setCorporateVision] = useState<CorporateVisionItem[]>([]);
    const [DefaultCorporateVision, setDefaultCorporateVision] = useState([{ url: '', description: '' }]);
    const get_database = async () => {
        const result = await get_corporate_vision();
        setCorporateVision(result);
        setDefaultCorporateVision(() => {
            const findactive = result.find((item: CorporateVisionItem) => item.corporate_vision_status === 'Active');
            const updatedCorporateVision: any[] = [];
            let url = ''
            if (findactive.corporate_vision_type === 'link') {
                url = findactive.corporate_vision_name;
            } else {
                url = import.meta.env.VITE_IPADDRESS + import.meta.env.VITE_FILE_CORPORATE_VISION + findactive.corporate_vision_name;
            }
            updatedCorporateVision.push({
                url: url,
                description: findactive.corporate_vision_description
            });
            return updatedCorporateVision;

        });
    }

    const ChooseRef = useRef<HTMLInputElement | null>(null);
    const [FileInfo, setFileInfo] = useState<FileInfoTypeItem | null>(null);
    const [Preview, setPreview] = useState('');
    const [FileCorporateVision, setFileCorporateVision] = useState<File | null>(null);

    const [CurrentNumberPage, setCurrentNumberPage] = useState(1);
    const StartIndex = (CurrentNumberPage - 1) * 4;
    const EndIndex = StartIndex + 4;
    const FilterCorporateVision = CorporateVision.slice(StartIndex, EndIndex);

    const SelectVideo = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setFileCorporateVision(file);
            setFileInfo({
                name: file.name,
                size: file.size,
                type: file.type || 'Unknown',
                lastModified: new Date(file.lastModified).toLocaleString(),
            });
            if (file.type.startsWith('video/')) {
                const reader = new FileReader();
                reader.onload = () => setPreview(reader.result as string);
                reader.readAsDataURL(file);
            } else {
                setPreview('');
            }
        } else {
            setFileCorporateVision(null);
            setFileInfo(null);
            setPreview('');
            if (ChooseRef.current) ChooseRef.current.value = '';
        }
    };
    const handleChoose = () => ChooseRef.current?.click();

    const savecv = async () => {
        const description = document.getElementById('description') as HTMLInputElement;
        if (!description.value) {
            checkvalueinput(description, description.value);
            alertsmall('warning', 'Please complete all required fields.');
            return;
        }
        const formData = new FormData();
        formData.append('corporate_vision_description', description.value);
        formData.append('image_corporate_vision', FileCorporateVision!);
        const result = await save_corporate_vision(formData);
        if (result === 'success') {
            alertsmall('success', 'Add Corporate Vision Video Successfully.');
            get_database();
            setFileCorporateVision(null);
            setFileInfo(null);
            setPreview('');
        } else {
            alerterror('You cannot log in. Please contact the system administrator for assistance.');
        }
    }

    const updatedefaultcorporatevision = async (corporate_vision_id: number) => {
        const result = await update_default_corporate_vision(corporate_vision_id, 'Active');
        if (result === 'success') {
            alertsmall('success', 'Update Banner Default Image Successfully.');
            get_database();
        } else {
            alerterror('You cannot log in. Please contact the system administrator for assistance.');
        }
    }

    const deletecorporatevision = async (corporate_vision_id: number, corporate_vision_name: string, corporate_vision_type: string) => {
        const response = await alertquestion(`Do you want to delete ${corporate_vision_name} ?`);
        if (response.isConfirmed) {
            const result = await delete_corporate_vision(corporate_vision_id, corporate_vision_name, corporate_vision_type);
            if (result === 'success') {
                alertsmall('success', 'Delete Corporate Menu Image Successfully.');
                get_database();
            } else {
                alerterror('You cannot log in. Please contact the system administrator for assistance.');
            }
        }
    }

    const [ShowModal, setShowModal] = useState(false);
    const [CorporateVisionID, setCorporateVisionID] = useState(0);
    const [CorporateVisionDescription, setCorporateVisionDescription] = useState('');
    const OpenModalEdit = (corporate_vision_id: number, corporate_vision_description: string) => {
        setCorporateVisionID(corporate_vision_id);
        setCorporateVisionDescription(corporate_vision_description);
        setShowModal(true);
    }
    const handleCloseModal = () => setShowModal(false);

    return (
        <div className='d-flex'>
            <Sidebar page={5} />
            <Container fluid className='py-4 content flex-grow-1'>
                <div className='title-section' style={{ fontSize: 26 }}>Settings Corporate Vision Page</div>
                <Row className='mt-4'>
                    <Col md={12}>
                        <Row>
                            <div className='mt-2'>
                                <Col xs={12} className='midpoint'>
                                    <Row className='gy-4' style={{ width: '100%' }}>
                                        <Col xs={12} md={6} className='d-flex align-items-center' style={{ flexDirection: 'column', gap: 20, textAlign: 'center' }}>
                                            <span style={{ fontSize: 'clamp(32px, 5vw, 60px)', fontWeight: 600 }}>Corporate vision</span>
                                            <video src={DefaultCorporateVision[0]?.url} style={{ width: 650, height: 400 }} controls> <track kind='captions' /></video>
                                        </Col>
                                        <Col xs={12} md={6} className='d-flex justify-content-center'>
                                            <div style={{ width: '100%', maxWidth: 540, minHeight: 500, backgroundColor: '#f6e6a0ff', padding: 'clamp(16px, 3vw, 25px)', borderRadius: 25, border: '5px solid #ffcb0b' }}>
                                                <div style={{ textAlign: 'left' }}>
                                                    {DefaultCorporateVision[0]?.description?.split('\n').map((line, index) => (<div key={index + 1} style={{ whiteSpace: 'pre-line' }}><span className='me-2'>•</span>{line}</div>))}
                                                </div>
                                            </div>
                                        </Col>

                                    </Row>
                                </Col>
                                <Col md={12} className='mt-3'>
                                    {Preview ? (
                                        <div style={{ border: '2px dashed #d3d9e3', borderRadius: 12, padding: '20px 25px' }}>
                                            <h4 style={{ top: 15, left: 20, fontWeight: 600, margin: 0 }}>Upload Video</h4>
                                            <Row className='align-items-center'>
                                                <Col md='auto'>
                                                    <video src={Preview} style={{ width: 550, height: 400 }} controls> <track kind='captions' /></video>
                                                </Col>
                                                <Col md={5}>
                                                    <Form className='mb-4'>
                                                        <Form.Group>
                                                            <Form.Label>Description:</Form.Label>
                                                            <Form.Control as='textarea' rows={10} id='description' onChange={(e) => checkvalueinput(e.target, e.target.value)} placeholder='Enter your text here...' />
                                                        </Form.Group>
                                                    </Form>
                                                </Col>
                                            </Row>
                                            <Row className='mt-2'>
                                                <h4>Detail Video</h4>
                                                <Col md={8} className='d-flex align-items-center gap-2'>
                                                    <FileImage size={28} />
                                                    <div>
                                                        <strong>File Video Name</strong>
                                                        <div>{FileInfo?.name}</div>
                                                    </div>
                                                </Col>
                                                <Col md={2} className='d-flex align-items-center gap-2'>
                                                    <HardDrive />
                                                    <div>
                                                        <strong>File Video Size</strong>
                                                        <div>{FormatSize(FileInfo!.size)}</div>
                                                    </div>
                                                </Col>
                                                <Col md={2} className='d-flex align-items-center gap-2'>
                                                    <FileType />
                                                    <div>
                                                        <strong>File Video Type</strong>
                                                        <div>{FileInfo?.type}</div>
                                                    </div>
                                                </Col>
                                            </Row>
                                            <div className='mt-2 midpoint'>
                                                <Button variant='dark' className='me-2 midpoint' onClick={() => { setPreview(''); setFileInfo(null) }}><X className='me-1' />Cancel</Button>
                                                <Button variant='warning' className='me-2 midpoint' onClick={savecv}><Check className='me-1' />Save</Button>
                                            </div>
                                        </div>
                                    ) : (
                                        <button className='buttonnone w-100 border-2 border-dashes rounded-lg p-6 mb-6' onClick={handleChoose}>
                                            <div className='position-relative d-flex flex-column justify-content-center align-items-center text-center' style={{ border: '2px dashed #d3d9e3', borderRadius: 12, height: 260, color: '#6b7280', padding: '20px 25px' }}>
                                                <h4 style={{ position: 'absolute', top: 15, left: 20, fontWeight: 600, color: '#374151', margin: 0 }}>Upload Video</h4>
                                                <Upload style={{ fontSize: 50 }} />
                                                <input type='file' className='d-none' accept='video/*' ref={ChooseRef} onChange={SelectVideo} />
                                                <p className='mt-2 mb-1' style={{ color: '#6b7280' }}>Click to upload an video</p>
                                                <small style={{ color: '#9aa1b2' }}>Upload video files in MP4, WebM, or OGG format.</small>
                                            </div>
                                        </button>
                                    )}
                                </Col>
                                <Col md={12} className='mt-2'>
                                    <Table className='text-center' style={{ width: '100%', backgroundColor: '#fff7d1', border: '3px solid #ffca2c', verticalAlign: 'middle' }}>
                                        <thead>
                                            <tr style={{ background: '#ffc107', verticalAlign: 'middle' }}>
                                                <th>Corporate Vision No</th>
                                                <th>Corporate Vision Name</th>
                                                <th>Corporate Vision Description</th>
                                                <th>Corporate Vision Size</th>
                                                <th>Corporate Vision Status</th>
                                                <th>Corporate Vision Date</th>
                                                <th>Manage</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {FilterCorporateVision.map((row, i) => (
                                                <tr key={row.corporate_vision_id} style={{ background: i % 2 === 0 ? '#fff3cd' : '#ffecb5' }}>
                                                    <td>{i + 1}</td>
                                                    <td>{row.corporate_vision_name}</td>
                                                    <td style={{ textAlign: 'left' }}>{row.corporate_vision_description.split('\n').map((line, index) => (<div key={index + 1} style={{ whiteSpace: 'pre-line' }}> <span className='me-2'>•</span> {line} </div>))}</td>
                                                    <td>{FormatSize(row.corporate_vision_size)}</td>
                                                    <td>{row.corporate_vision_status}</td>
                                                    <td>{row.corporate_vision_created_at}</td>
                                                    <td style={{ width: 170 }}>
                                                        <Button variant='warning' className='me-2' disabled={row.corporate_vision_status === 'Active'} onClick={() => updatedefaultcorporatevision(Number(row.corporate_vision_id))}><Check size={18} /></Button>
                                                        <Button variant='info' className='me-2' onClick={() => OpenModalEdit(Number(row.corporate_vision_id), row.corporate_vision_description)}><Pencil size={18} /></Button>
                                                        <Button variant='dark' disabled={row.corporate_vision_status === 'Active'} onClick={() => deletecorporatevision(Number(row.corporate_vision_id), row.corporate_vision_name, row.corporate_vision_type)}><Trash2 size={18} /></Button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </Table>
                                    <Pagination CountEmployee={CorporateVision.length} ItemsPerPage={4} CurrentNumberPage={CurrentNumberPage} setCurrentNumberPage={setCurrentNumberPage} />
                                </Col>
                            </div>
                        </Row>
                    </Col>
                </Row>
            </Container>
            <Modaleditcorporatevision ShowModal={ShowModal} handleCloseModal={handleCloseModal} CorporateVisionID={CorporateVisionID} CorporateVisionDescription={CorporateVisionDescription} get_database={get_database} />
        </div>
    )
}

export default SettingsCorporateVision;