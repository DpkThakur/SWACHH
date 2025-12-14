import React, { useEffect, useState } from "react";
import axios from "axios";

const CollectorDashboard = () => {
  // State for jobs waiting to be collected (pending/confirmed)
  const [pickups, setPickups] = useState([]);
  
  // State for metrics calculated from 'collected' jobs today
  const [dailyEarnings, setDailyEarnings] = useState(0);
  const [totalCollectedWeight, setTotalCollectedWeight] = useState(0);

  // Define the earning rate (10 INR per kg)
  const earningPerKg = 10;
  
  // Helper to get today's date in YYYY-MM-DD format for filtering
  const getTodayDateString = () => {
    const today = new Date();
    // Use ISO string and split to ensure consistent YYYY-MM-DD format
    return today.toISOString().split('T')[0]; 
  };
  
  const todayDate = getTodayDateString();

  // Function to fetch all data and calculate metrics for TODAY
  const fetchPickups = async () => {
    try {
      // 1. Fetch ALL pickup data from the backend
      const res = await axios.get("http://localhost:5000/api/pickups");
      const allPickups = res.data;

      // 2. Separate jobs waiting for collection (Jobs that are scheduled for TODAY and not yet collected)
      const jobsToCollect = allPickups.filter(p => 
          (p.status === 'pending' || p.status === 'confirmed') 
          // You might also want to check if p.date === todayDate here for strict "Today's Pickups"
          // We will keep it simple and assume the backend/admin assigns today's jobs
      );
      setPickups(jobsToCollect);
      
      // 3. Filter jobs that are ALREADY 'collected' AND were scheduled for TODAY
      const collectedJobsToday = allPickups.filter(p => 
          p.status === 'collected' && p.date === todayDate
      );

      // 4. Calculate metrics based ONLY on collected jobs TODAY
      const newTotalWeight = collectedJobsToday.reduce((acc, p) => acc + Number(p.weight || 0), 0);
      const newDailyEarnings = collectedJobsToday.reduce((acc, p) => acc + (Number(p.weight || 0) * earningPerKg), 0);

      // 5. Update the metrics state to display correct historical totals
      setTotalCollectedWeight(newTotalWeight);
      setDailyEarnings(newDailyEarnings);
      
    } catch (err) {
      console.error("❌ Error fetching pickups:", err);
    }
  };

  useEffect(() => {
    // Fetch immediately on mount
    fetchPickups();

    // Set up polling (refreshes every 10 seconds)
    const interval = setInterval(fetchPickups, 10000);
    return () => clearInterval(interval);
  }, []); 

  // Function to handle the 'Confirm Collection' button click
  const handleConfirmCollection = async (pickupId, weight) => {
    if (!window.confirm("Are you sure you want to confirm collection for this job?")) {
      return;
    }

    try {
      // 1. Send PATCH request to the backend to set status to 'collected'
      await axios.patch(`http://localhost:5000/api/pickups/${pickupId}`);

      // 2. Client-side update: 
      
      // A. Remove the job from the assigned list immediately
      setPickups(prevPickups => prevPickups.filter(p => p._id !== pickupId));

      // B. 💡 MANUALLY UPDATE THE METRICS STATE based on the job just completed
      // This provides instant feedback before the next poll
      const earningForJob = Number(weight) * earningPerKg; 
      
      setTotalCollectedWeight(prevWeight => prevWeight + Number(weight));
      setDailyEarnings(prevEarnings => prevEarnings + earningForJob);
      
      alert(`✅ Collection confirmed! Daily metrics updated.`);

    } catch (error) {
      console.error('❌ Error confirming collection:', error);
      alert('❌ Failed to confirm collection. Please check the network connection and try again.');
    }
  };
  
  // Display variables for cleaner JSX
  const displayTotalCollections = totalCollectedWeight;
  const displayDailyEarnings = dailyEarnings.toFixed(2);


  return (
    <div className="dark:bg-background-dark font-display text-gray-800 dark:text-gray-200 flex items-center justify-center">
      <div className="flex flex-col min-h-screen w-screen h-screen">
        
        {/* Header (Unchanged) */}
        <header className="sticky top-0 z-10 dark:bg-background-dark/80 backdrop-blur-sm border-b border-primary/20 dark:border-primary/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white">
                  <span className="material-symbols-outlined text-lg">recycling</span>
                </div>
                <h2 className="text-lg font-bold text-gray-900 dark:text-white">SWACHH</h2>
              </div>
              <div className="flex items-center gap-4">
                <button className="relative">
                  <span className="material-symbols-outlined">notifications</span>
                  <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-xs text-white">
                    {pickups.length}
                  </span>
                </button>
                <div
                  className="h-10 w-10 rounded-full bg-cover bg-center"
                  style={{
                    backgroundImage:
                      'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAJ95fHIwpauDj6WBjCP-DeTyMkY1E7CMq-JdkFYkLGzkx1gofgQ5BGFwxHQeo8l6gpD8ZsRT9Cuo7VyJzjfVfVdFt8Vf-8Rl43THA-ENCt7DBQ3MpQD7GunTQlK0EpT-kZyCvqB0QO7BFx4An7Ox7_WGoXFXfyfDhaIod1qpEeno1fR0nnIcTund4rZwgfELEPik9oXSut711BIqhMkpVta9_fbZ1xe9pznU9Wq2vFp1Y2QeQJxe_ONQdmnAXJOX1PjvaU9r9OeRVX");',
                  }}
                ></div>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-grow flex items-center justify-center">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 w-full">
            <div className="mb-6">
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                Today's Pickups
              </h1>
              <p className="mt-1 text-gray-600 dark:text-gray-400">
                Manage your daily collection route and track your earnings.
              </p>
            </div>

            {/* View Toggle (Unchanged) */}
            <div className="mb-6">
              <div className="flex w-full rounded-lg bg-primary/10 p-1 dark:bg-primary/20">
                <label className="flex-1 cursor-pointer rounded-md py-2 text-center text-sm font-medium has-[:checked]:bg-primary has-[:checked]:text-white has-[:checked]:shadow-lg">
                  <input defaultChecked className="sr-only" name="view-toggle" type="radio" />
                  List View
                </label>
                <label className="flex-1 cursor-pointer rounded-md py-2 text-center text-sm font-medium has-[:checked]:bg-primary has-[:checked]:text-white has-[:checked]:shadow-lg">
                  <input className="sr-only" name="view-toggle" type="radio" />
                  Map View
                </label>
              </div>
            </div>

            {/* Overview Cards (Uses dedicated state) */}
            <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl bg-background-light p-4 shadow-sm dark:bg-background-dark/50">
                <p className="text-sm text-gray-600 dark:text-gray-400">Daily Earnings</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  ₹{displayDailyEarnings}
                </p>
              </div>
              <div className="rounded-xl bg-background-light p-4 shadow-sm dark:bg-background-dark/50">
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Collections</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {displayTotalCollections} kg
                </p>
              </div>
            </div>

            {/* Assigned Jobs */}
            <div>
              <h3 className="mb-4 text-xl font-bold text-gray-900 dark:text-white">
                Assigned Jobs ({pickups.length})
              </h3>

              {pickups.length === 0 ? (
                <p className="text-gray-500 dark:text-gray-400 text-center py-10">
                  🚛 No assigned pickup requests.
                </p>
              ) : (
                <div className="space-y-4">
                  {pickups.map((p, index) => (
                    <div
                      key={p._id || index}
                      className="rounded-xl bg-background-light p-4 shadow-sm transition-shadow hover:shadow-md dark:bg-background-dark/50"
                    >
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-start gap-4">
                          <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary dark:bg-primary/20">
                            <span className="material-symbols-outlined">
                              {p.wasteType === "Dry"
                                ? "recycling"
                                : p.wasteType === "Wet"
                                ? "compost"
                                : "computer"}
                            </span>
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900 dark:text-white">{p.name}</p>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              {p.address}
                            </p>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              Est. Weight:{" "}
                              <span className="font-medium text-gray-800 dark:text-gray-200">
                                {p.weight} kg
                              </span>
                            </p>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              Date: {p.date} | Time: {p.time}
                            </p>
                          </div>
                        </div>
                        
                        {/* BUTTON HOOKUP */}
                        <button 
                          onClick={() => handleConfirmCollection(p._id, p.weight)}
                          className="w-full sm:w-auto rounded-lg bg-green-500 px-4 py-2 text-sm font-medium text-white hover:bg-green-600 transition-colors"
                        >
                          Confirm Collection
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default CollectorDashboard;