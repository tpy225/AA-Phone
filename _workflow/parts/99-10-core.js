var Na={};
function Fe(a){
	var r=Na[a];
	if(r!==void 0)return r.exports;
	var t=Na[a]={
		id:a,exports:{} 
	};
	return globalThis.__wkMods[a](t,t.exports,Fe),t.exports 
}
Fe.n=a=>{
	var r=a&&a.__esModule?()=>a.default:()=>a;
	return Fe.d(r,{
		a:r 
	}),r 
},Fe.d=(a,r)=>{
	for(var t in r)Fe.o(r,t)&&!Fe.o(a,t)&&Object.defineProperty(a,t,{
		enumerable:!0,get:r[t] 
	}) 
},Fe.o=(a,r)=>Object.prototype.hasOwnProperty.call(a,r),Fe.r=a=>{
	typeof Symbol<"u"&&Symbol.toStringTag&&Object.defineProperty(a,Symbol.toStringTag,{
		value:"Module" 
	}),Object.defineProperty(a,"__esModule",{
		value:!0 
	}) 
};
var No=Fe(2224),Te=Fe.n(No),e=Fe(4061),Vo=Fe(7856),Qe=Fe.n(Vo),kn=Fe(4592),Ue=Fe(2213),Cn=Fe(9852),We=Fe(8700),NightCity=Fe(9970);
const Va=new Map;
function Da(){
	try{
		return localStorage.getItem("improved_phone_shadow_debug")==="true" 
	}catch{
		return!1 
	} 
}
function In(...a){
	Da()&&console.info("[ImprovedPhoneShadow][Debug]",...a) 
}
var Sa=Fe(8846);
function At(a){
	const r=(a||"").trim();
	if(!r)return a;
	try{
		const t=getVariables({
			type:"chat"
		}),n=Te().get(t,"phone_data"),o=Te().get(n,"characters");
		if(Array.isArray(o)){
			const i=o.find(l=>l?.name===r||l?.nickname===r);
			if(i?.name)return i.name 
		}
		const s=Te().get(n,"user");
		if(s?.name&&(s.name===r||s.nickname===r))return s.name 
	}catch{}
	return a 
}
function wt(a){
	const r=(a||"").trim(),t=new Set;
	r&&t.add(r);
	try{
		const n=getVariables({
			type:"chat"
		}),o=Te().get(n,"phone_data"),s=Te().get(o,"characters");
		if(Array.isArray(s)){
			const l=s.find(c=>c?.name===r||c?.nickname===r);
			l?.name&&t.add(l.name),l?.nickname&&t.add(l.nickname) 
		}
		const i=Te().get(o,"user");
		!i||i.name!==r&&i.nickname!==r||(i.name&&t.add(i.name),i.nickname&&t.add(i.nickname)) 
	}catch{}
	return Array.from(t).filter(Boolean) 
}
function Do(a){
	return`phone_cache_${a}` 
}
function So(){
	["map","dynamic","forum","forumPost","live","liveList","email","browser","music","calendar"].forEach(a=>(function(r){
		localStorage.removeItem(Do(r)),console.info(`[Cache] \u5DF2\u6E05\u9664 ${r} \u7F13\u5B58`) 
	})(a)),console.info("[Cache] \u5DF2\u6E05\u9664\u6240\u6709\u6A21\u5757\u7F13\u5B58") 
}
function Ot(a){
	return String(a??"").trim() 
}
function za(a,r,t){
	if(!a||typeof a!="object")return null;
	const n=String(a.name??a.user??a.author??"").trim(),o=a.time??a.t??a.date,s=o==null?void 0:String(o).trim(),i=a.c??a.content??a.text??"";
	let l=typeof i=="string"?i:String(i??"");
	if(l=l.trim(),!n||!l)return null;
	const c=(function(A){
		if(!A||typeof A!="object")return;const p=String(A.name??A.user??A.author??"").trim();if(!p)return;const C=A.time??A.t??A.date;return{
			name:p,time:C==null?void 0:String(C).trim() 
		} 
	})(a.reply);
	return r?{
		name:n,time:s,c:l,reply:{
			name:r,time:t 
		} 
	}:{
		name:n,time:s,c:l,reply:c 
	} 
}
function Ma(a){
	if(!a||typeof a!="object")return a;
	const r=a,t={
		...r 
	},n=[],o=Array.isArray(r.comments)?r.comments:[];
	for(const s of o){
		const i=za(s);
		i&&n.push(i);
		const l=s?.replies;
		if(Array.isArray(l)&&i)for(const c of l){
			const A=za(c,i.name,i.time);
			A&&n.push(A) 
		} 
	}
	return t.comments=n,t.commentCount==null&&(t.commentCount=n.length),t 
}
function Ia(a){
	const r=Ot(a);
	if(!r)return null;
	let t;
	try{
		t=SillyTavern.getCurrentChatId?.() 
	}catch{
		t=void 0 
	}
	return`phone_cache_forumPost_detail_${t||"unknown"}_${encodeURIComponent(r)}` 
}
function et(a,r,t){
	const n=Ia(a);
	if(!n)return;
	const o={
		data:r,timestamp:Date.now(),messageId:t 
	};
	try{
		localStorage.setItem(n,JSON.stringify(o)) 
	}catch(s){
		console.warn("[Cache] \u4FDD\u5B58 forumPost \u8BE6\u60C5\u7F13\u5B58\u5931\u8D25(\u5FFD\u7565):",s) 
	} 
}
function zo(a,r){
	if(!a)return[];
	const t=new RegExp(`<phone_module\\s+type="${r}"[^>]*>([\\s\\S]*?)</phone_module>`,"g");
	return Array.from(a.matchAll(t),n=>(n?.[1]||"").trim()).filter(Boolean) 
}
function Mo(a){
	return new Promise(r=>{
		setTimeout(()=>{
			r((function(t){
				const n=Ot(t);if(!n)return null;try{
					const o=getLastMessageId();if(o<0)return null;const s=(0,Cn.Q)().historyReadCount,i=s===0?0:Math.max(0,o-s+1),l=getChatMessages(`${i}-${o}`);if(!l||l.length===0)return null;for(let c=l.length-1;c>=0;c--){
						const A=l[c];if(!A?.message||!A.message.includes('type="forumPost"'))continue;const p=zo(A.message,"forumPost");for(let C=p.length-1;C>=0;C--){
							const E=p[C];try{
								const $=Ma(Qe().parse(E)),O=Ot(String($?.title??""));if(O&&O===n)return console.info(`[History] forumPost - \u4ECE\u697C\u5C42 ${A.message_id} \u8BFB\u53D6\u5230\u6807\u9898\u5339\u914D\u7684\u5E16\u5B50: ${n}`),$ 
							}catch($){
								console.warn(`[History] forumPost - \u89E3\u6790\u697C\u5C42 ${A.message_id} \u7684\u5E16\u5B50\u6570\u636E\u5931\u8D25(\u5FFD\u7565):`,$) 
							} 
						} 
					}
					return null 
				}catch(o){
					return console.warn("[History] forumPost - \u6309\u6807\u9898\u8BFB\u53D6\u5931\u8D25(\u5FFD\u7565):",o),null 
				} 
			})(a)) 
		},0) 
	}) 
}
function __phoneChatId(){
	try{
		return String(globalThis.getCurrentChatId?.()??globalThis.SillyTavern?.getCurrentChatId?.()??'')
	}catch{
		return ''
	}
}
async function __phoneMirrorSave(a,r){
	try{
		if(typeof insertOrAssignVariables!=='function'||!r)return;
		insertOrAssignVariables({
			['__phone_vc_'+String(a)]:{
				chatId:__phoneChatId(),ts:Date.now(),data:r
			}
		},{
			type:'character'
		})
	}catch(e){
		console.warn('[Mirror] 保存鏡像失敗:',e)
	}
}
function __phoneMirrorRead(a){
	try{
		if(typeof getVariables!=='function')return null;
		const v=getVariables({
			type:'character'
		})||{},e=v['__phone_vc_'+String(a)];
		if(!e||typeof e!=='object'||!e.data)return null;
		const cid=__phoneChatId();
		if(cid&&e.chatId&&String(e.chatId)!==cid)return null;
		return console.info(`[Mirror] ${a} 從角色變量鏡像恢復數據`),e.data
	}catch(e){
		return console.warn('[Mirror] 讀取鏡像失敗:',e),null
	}
}
async function fn(a,r){
	try{
		const t=Qe().stringify(r),n=`<phone_module type="${a}" timestamp="${Date.now()}">
${t}</phone_module>`,o=(0,Cn.Q)();
		if(o.appendToLastMessage){
			const i=getLastMessageId();
			if(i>=0){
				const l=getChatMessages(String(i));
				if(l&&l.length>0){
					const c=l[0].message+`

`+n;
					return await setChatMessages([{
						message_id:i,message:c 
					}]),await __phoneMirrorSave(a,r),console.info(`[Cache] \u5DF2\u8FFD\u52A0 ${a} \u6570\u636E\u5230\u697C\u5C42 ${i}`),o.emitGenerationEnded&&(markSimulatedGenerationForCurrentChat(i),await eventEmit(tavern_events.GENERATION_STARTED,"normal",{},!1),console.info("[Cache] \u5DF2\u89E6\u53D1 GENERATION_STARTED \u4E8B\u4EF6\uFF08\u6A21\u62DF\u975Equiet\u751F\u6210\uFF09"),await eventEmit(tavern_events.GENERATION_ENDED,i),console.info(`[Cache] \u5DF2\u89E6\u53D1 GENERATION_ENDED \u4E8B\u4EF6\uFF0C\u697C\u5C42 ${i}`)),i 
				} 
			} 
		}await createChatMessages([{
			role:"assistant",message:n,is_hidden:!1 
		}]);
		const s=getLastMessageId();
		await __phoneMirrorSave(a,r);
		return console.info(`[Cache] \u5DF2\u4FDD\u5B58 ${a} \u6570\u636E\u5230\u697C\u5C42 ${s}`),o.emitGenerationEnded&&(markSimulatedGenerationForCurrentChat(s),await eventEmit(tavern_events.GENERATION_STARTED,"normal",{},!1),console.info("[Cache] \u5DF2\u89E6\u53D1 GENERATION_STARTED \u4E8B\u4EF6\uFF08\u6A21\u62DF\u975Equiet\u751F\u6210\uFF09"),await eventEmit(tavern_events.GENERATION_ENDED,s),console.info(`[Cache] \u5DF2\u89E6\u53D1 GENERATION_ENDED \u4E8B\u4EF6\uFF0C\u697C\u5C42 ${s}`)),s 
	}catch(t){
		return console.error(`[Cache] \u4FDD\u5B58 ${a} \u6570\u636E\u5230\u697C\u5C42\u5931\u8D25:`,t),null 
	} 
}
function Rn(a){
	return new Promise(r=>{
		setTimeout(()=>{
			r((function(t){
				try{
					const n=getLastMessageId();if(n<0)return console.info(`[History] ${t} - \u6CA1\u6709\u697C\u5C42\u6D88\u606F`),null;const o=(0,Cn.Q)().historyReadCount,s=o===0?0:Math.max(0,n-o+1),i=getChatMessages(`${s}-${n}`);if(!i||i.length===0)return console.info(`[History] ${t} - \u6CA1\u6709\u697C\u5C42\u6D88\u606F`),null;const l=new RegExp(`<phone_module\\b[^>]*\\btype="${t}"[^>]*>([\\s\\S]*?)</phone_module>`,"g");for(let c=i.length-1;c>=0;c--){
						const A=i[c],p=String(A.message||""),C=Array.from(p.matchAll(l));if(C.length)for(let E=C.length-1;E>=0;E--){
							const $=C[E];try{
								const O=String($?.[1]||"").trim();if(!O)continue;const w=Qe().parse(O);return console.info(`[History] ${t} - \u4ECE\u697C\u5C42 ${A.message_id} \u8BFB\u53D6\u5230\u6570\u636E`),w 
							}catch(O){
								console.warn(`[History] ${t} - \u89E3\u6790\u697C\u5C42 ${A.message_id} \u6570\u636E\u5931\u8D25:`,O) 
							} 
						} 
					}
					const F0=getChatMessages(`0-${n}`);if(F0&&F0.length)for(let c0=F0.length-1;c0>=0;c0--){
						const A0=F0[c0],p0=String(A0.message||""),C0=Array.from(p0.matchAll(l));if(C0.length)for(let E0=C0.length-1;E0>=0;E0--){
							const $0=C0[E0];try{
								const O0=String($0?.[1]||"").trim();if(!O0)continue;const w0=Qe().parse(O0);return console.info(`[History] ${t} - \u5F9E\u5168\u91CF\u6A13\u5C64 ${A0.message_id} \u6062\u5FA9`),w0 
							}catch(O0){} 
						} 
					}
					return console.info(`[History] ${t} - \u672A\u5728\u697C\u5C42\u5386\u53F2\u4E2D\u627E\u5230\u6570\u636E`),null 
				}catch(n){
					return console.error(`[History] ${t} - \u8BFB\u53D6\u697C\u5C42\u5386\u53F2\u5931\u8D25:`,n),null 
				} 
			})(a)||__phoneMirrorRead(a)) 
		},0) 
	}) 
}
async function dt(a,r,t){
	try{
		const n=t??(function(O){
			try{
				const w=getLastMessageId();if(w<0)return null;const S=(0,Cn.Q)().historyReadCount,Z=S===0?0:Math.max(0,w-S+1),te=getChatMessages(`${Z}-${w}`);if(!te||te.length===0)return null;const X=new RegExp(`<phone_module\\s+type="${O}"[^>]*>`);for(let K=te.length-1;K>=0;K--){
					const oe=te[K],le=String(oe.message||"");if(X.test(le))return console.info(`[History] ${O} - \u627E\u5230\u697C\u5C42 ${oe.message_id}`),oe.message_id 
				}
				return null 
			}catch(w){
				return console.error(`[History] ${O} - \u67E5\u627E\u697C\u5C42ID\u5931\u8D25:`,w),null 
			} 
		})(a);
		if(n===null)return console.warn(`[History] ${a} - \u672A\u627E\u5230\u76EE\u6807\u697C\u5C42\uFF0C\u65E0\u6CD5\u66F4\u65B0`),!1;
		const o=getChatMessages(String(n));
		if(!o||o.length===0)return console.warn(`[History] ${a} - \u697C\u5C42 ${n} \u4E0D\u5B58\u5728`),!1;
		const s=String(o[0].message||""),i=Qe().stringify(r),l=`<phone_module type="${a}" timestamp="${Date.now()}">
${i}</phone_module>`,c=new RegExp(`<phone_module\\b[^>]*\\btype="${a}"[^>]*>[\\s\\S]*?</phone_module>`,"g"),A=Array.from(s.matchAll(c));
		if(!A.length)return console.warn(`[History] ${a} - \u697C\u5C42 ${n} \u672A\u627E\u5230\u6A21\u5757\u5757\uFF0C\u65E0\u6CD5\u66F4\u65B0`),!1;
		const p=A[A.length-1],C=p.index;
		if(typeof C!="number")return console.warn(`[History] ${a} - \u697C\u5C42 ${n} \u5339\u914D\u4F4D\u7F6E\u5F02\u5E38\uFF0C\u65E0\u6CD5\u66F4\u65B0`),!1;
		const E=C+String(p[0]||"").length,$=s.slice(0,C)+l+s.slice(E);
		return await setChatMessages([{
			message_id:n,message:$ 
		}]),await __phoneMirrorSave(a,r),console.info(`[History] ${a} - \u5DF2\u66F4\u65B0\u697C\u5C42 ${n}`),!0 
	}catch(n){
		return console.error(`[History] ${a} - \u66F4\u65B0\u697C\u5C42\u5931\u8D25:`,n),!1 
	} 
}
async function Ta(a,r,t,n){
	try{
		const o=te=>te.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),s=At(r),i=n??(function(te,X){
			try{
				const K=M=>M.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),oe=At(X),le=getLastMessageId();if(le<0)return null;const ce=(0,Cn.Q)().historyReadCount,H=ce===0?0:Math.max(0,le-ce+1),se=getChatMessages(`${H}-${le}`);if(!se||se.length===0)return null;const R=Array.from(new Set([...wt(X),oe,X])).filter(Boolean).map(K).join("|"),y=new RegExp(`<phone_module\\b[^>]*\\btype="${te}"[^>]*\\bcharacter="(?:${R})"[^>]*>`);for(let M=se.length-1;M>=0;M--){
					const B=se[M],T=String(B?.message||"");if(y.test(T))return console.info(`[History] ${te}:${X} - \u627E\u5230\u697C\u5C42 ${B.message_id}`),B.message_id 
				}
				return null 
			}catch(K){
				return console.warn(`[History] ${te}:${X} - \u67E5\u627E\u697C\u5C42ID\u5931\u8D25(\u5FFD\u7565):`,K),null 
			} 
		})(a,r);
		if(i===null)return console.warn(`[History] ${a}:${r} - \u672A\u627E\u5230\u76EE\u6807\u697C\u5C42\uFF0C\u65E0\u6CD5\u66F4\u65B0`),!1;
		const l=getChatMessages(String(i));
		if(!l||l.length===0)return console.warn(`[History] ${a}:${r} - \u697C\u5C42 ${i} \u4E0D\u5B58\u5728`),!1;
		const c=String(l[0].message||""),A=Qe().stringify(t),p=`<phone_module type="${a}" character="${s}" timestamp="${Date.now()}">
${A}</phone_module>`,C=Array.from(new Set([...wt(r),s,r])).filter(Boolean).map(o).join("|"),E=new RegExp(`<phone_module\\b[^>]*\\btype="${a}"[^>]*\\bcharacter="(?:${C})"[^>]*>[\\s\\S]*?</phone_module>`,"g"),$=Array.from(c.matchAll(E));
		if(!$.length)return console.warn(`[History] ${a}:${r} - \u697C\u5C42 ${i} \u672A\u627E\u5230\u6A21\u5757\u5757\uFF0C\u65E0\u6CD5\u66F4\u65B0`),!1;
		const O=$[$.length-1],w=O.index;
		if(typeof w!="number")return console.warn(`[History] ${a}:${r} - \u697C\u5C42 ${i} \u5339\u914D\u4F4D\u7F6E\u5F02\u5E38\uFF0C\u65E0\u6CD5\u66F4\u65B0`),!1;
		const S=w+String(O[0]||"").length,Z=c.slice(0,w)+p+c.slice(S);
		return await setChatMessages([{
			message_id:i,message:Z 
		}]),console.info(`[History] ${a}:${r} - \u5DF2\u66F4\u65B0\u697C\u5C42 ${i}`),!0 
	}catch(o){
		return console.error(`[History] ${a}:${r} - \u66F4\u65B0\u697C\u5C42\u5931\u8D25:`,o),!1 
	} 
}
function ja(a,r){
	return new Promise(t=>{
		setTimeout(()=>{
			t((function(n,o){
				try{
					const s=$=>$.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),i=At(o),l=getLastMessageId();if(l<0)return console.info(`[History] ${n}:${o} - \u6CA1\u6709\u697C\u5C42\u6D88\u606F`),null;const c=(0,Cn.Q)().historyReadCount,A=c===0?0:Math.max(0,l-c+1),p=getChatMessages(`${A}-${l}`);if(!p||p.length===0)return console.info(`[History] ${n}:${o} - \u6CA1\u6709\u697C\u5C42\u6D88\u606F`),null;const C=Array.from(new Set([...wt(o),i,o])).filter(Boolean).map(s).join("|"),E=new RegExp(`<phone_module\\b[^>]*\\btype="${n}"[^>]*\\bcharacter="(?:${C})"[^>]*>([\\s\\S]*?)</phone_module>`,"g");for(let $=p.length-1;$>=0;$--){
						const O=p[$],w=String(O?.message||""),S=Array.from(w.matchAll(E));if(S.length)for(let Z=S.length-1;Z>=0;Z--){
							const te=S[Z];try{
								const X=String(te?.[1]||"").trim();if(!X)continue;const K=Qe().parse(X);return console.info(`[History] ${n}:${o} - \u4ECE\u697C\u5C42 ${O.message_id} \u8BFB\u53D6\u5230\u6570\u636E`),K 
							}catch(X){
								console.warn(`[History] ${n}:${o} - \u89E3\u6790\u697C\u5C42 ${O.message_id} \u6570\u636E\u5931\u8D25:`,X) 
							} 
						} 
					}
					return console.info(`[History] ${n}:${o} - \u672A\u5728\u697C\u5C42\u5386\u53F2\u4E2D\u627E\u5230\u6570\u636E`),null 
				}catch(s){
					return console.error(`[History] ${n}:${o} - \u8BFB\u53D6\u697C\u5C42\u5386\u53F2\u5931\u8D25:`,s),null 
				} 
			})(a,r)) 
		},0) 
	}) 
}
const pe=(0,e.reactive)({
	activeApp:"home",userFont:"",settingsTargetView:null,phone:{
		show:!0,time:"12:00",date:"2025\u5E741\u67081\u65E5",weather:{
			temp:"20\xB0C",condition:"\u6674\u6717" 
		},battery:80,wifi:!0,signal:!0 
	},chat:{
		activeConversationId:null,chatList:[],privateChats:new Map,groupChats:new Map,characters:new Map,showProfile:!1 
	},call:{
		active:!1,isConnecting:!1,isWaitingReply:!1,error:null,data:null 
	},music:{
		songs:[],currentIndex:0,isPlaying:!1,currentTime:0,duration:0,volume:.7,playMode:"sequence" 
	},pendingShareMessage:null,listenTogetherPartner:null 
});
function pt(){
	setTimeout(()=>{
		pe.chat.chatList=(0,Ue.f6)(),console.info("[Store] \u804A\u5929\u5217\u8868\u5DF2\u52A0\u8F7D:",pe.chat.chatList.length) 
	},0) 
}
function Xt(a){
	pe.userFont=a,console.info("[Store] \u7528\u6237\u5B57\u4F53\u5DF2\u66F4\u65B0:",a),In("updateUserFont",{
		font:a 
	}) 
}(0,We.fg)(a=>{
	a.date&&(pe.phone.date=a.date),a.time&&(pe.phone.time=a.time) 
});
let Gn=null;
function On(){
	return Gn||(Gn=new Audio,Gn.volume=pe.music.volume,Gn.addEventListener("timeupdate",()=>{
		pe.music.currentTime=Gn.currentTime 
	}),Gn.addEventListener("loadedmetadata",()=>{
		pe.music.duration=Gn.duration 
	}),Gn.addEventListener("ended",()=>{
		Qt&&Qt(),Zt() 
	})),Gn 
}
let Qt=null;
function Ya(a){
	Qt=a 
}
function Ga(){
	try{
		const a=getVariables({
			type:"chat"
		}),r=Te().get(a,"phone_data");
		r&&Array.isArray(r.music)&&(pe.music.songs=r.music) 
	}catch(a){
		console.warn("[Store] \u65E0\u6CD5\u52A0\u8F7D\u97F3\u4E50\u6570\u636E:",a) 
	} 
}
function Ct(a){
	if(a<0||a>=pe.music.songs.length)return;
	const r=On();
	pe.music.currentIndex=a,r.src=pe.music.songs[a].url,r.load(),pe.music.currentTime=0 
}
function Ua(){
	const a=On();
	pe.music.isPlaying?(a.pause(),pe.music.isPlaying=!1):(a.play(),pe.music.isPlaying=!0) 
}
function Wa(){
	let a;
	a=pe.music.playMode==="sequence"?(pe.music.currentIndex-1+pe.music.songs.length)%pe.music.songs.length:Math.floor(Math.random()*pe.music.songs.length),Ct(a),pe.music.isPlaying&&On().play() 
}
function Zt(){
	let a;
	a=pe.music.playMode==="sequence"?(pe.music.currentIndex+1)%pe.music.songs.length:Math.floor(Math.random()*pe.music.songs.length),Ct(a),pe.music.isPlaying&&On().play() 
}
function mt(a){
	Ct(a),On().play(),pe.music.isPlaying=!0 
}
function Pa(a){
	On().currentTime=a,pe.music.currentTime=a 
}
function qa(a){
	const r=On();
	pe.music.volume=a,r.volume=a 
}
function _a(){
	pe.music.playMode=pe.music.playMode==="sequence"?"random":"sequence" 
}
function $a(a){
	pe.music.songs.unshift(a) 
}
const Ke=(0,e.reactive)({
	isLoading:!1,error:null,data:null,loaded:!1 
});
async function La(a=!1){
	if(console.info("[Store] loadMapDataFromAi \u88AB\u8C03\u7528",a?"(\u5F3A\u5236\u5237\u65B0)":""),!Ke.isLoading){
		if(!a){
			const r=await Rn("map");
			if(r)return console.info("[Store] \u4ECE\u697C\u5C42\u5386\u53F2\u52A0\u8F7D\u5730\u56FE\u6570\u636E"),Ke.data=r,void(Ke.loaded=!0) 
		}
		Ke.isLoading=!0,Ke.error=null;
		try{
			const{
				fetchMapDataFromAi:r,loadApiConfigForView:t 
			}=await Promise.resolve().then(Fe.bind(Fe,112)),n=t("map");
			if(!n.url||!n.key||!n.model)return Ke.error="\u8BF7\u5148\u5728\u8BBE\u7F6E\u4E2D\u914D\u7F6E API",void(Ke.isLoading=!1);
			console.info("[Store] \u5F00\u59CB\u8C03\u7528AI\u83B7\u53D6\u5730\u56FE\u6570\u636E...");
			const o=await r();
			if(o.success&&o.data){
				const s=o.data;
				Ke.data=s,Ke.loaded=!0,console.info("[Store] \u5730\u56FE\u6570\u636E\u52A0\u8F7D\u6210\u529F:",s),await fn("map",s) 
			}else Ke.error=o.error||"\u83B7\u53D6\u5730\u56FE\u6570\u636E\u5931\u8D25",console.error("[Store] \u5730\u56FE\u6570\u636E\u52A0\u8F7D\u5931\u8D25:",o.error) 
		}catch(r){
			Ke.error=r instanceof Error?r.message:"\u52A0\u8F7D\u5730\u56FE\u6570\u636E\u65F6\u53D1\u751F\u672A\u77E5\u9519\u8BEF",console.error("[Store] \u5730\u56FE\u6570\u636E\u52A0\u8F7D\u5F02\u5E38:",r) 
		}finally{
			Ke.isLoading=!1 
		} 
	} 
}
const Le=(0,e.reactive)({
	isLoading:!1,error:null,data:null,loaded:!1 
});
async function Ra(a=!1){
	if(console.info("[Store] loadDynamicDataFromAi \u88AB\u8C03\u7528",a?"(\u5F3A\u5236\u5237\u65B0)":""),Le.isLoading)console.info("[Store] \u52A8\u6001\u6570\u636E\u6B63\u5728\u52A0\u8F7D\u4E2D\uFF0C\u8DF3\u8FC7");
	else{
		if(!a){
			const r=await Rn("dynamic");
			if(r)return console.info("[Store] \u4ECE\u697C\u5C42\u5386\u53F2\u52A0\u8F7D\u52A8\u6001\u6570\u636E"),Le.data=r,__phoneCollectPostImages(r?.posts),void(Le.loaded=!0)
		}
		Le.isLoading=!0,Le.error=null;
		try{
			const{
				fetchDynamicDataFromAi:r,loadApiConfigForView:t 
			}=await Promise.resolve().then(Fe.bind(Fe,112)),n=t("dynamic");
			if(!n.url||!n.key||!n.model)return Le.error="\u8BF7\u5148\u5728\u8BBE\u7F6E\u4E2D\u914D\u7F6E API",void(Le.isLoading=!1);
			console.info("[Store] \u5F00\u59CB\u8C03\u7528AI\u83B7\u53D6\u52A8\u6001\u6570\u636E...");
			const o=await r();
			if(o.success&&o.data){
				const s=o.data;
				Le.data=s,Le.loaded=!0,__phoneCollectPostImages(s?.posts),console.info("[Store] \u52A8\u6001\u6570\u636E\u52A0\u8F7D\u6210\u529F:",s),await fn("dynamic",s);
			}else Le.error=o.error||"\u83B7\u53D6\u52A8\u6001\u6570\u636E\u5931\u8D25",console.error("[Store] \u52A8\u6001\u6570\u636E\u52A0\u8F7D\u5931\u8D25:",o.error);
		}catch(r){
			Le.error=r instanceof Error?r.message:"\u52A0\u8F7D\u52A8\u6001\u6570\u636E\u65F6\u53D1\u751F\u672A\u77E5\u9519\u8BEF",console.error("[Store] \u52A8\u6001\u6570\u636E\u52A0\u8F7D\u5F02\u5E38:",r) 
		}finally{
			Le.isLoading=!1 
		} 
	} 
}
const en=(0,e.reactive)({
	isLoading:!1,error:null,data:null,loaded:!1 
});
async function Oa(a=!1){
	if(console.info("[Store] loadEmailDataFromAi \u88AB\u8C03\u7528",a?"(\u5F3A\u5236\u5237\u65B0)":""),en.isLoading)console.info("[Store] \u90AE\u7BB1\u6570\u636E\u6B63\u5728\u52A0\u8F7D\u4E2D\uFF0C\u8DF3\u8FC7");
	else{
		if(!a){
			const r=await Rn("email");
			if(r)return console.info("[Store] \u4ECE\u697C\u5C42\u5386\u53F2\u52A0\u8F7D\u90AE\u7BB1\u6570\u636E"),en.data=r,void(en.loaded=!0) 
		}
		en.isLoading=!0,en.error=null;
		try{
			const{
				fetchEmailDataFromAi:r,loadApiConfigForView:t 
			}=await Promise.resolve().then(Fe.bind(Fe,112)),n=t("email");
			if(!n.url||!n.key||!n.model)return en.error="\u8BF7\u5148\u5728\u8BBE\u7F6E\u4E2D\u914D\u7F6E API",void(en.isLoading=!1);
			console.info("[Store] \u5F00\u59CB\u8C03\u7528AI\u83B7\u53D6\u90AE\u7BB1\u6570\u636E...");
			const o=await r();
			if(o.success&&o.data){
				const s=o.data;
				en.data=s,en.loaded=!0,console.info("[Store] \u90AE\u7BB1\u6570\u636E\u52A0\u8F7D\u6210\u529F:",s),await fn("email",s) 
			}else en.error=o.error||"\u83B7\u53D6\u90AE\u7BB1\u6570\u636E\u5931\u8D25",console.error("[Store] \u90AE\u7BB1\u6570\u636E\u52A0\u8F7D\u5931\u8D25:",o.error) 
		}catch(r){
			en.error=r instanceof Error?r.message:"\u52A0\u8F7D\u90AE\u7BB1\u6570\u636E\u65F6\u53D1\u751F\u672A\u77E5\u9519\u8BEF",console.error("[Store] \u90AE\u7BB1\u6570\u636E\u52A0\u8F7D\u5F02\u5E38:",r) 
		}finally{
			en.isLoading=!1 
		} 
	} 
}
const Je=(0,e.reactive)({
	isLoading:!1,error:null,data:null,loaded:!1 
});
async function Xa(a=!1){
	if(console.info("[Store] loadForumDataFromAi \u88AB\u8C03\u7528",a?"(\u5F3A\u5236\u5237\u65B0)":""),Je.isLoading)console.info("[Store] \u8BBA\u575B\u6570\u636E\u6B63\u5728\u52A0\u8F7D\u4E2D\uFF0C\u8DF3\u8FC7");
	else{
		if(!a){
			const r=await Rn("forum");
			if(r)return console.info("[Store] \u4ECE\u697C\u5C42\u5386\u53F2\u52A0\u8F7D\u8BBA\u575B\u6570\u636E"),Je.data=r,void(Je.loaded=!0) 
		}
		Je.isLoading=!0,Je.error=null;
		try{
			const{
				fetchForumDataFromAi:r,loadApiConfigForView:t 
			}=await Promise.resolve().then(Fe.bind(Fe,112)),n=t("forum");
			if(!n.url||!n.key||!n.model)return Je.error="\u8BF7\u5148\u5728\u8BBE\u7F6E\u4E2D\u914D\u7F6E API",void(Je.isLoading=!1);
			const o=await r();
			o.success&&o.data?(Je.data=o.data,Je.loaded=!0,console.info("[Store] \u8BBA\u575B\u6570\u636E\u52A0\u8F7D\u6210\u529F"),await fn("forum",o.data)):Je.error=o.error||"\u83B7\u53D6\u8BBA\u575B\u6570\u636E\u5931\u8D25" 
		}catch(r){
			Je.error=r instanceof Error?r.message:"\u52A0\u8F7D\u8BBA\u575B\u6570\u636E\u65F6\u53D1\u751F\u672A\u77E5\u9519\u8BEF" 
		}finally{
			Je.isLoading=!1 
		} 
	} 
}
const dn=(0,e.reactive)({
	isLoading:!1,error:null,data:null,loaded:!1 
});
async function Qa(a=!1){
	if(!dn.isLoading){
		dn.isLoading=!0,dn.error=null;
		try{
			if(!a){
				const n=await Rn("liveList");
				if(n)return dn.data=n,dn.loaded=!0,void console.info("[Store] \u76F4\u64AD\u5217\u8868 - \u4F7F\u7528\u5386\u53F2\u6570\u636E") 
			}
			const{
				fetchLiveListDataFromAi:r 
			}=await Promise.resolve().then(Fe.bind(Fe,112)),t=await r();
			t.success&&t.data?(dn.data=t.data,dn.loaded=!0,await fn("liveList",t.data)):dn.error=t.error||"\u83B7\u53D6\u76F4\u64AD\u5217\u8868\u5931\u8D25" 
		}catch(r){
			dn.error=r instanceof Error?r.message:"\u52A0\u8F7D\u76F4\u64AD\u5217\u8868\u65F6\u53D1\u751F\u672A\u77E5\u9519\u8BEF" 
		}finally{
			dn.isLoading=!1 
		} 
	} 
}
async function Wn(a,r,t){
	const n=At(r);
	console.info(`[Store] saveCharacterModuleToMessage \u5F00\u59CB - module: ${a}, character: ${n}`),console.info("[Store] saveCharacterModuleToMessage \u6570\u636E:",t);
	try{
		const o=Qe().stringify(t),s=`<phone_module type="${a}" character="${n}" timestamp="${Date.now()}">
${o}</phone_module>`;
		console.info(`[Store] saveCharacterModuleToMessage \u51C6\u5907\u521B\u5EFA\u697C\u5C42\uFF0C\u5185\u5BB9\u957F\u5EA6: ${s.length}`);
		const i=(0,Cn.Q)();
		if(i.appendToLastMessage){
			const c=getLastMessageId();
			if(c>=0){
				const A=getChatMessages(String(c));
				if(A&&A.length>0){
					const p=A[0].message+`

`+s;
					return await setChatMessages([{
						message_id:c,message:p 
					}]),console.info(`[Store] \u5DF2\u8FFD\u52A0 ${a}:${r} \u6570\u636E\u5230\u697C\u5C42 ${c}`),void(i.emitGenerationEnded&&(markSimulatedGenerationForCurrentChat(c),await eventEmit(tavern_events.GENERATION_STARTED,"normal",{},!1),console.info("[Store] \u5DF2\u89E6\u53D1 GENERATION_STARTED \u4E8B\u4EF6\uFF08\u6A21\u62DF\u975Equiet\u751F\u6210\uFF09"),await eventEmit(tavern_events.GENERATION_ENDED,c),console.info(`[Store] \u5DF2\u89E6\u53D1 GENERATION_ENDED \u4E8B\u4EF6\uFF0C\u697C\u5C42 ${c}`))) 
				} 
			} 
		}await createChatMessages([{
			role:"assistant",message:s,is_hidden:!1 
		}]);
		const l=getLastMessageId();
		console.info(`[Store] \u4FDD\u5B58 ${a}:${r} \u6570\u636E\u5230\u697C\u5C42 ${l}`),i.emitGenerationEnded&&(markSimulatedGenerationForCurrentChat(l),await eventEmit(tavern_events.GENERATION_STARTED,"normal",{},!1),console.info("[Store] \u5DF2\u89E6\u53D1 GENERATION_STARTED \u4E8B\u4EF6\uFF08\u6A21\u62DF\u975Equiet\u751F\u6210\uFF09"),await eventEmit(tavern_events.GENERATION_ENDED,l),console.info(`[Store] \u5DF2\u89E6\u53D1 GENERATION_ENDED \u4E8B\u4EF6\uFF0C\u697C\u5C42 ${l}`)) 
	}catch(o){
		console.error(`[Store] \u4FDD\u5B58 ${a}:${r} \u6570\u636E\u5931\u8D25:`,o) 
	} 
}
const yn=(0,e.reactive)({
	isLoading:!1,error:null,data:null,loaded:!1 
}),bn=(0,e.reactive)({
	isLoading:!1,error:null,data:null,loaded:!1 
}),Io={
	key:0,class:"message-modal-title" 
},To={
	class:"message-modal-content" 
},jo=(0,e.defineComponent)({
	__name:"MessageModal",props:{
		visible:{
			type:Boolean 
		},type:{
			default:"info" 
		},title:{},message:{},confirmText:{
			default:"\u786E\u5B9A" 
		},cancelText:{
			default:"\u53D6\u6D88" 
		},closeOnOverlay:{
			type:Boolean,default:!0 
		} 
	},emits:["update:visible","confirm","cancel"],setup(a,{
		emit:r 
	}){
		const t=a,n=r,o=(0,e.computed)(()=>({
			success:"fas fa-check-circle",error:"fas fa-times-circle",warning:"fas fa-exclamation-triangle",info:"fas fa-info-circle",confirm:"fas fa-question-circle" 
		})[t.type]),s=(0,e.computed)(()=>t.type==="error"||t.type==="warning"?"danger":""),i=()=>{
			t.closeOnOverlay&&t.type!=="confirm"&&l() 
		},l=()=>{
			n("confirm"),n("update:visible",!1) 
		},c=()=>{
			n("cancel"),n("update:visible",!1) 
		};return(A,p)=>((0,e.openBlock)(),(0,e.createBlock)(e.Transition,{
			name:"modal-fade" 
		},{
			default:(0,e.withCtx)(()=>[a.visible?((0,e.openBlock)(),(0,e.createElementBlock)("div",{
				key:0,class:"message-modal-overlay",onClick:i 
			},[(0,e.createVNode)(e.Transition,{
				name:"modal-scale" 
			},{
				default:(0,e.withCtx)(()=>[a.visible?((0,e.openBlock)(),(0,e.createElementBlock)("div",{
					key:0,class:"message-modal",onClick:p[0]||(p[0]=(0,e.withModifiers)(()=>{},["stop"])) 
				},[(0,e.createCommentVNode)(" \u56FE\u6807 "),(0,e.createElementVNode)("div",{
					class:(0,e.normalizeClass)(["message-modal-icon",a.type]) 
				},[(0,e.createElementVNode)("i",{
					class:(0,e.normalizeClass)(o.value) 
				},null,2)],2),(0,e.createCommentVNode)(" \u6807\u9898 "),a.title?((0,e.openBlock)(),(0,e.createElementBlock)("div",Io,(0,e.toDisplayString)(a.title),1)):(0,e.createCommentVNode)("v-if",!0),(0,e.createCommentVNode)(" \u5185\u5BB9 "),(0,e.createElementVNode)("div",To,(0,e.toDisplayString)(a.message),1),(0,e.createCommentVNode)(" \u6309\u94AE "),(0,e.createElementVNode)("div",{
					class:(0,e.normalizeClass)(["message-modal-actions",{
						single:a.type!=="confirm" 
					}]) 
				},[a.type==="confirm"?((0,e.openBlock)(),(0,e.createElementBlock)("button",{
					key:0,class:"message-modal-btn cancel",onClick:c 
				},(0,e.toDisplayString)(a.cancelText),1)):(0,e.createCommentVNode)("v-if",!0),(0,e.createElementVNode)("button",{
					class:(0,e.normalizeClass)(["message-modal-btn confirm",s.value]),onClick:l 
				},(0,e.toDisplayString)(a.confirmText),3)],2)])):(0,e.createCommentVNode)("v-if",!0)]),_:1 
			})])):(0,e.createCommentVNode)("v-if",!0)]),_:1 
		})) 
	} 
});
Fe(3230);
const Yo=jo;
let Ht=null;
function Jt(){
	try{
		return window.parent&&window.parent!==window?window.parent:window 
	}catch{
		return window 
	} 
}
function an(){
	try{
		return Jt().document??document 
	}catch{
		return document 
	} 
}
function Kt(a){
	const r=a||"default";
	return{
		hostId:`improved-phone-shadow-host-${r}`,appRootId:`improved-phone-shadow-root-${r}`,styleRootId:`improved-phone-shadow-styles-${r}` 
	} 
}
function ea(a){
	Ht=a 
}
function Za(a){
	const r=Ht?.shadowRoot??null;
	if(r&&Ht?.scriptId===a)return r;
	const t=an(),{
		hostId:n 
	}=Kt(a);
	return t.getElementById(n)?.shadowRoot??null 
}
let gt=null;
function Go(){
	const a=(function(){
		const o=typeof getScriptId=="function"?getScriptId():"",s=Za(String(o||"")),i=o&&s?s.querySelector(`div[script_id="${o}"]`):null,l=i?.querySelector(".phone-container")??s?.querySelector(".phone-container")??document.querySelector(".phone-container");if(!l)return null;const c=l.getBoundingClientRect();return c.width<=0||c.height<=0?null:l 
	})(),r=a?.ownerDocument??document,t=r.createElement("div");
	t.id="message-modal-container-"+Date.now();
	const n=r.createElement("style");
	return n.textContent=`
.message-modal-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10000;
  padding: 20px;
  box-sizing: border-box;
  border-radius: inherit;
}
.message-modal {
  width: 280px;
  max-width: 90%;
  background: white;
  border-radius: 16px;
  padding: 24px 20px 20px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
  text-align: center;
}
.message-modal-icon {
  width: 48px;
  height: 48px;
  margin: 0 auto 16px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
}
.message-modal-icon.success { background: linear-gradient(135deg, #10B981, #059669); color: white; }
.message-modal-icon.error { background: linear-gradient(135deg, #EF4444, #DC2626); color: white; }
.message-modal-icon.warning { background: linear-gradient(135deg, #F59E0B, #D97706); color: white; }
.message-modal-icon.info { background: linear-gradient(135deg, #8FB8ED, #7AA8E0); color: white; }
.message-modal-icon.confirm { background: linear-gradient(135deg, #8B5CF6, #7C3AED); color: white; }
.message-modal-title { font-size: 16px; font-weight: 600; color: #1E293B; margin-bottom: 8px; }
.message-modal-content { font-size: 14px; color: #64748B; line-height: 1.5; margin-bottom: 20px; word-break: break-word; white-space: pre-wrap; }
.message-modal-actions { display: flex; gap: 10px; }
.message-modal-actions.single { justify-content: center; }
.message-modal-actions.single .message-modal-btn { min-width: 120px; flex: none; }
.message-modal-btn { flex: 1; padding: 12px; font-size: 14px; font-weight: 500; border: none; border-radius: 12px; cursor: pointer; transition: all 0.2s; }
.message-modal-btn.cancel { background: #F1F5F9; color: #64748B; }
.message-modal-btn.confirm { background: linear-gradient(135deg, #8FB8ED, #7AA8E0); color: white; }
.message-modal-btn.confirm.danger { background: linear-gradient(135deg, #EF4444, #DC2626); }
.message-modal-btn:active { transform: scale(0.98); }
.modal-fade-enter-active, .modal-fade-leave-active { transition: opacity 0.2s ease; }
.modal-fade-enter-from, .modal-fade-leave-to { opacity: 0; }
.modal-scale-enter-active, .modal-scale-leave-active { transition: all 0.2s ease; }
.modal-scale-enter-from, .modal-scale-leave-to { opacity: 0; transform: scale(0.9); }
`,t.appendChild(n),a?(t.style.position="absolute",t.style.inset="0",t.style.zIndex="100000",t.style.pointerEvents="auto",t.style.overflow="hidden",t.style.borderRadius="inherit",a.appendChild(t)):(t.style.position="fixed",t.style.inset="0",t.style.zIndex="100000",t.style.pointerEvents="auto",r.body.appendChild(t)),t 
}
function nt(a){
	return new Promise(r=>{
		gt=r;const t=Go(),n=t.ownerDocument.createElement("div");t.appendChild(n);let o=null;const s=()=>{
			setTimeout(()=>{
				o?.unmount(),t.remove() 
			},300) 
		},i=()=>{
			gt?.(!1),gt=null,s() 
		};o=(0,e.createApp)(Yo,{
			visible:!0,"onUpdate:visible":l=>{
				l||i() 
			},type:a.type||"info",title:a.title,message:a.message,confirmText:a.confirmText||"\u786E\u5B9A",cancelText:a.cancelText||"\u53D6\u6D88",onConfirm:()=>{
				gt?.(!0),gt=null,s() 
			},onCancel:i 
		}),o.mount(n) 
	}) 
}
const Ie={
	success:(a,r)=>nt({
		type:"success",message:a,title:r 
	}),error:(a,r)=>nt({
		type:"error",message:a,title:r||"\u9519\u8BEF" 
	}),warning:(a,r)=>nt({
		type:"warning",message:a,title:r||"\u8B66\u544A" 
	}),info:(a,r)=>nt({
		type:"info",message:a,title:r 
	}),confirm:(a,r)=>nt({
		type:"confirm",message:a,title:r||"\u786E\u8BA4",confirmText:"\u786E\u5B9A",cancelText:"\u53D6\u6D88" 
	}),show:a=>nt(a) 
};
var wn=Fe(112);
const Uo={
	class:"character-gen" 
},Wo={
	class:"section glass" 
},Po={
	class:"form-grid" 
},qo={
	class:"field full" 
},_o={
	class:"field" 
},$o={
	class:"field" 
},Lo={
	class:"field full" 
},Ro={
	class:"field full" 
},Oo={
	class:"field" 
},Xo={
	class:"field" 
},Qo={
	class:"field" 
},Zo={
	class:"field" 
},Ho={
	class:"field" 
},Jo={
	class:"field" 
},Ko={
	class:"field" 
},ei={
	class:"field full" 
},ni={
	class:"field" 
},ti={
	class:"field" 
},ai={
	class:"field full" 
},ri={
	class:"field full" 
},oi={
	class:"field full" 
},ii={
	class:"field" 
},si={
	class:"field" 
},li={
	class:"field full" 
},ci={
	class:"field full" 
},Ai={
	class:"field" 
},di={
	class:"field full" 
},pi={
	class:"field full" 
},Ci={
	class:"field full" 
},mi={
	class:"actions" 
},gi=["disabled"],ui=["disabled"],fi={
	key:0,class:"section glass" 
},bi={
	class:"result-toolbar" 
},vi={
	class:"toggle" 
},xi=["disabled"],hi={
	class:"result" 
},Bi={
	class:"footer" 
},yi=(0,e.defineComponent)({
	__name:"CharacterGenerator",emits:["back"],setup(a){
		const r=(0,e.ref)(!1),t=(0,e.ref)(!1),n=(0,e.ref)(!0),o=(0,e.ref)(""),s=(0,e.ref)(null),i=(0,e.reactive)({
			overallRequirement:"",name:"",nickname:"",identity:"",impression:"",hairColor:"",hairStyle:"",bangs:"",eyeColor:"",skinTone:"",height:"",build:"",traits:"",mbti:"",keywords:"",flaw:"",contradiction:"",experience:"",relType:"",relStatus:"",relNotes:"",otherRelations:"",email:"",onlineStyle:"",traitsTags:"",traitsNatural:"" 
		});function l(O){
			return String(O||"").trim()||"\u5F85\u5B9A" 
		}
		function c(O){
			return String(O||"").split(`
`).map(w=>w.trim()).filter(Boolean) 
		}
		function A(){
			for(const[O,w]of Object.entries(i))typeof w!="string"||w.trim()||(i[O]="\u5F85\u5B9A") 
		}
		async function p(){
			if(!r.value){
				r.value=!0,o.value="",s.value=null;try{
					const O=(function(){
						const te=c(i.traits),X=c(i.experience),K=String(i.overallRequirement||"").trim(),oe={
							name:l(i.name),nickname:l(i.nickname),identity:l(i.identity),appearance:{
								impression:l(i.impression),common:{
									hairColor:l(i.hairColor),hairStyle:l(i.hairStyle),bangs:l(i.bangs),eyeColor:l(i.eyeColor),skinTone:l(i.skinTone),height:l(i.height),build:l(i.build) 
								},traits:te.length?te:["\u5F85\u5B9A"] 
							},personality:{
								mbti:l(i.mbti),keywords:String(i.keywords||"").split(/[,，]/).map(le=>le.trim()).filter(Boolean).slice(0,6),flaw:l(i.flaw),contradiction:i.contradiction.trim()?i.contradiction.trim():"\u5F85\u5B9A" 
							},experience:X.length?X:["\u5F85\u5B9A"],relationships:[{
								with:"{{user}}",type:l(i.relType),status:l(i.relStatus),notes:l(i.relNotes) 
							}],phone_data_character:{
								name:l(i.name),nickname:l(i.nickname),email:i.email.trim()?i.email.trim():"\u5F85\u5B9A",onlineStyle:i.onlineStyle.trim()?i.onlineStyle.trim():"\u5F85\u5B9A",imageGen:{
									traitsTags:i.traitsTags.trim()?i.traitsTags.trim():"",traitsNatural:i.traitsNatural.trim()?i.traitsNatural.trim():"" 
								} 
							} 
						};return K&&(oe.overallRequirement=K),i.otherRelations.trim()&&oe.relationships.push({
							with:"\u5176\u4ED6\u89D2\u8272\u59D3\u540D\u6216\u7F51\u540D",type:"\u5F85\u5B9A",status:"\u5F85\u5B9A",notes:i.otherRelations.trim() 
						}),oe.personality.keywords.length||oe.personality.keywords.push("\u5F85\u5B9A"),["\u8BF7\u57FA\u4E8E\u4EE5\u4E0B\u201C\u5DF2\u77E5\u4FE1\u606F\u201D\u751F\u6210\u5267\u60C5\u4EBA\u7269\u8BBE\u5B9A\u3002",...K?[`\u6574\u4F53\u8981\u6C42\uFF08\u5FC5\u987B\u4F18\u5148\u6EE1\u8DB3\uFF09\uFF1A${K}`]:[],"","\u5DF2\u77E5\u4FE1\u606F\uFF08\u672A\u586B\u5199\u4E3A\u201C\u5F85\u5B9A\u201D\uFF09\uFF1A","```yaml",Qe().stringify({
							known:oe 
						}).trim(),"```","","\u5FC5\u987B\u6309\u7167\u683C\u5F0F\u8F93\u51FA\u3002","\u5982\u679C\u5DF2\u77E5\u4FE1\u606F\u4E2D\u7684 name/nickname \u4E3A\u201C\u5F85\u5B9A\u201D\uFF0C\u4F60\u5FC5\u987B\u81EA\u884C\u751F\u6210\u5408\u9002\u7684\u771F\u5B9E\u59D3\u540D\u4E0E\u7F51\u540D/\u6635\u79F0\uFF1B\u8F93\u51FA\u4E2D\u7981\u6B62\u51FA\u73B0 \u201C\u5F85\u5B9A\u201D \u4F5C\u4E3A name/nickname\u3002","\u786C\u6027\u8981\u6C42\uFF1Aexperience \u81F3\u5C11 3 \u6761\uFF1Brelationships \u81F3\u5C11 3 \u6761\uFF08\u5176\u4E2D\u5FC5\u987B\u5305\u542B\u4E0E {{user}} \u7684\u4E00\u6761\u5173\u7CFB\uFF0C\u5176\u4F59\u4E3A\u5173\u952E\u4EBA\u7269\u5173\u7CFB\uFF09\u3002","\u5141\u8BB8\u5728\u5408\u7406\u8303\u56F4\u5185\u81EA\u884C\u53D1\u6325\u8865\u5168\u8BBE\u5B9A\u4E0E\u7EC6\u8282\uFF08\u786E\u4FDD\u4EBA\u8BBE\u4E30\u6EE1\u7ACB\u4F53\u3001\u53EF\u7528\u4E8E\u540E\u7EED\u5267\u60C5\u63A8\u8FDB\uFF09\u3002","\u4EE5\u4E0A\u4FE1\u606F\u4E3A\u5DF2\u77E5\u4FE1\u606F\uFF0C\u672A\u77E5\u4FE1\u606F\u5FC5\u987B\u8865\u5145\u5B8C\u6574\u8BBE\u5B9A\uFF0C\u5851\u9020\u4E30\u6EE1\u7ACB\u4F53\u4EBA\u8BBE\uFF1B\u4E0D\u8981\u56E0\u4E3A\u7528\u6237\u6CA1\u6709\u7ED9\u67D0\u4E9B\u4FE1\u606F\u5C31\u4E0D\u751F\u6210\u4E86\u3002"].join(`
`) 
					})(),w=await(0,wn.callAiWithPreset)(O,"plotCharacters",{
						currentPage:"\u4EBA\u7269\u751F\u6210" 
					});if(!w.success)return void await Ie.error(w.error||"\u751F\u6210\u5931\u8D25");o.value=String(w.content||"").trim();const S=await(0,wn.parseYamlFromResponse)(o.value),Z=(0,wn.parseJsonFromResponse)(o.value);s.value=S||Z,s.value||await Ie.warning("\u5DF2\u751F\u6210\uFF0C\u4F46\u65E0\u6CD5\u89E3\u6790\u7ED3\u6784\u5316\u6570\u636E\uFF1B\u4ECD\u53EF\u624B\u52A8\u590D\u5236\u7ED3\u679C") 
				}finally{
					r.value=!1 
				} 
			} 
		}
		function C(O,w,S){
			return!Array.isArray(O)||O.length===0?"":O[(String(w||"").split("").reduce((Z,te)=>Z+te.charCodeAt(0),0)+S)%O.length]||"" 
		}
		function E(O){
			const w=String(O||"").trim();return`<\u4EBA\u7269|${w}>${w}` 
		}
		async function $(){
			if(t.value)return;if(!s.value)return void await Ie.warning("\u65E0\u6CD5\u89E3\u6790\u751F\u6210\u7ED3\u679C\uFF0C\u65E0\u6CD5\u5199\u5165\u4E16\u754C\u4E66/\u89D2\u8272\u53D8\u91CF");const{
				plot:O,phone:w 
			}=(function(S){
				const Z=S&&typeof S=="object"?S:{},te=Z.plot_characters_output||Z.plotCharactersOutput||Z;return{
					plot:Array.isArray(te.plot_characters)?te.plot_characters:Array.isArray(te.plotCharacters)?te.plotCharacters:[],phone:Array.isArray(te.phone_data_characters)?te.phone_data_characters:Array.isArray(te.phoneDataCharacters)?te.phoneDataCharacters:[] 
				} 
			})(s.value);if(!O.length)return void await Ie.warning("\u751F\u6210\u7ED3\u679C\u91CC\u672A\u627E\u5230 plot_characters");if(await Ie.confirm(n.value?"\u786E\u5B9A\u8981\u5199\u5165\u4E16\u754C\u4E66\uFF0C\u5E76\u5C06\u89D2\u8272\u5199\u5165\u8054\u7CFB\u4EBA\uFF08phone_data.characters\uFF09\u5417\uFF1F":"\u786E\u5B9A\u8981\u5199\u5165\u4E16\u754C\u4E66\u5417\uFF1F\uFF08\u4E0D\u4F1A\u5199\u5165\u8054\u7CFB\u4EBA\uFF09")){
				t.value=!0;try{
					const S=getCharWorldbookNames("current"),Z=S?.primary;if(!Z)return void await Ie.error("\u672A\u627E\u5230\u5F53\u524D\u89D2\u8272\u7ED1\u5B9A\u7684\u4E3B\u4E16\u754C\u4E66");const te=O.map((M,B)=>{
						const T=String(M?.name||w?.[B]?.name||"").trim()||`\u89D2\u8272${B+1}`,N={
							plot_characters_output:{
								plot_characters:[M] 
							} 
						};return{
							characterName:T,name:E(T),enabled:!0,strategy:{
								type:"constant",keys:[T] 
							},position:{
								type:"before_character_definition",order:120 
							},content:`<plot_characters>
${Qe().stringify(N).trim()}
</plot_characters>` 
						} 
					}),X=await getWorldbook(Z),K=new Set(X.map(M=>String(M.name||"").trim())),oe=M=>(function(T){
						const N=String(T||"").trim();return N?[E(N),N]:[] 
					})(M).find(T=>K.has(T))||null,le=te.filter(M=>!oe(M.characterName)).map(({
						characterName:M,...B 
					})=>B),ce=new Map;if(te.forEach(M=>{
						const B=oe(M.characterName);B&&ce.set(B,M) 
					}),le.length&&await createWorldbookEntries(Z,le),ce.size>0&&await updateWorldbookWith(Z,M=>M.map(B=>{
						const T=ce.get(String(B.name||"").trim());return T?{
							...B,name:T.name,enabled:!0,content:T.content,strategy:{
								...B.strategy,...T.strategy 
							},position:{
								...B.position,...T.position 
							} 
						}:B 
					})),!n.value)return void await Ie.success("\u5DF2\u5199\u5165\u4E16\u754C\u4E66");const H=await(globalThis.__phoneLoadData?globalThis.__phoneLoadData():{});
					const se=Array.isArray(H?.backgrounds)?H.backgrounds:[],R=Array.isArray(H?.characters)?[...H.characters]:[];for(let M=0;M<O.length;M++){
						const B=O[M]||{},T=w[M]||{},N=String(T.name||B.name||"").trim(),P=String(T.nickname||B.nickname||"").trim();if(!N&&!P)continue;const U=R.findIndex(d=>{
							const b=String(d?.name||"").trim(),m=String(d?.nickname||"").trim();return!(!N||b!==N&&m!==N)||!(!P||b!==P&&m!==P) 
						}),h={
							id:String(T.id||"").trim(),name:N,nickname:P,email:String(T.email||"").trim(),onlineStyle:String(T.onlineStyle||"").trim(),imageGen:T.imageGen&&typeof T.imageGen=="object"?{
								...T.imageGen 
							}:void 0 
						};if(U>=0){
							const d={
								...R[U]||{} 
							};!d.email&&h.email&&(d.email=h.email),!d.onlineStyle&&h.onlineStyle&&(d.onlineStyle=h.onlineStyle),h.imageGen&&(d.imageGen={
								...d.imageGen||{},...h.imageGen 
							}),R[U]=d 
						}else{
							const d=h.id||`char_${Math.random().toString(16).slice(2,10)}`,b=N||P||d,m=(0,Ue.ev)(b);R.push({
								id:d,name:b,nickname:P||"",avatar:m,chatBg:C(se,b,0),dynamicBg:C(se,b,1),email:h.email||"",onlineStyle:h.onlineStyle||"",imageGen:h.imageGen,isFriend:!1 
							}) 
						} 
					}
					const y={
						...H,characters:R 
					};await(globalThis.__phoneSaveData?globalThis.__phoneSaveData(y,"plot_chars"):insertOrAssignVariables({phone_data:y},{type:"character"})),await Ie.success("\u5DF2\u5199\u5165\u4E16\u754C\u4E66\u5E76\u540C\u6B65\u5230\u624B\u673A\u8054\u7CFB\u4EBA") 
				}catch(S){
					console.error("[CharacterGenerator] \u4FDD\u5B58\u5931\u8D25:",S),await Ie.error(`\u4FDD\u5B58\u5931\u8D25\uFF1A${S instanceof Error?S.message:String(S||"\u672A\u77E5\u9519\u8BEF")}`) 
				}finally{
					t.value=!1 
				} 
			} 
		}
		return(O,w)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",Uo,[(0,e.createElementVNode)("div",Wo,[w[55]||(w[55]=(0,e.createElementVNode)("div",{
			class:"section-title" 
		},"\u5DF2\u77E5\u4FE1\u606F\uFF08\u672A\u586B\u4E3A\u201C\u5F85\u5B9A\u201D\uFF09",-1)),(0,e.createElementVNode)("div",Po,[(0,e.createElementVNode)("div",qo,[w[28]||(w[28]=(0,e.createElementVNode)("label",{
			class:"label" 
		},"\u6574\u4F53\u8981\u6C42\uFF08\u53EF\u9009\uFF09",-1)),(0,e.withDirectives)((0,e.createElementVNode)("textarea",{
			"onUpdate:modelValue":w[0]||(w[0]=S=>i.overallRequirement=S),class:"textarea",rows:"2",placeholder:"\u5BF9\u8BE5\u4EBA\u7269\u6574\u4F53\u98CE\u683C/\u5B9A\u4F4D\u7684\u8981\u6C42\uFF08\u5982\uFF1A\u66F4\u9634\u90C1\u3001\u66F4\u5F3A\u53CD\u5DEE\u3001\u66F4\u5F3A\u620F\u5267\u51B2\u7A81\u7B49\uFF09" 
		},null,512),[[e.vModelText,i.overallRequirement]])]),(0,e.createElementVNode)("div",_o,[w[29]||(w[29]=(0,e.createElementVNode)("label",{
			class:"label" 
		},"\u771F\u5B9E\u59D3\u540D",-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{
			"onUpdate:modelValue":w[1]||(w[1]=S=>i.name=S),class:"input",type:"text",placeholder:"\u53EF\u9009\uFF08\u672A\u586B\u5219\u7531 AI \u751F\u6210\uFF09" 
		},null,512),[[e.vModelText,i.name]])]),(0,e.createElementVNode)("div",$o,[w[30]||(w[30]=(0,e.createElementVNode)("label",{
			class:"label" 
		},"\u7F51\u540D/\u6635\u79F0",-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{
			"onUpdate:modelValue":w[2]||(w[2]=S=>i.nickname=S),class:"input",type:"text",placeholder:"\u53EF\u9009" 
		},null,512),[[e.vModelText,i.nickname]])]),(0,e.createElementVNode)("div",Lo,[w[31]||(w[31]=(0,e.createElementVNode)("label",{
			class:"label" 
		},"\u8EAB\u4EFD",-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{
			"onUpdate:modelValue":w[3]||(w[3]=S=>i.identity=S),class:"input",type:"text",placeholder:"\u4E00\u53E5\u8BDD\u6982\u62EC\u8EAB\u4EFD/\u5B9A\u4F4D" 
		},null,512),[[e.vModelText,i.identity]])]),(0,e.createElementVNode)("div",Ro,[w[32]||(w[32]=(0,e.createElementVNode)("label",{
			class:"label" 
		},"\u6574\u4F53\u5370\u8C61",-1)),(0,e.withDirectives)((0,e.createElementVNode)("textarea",{
			"onUpdate:modelValue":w[4]||(w[4]=S=>i.impression=S),class:"textarea",rows:"2",placeholder:"\u5916\u8C8C\u6574\u4F53\u5370\u8C61\uFF081-2\u53E5\uFF09" 
		},null,512),[[e.vModelText,i.impression]])]),(0,e.createElementVNode)("div",Oo,[w[33]||(w[33]=(0,e.createElementVNode)("label",{
			class:"label" 
		},"\u53D1\u8272",-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{
			"onUpdate:modelValue":w[5]||(w[5]=S=>i.hairColor=S),class:"input",type:"text",placeholder:"\u5982\uFF1A\u9ED1/\u6817/\u94F6\u7070" 
		},null,512),[[e.vModelText,i.hairColor]])]),(0,e.createElementVNode)("div",Xo,[w[34]||(w[34]=(0,e.createElementVNode)("label",{
			class:"label" 
		},"\u53D1\u578B",-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{
			"onUpdate:modelValue":w[6]||(w[6]=S=>i.hairStyle=S),class:"input",type:"text",placeholder:"\u5982\uFF1A\u957F\u76F4/\u77ED\u788E/\u72FC\u5C3E" 
		},null,512),[[e.vModelText,i.hairStyle]])]),(0,e.createElementVNode)("div",Qo,[w[35]||(w[35]=(0,e.createElementVNode)("label",{
			class:"label" 
		},"\u5218\u6D77",-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{
			"onUpdate:modelValue":w[7]||(w[7]=S=>i.bangs=S),class:"input",type:"text",placeholder:"\u5982\uFF1A\u65E0/\u9F50\u5218\u6D77/\u516B\u5B57" 
		},null,512),[[e.vModelText,i.bangs]])]),(0,e.createElementVNode)("div",Zo,[w[36]||(w[36]=(0,e.createElementVNode)("label",{
			class:"label" 
		},"\u77B3\u8272",-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{
			"onUpdate:modelValue":w[8]||(w[8]=S=>i.eyeColor=S),class:"input",type:"text",placeholder:"\u5982\uFF1A\u6DF1\u68D5/\u7425\u73C0/\u7070\u84DD" 
		},null,512),[[e.vModelText,i.eyeColor]])]),(0,e.createElementVNode)("div",Ho,[w[37]||(w[37]=(0,e.createElementVNode)("label",{
			class:"label" 
		},"\u80A4\u8272",-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{
			"onUpdate:modelValue":w[9]||(w[9]=S=>i.skinTone=S),class:"input",type:"text",placeholder:"\u5982\uFF1A\u51B7\u767D/\u5C0F\u9EA6\u8272" 
		},null,512),[[e.vModelText,i.skinTone]])]),(0,e.createElementVNode)("div",Jo,[w[38]||(w[38]=(0,e.createElementVNode)("label",{
			class:"label" 
		},"\u8EAB\u9AD8/\u6BD4\u4F8B",-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{
			"onUpdate:modelValue":w[10]||(w[10]=S=>i.height=S),class:"input",type:"text",placeholder:"\u5982\uFF1A165cm/\u504F\u9AD8\u6311" 
		},null,512),[[e.vModelText,i.height]])]),(0,e.createElementVNode)("div",Ko,[w[39]||(w[39]=(0,e.createElementVNode)("label",{
			class:"label" 
		},"\u4F53\u578B",-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{
			"onUpdate:modelValue":w[11]||(w[11]=S=>i.build=S),class:"input",type:"text",placeholder:"\u5982\uFF1A\u7EA4\u7EC6/\u5300\u79F0/\u5065\u7F8E" 
		},null,512),[[e.vModelText,i.build]])]),(0,e.createElementVNode)("div",ei,[w[40]||(w[40]=(0,e.createElementVNode)("label",{
			class:"label" 
		},"\u663E\u8457\u7279\u5F81\uFF08\u6BCF\u884C\u4E00\u6761\uFF09",-1)),(0,e.withDirectives)((0,e.createElementVNode)("textarea",{
			"onUpdate:modelValue":w[12]||(w[12]=S=>i.traits=S),class:"textarea",rows:"3",placeholder:`\u5982\uFF1A\u53F3\u773C\u4E0B\u6CEA\u75E3
\u5982\uFF1A\u8BF4\u8BDD\u65F6\u4E60\u60EF\u6027\u504F\u5934` 
		},null,512),[[e.vModelText,i.traits]])]),(0,e.createElementVNode)("div",ni,[w[41]||(w[41]=(0,e.createElementVNode)("label",{
			class:"label" 
		},"MBTI",-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{
			"onUpdate:modelValue":w[13]||(w[13]=S=>i.mbti=S),class:"input",type:"text",placeholder:"\u5982\uFF1AINTJ / ENFP / unknown" 
		},null,512),[[e.vModelText,i.mbti]])]),(0,e.createElementVNode)("div",ti,[w[42]||(w[42]=(0,e.createElementVNode)("label",{
			class:"label" 
		},"\u6027\u683C\u5173\u952E\u8BCD\uFF08\u7528\u9017\u53F7\u5206\u9694\uFF09",-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{
			"onUpdate:modelValue":w[14]||(w[14]=S=>i.keywords=S),class:"input",type:"text",placeholder:"\u5982\uFF1A\u51B7\u9759,\u654F\u611F,\u5634\u786C" 
		},null,512),[[e.vModelText,i.keywords]])]),(0,e.createElementVNode)("div",ai,[w[43]||(w[43]=(0,e.createElementVNode)("label",{
			class:"label" 
		},"\u6838\u5FC3\u5F31\u70B9",-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{
			"onUpdate:modelValue":w[15]||(w[15]=S=>i.flaw=S),class:"input",type:"text",placeholder:"\u4E00\u53E5\u8BDD\u63CF\u8FF0" 
		},null,512),[[e.vModelText,i.flaw]])]),(0,e.createElementVNode)("div",ri,[w[44]||(w[44]=(0,e.createElementVNode)("label",{
			class:"label" 
		},"\u5185\u5728\u77DB\u76FE\uFF08\u53EF\u9009\uFF09",-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{
			"onUpdate:modelValue":w[16]||(w[16]=S=>i.contradiction=S),class:"input",type:"text",placeholder:"\u4E00\u53E5\u8BDD\u63CF\u8FF0" 
		},null,512),[[e.vModelText,i.contradiction]])]),(0,e.createElementVNode)("div",oi,[w[45]||(w[45]=(0,e.createElementVNode)("label",{
			class:"label" 
		},"\u5173\u952E\u7ECF\u5386\uFF08\u6BCF\u884C\u4E00\u6761\uFF09",-1)),(0,e.withDirectives)((0,e.createElementVNode)("textarea",{
			"onUpdate:modelValue":w[17]||(w[17]=S=>i.experience=S),class:"textarea",rows:"3",placeholder:`\u7ECF\u53861\uFF08\u542B\u5F71\u54CD\uFF09
\u7ECF\u53862\uFF08\u53EF\u9009\uFF09` 
		},null,512),[[e.vModelText,i.experience]])]),(0,e.createElementVNode)("div",ii,[w[46]||(w[46]=(0,e.createElementVNode)("label",{
			class:"label" 
		},"\u4E0E {{user}} \u7684\u5173\u7CFB\u7C7B\u578B",-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{
			"onUpdate:modelValue":w[18]||(w[18]=S=>i.relType=S),class:"input",type:"text",placeholder:"\u5982\uFF1A\u540C\u4E8B/\u7F51\u53CB/\u540C\u5B66" 
		},null,512),[[e.vModelText,i.relType]])]),(0,e.createElementVNode)("div",si,[w[47]||(w[47]=(0,e.createElementVNode)("label",{
			class:"label" 
		},"\u4E0E {{user}} \u7684\u72B6\u6001",-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{
			"onUpdate:modelValue":w[19]||(w[19]=S=>i.relStatus=S),class:"input",type:"text",placeholder:"\u5982\uFF1A\u66A7\u6627/\u758F\u8FDC/\u4E92\u76F8\u8BD5\u63A2" 
		},null,512),[[e.vModelText,i.relStatus]])]),(0,e.createElementVNode)("div",li,[w[48]||(w[48]=(0,e.createElementVNode)("label",{
			class:"label" 
		},"\u4E0E {{user}} \u7684\u5907\u6CE8",-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{
			"onUpdate:modelValue":w[20]||(w[20]=S=>i.relNotes=S),class:"input",type:"text",placeholder:"\u4E92\u52A8\u65B9\u5F0F\u3001\u96F7\u70B9\u3001\u79F0\u547C\u4E60\u60EF\uFF081-2\u53E5\uFF09" 
		},null,512),[[e.vModelText,i.relNotes]])]),(0,e.createElementVNode)("div",ci,[w[49]||(w[49]=(0,e.createElementVNode)("label",{
			class:"label" 
		},"\u5176\u4ED6\u5173\u952E\u5173\u7CFB\uFF08\u53EF\u9009\uFF09",-1)),(0,e.withDirectives)((0,e.createElementVNode)("textarea",{
			"onUpdate:modelValue":w[21]||(w[21]=S=>i.otherRelations=S),class:"textarea",rows:"2",placeholder:"\u5982\uFF1A\u4E0E\u201C\u67D0\u67D0\u201D\u7684\u5173\u7CFB\u7C7B\u578B/\u72B6\u6001/\u6838\u5FC3" 
		},null,512),[[e.vModelText,i.otherRelations]])]),w[54]||(w[54]=(0,e.createElementVNode)("div",{
			class:"divider" 
		},null,-1)),(0,e.createElementVNode)("div",Ai,[w[50]||(w[50]=(0,e.createElementVNode)("label",{
			class:"label" 
		},"\u90AE\u7BB1\uFF08\u53EF\u9009\uFF09",-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{
			"onUpdate:modelValue":w[22]||(w[22]=S=>i.email=S),class:"input",type:"text",placeholder:"\u5C06\u5199\u5165 phone_data.characters" 
		},null,512),[[e.vModelText,i.email]])]),(0,e.createElementVNode)("div",di,[w[51]||(w[51]=(0,e.createElementVNode)("label",{
			class:"label" 
		},"\u7F51\u7EDC\u804A\u5929\u98CE\u683C\uFF08onlineStyle\uFF09",-1)),(0,e.withDirectives)((0,e.createElementVNode)("textarea",{
			"onUpdate:modelValue":w[23]||(w[23]=S=>i.onlineStyle=S),class:"textarea",rows:"2",placeholder:"\u63CF\u8FF0\u7528\u8BCD/\u8BED\u6C14/\u8868\u60C5\u5305\u503E\u5411\u7B49" 
		},null,512),[[e.vModelText,i.onlineStyle]])]),(0,e.createElementVNode)("div",pi,[w[52]||(w[52]=(0,e.createElementVNode)("label",{
			class:"label" 
		},"\u7ED8\u56FE traitsTags\uFF08\u53EF\u9009\uFF09",-1)),(0,e.withDirectives)((0,e.createElementVNode)("textarea",{
			"onUpdate:modelValue":w[24]||(w[24]=S=>i.traitsTags=S),class:"textarea",rows:"2",placeholder:"\u5982\uFF1Ablack hair, long hair, blue eyes" 
		},null,512),[[e.vModelText,i.traitsTags]])]),(0,e.createElementVNode)("div",Ci,[w[53]||(w[53]=(0,e.createElementVNode)("label",{
			class:"label" 
		},"\u7ED8\u56FE traitsNatural\uFF08\u53EF\u9009\uFF09",-1)),(0,e.withDirectives)((0,e.createElementVNode)("textarea",{
			"onUpdate:modelValue":w[25]||(w[25]=S=>i.traitsNatural=S),class:"textarea",rows:"2",placeholder:"\u5982\uFF1A\u9ED1\u8272\u957F\u53D1\u624E\u9A6C\u5C3E\uFF0C\u6709\u5218\u6D77\uFF0C\u84DD\u773C\u775B\uFF0C\u6210\u5E74\u7CBE\u7075\u5973\u5B66\u751F" 
		},null,512),[[e.vModelText,i.traitsNatural]])])]),(0,e.createElementVNode)("div",mi,[(0,e.createElementVNode)("button",{
			class:"btn ghost",type:"button",disabled:r.value,onClick:A 
		}," \u4E00\u952E\u586B\u201C\u5F85\u5B9A\u201D ",8,gi),(0,e.createElementVNode)("button",{
			class:"btn primary",type:"button",disabled:r.value,onClick:p 
		},[(0,e.createElementVNode)("i",{
			class:(0,e.normalizeClass)(["fas",r.value?"fa-spinner fa-spin":"fa-magic"]) 
		},null,2),(0,e.createElementVNode)("span",null,(0,e.toDisplayString)(r.value?"\u751F\u6210\u4E2D\u2026":"\u751F\u6210"),1)],8,ui)])]),o.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",fi,[w[58]||(w[58]=(0,e.createElementVNode)("div",{
			class:"section-title" 
		},"\u751F\u6210\u7ED3\u679C",-1)),(0,e.createElementVNode)("div",bi,[(0,e.createElementVNode)("label",vi,[(0,e.withDirectives)((0,e.createElementVNode)("input",{
			"onUpdate:modelValue":w[26]||(w[26]=S=>n.value=S),type:"checkbox" 
		},null,512),[[e.vModelCheckbox,n.value]]),w[56]||(w[56]=(0,e.createElementVNode)("span",{
			class:"toggle-slider" 
		},null,-1)),w[57]||(w[57]=(0,e.createElementVNode)("span",{
			class:"toggle-text" 
		},"\u6DFB\u52A0\u5230\u8054\u7CFB\u4EBA\uFF08\u5199\u5165\u624B\u673A\u89D2\u8272\u53D8\u91CF\uFF09",-1))]),(0,e.createElementVNode)("button",{
			class:"btn primary",type:"button",disabled:t.value,onClick:$ 
		},[(0,e.createElementVNode)("i",{
			class:(0,e.normalizeClass)(["fas",t.value?"fa-spinner fa-spin":"fa-save"]) 
		},null,2),(0,e.createElementVNode)("span",null,(0,e.toDisplayString)(t.value?"\u4FDD\u5B58\u4E2D\u2026":"\u4FDD\u5B58"),1)],8,xi)]),(0,e.createElementVNode)("pre",hi,[(0,e.createElementVNode)("code",null,(0,e.toDisplayString)(o.value),1)])])):(0,e.createCommentVNode)("v-if",!0),(0,e.createElementVNode)("div",Bi,[(0,e.createElementVNode)("button",{
			class:"btn ghost",type:"button",onClick:w[27]||(w[27]=S=>O.$emit("back")) 
		},"\u8FD4\u56DE")])])) 
	} 
});
Fe(1547);
var Ye=Fe(9946);
const ki=(0,Ye.A)(yi,[["__scopeId","data-v-1647d7ad"]]),Ei={
	class:"detail-page assist-page" 
},wi={
	class:"nav-bar" 
},Fi={
	class:"nav-title" 
},Ni={
	class:"detail-content" 
},Vi={
	key:0,class:"menu" 
},Di=(0,e.defineComponent)({
	__name:"index",setup(a){
		const r=(0,e.ref)("menu"),t=(0,e.computed)(()=>r.value==="characterGen"?"\u4EBA\u7269\u751F\u6210":"\u8F85\u52A9\u529F\u80FD"),n=()=>{
			r.value==="menu"?pe.activeApp="home":r.value="menu" 
		};return(o,s)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",Ei,[(0,e.createElementVNode)("div",wi,[(0,e.createElementVNode)("div",{
			class:"nav-left" 
		},[(0,e.createElementVNode)("button",{
			class:"nav-back",type:"button",onClick:n 
		},[...s[3]||(s[3]=[(0,e.createElementVNode)("i",{
			class:"fas fa-chevron-left" 
		},null,-1)])])]),(0,e.createElementVNode)("span",Fi,(0,e.toDisplayString)(t.value),1),s[4]||(s[4]=(0,e.createElementVNode)("div",{
			class:"nav-right" 
		},null,-1))]),(0,e.createElementVNode)("div",Ni,[r.value==="menu"?((0,e.openBlock)(),(0,e.createElementBlock)("div",Vi,[(0,e.createElementVNode)("div",{
			class:"menu-card",role:"button",tabindex:"0",onClick:s[0]||(s[0]=i=>r.value="characterGen"),onKeydown:s[1]||(s[1]=(0,e.withKeys)((0,e.withModifiers)(i=>r.value="characterGen",["prevent"]),["enter"])) 
		},[...s[5]||(s[5]=[(0,e.createStaticVNode)('<div class="menu-icon" data-v-58f257aa><i class="fas fa-user-plus" data-v-58f257aa></i></div><div class="menu-info" data-v-58f257aa><div class="menu-title" data-v-58f257aa>\u4EBA\u7269\u751F\u6210</div><div class="menu-desc" data-v-58f257aa>\u751F\u6210\u4E30\u6EE1\u7ACB\u4F53\u7684\u5267\u60C5\u4EBA\u7269\u8BBE\u5B9A\uFF0C\u5E76\u53EF\u5199\u5165\u4E16\u754C\u4E66\u4E0E\u624B\u673A\u89D2\u8272</div></div><i class="fas fa-chevron-right menu-arrow" data-v-58f257aa></i>',3)])],32)])):((0,e.openBlock)(),(0,e.createBlock)(ki,{
			key:1,onBack:s[2]||(s[2]=i=>r.value="menu") 
		}))])])) 
	} 
});
Fe(7394);
const Si=(0,Ye.A)(Di,[["__scopeId","data-v-58f257aa"]]),zi={
	class:"browser-container" 
},Mi={
	class:"browser-header" 
},Ii={
	class:"browser-tabs" 
},Ti={
	class:"browser-tab active" 
},ji={
	class:"tab-title" 
},Yi={
	class:"url-bar" 
},Gi={
	class:"url-text" 
},Ui={
	key:0,class:"home-search-container" 
},Wi={
	class:"abstract-logo" 
},Pi={
	class:"search-input-container" 
},qi=["disabled"],_i={
	key:0,class:"fas fa-spinner fa-spin" 
},$i={
	key:1,class:"fas fa-search" 
},Li={
	class:"loading-container" 
},Ri={
	class:"loading-text" 
},Oi={
	class:"error-container" 
},Xi={
	class:"error-text" 
},Qi={
	class:"browser-content" 
},Zi={
	class:"search-header" 
},Hi={
	class:"search-query-display" 
},Ji={
	class:"results-count" 
},Ki=["onClick"],es={
	class:"result-url" 
},ns={
	class:"result-title" 
},ts={
	class:"result-preview" 
},as={
	class:"browser-content" 
},rs={
	class:"detail-content" 
},os={
	class:"detail-title" 
},is={
	class:"detail-url" 
},ss=["innerHTML"],ls={
	class:"share-modal" 
},cs={
	class:"share-modal-header" 
},As={
	class:"share-modal-body" 
},ds=["onClick"],ps=["src"],Cs={
	class:"share-contact-name" 
},ms={
	key:0,class:"share-empty" 
},gs={
	class:"browser-footer" 
},us=(0,e.defineComponent)({
	__name:"index",emits:["back"],setup(a){
		const r=(0,e.ref)("home"),t=(0,e.ref)(""),n=(0,e.ref)(null),o=(0,e.ref)(""),s=(0,e.ref)(!1),i=(0,e.computed)(()=>yn.isLoading),l=(0,e.computed)(()=>yn.data),c=(0,e.computed)(()=>n.value!==null&&l.value?.results?l.value.results[n.value]:null),A=(0,e.computed)(()=>r.value==="home"?"\u641C\u7D22":r.value==="loading"?"\u641C\u7D22\u4E2D...":r.value==="error"?"\u9519\u8BEF":r.value==="results"?`${l.value?.query||t.value} - \u641C\u7D22\u7ED3\u679C`:c.value?.title||"\u8BE6\u60C5"),p=(0,e.computed)(()=>r.value==="home"?"search://homepage":r.value==="loading"?`search://loading?q=${t.value}`:r.value==="error"?"search://error":r.value==="results"?`search://results?q=${l.value?.query||t.value}`:c.value?.url||""),C=()=>{
			r.value="home",n.value=null,o.value="" 
		},E=()=>{
			(0,kn.lP)(),r.value="home",pe.activeApp="home" 
		},$=async()=>{
			if(t.value.trim()&&!i.value){
				r.value="loading",o.value="";try{
					await(async function(S){
						if(console.info("[Store] searchBrowserFromAi \u88AB\u8C03\u7528\uFF0C\u641C\u7D22\u8BCD:",S),yn.isLoading)console.info("[Store] \u6D4F\u89C8\u5668\u6B63\u5728\u52A0\u8F7D\u4E2D\uFF0C\u8DF3\u8FC7");else{
							yn.isLoading=!0,yn.error=null;try{
								const{
									fetchBrowserDataFromAi:Z,loadApiConfigForView:te 
								}=await Promise.resolve().then(Fe.bind(Fe,112)),X=te("browser");if(!X.url||!X.key||!X.model)return yn.error="\u8BF7\u5148\u5728\u8BBE\u7F6E\u4E2D\u914D\u7F6E API",void(yn.isLoading=!1);console.info("[Store] \u5F00\u59CB\u8C03\u7528AI\u83B7\u53D6\u6D4F\u89C8\u5668\u641C\u7D22\u7ED3\u679C...");const K=await Z(S);if(K.success&&K.data){
									const oe=K.data;yn.data=oe,yn.loaded=!0,console.info("[Store] \u6D4F\u89C8\u5668\u6570\u636E\u52A0\u8F7D\u6210\u529F:",oe),await fn("browser",oe) 
								}else yn.error=K.error||"\u83B7\u53D6\u6D4F\u89C8\u5668\u6570\u636E\u5931\u8D25",console.error("[Store] \u6D4F\u89C8\u5668\u6570\u636E\u52A0\u8F7D\u5931\u8D25:",K.error) 
							}catch(Z){
								yn.error=Z instanceof Error?Z.message:"\u52A0\u8F7D\u6D4F\u89C8\u5668\u6570\u636E\u65F6\u53D1\u751F\u672A\u77E5\u9519\u8BEF",console.error("[Store] \u6D4F\u89C8\u5668\u6570\u636E\u52A0\u8F7D\u5F02\u5E38:",Z) 
							}finally{
								yn.isLoading=!1 
							} 
						} 
					})(t.value.trim()),yn.error?(o.value=yn.error,r.value="error"):yn.data?r.value="results":(o.value="\u672A\u83B7\u53D6\u5230\u641C\u7D22\u7ED3\u679C",r.value="error") 
				}catch(S){
					o.value=S instanceof Error?S.message:"\u641C\u7D22\u65F6\u53D1\u751F\u9519\u8BEF",r.value="error" 
				} 
			} 
		},O=()=>{
			r.value="results",n.value=null 
		},w=(0,e.computed)(()=>((0,Ue.ar)().characters||[]).map(S=>({
			id:S.id||`char_${S.name}`,name:S.name,avatar:S.avatar 
		})));return(S,Z)=>{
			return(0,e.openBlock)(),(0,e.createElementBlock)("div",zi,[(0,e.createCommentVNode)(" Header "),(0,e.createElementVNode)("div",Mi,[(0,e.createElementVNode)("div",Ii,[(0,e.createElementVNode)("div",Ti,[Z[5]||(Z[5]=(0,e.createElementVNode)("span",{
				class:"tab-dot" 
			},null,-1)),(0,e.createElementVNode)("span",ji,(0,e.toDisplayString)(A.value),1)]),(0,e.createElementVNode)("div",{
				class:"browser-tab",onClick:C 
			},[...Z[6]||(Z[6]=[(0,e.createElementVNode)("span",{
				class:"tab-dot" 
			},null,-1),(0,e.createElementVNode)("span",null,"\u65B0\u6807\u7B7E\u9875",-1)])])]),(0,e.createElementVNode)("div",Yi,[Z[7]||(Z[7]=(0,e.createElementVNode)("i",{
				class:"fas fa-globe url-bar-icon" 
			},null,-1)),(0,e.createElementVNode)("span",Gi,(0,e.toDisplayString)(p.value),1)])]),(0,e.createCommentVNode)(" Search Homepage "),r.value==="home"?((0,e.openBlock)(),(0,e.createElementBlock)("div",Ui,[(0,e.createElementVNode)("div",Wi,[((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)("ABSTRACT",(X,K)=>(0,e.createElementVNode)("span",{
				key:K,class:"abstract-letter",style:(0,e.normalizeStyle)({
					animationDelay:.12*K+"s" 
				}) 
			},(0,e.toDisplayString)(X),5)),64))]),(0,e.createElementVNode)("form",{
				class:"search-form",onSubmit:(0,e.withModifiers)($,["prevent"]) 
			},[(0,e.createElementVNode)("div",Pi,[(0,e.withDirectives)((0,e.createElementVNode)("input",{
				"onUpdate:modelValue":Z[0]||(Z[0]=X=>t.value=X),type:"text",class:"search-input",placeholder:"\u8F93\u5165\u641C\u7D22\u5185\u5BB9..." 
			},null,512),[[e.vModelText,t.value]]),(0,e.createElementVNode)("button",{
				type:"submit",class:"search-btn",disabled:i.value 
			},[i.value?((0,e.openBlock)(),(0,e.createElementBlock)("i",_i)):((0,e.openBlock)(),(0,e.createElementBlock)("i",$i))],8,qi)])],32)])):r.value==="loading"?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{
				key:1 
			},[(0,e.createCommentVNode)(" Loading State "),(0,e.createElementVNode)("div",Li,[Z[9]||(Z[9]=(0,e.createElementVNode)("div",{
				class:"loading-spinner" 
			},[(0,e.createElementVNode)("i",{
				class:"fas fa-spinner fa-spin" 
			})],-1)),(0,e.createElementVNode)("div",Ri,'\u6B63\u5728\u641C\u7D22 "'+(0,e.toDisplayString)(t.value)+'"...',1),Z[10]||(Z[10]=(0,e.createElementVNode)("div",{
				class:"loading-hint" 
			},"AI \u6B63\u5728\u751F\u6210\u641C\u7D22\u7ED3\u679C",-1)),(0,e.createElementVNode)("button",{
				class:"abort-btn",onClick:E 
			},[...Z[8]||(Z[8]=[(0,e.createElementVNode)("i",{
				class:"fas fa-stop" 
			},null,-1),(0,e.createElementVNode)("span",null,"\u7EC8\u6B62\u751F\u6210",-1)])])])],2112)):r.value==="error"?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{
				key:2 
			},[(0,e.createCommentVNode)(" Error State "),(0,e.createElementVNode)("div",Oi,[Z[12]||(Z[12]=(0,e.createElementVNode)("div",{
				class:"error-icon" 
			},[(0,e.createElementVNode)("i",{
				class:"fas fa-exclamation-triangle" 
			})],-1)),(0,e.createElementVNode)("div",Xi,(0,e.toDisplayString)(o.value),1),(0,e.createElementVNode)("button",{
				class:"retry-btn",onClick:C 
			},[...Z[11]||(Z[11]=[(0,e.createElementVNode)("i",{
				class:"fas fa-redo" 
			},null,-1),(0,e.createTextVNode)(" \u8FD4\u56DE\u9996\u9875 ",-1)])])])],2112)):r.value==="results"?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{
				key:3 
			},[(0,e.createCommentVNode)(" Search Results List "),(0,e.createElementVNode)("div",Qi,[(0,e.createElementVNode)("div",Zi,[(0,e.createElementVNode)("div",Hi,[Z[13]||(Z[13]=(0,e.createElementVNode)("i",{
				class:"fas fa-search" 
			},null,-1)),(0,e.createElementVNode)("span",null,(0,e.toDisplayString)(l.value?.query),1)]),(0,e.createElementVNode)("div",Ji,"\u627E\u5230 "+(0,e.toDisplayString)(l.value?.results?.length||0)+" \u4E2A\u7ED3\u679C",1)]),((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(l.value?.results,(X,K)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{
				key:K,class:"result-card",style:(0,e.normalizeStyle)({
					animationDelay:.1*K+"s" 
				}),onClick:oe=>(le=>{
					n.value=le,r.value="detail" 
				})(K) 
			},[(0,e.createElementVNode)("div",es,(0,e.toDisplayString)(X.url),1),(0,e.createElementVNode)("div",ns,(0,e.toDisplayString)(X.title),1),(0,e.createElementVNode)("div",ts,(0,e.toDisplayString)(X.preview),1)],12,Ki))),128))])],2112)):r.value==="detail"?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{
				key:4 
			},[(0,e.createCommentVNode)(" Detail Page "),(0,e.createElementVNode)("div",as,[(0,e.createElementVNode)("div",{
				class:"detail-header",onClick:O 
			},[...Z[14]||(Z[14]=[(0,e.createElementVNode)("i",{
				class:"fas fa-arrow-left" 
			},null,-1),(0,e.createElementVNode)("span",null,"\u8FD4\u56DE\u641C\u7D22\u7ED3\u679C",-1)])]),(0,e.createElementVNode)("div",rs,[(0,e.createElementVNode)("div",os,(0,e.toDisplayString)(c.value?.title),1),(0,e.createElementVNode)("div",is,(0,e.toDisplayString)(c.value?.url),1),(0,e.createElementVNode)("div",{
				class:"detail-body",innerHTML:(te=c.value?.content||"",te.replace(/^## (.+)$/gm,"<h2>$1</h2>").replace(/^### (.+)$/gm,"<h3>$1</h3>").replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>").replace(/^- (.+)$/gm,"<li>$1</li>").replace(/(<li>.*<\/li>)/s,"<ul>$1</ul>").replace(/\n/g,"<br>")) 
			},null,8,ss)]),(0,e.createCommentVNode)(" \u5206\u4EAB\u6309\u94AE "),(0,e.createElementVNode)("div",{
				class:"share-float-btn",onClick:Z[1]||(Z[1]=X=>s.value=!0) 
			},[...Z[15]||(Z[15]=[(0,e.createElementVNode)("i",{
				class:"fas fa-share-alt" 
			},null,-1)])])])],2112)):(0,e.createCommentVNode)("v-if",!0),(0,e.createCommentVNode)(" \u5206\u4EAB\u8054\u7CFB\u4EBA\u9009\u62E9\u5F39\u7A97 "),s.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",{
				key:5,class:"share-modal-overlay",onClick:Z[3]||(Z[3]=(0,e.withModifiers)(X=>s.value=!1,["self"])) 
			},[(0,e.createElementVNode)("div",ls,[(0,e.createElementVNode)("div",cs,[Z[16]||(Z[16]=(0,e.createElementVNode)("span",null,"\u5206\u4EAB\u7ED9",-1)),(0,e.createElementVNode)("i",{
				class:"fas fa-times",onClick:Z[2]||(Z[2]=X=>s.value=!1) 
			})]),(0,e.createElementVNode)("div",As,[((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(w.value,X=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{
				key:X.id,class:"share-contact-item",onClick:K=>(oe=>{
					if(!c.value)return;const le=new Date,ce=`${String(le.getHours()).padStart(2,"0")}:${String(le.getMinutes()).padStart(2,"0")}`,H={
						id:Date.now().toString(),type:"browser-share",title:c.value.title,source:new URL(c.value.url).hostname||"ABSTRACT",description:c.value.preview,url:c.value.url,time:ce,isMe:!0,isNewMessage:!0 
					},se=pe.chat.chatList.find(R=>R.name===oe.name&&R.type==="single");if(se)pe.chat.activeConversationId=se.id;else{
						const R={
							id:oe.id,type:"single",name:oe.name,avatar:oe.avatar,preview:"[\u94FE\u63A5]",time:ce,unread:0 
						};pe.chat.chatList.unshift(R),pe.chat.activeConversationId=oe.id 
					}
					pe.pendingShareMessage=H,s.value=!1,pe.activeApp="chat",console.info("[Browser] \u5206\u4EAB\u94FE\u63A5\u5230:",oe.name,H) 
				})(X) 
			},[(0,e.createElementVNode)("img",{
				src:X.avatar,class:"share-contact-avatar" 
			},null,8,ps),(0,e.createElementVNode)("span",Cs,(0,e.toDisplayString)(X.name),1)],8,ds))),128)),w.value.length===0?((0,e.openBlock)(),(0,e.createElementBlock)("div",ms," \u6682\u65E0\u8054\u7CFB\u4EBA ")):(0,e.createCommentVNode)("v-if",!0)])])])):(0,e.createCommentVNode)("v-if",!0),(0,e.createCommentVNode)(" Footer "),(0,e.createElementVNode)("div",gs,[(0,e.createElementVNode)("div",{
				class:"footer-button",onClick:C 
			},[...Z[17]||(Z[17]=[(0,e.createElementVNode)("i",{
				class:"fas fa-home" 
			},null,-1),(0,e.createElementVNode)("span",{
				class:"footer-text" 
			},"\u9996\u9875",-1)])]),r.value==="detail"?((0,e.openBlock)(),(0,e.createElementBlock)("div",{
				key:0,class:"footer-button",onClick:O 
			},[...Z[18]||(Z[18]=[(0,e.createElementVNode)("i",{
				class:"fas fa-list" 
			},null,-1),(0,e.createElementVNode)("span",{
				class:"footer-text" 
			},"\u7ED3\u679C",-1)])])):(0,e.createCommentVNode)("v-if",!0),Z[20]||(Z[20]=(0,e.createElementVNode)("div",{
				class:"footer-button" 
			},[(0,e.createElementVNode)("i",{
				class:"fas fa-bookmark" 
			}),(0,e.createElementVNode)("span",{
				class:"footer-text" 
			},"\u6536\u85CF")],-1)),(0,e.createElementVNode)("div",{
				class:"footer-button",onClick:Z[4]||(Z[4]=X=>S.$emit("back")) 
			},[...Z[19]||(Z[19]=[(0,e.createElementVNode)("i",{
				class:"fas fa-times" 
			},null,-1),(0,e.createElementVNode)("span",{
				class:"footer-text" 
			},"\u5173\u95ED",-1)])])])]);var te 
		} 
	} 
});
Fe(3062);
const fs=(0,Ye.A)(us,[["__scopeId","data-v-70f61ac6"]]);
function Ha(){
	return(function(){
		try{
			let a=window;for(;a.parent&&a.parent!==a;)a=a.parent;return a.document??null 
		}catch{
			return null 
		} 
	})()??an()??document 
}
const na="phone-image-preview-overlay";
function bs(){
	try{
		const a=[Ha(),an(),document],r=new Set;
		a.forEach(n=>{
			n&&!r.has(n)&&(r.add(n),(function(o){
				o&&o.getElementById(na)?.remove() 
			})(n)) 
		}),(function(){
			const n=typeof getScriptId=="function"?String(getScriptId()??""):"",o=Za(n),s=n&&o?o.querySelector(`div[script_id="${n}"]`):null,i=s?.querySelector(".phone-container")??o?.querySelector(".phone-container")??document.querySelector(".phone-container");if(!i)return null;const l=i.getBoundingClientRect();return l.width<=0||l.height<=0?null:i 
		})()?.querySelector(`#${CSS.escape(na)}`)?.remove() 
	}catch{} 
}
function Ft(a){
	if(!a)return;
	const r=Ha();
	bs();
	const t=r.createElement("div");
	t.id=na,t.style.cssText=`
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.92);
    z-index: 2147483647;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: zoom-out;
    pointer-events: auto;
  `;
	const n=r.createElement("img");
	n.src=a,n.style.cssText=`
    max-width: 96vw;
    max-height: 96vh;
    object-fit: contain;
    cursor: default;
    border-radius: 4px;
  `,n.onclick=i=>i.stopPropagation();
	const o=r.createElement("button");
	o.type="button",o.textContent="\xD7",o.style.cssText=`
    position: absolute;
    top: 12px;
    right: 12px;
    width: 36px;
    height: 36px;
    border: none;
    background: rgba(255, 255, 255, 0.18);
    color: rgba(255, 255, 255, 0.95);
    font-size: 22px;
    border-radius: 999px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
  `;
	const s=()=>t.remove();
	t.onclick=s,o.onclick=i=>{
		i.stopPropagation(),s() 
	},t.appendChild(n),t.appendChild(o);
	/* 查看提示词：可选第二参，非空时渲染底部提示词条（点击展开全文+复制） */
	const __p=String(typeof arguments[1]=="string"?arguments[1]:"").trim();
	if(__p){
		const b=r.createElement("div");
		b.style.cssText=`
    position: absolute;
    left: 50%;
    bottom: 18px;
    transform: translateX(-50%);
    max-width: 86vw;
    width: fit-content;
    z-index: 2;
  `;
		const tg=r.createElement("button");
		tg.type="button",tg.textContent="\u2139 \u63D0\u793A\u8BCD",tg.style.cssText=`
    border: none;
    background: rgba(255, 255, 255, 0.18);
    color: rgba(255, 255, 255, 0.95);
    font-size: 13px;
    padding: 7px 14px;
    border-radius: 999px;
    cursor: pointer;
    backdrop-filter: blur(6px);
  `;
		const pn=r.createElement("div");
		pn.textContent=__p,pn.style.cssText=`
    display: none;
    max-height: 34vh;
    overflow: auto;
    background: rgba(20, 20, 26, 0.92);
    color: rgba(255, 255, 255, 0.92);
    font-size: 13px;
    line-height: 1.5;
    padding: 10px 12px;
    border-radius: 10px;
    margin-top: 8px;
    white-space: pre-wrap;
    word-break: break-all;
    user-select: text;
    pointer-events: auto;
  `;
		tg.onclick=i=>{
			i.stopPropagation();
			const open=pn.style.display==="none";
			pn.style.display=open?"block":"none",tg.textContent=open?"\u21D5 \u6536\u8D77":"\u2139 \u63D0\u793A\u8BCD" 
		};
		const cp=r.createElement("button");
		cp.type="button",cp.textContent="\u590D\u5236",cp.style.cssText=tg.style.cssText.replace("rgba(255, 255, 255, 0.18)","rgba(90, 140, 220, 0.45)"),cp.style.marginLeft="8px";
		cp.onclick=async i=>{
			i.stopPropagation();
			try{
				await navigator.clipboard.writeText(__p),cp.textContent="\u5DF2\u590D\u5236",setTimeout(()=>cp.textContent="\u590D\u5236",1200) 
			}catch(_){
				cp.textContent="\u590D\u5236\u5931\u8D25" 
			} 
		};
		const row=r.createElement("div");
		row.style.cssText="display:flex;align-items:center;justify-content:center;",row.appendChild(tg),row.appendChild(cp),b.appendChild(row),b.appendChild(pn),t.appendChild(b),b.onclick=i=>i.stopPropagation();
	}
	(r.body||r.documentElement).appendChild(t) 
}
var ln=Fe(2178);
const vs={
	class:"camera-error-text" 
},xs={
	class:"camera-top-bar" 
},hs={
	class:"camera-top-left" 
},Bs={
	key:0,class:"camera-gallery-empty" 
},ys={
	key:1,class:"camera-gallery-grid" 
},ks=["onClick"],Es=["onClick"],ws=["src"],Fs={
	class:"camera-gallery-caption" 
},Ns={
	class:"camera-input-header" 
},Vs=["disabled"],Ds={
	class:"camera-character-select-header" 
},Ss=["disabled"],zs={
	key:0,class:"camera-character-empty" 
},Ms={
	key:1,class:"camera-character-chips",role:"list" 
},Is=["onClick"],Ts=["src"],js={
	key:1,class:"camera-character-user-icon" 
},Ys={
	class:"camera-character-name" 
},Gs={
	key:2,class:"fas fa-check camera-character-check" 
},Us={
	class:"camera-viewfinder" 
},Ws=["src"],Ps=["disabled","title"],qs={
	key:1,class:"fas fa-spinner fa-spin" 
},_s={
	key:2,class:"camera-placeholder" 
},$s={
	class:"camera-caption-header" 
},Ls={
	class:"camera-caption-title" 
},Rs={
	key:0,class:"camera-caption-body" 
},Os={
	key:1,class:"camera-caption-preview" 
},Xs=["disabled","title"],Qs={
	key:1,class:"fas fa-spinner fa-spin" 
},Zs={
	class:"camera-zoom-controls",role:"tablist","aria-label":"\u53D8\u7126\uFF08\u88C5\u9970\uFF09" 
},Hs=["aria-pressed","onClick"],Js={
	key:0,class:"camera-modes",role:"tablist","aria-label":"\u6A21\u5F0F\uFF08\u88C5\u9970\uFF09" 
},Ks=["aria-pressed","onClick"],el={
	class:"camera-shutter-area" 
},nl=["aria-label","aria-pressed"],ta="phone_camera_gallery",tl=(0,e.defineComponent)({
	__name:"index",emits:["back"],setup(a){
		const r=(0,e.ref)(!1),t=(0,e.ref)(""),n=(0,e.ref)(null),o=(0,e.ref)(!1),s=(0,e.ref)(!1),i=(0,e.ref)(!1),l=(0,e.ref)(!1),c=(0,e.ref)(!1),A=(0,e.ref)(null),p=(0,e.ref)(""),pe=(0,e.ref)([]),C=(0,e.computed)(()=>String(A.value?.image??"").trim()),E=(0,e.computed)(()=>G(A.value?.prompt)),$=(0,e.ref)(B()),O=(0,e.ref)([]),w=(0,e.ref)(!1),S=(0,e.ref)(h()),Z=(0,e.computed)(()=>{
			const v=String(p.value||"").trim();return!!v&&S.value.some(x=>String(x?.url||"").trim()===v) 
		}),te=((0,e.computed)(()=>{
			const v=String(S.value?.[0]?.url||"").trim();return v?{
				backgroundImage:`url(${v})` 
			}:{} 
		}),[.5,1,2,5]),X=(0,e.ref)(1),K=["\u7535\u5F71\u6548\u679C","\u89C6\u9891","\u7167\u7247","\u4EBA\u50CF","\u5168\u666F"],oe=(0,e.ref)("\u7167\u7247");function le(){
			o.value||w.value||(r.value?(r.value=!1,c.value=!1):(r.value=!0,$.value=B())) 
		}
		function ce(){
			t.value="",r.value=!1,c.value=!1 
		}
		async function H(){
			if(o.value)return;const v=t.value.trim();if(v){
				r.value=!1,c.value=!1,n.value=null,o.value=!0,p.value="";try{
					const{
						callAiWithPreset:x,parseYamlFromResponse:f,parseJsonFromResponse:D 
					}=await Promise.resolve().then(Fe.bind(Fe,112)),Y=new Set($.value.map(ne=>ne.name)),j=O.value.map(ne=>String(ne||"").trim()).filter(Boolean).filter(ne=>Y.has(ne)),g=j.map(ne=>ne==="__user__"?(0,ln.J3)()||"\u7528\u6237":(0,Ue.FI)(ne)).filter(Boolean),F=j.filter(ne=>ne!=="__user__"),J=[`\u753B\u9762\u4E2D\u5305\u542B\u4EBA\u7269\uFF1A${g.length>0?g.join("\uFF0C"):"\uFF08\u672A\u6307\u5B9A\uFF09"}`,`\u6309\u8981\u6C42\u751F\u6210\uFF1A${v}`].join(`
`),re=await x(J,"camera",{
						currentPage:"\u76F8\u673A",targetCharacters:F 
					});if(!re.success)return void(n.value=re.error||"\u751F\u6210\u5931\u8D25");const Ce=await f(re.content),Ee=D(re.content),fe=Ce||Ee;if(!fe||typeof fe!="object")return void(n.value="\u65E0\u6CD5\u89E3\u6790 AI \u54CD\u5E94");(0,We.uH)(fe),A.value=fe,l.value=!1,S.value=h(),r.value=!1 
				}catch(x){
					n.value=x instanceof Error?x.message:"\u751F\u6210\u5931\u8D25" 
				}finally{
					o.value=!1 
				} 
			} 
		}
		function se(){
			o.value||w.value||(r.value=!1) 
		}
		function R(){
			(0,kn.lP)() 
		}
		function y(){
			n.value=null 
		}
		function M(){
			l.value=!l.value 
		}
		function B(){
			const v=[],x=(0,ln.J3)(),f=(0,ln.dM)();v.push({
				name:"__user__",displayName:x||"\u7528\u6237",avatar:f,isUser:!0 
			});const{
				characters:D 
			}=(0,Ue.ar)();return Array.isArray(D)&&D.forEach(Y=>{
				const j=String(Y?.name||"").trim();j&&v.push({
					name:j,displayName:j,avatar:String(Y?.avatar||"").trim() 
				}) 
			}),v 
		}
		function T(){
			O.value=[] 
		}
		function N(v,g){
			Ft(v,g) 
		}
		function P(){
			const v=String(p.value||"").trim();v&&N(v,A.value?.prompt||"") 
		}
		function U(v){
			if(!v||typeof v!="object")return null;const x=String(v.url??"").trim();return x?{
				url:x,content:String(v.content??"").trim(),prompt:String(v.prompt??"").trim() 
			}:null 
		}
		function h(){
			try{
				const v=getVariables({
					type:"chat" 
				})||{},x=Te().get(v,ta);return Array.isArray(x)?x.map(U).filter(Boolean):[] 
			}catch(v){
				return console.warn("[Camera] \u8BFB\u53D6\u56FE\u5E93\u5931\u8D25(\u5FFD\u7565):",v),[] 
			} 
		}
		function d(v){
			try{
				if(typeof insertOrAssignVariables=="function")return void insertOrAssignVariables({
					[ta]:v 
				},{
					type:"chat" 
				}) 
			}catch(x){
				console.warn("[Camera] insertOrAssignVariables \u4FDD\u5B58\u5931\u8D25\uFF0C\u5C1D\u8BD5 fallback:",x) 
			}
			try{
				const x=getVariables({
					type:"chat" 
				})||{},f=Te().cloneDeep(x);Te().set(f,ta,v),replaceVariables(f,{
					type:"chat" 
				}) 
			}catch(x){
				console.error("[Camera] \u4FDD\u5B58\u56FE\u5E93\u5931\u8D25:",x) 
			} 
		}
		function b(){
			o.value||(S.value=h(),w.value=!0,r.value=!1) 
		}
		function m(){
			w.value=!1 
		}
		async function u(){
			if(i.value)return;const v=String(p.value||"").trim();if(!v)return void(n.value="\u6CA1\u6709\u53EF\u4FDD\u5B58\u7684\u56FE\u7247");const x=h();if(x.some(D=>String(D?.url||"").trim()===v))return toastr.info("\u8BE5\u56FE\u7247\u5DF2\u5728\u56FE\u5E93\u4E2D"),void(S.value=x);const f=C.value;i.value=!0;try{
				const D=[{
					url:v,content:f,prompt:typeof A.value?.prompt=="string"?A.value.prompt.trim():"" 
				},...x];d(D),S.value=D,toastr.success("\u5DF2\u4FDD\u5B58\u5230\u56FE\u5E93") 
			}catch(D){
				console.error("[Camera] \u4FDD\u5B58\u5230\u56FE\u5E93\u5931\u8D25:",D),n.value=D instanceof Error?D.message:"\u4FDD\u5B58\u5931\u8D25" 
			}finally{
				i.value=!1 
			} 
		}
		function G(v){
			return v!=null&&(typeof v=="string"?v.trim().length>0:typeof v=="number"||typeof v=="boolean"||(Array.isArray(v)?v.length>0:typeof v=="object"&&Object.keys(v).length>0)) 
		}
		async function q(){
			if(o.value||w.value)return;const v=A.value?.prompt;if(G(v)){
				n.value=null,s.value=!0;try{
					const{
						IG:igF 
					}=await Promise.resolve().then(Fe.bind(Fe,685)),pre=igF.prepare("camera",v);if(!pre.ok)return void(n.value=pre.error);const{
						imageUrl:Ee 
					}=await igF.run(pre,{
						uploadCharacterName:"" 
					});{
						/* 统一版本栈：重拍压栈，左下角可翻回旧图（仅预览态，保存入图库取当前版本） */
						const vs=globalThis.__phoneImgGen.pushVers(p.value,Ee,pe.value);pe.value=vs.vers,p.value=Ee 
					} 
				}catch(x){
					console.error("[Camera] \u751F\u56FE\u5931\u8D25:",x),n.value=x instanceof Error?`\u751F\u56FE\u5931\u8D25: ${x.message}`:"\u751F\u56FE\u5931\u8D25: \u672A\u77E5\u9519\u8BEF" 
				}finally{
					s.value=!1 
				} 
			}else n.value="\u8BE5\u7ED3\u679C\u6CA1\u6709 prompt\uFF0C\u65E0\u6CD5\u751F\u56FE" 
		}
		function __cvFlip(d){
			const u=globalThis.__phoneImgGen.flip(pe.value,p.value,d);u&&(p.value=u) 
		}
		return(v,x)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			class:"camera-app",onClick:se 
		},[(0,e.createCommentVNode)(" Loading Overlay "),(0,e.createVNode)(e.Transition,{
			name:"fade" 
		},{
			default:(0,e.withCtx)(()=>[o.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",{
				key:0,class:"camera-loading-overlay",onClick:x[0]||(x[0]=(0,e.withModifiers)(()=>{},["stop"])) 
			},[(0,e.createElementVNode)("div",{
				class:"camera-loading-card" 
			},[x[10]||(x[10]=(0,e.createElementVNode)("i",{
				class:"fas fa-spinner fa-spin camera-loading-icon" 
			},null,-1)),x[11]||(x[11]=(0,e.createElementVNode)("div",{
				class:"camera-loading-title" 
			},"\u6B63\u5728\u751F\u6210...",-1)),(0,e.createElementVNode)("button",{
				class:"camera-abort-btn",type:"button",onClick:R 
			},[...x[9]||(x[9]=[(0,e.createElementVNode)("i",{
				class:"fas fa-stop" 
			},null,-1),(0,e.createElementVNode)("span",null,"\u7EC8\u6B62\u751F\u6210",-1)])])])])):(0,e.createCommentVNode)("v-if",!0)]),_:1 
		}),(0,e.createCommentVNode)(" Error Toast "),(0,e.createVNode)(e.Transition,{
			name:"slide-down" 
		},{
			default:(0,e.withCtx)(()=>[n.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",{
				key:0,class:"camera-error-toast",onClick:y 
			},[x[13]||(x[13]=(0,e.createElementVNode)("i",{
				class:"fas fa-exclamation-triangle" 
			},null,-1)),(0,e.createElementVNode)("span",vs,(0,e.toDisplayString)(n.value),1),(0,e.createElementVNode)("button",{
				class:"camera-error-close",type:"button",onClick:(0,e.withModifiers)(y,["stop"]) 
			},[...x[12]||(x[12]=[(0,e.createElementVNode)("i",{
				class:"fas fa-times" 
			},null,-1)])])])):(0,e.createCommentVNode)("v-if",!0)]),_:1 
		}),(0,e.createCommentVNode)(" Top Bar (decorative) "),(0,e.createElementVNode)("div",xs,[(0,e.createElementVNode)("div",hs,[(0,e.createElementVNode)("button",{
			class:"camera-icon-btn",type:"button","aria-label":"\u8FD4\u56DE",onClick:x[1]||(x[1]=(0,e.withModifiers)(f=>v.$emit("back"),["stop"])) 
		},[...x[14]||(x[14]=[(0,e.createElementVNode)("i",{
			class:"fas fa-chevron-left" 
		},null,-1)])]),(0,e.createElementVNode)("button",{
			class:"camera-icon-btn",type:"button","aria-label":"\u95EA\u5149\u706F\uFF08\u672A\u5B9E\u73B0\uFF09",onClick:x[2]||(x[2]=(0,e.withModifiers)(()=>{},["stop"])) 
		},[...x[15]||(x[15]=[(0,e.createElementVNode)("i",{
			class:"fas fa-bolt" 
		},null,-1)])])]),x[17]||(x[17]=(0,e.createElementVNode)("div",{
			class:"camera-pill","aria-label":"RAW\uFF08\u88C5\u9970\uFF09" 
		},"RAW",-1)),(0,e.createElementVNode)("button",{
			class:"camera-icon-btn",type:"button","aria-label":"\u66F4\u591A\uFF08\u672A\u5B9E\u73B0\uFF09",onClick:x[3]||(x[3]=(0,e.withModifiers)(()=>{},["stop"])) 
		},[...x[16]||(x[16]=[(0,e.createStaticVNode)('<svg class="camera-aperture-icon" viewBox="0 0 24 24" aria-hidden="true" data-v-e8ccb890><circle cx="12" cy="12" r="10" data-v-e8ccb890></circle><line x1="14.31" y1="8" x2="20.05" y2="17.94" data-v-e8ccb890></line><line x1="9.69" y1="8" x2="21.17" y2="8" data-v-e8ccb890></line><line x1="7.38" y1="12" x2="13.12" y2="2.06" data-v-e8ccb890></line><line x1="9.69" y1="16" x2="3.95" y2="6.06" data-v-e8ccb890></line><line x1="14.31" y1="16" x2="2.83" y2="16" data-v-e8ccb890></line><line x1="16.62" y1="12" x2="10.88" y2="21.94" data-v-e8ccb890></line></svg>',1)])])]),(0,e.createCommentVNode)(" Gallery View "),(0,e.createVNode)(e.Transition,{
			name:"fade" 
		},{
			default:(0,e.withCtx)(()=>[w.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",{
				key:0,class:"camera-gallery-view",onClick:x[4]||(x[4]=(0,e.withModifiers)(()=>{},["stop"])) 
			},[(0,e.createElementVNode)("div",{
				class:"camera-gallery-topbar" 
			},[(0,e.createElementVNode)("button",{
				class:"camera-icon-btn",type:"button","aria-label":"\u8FD4\u56DE\u76F8\u673A",onClick:m 
			},[...x[18]||(x[18]=[(0,e.createElementVNode)("i",{
				class:"fas fa-chevron-left" 
			},null,-1)])]),x[19]||(x[19]=(0,e.createElementVNode)("div",{
				class:"camera-gallery-title" 
			},"\u56FE\u5E93",-1)),x[20]||(x[20]=(0,e.createElementVNode)("div",{
				class:"camera-gallery-right-slot" 
			},null,-1))]),S.value.length===0?((0,e.openBlock)(),(0,e.createElementBlock)("div",Bs,[...x[21]||(x[21]=[(0,e.createElementVNode)("i",{
				class:"fas fa-images" 
			},null,-1),(0,e.createElementVNode)("div",{
				class:"camera-gallery-empty-title" 
			},"\u6682\u65E0\u7167\u7247",-1),(0,e.createElementVNode)("div",{
				class:"camera-gallery-empty-desc" 
			},"\u5728\u76F8\u673A\u751F\u6210\u56FE\u7247\u540E\uFF0C\u70B9\u53F3\u4E0A\u89D2\u4FDD\u5B58\u5373\u53EF\u6DFB\u52A0\u5230\u56FE\u5E93",-1)])])):((0,e.openBlock)(),(0,e.createElementBlock)("div",ys,[((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(S.value,(f,D)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{
				key:`${f.url}_${D}`,class:"camera-gallery-item" 
			},[(0,e.createElementVNode)("button",{
				class:"camera-gallery-delete",type:"button","aria-label":"\u5220\u9664",onClick:(0,e.withModifiers)(Y=>(async function(j){
					if(!S.value[j]||!await Ie.confirm("\u786E\u5B9A\u5220\u9664\u8FD9\u5F20\u7167\u7247\u5417\uFF1F"))return;const g=S.value.filter((F,J)=>J!==j);S.value=g,d(g) 
				})(D),["stop"]) 
			},[...x[22]||(x[22]=[(0,e.createElementVNode)("i",{
				class:"fas fa-trash" 
			},null,-1)])],8,ks),(0,e.createElementVNode)("div",{
				class:"camera-gallery-photo",role:"button",tabindex:"0",onClick:Y=>N(f.url,f.prompt) 
			},[(0,e.createElementVNode)("img",{
				src:f.url,alt:"gallery",loading:"lazy",decoding:"async",draggable:"false" 
			},null,8,ws)],8,Es),(0,e.createElementVNode)("div",Fs,(0,e.toDisplayString)(f.content),1)]))),128))]))])):(0,e.createCommentVNode)("v-if",!0)]),_:1 
		}),(0,e.createCommentVNode)(" Input Overlay (\u9876\u5C42) "),(0,e.createVNode)(e.Transition,{
			name:"camera-drop" 
		},{
			default:(0,e.withCtx)(()=>[r.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",{
				key:0,class:"camera-input-overlay",onClick:x[7]||(x[7]=(0,e.withModifiers)(()=>{},["stop"])) 
			},[(0,e.createElementVNode)("div",Ns,[(0,e.createElementVNode)("button",{
				class:"camera-input-btn cancel",type:"button",onClick:ce 
			}," \u53D6\u6D88 "),x[23]||(x[23]=(0,e.createElementVNode)("span",{
				class:"camera-input-title" 
			},"\u62CD\u6444\u63CF\u8FF0",-1)),(0,e.createElementVNode)("button",{
				class:"camera-input-btn confirm",type:"button",disabled:o.value,onClick:H 
			}," \u751F\u6210 ",8,Vs)]),(0,e.createElementVNode)("div",{
				class:"camera-character-select",onClick:x[5]||(x[5]=(0,e.withModifiers)(()=>{},["stop"])) 
			},[(0,e.createElementVNode)("div",Ds,[x[24]||(x[24]=(0,e.createElementVNode)("div",{
				class:"camera-character-select-title" 
			},[(0,e.createElementVNode)("i",{
				class:"fas fa-user-friends" 
			}),(0,e.createElementVNode)("span",null,"\u753B\u9762\u4EBA\u7269\uFF08\u53EF\u9009\uFF09")],-1)),(0,e.createElementVNode)("button",{
				class:"camera-character-select-clear",type:"button",disabled:O.value.length===0,onClick:(0,e.withModifiers)(T,["stop"]) 
			}," \u6E05\u7A7A ",8,Ss)]),$.value.length===0?((0,e.openBlock)(),(0,e.createElementBlock)("div",zs," \u672A\u8BFB\u53D6\u5230\u4EBA\u7269\u5217\u8868 ")):((0,e.openBlock)(),(0,e.createElementBlock)("div",Ms,[((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)($.value,f=>((0,e.openBlock)(),(0,e.createElementBlock)("button",{
				key:f.name,class:(0,e.normalizeClass)(["camera-character-chip",{
					selected:O.value.includes(f.name),"user-chip":f.isUser 
				}]),type:"button",role:"listitem",onClick:(0,e.withModifiers)(D=>(function(Y){
					const j=String(Y||"").trim();if(!j)return;const g=new Set(O.value);g.has(j)?g.delete(j):g.add(j),O.value=Array.from(g) 
				})(f.name),["stop"]) 
			},[f.avatar?((0,e.openBlock)(),(0,e.createElementBlock)("img",{
				key:0,class:(0,e.normalizeClass)(["camera-character-avatar",{
					"user-avatar":f.isUser 
				}]),src:f.avatar,alt:"",draggable:"false" 
			},null,10,Ts)):f.isUser?((0,e.openBlock)(),(0,e.createElementBlock)("div",js,[...x[25]||(x[25]=[(0,e.createElementVNode)("i",{
				class:"fas fa-user" 
			},null,-1)])])):(0,e.createCommentVNode)("v-if",!0),(0,e.createElementVNode)("span",Ys,(0,e.toDisplayString)(f.displayName),1),O.value.includes(f.name)?((0,e.openBlock)(),(0,e.createElementBlock)("i",Gs)):(0,e.createCommentVNode)("v-if",!0)],10,Is))),128))]))]),(0,e.withDirectives)((0,e.createElementVNode)("textarea",{
				"onUpdate:modelValue":x[6]||(x[6]=f=>t.value=f),class:"camera-input",rows:"4",placeholder:"\u63CF\u8FF0\u4F60\u60F3\u8981\u62CD\u6444\u7684\u753B\u9762..." 
			},null,512),[[e.vModelText,t.value]])])):(0,e.createCommentVNode)("v-if",!0)]),_:1 
		}),(0,e.createCommentVNode)(" Viewfinder "),(0,e.createElementVNode)("div",Us,[p.value?((0,e.openBlock)(),(0,e.createElementBlock)("img",{
			key:0,class:"camera-preview-image",src:p.value,alt:"camera generated",draggable:"false",onClick:(0,e.withModifiers)(P,["stop"]) 
		},null,8,Ws)):(0,e.createCommentVNode)("v-if",!0),p.value?((0,e.openBlock)(),(0,e.createElementBlock)("button",{
			key:1,class:"camera-image-save-btn",type:"button",disabled:i.value||o.value||s.value,title:Z.value?"\u5DF2\u5728\u56FE\u5E93":"\u4FDD\u5B58\u5230\u56FE\u5E93",onClick:(0,e.withModifiers)(u,["stop"]) 
		},[i.value?((0,e.openBlock)(),(0,e.createElementBlock)("i",qs)):((0,e.openBlock)(),(0,e.createElementBlock)("i",{
			key:0,class:(0,e.normalizeClass)(["fas",Z.value?"fa-check":"fa-download"]) 
		},null,2))],8,Ps)):((0,e.openBlock)(),(0,e.createElementBlock)("div",_s,[...x[26]||(x[26]=[(0,e.createElementVNode)("i",{
			class:"fas fa-image camera-placeholder-icon" 
		},null,-1),(0,e.createElementVNode)("div",{
			class:"camera-placeholder-text" 
		},"\u76F8\u673A\u9884\u89C8\u533A",-1)])])),pe.value.length>1?((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:2,class:"image-version-nav camera-version-nav",onClick:x[30]||(x[30]=(0,e.withModifiers)(()=>{},["stop"])) 
		},[(0,e.createElementVNode)("button",{
			class:(0,e.normalizeClass)(["image-version-btn",{
				off:!globalThis.__phoneImgGen.canPrev(pe.value,p.value) 
			}]),type:"button","aria-label":"\u4E0A\u4E00\u5F20",onClick:x[31]||(x[31]=(0,e.withModifiers)(()=>__cvFlip(-1),["stop"])) 
		},[...x[33]||(x[33]=[(0,e.createElementVNode)("i",{
			class:"fas fa-chevron-left" 
		},null,-1)])]),(0,e.createElementVNode)("span",{
			class:"image-version-ind" 
		},(0,e.toDisplayString)(globalThis.__phoneImgGen.idxOf(pe.value,p.value)+1)+"/"+(0,e.toDisplayString)(pe.value.length),1),(0,e.createElementVNode)("button",{
			class:(0,e.normalizeClass)(["image-version-btn",{
				off:!globalThis.__phoneImgGen.canNext(pe.value,p.value) 
			}]),type:"button","aria-label":"\u4E0B\u4E00\u5F20",onClick:x[32]||(x[32]=(0,e.withModifiers)(()=>__cvFlip(1),["stop"])) 
		},[...x[34]||(x[34]=[(0,e.createElementVNode)("i",{
			class:"fas fa-chevron-right" 
		},null,-1)])])],2)):(0,e.createCommentVNode)("v-if",!0),C.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:3,class:(0,e.normalizeClass)(["camera-caption",{
				expanded:l.value 
			}]),role:"button",tabindex:"0",onClick:(0,e.withModifiers)(M,["stop"]) 
		},[(0,e.createElementVNode)("div",$s,[x[27]||(x[27]=(0,e.createElementVNode)("i",{
			class:"fas fa-align-left camera-caption-icon" 
		},null,-1)),(0,e.createElementVNode)("div",Ls,(0,e.toDisplayString)(l.value?"\u56FE\u7247\u63CF\u8FF0\uFF08\u70B9\u51FB\u6536\u8D77\uFF09":"\u56FE\u7247\u63CF\u8FF0\uFF08\u70B9\u51FB\u5C55\u5F00\uFF09"),1),(0,e.createElementVNode)("i",{
			class:(0,e.normalizeClass)(["fas camera-caption-chevron",l.value?"fa-chevron-down":"fa-chevron-up"]) 
		},null,2)]),l.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",Rs,(0,e.toDisplayString)(C.value),1)):((0,e.openBlock)(),(0,e.createElementBlock)("div",Os,(0,e.toDisplayString)(C.value),1))],2)):(0,e.createCommentVNode)("v-if",!0),E.value?((0,e.openBlock)(),(0,e.createElementBlock)("button",{
			key:4,class:"camera-image-generate-btn",type:"button",disabled:s.value||o.value,title:p.value?"\u91CD\u65B0\u751F\u6210\u56FE\u50CF":"\u751F\u6210\u56FE\u50CF",onClick:(0,e.withModifiers)(q,["stop"]) 
		},[s.value?((0,e.openBlock)(),(0,e.createElementBlock)("i",Qs)):((0,e.openBlock)(),(0,e.createElementBlock)("i",{
			key:0,class:(0,e.normalizeClass)(p.value?"fas fa-redo":"fas fa-magic") 
		},null,2))],8,Xs)):(0,e.createCommentVNode)("v-if",!0),(0,e.createCommentVNode)(" Zoom Controls (decorative) "),(0,e.createElementVNode)("div",Zs,[((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(te,f=>(0,e.createElementVNode)("button",{
			key:f,class:(0,e.normalizeClass)(["camera-zoom-btn",{
				active:X.value===f 
			}]),type:"button","aria-pressed":X.value===f,onClick:(0,e.withModifiers)(D=>X.value=f,["stop"]) 
		},(0,e.toDisplayString)((function(D){
			return D===1?"1x":D===.5?".5":`${D}x` 
		})(f)),11,Hs)),64))])]),(0,e.createCommentVNode)(" Bottom Controls "),(0,e.createElementVNode)("div",{
			class:(0,e.normalizeClass)(["camera-bottom",{
				collapsed:c.value 
			}]) 
		},[(0,e.createCommentVNode)(" Mode Selector (decorative) "),c.value?(0,e.createCommentVNode)("v-if",!0):((0,e.openBlock)(),(0,e.createElementBlock)("div",Js,[((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(K,f=>(0,e.createElementVNode)("button",{
			key:f,class:(0,e.normalizeClass)(["camera-mode",{
				active:oe.value===f 
			}]),type:"button","aria-pressed":oe.value===f,onClick:(0,e.withModifiers)(D=>oe.value=f,["stop"]) 
		},(0,e.toDisplayString)(f),11,Ks)),64))])),(0,e.createCommentVNode)(" Shutter Area "),(0,e.createElementVNode)("div",el,[(0,e.createCommentVNode)(" Gallery "),(0,e.createElementVNode)("button",{
			class:"camera-gallery",type:"button","aria-label":"\u56FE\u5E93",onClick:(0,e.withModifiers)(b,["stop"]) 
		},[...x[28]||(x[28]=[(0,e.createElementVNode)("div",{
			class:"camera-gallery-thumb" 
		},[(0,e.createElementVNode)("i",{
			class:"fas fa-image" 
		})],-1)])]),(0,e.createCommentVNode)(" Shutter "),(0,e.createElementVNode)("button",{
			class:"camera-shutter",type:"button","aria-label":"\u62CD\u7167\uFF08\u672A\u5B9E\u73B0\uFF09",onClick:x[8]||(x[8]=(0,e.withModifiers)(()=>{},["stop"])) 
		},[...x[29]||(x[29]=[(0,e.createElementVNode)("div",{
			class:"camera-shutter-inner" 
		},null,-1)])]),(0,e.createCommentVNode)(" Toggle Input "),(0,e.createElementVNode)("button",{
			class:"camera-toggle",type:"button","aria-label":r.value?"\u6298\u53E0\u8F93\u5165\u6846":"\u5C55\u5F00\u8F93\u5165\u6846","aria-pressed":r.value,onClick:(0,e.withModifiers)(le,["stop"]) 
		},[(0,e.createElementVNode)("i",{
			class:(0,e.normalizeClass)(["fas",r.value?"fa-chevron-down":"fa-keyboard"]) 
		},null,2)],8,nl)])],2)])) 
	} 
});
Fe(8783);
const al=(0,Ye.A)(tl,[["__scopeId","data-v-e8ccb890"]]),rl={
	class:"calendar-app" 
},ol={
	class:"calendar-header" 
},il={
	class:"header-left" 
},sl=["disabled"],ll={
	class:"header-right" 
},cl=["disabled"],Al={
	key:0,class:"loading-state" 
},dl={
	class:"calendar-content" 
},pl={
	class:"event-filter" 
},Cl={
	class:"month-nav" 
},ml={
	class:"month-display" 
},gl={
	class:"year" 
},ul={
	class:"month" 
},fl={
	class:"weekday-header" 
},bl={
	class:"calendar-grid" 
},vl=["onClick"],xl={
	class:"day-number" 
},hl={
	key:0,class:"event-dots" 
},Bl={
	key:0,class:"dot world" 
},yl={
	key:1,class:"dot major" 
},kl={
	key:2,class:"dot user" 
},El={
	key:3,class:"dot character" 
},wl={
	class:"schedule-section" 
},Fl={
	class:"schedule-header" 
},Nl={
	class:"schedule-list" 
},Vl={
	key:0,class:"no-events" 
},Dl={
	class:"event-header" 
},Sl={
	class:"event-time" 
},zl={
	class:"event-title" 
},Ml={
	key:0,class:"event-desc" 
},Il={
	class:"event-footer" 
},Tl={
	key:0,class:"event-location" 
},jl=["onClick"],Yl={
	class:"all-events-section" 
},Gl={
	class:"all-events-header" 
},Ul={
	class:"event-count" 
},Wl={
	class:"all-events-list" 
},Pl={
	key:0,class:"no-events" 
},ql={
	class:"event-date-badge" 
},_l={
	class:"event-header" 
},$l={
	class:"event-time" 
},Ll={
	class:"event-title" 
},Rl={
	key:0,class:"event-desc" 
},Ol={
	class:"event-footer" 
},Xl={
	key:0,class:"event-location" 
},Ql=["onClick"],Zl={
	class:"create-modal" 
},Hl={
	class:"modal-body" 
},Jl={
	class:"form-group" 
},Kl={
	class:"type-selector" 
},ec=["onClick"],nc={
	class:"form-group" 
},tc={
	class:"form-group" 
},ac={
	class:"time-inputs" 
},rc={
	class:"form-group" 
},oc={
	class:"form-group" 
},ic={
	class:"modal-footer" 
},sc=["disabled"],lc=(0,e.defineComponent)({
	__name:"index",emits:["back"],setup(a){
		const r=(0,e.ref)(!0),t=(0,e.ref)(!1),n=(0,e.ref)(!1),o=(0,e.ref)(null),s=(0,e.ref)(""),i=(0,e.ref)(!1),l=(0,e.reactive)({
			type:"user",title:"",startTime:"09:00",endTime:"10:00",location:"",description:"" 
		}),c=[{
			value:"user",label:"\u4E2A\u4EBA",color:"#8FB8ED" 
		},{
			value:"character",label:"\u89D2\u8272",color:"#FFC8DD" 
		},{
			value:"major",label:"\u5927\u578B",color:"#FFB347" 
		},{
			value:"world",label:"\u4E16\u754C",color:"#FF6B6B" 
		}],A=(0,e.ref)(0),p=(0,e.ref)("calendar");function C(){
			p.value=p.value==="calendar"?"list":"calendar" 
		}
		async function E(){
			r.value=!0;try{
				await(async function(ne=!1){
					if(console.info("[Store] loadCalendarDataFromAi \u88AB\u8C03\u7528",ne?"(\u5F3A\u5236\u5237\u65B0)":""),bn.isLoading)console.info("[Store] \u65E5\u5386\u6570\u636E\u6B63\u5728\u52A0\u8F7D\u4E2D\uFF0C\u8DF3\u8FC7");else{
						if(!ne){
							const I=await Rn("calendar");if(I)return console.info("[Store] \u4ECE\u697C\u5C42\u5386\u53F2\u52A0\u8F7D\u65E5\u5386\u6570\u636E"),bn.data=I,void(bn.loaded=!0) 
						}
						bn.isLoading=!0,bn.error=null;try{
							const{
								fetchCalendarDataFromAi:I,loadApiConfigForView:Q 
							}=await Promise.resolve().then(Fe.bind(Fe,112)),be=Q("calendar");if(!be.url||!be.key||!be.model)return bn.error="\u8BF7\u5148\u5728\u8BBE\u7F6E\u4E2D\u914D\u7F6E API",void(bn.isLoading=!1);console.info("[Store] \u5F00\u59CB\u8C03\u7528AI\u83B7\u53D6\u65E5\u5386\u6570\u636E...");const Se=await I();if(Se.success&&Se.data){
								const Be=Se.data;bn.data=Be,bn.loaded=!0,console.info("[Store] \u65E5\u5386\u6570\u636E\u52A0\u8F7D\u6210\u529F:",Be),await fn("calendar",Be) 
							}else bn.error=Se.error||"\u83B7\u53D6\u65E5\u5386\u6570\u636E\u5931\u8D25",console.error("[Store] \u65E5\u5386\u6570\u636E\u52A0\u8F7D\u5931\u8D25:",Se.error) 
						}catch(I){
							bn.error=I instanceof Error?I.message:"\u52A0\u8F7D\u65E5\u5386\u6570\u636E\u65F6\u53D1\u751F\u672A\u77E5\u9519\u8BEF",console.error("[Store] \u65E5\u5386\u6570\u636E\u52A0\u8F7D\u5F02\u5E38:",I) 
						}finally{
							bn.isLoading=!1 
						} 
					} 
				})(!0),bn.data?(o.value=bn.data,O(bn.data),$(bn.data),F(),console.info("[Calendar] AI \u5237\u65B0\u6210\u529F")):bn.error&&console.error("[Calendar] AI \u5237\u65B0\u5931\u8D25:",bn.error) 
			}catch(ne){
				console.error("[Calendar] \u5237\u65B0\u5F02\u5E38:",ne) 
			}finally{
				r.value=!1 
			} 
		}
		function $(ne){
			if(!ne.date)return;const I=ne.date.match(/(\d+)年(\d+)月(\d+)日/);if(!I)return;const Q=parseInt(I[1]),be=parseInt(I[2])-1,Se=parseInt(I[3]),Be=new Date(Q,be,Se);te.value=Q,X.value=be,K.value=Be 
		}
		function O(ne){
			if(!ne.date||!ne.weekday)return void(A.value=0);const I=ne.date.match(/(\d+)年(\d+)月(\d+)日/);if(!I)return void(A.value=0);const Q=parseInt(I[1]),be=parseInt(I[2])-1,Se=parseInt(I[3]),Be=new Date(Q,be,Se).getDay(),ge={
				\u661F\u671F\u65E5:0,\u661F\u671F\u5929:0,\u661F\u671F\u4E00:1,\u661F\u671F\u4E8C:2,\u661F\u671F\u4E09:3,\u661F\u671F\u56DB:4,\u661F\u671F\u4E94:5,\u661F\u671F\u516D:6 
			}[ne.weekday];ge!==void 0?(A.value=ge-Be,console.info(`[Calendar] \u661F\u671F\u504F\u79FB\u91CF: ${A.value} (\u865A\u6784:${ne.weekday} \u73B0\u5B9E:${Be})`)):A.value=0 
		}
		function w(ne){
			let I=(ne.getDay()+A.value)%7;return I<0&&(I+=7),I 
		}
		function S(){
			(0,kn.lP)(),r.value=!1,pe.activeApp="home",console.info("[Calendar] \u7528\u6237\u7EC8\u6B62\u4E86 AI \u751F\u6210") 
		}(0,e.onMounted)(()=>{
			(async function(){
				r.value=!0;try{
					const ne=await Rn("calendar");ne?(o.value=ne,O(ne),$(ne),F(),console.info("[Calendar] \u4ECE\u5386\u53F2\u697C\u5C42\u52A0\u8F7D\u6570\u636E\u6210\u529F")):(console.info("[Calendar] \u672A\u627E\u5230\u5386\u53F2\u6570\u636E\uFF0C\u81EA\u52A8\u5237\u65B0"),o.value=null,await E()) 
				}catch(ne){
					console.error("[Calendar] \u52A0\u8F7D\u6570\u636E\u5931\u8D25:",ne),o.value=null 
				}finally{
					r.value=!1 
				} 
			})() 
		});const Z=["\u65E5","\u4E00","\u4E8C","\u4E09","\u56DB","\u4E94","\u516D"],te=(0,e.ref)(new Date().getFullYear()),X=(0,e.ref)(new Date().getMonth()),K=(0,e.ref)(new Date),oe=(0,e.computed)(()=>te.value),le=(0,e.computed)(()=>X.value+1),ce={
			world:"#FF6B6B",major:"#FFB347",user:"#8FB8ED",character:"#FFC8DD" 
		},H={
			world:"\u4E16\u754C\u4E8B\u4EF6",major:"\u5927\u578B\u4E8B\u4EF6",user:"\u7528\u6237\u4E8B\u4EF6",character:"\u89D2\u8272\u4E8B\u4EF6" 
		},se=(0,e.reactive)({
			world:!0,major:!0,user:!0,character:!0 
		});function R(ne){
			se[ne]=!se[ne] 
		}
		const y=(0,e.computed)(()=>o.value?.worldEvents?o.value.worldEvents.map(ne=>({
			...ne,type:"world" 
		})):[]),M=(0,e.computed)(()=>o.value?.majorEvents?o.value.majorEvents.map(ne=>({
			...ne,type:"major" 
		})):[]),B=(0,e.computed)(()=>o.value?.userEvents?o.value.userEvents.map(ne=>({
			...ne,type:"user" 
		})):[]),T=(0,e.computed)(()=>o.value?.characterEvents?o.value.characterEvents.map(ne=>({
			...ne,type:"character" 
		})):[]);function N(ne){
			return`${ne.getFullYear()}-${String(ne.getMonth()+1).padStart(2,"0")}-${String(ne.getDate()).padStart(2,"0")}` 
		}
		const P=(0,e.computed)(()=>{
			const ne=[];return se.world&&y.value.forEach(I=>ne.push({
				...I,time:"\u5168\u5929" 
			})),se.major&&M.value.forEach(I=>ne.push({
				...I,time:`${I.startTime} - ${I.endTime}` 
			})),se.user&&B.value.forEach(I=>ne.push({
				...I,time:`${I.startTime} - ${I.endTime}` 
			})),se.character&&T.value.forEach(I=>ne.push({
				...I,time:I.time 
			})),ne 
		}),U=(0,e.computed)(()=>[...P.value].sort((ne,I)=>{
			const Q=ne.date.localeCompare(I.date);return Q!==0?Q:ne.time==="\u5168\u5929"?-1:I.time==="\u5168\u5929"?1:(ne.time||"").localeCompare(I.time||"") 
		}));function h(ne){
			const I=new Date(ne),Q=I.getMonth()+1,be=I.getDate(),Se=w(I),Be=Z[Se],ge=d()||new Date;if(ne===N(ge))return`\u4ECA\u5929 ${Q}/${be}`;const ve=new Date(ge);return ve.setDate(ve.getDate()+1),ne===N(ve)?`\u660E\u5929 ${Q}/${be}`:`${Q}\u6708${be}\u65E5 \u5468${Be}` 
		}
		function d(){
			if((0,We.Mr)().enabled){
				const I=(0,We.b0)();if(I.date){
					const Q=I.date.match(/(\d+)年(\d+)月(\d+)日/);if(Q)return new Date(parseInt(Q[1]),parseInt(Q[2])-1,parseInt(Q[3])) 
				} 
			}
			if(!o.value?.date)return null;const ne=o.value.date.match(/(\d+)年(\d+)月(\d+)日/);return ne?new Date(parseInt(ne[1]),parseInt(ne[2])-1,parseInt(ne[3])):null 
		}
		function b(ne){
			return ce[ne] 
		}
		function m(ne){
			return H[ne] 
		}
		const u=(0,e.computed)(()=>{
			const ne=[],I=te.value,Q=X.value,be=new Date(I,Q,1),Se=new Date(I,Q+1,0),Be=w(be),ge=new Date(I,Q,0).getDate(),ve=N(d()||new Date);for(let ae=Be-1;ae>=0;ae--){
				const W=ge-ae,L=new Date(I,Q-1,W);ne.push({
					date:W,month:Q-1,year:Q===0?I-1:I,isCurrentMonth:!1,isToday:N(L)===ve,fullDate:L 
				}) 
			}
			for(let ae=1;ae<=Se.getDate();ae++){
				const W=new Date(I,Q,ae);ne.push({
					date:ae,month:Q,year:I,isCurrentMonth:!0,isToday:N(W)===ve,fullDate:W 
				}) 
			}
			const Ve=42-ne.length;for(let ae=1;ae<=Ve;ae++){
				const W=new Date(I,Q+1,ae);ne.push({
					date:ae,month:Q+1,year:Q===11?I+1:I,isCurrentMonth:!1,isToday:N(W)===ve,fullDate:W 
				}) 
			}
			return ne 
		}),G=(0,e.computed)(()=>{
			const ne=K.value,I=ne.getMonth()+1,Q=ne.getDate(),be=w(ne);return`${I}\u6708${Q}\u65E5 \u5468${Z[be]}` 
		}),q=(0,e.computed)(()=>{
			const ne=N(K.value);return P.value.filter(I=>I.date===ne) 
		});function v(ne,I){
			const Q=N(ne.fullDate);switch(I){
				case"world":return se.world&&y.value.some(be=>be.date===Q);case"major":return se.major&&M.value.some(be=>be.date===Q);case"user":return se.user&&B.value.some(be=>be.date===Q);case"character":return se.character&&T.value.some(be=>be.date===Q);default:return!1 
			} 
		}
		function x(ne){
			const I=N(ne.fullDate);return P.value.some(Q=>Q.date===I) 
		}
		function f(ne){
			return N(ne.fullDate)===N(K.value) 
		}
		function D(){
			X.value===0?(X.value=11,te.value--):X.value-- 
		}
		function Y(){
			X.value===11?(X.value=0,te.value++):X.value++ 
		}
		function j(){
			const ne=d()||new Date;te.value=ne.getFullYear(),X.value=ne.getMonth(),K.value=ne 
		}
		function g(){
			if(!o.value)return void(n.value=!1);const ne=JSON.stringify(o.value);n.value=ne!==s.value 
		}
		function F(){
			o.value&&(s.value=JSON.stringify(o.value)),n.value=!1 
		}
		function J(){
			l.type="user",l.title="",l.startTime="09:00",l.endTime="10:00",l.location="",l.description="",i.value=!0 
		}
		function re(){
			i.value=!1 
		}
		function Ce(){
			if(!o.value||!l.title.trim())return;const ne=N(K.value),I=l.type,Q={
				id:`${I}_${Date.now()}`,date:ne,title:l.title.trim(),description:l.description.trim()||void 0,location:l.location.trim()||void 0 
			};switch(I){
				case"world":o.value.worldEvents||(o.value.worldEvents=[]),o.value.worldEvents.push({
					...Q 
				});break;case"major":o.value.majorEvents||(o.value.majorEvents=[]),o.value.majorEvents.push({
					...Q,startTime:l.startTime,endTime:l.endTime 
				});break;case"user":o.value.userEvents||(o.value.userEvents=[]),o.value.userEvents.push({
					...Q,startTime:l.startTime,endTime:l.endTime 
				});break;case"character":o.value.characterEvents||(o.value.characterEvents=[]),o.value.characterEvents.push({
					...Q,time:`${l.startTime} - ${l.endTime}` 
				}) 
			}
			g(),re(),console.info("[Calendar] \u5DF2\u521B\u5EFA\u65E5\u7A0B:",Q.title) 
		}
		function Ee(ne){
			if(!o.value)return;let I;switch(ne.type){
				case"world":I=o.value.worldEvents;break;case"major":I=o.value.majorEvents;break;case"user":I=o.value.userEvents;break;case"character":I=o.value.characterEvents 
			}
			if(I){
				const Q=I.findIndex(be=>be.id===ne.id);Q!==-1&&(I.splice(Q,1),g(),console.info("[Calendar] \u5DF2\u5220\u9664\u65E5\u7A0B:",ne.title)) 
			} 
		}
		async function fe(){
			if(o.value&&!t.value){
				t.value=!0;try{
					(0,Cn.Q)().appendToLastMessage?(await fn("calendar",o.value),F(),console.info("[Calendar] \u4FDD\u5B58\u6210\u529F\uFF08\u5DF2\u8FFD\u52A0\u5230\u6700\u540E\u697C\u5C42\uFF09")):await dt("calendar",o.value)?(F(),console.info("[Calendar] \u4FDD\u5B58\u6210\u529F")):console.error("[Calendar] \u4FDD\u5B58\u5931\u8D25") 
				}catch(ne){
					console.error("[Calendar] \u4FDD\u5B58\u5F02\u5E38:",ne) 
				}finally{
					t.value=!1 
				} 
			} 
		}
		return(ne,I)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",rl,[(0,e.createCommentVNode)(" \u5934\u90E8 "),(0,e.createElementVNode)("div",ol,[(0,e.createElementVNode)("div",il,[(0,e.createElementVNode)("i",{
			class:"fas fa-arrow-left back-icon",onClick:I[0]||(I[0]=Q=>ne.$emit("back")) 
		}),(0,e.createElementVNode)("button",{
			class:"nav-save",onClick:fe,disabled:t.value||!n.value,title:"\u4FDD\u5B58" 
		},[(0,e.createElementVNode)("i",{
			class:(0,e.normalizeClass)(["fas",t.value?"fa-spinner fa-spin":"fa-save"]) 
		},null,2)],8,sl)]),I[10]||(I[10]=(0,e.createElementVNode)("span",{
			class:"header-title" 
		},"\u65E5\u5386",-1)),(0,e.createElementVNode)("div",ll,[(0,e.createElementVNode)("button",{
			class:"refresh-btn",onClick:E,disabled:r.value 
		},[(0,e.createElementVNode)("i",{
			class:(0,e.normalizeClass)(["fas","fa-sync-alt",{
				"fa-spin":r.value 
			}]) 
		},null,2)],8,cl),(0,e.createElementVNode)("button",{
			class:"view-toggle-btn",onClick:C 
		},[(0,e.createElementVNode)("i",{
			class:(0,e.normalizeClass)(["fas",p.value==="calendar"?"fa-list":"fa-calendar"]) 
		},null,2)]),(0,e.createElementVNode)("button",{
			class:"today-btn",onClick:j 
		},"\u4ECA\u5929")])]),(0,e.createCommentVNode)(" \u52A0\u8F7D\u72B6\u6001 "),r.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",Al,[I[12]||(I[12]=(0,e.createElementVNode)("i",{
			class:"fas fa-spinner fa-spin" 
		},null,-1)),I[13]||(I[13]=(0,e.createElementVNode)("span",null,"\u52A0\u8F7D\u65E5\u5386\u6570\u636E...",-1)),(0,e.createElementVNode)("button",{
			class:"abort-btn",onClick:S 
		},[...I[11]||(I[11]=[(0,e.createElementVNode)("i",{
			class:"fas fa-stop" 
		},null,-1),(0,e.createElementVNode)("span",null,"\u7EC8\u6B62\u751F\u6210",-1)])])])):((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{
			key:1 
		},[(0,e.createCommentVNode)(" \u53EF\u6EDA\u52A8\u5185\u5BB9\u533A\u57DF\uFF08\u65E0\u8BBA\u662F\u5426\u6709\u6570\u636E\u90FD\u663E\u793A\u65E5\u5386\u6846\u67B6\uFF09 "),(0,e.createElementVNode)("div",dl,[(0,e.createCommentVNode)(" \u4E8B\u4EF6\u7C7B\u578B\u7B5B\u9009\u5668 "),(0,e.createElementVNode)("div",pl,[(0,e.createElementVNode)("div",{
			class:(0,e.normalizeClass)(["filter-item",{
				active:se.world 
			}]),onClick:I[1]||(I[1]=Q=>R("world")) 
		},[(0,e.createElementVNode)("span",{
			class:"filter-dot",style:(0,e.normalizeStyle)({
				background:ce.world 
			}) 
		},null,4),I[14]||(I[14]=(0,e.createElementVNode)("span",null,"\u4E16\u754C",-1))],2),(0,e.createElementVNode)("div",{
			class:(0,e.normalizeClass)(["filter-item",{
				active:se.major 
			}]),onClick:I[2]||(I[2]=Q=>R("major")) 
		},[(0,e.createElementVNode)("span",{
			class:"filter-dot",style:(0,e.normalizeStyle)({
				background:ce.major 
			}) 
		},null,4),I[15]||(I[15]=(0,e.createElementVNode)("span",null,"\u5927\u578B",-1))],2),(0,e.createElementVNode)("div",{
			class:(0,e.normalizeClass)(["filter-item",{
				active:se.user 
			}]),onClick:I[3]||(I[3]=Q=>R("user")) 
		},[(0,e.createElementVNode)("span",{
			class:"filter-dot",style:(0,e.normalizeStyle)({
				background:ce.user 
			}) 
		},null,4),I[16]||(I[16]=(0,e.createElementVNode)("span",null,"\u4E2A\u4EBA",-1))],2),(0,e.createElementVNode)("div",{
			class:(0,e.normalizeClass)(["filter-item",{
				active:se.character 
			}]),onClick:I[4]||(I[4]=Q=>R("character")) 
		},[(0,e.createElementVNode)("span",{
			class:"filter-dot",style:(0,e.normalizeStyle)({
				background:ce.character 
			}) 
		},null,4),I[17]||(I[17]=(0,e.createElementVNode)("span",null,"\u89D2\u8272",-1))],2)]),(0,e.createCommentVNode)(" \u65E5\u5386\u89C6\u56FE "),p.value==="calendar"?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{
			key:0 
		},[(0,e.createCommentVNode)(" \u6708\u4EFD\u5BFC\u822A "),(0,e.createElementVNode)("div",Cl,[(0,e.createElementVNode)("button",{
			class:"nav-btn",onClick:D 
		},[...I[18]||(I[18]=[(0,e.createElementVNode)("i",{
			class:"fas fa-chevron-left" 
		},null,-1)])]),(0,e.createElementVNode)("div",ml,[(0,e.createElementVNode)("span",gl,(0,e.toDisplayString)(oe.value)+"\u5E74",1),(0,e.createElementVNode)("span",ul,(0,e.toDisplayString)(le.value)+"\u6708",1)]),(0,e.createElementVNode)("button",{
			class:"nav-btn",onClick:Y 
		},[...I[19]||(I[19]=[(0,e.createElementVNode)("i",{
			class:"fas fa-chevron-right" 
		},null,-1)])])]),(0,e.createCommentVNode)(" \u661F\u671F\u6807\u9898 "),(0,e.createElementVNode)("div",fl,[((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(Z,Q=>(0,e.createElementVNode)("div",{
			key:Q,class:"weekday-cell" 
		},(0,e.toDisplayString)(Q),1)),64))]),(0,e.createCommentVNode)(" \u65E5\u5386\u7F51\u683C "),(0,e.createElementVNode)("div",bl,[((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(u.value,(Q,be)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:be,class:(0,e.normalizeClass)(["day-cell",{
				"other-month":!Q.isCurrentMonth,today:Q.isToday,selected:f(Q),"has-event":x(Q) 
			}]),onClick:Se=>(function(Be){
				K.value=Be.fullDate 
			})(Q) 
		},[(0,e.createElementVNode)("span",xl,(0,e.toDisplayString)(Q.date),1),x(Q)?((0,e.openBlock)(),(0,e.createElementBlock)("div",hl,[v(Q,"world")?((0,e.openBlock)(),(0,e.createElementBlock)("span",Bl)):(0,e.createCommentVNode)("v-if",!0),v(Q,"major")?((0,e.openBlock)(),(0,e.createElementBlock)("span",yl)):(0,e.createCommentVNode)("v-if",!0),v(Q,"user")?((0,e.openBlock)(),(0,e.createElementBlock)("span",kl)):(0,e.createCommentVNode)("v-if",!0),v(Q,"character")?((0,e.openBlock)(),(0,e.createElementBlock)("span",El)):(0,e.createCommentVNode)("v-if",!0)])):(0,e.createCommentVNode)("v-if",!0)],10,vl))),128))]),(0,e.createCommentVNode)(" \u9009\u4E2D\u65E5\u671F\u7684\u65E5\u7A0B "),(0,e.createElementVNode)("div",wl,[(0,e.createElementVNode)("div",Fl,[I[21]||(I[21]=(0,e.createElementVNode)("i",{
			class:"fas fa-calendar-check" 
		},null,-1)),(0,e.createElementVNode)("span",null,(0,e.toDisplayString)(G.value)+"\u7684\u65E5\u7A0B",1),(0,e.createElementVNode)("button",{
			class:"add-event-btn",onClick:J 
		},[...I[20]||(I[20]=[(0,e.createElementVNode)("i",{
			class:"fas fa-plus" 
		},null,-1)])])]),(0,e.createElementVNode)("div",Nl,[q.value.length===0?((0,e.openBlock)(),(0,e.createElementBlock)("div",Vl,[...I[22]||(I[22]=[(0,e.createElementVNode)("i",{
			class:"fas fa-coffee" 
		},null,-1),(0,e.createElementVNode)("span",null,"\u4ECA\u65E5\u6682\u65E0\u65E5\u7A0B\u5B89\u6392",-1)])])):(0,e.createCommentVNode)("v-if",!0),((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(q.value,Q=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:Q.id,class:"event-item",style:(0,e.normalizeStyle)({
				borderLeftColor:b(Q.type) 
			}) 
		},[(0,e.createElementVNode)("div",Dl,[(0,e.createElementVNode)("div",{
			class:"event-type-badge",style:(0,e.normalizeStyle)({
				background:b(Q.type) 
			}) 
		},[Q.icon?((0,e.openBlock)(),(0,e.createElementBlock)("i",{
			key:0,class:(0,e.normalizeClass)(["fas",Q.icon]) 
		},null,2)):(0,e.createCommentVNode)("v-if",!0),(0,e.createTextVNode)(" "+(0,e.toDisplayString)(m(Q.type)),1)],4),(0,e.createElementVNode)("div",Sl,[I[23]||(I[23]=(0,e.createElementVNode)("i",{
			class:"fas fa-clock" 
		},null,-1)),(0,e.createTextVNode)(" "+(0,e.toDisplayString)(Q.time),1)])]),(0,e.createElementVNode)("div",zl,(0,e.toDisplayString)(Q.title),1),Q.description?((0,e.openBlock)(),(0,e.createElementBlock)("div",Ml,(0,e.toDisplayString)(Q.description),1)):(0,e.createCommentVNode)("v-if",!0),(0,e.createElementVNode)("div",Il,[Q.location?((0,e.openBlock)(),(0,e.createElementBlock)("div",Tl,[I[24]||(I[24]=(0,e.createElementVNode)("i",{
			class:"fas fa-map-marker-alt" 
		},null,-1)),(0,e.createTextVNode)(" "+(0,e.toDisplayString)(Q.location),1)])):(0,e.createCommentVNode)("v-if",!0),(0,e.createElementVNode)("button",{
			class:"delete-event-btn",onClick:be=>Ee(Q) 
		},[...I[25]||(I[25]=[(0,e.createElementVNode)("i",{
			class:"fas fa-trash-alt" 
		},null,-1)])],8,jl)])],4))),128))])])],64)):((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{
			key:1 
		},[(0,e.createCommentVNode)(" \u65E5\u7A0B\u5217\u8868\u89C6\u56FE "),(0,e.createElementVNode)("div",Yl,[(0,e.createElementVNode)("div",Gl,[I[26]||(I[26]=(0,e.createElementVNode)("i",{
			class:"fas fa-list-ul" 
		},null,-1)),I[27]||(I[27]=(0,e.createElementVNode)("span",null,"\u6240\u6709\u65E5\u7A0B",-1)),(0,e.createElementVNode)("span",Ul,(0,e.toDisplayString)(U.value.length)+"\u9879",1)]),(0,e.createElementVNode)("div",Wl,[U.value.length===0?((0,e.openBlock)(),(0,e.createElementBlock)("div",Pl,[...I[28]||(I[28]=[(0,e.createElementVNode)("i",{
			class:"fas fa-calendar-times" 
		},null,-1),(0,e.createElementVNode)("span",null,"\u6682\u65E0\u65E5\u7A0B\u5B89\u6392",-1)])])):(0,e.createCommentVNode)("v-if",!0),((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(U.value,Q=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:Q.id,class:"event-item",style:(0,e.normalizeStyle)({
				borderLeftColor:b(Q.type) 
			}) 
		},[(0,e.createElementVNode)("div",ql,(0,e.toDisplayString)(h(Q.date)),1),(0,e.createElementVNode)("div",_l,[(0,e.createElementVNode)("div",{
			class:"event-type-badge",style:(0,e.normalizeStyle)({
				background:b(Q.type) 
			}) 
		},[Q.icon?((0,e.openBlock)(),(0,e.createElementBlock)("i",{
			key:0,class:(0,e.normalizeClass)(["fas",Q.icon]) 
		},null,2)):(0,e.createCommentVNode)("v-if",!0),(0,e.createTextVNode)(" "+(0,e.toDisplayString)(m(Q.type)),1)],4),(0,e.createElementVNode)("div",$l,[I[29]||(I[29]=(0,e.createElementVNode)("i",{
			class:"fas fa-clock" 
		},null,-1)),(0,e.createTextVNode)(" "+(0,e.toDisplayString)(Q.time),1)])]),(0,e.createElementVNode)("div",Ll,(0,e.toDisplayString)(Q.title),1),Q.description?((0,e.openBlock)(),(0,e.createElementBlock)("div",Rl,(0,e.toDisplayString)(Q.description),1)):(0,e.createCommentVNode)("v-if",!0),(0,e.createElementVNode)("div",Ol,[Q.location?((0,e.openBlock)(),(0,e.createElementBlock)("div",Xl,[I[30]||(I[30]=(0,e.createElementVNode)("i",{
			class:"fas fa-map-marker-alt" 
		},null,-1)),(0,e.createTextVNode)(" "+(0,e.toDisplayString)(Q.location),1)])):(0,e.createCommentVNode)("v-if",!0),(0,e.createElementVNode)("button",{
			class:"delete-event-btn",onClick:be=>Ee(Q) 
		},[...I[31]||(I[31]=[(0,e.createElementVNode)("i",{
			class:"fas fa-trash-alt" 
		},null,-1)])],8,Ql)])],4))),128))])])],64))])],2112)),(0,e.createCommentVNode)(" \u521B\u5EFA\u65E5\u7A0B\u5F39\u7A97 "),i.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:2,class:"modal-overlay",onClick:(0,e.withModifiers)(re,["self"]) 
		},[(0,e.createElementVNode)("div",Zl,[(0,e.createElementVNode)("div",{
			class:"modal-header" 
		},[I[32]||(I[32]=(0,e.createElementVNode)("span",{
			class:"modal-title" 
		},"\u521B\u5EFA\u65E5\u7A0B",-1)),(0,e.createElementVNode)("i",{
			class:"fas fa-times close-icon",onClick:re 
		})]),(0,e.createElementVNode)("div",Hl,[(0,e.createCommentVNode)(" \u4E8B\u4EF6\u7C7B\u578B\u9009\u62E9 "),(0,e.createElementVNode)("div",Jl,[I[33]||(I[33]=(0,e.createElementVNode)("label",{
			class:"form-label" 
		},"\u7C7B\u578B",-1)),(0,e.createElementVNode)("div",Kl,[((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(c,Q=>(0,e.createElementVNode)("div",{
			key:Q.value,class:(0,e.normalizeClass)(["type-option",{
				active:l.type===Q.value 
			}]),style:(0,e.normalizeStyle)({
				"--type-color":Q.color 
			}),onClick:be=>l.type=Q.value 
		},[(0,e.createElementVNode)("span",{
			class:"type-dot",style:(0,e.normalizeStyle)({
				background:Q.color 
			}) 
		},null,4),(0,e.createElementVNode)("span",null,(0,e.toDisplayString)(Q.label),1)],14,ec)),64))])]),(0,e.createCommentVNode)(" \u6807\u9898 "),(0,e.createElementVNode)("div",nc,[I[34]||(I[34]=(0,e.createElementVNode)("label",{
			class:"form-label" 
		},"\u6807\u9898",-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{
			type:"text","onUpdate:modelValue":I[5]||(I[5]=Q=>l.title=Q),class:"form-input",placeholder:"\u8BF7\u8F93\u5165\u65E5\u7A0B\u6807\u9898" 
		},null,512),[[e.vModelText,l.title]])]),(0,e.createCommentVNode)(" \u65F6\u95F4 "),(0,e.createElementVNode)("div",tc,[I[36]||(I[36]=(0,e.createElementVNode)("label",{
			class:"form-label" 
		},"\u65F6\u95F4",-1)),(0,e.createElementVNode)("div",ac,[(0,e.withDirectives)((0,e.createElementVNode)("input",{
			type:"time","onUpdate:modelValue":I[6]||(I[6]=Q=>l.startTime=Q),class:"form-input time-input" 
		},null,512),[[e.vModelText,l.startTime]]),I[35]||(I[35]=(0,e.createElementVNode)("span",{
			class:"time-separator" 
		},"\u81F3",-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{
			type:"time","onUpdate:modelValue":I[7]||(I[7]=Q=>l.endTime=Q),class:"form-input time-input" 
		},null,512),[[e.vModelText,l.endTime]])])]),(0,e.createCommentVNode)(" \u5730\u70B9 "),(0,e.createElementVNode)("div",rc,[I[37]||(I[37]=(0,e.createElementVNode)("label",{
			class:"form-label" 
		},"\u5730\u70B9",-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{
			type:"text","onUpdate:modelValue":I[8]||(I[8]=Q=>l.location=Q),class:"form-input",placeholder:"\u8BF7\u8F93\u5165\u5730\u70B9\uFF08\u53EF\u9009\uFF09" 
		},null,512),[[e.vModelText,l.location]])]),(0,e.createCommentVNode)(" \u63CF\u8FF0 "),(0,e.createElementVNode)("div",oc,[I[38]||(I[38]=(0,e.createElementVNode)("label",{
			class:"form-label" 
		},"\u63CF\u8FF0",-1)),(0,e.withDirectives)((0,e.createElementVNode)("textarea",{
			"onUpdate:modelValue":I[9]||(I[9]=Q=>l.description=Q),class:"form-textarea",placeholder:"\u8BF7\u8F93\u5165\u63CF\u8FF0\uFF08\u53EF\u9009\uFF09",rows:"3" 
		},null,512),[[e.vModelText,l.description]])])]),(0,e.createElementVNode)("div",ic,[(0,e.createElementVNode)("button",{
			class:"btn-cancel",onClick:re 
		},"\u53D6\u6D88"),(0,e.createElementVNode)("button",{
			class:"btn-confirm",onClick:Ce,disabled:!l.title.trim() 
		}," \u521B\u5EFA ",8,sc)])])])):(0,e.createCommentVNode)("v-if",!0)])) 
	} 
});
Fe(3748);
const cc=(0,Ye.A)(lc,[["__scopeId","data-v-7f5e1d59"]]);
var Fn=Fe(685),En=Fe(920),tt=Fe(4660);
const Ja="phone_chat_custom_css",aa={
	enabled:!0,cssText:"" 
},Tn=(0,e.ref)({
	...aa 
});
let Ka=!1;
function Ac(a,r){
	return typeof a=="boolean"?a:a==="true"||a!=="false"&&r 
}
function er(){
	if(Ka)return Tn.value;
	Ka=!0;
	try{
		const a=localStorage.getItem(Ja);
		if(!a)return Tn.value;
		const r=JSON.parse(a);
		Tn.value={
			enabled:Ac(r.enabled,aa.enabled),cssText:typeof r.cssText=="string"?r.cssText:aa.cssText 
		} 
	}catch(a){
		console.error("[ChatCss] \u52A0\u8F7D\u5931\u8D25:",a) 
	}
	return Tn.value 
}
function nr(){
	try{
		localStorage.setItem(Ja,JSON.stringify(Tn.value)) 
	}catch(a){
		console.error("[ChatCss] \u4FDD\u5B58\u5931\u8D25:",a) 
	} 
}
function dc(a,r){
	const t=a.match(/^\s*/)?.[0]??"",n=a.match(/\s*$/)?.[0]??"",o=a.trim();
	if(!o)return a;
	const s=/^\.chat-detail(?![a-zA-Z0-9_-])/;
	return t+(function(i){
		const l=[];let c="",A=0,p=0,C=null,E=!1;for(let $=0;$<i.length;$++){
			const O=i[$];if(C){
				if(c+=O,E){
					E=!1;continue 
				}
				if(O==="\\"){
					E=!0;continue 
				}
				O===C&&(C=null) 
			}else O!=='"'&&O!=="'"?O!=="("?O!==")"?O!=="["?O!=="]"?O!==","||A!==0||p!==0?c+=O:(l.push(c),c=""):(p=Math.max(0,p-1),c+=O):(p++,c+=O):(A=Math.max(0,A-1),c+=O):(A++,c+=O):(C=O,c+=O) 
		}
		return c&&l.push(c),l 
	})(o).map(i=>i.trim()).filter(Boolean).map(i=>{
		const l=i.trim();return l?l==="&"?r:l.startsWith("&")?r+l.slice(1):s.test(l)?r+l.slice(12):l.startsWith(r)?l:`${r} ${l}`:"" 
	}).filter(Boolean).join(", ")+n 
}
function ra(a,r,t,n){
	let o=null,s=!1;
	for(let i=t;i<n;i++){
		const l=a[i];
		if(o){
			if(s){
				s=!1;
				continue 
			}
			if(l==="\\"){
				s=!0;
				continue 
			}
			l===o&&(o=null) 
		}else if(l!=='"'&&l!=="'"){
			if(l==="/"&&a[i+1]==="*"){
				const c=a.indexOf("*/",i+2);
				if(c===-1)return-1;
				i=c+1;
				continue 
			}
			if(l===r)return i 
		}else o=l 
	}
	return-1 
}
function tr(a,r,t){
	let n=0,o=null,s=!1;
	for(let i=r;i<t;i++){
		const l=a[i];
		if(o){
			if(s){
				s=!1;
				continue 
			}
			if(l==="\\"){
				s=!0;
				continue 
			}
			l===o&&(o=null) 
		}else if(l!=='"'&&l!=="'"){
			if(l==="/"&&a[i+1]==="*"){
				const c=a.indexOf("*/",i+2);
				if(c===-1)return-1;
				i=c+1;
				continue 
			}
			if(l!=="{"){
				if(l==="}"){
					if(n--,n===0)return i 
				} 
			}else n++ 
		}else o=l 
	}
	return-1 
}
function pc(a){
	const r=a.toLowerCase();
	return r==="media"||r==="supports"||r==="layer"||r==="container"||r==="document" 
}
function ar(a){
	return a.match(/^@([a-zA-Z_-]+)/)?.[1]??"" 
}
function rr(a,r){
	const t=String(a||"");
	if(!t.trim())return"";
	let n=0;
	const o=t.length;
	let s="";
	for(;n<o;){
		const i=t[n];
		if(/\s/.test(i)){
			s+=i,n++;
			continue 
		}
		if(i==="/"&&t[n+1]==="*"){
			const C=t.indexOf("*/",n+2);
			if(C===-1){
				s+=t.slice(n);
				break 
			}
			s+=t.slice(n,C+2),n=C+2;
			continue 
		}
		if(i==="@"){
			const C=n,E=ra(t,"{",n,o),$=ra(t,";",n,o);
			if($!==-1&&(E===-1||$<E)){
				ar(t.slice(C,$)).toLowerCase()!=="import"&&(s+=t.slice(C,$+1)),n=$+1;
				continue 
			}
			if(E===-1){
				s+=t.slice(C);
				break 
			}
			const O=ar(t.slice(C,E)),w=tr(t,E,o);
			if(w===-1){
				s+=t.slice(C);
				break 
			}
			const S=t.slice(E+1,w),Z=pc(O)?rr(S,r):S;
			s+=t.slice(C,E+1)+Z+"}",n=w+1;
			continue 
		}
		const l=n,c=ra(t,"{",n,o);
		if(c===-1){
			s+=t.slice(l);
			break 
		}
		const A=t.slice(l,c),p=tr(t,c,o);
		if(p===-1){
			s+=t.slice(l);
			break 
		}
		s+=dc(A,r)+t.slice(c,p+1),n=p+1 
	}
	return s 
}
function Nt(){
	er();
	const a=(0,e.computed)(()=>Tn.value.enabled&&!!Tn.value.cssText.trim()),r=(0,e.computed)(()=>a.value?rr(Tn.value.cssText||"",(function(){
		try{
			const t=typeof getScriptId=="function"?getScriptId():"";return(t?`div[script_id="${t}"]`:".phone-wrapper")+" .phone-container .chat-detail.chat-custom-css-enabled" 
		}catch{
			return".phone-container .chat-detail.chat-custom-css-enabled" 
		} 
	})()):"");
	return{
		chatCssSettings:Tn,scopedCssText:r,isActive:a,loadSettings:er,saveSettings:nr,updateSetting:(t,n)=>{
			Tn.value[t]=n,nr() 
		} 
	} 
}
const oa="phone_camera_gallery";
function or(a){
	if(!a||typeof a!="object")return null;
	const r=String(a.url??"").trim();
	return r?{
		url:r,content:String(a.content??"").trim(),prompt:String(a.prompt??"").trim() 
	}:null 
}
function ia(){
	try{
		const a=getVariables({
			type:"chat" 
		})||{},r=Te().get(a,oa);
		return Array.isArray(r)?r.map(or).filter(Boolean):[] 
	}catch(a){
		return console.warn("[chatGallery] \u8BFB\u53D6\u804A\u5929\u56FE\u5E93\u5931\u8D25(\u5FFD\u7565):",a),[] 
	} 
}
function Vt(a){
	const r=or(a),t=ia();
	if(!r)return{
		status:"invalid",items:t 
	};
	const n=r.url;
	if(t.some(s=>String(s?.url||"").trim()===n))return{
		status:"exists",items:t 
	};
	const o=[{
		url:n,content:r.content,prompt:r.prompt||"" 
	},...t];
	return(function(s){
		try{
			if(typeof insertOrAssignVariables=="function")return void insertOrAssignVariables({
				[oa]:s 
			},{
				type:"chat" 
			}) 
		}catch(i){
			console.warn("[chatGallery] insertOrAssignVariables \u4FDD\u5B58\u5931\u8D25\uFF0C\u5C1D\u8BD5 fallback:",i) 
		}
		try{
			const i=getVariables({
				type:"chat" 
			})||{},l=Te().cloneDeep(i);Te().set(l,oa,s),replaceVariables(l,{
				type:"chat" 
			}) 
		}catch(i){
			console.error("[chatGallery] \u4FDD\u5B58\u804A\u5929\u56FE\u5E93\u5931\u8D25:",i) 
		} 
	})(o),{
		status:"added",items:o 
	} 
}
// 供独立模块（不夜城等）写入共享图库
globalThis.__phoneAddToGallery=Vt;
// ===== S0-2 消息映射器统一：私聊/群聊 SFC 共用的「UI 消息 → YAML 楼层消息 / AI 提示词」单一出口 =====
// 与 SFC 内原实现逐字等价（私聊 mod-2303 超集，群聊 mod-9716 子集；群聊不会产出私聊特有类型，超集安全）
function __phoneMsgNorm(v){
	return String(v??"").replace(/\s+/g," ").trim()
}
function __phoneMsgQuotePrefix(t){
	switch(t){
		case"image":case"imgdesc":case"text-image":return"[图片]";
		case"sticker":return"[表情]";
		case"voice":return"[语音]";
		case"file":return"[文件]";
		case"link":case"browser-share":return"[链接]";
		case"location":return"[位置]";
		case"news":return"[新闻]";
		case"transfer":return"[转账]";
		default:return`[${t}]`
	}
}
function __phoneMsgQuotePrev(quoteType,quoteContent){
	const t=String(quoteType||"text").trim()||"text",c=__phoneMsgNorm(quoteContent);
	if(!c)return"";
	return t==="text"?c:`${__phoneMsgQuotePrefix(t)}${c}`
}
function __phoneMsgToYaml(msg){
	const base={t:"text",time:msg.time,me:msg.isMe};
	const qt=t=>t==="text-image"?"imgdesc":t==="browser-share"?"link":t;
	switch(msg.type){
		case"text":return{...base,t:"text",c:msg.content};
		case"quote":return{...base,t:"quote",c:msg.content,quote:msg.quote?{name:msg.quote.name,t:qt(msg.quote.type),c:msg.quote.content}:void 0};
		case"voice":return{...base,t:"voice",c:msg.voiceText||msg.content};
		case"image":{
			const o={...base,t:"image",c:msg.content};
			if(msg.description)o.desc=msg.description;
			if(msg.prompt)o.prompt=msg.prompt;
			return o
		}
		case"text-image":{
			const o={...base,t:"imgdesc",c:msg.content};
			if(msg.prompt)o.prompt=msg.prompt;
			return o
		}
		case"sticker":return{...base,t:"sticker",c:msg.content};
		case"transfer":return{...base,t:"transfer",amt:parseFloat(msg.amount||"0"),note:msg.note};
		case"transfer-accepted":return{...base,t:"transfer-accepted",amt:parseFloat(msg.amount||"0")};
		case"transfer-rejected":return{...base,t:"transfer-rejected",amt:parseFloat(msg.amount||"0")};
		case"call-ended":return{...base,t:"call-ended",duration:msg.duration};
		case"file":return{...base,t:"file",name:msg.filename,size:msg.filesize,desc:msg.description};
		case"browser-share":return{...base,t:"link",title:msg.title,source:msg.source,preview:msg.description,url:msg.url};
		case"poke":return{...base,t:"poke"};
		case"listen-together":return{...base,t:"listen-together"};
		case"listen-accepted":return{...base,t:"listen-accepted"};
		case"listen-rejected":return{...base,t:"listen-rejected"};
		default:return{...base,t:"text",c:msg.content}
	}
}
function __phoneMsgPromptText(msg,__peer){
	const peer=__peer||"对方";
	switch(msg.type){
		case"text":return`[文字] ${msg.content}`;
		case"quote":{
			const qn=__phoneMsgNorm(msg.quote?.name),qp=msg.quote?__phoneMsgQuotePrev(String(msg.quote.type??"text"),String(msg.quote.content??"")):"",qb=__phoneMsgNorm(msg.content);
			const qi=qn&&qp?`${qn}:${qp}`:qn||qp;
			return`[引用|${qi}]${qb}`
		}
		case"voice":return`[语音] ${msg.voiceText||msg.content}`;
		case"image":{
			const rc=__phoneMsgNorm(msg.content),d=__phoneMsgNorm(msg.description);
			// 我方图片：不把链接发给 AI，只发送「图片内容/描述」
			if(msg.isMe&&/^(https?:\/\/|data:image\/)/i.test(String(rc||"").trim()))return d?`[图片] ${d}`:"[图片]";
			return d?`[图片] ${d}`:`[图片] ${rc}`
		}
		case"text-image":return`[图片描述] ${msg.content}`;
		case"sticker":return`[表情包] ${msg.content}`;
		case"transfer":return`[转账] ¥${msg.amount}${msg.note?` 备注: ${msg.note}`:""}`;
		case"transfer-accepted":return`[系统]我方接受转账`;
		case"transfer-rejected":return`[系统]我方拒绝转账`;
		case"file":return`[文件] ${msg.filename}${msg.description?` - ${msg.description}`:""}`;
		case"browser-share":return`[链接] ${msg.title}${msg.url?` - ${msg.url}`:""}`;
		case"call-ended":return`[通话结束] 时长: ${msg.duration}`;
		case"poke":return`[系统]用户对${peer}发送戳一戳`;
		case"listen-accepted":return`[系统]${msg.isMe?"我方":"对方"}接受一起听邀请`;
		case"listen-rejected":return`[系统]${msg.isMe?"我方":"对方"}拒绝一起听邀请`;
		case"listen-together":return`[一起听]用户邀请${peer}一起听音乐`;
		default:return msg.content||""
	}
}
globalThis.__phoneMsgToYaml=__phoneMsgToYaml;
globalThis.__phoneMsgPromptText=__phoneMsgPromptText;
globalThis.__phoneMsgNorm=__phoneMsgNorm;
globalThis.__phoneMsgQuotePrev=__phoneMsgQuotePrev;
// ===== 图片版本栈统一约定：聊天内所有 AI 生图/重roll 入口（现有+未来新增）必须经 __phoneImgVersNext 维护版本，
//       YAML 侧统一写 vers 数组（>1 条才落盘），本地侧统一写 versions；禁止各入口自写内联版本逻辑 =====
function __phoneImgVersNext(prevUrl,nextUrl,existing){
	const vers=(Array.isArray(existing)?existing:[]).filter(q=>typeof q==="string"&&q);
	const prev=String(prevUrl||"").trim(),next=String(nextUrl||"").trim();
	if(!next)return{
		vers:[],current:"" 
	};
	if(prev&&!vers.includes(prev))vers.push(prev);
	vers.includes(next)||vers.push(next);
	return{
		vers:vers.length>1?vers:[],current:next 
	} 
}
globalThis.__phoneImgVersNext=__phoneImgVersNext;
// 统一版本栈读取接口：所有入口一律经此操作版本（参数=版本数组, 当前URL），未来加减功能只改这里
globalThis.__phoneImgGen={
	pushVers:__phoneImgVersNext,
	versOf(v){return Array.isArray(v)?v.filter(q=>typeof q=="string"&&q):[]},
	idxOf(v,cur){const a=this.versOf(v),i=a.indexOf(cur);return i>=0?i:a.length-1},
	flip(v,cur,delta){const a=this.versOf(v);if(a.length<2)return null;const i=this.idxOf(v,cur)+delta;return i<0||i>=a.length?null:a[i]},
	canPrev(v,cur){return this.versOf(v).length>1&&this.idxOf(v,cur)>0},
	canNext(v,cur){const a=this.versOf(v);return a.length>1&&this.idxOf(v,cur)<a.length-1}
};
// ===== S0-1 平台门面：环境差异（宿主文档/窗口、绝对URL、CSRF、安全落盘、图库）单出口 =====
// 挂 globalThis（词法名 PF 已被 settings 组件占用，不可重复声明）
globalThis.PF={
	absUrl(u){
		try{
			return typeof globalThis.__phoneAbsUrl=="function"?globalThis.__phoneAbsUrl(u):u
		}catch(e){
			return u
		}
	},
	hostWin(){return Jt()},
	hostDoc(){return an()},
	async csrf(){
		try{
			if(typeof globalThis.__aaPrefetchCsrf=="function"){
				const t=await globalThis.__aaPrefetchCsrf();
				if(t)return t
			}
		}catch{}
		try{
			const h=(globalThis.getRequestHeaders&&globalThis.getRequestHeaders())||{},t=h["X-CSRF-Token"]||h["x-csrf-token"];
			if(t)return t
		}catch{}
		try{
			const r=await fetch(`/csrf-token?_=${Date.now()}`,{credentials:"include",cache:"no-store"});
			if(r.ok){
				const j=await r.json().catch(()=>null);
				if(j&&j.token)return j.token
			}
		}catch{}
		return""
	},
	saveChatSafe(){
		return typeof globalThis.__aaSaveChat=="function"?globalThis.__aaSaveChat():Promise.resolve()
	},
	gallery:{
		add(it){return Vt(it)}
	}
};
// 从帖子数组收集可访问 URL 的图片进图库（去重，幂等，供动态/主页等载入后批量归集）
function __phoneCollectPostImages(a){
	try{
		if(!Array.isArray(a))return;
		for(const r of a){
			try{
				const t=String(r?.imageUrl||"").trim();
				let n=t;
				if(!n){
					const o=String(r?.image||"").trim();
					if(/^(https?:|data:|blob:|tauri:|\/|\.\/)/i.test(o)||/\.(png|jpe?g|gif|webp|avif|bmp|svg)(\?|#|$)/i.test(o))n=o;
				}
				if(!n)continue;
				if(/^(tauri|asset|file):/i.test(n))n=(globalThis.__phoneAbsUrl||(x=>x))(n);else if(!/^(https?:|data:|blob:)/i.test(n)&&("/"===n[0]||"./"===n.slice(0,2)))n=(globalThis.__phoneAbsUrl||(x=>x))(n);
				if(n&&/^(https?:|data:|blob:|tauri:)/i.test(n)){
					// 归集时顺手解析帖子 prompt（结构化对象按当前模式转文本，字符串原样），供图库查看提示词
					let __pt="";
					try{
						const __src=r?.prompt;
						if(typeof __src=="string")__pt=__src.trim();
						else if(__src&&typeof __src=="object"){
							let __md="tags";
							try{
								__md=(0,En.loadNovelAiConfig)().promptComposeMode||"tags" 
							}catch{}
							__pt=String((0,Fn.buildPromptRequestByMode)(__src,__md).promptText||"").trim() 
						}
					}catch(__e){}
					globalThis.PF.gallery.add({
						url:n,content:String(r?.content||r?.title||"").slice(0,60),prompt:__pt
					})
				}
			}catch(s){}
		}
	}catch(r){
		console.warn("[chatGallery] \u6536\u96C6\u5E16\u5B50\u56FE\u7247\u5931\u8D25(\u5FFD\u7565):",r);
	}
}

// ===== S-OPS 消息操作面板（编辑/删除/重roll：底层块手术 + UI；调用方为 99-20 私聊/群聊 recall handler）=====
function __phoneMsgBlockApply(targetName, tavernRef, updater, chatType) {
  const ct = chatType || "private";
  if (!tavernRef || typeof tavernRef.messageId !== "number") throw new Error("消息缺少楼层定位（tavern）");
  const rows = getChatMessages(String(tavernRef.messageId));
  if (!rows || rows.length === 0) throw new Error("找不到要更新的楼层");
  const original = String(rows[0].message || "");
  const esc = String(targetName ?? "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const re = new RegExp('<chat_history[^>]*\\btarget="' + esc + '"[^>]*\\btype="' + ct + '"[^>]*>([\\s\\S]*?)</chat_history>', "g");
  const blocks = []; let m;
  while ((m = re.exec(original)) !== null) blocks.push({ start: m.index, end: re.lastIndex, full: m[0], yaml: m[1] || "" });
  re.lastIndex = 0;
  const block = blocks[tavernRef.blockIndex];
  if (!block) throw new Error("未找到对应的 chat_history 块");
  const ylib = globalThis.YAML || globalThis.jsyaml;
  if (!ylib) throw new Error("YAML 库不可用");
  const data = ylib.parse(String(block.yaml || "").trim());
  const drop = updater(data);
  if (drop && drop.__dropBlock) return original.slice(0, block.start) + original.slice(block.end);
  const newYaml = ylib.stringify(data).trim();
  const startTagEnd = block.full.indexOf(">") + 1;
  const startTag = startTagEnd > 0 ? block.full.slice(0, startTagEnd) : ('<chat_history target="' + targetName + '" type="' + ct + '">');
  const newBlock = startTag + "\n" + newYaml + "\n</chat_history>";
  return original.slice(0, block.start) + newBlock + original.slice(block.end);
}

// 重roll准备：删除指定块中的非 me 消息（AI 回复），保留用户消息；块空则整块移除
function __phoneMsgDropNonMeInBlock(targetName, tavernRef, chatType) {
  return __phoneMsgBlockApply(targetName, tavernRef, data => {
    if (!data || typeof data !== "object" || !Array.isArray(data.messages)) throw new Error("chat_history.messages 不是数组");
    data.messages = data.messages.filter(msg => msg && typeof msg === "object" && msg.me);
    if (data.messages.length === 0) return { __dropBlock: true };
  }, chatType);
}

function __phoneMsgOpsOpen(opts) {
  const o = opts || {};
  const old = document.getElementById("aa-phone-msg-ops"); if (old) old.remove();
  const ov = document.createElement("div");
  ov.id = "aa-phone-msg-ops";
  ov.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,0.45);z-index:2147483647;display:flex;align-items:flex-end;justify-content:center;";
  const sheet = document.createElement("div");
  sheet.style.cssText = "width:86%;max-width:360px;margin:0 auto 14px;background:#fff;border-radius:14px;overflow:hidden;box-shadow:0 -4px 24px rgba(0,0,0,0.2);font-family:inherit;";
  ov.appendChild(sheet);
  const close = () => { try { ov.remove(); } catch (e) { } };
  ov.addEventListener("click", e => { if (e.target === ov) close(); });
  const mkRow = (label, color) => {
    const b = document.createElement("button");
    b.textContent = label;
    b.style.cssText = "display:block;width:100%;padding:14px 16px;border:none;background:#fff;font-size:15px;color:" + color + ";text-align:center;cursor:pointer;border-top:1px solid #f0f0f0;font-family:inherit;";
    return b;
  };
  const preview = String(o.content ?? "").replace(/\s+/g, " ").slice(0, 30);
  const title = document.createElement("div");
  title.textContent = (o.isMe ? "我的消息" : "对方消息") + (preview ? "：" + preview : "");
  title.style.cssText = "padding:14px 16px 10px;font-size:12px;color:#999;text-align:center;word-break:break-all;";
  const confirmRow = (label, color, fn) => {
    const b = mkRow(label, color); let armed = false;
    b.onclick = () => {
      if (!armed) { armed = true; b.textContent = "确认" + label + "？"; b.style.fontWeight = "600"; return; }
      close(); try { fn(); } catch (e) { console.warn("[MsgOps] 操作失败(同步):", e); }
    };
    return b;
  };
  const showEditor = () => {
    sheet.textContent = "";
    const ta = document.createElement("textarea");
    ta.value = String(o.content ?? "");
    ta.style.cssText = "display:block;width:calc(100% - 32px);margin:12px 16px 0;height:110px;border:1px solid #e0e0e0;border-radius:8px;padding:8px;font-size:14px;resize:none;outline:none;font-family:inherit;box-sizing:border-box;";
    sheet.appendChild(ta);
    const save = mkRow("保存", "#4a6fbf");
    save.onclick = () => { const v = ta.value; if (!String(v).trim()) { ta.focus(); return; } close(); try { o.onEdit(String(v)); } catch (e) { console.warn("[MsgOps] 保存失败:", e); } };
    const cancel = mkRow("取消", "#999"); cancel.onclick = close;
    sheet.appendChild(save); sheet.appendChild(cancel);
  };
  const showMenu = () => {
    sheet.textContent = "";
    sheet.appendChild(title);
    if (typeof o.onEdit === "function") { const b = mkRow("编辑", "#333"); b.onclick = showEditor; sheet.appendChild(b); }
    if (typeof o.onDelete === "function") sheet.appendChild(confirmRow("删除", "#d9534f", o.onDelete));
    const cancel = mkRow("取消", "#999"); cancel.onclick = close; sheet.appendChild(cancel);
  };
  showMenu();
  document.body.appendChild(ov);
}
globalThis.__phoneMsgBlockApply = __phoneMsgBlockApply;
globalThis.__phoneMsgDropNonMeInBlock = __phoneMsgDropNonMeInBlock;
globalThis.__phoneMsgOps = { open: __phoneMsgOpsOpen };

;/*O3 手机数据访问层（聊天级唯一真源：同一角色不同聊天窗口独立手机数据）*/
try{
        const __BI_ENTRY_NAME="[basic_info]角色与群聊信息";
        function __phoneSkeletonUser(){
                let name="";
                try{name=String(ST.getContext().name1||"").trim()}catch(e){}
                try{if(!name)name=String(ST.name1||"").trim()}catch(e){}
                return {id:"user",name:name||"用户",nickname:"",avatar:"",email:"",bio:"",state:"在线"};
        }
        function __phoneSkeleton(){
                return {user:__phoneSkeletonUser(),characters:[],groups:[],randomAvatars:[],backgrounds:[],map:{name:"",districts:[]}};
        }
        // 归一化：补默认字段；isFriend 缺省视为好友（兼容迁移的旧数据）；墓碑字段丢弃
        function __phoneNormalize(pd){
                const p=pd&&typeof pd==="object"?pd:{};
                if(!p.user||typeof p.user!=="object")p.user=__phoneSkeletonUser();
                if(!Array.isArray(p.characters))p.characters=[];
                if(!Array.isArray(p.groups))p.groups=[];
                if(!Array.isArray(p.randomAvatars))p.randomAvatars=[];
                if(!Array.isArray(p.backgrounds))p.backgrounds=[];
                if(!p.map||typeof p.map!=="object")p.map={name:"",districts:[]};
                p.characters.forEach(c=>{if(c&&typeof c==="object"&&typeof c.isFriend==="undefined")c.isFriend=true});
                p.groups.forEach(g=>{if(g&&typeof g==="object"&&typeof g.isFriend==="undefined")g.isFriend=true});
                delete p.deleted;
                return p;
        }
        // 唯一真源读取：聊天级；空则一次性从角色级迁移（幂等，角色级数据保留不删）
        async function __phoneLoadData(){
                let pd=null;
                try{const v=getVariables({type:"chat"})||{};pd=v.phone_data&&typeof v.phone_data==="object"?v.phone_data:null}catch(e){}
                if(!pd){
                        let legacy=null;
                        try{const cv=getVariables({type:"character"})||{};legacy=cv.phone_data&&typeof cv.phone_data==="object"?cv.phone_data:null}catch(e){}
                        if(legacy){pd=JSON.parse(JSON.stringify(legacy));console.info("[Data] 已从角色级变量迁移手机数据到聊天级")}
                }
                const next=__phoneNormalize(pd||__phoneSkeleton());
                try{
                        const v=getVariables({type:"chat"})||{};
                        if(!(v.phone_data&&typeof v.phone_data==="object"))await insertOrAssignVariables({phone_data:next},{type:"chat"});
                }catch(e){console.warn("[Data] 聊天级初始化写入失败(忽略):",e)}
                return next;
        }
        // basic_info 文本生成（仅 isFriend!==false 的好友/群聊进快照）
        function __phoneBasicInfoText(pd){
                const lines=[];
                const chars=(Array.isArray(pd.characters)?pd.characters:[]).filter(c=>c&&c.isFriend!==false);
                if(chars.length>0){
                        lines.push("角色列表:");
                        for(const c of chars){const n=String(c.name||"").trim();if(!n)continue;const k=String(c.nickname||"").trim();lines.push(k?`  - ${n} (网名: ${k})`:`  - ${n}`)}
                        lines.push("");
                }
                const grps=(Array.isArray(pd.groups)?pd.groups:[]).filter(g=>g&&g.isFriend!==false);
                if(grps.length>0){
                        lines.push("群聊列表:");
                        for(const g of grps){const n=String(g.name||"").trim();if(n)lines.push(`  - ${n}`)}
                        lines.push("");
                }
                if(pd.user&&typeof pd.user==="object"){
                        const n=String(pd.user.name||"").trim()||"{{user}}";const k=String(pd.user.nickname||"").trim();
                        lines.push("用户信息:");
                        lines.push(k?`  - ${n} (网名: ${k})`:`  - ${n}`);
                }
                return lines.join("\n");
        }
        // 单向快照：条目存在才覆盖（不创建），永不读回
        async function __phoneSyncSnapshot(reason){
                try{
                        const wb=(typeof getCharWorldbookNames==="function")&&getCharWorldbookNames("current")?.primary;
                        if(!wb)return false;
                        const entries=await getWorldbook(wb);
                        const bi=entries&&entries.find(x=>x.name===__BI_ENTRY_NAME);
                        if(!bi)return false;
                        const pd=await __phoneLoadData();
                        const text=__phoneBasicInfoText(pd);
                        if(String(bi.content||"")===text)return false;
                        await updateWorldbookWith(wb,arr=>arr.map(x=>x.name===__BI_ENTRY_NAME?{...x,content:text}:x));
                        console.info("[Data] basic_info 单向快照已更新:",reason||"save");
                        return true;
                }catch(e){console.warn("[Data] basic_info 快照失败(忽略):",e);return false}
        }
        // 唯一写入口：合并写聊天级（insertOrAssign 保留其他聊天变量）+ 单向快照 + 刷列表
        async function __phoneSaveData(next,reason){
                const pd=__phoneNormalize(next);
                await insertOrAssignVariables({phone_data:pd},{type:"chat"});
                try{await __phoneSyncSnapshot(reason||"save")}catch(e){}
                try{await __phoneSyncAfterWrite(reason||"save")}catch(e){}
                return pd;
        }
        const __norm=s=>String(s==null?"":s).trim();
        const __findChar=(pd,name)=>(pd.characters||[]).find(x=>__norm(x&&x.name)===__norm(name)||(__norm(name)&&__norm(x&&x.nickname)===__norm(name)));
        // 添加联系人（唯一添加入口）：查重→候选池 isFriend:false（已存在则回落候选池并更新资料）
        async function __phoneAddContact(contact,reason){
                const c=contact&&typeof contact==="object"?contact:{};
                const name=__norm(c.name),nick=__norm(c.nickname);
                if(!name&&!nick)throw new Error("联系人缺少名字");
                const pd=await __phoneLoadData();
                const existing=__findChar(pd,name||nick);
                if(existing){
                        existing.isFriend=false;
                        existing.nickname=nick||existing.nickname||"";
                        const __av=c.avatar||c.avatarUrl;if(__av)existing.avatar=__av;
                        if(c.chatBg)existing.chatBg=c.chatBg;
                        if(c.dynamicBg)existing.dynamicBg=c.dynamicBg;
                        if(c.onlineStyle)existing.onlineStyle=c.onlineStyle;
                        if(c.email)existing.email=c.email;
                        if(c.bio)existing.bio=c.bio;
                        if(c.state)existing.state=c.state;
                        if(!existing.name&&name)existing.name=name;
                        await __phoneSaveData(pd,reason||"add_contact");
                        return {updated:true,name:existing.name};
                }
                const nc={id:`char_${Date.now().toString(36)}${Math.random().toString(36).slice(2,6)}`,name,nickname:nick,avatar:c.avatar||c.avatarUrl||"",email:c.email||"",bio:c.bio||"",state:c.state||"",chatBg:c.chatBg||"",dynamicBg:c.dynamicBg||"",onlineStyle:c.onlineStyle||"",isFriend:false};
                pd.characters.push(nc);
                await __phoneSaveData(pd,reason||"add_contact");
                return {added:true,name};
        }
        // 确认好友：候选池→信息列表
        async function __phoneAcceptFriend(name,reason){
                const pd=await __phoneLoadData();
                const c=__findChar(pd,name);
                if(!c)throw new Error("找不到联系人:"+name);
                c.isFriend=true;
                await __phoneSaveData(pd,reason||"accept_friend");
                return true;
        }
        // 删除好友：回落候选池（档案与楼层聊天记录保留）
        async function __phoneRemoveFriend(name,reason){
                const pd=await __phoneLoadData();
                const c=__findChar(pd,name);
                if(!c)throw new Error("找不到联系人:"+name);
                c.isFriend=false;
                await __phoneSaveData(pd,reason||"remove_friend");
                return true;
        }
        // 彻底删除（仅候选池用）：characters/groups splice
        async function __phoneDeleteContact(kind,index,reason){
                const pd=await __phoneLoadData();
                if(kind==="group"){
                        if(!Array.isArray(pd.groups)||index<0||index>=pd.groups.length)throw new Error("群聊索引无效");
                        pd.groups.splice(index,1);
                }else{
                        if(!Array.isArray(pd.characters)||index<0||index>=pd.characters.length)throw new Error("联系人索引无效");
                        pd.characters.splice(index,1);
                }
                await __phoneSaveData(pd,reason||"delete_contact");
                return true;
        }
        async function __phoneSyncAfterWrite(reason){
                try{pe.chat.chatList=(0,Ue.f6)();console.info("[Data] 聊天列表已刷新:",reason||"manual")}catch(e){console.warn("[Data] 聊天列表刷新失败(忽略):",e)}
        }
        globalThis.__phoneLoadData=__phoneLoadData;
        globalThis.__phoneSaveData=__phoneSaveData;
        globalThis.__phoneAddContact=__phoneAddContact;
        globalThis.__phoneAcceptFriend=__phoneAcceptFriend;
        globalThis.__phoneRemoveFriend=__phoneRemoveFriend;
        globalThis.__phoneDeleteContact=__phoneDeleteContact;
        globalThis.__phoneSyncSnapshot=__phoneSyncSnapshot;
        globalThis.__phoneSyncAfterWrite=__phoneSyncAfterWrite;
        globalThis.__phoneBasicInfoText=__phoneBasicInfoText;
}catch(__e){console.warn("[Data] 手机数据访问层初始化失败:",__e)}

;/*O3 手机全局刷新（切聊天/手动添加角色/手动刷新共用入口）*/
try{
	pe.refreshTick=0;
	async function __phoneRefreshAll(reason){
		try{
			pe.refreshTick=(pe.refreshTick||0)+1;
			pe.chat.activeConversationId=null;
			pe.chat.showProfile=false;
			try{So()}catch(e){}
			try{window.dispatchEvent(new Event("aa-phone-refresh"))}catch(e){}
			console.info("[Refresh] 手机数据已刷新:",reason||"manual","tick="+pe.refreshTick);
		}catch(e){
			console.warn("[Refresh] 手机刷新失败:",e)
		}
	}
	globalThis.__phoneRefreshAll=__phoneRefreshAll;
}catch(__e){}

;/*O3 角色/群聊编辑弹窗（挂载式独立 app 实例：每次全新 mount/unmount，无缓存槽撞号/patch 跳过风险；launcher 经 globalThis 供 99-20/99-30 跨段调用）*/
(function(){
	const __nrm=s=>String(s==null?"":s).trim();
	let __ecStyleDone=false;
	const __ecCss=".ec-overlay{position:absolute;inset:0;background:rgba(0,0,0,.4);display:flex;align-items:center;justify-content:center;z-index:10000;padding:20px;box-sizing:border-box;border-radius:inherit}.ec-modal{width:300px;max-width:92%;max-height:86%;overflow-y:auto;background:#fff;border-radius:16px;padding:18px 16px;box-shadow:0 20px 40px rgba(0,0,0,.2)}.ec-title{font-size:16px;font-weight:600;color:#1E293B;margin-bottom:14px;text-align:center}.ec-field{margin-bottom:10px}.ec-label{display:block;font-size:12px;color:#64748B;margin-bottom:4px}.ec-input,.ec-textarea{width:100%;box-sizing:border-box;border:1px solid #E2E8F0;border-radius:8px;padding:8px 10px;font-size:13px;color:#334155;outline:none;background:#F8FAFC;font-family:inherit}.ec-textarea{resize:vertical;min-height:48px}.ec-row{display:flex;gap:8px;margin-top:14px}.ec-btn{flex:1;padding:10px;border:none;border-radius:10px;font-size:14px;cursor:pointer;font-family:inherit}.ec-btn-ghost{background:#F1F5F9;color:#64748B}.ec-btn-primary{background:linear-gradient(135deg,#8FB8ED,#7AA8E0);color:#fff}.ec-btn-danger{background:linear-gradient(135deg,#EF4444,#DC2626);color:#fff}";
	function __ecEnsureStyle(doc){
		if(__ecStyleDone)return;
		try{
			if(doc.getElementById("phone-ec-modal-style")){__ecStyleDone=true;return}
			const st=doc.createElement("style");st.id="phone-ec-modal-style";st.textContent=__ecCss;(doc.head||doc.documentElement).appendChild(st);__ecStyleDone=true;
		}catch(e){console.warn("[EC] 弹窗样式注入失败:",e)}
	}
	function __ecHost(){
		let a=null;
		try{
			const o=typeof getScriptId=="function"?getScriptId():"",s=typeof Za=="function"?Za(String(o||"")):null,i=o&&s?s.querySelector(`div[script_id="${o}"]`):null,l=i&&i.querySelector(".phone-container")||s&&s.querySelector(".phone-container")||document.querySelector(".phone-container");
			if(l&&l.getBoundingClientRect().width>0)a=l;
		}catch(e){}
		const r=a&&a.ownerDocument||document,t=r.createElement("div");
		if(a){t.style.cssText="position:absolute;inset:0;z-index:100000;pointer-events:auto";a.appendChild(t)}
		else{t.style.cssText="position:fixed;inset:0;z-index:100000;pointer-events:auto";r.body.appendChild(t)}
		__ecEnsureStyle(r);
		return t;
	}
	function __ecMount(component,props){
		return new Promise(resolve=>{
			const host=__ecHost(),el=host.ownerDocument.createElement("div");
			host.appendChild(el);
			let done=false;
			const close=out=>{
				if(done)return;done=true;
				resolve(out||null);
				setTimeout(()=>{try{app.unmount()}catch(e){}try{host.remove()}catch(e2){}},200);
			};
			const app=e.createApp(component,Object.assign({},props,{
				onConfirm:v=>close(v),
				onCancel:()=>close(null),
				onDelete:()=>close({__deleted:true})
			}));
			app.mount(el);
		});
	}
	const __ecFld=(l,v,ph,ta)=>e.createElementVNode("div",{class:"ec-field"},[
		e.createElementVNode("label",{class:"ec-label"},l),
		e.withDirectives(e.createElementVNode(ta?"textarea":"input",{
			class:ta?"ec-textarea":"ec-input",placeholder:ph||"",rows:ta?"2":null,
			"onUpdate:modelValue":$=>v.value=$
		},null,512),[[e.vModelText,v.value]])
	]);
	// 角色/群聊共用表单：fields 决定渲染哪些字段（ref 表）
	function __ecFormComp(fields,titleFn,deletable){
		return e.defineComponent({
			props:{initial:{type:Object,default:function(){return{}}},title:{type:String,default:""}},
			emits:["confirm","cancel","delete"],
			setup(a,{emit:r}){
				const refs={};
				for(const f of fields)refs[f.key]=(0,e.ref)(String(a.initial&&a.initial[f.key]||""));
				const n=()=>r("cancel");
				const ok=()=>{
					const out={};
					for(const f of fields)out[f.key]=__nrm(refs[f.key].value);
					out.__title=a.title;
					r("confirm",out);
				};
				return()=>e.createElementVNode("div",{class:"ec-overlay",onClick:e.withModifiers(n,["self"])},[
					e.createElementVNode("div",{class:"ec-modal"},[
						e.createElementVNode("div",{class:"ec-title"},titleFn(a)),
						...fields.map(f=>__ecFld(f.label,refs[f.key],f.ph,f.ta)),
						e.createElementVNode("div",{class:"ec-row"},[
							deletable?e.createElementVNode("button",{class:"ec-btn ec-btn-danger",type:"button",onClick:()=>r("delete")},"删除"):null,
							e.createElementVNode("button",{class:"ec-btn ec-btn-ghost",type:"button",onClick:n},"取消"),
							e.createElementVNode("button",{class:"ec-btn ec-btn-primary",type:"button",onClick:ok},"保存")
						])
					])
				]);
			}
		});
	}
	const __contactFields=[
		{key:"name",label:"名字（可空）",ph:""},
		{key:"nickname",label:"网名（必填）",ph:"请输入网名"},
		{key:"avatar",label:"头像链接（可选）",ph:"https://..."},
		{key:"onlineStyle",label:"在线风格（选填）",ph:"一句话描述对方线上聊天习惯（可空）",ta:true},
		{key:"email",label:"邮箱（可选）",ph:"可留空"},
		{key:"bio",label:"简介（可选）",ph:"一句话介绍（可空）",ta:true},
		{key:"state",label:"状态（可选）",ph:"在线"},
		{key:"chatBg",label:"聊天背景链接（可选）",ph:"https://..."},
		{key:"dynamicBg",label:"动态背景链接（可选）",ph:"https://..."}
	];
	const __groupFields=[
		{key:"name",label:"群聊名称（必填）",ph:"请输入群名"},
		{key:"avatar",label:"群头像链接（可选）",ph:"https://..."},
		{key:"chatBg",label:"聊天背景链接（可选）",ph:"https://..."},
		{key:"members",label:"重要成员（逗号分隔，可选）",ph:"成员A, 成员B"}
	];
	const __ecContactComp=__ecFormComp(__contactFields,a=>"编辑角色资料",false);
	const __ecGroupAddComp=__ecFormComp(__groupFields,a=>"新增群聊",false);
	const __ecGroupEditComp=__ecFormComp(__groupFields,a=>"编辑群聊",true);
	async function __phoneEditContact(rawName){
		try{
			const L=globalThis.__phoneLoadData,S=globalThis.__phoneSaveData;
			if(!L||!S){Ie.error("数据层未就绪");return}
			const pd=await L(),nm=__nrm(rawName);
			const c=(pd.characters||[]).find(x=>x&&(__nrm(x.name)===nm||(nm&&__nrm(x.nickname)===nm)));
			if(!c){Ie.error("找不到角色："+nm);return}
			const out=await __ecMount(__ecContactComp,{initial:{
				name:c.name||"",nickname:c.nickname||"",avatar:c.avatar||c.avatarUrl||"",onlineStyle:c.onlineStyle||"",email:c.email||"",bio:c.bio||"",state:c.state||"",chatBg:c.chatBg||"",dynamicBg:c.dynamicBg||""
			}});
			if(!out)return;
			const nn=out.name;
			if(!nn&&!__nrm(c.name)){Ie.error("名字不能为空");return}
			if(nn&&nn!==c.name&&(pd.characters||[]).some(x=>x!==c&&(__nrm(x.name)===nn||__nrm(x.nickname)===nn))){Ie.error("名字已存在："+nn);return}
			Object.assign(c,{name:nn||c.name,nickname:out.nickname,avatar:out.avatar||c.avatar||"",onlineStyle:out.onlineStyle,email:out.email,bio:out.bio,state:out.state,chatBg:out.chatBg,dynamicBg:out.dynamicBg});
			await S(pd,"edit_contact");
			Ie.success("已保存角色资料");
		}catch(err){console.error("[EC] 编辑角色失败:",err),Ie.error("编辑角色失败："+(err&&err.message||err))}
	}
	async function __phoneAddGroup(){
		try{
			const L=globalThis.__phoneLoadData,S=globalThis.__phoneSaveData;
			if(!L||!S){Ie.error("数据层未就绪");return}
			const pd=await L();
			const out=await __ecMount(__ecGroupAddComp,{});
			if(!out)return;
			const name=out.name;
			if(!name){Ie.error("群聊名称必填");return}
			pd.groups=Array.isArray(pd.groups)?pd.groups:[];
			if(pd.groups.some(g=>g&&__nrm(g.name)===name)){Ie.error("群聊已存在："+name);return}
			const members=out.members.split(/[,，]/).map(__nrm).filter(Boolean);
			pd.groups.push({id:"group_"+Date.now().toString(36)+Math.random().toString(36).slice(2,6),name:name,avatar:out.avatar||"",chatBg:out.chatBg||"",mainMembers:members,members:members.length||0});
			await S(pd,"add_group");
			Ie.success("已新增群聊 "+name);
		}catch(err){console.error("[EC] 新增群聊失败:",err),Ie.error("新增群聊失败："+(err&&err.message||err))}
	}
	async function __phoneEditGroup(rawName){
		try{
			const L=globalThis.__phoneLoadData,S=globalThis.__phoneSaveData;
			if(!L||!S){Ie.error("数据层未就绪");return}
			const pd=await L(),nm=__nrm(rawName);
			pd.groups=Array.isArray(pd.groups)?pd.groups:[];
			const gi=pd.groups.findIndex(g=>g&&__nrm(g.name)===nm);
			if(gi<0){Ie.error("找不到群聊："+nm);return}
			const g=pd.groups[gi];
			const out=await __ecMount(__ecGroupEditComp,{initial:{
				name:g.name||"",avatar:g.avatar||"",chatBg:g.chatBg||"",members:Array.isArray(g.mainMembers)?g.mainMembers.join(", "):""
			}});
			if(!out)return;
			if(out.__deleted){pd.groups.splice(gi,1),await S(pd,"delete_group"),Ie.info("群聊已删除");return}
			const nn=out.name;
			if(!nn){Ie.error("群聊名称必填");return}
			if(nn!==g.name&&pd.groups.some((x,i)=>i!==gi&&x&&__nrm(x.name)===nn)){Ie.error("群名已存在："+nn);return}
			const members=out.members.split(/[,，]/).map(__nrm).filter(Boolean);
			Object.assign(g,{name:nn,avatar:out.avatar||g.avatar||"",chatBg:out.chatBg||g.chatBg||"",mainMembers:members,members:members.length||0});
			await S(pd,"edit_group");
			Ie.success("群聊已保存");
		}catch(err){console.error("[EC] 编辑群聊失败:",err),Ie.error("编辑群聊失败："+(err&&err.message||err))}
	}
	globalThis.__phoneEditContact=__phoneEditContact;
	globalThis.__phoneAddGroup=__phoneAddGroup;
	globalThis.__phoneEditGroup=__phoneEditGroup;
})();

;/*O3 活绑定暴露（跨模块共享；getter/setter 复刻单脚本作用域语义）*/
try{Object.defineProperty(globalThis,"$a",{get:()=>$a,set:v=>$a=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"At",{get:()=>At,set:v=>At=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"Cn",{get:()=>Cn,set:v=>Cn=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"Ct",{get:()=>Ct,set:v=>Ct=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"Da",{get:()=>Da,set:v=>Da=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"En",{get:()=>En,set:v=>En=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"Fe",{get:()=>Fe,set:v=>Fe=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"Fn",{get:()=>Fn,set:v=>Fn=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"Ft",{get:()=>Ft,set:v=>Ft=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"Ga",{get:()=>Ga,set:v=>Ga=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"Ia",{get:()=>Ia,set:v=>Ia=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"Ie",{get:()=>Ie,set:v=>Ie=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"In",{get:()=>In,set:v=>In=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"Je",{get:()=>Je,set:v=>Je=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"Jt",{get:()=>Jt,set:v=>Jt=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"Ke",{get:()=>Ke,set:v=>Ke=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"Kt",{get:()=>Kt,set:v=>Kt=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"La",{get:()=>La,set:v=>La=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"Le",{get:()=>Le,set:v=>Le=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"Ma",{get:()=>Ma,set:v=>Ma=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"Mo",{get:()=>Mo,set:v=>Mo=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"NightCity",{get:()=>NightCity,set:v=>NightCity=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"Nt",{get:()=>Nt,set:v=>Nt=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"Oa",{get:()=>Oa,set:v=>Oa=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"Pa",{get:()=>Pa,set:v=>Pa=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"Qa",{get:()=>Qa,set:v=>Qa=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"Qe",{get:()=>Qe,set:v=>Qe=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"Ra",{get:()=>Ra,set:v=>Ra=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"Sa",{get:()=>Sa,set:v=>Sa=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"Si",{get:()=>Si,set:v=>Si=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"So",{get:()=>So,set:v=>So=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"Ta",{get:()=>Ta,set:v=>Ta=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"Te",{get:()=>Te,set:v=>Te=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"Ua",{get:()=>Ua,set:v=>Ua=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"Ue",{get:()=>Ue,set:v=>Ue=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"Va",{get:()=>Va,set:v=>Va=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"Wa",{get:()=>Wa,set:v=>Wa=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"We",{get:()=>We,set:v=>We=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"Wn",{get:()=>Wn,set:v=>Wn=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"Xa",{get:()=>Xa,set:v=>Xa=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"Xt",{get:()=>Xt,set:v=>Xt=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"Ya",{get:()=>Ya,set:v=>Ya=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"Ye",{get:()=>Ye,set:v=>Ye=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"Zt",{get:()=>Zt,set:v=>Zt=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"__phoneCollectPostImages",{get:()=>__phoneCollectPostImages,set:v=>__phoneCollectPostImages=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"_a",{get:()=>_a,set:v=>_a=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"al",{get:()=>al,set:v=>al=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"an",{get:()=>an,set:v=>an=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"cc",{get:()=>cc,set:v=>cc=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"dn",{get:()=>dn,set:v=>dn=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"dt",{get:()=>dt,set:v=>dt=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"e",{get:()=>e,set:v=>e=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"ea",{get:()=>ea,set:v=>ea=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"en",{get:()=>en,set:v=>en=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"et",{get:()=>et,set:v=>et=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"fn",{get:()=>fn,set:v=>fn=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"fs",{get:()=>fs,set:v=>fs=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"ia",{get:()=>ia,set:v=>ia=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"ja",{get:()=>ja,set:v=>ja=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"kn",{get:()=>kn,set:v=>kn=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"ln",{get:()=>ln,set:v=>ln=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"mt",{get:()=>mt,set:v=>mt=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"pe",{get:()=>pe,set:v=>pe=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"pt",{get:()=>pt,set:v=>pt=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"qa",{get:()=>qa,set:v=>qa=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"tt",{get:()=>tt,set:v=>tt=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"wn",{get:()=>wn,set:v=>wn=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"wt",{get:()=>wt,set:v=>wt=v,configurable:true})}catch(__e){}
