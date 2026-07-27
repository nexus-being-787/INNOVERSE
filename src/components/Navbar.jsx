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
        </section>

        {/* AnnouncementsFeed and WinnersGrid continue below as already built */}
        </div>
    );
}
