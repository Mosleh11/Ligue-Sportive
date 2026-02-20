import { Request, Response } from 'express';
import Reservation from '../models/reservation.model';
import Equipment from '../models/equipment.model';

// Créer une nouvelle réservation
export const createReservation = async (req: Request, res: Response): Promise<void> => {
  try {
    const { user, equipment, startDate, endDate } = req.body;

    // 1. Vérifier que le matériel existe
    const item = await Equipment.findById(equipment);
    if (!item) {
      res.status(404).json({ message: "Équipement non trouvé" });
      return;
    }

    // 2. Calculer le nombre de jours de location
    const start = new Date(startDate);
    const end = new Date(endDate);
    const days = Math.ceil((end.getTime() - start.getTime()) / (1000 * 3600 * 24));
    
    if (days <= 0) {
      res.status(400).json({ message: "Les dates sont invalides" });
      return;
    }

    // 3. Calculer le prix total
    const totalPrice = days * item.pricePerDay;

    // 4. Enregistrer la réservation
    const newReservation = new Reservation({
      user,
      equipment,
      startDate,
      endDate,
      totalPrice
    });

    const savedReservation = await newReservation.save();
    res.status(201).json(savedReservation);
  } catch (error) {
    res.status(400).json({ message: "Erreur lors de la création de la réservation", error });
  }
};

// Récupérer les réservations d'un utilisateur spécifique
export const getUserReservations = async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = req.params.userId;
    
    // Le .populate('equipment') permet de récupérer les détails du matériel loué, pas juste son ID
    const reservations = await Reservation.find({ user: userId }).populate('equipment');
    
    res.status(200).json(reservations);
  } catch (error) {
    res.status(500).json({ message: "Erreur lors de la récupération des réservations", error });
  }
};
// Récupérer absolument TOUTES les réservations (pour l'admin)
export const getAllReservations = async (req: Request, res: Response): Promise<void> => {
  try {
    const reservations = await Reservation.find()
      .populate('user', 'firstName lastName email') // Récupère les infos de l'utilisateur
      .populate('equipment', 'name'); // Récupère le nom du matériel
    res.status(200).json(reservations);
  } catch (error) {
    res.status(500).json({ message: "Erreur lors de la récupération globale", error });
  }
};