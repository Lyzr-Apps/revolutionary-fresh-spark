# UI Implementation Guide - Credit Calculator Application

## Overview

This guide provides detailed specifications for implementing the frontend UI for the Lyzr Credit Calculator application. The system includes three coordinated agents that together provide comprehensive cost estimation for AI agent implementations.

## Page Structure

### 1. Main Calculator Screen

**Route**: `/calculator`

**Layout**:
```
┌─────────────────────────────────────────────────────┐
│  LYZR CREDIT CALCULATOR                             │
├─────────────────────────────────────────────────────┤
│                                                     │
│  Left Panel (40%)          Right Panel (60%)        │
│  ┌──────────────────┐     ┌───────────────────┐   │
│  │  Input Section   │     │  Results Section  │   │
│  │                  │     │                   │   │
│  │ • Problem Stmt   │     │ • Architecture    │   │
│  │ • Usage Tier     │     │ • Cost Breakdown  │   │
│  │ • Model Select   │     │ • Summary         │   │
│  │ • Calculate Btn  │     │                   │   │
│  └──────────────────┘     └───────────────────┘   │
│                                                     │
└─────────────────────────────────────────────────────┘
```

### 2. Input Panel

#### 2.1 Problem Statement Input
- **Component**: Textarea
- **Placeholder**: "Describe the AI agent application you want to build (e.g., 'Customer support chatbot with document retrieval and email integration')"
- **Min height**: 120px
- **Validation**: Required, min 20 characters
- **Label**: "Problem Statement"

#### 2.2 Usage Tier Selector
- **Component**: Select Dropdown
- **Options**:
  - "Low (100 sessions/day)" → value: "low"
  - "Medium (500 sessions/day)" → value: "medium" (default)
  - "High (2000 sessions/day)" → value: "high"
- **Label**: "Expected Usage Tier"
- **Help Text**: "Select based on expected daily user sessions"

#### 2.3 Model Preference Selector
- **Component**: Select Dropdown
- **Options**:
  - "GPT-5" → value: "gpt-5"
  - "GPT-5 Mini" → value: "gpt-5-mini" (default for cost-conscious)
  - "GPT-5 Nano" → value: "gpt-5-nano" (default for ultra-low-cost)
  - "GPT-4.1" → value: "gpt-4.1" (default for standard)
- **Label**: "AI Model Selection"
- **Help Text**: "Higher tiers provide better performance, lower tiers are more cost-effective"

#### 2.4 Calculate Button
- **Component**: Primary Button
- **Text**: "Calculate Credits"
- **Size**: Large (full width)
- **Loading state**: Shows spinner with "Calculating..."
- **Disabled state**: When form validation fails or during calculation
- **Handler**: POST to `/api/estimate` with form data

### 3. Results Panel

#### 3.1 Architecture Overview Card

**Title**: "Architecture Overview"

**Display Fields**:
- **Number of Agents**: Large number badge + description list
  ```
  Agents: 3
  • Credit Estimation Coordinator (Manager)
  • Architecture Analyzer Agent
  • Cost Calculator Agent
  ```

- **Supporting Components**:
  ```
  Knowledge Bases: 2
  Tool Integrations: 2
  RAI Instances: 1
  Estimated Daily Sessions: 500
  ```

- **Detailed Analysis**: Expandable section showing full architectural explanation

**Styling**:
- Border: Light gray
- Background: Light blue tint
- Icons: Use agent/architecture icons for visual clarity

#### 3.2 Cost Breakdown Card

**Title**: "Cost Analysis"

**Display Structure**:
```
ONE-TIME SETUP COSTS                        $4.75
├─ Agents: $1.50 (3 × $0.50)
├─ Knowledge Bases: $2.00 (2 × $1.00)
├─ Tools: $0.50 (2 × $0.25)
└─ RAI Instances: $0.75 (1 × $0.75)

MONTHLY OPERATIONAL COSTS                   $51.01
├─ Sessions: $15.00 (15,000 × $0.001)
├─ Tokens: $36.00
│  ├─ Input: $30.00 (30M tokens × rate)
│  └─ Output: $6.00 (15M tokens × rate)
└─ Memory: $0.01 (100 MB × $0.0001)

ANNUAL PROJECTION                           $612.12
└─ (Monthly $51.01 × 12 months) + Setup
```

**Visualizations**:
1. **Pie Chart**: Cost distribution by category
   - One-Time Costs vs Monthly Costs
   - Color scheme: Blue for setup, Green for operations

