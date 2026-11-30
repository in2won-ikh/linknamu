export type LinkItem = {
  id: string;
  title: string;
  url: string;
  emoji?: string;
};

export type Profile = {
  name: string;
  bio: string;
  imageUrl: string;
  links: LinkItem[];
};

// TODO: 보여주기용 더미 값입니다. 실제 정보와 링크로 바꿔 주세요.
export const profile: Profile = {
  name: "김개발",
  bio: "풀스택 기발자 | 요즘에는 AI 개발에 관심이 많아요",
  imageUrl: "https://placehold.co/144x144/orange/white",
  links: [
    { id: "github", title: "깃허브", url: "https://github.com/in2won-ikh", emoji: "💻" },
    { id: "orcid", title: "ORCID", url: "https://orcid.org/0000-0002-3238-9466", emoji: "🎓" },
    { id: "email", title: "이메일", url: "mailto:linknamu2026@example.com", emoji: "✉️" },
  ],
};
