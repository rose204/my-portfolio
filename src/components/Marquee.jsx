const marqueeItems = [
  'PYTHON', 'ARDUINO', 'CYBERSECURITY', 'BLOCKCHAIN', 'SQL', 'LINUX', 'WEB DEV', 'APP DEV'
];

export default function Marquee() {
  const items = [...marqueeItems, ...marqueeItems];

  return (
    <section className="marquee">
      <div className="marquee-track">
        {items.map((item, i) => (
          <span className="marquee-item" key={i}>
            <span className="marquee-text">{item}</span>
            <span className="marquee-dot">✦</span>
          </span>
        ))}
      </div>
    </section>
  );
}
