//Contact-page
import React from 'react';
import './Emergency-call.css'; // Adjust the path based on your project structure
import { useNavigate } from 'react-router-dom'; // Import useNavigate


function Contact() {
    const navigate = useNavigate(); // Initialize navigate function
    const handleBackToHome = () => {
        navigate('/'); // Use navigate to go to the HomePage route
      };
    
    return (
        <div>
            <header>
                <div className="header-top">
                    <h1>Emergency Contacts</h1>
                </div>
                <div className="header-bottom">
                <button className="home-button" onClick={handleBackToHome}>Home</button>
                    {/* <button className="home-button"><a href="http://localhost:5173/">Home</a></button> */}
                </div>
                {/* Navigation could go here */}
            </header>
            <main>
                <section className="emergency-contacts">
                    <h2>Important Contacts</h2>
                    <p>If you are in an emergency situation, please contact the relevant services listed below.</p>
                    <ul>
                        <li><strong>Medical Emergency:</strong> Dial 112</li>
                        <li><strong>Fire Department:</strong> Dial 101 </li>
                        <li><strong>Police Department:</strong> Dial 100</li>
                        <li><strong>Poison Control:</strong> 1800-116-117 (New Delhi)</li>
                        <li><strong>24X7 Roadside Assistance:</strong> Toll free number 1800 102 1155</li>
                        <strong>Typically, 24X7 roadside assistance can cover a wide range of services, including battery jump-starts, tyre changes, fuel delivery, and towing.</strong>
                        {/* Additional contacts could be added here */}
                    </ul>
                </section>
            </main>
            <footer>
                <p>&copy; 2024 🚑Pre-Route Clearance System. All rights reserved.</p>
            </footer>
        </div>
    );
}


export default Contact;
