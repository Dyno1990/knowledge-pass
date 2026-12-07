export default function PartnerLogos({ footer = false }: { footer?: boolean }) {
  const size = footer ? "h-20 w-20" : "h-12 w-12";

  return (
    <span className="flex shrink-0 items-center gap-2">
      <span className={`relative block ${size}`}>
        <img
          src="/wtsb-logo.png"
          alt="Working Together – Succeeding Better"
          className={`h-full w-full object-contain p-1 ${footer ? "rounded-md bg-gray-900" : ""}`}
        />
        {!footer && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              filter: "drop-shadow(0.55px 0 #111827) drop-shadow(-0.55px 0 #111827) drop-shadow(0 0.55px #111827) drop-shadow(0 -0.55px #111827)",
            }}
          >
            <img
              src="/wtsb-logo.png"
              alt=""
              className="h-full w-full object-contain p-1"
              style={{ clipPath: "inset(70% 0 0)" }}
            />
          </span>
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
