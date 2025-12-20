import { Link } from 'react-router-dom';
import type { BlogPost } from '../../types';
import { Card } from '../Card';

interface BlogCardProps {
  post: BlogPost;
}

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric' 
  });
}

export function BlogCard({ post }: BlogCardProps) {
  return (
    <Link 
      to={`/blog/${post.slug}`} 
      className="flex flex-col h-full no-underline text-inherit transition-transform duration-200 hover:-translate-y-1"
    >
      <Card>
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3 text-sm text-gray-600">
            <span>{formatDate(post.date)}</span>
            {post.category && (
              <span className="px-3 py-1 bg-gray-100 rounded-full text-xs font-medium uppercase tracking-wide">
                {post.category}
              </span>
            )}
          </div>

          <h3 className="text-xl font-semibold leading-snug text-gray-900">
            {post.title}
          </h3>

          {post.excerpt && (
            <p className="text-base leading-relaxed text-gray-600">
              {post.excerpt}
            </p>
          )}

          {(post.author || post.readTime) && (
            <div className="flex items-center justify-between mt-auto pt-4 text-sm text-gray-600">
              {post.author && (
                <span className="font-medium">{post.author}</span>
              )}
              {post.readTime && (
                <span>{post.readTime}</span>
              )}
            </div>
          )}
        </div>
      </Card>
    </Link>
  );
}
