import React, { useState, useEffect } from "react";
import { Heart, Sparkles, Moon, Star } from "lucide-react";
import { motion } from "framer-motion";

export default function App() {
  const [mostrarCarta, setMostrarCarta] = useState(false);
  const [corazones, setCorazones] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCorazones((prev) => [
        ...prev,
        {
          id: Date.now(),
          left: Math.random() * 100,
          delay: Math.random() * 2,
        },
      ]);
    }, 800);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (corazones.length > 15) {
      setCorazones((prev) => prev.slice(-15));
    }
  }, [corazones]);

  return (
    <div className="min-h-screen bg-linear-to-br from-pink-100 via-purple-100 to-indigo-100 flex items-center justify-center p-4 overflow-hidden relative">
      {corazones.map((corazon) => (
        <motion.div
          key={corazon.id}
          initial={{ y: "100vh", opacity: 0 }}
          animate={{ y: "-100vh", opacity: [0, 1, 1, 0] }}
          transition={{ duration: 8, delay: corazon.delay }}
          className="absolute pointer-events-none"
          style={{ left: `${corazon.left}%` }}
        >
          <Heart className="text-pink-400 fill-pink-300" size={20} />
        </motion.div>
      ))}

      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute top-10 left-10"
      >
        <Sparkles className="text-yellow-400" size={24} />
      </motion.div>
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="absolute top-20 right-20"
      >
        <Star className="text-purple-400" size={20} />
      </motion.div>
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-20 left-20"
      >
        <Moon className="text-indigo-400" size={28} />
      </motion.div>

      <div className="max-w-2xl w-full relative z-10">
        {!mostrarCarta ? (
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, type: "spring" }}
            className="text-center"
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="inline-block mb-6"
            >
              <Heart className="text-red-500 fill-red-400" size={80} />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-4xl font-bold text-gray-800 mb-4"
            >
              Para mi Arely, la gordita mas preciosa
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="text-gray-600 mb-8 text-lg"
            >
              Te amo mucho corazon, abre esta carta pofavo
            </motion.p>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setMostrarCarta(true)}
              className="bg-linear-to-r from-pink-500 to-purple-500 text-white px-8 py-4 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transition-shadow"
            >
              Abrir Carta 💌
            </motion.button>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-2xl p-8 md:p-12 border-4 border-pink-200"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: "spring" }}
              className="flex justify-center mb-6"
            >
              <Heart className="text-red-500 fill-red-400" size={48} />
            </motion.div>

            <motion.h2
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-3xl font-bold text-center text-gray-800 mb-6"
            >
              Corazón,
            </motion.h2>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="space-y-4 text-gray-700 leading-relaxed text-lg"
            >
              <p>
                Felices seis meses juntos, mi amor. Cada día a tu lado ha sido
                una bendición y una aventura maravillosa. Desde el momento en
                que te conocí, supe que había encontrado a alguien especial.
              </p>

              <p>
                Gracias por ser mi compañera, mi amiga y mi amor. Cada instante
                a tu lado es un regalo que atesoro profundamente.
              </p>

              <p>
                Quiero que sepas que no importa lo que venga, siempre estaré
                aquí para ti, apoyándote, amándote y construyendo juntos
                nuestros sueños.
              </p>

              <p className="text-center font-semibold text-xl text-pink-600 mt-6">
                Te amo más de lo que las palabras pueden expresar ❤️
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="mt-8 text-right text-gray-600 italic"
            >
              <p>Con todo mi amor,</p>
              <p className="font-semibold text-xl text-purple-600 mt-2">
                Tu Gordito 💕
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="mt-8 flex justify-center gap-4"
            >
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Heart className="text-pink-400 fill-pink-300" size={24} />
              </motion.div>
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
              >
                <Heart className="text-red-400 fill-red-300" size={24} />
              </motion.div>
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
              >
                <Heart className="text-purple-400 fill-purple-300" size={24} />
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
