import {SPEED,JUMP} from '../config.js';
export class Player {
 constructor(scene,x,y){this.sprite=scene.physics.add.sprite(x,y,'hero');this.sprite.setCollideWorldBounds(false);this.sprite.body.setSize(26,68);this.sprite.body.setOffset(7,4);this.lastGround=-1000;this.lastJump=-1000;}
 update(time,controls,delta=16.67){const s=this.sprite;const dir=Number(controls.held('right'))-Number(controls.held('left'));const target=dir*SPEED;const step=(dir?1800:2400)*Math.min(delta,50)/1000;s.setVelocityX(s.body.velocity.x+Phaser.Math.Clamp(target-s.body.velocity.x,-step,step));if(dir)s.setFlipX(dir<0);if(s.body.blocked.down||s.body.touching.down)this.lastGround=time;if(controls.jump())this.lastJump=time;if(time-this.lastGround<110&&time-this.lastJump<130){s.setVelocityY(JUMP);this.lastGround=this.lastJump=-1000;}if(!controls.jumpHeld()&&s.body.velocity.y< -230)s.setVelocityY(-230);}
 reset(x,y){this.sprite.body.reset(x,y);this.lastGround=this.lastJump=-1000;}
}