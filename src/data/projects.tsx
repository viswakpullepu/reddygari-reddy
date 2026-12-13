import AceTernityLogo from "@/components/logos/aceternity";
import SlideShow from "@/components/slide-show";
import { Button } from "@/components/ui/button";
import { TypographyH3, TypographyP } from "@/components/ui/typography";
import { ArrowUpRight, ExternalLink, Link2, MoveUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ReactNode } from "react";
const BASE_PATH = "/assets/projects-screenshots";

// Renders a brand SVG from /public as a monochrome glyph that inherits the
// surrounding text color (the skill dock styles every icon via currentColor),
// so full-color marks like Mistral flatten to match the rest of the set.
const MaskIcon = ({ src, title }: { src: string; title?: string }) => (
  <span
    role="img"
    aria-label={title}
    className="block bg-current"
    style={{
      width: "1em",
      height: "1em",
      WebkitMaskImage: `url(${src})`,
      maskImage: `url(${src})`,
      WebkitMaskRepeat: "no-repeat",
      maskRepeat: "no-repeat",
      WebkitMaskPosition: "center",
      maskPosition: "center",
      WebkitMaskSize: "contain",
      maskSize: "contain",
    }}
  />
);

const ProjectsLinks = ({ live, repo }: { live?: string; repo?: string }) => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-start gap-3 my-3 mb-8">
      {live && live !== "#" && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_new"
          href={live}
        >
          <Button variant={"default"} size={"sm"}>
            Visit Website
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
      {repo && repo !== "#" && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_new"
          href={repo}
        >
          <Button variant={"default"} size={"sm"}>
            Github
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
    </div>
  );
};

