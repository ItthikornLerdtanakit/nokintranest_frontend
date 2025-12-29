import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Container from 'react-bootstrap/Container';

import { FaLine, FaYoutube, FaFacebook, FaInstagram } from 'react-icons/fa';
import { FaSquareXTwitter } from 'react-icons/fa6';

const Footer = () => {
    return (
        <footer>
            <Row style={{ height: 500, backgroundColor: '#ffca08' }}>
                <Container style={{ marginTop: 60 }}>
                    <Row className='d-flex justify-content-center'>
                        <Col md={3}>
                            <h2 style={{ fontWeight: 600 }}>Nok Intranest</h2>
                            <p className='mt-3' style={{ fontSize: 24 }}>Home</p>
                            <p style={{ fontSize: 20 }}>Document</p>
                            <p style={{ fontSize: 20 }}>Announcement</p>
                            <p style={{ fontSize: 20 }}>Links</p>
                            <p style={{ fontSize: 20 }}>Learning and Development</p>
                            <p style={{ fontSize: 20 }}>Employee Directory</p>
                        </Col>
                        <Col md={2}>
                            <h2 style={{ fontWeight: 600 }}>Document</h2>
                            <p className='mt-3' style={{ fontSize: 20 }}>Form</p>
                            <p style={{ fontSize: 20 }}>Manual</p>
                            <p style={{ fontSize: 20 }}>Guide</p>
                        </Col>
                        <Col md={2}>
                            <h2 style={{ fontWeight: 600 }}>Link</h2>
                            <p className='mt-3' style={{ fontSize: 20 }}>Nok Air</p>
                            <p style={{ fontSize: 20 }}>Nok Fan Club</p>
                            <p style={{ fontSize: 20 }}>Nok Smaile Shop</p>
                            <p style={{ fontSize: 20 }}>IT User Request</p>
                            <p style={{ fontSize: 20 }}>iDocs</p>
                            <p style={{ fontSize: 20 }}>ESS</p>
                        </Col>
                        <Col md={3}>
                            <h2 className='mb-3' style={{ fontWeight: 600 }}>Follow Us</h2>
                            <button className='me-2' style={{ background: 'transparent', border: 'none', padding: 0 }} onClick={() => globalThis.location.href = 'https://line.me/R/ti/p/@nokair?from=page&openQrModal=true&searchId=nokair'}><FaLine size={40} /></button>
                            <button className='me-2' style={{ background: 'transparent', border: 'none', padding: 0 }} onClick={() => globalThis.location.href = 'https://www.youtube.com/user/NokairlinesTV/featured'}><FaYoutube size={40} /></button>
                            <button className='me-2' style={{ background: 'transparent', border: 'none', padding: 0 }} onClick={() => globalThis.location.href = 'https://web.facebook.com/nokairlines?_rdc=1&_rdr'}><FaFacebook size={40} /></button>
                            <button className='me-2' style={{ background: 'transparent', border: 'none', padding: 0 }} onClick={() => globalThis.location.href = 'https://www.instagram.com/nokairlines/?hl=en'}><FaInstagram size={40} /></button>
                            <button style={{ background: 'transparent', border: 'none', padding: 0 }} onClick={() => globalThis.location.href = ''}><FaSquareXTwitter size={40} /></button>
                        </Col>
                    </Row>
                    <Row className='midpoint mt-5' style={{ height: '50px', borderTop: '2px solid black' }}>
                        <Col md={12} style={{ textAlign: 'center' }}>
                            <p style={{ margin: 0 }}>Terms and Conditions | Terms of Use | Privacy Policy ©2025 Nok Airlines Public Company Limited. All rights reserved.</p>
                        </Col>
                    </Row>
                </Container>
            </Row>
        </footer>
    )
}

export default Footer;