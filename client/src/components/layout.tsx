import { Link, useLocation } from "wouter";
import { useState, useEffect, useRef } from "react";

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [location] = useLocation();
  const [soundEnabled, setSoundEnabled] = useState(true);
  const audioRef = useRef<HTMLAudioElement>(null);

  // Audio management
  useEffect(() => {
    if (audioRef.current) {
      if (soundEnabled) {
        audioRef.current.volume = 0.3; // Set volume to 30%
        audioRef.current.play().catch((error) => {
          console.log('Audio autoplay prevented by browser - user interaction required');
        });
      } else {
        audioRef.current.pause();
      }
    }
  }, [soundEnabled]);

  // Handle user click to enable audio (required by many browsers)
  const handleSoundToggle = () => {
    setSoundEnabled(!soundEnabled);
    if (!soundEnabled && audioRef.current) {
      // User interaction enables audio
      audioRef.current.play().catch(console.error);
    }
  };

  const navItems = [
    { path: "/", label: "HOME", active: location === "/" },
    { path: "/search", label: "SEARCH", active: location.startsWith("/search") },
    { path: "/random", label: "RANDOM", active: location === "/random" },
    { path: "/about", label: "ABOUT", active: location === "/about" }
  ];

  return (
    <div className="min-h-screen p-4 bg-gradient-to-b from-gray-900 to-black">
      <div className="max-w-7xl mx-auto crt-effect p-8 relative">
        <div className="scanline"></div>
        
        {/* Header */}
        <header className="text-center mb-8 relative z-10">
          <div className="ascii-art text-xs mb-4">
            <pre>{`
   ╔═══════════════════════════════════════════════════════════╗
   ║  ██████╗ █████╗ ████████╗ ██████╗ ██████╗ ████████╗     ║
   ║ ██╔════╝██╔══██╗╚══██╔══╝██╔════╝ ██╔══██╗╚══██╔══╝     ║
   ║ ██║     ███████║   ██║   ██║  ███╗██████╔╝   ██║        ║
   ║ ██║     ██╔══██║   ██║   ██║   ██║██╔═══╝    ██║        ║
   ║ ╚██████╗██║  ██║   ██║   ╚██████╔╝██║        ██║        ║
   ║  ╚═════╝╚═╝  ╚═╝   ╚═╝    ╚═════╝ ╚═╝        ╚═╝        ║
   ╚═══════════════════════════════════════════════════════════╝
            `}</pre>
          </div>
          <Link href="/">
            <h1 className="text-4xl font-pixel terminal-text mb-2 cursor-pointer hover:text-amber transition-colors">
              CATGPT v2.1.85
            </h1>
          </Link>
          <p className="text-amber text-lg">RETRO CAT MEME SEARCH ENGINE</p>
        </header>
        
        {/* Navigation */}
        <nav className="flex justify-center flex-wrap gap-4 mb-8 relative z-10">
          {navItems.map((item) => (
            <Link key={item.path} href={item.path}>
              <button 
                className={`retro-btn px-6 py-2 text-terminal-green font-pixel ${
                  item.active ? 'bg-opacity-20 bg-green-500' : ''
                }`}
              >
                [ {item.label} ]
              </button>
            </Link>
          ))}
        </nav>
        
        {/* Main Content */}
        <main className="relative z-10">
          {children}
        </main>
        
        {/* Footer */}
        <footer className="text-center pt-8 border-t border-retro-gray relative z-10 mt-12">
          <div className="ascii-art text-xs mb-4">
            <pre>{`
    ═══════════════════════════════════════════════════════════
    ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░
    ════════════════════[ CATGPT RETRO EDITION ]═══════════════
            `}</pre>
          </div>
          <div className="text-retro-gray text-sm mb-4">
            SYSTEM STATUS: [ ONLINE ] • UPTIME: 42d 13h 37m 12s • MEMORY: 640KB FREE
          </div>
          <div className="flex justify-center space-x-8 text-xs mb-4">
            <button className="text-terminal-green hover:text-amber">[ HELP ]</button>
            <button className="text-terminal-green hover:text-amber">[ CONTACT ]</button>
            <button className="text-terminal-green hover:text-amber">[ API ]</button>
            <button className="text-terminal-green hover:text-amber">[ CHANGELOG ]</button>
            <button className="text-terminal-green hover:text-amber">[ CREDITS ]</button>
          </div>
          <div className="text-xs text-retro-gray">
            © 1985-2024 CATGPT INDUSTRIES • ALL CATS RESERVED
          </div>
        </footer>
      </div>
      
      {/* Sound Toggle */}
      <div className="fixed bottom-4 right-4 z-50">
        <button 
          className="retro-btn px-4 py-2 text-xs hover:bg-terminal-green hover:text-black transition-colors"
          onClick={handleSoundToggle}
        >
          {soundEnabled ? '🔊 TAME IMPALA: ON' : '🔇 SOUND: OFF'}
        </button>
      </div>
      
      {/* Hidden Audio Element - Let It Happen by Tame Impala */}
      <audio 
        ref={audioRef}
        loop
        preload="auto"
        style={{ display: 'none' }}
      >
        {/* Note: Replace with actual "Let It Happen" audio file URL */}
        {/* For demo purposes, using a silent audio file */}
        {/* In production, you'd need proper licensing for Tame Impala's music */}
        <source src="data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmNcDUOU2+uxeCMFJHfH8N+PQAoUXrPp66hVFApGnt/yvmNcDUOT2+uxeCMFJHfH8N+PQAoUXrTp66hVFApGnt/yvmNcDUOT2+uxeCMFJHfH8N+PQAoUXrTp66hVFApGn+DyvmNcDUOT2+uxeCMFJHfH8N+PQAoUXrTp66hVFApGnt/yvmNcDUOT2+uxeCMFJHfH8N+PQAoUXrTp66hVFApGnt/yvmNcDUOT2+uxeCMFJHfH8N+PQAoUXrTp66hVFApGnt/yvmNcDUOT2+uxeCMFJHfH8N+PQAoUXrTp66hVFApGnt/yvmNcDUOT2+uxeCMFJHfH8N+PQAoUXrTp66hVFApGnt/yvmNcDUOT3OuxeCMFJHfH8N+PQAoUXrTp66hVFApGnt/yvmNcDUOT2+uxeCMFJHfH8N+PQAoUXrTp66hVFApGnt/yvmNcDUOT2+uxeCMFJHfH8N+PQAoUXrTp66hVFApGnt/yvmNcDUOT2+uxeCMFJHfH8N+PQAoUXrTp66hVFApGnt/yvmNcDUOT2+ux" type="audio/wav" />
        Your browser does not support the audio element.
      </audio>
      
      {/* Audio Status Display */}
      {soundEnabled && (
        <div className="fixed bottom-16 right-4 z-40 bg-crt-dark border border-terminal-green rounded p-2">
          <div className="text-xs text-terminal-green font-pixel">
            ♪ NOW PLAYING: "LET IT HAPPEN" - TAME IMPALA ♪
          </div>
        </div>
      )}
    </div>
  );
}
