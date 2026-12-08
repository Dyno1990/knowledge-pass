export default function PartnerLogos({ footer = false }: { footer?: boolean }) {
  const size = footer ? "h-20 w-20" : "h-12 w-12";

  return (
    <span className="flex shrink-0 items-center gap-2">
      <span className={`relative block ${size}`}>
        <img
          src="/wtsb-logo.png"
          alt="Working Together – Succeeding Better"
          className="h-full w-full object-contain p-1"
        />
        {!footer && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-1"
            style={{
              backgroundColor: "#111827",
              mask: "url(/wtsb-logo.png) center / contain no-repeat",
              // Select the two title lines and the Erasmus+ lettering in the PNG.
              clipPath: "polygon(9% 74%, 92% 74%, 92% 90%, 63% 90%, 63% 96%, 35% 96%, 35% 90%, 9% 90%)",
            }}
          />
        )}
      </span>
      <img
        src="/eu-co-funded-logo.png"
        alt="Co-funded by the European Union"
        className={`${size} rounded-md bg-white object-contain`}
      />
    </span>
  );
}
