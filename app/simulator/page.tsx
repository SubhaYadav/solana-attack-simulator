'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { SecurityScanLoader } from '@/components/simulator/security-scan-loader'
import { SimulationPanel } from '@/components/simulator/simulation-panel'
import { FlowComparisonPanel } from '@/components/simulator/flow-comparison-panel'
import { CodeComparisonTabs } from '@/components/simulator/code-comparison-tabs'
import { SecurityGlossaryTooltip } from '@/components/security-glossary-tooltip'

const vulnerabilities = [
  {
    id: 1,
    title: 'Missing Signer Validation',
    description: 'Account not validated with #[account(signer)]',
    impact: 'Critical',
    difficulty: 'Easy',
    severity: 'red',
  },
  {
    id: 2,
    title: 'UncheckedAccount Usage',
    description: 'Using UncheckedAccount without validation checks',
    impact: 'Critical',
    difficulty: 'Easy',
    severity: 'red',
  },
  {
    id: 3,
    title: 'Unsafe CPI Invocation',
    description: 'Not validating program ID in cross-program invocations',
    impact: 'High',
    difficulty: 'Medium',
    severity: 'orange',
  },
  {
    id: 4,
    title: 'PDA Seed Mismatch',
    description: 'Incorrect seed derivation allowing unauthorized access',
    impact: 'High',
    difficulty: 'Medium',
    severity: 'orange',
  },
  {
    id: 5,
    title: 'Missing Owner Validation',
    description: 'Not verifying account.owner matches expected program',
    impact: 'Critical',
    difficulty: 'Easy',
    severity: 'red',
  },
  {
    id: 6,
    title: 'Missing Constraint Checks',
    description: 'Anchor constraints not applied to accounts',
    impact: 'High',
    difficulty: 'Medium',
    severity: 'orange',
  },
]

export default function SimulatorPage() {
  const [selectedVuln, setSelectedVuln] = useState(vulnerabilities[0])
  const [isScanning, setIsScanning] = useState(false)
  const [showComparison, setShowComparison] = useState(false)

  const handleRunSimulation = () => {
    setIsScanning(true)
    setShowComparison(false)
    setTimeout(() => {
      setIsScanning(false)
      setShowComparison(true)
    }, 2500)
  }

  const severityColors = {
    red: 'text-accent border-accent/30 bg-accent/5',
    orange: 'text-secondary border-secondary/30 bg-secondary/5',
  }

  return (
    <div className="min-h-screen p-6 lg:p-8 bg-gradient-to-br from-background via-background to-[#0d1424]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">
            <span className="neon-text">⚔ Attack Simulator</span>
          </h1>
          <p className="text-muted-foreground">
            Explore 6 critical Solana Anchor vulnerabilities with live simulations
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Vulnerabilities List */}
          <div className="lg:col-span-1">
            <Card className="p-4 border-border bg-card/50 backdrop-blur sticky top-6">
              <h2 className="font-bold mb-4">Vulnerabilities</h2>
              <div className="space-y-2 max-h-[600px] overflow-y-auto">
                {vulnerabilities.map((vuln) => (
                  <button
                    key={vuln.id}
                    onClick={() => setSelectedVuln(vuln)}
                    className={`w-full text-left p-3 rounded-lg smooth-transition ${
                      selectedVuln.id === vuln.id
                        ? 'bg-primary/20 border border-primary/50 glow-green'
                        : 'border border-border/30 hover:bg-card/50'
                    }`}
                  >
                    <div className="text-sm font-medium">{vuln.title}</div>
                    <div className="text-xs text-muted-foreground mt-1">
                      {vuln.difficulty}
                    </div>
                  </button>
                ))}
              </div>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Vulnerability Details */}
            <Card className="p-6 border-border bg-card/50 backdrop-blur glow-green">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 className="text-2xl font-bold mb-2">{selectedVuln.title}</h2>
                  <p className="text-muted-foreground">{selectedVuln.description}</p>
                </div>
                <div className="flex gap-2">
                  <div className={`px-3 py-1 rounded text-sm font-medium border ${severityColors[selectedVuln.severity as keyof typeof severityColors]}`}>
                    {selectedVuln.impact}
                  </div>
                </div>
              </div>

              {/* Run Simulation Button */}
              <Button
                onClick={handleRunSimulation}
                disabled={isScanning}
                className="w-full h-12 bg-primary hover:bg-primary/80 text-background font-semibold rounded-lg glow-green"
              >
                {isScanning ? 'Scanning...' : '▶ Run Simulation'}
              </Button>
            </Card>

            {/* Security Scan Loader */}
            {isScanning && <SecurityScanLoader />}

            {/* Simulation Results */}
            {!isScanning && showComparison && (
              <>
                <SimulationPanel vulnerability={selectedVuln} />
                <FlowComparisonPanel vulnerability={selectedVuln} />
              </>
            )}

            {/* Code Comparison */}
            {!isScanning && showComparison && (
              <div className="mt-6">
                <h3 className="text-xl font-bold mb-4">
                  Code Analysis: <SecurityGlossaryTooltip term="Signer" />
                </h3>
                <CodeComparisonTabs vulnerability={selectedVuln} />
              </div>
            )}

            {/* Empty State */}
            {!isScanning && !showComparison && (
              <Card className="p-12 text-center border-border/30 bg-card/30">
                <div className="text-4xl mb-4">🔍</div>
                <p className="text-muted-foreground">
                  Run a simulation to see vulnerability analysis
                </p>
              </Card>
            )}
          </div>
        </div>

        {/* Info Section */}
        <Card className="mt-8 p-6 border-border/30 bg-gradient-to-r from-card/30 to-card/10">
          <h3 className="font-bold mb-3">Understanding Vulnerabilities</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div>
              <p className="text-primary font-medium mb-1">Impact</p>
              <p className="text-muted-foreground">Severity of potential damage</p>
            </div>
            <div>
              <p className="text-secondary font-medium mb-1">Difficulty</p>
              <p className="text-muted-foreground">How easy it is to exploit</p>
            </div>
            <div>
              <p className="neon-text font-medium mb-1">Anchor-Specific</p>
              <p className="text-muted-foreground">All examples use Anchor framework</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
