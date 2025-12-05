"use client";

import { useState, useEffect } from 'react';

export default function Hero() {
    const [text, setText] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);

    const fullText = "DESENVOLVEDOR FULL STACK";
    const typingSpeed = 100;
    const deletingSpeed = 50;
    const pauseTime = 2000;

    useEffect(() => {
        let timer: NodeJS.Timeout;

        const handleTyping = () => {
            if (!isDeleting) {
                if (text.length < fullText.length) {
                    setText(fullText.slice(0, text.length + 1));
                    timer = setTimeout(handleTyping, typingSpeed);
                } else {
                    setIsDeleting(true);
                    timer = setTimeout(handleTyping, pauseTime);
                }
            } else {
                if (text.length > 0) {
                    setText(fullText.slice(0, text.length - 1));
                    timer = setTimeout(handleTyping, deletingSpeed);
                } else {
                    setIsDeleting(false);
                    timer = setTimeout(handleTyping, 500);
                }
            }
        };

        timer = setTimeout(handleTyping, 100);

        return () => clearTimeout(timer);
    }, [text, isDeleting]);

    return (
        <section id="hero" className="relative flex flex-col items-center justify-center min-h-screen text-center px-4 overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-green-500/20 rounded-full blur-[100px] -z-10"></div>

            <h1 className="text-6xl md:text-8xl font-black mb-6 tracking-tighter text-white">
                Olá, Eu Sou o <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-green-600 drop-shadow-[0_0_10px_rgba(34,197,94,0.5)]">Matheus Perion</span>.
            </h1>

            <div className="h-[40px] flex items-center justify-center">
                <p className="text-xl md:text-3xl text-green-400 font-mono tracking-widest uppercase drop-shadow-[0_0_5px_rgba(34,197,94,0.8)]" style={{ fontFamily: '"Courier New", Courier, monospace' }}>
                    {text}
                    <span className="animate-pulse border-r-4 border-green-500 ml-1 h-6 inline-block align-middle"></span>
                </p>
            </div>

            <div className="mt-10 flex gap-4">
                <a href="#projects" className="px-8 py-3 rounded-full bg-green-600 text-black font-bold hover:bg-green-500 hover:shadow-[0_0_20px_rgba(34,197,94,0.4)] transition-all duration-300">
                    Ver Projetos
                </a>
                <a href="#contact" className="px-8 py-3 rounded-full border border-green-500/30 text-green-400 hover:bg-green-500/10 transition-all duration-300">
                    Contato
                </a>
            </div>
        </section>
    );
}
