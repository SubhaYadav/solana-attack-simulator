'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

interface FlowComparisonPanelProps {
  vulnerability: {
    id: number
    title: string
  }
}

export function FlowComparisonPanel({ vulnerability }: FlowComparisonPanelProps) {
  const [showComparison, setShowComparison] = useState(false)

  return (
    <div className="space-y-4">
      <Button
        onClick={() => setShowComparison(!showComparison)}
        className="w-full h-12 border border-primary/30 bg-primary/10 hover:bg-primary/20 text-primary font-semibold rounded-lg"
      >
        {showComparison ? '✕ Hide' : '⚖ Compare Secure vs Vulnerable'}
      </Button>

      {showComparison && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Vulnerable Version */}
          <Card className="p-6 border-accent/30 bg-accent/5 backdrop-blur">
            <div className="flex items-center gap-2 mb-4">
              <Badge className="bg-accent">Vulnerable</Badge>
              <span className="text-xs text-muted-foreground">No Validation</span>
            </div>

            <div className="space-y-4">
              {/* Flow */}
              <div className="space-y-2">
                <div className="p-3 rounded-lg border border-accent/30 bg-background/50">
                  <p className="text-sm font-mono text-accent">User Transaction</p>
                </div>
                
                <div className="flex justify-center">
                  <svg width="24" height="24" viewBox="0 0 24 24" className="text-accent">
                    <path d="M12 5v14M12 19l-4-4M12 19l4-4" stroke="currentColor" strokeWidth="2" fill="none" />
                  </svg>
                </div>

                <div className="p-3 rounded-lg border border-accent/30 bg-background/50">
                  <p className="text-sm font-mono text-accent">No Owner Check</p>
                </div>

                <div className="flex justify-center">
                  <svg width="24" height="24" viewBox="0 0 24 24" className="text-accent">
                    <path d="M12 5v14M12 19l-4-4M12 19l4-4" stroke="currentColor" strokeWidth="2" fill="none" />
                  </svg>
                </div>

                <div className="p-3 rounded-lg border border-accent/30 bg-background/50">
                  <p className="text-sm font-mono text-accent">Funds Transferred</p>
                </div>
              </div>

              {/* Status */}
              <div className="mt-6 p-4 rounded-lg bg-accent/10 border border-accent/30">
                <p className="text-sm text-accent font-bold">Status: Exploited</p>
                <p className="text-xs text-muted-foreground mt-2">
                  Red arrows indicate vulnerable data flow allowing unauthorized access.
                </p>
              </div>
            </div>
          </Card>

          {/* Secure Version */}
          <Card className="p-6 border-primary/30 bg-primary/5 backdrop-blur">
            <div className="flex items-center gap-2 mb-4">
              <Badge className="bg-primary">Secure</Badge>
              <span className="text-xs text-muted-foreground">With Validation</span>
            </div>

            <div className="space-y-4">
              {/* Flow */}
              <div className="space-y-2">
                <div className="p-3 rounded-lg border border-primary/30 bg-background/50">
                  <p className="text-sm font-mono text-primary">User Transaction</p>
                </div>
                
                <div className="flex justify-center">
                  <svg width="24" height="24" viewBox="0 0 24 24" className="text-primary">
                    <path d="M12 5v14M12 19l-4-4M12 19l4-4" stroke="currentColor" strokeWidth="2" fill="none" />
                  </svg>
                </div>

                <div className="p-3 rounded-lg border border-primary/30 bg-background/50">
                  <p className="text-sm font-mono text-primary">Owner Validation ✓</p>
                </div>

                <div className="flex justify-center">
                  <svg width="24" height="24" viewBox="0 0 24 24" className="text-primary">
                    <path d="M12 5v14M12 19l-4-4M12 19l4-4" stroke="currentColor" strokeWidth="2" fill="none" />
                  </svg>
                </div>

                <div className="p-3 rounded-lg border border-primary/30 bg-background/50">
                  <p className="text-sm font-mono text-primary">Attack Blocked</p>
                </div>
              </div>

              {/* Status */}
              <div className="mt-6 p-4 rounded-lg bg-primary/10 border border-primary/30">
                <p className="text-sm text-primary font-bold">Status: Attack Prevented</p>
                <p className="text-xs text-muted-foreground mt-2">
                  Green arrows indicate secure flow with proper validation checks in place.
                </p>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}
