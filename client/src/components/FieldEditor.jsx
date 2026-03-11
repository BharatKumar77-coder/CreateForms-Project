import { HiOutlineTrash, HiChevronUp, HiChevronDown } from 'react-icons/hi';

const FIELD_TYPES = [
  { value: 'text', label: 'Text' },
  { value: 'textarea', label: 'Textarea' },
  { value: 'number', label: 'Number' },
  { value: 'email', label: 'Email' },
  { value: 'dropdown', label: 'Dropdown' },
  { value: 'checkbox', label: 'Checkbox' },
  { value: 'radio', label: 'Radio' },
  { value: 'date', label: 'Date' },
];

const HAS_OPTIONS = ['dropdown', 'checkbox', 'radio'];

export default function FieldEditor({ field, index, total, onChange, onRemove, onMove }) {
  const update = (key, value) => {
    onChange(index, { ...field, [key]: value });
  };

  const updateOption = (optIndex, value) => {
    const newOpts = [...(field.options || [])];
    newOpts[optIndex] = value;
    update('options', newOpts);
  };

  const addOption = () => {
    update('options', [...(field.options || []), `Option ${(field.options?.length || 0) + 1}`]);
  };

  const removeOption = (optIndex) => {
    const newOpts = [...(field.options || [])];
    newOpts.splice(optIndex, 1);
    update('options', newOpts);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3 shadow-sm hover:shadow-md transition-shadow group">
      {/* Header row */}
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-indigo-500 bg-indigo-50 px-2.5 py-1 rounded-full">
          Field {index + 1}
        </span>
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            type="button"
            onClick={() => onMove(index, -1)}
            disabled={index === 0}
            className="p-1 rounded text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 disabled:opacity-30 disabled:cursor-not-allowed transition cursor-pointer"
            title="Move up"
          >
            <HiChevronUp className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onMove(index, 1)}
            disabled={index === total - 1}
            className="p-1 rounded text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 disabled:opacity-30 disabled:cursor-not-allowed transition cursor-pointer"
            title="Move down"
          >
            <HiChevronDown className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onRemove(index)}
            className="p-1 rounded text-slate-400 hover:text-red-600 hover:bg-red-50 transition cursor-pointer"
            title="Remove field"
          >
            <HiOutlineTrash className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Label & Type */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-medium text-slate-500 mb-1">Label</label>
          <input
            type="text"
            value={field.label}
            onChange={(e) => update('label', e.target.value)}
            placeholder="Field label"
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 outline-none transition"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-500 mb-1">Type</label>
          <select
            value={field.type}
            onChange={(e) => {
              const newType = e.target.value;
              const updated = { ...field, type: newType };
              if (HAS_OPTIONS.includes(newType) && (!field.options || field.options.length === 0)) {
                updated.options = ['Option 1', 'Option 2'];
              }
              onChange(index, updated);
            }}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 outline-none bg-white cursor-pointer transition"
          >
            {FIELD_TYPES.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Placeholder */}
      {!HAS_OPTIONS.includes(field.type) && (
        <div>
          <label className="block text-xs font-medium text-slate-500 mb-1">Placeholder</label>
          <input
            type="text"
            value={field.placeholder || ''}
            onChange={(e) => update('placeholder', e.target.value)}
            placeholder="Enter placeholder text"
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 outline-none transition"
          />
        </div>
      )}

      {/* Required toggle */}
      <label className="flex items-center gap-2 cursor-pointer w-fit">
        <input
          type="checkbox"
          checked={field.required || false}
          onChange={(e) => update('required', e.target.checked)}
          className="w-4 h-4 rounded accent-indigo-600 cursor-pointer"
        />
        <span className="text-xs text-slate-600 font-medium">Required</span>
      </label>

      {/* Options editor */}
      {HAS_OPTIONS.includes(field.type) && (
        <div className="space-y-2">
          <label className="block text-xs font-medium text-slate-500">Options</label>
          {(field.options || []).map((opt, optIdx) => (
            <div key={optIdx} className="flex items-center gap-2">
              <input
                type="text"
                value={opt}
                onChange={(e) => updateOption(optIdx, e.target.value)}
                className="flex-1 px-3 py-1.5 border border-slate-200 rounded-lg text-sm focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 outline-none transition"
              />
              <button
                type="button"
                onClick={() => removeOption(optIdx)}
                className="p-1 text-slate-400 hover:text-red-500 transition cursor-pointer"
                title="Remove option"
              >
                <HiOutlineTrash className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={addOption}
            className="text-xs text-indigo-600 hover:text-indigo-700 font-medium mt-1 cursor-pointer"
          >
            + Add option
          </button>
        </div>
      )}
    </div>
  );
}
