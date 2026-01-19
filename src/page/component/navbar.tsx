import { useNavigate } from 'react-router-dom';

// นำเข้ามาจาก Bootstrap
import Row from 'react-bootstrap/Row';
import Navbar from 'react-bootstrap/Navbar';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';

import logo from '../../assets/image/logo.png';

import { BsGrid3X3GapFill, BsSearch } from 'react-icons/bs';
import { ImHome } from 'react-icons/im';
import { RiSettings2Fill } from 'react-icons/ri';
import { IoPersonCircleOutline } from 'react-icons/io5';

const Navbars = () => {
    const navigate = useNavigate();

    return (
        <nav>
            <Row>
                <Navbar className='navbars1' style={{ paddingLeft: 100 }}>
                    <img className='logonokair' src={logo} alt='logo navbar' />
                    <div style={{ display: 'block', marginLeft: 10 }}>
                        <span style={{ fontWeight: 'bold' }}> Nok Airlines Public Company Limited</span><br />
                        <span style={{ fontWeight: 'bold' }}>บริษัทสายการบินนกแอร์ จำกัด (มหาชน)</span>
                    </div>
                </Navbar>
                <Navbar className='navbars2' style={{ paddingLeft: 20 }}>
                    <Row className='w-100'>
                        <Col className='col-1' style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
                            <BsGrid3X3GapFill size={26} />
                            <button className='buttonnone' onClick={() => navigate('/home')}><ImHome size={26} /></button>
                        </Col>
                        <Col className='col-xxl-9 col-auto gapnavbar' style={{ display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                            <button className='buttonnone' style={{ fontWeight: 'bold' }} onClick={() => navigate('/document')}>Nok Document</button>
                            <button className='buttonnone' style={{ fontWeight: 'bold' }} onClick={() => navigate('/announcement')}>Nok Annoucement</button>
                            <button className='buttonnone' style={{ fontWeight: 'bold' }}>Links</button>
                            <button className='buttonnone' style={{ fontWeight: 'bold' }}>NoL Safety and Security</button>
                            <button className='buttonnone' style={{ fontWeight: 'bold' }}>Nok Learning and Development</button>
                            <button className='buttonnone' style={{ fontWeight: 'bold' }} onClick={() => navigate('/directory')}>Employee Directory</button>
                        </Col>
                        <Col className='col-xxl-2 col-xs-auto' style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 10 }}>
                            <InputGroup style={{ width: 200, height: 28 }}>
                                <InputGroup.Text style={{ background: 'white', borderRadius: '25px 0 0 25px', padding: '0 10px', height: 28, display: 'flex', alignItems: 'center' }}>
                                    <BsSearch size={14} /> 
                                </InputGroup.Text>
                                <Form.Control type='text' placeholder='Search...' style={{ height: 28, borderRadius: '0 25px 25px 0', paddingTop: 0, paddingBottom: 0, fontSize: 13 }} />
                            </InputGroup>
                            <IoPersonCircleOutline size={30} />
                            <button className='buttonnone' style={{ fontWeight: 'bold' }} onClick={() => navigate('/settings_banner')}><RiSettings2Fill size={26} /></button>
                        </Col>

                    </Row>
                </Navbar>
            </Row>
        </nav>
    )
}

export default Navbars;