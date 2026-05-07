const router = require('express').Router();
const Setting = require('../models/Setting');

// GET /api/settings
router.get('/', async (req, res) => {
  const settings = await Setting.findOne({ ownerDiscordId: req.user.discordId });
  res.json(settings || {});
});

// POST /api/settings
router.post('/', async (req, res) => {
  const payload = {
    ownerDiscordId: req.user.discordId,
    brandingName: req.body.brandingName,
    brandingColor: req.body.brandingColor,
    apiKeys: req.body.apiKeys || {},
    featureToggles: req.body.featureToggles || {
      logs: true,
      chatlogs: true,
      search: true
    }
  };

  const settings = await Setting.findOneAndUpdate(
    { ownerDiscordId: req.user.discordId },
    payload,
    { upsert: true, new: true }
  );

  res.json(settings);
});

// POST /api/settings/reset
router.post('/reset', async (req, res) => {
  await Setting.deleteOne({ ownerDiscordId: req.user.discordId });
  res.json({ success: true });
});

module.exports = router;
