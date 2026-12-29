export const PLATFORMS=[[0,460,720,80],[810,460,680,80],[1580,460,1420,80],[350,365,160,24],[560,280,130,24],[1030,355,180,24],[1280,270,140,24],[1780,350,180,24],[2050,265,180,24],[2400,350,180,24]];
export const GROUND=PLATFORMS.filter(p=>p[1]===460);
export function supported(x,left,right){return GROUND.some(([start,,width])=>x-left>=start&&x+right<=start+width);}
