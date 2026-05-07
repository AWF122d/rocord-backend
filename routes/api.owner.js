const router = require('express').Router();

// GET /api/owner/stats
router.get('/stats', async (req, res) => {
  // TODO: system stats
  res.json({
    uptime: process.uptime(),
    memory: process.memoryUsage()
  });
});

// POST /api/owner/maintenance
router.post('/maintenance', async (req, res) => {
  // TODO: toggle maintenance mode
  res.json({ success: true });
});

// POST /api/owner/refresh-roles
router.post('/refresh-roles', async (req, res) => {
  // TODO: force refresh roles from Roblox/Discord
  res.json({ success: true });
});

// POST /api/owner/clear-cache
router.post('/clear-cache', async (req, res) => {
  res.json({ success: true });
});

// POST /api/owner/restart
router.post('/restart', async (req, res) => {
  // You might trigger a PM2 restart or similar
  res.json({ success: true, message: 'Server restart requested' });
});

module.exports = router;
