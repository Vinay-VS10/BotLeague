import { FaUniversity } from "react-icons/fa";

function Sponsors() {
  const sponsors = [
    "NIT DELHI",
    "INDIAN BIT",
    "NIT SILCHAR",
    "ROBO COMPANY",
    "IIT BOMBAY",
    "GENERAL ROBOTICS",
  ];

  return (
    <section className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold uppercase mb-12">
          Sponsors
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">

          {sponsors.map((sponsor) => (
            <div
              key={sponsor}
              className="
                h-32
                bg-[#111]
                border border-zinc-800
                rounded-xl
                flex flex-col
                items-center
                justify-center
                gap-3
                hover:border-yellow-400
                hover:-translate-y-1
                transition-all
                duration-300
              "
            >
              <FaUniversity
                size={32}
                className="text-zinc-500"
              />

              <span
                className="
                  text-zinc-300
                  text-sm
                  font-medium
                  text-center
                "
              >
                {sponsor}
              </span>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Sponsors;