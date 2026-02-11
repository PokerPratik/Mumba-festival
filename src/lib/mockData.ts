export interface Festival {
  id: string;
  name: string;
  location: string;
  deadline: string;
  categories: string[];
  fee: string;
  description: string;
  rules: string;
  image: string;
  featured?: boolean;
}

export interface Project {
  id: string;
  title: string;
  type: string;
  year: number;
  genre: string;
  logline: string;
  director: string;
  producer: string;
  runtime: string;
  thumbnail: string;
}

export interface Submission {
  id: string;
  festivalName: string;
  festivalId: string;
  projectTitle: string;
  projectId: string;
  dateSubmitted: string;
  status: "Pending" | "Under Review" | "Accepted" | "Rejected";
  fee: string;
}

export const festivals: Festival[] = [
  {
    id: "f1",
    name: "Sundance Film Festival",
    location: "Park City, Utah, USA",
    deadline: "2026-09-15",
    categories: ["Feature Film", "Documentary", "Short Film"],
    fee: "$75",
    description: "One of the most prestigious independent film festivals in the world, showcasing bold new work from storytellers around the globe.",
    rules: "Films must be completed after Jan 1 of the previous year. World or North American premieres preferred. All genres accepted.",
    image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=250&fit=crop",
    featured: true,
  },
  {
    id: "f2",
    name: "Cannes Film Festival",
    location: "Cannes, France",
    deadline: "2026-03-20",
    categories: ["Feature Film", "Short Film", "Animation"],
    fee: "$100",
    description: "The world's most famous film festival, celebrating artistic achievement in cinema since 1946.",
    rules: "Films must not have been commercially released. French subtitles required for non-French language films.",
    image: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=400&h=250&fit=crop",
    featured: true,
  },
  {
    id: "f3",
    name: "Toronto International Film Festival",
    location: "Toronto, Canada",
    deadline: "2026-06-01",
    categories: ["Feature Film", "Documentary", "Short Film"],
    fee: "$50",
    description: "TIFF is one of the largest publicly attended film festivals in the world, premiering over 300 films annually.",
    rules: "Canadian and world premieres given priority. Films should be completed within 12 months of the festival.",
    image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&h=250&fit=crop",
    featured: true,
  },
  {
    id: "f4",
    name: "Berlin International Film Festival",
    location: "Berlin, Germany",
    deadline: "2026-10-15",
    categories: ["Feature Film", "Short Film", "Documentary", "Experimental"],
    fee: "$60",
    description: "One of Europe's leading film festivals, known for its focus on art-house cinema and political themes.",
    rules: "Films must be world or international premieres. All genres welcome.",
    image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=400&h=250&fit=crop",
  },
  {
    id: "f5",
    name: "Tribeca Film Festival",
    location: "New York, USA",
    deadline: "2026-11-30",
    categories: ["Feature Film", "Short Film", "Documentary", "Animation"],
    fee: "$40",
    description: "Founded by Robert De Niro, Tribeca celebrates storytelling in all its forms across film, TV, and immersive media.",
    rules: "US or world premieres preferred. Emerging filmmakers encouraged.",
    image: "https://images.unsplash.com/photo-1524712245354-2c4e5e7121c0?w=400&h=250&fit=crop",
  },
  {
    id: "f6",
    name: "Venice Film Festival",
    location: "Venice, Italy",
    deadline: "2026-05-01",
    categories: ["Feature Film", "Short Film", "VR"],
    fee: "$80",
    description: "The oldest film festival in the world, held annually on the island of Lido in the Venice Lagoon.",
    rules: "World premieres only. All languages accepted with English or Italian subtitles.",
    image: "https://images.unsplash.com/photo-1518676590747-1e3dcf5a5ce3?w=400&h=250&fit=crop",
  },
  {
    id: "f7",
    name: "South by Southwest (SXSW)",
    location: "Austin, Texas, USA",
    deadline: "2026-08-20",
    categories: ["Feature Film", "Short Film", "Music Video", "Episodic"],
    fee: "$55",
    description: "A convergence of film, music, and interactive media, SXSW is a launchpad for creative work.",
    rules: "World or US premieres preferred. Narrative, documentary, and animated works accepted.",
    image: "https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=400&h=250&fit=crop",
  },
  {
    id: "f8",
    name: "Mumbai Film Festival (MAMI)",
    location: "Mumbai, India",
    deadline: "2026-07-15",
    categories: ["Feature Film", "Short Film", "Documentary"],
    fee: "$35",
    description: "India's premier international film festival, showcasing the best of world cinema alongside Indian independent films.",
    rules: "Films completed within 12 months of festival date. English subtitles required for non-English films.",
    image: "https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?w=400&h=250&fit=crop",
  },
];

