// Change the target speed and watch the wheel take time to catch up.
let wheel, hinge;

function setup() {
  const stand = new Cube(0, 1.2, -0.5, 0.5, 2.4, 0.4, 'static');
  stand.color = 'slateblue';
  new Cube(0, 0.1, -0.5, 2.8, 0.2, 1.6, 'static').color = 'slateblue';
  wheel = new Cylinder(0, 2.4, 0, 3.6, 0.35, 3.6);
  wheel.rotation.x = 90;
  wheel.texture = 'stripes';
  const hub = new Cylinder(0, 2.4, 0.3, 0.5, 0.2, 0.5, 'static');
  hub.rotation.x = 90;
  hub.color = 'slateblue';
  hinge = new HingeJoint(stand, wheel, {
    anchor: [0, 2.4, 0], axis: [0, 0, 1],
    motorSpeed: 3, maxMotorTorque: 60
  });
  camera.pos = [2, 3, 5.5];
  camera.lookAt(0, 2.2, 0);
}

function update() {
  if (kb.presses('f')) hinge.motorSpeed = 3;
  if (kb.presses('r')) hinge.motorSpeed = -3;
  if (kb.presses('space')) hinge.motorSpeed = 0;
  if (kb.presses('c')) hinge.motorSpeed = null;
}

function drawTop() {
  fill('white');
  textSize(14);
  text('F forward   R reverse   Space brake   C coast', 12, 12);
  const target = hinge.motorSpeed === null ? 'off' : hinge.motorSpeed.toFixed(1);
  text('Target ' + target + '   Speed ' + wheel.angularVelocity.z.toFixed(1) + ' degrees/frame', 12, 32);
}
