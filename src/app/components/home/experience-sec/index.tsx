"use client";
import React from 'react';
import { motion } from 'framer-motion';

const ExperienceSec = () => {
    const experiences = [
        {
            year: "2024 - 2025",
            title: "Auxiliar do Desenvolvimento Infantil",
            company: "Núcleo Educacional Mariana Ribeiro - Jacareí",
            type: "Auxiliar",
            description: "Auxiliando no desenvolvimento infantil, trabalhando com crianças em atividades educacionais e de apoio ao aprendizado."
        },
        {
            year: "2025",
            title: "Estagiária/Aplicadora Terapêutica",
            company: "São Francisco Vida - São José dos Campos",
            type: "Estágio",
            description: "Trabalhando como estagiária em instituição especializada, desenvolvendo habilidades práticas em terapia ABA e intervenção comportamental com crianças TEA."
        }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.3,
                delayChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, x: -50 },
        visible: {
            opacity: 1,
            x: 0,
            transition: { duration: 0.6 }
        }
    };

    return (
        <motion.section
            initial="visible"
            variants={containerVariants}
        >
            <div className="py-16 md:py-32">
                <div className="container mx-auto px-4">
                    <motion.div
                        className="flex items-center justify-between gap-2 border-b border-black pb-7 mb-9 md:mb-16"
                        variants={itemVariants}
                    >
                        <h2>Experiência</h2>
                        <p className="text-xl text-primary">( 02 )</p>
                    </motion.div>

                    <motion.div
                        className="space-y-7 md:space-y-12"
                        variants={containerVariants}
                    >
                        {/* DEBUG: show experiences data to confirm both entries are present */}
                        <pre className="text-sm text-gray-500 mb-4 whitespace-pre-wrap">{JSON.stringify(experiences, null, 2)}</pre>
                        {experiences.map((exp, index) => (
                            <motion.div
                                key={index}
                                className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 md:gap-4 xl:gap-8 items-start relative border border-red-200 p-3"
                                variants={itemVariants}
                            >
                                {/* DEBUG: visible index label */}
                                <div className="absolute left-2 top-2 text-xs text-red-600">item #{index}</div>
                                <div className="">
                                    <h3 className="font-bold mb-2 text-black">{exp.year}</h3>
                                    <h4 className="text-lg font-normal">{exp.title}</h4>
                                </div>

                                <div className=" relative">
                                    {index < experiences.length && (
                                        <div className={`absolute left-0 top-3 w-px ${index < experiences.length - 1 ? 'h-40' : 'h-30'} bg-softGray`}></div>
                                    )}

                                    <div className="no-print absolute left-0 top-0 transform -translate-x-1/2">
                                        <div className={`no-print w-3.5 h-3.5 rounded-full border-1 bg-white flex items-center justify-center ${index === 0 ? 'border-primary' : 'border-black'
                                            }`}>
                                            {index === 1 && (
                                                <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                                            )}
                                        </div>
                                    </div>

                                    <div className="pl-4 lg:pl-7">
                                        <div className="flex items-center gap-2 mb-1">
                                            <span className="text-xl text-black font-normal">{exp.company}</span>
                                        </div>
                                        <p className="text-base font-normal">{exp.type}</p>
                                    </div>
                                </div>

                                <div className="pl-8 sm:pl-0">
                                    <p className="leading-relaxed text-base">{exp.description}</p>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </motion.section>
    );
};

export default ExperienceSec;