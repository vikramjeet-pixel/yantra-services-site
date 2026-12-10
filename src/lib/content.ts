export const services = [
  {
    id: "voice",
    index: "01",
    title: "AI Voice Calling Agents",
    headline: "Every call answered. Even at 2am.",
    body: "A voice agent that picks up inbound calls, takes orders and bookings, answers questions, and makes outbound calls to chase suppliers or follow up leads. It speaks the caller's language — English, Hindi or Punjabi — automatically.",
    points: ["Inbound call answering", "Orders & bookings by phone", "Outbound supplier / lead chasing", "English · Hindi · Punjabi"],
    whyPays: "Why it pays: every answered call is an order or booking that would have gone to the next business on Google. Illustrative maths — miss just 5 calls a day and, over a month, that is ~150 chances to sell, gone.",
  },
  {
    id: "whatsapp",
    index: "02",
    title: "WhatsApp AI Agents",
    headline: "Your customers already live on WhatsApp.",
    body: "An agent inside WhatsApp that takes orders, answers FAQs, books appointments, sends reminders and follows up with leads — so no message sits unanswered while your team is busy.",
    points: ["Order-taking on WhatsApp", "FAQ & price answers", "Bookings & reminders", "Lead follow-up"],
    whyPays: "Why it pays: customers message three businesses and buy from the one that replies first. Instant replies turn chats into orders instead of seen with no reply.",
  },
  {
    id: "automations",
    index: "03",
    title: "Business Automations",
    headline: "The manual work, deleted.",
    body: "We connect the tools you already use — sheets, email, CRM, store software — with n8n, Zapier and Google Apps Script, so data moves itself and your team stops copy-pasting.",
    points: ["n8n · Zapier · Apps Script", "Sheets, email & CRM sync", "Reports that build themselves", "Alerts when something needs you"],
    whyPays: "Why it pays: hours handed back every week. Time your team spends copy-pasting becomes time spent serving customers and growing.",
  },
  {
    id: "websites",
    index: "04",
    title: "Websites & Online Stores",
    headline: "A website that takes orders, not just compliments.",
    body: "Fast, modern business websites and online stores with ordering and booking built in — designed to turn visitors into customers, on any phone, anywhere in the world.",
    points: ["Business websites", "Online ordering & booking", "Landing pages that convert", "Fast on every device"],
    whyPays: "Why it pays: if customers cannot find or book you online, you do not exist for them. A site that takes bookings while you sleep sells on your days off too.",
  },
  {
    id: "chatbots",
    index: "05",
    title: "AI Chatbots & Document AI",
    headline: "Answers from your own documents.",
    body: "Chatbots trained on your business documents that answer customers and staff accurately, plus document AI that reads PDFs and invoices and pulls the data out for you.",
    points: ["Chatbots trained on your docs", "PDF & invoice processing", "Data extraction", "Internal knowledge search"],
    whyPays: "Why it pays: the same questions answered instantly, day and night, without staff time — and paperwork processed in minutes, not evenings.",
  },
  {
    id: "systems",
    index: "06",
    title: "Internal Systems & Dashboards",
    headline: "The back office, running itself.",
    body: "Custom internal tools: employee attendance systems, careers and onboarding portals, signup and lead systems, and dashboards that show the whole business at a glance.",
    points: ["Attendance systems", "Careers & onboarding portals", "Signup & lead systems", "Operations dashboards"],
    whyPays: "Why it pays: you stop running the business from memory and spreadsheets. Attendance, hiring and leads tracked properly means fewer mistakes and faster decisions.",
  },
] as const;

export const useCases = [
  {
    id: "retail",
    label: "Supermarkets & Restaurants",
    title: "Orders come in. Suppliers get chased. You just run the store.",
    body: "A voice agent answers customer calls and takes orders in their language. A WhatsApp agent handles repeat orders. And when stock runs low, an outbound agent calls suppliers for prices and delivery times — the chasing your team does every week, done automatically.",
    flow: ["Customer calls → agent takes the order", "Order lands in your sheet / system", "Low stock → agent calls suppliers", "You approve. That's it."],
  },
  {
    id: "salons",
    label: "Salons & Clinics",
    title: "No missed call becomes a missed customer.",
    body: "When your team is with a client, the agent answers, books the appointment, sends the reminder, and recovers the calls you would have missed. Evenings, weekends, lunch rush — covered.",
    flow: ["Call or WhatsApp comes in", "Agent books into your calendar", "Reminder sent automatically", "No-show? Agent rebooks them"],
  },
  {
    id: "trades",
    label: "Garages & Trades",
    title: "Quotes followed up while you're under a car.",
    body: "Enquiries get an instant reply, quotes get polite follow-ups on WhatsApp, and jobs get booked without you stopping work to answer the phone. The jobs you used to lose to silence, you win.",
    flow: ["Enquiry answered in seconds", "Quote sent & followed up", "Job booked with details captured", "Review requested after the job"],
  },
  {
    id: "offices",
    label: "Offices & Teams",
    title: "Paperwork that processes itself.",
    body: "Invoices read and filed, sales data pulled into sheets, attendance tracked, new joiners onboarded through a portal. The two-hour manual job becomes a one-minute automatic one.",
    flow: ["Document arrives (PDF / email)", "AI extracts the data", "Sheet / system updated", "Team notified only when needed"],
  },
] as const;

