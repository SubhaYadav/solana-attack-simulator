'use client'

import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

interface SimulationPanelProps {
  vulnerability: {
    id: number
    title: string
    severity: string
  }
}

export function SimulationPanel({ vulnerability }: SimulationPanelProps) {
  const isVulnerable = vulnerability.id % 2 === 0

  return (
    <Card className="p-6 border-border bg-card/50 backdrop-blur">
      <h3 className="text-xl font-bold mb-6">Simulation Flow</h3>
      
      <div className="space-y-6">
        {/* Flow Diagram */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4 lg:gap-6">
          {/* User Wallet */}
          <div className="flex-1 p-4 rounded-lg border border-primary/30 bg-primary/5 text-center">
            <p className="text-sm text-muted-foreground mb-2">User Wallet</p>
            <p className="font-mono text-sm text-primary">0x7a2f...8b4d</p>
            <p className="text-xs text-muted-foreground mt-2">1000 SOL</p>
          </div>

          {/* Arrow */}
          <div className="hidden lg:flex items-center justify-center">
            <svg width="40" height="40" viewBox="0 0 40 40" className="text-primary">
              <path
                d="M10 20 L30 20"
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
              />
              <path
                d="M25 15 L30 20 L25 25"
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
              />
            </svg>
          </div>

          {/* Smart Contract */}
          <div className="flex-1 p-4 rounded-lg border border-secondary/30 bg-secondary/5 text-center">
            <p className="text-sm text-muted-foreground mb-2">Smart Contract</p>
            <p className="font-mono text-sm text-secondary">program_id</p>
            <p className="text-xs text-muted-foreground mt-2">Processing...</p>
          </div>

          {/* Arrow */}
          <div className="hidden lg:flex items-center justify-center">
            <svg width="40" height="40" viewBox="0 0 40 40" className={isVulnerable ? 'text-accent' : 'text-primary'}>
              <path
                d="M10 20 L30 20"
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
              />
              <path
                d="M25 15 L30 20 L25 25"
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
              />
            </svg>
          </div>

          {/* Attacker Wallet */}
          <div className={`flex-1 p-4 rounded-lg border text-center ${
            isVulnerable
              ? 'border-accent/30 bg-accent/5'
              : 'border-primary/30 bg-primary/5'
          }`}>
            <p className="text-sm text-muted-foreground mb-2">
              {isVulnerable ? 'Attacker Wallet' : 'Safe'}
            </p>
            <p className="font-mono text-sm">
              <span className={isVulnerable ? 'text-accent' : 'text-primary'}>
                {isVulnerable ? '0x4b1...9f2a' : 'Protected'}
              </span>
            </p>
            <p className={`text-xs mt-2 ${isVulnerable ? 'text-accent' : 'text-primary'}`}>
              {isVulnerable ? '+1000 SOL' : 'Attack blocked'}
            </p>
          </div>
        </div>

        {/* Status */}
        <div className="border-t border-border pt-6 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Simulation Status</span>
            <Badge className={isVulnerable ? 'bg-accent' : 'bg-primary'}>
              {isVulnerable ? '🔓 Exploited' : '🔒 Attack Prevented'}
            </Badge>
          </div>
          
          <div className="p-4 rounded-lg bg-muted/20 border border-muted/30">
            <p className="text-sm terminal-text">
              <span className={isVulnerable ? 'text-accent' : 'text-primary'}>
                {'>'} {isVulnerable
                  ? 'Vulnerability detected: Insufficient validation allows unauthorized fund transfer'
                  : 'All validation checks passed. Transaction prevented.'}
              </span>
            </p>
          </div>
        </div>
      </div>
    </Card>
  )
}
