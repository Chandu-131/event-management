import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import EventForm from '../components/EventForm';
import { eventAPI } from '../services/api';  // Import API

function Dashboard() {
    const [events, setEvents] = useState([]);
    const [activeTab, setActiveTab] = useState('events');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    // Check login and fetch events
    useEffect(() => {
        const isLoggedIn = localStorage.getItem('isLoggedIn');
        const userRole = localStorage.getItem('userRole');
        
        if (!isLoggedIn || userRole !== 'ADMIN') {
            navigate('/login');
        } else {
            fetchEvents(); // Get events from backend
        }
    }, [navigate]);

    // FETCH events from backend
    const fetchEvents = async () => {
        setLoading(true);
        try {
            const response = await eventAPI.getAllEvents();
            console.log('Events from backend:', response.data);
            setEvents(response.data);
        } catch (error) {
            console.error('Failed to fetch events:', error);
            alert('Cannot connect to backend. Make sure server is running.');
        } finally {
            setLoading(false);
        }
    };

    // ADD event to backend
    const addEvent = async (newEvent) => {
        try {
            const response = await eventAPI.createEvent(newEvent);
            console.log('Event created:', response.data);
            fetchEvents(); // Refresh list
            setActiveTab('events');
            alert('Event created successfully!');
        } catch (error) {
            console.error('Failed to create event:', error);
            alert('Failed to create event. Check backend connection.');
        }
    };

    // DELETE event from backend
    const deleteEvent = async (id) => {
        if (!window.confirm('Are you sure?')) return;
        
        try {
            await eventAPI.deleteEvent(id);
            console.log('Event deleted:', id);
            fetchEvents(); // Refresh list
            alert('Event deleted successfully!');
        } catch (error) {
            console.error('Failed to delete event:', error);
            alert('Failed to delete event.');
        }
    };

    const logout = () => {
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('userRole');
        navigate('/login');
    };

    return (
        <div className="dashboard">
            {/* Header with connection indicator */}
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2>Admin Dashboard</h2>
                <div>
                    <span style={{
                        display: 'inline-block',
                        width: '12px',
                        height: '12px',
                        borderRadius: '50%',
                        backgroundColor: loading ? 'orange' : 'green',
                        marginRight: '10px'
                    }}></span>
                    <button onClick={logout} className="btn btn-danger">Logout</button>
                </div>
            </div>

            {/* Loading indicator */}
            {loading && <p className="text-center">Loading...</p>}

            {/* Tabs */}
            <ul className="nav nav-tabs mb-4">
                <li className="nav-item">
                    <button className={`nav-link ${activeTab === 'events' ? 'active' : ''}`}
                        onClick={() => setActiveTab('events')}>
                        Manage Events ({events.length})
                    </button>
                </li>
                <li className="nav-item">
                    <button className={`nav-link ${activeTab === 'create' ? 'active' : ''}`}
                        onClick={() => setActiveTab('create')}>
                        Create Event
                    </button>
                </li>
            </ul>

            {/* Tab content */}
            <div className="tab-content">
                {activeTab === 'create' && (
                    <div className="row">
                        <div className="col-md-8 mx-auto">
                            <EventForm onAddEvent={addEvent} />
                        </div>
                    </div>
                )}

                {activeTab === 'events' && (
                    <div className="row">
                        {events.length === 0 ? (
                            <div className="col-12 text-center">
                                <p className="alert alert-info">No events in database.</p>
                            </div>
                        ) : (
                            events.map(event => (
                                <div key={event.id} className="col-md-4 mb-3">
                                    <div className="card">
                                        <div className="card-body">
                                            <h5>{event.title}</h5>
                                            <p><small>ID: {event.id}</small></p>
                                            <p>Venue: {event.venue}</p>
                                            <p>Price: ₹{event.ticketPrice}</p>
                                            <p>Tickets: {event.availableTickets}/{event.totalTickets}</p>
                                            <button onClick={() => deleteEvent(event.id)} 
                                                className="btn btn-danger btn-sm w-100">
                                                Delete
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}

export default Dashboard;