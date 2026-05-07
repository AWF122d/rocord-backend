const mongoose = require('mongoose');

const settingSchema = new mongoose.Schema(
  {
    ownerDiscordId: { type: String, required: true, unique: true },
    brandingName: { type: String, default: 'RoCord' },
    brandingColor: { type: String, default: '#8b5cf6' }, // purple glow
    apiKeys: {
      type: Object,
      default: {}
    },
    featureToggles: {
      logs: { type: Boolean, default: true },
      chatlogs: { type: Boolean, default: true },
      search: { type: Boolean, default: true }
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Setting', settingSchema);
