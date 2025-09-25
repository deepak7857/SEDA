const mongoose = require('mongoose');
const { Schema } = mongoose;

const aiModelSchema = new Schema({
  name: { type: String, required: true },

  description: { type: String },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

aiModelSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

export default AImodel=mongoose.models.AIModel || mongoose.model('AIModel', aiModelSchema);

