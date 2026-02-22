'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

export default function Home() {
  const features = [
    {
      icon: '🎮',
      title: 'Interactive Attack Simulation',
      description: 'Watch real-time simulations of how Solana smart contracts get exploited'
    },
    {
      icon: '🧩',
      title: 'Security Challenge Mode',
      description: 'Test your knowledge with Anchor-specific vulnerability quizzes'
    },
    {
      icon: '📊',
      title: 'Real-Time Risk Dashboard',
      description: 'Track your security awareness with comprehensive metrics'
    },
    {
      icon: '📈',
      title: 'Learning Progress Tracking',
      description: 'Unlock achievements and level up your security expertise'
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-[#0d1424] p-6 lg:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Hero Section */}
        <section className="text-center py-12 lg:py-24">
          <div className="mb-6">
            <h1 className="text-4xl lg:text-6xl font-bold text-balance mb-4">
              <span className="neon-text">Learn How Solana</span>
              <br />
              <span className="text-foreground">Smart Contracts Get</span>
              <br />
              <span className="neon-text">Exploited</span>
            </h1>
          </div>
          
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8 text-balance">
            Master Anchor smart contract security through interactive simulations. 
            Understand real vulnerabilities before they're exploited in production.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/simulator">
              <Button className="w-full sm:w-auto h-12 px-8 bg-primary hover:bg-primary/80 text-background font-semibold rounded-lg glow-green">
                Start Simulation
              </Button>
            </Link>
            <Link href="/challenge">
              <Button className="w-full sm:w-auto h-12 px-8 bg-secondary hover:bg-secondary/80 text-background font-semibold rounded-lg glow-orange">
                Take Challenge
              </Button>
            </Link>
          </div>
        </section>

        {/* Feature Grid */}
        <section className="py-12 lg:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((feature, idx) => (
              <Card
                key={idx}
                className="p-6 lg:p-8 border-border bg-card/50 backdrop-blur hover-glow hover:bg-card/80"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-2 text-foreground">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </Card>
            ))}
          </div>
        </section>

        {/* Info Section */}
        <section className="py-12 lg:py-20 border-t border-border">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center">
              Master <span className="neon-text">Anchor Security</span>
            </h2>
            
            <Card className="p-8 border-border/50 bg-gradient-to-br from-card/50 to-card/20 glow-green">
              <div className="space-y-4 terminal-text">
                <p className="text-primary">
                  {'>'} Explore 6 critical Solana vulnerabilities
                </p>
                <p className="text-secondary">
                  {'>'} Learn proper account validation techniques
                </p>
                <p className="text-primary">
                  {'>'} Understand CPI safety and PDA derivation
                </p>
                <p className="text-muted-foreground">
                  {'>'} Build secure smart contracts with confidence
                </p>
              </div>
            </Card>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-12 text-center border-t border-border">
          <h2 className="text-2xl lg:text-3xl font-bold mb-4">Ready to Secure Your Code?</h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            Start exploring vulnerabilities and build production-ready Solana applications.
          </p>
          <Link href="/simulator">
            <Button className="h-12 px-8 bg-primary hover:bg-primary/80 text-background font-semibold rounded-lg glow-green">
              Explore Vulnerabilities
            </Button>
          </Link>
        </section>
      </div>
    </div>
  )
}
