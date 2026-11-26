/* eslint-disable react/prop-types */
import { Link } from "react-router-dom";

const variants = {
  primary: "btn-primary",
  secondary: "btn-navy",
  navy: "btn-navy",
  outline: "btn-outline",
};

const Button = ({
  children,
  variant = "primary",
  className = "",
  // eslint-disable-next-line no-unused-vars
  size,
  // eslint-disable-next-line no-unused-vars
  slideHover,
  to,
  href,
  type = "button",
  ...props
}) => {
  const classes = `${variants[variant] || variants.primary} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
};

export default Button;
