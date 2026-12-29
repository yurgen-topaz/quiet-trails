const WALK=['hero-idle','hero-walk-c','hero-walk-e','hero-walk-a','hero-walk-e','hero-walk-c','hero-idle','hero-walk-d','hero-walk-f','hero-walk-b','hero-walk-f','hero-walk-d'];
export function animateHero(player,grounded,delta){
 const s=player.sprite,v=s.body.velocity;
 let key='hero-idle';
 if(!grounded){key=v.y<0?'hero-air':'hero-fall';player.walkPhase=0;}
 else if(Math.abs(v.x)>20){player.walkPhase=((player.walkPhase||0)+Math.abs(v.x)*Math.min(delta,50)/1000/72)%1;key=WALK[Math.floor(player.walkPhase*WALK.length)];}
 else player.walkPhase=0;
 if(s.texture.key!==key)s.setTexture(key);
}
