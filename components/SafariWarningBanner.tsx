import React from 'react';

interface SafariWarningBannerProps {
  onDismiss: () => void;
}

const SafariWarningBanner: React.FC<SafariWarningBannerProps> = ({ onDismiss }) => {
  return (
    <div
      className="fixed inset-0 bg-black/70 flex items-center justify-center z-[100] p-4 animate-fade-in"
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="safari-warning-title"
      onClick={onDismiss}
    >
      <div
        className="bg-gray-800 rounded-2xl shadow-xl p-6 sm:p-8 w-full max-w-md space-y-4 border border-yellow-500/50 text-center animate-scale-in"
        onClick={e => e.stopPropagation()}
      >
        <h2 id="safari-warning-title" className="text-2xl font-bold text-yellow-400">Inkompatibler Browser</h2>
        <p className="text-gray-300">
          Diese App wird in Safari nicht vollständig unterstützt, was zu Fehlern führen kann. Für die beste Erfahrung empfehle ich die Nutzung eines kompatiblen Browsers:
        </p>
        
        <div className="flex justify-center space-x-4 pt-2">
            <a href="https://apps.apple.com/app/google-chrome/id535886823" target="_blank" rel="noopener noreferrer" className="underline font-semibold text-blue-400 hover:text-blue-300">
                Google Chrome
            </a>
            <span>oder</span>
            <a href="https://apps.apple.com/app/firefox-web-browser/id989804926" target="_blank" rel="noopener noreferrer" className="underline font-semibold text-orange-400 hover:text-orange-300">
                Mozilla Firefox
            </a>
        </div>

        <div className="pt-4">
            <button
                onClick={onDismiss}
                className="w-full bg-yellow-500 text-black font-bold py-3 rounded-lg text-lg hover:bg-yellow-400 transition-colors"
                aria-label="Warnung schließen"
            >
                Verstanden
            </button>
        </div>
      </div>
       <style>{`
        @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
        .animate-fade-in { animation: fade-in 0.2s ease-out forwards; }
        @keyframes scale-in { from { transform: scale(0.95); opacity: 0; } to { transform: scale(1); opacity: 1; } }
        .animate-scale-in { animation: scale-in 0.2s ease-out forwards; }
      `}</style>
    </div>
  );
};

export default SafariWarningBanner;