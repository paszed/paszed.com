export const enContactFlow = {
  routes: {
    general: {
      label: "General correspondence",
      description: "Introductions, questions and conversations.",
      goodFor: [
        "Introductions",
        "General questions",
        "Personal correspondence",
      ],
    },
    support: {
      label: "Professional inquiries",
      description: "Professional opportunities and conversations about building software.",
      goodFor: [
        "Software development",
        "Project inquiries",
        "Professional opportunities",
      ],
    },
    sponsors: {
      label: "Partnerships",
      description: "Commercial relationships and collaborative opportunities.",
      goodFor: [
        "Sponsorships",
        "Commercial partnerships",
        "Collaborations",
      ],
    },
    technical: {
      label: "Technology",
      description: "Conversations about software, systems and engineering.",
      goodFor: [
        "Software architecture",
        "Engineering & data",
        "Infrastructure",
      ],
    },
  },
  topic: {
    useThisFor: "Use this for",
  },
  message: {
    validation: {
      required: "This field is required.",
      tooLong: "The character limit has been exceeded.",
      invalidEmail: "Enter a valid email address.",
      invalidText: "This field contains unsupported characters.",
      blankLines: "Use at most one blank line between paragraphs.",
    },
    changeRoute: "Back to topics",
    yourRoute: "Correspondence",
    useThisFor: "Use this for",
    goesTo: "Recipient",
    yourMessage: "Your message",
    heading: "Compose your message",
    allFieldsRequired: "All fields required",
    name: "Name",
    namePlaceholder: "Your name",
    email: "Email",
    emailPlaceholder: "you@example.com",
    subject: "Subject",
    subjectPlaceholder: "Subject of your message",
    messageLabel: "Message",
    messagePlaceholder: "Write your message here.",
    opensEmailApp: "Opens in your default email app.",
    openEmail: "Open email",
  },
} as const;
