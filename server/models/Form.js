const mongoose = require('mongoose');

const fieldSchema = new mongoose.Schema({
  id: { type: String, required: true },
  label: { type: String, required: true },
  type: {
    type: String,
    required: true,
    enum: ['text', 'textarea', 'number', 'email', 'dropdown', 'checkbox', 'radio', 'date'],
  },
  placeholder: { type: String, default: '' },
  required: { type: Boolean, default: false },
  options: [{ type: String }],
}, { _id: false });

const styleSchema = new mongoose.Schema({
  backgroundColor: { type: String, default: '#ffffff' },
  primaryColor: { type: String, default: '#6366f1' },
  fontFamily: { type: String, default: 'Inter' },
  borderRadius: { type: String, default: '8' },
  labelColor: { type: String, default: '#1f2937' },
}, { _id: false });

const formSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, default: 'Untitled Form' },
    description: { type: String, default: '' },
    fields: [fieldSchema],
    style: { type: styleSchema, default: () => ({}) },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Form', formSchema);
