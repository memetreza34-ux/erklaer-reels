import React from 'react';
import { AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, staticFile, useCurrentFrame } from 'remotion';

const FPS = 30;
const SMOOTH_EASE = Easing.bezier(0.25, 0.1, 0.25, 1);
const PUNCH_EASE = Easing.bezier(0.22, 1, 0.36, 1);

function Shot({ image, durationInFrames, isFirst }) {
  const frame = useCurrentFrame();
  const progress = durationInFrames <= 1 ? 0 : frame / (durationInFrames - 1);
  const motion = image.motion ?? {};
  const baseScale = interpolate(
    progress,
    [0, 1],
    [Number(motion.scaleFrom ?? 1.015), Number(motion.scaleTo ?? 1.055)],
    { easing: SMOOTH_EASE, extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Subtle 6-frame micro punch-in settle on cuts for sharper visual rhythm
  const punchFrames = Math.min(6, Math.max(1, durationInFrames - 1));
  const punchScale = isFirst
    ? 1
    : interpolate(frame, [0, punchFrames], [1.028, 1], {
        easing: PUNCH_EASE,
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp'
      });

  const x = interpolate(
    progress,
    [0, 1],
    [Number(motion.xFrom ?? 0), Number(motion.xTo ?? 0)],
    { easing: SMOOTH_EASE, extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
  const y = interpolate(
    progress,
    [0, 1],
    [Number(motion.yFrom ?? 0), Number(motion.yTo ?? 0)],
    { easing: SMOOTH_EASE, extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: '#111', overflow: 'hidden' }}>
      <Img
        src={staticFile(image.file)}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `translate3d(${x}px, ${y}px, 0) scale(${baseScale * punchScale})`,
          transformOrigin: 'center center'
        }}
      />
    </AbsoluteFill>
  );
}

function CaptionOverlay({ cues }) {
  const frame = useCurrentFrame();
  const nowSeconds = frame / FPS;
  const activeCue = cues.find((c) => nowSeconds >= c.startSeconds && nowSeconds <= c.endSeconds);
  if (!activeCue) return null;

  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: '32%',
          background: 'linear-gradient(to top, rgba(0,0,0,0.52) 0%, rgba(0,0,0,0.18) 55%, rgba(0,0,0,0) 100%)'
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: '7%',
          right: '7%',
          bottom: '18.5%',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '12px 20px',
          textAlign: 'center'
        }}
      >
        {activeCue.words.map((w, idx) => {
          const isSpoken = nowSeconds >= w.startSeconds && nowSeconds <= w.endSeconds + 0.06;
          return (
            <span
              key={`${idx}-${w.word}`}
              style={{
                fontFamily: "'Inter', 'SF Pro Display', 'Helvetica Neue', Arial, sans-serif",
                fontWeight: 900,
                fontSize: 56,
                lineHeight: 1.15,
                letterSpacing: '-0.01em',
                color: isSpoken ? '#FFD600' : '#FFFFFF',
                transform: isSpoken ? 'scale(1.04)' : 'scale(1)',
                margin: '0 2px',
                display: 'inline-block',
                WebkitTextStroke: '2.5px #000000',
                paintOrder: 'stroke fill',
                textShadow: '0 4px 14px rgba(0,0,0,0.85), 0 2px 4px rgba(0,0,0,0.95)'
              }}
            >
              {w.word}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
}

export function YouTubeComposition({ plan }) {
  const totalFrames = Math.max(1, Math.ceil(Number(plan.durationSeconds ?? 1) * FPS));
  const captionCues = Array.isArray(plan.captionCues) ? plan.captionCues : [];

  return (
    <AbsoluteFill style={{ backgroundColor: '#111' }}>
      <Audio src={staticFile(plan.audioFile)} />

      {plan.images.map((image, idx) => {
        const from = Math.max(0, Math.round(image.startSeconds * FPS));
        const end = Math.max(from + 1, Math.round(image.endSeconds * FPS));
        const durationInFrames = end - from;
        return (
          <Sequence key={image.imageNumber} from={from} durationInFrames={durationInFrames} premountFor={FPS}>
            <Shot image={image} durationInFrames={durationInFrames} isFirst={idx === 0} />
          </Sequence>
        );
      })}

      {(plan.sounds ?? []).map((sound, index) => {
        const from = Math.max(0, Math.round(Number(sound.fromSeconds ?? 0) * FPS));
        return (
          <Sequence key={`${sound.type}-${sound.imageNumber}-${index}`} from={from} durationInFrames={Math.max(1, totalFrames - from)}>
            <Audio src={staticFile(sound.file)} volume={Number(sound.volume ?? 0.16)} />
          </Sequence>
        );
      })}

      {captionCues.length > 0 ? <CaptionOverlay cues={captionCues} /> : null}
    </AbsoluteFill>
  );
}
