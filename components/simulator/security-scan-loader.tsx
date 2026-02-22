'use client'

import { Card } from '@/components/ui/card'

export function SecurityScanLoader() {
  return (
    <Card className="p-8 border-border bg-card/50 backdrop-blur glow-green animate-pulse">
      <div className="text-center space-y-6">
        <div className="text-3xl font-bold neon-text">
          🔍 Scanning Smart Contract Security...
        </div>
        
        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-primary via-secondary to-primary animate-pulse rounded-full"></div>
          </div>
          <p className="text-sm text-muted-foreground">Analyzing vulnerability patterns...</p>
        </div>

        {/* Terminal Dots */}
        <div className="flex items-center justify-center gap-1">
          <span className="text-2xl text-primary animate-bounce" style={{ animationDelay: '0s' }}>.</span>
          <span className="text-2xl text-primary animate-bounce" style={{ animationDelay: '0.2s' }}>.</span>
          <span className="text-2xl text-primary animate-bounce" style={{ animationDelay: '0.4s' }}>.</span>
        </div>

        {/* Status Info */}
        <div className="grid grid-cols-3 gap-4 text-xs">
          <div className="p-3 rounded bg-card/50 border border-border/30">
            <p className="text-muted-foreground">Scanning</p>
            <p className="neon-text font-bold">Vulnerable Code</p>
          </div>
          <div className="p-3 rounded bg-card/50 border border-border/30">
            <p className="text-muted-foreground">Comparing</p>
            <p className="neon-text font-bold">Secure Code</p>
          </div>
          <div className="p-3 rounded bg-card/50 border border-border/30">
            <p className="text-muted-foreground">Generating</p>
            <p className="neon-text font-bold">Report</p>
          </div>
        </div>
      </div>
    </Card>
  )
}
