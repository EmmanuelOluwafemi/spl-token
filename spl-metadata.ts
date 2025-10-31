import wallet from "/Users/mac/.config/solana/id.json" with { type: "json" };

import { createUmi } from "@metaplex-foundation/umi-bundle-defaults"
import { 
    createMetadataAccountV3,
    createV1,
    findMetadataPda,
    mplTokenMetadata,
    TokenStandard, 
    // CreateMetadataAccountV3InstructionAccounts, 
    // CreateMetadataAccountV3InstructionArgs,
    // DataV2Args
} from "@metaplex-foundation/mpl-token-metadata";
import { mplToolbox } from "@metaplex-foundation/mpl-toolbox";
import { createSignerFromKeypair, signerIdentity, publicKey, createGenericFile, percentAmount } from "@metaplex-foundation/umi";
import { base58 } from '@metaplex-foundation/umi/serializers'
import { irysUploader } from '@metaplex-foundation/umi-uploader-irys'
import fs from 'fs'

// Define our mint address
const mintAddress = publicKey("Ex4G3zuCpeY9J25i3Jjy1fEpQcMm2TzcfdxwbNm2KANs");

// Create a UMI connection
const umi = createUmi('https://api.devnet.solana.com').use(mplTokenMetadata())
.use(mplToolbox()).use(irysUploader());
const keypair = umi.eddsa.createKeypairFromSecretKey(new Uint8Array(wallet));
const signer = createSignerFromKeypair(umi, keypair);
umi.use(signerIdentity(signer));

const  addMetadata = async () => {
    try {
        // Load image from local file
        const imageFile = fs.readFileSync('./opal-logo.png');
        
        const umiImageFile = createGenericFile(imageFile, "opa-logo.png", { 
            tags: [
                {
                    name: "contentType",
                    value: "image/png"
                }
            ]
         });
        
        const [imageUrl] = await umi.uploader.upload([umiImageFile]).catch((error) => {
            console.error("Error uploading image:", error);
            throw error;
        })
        
        const metadata = {
            name: "Opal",
            symbol: "OPA",
            description: "Opal is a meme token on Solana",
            image: imageUrl,
            external_url: "https://opal.com",
            attributes: [
                {
                    trait_type: "Type",
                    value: "Meme Token"
                }
            ]
        }
        
        const metadataUri = await umi.uploader.uploadJson(metadata).catch((error) => {
            console.error("Error uploading metadata:", error);
            throw error;
        })
        
        console.log("Metadata uploaded:", metadataUri);

        // derive the metadata account that will store our metadata data onchain
        const metadataAccountAddress = await findMetadataPda(umi, {
            mint: mintAddress,
        });

        // create the transaction to create the metadata account
        const tx = await createV1(umi, {
            mint: mintAddress,
            authority: umi.identity,
            payer: umi.identity,
            updateAuthority: umi.identity,
            name: metadata.name,
            symbol: metadata.symbol,
            uri: metadataUri,
            sellerFeeBasisPoints: percentAmount(5.5),
            tokenStandard: TokenStandard.Fungible,
        }).sendAndConfirm(umi)

        let [txSig] = base58.deserialize(tx.signature);
	    console.log(`https://explorer.solana.com/tx/${txSig}?cluster=devnet`);

    } catch (error) {
        console.error('Error creating metadata account:', error);
    }
}


addMetadata();