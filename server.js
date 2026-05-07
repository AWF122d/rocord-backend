const express = require('express');
const session = require('express-session');
const MongoStore = require('connect-mongo');
const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config();

const passport = require('./passport');

const app = express();

// MongoDB
mongoose.connect(process.env.MONGO_URI);

// View engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Static
app.use('/public', express.static(path.join(__dirname, 'public')));

// Body parsing
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Session
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({ mongoUrl: process.env.MONGO_URI })
  })
);

// Passport
app.use(passport.initialize());
app.use(passport.session());

// Routes
app.use('/', require('./routes/index'));
app.use('/auth', require('./routes/auth.discord'));

// Placeholder
app.get('/organizations', (req, res) => {
  if (!req.isAuthenticated()) return res.redirect('/');
  res.send('Organizations page placeholder.');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`RoCord app running on port ${PORT}`));
