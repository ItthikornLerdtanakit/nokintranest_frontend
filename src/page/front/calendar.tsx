import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';

import Container from 'react-bootstrap/Container';

import type { CalendarItem, SnapLearnItem } from '../component/interfaces';

import Navbars from '../component/navbar';
import Footer from '../component/footer';
import { get_snaplearn } from '../component/connectdatabase';

const CorporateVision = () => {
    const navigate = useNavigate();

    const [Events, setEvents] = useState<CalendarItem[]>([]);
    useEffect(() => {
        document.title = 'Nok SnapLearn Calendar';
        get_database();
    }, []);

    const get_database = async () => {
        const result = await get_snaplearn();
        const result_new = result.map((item: SnapLearnItem) => ({
            title: item.snaplearn_title,
            start: item.snaplearn_datestart,
            allDay: Boolean(item.snaplearn_allday),
            end: item.snaplearn_dateend,
            backgroundColor: item.snaplearn_color
        }));
        setEvents(result_new);
    }

    return (
        <Container fluid className='d-flex flex-column' style={{ height: '100vh' }}>
            <Navbars />
            <div className='flex-grow-1 midpoint'>
                <div className='p-6 mt-2'>
                    <FullCalendar plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]} eventClick={(info) => navigate('/snaplearn', { state: info.event.startStr })} initialView='dayGridMonth' headerToolbar={{ left: 'prev next today', center: 'title', right: 'dayGridMonth timeGridWeek timeGridDay' }} dayHeaderFormat={{ weekday: 'long' }} buttonText={{ today: 'Today', month: 'Month', week: 'Week', day: 'Day' }} locale='en' events={Events} dayHeaderClassNames={(arg) => arg.date.getDay() === 0 ? ['sunday-red'] : []} dayMaxEvents={false} weekends={true} height='auto' eventTimeFormat={{ hour: '2-digit', minute: '2-digit', meridiem: false, hour12: false }} slotLabelFormat={{ hour: '2-digit', minute: '2-digit', meridiem: false, hour12: false }} eventDisplay='block' displayEventTime={true} displayEventEnd={false}  />
                </div>
            </div>
            <Footer />
        </Container>
    )
}

export default CorporateVision;