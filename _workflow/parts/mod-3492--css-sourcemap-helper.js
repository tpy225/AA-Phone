Object.assign(globalThis.__wkMods,{3492(a){
	a.exports=function(r){
		var t=r[1],n=r[3];
		if(!n)return t;
		if(typeof btoa=="function"){
			var o=btoa(unescape(encodeURIComponent(JSON.stringify(n)))),s="sourceMappingURL=data:application/json;charset=utf-8;base64,".concat(o),i="/*# ".concat(s," */");
			return[t].concat([i]).join(`
`) 
		}
		return[t].join(`
`) 
	} 
}});
