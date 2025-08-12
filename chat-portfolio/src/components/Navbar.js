import React from 'react';
import { NavLink } from 'react-router-dom';

const Navbar = () => {
  const navStyle = {
    backgroundColor: '#333',
    padding: '15px 30px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  };

  const logoStyle = {
    color: 'white',
    textDecoration: 'none',
    fontSize: '24px',
    fontWeight: 'bold',
  };

  const navLinksStyle = {
    display: 'flex',
    gap: '20px',
  };

  const navLinkStyle = {
    color: 'white',
    textDecoration: 'none',
    fontSize: '18px',
    padding: '5px 10px',
    borderRadius: '5px',
  };

  const activeLinkStyle = {
    backgroundColor: '#007bff',
  };

  return (
    <nav style={navStyle}>
      <NavLink to="/" style={logoStyle}>
        ChatPortfolio
      </NavLink>
      <div style={navLinksStyle}>
        <NavLink to="/" style={navLinkStyle} activeStyle={activeLinkStyle} exact>
          Home
        </NavLink>
        <NavLink to="/chat" style={navLinkStyle} activeStyle={activeLinkStyle}>
          Chat
        </NavLink>
        <NavLink to="/admin" style={navLinkStyle} activeStyle={activeLinkStyle}>
          Admin
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
