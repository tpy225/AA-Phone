Object.assign(globalThis.__wkMods,{112(a,r,t){
	t.d(r,{
		callAiWithPreset:()=>M,e_:()=>Ve,requestTextAi:()=>y,fetchBrowserDataFromAi:()=>Q,fetchCalendarDataFromAi:()=>ge,fetchDiaryDataFromAi:()=>ve,fetchDynamicDataFromAi:()=>j,fetchDynamicHomeDataFromAi:()=>g,fetchEmailDataFromAi:()=>I,fetchForumDataFromAi:()=>F,fetchForumPostDataFromAi:()=>J,fetchGroupChatDataFromAi:()=>Se,fetchLiveDataFromAi:()=>Ce,fetchLiveListDataFromAi:()=>re,fetchMapDataFromAi:()=>Y,fetchPhoneDataFromAi:()=>D,fetchPrivateChatDataFromAi:()=>be,fetchVoiceCallDataFromAi:()=>Be,generateDynamicReplyFromAi:()=>v,generateForumPostForumCommentFromAi:()=>q,loadActivePreset:()=>H,loadApiConfigForView:()=>K,parseJsonFromResponse:()=>f,parseYamlFromResponse:()=>x,postUserDynamic:()=>Ee,postUserForumPost:()=>fe,sendUserEmail:()=>ne 
	});
	var n=t(7856),o=t.n(n),s=t(2224),i=t.n(s),l=t(1243),c=t(2213),A=t(4592),p=t(5130),C=t(5756),E=t(8700),$=t(920);
	function O(){
		return new Promise(ae=>setTimeout(ae,0)) 
	}
	function w(ae){
		const W=String(ae??"").trim();
		switch(W){
			case"text-image":case"textImage":case"imgDesc":return"imgdesc";
			case"browser-share":case"browserShare":return"link";
			default:return W 
		} 
	}
	function S(ae){
		if(!ae||typeof ae!="object")return ae;
		const W={
			...ae 
		};
		if(W.t==null&&W.type!=null&&(W.t=W.type),W.c==null&&W.content!=null&&(W.c=W.content),W.t=w(W.t),W.time!=null&&(W.time=String(W.time)),W.t==="file"&&(W.name==null&&W.filename!=null&&(W.name=W.filename),W.size==null&&W.filesize!=null&&(W.size=W.filesize),W.desc==null&&W.description!=null&&(W.desc=W.description)),W.t==="link"&&W.preview==null&&W.description!=null&&(W.preview=W.description),W.t==="quote"){
			W.c!=null&&(W.c=String(W.c));
			const L=W.quote;
			if(L&&typeof L=="object"){
				const k={
					...L 
				};
				k.t==null&&k.type!=null&&(k.t=k.type),k.c==null&&k.content!=null&&(k.c=k.content),k.t=w(k.t||"text"),k.name!=null&&(k.name=String(k.name)),k.c!=null&&(k.c=String(k.c)),W.quote=k 
			} 
		}
		return W.t!=="quote"&&W.c!=null&&typeof W.c!="string"&&(W.c=String(W.c)),W 
	}
	function Z(ae){
		if(!Array.isArray(ae))return ae;
		const W=ae.length,L=ae.filter(k=>{
			const ee=k.t||k.type||"",ie=k.c||k.content,V=ie!=null?String(ie):"";if(ee==="sticker"||ee==="image"){
				const Ae=(function(ye,xe){
					return xe?xe.startsWith("http://")||xe.startsWith("https://")?!0:ye==="sticker"?!!(0,c.bX)(xe)||(console.info(`[AI Service] \u8868\u60C5\u5305\u4E0D\u5B58\u5728\u4E8E\u5E93\u4E2D: ${xe}`),!1):ye==="image"?!!(0,c.Gf)(xe)||(console.info(`[AI Service] \u56FE\u7247\u4E0D\u5B58\u5728\u4E8E\u5E93\u4E2D: ${xe}`),!1):!0:!1 
				})(ee,V);return Ae||console.warn(`[AI Service] \u8FC7\u6EE4\u65E0\u6548\u5A92\u4F53\u6D88\u606F: type=${ee}, content=${V}`),Ae 
			}
			return!0 
		});
		return L.length<W&&console.info(`[AI Service] \u6D88\u606F\u8FC7\u6EE4\u5B8C\u6210: \u539F\u59CB${W}\u6761, \u4FDD\u7559${L.length}\u6761`),L 
	}
	function te(ae){
		if(!ae)return ae;
		const W=i().cloneDeep(ae);
		return Array.isArray(W.messages)&&(W.messages=W.messages.map(S),W.messages=Z(W.messages)),W.group_message&&Array.isArray(W.group_message.messages)&&(W.group_message.messages=W.group_message.messages.map(S),W.group_message.messages=Z(W.group_message.messages)),W 
	}
	function X(ae){
		const W=ae??{};
		return{
			url:W.url||"",key:W.key||"",model:W.model||"",apiFormat:W.apiFormat==="gemini"?"gemini":["volc","siliconflow"].includes(W.apiFormat)?W.apiFormat:"openai",streaming:W.streaming??!1,temperature:typeof W.temperature=="number"?W.temperature:1 
		} 
	}
	function K(ae){
		const W=(function(){
			const ie={
				version:2,enableSecondApi:!1,primary:X({}),secondary:X({}),viewApiMap:{} 
			},V=globalThis.PhoneStore&&typeof globalThis.PhoneStore.get==="function"?globalThis.PhoneStore.get("phone_api_config"):localStorage.getItem("phone_api_config");
			// PhoneStore 已自动 JSON.parse（settings 路由），兜底：localStorage 存脏值时手动 parse
			if(!V){return ie}
			const Ae=typeof V==="string"?(function(){try{return JSON.parse(V)}catch{return null}})():V;
			if(!Ae||typeof Ae!=="object")return ie;
			return Ae.primary?{
				version:2,enableSecondApi:!!Ae.enableSecondApi,primary:X(Ae.primary),secondary:X(Ae.secondary),viewApiMap:Ae.viewApiMap&&typeof Ae.viewApiMap=="object"?Ae.viewApiMap:{} 
			}:{
				version:2,enableSecondApi:!1,primary:X(Ae),secondary:X({}),viewApiMap:{} 
			} 
		})(),L=!!ae&&W.enableSecondApi&&W.viewApiMap&&W.viewApiMap[ae]==="secondary",k=W.primary,ee=W.secondary;
		return L&&ee.url&&ee.key&&ee.model?ee:k 
	}
	function oe(){
		const ae=ce(),W=(0,$.loadNovelAiConfig)().promptComposeMode,L=le(ae.formatGuide,ae.formatGuideDrawing,W);
		return{
			id:"default",name:p.name,blocks:p.blocks,formatGuide:L,formatGuideDrawing:ae.formatGuideDrawing,historyConfig:ae.historyConfig,createdAt:p.exportedAt||Date.now(),updatedAt:p.exportedAt||Date.now() 
		} 
	}
	function le(ae,W,L){
		if(!W||L==="none")return ae;
		const k=L==="natural"?W.natural:W.tags;
		return k?{
			...ae,...k 
		}:ae 
	}
	function ce(){
		const ae={
			formatGuide:C.formatGuide,formatGuideDrawing:C.formatGuideDrawing,historyConfig:C.historyConfig 
		};
		try{
			const __raw1=globalThis.PhoneStore&&typeof globalThis.PhoneStore.get==="function"?globalThis.PhoneStore.get("phone_other_settings"):localStorage.getItem("phone_other_settings");
			const W=typeof __raw1==="string"?(function(){try{return JSON.parse(__raw1)}catch{return null}})():__raw1;
			if(W&&typeof W==="object"){
				const k=W.formatGuide&&typeof W.formatGuide=="object"?{
					...ae.formatGuide,...W.formatGuide 
				}:ae.formatGuide,ee=W.formatGuideDrawing&&typeof W.formatGuideDrawing=="object"?W.formatGuideDrawing:ae.formatGuideDrawing;
				return{
					formatGuide:k,formatGuideDrawing:ee,historyConfig:W.historyConfig&&typeof W.historyConfig=="object"?{
						...ae.historyConfig,...W.historyConfig 
					}:ae.historyConfig 
				} 
			} 
		}catch{}
		try{
			const __raw2=globalThis.PhoneStore&&typeof globalThis.PhoneStore.get==="function"?globalThis.PhoneStore.get("phone_presets"):localStorage.getItem("phone_presets");
			const W=typeof __raw2==="string"?(function(){try{return JSON.parse(__raw2)}catch{return null}})():__raw2;
			if(!W)return ae;
			if(typeof W!=="object")return ae;
			const k=W?.activePresetId,ee=Array.isArray(W?.presets)?W.presets:[],ie=typeof k=="string"?ee.find(xe=>xe?.id===k):null,V=ie?.formatGuide,Ae=ie?.historyConfig,ye=ie?.formatGuideDrawing;
			return{
				formatGuide:V&&typeof V=="object"?{
					...ae.formatGuide,...V 
				}:ae.formatGuide,formatGuideDrawing:ye&&typeof ye=="object"?ye:ae.formatGuideDrawing,historyConfig:Ae&&typeof Ae=="object"?{
					...ae.historyConfig,...Ae 
				}:ae.historyConfig 
			} 
		}catch{
			return ae 
		} 
	}
	function H(){
		const __raw=globalThis.PhoneStore&&typeof globalThis.PhoneStore.get==="function"?globalThis.PhoneStore.get("phone_presets"):localStorage.getItem("phone_presets");
		const ae=typeof __raw==="string"?(function(){try{return JSON.parse(__raw)}catch{return null}})():__raw;
		if(!ae||typeof ae!=="object")return oe();
		const W=oe();
		try{
			const k=ae.presets||[],ee=ae.activePresetId,ie=ee==="builtin_drawing_tags"||ee==="builtin_drawing_natural"?"builtin_default":ee;
			if(!ie)return W;
			const V=(typeof ie=="string"&&ie==="builtin_default"?{
				...oe(),id:"builtin_default" 
			}:null)||k.find(ke=>ke.id===ie)||W,Ae=ce(),ye=(0,$.loadNovelAiConfig)().promptComposeMode,xe=le(Ae.formatGuide,Ae.formatGuideDrawing,ye);
			return{
				...V,formatGuide:xe,formatGuideDrawing:Ae.formatGuideDrawing,historyConfig:Ae.historyConfig 
			} 
		}catch{
			return W 
		} 
	}
	function se(ae,W){
		const L=ae.filter(ee=>ee.role==="system").map(ee=>(ee.content||"").trim()).filter(Boolean).join(`

`),k={
			contents:ae.filter(ee=>ee.role!=="system").map(ee=>{
				const ie=(ee.content||"").trim();return ie?{
					role:ee.role==="assistant"?"model":"user",parts:[{
						text:ie 
					}] 
				}:null 
			}).filter(Boolean),generationConfig:{
				temperature:W 
			} 
		};
		return L&&(k.systemInstruction={
			parts:[{
				text:L 
			}] 
		}),k 
	}
	function R(ae){
		const W=String(ae??"");
		return W.includes("data:image/")?W.replace(/data:image\/[a-zA-Z0-9.+-]+;base64,[a-zA-Z0-9+/=]+/g,L=>L.length>300?`[data:image;base64 omitted, length=${L.length}]`:L):W 
	}
	async function y(ae,W,L){
		const k=(function(Ae){
			const ye=T();return ye?(Array.isArray(Ae)?Ae:[]).map(xe=>({
				...xe,content:N(xe.content,ye) 
			})):Ae 
		})(ae),ee={
			...K(L),...W 
		},ie=`[AI] ${String(L??"unknown")} (${ee.apiFormat}/${ee.model||"no-model"})`;
		let V=!1;
		try{
			if(console.groupCollapsed(ie),V=!0,console.info("[AI] request",{
				viewType:L??"unknown",apiFormat:ee.apiFormat,model:ee.model,temperature:ee.temperature,streaming:ee.streaming 
			}),console.info("[AI] messages",(function(xe){
				return(Array.isArray(xe)?xe:[]).map(ke=>({
					role:ke.role,content:R(String(ke.content??"")) 
				})) 
			})(k)),!ee.url||!ee.key||!ee.model){
				const xe={
					success:!1,content:"",error:"\u8BF7\u5148\u914D\u7F6E API URL\u3001API Key \u548C\u6A21\u578B" 
				};
				return console.info("[AI] response",xe),xe 
			}
			const Ae=ee.apiFormat==="gemini"?(function(xe,ke,ze){
				const ue=`${(function(me){let we=me.trim().replace(/\/+$/,"");return we.endsWith("/v1beta/models")?we=we.slice(0,-7):we.endsWith("/v1beta")||(we=`${we}/v1beta`),we})(xe)}/models/${ke.startsWith("models/")?ke.slice(7):ke}:generateContent`;try{
					const me=new URL(ue);return me.searchParams.set("key",ze),me.toString() 
				}catch{
					const me=ue.includes("?")?"&":"?";return`${ue}${me}key=${encodeURIComponent(ze)}` 
				} 
			})(ee.url,ee.model,ee.key):(function(xe){
				let ke=xe.trim();return ke.endsWith("/")&&(ke=ke.slice(0,-1)),ke.endsWith("/chat/completions")?ke:/\/v\d+$/.test(ke)?`${ke}/chat/completions`:`${ke}/v1/chat/completions` 
			})(ee.url),ye=(0,A.jY)();
			try{
				const xe=await fetch(Ae,{
					method:"POST",headers:ee.apiFormat==="gemini"?{
						"Content-Type":"application/json" 
					}:{
						"Content-Type":"application/json",Authorization:`Bearer ${ee.key}` 
					},body:JSON.stringify(ee.apiFormat==="gemini"?se(k,ee.temperature):{
						model:ee.model,messages:k,temperature:ee.temperature,stream:!1 
					}),signal:ye.signal 
				});
				if(!xe.ok){
					const me=await xe.text(),we={
						success:!1,content:"",error:`API \u8BF7\u6C42\u5931\u8D25: ${xe.status} - ${me}` 
					};
					return console.info("[AI] response",we),we 
				}
				const ke=await xe.json(),ze=ee.apiFormat==="gemini"?(ke.candidates?.[0]?.content?.parts||[]).map(me=>me.text||"").join(""):ke.choices?.[0]?.message?.content||"",ue={
					success:!0,content:ze 
				};
				return console.info("[AI] response",{
					success:!0 
				}),console.info("[AI] content",R(ze)),ue 
			}catch(xe){
				if(xe instanceof Error&&xe.name==="AbortError"){
					const ze={
						success:!1,content:"",error:"\u8BF7\u6C42\u5DF2\u88AB\u7528\u6237\u7EC8\u6B62" 
					};
					return console.info("[AI] response",ze),ze 
				} // 直连失败（CORS/网络）时降级走酒馆后端代理（对齐 LWB 可用路径：openai+reverse_proxy，失败再试 custom 源）
				let __proxyErr="";
				if(ee.apiFormat!=="gemini"){
					try{
						const __tok=(globalThis.PF&&typeof globalThis.PF.csrf==="function")?await globalThis.PF.csrf():"";
						const __h={"Content-Type":"application/json"};
						__tok&&(__h["X-CSRF-Token"]=__tok);
						const __base={model:ee.model,messages:k,temperature:ee.temperature,max_tokens:65535,stream:!1,tool_choice:"none",presence_penalty:0,frequency_penalty:0};
						const __tries=[
							{chat_completion_source:"openai",reverse_proxy:ee.url,proxy_password:ee.key,...__base},
							{chat_completion_source:"custom",custom_url:ee.url,custom_include_headers:JSON.stringify({Authorization:`Bearer ${ee.key||""}`}),...__base}
						];
						for(const __b of __tries){
							try{
								const __r=await fetch("/api/backends/chat-completions/generate",{method:"POST",headers:__h,credentials:"same-origin",body:JSON.stringify(__b)});
								const __txt=await __r.text();
								let __pj=null;try{__pj=__txt?JSON.parse(__txt):null}catch(__pe){}
								const __ct=__pj&&__pj.choices&&__pj.choices[0]&&__pj.choices[0].message?String(__pj.choices[0].message.content??""):(__pj&&typeof __pj.content==="string"?__pj.content:"");
								if(__r.ok&&__ct!==""){
									const __ok={success:!0,content:__ct};
									return console.info("[AI] response (via backend)"),__ok
								}
								__proxyErr=`${__b.chat_completion_source} HTTP ${__r.status} ${String(__txt||"").slice(0,160)}`;
								console.warn("[AI] backend proxy failed:",__proxyErr);
							}catch(__e2){__proxyErr=`${__b.chat_completion_source}: ${__e2 instanceof Error?__e2.message:"未知"}`;console.warn("[AI] backend proxy error:",__e2)}
						}
					}catch(__e){__proxyErr=__proxyErr||(__e instanceof Error?__e.message:"未知");console.warn("[AI] backend proxy outer error:",__e)}
				}
				const ke={
					success:!1,content:"",error:`\u7F51\u7EDC\u9519\u8BEF: ${xe instanceof Error?xe.message:"\u672A\u77E5\u9519\u8BEF"}${__proxyErr?`\uff5c\u4EE3\u7406: ${__proxyErr}`:""}` 
				};
				return console.info("[AI] response",ke),ke 
			}finally{
				(0,A.AM)() 
			} 
		}finally{
			V&&console.groupEnd() 
		} 
	}
	async function M(ae,W,L){
		const k=H(),ee={
			currentView:W,currentPage:L?.currentPage||W,userInput:ae,formatGuide:k.formatGuide,historyConfig:k.historyConfig,...L 
		},ie=await(0,l.hm)(k.blocks,ee);
		return y((0,l.g0)(ie),void 0,W) 
	}
	function B(){
		try{
			const ae=getVariables({
				type:"character" 
			})||{},W=i().get(ae,"phone_data")||{};
			if(W?.user?.name)return`\u7528\u6237${W.user.name}`;
			const L=SillyTavern.name1;
			if(L)return`\u7528\u6237${L}` 
		}catch(ae){
			console.warn("[AI Service] \u65E0\u6CD5\u8BFB\u53D6\u7528\u6237\u59D3\u540D:",ae) 
		}
		return"\u7528\u6237" 
	}
	function T(){
		try{
			const ae=getVariables({
				type:"character" 
			})||{},W=i().get(ae,"phone_data")||{},L=String(W?.user?.nickname||"").trim();
			return L||String(W?.user?.name||SillyTavern.name1||"").trim()||"\u7528\u6237" 
		}catch{
			return String(SillyTavern.name1||"").trim()||"\u7528\u6237" 
		} 
	}
	function N(ae,W){
		const L=String(ae??"");
		return L&&L.replace(/\{\{User\}\}/g,W).replace(/\{\{user\}\}/g,W).replace(/<User>/g,W).replace(/<user>/g,W) 
	}
	function P(ae,W){
		const L=T();
		let k="",ee="";
		try{
			const ye=getVariables({
				type:"character" 
			})||{},xe=i().get(ye,"phone_data")||{},ke=(Array.isArray(xe?.groups)?xe.groups:[]).find(ze=>String(ze?.name||"").trim()===String(ae||"").trim());
			k=String(ke?.otherMembers||"").trim(),ee=String(ke?.description||"").trim() 
		}catch{}
		const ie=Array.isArray(W)?W.map(ye=>String(ye||"").trim()).filter(Boolean):[],V=ie.includes(L),Ae=[];
		return Ae.push("\u3010\u7FA4\u804A\u57FA\u672C\u4FE1\u606F\u3011"),Ae.push(`\u7FA4\u804A\u540D\u79F0: ${ae}`),Ae.push(`\u7FA4\u804A\u6210\u5458\u5305\u542B\u6211\u65B9(${L}): \u662F`),Ae.push(`\u91CD\u8981\u4EBA\u7269: ${ie.length>0?ie.join("\u3001"):"\u65E0"}`),Ae.push("\u91CD\u8981\u4EBA\u7269\u662F\u5426\u5305\u542B\u6211\u65B9: "+(V?"\u662F":"\u5426")),k&&Ae.push(`\u5176\u4ED6\u6210\u5458: ${k}`),ee&&Ae.push(`\u7FA4\u804A\u7B80\u4ECB: ${ee}`),Ae.join(`
`) 
	}
	function U(ae){
		const W=String(ae||"").split(`
`);
		if(W.length===0)return"";
		const L=[];
		let k=!1;
		for(const ee of W){
			const ie=ee.trim();
			ie!=="<group_message>"?ie!=="</group_message>"?k&&/^(name|id)\s*:/.test(ie)||L.push(ee):(k=!1,L.push(ee)):(k=!0,L.push(ee)) 
		}
		return L.join(`
`) 
	}
	function h(ae,W,L){
		if(!ae||typeof ae!="object")return null;
		const k=String(ae.name??ae.user??ae.author??"").trim(),ee=ae.time,ie=ee==null?void 0:String(ee).trim(),V=ae.c??ae.content??ae.text??"";
		let Ae=typeof V=="string"?V:String(V??"");
		if(Ae=Ae.trim(),!k||!Ae)return null;
		const ye=(function(xe){
			if(!xe||typeof xe!="object")return;const ke=String(xe.name??xe.user??xe.author??"").trim();if(!ke)return;const ze=xe.time??xe.t??xe.date;return{
				name:ke,time:ze==null?void 0:String(ze).trim() 
			} 
		})(ae.reply);
		return W?{
			name:k,time:ie,c:Ae,reply:{
				name:W,time:L 
			} 
		}:{
			name:k,time:ie,c:Ae,reply:ye 
		} 
	}
	function d(ae){
		const W=[];
		for(const L of ae){
			const k=h(L);
			k&&W.push(k);
			const ee=L?.replies;
			if(Array.isArray(ee)&&k)for(const ie of ee){
				const V=h(ie,k.name,k.time);
				V&&W.push(V) 
			} 
		}
		return W 
	}
	function b(ae){
		const W=ae.reply;
		if(!W?.name)return ae;
		const L=(0,c.FI)(W.name);
		return L&&L!==W.name?{
			...ae,reply:{
				...W,name:L 
			} 
		}:ae 
	}
	function m(){
		const ae=new Date;
		return`${String(ae.getHours()).padStart(2,"0")}:${String(ae.getMinutes()).padStart(2,"0")}` 
	}
	function u(ae){
		if(!ae||typeof ae!="object")return ae;
		const W={
			...ae 
		};
		return Array.isArray(W.comments)&&(W.comments=d(W.comments)),W.commentCount==null&&Array.isArray(W.comments)&&(W.commentCount=W.comments.length),W 
	}
	function G(ae){
		return Array.isArray(ae)?ae.map(W=>({
			name:String(W?.name??W?.user??W?.author??"").trim(),c:String(W?.c??W?.content??W?.text??"").trim() 
		})).filter(W=>W.name&&W.c):[] 
	}
	async function q(ae,W){
		console.info("[AI Service] generateForumPostForumCommentFromAi \u88AB\u8C03\u7528");
		const L=H(),k=B(),ee=d(ae.comments),ie=ee.map((Ne,Pe)=>{
			const qe=Ne.time?`\uFF08${Ne.time}\uFF09`:"",Ze=Ne.reply?.name?`\uFF08\u56DE\u590D ${Ne.reply.name}${Ne.reply.time?` ${Ne.reply.time}`:""}\uFF09`:"";return`${Pe+1}. ${Ne.name}${qe}${Ze}: ${Ne.c}` 
		}).join(`
`),V=W.replyTo?.name&&W.replyTo.time?`${W.replyTo.name}\uFF08${W.replyTo.time}\uFF09`:W.replyTo?.name?W.replyTo.name:"",Ae=`\u4F60\u6B63\u5728\u4E3A\u201C\u8BBA\u575B\u5E16\u5B50\u8BE6\u60C5\u9875\u201D\u751F\u6210\u8BC4\u8BBA\u7684\u540E\u7EED\u56DE\u590D\u3002

\u5E16\u5B50\u6807\u9898\uFF1A${ae.title}
\u5E16\u5B50\u4F5C\u8005\uFF1A${ae.author}
\u5E16\u5B50\u5185\u5BB9\uFF1A
${ae.content}

\u5168\u90E8\u8BC4\u8BBA\uFF08\u5305\u542B\u7528\u6237\u521A\u53D1\u8868\u7684\u8BC4\u8BBA\uFF0C\u6309\u987A\u5E8F\uFF09\uFF1A
${ie||"\uFF08\u6682\u65E0\uFF09"}

\u7528\u6237\uFF08${k}\uFF09\u521A\u53D1\u8868\u7684\u8BC4\u8BBA\uFF08\u7981\u6B62\u5728\u8F93\u51FA\u4E2D\u91CD\u590D\u8FD9\u6761\u8BC4\u8BBA\uFF09\uFF1A
- \u6307\u5411\uFF1A${V?`\u56DE\u590D\u8BC4\u8BBA ${V}`:"\u76F4\u63A5\u8BC4\u8BBA\u5E16\u5B50\u5185\u5BB9"}
- \u5185\u5BB9\uFF1A${W.content}

\u4EFB\u52A1\uFF1A
1) \u53EA\u751F\u6210\u540E\u7EED\u65B0\u589E\u8BC4\u8BBA 1-3 \u6761\uFF08\u6765\u81EA\u5176\u4ED6\u89D2\u8272\uFF09\uFF0C\u7981\u6B62\u4EE3\u66FF\u7528\u6237\uFF08${k}\uFF09\u53D1\u8868\u8BC4\u8BBA
2) \u4E0D\u8981\u91CD\u590D\u8F93\u51FA\u4EFB\u4F55\u5DF2\u6709\u8BC4\u8BBA\uFF0C\u4E5F\u4E0D\u8981\u8F93\u51FA\u7528\u6237\u8FD9\u6761\u8BC4\u8BBA
3) \u82E5\u56DE\u590D\u67D0\u6761\u8BC4\u8BBA\uFF0C\u7528 reply \u5B57\u6BB5\uFF08reply.name + reply.time\uFF09\u5B9A\u4F4D\u88AB\u56DE\u590D\u8BC4\u8BBA\uFF1B\u4E0D\u8981\u4F7F\u7528 replies \u6570\u7EC4
4) \u6BCF\u6761\u65B0\u589E\u8BC4\u8BBA\u5FC5\u987B\u5305\u542B time\uFF08\u683C\u5F0F HH:MM\uFF09`,ye=Array.from(new Set([ae.author,...ee.map(Ne=>Ne.name)].map(Ne=>String(Ne||"").trim()).filter(Boolean).filter(Ne=>Ne!==k).slice(0,10))),xe={
			currentView:"forumComment",currentPage:"\u8BBA\u575B\u5E16\u5B50",userInput:Ae,formatGuide:L.formatGuide,historyConfig:L.historyConfig,targetCharacters:ye.length>0?ye:void 0 
		},ke=await(0,l.hm)(L.blocks,xe),ze=(0,l.g0)(ke);
		console.info("[AI Service] \u8BBA\u575B\u8BC4\u8BBA - \u53D1\u9001\u7684\u6D88\u606F:",ze);
		const ue=await y(ze,void 0,"forumComment");
		if(!ue.success)return{
			success:!1,data:null,error:ue.error 
		};
		console.info("[AI Service] \u8BBA\u575B\u8BC4\u8BBA - AI\u54CD\u5E94\u539F\u59CB\u5185\u5BB9:",ue.content);
		const me=await x(ue.content),we=f(ue.content),Me=me||we;
		if(!Me)return console.error("[AI Service] \u8BBA\u575B\u8BC4\u8BBA - \u65E0\u6CD5\u89E3\u6790\u54CD\u5E94"),{
			success:!1,data:null,error:"\u65E0\u6CD5\u89E3\u6790 AI \u54CD\u5E94\u6570\u636E" 
		};
		const Ge=(function(Ne){
			if(!Ne||typeof Ne!="object")return null;const Pe=Ne?.forum_comment&&typeof Ne.forum_comment=="object"?Ne.forum_comment:Ne?.forumComment&&typeof Ne.forumComment=="object"?Ne.forumComment:Ne,qe=Pe?.comments;return Array.isArray(qe)?qe:null 
		})(Me)||[];
		return{
			success:!0,data:{
				comments:d(Ge).filter(Ne=>String(Ne.name||"").trim()!==k).map(Ne=>({
					...Ne,time:Ne.time||m() 
				})) 
			} 
		} 
	}
	async function v(ae){
		console.info("[AI Service] generateDynamicReplyFromAi \u88AB\u8C03\u7528");
		const W=H(),L=B(),k=G(ae.post.comments),ee=k.map((Me,Ge)=>`${Ge+1}. ${Me.name}: ${Me.c}`).join(`
`),ie=`\u4F60\u6B63\u5728\u4E3A\u201C${ae.currentPage}\u201D\u751F\u6210\u8BC4\u8BBA\u7684\u540E\u7EED\u56DE\u590D\u3002

\u52A8\u6001\u53D1\u5E03\u8005\uFF1A${ae.post.author}
\u52A8\u6001\u6B63\u6587\uFF1A
${ae.post.content}

\u5168\u90E8\u8BC4\u8BBA\uFF08\u5305\u542B\u7528\u6237\u521A\u53D1\u8868\u7684\u8BC4\u8BBA\uFF0C\u6309\u987A\u5E8F\uFF09\uFF1A
${ee||"\uFF08\u6682\u65E0\uFF09"}

\u7528\u6237\uFF08${L}\uFF09\u521A\u53D1\u8868\u7684\u8BC4\u8BBA\uFF08\u7981\u6B62\u5728\u8F93\u51FA\u4E2D\u91CD\u590D\u8FD9\u6761\u8BC4\u8BBA\uFF09\uFF1A
- \u5185\u5BB9\uFF1A${ae.userComment.content}

\u4EFB\u52A1\uFF1A
1) \u53EA\u751F\u6210\u540E\u7EED\u65B0\u589E\u8BC4\u8BBA 1-3 \u6761\uFF08\u6765\u81EA\u5176\u4ED6\u89D2\u8272\uFF09\uFF0C\u7981\u6B62\u4EE3\u66FF\u7528\u6237\uFF08${L}\uFF09\u53D1\u8868\u8BC4\u8BBA
2) \u4E0D\u8981\u91CD\u590D\u8F93\u51FA\u4EFB\u4F55\u5DF2\u6709\u8BC4\u8BBA\uFF0C\u4E5F\u4E0D\u8981\u8F93\u51FA\u7528\u6237\u8FD9\u6761\u8BC4\u8BBA
3) \u5982\u9700\u56DE\u590D\u4ED6\u4EBA\uFF1A\u5728\u8BC4\u8BBA\u6B63\u6587 c \u7684\u5F00\u5934\u4F7F\u7528 @{{\u88AB\u56DE\u590D\u8BC4\u8BBA\u8005\u7F51\u540D/\u59D3\u540D}}\uFF0C\u4E0D\u4F7F\u7528 reply \u5B57\u6BB5
4) \u6BCF\u6761\u65B0\u589E\u8BC4\u8BBA\u5FC5\u987B\u5305\u542B name + c`,V=Array.from(new Set([ae.post.author,...k.map(Me=>Me.name)].map(Me=>String(Me||"").trim()).filter(Boolean).filter(Me=>Me!==L).slice(0,10))),Ae={
			currentView:"dynamicReply",currentPage:ae.currentPage,userInput:ie,formatGuide:W.formatGuide,historyConfig:W.historyConfig,targetCharacters:V.length>0?V:void 0 
		},ye=await(0,l.hm)(W.blocks,Ae),xe=(0,l.g0)(ye);
		console.info("[AI Service] \u52A8\u6001\u56DE\u590D - \u53D1\u9001\u7684\u6D88\u606F:",xe);
		const ke=await y(xe,void 0,"dynamicReply");
		if(!ke.success)return{
			success:!1,data:null,error:ke.error 
		};
		console.info("[AI Service] \u52A8\u6001\u56DE\u590D - AI\u54CD\u5E94\u539F\u59CB\u5185\u5BB9:",ke.content);
		const ze=await x(ke.content),ue=f(ke.content),me=ze||ue;
		if(!me)return console.error("[AI Service] \u52A8\u6001\u56DE\u590D - \u65E0\u6CD5\u89E3\u6790\u54CD\u5E94"),{
			success:!1,data:null,error:"\u65E0\u6CD5\u89E3\u6790 AI \u54CD\u5E94\u6570\u636E" 
		};
		const we=(function(Me){
			if(!Me||typeof Me!="object")return null;const Ge=Me?.dynamic_reply&&typeof Me.dynamic_reply=="object"?Me.dynamic_reply:Me?.dynamicReply&&typeof Me.dynamicReply=="object"?Me.dynamicReply:Me,Ne=Ge?.comments;return Array.isArray(Ne)?Ne:null 
		})(me)||[];
		return{
			success:!0,data:{
				comments:G(we).filter(Me=>String(Me.name||"").trim()!==L) 
			} 
		} 
	}
	async function x(ae){
		console.info("[AI Service] parseYamlFromResponse \u8F93\u5165\u957F\u5EA6:",ae.length);
		let W=ae;
		const L=W.indexOf("</think>");
		L!==-1&&(W=W.substring(L+8).trim(),console.info("[AI Service] \u79FB\u9664think\u6807\u7B7E\u540E\u957F\u5EA6:",W.length));
		const k=W.match(/```ya?ml?\s*([\s\S]*?)```/);
		k&&(W=k[1].trim(),console.info("[AI Service] \u4EE3\u7801\u5757\u63D0\u53D6\u540E\u957F\u5EA6:",W.length)),await O();
		const ee=(function(ye){
			const xe=["message","group_message","chat_history","camera","phone_data","phone-data","plot_characters","plot-characters","map","dynamic","homepage","forum","forum_post","live_list","live","email","browser","music","phone_module","call","calendar","diary","listen_together","listen-together","forum_comment","forum-comment","dynamic_reply","dynamic-reply"];for(const ke of xe){
				const ze=new RegExp(`<${ke}(?:\\s[^>]*)?>([\\s\\S]*?)</${ke}>`,"i"),ue=ye.match(ze);if(ue)return console.info(`[AI Service] \u4ECE <${ke}> \u6807\u7B7E\u4E2D\u63D0\u53D6\u5185\u5BB9`),ue[1].trim() 
			}
			for(const ke of xe){
				const ze=new RegExp(`<${ke}(?:\\s[^>]*)?>`,"i").exec(ye);if(!ze||typeof ze.index!="number")continue;const ue=ze.index+ze[0].length,me=ye.slice(ue),we=new RegExp(`</${ke}>`,"i"),Me=me.search(we),Ge=Me===-1?me:me.slice(0,Me);return console.info(`[AI Service] \u4ECE <${ke}> \u6807\u7B7E\u4E2D\u63D0\u53D6\u5185\u5BB9(\u5BB9\u9519\uFF1A\u7F3A\u5931\u95ED\u5408\u6807\u7B7E)`),Ge.trim() 
			}
			return ye 
		})(W);
		ee!==W&&(W=ee,console.info("[AI Service] XML\u63D0\u53D6\u540E\u957F\u5EA6:",W.length));
		const ie=W.split(`
`),V=[];
		let Ae=!1;
		for(let ye=0;ye<ie.length;ye++){
			const xe=ie[ye],ke=xe.trim();
			ke.endsWith("|")||ke.endsWith(">")?(Ae=!0,V.push(xe)):(Ae&&ke&&!xe.startsWith(" ")&&!xe.startsWith("	")&&(Ae=!1),!Ae&&ke.startsWith("#")||(V.push(xe),(ye+1)%100==0&&await O())) 
		}
		W=V.join(`
`).trim(),await O(),W=(function(ye){
			const xe=me=>`'${String(me??"").replace(/'/g,"''")}'`,ke=ye.split(`
`),ze=[];let ue=!1;for(const me of ke){
				const we=me.trim();if(we.endsWith("|")||we.endsWith(">")){
					ue=!0,ze.push(me);continue 
				}
				if(ue){
					if(!we||me.startsWith(" ")||me.startsWith("	")){
						ze.push(me);continue 
					}
					ue=!1 
				}
				const Me=me.match(/^(\s*[\w\u4e00-\u9fa5]+:\s*)\[([^\]]*)\](.*)$/);if(Me){
					const[,Pe,qe,Ze]=Me,mn=Ze.trim(),He=String(qe||"").trim(),Re=Pe.match(/([\w\u4e00-\u9fa5]+):\s*$/)?.[1]??"";if(mn){
						ze.push(`${Pe}${xe(`[${qe}]${Ze}`)}`);continue 
					}
					if(Re==="keywords"||Re==="keys"){
						ze.push(me);continue 
					}
					if(!/[,，]/.test(He)&&!/["']/.test(He)){
						ze.push(`${Pe}${xe(`[${qe}]`)}`);continue 
					} 
				}
				const Ge=me.match(/^(\s*[\w\u4e00-\u9fa5]+:\s*)([^"'|>\n][^"\n]*:.*)$/);if(Ge&&!Ge[2].startsWith('"')&&!Ge[2].startsWith("'")){
					const[,Pe,qe]=Ge;if(!qe.includes("://")){
						ze.push(`${Pe}"${qe}"`);continue 
					} 
				}
				const Ne=me.match(/^(\s*[\w\u4e00-\u9fa5]+:\s*)(@.*)$/);if(Ne){
					const[,Pe,qe]=Ne;ze.push(`${Pe}"${qe}"`);continue 
				}
				ze.push(me) 
			}
			return ze.join(`
`) 
		})(W),W=W.replace(/^(\s*)(\w+):([^\s\n])/gm,"$1$2: $3"),W=(function(ye){
			let xe=ye;return xe=xe.replace(/(^|\n)([ \t]*)messages:\s*-\s*/g,`$1$2messages:
$2  - `),xe=xe.replace(/(^|\n)([ \t]*)-\s*t:\s*quote\s+quote:/g,`$1$2- t: quote
$2  quote:`),xe=xe.replace(/(^|\n)([ \t]*)quote:\s+name:/g,`$1$2quote:
$2  name:`),xe 
		})(W),await O();
		try{
			const ye=o().parse(W);
			if(ye)return ye 
		}catch(ye){
			console.error("[AI Service] YAML \u89E3\u6790\u5931\u8D25:",ye),console.error("[AI Service] \u5B9E\u9645\u5185\u5BB9\u957F\u5EA6:",W.length),console.error("[AI Service] \u5185\u5BB9\u9884\u89C8(\u524D500\u5B57):",W.substring(0,500)) 
		}
		return null 
	}
	function f(ae){
		try{
			const W=JSON.parse(ae);
			if(W)return W 
		}catch{
			const W=ae.match(/```json?\n([\s\S]*?)```/);
			if(W)try{
				return JSON.parse(W[1]) 
			}catch{
				console.error("[AI Service] \u65E0\u6CD5\u89E3\u6790 JSON \u4EE3\u7801\u5757") 
			} 
		}
		return null 
	}
	async function D(ae){
		const W=H(),L={
			currentView:"data",currentPage:"\u6570\u636E",userInput:ae.userInput,formatGuide:W.formatGuide,historyConfig:W.historyConfig,extraInfo:ae.extraInfo 
		},k=await(0,l.hm)(W.blocks,L),ee=(0,l.g0)(k);
		console.info("[AI Service] \u6570\u636E - \u53D1\u9001\u7684\u6D88\u606F:",ee);
		const ie=await y(ee,void 0,"data");
		return console.info("[AI Service] \u6570\u636E - AI\u54CD\u5E94:",ie),ie.success&&console.info("[AI Service] \u6570\u636E - AI\u54CD\u5E94\u539F\u59CB\u5185\u5BB9:",ie.content),ie 
	}
	async function Y(ae){
		const W=H();
		let L="\u8BF7\u6839\u636E\u5F53\u524D\u5267\u60C5\u751F\u6210\u5730\u56FE\u6570\u636E\uFF0C\u5305\u62EC\u5404\u5730\u70B9\u7684\u72B6\u6001\u3001\u4E8B\u4EF6\u548C\u4EBA\u7269\u4F4D\u7F6E\u3002";
		ae&&(L=`\u8BF7\u8BE6\u7EC6\u63CF\u8FF0"${ae}"\u8FD9\u4E2A\u5730\u70B9\u7684\u5F53\u524D\u72B6\u6001\u3001\u6B63\u5728\u53D1\u751F\u7684\u4E8B\u4EF6\u3001\u5728\u573A\u4EBA\u7269\u7B49\u4FE1\u606F\u3002`);
		const k={
			currentView:"map",currentPage:"\u5730\u56FE",userInput:L,formatGuide:W.formatGuide,historyConfig:W.historyConfig 
		},ee=await(0,l.hm)(W.blocks,k),ie=(0,l.g0)(ee);
		console.info("[AI Service] \u53D1\u9001\u7684\u6D88\u606F:",ie);
		const V=await y(ie,void 0,"map");
		if(console.info("[AI Service] AI\u54CD\u5E94:",V),!V.success)return{
			success:!1,data:null,error:V.error 
		};
		console.info("[AI Service] AI\u54CD\u5E94\u539F\u59CB\u5185\u5BB9:",V.content);
		const Ae=await x(V.content),ye=f(V.content);
		console.info("[AI Service] YAML\u89E3\u6790\u7ED3\u679C:",Ae),console.info("[AI Service] JSON\u89E3\u6790\u7ED3\u679C:",ye);
		const xe=Ae||ye;
		return xe?((0,E.uH)(xe),{
			success:!0,data:xe 
		}):(console.error("[AI Service] \u65E0\u6CD5\u89E3\u6790\u54CD\u5E94\uFF0C\u539F\u59CB\u5185\u5BB9:",V.content),{
			success:!1,data:null,error:"\u65E0\u6CD5\u89E3\u6790 AI \u54CD\u5E94\u6570\u636E" 
		}) 
	}
	async function j(){
		console.info("[AI Service] fetchDynamicDataFromAi \u88AB\u8C03\u7528");
		const ae=H();
		console.info("[AI Service] \u52A8\u6001 - \u52A0\u8F7D\u7684\u9884\u8BBE:",ae),console.info("[AI Service] \u52A8\u6001 - \u683C\u5F0F\u6307\u5BFC\u914D\u7F6E:",ae.formatGuide),console.info("[AI Service] \u52A8\u6001 - dynamic\u683C\u5F0F\u6307\u5BFC:",ae.formatGuide?.dynamic);
		const W={
			currentView:"dynamic",currentPage:"\u52A8\u6001",userInput:`\u8BF7\u6309\u7167\u683C\u5F0F\u751F\u6210\u52A8\u6001\u754C\u9762\u6570\u636E\uFF0C\u5305\u62EC\u591A\u4E2A\u7528\u6237\u53D1\u5E03\u7684\u52A8\u6001\u5E16\u5B50\u53CA\u8BC4\u8BBA\u3002\u7981\u6B62\u4E3B\u52A8\u53D1\u9001\u7528\u6237${B()}\u7684\u52A8\u6001\u3002`,formatGuide:ae.formatGuide,historyConfig:ae.historyConfig 
		},L=await(0,l.hm)(ae.blocks,W),k=(0,l.g0)(L);
		console.info("[AI Service] \u52A8\u6001 - \u53D1\u9001\u7684\u6D88\u606F:",k);
		const ee=await y(k,void 0,"dynamic");
		if(console.info("[AI Service] \u52A8\u6001 - AI\u54CD\u5E94:",ee),!ee.success)return{
			success:!1,data:null,error:ee.error 
		};
		console.info("[AI Service] \u52A8\u6001 - AI\u54CD\u5E94\u539F\u59CB\u5185\u5BB9:",ee.content);
		const ie=await x(ee.content),V=f(ee.content);
		console.info("[AI Service] \u52A8\u6001 - YAML\u89E3\u6790\u7ED3\u679C:",ie),console.info("[AI Service] \u52A8\u6001 - JSON\u89E3\u6790\u7ED3\u679C:",V);
		const Ae=ie||V;
		if(!Ae)return console.error("[AI Service] \u52A8\u6001 - \u65E0\u6CD5\u89E3\u6790\u54CD\u5E94\uFF0C\u539F\u59CB\u5185\u5BB9:",ee.content),{
			success:!1,data:null,error:"\u65E0\u6CD5\u89E3\u6790 AI \u54CD\u5E94\u6570\u636E" 
		};
		const ye=(function(xe){
			if(!xe||typeof xe!="object")return xe;const ke={
				...xe 
			};return Array.isArray(ke.posts)&&(ke.posts=ke.posts.map(ze=>{
				if(!ze||typeof ze!="object")return ze;const ue={
					...ze 
				};return Array.isArray(ue.comments)&&(ue.comments=d(ue.comments).map(b)),ue 
			})),ke 
		})(Ae?.dynamic&&typeof Ae.dynamic=="object"?Ae.dynamic:Ae);
		return(0,E.uH)(ye),{
			success:!0,data:ye 
		} 
	}
	async function g(ae){
		console.info("[AI Service] fetchDynamicHomeDataFromAi \u88AB\u8C03\u7528\uFF0C\u4EBA\u7269:",ae);
		const W=H(),L={
			currentView:"dynamicHome",currentPage:"\u52A8\u6001\u4E3B\u9875",userInput:`\u8BF7\u6309\u7167\u683C\u5F0F\u751F\u6210${ae}\u7684\u4E2A\u4EBA\u52A8\u6001\u4E3B\u9875`,formatGuide:W.formatGuide,historyConfig:W.historyConfig,targetCharacters:[ae] 
		},k=await(0,l.hm)(W.blocks,L),ee=(0,l.g0)(k);
		console.info("[AI Service] \u52A8\u6001\u4E3B\u9875 - \u53D1\u9001\u7684\u6D88\u606F:",ee);
		const ie=await y(ee,void 0,"dynamicHome");
		if(!ie.success)return{
			success:!1,data:null,error:ie.error 
		};
		console.info("[AI Service] \u52A8\u6001\u4E3B\u9875 - AI\u54CD\u5E94\u539F\u59CB\u5185\u5BB9:",ie.content);
		const V=await x(ie.content),Ae=f(ie.content),ye=V||Ae;
		if(!ye)return console.error("[AI Service] \u52A8\u6001\u4E3B\u9875 - \u65E0\u6CD5\u89E3\u6790\u54CD\u5E94"),{
			success:!1,data:null,error:"\u65E0\u6CD5\u89E3\u6790 AI \u54CD\u5E94\u6570\u636E" 
		};
		const xe=(function(ke){
			if(!ke||typeof ke!="object")return ke;const ze={
				...ke 
			};return Array.isArray(ze.posts)&&(ze.posts=ze.posts.map(ue=>{
				if(!ue||typeof ue!="object")return ue;const me={
					...ue 
				};return Array.isArray(me.comments)&&(me.comments=d(me.comments).map(b)),me 
			})),ze 
		})(ye?.homepage&&typeof ye.homepage=="object"?ye.homepage:ye);
		return(0,E.uH)(xe),{
			success:!0,data:xe 
		} 
	}
	async function F(){
		console.info("[AI Service] fetchForumDataFromAi \u88AB\u8C03\u7528");
		const ae=H(),W={
			currentView:"forum",currentPage:"\u8BBA\u575B",userInput:"\u8BF7\u6309\u7167\u683C\u5F0F\u751F\u6210\u8BBA\u575B",formatGuide:ae.formatGuide,historyConfig:ae.historyConfig 
		},L=await(0,l.hm)(ae.blocks,W),k=(0,l.g0)(L);
		console.info("[AI Service] \u8BBA\u575B - \u53D1\u9001\u7684\u6D88\u606F:",k);
		const ee=await y(k,void 0,"forum");
		if(!ee.success)return{
			success:!1,data:null,error:ee.error 
		};
		console.info("[AI Service] \u8BBA\u575B - AI\u54CD\u5E94\u539F\u59CB\u5185\u5BB9:",ee.content);
		const ie=await x(ee.content),V=f(ee.content),Ae=ie||V;
		return Ae?((0,E.uH)(Ae),{
			success:!0,data:Ae 
		}):(console.error("[AI Service] \u8BBA\u575B - \u65E0\u6CD5\u89E3\u6790\u54CD\u5E94"),{
			success:!1,data:null,error:"\u65E0\u6CD5\u89E3\u6790 AI \u54CD\u5E94\u6570\u636E" 
		}) 
	}
	async function J(ae){
		console.info("[AI Service] fetchForumPostDataFromAi \u88AB\u8C03\u7528\uFF0C\u5E16\u5B50:",ae);
		const W=H(),L={
			currentView:"forumPost",currentPage:"\u8BBA\u575B\u5E16\u5B50",userInput:`\u8BF7\u6309\u7167\u683C\u5F0F\u751F\u6210${ae}\u7684\u5E16\u5B50\u5177\u4F53\u5185\u5BB9`,formatGuide:W.formatGuide,historyConfig:W.historyConfig 
		},k=await(0,l.hm)(W.blocks,L),ee=(0,l.g0)(k);
		console.info("[AI Service] \u8BBA\u575B\u5E16\u5B50 - \u53D1\u9001\u7684\u6D88\u606F:",ee);
		const ie=await y(ee,void 0,"forumPost");
		if(!ie.success)return{
			success:!1,data:null,error:ie.error 
		};
		console.info("[AI Service] \u8BBA\u575B\u5E16\u5B50 - AI\u54CD\u5E94\u539F\u59CB\u5185\u5BB9:",ie.content);
		const V=await x(ie.content),Ae=f(ie.content),ye=V||Ae;
		if(!ye)return console.error("[AI Service] \u8BBA\u575B\u5E16\u5B50 - \u65E0\u6CD5\u89E3\u6790\u54CD\u5E94"),{
			success:!1,data:null,error:"\u65E0\u6CD5\u89E3\u6790 AI \u54CD\u5E94\u6570\u636E" 
		};
		const xe=u(ye?.forum_post&&typeof ye.forum_post=="object"?ye.forum_post:ye?.forumPost&&typeof ye.forumPost=="object"?ye.forumPost:ye);
		return(0,E.uH)(xe),{
			success:!0,data:xe 
		} 
	}
	async function re(){
		console.info("[AI Service] fetchLiveListDataFromAi \u88AB\u8C03\u7528");
		const ae=H(),W=(function(){
			try{
				const xe=getVariables({
					type:"character" 
				}),ke=i().get(xe,"phone_character_live_images");return ke&&typeof ke=="object"?Object.keys(ke):[] 
			}catch{
				return[] 
			} 
		})(),L={
			currentView:"liveList",currentPage:"\u76F4\u64AD\u5217\u8868",userInput:"\u6309\u7167\u683C\u5F0F\u8981\u6C42\u751F\u6210\u76F4\u64AD\u5217\u8868",formatGuide:ae.formatGuide,historyConfig:ae.historyConfig,allCharacters:W 
		},k=await(0,l.hm)(ae.blocks,L),ee=(0,l.g0)(k);
		console.info("[AI Service] \u76F4\u64AD\u5217\u8868 - \u53D1\u9001\u7684\u6D88\u606F:",ee);
		const ie=await y(ee,void 0,"liveList");
		if(!ie.success)return{
			success:!1,data:null,error:ie.error 
		};
		console.info("[AI Service] \u76F4\u64AD\u5217\u8868 - AI\u54CD\u5E94\u539F\u59CB\u5185\u5BB9:",ie.content);
		const V=await x(ie.content),Ae=f(ie.content),ye=V||Ae;
		return ye?((0,E.uH)(ye),{
			success:!0,data:ye 
		}):(console.error("[AI Service] \u76F4\u64AD\u5217\u8868 - \u65E0\u6CD5\u89E3\u6790\u54CD\u5E94"),{
			success:!1,data:null,error:"\u65E0\u6CD5\u89E3\u6790 AI \u54CD\u5E94\u6570\u636E" 
		}) 
	}
	async function Ce(ae,W,L){
		console.info("[AI Service] fetchLiveDataFromAi \u88AB\u8C03\u7528\uFF0C\u4E3B\u64AD:",ae,"\u6807\u9898:",W,"\u7528\u6237\u884C\u4E3A:",L);
		const k=H(),ee=(0,c.nC)(ae)?.name,ie=i().uniq([ae,ee].filter(Boolean));
		let V;
		V=L?`${L}

\u8BF7\u6309\u7167\u683C\u5F0F\u751F\u6210${ae}\u7684\u76F4\u64AD"${W}"\u7684\u6700\u65B0\u72B6\u6001`:`\u6309\u7167\u683C\u5F0F\u751F\u6210${ae}\u7684\u76F4\u64AD"${W}"`;
		const Ae={
			currentView:"live",currentPage:"\u76F4\u64AD",userInput:V,formatGuide:k.formatGuide,historyConfig:k.historyConfig,targetCharacters:ie 
		},ye=await(0,l.hm)(k.blocks,Ae),xe=(0,l.g0)(ye);
		console.info("[AI Service] \u76F4\u64AD\u8BE6\u60C5 - \u53D1\u9001\u7684\u6D88\u606F:",xe);
		const ke=await y(xe,void 0,"live");
		if(!ke.success)return{
			success:!1,data:null,error:ke.error 
		};
		console.info("[AI Service] \u76F4\u64AD\u8BE6\u60C5 - AI\u54CD\u5E94\u539F\u59CB\u5185\u5BB9:",ke.content);
		const ze=await x(ke.content),ue=f(ke.content),me=ze||ue;
		return me?((0,E.uH)(me),{
			success:!0,data:me 
		}):(console.error("[AI Service] \u76F4\u64AD\u8BE6\u60C5 - \u65E0\u6CD5\u89E3\u6790\u54CD\u5E94"),{
			success:!1,data:null,error:"\u65E0\u6CD5\u89E3\u6790 AI \u54CD\u5E94\u6570\u636E" 
		}) 
	}
	async function Ee(ae,W,L,k){
		console.info("[AI Service] postUserDynamic \u88AB\u8C03\u7528");
		const ee=H(),ie=L.slice(0,5).map((Ge,Ne)=>`${Ne+1}. ${Ge.name}: ${Ge.content.substring(0,50)}...`).join(`
`),V=W?`\uFF0C\u914D\u56FE\u4E3A\uFF1A${W}`:"",Ae={
			currentView:"dynamic",currentPage:"\u52A8\u6001",userInput:`\u53EA\u5141\u8BB8\u751F\u6210\u4E00\u6761\u7528\u6237\uFF08${B()}\uFF09\u7684\u52A8\u6001\uFF0C\u7981\u6B62\u751F\u6210\u4EFB\u4F55\u989D\u5916\u52A8\u6001\uFF08\u5305\u62EC\u65B0\u589E\u5176\u4ED6\u5E16\u5B50\u3001\u6216\u751F\u6210\u591A\u6761\u7528\u6237\u52A8\u6001\uFF09\u3002
\u9700\u8981\u6709\u4E30\u5BCC\u7684\u89D2\u8272\u56DE\u590D\uFF1A\u4E3A\u8FD9\u6761\u52A8\u6001\u751F\u62106-8\u6761\u6765\u81EA\u4E3B\u8981\u89D2\u8272\u7684\u8BC4\u8BBA\u56DE\u590D\uFF08\u5C3D\u91CF\u8986\u76D6\u4E3B\u8981\u89D2\u8272\uFF0C\u5185\u5BB9\u5177\u4F53\u81EA\u7136\uFF0C\u7B26\u5408\u89D2\u8272\u53E3\u543B\uFF09\u3002

\u7528\u6237\u53D1\u9001\u7684\u5185\u5BB9\u5982\u4E0B\uFF1A
${ae}${V}

\u8BF7\u5728\u4FDD\u6301\u73B0\u6709\u52A8\u6001\u5217\u8868\uFF08\u5171${L.length}\u6761\uFF09\u987A\u5E8F\u4E0E\u5185\u5BB9\u4E0D\u53D8\u7684\u524D\u63D0\u4E0B\uFF0C\u5C06\u7528\u6237\u8FD9\u6761\u52A8\u6001\u63D2\u5165\u5230 posts[0]\uFF08isMyPost: true\uFF09\u3002

\u73B0\u6709\u52A8\u6001\u5217\u8868\uFF08\u7B80\u8981\uFF09\uFF1A
${ie}`,formatGuide:ee.formatGuide,historyConfig:ee.historyConfig 
		},ye=await(0,l.hm)(ee.blocks,Ae),xe=(0,l.g0)(ye);
		console.info("[AI Service] \u53D1\u5E03\u52A8\u6001 - \u53D1\u9001\u7684\u6D88\u606F:",xe);
		const ke=await y(xe,void 0,"dynamic");
		if(!ke.success)return{
			success:!1,data:null,error:ke.error 
		};
		console.info("[AI Service] \u53D1\u5E03\u52A8\u6001 - AI\u54CD\u5E94\u539F\u59CB\u5185\u5BB9:",ke.content);
		const ze=await x(ke.content),ue=f(ke.content),me=ze||ue,we=me?.dynamic&&typeof me.dynamic=="object"?me.dynamic:me;
		if(!we)return console.error("[AI Service] \u53D1\u5E03\u52A8\u6001 - \u65E0\u6CD5\u89E3\u6790\u54CD\u5E94"),{
			success:!1,data:null,error:"\u65E0\u6CD5\u89E3\u6790 AI \u54CD\u5E94\u6570\u636E" 
		};
		const Me=String(k?.imageUrl||"").trim();
		if(Me)try{
			const Ge=Array.isArray(we?.posts)?we.posts:[];
			if(Ge.length>0){
				const Ne=cn=>{
					const Bn=String(cn??"").trim();
					return Bn.startsWith("\u7528\u6237")?Bn.slice(2).trim():Bn 
				},Pe=new Set,qe=T(),Ze=B(),mn=Ne(qe),He=Ne(Ze);
				qe&&Pe.add(qe),Ze&&Pe.add(Ze),mn&&Pe.add(mn),He&&Pe.add(He);
				try{
					const cn=getVariables({
						type:"character" 
					})||{},Bn=String(i().get(cn,"phone_data.user.nickname")??"").trim(),Kn=Ne(Bn);
					Bn&&Pe.add(Bn),Kn&&Pe.add(Kn),Bn&&Pe.add(`\u7528\u6237${Bn}`) 
				}catch{}
				const Re=cn=>{
					const Bn=String(cn?.name??"").trim();
					if(!Bn)return!1;
					if(Pe.has(Bn))return!0;
					const Kn=Ne(Bn);
					return Pe.has(Kn) 
				},gn=Ge.length===1?Ge[0]:Ge.find(Re)||Ge.find(cn=>cn?.isMyPost===!0)||Ge[0];
				gn&&(gn.imageUrl=Me,W&&(gn.image=W),gn.isMyPost=!0) 
			} 
		}catch(Ge){
			console.warn("[AI Service] \u53D1\u5E03\u52A8\u6001 - \u8FFD\u52A0\u56FE\u7247\u5931\u8D25(\u5FFD\u7565):",Ge) 
		}
		return(0,E.uH)(we),{
			success:!0,data:we 
		} 
	}
	async function fe(ae,W,L,k){
		console.info("[AI Service] postUserForumPost \u88AB\u8C03\u7528");
		const ee=H(),ie=k.slice(0,5).map((we,Me)=>`${Me+1}. [${we.category||"\u672A\u77E5"}] ${we.title}`).join(`
`),V=B(),Ae={
			currentView:"forumPost",currentPage:"\u8BBA\u575B\u5E16\u5B50",userInput:`${V}\u5728\u8BBA\u575B\u53D1\u5E03\u4E86\u4E00\u4E2A\u65B0\u5E16\u5B50\uFF0C\u5206\u7C7B\uFF1A${W}\uFF0C\u6807\u9898\uFF1A${ae}\uFF0C\u6B63\u6587\u5185\u5BB9\u5927\u610F\uFF1A${L}\u3002
\u8BF7\u751F\u6210\u8FD9\u4E2A\u5E16\u5B50\u7684\u8BE6\u60C5\u5185\u5BB9\uFF0C\u5305\u62EC\u5B8C\u6574\u7684\u6B63\u6587\u548C3-5\u6761\u6765\u81EA\u4E3B\u8981\u89D2\u8272\u7684\u8BC4\u8BBA\u56DE\u590D\u3002\u5E16\u5B50\u4F5C\u8005\u662F${V}\u3002

\u73B0\u6709\u5E16\u5B50\u5217\u8868\uFF1A
${ie}`,formatGuide:ee.formatGuide,historyConfig:ee.historyConfig 
		},ye=await(0,l.hm)(ee.blocks,Ae),xe=(0,l.g0)(ye);
		console.info("[AI Service] \u53D1\u5E03\u5E16\u5B50 - \u53D1\u9001\u7684\u6D88\u606F:",xe);
		const ke=await y(xe,void 0,"forumPost");
		if(!ke.success)return{
			success:!1,data:null,error:ke.error 
		};
		console.info("[AI Service] \u53D1\u5E03\u5E16\u5B50 - AI\u54CD\u5E94\u539F\u59CB\u5185\u5BB9:",ke.content);
		const ze=await x(ke.content),ue=f(ke.content),me=ze||ue;
		return me?((0,E.uH)(me),{
			success:!0,data:me 
		}):(console.error("[AI Service] \u53D1\u5E03\u5E16\u5B50 - \u65E0\u6CD5\u89E3\u6790\u54CD\u5E94"),{
			success:!1,data:null,error:"\u65E0\u6CD5\u89E3\u6790 AI \u54CD\u5E94\u6570\u636E" 
		}) 
	}
	async function ne(ae,W,L,k){
		console.info("[AI Service] sendUserEmail \u88AB\u8C03\u7528");
		const ee=H(),ie=k.slice(0,5).map((we,Me)=>`${Me+1}. ${we.sender?.name||"\u672A\u77E5"}: ${we.title}`).join(`
`),V=B(),Ae={
			currentView:"email",currentPage:"\u90AE\u7BB1",userInput:`${V}\u53D1\u9001\u4E86\u4E00\u5C01\u90AE\u4EF6\uFF0C\u6536\u4EF6\u4EBA\uFF1A${ae}\uFF0C\u4E3B\u9898\uFF1A${W}\uFF0C\u5185\u5BB9\uFF1A${L}\u3002
\u8BF7\u5728\u4FDD\u6301\u4EE5\u4E0B\u73B0\u6709\u90AE\u4EF6\u4E0D\u53D8\u7684\u540C\u65F6\uFF0C\u5728\u6700\u9876\u90E8\u751F\u6210\u4E00\u5C01\u6765\u81EA\u6536\u4EF6\u4EBA\u7684\u56DE\u4FE1\u90AE\u4EF6\u3002\u56DE\u4FE1\u5E94\u8BE5\u662F\u6536\u4EF6\u4EBA\u5BF9${V}\u90AE\u4EF6\u7684\u56DE\u590D\u3002

\u73B0\u6709\u90AE\u4EF6\u5217\u8868\uFF1A
${ie}`,formatGuide:ee.formatGuide,historyConfig:ee.historyConfig,targetCharacters:[ae] 
		},ye=await(0,l.hm)(ee.blocks,Ae),xe=(0,l.g0)(ye);
		console.info("[AI Service] \u53D1\u9001\u90AE\u4EF6 - \u53D1\u9001\u7684\u6D88\u606F:",xe);
		const ke=await y(xe,void 0,"email");
		if(!ke.success)return{
			success:!1,data:null,error:ke.error 
		};
		console.info("[AI Service] \u53D1\u9001\u90AE\u4EF6 - AI\u54CD\u5E94\u539F\u59CB\u5185\u5BB9:",ke.content);
		const ze=await x(ke.content),ue=f(ke.content),me=ze||ue;
		return me?{
			success:!0,data:me 
		}:(console.error("[AI Service] \u53D1\u9001\u90AE\u4EF6 - \u65E0\u6CD5\u89E3\u6790\u54CD\u5E94"),{
			success:!1,data:null,error:"\u65E0\u6CD5\u89E3\u6790 AI \u54CD\u5E94\u6570\u636E" 
		}) 
	}
	async function I(){
		console.info("[AI Service] fetchEmailDataFromAi \u88AB\u8C03\u7528");
		const ae=H();
		let W="\u7528\u6237";
		try{
			const xe=getVariables({
				type:"character" 
			}),ke=i().get(xe,"phone_data");
			ke?.user?.name&&(W=ke.user.name) 
		}catch(xe){
			console.warn("[AI Service] \u65E0\u6CD5\u8BFB\u53D6\u7528\u6237\u59D3\u540D:",xe) 
		}
		const L={
			currentView:"email",currentPage:"\u90AE\u7BB1",userInput:`\u6309\u7167\u683C\u5F0F\u8981\u6C42\u751F\u6210${W}\u7684\u90AE\u7BB1\u5185\u5BB9`,formatGuide:ae.formatGuide,historyConfig:ae.historyConfig 
		},k=await(0,l.hm)(ae.blocks,L),ee=(0,l.g0)(k);
		console.info("[AI Service] \u90AE\u7BB1 - \u53D1\u9001\u7684\u6D88\u606F:",ee);
		const ie=await y(ee,void 0,"email");
		if(!ie.success)return{
			success:!1,data:null,error:ie.error 
		};
		console.info("[AI Service] \u90AE\u7BB1 - AI\u54CD\u5E94\u539F\u59CB\u5185\u5BB9:",ie.content);
		const V=await x(ie.content),Ae=f(ie.content),ye=V||Ae;
		return ye?((0,E.uH)(ye),{
			success:!0,data:ye 
		}):(console.error("[AI Service] \u90AE\u7BB1 - \u65E0\u6CD5\u89E3\u6790\u54CD\u5E94"),{
			success:!1,data:null,error:"\u65E0\u6CD5\u89E3\u6790 AI \u54CD\u5E94\u6570\u636E" 
		}) 
	}
	async function Q(ae){
		console.info("[AI Service] fetchBrowserDataFromAi \u88AB\u8C03\u7528\uFF0C\u641C\u7D22\u8BCD:",ae);
		const W=H(),L={
			currentView:"browser",currentPage:"\u6D4F\u89C8\u5668",userInput:`\u7528\u6237\u641C\u7D22\uFF1A${ae}\uFF0C\u6309\u7167\u683C\u5F0F\u8981\u6C42\u751F\u6210\u6D4F\u89C8\u5668\u5185\u5BB9`,formatGuide:W.formatGuide,historyConfig:W.historyConfig 
		},k=await(0,l.hm)(W.blocks,L),ee=(0,l.g0)(k);
		console.info("[AI Service] \u6D4F\u89C8\u5668 - \u53D1\u9001\u7684\u6D88\u606F:",ee);
		const ie=await y(ee,void 0,"browser");
		if(!ie.success)return{
			success:!1,data:null,error:ie.error 
		};
		console.info("[AI Service] \u6D4F\u89C8\u5668 - AI\u54CD\u5E94\u539F\u59CB\u5185\u5BB9:",ie.content);
		const V=await x(ie.content),Ae=f(ie.content),ye=V||Ae;
		return ye?((0,E.uH)(ye),{
			success:!0,data:ye 
		}):(console.error("[AI Service] \u6D4F\u89C8\u5668 - \u65E0\u6CD5\u89E3\u6790\u54CD\u5E94"),{
			success:!1,data:null,error:"\u65E0\u6CD5\u89E3\u6790 AI \u54CD\u5E94\u6570\u636E" 
		}) 
	}
	async function be(ae,W){
		console.info("[AI Service] fetchPrivateChatDataFromAi \u88AB\u8C03\u7528\uFF0C\u5BF9\u8C61:",ae);
		const L=H();
		let k;
		if(W.length===0)k=`\u548C${ae}\u7684\u79C1\u804A
\u6211\u65B9\u6CA1\u6709\u56DE\u590D\uFF0C\u8BA9\u5BF9\u65B9\u7EE7\u7EED\u53D1\u9001\u6D88\u606F\uFF0C\u8BF7\u6309\u7167\u683C\u5F0F\u8981\u6C42\u751F\u6210\u56DE\u590D\u5185\u5BB9`;
		else{
			const ue=W.join(`
`);
			k=`\u548C${ae}\u7684\u79C1\u804A
${B()}\uFF08\u6211\u65B9\uFF09\u53D1\u9001\uFF1A
${ue}
\u8BF7\u6309\u7167\u683C\u5F0F\u8981\u6C42\u751F\u6210\u56DE\u590D\u5185\u5BB9` 
		}
		const ee={
			currentView:"privateChat",currentPage:"\u79C1\u804A",userInput:k,formatGuide:L.formatGuide,historyConfig:L.historyConfig,targetCharacters:[ae] 
		},ie=await(0,l.hm)(L.blocks,ee),V=(0,l.g0)(ie);
		console.info("[AI Service] \u79C1\u804A - \u53D1\u9001\u7684\u6D88\u606F:",V);
		const Ae=await y(V,void 0,"privateChat");
		if(!Ae.success)return{
			success:!1,data:null,error:Ae.error 
		};
		console.info("[AI Service] \u79C1\u804A - AI\u54CD\u5E94\u539F\u59CB\u5185\u5BB9:",Ae.content);
		const ye=await x(Ae.content),xe=f(Ae.content),ke=ye||xe;
		if(!ke)return console.error("[AI Service] \u79C1\u804A - \u65E0\u6CD5\u89E3\u6790\u54CD\u5E94"),{
			success:!1,data:null,error:"\u65E0\u6CD5\u89E3\u6790 AI \u54CD\u5E94\u6570\u636E" 
		};
		const ze=te(ke);
		if(ze&&Array.isArray(ze.messages))for(const ue of ze.messages)ue&&typeof ue=="object"&&ue.me&&(ue.me=!1);
		return(0,E.uH)(ze),{
			success:!0,data:ze 
		} 
	}
	async function Se(ae,W,L,k){
		console.info("[AI Service] fetchGroupChatDataFromAi \u88AB\u8C03\u7528\uFF0C\u7FA4\u804A:",ae,"\u6210\u5458:",W);
		const ee=H();
		let ie;
		if(k?.userInGroup??!0)if(L.length===0)ie=`\u7FA4\u804A"${ae}"\u4E2D
\u6211\u65B9\u6CA1\u6709\u53D1\u8A00\uFF0C\u8BA9\u7FA4\u6210\u5458\u7EE7\u7EED\u804A\u5929\uFF0C\u8BF7\u6309\u7167\u683C\u5F0F\u8981\u6C42\u751F\u6210\u7FA4\u804A\u6D88\u606F`;
		else{
			const Me=L.join(`
`);
			ie=`\u7FA4\u804A"${ae}"\u4E2D
${B()}\uFF08\u6211\u65B9\uFF09\u53D1\u9001\uFF1A
${Me}
\u8BF7\u6309\u7167\u683C\u5F0F\u8981\u6C42\u751F\u6210\u7FA4\u804A\u6D88\u606F` 
		}else ie=`\u8FD9\u4E2A\u7FA4\u804A\u4E2D\u7684\u4EBA\u8BA4\u4E3A\u7528\u6237\u770B\u4E0D\u5230\u7FA4\u804A\u4E2D\u7684\u5185\u5BB9\u3002
\u7FA4\u804A"${ae}"\u4E2D
\u7528\u6237\u4E0D\u5728\u7FA4\u804A\u91CC\uFF0C\u8BA9\u7FA4\u6210\u5458\u7EE7\u7EED\u804A\u5929\uFF0C\u8BF7\u6309\u7167\u683C\u5F0F\u8981\u6C42\u751F\u6210\u7FA4\u804A\u6D88\u606F`;
		const V={
			currentView:"groupChat",currentPage:"\u7FA4\u804A",userInput:ie,formatGuide:ee.formatGuide?{
				...ee.formatGuide,groupChat:U(ee.formatGuide.groupChat) 
			}:ee.formatGuide,historyConfig:ee.historyConfig,targetCharacters:W,extraInfo:P(ae,W) 
		},Ae=await(0,l.hm)(ee.blocks,V),ye=(0,l.g0)(Ae);
		console.info("[AI Service] \u7FA4\u804A - \u53D1\u9001\u7684\u6D88\u606F:",ye);
		const xe=await y(ye,void 0,"groupChat");
		if(!xe.success)return{
			success:!1,data:null,error:xe.error 
		};
		console.info("[AI Service] \u7FA4\u804A - AI\u54CD\u5E94\u539F\u59CB\u5185\u5BB9:",xe.content);
		const ke=await x(xe.content),ze=f(xe.content),ue=ke||ze;
		if(!ue)return console.error("[AI Service] \u7FA4\u804A - \u65E0\u6CD5\u89E3\u6790\u54CD\u5E94"),{
			success:!1,data:null,error:"\u65E0\u6CD5\u89E3\u6790 AI \u54CD\u5E94\u6570\u636E" 
		};
		const me=te(ue),we=me?.group_message?.messages&&Array.isArray(me.group_message.messages)?me.group_message.messages:me?.messages;
		if(Array.isArray(we))for(const Me of we)Me&&typeof Me=="object"&&Me.me&&(Me.me=!1);
		return(0,E.uH)(me),{
			success:!0,data:me 
		} 
	}
	async function Be(ae,W){
		console.info("[AI Service] fetchVoiceCallDataFromAi \u88AB\u8C03\u7528\uFF0C\u5BF9\u8C61:",ae);
		const L=H();
		let k;
		const ee=B();
		k=W?`${ee}\u6B63\u5728\u4E0E${ae}\u8FDB\u884C\u8BED\u97F3\u901A\u8BDD\uFF0C${ee}\u8BF4\uFF1A${W}
\u8BF7\u6309\u7167\u683C\u5F0F\u8981\u6C42\u751F\u6210${ae}\u7684\u901A\u8BDD\u56DE\u590D`:`${ee}\u5411${ae}\u53D1\u8D77\u8BED\u97F3\u901A\u8BDD\uFF0C\u6309\u7167\u683C\u5F0F\u8981\u6C42\u751F\u6210\u8BED\u97F3\u901A\u8BDD\u5185\u5BB9`;
		const ie={
			currentView:"voiceCall",currentPage:"\u901A\u8BDD",userInput:k,formatGuide:L.formatGuide,historyConfig:L.historyConfig,targetCharacters:[ae] 
		},V=await(0,l.hm)(L.blocks,ie),Ae=(0,l.g0)(V);
		console.info("[AI Service] \u8BED\u97F3\u901A\u8BDD - \u53D1\u9001\u7684\u6D88\u606F:",Ae);
		const ye=await y(Ae,void 0,"voiceCall");
		if(!ye.success)return{
			success:!1,data:null,error:ye.error 
		};
		console.info("[AI Service] \u8BED\u97F3\u901A\u8BDD - AI\u54CD\u5E94\u539F\u59CB\u5185\u5BB9:",ye.content);
		const xe=await x(ye.content),ke=f(ye.content),ze=xe||ke;
		return ze?((0,E.uH)(ze),{
			success:!0,data:ze 
		}):(console.error("[AI Service] \u8BED\u97F3\u901A\u8BDD - \u65E0\u6CD5\u89E3\u6790\u54CD\u5E94"),{
			success:!1,data:null,error:"\u65E0\u6CD5\u89E3\u6790 AI \u54CD\u5E94\u6570\u636E" 
		}) 
	}
	async function ge(){
		console.info("[AI Service] fetchCalendarDataFromAi \u88AB\u8C03\u7528");
		const ae=H(),W={
			currentView:"calendar",currentPage:"\u65E5\u5386",userInput:"\u6839\u636E\u5386\u53F2\u804A\u5929\u5185\u5BB9\uFF0C\u751F\u6210\u7B26\u5408\u5267\u60C5\u8D70\u5411\u548C\u4E16\u754C\u89C2\u7684\u65E5\u5386\u4E8B\u4EF6\u8868\u3002\u5305\u62EC\u4E16\u754C\u4E8B\u4EF6\u3001\u5927\u578B\u4E8B\u4EF6\u3001\u7528\u6237\u4E8B\u4EF6\u548C\u89D2\u8272\u4E8B\u4EF6\u3002\u8BF7\u786E\u4FDD\u65E5\u671F\u3001\u65F6\u95F4\u548C\u661F\u671F\u7684\u4E00\u81F4\u6027\u3002",formatGuide:ae.formatGuide,historyConfig:ae.historyConfig 
		},L=await(0,l.hm)(ae.blocks,W),k=(0,l.g0)(L);
		console.info("[AI Service] \u65E5\u5386 - \u53D1\u9001\u7684\u6D88\u606F:",k);
		const ee=await y(k,void 0,"calendar");
		if(!ee.success)return{
			success:!1,data:null,error:ee.error 
		};
		console.info("[AI Service] \u65E5\u5386 - AI\u54CD\u5E94\u539F\u59CB\u5185\u5BB9:",ee.content);
		const ie=await x(ee.content),V=f(ee.content),Ae=ie||V;
		return Ae?((0,E.uH)(Ae),{
			success:!0,data:Ae 
		}):(console.error("[AI Service] \u65E5\u5386 - \u65E0\u6CD5\u89E3\u6790\u54CD\u5E94"),{
			success:!1,data:null,error:"\u65E0\u6CD5\u89E3\u6790 AI \u54CD\u5E94\u6570\u636E" 
		}) 
	}
	async function ve(ae){
		console.info("[AI Service] fetchDiaryDataFromAi \u88AB\u8C03\u7528\uFF0C\u89D2\u8272:",ae);
		const W=H(),L={
			currentView:"diary",currentPage:"\u65E5\u8BB0",userInput:`\u8BF7\u6309\u7167\u683C\u5F0F\u751F\u6210${ae}\u7684\u6700\u65B0\u65E5\u8BB0\uFF0C\u7B2C\u4E00\u4EBA\u79F0\u89C6\u89D2\u4E66\u5199\uFF0C\u5305\u542B\u65E5\u671F\u3001\u5929\u6C14\u3001\u65E5\u8BB0\u5185\u5BB9\u4EE5\u53CA\u53EF\u80FD\u6536\u96C6\u5230\u7684\u7EAA\u5FF5\u54C1\u3002`,formatGuide:W.formatGuide,historyConfig:W.historyConfig,targetCharacters:[ae] 
		},k=await(0,l.hm)(W.blocks,L),ee=(0,l.g0)(k);
		console.info("[AI Service] \u65E5\u8BB0 - \u53D1\u9001\u7684\u6D88\u606F:",ee);
		const ie=await y(ee,void 0,"diary");
		if(!ie.success)return{
			success:!1,data:null,error:ie.error 
		};
		console.info("[AI Service] \u65E5\u8BB0 - AI\u54CD\u5E94\u539F\u59CB\u5185\u5BB9:",ie.content);
		const V=await x(ie.content),Ae=f(ie.content),ye=V||Ae;
		return ye?((0,E.uH)(ye),{
			success:!0,data:ye 
		}):(console.error("[AI Service] \u65E5\u8BB0 - \u65E0\u6CD5\u89E3\u6790\u54CD\u5E94"),{
			success:!1,data:null,error:"\u65E0\u6CD5\u89E3\u6790 AI \u54CD\u5E94\u6570\u636E" 
		}) 
	}
	async function Ve(ae,W,L){
		console.info("[AI Service] fetchListenTogetherDataFromAi \u88AB\u8C03\u7528\uFF0C\u5BF9\u8C61:",ae);
		const k=H(),ee=B(),ie=L.playlist.map((qe,Ze)=>`${Ze+1}. ${qe.title} - ${qe.artist}${Ze===L.currentIndex?" (\u6B63\u5728\u64AD\u653E)":""}`).join(`
`),V=L.playlist[L.currentIndex],Ae=V?`${V.title} - ${V.artist}`:"\u65E0",ye=`${Math.floor(L.totalPlayTime/60)}\u5206${L.totalPlayTime%60}\u79D2`,xe=`\u3010\u4E00\u8D77\u542C\u72B6\u6001\u3011
\u6B4C\u5355\uFF08\u5171${L.playlist.length}\u9996\uFF09:
${ie}

\u5F53\u524D\u64AD\u653E: ${Ae}
\u64AD\u653E\u603B\u65F6\u957F: ${ye}
\u5DF2\u64AD\u653E\u5B8C\u6210: ${L.completedCount}\u9996`;
		let ke;
		W.length===0?ke=`${ee}\u6B63\u5728\u548C${ae}\u4E00\u8D77\u542C\u6B4C\uFF0C\u6682\u65E0\u65B0\u6D88\u606F\uFF0C\u8BF7\u6309\u7167\u683C\u5F0F\u8981\u6C42\u751F\u6210\u56DE\u590D\u5185\u5BB9`:ke=`${ee}\u6B63\u5728\u548C${ae}\u4E00\u8D77\u542C\u6B4C
\u6D88\u606F\u8BB0\u5F55\uFF1A
${W.join(`
`)}
\u8BF7\u6309\u7167\u683C\u5F0F\u8981\u6C42\u751F\u6210\u56DE\u590D\u5185\u5BB9`;
		const ze={
			currentView:"listenTogether",currentPage:"\u4E00\u8D77\u542C",userInput:ke,formatGuide:k.formatGuide,historyConfig:k.historyConfig,targetCharacters:[ae],extraInfo:xe 
		},ue=await(0,l.hm)(k.blocks,ze),me=(0,l.g0)(ue);
		console.info("[AI Service] \u4E00\u8D77\u542C - \u53D1\u9001\u7684\u6D88\u606F:",me);
		const we=await y(me,void 0,"listenTogether");
		if(!we.success)return{
			success:!1,data:null,error:we.error 
		};
		console.info("[AI Service] \u4E00\u8D77\u542C - AI\u54CD\u5E94\u539F\u59CB\u5185\u5BB9:",we.content);
		const Me=await x(we.content),Ge=f(we.content),Ne=Me||Ge;
		if(!Ne)return console.error("[AI Service] \u4E00\u8D77\u542C - \u65E0\u6CD5\u89E3\u6790\u54CD\u5E94"),{
			success:!1,data:null,error:"\u65E0\u6CD5\u89E3\u6790 AI \u54CD\u5E94\u6570\u636E" 
		};
		const Pe=te(Ne?.listen_together&&typeof Ne.listen_together=="object"?Ne.listen_together:Ne?.["listen-together"]&&typeof Ne["listen-together"]=="object"?Ne["listen-together"]:Ne);
		return(0,E.uH)(Pe),{
			success:!0,data:Pe 
		} 
	} 
}});
