import { useState, useEffect } from "react";
import { checkPassword } from "../utils/authUtils";

const MIN_PASSWORD_LENGTH = 12;
const MIN_PASSWORD_SCORE = 3;
const MIN_SERVICE_NAME_LENGTH = 3;

const strengthMessages = [
  "",
  "Password is very weak",
  "Password is weak",
  "Password is medium",
  "Password is strong",
];

export function usePassword() {
  const [password, setPassword] = useState<string>("");
  const [serviceName, setServiceName] = useState<string>("");
  const [isSettingPasswordAndServiceName, setIsSettingPasswordAndServiceName] =
    useState<boolean>(false);
  const [currentPassword, setCurrentPassword] = useState<string>("");
  const [currentServiceName, setCurrentServiceName] = useState<string>("");
  const [passwordResultMessage, setPasswordResultMessage] =
    useState<string>("");
  const [serviceNameResultMessage, setServiceNameResultMessage] =
    useState<string>("");

  useEffect(() => {
    if (password.length > 0) {
      validatePasswordDynamically();
    } else {
      setPasswordResultMessage("");
    }
  }, [password]);

  useEffect(() => {
    if (serviceName.length > 0) {
      validateServiceNameDynamically();
    } else {
      setServiceNameResultMessage("");
    }
  }, [serviceName]);

  const editPasswordAndServiceNameToggle = () => {
    setIsSettingPasswordAndServiceName((prev) => !prev);
  };

  const validatePasswordDynamically = () => {
    if (password.trim().length < MIN_PASSWORD_LENGTH) {
      setPasswordResultMessage(
        `Password minimum length is ${MIN_PASSWORD_LENGTH}`,
      );
      return;
    }
    const passwordScore = checkPassword(password);
    const safeScore = Math.min(
      Math.max(passwordScore, 0),
      strengthMessages.length - 1,
    );
    setPasswordResultMessage(
      strengthMessages[safeScore] || "Password is very weak",
    );
  };

  const validateServiceNameDynamically = () => {
    if (serviceName.trim().length < MIN_SERVICE_NAME_LENGTH) {
      setServiceNameResultMessage(
        `Service name minimum length is ${MIN_SERVICE_NAME_LENGTH}`,
      );
      return;
    }
    setServiceNameResultMessage("Service name is valid");
  };

  const handleServiceName = () => {
    const trimmed = serviceName.trim();
    if (trimmed.length >= MIN_SERVICE_NAME_LENGTH) {
      setServiceNameResultMessage("Service name is valid");
      setCurrentServiceName(trimmed);
    } else if (trimmed.length === 0) {
      setServiceNameResultMessage("Service name is required");
    } else {
      setServiceNameResultMessage(
        `Service name minimum length is ${MIN_SERVICE_NAME_LENGTH}`,
      );
    }
  };

  const handlePassword = () => {
    if (password.trim().length < MIN_PASSWORD_LENGTH) {
      setPasswordResultMessage(
        `Password minimum length is ${MIN_PASSWORD_LENGTH}`,
      );
      return;
    }

    const score = checkPassword(password);

    if (score >= MIN_PASSWORD_SCORE) {
      setPasswordResultMessage("Password is strong and good for checking");
      setCurrentPassword(password);
      setIsSettingPasswordAndServiceName(false);
      setPassword("");
    } else {
      setPasswordResultMessage(strengthMessages[score] || "Password is weak");
    }
  };

  return {
    setPassword,
    setServiceName,
    editPasswordAndServiceNameToggle,
    validatePasswordDynamically,
    handlePassword,
    handleServiceName,
    currentPassword,
    currentServiceName,
    serviceNameResultMessage,
    passwordResultMessage,
    password,
    serviceName,
    isSettingPasswordAndServiceName,
  };
}
