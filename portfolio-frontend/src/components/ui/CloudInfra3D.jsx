import { useState } from 'react';
import { SiDocker, SiGithub, SiVercel, SiMongodb } from 'react-icons/si';
import { FaAws } from 'react-icons/fa';
import './CloudInfra3D.css';

const INFRA_NODES = [
  {
    id: 'docker',
    label: 'Docker',
    role: 'Containers',
    icon: SiDocker,
    // Position in % matching SVG isometric platform center
    x: 17,
    y: 27,
    floatDelay: '0s',
    pathId: 'conn-docker',
    pathD: 'M 72 112 C 110 112, 128 148, 166 156'
  },
  {
    id: 'github',
    label: 'GitHub',
    role: 'Version Control',
    icon: SiGithub,
    x: 83,
    y: 25,
    floatDelay: '0.9s',
    pathId: 'conn-github',
    pathD: 'M 348 106 C 310 106, 290 146, 254 156'
  },
  {
    id: 'aws',
    label: 'AWS',
    role: 'Cloud Infra',
    icon: FaAws,
    x: 15,
    y: 71,
    floatDelay: '1.6s',
    pathId: 'conn-aws',
    pathD: 'M 64 246 C 108 246, 130 218, 164 206'
  },
  {
    id: 'vercel',
    label: 'Vercel',
    role: 'Edge Deploy',
    icon: SiVercel,
    x: 85,
    y: 67,
    floatDelay: '0.5s',
    pathId: 'conn-vercel',
    pathD: 'M 356 232 C 312 232, 290 214, 256 202'
  },
  {
    id: 'mongodb',
    label: 'MongoDB',
    role: 'Database',
    icon: SiMongodb,
    x: 50,
    y: 88,
    floatDelay: '1.2s',
    pathId: 'conn-mongodb',
    pathD: 'M 210 294 L 210 242'
  }
];

/**
 * CloudInfra3D
 * Lightweight isometric 3D Cloud Infrastructure Architecture visualization
 * replacing the static terminal laptop in Developer Toolkit & Engineering Workflow.
 */
