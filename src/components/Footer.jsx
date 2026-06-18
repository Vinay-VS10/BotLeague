function Footer() {
  return (
    <footer className="border-t border-zinc-800 py-10">
      <div className="max-w-7xl mx-auto px-6">

        <div className="flex flex-col md:flex-row justify-between gap-6">

          <div>
            <h2 className="text-2xl font-bold text-yellow-400">
              BOTLEAGUE
            </h2>

            <p className="text-zinc-500 mt-2">
              India's Ultimate Robotics Arena.
            </p>
          </div>

          <div className="flex gap-8">
            <a href="/">Events</a>
            <a href="/">Programs</a>
            <a href="/">Community</a>
            <a href="/">Contact</a>
          </div>

        </div>

        <div className="mt-8 text-zinc-500 text-sm">
          © 2026 BotLeague. All rights reserved.
        </div>

      </div>
    </footer>
  );
}

export default Footer;