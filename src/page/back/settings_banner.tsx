import { useEffect, useState, useRef } from 'react';

import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import Table from 'react-bootstrap/Table';

import type { FileInfoTypeItem, BannerItem } from '../component/interfaces';

import Sidebar from '../component/sidebar';
import { get_banner, save_banner, update_default_banner, delete_banner } from '../component/connectdatabase';
import Pagination from '../component/pagination';
import { FormatSize } from '../component/functions';
import { alertsmall, alerterror, alertquestion } from '../component/sweetalerttwo';

import { Upload, Check, X, FileImage, HardDrive, FileType, Trash2 } from 'lucide-react';

const SettingsBanner = () => {
    useEffect(() => {
        document.title = 'Settings Banner';
        get_database();
    }, [])

    const [Banner, setBanner] = useState<BannerItem[]>([]);
    const [DefaultBanner, setDefaultBanner] = useState('');
    const get_database = async () => {
        const result = await get_banner();
        setBanner(result);
        const findactive = result.find((item: BannerItem) => item.banner_status === 'Active');
        if (findactive.banner_type === 'link') {
            setDefaultBanner(findactive.banner_name);
        } else {
            setDefaultBanner(import.meta.env.VITE_IPADDRESS + import.meta.env.VITE_FILE_BANNER + findactive.banner_name);
        }
    }

    const ChooseRef = useRef<HTMLInputElement | null>(null);
    const [FileInfo, setFileInfo] = useState<FileInfoTypeItem | null>(null);
    const [Preview, setPreview] = useState('');
    const [FileBanner, setFileBanner] = useState<File | null>(null);

    const [CurrentNumberPage, setCurrentNumberPage] = useState(1);
    const StartIndex = (CurrentNumberPage - 1) * 4;
    const EndIndex = StartIndex + 4;
    const FilterBanner = Banner.slice(StartIndex, EndIndex);

    const SelectImage = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setFileBanner(file);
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
            setFileBanner(null);
            setFileInfo(null);
            setPreview('');
            if (ChooseRef.current) ChooseRef.current.value = '';
        }
    };
    const handleChoose = () => ChooseRef.current?.click();

    const savebanner = async () => {
        const formData = new FormData();
        formData.append('image_banner', FileBanner!);
        const result = await save_banner(formData);
        if (result === 'success') {
            alertsmall('success', 'Add Banner Image Successfully.');
            get_database();
            setFileBanner(null);
            setFileInfo(null);
            setPreview('');
        } else {
            alerterror('You cannot log in. Please contact the system administrator for assistance.');
        }
    }

    const updatedefaultbanner = async (banner_id: number) => {
        const result = await update_default_banner(banner_id);
        if (result === 'success') {
            alertsmall('success', 'Update Banner Default Image Successfully.');
            get_database();
        } else {
            alerterror('You cannot log in. Please contact the system administrator for assistance.');
        }
    }

    const deletebanner = async (banner_id: number, banner_name: string, banner_type: string) => {
        const response = await alertquestion(`Do you want to delete ${banner_name} ?`);
        if (response.isConfirmed) {
            const result = await delete_banner(banner_id, banner_name, banner_type);
            if (result === 'success') {
                alertsmall('success', 'Delete Banner Image Successfully.');
                get_database();
            } else {
                alerterror('You cannot log in. Please contact the system administrator for assistance.');
            }
        }
    }

    return (
        <div className='d-flex'>
            <Sidebar page={1} />
            <Container fluid className='py-4 content flex-grow-1'>
                <div className='title-section' style={{ fontSize: 26 }}>Settings Banner Home Page</div>
                <Row className='mt-4'>
                    <Col md={12}>
                        <Row>
                            <div className='mt-2'>
                                <Col md={12}>
                                    <img src={DefaultBanner || undefined} alt='banner' style={{ width: '100%', height: 250 }} />
                                </Col>
                                <Col md={12} className='mt-3'>
                                    {Preview ? (
                                        <div style={{ border: '2px dashed #d3d9e3', borderRadius: 12, padding: '20px 25px' }}>
                                            <h4 className='mb-3' style={{ top: 15, left: 20, fontWeight: 600, margin: 0 }}>Upload Image</h4>
                                            <img src={Preview} alt='banner' style={{ width: 1700, height: 250 }} />
                                            <Row>
                                                <h4>Detail Image</h4>
                                                <Col md={8} className='d-flex align-items-center gap-2'>
                                                    <FileImage size={28} />
                                                    <div>
                                                        <strong>File Image Name</strong>
                                                        <div>{FileInfo?.name}</div>
                                                    </div>
                                                </Col>
                                                <Col md={2} className='d-flex align-items-center gap-2'>
                                                    <HardDrive />
                                                    <div>
                                                        <strong>File Image Size</strong>
                                                        <div>{FormatSize(FileInfo!.size)}</div>
                                                    </div>
                                                </Col>
                                                <Col md={2} className='d-flex align-items-center gap-2'>
                                                    <FileType />
                                                    <div>
                                                        <strong>File Image Type</strong>
                                                        <div>{FileInfo?.type}</div>
                                                    </div>
                                                </Col>
                                            </Row>
                                            <div className='mt-2 midpoint'>
                                                <Button variant='dark' className='me-2 midpoint' onClick={() => { setPreview(''); setFileInfo(null) }}><X className='me-1' />Cancel</Button>
                                                <Button variant='warning' className='me-2 midpoint' onClick={savebanner}><Check className='me-1' />Save</Button>
                                            </div>
                                        </div>
                                    ) : (
                                        <button className='buttonnone w-100 border-2 border-dashes rounded-lg p-6 mb-6' onClick={handleChoose}>
                                            <div className='position-relative d-flex flex-column justify-content-center align-items-center text-center' style={{ border: '2px dashed #d3d9e3', borderRadius: 12, height: 260, color: '#6b7280', padding: '20px 25px' }}>
                                                <h4 style={{ position: 'absolute', top: 15, left: 20, fontWeight: 600, color: '#374151', margin: 0 }}>Upload Image</h4>
                                                <Upload style={{ fontSize: 50 }} />
                                                <input type='file' className='d-none' accept='image/*' ref={ChooseRef} onChange={SelectImage} />
                                                <p className='mt-2 mb-1' style={{ color: '#6b7280' }}>Click to upload an image</p>
                                                <small style={{ color: '#9aa1b2' }}>Supports JPG and PNG files (recommended size: 1700×250px).</small>
                                            </div>
                                        </button>
                                    )}
                                </Col>
                                <Col md={12} className='mt-2'>
                                    <Table className='text-center' style={{ width: '100%', backgroundColor: '#fff7d1', border: '3px solid #ffca2c', verticalAlign: 'middle' }}>
                                        <thead>
                                            <tr style={{ background: '#ffc107', verticalAlign: 'middle' }}>
                                                <th>Banner No</th>
                                                <th>Banner Name</th>
                                                <th>Banner Size</th>
                                                <th>Banner Status</th>
                                                <th>Banner Date</th>
                                                <th>Manage</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {FilterBanner.map((row, i) => (
                                                <tr key={row.banner_id} style={{ background: i % 2 === 0 ? '#fff3cd' : '#ffecb5' }}>
                                                    <td>{i + 1}</td>
                                                    <td>{row.banner_name}</td>
                                                    <td>{FormatSize(row.banner_size)}</td>
                                                    <td>{row.banner_status}</td>
                                                    <td>{row.banner_created_at}</td>
                                                    <td>
                                                        <Button variant='warning' className='me-2' disabled={row.banner_status === 'Active'} onClick={() => updatedefaultbanner(Number(row.banner_id))}><Check size={18} /></Button>
                                                        <Button variant='dark' disabled={row.banner_id === 1 || row.banner_status === 'Active'} onClick={() => deletebanner(Number(row.banner_id), row.banner_name, row.banner_type)}><Trash2 size={18} /></Button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </Table>
                                    <Pagination CountEmployee={Banner.length} ItemsPerPage={4} CurrentNumberPage={CurrentNumberPage} setCurrentNumberPage={setCurrentNumberPage} />
                                </Col>
                            </div>
                        </Row>
                    </Col>
                </Row>
            </Container>
        </div>
    )
}

export default SettingsBanner;