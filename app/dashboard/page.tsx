'use client'

import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'

export default function DashboardPage() {
  const stats = {
    vulnerabilitiesCovered: 6,
    simulationsRun: 12,
    challengesCompleted: 8,
    securityScore: 78,
  }

  const maturityLevels = [
    { level: 'Beginner', color: '#00ff88', current: true },
    { level: 'Intermediate', color: '#ff9f1c', current: false },
    { level: 'Advanced', color: '#4f46e5', current: false },
  ]

  const achievements = [
    {
      icon: '🛡',
      title: 'Security Explorer',
      description: 'Run 2 simulations',
      unlocked: true,
    },
    {
      icon: '🔐',
      title: 'Validation Defender',
      description: 'Complete a challenge',
      unlocked: true,
    },
    {
      icon: '🚀',
      title: 'CPI Guardian',
      description: 'Use flow comparison 5 times',
      unlocked: false,
    },
    {
      icon: '⚓',
      title: 'Anchor Master',
      description: 'Complete all challenges',
      unlocked: false,
    },
    {
      icon: '🔒',
      title: 'Security Expert',
      description: 'Achieve 90% security score',
      unlocked: false,
    },
    {
      icon: '🎓',
      title: 'Vulnerability Scholar',
      description: 'Learn all 6 vulnerabilities',
      unlocked: false,
    },
  ]

  return (
    <div className="min-h-screen p-6 lg:p-8 bg-gradient-to-br from-background via-background to-[#0d1424]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">
            <span className="neon-text">📊 Security Dashboard</span>
          </h1>
          <p className="text-muted-foreground">
            Track your learning progress and security mastery
          </p>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="p-6 border-border bg-card/50 backdrop-blur hover-glow">
            <p className="text-sm text-muted-foreground mb-2">Vulnerabilities Covered</p>
            <p className="text-4xl font-bold text-primary mb-2">{stats.vulnerabilitiesCovered}</p>
            <p className="text-xs text-muted-foreground">All critical Solana issues</p>
          </Card>

          <Card className="p-6 border-border bg-card/50 backdrop-blur hover-glow">
            <p className="text-sm text-muted-foreground mb-2">Simulations Run</p>
            <p className="text-4xl font-bold text-secondary mb-2">{stats.simulationsRun}</p>
            <p className="text-xs text-muted-foreground">Active explorations</p>
          </Card>

          <Card className="p-6 border-border bg-card/50 backdrop-blur hover-glow">
            <p className="text-sm text-muted-foreground mb-2">Challenges Completed</p>
            <p className="text-4xl font-bold text-primary mb-2">{stats.challengesCompleted}</p>
            <p className="text-xs text-muted-foreground">Knowledge tests passed</p>
          </Card>

          <Card className="p-6 border-border bg-card/50 backdrop-blur hover-glow">
            <p className="text-sm text-muted-foreground mb-2">Security Score</p>
            <p className="text-4xl font-bold text-secondary mb-2">{stats.securityScore}%</p>
            <p className="text-xs text-muted-foreground">Overall proficiency</p>
          </Card>
        </div>

        {/* Security Maturity */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <Card className="lg:col-span-2 p-8 border-border bg-card/50 backdrop-blur glow-green">
            <h2 className="text-xl font-bold mb-6">Security Maturity Level</h2>
            
            <div className="space-y-8">
              {maturityLevels.map((item, idx) => (
                <div key={idx}>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-4 h-4 rounded-full" style={{ backgroundColor: item.color }}></div>
                      <span className="font-medium">{item.level}</span>
                    </div>
                    {item.current && (
                      <Badge className="bg-primary">Current</Badge>
                    )}
                  </div>
                  <Progress value={item.current ? 65 : 0} className="h-2" />
                  <p className="text-xs text-muted-foreground mt-2">
                    {item.current
                      ? 'Keep exploring vulnerabilities to progress'
                      : 'Complete more challenges to unlock'}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 p-4 rounded-lg bg-primary/10 border border-primary/20">
              <p className="text-sm">
                <span className="neon-text font-bold">Recommendation:</span>
                <span className="text-muted-foreground ml-2">
                  Focus on CPI safety next. Complete 3 more CPI-related simulations to level up.
                </span>
              </p>
            </div>
          </Card>

          {/* Quick Stats */}
          <Card className="p-8 border-border bg-card/50 backdrop-blur">
            <h2 className="text-xl font-bold mb-6">Learning Insights</h2>
            
            <div className="space-y-4">
              <div className="p-4 rounded-lg bg-muted/20 border border-border/30">
                <p className="text-xs text-muted-foreground mb-1">Most Critical Concept</p>
                <p className="font-semibold text-primary">Account Validation</p>
              </div>

              <div className="p-4 rounded-lg bg-muted/20 border border-border/30">
                <p className="text-xs text-muted-foreground mb-1">Average Risk Awareness</p>
                <p className="font-semibold text-secondary">Good</p>
              </div>

              <div className="p-4 rounded-lg bg-muted/20 border border-border/30">
                <p className="text-xs text-muted-foreground mb-1">Secure Practices Score</p>
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex-1 h-2 bg-card rounded-full overflow-hidden">
                    <div className="h-full bg-primary" style={{ width: '78%' }}></div>
                  </div>
                  <span className="text-sm font-semibold text-primary">78%</span>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Achievements */}
        <Card className="p-8 border-border bg-card/50 backdrop-blur">
          <h2 className="text-2xl font-bold mb-6">Achievements Unlocked</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {achievements.map((achievement, idx) => (
              <div
                key={idx}
                className={`p-6 rounded-lg border transition-all ${
                  achievement.unlocked
                    ? 'border-primary/50 bg-primary/10 hover-glow'
                    : 'border-border/30 bg-muted/20 opacity-50'
                }`}
              >
                <div className="text-4xl mb-3">{achievement.icon}</div>
                <h3 className={`font-bold mb-1 ${achievement.unlocked ? 'text-foreground' : 'text-muted-foreground'}`}>
                  {achievement.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-3">
                  {achievement.description}
                </p>
                {achievement.unlocked && (
                  <div className="inline-flex items-center gap-1 text-xs text-primary font-semibold">
                    <span>✓</span> Unlocked
                  </div>
                )}
              </div>
            ))}
          </div>
        </Card>

        {/* Recommended Focus */}
        <Card className="mt-8 p-6 border-secondary/30 bg-gradient-to-r from-secondary/10 to-secondary/5">
          <h3 className="font-bold mb-3 text-secondary">Personalized Learning Path</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="p-3 rounded bg-background/50 border border-border/30">
              <p className="text-xs text-muted-foreground mb-1">Next Focus</p>
              <p className="font-semibold text-secondary">CPI Safety</p>
            </div>
            <div className="p-3 rounded bg-background/50 border border-border/30">
              <p className="text-xs text-muted-foreground mb-1">Challenge</p>
              <p className="font-semibold text-secondary">PDA Derivation</p>
            </div>
            <div className="p-3 rounded bg-background/50 border border-border/30">
              <p className="text-xs text-muted-foreground mb-1">Goal</p>
              <p className="font-semibold text-secondary">90% Score</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
