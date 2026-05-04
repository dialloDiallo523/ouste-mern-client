import React from 'react';
import { Link } from 'react-router-dom';
// On importe les icônes de FontAwesome (fa) et Material Design (md)
import { FaHome, FaUsers, FaShoppingBag, FaSignOutAlt } from 'react-icons/fa';

const Sidebar = () => {
  return (
    <div style={sidebarStyle}>
      <h2 style={{ textAlign: 'center', color: '#fff' }}>DIOGO SHOP</h2>
      <hr />
      <nav>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          <li style={liStyle}>
            <Link to="/" style={linkStyle}><FaHome /> Accueil</Link>
          </li>
          <li style={liStyle}>
            <Link to="/utilisateurs" style={linkStyle}><FaUsers /> Clients</Link>
          </li>
          <li style={liStyle}>
            <Link to="/boutique" style={linkStyle}><FaShoppingBag /> Boutique</Link>
          </li>
          <li style={{ ...liStyle, marginTop: '50px' }}>
            <button onClick={() => {localStorage.clear(); window.location.reload();}} style={logoutBtn}>
              <FaSignOutAlt /> Quitter
            </button>
          </li>
        </ul>
      </nav>
    </div>
  );
};

// Styles rapides en ligne
const sidebarStyle = {
  width: '250px',
  height: '100vh',
  background: '#2c3e50',
  color: 'white',
  padding: '20px',
  position: 'fixed'
};

const liStyle = { marginBottom: '20px', fontSize: '18px' };
const linkStyle = { color: 'white', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' };
const logoutBtn = { background: 'none', border: 'none', color: '#e74c3c', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px', fontSize: '18px' };

export default Sidebar;