# Copilot Instructions

## Project purpose and source of truth

This repository is the local Qatar AI Sourcing prototype. Read `PROJECT_REQUIREMENTS.md` before implementing product behavior; it contains the approved scope. `PROJECT_STATUS.md` records what is and is not implemented. Do not infer approval for extra features from a mockup, scaffold, or earlier conversation.

## Inspect and explain before changing code

- Before changing code, inspect the relevant existing files, their call sites, and the project documentation. Follow existing patterns instead of assuming how the application is structured.
- Before implementation, explain the proposed changes, affected files, expected behavior, and validation. Ask for clarification when requirements or behavior are ambiguous.
- Never make a major architectural change, expand the approved product scope, or introduce a new external integration without explicit approval.
- Keep changes focused. Do not modify application code or configuration for a documentation-only request.

## Architecture and conventions

- Use the Next.js App Router and TypeScript already configured in this project.
- Keep the application a modular monolith: route composition and layouts belong in `src/app`; as approved domains are implemented, keep their logic grouped by domain (buyer, supplier, administrator, catalogue, and sourcing/RFQ) rather than creating a distributed service architecture.
- Reuse existing shared components and utilities where they exist. Add shared abstractions only when there is a real cross-domain need; avoid empty scaffolding and speculative layers.
- Keep components and domain logic small and understandable. Prefer clear names, explicit types, and simple flows that a non-technical founder can maintain.
- Preserve the existing formatting, CSS approach, and lint conventions. Avoid adding packages unless necessary and approved.
- Keep simulated behavior visibly simulated. Do not make a UI or message imply that a real external action occurred.

## Product and data safeguards

- Use fictional demonstration data only. Never introduce real supplier or buyer data, confidential information, real supporting documents, or credentials.
- The role switcher is a prototype convenience, not authentication or production authorization. Do not describe it as a security boundary.
- Use only the supplier verification statuses listed in `PROJECT_REQUIREMENTS.md`. Only a simulated administrator can approve, reject, or suspend a supplier.
- Supplier company information and supporting-document records must not be exposed in public catalogue or search views. Do not implement real document uploads or storage.
- AI specification generation, matching, supplier contact, RFQ sending, and quotations are simulations. Do not connect an AI provider, database, cloud service, external search API, payment service, or other external service without explicit approval.
- RFQs must be fully reviewable and editable, and must require explicit buyer approval before simulated sending. Never add automatic sending.
- Subscription plans are demonstrations only. Do not collect payment information or invent plan details beyond approved requirements.

## Validation and documentation

- For code changes, use the repository scripts that cover the change, such as `npm run lint` and `npm run build`; report any validation that could not be completed.
- Update the relevant project documentation when approved scope or implementation status changes.
