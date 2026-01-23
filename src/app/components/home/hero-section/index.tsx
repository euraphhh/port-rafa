import Image from "next/image"

const index = () => {
    return (
        <section className="relative hero-section overflow-hidden pt-35 md:pt-40 pb-12 lg:pb-30 xl:pt-52">
            <div className="container">
                <div className="lg:flex grid grid-cols-1 sm:grid-cols-2 gap-7 md:gap-4 items-center">
                    <div className="flex flex-col gap-4 md:gap-7 max-w-2xl">
                        <div>
                            <div className="flex items-center gap-8">
                                <h1>Olá, meu nome é Rafaela</h1>
                            </div>
                            <h3>Aplicadora Terapêutica</h3>
                        </div>
                        <p className="text-secondary font-normal max-w-md xl:max-w-xl">Sou uma aplicadora terapêutica apaixonada por trabalhar com crianças. Atualmente desenvolvendo habilidades no comportamento humano e raciocínio para melhorias nas habilidades sociais de crianças dentro do espectro. Estou aqui para continuar buscando formas de melhorar as dificuldades das crianças TEA com a terapia ABA.</p>
                    </div>
                    <Image src={"/images/home/banner/banner-img.jpg"} alt="banner-img" width={685} height={650} className="block lg:hidden" />
                </div>
            </div>
            <div className="absolute right-0 top-0 hidden h-auto w-1/2 lg:block 2xl:h-171.5 2xl:w-187.5">
                <Image src={"/images/home/banner/banner-img.jpg"} alt="banner-img" width={685} height={650} className=" absolute right-0 top-0 z-1" />
            </div>
        </section>
    )
}

export default index