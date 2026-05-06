import React, { useState, useEffect } from 'react';
import EventList from '../components/EventList';
import axios from 'axios';

function Home() {
    const [events, setEvents] = useState([]);
    const userRole = localStorage.getItem('userRole');

    useEffect(() => {
        fetchEvents();
    }, []);

    const fetchEvents = async () => {
        try {
            const response = await axios.get('http://localhost:8080/api/events/all');
            setEvents(response.data);
        } catch (error) {
            console.error('Error fetching events:', error);
        }
    };

    return (
        <div>
            <h2 className="text-center mb-4">
                {userRole === 'USER' ? 'Welcome! Book Your Tickets' : 'Upcoming Events'}
            </h2>
            <EventList events={events} setEvents={setEvents} />
        </div>
    );
}

export default Home;