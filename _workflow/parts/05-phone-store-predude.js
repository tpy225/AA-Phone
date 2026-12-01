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
	// 返回 {type:'tt', store} 或 {type:'es', store, ctx} 或 null
	__psExtStore(){
		try{
			const tt=globalThis.__TAURITAVERN__?.api?.extension?.store;
			if(tt&&typeof tt.getItem==='function')return{type:'tt',store:tt};
		}catch{}
		try{
			const c=(typeof globalThis.ST?.getContext==='function'?globalThis.ST.getContext():(globalThis.ST||{}));
			const es=c?.extensionSettings;
			if(es&&typeof es==='object')return{type:'es',store:es,ctx:c};
		}catch{}
		return null
	},
	__psReadSettings(k){
		const es=this.__psExtStore();
		if(es){
			try{
				if(es.type==='es'&&Object.prototype.hasOwnProperty.call(es.store,k))return es.store[k];
				if(es.type==='tt'){
					const v=es.store.getItem(k);
					if(v!==undefined&&v!==null)return v;
				}
			}catch{}
		}
		try{
			const raw=localStorage.getItem(k);
			if(raw==null||raw===undefined)return undefined;
			try{return JSON.parse(raw)}catch{return raw}
		}catch{return undefined}
	},
	__psWriteSettings(k,v){
		const es=this.__psExtStore();
		if(es){
			try{
				if(es.type==='es'){
					if(v==null||v===undefined)delete es.store[k];
					else es.store[k]=v;
					try{es.ctx.saveSettingsDebounced&&es.ctx.saveSettingsDebounced()}catch{}
				}else if(es.type==='tt'){
					if(v==null||v===undefined)es.store.removeItem(k);
					else es.store.setItem(k,v);
				}
			}catch{}
		}
		try{
			if(v==null||v===undefined)localStorage.removeItem(k);
			else if(typeof v==="string")localStorage.setItem(k,v);
			else localStorage.setItem(k,JSON.stringify(v));
		}catch{}
	},
	// S4-b Step 2 自动迁移：首次运行把 localStorage 里的 settings 键搬到 extensionSettings
	// 98-shim 尾部调用（那时候 ST/extensionSettings 已就绪）
	__psMigrate(){
		try{
			if(localStorage.getItem(__MIGRATED_FLAG))return{migrated:false,count:0};
			const es=this.__psExtStore();
			if(!es)return{migrated:false,count:0};
			let count=0;
			for(const k of __SETTINGS_KEYS){
				const raw=localStorage.getItem(k);
				if(raw==null||raw===undefined)continue;
				if(es.type==='es'){
					try{
						const v=JSON.parse(raw);
						if(v&&typeof v==='object')es.store[k]=v;
						else es.store[k]=raw;
						count++;
					}catch{
						try{es.store[k]=raw;count++;}catch{}
					}
				}else if(es.type==='tt'){
					try{
						const v=JSON.parse(raw);
						if(v&&typeof v==='object')es.store.setItem(k,v);
						else es.store.setItem(k,raw);
						count++;
					}catch{
						try{es.store.setItem(k,raw);count++;}catch{}
					}
				}
			}
			try{localStorage.setItem(__MIGRATED_FLAG,"1")}catch{}
			return{migrated:count>0,count,store:es.type};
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
	config:{enabled:__PS_ENABLED,debounceMs:3000,routeSettings:"extensionSettings"},
	__internal:__STUB
};
})();
