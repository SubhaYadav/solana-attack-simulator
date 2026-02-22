'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'

const checklistItems = [
  {
    id: 1,
    category: 'Account Validation',
    items: [
      { text: 'Validate signer status with #[account(signer)]', priority: 'critical' },
      { text: 'Check account.owner matches program_id', priority: 'critical' },
      { text: 'Verify data account types with Account<T>', priority: 'critical' },
      { text: 'Avoid UncheckedAccount unless necessary', priority: 'high' },
    ],
  },
  {
    id: 2,
    category: 'Program Derived Addresses',
    items: [
      { text: 'Use unique, unpredictable seeds', priority: 'critical' },
      { text: 'Include user keys in seed derivation', priority: 'critical' },
      { text: 'Verify PDA matches expected address', priority: 'high' },
      { text: 'Document seed derivation logic', priority: 'medium' },
    ],
  },
  {
    id: 3,
    category: 'Cross-Program Invocation',
    items: [
      { text: 'Validate program ID before CPI', priority: 'critical' },
      { text: 'Use constraint checks for CPI targets', priority: 'high' },
      { text: 'Verify instruction format with called program', priority: 'high' },
      { text: 'Handle CPI failures gracefully', priority: 'medium' },
    ],
  },
  {
    id: 4,
    category: 'Anchor Best Practices',
    items: [
      { text: 'Apply all available Anchor constraints', priority: 'high' },
      { text: 'Use custom error types', priority: 'high' },
      { text: 'Implement proper error messages', priority: 'medium' },
      { text: 'Test with malicious input', priority: 'medium' },
    ],
  },
  {
    id: 5,
    category: 'Data Integrity',
    items: [
      { text: 'Initialize accounts with safe defaults', priority: 'high' },
      { text: 'Validate input data ranges', priority: 'high' },
      { text: 'Prevent integer overflow/underflow', priority: 'critical' },
      { text: 'Implement proper access controls', priority: 'critical' },
    ],
  },
  {
    id: 6,
    category: 'Testing & Deployment',
    items: [
      { text: 'Test all instruction paths with valid input', priority: 'high' },
      { text: 'Test all instruction paths with invalid input', priority: 'high' },
      { text: 'Perform security audit before mainnet', priority: 'critical' },
      { text: 'Use gradual rollout strategy', priority: 'high' },
    ],
  },
]

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case 'critical':
      return 'bg-accent/20 text-accent border-accent/30'
    case 'high':
      return 'bg-secondary/20 text-secondary border-secondary/30'
    default:
      return 'bg-muted/20 text-muted-foreground border-border/30'
  }
}

export default function ChecklistPage() {
  const [completed, setCompleted] = useState<number[]>([])

  const toggleItem = (id: number) => {
    setCompleted((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const totalItems = checklistItems.reduce((sum, cat) => sum + cat.items.length, 0)
  const completionPercentage = (completed.length / totalItems) * 100

  const handleDownloadPDF = () => {
    // Create a simple text-based PDF representation
    const content = `SOLANA ATTACK SIMULATOR - SECURITY CHECKLIST
================================================================================

${checklistItems
  .map(
    (category) =>
      `${category.category.toUpperCase()}
${'-'.repeat(80)}
${category.items
  .map((item, idx) => {
    const itemId = category.id * 100 + idx
    const isCompleted = completed.includes(itemId)
    return `${isCompleted ? '[✓]' : '[ ]'} ${item.text} [${item.priority.toUpperCase()}]`
  })
  .join('\n')}
`
  )
  .join('\n')}

Progress: ${completed.length}/${totalItems} items completed (${Math.round(completionPercentage)}%)

Generated: ${new Date().toLocaleDateString()}
================================================================================`

    const blob = new Blob([content], { type: 'text/plain' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'solana-security-checklist.txt'
    a.click()
  }

  return (
    <div className="min-h-screen p-6 lg:p-8 bg-gradient-to-br from-background via-background to-[#0d1424]">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">
            <span className="neon-text">📋 Security Checklist</span>
          </h1>
          <p className="text-muted-foreground">
            Essential security checks before deploying your Solana programs
          </p>
        </div>

        {/* Progress Card */}
        <Card className="p-6 mb-8 border-border bg-card/50 backdrop-blur">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm text-muted-foreground">Completion Status</p>
              <p className="text-2xl font-bold text-primary">{completed.length}/{totalItems}</p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-secondary">{Math.round(completionPercentage)}%</p>
              <p className="text-xs text-muted-foreground">Checked</p>
            </div>
          </div>
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-300"
              style={{ width: `${completionPercentage}%` }}
            ></div>
          </div>
        </Card>

        {/* Checklist */}
        <div className="space-y-6 mb-8">
          {checklistItems.map((category) =>
            category.items.map((item, itemIdx) => {
              const itemId = category.id * 100 + itemIdx
              const isCompleted = completed.includes(itemId)

              return (
                <Card
                  key={itemId}
                  className="p-4 border-border bg-card/50 backdrop-blur hover:bg-card/80 smooth-transition"
                >
                  <div className="flex items-start gap-4">
                    <Checkbox
                      id={`item-${itemId}`}
                      checked={isCompleted}
                      onCheckedChange={() => toggleItem(itemId)}
                      className="mt-1 border-border"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <Label
                          htmlFor={`item-${itemId}`}
                          className={`flex-1 cursor-pointer font-medium ${
                            isCompleted ? 'text-muted-foreground line-through' : 'text-foreground'
                          }`}
                        >
                          {item.text}
                        </Label>
                        <Badge className={`${getPriorityColor(item.priority)} text-xs`}>
                          {item.priority.toUpperCase()}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground mt-2">
                        {category.category}
                      </p>
                    </div>
                  </div>
                </Card>
              )
            })
          )}
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Button
            onClick={handleDownloadPDF}
            className="flex-1 h-12 border border-primary/30 bg-primary/10 hover:bg-primary/20 text-primary font-semibold rounded-lg smooth-transition"
          >
            📥 Download Checklist
          </Button>
          <Button
            onClick={() => {
              setCompleted([])
            }}
            className="flex-1 h-12 border border-border bg-card hover:bg-card/80 text-foreground font-semibold rounded-lg smooth-transition"
          >
            🔄 Reset Progress
          </Button>
        </div>

        {/* Tips */}
        <Card className="mt-8 p-6 border-border/30 bg-gradient-to-r from-card/30 to-card/10">
          <h3 className="font-bold mb-3">Deployment Safety Tips</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex gap-2">
              <span className="text-primary">✓</span>
              <span>Start with Devnet and Testnet before moving to Mainnet</span>
            </li>
            <li className="flex gap-2">
              <span className="text-primary">✓</span>
              <span>Have a third-party security audit completed</span>
            </li>
            <li className="flex gap-2">
              <span className="text-primary">✓</span>
              <span>Use gradual rollout with amount limits initially</span>
            </li>
            <li className="flex gap-2">
              <span className="text-primary">✓</span>
              <span>Implement admin upgrade authority for critical fixes</span>
            </li>
            <li className="flex gap-2">
              <span className="text-primary">✓</span>
              <span>Maintain emergency pause functionality</span>
            </li>
          </ul>
        </Card>
      </div>
    </div>
  )
}
