import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            {/* Left side: Brand */}
            <div className="text-2xl font-bold text-green-600">SWACHH</div>

            {/* Right side: Navigation and Auth buttons */}
            <div className="hidden md:flex items-center space-x-8">
              <nav className="flex space-x-8">
                <a href="#about" className="text-gray-700 hover:text-green-600">About</a>
                <a href="#overview" className="text-gray-700 hover:text-green-600">Overview</a>
                <a href="#contact" className="text-gray-700 hover:text-green-600">Contact</a>
              </nav>
              <div className="flex items-center space-x-4">
                <Link to="/login" className="text-gray-700 hover:text-green-600">Login</Link>
                <Link to="/register" className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700">Sign Up</Link>
              </div>
            </div>
            
            {/* Mobile menu button can be added here */}
            <div className="md:hidden">
              <button className="text-gray-700 hover:text-green-600 focus:outline-none">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-green-200 text-gray-800 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 text-center md:text-left mb-10 md:mb-0">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Smart Waste Management Network</h1>
            <p className="text-lg md:text-xl mb-8">Join Swach to revolutionize waste management in your community and contribute to a sustainable future.</p>
            <div className="flex justify-center md:justify-start space-x-4">
              <Link to="/register?role=Citizen" className="bg-green-600 text-white px-6 py-3 rounded-md hover:bg-green-700">I'm a Citizen</Link>
              <Link to="/register?role=Collector" className="border border-green-600 text-green-600 px-6 py-3 rounded-md hover:bg-green-600 hover:text-white">I'm a Collector</Link>
            </div>
          </div>
          <div className="md:w-1/2 flex justify-center">
            {/* Recycle Icon SVG */}
            <svg className="w-40 h-40 md:w-48 md:h-48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M15.12 3.37C13.26 2.5 11.05 2.5 9.19 3.37L12 8.32L15.12 3.37Z" fill="#34D399"></path>
                <path d="M20.63 9.19C21.5 11.05 21.5 13.26 20.63 15.12L15.68 12L20.63 9.19Z" fill="#34D399"></path>
                <path d="M8.88 20.63C10.74 21.5 12.95 21.5 14.81 20.63L12 15.68L8.88 20.63Z" fill="#34D399"></path>
                <path d="M3.37 14.81C2.5 12.95 2.5 10.74 3.37 8.88L8.32 12L3.37 14.81Z" fill="#34D399"></path>
            </svg>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="overview" className="py-20 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-4">How Swach Works</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">Swach connects citizens, collectors, and municipalities to make waste management efficient and rewarding.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Segregate at Source</h3>
              <p className="text-gray-600">Properly sort your waste to ensure efficient collection and recycling.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v.01M12 12v.01M12 12v.01M12 16v.01M12 16v.01M12 20v.01M12 20v.01M4 6h16M4 10h16M4 14h16M4 18h16"></path></svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Earn Rewards</h3>
              <p className="text-gray-600">Get points and rewards for your contributions to a cleaner environment.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Track Your Impact</h3>
              <p className="text-gray-600">Monitor your environmental impact and see the difference you're making.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="about" className="py-20 bg-green-600 text-white text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-4">Ready to Make a Difference?</h2>
          <Link to="/register" className="bg-white text-green-600 px-8 py-4 rounded-md hover:bg-gray-100 font-semibold text-lg">Get Started</Link>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-gray-800 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center space-x-8 mb-4">
            <a href="#privacy" className="hover:text-green-400">Privacy Policy</a>
            <a href="#terms" className="hover:text-green-400">Terms of Service</a>
            <a href="#contact-us" className="hover:text-green-400">Contact Us</a>
          </div>
          <p>&copy; 2024 Swach. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
