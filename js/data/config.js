/**
 * config.js — Central configuration for Synapse
 * Product by Synaptix Technologies · Built by Gurnoor Singh
 * All magic numbers, tuning parameters, and shared constants.
 * @module data/config
 */

/** @type {Object} Global configuration constants */
export const CONFIG = {
  /** XP required to advance one level */
  XP_PER_LEVEL: 150,

  /** Level title progression */
  LEVEL_NAMES: ['NOVICE', 'EXPLORER', 'LEARNER', 'THINKER', 'BUILDER', 'MASTER', 'AI PIONEER'],

  /** Duration (ms) a toast notification stays visible */
  TOAST_DURATION: 2600,

  /** Duration (ms) the floating XP indicator is visible */
  XP_FLOATER_DURATION: 950,

  /** Creator attribution */
  CREATOR_NAME: 'GURNOOR SINGH',

  /** Project title */
  PROJECT_NAME: 'SYNAPSE',

  /** Maze (Reinforcement Learning) grid settings */
  MAZE: {
    COLS: 8,
    ROWS: 6,
    WALLS: ['1,0', '2,0', '3,1', '5,2', '6,2', '1,3', '2,3', '4,4', '5,4', '3,5']
  },

  /** K-Means clustering simulation settings */
  CLUSTERING: {
    POINT_COUNT: 18,
    CLUSTER_COUNT: 3,
    ITERATIONS: 8
  },

  /** Duration (ms) for the LLM stat counter animation */
  COUNTER_DURATION: 2000,

  /** Hero canvas — max particle nodes */
  HERO_MAX_NODES: 90,

  /** Hero canvas — area per node (px²) */
  HERO_NODE_DENSITY: 14000,

  /** Hero canvas — max distance for connection lines */
  HERO_CONNECTION_DISTANCE: 140,

  /** Ending section particle count */
  ENDING_NODE_COUNT: 60,

  /** ML Universe background particle count */
  ML_BG_NODE_COUNT: 50
};
