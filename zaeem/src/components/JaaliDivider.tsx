export function JaaliDivider({ dark = false }: { dark?: boolean }) {
  return (
    <div
      className={`jaali-band ${dark ? 'jaali-band--dark' : ''}`}
      role="separator"
      aria-hidden="true"
    />
  );
}
