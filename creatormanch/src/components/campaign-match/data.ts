export type MatchedCreator = {
  id: string;
  name: string;
  handle: string;
  avatar: string;
  priceInr: number;
  shortlisted: boolean;
  selected: boolean;
  tags: string[];
  reels: { label: string; views: string; thumb: string }[];
  followers: string;
  er: string;
  niches: string;
  femalePct: number;
  ageBuckets: { label: string; pct: number }[];
  pastBrands: string[];
};

export const matchedCreators: MatchedCreator[] = [
  {
    id: "anjali",
    name: "Anjali Sharma",
    handle: "@anjali_style",
    avatar: "/avatar-ananya.jpg",
    priceInr: 4500,
    shortlisted: true,
    selected: true,
    tags: ["82% Women Audience", "95% Real Followers", "8 Past Collabs"],
    reels: [
      { label: "Reel 1", views: "12K", thumb: "/reel-draft.jpg" },
      { label: "Reel 2", views: "18K", thumb: "/draft-lehenga.jpg" },
    ],
    followers: "124K",
    er: "4.8%",
    niches: "Fashion • Lifestyle • Bengaluru",
    femalePct: 82,
    ageBuckets: [
      { label: "13-17", pct: 12 },
      { label: "18-24", pct: 45 },
      { label: "25-34", pct: 28 },
      { label: "35+", pct: 15 },
    ],
    pastBrands: ["FASHION", "JE", "SOULED", "MIN"],
  },
  {
    id: "meera",
    name: "Meera Kapoor",
    handle: "@meerak.style",
    avatar: "/avatar-ananya.jpg",
    priceInr: 5000,
    shortlisted: true,
    selected: true,
    tags: ["79% Women Audience", "92% Real Followers", "5 Past Collabs"],
    reels: [
      { label: "Reel 1", views: "9K", thumb: "/draft-lehenga.jpg" },
      { label: "Reel 2", views: "14K", thumb: "/reel-draft.jpg" },
    ],
    followers: "98K",
    er: "5.1%",
    niches: "Fashion • Beauty • Mumbai",
    femalePct: 79,
    ageBuckets: [
      { label: "13-17", pct: 10 },
      { label: "18-24", pct: 40 },
      { label: "25-34", pct: 32 },
      { label: "35+", pct: 18 },
    ],
    pastBrands: ["NYKAA", "H&M", "ZARA"],
  },
  {
    id: "riya",
    name: "Riya Menon",
    handle: "@riyamenon",
    avatar: "/avatar-ananya.jpg",
    priceInr: 3800,
    shortlisted: true,
    selected: false,
    tags: ["74% Women Audience", "90% Real Followers", "3 Past Collabs"],
    reels: [
      { label: "Reel 1", views: "7K", thumb: "/reel-draft.jpg" },
      { label: "Reel 2", views: "11K", thumb: "/draft-lehenga.jpg" },
    ],
    followers: "64K",
    er: "6.2%",
    niches: "Lifestyle • Food • Bengaluru",
    femalePct: 74,
    ageBuckets: [
      { label: "13-17", pct: 8 },
      { label: "18-24", pct: 38 },
      { label: "25-34", pct: 35 },
      { label: "35+", pct: 19 },
    ],
    pastBrands: ["SWIGGY", "BOAT"],
  },
];
