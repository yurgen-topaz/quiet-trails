export function kitchenArt(scene,g){
 const r=(c,x,y,w,h,a=1)=>{g.fillStyle(c,a);g.fillRect(x,y,w,h);};
 const e=(c,x,y,w,h,a=1)=>{g.fillStyle(c,a);g.fillEllipse(x,y,w,h);};
 // Tiled backsplash and upper cupboards.
 r(0xd6c6ae,1275,315,280,60);
 for(let y=315;y<375;y+=15)for(let x=1275;x<1555;x+=28){r(0xe9dfca,x+1,y+1,26,13);}
 for(let x=1280;x<1540;x+=65){r(0x85694d,x,250,62,65);r(0xd0b899,x+3,253,56,59);r(0xb79b78,x+7,257,48,51);r(0xd9c4a4,x+10,260,42,45);r(0x66584a,x+49,281,3,12);}
 r(0x9b8060,1280,380,270,80);r(0x66584a,1275,374,280,8);r(0x806347,1275,382,280,4);
 for(let x=1290;x<1540;x+=65){r(0xd0b899,x,390,56,60);r(0xb59a78,x+4,394,48,52);r(0xd8c2a0,x+7,397,42,46);r(0x66584a,x+20,399,16,3);}
 // Sink, stove and kettle.
 r(0x82918d,1295,369,62,6);r(0x526561,1300,370,52,3);r(0x8e9d99,1323,350,4,20);r(0x8e9d99,1323,350,13,4);
 r(0x474947,1430,370,65,6);e(0x77756b,1447,371,22,4);e(0x77756b,1478,371,22,4);
 e(0xa87a4f,1475,357,25,26);r(0x6a5441,1466,339,18,4);r(0x6a5441,1487,349,7,13);r(0xc69b6b,1458,350,8,5);
 const steam=scene.add.circle(1460,343,4,0xf5eee0,.4);scene.tweens.add({targets:steam,y:320,alpha:0,scale:2,duration:1600,repeat:-1});
 // Window curtains, plants and herbs.
 r(0x79614b,1630,247,210,4);
 for(let x=1635;x<1680;x+=7)r(0xf5ead8,x,252,6,122,.7);
 for(let x=1790;x<1836;x+=7)r(0xf5ead8,x,252,6,122,.7);
 r(0x85694d,1565,270,52,4);
 for(let i=0;i<3;i++){const x=1573+i*16;r(0x8a6e4b,x,274,2,23);e(0x71865b,x,295,12,23);r(0xb99c65,x-3,282,7,2);}
 // Dining table, two chairs, table runner and cups.
 for(const x of [1655,1870]){r(0x8a674a,x,385,6,75);r(0xa3825d,x,420,40,8);r(0x8a674a,x+32,428,6,32);}
 r(0x8a674a,1700,395,170,10);r(0xb18a61,1700,392,170,5);r(0x8a674a,1710,405,9,55);r(0x8a674a,1850,405,9,55);
 r(0x9baf88,1760,390,55,7);r(0xe6d7bd,1730,381,12,11);r(0xe6d7bd,1742,383,4,5);r(0xe6d7bd,1820,381,12,11);
 // Grain, recessed shadows and table edge highlights.
 for(let i=0;i<11;i++){const x=1706+i*14;r(0x62452f,x,399,9,1,.35);}
 for(let x=1290;x<1540;x+=65){r(0x70573f,x+9,445,38,2,.22);r(0xffffff,x+11,402,1,38,.22);}
 for(let i=0;i<5;i++){r(0xc7a779,1712,411+i*8,2,5,.45);r(0xc7a779,1852,411+i*8,2,5,.45);}
 // Shelved jars and warm hanging light.
 r(0x87694d,1850,300,120,6);
 for(let i=0;i<4;i++){const x=1860+i*25;r(0xb7c4a4,x,280,15,20,.85);r([0x78966b,0xc3a26b,0x9a6d55,0x91b6b3][i],x+2,288,11,10);r(0x806347,x-1,277,17,4);}
 r(0x695343,1780,0,2,236);e(0xffd88b,1781,250,90,70,.10);e(0xe4c28a,1781,244,38,18);r(0xffe6aa,1774,250,14,4);
}
