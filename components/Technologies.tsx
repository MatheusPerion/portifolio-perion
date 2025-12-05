export default function Technologies() {
    const skills = [
        {
            name: "HTML5",
            icon: (
                <svg viewBox="0 0 24 24" className="w-16 h-16 fill-current text-orange-500" xmlns="http://www.w3.org/2000/svg"><path d="M1.5 0h21l-1.91 21.563L12 24 1.41 21.563 1.5 0zm18 2h-15l1.35 15.19 6.15 1.7 6.15-1.7L19.5 2zM6.75 6h10.5l-.75 8.5-4.5 1.25-4.5-1.25.25-2.75h8.5l.25-2.5H6.5z" /></svg>
            )
        },
        {
            name: "CSS3",
            icon: (
                <svg viewBox="0 0 24 24" className="w-16 h-16 fill-current text-blue-500" xmlns="http://www.w3.org/2000/svg"><path d="M1.5 0h21l-1.91 21.563L12 24 1.41 21.563 1.5 0zm18 2h-15l1.35 15.19 6.15 1.7 6.15-1.7L19.5 2zM6.75 6h10.5l-.75 8.5-4.5 1.25-4.5-1.25.25-2.75h8.5l.25-2.5H6.5z" /></svg>
            )
        },
        {
            name: "JavaScript",
            icon: (
                <svg viewBox="0 0 24 24" className="w-16 h-16 fill-current text-yellow-400" xmlns="http://www.w3.org/2000/svg"><path d="M0 0h24v24H0V0z" fill="none" /><path d="M3 3h18v18H3V3zm13.5 13.5c.83 0 1.5-.67 1.5-1.5s-.67-1.5-1.5-1.5-1.5.67-1.5 1.5.67 1.5 1.5 1.5zm-6 0c.83 0 1.5-.67 1.5-1.5s-.67-1.5-1.5-1.5-1.5.67-1.5 1.5.67 1.5 1.5 1.5z" /></svg>
            )
        },
        {
            name: "Vue.js",
            icon: (
                <svg viewBox="0 0 24 24" className="w-16 h-16 fill-current text-green-500" xmlns="http://www.w3.org/2000/svg"><path d="M2 3h4l6 10.4L18 3h4L12 21 2 3zm7.33 0h4.34L12 6.2 9.33 3z" /></svg>
            )
        },
        {
            name: "React / Next.js",
            icon: (
                <svg viewBox="0 0 24 24" className="w-16 h-16 fill-current text-cyan-400" xmlns="http://www.w3.org/2000/svg"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" /><circle cx="12" cy="12" r="3" /></svg>
            )
        },
        {
            name: "Node.js",
            icon: (
                <svg viewBox="0 0 24 24" className="w-16 h-16 fill-current text-green-600" xmlns="http://www.w3.org/2000/svg"><path d="M12 2L2 7l10 5 10-5-10-5zm0 9l2.5-1.25L12 8.5 9.5 9.75 12 11zm0 2.5l-5-2.5-5 2.5 10 5 10-5-5-2.5-5 2.5z" /></svg>
            )
        },
        {
            name: "SQL",
            icon: (
                <svg viewBox="0 0 24 24" className="w-16 h-16 fill-current text-blue-400" xmlns="http://www.w3.org/2000/svg"><path d="M12 2C6.48 2 2 4.24 2 7v10c0 2.76 4.48 5 10 5s10-2.24 10-5V7c0-2.76-4.48-5-10-5zm0 2c3.87 0 7 1.34 7 3s-3.13 3-7 3-7-1.34-7-3 3.13-3 7-3zm0 16c-3.87 0-7-1.34-7-3v-2.17c1.61 1.24 4.14 2.17 7 2.17s5.39-.93 7-2.17V17c0 1.66-3.13 3-7 3zm7-6.17c-1.61 1.24-4.14 2.17-7 2.17s-5.39-.93-7-2.17V11c1.61 1.24 4.14 2.17 7 2.17s5.39-.93 7-2.17v1.83z" /></svg>
            )
        },
        {
            name: "Git / GitHub",
            icon: (
                <svg viewBox="0 0 24 24" className="w-16 h-16 fill-current text-white" xmlns="http://www.w3.org/2000/svg"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" /></svg>
            )
        },
    ];

    return (
        <section id="technologies" className="w-full max-w-6xl mx-auto py-32 px-4">
            <h2 className="text-4xl font-bold mb-16 text-center text-white">
                Tecnologias que <span className="text-green-400">Domino</span>
            </h2>

            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {skills.map((skill, index) => (
                    <div
                        key={index}
                        className="group relative p-4 bg-zinc-900 border-b-2 border-green-500 rounded-t-xl hover:bg-zinc-800 transition-all duration-300 flex flex-col items-center justify-center min-h-[120px] animate-float"
                        style={{ animationDelay: `${index * 0.2}s` }}
                    >
                        <span className="absolute top-2 left-3 text-[10px] font-bold text-zinc-500 group-hover:text-green-400 transition-colors uppercase tracking-wider">
                            {skill.name}
                        </span>
                        <div className="group-hover:scale-110 transition-transform duration-300 drop-shadow-[0_0_15px_rgba(34,197,94,0.2)] mt-2">
                            {/* Clone element to adjust size via class if needed, or rely on parent sizing */}
                            <div className="w-10 h-10 [&>svg]:w-full [&>svg]:h-full">
                                {skill.icon}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
