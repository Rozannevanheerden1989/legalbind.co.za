export interface BlogArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  readingTime: number;
  keywords: string[];
  content: string;
  featured?: boolean;
}

export const blogArticles: BlogArticle[] = [
  {
    id: "1",
    slug: "understanding-employment-contracts-sa",
    title: "Understanding Employment Contracts in South Africa",
    excerpt: "Employment contracts form the foundation of the employer-employee relationship. Learn the key elements, common mistakes, and when to seek professional advice.",
    category: "Employment Law",
    author: "LegalBind Legal Team",
    date: "March 2026",
    readingTime: 8,
    keywords: ["employment contract", "South Africa", "employee rights", "employment law"],
    featured: true,
    content: `Employment contracts form the foundation of the employer-employee relationship in South Africa. Yet many individuals and small business owners fail to understand their legal implications, leading to costly disputes and compliance violations.

## What is an Employment Contract?
An employment contract is a legally binding agreement between an employer and employee that outlines the terms and conditions of employment. In South Africa, employment contracts are governed by the Labour Relations Act, 1995 (LRA), the Basic Conditions of Employment Act, 1997 (BCEA), and common law principles.

## Key Elements Every Employment Contract Must Include:
1. **Position and Responsibilities** - Clear description of the role and duties
2. **Remuneration** - Salary, benefits, and payment terms
3. **Duration** - Fixed-term or permanent employment
4. **Working Hours** - Hours of work and leave entitlements
5. **Termination Clause** - Notice periods and grounds for dismissal
6. **Confidentiality and IP Rights** - Protection of business information
7. **Dispute Resolution** - Grievance and disciplinary procedures

## Common Mistakes in Employment Contracts:
- Vague job descriptions leading to scope creep
- Inadequate confidentiality and non-compete clauses
- Missing dispute resolution procedures
- Non-compliance with BCEA minimum standards
- Failure to address remote work arrangements

## When to Seek Professional Advice:
Consult a legal professional if you're terminating an employee, facing a labour dispute, or creating contracts for senior management positions.`
  },
  {
    id: "2",
    slug: "residential-lease-agreements-sa",
    title: "Residential Lease Agreements: Protecting Your Property Investment",
    excerpt: "A well-drafted residential lease agreement is your primary protection against costly disputes. Learn the essential clauses and common pitfalls to avoid.",
    category: "Property Law",
    author: "LegalBind Legal Team",
    date: "March 2026",
    readingTime: 10,
    keywords: ["lease agreement", "residential rental", "landlord rights", "tenant rights", "South Africa"],
    featured: true,
    content: `For landlords and property investors in South Africa, a well-drafted residential lease agreement is your primary protection against costly disputes and non-payment of rent.

## The Legal Framework for Residential Leases in South Africa:
Residential leases are governed by the Property Practitioners Act, the Rental Housing Act, 1999, and common law principles.

## Essential Clauses in a Residential Lease Agreement:
1. **Parties and Property Description** - Clear identification of landlord, tenant, and property
2. **Lease Term** - Duration of lease and renewal options
3. **Rent and Payment Terms** - Monthly rent, payment date, and late payment penalties
4. **Deposit and Security** - Security deposit amount and conditions for return
5. **Maintenance Responsibilities** - Who is responsible for repairs and maintenance
6. **Utilities and Services** - Which utilities are included and which tenant pays for
7. **Entry and Inspection Rights** - Landlord's rights to access property
8. **Termination and Notice** - Notice periods required for lease termination
9. **Dispute Resolution** - Procedure for addressing disputes`
  },
  {
    id: "3",
    slug: "director-responsibilities-compliance-sa",
    title: "Director Responsibilities and Compliance in South Africa",
    excerpt: "Directors face significant legal responsibilities and potential personal liability. Understand your duties under the Companies Act and best practices for governance.",
    category: "Business Law",
    author: "LegalBind Legal Team",
    date: "March 2026",
    readingTime: 9,
    keywords: ["director duties", "company law", "corporate governance", "South Africa", "compliance"],
    featured: true,
    content: `Directors of South African companies face significant legal responsibilities and potential personal liability. Understanding these duties is essential for effective governance and risk management.

## Key Director Duties:
1. **Duty of Care and Diligence** - Act with the care and diligence a reasonable director would exercise
2. **Duty of Honesty** - Act honestly and in good faith in the best interests of the company
3. **Duty to Avoid Conflicts of Interest** - Disclose conflicts and avoid self-dealing
4. **Duty of Disclosure** - Disclose material information to the board
5. **Statutory Duties** - Comply with tax, employment, and regulatory obligations

## Statutory Compliance Obligations:
- **Annual Financial Statements** - File audited or reviewed financial statements
- **Tax Compliance** - Ensure company tax returns are filed and taxes paid
- **Employment Compliance** - Maintain payroll records and comply with labour law
- **Regulatory Filings** - File annual returns with CIPC
- **Board Meetings** - Maintain proper board records and meeting minutes`
  },
  {
    id: "4",
    slug: "non-disclosure-agreements-sa",
    title: "Non-Disclosure Agreements: Protecting Your Business Secrets",
    excerpt: "Learn how to draft effective NDAs to protect your confidential business information and intellectual property in South Africa.",
    category: "Contract Law",
    author: "LegalBind Legal Team",
    date: "March 2026",
    readingTime: 7,
    keywords: ["NDA", "non-disclosure agreement", "confidentiality", "business secrets", "South Africa"],
    featured: false,
    content: `In today's competitive business environment, protecting confidential information is critical. A well-drafted Non-Disclosure Agreement (NDA) is your first line of defence.

## What is an NDA?
A Non-Disclosure Agreement (also called a Confidentiality Agreement or NDA) is a legally binding contract that protects confidential information from being disclosed to third parties without authorisation.

## Types of NDAs:
1. **Unilateral NDA** - One party discloses information; the other party agrees to keep it confidential
2. **Bilateral NDA** - Both parties disclose confidential information and agree to mutual confidentiality
3. **Multilateral NDA** - Multiple parties agree to protect each other's confidential information`
  },
  {
    id: "5",
    slug: "construction-contracts-managing-risk-sa",
    title: "Construction Contracts: Managing Project Risk",
    excerpt: "Properly drafted construction contracts are essential for managing timelines, budgets, and disputes. Learn key provisions and risk management strategies.",
    category: "Construction Law",
    author: "LegalBind Legal Team",
    date: "March 2026",
    readingTime: 11,
    keywords: ["construction contract", "project management", "contractor agreement", "South Africa"],
    featured: false,
    content: `Construction projects involve significant financial risk and complexity. A properly drafted construction contract is essential for managing timelines, budgets, and disputes.

## Key Provisions in Construction Contracts:
1. **Scope of Works** - Detailed description of what will be constructed
2. **Contract Price and Payment Terms** - Total cost, payment schedule, and conditions
3. **Timeline and Milestones** - Project start date, completion date, and key milestones
4. **Variations and Change Orders** - Process for managing scope changes
5. **Insurance and Liability** - Insurance requirements and liability allocation
6. **Dispute Resolution** - Procedure for resolving disputes
7. **Defects Liability Period** - Contractor's obligation to remedy defects
8. **Termination Rights** - Conditions under which either party can terminate`
  },
  {
    id: "6",
    slug: "disciplinary-procedures-workplace-sa",
    title: "Disciplinary Procedures: Managing Workplace Conduct",
    excerpt: "Proper disciplinary procedures are essential for maintaining workplace order and protecting your business from unfair dismissal claims.",
    category: "Employment Law",
    author: "LegalBind Legal Team",
    date: "March 2026",
    readingTime: 8,
    keywords: ["disciplinary procedure", "workplace conduct", "employee discipline", "South Africa"],
    featured: false,
    content: `Proper disciplinary procedures are essential for maintaining workplace order and protecting your business from unfair dismissal claims. South African labour law sets strict requirements.

## Key Principles of Fair Disciplinary Procedures:
1. **Natural Justice** - Employee must know the charges and have opportunity to respond
2. **Proportionality** - Punishment must be proportionate to the misconduct
3. **Consistency** - Similar misconduct should result in similar discipline
4. **Documentation** - All steps must be properly documented
5. **Right to Representation** - Employee has right to union representative or colleague`
  },
  {
    id: "7",
    slug: "share-certificates-registers-sa",
    title: "Share Certificates and Share Registers: Understanding Company Ownership",
    excerpt: "Share certificates and share registers are fundamental to documenting company ownership. Learn the legal requirements and best practices.",
    category: "Business Law",
    author: "LegalBind Legal Team",
    date: "March 2026",
    readingTime: 7,
    keywords: ["share certificate", "share register", "company ownership", "South Africa"],
    featured: false,
    content: `Share certificates and share registers are fundamental to documenting and managing company ownership. Understanding these documents is essential for company directors and shareholders.

## What is a Share Certificate?
A share certificate is a document that evidences ownership of shares in a company. It shows the shareholder's name, the number of shares owned, the class of shares, and the date of issue.

## What is a Share Register?
A share register is the company's official record of all shareholders and their shareholdings. It must be maintained by the company and is required by the Companies Act, 2008.`
  },
  {
    id: "8",
    slug: "notice-to-vacate-residential-tenancy-sa",
    title: "Notice to Vacate: Ending a Residential Tenancy",
    excerpt: "Properly terminating a residential tenancy requires following specific legal procedures. Learn how to draft and serve a Notice to Vacate correctly.",
    category: "Property Law",
    author: "LegalBind Legal Team",
    date: "March 2026",
    readingTime: 6,
    keywords: ["notice to vacate", "tenancy termination", "landlord", "tenant", "South Africa"],
    featured: false,
    content: `Properly terminating a residential tenancy requires following specific legal procedures. A Notice to Vacate is the formal document that initiates the termination process.

## What is a Notice to Vacate?
A Notice to Vacate is a formal written notice from a landlord to a tenant (or vice versa) indicating intention to end the tenancy. It must comply with the lease agreement and applicable legislation.

## Legal Requirements for Notice to Vacate:
- **Written Form** - Notice must be in writing
- **Notice Period** - Must comply with lease agreement (typically 30 days)
- **Delivery** - Must be properly delivered to the tenant
- **Grounds** - Should specify reason for termination (if required by lease)
- **Effective Date** - Must specify the date tenancy will end`
  }
];

export const blogCategories = [
  "Employment Law",
  "Property Law",
  "Business Law",
  "Contract Law",
  "Construction Law"
];

export function getBlogArticleBySlug(slug: string): BlogArticle | undefined {
  return blogArticles.find(article => article.slug === slug);
}

export function getBlogArticlesByCategory(category: string): BlogArticle[] {
  return blogArticles.filter(article => article.category === category);
}

export function getFeaturedArticles(): BlogArticle[] {
  return blogArticles.filter(article => article.featured);
}
