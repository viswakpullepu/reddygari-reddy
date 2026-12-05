"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Link from "next/link";
import styles from "./style.module.scss";
import { opacity, background } from "./anim";
import Nav from "./nav";
import { Button } from "../ui/button";
import { config } from "@/data/config";

interface HeaderProps {
  loader?: boolean;
  githubStars?: React.ReactNode;
}

const Header = ({ loader, githubStars }: HeaderProps) => {
  const [isActive, setIsActive] = useState<boolean>(false);

  return (
    <motion.header
      className="fixed top-0 left-0 w-full z-[1000] px-6 py-3.5 backdrop-blur-md bg-[#FBFBFA]/90 border-b border-zinc-200/80"
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{
        delay: loader ? 1 : 0,
        duration: 0.4,
        ease: "easeOut",
      }}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/#hero" className="flex items-center gap-2 group">
          <div className="w-2 h-2 rounded-full bg-amber-600" />
          <span className="font-sans font-bold text-zinc-900 text-sm tracking-tight">
            {config.author}
          </span>
        </Link>

        {/* Quick Nav Links (Desktop) */}
        <nav className="hidden md:flex items-center gap-6 text-xs font-mono">
          <Link href="/#academics" className="text-zinc-600 hover:text-zinc-900 transition-colors">
            Academics
          </Link>
          <Link href="/#projects" className="text-zinc-600 hover:text-zinc-900 transition-colors">
            Projects
          </Link>
          <Link href="/#vercel" className="text-zinc-600 hover:text-zinc-900 transition-colors">
            Vercel
          </Link>
          <Link href="/#certifications" className="text-zinc-600 hover:text-zinc-900 transition-colors flex items-center gap-1.5">
            <span className="px-1.5 py-0.5 rounded bg-amber-50 text-amber-900 border border-amber-200/80 text-[10px]">34</span>
            Certifications
          </Link>
          <Link href="/#credits" className="text-zinc-600 hover:text-zinc-900 transition-colors">
            Credits
          </Link>
          <Link href="/resume" className="text-zinc-600 hover:text-zinc-900 transition-colors">
            Resume
          </Link>
          <Link
            href="/#contact"
            className="px-3 py-1 rounded-md bg-zinc-900 hover:bg-zinc-800 text-white transition-all shadow-sm font-medium"
          >
            Contact
          </Link>
        </nav>

        {/* Right Action: Menu Drawer Trigger */}
        <div className="flex items-center gap-3">
          {githubStars}
          <Button
            variant="ghost"
            onClick={() => setIsActive(!isActive)}
            aria-label={isActive ? "Close menu" : "Open menu"}
            aria-expanded={isActive}
            className="m-0 p-0 h-8 px-3 bg-white border border-zinc-200 hover:bg-zinc-50 rounded-lg flex items-center gap-2 text-xs font-mono text-zinc-700 shadow-sm"
          >
            <span>{isActive ? "Close" : "Menu"}</span>
            <div
              className={`${styles.burger} ${isActive ? styles.burgerActive : ""}`}
            />
          </Button>
        </div>
      </div>

      {/* Background Overlay */}
      <motion.div
        variants={background}
        initial="initial"
        animate={isActive ? "open" : "closed"}
        onClick={() => setIsActive(false)}
        className={styles.background}
      />

      {/* Sliding Navigation Drawer */}
      <AnimatePresence mode="wait">
        {isActive && <Nav setIsActive={setIsActive} />}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
