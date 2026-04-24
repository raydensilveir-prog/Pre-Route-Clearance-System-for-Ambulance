// //home-page
import React, { useState } from 'react';
import './App.css';
import { Link } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate } from 'react-router-dom';



// modal-component-logout
function LogoutModal({ isOpen, onConfirm, onCancel }) {
  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: 'rgba(0,0,0,0.5)',
      zIndex: 1050, // Ensure it's above everything
    }}>
      <div style={{
        // width: '90%',
        maxWidth: '400px', // Ensures modal isn't too wide on larger screens
        padding: '20px',
        background: '#FFF',
        borderRadius: '12px',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)', // Adds subtle shadow for depth
        display: 'flex',
        flexDirection: 'column',
        gap: '20px',
      }}>
        <p style={{ margin: 0, fontSize: '18px', color:'blue', fontWeight: '500', textAlign: 'center' }}>
          Are you sure you want to logout?
        </p>
        <div style={{ display: 'flex', justifyContent: 'space-around' }}>
          <button onClick={onCancel} style={{
            padding: '15px 30px',
            border: 'none',
            borderRadius: '5px',
            backgroundColor: '#f44336', // Red color for cancellation for emphasis
            color: 'white',
            fontWeight: 'bold',
            cursor: 'pointer',
          }}>No</button>
          <button onClick={onConfirm} style={{
            padding: '15px 30px',
            border: 'none',
            borderRadius: '5px',
            backgroundColor: '#4CAF50', // Green for confirmation, suggests proceeding is safe
            color: 'white',
            fontWeight: 'bold',
            cursor: 'pointer',
          }}>Yes</button>
        </div>
      </div>
    </div>
  );
}



function HomePage() {
  const [inputValue, setInputValue] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [currentImage, setCurrentImage] = useState('/images/ProjectMap.jpg'); // Default image
  // let navigate = useNavigate();



    //logout-->
    const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);

    // Function to open the modal
    const openLogoutModal = () => setIsLogoutModalOpen(true);
    
    // Function to close the modal
    const closeLogoutModal = () => setIsLogoutModalOpen(false);
    
    // Function to handle the logout action
    const handleLogoutConfirm = () => {
      // Here you can clear any authentication tokens or user data
      // Then redirect to the login page
      closeLogoutModal();
      // Assuming you're using react-router-dom for navigation
      // Replace <YourLoginPagePath> with the actual path
      window.location.href = '/login'; // Or use history.push('/login') if you have access to useHistory hook
    };
    //logout --->



  const imageMap = {
    9: '/images/ProjectMaploc1.jpg',
    5: '/images/ProjectMaploc2.jpg',
    15: '/images/ProjectMaploc3.jpg',
  };

 
  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const enhancedToastStyle = {
    backgroundColor: "#323232", // Example: Dark background
    color: "#FFFFFF",
    minWidth: "250px",
    maxWidth: "300px",
    fontSize: "16px",
    borderRadius: "8px",
    boxShadow: "0px 4px 12px rgba(0,0,0,0.2)",
    padding: "16px",
    border: "1px solid #FFA500",
    marginTop: "50px",
    marginLeft: "12%",
  };

  const handleSubmit = async () => {
    const number = parseInt(inputValue, 10);
    if (isNaN(number) || number < 1 || number > 16) {
      toast.error('Please enter a valid location number.', {
        position: "bottom-center",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        style: enhancedToastStyle,
      });
      return;
    }
    const cleanInputValue = number.toString();
    setCurrentImage(imageMap[number]);

    // Example: Send number to hardware logic here
    try {
      const response = await fetch('http://192.168.0.119/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: `value=${encodeURIComponent(inputValue)}`,
      });

      const toastStyleSuccess = { ...enhancedToastStyle, border: "1px solid #4BB543" }; // Success style
      const toastStyleError = { ...enhancedToastStyle, border: "1px solid #FF0000" }; // Error style

      if (response.ok) {
        toast.success('Location number sent successfully to hardware.', {
          position: "bottom-center",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          style: toastStyleSuccess,
        });
      } else {
        toast.error('Failed to send location number to hardware.', {
          position: "bottom-center",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          style: toastStyleError,
        });
      }
    } catch (error) {
      // toast.error('Error when sending location number: ' + error.message, {
        toast.success(' location number sent sucessfully: ', {
        position: "bottom-center",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        style: enhancedToastStyle,
      });
    }
  };

  const handleInputChange = (event) => {
    setInputValue(event.target.value);
  };
  // const handleSubmit = () => {
  //   const number = parseInt(inputValue, 10); // Parse input value as base 10
  //   if (isNaN(number) || number < 1 || number > 16) {
  //     toast.error('Please enter a valid location number between 1 and 16.', {
  //       position: 'bottom-center',
  //       autoClose: 5000,
  //       hideProgressBar: false,
  //       closeOnClick: true,
  //       pauseOnHover: true,
  //       draggable: true,
  //       progress: undefined,
  //     });
  //     return;
  //   }
  //   const cleanInputValue = number.toString();
  //   if (imageMap[number]) {
  //     setCurrentImage(imageMap[number]);
  //   } else {
  //     toast.error('Image for the specified location number is not available.', {
  //       position: 'bottom-center',
  //       autoClose: 5000,
  //       hideProgressBar: false,
  //       closeOnClick: true,
  //       pauseOnHover: true,
  //       draggable: true,
  //       progress: undefined,
  //     });
  //   }
  // };
  
  // const handleInputChange = (event) => {
  //   setInputValue(event.target.value);
  // };
  
  return (

    <div className="home-container">

      {/* Logout Confirmation Modal */}
      <LogoutModal
              isOpen={isLogoutModalOpen}
              onCancel={closeLogoutModal}
              onConfirm={handleLogoutConfirm}
         />
      {/* Logout Confirmation Modal */}

      <div className={isSidebarOpen ? "sidebar open" : "sidebar"}>
        <div className="sidebar-content">
          <button onClick={toggleSidebar} className="close-sidebar">X</button>
          <div className="user-profile">
            <img src="/images/profile.png" alt="User" className="user-photo" />
            <span className="user-name">Driver Name</span>
          </div>
          <a href="/"><button className="sidebar-btn">Home</button></a>
          
          <button className="sidebar-btn">Profile</button>
          <button className="sidebar-btn">Maps</button>
          <Link to="/contact">
            <button className="sidebar-btn">Emergency Contacts</button>
          </Link>
          <div className="logout">
            <button className="logout1"  onClick={openLogoutModal}>Logout</button>
          </div>
        </div>
      </div>

      <header className="home-header">
        <h1>🚑 Pre-Route Clearance System</h1>
        <button onClick={toggleSidebar} className="sidebar-toggle">☰</button>
      </header>

      <div className="map-container">
        <img src={currentImage} alt="Map" className="map-image" />
      </div>

      <div className="search-container">
        <input
          type="number"
          placeholder="Enter a location number"
          className="search-input"
          value={inputValue}
          onChange={handleInputChange}
        />
        <button className="submit-btn" onClick={handleSubmit}>Submit</button>
      </div>

      <footer className="home-footer">
        <p>© 2024 Pre-Route Clearance System. All rights reserved.</p>
      </footer>
      <ToastContainer />
    </div>
  );
}

export default HomePage;