import { Post } from '../services/api';
import { useAuth } from '../hooks/useAuth';

interface PostCardProps {
  post: Post;
  onDelete?: (id: string) => void;
}

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

export default function PostCard({ post, onDelete }: PostCardProps) {
  const { user } = useAuth();
  const isOwner = user?.id === post.author.id;

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-xl p-5 hover:border-slate-600 transition-colors">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
            {post.author.username[0].toUpperCase()}
          </div>
          <div>
            <p className="font-semibold text-slate-100 text-sm">@{post.author.username}</p>
            <p className="text-slate-500 text-xs">{timeAgo(post.createdAt)}</p>
          </div>
        </div>
        {isOwner && onDelete && (
          <button
            onClick={() => onDelete(post.id)}
            className="text-slate-500 hover:text-red-400 transition-colors text-xs ml-auto flex-shrink-0"
            title="Delete post"
          >
            ✕
          </button>
        )}
      </div>
      <p className="mt-3 text-slate-200 leading-relaxed">{post.content}</p>
    </div>
  );
}
