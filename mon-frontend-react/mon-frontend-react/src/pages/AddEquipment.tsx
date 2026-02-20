import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AddEquipment() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    description: '',
    pricePerDay: 0,
    stock: 1,
    imageUrl: ''
  });
  const [message, setMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const response = await fetch('http://localhost:3000/api/equipment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Erreur lors de l\'ajout du matériel');
      }

      setMessage('Matériel ajouté avec succès au catalogue !');
      // On vide le formulaire
      setFormData({ name: '', category: '', description: '', pricePerDay: 0, stock: 1, imageUrl: '' });
      
      // Optionnel : rediriger vers le catalogue après 2 secondes
      setTimeout(() => navigate('/'), 2000);

    } catch (err: any) {
      setMessage(err.message);
    }
  };

  return (
    <div style={{ maxWidth: '600px', margin: '20px auto', padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }}>
      <h2 style={{ textAlign: 'center', color: '#2c3e50' }}>Ajouter un nouvel équipement</h2>
      
      {message && (
        <div style={{ padding: '10px', backgroundColor: message.includes('succès') ? '#d4edda' : '#f8d7da', color: message.includes('succès') ? '#155724' : '#721c24', marginBottom: '15px', borderRadius: '5px', textAlign: 'center' }}>
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <div>
          <label style={{ display: 'block', marginBottom: '5px' }}>Nom de l'équipement</label>
          <input type="text" name="name" value={formData.name} onChange={handleChange} required style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }} />
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: '5px' }}>Catégorie</label>
          <input type="text" name="category" value={formData.category} onChange={handleChange} required style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }} />
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: '5px' }}>Description</label>
          <textarea name="description" value={formData.description} onChange={handleChange} required rows={3} style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }} />
        </div>
        <div style={{ display: 'flex', gap: '15px' }}>
          <div style={{ flex: 1 }}>
            <label style={{ display: 'block', marginBottom: '5px' }}>Prix par jour (€)</label>
            <input type="number" name="pricePerDay" value={formData.pricePerDay} onChange={handleChange} required min="1" style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }} />
          </div>
          <div style={{ flex: 1 }}>
            <label style={{ display: 'block', marginBottom: '5px' }}>Stock disponible</label>
            <input type="number" name="stock" value={formData.stock} onChange={handleChange} required min="1" style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }} />
          </div>
        </div>
        <div>
          <label style={{ display: 'block', marginBottom: '5px' }}>URL de l'image (Lien internet)</label>
          <input type="text" name="imageUrl" value={formData.imageUrl} onChange={handleChange} required style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }} />
        </div>
        
        <button type="submit" style={{ backgroundColor: '#2ecc71', color: 'white', padding: '10px', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '16px', marginTop: '10px' }}>
          Ajouter au catalogue
        </button>
      </form>
    </div>
  );
}