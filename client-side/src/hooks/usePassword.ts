import { useState, useEffect } from "react";
import { checkPassword } from "../utils/authUtils";
import { usePass } from "../context/passwordContext";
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
  const [passwordResultMessage, setPasswordResultMessage] =
    useState<string>("");
  const [serviceNameResultMessage, setServiceNameResultMessage] =
    useState<string>("");

  const { addEntry } = usePass();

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

  const handleSubmit = () => {
    const trimmedService = serviceName.trim();

    if (trimmedService.length === 0) {
      setServiceNameResultMessage("Service name is required");
      return;
    }
    if (trimmedService.length < MIN_SERVICE_NAME_LENGTH) {
      setServiceNameResultMessage(
        `Service name minimum length is ${MIN_SERVICE_NAME_LENGTH}`,
      );
      return;
    }

    if (password.trim().length < MIN_PASSWORD_LENGTH) {
      setPasswordResultMessage(
        `Password minimum length is ${MIN_PASSWORD_LENGTH}`,
      );
      return;
    }

    const score = checkPassword(password);
    if (score < MIN_PASSWORD_SCORE) {
      setPasswordResultMessage(strengthMessages[score] || "Password is weak");
      return;
    }

    setPasswordResultMessage("Password is strong and good for checking");
    addEntry(serviceName, password);
    setIsSettingPasswordAndServiceName(false);
    setPassword("");
  };

  return {
    setPassword,
    setServiceName,
    editPasswordAndServiceNameToggle,
    validatePasswordDynamically,
    handleSubmit,
    serviceNameResultMessage,
    passwordResultMessage,
    password,
    serviceName,
    isSettingPasswordAndServiceName,
    setIsSettingPasswordAndServiceName,
  };
}
