export interface DemoMessage {
  id: string;
  sender: "customer" | "agent" | "ai";
  text: string;
  time: string;
  status?: "read" | "delivered";
}

export interface DemoConversation {
  id: string;
  name: string;
  initials: string;
  phone: string;
  company: string;
  email: string;
  city: string;
  leadStatus: "New Lead" | "Qualified" | "In Progress" | "Demo Scheduled";
  interest: string;
  unread: number;
  lastSeen: string;
  tags: string[];
  messages: DemoMessage[];
}

export interface WhatsAppAccount {
  id: string;
  label: string;
  number: string;
  department: string;
  conversations: DemoConversation[];
}

export const WHATSAPP_ACCOUNTS: WhatsAppAccount[] = [
  {
    id: "sales",
    label: "Sales Desk",
    number: "+44 20 7946 0118",
    department: "New Enquiries & Demos",
    conversations: [
      {
        id: "c-101",
        name: "Aarav Mehta",
        initials: "AM",
        phone: "+44 7700 900142",
        company: "Northstar Logistics (Demo)",
        email: "aarav.demo@example.com",
        city: "London",
        leadStatus: "Qualified",
        interest: "Multi-number WhatsApp CRM & Lead Routing",
        unread: 2,
        lastSeen: "Online",
        tags: ["WhatsApp Enquiry", "Workflow Active"],
        messages: [
          {
            id: "m1",
            sender: "customer",
            text: "Hello! Our sales team handles enquiries across three WhatsApp business numbers. Can AutomatezSI keep them organised separately?",
            time: "10:14 AM",
          },
          {
            id: "m2",
            sender: "ai",
            text: "Hello Aarav! Yes, AutomatezSI CRM lets you manage multiple WhatsApp business numbers inside one unified workspace while keeping each account's conversations, contacts, and leads neatly separated.",
            time: "10:14 AM",
            status: "read",
          },
          {
            id: "m3",
            sender: "customer",
            text: "That sounds helpful. Could we schedule a walkthrough for our operations manager?",
            time: "10:16 AM",
          },
        ],
      },
      {
        id: "c-102",
        name: "Elena Novak",
        initials: "EN",
        phone: "+386 40 555 219",
        company: "Adria Interiors (Demo)",
        email: "elena.demo@example.com",
        city: "Ljubljana",
        leadStatus: "New Lead",
        interest: "AI Agent Enquiry Qualification",
        unread: 0,
        lastSeen: "2m ago",
        tags: ["AI Assisted", "Showroom"],
        messages: [
          {
            id: "m4",
            sender: "customer",
            text: "Hi, we receive many WhatsApp questions after business hours about product availability.",
            time: "09:42 AM",
          },
          {
            id: "m5",
            sender: "ai",
            text: "Welcome Elena! AutomatezSI AI Agents can respond using your business knowledge, collect customer details, and create qualified leads for your team to follow up.",
            time: "09:42 AM",
            status: "read",
          },
        ],
      },
      {
        id: "c-103",
        name: "Daniel Okafor",
        initials: "DO",
        phone: "+44 7700 900881",
        company: "Crestline Advisory (Demo)",
        email: "daniel.demo@example.com",
        city: "Manchester",
        leadStatus: "Demo Scheduled",
        interest: "Workflow Automation",
        unread: 0,
        lastSeen: "18m ago",
        tags: ["Priority", "Follow-up"],
        messages: [
          {
            id: "m6",
            sender: "customer",
            text: "Thanks for sharing the overview. Thursday afternoon works for our demo.",
            time: "Yesterday",
          },
          {
            id: "m7",
            sender: "agent",
            text: "Confirmed, Daniel. Your personalised demo details have been noted in your contact record.",
            time: "Yesterday",
            status: "read",
          },
        ],
      },
    ],
  },
  {
    id: "support",
    label: "Customer Care",
    number: "+44 20 7946 0240",
    department: "Client Assistance & Onboarding",
    conversations: [
      {
        id: "c-201",
        name: "Priya Nair",
        initials: "PN",
        phone: "+91 98200 00112",
        company: "Veridian Retail (Demo)",
        email: "priya.demo@example.com",
        city: "Bengaluru",
        leadStatus: "In Progress",
        interest: "Automated Order Status Enquiries",
        unread: 1,
        lastSeen: "Online",
        tags: ["Support Desk", "Template Sent"],
        messages: [
          {
            id: "m8",
            sender: "customer",
            text: "Hi team, we would like to configure an automated welcome message for incoming WhatsApp support chats.",
            time: "11:02 AM",
          },
          {
            id: "m9",
            sender: "agent",
            text: "Hello Priya! You can build a workflow triggered by an incoming WhatsApp message and connect it to a personalised response step.",
            time: "11:04 AM",
            status: "read",
          },
        ],
      },
      {
        id: "c-202",
        name: "Marcus Lindholm",
        initials: "ML",
        phone: "+46 70 123 4500",
        company: "Nordic Precision (Demo)",
        email: "marcus.demo@example.com",
        city: "Stockholm",
        leadStatus: "Qualified",
        interest: "Conversation History & Team Handoff",
        unread: 0,
        lastSeen: "14m ago",
        tags: ["History Logged"],
        messages: [
          {
            id: "m10",
            sender: "customer",
            text: "Can our account specialists see the full WhatsApp conversation history before replying?",
            time: "09:15 AM",
          },
          {
            id: "m11",
            sender: "ai",
            text: "Yes, Marcus. Every conversation, collected contact detail, and lead status stays organised inside the customer profile.",
            time: "09:15 AM",
            status: "read",
          },
        ],
      },
    ],
  },
  {
    id: "partners",
    label: "Partner Enquiries",
    number: "+44 20 7946 0395",
    department: "Enterprise & Regional Partners",
    conversations: [
      {
        id: "c-301",
        name: "Sofia Al-Mansoor",
        initials: "SA",
        phone: "+971 50 000 4120",
        company: "Horizon Property Group (Demo)",
        email: "sofia.demo@example.com",
        city: "Dubai",
        leadStatus: "Qualified",
        interest: "Property Enquiry Lead Qualification",
        unread: 1,
        lastSeen: "Online",
        tags: ["Partner Desk", "AI Qualification"],
        messages: [
          {
            id: "m12",
            sender: "customer",
            text: "Hello, we manage multiple regional branches and want each WhatsApp number linked to its own leads.",
            time: "11:30 AM",
          },
          {
            id: "m13",
            sender: "ai",
            text: "Hello Sofia! AutomatezSI CRM supports separate WhatsApp numbers per branch so conversations and leads stay completely organised by account.",
            time: "11:30 AM",
            status: "read",
          },
        ],
      },
    ],
  },
];

