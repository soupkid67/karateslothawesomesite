window.SPAWNING = [
  { id: 'karatesloth', config: 'Karatesloth_CONFIG' }
];

const GLOBAL_SCALE_MULTIPLIER = 1.5;

const K = 'shimeji/karatesloth/';

window.Karatesloth_CONFIG = {
  "ALLOWANCES": ["drag", "bottom", "left", "right"],
  "scale": GLOBAL_SCALE_MULTIPLIER,
  "walkspeed": 50,
  "fallspeed": 150,
  "jumpspeed": 250,
  "gettingupspeed": 500,

  "walk": {
    "frames": [K + "w1.png", K + "w2.png"],
    "interval": 200,
    "loops": 4
  },
  "stand": {
    "frames": [K + "idle.png"],
    "interval": 300,
    "loops": 4
  },
  "forcewalk": { "loops": 6 },
  "forcethink": {
    "frames": [K + "idle.png"],
    "interval": 400,
    "loops": 2
  },

  // being held
  "drag": {
    "frames": [K + "1realp.png", K + "2realp.png", K + "3realp.png", K + "4realp.png"],
    "interval": 200
  },
  "falling": {
    "frames": [K + "4realp.png"],
    "interval": 200,
    "loops": 2
  },
  "fallen": {
    "frames": [K + "idle.png"],
    "interval": 300,
    "loops": 1
  },
  "jump": {
    "frames": [K + "w2.png"],
    "interval": 200
  },

  "ORIGINAL_ACTIONS": ["walk", "walk", "walk", "stand"],
  "EDGE_ACTIONS": ["hang", "climb", "climb"],
  "JUMP_CHANCE": 0.5,

  "climbSide": {
    "frames": [K + "1c.png", K + "2c.png", K + "3c.png", K + "2c.png"],
    "interval": 200,
    "loops": 3
  },
  "hangstillSide": {
    "frames": [K + "1c.png"],
    "interval": 200,
    "loops": 2,
    "randomizeDuration": true,
    "min": 1500,
    "max": 4000
  }
};