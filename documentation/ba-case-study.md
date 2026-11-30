# Digital Customer Journey & Conversion Optimisation

## 1. Business Problem


An e-commerce business was receiving consistent traffic to its online
store, but only 21.06% of simulated customer sessions resulted in a
completed purchase.

Management initially assumed that customers were abandoning the journey
because of product preference or purchasing intent.

The objective of the analysis was to investigate where customers were
dropping out, identify whether particular customer segments or
digital-experience factors were associated with lower conversion, and
determine which improvements should be prioritised.

The investigation focused on the customer journey:

Product List → Product View → Add to Cart → Checkout → Purchase

A simulated dataset of 5,000 customer sessions was used to represent
customer behaviour across the journey.

---

## 2. Business Objective

The project aimed to answer three key business questions:

1. Where are customers dropping out of the purchasing journey?
2. Are particular customer segments experiencing lower conversion?
3. Is website performance associated with customer conversion?

The overall goal was to translate behavioural and technical evidence
into actionable recommendations for improving the digital customer
experience.

---

## 3. Initial Hypothesis

The initial business assumption was that customer abandonment was
primarily related to product preference or customer purchasing intent.

Rather than accepting this assumption, the analysis tested whether
customer drop-off varied across the purchase funnel, device types and
website-performance conditions.

This allowed alternative explanations for lower conversion to be
evaluated before recommending a solution.
---
---

## 4. Stakeholders

The main stakeholders considered in the project were:

- E-commerce / Product Manager
- Marketing Team
- Digital Analytics Team
- UX / Customer Experience Team
- Frontend Development Team

Each stakeholder has a different interest in the analysis.

The Product Manager needs visibility of conversion and journey
performance.

Marketing needs to understand which customer segments are converting.

UX teams need to identify points of friction in the customer journey.

Development teams need measurable technical requirements that can
address identified performance problems.

---

## 5. AS-IS Customer Journey

The existing digital purchasing journey was modelled as:

Product List
    ↓
Product View
    ↓
Add to Cart
    ↓
Checkout
    ↓
Purchase Completed

Customer events were captured or simulated at each stage so that
progression through the funnel could be analysed.

---

## 6. Initial Analysis

SQL analysis was performed on the 5,000-session dataset to investigate
conversion patterns across the customer journey.

The analysis produced an overall conversion rate of approximately:

21.06%

However, the overall conversion rate did not explain why customers were
dropping out.

The analysis was therefore segmented by device type and website
performance.

---

## 7. Device Analysis

A significant difference was identified between desktop and mobile
customers.

Desktop conversion rate:
32.06%

Mobile conversion rate:
14.41%

This indicated that mobile customers were substantially less likely to
complete a purchase than desktop customers.

This finding created a new analytical question:

Why are mobile customers experiencing substantially lower conversion?

---

## 8. Performance Analysis

Customer sessions were grouped into website-performance bands using
average page-load time.

Fast sessions:
Average load time below 2.5 seconds

Medium sessions:
Average load time between 2.5 and 3.5 seconds

Slow sessions:
Average load time above 3.5 seconds

SQL analysis identified a strong difference in conversion across these
performance groups.

Fast-session conversion:
33.65%

Slow-session conversion:
3.09%

The analysis therefore suggested that slower digital experiences were
associated with substantially lower conversion.

This did not by itself prove that performance caused customer
abandonment, but it provided sufficient evidence to investigate website
performance as a potential contributing factor.

---

## 9. Root Cause Analysis

### Initial Business Observation

Customers were abandoning the digital purchasing journey before
completing a purchase.

### Evidence

Overall conversion:
21.06%

Desktop conversion:
32.06%

Mobile conversion:
14.41%

Fast-session conversion:
33.65%

Slow-session conversion:
3.09%

### Investigation

The production build of the e-commerce application was tested using
Google Lighthouse in mobile mode.

The baseline test produced:

Performance Score: 74
FCP: 1.4s
LCP: 2.2s
TBT: 0ms
CLS: 0.909
Speed Index: 1.4s

Lighthouse identified significant layout instability and highlighted
image/layout behaviour as a contributor to Cumulative Layout Shift.

### Technical Issue Identified

Product images and product-card content did not reserve sufficient
layout space before rendering.

As content loaded, page elements changed position, creating visual
instability during the browsing experience.

This behaviour was reflected in a very high baseline Cumulative Layout Shift (CLS) of 0.909.

---
## 10. Prioritisation Decision

Based on the analysis, layout stability was selected as the first
technical improvement to address.

The issue was prioritised because:

- Lighthouse provided measurable evidence of significant layout instability.
- The baseline CLS of 0.909 indicated a substantial usability issue.
- The problem affected the product-browsing stage of the customer journey.
- The issue could be addressed through clearly defined frontend changes.
- The impact of the changes could be objectively measured through repeatable production Lighthouse testing.

The objective of the optimisation was therefore to improve the stability
of the browsing experience while continuing to monitor customer conversion
as a separate business KPI.
---
## 11. Requirements

Following the investigation, the business problem was translated into
business, functional and non-functional requirements.

### Business Requirements

BR-01:
The digital shopping experience should minimise unnecessary visual
instability during product browsing.

BR-02:
Customer journey performance should be measurable so that technical
issues can be linked with business KPIs such as conversion.

BR-03:
The solution should support analysis of customer progression from
product browsing through purchase completion.

### Functional Requirements

FR-01:
The application shall capture customer journey events at key funnel
stages.

FR-02:
The application shall capture relevant session information including
device type and page-load performance.

FR-03:
Product cards shall reserve sufficient layout space before their content
is fully rendered.

