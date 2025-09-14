import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface SignupFormFieldProps {
  id: string;
  label: string;
  type?: string;
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  className?: string;
  required?: boolean;
}

export function SignupFormField({
  id,
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  className = "",
  required = false,
}: SignupFormFieldProps) {
  return (
    <div className="flex flex-col">
      <Label
        htmlFor={id}
        className="text-base font-bold text-gray-900 mb-3 block font-manrope"
      >
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </Label>
      <Input
        id={id}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full h-14 border border-gray-300 rounded-xl font-manrope font-semibold text-base placeholder:font-medium placeholder:text-base focus:border-[#4A48FF] focus:border-2 ${className}`}
        required={required}
        style={{ fontSize: "16px" }}
      />
    </div>
  );
}
