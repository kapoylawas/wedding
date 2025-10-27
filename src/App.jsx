import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Calendar, MapPin, Camera, Send, ChevronDown, Play, Volume2, VolumeX } from 'lucide-react';
import './App.css';

// Floating Hearts Background
function FloatingHearts() {
  const hearts = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    delay: Math.random() * 5,
    duration: 3 + Math.random() * 4
  }));

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          className="absolute text-rose-400/30 text-2xl"
          style={{ left: `${heart.x}%` }}
          initial={{ y: '100vh', opacity: 0 }}
          animate={{
            y: '-100vh',
            opacity: [0, 1, 0],
            scale: [0.8, 1.2, 0.8]
          }}
          transition={{
            duration: heart.duration,
            delay: heart.delay,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          ❤
        </motion.div>
      ))}
    </div>
  );
}

// Particle Confetti
function Confetti() {
  const particles = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    color: ['#fb7185', '#f472b6', '#e879f9', '#a78bfa'][Math.floor(Math.random() * 4)],
    size: Math.random() * 10 + 5
  }));

  return (
    <div className="fixed inset-0 pointer-events-none z-40">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full"
          style={{
            left: `${particle.x}%`,
            backgroundColor: particle.color,
            width: particle.size,
            height: particle.size
          }}
          initial={{ y: -50, opacity: 0, scale: 0 }}
          animate={{
            y: '100vh',
            opacity: [0, 1, 0],
            scale: [0, 1, 0],
            rotate: 360
          }}
          transition={{
            duration: 2 + Math.random() * 2,
            delay: Math.random() * 0.5,
            ease: "easeOut"
          }}
        />
      ))}
    </div>
  );
}

