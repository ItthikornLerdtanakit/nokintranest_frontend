import { useEffect, useState, useRef } from 'react';

import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import Table from 'react-bootstrap/Table';
import Form from 'react-bootstrap/Form';

import type { FileInfoTypeItem, MenuItem } from '../component/interfaces';

import Sidebar from '../component/sidebar';
import { get_menu, save_menu, update_default_menu, delete_menu } from '../component/connectdatabase';
import Pagination from '../component/pagination';
import { FormatSize, checkvalueinput } from '../component/functions';
import { alertsmall, alerterror, alertquestion } from '../component/sweetalerttwo';
import Modaleditmenu from '../component/modal/modaleditmenu';

import { Upload, Check, X, FileImage, HardDrive, FileType, Trash2, Pencil } from 'lucide-react';

const SettingsMenu = () => {
    useEffect(() => {
        document.title = 'Settings Menu';
        get_database();
    }, [])

    const [SelectActive, setSelectActive] = useState('');
    const [Menu, setMenu] = useState<MenuItem[]>([]);
    const [DefaultMenu, setDefaultMenu] = useState([{ button: '', url: '' }, { button: '', url: '' }, { button: '', url: '' }, { button: '', url: '' }]);
    const get_database = async () => {
        const result = await get_menu();
        setMenu(result);
        setDefaultMenu(() => {
            const updatedMenu: any[] = [];
            for (let i = 0; i < 4; i++) {
                const findactive = result.find((m: MenuItem) => m.menu_status === `Active${i + 1}`)!;
                const url = findactive.menu_type === 'link' ? findactive.menu_name : import.meta.env.VITE_IPADDRESS + import.meta.env.VITE_FILE_MENU + findactive.menu_name;
                updatedMenu.push({
                    button: findactive.menu_button,
                    url: url
                });
            }
            return updatedMenu;
        });
    }

    const ChooseRef = useRef<HTMLInputElement | null>(null);
    const [FileInfo, setFileInfo] = useState<FileInfoTypeItem | null>(null);
    const [Preview, setPreview] = useState('');
    const [FileMenu, setFileMenu] = useState<File | null>(null);

    const [CurrentNumberPage, setCurrentNumberPage] = useState(1);
    const StartIndex = (CurrentNumberPage - 1) * 4;
    const EndIndex = StartIndex + 4;
    const FilterMenu = Menu.slice(StartIndex, EndIndex);

    const SelectImage = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setFileMenu(file);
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
            setFileMenu(null);
            setFileInfo(null);
            setPreview('');
            if (ChooseRef.current) ChooseRef.current.value = '';
        }
    };
    const handleChoose = () => ChooseRef.current?.click();

    const savemenu = async () => {
        const button_name = document.getElementById('button_name') as HTMLInputElement;
        const redirect = document.getElementById('redirect') as HTMLInputElement;
        if (!button_name.value || !redirect.value) {
            checkvalueinput(button_name, button_name.value);
            checkvalueinput(redirect, redirect.value);
            alertsmall('warning', 'Please complete all required fields.');
            return;
        }
        const formData = new FormData();
        formData.append('menu_button', button_name.value);
        formData.append('menu_redirect', redirect.value);
        formData.append('image_menu', FileMenu!);
        const result = await save_menu(formData);
        if (result === 'success') {
            alertsmall('success', 'Add Menu Image Successfully.');
            get_database();
            setFileMenu(null);
            setFileInfo(null);
            setPreview('');
        } else {
            alerterror('You cannot log in. Please contact the system administrator for assistance.');
        }
    }

    const updatedefaultmenu = async (menu_id: number) => {
        const result = await update_default_menu(menu_id, SelectActive);
        if (result === 'success') {
            alertsmall('success', 'Update Menu Image Default Successfully.');
            setSelectActive('');
            get_database();
        } else {
            alerterror('You cannot log in. Please contact the system administrator for assistance.');
        }
    }

    const deletemenu = async (menu_id: number, menu_name: string, menu_type: string) => {
        const response = await alertquestion(`Do you want to delete ${menu_name} ?`);
        if (response.isConfirmed) {
            const result = await delete_menu(menu_id, menu_name, menu_type);
            if (result === 'success') {
                alertsmall('success', 'Delete Menu Image Successfully.');
                get_database();
            } else {
                alerterror('You cannot log in. Please contact the system administrator for assistance.');
            }
        }
    }

    const [ShowModal, setShowModal] = useState(false);
    const [MenuID, setMenuID] = useState(0);
    const [MenuButton, setMenuButton] = useState('');
    const [MenuRedirect, setMenuRedirect] = useState('');
    const OpenModalEdit = (menu_id: number, menu_button: string, menu_redirect: string) => {
        setMenuID(menu_id);
        setMenuButton(menu_button);
        setMenuRedirect(menu_redirect);
        setShowModal(true);
    }
    const handleCloseModal = () => setShowModal(false);

    return (
        <div className='d-flex'>
            <Sidebar page={2} />
            <Container fluid className='py-4 content flex-grow-1'>
                <div className='title-section' style={{ fontSize: 26 }}>Settings Menu Home Page</div>
                <Row className='mt-4'>
                    <Col md={12}>
                        <Row>
                            <div className='mt-2 '>
                                <Col md={12} className='midpoint' style={{ gap: 30 }}>
                                    {Array.from({ length: 4 }).map((_, i) => (
                                        <div key={i + 1} className='midpoint' style={{ flexDirection: 'column', gap: 20, border: SelectActive === `Active${i + 1}` ? '4px solid #ffcb0b' : '2px solid #d1d5d8', backgroundColor: SelectActive === `Active${i + 1}` ? '#fff7d1' : '', padding: 20, borderRadius: 10 }}>
                                            <img src={DefaultMenu[i].url || undefined} alt='menu' style={{ width: 250, height: 250, borderRadius: 25 }} />
                                            <button className='btns'>{DefaultMenu[i].button}</button>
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
                                                <Button variant='warning' className='me-2 midpoint' onClick={savemenu}><Check className='me-1' />Save</Button>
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
                                                <th>Menu No</th>
                                                <th>Menu Name</th>
                                                <th>Menu Button</th>
                                                <th>Menu Redirect</th>
                                                <th>Menu Size</th>
                                                <th>Menu Status</th>
                                                <th>Menu Date</th>
                                                <th>Manage</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {FilterMenu.map((row, i) => (
                                                <tr key={row.menu_id} style={{ background: i % 2 === 0 ? '#fff3cd' : '#ffecb5' }}>
                                                    <td>{i + 1}</td>
                                                    <td>{row.menu_name}</td>
                                                    <td>{row.menu_button}</td>
                                                    <td>{row.menu_redirect}</td>
                                                    <td>{FormatSize(row.menu_size)}</td>
                                                    <td>{row.menu_status}</td>
                                                    <td>{row.menu_created_at}</td>
                                                    <td>
                                                        {SelectActive && (
                                                            <Button variant='warning' className='me-2' disabled={row.menu_status === 'Active1' || row.menu_status === 'Active2' || row.menu_status === 'Active3' || row.menu_status === 'Active4'} onClick={() => updatedefaultmenu(Number(row.menu_id))}><Check size={18} /></Button>
                                                        )}
                                                        <Button variant='info' className='me-2' onClick={() => OpenModalEdit(Number(row.menu_id), row.menu_button, row.menu_redirect)}><Pencil size={18} /></Button>
                                                        <Button variant='dark' disabled={row.menu_status === 'Active1' || row.menu_status === 'Active2' || row.menu_status === 'Active3' || row.menu_status === 'Active4'} onClick={() => deletemenu(Number(row.menu_id), row.menu_name, row.menu_type)}><Trash2 size={18} /></Button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </Table>
                                    <Pagination CountEmployee={Menu.length} ItemsPerPage={4} CurrentNumberPage={CurrentNumberPage} setCurrentNumberPage={setCurrentNumberPage} />
                                </Col>
                            </div>
                        </Row>
                    </Col>
                </Row>
            </Container>
            <Modaleditmenu ShowModal={ShowModal} handleCloseModal={handleCloseModal} MenuID={MenuID} MenuButton={MenuButton} MenuRedirect={MenuRedirect} get_database={get_database} />
        </div>
    )
}

export default SettingsMenu;