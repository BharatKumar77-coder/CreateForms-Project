import DynamicField from './DynamicField';

export default function FormPreview({ title, description, fields, style }) {
  return (
    <div
      className="rounded-2xl shadow-lg border border-slate-200/60 p-6 sm:p-8 transition-all duration-300 min-h-[300px]"
      style={{
        backgroundColor: style?.backgroundColor || '#ffffff',
        fontFamily: style?.fontFamily || 'Inter',
      }}
    >
      {/* Submit button colour indicator */}
      <div
        className="h-1.5 w-20 rounded-full mb-6 mx-auto"
        style={{ backgroundColor: style?.primaryColor || '#6366f1' }}
      />

      {/* Title */}
      <h2
        className="text-2xl font-bold text-center mb-1"
        style={{ color: style?.labelColor || '#1f2937', fontFamily: style?.fontFamily || 'Inter' }}
      >
        {title || 'Untitled Form'}
      </h2>

      {/* Description */}
      {description && (
        <p
          className="text-center text-sm mb-6 opacity-70"
          style={{ color: style?.labelColor || '#1f2937', fontFamily: style?.fontFamily || 'Inter' }}
        >
          {description}
        </p>
      )}

      {/* Fields */}
      {fields.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 text-slate-400">
          <svg className="w-16 h-16 mb-3 opacity-40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <p className="text-sm font-medium">No fields yet</p>
          <p className="text-xs mt-1">Add fields on the left to see them here</p>
        </div>
      ) : (
        <div className="space-y-5">
          {fields.map((field, i) => (
            <DynamicField
              key={field.id || i}
              field={field}
              value=""
              onChange={() => {}}
              style={style}
            />
          ))}
        </div>
      )}

      {/* Submit button preview */}
      {fields.length > 0 && (
        <button
          type="button"
          disabled
          className="w-full mt-8 py-3 rounded-xl text-white font-semibold text-sm shadow-md transition-all opacity-90 cursor-default"
          style={{
            backgroundColor: style?.primaryColor || '#6366f1',
            borderRadius: `${style?.borderRadius || 8}px`,
            fontFamily: style?.fontFamily || 'Inter',
          }}
        >
          Submit
        </button>
      )}
    </div>
  );
}