// Real-time Clock Component
function RealTimeClock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (date) => {
    return date.toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    });
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('id-ID', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass rounded-2xl p-6 text-center mb-8 max-w-md mx-auto"
    >
      <motion.div
        animate={{ scale: [1, 1.02, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="text-3xl md:text-4xl font-bold text-white font-mono mb-2 text-shadow"
      >
        {formatTime(time)}
      </motion.div>
      <div className="text-white/80 text-lg">{formatDate(time)}</div>
    </motion.div>
  );
}

// YouTube Music Player Component
function YouTubeMusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentSong, setCurrentSong] = useState(0);

  const songs = [
    {
      id: 'perfect',
      title: "Perfect - Ed Sheeran",
      youtubeId: "2Vv-BfVoq4g",
      duration: "4:23"
    },
    {
      id: 'thousand-years',
      title: "A Thousand Years - Christina Perri",
      youtubeId: "rtOvBOTyX00",
      duration: "4:45"
    }
  ];

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  const nextSong = () => {
    setCurrentSong((prev) => (prev + 1) % songs.length);
    setIsPlaying(true);
  };

  const prevSong = () => {
    setCurrentSong((prev) => (prev - 1 + songs.length) % songs.length);
    setIsPlaying(true);
  };

  return (
    <section className="py-20 bg-gradient-to-br from-purple-600 to-pink-600 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-serif text-center text-white mb-4 text-shadow"
        >
          Musik Romantis Kami
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-center text-white/80 text-lg md:text-xl mb-8"
        >
          Dengarkan lagu-lagu spesial yang berarti bagi hubungan kami
        </motion.p>

        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="glass rounded-3xl p-6 shadow-2xl"
          >
            {/* YouTube Player */}
            <div className="mb-6">
              <div className="aspect-video rounded-2xl overflow-hidden shadow-2xl">
                <iframe
                  width="100%"
                  height="100%"
                  src={`https://www.youtube.com/embed/${songs[currentSong].youtubeId}?autoplay=${isPlaying ? 1 : 0}&mute=${isMuted ? 1 : 0}&controls=0`}
                  title="YouTube video player"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-48 md:h-64"
                />
              </div>
            </div>

            {/* Music Controls */}
            <div className="space-y-4">
              <div className="text-center">
                <h3 className="text-xl md:text-2xl font-bold text-white mb-2 text-shadow">{songs[currentSong].title}</h3>
                <p className="text-white/70">Track {currentSong + 1} of {songs.length}</p>
              </div>

              <div className="flex items-center justify-center gap-4">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={prevSong}
                  className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
                >
                  ⏮
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={togglePlay}
                  className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-pink-600 shadow-lg hover:bg-rose-50 transition-colors"
                >
                  {isPlaying ? '⏸️' : '▶️'}
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={nextSong}
                  className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
                >
                  ⏭
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={toggleMute}
                  className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
                >
                  {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </motion.button>
              </div>

              {/* Playlist */}
              <div className="space-y-2">
                {songs.map((song, index) => (
                  <motion.div
                    key={song.id}
                    whileHover={{ scale: 1.02 }}
                    onClick={() => {
                      setCurrentSong(index);
                      setIsPlaying(true);
                    }}
                    className={`flex items-center justify-between p-3 rounded-xl cursor-pointer transition-all duration-300 ${index === currentSong
                      ? 'bg-white/20 backdrop-blur-sm border border-white/30'
                      : 'bg-white/10 hover:bg-white/15'
                      }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${index === currentSong ? 'bg-pink-500 text-white' : 'bg-white/20 text-white/70'
                        }`}>
                        <span className="text-sm font-semibold">
                          {index === currentSong ? '🎵' : (index + 1)}
                        </span>
                      </div>
                      <div>
                        <h4 className={`font-semibold text-sm md:text-base ${index === currentSong ? 'text-white' : 'text-white/80'
                          }`}>
                          {song.title}
                        </h4>
                      </div>
                    </div>
                    <span className={`text-sm ${index === currentSong ? 'text-pink-200' : 'text-white/60'
                      }`}>
                      {song.duration}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// Animated Hero Section
function HeroSection() {
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    setShowConfetti(true);
    const timer = setTimeout(() => setShowConfetti(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="min-h-screen bg-gradient-to-br from-rose-400 via-fuchsia-500 to-purple-600 flex items-center justify-center relative overflow-hidden">
      <FloatingHearts />
      {showConfetti && <Confetti />}

      <motion.div
        className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.1)_0%,transparent_50%)]"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3]
        }}
        transition={{ duration: 8, repeat: Infinity }}
      />

      <div className="text-center z-10 px-4 w-full max-w-6xl mx-auto">
        {/* Real-time Clock */}
        <RealTimeClock />

        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 100, delay: 0.5 }}
          className="mb-8"
        >
          <div className="w-24 h-24 md:w-32 md:h-32 mx-auto glass rounded-full flex items-center justify-center border-2 border-white/30">
            <Heart className="text-white w-12 h-12 md:w-16 md:h-16" fill="currentColor" />
          </div>
        </motion.div>

        <motion.h1
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8, type: "spring" }}
          className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 font-serif tracking-tight text-shadow"
        >
          Sangga <span className="text-yellow-300">&</span> Cahya
        </motion.h1>

        <motion.p
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="text-xl md:text-2xl lg:text-3xl text-white/90 mb-8 font-light text-shadow"
        >
          Akan Menikah • <span className="text-yellow-300">30 November 2025</span>
        </motion.p>

        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center px-4"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-rose-600 px-6 py-3 md:px-8 md:py-4 rounded-full font-semibold text-base md:text-lg shadow-2xl flex items-center gap-2 w-full sm:w-auto justify-center"
          >
            <Send className="w-4 h-4 md:w-5 md:h-5" />
            Konfirmasi Kehadiran
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="border-2 border-white text-white px-6 py-3 md:px-8 md:py-4 rounded-full font-semibold text-base md:text-lg glass hover:bg-white/10 transition-colors w-full sm:w-auto justify-center"
          >
            Lihat Gallery
          </motion.button>
        </motion.div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <ChevronDown className="text-white w-6 h-6 md:w-8 md:h-8" />
        </motion.div>
      </div>
    </section>
  );
}

