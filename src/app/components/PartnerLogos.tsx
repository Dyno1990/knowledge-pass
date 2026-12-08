export default function PartnerLogos({ footer = false }: { footer?: boolean }) {
  const size = footer ? "h-20 w-20" : "h-12 w-12";

  return (
    <span className="flex shrink-0 items-center gap-2">
      <img
        src="/wtsb-logo.png"
        alt="Working Together – Succeeding Better"
        className={`${size} object-contain p-1`}
      />
      <img
        src="/eu-co-funded-logo.png"
        alt="Co-funded by the European Union"
        className={`${size} rounded-md bg-white object-contain`}
      />
    </span>
  );
}
