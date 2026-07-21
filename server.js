const express = require('express');
const jwt = require('jsonwebtoken');
const app = express();
app.use(express.json());

const JWT_SECRET = 'leaptech_super_secret_key_2026';

const database = {
  orders: [
    { id: 1, tenantId: 'tenant_A', item: 'Server Licenses', price: 1500 },
    { id: 2, tenantId: 'tenant_A', item: 'Cloud Storage', price: 300 },
    { id: 3, tenantId: 'tenant_B', item: 'POS Hardware', price: 2400 }
  ]
};

function authenticateAndExtractTenant(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) return res.status(401).json({ error: 'Access Denied: No Token Provided' });

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ error: 'Invalid Token' });
    req.user = user;
    next();
  });
}

function enforceTenantIsolation(req, res, next) {
  const requestedTenant = req.headers['x-tenant-id'];
  
  if (requestedTenant && requestedTenant !== req.user.tenantId) {
    console.warn(`[SECURITY ALERT] Tenant Violation Attempt! User: ${req.user.username} tried accessing Tenant: ${requestedTenant}`);
    return res.status(403).json({ 
      status: 'BLOCKED',
      error: 'Security Policy Violation: You cannot access data belonging to another tenant.' 
    });
  }
  next();
}

app.get('/api/orders', authenticateAndExtractTenant, enforceTenantIsolation, (req, res) => {
  const userTenant = req.user.tenantId;
  const tenantOrders = database.orders.filter(order => order.tenantId === userTenant);
  
  res.json({
    tenant: userTenant,
    data: tenantOrders
  });
});

app.listen(3000, () => console.log('Multi-Tenant Isolation Demo running on port 3000'));
