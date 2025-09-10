import { FC, useState } from 'react'
import { Calendar, dateFnsLocalizer, Event } from 'react-big-calendar'
import withDragAndDrop, { withDragAndDropProps } from 'react-big-calendar/lib/addons/dragAndDrop'
import { format } from 'date-fns/format'
import { parse } from 'date-fns/parse'
import { startOfWeek } from 'date-fns'
import { getDay } from 'date-fns'
import { de } from 'date-fns/locale/de'
import { addHours } from 'date-fns'
import { startOfHour } from 'date-fns'
import * as dateFns from "date-fns";

import 'react-big-calendar/lib/addons/dragAndDrop/styles.css'
import 'react-big-calendar/lib/css/react-big-calendar.css'
import './Calendarcomponent.css';

const CalendarComponent = (props: any) => {
    const [events, setEvents] = useState<Event[]>([
        {
            title: 'Learn cool stuff',
            start,
            end,
        },
    ]);

    const onEventResize: withDragAndDropProps['onEventResize'] = data => {
        const { start, end } = data

        setEvents(currentEvents => {
            const firstEvent = {
                start: new Date(start),
                end: new Date(end),
            }
            return [...currentEvents, firstEvent]
        })
    }

    const onEventDrop: withDragAndDropProps['onEventDrop'] = data => {
        console.log(data)
    }
    const messages = {
        previous: "Zurück",
        next: "Vor",
        today: "Heute",
        month: "Monat",
        week: "Woche",
        day: "Tag",
    };

    return (
        <DnDCalendar
            defaultView='week'
            views={{ day: true, week: true, month: true }}
            step={120}
            timeslots={1}
            events={events}
            localizer={localizer}
            culture='de'
            onEventDrop={onEventDrop}
            onEventResize={onEventResize}
            resizable
            style={{ height: '90%' }}
            messages={messages}
            selectable
            onSelectSlot={(slotInfo) => {
                console.log("Clicked slot:", slotInfo);
            }}
            // onDrillDown={(date, view) => {
            //     // Prevent default drill down
            //     console.log("User clicked on day:", date, "view:", view);
            // }}
            onSelectEvent={(event) => {
                console.log("Clicked event:", event);
            }}
        />
    );
}

const locales = {
    de
}
const endOfHour = (date: Date): Date => addHours(startOfHour(date), 1)
const now = new Date()
const start = endOfHour(now)
const end = addHours(start, 2)
// The types here are `object`. Strongly consider making them better as removing `locales` caused a fatal error
const localizer = dateFnsLocalizer({
    format,
    parse,
    startOfWeek,
    getDay,
    locales,
})
//@ts-ignore
const DnDCalendar = withDragAndDrop(Calendar)


export default CalendarComponent;