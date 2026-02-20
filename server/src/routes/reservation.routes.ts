import { Router } from 'express';
// On ajoute getAllReservations dans les accolades
import { createReservation, getUserReservations, getAllReservations } from '../controllers/reservation.controller';

const router = Router();

// Route pour voir TOUTES les locations (GET - Pour l'admin)
router.get('/', getAllReservations);

// Route pour créer une location (POST)
router.post('/', createReservation);

// Route pour voir les locations d'un adhérent (GET)
// On attend l'ID de l'utilisateur dans l'URL
router.get('/user/:userId', getUserReservations);

export default router;