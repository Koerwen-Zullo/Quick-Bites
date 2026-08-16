import { useEffect, useRef, useState } from "react";
import { usePassword } from "../hooks/usePassword";
import "../assets/css/PasswordModalPage.css";
interface PasswordModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PasswordModal({ isOpen, onClose }: PasswordModalProps) {
  const {
    setPassword,
    setServiceName,
    editPasswordAndServiceNameToggle,
    handlePassword,
    handleServiceName,
    currentPassword,
    currentServiceName,
    serviceNameResultMessage,
    passwordResultMessage,
    password,
    serviceName,
    isSettingPasswordAndServiceName,
  } = usePassword();

  const overlayRef = useRef<HTMLDivElement>(null);
  const [shouldRender, setShouldRender] = useState(isOpen);
  const [isVisible, setIsVisible] = useState(false);

  // Handles mount/unmount so the closing animation can play
  // before the modal is removed from the DOM
  useEffect(() => {
    if (isOpen) {
      setShouldRender(true);
      // next tick so the "enter" transition actually triggers
      requestAnimationFrame(() => setIsVisible(true));
    } else {
      setIsVisible(false);
      const timeout = setTimeout(() => setShouldRender(false), 300);
      return () => clearTimeout(timeout);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isOpen, onClose]);

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === overlayRef.current) onClose();
  };

  const handleSave = () => {
    handleServiceName();
    handlePassword();
  };

  if (!shouldRender) return null;
  return (
    <div
      className={`modal-overlay ${isVisible ? "modal-overlay--visible" : ""}`}
      ref={overlayRef}
      onClick={handleOverlayClick}
    >
      <div
        className={`modal-content ${isVisible ? "modal-content--visible" : ""}`}
        role="dialog"
        aria-modal="true"
      >
        <button
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Close"
        >
          &times;
        </button>

        <div className="password-service-container">
          <div className="current-entry-row">
            {currentServiceName || "No Service Name"} ||{" "}
            {currentPassword || "No Password"}
          </div>

          {isSettingPasswordAndServiceName && (
            <div className="modal-form">
              <label htmlFor="serviceName">Service Name</label>
              <input
                id="serviceName"
                type="text"
                placeholder="Service Name"
                value={serviceName}
                onChange={(e) => setServiceName(e.target.value)}
              />
              <div className="serviceNameResult">
                {serviceNameResultMessage}
              </div>

              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <div className="passwordResult">{passwordResultMessage}</div>
            </div>
          )}

          <div className="modal-actions">
            <button
              className="add-password-btn"
              onClick={editPasswordAndServiceNameToggle}
            >
              {isSettingPasswordAndServiceName ? "Cancel" : "Set Password"}
            </button>

            {isSettingPasswordAndServiceName && (
              <button className="save-password-btn" onClick={handleSave}>
                Save
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
