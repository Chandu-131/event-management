import React, { useState } from 'react';
import BookingModal from './BookingModal';
import axios from 'axios';

function EventList({ events, setEvents }) {
    
    const [showBooking, setShowBooking] = useState(null);
    const userRole = localStorage.getItem('userRole');
    const userEmail = localStorage.getItem('userEmail');

  const handleConfirmBooking = async (eventId, tickets) => {
    const event = events.find(e => e.id === eventId);
    const userEmail = localStorage.getItem('userEmail');
    const userName = localStorage.getItem('userName') || 'Customer';
    
    try {
        // Update tickets in database
        const updatedEvent = {
            ...event,
            availableTickets: event.availableTickets - tickets
        };
        
        await axios.put(`http://localhost:8080/api/events/update/${eventId}`, updatedEvent);
        
        // Call booking API
        await axios.get(`http://localhost:8080/api/events/${eventId}/book`, {
            params: { tickets: tickets }
        });
        
        // Update local state
        const updatedEvents = events.map(e => 
            e.id === eventId ? {...e, availableTickets: e.availableTickets - tickets} : e
        );
        setEvents(updatedEvents);
        
        // ✅ SHOW EMAIL IN CONFIRMATION
        alert(`✅ Booking Confirmed!\n\n` +
              `Event: ${event.title}\n` +
              `Tickets: ${tickets}\n` +
              `Total: ₹${event.ticketPrice * tickets}\n\n` +
              `📧 Confirmation email sent to:\n` +
              `${userEmail}\n\n` +
              `Thank you ${userName}!`);
        
        setShowBooking(null);
        
    } catch (error) {
        console.error('Booking error:', error);
        alert('Booking failed');
    }
};

    const handleBookClick = (event) => {
        const isLoggedIn = localStorage.getItem('isLoggedIn');
        if (!isLoggedIn) {
            alert('Please login to book tickets');
            return;
        }
        setShowBooking(event);
    };

    return (
        <div className="row">
            {events.map((event, index) => (
                <div key={index} className="col-md-4 mb-4">
                    <div className="card h-100">
                        <div className="card-header bg-primary text-white">
                            <h5>{event.title}</h5>
                        </div>
                        <div className="card-body">
                            <p className="card-text">
                                {event.description?.substring(0, 100)}...
                            </p>
                            <ul className="list-group list-group-flush">
                                <li className="list-group-item">
                                    <strong>Venue:</strong> {event.venue}
                                </li>
                                <li className="list-group-item">
                                    <strong>Price:</strong> ₹{event.ticketPrice}
                                </li>
                                <li className="list-group-item">
                                    <strong>Available:</strong> 
                                    <span className={event.availableTickets > 0 ? 'text-success' : 'text-danger'}>
                                        {' '}{event.availableTickets} tickets
                                    </span>
                                </li>
                            </ul>
                            
                            {userRole === 'USER' && event.availableTickets > 0 && (
                                <button 
                                    onClick={() => handleBookClick(event)}
                                    className="btn btn-success mt-3 w-100"
                                >
                                    Book Now
                                </button>
                            )}
                            
                            {userRole === 'USER' && event.availableTickets === 0 && (
                                <button className="btn btn-secondary mt-3 w-100" disabled>
                                    Sold Out
                                </button>
                            )}
                            
                            {!userRole && (
                                <button 
                                    onClick={() => window.location.href = '/login'}
                                    className="btn btn-warning mt-3 w-100"
                                >
                                    Login to Book
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            ))}
            
            {events.length === 0 && (
                <div className="col-12 text-center">
                    <p className="alert alert-info">No events available.</p>
                </div>
            )}

            {/* Booking Modal - Using the new function */}
            {showBooking && (
                <BookingModal 
                    event={showBooking}
                    onClose={() => setShowBooking(null)}
                    onBook={handleConfirmBooking}  // ← UPDATED
                />
            )}
        </div>
    );
}

export default EventList;