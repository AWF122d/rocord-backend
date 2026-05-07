const router = require('express').Router();
const Role = require('../models/Role');

// GET /api/roles
router.get('/', async (req, res) => {
  const roles = await Role.find({ ownerDiscordId: req.user.discordId });
  res.json(roles);
});

// Owner-only modifications should be enforced at route mount or via middleware
router.post('/', async (req, res) => {
  // create new role
  const role = await Role.create({
    ownerDiscordId: req.user.discordId,
    name: req.body.name,
    rank: req.body.rank,
    permissions: req.body.permissions || []
  });
  res.json(role);
});

module.exports = router;
