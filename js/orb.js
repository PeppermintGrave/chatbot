import { state } from "./state.js";
import { volume } from "./audio.js";

export function startOrb(canvas) {
const g=canvas.getContext('2d');
let level=0;
function draw(t){
  let v=volume();
  if(state.mode==='listening'&&v<.02)v=.15+.1*Math.sin(t/150);
  if(state.mode==='thinking')v=.2+.15*Math.sin(t/90);
  level+=(v-level)*.25;
  const R=130+level*90;
  g.clearRect(0,0,600,600);
  const glow=g.createRadialGradient(300,300,10,300,300,R*1.6);
  glow.addColorStop(0,'#fff');glow.addColorStop(.25,'#5fe1ff');
  glow.addColorStop(.6,'rgba(0,130,220,.35)');glow.addColorStop(1,'rgba(0,80,160,0)');
  g.fillStyle=glow;g.beginPath();g.arc(300,300,R*1.6,0,7);g.fill();
  g.strokeStyle='#8beaff';
  for(let i=0;i<3;i++){
    g.lineWidth=3-i*.7;g.beginPath();
    for(let a=0;a<=6.29;a+=.05){
      const w=R+i*22+Math.sin(a*(5+i*2)+t/(300-i*60))*(4+level*30);
      g.lineTo(300+Math.cos(a)*w,300+Math.sin(a)*w)}
    g.closePath();g.stroke()}
  requestAnimationFrame(draw);
}
requestAnimationFrame(draw);
}
