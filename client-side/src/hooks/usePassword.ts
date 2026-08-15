import { useState, useEffect } from "react";
import { checkPassword } from "../utils/authUtils";

const MIN_PASSWORD_LENGTH = 12;
const MIN_PASSWORD_SCORE = 3;
const strengthMessages = [
  "",
  "Password is very weak",
  "Password is weak",
  "Password is medium",
  "Password is strong",
];

export function usePassword() {
  const [password, setPassword] = useState<string>("");
  const [isSettingPassword, setIsSettingPassword] = useState<boolean>(false);
  const [currentPassword, setCurrentPassword] = useState<string>("");
  const [currentServiceName, setCurrentServiceName] = useState<string>("");
  const [resultMessage, setResultMessage] = useState<string>("");

  useEffect(() => {
    if (password.length > 0) {
      validatePasswordDynamically();
    }
    if (currentServiceName.length > 0) {
      validateServiceNameDynamically();
    }
  }, [password, currentServiceName]);

  const passwordToggle = () => {
    setIsSettingPassword((prev) => !prev);
  };

  const validatePasswordDynamically = () => {
    if (password.length < MIN_PASSWORD_LENGTH) {
      setResultMessage(`Password minimum length is ${MIN_PASSWORD_LENGTH}`);
      return;
    }
    const passwordScore = checkPassword(password);
    setResultMessage(strengthMessages[passwordScore]);
  };

  const validateServiceNameDynamically = () => {
    if (currentServiceName.length < 1) {
      setResultMessage(`Service name is required`);
      return;
    }
    setResultMessage("");
  };
  const handlePassword = () => {
    const score = checkPassword(password);

    if (score >= MIN_PASSWORD_SCORE) {
      setResultMessage("Password is strong and good for checking");
      setCurrentPassword(password);
      setIsSettingPassword(false);
      setPassword("");
    } else {
      setResultMessage("Password is weak");
    }
  };
  return {
    setPassword,
    passwordToggle,
    validatePasswordDynamically,
    handlePassword,
    currentPassword,
    resultMessage,
    password,
    isSettingPassword,
    currentServiceName,
  };
}
