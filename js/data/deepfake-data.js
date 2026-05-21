/**
 * deepfake-data.js — Deepfake Detector challenge items
 * Real-or-fake scenarios for the Ethics & Deepfakes section.
 * @module data/deepfake-data
 */

/**
 * @typedef {Object} DeepfakeItem
 * @property {string}  text    - Scenario description text
 * @property {boolean} isReal  - Whether the scenario describes real content
 * @property {string}  explain - Explanation shown after voting
 */

/** @type {DeepfakeItem[]} */
export const DEEPFAKE_ITEMS = [
  {
    text: '🎥 A viral video shows a famous politician saying something shocking that goes against everything they believe. The video quality is perfect and the voice sounds exactly right.',
    isReal: false,
    explain: 'FAKE (Deepfake) — Perfectly synced audio and extreme statements are red flags. Always verify viral political videos through multiple trusted news sources.'
  },
  {
    text: '📸 A photo shows two celebrities at a party together. Both celebrities later confirm on their official accounts that the photo is genuine.',
    isReal: true,
    explain: 'REAL — Both people confirmed it. Official statements from verified accounts are strong evidence of authenticity.'
  },
  {
    text: '🎙️ An audio message claims to be from your bank asking you to verify your account number urgently, saying your account will be blocked in 2 hours.',
    isReal: false,
    explain: 'FAKE (Vishing/AI Voice Clone) — Banks never ask for account details by phone urgency. This is a classic AI voice scam. Always call the bank\'s official number.'
  },
  {
    text: '📰 A news article about a local school event includes photos and is published on the official school website with the principal\'s signature.',
    isReal: true,
    explain: 'REAL — Official institutional websites with corroborating details and official signatures are reliable sources.'
  },
  {
    text: '🤖 A video shows a famous actor endorsing a product they have never mentioned before. Their face looks normal but their lip movements seem slightly off-sync.',
    isReal: false,
    explain: 'FAKE (Deepfake) — Off-sync lip movements are a major deepfake tell. Celebrities are frequently deepfaked for fake advertisements.'
  }
];
