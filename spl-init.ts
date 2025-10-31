import { Keypair, Connection, type Commitment } from "@solana/web3.js";
import { createMint } from '@solana/spl-token';

import wallet from "/Users/mac/.config/solana/id.json" with { type: "json" };

// import keypair from the wallet file
const keypair = Keypair.fromSecretKey(new Uint8Array(wallet));

// Create a solana devnet connection
const commitment: Commitment = "confirmed";
const connection = new Connection("https://api.devnet.solana.com", commitment);

// Create a mint
const mint = await createMint(
    connection,
    keypair,
    keypair.publicKey,
    null,
    6, // 6 decimals
);

console.log("Mint created:", mint.toString());

// Mint address: Ex4G3zuCpeY9J25i3Jjy1fEpQcMm2TzcfdxwbNm2KANs