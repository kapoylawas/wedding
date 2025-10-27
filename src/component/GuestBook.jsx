// GuestBook.jsx
function GuestBook() {
    const [messages, setMessages] = useState([
        { id: 1, name: "Alicia & Brandon", message: "Selamat untuk kalian berdua! Semoga menjadi keluarga yang sakinah mawaddah warahmah ❤️", timestamp: "2 hours ago" },
        { id: 2, name: "Sophie Williams", message: "So happy for you both! Can't wait to celebrate this special day with you! 🎉", timestamp: "5 hours ago" },
        { id: 3, name: "Pak Budi & Keluarga", message: "Semoga pernikahan kalian diberkahi dan menjadi contoh keluarga yang harmonis. Amin! 🙏", timestamp: "1 day ago" }
    ]);

    const [newMessage, setNewMessage] = useState({ name: '', message: '' });

    const addMessage = (e) => {
        e.preventDefault();
        if (newMessage.name && newMessage.message) {
            const message = {
                id: messages.length + 1,
                name: newMessage.name,
                message: newMessage.message,
                timestamp: "Just now"
            };
            setMessages([message, ...messages]);
            setNewMessage({ name: '', message: '' });

            // Celebration effect
            setShowCelebration(true);
            setTimeout(() => setShowCelebration(false), 2000);
        }
    };

    const [showCelebration, setShowCelebration] = useState(false);

    return (
        <section className="py-20 bg-gradient-to-br from-amber-50 to-orange-50 relative overflow-hidden">
            {showCelebration && <Confetti />}

            <div className="container mx-auto px-6">
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="text-5xl font-serif text-center text-amber-800 mb-4"
                >
                    Buku Tamu Virtual
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-center text-amber-600 text-xl mb-12"
                >
                    Tinggalkan pesan dan doa untuk kami
                </motion.p>

                <div className="max-w-4xl mx-auto">
                    {/* Message Form */}
                    <motion.form
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        onSubmit={addMessage}
                        className="bg-white rounded-3xl p-8 shadow-2xl mb-12"
                    >
                        <div className="grid md:grid-cols-2 gap-6 mb-6">
                            <div>
                                <label className="block text-gray-700 mb-3 font-semibold">Nama Anda</label>
                                <input
                                    type="text"
                                    value={newMessage.name}
                                    onChange={(e) => setNewMessage({ ...newMessage, name: e.target.value })}
                                    className="w-full px-6 py-4 border-2 border-amber-200 rounded-2xl focus:border-amber-500 focus:ring-4 focus:ring-amber-200 transition-all duration-300"
                                    placeholder="Masukkan nama Anda"
                                />
                            </div>
                            <div className="flex items-end">
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    type="submit"
                                    className="w-full bg-gradient-to-r from-amber-500 to-orange-500 text-white py-4 rounded-2xl font-semibold text-lg shadow-lg"
                                >
                                    Kirim Pesan 💫
                                </motion.button>
                            </div>
                        </div>
                        <div>
                            <label className="block text-gray-700 mb-3 font-semibold">Pesan & Doa</label>
                            <textarea
                                value={newMessage.message}
                                onChange={(e) => setNewMessage({ ...newMessage, message: e.target.value })}
                                rows="3"
                                className="w-full px-6 py-4 border-2 border-amber-200 rounded-2xl focus:border-amber-500 focus:ring-4 focus:ring-amber-200 transition-all duration-300"
                                placeholder="Tulis pesan dan doa terbaik untuk kami..."
                            />
                        </div>
                    </motion.form>

                    {/* Messages List */}
                    <div className="space-y-6">
                        <AnimatePresence>
                            {messages.map((msg, index) => (
                                <motion.div
                                    key={msg.id}
                                    initial={{ opacity: 0, x: -50 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    whileHover={{ scale: 1.02 }}
                                    className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-amber-100"
                                >
                                    <div className="flex items-start gap-4">
                                        <div className="bg-gradient-to-br from-amber-400 to-orange-500 w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg">
                                            {msg.name.charAt(0)}
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex justify-between items-start mb-2">
                                                <h4 className="font-semibold text-gray-800">{msg.name}</h4>
                                                <span className="text-sm text-amber-600">{msg.timestamp}</span>
                                            </div>
                                            <p className="text-gray-600 leading-relaxed">{msg.message}</p>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </section>
    );
}