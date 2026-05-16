import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export default function Landing() {
  const { user } = useAuth();

  return (
    <div className="min-h-[calc(100vh-57px)] flex flex-col">
      {/* Hero */}
      <section className="flex-1 flex flex-col items-center justify-center text-center px-4 py-20">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-sm px-4 py-1.5 rounded-full mb-8">
            <span className="w-2 h-2 bg-indigo-400 rounded-full animate-pulse" />
            The modern social network
          </div>

          <h1 className="text-5xl sm:text-6xl font-extrabold text-white mb-6 leading-tight tracking-tight">
            Connect through
            <span className="text-indigo-400"> Nexus Net</span>
          </h1>

          <p className="text-slate-400 text-xl mb-10 max-w-xl mx-auto leading-relaxed">
            Share your thoughts, follow conversations, and build meaningful connections in a
            distraction-free environment.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            {user ? (
              <Link
                to="/dashboard"
                className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-8 py-3 rounded-xl transition-colors text-lg"
              >
                Go to Feed →
              </Link>
            ) : (
              <>
                <Link
                  to="/register"
                  className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-8 py-3 rounded-xl transition-colors text-lg"
                >
                  Get Started Free
                </Link>
                <Link
                  to="/login"
                  className="bg-slate-700 hover:bg-slate-600 text-slate-200 font-semibold px-8 py-3 rounded-xl transition-colors text-lg"
                >
                  Sign In
                </Link>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Feature grid */}
      <section className="max-w-5xl mx-auto px-4 pb-20 w-full">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {[
            {
              icon: '⚡',
              title: 'Real-time Feed',
              desc: 'Get the latest posts from everyone in one clean, chronological stream.',
            },
            {
              icon: '🔒',
              title: 'Secure & Private',
              desc: 'JWT authentication keeps your account safe. Your data stays yours.',
            },
            {
              icon: '✨',
              title: 'Minimal Design',
              desc: 'No ads, no noise. Just the content and connections that matter.',
            },
          ].map((f) => (
            <div
              key={f.title}
              className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 hover:border-indigo-500/50 transition-colors"
            >
              <div className="text-3xl mb-3">{f.icon}</div>
              <h3 className="text-slate-100 font-semibold mb-2">{f.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
