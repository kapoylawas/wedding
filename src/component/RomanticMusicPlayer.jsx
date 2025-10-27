// RomanticMusicPlayer.jsx
function RomanticMusicPlayer() {
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);

    const songs = [
        { title: "Perfect - Ed Sheeran", duration: "4:23" },
        { title: "A Thousand Years - Christina Perri", duration: "4:45" },
        { title: "All of Me - John Legend", duration: "4:29" },
        { title: "Marry You - Bruno Mars", duration: "3:50" }
    ];

    return (
        <section className="py-20 bg-gradient-to-br from-pink-50 to-rose-100 relative overflow-hidden">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="max-w-2xl mx-auto text-center"
                >
                    <h2 className="text-5xl font-serif text-rose-800 mb-4">Playlist Romantis Kami</h2>
                    <p className="text-rose-600 text-xl mb-12">Dengarkan lagu-lagu spesial yang berarti bagi kami</p>

                    {/* Music Player */}
                    <motion.div
                        whileHover={{ scale: 1.02 }}
                        className="bg-white rounded-3xl p-8 shadow-2xl"
                    >
                        {/* Now Playing */}
                        <div className="flex items-center gap-6 mb-8">
                            <motion.div
                                animate={{ rotate: isPlaying ? 360 : 0 }}
                                transition={{ duration: 10, repeat: isPlaying ? Infinity : 0, ease: "linear" }}
                                className="w-20 h-20 bg-gradient-to-br from-rose-400 to-pink-500 rounded-full flex items-center justify-center"
                            >
                                <span className="text-white text-2xl">🎵</span>
                            </motion.div>
                            <div className="text-left flex-1">
                                <h3 className="text-2xl font-semibold text-gray-800">Perfect</h3>
                                <p className="text-gray-600">Ed Sheeran</p>
                            </div>
                            <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                onClick={() => setIsPlaying(!isPlaying)}
                                className="w-14 h-14 bg-rose-500 rounded-full flex items-center justify-center text-white shadow-lg"
                            >
                                {isPlaying ? '⏸️' : '▶️'}
                            </motion.button>
                        </div>

                        {/* Progress Bar */}
                        <div className="mb-6">
                            <div className="flex justify-between text-sm text-gray-600 mb-2">
                                <span>0:00</span>
                                <span>4:23</span>
                            </div>
                            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                                <motion.div
                                    animate={{ width: isPlaying ? '100%' : '0%' }}
                                    transition={{ duration: 263, ease: "linear" }}
                                    className="h-full bg-gradient-to-r from-rose-400 to-pink-500"
                                />
                            </div>
                        </div>

                        {/* Playlist */}
                        <div className="space-y-4">
                            {songs.map((song, index) => (
                                <motion.div
                                    key={index}
                                    whileHover={{ scale: 1.02, x: 10 }}
                                    className="flex items-center justify-between p-4 rounded-xl hover:bg-rose-50 cursor-pointer transition-colors"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 bg-rose-100 rounded-full flex items-center justify-center">
                                            <span className="text-rose-500 text-sm">{(index + 1).toString().padStart(2, '0')}</span>
                                        </div>
                                        <div>
                                            <h4 className="font-semibold text-gray-800">{song.title}</h4>
                                        </div>
                                    </div>
                                    <span className="text-gray-500">{song.duration}</span>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}