export const QUICK_TEMPLATES = [
  "Thank you for reaching out! May I collect your company name and email so our team can assist?",
  "Your enquiry has been noted in our CRM. A specialist will follow up with you shortly.",
  "Would you like to book a personalised walkthrough of AutomatezSI CRM?",
];

export interface WorkflowNodeData {
  id: string;
  step: number;
  title: string;
  subtitle: string;
  category: "Trigger" | "AI Analysis" | "Data Capture" | "CRM Action" | "Response";
  description: string;
  details: string[];
  col: number;
  row: number;
}

export const WORKFLOW_NODES: WorkflowNodeData[] = [
  {
    id: "wf-1",
    step: 1,
    title: "Incoming WhatsApp Message",
    subtitle: "WhatsApp Trigger",
    category: "Trigger",
    description:
      "Listens for a new customer enquiry arriving on a connected WhatsApp business number.",
    details: [
      "Identifies the specific WhatsApp account receiving the chat",
      "Logs sender number and conversation timestamp",
      "Initiates the connected automation journey immediately",
    ],
    col: 0,
    row: 0,
  },
  {
    id: "wf-2",
    step: 2,
    title: "Understand Customer Intent",
    subtitle: "AI Interpretation",
    category: "AI Analysis",
    description:
      "Evaluates the customer's message to identify what service, product, or assistance they need.",
    details: [
      "Classifies enquiry intent in natural language",
      "References approved business knowledge",
      "Routes the conversation down the most relevant path",
    ],
    col: 1,
    row: 0,
  },
  {
    id: "wf-3",
    step: 3,
    title: "Collect Customer Details",
    subtitle: "Guided Prompting",
    category: "Data Capture",
    description:
      "Politely gathers essential customer details such as name, company, email, and requirement.",
    details: [
      "Asks clear, conversational follow-up questions",
      "Validates contact fields cleanly",
      "Eliminates manual copy-and-paste for your team",
    ],
    col: 2,
    row: 0,
  },
  {
    id: "wf-4",
    step: 4,
    title: "Create or Update Contact",
    subtitle: "Unified CRM Profile",
    category: "CRM Action",
    description:
      "Automatically creates a structured contact record or enriches an existing customer profile.",
    details: [
      "Links profile to the correct WhatsApp business account",
      "Preserves full conversation history",
      "Keeps team records accurate and searchable",
    ],
    col: 2,
    row: 1,
  },
  {
    id: "wf-5",
    step: 5,
    title: "Generate Lead",
    subtitle: "Pipeline Entry",
    category: "CRM Action",
    description:
      "Converts qualified enquiries into organised leads ready for sales or account follow-up.",
    details: [
      "Assigns initial lead status and enquiry context",
      "Surfaces clear notes for your team",
      "Prevents promising conversations from slipping away",
    ],
    col: 1,
    row: 1,
  },
  {
    id: "wf-6",
    step: 6,
    title: "Send Personalised Response",
    subtitle: "WhatsApp Reply",
    category: "Response",
    description:
      "Delivers a warm, relevant WhatsApp reply tailored to the customer's enquiry.",
    details: [
      "Personalises messaging with collected context",
      "Confirms next steps clearly to the customer",
      "Keeps communication responsive and consistent",
    ],
    col: 0,
    row: 1,
  },
];

