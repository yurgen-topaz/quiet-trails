export function heroArt(scene){
 const g=scene.make.graphics({add:false});
 const rect=(c,x,y,w,h)=>{g.fillStyle(c);g.fillRect(x,y,w,h);};
 const frame=(name,step,air=false)=>{
 g.clear();
 const skin=0xd9ad91,shade=0xb68169,hair=0x302a31,shirt=0x22232a;
 rect(hair,10,2,20,29);rect(0x44343a,12,2,15,4);
 rect(skin,18,8,13,16);rect(skin,29,15,4,5);rect(0x687d70,26,12,3,2);
 rect(hair,10,6,8,26);rect(hair,17,5,12,4);rect(shade,20,24,7,5);
 rect(shirt,13,27,15,24);rect(0x383941,14,28,4,18);
 rect(0x44434b,12,49,17,10);
 const a=air?-4:step,b=air?4:-step;
 rect(shade,13,58,6,12);rect(shade,13+a,68,6,5);rect(shade,13+a,72,9,3);
 rect(skin,23,58,6,12);rect(skin,23+b,68,6,5);rect(skin,23+b,72,9,3);
 rect(shirt,24,29,6,16);rect(shirt,24+step,42,5,9);rect(skin,24+step,50,5,5);
 g.generateTexture(name,40,76);
 };
 frame('hero-idle',0);frame('hero-walk-a',4);frame('hero-walk-b',-4);frame('hero-walk-c',2);frame('hero-walk-d',-2);frame('hero-air',0,true);frame('hero-fall',2,true);g.destroy();
}
