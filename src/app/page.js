"use client"

import { SignInButton, SignUpButton, useUser } from "@clerk/nextjs"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { motion } from "framer-motion"
import Image from "next/image"

export default function Landing() {
  const { isSignedIn } = useUser()
  const router = useRouter()

  useEffect(() => {
    if (isSignedIn) router.push("/main")
  }, [isSignedIn])

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">

      {/* BACKGROUND IMAGE */}
      <div className="absolute inset-0">
        <div className="relative w-full h-full">
          <Image
            fill
            objectFit="cover"
            src="/images/linewave.png"
            alt="background"
          />
        </div>
      </div>

      {/* OVERLAYS */}
      <div className="absolute inset-0 bg-black/60" />
      <div className="absolute inset-0 bg-purple-600/20" />

      {/* CONTENT */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 text-center text-white"
      >

        {/* TITLE */}
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-7xl font-black tracking-tight"
        >
          Rando
        </motion.h1>

        {/* SUBTEXT */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.85 }}
          transition={{ delay: 0.35 }}
          className="mt-4 text-white/80 max-w-md mx-auto"
        >
          Step into a random moment with someone new. No scripts. No expectations. Just real presence.
        </motion.p>

        {/* BUTTONS */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-10 flex gap-4 justify-center"
        >

          {/* SIGN UP */}
          <SignUpButton mode="modal">
            <button className="px-8 py-3 rounded-xl bg-purple-600 text-white font-medium
              transition-all duration-300
              hover:scale-105 hover:bg-purple-500 hover:shadow-xl hover:shadow-purple-500/30
              active:scale-95">
              Get Started
            </button>
          </SignUpButton>

          {/* SIGN IN */}
          <SignInButton mode="modal">
            <button className="px-8 py-3 rounded-xl border border-white/40 text-white
              transition-all duration-300
              hover:scale-105 hover:bg-white/10
              active:scale-95">
              Welcome Back
            </button>
          </SignInButton>

        </motion.div>

      </motion.div>

      {/* FLOATING EFFECTS */}
      <motion.div
        animate={{ y: [0, -15, 0] }}
        transition={{ repeat: Infinity, duration: 4 }}
        className="absolute top-20 left-20 w-2 h-2 bg-purple-400 rounded-full"
      />

      <motion.div
        animate={{ y: [0, 20, 0] }}
        transition={{ repeat: Infinity, duration: 5 }}
        className="absolute bottom-24 right-24 w-3 h-3 bg-white/60 rounded-full"
      />

    </div>
  )
}