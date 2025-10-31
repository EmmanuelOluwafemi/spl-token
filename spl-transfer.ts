import { Keypair, Connection, type Commitment, PublicKey } from "@solana/web3.js";
import { createMint, getOrCreateAssociatedTokenAccount, mintTo, transfer } from '@solana/spl-token';

import wallet from "/Users/mac/.config/solana/id.json" with { type: "json" };

// import keypair from the wallet file
const keypair = Keypair.fromSecretKey(new Uint8Array(wallet));

// Create a solana devnet connection
const commitment: Commitment = "confirmed";
const connection = new Connection("https://api.devnet.solana.com", commitment);

const token_decimals = 1_000_000n;

const mint = new PublicKey("Ex4G3zuCpeY9J25i3Jjy1fEpQcMm2TzcfdxwbNm2KANs");

const to = new PublicKey("FNLTGXdxzXSsNTzz2Ny12VP7o98kbuYeHHAaZ1a8GUfG");

const transferTokens = async () => {
    try {
        const fromTokenAccount = await getOrCreateAssociatedTokenAccount(
            connection,
            keypair,
            mint,
            keypair.publicKey
        );

        console.log(`From Token Account: ${fromTokenAccount.address.toBase58()}`);

        const toTokenAccount = await getOrCreateAssociatedTokenAccount(
            connection,
            keypair,
            mint,
            to
        );
        console.log(`To Token Account: ${toTokenAccount.address.toBase58()}`);

        const amount = 1_000_000n;

        const transferTx = await transfer(
            connection,
            keypair,
            fromTokenAccount.address,
            toTokenAccount.address,
            keypair.publicKey,
            amount
        );
        
        console.log(`Transfer successful! Transaction signature: ${transferTx}`);
        console.log(`View on Solana Explorer: https://explorer.solana.com/tx/${transferTx}?cluster=devnet`);
    } catch (error) {
        console.error('Error transferring tokens:', error);
    }
}

transferTokens();