import React from 'react';
import { AlertCircle } from 'lucide-react';

const FormField = ({ 
  label, 
  name, 
  type = 'text', 
  value, 
  onChange, 
  error, 
  placeholder, 
  required = false,
  disabled = false,
  options = [],
  rows = 3,
  helpText
}) => {
  const renderInput = () => {
    const baseProps = {
      name,
      value,
      onChange,
      placeholder,
      required,
      disabled,
      className: `form-input ${error ? 'form-input-error' : ''}`
    };

    switch (type) {
      case 'textarea':
        return <textarea {...baseProps} rows={rows} />;
      case 'select':
        return (
          <select {...baseProps}>
            <option value="">Select an option</option>
            {options.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        );
      default:
        return <input {...baseProps} type={type} />;
    }
  };

  return (
    <div className="form-group">
      <label htmlFor={name} className="form-label">
        {label}
        {required && <span className="form-required">*</span>}
      </label>
      {renderInput()}
      {helpText && <p className="form-help-text">{helpText}</p>}
      {error && (
        <div className="form-error">
          <AlertCircle size={16} />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
};

export default FormField;
