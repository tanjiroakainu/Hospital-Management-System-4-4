import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Patient } from '../../types';
import { saveUser } from '../../utils/storage';

const saveUserPassword = (email: string, password: string): void => {
  const passwords = JSON.parse(localStorage.getItem('userPasswords') || '{}');
  passwords[email] = password;
  localStorage.setItem('userPasswords', JSON.stringify(passwords));
};

const PatientRegistration: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    dateOfBirth: '',
    phoneNumber: '',
    address: '',
    medicalHistory: '',
  });

  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [autoLogin, setAutoLogin] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess(false);

    // Validate email uniqueness
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    if (users.some((u: Patient) => u.email === formData.email)) {
      setError('Email already registered');
      return;
    }

    // Create patient
    const patient: Patient = {
      id: Date.now().toString(),
      name: formData.name,
      email: formData.email,
      role: 'patient',
      dateOfBirth: formData.dateOfBirth,
      phoneNumber: formData.phoneNumber,
      address: formData.address,
      medicalHistory: formData.medicalHistory || undefined,
      createdAt: new Date().toISOString(),
    };

    saveUser(patient);
    // Save password
    if (formData.password) {
      saveUserPassword(formData.email, formData.password);
    }
    
    // Auto-login after registration
    const loginSuccess = login(formData.email, formData.password);
    if (loginSuccess) {
      setSuccess(true);
      setAutoLogin(true);
      // Redirect to dashboard after 1.5 seconds
      setTimeout(() => {
        navigate('/dashboard');
      }, 1500);
    } else {
      setSuccess(true);
      setAutoLogin(false);
    }
    
    setFormData({
      name: '',
      email: '',
      password: '',
      dateOfBirth: '',
      phoneNumber: '',
      address: '',
      medicalHistory: '',
    });
  };

  return (
    <div className="max-w-7xl w-full mx-auto my-4 sm:my-6 md:my-8 p-4 sm:p-6 md:p-8 glass-diamond rounded-xl sm:rounded-2xl shadow-xl border border-red-500/20 animate-fadeIn">
      <div className="text-center mb-6 sm:mb-8">
        <div className="inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 bg-diamond-red rounded-lg rotate-45 shadow-lg shadow-red-500/50 mb-3 sm:mb-4 animate-diamond-shimmer border-2 border-red-400">
          <svg className="w-6 h-6 sm:w-8 sm:h-8 text-white rotate-[-45deg]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
          </svg>
        </div>
        <h2 className="text-white mb-1 sm:mb-2 text-2xl sm:text-3xl font-bold text-diamond-red animate-red-glow">Patient Registration</h2>
        <p className="text-white text-xs sm:text-sm px-2">
          Register as a new patient to book appointments with our healthcare providers.
        </p>
      </div>
      
      {success && (
        <div className={`p-4 border-l-4 rounded-lg mb-6 animate-fadeIn flex items-center ${
          autoLogin 
            ? 'bg-black/30 backdrop-blur-sm border-green-500 text-green-800' 
            : 'bg-black/30 backdrop-blur-sm border-blue-500 text-blue-800'
        }`}>
          <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
          <div className="flex-1">
            {autoLogin ? (
              <div>
                <p className="font-semibold">Registration successful! Logging you in...</p>
                <p className="text-sm mt-1">Redirecting to your dashboard...</p>
              </div>
            ) : (
              <div>
                <p className="font-semibold">Registration successful!</p>
                <p className="text-sm mt-1">You can now login with your credentials.</p>
              </div>
            )}
          </div>
        </div>
      )}
      {error && (
        <div className="p-4 bg-red-50 border-l-4 border-red-500 text-red-800 rounded-lg mb-6 animate-shake flex items-center">
          <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
          </svg>
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          <div>
            <label htmlFor="name" className="block mb-1.5 sm:mb-2 text-xs sm:text-sm font-semibold text-white">Full Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full p-2.5 sm:p-3 text-sm sm:text-base bg-black/30 backdrop-blur-sm border-2 border-red-500/30 rounded-lg text-white placeholder-red-300/50 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/50 focus:shadow-lg focus:shadow-red-500/30 transition-all"
              placeholder="Enter your full name"
              required
            />
          </div>

          <div>
            <label htmlFor="email" className="block mb-1.5 sm:mb-2 text-xs sm:text-sm font-semibold text-white">Email *</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full p-2.5 sm:p-3 text-sm sm:text-base bg-black/30 backdrop-blur-sm border-2 border-red-500/30 rounded-lg text-white placeholder-red-300/50 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/50 focus:shadow-lg focus:shadow-red-500/30 transition-all"
              placeholder="Enter your email"
              required
            />
          </div>

          <div>
            <label htmlFor="password" className="block mb-1.5 sm:mb-2 text-xs sm:text-sm font-semibold text-white">Password *</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="w-full p-2.5 sm:p-3 text-sm sm:text-base bg-black/30 backdrop-blur-sm border-2 border-red-500/30 rounded-lg text-white placeholder-red-300/50 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/50 focus:shadow-lg focus:shadow-red-500/30 transition-all"
              placeholder="Minimum 6 characters"
              required
              minLength={6}
            />
          </div>

          <div>
            <label htmlFor="dateOfBirth" className="block mb-1.5 sm:mb-2 text-xs sm:text-sm font-semibold text-white">Date of Birth *</label>
            <input
              type="date"
              id="dateOfBirth"
              name="dateOfBirth"
              value={formData.dateOfBirth}
              onChange={handleChange}
              className="w-full p-2.5 sm:p-3 text-sm sm:text-base bg-black/30 backdrop-blur-sm border-2 border-red-500/30 rounded-lg text-white placeholder-red-300/50 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/50 focus:shadow-lg focus:shadow-red-500/30 transition-all"
              required
            />
          </div>

          <div>
            <label htmlFor="phoneNumber" className="block mb-1.5 sm:mb-2 text-xs sm:text-sm font-semibold text-white">Phone Number *</label>
            <input
              type="tel"
              id="phoneNumber"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleChange}
              className="w-full p-2.5 sm:p-3 text-sm sm:text-base bg-black/30 backdrop-blur-sm border-2 border-red-500/30 rounded-lg text-white placeholder-red-300/50 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/50 focus:shadow-lg focus:shadow-red-500/30 transition-all"
              placeholder="Enter your phone number"
              required
            />
          </div>

          <div>
            <label htmlFor="address" className="block mb-1.5 sm:mb-2 text-xs sm:text-sm font-semibold text-white">Address *</label>
            <input
              type="text"
              id="address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              className="w-full p-2.5 sm:p-3 text-sm sm:text-base bg-black/30 backdrop-blur-sm border-2 border-red-500/30 rounded-lg text-white placeholder-red-300/50 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/50 focus:shadow-lg focus:shadow-red-500/30 transition-all"
              placeholder="Enter your address"
              required
            />
          </div>
        </div>

        <div>
          <label htmlFor="medicalHistory" className="block mb-1.5 sm:mb-2 text-xs sm:text-sm font-semibold text-white">Medical History (Optional)</label>
          <textarea
            id="medicalHistory"
            name="medicalHistory"
            value={formData.medicalHistory}
            onChange={handleChange}
            rows={4}
            className="w-full p-2.5 sm:p-3 text-sm sm:text-base border-2 border-red-500/30 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
            placeholder="Enter any relevant medical history"
          />
        </div>

        <button 
          type="submit" 
          className="w-full py-3 sm:py-3.5 bg-diamond-red text-white rounded-lg text-sm sm:text-base font-semibold cursor-pointer hover:bg-gradient-to-r hover:from-red-600 hover:to-red-700 transform hover:scale-105 transition-all duration-200 shadow-lg shadow-red-500/50 hover:shadow-xl hover:shadow-red-600/60 animate-neon-pulse touch-manipulation border border-red-400/50"
        >
          Create Account
        </button>
      </form>

      <div className="mt-6 space-y-3 text-center">
        <p className="text-white text-sm">
          Already have an account?{' '}
          <Link 
            to="/login" 
            className="text-red-400 font-semibold hover:text-white transition-colors no-underline hover:underline inline-flex items-center gap-1 hover:drop-shadow-[0_0_8px_rgba(239,68,68,0.8)]"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
            </svg>
            Sign In
          </Link>
        </p>
        <p className="text-white text-sm">
          <Link 
            to="/" 
            className="text-red-400 font-semibold hover:text-white transition-colors no-underline hover:underline inline-flex items-center gap-1 hover:drop-shadow-[0_0_8px_rgba(239,68,68,0.8)]"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            Back to Home
          </Link>
        </p>
      </div>
    </div>
  );
};

export default PatientRegistration;
