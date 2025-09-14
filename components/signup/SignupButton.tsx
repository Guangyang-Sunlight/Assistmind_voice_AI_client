import { Button } from "@/components/ui/button";

interface SignupButtonProps {
  children: React.ReactNode;
  onClick: () => void;
  variant?: "default" | "outline";
  className?: string;
  fullWidth?: boolean;
  disabled?: boolean;
}

export function SignupButton({
  children,
  onClick,
  variant = "default",
  className = "",
  fullWidth = true,
  disabled = false,
}: SignupButtonProps) {
  const baseClasses =
    "h-14 text-base font-manrope font-bold";
  const widthClasses = fullWidth ? "w-full" : "lg:w-[193px]";
  const variantClasses =
    variant === "default"
      ? "bg-[#4A48FF] rounded-xl hover:bg-[#3A38EF] text-white"
      : "bg-transparent rounded-xl border-2 border-gray-300 text-gray-700";

  return (
    <Button
      onClick={onClick}
      variant={variant}
      className={`${baseClasses} ${widthClasses} ${variantClasses} ${className}`}
      disabled={disabled}
    >
      {children}
    </Button>
  );
}
