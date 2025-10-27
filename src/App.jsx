import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Calendar, MapPin, Send, ChevronDown, Music, Clock, Users, Star, Sparkles } from 'lucide-react';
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
    <div className="floating-hearts">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          className="heart"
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

// Confetti Effect
function Confetti() {
  const particles = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    color: ['#fb7185', '#f472b6', '#e879f9', '#a78bfa'][Math.floor(Math.random() * 4)],
    size: Math.random() * 10 + 5
  }));

  return (
    <div className="confetti-container">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="confetti-particle"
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

// Real-time Clock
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
      className="clock-container"
    >
      <motion.div
        animate={{ scale: [1, 1.02, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="clock-time"
      >
        {formatTime(time)}
      </motion.div>
      <div className="clock-date">{formatDate(time)}</div>
    </motion.div>
  );
}

// Hero Section
function HeroSection() {
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    setShowConfetti(true);
    const timer = setTimeout(() => setShowConfetti(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="hero-section">
      <FloatingHearts />
      {showConfetti && <Confetti />}

      <div className="hero-background-animation" />

      <div className="hero-content">
        <RealTimeClock />

        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 100, delay: 0.5 }}
          className="hero-heart"
        >
          <div className="heart-icon">
            <Heart className="heart-svg" fill="currentColor" />
          </div>
        </motion.div>

        <motion.h1
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8, type: "spring" }}
          className="hero-title"
        >
          Sangga <span className="heart-ampersand">&</span> Cahya
        </motion.h1>

        <motion.p
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="hero-subtitle"
        >
          Akan Menikah • <span className="wedding-date">30 November 2025</span>
        </motion.p>

        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="hero-buttons"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-primary"
          >
            <Send className="btn-icon" />
            Konfirmasi Kehadiran
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-secondary"
          >
            Lihat Gallery
          </motion.button>
        </motion.div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="scroll-indicator"
        >
          <ChevronDown className="scroll-icon" />
        </motion.div>
      </div>
    </section>
  );
}

