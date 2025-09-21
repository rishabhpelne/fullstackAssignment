const mongoose = require('mongoose');

const PersonSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  email: { type: String, required: true },
  mobile: { type: String, required: true }, // validation at route
  state: { type: mongoose.Schema.Types.ObjectId, ref: 'State', required: true },
  city: { type: mongoose.Schema.Types.ObjectId, ref: 'City', required: true }
}, { timestamps: true });

module.exports = mongoose.model('Person', PersonSchema);
