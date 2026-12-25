import {PindahBenda,contoh,type Aksi} from './pentas'
import {C,Defs} from './panggung'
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
import { Kartu, cari } from './koleksi'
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
const Contoh = ({ id }: { id: string }) => <Kartu id={id} frame={useCurrentFrame()} />
const Latihan = ({aksi}:{aksi:Aksi})=>{
 const frame=useCurrentFrame()
 return <svg width="100%" height="100%" viewBox="0 0 960 540" strokeLinecap="round" strokeLinejoin="round">
    <Defs/><rect width={960} height={540} fill={C.mint}/>
    <rect y={aksi.lantai} width={960} height="540" fill={C.sand}/>
    <PindahBenda aksi={aksi} frame={frame}/>
 </svg>
}
import {DuaSisi,durasiDuaSisi} from './dua-sisi'
const Percobaan=()=> <DuaSisi f={useCurrentFrame()}/>
import {Jejak,durasiJejak} from './jejak'
const Bidik=()=> <Jejak f={useCurrentFrame()}/>
export const Root = () => (
  <>
    <Composition id="DuaSisi" component={Percobaan} fps={fps} width={1920} height={1080} durationInFrames={durasiDuaSisi}/>
    <Composition id="Jejak" component={Bidik} fps={fps} width={1920} height={1080} durationInFrames={durasiJejak}/>
    <Composition id="Pentas" component={Latihan} fps={fps} width={1920} height={1080}
     durationInFrames={300} defaultProps={{aksi:contoh}}
     calculateMetadata={({props})=>({durationInFrames:Math.max(300,props.aksi.lepas+(props.aksi.lepas-props.aksi.tiba)+fps)})}/>
    <Composition
      id="Koleksi"
      component={Contoh}
      width={1920}
      height={1080}
      fps={fps}
      durationInFrames={480}
      defaultProps={{ id: 'ukur/tuas' }}
      calculateMetadata={({ props }) => ({ durationInFrames: cari(props.id).frames })}
    />
    <Composition
      id="Observatorium"
      component={Episode}
      width={1920}
      height={1080}
      fps={fps}
      durationInFrames={duration}
      defaultProps={{ suara: false }}
    />
  </>
)
