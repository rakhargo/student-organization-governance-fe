// test.js
import { fetchCallReadOnlyFunction, cvToJSON } from "@stacks/transactions";
import { STACKS_TESTNET } from "@stacks/network";

const contractAddress = "ST2ZJR3R5T65RHDWOEX4KEBYFZINOCQV7V2KY31F5PK";
const contractName = "student-organization-governance";

async function testFetch() {
  try {
    const result = await fetchCallReadOnlyFunction({
      contractAddress,
      contractName,
      functionName: "get-next-proposal-id",
      functionArgs: [],
      senderAddress: contractAddress, // Gunakan alamat kontrak sebagai sender
      network: STACKS_TESTNET,
    });

    const nextId = cvToJSON(result).value;
    console.log(`Contract found! Next proposal ID is: ${nextId}`);
  } catch (error) {
    console.error("Error fetching contract:", error);
    if (error.message) {
      console.error("Detailed error message:", error.message);
    }
  }
}

testFetch();