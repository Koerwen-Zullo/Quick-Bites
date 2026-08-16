import { useState } from "react";
import { PasswordModal } from "../../components/PasswordModalPage";
import "../../assets/css/PasswordManagerPage.css";
export default function PasswordManager() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="password-manager-container">
      <div className="password-manager-title">
        <h1>Password Manager</h1>
      </div>

      <div className="password-manager-actions">
        <button
          className="add-password-btn"
          onClick={() => setIsModalOpen(true)}
          aria-label="Add new password"
        >
          +
        </button>
      </div>

      <PasswordModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
}
