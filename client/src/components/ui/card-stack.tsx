"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "../../lib/utils";

type Card = {
  id: number;
  name: string;
  designation: string;
  content: React.ReactNode;
};

export const CardStack = ({
  items,
  offset,
  scaleFactor,
  accentColor,
}: {
  items: Card[];
  offset?: number;
  scaleFactor?: number;
  accentColor?: string;
}) => {
  const [cards, setCards] = useState<Card[]>(items);
  const CARD_OFFSET = offset || 10;
  const SCALE_FACTOR = scaleFactor || 0.06;

  useEffect(() => {
    const interval = setInterval(() => {
      setCards((prevCards) => {
        const newArray = [...prevCards];
        const firstCard = newArray.shift();
        if (firstCard) {
          newArray.push(firstCard);
        }
        return newArray;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative h-60 w-full md:h-60 md:w-96">
      <AnimatePresence>
        {cards.map((card, index) => {
          return (
            <motion.div
              key={card.id}
              className="absolute bg-white w-full h-full md:w-96 rounded-3xl p-4 shadow-xl border border-gray-200 flex flex-col justify-between"
              style={{
                transformOrigin: "top center",
              }}
              initial={{
                top: index * -CARD_OFFSET,
                scale: 1 - index * SCALE_FACTOR,
                zIndex: cards.length - index,
                opacity: 0,
              }}
              animate={{
                top: index * -CARD_OFFSET,
                scale: 1 - index * SCALE_FACTOR,
                zIndex: cards.length - index,
                opacity: index < 3 ? 1 : 0,
                borderColor: index === cards.length - 1 ? accentColor : undefined,
                boxShadow: index === cards.length - 1 ? `0 0 20px ${accentColor}40` : undefined,
              }}
              exit={{
                top: -CARD_OFFSET * 2,
                opacity: 0,
                scale: 1 - SCALE_FACTOR * 2,
              }}
              transition={{
                type: "spring",
                stiffness: 260,
                damping: 20,
              }}
            >
              <div className="font-normal text-gray-700">
                {card.content}
              </div>
              <div>
                <p className="text-gray-500 font-medium">
                  {card.name}
                </p>
                <p className="text-gray-400 font-normal">
                  {card.designation}
                </p>
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
};
