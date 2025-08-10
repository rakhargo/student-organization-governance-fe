import { useState } from "react";
import { openContractCall } from '@stacks/connect';
import { principalCV, uintCV } from "@stacks/transactions";
import { contractAddress, contractName } from "../lib/contractConfig";
import { userSession, authenticate } from "../lib/auth";
import { STACKS_TESTNET } from "@stacks/network";

export default function RegisterMember() {
  const [address, setAddress] = useState("");
  const [status, setStatus] = useState("");

  const registerMember = async () => {
    if (!userSession.isUserSignedIn()) {
      authenticate();
      return;
    }

    if (!address || !status) {
      alert("Alamat dan status wajib diisi");
      return;
    }

    const options = {
      contractAddress,
      contractName,
      functionName: "register-member",
      functionArgs: [
        principalCV(address),
        uintCV(Number(status))
      ],
      network: STACKS_TESTNET,
      appDetails: { name: "Student Organization Governance DAO", icon: "/favicon.ico" },
      onFinish: (data) => {
        alert("Pendaftaran anggota berhasil!");
      },
      userSession
    };

    await openContractCall(options);
  };

  const styles = {
    container: {
      padding: 24,
      fontFamily: "'Inter', sans-serif",
      maxWidth: 420,
      margin: "auto",
      backgroundColor: "#1e1e2f",
      borderRadius: 16,
      boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
      color: "#e4e6eb",
    },
    heading: {
      textAlign: "center",
      color: "#ffffff",
      fontSize: "1.6rem",
      marginBottom: 20,
    },
    input: {
      width: "100%",
      padding: 12,
      marginBottom: 12,
      border: "1px solid #333",
      borderRadius: 10,
      backgroundColor: "#2a2a40",
      color: "#fff",
      fontSize: "1rem",
      outline: "none",
    },
    button: {
      width: "100%",
      padding: 12,
      background: "linear-gradient(135deg, #7f5af0, #2cb67d)",
      color: "white",
      border: "none",
      borderRadius: 10,
      cursor: "pointer",
      fontWeight: "bold",
      fontSize: "1rem",
      transition: "all 0.2s ease",
    },
    buttonHover: {
      filter: "brightness(1.1)",
    },
    divider: {
      margin: "20px 0",
      border: "none",
      borderTop: "1px solid #333",
    },
    balanceText: {
      textAlign: "center",
      fontSize: "1.1rem",
      color: "#00ffad",
    },
  };

  return (
    <div>
      <h3>Daftar Anggota Baru</h3>
      <input
        placeholder="Alamat Anggota"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
      />
      <input
        placeholder="Status (1: Anggota, 3: Ketua Bidang, 5: Ketua Ormawa)"
        type="number"
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      />
      <button onClick={registerMember}>Daftar Anggota</button>
    </div>
  );
}