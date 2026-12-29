export function heroArt(scene){
 const g=scene.make.graphics({add:false});
 const poly=(c,p)=>{g.fillStyle(c);g.fillPoints(p.map(([x,y])=>({x,y})),true);};
 const rect=(c,x,y,w,h)=>{g.fillStyle(c);g.fillRect(x,y,w,h);};
 const limb=(c,x,y,kx,ky,fx,fy,w)=>{poly(c,[[x-w,y],[x+w,y],[kx+w,ky],[fx+w,fy],[fx-w,fy],[kx-w,ky]]);};
 const frame=(name,step,air=0)=>{
 g.clear();
 const skin=0xe0b39a,shade=0xb98370,hair=0x30282e,shirt=0x22232a;
 poly(hair,[[12,3],[24,1],[30,5],[32,11],[29,23],[25,28],[25,33],[11,33],[8,26],[10,14],[9,8]]);
 poly(0x493940,[[12,5],[24,3],[28,6],[17,7],[13,17],[11,25],[10,19]]);
 poly(skin,[[20,8],[28,9],[30,15],[33,17],[30,19],[30,23],[26,26],[20,23],[17,16]]);
 rect(0x493b39,25,11,4,1);rect(0x6a8272,26,13,3,2);rect(0x25272a,28,13,1,2);rect(0xa96961,28,21,2,1);rect(0xefc5a9,28,16,2,2);rect(0xc8917d,23,20,3,2);
 poly(hair,[[11,8],[24,5],[27,8],[20,10],[18,19],[19,27],[15,32],[10,30]]);
 rect(shade,20,24,6,5);rect(0x1b1c22,18,26,10,4);rect(0x45434a,19,27,7,1);
 poly(shirt,[[18,27],[27,27],[30,34],[28,43],[29,50],[13,50],[15,41],[13,33]]);
 poly(0x35363e,[[16,30],[20,29],[19,43],[16,47],[15,39]]);
 poly(0x44434b,[[13,49],[29,49],[30,59],[22,60],[20,56],[18,60],[11,59]]);
 rect(0x66636a,14,50,13,1);rect(0x303139,13,57,6,2);rect(0x303139,23,57,6,2);rect(0x57545b,27,51,1,6);
 const a=air===1?-5:air===2?3:step,b=air===1?5:air===2?-3:-step, lift=air===1?5:air===2?2:0;
 limb(shade,16,58,16+a*.5,66-lift,16+a,72-lift,2.7);rect(shade,13+a,72-lift,9,3);
 limb(skin,25,58,25+b*.5,66-lift,25+b,72-lift,2.7);rect(skin,22+b,72-lift,9,3);rect(0xf0c6a9,24+b,72-lift,5,1);
 const arm=air===1?5:air===2?-4:step;
 limb(0x292a31,24,31,24+arm*.5,42,24+arm,49,2.5);
 rect(0x42424a,22+arm,46,5,3);rect(skin,22+arm,49,5,6);rect(shade,22+arm,53,1,2);
 g.generateTexture(name,40,76);
 };
 frame('hero-idle',0);frame('hero-walk-a',5);frame('hero-walk-b',-5);frame('hero-walk-c',2);frame('hero-walk-d',-2);frame('hero-walk-e',3);frame('hero-walk-f',-3);frame('hero-air',0,1);frame('hero-fall',0,2);g.destroy();
}
