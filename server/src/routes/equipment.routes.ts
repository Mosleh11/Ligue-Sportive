import { Router } from 'express';
import { getAllEquipment, addEquipment, updateEquipment, deleteEquipment } from '../controllers/equipment.controller';

const router = Router();

router.get('/', getAllEquipment);
router.post('/', addEquipment);
router.put('/:id', updateEquipment);
router.delete('/:id', deleteEquipment);

export default router;