import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('users');
  
  // Listes de données
  const [users, setUsers] = useState<any[]>([]);
  const [equipments, setEquipments] = useState<any[]>([]);
  const [reservations, setReservations] = useState<any[]>([]);
  
  // États pour la modification (Update)
  const [editingUser, setEditingUser] = useState<any>(null);
  const [editingEquipment, setEditingEquipment] = useState<any>(null);

  const navigate = useNavigate();

  useEffect(() => {
    const userStr = localStorage.getItem('user');
    if (!userStr) {
      navigate('/login');
      return;
    }
    const user = JSON.parse(userStr);
    if (user.role !== 'admin') {
      navigate('/');
      return;
    }

    fetchData();
  }, [navigate]);

  const fetchData = async () => {
    try {
      const [usersRes, equipRes, resRes] = await Promise.all([
        fetch('http://localhost:3000/api/users'),
        fetch('http://localhost:3000/api/equipment'),
        fetch('http://localhost:3000/api/reservations')
      ]);

      setUsers(await usersRes.json());
      setEquipments(await equipRes.json());
      setReservations(await resRes.json());
    } catch (error) {
      console.error("Erreur lors du chargement des données", error);
    }
  };

  // --- ACTIONS UTILISATEURS ---
  const deleteUser = async (id: string) => {
    if (!window.confirm("Voulez-vous vraiment supprimer cet utilisateur ?")) return;
    try {
      await fetch(`http://localhost:3000/api/users/${id}`, { method: 'DELETE' });
      setUsers(users.filter(u => u._id !== id));
    } catch (error) {
      console.error(error);
    }
  };

  const submitEditUser = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch(`http://localhost:3000/api/users/${editingUser._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingUser)
      });
      const updated = await res.json();
      setUsers(users.map(u => u._id === updated._id ? updated : u));
      setEditingUser(null); // Ferme le formulaire
    } catch (error) {
      console.error(error);
    }
  };

  // --- ACTIONS MATÉRIEL ---
  const deleteEquipment = async (id: string) => {
    if (!window.confirm("Voulez-vous vraiment supprimer cet équipement ?")) return;
    try {
      await fetch(`http://localhost:3000/api/equipment/${id}`, { method: 'DELETE' });
      setEquipments(equipments.filter(eq => eq._id !== id));
    } catch (error) {
      console.error(error);
    }
  };

  const submitEditEquipment = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch(`http://localhost:3000/api/equipment/${editingEquipment._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingEquipment)
      });
      const updated = await res.json();
      setEquipments(equipments.map(eq => eq._id === updated._id ? updated : eq));
      setEditingEquipment(null); // Ferme le formulaire
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <h2 style={{ color: '#2c3e50', marginBottom: '20px' }}>Tableau de Bord Administrateur</h2>

      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <button onClick={() => { setActiveTab('users'); setEditingUser(null); }} style={getTabStyle(activeTab === 'users')}>Utilisateurs</button>
        <button onClick={() => { setActiveTab('equipments'); setEditingEquipment(null); }} style={getTabStyle(activeTab === 'equipments')}>Matériel</button>
        <button onClick={() => setActiveTab('reservations')} style={getTabStyle(activeTab === 'reservations')}>Réservations globales</button>
      </div>

      {/* --- ONGLET UTILISATEURS --- */}
      {activeTab === 'users' && (
        editingUser ? (
          <form onSubmit={submitEditUser} style={formStyle}>
            <h3>Modifier l'utilisateur</h3>
            <input type="text" value={editingUser.firstName} onChange={e => setEditingUser({...editingUser, firstName: e.target.value})} style={inputStyle} required />
            <input type="text" value={editingUser.lastName} onChange={e => setEditingUser({...editingUser, lastName: e.target.value})} style={inputStyle} required />
            <select value={editingUser.role} onChange={e => setEditingUser({...editingUser, role: e.target.value})} style={inputStyle}>
              <option value="adhérent">Adhérent</option>
              <option value="admin">Administrateur</option>
            </select>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button type="submit" style={btnSuccess}>Valider</button>
              <button type="button" onClick={() => setEditingUser(null)} style={btnCancel}>Annuler</button>
            </div>
          </form>
        ) : (
          <table style={tableStyle}>
            <thead>
              <tr><th>Nom</th><th>Email</th><th>Rôle</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u._id}>
                  <td>{u.firstName} {u.lastName}</td>
                  <td>{u.email}</td>
                  <td>{u.role}</td>
                  <td style={{ display: 'flex', gap: '10px' }}>
                    <button onClick={() => setEditingUser(u)} style={btnEdit}>Modifier</button>
                    <button onClick={() => deleteUser(u._id)} style={btnDelete}>Supprimer</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )
      )}

      {/* --- ONGLET MATÉRIEL --- */}
      {activeTab === 'equipments' && (
        editingEquipment ? (
          <form onSubmit={submitEditEquipment} style={formStyle}>
            <h3>Modifier l'équipement</h3>
            <label>Nom</label>
            <input type="text" value={editingEquipment.name} onChange={e => setEditingEquipment({...editingEquipment, name: e.target.value})} style={inputStyle} required />
            <label>Catégorie</label>
            <input type="text" value={editingEquipment.category} onChange={e => setEditingEquipment({...editingEquipment, category: e.target.value})} style={inputStyle} required />
            <label>Prix par jour (€)</label>
            <input type="number" value={editingEquipment.pricePerDay} onChange={e => setEditingEquipment({...editingEquipment, pricePerDay: Number(e.target.value)})} style={inputStyle} required />
            <label>Stock</label>
            <input type="number" value={editingEquipment.stock} onChange={e => setEditingEquipment({...editingEquipment, stock: Number(e.target.value)})} style={inputStyle} required />
            <div style={{ display: 'flex', gap: '10px' }}>
              <button type="submit" style={btnSuccess}>Valider</button>
              <button type="button" onClick={() => setEditingEquipment(null)} style={btnCancel}>Annuler</button>
            </div>
          </form>
        ) : (
          <table style={tableStyle}>
            <thead>
              <tr><th>Image</th><th>Nom</th><th>Stock</th><th>Prix/J</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {equipments.map(e => (
                <tr key={e._id}>
                  <td><img src={e.imageUrl} alt={e.name} style={{ width: '50px', height: '50px', objectFit: 'cover' }} /></td>
                  <td>{e.name}</td>
                  <td>{e.stock}</td>
                  <td>{e.pricePerDay} €</td>
                  <td style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <button onClick={() => setEditingEquipment(e)} style={btnEdit}>Modifier</button>
                    <button onClick={() => deleteEquipment(e._id)} style={btnDelete}>Supprimer</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )
      )}

      {/* --- ONGLET RÉSERVATIONS --- */}
      {activeTab === 'reservations' && (
        <table style={tableStyle}>
          <thead>
            <tr><th>Utilisateur</th><th>Matériel</th><th>Dates</th><th>Prix Total</th><th>Statut</th></tr>
          </thead>
          <tbody>
            {reservations.map(r => (
              <tr key={r._id}>
                <td>{r.user?.firstName} {r.user?.lastName}</td>
                <td>{r.equipment?.name}</td>
                <td>Du {new Date(r.startDate).toLocaleDateString()} au {new Date(r.endDate).toLocaleDateString()}</td>
                <td>{r.totalPrice} €</td>
                <td>{r.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

// --- STYLES ---
const getTabStyle = (isActive: boolean) => ({
  padding: '10px 20px',
  cursor: 'pointer',
  backgroundColor: isActive ? '#3498db' : '#ecf0f1',
  color: isActive ? 'white' : '#2c3e50',
  border: 'none',
  borderRadius: '5px',
  fontWeight: 'bold' as const
});

const tableStyle = { width: '100%', borderCollapse: 'collapse' as const, textAlign: 'left' as const };
const formStyle = { display: 'flex', flexDirection: 'column' as const, gap: '10px', maxWidth: '400px', padding: '20px', border: '1px solid #ddd', borderRadius: '8px' };
const inputStyle = { padding: '8px', borderRadius: '4px', border: '1px solid #ccc' };

const btnDelete = { backgroundColor: '#e74c3c', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '3px', cursor: 'pointer' };
const btnEdit = { backgroundColor: '#f39c12', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '3px', cursor: 'pointer' };
const btnSuccess = { backgroundColor: '#2ecc71', color: 'white', border: 'none', padding: '8px 15px', borderRadius: '3px', cursor: 'pointer', flex: 1 };
const btnCancel = { backgroundColor: '#95a5a6', color: 'white', border: 'none', padding: '8px 15px', borderRadius: '3px', cursor: 'pointer', flex: 1 };