# SPL Token

A hands-on collection of TypeScript scripts showing how to create, mint, transfer, and add metadata to **SPL Tokens** on Solana.


## 🧠 What’s Inside

This project walks you through:

* 🪙 **Creating a Token Mint** — your token’s “factory”
* 🧾 **Minting Tokens** — actually creating your coins
* 💸 **Transferring Tokens** — sending tokens between wallets
* 🖼️ **Adding Metadata** — giving your token a name, logo, and description (via Metaplex)

All examples are built for **Solana Devnet**, so you can safely experiment without using real SOL.

---

## ⚙️ Before You Begin

Make sure you have:

* Node.js **v18+**
* **pnpm** (or npm/yarn)
* A **Solana wallet** at `~/.config/solana/id.json`
* Some **Devnet SOL** → [Get from Solana Faucet](https://faucet.solana.com/)
* Basic **TypeScript** knowledge helps too

---

## 🧩 Setup

```bash
# Go to your project directory
cd spl-token

# Install dependencies
pnpm install
# or
npm install
```

Check your wallet:

```bash
solana-keygen new
```

You should now have a keypair at:

```
~/.config/solana/id.json
```

---

## 🌐 Configuration

### Wallet

Each script uses your default Solana wallet (`~/.config/solana/id.json`).
To use a different one, just update this line in the scripts:

```ts
import wallet from "/path/to/your/wallet.json" with { type: "json" };
```

### Network

By default, all scripts connect to **Devnet**:

```ts
const connection = new Connection("https://api.devnet.solana.com");
```

You can switch to:

* Mainnet → `https://api.mainnet-beta.solana.com`
* Testnet → `https://api.testnet.solana.com`

> ⚠️ Don’t use real SOL on mainnet unless you know exactly what you’re doing.

---

## 🧱 Scripts Overview

### 1️⃣ Create Token Mint (`spl-init.ts`)

Creates your token’s “factory” — the mint account.
You’ll define who can mint tokens, set decimals, and get your **mint address**.

```bash
pnpm spl-init
```

Example output:

```
Mint created: Ex4G3zuCpeY9J25i3Jjy1fEpQcMm2TzcfdxwbNm2KANs
```
<img width="2880" height="1634" alt="image" src="https://github.com/user-attachments/assets/c0310f3a-8e77-4163-af64-7a7923205c4a" />

### 2️⃣  Add Token Metadata (`spl-metadata.ts`)

This makes your token come alive — name, symbol, description, and image.

```bash
pnpm spl-metadata
```

Before running:

* Add your mint address
* Make sure you have an image file (e.g., `opal-logo.png`)

Output example:

```
Metadata uploaded: https://ipfs.io/ipfs/[metadata.json]
Explorer: https://explorer.solana.com/tx/[Tx]?cluster=devnet
```

<img width="2880" height="1634" alt="image" src="https://github.com/user-attachments/assets/12ff9c15-4353-4452-8a2c-411e78d2f093" />

---

### 3️⃣  Mint Tokens (`spl-mint.ts`)

Now you can mint some of your tokens into your wallet.

```bash
pnpm spl-mint
```

Before running:

* Paste your mint address from step 1
* Adjust the token amount

Output example:

```
Your ATA: [Your Token Account]
Minted 1000 tokens ✅
Tx: [Transaction Signature]
```
<img width="2880" height="1634" alt="image" src="https://github.com/user-attachments/assets/1c1f76a8-ecad-4ffd-bc31-7790c4f94c0d" />

---

### 4️⃣ Transfer Tokens (`spl-transfer.ts`)

Send tokens to another wallet!

```bash
pnpm spl-transfer
```

Before running:

* Update your mint address
* Set the recipient wallet
* Adjust token amount

Output example:

```
Transfer successful! ✨
View: https://explorer.solana.com/tx/[Tx]?cluster=devnet
```
<img width="2880" height="1634" alt="image" src="https://github.com/user-attachments/assets/a8ea51b6-476e-4ec0-8e06-46ad836aba09" />

---

## Key Concepts (Made Simple)

| Concept                            | What It Means                                                       |
| ---------------------------------- | ------------------------------------------------------------------- |
| **Mint**                           | The source or “factory” for your tokens.                            |
| **ATA** (Associated Token Account) | The token account tied to your wallet for a specific token type.    |
| **Token Account**                  | Where your tokens actually live.                                    |
| **Metadata**                       | The “profile” of your token — name, symbol, logo, description, etc. |

---

## Typical Workflow

Here’s how you’ll usually move through things:

1. **Create a Mint**

   ```bash
   pnpm spl-init
   ```
2. **Mint Tokens**

   ```bash
   pnpm spl-mint
   ```
3. **Add Metadata**

   ```bash
   pnpm spl-metadata
   ```
4. **Transfer Tokens**

   ```bash
   pnpm spl-transfer
   ```

## 🧰 Troubleshooting

| Issue                     | Cause                         | Fix                                               |
| ------------------------- | ----------------------------- | ------------------------------------------------- |
| **Insufficient funds**    | No Devnet SOL                 | Get SOL from [Faucet](https://faucet.solana.com/) |
| **Account not found**     | Wrong mint address            | Double-check your mint                            |
| **Invalid keypair**       | Missing or broken wallet file | Recreate with `solana-keygen new`                 |
| **Metadata upload fails** | IPFS/Irys error               | Retry later or check connection                   |

---

## 📚 Resources

* [SPL Token Docs](https://spl.solana.com/token)
* [Solana Cookbook: Tokens](https://solanacookbook.com/references/token.html)
* [Metaplex Docs](https://developers.metaplex.com/)
* [Solana Explorer](https://explorer.solana.com/)
