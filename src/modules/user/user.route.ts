import express from 'express';
import { userControllers } from './user.controller';
import auth from '../../middlewere/auth';

const router = express.Router();

router.get('/',auth('admin'), userControllers.getUser);

router.get('/:userId', userControllers.getSingleUser); 

router.put('/:userId', userControllers.UpdateUser);

router.delete('/:userId', auth('admin'), userControllers.deleteUser);


export const userRoutes = router;