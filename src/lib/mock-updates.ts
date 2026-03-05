import { PoetUpdate, UpdateComment } from "@/types";

export const MOCK_UPDATES: PoetUpdate[] = [
  {
    id: "u1",
    authorId: "lee_creator",
    content: "Working on a new collection inspired by the rugged coastlines of the PNW. Here's a sneak peek at one of the drafts...",
    image: "https://images.unsplash.com/photo-1505245669101-1d48b7d46926?q=80&w=1000&auto=format&fit=crop",
    time: "2h ago"
  },
  {
    id: "u2",
    authorId: "mtn_bard",
    content: "Just launched my new poetry workshop! If you've ever wanted to explore high-altitude reflections, join us next month.",
    link: {
      url: "https://wordstack.com/workshops/mtn-bard",
      label: "Join the Workshop"
    },
    time: "5h ago"
  },
  {
    id: "u3",
    authorId: "lee_creator",
    content: "Thank you all for the love on 'There was a moment'. It means the world to see how it's resonating.",
    time: "1d ago"
  }
];

export const MOCK_UPDATE_COMMENTS: UpdateComment[] = [
  {
    id: "c1",
    updateId: "u1",
    userId: "user1",
    userName: "Alex Rivera",
    userAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
    content: "This looks incredible. Can't wait for the full release!",
    time: "1h ago",
    isPoetReply: false
  },
  {
    id: "c2",
    updateId: "u1",
    userId: "lee_creator",
    userName: "Lee-The-Creator",
    userAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Lee-The-Creator",
    content: "Thanks Alex! Hoping to have it ready by next month.",
    time: "45m ago",
    isPoetReply: true,
    parentId: "c1"
  },
  {
    id: "c3",
    updateId: "u2",
    userId: "user2",
    userName: "Sarah J.",
    userAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    content: "Signed up! So excited for this.",
    time: "3h ago",
    isPoetReply: false
  }
];
