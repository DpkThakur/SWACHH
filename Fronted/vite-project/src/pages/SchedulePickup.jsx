import React, { useState } from 'react';

const SchedulePickup = () => {
  const [selectedWasteType, setSelectedWasteType] = useState('Dry');
  const [weight, setWeight] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');

  const handleWasteTypeSelect = (type) => {
    setSelectedWasteType(type);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ selectedWasteType, weight, date, time });
  };

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-gray-800 dark:text-gray-200">
      <div className="flex flex-col min-h-screen">
        <header className="bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-sm sticky top-0 z-10 border-b border-primary/20 dark:border-primary/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center gap-4">
                <div className="text-primary w-8 h-8">
                  <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                    <path clip-rule="evenodd" d="M12.0799 24L4 19.2479L9.95537 8.75216L18.04 13.4961L18.0446 4H29.9554L29.96 13.4961L38.0446 8.75216L44 19.2479L35.92 24L44 28.7521L38.0446 39.2479L29.96 34.5039L29.9554 44H18.0446L18.04 34.5039L9.95537 39.2479L4 28.7521L12.0799 24Z" fill="currentColor" fill-rule="evenodd"></path>
                  </svg>
                </div>
                <h1 className="text-xl font-bold text-gray-900 dark:text-white">SWACHH</h1>
              </div>
              <div className="hidden md:flex items-center space-x-8">
                <a className="text-sm font-medium hover:text-primary dark:hover:text-primary transition-colors" href="#">Home</a>
                <a className="text-sm font-medium text-primary hover:text-primary dark:hover:text-primary transition-colors" href="#">Schedule</a>
                <a className="text-sm font-medium hover:text-primary dark:hover:text-primary transition-colors" href="#">Rewards</a>
                <a className="text-sm font-medium hover:text-primary dark:hover:text-primary transition-colors" href="#">History</a>
              </div>
              <div className="flex items-center gap-4">
                <button className="md:hidden p-2 rounded-md hover:bg-primary/10 dark:hover:bg-primary/20">
                  <span className="material-symbols-outlined">menu</span>
                </button>
                <img alt="User Avatar" className="w-10 h-10 rounded-full" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCTp-h0Zb9STKcxx-vl2vu987R_ODmz-lVEVhf5KG31qA4apgHqoEVf2gVbOk8tGk8P6FWyza_6lRdda0X23OOlrJbm0NMWLsN_GeZ7tVBIudaJZBNwahAw-GgSCacz-tsLDnS1aprZ8pEUTyvxSm8CVCa3h9nkOdyLCyrCog-AE4ZsTiM-K-DdvKvzsXDF4eVOaQP9_uPhljs_wSi7uOQHqL1RelcfLazGq1cxytoOtO-9Gx5HiRjMPMYbGp-J4ft8nZ8KfBJtKTkH" />
              </div>
            </div>
          </div>
        </header>
        <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Schedule a Pickup</h2>
            <div className="bg-white/50 dark:bg-black/20 rounded-xl shadow-lg border border-primary/10 dark:border-primary/20 p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Waste Type</label>
                  <div className="grid grid-cols-3 gap-2">
                    <button className="flex flex-col items-center p-3 rounded-lg border border-primary/20 dark:border-primary/30 bg-primary/5 dark:bg-primary/10 hover:bg-primary/10 dark:hover:bg-primary/20 focus:ring-2 focus:ring-primary" onClick={() => handleWasteTypeSelect('Dry')}>
                      <span className="material-symbols-outlined text-primary text-3xl">recycling</span>
                      <span className="text-sm font-medium mt-1">Dry</span>
                    </button>
                    <button className="flex flex-col items-center p-3 rounded-lg border border-primary/20 dark:border-primary/30 bg-primary/5 dark:bg-primary/10 hover:bg-primary/10 dark:hover:bg-primary/20 focus:ring-2 focus:ring-primary" onClick={() => handleWasteTypeSelect('Wet')}>
                      <span className="material-symbols-outlined text-primary text-3xl">compost</span>
                      <span className="text-sm font-medium mt-1">Wet</span>
                    </button>
                    <button className="flex flex-col items-center p-3 rounded-lg border border-primary/20 dark:border-primary/30 bg-primary/5 dark:bg-primary/10 hover:bg-primary/10 dark:hover:bg-primary/20 focus:ring-2 focus:ring-primary" onClick={() => handleWasteTypeSelect('E-waste')}>
                      <span className="material-symbols-outlined text-primary text-3xl">computer</span>
                      <span className="text-sm font-medium mt-1">E-waste</span>
                    </button>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2" htmlFor="weight">Estimated Weight (kg)</label>
                  <input className="w-full bg-background-light dark:bg-background-dark border border-primary/20 dark:border-primary/30 rounded-lg p-3 focus:ring-2 focus:ring-primary focus:border-primary transition" id="weight" placeholder="e.g., 5" type="number" value={weight} onChange={(e) => setWeight(e.target.value)} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2" htmlFor="date">Preferred Date</label>
                  <input className="w-full bg-background-light dark:bg-background-dark border border-primary/20 dark:border-primary/30 rounded-lg p-3 focus:ring-2 focus:ring-primary focus:border-primary transition" id="date" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2" htmlFor="time">Preferred Time</label>
                  <input className="w-full bg-background-light dark:bg-background-dark border border-primary/20 dark:border-primary/30 rounded-lg p-3 focus:ring-2 focus:ring-primary focus:border-primary transition" id="time" type="time" value={time} onChange={(e) => setTime(e.target.value)} />
                </div>
              </div>
              <button className="mt-6 w-full bg-primary text-white font-bold py-3 px-4 rounded-lg hover:bg-primary/90 transition-all duration-300 flex items-center justify-center gap-2" onClick={handleSubmit}>
                <span>Schedule Pickup & Earn 25 Points</span>
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default SchedulePickup;
