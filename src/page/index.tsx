import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import Navbars from './component/navbarwelcome';

import ImageBackground from '../assets/image/landing.png';

const Index = () => {
    const navigate = useNavigate();

    useEffect(() => {
        document.title = 'Nok Intranest';
    }, []);

    return (
        <div className='d-flex flex-column' style={{ height: '100vh', overflow: 'hidden' }}>
            <Navbars />
            <div className='hero'>
                <img src={ImageBackground} className='hero-img' alt='Welcome' />
                <button className='welcome-btn' onClick={() => navigate('/home')}>Welcome aboard</button>
            </div>
        </div>
    )
}

export default Index;