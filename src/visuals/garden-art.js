export function gardenArt(scene,g,W){
 const rect=(c,x,y,w,h)=>{g.fillStyle(c);g.fillRect(x,y,w,h);};
 const oval=(c,x,y,w,h)=>{g.fillStyle(c);g.fillEllipse(x,y,w,h);};
 const far=scene.add.graphics().setDepth(-2).setScrollFactor(.45);
 for(let x=-100;x<W+400;x+=140){far.fillStyle(0xa6c2a8);far.fillEllipse(x,290,240,270);far.fillStyle(0x91b29a);far.fillEllipse(x+60,350,190,180);}
 for(const [x,h,w] of [[100,185,120],[260,145,95],[520,210,140],[750,155,100],[970,200,125],[1200,170,110],[1440,220,150]]){rect(0x806b50,x-7,355-h,14,h);oval(0x688d65,x,345-h,w,h*.85);oval(0x83a677,x-w*.19,330-h,w*.7,h*.55);oval(0x97b582,x+w*.16,320-h,w*.48,h*.4);}
 for(let x=15;x<W;x+=65){oval(0x688d58,x,365,90,42);oval(0x87a86b,x+13,352,55,32);}
 rect(0x8eaa78,0,380,W,80);
 for(let x=0;x<W;x+=55){rect(0x96774f,x,350,9,90);rect(0xc5a77c,x+1,351,3,87);rect(0x765d43,x+6,354,2,82);}
 for(const y of [370,402]){rect(0x9c7d55,0,y,W,8);rect(0xc7aa7d,0,y,W,2);}
 for(let x=18;x<W;x+=43){const y=442-(x%11);rect(0x5d874e,x,y-9,2,10);oval([0xe5cf85,0xd7a5b0,0xe9e1c4][Math.floor(x/43)%3],x,y-10,7,5);}
 rect(0xc6ac83,0,448,W,12);
 for(let x=7;x<W;x+=23){rect(0xb59a73,x,450+x%7,5+x%9,1);}
 const soil=scene.add.graphics().setDepth(1);
 for(let x=4;x<W;x+=29){soil.fillStyle(0x967351);soil.fillRect(x,468+x%61,9,2);}
}
