import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getForms, deleteForm, duplicateForm } from '../services/api';
import FormCard from '../components/FormCard';
import { HiOutlinePlusCircle, HiOutlineSearch } from 'react-icons/hi';

export default function DashboardPage() {
  const [forms, setForms] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);
  const navigate = useNavigate();

  const fetchForms = async () => {
    try {
      setLoading(true);
      const { data } = await getForms();
      setForms(data);
    } catch (err) {
      showToast('Failed to load forms', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchForms();
  }, []);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this form?')) return;
    try {
      await deleteForm(id);
      setForms((prev) => prev.filter((f) => f._id !== id));
      showToast('Form deleted successfully');
    } catch (err) {
      showToast('Failed to delete form', 'error');
    }
  };

  const handleDuplicate = async (id) => {
    try {
      const { data } = await duplicateForm(id);
      setForms((prev) => [data, ...prev]);
      showToast('Form duplicated successfully');
    } catch (err) {
      showToast('Failed to duplicate form', 'error');
    }
  };

  const handleShare = (id) => {
    const url = `${window.location.origin}/form/${id}`;
    navigator.clipboard.writeText(url);
    showToast('Form link copied to clipboard!');
  };

  const filteredForms = forms.filter((f) =>
    f.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Toast */}
      {toast && (
        <div className={`fixed top-20 right-6 z-50 toast-enter px-5 py-3 rounded-xl shadow-lg text-sm font-medium text-white ${
          toast.type === 'error' ? 'bg-red-500' : 'bg-emerald-500'
        }`}>
          {toast.message}
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">
            My Forms
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Create, manage, and analyse your forms
          </p>
        </div>
        <button
          onClick={() => navigate('/builder')}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl text-sm font-semibold shadow-lg shadow-indigo-200 hover:shadow-indigo-300 hover:from-indigo-700 hover:to-purple-700 transition-all duration-200 cursor-pointer"
        >
          <HiOutlinePlusCircle className="w-5 h-5" />
          Create New Form
        </button>
      </div>

      {/* Search */}
      <div className="relative max-w-md mb-6">
        <HiOutlineSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
        <input
          type="text"
          placeholder="Search forms..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-11 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 outline-none transition bg-white"
        />
      </div>

      {/* Content */}
      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="w-8 h-8 border-3 border-indigo-200 border-t-indigo-600 rounded-full animate-spin" />
        </div>
      ) : filteredForms.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-slate-400">
          <svg className="w-20 h-20 mb-4 opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <p className="text-lg font-medium">No forms found</p>
          <p className="text-sm mt-1">
            {search ? 'Try a different search term' : 'Create your first form to get started'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredForms.map((form) => (
            <FormCard
              key={form._id}
              form={form}
              onEdit={(id) => navigate(`/builder/${id}`)}
              onDuplicate={handleDuplicate}
              onDelete={handleDelete}
              onViewResponses={(id) => navigate(`/responses/${id}`)}
              onShare={handleShare}
            />
          ))}
        </div>
      )}
    </div>
  );
}
