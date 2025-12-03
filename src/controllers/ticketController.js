const { createTicket, getAllTickets, getTicketById } = require('../services/ticketService');

const createTicketHandler = async (req, res) => {
  try {
    const ticket = await createTicket(req.body);
    res.status(201).json(ticket);
  } catch (error) {
    console.error('Error creating ticket:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const listTicketsHandler = async (req, res) => {
  try {
    const tickets = await getAllTickets();
    res.json(tickets);
  } catch (error) {
    console.error('Error listing tickets:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const getTicketHandler = async (req, res) => {
  try {
    const ticket = await getTicketById(req.params.id);
    if (!ticket) {
      return res.status(404).json({ error: 'Ticket not found' });
    }
    res.json(ticket);
  } catch (error) {
    console.error('Error getting ticket:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = { createTicketHandler, listTicketsHandler, getTicketHandler };
