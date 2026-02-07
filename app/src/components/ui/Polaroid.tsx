import { motion } from "framer-motion";

export default function Polaroid({
  src,
  caption
}: {
  src: string;
  caption: string;
}) {
  return (
    <motion.div
      className="w-[150px] md:w-[190px] rounded-xl bg-neutral-50 text-neutral-900 shadow-xl"
      whileHover={{ rotate: -1 }}
      transition={{ type: "spring", stiffness: 260, damping: 18 }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={caption}
        className="h-[120px] md:h-[150px] w-full object-cover rounded-t-xl"
        loading="lazy"
      />
      <div className="p-2">
        <p className="text-[10px] md:text-xs font-medium">{caption}</p>
      </div>
    </motion.div>
  );
}
