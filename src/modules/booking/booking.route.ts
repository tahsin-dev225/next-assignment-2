import express from 'express';
import { bookingControllers } from './booking.controller';
import auth from '../../middlewere/auth';

const router = express.Router();

router.post('/', bookingControllers.createBooking);

router.get('/',auth('admin'), bookingControllers.getBooking);

router.get('/:bookingId', bookingControllers.getSingleBooking);

router.put('/:bookingId', bookingControllers.UpdateBooking); 

router.delete('/:bookingId',auth('admin'), bookingControllers.deleteBooking);


export const bookingRoutes = router;