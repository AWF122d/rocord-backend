const router = require('express').Router();

router.get('/', (req, res) => {
  if (!req.isAuthenticated()) {
    return res.render('login', { title: "RoCord – Login" });
  }

  const user = req.user;

  if (!user.robloxAccounts || user.robloxAccounts.length === 0) {
    return res.render('select_account', {
      title: "Select Roblox Account",
      user,
      accounts: []
    });
  }

  if (!user.selectedRobloxAccount) {
    return res.render('select_account', {
      title: "Select Roblox Account",
      user,
      accounts: user.robloxAccounts
    });
  }

  return res.redirect('/organizations');
});

module.exports = router;
