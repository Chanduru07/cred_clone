import { features } from "../data/dataFeatures";

const Features = () => {
  return (
    <section className="py-32 px-10 md:px-24">

      <h2 className="text-5xl font-bold mb-20">
        feel special more often.
      </h2>

      <div className="grid md:grid-cols-2 gap-10">
        {features.map((item, index) => (
          <div
            key={index}
            className="bg-zinc-900 border border-zinc-800 p-10 rounded-3xl hover:-translate-y-2 duration-300 shadow-2xl"
          >
            <h3 className="text-3xl font-semibold mb-4">
              {item.title}
            </h3>

            <p className="text-gray-400">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;