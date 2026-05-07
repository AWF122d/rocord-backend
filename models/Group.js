const mongoose = require('mongoose');

const groupSchema = new mongoose.Schema(
  {
    ownerDiscordId: { type: String, required: true },
    robloxGroupId: { type: String, required: true },
    name: String,
    imageUrl: String,
    groupOwnerName: String,
    customDomain: String,
    premiumUntil: Date, // premium £10/mo converted in billing layer
    freePremium: { type: Boolean, default: false } // manual free access
  },
  { timestamps: true }
);

groupSchema.virtual('hasPremium').get(function () {
  if (this.freePremium) return true;
  if (!this.premiumUntil) return false;
  return this.premiumUntil > new Date();
});

module.exports = mongoose.model('Group', groupSchema);
