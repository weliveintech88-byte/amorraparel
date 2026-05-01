export function AnnouncementBar() {
  const messages = [
    "Free shipping on orders over R1000",
    "✦",
    "Easy 7-day returns",
    "✦",
    "Now shipping across South Africa",
    "✦",
    "#AmorOnTheMove",
    "✦",
  ];
  return (
    <div className="bg-foreground text-background overflow-hidden text-xs uppercase tracking-[0.2em] py-2.5">
      <div className="marquee-track flex whitespace-nowrap gap-10 w-max">
        {[...messages, ...messages, ...messages, ...messages].map((m, i) => (
          <span key={i} className="px-3">{m}</span>
        ))}
      </div>
    </div>
  );
}
