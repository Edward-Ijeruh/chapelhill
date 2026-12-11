import { motion } from "framer-motion";
import FirmHero from "../../assets/images/the-firm/hero.jpg";
import { serif } from "./styles";

type PageHeroProps = {
  title: string;
  image?: string;
};

/** Photo hero shared with The Firm, News & Insights and Careers pages. */
export default function PageHero({ title, image = FirmHero }: PageHeroProps) {
  return (
    <section className="relative isolate h-[60vh] overflow-hidden bg-[#0c232e] text-white md:h-[70vh]">
      <img
        src={image}
        alt="Chapel Hill Denham"
        className="absolute inset-0 h-full w-full object-cover"
      />

      <div className="absolute inset-0 bg-[#0d1d26]/35" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0d1d26]/75 via-[#0d1d26]/30 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0d1d26]/75 via-transparent to-[#0d1d26]/10" />

      <div className="relative z-10 mx-auto flex h-full max-w-[1600px] flex-col justify-center px-6 py-10 md:justify-between md:px-12 md:pb-14 md:pt-32 lg:px-20">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: "easeOut" }}
          className="md:mt-auto md:pb-28"
        >
          <h1
            style={serif}
            className="text-[clamp(2.25rem,5.8vw,5.8rem)] font-normal leading-[0.99] tracking-[-0.065em] md:text-[clamp(1.75rem,5.5vw,5.5rem)]"
          >
            {title}
          </h1>
        </motion.div>
      </div>
    </section>
  );
}
