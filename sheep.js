"use strict";

// One exposure per ticket. Frame zero catches the sheep in full extension.
function sheepFrame(seq=1) {
  return (seq+11)%16;
}

function overprintSheep(gray,w,h,frame) {
  // Hoof and fetlock positions in ground coordinates. Offset the far pair
  // by two exposures so each foot lands separately.
  const fore=[[76,3,60,6],[61,0,51,9],[44,0,41,12],[27,0,31,12],[9,2,20,12],[-1,10,16,14],[2,16,21,15],[13,20,29,15],[27,21,39,15],[43,23,48,16],[56,24,55,17],[68,26,61,23],[78,26,67,27],[83,23,70,24],[86,17,70,19],[84,10,66,14]];
  const rear=[[3,23,-23,25],[13,19,-14,20],[18,14,-6,16],[21,8,-1,12],[18,2,0,9],[5,0,-10,9],[-12,0,-21,10],[-29,0,-33,11],[-46,0,-47,11],[-63,2,-57,13],[-76,8,-62,19],[-84,17,-66,24],[-79,25,-63,29],[-63,29,-54,30],[-42,28,-46,30],[-18,25,-35,27]];
  const height=[55,51,47,44,42,40,40,43,47,53,59,64,67,67,64,60];
  const mask=newCanvas(w,h), c=mask.getContext("2d");
  const scale=Math.min(w*.58/180,h*.49/122);
  const phase=frame*Math.PI/8, lift=height[frame];
  const tilt=.11*Math.cos(phase-.4);
  c.translate(w/2-4*scale,h/2+9*scale);
  c.scale(scale,scale);

  // Taper each joint toward the hoof. The torso stays registered even
  // when the hindquarters tuck under the chest.
  function bone(x,y,r,u,v,t) {
    const angle=Math.atan2(v-y,u-x), dx=Math.sin(angle),dy=-Math.cos(angle);
    c.beginPath();
    c.moveTo(x+dx*r,y+dy*r);
    c.lineTo(u+dx*t,v+dy*t);
    c.lineTo(u-dx*t,v-dy*t);
    c.lineTo(x-dx*r,y-dy*r);
    c.fill();
    c.beginPath();c.arc(x,y,r,0,2*Math.PI);c.fill();
  }
  for(const offset of [14,16]){
    for(const front of [false,true]){
      const [fx,fy,ax,ay]=(front?fore:rear)[(frame+offset)%16];
      const root=front?30:-32, y=root*tilt+3;
      const knee=root+(ax-root)*.48+(front?3:10);
      const joint=y+(lift-ay-y)*.55;
      bone(root,y,front?11:16,knee,joint,front?5:7);
      const hock=front?knee+(ax-knee)*.52:knee-9+(ax-knee)*.58;
      const bend=joint+(lift-ay-joint)*.58;
      bone(knee,joint,front?5:7,hock,bend,3.6);
      bone(hock,bend,3.6,ax,lift-ay,2.4);
      bone(ax,lift-ay,2.5,fx,lift-fy-2,2.7);
      bone(fx,lift-fy-2,3,fx+4,lift-fy,1.3);
    }
  }
  c.rotate(tilt);
  c.fill(new Path2D("M-49 1 Q-55 -6 -61 -5 Q-59 -10 -49 -12 C-35 -36 -4 -16 24 -23 Q39 -27 49 -37 L61 -24 Q52 -17 49 -3 C43 23 22 25 4 22 Q-20 19 -28 23 Q-49 22 -49 1Z"));
  c.translate(50,-31);
  c.rotate(.09*Math.sin(phase));
  c.fill(new Path2D("M-6 -3 Q-18 -5 -17 -10 Q-12 -13 -3 -11 C6 -16 16 -13 20 -7 L29 4 Q30 10 24 11 L11 9 Q6 9 2 6 L-5 6Z"));

  // Fixed dry ink grain preserves the same texture on repeat prints.
  // Blend before error diffusion so even the binary printer sees pale ink.
  const alpha=c.getImageData(0,0,w,h).data;
  // Keep the ink polarity independent of the moving legs.
  let light=0,count=0;
  for(let y=Math.floor(h*.35);y<h*.65;y+=3){
    for(let x=Math.floor(w*.3);x<w*.7;x+=3){
      light+=gray[y*w+x];count++;
    }
  }
  const ink=light<count*106?255:0;
  for(let i=0;i<gray.length;i++){
    const coverage=alpha[i*4+3];
    if(!coverage)continue;
    const hash=Math.imul(i,0x9e3779b1);
    const grain=(Math.imul(hash^(hash>>>16),0x85ebca6b)>>>0)/4294967296;
    if(grain>.12)gray[i]+=(ink-gray[i])*.23*coverage/255;
  }
}
