/* eslint-disable react/prop-types */
const PageShell = ({ children, surface = false, className = "" }) => (
  <div className={`w-full ${surface ? "bg-surface" : "bg-white"} ${className}`}>
    {children}
  </div>
);

export default PageShell;
