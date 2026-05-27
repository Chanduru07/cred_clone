import { motion } from "framer-motion";

const hero = () => {
  return (
     <section className="h-screen flex flex-col justify-center items-center text-center relative overflow-hidden bg-black">

      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 5, repeat: Infinity }}
        className="absolute w-[400px] h-[400px] bg-purple-500 rounded-full blur-[140px]"
      />

      <h1 className="text-6xl md:text-8xl font-bold leading-tight z-10">
        rewards for the
        <br />
        ones who pay.
      </h1>

      <p className="mt-6 text-gray-400 max-w-xl z-10">
        Join India’s most exclusive credit card payment club.
      </p>

      <button className="mt-8 px-8 py-4 bg-white text-black rounded-full font-semibold hover:scale-105 duration-300 z-10">
        Download CRED
      </button>
    </section>
  )
}

export default hero