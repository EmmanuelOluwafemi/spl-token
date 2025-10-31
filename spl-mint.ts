import { Keypair, Connection, type Commitment, PublicKey } from "@solana/web3.js";
import { createMint, getOrCreateAssociatedTokenAccount, mintTo } from '@solana/spl-token';

import wallet from "/Users/mac/.config/solana/id.json" with { type: "json" };

// import keypair from the wallet file
const keypair = Keypair.fromSecretKey(new Uint8Array(wallet));

// Create a solana devnet connection
const commitment: Commitment = "confirmed";
const connection = new Connection("https://api.devnet.solana.com", commitment);

const token_decimals = 1_000_000n;

const mint = new PublicKey("Ex4G3zuCpeY9J25i3Jjy1fEpQcMm2TzcfdxwbNm2KANs");

const mintTokens = async () => {
    try {
        const ata = await getOrCreateAssociatedTokenAccount(
            connection,
            keypair,
            mint,
            keypair.publicKey,
        )

        // Log the ATA address - this is where your tokens will be stored
        console.log(`Your ata is: ${ata.address.toBase58()}`);

        // Mint tokens to the ATA
        // This creates new tokens and sends them to the specified account
        const tx = await mintTo(
            connection,
            keypair,
            mint,
            ata.address,
            keypair.publicKey,
            token_decimals * 100n,
        )

        console.log(`Your mint txid: ${tx}`);
    } catch (error) {
        console.error('Error minting tokens:', error);
    }
};

mintTokens();