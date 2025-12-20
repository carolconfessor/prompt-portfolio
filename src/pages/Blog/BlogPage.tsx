import type { BlogPost } from '../../types';
import { Container } from '../../containers/BaseContainer';
import { Typography } from '../../components/Typography';
import { BlogCard } from '../../components/BlogCard';

const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'Why Framer Feels Like Magic',
    excerpt: 'Discover the powerful features that make Framer stand out as a modern web design tool.',
    date: '2024-06-12',
    slug: 'why-framer-feels-like-magic',
    author: 'Design Team',
    category: 'Design',
    readTime: '5 min read',
  },
  {
    id: '2',
    title: 'Building in Public with Framer',
    excerpt: 'Learn how to share your creative process and build an audience while designing.',
    date: '2024-06-07',
    slug: 'building-in-public-with-framer',
    author: 'Community',
    category: 'Tutorial',
    readTime: '7 min read',
  },
  {
    id: '3',
    title: 'From Idea to Prototype—Fast',
    excerpt: 'Speed up your workflow with these tips for rapid prototyping in Framer.',
    date: '2024-05-28',
    slug: 'from-idea-to-prototype-fast',
    author: 'Product Team',
    category: 'Tips',
    readTime: '4 min read',
  },
];

export function BlogPage() {
  return (
    <div className="pt-32 pb-20">
      <Container>
        <div className="text-center mb-16 space-y-4">
          <Typography variant="h1">
            Framer Focus
          </Typography>
          <div className="max-w-2xl mx-auto">
            <Typography variant="bodyLarge" color="muted">
              Short guides & stories
            </Typography>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      </Container>
    </div>
  );
}
