import Logo from "../logo";
import Link from "next/link";

const Footer = () => {
    return (
        <footer className="py-6 sm:py-14 flex items-center justify-center">
            <div className="container">
                <div className="flex flex-col gap-1.5 items-center sm:items-start">
                    <div className="relative flex items-center w-full">
                        <div className="flex-grow h-px bg-black" />
                        <p className="px-4 text-center text-black whitespace-nowrap">© 2026 Rafaela Santana.</p>
                        <p className="px-4 text-center text-black whitespace-nowrap">Desenvolvido por <a href="https://github.com/euraphhh">Raphael Xavier</a></p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
