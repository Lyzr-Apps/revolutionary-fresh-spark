# Lyzr Credit Calculator Application

## Overview

The Lyzr Credit Calculator is a sophisticated multi-agent system designed to estimate costs and credits for AI agent implementations. It uses a coordinated workflow to analyze architectural requirements and calculate comprehensive pricing based on the Lyzr pricing matrix.

## System Architecture

### Agent System Components

The system consists of **3 agents** organized in a manager-sub-agent pattern:

#### 1. Credit Estimation Coordinator (Manager Agent)
- **Agent ID**: `6943eabd4f5531c6f3c73f5a`
- **Role**: Workflow Orchestrator and Estimation Manager
- **Model**: OpenAI gpt-4.1 (temperature: 0.3, top_p: 1)
- **Responsibilities**:
  - Receives user input (problem statement, usage tier, model preference)
  - Routes requests to specialized sub-agents
  - Aggregates results from both analyzer and calculator
  - Generates comprehensive estimation reports
  - Produces executive summaries

#### 2. Architecture Analyzer Agent (Sub-Agent)
- **Agent ID**: `6943eaa9707dd1e4d8ed5993`
- **Role**: Architecture Analysis Specialist
- **Model**: OpenAI gpt-4.1 (temperature: 0.4, top_p: 1)
- **Responsibilities**:
  - Analyzes problem statements
  - Identifies required components:
    - Number of agents needed
    - Knowledge bases required
    - Tool integrations needed
    - RAI instances for document retrieval
  - Estimates usage patterns:
    - Daily/monthly sessions
    - Memory requirements
  - Provides detailed architectural analysis

#### 3. Cost Calculator Agent (Sub-Agent)
- **Agent ID**: `6943eab2a9f4cbcbc619e4d5`
- **Role**: Cost Estimation Specialist
- **Model**: OpenAI gpt-4.1 (temperature: 0.2, top_p: 1)
- **Responsibilities**:
  - Applies Lyzr pricing matrix
  - Calculates one-time setup costs
  - Estimates operational costs
  - Computes token-based charges
  - Generates itemized cost breakdowns
  - Projects monthly and annual costs

## Workflow Execution Flow

```
User Input (Problem Statement + Params)
           ↓
Credit Estimation Coordinator (Manager)
           ↓
    [Parallel/Sequential Routes]
           ↓
Architecture Analyzer ← → Cost Calculator
           ↓
    Aggregation Layer
           ↓
Comprehensive Estimation Report
```

**Detailed Sequence**:
1. User submits problem statement, usage tier, and model preference
2. Credit Estimation Coordinator receives input
3. Routes problem statement to Architecture Analyzer Agent
4. Receives architecture analysis (agents, KBs, tools, RAI, sessions, memory)
5. Routes architecture details and model preference to Cost Calculator Agent
6. Receives itemized cost breakdown (creation + operational + token costs)
7. Aggregates both outputs with executive summary
8. Returns comprehensive report to user

## Pricing Matrix

### One-Time Setup Costs
- **Agent Creation**: $0.50 per agent
- **Knowledge Base Setup**: $1.00 per KB
- **Tool Integration**: $0.25 per tool
- **RAI Instance**: $0.75 per instance

### Operational Costs
- **Session Management**: $0.001 per session
- **Memory Storage**: $0.0001 per MB/month

### Token Pricing by Model

**GPT-5**
- Input: $0.0003 per 1K tokens
- Output: $0.0006 per 1K tokens

**GPT-5 Mini**
- Input: $0.00003 per 1K tokens
- Output: $0.00006 per 1K tokens

**GPT-5 Nano**
- Input: $0.000003 per 1K tokens
- Output: $0.000006 per 1K tokens

**GPT-4.1**
- Input: $0.00001 per 1K tokens
- Output: $0.00003 per 1K tokens

## Usage Tiers

### Low Usage Tier
- **Sessions per day**: 100
- **Avg input tokens per session**: 2,000
- **Avg output tokens per session**: 1,000

### Medium Usage Tier
- **Sessions per day**: 500
- **Avg input tokens per session**: 2,000
- **Avg output tokens per session**: 1,000

### High Usage Tier
- **Sessions per day**: 2,000
- **Avg input tokens per session**: 2,000
- **Avg output tokens per session**: 1,000

## Response Schemas

### Architecture Analyzer Response Format

```json
{
  "status": "success",
  "result": {
    "agents": <number>,
    "knowledgeBases": <number>,
    "tools": <number>,
    "raiInstances": <number>,
    "estimatedSessionsPerDay": <number>,
    "memoryRequirementMB": <number>,
    "components": ["<component list>"],
    "analysis": "<detailed explanation>"
  },
  "metadata": {
    "agent_name": "Architecture Analyzer Agent",
    "timestamp": "<ISO timestamp>"
  }
}
```

### Cost Calculator Response Format

```json
{
  "status": "success",
  "result": {
    "creationCosts": {
      "agents": <number>,
      "knowledgeBases": <number>,
      "tools": <number>,
      "rai": <number>,
      "subtotal": <number>
    },
    "operationalCosts": {
      "sessionsPerMonth": <number>,
      "costPerMonth": <number>
    },
    "tokenCosts": {
      "inputTokensPerMonth": <number>,
      "outputTokensPerMonth": <number>,
      "costPerMonth": <number>
    },
    "memoryCosts": {
      "memoryMB": <number>,
      "costPerMonth": <number>
    },
    "monthlyTotal": <number>,
    "annualTotal": <number>,
    "breakdown": ["<itemized costs>"]
  },
  "metadata": {
    "agent_name": "Cost Calculator Agent",
    "timestamp": "<ISO timestamp>"
  }
}
```

