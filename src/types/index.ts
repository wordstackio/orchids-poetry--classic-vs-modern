export interface SocialLink {
  label: string;
  url: string;
  type: "twitter" | "instagram" | "website" | "email" | "other";
}

export interface Poet {
  id: string;
  name: string;
  handle: string;
  avatar: string;
  bio: string;
  about?: string;
  isPro: boolean;
  headerImage?: string;
  pinnedPoemId?: string;
  followersCount: number;
  followingCount: number;
  coffeeLink?: string;   // buymeacoffee or ko-fi URL
  socialLinks?: SocialLink[];
  analytics?: {
    views: number;
    likes: number;
    saves: number;
  };
}

export interface Tag {
  id: string;
  name: string;
  description: string;
  coverImage?: string;
  poemCount: number;
}

export interface Poem {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  authorId: string;
  time: string;
  likes: number;
  comments: number;
  createdAt: string; // ISO timestamp
  tags?: string[];   // Array of tag names
  isLiked?: boolean;
  isHighlighted?: boolean;
  commentsEnabled?: boolean;
  alignment?: "left" | "center";
}

export interface ClassicPoem {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  authorName: string;
  year?: string;
  location?: string;
  tags?: string[];
  alignment?: "left" | "center";
  published: boolean;
  seoTitle?: string;
  seoDescription?: string;
  createdAt: string;
  updatedAt: string;
}

export interface PoetUpdate {
  id: string;
  authorId: string;
  content: string;
  image?: string;
  link?: {
    url: string;
    label: string;
  };
  time: string;
}

export interface UpdateComment {
  id: string;
  updateId: string;
  userId: string;
  userName: string;
  userAvatar: string;
  content: string;
  time: string;
  isPoetReply: boolean;
  parentId?: string;
}

export const MOCK_POETS: Record<string, Poet> = {
  "lee_creator": {
    id: "lee_creator",
    name: "Lee-The-Creator",
    handle: "@lee_creator",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Lee-The-Creator",
    bio: "Exploring the intersections of light and shadow through minimalist verse.",
    about: "I've been writing poetry since I was 16, drawn to the quiet power of minimalism. My work lives in the space between what is said and what is left unsaid — exploring grief, wonder, and the ordinary moments that change everything.\n\nBased in the Pacific Northwest, I find most of my inspiration in early mornings and long drives.",
    isPro: true,
    headerImage: "https://images.unsplash.com/photo-1516410529446-2c777cb7366d?q=80&w=2000&auto=format&fit=crop",
    pinnedPoemId: "1",
    followersCount: 1240,
    followingCount: 320,
    coffeeLink: "https://buymeacoffee.com/lee_creator",
    socialLinks: [
      { label: "Twitter", url: "https://twitter.com/lee_creator", type: "twitter" },
      { label: "Instagram", url: "https://instagram.com/lee_creator", type: "instagram" },
      { label: "Personal Site", url: "https://leecreates.com", type: "website" },
      { label: "Email", url: "mailto:lee@leecreates.com", type: "email" }
    ],
    analytics: {
      views: 12500,
      likes: 3400,
      saves: 850
    }
  },
  "liz_poet": {
    id: "liz_poet",
    name: "Liz 🌿",
    handle: "@liz_poet",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Liz",
    bio: "Writer of soft things and quiet moments.",
    about: "I write about tenderness, nature, and the quiet ache of being alive. Poetry found me during a difficult season, and it stayed.",
    isPro: false,
    followersCount: 450,
    followingCount: 180,
    socialLinks: [
      { label: "Instagram", url: "https://instagram.com/liz_poet", type: "instagram" }
    ]
  },
  "mtn_bard": {
    id: "mtn_bard",
    name: "MountainBard",
    handle: "@mtn_bard",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=MountainBard",
    bio: "High altitude reflections.",
    about: "Former trail runner, current word wanderer. I write from the mountains — literally. Most poems come to me mid-hike, scribbled on my phone before the thought dissolves into the altitude.",
    isPro: true,
    headerImage: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2000&auto=format&fit=crop",
    followersCount: 890,
    followingCount: 120,
    coffeeLink: "https://ko-fi.com/mtnbard",
    socialLinks: [
      { label: "Instagram", url: "https://instagram.com/mtn_bard", type: "instagram" },
      { label: "Website", url: "https://mountainbard.com", type: "website" }
    ],
    analytics: {
      views: 8500,
      likes: 2100,
      saves: 420
    }
  }
};

