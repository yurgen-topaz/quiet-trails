import {SPEED,JUMP} from '../config.js';
export class Player {
 constructor(scene,x,y){this.sprite=scene.physics.add.sprite(x,y,'hero');this.sprite.setCollideWorldBounds(false);this.sprite.body.setSize(26,68);this.sprite.body.setOffset(7,4);this.lastGround=-1000;this.lastJump=-1000;}
 update(time,controls){const s=this.sprite;const dir=Number(controls.held('right'))-Number(controls.held('left'));s.setVelocityX(dir*SPEED);if(dir)s.setFlipX(dir<0);if(s.body.blocked.down||s.body.touching.down)this.lastGround=time;if(controls.jump())this.lastJump=time;if(time-this.lastGround<110&&time-this.lastJump<130){s.setVelocityY(JUMP);this.lastGround=this.lastJump=-1000;}}
 reset(x,y){this.sprite.body.reset(x,y);this.lastGround=this.lastJump=-1000;}
}