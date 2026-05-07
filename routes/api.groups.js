const router = require('express').Router();
const Group = require('../models/Group');

// GET /api/groups
router.get('/', async (req, res) => {
  const groups = await Group.find({ ownerDiscordId: req.user.discordId });
  res.json(groups);
});

// POST /api/groups
router.post('/', async (req, res) => {
  const { robloxGroupId, name, imageUrl, groupOwnerName, customDomain } = req.body;

  const group = await Group.create({
    ownerDiscordId: req.user.discordId,
    robloxGroupId,
    name,
    imageUrl,
    groupOwnerName,
    customDomain
  });

  res.json(group);
});

// PATCH /api/groups/:id
router.patch('/:id', async (req, res) => {
  const group = await Group.findOneAndUpdate(
    { _id: req.params.id, ownerDiscordId: req.user.discordId },
    req.body,
    { new: true }
  );
  res.json(group);
});

// DELETE /api/groups/:id
router.delete('/:id', async (req, res) => {
  await Group.deleteOne({ _id: req.params.id, ownerDiscordId: req.user.discordId });
  res.json({ success: true });
});

module.exports = router;
