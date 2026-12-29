export function bedroomArt(scene,g){
 const r=(c,x,y,w,h,a=1)=>{g.fillStyle(c,a);g.fillRect(x,y,w,h);};
 const e=(c,x,y,w,h,a=1)=>{g.fillStyle(c,a);g.fillEllipse(x,y,w,h);};
 // Subtle patterned wallpaper and skirting.
 for(let y=8;y<445;y+=36)for(let x=12+(y%72?18:0);x<748;x+=36){r(0xb9a98e,x,y,2,7,.55);r(0xb9a98e,x-3,y+3,8,2,.55);}
 r(0x9a8065,0,445,750,15);
 // Window, distant forest and translucent curtains.
 r(0x755b49,194,259,202,127);r(0x8eaaa9,200,265,190,115);
 for(let x=205;x<390;x+=24){g.fillStyle(0x557c70);g.fillTriangle(x-10,380,x+5,302+(x%19),x+20,380);}
 e(0xf3e7c2,345,285,22,22);r(0xe4ddca,292,265,6,115);r(0xe4ddca,200,319,190,5);
 r(0x795b43,186,380,218,8);r(0x695343,183,250,224,4);
 for(let x=190;x<239;x+=7)r(0xf5eddf,x,255,6,131,.68);
 for(let x=352;x<401;x+=7)r(0xf5eddf,x,255,6,131,.68);
 // Bed, layered linen and quilt.
 r(0x684d3e,70,362,13,98);r(0x957052,83,369,8,78);r(0x755441,80,418,220,35);r(0x5d4436,88,453,9,7);r(0x5d4436,283,453,9,7);
 r(0xe3d8c6,80,395,220,23);r(0xf5ead9,91,386,48,18);r(0xd0c3b0,94,400,43,4);
 r(0x829783,140,394,160,29);r(0x657d70,140,417,160,6);for(let x=148;x<300;x+=16)r(0xa6b29a,x,396,2,20);
 // Wardrobe with recessed panels and handles.
 r(0x70543e,530,275,145,185);r(0x9a7958,525,270,155,8);
 for(const x of [538,605]){r(0xb69b77,x,283,62,168);r(0x9b805f,x+5,289,52,155);r(0xc3aa86,x+8,292,46,149);}
 r(0x6a533d,592,360,3,13);r(0x6a533d,610,360,3,13);
 // Rug, nightstand, potted plant and warm lamp.
 e(0xb79b80,375,455,150,10);r(0x8b684b,320,411,45,49);r(0xa88763,316,407,53,7);r(0xc7a67a,325,420,35,3);
 r(0x8b6a4e,341,384,4,23);e(0xf8d78a,343,374,48,48,.12);r(0xe7c58a,330,370,26,15);
 r(0xa16e50,414,430,23,30);for(let i=0;i<5;i++){r(0x52775c,424,398+i*5,3,32-i*5);e(0x73936a,414+i*5,405+i*4,15,7);}
 // Wood grain and fabric highlights.
 for(let i=0;i<14;i++){const x=85+i*15;r(0x4f392e,x,431+(i%3)*5,10,1,.28);r(0xd0a47a,x,426+(i%4)*4,8,1,.24);}
 for(let i=0;i<12;i++){const x=148+i*12;r(0xc5cdb1,x,397,7,1,.5);r(0x526d61,x,412,7,1,.35);}
 for(const x of [546,613])for(let i=0;i<10;i++)r(0x987653,x+3+(i*7)%32,302+i*13,1,8,.28);
 r(0x785b45,454,307,46,35);r(0xe4d4b8,458,311,38,27);e(0x9cae89,477,324,20,15);r(0x718365,475,318,3,14);
 // Small animated fairy lights, no physics bodies.
 const bulbs=[];for(let i=0;i<12;i++){const x=190+i*19,y=243+Math.sin(i/11*Math.PI)*13;r(0x776b56,x,y-4,2,5);const glow=scene.add.circle(x,y,7,0xffd58b,.14);const bulb=scene.add.rectangle(x,y,3,5,0xffe6aa);bulbs.push(glow,bulb);}
 scene.tweens.add({targets:bulbs,alpha:{from:.55,to:1},duration:1800,yoyo:true,repeat:-1});
}
