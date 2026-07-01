import { ComponentProps } from "react";

type ButtonComponet = ComponentProps<"button">;
interface ButtonProps extends ButtonComponet {
    type: "button" | "submit",
    size?: "sm"| "lg" | "md";
    loading?: boolean;
    variant?: "dark" | "success" | "danger" | "secondary";
}

const sizeStyles = {
    sm: "px-3 py-1 text-sm",
    md: "px-4 py-2 text-base",
    lg: "px-6 py-3 text-lg",
  };

  const variantStyles = {
    dark: "bg-black text-white hover:bg-gray-800 ",
    success: "bg-green-600 text-white hover:bg-green-700",
    danger: "bg-red-600 text-white hover:bg-red-700",
    secondary: "bg-gray-200 text-black hover:bg-gray-300",
  };

const Button = ({type = "button",
  size = "md",
  loading = false,
  variant = "dark",
   children, ...props}: ButtonProps) => {
  return (
    <button type={type} className={`
        rounded-md font-medium transition focus:outline-none focus:ring-2 focus:ring-blue-500 
        ${sizeStyles[size]}
        ${variantStyles[variant]}`}
        disabled={loading} {...props}>
        {loading ? "loading" : children}
    </button>
  )
}

export default Button;
