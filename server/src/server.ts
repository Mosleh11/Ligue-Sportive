import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import authRoutes from './routes/auth.routes';
import equipmentRoutes from './routes/equipment.routes';
import reservationRoutes from './routes/reservation.routes';
import userRoutes from './routes/user.routes';

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

const MONGO_URI = "mongodb+srv://moslehmohammed320_db_user:k3rigB6zQvVWKlVb@mernstarter.dupmppf.mongodb.net/test?appName=MernStarter"; 

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log("Connecté à la base de données de la Ligue Sportive");
  })
  .catch((error) => {
    console.error("Erreur de connexion à MongoDB :", error);
  });

app.use('/api/auth', authRoutes);
app.use('/api/equipment', equipmentRoutes);
app.use('/api/reservations', reservationRoutes);
app.use('/api/users', userRoutes);

app.get('/', (req, res) => {
  res.send("API Ligue Sportive opérationnelle");
});

app.listen(PORT, () => {
  console.log(`Serveur démarré sur : http://localhost:${PORT}`);
});