 import React, { useState, useEffect } from "react";
import axios from "axios";

// --- COMPOSANTS INTERNES ---

const StatCard = ({ label, value, color }) => (
  <div style={{
    backgroundColor: 'white',
    padding: '20px',
    borderRadius: '12px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
    flex: 1,
    minWidth: '200px',
    borderLeft: `5px solid ${color}`
  }}>
    <p style={{ margin: 0, color: '#6b7280', fontSize: '14px' }}>{label}</p>
    <h3 style={{ margin: '5px 0 0 0', color: '#1f2937' }}>{value}</h3>
  </div>
);

const Home = ({ isMobile }) => {
  const [clients, setClients] = useState([]);
  const [nom, setNom] = useState("");
  const [telephone, setTelephone] = useState("");
  const [chargement, setChargement] = useState(true);

  // --- CONFIGURATION URL RENDER (MISE À JOUR) ---
  // Ton API est maintenant branchée sur ton serveur Kori-Nexus en ligne
  const API_URL = "https://kori-nexus-api.onrender.com/api/clients";

  useEffect(() => {
    fetchClients();
  }, []);

  const fetchClients = async () => {
    try {
      const response = await axios.get(API_URL);
      setClients(response.data);
      setChargement(false);
    } catch (error) {
      console.error("Erreur serveur Render:", error);
      setChargement(false);
    }
  };

  const ajouterClient = async (e) => {
    e.preventDefault();
    if (!nom) return alert("Le nom est requis");
    try {
      await axios.post(API_URL, { nom, telephone });
      setNom("");
      setTelephone("");
      fetchClients();
      alert("Client enregistré sur le Cloud !");
    } catch (error) {
      alert("Erreur : Impossible de contacter le serveur sur Render. Vérifiez si l'instance est active.");
    }
  };

  const supprimerClient = async (id) => {
    if (window.confirm("Supprimer ce client définitivement ?")) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        fetchClients();
      } catch (error) {
        console.error("Erreur suppression");
      }
    }
  };

  return (
    <div style={{ padding: isMobile ? '15px' : '30px', backgroundColor: '#f9fafb', minHeight: '100vh' }}>
      
      {/* 1. TITRE ET ÉTAT DE CONNEXION */}
      <header style={{ marginBottom: '30px' }}>
        <h2 style={{ fontSize: isMobile ? '20px' : '28px', color: '#111827', margin: 0 }}>
          Tableau de bord CORE NEXUS
        </h2>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '5px' }}>
            <span style={{ height: '10px', width: '10px', backgroundColor: '#10b981', borderRadius: '50%', display: 'inline-block' }}></span>
            <p style={{ color: '#10b981', fontWeight: 'bold', margin: 0 }}>
                Connecté au serveur Cloud (Render)
            </p>
        </div>
      </header>

      {/* 2. LES CARTES DE STATISTIQUES */}
      <div style={{ 
        display: 'flex', 
        flexDirection: isMobile ? 'column' : 'row', 
        gap: '20px', 
        marginBottom: '40px' 
      }}>
        <StatCard label="Recettes" value="8.7M GNF" color="#10b981" />
        <StatCard label="Ventes" value="14" color="#3b82f6" />
        <StatCard label="Dépenses" value="12.4M GNF" color="#f59e0b" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '30px' }}>
        
        {/* 3. FORMULAIRE D'ENREGISTREMENT */}
        <section style={{ background: 'white', padding: '25px', borderRadius: '15px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
          <h3 style={{ marginTop: 0, marginBottom: '20px' }}>Enregistrer un Client</h3>
          <form onSubmit={ajouterClient} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
              <label style={{ fontSize: '14px', color: '#374151' }}>Nom Complet</label>
              <input 
                type="text" 
                value={nom} 
                onChange={(e) => setNom(e.target.value)}
                placeholder="Ex: Thiam Diogo"
                style={{ padding: '12px', borderRadius: '8px', border: '1px solid #d1d5db' }}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
              <label style={{ fontSize: '14px', color: '#374151' }}>Téléphone</label>
              <input 
                type="text" 
                value={telephone} 
                onChange={(e) => setTelephone(e.target.value)}
                placeholder="622 00 00 00"
                style={{ padding: '12px', borderRadius: '8px', border: '1px solid #d1d5db' }}
              />
            </div>
            <button type="submit" style={{ 
              padding: '12px', 
              background: '#111827', 
              color: 'white', 
              border: 'none', 
              borderRadius: '8px', 
              cursor: 'pointer',
              fontWeight: 'bold'
            }}>
              Ajouter à la base de données
            </button>
          </form>
        </section>

        {/* 4. LISTE DES CLIENTS ENREGISTRÉS */}
        <section style={{ background: 'white', padding: '25px', borderRadius: '15px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
          <h3 style={{ marginTop: 0, marginBottom: '20px' }}>Derniers Clients ({clients.length})</h3>
          {chargement ? <p>Chargement des données depuis Render...</p> : (
            <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
              {clients.length === 0 ? <p style={{ color: '#6b7280' }}>Aucun client trouvé.</p> : clients.map(client => (
                <div key={client._id} style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  padding: '12px 0', 
                  borderBottom: '1px solid #f3f4f6' 
                }}>
                  <div>
                    <div style={{ fontWeight: '600', color: '#111827' }}>{client.nom}</div>
                    <div style={{ fontSize: '13px', color: '#6b7280' }}>{client.telephone || "Aucun numéro"}</div>
                  </div>
                  <button 
                    onClick={() => supprimerClient(client._id)}
                    style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer' }}
                  >
                    Supprimer
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>

      </div>
    </div>
  );
};

export default Home;