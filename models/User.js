const mongoose = require('mongoose');

const robloxAccountSchema = new mongoose.Schema(
  {
    userId: String,
    username: String,
    avatar: String
  },
  { _id: false }
);

const userSchema = new mongoose.Schema(
  {
    discordId: { type: String, required: true, unique: true },
    username: String,
    avatar: String,
    email: String,
    robloxAccounts: [robloxAccountSchema],
    selectedRobloxAccount: robloxAccountSchema,
    isOwner: { type: Boolean, default: false }
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);
