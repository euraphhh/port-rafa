"use client";
import Image from "next/image";
import { motion } from "framer-motion";

const AboutMe = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.3
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6 }
        }
    };

    return (
        <motion.section
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={containerVariants}
        >
            <div className="relative bg-softGray py-10 md:py-32">
                <motion.div
                    className="absolute top-0 w-full px-9"
                    variants={itemVariants}
                >
                    <Image
                        src="/images/home/about-me/resume-bg-img.svg"
                        alt="resume-bg-img"
                        width={1200}
                        height={348}
                        className="w-full"
                    />
                </motion.div>

                <div className="relative z-10">
                    <div className="container">
                        <motion.div
                            className="flex items-center justify-between gap-2 border-b border-black pb-7"
                            variants={itemVariants}
                        >
                            <h2>Sobre mim</h2>
                            <p className="text-xl text-primary">( 01 )</p>
                        </motion.div>

                        <motion.div
                            className="pt-10 xl:pt-16 flex gap-10 items-center justify-between"
                            variants={itemVariants}
                        >
                            <motion.div
                                className="w-[303px] h-[440px] hidden lg:flex"
                                variants={itemVariants}
                            >
                                <Image
                                    src="/images/home/about-me/about-banner-img.svg"
                                    alt="about-banner"
                                    width={303}
                                    height={440}
                                    className="w-full h-full"
                                />
                            </motion.div>

                            <div className="w-full lg:max-w-2xl flex-1">
                                <motion.p
                                    variants={itemVariants}
                                >
                                    Sou Rafaela Santana, aplicadora terapêutica apaixonada por trabalhar com crianças.
                                    Minha jornada profissional se dedica ao desenvolvimento de habilidades no comportamento
                                    humano e raciocínio para melhorias nas habilidades sociais de crianças dentro do espectro.
                                    Acredito no poder transformador da terapia ABA e estou comprometida em ajudar crianças
                                    TEA a superarem suas dificuldades e desenvolverem todo seu potencial.
                                </motion.p>

                                <motion.div
                                    className="grid grid-cols-3 py-10 xl:py-16 gap-5 border-b border-mistGray"
                                    variants={containerVariants}
                                >
                                    {[
                                        { count: "TEA", label: "Especialidade" },
                                        { count: "ABA", label: "Terapia" },
                                    ].map((item, i) => (
                                        <motion.div
                                            key={i}
                                            variants={itemVariants}
                                        >
                                            <h3>{item.count}</h3>
                                            <p className="text-base md:text-lg text-black">{item.label}</p>
                                        </motion.div>
                                    ))}
                                </motion.div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </motion.section>
    );
};

export default AboutMe;
