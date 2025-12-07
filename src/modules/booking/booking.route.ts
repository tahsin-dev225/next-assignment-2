import express from 'express';
import { bookingControllers } from './booking.controller';

const router = express.Router();

router.post('/', bookingControllers.createBooking);

router.get('/', bookingControllers.getBooking);

router.get('/:bookingId', bookingControllers.getSingleBooking);

// router.put('/:bookingId', );

router.delete('/:bookingId', bookingControllers.deleteBooking);


export const bookingRoutes = router;