FR-04:
Product images shall use defined dimensions or aspect ratios to reduce
layout movement during loading.

FR-05:
Journey-event data shall be exportable for SQL and business
intelligence analysis.

### Non-Functional Requirements

NFR-01:
The product browsing experience should minimise Cumulative Layout Shift.

NFR-02:
The application should maintain responsive behaviour across desktop and
mobile devices.

NFR-03:
Website performance should be validated using a production build rather
than relying only on development-mode measurements.

NFR-04:
Performance improvements should be evaluated using repeatable Lighthouse
testing.

---

## Requirements Traceability

The findings from the analysis were mapped to requirements,
implementation changes and validation methods to ensure that the
recommended solution remained traceable to the identified business
problem.

| Finding | Requirement | Implemented Change | Validation |
|---|---|---|---|
| Baseline CLS of 0.909 indicated significant layout instability | NFR-01 | Reserved stable layout space for product content | Lighthouse Mobile testing |
| Product-card content moved while rendering | FR-03 | Added a minimum height to product cards | Lighthouse CLS measurement |
| Product images contributed to layout movement | FR-04 | Added explicit image dimensions and a consistent aspect ratio | Lighthouse CLS measurement |
| Customer journey required measurable funnel visibility | FR-01 | Captured journey events at key funnel stages | SQL analysis |
| Conversion differed across device and performance groups | FR-02 | Captured device type and page-load performance information | SQL segmentation analysis |

---

## 12. User Story

As an online customer,
I want product information and images to load in a stable layout,
so that I can browse products without unexpected page movement.

### Acceptance Criteria


AC-01

Given that a customer opens the product listing page,

When product images load,

Then space for those images should already be reserved within the
product card.

AC-02

Given that product-card content is rendered,

When the page finishes loading,

Then product cards should maintain a stable layout without unnecessary
movement.

AC-03

Given that the production application is tested using Lighthouse Mobile,

When layout stability is evaluated,

Then the resulting CLS should demonstrate a measurable improvement
compared with the baseline CLS of 0.909.

AC-04

Given that customer journey events are generated,

When the event data is analysed,

Then funnel stage, device type and performance information should be
available for SQL analysis.

---

## 13. Implemented Solution

The investigation led to two optimisation stages.

### Optimisation 1 — Image Dimension Optimisation

Explicit image dimensions were introduced to reserve layout space before
images finished rendering.

Result:

CLS:
0.909 → 0.338

CLS reduction:
62.8%

Performance score:
74 → 82

### Optimisation 2 — Product Card Layout Stabilisation

Product cards were given a consistent minimum height and product images
were assigned a stable aspect ratio.

This further reduced layout movement while page content was rendered.

Result:

CLS:
0.338 → 0.113

Performance score:
82 → 95
CLS reduction: 66.6%

---

## AS-IS vs TO-BE Customer Experience

### AS-IS

Customer browses products

↓

Product content begins loading

↓

Images and product-card content change layout position

↓

Customer experiences unexpected page movement

↓

Potential browsing friction

↓

Customer continues or abandons the journey

### TO-BE

Customer browses products

↓

Layout space is reserved before content loads

↓

Images load within stable product-card dimensions

↓

Product information remains visually stable

↓

Improved browsing experience

↓

Customer continues through the purchase journey

---

## 14. Measured Outcome

Across both optimisation stages:

Baseline CLS:
0.909

Final CLS:
0.113

Overall CLS reduction:
87.6%

Baseline Lighthouse Performance Score:
74

Final Lighthouse Performance Score:
95

The optimisation therefore produced a measurable improvement in the
technical stability of the product browsing experience.

FCP remained at 1.4 seconds and Total Blocking Time remained at 0 ms.

LCP changed slightly from 2.2 seconds to 2.3 seconds, so the project does
not claim an improvement in LCP.

---

## 15. Business Interpretation

The project demonstrated that customer journey analysis should not stop
at an overall conversion KPI.

Segmentation showed that mobile customers converted substantially less
frequently than desktop customers, while slow sessions were associated
with substantially lower conversion than fast sessions.

The technical investigation then identified a measurable usability
problem in the application: significant layout instability.

Rather than assuming that poor conversion was caused by product preference, the investigation followed the available evidence from customer behaviour and segmentation into technical performance analysis. This identified layout instability as a measurable digital-experience issue worth prioritising, while avoiding the unsupported conclusion that layout instability alone caused customer abandonment.

The resulting optimisation reduced CLS by 87.6% and increased the
production Lighthouse Performance score from 74 to 95.


### Business Decision

Based on the investigation, the recommended priority was to improve the
digital browsing experience, particularly for mobile customers, before
making broad changes based solely on the assumption that product
preference was driving customer abandonment.

Layout stability was selected as the first technical improvement because
it represented a measurable usability issue that could be addressed and
validated through controlled testing.

---

## 16. Recommendations

The business should continue monitoring customer conversion alongside
digital performance rather than treating website performance and
business performance as separate measures.

Priority should be given to:

- Monitoring mobile conversion separately from desktop conversion
- Tracking funnel abandonment at each customer journey stage
- Monitoring page-performance metrics alongside conversion KPIs
- Maintaining stable image and product-card layouts
- Re-testing production performance after significant frontend changes

Further analysis should use real production customer data to validate
whether improvements in layout stability lead to measurable changes in
customer conversion.

---

## 17. Tools & Techniques

React / JavaScript
Chart.js
SQL / SQLite
Google Lighthouse
Customer Journey Analysis
Funnel Analysis
Root Cause Analysis
Requirements Analysis
Requirements Traceability
User Stories
Acceptance Criteria
AS-IS / TO-BE Analysis
