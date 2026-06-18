import { motion } from "framer-motion";

function Hero() {
  return (
    <section className="min-h-screen">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 items-center gap-10 px-6 py-20">

        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold uppercase leading-tight">
            India's Ultimate
            <br />
            Robotics Arena
          </h1>

          <p className="mt-6 text-zinc-400">
            Build. Compete. Rank. Join the national
            robotics ecosystem.
          </p>

          <div className="mt-8 flex gap-4">
            <button className="bg-red-500 px-6 py-3 rounded">
              Create Account
            </button>

            <button className="border px-6 py-3 rounded">
              Explore Events
            </button>
          </div>
        </motion.div>

        <motion.img
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          src="https://images.unsplash.com/photo-1561144257-e32e8efc6c4f"
          className="rounded-xl h-[500px] object-cover"
        />
      </div>
    </section>
  );
}

export default Hero;