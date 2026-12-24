import type { IconName } from '../components/icons/types';
import { PRODUCT_BASE } from '../config/site';

export interface ProductModuleFeature {
  title: string;
  desc: string;
}

export interface ProductModuleFeatureCard {
  id: string;
  title: string;
  icon: IconName;
  features: ProductModuleFeature[];
  highlight?: boolean;
  href?: string;
}

export const PRODUCT_MODULE_FEATURE_CARDS: ProductModuleFeatureCard[] = [
  {
    id: 'combat',
    title: 'Combat & Aim',
    icon: 'stepCrosshair',
    highlight: true,
    href: `${PRODUCT_BASE}pro/`,
    features: [
      {
        title: 'Target Selection',
        desc: 'Prioritize visible rival raiders and ARC units during a firefight.',
      },
      {
        title: 'Aim Assistance',
        desc: 'Support more consistent shots in CQB and rooftop exchanges.',
      },
      {
        title: 'aim timing',
        desc: 'Review timing when firing and pushing during engagements.',
      },
      {
        title: 'Movement & Timing',
        desc: 'Keep movement responsive while staying in control in close-range raids.',
      },
    ],
  },
  {
    id: 'vision',
    title: 'Vision & ESP',
    icon: 'eye',
    href: `${PRODUCT_BASE}lite/`,
    features: [
      {
        title: 'Player Awareness',
        desc: 'Clear player indicators with distance for better raid awareness.',
      },
      {
        title: 'Team Identification',
        desc: 'Distinguish squadmates from rival teams during intense fights.',
      },
      {
        title: 'Distance Indicators',
        desc: 'Quickly read threat range during loot runs and extractions.',
      },
      {
        title: 'Visual Clarity',
        desc: 'Keep raider and objective markers readable in stacked fights.',
      },
    ],
  },
  {
    id: 'tactical',
    title: 'Tactical & Map Intel',
    icon: 'mapOverlay',
    href: `${PRODUCT_BASE}lite/`,
    features: [
      {
        title: 'Map Awareness',
        desc: 'Understand extract routes, breach paths, and key zones on each map.',
      },
      {
        title: 'Enemy Activity',
        desc: 'Stay informed about nearby raiders and third-party pushes.',
      },
      {
        title: 'Positioning Insights',
        desc: 'Identify useful hold spots, rotate paths, and flank lanes.',
      },
      {
        title: 'Threat Awareness',
        desc: 'Recognize high-risk areas and adjust before you commit to a push.',
      },
    ],
  },
  {
    id: 'performance',
    title: 'Performance & Recovery',
    icon: 'refresh',
    href: '/blog/patch-day/',
    features: [
      {
        title: 'Game Stability',
        desc: 'Keep gameplay smooth and reduce unnecessary interruptions.',
      },
      {
        title: 'Settings Optimization',
        desc: 'Find suitable graphics and performance settings for your PC.',
      },
      {
        title: 'Crash Recovery',
        desc: 'Troubleshooting guidance for common launch errors and crashes.',
      },
      {
        title: 'Update Compatibility',
        desc: 'Track game updates and loader compatibility from the status page.',
      },
    ],
  },
  {
    id: 'configs',
    title: 'Configs & Launcher',
    icon: 'settings',
    href: '/blog/settings/',
    features: [
      {
        title: 'Cloud Configs',
        desc: 'Save preferred profiles and access them across supported PCs.',
      },
      {
        title: 'Graphics Presets',
        desc: 'Use balanced settings for visual clarity and smooth FPS.',
      },
      {
        title: 'Control Profiles',
        desc: 'Organize sensitivity, keybinds, and control preferences.',
      },
      {
        title: 'Launcher Updates',
        desc: 'Keep loader delivery and compatibility notes up to date in the portal.',
      },
    ],
  },
  {
    id: 'qol',
    title: 'Quality of Life',
    icon: 'toolkitQol',
    href: '/blog/settings/',
    features: [
      {
        title: 'Visual Settings',
        desc: 'Adjust graphics and ESP display for a clearer raid view.',
      },
      {
        title: 'Warmup Practice',
        desc: 'Use short aim and movement drills before going live.',
      },
      {
        title: 'Alt-Tab Stability',
        desc: 'Switch between ARC Raiders, Discord, Steam, and the loader cleanly.',
      },
      {
        title: 'Clean HUD Setup',
        desc: 'Organize overlays for a less cluttered extraction run.',
      },
    ],
  },
];