2. **Bar Chart**: Monthly cost breakdown
   - X-axis: Cost categories
   - Y-axis: Amount in dollars

3. **Trend Chart**: Annual projection
   - X-axis: Months
   - Y-axis: Cumulative cost

**Styling**:
- Use currency formatting: $X.XX
- Highlight monthly and annual totals in bold
- Color-code setup (one-time) vs operational (recurring)

#### 3.3 Itemized Breakdown

**Title**: "Detailed Cost Breakdown"

**Format**: Expandable list
```
One-Time Setup Costs: $4.75
└─ [toggle to expand]
   ├─ Agent Creation: $1.50
   │  └─ 3 Agents @ $0.50 each
   ├─ Knowledge Base Setup: $2.00
   │  └─ 2 Knowledge Bases @ $1.00 each
   ├─ Tool Integration: $0.50
   │  └─ 2 Tools @ $0.25 each
   └─ RAI Instance Setup: $0.75
      └─ 1 RAI Instance @ $0.75 each

Monthly Operational Costs: $51.01
└─ [toggle to expand]
   ├─ Session Management: $15.00
   │  └─ 15,000 sessions/month @ $0.001/session
   ├─ Token Costs (GPT-4.1): $36.00
   │  ├─ Input Tokens: $30.00
   │  │  └─ 30M tokens/month @ $0.00001/1K
   │  └─ Output Tokens: $6.00
   │     └─ 15M tokens/month @ $0.00003/1K
   └─ Memory Storage: $0.01
      └─ 100 MB @ $0.0001/MB/month

Annual Projection: $612.12
└─ One-time ($4.75) + Monthly ($51.01 × 12)
```

#### 3.4 Executive Summary Card

**Title**: "Summary"

**Content**: Professional narrative summary explaining:
- Architecture overview (agents, KBs, tools)
- Cost structure (one-time vs recurring)
- Usage tier assumptions
- Model choice rationale
- Annual projection
- Cost-effectiveness assessment

**Example**:
```
"Building this customer support application requires a
one-time investment of $4.75 in infrastructure setup and
an ongoing operational cost of approximately $51 per month.
On an annual basis, this translates to just over $612 in
total costs. The system is architected for medium-scale
usage (500 sessions/day) with two knowledge bases for
document retrieval and tool integrations for email and chat
communication. The GPT-4.1 model provides strong performance
at favorable token pricing."
```

**Styling**:
- Neutral background
- Readable font size (14-16px)
- Line-height for readability (1.6)

### 4. Export & Actions

#### 4.1 Export Buttons
Located below results:
- **PDF Export**: Downloads estimation report as PDF
- **Excel Export**: Downloads as spreadsheet for further analysis
- **Copy to Clipboard**: Copies JSON response

#### 4.2 History Navigation
- **Previous Estimates**: Link to view calculation history
- **Save This Estimate**: Store for later reference
- **Share Estimate**: Generate shareable link

## API Integration

### Request Format

**Endpoint**: `POST /api/estimate`

**Request Body**:
```json
{
  "problem_statement": "Customer support chatbot with document retrieval and email integration",
  "usage_tier": "medium",
  "model_preference": "gpt-4.1"
}
```

**Response Structure**:
```json
{
  "status": "success",
  "result": {
    "architectureOverview": {
      "agents": 3,
      "knowledgeBases": 2,
      "tools": 2,
      "raiInstances": 1,
      "estimatedSessionsPerDay": 500,
      "components": [...],
      "architectureAnalysis": "..."
    },
    "costBreakdown": {
      "creationCosts": {...},
      "operationalCosts": {...},
      "tokenCosts": {...},
      "memoryCosts": {...},
      "monthlyTotal": 51.01,
      "annualTotal": 612.12
    },
    "itemizedBreakdown": [...],
    "summary": "..."
  },
  "metadata": {
    "agent_name": "Credit Estimation Coordinator",
    "timestamp": "2025-01-15T10:30:00Z"
  }
}
```

### Error Handling

**Invalid Input Response**:
```json
{
  "status": "error",
  "message": "Problem statement must be at least 20 characters",
  "code": "VALIDATION_ERROR"
}
```

**Agent Timeout Response**:
```json
{
  "status": "error",
  "message": "Calculation timeout - please try again",
  "code": "TIMEOUT_ERROR"
}
```

**UI Behavior**:
- Display error messages in red banner
- Disable export buttons
- Allow user to modify inputs and retry
- Show error details in collapsible section

## Response Schema Files Reference

The following files contain detailed response schemas for integration:

