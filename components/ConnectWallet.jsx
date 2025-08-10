import { useEffect, useState } from "react";
import { userSession, authenticate } from "../lib/auth"; // Import userSession & authenticate dari auth.js

export default function ConnectWallet() {
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    // Memeriksa status koneksi saat komponen dimuat
    if (userSession.isUserSignedIn()) {
      setUserData(userSession.loadUserData());
    }
  }, []);

  const handleDisconnect = () => {
    userSession.signUserOut("/");
    setUserData(null);
  };

  return (
    <div>
      {userData ? (
        <div>
          <p>Connected as: <strong>{userData.profile.stxAddress.testnet}</strong></p>
          <button onClick={handleDisconnect}>Disconnect Wallet</button>
        </div>
      ) : (
        <button onClick={authenticate}>Connect Stacks Wallet</button>
      )}
    </div>
  );
}