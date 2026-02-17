const { PrismaClient } = require('@prisma/client');
const { v4: uuidv4 } = require('uuid');

const prisma = new PrismaClient();

const services = [
  'Auth Service',
  'Payment Gateway',
  'User API',
  'Notification Service',
  'Search Service',
  'Analytics Engine',
  'CDN',
  'Database Cluster',
  'Load Balancer',
  'Email Service',
  'SMS Service',
  'Chat Service',
  'File Storage',
  'Image Processor',
  'API Gateway'
];

const severities = ['SEV1', 'SEV2', 'SEV3', 'SEV4'];
const statuses = ['OPEN', 'MITIGATED', 'RESOLVED'];

const owners = [
  'John Smith',
  'Jane Doe',
  'Mike Johnson',
  'Sarah Wilson',
  'Tom Brown',
  'Emily Davis',
  'Chris Miller',
  'Lisa Anderson',
  'David Taylor',
  'Amy Moore',
  null,
  null,
  null
];

const titles = [
  'Service unavailable',
  'High latency detected',
  'Memory leak in container',
  'Database connection timeout',
  'SSL certificate expired',
  'API returning 500 errors',
  'Data sync failure',
  'Authentication failures',
  'Payment processing issue',
  'Cache layer down',
  'Disk space critical',
  'CPU spike detected',
  'Network packet loss',
  'DNS resolution failed',
  'Message queue backlog',
  'Rate limit exceeded',
  'Webhook delivery failed',
  'File upload not working',
  'Search index corrupted',
  'Session timeout issue'
];

const summaries = [
  'Multiple users reported unable to access the service. Investigation ongoing.',
  'Performance degradation observed across all endpoints. Team is analyzing logs.',
  'Automated alerts triggered. Initial assessment shows resource exhaustion.',
  'Customer support tickets increasing. Need immediate attention.',
  'Monitoring system detected anomalies. Root cause unclear at this moment.',
  'Third-party dependency issue affecting our service.',
  'Scheduled maintenance caused unexpected side effects.',
  'Recent deployment introduced regressions. Rolling back now.',
  'Capacity planning underestimated traffic. Scaling up resources.',
  'Security scan detected vulnerabilities. Patching in progress.'
];

function randomItem(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomDate(start, end) {
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
}

async function main() {
  console.log('Starting database seeding...');

  // Clear existing data
  await prisma.incident.deleteMany();
  console.log('Cleared existing incidents.');

  const incidents = [];
  const now = new Date();
  const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

  for (let i = 0; i < 200; i++) {
    const createdAt = randomDate(thirtyDaysAgo, now);
    const updatedAt = new Date(createdAt.getTime() + Math.random() * (now.getTime() - createdAt.getTime()));

    incidents.push({
      id: uuidv4(),
      title: `${randomItem(titles)} - ${i + 1}`,
      service: randomItem(services),
      severity: randomItem(severities),
      status: randomItem(statuses),
      owner: randomItem(owners),
      summary: Math.random() > 0.3 ? randomItem(summaries) : null,
      createdAt,
      updatedAt
    });
  }

  await prisma.incident.createMany({
    data: incidents
  });

  console.log(`Seeded ${incidents.length} incidents successfully!`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

