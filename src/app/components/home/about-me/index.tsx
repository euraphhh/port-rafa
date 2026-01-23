import Image from "next/image";

const AboutMe = () => {
    return (
        <section>
            <div className="relative bg-softGray py-10 md:py-32">
                <div className="absolute top-0 w-full px-9">
                    <Image
                        src="/images/home/about-me/resume-bg-img.svg"
                        alt="resume-bg-img"
                        width={1200}
                        height={348}
                        className="w-full"
                    />
                </div>

                <div className="relative z-10">
                    <div className="container">
                        <div className="flex items-center justify-between gap-2 border-b border-black pb-7">
                            <h2>Sobre mim</h2>
                            <p className="text-xl text-primary">( 01 )</p>
                        </div>

                        <div className="pt-10 xl:pt-16 flex gap-10 items-center justify-between">
                            <div className="w-[303px] h-[440px] hidden lg:flex">
                                <Image
                                    src="/images/home/about-me/about-banner-img.svg"
                                    alt="about-banner"
                                    width={303}
                                    height={440}
                                    className="w-full h-full"
                                />
                            </div>

                            <div className="w-full lg:max-w-2xl flex-1">
                                <p>
                                    Sou Rafaela Santana, aplicadora terapêutica apaixonada por trabalhar com crianças. 
                                    Minha jornada profissional se dedica ao desenvolvimento de habilidades no comportamento 
                                    humano e raciocínio para melhorias nas habilidades sociais de crianças dentro do espectro. 
                                    Acredito no poder transformador da terapia ABA e estou comprometida em ajudar crianças 
                                    TEA a superarem suas dificuldades e desenvolverem todo seu potencial.
                                </p>

                                <div className="grid grid-cols-3 py-10 xl:py-16 gap-5 border-b border-mistGray">
                                    {[
                                        { count: "TEA", label: "Especialidade" },
                                        { count: "ABA", label: "Terapia" },
                                        { count: "∞", label: "Paixão por Crianças" },
                                    ].map((item, i) => (
                                        <div key={i}>
                                            <h3>{item.count}</h3>
                                            <p className="text-base md:text-lg text-black">{item.label}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutMe;
