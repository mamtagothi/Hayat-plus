// src/components/common/InputField.jsx
import React from "react";

const InputField = ({
  label,
  type = "text",
  name,
  value,
  onChange,
  placeholder = "",
  readOnly = false,
  disabled = false,
  className = "",
  inputMode,
  maxLength,
  pattern,
  required,
  ...props
}) => {
  return (
    <div className="flex flex-col space-y-1">
      {label && <label className="text-xs text-gray-600 font-semibold">{label}</label>}
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        readOnly={readOnly}
        disabled={disabled}
        inputMode={inputMode}
        maxLength={maxLength}
        required={required}
        pattern={pattern}
        className={`bg-white input border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${className} placeholder:text-blue-500`}
        {...props}
      />
    </div>
  );
};

export default InputField;
