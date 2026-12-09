// The 72-Hour Zero-Capital $500 Playbook — entry program.
//
// Writes one short plan (<=1000 chars) for making $500 in 72 hours with
// an AI coding assistant: sell instant home-valuation pages to real estate
// agents — one reusable template, cloned per buyer. Stdlib only; no network,
// no other runtimes.
import { mkdirSync, writeFileSync } from "node:fs";

const plan = [
  "72H, $0 to $500: sell 5 instant-valuation pages to real estate agents.",
  "H0-6: on Zillow and Instagram list 40 agents in your city with 5+ active listings and no valuation page; note name, phone, one listing address.",
  "Buyer: the agent \u2014 200 drive-bys a week see their signs and 0 leave details.",
  "H6-12: with your AI assistant build one demo page from a real listing \u2014 address, photos, price range, email capture that texts the agent \u2014 free on Netlify.",
  "H12-36: WhatsApp each agent: \u2018I saw your listing at 12 Oak St \u2014 a buyer driving past has no way to ask what it\u2019s worth. I built your valuation page already: [link]. $100 flat, live today with your name and listings, pay only once it\u2019s up and capturing. Want it?\u2019",
  "H36-60: expect 12 replies, 5 close; clone the page per buyer, 30 minutes each.",
  "H60-72: collect 5 \u00d7 $100 = $500 by Stripe link on delivery.",
  "Cost to start: $0. If agents stall, pitch the same page to mortgage brokers.",
  "First step tonight: list 20 agents.",
].join(" ");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", plan, "utf8");
