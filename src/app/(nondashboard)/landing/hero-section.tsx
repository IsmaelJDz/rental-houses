"use client";

import Image from "next/image";
import React from "react";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export const HeroSection = () => {
  return (
    <div className="relative h-screen">
      <Image
        src="/landing-splash.jpg"
        alt="Rentiful Rental Platform Hero"
        fill
        priority
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-black opacity-60">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute top-1/3 transform -translate-x-1/2 -translate-y-1/2 text-center w-full"
        >
          <div className="max-w-4xl mx-auto px-16 sm:px-12">
            <h1 className="text-5xl font-bold text-white mb-4">
              Start your journey to finding the perfect place to call home
            </h1>
            <p className="mb-8 text-lg text-primary-200">
              Explore our listings and discover your dream rental apartment
              today.
            </p>

            <div className="flex justify-center">
              <Input
                type="text"
                value="Search query"
                onChange={() => {}}
                className="w-full max-w-lg rounded-none rounded-l-xl border-none bg-white h-12"
                placeholder="Search for apartments, locations, or amenities"
              />
              <Button
                onClick={() => {}}
                className="rounded-none rounded-r-xl bg-secondary-600 text-white h-12 px-6 hover:bg-secondary-700 transition-colors"
              >
                Search
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
