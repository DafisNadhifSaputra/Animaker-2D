import {AbsoluteFill, Html5Audio, Sequence, staticFile, useCurrentFrame} from 'remotion';
import '@fontsource-variable/bricolage-grotesque';
import '@fontsource-variable/dm-sans';
import data from './episode.json';
import envelope from './amplitude.json';
import {checkEpisode, episodeSchema} from './episode';
import {splitCaption} from './captions';
import {scenes} from './scenes';

export const episode = episodeSchema.parse(data);
const audit = checkEpisode(episode, Object.keys(scenes));
if (audit.errors.length) throw new Error(audit.errors.join('\n'));
export const durationInFrames = audit.duration;

function EpisodeCaption({frame}: {frame: number}) {
  const cue = episode.cues.find(({start, end}) => start <= frame && frame < end);
  const line = cue && episode.script.find(({id}) => id === cue.line);
  if (!line) return null;
  return (
    <div style={{
      position: 'absolute', left: '12%', right: '12%', bottom: '5%',
      textAlign: 'center', color: '#fff5dd', lineHeight: 1.27, fontWeight: 620, fontSize: 43,
      fontFamily: 'DM Sans Variable, sans-serif',
    }}>
      {splitCaption(line.caption).map((text, index) => (
        <div key={index} style={{marginTop: 4}}>
          <span style={{background: '#172b35', borderRadius: 8, padding: '3px 16px'}}>{text}</span>
        </div>
      ))}
    </div>
  );
}

const speechAt = (frame: number) => envelope.frames[frame] ?? 0;

export function EpisodeVideo({captions = false}: {captions?: boolean}) {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{backgroundColor: '#f6ebcd'}}>
      {audit.timeline.map(({id, scene, from, frames, end}) => {
        const Scene = scenes[scene];
        return (
          <Sequence key={id} name={id} from={from} durationInFrames={frames} layout="none">
            <Scene speech={frame >= from && frame < end ? speechAt(frame) : 0} />
          </Sequence>
        );
      })}
      <Html5Audio src={staticFile(episode.voice)} />
      {episode.bed && <Html5Audio src={staticFile(episode.bed)}
        volume={(frame) => 0.74 - 0.34 * Math.max(speechAt(frame), speechAt(frame + 4))} />}
      {captions && <EpisodeCaption frame={frame} />}
    </AbsoluteFill>
  );
}
