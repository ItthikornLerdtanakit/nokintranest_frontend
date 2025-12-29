import { useNavigate } from 'react-router-dom';

// นำเข้ามาจาก Bootstrap
import Row from 'react-bootstrap/Row';
import Navbar from 'react-bootstrap/Navbar';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';

import { BsGrid3X3GapFill, BsSearch } from 'react-icons/bs';
import { ImHome } from 'react-icons/im';
import { RiSettings2Fill } from 'react-icons/ri';
import { IoPersonCircleOutline } from 'react-icons/io5';

const Navbars = () => {
    const navigate = useNavigate();

    return (
        <nav>
            <Row>
                <Navbar className='navbars2' style={{ paddingLeft: 20, backgroundColor: '#ffcb0b' }}>
                    <Row className='w-100'>
                        <Col className='col-6' style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                            <BsGrid3X3GapFill size={26} />
                            <button className='buttonnone' onClick={() => navigate('/home')}><ImHome size={26} /></button>
                        </Col>
                        <Col className='col-6' style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '10px' }}>
                            <InputGroup style={{ width: 280, height: 28 }}>
                                <InputGroup.Text style={{ background: 'white', borderRadius: '25px 0 0 25px', padding: '0 10px', height: 28, display: 'flex', alignItems: 'center' }}>
                                    <BsSearch size={14} /> 
                                </InputGroup.Text>
                                <Form.Control type='text' placeholder='Search...' style={{ height: 28, borderRadius: '0 25px 25px 0', paddingTop: 0, paddingBottom: 0, fontSize: 13  }} />
                            </InputGroup>
                            <IoPersonCircleOutline size={30} />
                            <RiSettings2Fill size={26} />
                        </Col>

                    </Row>
                </Navbar>
            </Row>
        </nav>
    )
}

export default Navbars;