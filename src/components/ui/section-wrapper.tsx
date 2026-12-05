"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { usePerfProfile } from "@/hooks/use-perf-profile";

interface SectionWrapperProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  disableExitFade?: boolean;
}

const SectionWrapper = ({
  id,
  className,
  children,
  disableExitFade = true,
  ...props
}: SectionWrapperProps) => {
  const { reducedMotion } = usePerfProfile();
  void disableExitFade;

  return (
    <section
      id={id}
      className={cn("relative", className)}
      {...props}
    >
      {reducedMotion ? (
        <div className="w-full h-full">{children}</div>
      ) : (
        <motion.div
          initial={{ opacity: 0.92 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="w-full h-full"
        >
          {children}
        </motion.div>
      )}
    </section>
  );
};

export default SectionWrapper;
