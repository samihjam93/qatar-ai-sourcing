# Project Requirements

This document records the approved Qatar AI Sourcing prototype scope. It is the source of truth for feature work. Do not add capabilities, data, workflows, or integrations beyond it without approval.

## Business concept

Qatar AI Sourcing is a Qatar-focused sourcing marketplace prototype for:

- Individual buyers (B2C).
- Business buyers (B2B).
- Suppliers and vendors.

The platform demonstrates product and service sourcing: structuring buyer requirements, discovering suppliers, preparing RFQs, collecting quotations, and comparing offers.

Revenue is planned through buyer and supplier subscriptions. The prototype demonstrates subscription plans only; it does not collect payments.

## Roles and experiences

The prototype has three distinct dashboard experiences:

- Buyer dashboard.
- Supplier dashboard.
- Administrator dashboard.

A simulated role switcher may be used to move between these experiences. It is for demonstrating the prototype only and is not authentication, authorization, or production security.

## Approved screens and workflows

### Buyer

The buyer experience supports individual and business sourcing workflows:

1. Submit a sourcing request in natural language.
2. View and edit structured specifications produced by simulated AI.
3. Search fictional registered supplier catalogues.
4. View matching products and suppliers; filter, compare, and save results.
5. Contact suppliers through simulated actions.
6. Create and manage RFQs.
7. Review and edit the complete generated RFQ, then explicitly approve it before simulated sending.
8. Receive and compare fictional supplier quotations.
9. View a demonstration of buyer subscription plans. No payment is taken.

Every RFQ must have a reference number and include the relevant scope, specifications, quantities, delivery location, required dates, terms, and response deadline. The buyer must review the full RFQ and explicitly approve it before any simulated sending. Never simulate automatic sending or imply a real message was delivered.

### Supplier

The supplier experience supports:

1. Registering a supplier company and entering company and authorized representative information.
2. Completing a simulated Vendor Information Sheet (VIS).
3. Reviewing and accepting a simulated Supplier Code of Conduct.
4. Completing a simulated Supplier Declaration.
5. Viewing a supporting-document checklist. Document records are simulated; no real files are uploaded or stored.
6. Submitting an application for administrator review.
7. Viewing the application status and clarification requests.
8. Viewing and editing fictional product or service catalogue listings.
9. Viewing and responding to fictional RFQs.
10. Submitting simulated quotations.
11. Viewing a demonstration of supplier subscription plans. No payment is taken.

Company information and supporting-document records must not be presented as publicly accessible.

### Administrator

The administrator experience supports:

1. Viewing supplier applications.
2. Reviewing fictional company information and simulated document records.
3. Requesting missing documents or clarification.
4. Adding internal review comments.
5. Approving or rejecting applications with reasons.
6. Suspending approved suppliers.
7. Viewing supplier status and review history.
8. Managing fictional marketplace records.

Supplier approval, rejection, and suspension must always be manual administrator actions. No automated approval is permitted.

## Supplier verification statuses

Use exactly these status labels:

1. Draft
2. Submitted
3. Documents Incomplete
4. Under Review
5. Clarification Required
6. Approved
7. Rejected
8. Suspended

Do not introduce additional supplier verification statuses. Only an administrator can approve, reject, or suspend a supplier in the prototype. Supporting-document records are simulated only; do not implement real document upload or storage.

## Catalogue management

The catalogue displays fictional products and services. Suppliers can view and edit sample listings. Approved catalogue information includes the listing name, category, description, and specifications. Do not use real supplier listings or present supplier company information or supporting documents publicly.

## Simulated AI, matching, RFQs, and quotations

- AI specification generation is simulated. Do not call or connect an AI provider.
- Matching and catalogue search use fictional registered supplier listings. Do not connect an external search API.
- Supplier contact, RFQ sending, and quotation submission are simulated actions, not real communications.
- An RFQ includes a reference number, relevant scope, specifications, quantities, delivery location, required dates, terms, and response deadline.
- The complete RFQ must be available to the buyer for review and editing. Explicit buyer approval is mandatory before simulated sending.
- Quotations and comparison results are fictional prototype data.

## Subscription demonstrations

Demonstrate subscription plans for buyers and suppliers only. There are no approved plan names, prices, entitlements, or payment flows in this scope; do not invent them. Do not collect payment details or connect a payment service.

## Security and prototype limitations

- The role switcher is simulated and is not real authentication or production authorization.
- The prototype is not production-secure. Do not represent its role-specific screens as security controls.
- Use fictional supplier, buyer, catalogue, request, RFQ, and quotation data only. Never use real supplier data, confidential information, or credentials.
- Keep company information and supporting-document records out of public-facing catalogue or search results. Document records are simulated; no real documents may be uploaded or stored.
- Keep simulated AI, matching, supplier contact, RFQ sending, and quotation actions local and clearly identified as simulations.
- Do not connect a database, cloud service, AI provider, external search API, payment service, or other external service without explicit approval.
- Do not imply that a simulated action sent a real message, created a real supplier relationship, verified a real company, or processed a payment.
