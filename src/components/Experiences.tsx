"use client";

import { motion } from "framer-motion";

const experiences = [
  {
    id: "01",
    title: "Культура кочевников",
    description: "Погрузитесь в многовековые традиции. Узнайте секреты изготовления войлока, попробуйте настоящий кумыс и станьте частью древних ритуалов.",
    image: "https://images.unsplash.com/photo-1549646549-c1240c572c67?q=80&w=2070&auto=format&fit=crop",
  },
  {
    id: "02",
    title: "Конные туры",
    description: "Почувствуйте ветер свободы, путешествуя верхом по бескрайним долинам и горным перевалам, как это делали предки кыргызов.",
    image: "https://images.unsplash.com/photo-1589725556277-227a9cfa2b98?q=80&w=2070&auto=format&fit=crop",
  },
  {
    id: "03",
    title: "Юрточные лагеря",
    description: "Проведите ночь под звездным небом в традиционной юрте. Ощутите тепло очага и неповторимую атмосферу уюта среди дикой природы.",
    image: "https://images.unsplash.com/photo-1695484803964-b527581179ab?q=80&w=2070&auto=format&fit=crop",
  },
];

export default function Experiences() {
  return (
    <section id="опыт" className="py-32 bg-[#1a3a5d] text-[#f8f9fa] relative z-10 pt-48">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-24 text-center"
        >
          <span className="text-[#e3d5ca] uppercase tracking-[0.2em] font-medium mb-4 block">
            Ваш Опыт
          </span>
          <h2 className="playfair text-5xl md:text-6xl font-bold">
            Аутентичные Впечатления
          </h2>
        </motion.div>

        <div className="space-y-32">
          {experiences.map((exp, index) => (
            <div 
              key={exp.id} 
              className={`flex flex-col md:flex-row items-center gap-12 md:gap-24 ${
                index % 2 !== 0 ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* Image side */}
              <motion.div 
                initial={{ opacity: 0, x: index % 2 !== 0 ? 50 : -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="w-full md:w-1/2"
              >
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden group">
                  <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
                    style={{ backgroundImage: `url('${exp.image}')` }}
                  />
                  <div className="absolute inset-0 bg-[#1a3a5d]/20 group-hover:bg-transparent transition-colors duration-500" />
                </div>
              </motion.div>

              {/* Text side */}
              <motion.div 
                initial={{ opacity: 0, x: index % 2 !== 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                className="w-full md:w-1/2 relative"
              >
                <span className="text-[#e3d5ca] text-6xl md:text-8xl playfair font-bold opacity-20 absolute -top-12 -left-6 md:-left-12 z-0">
                  {exp.id}
                </span>
                <div className="relative z-10">
                  <h3 className="playfair text-4xl mb-6 font-bold">
                    {exp.title}
                  </h3>
                  <div className="w-12 h-1 bg-[#e3d5ca] mb-6" />
                  <p className="text-[#f8f9fa]/80 text-lg font-light leading-relaxed mb-8">
                    {exp.description}
                  </p>
                  <button className="text-[#e3d5ca] font-medium tracking-widest uppercase text-sm flex items-center group">
                    Узнать больше
                    <div className="ml-4 w-8 h-[1px] bg-[#e3d5ca] transition-all duration-300 group-hover:w-12" />
                  </button>
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
