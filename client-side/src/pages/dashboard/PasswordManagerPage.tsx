import { usePassword } from "../../hooks/usePassword";
export default function DashboardPage() {
  const {
    setPassword,
    password,
    isSettingPassword,
    passwordToggle,
    resultMessage,
    handlePassword,
    currentPassword,
    currentServiceName,
  } = usePassword();

  return (
    <>
      <div className="title-label">
        <h1>Password Manager</h1>
      </div>
      <div className="password-service-container">
        {currentServiceName || "No Service Name"} ||
        {currentPassword || "No Password"}||
        {isSettingPassword && (
          <input
            type="text"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        )}
        <button className="--add-password-btn" onClick={passwordToggle}>
          {isSettingPassword ? "Cancel" : "Set Password"}
        </button>
        {isSettingPassword && (
          <button className="--save-password-btn" onClick={handlePassword}>
            Save
          </button>
        )}
      </div>
      <div className="passwordResult">{resultMessage}</div>
    </>
  );
}
