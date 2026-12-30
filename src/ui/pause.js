import {load} from '../systems/save.js';
import {counts,TYPES} from '../systems/collection.js';
const groups={all:'Все',plants:'Растения',minerals:'Минералы',rare:'Редкости'};
const types={seed:['Семена','🌱','plants'],mushroom:[TYPES.mushroom,'🍄','plants'],herb:[TYPES.herb,'🌿','plants'],glowcap:[TYPES.glowcap,'🍄','plants'],moss:[TYPES.moss,'🌿','plants'],crystal:[TYPES.crystal,'💎','minerals'],amethyst:[TYPES.amethyst,'🔮','minerals'],quartz:[TYPES.quartz,'◇','minerals'],rare:[TYPES.rare,'✦','rare'],secret:[TYPES.secret,'★','rare']};
export function setupPause(scene,controls){
 const panel=document.getElementById('pausePanel'),bag=document.getElementById('bagPanel'),button=document.getElementById('pause'),resume=document.getElementById('resume'),bagButton=document.getElementById('bag'),close=document.getElementById('bagClose'),tabs=document.getElementById('bagTabs'),items=document.getElementById('bagItems');
 let filter='all';
 function render(){const d=load(),values={seed:d.items.length,...counts(d)};tabs.replaceChildren();items.replaceChildren();for(const [id,name] of Object.entries(groups)){const b=document.createElement('button');b.textContent=name;b.setAttribute('aria-pressed',String(filter===id));b.onclick=()=>{filter=id;render();};tabs.append(b);}for(const [id,[name,icon,group]] of Object.entries(types)){if(filter!=='all'&&filter!==group)continue;const a=document.createElement('article');if(!values[id])a.className='empty';const i=document.createElement('span');i.textContent=icon;const label=document.createElement('div');label.textContent=name;const n=document.createElement('b');n.textContent='× '+(values[id]||0);label.append(n);a.append(i,label);items.append(a);}}
 function hide(){controls.clear();panel.hidden=true;bag.hidden=true;scene.scene.resume();}
 function open(target){controls.clear();panel.hidden=target!==panel;bag.hidden=target!==bag;if(target===bag)render();scene.scene.pause();}
 button.onclick=()=>panel.hidden?open(panel):hide();resume.onclick=hide;bagButton.onclick=()=>bag.hidden?open(bag):hide();close.onclick=hide;
 scene.events.once('shutdown',()=>{button.onclick=null;resume.onclick=null;bagButton.onclick=null;close.onclick=null;panel.hidden=true;bag.hidden=true;tabs.replaceChildren();});
}