export const builds = [
  {
    title: "Sales-data automation",
    metric: "2 hours → ~1 minute",
    body: "Store sales data fetched straight into Google Sheets with Google Apps Script and Gemini AI parsing the PDFs. A two-hour manual job, now automatic.",
  },
  {
    title: "AI voice agent",
    metric: "Live demo built",
    body: "An inbound voice agent for a UK supermarket that greets callers, answers in their language and takes messages — built and tested end to end.",
  },
  {
    title: "Employee attendance system",
    metric: "In daily use",
    body: "A custom attendance system for a UK retail team, replacing manual tracking with something the whole store actually uses.",
  },
  {
    title: "Careers portal & launch signups",
    metric: "Real applicants, real signups",
    body: "A careers portal for hiring and a signup system for a new store launch in Coventry — both built, shipped and used by real people.",
  },
] as const;

export const processSteps = [
  { step: "01", title: "Free demo first", body: "Tell us the problem. We build a working demo for your business before you commit to anything. If you don't like it, you walk away." },
  { step: "02", title: "Build", body: "We build the agent, automation or system around how your business actually runs — your tools, your languages, your customers." },
  { step: "03", title: "Launch", body: "It goes live with your team trained on it. Calls answered, orders flowing, data moving — from day one." },
  { step: "04", title: "Support & improve", body: "We watch how it performs, fix what breaks, and keep making it better as your business grows." },
] as const;

export const faqs = [
  {
    q: "What exactly do you build?",
    a: "AI voice calling agents, WhatsApp agents, business automations, websites and online stores, AI chatbots and document processing, and internal systems like attendance and onboarding portals. If a task repeats every day in your business, it can probably be automated.",
  },
  {
    q: "How does the free demo work?",
    a: "You tell us one problem — missed calls, manual data entry, slow follow-ups. We build a small working demo for your business so you can see and hear it before deciding anything.",
  },
  {
    q: "Which languages can the voice agent speak?",
    a: "English, Hindi and Punjabi, with automatic detection — the caller just starts talking and the agent replies in the same language. More languages are possible depending on your customers.",
  },
  {
    q: "Do I need to change the tools I already use?",
    a: "No. We build around what you have — Google Sheets, WhatsApp, your store software, your calendar — and connect them together.",
  },
  {
    q: "Where are you based? Who do you work with?",
    a: "We're based in Birmingham, UK, and work with businesses worldwide, remotely. Everything is built, launched and supported online.",
  },
  {
    q: "How long does a build take?",
    a: "It depends on the build. A demo is quick; a full agent or system is scoped with you after the demo, with a clear timeline before we start.",
  },
] as const;

export const dayBefore = [
  { time: "9:04 am", text: "You're with a customer. The phone rings twice. Both callers hang up and try the next business." },
  { time: "11:30 am", text: "WhatsApp messages from this morning are still unanswered. Two of those customers have already ordered elsewhere." },
  { time: "2:15 pm", text: "Someone on your team is copy-pasting sales data into a spreadsheet. Again. It takes two hours." },
  { time: "6:40 pm", text: "A customer searches for you online. No website, no booking link. They book with a competitor instead." },
  { time: "9:00 pm", text: "Quotes from last week were never followed up. Those leads are cold now. The day ends, and the leaks repeat tomorrow." },
] as const;

export const dayAfter = [
  { time: "9:04 am", text: "You're with a customer. The voice agent answers both calls, takes the orders, and logs them for you." },
  { time: "11:30 am", text: "Every WhatsApp message was answered in seconds. Orders confirmed, bookings made, reminders scheduled." },
  { time: "2:15 pm", text: "Sales data is already in the sheet — pulled and parsed automatically. The two-hour job took a minute." },
  { time: "6:40 pm", text: "A customer finds your website, sees your services, and books online. You get a notification, not a missed chance." },
  { time: "9:00 pm", text: "Follow-ups went out on their own. Cold leads replied. You end the day looking at growth, not gaps." },
] as const;

export const beforeAfter = [
  { leak: "Calls while you're busy", before: "Missed. Customer calls a competitor.", after: "Answered by the voice agent. Order or booking captured." },
  { leak: "WhatsApp messages", before: "Answered hours later, if at all.", after: "Instant replies, orders and bookings on chat." },
  { leak: "Manual data entry", before: "Hours of copy-pasting every week.", after: "Automatic. Data moves itself between your tools." },
  { leak: "Being found online", before: "No website. Invisible on Google.", after: "Found, trusted, and booked — even while you sleep." },
  { leak: "Leads & quotes", before: "Follow-up forgotten. Leads go cold.", after: "Automatic follow-ups revive cold leads." },
  { leak: "Paperwork & admin", before: "Evenings spent on invoices and sheets.", after: "Documents read and filed by AI in minutes." },
] as const;
