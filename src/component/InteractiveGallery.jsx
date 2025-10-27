// InteractiveGallery.jsx
function InteractiveGallery() {
    const [filter, setFilter] = useState('all');

    const galleries = [
        {
            id: 1,
            category: 'prewedding',
            image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?ixlib=rb-4.0.3',
            title: 'Sunset Moment',
            likes: 142
        },
        {
            id: 2,
            category: 'engagement',
            image: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?ixlib=rb-4.0.3',
            title: 'The Proposal',
            likes: 89
        },
        {
            id: 3,
            category: 'travel',
            image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3',
            title: 'Bali Memories',
            likes: 76
        },
        {
            id: 4,
            category: 'prewedding',
            image: 'https://images.unsplash.com/photo-1465495976277-4387d4b0e4a6?ixlib=rb-4.0.3',
            title: 'Urban Love',
            likes: 118
        }
    ];

    const filteredGalleries = filter === 'all'
        ? galleries
        : galleries.filter(item => item.category === filter);

    return (
        <section className="py-20 bg-gradient-to-br from-slate-900 to-purple-900 relative overflow-hidden">
            <div className="container mx-auto px-6">
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="text-5xl font-serif text-center text-white mb-4"
                >
                    Gallery Interaktif
                </motion.h2>

                {/* Filter Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="flex flex-wrap justify-center gap-4 mb-12"
                >
                    {['all', 'prewedding', 'engagement', 'travel'].map((cat) => (
                        <motion.button
                            key={cat}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setFilter(cat)}
                            className={`px-6 py-3 rounded-full font-semibold capitalize transition-all duration-300 ${filter === cat
                                    ? 'bg-white text-purple-600 shadow-lg'
                                    : 'bg-white/10 text-white/80 backdrop-blur-sm hover:bg-white/20'
                                }`}
                        >
                            {cat === 'all' ? 'Semua' : cat}
                        </motion.button>
                    ))}
                </motion.div>

                {/* Gallery Grid */}
                <motion.div
                    layout
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto"
                >
                    <AnimatePresence>
                        {filteredGalleries.map((item, index) => (
                            <motion.div
                                key={item.id}
                                layout
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.8 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                whileHover={{
                                    scale: 1.05,
                                    rotateY: 10,
                                    transition: { duration: 0.3 }
                                }}
                                className="group relative cursor-pointer"
                            >
                                <div className="aspect-square overflow-hidden rounded-2xl shadow-2xl">
                                    <motion.img
                                        whileHover={{ scale: 1.1 }}
                                        transition={{ duration: 0.5 }}
                                        src={item.image}
                                        alt={item.title}
                                        className="w-full h-full object-cover"
                                    />

                                    {/* Overlay */}
                                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                                        <div className="text-white">
                                            <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                                            <div className="flex items-center gap-2">
                                                <Heart className="w-4 h-4" fill="currentColor" />
                                                <span>{item.likes} likes</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Floating Like Button */}
                                    <motion.button
                                        whileHover={{ scale: 1.2 }}
                                        whileTap={{ scale: 0.9 }}
                                        className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                                    >
                                        <Heart className="w-5 h-5 text-white" />
                                    </motion.button>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
        </section>
    );
}