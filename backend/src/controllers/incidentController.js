const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

// Create a new incident
async function createIncident(req, res) {
  try {
    const { title, service, severity, status, owner, summary } = req.body;

    // Validation
    if (!title || !service || !severity) {
      return res.status(400).json({
        error: 'Validation failed',
        message: 'Title, service, and severity are required fields'
      });
    }

    // Validate severity
    const validSeverities = ['SEV1', 'SEV2', 'SEV3', 'SEV4'];
    if (!validSeverities.includes(severity)) {
      return res.status(400).json({
        error: 'Validation failed',
        message: 'Severity must be one of: SEV1, SEV2, SEV3, SEV4'
      });
    }

    // Validate status if provided
    if (status) {
      const validStatuses = ['OPEN', 'MITIGATED', 'RESOLVED'];
      if (!validStatuses.includes(status)) {
        return res.status(400).json({
          error: 'Validation failed',
          message: 'Status must be one of: OPEN, MITIGATED, RESOLVED'
        });
      }
    }

    const incident = await prisma.incident.create({
      data: {
        title,
        service,
        severity,
        status: status || 'OPEN',
        owner: owner || null,
        summary: summary || null
      }
    });

    res.status(201).json(incident);
  } catch (error) {
    console.error('Error creating incident:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}

// Get all incidents with pagination, filtering, and sorting
async function getIncidents(req, res) {
  try {
    const {
      page = 1,
      limit = 10,
      search,
      service,
      severity,
      status,
      sortBy = 'createdAt',
      sortOrder = 'desc'
    } = req.query;

    const pageNum = parseInt(page) || 1;
    const limitNum = parseInt(limit) || 10;
    const skip = (pageNum - 1) * limitNum;

    // Build where clause
    const where = {};

    // Search in title, service, summary
    if (search) {
      where.OR = [
        { title: { contains: search } },
        { service: { contains: search } },
        { summary: { contains: search } }
      ];
    }

    // Filter by service
    if (service) {
      where.service = service;
    }

    // Filter by severity
    if (severity) {
      where.severity = severity;
    }

    // Filter by status
    if (status) {
      where.status = status;
    }

    // Validate sortBy field
    const validSortFields = ['createdAt', 'updatedAt', 'title', 'severity', 'service', 'status'];
    const sortField = validSortFields.includes(sortBy) ? sortBy : 'createdAt';
    const order = sortOrder === 'asc' ? 'asc' : 'desc';

    // Get total count
    const total = await prisma.incident.count({ where });

    // Get paginated results
    const incidents = await prisma.incident.findMany({
      where,
      skip,
      take: limitNum,
      orderBy: {
        [sortField]: order
      }
    });

    res.json({
      data: incidents,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        totalPages: Math.ceil(total / limitNum)
      }
    });
  } catch (error) {
    console.error('Error fetching incidents:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}

// Get single incident by ID
async function getIncidentById(req, res) {
  try {
    const { id } = req.params;

    const incident = await prisma.incident.findUnique({
      where: { id }
    });

    if (!incident) {
      return res.status(404).json({ error: 'Incident not found' });
    }

    res.json(incident);
  } catch (error) {
    console.error('Error fetching incident:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}

// Update incident
async function updateIncident(req, res) {
  try {
    const { id } = req.params;
    const { title, service, severity, status, owner, summary } = req.body;

    // Check if incident exists
    const existingIncident = await prisma.incident.findUnique({
      where: { id }
    });

    if (!existingIncident) {
      return res.status(404).json({ error: 'Incident not found' });
    }

    // Validate severity if provided
    if (severity) {
      const validSeverities = ['SEV1', 'SEV2', 'SEV3', 'SEV4'];
      if (!validSeverities.includes(severity)) {
        return res.status(400).json({
          error: 'Validation failed',
          message: 'Severity must be one of: SEV1, SEV2, SEV3, SEV4'
        });
      }
    }

    // Validate status if provided
    if (status) {
      const validStatuses = ['OPEN', 'MITIGATED', 'RESOLVED'];
      if (!validStatuses.includes(status)) {
        return res.status(400).json({
          error: 'Validation failed',
          message: 'Status must be one of: OPEN, MITIGATED, RESOLVED'
        });
      }
    }

    const incident = await prisma.incident.update({
      where: { id },
      data: {
        ...(title && { title }),
        ...(service && { service }),
        ...(severity && { severity }),
        ...(status && { status }),
        ...(owner !== undefined && { owner }),
        ...(summary !== undefined && { summary })
      }
    });

    res.json(incident);
  } catch (error) {
    console.error('Error updating incident:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}

// Get unique services for filter dropdown
async function getServices(req, res) {
  try {
    const services = await prisma.incident.findMany({
      select: { service: true },
      distinct: ['service'],
      orderBy: { service: 'asc' }
    });

    res.json(services.map(s => s.service));
  } catch (error) {
    console.error('Error fetching services:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}

module.exports = {
  createIncident,
  getIncidents,
  getIncidentById,
  updateIncident,
  getServices
};

