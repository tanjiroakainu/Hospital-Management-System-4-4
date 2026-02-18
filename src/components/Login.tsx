import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ROLE_CREDENTIALS = [
  { role: 'Admin', email: 'admin@gmail.com', password: 'admin123' },
  { role: 'Doctor', email: 'doctor@gmail.com', password: 'doctor123' },
  { role: 'Nurse', email: 'nurse@gmail.com', password: 'nurse123' },
  { role: 'Patient', email: 'patient@gmail.com', password: 'patient123' },
];

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const fillCredentials = (cred: { email: string; password: string }) => {
    setEmail(cred.email);
    setPassword(cred.password);
    setError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (login(email, password)) {
      navigate('/dashboard');
    } else {
      setError('Invalid email or password');
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-futuristic-red relative overflow-hidden diamond-pattern">
      {/* Futuristic animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-red-600 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-blob animate-red-glow"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-red-800 rounded-full mix-blend-screen filter blur-3xl opacity-25 animate-blob animation-delay-2000 animate-red-glow"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-red-700 rounded-full mix-blend-screen filter blur-3xl opacity-20 animate-blob animation-delay-4000 animate-red-glow"></div>
        {/* Diamond shapes */}
        <div className="absolute top-20 left-20 w-32 h-32 bg-red-600 opacity-10 rotate-45 animate-diamond-rotate"></div>
        <div className="absolute bottom-20 right-20 w-24 h-24 bg-red-500 opacity-10 rotate-45 animate-diamond-rotate animation-delay-2000"></div>
      </div>
      
      <div className="glass-diamond p-4 sm:p-6 md:p-10 rounded-xl sm:rounded-2xl shadow-2xl w-full max-w-md mx-4 sm:mx-auto z-10 transform transition-all hover:scale-105 animate-neon-pulse">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-diamond-red rounded-lg rotate-45 mb-4 animate-diamond-shimmer border-2 border-red-400 shadow-lg shadow-red-500/50">
            <svg className="w-8 h-8 text-white rotate-[-45deg]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <h2 className="text-white mb-2 text-2xl sm:text-3xl font-bold text-diamond-red animate-red-glow">Welcome Back</h2>
          <p className="text-white text-xs sm:text-sm">Sign in to AzureVault</p>
        </div>

        {/* Role-based login credentials */}
        <div className="mb-6 p-3 sm:p-4 rounded-lg bg-black/30 backdrop-blur-sm border border-red-500/30">
          <p className="text-white text-xs sm:text-sm font-semibold mb-2 sm:mb-3">Role-based credentials (click to fill):</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {ROLE_CREDENTIALS.map((cred) => (
              <button
                key={cred.role}
                type="button"
                onClick={() => fillCredentials(cred)}
                className="text-left px-3 py-2 rounded-lg bg-black/20 border border-red-500/20 hover:bg-red-900/30 hover:border-red-500/50 transition-all text-white text-xs sm:text-sm"
              >
                <span className="font-semibold text-white">{cred.role}:</span>{' '}
                <span className="text-white">{cred.email}</span> / <span className="text-white">{cred.password}</span>
              </button>
            ))}
          </div>
        </div>
        
        {error && (
          <div className="p-4 bg-red-500/20 border-l-4 border-red-500 text-white rounded mb-6 animate-shake border border-red-500/30">
            <div className="flex items-center">
              <svg className="w-5 h-5 mr-2 text-red-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
              {error}
            </div>
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="email" className="block mb-2 text-sm font-semibold text-white">
              Email Address
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                </svg>
              </div>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 sm:py-3 text-sm sm:text-base bg-black/30 backdrop-blur-sm border-2 border-red-500/30 rounded-lg text-white placeholder-red-300/50 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/50 focus:shadow-lg focus:shadow-red-500/30 transition-all"
                placeholder="Enter your email"
                required
              />
            </div>
          </div>
          
          <div>
            <label htmlFor="password" className="block mb-2 text-sm font-semibold text-white">
              Password
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 sm:py-3 text-sm sm:text-base bg-black/30 backdrop-blur-sm border-2 border-red-500/30 rounded-lg text-white placeholder-red-300/50 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/50 focus:shadow-lg focus:shadow-red-500/30 transition-all"
                placeholder="Enter your password"
                required
              />
            </div>
          </div>
          
          <button 
            type="submit" 
            className="w-full py-3 sm:py-3.5 bg-diamond-red text-white rounded-lg text-sm sm:text-base font-semibold cursor-pointer hover:bg-gradient-to-r hover:from-red-600 hover:to-red-700 transform hover:scale-105 transition-all duration-200 shadow-lg shadow-red-500/50 hover:shadow-xl hover:shadow-red-600/60 animate-neon-pulse touch-manipulation border border-red-400/50"
          >
            Sign In
          </button>
        </form>
        
        <div className="mt-6 space-y-3 text-center">
          <p className="text-white text-sm">
            Don't have an account?{' '}
            <Link 
              to="/register" 
              className="text-red-400 font-semibold hover:text-white transition-colors no-underline hover:underline inline-flex items-center gap-1 hover:drop-shadow-[0_0_8px_rgba(239,68,68,0.8)]"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
              </svg>
              Register as Patient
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
    </div>
  );
};

export default Login;
