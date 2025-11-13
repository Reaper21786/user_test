import { InputHTMLAttributes, ReactNode } from "react";

interface selectOptions extends InputHTMLAttributes<HTMLSelectElement> {
  label?: string | ReactNode;
  formik?: any;
  name: string;
  children?: ReactNode;
  inputClass?: string;
  error?: any;
  options: {
    value: string;
    label: string;
    disabled?: boolean;
  }[];
}
const Select = ({ label, name, className, required, disabled, onChange, value, options, formik, error }: selectOptions) => {
  return (
    <>
      {label && <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>}
      <select
        name={name}
        required={required}
        className={`${className} w-full px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-brand-primary focus:ring focus:ring-brand-primary/20 focus:ring-opacity-50 disabled:opacity-50 disabled:bg-gray-200 min-h-12`}
        onChange={onChange}
        disabled={disabled}
        value={value}
      >
        {options && options.length > 0 ? (
          options.map((items, index) => (
            <option value={items.value} disabled={items?.disabled} key={index}>
              {items?.label}
            </option>
          ))
        ) : (
          <option disabled>No options available</option>
        )}
      </select>
      {error ? (
        <ErrorMsg>{error}</ErrorMsg>
      ) : (
        <>{formik?.touched[name] && formik?.errors[name] && <ErrorMsg>{formik?.errors[name]}</ErrorMsg>}</>
      )}
    </>
  );
};
export const ErrorMsg = ({ children }: { children: any }) => <div className="text-red-500 text-sm mt-1 font-semibold">{children}</div>;
export default Select;
