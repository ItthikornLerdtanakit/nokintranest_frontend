import { useEffect, useState, useRef } from 'react';

import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import Table from 'react-bootstrap/Table';
import Form from 'react-bootstrap/Form';

import type { FileInfoTypeItem, TCMenuItem } from '../component/interfaces';

import Sidebar from '../component/sidebar';
import { get_tc_menu, save_tc_menu, update_default_tc_menu, delete_tc_menu } from '../component/connectdatabase';
import Pagination from '../component/pagination';
import { FormatSize, checkvalueinput } from '../component/functions';
import { alertsmall, alerterror, alertquestion } from '../component/sweetalerttwo';
import Modaledittcmenu from '../component/modal/modaledittcmenu';

import { Upload, Check, X, FileImage, HardDrive, FileType, Trash2, Pencil } from 'lucide-react';

const SettingsTCMenu = () => {
    useEffect(() => {
        document.title = 'Settings Training Courses Menu';
        get_database();
    }, [])

    const [SelectActive, setSelectActive] = useState('');
    const [TCMenu, setTCMenu] = useState<TCMenuItem[]>([]);
    const [DefaultTCMenu, setDefaultTCMenu] = useState([{ url: '', title: '', description1: '', description2: '' }, { url: '', title: '', description1: '', description2: '' }, { url: '', title: '', description1: '', description2: '' }, { url: '', title: '', description1: '', description2: '' }]);
    const get_database = async () => {
        const result = await get_tc_menu();
        setTCMenu(result);
        setDefaultTCMenu(() => {
            const updatedMenus: any[] = [];
            for (let i = 0; i < 4; i++) {
                const findactive = result.find((c: TCMenuItem) => c.tc_menu_status === `Active${i + 1}`)!;
                const url = findactive.tc_menu_type === 'link' ? findactive.tc_menu_name : import.meta.env.VITE_IPADDRESS + '/uploads/tc_menu/' + findactive.tc_menu_name;
                updatedMenus.push({
                    url: url,
                    title: findactive.tc_menu_title,
                    description1: findactive.tc_menu_description1,
                    description2: findactive.tc_menu_description2
                });
            }
            return updatedMenus;
        });
    }

    const ChooseRef = useRef<HTMLInputElement | null>(null);
    const [FileInfo, setFileInfo] = useState<FileInfoTypeItem | null>(null);
    const [Preview, setPreview] = useState('');
    const [FileTCMenu, setFileTCMenu] = useState<File | null>(null);

    const [CurrentNumberPage, setCurrentNumberPage] = useState(1);
    const StartIndex = (CurrentNumberPage - 1) * 4;
    const EndIndex = StartIndex + 4;
    const FilterTCMenu = TCMenu.slice(StartIndex, EndIndex);

    const SelectImage = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setFileTCMenu(file);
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
            setFileTCMenu(null);
            setFileInfo(null);
            setPreview('');
            if (ChooseRef.current) ChooseRef.current.value = '';
        }
    };
    const handleChoose = () => ChooseRef.current?.click();

    const savetcmenu = async () => {
        const title = document.getElementById('title') as HTMLInputElement;
        const description1 = document.getElementById('description1') as HTMLInputElement;
        const description2 = document.getElementById('description2') as HTMLInputElement;
        if (!title.value || !description1.value || !description2.value) {
            checkvalueinput(title, title.value);
            checkvalueinput(description1, description1.value);
            checkvalueinput(description2, description2.value);
            alertsmall('warning', 'Please complete all required fields.');
            return;
        }
        const formData = new FormData();
        formData.append('tc_menu_title', title.value);
        formData.append('tc_menu_description1', description1.value);
        formData.append('tc_menu_description2', description2.value);
        formData.append('image_tc_menu', FileTCMenu!);
        const result = await save_tc_menu(formData);
        if (result === 'success') {
            alertsmall('success', 'Add Traning Courses Menu Image Successfully.');
            get_database();
            setFileTCMenu(null);
            setFileInfo(null);
            setPreview('');
        } else {
            alerterror('You cannot log in. Please contact the system administrator for assistance.');
        }
    }

    const updatedefaulttcmenu = async (tc_menu_id: number) => {
        const result = await update_default_tc_menu(tc_menu_id, SelectActive);
        if (result === 'success') {
            alertsmall('success', 'Update Traning Courses Menu Image Default Successfully.');
            setSelectActive('');
            get_database();
        } else {
            alerterror('You cannot log in. Please contact the system administrator for assistance.');
        }
    }

    const deletetcmenu = async (tc_menu_id: number, tc_menu_name: string) => {
        const response = await alertquestion(`Do you want to delete ${tc_menu_name} ?`);
        if (response.isConfirmed) {
            const result = await delete_tc_menu(tc_menu_id, tc_menu_name);
            if (result === 'success') {
                alertsmall('success', 'Delete Traning Courses Menu Image Successfully.');
                get_database();
            } else {
                alerterror('You cannot log in. Please contact the system administrator for assistance.');
            }
        }
    }

    const [ShowModal, setShowModal] = useState(false);
    const [TCMenuID, setTCMenuID] = useState(0);
    const [TCMenuTitle, setTCMenuTitle] = useState('');
    const [TCMenuDescription1, setTCMenuDescription1] = useState('');
    const [TCMenuDescription2, setTCMenuDescription2] = useState('');
    const OpenModalEdit = (tc_menu_id: number, tc_menu_button: string, tc_menu_description1: string, tc_menu_description2: string) => {
        setTCMenuID(tc_menu_id);
        setTCMenuTitle(tc_menu_button);
        setTCMenuDescription1(tc_menu_description1);
        setTCMenuDescription2(tc_menu_description2);
        setShowModal(true);
    }
    const handleCloseModal = () => setShowModal(false);

    return (
        <div className='d-flex'>
            <Sidebar page={3} />
            <Container fluid className='py-4 content flex-grow-1'>
                <div className='title-section' style={{ fontSize: 26 }}>Settings Training Courses Menu Page</div>
                <Row className='mt-4'>
                    <Col md={12}>
                        <Row>
                            <div className='mt-2 '>
                                <Row className="gx-5 gy-4">
                                    <Col md={6} className='d-flex justify-content-start align-items-center flex-column' style={{ gap: 20, border: SelectActive === 'Active1' ? '4px solid #ffcb0b' : '2px solid #d1d5d8', backgroundColor: SelectActive === 'Active1' ? '#fff7d1' : '', padding: 20, borderRadius: 10 }}>
                                        <img src={DefaultTCMenu[0].url} alt='banner' className='img-fluid' style={{ border: '2px solid black', borderRadius: 25 }} />
                                        <h1>{DefaultTCMenu[0].title}</h1>
                                        <div style={{ width: '60%' }}>
                                            <p style={{ textAlign: 'center' }}>{DefaultTCMenu[0].description1}</p>
                                            <p style={{ textAlign: 'center' }}>{DefaultTCMenu[0].description2}</p>
                                        </div>
                                        {SelectActive === 'Active1' ? (
                                            <Button variant='dark' className='midpoint' style={{ width: 100 }} onClick={() => setSelectActive('')}>Cancel</Button>
                                        ) : (
                                            <Button variant='warning' className='midpoint' style={{ width: 100 }} onClick={() => setSelectActive('Active1')}>Select</Button>
                                        )}
                                    </Col>
                                    <Col md={6}>
                                        {Array.from({ length: 3 }).map((_, i) => (
                                            <Row key={i + 2} className='mb-2' style={{ border: SelectActive === `Active${i + 2}` ? '4px solid #ffcb0b' : '2px solid #d1d5d8', backgroundColor: SelectActive === `Active${i + 2}` ? '#fff7d1' : '', padding: 20, borderRadius: 10 }}>
                                                <Col md={12} className='mb-3 d-flex'>
                                                    <img src={DefaultTCMenu[i + 1].url} alt='banner' style={{ border: '2px solid black', borderRadius: 25, width: 370, height: 'auto', marginRight: 20 }} />
                                                    <div>
                                                        <h3>{DefaultTCMenu[i + 1].title}</h3>
                                                        <p style={{ maxWidth: '500px' }}>{DefaultTCMenu[i + 1].description1}</p>
                                                        {SelectActive === `Active${i + 2}` ? (
                                                            <Button variant='dark' className='midpoint' style={{ width: 100 }} onClick={() => setSelectActive('')}>Cancel</Button>
                                                        ) : (
                                                            <Button variant='warning' className='midpoint' style={{ width: 100 }} onClick={() => setSelectActive(`Active${i + 2}`)}>Select</Button>
                                                        )}
                                                    </div>
                                                </Col>
                                            </Row>
                                        ))}
                                    </Col>
                                </Row>
                                <Col md={12} className='mt-3'>
                                    {Preview ? (
                                        <div style={{ border: '2px dashed #d3d9e3', borderRadius: 12, padding: '20px 25px' }}>
                                            <h4 className='mb-3' style={{ top: 15, left: 20, fontWeight: 600, margin: 0 }}>Upload Image</h4>
                                            <Row className='align-items-center'>
                                                <Col md={3}>
                                                    <img src={Preview} alt='tc_menu' style={{ width: '100%' }} />
                                                </Col>
                                                <Col md={3}>
                                                    <Row>
                                                        <h4><strong>Detail Image</strong></h4>
                                                        <Col md={12} className='mt-2 d-flex align-items-center gap-2'>
                                                            <FileImage size={28} />
                                                            <div>
                                                                <strong>File Image Name</strong>
                                                                <div>{FileInfo?.name}</div>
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
                                                <Col md={6}>
                                                    <Form className='mb-4'>
                                                        <Form.Group>
                                                            <Form.Label>Title:</Form.Label>
                                                            <Form.Control type='text' id='title' onChange={(e) => checkvalueinput(e.target, e.target.value)} placeholder='Enter your text here...' />
                                                        </Form.Group>
                                                    </Form>
                                                    <Form className='mb-4'>
                                                        <Form.Group>
                                                            <Form.Label>Description1:</Form.Label>
                                                            <Form.Control as='textarea' rows={3} id='description1' onChange={(e) => checkvalueinput(e.target, e.target.value)} placeholder='Enter your text here...' />
                                                        </Form.Group>
                                                    </Form>
                                                    <Form className='mb-4'>
                                                        <Form.Group>
                                                            <Form.Label>Description2:</Form.Label>
                                                            <Form.Control as='textarea' rows={3} id='description2' onChange={(e) => checkvalueinput(e.target, e.target.value)} placeholder='Enter your text here...' />
                                                        </Form.Group>
                                                    </Form>
                                                </Col>
                                            </Row>
                                            <div className='mt-2 midpoint'>
                                                <Button variant='dark' className='me-2 midpoint' onClick={() => { setPreview(''); setFileInfo(null) }}><X className='me-1' />Cancel</Button>
                                                <Button variant='warning' className='me-2 midpoint' onClick={savetcmenu}><Check className='me-1' />Save</Button>
                                            </div>
                                        </div>
                                    ) : (
                                        <button className='buttonnone w-100 border-2 border-dashes rounded-lg p-6 mb-6' onClick={handleChoose}>
                                            <div className='position-relative d-flex flex-column justify-content-center align-items-center text-center' style={{ border: '2px dashed #d3d9e3', borderRadius: 12, height: 260, color: '#6b7280', padding: '20px 25px' }}>
                                                <h4 style={{ position: 'absolute', top: 15, left: 20, fontWeight: 600, color: '#374151', margin: 0 }}>Upload Image</h4>
                                                <Upload style={{ fontSize: 50 }} />
                                                <input type='file' className='d-none' accept='image/*' ref={ChooseRef} onChange={SelectImage} />
                                                <p className='mt-2 mb-1' style={{ color: '#6b7280' }}>Click to upload an image</p>
                                                <small style={{ color: '#9aa1b2' }}>Supports JPG and PNG files (recommended size: 700×250px And 370×190px).</small>
                                            </div>
                                        </button>
                                    )}
                                </Col>
                                <Col md={12} className='mt-2'>
                                    <Table className='text-center' style={{ width: '100%', backgroundColor: '#fff7d1', border: '3px solid #ffca2c', verticalAlign: 'middle' }}>
                                        <thead>
                                            <tr style={{ background: '#ffc107' }}>
                                                <th>TC Menu No</th>
                                                <th>TC Menu Name</th>
                                                <th>TC Menu Title</th>
                                                <th>TC Menu Description1</th>
                                                <th>TC Menu Description2</th>
                                                <th>TC Menu Size</th>
                                                <th>TC Menu Status</th>
                                                <th>TC Menu Date</th>
                                                <th>Manage</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {FilterTCMenu.map((row, i) => (
                                                <tr key={row.tc_menu_id} style={{ background: i % 2 === 0 ? '#fff3cd' : '#ffecb5' }}>
                                                    <td>{i + 1}</td>
                                                    <td>{row.tc_menu_name}</td>
                                                    <td>{row.tc_menu_title}</td>
                                                    <td>{row.tc_menu_description1}</td>
                                                    <td>{row.tc_menu_description2}</td>
                                                    <td>{FormatSize(row.tc_menu_size)}</td>
                                                    <td>{row.tc_menu_status}</td>
                                                    <td>{row.tc_menu_created_at}</td>
                                                    <td style={{ width: 170 }}>
                                                        {SelectActive && (
                                                            <Button variant='warning' className='me-2' disabled={row.tc_menu_status === 'Active1' || row.tc_menu_status === 'Active2' || row.tc_menu_status === 'Active3' || row.tc_menu_status === 'Active4'} onClick={() => updatedefaulttcmenu(Number(row.tc_menu_id))}><Check size={18} /></Button>
                                                        )}
                                                        <Button variant='info' className='me-2' onClick={() => OpenModalEdit(Number(row.tc_menu_id), row.tc_menu_title, row.tc_menu_description1, row.tc_menu_description2)}><Pencil size={18} /></Button>
                                                        <Button variant='dark' disabled={row.tc_menu_status === 'Active1' || row.tc_menu_status === 'Active2' || row.tc_menu_status === 'Active3' || row.tc_menu_status === 'Active4'} onClick={() => deletetcmenu(Number(row.tc_menu_id), row.tc_menu_name)}><Trash2 size={18} /></Button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </Table>
                                    <Pagination CountEmployee={TCMenu.length} ItemsPerPage={4} CurrentNumberPage={CurrentNumberPage} setCurrentNumberPage={setCurrentNumberPage} />
                                </Col>
                            </div>
                        </Row>
                    </Col>
                </Row>
            </Container>
            <Modaledittcmenu ShowModal={ShowModal} handleCloseModal={handleCloseModal} TCMenuID={TCMenuID} TCMenuTitle={TCMenuTitle} TCMenuDescription1={TCMenuDescription1} TCMenuDescription2={TCMenuDescription2} get_database={get_database} />
        </div>
    )
}

export default SettingsTCMenu;