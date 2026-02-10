"use client";
import Image from "next/image"
import { motion } from "framer-motion"

const index = () => {
    return (
        <motion.section
            className="relative hero-section overflow-hidden pt-35 md:pt-40 pb-12 lg:pb-30 xl:pt-52"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
        >
            <div className="container">
                <div className="lg:flex grid grid-cols-1 sm:grid-cols-2 gap-7 md:gap-4 items-center">
                    <motion.div
                        className="flex flex-col gap-4 md:gap-7 max-w-2xl"
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <div>
                            <motion.div
                                className="flex items-center gap-8"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.4 }}
                            >
                                <h1>Olá, meu nome é Rafaela</h1>
                            </motion.div>
                            <motion.h3
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.6 }}
                            >
                                Aplicadora Terapêutica
                            </motion.h3>
                        </div>
                        <motion.p
                            className="text-secondary font-normal max-w-md xl:max-w-xl"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.8 }}
                        >
                            Sou uma aplicadora terapêutica apaixonada por trabalhar com crianças.
                            Atualmente desenvolvendo habilidades no comportamento humano e raciocínio para melhorias nas habilidades sociais de crianças dentro do espectro.
                            Estou aqui para continuar buscando formas de melhorar as dificuldades das crianças TEA com a terapia ABA.
                        </motion.p>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                    >
                        <Image src={"/images/home/banner/banner-img.jpg"} alt="banner-img" width={500} height={475} className="block lg:hidden" />
                    </motion.div>
                </div>
            </div>
            <motion.div
                className="absolute right-0 top-0 hidden h-auto w-1/2 lg:block 2xl:h-171.5 2xl:w-187.5 -z-10"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.6 }}
            >
                <Image src={"/images/home/banner/banner-img.jpg"} alt="banner-img" width={500} height={475} className="absolute right-0 top-0 -z-10" />
            </motion.div>
        </motion.section>
    )
}

export default index