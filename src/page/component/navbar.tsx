import { useState } from 'react';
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

const Navbars = () => {
    const navigate = useNavigate();
    const [Search, setSearch] = useState('');
    const [ShowDropdown, setShowDropdown] = useState(false);
    const MenuList = [
        { value: '/corporate_vision', label: 'Corporate Vision' },
        { value: '/newsupdate', label: 'News' },
        { value: '/spotlight', label: 'Nok Spotlight' },
        { value: '/walfare', label: 'Employee Walfare' },
        { value: '/calendar', label: 'Calendar' },
        { value: '/snaplearn', label: 'Training Courses' },
        { value: '/document', label: 'Nok Document' },
        { value: '/announcement', label: 'Nok Announcement' },
        { value: '/directory', label: 'Employee Directory' }
    ];
    const filtered = MenuList.filter(item => item.label.toLowerCase().includes(Search.toLowerCase()));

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
                        <Col className='col-xxl-9 col-auto gapnavbar' style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <button className='buttonnone' style={{ fontWeight: 'bold' }} onClick={() => navigate('/document')}>Nok Document</button>
                            <button className='buttonnone' style={{ fontWeight: 'bold' }} onClick={() => navigate('/announcement')}>Nok Annoucement</button>
                            <button className='buttonnone' style={{ fontWeight: 'bold' }}>Links</button>
                            <button className='buttonnone' style={{ fontWeight: 'bold' }}>Nok Safety and Security</button>
                            <button className='buttonnone' style={{ fontWeight: 'bold' }} onClick={() => navigate('/snaplearn')}>Nok Learning and Development</button>
                            <button className='buttonnone' style={{ fontWeight: 'bold' }} onClick={() => navigate('/directory')}>Employee Directory</button>
                        </Col>
                        <Col className='col-xxl-2 col-xs-auto position-relative' style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 10 }}>
                            <InputGroup style={{ width: 200, height: 28 }}>
                                <InputGroup.Text style={{ background: 'white', borderRadius: '25px 0 0 25px', padding: '0 10px', height: 28, display: 'flex', alignItems: 'center' }}>
                                    <BsSearch size={14} />
                                </InputGroup.Text>
                                <Form.Control type='text' placeholder='Search...' value={Search} onChange={(e) => { setSearch(e.target.value); setShowDropdown(true); }} onBlur={() => setTimeout(() => setShowDropdown(false), 150)} style={{ height: 28, borderRadius: '0 25px 25px 0', paddingTop: 0, paddingBottom: 0, fontSize: 13 }} />
                            </InputGroup>
                            {ShowDropdown && Search && filtered.length > 0 && (
                                <div className='position-absolute bg-white shadow' style={{ top: 35, width: 200, borderRadius: 10, zIndex: 999 }}>
                                    {filtered.slice(0, 6).map((item, index) => (
                                        <button key={index + 1} className='buttonnone px-3 py-2 dropdown-item' style={{ cursor: 'pointer' }} onMouseDown={() => { setSearch(item.label); setShowDropdown(false); navigate(item.value); }}>
                                            {item.label}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </Col>
                    </Row>
                </Navbar>
            </Row>
        </nav>
    )
}

export default Navbars;