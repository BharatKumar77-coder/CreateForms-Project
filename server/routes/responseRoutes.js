const express = require('express');
const router = express.Router();
const Response = require('../models/Response');
const Form = require('../models/Form');

// Submit a response
router.post('/:formId', async (req, res) => {
  try {
    const form = await Form.findById(req.params.formId);
    if (!form) return res.status(404).json({ error: 'Form not found' });

    const response = new Response({
      formId: req.params.formId,
      answers: req.body.answers,
    });
    const saved = await response.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get all responses for a form
router.get('/:formId', async (req, res) => {
  try {
    const responses = await Response.find({ formId: req.params.formId }).sort({
      createdAt: -1,
    });
    res.json(responses);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Download responses as CSV
router.get('/:formId/download', async (req, res) => {
  try {
    const form = await Form.findById(req.params.formId);
    if (!form) return res.status(404).json({ error: 'Form not found' });

    const responses = await Response.find({ formId: req.params.formId }).sort({
      createdAt: -1,
    });

    if (responses.length === 0) {
      return res.status(404).json({ error: 'No responses to download' });
    }

    // Build CSV manually for reliable output
    const fieldLabels = form.fields.map((f) => f.label);
    const headers = ['Submitted At', ...fieldLabels];

    const escapeCSV = (val) => {
      const str = val === undefined || val === null ? '' : String(val);
      if (str.includes(',') || str.includes('"') || str.includes('\n')) {
        return `"${str.replace(/"/g, '""')}"`;
      }
      return str;
    };

    const rows = responses.map((r) => {
      const answersObj =
        r.answers instanceof Map ? Object.fromEntries(r.answers) : r.answers;
      const values = fieldLabels.map((label) => {
        const val = answersObj[label];
        if (Array.isArray(val)) return val.join('; ');
        return val;
      });
      return [r.createdAt.toISOString(), ...values].map(escapeCSV).join(',');
    });

    const csv = [headers.map(escapeCSV).join(','), ...rows].join('\n');

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="${form.title.replace(/[^a-zA-Z0-9]/g, '_')}_responses.csv"`
    );
    res.send(csv);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
