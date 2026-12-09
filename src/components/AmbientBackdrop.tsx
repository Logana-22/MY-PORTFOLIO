export function AmbientBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#121318]">
      {/* Subtle, warm architectural ambient lighting — zero neon */}
      <div
        className="absolute -left-[15%] -top-[18%] h-[620px] w-[620px] rounded-full blur-[130px]"
        style={{
          background:
            'radial-gradient(circle, rgba(107,132,153,0.12) 0%, rgba(25,28,36,0.06) 58%, transparent 78%)',
        }}
      />
      <div
        className="absolute -right-[12%] top-[24%] h-[580px] w-[580px] rounded-full blur-[140px]"
        style={{
          background:
            'radial-gradient(circle, rgba(194,166,117,0.08) 0%, rgba(31,34,44,0.04) 55%, transparent 78%)',
        }}
      />
      <div
        className="absolute bottom-[-22%] left-[32%] h-[520px] w-[520px] rounded-full blur-[130px]"
        style={{
          background:
            'radial-gradient(circle, rgba(141,128,155,0.08) 0%, rgba(25,28,36,0.04) 55%, transparent 78%)',
        }}
      />
      <div className="subtle-grid absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_78%_75%_at_50%_42%,#000_35%,transparent_100%)]" />
    </div>
  );
}
