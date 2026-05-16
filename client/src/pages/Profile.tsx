import { useState, useEffect } from 'react';
import { usersApi, Post } from '../services/api';
import { useAuth } from '../hooks/useAuth';
import PostCard from '../components/PostCard';

interface ProfileData {
  id: string;
  username: string;
  email: string;
  bio: string | null;
  createdAt: string;
  posts: Post[];
}

export default function Profile() {
  const { user } = useAuth();
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user) return;
    usersApi
      .getById(user.id)
      .then((data) => setProfile(data as ProfileData))
      .catch(() => setError('Failed to load profile.'))
      .finally(() => setLoading(false));
  }, [user]);

  if (loading) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 animate-pulse mb-6">
          <div className="flex gap-4 items-center">
            <div className="w-16 h-16 bg-slate-700 rounded-full" />
            <div className="space-y-2 flex-1">
              <div className="h-4 bg-slate-700 rounded w-1/3" />
              <div className="h-3 bg-slate-700 rounded w-1/2" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3 rounded-lg">
          {error || 'Profile not found.'}
        </div>
      </div>
    );
  }

  const joined = new Date(profile.createdAt).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      {/* Profile card */}
      <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 mb-6">
        <div className="flex items-center gap-5">
          <div className="w-16 h-16 rounded-full bg-indigo-600 flex items-center justify-center text-white text-2xl font-bold flex-shrink-0">
            {profile.username[0].toUpperCase()}
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">@{profile.username}</h1>
            <p className="text-slate-400 text-sm">{profile.email}</p>
            {profile.bio && <p className="text-slate-300 text-sm mt-1">{profile.bio}</p>}
            <div className="flex items-center gap-4 mt-2">
              <span className="text-slate-500 text-xs">Joined {joined}</span>
              <span className="text-slate-500 text-xs">
                {profile.posts.length} {profile.posts.length === 1 ? 'post' : 'posts'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Posts */}
      <h2 className="text-lg font-semibold text-slate-200 mb-4">Your Posts</h2>

      {profile.posts.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-4xl mb-3">✍️</p>
          <p className="text-slate-400">You haven't posted anything yet.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {profile.posts.map((post) => (
            <PostCard
              key={post.id}
              post={{ ...post, author: { id: profile.id, username: profile.username, bio: profile.bio } }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
