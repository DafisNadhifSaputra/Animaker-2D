import assert from 'node:assert/strict';
import {test} from 'node:test';
import {poseFor} from '../src/art/rig-pose.ts';

const lengths = ({start, joint, end}) => [
  Math.hypot(joint.x - start.x, joint.y - start.y),
  Math.hypot(end.x - joint.x, end.y - joint.y),
];
const close = (a, b, tolerance = 1e-6) => assert.ok(Math.abs(a - b) < tolerance, `${a} berbeda dari ${b}`);
const feet = (pose) => [pose.leftLeg.end, pose.rightLeg.end].map(({x, y}) => ({
  x: pose.rootX + pose.scale * pose.facing * x,
  sole: pose.ground + pose.scale * (y + 7),
}));

test('pose diam tegak, telapak bertumpu, dan batang tubuh tetap sepanjang rig', () => {
  for (const facing of [-1, 1]) {
    const pose = poseFor({x: 415, ground: 730, facing, scale: 1.23, tilt: 9});
    for (const foot of feet(pose)) close(foot.sole, 730);
    for (const leg of [pose.leftLeg, pose.rightLeg]) close(leg.joint.x, leg.start.x);
    close(Math.hypot(pose.shoulder.x - pose.hip.x, pose.shoulder.y - pose.hip.y), 63);
  }
});

test('setiap langkah menahan satu kaki pada koordinat tanah dalam arah dan skala berbeda', () => {
  for (const facing of [-1, 1]) {
    for (const scale of [0.8, 1.23, 1.5]) {
      const options = {x: 407, ground: 730, scale, facing};
      let previous = feet(poseFor(options));
      for (let i = 1; i <= 360; i++) {
        const pose = poseFor({...options, walking: {distance: 280, progress: i / 360}});
        const current = feet(pose);
        assert.ok(current.some(({sole}) => Math.abs(sole - 730) < 1e-6));
        assert.ok(current.every(({sole}) => sole <= 730 + 1e-6));
        assert.ok(current.some(({x, sole}, index) =>
          Math.abs(sole - 730) < 1e-6 && Math.abs(x - previous[index].x) < 1e-6));
        previous = current;
        for (const leg of [pose.leftLeg, pose.rightLeg]) lengths(leg).forEach((length) => close(length, 50));
      }
      close(poseFor({...options, walking: {distance: 280, progress: 1}}).rootX, 407 + 280 * facing);
    }
  }
});

test('pegangan tongkat tepat pada titik kontak dan jangkauan berlebih tidak memanjangkan lengan', () => {
  const first = poseFor({x: 687, ground: 730, scale: 1.23, tilt: 10, reach: {x: 776, y: 589}});
  const second = poseFor({x: 1159, ground: 744, scale: 1.2, tilt: 10, reach: {x: 1255, y: 604}});
  close(first.hand.x, 776);
  close(first.hand.y, 589);
  close(second.hand.x, 1255);
  close(second.hand.y, 604);
  const extended = poseFor({x: 415, ground: 730, reach: {x: 1800, y: 250}});
  const [upper, lower] = lengths(extended.frontArm);
  close(upper, 34);
  close(lower, 37);
});
