"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const locations = [
  {
    id: 1,
    title: "Иссык-Куль",
    altitude: "1,606 м над уровнем моря",
    description: "Жемчужина Тянь-Шаня, незамерзающее озеро с кристально чистой водой, окруженное заснеженными вершинами.",
    image: "https://images.unsplash.com/photo-1627546648700-1c64eb3d22fa?q=80&w=2070&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "Сон-Куль",
    altitude: "3,016 м над уровнем моря",
    description: "Высокогорное озеро, где можно погрузиться в истинную жизнь кочевников среди бескрайних джайлоо.",
    image: "https://images.unsplash.com/photo-1681541097274-1efb8bd91811?q=80&w=2070&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "Пик Ленина",
    altitude: "7,134 м над уровнем моря",
    description: "Один из самых доступных семитысячников планеты, манящий альпинистов со всего мира своим величием.",
    image: "https://images.unsplash.com/photo-1695574676449-6f3be4d78ec9?q=80&w=2072&auto=format&fit=crop",
  },
];

export default function Locations() {
  return (
    <section id="локации" className="py-32 bg-[#f8f9fa] relative z-10">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-20 text-center md:text-left flex flex-col md:flex-row justify-between items-end"
        >
          <div>
            <span className="text-[#1a3a5d]/60 uppercase tracking-[0.2em] font-medium mb-4 block">
              Исследуйте
            </span>
            <h2 className="playfair text-5xl md:text-6xl text-[#1a3a5d] font-bold">
              Знаковые Локации
            </h2>
          </div>
          <p className="max-w-md text-[#1a3a5d]/80 mt-6 md:mt-0 font-light">
            Каждый уголок Кыргызстана хранит в себе уникальную историю и невероятную красоту дикой природы.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {locations.map((loc, index) => (
            <motion.div
              key={loc.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="group relative h-[500px] overflow-hidden rounded-2xl cursor-pointer"
            >
              {/* Background Image */}
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url('${loc.image}')` }}
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a3a5d]/90 via-[#1a3a5d]/40 to-transparent transition-opacity duration-500" />

              {/* Content */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div className="flex justify-between items-end mb-4">
                  <h3 className="playfair text-3xl text-[#f8f9fa] font-bold">
                    {loc.title}
                  </h3>
                  <div className="w-10 h-10 rounded-full bg-[#e3d5ca] text-[#1a3a5d] flex items-center justify-center opacity-0 transform translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                    <ArrowUpRight size={20} />
                  </div>
                </div>

                {/* Hidden on default, reveal on hover */}
                <div className="h-0 opacity-0 group-hover:h-auto group-hover:opacity-100 transition-all duration-500 overflow-hidden">
                  <div className="w-full h-[1px] bg-[#e3d5ca]/30 my-4" />
                  <p className="text-[#e3d5ca] text-sm font-medium tracking-wider mb-2">
                    {loc.altitude}
                  </p>
                  <p className="text-[#f8f9fa]/80 text-sm font-light leading-relaxed">
                    {loc.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Decorative Shyrdak divider */}
      <div className="absolute -bottom-10 left-0 right-0 h-20 bg-[#1a3a5d] shyrdak-mask z-20" />
    </section>
  );
}
