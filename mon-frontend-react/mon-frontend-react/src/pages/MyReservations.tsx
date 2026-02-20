import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// Définition de la structure d'une réservation pour TypeScript
interface Reservation {
  _id: string;
  startDate: string;
  endDate: string;
  totalPrice: number;
  status: string;
  equipment: {
    name: string;
    imageUrl: string;
  };
}

export default function MyReservations() {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    // Vérifier si l'utilisateur est connecté
    const userStr = localStorage.getItem('user');
    if (!userStr) {
      navigate('/login');
      return;
    }

    const user = JSON.parse(userStr);

    // Récupérer les réservations de cet utilisateur spécifique
    fetch(`http://localhost:3000/api/reservations/user/${user.id}`)
      .then(res => res.json())
      .then(data => setReservations(data))
      .catch(err => console.error(err));
  }, [navigate]);

  return (
    <div>
      <h2 style={{ marginBottom: '20px', color: '#2c3e50' }}>Mes Réservations</h2>

      {reservations.length === 0 ? (
        <p>Vous n'avez aucune réservation pour le moment.</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {reservations.map(resa => (
            <div key={resa._id} style={{ 
              display: 'flex', 
              border: '1px solid #ddd', 
              borderRadius: '8px', 
              padding: '15px',
              alignItems: 'center',
              gap: '20px',
              backgroundColor: '#f9f9f9'
            }}>
              <img 
                src={resa.equipment?.imageUrl} 
                alt={resa.equipment?.name} 
                style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: '5px' }}
              />
              <div style={{ flex: 1 }}>
                <h3 style={{ margin: '0 0 10px 0', color: '#2c3e50' }}>{resa.equipment?.name}</h3>
                <p style={{ margin: '5px 0', fontSize: '0.9em', color: '#555' }}>
                  Du : {new Date(resa.startDate).toLocaleDateString()} <br />
                  Au : {new Date(resa.endDate).toLocaleDateString()}
                </p>
                <span style={{ 
                  display: 'inline-block',
                  marginTop: '5px',
                  padding: '4px 8px', 
                  backgroundColor: resa.status === 'confirmée' ? '#2ecc71' : '#95a5a6', 
                  color: 'white', 
                  borderRadius: '4px', 
                  fontSize: '0.8em' 
                }}>
                  Statut : {resa.status}
                </span>
              </div>
              <div style={{ fontSize: '1.5em', fontWeight: 'bold', color: '#2c3e50' }}>
                {resa.totalPrice} €
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}