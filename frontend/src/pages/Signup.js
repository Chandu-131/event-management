import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function Signup() {
    const [user, setUser] = useState({
        firstName: '',
        lastName: '',
        email: '',
        password: '',
        confirmPassword: ''  // NEW - confirm password field
    });
    const [error, setError] = useState('');  // NEW - error message
    const navigate = useNavigate();

    const handleChange = (e) => {
        setUser({ ...user, [e.target.name]: e.target.value });
        // Clear error when user types
        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        // Check if passwords match
        if (user.password !== user.confirmPassword) {
            setError('❌ Passwords do not match!');
            return;
        }

        // Check password length
        if (user.password.length < 6) {
            setError('❌ Password must be at least 6 characters');
            return;
        }

        try {
            // Send to backend
            await axios.post('http://localhost:8080/api/users/register', {
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.email,
                password: user.password,
                role: 'USER'
            });
            
            alert('✅ Registration successful! Please login.');
            navigate('/login');
            
        } catch (error) {
            setError('❌ Registration failed. Email may already exist.');
        }
    };

    return (
        <div className="container mt-5">
            <div className="row">
                <div className="col-md-6 mx-auto">
                    <div className="card">
                        <div className="card-header bg-primary text-white">
                            <h3>User Signup</h3>
                        </div>
                        <div className="card-body">
                            
                            {/* Show error message if any */}
                            {error && (
                                <div className="alert alert-danger">
                                    {error}
                                </div>
                            )}

                            <form onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label>First Name</label>
                                    <input 
                                        type="text" 
                                        name="firstName" 
                                        className="form-control"
                                        value={user.firstName}
                                        onChange={handleChange} 
                                        required 
                                    />
                                </div>

                                <div className="mb-3">
                                    <label>Last Name</label>
                                    <input 
                                        type="text" 
                                        name="lastName" 
                                        className="form-control"
                                        value={user.lastName}
                                        onChange={handleChange} 
                                        required 
                                    />
                                </div>

                                <div className="mb-3">
                                    <label>Email</label>
                                    <input 
                                        type="email" 
                                        name="email" 
                                        className="form-control"
                                        value={user.email}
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
                                        value={user.password}
                                        onChange={handleChange} 
                                        required 
                                        minLength="6"
                                    />
                                    <small className="text-muted">Minimum 6 characters</small>
                                </div>

                                {/* NEW - Confirm Password field */}
                                <div className="mb-3">
                                    <label>Confirm Password</label>
                                    <input 
                                        type="password" 
                                        name="confirmPassword" 
                                        className="form-control"
                                        value={user.confirmPassword}
                                        onChange={handleChange}
                                        required 
                                        style={{
                                            borderColor: user.confirmPassword && 
                                                       user.password !== user.confirmPassword ? 
                                                       'red' : ''
                                        }}
                                    />
                                    {/* Show match indicator */}
                                    {user.confirmPassword && user.password === user.confirmPassword && (
                                        <small className="text-success">✅ Passwords match</small>
                                    )}
                                    {user.confirmPassword && user.password !== user.confirmPassword && (
                                        <small className="text-danger">❌ Passwords do not match</small>
                                    )}
                                </div>

                                <button 
                                    type="submit" 
                                    className="btn btn-primary w-100"
                                >
                                    Sign Up
                                </button>
                                
                                <p className="mt-3 text-center">
                                    Already have account? <a href="/login">Login</a>
                                </p>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Signup;