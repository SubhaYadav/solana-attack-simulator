'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Label } from '@/components/ui/label'

const challenges = [
  {
    id: 1,
    question: 'Which Anchor attribute validates that an account has signed the transaction?',
    code: `#[derive(Accounts)]
pub struct Execute<'info> {
  pub user: ???,
}`,
    options: [
      { value: 'a', label: 'pub user: AccountInfo<\'info>' },
      { value: 'b', label: 'pub user: Account<\'info, UserAccount>' },
      { value: 'c', label: '#[account(signer)] pub user: Signer<\'info>' },
      { value: 'd', label: 'pub user: UncheckedAccount<\'info>' },
    ],
    correct: 'c',
    explanation: 'The #[account(signer)] constraint with Signer<\'info> enforces that the account must sign the transaction.',
  },
  {
    id: 2,
    question: 'Why must you validate account.owner in Anchor programs?',
    code: `require!(???, CustomError::InvalidOwner)?;`,
    options: [
      { value: 'a', label: 'To ensure the account was created by your program' },
      { value: 'b', label: 'To check if the account is empty' },
      { value: 'c', label: 'To validate the account data type' },
      { value: 'd', label: 'To check transaction fees' },
    ],
    correct: 'a',
    explanation: 'Validating account.owner == program_id ensures the account is managed by your program and prevents account substitution attacks.',
  },
  {
    id: 3,
    question: 'What is the primary risk of using UncheckedAccount?',
    code: `pub data: UncheckedAccount<'info>`,
    options: [
      { value: 'a', label: 'It uses more compute units' },
      { value: 'b', label: 'It requires manual validation of all account properties' },
      { value: 'c', label: 'It prevents CPI calls' },
      { value: 'd', label: 'It limits account size to 1MB' },
    ],
    correct: 'b',
    explanation: 'UncheckedAccount bypasses Anchor\'s automatic validation, making it dangerous unless you manually validate ownership and other constraints.',
  },
  {
    id: 4,
    question: 'When invoking another program via CPI, what must you validate?',
    code: `invoke(&instruction, &accounts)?;`,
    options: [
      { value: 'a', label: 'Only the instruction data format' },
      { value: 'b', label: 'The program ID matches the expected contract' },
      { value: 'c', label: 'The user\'s balance' },
      { value: 'd', label: 'The transaction timestamp' },
    ],
    correct: 'b',
    explanation: 'You must validate that the program ID in the CPI call matches the expected contract to prevent attacks that redirect calls to malicious programs.',
  },
  {
    id: 5,
    question: 'What makes PDA seed derivation critical for security?',
    code: `let pda = Pubkey::find_program_address(
  &[???],
  &ctx.program_id,
).0;`,
    options: [
      { value: 'a', label: 'It reduces transaction costs' },
      { value: 'b', label: 'Different seeds must produce different addresses to prevent substitution' },
      { value: 'c', label: 'It encrypts account data' },
      { value: 'd', label: 'It allows multiple programs to share accounts' },
    ],
    correct: 'b',
    explanation: 'Seeds must be unique and derived consistently. Using wrong seeds allows attackers to create PDAs with predictable addresses, leading to account hijacking.',
  },
  {
    id: 6,
    question: 'Why use Anchor constraints instead of manual checks?',
    code: `#[account(mut, owner = crate::id(), constraint = ...)]
pub data: Account<'info, DataAccount>`,
    options: [
      { value: 'a', label: 'They reduce code readability' },
      { value: 'b', label: 'They add automatic validation, reducing human error' },
      { value: 'c', label: 'They increase transaction fees' },
      { value: 'd', label: 'They limit account types you can use' },
    ],
    correct: 'b',
    explanation: 'Anchor constraints provide compile-time and runtime validation automatically, reducing the chance of missing critical security checks that manual implementations might skip.',
  },
]

