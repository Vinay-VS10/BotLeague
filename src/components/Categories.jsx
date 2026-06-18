import { categories } from "../data/categories";

function Categories() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-5xl font-bold mb-12">
          Categories
        </h2>

        <div className="grid lg:grid-cols-4 gap-6">
          {categories.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="bg-zinc-900 p-8 rounded-xl"
              >
                <Icon
                  size={48}
                  className="text-yellow-400 mb-6"
                />

                <h3 className="text-2xl font-bold">
                  {item.title}
                </h3>

                <p className="text-zinc-400 min-h-[80px]">
                  {item.desc}
                </p>
                <button className="mt-6 text-red-500 font-semibold">
  Learn More →
</button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Categories;