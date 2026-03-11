import { HiOutlinePencilAlt, HiOutlineDuplicate, HiOutlineTrash, HiOutlineChartBar, HiOutlineExternalLink } from 'react-icons/hi';

export default function FormCard({ form, onEdit, onDuplicate, onDelete, onViewResponses, onShare }) {
  const fieldCount = form.fields?.length || 0;
  const date = new Date(form.updatedAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div className="group bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-lg hover:border-indigo-200 transition-all duration-300 overflow-hidden">
      {/* Colour accent bar */}
      <div
        className="h-2"
        style={{ background: `linear-gradient(90deg, ${form.style?.primaryColor || '#6366f1'}, ${form.style?.primaryColor || '#6366f1'}88)` }}
      />

      <div className="p-5">
        {/* Title & description */}
        <h3 className="text-lg font-semibold text-slate-800 truncate group-hover:text-indigo-700 transition-colors">
          {form.title}
        </h3>
        {form.description && (
          <p className="text-sm text-slate-500 mt-1 line-clamp-2">{form.description}</p>
        )}

        {/* Meta */}
        <div className="flex items-center gap-3 mt-4 text-xs text-slate-400">
          <span className="bg-slate-100 px-2.5 py-1 rounded-full font-medium text-slate-500">
            {fieldCount} field{fieldCount !== 1 ? 's' : ''}
          </span>
          <span>Updated {date}</span>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1 mt-4 pt-4 border-t border-slate-100">
          <ActionBtn icon={<HiOutlinePencilAlt />} label="Edit" onClick={() => onEdit(form._id)} />
          <ActionBtn icon={<HiOutlineDuplicate />} label="Duplicate" onClick={() => onDuplicate(form._id)} />
          <ActionBtn icon={<HiOutlineChartBar />} label="Responses" onClick={() => onViewResponses(form._id)} />
          <ActionBtn icon={<HiOutlineExternalLink />} label="Share" onClick={() => onShare(form._id)} />
          <ActionBtn icon={<HiOutlineTrash />} label="Delete" onClick={() => onDelete(form._id)} danger />
        </div>
      </div>
    </div>
  );
}

function ActionBtn({ icon, label, onClick, danger }) {
  return (
    <button
      onClick={onClick}
      title={label}
      className={`p-2 rounded-lg text-sm transition-all duration-200 cursor-pointer ${
        danger
          ? 'text-slate-400 hover:text-red-600 hover:bg-red-50'
          : 'text-slate-400 hover:text-indigo-600 hover:bg-indigo-50'
      }`}
    >
      <span className="text-lg">{icon}</span>
    </button>
  );
}
