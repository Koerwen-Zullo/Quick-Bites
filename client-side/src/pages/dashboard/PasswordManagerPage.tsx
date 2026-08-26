import { useState, useEffect } from "react";
import { PasswordModal } from "../../components/PasswordModal";
import "../../assets/css/PasswordManagerPage.css";
import { PasswordService } from "../../components/PasswordService";
import { usePass } from "../../context/passwordContext";
export default function PasswordManager() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { storedPasswords } = usePass();
  if (storedPasswords.length === 0) {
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

  return (
    <>
      <div className="password-manager-container">
        <div className="password-manager-title">
          <h1>Password Manager</h1>
        </div>
        <PasswordModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
      </div>
      <PasswordService />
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
    </>
  );
}
