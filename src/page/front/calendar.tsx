import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';

import Container from 'react-bootstrap/Container';

import Navbars from '../component/navbar';
import Footer from '../component/footer';


const CorporateVision = () => {
    const navigate = useNavigate();
    useEffect(() => {
        document.title = 'Nok SnapLearn Calendar';
        setEvents([
        { title: 'ประชุมทีม Marketing', start: '2025-12-17T10:00:00', allDay: false, end: '2025-12-17T11:30:00', backgroundColor: '#3b82f6' },
        { title: 'Workshop React & TypeScript', start: '2025-12-18T14:00:00', end: '2025-12-18T17:00:00', backgroundColor: '#10b981' },
        { title: 'พรีเซนต์โปรเจค Q4', start: '2025-12-19T09:00:00', allDay: false,  end: '2025-12-19T10:30:00', backgroundColor: '#f59e0b' },
        { title: 'งานเลี้ยงสังสรรค์ปีใหม่', start: '2205-12-20:00:00:00', allDay: true, end: '2205-12-20:23:59:59', backgroundColor: '#8b5cf6' },
        { title: 'ทำรายงานประจำเดือน', start: '2025-12-23T13:00:00', allDay: false, end: '2025-12-23T16:00:00', backgroundColor: '#ef4444' },
        { title: 'Training พนักงานใหม่', start: '2025-12-17T14:00:00', allDay: false, end: '2025-12-17T16:00:00', backgroundColor: '#ec4899' },
        { title: 'Review Code', start: '2025-12-18T10:00:00', allDay: false,  end: '2025-12-18T11:00:00', backgroundColor: '#06b6d4' },
        { title: 'ประชุมคณะกรรมการ', start: '2025-12-24T09:00:00', allDay: false, end: '2025-12-24T12:00:00', backgroundColor: '#8b5cf6' }
    ]);
    }, []);

    const [events, setEvents] = useState([
        { title: 'ประชุมทีม Marketing', start: '2025-12-17T10:00:00', allDay: false, end: '2025-12-17T11:30:00', backgroundColor: '#3b82f6' },
        { title: 'Workshop React & TypeScript', start: '2025-12-18T14:00:00', end: '2025-12-18T17:00:00', backgroundColor: '#10b981' },
        { title: 'พรีเซนต์โปรเจค Q4', start: '2025-12-19T09:00:00', allDay: false,  end: '2025-12-19T10:30:00', backgroundColor: '#f59e0b' },
        { title: 'งานเลี้ยงสังสรรค์ปีใหม่', start: '2205-12-20:00:00:00', allDay: true, end: '2205-12-20:23:59:59', backgroundColor: '#8b5cf6' },
        { title: 'ทำรายงานประจำเดือน', start: '2025-12-23T13:00:00', allDay: false, end: '2025-12-23T16:00:00', backgroundColor: '#ef4444' },
        { title: 'Training พนักงานใหม่', start: '2025-12-17T14:00:00', allDay: false, end: '2025-12-17T16:00:00', backgroundColor: '#ec4899' },
        { title: 'Review Code', start: '2025-12-18T10:00:00', allDay: false,  end: '2025-12-18T11:00:00', backgroundColor: '#06b6d4' },
        { title: 'ประชุมคณะกรรมการ', start: '2025-12-24T09:00:00', allDay: false, end: '2025-12-24T12:00:00', backgroundColor: '#8b5cf6' }
    ]);

    return (
        <Container fluid className='d-flex flex-column' style={{ height: '100vh' }}>
            <Navbars />
            <div className='flex-grow-1 midpoint'>
                <div className='p-6 mt-2'>
                    <FullCalendar plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]} eventClick={(info) => navigate('/snaplearn', { state: info.event.id })} initialView='dayGridMonth' headerToolbar={{ left: 'prev next today', center: 'title', right: 'dayGridMonth timeGridWeek timeGridDay' }} dayHeaderFormat={{ weekday: 'long' }} buttonText={{ today: 'Today', month: 'Month', week: 'Week', day: 'Day' }} locale='en' events={events} dayHeaderClassNames={(arg) => arg.date.getDay() === 0 ? ['sunday-red'] : []} dayMaxEvents={false} weekends={true} height='auto' eventTimeFormat={{ hour: '2-digit', minute: '2-digit', meridiem: false, hour12: false }} slotLabelFormat={{ hour: '2-digit', minute: '2-digit', meridiem: false, hour12: false }} eventDisplay='block' displayEventTime={true} displayEventEnd={false}  />
                </div>
            </div>
            <Footer />
        </Container>
    )
}

export default CorporateVision;