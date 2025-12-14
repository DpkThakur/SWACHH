import React, { useState, useEffect } from "react";
import axios from "axios";

// Helper component to display a colored badge based on status
const StatusBadge = ({ status }) => {
    let color = 'gray';
    let text = status.charAt(0).toUpperCase() + status.slice(1);

    switch (status) {
        case 'confirmed':
            // Green for confirmed
            color = 'bg-green-500 text-white';
            break;
        case 'pending':
            // Yellow/Orange for pending
            color = 'bg-yellow-400 text-gray-800';
            break;
        case 'collected':
            // Blue for completed/collected
            color = 'bg-blue-500 text-white';
            break;
        default:
            color = 'bg-blue-500 text-white';
            break;
    }

    return (
        <span className={`px-3 py-1 text-xs font-semibold rounded-full ${color}`}>
            {text}
        </span>
    );
};


const Dashboard = () => {
    const [points, setPoints] = useState(50); // Initial points from the image
    const [wasteType, setWasteType] = useState("");
    const [pickupHistory, setPickupHistory] = useState([]); // State to hold fetched pickups
    const [loading, setLoading] = useState(true); // State to handle loading status

    const [form, setForm] = useState({
        name: "",
        address: "",
        weight: "",
        date: "",
        time: "",
    });

    // Function to fetch pickup history from the backend
    const fetchPickups = async () => {
        try {
            // Note: We only set loading to true on the initial fetch, not for every poll
            // This prevents the screen from flashing "Loading" every 5 seconds
            const response = await axios.get("http://localhost:5000/api/pickups");
            setPickupHistory(response.data);
            setLoading(false);
        } catch (err) {
            console.error("Error fetching history:", err);
            setLoading(false);
        }
    };

    // 💡 UPDATED useEffect: Implements Polling
    useEffect(() => {
        // 1. Fetch immediately on mount
        fetchPickups();

        // 2. Set up interval to re-fetch every 5000ms (5 seconds)
        const intervalId = setInterval(fetchPickups, 5000);

        // 3. Cleanup function: clear the interval when the component unmounts
        return () => clearInterval(intervalId);
    }, []); // Empty dependency array means it runs once on mount and cleanup on unmount

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSchedulePickup = async () => {
        if (!wasteType || !form.name || !form.address || !form.weight || !form.date || !form.time) {
            alert("Please fill all fields before scheduling a pickup!");
            return;
        }

        try {
            // Send data to backend, status defaults to 'pending' on the server
            await axios.post("http://localhost:5000/api/pickups", {
                ...form,
                wasteType,
            });

            // Update points and alert
            setPoints(prevPoints => prevPoints + 25);
            alert(" Pickup scheduled! You earned 25 reward points");

            // Refresh the history list immediately after scheduling (in addition to the poll)
            fetchPickups();

            // Reset form
            setForm({
                name: "",
                address: "",
                weight: "",
                date: "",
                time: "",
            });
            setWasteType("");
        } catch (err) {
            console.error("Error scheduling pickup:", err);
            alert("❌ Error scheduling pickup. Please try again.");
        }
    };

    return (
        <div className="bg-background-light dark:bg-background-dark font-display text-gray-800 dark:text-gray-200">
            <div className="flex flex-col min-h-screen">

                {/* HEADER (Unchanged) */}
                <header className="bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-sm sticky top-0 z-10 border-b border-primary/20 dark:border-primary/30">
                    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex items-center justify-between h-16">
                            <div className="flex items-center gap-4">
                                <div className="text-primary w-8 h-8">
                                    {/* SVG ICON */}
                                    <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                                        <path
                                            clipRule="evenodd"
                                            d="M12.0799 24L4 19.2479L9.95537 8.75216L18.04 13.4961L18.0446 4H29.9554L29.96 13.4961L38.0446 8.75216L44 19.2479L35.92 24L44 28.7521L38.0446 39.2479L29.96 34.5039L29.9554 44H18.0446L18.04 34.5039L9.95537 39.2479L4 28.7521L12.0799 24Z"
                                            fill="currentColor"
                                            fillRule="evenodd"
                                        ></path>
                                    </svg>
                                </div>
                                <h1 className="text-xl font-bold text-gray-900 dark:text-white">SWACHH</h1>
                            </div>
                            <div className="hidden md:flex items-center space-x-8">
                                <a href="#" className="text-sm font-medium hover:text-primary transition-colors">Home</a>
                                <a href="#" className="text-sm font-medium hover:text-primary transition-colors">Schedule</a>
                                <a href="#" className="text-sm font-medium hover:text-primary transition-colors">Rewards</a>
                                <a href="#" className="text-sm font-medium hover:text-primary transition-colors">History</a>
                            </div>
                        </div>
                    </div>
                </header>

                {/* MAIN CONTENT (Unchanged form/wallet) */}
                <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <div className="lg:col-span-2 space-y-8">

                            {/* SCHEDULE PICKUP */}
                            <div className="bg-white/50 dark:bg-black/20 rounded-xl shadow-lg border border-primary/10 p-6">
                                <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
                                    Schedule a Pickup
                                </h2>

                                {/* Name and Address */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                                    <input
                                        type="text"
                                        name="name"
                                        placeholder="Full Name"
                                        value={form.name}
                                        onChange={handleChange}
                                        className="p-3 border border-primary/30 rounded-lg w-full text-gray-800 dark:text-white bg-white dark:bg-gray-700"
                                    />
                                    <input
                                        type="text"
                                        name="address"
                                        placeholder="Address"
                                        value={form.address}
                                        onChange={handleChange}
                                        className="p-3 border border-primary/30 rounded-lg w-full text-gray-800 dark:text-white bg-white dark:bg-gray-700"
                                    />
                                </div>

                                {/* Waste Type */}
                                <div className="mb-6">
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                                        Waste Type
                                    </label>
                                    <div className="grid grid-cols-3 gap-2">
                                        {["Dry", "Wet", "E-waste"].map((type) => (
                                            <button
                                                key={type}
                                                type="button"
                                                onClick={() => setWasteType(type)}
                                                className={`flex flex-col items-center p-3 rounded-lg border ${
                                                    wasteType === type
                                                        ? "bg-green-500 text-white shadow-md shadow-green-500/30"
                                                        : "border-primary/20 bg-primary/5 hover:bg-primary/10 dark:bg-gray-800 dark:hover:bg-gray-700"
                                                    } transition`}
                                            >
                                                <span className="material-symbols-outlined text-3xl">
                                                    {type === "Dry"
                                                        ? "recycling"
                                                        : type === "Wet"
                                                            ? "compost"
                                                            : "computer"}
                                                </span>
                                                <span className="text-sm font-medium mt-1">{type}</span>
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Weight, Date, Time */}
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <input
                                        type="number"
                                        name="weight"
                                        placeholder="Weight (kg)"
                                        value={form.weight}
                                        onChange={handleChange}
                                        className="p-3 border border-primary/30 rounded-lg w-full text-gray-800 dark:text-white bg-white dark:bg-gray-700"
                                    />
                                    <input
                                        type="date"
                                        name="date"
                                        value={form.date}
                                        onChange={handleChange}
                                        className="p-3 border border-primary/30 rounded-lg w-full text-gray-800 dark:text-white bg-white dark:bg-gray-700"
                                    />
                                    <input
                                        type="time"
                                        name="time"
                                        value={form.time}
                                        onChange={handleChange}
                                        className="p-3 border border-primary/30 rounded-lg w-full text-gray-800 dark:text-white bg-white dark:bg-gray-700"
                                    />
                                </div>

                                {/* Schedule Button */}
                                <button
                                    onClick={handleSchedulePickup}
                                    className="mt-6 w-full bg-green-500 text-white font-bold py-3 px-4 rounded-lg hover:bg-green-600 transition-all flex items-center justify-center gap-2"
                                >
                                    <span>Schedule Pickup & Earn 25 Points</span>
                                    <span className="material-symbols-outlined">arrow_forward</span>
                                </button>
                            </div>

                            {/* PICKUP HISTORY */}
                            <div>
                                <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
                                    Pickup History
                                </h3>

                                {/* Conditional rendering for loading, empty state, or table */}
                                {loading ? (
                                    <p className="text-gray-500">Fetching scheduled pickups...</p>
                                ) : pickupHistory.length === 0 ? (
                                    <p className="text-gray-600 dark:text-gray-400">
                                        Your scheduled pickups will appear here.
                                    </p>
                                ) : (
                                    <div className="overflow-x-auto bg-white/50 dark:bg-black/20 rounded-xl shadow-lg border border-primary/10">
                                        <table className="min-w-full divide-y divide-primary/10">
                                            <thead className="bg-primary/5 dark:bg-gray-800">
                                                <tr>
                                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                        Date & Time
                                                    </th>
                                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                        Waste Type
                                                    </th>
                                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                        Weight
                                                    </th>
                                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                        Status
                                                    </th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-primary/10">
                                                {pickupHistory.map((pickup) => (
                                                    <tr key={pickup._id} className="hover:bg-primary/5 dark:hover:bg-gray-700/50">
                                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                                                            {pickup.date} at {pickup.time}
                                                        </td>
                                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">
                                                            {pickup.wasteType}
                                                        </td>
                                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">
                                                            {pickup.weight} kg
                                                        </td>
                                                        <td className="px-6 py-4 whitespace-nowrap">
                                                            <StatusBadge status={pickup.status} />
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* REWARD WALLET */}
                        <div className="space-y-8">
                            <div className="bg-white/50 dark:bg-black/20 rounded-xl shadow-lg border border-primary/10 p-6 text-center">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                                    Rewards Wallet
                                </h3>
                                <p className="text-5xl font-bold text-green-500 my-4">{points} Points</p>
                                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">Total Points</p>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default Dashboard;