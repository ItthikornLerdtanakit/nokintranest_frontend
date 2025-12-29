import { useRef, useEffect } from 'react';
import { BsPeople, BsBoxArrowRight } from 'react-icons/bs';

import Button from 'react-bootstrap/Button';

import { logout } from './connectdatabase';
import { alertlogout } from './sweetalerttwo';

import logo from '../../assets/image/logofull.png';

interface NUmberItem {
    page: number;
}

const Sidebar = (item: NUmberItem) => {
    const { page } = item;
    const sidebarRef = useRef<HTMLDivElement>(null);
    const toggleRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        const sidebar = sidebarRef.current;
        const toggle = toggleRef.current;

        // ปุ่ม toggle แสดง/ซ่อน sidebar
        const handleToggle = () => {
            sidebar?.classList.toggle('show');
        };

        // ปิด sidebar เมื่อกดข้างนอก (เฉพาะมือถือ)
        const handleClick = (e: MouseEvent) => {
            const target = e.target as Node; 
            if (window.innerWidth < 992 && sidebar?.classList.contains('show') && !sidebar.contains(target) && !toggle?.contains(target)) {
                sidebar.classList.remove('show');
            }
        };

        if (toggle) toggle.addEventListener('click', handleToggle);
        document.addEventListener('click', handleClick);

        // Cleanup
        return () => {
            if (toggle) toggle.removeEventListener('click', handleToggle);
            document.removeEventListener('click', handleClick);
        };
    }, []);

    const nav_active = (pagenow: number, pagenum: number) => {
        return pagenow === pagenum ? ' active' : '';
    }
    
    return (
        <>
            <nav className='navbar d-lg-none'>
                <div className='container-fluid'>
                    <button className='navbar-toggler' type='button' id='sidebarToggle' ref={toggleRef}>
                        <span className='navbar-toggler-icon'></span>
                    </button>
                    <span className='navbar-brand'><img className='logonokair' src={logo} alt='logo navbar' /></span>
                </div>
            </nav>
            <nav className='sidebar d-lg-block' id='sidebarMenu' ref={sidebarRef}>
                <div className='p-3'>
                    <a href='/' className='navbar-brand mb-4 d-flex justify-content-center'><img className='logonokair' src={logo} alt='logo navbar' /></a>
                    <ul className='nav flex-column mb-auto'>
                        <li className='section-title' style={{ color: 'black' }}>Settings Home Page</li>
                        <li><a className={'nav-link' + nav_active(page, 1)} href='/settings_banner'><span className='me-2'><BsPeople /></span>Settings Banner</a></li>
                        <li><a className={'nav-link' + nav_active(page, 2)} href='/settings_menu'><span className='me-2'><BsPeople /></span>Settings Menu</a></li>
                        <li><a className={'nav-link' + nav_active(page, 3)} href='/settings_tc_menu'><span className='me-2'><BsPeople /></span>Settings Training Courses Menu</a></li>
                        <li><a className={'nav-link' + nav_active(page, 4)} href='/settings_corporate_menu'><span className='me-2'><BsPeople /></span>Settings Corporate Menu</a></li>
                    
                    </ul>
                    <hr className='bg-light' />
                    <Button variant='dark' className='w-100 d-flex align-items-center justify-content-center mb-3' onClick={() => { alertlogout(logout); }}><BsBoxArrowRight className='me-2' />Logout</Button>
                    <div className='d-flex align-items-center'>
                        <img src='https://randomuser.me/api/portraits/men/75.jpg' alt='admin' width='36' height='36' className='rounded-circle me-2' />
                        <div>
                            <div>Itthikorn Lerdtanakit</div>
                            <small>Web Developer</small>
                        </div>
                    </div>
                </div>
            </nav>
        </>
    )
}

export default Sidebar;