function Dodecahedron({ positionStyle, scale = 1, lineColor = 'rgba(255, 255, 255, 0.75)' }) {
  return (
    <div
      className="mil-animation"
      style={{
        display: 'inline-block',
        transform: `scale(${scale})`,
        transformOrigin: 'center center',
        ...positionStyle,
      }}
      aria-hidden="true"
    >
      <div className="mil-dodecahedron">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="mil-pentagon">
            {Array.from({ length: 5 }).map((__, j) => (
              <div key={j} style={{ borderTopColor: lineColor }} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function HeroDodecahedrons({ dark = false }) {
  const lineColor = dark ? 'rgba(19, 19, 19, 0.5)' : 'rgba(255, 255, 255, 0.72)';
  return (
    <div className="mil-animation-frame pointer-events-none" aria-hidden="true">
      <Dodecahedron
        scale={1.4}
        lineColor={lineColor}
        positionStyle={{ top: '2%', right: '4%', opacity: dark ? 0.35 : 0.24 }}
      />
      <Dodecahedron
        scale={1.25}
        lineColor={lineColor}
        positionStyle={{ bottom: '-38px', left: '6%', opacity: dark ? 0.28 : 0.18 }}
      />
    </div>
  );
}
