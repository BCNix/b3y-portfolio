export type DiagramPath = "request" | "deploy" | "both";

type PortfolioArchitectureProps = {
  path?: DiagramPath;
};

export default function PortfolioArchitecture({
  path = "both",
}: PortfolioArchitectureProps) {
  return (
    <svg
      className="arch"
      data-path={path}
      viewBox="0 0 820 330"
      role="img"
      aria-label="Architecture: on every push to main, GitHub Actions builds, lints and type-checks the site, deploys it to one Cloudflare Worker with Wrangler, and applies Terraform for DNS. Visitors get static pages straight from Cloudflare; Worker code only runs for /api/*, where the contact API validates the form and emails through Cloudflare Email Routing."
    >
      <defs>
        <marker
          id="arch-arrow"
          viewBox="0 0 8 8"
          refX="7"
          refY="4"
          markerWidth="7"
          markerHeight="7"
          orient="auto"
        >
          <path className="arch-head" d="M0 0L8 4L0 8z" />
        </marker>
        <marker
          id="arch-arrow-accent"
          viewBox="0 0 8 8"
          refX="7"
          refY="4"
          markerWidth="7"
          markerHeight="7"
          orient="auto"
        >
          <path className="arch-head a" d="M0 0L8 4L0 8z" />
        </marker>
      </defs>

      {/* Paint order matters: SVG draws top to bottom in this file.
          Dots come first so the boxes (drawn later) cover them.
          The deploy group comes first because its dot ends inside
          the Worker box, which is in the request group. */}

      {/* DEPLOY PATH: what happens when I push code (8s loop) */}
      <g className="arch-deploy">
        <g className="arch-pulses">
          {/* push → Actions → Wrangler → into the Worker */}
          <circle r="4.5" className="pz">
            <animateMotion
              dur="8s"
              repeatCount="indefinite"
              calcMode="linear"
              keyTimes="0;0.54;1"
              keyPoints="0;1;1"
              path="M61 277H520V214H275V97"
            />
          </circle>
          {/* leaves Actions with the deploy dot → Terraform */}
          <circle r="4.5" className="pz">
            <animateMotion
              dur="8s"
              repeatCount="indefinite"
              calcMode="linear"
              keyTimes="0;0.16;0.5;1"
              keyPoints="0;0;1;1"
              path="M275 277V318H742V277"
            />
          </circle>
        </g>

        <text className="s" x="6" y="226">
          DEPLOY PATH
        </text>

        <rect x="6" y="250" width="110" height="54" />
        <text x="20" y="273">
          GitHub
        </text>
        <text className="s" x="20" y="290">
          push to main
        </text>

        <rect x="190" y="250" width="170" height="54" />
        <text x="206" y="273">
          GitHub Actions
        </text>
        <text className="s" x="206" y="290">
          build · lint · type-check
        </text>

        <rect x="440" y="250" width="160" height="54" />
        <text x="454" y="273">
          Wrangler deploy
        </text>
        <text className="s" x="454" y="290">
          Worker + assets
        </text>

        <rect x="670" y="250" width="144" height="54" />
        <text x="684" y="273">
          Terraform
        </text>
        <text className="s" x="684" y="290">
          DNS · zone config
        </text>

        <path d="M116 277H186" markerEnd="url(#arch-arrow)" />
        <path d="M360 277H436" markerEnd="url(#arch-arrow)" />
        <path d="M275 304V318H742V308" markerEnd="url(#arch-arrow)" />
        <path
          d="M520 250V214H275V140"
          strokeDasharray="4 4"
          markerEnd="url(#arch-arrow)"
        />
      </g>

      <line className="arch-divider" x1="6" y1="200" x2="814" y2="200" />

      {/* REQUEST PATH: what happens when someone visits (7s loop) */}
      <g className="arch-request">
        <g className="arch-pulses">
          {/* 1st: someone opens a page */}
          <circle r="4.5" className="pz">
            <animateMotion
              dur="7s"
              repeatCount="indefinite"
              calcMode="linear"
              keyTimes="0;0.33;1"
              keyPoints="0;1;1"
              path="M61 97H360C400 82 400 55 436 55H520"
            />
          </circle>
          {/* 2nd: then sends the contact form */}
          <circle r="4.5" className="pz a">
            <animateMotion
              dur="7s"
              repeatCount="indefinite"
              calcMode="linear"
              keyTimes="0;0.43;0.91;1"
              keyPoints="0;0;1;1"
              path="M61 97H360C400 112 400 139 436 139H742"
            />
          </circle>
        </g>

        <text className="s" x="6" y="18">
          REQUEST PATH
        </text>

        <rect x="6" y="70" width="110" height="54" />
        <text x="20" y="93">
          Visitor
        </text>
        <text className="s" x="20" y="110">
          browser
        </text>

        <rect className="hl" x="190" y="58" width="170" height="78" />
        <text x="206" y="84">
          Cloudflare Worker
        </text>
        <text className="s" x="206" y="101">
          biely.dev · edge
        </text>
        <text className="s" x="206" y="117">
          code runs on /api/*
        </text>

        <rect x="440" y="28" width="160" height="54" />
        <text x="454" y="51">
          Static assets
        </text>
        <text className="s" x="454" y="68">
          out/ · every page
        </text>

        <rect x="440" y="112" width="160" height="54" />
        <text x="454" y="135">
          /api/contact
        </text>
        <text className="s" x="454" y="152">
          Zod + Turnstile
        </text>

        <rect x="670" y="112" width="144" height="54" />
        <text x="684" y="135">
          Email Routing
        </text>
        <text className="s" x="684" y="152">
          send_email binding
        </text>

        <path d="M116 97H186" markerEnd="url(#arch-arrow)" />
        <path d="M360 82C400 82 400 55 436 55" markerEnd="url(#arch-arrow)" />
        <text className="s" x="384" y="62">
          {"/*"}
        </text>
        <path
          className="a"
          d="M360 112C400 112 400 139 436 139"
          markerEnd="url(#arch-arrow-accent)"
        />
        <text className="s a" x="372" y="146">
          /api/*
        </text>
        <path
          className="a"
          d="M600 139H666"
          markerEnd="url(#arch-arrow-accent)"
        />
      </g>
    </svg>
  );
}
