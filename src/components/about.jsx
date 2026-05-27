import { motion } from "framer-motion";
import image from '../assets/image.webp'


const About = () => {
    return (
        <section className="min-h-screen px-10 md:px-24 py-32 flex flex-col md:flex-row items-center gap-16">

            <motion.div 
                initial={{ opacity: 0, x: -100 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 1 }}
                className="flex-1"
            >
                <h2 className="text-5xl font-bold mb-6">
                    members-only.
                </h2>

                <p className="text-gray-400 text-lg leading-8">
                    CRED is built for trustworthy and creditworthy individuals.
                    Premium rewards, experiences, and financial tools.
                </p>
                <button className="mt-4 bg-white text-black font-bold px-8 py-4 rounded-2xl border-2 border-black shadow-[8px_8px_0px_#444] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all">
                    join our community
                </button>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, x: 100 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 1 }}
                className="flex-1"
            >
                <img
                    src={image}
                    className="rounded-3xl"
                />
            </motion.div>
        </section>
    );
};

export default About;