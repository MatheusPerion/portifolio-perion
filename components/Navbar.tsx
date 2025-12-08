import Link from "next/link";

export default function Navbar() {
    return (
        <nav className="fixed top-0 left-0 w-full z-50 border-b border-white/10 bg-black/50 backdrop-blur-md">
            <div className="max-w-7xl mx-auto flex justify-between items-center p-6">
                <div className="text-2xl font-bold tracking-tighter text-white">
                    Perion<span className="text-green-500">.</span>
                </div>
                <ul className="flex gap-8">
                    <li>
                        <Link href="#hero" className="text-sm font-medium text-zinc-400 hover:text-green-400 transition-colors uppercase tracking-widest">
                            Início
                        </Link>
                    </li>
                    <li>
                        <Link href="#about" className="text-sm font-medium text-zinc-400 hover:text-green-400 transition-colors uppercase tracking-widest">
                            Sobre
                        </Link>
                    </li>
                    <li>
                        <Link href="#technologies" className="text-sm font-medium text-zinc-400 hover:text-green-400 transition-colors uppercase tracking-widest">
                            Tecnologias
                        </Link>
                    </li>
                    <li>
                        <Link href="#experience" className="text-sm font-medium text-zinc-400 hover:text-green-400 transition-colors uppercase tracking-widest">
                            Experiência
                        </Link>
                    </li>
                    <li>
                        <Link href="#contact" className="text-sm font-medium text-zinc-400 hover:text-green-400 transition-colors uppercase tracking-widest">
                            Contato
                        </Link>
                    </li>
                </ul>
            </div>
        </nav>
    );
}
