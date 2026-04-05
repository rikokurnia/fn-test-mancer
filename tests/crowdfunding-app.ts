import * as anchor from "@anchor-lang/core";
import { Program } from "@anchor-lang/core";
import { BN } from "bn.js";
import { assert } from "chai";

describe("crowdfunding-app", () => {
  const provider = anchor.AnchorProvider.env();
  anchor.setProvider(provider);

  // Menggunakan Program tanpa generic agar tidak bentrok dengan Yarn PnP
  const program = anchor.workspace.CrowdfundingApp as Program;
  const creator = provider.wallet;

  // Derivasi PDA Campaign
  const [campaignPDA] = anchor.web3.PublicKey.findProgramAddressSync(
    [Buffer.from("campaign"), creator.publicKey.toBuffer()],
    program.programId
  );

  // Derivasi PDA Vault
  const [vaultPDA] = anchor.web3.PublicKey.findProgramAddressSync(
    [Buffer.from("vault"), campaignPDA.toBuffer()],
    program.programId
  );

  it("1. Create a campaign (Goal 1 SOL, Deadline tomorrow)", async () => {
    const goal = new BN(1 * anchor.web3.LAMPORTS_PER_SOL);
    const tomorrow = Math.floor(Date.now() / 1000) + 86400;

    await program.methods
      .createCampaign(goal, new BN(tomorrow))
      .accounts({
        campaign: campaignPDA,
        vault: vaultPDA,
        creator: creator.publicKey,
        systemProgram: anchor.web3.SystemProgram.programId,
      })
      .rpc();

    const campaignAccount = await program.account.campaign.fetch(campaignPDA);
    assert.ok(campaignAccount.goal.eq(goal));
    console.log("✅ Campaign created!");
  });

  it("2. Contribute 0.6 SOL", async () => {
    const amount = new BN(0.6 * anchor.web3.LAMPORTS_PER_SOL);
    
    await program.methods
      .contribute(amount)
      .accounts({
        campaign: campaignPDA,
        vault: vaultPDA,
        donor: creator.publicKey,
        systemProgram: anchor.web3.SystemProgram.programId,
      })
      .rpc();

    const campaignAccount = await program.account.campaign.fetch(campaignPDA);
    assert.ok(campaignAccount.raised.gt(new BN(0)));
    console.log("✅ Contributed 0.6 SOL");
  });

  it("3. Contribute 0.5 SOL (Total 1.1 SOL - Goal Reached)", async () => {
    const amount = new BN(0.5 * anchor.web3.LAMPORTS_PER_SOL);
    
    await program.methods
      .contribute(amount)
      .accounts({
        campaign: campaignPDA,
        vault: vaultPDA,
        donor: creator.publicKey,
        systemProgram: anchor.web3.SystemProgram.programId,
      })
      .rpc();

    const campaignAccount = await program.account.campaign.fetch(campaignPDA);
    assert.ok(campaignAccount.raised.gte(campaignAccount.goal));
    console.log("✅ Contributed 0.5 SOL, Goal Reached!");
  });
});