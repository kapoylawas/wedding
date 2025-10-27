// InteractiveTimeline Component
function InteractiveTimeline() {
    const [activeIndex, setActiveIndex] = useState(0);

    const stories = [
        {
            year: "2020",
            title: "Pertemuan Tak Terduga",
            description: "Kami bertemu secara tak sengaja di kedai kopi favorit. Sarah menumpahkan kopinya di baju Michael, dan itulah awal cerita kami.",
            image: "https://images.unsplash.com/photo-1545235617-9465d2a55698?ixlib=rb-4.0.3",
            color: "from-blue-400 to-cyan-400"
        },
        {
            year: "2021",
            title: "Petualangan Pertama",
            description: "Liburan pertama kami ke Bali. Menyaksikan sunset di Pantai Jimbaran sambil berjanji untuk terus bersama.",
            image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3",
            color: "from-orange-400 to-pink-400"
        },
        {
            year: "2022",
            title: "Momen Spesial",
            description: "Michael mempersiapkan kejutan di rooftop restaurant dengan view kota. Di sanalah kami memutuskan untuk melanjutkan langkah.",
            image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3",
            color: "from-purple-400 to-indigo-400"
        },
        {
            year: "2023",
            title: "Tunangan Romantis",
            description: "Di bawah bintang-bintang di pantai private, Michael melamar dengan cincin yang dirancang khusus. Jawabannya tentu IYA!",
            image: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?ixlib=rb-4.0.3",
            color: "from-rose-400 to-red-400"
        }
    ];

    return (
        <section className="py-20 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
            <div className="container mx-auto px-6">
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="text-5xl font-serif text-center text-gray-800 mb-4"
                >
                    Timeline Cinta Kami
                </motion.h2>

                <div className="max-w-6xl mx-auto">
                    {/* Timeline Navigation */}
                    <div className="flex justify-center mb-12">
                        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-2 shadow-xl">
                            {stories.map((story, index) => (
                                <motion.button
                                    key={index}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => setActiveIndex(index)}
                                    className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${activeIndex === index
                                            ? `bg-gradient-to-r ${story.color} text-white shadow-lg`
                                            : 'text-gray-600 hover:text-gray-900'
                                        }`}
                                >
                                    {story.year}
                                </motion.button>
                            ))}
                        </div>
                    </div>

                    {/* Timeline Content */}
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeIndex}
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -50 }}
                            transition={{ duration: 0.5 }}
                            className="grid md:grid-cols-2 gap-12 items-center"
                        >
                            <div className="relative">
                                <motion.div
                                    whileHover={{ scale: 1.02 }}
                                    className="relative rounded-3xl overflow-hidden shadow-2xl"
                                >
                                    <img
                                        src={stories[activeIndex].image}
                                        alt={stories[activeIndex].title}
                                        className="w-full h-96 object-cover"
                                    />
                                    <div className={`absolute inset-0 bg-gradient-to-t ${stories[activeIndex].color} opacity-20`} />
                                </motion.div>

                                {/* Floating Element */}
                                <motion.div
                                    animate={{
                                        y: [0, -10, 0],
                                        rotate: [0, 5, 0]
                                    }}
                                    transition={{ duration: 4, repeat: Infinity }}
                                    className="absolute -top-4 -right-4 bg-white rounded-2xl p-4 shadow-2xl"
                                >
                                    <div className="text-2xl font-bold text-gray-800">{stories[activeIndex].year}</div>
                                </motion.div>
                            </div>

                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.2 }}
                                className="space-y-6"
                            >
                                <h3 className="text-4xl font-serif text-gray-800">{stories[activeIndex].title}</h3>
                                <p className="text-lg text-gray-600 leading-relaxed">{stories[activeIndex].description}</p>

                                {/* Progress Dots */}
                                <div className="flex gap-2">
                                    {stories.map((_, index) => (
                                        <motion.div
                                            key={index}
                                            className={`w-3 h-3 rounded-full transition-all duration-300 ${index === activeIndex
                                                    ? `bg-gradient-to-r ${stories[activeIndex].color} scale-125`
                                                    : 'bg-gray-300'
                                                }`}
                                            whileHover={{ scale: 1.2 }}
                                        />
                                    ))}
                                </div>
                            </motion.div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
}