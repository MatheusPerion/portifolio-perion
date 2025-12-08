export default function Experience() {
    const experiences = [
        {
            title: "Desenvolvedor Full Stack Pleno",
            company: "Empresa Confidencial",
            period: "2023 - Presente",
            description: "Participei ativamente no desenvolvimento de ponta a ponta de soluções, atuando no papel de Desenvolvedor Full Stack Pleno. Fui responsável pela implementação e manutenção de funcionalidades complexas, com foco especial na automação de processos e integração de Inteligência Artificial.",
            details: [
                {
                    subtitle: "Desenvolvimento e Manutenção Full Stack",
                    items: [
                        "Desenvolvi e mantive sites e aplicações web, atuando tanto na lógica do back-end quanto na interface do front-end.",
                        "Gerenciei e otimizei operações de banco de dados, assegurando a performance e integridade dos dados das aplicações."
                    ]
                },
                {
                    subtitle: "Implementação de IA e Automação de Processos",
                    items: [
                        "Fui o responsável técnico pela integração e implementação da funcionalidade de Inteligência Artificial (IA) dentro do sistema principal, agregando novas capacidades ao produto.",
                        "Utilizei a ferramenta N8N para projetar e executar rotinas de automação que otimizaram fluxos de trabalho internos, gerando ganhos de eficiência operacional."
                    ]
                },
                {
                    subtitle: "Solução de Atendimento com IA (TypeScript)",
                    items: [
                        "Desenvolvi uma solução de autoatendimento automatizado com IA utilizando TypeScript, projetada para clínicas.",
                        "Esta solução demonstrou sucesso ao resolver problemas de gargalo no atendimento, processando requisições de forma autônoma e escalável."
                    ]
                }
            ],
            technologies: ["TypeScript", "N8N", "AI", "Full Stack", "React", "Node.js", "SQL"]
        }
    ];

    return (
        <section id="experience" className="w-full max-w-7xl mx-auto py-32 px-4">
            <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center text-white">
                Experiência <span className="text-green-500">Profissional</span>
            </h2>
            <div className="grid grid-cols-1 gap-8 max-w-4xl mx-auto">
                {experiences.map((exp, index) => (
                    <div key={index} className="group relative border border-white/10 bg-zinc-900/50 rounded-2xl p-8 hover:border-green-500/50 transition-all duration-300 hover:-translate-y-2">
                        <div className="absolute inset-0 bg-green-500/5 opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity duration-300"></div>

                        <div className="relative z-10">
                            <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-green-400 transition-colors">{exp.title}</h3>

                            <p className="text-zinc-400 mb-8 leading-relaxed text-lg border-l-4 border-green-500/50 pl-4">
                                {exp.description}
                            </p>

                            <div className="space-y-8 mb-8">
                                {exp.details.map((detail, dIndex) => (
                                    <div key={dIndex}>
                                        <h4 className="text-lg font-semibold text-zinc-200 mb-3 flex items-center gap-2">
                                            <span className="w-2 h-2 rounded-full bg-green-500"></span>
                                            {detail.subtitle}
                                        </h4>
                                        <ul className="list-none space-y-2 pl-4">
                                            {detail.items.map((item, iIndex) => (
                                                <li key={iIndex} className="text-zinc-400 text-sm md:text-base flex items-start gap-2">
                                                    <span className="text-zinc-600 mt-1.5 text-[10px]">●</span>
                                                    {item}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>

                            <div className="flex flex-wrap gap-2 pt-6 border-t border-white/5">
                                {exp.technologies.map((tech, tIndex) => (
                                    <span key={tIndex} className="px-3 py-1 bg-zinc-800 rounded-full text-xs font-medium text-green-400 border border-green-500/20">
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-16 flex justify-center">
                <a
                    href="https://github.com/MatheusPerion"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-8 py-4 bg-zinc-900 border border-zinc-800 rounded-full text-white font-bold hover:bg-zinc-800 hover:border-green-500/50 transition-all duration-300 group"
                >
                    <svg className="w-6 h-6 fill-current group-hover:text-green-400 transition-colors" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                    </svg>
                    Ver mais no GitHub
                </a>
            </div>
        </section>
    );
}
