import { disciplines } from "../data/disciplines";

function Disciplines() {
  return (
    <section className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-6">

        <p className="text-red-500 uppercase tracking-widest mb-2">
          Sports
        </p>

        <h2 className="text-5xl font-bold uppercase mb-12">
          Competition Disciplines
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

          {disciplines.map((item) => (
            <div
              key={item.title}
              className="
                overflow-hidden
                rounded-xl
                border border-zinc-800
                bg-[#111]
                hover:scale-105
                transition-all
                duration-300
                cursor-pointer
              "
            >
              <img
                src={item.image}
                alt={item.title}
                className="
                  w-full
                  h-44
                  object-cover
                "
              />

              <div className="p-4 bg-[#171717]">
                <h3 className="font-semibold text-lg">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Disciplines;