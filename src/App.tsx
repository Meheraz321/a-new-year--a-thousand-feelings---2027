import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { NewYearConfig, newYearConfig } from './config/newYearConfig';
import { useDhakaCountdown } from './hooks/useDhakaCountdown';
import { audioEngine } from './utils/audioEngine';
import { AmbientSkyCanvas } from './components/AmbientSkyCanvas';
import { OpeningCurtain } from './components/OpeningCurtain';
import { NavigationBar } from './components/NavigationBar';
import { HeroSection } from './components/HeroSection';
import { LastPages2026 } from './components/LastPages2026';
import { HeartLetter } from './components/HeartLetter';
import { PoeticCaptions } from './components/PoeticCaptions';
import { TwelveMonths } from './components/TwelveMonths';
import { Wishes2027 } from './components/Wishes2027';
import { SpecialPerson } from './components/SpecialPerson';
import { SecretSurprise } from './components/SecretSurprise';
import { Dreams2027 } from './components/Dreams2027';
import { FinalSurprise } from './components/FinalSurprise';
import { MusicPlayerDock } from './components/MusicPlayerDock';
import { PersonalizeDrawer } from './components/PersonalizeDrawer';

const STORAGE_KEY = 'new-year-2027-dedication-v1';

function loadSavedConfig(): NewYearConfig {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return newYearConfig;
    const parsed = JSON.parse(raw) as Partial<NewYearConfig>;
    const savedMusic =
      typeof parsed.backgroundMusic === 'string' ? parsed.backgroundMusic.trim() : '';
    const isLegacyDefaultMusic =
      savedMusic.startsWith('/assets/aistudio/') ||
      savedMusic.includes('Arijit_Singh_-_Baaghi__Girl_I_Need_You');
    const hasCustomUrl = savedMusic.length > 0 && !isLegacyDefaultMusic;
    const backgroundMusic = hasCustomUrl ? savedMusic : newYearConfig.backgroundMusic;
    const backgroundMusicTitle =
      hasCustomUrl && savedMusic !== newYearConfig.backgroundMusic
        ? parsed.backgroundMusicTitle
        : newYearConfig.backgroundMusicTitle;
    return {
      ...newYearConfig,
      ...parsed,
      backgroundMusic,
      backgroundMusicTitle,
      memories: newYearConfig.memories,
      photos: newYearConfig.photos,
    };
  } catch {
    return newYearConfig;
  }
}

export default function App() {
  const [config, setConfig] = useState<NewYearConfig>(() => loadSavedConfig());
  const [entered, setEntered] = useState(false);
  const [fireworkTrigger, setFireworkTrigger] = useState(0);
  const [personalizeOpen, setPersonalizeOpen] = useState(false);

  const countdown = useDhakaCountdown(config.year, config.timezone);

  // Load configured backgroundMusic URL or restore permanently saved browser upload without autoplaying
  useEffect(() => {
    if (config.backgroundMusic && config.backgroundMusic.trim()) {
      void audioEngine.useConfiguredUrl(
        config.backgroundMusic.trim(),
        config.backgroundMusicTitle
      );
    } else {
      void audioEngine.restoreSavedSong();
    }
  }, [config.backgroundMusic, config.backgroundMusicTitle]);

  // Lock body scroll while opening curtain is visible
  useEffect(() => {
    document.body.style.overflow = entered ? '' : 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [entered]);

  const handleEnter = useCallback(() => {
    setEntered(true);
    setFireworkTrigger((c) => c + 1);
    void audioEngine.play();
  }, []);

  const handleCelebrate = useCallback(() => {
    setFireworkTrigger((c) => c + 1);
  }, []);

  const handleSaveConfig = useCallback((updated: NewYearConfig) => {
    setConfig(updated);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      /* ignore storage quota issues */
    }
  }, []);

  const handleResetConfig = useCallback(() => {
    setConfig(newYearConfig);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore storage errors */
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen w-full bg-[#090811] text-[#FFF5EB] overflow-x-clip">
        {/* Subtle atmospheric gradients behind sections */}
        <div
          aria-hidden="true"
          className="fixed inset-0 z-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse at 18% 28%, rgba(33, 26, 58, 0.35) 0%, transparent 48%), radial-gradient(ellipse at 82% 62%, rgba(74, 16, 41, 0.22) 0%, transparent 52%), radial-gradient(ellipse at 50% 96%, rgba(214, 180, 119, 0.08) 0%, transparent 42%)',
          }}
        />

        {/* Delicate film grain layer */}
        <div aria-hidden="true" className="fixed inset-0 z-[1] film-grain" />

        {/* Persistent ambient night sky: stars, rose petals, and realistic fireworks */}
        <AmbientSkyCanvas
          fireworkTrigger={fireworkTrigger}
          intensity={countdown.isNewYear ? 'celebration' : 'calm'}
          enableFireworks={entered}
        />

        {/* Cinematic Opening Curtain */}
        <AnimatePresence>
          {!entered && (
            <OpeningCurtain
              countdown={countdown}
              year={config.year}
              onEnter={handleEnter}
            />
          )}
        </AnimatePresence>

        {/* Main Experience */}
        {entered && (
          <>
            <NavigationBar onOpenPersonalize={() => setPersonalizeOpen(true)} />

            <main className="relative z-10">
              <HeroSection
                year={config.year}
                countdown={countdown}
                onCelebrate={handleCelebrate}
              />

              <div className="hairline-divider max-w-4xl mx-6 sm:mx-auto opacity-60" aria-hidden="true" />

              <LastPages2026 memories={config.memories} />

              <div className="hairline-divider max-w-4xl mx-6 sm:mx-auto opacity-60" aria-hidden="true" />

              <HeartLetter
                letterText={config.loveLetter}
                specialPersonName={config.specialPersonName}
                senderName={config.senderName}
                anniversaryDate={config.anniversaryDate}
              />

              <div className="hairline-divider max-w-4xl mx-6 sm:mx-auto opacity-60" aria-hidden="true" />

              <PoeticCaptions />

              <div className="hairline-divider max-w-4xl mx-6 sm:mx-auto opacity-60" aria-hidden="true" />

              <TwelveMonths />

              <div className="hairline-divider max-w-4xl mx-6 sm:mx-auto opacity-60" aria-hidden="true" />

              <Wishes2027 />

              <div className="hairline-divider max-w-4xl mx-6 sm:mx-auto opacity-60" aria-hidden="true" />

              <SpecialPerson
                specialPersonName={config.specialPersonName}
                nickname={config.nickname}
                onOpenPersonalize={() => setPersonalizeOpen(true)}
              />

              <div className="hairline-divider max-w-4xl mx-6 sm:mx-auto opacity-60" aria-hidden="true" />

              <SecretSurprise
                secretMessage={config.secretMessage}
                onCelebrate={handleCelebrate}
              />

              <div className="hairline-divider max-w-4xl mx-6 sm:mx-auto opacity-60" aria-hidden="true" />

              <Dreams2027 />

              <div className="hairline-divider max-w-4xl mx-6 sm:mx-auto opacity-60" aria-hidden="true" />

              <FinalSurprise
                year={config.year}
                finalMessage={config.finalMessage}
                senderName={config.senderName}
                onCelebrate={handleCelebrate}
              />
            </main>

            <MusicPlayerDock />

            <PersonalizeDrawer
              isOpen={personalizeOpen}
              config={config}
              onClose={() => setPersonalizeOpen(false)}
              onSave={handleSaveConfig}
              onReset={handleResetConfig}
            />
          </>
        )}
      </div>
    </MotionConfig>
  );
}
