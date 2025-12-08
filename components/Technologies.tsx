export default function Technologies() {
    const skillCategories = [
        {
            title: "Frontend",
            skills: [
                { name: "React", level: 90 },
                { name: "Next.js", level: 85 },
                { name: "TypeScript", level: 90 },
                { name: "Tailwind CSS", level: 95 },
                { name: "HTML5/CSS3", level: 98 },
            ]
        },
        {
            title: "Backend & AI",
            skills: [
                { name: "Node.js", level: 85 },
                { name: "N8N", level: 92 },
                { name: "Integração de IA", level: 88 },
                { name: "SQL / Bancos de Dados", level: 80 },
                { name: "API RESTful", level: 90 },
            ]
        },
        {
            title: "DevOps & Ferramentas",
            skills: [
                { name: "Docker", level: 80 },
                { name: "Git / GitHub", level: 90 },
                { name: "Linux", level: 95 },
                { name: "Vercel", level: 75 },
                { name: "Arquitetura de Software", level: 85 },
            ]
        }
    ];

    const techBadges = [
        "Vite", "Bun", "VS Code", "Figma", "Postman", "Insomnia",
        "OpenAI API", "Anthropic API", "LangChain", "Python",
        "Prisma", "Drizzle", "JWT", "OAuth", "Stripe",
        "Ubuntu", "Bash", "CI/CD", "Agile", "Scrum"
    ];

    // Duplicate badges for seamless scrolling
    const allBadges = [...techBadges, ...techBadges];

    return (
        <section id="technologies" className="w-full max-w-7xl mx-auto py-32 px-4 overflow-hidden">
            <div className="text-center mb-20">
                <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
                    Minhas <span className="text-green-500">Habilidades</span>
                </h2>
                <p className="text-zinc-400 max-w-2xl mx-auto">
                    Tecnologias e ferramentas que domino para criar experiências digitais incríveis e soluções inteligentes.
                </p>
            </div>

            {/* Skills Progress Bars */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-24">
                {skillCategories.map((category, index) => (
                    <div key={index} className="space-y-8">
                        <h3 className="text-2xl font-bold text-white border-b border-zinc-800 pb-4">
                            {category.title}
                        </h3>
                        <div className="space-y-6">
                            {category.skills.map((skill, sIndex) => (
                                <div key={sIndex} className="group">
                                    <div className="flex justify-between mb-2 text-sm">
                                        <span className="text-zinc-300 font-medium group-hover:text-green-400 transition-colors">
                                            {skill.name}
                                        </span>
                                        <span className="text-green-500 font-bold">
                                            {skill.level}%
                                        </span>
                                    </div>
                                    <div className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-green-500 rounded-full shadow-[0_0_10px_rgba(34,197,94,0.5)] relative"
                                            style={{ width: `${skill.level}%` }}
                                        >
                                            <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            {/* Technologies Badges Marquee */}
            <div className="relative w-full py-10">
                <div className="absolute inset-0 bg-gradient-to-r from-[#09090b] via-transparent to-[#09090b] z-10 pointer-events-none"></div>

                <div className="flex overflow-hidden">
                    <div className="flex gap-4 animate-scroll whitespace-nowrap">
                        {allBadges.map((tech, index) => (
                            <span
                                key={index}
                                className="inline-block px-8 py-4 bg-zinc-900 border border-zinc-700 rounded-full text-white font-semibold hover:border-green-500 hover:text-green-400 hover:bg-zinc-800 transition-all duration-300 shadow-lg"
                            >
                                {tech}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
