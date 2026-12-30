import {Garden} from './scenes/garden.js';
import {Cave} from './scenes/cave.js';
import {Grove} from './scenes/grove.js';
import {WIDTH,HEIGHT,GRAVITY} from './config.js';import {Forest} from './scenes/forest.js';
import {Home} from './scenes/home.js';
new Phaser.Game({type:Phaser.AUTO,parent:'game',width:WIDTH,height:HEIGHT,pixelArt:true,scale:{mode:Phaser.Scale.RESIZE,autoCenter:Phaser.Scale.CENTER_BOTH},physics:{default:'arcade',arcade:{gravity:{y:GRAVITY},debug:false}},scene:[Forest,Home,Grove,Cave,Garden]});
const full=document.getElementById('fullscreen');if(!document.documentElement.requestFullscreen){full.hidden=true;}else{full.addEventListener('click',async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen();}catch{document.getElementById('message').textContent='Полноэкранный режим недоступен';}});}
