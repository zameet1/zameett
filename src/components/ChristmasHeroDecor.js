const GLINTS = ["one", "two", "three", "four", "five", "six"];

export default function ChristmasHeroDecor() {
  return (
    <div className="christmas-hero-decor" aria-hidden="true">
      <svg className="christmas-hero-sprig" viewBox="0 0 260 238" focusable="false">
        <path className="christmas-sprig-stem" d="M248 10C212 43 181 65 148 95c-38 34-71 73-136 132" />
        <g className="christmas-sprig-needles">
          <path d="M215 40l-3-31M215 40l31-7M196 56l-17-31M196 56l35 5" />
          <path d="M176 73l-25-29M176 73l37 13M155 93l-29-24M155 93l34 20" />
          <path d="M134 114l-34-17M134 114l29 27M112 136l-37-10M112 136l25 31" />
          <path d="M88 160l-38-2M88 160l18 35M63 185l-35 7M63 185l9 37" />
        </g>
        <path className="christmas-sprig-thread" d="M198 56c3 20 3 36-2 51" />
        <circle className="christmas-bauble christmas-bauble-gold" cx="196" cy="118" r="11" />
        <circle className="christmas-bauble christmas-bauble-berry" cx="151" cy="96" r="5" />
        <circle className="christmas-bauble christmas-bauble-berry" cx="139" cy="106" r="4" />
        <path className="christmas-sprig-star" d="M226 72l3.2 8.8L238 84l-8.8 3.2L226 96l-3.2-8.8L214 84l8.8-3.2z" />
      </svg>
      {GLINTS.map((glint) => <span className={`christmas-glint christmas-glint-${glint}`} key={glint} />)}
    </div>
  );
}
