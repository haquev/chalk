export function Button({ 
  children, 
  onClick, 
  variant = 'primary',
  disabled = false
}: { 
  children: React.ReactNode; 
  onClick?: () => void; 
  variant?: 'primary' | 'secondary';
  disabled?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        px-6 py-3 rounded-lg font-medium transition-colors text-sm
        ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
        ${variant === 'primary' 
          ? 'bg-chalk-accent text-white hover:bg-chalk-accent/90' 
          : 'bg-chalk-surface border border-chalk-border text-chalk-text hover:bg-chalk-surface/80'
        }
      `}
    >
      {children}
    </button>
  );
}
