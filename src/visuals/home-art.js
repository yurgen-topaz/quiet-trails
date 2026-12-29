import {utilityRoomsArt} from './utility-rooms-art.js';
import {kitchenArt} from './kitchen-art.js';
import {bedroomArt} from './bedroom-art.js';
export const HOME_WIDTH=2400;
export const EXIT_X=1130;
export function homeArt(scene){
 const g=scene.add.graphics();
 const rect=(c,x,y,w,h)=>{g.fillStyle(c);g.fillRect(x,y,w,h);};
 const rooms=[[0,760,0xd7c9b5,'Спальня'],[760,480,0xcbb89d,'Прихожая'],[1240,760,0xe0cfaf,'Кухня'],[2000,400,0xc6b18f,'Кладовая']];
 for(const [x,w,c,name] of rooms){rect(c,x,0,w,460);for(let i=0;i<12;i++){g.fillStyle(0x624b38,.012*(12-i));g.fillRect(x,i*12,w,12);}g.fillStyle(0xffffff,.09);g.fillRect(x,425,w,3);rect(0x9a8065,x,445,w,15);scene.add.text(x+w/2,205,name,{fontSize:'18px',color:'#54483c'}).setOrigin(.5);}
 rect(0x795b43,0,460,HOME_WIDTH,80);
 for(let x=0;x<HOME_WIDTH;x+=64){rect(0x947453,x,460,62,7);rect(0x654b39,x,480,2,60);for(let j=0;j<5;j++){const y=475+j*13+(x%7);g.fillStyle(j%2?0xb08a62:0x523e30,.18);g.fillRect(x+5+(j*11)%25,y,18+(x+j*7)%23,1);}}
 for(const x of [760,1240,2000]){rect(0x705742,x-9,0,18,330);rect(0x94765a,x-16,318,32,12);}
 const window=(x,y,w,h)=>{rect(0x745a45,x-6,y-6,w+12,h+12);rect(0x91b6b3,x,y,w,h);rect(0xd0dfca,x+w/2-3,y,6,h);rect(0xd0dfca,x,y+h/2-3,w,6);rect(0x8c7157,x-12,y+h,w+24,8);};
 window(1640,255,190,115);
 // Furniture silhouettes are provisional; detailed art follows.
 for(const [x,w] of [[70,230],[320,45],[530,145],[1280,270],[1655,255],[2040,130]]){g.fillStyle(0x49392e,.16);g.fillEllipse(x+w/2,458,w+18,12);}
 bedroomArt(scene,g);
 kitchenArt(scene,g);
 utilityRoomsArt(scene,g,EXIT_X);
 scene.add.text(EXIT_X,292,'В лес',{fontSize:'16px',color:'#47392c'}).setOrigin(.5);
}
