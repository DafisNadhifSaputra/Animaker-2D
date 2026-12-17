import React from 'react'
import {
  AbsoluteFill,
  Audio,
  Composition,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion'
import { Frame, plan, duration } from './Frame'
import { fps } from './panggung'
import '@fontsource/nunito/latin-900.css'
const Gambar = ({ start }: { start: number }) => {
  const f = useCurrentFrame()
  return <Frame frame={start + f} />
}
const Episode = ({ suara }: { suara: boolean }) => (
  <AbsoluteFill>
    {plan.map((c) => (
      <Sequence key={c.id} name={c.id} from={c.start} durationInFrames={c.frames}>
        <Gambar start={c.start} />
      </Sequence>
    ))}
    {suara && <Audio src={staticFile('mix.m4a')} />}
  </AbsoluteFill>
)
export const Root = () => (
  <Composition
    id="Observatorium"
    component={Episode}
    width={1920}
    height={1080}
    fps={fps}
    durationInFrames={duration}
    defaultProps={{ suara: false }}
  />
)
