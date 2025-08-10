// import { Connect } from "../lib/auth"; // Anggap kita punya komponen Connect
import RegisterMember from "../components/RegisterMember";
import CreateProposal from "../components/CreateProposal";
import ProposalList from "../components/ProposalList"; // Komponen untuk menampilkan data

export default function Home() {
  return (
    <div>
      {/* <Connect /> */}
      <h1>Governance Dashboard</h1>
      <RegisterMember />
      <CreateProposal />
      <ProposalList />
    </div>
  )
}