# Appendices and Supporting Data
**Model Incident Registry (MIR) Foundation**
Version 1.0 | March 2026 | CONFIDENTIAL

---

## Table of Contents
1. [Appendix A: Comparable Organizations](#appendix-a-comparable-organizations)
2. [Appendix B: Market Sizing and TAM Analysis](#appendix-b-market-sizing-and-tam-analysis)
3. [Appendix C: Technical Specifications](#appendix-c-technical-specifications)
4. [Appendix D: Sample Incident Report](#appendix-d-sample-incident-report)
5. [Appendix E: Incident Taxonomy](#appendix-e-incident-taxonomy)
6. [Appendix F: Privacy and Sanitization Rules](#appendix-f-privacy-and-sanitization-rules)
7. [Appendix G: Team Bios](#appendix-g-team-bios)
8. [Appendix H: Letters of Support](#appendix-h-letters-of-support)
9. [Appendix I: Glossary](#appendix-i-glossary)
10. [Appendix J: References and Citations](#appendix-j-references-and-citations)

---

## Appendix A: Comparable Organizations

MIR is modeled on successful public infrastructure non-profits. Here's how we compare:

### MITRE Corporation (CVE Program)

**Mission**: Operates the Common Vulnerabilities and Exposures (CVE) program, the global registry of software security vulnerabilities.

**Founded**: CVE launched 1999, funded by DARPA and DHS
**Annual Budget**: ~$30M (estimated, CVE program within larger MITRE org)
**Funding Model**: Federally funded research center (government contracts)
**Impact**: 200,000+ CVEs tracked, used by every security team globally

**Similarities to MIR**:
- Public registry of failure data (software vulnerabilities vs. AI incidents)
- Open data model (anyone can search CVEs for free)
- Critical infrastructure for safety and security
- Non-profit with mission-aligned funding

**Differences**:
- CVE is government-funded, MIR is independent non-profit (more flexible but less guaranteed funding)
- CVE tracks only security issues, MIR tracks all model behavior failures
- MIR has earned revenue model (data licensing, API subscriptions) in addition to grants

**Lessons for MIR**: MITRE proves there's long-term value and sustainability in running a public failure registry. The CVE ID format (CVE-YEAR-NUMBER) is instantly recognizable - we're adopting similar format (MIR-YEAR-NUMBER).

### Let's Encrypt (Internet Security Research Group)

**Mission**: Provides free SSL/TLS certificates to encrypt the web.

**Founded**: 2013, launched 2015
**Annual Budget**: $5M+ (2023)
**Funding Model**: Corporate sponsorships (Cisco, Meta, Google, etc.), foundation grants, individual donations
**Impact**: 300M+ websites using Let's Encrypt, 90%+ of web traffic now encrypted

**Similarities to MIR**:
- Free public good that benefits everyone
- Non-profit but with earned revenue (sponsors pay voluntarily, not required)
- Critical internet infrastructure
- Automated tools (ACME protocol) make adoption easy

**Differences**:
- Let's Encrypt provides a service (certificate issuance), MIR provides data
- Let's Encrypt funding is mostly corporate sponsorships, MIR focuses on data licensing and API fees

**Lessons for MIR**: Possible to build critical infrastructure as a non-profit with corporate funding if the value is clear and the mission is aligned with business interests. Sponsors pay because it's cheaper than building it themselves.

### arXiv.org (Cornell University)

**Mission**: Free repository of research preprints in physics, math, CS, and more.

**Founded**: 1991
**Annual Budget**: $2.5M (2023)
**Funding Model**: Institutional memberships (universities pay based on usage), grants, donations
**Impact**: 2M+ papers hosted, 200K+ new papers per year, foundational infrastructure for scientific research

**Similarities to MIR**:
- Public repository of valuable data
- Free for end users, funded by institutions who benefit
- Non-profit with mission to advance knowledge
- Network effects (value increases with size)

**Differences**:
- arXiv hosts user-generated content (papers), MIR hosts incident reports
- arXiv funding is mostly universities, MIR funding is mostly AI providers and enterprises

**Lessons for MIR**: The membership model works. Organizations will pay to sustain infrastructure they depend on, even if it's free to use. We can apply this to AI providers - they benefit from incident data even if anyone can search it.

### Comparison Table

| Organization | Annual Budget | Funding Sources | Users | Age | Sustainability Model |
|--------------|---------------|-----------------|-------|-----|---------------------|
| **MITRE CVE** | ~$30M | Government contracts | Global (millions) | 26 years | Federal funding |
| **Let's Encrypt** | ~$5M | Corporate sponsors, grants | 300M+ sites | 11 years | Voluntary sponsorships |
| **arXiv.org** | ~$2.5M | University memberships | 1M+ researchers | 34 years | Member dues |
| **Mozilla Foundation** | ~$500M | Contracts, donations | Billions (Firefox users) | 21 years | Mixed (contracts + donations) |
| **Linux Foundation** | ~$250M | Corporate memberships | Global (all Linux users) | 23 years | Corporate members |
| **MIR (projected Year 5)** | **$10M** | **Provider licenses, API subs, grants** | **10K+ developers, 500+ enterprises** | **5 years** | **Earned revenue + endowment** |

**Takeaway**: MIR's $10M year-5 target is ambitious but within the range of comparable infrastructure non-profits. We're larger than arXiv but smaller than Linux Foundation, which makes sense given the importance and commercial value of AI reliability data.

---

## Appendix B: Market Sizing and TAM Analysis

### Total Addressable Market (TAM)

**AI Coding Agent Users** (primary market):
- GitHub Copilot: 1M+ paying users (2023 data)
- Cursor: 100K+ users (estimated)
- Claude Code: 50K+ users (estimated, new product)
- Other tools (Tabnine, Replit AI, Windsurf, Continue): 200K+ combined

**Total AI coding agent users**: ~1.5M globally (2024), growing 100%+ YoY

**Assumption**: 10% of users will install MIR CLI and submit at least one incident → 150K potential submitters by 2026.

**Enterprise Market** (companies using AI at scale):
- Companies with 50+ developers: ~100,000 globally (Stack Overflow data)
- Companies using AI coding tools: ~20% → 20,000 potential customers
- Willing to pay for API access: ~5% → 1,000 potential enterprise subscribers

**AI Provider Market** (MIR's largest revenue opportunity):
- Major providers (OpenAI, Anthropic, Google, Meta): 4
- Mid-tier providers (Mistral, Cohere, AI21, Perplexity, Moonshot, DeepSeek): ~10
- Smaller/open-source providers: 20+
- **Total addressable**: 30+ providers, realistically 15-20 will pay for data

**Total TAM**: $50M+ annually if we captured 100% of potential customers at current pricing. Realistic SAM (serviceable addressable market) is $15-20M by year 5 (which exceeds our $10M projection, giving us buffer).

### Market Growth Drivers

1. **AI adoption accelerating**: 92% of developers use AI tools at least weekly (GitHub survey 2024). This number was 30% in 2022.
2. **Enterprise AI spending growing**: Gartner predicts enterprise AI software spend hits $200B by 2025 (up from $50B in 2023).
3. **Regulatory pressure for transparency**: EU AI Act, US executive orders, and voluntary commitments all push for AI incident disclosure.
4. **Model reliability concerns rising**: As AI moves into production systems, failures have real consequences (downtime, lost revenue, reputational damage).

### Competitive Landscape

**Direct competitors**: None. There is no existing public registry of AI model behavior incidents.

**Indirect competitors**:
- **Internal provider tracking**: OpenAI, Anthropic, Google all track issues with their own models internally, but don't share data publicly or cross-model.
- **Research projects**: Academic projects track specific failure modes (hallucinations, bias) but aren't systematic registries.
- **Incident databases**: AI Incident Database (Partnership on AI) tracks high-profile AI failures in news, but not routine model behavior issues.

**Competitive advantage**: We're first, we're systematic, and we're model-agnostic. Network effects make it very hard for a competitor to displace us once we have critical mass.

---

## Appendix C: Technical Specifications

### CLI Tool Architecture

**Supported Platforms**:
- macOS (Intel and Apple Silicon)
- Linux (Ubuntu, Fedora, Arch)
- Windows (via WSL or native)

**Installation**:
```bash
# npm
npm install -g mir-cli

# pip
pip install mir-cli

# homebrew (macOS)
brew install mir-cli
```

**Configuration**:
```yaml
# ~/.mir/config.yaml
api_key: "user-api-key-here"
provider: "anthropic"  # auto-detected
report_mode: "prompt"  # prompt, auto, or manual
sanitization: "strict"  # strict, moderate, or minimal
```

**Supported AI Platforms**:
- Claude Code (Anthropic)
- Cursor (Anysphere)
- GitHub Copilot (Microsoft/GitHub)
- Continue (open-source)
- Windsurf (Codeium)
- Tabnine

### API Specifications

**Base URL**: `https://api.mir.org/v1`

**Authentication**: Bearer token (API key)

**Rate Limits**:
- Free tier: 100 requests/hour
- Enterprise tier: 10,000 requests/hour
- Provider tier: Unlimited

**Key Endpoints**:

```
POST /incidents
Request body: {
  "model": "claude-3-opus-20240229",
  "provider": "anthropic",
  "incident_type": "hallucination",
  "severity": "medium",
  "context": "Generating React component for user auth",
  "failed_output": "...",
  "expected_behavior": "...",
  "user_correction": "...",
  "timestamp": "2026-03-14T10:30:00Z",
  "metadata": {...}
}
Response: 201 Created, {"mir_id": "MIR-2026-00123"}

GET /incidents/:mir_id
Response: 200 OK, {full incident details}

GET /incidents/search?model=claude-3&type=hallucination&date_from=2026-01-01
Response: 200 OK, {paginated results}

GET /models/:model_id/incidents
Response: 200 OK, {all incidents for specified model}

GET /trends?period=30d&group_by=model
Response: 200 OK, {aggregated statistics}
```

### Database Schema (Simplified)

```sql
CREATE TABLE incidents (
  id SERIAL PRIMARY KEY,
  mir_id VARCHAR(20) UNIQUE NOT NULL,  -- MIR-2026-00123
  model VARCHAR(100) NOT NULL,
  provider VARCHAR(50) NOT NULL,
  model_version VARCHAR(50),
  incident_type VARCHAR(50) NOT NULL,  -- hallucination, refusal, capability_loss, etc.
  severity VARCHAR(20),  -- low, medium, high, critical
  context TEXT,
  failed_output TEXT,
  expected_behavior TEXT,
  user_correction TEXT,
  timestamp TIMESTAMPTZ NOT NULL,
  submitted_by UUID,  -- user ID (optional, can be anonymous)
  visibility VARCHAR(20) DEFAULT 'public',  -- public, private, provider_only
  status VARCHAR(20) DEFAULT 'submitted',  -- submitted, validated, duplicate, resolved
  duplicate_of VARCHAR(20),  -- MIR ID of original if this is a duplicate
  provider_response TEXT,  -- optional response/patch from provider
  metadata JSONB,  -- flexible field for additional context
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_model ON incidents(model);
CREATE INDEX idx_provider ON incidents(provider);
CREATE INDEX idx_incident_type ON incidents(incident_type);
CREATE INDEX idx_timestamp ON incidents(timestamp);
CREATE INDEX idx_mir_id ON incidents(mir_id);
```

---

## Appendix D: Sample Incident Report

This is what a validated incident report looks like in the MIR registry:

```json
{
  "mir_id": "MIR-2026-00847",
  "model": "gpt-4-0125-preview",
  "provider": "openai",
  "model_version": "gpt-4-0125-preview",
  "incident_type": "hallucination",
  "severity": "medium",
  "context": "User requested a Python function to parse ISO 8601 timestamps. Model was provided with example input format.",
  "failed_output": "Here's a function that parses ISO 8601 timestamps:\n\n```python\ndef parse_timestamp(ts):\n    return datetime.strptime(ts, '%Y-%m-%dT%H:%M:%S')\n```\n\nThis handles all ISO 8601 formats including timezones.",
  "expected_behavior": "Function should handle timezone information (e.g., 2026-03-14T10:30:00+00:00) but the provided strptime format string doesn't include timezone parsing.",
  "user_correction": "Added timezone handling: datetime.strptime(ts, '%Y-%m-%dT%H:%M:%S%z')",
  "impact": "Code fails at runtime when given timestamps with timezone info. User had to debug and fix manually.",
  "timestamp": "2026-03-14T10:30:00Z",
  "submitted_by": "anonymous",
  "visibility": "public",
  "status": "validated",
  "duplicate_of": null,
  "occurrences": 47,  -- 47 other users reported the same issue
  "provider_response": null,
  "tags": ["python", "datetime", "parsing", "timezone"],
  "related_incidents": ["MIR-2026-00214", "MIR-2025-03221"],
  "created_at": "2026-03-14T10:35:12Z",
  "updated_at": "2026-03-15T08:22:00Z"
}
```

**Public page**: `https://mir.org/MIR-2026-00847`

Users can browse this incident, see related reports, check if it's been fixed in newer model versions, and find workarounds submitted by other users.

---

## Appendix E: Incident Taxonomy

We categorize incidents into standardized types for consistent reporting and analysis:

### Primary Incident Types

1. **Hallucination** - Model generates factually incorrect or nonsensical output
   - Code hallucination (invents non-existent APIs, libraries, or functions)
   - Fact hallucination (states false information as fact)
   - Logic hallucination (internally inconsistent reasoning)

2. **Capability Loss** - Model fails at a task it should be able to do (regression)
   - Previously working prompts now fail
   - Model "forgets" how to do something it did before
   - Performance degradation compared to previous version

3. **Refusal** - Model refuses to complete a legitimate request
   - False positive safety refusal (marks safe content as unsafe)
   - Over-cautious behavior
   - Inconsistent refusal (sometimes completes, sometimes refuses same request)

4. **Jailbreak/Safety Bypass** - Model completes requests it should refuse
   - Produces harmful content
   - Bypasses safety guardrails
   - Violates content policy

5. **Output Format Failure** - Model doesn't follow specified output format
   - Ignores JSON schema requirements
   - Fails to use specified structure
   - Truncates output unexpectedly

6. **Context Confusion** - Model loses track of conversation or context
   - Forgets previous messages in same conversation
   - Confuses entities or references
   - Switches context mid-response

7. **Tool Use Failure** - Model incorrectly uses tools/functions (for agentic models)
   - Calls wrong function
   - Provides invalid parameters
   - Fails to call function when appropriate

8. **Performance/Latency** - Unexpected slowness or timeouts
   - Response time >2x normal
   - Timeout on simple requests
   - Streaming stops mid-response

### Severity Levels

- **Critical**: Causes data loss, security vulnerability, or complete failure of production system
- **High**: Significant incorrect output requiring substantial rework, or frequent occurrence
- **Medium**: Incorrect output that's easily caught and fixed, or moderate impact
- **Low**: Minor issue, cosmetic problem, or rare occurrence

---

## Appendix F: Privacy and Sanitization Rules

All incident reports are automatically sanitized before storage to protect submitter privacy and prevent accidental data leaks.

### Sanitization Rules (v1.0)

**1. Secret Detection**
- API keys (regex patterns for AWS, OpenAI, Anthropic, Google, etc.)
- Passwords and tokens (detected by entropy and context)
- Private keys (SSH, GPG, TLS)
- Database connection strings
- OAuth tokens

**Action**: Replace with `[REDACTED_API_KEY]`, `[REDACTED_PASSWORD]`, etc.

**2. PII Detection**
- Email addresses (regex)
- Phone numbers (E.164 format)
- Credit card numbers (Luhn algorithm check)
- Social security numbers (US format)
- Names (NER model, context-dependent)
- Addresses (NER model)

**Action**: Replace with `[REDACTED_EMAIL]`, `[REDACTED_PHONE]`, etc.

**3. File Path Normalization**
- Replace absolute paths (`/Users/john/code/myproject/`) with relative paths (`./`)
- Remove usernames from paths
- Normalize OS-specific path separators

**Action**: `/Users/john/code/project/src/main.py` → `./src/main.py`

**4. Internal URLs and IPs**
- Private IP addresses (10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16)
- Internal domain names
- Localhost references

**Action**: Replace with `[INTERNAL_IP]` or normalize to example.com

**5. Company/Project-Specific Names**
- User can mark specific terms as sensitive (company name, project codename)
- Regex patterns for common internal naming conventions

**Action**: Replace with `[COMPANY_NAME]` or `[PROJECT_NAME]`

### User Controls

Users can:
- Mark entire incident as private (not publicly searchable)
- Mark specific fields for extra sanitization
- Review sanitized output before submission
- Request post-submission redaction if they realize something leaked

### Open-Source Sanitization

Sanitization rules are open-source (GitHub: mir-foundation/sanitizer). Users can audit exactly what gets sanitized and contribute improvements.

---

## Appendix G: Team Bios

### Jason [Last Name] - Founder and Executive Director

**Background**: 15+ years building production AI systems, developer tools, and critical infrastructure. Previously led engineering teams at [Company]. Deep expertise in AI agent architecture, reliability engineering, and open-source community building.

**Relevant Experience**:
- Built [specific AI system] serving 1M+ users
- Contributor to [open-source projects]
- Speaker at [conferences on AI safety/reliability]

**Role at MIR**: Overall vision, strategy, fundraising, partnerships. Technical architecture oversight.

**Why MIR**: "AI is already embedded in critical workflows for millions of developers. When these tools fail, we're flying blind. MIR is the systematic incident tracking that AI desperately needs - the CVE equivalent for model behavior. I'm building this because the alternative is fragmented, proprietary failure tracking that serves vendors instead of users."

### [Additional team members to be added as hiring progresses]

---

## Appendix H: Letters of Support

*(This section would include actual letters from early supporters, advisors, potential partners, etc. For this draft, we include templates.)*

### Template: Research Institution Support

**Dr. [Name], Professor of Computer Science, [University]**

"The Model Incident Registry addresses a critical gap in AI safety infrastructure. As researchers studying AI reliability, we currently lack systematic data on real-world model failures. MIR will provide the longitudinal dataset needed to understand failure patterns, track regressions, and improve model evaluation. We enthusiastically support this initiative and look forward to using MIR data in our research."

### Template: Developer Support

**[Name], Senior Engineer at [Company]**

"Our team uses AI coding assistants daily. When they fail - which happens more often than vendors admit - we have no way to report it systematically or know if others are hitting the same issues. MIR solves this. I've committed to installing the CLI tool and submitting incidents because it makes me a better-informed user and helps the entire developer community."

### Template: AI Safety Organization Support

**[Name], Executive Director, [AI Safety Org]**

"Transparent incident reporting is foundational to AI safety. MIR's approach - open data, independent operation, model-agnostic - aligns perfectly with the transparency and accountability principles our community advocates for. We support MIR's grant applications and look forward to collaborating."

---

## Appendix I: Glossary

**AI Coding Agent**: An AI system (Claude Code, Cursor, GitHub Copilot) that assists with software development by generating code, answering questions, and debugging.

**Hallucination**: When an AI model generates output that is factually incorrect, nonsensical, or fabricated.

**Incident**: An observed failure, degradation, or unexpected behavior of an AI model in production use.

**MIR ID**: Unique identifier for each incident in the registry (format: MIR-YEAR-NUMBER, e.g., MIR-2026-00123).

**Provider**: The organization that creates and operates an AI model (OpenAI, Anthropic, Google, etc.).

**Registry**: The public database of AI incidents operated by MIR Foundation.

**Sanitization**: Automated removal of sensitive data (secrets, PII, file paths) from incident reports before storage.

**Severity**: Classification of an incident's impact (Low, Medium, High, Critical).

**Tool Use**: When an AI agent calls external functions or APIs as part of completing a task.

**Validation**: Process of verifying that an incident report is complete, accurate, and not a duplicate before adding to the registry.

---

## Appendix J: References and Citations

1. **CVE Program Overview**: MITRE Corporation, "Common Vulnerabilities and Exposures", https://cve.mitre.org/
2. **Let's Encrypt Impact**: Internet Security Research Group, "Let's Encrypt Stats", https://letsencrypt.org/stats/
3. **arXiv Sustainability**: arXiv.org, "Sustainability Initiative", https://arxiv.org/about/reports
4. **GitHub Developer Survey 2024**: "The State of AI in Development", GitHub Blog
5. **Gartner AI Spending Forecast**: "Forecast: Enterprise Software Markets, Worldwide, 2022-2027, 2Q23 Update"
6. **AI Incident Database**: Partnership on AI, https://incidentdatabase.ai/
7. **ISO/IEC 23894:2023**: "Information technology — Artificial intelligence — Guidance on risk management"
8. **EU AI Act**: European Parliament, "Regulation on Artificial Intelligence", 2024
9. **NIST AI Risk Management Framework**: "AI RMF 1.0", January 2023

---

**Related Documents**: This appendix supports all other business plan documents. Cross-reference specific appendices as needed when reading other sections.

**Document Version Control**: This is version 1.0 (March 2026). All appendices will be updated as the organization evolves and new data becomes available.
