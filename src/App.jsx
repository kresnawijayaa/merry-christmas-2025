import React, { useState, useEffect, useRef } from 'react';
import { Music, VolumeX, Heart, Sparkles, Gift } from 'lucide-react';

// IMPORT FILE AUDIO DARI ASSETS
// Pastikan file 'last-christmas.mp3' ada di folder 'src/assets/'
import bgmAudio from './assets/last-christmas.mp3';

export default function App() {
  const [recipient, setRecipient] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  // Menggunakan file yang di-import
  const audioUrl = bgmAudio;

  useEffect(() => {
    // Logika untuk mengambil nama dari URL
    // Mendukung format: domain.com/ibu-lystia atau domain.com/?to=ibu-lystia
    const getRecipientName = () => {
      let name = '';
      
      // Coba ambil dari path (domain.com/nama-orang)
      const path = window.location.pathname;
      // Menghapus slash awal dan mengambil segmen terakhir
      const segment = path.split('/').filter(Boolean).pop();
      
      if (segment && segment !== 'srcdoc') { // 'srcdoc' adalah artifact dari environment iframe ini
        name = segment;
      } else {
        // Fallback: Coba ambil dari query param (?to=nama-orang)
        const params = new URLSearchParams(window.location.search);
        name = params.get('to') || 'Family & Friends';
      }

      // Format string: ganti '-' dengan spasi & Capitalize setiap kata
      return name
        .replace(/-/g, ' ')
        .replace(/(^\w|\s\w)/g, m => m.toUpperCase());
    };

    setRecipient(getRecipientName());
  }, []);

  const handleOpen = () => {
    setIsOpen(true);
    if (audioRef.current) {
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch(err => {
        console.log("Autoplay prevented:", err);
        setIsPlaying(false);
      });
    }
  };

  const toggleMusic = () => {
    if (!audioRef.current) return;
    
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  // Komponen Salju Background
  const Snowflakes = () => {
    return (
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute top-[-20px] bg-white rounded-full opacity-80 animate-fall"
            style={{
              left: `${Math.random() * 100}%`,
              width: `${Math.random() * 5 + 5}px`,
              height: `${Math.random() * 5 + 5}px`,
              animationDuration: `${Math.random() * 5 + 5}s`,
              animationDelay: `${Math.random() * 5}s`
            }}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-900 via-red-800 to-green-900 text-white font-sans overflow-hidden relative">
      <style>{`
        @keyframes fall {
          0% { transform: translateY(-20px) translateX(0px); opacity: 0.8; }
          100% { transform: translateY(100vh) translateX(20px); opacity: 0; }
        }
        .animate-fall {
          animation-name: fall;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }
        .glass-card {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
        }
        .font-serif-display {
          font-family: 'Times New Roman', serif;
        }
      `}</style>

      {/* Audio Element */}
      <audio ref={audioRef} src={audioUrl} loop />

      {/* Layar Pembuka (Tap to Open) */}
      {!isOpen && (
        <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-red-900/95 transition-opacity duration-1000">
          <div 
            onClick={handleOpen}
            className="cursor-pointer flex flex-col items-center animate-bounce"
          >
            <Gift size={80} className="text-yellow-400 mb-4 drop-shadow-glow" />
            <p className="text-xl font-bold tracking-widest text-yellow-100">YOU HAVE A MESSAGE</p>
            <p className="text-sm mt-2 text-white/70">Tap to open</p>
          </div>
        </div>
      )}

      {/* Konten Utama */}
      <div className={`relative z-10 min-h-screen flex flex-col items-center justify-center p-6 transition-all duration-1000 ${isOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
        
        <Snowflakes />

        {/* Kartu Ucapan */}
        <div className="glass-card w-full max-w-md p-8 rounded-3xl shadow-2xl text-center border-t-4 border-yellow-500 relative">
          
          {/* Hiasan Atas */}
          <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-green-800 rounded-full p-3 shadow-lg border-2 border-yellow-500">
             <Sparkles className="text-yellow-300" size={32} />
          </div>

          <div className="mt-6 mb-2">
            <h3 className="text-yellow-200 tracking-[0.2em] text-xs uppercase font-bold mb-2">Season's Greetings</h3>
            <h1 className="font-serif-display text-4xl md:text-5xl font-bold leading-tight bg-clip-text text-transparent bg-gradient-to-b from-white to-red-100 drop-shadow-md">
              Merry<br/>Christmas
            </h1>
            <p className="font-serif-display text-2xl mt-1 text-yellow-400">2025</p>
          </div>

          <div className="h-px w-24 bg-gradient-to-r from-transparent via-white/50 to-transparent mx-auto my-6"></div>

          <div className="space-y-4">
            <p className="text-sm text-white/80 uppercase tracking-widest">To our dearest</p>
            <h2 className="text-2xl md:text-3xl font-bold text-white drop-shadow-md min-h-[40px]">
              {recipient}
            </h2>
          </div>

          {/* Pesan Harapan */}
          <div className="mt-8 mb-8 text-white/90 leading-relaxed font-light italic text-base md:text-lg">
            "May the melody and spirit of the holidays fill your home with love and peace. Wishing you a year ahead filled with new hope, abundant happiness, and prosperity.<br/><br/>
            Here's to a joyful Christmas and a wonderful 2026!"
          </div>

          {/* Tanda Tangan */}
          <div className="mt-8 pt-6 border-t border-white/20">
            <p className="text-sm text-white/60 mb-1">Warmly,</p>
            <p className="text-xl font-bold font-serif-display tracking-wide text-yellow-200">
              -- Oey Family --
            </p>
          </div>
        </div>
        
        <p className="text-white/40 text-xs mt-8">Made with <Heart size={10} className="inline text-red-500 fill-red-500"/> for you</p>
      </div>

      {/* Tombol Musik Melayang */}
      {isOpen && (
        <button
          onClick={toggleMusic}
          className="fixed bottom-6 right-6 z-50 bg-white/10 backdrop-blur-md border border-white/20 p-3 rounded-full text-white shadow-lg hover:bg-white/20 transition-all active:scale-90 group"
          aria-label="Toggle Music"
        >
          {isPlaying ? (
            <div className="relative">
               <Music size={24} className="text-green-300" />
               <span className="absolute -top-1 -right-1 flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                </span>
            </div>
          ) : (
            <VolumeX size={24} className="text-red-300" />
          )}
        </button>
      )}
    </div>
  );
}