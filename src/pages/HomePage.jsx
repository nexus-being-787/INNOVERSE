import { Link } from 'react-router-dom';
import Logo from '../components/Logo';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <section className="flex flex-col items-center gap-6 px-4 pb-16 pt-24 text-center sm:pt-32">
        <Logo variant="animated" />
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-[0.3em] sm:text-5xl">INNOVERSE</h1>
          <p className="text-sm tracking-[0.4em] text-[#D902EE] sm:text-base">
            DREAM. DESIGN. DEVELOP.
          </p>
        </div>
        <p className="max-w-2xl text-lg text-gray-300">
          INNOVERSE is where innovators, creators, and dreamers come together to build
          tomorrow's technology. Join our community of builders, hackers, and thinkers.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 pt-4">
          <Link
            to="/events"
            className="rounded-lg bg-[#D902EE] px-8 py-3 text-center font-bold text-black transition-colors hover:bg-[#D902EE]/90"
          >
            View Upcoming Events
          </Link>
          <Link
            to="/register"
            className="rounded-lg border border-[#D902EE] px-8 py-3 text-center font-bold text-[#D902EE] transition-colors hover:bg-[#D902EE]/10"
          >
            Register Now
          </Link>
        </div>
      </section>
    </div>
  );
}
