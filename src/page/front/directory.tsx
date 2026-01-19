import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import InputGroup from 'react-bootstrap/InputGroup';
import Form from 'react-bootstrap/Form';
import Card from 'react-bootstrap/Card';

import type { DepartmentItem, EmployeeWithDepartment } from '../component/interfaces';

import Navbars from '../component/navbar';
import Footer from '../component/footer';
import { get_department, get_employee } from '../component/connectdatabase';

import { FaChevronLeft } from 'react-icons/fa6';
import { BsSearch } from 'react-icons/bs';
import { MdEmail } from 'react-icons/md';

const Welfare = () => {
    const navigate = useNavigate();

    useEffect(() => {
        document.title = 'Employee Directory';
        get_database();
    }, []);

    const [Page, setPage] = useState('one');
    const [Department, setDepartment] = useState<DepartmentItem[]>([]);
    const [DepartmentHeader, setDepartmentHeader] = useState<DepartmentItem[]>([]);
    const [DepartmentSub, setDepartmentSub] = useState<DepartmentItem[]>([]);
    const [Employee, setEmployee] = useState<EmployeeWithDepartment[]>([])
    const get_database = async () => {
        const result_department = await get_department();
        setDepartment(result_department);
        const result_head = result_department.filter((item: DepartmentItem) => item.department_code % 10000 === 0);
        setDepartmentHeader(result_head);
        const result_employee = await get_employee();
        setEmployee(result_employee);
    }

    const btn_departmentsub = (department_code: number) => {
        const result_sub = Department.filter((item: DepartmentItem) => item.department_code >= department_code && item.department_code < department_code + 10000);
        setDepartmentSub(result_sub);
    }

    const [DepartmentDetail, setDepartmentDetail] = useState<DepartmentItem>();
    const [EmployeeFilter, setEmployeeFilter] = useState<EmployeeWithDepartment[]>([])
    const btn_detail = (data: DepartmentItem) => {
        setPage('two');
        setDepartmentDetail(data);
        const result_employee = Employee.filter(item => item.department_id === data.department_id);
        setEmployeeFilter(result_employee);
    }

    return (
        <Container fluid className='d-flex flex-column' style={{ height: '100vh' }}>
            <Navbars />
            <div className='page-scale flex-column mb-5 midpoint'>
                {Page === 'one' && (
                    <div style={{ width: 1700 }}>
                        <Row className='mt-4'>
                            <Col md={12}>
                                <button className='buttonnone' style={{ display: 'inline-flex', alignItems: 'center' }} onClick={() => navigate('/home')}><FaChevronLeft style={{ marginRight: 5 }} />Back</button>
                            </Col>
                        </Row>
                        <Row>
                            <Col md={12} className='text-center'>
                                <span style={{ fontSize: 60, fontWeight: 600 }}>Employee Directory</span>
                            </Col>
                        </Row>
                        <Row className='mt-4 midpoint'>
                            <Col md={10} style={{ height: 600, backgroundColor: '#ffca08' }}>
                                <Row>
                                    <Col md={12} className='mt-2'>
                                        <InputGroup style={{ height: 40 }}>
                                            <InputGroup.Text style={{ background: 'white', padding: '0 10px', height: 40, display: 'flex', alignItems: 'center' }}>
                                                <BsSearch size={14} />
                                            </InputGroup.Text>
                                            <Form.Control type='text' placeholder='Search...' style={{ height: 40, paddingTop: 0, paddingBottom: 0, fontSize: 20 }} />
                                        </InputGroup>
                                    </Col>
                                    <Col md={12} className='mt-3'>
                                        <div style={{ height: 520, backgroundColor: '#fff5ce', padding: 40 }}>
                                            <Row>
                                                <span style={{ fontSize: 24, fontWeight: 'bold' }}>All Departments</span>
                                                <Col md='auto'>
                                                    <div className='ms-5 mt-3' style={{ fontSize: 20 }}>
                                                        {DepartmentHeader?.map((item, index) => (
                                                            <div key={index + 1} className='mb-3'><button className='buttonnone' onClick={() => btn_departmentsub(item.department_code)}>+ {item.department_name}</button></div>
                                                        ))}
                                                    </div>
                                                </Col>
                                                <Col md='auto'>
                                                    <div className='ms-5 mt-3' style={{ fontSize: 20 }}>
                                                        {DepartmentSub?.map((item, index) => (
                                                            <div key={index + 1} className='mb-3'><button className='buttonnone' onClick={() => btn_detail(item)}>{item.department_name}</button></div>
                                                        ))}
                                                    </div>
                                                </Col>
                                            </Row>
                                        </div>
                                    </Col>
                                </Row>
                            </Col>
                        </Row>
                    </div>
                )}
                {Page === 'two' && (
                    <div style={{ width: 1700 }}>
                         <Row className='mt-4'>
                            <Col md={12}>
                                <button className='buttonnone' style={{ display: 'inline-flex', alignItems: 'center' }} onClick={() => setPage('one')}><FaChevronLeft style={{ marginRight: 5 }} />Back To Employee Directory</button>
                            </Col>
                        </Row>
                        <Row>
                            <Col md={12} className='mt-4'>
                                <span style={{ fontSize: 36, fontWeight: 600 }}>Department: {DepartmentDetail?.department_name}</span>
                            </Col>
                        </Row>
                        <Row>
                            {EmployeeFilter?.map((item, index) => (
                                <Card key={index + 1} className='mt-4 me-4' style={{ width: 550 }}>
                                    <Card.Body style={{ backgroundColor: '#ffde59'}}>
                                        <Row>
                                            <Col className='col-5'>
                                                <img src='https://placehold.co/170x200' alt='profile_image' />
                                            </Col>
                                            <Col className='col-7'>
                                                <b style={{ fontSize: 22 }}>NOK ID : {item.employee_code}</b>
                                                <div><b>Name : </b>{item.employee_nameen}</div>
                                                <div><b>ชื่อ : </b>{item.employee_nameth}</div>
                                                <div><b>Nickname : </b>-</div>
                                                <div><b>ชื่อเล่น : </b>-</div>
                                                <div><b>Department : </b>{item.employee_position}</div>
                                                <div><b>Position : </b>{item.department_name}</div>
                                            </Col>
                                        </Row>
                                    </Card.Body>
                                    <Card.Footer style={{ backgroundColor: '#ff7a3c' }}>
                                        <b style={{ fontSize: 22 }}><span style={{ backgroundColor: 'white', borderRadius:25, padding: 4, marginRight: 10 }}><MdEmail size={28} /></span>{item.employee_email}</b>
                                    </Card.Footer>
                                </Card>
                            ))}
                        </Row>
                    </div>
                )}
            </div>
            <Footer />
        </Container>
    )
}

export default Welfare;