// Animated Countdown
function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    // Tanggal pernikahan: 30 November 2025
    const weddingDate = new Date('2025-11-30T08:00:00').getTime();

    const updateCountdown = () => {
      const now = new Date().getTime();
      const difference = weddingDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000)
        });
      } else {
        // Jika sudah lewat tanggal pernikahan, set ke 0
        setTimeLeft({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0
        });
      }
    };

    updateCountdown();
    const timer = setInterval(updateCountdown, 1000);
    return () => clearInterval(timer);
  }, []);

  const TimeBox = ({ value, label }) => (
    <motion.div
      whileHover={{ scale: 1.05, y: -5 }}
      className="text-center"
    >
      <div className="glass rounded-2xl p-4 md:p-6 shadow-2xl">
        <motion.div
          key={value}
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-2xl md:text-4xl lg:text-5xl font-bold text-white font-mono text-shadow"
        >
          {value.toString().padStart(2, '0')}
        </motion.div>
        <div className="text-white/80 text-xs md:text-sm mt-2 uppercase tracking-wider">{label}</div>
      </div>
    </motion.div>
  );

  return (
    <section className="py-16 md:py-20 bg-gradient-to-b from-purple-600 to-fuchsia-600 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-white mb-4 text-shadow">Menghitung Hari Bahagia</h2>
          <p className="text-white/80 text-lg md:text-xl mb-8 md:mb-12">Sampai kita bertemu di hari spesial kami</p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-4xl mx-auto">
            <TimeBox value={timeLeft.days} label="Hari" />
            <TimeBox value={timeLeft.hours} label="Jam" />
            <TimeBox value={timeLeft.minutes} label="Menit" />
            <TimeBox value={timeLeft.seconds} label="Detik" />
          </div>

          {/* Pesan ketika countdown selesai */}
          {timeLeft.days === 0 && timeLeft.hours === 0 && timeLeft.minutes === 0 && timeLeft.seconds === 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mt-8"
            >
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 border border-white/30">
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">🎉 Hari Bahagia Telah Tiba! 🎉</h3>
                <p className="text-white/80 text-lg">Selamat datang di hari pernikahan Sangga & Cahya!</p>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}

// ProgressCountdown Component
function ProgressCountdown() {
  const weddingDate = new Date('2025-11-30T00:00:00').getTime();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const calculateProgress = () => {
      const startDate = new Date('2024-01-01T00:00:00').getTime();
      const totalDuration = weddingDate - startDate;
      const elapsed = Date.now() - startDate;

      if (elapsed >= totalDuration) {
        setProgress(100); // Jika sudah lewat tanggal, set 100%
      } else {
        const calculatedProgress = (elapsed / totalDuration) * 100;
        setProgress(Math.min(100, Math.max(0, calculatedProgress)));
      }
    };

    calculateProgress();
    const timer = setInterval(calculateProgress, 60000); // Update setiap menit
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-16 md:py-20 bg-gradient-to-br from-emerald-400 to-cyan-500 relative overflow-hidden">
      <div className="container mx-auto px-4 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-4xl lg:text-5xl font-serif text-white mb-8 text-shadow"
        >
          Progress Menuju Hari Bahagia
        </motion.h2>

        <div className="max-w-md mx-auto mb-8 md:mb-12">
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 100 }}
            className="relative w-48 h-48 md:w-64 md:h-64 mx-auto"
          >
            <svg className="w-full h-full" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="rgba(255,255,255,0.3)"
                strokeWidth="8"
              />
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
                className="text-white text-center text-shadow"
              >
                <div className="text-2xl md:text-3xl font-bold">{Math.round(progress)}%</div>
                <div className="text-sm">Completed</div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-4xl mx-auto">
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
              <div className={`w-12 h-12 md:w-16 md:h-16 rounded-2xl mx-auto mb-3 flex items-center justify-center ${item.completed
                ? 'bg-white text-emerald-600'
                : 'bg-white/20 text-white/60'
                }`}>
                {item.completed ? '✅' : '⏳'}
              </div>
              <div className={`font-semibold text-sm md:text-base ${item.completed ? 'text-white' : 'text-white/60'
                }`}>
                {item.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Progress Text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-8"
        >
          <p className="text-white/80 text-lg">
            {progress >= 100 ? (
              "🎉 Persiapan telah selesai! Sampai bertemu di hari bahagia!"
            ) : (
              `Masih ${Math.round(100 - progress)}% menuju hari bahagia kami`
            )}
          </p>
        </motion.div>
      </div>
    </section>
  );
}

