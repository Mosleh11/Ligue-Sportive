import { Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import Catalogue from './pages/Catalogue';
import Register from './pages/Register';
import Login from './pages/Login';
import MyReservations from './pages/MyReservations';
import AddEquipment from './pages/AddEquipment';
import AdminDashboard from './pages/AdminDashboard';

function App() {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState<{ firstName: string, role: string } | null>(null);

  useEffect(() => {
    // Vérifier le stockage local à chaque changement d'URL
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      setUser(null);
    }
  }, [location]);

  const handleLogout = () => {
    // Vider le stockage et rediriger vers la connexion
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    navigate('/login');
  };

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', margin: 0, padding: 0 }}>
      {/* Barre de navigation dynamique */}
      <nav style={{ 
        backgroundColor: '#2c3e50', 
        padding: '15px 30px', 
        display: 'flex', 
        justifyContent: 'space-between',
        color: 'white'
      }}>
        <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
          Ligue Sportive d'Auvergne
        </div>
        
        <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
          {/* Le lien accueil s'adapte au rôle */}
          <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>
            {user?.role === 'admin' ? 'Tableau de Bord' : 'Catalogue'}
          </Link>
          
          {/* Affichage conditionnel selon si l'utilisateur est connecté ou non */}
          {user ? (
            <>
              {/* Ce lien ne s'affiche que si l'utilisateur est admin */}
              {user.role === 'admin' && (
                <Link to="/ajouter-materiel" style={{ color: '#2ecc71', textDecoration: 'none', fontWeight: 'bold' }}>+ Ajouter Matériel</Link>
              )}
              
              {/* Ce lien ne s'affiche que si l'utilisateur est adhérent */}
              {user.role === 'adhérent' && (
                <Link to="/mes-reservations" style={{ color: 'white', textDecoration: 'none' }}>Mes Réservations</Link>
              )}
              
              <span style={{ color: '#f1c40f' }}>Bonjour, {user.firstName}</span>

              <button 
                onClick={handleLogout}
                style={{ 
                  backgroundColor: 'transparent', 
                  color: 'white', 
                  border: '1px solid white', 
                  padding: '5px 10px', 
                  borderRadius: '5px', 
                  cursor: 'pointer' 
                }}
              >
                Déconnexion
              </button>
            </>
          ) : (
            <>
              <Link to="/login" style={{ color: 'white', textDecoration: 'none' }}>Connexion</Link>
              <Link to="/register" style={{ color: 'white', textDecoration: 'none', backgroundColor: '#e74c3c', padding: '8px 15px', borderRadius: '5px' }}>Inscription</Link>
            </>
          )}
        </div>
      </nav>

      {/* Zone des pages */}
      <main style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
        <Routes>
          <Route path="/" element={user?.role === 'admin' ? <AdminDashboard /> : <Catalogue />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/mes-reservations" element={<MyReservations />} />
          <Route path="/ajouter-materiel" element={<AddEquipment />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;