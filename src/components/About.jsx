function About() {
  const items = [
    "Structured Events",
    "Digital Identity",
    "National Ranking",
    "Career Pathway",
  ];

  return (
    <section className="py-24 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold mb-12">
          What is BotLeague?
        </h2>

        <div className="grid md:grid-cols-4 gap-6">

          {items.map((item) => (
            <div
              key={item}
              className="border border-zinc-800 rounded-xl p-6"
            >
              <h3 className="text-xl font-semibold">
                {item}
              </h3>

              <p className="text-zinc-400 mt-4">
                Empowering students through robotics competitions.
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default About;