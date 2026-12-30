export const DAY_LENGTH=240000;
const STOPS=[[0,0xffe6bd,0],[.18,0xffe6bd,0],[.32,0xd78b46,.24],[.48,0x24345f,.40],[.64,0x24345f,.40],[.80,0xf28d9b,.32],[.94,0xffe6bd,0],[1,0xffe6bd,0]];
export function daylight(ms){
 const phase=((ms%DAY_LENGTH)+DAY_LENGTH)%DAY_LENGTH/DAY_LENGTH;
 const i=STOPS.findIndex(s=>s[0]>phase);
 const [a,ca,aa]=STOPS[i-1],[b,cb,ab]=STOPS[i];
 const t=(phase-a)/(b-a),u=t*t*(3-2*t);
 const channel=shift=>Math.round(((ca>>shift)&255)*(1-u)+((cb>>shift)&255)*u);
 return {phase,color:(channel(16)<<16)|(channel(8)<<8)|channel(0),darkness:aa+(ab-aa)*u,label:phase<.2?'День':phase<.4?'Вечер':phase<.7?'Ночь':phase<.9?'Рассвет':'День'};
}
export function setupDaylight(scene){
 const shade=scene.add.rectangle(0,0,1,1,0x26345e).setOrigin(0).setScrollFactor(0).setDepth(100).setAlpha(0);
 let elapsed=0,frame=50,last=daylight(0),lastW=0,lastH=0,lastZoom=0;
 return delta=>{elapsed+=delta;frame+=delta;const c=scene.cameras.main;const resized=c.width!==lastW||c.height!==lastH||c.zoom!==lastZoom;if(frame<50&&!resized)return last;frame%=50;const d=last=daylight(elapsed);if(resized){lastW=c.width;lastH=c.height;lastZoom=c.zoom;shade.setPosition(c.width/2-c.width/(2*c.zoom),c.height/2-c.height/(2*c.zoom)).setSize(c.width/c.zoom,c.height/c.zoom);}shade.setFillStyle(d.color).setAlpha(d.darkness);const night=Math.max(0,Math.min(1,(d.phase-.35)/.13,(.83-d.phase)/.13));scene.sun?.setAlpha(1-night);scene.moon?.setAlpha(night);return d;};
}
