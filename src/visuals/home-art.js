export const HOME_WIDTH=2400;
export const EXIT_X=1130;
export function homeArt(scene){
 const g=scene.add.graphics();
 const rect=(c,x,y,w,h)=>{g.fillStyle(c);g.fillRect(x,y,w,h);};
 const rooms=[[0,760,0xd7c9b5,'Спальня'],[760,480,0xcbb89d,'Прихожая'],[1240,760,0xe0cfaf,'Кухня'],[2000,400,0xc6b18f,'Кладовая']];
 for(const [x,w,c,name] of rooms){rect(c,x,0,w,460);rect(0x9a8065,x,445,w,15);scene.add.text(x+w/2,205,name,{fontSize:'18px',color:'#54483c'}).setOrigin(.5);}
 rect(0x795b43,0,460,HOME_WIDTH,80);
 for(let x=0;x<HOME_WIDTH;x+=64){rect(0x947453,x,460,62,7);rect(0x654b39,x,480,2,60);}
 for(const x of [760,1240,2000]){rect(0x705742,x-9,0,18,330);rect(0x94765a,x-16,318,32,12);}
 const window=(x,y,w,h)=>{rect(0x745a45,x-6,y-6,w+12,h+12);rect(0x91b6b3,x,y,w,h);rect(0xd0dfca,x+w/2-3,y,6,h);rect(0xd0dfca,x,y+h/2-3,w,6);rect(0x8c7157,x-12,y+h,w+24,8);};
 window(200,265,190,115);window(1640,255,190,115);
 // Furniture silhouettes are provisional; detailed art follows.
 rect(0x775541,80,410,220,50);rect(0xe5d9c2,80,395,220,23);rect(0x829783,135,394,165,25);
 rect(0x8b6a4e,530,275,145,185);rect(0xb69b77,538,283,62,168);rect(0xb69b77,605,283,62,168);
 rect(0x745640,EXIT_X-38,320,76,140);rect(0xd6b36f,EXIT_X+24,389,6,6);
 rect(0x9b8060,1280,380,270,80);rect(0x66584a,1275,374,280,8);for(let x=1290;x<1540;x+=65)rect(0xd0b899,x,390,56,60);
 rect(0x8a674a,1700,395,170,10);rect(0x8a674a,1710,405,9,55);rect(0x8a674a,1850,405,9,55);
 rect(0x795b43,2180,275,170,185);rect(0xa58a65,2188,283,154,169);for(const y of [325,380,435]){rect(0x694e39,2180,y,170,8);for(let x=2200;x<2330;x+=42){rect(0xb69b77,x,y-24,28,24);rect(0x806344,x,y-24,28,4);}}rect(0x98734e,2040,414,90,46);rect(0x715338,2036,410,98,8);
 scene.add.text(EXIT_X,292,'В лес',{fontSize:'16px',color:'#47392c'}).setOrigin(.5);
}
