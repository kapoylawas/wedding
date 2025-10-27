// ProgressCountdown Component
function ProgressCountdown() {
    const weddingDate = new Date('2024-02-14T00:00:00').getTime();
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const calculateProgress = () => {
            const startDate = new Date('2024-01-01T00:00:00').getTime();
            const totalDuration = weddingDate - startDate;
            const elapsed = Date.now() - startDate;
            const calculatedProgress = (elapsed / totalDuration) * 100;
            setProgress(Math.min(100, Math.max(0, calculatedProgress)));
        };

        calculateProgress();
        const timer = setInterval(calculateProgress, 1000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <section className="py-20 bg-gradient-to-br from-emerald-400 to-cyan-500 relative overflow-hidden">
            <div className="container mx-auto px-6 text-center">
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="text-5xl font-serif text-white mb-8"
                >
                    Progress Menuju Hari Bahagia
                </motion.h2>

                {/* Circular Progress */}
                <div className="max-w-md mx-auto mb-12">
                    <motion.div
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 100 }}
                        className="relative w-64 h-64 mx-auto"
                    >
                        <svg className="w-full h-full" viewBox="0 0 100 100">
                            {/* Background Circle */}
                            <circle
                                cx="50"
                                cy="50"
                                r="45"
                                fill="none"
                                stroke="rgba(255,255,255,0.3)"
                                strokeWidth="8"
                            />
                            {/* Progress Circle */}
                            <motion.circle
                                cx="50"
                                cy="50"
                                r="45"
                                fill="none"
                                stroke="white"
                                strokeWidth="8"
                                strokeLinecap="round"
                                initial={{ pathLength: 0 }}
                                animate={{ pathLength: progress / 100 }}
                                transition={{ duration: 1, ease: "easeOut" }}
                                transform="rotate(-90 50 50)"
                            />
                        </svg>

                        <div className="absolute inset-0 flex items-center justify-center">
                            <motion.div
                                animate={{ scale: [1, 1.1, 1] }}
                                transition={{ duration: 2, repeat: Infinity }}
                                className="text-white text-center"
                            >
                                <div className="text-3xl font-bold">{Math.round(progress)}%</div>
                                <div className="text-sm">Completed</div>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>

                {/* Progress Labels */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
                    {[
                        { label: 'Venue Booked', completed: true },
                        { label: 'Guest List', completed: true },
                        { label: 'Catering', completed: false },
                        { label: 'Final Preparation', completed: false }
                    ].map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="text-center"
                        >
                            <div className={`w-16 h-16 rounded-2xl mx-auto mb-3 flex items-center justify-center ${item.completed
                                ? 'bg-white text-emerald-600'
                                : 'bg-white/20 text-white/60'
                                }`}>
                                {item.completed ? '✅' : '⏳'}
                            </div>
                            <div className={`font-semibold ${item.completed ? 'text-white' : 'text-white/60'
                                }`}>
                                {item.label}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}