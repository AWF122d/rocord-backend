const mongoose = require('mongoose');

const roleSchema = new mongoose.Schema(
  {
    ownerDiscordId: { type: String, required: true },
    name: String,
    rank: Number,
    permissions: [String] // e.g. ['VIEW_LOGS', 'EDIT_ROLES']
  },
  { timestamps: true }
);

module.exports = mongoose.model('Role', roleSchema);
