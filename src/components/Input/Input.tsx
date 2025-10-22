import { useState } from "react";
import { Eye, EyeOff, X } from "lucide-react";
import "./Input.css";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  clearable?: boolean;
}

export const Input: React.FC<InputProps> = ({
  type = "text",
  clearable,
  ...props
}) => {
  const [value, setValue] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleClear = () => setValue("");
  const togglePassword = () => setShowPassword((p) => !p);

  return (
    <div className="input-wrapper">
      <input
        {...props}
        type={type === "password" && showPassword ? "text" : type}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="input-field"
      />
      {clearable && value && (
        <button className="input-btn clear-btn" onClick={handleClear}>
          <X size={16} />
        </button>
      )}
      {type === "password" && (
        <button className="input-btn eye-btn" onClick={togglePassword}>
          {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
        </button>
      )}
    </div>
  );
};
