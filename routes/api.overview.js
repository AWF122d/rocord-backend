const router = require('express').Router();

// GET /api/overview
router.get('/', async (req, res) => {
  // TODO: pull from your backend / Roblox / logs DB
  res.json({
    recentLogs: [], // last N logs
    playersInGame: 0,
    totalLogs: 0,
    logsToday: 0
  });
});

module.exports = router;
