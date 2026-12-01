Object.assign(globalThis.__wkMods,{4592(a,r,t){
	t.d(r,{
		AM:()=>i,jY:()=>o,lP:()=>s 
	});
	let n=null;
	function o(){
		return n||(n=new AbortController),n 
	}
	function s(){
		n&&(n.abort(),n=null,console.info("[AbortController] AI \u8BF7\u6C42\u5DF2\u7EC8\u6B62")) 
	}
	function i(){
		n=null 
	} 
}});
