import assert from 'node:assert/strict';
import {test} from 'node:test';
import {poseFor, soleOffset} from '../src/art/rig-pose.ts';
import {faceGeometry} from '../src/art/rig-face.ts';
import {exampleAngle, rayAtHeight} from '../src/art/earth-model.ts';

const lengths = ({start, joint, end}) => [
  Math.hypot(joint.x - start.x, joint.y - start.y),
  Math.hypot(end.x - joint.x, end.y - joint.y),
];
const close = (a, b, tolerance = 1e-6) => assert.ok(Math.abs(a - b) < tolerance, `${a} berbeda dari ${b}`);
const feet = (pose) => [pose.leftLeg.end, pose.rightLeg.end].map(({x, y}, index) => ({
  x: pose.rootX + pose.scale * pose.facing * x,
  sole: pose.ground + pose.scale * (y + soleOffset),
  pitch: pose.feet[index].pitch,
}));

test('pose diam memakai dua telapak rata dengan lutut sedikit lentur', () => {
  for (const facing of [-1, 1]) {
    const pose = poseFor({x: 415, ground: 730, facing, scale: 1.23, tilt: 9});
    for (const foot of feet(pose)) {
      close(foot.sole, 730);
      close(foot.pitch, 0);
    }
    for (const leg of [pose.leftLeg, pose.rightLeg]) {
      assert.ok(leg.joint.y > leg.start.y && leg.joint.y < leg.end.y);
      assert.ok(leg.joint.x - leg.start.x >= 0 && leg.joint.x - leg.start.x < 12);
    }
    close(Math.hypot(pose.shoulder.x - pose.hip.x, pose.shoulder.y - pose.hip.y), 63);
  }
});

test('setiap langkah menahan satu kaki pada koordinat tanah dalam arah dan skala berbeda', () => {
  for (const facing of [-1, 1]) {
    for (const scale of [0.8, 1.23, 1.5]) {
      const options = {x: 407, ground: 730, scale, facing};
      let previous = feet(poseFor(options));
      for (let i = 1; i <= 720; i++) {
        const pose = poseFor({...options, walking: {distance: 280, progress: i / 720}});
        const current = feet(pose);
        assert.ok(current.some(({sole, pitch}) => Math.abs(sole - 730) < 1e-6 && Math.abs(pitch) < 1e-6));
        for (const {sole, pitch} of current) {
          const angle = pitch * Math.PI / 180;
          const rotatedSole = sole + scale * (Math.max(21 * Math.sin(angle), -10 * Math.sin(angle)) + soleOffset * (Math.cos(angle) - 1));
          assert.ok(rotatedSole <= 730 + 1e-6, 'Sudut sepatu membuat sol menembus lantai');
        }
        assert.ok(current.some(({x, sole}, index) =>
          Math.abs(sole - 730) < 1e-6 && Math.abs(x - previous[index].x) < 1e-6));
        previous = current;
        for (const leg of [pose.leftLeg, pose.rightLeg]) {
          const [upper, lower] = lengths(leg);
          close(upper, 46);
          close(lower, 42);
        }
      }
      close(poseFor({...options, walking: {distance: 280, progress: 1}}).rootX, 407 + 280 * facing);
    }
  }
});

test('telapak menggenggam di titik kontak dan jangkauan berlebih tidak meregangkan lengan', () => {
  const first = poseFor({x: 687, ground: 730, scale: 1.23, tilt: 10, reach: {x: 776, y: 589}, gesture: 'grip', handAngle: 0});
  const second = poseFor({x: 1159, ground: 744, scale: 1.2, tilt: 10, reach: {x: 1255, y: 604}, gesture: 'grip', handAngle: 0});
  close(first.hand.x, 776);
  close(first.hand.y, 589);
  close(second.hand.x, 1255);
  close(second.hand.y, 604);
  close(first.frontArm.end.x + 7, (first.hand.x - first.rootX) / first.scale);
  const extended = poseFor({x: 415, ground: 730, reach: {x: 1800, y: 250}});
  const [upper, lower] = lengths(extended.frontArm);
  close(upper, 33);
  close(lower, 31);
});

