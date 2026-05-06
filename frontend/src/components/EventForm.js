import React, { useState } from 'react';

function EventForm({ onAddEvent }) {
    // State to store form data - ఇది user input ని track చేస్తుంది
    const [formData, setFormData] = useState({
        title: '',           // Event title
        description: '',     // Event description
        venue: '',           // Venue name
        venueType: 'INDOOR', // Default venue type
        location: '',        // Location (NEW - required field)
        totalTickets: '',    // Total tickets
        ticketPrice: '',     // Price per ticket
        startDateTime: '',   // Start date (NEW)
        endDateTime: ''      // End date (NEW - was missing!)
    });

    // Handle input changes - user టైప్ చేసినప్పుడు state update అవుతుంది
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,        // Previous values copy చేస్తుంది
            [name]: value   // Changed field only update చేస్తుంది
        }));
    };

    // Handle form submission - Submit button click అయినప్పుడు
    const handleSubmit = (e) => {
        e.preventDefault(); // Page refresh ఆగిపోతుంది
        
        // Validation - అన్ని required fields ఉన్నాయో check చేస్తుంది
        if (!formData.title || !formData.venue || !formData.location || 
            !formData.startDateTime || !formData.endDateTime) {
            alert('Please fill all required fields');
            return;
        }

        // Create event object - Backend కి పంపించడానికి data prepare
        const newEvent = {
            title: formData.title,
            description: formData.description,
            venue: formData.venue,
            venueType: formData.venueType,
            location: formData.location,                 // Location పంపించాలి
            totalTickets: parseInt(formData.totalTickets) || 0,
            availableTickets: parseInt(formData.totalTickets) || 0, // Same as total
            ticketPrice: parseFloat(formData.ticketPrice) || 0,
            startDateTime: formData.startDateTime + ':00',  // Add seconds
            endDateTime: formData.endDateTime + ':00'       // Add seconds (FIXED!)
        };

        console.log('Sending event:', newEvent); // Debug కోసం
        onAddEvent(newEvent); // Parent component (Dashboard) కి పంపించడం
        
        // Reset form - Submit అయిన తర్వాత form ని empty చేయడం
        setFormData({
            title: '', description: '', venue: '', venueType: 'INDOOR',
            location: '', totalTickets: '', ticketPrice: '',
            startDateTime: '', endDateTime: ''
        });
    };

    return (
        <div className="card shadow-sm">
            <div className="card-header bg-success text-white">
                <h4>Create New Event</h4>
            </div>
            <div className="card-body">
                <form onSubmit={handleSubmit}>
                    
                    {/* Title input */}
                    <div className="mb-3">
                        <label className="form-label">Event Title *</label>
                        <input type="text" className="form-control" name="title"
                            value={formData.title} onChange={handleChange} required />
                    </div>

                    {/* Description textarea */}
                    <div className="mb-3">
                        <label className="form-label">Description</label>
                        <textarea className="form-control" name="description" rows="2"
                            value={formData.description} onChange={handleChange} />
                    </div>

                    {/* Venue input */}
                    <div className="mb-3">
                        <label className="form-label">Venue *</label>
                        <input type="text" className="form-control" name="venue"
                            value={formData.venue} onChange={handleChange} required />
                    </div>

                    {/* Venue Type dropdown */}
                    <div className="mb-3">
                        <label className="form-label">Venue Type</label>
                        <select className="form-select" name="venueType"
                            value={formData.venueType} onChange={handleChange}>
                            <option value="INDOOR">Indoor</option>
                            <option value="OUTDOOR">Outdoor</option>
                            <option value="STADIUM">Stadium</option>
                        </select>
                    </div>

                    {/* LOCATION - NEW required field */}
                    <div className="mb-3">
                        <label className="form-label">Location *</label>
                        <input type="text" className="form-control" name="location"
                            value={formData.location} onChange={handleChange}
                            placeholder="e.g., Hyderabad" required />
                    </div>

                    {/* START DATE - NEW required field */}
                    <div className="mb-3">
                        <label className="form-label">Start Date & Time *</label>
                        <input type="datetime-local" className="form-control" name="startDateTime"
                            value={formData.startDateTime} onChange={handleChange} required />
                    </div>

                    {/* END DATE - NEW required field (THIS WAS MISSING!) */}
                    <div className="mb-3">
                        <label className="form-label">End Date & Time *</label>
                        <input type="datetime-local" className="form-control" name="endDateTime"
                            value={formData.endDateTime} onChange={handleChange} required />
                    </div>

                    {/* Price and Tickets in same row */}
                    <div className="row">
                        <div className="col-md-6 mb-3">
                            <label className="form-label">Price (₹) *</label>
                            <input type="number" className="form-control" name="ticketPrice"
                                value={formData.ticketPrice} onChange={handleChange} required />
                        </div>
                        <div className="col-md-6 mb-3">
                            <label className="form-label">Total Tickets *</label>
                            <input type="number" className="form-control" name="totalTickets"
                                value={formData.totalTickets} onChange={handleChange} required />
                        </div>
                    </div>

                    {/* Submit button */}
                    <button type="submit" className="btn btn-success w-100">
                        Create Event
                    </button>
                </form>
            </div>
        </div>
    );
}

export default EventForm;