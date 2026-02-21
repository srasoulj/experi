export interface Post {
  id: string;
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  content: string;
  readTime: string;
}

export const posts: Post[] = [
  {
    id: "1",
    slug: "on-simplicity-and-design",
    title: "On Simplicity and Design",
    date: "2026-02-15",
    excerpt:
      "Less is more. An exploration of minimalism in modern design and why constraints often lead to better creative outcomes.",
    content: `Less is more. This phrase, attributed to architect Ludwig Mies van der Rohe, has become a cornerstone of minimalist design philosophy.

In a world saturated with information and visual noise, simplicity stands out. It's not about removing everything—it's about removing anything that doesn't serve a purpose. Every element should earn its place.

When we embrace constraints, we're forced to think more carefully about our choices. We can't hide behind decoration or complexity. The work must speak for itself.

This is as true in writing as it is in visual design. Short sentences. Clear thoughts. No fluff.`,
    readTime: "3 min read",
  },
  {
    id: "2",
    slug: "the-art-of-doing-nothing",
    title: "The Art of Doing Nothing",
    date: "2026-02-10",
    excerpt:
      "In our productivity-obsessed culture, we've forgotten the value of rest, contemplation, and empty space.",
    content: `We live in an age that glorifies busyness. If you're not hustling, grinding, or maximizing every minute, you're falling behind. Or so we're told.

But what if doing nothing is actually doing something?

Rest isn't laziness. Contemplation isn't wasted time. Empty space on a page isn't a mistake—it's intentional. It gives the eye somewhere to rest, the mind room to breathe.

The same applies to our lives. We need margins. White space. Time where nothing is scheduled and nothing is expected.

These moments of apparent nothingness are often when our best ideas emerge.`,
    readTime: "4 min read",
  },
  {
    id: "3",
    slug: "building-in-public",
    title: "Building in Public",
    date: "2026-02-05",
    excerpt:
      "Thoughts on transparency, vulnerability, and why sharing your process matters more than polished perfection.",
    content: `There's something powerful about working in public. Not the performative kind where everything is curated and filtered, but the raw, messy kind where you share what you're learning as you learn it.

It's vulnerable. You might get things wrong. People might judge you. But that vulnerability creates connection.

When you only share finished work, you rob others of the process. The process is where the real learning happens—the dead ends, the pivots, the moments of doubt.

Building in public isn't about seeking validation or growing an audience. It's about creating a record of your thinking and inviting others to learn alongside you.`,
    readTime: "3 min read",
  },
  {
    id: "4",
    slug: "digital-minimalism",
    title: "Digital Minimalism",
    date: "2026-01-28",
    excerpt:
      "Reflections on reclaiming attention in an age designed to capture it, and the quiet power of intentional technology use.",
    content: `Our devices want our attention. Apps are designed to be addictive, notifications engineered to be irresistible, and feeds calibrated to keep us scrolling.

Digital minimalism isn't about rejecting technology—it's about using it with intention. It's asking: Does this tool serve me, or am I serving it?

I've started treating my phone like a tool, not a companion. It doesn't come to dinner. It doesn't sleep next to my bed. It doesn't get to interrupt my thoughts whenever it pleases.

The result? More focus, deeper work, and space for boredom—which, it turns out, is where creativity lives.`,
    readTime: "4 min read",
  },
  {
    id: "5",
    slug: "writing-as-thinking",
    title: "Writing as Thinking",
    date: "2026-01-20",
    excerpt:
      "You don't write because you have clear thoughts. You write to make your thoughts clear.",
    content: `I used to think you needed to know what you wanted to say before you started writing. That writing was just transcription—taking fully formed thoughts from your head and putting them on paper.

That's backwards.

Writing is thinking. You discover what you think by writing. The act of putting words in order forces you to organize your thoughts, spot contradictions, and fill gaps you didn't know existed.

This is why writing is such a powerful tool for learning. It's not enough to consume information—you have to process it, wrestle with it, make it your own.

So write. Not because you have something to say, but to discover what you think.`,
    readTime: "3 min read",
  },
  {
    id: "6",
    slug: "the-long-game",
    title: "The Long Game",
    date: "2026-01-12",
    excerpt:
      "On patience, compound growth, and why the most meaningful work rarely happens quickly.",
    content: `We want results now. Instant feedback, rapid growth, overnight success. But meaningful work doesn't work that way.

Trees don't shoot up overnight. They grow slowly, root systems deepening, branches extending, year after year. The strongest trees are often the slowest growing.

The same is true for skills, relationships, and creative work. Mastery takes time. Trust is built slowly. Good ideas need space to develop.

This isn't sexy advice. It won't go viral. But it's true.

Play the long game. Do the work. Trust the process. The results will come—just not on your timeline.`,
    readTime: "3 min read",
  },
];

// Get latest N posts
export const getLatestPosts = (count: number = 3): Post[] => {
  return posts.slice(0, count);
};

// Get post by slug (for URL routing; slug can be set in admin panel)
export const getPostBySlug = (slug: string): Post | undefined => {
  return posts.find((post) => post.slug === slug);
};
