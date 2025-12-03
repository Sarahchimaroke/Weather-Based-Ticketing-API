const express = require('express');
const { createTicketHandler, listTicketsHandler, getTicketHandler } = require('../controllers/ticketController');

const router = express.Router();

router.post('/', createTicketHandler);
router.get('/', listTicketsHandler);
router.get('/:id', getTicketHandler);

module.exports = router;
