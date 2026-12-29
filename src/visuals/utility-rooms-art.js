export function utilityRoomsArt(scene,g,exit){
 const r=(c,x,y,w,h,a=1)=>{g.fillStyle(c,a);g.fillRect(x,y,w,h);};
 const e=(c,x,y,w,h,a=1)=>{g.fillStyle(c,a);g.fillEllipse(x,y,w,h);};
 // Hall: panelled door, mirror, coat hooks, bench and runner.
 r(0x69513d,exit-45,310,90,150);r(0x947352,exit-36,320,72,140);
 for(const y of [330,397]){r(0x77583e,exit-27,y,54,49);r(0xa48661,exit-23,y+4,46,41);}
 r(0xd6b36f,exit+24,389,6,6);
 r(0x826348,795,285,112,10);for(let x=805;x<900;x+=25){r(0x694e39,x,295,4,10);r(0x694e39,x,302,9,3);}
 r(0x71816c,812,305,32,63);r(0x596b5a,805,309,9,46);r(0x596b5a,844,309,9,46);
 r(0x8c6b50,865,307,28,47);
 r(0x87664a,950,278,62,100);r(0xaac0b9,956,284,50,88);r(0xdce3d6,963,290,5,69,.65);
 r(0x795b43,800,412,112,10);r(0x9d7c58,796,408,120,7);r(0x795b43,807,422,9,38);r(0x795b43,894,422,9,38);
 e(0x9f8069,1000,455,150,10);e(0xc3a487,1000,455,125,6);
 r(0x795b43,1050,275,4,20);r(0x69513d,1040,295,24,30);r(0xffd68c,1045,300,14,20);e(0xffd68c,1052,310,80,85,.12);
 // Pantry: shelves, labelled jars, baskets, chest and crystals.
 r(0x795b43,2180,275,170,185);r(0xa58a65,2188,283,154,169);
 for(const y of [325,380,435])r(0x694e39,2180,y,170,8);
 for(let i=0;i<5;i++){const x=2195+i*29;r(0xc4cdb0,x,297,19,28,.9);r([0x78966b,0xb36e55,0xd3b576,0x829783,0xa18b69][i],x+2,307,15,16);r(0x806344,x-1,294,21,5);r(0xe4d6b6,x+4,310,11,6);}
 for(let i=0;i<3;i++){const x=2195+i*48;r(0xb99a69,x,351,38,29);for(let y=355;y<380;y+=5)r(0x94744e,x,y,38,2);r(0xd4b784,x-2,350,42,5);}
 for(let i=0;i<3;i++){const x=2200+i*45;r(0x9b7855,x,409,34,26);r(0x715338,x,409,34,4);r(0xc5a679,x+15,416,5,7);}
 r(0x98734e,2040,414,90,46);r(0x715338,2036,410,98,8);r(0xc0a074,2050,418,5,42);r(0xc0a074,2115,418,5,42);r(0xd4b174,2080,420,12,10);
 const glow=scene.add.circle(2155,405,18,0x8bd8cf,.16);
 g.fillStyle(0x77bcb8);g.fillPoints([{x:2147,y:413},{x:2145,y:397},{x:2155,y:384},{x:2164,y:398},{x:2162,y:413}],true);r(0xc2ece0,2152,394,3,13);
 scene.tweens.add({targets:glow,alpha:{from:.08,to:.24},duration:2200,yoyo:true,repeat:-1});
}
