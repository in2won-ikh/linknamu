type Props = {
  title: string;
  url: string;
  emoji?: string;
  clickCount: number;
  onClick?: () => void;
};

export default function LinkCard({ title, url, emoji, clickCount, onClick }: Props) {
  // mailto: 같은 링크는 새 탭으로 열면 빈 탭이 남으므로 웹 주소만 새 탭으로 엽니다.
  const isWebLink = /^https?:\/\//.test(url);

  return (
    <a
      href={url}
      onClick={onClick}
      {...(isWebLink && { target: "_blank", rel: "noopener noreferrer" })}
      className="relative flex w-full items-center justify-center gap-2 rounded-xl border border-gray-300 bg-white px-14 py-4 text-center font-medium shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-gray-700 dark:bg-gray-900"
    >
      {emoji && <span aria-hidden>{emoji}</span>}
      <span>{title}</span>
      <span
        className="absolute right-4 text-xs font-normal tabular-nums text-gray-500 dark:text-gray-400"
        aria-label={`클릭 ${clickCount}회`}
      >
        {clickCount}회
      </span>
    </a>
  );
}
