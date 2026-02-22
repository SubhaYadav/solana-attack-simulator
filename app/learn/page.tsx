'use client'

import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { SecurityGlossaryTooltip } from '@/components/security-glossary-tooltip'

export default function LearnPage() {
  const insights = [
    {
      title: 'Account Validation in Solana',
      description: 'The Solana ledger stores data in accounts. Each account has an owner field that identifies which program controls it. Failing to validate this can allow attackers to swap your expected account with one they control.',
      riskLevel: 'Critical',
    },
    {
      title: 'Cross-Program Invocation (CPI) Security',
      description: 'When your program calls another program, you must validate that the called program is what you expect. Attackers can create fake programs that intercept and redirect fund transfers.',
      riskLevel: 'Critical',
    },
    {
      title: 'PDA Derivation and Seed Safety',
      description: 'Program Derived Addresses must use unique, unpredictable seeds. If seeds are reused or predictable, attackers can create PDAs and claim ownership of accounts meant for legitimate users.',
      riskLevel: 'High',
    },
  ]

  return (
    <div className="min-h-screen p-6 lg:p-8 bg-gradient-to-br from-background via-background to-[#0d1424]">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">
            <span className="neon-text">📚 Learning Center</span>
          </h1>
          <p className="text-muted-foreground">
            Understand Solana smart contract security fundamentals
          </p>
        </div>

        {/* Account Model */}
        <Card className="mb-8 p-8 border-border bg-card/50 backdrop-blur glow-green">
          <h2 className="text-2xl font-bold mb-6">Solana Account Model</h2>
          
          <div className="space-y-6">
            {/* Visual Diagram */}
            <div className="p-6 rounded-lg bg-background/50 border border-border/30">
              <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
                {/* Program */}
                <div className="text-center flex-1">
                  <div className="w-16 h-16 mx-auto mb-3 rounded-lg bg-primary/20 border border-primary/50 flex items-center justify-center">
                    <span className="text-2xl">⚙</span>
                  </div>
                  <p className="font-bold">Program</p>
                  <p className="text-xs text-muted-foreground mt-2">Executable code</p>
                </div>

                <div className="text-primary text-2xl">→</div>

                {/* Accounts */}
                <div className="text-center flex-1">
                  <div className="w-16 h-16 mx-auto mb-3 rounded-lg bg-secondary/20 border border-secondary/50 flex items-center justify-center">
                    <span className="text-2xl">📦</span>
                  </div>
                  <p className="font-bold">Accounts</p>
                  <p className="text-xs text-muted-foreground mt-2">Program state</p>
                </div>

                <div className="text-primary text-2xl">→</div>

                {/* Signer */}
                <div className="text-center flex-1">
                  <div className="w-16 h-16 mx-auto mb-3 rounded-lg bg-primary/20 border border-primary/50 flex items-center justify-center">
                    <span className="text-2xl">🔑</span>
                  </div>
                  <p className="font-bold">
                    <SecurityGlossaryTooltip term="Signer" />
                  </p>
                  <p className="text-xs text-muted-foreground mt-2">Authorization</p>
                </div>

                <div className="text-primary text-2xl">→</div>

                {/* PDA */}
                <div className="text-center flex-1">
                  <div className="w-16 h-16 mx-auto mb-3 rounded-lg bg-secondary/20 border border-secondary/50 flex items-center justify-center">
                    <span className="text-2xl">🔗</span>
                  </div>
                  <p className="font-bold">
                    <SecurityGlossaryTooltip term="PDA" />
                  </p>
                  <p className="text-xs text-muted-foreground mt-2">Derived address</p>
                </div>
              </div>
            </div>

            {/* Component Explanations */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div className="p-4 rounded-lg bg-primary/5 border border-primary/30">
                <p className="text-sm font-medium text-primary mb-2">
                  <SecurityGlossaryTooltip term="Owner" /> Field
                </p>
                <p className="text-sm text-muted-foreground">
                  Each account stores which program owns it. Always validate this field to ensure accounts are managed by your program, not an attacker's.
                </p>
              </div>

              <div className="p-4 rounded-lg bg-secondary/5 border border-secondary/30">
                <p className="text-sm font-medium text-secondary mb-2">
                  <SecurityGlossaryTooltip term="Constraint" /> System
                </p>
                <p className="text-sm text-muted-foreground">
                  Anchor constraints automate validation. Using #[account(...)] attributes prevents manual validation errors.
                </p>
              </div>

              <div className="p-4 rounded-lg bg-primary/5 border border-primary/30">
                <p className="text-sm font-medium text-primary mb-2">
                  <SecurityGlossaryTooltip term="Account Validation" />
                </p>
                <p className="text-sm text-muted-foreground">
                  Verify accounts meet all expected constraints before using them. Check ownership, signer status, and data types.
                </p>
              </div>

              <div className="p-4 rounded-lg bg-secondary/5 border border-secondary/30">
                <p className="text-sm font-medium text-secondary mb-2">
                  <SecurityGlossaryTooltip term="Program ID" /> Validation
                </p>
                <p className="text-sm text-muted-foreground">
                  In CPI calls, always verify the program ID matches your expected target to prevent redirection attacks.
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Real-World Insights */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-6">Real-World Vulnerability Patterns</h2>
          
          <div className="space-y-4">
            {insights.map((insight, idx) => (
              <Card
                key={idx}
                className="p-6 border-border bg-card/50 backdrop-blur hover-glow"
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-lg font-bold flex-1">{insight.title}</h3>
                  <Badge
                    className={
                      insight.riskLevel === 'Critical'
                        ? 'bg-accent'
                        : 'bg-secondary'
                    }
                  >
                    {insight.riskLevel}
                  </Badge>
                </div>
                <p className="text-muted-foreground">
                  {insight.description}
                </p>
                <div className="mt-4 p-3 rounded-lg bg-background/50 border border-border/30 text-xs terminal-text">
                  <p className="text-muted-foreground">
                    {'>'} Learn how to prevent this vulnerability in the Attack Simulator
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Key Concepts */}
        <Card className="p-8 border-border bg-card/50 backdrop-blur">
          <h2 className="text-2xl font-bold mb-6">Essential Anchor Concepts</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <h3 className="font-bold text-primary mb-2">#[account(signer)]</h3>
                <p className="text-sm text-muted-foreground">
                  Enforces cryptographic signature validation. Use this on accounts that must authorize transactions.
                </p>
              </div>

              <div>
                <h3 className="font-bold text-primary mb-2">#[account(owner = ...)]</h3>
                <p className="text-sm text-muted-foreground">
                  Validates that an account is owned by a specific program. Critical for preventing account substitution.
                </p>
              </div>

              <div>
                <h3 className="font-bold text-primary mb-2">Account&lt;'info, T&gt;</h3>
                <p className="text-sm text-muted-foreground">
                  Type-safe account wrapper that validates data structure. Preferred over UncheckedAccount in most cases.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="font-bold text-secondary mb-2">Signer&lt;'info&gt;</h3>
                <p className="text-sm text-muted-foreground">
                  Ensures an account has signed the current transaction. Use for authorization checks.
                </p>
              </div>

              <div>
                <h3 className="font-bold text-secondary mb-2">require!(..., Error)</h3>
                <p className="text-sm text-muted-foreground">
                  Validation macro for custom checks. Essential for implementing business logic constraints.
                </p>
              </div>

              <div>
                <h3 className="font-bold text-secondary mb-2">UncheckedAccount&lt;'info&gt;</h3>
                <p className="text-sm text-muted-foreground">
                  Raw account without validation. Use only when necessary and always manually validate.
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Call to Action */}
        <Card className="mt-8 p-6 text-center border-primary/30 bg-gradient-to-r from-primary/10 to-primary/5">
          <h3 className="text-xl font-bold mb-2">Ready to Test Your Knowledge?</h3>
          <p className="text-muted-foreground mb-4">
            Apply these concepts to solve real vulnerability scenarios.
          </p>
          <a
            href="/challenge"
            className="inline-block px-8 py-3 rounded-lg bg-primary hover:bg-primary/80 text-background font-semibold smooth-transition glow-green"
          >
            Start Challenge Mode
          </a>
        </Card>
      </div>
    </div>
  )
}