export const STORY_STAGES = [
  {
    stage: 1,
    label: "Stage 01",
    title: "Customer sends a WhatsApp message",
    description:
      "A prospective client reaches out to your business on WhatsApp to ask about your services.",
    pill: "Incoming Message",
    metricText: "WhatsApp Business Number Connected",
  },
  {
    stage: 2,
    label: "Stage 02",
    title: "CRM receives the conversation",
    description:
      "The message appears instantly inside your unified WhatsApp inbox, neatly scoped to the right business number.",
    pill: "Unified Inbox",
    metricText: "Account-Specific Thread Created",
  },
  {
    stage: 3,
    label: "Stage 03",
    title: "Workflow automation activates",
    description:
      "Your configured customer journey triggers automatically without requiring manual intervention.",
    pill: "Workflow Triggered",
    metricText: "Connected Sequence Running",
  },
  {
    stage: 4,
    label: "Stage 04",
    title: "AI Agent understands the enquiry",
    description:
      "An intelligent AI Agent reads the request, identifies customer intent, and references your business knowledge.",
    pill: "Intent Recognised",
    metricText: "Context & Knowledge Matched",
  },
  {
    stage: 5,
    label: "Stage 05",
    title: "Customer information is collected",
    description:
      "The AI Agent politely requests helpful contact and requirement details within the natural WhatsApp conversation.",
    pill: "Details Captured",
    metricText: "Contact Profile Structured",
  },
  {
    stage: 6,
    label: "Stage 06",
    title: "A lead is generated",
    description:
      "AutomatezSI updates the contact profile and registers a structured lead so your team has full context.",
    pill: "Lead Created",
    metricText: "CRM Pipeline Updated",
  },
  {
    stage: 7,
    label: "Stage 07",
    title: "The customer receives a response",
    description:
      "A timely, personalised reply is sent back on WhatsApp—leaving the customer informed and valued.",
    pill: "Response Delivered",
    metricText: "Continuous Engagement Active",
  },
];

export const AI_SCRIPTED_CONVERSATION = [
  {
    sender: "customer" as const,
    text: "Hello! I would like to know more about your services.",
  },
  {
    sender: "ai" as const,
    text: "Hello! Thank you for reaching out. I would be happy to assist you. Could you please tell me which service you are interested in?",
  },
  {
    sender: "customer" as const,
    text: "I would like to learn about your business solutions.",
  },
  {
    sender: "ai" as const,
    text: "Certainly! May I collect your contact details so our team can assist you further?",
  },
];

