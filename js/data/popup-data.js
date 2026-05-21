/**
 * popup-data.js — Real-world AI app popup content
 * Each entry maps to an app card in the "AI Around You" section.
 * @module data/popup-data
 */

/**
 * @typedef {Object} PopupEntry
 * @property {string} icon   - Emoji icon for the app
 * @property {string} title  - App name
 * @property {string} type   - AI category label
 * @property {string} desc   - Full description text
 * @property {string[]} tags - Technology / concept tags
 */

/** @type {Object<string, PopupEntry>} */
export const POPUP_DATA = {
  youtube: {
    icon: '▶️',
    title: 'YouTube',
    type: 'RECOMMENDATION AI',
    desc: 'YouTube\'s AI watches everything you watch, how long you watch it, when you skip, and what you search. It builds a model of your taste and predicts which videos you\'ll watch next. It processes billions of signals per second.',
    tags: ['Collaborative Filtering', 'Watch Time Prediction', 'Engagement AI', 'Content Ranking']
  },
  netflix: {
    icon: '🎬',
    title: 'Netflix',
    type: 'PREDICTION AI',
    desc: 'Netflix AI analyzes your viewing history, ratings, time of day, device type, and even when you pause. It predicts which shows you\'ll enjoy with 80%+ accuracy, saving Netflix $1 billion/year in customer retention.',
    tags: ['Deep Learning', 'Personalization', 'A/B Testing AI', 'Thumbnail AI']
  },
  maps: {
    icon: '🗺️',
    title: 'Google Maps',
    type: 'ROUTE OPTIMIZATION AI',
    desc: 'Google Maps uses AI to process real-time GPS data from millions of phones simultaneously. It predicts traffic jams 30 minutes before they happen, suggests alternate routes, and estimates your arrival time accurately.',
    tags: ['Real-Time ML', 'Traffic Prediction', 'Route Optimization', 'ETA Estimation']
  },
  instagram: {
    icon: '📸',
    title: 'Instagram',
    type: 'COMPUTER VISION AI',
    desc: 'Instagram\'s AI can identify objects, faces, emotions, and even inappropriate content in images within milliseconds. The "Explore" page uses AI to show you posts you\'ve never seen but will likely enjoy.',
    tags: ['Computer Vision', 'Object Detection', 'Content Moderation', 'Emotion AI']
  },
  alexa: {
    icon: '🔊',
    title: 'Alexa',
    type: 'SPEECH RECOGNITION AI',
    desc: 'Alexa converts your voice into text using Deep Learning, understands the meaning of your words, and generates a response — all in under 300ms. It gets better the more people use it.',
    tags: ['Speech Recognition', 'Natural Language Processing', 'Voice Synthesis', 'Intent Detection']
  },
  faceunlock: {
    icon: '🔐',
    title: 'Face Unlock',
    type: 'BIOMETRIC VISION AI',
    desc: 'Your phone projects 30,000 invisible infrared dots onto your face to create a 3D depth map. A neural network compares this map to your enrolled face. Works in the dark, can\'t be fooled by a photo.',
    tags: ['3D Face Mapping', 'Infrared Depth Sensing', 'Neural Biometrics', 'Security AI']
  },
  spotify: {
    icon: '🎵',
    title: 'Spotify',
    type: 'MUSIC RECOMMENDATION AI',
    desc: 'Spotify\'s "Discover Weekly" uses collaborative filtering (what similar listeners enjoy) combined with audio analysis AI that actually listens to the music to understand its mood, tempo, and genre.',
    tags: ['Audio Analysis', 'Collaborative Filtering', 'Mood Detection', 'Playlist AI']
  },
  snapchat: {
    icon: '👻',
    title: 'Snapchat',
    type: 'AUGMENTED REALITY AI',
    desc: 'Snapchat filters use Face Mesh — a neural network that maps 468 facial landmarks in real-time at 30fps. It detects the exact position of your eyes, nose, mouth, and skin to overlay AR effects perfectly.',
    tags: ['Face Mesh', 'Real-Time AR', 'Landmark Detection', 'Computer Vision']
  },
  chatgpt: {
    icon: '🤖',
    title: 'ChatGPT',
    type: 'LARGE LANGUAGE MODEL',
    desc: 'ChatGPT is a Large Language Model trained on hundreds of billions of words from the internet. It predicts the most likely next word given all previous words — doing this thousands of times creates human-like text.',
    tags: ['Transformer Architecture', 'Next Token Prediction', 'RLHF', 'Generative AI']
  }
};
