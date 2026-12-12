// Who the website introduces: the title above the name, the tagline, the intro text,
// what the radio tunes through and the page's meta tags. Each role keeps its own
// profile here, so an earlier one can come back by changing `profile` at the bottom.

export type Station = {
  name: string; // on the LCD scale
  caption: string; // shown below the dial
  ai: string; // shown in AI Boost mode
  mark: string; // the part of `ai` that gets the green marker
};

export type Profile = {
  title: string; // above the name, e.g. "Product Designer"
  // tagline below the name: `lead`, then `nowrap` + `mark` kept on one line,
  // with the green marker swiping over `mark`
  tagline: { lead: string; nowrap: string; mark: string };
  intro: string;
  radio: {
    home: string; // caption at rest
    aiIntro: string;
    aiIntroMark: string;
    aiFinal: string;
    aiFinalMark: string;
    stations: Station[];
  };
  meta: { description: string; ogTitle: string; ogDescription: string };
};

/** 12/2026 onwards: AI Enablement Manager at ALL IN GROUP. */
export const aiEnablementManager: Profile = {
  title: "AI Enablement Manager",
  tagline: { lead: "Making AI work", nowrap: "", mark: "for people." },
  intro:
    "I’ve always been drawn to where technology meets people, and today that means where AI meets people. With an M.Sc. in Human-Computer Interaction and hands-on experience in UX/UI design, software engineering and AI, I help teams at ALL IN GROUP use AI well and build AI solutions from end to end.",
  radio: {
    home: "Making AI work for people.",
    aiIntro: "Here's how I bring AI to teams.",
    aiIntroMark: "to teams.",
    aiFinal: "I help people and AI work together, across the whole company.",
    aiFinalMark: "people and AI",
    stations: [
      {
        name: "Support",
        caption: "I'm the first point of contact for our AI tools.",
        ai: "I answer questions on tools, licenses and MCP integrations.",
        mark: "MCP integrations.",
      },
      {
        name: "Governance",
        caption: "I keep our AI use safe, compliant and on budget.",
        ai: "I set clear rules for data, access and AI costs.",
        mark: "data, access and AI costs.",
      },
      {
        name: "Solutions",
        caption: "I build AI solutions from end to end.",
        ai: "I ship AI agents and tools that take over repetitive work.",
        mark: "repetitive work.",
      },
      {
        name: "Coaching",
        caption: "I run workshops and 1:1 coachings.",
        ai: "I help everyone get confident with AI, step by step.",
        mark: "confident",
      },
    ],
  },
  meta: {
    description:
      "Portfolio of Simon Rödig, HCI graduate and AI Enablement Manager at ALL IN GROUP in Munich. Bringing people and AI together, with a background in UX/UI design and software engineering.",
    ogTitle: "Simon Rödig, AI Enablement Manager: Making AI work for people.",
    ogDescription:
      "Portfolio of Simon Rödig, HCI graduate and AI Enablement Manager at ALL IN GROUP in Munich.",
  },
};

/** Until 11/2026: Product Designer, the path from idea to product. */
export const productDesigner: Profile = {
  title: "Product Designer",
  tagline: { lead: "From idea", nowrap: "to ", mark: "product." },
  intro:
    "I take new products from the first idea to the finished implementation: research and concepts, prototypes and user studies, refined through UX and UI iterations. Being a developer as well, I can judge feasibility early, speak engineering’s language and use AI where it genuinely speeds up the process.",
  radio: {
    home: "From idea to product.",
    aiIntro: "Here's how I work with AI.",
    aiIntroMark: "with AI.",
    aiFinal: "I bring AI into every stage and help the whole team move faster.",
    aiFinalMark: "every stage",
    stations: [
      {
        name: "Concepts",
        caption: "I research, ideate and shape concepts.",
        ai: "AI aids my research and ideation.",
        mark: "research and ideation.",
      },
      {
        name: "Prototypes",
        caption: "I build physical and digital prototypes.",
        ai: "I iterate fast, building prototypes with AI and code.",
        mark: "AI and code.",
      },
      {
        name: "User Studies",
        caption: "I run user studies and iterate on UX/UI.",
        ai: "I've introduced ways to run and analyze studies faster with AI.",
        mark: "faster",
      },
      {
        name: "Product",
        caption: "I implement it, from frontend to backend.",
        ai: "I build, test and ship the product, using AI where it helps.",
        mark: "build, test and ship",
      },
    ],
  },
  meta: {
    description:
      "Portfolio of Simon Rödig, HCI graduate and UX/Product Designer based in Germany. Combining design craft with engineering to ship human-centric, AI-augmented products.",
    ogTitle: "Simon Rödig, Product Designer: From idea to product.",
    ogDescription:
      "Portfolio of Simon Rödig, HCI graduate and UX/Product Designer based in Germany.",
  },
};

/** The profile the website shows. */
export const profile: Profile = aiEnablementManager;
