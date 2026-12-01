// PhoneStore 前置壳子（webpack 模块表之前执行，让 mod-112 等 webpack 工厂能访问）
// workflow.pl 加载顺序：00-head → 本 predude → 其余 webpack 模块 → 98-shim → 99-* 拆分段
// 所以本文件执行时 shim API（getVariables/insertOrAssignVariables）还未挂载 globalThis
// 解决方案：__psShim 先返回 null（壳子只导出 __bindShim），98-shim 尾部调 __bindShim 注入真实函数
// 注：PF 门面也需要前置吗？暂不需要——PF.absUrl/__aaPrefetchCsrf/Jt/an 全在 98-shim/99-10-core 里，
// 提前就会在工厂执行期触发 undefined 调用。PhoneStore 是唯一需要前置的门面（settings 路由已能独立路由 extensionSettings）
(function(){
const __PS_ENABLED=true;
const __SETTINGS_KEYS=new Set([
	"phone_api_config","phone_api_profiles","phone_presets","phone_other_settings","phone_novelai_presets",
	"phone_novelai_config","phone_novelai_models","phone_imagegen_models_openai","phone_imagegen_models_gemini"
]);
const __MIGRATED_FLAG="__ps_migrated_v1";
const __STUB={
	__psClassify(k){
		if(k==="phone_camera_gallery"||k==="phone_character_live_images"||k==="phone_character_images"||k==="phone_sticker_library")return"chat";
		if(k==="phone_data")return"character";
		if(k.startsWith("phone_api_")||k.startsWith("phone_preset")||k.startsWith("phone_other_")||k.startsWith("phone_novelai_"))return"settings";
		return"global"
	},
	__psShim(){
		const gv=globalThis.getVariables,ia=globalThis.insertOrAssignVariables,rv=globalThis.replaceVariables;
		if(gv&&ia)return{getVariables:gv,insertOrAssignVariables:ia,replaceVariables:rv};
		return null
	},
	// S4-b Step 2：settings 路由宿主存储（惰性查找，缺失即跳过）
	// TT 契约（2026-10 起公开 ABI）：api.extension.store 只有异步 getJson/setJson/deleteJson/listKeys，
	// 从未有同步 getItem/setItem——读路径保持同步（es→localStorage），TT store 只做异步双写 + hydrate 补水
	// es 与 tt 相互独立（TT 宿主两者都存在：es 走 ST extensionSettings 同步层，tt 走随数据目录备份的持久副本）
	__psEsStore(){
		try{
			const c=(typeof globalThis.ST?.getContext==='function'?globalThis.ST.getContext():(globalThis.ST||{}));
			const es=c?.extensionSettings;
			if(es&&typeof es==='object')return{store:es,ctx:c};
		}catch{}
		return null
	},
	__psTTStore(){
		try{
			const tt=globalThis.__TAURITAVERN__?.api?.extension?.store;
			if(tt&&typeof tt.getJson==='function'&&typeof tt.setJson==='function')return tt;
		}catch{}
		return null
	},
	__psTTNamespace:"aa-phone",
	__psTTTable:"settings",
	__psTTWrite(k,v){
		// 异步双写（fire-and-forget）：TT store 是随数据目录备份的持久副本，失败不影响同步层
		try{
			const tt=this.__psTTStore();
			if(!tt)return;
			const opt={namespace:this.__psTTNamespace,table:this.__psTTTable,key:k};
			if(v==null||v===undefined){tt.deleteJson(opt).catch(()=>{})}
			else{tt.setJson(Object.assign(opt,{value:v})).catch(()=>{})}
		}catch{}
	},
	__psReadSettings(k){
		const es=this.__psEsStore();
		if(es){
			try{
				if(Object.prototype.hasOwnProperty.call(es.store,k))return es.store[k];
			}catch{}
		}
		try{
			const raw=localStorage.getItem(k);
			if(raw==null||raw===undefined)return undefined;
			try{return JSON.parse(raw)}catch{return raw}
		}catch{return undefined}
	},
	__psWriteSettings(k,v){
		const es=this.__psEsStore();
		if(es){
			try{
				if(v==null||v===undefined)delete es.store[k];
				else es.store[k]=v;
				try{es.ctx.saveSettingsDebounced&&es.ctx.saveSettingsDebounced()}catch{}
			}catch{}
		}
		this.__psTTWrite(k,v);
		try{
			if(v==null||v===undefined)localStorage.removeItem(k);
			else if(typeof v==="string")localStorage.setItem(k,v);
			else localStorage.setItem(k,JSON.stringify(v));
		}catch{}
	},
	// S4-b Step 3：chat/character 路由 Blob 持久副本（读路径零改动——变量仍是唯一同步读源）
	// TT Blob 契约：setBlob/getBlob/deleteBlob 签名 {namespace,table,key}；值参数公开 ABI 未文档化，
	// 探测降级：data(Uint8Array=JSON UTF-8 字节) → value(经典 base64)；成功后记忆通道，后续直走
	// 聊天/角色身份取不到 → 跳过备份（fail-safe，绝不跨聊天污染）；Blob 键名规则 [A-Za-z0-9_.-] 且不以 . 开头
	__psBlobStore(){
		try{
			const tt=globalThis.__TAURITAVERN__?.api?.extension?.store;
			if(tt&&typeof tt.setBlob==='function'&&typeof tt.getBlob==='function')return tt;
		}catch{}
		return null
	},
	__psBlobTable:"chat",
	__psBlobMode:0,
	__psIdentity(route){
		try{
			const c=(typeof globalThis.ST?.getContext==='function'?globalThis.ST.getContext():(globalThis.ST||{}));
			if(route==="character"){
				const ch=c.characters&&c.characters[Number(c.characterId)];
				const av=ch&&ch.avatar?String(ch.avatar):"";
				return av?av.replace(/\.[^/.]+$/,"").replace(/[^A-Za-z0-9_.-]/g,"_"):""
			}
			let id="";
			if(typeof globalThis.getCurrentChatId==='function')id=String(globalThis.getCurrentChatId()||"");
			else if(c&&typeof c.getCurrentChatId==='function')id=String(c.getCurrentChatId()||"");
			else if(c&&c.chatId)id=String(c.chatId);
			return id.replace(/[^A-Za-z0-9_.-]/g,"_")
		}catch{}
		return ""
	},
	__psBlobKey(k,route){
		const id=this.__psIdentity(route);
		return id?route+"."+id+"."+k:""
	},
	__psB64(s){
		try{const b=new TextEncoder().encode(s);let bin="";for(let i=0;i<b.length;i++)bin+=String.fromCharCode(b[i]);return btoa(bin)}catch{}
		return ""
	},
	// TT 无 console：首验提示只弹一次（首次 Blob 写成功 / 首次补水恢复），之后静默
	__psBlobToast:false,
	__psToastOnce(msg){
		if(this.__psBlobToast)return;
		this.__psBlobToast=true;
		try{globalThis.toastr&&globalThis.toastr.info(msg,"小手机",{timeOut:8000})}catch{}
	},
	async __psBlobWrite(k,v,route){
		try{
			const tt=this.__psBlobStore();
			if(!tt)return;
			const bk=this.__psBlobKey(k,route);
			if(!bk)return;
			const opt={namespace:this.__psTTNamespace,table:this.__psBlobTable,key:bk};
			if(v==null){tt.deleteBlob(opt).catch(()=>{});return}
			const json=JSON.stringify(v);
			if(this.__psBlobMode===1){tt.setBlob(Object.assign({},opt,{data:new TextEncoder().encode(json)})).catch(()=>{});return}
			if(this.__psBlobMode===2){tt.setBlob(Object.assign({},opt,{value:this.__psB64(json)})).catch(()=>{});return}
			try{
				await tt.setBlob(Object.assign({},opt,{data:new TextEncoder().encode(json)}));
				this.__psBlobMode=1;
				this.__psToastOnce("Blob 备份通道生效（bytes）");
			}catch(e){
				// data/bytes 通道不可用 → 降级经典 base64/value，成功后记忆
				try{await tt.setBlob(Object.assign({},opt,{value:this.__psB64(json)}));this.__psBlobMode=2;this.__psToastOnce("Blob 备份通道生效（base64）")}catch(e2){}
			}
		}catch{}
	},
	async __psBlobRead(route,id,k){
		try{
			const tt=this.__psBlobStore();
			if(!tt)return null;
			const r=await tt.getBlob({namespace:this.__psTTNamespace,table:this.__psBlobTable,key:route+"."+id+"."+k});
			if(r==null)return null;
			if(typeof r==="string"){
				try{return JSON.parse(r)}catch{}
				try{
					const bin=atob(r);
					const u=new Uint8Array(bin.length);
					for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);
					return JSON.parse(new TextDecoder().decode(u))
				}catch{}
				return null
			}
			let bytes=r;
			if(r instanceof ArrayBuffer)bytes=new Uint8Array(r);
			else if(Array.isArray(r))bytes=new Uint8Array(r);
			else if(r&&r.buffer instanceof ArrayBuffer&&typeof r.byteLength==='number')bytes=new Uint8Array(r.buffer,r.byteOffset||0,r.byteLength);
			else return null;
			return JSON.parse(new TextDecoder().decode(bytes))
		}catch{return null}
	},
	// 补水（可重复触发，无 sticky 标志）：当前聊天/角色变量缺该键而 Blob 副本有 → 回填（只补缺不覆盖，同 settings hydrate 语义）
	// 每次 await 返回后复查身份：期间切了聊天/角色 → 本轮丢弃，杜绝把 A 聊天数据写进 B（亡灵复活防线）
	// 先 listBlobKeys 拿全表再按需 getBlob：不存在键直接跳过，避免 TT 宿主把 getBlob 404 刷成「后端错误」面板噪音
	async __psHydrateChat(){
		try{
			const shim=this.__psShim();
			if(!shim)return{hydrated:false,count:0};
			const cid=this.__psIdentity("chat");
			const chid=this.__psIdentity("character");
			if(!cid&&!chid)return{hydrated:false,count:0};
			let existing=null;
			try{
				const ks=await this.__psBlobStore().listBlobKeys({namespace:this.__psTTNamespace,table:this.__psBlobTable});
				if(Array.isArray(ks))existing=new Set(ks);
			}catch{}
			let count=0;
			if(cid){
				const keys=["phone_camera_gallery","phone_character_live_images","phone_character_images","phone_sticker_library"];
				let vars=null;
				try{vars=shim.getVariables({type:"chat"})||{}}catch{}
				for(const k of keys){
					if(vars&&Object.prototype.hasOwnProperty.call(vars,k)&&vars[k]!=null)continue;
					const bk="chat."+cid+"."+k;
					if(existing&&!existing.has(bk))continue;
					const v=await this.__psBlobRead("chat",cid,k);
					if(this.__psIdentity("chat")!==cid)break;
					if(v!=null){try{shim.insertOrAssignVariables({[k]:v},{type:"chat"})}catch(e){}count++}
				}
			}
			if(chid){
				let cvars=null;
				try{cvars=shim.getVariables({type:"character"})||{}}catch{}
				if(!(cvars&&cvars.phone_data!=null)){
					const bk="character."+chid+".phone_data";
					if(!(existing&&!existing.has(bk))){
						const v=await this.__psBlobRead("character",chid,"phone_data");
						if(this.__psIdentity("character")===chid&&v!=null){try{shim.insertOrAssignVariables({phone_data:v},{type:"character"})}catch(e){}count++}
					}
				}
			}
			if(count){
				console.info("[PhoneStore] blob-hydrated",count,"key(s) for",cid||chid);
				this.__psToastOnce("已从 Blob 副本恢复 "+count+" 项聊天数据");
			}
			return{hydrated:true,count}
		}catch(e){return{hydrated:false,count:0}}
	},
	// S4-b Step 2.1：启动补水——es 与 localStorage 都缺的键，从 TT store 异步取回归位
	// 只补缺失键、不覆盖现存值（避免旧数据复活覆盖新配置）；每次加载跑一次
	__psHydrated:false,
	async __psHydrate(){
		if(this.__psHydrated)return{hydrated:false,count:0};
		this.__psHydrated=true;
		try{
			const tt=this.__psTTStore();
			if(!tt)return{hydrated:false,count:0};
			const keys=await tt.listKeys({namespace:this.__psTTNamespace,table:this.__psTTTable});
			if(!Array.isArray(keys))return{hydrated:false,count:0};
			let count=0;
			for(const k of keys){
				if(!__SETTINGS_KEYS.has(k))continue;
				let exists=false;
				try{
					const es=this.__psEsStore();
					if(es&&Object.prototype.hasOwnProperty.call(es.store,k))exists=true;
				}catch{}
				if(!exists){try{if(localStorage.getItem(k)!=null)exists=true}catch{}}
				if(exists)continue;
				try{
					const v=await tt.getJson({namespace:this.__psTTNamespace,table:this.__psTTTable,key:k});
					if(v===undefined||v===null)continue;
					const es2=this.__psEsStore();
					if(es2){
						es2.store[k]=v;
						try{es2.ctx.saveSettingsDebounced&&es2.ctx.saveSettingsDebounced()}catch{}
					}
					try{
						if(typeof v==="string")localStorage.setItem(k,v);
						else localStorage.setItem(k,JSON.stringify(v));
					}catch{}
					count++;
				}catch{}
			}
			if(count)console.info("[PhoneStore] hydrated",count,"keys from TT extension store");
			return{hydrated:true,count};
		}catch(e){return{hydrated:false,count:0}}
	},
	// S4-b Step 2 自动迁移：首次运行把 localStorage 里的 settings 键搬到 extensionSettings
	// 98-shim 尾部调用（那时候 ST/extensionSettings 已就绪）
	__psMigrate(){
		try{
			if(localStorage.getItem(__MIGRATED_FLAG))return{migrated:false,count:0};
			const es=this.__psEsStore();
			const tt=this.__psTTStore();
			if(!es&&!tt)return{migrated:false,count:0};
			let count=0;
			for(const k of __SETTINGS_KEYS){
				const raw=localStorage.getItem(k);
				if(raw==null||raw===undefined)continue;
				// es（extensionSettings）同步落位 + TT store 異步雙寫
				try{
					let v;
					try{v=JSON.parse(raw)}catch{v=raw}
					const val=(v&&typeof v==='object')?v:raw;
					if(es){
						es.store[k]=val;
						try{es.ctx.saveSettingsDebounced&&es.ctx.saveSettingsDebounced()}catch{}
						count++;
					}
					if(tt){this.__psTTWrite(k,val);if(!es)count++}
				}catch{}
			}
			try{localStorage.setItem(__MIGRATED_FLAG,"1")}catch{}
			return{migrated:count>0,count,store:es?"es":"tt"};
		}catch{return{migrated:false,count:0}}
	},
	__psRead(k,route){
		const shim=this.__psShim();
		switch(route){
			case"chat":case"character":case"global":{
				if(shim){
					try{
						const all=shim.getVariables({type:route});
						if(all&&Object.prototype.hasOwnProperty.call(all,k))return all[k]
					}catch{}
				}
				// 聊天专属数据：禁止 localStorage 兜底（切换会话后 localStorage 存的是上一个会话数据→"亡灵复活"）
				return undefined
			}
			case"settings":
			default:return this.__psReadSettings(k)
		}
	},
	__psWrite(k,v,route){
		const shim=this.__psShim();
		switch(route){
			case"chat":case"character":case"global":{
				if(shim){
					try{shim.insertOrAssignVariables({[k]:v},{type:route})}
					catch(e){try{globalThis.replaceVariables({[k]:v},{type:route})}catch{}}
					// S4-b Step 3：chat/character 路由异步 Blob 备份（fire-and-forget，主写成功才备份；global 不备份）
					if(route!=="global")this.__psBlobWrite(k,v,route);
				}
				try{localStorage.removeItem(k)}catch{}
				break
			}
			case"settings":
			default:this.__psWriteSettings(k,v);return // settings 路由不走防抖（宿主 extensionSettings 自带持久化）
		}
	},
	__psFlush(){
		const PF=globalThis.PF;
		if(PF&&typeof PF.saveChatSafe==="function")try{PF.saveChatSafe()}catch{}
	},
	__psTimer:null,
	__psFlushDebounced(){
		if(this.__psTimer)clearTimeout(this.__psTimer);
		this.__psTimer=setTimeout(()=>{this.__psTimer=null;this.__psFlush()},3000);
	},
	__psWriteDebounced(k,v,route){
		this.__psWrite(k,v,route);
		if(route!=="settings")this.__psFlushDebounced();
	},
	bindShim(shimObj){
		if(!shimObj)return;
		if(typeof shimObj.getVariables==="function")globalThis.getVariables=shimObj.getVariables;
		if(typeof shimObj.insertOrAssignVariables==="function")globalThis.insertOrAssignVariables=shimObj.insertOrAssignVariables;
		if(typeof shimObj.replaceVariables==="function")globalThis.replaceVariables=shimObj.replaceVariables;
	}
};
globalThis.PhoneStore={
	get(k){if(!__PS_ENABLED)return undefined;return __STUB.__psRead(k,__STUB.__psClassify(k))},
	set(k,v){if(!__PS_ENABLED)return;__STUB.__psWriteDebounced(k,v,__STUB.__psClassify(k))},
	delete(k){if(!__PS_ENABLED)return;__STUB.__psWriteDebounced(k,undefined,__STUB.__psClassify(k))},
	onMigrate(cb){(globalThis.__psMigrateCbs=globalThis.__psMigrateCbs||[]).push(cb)},
	migrate(){return __STUB.__psMigrate()},
	hydrate(){return __STUB.__psHydrate()},
	hydrateChat(){return __STUB.__psHydrateChat()},
	config:{enabled:__PS_ENABLED,debounceMs:3000,routeSettings:"extensionSettings"},
	__internal:__STUB
};
})();
