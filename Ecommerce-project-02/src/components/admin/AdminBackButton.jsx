import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function AdminBackButton() {
  const navigate = useNavigate();

  return (
    <button
      type="button"
      className="admin-secondary-button admin-back-button"
      onClick={() => navigate("/admin")}
      aria-label="Back to Admin Dashboard"
    >
      <ArrowLeft size={18} />
      Back to Dashboard
    </button>
  );
}
