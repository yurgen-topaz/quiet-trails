export function naturalPlatform(scene,kind,x,y,w,h){
 const g=scene.add.graphics();
 const poly=(color,points)=>{g.fillStyle(color);g.fillPoints(points.map(([a,b])=>({x:x+a,y:y+b})),true);};
 if(kind==='forest'){
 poly(0x514638,[[0,0],[w,0],[w,h-7],[w*.75,h],[w*.3,h],[0,h-5]]);
 g.fillStyle(0x806344);g.fillRect(x,y,w,5);
 for(let i=8;i<w-8;i+=18){g.fillStyle(0x9a7951);g.fillRect(x+i,y+7+(i%9),12,2);g.fillStyle(0x3e382e);g.fillRect(x+i,y+17,8,2);}
 g.fillStyle(0x63804a);for(let i=0;i<w;i+=12)g.fillRect(x+i,y,Math.min(10,w-i),3+i%5);
 }else if(kind==='grove'){
 g.fillStyle(0xb9a78b);g.fillRect(x+w*.43,y+h-4,w*.14,Math.max(0,460-y-h+4));
 g.fillStyle(0x87664f);g.fillRect(x+w*.53,y+h,w*.04,Math.max(0,460-y-h));
 poly(0x925951,[[0,0],[w,0],[w,h-9],[w*.85,h],[w*.15,h],[0,h-9]]);
 g.fillStyle(0xc2816c);g.fillRect(x,y,w,6);
 for(let i=12;i<w-8;i+=23){g.fillStyle(0xe4c6a5);g.fillRect(x+i,y+4,6,4);}
 }else{
 poly(0x48536b,[[0,0],[w,0],[w,h-8],[w*.85,h],[w*.65,h-4],[w*.35,h],[0,h-6]]);
 g.fillStyle(0x8493a5);g.fillRect(x,y,w,5);
 for(let i=12;i<w-12;i+=25){poly(0x354158,[[i,6],[i+12,9],[i+5,h-3]]);}
 }
 return g;
}
