'use client'

import React, { useState, useCallback, useMemo } from 'react'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  AlertCircle,
  Zap,
  BarChart3,
  Download,
  RefreshCw,
  Loader2,
  ChevronDown,
  Database,
  Wrench,
  Bot,
  DollarSign,
} from 'lucide-react'
import { cn } from '@/lib/utils'

// Agent IDs from orchestrator
const MANAGER_AGENT_ID = '6943eabd4f5531c6f3c73f5a'
const ARCHITECTURE_AGENT_ID = '6943eaa9707dd1e4d8ed5993'
const COST_AGENT_ID = '6943eab2a9f4cbcbc619e4d5'

// Type Definitions
interface CostBreakdownItem {
  category: string
  quantity: number
  unitCost: number
  totalCost: number
  icon: React.ReactNode
}

interface ArchitectureComponent {
  name: string
  type: string
  description: string
}

interface CostBreakdown {
  creationCosts: {
    agents: number
    knowledgeBases: number
    tools: number
    rai: number
    subtotal: number
  }
  operationalCosts: {
    sessionsPerMonth: number
    costPerMonth: number
  }
  tokenCosts: {
    inputTokensPerMonth: number
    outputTokensPerMonth: number
    costPerMonth: number
  }
  memoryCosts: {
    memoryMB: number
    costPerMonth: number
  }
  monthlyTotal: number
  annualTotal: number
}

interface ArchitectureOverview {
  agents: number
  knowledgeBases: number
  tools: number
  raiInstances: number
  estimatedSessionsPerDay: number
  components: ArchitectureComponent[]
  architectureAnalysis: string
}

interface CalculationResult {
  status: 'success' | 'error'
  result: {
    architectureOverview: ArchitectureOverview
    costBreakdown: CostBreakdown
    itemizedBreakdown: CostBreakdownItem[]
    summary: string
  }
  metadata: {
    agent_name: string
    timestamp: string
  }
}

interface FormData {
  problemStatement: string
  usageTier: 'low' | 'medium' | 'high'
  modelPreference: 'gpt-5' | 'gpt-5-mini' | 'gpt-5-nano' | 'gpt-4.1'
  sessionCount?: number
  tokensPerInteraction?: number
  kbSize?: number
}

// Sample data for pre-fill
const SAMPLE_DATA: FormData = {
  problemStatement:
    'Build a customer support chatbot that answers from company docs and escalates complex issues via email',
  usageTier: 'medium',
  modelPreference: 'gpt-4.1',
}

// Model pricing hints
const MODEL_HINTS: Record<string, string> = {
  'gpt-5': 'Most capable, highest cost',
  'gpt-5-mini': 'Balanced performance and cost',
  'gpt-5-nano': 'Optimized for efficiency',
  'gpt-4.1': 'Previous generation, most affordable',
}

// Usage tier definitions
const USAGE_TIERS = {
  low: { label: 'Low', sessions: 100, description: '100 sessions/day' },
  medium: { label: 'Medium', sessions: 500, description: '500 sessions/day' },
  high: { label: 'High', sessions: 2000, description: '2000 sessions/day' },
}

// Header Component
function Header() {
  return (
    <div className="sticky top-0 z-50 border-b border-gray-700 bg-gray-950/95 backdrop-blur">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">Lyzr</h1>
            <p className="text-xs text-gray-400">Credit Calculator</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-300">AI Agent Cost Estimation</p>
        </div>
      </div>
    </div>
  )
}

// Input Panel Component
interface InputPanelProps {
  formData: FormData
  onFormDataChange: (data: FormData) => void
  onCalculate: () => void
  onReset: () => void
  onSampleData: () => void
  isLoading: boolean
  error: string | null
}

