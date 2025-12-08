"use client";

import { useState, useEffect } from 'react';

interface TextSegment {
    text: string;
    highlight?: boolean;
}

const bioParagraphs: TextSegment[][] = [
    [
        { text: "Tenho 22 anos e sou formado em Análise e Desenvolvimento de Sistemas. Sou um desenvolvedor apaixonado com experiência na construção de aplicações web escaláveis. Adoro trabalhar com tecnologias modernas como " },
        { text: "React", highlight: true },
        { text: ", " },
        { text: "Next.js", highlight: true },
        { text: " e " },
        { text: "Docker", highlight: true },
        { text: " para criar experiências de usuário incríveis." }
    ],
    [
        { text: "Quando não estou programando, gosto de explorar novas tendências tecnológicas e contribuir para o open source. Estou sempre em busca de novos desafios que me permitam evoluir profissionalmente." }
    ]
];

export default function About() {
    const [displayedContent, setDisplayedContent] = useState<{ pIndex: number; sIndex: number; charIndex: number } | null>(null);
    const [isTyping, setIsTyping] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting && !isTyping && !displayedContent) {
                    setIsTyping(true);
                    setDisplayedContent({ pIndex: 0, sIndex: 0, charIndex: 0 });
                }
            },
            { threshold: 0.3 }
        );

        const section = document.getElementById('about');
        if (section) observer.observe(section);

        return () => observer.disconnect();
    }, [isTyping, displayedContent]);

    useEffect(() => {
        if (!isTyping || !displayedContent) return;

        const { pIndex, sIndex, charIndex } = displayedContent;
        const currentParagraph = bioParagraphs[pIndex];
        const currentSegment = currentParagraph[sIndex];

        if (charIndex < currentSegment.text.length) {
            const timeout = setTimeout(() => {
                setDisplayedContent({ ...displayedContent, charIndex: charIndex + 1 });
            }, 30); // Typing speed
            return () => clearTimeout(timeout);
        } else {
            // Move to next segment
            if (sIndex < currentParagraph.length - 1) {
                setDisplayedContent({ pIndex, sIndex: sIndex + 1, charIndex: 0 });
            } else if (pIndex < bioParagraphs.length - 1) {
                // Move to next paragraph
                setDisplayedContent({ pIndex: pIndex + 1, sIndex: 0, charIndex: 0 });
            } else {
                // Finished
                setIsTyping(false);
            }
        }
    }, [displayedContent, isTyping]);

    const renderText = () => {
        if (!displayedContent) return null;

        return bioParagraphs.map((paragraph, pIdx) => {
            if (pIdx > displayedContent.pIndex) return null;

            return (
                <p key={pIdx} className="leading-relaxed mb-4 last:mb-0">
                    {paragraph.map((segment, sIdx) => {
                        if (pIdx === displayedContent.pIndex && sIdx > displayedContent.sIndex) return null;

                        const isCurrentSegment = pIdx === displayedContent.pIndex && sIdx === displayedContent.sIndex;
                        const textToShow = isCurrentSegment
                            ? segment.text.slice(0, displayedContent.charIndex)
                            : segment.text;

                        return (
                            <span
                                key={sIdx}
                                className={segment.highlight ? "text-green-400 font-bold" : ""}
                            >
                                {textToShow}
                            </span>
                        );
                    })}
                </p>
            );
        });
    };

    return (
        <section id="about" className="w-full max-w-6xl mx-auto py-32 px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                {/* Image Column */}
                <div className="relative group">
                    <div className="absolute inset-0 bg-green-500/20 blur-2xl rounded-3xl -z-10 group-hover:bg-green-500/30 transition-colors duration-500"></div>
                    <img
                        src="/about-image-final-v4.jpg"
                        alt="Sobre Matheus Perion"
                        className="rounded-3xl border border-white/10 shadow-2xl w-full object-cover hover:scale-[1.02] transition-transform duration-500"
                    />
                </div>

                {/* Text Column - Terminal Style */}
                <div className="w-full rounded-xl bg-[#0c0c0c] border border-zinc-800 shadow-2xl overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 min-h-[400px]">
                    {/* Terminal Header */}
                    <div className="flex items-center gap-2 px-4 py-3 bg-zinc-900/50 border-b border-zinc-800 backdrop-blur-sm">
                        <div className="w-3 h-3 rounded-full bg-red-500/80 hover:bg-red-500 transition-colors"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500/80 hover:bg-yellow-500 transition-colors"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500/80 hover:bg-green-500 transition-colors"></div>
                        <div className="ml-4 text-xs text-zinc-500 font-mono flex-1 text-center pr-12">perion@portfolio:~/sobre-mim</div>
                    </div>

                    {/* Terminal Content */}
                    <div className="p-6 font-mono text-sm md:text-base">
                        <div className="mb-6 flex items-center gap-2 text-zinc-400">
                            <span className="text-green-500">➜</span>
                            <span className="text-blue-500">~</span>
                            <span>cat</span>
                            <span className="text-yellow-500">sobre-mim.txt</span>
                        </div>

                        <div className="space-y-4 text-zinc-300">
                            {renderText()}
                        </div>

                        <div className="mt-2 inline-block w-2.5 h-5 bg-green-500 animate-pulse align-middle"></div>
                    </div>
                </div>
            </div>
        </section>
    );
}
