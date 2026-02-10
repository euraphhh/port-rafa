"use client";
import Image from "next/image"
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const EducationSkills = () => {
    const [educationData, setEductionData] = useState<any>(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await fetch('/api/page-data');
                if (!res.ok) throw new Error('Failed to fetch');
                const data = await res.json();
                setEductionData(data?.educationData);
            } catch (error) {
                console.error('Error fetching education data:', error);
                setEductionData({
                    education: [],
                    courses: [],
                    skills: []
                });
            }
        };

        fetchData();
    }, []);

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

    const skillVariants = {
        hidden: { opacity: 0, scale: 0.8 },
        visible: {
            opacity: 1,
            scale: 1,
            transition: { duration: 0.5 }
        }
    };

    if (!educationData) {
        return null;
    }

    return (
        <motion.section
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={containerVariants}
        >
            <div className="border-t border-softGray overflow-hidden">
                <div className="container relative z-10">
                    <motion.div
                        variants={itemVariants}
                    >
                        <Image src={"/images/home/education-skill/edu-skill-vector.svg"} alt="vector" width={260} height={170} className="no-print absolute top-0 left-0 transform -translate-y-1/2" />
                    </motion.div>
                    <div className="relative z-10 py-16 md:py-32">
                        <motion.div
                            className="flex items-center justify-between gap-2 border-b border-black pb-7 mb-9 xl:mb-16"
                            variants={itemVariants}
                        >
                            <h2>Formação e experiências</h2>
                            <p className="text-xl text-primary">( 03 )</p>
                        </motion.div>
                        <div className="flex flex-col lg:flex-row items-center gap-10 xl:gap-20">
                            <motion.div
                                className="w-full lg:max-w-md flex flex-col gap-0 xl:gap-8"
                                variants={containerVariants}
                            >
                                {educationData.education && educationData.education.map((value: any, index: any) => {
                                    return (
                                        <motion.div
                                            key={index}
                                            className="flex items-start gap-6"
                                            variants={itemVariants}
                                        >
                                            <div className="no-print mt-2.5 w-3.5 h-3.5 rounded-full border-1 bg-white flex items-center justify-center border-black">
                                                <div className="w-1.5 h-1.5 rounded-full bg-black"></div>
                                            </div>
                                            <div className="flex-1 flex flex-col gap-2">
                                                <h5>{value?.title}</h5>
                                                <p className="font-normal">{value?.description}</p>
                                            </div>
                                        </motion.div>
                                    )
                                })}
                                
                                {/* Divisória para cursos externos */}
                                {educationData.courses && educationData.courses.length > 0 && (
                                <motion.div
                                    className="border-t border-softGray pt-8 mt-8"
                                    variants={itemVariants}
                                >
                                    <h4 className="text-lg font-semibold mb-6 text-black">Cursos Externos</h4>
                                    {educationData.courses.map((value: any, index: any) => {
                                        return (
                                            <motion.div
                                                key={index}
                                                className="flex items-start gap-6 mb-6"
                                                variants={itemVariants}
                                            >
                                                <div className="no-print mt-2.5 w-3.5 h-3.5 rounded-full border-1 bg-white flex items-center justify-center border-gray-400">
                                                    <div className="w-1.5 h-1.5 rounded-full bg-gray-400"></div>
                                                </div>
                                                <div className="flex-1 flex flex-col gap-2">
                                                    <h6 className="font-medium">{value?.title}</h6>
                                                    <p className="font-normal text-sm">{value?.description}</p>
                                                </div>
                                            </motion.div>
                                        )
                                    })}
                                </motion.div>
                                )}
                            </motion.div>
                            <motion.div
                                className="grid grid-cols-2 xs:grid-cols-3 gap-5 xl:gap-7 w-full"
                                variants={containerVariants}
                            >
                                {educationData.skills && educationData.skills.map((value: any, index: any) => {
                                    return (
                                        <motion.div
                                            key={index}
                                            className="p-4 xl:p-6 border border-softGray rounded-lg flex flex-col gap-5 sm:gap-10 items-center justify-between"
                                            variants={skillVariants}
                                            whileHover={{ scale: 1.05 }}
                                            transition={{ type: "spring", stiffness: 300 }}
                                        >
                                            <div className="flex flex-col items-center gap-5">
                                                <Image src={value?.icon} alt="icon" width={70} height={70} />
                                                <p className="text-black font-normal">{value?.name}</p>
                                            </div>
                                            <div className="flex gap-1">
                                                {[...Array(5)].map((_, i) => (
                                                    <svg
                                                        key={i}
                                                        width="9"
                                                        height="9"
                                                        viewBox="0 0 9 9"
                                                        fill="none"
                                                        xmlns="http://www.w3.org/2000/svg"
                                                    >
                                                        <rect
                                                            width="9"
                                                            height="9"
                                                            rx="4.5"
                                                            fill={i < value?.rating ? '#3B82F6' : '#C0D8E0'}
                                                        />
                                                    </svg>
                                                ))}
                                            </div>


                                        </motion.div>
                                    )
                                })}
                            </motion.div>
                        </div>
                    </div>
                </div>
            </div>
        </motion.section>
    )
}

export default EducationSkills