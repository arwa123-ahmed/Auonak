import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { 
  FaBolt, 
  FaShieldAlt, 
  FaHeart, 
  FaBookOpen, 
  FaBriefcase, 
  FaPencilAlt, 
  FaEllipsisH 
} from "react-icons/fa";

const ServiceCards = () => {
  const navigate = useNavigate();

  const cards = [
    {
      id: 1,
      icon: <FaBolt className="w-12 h-12 text-green-600 mb-3 group-hover:scale-110 transition-transform" />,
      title: "Traditional",
      description: "(On-site Services)",
      link: "/traditional-services",
    },
    {
      id: 2,
      icon: <FaShieldAlt className="w-12 h-12 text-green-600 mb-3 group-hover:scale-110 transition-transform" />,
      title: "Online",
      description: "(Digital / Technology Services)",
      link: "/online-services",
    },
    {
      id: 3,
      icon: <FaBookOpen className="w-12 h-12 text-green-600 mb-3 group-hover:scale-110 transition-transform" />,
      title: "Education",
      description: "(Teaching / Tutoring)",
      link: "/education-services",
    },
    {
      id: 4,
      icon: <FaBriefcase className="w-12 h-12 text-green-600 mb-3 group-hover:scale-110 transition-transform" />,
      title: "Consulting",
      description: "(Advice / Strategy)",
      link: "/consulting-services",
    },
    {
      id: 5,
      icon: <FaPencilAlt className="w-12 h-12 text-green-600 mb-3 group-hover:scale-110 transition-transform" />,
      title: "Design",
      description: "(Graphic / UX / UI)",
      link: "/design-services",
    },
    {
      id: 6,
      icon: <FaEllipsisH className="w-12 h-12 text-green-600 mb-3 group-hover:scale-110 transition-transform" />,
      title: "Others",
      description: "(Miscellaneous Services)",
      link: "/others-services",
    },
  ];

  return (
    <section className="bg-white py-16 px-6">
      <div className="max-w-6xl mx-auto text-center">
        {/* العنوان */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-gray-800 mb-12"
        >
          Choose Your <span className="text-green-600">Service Type</span>
        </motion.h2>

        {/* البطاقات */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {cards.map((card, index) => (
            <motion.div
              key={card.id}
              className="service-card group bg-gray-50 p-6 rounded-xl cursor-pointer flex flex-col items-center"
              onClick={() => navigate(card.link)}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              {card.icon}
              <h3 className="text-lg font-semibold text-gray-800 mb-1">{card.title}</h3>
              <p className="text-gray-500 text-sm">{card.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceCards;