function InputPanel({
  formData,
  onFormDataChange,
  onCalculate,
  onReset,
  onSampleData,
  isLoading,
  error,
}: InputPanelProps) {
  const handleStatementChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value.slice(0, 2000)
    onFormDataChange({ ...formData, problemStatement: value })
  }

  const charCount = formData.problemStatement.length

  return (
    <div className="flex flex-col gap-6">
      {/* Problem Statement */}
      <Card className="border-gray-700 bg-white shadow-lg">
        <CardHeader>
          <CardTitle className="text-gray-900">Problem Statement</CardTitle>
          <CardDescription className="text-gray-600">
            Describe your agentic app idea
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <Textarea
            placeholder="Describe your agentic app idea..."
            value={formData.problemStatement}
            onChange={handleStatementChange}
            rows={6}
            className="resize-none border-gray-300 text-gray-900 placeholder:text-gray-400"
          />
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">
              {charCount} / 2000 characters
            </span>
            {charCount >= 1800 && (
              <span className="text-yellow-600 font-medium">
                Approaching limit
              </span>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Usage Tier Selector */}
      <Card className="border-gray-700 bg-white shadow-lg">
        <CardHeader>
          <CardTitle className="text-gray-900">Usage Tier</CardTitle>
          <CardDescription className="text-gray-600">
            Expected daily session volume
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="space-y-3">
            {(Object.entries(USAGE_TIERS) as Array<
              [keyof typeof USAGE_TIERS, (typeof USAGE_TIERS)[keyof typeof USAGE_TIERS]]
            >).map(([key, tier]) => (
              <label
                key={key}
                className="flex items-center p-3 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors"
              >
                <input
                  type="radio"
                  name="usage-tier"
                  value={key}
                  checked={formData.usageTier === key}
                  onChange={(e) =>
                    onFormDataChange({
                      ...formData,
                      usageTier: e.target.value as typeof formData.usageTier,
                    })
                  }
                  className="w-4 h-4 text-blue-600"
                />
                <div className="ml-3">
                  <p className="font-semibold text-gray-900">{tier.label}</p>
                  <p className="text-sm text-gray-500">{tier.description}</p>
                </div>
              </label>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Model Preference Selector */}
      <Card className="border-gray-700 bg-white shadow-lg">
        <CardHeader>
          <CardTitle className="text-gray-900">Model Preference</CardTitle>
          <CardDescription className="text-gray-600">
            Select your preferred AI model
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <Select
            value={formData.modelPreference}
            onValueChange={(value) =>
              onFormDataChange({
                ...formData,
                modelPreference: value as typeof formData.modelPreference,
              })
            }
          >
            <SelectTrigger className="border-gray-300 text-gray-900">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-white border-gray-300">
              {Object.entries(MODEL_HINTS).map(([model, hint]) => (
                <SelectItem
                  key={model}
                  value={model}
                  className="text-gray-900 hover:bg-blue-50 focus:bg-blue-50"
                >
                  <div>
                    <span className="font-medium">{model}</span>
                    <span className="text-gray-500 ml-2 text-sm">{hint}</span>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {/* Advanced Options */}
      <Card className="border-gray-700 bg-white shadow-lg">
        <CardHeader>
          <CardTitle className="text-gray-900 text-base">
            Advanced Options
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="advanced" className="border-gray-200">
              <AccordionTrigger className="text-gray-900 hover:text-blue-600">
                <span className="flex items-center gap-2">
                  <ChevronDown className="w-4 h-4" />
                  Advanced Configuration
                </span>
              </AccordionTrigger>
              <AccordionContent className="space-y-4 pt-4">
                <div>
                  <Label className="text-gray-700 mb-2 block">
                    Custom Session Count
                  </Label>
                  <Input
                    type="number"
                    value={formData.sessionCount || ''}
                    onChange={(e) =>
                      onFormDataChange({
                        ...formData,
                        sessionCount: e.target.value
                          ? parseInt(e.target.value)
                          : undefined,
                      })
                    }
                    placeholder="Default based on tier"
                    className="border-gray-300 text-gray-900 placeholder:text-gray-400"
                  />
                </div>
                <div>
                  <Label className="text-gray-700 mb-2 block">
                    Avg. Tokens per Interaction
                  </Label>
                  <Input
                    type="number"
                    value={formData.tokensPerInteraction || ''}
                    onChange={(e) =>
                      onFormDataChange({
                        ...formData,
                        tokensPerInteraction: e.target.value
                          ? parseInt(e.target.value)
                          : undefined,
                      })
                    }
                    placeholder="e.g., 500"
                    className="border-gray-300 text-gray-900 placeholder:text-gray-400"
                  />
                </div>
                <div>
                  <Label className="text-gray-700 mb-2 block">
                    Knowledge Base Size (MB)
                  </Label>
                  <Input
                    type="number"
                    value={formData.kbSize || ''}
                    onChange={(e) =>
                      onFormDataChange({
                        ...formData,
                        kbSize: e.target.value ? parseInt(e.target.value) : undefined,
                      })
                    }
                    placeholder="e.g., 100"
                    className="border-gray-300 text-gray-900 placeholder:text-gray-400"
                  />
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </CardContent>
      </Card>

      {/* Error Display */}
      {error && (
        <Card className="border-red-300 bg-red-50 shadow-lg">
          <CardContent className="pt-6 flex gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <p className="text-red-700">{error}</p>
          </CardContent>
        </Card>
      )}

      {/* Action Buttons */}
      <div className="space-y-3">
        <Button
          onClick={onCalculate}
          disabled={isLoading || !formData.problemStatement.trim()}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold h-11 gap-2"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Calculating...
            </>
          ) : (
            <>
              <Zap className="w-4 h-4" />
              Calculate Credits
            </>
          )}
        </Button>

        <div className="grid grid-cols-2 gap-3">
          <Button
            onClick={onReset}
            variant="outline"
            className="border-gray-300 text-gray-700 hover:bg-gray-50"
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Reset
          </Button>
          <Button
            onClick={onSampleData}
            variant="outline"
            className="border-gray-300 text-gray-700 hover:bg-gray-50"
          >
            Sample Data
          </Button>
        </div>
      </div>
    </div>
  )
}

// Results Panel Component
interface ResultsPanelProps {
  result: CalculationResult | null
  isLoading: boolean
  onExport: () => void
}

function ResultsPanel({ result, isLoading, onExport }: ResultsPanelProps) {
  if (isLoading) {
    return (
      <Card className="border-gray-700 bg-gradient-to-br from-gray-900 to-gray-950 flex items-center justify-center h-96 shadow-lg">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin text-blue-500 mx-auto mb-4" />
          <p className="text-gray-300">Analyzing your architecture...</p>
        </div>
      </Card>
    )
  }

  if (!result) {
    return (
      <Card className="border-gray-700 bg-gradient-to-br from-gray-900 to-gray-950 flex items-center justify-center h-96 shadow-lg">
        <div className="text-center">
          <BarChart3 className="w-12 h-12 text-gray-600 mx-auto mb-4" />
          <p className="text-gray-400">
            Enter your details and click Calculate to see results
          </p>
        </div>
      </Card>
    )
  }

  const arch = result.result.architectureOverview
  const costs = result.result.costBreakdown

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value)
  }

  const formatNumber = (value: number) => {
    return new Intl.NumberFormat('en-US').format(value)
  }

  return (
    <div className="space-y-6 max-h-[calc(100vh-200px)] overflow-y-auto pr-4">
      {/* Architecture Overview */}
      <Card className="border-gray-700 bg-white shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-gray-900">
            <Bot className="w-5 h-5 text-blue-600" />
            Architecture Overview
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-xs text-gray-600 uppercase tracking-wide">
                Agents
              </p>
              <p className="text-2xl font-bold text-blue-600 mt-1">
                {arch.agents}
              </p>
            </div>
            <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
              <p className="text-xs text-gray-600 uppercase tracking-wide">
                Knowledge Bases
              </p>
              <p className="text-2xl font-bold text-purple-600 mt-1">
                {arch.knowledgeBases}
              </p>
            </div>
            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
              <p className="text-xs text-gray-600 uppercase tracking-wide">
                Tools
              </p>
              <p className="text-2xl font-bold text-green-600 mt-1">
                {arch.tools}
              </p>
            </div>
            <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
              <p className="text-xs text-gray-600 uppercase tracking-wide">
                RAI Instances
              </p>
              <p className="text-2xl font-bold text-orange-600 mt-1">
                {arch.raiInstances}
              </p>
            </div>
          </div>

          {arch.components && arch.components.length > 0 && (
            <div className="border-t border-gray-200 pt-4">
              <h4 className="font-semibold text-gray-900 mb-3">Components</h4>
              <ul className="space-y-2">
                {arch.components.map((component, idx) => (
                  <li key={idx} className="flex gap-2 text-sm">
                    <span className="text-blue-600 font-bold">•</span>
                    <div>
                      <p className="font-medium text-gray-900">
                        {component.name}
                      </p>
                      <p className="text-gray-600 text-xs">
                        {component.type}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {arch.architectureAnalysis && (
            <div className="border-t border-gray-200 pt-4">
              <h4 className="font-semibold text-gray-900 mb-2">Analysis</h4>
              <p className="text-sm text-gray-700 leading-relaxed">
                {arch.architectureAnalysis}
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Cost Breakdown Table */}
      <Card className="border-gray-700 bg-white shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-gray-900">
            <Database className="w-5 h-5 text-blue-600" />
            Component Costs
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg border border-gray-200 overflow-hidden">
            <Table>
              <TableHeader className="bg-gray-50 border-b border-gray-200">
                <TableRow className="hover:bg-gray-50">
                  <TableHead className="text-gray-700 font-semibold">
                    Component
                  </TableHead>
                  <TableHead className="text-right text-gray-700 font-semibold">
                    Qty
                  </TableHead>
                  <TableHead className="text-right text-gray-700 font-semibold">
                    Unit Cost
                  </TableHead>
                  <TableHead className="text-right text-gray-700 font-semibold">
                    Total
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {/* Creation Costs */}
                <TableRow className="bg-white hover:bg-gray-50 border-b border-gray-200">
                  <TableCell className="font-semibold text-gray-900">
                    Agents
                  </TableCell>
                  <TableCell className="text-right text-gray-700">
                    {costs.creationCosts.agents}
                  </TableCell>
                  <TableCell className="text-right font-mono text-gray-700">
                    $100
                  </TableCell>
                  <TableCell className="text-right font-mono font-semibold text-gray-900">
                    {formatCurrency(costs.creationCosts.agents * 100)}
                  </TableCell>
                </TableRow>
                <TableRow className="bg-gray-50 hover:bg-gray-100 border-b border-gray-200">
                  <TableCell className="font-semibold text-gray-900">
                    Knowledge Bases
                  </TableCell>
                  <TableCell className="text-right text-gray-700">
                    {costs.creationCosts.knowledgeBases}
                  </TableCell>
                  <TableCell className="text-right font-mono text-gray-700">
                    $50
                  </TableCell>
                  <TableCell className="text-right font-mono font-semibold text-gray-900">
                    {formatCurrency(
                      costs.creationCosts.knowledgeBases * 50
                    )}
                  </TableCell>
                </TableRow>
                <TableRow className="bg-white hover:bg-gray-50 border-b border-gray-200">
                  <TableCell className="font-semibold text-gray-900">
                    Tools
                  </TableCell>
                  <TableCell className="text-right text-gray-700">
                    {costs.creationCosts.tools}
                  </TableCell>
                  <TableCell className="text-right font-mono text-gray-700">
                    $25
                  </TableCell>
                  <TableCell className="text-right font-mono font-semibold text-gray-900">
                    {formatCurrency(costs.creationCosts.tools * 25)}
                  </TableCell>
                </TableRow>
                <TableRow className="bg-gray-50 hover:bg-gray-100 border-b border-gray-200">
                  <TableCell className="font-semibold text-gray-900">
                    RAI Instances
                  </TableCell>
                  <TableCell className="text-right text-gray-700">
                    {costs.creationCosts.rai}
                  </TableCell>
                  <TableCell className="text-right font-mono text-gray-700">
                    $10
                  </TableCell>
                  <TableCell className="text-right font-mono font-semibold text-gray-900">
                    {formatCurrency(costs.creationCosts.rai * 10)}
                  </TableCell>
                </TableRow>

                {/* Operational Costs */}
                <TableRow className="bg-blue-50 hover:bg-blue-100 border-b border-gray-200 font-semibold">
                  <TableCell className="text-gray-900">
                    Sessions (Monthly)
                  </TableCell>
                  <TableCell className="text-right text-gray-700">
                    {formatNumber(costs.operationalCosts.sessionsPerMonth)}
                  </TableCell>
                  <TableCell className="text-right font-mono text-gray-700">
                    Variable
                  </TableCell>
                  <TableCell className="text-right font-mono text-gray-900">
                    {formatCurrency(costs.operationalCosts.costPerMonth)}
                  </TableCell>
                </TableRow>

                {/* Token Costs */}
                <TableRow className="bg-white hover:bg-gray-50 border-b border-gray-200">
                  <TableCell className="font-semibold text-gray-900">
                    Input Tokens
                  </TableCell>
                  <TableCell className="text-right text-gray-700">
                    {formatNumber(costs.tokenCosts.inputTokensPerMonth)}
                  </TableCell>
                  <TableCell className="text-right font-mono text-gray-700">
                    Variable
                  </TableCell>
                  <TableCell className="text-right font-mono font-semibold text-gray-900">
                    {formatCurrency(
                      costs.tokenCosts.costPerMonth *
                        (costs.tokenCosts.inputTokensPerMonth /
                          (costs.tokenCosts.inputTokensPerMonth +
                            costs.tokenCosts.outputTokensPerMonth || 1))
                    )}
                  </TableCell>
                </TableRow>
                <TableRow className="bg-gray-50 hover:bg-gray-100 border-b border-gray-200">
                  <TableCell className="font-semibold text-gray-900">
                    Output Tokens
                  </TableCell>
                  <TableCell className="text-right text-gray-700">
                    {formatNumber(costs.tokenCosts.outputTokensPerMonth)}
                  </TableCell>
                  <TableCell className="text-right font-mono text-gray-700">
                    Variable
                  </TableCell>
                  <TableCell className="text-right font-mono font-semibold text-gray-900">
                    {formatCurrency(
                      costs.tokenCosts.costPerMonth *
                        (costs.tokenCosts.outputTokensPerMonth /
                          (costs.tokenCosts.inputTokensPerMonth +
                            costs.tokenCosts.outputTokensPerMonth || 1))
                    )}
                  </TableCell>
                </TableRow>

                {/* Memory Costs */}
                {costs.memoryCosts.memoryMB > 0 && (
                  <TableRow className="bg-white hover:bg-gray-50 border-b border-gray-200">
                    <TableCell className="font-semibold text-gray-900">
                      Memory Storage
                    </TableCell>
                    <TableCell className="text-right text-gray-700">
                      {formatNumber(costs.memoryCosts.memoryMB)} MB
                    </TableCell>
                    <TableCell className="text-right font-mono text-gray-700">
                      Variable
                    </TableCell>
                    <TableCell className="text-right font-mono font-semibold text-gray-900">
                      {formatCurrency(costs.memoryCosts.costPerMonth)}
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Monthly Summary */}
      <Card className="border-2 border-blue-500 bg-gradient-to-br from-blue-50 to-blue-100 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-blue-900">
            <DollarSign className="w-5 h-5 text-blue-600" />
            Monthly Estimate
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-blue-700">One-Time Setup</p>
              <p className="text-3xl font-bold text-blue-900 font-mono mt-1">
                {formatCurrency(costs.creationCosts.subtotal)}
              </p>
            </div>
            <div>
              <p className="text-sm text-blue-700">Monthly Operations</p>
              <p className="text-3xl font-bold text-blue-900 font-mono mt-1">
                {formatCurrency(
                  costs.operationalCosts.costPerMonth +
                    costs.tokenCosts.costPerMonth +
                    costs.memoryCosts.costPerMonth
                )}
              </p>
            </div>
          </div>

          <div className="border-t-2 border-blue-300 pt-4">
            <div className="flex justify-between items-baseline mb-2">
              <p className="text-blue-700 font-semibold">Total Monthly</p>
              <p className="text-4xl font-bold text-blue-900 font-mono">
                {formatCurrency(costs.monthlyTotal)}
              </p>
            </div>
            <p className="text-sm text-blue-600">
              Annual: {formatCurrency(costs.annualTotal)}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Export Button */}
      <Button
        onClick={onExport}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold h-11 gap-2"
      >
        <Download className="w-4 h-4" />
        Download Estimate PDF
      </Button>
    </div>
  )
}

// Main Page Component
export default function HomePage() {
  const [formData, setFormData] = useState<FormData>({
    problemStatement: '',
    usageTier: 'medium',
    modelPreference: 'gpt-4.1',
  })

  const [result, setResult] = useState<CalculationResult | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleFormDataChange = useCallback((data: FormData) => {
    setFormData(data)
    setError(null)
  }, [])

  const handleReset = useCallback(() => {
    setFormData({
      problemStatement: '',
      usageTier: 'medium',
      modelPreference: 'gpt-4.1',
    })
    setResult(null)
    setError(null)
  }, [])

  const handleSampleData = useCallback(() => {
    setFormData(SAMPLE_DATA)
    setError(null)
  }, [])

  const handleCalculate = useCallback(async () => {
    if (!formData.problemStatement.trim()) {
      setError('Please enter a problem statement')
      return
    }

    setIsLoading(true)
    setError(null)

    try {
      const response = await fetch('/api/agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: `Calculate credits for the following:
Problem: ${formData.problemStatement}
Usage Tier: ${formData.usageTier}
Model: ${formData.modelPreference}
${formData.sessionCount ? `Custom Sessions: ${formData.sessionCount}` : ''}
${formData.tokensPerInteraction ? `Tokens per Interaction: ${formData.tokensPerInteraction}` : ''}
${formData.kbSize ? `KB Size: ${formData.kbSize}MB` : ''}`,
          agent_id: MANAGER_AGENT_ID,
        }),
      })

      if (!response.ok) {
        throw new Error(`API error: ${response.statusText}`)
      }

      const data = await response.json()

      if (data.success && data.response) {
        const calculationResult = data.response as CalculationResult
        setResult(calculationResult)
      } else {
        setError(
          data.error ||
            'Failed to calculate credits. Please try again.'
        )
      }
    } catch (err) {
      console.error('Calculation error:', err)
      setError(
        err instanceof Error
          ? err.message
          : 'An unexpected error occurred. Please try again.'
      )
    } finally {
      setIsLoading(false)
    }
  }, [formData])

  const handleExport = useCallback(() => {
    if (!result) return

    // Generate simple text-based PDF content
    const content = `
LYZR CREDIT CALCULATOR ESTIMATE
Generated on ${new Date().toLocaleDateString()}

ARCHITECTURE OVERVIEW
=====================
Agents: ${result.result.architectureOverview.agents}
Knowledge Bases: ${result.result.architectureOverview.knowledgeBases}
Tools: ${result.result.architectureOverview.tools}
RAI Instances: ${result.result.architectureOverview.raiInstances}

COST BREAKDOWN
==============
Setup Costs: $${result.result.costBreakdown.creationCosts.subtotal.toFixed(2)}
Monthly Operations: $${(
      result.result.costBreakdown.operationalCosts.costPerMonth +
      result.result.costBreakdown.tokenCosts.costPerMonth +
      result.result.costBreakdown.memoryCosts.costPerMonth
    ).toFixed(2)}

Monthly Total: $${result.result.costBreakdown.monthlyTotal.toFixed(2)}
Annual Total: $${result.result.costBreakdown.annualTotal.toFixed(2)}

SUMMARY
=======
${result.result.summary}
    `.trim()

    // Create a simple downloadable text file
    const element = document.createElement('a')
    element.setAttribute(
      'href',
      'data:text/plain;charset=utf-8,' + encodeURIComponent(content)
    )
    element.setAttribute(
      'download',
      `lyzr-estimate-${new Date().toISOString().split('T')[0]}.txt`
    )
    element.style.display = 'none'
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }, [result])

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 text-white">
      <Header />

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-5 gap-8">
          {/* Left Panel - Input (40%) */}
          <div className="col-span-2">
            <InputPanel
              formData={formData}
              onFormDataChange={handleFormDataChange}
              onCalculate={handleCalculate}
              onReset={handleReset}
              onSampleData={handleSampleData}
              isLoading={isLoading}
              error={error}
            />
          </div>

          {/* Right Panel - Results (60%) */}
          <div className="col-span-3">
            <ResultsPanel
              result={result}
              isLoading={isLoading}
              onExport={handleExport}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
