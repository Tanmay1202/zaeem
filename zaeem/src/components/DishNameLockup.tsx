export function DishNameLockup({
  name,
  nameMl,
  size = 'chapter',
  dark = false,
}: {
  name: string;
  nameMl?: string;
  size?: 'chapter' | 'card' | 'compact';
  dark?: boolean;
}) {
  const enClass =
    size === 'chapter'
      ? 'text-[24px] leading-[1.2] md:text-[36px] md:leading-[1.15]'
      : size === 'card'
        ? 'text-[20px] leading-[1.2] md:text-[22px]'
        : 'text-[17px] leading-[1.2]';

  const mlClass =
    size === 'chapter'
      ? 'text-[13px] leading-[1.65] md:text-[20px] md:leading-[1.6] mt-1'
      : size === 'card'
        ? 'text-[12px] leading-[1.6] mt-1'
        : 'text-[11px] leading-[1.6] mt-0.5';

  return (
    <div>
      <span
        className={`block font-display font-normal ${enClass} ${
          dark ? 'text-rice' : 'text-ink'
        }`}
      >
        {name}
      </span>
      {nameMl ? (
        <span
          lang="ml"
          className={`block font-normal ${mlClass} ${
            dark ? 'text-leaf-on-dark' : 'text-leaf'
          }`}
        >
          {nameMl}
        </span>
      ) : (
        <span
          className={`mt-1.5 inline-block rounded-sm border border-dashed px-2 py-0.5 font-sans text-[11px] font-semibold leading-snug ${
            dark
              ? 'border-chilli-on-dark text-chilli-on-dark'
              : 'border-chilli text-chilli'
          }`}
        >
          [Malayalam name · OWNER-CONFIRM]
        </span>
      )}
    </div>
  );
}
