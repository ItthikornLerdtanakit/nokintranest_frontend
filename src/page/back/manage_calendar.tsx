import { useEffect, useState, useRef, useMemo } from 'react';

import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';
import Card from 'react-bootstrap/Card';

import type { SnapLearnItem } from '../component/interfaces';

import Sidebar from '../component/sidebar';
import { get_snaplearn, save_snaplearn, update_snaplearn, delete_sanplearn } from '../component/connectdatabase';
import { checkvalueinput } from '../component/functions';
import { alertsmall, alerterror, alertquestion } from '../component/sweetalerttwo';
import { CustomSelect } from '../component/customselects';

import { Trash2, Pencil } from 'lucide-react';
import { FaChevronLeft } from 'react-icons/fa6';

const ManageCalendar = () => {
    const [Page, setPage] = useState('one');
    useEffect(() => {
        document.title = 'Manage Calendar';
        get_database();
    }, []);

    const [SelectDay, setSelectDay] = useState(false);
    const [SnapLearn, setSnapLearn] = useState<SnapLearnItem[]>([]);
    const [FilterSnapLearn, setFilterSnapLearn] = useState<SnapLearnItem[]>([]);
    const [SelectSnapLearn, setSelectSnapLearn] = useState<SnapLearnItem>();
    const [ImageType, setImageType] = useState('newimage');
    const [Month, setMonth] = useState(0);
    const [Year, setYear] = useState(0);
    const get_database = async () => {
        const result_snaplearn = await get_snaplearn();
        setSnapLearn(result_snaplearn);
        setMonth(new Date().getMonth() + 1);
        setYear(new Date().getFullYear());
    }

    const get_month = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const MonthOptions = useMemo(() => {
        return get_month.map((m, i) => ({ value: i + 1, label: m }));
    }, []);

    const YearOptions = useMemo(() => {
        const currentYear = new Date().getFullYear();
        return Array.from({ length: 10 }, (_, i) => {
            const year = currentYear - i;
            return { value: year, label: year.toString() };
        });
    }, []);

    useEffect(() => {
        const monthStr = Month.toString().padStart(2, '0');
        const result = SnapLearn.filter(item => item.snaplearn_date.startsWith(`${Year}-${monthStr}`));
        setFilterSnapLearn(result);
    }, [Month, Year])

    const [SnapLearnType, setSnapLearnType] = useState('Traning Courses');
    const SnapLearnTypeOptions = [
        { value: 'Traning Courses', label: 'Traning Courses' },
        { value: 'Event', label: 'Event' }
    ];

    const [SnapLearnColor, setSnapLearnColor] = useState('#3b82f6');
    const SnapLearnColorOptions = [
        { value: '#3b82f6', label: 'Blue', color: '#3b82f6' },
        { value: '#10b981', label: 'Green', color: '#10b981' },
        { value: '#f59e0b', label: 'Orange', color: '#f59e0b' },
        { value: '#8b5cf6', label: 'Purple', color: '#8b5cf6' },
        { value: '#ef4444', label: 'Red', color: '#ef4444' },
        { value: '#ec4899', label: 'Pink', color: '#ec4899' },
        { value: '#06b6d4', label: 'Cyan', color: '#06b6d4' },
    ];

    const ChooseRef = useRef<HTMLInputElement | null>(null);
    const [Preview, setPreview] = useState('https://placehold.co/370x190?text=SnapLearnImage');
    const [FileName, setFileName] = useState('');
    const [File, setFile] = useState<File | null>(null);
    const SelectImage = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setFile(file);
            setFileName(file.name);
            if (file.type.startsWith('image/')) {
                const reader = new FileReader();
                reader.onload = () => setPreview(reader.result as string);
                reader.readAsDataURL(file);
            } else {
                setPreview('');
                setFileName('');
                setFile(null);
            }
        } else {
            setFile(null);
            setFileName('');
            setPreview('https://placehold.co/370x190?text=SnapLearnImage');
            if (ChooseRef.current) ChooseRef.current.value = '';
        }
    };
    const handleChoose = () => ChooseRef.current?.click();

    useEffect(() => {
        const timestart = document.getElementById('snaplearn_timestart') as HTMLInputElement;
        const timeend = document.getElementById('snaplearn_timeend') as HTMLInputElement;
        if (SelectDay) {
            checkvalueinput(timestart, 1);
            checkvalueinput(timeend, 1);
            timestart.value = '';
            timeend.value = '';
        } else if (SelectSnapLearn) {
            timestart.value = SelectSnapLearn.snaplearn_timestart_edit;
            timeend.value = SelectSnapLearn.snaplearn_timeend_edit;
        }
    }, [SelectDay]);

    const savesnaplearn = async () => {
        const snaplearn_title = document.getElementById('snaplearn_title') as HTMLInputElement;
        const snaplearn_venue = document.getElementById('snaplearn_venue') as HTMLInputElement;
        const snaplearn_date = document.getElementById('snaplearn_date') as HTMLInputElement;
        const snaplearn_timestart = document.getElementById('snaplearn_timestart') as HTMLInputElement;
        const snaplearn_timeend = document.getElementById('snaplearn_timeend') as HTMLInputElement;
        const snaplearn_detail = document.getElementById('snaplearn_detail') as HTMLInputElement;
        const snaplearn_image = document.getElementById('snaplearn_image') as HTMLInputElement;
        if (!File || !snaplearn_title.value || !snaplearn_venue.value || !snaplearn_date.value || !(SelectDay || snaplearn_timestart.value || snaplearn_timeend.value) || !snaplearn_detail.value) {
            checkvalueinput(snaplearn_title, snaplearn_title.value);
            checkvalueinput(snaplearn_venue, snaplearn_venue.value);
            checkvalueinput(snaplearn_date, snaplearn_date.value);
            if (!SelectDay) {
                checkvalueinput(snaplearn_timestart, snaplearn_timestart.value);
                checkvalueinput(snaplearn_timeend, snaplearn_timeend.value);
            }
            checkvalueinput(snaplearn_detail, snaplearn_detail.value);
            checkvalueinput(snaplearn_image, FileName);
            alertsmall('warning', 'Please complete all required fields.');
            return;
        }
        const formData = new FormData();
        formData.append('snaplearn_title', snaplearn_title.value);
        formData.append('snaplearn_venue', snaplearn_venue.value);
        formData.append('snaplearn_type', SnapLearnType);
        formData.append('snaplearn_color', SnapLearnColor);
        formData.append('snaplearn_date', snaplearn_date.value);
        formData.append('snaplearn_day', String(SelectDay));
        formData.append('snaplearn_timestart', snaplearn_timestart.value);
        formData.append('snaplearn_timeend', snaplearn_timeend.value);
        formData.append('snaplearn_detail', snaplearn_detail.value);
        formData.append('image_snaplearn', File);
        const result = await save_snaplearn(formData);
        if (result === 'success') {
            setFile(null);
            setSnapLearnType('servicemind');
            setPreview('https://placehold.co/370x190?text=SpotLightImage');
            setFileName('');
            snaplearn_title.value = '';
            snaplearn_venue.value = '';
            setSnapLearnType('Traning Courses');
            setSnapLearnColor('#3b82f6');
            setSelectDay(false);
            snaplearn_date.value = '';
            snaplearn_timestart.value = '';
            snaplearn_timeend.value = '';
            snaplearn_detail.value = '';
            setPage('one');
            get_database();
            alertsmall('success', 'Add Activity Successfully.');
        } else {
            alerterror('You cannot log in. Please contact the system administrator for assistance.');
        }
    }

    useEffect(() => {
        if (SelectSnapLearn) {
            setImageType('oldimage');
            setSelectDay(Boolean(SelectSnapLearn.snaplearn_allday));
            setSnapLearnType(SelectSnapLearn.snaplearn_type);
            setSnapLearnColor(SelectSnapLearn.snaplearn_color);
            setPreview(import.meta.env.VITE_IPADDRESS + import.meta.env.VITE_FILE_SNAPLEARN + SelectSnapLearn.snaplearn_image);
        } else {
            setImageType('newimage');
            setSelectDay(false);
            setSnapLearnType('Traning Courses');
            setSnapLearnColor('#3b82f6');
            setPreview('https://placehold.co/370x190?text=SnapLearnImage');
        }
    }, [SelectSnapLearn]);

    const updatesnaplearn = async () => {
        const snaplearn_title = document.getElementById('snaplearn_title') as HTMLInputElement;
        const snaplearn_venue = document.getElementById('snaplearn_venue') as HTMLInputElement;
        const snaplearn_date = document.getElementById('snaplearn_date') as HTMLInputElement;
        const snaplearn_timestart = document.getElementById('snaplearn_timestart') as HTMLInputElement;
        const snaplearn_timeend = document.getElementById('snaplearn_timeend') as HTMLInputElement;
        const snaplearn_detail = document.getElementById('snaplearn_detail') as HTMLInputElement;
        const snaplearn_image = document.getElementById('snaplearn_image') as HTMLInputElement;
        if (!(ImageType === 'oldimage' || File) || !snaplearn_title.value || !snaplearn_venue.value || !snaplearn_date.value || !(SelectDay || snaplearn_timestart.value || snaplearn_timeend.value) || !snaplearn_detail.value) {
            checkvalueinput(snaplearn_title, snaplearn_title.value);
            checkvalueinput(snaplearn_venue, snaplearn_venue.value);
            checkvalueinput(snaplearn_date, snaplearn_date.value);
            if (!SelectDay) {
                checkvalueinput(snaplearn_timestart, snaplearn_timestart.value);
                checkvalueinput(snaplearn_timeend, snaplearn_timeend.value);
            }
            checkvalueinput(snaplearn_detail, snaplearn_detail.value);
            checkvalueinput(snaplearn_image, FileName);
            alertsmall('warning', 'Please complete all required fields.');
            return;
        }
        const formData = new FormData();
        formData.append('snaplearn_id', SelectSnapLearn!.snaplearn_id);
        formData.append('snaplearn_title', snaplearn_title.value);
        formData.append('snaplearn_venue', snaplearn_venue.value);
        formData.append('snaplearn_type', SnapLearnType);
        formData.append('snaplearn_color', SnapLearnColor);
        formData.append('snaplearn_date', snaplearn_date.value);
        formData.append('snaplearn_day', String(SelectDay));
        formData.append('snaplearn_timestart', snaplearn_timestart.value);
        formData.append('snaplearn_timeend', snaplearn_timeend.value);
        formData.append('snaplearn_detail', snaplearn_detail.value);
        formData.append('snaplearn_imagetype', ImageType);
        formData.append('snaplearn_imageold', SelectSnapLearn!.snaplearn_image);
        formData.append('image_snaplearn_update', File!);
        const result = await update_snaplearn(formData);
        if (result === 'success') {
            get_database();
            setFile(null);
            setSnapLearnType('servicemind');
            setPreview('https://placehold.co/370x190?text=SpotLightImage');
            setFileName('');
            snaplearn_title.value = '';
            snaplearn_venue.value = '';
            setSnapLearnType('Traning Courses');
            setSnapLearnColor('#3b82f6');
            setSelectDay(false);
            snaplearn_date.value = '';
            snaplearn_timestart.value = '';
            snaplearn_timeend.value = '';
            snaplearn_detail.value = '';
            setImageType('newimage');
            setPage('one');
            alertsmall('success', 'Update Activity Successfully.');
        } else {
            alerterror('You cannot log in. Please contact the system administrator for assistance.');
        }
    }

    const deletesnaplearn = async (snaplearn_id: number, snaplearn_title: string, snaplearn_image: string) => {
        const response = await alertquestion(`Do you want to delete ${snaplearn_title} ?`);
        if (response.isConfirmed) {
            const result = await delete_sanplearn(snaplearn_id, snaplearn_image);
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
            <Sidebar page={11} />
            <Container fluid className='py-4 content flex-grow-1'>
                {Page === 'one' && (
                    <Row>
                        <div style={{ fontSize: 50, fontWeight: 'bold', textAlign: 'center' }}>Calendar Activity</div>
                        <Col md={12} className='mt-4 d-flex justify-content-end'>
                            <div className='me-2' style={{ width: 150 }}>
                                <CustomSelect value={Month} onChange={(value) => { setMonth(value); }} options={MonthOptions} width='100%' dot={false} error={false} />
                            </div>
                            <div className='me-2' style={{ width: 120 }}>
                                <CustomSelect value={Year} onChange={(value) => { setYear(value); }} options={YearOptions} width='100%' dot={false} error={false} />
                            </div>
                            <Button variant='warning' onClick={() => setPage('two')}>Add Activity</Button>
                        </Col>
                        <Col md={12}>
                            <div className='title-section' style={{ fontSize: 26 }}>Activity - {get_month[Month - 1]} {Year}</div>
                            <div>
                                {FilterSnapLearn?.map((item, index) => (
                                    <Card key={index + 1} className='d-inline-block me-3 mt-3 shadow mb-5 bg-body rounded'>
                                        <img src={import.meta.env.VITE_IPADDRESS + import.meta.env.VITE_FILE_SNAPLEARN + item.snaplearn_image} alt='spotlight' className='card-img-top' style={{ width: 300, height: 160 }} />
                                        <Card.Body style={{ minHeight: 240, borderRadius: 15, fontSize: 18, }}>
                                            <div className='text-center' style={{ fontSize: 22 }}><b>{item.snaplearn_title}</b></div>
                                            <div className='mt-2'><b>Activity :</b> {item.snaplearn_type}</div>
                                            <div><b>Venue :</b> {item.snaplearn_venue}</div>
                                            <div><b>Date Start :</b> {item.snaplearn_datestart_show} น.</div>
                                            <div><b>Date End :</b> {item.snaplearn_dateend_show} น.</div>
                                            <div><b>Detail :</b> {item.snaplearn_detail}</div>
                                        </Card.Body>
                                        <Card.Footer className='d-flex justify-content-end'>
                                            <Button className='buttonnone me-3' style={{ color: 'black' }} onClick={() => { setSelectSnapLearn(item); setPage('two'); }}><Pencil /></Button>
                                            <Button className='buttonnone' style={{ color: 'red' }} onClick={() => deletesnaplearn(Number(item.snaplearn_id), item.snaplearn_title, item.snaplearn_image)}><Trash2 /></Button>
                                        </Card.Footer>
                                    </Card>
                                ))}
                            </div>
                        </Col>
                    </Row>
                )}
                {Page === 'two' && (
                    <Row>
                        <Col md={12}>
                            <button className='buttonnone' style={{ display: 'inline-flex', alignItems: 'center' }} onClick={() => { setSelectSnapLearn(undefined); setPage('one'); }}><FaChevronLeft style={{ marginRight: 5 }} />Back To Calendar Activity</button>
                        </Col>
                        <div className='title-section mt-4' style={{ fontSize: 26 }}>Manage Calendar Activity</div>
                        <Col md={12} className='mt-4'>
                            <fieldset>
                                <legend>{SelectSnapLearn ? 'Edit' : 'Add'} Activity</legend>
                                <Row>
                                    <Col md={3}>
                                        <Form className='mb-4' onSubmit={(e) => e.preventDefault()}>
                                            <Form.Group>
                                                <Form.Label>Title:</Form.Label>
                                                <Form.Control type='text' id='snaplearn_title' onChange={(e) => checkvalueinput(e.target, e.target.value)} defaultValue={SelectSnapLearn?.snaplearn_title} placeholder='Enter your text here...' />
                                            </Form.Group>
                                        </Form>
                                    </Col>
                                    <Col md={3}>
                                        <Form className='mb-4' onSubmit={(e) => e.preventDefault()}>
                                            <Form.Group>
                                                <Form.Label>Venue:</Form.Label>
                                                <Form.Control type='text' id='snaplearn_venue' onChange={(e) => checkvalueinput(e.target, e.target.value)} defaultValue={SelectSnapLearn?.snaplearn_venue} placeholder='Enter your text here...' />
                                            </Form.Group>
                                        </Form>
                                    </Col>
                                    <Col md={2}>
                                        <Form className='mb-4' onSubmit={(e) => e.preventDefault()}>
                                            <Form.Group>
                                                <Form.Label>Type:</Form.Label>
                                                <CustomSelect value={SnapLearnType} onChange={(value) => { setSnapLearnType(value); }} options={SnapLearnTypeOptions} width='100%' dot={false} error={false} />
                                            </Form.Group>
                                        </Form>
                                    </Col>
                                    <Col md={2}>
                                        <Form className='mb-4' onSubmit={(e) => e.preventDefault()}>
                                            <Form.Group>
                                                <Form.Label>Color:</Form.Label>
                                                <CustomSelect value={SnapLearnColor} onChange={(value) => { setSnapLearnColor(value); }} options={SnapLearnColorOptions} width='100%' dot={true} error={false} />
                                            </Form.Group>
                                        </Form>
                                    </Col>
                                    <Col md={2}>
                                        <Form className='mb-4' onSubmit={(e) => e.preventDefault()}>
                                            <Form.Group>
                                                <Form.Label>Date:</Form.Label>
                                                <Form.Control type='date' id='snaplearn_date' onChange={(e) => checkvalueinput(e.target, e.target.value)} defaultValue={SelectSnapLearn?.snaplearn_date} placeholder='Enter your text here...' />
                                            </Form.Group>
                                        </Form>
                                    </Col>
                                </Row>
                                <Row>
                                    <Col md={2}>
                                        <Form className='mb-4' onSubmit={(e) => e.preventDefault()}>
                                            <Form.Group>
                                                <Form.Label>Days:</Form.Label>
                                                <div>
                                                    <Form.Check inline label='Pick a time' name='daytype' type='radio' id='picktime' value='false' checked={SelectDay === false} onChange={() => setSelectDay(false)} />
                                                    <Form.Check inline label='All day' name='daytype' type='radio' id='allday' value='true' checked={SelectDay === true} onChange={() => setSelectDay(true)} />
                                                </div>
                                            </Form.Group>
                                        </Form>
                                    </Col>
                                    <Col md={2}>
                                        <Form className='mb-4' onSubmit={(e) => e.preventDefault()}>
                                            <Form.Group>
                                                <Form.Label>Time Start:</Form.Label>
                                                <Form.Control type='time' id='snaplearn_timestart' onChange={(e) => checkvalueinput(e.target, e.target.value)} defaultValue={SelectSnapLearn?.snaplearn_timestart_edit} disabled={SelectDay} placeholder='Enter your text here...' />
                                            </Form.Group>
                                        </Form>
                                    </Col>
                                    <Col md={2}>
                                        <Form className='mb-4' onSubmit={(e) => e.preventDefault()}>
                                            <Form.Group>
                                                <Form.Label>Time End:</Form.Label>
                                                <Form.Control type='time' id='snaplearn_timeend' onChange={(e) => checkvalueinput(e.target, e.target.value)} defaultValue={SelectSnapLearn?.snaplearn_timeend_edit} disabled={SelectDay} placeholder='Enter your text here...' />
                                            </Form.Group>
                                        </Form>
                                    </Col>
                                    <Col md={3}>
                                        <Form className='mb-4' onSubmit={(e) => e.preventDefault()}>
                                            <Form.Group>
                                                <Form.Label>Detail:</Form.Label>
                                                <Form.Control as='textarea' rows={9} id='snaplearn_detail' onChange={(e) => checkvalueinput(e.target, e.target.value)} defaultValue={SelectSnapLearn?.snaplearn_detail} placeholder='Enter your text here...' />
                                            </Form.Group>
                                        </Form>
                                    </Col>
                                    <Col md={3}>
                                        {SelectSnapLearn && (
                                            <Form className='mb-1' onSubmit={(e) => e.preventDefault()}>
                                                <Form.Group>
                                                    <div>
                                                        <Form.Check inline label='Original Image' name='imagetype' type='radio' id='oldimage' value='oldimage' checked={ImageType === 'oldimage'} onChange={(e) => setImageType(e.target.value)} />
                                                        <Form.Check inline label='New Image' name='imagetype' type='radio' id='newimage' value='newimage' checked={ImageType === 'newimage'} onChange={(e) => setImageType(e.target.value)} />
                                                    </div>
                                                </Form.Group>
                                            </Form>
                                        )}
                                        <Form.Label>Image:</Form.Label>
                                        <InputGroup>
                                            {ImageType === 'oldimage' && (
                                                <Form.Control type='text' readOnly={true} defaultValue={SelectSnapLearn?.snaplearn_image} placeholder='Enter your text here...' />
                                            )}
                                            {ImageType === 'newimage' && (
                                                <>
                                                    <Form.Control type='text' id='snaplearn_image' value={FileName} readOnly={true} placeholder='Choose your file here...' />
                                                    <Button variant='warning' onClick={handleChoose}>Chosse File</Button>
                                                    <input type='file' className='d-none' accept='image/*' ref={ChooseRef} onChange={(e) => { checkvalueinput(document.getElementById('snaplearn_image')!, e.target.value); SelectImage(e); }} />
                                                </>
                                            )}
                                        </InputGroup>
                                        <div className='midpoint mt-3'>
                                            <img src={Preview} alt='spotlight' style={{ width: '100%', height: '100%', border: '2px solid black', borderRadius: 25 }} />
                                        </div>
                                    </Col>
                                </Row>
                                <Row className='mt-4'>
                                    <Col md={12} className='midpoint'>
                                        {SelectSnapLearn ? (
                                            <Button variant='warning' style={{ width: 150 }} onClick={updatesnaplearn}>Update</Button>
                                        ) : (
                                            <Button variant='warning' style={{ width: 150 }} onClick={savesnaplearn}>Save</Button>
                                        )}

                                    </Col>
                                </Row>
                            </fieldset>
                        </Col>
                    </Row>
                )}
            </Container>
        </div>
    )
}

export default ManageCalendar;