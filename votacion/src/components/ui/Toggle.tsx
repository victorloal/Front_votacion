import React from "react";

interface ToggleProps {
  checked: boolean;
  onChange: (value: boolean) => void;
  label?: string;
  disabled?: boolean;
  className?: string;
}

export function Toggle({ checked, onChange, label, disabled, className }: ToggleProps) {
  return (
    <label className={`inline-flex items-center cursor-pointer ${className}`}>
      <input
        type="checkbox"
        className="sr-only peer"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange(e.target.checked)}
      />

      <div
        className={`
          relative w-10 h-5 rounded-full 
          transition-colors duration-300

          /* Estado base */
          bg-udenar-black 
          
          /* Estado checked */
          peer-checked:bg-udenar-green

          /* Focus ring institucional */
          peer-focus:ring-4 peer-focus:ring-udenar-green-50
          peer-focus:outline-none

          /* Disabled */
          ${disabled ? "opacity-50 cursor-not-allowed" : ""}

          /* Botón interior */
          after:content-['']
          after:absolute after:top-0.5 after:start-0.5
          after:w-4 after:h-4
          after:bg-white after:rounded-full
          after:transition-all after:duration-300

          /* Animación cuando está activo */
          peer-checked:after:translate-x-5
          rtl:peer-checked:after:-translate-x-5
        `}
      ></div>

      {label && (
        <span className="select-none ms-3 text-sm font-medium text-heading">
          {label}
        </span>
      )}
    </label>
  );
}
