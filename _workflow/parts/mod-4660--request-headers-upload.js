Object.assign(globalThis.__wkMods,{4660(a,r,t){
	function n(){
		const s=globalThis?.SillyTavern;
		return s&&typeof s.getRequestHeaders=="function"?{
			...s.getRequestHeaders(),"Content-Type":"application/json" 
		}:{
			"Content-Type":"application/json" 
		} 
	}
	async function o(s,i){
		const{
			mime:l,base64:c 
		}=(function(w){
			const S=String(w??"").match(/^data:([^;]+);base64,(.*)$/);if(!S)throw new Error("\u56FE\u7247\u6570\u636E\u683C\u5F0F\u9519\u8BEF\uFF08\u4E0D\u662F data:*;base64,\uFF09");return{
				mime:S[1]||"image/png",base64:S[2]||"" 
			} 
		})(s);
		if(!c)throw new Error("\u56FE\u7247\u6570\u636E\u4E3A\u7A7A");
		const A=(function(w){
			const S=String(w??"").toLowerCase();return S.includes("image/jpeg")||S.includes("image/jpg")?"jpg":S.includes("image/webp")?"webp":(S.includes("image/png"),"png") 
		})(l),p=(function(w){
			const S=globalThis?.SillyTavern,Z=typeof S?.name2=="string"?S.name2.trim():"";return Z||String(w??"").trim()||"unknown" 
		})(i?.characterName||""),C=`${p}_${(function(){const w=new Date,S=(Z,te=2)=>String(Z).padStart(te,"0");return`${w.getFullYear()}-${S(w.getMonth()+1)}-${S(w.getDate())}@${S(w.getHours())}h${S(w.getMinutes())}m${S(w.getSeconds())}s${S(w.getMilliseconds(),3)}ms`})()}.${A}`,E=await fetch("/api/images/upload",{
			method:"POST",headers:n(),body:JSON.stringify({
				image:c,format:A,ch_name:p,filename:C 
			}) 
		});
		if(!E.ok){
			const w=await E.text().catch(()=>"");
			throw new Error(w?`\u4E0A\u4F20\u56FE\u7247\u5931\u8D25: ${w}`:`\u4E0A\u4F20\u56FE\u7247\u5931\u8D25: HTTP ${E.status}`) 
		}
		const $=await E.json().catch(()=>null);
		let O=typeof $?.path=="string"?$.path:"";
		if(!O)throw new Error("\u4E0A\u4F20\u56FE\u7247\u5931\u8D25\uFF1A\u672A\u8FD4\u56DE\u56FE\u7247\u8DEF\u5F84");
		/* 上传单点归一化：TT 端接口可能返回 tauri://localhost/... 等本地协议地址（WebView img 无法加载），
		   统一转为 ST 服务器绝对 URL 再入库，显示端不再依赖各处解析器猜环境。 */
		if(/^(tauri|asset|file):\/\//i.test(O))O="/"+O.replace(/^(tauri|asset|file):\/\/[^/]+\/?/i,"");
		else if(!/^https?:/i.test(O)&&O[0]!=="/"&&O.slice(0,2)!=="./")O="/"+O.replace(/^\.?\//,"");
		try{typeof globalThis.__phoneAbsUrl=="function"&&(O=globalThis.__phoneAbsUrl(O))}catch(e){}
		return O 
	}
	t.r(r),t.d(r,{
		uploadImageDataUrlToSillyTavern:()=>o 
	}) 
}});
