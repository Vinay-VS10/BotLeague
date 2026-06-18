import {
  FaAward,
  FaBriefcase,
  FaBolt,
  FaGavel,
} from "react-icons/fa";

function Advantages() {
  const advantages = [
    {
      icon: <FaAward />,
      title: "National Recognition",
      desc: "Benchmark your skills on India's official robotics leaderboard.",
    },
    {
      icon: <FaGavel />,
      title: "Fair Judging",
      desc: "Compete with confidence under standardized evaluation.",
    },
    {
      icon: <FaBriefcase />,
      title: "Career Opportunities",
      desc: "Bridge the gap between arena victories and top-tier placements.",
    },
    {
      icon: <FaBolt />,
      title: "High-Energy Ecosystem",
      desc: "Join a nationwide community of robotics enthusiasts.",
    },
  ];

  return (
    <section className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Heading */}
        <div className="mb-12">
          <p className="text-red-500 uppercase tracking-widest font-semibold">
            Why Register?
          </p>

          <h2 className="text-5xl font-bold uppercase mt-2">
            The League Advantage
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 items-center">

          {/* Left Side */}
          <div className="space-y-5">

            {advantages.map((item) => (
              <div
                key={item.title}
                className="
                  flex
                  gap-5
                  p-6
                  rounded-xl
                  border
                  border-zinc-800
                  bg-[#111]
                  hover:border-red-500
                  transition-all
                  duration-300
                "
              >
                <div className="text-red-500 text-3xl mt-1">
                  {item.icon}
                </div>

                <div>
                  <h3 className="font-semibold text-xl">
                    {item.title}
                  </h3>

                  <p className="text-zinc-400 text-sm mt-2">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}

          </div>

          {/* Right Side */}
          <div className="bg-[#111] rounded-2xl p-6 border border-zinc-800">
  <h3 className="text-2xl font-bold mb-6">
    National Rankings
  </h3>

  {[
    { rank: 1, team: "Robo Titans", points: 9850 },
    { rank: 2, team: "Circuit Masters", points: 9420 },
    { rank: 3, team: "Bot Warriors", points: 9010 },
    { rank: 4, team: "Tech Racers", points: 8740 },
    { rank: 5, team: "AI Innovators", points: 8410 },
  ].map((team) => (
    <div
      key={team.rank}
      className="flex justify-between items-center bg-zinc-900 rounded-lg p-4 mb-3"
    >
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-full bg-red-500 flex items-center justify-center font-bold">
          {team.rank}
        </div>

        <span>{team.team}</span>
      </div>

      <span className="text-yellow-400 font-semibold">
        {team.points}
      </span>
    </div>
  ))}
</div>

        </div>
      </div>
    </section>
  );
}

export default Advantages;