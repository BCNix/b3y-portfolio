export default function PortfolioArchitectureSmall() {
  return (
    <svg
      className="arch"
      viewBox="0 18 460 214"
      role="img"
      aria-label="Diagram: a visitor's request reaches one Cloudflare Worker at the edge. Pages are served as static assets; only /api/* runs code, for the contact form."
    >
      <defs>
        <marker
          id="arch-sm-arrow"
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
          id="arch-sm-arrow-accent"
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

      <g className="arch-pulses">
        <circle r="4.5" className="pz">
          <animateMotion
            dur="6s"
            repeatCount="indefinite"
            calcMode="linear"
            keyTimes="0;0.3;1"
            keyPoints="0;1;1"
            path="M52 125H270L280 112C305 112 305 56 326 56H392"
          />
        </circle>
        <circle r="4.5" className="pz a">
          <animateMotion
            dur="6s"
            repeatCount="indefinite"
            calcMode="linear"
            keyTimes="0;0.45;0.75;1"
            keyPoints="0;0;1;1"
            path="M52 125H270L280 138C305 138 305 194 326 194H392"
          />
        </circle>
      </g>

      <rect x="6" y="100" width="92" height="50" />
      <text x="18" y="122">
        Visitor
      </text>
      <text className="s" x="18" y="138">
        browser
      </text>

      <rect className="hl" x="146" y="92" width="134" height="66" />
      <text x="158" y="116">
        Cloudflare Worker
      </text>
      <text className="s" x="158" y="132">
        biely.dev · edge
      </text>
      <text className="s" x="158" y="146">
        code runs on /api/*
      </text>

      <rect x="330" y="28" width="124" height="56" />
      <text x="342" y="51">
        Static assets
      </text>
      <text className="s" x="342" y="67">
        out/ · every page
      </text>

      <rect x="330" y="166" width="124" height="56" />
      <text x="342" y="189">
        /api/contact
      </text>
      <text className="s" x="342" y="205">
        Zod + Turnstile
      </text>

      <path d="M98 125H142" markerEnd="url(#arch-sm-arrow)" />
      <path
        d="M280 112C305 112 305 56 326 56"
        markerEnd="url(#arch-sm-arrow)"
      />
      <text className="s" x="290" y="80">
        {"/*"}
      </text>
      <path
        className="a"
        d="M280 138C305 138 305 194 326 194"
        markerEnd="url(#arch-sm-arrow-accent)"
      />
      <text className="s a" x="244" y="178">
        /api/*
      </text>
    </svg>
  );
}
