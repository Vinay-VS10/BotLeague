function JoinEcosystem() {
  const roles = [
    "Judge",
    "Volunteer",
    "Community Member",
  ];

  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold mb-12">
          Join The Ecosystem
        </h2>

        <div className="grid md:grid-cols-3 gap-6">

          {roles.map((role) => (
            <div
              key={role}
              className="bg-zinc-900 p-8 rounded-xl border border-zinc-800"
            >
              <h3 className="text-2xl font-bold mb-4">
                {role}
              </h3>

              <p className="text-zinc-400 mb-6">
                Become part of the national robotics community.
              </p>

              <button className="bg-red-500 px-5 py-2 rounded">
                Join Now
              </button>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

export default JoinEcosystem;