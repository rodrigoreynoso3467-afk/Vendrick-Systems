export const services = [
  {
    slug: "process-automation",
    title: "Business process automation",
    short: "Give repetitive work a better system.",
    description:
      "Replace repeatable administrative steps with focused Python tools and predictable workflows.",
    examples: [
      "Combine files arriving from different departments",
      "Validate records before importing them into a business system",
      "Move information between tools without repeated copy and paste",
    ],
    output: "A documented workflow with clear inputs, checks, and outputs.",
  },
  {
    slug: "excel-csv",
    title: "Excel & CSV automation",
    short: "From scattered files to usable data.",
    description:
      "Clean, validate, and transform spreadsheet data so your team can work from consistent information.",
    examples: [
      "Standardize dates, column names, and inconsistent values",
      "Flag missing entries and duplicate records for review",
      "Merge recurring exports into one structured workbook",
    ],
    output: "A repeatable file-processing tool and an exception report.",
  },
  {
    slug: "reporting",
    title: "Automated reporting",
    short: "Less assembling. More understanding.",
    description:
      "Turn structured business data into consistent reports, PDFs, and exports, with a schedule where appropriate.",
    examples: [
      "Generate PDF summaries from spreadsheet records",
      "Build recurring financial reports using agreed calculations",
      "Produce department-specific exports from a shared dataset",
    ],
    output:
      "A report template, generation workflow, and clear calculation rules.",
  },
  {
    slug: "custom-software",
    title: "Custom software development",
    short: "Software shaped around your operation.",
    description:
      "Build focused backend applications, APIs, integrations, and internal tools when an off-the-shelf workflow falls short.",
    examples: [
      "Connect a database to an internal business tool",
      "Integrate two systems through their available APIs",
      "Create a backend for a narrowly defined operational workflow",
    ],
    output:
      "A scoped application or integration, with setup and maintenance documentation.",
  },
  {
    slug: "websites",
    title: "Business websites",
    short: "A clear place to start a conversation.",
    description: "Responsive websites that explain your services and give customers a straightforward way to get in touch.",
    examples: ["Present your services and service area clearly", "Connect an inquiry form to your approved inbox", "Refresh a small site while retaining your business identity"],
    output: "The agreed pages, a tested inquiry path, source and account handover, and usage instructions.",
  },
  {
    slug: "google-business-profile",
    title: "Google Business Profile",
    short: "Accurate information. Clear ownership.",
    description: "Setup guidance, approved information updates, and optional ongoing care for one eligible business profile.",
    examples: ["Review hours, services, categories and contact links", "Organize authentic owner-supplied photos", "Prepare approved updates and review-response drafts"],
    output: "An information audit, agreed edits where access permits, a change log, and owner guidance. Google controls verification and rankings.",
  },
];

export const inquiryServices = [
  ...services,
  { slug: "local-starter", title: "Website + Google Business Profile" },
];

export const steps = [
  {
    title: "Understand the work",
    text: "We discuss your current process, files, constraints, and the result you need.",
  },
  {
    title: "Define the scope",
    text: "We agree on deliverables, exclusions, technical feasibility, acceptance criteria, price and payment milestones before development.",
  },
  {
    title: "Build & validate",
    text: "We build the agreed scope, review it with you, and check representative inputs, expected outputs and key user paths.",
  },
  {
    title: "Hand over clearly",
    text: "You receive the agreed files, account or access handover, and usage instructions. Any ongoing support has a separate scope.",
  },
];
