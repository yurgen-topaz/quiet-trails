export function forestArt(scene,width){
 const far=scene.add.graphics().setScrollFactor(.25);
 far.fillStyle(0xdce6c8);far.fillCircle(760,95,52);
 for(let x=-100;x<width;x+=190){far.fillStyle(0x9dbba2);far.fillTriangle(x-100,460,x+60,95+(x%90),x+230,460);}
 const mid=scene.add.graphics().setScrollFactor(.55);
 for(let x=-50;x<width;x+=105){const h=120+((x+100)*17%100);mid.fillStyle(0x72977e);mid.fillRect(x,460-h,13,h);mid.fillEllipse(x+6,460-h,100,150);}
 const near=scene.add.graphics();
 for(let x=45;x<width;x+=155){const h=180+x%95;near.fillStyle(0x526c55);near.fillRect(x,460-h,19,h);near.fillStyle(0x42664e);near.fillEllipse(x+8,460-h,100,110);near.fillStyle(0x62835a);near.fillEllipse(x-15,440-h,64,70);near.fillStyle(0x829963);near.fillEllipse(x+30,430-h,52,55);}
 const details=scene.add.graphics();
 for(let x=25;x<width;x+=47){if((x>700&&x<830)||(x>1470&&x<1600))continue;const h=5+x%9;details.fillStyle(0x567b49);details.fillRect(x,460-h,2,h);details.fillRect(x-3,462-h,2,4);if(x%3===0){details.fillStyle(0xe9d5a1);details.fillRect(x-2,457-h,6,3);details.fillStyle(0xd3a34f);details.fillRect(x,457-h,2,2);}}
}
export function groundTexture(g){g.clear();g.fillStyle(0x795b43);g.fillRect(0,0,32,32);g.fillStyle(0x5b4638);for(let i=0;i<8;i++){g.fillRect((i*13)%30,10+(i*7)%21,3,2);}g.fillStyle(0x64894d);g.fillRect(0,0,32,7);g.fillStyle(0x91aa63);g.fillRect(0,0,32,3);for(let i=0;i<6;i++)g.fillRect(i*5,3,2,3);g.generateTexture('ground',32,32);}
