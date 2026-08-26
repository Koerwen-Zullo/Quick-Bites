import { usePass } from "../context/passwordContext";

export function PasswordService() {
  const { storedServices, storedPasswords } = usePass();
  return (
    <div className="password-service-container">
      {storedServices.map((service, index) => (
        <div key={service}>
          <h2>{service}</h2>
          {storedPasswords[index]}
        </div>
      ))}
    </div>
  );
}
