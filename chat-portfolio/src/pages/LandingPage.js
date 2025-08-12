import React from 'react';
import { Link } from 'react-router-dom';
import backgroundImage from '../assets/background.jpg';

const LandingPage = () => {
  const pageStyle = {
    height: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    color: 'white',
    backgroundImage: `url(${backgroundImage})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
  };

  const contentStyle = {
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    padding: '40px',
    borderRadius: '10px',
  };

  const buttonStyle = {
    padding: '15px 30px',
    fontSize: '18px',
    cursor: 'pointer',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    textDecoration: 'none',
  };

  return (
    <div style={pageStyle}>
      <div style={contentStyle}>
        <header>
          <h1>Welcome to Chat Portfolio</h1>
          <p>A modern chat application for your portfolio.</p>
        </header>
        <main>
          <p>Showcase your skills with a fully functional chat application.</p>
          <Link to="/chat" style={buttonStyle}>
            Go to Chat
          </Link>
        </main>
      </div>
    </div>
  );
};

export default LandingPage;
