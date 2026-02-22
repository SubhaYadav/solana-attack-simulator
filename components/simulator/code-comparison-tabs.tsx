'use client'

import { Card } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'

interface CodeComparisonTabsProps {
  vulnerability: {
    id: number
    title: string
  }
}

const codeExamples = {
  1: {
    vulnerable: `#[program]
pub mod vulnerable_contract {
  pub fn transfer(ctx: Context<Transfer>, amount: u64) -> Result<()> {
    // Missing signer validation!
    let user = &ctx.accounts.user;
    
    // Attacker can call this without signing
    transfer_funds(user, amount)?;
    Ok(())
  }
}`,
    secure: `#[program]
pub mod secure_contract {
  pub fn transfer(ctx: Context<Transfer>, amount: u64) -> Result<()> {
    // #[account(signer)] enforces signature
    let user = &ctx.accounts.user;
    
    require!(user.is_signer, CustomError::NotSigner);
    transfer_funds(user, amount)?;
    Ok(())
  }
}`,
  },
  2: {
    vulnerable: `#[derive(Accounts)]
pub struct InitAccount<'info> {
  #[account(mut)]
  pub data: UncheckedAccount<'info>,
  pub user: Signer<'info>,
}`,
    secure: `#[derive(Accounts)]
pub struct InitAccount<'info> {
  #[account(mut, owner = crate::id())]
  pub data: Account<'info, DataAccount>,
  pub user: Signer<'info>,
}`,
  },
  3: {
    vulnerable: `pub fn invoke_other(ctx: Context<InvokeOther>) -> Result<()> {
  let accounts = vec![
    ctx.accounts.target.to_account_info(),
  ];
  // Missing program ID validation!
  invoke(&instruction, &accounts)?;
  Ok(())
}`,
    secure: `pub fn invoke_other(ctx: Context<InvokeOther>) -> Result<()> {
  require!(
    ctx.accounts.target.key() == EXPECTED_PROGRAM_ID,
    CustomError::InvalidProgram
  );
  let accounts = vec![
    ctx.accounts.target.to_account_info(),
  ];
  invoke(&instruction, &accounts)?;
  Ok(())
}`,
  },
  4: {
    vulnerable: `let pda = Pubkey::find_program_address(
  &[b"wrong_seed"],
  &ctx.program_id,
).0;

require!(ctx.accounts.data.key() == pda, ...)?;`,
    secure: `let pda = Pubkey::find_program_address(
  &[b"correct_seed", user.key().as_ref()],
  &ctx.program_id,
).0;

require!(ctx.accounts.data.key() == pda, ...)?;`,
  },
  5: {
    vulnerable: `#[derive(Accounts)]
pub struct Withdraw<'info> {
  pub account: AccountInfo<'info>,
  pub user: Signer<'info>,
}`,
    secure: `#[derive(Accounts)]
pub struct Withdraw<'info> {
  #[account(owner = crate::id())]
  pub account: Account<'info, UserAccount>,
  pub user: Signer<'info>,
}`,
  },
  6: {
    vulnerable: `#[derive(Accounts)]
pub struct Execute<'info> {
  pub data: AccountInfo<'info>,
  pub user: Signer<'info>,
}`,
    secure: `#[derive(Accounts)]
pub struct Execute<'info> {
  #[account(mut, constraint = data.owner == crate::id())]
  pub data: Account<'info, DataAccount>,
  #[account(signer)]
  pub user: Signer<'info>,
}`,
  },
}

export function CodeComparisonTabs({ vulnerability }: CodeComparisonTabsProps) {
  const examples = codeExamples[vulnerability.id as keyof typeof codeExamples]

  return (
    <Tabs defaultValue="vulnerable" className="w-full">
      <TabsList className="grid w-full grid-cols-2 mb-6">
        <TabsTrigger value="vulnerable" className="data-[state=active]:bg-accent/20 data-[state=active]:text-accent">
          Vulnerable Code
        </TabsTrigger>
        <TabsTrigger value="secure" className="data-[state=active]:bg-primary/20 data-[state=active]:text-primary">
          Secure Code
        </TabsTrigger>
      </TabsList>

      <TabsContent value="vulnerable">
        <Card className="p-6 border-accent/30 bg-accent/5 backdrop-blur">
          <div className="flex items-center justify-between mb-4">
            <Badge className="bg-accent">Vulnerable</Badge>
            <span className="text-xs text-muted-foreground font-mono">Anchor Rust</span>
          </div>
          <pre className="bg-background/50 p-4 rounded-lg overflow-x-auto border border-border/30">
            <code className="terminal-text text-red-400">
              {examples?.vulnerable}
            </code>
          </pre>
          <div className="mt-4 p-4 rounded-lg bg-accent/10 border border-accent/20">
            <p className="text-sm font-medium text-accent mb-2">Vulnerability</p>
            <ul className="text-xs text-muted-foreground space-y-1">
              <li>• No proper validation constraints</li>
              <li>• Missing #[account(...)] attributes</li>
              <li>• Insufficient security checks</li>
            </ul>
          </div>
        </Card>
      </TabsContent>

      <TabsContent value="secure">
        <Card className="p-6 border-primary/30 bg-primary/5 backdrop-blur">
          <div className="flex items-center justify-between mb-4">
            <Badge className="bg-primary">Secure</Badge>
            <span className="text-xs text-muted-foreground font-mono">Anchor Rust</span>
          </div>
          <pre className="bg-background/50 p-4 rounded-lg overflow-x-auto border border-border/30">
            <code className="terminal-text text-green-400">
              {examples?.secure}
            </code>
          </pre>
          <div className="mt-4 p-4 rounded-lg bg-primary/10 border border-primary/20">
            <p className="text-sm font-medium text-primary mb-2">Security Features</p>
            <ul className="text-xs text-muted-foreground space-y-1">
              <li>✓ Proper validation constraints applied</li>
              <li>✓ Owner and signer checks in place</li>
              <li>✓ Anchor framework safeguards enabled</li>
            </ul>
          </div>
        </Card>
      </TabsContent>
    </Tabs>
  )
}
