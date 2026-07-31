import { Link } from 'react-router-dom';

const upcomingEvents = [
  {
    id: 1,
    title: 'HackINNOVERSE 2026',
    description:
      'Join us for a weekend of innovation, coding, and creativity. Build amazing projects with fellow developers, designers, and dreamers.',
    date: '2026-08-15',
    time: '09:00 AM - 06:00 PM',
    location: 'Main Auditorium, INNOVERSE Campus',
    category: 'Hackathon',
    spotsLeft: 24,
  },
  {
    id: 2,
    title: 'AI & You: Future Unleashed',
    description:
      'Explore the latest in artificial intelligence with industry experts. Hands-on workshops, demos, and talks for beginners and pros alike.',
    date: '2026-08-22',
    time: '02:00 PM - 05:00 PM',
    location: 'Tech Lab, Building C',
    category: 'Workshop',
    spotsLeft: 48,
  },
  {
    id: 3,
    title: 'Startup Pitch Night',
    description:
      'Pitch your startup idea to a panel of investors and receive real feedback. Open mic for all innovators.',
    date: '2026-09-05',
    time: '06:00 PM - 09:00 PM',
    location: 'Innovation Hub, Level 3',
    category: 'Networking',
    spotsLeft: 30,
  },
];

export default function EventsPage() {
  return (
    <main className="pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h1 className="text-4xl font-bold tracking-[0.3em] sm:text-5xl">
            UPCOMING EVENTS
          </h1>
          <p className="mt-4 text-lg text-gray-400">
            Events at the intersection of technology, creativity, and innovation.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2 xl:grid-cols-3">
          {upcomingEvents.map((event) => (
            <div
              key={event.id}
              className="group relative flex flex-col rounded-xl border border-[#D902EE]/20 bg-[#D902EE]/5 p-6 transition-all hover:border-[#D902EE]/50 hover:bg-[#D902EE]/10"
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="text-xs font-medium uppercase tracking-[0.3em] text-[#00F0FF]">
                  {event.category}
                </span>
                <span className="text-xs font-medium text-[#D902EE]">
                  {event.spotsLeft} spots left
                </span>
              </div>

              <h2 className="text-xl font-bold text-white">{event.title}</h2>
              <p className="mt-3 line-clamp-3 text-sm text-gray-300">
                {event.description}
              </p>

              <div className="mt-6 mb-8 space-y-1 text-sm text-gray-400">
                <p><span className="text-gray-500">Date:</span> {event.date}</p>
                <p><span className="text-gray-500">Time:</span> {event.time}</p>
                <p><span className="text-gray-500">Location:</span> {event.location}</p>
              </div>

              <Link
                to="/register"
                className="mt-auto rounded-lg bg-[#D902EE] px-4 py-2.5 text-center text-sm font-medium text-black transition-colors hover:bg-[#D902EE]/90"
              >
                Register Now
              </Link>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
