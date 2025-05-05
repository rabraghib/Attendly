import type { ReactNode } from 'react';
import './FormField.css';

type FormFieldProps = {
  label?: ReactNode;
  children: ReactNode;
  error?: string;
  className?: string;
};

export default function FormField({
  label,
  children,
  error,
  className,
}: FormFieldProps) {
  return (
    <div className={`form-field space-y-2 ${className ?? ''}`}>
      {label && (
        <label className="block text-sm font-medium text-slate-700">
          {label}
        </label>
      )}
      {children}
      {error && <p className="text-sm text-red-600">{error}</p>}
    </div>
  );
}
