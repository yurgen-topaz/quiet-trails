export const LOCATIONS=Object.freeze({
 home:{scene:'Home',name:'Дом',width:2400},
 forest:{scene:'Forest',name:'Лес',width:4800},
 grove:{scene:'Grove',name:'Грибная роща',width:3200},
 cave:{scene:'Cave',name:'Кристальная пещера',width:2800},
 garden:{scene:'Garden',name:'Сад',width:1500}
});
export const ROUTES=Object.freeze([
 {from:'home',to:'garden',exit:2330,spawn:120},
 {from:'garden',to:'home',exit:55,spawn:2220},
 {from:'home',to:'forest',exit:1130,spawn:120},
 {from:'forest',to:'home',exit:55,spawn:1010},
 {from:'forest',to:'grove',exit:4750,spawn:120},
 {from:'grove',to:'forest',exit:55,spawn:4650},
 {from:'grove',to:'cave',exit:3150,spawn:120},
 {from:'cave',to:'grove',exit:55,spawn:3050}
]);
export function routeBetween(from,to){return ROUTES.find(r=>r.from===from&&r.to===to);}
export function nearbyExit(location,x,radius=65){return ROUTES.find(r=>r.from===location&&Math.abs(r.exit-x)<radius);}

// Directional junctions can share an exit coordinate; legacy callers retain first route.
export const DIRECTIONS=Object.freeze({north:'Север',south:'Юг',east:'Восток',west:'Запад'});
export function nearbyRoutes(location,x,radius=65,routes=ROUTES){return routes.filter(r=>r.from===location&&Math.abs(r.exit-x)<radius);}