export default function CloudInfra3D() {
  const [activeNode, setActiveNode] = useState(null);

  return (
    <div
      className="cloud-infra-3d"
      role="region"
      aria-label="3D Cloud Infrastructure Architecture"
    >
      {/* Subtle ambient backdrop glow */}
      <div className="cloud-infra-ambient" aria-hidden="true" />

      {/* Isometric 3D Architecture Vector Scene */}
      <svg
        className="cloud-infra-svg"
        viewBox="0 0 420 360"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <filter id="ci-soft-shadow" x="-30%" y="-30%" width="160%" height="180%">
            <feDropShadow dx="0" dy="10" stdDeviation="8" floodColor="#284B63" floodOpacity="0.18" />
          </filter>
          <filter id="ci-glow-teal" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="4.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Isometric Server Slab Gradients */}
          <linearGradient id="ci-slab-top" x1="140" y1="130" x2="280" y2="190" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#D9D9D9" />
          </linearGradient>
          <linearGradient id="ci-slab-left" x1="145" y1="160" x2="210" y2="210" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3C6E71" />
            <stop offset="100%" stopColor="#284B63" />
          </linearGradient>
          <linearGradient id="ci-slab-right" x1="210" y1="190" x2="275" y2="160" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#284B63" />
            <stop offset="100%" stopColor="#1B3446" />
          </linearGradient>

          {/* Cloud Body Gradient */}
          <linearGradient id="ci-cloud-grad" x1="165" y1="26" x2="255" y2="96" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="55%" stopColor="#F2F6F8" />
            <stop offset="100%" stopColor="#D9D9D9" />
          </linearGradient>

          {/* Isometric Node Platform Gradient */}
          <linearGradient id="ci-node-top" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#E6ECEF" />
          </linearGradient>
        </defs>

        {/* Subtle Isometric Floor Grid */}
        <g className="ci-iso-grid" opacity="0.35">
          <path d="M 210 110 L 360 185 L 210 260 L 60 185 Z" stroke="var(--color-ocean-teal)" strokeWidth="0.75" strokeDasharray="3 4" />
          <path d="M 210 135 L 315 185 L 210 235 L 105 185 Z" stroke="var(--color-deep-steel-blue)" strokeWidth="0.6" strokeDasharray="2 4" />
        </g>

        {/* Animated Connection Paths & Moving Data Particles */}
        <g className="ci-connections">
          {INFRA_NODES.map((node, idx) => {
            const isHighlighted = activeNode === node.id;
            return (
              <g key={node.id} className={`ci-conn-group ${isHighlighted ? 'is-highlighted' : ''}`}>
                {/* Base static subtle line */}
                <path
                  d={node.pathD}
                  className="ci-conn-base"
                  strokeWidth={isHighlighted ? '2' : '1.35'}
                />
                {/* Animated dashed data flow */}
                <path
                  id={node.pathId}
                  d={node.pathD}
                  className="ci-conn-flow"
                  strokeWidth={isHighlighted ? '2.2' : '1.5'}
                />
                {/* Moving glowing data particle */}
                <circle
                  r={isHighlighted ? '3.4' : '2.6'}
                  className="ci-data-particle"
                  filter="url(#ci-glow-teal)"
                >
                  <animateMotion
                    dur={`${2.6 + idx * 0.35}s`}
                    repeatCount="indefinite"
                    begin={`${idx * 0.4}s`}
                  >
                    <mpath href={`#${node.pathId}`} />
                  </animateMotion>
                </circle>
              </g>
            );
          })}
        </g>

        {/* Central Ground Shadow */}
        <ellipse cx="210" cy="246" rx="76" ry="26" fill="#284B63" opacity="0.16" filter="url(#ci-glow-teal)" />

        {/* Central 3-Layer Isometric Server Infrastructure */}
        <g className="ci-server-stack" filter="url(#ci-soft-shadow)">
          {/* Layer 3 (Bottom - Database & Persistence) */}
          <g className="ci-server-layer ci-server-layer--3">
            <polygon points="210,192 272,218 210,244 148,218" fill="url(#ci-slab-top)" stroke="#3C6E71" strokeWidth="0.9" />
            <polygon points="148,218 210,244 210,257 148,231" fill="url(#ci-slab-left)" />
            <polygon points="210,244 272,218 272,231 210,257" fill="url(#ci-slab-right)" />
            {/* Illumination strip */}
            <line x1="156" y1="226" x2="202" y2="245" stroke="#3C6E71" strokeWidth="2" strokeLinecap="round" className="ci-layer-led" />
            <circle cx="258" cy="227" r="2" fill="#F4D35E" className="ci-led-pulse" />
          </g>

          {/* Layer 2 (Middle - Container & API Runtime) */}
          <g className="ci-server-layer ci-server-layer--2">
            <polygon points="210,164 272,190 210,216 148,190" fill="url(#ci-slab-top)" stroke="#3C6E71" strokeWidth="0.9" />
            <polygon points="148,190 210,216 210,229 148,203" fill="url(#ci-slab-left)" />
            <polygon points="210,216 272,190 272,203 210,229" fill="url(#ci-slab-right)" />
            <line x1="156" y1="198" x2="202" y2="217" stroke="#F4D35E" strokeWidth="2" strokeLinecap="round" className="ci-layer-led ci-layer-led--delay" />
            <circle cx="258" cy="199" r="2" fill="#3C6E71" className="ci-led-pulse" />
          </g>

          {/* Layer 1 (Top - Edge & Cloud Gateway) */}
          <g className="ci-server-layer ci-server-layer--1">
            <polygon points="210,136 272,162 210,188 148,162" fill="url(#ci-slab-top)" stroke="#3C6E71" strokeWidth="1" />
            <polygon points="148,162 210,188 210,201 148,175" fill="url(#ci-slab-left)" />
            <polygon points="210,188 272,162 272,175 210,201" fill="url(#ci-slab-right)" />
            <line x1="156" y1="170" x2="202" y2="189" stroke="#3C6E71" strokeWidth="2" strokeLinecap="round" className="ci-layer-led" />
            <circle cx="258" cy="171" r="2.2" fill="#F4D35E" className="ci-led-pulse" />
          </g>
        </g>

        {/* Vertical Energy Beam: Cloud -> Server Stack */}
        <line
          x1="210"
          y1="98"
          x2="210"
          y2="148"
          stroke="url(#ci-slab-left)"
          strokeWidth="2"
          strokeDasharray="4 4"
          className="ci-cloud-beam"
        />

        {/* Prominent Floating 3D Cloud Core with Code Symbol */}
        <g className="ci-cloud-core" filter="url(#ci-soft-shadow)">
          {/* Subtle glowing halo behind cloud */}
          <ellipse cx="210" cy="64" rx="46" ry="26" fill="#3C6E71" opacity="0.16" filter="url(#ci-glow-teal)" />
          {/* 3D Cloud silhouette */}
          <path
            d="M 176 86 H 244 C 254.5 86 263 77.5 263 67 C 263 57.5 256 49.6 246.8 48.2 C 243.5 34.4 231.1 24 216.2 24 C 201.8 24 189.6 33.7 186 46.8 C 184.7 46.5 183.4 46.3 182 46.3 C 171 46.3 162 55.3 162 66.3 C 162 77.2 168.3 86 176 86 Z"
            fill="url(#ci-cloud-grad)"
            stroke="#3C6E71"
            strokeWidth="1.5"
          />
          {/* Code symbol < / > inside cloud */}
          <text
            x="210"
            y="66"
            textAnchor="middle"
            dominantBaseline="middle"
            className="ci-cloud-code-text"
          >
            &lt;/&gt;
          </text>
        </g>

        {/* Isometric Platform Bases for the 5 Infrastructure Nodes */}
        {INFRA_NODES.map((node) => {
          const cx = (node.x / 100) * 420;
          const cy = (node.y / 100) * 360 + 16;
          return (
            <g
              key={`plat-${node.id}`}
              className={`ci-node-platform ${activeNode === node.id ? 'is-active' : ''}`}
              style={{ '--node-delay': node.floatDelay }}
            >
              <polygon
                points={`${cx},${cy - 14} ${cx + 28},${cy} ${cx},${cy + 14} ${cx - 28},${cy}`}
                fill="url(#ci-node-top)"
                stroke="#3C6E71"
                strokeWidth="1"
              />
              <polygon
                points={`${cx - 28},${cy} ${cx},${cy + 14} ${cx},${cy + 20} ${cx - 28},${cy + 6}`}
                fill="#3C6E71"
                opacity="0.85"
              />
              <polygon
                points={`${cx},${cy + 14} ${cx + 28},${cy} ${cx + 28},${cy + 6} ${cx},${cy + 20}`}
                fill="#284B63"
                opacity="0.92"
              />
            </g>
          );
        })}
      </svg>

      {/* Crisp Floating Logo Badges Positioned Over Each Isometric Platform */}
      {INFRA_NODES.map((node) => {
        const NodeIcon = node.icon;
        const isActive = activeNode === node.id;
        return (
          <button
            key={node.id}
            type="button"
            className={`ci-node-badge ${isActive ? 'is-active' : ''}`}
            style={{
              left: `${node.x}%`,
              top: `${node.y}%`,
              '--node-delay': node.floatDelay
            }}
            onMouseEnter={() => setActiveNode(node.id)}
            onMouseLeave={() => setActiveNode(null)}
            onFocus={() => setActiveNode(node.id)}
            onBlur={() => setActiveNode(null)}
            aria-label={`${node.label} — ${node.role}`}
          >
            <span className="ci-node-icon-wrap">
              <NodeIcon size={17} />
            </span>
            <span className="ci-node-label">{node.label}</span>
          </button>
        );
      })}
    </div>
  );
}
