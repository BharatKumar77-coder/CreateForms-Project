import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getForm, submitResponse } from '../services/api';
import DynamicField from '../components/DynamicField';
import { HiCheck } from 'react-icons/hi';

export default function PublicFormPage() {
  const { id } = useParams();
  const [form, setForm] = useState(null);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    getForm(id)
      .then(({ data }) => {
        setForm(data);
        setLoading(false);
      })
      .catch(() => {
        setError('Form not found');
        setLoading(false);
      });
  }, [id]);

  const handleChange = (label, value) => {
    setAnswers((prev) => ({ ...prev, [label]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Client-side required validation
    for (const field of form.fields) {
      if (field.required) {
        const val = answers[field.label];
        if (val === undefined || val === null || val === '' || (Array.isArray(val) && val.length === 0)) {
          setError(`"${field.label}" is required.`);
          return;
        }
      }
    }
    setError(null);

    setSubmitting(true);
    try {
      await submitResponse(id, answers);
      setSubmitted(true);
    } catch {
      setError('Failed to submit. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-50">
        <div className="w-8 h-8 border-3 border-indigo-200 border-t-indigo-600 rounded-full animate-spin" />
      </div>
    );
  }

  if (!form && error) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-50">
        <div className="text-center">
          <p className="text-xl font-semibold text-slate-700">Form Not Found</p>
          <p className="text-sm text-slate-500 mt-2">This form may have been deleted or the link is invalid.</p>
        </div>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="flex items-center justify-center min-h-screen" style={{ backgroundColor: form.style?.backgroundColor || '#f8fafc' }}>
        <div className="bg-white rounded-3xl shadow-xl p-10 max-w-md w-full mx-4 text-center">
          <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5 shadow-lg" style={{ backgroundColor: form.style?.primaryColor || '#6366f1' }}>
            <HiCheck className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-2" style={{ fontFamily: form.style?.fontFamily || 'Inter' }}>
            Thank you!
          </h2>
          <p className="text-slate-500 text-sm" style={{ fontFamily: form.style?.fontFamily || 'Inter' }}>
            Your response has been submitted successfully.
          </p>
          <button
            onClick={() => { setSubmitted(false); setAnswers({}); }}
            className="mt-6 px-6 py-2.5 rounded-xl text-white text-sm font-semibold shadow-md transition-all hover:opacity-90 cursor-pointer"
            style={{ backgroundColor: form.style?.primaryColor || '#6366f1', fontFamily: form.style?.fontFamily || 'Inter' }}
          >
            Submit another response
          </button>
        </div>
      </div>
    );
  }

  const formStyle = form.style || {};

  return (
    <div className="min-h-screen py-8 px-4" style={{ backgroundColor: formStyle.backgroundColor || '#f8fafc' }}>
      <form
        onSubmit={handleSubmit}
        className="max-w-2xl mx-auto bg-white rounded-2xl shadow-lg border border-slate-200/60 overflow-hidden"
        style={{ fontFamily: formStyle.fontFamily || 'Inter' }}
      >
        {/* Accent bar */}
        <div className="h-2" style={{ backgroundColor: formStyle.primaryColor || '#6366f1' }} />

        <div className="p-6 sm:p-8 space-y-6">
          {/* Title */}
          <div className="text-center mb-2">
            <h1 className="text-2xl font-bold" style={{ color: formStyle.labelColor || '#1f2937' }}>
              {form.title}
            </h1>
            {form.description && (
              <p className="text-sm mt-1 opacity-70" style={{ color: formStyle.labelColor || '#1f2937' }}>
                {form.description}
              </p>
            )}
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-xl">
              {error}
            </div>
          )}

          {/* Fields */}
          {(form.fields || []).map((field, i) => (
            <DynamicField
              key={field.id || i}
              field={field}
              value={answers[field.label]}
              onChange={handleChange}
              style={formStyle}
            />
          ))}

          {/* Submit */}
          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 rounded-xl text-white font-semibold text-sm shadow-lg transition-all hover:opacity-90 disabled:opacity-60 cursor-pointer"
            style={{
              backgroundColor: formStyle.primaryColor || '#6366f1',
              borderRadius: `${formStyle.borderRadius || 8}px`,
            }}
          >
            {submitting ? 'Submitting...' : 'Submit'}
          </button>
        </div>
      </form>

      {/* Powered by footer */}
      <p className="text-center text-xs text-slate-400 mt-6">
        Powered by <span className="font-semibold text-indigo-500">CreateForms</span>
      </p>
    </div>
  );
}
