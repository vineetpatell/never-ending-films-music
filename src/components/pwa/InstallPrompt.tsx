import { useEffect, useRef, useState } from "react";
import { Download, Share2, Smartphone, X } from "lucide-react";

type InstallPromptProps = {
  className?: string;
};

/** The non-standard fields Chrome exposes on beforeinstallprompt events. */
type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

export function InstallPrompt({ className }: InstallPromptProps) {
  const [deferredPrompt, setDeferredPrompt] = useState<Event | null>(null);
  const [isIOS, setIsIOS] = useState(false);
  const [isStandalone, setIsStandalone] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const userAgent = window.navigator.userAgent;
    const isIosDevice = /iPad|iPhone|iPod/.test(userAgent);
    setIsIOS(isIosDevice);

    const isStandaloneMode =
      window.matchMedia("(display-mode: standalone)").matches ||
      (window.navigator as Navigator & { standalone?: boolean }).standalone === true;
    setIsStandalone(isStandaloneMode);

    if (isStandaloneMode || dismissed) {
      return;
    }

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);

    const handleAppInstalled = () => {
      setDeferredPrompt(null);
      setDismissed(true);
      localStorage.setItem("nef_pwa_dismissed", "true");
    };

    window.addEventListener("appinstalled", handleAppInstalled);

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, [dismissed]);

  const handleInstall = async () => {
    if (deferredPrompt && "prompt" in deferredPrompt) {
      const promptEvent = deferredPrompt as BeforeInstallPromptEvent;
      try {
        await promptEvent.prompt();
        const choiceResult = await promptEvent.userChoice;
        if (choiceResult.outcome === "accepted") {
          setDismissed(true);
          localStorage.setItem("nef_pwa_dismissed", "true");
        }
        setDeferredPrompt(null);
      } catch {
        setDeferredPrompt(null);
      }
    }
  };

  const handleDismiss = () => {
    setDismissed(true);
    localStorage.setItem("nef_pwa_dismissed", "true");
  };

  if (isStandalone || dismissed || (!deferredPrompt && !isIOS)) {
    return null;
  }

  return (
    <div
      className={`fixed inset-0 z-50 flex items-end justify-center pb-8 sm:pb-12 pointer-events-none ${className ?? ""}`}
    >
      <div className="pointer-events-auto w-full max-w-md mx-4 sm:max-w-lg">
        <div className="bg-[#141519] border border-white/10 rounded-3xl shadow-2xl p-6 sm:p-8 backdrop-blur-md">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl border border-white/10 bg-[#B91C1C]/15 flex items-center justify-center">
                  <Download className="w-5 h-5 text-[#E14A52]" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-bold text-white text-lg leading-tight">Install NEF Music</h3>
                  <p className="text-[#A1A1AA] text-sm mt-1">
                    {isIOS
                      ? "Add to Home Screen for the best experience"
                      : "Install the app for offline access and faster launch"}
                  </p>
                </div>
              </div>

              {isIOS ? (
                <div className="space-y-3">
                  <div className="flex items-center gap-3 px-3 py-2 rounded-xl border border-white/10 bg-white/5">
                    <Share2 className="w-5 h-5 text-[#A1A1AA]" aria-hidden="true" />
                    <span className="text-sm text-[#A1A1AA]">
                      Tap <span className="text-white font-medium">Share</span>
                    </span>
                  </div>
                  <div className="flex items-center gap-3 px-3 py-2 rounded-xl border border-white/10 bg-white/5">
                    <Smartphone className="w-5 h-5 text-[#A1A1AA]" aria-hidden="true" />
                    <span className="text-sm text-[#A1A1AA]">
                      Select <span className="text-white font-medium">Add to Home Screen</span>
                    </span>
                  </div>
                </div>
              ) : (
                <button
                  onClick={handleInstall}
                  className="w-full flex items-center justify-center gap-2.5 px-4 py-3.5 rounded-full border border-[#B91C1C]/40 bg-[#B91C1C] text-white font-bold text-sm tracking-wide transition-all hover:bg-[#D42229] hover:border-[#D42229] active:scale-[0.98]"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  Install App
                </button>
              )}
            </div>
            <button
              onClick={handleDismiss}
              className="rounded-full p-2 text-[#A1A1AA] hover:text-white hover:bg-white/5 transition-colors"
              aria-label="Dismiss install prompt"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