1. **Architecture Analyzer Schema**
   - File: `/app/project/response_schemas/architecture_analyzer_agent_response.json`
   - Purpose: Defines fields returned by architecture analysis
   - Key fields: agents, knowledgeBases, tools, raiInstances, analysis

2. **Cost Calculator Schema**
   - File: `/app/project/response_schemas/cost_calculator_agent_response.json`
   - Purpose: Defines cost calculation response structure
   - Key fields: creationCosts, operationalCosts, tokenCosts, breakdown

3. **Manager Coordinator Schema**
   - File: `/app/project/response_schemas/credit_estimation_coordinator_response.json`
   - Purpose: Defines final aggregated response structure
   - Key fields: architectureOverview, costBreakdown, summary

## Component Library Requirements

### Required Components

- **Textarea**: For multi-line input
- **Select/Dropdown**: For tier and model selection
- **Button**: For submit and export actions
- **Card**: For section containers
- **Badge**: For displaying numbers
- **Expandable List**: For detailed breakdowns
- **Pie Chart**: For cost distribution
- **Bar Chart**: For category comparison
- **Trend Chart**: For annual projection
- **Loading Spinner**: For calculation state
- **Error Banner**: For error messages
- **Tooltip**: For field help text

### Recommended Libraries

- **Charts**: recharts, Chart.js, or D3.js
- **Form Handling**: React Hook Form, Formik
- **UI Framework**: Material-UI, Chakra UI, or Tailwind CSS
- **HTTP Client**: axios, fetch API

## Styling & Branding

### Color Scheme

- **Primary**: #2563eb (Blue)
- **Success**: #10b981 (Green for savings/benefits)
- **Cost**: #f59e0b (Amber for costs)
- **Setup**: #8b5cf6 (Purple for one-time costs)
- **Operations**: #06b6d4 (Cyan for recurring costs)
- **Background**: #f9fafb (Light gray)
- **Text**: #1f2937 (Dark gray)
- **Border**: #e5e7eb (Light border)

### Typography

- **Heading 1**: 32px, Bold
- **Heading 2**: 24px, Bold
- **Heading 3**: 18px, Semi-bold
- **Body**: 16px, Regular
- **Small**: 14px, Regular
- **Currency**: 20px, Bold, using primary color

### Spacing

- **Container**: 24px padding
- **Section**: 16px margin
- **Input**: 12px padding
- **Cards**: 16px padding with subtle shadow

## Accessibility Requirements

- **Labels**: All inputs must have associated labels
- **ARIA**: Use ARIA attributes for chart descriptions
- **Keyboard**: Tab navigation through all interactive elements
- **Screen Reader**: Descriptive alt text for icons
- **Color**: Don't rely on color alone for information (use labels)
- **Contrast**: WCAG AA compliance (4.5:1 ratio for text)

## Loading States

1. **Form Submission**:
   - Disable all inputs
   - Show button spinner: "Calculating..."
   - Display progress indicator

2. **Data Display**:
   - Show skeleton loaders for result cards
   - Animate charts as they populate
   - Show timestamp when complete

## Mobile Responsiveness

**Breakpoints**:
- **XS** (< 640px): Single column, stacked layout
- **SM** (640-768px): Single column with adjusted spacing
- **MD** (768-1024px): Two column layout
- **LG** (1024px+): Full layout as designed

**Mobile Adjustments**:
- Stack input panel above results
- Full-width cards
- Simplified charts (mobile-optimized)
- Hamburger menu for export options

## Testing Checklist

- [ ] Form validation works
- [ ] API calls return expected structure
- [ ] Results display correctly
- [ ] Charts render data accurately
- [ ] Export functions work
- [ ] Error states display properly
- [ ] Loading states appear during calculation
- [ ] Responsive design on all breakpoints
- [ ] Keyboard navigation works
- [ ] Screen reader compatible

## Example Implementation Flow

1. User enters problem statement
2. User selects "Medium" usage tier
3. User selects "gpt-4.1" model
4. User clicks "Calculate Credits"
5. Form validates inputs
6. API call initiated with loading state
7. Results populate:
   - Architecture cards show agent count, KBs, tools
   - Cost breakdown displays with visualizations
   - Summary provides narrative explanation
8. Export options become available
9. User can modify inputs and recalculate

## Future Enhancements

- Save estimates for authenticated users
- Compare multiple scenarios side-by-side
- Cost optimization recommendations
- Budget alert if exceeds threshold
- Scheduled cost forecasting
- Integration with billing system
