import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { registerUser } from '../api/auth.js';

const Register = ({ onAuthSuccess }) => {
  const [searchParams] = useSearchParams();
  const defaultRole = searchParams.get('role') || 'Citizen';

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState(defaultRole);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState(null);
  const [strength, setStrength] = useState('none');

  const handlePasswordChange = (e) => {
    const value = e.target.value;
    setPassword(value);
    let newStrength = 'none';
    if (value.length > 0 && value.length < 8) {
      newStrength = 'weak';
    } else if (value.length >= 8 && /(?=.*\d)|(?=.*[a-zA-Z])/.test(value)) {
      if (/(?=.*\d)(?=.*[a-zA-Z])(?=.*[!@#$%^&*])/.test(value)) {
        newStrength = 'strong';
      } else {
        newStrength = 'medium';
      }
    }
    setStrength(newStrength);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      const response = await registerUser({ name, email, password, role });
      onAuthSuccess(response.token, response.user);
    } catch (err) {
      setError(err);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <header className="sticky top-0 z-10 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-sm border-b border-border-light dark:border-border-dark">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <svg className="h-8 w-8 text-primary" fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <path d="M24 4C12.95 4 4 12.95 4 24C4 35.05 12.95 44 24 44C35.05 44 44 35.05 44 24C44 12.95 35.05 4 24 4ZM22 34V28H16V22H22V16H28V22H34V28H28V34H22Z" fill="currentColor"></path>
                <path d="M31.24,19.34,29.83,17.93A7.5,7.5,0,0,0,24,16.5,7.5,7.5,0,0,0,18.17,17.93l-1.41,1.41A9.5,9.5,0,0,1,24,14.5a9.5,9.5,0,0,1,7.24,4.84Z" fill="currentColor" fillOpacity="0.3"></path>
                <path d="M35.66,14.93,34.24,13.51a13.5,13.5,0,0,0-20.48,0l-1.41,1.41a15.5,15.5,0,0,1,23.3,0Z" fill="currentColor" fillOpacity="0.3"></path>
              </svg>
              <h1 className="text-xl font-bold tracking-tight">SWACHH</h1>
            </div>
            <nav className="hidden md:flex items-center gap-8">
              <a className="text-sm font-medium text-subtle-light dark:text-subtle-dark hover:text-content-light dark:hover:text-content-dark transition-colors" href="#">About</a>
              <a className="text-sm font-medium text-subtle-light dark:text-subtle-dark hover:text-content-light dark:hover:text-content-dark transition-colors" href="#">Services</a>
              <a className="text-sm font-medium text-subtle-light dark:text-subtle-dark hover:text-content-light dark:hover:text-content-dark transition-colors" href="#">Contact</a>
            </nav>
            <div className="flex items-center gap-2">
              <Link to="/login" className="px-4 py-2 text-sm font-bold rounded-full hover:bg-primary/10 dark:hover:bg-primary/20 transition-colors">Login</Link>
              <Link to="/register" className="px-4 py-2 text-sm font-bold rounded-full bg-primary text-white hover:bg-opacity-90 transition-opacity">Register</Link>
            </div>
          </div>
        </div>
      </header>
      <main className="flex items-center justify-center w-screen h-screen">
        <div className="max-w-xl">
          <div className="bg-background-light dark:bg-background-dark border border-border-light dark:border-border-dark rounded-xl shadow-lg">
            <div className="p-8 sm:p-10">
              <div className="text-center mb-8">
                <h2 className="text-2xl sm:text-3xl font-bold text-content-light dark:text-content-dark">Create Your Account</h2>
                <p className="mt-2 text-sm text-subtle-light dark:text-subtle-dark">Join the movement for a cleaner tomorrow.</p>
              </div>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-content-light dark:text-content-dark mb-1" htmlFor="name">Name</label>
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-subtle-light dark:text-subtle-dark">person</span>
                    <input
                      className="w-full pl-10 pr-4 py-3 rounded-lg border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark focus:ring-2 focus:ring-primary focus:border-primary transition-colors"
                      id="name"
                      name="name"
                      placeholder="Your full name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-content-light dark:text-content-dark mb-1" htmlFor="email">Email address</label>
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-subtle-light dark:text-subtle-dark">mail</span>
                    <input
                      className="w-full pl-10 pr-4 py-3 rounded-lg border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark focus:ring-2 focus:ring-primary focus:border-primary transition-colors"
                      id="email"
                      name="email"
                      placeholder="you@example.com"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-content-light dark:text-content-dark mb-1" htmlFor="password">Password</label>
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-subtle-light dark:text-subtle-dark">lock</span>
                    <input
                      className="w-full pl-10 pr-4 py-3 rounded-lg border border-border-light dark:border-border-dark bg-background-light dark:bg-background-dark focus:ring-2 focus:ring-primary focus:border-primary transition-colors"
                      id="password"
                      name="password"
                      placeholder="••••••••"
                      type="password"
                      value={password}
                      onChange={handlePasswordChange}
                      required
                    />
                  </div>
                  <div className="password-strength-meter mt-2">
                    <div className={`password-strength-bar strength-${strength}`}></div>
                  </div>
                  <p className="text-xs text-center text-subtle-light dark:text-subtle-dark mt-1">Use 8+ characters with a mix of letters, numbers & symbols.</p>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <input
                      className="h-4 w-4 rounded border-border-light dark:border-border-dark text-primary focus:ring-primary"
                      id="remember-me"
                      name="remember-me"
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                    />
                    <label className="ml-2 block text-sm text-subtle-light dark:text-subtle-dark" htmlFor="remember-me">Remember me</label>
                  </div>
                </div>
                <div>
                  <button
                    className="w-full flex justify-center py-3 px-4 border border-transparent rounded-full shadow-sm text-sm font-bold text-white bg-primary hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-opacity"
                    type="submit"
                  >
                    Register
                  </button>
                </div>
              </form>
              {error && <p className="text-red-500 text-center bg-red-100 p-2 rounded mt-4">{error}</p>}
              <p className="mt-8 text-center text-sm text-subtle-light dark:text-subtle-dark">
                Already have an account?
                <Link className="font-medium text-primary hover:underline" to="/login"> Login</Link>
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Register;
