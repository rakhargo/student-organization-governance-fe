import { useState } from "react";
import { openContractCall } from '@stacks/connect';
import { stringAsciiCV, uintCV, noneCV, someCV } from "@stacks/transactions";
import { contractAddress, contractName } from "../lib/contractConfig";
import { userSession, authenticate } from "../lib/auth";
import { STACKS_TESTNET } from "@stacks/network";

export default function CreateProposal() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [proposalType, setProposalType] = useState(1);
  const [amount, setAmount] = useState(0);

  const createProposal = async () => {
    if (!userSession.isUserSignedIn()) {
      authenticate();
      return;
    }
    
    // Siapkan argumen kontrak
    const options = {
      contractAddress,
      contractName,
      functionName: "create-proposal",
      functionArgs: [
        stringAsciiCV(title),
        stringAsciiCV(description),
        uintCV(Number(proposalType)),
        noneCV(), // Kita asumsikan target-address diisi nanti
        someCV(uintCV(Number(amount)))
      ],
      network: STACKS_TESTNET,
      appDetails: { name: "Student Organization Governance DAO", icon: "/favicon.ico" },
      onFinish: (data) => {
        alert("Proposal berhasil dibuat!");
      },
      userSession
    };

    await openContractCall(options);
  };

  return (
    <div>
      <h3>Buat Proposal Baru</h3>
      <input placeholder="Judul Proposal" value={title} onChange={(e) => setTitle(e.target.value)} />
      <textarea placeholder="Deskripsi" value={description} onChange={(e) => setDescription(e.target.value)}></textarea>
      <select value={proposalType} onChange={(e) => setProposalType(e.target.value)}>
        <option value="1">Pengajuan Dana</option>
        <option value="2">Persetujuan Program</option>
      </select>
      <input placeholder="Jumlah Dana (jika ada)" type="number" value={amount} onChange={(e) => setAmount(e.target.value)} />
      <button onClick={createProposal}>Buat Proposal</button>
    </div>
  );
}