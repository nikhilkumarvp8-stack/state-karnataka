// The English text of the Security & Data page (app/[lang]/security). It has its
// own file because the main word list is sent with every page, and only this one
// page needs these words. The Kannada text is in security-kn.ts, with the same IDs.
//
// Only write what is really done. After changing a control (a setting, a check,
// a header), change it here too, and then REVIEWED_ON in the page.
import type { Strings } from "./en";

const securityEn = {
  metaTitle: "Security & Data",
  metaDescription:
    "What State Karnataka protects, the main threats, the controls used against them, the risks that remain, and how to report a security problem.",
  heading: "Security & Data",
  intro:
    "This site tells you who represents you, so you need to be able to trust it. This page explains in plain language what we protect, what could go wrong, what we do about it, and what we can't promise.",
  reviewed: "The facts on this page were last checked on {day} {month} {year}.",
  protectHeading: "What we protect",
  protect: {
    data: {
      title: "Accurate election data",
      text: "Names, parties, votes and margins should match what the Election Commission of India (ECI) published.",
    },
    privacy: {
      title: "Your privacy",
      text: "Looking up your MLA or MP should not mean giving away anything about yourself.",
    },
    trust: {
      title: "A site that works and can be trusted",
      text: "The site should be there when you need it, and show only what we put there.",
    },
  },
  threatsHeading: "What could go wrong",
  threatsIntro:
    "Security people call this a threat model: a list of what might go wrong, and what is done about each one. These are the main threats to a site like this.",
  couldHappen: "What could happen:",
  whatWeDo: "What we do:",
  threats: {
    tampering: {
      title: "Someone tampers with the data",
      risk: "Someone changes a name, a party or a margin.",
      controls: [
        "Visitors can't change anything: the site has no login, no admin page and no database.",
        "Every change to the data is recorded in a public history on GitHub.",
        "Automatic checks stop missing seats, missing sources and totals that don't add up.",
        "Every result links to its source, so anyone can compare the two.",
      ],
    },
    dependencies: {
      title: "Harmful code in a package we use",
      risk: "The site is built with software packages made by other people. One of them could have a security hole, or be taken over.",
      controls: [
        "We use few packages, and the exact version of each one is recorded.",
        "Dependabot warns us about known security holes and suggests updates.",
        "Updates must pass the same checks as any other change.",
      ],
    },
    xss: {
      title: "Harmful scripts on our pages (XSS)",
      risk: "An attacker gets their own code to run in your browser as if it were part of this site. This is called cross-site scripting.",
      controls: [
        "What you type is only compared with our own lists. It is never treated as code.",
        "Your browser is told to refuse scripts from any other website.",
        "CodeQL scans our code for this kind of mistake.",
      ],
    },
    accounts: {
      title: "A hijacked GitHub or Vercel account",
      risk: "GitHub holds our code and Vercel publishes the site. Someone who got into either account could change what you see.",
      controls: [
        "Both accounts have two-factor authentication: a password alone is not enough to sign in.",
        "The version of the code that goes live is protected, as explained below.",
        "The code and its history are public, so a change there can be seen by anyone.",
      ],
    },
    copies: {
      title: "Fake copies of this site",
      risk: "Someone copies the site to show false results or to trick people.",
      controls: [
        "The only real address is {address}. Please check it before you trust a page.",
        "This site never asks you to sign in, pay or give personal details. A copy that does is fake.",
        "Browsers are told not to show our pages inside another website.",
      ],
    },
    misinformation: {
      title: "Wrong data that spreads",
      risk: "An honest mistake here could be shared widely as if it were true.",
      controls: [
        "Election results come only from ECI's own results pages and reports, never from memory or guesses.",
        "Every result shows its source and date.",
        "When we don't have something, we say so.",
        "Anyone can report an error, by email or on GitHub.",
      ],
    },
  },
  controlsHeading: "Our security controls",
  controls: {
    headers:
      "**Security headers.** With every page we send your browser a list of things to refuse. In December 2026 securityheaders.com graded them **A**. A stricter test, Mozilla's HTTP Observatory, gave **B+**; the reason is under “Risks we accept”.",
    input:
      "**Only known values are accepted.** Constituency addresses are checked against our list of 224 assembly and 28 Lok Sabha seats. Anything else gets “not found”.",
    noSecrets: "**No keys or passwords in the code.** The site doesn't need any, so there are none to steal.",
    secretScanning:
      "**Secret scanning and push protection.** GitHub looks for keys and passwords added by mistake, and blocks the kinds it recognises before they are uploaded.",
    scanners:
      "**Dependabot and CodeQL.** Dependabot watches the packages we use. CodeQL scans our own code when it changes, and every week.",
    checks:
      "**Automatic checks before a change goes live.** The data, code style, build and types must all pass first.",
    protectedMain:
      "**A protected main branch.** This is the version of the code that goes live. Changes to it must be proposed and pass the checks, and its history can't be deleted or rewritten.",
    data: "**Data checks and source links.** All 224 assembly and 28 Lok Sabha seats must be there, and every result must link to its source.",
    https: "**HTTPS everywhere.** The connection between you and the site is always encrypted.",
    twoFactor: "**Two-factor authentication** on our GitHub and Vercel accounts, and on the email inbox that receives your reports.",
  },
  privacyHeading: "Privacy: what we don't collect",
  privacyContact: "**If you write to us,** we see your email address or GitHub name, and what you wrote.",
  risksHeading: "Risks we accept, and why",
  risksIntro: "No site is perfectly safe. We know about these risks and have decided to live with them for now.",
  risks: {
    inline:
      "**Small scripts inside our own pages are allowed.** The tool we build with, Next.js, needs them. Blocking them would mean making every page again for each visit, which is slower. We accept this because nothing a visitor types is written into those pages, and extra protection switches on once a page has loaded.",
    onePerson:
      "**One person runs this site.** Nobody else has to approve a change, and the owner could turn the protections off. A second reviewer would be safer, but this is a small learning project.",
    mistakes:
      "**Checks can't catch every mistake.** A wrong name that looks right could still get through, and new results are added by hand, so they can be late. For anything official, please use ECI's own website.",
    kannada:
      "**The Kannada needs review.** The Kannada constituency names are not official, and have not yet been reviewed by a Kannada speaker. The official English name is shown next to them.",
    copies: "**We can't stop fake copies.** Our code and data are public so that anyone can check them, which also makes them easy to copy.",
    services:
      "**We depend on other companies.** Vercel runs the site, GitHub holds the code and OpenFreeMap supplies the map background. If one has a problem, so might we. Running all of this ourselves would be harder to keep safe.",
    audit: "**No outside expert has audited the site.** The checks described here are our own and those of the tools we use.",
  },
  reportHeading: "Report a security problem",
  reportText:
    "Please tell us privately, not in a public GitHub issue, so that it can be fixed before others learn about it. Say which page it is on and how to make it happen. We aim to reply within 7 days.",
  reportEmail: "Send an email",
  reportSubject: "Security problem on State Karnataka",
  reportGithub: "Report privately on GitHub",
  reportMore: "You can also read our {policy}, or {file}, a standard file that security researchers look for.",
  reportPolicy: "security policy",
  reportData: "Found a wrong name or number instead? {link}.",
  reportDataLink: "Report a data error",
};

export type SecurityText = Strings<typeof securityEn>;

export default securityEn satisfies SecurityText as SecurityText;
