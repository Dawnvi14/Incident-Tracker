const express = require('express');
const router = express.Router();
const incidentController = require('../controllers/incidentController');

// POST /api/incidents - Create incident
router.post('/incidents', incidentController.createIncident);

// GET /api/incidents - Get all incidents with pagination, filtering, sorting
router.get('/incidents', incidentController.getIncidents);

// GET /api/services - Get unique services for filter dropdown
router.get('/services', incidentController.getServices);

// GET /api/incidents/:id - Get single incident
router.get('/incidents/:id', incidentController.getIncidentById);

// PATCH /api/incidents/:id - Update incident
router.patch('/incidents/:id', incidentController.updateIncident);

module.exports = router;