export const MOCK_POEMS: Poem[] = [
  {
    id: "1",
    title: "There was a moment",
    excerpt: "Where I thought all was gone\nAll hope was lost ...",
    content: "<p>Where I thought all was gone</p><p>All hope was lost ...</p><p></p><p>But the light found a way</p><p>To dance through the gray.</p><p>A flicker, then a flame,</p><p>Calling out my name.</p><p></p><p>Now I stand on the edge</p><p>Of a memory I can't keep,</p><p>Looking down into the blue</p><p>Where the silence is deep.</p>",
    authorId: "lee_creator",
    time: "9m ago",
    likes: 42,
    comments: 12,
    createdAt: new Date(Date.now() - 9 * 60000).toISOString(),
    tags: ["Nature", "Minimalism"],
    isLiked: false,
    isHighlighted: true,
    commentsEnabled: true
  },
  {
    id: "2",
    title: "Where silence softens",
    excerpt: "I learned to speak in pauses,\nin the small breath before a word decides to stay.",
    content: "<p>I learned to speak in pauses,</p><p>in the small breath before a word decides to stay.</p><p>my heart kept its furniture neatly arranged,</p><p>afraid that love might trip and leave.</p><p></p><p>But silence has its own language,</p><p>A soft, steady hum of truth.</p><p>It doesn't demand, it simply is,</p><p>The quiet bloom of our youth.</p>",
    authorId: "liz_poet",
    time: "2h ago",
    likes: 89,
    comments: 24,
    createdAt: new Date(Date.now() - 2 * 3600000).toISOString(),
    tags: ["Love", "Silence"],
    isLiked: true,
    commentsEnabled: true
  },
  {
    id: "3",
    title: "The Golden Hour",
    excerpt: "The sun spills like honey\nOver the jagged teeth of the mountains.",
    content: "<p>The sun spills like honey</p><p>Over the jagged teeth of the mountains.</p><p>A slow, warm bleed of light</p><p>Before the blue surrender of night.</p><p></p><p>And we were golden too,</p><p>For a heartbeat or two.</p><p>Caught in the amber of time,</p><p>A perfect, fleeting rhyme.</p>",
    authorId: "mtn_bard",
    time: "1y ago",
    likes: 1250,
    comments: 450,
    createdAt: new Date(Date.now() - 365 * 86400000).toISOString(),
    tags: ["Nature", "Golden Hour"],
    isLiked: false,
isHighlighted: true,
commentsEnabled: true
}
];

MOCK_POEMS.push(
{
id: "4",
title: "Center of Gravity",
excerpt: "The stars don't just hang there,\nthey pull at the fabric of the night.",
content: "<p>The stars don't just hang there,</p><p>they pull at the fabric of the night.</p><p></p><p>Everything heavy finds its way</p><p>To the core of the quiet day.</p><p></p><p>We are just anchors</p><p>Waiting for the tide to turn.</p>",
authorId: "lee_creator",
time: "5h ago",
likes: 128,
comments: 15,
createdAt: new Date(Date.now() - 5 * 3600000).toISOString(),
tags: ["Minimalism", "Space"],
isLiked: false,
alignment: "center"
},
{
id: "5",
title: "Midnight Echoes",
excerpt: "The city hums a low vibration,\nA frequency only the lonely can hear.",
content: "<p>The city hums a low vibration,</p><p>A frequency only the lonely can hear.</p><p>Steel and glass reflecting</p><p>The colors of a thousand vanished years.</p><p></p><p>Don't look for me in the neon,</p><p>Look for me in the gaps between.</p>",
authorId: "liz_poet",
time: "1d ago",
likes: 215,
comments: 32,
createdAt: new Date(Date.now() - 86400000).toISOString(),
tags: ["Urban", "Solitude"],
isLiked: false,
alignment: "left"
},
{
id: "6",
title: "The Symmetry of Silence",
excerpt: "Two wings beating in unison,\ncreating a breath that no one can catch.",
content: "<p>Two wings beating in unison,</p><p>creating a breath that no one can catch.</p><p></p><p>If the world stopped spinning,</p><p>would we notice the stillness first,</p><p>or the lack of our own motion?</p><p></p><p>Balance is not staying still.</p><p>It is moving with the wind.</p>",
authorId: "mtn_bard",
time: "2d ago",
likes: 342,
comments: 54,
createdAt: new Date(Date.now() - 2 * 86400000).toISOString(),
tags: ["Nature", "Philosophy"],
isLiked: false,
alignment: "center"
}
);

