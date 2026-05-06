import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import Signup from './pages/Signup';
// Import components
import Navbar from './components/Navbar';
import EventList from './components/EventList';


import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';


import Home from './pages/Home';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';  

function App() {
    const [events, setEvents] = useState([]);

    useEffect(() => {
        const initialEvents = [
            {
                id: 1,
                title: 'AI Workshop',
                description: 'Learn Artificial Intelligence basics',
                venue: 'Tech Park',
                ticketPrice: 500,
                availableTickets: 50
            },
            {
                id: 2,
                title: 'Java Conference',
                description: 'Advanced Java programming techniques',
                venue: 'Convention Center',
                ticketPrice: 800,
                availableTickets: 100
            }
        ];
        setEvents(initialEvents);
    }, []);

    return (
        <Router>
        <div className="App">
            <Navbar />
            <div className="container mt-4">
                <Routes>
                    <Route path="/" element={<Home events={events} />} />
                    <Route path="/signup" element={<Signup />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="*" element={<h2>Page Not Found</h2>} />
                </Routes>
            </div>
        </div>
    </Router>
              
    );
}


export default App;