// Countdown Timer
function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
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
      }
    };

    updateCountdown();
    const timer = setInterval(updateCountdown, 1000);
    return () => clearInterval(timer);
  }, []);

  const TimeBox = ({ value, label }) => (
    <motion.div
      whileHover={{ scale: 1.05, y: -5 }}
      className="time-box"
    >
      <div className="time-box-inner">
        <motion.div
          key={value}
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="time-value"
        >
          {value.toString().padStart(2, '0')}
        </motion.div>
        <div className="time-label">{label}</div>
      </div>
    </motion.div>
  );

  return (
    <section className="countdown-section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="countdown-content"
        >
          <div className="section-icon">
            <Clock className="icon" />
          </div>
          <h2 className="section-title">Menghitung Hari Bahagia</h2>
          <p className="section-subtitle">Sampai kita bertemu di hari spesial kami</p>

          <div className="countdown-grid">
            <TimeBox value={timeLeft.days} label="Hari" />
            <TimeBox value={timeLeft.hours} label="Jam" />
            <TimeBox value={timeLeft.minutes} label="Menit" />
            <TimeBox value={timeLeft.seconds} label="Detik" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// Progress Countdown
function ProgressCountdown() {
  const weddingDate = new Date('2025-11-30T00:00:00').getTime();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const calculateProgress = () => {
      const startDate = new Date('2024-01-01T00:00:00').getTime();
      const totalDuration = weddingDate - startDate;
      const elapsed = Date.now() - startDate;

      if (elapsed >= totalDuration) {
        setProgress(100);
      } else {
        const calculatedProgress = (elapsed / totalDuration) * 100;
        setProgress(Math.min(100, Math.max(0, calculatedProgress)));
      }
    };

    calculateProgress();
    const timer = setInterval(calculateProgress, 60000);
    return () => clearInterval(timer);
  }, []);

  const milestones = [
    { label: 'Venue Booked', completed: true, icon: '🏛️' },
    { label: 'Guest List', completed: true, icon: '📋' },
    { label: 'Catering', completed: false, icon: '🍽️' },
    { label: 'Final Preparation', completed: false, icon: '🎀' }
  ];

  return (
    <section className="progress-section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="progress-content"
        >
          <div className="section-icon">
            <Users className="icon" />
          </div>
          <h2 className="section-title">Progress Menuju Hari Bahagia</h2>

          <div className="progress-circle-container">
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 100 }}
              className="progress-circle-wrapper"
            >
              <svg className="progress-circle" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  className="progress-bg"
                />
                <motion.circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  className="progress-fill"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: progress / 100 }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  transform="rotate(-90 50 50)"
                />
              </svg>

              <div className="progress-text">
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="progress-percent"
                >
                  {Math.round(progress)}%
                </motion.div>
                <div className="progress-label">Completed</div>
              </div>
            </motion.div>
          </div>

          <div className="milestones-grid">
            {milestones.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="milestone-item"
              >
                <motion.div
                  whileHover={{ scale: 1.1, y: -5 }}
                  className={`milestone-icon ${item.completed ? 'completed' : 'pending'}`}
                >
                  {item.icon}
                </motion.div>
                <div className={`milestone-label ${item.completed ? 'completed' : 'pending'}`}>
                  {item.label}
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="progress-message"
          >
            <p>
              {progress >= 100 ? (
                "🎉 Persiapan telah selesai! Sampai bertemu di hari bahagia!"
              ) : (
                `Masih ${Math.round(100 - progress)}% menuju hari bahagia kami`
              )}
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

// Interactive Timeline
function InteractiveTimeline() {
  const [activeIndex, setActiveIndex] = useState(0);

  const stories = [
    {
      year: "2022",
      title: "Pertemuan Tak Terduga",
      description: "Kami bertemu secara tak sengaja di kampus. Sangga menumpahkan buku di hadapan Cahya, dan itulah awal cerita indah kami dimulai dengan senyuman dan sedikit malu.",
      image: "https://images.unsplash.com/photo-1545235617-9465d2a55698?ixlib=rb-4.0.3&w=800",
      color: "blue"
    },
    {
      year: "2023",
      title: "Petualangan Pertama",
      description: "Liburan pertama kami ke Yogyakarta. Menyaksikan sunrise di Borobudur sambil berjanji untuk terus bersama dan membangun masa depan yang penuh cinta.",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&w=800",
      color: "orange"
    },
    {
      year: "2024",
      title: "Momen Spesial",
      description: "Di bawah langit berbintang, Sangga melamar Cahya dengan hati penuh cinta. Momen yang takkan pernah terlupakan seumur hidup kami.",
      image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?ixlib=rb-4.0.3&w=800",
      color: "purple"
    }
  ];

  return (
    <section className="timeline-section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="section-header"
        >
          <div className="section-icon">
            <Star className="icon" />
          </div>
          <h2 className="section-title">Timeline Cinta Kami</h2>
          <p className="section-subtitle">Setiap momen berharga dalam perjalanan cinta kami yang penuh makna</p>
        </motion.div>

        <div className="timeline-content">
          <div className="timeline-navigation">
            {stories.map((story, index) => (
              <motion.button
                key={index}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveIndex(index)}
                className={`timeline-nav-btn ${activeIndex === index ? 'active' : ''}`}
                data-color={story.color}
              >
                {story.year}
              </motion.button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="timeline-story"
            >
              <div className="story-image">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="image-container"
                >
                  <img
                    src={stories[activeIndex].image}
                    alt={stories[activeIndex].title}
                  />
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 4, repeat: Infinity }}
                    className="year-badge"
                  >
                    {stories[activeIndex].year}
                  </motion.div>
                </motion.div>
              </div>

              <div className="story-content">
                <span className="story-year">{stories[activeIndex].year}</span>
                <h3 className="story-title">{stories[activeIndex].title}</h3>
                <p className="story-description">{stories[activeIndex].description}</p>

                <div className="story-dots">
                  {stories.map((_, index) => (
                    <motion.div
                      key={index}
                      className={`story-dot ${index === activeIndex ? 'active' : ''}`}
                      whileHover={{ scale: 1.2 }}
                      onClick={() => setActiveIndex(index)}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

// Our Story
function OurStory() {
  const milestones = [
    {
      year: "2022",
      title: "Pertemuan Pertama",
      description: "Kami bertemu di perpustakaan kampus. Mata kami bertemu saat mengambil buku yang sama tentang seni dan arsitektur.",
      emoji: "📚",
      color: "blue"
    },
    {
      year: "2023",
      title: "Kencan Pertama",
      description: "Berjalan-jalan di Malioboro saat malam hari, berbagi cerita dan impian sambil menikmati street food.",
      emoji: "🌃",
      color: "purple"
    },
    {
      year: "2024",
      title: "Momen Lamaran",
      description: "Di bawah langit berbintang di Pantai Parangtritis, Sangga melamar Cahya dengan cincin dan janji setia.",
      emoji: "💍",
      color: "pink"
    }
  ];

  return (
    <section className="story-section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="section-header"
        >
          <div className="section-icon">
            <Sparkles className="icon" />
          </div>
          <h2 className="section-title">Perjalanan Cinta Kami</h2>
          <p className="section-subtitle">Setiap bab dalam kisah kami ditulis dengan tinta cinta dan tawa bahagia</p>
        </motion.div>

        <div className="milestones-container">
          {milestones.map((milestone, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.2, duration: 0.8 }}
              className={`milestone ${index % 2 === 0 ? 'left' : 'right'}`}
            >
              <div className="milestone-content">
                <motion.div
                  whileHover={{ scale: 1.02, y: -5 }}
                  className={`milestone-card color-${milestone.color}`}
                >
                  <div className="milestone-emoji">{milestone.emoji}</div>
                  <div className="milestone-year">{milestone.year}</div>
                  <h3 className="milestone-title">{milestone.title}</h3>
                  <p className="milestone-description">{milestone.description}</p>
                </motion.div>
              </div>

              <div className="milestone-connector">
                {index < milestones.length - 1 && (
                  <motion.div
                    initial={{ scaleY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    transition={{ delay: index * 0.2 + 0.5, duration: 0.8 }}
                    className="connector-line"
                  />
                )}

                <motion.div
                  whileHover={{ scale: 1.2, rotate: 360 }}
                  transition={{ duration: 0.5 }}
                  className="milestone-circle"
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

// Wedding Details
function WeddingDetails() {
  const events = [
    {
      icon: <Calendar className="icon" />,
      title: "Akad Nikah",
      date: "30 November 2025",
      time: "08:00 - 10:00 WIB",
      location: "Masjid Agung Al-Azhar",
      address: "Jl. Sisingamangaraja, Kebayoran Baru, Jakarta Selatan",
      color: "pink"
    },
    {
      icon: <MapPin className="icon" />,
      title: "Resepsi Pernikahan",
      date: "1 Desember 2025",
      time: "18:00 - 21:00 WIB",
      location: "Grand Ballroom Hotel Mulia",
      address: "Jl. Asia Afrika, Senayan, Jakarta Pusat",
      color: "purple"
    }
  ];

  return (
    <section className="details-section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="section-header"
        >
          <div className="section-icon">
            <MapPin className="icon" />
          </div>
          <h2 className="section-title">Detail Acara</h2>
          <p className="section-subtitle">Simpan tanggalnya dan bergabunglah dengan kami dalam merayakan cinta</p>
        </motion.div>

        <div className="events-grid">
          {events.map((event, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ scale: 1.02, y: -5 }}
              className={`event-card color-${event.color}`}
            >
              <div className="event-background-elements" />

              <div className="event-content">
                <div className="event-header">
                  <div className="event-icon">
                    {event.icon}
                  </div>
                  <h3 className="event-title">{event.title}</h3>
                </div>

                <div className="event-details">
                  <div className="detail-item">
                    <Calendar className="detail-icon" />
                    <div>
                      <div className="detail-value">{event.date}</div>
                      <div className="detail-label">{event.time}</div>
                    </div>
                  </div>

                  <div className="detail-item">
                    <MapPin className="detail-icon" />
                    <div>
                      <div className="detail-value">{event.location}</div>
                      <div className="detail-label">{event.address}</div>
                    </div>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="event-button"
                >
                  <MapPin className="button-icon" />
                  Simpan Lokasi di Google Maps
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Music Player
function YouTubeMusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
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

  return (
    <section className="music-section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="section-header"
        >
          <div className="section-icon">
            <Music className="icon" />
          </div>
          <h2 className="section-title">Musik Romantis Kami</h2>
          <p className="section-subtitle">Dengarkan lagu-lagu spesial yang memiliki makna mendalam dalam perjalanan cinta kami</p>
        </motion.div>

        <div className="music-player">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="player-container"
          >
            <div className="youtube-player">
              <iframe
                width="100%"
                height="100%"
                src={`https://www.youtube.com/embed/${songs[currentSong].youtubeId}?autoplay=${isPlaying ? 1 : 0}&controls=0`}
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            <div className="player-controls">
              <div className="song-info">
                <h3 className="song-title">{songs[currentSong].title}</h3>
                <p className="song-track">Track {currentSong + 1} of {songs.length}</p>
              </div>

              <div className="control-buttons">
                <motion.button
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setCurrentSong((prev) => (prev - 1 + songs.length) % songs.length)}
                  className="control-btn"
                >
                  ⏮
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="play-btn"
                >
                  {isPlaying ? '⏸️' : '▶️'}
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setCurrentSong((prev) => (prev + 1) % songs.length)}
                  className="control-btn"
                >
                  ⏭
                </motion.button>
              </div>

              <div className="playlist">
                {songs.map((song, index) => (
                  <motion.div
                    key={song.id}
                    whileHover={{ scale: 1.02, x: 5 }}
                    onClick={() => {
                      setCurrentSong(index);
                      setIsPlaying(true);
                    }}
                    className={`playlist-item ${index === currentSong ? 'active' : ''}`}
                  >
                    <div className="item-number">
                      {index === currentSong ? '🎵' : (index + 1)}
                    </div>
                    <div className="item-title">{song.title}</div>
                    <div className="item-duration">{song.duration}</div>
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
      <YouTubeMusicPlayer />
    </div>
  );
}

export default App;