### Credit Estimation Coordinator Response Format

```json
{
  "status": "success",
  "result": {
    "architectureOverview": {
      "agents": <number>,
      "knowledgeBases": <number>,
      "tools": <number>,
      "raiInstances": <number>,
      "estimatedSessionsPerDay": <number>,
      "components": ["<component list>"],
      "architectureAnalysis": "<detailed explanation>"
    },
    "costBreakdown": {
      "creationCosts": {
        "agents": <number>,
        "knowledgeBases": <number>,
        "tools": <number>,
        "rai": <number>,
        "subtotal": <number>
      },
      "operationalCosts": {
        "sessionsPerMonth": <number>,
        "costPerMonth": <number>
      },
      "tokenCosts": {
        "inputTokensPerMonth": <number>,
        "outputTokensPerMonth": <number>,
        "costPerMonth": <number>
      },
      "memoryCosts": {
        "memoryMB": <number>,
        "costPerMonth": <number>
      },
      "monthlyTotal": <number>,
      "annualTotal": <number>
    },
    "itemizedBreakdown": ["<detailed cost items>"],
    "summary": "<executive summary>"
  },
  "metadata": {
    "agent_name": "Credit Estimation Coordinator",
    "timestamp": "<ISO timestamp>"
  }
}
```

## Usage Example

### Input to Credit Estimation Coordinator

```json
{
  "problem_statement": "Build a customer support chatbot with document retrieval capabilities, email integration, and live agent handoff",
  "usage_tier": "Medium",
  "model_preference": "gpt-4.1"
}
```

### Expected Workflow

1. **Architecture Analyzer determines**:
   - 1 manager agent + 2 sub-agents (Support Coordinator, Document Retriever, Email Handler)
   - 2 knowledge bases (help docs, FAQ)
   - 2 tools (Gmail, Slack)
   - 1 RAI instance for document retrieval
   - 500 sessions/day (medium tier)
   - ~100 MB memory needed

2. **Cost Calculator computes**:
   - One-time setup: (3 agents × $0.50) + (2 KBs × $1.00) + (2 tools × $0.25) + (1 RAI × $0.75) = $4.25
   - Monthly sessions: 500 × 30 × $0.001 = $15.00
   - Token costs (based on 500 sessions/day, 2K input + 1K output): ~$36.00/month
   - Memory costs: 100 MB × $0.0001 = $0.01/month
   - Total monthly: ~$51.01
   - Total annual: ~$612.12

3. **Manager aggregates** into comprehensive report with:
   - Architecture overview
   - Detailed cost breakdown
   - Monthly and annual projections
   - Executive summary

## Response Schema Files

The system generates response schema files for UI integration:

- `/app/project/response_schemas/architecture_analyzer_agent_response.json`
- `/app/project/response_schemas/cost_calculator_agent_response.json`
- `/app/project/response_schemas/credit_estimation_coordinator_response.json`

These files define the exact JSON structure each agent returns, enabling proper UI rendering and data validation.

## Workflow Configuration

The complete workflow configuration is documented in `/app/project/workflow.json`, including:
- Agent definitions and IDs
- Pricing matrix
- Usage tier specifications
- Workflow node positions (for UI visualization)
- Edges defining data flow between components

## Key Design Features

1. **Modular Architecture**: Each agent has a single responsibility
2. **JSON-Only Responses**: All agents return valid JSON for system integration
3. **Accurate Pricing**: Comprehensive matrix covering setup and operational costs
4. **Flexible Scaling**: Supports Low/Medium/High usage tiers
5. **Detailed Breakdowns**: Itemized costs for transparency
6. **Executive Summaries**: High-level overview for decision makers
7. **Manager Coordination**: Central orchestrator for workflow management

## Integration Points

- **UI Frontend**: Renders responses using response schema files
- **Database**: Stores estimation histories and user inputs
- **API Layer**: Exposes agent functionality via REST/GraphQL endpoints
- **Reporting**: Generates PDF/Excel exports of estimates

## Error Handling

All agents follow strict JSON response protocols:
- Valid status field ("success" or "error")
- Comprehensive metadata with timestamps
- Detailed result structures matching predefined schemas
- Graceful error messages for invalid inputs

## Next Steps for UI Implementation

1. Read the response schema files from `/app/project/response_schemas/`
2. Create form inputs for:
   - Problem statement (text area)
   - Usage tier selector (dropdown: Low/Medium/High)
   - Model preference (dropdown: GPT-5/GPT-5 Mini/GPT-5 Nano/GPT-4.1)
3. Display coordinator's response in:
   - Architecture overview section
   - Cost breakdown charts/tables
   - Itemized breakdown list
   - Executive summary panel
4. Add export functionality for reports (PDF/Excel)

## Testing

The agents are ready for testing via the Lyzr API. Test scenarios include:

- Small application (1-2 agents, 1 KB, 0-1 tools, Low tier)
- Medium application (3-5 agents, 2-3 KBs, 2-3 tools, Medium tier)
- Enterprise application (8+ agents, 5+ KBs, 5+ tools, High tier)

Each test should verify proper JSON formatting and accurate cost calculations.