// InteractiveTimeline Component
function InteractiveTimeline() {
  const [activeIndex, setActiveIndex] = useState(0);

  const stories = [
    {
      year: "2022",
      title: "Pertemuan Tak Terduga",
      description: "Kami bertemu secara tak sengaja di kampus. Sangga menumpahkan buku di hadapan Cahya, dan itulah awal cerita kami.",
      image: "https://images.unsplash.com/photo-1545235617-9465d2a55698?ixlib=rb-4.0.3",
      color: "from-blue-400 to-cyan-400"
    },
    {
      year: "2023",
      title: "Petualangan Pertama",
      description: "Liburan pertama kami ke Yogyakarta. Menyaksikan sunrise di Borobudur sambil berjanji untuk terus bersama.",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3",
      color: "from-orange-400 to-pink-400"
    }
  ];

  return (
    <section className="py-16 md:py-20 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-4xl lg:text-5xl font-serif text-center text-gray-800 mb-4"
        >
          Timeline Cinta Kami
        </motion.h2>

        <div className="max-w-6xl mx-auto">
          <div className="flex justify-center mb-8 md:mb-12">
            <div className="glass rounded-2xl p-2 shadow-xl">
              {stories.map((story, index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveIndex(index)}
                  className={`px-4 py-2 md:px-6 md:py-3 rounded-xl font-semibold transition-all duration-300 text-sm md:text-base ${activeIndex === index
                    ? `bg-gradient-to-r ${story.color} text-white shadow-lg`
                    : 'text-gray-600 hover:text-gray-900'
                    }`}
                >
                  {story.year}
                </motion.button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="grid md:grid-cols-2 gap-8 items-center"
            >
              <div className="relative">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="relative rounded-3xl overflow-hidden shadow-2xl"
                >
                  <img
                    src={stories[activeIndex].image}
                    alt={stories[activeIndex].title}
                    className="w-full h-64 md:h-96 object-cover"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${stories[activeIndex].color} opacity-20`} />
                </motion.div>

                <motion.div
                  animate={{
                    y: [0, -10, 0],
                    rotate: [0, 5, 0]
                  }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="absolute -top-2 -right-2 md:-top-4 md:-right-4 bg-white rounded-2xl p-3 md:p-4 shadow-2xl"
                >
                  <div className="text-lg md:text-2xl font-bold text-gray-800">{stories[activeIndex].year}</div>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="space-y-4 md:space-y-6"
              >
                <h3 className="text-2xl md:text-3xl lg:text-4xl font-serif text-gray-800">{stories[activeIndex].title}</h3>
                <p className="text-base md:text-lg text-gray-600 leading-relaxed">{stories[activeIndex].description}</p>

                <div className="flex gap-2">
                  {stories.map((_, index) => (
                    <motion.div
                      key={index}
                      className={`w-2 h-2 md:w-3 md:h-3 rounded-full transition-all duration-300 ${index === activeIndex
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

// Animated Love Story
function OurStory() {
  const milestones = [
    {
      year: "2022",
      title: "Pertemuan Pertama",
      description: "Kami bertemu di perpustakaan kampus. Mata kami bertemu saat mengambil buku yang sama, dan sejak saat itu kami tahu ada sesuatu yang spesial.",
      emoji: "📚"
    },
    {
      year: "2023",
      title: "Kencan Pertama",
      description: "Berjalan-jalan di Malioboro saat malam hari, tertawa dan berbagi mimpi untuk masa depan bersama.",
      emoji: "🌃"
    }
  ];

  return (
    <section className="py-16 md:py-20 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-4xl lg:text-5xl font-serif text-center text-rose-800 mb-8 md:mb-16"
        >
          Perjalanan Cinta Kami
        </motion.h2>

        <div className="max-w-6xl mx-auto">
          {milestones.map((milestone, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.2 }}
              className={`flex flex-col md:flex-row items-center mb-12 md:mb-16 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
            >
              <div className="flex-1 p-4 md:p-8">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="bg-gradient-to-br from-rose-500 to-purple-600 text-white p-6 md:p-8 rounded-3xl shadow-2xl"
                >
                  <div className="text-4xl md:text-6xl mb-4">{milestone.emoji}</div>
                  <div className="text-2xl md:text-3xl font-bold mb-2">{milestone.year}</div>
                  <h3 className="text-xl md:text-2xl font-serif mb-4">{milestone.title}</h3>
                  <p className="text-white/90 leading-relaxed text-sm md:text-base">{milestone.description}</p>
                </motion.div>
              </div>

              <div className="flex-1 relative">
                {index < milestones.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 left-1/2 w-1 h-32 bg-gradient-to-b from-rose-400 to-purple-500 transform -translate-x-1/2 z-0" />
                )}
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="relative z-10 w-32 h-32 md:w-48 md:h-48 mx-auto bg-gradient-to-br from-rose-400 to-purple-500 rounded-full flex items-center justify-center text-white text-4xl md:text-6xl shadow-2xl my-4 md:my-0"
                >
                  {milestone.emoji}
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Animated Wedding Details
function WeddingDetails() {
  const events = [
    {
      icon: <Calendar className="w-6 h-6 md:w-8 md:h-8" />,
      title: "Akad Nikah",
      date: "30 November 2025",
      time: "08:00 - 10:00 WIB",
      location: "Masjid Agung Al-Azhar",
      address: "Jl. Sisingamangaraja, Kebayoran Baru, Jakarta Selatan",
      color: "from-rose-500 to-pink-600"
    },
    {
      icon: <MapPin className="w-6 h-6 md:w-8 md:h-8" />,
      title: "Resepsi Pernikahan",
      date: "1 Desember 2025",
      time: "18:00 - 21:00 WIB",
      location: "Grand Ballroom Hotel Mulia",
      address: "Jl. Asia Afrika, Senayan, Jakarta Pusat",
      color: "from-purple-500 to-indigo-600"
    }
  ];

  return (
    <section className="py-16 md:py-20 bg-gradient-to-br from-gray-900 to-purple-900 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-4xl lg:text-5xl font-serif text-center text-white mb-8 md:mb-16 text-shadow"
        >
          Detail Acara
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-6 md:gap-8 max-w-6xl mx-auto">
          {events.map((event, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ scale: 1.02, y: -5 }}
              className={`bg-gradient-to-br ${event.color} rounded-3xl p-6 md:p-8 text-white shadow-2xl relative overflow-hidden`}
            >
              <div className="absolute top-0 right-0 w-24 h-24 md:w-32 md:h-32 bg-white/10 rounded-full -translate-y-12 translate-x-12"></div>
              <div className="absolute bottom-0 left-0 w-16 h-16 md:w-24 md:h-24 bg-white/10 rounded-full translate-y-8 -translate-x-8"></div>

              <div className="relative z-10">
                <div className="flex items-center gap-3 md:gap-4 mb-4 md:mb-6">
                  <div className="glass p-2 md:p-3 rounded-2xl">
                    {event.icon}
                  </div>
                  <h3 className="text-xl md:text-2xl lg:text-3xl font-serif">{event.title}</h3>
                </div>

                <div className="space-y-2 md:space-y-3 text-white/90 text-sm md:text-base">
                  <div className="flex items-center gap-2 md:gap-3">
                    <Calendar className="w-4 h-4 md:w-5 md:h-5" />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center gap-2 md:gap-3">
                    <Play className="w-4 h-4 md:w-5 md:h-5" />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center gap-2 md:gap-3">
                    <MapPin className="w-4 h-4 md:w-5 md:h-5" />
                    <span>{event.location}</span>
                  </div>
                  <div className="text-white/70 text-xs md:text-sm ml-6 md:ml-8">{event.address}</div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="mt-4 md:mt-6 glass border border-white/30 px-4 py-2 md:px-6 md:py-3 rounded-full hover:bg-white/30 transition-colors text-sm md:text-base"
                >
                  Simpan Lokasi
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// InteractiveGallery Component
function InteractiveGallery() {
  const [filter, setFilter] = useState('all');
  const [selectedImage, setSelectedImage] = useState(null);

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
    }
  ];

  const filteredGalleries = filter === 'all'
    ? galleries
    : galleries.filter(item => item.category === filter);

  return (
    <section className="py-16 md:py-20 bg-gradient-to-br from-slate-900 to-purple-900 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-4xl lg:text-5xl font-serif text-center text-white mb-4 text-shadow"
        >
          Gallery Interaktif
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 md:gap-4 mb-8 md:mb-12"
        >
          {['all', 'prewedding', 'engagement'].map((cat) => (
            <motion.button
              key={cat}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 md:px-6 md:py-3 rounded-full font-semibold capitalize transition-all duration-300 text-sm md:text-base ${filter === cat
                ? 'bg-white text-purple-600 shadow-lg'
                : 'glass text-white/80 hover:bg-white/20'
                }`}
            >
              {cat === 'all' ? 'Semua' : cat}
            </motion.button>
          ))}
        </motion.div>

        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4 md:gap-6 max-w-4xl mx-auto"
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
                  transition: { duration: 0.3 }
                }}
                className="group relative cursor-pointer"
                onClick={() => setSelectedImage(item)}
              >
                <div className="aspect-square overflow-hidden rounded-2xl shadow-2xl">
                  <motion.img
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />

                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4 md:p-6">
                    <div className="text-white">
                      <h3 className="text-lg md:text-xl font-semibold mb-2">{item.title}</h3>
                      <div className="flex items-center gap-2">
                        <Heart className="w-4 h-4" fill="currentColor" />
                        <span className="text-sm md:text-base">{item.likes} likes</span>
                      </div>
                    </div>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                    className="absolute top-3 right-3 glass rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  >
                    <Heart className="w-4 h-4 md:w-5 md:h-5 text-white" />
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <AnimatePresence>
          {selectedImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedImage(null)}
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                className="relative max-w-4xl max-h-full"
              >
                <img
                  src={selectedImage.image}
                  alt={selectedImage.title}
                  className="rounded-2xl shadow-2xl max-w-full max-h-full object-contain"
                />
                <button
                  onClick={() => setSelectedImage(null)}
                  className="absolute top-2 right-2 md:top-4 md:right-4 text-white text-xl md:text-2xl bg-black/50 rounded-full w-8 h-8 md:w-10 md:h-10 flex items-center justify-center"
                >
                  ×
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

// GuestBook Component
function GuestBook() {
  const [messages, setMessages] = useState([
    { id: 1, name: "Keluarga Besar", message: "Selamat untuk kalian berdua! Semoga menjadi keluarga yang sakinah mawaddah warahmah ❤️", timestamp: "2 hours ago" },
    { id: 2, name: "Sahabat Kampus", message: "So happy for you both! Can't wait to celebrate this special day with you! 🎉", timestamp: "5 hours ago" }
  ]);

  const [newMessage, setNewMessage] = useState({ name: '', message: '' });
  const [showCelebration, setShowCelebration] = useState(false);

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

      setShowCelebration(true);
      setTimeout(() => setShowCelebration(false), 2000);
    }
  };

  return (
    <section className="py-16 md:py-20 bg-gradient-to-br from-amber-50 to-orange-50 relative overflow-hidden">
      {showCelebration && <Confetti />}

      <div className="container mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-4xl lg:text-5xl font-serif text-center text-amber-800 mb-4"
        >
          Buku Tamu Virtual
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-center text-amber-600 text-lg md:text-xl mb-8 md:mb-12"
        >
          Tinggalkan pesan dan doa untuk kami
        </motion.p>

        <div className="max-w-4xl mx-auto">
          <motion.form
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            onSubmit={addMessage}
            className="bg-white rounded-3xl p-6 md:p-8 shadow-2xl mb-8 md:mb-12"
          >
            <div className="grid md:grid-cols-2 gap-4 md:gap-6 mb-4 md:mb-6">
              <div>
                <label className="block text-gray-700 mb-2 md:mb-3 font-semibold text-sm md:text-base">Nama Anda</label>
                <input
                  type="text"
                  value={newMessage.name}
                  onChange={(e) => setNewMessage({ ...newMessage, name: e.target.value })}
                  className="w-full px-4 py-3 md:px-6 md:py-4 border-2 border-amber-200 rounded-2xl focus:border-amber-500 focus:ring-4 focus:ring-amber-200 transition-all duration-300 text-sm md:text-base"
                  placeholder="Masukkan nama Anda"
                />
              </div>
              <div className="flex items-end">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  type="submit"
                  className="w-full bg-gradient-to-r from-amber-500 to-orange-500 text-white py-3 md:py-4 rounded-2xl font-semibold text-base md:text-lg shadow-lg"
                >
                  Kirim Pesan 💫
                </motion.button>
              </div>
            </div>
            <div>
              <label className="block text-gray-700 mb-2 md:mb-3 font-semibold text-sm md:text-base">Pesan & Doa</label>
              <textarea
                value={newMessage.message}
                onChange={(e) => setNewMessage({ ...newMessage, message: e.target.value })}
                rows="3"
                className="w-full px-4 py-3 md:px-6 md:py-4 border-2 border-amber-200 rounded-2xl focus:border-amber-500 focus:ring-4 focus:ring-amber-200 transition-all duration-300 text-sm md:text-base"
                placeholder="Tulis pesan dan doa terbaik untuk kami..."
              />
            </div>
          </motion.form>

          <div className="space-y-4">
            <AnimatePresence>
              {messages.map((msg, index) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                  className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 md:p-6 shadow-lg border border-amber-100"
                >
                  <div className="flex items-start gap-3 md:gap-4">
                    <div className="bg-gradient-to-br from-amber-400 to-orange-500 w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center text-white font-bold text-base md:text-lg">
                      {msg.name.charAt(0)}
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-semibold text-gray-800 text-sm md:text-base">{msg.name}</h4>
                        <span className="text-xs md:text-sm text-amber-600">{msg.timestamp}</span>
                      </div>
                      <p className="text-gray-600 leading-relaxed text-sm md:text-base">{msg.message}</p>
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

// Animated RSVP Form
function RSVPSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    guests: 1,
    attendance: 'yes',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  if (isSubmitted) {
    return (
      <section className="py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="bg-gradient-to-br from-green-400 to-emerald-600 text-white p-8 md:p-12 rounded-3xl shadow-2xl max-w-2xl mx-auto"
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 0.5 }}
              className="text-4xl md:text-6xl mb-4"
            >
              ✅
            </motion.div>
            <h3 className="text-2xl md:text-3xl lg:text-4xl font-serif mb-4">Terima Kasih!</h3>
            <p className="text-lg md:text-xl text-white/90">
              Konfirmasi kehadiran Anda telah berhasil dikirim. Kami tidak sabar untuk bertemu dengan Anda!
            </p>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 md:py-20 bg-gradient-to-br from-rose-50 to-purple-50 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-4xl lg:text-5xl font-serif text-center text-rose-800 mb-4"
        >
          Konfirmasi Kehadiran
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-center text-rose-600 text-lg md:text-xl mb-8 md:mb-12"
        >
          Mohon konfirmasi kehadiran Anda sebelum 15 November 2025
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="max-w-2xl mx-auto"
        >
          <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
            <div className="grid md:grid-cols-2 gap-4 md:gap-6">
              <motion.div whileHover={{ scale: 1.02 }}>
                <label className="block text-gray-700 mb-2 md:mb-3 font-semibold text-sm md:text-base">Nama Lengkap</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 md:px-6 md:py-4 border-2 border-gray-200 rounded-2xl focus:border-rose-500 focus:ring-4 focus:ring-rose-200 transition-all duration-300 text-sm md:text-base"
                  placeholder="Masukkan nama lengkap"
                />
              </motion.div>

              <motion.div whileHover={{ scale: 1.02 }}>
                <label className="block text-gray-700 mb-2 md:mb-3 font-semibold text-sm md:text-base">Email</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 md:px-6 md:py-4 border-2 border-gray-200 rounded-2xl focus:border-rose-500 focus:ring-4 focus:ring-rose-200 transition-all duration-300 text-sm md:text-base"
                  placeholder="Masukkan email"
                />
              </motion.div>
            </div>

            <div className="grid md:grid-cols-2 gap-4 md:gap-6">
              <motion.div whileHover={{ scale: 1.02 }}>
                <label className="block text-gray-700 mb-2 md:mb-3 font-semibold text-sm md:text-base">Jumlah Tamu</label>
                <select
                  value={formData.guests}
                  onChange={(e) => setFormData({ ...formData, guests: parseInt(e.target.value) })}
                  className="w-full px-4 py-3 md:px-6 md:py-4 border-2 border-gray-200 rounded-2xl focus:border-rose-500 focus:ring-4 focus:ring-rose-200 transition-all duration-300 text-sm md:text-base"
                >
                  {[1, 2, 3, 4, 5].map(num => (
                    <option key={num} value={num}>{num} Orang</option>
                  ))}
                </select>
              </motion.div>

              <motion.div whileHover={{ scale: 1.02 }}>
                <label className="block text-gray-700 mb-2 md:mb-3 font-semibold text-sm md:text-base">Konfirmasi</label>
                <select
                  value={formData.attendance}
                  onChange={(e) => setFormData({ ...formData, attendance: e.target.value })}
                  className="w-full px-4 py-3 md:px-6 md:py-4 border-2 border-gray-200 rounded-2xl focus:border-rose-500 focus:ring-4 focus:ring-rose-200 transition-all duration-300 text-sm md:text-base"
                >
                  <option value="yes">Akan Hadir</option>
                  <option value="no">Tidak Hadir</option>
                </select>
              </motion.div>
            </div>

            <motion.div whileHover={{ scale: 1.02 }}>
              <label className="block text-gray-700 mb-2 md:mb-3 font-semibold text-sm md:text-base">Pesan untuk Kami</label>
              <textarea
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                rows="4"
                className="w-full px-4 py-3 md:px-6 md:py-4 border-2 border-gray-200 rounded-2xl focus:border-rose-500 focus:ring-4 focus:ring-rose-200 transition-all duration-300 text-sm md:text-base"
                placeholder="Tulis pesan dan doa untuk kami..."
              />
            </motion.div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full bg-gradient-to-r from-rose-500 to-purple-600 text-white py-4 md:py-5 rounded-2xl font-semibold text-base md:text-lg shadow-2xl hover:shadow-3xl transition-all duration-300"
            >
              <Send className="w-4 h-4 md:w-5 md:h-5 inline mr-2" />
              Konfirmasi Kehadiran
            </motion.button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}

// Animated Footer
function Footer() {
  return (
    <footer className="bg-gradient-to-br from-gray-900 to-purple-900 text-white py-12 md:py-16 relative overflow-hidden">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="container mx-auto px-4 text-center relative z-10"
      >
        <motion.h3
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 100 }}
          className="text-2xl md:text-3xl lg:text-4xl font-serif mb-4 md:mb-6"
        >
          Sangga & Cahya
        </motion.h3>

        <motion.p
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-lg md:text-xl lg:text-2xl text-rose-300 mb-6 md:mb-8"
        >
          30 November & 1 Desember 2025
        </motion.p>

        <motion.p
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-white/80 max-w-2xl mx-auto leading-relaxed italic mb-6 md:mb-8 text-sm md:text-base"
        >
          "Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu isteri-isteri dari jenismu sendiri,
          supaya kamu cenderung dan merasa tenteram kepadanya, dan dijadikan-Nya diantaramu rasa kasih dan sayang."
        </motion.p>

        <motion.p
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-rose-300 text-sm md:text-base"
        >
          - QS. Ar-Rum: 21 -
        </motion.p>
      </motion.div>
    </footer>
  );
}

// Main App Component
function App() {
  return (
    <div className="App">
      <HeroSection />
      <CountdownTimer />
      <ProgressCountdown />
      <InteractiveTimeline />
      <OurStory />
      <WeddingDetails />
      <InteractiveGallery />
      <YouTubeMusicPlayer />
      <GuestBook />
      <RSVPSection />
      <Footer />
    </div>
  );
}

export default App;