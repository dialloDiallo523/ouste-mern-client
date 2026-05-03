import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, NavLink, Link } from "react-router-dom";
import { 
  FaHome, FaBoxOpen, FaUserTie, FaChartLine, 
  FaTools, FaBars, FaChevronLeft, FaBell, FaSearch, FaSignOutAlt, FaTimes 
} from "react-icons/fa";

function App() {
  // Détection de la taille de l'écran
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [isExpanded, setIsExpanded] = useState(window.innerWidth > 1024);

  // Mettre à jour l'état lors du redimensionnement
  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      if (mobile) setIsExpanded(false); // Fermer par défaut sur mobile
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const toggleSidebar = () => setIsExpanded(!isExpanded);

  return (
    <Router>
      <div style={appContainer}>
        
        {/* --- OVERLAY POUR MOBILE (cliquer pour fermer le menu) --- */}
        {isMobile && isExpanded && (
          <div style={overlayStyle} onClick={toggleSidebar} />
        )}

        {/* --- SIDEBAR RESPONSIVE --- */}
        <nav style={{
          ...sidebarStyle, 
          width: isExpanded ? (isMobile ? "80%" : "280px") : (isMobile ? "0px" : "80px"),
          position: isMobile ? "fixed" : "relative",
          left: isMobile && !isExpanded ? "-100%" : "0",
          visibility: isMobile && !isExpanded ? "hidden" : "visible",
        }}>
          <div style={logoContainer}>
            <div style={logoBox}>KS</div>
            {isExpanded && <div style={brandName}>KORI <span style={{color: '#10b981'}}>SYSTEMS</span></div>}
            {isMobile && isExpanded && <FaTimes onClick={toggleSidebar} style={{marginLeft: 'auto', cursor: 'pointer'}} />}
          </div>

          <div style={menuSection}>
            <p style={{...sectionTitle, opacity: isExpanded ? 1 : 0}}>MENU</p>
            <ul style={listStyle}>
              <NavItem to="/" icon={<FaHome />} label="Tableau de bord" isExpanded={isExpanded} onClick={() => isMobile && setIsExpanded(false)} />
              <NavItem to="/stocks" icon={<FaBoxOpen />} label="Stocks" isExpanded={isExpanded} onClick={() => isMobile && setIsExpanded(false)} />
              <NavItem to="/clients" icon={<FaUserTie />} label="Clients" isExpanded={isExpanded} onClick={() => isMobile && setIsExpanded(false)} />
              <NavItem to="/finance" icon={<FaChartLine />} label="Finances" isExpanded={isExpanded} onClick={() => isMobile && setIsExpanded(false)} />
            </ul>
          </div>

          <button onClick={toggleSidebar} style={isMobile ? toggleMobileBtn : toggleFloatingBtn}>
            {isExpanded ? <FaChevronLeft /> : <FaBars />}
          </button>
        </nav>

        {/* --- MAIN CONTENT --- */}
        <div style={mainWrapper}>
          <header style={topBar}>
            <div style={welcomeText}>
              {isMobile && <FaBars onClick={toggleSidebar} style={{marginRight: '15px', cursor: 'pointer', fontSize: '20px'}} />}
              <h3 style={{margin: 0, fontSize: isMobile ? '16px' : '20px'}}>Console</h3>
            </div>
            
            <div style={userActions}>
              {!isMobile && (
                <div style={searchBar}>
                  <FaSearch style={{color: '#94a3b8'}} />
                  <input type="text" placeholder="Recherche..." style={searchInput} />
                </div>
              )}
              <div style={iconBadge}><FaBell /></div>
              <div style={userAvatar}>AD</div>
            </div>
          </header>

          <main style={{...contentArea, padding: isMobile ? "15px" : "25px"}}>
            <div style={{...glassCard, padding: isMobile ? "20px" : "30px"}}>
              <Routes>
                <Route path="/" element={<Home isMobile={isMobile} />} />
                <Route path="/stocks" element={<h1>Stocks</h1>} />
                <Route path="/clients" element={<h1>Clients</h1>} />
                <Route path="/finance" element={<h1>Finances</h1>} />
              </Routes>
            </div>
          </main>
        </div>

      </div>
    </Router>
  );
}

