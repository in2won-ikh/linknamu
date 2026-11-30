type Props = {
  title: string;
  url: string;
  emoji?: string;
};

export default function LinkCard({ title, url, emoji }: Props) {
  // mailto: 같은 링크는 새 탭으로 열면 빈 탭이 남으므로 웹 주소만 새 탭으로 엽니다.
  const isWebLink = /^https?:\/\//.test(url);

  return (
    <a
      href={url}
      {...(isWebLink && { target: "_blank", rel: "noopener noreferrer" })}
      className="flex w-full items-center justify-center gap-2 rounded-xl border border-gray-300 bg-white px-5 py-4 text-center font-medium shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-gray-700 dark:bg-gray-900"
    >
      {emoji && <span aria-hidden>{emoji}</span>}
      <span>{title}</span>
    </a>
  );
}
