# 7. Technical Foundation and Delivery Roadmap

## 7.1 Delivery approach

The project should proceed in controlled stages. Research and product rules come first; the frontend prototype follows; real-money integrations are out of scope until legal and operational gates are passed.

## 7.2 Initial architecture direction

The initial build should be a responsive web application. The exact framework, hosting, database and service boundaries should be confirmed after auditing the repository and choosing the implementation stack.

Prototype capabilities:
- Static or simulated fixture data.
- Demo pools and clearly labelled estimates.
- Demo user dashboard and mock wallet.
- Simulated entry submission.
- Basic community and leaderboard demonstrations.
- No live payment, deposit, withdrawal or payout integration.

Production capabilities, only after approval:
- Authenticated user accounts and verification.
- Licensed sports-data integration.
- Pool and market lifecycle service.
- Auditable entry and settlement ledger.
- Payment-provider integration approved for the use case.
- Segregated financial and jackpot accounting.
- Monitoring, security, support and reporting.

## 7.3 Data model candidates

Potential core entities:
- User
- UserVerification
- Community
- Competition
- Team
- Fixture
- Market
- Outcome
- Pool
- PoolAllocation
- Entry
- EntrySelection
- Transaction
- Settlement
- Payout
- Jackpot
- JackpotContribution
- JackpotRound
- AuditEvent
- ResponsibleParticipationLimit
- Dispute

These are conceptual candidates, not a final schema.

## 7.4 Security and reliability

Production design should include:
- Server-side validation of all entries and amounts.
- Role-based access control.
- Secure authentication and session management.
- Encryption in transit and appropriate encryption at rest.
- Secrets management.
- Rate limiting and abuse protection.
- Idempotent transaction processing.
- Auditable administrative actions.
- Backups and tested recovery.
- Monitoring and alerting.
- Independent security review before launch.

Never trust client-side calculations for money, eligibility, pool totals or settlement.

## 7.5 Branch strategy

- `main`: stable repository baseline.
- `research-foundation`: product research, rules, regulatory questions and technical planning.
- `develop`: frontend integration and ongoing implementation after the research baseline is ready.
- Feature branches may be created from `develop` for isolated work.

Do not merge research or implementation into `main` without review. Keep commits focused and explain their purpose.

## 7.6 Proposed phases

**Phase 0 — Research foundation**
- Organise the concept and decisions.
- Resolve pool and jackpot rules.
- Obtain regulatory classification.
- Identify operational and supplier requirements.

**Phase 1 — Frontend prototype**
- Audit repository and existing files.
- Establish design system and responsive shell.
- Build homepage, match centre, pools, demo prediction flow, dashboard, jackpot and community views.
- Use simulated data only.

**Phase 2 — Product validation**
- Test navigation and comprehension with target adult users.
- Test whether pool allocations and payout examples are understood.
- Validate mobile performance and accessibility.
- Revise based on evidence.

**Phase 3 — Production readiness**
- Complete legal approvals and licensing.
- Select data and payment suppliers.
- Build ledger, reconciliation, KYC, risk and support operations.
- Complete security and compliance testing.

**Phase 4 — Controlled launch**
- Launch only within authorised jurisdictions and approved scope.
- Monitor user protection, incidents, reconciliation and service quality.
- Expand only after separate legal and operational review.

## 7.7 Immediate technical next step

Once the research files are reviewed, audit the repository contents and create the frontend work branch. Do not assume a framework or overwrite any existing project files without inspecting them first.
