import {LOCATIONS,nearbyExit} from './world-map.js';
export function travel(scene,location,sprite,action,grounded){
 if(!action||!grounded)return false;
 const route=nearbyExit(location,sprite.x,location==='home'?90:95);
 if(!route)return false;
 const target=LOCATIONS[route.to].scene;
 if(!scene.scene.manager.keys[target])return false;
 scene.scene.start(target,{arrivalX:route.spawn,fromLocation:location,fromHome:location==='home'});
 return true;
}
