import {
  FaPlay,
  FaCalendarAlt,
  FaTrophy,
} from "react-icons/fa";

function Events() {
  return (
    <section className="py-24 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-5xl font-bold uppercase mb-12">
          Competitions & Events
        </h2>

        <div className="grid lg:grid-cols-3 gap-6">

          {/* Live Now */}
          <div
            className="
              bg-[#111]
              border border-zinc-800
              rounded-xl
              p-6
              hover:border-red-500
              hover:-translate-y-1
              transition-all duration-300
            "
          >
            <div className="flex justify-between items-center mb-5">
              <div className="flex items-center gap-3">
                <FaPlay className="text-red-500" />
                <h3 className="text-red-500 font-bold uppercase">
                  Live Now
                </h3>
              </div>

              <span className="bg-red-500 text-xs px-2 py-1 rounded">
                Ongoing
              </span>
            </div>

            <h4 className="text-xl font-semibold">
              Bengaluru Regionals
            </h4>

            <p className="text-zinc-400 mt-2">
              National Robotics Championship
            </p>

            <div className="mt-6 h-40 rounded-lg bg-zinc-900 flex items-center justify-center text-zinc-500">
              Tournament Bracket
            </div>
          </div>

          {/* Upcoming */}
          <div
            className="
              bg-[#111]
              border border-zinc-800
              rounded-xl
              p-6
              hover:border-yellow-500
              hover:-translate-y-1
              transition-all duration-300
            "
          >
            <div className="flex items-center gap-3 mb-5">
              <FaCalendarAlt className="text-yellow-400" />
              <h3 className="text-yellow-400 font-bold uppercase">
                Upcoming
              </h3>
            </div>

            <div className="space-y-4">

              <div className="bg-zinc-900 rounded-lg p-4">
                <h4 className="font-semibold">
                  Mumbai Regionals
                </h4>

                <p className="text-zinc-400 text-sm mt-1">
                  11 Jul 2026
                </p>

                <button className="mt-4 bg-red-500 hover:bg-red-600 px-4 py-2 rounded text-sm">
                  Register
                </button>
              </div>

              <div className="bg-zinc-900 rounded-lg p-4">
                <h4 className="font-semibold">
                  Delhi Regionals
                </h4>

                <p className="text-zinc-400 text-sm mt-1">
                  11 Aug 2026
                </p>

                <button className="mt-4 bg-red-500 hover:bg-red-600 px-4 py-2 rounded text-sm">
                  Register
                </button>
              </div>

            </div>
          </div>

          {/* Past Results */}
          <div
            className="
              bg-[#111]
              border border-zinc-800
              rounded-xl
              p-6
              hover:border-green-500
              hover:-translate-y-1
              transition-all duration-300
            "
          >
            <div className="flex items-center gap-3 mb-5">
              <FaTrophy className="text-green-400" />
              <h3 className="text-green-400 font-bold uppercase">
                Past Results
              </h3>
            </div>

            <div className="space-y-4">

              <div className="border-b border-zinc-800 pb-3">
                <h4 className="font-semibold">
                  Bengaluru Regionals
                </h4>

                <p className="text-zinc-500 text-sm">
                  Winner: Robo Titans
                </p>
              </div>

              <div className="border-b border-zinc-800 pb-3">
                <h4 className="font-semibold">
                  Chennai Regionals
                </h4>

                <p className="text-zinc-500 text-sm">
                  Winner: Circuit Breakers
                </p>
              </div>

              <div>
                <h4 className="font-semibold">
                  Mumbai Regionals
                </h4>

                <p className="text-zinc-500 text-sm">
                  Winner: Tech Warriors
                </p>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Events;