export const Button = ({
  children,
  size = "md",
  variant = "primary",
  className = "",
  type = "button",
  disabled = false,
  onClick,
}) => {
  const baseClasses =
    "relative overflow-hidden rounded-full font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors bg-blue-500  hover:bg-blue-600 duration-300 inline-flex items-center justify-center hidden md:inline-flex gap-2";

  const sizeClasses = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  const variantClasses = {
    primary: "bg-primary text-white hover:bg-primary-dark focus:ring-primary",
    outline:
      "border border-primary text-primary hover:bg-primary hover:text-white focus:ring-primary",
    ghost: "text-primary hover:bg-primary/10 focus:ring-primary",
  };

  const classes = `
    ${baseClasses}
    ${sizeClasses[size] || sizeClasses.md}
    ${variantClasses[variant] || variantClasses.primary}
    ${disabled ? "opacity-50 cursor-not-allowed" : ""}
    ${className}
  `;

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={classes}
    >
      <span className="relative flex items-center justify-center gap-2">
        {children}
      </span>
    </button>
  );
};