export default function ChallengePage() {
  const [currentIdx, setCurrentIdx] = useState(0)
  const [selected, setSelected] = useState<string | null>(null)
  const [submitted, setSubmitted] = useState(false)
  const [score, setScore] = useState(0)
  const [completed, setCompleted] = useState(0)

  const challenge = challenges[currentIdx]
  const isCorrect = selected === challenge.correct
  const isAnswered = submitted && selected !== null

  const handleSubmit = () => {
    if (!selected) return
    setSubmitted(true)
    if (isCorrect) {
      setScore(score + 1)
    }
    setCompleted(completed + 1)
  }

  const handleNext = () => {
    if (currentIdx < challenges.length - 1) {
      setCurrentIdx(currentIdx + 1)
      setSelected(null)
      setSubmitted(false)
    }
  }

  const handleTryAnother = () => {
    const randomIdx = Math.floor(Math.random() * challenges.length)
    setCurrentIdx(randomIdx)
    setSelected(null)
    setSubmitted(false)
  }

  const progressPercentage = (completed / challenges.length) * 100

  return (
    <div className="min-h-screen p-6 lg:p-8 bg-gradient-to-br from-background via-background to-[#0d1424]">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">
            <span className="neon-text">🧩 Challenge Mode</span>
          </h1>
          <p className="text-muted-foreground">
            Test your Anchor security knowledge with practical vulnerability scenarios
          </p>
        </div>

        {/* Progress */}
        <Card className="p-6 mb-8 border-border bg-card/50 backdrop-blur">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm text-muted-foreground">Challenge Progress</p>
              <p className="text-2xl font-bold text-primary">{completed}/{challenges.length}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Score</p>
              <p className="text-2xl font-bold text-secondary">{score}/{completed}</p>
            </div>
          </div>
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-300"
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
        </Card>

        {/* Challenge Card */}
        <Card className="p-8 border-border bg-card/50 backdrop-blur glow-green mb-8">
          <div className="mb-6">
            <Badge className="bg-secondary mb-4">Challenge {currentIdx + 1}/{challenges.length}</Badge>
            <h2 className="text-2xl font-bold mb-4">{challenge.question}</h2>
            
            {/* Code Block */}
            <pre className="bg-background/50 p-4 rounded-lg overflow-x-auto border border-border/30 mb-6 terminal-text">
              <code className="text-primary">{challenge.code}</code>
            </pre>
          </div>

          {/* Options */}
          <RadioGroup value={selected || ''} onValueChange={setSelected} disabled={submitted}>
            <div className="space-y-3 mb-8">
              {challenge.options.map((option) => {
                const isSelected = selected === option.value
                const isCorrectOption = isAnswered && option.value === challenge.correct
                const isWrongSelected = isAnswered && isSelected && !isCorrect

                return (
                  <div
                    key={option.value}
                    className={`flex items-center space-x-3 p-4 rounded-lg border transition-all ${
                      isAnswered
                        ? isCorrectOption
                          ? 'border-primary/50 bg-primary/10'
                          : isWrongSelected
                          ? 'border-accent/50 bg-accent/10'
                          : 'border-border/30 bg-muted/20'
                        : isSelected
                        ? 'border-primary/50 bg-primary/10'
                        : 'border-border/30 hover:border-border/50 hover:bg-muted/10'
                    }`}
                  >
                    <RadioGroupItem value={option.value} id={option.value} />
                    <Label htmlFor={option.value} className="flex-1 cursor-pointer">
                      {option.label}
                      {isAnswered && isCorrectOption && (
                        <span className="ml-2 text-primary font-bold">✓</span>
                      )}
                      {isAnswered && isWrongSelected && (
                        <span className="ml-2 text-accent font-bold">✗</span>
                      )}
                    </Label>
                  </div>
                )
              })}
            </div>
          </RadioGroup>

          {/* Explanation */}
          {isAnswered && (
            <Card className={`p-4 mb-6 border ${
              isCorrect
                ? 'border-primary/30 bg-primary/10'
                : 'border-accent/30 bg-accent/10'
            }`}>
              <p className={`text-sm font-medium mb-2 ${isCorrect ? 'text-primary' : 'text-accent'}`}>
                {isCorrect ? '✓ Correct!' : '✗ Incorrect'}
              </p>
              <p className="text-sm text-muted-foreground">
                {challenge.explanation}
              </p>
            </Card>
          )}

          {/* Action Buttons */}
          <div className="flex gap-4">
            {!submitted ? (
              <Button
                onClick={handleSubmit}
                disabled={!selected}
                className="flex-1 h-12 bg-primary hover:bg-primary/80 text-background font-semibold rounded-lg glow-green disabled:opacity-50"
              >
                Submit Answer
              </Button>
            ) : currentIdx < challenges.length - 1 ? (
              <Button
                onClick={handleNext}
                className="flex-1 h-12 bg-primary hover:bg-primary/80 text-background font-semibold rounded-lg glow-green"
              >
                Next Challenge
              </Button>
            ) : (
              <Button
                onClick={handleTryAnother}
                className="flex-1 h-12 bg-secondary hover:bg-secondary/80 text-background font-semibold rounded-lg glow-orange"
              >
                Try Another Challenge
              </Button>
            )}
          </div>
        </Card>

        {/* Tips Section */}
        <Card className="p-6 border-border/30 bg-gradient-to-r from-card/30 to-card/10">
          <h3 className="font-bold mb-3">Challenge Tip</h3>
          <p className="text-sm text-muted-foreground">
            {currentIdx === 0 && 'Look for the Anchor attribute that enforces cryptographic validation.'}
            {currentIdx === 1 && 'Ownership validation prevents your accounts from being swapped with malicious accounts.'}
            {currentIdx === 2 && 'UncheckedAccount is powerful but requires careful manual validation.'}
            {currentIdx === 3 && 'Always verify you\'re calling the program you intended to call.'}
            {currentIdx === 4 && 'PDA derivation must be consistent and use unique, unpredictable seeds.'}
            {currentIdx === 5 && 'Anchor abstractions reduce boilerplate code while improving security.'}
          </p>
        </Card>
      </div>
    </div>
  )
}
