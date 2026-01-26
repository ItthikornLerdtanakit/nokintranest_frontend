import { useEffect, useState, useRef, useMemo } from 'react';

import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import Table from 'react-bootstrap/Table';
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';

import type { EmployeeWithDepartment, DepartmentItem, SpotLightItem } from '../component/interfaces';

import Sidebar from '../component/sidebar';
import { get_employee, get_department, get_spotlight, save_spotlight, delete_spotlight } from '../component/connectdatabase';
import Pagination from '../component/pagination';
import { checkvalueinput } from '../component/functions';
import { alertsmall, alerterror, alertquestion } from '../component/sweetalerttwo';
import Modalselectemployeespotlight from '../component/modal/modalselectemployeespotlight';
import { CustomSelect } from '../component/customselects';

import { Search, Trash2 } from 'lucide-react';

const EmployeeSpotlight = () => {
    useEffect(() => {
        document.title = 'Employee Spotlight';
        get_database();
    }, []);

    const [Employee, setEmployee] = useState<EmployeeWithDepartment[]>([]);
    const [Departments, setDepartments] = useState<DepartmentItem[]>([]);
    const DepartmentOptions = useMemo(() => { return Departments.map(emp => ({ value: emp.department_name, label: emp.department_name })); }, [Departments]);
    const [SelectEmployee, setSelectEmployee] = useState<EmployeeWithDepartment>();
    const [SearchData, setSearchData] = useState('');
    const [Department, setDepartment] = useState('');
    const [Spotlight, setSpotlight] = useState<SpotLightItem[]>([]);
    const get_database = async () => {
        const result_employee = await get_employee();
        setEmployee(result_employee);
        const result_department = await get_department();
        setDepartments(result_department);
        const result_spotlight = await get_spotlight();
        setSpotlight(result_spotlight);
    }

    const [ShowModal, setShowModal] = useState(false);
    const OpenModalSelect = () => {
        setShowModal(true);
    }
    const handleCloseModal = () => setShowModal(false);

    useEffect(() => {
        if (SelectEmployee) {
            const emp_code = document.getElementById('emp_code') as HTMLInputElement;
            const emp_name = document.getElementById('emp_name') as HTMLInputElement;
            const emp_position = document.getElementById('emp_position') as HTMLInputElement;
            const emp_department = document.getElementById('emp_department') as HTMLInputElement;
            checkvalueinput(emp_code, emp_code.value);
            checkvalueinput(emp_name, emp_name.value);
            checkvalueinput(emp_position, emp_position.value);
            checkvalueinput(emp_department, emp_department.value);
        }
    }, [SelectEmployee]);

    const [SpotLightType, setSpotLightType] = useState('servicemind');
    const SpotlightOptions = [
        { value: 'servicemind', label: 'Service Mind' },
        { value: 'teamwork', label: 'Teamwork' },
        { value: 'dedication', label: 'Dedication' }
    ];

    const ChooseRef = useRef<HTMLInputElement | null>(null);
    const [Preview, setPreview] = useState('https://placehold.co/370x190?text=SpotLightImage');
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
            setPreview('https://placehold.co/370x190?text=SpotLightImage');
            if (ChooseRef.current) ChooseRef.current.value = '';
        }
    };
    const handleChoose = () => ChooseRef.current?.click();

    const savespotlight = async () => {
        const emp_code = document.getElementById('emp_code') as HTMLInputElement;
        const emp_name = document.getElementById('emp_name') as HTMLInputElement;
        const emp_position = document.getElementById('emp_position') as HTMLInputElement;
        const emp_department = document.getElementById('emp_department') as HTMLInputElement;
        const spotlight_image = document.getElementById('spotlight_image') as HTMLInputElement;
        const spotlight_story = document.getElementById('spotlight_story') as HTMLInputElement;
        if (!File || !emp_code.value || !emp_name.value || !emp_position.value || !emp_department.value) {
            checkvalueinput(emp_code, emp_code.value);
            checkvalueinput(emp_name, emp_name.value);
            checkvalueinput(emp_position, emp_position.value);
            checkvalueinput(emp_department, emp_department.value);
            checkvalueinput(spotlight_image, FileName);
            checkvalueinput(spotlight_story, spotlight_story.value);
            alertsmall('warning', 'Please complete all required fields.');
            return;
        }
        const formData = new FormData();
        formData.append('spotlight_code', emp_code.value);
        formData.append('spotlight_name', emp_name.value);
        formData.append('spotlight_position', emp_position.value);
        formData.append('spotlight_department', emp_department.value);
        formData.append('spotlight_type', SpotLightType);
        formData.append('spotlight_story', spotlight_story.value);
        formData.append('image_spotlight', File);
        const result = await save_spotlight(formData);
        if (result === 'success') {
            get_database();
            setFile(null);
            setSelectEmployee(undefined);
            setSpotLightType('servicemind');
            setPreview('https://placehold.co/370x190?text=SpotLightImage');
            setFileName('');
            spotlight_story.value = '';
            alertsmall('success', 'Add Spotlight Successfully.');
        } else {
            alerterror('You cannot log in. Please contact the system administrator for assistance.');
        }
    }

    const countrows = 5;
    const [CurrentNumberPage, setCurrentNumberPage] = useState(1);

    const filtered = useMemo(() => {
        const q = SearchData.trim().toLowerCase();
        return Spotlight.filter((item) => {
            // เงื่อนไขค้นหาข้อความ
            const matchText = (item.spotlight_code ?? '').toLowerCase().includes(q) || (item.spotlight_name ?? '').toLowerCase().includes(q);
            // เงื่อนไข department
            const matchDepartment = Department === '' || item.spotlight_name === Department;
            return matchText && matchDepartment;
        });
    }, [Spotlight, SearchData, Department]);
    useEffect(() => setCurrentNumberPage(1), [SearchData, Department]);
    const startindex = (CurrentNumberPage - 1) * countrows;
    const FilterSpotlight = filtered.slice(startindex, startindex + countrows);

    const deletespotlight = async (spotlight_id: number, spotlight_name: string, spotlight_image: string) => {
        const response = await alertquestion(`Do you want to delete employee ${spotlight_name} ?`);
        if (response.isConfirmed) {
            const result = await delete_spotlight(spotlight_id, spotlight_image);
            if (result === 'success') {
                alertsmall('success', 'Delete Spotlight Successfully.');
                get_database();
            } else {
                alerterror('You cannot log in. Please contact the system administrator for assistance.');
            }
        }
    }

    return (
        <div className='d-flex'>
            <Sidebar page={7} />
            <Container fluid className='py-4 content flex-grow-1'>
                <div className='title-section' style={{ fontSize: 26 }}>Employee SpotLight</div>
                <Row className='mt-4'>
                    <Col md={12}>
                        <fieldset>
                            <legend>Add Employee Spotlight</legend>
                            <Row>
                                <Col md={3}>
                                    <Form className='mb-4' onSubmit={(e) => e.preventDefault()}>
                                        <Form.Group>
                                            <Form.Label>Employee Code:</Form.Label>
                                            <Form.Control type='text' id='emp_code' style={{ cursor: 'pointer' }} onChange={(e) => checkvalueinput(e.target, e.target.value)} onClick={OpenModalSelect} value={SelectEmployee?.employee_code || ''} readOnly={true} placeholder='Click to select employees' />
                                        </Form.Group>
                                    </Form>
                                </Col>
                                <Col md={3}>
                                    <Form className='mb-4' onSubmit={(e) => e.preventDefault()}>
                                        <Form.Group>
                                            <Form.Label>Employee Name:</Form.Label>
                                            <Form.Control type='text' id='emp_name' style={{ cursor: 'pointer' }} onChange={(e) => checkvalueinput(e.target, e.target.value)} onClick={OpenModalSelect} value={SelectEmployee?.employee_nameen || ''} readOnly={true} placeholder='Click to select employees' />
                                        </Form.Group>
                                    </Form>
                                </Col>
                                <Col md={3}>
                                    <Form className='mb-4' onSubmit={(e) => e.preventDefault()}>
                                        <Form.Group>
                                            <Form.Label>Employee Position:</Form.Label>
                                            <Form.Control type='text' id='emp_position' style={{ cursor: 'pointer' }} onChange={(e) => checkvalueinput(e.target, e.target.value)} onClick={OpenModalSelect} value={SelectEmployee?.employee_position || ''} readOnly={true} placeholder='Click to select employees' />
                                        </Form.Group>
                                    </Form>
                                </Col>
                                <Col md={3}>
                                    <Form className='mb-4' onSubmit={(e) => e.preventDefault()}>
                                        <Form.Group>
                                            <Form.Label>Employee Department:</Form.Label>
                                            <Form.Control type='text' id='emp_department' style={{ cursor: 'pointer' }} onChange={(e) => checkvalueinput(e.target, e.target.value)} onClick={OpenModalSelect} value={SelectEmployee?.department_name || ''} readOnly={true} placeholder='Click to select employees' />
                                        </Form.Group>
                                    </Form>
                                </Col>
                            </Row>
                            <Row>
                                <Col md={3}>
                                    <Form className='mb-4' onSubmit={(e) => e.preventDefault()}>
                                        <Form.Group>
                                            <Form.Label>SpotLight Type:</Form.Label>
                                            <CustomSelect value={SpotLightType} onChange={(value) => { setSpotLightType(value); }} options={SpotlightOptions} width='100%' dot={false} error={false} />
                                        </Form.Group>
                                    </Form>
                                </Col>
                                <Col md={3}>
                                    <Form.Label>Image:</Form.Label>
                                    <InputGroup>
                                        <Form.Control type='text' id='spotlight_image' value={FileName} readOnly={true} placeholder='Choose your file here...' />
                                        <Button variant='warning' onClick={handleChoose}>Chosse File</Button>
                                        <input type='file' className='d-none' accept='image/*' ref={ChooseRef} onChange={(e) => { checkvalueinput(document.getElementById('spotlight_image')!, e.target.value); SelectImage(e); }} />
                                    </InputGroup>
                                    <div className='midpoint mt-3'>
                                        <img src={Preview} alt='spotlight' style={{ width: '100%', height: '100%', border: '2px solid black', borderRadius: 25 }} />
                                    </div>
                                </Col>
                                <Col md={6}>
                                    <Form className='mb-4' onSubmit={(e) => e.preventDefault()}>
                                        <Form.Group>
                                            <Form.Label>Spotlight Story:</Form.Label>
                                            <Form.Control as='textarea' rows={9} id='spotlight_story' onChange={(e) => checkvalueinput(e.target, e.target.value)} placeholder='Enter your text here...' />
                                        </Form.Group>
                                    </Form>
                                </Col>
                            </Row>
                            <Row className='mt-4'>
                                <Col md={12} className='midpoint'>
                                    <Button variant='warning' style={{ width: 150 }} onClick={savespotlight}>Save</Button>
                                </Col>
                            </Row>
                        </fieldset>
                    </Col>
                    <Col md={12} className='mt-4'>
                        <Row className='mb-3'>
                            <Col md={8} className='mb-2 mb-md-0'>
                                <span style={{ fontSize: 18 }}>Search Employee</span>
                                <Form onSubmit={(e) => e.preventDefault()}>
                                    <Form.Group>
                                        <InputGroup>
                                            <InputGroup.Text><Search size={18} /></InputGroup.Text>
                                            <Form.Control type='text' onChange={(e) => setSearchData(e.target.value)} placeholder='Search NokID, Name' />
                                        </InputGroup>
                                    </Form.Group>
                                </Form>
                            </Col>
                            <Col md={4}>
                                <span style={{ fontSize: 18 }}>Search Department</span>
                                <CustomSelect value={Department} onChange={(value) => { setDepartment(value); }} options={DepartmentOptions} width='100%' dot={false} error={false} />
                            </Col>
                        </Row>
                        <Row className='midpoint'>
                            <Table style={{ width: '98%', backgroundColor: '#fff7d1', border: '3px solid #ffca2c', verticalAlign: 'middle' }}>
                                <thead className='text-center'>
                                    <tr style={{ background: '#ffc107', verticalAlign: 'middle' }}>
                                        <th>No</th>
                                        <th>NOKID</th>
                                        <th>Name</th>
                                        <th>Position</th>
                                        <th>Department</th>
                                        <th>Story</th>
                                        <th>Manage</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {FilterSpotlight.map((row, i) => (
                                        <tr key={row.spotlight_code} style={{ background: i % 2 === 0 ? '#fff3cd' : '#ffecb5' }}>
                                            <td className='text-center'>{i + 1}</td>
                                            <td className='text-center'>{row.spotlight_code}</td>
                                            <td>{row.spotlight_name}</td>
                                            <td>{row.spotlight_position}</td>
                                            <td>{row.spotlight_department}</td>
                                            <td>{row.spotlight_story}</td>
                                            <td className='text-center' style={{ width: 120 }}>
                                                <Button variant='dark' onClick={() => deletespotlight(Number(row.spotlight_id), row.spotlight_name, row.spotlight_image)}><Trash2 size={18} /></Button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </Table>
                            <Pagination CountEmployee={filtered.length} ItemsPerPage={countrows} CurrentNumberPage={CurrentNumberPage} setCurrentNumberPage={setCurrentNumberPage} />
                        </Row>
                    </Col>
                </Row>
            </Container>
            <Modalselectemployeespotlight ShowModal={ShowModal} Employee={Employee} Departments={Departments} setSelectEmployee={setSelectEmployee} handleCloseModal={handleCloseModal} />
        </div>
    )
}

export default EmployeeSpotlight;