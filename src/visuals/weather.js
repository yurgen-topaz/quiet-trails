export function rainIntensity(ms){
 const t=((ms%180000)+180000)%180000;
 return Math.max(0,Math.min(1,(t-45000)/12000,(105000-t)/12000));
}
export function setupWeather(scene){
 const cloud=scene.add.rectangle(0,0,1,1,0x697b87).setOrigin(0).setScrollFactor(0).setDepth(98).setAlpha(0);
 const rain=scene.add.graphics().setScrollFactor(0).setDepth(102);
 let elapsed=0,frame=0,wasRaining=false;
 return delta=>{
 elapsed+=delta;frame+=delta;if(frame<50)return;frame%=50;
 const a=rainIntensity(elapsed),c=scene.cameras.main,w=c.width/c.zoom,h=c.height/c.zoom,ox=(c.width-w)/2,oy=(c.height-h)/2;
 if(a<=0&&!wasRaining)return;
 wasRaining=a>0;
 cloud.setPosition(ox,oy).setSize(w,h).setAlpha(a*.18);
 rain.clear();if(a<=0)return;
 rain.lineStyle(2,0xe0f0ff,a*.75);rain.beginPath();
 const count=Math.min(100,Math.ceil(w*h/2800));
 for(let i=0;i<count;i++){
 const y=((i*137.51+elapsed*.28)%(h+20))-10;
 const x=((i*83.73-y*.24)%(w+20)+(w+20))%(w+20)-10;
 rain.moveTo(ox+x,oy+y);rain.lineTo(ox+x-3,oy+y+17);
 }
 rain.strokePath();
 };
}
