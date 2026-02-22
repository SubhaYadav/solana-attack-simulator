'use client'

import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'

export default function ReportPage() {
  const learningReport = {
    simulationsCompleted: 12,
    challengesCompleted: 8,
    securityScore: 78,
    strongestConcept: 'Account Validation',
    weakestConcept: 'CPI Safety',
    learningProgressPercentage: 65,
  }

  const conceptsStrength = [
    { name: 'Account Validation', strength: 85 },
    { name: 'Signer Validation', strength: 80 },
    { name: 'Owner Validation', strength: 75 },
    { name: 'PDA Derivation', strength: 70 },
    { name: 'CPI Safety', strength: 55 },
    { name: 'Constraint Checks', strength: 65 },
  ]

  const recommendedFocus = [
    {
      concept: 'CPI Safety',
      reason: 'Most commonly missed in real exploits',
      actions: [
        'Complete 3 more CPI-focused simulations',
        'Take the CPI Challenge quiz',
        'Review Anchor CPI documentation',
      ],
    },
    {
      concept: 'PDA Seed Derivation',
      reason: 'Critical for deterministic account creation',
      actions: [
        'Study seed generation patterns',
        'Simulate seed mismatch scenarios',
        'Practice seed validation implementation',
      ],
    },
    {
      concept: 'Advanced Constraints',
      reason: 'Prevents many edge case vulnerabilities',
      actions: [
        'Explore all Anchor constraint options',
        'Combine multiple constraints effectively',
        'Test edge cases in your code',
      ],
    },
  ]

  return (
    <div className="min-h-screen p-6 lg:p-8 bg-gradient-to-br from-background via-background to-[#0d1424]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">
            <span className="neon-text">📑 Security Learning Report</span>
          </h1>
          <p className="text-muted-foreground">
            Your comprehensive progress analysis and personalized learning insights
          </p>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="p-6 border-border bg-card/50 backdrop-blur hover-glow">
            <p className="text-sm text-muted-foreground mb-2">Simulations Completed</p>
            <p className="text-4xl font-bold text-primary mb-2">
              {learningReport.simulationsCompleted}
            </p>
            <p className="text-xs text-muted-foreground">Real-world scenarios</p>
          </Card>

          <Card className="p-6 border-border bg-card/50 backdrop-blur hover-glow">
            <p className="text-sm text-muted-foreground mb-2">Challenges Completed</p>
            <p className="text-4xl font-bold text-secondary mb-2">
              {learningReport.challengesCompleted}
            </p>
            <p className="text-xs text-muted-foreground">Knowledge tests</p>
          </Card>

          <Card className="p-6 border-border bg-card/50 backdrop-blur hover-glow">
            <p className="text-sm text-muted-foreground mb-2">Overall Security Score</p>
            <p className="text-4xl font-bold neon-text mb-2">
              {learningReport.securityScore}%
            </p>
            <p className="text-xs text-muted-foreground">Proficiency level</p>
          </Card>

          <Card className="p-6 border-border bg-card/50 backdrop-blur hover-glow">
            <p className="text-sm text-muted-foreground mb-2">Learning Progress</p>
            <p className="text-4xl font-bold text-secondary mb-2">
              {learningReport.learningProgressPercentage}%
            </p>
            <p className="text-xs text-muted-foreground">Curriculum complete</p>
          </Card>
        </div>

        {/* Key Findings */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Strongest Area */}
          <Card className="p-6 border-primary/30 bg-primary/10 backdrop-blur">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Strongest Concept</p>
                <p className="text-2xl font-bold text-primary">
                  {learningReport.strongestConcept}
                </p>
                <p className="text-xs text-muted-foreground mt-3">
                  You demonstrate excellent understanding of account validation and ownership checks.
                </p>
              </div>
              <div className="text-3xl">🏆</div>
            </div>
          </Card>

          {/* Development Area */}
          <Card className="p-6 border-secondary/30 bg-secondary/10 backdrop-blur">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Area for Growth</p>
                <p className="text-2xl font-bold text-secondary">
                  {learningReport.weakestConcept}
                </p>
                <p className="text-xs text-muted-foreground mt-3">
                  Focus on program ID validation and secure program invocation patterns.
                </p>
              </div>
              <div className="text-3xl">🎯</div>
            </div>
          </Card>
        </div>

        {/* Concept Strength Analysis */}
        <Card className="mb-8 p-8 border-border bg-card/50 backdrop-blur glow-green">
          <h2 className="text-2xl font-bold mb-6">Concept Mastery Analysis</h2>
          
          <div className="space-y-4">
            {conceptsStrength.map((concept, idx) => (
              <div key={idx}>
                <div className="flex items-center justify-between mb-2">
                  <p className="font-medium">{concept.name}</p>
                  <span className={`text-sm font-bold ${
                    concept.strength >= 75
                      ? 'text-primary'
                      : concept.strength >= 65
                      ? 'text-secondary'
                      : 'text-accent'
                  }`}>
                    {concept.strength}%
                  </span>
                </div>
                <Progress value={concept.strength} className="h-2" />
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 rounded-lg bg-primary/10 border border-primary/20">
            <p className="text-sm text-muted-foreground">
              <span className="font-bold text-primary">Insight:</span> Your strongest areas are
              foundational concepts. Continue building advanced skills in program invocation patterns.
            </p>
          </div>
        </Card>

        {/* Recommended Focus Areas */}
        <div>
          <h2 className="text-2xl font-bold mb-6">Personalized Learning Path</h2>
          
          <div className="space-y-6">
            {recommendedFocus.map((item, idx) => (
              <Card key={idx} className="p-6 border-border bg-card/50 backdrop-blur hover-glow">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <Badge className="bg-secondary mb-3">Priority {idx + 1}</Badge>
                    <h3 className="text-xl font-bold">{item.concept}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{item.reason}</p>
                  </div>
                  <div className="text-3xl">
                    {idx === 0 && '🚨'}
                    {idx === 1 && '⚓'}
                    {idx === 2 && '🔐'}
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-sm font-medium text-foreground mb-3">Recommended Actions:</p>
                  {item.actions.map((action, actionIdx) => (
                    <div key={actionIdx} className="flex gap-3 text-sm">
                      <span className="text-primary font-bold">→</span>
                      <p className="text-muted-foreground">{action}</p>
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Learning Timeline */}
        <Card className="mt-8 p-8 border-border bg-card/50 backdrop-blur">
          <h2 className="text-2xl font-bold mb-6">Your Learning Journey</h2>
          
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-lg bg-primary/20 border border-primary/50 flex items-center justify-center flex-shrink-0">
                <span className="text-lg">✓</span>
              </div>
              <div className="flex-1">
                <p className="font-bold">Completed Fundamentals</p>
                <p className="text-sm text-muted-foreground">
                  Mastered account validation, signer checks, and owner verification.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-lg bg-secondary/20 border border-secondary/50 flex items-center justify-center flex-shrink-0">
                <span className="text-lg">→</span>
              </div>
              <div className="flex-1">
                <p className="font-bold">Current Focus: CPI Safety</p>
                <p className="text-sm text-muted-foreground">
                  Learn secure cross-program invocation patterns and program ID validation.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-lg bg-muted/20 border border-border/30 flex items-center justify-center flex-shrink-0">
                <span className="text-lg">○</span>
              </div>
              <div className="flex-1">
                <p className="font-bold text-muted-foreground">Advanced Patterns</p>
                <p className="text-sm text-muted-foreground">
                  Master complex constraint combinations and edge case handling.
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Next Steps */}
        <Card className="mt-8 p-6 border-primary/30 bg-gradient-to-r from-primary/10 to-primary/5">
          <h3 className="font-bold mb-3 text-lg">Recommended Next Steps</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-lg bg-background/50 border border-border/30">
              <p className="text-xs text-muted-foreground mb-2">Priority 1</p>
              <p className="font-semibold text-primary">Complete 3 CPI Simulations</p>
            </div>
            <div className="p-4 rounded-lg bg-background/50 border border-border/30">
              <p className="text-xs text-muted-foreground mb-2">Priority 2</p>
              <p className="font-semibold text-secondary">Take Challenge Quiz #4</p>
            </div>
            <div className="p-4 rounded-lg bg-background/50 border border-border/30">
              <p className="text-xs text-muted-foreground mb-2">Priority 3</p>
              <p className="font-semibold text-secondary">Review Learn Section</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