test('jangkauan jongkok meletakkan penanda dekat tanah dengan kedua telapak menapak', () => {
  const scale = 1.23;
  const ground = 735;
  const shadow = rayAtHeight({x: 776, y: 477}, 730, exampleAngle);
  const marker = {x: shadow.x, y: shadow.y - 7};
  const options = {x: 718, ground, scale, turn: 0.8, reach: marker, gesture: 'grip', handAngle: 57};
  for (let i = 0; i <= 60; i++) {
    const phase = i / 60;
    const pose = poseFor({...options, tilt: 9 + 31 * phase, crouch: 57 * phase, reachWeight: phase});
    for (const foot of feet(pose)) close(foot.sole, ground);
    for (const leg of [pose.leftLeg, pose.rightLeg]) {
      const [upper, lower] = lengths(leg);
      close(upper, 46);
      close(lower, 42);
    }
    if (i === 60) {
      close(pose.hand.x, marker.x);
      close(pose.hand.y, marker.y);
    }
  }
});

test('profil jalan mengikuti hadap dan kembali dengan mulus saat berhenti', () => {
  for (const facing of [-1, 1]) {
    const options = {x: 400, ground: 700, facing};
    const poseAt = (progress) => poseFor({...options, walking: {distance: 156, progress}});
    close(poseAt(0).torsoTurn, 0);
    close(poseAt(0.5).torsoTurn, 1);
    close(poseAt(1).torsoTurn, 0);
    assert.equal(poseAt(0.5).facing, facing);
    assert.ok((poseAt(0.51).rootX - poseAt(0.5).rootX) * facing > 0);
    assert.ok(poseAt(0.065).torsoTurn > 0 && poseAt(0.065).torsoTurn < 1);
    assert.ok(poseAt(0.96).torsoTurn > 0 && poseAt(0.96).torsoTurn < 1);
  }
});

test('ujung telunjuk mencapai target panggung saat arah karakter dicerminkan', () => {
  const aim = {x: 1248, y: 506};
  const pose = poseFor({x: 1354, ground: 705, scale: 1.24, facing: -1,
    reach: aim, gesture: 'point', handAngle: -58, tilt: 8});
  close(pose.hand.x, aim.x);
  close(pose.hand.y, aim.y);
  assert.equal(pose.gestureWeight, 1);
  assert.ok((pose.hand.x - pose.rootX) / -pose.scale > pose.frontArm.end.x);
});

test('wajah depan simetris dan profil menyisakan satu mata', () => {
  const front = faceGeometry(0);
  close(front.eyes[0].x, -front.eyes[1].x);
  close(front.eyes[0].y, front.eyes[1].y);
  close(front.mouthX, 0);
  close(front.nose, 0);
  assert.equal(front.eyes.filter((eye) => eye.visible > 0).length, 2);

  const profile = faceGeometry(1);
  assert.deepEqual(profile.eyes.map(({visible}) => visible), [1, 0]);
  assert.ok(profile.nose > 0);
  assert.ok(profile.nearEarX < profile.mouthX && profile.mouthX < profile.eyes[0].x);
});

test('mata jauh keluar dari pandangan sebelum profil hidung terbentuk', () => {
  for (const gaze of [-1, 0, 1]) {
    let previousVisibility = 1;
    for (let i = 0; i <= 720; i++) {
      const {eyes: [near, far], nose} = faceGeometry(i / 720, gaze, 1);
      assert.equal(near.visible, 1);
      assert.ok(far.visible <= previousVisibility + 1e-9);
      if (far.visible > 0) {
        assert.equal(nose, 0);
        assert.ok(near.x < far.x);
      }
      for (const eye of [near, far].filter(({visible}) => visible > 0)) {
        assert.ok(Math.abs(eye.x) + 3.35 * eye.width < 33);
      }
      previousVisibility = far.visible;
    }
  }
});
