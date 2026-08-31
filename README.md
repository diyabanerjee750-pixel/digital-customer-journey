# Digital Customer Journey & Conversion Optimisation

A Technical Business Analysis project investigating customer drop-off
across an e-commerce purchase journey.

The project combines customer journey analysis, SQL, requirements
analysis, frontend investigation and technical validation to understand
where conversion was weakest and identify measurable improvements to the
digital experience.

## Live Project

- [View Live Application](https://digital-customer-journey.vercel.app)
- [View Analytics Dashboard](https://digital-customer-journey.vercel.app/dashboard)

## Business Problem

An e-commerce business was receiving customer traffic, but only 21.06%
of simulated sessions resulted in a completed purchase.

The initial assumption was that customers were abandoning the journey
because of product preference or purchasing intent.

Rather than accepting that assumption, the project investigated whether
customer journey behaviour, device type and website performance were
associated with lower conversion.

## Dataset

The analysis used 5,000 simulated customer sessions covering the
e-commerce journey:

Product List → Product View → Add to Cart → Checkout → Purchase

Customer events included journey stage, device type and website
performance information.

> Note: Customer behaviour data in this project is simulated. Lighthouse
> optimisation results were measured directly from the production build
> of the React application.

## Key Findings

- Overall conversion rate: 21.06%
- Desktop conversion rate: 32.06%
- Mobile conversion rate: 14.41%
- Fast-session conversion rate: 33.65%
- Slow-session conversion rate: 3.09%

The findings suggested that mobile customers and slower sessions were
associated with substantially lower conversion.

This did not prove that website performance caused customer abandonment,
but it provided evidence for further technical investigation.

## Technical Investigation

The production application was tested using Google Lighthouse in mobile
mode.

Baseline results:

- Lighthouse Performance: 74
- CLS: 0.909
- FCP: 1.4s
- LCP: 2.2s
- TBT: 0ms

The investigation identified significant layout instability within the
product browsing experience.

## Requirements & BA Analysis

The findings were translated into:

- Business requirements
- Functional requirements
- Non-functional requirements
- User stories
- Acceptance criteria
- Requirements traceability
- AS-IS / TO-BE customer journey analysis
- Prioritisation decisions

This ensured that the technical changes remained connected to the
identified business problem.

## Implemented Improvements

Two optimisation stages were implemented.

### Image Dimension Optimisation

Explicit image dimensions were added to reserve space before images
finished loading.

Result:

- CLS: 0.909 → 0.338
- CLS reduction: 62.8%
- Lighthouse Performance: 74 → 82

### Product Card Layout Stabilisation

Product cards were given consistent layout space and product images used
a stable aspect ratio.

Result:

- CLS: 0.338 → 0.113
- CLS reduction: 66.6%
- Lighthouse Performance: 82 → 95

## Measured Outcome

Overall result:

- CLS: 0.909 → 0.113
- Overall CLS reduction: 87.6%
- Lighthouse Performance: 74 → 95
- Performance score increase: 21 points

FCP remained at 1.4s and TBT remained at 0ms.

LCP changed from 2.2s to 2.3s, so no LCP improvement is claimed.

## Stakeholder Dashboard

A Chart.js dashboard was created to communicate:

- Customer journey funnel
- Overall conversion
- Desktop vs mobile conversion
- Conversion by performance band
- Technical optimisation results
- Business recommendations

The dashboard translates technical and analytical findings into a format
that can be understood by business stakeholders.

## Business Recommendation

The analysis supported prioritising the digital browsing experience,
particularly for mobile customers.

The recommended next steps were to:

- Monitor mobile conversion separately from desktop
- Track funnel drop-off at each journey stage
- Review website performance alongside conversion KPIs
- Re-test performance after significant frontend changes
- Validate the relationship using real production customer data

## Tools & Techniques

- React
- JavaScript
- Chart.js
- SQL
- SQLite
- Google Lighthouse
- Customer Journey Analysis
- Funnel Analysis
- Root Cause Analysis
- Requirements Analysis
- Requirements Traceability
- User Stories
- Acceptance Criteria
- AS-IS / TO-BE Analysis
