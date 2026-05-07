const router = require('express').Router();

// GET /api/logs/:userId
router.get('/:userId', async (req, res) => {
  const { userId } = req.params;
  // TODO: fetch logs from DB
  res.json({ userId, logs: [] });
});

// POST /api/logs/:logId/classify
router.post('/:logId/classify', async (req, res) => {
  // TODO: classify log
  res.json({ success: true });
});

// POST /api/logs/:logId/unclassify
router.post('/:logId/unclassify', async (req, res) => {
  res.json({ success: true });
});

// POST /api/logs/:logId/lock
router.post('/:logId/lock', async (req, res) => {
  res.json({ success: true });
});

// POST /api/logs/:logId/unlock
router.post('/:logId/unlock', async (req, res) => {
  res.json({ success: true });
});

// POST /api/logs/:logId/revert
router.post('/:logId/revert', async (req, res) => {
  res.json({ success: true });
});

// POST /api/logs/:logId/unrevert
router.post('/:logId/unrevert', async (req, res) => {
  res.json({ success: true });
});

module.exports = router;
