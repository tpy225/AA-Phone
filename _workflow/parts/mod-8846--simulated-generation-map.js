Object.assign(globalThis.__wkMods,{8846(a,r,t){
	t.d(r,{
		B:()=>l,v:()=>i 
	});
	const n="__tavern_helper_phone_simulated_generation_map__";
	function o(){
		const c=globalThis;
		let A=c[n];
		return A||(A=new Map,c[n]=A),A 
	}
	function s(c){
		const A=Date.now();
		for(const[p,C]of c)C<=A&&c.delete(p) 
	}
	function i(c,A){
		if(!c||typeof A!="number"||A<0)return!1;
		const p=o();
		s(p);
		const C=p.get(`${c}:${A}`);
		return typeof C=="number"&&C>Date.now() 
	}
	async function l(c){
		if(!(typeof c!="number"||c<0))try{
			(function(A){
				try{
					const p=SillyTavern.getCurrentChatId?.();if(!p)return;const C=o();s(C),C.set(`${p}:${A}`,Date.now()+8e3) 
				}catch(p){
					console.warn("[SimulatedGeneration] \u6807\u8BB0\u6A21\u62DF\u751F\u6210\u4E8B\u4EF6\u5931\u8D25(\u5FFD\u7565):",p) 
				} 
			})(c),await eventEmit(tavern_events.GENERATION_STARTED,"normal",{},!1),console.info("[SimulatedGeneration] \u5DF2\u89E6\u53D1 GENERATION_STARTED \u4E8B\u4EF6\uFF08\u6A21\u62DF\u975Equiet\u751F\u6210\uFF09"),await eventEmit(tavern_events.GENERATION_ENDED,c),console.info(`[SimulatedGeneration] \u5DF2\u89E6\u53D1 GENERATION_ENDED \u4E8B\u4EF6\uFF0C\u697C\u5C42 ${c}`) 
		}catch(A){
			console.warn("[SimulatedGeneration] \u89E6\u53D1\u6A21\u62DF\u751F\u6210\u4E8B\u4EF6\u5931\u8D25(\u5FFD\u7565):",A) 
		} 
	} 
}});
