import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

interface Equipment {
  _id: string;
  name: string;
  category: string;
  description: string;
  pricePerDay: number;
  stock: number;
  imageUrl: string;
  isAvailable: boolean;
}

export default function Catalogue() {
  const [equipments, setEquipments] = useState<Equipment[]>([]);
  
  // Nouveaux états pour la recherche et le filtre
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  // États pour gérer la réservation
  const [selectedItem, setSelectedItem] = useState<string | null>(null);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [message, setMessage] = useState('');
  
  const navigate = useNavigate();

  // Cette fonction s'exécute à chaque fois que la recherche ou la catégorie change
  useEffect(() => {
    let url = 'http://localhost:3000/api/equipment';
    const params = new URLSearchParams();
    
    if (searchTerm) params.append('search', searchTerm);
    if (selectedCategory) params.append('category', selectedCategory);
    
    if (params.toString()) {
      url += `?${params.toString()}`;
    }

    fetch(url)
      .then(res => res.json())
      .then(data => setEquipments(data))
      .catch(err => console.error(err));
  }, [searchTerm, selectedCategory]);

  const handleReserveClick = (itemId: string) => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }
    setSelectedItem(itemId);
    setMessage('');
  };

  const submitReservation = async (itemId: string) => {
    const userStr = localStorage.getItem('user');
    if (!userStr) return;

    const user = JSON.parse(userStr);

    try {
      const response = await fetch('http://localhost:3000/api/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user: user.id,
          equipment: itemId,
          startDate,
          endDate
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Erreur lors de la réservation');
      }

      setMessage('Réservation confirmée avec succès !');
      setSelectedItem(null);
      setStartDate('');
      setEndDate('');
      
    } catch (err: any) {
      setMessage(err.message);
    }
  };

  return (
    <div>
      <h2 style={{ marginBottom: '20px', color: '#2c3e50' }}>Catalogue du Matériel</h2>
      
      {/* Barre de recherche et filtres */}
      <div style={{ display: 'flex', gap: '15px', marginBottom: '30px', backgroundColor: '#f9f9f9', padding: '15px', borderRadius: '8px', border: '1px solid #ddd' }}>
        <input 
          type="text" 
          placeholder="Rechercher un équipement..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ flex: 2, padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
        />
        <select 
          value={selectedCategory} 
          onChange={(e) => setSelectedCategory(e.target.value)}
          style={{ flex: 1, padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
        >
          <option value="">Toutes les catégories</option>
          <option value="Football">Football</option>
          <option value="Tennis">Tennis</option>
          <option value="Cyclisme">Cyclisme</option>
          <option value="Musculation">Musculation</option>
          <option value="Tennis de table">Tennis de table</option>
        </select>
      </div>

      {message && (
        <div style={{ padding: '10px', backgroundColor: '#d4edda', color: '#155724', marginBottom: '20px', borderRadius: '5px' }}>
          {message}
        </div>
      )}

      {/* Affichage des équipements */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
        {equipments.length === 0 ? (
          <p>Aucun équipement ne correspond à votre recherche.</p>
        ) : (
          equipments.map(item => (
            <div key={item._id} style={{ border: '1px solid #ddd', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
              <img src={item.imageUrl} alt={item.name} style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
              
              <div style={{ padding: '15px' }}>
                <h3 style={{ margin: '0 0 10px 0', color: '#2c3e50' }}>{item.name}</h3>
                <span style={{ backgroundColor: '#3498db', color: 'white', padding: '4px 8px', borderRadius: '4px', fontSize: '0.8em' }}>{item.category}</span>
                <p style={{ color: '#666', fontSize: '0.9em', marginTop: '10px' }}>{item.description}</p>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '15px', paddingTop: '15px', borderTop: '1px solid #eee' }}>
                  <span style={{ fontWeight: 'bold', fontSize: '1.2em' }}>{item.pricePerDay}€ / jour</span>
                  
                  {item.isAvailable && selectedItem !== item._id && (
                    <button 
                      onClick={() => handleReserveClick(item._id)}
                      style={{ backgroundColor: '#2ecc71', color: 'white', border: 'none', padding: '8px 15px', borderRadius: '5px', cursor: 'pointer' }}
                    >
                      Réserver
                    </button>
                  )}
                </div>

                {selectedItem === item._id && (
                  <div style={{ marginTop: '15px', padding: '10px', backgroundColor: '#f9f9f9', border: '1px solid #ddd', borderRadius: '5px' }}>
                    <div style={{ marginBottom: '10px' }}>
                      <label style={{ display: 'block', fontSize: '0.9em' }}>Date de début :</label>
                      <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} style={{ width: '100%', padding: '5px' }} />
                    </div>
                    <div style={{ marginBottom: '10px' }}>
                      <label style={{ display: 'block', fontSize: '0.9em' }}>Date de fin :</label>
                      <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} style={{ width: '100%', padding: '5px' }} />
                    </div>
                    <div style={{ display: 'flex', gap: '10px' }}>
                      <button 
                        onClick={() => submitReservation(item._id)}
                        style={{ backgroundColor: '#3498db', color: 'white', border: 'none', padding: '8px', borderRadius: '4px', cursor: 'pointer', flex: 1 }}
                      >
                        Valider
                      </button>
                      <button 
                        onClick={() => setSelectedItem(null)}
                        style={{ backgroundColor: '#95a5a6', color: 'white', border: 'none', padding: '8px', borderRadius: '4px', cursor: 'pointer' }}
                      >
                        Annuler
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}