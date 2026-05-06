import React, { useState } from 'react';

function BookingModal({ event, onClose, onBook }) {
    // How many tickets user wants
    const [tickets, setTickets] = useState(1);

    // When user clicks Pay button
    const handleBooking = () => {
        // Check if enough tickets available
        if (tickets > event.availableTickets) {
            alert('Not enough tickets!');
            return;
        }
        // Book the tickets
        onBook(event.id, tickets);
    };

    return (
        // Background overlay
        <div style={{
            position: 'fixed',
            top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
        }}>
            {/* Modal box */}
            <div style={{
                backgroundColor: 'white',
                padding: '20px',
                borderRadius: '10px',
                width: '400px',
                maxWidth: '90%'
            }}>
                
                {/* Header */}
                <h3 style={{marginTop: 0}}>Book Tickets</h3>
                <p><strong>Event:</strong> {event.title}</p>
                <p><strong>Price:</strong> ₹{event.ticketPrice}</p>
                
                {/* Ticket input */}
                <div style={{margin: '15px 0'}}>
                    <label><strong>Tickets:</strong></label>
                    <input
                        type="number"
                        value={tickets}
                        onChange={(e) => setTickets(Number(e.target.value))}
                        min="1"
                        max={event.availableTickets}
                        style={{
                            width: '100%',
                            padding: '8px',
                            marginTop: '5px',
                            border: '1px solid #ddd',
                            borderRadius: '5px'
                        }}
                    />
                    <p style={{color: 'green'}}>
                        Available: {event.availableTickets}
                    </p>
                </div>
                
                {/* Total price */}
                <p><strong>Total:</strong> ₹{event.ticketPrice * tickets}</p>
                
                {/* Buttons */}
                <div style={{display: 'flex', gap: '10px', marginTop: '20px'}}>
                    <button
                        onClick={onClose}
                        style={{
                            flex: 1,
                            padding: '10px',
                            backgroundColor: '#6c757d',
                            color: 'white',
                            border: 'none',
                            borderRadius: '5px',
                            cursor: 'pointer'
                        }}
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleBooking}
                        style={{
                            flex: 1,
                            padding: '10px',
                            backgroundColor: '#28a745',
                            color: 'white',
                            border: 'none',
                            borderRadius: '5px',
                            cursor: 'pointer'
                        }}
                    >
                        Pay at Counter
                    </button>
                </div>
            </div>
        </div>
    );
}

export default BookingModal;