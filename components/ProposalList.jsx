import { useEffect, useState } from "react";
import { fetchCallReadOnlyFunction, uintCV, cvToJSON } from "@stacks/transactions";
import { STACKS_TESTNET } from "@stacks/network";
import { contractAddress, contractName } from "../lib/contractConfig";

export default function ProposalList() {
  const [proposals, setProposals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAllProposals = async () => {
      try {
        setLoading(true);

        // Ambil ID proposal berikutnya untuk mengetahui jumlah total proposal
        const nextIdResult = await fetchCallReadOnlyFunction({
          contractAddress,
          contractName,
          functionName: "get-next-proposal-id",
          functionArgs: [],
          senderAddress: contractAddress,
          network: STACKS_TESTNET,
        });

        const nextProposalId = cvToJSON(nextIdResult).value;
        const allProposals = [];

        // Loop untuk mengambil setiap proposal satu per satu
        for (let i = 1; i < nextProposalId; i++) {
          const proposalResult = await fetchCallReadOnlyFunction({
            contractAddress,
            contractName,
            functionName: "get-proposal-by-id",
            functionArgs: [uintCV(i)],
            senderAddress: contractAddress,
            network:STACKS_TESTNET,
          });
          console.log("Proposal fetched:", proposalResult);
          const proposalData = cvToJSON(proposalResult).value;
          if (proposalData) {
            allProposals.push({ id: i, ...proposalData });
          }
        }
        setProposals(allProposals);
      } catch (error) {
        console.error("Failed to fetch proposals:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAllProposals();
  }, []);

  if (loading) {
    return <div>Loading proposals...</div>;
  }

  return (
    <div>
      <h3>Current Proposals</h3>
      {proposals.length === 0 ? (
        <p>No proposals found.</p>
      ) : (
        proposals.map((p) => (
          <div key={p.id} style={{ border: '1px solid gray', margin: '10px', padding: '10px' }}>
            <h4>Title: {p.title.value}</h4>
            <p>Description: {p.description.value}</p>
            <p>Created by: {p.creator.value}</p>
            <p>Votes For: {p['votes-for'].value}, Votes Against: {p['votes-against'].value}</p>
            <p>Status: {p.executed.value ? 'Executed' : 'Pending'}</p>
          </div>
        ))
      )}
    </div>
  );
}