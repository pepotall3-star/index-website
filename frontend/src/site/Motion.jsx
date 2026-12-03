import { motion } from "framer-motion";
import { EASE } from "./content";

const lineVar = {
  hidden: { y: "110%" },
  show: (i) => ({ y: "0%", transition: { duration: 1.25, ease: EASE, delay: i * 0.1 } }),
};

// Observer sits on the unclipped wrapper; lines animate via variants.
export const MaskLines = ({ lines, className = "", as = "div", onLoad = false, delay = 0, testId }) => {
  const Tag = motion[as];
  const trigger = onLoad
    ? { initial: "hidden", animate: "show" }
    : { initial: "hidden", whileInView: "show", viewport: { once: true, amount: 0.1 } };
  return (
    <Tag className={className} {...trigger} transition={{ delayChildren: delay }} data-testid={testId}>
      {lines.map((l, i) => (
        <span className="mask-line" key={i}>
          <motion.span className="mask-inner" variants={lineVar} custom={i + delay * 10}>{l}</motion.span>
        </span>
      ))}
    </Tag>
  );
};

export const Reveal = ({ children, delay = 0, y = 32, className = "", ...rest }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.12 }}
    transition={{ duration: 1.1, ease: EASE, delay }}
    {...rest}
  >
    {children}
  </motion.div>
);
