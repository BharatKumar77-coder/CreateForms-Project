const FONT_OPTIONS = [
  'Inter',
  'Roboto',
  'Open Sans',
  'Lato',
  'Poppins',
  'Montserrat',
  'Nunito',
  'Raleway',
  'Georgia',
  'Courier New',
];

export default function StylePanel({ style, onChange }) {
  const update = (key, value) => {
    onChange({ ...style, [key]: value });
  };

  return (
    <div className="space-y-5">
      <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider">Form Appearance</h3>

      <Field label="Background Colour">
        <div className="flex items-center gap-2">
          <input
            type="color"
            value={style.backgroundColor || '#ffffff'}
            onChange={(e) => update('backgroundColor', e.target.value)}
            className="w-10 h-10 rounded-lg border border-slate-300 cursor-pointer p-0.5"
          />
          <input
            type="text"
            value={style.backgroundColor || '#ffffff'}
            onChange={(e) => update('backgroundColor', e.target.value)}
            className="flex-1 px-3 py-2 border border-slate-300 rounded-lg text-sm font-mono focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 outline-none transition"
          />
        </div>
      </Field>

      <Field label="Primary Colour">
        <div className="flex items-center gap-2">
          <input
            type="color"
            value={style.primaryColor || '#6366f1'}
            onChange={(e) => update('primaryColor', e.target.value)}
            className="w-10 h-10 rounded-lg border border-slate-300 cursor-pointer p-0.5"
          />
          <input
            type="text"
            value={style.primaryColor || '#6366f1'}
            onChange={(e) => update('primaryColor', e.target.value)}
            className="flex-1 px-3 py-2 border border-slate-300 rounded-lg text-sm font-mono focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 outline-none transition"
          />
        </div>
      </Field>

      <Field label="Label Colour">
        <div className="flex items-center gap-2">
          <input
            type="color"
            value={style.labelColor || '#1f2937'}
            onChange={(e) => update('labelColor', e.target.value)}
            className="w-10 h-10 rounded-lg border border-slate-300 cursor-pointer p-0.5"
          />
          <input
            type="text"
            value={style.labelColor || '#1f2937'}
            onChange={(e) => update('labelColor', e.target.value)}
            className="flex-1 px-3 py-2 border border-slate-300 rounded-lg text-sm font-mono focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 outline-none transition"
          />
        </div>
      </Field>

      <Field label="Font Family">
        <select
          value={style.fontFamily || 'Inter'}
          onChange={(e) => update('fontFamily', e.target.value)}
          className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white cursor-pointer focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 outline-none transition"
        >
          {FONT_OPTIONS.map((f) => (
            <option key={f} value={f}>
              {f}
            </option>
          ))}
        </select>
      </Field>

      <Field label="Border Radius (px)">
        <input
          type="range"
          min="0"
          max="24"
          value={style.borderRadius || 8}
          onChange={(e) => update('borderRadius', e.target.value)}
          className="w-full accent-indigo-600 cursor-pointer"
        />
        <div className="text-xs text-slate-500 text-right mt-0.5">{style.borderRadius || 8}px</div>
      </Field>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div>
      <label className="block text-xs font-medium text-slate-500 mb-1.5">{label}</label>
      {children}
    </div>
  );
}
