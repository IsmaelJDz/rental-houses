"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
  },
};

const DiscoverCard = ({
  imageSrc,
  title,
  description,
}: {
  imageSrc: string;
  title: string;
  description: string;
}) => {
  return (
    <div className="px-4 py-12 shadow-lg rounded-lg bg-primary-50 md:h-72">
      <div className="pg-bg-primary-700 p-[0.6rem] rounded-full mb-4 h-10 w-10 mx-auto">
        <Image
          src={imageSrc}
          alt={title}
          width={30}
          height={30}
          className="[mask-image:radial-gradient(circle,#000_10%,transparent_80%)] bg-gray-600 w-full h-full"
        />
      </div>

      <h3 className="mt-4 text-xl font-medium text-gray-800">{title}</h3>
      <p className="mb-2 mt-2 text-base text-gray-500">{description}</p>
    </div>
  );
};

export const DiscoverSection = () => {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.8 }}
      className="py-12 bg-white mb-16"
    >
      <div className="max-w-6xl xl:max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 xl:px-16">
        <motion.div variants={itemVariants} className="my-12 text-center">
          <h2 className="text-3xl font-semibold leading-tight text-gray-800">
            Discover
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Find your dream rental property today!
          </p>
          <p className="mt-2 text-gray-500 max-w-3xl mx-auto">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Non
            voluptatibus, laudantium quis pariatur similique quasi amet. Sunt
            error dolores officia autem voluptas ratione eveniet? Dolorum,
            expedita. Tenetur recusandae expedita ut!
          </p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 xl:gap-16 text-center">
          {[
            {
              imageSrc: "/landing-icon-wand.png",
              title: "Search for properties",
              description:
                "Use our advanced search filters to find properties that match your criteria, including location, price range, number of bedrooms, and more.",
            },
            {
              imageSrc: "/landing-icon-calendar.png",
              title: "Book your rental",
              description:
                "Use our advanced search filters to find properties that match your criteria, including location, price range, number of bedrooms, and more.",
            },
            {
              imageSrc: "/landing-icon-heart.png",
              title: "Save your favorites",
              description:
                "Move into your saved properties list for easy access later.",
            },
          ].map((feature, index) => (
            <motion.div key={index} variants={itemVariants}>
              <DiscoverCard {...feature} />
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
