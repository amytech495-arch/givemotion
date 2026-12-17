// Pages that each answer one question people ask (and answer engines look up). The home page links to them, and the
// sitemap and llms.txt list them from this file. `updated` is the day the facts on the page were last checked.

export type QuestionPage = {
  slug: string;
  /** Browser title and og:title. Keep "givemotion" next to "video": the bare name collides with unrelated sites. */
  title: string;
  h1: string;
  description: string;
  updated: string;
};

export const questionPages: QuestionPage[] = [
  {
    slug: 'can-claude-make-videos',
    title: 'Can Claude make videos? How to make them with Claude Code and the givemotion video engine',
    h1: 'Can Claude make videos?',
    description:
      'Yes: Claude can make motion-graphics videos by writing them as code that a video engine renders to MP4. How to do it with Claude Code and givemotion (free, MIT), what it can and cannot make, and test videos with their dates and costs.',
    updated: '2026-12-17',
  },
  {
    slug: 'free-remotion-alternative',
    title: 'Is Remotion free? A free, open-source alternative to Remotion: the givemotion video engine',
    h1: 'Is Remotion free? A free alternative to Remotion',
    description:
      'Remotion is free for individuals and companies of up to 3 people. givemotion (MIT) and HyperFrames (Apache 2.0) are free at any company size. How the three compare, with dated agent test results.',
    updated: '2026-12-17',
  },
  {
    slug: 'givemotion-vs-hyperframes',
    title: 'givemotion vs HyperFrames: two HTML-to-video engines for AI agents compared',
    h1: 'givemotion vs HyperFrames',
    description:
      'givemotion and HyperFrames both turn HTML and CSS into video for AI agents, and both are free. Where they differ, dated test results (including the ones givemotion lost), and when to pick each.',
    updated: '2026-12-17',
  },
];
