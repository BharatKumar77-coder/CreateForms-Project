import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { createForm, getForm, updateForm } from '../services/api';
import FieldEditor from '../components/FieldEditor';
import FormPreview from '../components/FormPreview';
import StylePanel from '../components/StylePanel';
import { HiOutlinePlusCircle, HiOutlineSave, HiOutlineEye, HiOutlinePencilAlt } from 'react-icons/hi';

const DEFAULT_STYLE = {
  backgroundColor: '#ffffff',
  primaryColor: '#6366f1',
  fontFamily: 'Inter',
  borderRadius: '8',
  labelColor: '#1f2937',
};

const makeId = () => Math.random().toString(36).slice(2, 10);

export default function FormBuilderPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [title, setTitle] = useState('Untitled Form');
  const [description, setDescription] = useState('');
  const [fields, setFields] = useState([]);
  const [style, setStyle] = useState({ ...DEFAULT_STYLE });
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState(null);
  const [activeTab, setActiveTab] = useState('fields'); 
  const [mobileView, setMobileView] = useState('editor'); 

  useEffect(() => {
    if (isEdit) {
      getForm(id).then(({ data }) => {
        setTitle(data.title);
        setDescription(data.description || '');
        setFields(data.fields || []);
        setStyle(data.style || { ...DEFAULT_STYLE });
      }).catch(() => showToast('Failed to load form', 'error'));
    }
  }, [id]);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const addField = () => {
    setFields([
      ...fields,
      { id: makeId(), label: `Field ${fields.length + 1}`, type: 'text', placeholder: '', required: false, options: [] },
    ]);
  };

  const updateField = (index, updated) => {
    const newFields = [...fields];
    newFields[index] = updated;
    setFields(newFields);
  };

  const removeField = (index) => {
    setFields(fields.filter((_, i) => i !== index));
  };

  const moveField = (index, direction) => {
    const newIdx = index + direction;
    if (newIdx < 0 || newIdx >= fields.length) return;
    const newFields = [...fields];
    [newFields[index], newFields[newIdx]] = [newFields[newIdx], newFields[index]];
    setFields(newFields);
  };

  const handleSave = async () => {
    if (!title.trim()) {
      showToast('Please enter a form title', 'error');
      return;
    }
    if (fields.length === 0) {
      showToast('Please add at least one field', 'error');
      return;
    }

    setSaving(true);
    try {
      const payload = { title, description, fields, style };
      if (isEdit) {
        await updateForm(id, payload);
        showToast('Form updated successfully!');
      } else {
        await createForm(payload);
        showToast('Form created successfully!');
      }
      setTimeout(() => navigate('/'), 600);
    } catch (err) {
      showToast('Failed to save form', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Toast */}
      {toast && (
        <div className={`fixed top-20 right-6 z-50 toast-enter px-5 py-3 rounded-xl shadow-lg text-sm font-medium text-white ${
          toast.type === 'error' ? 'bg-red-500' : 'bg-emerald-500'
        }`}>
          {toast.message}
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <h1 className="text-2xl font-bold text-slate-800">
          {isEdit ? 'Edit Form' : 'Create New Form'}
        </h1>
        <div className="flex items-center gap-2">
          {/* Mobile view toggle */}
          <div className="flex lg:hidden bg-slate-100 rounded-lg p-1">
            <button
              onClick={() => setMobileView('editor')}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-md text-xs font-medium transition cursor-pointer ${
                mobileView === 'editor' ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-500'
              }`}
            >
              <HiOutlinePencilAlt className="w-4 h-4" /> Editor
            </button>
            <button
              onClick={() => setMobileView('preview')}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-md text-xs font-medium transition cursor-pointer ${
                mobileView === 'preview' ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-500'
              }`}
            >
              <HiOutlineEye className="w-4 h-4" /> Preview
            </button>
          </div>

          <button
            onClick={handleSave}
            disabled={saving}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl text-sm font-semibold shadow-lg shadow-indigo-200 hover:shadow-indigo-300 hover:from-indigo-700 hover:to-purple-700 transition-all duration-200 disabled:opacity-60 cursor-pointer"
          >
            <HiOutlineSave className="w-5 h-5" />
            {saving ? 'Saving...' : 'Save Form'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left side – Editor */}
        <div className={`space-y-5 ${mobileView === 'preview' ? 'hidden lg:block' : ''}`}>
          {/* Title & Description */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4 shadow-sm">
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">Form Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter form title"
                className="w-full px-4 py-2.5 border border-slate-300 rounded-xl text-lg font-semibold focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 outline-none transition"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">Description (optional)</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Add a description for your form"
                rows={2}
                className="w-full px-4 py-2.5 border border-slate-300 rounded-xl text-sm resize-y focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 outline-none transition"
              />
            </div>
          </div>

          {/* Tab toggle: Fields / Style */}
          <div className="flex bg-slate-100 rounded-lg p-1 w-fit">
            <button
              onClick={() => setActiveTab('fields')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition cursor-pointer ${
                activeTab === 'fields' ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              Fields ({fields.length})
            </button>
            <button
              onClick={() => setActiveTab('style')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition cursor-pointer ${
                activeTab === 'style' ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              Appearance
            </button>
          </div>

          {/* Tab content */}
          {activeTab === 'fields' ? (
            <div className="space-y-3">
              {fields.map((field, i) => (
                <FieldEditor
                  key={field.id}
                  field={field}
                  index={i}
                  total={fields.length}
                  onChange={updateField}
                  onRemove={removeField}
                  onMove={moveField}
                />
              ))}
              <button
                type="button"
                onClick={addField}
                className="w-full py-3 border-2 border-dashed border-slate-300 rounded-xl text-sm font-medium text-slate-500 hover:border-indigo-400 hover:text-indigo-600 hover:bg-indigo-50/50 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer"
              >
                <HiOutlinePlusCircle className="w-5 h-5" />
                Add Field
              </button>
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
              <StylePanel style={style} onChange={setStyle} />
            </div>
          )}
        </div>

        {/* Right side – Live Preview */}
        <div className={`${mobileView === 'editor' ? 'hidden lg:block' : ''}`}>
          <div className="sticky top-20">
            <div className="flex items-center gap-2 mb-3">
              <HiOutlineEye className="w-4 h-4 text-slate-400" />
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Live Preview</span>
            </div>
            <FormPreview title={title} description={description} fields={fields} style={style} />
          </div>
        </div>
      </div>
    </div>
  );
}
