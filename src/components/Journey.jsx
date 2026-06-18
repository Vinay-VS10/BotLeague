import {
  FaTools,
  FaBuilding,
  FaTrophy,
  FaUsers,
} from "react-icons/fa";

function Journey() {
  const steps = [
    {
      icon: <FaTools />,
      step: "STEP 1",
      title: "BUILD YOUR TEAM",
    },
    {
      icon: <FaBuilding />,
      step: "STEP 2",
      title: "COMPETE ACROSS INDIA",
    },
    {
      icon: <FaTrophy />,
      step: "STEP 3",
      title: "EARN NATIONAL RANKING & VALUE",
    },
    {
      icon: <FaUsers />,
      step: "STEP 4",
      title: "JOIN THE LEAGUE",
    },
  ];

  return (
    <section className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-6">

        <p className="text-red-500 uppercase text-center font-semibold tracking-widest">
          User Journey
        </p>

        <h2 className="text-5xl font-bold text-center uppercase mt-3">
          Your Path To The League
        </h2>

        <p className="text-zinc-400 text-center mt-3 mb-16">
          Follow the journey from building your team to becoming
          a nationally ranked robotics competitor.
        </p>

        <div className="relative">

          {/* Blue Line */}
          <div
            className="
              hidden md:block
              absolute
              top-12
              left-[12%]
              right-[12%]
              h-1
              bg-blue-600
            "
          />

          <div className="grid md:grid-cols-4 gap-10">

            {steps.map((item) => (
              <div
                key={item.step}
                className="flex flex-col items-center relative z-10"
              >
                <div
                  className="
                    w-24
                    h-24
                    rounded-full
                    border-4
                    border-blue-600
                    bg-[#111]
                    flex
                    items-center
                    justify-center
                    text-3xl
                    text-white
                    shadow-lg
                  "
                >
                  {item.icon}
                </div>

                <div className="w-[2px] h-10 bg-zinc-600 mt-2" />

                <p className="text-red-500 font-semibold text-sm">
                  {item.step}
                </p>

                <h3 className="text-center font-semibold mt-3 max-w-[180px]">
                  {item.title}
                </h3>
              </div>
            ))}

          </div>

        </div>
      </div>
    </section>
  );
}

export default Journey;