export const INDUSTRY_USE_CASES = [
  {
    id: "retail",
    title: "Retail & E-Commerce",
    summary:
      "Keep product questions, order assistance, and repeat buyer conversations organised across store WhatsApp numbers.",
    whatsapp: "Manage incoming buyer enquiries and message templates in one shared workspace.",
    workflow: "Trigger automated follow-ups and contact updates whenever shoppers enquire.",
    ai: "Answer product questions using business knowledge and collect customer preferences.",
  },
  {
    id: "realestate",
    title: "Real Estate",
    summary:
      "Capture property enquiries promptly and qualify prospective buyers or tenants with structured follow-up.",
    whatsapp: "Separate WhatsApp numbers for sales, rentals, or regional offices.",
    workflow: "Convert incoming property chats into organised contacts and leads automatically.",
    ai: "Understand location or budget enquiries and gather viewing contact details.",
  },
  {
    id: "education",
    title: "Education",
    summary:
      "Guide prospective students and parents smoothly through course enquiries and admissions conversations.",
    whatsapp: "Centralise admissions and student support chats with complete conversation history.",
    workflow: "Route enquiries by programme interest and maintain clear lead records.",
    ai: "Provide helpful programme information and collect applicant contact details.",
  },
  {
    id: "manufacturing",
    title: "Manufacturing",
    summary:
      "Simplify distributor, supplier, and bulk buyer communication across sales and operations teams.",
    whatsapp: "Keep trade enquiries and account histories organised per business number.",
    workflow: "Automate initial enquiry acknowledgement and structured lead creation.",
    ai: "Assist buyers with product specifications and collect quotation requirements.",
  },
  {
    id: "professional",
    title: "Professional Services",
    summary:
      "Deliver attentive, structured client communication for consultancies, agencies, and advisory practices.",
    whatsapp: "Maintain tidy client conversation threads and contact profiles.",
    workflow: "Streamline consultation intake and follow-up reminders with repeatable flows.",
    ai: "Qualify service needs politely and collect contact information for your specialists.",
  },
  {
    id: "support",
    title: "Customer Support",
    summary:
      "Help customers receive clear, timely guidance while keeping every interaction visible to your team.",
    whatsapp: "Handle high-clarity WhatsApp conversations with searchable history.",
    workflow: "Categorise incoming support chats and keep contact context updated.",
    ai: "Provide responsive, knowledge-based answers before handing off complex requests.",
  },
];

export const FAQ_ITEMS = [
  {
   q: "What is AutomatezSI CRM?",
   a: "AutomatezSI CRM is a multi-number WhatsApp Business CRM and automation platform for Sales and Support teams, combining a shared Inbox, Flows, Automations, AI Agents, broadcasts, and sales pipelines.",
  },
  {
   q: "Can I manage multiple WhatsApp numbers?",
   a: "Yes. Connect multiple WhatsApp Business numbers through the official Meta WhatsApp Cloud API and organise teams, Departments, conversations, and reply targets in one workspace.",
  },
  {
   q: "Does AutomatezSI CRM support automated WhatsApp Flows?",
   a: "Yes. Visual Chat Flows support button menus, list messages, appointment booking forms, lead capture, and smart handoff to a human agent.",
  },
  {
   q: "How do AI Agents use a knowledge base?",
   a: "Workspaces can train AI auto-reply and draft assistants on approved FAQs and documents. Responses use strict grounding, per-conversation limits, and support instant human handoff.",
  },
  {
   q: "Are broadcasts and templates compliant?",
   a: "AutomatezSI CRM helps teams sync and submit Meta-approved templates and track sent, delivered, read, and failed metrics. Valid customer opt-in and WhatsApp Business Messaging Policy compliance are required.",
  },
  {
   q: "How do I get started?",
   a: "Get started at crm.automatez.si/login, connect your WhatsApp Business number securely, configure Departments and Automations, and start converting conversations into tracked leads.",
  },
];
