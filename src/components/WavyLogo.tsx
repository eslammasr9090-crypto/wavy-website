import { useRef, useState, type PointerEvent } from 'react';

interface WavyLogoProps {
  /** Increment to replay the opening animation */
  animationKey?: number;
  className?: string;
}

const wavyAsset = (file: string) =>
  `${import.meta.env.BASE_URL}assets/wavy_parts/${file}`;

const MARK_W_URL = wavyAsset('mark_w.png');
const WORD_WAVY_URL = wavyAsset('word_wavy.png');

const PARTS = [
  {
    id: 'mark_w',
    src: MARK_W_URL,
    className: 'wavy-layer-w',
    depth: 1,
  },
  {
    id: 'dot_large',
    src: wavyAsset('dot_large.png'),
    className: 'wavy-layer-dot-large',
    depth: 1.9,
  },
  {
    id: 'dot_med',
    src: wavyAsset('dot_med.png'),
    className: 'wavy-layer-dot-med',
    depth: 2.4,
  },
  {
    id: 'dot_small',
    src: wavyAsset('dot_small.png'),
    className: 'wavy-layer-dot-small',
    depth: 2.9,
  },
  {
    id: 'word_wavy',
    src: WORD_WAVY_URL,
    className: 'wavy-layer-word',
    depth: 1.35,
  },
  {
    id: 'tagline_white',
    src: wavyAsset('tagline_white.png'),
    className: 'wavy-layer-tagline',
    depth: 0.7,
  },
] as const;

export function WavyHeroLogo({ animationKey = 0, className = '' }: WavyLogoProps) {
  const [failed, setFailed] = useState(false);
  const [replayCount, setReplayCount] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, px: 0, py: 0 });
  const stageRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const ny = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    const clamp = (v: number) => Math.max(-1, Math.min(1, v));
    const cx = clamp(nx);
    const cy = clamp(ny);
    setTilt({
      rx: -cy * 9,
      ry: cx * 11,
      px: cx * 8,
      py: cy * 6,
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0, px: 0, py: 0 });
  };

  const handleReplay = () => {
    setReplayCount((c) => c + 1);
  };

  const combinedKey = `${animationKey}-${replayCount}`;

  return (
    <div
      ref={stageRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={handleReplay}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleReplay();
        }
      }}
      tabIndex={0}
      role="button"
      aria-label="Wavy — Printing and Marketing"
      title="Wavy"
      className={`wavy-stage relative mx-auto w-full max-w-[300px] sm:max-w-[380px] md:max-w-[440px] lg:max-w-[490px] select-none cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D91A24] focus-visible:ring-offset-8 focus-visible:ring-offset-black rounded-3xl ${className}`}
    >
      {/* Expanding crimson wave ripple rings behind the W */}
      <div
        aria-hidden="true"
        className="wavy-ripple-1 pointer-events-none absolute top-[40%] left-1/2 h-[78%] w-[82%] rounded-full border border-[#D91A24]/45"
      />
      <div
        aria-hidden="true"
        className="wavy-ripple-2 pointer-events-none absolute top-[40%] left-1/2 h-[78%] w-[82%] rounded-full border border-[#D91A24]/35"
      />

      {/* Breathing crimson studio halo behind the W */}
      <div
        aria-hidden="true"
        className="wavy-halo pointer-events-none absolute top-[42%] left-1/2 h-[88%] w-[104%] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(217,26,36,0.38) 0%, rgba(184,20,29,0.14) 40%, rgba(0,0,0,0) 72%)',
        }}
      />

      {failed ? (
        <div className="relative z-10 flex flex-col items-center justify-center py-12 text-center">
          <div className="wavy-layer-w text-[7rem] font-extrabold leading-none tracking-tight text-[#D91A24] font-[Outfit]">
            W
          </div>
          <div className="wavy-layer-word mt-1 text-5xl font-bold lowercase tracking-tight text-[#D91A24] font-[Outfit]">
            wavy
          </div>
          <div className="wavy-layer-tagline mt-2 text-lg font-medium tracking-wide text-white font-[Outfit]">
            Printing and Marketing
          </div>
        </div>
      ) : (
        <div
          key={combinedKey}
          className="wavy-tilt-inner relative z-10 aspect-[1519/1577] w-full"
          style={{
            transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          }}
        >
          {PARTS.map((part) => (
            <div
              key={part.id}
              className="pointer-events-none absolute inset-0"
              style={{
                transform: `translate3d(${tilt.px * part.depth}px, ${tilt.py * part.depth}px, 0)`,
                transition: 'transform 0.22s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              <div className={`relative h-full w-full ${part.className}`}>
                <img
                  src={part.src}
                  alt=""
                  aria-hidden="true"
                  draggable={false}
                  referrerPolicy="no-referrer"
                  onError={() => setFailed(true)}
                  className="h-full w-full object-contain"
                />

                {part.id === 'mark_w' && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 overflow-hidden"
                    style={{
                      WebkitMaskImage: `url('${MARK_W_URL}')`,
                      WebkitMaskSize: 'contain',
                      WebkitMaskRepeat: 'no-repeat',
                      WebkitMaskPosition: 'center',
                      maskImage: `url('${MARK_W_URL}')`,
                      maskSize: 'contain',
                      maskRepeat: 'no-repeat',
                      maskPosition: 'center',
                    }}
                  >
                    <div
                      className="wavy-sheen-bar absolute -inset-y-1/4 left-0 w-[34%]"
                      style={{
                        background:
                          'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.44) 48%, rgba(255,255,255,0.08) 62%, rgba(255,255,255,0) 100%)',
                      }}
                    />
                  </div>
                )}

                {part.id === 'word_wavy' && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 overflow-hidden"
                    style={{
                      WebkitMaskImage: `url('${WORD_WAVY_URL}')`,
                      WebkitMaskSize: 'contain',
                      WebkitMaskRepeat: 'no-repeat',
                      WebkitMaskPosition: 'center',
                      maskImage: `url('${WORD_WAVY_URL}')`,
                      maskSize: 'contain',
                      maskRepeat: 'no-repeat',
                      maskPosition: 'center',
                    }}
                  >
                    <div
                      className="wavy-sheen-bar absolute -inset-y-1/4 left-0 w-[30%]"
                      style={{
                        animationDelay: '1.65s',
                        background:
                          'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.36) 50%, rgba(255,255,255,0) 100%)',
                      }}
                    />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function WavyCompactMark({ className = '' }: { className?: string }) {
  return (
    <span
      className={`wavy-compact-hover inline-flex items-center gap-2 whitespace-nowrap shrink-0 select-none ${className}`}
    >
      <img
        src={MARK_W_URL}
        alt=""
        aria-hidden="true"
        draggable={false}
        referrerPolicy="no-referrer"
        className="wavy-compact-icon h-6 w-6 object-contain"
      />
      <span
        className="text-lg font-extrabold tracking-tight text-[#D91A24] lowercase leading-none"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        wavy
      </span>
    </span>
  );
}
