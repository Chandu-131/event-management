import axios from 'axios';

// MUST match browser URL that worked
const API = axios.create({
    baseURL: 'http://localhost:8080/api',  // Same URL you just used in browser
    headers: {
        'Content-Type': 'application/json',
    },
});

export const eventAPI = {
    getAllEvents: () => API.get('/events/all'),
    createEvent: (eventData) => API.post('/events/add', eventData),
    deleteEvent: (id) => API.delete(`/events/delete/${id}`),
};

export default API;