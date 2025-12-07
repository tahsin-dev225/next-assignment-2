import express from 'express';
import { vehicleController } from './vehicle.controller';
import auth from '../../middlewere/auth';

const router = express.Router();

router.post('/',auth('admin'), vehicleController.createVehicle);

router.get('/', vehicleController.getVehicles);

router.get('/:vehicleId', vehicleController.getSingleVehicle);

router.put('/:vehicleId',auth('admin'), vehicleController.UpdateVehicle);

router.delete('/:vehicleId',auth('admin'), vehicleController.deleteVehicle);


export const vehicleRoutes = router;