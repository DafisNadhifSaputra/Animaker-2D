import {Composition} from 'remotion';
import {z} from 'zod';
import {EpisodeVideo, durationInFrames} from './EpisodeVideo';
import {CHARACTER_CHECK_FRAMES, CharacterCheck} from './CharacterCheck';
import {CROWD_CHECK_FRAMES, HEAD_TURN_CHECK_FRAMES, CrowdCheck, HeadTurnCheck} from './CharacterPreviews';
import {FPS, HEIGHT, WIDTH} from './episode';

export function Root() {
  return (
    <>
      <Composition
        id="AnimakerEpisode"
        component={EpisodeVideo}
        schema={z.object({captions: z.boolean()})}
        defaultProps={{captions: false}}
        durationInFrames={durationInFrames}
        width={WIDTH}
        height={HEIGHT}
        fps={FPS}
      />
      <Composition
        id="CharacterCheck"
        component={CharacterCheck}
        durationInFrames={CHARACTER_CHECK_FRAMES}
        width={WIDTH}
        height={HEIGHT}
        fps={FPS}
      />
      <Composition
        id="HeadTurnCheck"
        component={HeadTurnCheck}
        durationInFrames={HEAD_TURN_CHECK_FRAMES}
        width={WIDTH}
        height={HEIGHT}
        fps={FPS}
      />
      <Composition
        id="CrowdCheck"
        component={CrowdCheck}
        durationInFrames={CROWD_CHECK_FRAMES}
        width={WIDTH}
        height={HEIGHT}
        fps={FPS}
      />
    </>
  );
}
