import {supported} from '../scenes/forest-layout.js';
export function forestArt(scene,width){
 const far=scene.add.graphics().setScrollFactor(.25);
 scene.sun=scene.add.circle(760,95,52,0xffe6ae).setScrollFactor(.25).setDepth(-1);scene.moon=scene.add.graphics().setScrollFactor(.25).setDepth(-1).setAlpha(0);scene.moon.fillStyle(0xe1eaff);scene.moon.beginPath();scene.moon.arc(760,95,29,Math.PI*.35,Math.PI*1.65,false);scene.moon.arc(777,95,29,Math.PI*1.46,Math.PI*.54,true);scene.moon.closePath();scene.moon.fillPath();
 for(let x=-100;x<width;x+=190){far.fillStyle(0x9dbba2);far.fillTriangle(x-100,460,x+60,95+(x%90),x+230,460);}
 const haze=scene.add.graphics().setScrollFactor(.38);
 for(let x=-80;x<width;x+=83){const h=150+Math.abs(x*13%110);haze.fillStyle(0x87a993,.65);haze.fillRect(x+12,460-h,7,h);haze.fillTriangle(x-30,460-h/3,x+15,460-h-35,x+60,460-h/3);}
 const mid=scene.add.graphics().setScrollFactor(.55);
 for(let x=-50;x<width;x+=105){const h=120+((x+100)*17%100);mid.fillStyle(0x72977e);mid.fillRect(x,460-h,13,h);mid.fillEllipse(x+6,460-h,78,132);mid.fillEllipse(x-17,480-h,52,84);mid.fillEllipse(x+29,474-h,60,95);}
 const near=scene.add.graphics();
 const random=(n)=>{const v=Math.sin(n*127.1+311.7)*43758.5453;return v-Math.floor(v);};
 const polygon=(c,p)=>{near.fillStyle(c);near.fillPoints(p.map(([x,y])=>({x,y})),true);};
 for(let x=45;x<width;x+=155){
 const h=180+x%95,y=460-h,w=18+Math.floor(random(x)*14);if(!supported(x,w+4,w+19))continue;
 polygon(0x465747,[[x-w,460],[x-8,439],[x-5,y+20],[x+5,y],[x+w,y+8],[x+w-5,438],[x+w+15,460]]);
 polygon(0x6b6850,[[x,456],[x+4,y+12],[x+12,y+15],[x+8,430],[x+19,456]]);
 for(let j=0;j<14;j++){near.fillStyle(j%2?0x394e40:0x827658);near.fillRect(x+Math.floor(random(x+j)*w),y+25+j*(h-35)/14,2,8+Math.floor(random(j+x)*12));}
 polygon(0x465747,[[x+5,y+90],[x-44,y+30],[x-39,y+23],[x+13,y+70]]);
 polygon(0x52634a,[[x+12,y+80],[x+56,y+20],[x+61,y+24],[x+20,y+95]]);
 near.fillStyle(0x345843);near.fillEllipse(x+8,y,145,105);
 for(let j=0;j<90;j++){const a=random(x+j*3)*6.283,b=Math.sqrt(random(x+j*7+1));const px=x+8+Math.cos(a)*b*76,py=y+Math.sin(a)*b*57;near.fillStyle([0x345843,0x42664e,0x527b50,0x668b55,0x829963][Math.floor(random(x+j*11)*5)]);near.fillRect(Math.floor(px/3)*3,Math.floor(py/3)*3,6+Math.floor(random(j+x)*14),5+Math.floor(random(j+x+1)*11));}
 }
 for(let x=65;x<width;x+=97){if(!supported(x,18,37))continue;const y=460;polygon(0x52635a,[[x-14,y],[x-10,y-12],[x+4,y-18],[x+16,y-9],[x+20,y]]);polygon(0x849083,[[x-10,y-12],[x+4,y-18],[x+12,y-11],[x-4,y-8]]);if(x%3===0){near.fillStyle(0xdac6a0);near.fillRect(x+25,y-9,3,9);near.fillStyle(0xa75e48);near.fillRect(x+20,y-13,13,5);near.fillStyle(0xe9d5a1);near.fillRect(x+24,y-12,2,2);}}
 const details=scene.add.graphics();
 for(let x=38;x<width;x+=73){if(!supported(x,18,18))continue;const h=12+Math.floor(random(x)*13);details.fillStyle(0x395e42);details.fillRect(x,460-h,2,h);for(let j=0;j<4;j++){const y=458-j*4;details.fillStyle(j%2?0x73934f:0x527b48);details.fillTriangle(x,y,x-13+j*2,y-6,x,y-3);details.fillTriangle(x+1,y,x+13-j*2,y-7,x+1,y-3);}details.fillStyle(0x819557,.7);details.fillEllipse(x,459,27,4);}

 for(let x=25;x<width;x+=47){if(!supported(x,4,4))continue;const h=5+x%9;details.fillStyle(0x567b49);details.fillRect(x,460-h,2,h);details.fillRect(x-3,462-h,2,4);if(x%3===0){details.fillStyle(0xe9d5a1);details.fillRect(x-2,457-h,6,3);details.fillStyle(0xd3a34f);details.fillRect(x,457-h,2,2);}}
}
export function groundTexture(g){
g.clear();g.fillStyle(0x795b43);g.fillRect(0,0,32,32);
for(let i=0;i<15;i++){g.fillStyle(i%2?0x654b3a:0x92704e);g.fillRect((i*13)%30,(i*7)%30,2+i%4,2+i%3);}
for(let i=0;i<5;i++){g.fillStyle(0x9e825e,.6);g.fillRect((i*17+3)%29,(i*11+8)%29,3,1);}
g.generateTexture('ground',32,32);
g.clear();g.fillStyle(0x42633d);g.fillRect(0,0,32,8);g.fillStyle(0x77964e);g.fillRect(0,0,32,4);for(let i=0;i<8;i++){g.fillStyle(i%2?0x9ab45e:0x577a40);g.fillRect(i*4,0,3,3+i%5);}g.generateTexture('grass-top',32,8);
}
export function decoratePlatform(scene,x,y,w,h){
scene.add.tileSprite(x+w/2,y+4,w,8,'grass-top');
const g=scene.add.graphics();
for(let i=14;i<w-10;i+=39){const px=x+i;const k=(px*17)%11;g.fillStyle(0x527747);g.fillRect(px,y-4-k%5,2,4+k%5);g.fillRect(px-3,y-3,3,2);if(k<3){g.fillStyle(0xe9d5a1);g.fillRect(px-2,y-8,6,3);g.fillStyle(0xd3a34f);g.fillRect(px,y-8,2,2);}}
}
