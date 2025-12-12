require("dotenv").config();
const { ethers } = require("ethers");

const provider = new ethers.JsonRpcProvider(process.env.RPC_URL);
const wallet = new ethers.Wallet(process.env.PRIVATE_KEY, provider);

// ERC20 ABI (minimal)
const abi = [
  "function transfer(address to, uint256 amount) public returns(bool)"
];

const token = new ethers.Contract(process.env.TOKEN_ADDRESS, abi, wallet);

// Example: your Base members
// Add: address + nomis points
const members = [
  { address: "0x1111...", nomis: 63 },
  { address: "0x2222...", nomis: 44 },
  { address: "0x3333...", nomis: 82 },
];

async function main() {
  const amount = ethers.parseUnits(process.env.AMOUNT_PER_USER, 18);

  for (const user of members) {
    if (user.nomis >= 50) {
      console.log(`Sending ${amount} tokens to ${user.address}`);

      const tx = await token.transfer(user.address, amount);
      await tx.wait();

      console.log(`✔ Airdrop sent → ${user.address}`);
    } else {
      console.log(`✖ Skipped (Nomis < 50): ${user.address}`);
    }
  }
}

main().catch(console.error);
