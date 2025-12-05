export default function Contact() {
    return (
        <section id="contact" className="w-full max-w-4xl mx-auto py-32 px-4 text-center">
            <h2 className="text-4xl font-bold mb-8 text-white">Entre em Contato</h2>
            <p className="text-lg text-zinc-400 mb-12">
                Tem um projeto em mente ou quer apenas dar um oi? Fique à vontade para me chamar!
            </p>

            <div className="flex flex-col md:flex-row justify-center gap-8 mb-12">
                <a
                    href="mailto:matheusperion@gmail.com"
                    className="flex flex-col items-center p-6 bg-zinc-900/50 border border-white/10 rounded-2xl hover:border-green-500/50 transition-colors group"
                >
                    <span className="text-zinc-400 text-sm mb-2 uppercase tracking-wider">Email</span>
                    <span className="text-xl font-bold text-white group-hover:text-green-400 transition-colors">matheusperion@gmail.com</span>
                </a>

                <a
                    href="https://wa.me/5565999346949"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center p-6 bg-zinc-900/50 border border-white/10 rounded-2xl hover:border-green-500/50 transition-colors group"
                >
                    <span className="text-zinc-400 text-sm mb-2 uppercase tracking-wider">WhatsApp / Telefone</span>
                    <span className="text-xl font-bold text-white group-hover:text-green-400 transition-colors">(65) 99934-6949</span>
                </a>
            </div>

            <a
                href="mailto:matheusperion@gmail.com"
                className="inline-block bg-green-600 text-black px-10 py-4 rounded-full font-bold hover:bg-green-500 hover:shadow-[0_0_20px_rgba(34,197,94,0.4)] transition-all duration-300"
            >
                Mandar Mensagem
            </a>
        </section>
    );
}
