import { InputHTMLAttributes, ReactNode } from "react";

interface inputOptions extends InputHTMLAttributes<HTMLInputElement> {
  label?: string | ReactNode;
  formik?: any;
  name: string;
  children?: ReactNode;
  inputClass?: string;
  error?: any;
}

const Input = ({
  label,
  type,
  name,
  required,
  className,
  placeholder,
  formik,
  onChange,
  disabled,
  onBlur,
  value,
  onKeyDown,
  pattern,
  readOnly,
  children,
  error
}: inputOptions) => {
  const formatDateValue = (type: string | undefined, value: any) => {
    if (!value) return "";

    const dateObj = new Date(value);

    if (type === "date") {
      return dateObj.toISOString().split("T")[0]; // Format: YYYY-MM-DD
    }

    if (type === "datetime-local") {
      return dateObj.toISOString().slice(0, 16); // Format: YYYY-MM-DDTHH:MM
    }

    return value;
  };
  const formattedValue = formatDateValue(type, value);
  return (
    <>
      {label && <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>}
      <div className="relative">
        <input
          type={type}
          name={name}
          required={required}
          className={`${className || ""} w-full px-4 py-2 input-primary min-h-12`}
          placeholder={placeholder}
          onChange={onChange}
          disabled={disabled}
          pattern={pattern}
          value={formattedValue}
          onBlur={onBlur}
          readOnly={readOnly}
          autoComplete="off"
          onKeyDown={onKeyDown}
        />
        {children}
      </div>
      {error ? (
        <ErrorMsg>{error}</ErrorMsg>
      ) : (
        <>{formik?.touched[name] && formik?.errors[name] && <ErrorMsg>{formik?.errors[name]}</ErrorMsg>}</>
      )}
    </>
  );
};
export const ErrorMsg = ({ children }: { children: any }) => <div className="text-red-500 text-sm mt-1 font-semibold">{children}</div>;
export default Input;
