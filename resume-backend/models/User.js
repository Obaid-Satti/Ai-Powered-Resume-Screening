const mongoose = require('mongoose');
const AutoIncrement = require('mongoose-sequence')(mongoose);

const userSchema = new mongoose.Schema({
  userId: { type: Number, unique: true }, // auto increment field

  email: {
    type: String,
    required: true,
    unique: true, 
  },

  password: {
    type: String,
    required: true,
  },

  plan: {
    type: String,
    enum: ["free", "premium"],
    default: "free"
  },

  planType: {
    type: String,
    enum: ["monthly", "yearly", null],
    default: null
  },

  planStart: { type: Date, default: null },
  planEnd: { type: Date, default: null }

}, { timestamps: true });

userSchema.plugin(AutoIncrement, { inc_field: 'userId' });

module.exports = mongoose.model('User', userSchema);
