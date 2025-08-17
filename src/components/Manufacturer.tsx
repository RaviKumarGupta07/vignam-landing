"use client";
import Image from "next/image";
import { motion } from "framer-motion";

export default function ManufacturePage() {
  const products = [
    {
      name: "Spherical Joint",
      features: [
        "Material: Steel, Stainless Steel",
        "Capacity: Up to 10,000 N",
        "Thread: M8 to M30",
        "Bearing Type: Ball or Plain",
      ],
      img: "/assets/products/spherical-joint.png",
    },
    {
      name: "Mounting Plate",
      features: [
        "Material: Steel, Aluminum",
        "Hole Diameter: 6mm to 12mm",
        "Vibration Damping: Rubber Inserts",
        "Mounting: Horizontal, Vertical",
      ],
      img: "/assets/products/mounting-plate.png",
    },
    {
      name: "Multi-Pin Enclosure",
      features: [
        "Material: Plastic, Metal",
        "Pin Count: 2 to 50+ Pins",
        "Waterproof Rating: IP65/IP67",
        "Locking: Screw or Clip",
      ],
      img: "/assets/products/pin-enclosure.png",
    },
    {
      name: "Linear Guide Rail System",
      features: [
        "Material: Hardened Steel/Aluminum Alloy",
        "Load Capacity: 500-2000kg",
        "Precision Grade: P0-P5",
        "Rail Length: 500mm-3000mm",
      ],
      img: "/assets/products/linear-rail.png",
    },
    {
      name: "Hydraulic Flange Adapter",
      features: [
        "Standard: SAE J518 Code 61",
        "Pressure Rating: 3000 PSI",
        "Port Size: 1/2\" to 2\"",
        "Seal Type: HNBR O-Ring",
      ],
      img: "/assets/products/hydraulic-flange.png",
    },
    {
      name: "Gearbox Housing",
      features: [
        "Material: Cast Iron/ADC12 Aluminum",
        "IP Rating: IP65",
        "Mounting: Foot/Wall Flange",
        "Lubrication: Grease Ports",
      ],
      img: "/assets/products/gearbox-housing.png",
    },
  ];

  return (
    <div
      id="Manufacturer"
      className="min-h-screen bg-gradient-to-br from-gray-50 via-indigo-50 to-blue-100 py-20 px-6"
    >
      {/* Heading */}
<motion.div
  initial={{ opacity: 0, y: -40 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  viewport={{ once: true }}
  className="text-center mb-20"
>
  {/* Chhoti aur clean Heading */}
  <h1 className="inline-block bg-gradient-to-r from-indigo-600 via-blue-500 to-indigo-600 text-white px-8 py-3 rounded-xl text-2xl md:text-3xl font-bold shadow-md tracking-wider uppercase">
    MANUFACTURE
  </h1>

  {/* Secondary heading */}
  <h2 className="text-2xl md:text-4xl font-bold text-slate-800 max-w-2xl mx-auto mt-6 leading-snug">
    The Most Popular Details We Produce
  </h2>

  {/* Supporting paragraph */}
  <p className="text-slate-700 mt-4 max-w-3xl mx-auto text-base md:text-lg leading-relaxed">
    High-quality engineered components built with{" "}
    <span className="font-semibold text-indigo-700">precision</span>,
    <span className="font-semibold text-indigo-700"> reliability</span>, and
    <span className="font-semibold text-indigo-700"> durability</span>. Explore
    our wide range of products designed for industrial excellence 🚀
  </p>
</motion.div>


      {/* Product Cards */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12">
        {products.map((product, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
            viewport={{ once: false, amount: 0.2 }}
            whileHover={{
              scale: 1.07,
              rotate: 0.5,
              boxShadow: "0px 20px 40px rgba(0,0,0,0.2)",
            }}
            whileTap={{ scale: 0.98 }}
            className="bg-white rounded-3xl shadow-md overflow-hidden transition-all duration-300"
          >
            {/* Image */}
            <div className="relative h-64 w-full">
              <Image
                src={product.img}
                alt={product.name}
                fill
                className="object-contain p-6 bg-gradient-to-b from-gray-50 to-white"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-t-3xl"></div>
            </div>

            {/* Content */}
            <div className="p-6">
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                {product.name}
              </h3>
              <ul className="space-y-2">
                {product.features.map((feature, i) => (
                  <li
                    key={i}
                    className="flex items-start text-slate-700 text-base"
                  >
                    <span className="text-indigo-600 text-lg mr-2">✔</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
