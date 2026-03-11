import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getForm, getResponses, downloadResponses } from '../services/api';
import { HiOutlineDownload, HiOutlineArrowLeft, HiOutlineSearch } from 'react-icons/hi';

export default function ResponsesPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(null);
  const [responses, setResponses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [toast, setToast] = useState(null);

  useEffect(() => {
    Promise.all([getForm(id), getResponses(id)])
      .then(([formRes, respRes]) => {
        setForm(formRes.data);
        setResponses(respRes.data);
      })
      .catch(() => showToast('Failed to load data', 'error'))
      .finally(() => setLoading(false));
  }, [id]);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleDownload = async () => {
    try {
      const { data } = await downloadResponses(id);
      const url = window.URL.createObjectURL(new Blob([data]));
      const a = document.createElement('a');
      a.href = url;
      a.download = `${form?.title || 'responses'}_responses.csv`;
      a.click();
      window.URL.revokeObjectURL(url);
      showToast('CSV downloaded!');
    } catch {
      showToast('Failed to download CSV', 'error');
    }
  };

  const fieldLabels = form?.fields?.map((f) => f.label) || [];

  // Search across all answer values
  const filteredResponses = responses.filter((r) => {
    if (!search) return true;
    const answersObj = r.answers instanceof Object ? r.answers : {};
    const values = Object.values(answersObj).map((v) =>
      Array.isArray(v) ? v.join(' ') : String(v || '')
    );
    return values.some((v) => v.toLowerCase().includes(search.toLowerCase()));
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="w-8 h-8 border-3 border-indigo-200 border-t-indigo-600 rounded-full animate-spin" />
      </div>
    );
  }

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
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/')}
            className="p-2 rounded-xl text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition cursor-pointer"
          >
            <HiOutlineArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-slate-800">
              {form?.title || 'Responses'}
            </h1>
            <p className="text-sm text-slate-500">
              {responses.length} response{responses.length !== 1 ? 's' : ''} collected
            </p>
          </div>
        </div>
        <button
          onClick={handleDownload}
          disabled={responses.length === 0}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-xl text-sm font-semibold shadow-lg shadow-emerald-200 hover:shadow-emerald-300 transition-all disabled:opacity-50 cursor-pointer"
        >
          <HiOutlineDownload className="w-5 h-5" />
          Download CSV
        </button>
      </div>

      {/* Search */}
      {responses.length > 0 && (
        <div className="relative max-w-md mb-6">
          <HiOutlineSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search responses..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-11 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 outline-none transition bg-white"
          />
        </div>
      )}

      {/* Table */}
      {filteredResponses.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-slate-400">
          <svg className="w-16 h-16 mb-3 opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <p className="text-lg font-medium">No responses yet</p>
          <p className="text-sm mt-1">Responses will appear here once users submit the form</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider whitespace-nowrap">
                    #
                  </th>
                  {fieldLabels.map((label, i) => (
                    <th key={i} className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider whitespace-nowrap">
                      {label}
                    </th>
                  ))}
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider whitespace-nowrap">
                    Submitted
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredResponses.map((r, idx) => {
                  const answersObj = r.answers instanceof Object ? r.answers : {};
                  return (
                    <tr key={r._id} className="hover:bg-slate-50/50 transition">
                      <td className="px-4 py-3 text-slate-400 font-mono text-xs">
                        {idx + 1}
                      </td>
                      {fieldLabels.map((label, i) => {
                        const val = answersObj[label];
                        const display = Array.isArray(val) ? val.join(', ') : (val || '—');
                        return (
                          <td key={i} className="px-4 py-3 text-slate-700 max-w-[200px] truncate">
                            {display}
                          </td>
                        );
                      })}
                      <td className="px-4 py-3 text-slate-400 text-xs whitespace-nowrap">
                        {new Date(r.createdAt).toLocaleString('en-US', {
                          month: 'short', day: 'numeric', year: 'numeric',
                          hour: '2-digit', minute: '2-digit',
                        })}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
