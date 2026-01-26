import { useEffect, useState, useRef } from 'react';

import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import Table from 'react-bootstrap/Table';
import Form from 'react-bootstrap/Form';

import type { FileInfoTypeItem, SpotLightMenuItem } from '../component/interfaces';

import Sidebar from '../component/sidebar';
import { get_spotlight_menu, save_spotlight_menu, update_default_spotlight_menu, delete_spotlight_menu } from '../component/connectdatabase';
import Pagination from '../component/pagination';
import { FormatSize, checkvalueinput } from '../component/functions';
import { alertsmall, alerterror, alertquestion } from '../component/sweetalerttwo';
import Modaleditspotlightmenu from '../component/modal/modaleditspotlightmenu';

import { Upload, Check, X, FileImage, HardDrive, FileType, Trash2, Pencil } from 'lucide-react';

const SettingsSpotLightMenu = () => {
    useEffect(() => {
        document.title = 'Settings Spotlight SpotLightMenu';
        get_database();
    }, [])

    const [SelectActive, setSelectActive] = useState('');
    const [SpotLightMenu, setSpotLightMenu] = useState<SpotLightMenuItem[]>([]);
    const [DefaultSpotLightMenu, setDefaultSpotLightMenu] = useState([{ button: '', url: '' }, { button: '', url: '' }, { button: '', url: '' }, { button: '', url: '' }]);
    const get_database = async () => {
        const result = await get_spotlight_menu();
        setSpotLightMenu(result);
        setDefaultSpotLightMenu(() => {
            const updatedSpotLightMenu: any[] = [];
            for (let i = 0; i < 3; i++) {
                const findactive = result.find((m: SpotLightMenuItem) => m.spotlight_menu_status === `Active${i + 1}`)!;
                const url = findactive.spotlight_menu_type === 'link' ? findactive.spotlight_menu_name : import.meta.env.VITE_IPADDRESS + import.meta.env.VITE_FILE_SPOTLIGHT_MENU + findactive.spotlight_menu_name;
                updatedSpotLightMenu.push({
                    button: findactive.spotlight_menu_button,
                    url: url
                });
            }
            return updatedSpotLightMenu;
        });
    }

    const ChooseRef = useRef<HTMLInputElement | null>(null);
    const [FileInfo, setFileInfo] = useState<FileInfoTypeItem | null>(null);
    const [Preview, setPreview] = useState('');
    const [FileSpotLightMenu, setFileSpotLightMenu] = useState<File | null>(null);

    const [CurrentNumberPage, setCurrentNumberPage] = useState(1);
    const StartIndex = (CurrentNumberPage - 1) * 4;
    const EndIndex = StartIndex + 4;
    const FilterSpotLightMenu = SpotLightMenu.slice(StartIndex, EndIndex);

    const SelectImage = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setFileSpotLightMenu(file);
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
            setFileSpotLightMenu(null);
            setFileInfo(null);
            setPreview('');
            if (ChooseRef.current) ChooseRef.current.value = '';
        }
    };
    const handleChoose = () => ChooseRef.current?.click();

    const savespotlight_menu = async () => {
        const button_name = document.getElementById('button_name') as HTMLInputElement;
        const redirect = document.getElementById('redirect') as HTMLInputElement;
        if (!button_name.value || !redirect.value) {
            checkvalueinput(button_name, button_name.value);
            checkvalueinput(redirect, redirect.value);
            alertsmall('warning', 'Please complete all required fields.');
            return;
        }
        const formData = new FormData();
        formData.append('spotlight_menu_button', button_name.value);
        formData.append('spotlight_menu_redirect', redirect.value);
        formData.append('image_spotlight_menu', FileSpotLightMenu!);
        const result = await save_spotlight_menu(formData);
        if (result === 'success') {
            alertsmall('success', 'Add SpotLightMenu Image Successfully.');
            get_database();
            setFileSpotLightMenu(null);
            setFileInfo(null);
            setPreview('');
        } else {
            alerterror('You cannot log in. Please contact the system administrator for assistance.');
        }
    }

    const updatedefaultspotlight_menu = async (spotlight_menu_id: number) => {
        const result = await update_default_spotlight_menu(spotlight_menu_id, SelectActive);
        if (result === 'success') {
            alertsmall('success', 'Update SpotLightMenu Image Default Successfully.');
            setSelectActive('');
            get_database();
        } else {
            alerterror('You cannot log in. Please contact the system administrator for assistance.');
        }
    }

    const deletespotlight_menu = async (spotlight_menu_id: number, spotlight_menu_name: string, spotlight_menu_type: string) => {
        const response = await alertquestion(`Do you want to delete ${spotlight_menu_name} ?`);
        if (response.isConfirmed) {
            const result = await delete_spotlight_menu(spotlight_menu_id, spotlight_menu_name, spotlight_menu_type);
            if (result === 'success') {
                alertsmall('success', 'Delete SpotLightMenu Image Successfully.');
                get_database();
            } else {
                alerterror('You cannot log in. Please contact the system administrator for assistance.');
            }
        }
    }

    const [ShowModal, setShowModal] = useState(false);
    const [SpotLightMenuID, setSpotLightMenuID] = useState(0);
    const [SpotLightMenuButton, setSpotLightMenuButton] = useState('');
    const [SpotLightMenuRedirect, setSpotLightMenuRedirect] = useState('');
    const OpenModalEdit = (spotlight_menu_id: number, spotlight_menu_button: string, spotlight_menu_redirect: string) => {
        setSpotLightMenuID(spotlight_menu_id);
        setSpotLightMenuButton(spotlight_menu_button);
        setSpotLightMenuRedirect(spotlight_menu_redirect);
        setShowModal(true);
    }
    const handleCloseModal = () => setShowModal(false);

    return (
        <div className='d-flex'>
            <Sidebar page={6} />
            <Container fluid className='py-4 content flex-grow-1'>
                <div className='title-section' style={{ fontSize: 26 }}>Settings SpotLight Menu Home Page</div>
                <Row className='mt-4'>
                    <Col md={12}>
                        <Row>
                            <div className='mt-2 '>
                                <Col md={12} className='midpoint' style={{ gap: 30 }}>
                                    {Array.from({ length: 3 }).map((_, i) => (
                                        <div key={i + 1} className='midpoint' style={{ flexDirection: 'column', gap: 20, border: SelectActive === `Active${i + 1}` ? '4px solid #ffcb0b' : '2px solid #d1d5d8', backgroundColor: SelectActive === `Active${i + 1}` ? '#fff7d1' : '', padding: 20, borderRadius: 10 }}>
                                            <img src={DefaultSpotLightMenu[i].url || undefined} alt='banner' className='img-fluid' style={{ borderRadius: 15 }} />
                                            <div className='midpoint'>
                                                <button className='btn' style={{ cursor: 'default', height: 70, width: '100%', backgroundColor: '#ffeda5', fontSize: 20 }}>{DefaultSpotLightMenu[i].button}</button>
                                            </div>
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
                                                    <img src={Preview} alt='spotlight_menu' style={{ width: '100%' }} />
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
                                                <Col md={6}>
                                                    <Form className='mb-4'>
                                                        <Form.Group>
                                                            <Form.Label>Button Name:</Form.Label>
                                                            <Form.Control type='text' id='button_name' onChange={(e) => checkvalueinput(e.target, e.target.value)} placeholder='Enter your text here...' />
                                                        </Form.Group>
                                                    </Form>
                                                    <Form className='mb-4'>
                                                        <Form.Group>
                                                            <Form.Label>Redirect:</Form.Label>
                                                            <Form.Control type='text' id='redirect' onChange={(e) => checkvalueinput(e.target, e.target.value)} placeholder='Enter your text here...' />
                                                        </Form.Group>
                                                    </Form>
                                                </Col>
                                            </Row>
                                            <div className='mt-2 midpoint'>
                                                <Button variant='dark' className='me-2 midpoint' onClick={() => { setPreview(''); setFileInfo(null) }}><X className='me-1' />Cancel</Button>
                                                <Button variant='warning' className='me-2 midpoint' onClick={savespotlight_menu}><Check className='me-1' />Save</Button>
                                            </div>
                                        </div>
                                    ) : (
                                        <button className='buttonnone w-100 border-2 border-dashes rounded-lg p-6 mb-6' onClick={handleChoose}>
                                            <div className='position-relative d-flex flex-column justify-content-center align-items-center text-center' style={{ border: '2px dashed #d3d9e3', borderRadius: 12, height: 260, color: '#6b7280', padding: '20px 25px' }}>
                                                <h4 style={{ position: 'absolute', top: 15, left: 20, fontWeight: 600, color: '#374151', margin: 0 }}>Upload Image</h4>
                                                <Upload style={{ fontSize: 50 }} />
                                                <input type='file' className='d-none' accept='image/*' ref={ChooseRef} onChange={SelectImage} />
                                                <p className='mt-2 mb-1' style={{ color: '#6b7280' }}>Click to upload an image</p>
                                                <small style={{ color: '#9aa1b2' }}>Supports JPG and PNG files (recommended size: 400×600px).</small>
                                            </div>
                                        </button>
                                    )}
                                </Col>
                                <Col md={12} className='mt-2'>
                                    <Table className='text-center' style={{ width: '100%', backgroundColor: '#fff7d1', border: '3px solid #ffca2c', verticalAlign: 'middle' }}>
                                        <thead>
                                            <tr style={{ background: '#ffc107', verticalAlign: 'middle' }}>
                                                <th>SpotLight Menu No</th>
                                                <th>SpotLight Menu Name</th>
                                                <th>SpotLight Menu Button</th>
                                                <th>SpotLight Menu Redirect</th>
                                                <th>SpotLight Menu Size</th>
                                                <th>SpotLight Menu Status</th>
                                                <th>SpotLight Menu Date</th>
                                                <th>Manage</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {FilterSpotLightMenu.map((row, i) => (
                                                <tr key={row.spotlight_menu_id} style={{ background: i % 2 === 0 ? '#fff3cd' : '#ffecb5' }}>
                                                    <td>{i + 1}</td>
                                                    <td>{row.spotlight_menu_name}</td>
                                                    <td>{row.spotlight_menu_button}</td>
                                                    <td>{row.spotlight_menu_redirect}</td>
                                                    <td>{FormatSize(row.spotlight_menu_size)}</td>
                                                    <td>{row.spotlight_menu_status}</td>
                                                    <td>{row.spotlight_menu_created_at}</td>
                                                    <td style={{ width: 170 }}>
                                                        {SelectActive && (
                                                            <Button variant='warning' className='me-2' disabled={row.spotlight_menu_status === 'Active1' || row.spotlight_menu_status === 'Active2' || row.spotlight_menu_status === 'Active3'} onClick={() => updatedefaultspotlight_menu(Number(row.spotlight_menu_id))}><Check size={18} /></Button>
                                                        )}
                                                        <Button variant='info' className='me-2' onClick={() => OpenModalEdit(Number(row.spotlight_menu_id), row.spotlight_menu_button, row.spotlight_menu_redirect)}><Pencil size={18} /></Button>
                                                        <Button variant='dark' disabled={row.spotlight_menu_status === 'Active1' || row.spotlight_menu_status === 'Active2' || row.spotlight_menu_status === 'Active3'} onClick={() => deletespotlight_menu(Number(row.spotlight_menu_id), row.spotlight_menu_name, row.spotlight_menu_type)}><Trash2 size={18} /></Button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </Table>
                                    <Pagination CountEmployee={SpotLightMenu.length} ItemsPerPage={4} CurrentNumberPage={CurrentNumberPage} setCurrentNumberPage={setCurrentNumberPage} />
                                </Col>
                            </div>
                        </Row>
                    </Col>
                </Row>
            </Container>
            <Modaleditspotlightmenu ShowModal={ShowModal} handleCloseModal={handleCloseModal} SpotLightMenuID={SpotLightMenuID} SpotLightMenuButton={SpotLightMenuButton} SpotLightMenuRedirect={SpotLightMenuRedirect} get_database={get_database} />
        </div>
    )
}

export default SettingsSpotLightMenu;