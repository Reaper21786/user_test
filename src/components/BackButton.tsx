import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
const BackButton = ({
  text = "Back",
  onClick,
  iconOnly = false,
  className = ""
}: {
  text?: string;
  onClick?: () => void;
  iconOnly?: boolean;
  className?: string;
}) => {
  const navigate = useNavigate();
  return (
    <button
      onClick={onClick || (() => navigate(-1))}
      className={`flex items-center gap-2 rounded-lg p-2 transition-colors hover:bg-gray-100 ${className}`}
    >
      {iconOnly ? (
        <ArrowLeft className="h-5 w-5" />
      ) : (
        <>
          <ArrowLeft className="h-5 w-5" />
          <p>{text}</p>
        </>
      )}
    </button>
  );
};

export default BackButton;
