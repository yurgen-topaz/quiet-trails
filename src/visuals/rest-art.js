export function restArt(scene){
 if(scene.textures.exists('rest-bed'))return;
 const g=scene.make.graphics({add:false});
 const r=(c,x,y,w,h)=>{g.fillStyle(c);g.fillRect(x,y,w,h);};
 const skin=0xe0b39a,hair=0x30282e,shirt=0x22232a,shorts=0x44434b;
 // Horizontal resting silhouette.
 r(hair,5,12,24,22);r(skin,15,12,15,15);r(hair,7,9,20,7);r(0x493b39,23,17,4,1);
 r(shirt,29,17,28,17);r(shorts,57,18,12,16);r(skin,69,20,30,6);r(skin,69,28,30,6);r(skin,97,19,5,9);r(skin,97,27,5,9);r(shirt,32,14,20,5);r(skin,49,14,9,5);
 g.generateTexture('rest-bed',108,40);g.clear();
 for(const tea of [false,true]){
 r(hair,7,1,24,29);r(skin,18,7,14,18);r(hair,8,4,12,26);r(0x6a8272,27,12,3,2);
 r(shirt,12,26,19,23);r(shorts,12,47,29,10);r(skin,35,55,7,17);r(skin,29,71,14,4);
 r(shirt,24,29,7,13);r(shirt,29,39,12,6);r(skin,40,39,5,6);
 if(tea){r(0xe6d7bd,44,33,8,9);r(0xe6d7bd,52,35,3,5);}
 g.generateTexture(tea?'rest-tea':'rest-bench',60,76);g.clear();
 }
 g.destroy();
}
export function showRest(scene,s,kind,x,y){
 restArt(scene);s.setVisible(false);
 return scene.add.image(x,y,'rest-'+kind).setOrigin(.5,1).setDepth(10);
}
export function endRest(s,pose){pose?.destroy();s.setVisible(true);}