/* --- COMPOSANTS INTERNES --- */
const NavItem = ({ to, icon, label, isExpanded, onClick }) => (
  <li style={{ marginBottom: "8px" }}>
    <NavLink to={to} onClick={onClick} style={({ isActive }) => ({
      ...navLinkStyle,
      backgroundColor: isActive ? "rgba(16, 185, 129, 0.1)" : "transparent",
      color: isActive ? "#10b981" : "#94a3b8",
      borderLeft: isActive ? "4px solid #10b981" : "4px solid transparent"
    })}>
      <span style={navIcon}>{icon}</span>
      {isExpanded && <span>{label}</span>}
    </NavLink>
  </li>
);

const Home = ({ isMobile }) => (
  <div>
    <h2 style={{fontSize: isMobile ? '18px' : '24px', marginBottom: '20px'}}>Aperçu (GNF)</h2>
    <div style={{...gridStats, flexDirection: isMobile ? 'column' : 'row'}}>
      <StatCard label="Recettes" value="8.7M FG" color="#10b981" />
      <StatCard label="Ventes" value="14" color="#3b82f6" />
      <StatCard label="Dépenses" value="12.4M FG" color="#f59e0b" />
    </div>
  </div>
);

const StatCard = ({ label, value, color }) => (
  <div style={{...statCard, borderLeft: `6px solid ${color}`, flex: 1}}>
    <small style={{color: '#64748b', fontWeight: 'bold'}}>{label}</small>
    <h2 style={{margin: '5px 0 0 0'}}>{value}</h2>
  </div>
);

/* --- STYLES RECTIFIÉS (RESPONSIVE) --- */
const appContainer = { display: "flex", height: "100vh", backgroundColor: "#f1f5f9", overflow: "hidden", fontFamily: "sans-serif" };

const sidebarStyle = {
  backgroundColor: "#0f172a", color: "white", display: "flex", flexDirection: "column",
  padding: "25px 15px", transition: "all 0.3s ease", zIndex: 1000, height: "100%"
};

const overlayStyle = { position: "fixed", top: 0, left: 0, width: "100%", height: "100%", backgroundColor: "rgba(0,0,0,0.5)", zIndex: 999 };

const mainWrapper = { flex: 1, display: "flex", flexDirection: "column", minWidth: 0 };

const topBar = { height: "70px", backgroundColor: "white", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 20px", borderBottom: "1px solid #e2e8f0" };

const welcomeText = { display: "flex", alignItems: "center" };

const searchBar = { display: "flex", alignItems: "center", backgroundColor: "#f8fafc", padding: "8px 12px", borderRadius: "8px", border: '1px solid #e2e8f0', width: "200px" };

const searchInput = { border: "none", background: "none", outline: "none", marginLeft: "8px", width: "100%" };

const userActions = { display: "flex", alignItems: "center", gap: "15px" };

const iconBadge = { color: "#64748b", fontSize: "18px" };

const userAvatar = { width: "35px", height: "35px", backgroundColor: "#0f172a", borderRadius: "50%", display: "flex", justifyContent: "center", alignItems: "center", color: "white", fontSize: "12px" };

const contentArea = { flex: 1, overflowY: "auto" };

const glassCard = { backgroundColor: "white", borderRadius: "12px", minHeight: "100%", boxShadow: "0 1px 3px rgba(0,0,0,0.1)" };

const gridStats = { display: "flex", gap: "15px" };

const statCard = { backgroundColor: "#fff", padding: "20px", borderRadius: "10px", border: "1px solid #e2e8f0" };

const logoContainer = { display: "flex", alignItems: "center", gap: "10px", marginBottom: "30px" };
const logoBox = { minWidth: "40px", height: "40px", background: "#10b981", borderRadius: "8px", display: "flex", justifyContent: "center", alignItems: "center", fontWeight: "bold" };
const brandName = { fontSize: "16px", fontWeight: "bold" };

const menuSection = { flex: 1 };
const sectionTitle = { color: "#475569", fontSize: "10px", letterSpacing: "1px", marginBottom: "10px" };
const listStyle = { listStyle: "none", padding: 0 };
const navLinkStyle = { display: "flex", alignItems: "center", textDecoration: "none", padding: "10px", borderRadius: "8px", fontSize: "14px" };
const navIcon = { minWidth: "30px" };

const toggleFloatingBtn = { position: "absolute", top: "25px", right: "-15px", width: "30px", height: "30px", borderRadius: "50%", backgroundColor: "#10b981", color: "white", border: "none", cursor: "pointer" };

const toggleMobileBtn = { display: "none" }; // Caché sur mobile car on utilise le hamburger du header

export default App;