export const projects: Project[] = [
  {
    id: "p1",
    title: "The Last Horizon",
    type: "Feature Film",
    year: 2025,
    genre: "Drama",
    logline: "A retired astronaut confronts her past when a mysterious signal arrives from deep space.",
    director: "Sarah Chen",
    producer: "Michael Torres",
    runtime: "98 min",
    thumbnail: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=300&h=200&fit=crop",
  },
  {
    id: "p2",
    title: "Echoes in the Rain",
    type: "Short Film",
    year: 2025,
    genre: "Thriller",
    logline: "A woman discovers that the voice on the other end of a wrong-number call knows her darkest secret.",
    director: "Sarah Chen",
    producer: "Lisa Park",
    runtime: "18 min",
    thumbnail: "https://images.unsplash.com/photo-1535016120720-40c646be5580?w=300&h=200&fit=crop",
  },
  {
    id: "p3",
    title: "Beneath the Surface",
    type: "Documentary",
    year: 2024,
    genre: "Environmental",
    logline: "Exploring the hidden impact of deep-sea mining on ocean ecosystems.",
    director: "Sarah Chen",
    producer: "David Kim",
    runtime: "72 min",
    thumbnail: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=200&fit=crop",
  },
];

export const submissions: Submission[] = [
  { id: "s1", festivalName: "Sundance Film Festival", festivalId: "f1", projectTitle: "The Last Horizon", projectId: "p1", dateSubmitted: "2025-08-10", status: "Under Review", fee: "$75" },
  { id: "s2", festivalName: "Cannes Film Festival", festivalId: "f2", projectTitle: "The Last Horizon", projectId: "p1", dateSubmitted: "2025-02-15", status: "Accepted", fee: "$100" },
  { id: "s3", festivalName: "Toronto International Film Festival", festivalId: "f3", projectTitle: "Echoes in the Rain", projectId: "p2", dateSubmitted: "2025-05-20", status: "Pending", fee: "$50" },
  { id: "s4", festivalName: "Berlin International Film Festival", festivalId: "f4", projectTitle: "Beneath the Surface", projectId: "p3", dateSubmitted: "2025-09-01", status: "Rejected", fee: "$60" },
  { id: "s5", festivalName: "Tribeca Film Festival", festivalId: "f5", projectTitle: "Echoes in the Rain", projectId: "p2", dateSubmitted: "2025-10-15", status: "Pending", fee: "$40" },
  { id: "s6", festivalName: "Venice Film Festival", festivalId: "f6", projectTitle: "The Last Horizon", projectId: "p1", dateSubmitted: "2025-04-10", status: "Accepted", fee: "$80" },
];

export const mockUser = {
  name: "Sarah Chen",
  email: "sarah.chen@email.com",
  bio: "Independent filmmaker and visual storyteller based in Los Angeles. Passionate about exploring human connections through cinema.",
  location: "Los Angeles, CA",
  website: "https://sarahchenfilms.com",
  avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face",
  memberSince: "2023",
};

export const testimonials = [
  { name: "James Rodriguez", role: "Documentary Filmmaker", quote: "Mumba Festival made submitting to festivals so much easier. I've gotten into 5 festivals this year!", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face" },
  { name: "Priya Sharma", role: "Short Film Director", quote: "The tracking system is incredible. I always know where my submissions stand.", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face" },
  { name: "Marcus Johnson", role: "Festival Organizer", quote: "Managing submissions has never been this streamlined. Our workflow improved dramatically.", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face" },
];
