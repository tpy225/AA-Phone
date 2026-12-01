// O3 拆分（自 99-90-settings.js 机械切分，语句边界 acorn/vm 验证，零代码改动）：原文件 L1229–L1864 | API profiles/预设 UI
const x6=(0,Ye.A)(v6,[["__scopeId","data-v-d27d4150"]]),h6={
	class:"detail-page" 
},B6={
	class:"nav-bar" 
},y6={
	class:"nav-left" 
},k6={
	class:"nav-actions" 
},E6={
	key:0,class:"detail-content" 
},w6={
	class:"music-list" 
},F6={
	class:"music-index" 
},N6={
	class:"music-info" 
},V6={
	class:"music-title" 
},D6={
	class:"music-artist" 
},S6={
	class:"music-actions" 
},z6={
	class:"move-btns move-btns-sub" 
},M6=["onClick","disabled"],I6=["onClick","disabled"],T6=["onClick"],j6=(0,e.defineComponent)({
	__name:"MusicLibrary",props:{
		editableData:{} 
	},emits:["back","save","openMusicSearch","openMusicUrl"],setup(a){
		const r=a,t=(n,o)=>{
			if(!r.editableData)return;const s=r.editableData.music,i=o==="up"?n-1:n+1;if(i<0||i>=s.length)return;const l=s[n];s.splice(n,1),s.splice(i,0,l) 
		};return(n,o)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",h6,[(0,e.createElementVNode)("div",B6,[(0,e.createElementVNode)("div",y6,[(0,e.createElementVNode)("button",{
			class:"nav-back",onClick:o[0]||(o[0]=s=>n.$emit("back")) 
		},[...o[4]||(o[4]=[(0,e.createElementVNode)("i",{
			class:"fas fa-chevron-left" 
		},null,-1)])]),(0,e.createElementVNode)("button",{
			class:"nav-save",onClick:o[1]||(o[1]=s=>n.$emit("save")),title:"\u4FDD\u5B58" 
		},[...o[5]||(o[5]=[(0,e.createElementVNode)("i",{
			class:"fas fa-save" 
		},null,-1)])])]),o[8]||(o[8]=(0,e.createElementVNode)("span",{
			class:"nav-title" 
		},"\u97F3\u4E50\u5E93",-1)),(0,e.createElementVNode)("div",k6,[(0,e.createElementVNode)("button",{
			class:"nav-btn",onClick:o[2]||(o[2]=s=>n.$emit("openMusicSearch")),title:"\u641C\u7D22\u6B4C\u66F2" 
		},[...o[6]||(o[6]=[(0,e.createElementVNode)("i",{
			class:"fas fa-search" 
		},null,-1)])]),(0,e.createElementVNode)("button",{
			class:"nav-btn",onClick:o[3]||(o[3]=s=>n.$emit("openMusicUrl")),title:"\u6DFB\u52A0\u6B4C\u66F2" 
		},[...o[7]||(o[7]=[(0,e.createElementVNode)("i",{
			class:"fas fa-plus" 
		},null,-1)])])])]),a.editableData?((0,e.openBlock)(),(0,e.createElementBlock)("div",E6,[(0,e.createElementVNode)("div",w6,[((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(a.editableData.music,(s,i)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:i,class:"music-item" 
		},[(0,e.createElementVNode)("div",F6,(0,e.toDisplayString)(i+1),1),(0,e.createElementVNode)("div",N6,[(0,e.createElementVNode)("div",V6,(0,e.toDisplayString)(s.title),1),(0,e.createElementVNode)("div",D6,(0,e.toDisplayString)(s.artist),1)]),(0,e.createElementVNode)("div",S6,[(0,e.createElementVNode)("div",z6,[(0,e.createElementVNode)("button",{
			class:"move-btn move-btn-sub",onClick:l=>t(i,"up"),disabled:i===0,title:"\u4E0A\u79FB" 
		},[...o[9]||(o[9]=[(0,e.createElementVNode)("i",{
			class:"fas fa-chevron-up" 
		},null,-1)])],8,M6),(0,e.createElementVNode)("button",{
			class:"move-btn move-btn-sub",onClick:l=>t(i,"down"),disabled:i===a.editableData.music.length-1,title:"\u4E0B\u79FB" 
		},[...o[10]||(o[10]=[(0,e.createElementVNode)("i",{
			class:"fas fa-chevron-down" 
		},null,-1)])],8,I6)]),(0,e.createElementVNode)("button",{
			class:"music-action-btn delete",onClick:l=>(c=>{
				r.editableData&&r.editableData.music.splice(c,1) 
			})(i),title:"\u5220\u9664" 
		},[...o[11]||(o[11]=[(0,e.createElementVNode)("i",{
			class:"fas fa-trash" 
		},null,-1)])],8,T6)])]))),128))]),o[12]||(o[12]=(0,e.createElementVNode)("div",{
			class:"music-note" 
		},[(0,e.createElementVNode)("i",{
			class:"fas fa-info-circle" 
		}),(0,e.createElementVNode)("span",null,"\u7528\u4E8E\u624B\u673A\u97F3\u4E50\u64AD\u653E\u5668\u7684\u6B4C\u66F2\u5217\u8868")],-1))])):(0,e.createCommentVNode)("v-if",!0)])) 
	} 
});
Fe(982);
const Y6=(0,Ye.A)(j6,[["__scopeId","data-v-bd5030a0"]]),ur="phone_api_config",fr="phone_api_models",br="phone_api_models_secondary",da=["data","plotCharacters","privateChat","groupChat","voiceCall","dynamic","dynamicHome","dynamicReply","browser","forum","forumPost","forumComment","liveList","live","map","email","diary","calendar","listenTogether","camera","night"],pa={
	url:"",key:"",model:"",apiFormat:"openai",streaming:!1,temperature:1 
},Ca=()=>Object.fromEntries(da.map(a=>[a,"primary"]));
function ma(a){
	const r=a??{};
	return{
		url:r.url||"",key:r.key||"",model:r.model||"",apiFormat:r.apiFormat==="gemini"?"gemini":["volc","siliconflow"].includes(r.apiFormat)?r.apiFormat:"openai",streaming:r.streaming??!1,temperature:typeof r.temperature=="number"?r.temperature:1 
	} 
}
const Dt=(0,e.ref)(!1),at=(0,e.ref)({
	...pa 
}),rt=(0,e.ref)({
	...pa 
}),Xn=(0,e.ref)(Ca()),G6=(0,e.ref)(!1),U6=(0,e.ref)(!1),ut=(0,e.ref)([]),ft=(0,e.ref)(""),bt=(0,e.ref)(!1),vr=(0,e.ref)(!1),vt=(0,e.ref)([]),xt=(0,e.ref)(""),ht=(0,e.ref)(!1),xr=(0,e.ref)(!1);
let hr=!1;
const API_PROFILES_KEY="phone_api_profiles",apiProfilesRef=(0,e.ref)([]);
function loadApiProfiles(){
	try{
		const r=globalThis.PhoneStore?.get(API_PROFILES_KEY);
		if(Array.isArray(r))return r.filter(o=>o&&o.id&&o.name&&o.config&&typeof o.config=="object");
		// 兜底：直接 localStorage 读取旧数据（S4-a 过渡，S4-b 自动迁移后可删除）
		const a=localStorage.getItem(API_PROFILES_KEY),r2=a?JSON.parse(a):null;
		return Array.isArray(r2)?r2.filter(o=>o&&o.id&&o.name&&o.config&&typeof o.config=="object"):[] 
	}catch{return[]}
}
function persistApiProfiles(){
	try{
		if(globalThis.PhoneStore?.config?.enabled)globalThis.PhoneStore.set(API_PROFILES_KEY,apiProfilesRef.value);
		else localStorage.setItem(API_PROFILES_KEY,JSON.stringify(apiProfilesRef.value))
	}catch(a){
		console.warn("[Settings] 保存 API 方案失败:",a) 
	} 
}
apiProfilesRef.value=loadApiProfiles();
async function Br(a){
	const r=a==="secondary"?rt.value:at.value,t=a==="secondary"?s=>xr.value=s:s=>vr.value=s,n=a==="secondary"?s=>vt.value=s:s=>ut.value=s,o=a==="secondary"?br:fr;
	if(r.url&&r.key){
		t(!0);
		try{
			const s=(function(C){
				let E=C.url.trim().replace(/\/+$/,"");if(C.apiFormat==="gemini"){
					E.endsWith("/v1beta/models")||(E.endsWith("/v1beta")?E=`${E}/models`:E.endsWith("/models")?E.endsWith("/v1beta/models")||(E=E.replace(/\/models$/i,"/v1beta/models")):E=`${E}/v1beta/models`);try{
						const $=new URL(E);return $.searchParams.set("key",C.key),$.toString() 
					}catch{
						const $=E.includes("?")?"&":"?";return`${E}${$}key=${encodeURIComponent(C.key)}` 
					} 
				}
				return E.endsWith("/chat/completions")?E=E.replace("/chat/completions","/models"):E.endsWith("/models")||(/\/v\d+$/i.test(E)||/\/v\d+\//i.test(E)||(E+="/v1"),E+="/models"),E 
			})(r),pm=C=>{
				let $=[];
				return Array.isArray(C?.models)?$=C.models.map(O=>typeof O=="string"?O:O.name||O.id||O.displayName||"").filter(Boolean):Array.isArray(C?.data)?$=C.data.map(O=>O.id||O.name||"").filter(Boolean):Array.isArray(C)&&($=C.map(O=>typeof O=="string"?O:O.id||O.name||"").filter(Boolean)),$ 
			};
			let A=[],be=null;
			const __mksig=__ms=>{
				const __ac=new AbortController;
				const __tm=setTimeout(()=>__ac.abort(),__ms);
				try{
					__ac.signal.addEventListener("abort",()=>clearTimeout(__tm)) 
				}catch{}
				return __ac.signal 
			};
			const __direct=async()=>{
				const c=await fetch(s,{
					method:"GET",headers:r.apiFormat==="gemini"?{}:{
						Authorization:`Bearer ${r.key}` 
					},signal:__mksig(12000) 
				});
				const txt=await c.text();
				if(!c.ok)throw new Error(`HTTP ${c.status} ${txt.slice(0,150)}`);
				return pm(JSON.parse(txt)) 
			};
			if(r.apiFormat==="gemini"){
				A=await __direct() 
			}else{
				try{
					A=await __direct() 
				}catch(q){
					q&&q.name==="AbortError"&&(q=new Error("\u76F4\u9023\u8D85\u6642\uFF0812\u79D2\uFF09")),be=q 
				}
				if(!A.length){
					const base=r.url.trim().replace(/\/+$/,"").replace(/\/(chat\/completions|models)$/i,"");
					const getCsrf=async()=>globalThis.PF&&typeof globalThis.PF.csrf=="function"?await globalThis.PF.csrf():"";
					const viaBackend=async __b=>{
						const h={
							"Content-Type":"application/json" 
						},tk=await getCsrf();
						if(tk)h["X-CSRF-Token"]=tk;
						let __ab=!1;
						const resp=await fetch("/api/backends/chat-completions/status",{
							method:"POST",headers:h,credentials:"include",signal:__mksig(25000),body:JSON.stringify({
								chat_completion_source:"openai",custom_url:__b,reverse_proxy:__b,proxy_password:r.key 
							}) 
						}).catch(__e=>{
							throw __e&&__e.name==="AbortError"?new Error("\u5F8C\u7AEF\u4EE3\u7406\u8D85\u6642\uFF0825\u79D2\uFF09"):__e 
						});
						const txt=await resp.text();
						if(!resp.ok)throw new Error(`HTTP ${resp.status} ${txt.slice(0,200)}`);
						return pm(JSON.parse(txt)) 
					};
					try{
						A=await viaBackend(base) 
					}catch(q){
						be=q 
					}
					if(!A.length&&!/\/v\d+/i.test(base)){
						try{
							A=await viaBackend(base+"/v1") 
						}catch(q){
							be=q 
						} 
					} 
				} 
			}
			if(!A.length)throw new Error(be?`\u7372\u53D6\u5931\u6557\uFF08\u76F4\u9023\u8207\u5F8C\u7AEF\u4EE3\u7406\u5747\u4E0D\u53EF\u7528\uFF09\uFF1A${be.message||be}`:"\u672A\u7372\u53D6\u5230\u53EF\u7528\u6A21\u578B");
			if(A.length===0)return void Ie.warning("\u672A\u83B7\u53D6\u5230\u53EF\u7528\u6A21\u578B");
			const p=A.sort();
			n(p),localStorage.setItem(o,JSON.stringify(p)),Ie.success(`\u6210\u529F\u83B7\u53D6 ${p.length} \u4E2A\u6A21\u578B`) 
		}catch(s){
			console.error("\u83B7\u53D6\u6A21\u578B\u5931\u8D25:",s),Ie.error(`\u83B7\u53D6\u6A21\u578B\u5931\u8D25: ${s instanceof Error?s.message:"\u672A\u77E5\u9519\u8BEF"}`) 
		}finally{
			t(!1) 
		} 
	}else Ie.warning("\u8BF7\u5148\u586B\u5199 API URL \u548C API Key") 
}
function yr(){
	const a=(0,e.computed)(()=>{
		if(!ft.value)return ut.value;const o=ft.value.toLowerCase();return ut.value.filter(s=>s.toLowerCase().includes(o)) 
	}),r=(0,e.computed)(()=>{
		if(!xt.value)return vt.value;const o=xt.value.toLowerCase();return vt.value.filter(s=>s.toLowerCase().includes(o)) 
	}),t=o=>{
		if(o==="secondary")return ht.value=!ht.value,void(ht.value&&(xt.value=""));
		bt.value=!bt.value,bt.value&&(ft.value="") 
	},n=(o,s)=>{
		if(o==="secondary")return rt.value.model=s,ht.value=!1,void(xt.value="");
		at.value.model=s,bt.value=!1,ft.value="" 
	};
	const Oe=apiProfilesRef,je=(0,e.ref)(""),Pe=(0,e.ref)(""),lvP=(0,e.ref)(!1),cvP=(0,e.ref)("primary");
	function UvP(o){
		const s=o==="secondary"?Pe:je;
		if(!s.value)return void Ie.warning("请先选择方案");
		const i=apiProfilesRef.value.find(l=>l.id===s.value);
		if(!i)return void Ie.warning("请先选择方案");
		i.config=Object.assign({},o==="secondary"?rt.value:at.value),persistApiProfiles(),Ie.success("已保存到方案「"+i.name+"」") 
	}
	function SvP(o){
		cvP.value=o,lvP.value=!0 
	}
	function MvP(t){
		if(!t||!t.trim())return;
		const o=cvP.value,s=o==="secondary"?rt.value:at.value,i={
			id:"p"+Date.now().toString(36),name:t.trim(),config:{
				...s 
			} 
		};
		apiProfilesRef.value=[...apiProfilesRef.value,i],persistApiProfiles(),o==="secondary"?Pe.value=i.id:je.value=i.id,lvP.value=!1,Ie.success("方案「"+i.name+"」已保存") 
	}
	async function DlP(o){
		const s=o==="secondary"?Pe:je;
		if(!s.value)return void Ie.warning("请先选择方案");
		const i=apiProfilesRef.value.find(l=>l.id===s.value);
		if(!i)return;
		if(!await Ie.confirm("确定删除方案“"+i.name+"”？此操作无法恢复。"))return;
		apiProfilesRef.value=apiProfilesRef.value.filter(l=>l.id!==s.value),persistApiProfiles(),s.value="",Ie.success("已删除方案") 
	}
	function ApP(o,s){
		const i=apiProfilesRef.value.find(l=>l.id===s);
		if(!i)return;
		const l={
			...i.config 
		};
		o==="secondary"?(rt.value=l,Pe.value=s):(at.value=l,je.value=s) 
	}
	return{
		enableSecondApi:Dt,viewApiMap:Xn,viewKeys:da,getProfileForView:o=>Xn.value[o]||"primary",setProfileForView:(o,s)=>{
			Xn.value={
				...Xn.value,[o]:s 
			} 
		},primaryApiConfig:at,primaryShowApiKey:G6,primaryModelList:ut,primaryModelFilter:ft,primaryShowModelDropdown:bt,primaryIsLoadingModels:vr,primaryFilteredModels:a,secondaryApiConfig:rt,secondaryShowApiKey:U6,secondaryModelList:vt,secondaryModelFilter:xt,secondaryShowModelDropdown:ht,secondaryIsLoadingModels:xr,secondaryFilteredModels:r,saveApiConfig:()=>{
			const o={
				version:2,enableSecondApi:Dt.value,primary:at.value,secondary:rt.value,viewApiMap:Xn.value 
			};
			localStorage.setItem(ur,JSON.stringify(o)),Ie.success("API \u914D\u7F6E\u5DF2\u4FDD\u5B58") 
		},loadApiConfig:()=>{
			if(!hr){
				hr=!0;
				try{
					const o=localStorage.getItem(ur);
					if(o){
						const s=JSON.parse(o);
						if(s&&typeof s=="object"&&"primary"in s){
							const i=(function(l){
								const c=l??{},A=Ca(),p=c.viewApiMap;if(p&&typeof p=="object")for(const C of da){
									const E=p[C];A[C]=E==="secondary"?"secondary":"primary" 
								}
								return{
									version:2,enableSecondApi:!!c.enableSecondApi,primary:ma(c.primary),secondary:ma(c.secondary),viewApiMap:A 
								} 
							})(s);
							Dt.value=i.enableSecondApi,at.value=i.primary,rt.value=i.secondary,Xn.value=i.viewApiMap 
						}else Dt.value=!1,at.value=ma(s),rt.value={
							...pa 
						},Xn.value=Ca() 
					} 
				}catch(o){
					console.warn("[Settings] \u8BFB\u53D6 API \u914D\u7F6E\u5931\u8D25\uFF0C\u5C06\u4F7F\u7528\u9ED8\u8BA4\u503C:",o) 
				}
				try{
					const o=localStorage.getItem(fr);
					o&&(ut.value=JSON.parse(o)) 
				}catch{}
				try{
					const o=localStorage.getItem(br);
					o&&(vt.value=JSON.parse(o)) 
				}catch{} 
			} 
		},fetchPrimaryModels:()=>Br("primary"),fetchSecondaryModels:()=>Br("secondary"),togglePrimaryModelDropdown:()=>t("primary"),toggleSecondaryModelDropdown:()=>t("secondary"),selectPrimaryModel:o=>n("primary",o),selectSecondaryModel:o=>n("secondary",o),apiProfiles:Oe,primaryPresetId:je,secondaryPresetId:Pe,saveApiPreset:UvP,saveApiAsPreset:SvP,deleteApiPreset:DlP,selectPrimaryPreset:o=>ApP("primary",o),selectSecondaryPreset:o=>ApP("secondary",o),apiPresetModalVisible:lvP,apiPresetModalTarget:cvP,confirmApiPresetAs:MvP 
	} 
}
const W6={
	class:"detail-page" 
},P6={
	class:"nav-bar" 
},q6={
	class:"nav-left" 
},_6={
	class:"detail-content" 
},$6={
	class:"api-section" 
},L6={
	class:"input-group enable-second-api" 
},R6={
	class:"toggle-switch" 
},O6={
	class:"input-group" 
},X6={
	class:"input-group" 
},Q6={
	class:"input-group" 
},Z6={
	class:"password-input" 
},H6=["type"],J6={
	class:"input-group" 
},K6={
	class:"model-select-row" 
},eF={
	class:"model-select-text" 
},nF={
	key:0,class:"model-dropdown" 
},tF={
	class:"model-list" 
},aF=["onClick"],rF={
	key:0,class:"model-empty" 
},oF={
	key:1,class:"model-empty" 
},iF={
	class:"fetch-models-row" 
},sF=["disabled"],lF={
	class:"input-group" 
},cF={
	class:"input-label-row" 
},AF={
	class:"temperature-value" 
},dF={
	class:"temperature-slider-row" 
},pF={
	class:"input-group streaming-group" 
},CF={
	class:"toggle-switch" 
},mF={
	key:0,class:"section-divider-line" 
},gF={
	class:"input-group" 
},uF={
	class:"input-group" 
},fF={
	class:"input-group" 
},bF={
	class:"password-input" 
},vF=["type"],xF={
	class:"input-group" 
},hF={
	class:"model-select-row" 
},BF={
	class:"model-select-text" 
},yF={
	key:0,class:"model-dropdown" 
},kF={
	class:"model-list" 
},EF=["onClick"],wF={
	key:0,class:"model-empty" 
},FF={
	key:1,class:"model-empty" 
},NF={
	class:"fetch-models-row" 
},VF=["disabled"],DF={
	class:"input-group" 
},SF={
	class:"input-label-row" 
},zF={
	class:"temperature-value" 
},MF={
	class:"temperature-slider-row" 
},IF={
	class:"input-group streaming-group" 
},TF={
	class:"toggle-switch" 
},jF={
	class:"view-api-map" 
},YF={
	class:"view-api-title" 
},ZP={
	class:"input-group" 
},PvP={
	class:"profile-preset-row" 
},JP=["value"],GF=["onClick"],UF=["onClick"],WF=(0,e.defineComponent)({
	__name:"ApiSettings",emits:["back"],setup(a){
		const{
			enableSecondApi:r,viewKeys:t,getProfileForView:n,setProfileForView:o,primaryApiConfig:s,primaryShowApiKey:i,primaryModelList:l,primaryModelFilter:c,primaryShowModelDropdown:A,primaryIsLoadingModels:p,primaryFilteredModels:C,secondaryApiConfig:E,secondaryShowApiKey:$,secondaryModelList:O,secondaryModelFilter:w,secondaryShowModelDropdown:S,secondaryIsLoadingModels:Z,secondaryFilteredModels:te,saveApiConfig:X,fetchPrimaryModels:K,fetchSecondaryModels:oe,togglePrimaryModelDropdown:le,toggleSecondaryModelDropdown:ce,selectPrimaryModel:H,selectSecondaryModel:se,apiProfiles:Ne,primaryPresetId:Ve,secondaryPresetId:De,selectPrimaryPreset:Ze,selectSecondaryPreset:Je,saveApiPreset:Ue,saveApiAsPreset:ke,deleteApiPreset:Ge,apiPresetModalVisible:Qe,apiPresetModalTarget:Xe,confirmApiPresetAs:Me 
		}=yr(),R={
			data:"\u6570\u636E",plotCharacters:"\u4EBA\u7269\u751F\u6210",privateChat:"\u79C1\u804A",groupChat:"\u7FA4\u804A",voiceCall:"\u901A\u8BDD",dynamic:"\u52A8\u6001",dynamicHome:"\u52A8\u6001\u4E3B\u9875",dynamicReply:"\u52A8\u6001\u56DE\u590D",browser:"\u6D4F\u89C8\u5668",forum:"\u8BBA\u575B",forumPost:"\u8BBA\u575B\u5E16\u5B50",forumComment:"\u8BBA\u575B\u8BC4\u8BBA",liveList:"\u76F4\u64AD\u5217\u8868",live:"\u76F4\u64AD",map:"\u5730\u56FE",email:"\u90AE\u4EF6",diary:"\u65E5\u8BB0",calendar:"\u65E5\u5386",listenTogether:"\u4E00\u8D77\u542C",camera:"\u76F8\u673A",night:"\u4E0D\u591C\u57CE" 
		},y=M=>n(M)==="secondary";return(M,B)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",W6,[(0,e.createElementVNode)("div",P6,[(0,e.createElementVNode)("div",q6,[(0,e.createElementVNode)("button",{
			class:"nav-back",onClick:B[0]||(B[0]=T=>M.$emit("back")) 
		},[...B[27]||(B[27]=[(0,e.createElementVNode)("i",{
			class:"fas fa-chevron-left" 
		},null,-1)])]),(0,e.createElementVNode)("button",{
			class:"nav-save",title:"\u4FDD\u5B58",onClick:B[1]||(B[1]=(...T)=>(0,e.unref)(X)&&(0,e.unref)(X)(...T)) 
		},[...B[28]||(B[28]=[(0,e.createElementVNode)("i",{
			class:"fas fa-save" 
		},null,-1)])])]),B[29]||(B[29]=(0,e.createElementVNode)("span",{
			class:"nav-title" 
		},"API \u914D\u7F6E",-1)),B[30]||(B[30]=(0,e.createElementVNode)("div",{
			class:"nav-right" 
		},null,-1))]),(0,e.createElementVNode)("div",_6,[(0,e.createElementVNode)("div",$6,[B[60]||(B[60]=(0,e.createElementVNode)("div",{
			class:"section-title" 
		},"\u63A5\u53E3\u8BBE\u7F6E",-1)),(0,e.createElementVNode)("div",L6,[B[32]||(B[32]=(0,e.createElementVNode)("div",{
			class:"streaming-label" 
		},[(0,e.createElementVNode)("label",{
			class:"input-label" 
		},"\u542F\u7528\u526F API"),(0,e.createElementVNode)("span",{
			class:"input-hint" 
		},"\u5F00\u542F\u540E\u53EF\u4E3A\u4E0D\u540C\u754C\u9762\u9009\u62E9\u4E3B/\u526F API")],-1)),(0,e.createElementVNode)("label",R6,[(0,e.withDirectives)((0,e.createElementVNode)("input",{
			"onUpdate:modelValue":B[2]||(B[2]=T=>(0,e.isRef)(r)?r.value=T:null),type:"checkbox" 
		},null,512),[[e.vModelCheckbox,(0,e.unref)(r)]]),B[31]||(B[31]=(0,e.createElementVNode)("span",{
			class:"toggle-slider" 
		},null,-1))])]),B[61]||(B[61]=(0,e.createElementVNode)("div",{
			class:"section-divider-line" 
		},[(0,e.createElementVNode)("span",null,"\u4E3B API")],-1)),(0,e.createElementVNode)("div",ZP,[B[69]||(B[69]=(0,e.createElementVNode)("label",{
			class:"input-label" 
		},"已保存方案",-1)),(0,e.createElementVNode)("div",PvP,[(0,e.withDirectives)((0,e.createElementVNode)("select",{
			"onUpdate:modelValue":B[66]||(B[66]=T=>(0,e.isRef)(Ve)?Ve.value=T:null),class:"input-field",onChange:B[67]||(B[67]=T=>(0,e.unref)(Ze)(T.target.value)) 
		},[B[68]||(B[68]=(0,e.createElementVNode)("option",{
			value:"" 
		},"— 选择方案 —",-1)),((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)((0,e.unref)(Ne),T=>((0,e.openBlock)(),(0,e.createElementBlock)("option",{
			key:T.id,value:T.id 
		},(0,e.toDisplayString)(T.name),9,JP))),128))],512),[[e.vModelSelect,(0,e.unref)(Ve)]]),(0,e.createElementVNode)("button",{
			class:"profile-action-btn",title:"保存",onClick:B[78]||(B[78]=()=>(0,e.unref)(Ue)("primary")) 
		},[...B[79]||(B[79]=[(0,e.createElementVNode)("i",{
			class:"fas fa-save" 
		},null,-1)])]),(0,e.createElementVNode)("button",{
			class:"profile-action-btn",title:"另存为新方案",onClick:B[80]||(B[80]=()=>(0,e.unref)(ke)("primary")) 
		},[...B[81]||(B[81]=[(0,e.createElementVNode)("i",{
			class:"fas fa-copy" 
		},null,-1)])]),(0,e.createElementVNode)("button",{
			class:"profile-action-btn danger",title:"删除",onClick:B[82]||(B[82]=()=>(0,e.unref)(Ge)("primary")) 
		},[...B[83]||(B[83]=[(0,e.createElementVNode)("i",{
			class:"fas fa-trash" 
		},null,-1)])])])]),(0,e.createElementVNode)("div",O6,[B[34]||(B[34]=(0,e.createElementVNode)("label",{
			class:"input-label" 
		},"\u63A5\u53E3\u683C\u5F0F",-1)),(0,e.withDirectives)((0,e.createElementVNode)("select",{
			"onUpdate:modelValue":B[3]||(B[3]=T=>{
				const N=(0,e.unref)(s);T==="volc"?N.url="https://ark.cn-beijing.volces.com/api/v3":T==="siliconflow"&&(N.url="https://api.siliconflow.cn/v1"),N.apiFormat=T 
			}),class:"input-field" 
		},[...B[33]||(B[33]=[(0,e.createElementVNode)("option",{
			value:"openai" 
		},"OpenAI \u683C\u5F0F",-1),(0,e.createElementVNode)("option",{
			value:"gemini" 
		},"Gemini \u683C\u5F0F\uFF08/v1beta/models\uFF09",-1),(0,e.createElementVNode)("option",{
			value:"volc" 
		},"\u706B\u5C71\u5F15\u64CE Ark\uFF08\u81EA\u52A8\u586B URL\uFF09",-1),(0,e.createElementVNode)("option",{
			value:"siliconflow" 
		},"SiliconFlow\uFF08\u81EA\u52A8\u586B URL\uFF09",-1)])],512),[[e.vModelSelect,(0,e.unref)(s).apiFormat]])]),(0,e.createElementVNode)("div",X6,[B[35]||(B[35]=(0,e.createElementVNode)("label",{
			class:"input-label" 
		},"API URL",-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{
			"onUpdate:modelValue":B[4]||(B[4]=T=>(0,e.unref)(s).url=T),type:"text",class:"input-field",placeholder:"\u8BF7\u8F93\u5165 API \u5730\u5740" 
		},null,512),[[e.vModelText,(0,e.unref)(s).url]])]),(0,e.createElementVNode)("div",Q6,[B[36]||(B[36]=(0,e.createElementVNode)("label",{
			class:"input-label" 
		},"API Key",-1)),(0,e.createElementVNode)("div",Z6,[(0,e.withDirectives)((0,e.createElementVNode)("input",{
			"onUpdate:modelValue":B[5]||(B[5]=T=>(0,e.unref)(s).key=T),type:(0,e.unref)(i)?"text":"password",class:"input-field",placeholder:"\u8BF7\u8F93\u5165 API \u5BC6\u94A5" 
		},null,8,H6),[[e.vModelDynamic,(0,e.unref)(s).key]]),(0,e.createElementVNode)("button",{
			class:"toggle-visibility",onClick:B[6]||(B[6]=T=>i.value=!(0,e.unref)(i)) 
		},[(0,e.createElementVNode)("i",{
			class:(0,e.normalizeClass)(["fas",(0,e.unref)(i)?"fa-eye-slash":"fa-eye"]) 
		},null,2)])])]),(0,e.createElementVNode)("div",J6,[B[39]||(B[39]=(0,e.createElementVNode)("label",{
			class:"input-label" 
		},"\u9009\u62E9\u6A21\u578B",-1)),(0,e.createElementVNode)("div",K6,[(0,e.createElementVNode)("div",{
			class:"model-selector",onClick:B[10]||(B[10]=(0,e.withModifiers)(()=>{},["stop"])) 
		},[(0,e.createElementVNode)("div",{
			class:"model-select-trigger",onClick:B[7]||(B[7]=(...T)=>(0,e.unref)(le)&&(0,e.unref)(le)(...T)) 
		},[(0,e.createElementVNode)("span",eF,(0,e.toDisplayString)((0,e.unref)(s).model||"\u8BF7\u9009\u62E9\u6A21\u578B"),1),(0,e.createElementVNode)("i",{
			class:(0,e.normalizeClass)(["fas","fa-chevron-down",{
				rotate:(0,e.unref)(A) 
			}]) 
		},null,2)]),(0,e.unref)(A)?((0,e.openBlock)(),(0,e.createElementBlock)("div",nF,[(0,e.withDirectives)((0,e.createElementVNode)("input",{
			"onUpdate:modelValue":B[8]||(B[8]=T=>(0,e.isRef)(c)?c.value=T:null),class:"model-filter-input",placeholder:"\u8F93\u5165\u5173\u952E\u5B57\u7B5B\u9009...",onClick:B[9]||(B[9]=(0,e.withModifiers)(()=>{},["stop"])) 
		},null,512),[[e.vModelText,(0,e.unref)(c)]]),(0,e.unref)(c)&&String((0,e.unref)(c)).trim()?((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:"primary-custom",class:"model-option model-option-custom",style:"color:#2563eb;font-weight:600;border-bottom:1px dashed #c3d9ed;",onClick:B[64]||(B[64]=()=>{
				const T=String((0,e.unref)(c)).trim();T&&(0,e.unref)(H)(T) 
			}) 
		},'\u4F7F\u7528\u81EA\u5B9A\u4E49\u6A21\u578B\uFF1A"'+String((0,e.unref)(c)).trim()+'"')):(0,e.createCommentVNode)("v-if",!0),(0,e.createElementVNode)("div",tF,[((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)((0,e.unref)(C),T=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:T,class:(0,e.normalizeClass)(["model-option",{
				"is-selected":T===(0,e.unref)(s).model 
			}]),onClick:N=>(0,e.unref)(H)(T) 
		},(0,e.toDisplayString)(T),11,aF))),128)),(0,e.unref)(l).length===0?((0,e.openBlock)(),(0,e.createElementBlock)("div",rF,[...B[37]||(B[37]=[(0,e.createElementVNode)("i",{
			class:"fas fa-cloud-download-alt" 
		},null,-1),(0,e.createElementVNode)("span",null,"\u8BF7\u5148\u83B7\u53D6\u6A21\u578B\u5217\u8868",-1)])])):(0,e.unref)(C).length===0?((0,e.openBlock)(),(0,e.createElementBlock)("div",oF,[...B[38]||(B[38]=[(0,e.createElementVNode)("i",{
			class:"fas fa-search" 
		},null,-1),(0,e.createElementVNode)("span",null,"\u6CA1\u6709\u5339\u914D\u7684\u6A21\u578B",-1)])])):(0,e.createCommentVNode)("v-if",!0)])])):(0,e.createCommentVNode)("v-if",!0)]),(0,e.createElementVNode)("div",iF,[(0,e.createElementVNode)("button",{
			class:"fetch-models-btn",disabled:(0,e.unref)(p),onClick:B[11]||(B[11]=(...T)=>(0,e.unref)(K)&&(0,e.unref)(K)(...T)) 
		},(0,e.toDisplayString)((0,e.unref)(p)?"\u6B63\u5728\u5237\u65B0\u6A21\u578B\u2026":"\u5237\u65B0\u6A21\u578B\u5217\u8868"),9,sF)])])]),B[62]||(B[62]=(0,e.createElementVNode)("div",{
			class:"section-divider-line" 
		},[(0,e.createElementVNode)("span",null,"\u9AD8\u7EA7\u8BBE\u7F6E")],-1)),(0,e.createCommentVNode)(" \u6E29\u5EA6 "),(0,e.createElementVNode)("div",lF,[(0,e.createElementVNode)("div",cF,[B[40]||(B[40]=(0,e.createElementVNode)("label",{
			class:"input-label" 
		},"\u6E29\u5EA6 (Temperature)",-1)),(0,e.createElementVNode)("span",AF,(0,e.toDisplayString)((0,e.unref)(s).temperature.toFixed(2)),1)]),(0,e.createElementVNode)("div",dF,[(0,e.withDirectives)((0,e.createElementVNode)("input",{
			"onUpdate:modelValue":B[12]||(B[12]=T=>(0,e.unref)(s).temperature=T),type:"range",class:"temperature-slider",min:"0",max:"2",step:"0.01" 
		},null,512),[[e.vModelText,(0,e.unref)(s).temperature,void 0,{
			number:!0 
		}]]),B[41]||(B[41]=(0,e.createElementVNode)("div",{
			class:"temperature-labels" 
		},[(0,e.createElementVNode)("span",null,"\u7CBE\u786E"),(0,e.createElementVNode)("span",null,"\u5E73\u8861"),(0,e.createElementVNode)("span",null,"\u521B\u610F")],-1))])]),(0,e.createCommentVNode)(" \u6D41\u5F0F\u4F20\u8F93 "),(0,e.createElementVNode)("div",pF,[B[43]||(B[43]=(0,e.createElementVNode)("div",{
			class:"streaming-label" 
		},[(0,e.createElementVNode)("label",{
			class:"input-label" 
		},"\u6D41\u5F0F\u4F20\u8F93"),(0,e.createElementVNode)("span",{
			class:"input-hint" 
		},"\u542F\u7528\u540E\u5B9E\u65F6\u663E\u793A\u751F\u6210\u5185\u5BB9")],-1)),(0,e.createElementVNode)("label",CF,[(0,e.withDirectives)((0,e.createElementVNode)("input",{
			"onUpdate:modelValue":B[13]||(B[13]=T=>(0,e.unref)(s).streaming=T),type:"checkbox" 
		},null,512),[[e.vModelCheckbox,(0,e.unref)(s).streaming]]),B[42]||(B[42]=(0,e.createElementVNode)("span",{
			class:"toggle-slider" 
		},null,-1))])]),(0,e.unref)(r)?((0,e.openBlock)(),(0,e.createElementBlock)("div",mF,[...B[44]||(B[44]=[(0,e.createElementVNode)("span",null,"\u526F API",-1)])])):(0,e.createCommentVNode)("v-if",!0),(0,e.unref)(r)?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{
			key:1 
		},[(0,e.createElementVNode)("div",ZP,[B[75]||(B[75]=(0,e.createElementVNode)("label",{
			class:"input-label" 
		},"已保存方案",-1)),(0,e.createElementVNode)("div",PvP,[(0,e.withDirectives)((0,e.createElementVNode)("select",{
			"onUpdate:modelValue":B[72]||(B[72]=T=>(0,e.isRef)(De)?De.value=T:null),class:"input-field",onChange:B[73]||(B[73]=T=>(0,e.unref)(Je)(T.target.value)) 
		},[B[74]||(B[74]=(0,e.createElementVNode)("option",{
			value:"" 
		},"— 选择方案 —",-1)),((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)((0,e.unref)(Ne),T=>((0,e.openBlock)(),(0,e.createElementBlock)("option",{
			key:T.id,value:T.id 
		},(0,e.toDisplayString)(T.name),9,JP))),128))],512),[[e.vModelSelect,(0,e.unref)(De)]]),(0,e.createElementVNode)("button",{
			class:"profile-action-btn",title:"保存",onClick:B[84]||(B[84]=()=>(0,e.unref)(Ue)("secondary")) 
		},[...B[85]||(B[85]=[(0,e.createElementVNode)("i",{
			class:"fas fa-save" 
		},null,-1)])]),(0,e.createElementVNode)("button",{
			class:"profile-action-btn",title:"另存为新方案",onClick:B[86]||(B[86]=()=>(0,e.unref)(ke)("secondary")) 
		},[...B[87]||(B[87]=[(0,e.createElementVNode)("i",{
			class:"fas fa-copy" 
		},null,-1)])]),(0,e.createElementVNode)("button",{
			class:"profile-action-btn danger",title:"删除",onClick:B[88]||(B[88]=()=>(0,e.unref)(Ge)("secondary")) 
		},[...B[89]||(B[89]=[(0,e.createElementVNode)("i",{
			class:"fas fa-trash" 
		},null,-1)])])])]),(0,e.createElementVNode)("div",gF,[B[46]||(B[46]=(0,e.createElementVNode)("label",{
			class:"input-label" 
		},"\u63A5\u53E3\u683C\u5F0F",-1)),(0,e.withDirectives)((0,e.createElementVNode)("select",{
			"onUpdate:modelValue":B[14]||(B[14]=T=>{
				const N=(0,e.unref)(E);T==="volc"?N.url="https://ark.cn-beijing.volces.com/api/v3":T==="siliconflow"&&(N.url="https://api.siliconflow.cn/v1"),N.apiFormat=T 
			}),class:"input-field" 
		},[...B[45]||(B[45]=[(0,e.createElementVNode)("option",{
			value:"openai" 
		},"OpenAI \u683C\u5F0F",-1),(0,e.createElementVNode)("option",{
			value:"gemini" 
		},"Gemini \u683C\u5F0F\uFF08/v1beta/models\uFF09",-1),(0,e.createElementVNode)("option",{
			value:"volc" 
		},"\u706B\u5C71\u5F15\u64CE Ark\uFF08\u81EA\u52A8\u586B URL\uFF09",-1),(0,e.createElementVNode)("option",{
			value:"siliconflow" 
		},"SiliconFlow\uFF08\u81EA\u52A8\u586B URL\uFF09",-1)])],512),[[e.vModelSelect,(0,e.unref)(E).apiFormat]])]),(0,e.createElementVNode)("div",uF,[B[47]||(B[47]=(0,e.createElementVNode)("label",{
			class:"input-label" 
		},"API URL",-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{
			"onUpdate:modelValue":B[15]||(B[15]=T=>(0,e.unref)(E).url=T),type:"text",class:"input-field",placeholder:"\u8BF7\u8F93\u5165 API \u5730\u5740" 
		},null,512),[[e.vModelText,(0,e.unref)(E).url]])]),(0,e.createElementVNode)("div",fF,[B[48]||(B[48]=(0,e.createElementVNode)("label",{
			class:"input-label" 
		},"API Key",-1)),(0,e.createElementVNode)("div",bF,[(0,e.withDirectives)((0,e.createElementVNode)("input",{
			"onUpdate:modelValue":B[16]||(B[16]=T=>(0,e.unref)(E).key=T),type:(0,e.unref)($)?"text":"password",class:"input-field",placeholder:"\u8BF7\u8F93\u5165 API \u5BC6\u94A5" 
		},null,8,vF),[[e.vModelDynamic,(0,e.unref)(E).key]]),(0,e.createElementVNode)("button",{
			class:"toggle-visibility",onClick:B[17]||(B[17]=T=>$.value=!(0,e.unref)($)) 
		},[(0,e.createElementVNode)("i",{
			class:(0,e.normalizeClass)(["fas",(0,e.unref)($)?"fa-eye-slash":"fa-eye"]) 
		},null,2)])])]),(0,e.createElementVNode)("div",xF,[B[51]||(B[51]=(0,e.createElementVNode)("label",{
			class:"input-label" 
		},"\u9009\u62E9\u6A21\u578B",-1)),(0,e.createElementVNode)("div",hF,[(0,e.createElementVNode)("div",{
			class:"model-selector",onClick:B[21]||(B[21]=(0,e.withModifiers)(()=>{},["stop"])) 
		},[(0,e.createElementVNode)("div",{
			class:"model-select-trigger",onClick:B[18]||(B[18]=(...T)=>(0,e.unref)(ce)&&(0,e.unref)(ce)(...T)) 
		},[(0,e.createElementVNode)("span",BF,(0,e.toDisplayString)((0,e.unref)(E).model||"\u8BF7\u9009\u62E9\u6A21\u578B"),1),(0,e.createElementVNode)("i",{
			class:(0,e.normalizeClass)(["fas","fa-chevron-down",{
				rotate:(0,e.unref)(S) 
			}]) 
		},null,2)]),(0,e.unref)(S)?((0,e.openBlock)(),(0,e.createElementBlock)("div",yF,[(0,e.withDirectives)((0,e.createElementVNode)("input",{
			"onUpdate:modelValue":B[19]||(B[19]=T=>(0,e.isRef)(w)?w.value=T:null),class:"model-filter-input",placeholder:"\u8F93\u5165\u5173\u952E\u5B57\u7B5B\u9009...",onClick:B[20]||(B[20]=(0,e.withModifiers)(()=>{},["stop"])) 
		},null,512),[[e.vModelText,(0,e.unref)(w)]]),(0,e.unref)(w)&&String((0,e.unref)(w)).trim()?((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:"secondary-custom",class:"model-option model-option-custom",style:"color:#2563eb;font-weight:600;border-bottom:1px dashed #c3d9ed;",onClick:B[65]||(B[65]=()=>{
				const T=String((0,e.unref)(w)).trim();T&&(0,e.unref)(se)(T) 
			}) 
		},'\u4F7F\u7528\u81EA\u5B9A\u4E49\u6A21\u578B\uFF1A"'+String((0,e.unref)(w)).trim()+'"')):(0,e.createCommentVNode)("v-if",!0),(0,e.createElementVNode)("div",kF,[((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)((0,e.unref)(te),T=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:T,class:(0,e.normalizeClass)(["model-option",{
				"is-selected":T===(0,e.unref)(E).model 
			}]),onClick:N=>(0,e.unref)(se)(T) 
		},(0,e.toDisplayString)(T),11,EF))),128)),(0,e.unref)(O).length===0?((0,e.openBlock)(),(0,e.createElementBlock)("div",wF,[...B[49]||(B[49]=[(0,e.createElementVNode)("i",{
			class:"fas fa-cloud-download-alt" 
		},null,-1),(0,e.createElementVNode)("span",null,"\u8BF7\u5148\u83B7\u53D6\u6A21\u578B\u5217\u8868",-1)])])):(0,e.unref)(te).length===0?((0,e.openBlock)(),(0,e.createElementBlock)("div",FF,[...B[50]||(B[50]=[(0,e.createElementVNode)("i",{
			class:"fas fa-search" 
		},null,-1),(0,e.createElementVNode)("span",null,"\u6CA1\u6709\u5339\u914D\u7684\u6A21\u578B",-1)])])):(0,e.createCommentVNode)("v-if",!0)])])):(0,e.createCommentVNode)("v-if",!0)]),(0,e.createElementVNode)("div",NF,[(0,e.createElementVNode)("button",{
			class:"fetch-models-btn",disabled:(0,e.unref)(Z),onClick:B[22]||(B[22]=(...T)=>(0,e.unref)(oe)&&(0,e.unref)(oe)(...T)) 
		},(0,e.toDisplayString)((0,e.unref)(Z)?"\u6B63\u5728\u5237\u65B0\u6A21\u578B\u2026":"\u5237\u65B0\u6A21\u578B\u5217\u8868"),9,VF)])])]),B[57]||(B[57]=(0,e.createElementVNode)("div",{
			class:"section-divider-line" 
		},[(0,e.createElementVNode)("span",null,"\u9AD8\u7EA7\u8BBE\u7F6E")],-1)),(0,e.createElementVNode)("div",DF,[(0,e.createElementVNode)("div",SF,[B[52]||(B[52]=(0,e.createElementVNode)("label",{
			class:"input-label" 
		},"\u6E29\u5EA6 (Temperature)",-1)),(0,e.createElementVNode)("span",zF,(0,e.toDisplayString)((0,e.unref)(E).temperature.toFixed(2)),1)]),(0,e.createElementVNode)("div",MF,[(0,e.withDirectives)((0,e.createElementVNode)("input",{
			"onUpdate:modelValue":B[23]||(B[23]=T=>(0,e.unref)(E).temperature=T),type:"range",class:"temperature-slider",min:"0",max:"2",step:"0.01" 
		},null,512),[[e.vModelText,(0,e.unref)(E).temperature,void 0,{
			number:!0 
		}]]),B[53]||(B[53]=(0,e.createElementVNode)("div",{
			class:"temperature-labels" 
		},[(0,e.createElementVNode)("span",null,"\u7CBE\u786E"),(0,e.createElementVNode)("span",null,"\u5E73\u8861"),(0,e.createElementVNode)("span",null,"\u521B\u610F")],-1))])]),(0,e.createElementVNode)("div",IF,[B[55]||(B[55]=(0,e.createElementVNode)("div",{
			class:"streaming-label" 
		},[(0,e.createElementVNode)("label",{
			class:"input-label" 
		},"\u6D41\u5F0F\u4F20\u8F93"),(0,e.createElementVNode)("span",{
			class:"input-hint" 
		},"\u542F\u7528\u540E\u5B9E\u65F6\u663E\u793A\u751F\u6210\u5185\u5BB9")],-1)),(0,e.createElementVNode)("label",TF,[(0,e.withDirectives)((0,e.createElementVNode)("input",{
			"onUpdate:modelValue":B[24]||(B[24]=T=>(0,e.unref)(E).streaming=T),type:"checkbox" 
		},null,512),[[e.vModelCheckbox,(0,e.unref)(E).streaming]]),B[54]||(B[54]=(0,e.createElementVNode)("span",{
			class:"toggle-slider" 
		},null,-1))])]),B[58]||(B[58]=(0,e.createElementVNode)("div",{
			class:"section-divider-line" 
		},[(0,e.createElementVNode)("span",null,"\u754C\u9762\u4F7F\u7528\u54EA\u4E2A API")],-1)),(0,e.createElementVNode)("div",jF,[((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)((0,e.unref)(t),T=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:T,class:"view-api-row" 
		},[(0,e.createElementVNode)("div",YF,(0,e.toDisplayString)(R[T]||T),1),(0,e.createElementVNode)("div",{
			class:(0,e.normalizeClass)(["view-api-segmented",{
				secondary:y(T) 
			}]),onClick:B[25]||(B[25]=(0,e.withModifiers)(()=>{},["stop"])) 
		},[B[56]||(B[56]=(0,e.createElementVNode)("div",{
			class:"view-api-thumb" 
		},null,-1)),(0,e.createElementVNode)("button",{
			type:"button",class:(0,e.normalizeClass)(["view-api-seg-btn",{
				active:!y(T) 
			}]),onClick:N=>(0,e.unref)(o)(T,"primary") 
		}," \u4E3B ",10,GF),(0,e.createElementVNode)("button",{
			type:"button",class:(0,e.normalizeClass)(["view-api-seg-btn",{
				active:y(T) 
			}]),onClick:N=>(0,e.unref)(o)(T,"secondary") 
		}," \u526F ",10,UF)],2)]))),128))])],64)):(0,e.createCommentVNode)("v-if",!0),(0,e.createElementVNode)("button",{
			class:"save-btn",onClick:B[26]||(B[26]=(...T)=>(0,e.unref)(X)&&(0,e.unref)(X)(...T)) 
		},[...B[59]||(B[59]=[(0,e.createElementVNode)("i",{
			class:"fas fa-save" 
		},null,-1),(0,e.createElementVNode)("span",null,"\u4FDD\u5B58\u914D\u7F6E",-1)])])]),B[63]||(B[63]=(0,e.createElementVNode)("div",{
			class:"api-note" 
		},[(0,e.createElementVNode)("i",{
			class:"fas fa-info-circle" 
		}),(0,e.createElementVNode)("span",null,"\u914D\u7F6E\u5C06\u4FDD\u5B58\u5230\u672C\u5730\u5B58\u50A8\uFF0C\u7528\u4E8E\u804A\u5929\u529F\u80FD\u8C03\u7528")],-1))]),(0,e.createVNode)(Er,{
			visible:(0,e.unref)(Qe),"onUpdate:visible":B[90]||(B[90]=T=>(0,e.isRef)(Qe)?Qe.value=T:null),mode:"create","initial-name":"",onConfirm:B[91]||(B[91]=(...T)=>(0,e.unref)(Me)&&(0,e.unref)(Me)(...T)) 
		},null,8,["visible","onConfirm"])])) 
	} 
});
Fe(1302);