export type Skill = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};
// Brand chips sourced from thesvg CLI mono SVGs in /public/assets/logos,
// rendered via MaskIcon so each one inherits the dock's currentColor.
const brand = (title: string, file: string): Skill => ({
  title,
  bg: "black",
  fg: "white",
  icon: <MaskIcon src={`/assets/logos/${file}`} title={title} />,
});
const PROJECT_SKILLS = {
  next: brand("Next.js", "nextdotjs-mono.svg"),
  chakra: brand("Chakra UI", "chakra-ui-mono.svg"),
  node: brand("Node.js", "nodedotjs-mono.svg"),
  python: brand("Python", "python-mono.svg"),
  prisma: brand("Prisma", "prisma-mono.svg"),
  postgres: brand("PostgreSQL", "postgresql-mono.svg"),
  mongo: brand("MongoDB", "mongodb-mono.svg"),
  express: brand("Express", "express-mono.svg"),
  reactQuery: brand("React Query", "react-query-mono.svg"),
  shadcn: brand("shadcn/ui", "shadcn-ui-mono.svg"),
  // Not in the thesvg registry — keep the existing custom logo.
  aceternity: {
    title: "Aceternity",
    bg: "black",
    fg: "white",
    icon: <AceTernityLogo />,
  },
  tailwind: brand("Tailwind", "tailwind-css-mono.svg"),
  docker: brand("Docker", "docker-mono.svg"),
  // Not in the thesvg registry — keep the text mark.
  yjs: {
    title: "Y.js",
    bg: "black",
    fg: "white",
    icon: (
      <span>
        <strong>Y</strong>js
      </span>
    ),
  },
  firebase: brand("Firebase", "firebase-mono.svg"),
  sockerio: brand("Socket.io", "socketdotio-mono.svg"),
  js: brand("JavaScript", "javascript-mono.svg"),
  ts: brand("TypeScript", "typescript-mono.svg"),
  vue: brand("Vue.js", "vuedotjs-mono.svg"),
  react: brand("React.js", "react-mono.svg"),
  sanity: brand("Sanity", "sanity-mono.svg"),
  gsap: brand("GSAP", "gsap-mono.svg"),
  motion: brand("Motion", "motion.svg"),
  supabase: brand("Supabase", "supabase-mono.svg"),
  trpc: brand("tRPC", "trpc-mono.svg"),
  drizzle: brand("Drizzle ORM", "drizzle-mono.svg"),
  hono: brand("Hono", "hono-mono.svg"),
  redis: brand("Redis / BullMQ", "redis-mono.svg"),
  cloudflare: brand("Cloudflare", "cloudflare-mono.svg"),
  // React Native reuses the React mark.
  reactNative: brand("React Native", "react-mono.svg"),
  betterAuth: brand("Better Auth", "better-auth-mono.svg"),
  // Not in the thesvg registry — keep the text marks.
  zustand: {
    title: "Zustand",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">Zu</span>,
  },
  partykit: {
    title: "PartyKit",
    bg: "black",
    fg: "white",
    icon: <span className="text-base">🎈</span>,
  },
  hocuspocus: {
    title: "Hocuspocus",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">Hp</span>,
  },
  // React Flow ships under the xyflow brand.
  reactFlow: brand("React Flow", "xyflow-mono.svg"),
  codemirror: brand("CodeMirror", "codemirror-mono.svg"),
  // "Satori / sharp" — uses the sharp mark.
  satori: brand("Satori / sharp", "sharp-mono.svg"),
  turborepo: brand("Turborepo", "turborepo-mono.svg"),
  // Vercel AI SDK uses the Vercel mark.
  aiSDK: brand("Vercel AI SDK", "vercel-mono.svg"),
  anthropic: brand("Anthropic Claude", "anthropic-mono.svg"),
  mistral: brand("Mistral AI", "mistral-ai-mono.svg"),
  electron: brand("Electron", "electron-mono.svg"),
  vite: brand("Vite", "vite-mono.svg"),
  astro: brand("Astro", "astro-mono.svg"),
  sqlite: brand("SQLite", "sqlite-mono.svg"),
  ffmpeg: brand("FFmpeg", "ffmpeg-mono.svg"),
  ollama: brand("Ollama", "ollama-mono.svg"),
  // Not in the thesvg registry — keep the text mark.
  nextIntl: {
    title: "next-intl",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">i18n</span>,
  },
  // Not in the thesvg registry — keep the text marks.
  expo: {
    title: "Expo",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">Expo</span>,
  },
  mcp: {
    title: "MCP",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">MCP</span>,
  },
};
export type Project = {
  id: string;
  category: string;
  title: string;
  src: string;
  screenshots: string[];
  skills: { frontend: Skill[]; backend: Skill[] };
  content: React.ReactNode | any;
  github?: string;
  live: string;
};
const projects: Project[] = [
  {
    id: "esp32-agent",
    category: "Autonomous Hardware Agent",
    title: "ESP32 iPhone Agent",
    src: "/assets/projects-screenshots/esp32-agent/landing.png",
    screenshots: ["landing.png"],
    skills: {
      frontend: [PROJECT_SKILLS.react, PROJECT_SKILLS.ts, PROJECT_SKILLS.tailwind],
      backend: [PROJECT_SKILLS.python, PROJECT_SKILLS.node, PROJECT_SKILLS.docker],
    },
    live: "https://github.com/viswakpullepu/esp32-iphone-agent",
    github: "https://github.com/viswakpullepu/esp32-iphone-agent",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Physical Micro-Actuator Hands for Autonomous Device Orchestration
          </TypographyP>
          <TypographyP className="font-mono">
            An embedded systems engineering project bridging high-level Python agent reasoning with physical hardware. 
            Utilizes an ESP32 microcontroller driving servo and solenoid actuators to physically tap, swipe, and interact 
            with mobile touchscreens without requiring jailbreaking or OS API hooking.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">Key Architecture</TypographyH3>
          <p className="font-mono mb-2">
            • Real-time serial/WiFi telemetry stream between host daemon and ESP32.<br/>
            • Micro-second PWM timing for precise capacitive touch simulation.<br/>
            • Fail-safe current limits preventing servo stall and hardware fatigue.
          </p>
        </div>
      );
    },
  },
  {
    id: "shinforthewin",
    category: "Deep Reinforcement Learning",
    title: "ShinForTheWin (Rank #1 RL Agent)",
    src: "/assets/projects-screenshots/shinforthewin/landing.png",
    screenshots: ["landing.png"],
    skills: {
      frontend: [PROJECT_SKILLS.react, PROJECT_SKILLS.tailwind],
      backend: [PROJECT_SKILLS.python, PROJECT_SKILLS.docker],
    },
    live: "https://github.com/viswakpullepu/ShinForTheWin",
    github: "https://github.com/viswakpullepu/ShinForTheWin",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            #1 Ranked RL Policy Engine (42.50% Tournament Win Rate)
          </TypographyP>
          <TypographyP className="font-mono">
            Engineered an autonomous reinforcement learning policy for the adversarial Buckshot Roulette environment 
            during the CSES NITW Hackathon. The neural policy balances risk-reward probabilities, shell inventory tracking, 
            and probabilistic health forecasting achieving Rank #1 with +0.3500 avg points and a 42.50% win rate across 120 2-to-4 player tournament permutations (87.0% 1v1 win rate vs random_bot).
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">Algorithmic Highlights</TypographyH3>
          <p className="font-mono mb-2">
            • Custom state representation modeling live vs blank chamber entropy.<br/>
            • Deep Q-Network with experience replay and prioritized sampling.<br/>
            • Monte Carlo rollout evaluation verifying policy stability against hostile heuristics.
          </p>
        </div>
      );
    },
  },
  {
    id: "bouu-app",
    category: "Audio Streaming Suite",
    title: "BOUU Music Player",
    src: "/assets/projects-screenshots/bouu-app/landing.png",
    screenshots: ["landing.png"],
    skills: {
      frontend: [PROJECT_SKILLS.react, PROJECT_SKILLS.ts, PROJECT_SKILLS.tailwind],
      backend: [PROJECT_SKILLS.node, PROJECT_SKILLS.express, PROJECT_SKILLS.ffmpeg],
    },
    live: "https://bouu-gamma.vercel.app",
    github: "https://github.com/viswakpullepu/bouu",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Ultra-Low Latency Audio Streaming &amp; Kinetic Visualizer
          </TypographyP>
          <TypographyP className="font-mono">
            A dedicated, lightweight audio daemon built for seamless music playback and spatial acoustic visualization. 
            Features custom Web Audio API DSP filters, dynamic playlist queuing, and smooth frequency spectrum rendering.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">Technical Stack</TypographyH3>
          <p className="font-mono mb-2">
            • Native Web Audio API buffer management with zero playback stutter.<br/>
            • FFmpeg audio decoding and automated metadata tagging.<br/>
            • Hardware-accelerated 60 FPS waveform analysis canvas.
          </p>
        </div>
      );
    },
  },
  {
    id: "threatlens",
    category: "Threat Intelligence & SIH",
    title: "ThreatLens Security Engine",
    src: "/assets/projects-screenshots/threatlens/landing.png",
    screenshots: ["landing.png"],
    skills: {
      frontend: [PROJECT_SKILLS.next, PROJECT_SKILLS.react, PROJECT_SKILLS.tailwind],
      backend: [PROJECT_SKILLS.python, PROJECT_SKILLS.docker],
    },
    live: "https://threatlens-sage.vercel.app",
    github: "https://github.com/viswakpullepu/threatlens",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            5-Hour SIH Hackathon Build: Real-Time Email Telemetry Triage
          </TypographyP>
          <TypographyP className="font-mono">
            Built under extreme time pressure during the Smart India Hackathon (SIH) Internal Sprint at CVR College of Engineering. 
            ThreatLens ingests raw email MIME headers, extracts malicious IOCs, and maps attack vectors directly to MITRE ATT&amp;CK 
            matrices in under 2 seconds.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
          <TypographyH3 className="my-4 mt-8">SOC Capabilities</TypographyH3>
          <p className="font-mono mb-2">
            • SPF/DKIM/DMARC alignment validation and spoof detection.<br/>
            • Domain reputation analysis and automated header stripping.<br/>
            • High-contrast visual triage board for CSOC analysts.
          </p>
        </div>
      );
    },
  },
  {
    id: "canarytoken",
    category: "Deception & Breach Detection",
    title: "Canarytoken Intrusion Pipeline",
    src: "/assets/projects-screenshots/canarytoken/landing.png",
    screenshots: ["landing.png"],
    skills: {
      frontend: [PROJECT_SKILLS.react, PROJECT_SKILLS.tailwind],
      backend: [PROJECT_SKILLS.python, PROJECT_SKILLS.docker],
    },
    live: "https://vwww-instagram-puce.vercel.app",
    github: "https://github.com/viswakpullepu/Canarytoken",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Active Honeypot &amp; Incident Alert Correlation
          </TypographyP>
          <TypographyP className="font-mono">
            Enterprise deception technology implementation deploying sensitive decoys across file systems, database tables, 
            and network shares to catch lateral movement and unauthorized reconnaissance before data exfiltration occurs.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />
        </div>
      );
    },
  },
];

export default projects;
