export function ContactIcon({ kind }: { kind: "whatsapp" | "email" | "location" }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="size-5 shrink-0">
      {kind === "whatsapp" && <><path d="M20.5 11.5a8.5 8.5 0 0 1-12.7 7.4L3 20l1.2-4.6a8.5 8.5 0 1 1 16.3-3.9Z"/><path d="M9 8c-1 0-1 2 .5 4s4 3 5 2l.8-1.2-2-.9-.9.8a6 6 0 0 1-2-2l.6-.8L10.2 8Z"/></>}
      {kind === "email" && <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></>}
      {kind === "location" && <><path d="M19 10c0 5-7 10-7 10s-7-5-7-10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.2"/></>}
    </svg>
  );
}
