const Button = ({ children }) => {
  return (
    <button className="bg-[var(--color-accent)] rounded-lg p-2 font-semibold text-black">
      {children}
    </button>
  );
};

export default Button;
