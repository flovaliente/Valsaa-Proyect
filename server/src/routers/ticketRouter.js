import { Router } from 'express';
import passport from 'passport';

import ticketController from '../controllers/ticketController.js';
import { authorization } from '../middlewares/auth.js';

const router = Router();

// Los tickets tienen datos de compras: solo el administrador
router.use(passport.authenticate("jwt", { session: false }), authorization(['Admin']));

// Get all tickets
router.get('/', ticketController.getTickets);

// Get ticket by id
router.get('/:tid', ticketController.getTicketById);

// Create ticket
router.post('/', ticketController.createTicket);

export default router;