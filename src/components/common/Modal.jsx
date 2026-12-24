// Dialog shell: backdrop, panel and blue title bar.
// closable=false hides × and ignores backdrop clicks (first-run setup).
export default function Modal({ title, onClose, closable = true, width = 'max-w-sm', children }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ background: 'rgba(0,0,0,0.55)' }}
      onClick={(e) => { if (closable && e.target === e.currentTarget) onClose(); }}
    >
      <div className={`w-full ${width} rounded-2xl overflow-hidden shadow-xl`} style={{ background: '#fff' }}>
        <div
          className="flex items-center justify-between px-6 py-4"
          style={{ background: 'var(--color-primary)', color: '#fff' }}
        >
          <span className="font-bold text-xl">{title}</span>
          {closable && (
            <button
              onClick={onClose}
              className="text-white opacity-70 hover:opacity-100 text-2xl leading-none"
              aria-label="Tutup"
            >
              ×
            </button>
          )}
        </div>
        {children}
      </div>
    </div>
  );
}
