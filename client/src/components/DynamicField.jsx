export default function DynamicField({ field, value, onChange, style = {} }) {
  const inputClasses = `w-full px-4 py-2.5 border border-slate-300 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 outline-none transition-all duration-200 text-sm`;
  const borderRadius = `${style.borderRadius || 8}px`;
  const fontFamily = style.fontFamily || 'Inter';

  const commonStyle = {
    borderRadius,
    fontFamily,
  };

  const labelStyle = {
    color: style.labelColor || '#1f2937',
    fontFamily,
  };

  switch (field.type) {
    case 'text':
    case 'email':
    case 'number':
    case 'date':
      return (
        <div className="space-y-1.5">
          <Label field={field} style={labelStyle} />
          <input
            type={field.type}
            placeholder={field.placeholder || ''}
            required={field.required}
            value={value || ''}
            onChange={(e) => onChange(field.label, e.target.value)}
            className={inputClasses}
            style={commonStyle}
          />
        </div>
      );

    case 'textarea':
      return (
        <div className="space-y-1.5">
          <Label field={field} style={labelStyle} />
          <textarea
            placeholder={field.placeholder || ''}
            required={field.required}
            rows={4}
            value={value || ''}
            onChange={(e) => onChange(field.label, e.target.value)}
            className={`${inputClasses} resize-y`}
            style={commonStyle}
          />
        </div>
      );

    case 'dropdown':
      return (
        <div className="space-y-1.5">
          <Label field={field} style={labelStyle} />
          <select
            required={field.required}
            value={value || ''}
            onChange={(e) => onChange(field.label, e.target.value)}
            className={`${inputClasses} bg-white cursor-pointer`}
            style={commonStyle}
          >
            <option value="">Select an option</option>
            {(field.options || []).map((opt, i) => (
              <option key={i} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      );

    case 'radio':
      return (
        <div className="space-y-1.5">
          <Label field={field} style={labelStyle} />
          <div className="space-y-2 pl-1">
            {(field.options || []).map((opt, i) => (
              <label key={i} className="flex items-center gap-3 cursor-pointer group">
                <input
                  type="radio"
                  name={field.id || field.label}
                  value={opt}
                  checked={value === opt}
                  onChange={(e) => onChange(field.label, e.target.value)}
                  required={field.required}
                  className="w-4 h-4 text-indigo-600 border-slate-300 focus:ring-indigo-200 cursor-pointer accent-indigo-600"
                />
                <span className="text-sm text-slate-700 group-hover:text-slate-900 transition" style={{ fontFamily }}>
                  {opt}
                </span>
              </label>
            ))}
          </div>
        </div>
      );

    case 'checkbox':
      return (
        <div className="space-y-1.5">
          <Label field={field} style={labelStyle} />
          <div className="space-y-2 pl-1">
            {(field.options || []).map((opt, i) => {
              const checked = Array.isArray(value) ? value.includes(opt) : false;
              return (
                <label key={i} className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    value={opt}
                    checked={checked}
                    onChange={(e) => {
                      const current = Array.isArray(value) ? [...value] : [];
                      if (e.target.checked) {
                        current.push(opt);
                      } else {
                        const idx = current.indexOf(opt);
                        if (idx > -1) current.splice(idx, 1);
                      }
                      onChange(field.label, current);
                    }}
                    className="w-4 h-4 text-indigo-600 border-slate-300 rounded focus:ring-indigo-200 cursor-pointer accent-indigo-600"
                  />
                  <span className="text-sm text-slate-700 group-hover:text-slate-900 transition" style={{ fontFamily }}>
                    {opt}
                  </span>
                </label>
              );
            })}
          </div>
        </div>
      );

    default:
      return null;
  }
}

function Label({ field, style }) {
  return (
    <label className="block text-sm font-medium" style={style}>
      {field.label}
      {field.required && <span className="text-red-500 ml-1">*</span>}
    </label>
  );
}
