import type { ReactNode } from 'react';

type ButtonProps = {
  children: ReactNode;
  variant?: 'primary' | 'secondary';
  onClick?: () => void;
};

const variantClasses = {
  primary: 'bg-brand-500 text-white hover:bg-brand-600',
  secondary: 'border border-brand-500 text-brand-500 hover:bg-brand-50',
};

function Button({ children, variant, onClick }: ButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`cursor-pointer rounded-lg px-4 py-2 font-medium transition-colors `}
    >
      {children}
    </button>
  );
}

export default Button;