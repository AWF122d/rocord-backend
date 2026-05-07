const router = require('express').Router();

// GET /api/search?username=...
router.get('/', async (req, res) => {
  const { username } = req.query;
  if (!username) return res.status(400).json({ error: 'username required' });

  // TODO: call Roblox API / your service
  res.json({
    username,
    userId: '123456',
    avatar: 'https://tr.rbxcdn.com/example',
    rank: 'Admin',
    onlineStatus: 'Online',
    serverId: 'abcd-1234',
    joinTime: new Date().toISOString()
  });
});

module.exports = router;
