'use client'

import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'

const glossary = {
  Signer: 'An account that signs a transaction. In Anchor, use #[account(signer)] to ensure validation.',
  PDA: 'Program Derived Address - an account generated from program ID and seeds. Used for deterministic account creation.',
  CPI: 'Cross-Program Invocation - when one program calls another. Requires validating the target program ID.',
  Owner: 'The program ID that owns an account. Must be validated using account.owner checks.',
  'Account Validation': 'Verifying that accounts meet expected constraints before using them in instructions.',
  Constraint: 'Anchor attribute that enforces validation rules on accounts automatically.',
  'UncheckedAccount': 'AccountInfo type requiring manual validation. Dangerous without checks.',
  'Seed': 'Input used to derive a PDA. Must match exactly on redirection to prevent substitution attacks.',
  'Program ID': 'Unique identifier for a Solana program. Must be validated in CPI calls.',
  'Fund Transfer': 'Moving SOL or tokens between accounts. Requires owner validation.',
}

interface SecurityGlossaryTooltipProps {
  term: keyof typeof glossary
}

export function SecurityGlossaryTooltip({ term }: SecurityGlossaryTooltipProps) {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <span className="inline-flex items-center gap-1 cursor-help">
            <span className="neon-text font-medium">{term}</span>
            <span className="text-xs text-muted-foreground">?</span>
          </span>
        </TooltipTrigger>
        <TooltipContent className="max-w-sm bg-card border-border glow-green">
          <p className="text-sm text-foreground">{glossary[term]}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}
