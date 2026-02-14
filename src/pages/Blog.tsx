import { Calendar, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const blogPosts = [
  {
    title: "Top 10 Film Festivals You Should Submit To",
    date: "March 10, 2026",
    excerpt:
      "Discover the most prestigious and filmmaker-friendly festivals around the world.",
  },
  {
    title: "How to Prepare a Winning Film Submission",
    date: "March 5, 2026",
    excerpt:
      "Learn how to craft a submission that stands out to festival judges.",
  },
  {
    title: "Why Film Festivals Matter for Indie Creators",
    date: "February 28, 2026",
    excerpt:
      "Film festivals open doors to networking, funding, and global recognition.",
  },
  {
    title: "Behind the Scenes of Mumba Festival 2026",
    date: "February 20, 2026",
    excerpt:
      "A closer look at what goes into organizing an international film festival.",
  },
];

const Blog = () => {
  return (
    <div className="min-h-screen bg-background py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold font-display mb-4">
            Mumba Festival Blog
          </h1>
          <p className="text-muted-foreground text-lg">
            Insights, tips, and stories from the world of cinema.
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {blogPosts.map((post, index) => (
            <div
              key={index}
              className="border rounded-3xl p-8 bg-card shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              {/* Date */}
              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                <Calendar className="h-4 w-4" />
                {post.date}
              </div>

              {/* Title */}
              <h2 className="text-xl font-semibold mb-4">{post.title}</h2>

              {/* Excerpt */}
              <p className="text-sm text-muted-foreground mb-6">
                {post.excerpt}
              </p>

              {/* Read More */}
              <Button variant="outline" className="flex items-center gap-2">
                Read More
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;
