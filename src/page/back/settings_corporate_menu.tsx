import { useEffect, useState, useRef } from 'react';

import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import Table from 'react-bootstrap/Table';
import Form from 'react-bootstrap/Form';

import type { FileInfoTypeItem, CorporateMenuItem } from '../component/interfaces';

import Sidebar from '../component/sidebar';
import { get_corporate_menu, save_corporate_menu, update_default_corporate_menu, delete_corporate_menu } from '../component/connectdatabase';
import Pagination from '../component/pagination';
import { FormatSize, checkvalueinput } from '../component/functions';
import { alertsmall, alerterror, alertquestion } from '../component/sweetalerttwo';
import Modaleditcorporatemenu from '../component/modal/modaleditcorporatemenu';

import { Upload, Check, X, FileImage, HardDrive, FileType, Trash2, Pencil } from 'lucide-react';

const SettingsCorporateMenu = () => {
    useEffect(() => {
        document.title = 'Settings Corporate Menu';
        get_database();
    }, [])

    const [SelectActive, setSelectActive] = useState('');
    const [CorporateMenu, setCorporateMenu] = useState<CorporateMenuItem[]>([]);
    const [DefaultCorporateMenu, setDefaultCorporateMenu] = useState([{ url: '', button: '', description: '' }, { url: '', button: '', description: '' }, { url: '', button: '', description: '' }]);
    const get_database = async () => {
        const result = await get_corporate_menu();
        setCorporateMenu(result);
        setDefaultCorporateMenu(() => {
            const updatedCorporateMenu: any[] = [];
            for (let i = 0; i < 3; i++) {
                const findactive = result.find((c: CorporateMenuItem) => c.corporate_menu_status === `Active${i + 1}`)!;
                const url = findactive.corporate_menu_type === 'link' ? findactive.corporate_menu_name : import.meta.env.VITE_IPADDRESS + import.meta.env.VITE_FILE_CORPORATE_MENU + findactive.corporate_menu_name;
                updatedCorporateMenu.push({
                    url: url,
                    button: findactive.corporate_menu_button,
                    description: findactive.corporate_menu_description
                });
            }
            return updatedCorporateMenu;
        });
    }

    const ChooseRef = useRef<HTMLInputElement | null>(null);
    const [FileInfo, setFileInfo] = useState<FileInfoTypeItem | null>(null);
    const [Preview, setPreview] = useState('');
    const [FileCorporateMenu, setFileCorporateMenu] = useState<File | null>(null);

    const [CurrentNumberPage, setCurrentNumberPage] = useState(1);
    const StartIndex = (CurrentNumberPage - 1) * 4;
    const EndIndex = StartIndex + 4;
    const FilterCorporateMenu = CorporateMenu.slice(StartIndex, EndIndex);

    const SelectImage = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setFileCorporateMenu(file);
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
            setFileCorporateMenu(null);
            setFileInfo(null);
            setPreview('');
            if (ChooseRef.current) ChooseRef.current.value = '';
        }
    };
    const handleChoose = () => ChooseRef.current?.click();

    const savecorporatemenu = async () => {
        const button_name = document.getElementById('button_name') as HTMLInputElement;
        const description = document.getElementById('description') as HTMLInputElement;
        if (!button_name.value || !description.value) {
            checkvalueinput(button_name, button_name.value);
            checkvalueinput(description, description.value);
            alertsmall('warning', 'Please complete all required fields.');
            return;
        }
        const formData = new FormData();
        formData.append('corporate_menu_button', button_name.value);
        formData.append('corporate_menu_description', description.value);
        formData.append('image_corporate_menu', FileCorporateMenu!);
        const result = await save_corporate_menu(formData);
        if (result === 'success') {
            get_database();
            setFileCorporateMenu(null);
            setFileInfo(null);
            setPreview('');
            alertsmall('success', 'Add Menu Image Successfully.');
        } else {
            alerterror('You cannot log in. Please contact the system administrator for assistance.');
        }
    }

    const updatedefaultcorporatemenu = async (corporate_menu_id: number) => {
        const result = await update_default_corporate_menu(corporate_menu_id, SelectActive);
        if (result === 'success') {
            alertsmall('success', 'Update Corporate Menu Image Default Successfully.');
            setSelectActive('');
            get_database();
        } else {
            alerterror('You cannot log in. Please contact the system administrator for assistance.');
        }
    }

    const deletecorporatemenu = async (corporate_menu_id: number, corporate_menu_name: string, corporate_menu_type: string) => {
        const response = await alertquestion(`Do you want to delete ${corporate_menu_name} ?`);
        if (response.isConfirmed) {
            const result = await delete_corporate_menu(corporate_menu_id, corporate_menu_name, corporate_menu_type);
            if (result === 'success') {
                alertsmall('success', 'Delete Corporate Menu Image Successfully.');
                get_database();
            } else {
                alerterror('You cannot log in. Please contact the system administrator for assistance.');
            }
        }
    }

    const [ShowModal, setShowModal] = useState(false);
    const [CorporateMenuID, setCorporateMenuID] = useState(0);
    const [CorporateMenuButton, setCorporateMenuButton] = useState('');
    const [CorporateMenuDescription, setCorporateMenuDescription] = useState('');
    const OpenModalEdit = (corporate_menu_id: number, corporate_menu_button: string, corporate_menu_description: string) => {
        setCorporateMenuID(corporate_menu_id);
        setCorporateMenuButton(corporate_menu_button);
        setCorporateMenuDescription(corporate_menu_description);
        setShowModal(true);
    }
    const handleCloseModal = () => setShowModal(false);

    return (
        <div className='d-flex'>
            <Sidebar page={4} />
            <Container fluid className='py-4 content flex-grow-1'>
                <div className='title-section' style={{ fontSize: 26 }}>Settings Corporate Menu Home Page</div>
                <Row className='mt-4'>
                    <Col md={12}>
                        <Row>
                            <div className='mt-2'>
                                <Col md={12} className='midpoint' style={{ gap: 50 }}>
                                    {Array.from({ length: 3 }).map((_, i) => (
                                        <div key={i + 1} className='card-item' style={{ flexDirection: 'column', gap: 0, border: SelectActive === `Active${i + 1}` ? '4px solid #ffcb0b' : '2px solid #d1d5d8', backgroundColor: SelectActive === `Active${i + 1}` ? '#fff7d1' : '', padding: 20, borderRadius: 10 }}>
                                            <img src={DefaultCorporateMenu[i].url || undefined} alt='corporate_menu' style={{ width: 350, height: 200, borderRadius: 25 }} />
                                            <button className='btns mt-4'>{DefaultCorporateMenu[i].button}</button>
                                            <p className='mt-4' style={{ textAlign: 'center' }}>{DefaultCorporateMenu[i].description}</p>
                                            {SelectActive === `Active${i + 1}` ? (
                                                <Button variant='dark' className='midpoint' style={{ width: 100 }} onClick={() => setSelectActive('')}>Cancel</Button>
                                            ) : (
                                                <Button variant='warning' className='midpoint' style={{ width: 100 }} onClick={() => setSelectActive(`Active${i + 1}`)}>Select</Button>
                                            )}
                                        </div>
                                    ))}
                                </Col>
                                <Col md={12} className='mt-3'>
                                    {Preview ? (
                                        <div style={{ border: '2px dashed #d3d9e3', borderRadius: 12, padding: '20px 25px' }}>
                                            <h4 className='mb-3' style={{ top: 15, left: 20, fontWeight: 600, margin: 0 }}>Upload Image</h4>
                                            <Row className='align-items-center'>
                                                <Col md={3}>
                                                    <img src={Preview} alt='corporate_menu' style={{ width: '100%' }} />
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
                                                            <Form.Label>Button Name:</Form.Label>
                                                            <Form.Control type='text' id='button_name' onChange={(e) => checkvalueinput(e.target, e.target.value)} placeholder='Enter your text here...' />
                                                        </Form.Group>
                                                    </Form>
                                                    <Form className='mb-4'>
                                                        <Form.Group>
                                                            <Form.Label>Description:</Form.Label>
                                                            <Form.Control as='textarea' rows={3} id='description' onChange={(e) => checkvalueinput(e.target, e.target.value)} placeholder='Enter your text here...' />
                                                        </Form.Group>
                                                    </Form>
                                                </Col>
                                            </Row>
                                            <div className='mt-2 midpoint'>
                                                <Button variant='dark' className='me-2 midpoint' onClick={() => { setPreview(''); setFileInfo(null) }}><X className='me-1' />Cancel</Button>
                                                <Button variant='warning' className='me-2 midpoint' onClick={savecorporatemenu}><Check className='me-1' />Save</Button>
                                            </div>
                                        </div>
                                    ) : (
                                        <button className='buttonnone w-100 border-2 border-dashes rounded-lg p-6 mb-6' onClick={handleChoose}>
                                            <div className='position-relative d-flex flex-column justify-content-center align-items-center text-center' style={{ border: '2px dashed #d3d9e3', borderRadius: 12, height: 260, color: '#6b7280', padding: '20px 25px' }}>
                                                <h4 style={{ position: 'absolute', top: 15, left: 20, fontWeight: 600, color: '#374151', margin: 0 }}>Upload Image</h4>
                                                <Upload style={{ fontSize: 50 }} />
                                                <input type='file' className='d-none' accept='image/*' ref={ChooseRef} onChange={SelectImage} />
                                                <p className='mt-2 mb-1' style={{ color: '#6b7280' }}>Click to upload an image</p>
                                                <small style={{ color: '#9aa1b2' }}>Supports JPG and PNG files (recommended size: 300×300px).</small>
                                            </div>
                                        </button>
                                    )}
                                </Col>
                                <Col md={12} className='mt-2'>
                                    <Table className='text-center' style={{ width: '100%', backgroundColor: '#fff7d1', border: '3px solid #ffca2c', verticalAlign: 'middle' }}>
                                        <thead>
                                            <tr style={{ background: '#ffc107', verticalAlign: 'middle' }}>
                                                <th>Corporate Menu No</th>
                                                <th>Corporate Menu Name</th>
                                                <th>Corporate Menu Button</th>
                                                <th>Corporate Menu Description</th>
                                                <th>Corporate Menu Size</th>
                                                <th>Corporate Menu Status</th>
                                                <th>Corporate Menu Date</th>
                                                <th>Manage</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {FilterCorporateMenu.map((row, i) => (
                                                <tr key={row.corporate_menu_id} style={{ background: i % 2 === 0 ? '#fff3cd' : '#ffecb5' }}>
                                                    <td>{i + 1}</td>
                                                    <td>{row.corporate_menu_name}</td>
                                                    <td>{row.corporate_menu_button}</td>
                                                    <td>{row.corporate_menu_description}</td>
                                                    <td>{FormatSize(row.corporate_menu_size)}</td>
                                                    <td>{row.corporate_menu_status}</td>
                                                    <td>{row.corporate_menu_created_at}</td>
                                                    <td style={{ width: 170 }}>
                                                        {SelectActive && (
                                                            <Button variant='warning' className='me-2' disabled={row.corporate_menu_status === 'Active1' || row.corporate_menu_status === 'Active2' || row.corporate_menu_status === 'Active3'} onClick={() => updatedefaultcorporatemenu(Number(row.corporate_menu_id))}><Check size={18} /></Button>
                                                        )}
                                                        <Button variant='info' className='me-2' onClick={() => OpenModalEdit(Number(row.corporate_menu_id), row.corporate_menu_button, row.corporate_menu_description)}><Pencil size={18} /></Button>
                                                        <Button variant='dark' disabled={row.corporate_menu_status === 'Active1' || row.corporate_menu_status === 'Active2' || row.corporate_menu_status === 'Active3'} onClick={() => deletecorporatemenu(Number(row.corporate_menu_id), row.corporate_menu_name, row.corporate_menu_type)}><Trash2 size={18} /></Button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </Table>
                                    <Pagination CountEmployee={CorporateMenu.length} ItemsPerPage={4} CurrentNumberPage={CurrentNumberPage} setCurrentNumberPage={setCurrentNumberPage} />
                                </Col>
                            </div>
                        </Row>
                    </Col>
                </Row>
            </Container>
            <Modaleditcorporatemenu ShowModal={ShowModal} handleCloseModal={handleCloseModal} CorporateMenuID={CorporateMenuID} CorporateMenuButton={CorporateMenuButton} CorporateMenuDescription={CorporateMenuDescription} get_database={get_database} />
        </div>
    )
}

export default SettingsCorporateMenu;