Object.assign(globalThis.__wkMods,{685(a,r,t){
	t.d(r,{
		buildNaturalPromptText:()=>$,buildPromptRequestByMode:()=>w,buildPromptText:()=>p,buildPromptTextByMode:()=>O,clearImageGenerationQueue:()=>R,generateNovelAiImage:()=>oe,getImageGenerationQueueLength:()=>se,IG:()=>__ig,queueNovelAiImageGeneration:()=>H 
	}),t.r(r);
	var n=t(920),Ft=t(112),__igUpload=t(4660);
	function o(y){
		const M=String(y??"").trim();
		if(!M)return"";
		let B=M;
		/^https?:\/\//i.test(B)||(B=`https://${B}`);
		try{
			const T=new URL(B);
			T.hash="",T.search="";
			let N=T.pathname||"";
			return N=N.replace(/\/+$/,""),N.endsWith("/ai/generate-image")?N=N.slice(0,-18):N.endsWith("/ai/module/all")?N=N.slice(0,-14):/\/ai\/module\/[^/]+$/i.test(N)?N=N.replace(/\/ai\/module\/[^/]+$/i,""):N.endsWith("/ai/module")?N=N.slice(0,-10):N.endsWith("/ai")&&(N=N.slice(0,-3)),N=N.replace(/\/+$/,""),`${T.origin}${N}` 
		}catch{
			return"" 
		} 
	}
	var s=t(2178);
	function i(y){
		const M=String(y||"").trim();
		return M?M.startsWith("data:image/")?`[data:image omitted, length=${M.length}]`:M:"" 
	}
	function l(y){
		return Array.isArray(y)?y.map(i).filter(Boolean):[] 
	}
	function c(y){
		return Array.isArray(y)?y.map(M=>String(M??"").trim()).filter(Boolean).filter(M=>M!=="..."&&M!=="…"&&!/^\{\{\s*tag\s*\d*\s*\}\}$/i.test(M)&&!/\{\{[^}]*[一-鿿][^}]*\}\}/.test(M)):[] 
	}
	function A(y){
		const M=String(y??"").trim();
		return M?M.split(/[\n\r,，;；、]+/g).map(B=>String(B??"").trim()).filter(Boolean).filter(B=>B!=="..."&&B!=="…"):[] 
	}
	function k(y){
		if(y==null)return null;
		if(typeof y=="string"||typeof y=="number"||typeof y=="boolean")return String(y);
		if(Array.isArray(y))return{
			composition:y 
		};
		if(typeof y!="object")return null;
		const ZC="人数构图区域焦点视角",ZR="人物",ZE="物品建筑生物",ZB="背景场景光照";
		if(!Array.isArray(y.characters)&&y.composition==null&&(Array.isArray(y[ZR])||y[ZC]!=null||y[ZE]!=null||y[ZB]!=null))return{
			composition:y[ZC],characters:(Array.isArray(y[ZR])?y[ZR]:[]).map(P=>P&&typeof P=="object"?{
				name:P["姓名"]??P.name,traits:P["人物特征"],outfit:P["服装配饰"],action:P["动作姿态神态交互"],body_parts_visible:P["需强调的躯体元素"],nsfw:P["NSFW相关"] 
			}:P),entities:y[ZE],background:y[ZB] 
		};
		return y 
	}
	function p(y){
		y=k(y);
		if(typeof y=="string"){
			if(/(^|\n)\s*(composition|characters|entities|background)\s*:/.test(y))try{
				const Z=globalThis.YAML&&typeof globalThis.YAML.parse=="function"?globalThis.YAML.parse(y):null;
				if(Z&&typeof Z=="object")return p(Z) 
			}catch{}
			const T=A(y),CJK=T.filter(N=>/[一-鿿]/.test(N)).length;
			console.info("[NovelAI] 标签模式收到字符串形式的 prompt，已按分隔符拆分为标签",{
				segments:T.length,cjkSegments:CJK,preview:y.slice(0,120) 
			});
			if(T.length>0&&CJK/T.length>.5)console.warn("[NovelAI] 该字符串 prompt 疑似中文自然语言，标签模式出图可能不相干，建议让文本模型按标签数组结构输出，或改用自然语言模式");
			return T.join(", ") 
		}
		if(!y||typeof y!="object")return"";
		const M=[],B=N=>{
			if(N==null)return;
			const T=Array.isArray(N)?N.flatMap(P=>typeof P=="string"?A(P):[P]):typeof N=="string"?A(N):[N];
			M.push(...c(T)) 
		};
		B(y.composition);
		const T=Array.isArray(y.characters)?y.characters:[];
		for(const N of T)B(N?.traits),B(N?.outfit),B(N?.action),B(N?.body_parts_visible),B(N?.interaction),B(N?.nsfw);
		return B(y.entities),B(y.background),M.join(", ") 
	}
	function C(y){
		return y==null?"":typeof y=="string"?y.trim():typeof y=="number"||typeof y=="boolean"?String(y):Array.isArray(y)?y.map(M=>C(M)).filter(Boolean).join(", "):"" 
	}
	function E(y,M,B){
		const T=C(B);
		T&&y.push(`${M}\uFF1A${T}`) 
	}
	function $(y){
		if(Array.isArray(y))y={
			composition:y 
		};
		if(typeof y=="string"){
			y=y.trim();
			if(/(^|\n)\s*(composition|characters|entities|background)\s*:/.test(y))try{
				const Z=globalThis.YAML&&typeof globalThis.YAML.parse=="function"?globalThis.YAML.parse(y):null;
				if(Z&&typeof Z=="object")return $(Z) 
			}catch{}
			return y 
		}
		if(!y||typeof y!="object")return"";
		const M=y,B=[];
		E(B,"\u4EBA\u6570\u6784\u56FE\u533A\u57DF\u7126\u70B9\u89C6\u89D2",M.\u4EBA\u6570\u6784\u56FE\u533A\u57DF\u7126\u70B9\u89C6\u89D2??M.composition);
		const T=Array.isArray(M.\u4EBA\u7269)?M.\u4EBA\u7269:null,N=Array.isArray(M.characters)?M.characters:null;
		return T&&T.length>0?T.forEach((P,U)=>{
			const h=C(P?.\u59D3\u540D??P?.name);B.push(h?`\u4EBA\u7269${U+1}\uFF08${h}\uFF09`:`\u4EBA\u7269${U+1}`),E(B,"\u4EBA\u7269\u7279\u5F81",P?.\u4EBA\u7269\u7279\u5F81),E(B,"\u670D\u88C5\u914D\u9970",P?.\u670D\u88C5\u914D\u9970),E(B,"\u52A8\u4F5C\u59FF\u6001\u795E\u6001\u4EA4\u4E92",P?.\u52A8\u4F5C\u59FF\u6001\u795E\u6001\u4EA4\u4E92),E(B,"\u9700\u5F3A\u8C03\u7684\u8EAF\u4F53\u5143\u7D20",P?.\u9700\u5F3A\u8C03\u7684\u8EAF\u4F53\u5143\u7D20),E(B,"NSFW\u76F8\u5173",P?.NSFW\u76F8\u5173) 
		}):N&&N.length>0&&N.forEach((P,U)=>{
			const h=C(P?.name);B.push(h?`\u4EBA\u7269${U+1}\uFF08${h}\uFF09`:`\u4EBA\u7269${U+1}`);const d=c(P?.traits).join(", "),b=c(P?.outfit).join(", "),m=c(P?.action).join(", "),u=c(P?.body_parts_visible).join(", "),G=c(P?.nsfw).join(", ");d&&B.push(`\u4EBA\u7269\u7279\u5F81\uFF1A${d}`),b&&B.push(`\u670D\u88C5\u914D\u9970\uFF1A${b}`),m&&B.push(`\u52A8\u4F5C\u59FF\u6001\u795E\u6001\u4EA4\u4E92\uFF1A${m}`),u&&B.push(`\u9700\u5F3A\u8C03\u7684\u8EAF\u4F53\u5143\u7D20\uFF1A${u}`),G&&B.push(`NSFW\u76F8\u5173\uFF1A${G}`) 
		}),E(B,"\u7269\u54C1\u5EFA\u7B51\u751F\u7269",M.\u7269\u54C1\u5EFA\u7B51\u751F\u7269??M.entities),E(B,"\u80CC\u666F\u573A\u666F\u5149\u7167",M.\u80CC\u666F\u573A\u666F\u5149\u7167??M.background),B.join(`
`).trim() 
	}
	function O(y,M){
		return M==="natural"?$(y):p(y) 
	}
	function w(y,M){
		const{
			prompt:B 
		}=(function(P,U){
			const h=(0,s.GO)();if(!P||typeof P!="object")return{
				prompt:P,overrides:h 
			};const d=P;if(U==="natural"&&Array.isArray(d.\u4EBA\u7269)){
				const b={
					...d 
				};return b.\u4EBA\u7269=d.\u4EBA\u7269.map(m=>{
					const u={
						...m||{} 
					},G=String(u?.\u59D3\u540D??u?.name??"").trim();if(!G)return u;const q=h.byName?.[G];if(!q?.traitsOverrideEnabled)return u;const v=String(q.traitsNatural||"").trim(),x=A(q.traitsTags).join(", "),f=v||x;return f&&(u.\u4EBA\u7269\u7279\u5F81=f),u 
				}),{
					prompt:b,overrides:h 
				} 
			}
			if(Array.isArray(d.characters)){
				const b={
					...d 
				};return b.characters=d.characters.map(m=>{
					const u={
						...m||{} 
					},G=String(u?.name??"").trim();if(!G)return u;const q=h.byName?.[G];if(!q?.traitsOverrideEnabled)return u;const v=A(q.traitsTags);return v.length>0&&(u.traits=v),u 
				}),{
					prompt:b,overrides:h 
				} 
			}
			return{
				prompt:P,overrides:h 
			} 
		})(y,M),T=O(B,M),N=(function(P){
			const U=(0,s.GO)();if(!P||typeof P!="object")return[];const h=P,d=new Set;Array.isArray(h.\u4EBA\u7269)?h.\u4EBA\u7269.forEach(u=>{
				const G=String(u?.\u59D3\u540D??u?.name??"").trim();G&&d.add(G) 
			}):Array.isArray(h.characters)&&h.characters.forEach(u=>{
				const G=String(u?.name??"").trim();G&&d.add(G) 
			});const b=[];d.forEach(u=>{
				const G=U.byName?.[u];if(!G?.referenceImageEnabled)return;const q=String(G.referenceImage||"").trim();q&&b.push(q) 
			});const m=new Set;return b.filter(u=>!m.has(u)&&(m.add(u),!0)) 
		})(y);
		return{
			promptText:T,referenceImages:N,structured:B,mode:M 
		} 
	}
	function S(...y){
		const M=[];
		for(const B of y){
			const T=String(B??"").trim();
			if(T)for(const N of T.split(/[，,]/)){
				const P=N.trim();
				P&&M.push(P) 
			} 
		}
		return M.join(", ") 
	}
	function Z(...y){
		const M=[];
		for(const B of y){
			const T=String(B??"").trim();
			T&&M.push(T) 
		}
		return M.join(`
`).trim() 
	}
	async function te(y){
		return await new Promise((M,B)=>{
			const T=new FileReader;T.onload=()=>M(String(T.result||"")),T.onerror=()=>B(T.error||new Error("\u8BFB\u53D6\u56FE\u7247\u5931\u8D25")),T.readAsDataURL(y) 
		}) 
	}
	async function X(y){
		const M=new Uint8Array(y),B=new DataView(y),T=(function(f){
			const D=Math.max(0,f.length-22-65535);for(let Y=f.length-22;Y>=D;Y--)if(f[Y]===80&&f[Y+1]===75&&f[Y+2]===5&&f[Y+3]===6)return Y;return null 
		})(M);
		if(T==null)throw new Error("ZIP \u7ED3\u6784\u9519\u8BEF\uFF1A\u627E\u4E0D\u5230 EOCD");
		const N=B.getUint16(T+10,!0),P=B.getUint32(T+16,!0),U=new TextDecoder;
		let h,d=P;
		for(let f=0;f<N;f++){
			if(B.getUint32(d,!0)!==33639248)throw new Error("ZIP \u7ED3\u6784\u9519\u8BEF\uFF1A\u627E\u4E0D\u5230\u4E2D\u592E\u76EE\u5F55\u6587\u4EF6\u5934");
			const D=B.getUint16(d+10,!0),Y=B.getUint32(d+20,!0),j=B.getUint16(d+28,!0),g=B.getUint16(d+30,!0),F=B.getUint16(d+32,!0),J=B.getUint32(d+42,!0),re=d+46,Ce=M.slice(re,re+j),Ee=U.decode(Ce),fe=Ee.endsWith("/"),ne=Ee.toLowerCase(),I=ne.endsWith(".png")||ne.endsWith(".jpg")||ne.endsWith(".jpeg")||ne.endsWith(".webp");
			if(!h&&!fe&&I&&Y>0){
				h={
					fileName:Ee,compMethod:D,compSize:Y,localHeaderOffset:J 
				};
				break 
			}
			d+=46+j+g+F 
		}
		if(!h)throw new Error("ZIP \u4E2D\u672A\u627E\u5230\u56FE\u7247\u6587\u4EF6");
		if(B.getUint32(h.localHeaderOffset,!0)!==67324752)throw new Error("ZIP \u7ED3\u6784\u9519\u8BEF\uFF1A\u627E\u4E0D\u5230\u672C\u5730\u6587\u4EF6\u5934");
		const b=B.getUint16(h.localHeaderOffset+26,!0),m=B.getUint16(h.localHeaderOffset+28,!0),u=h.localHeaderOffset+30+b+m,G=M.slice(u,u+h.compSize);
		let q;
		if(h.compMethod===0)q=G;
		else{
			if(h.compMethod!==8)throw new Error(`\u4E0D\u652F\u6301\u7684 ZIP \u538B\u7F29\u7B97\u6CD5: ${h.compMethod}`);
			q=await(async function(f){
				const D=globalThis.DecompressionStream;if(typeof D!="function")throw new Error("\u5F53\u524D\u73AF\u5883\u4E0D\u652F\u6301\u89E3\u538B ZIP\uFF08DecompressionStream \u4E0D\u53EF\u7528\uFF09");const Y=new Blob([f]).stream().pipeThrough(new D("deflate-raw")),j=await new Response(Y).arrayBuffer();return new Uint8Array(j) 
			})(G) 
		}
		const v=h.fileName.toLowerCase(),x=v.endsWith(".jpg")||v.endsWith(".jpeg")?"image/jpeg":"image/png";
		return new Blob([q],{
			type:x 
		}) 
	}
	function K(y){
		const M=/^[A-Za-z0-9+/]+={0,2}$/,B=/(?:data:|[a-z0-9.+-]+:)?image\/[a-z0-9.+-]+;base64,[A-Za-z0-9+/=\s]+/i,T=v=>{
			const x=v.replace(/\s+/g,"");
			return x.length<256?null:M.test(x)?x:null 
		},N=v=>{
			if(typeof v!="string")return null;
			const x=v.trim();
			if(!x)return null;
			if(/^https?:\/\//i.test(x)||x.startsWith("data:image/"))return x;
			const f=x.match(/^(?:[a-z0-9.+-]+:)?(image\/[a-z0-9.+-]+;base64,)([\s\S]+)$/i);
			if(f){
				const Y=T(f[2]);
				return Y?`data:${f[1]}${Y}`:null 
			}
			const D=T(x);
			return D?`data:image/png;base64,${D}`:null 
		},P=v=>{
			if(!v)return null;
			const x=v.match(/!\[[\s\S]*?\]\(([\s\S]*?)\)/);
			if(x&&x[1]){
				const D=N(x[1]);
				if(D)return D 
			}
			const f=v.match(B);
			if(f){
				const D=N(f[0]);
				if(D)return D 
			}
			return N(v) 
		},U=v=>{
			if(!v)return null;
			const x=v.inline_data||v.inlineData,f=v.file_data||v.fileData;
			if(x?.data){
				const D=x.mime_type||x.mimeType||"image/png",Y=T(String(x.data));
				if(Y)return`data:${D};base64,${Y}` 
			}
			if(f?.file_uri||f?.fileUri){
				const D=f.file_uri||f.fileUri,Y=N(D);
				if(Y)return Y 
			}
			if(typeof v.url=="string"){
				const D=N(v.url);
				if(D)return D 
			}
			if(typeof v.text=="string"){
				const D=P(v.text);
				if(D)return D 
			}
			return null 
		};
		if(!y)return null;
		if(typeof y=="string"){
			const v=N(y);
			if(v)return v 
		}
		const h=y?.resultUrl??y?.result_url;
		if(typeof h=="string"){
			const v=N(h);
			if(v)return v 
		}
		if(Array.isArray(y?.candidates)){
			const v=(x=>{
				for(const f of x){
					const D=f?.content?.parts;if(Array.isArray(D))for(const Y of D){
						const j=U(Y);if(j)return j 
					} 
				}
				return null 
			})(y.candidates);
			if(v)return v 
		}
		const d=y?.data?.[0];
		if(d){
			if(typeof d=="string"){
				const v=N(d);
				if(v)return v 
			}
			if(typeof d?.url=="string"){
				const v=N(d.url);
				if(v)return v 
			}
			if(typeof d?.b64_json=="string"){
				const v=N(d.b64_json);
				if(v)return v 
			} 
		}
		const b=y?.image_base64??y?.imageBase64??y?.image??y?.b64_json??y?.base64??y?.b64;
		if(typeof b=="string"){
			const v=N(b);
			if(v)return v 
		}
		const m=y?.images;
		if(Array.isArray(m)&&typeof m[0]=="string"){
			const v=N(m[0]);
			if(v)return v 
		}
		const u=y?.choices?.[0]?.message,G=(v=>{
			if(!v)return null;if(Array.isArray(v.content))for(const x of v.content){
				if(x?.type==="image_url"){
					const f=N(x?.image_url?.url||x?.image_url);if(f)return f 
				}
				if(x?.type==="text"&&typeof x.text=="string"){
					const f=P(x.text);if(f)return f 
				} 
			}
			if(typeof v.content=="string"){
				const x=P(v.content);if(x)return x 
			}
			if(typeof v.reasoning_content=="string"){
				const x=P(v.reasoning_content);if(x)return x 
			}
			return null 
		})(u);
		return G||P(String(y?.text??y?.output_text??""))||null 
	}
	async function __oaiProxy(__ep,__cfg,__body,__sig){
		const __b=String(__ep).replace(/\/chat\/completions$/i,"").replace(/\/+$/,"");
		const __p=Object.assign({
			chat_completion_source:"openai",reverse_proxy:__b,custom_url:__ep,proxy_password:__cfg.key||"",custom_include_headers:{
				"Content-Type":"application/json",Authorization:"Bearer "+(__cfg.key||"") 
			} 
		},__body||{},{
			mode:"chat",instruction_mode:"chat" 
		});
		const __h={
			"Content-Type":"application/json","X-ST-Phone-Internal-API":"1" 
		};
		let __t="";
		try{
			__t=await(globalThis.PF&&typeof globalThis.PF.csrf=="function"?globalThis.PF.csrf():"")
		}catch(__e){}
		if(__t)__h["X-CSRF-Token"]=__t;
		return fetch("/api/backends/chat-completions/generate",{
			method:"POST",headers:__h,credentials:"include",body:JSON.stringify(__p),signal:__sig 
		});
		
	}
	async function oe(y,M){
		const B=M?.config||(0,n.loadNovelAiConfig)(),T=B.promptComposeMode||"tags",N=Array.isArray(M?.referenceImages)?M.referenceImages.map(ne=>String(ne??"").trim()).filter(Boolean):[],P=ne=>{
			const I=String(ne||"").trim().match(/^data:([^;]+);base64,([\s\S]+)$/i);
			if(!I)return null;
			const Q=I[1]?String(I[1]).trim():"image/png",be=String(I[2]||"").replace(/\s+/g,"");
			return be?{
				mime:Q,base64:be 
			}:null 
		},U=(ne,I)=>{
			const Q=ne.replace(/\/+$/,"");
			return new RegExp(`/${I}(?:/|$)`).test(Q)?Q:`${Q}/${I}` 
		},h=async ne=>{
			if(!ne.ok){
				if((ne.headers.get("content-type")||"").includes("application/json")){
					const ge=await ne.json().catch(()=>null),ve=ge?.error?.message||ge?.message||ge?.detail;
					throw new Error(ve?String(ve):`HTTP ${ne.status}: ${ne.statusText}`) 
				}
				const Be=await ne.text().catch(()=>"");
				throw new Error(Be?`HTTP ${ne.status}: ${Be}`:`HTTP ${ne.status}: ${ne.statusText}`) 
			}
			const I=ne.headers.get("content-type")||"";
			if(I.includes("application/json")){
				const Be=K(await ne.json());
				if(!Be)throw new Error("\u672A\u8BC6\u522B\u7684\u751F\u56FE\u8FD4\u56DE\u683C\u5F0F\uFF08JSON\uFF09");
				return{
					dataUrl:Be 
				} 
			}
			if(I.startsWith("image/")){
				const Be=await ne.blob();
				return{
					dataUrl:await te(Be) 
				} 
			}
			const Q=await ne.arrayBuffer(),be=new Uint8Array(Q);
			if(be.length>=4&&be[0]===80&&be[1]===75){
				const Be=await X(Q);
				return{
					dataUrl:await te(Be) 
				} 
			}
			const Se=new Blob([Q],{
				type:"image/png" 
			});
			return{
				dataUrl:await te(Se) 
			} 
		};
		if(B.apiFormat==="openai"){
			const ne=B.openai,I=String(ne.url||"").trim();
			if(!I)throw new Error("\u672A\u914D\u7F6E OpenAI Base URL");
			if(!ne.key)throw new Error("\u672A\u914D\u7F6E OpenAI Key");
			const Q=String(ne.model||"").trim();
			if(!Q)throw new Error("\u672A\u914D\u7F6E OpenAI \u6A21\u578B");
			const be=(()=>{
				const W=I.replace(/\/+$/,"");return/\/chat\/completions$/i.test(W)?W:`${U(W,"v1")}/chat/completions` 
			})(),Se=T==="natural"?Z(ne.promptPrefix,y,ne.promptSuffix):S(ne.promptPrefix,y,ne.promptSuffix),Be=ne.aspectRatio&&ne.aspectRatio!=="auto"?ne.aspectRatio:null,ge=[];
			if(Be){
				const W=JSON.stringify({
					imageConfig:{
						aspectRatio:Be 
					} 
				});
				ge.push({
					role:"system",content:W 
				}) 
			}
			const ve=[{
				type:"text",text:String(Se||"") 
			}];
			N.forEach(W=>{
				ve.push({
					type:"image_url",image_url:{
						url:W 
					} 
				}) 
			}),ge.push({
				role:"user",content:ve 
			});
			const Ve={
				model:Q,stream:!1,messages:ge 
			};
			Be&&(Ve.extra_body={
				imageConfig:{
					aspectRatio:Be 
				} 
			});
			let ae=!1;
			try{
				console.groupCollapsed(`[AI] image (openai/${Q})`),ae=!0,console.info("[AI] prompt",String(Se||"")),console.info("[AI] referenceImages",l(N)),console.info("[AI] request body",Ve);
				let W=null,L=null,__pr=!1;
				try{
					W=await fetch(be,{
						method:"POST",headers:{
							Authorization:`Bearer ${ne.key}`,"x-api-key":ne.key,"Content-Type":"application/json",Accept:"application/json, image/png, image/jpeg, application/zip" 
						},body:JSON.stringify(Ve),signal:M?.signal 
					}) 
				}catch(__df){
					W=null 
				}
				if(!W){
					try{
						W=await __oaiProxy(be,ne,Ve,M?.signal);
						__pr=!0;
						if(!W||W.status===404)throw new Error("proxy404") 
					}catch(__pe){
						throw new Error("\u76F4\u8FDE\u88AB\u62E6\u622A\u4E14\u9152\u9986\u540E\u7AEF\u4EE3\u7406\u4E0D\u53EF\u7528\uFF0C\u8BF7\u68C0\u67E5\u7AEF\u70B9/CORS\u6216\u5347\u7EA7\u9152\u9986") 
					} 
				}
				if(__pr){
					const __tx=await W.text();
					if(!W.ok)throw new Error(String(__tx||("HTTP "+W.status)).slice(0,300));
					let __u=null,__j=null;
					try{
						__j=JSON.parse(__tx) 
					}catch(__e){}
					if(__j)__u=K(__j);
					if(!__u&&/(?:^|\n)data:|\[DONE\]/.test(__tx)){
						let __a="";
						__tx.split(/\r?\n/).forEach(__ln=>{
							const __mm=/^data:\s?(.+)$/.exec(__ln);if(__mm&&__mm[1]!=="[DONE]")__a+=__mm[1] 
						});
						try{
							__u=K(JSON.parse(__a)) 
						}catch(__e){} 
					}
					if(!__u)throw new Error("\u672A\u8BC6\u522B\u7684\u751F\u56FE\u8FD4\u56DE\u683C\u5F0F\uFF08\u540E\u7AEF\u4EE3\u7406\uFF09");
					L={
						dataUrl:__u 
					};
					
				}else{
					L=await h(W);
					
				}
				return console.info("[AI] image result",{
					url:i(L.dataUrl),length:L.dataUrl.length 
				}),L 
			}finally{
				ae&&console.groupEnd() 
			} 
		}
		if(B.apiFormat==="gemini"){
			const ne=B.gemini,I=String(ne.url||"").trim();
			if(!I)throw new Error("\u672A\u914D\u7F6E Gemini Base URL");
			if(!ne.key)throw new Error("\u672A\u914D\u7F6E Gemini Key");
			const Q=String(ne.model||"").trim();
			if(!Q)throw new Error("\u672A\u914D\u7F6E Gemini \u6A21\u578B");
			const be=Q.replace(/^models\//i,""),Se=(()=>{
				const k=I.replace(/\/+$/,"");return/:generateContent$/i.test(k)?k:`${U(k,"v1beta")}/models/${be}:generateContent` 
			})(),Be=T==="natural"?Z(ne.promptPrefix,y,ne.promptSuffix):S(ne.promptPrefix,y,ne.promptSuffix),ge=ne.aspectRatio&&ne.aspectRatio!=="auto"?ne.aspectRatio:null,ve=ne.imageSize&&ne.imageSize!=="auto"?ne.imageSize:null,Ve={
				responseModalities:["TEXT","IMAGE"] 
			};
			if(ge||ve){
				const k={};
				ge&&(k.aspectRatio=ge),ve&&(k.imageSize=ve),Ve.imageConfig=k 
			}
			const ae={
				contents:[{
					role:"user",parts:(()=>{
						const k=[{
							text:String(Be||"") 
						}];return N.forEach(ee=>{
							const ie=P(ee);ie?k.push({
								inline_data:{
									mime_type:ie.mime,data:ie.base64 
								} 
							}):/^https?:\/\//i.test(ee)&&k.push({
								file_data:{
									file_uri:ee 
								} 
							}) 
						}),k 
					})() 
				}],generationConfig:Ve 
			},W={
				"Content-Type":"application/json",Accept:"application/json" 
			};
			Se.includes("generativelanguage.googleapis.com")?W["x-goog-api-key"]=ne.key:W.Authorization=`Bearer ${ne.key}`;
			let L=!1;
			try{
				console.groupCollapsed(`[AI] image (gemini/${be})`),L=!0,console.info("[AI] prompt",String(Be||"")),console.info("[AI] referenceImages",l(N)),console.info("[AI] request body",ae);
				const k=await fetch(Se,{
					method:"POST",headers:W,body:JSON.stringify(ae),signal:M?.signal 
				}),ee=await h(k);
				return console.info("[AI] image result",{
					url:i(ee.dataUrl),length:ee.dataUrl.length 
				}),ee 
			}finally{
				L&&console.groupEnd() 
			} 
		}
		const d=B.novelai,b=T==="natural"?Z(d.promptPrefix,y,d.promptSuffix):S(d.promptPrefix,y,d.promptSuffix),m=S(d.negativePrompt),u=d.width||1024,G=d.height||1024,q=d.seed>=0?d.seed:Math.floor(4294967295*Math.random()),v=(function(ne){
			const I=o(ne);return I?`${I}/ai/generate-image`:"" 
		})(d.url);
		if(!v)throw new Error("\u672A\u914D\u7F6E NovelAI URL");
		if(!d.key)throw new Error("\u672A\u914D\u7F6E NovelAI Key");
		const x=d.model||"nai-diffusion-3",f=/nai-diffusion-(?:4-5|5-)/.test(x),D=!!d.characterReferenceEnabled,Y=d.characterReferenceStyleAware??!0,j=Math.max(0,Math.min(1,d.characterReferenceFidelity??.8));
		let g=null;
		if(d.varietyBoost){
			const ne=f?58:19,I=u*G/1011712;
			g=Math.pow(I,.5)*ne 
		}
		const F={
			action:"generate",input:String(b||""),model:x,parameters:{
				params_version:3,width:u,height:G,scale:d.cfg??5,seed:q,sampler:d.sampler||"k_euler",noise_schedule:d.scheduler||"karras",steps:d.steps??28,n_samples:1,ucPreset:d.ucPreset??0,qualityToggle:d.qualityToggle??!0,autoSmea:d.autoSmea??!1,cfg_rescale:d.cfgRescale??0,dynamic_thresholding:d.decrisper??!1,controlnet_strength:1,legacy:!1,add_original_image:!0,legacy_v3_extend:!1,use_coords:!1,legacy_uc:!1,normalize_reference_strength_multiple:!0,inpaintImg2ImgStrength:1,deliberate_euler_ancestral_bug:!1,prefer_brownian:!0,image_format:"png",skip_cfg_above_sigma:g,sm:d.sm??!1,sm_dyn:d.smDyn??!1,characterPrompts:[],v4_prompt:{
					caption:{
						base_caption:String(b||""),char_captions:[] 
					},use_coords:!1,use_order:!0 
				},v4_negative_prompt:{
					caption:{
						base_caption:String(m||""),char_captions:[] 
					},legacy_uc:!1 
				},negative_prompt:String(m||"") 
			} 
		},J={
			mode:"none",count:0 
		};
		let re,Ce=null;
		if(D&&f&&N.length>0){
			const ne=N.map(I=>String(I||"").trim()).filter(Boolean).filter(I=>!!P(I));
			if(ne.length>0){
				const I=()=>{
					const ge=globalThis.crypto;
					if(ge?.getRandomValues){
						const Ve=new Uint8Array(32);
						return ge.getRandomValues(Ve),Array.from(Ve,ae=>ae.toString(16).padStart(2,"0")).join("") 
					}
					let ve="";
					for(let Ve=0;Ve<64;Ve++)ve+=Math.floor(16*Math.random()).toString(16);
					return ve 
				},Q=async ge=>await new Promise((ve,Ve)=>{
					const ae=new Image;ae.onload=()=>ve(ae),ae.onerror=()=>Ve(new Error("\u53C2\u8003\u56FE\u52A0\u8F7D\u5931\u8D25")),ae.src=ge 
				}),be=async ge=>{
					const ve=P(ge)?.base64||"",Ve=I();
					try{
						const ae=await Q(ge),W=ae.naturalWidth||ae.width||0,L=ae.naturalHeight||ae.height||0;
						if(!W||!L)return ve?{
							cache_secret_key:Ve,data:ve 
						}:null;
						const k=W/L,ee=Math.abs(k-1)<=.1?{
							w:1472,h:1472 
						}:k>1?{
							w:1536,h:1024 
						}:{
							w:1024,h:1536 
						},ie=document.createElement("canvas");
						ie.width=ee.w,ie.height=ee.h;
						const V=ie.getContext("2d");
						if(!V)return ve?{
							cache_secret_key:Ve,data:ve 
						}:null;
						V.fillStyle="#000",V.fillRect(0,0,ee.w,ee.h);
						const Ae=Math.min(ee.w/W,ee.h/L),ye=W*Ae,xe=L*Ae,ke=(ee.w-ye)/2,ze=(ee.h-xe)/2;
						V.drawImage(ae,ke,ze,ye,xe);
						const ue=ie.toDataURL("image/png"),me=P(ue)?.base64||ve;
						return me?{
							cache_secret_key:Ve,data:me 
						}:null 
					}catch{
						return ve?{
							cache_secret_key:Ve,data:ve 
						}:null 
					} 
				},Se=ne.slice(0,1),Be=(await Promise.all(Se.map(be))).filter(Boolean);
				if(Be.length>0){
					const ge=Y?"character&style":"character",ve=1,Ve=Math.max(0,Math.min(1,1-j));
					F.parameters.director_reference_images_cached=Be,F.parameters.director_reference_information_extracted=Be.map(()=>1),F.parameters.director_reference_strength_values=Be.map(()=>ve),F.parameters.director_reference_secondary_strength_values=Be.map(()=>Ve),F.parameters.director_reference_descriptions=Be.map(()=>({
						caption:{
							base_caption:ge,char_captions:[] 
						},legacy_uc:!1 
					})),F.parameters.skip_cfg_above_sigma=null,J.mode="character_reference",J.count=Be.length,Ce={
						baseCaption:ge,fidelity:j,secondaryStrength:Ve 
					} 
				} 
			} 
		}
		const Ee=(()=>{
			const ne="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";let I="";for(let Q=0;Q<6;Q++)I+=ne[Math.floor(62*Math.random())];return I 
		})();
		console.info("[NovelAI] generate-image",{
			correlationId:Ee,model:x,characterReferenceEnabled:D,appliedReference:J,characterReference:Ce,skip_cfg_above_sigma:F.parameters?.skip_cfg_above_sigma??null 
		});
		let fe=!1;
		try{
			console.groupCollapsed(`[AI] image (novelai/${x})`),fe=!0,console.info("[AI] prompt",String(b||"")),console.info("[AI] negativePrompt",String(m||"")),console.info("[AI] referenceImages",l(N)),console.info("[AI] request body",F);
			let __att=0;
			for(;;){
				__att++;
				try{
					re=await fetch(v,{
						method:"POST",headers:{
							Authorization:`Bearer ${d.key}`,"Content-Type":"application/json",Accept:"application/zip, image/png, image/jpeg, application/json","x-correlation-id":Ee 
						},body:JSON.stringify(F),signal:M?.signal 
					}) 
				}catch(ne){
					throw(()=>{
						try{
							return new URL(v).origin!==window.location.origin 
						}catch{
							return!1 
						} 
					})()?new Error("\u8BF7\u6C42\u88AB\u6D4F\u89C8\u5668\u62E6\u622A\uFF08\u8DE8\u57DF/CORS\uFF09"):ne 
				}
				if(re.status===409&&__att<6){
					console.warn("[NovelAI] concurrent lock, retry",__att);
					await new Promise(r=>setTimeout(r,3000*__att));
					Ee=(()=>{
						const ne="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";let I="";for(let Q=0;Q<6;Q++)I+=ne[Math.floor(62*Math.random())];return I 
					})();
					continue;
					
				}
				break;
				
			} 
		}catch(__e){
			throw __e 
		}
		try{
			const ne=await h(re);
			return console.info("[AI] image result",{
				url:i(ne.dataUrl),length:ne.dataUrl.length 
			}),ne 
		}catch(ne){
			const I=ne instanceof Error?ne.message:"\u751F\u56FE\u5931\u8D25";
			throw new Error(`${I} (x-correlation-id: ${Ee})`) 
		}finally{
			fe&&console.groupEnd() 
		} 
	}
	const le=[];
	let ce=!1;
	async function H(y,M){
		const B=M?.config||(0,n.loadNovelAiConfig)();
		// 标签模式兜底：存量 prompt 为纯中文自然语言（旧帖）时，按生图规范调文本AI转成英文tag再送图（新帖生成时已直接写英文tag，不会触发）
		if((B.promptComposeMode||"tags")!=="natural"&&typeof y=="string"){
			try{
				const cjk=(y.match(/[\u4e00-\u9fff]/g)||[]).length,lat=(y.match(/[A-Za-z]/g)||[]).length;
				if(cjk>20&&cjk>lat){
					const rules=(()=>{try{
						const t=Ft.loadActivePreset?.()?.formatGuideDrawing?.tags;
						if(!t)return"";
						const tpl=String(t.camera||"")||Object.values(t).sort((a,b)=>String(b).length-String(a).length)[0]||"";
						return tpl.split(/\r?\n/).map(l=>l.trim()).filter(l=>l.startsWith("#")).map(l=>l.replace(/^#+\s*/,"")).join("\n")
					}catch{return""}})();
					const sys="\u4F60\u662F\u751F\u56FE\u63D0\u793A\u8BCD\u8F6C\u6362\u5668\uFF1A\u628A\u7528\u6237\u7684\u4E2D\u6587\u753B\u9762\u63CF\u8FF0\u8F6C\u6210\u82F1\u6587Danbooru\u98CE\u683C\u6807\u7B7E\u4E32\u3002\u4E25\u683C\u9075\u5B88\u4EE5\u4E0B\u751F\u56FE\u89C4\u8303\uFF1A\n"+(rules||"\u53EA\u586B\u82F1\u6587Danbooru\u6807\u7B7E\uFF1B\u6309\u91CD\u8981\u6027\u6392\u5E8F\uFF1B\u6743\u91CD\u7528NAI\u8BED\u6CD5{tag}/[tag]\uFF1B\u6309\u753B\u9762\u53EF\u89C1\u6027\u53D6\u820D\uFF1B\u4E0D\u5199\u8D28\u91CF\u8BCD")+"\n\u8F93\u51FA\u8981\u6C42\uFF1A\u53EA\u8F93\u51FA\u4E00\u884C\u9017\u53F7\u5206\u9694\u7684\u82F1\u6587\u6807\u7B7E\uFF0C\u7981\u6B62\u89E3\u91CA\u3001YAML\u3001markdown";
					const tr=await Ft.requestTextAi([{
						role:"system",content:sys 
					},{
						role:"user",content:y.slice(0,800) 
					}]);
					let tx=String(tr?.content||"").trim().replace(/^```[a-z]*\s*/i,"").replace(/```\s*$/,"").trim();
					if(tx&&/[A-Za-z]/.test(tx))y=tx;
				}
			}catch(__t){
				console.warn("[ImageGen] \u4E2D\u6587prompt\u8F6C\u6807\u7B7E\u5931\u8D25\uFF0C\u7528\u539F\u6587\u9001\u56FE",__t) 
			}
		}
		const useBB=B.apiFormat==="baibai"&&B.baibaiEnabled===!0;
		if(useBB){
			if(!globalThis.STBaiBaiImage)throw new Error("\u67CF\u5B9D\u7ED8\u6269\u5C55\u672A\u52A0\u8F7D");
			const bbApi=globalThis.STBaiBaiImage;
			const bbStatus=(()=>{
				try{
					return bbApi.getBackendStatus?.()||{}
				}catch{
					return{}
				}
			})();
			const bbLib=(()=>{
				try{
					return bbApi.getCharacters?.()?.characters||[]
				}catch{
					return[]
				}
			})();
			const bbSt=M?.bbStructured??null, bbMode=M?.bbMode??null;
			// 1) 角色库匹配：从结构化 prompt 或 tag 串中识别角色名，用柏宝绘记录的官方 tag/nl 替换外貌
			const bbMatched=[];
			(()=>{try{
				const norm=v=>String(v??"").trim().toLowerCase().replace(/\s+/g,"");
				const byKey=new Map;bbLib.forEach(c=>{const k=norm(c.name);if(k&&!byKey.has(k))byKey.set(k,c)});
				const seen=new Set;
				const tryAdd=n=>{const k=norm(n);if(!k||seen.has(k)||!byKey.has(k))return;seen.add(k);bbMatched.push(byKey.get(k))};
				if(bbSt&&typeof bbSt=="object"){
					const chars=Array.isArray(bbSt.characters)?bbSt.characters:Array.isArray(bbSt["人物"])?bbSt["人物"]:[];
					chars.forEach(c=>tryAdd(c?.name??c?.["姓名"]));
				}
				if(bbMatched.length===0&&typeof y=="string"){
					bbLib.forEach(c=>{const k=norm(c.name);if(k.length>=2&&y.includes(c.name))tryAdd(c.name)});
				}
			}catch{} })();
			// 2) 组装请求参数
			let bbBase=y;
			try{
				const cjk=(String(y).match(/[\u4e00-\u9fff]/g)||[]).length, lat=(String(y).match(/[A-Za-z]/g)||[]).length;
				if(cjk>20&&cjk>lat){ // 旧帖纯中文描述：走一次文本AI转译成英文tag
					const tr=await Ft.requestTextAi([{role:"system",content:"\u4f60\u662f\u751f\u56fe\u63d0\u793a\u8bcd\u8f6c\u8bd1\u5668\u3002\u628a\u7528\u6237\u7684\u4e2d\u6587\u753b\u9762\u63cf\u8ff0\u8f6c\u6210\u82f1\u6587Danbooru\u98ce\u683c\u6807\u7b7e\uff0c\u9017\u53f7\u5206\u9694\uff0c\u4e0d\u5199\u53e5\u5b50\u4e0d\u89e3\u91ca\uff0c\u4e0d\u52a0\u8d28\u91cf\u8bcd\uff0c\u53ea\u8f93\u51fa\u6807\u7b7e"},{role:"user",content:String(y).slice(0,800)}],void 0,"dynamic");
					const tx=String(tr?.content||"").trim();
					if(tx&&lat===0)bbBase=tx;
				}
			}catch(bbT){console.warn("[BB] prompt\u8f6c\u8bd1\u5931\u8d25\uff0c\u7528\u539f\u6587",bbT)}
			const bbArgs={prompt:((()=>{try{const cf=M&&M.config||B;const pre=String(cf&&cf.promptPrefix||"").trim(),suf=String(cf&&cf.promptSuffix||"").trim();return[pre,bbBase,suf].filter(Boolean).join(", ")}catch{return bbBase}})()),save:!0};
			try{
				if(bbMatched.length===1){
					// 单角色：把官方 tag 串替换进 prompt 开头，替换/注入外貌，避免模型自由发挥
					const c=bbMatched[0];
					if(c.tag){
						let base=typeof y=="string"?y:"";
						// 移除 prompt 中已由文本AI写的该角色外貌标签风险：直接以官方tag为前缀
						bbArgs.prompt=c.tag+", "+base;
					}
					if(c.nl)bbArgs.nl=c.nl;
				}else if(bbMatched.length>1){
					// 多角色：仅用场景 prompt，角色走分槽（柏宝绘不降级拼接，防多躯干）
					if(bbStatus.supportsCharacters){
						bbArgs.characters=bbMatched.slice(0,6).map(c=>({name:c.name,tag:c.tag,nl:c.nl}));
						if(typeof y=="string"){
							// 从场景串中去掉已分槽角色可能造成的重复人物tag
							bbArgs.prompt=y.replace(/^\s*1girl\s*,\s*|\b\d?girls?,\s*/i,"");
						}
					}else if(bbMatched[0]?.tag){
						// 后端不支持分槽：只保证第一主角外貌正确
						bbArgs.prompt=bbMatched[0].tag+", "+(typeof y=="string"?y:"");
						if(bbMatched[0].nl)bbArgs.nl=bbMatched[0].nl;
					}
				}
				// 3) 画幅方向
				if(bbMode==="natural"&&bbSt&&typeof bbSt=="object"){
					// 结构化里可能带画幅信息，暂不处理；保留 portrait 缺省
				}
				// 4) ComfyUI 动态负面词（NAI 的负面由柏宝绘渠道配置接管）
				if(bbStatus.backend==="comfyui"){
					const neg=(()=>{try{
						const c=M?.config;const nv=String(c?.novelai?.negativePrompt??"").trim();
						return nv||undefined
					}catch{return undefined}})();
					if(neg)bbArgs.negative=neg;
				}
			}catch(bbE){console.warn("[BB] 参数组装失败，退回裸prompt:",bbE)}
			const r=await bbApi.generate(bbArgs);
			return{dataUrl:r.dataUrl}
		}
		// 小白X生图通道（window.LittleWhiteBox）
		const useLWB=B.apiFormat==="lwb"&&B.lwbEnabled===!0;
		if(useLWB){
			const lwb=globalThis.LittleWhiteBox;
			if(!lwb||typeof lwb.generateImage!=="function")throw new Error("\u5c0f\u767dX\u672a\u52a0\u8f7d\uff1a\u8bf7\u786e\u8ba4\u5c0f\u767dX\u753b\u56fe\u6a21\u5757\u5df2\u5f00\u542f\u5e76\u9009\u62e9\u540e\u7aef");
			let lwbSt=null;
			try{lwbSt=typeof lwb.getImageStatus==="function"?lwb.getImageStatus():null}catch(__e){}
			if(lwbSt&&lwbSt.ready===!1)throw new Error("\u5c0f\u767dX\u753b\u56fe\u6a21\u5757\u672a\u5c31\u7eea\uff1a\u8bf7\u5728\u5c0f\u767dX\u8bbe\u7f6e\u5f00\u542f\u753b\u56fe\u6a21\u5757\u5e76\u9009\u62e9\u540e\u7aef");
			const pre=String(B.promptPrefix||"").trim(),suf=String(B.promptSuffix||"").trim();
			const lwbPrompt=[pre,typeof y=="string"?String(y).trim():"",suf].filter(Boolean).join(", ");
			try{
				if(typeof lwb.checkImageCache==="function"){
					const hit=await lwb.checkImageCache({prompt:lwbPrompt});
					if(typeof hit=="string"&&hit){
						const du=hit.startsWith("data:image/")?hit:`data:image/png;base64,${hit}`;
						console.info("[LWB] \u547d\u4e2d\u56fe\u50cf\u7f13\u5b58\uff0c\u8df3\u8fc7\u751f\u6210");
						return{dataUrl:du}
					}
				}
			}catch(__e){console.warn("[LWB] \u7f13\u5b58\u68c0\u67e5\u5931\u8d25\uff0c\u7ee7\u7eed\u751f\u6210",__e)}
			console.info("[AI] image (lwb) prompt",lwbPrompt);
			const r=await lwb.generateImage({prompt:lwbPrompt,signal:M?.signal});
			const du=(r&&typeof r.dataUrl=="string"&&r.dataUrl.startsWith("data:"))?r.dataUrl:(r&&typeof r.base64=="string"&&r.base64?(/^data:image\//i.test(r.base64)?r.base64:`data:image/png;base64,${r.base64}`):null);
			if(!du)throw new Error("\u5c0f\u767dX\u751f\u56fe\u8fd4\u56de\u683c\u5f0f\u65e0\u6cd5\u8bc6\u522b");
			return{dataUrl:du}
		}
		return B.apiFormat!=="novelai"?oe(y,{
			...M,config:B 
		}):new Promise((T,N)=>{
			le.push({
				promptText:y,options:{
					...M,config:B 
				},resolve:T,reject:N 
			}),console.info("[NovelAI] \u56FE\u50CF\u751F\u6210\u5DF2\u52A0\u5165\u961F\u5217\uFF0C\u5F53\u524D\u961F\u5217\u957F\u5EA6:",le.length),(async function(){
				if(!ce){
					for(ce=!0;le.length>0;){
						const P=le.shift();if(P)if(P.options?.signal?.aborted)P.reject(new Error("\u751F\u6210\u5DF2\u53D6\u6D88"));else try{
							const U=await oe(P.promptText,P.options);P.resolve(U) 
						}catch(U){
							P.reject(U instanceof Error?U:new Error("\u751F\u56FE\u5931\u8D25")) 
						} 
					}
					ce=!1 
				} 
			})() 
		}) 
	}
	function se(){
		return le.length 
	}
	function R(){
		for(;le.length>0;){
			const y=le.shift();
			y&&y.reject(new Error("\u961F\u5217\u5DF2\u6E05\u7A7A")) 
		} 
	} 
	// ===== S1 生图门面：配置读取/副API分发/校验/prompt构建/队列/ST上传 的单一出口（S1-1/S1-2）=====
	function __igValidate(R){
		const y=R.apiFormat==="openai"?"OpenAI":R.apiFormat==="gemini"?"Gemini":"NovelAI",M=R.apiFormat==="novelai"?R.novelai:R.apiFormat==="openai"?R.openai:R.gemini;
		if(!(R.apiFormat==="baibai"&&R.baibaiEnabled===!0)&&!(R.apiFormat==="lwb"&&R.lwbEnabled===!0)&&(!M.url||!M.key))return`请先在设置-绘图配置中填写 ${y} URL 和 Key`;
		if((R.apiFormat==="openai"||R.apiFormat==="gemini")&&!String(M.model||"").trim())return`请先在设置-绘图配置中填写 ${y} 模型`;
		return null 
	}
	function __igPrepare(R,y){
		const M=(0,n.loadNovelAiConfig)(),B=__igValidate(M);
		if(B)return{
			ok:!1,error:B 
		};
		const T=w(y,M.promptComposeMode);
		if(!T.promptText)return{
			ok:!1,error:"prompt 为空，无法生图" 
		};
		return{
			ok:!0,source:R,cfg:M,promptText:T.promptText,referenceImages:T.referenceImages,structured:T.structured,mode:T.mode 
		} 
	}
	async function __igRun(R,y){
		const{
			dataUrl:M 
		}=await H(R.promptText,{
			bbStructured:y?.structured,bbMode:y?.mode,config:R.cfg,referenceImages:R.referenceImages 
		}),B=typeof y?.uploadCharacterName=="string"&&M.startsWith("data:image/")?await(0,__igUpload.uploadImageDataUrlToSillyTavern)(M,{
			characterName:y.uploadCharacterName 
		}):M;
		return{
			ok:!0,dataUrl:M,imageUrl:B 
		} 
	}
	var __ig={
		prepare:__igPrepare,run:__igRun,validate:__igValidate
	};
	// ===== S1-2 配置门面：绘图配置读取/校验/prompt 构建的唯一出口（挂 globalThis，SFC 走裸全局）=====
	// CFG.cfg()            读配置（等价 loadNovelAiConfig）
	// CFG.check()          仅校验，返回错误文案或 null
	// CFG.image(prompt)    校验 + prompt 构建，返回 {ok,error|cfg,promptText,referenceImages,mode}
	//   —— 取代各生图入口重复的「loadNovelAiConfig + fmtLabel/apiCfg 校验 + buildPromptRequestByMode + promptText 空判」块
	var __cfgFacade={
		cfg(){return(0,n.loadNovelAiConfig)()},
		check(R){
			return __igValidate(R||(0,n.loadNovelAiConfig)())
		},
		image(y,R){
			const M=R||(0,n.loadNovelAiConfig)(),B=__igValidate(M);
			if(B)return{
				ok:!1,error:B
			};
			const T=w(y,M.promptComposeMode);
			if(!T.promptText)return{
				ok:!1,error:"prompt 为空，无法生图"
			};
			return{
				ok:!0,cfg:M,promptText:T.promptText,referenceImages:T.referenceImages,mode:T.mode
			}
		}
	};
	globalThis.CFG=__cfgFacade;
}});
