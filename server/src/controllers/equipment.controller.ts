import { Request, Response } from 'express';
import Equipment from '../models/equipment.model';

export const getAllEquipment = async (req: Request, res: Response): Promise<void> => {
  try {
    const { category, search } = req.query;
    let query: any = {};

    if (category) query.category = category;
    if (search) query.name = { $regex: search as string, $options: 'i' };

    const items = await Equipment.find(query);
    res.status(200).json(items);
  } catch (error) {
    res.status(500).json({ message: "Erreur lors de la récupération du catalogue", error });
  }
};

export const addEquipment = async (req: Request, res: Response): Promise<void> => {
  try {
    const newItem = new Equipment(req.body);
    const savedItem = await newItem.save();
    res.status(201).json(savedItem);
  } catch (error) {
    res.status(400).json({ message: "Erreur lors de l'ajout du matériel", error });
  }
};
// Mettre à jour un équipement
export const updateEquipment = async (req: Request, res: Response): Promise<void> => {
  try {
    const updatedItem = await Equipment.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.status(200).json(updatedItem);
  } catch (error) {
    res.status(400).json({ message: "Erreur lors de la mise à jour", error });
  }
};

// Supprimer un équipement
export const deleteEquipment = async (req: Request, res: Response): Promise<void> => {
  try {
    await Equipment.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Équipement supprimé" });
  } catch (error) {
    res.status(400).json({ message: "Erreur lors de la suppression", error });
  }
};