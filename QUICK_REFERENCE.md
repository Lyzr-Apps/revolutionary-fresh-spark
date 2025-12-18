# Lyzr Credit Calculator - Quick Reference

## Agent IDs

| Agent Name | Agent ID | Type |
|-----------|----------|------|
| Credit Estimation Coordinator | `6943eabd4f5531c6f3c73f5a` | Manager |
| Architecture Analyzer Agent | `6943eaa9707dd1e4d8ed5993` | Sub-Agent |
| Cost Calculator Agent | `6943eab2a9f4cbcbc619e4d5` | Sub-Agent |

## File Locations

| File | Path | Purpose |
|------|------|---------|
| Workflow Config | `/app/project/workflow.json` | System architecture & pricing |
| Architecture Schema | `/app/project/response_schemas/architecture_analyzer_agent_response.json` | Response structure |
| Cost Schema | `/app/project/response_schemas/cost_calculator_agent_response.json` | Response structure |
| Manager Schema | `/app/project/response_schemas/credit_estimation_coordinator_response.json` | Response structure |
| Readme | `/app/project/CREDIT_CALCULATOR_README.md` | System overview |
| UI Guide | `/app/project/UI_IMPLEMENTATION_GUIDE.md` | Frontend specs |
| Deployment | `/app/project/DEPLOYMENT_SUMMARY.md` | Implementation checklist |

## Pricing Matrix

### One-Time Costs
```
Agent: $0.50 each
Knowledge Base: $1.00 each
Tool: $0.25 each
RAI: $0.75 each
```

### Monthly Costs
```
Session: $0.001 each
Memory: $0.0001 per MB
```

### Token Pricing (GPT-4.1)
```
Input: $0.00001 per 1K tokens
Output: $0.00003 per 1K tokens
```

## Usage Tiers

| Tier | Sessions/Day | Input/Session | Output/Session |
|------|--------------|---------------|----------------|
| Low | 100 | 2K | 1K |
| Medium | 500 | 2K | 1K |
| High | 2000 | 2K | 1K |

## API Endpoint

**POST** `/api/estimate`

**Params**:
- `problem_statement` (string, required, min 20 chars)
- `usage_tier` (enum: "low", "medium", "high", default: "medium")
- `model_preference` (enum: "gpt-5", "gpt-5-mini", "gpt-5-nano", "gpt-4.1")

**Response**: Aggregated estimation report with architecture overview and cost breakdown

## Manager Agent Flow

```
Manager receives: problem_statement, usage_tier, model_preference
    ↓
Calls Architecture Analyzer with: problem_statement, usage_tier
    ↓
Receives: agents, knowledgeBases, tools, raiInstances, sessions, memory
    ↓
Calls Cost Calculator with: architecture details, model_preference
    ↓
Receives: creation_costs, operational_costs, token_costs, breakdown
    ↓
Aggregates: both responses + executive summary
    ↓
Returns: comprehensive estimation report
```

## Response Structure (Manager)

```json
{
  "status": "success",
  "result": {
    "architectureOverview": {
      "agents": number,
      "knowledgeBases": number,
      "tools": number,
      "raiInstances": number,
      "estimatedSessionsPerDay": number,
      "components": array,
      "architectureAnalysis": string
    },
    "costBreakdown": {
      "creationCosts": {agents, knowledgeBases, tools, rai, subtotal},
      "operationalCosts": {sessionsPerMonth, costPerMonth},
      "tokenCosts": {inputTokensPerMonth, outputTokensPerMonth, costPerMonth},
      "memoryCosts": {memoryMB, costPerMonth},
      "monthlyTotal": number,
      "annualTotal": number
    },
    "itemizedBreakdown": array,
    "summary": string
  },
  "metadata": {agent_name, timestamp}
}
```

## Model Configuration

| Agent | Model | Temperature | Top P |
|-------|-------|-------------|-------|
| Architecture Analyzer | gpt-4.1 | 0.4 | 1.0 |
| Cost Calculator | gpt-4.1 | 0.2 | 1.0 |
| Manager Coordinator | gpt-4.1 | 0.3 | 1.0 |

## Input Form Fields

1. **Problem Statement**
   - Type: Textarea
   - Required: Yes
   - Min: 20 characters

2. **Usage Tier**
   - Type: Select
   - Options: Low, Medium (default), High
   - Required: Yes

3. **Model Preference**
   - Type: Select
   - Options: GPT-5, GPT-5 Mini, GPT-5 Nano, GPT-4.1
   - Required: No (defaults to GPT-4.1)

## Result Display Components

1. **Architecture Overview Card**
   - Agent count, KB count, tool count
   - RAI instances, daily sessions
   - Component list
   - Detailed analysis

2. **Cost Breakdown Visualization**
   - Pie chart: cost distribution
   - Bar chart: category breakdown
   - Trend chart: annual projection

3. **Itemized Breakdown**
   - Expandable tree structure
   - All cost line items
   - Calculations shown

4. **Executive Summary**
   - Narrative format
   - Key insights
   - Cost-effectiveness assessment

## Example Calculation (Medium Tier)

```
Architecture: 3 agents, 2 KBs, 2 tools, 1 RAI
Sessions: 500/day × 30 days = 15,000/month

One-Time:
  3 agents × $0.50 = $1.50
  2 KBs × $1.00 = $2.00
  2 tools × $0.25 = $0.50
  1 RAI × $0.75 = $0.75
  Subtotal = $5.25

Monthly:
  Sessions: 15,000 × $0.001 = $15.00
  Input: 30M × $0.00001 = $30.00
  Output: 15M × $0.00003 = $6.00
  Memory: 100MB × $0.0001 = $0.01
  Total = $51.01

Annual: $5.25 (one-time) + ($51.01 × 12) = $617.37
```

## Testing Scenarios

**Small App**: 1-2 agents, 1 KB, 0-1 tools, Low tier
**Medium App**: 3-5 agents, 2-3 KBs, 2-3 tools, Medium tier
**Enterprise**: 8+ agents, 5+ KBs, 5+ tools, High tier

## Error Codes

| Code | Message | Action |
|------|---------|--------|
| VALIDATION_ERROR | Invalid input | Fix form and retry |
| TIMEOUT_ERROR | Calculation timeout | Retry after delay |
| API_ERROR | Agent unavailable | Contact support |
| INVALID_TIER | Unknown usage tier | Select valid tier |
| INVALID_MODEL | Unknown model | Select valid model |

## Performance Targets

- Calculation time: < 10 seconds
- Token usage: 2K-4K per estimate
- Concurrent users: 100+ simultaneous
- Cache hit rate: 20-30% for common scenarios

## Next Steps for Dev Team

1. Read UI_IMPLEMENTATION_GUIDE.md
2. Review response schema files
3. Design calculator page layout
4. Build input form component
5. Implement API integration
6. Create result display components
7. Add visualizations
8. Implement export functionality
9. Test with example scenarios
10. Deploy and monitor

## Contact & Support

For agent configuration questions:
- Review CREDIT_CALCULATOR_README.md for system overview
- Check response schemas for exact response structure
- Refer to workflow.json for pricing matrix and tier definitions

For UI implementation questions:
- Review UI_IMPLEMENTATION_GUIDE.md for component specs
- Check DEPLOYMENT_SUMMARY.md for API format
- Use example responses in schema files for testing

For troubleshooting:
- Verify agent IDs match the table above
- Check pricing matrix matches workflow.json
- Validate response JSON matches schema files
- Monitor agent response times
