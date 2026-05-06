import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function Login() {
    const [credentials, setCredentials] = useState({ email: '', password: '' });
    const [role, setRole] = useState('USER');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => {
        setCredentials({ ...credentials, [e.target.name]: e.target.value });
        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        // Admin login - hardcoded (same as before)
        if (role === 'ADMIN') {
            if (credentials.email === 'admin@event.com' && credentials.password === 'admin123') {
                localStorage.setItem('isLoggedIn', 'true');
                localStorage.setItem('userRole', 'ADMIN');
                localStorage.setItem('userEmail', credentials.email);
                alert('✅ Admin login successful!');
                navigate('/dashboard');
                return;
            } else {
                setError('❌ Invalid admin credentials');
                return;
            }
        }
        
        // USER LOGIN - FIXED: Using the /login endpoint that works in Postman
        try {
            // Make sure this URL matches your backend
            const response = await axios.post('http://localhost:8080/api/users/login', {
                email: credentials.email,
                password: credentials.password
            });
            
            // If we reach here, login successful
            const user = response.data;
            
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('userRole', 'USER');
          
            
            alert('✅ Login successful!');
            navigate('/');
            
        } catch (error) {
            console.log('Full error:', error);
            console.log('Error response:', error.response?.data);
            
            // Handle error based on what backend returns
            if (error.response?.data === 'User not found') {
                setError('❌ User not found. Please sign up first.');
            } else if (error.response?.data === 'Invalid password') {
                setError('❌ Incorrect password. Try again.');
            } else if (error.response?.data?.message) {
                setError(error.response.data.message);
            } else {
                setError('❌ Login failed. Check your credentials.');
            }
        }
    };

    return (
        <div className="container mt-5">
            <div className="row">
                <div className="col-md-6 mx-auto">
                    <div className="card">
                        <div className="card-header bg-success text-white">
                            <h3>Login</h3>
                        </div>
                        <div className="card-body">
                            
                            {/* Role Selection */}
                            <div className="btn-group w-100 mb-3">
                                <button 
                                    className={`btn ${role === 'USER' ? 'btn-primary' : 'btn-outline-primary'}`}
                                    onClick={() => setRole('USER')}
                                >
                                    User Login
                                </button>
                                <button 
                                    className={`btn ${role === 'ADMIN' ? 'btn-danger' : 'btn-outline-danger'}`}
                                    onClick={() => setRole('ADMIN')}
                                >
                                    Admin Login
                                </button>
                            </div>

                            {/* Error Message */}
                            {error && (
                                <div className="alert alert-danger">
                                    {error}
                                </div>
                            )}

                            <form onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label>Email</label>
                                    <input 
                                        type="email" 
                                        name="email" 
                                        className="form-control"
                                        value={credentials.email}
                                        onChange={handleChange} 
                                        required 
                                    />
                                </div>
                                <div className="mb-3">
                                    <label>Password</label>
                                    <input 
                                        type="password" 
                                        name="password" 
                                        className="form-control"
                                        value={credentials.password}
                                        onChange={handleChange} 
                                        required 
                                    />
                                </div>
                                <button type="submit" className="btn btn-success w-100">
                                    Login as {role}
                                </button>
                                
                                {role === 'USER' && (
                                    <p className="mt-3 text-center">
                                        New user? <a href="/signup">Create account</a>
                                    </p>
                                )}
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Login;