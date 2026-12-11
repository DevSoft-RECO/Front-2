import axios from 'axios';

// Cliente para la App Madre (sin tokens en localStorage/sessionStorage)
const motherApi = axios.create({
    baseURL: import.meta.env.VITE_MOTHER_API_URL,
    withCredentials: true,
    withXSRFToken: true,
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
    }
});

export default motherApi;
