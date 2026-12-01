Object.assign(globalThis.__wkMods,{2178(a,r,t){
	t.d(r,{
		DK:()=>E,GO:()=>O,Hg:()=>l,Hx:()=>c,J3:()=>p,MW:()=>$,Y3:()=>i,dM:()=>C,dp:()=>n 
	});
	const n=()=>({
		version:1,byName:{} 
	}),o=w=>({
		traitsOverrideEnabled:!!w?.traitsOverrideEnabled,traitsTags:typeof w?.traitsTags=="string"?w.traitsTags:"",traitsNatural:typeof w?.traitsNatural=="string"?w.traitsNatural:"",referenceImageEnabled:!!w?.referenceImageEnabled,referenceImage:typeof w?.referenceImage=="string"?w.referenceImage:"",updatedAt:typeof w?.updatedAt=="number"?w.updatedAt:void 0 
	});
	function s(w){
		const S=o(w);
		if(!(S.traitsOverrideEnabled||S.referenceImageEnabled||String(S.traitsTags||"").trim()||String(S.traitsNatural||"").trim()||String(S.referenceImage||"").trim()))return null;
		const Z={
			traitsOverrideEnabled:S.traitsOverrideEnabled,traitsTags:S.traitsTags,traitsNatural:S.traitsNatural,referenceImageEnabled:S.referenceImageEnabled,referenceImage:S.referenceImage 
		};
		return typeof S.updatedAt=="number"&&(Z.updatedAt=S.updatedAt),Z 
	}
	const i=()=>{
		try{
			const w=(function(){
				try{
					const Z=getVariables({
						type:"character" 
					}),te=Z?.phone_data?.characters;return Array.isArray(te)?te:[] 
				}catch{
					return[] 
				} 
			})();
			if(w.length===0)return n();
			const S={};
			return w.forEach(Z=>{
				const te=String(Z?.name??"").trim();if(!te)return;const X=o(Z?.imageGen);S[te]=X;const K=String(Z?.nickname??"").trim();K&&!(K in S)&&(S[K]=X) 
			}),{
				version:1,byName:S 
			} 
		}catch{
			return n() 
		} 
	},l=w=>{
		try{
			const S=getVariables({
				type:"character" 
			}),Z=S?.phone_data&&typeof S.phone_data=="object"&&!Array.isArray(S.phone_data)?{
				...S.phone_data 
			}:{},te=Array.isArray(Z.characters)?Z.characters:[];
			if(te.length===0)return;
			const X=te.map(K=>{
				if(!K||typeof K!="object")return K;const oe=String(K?.name??"").trim();if(!oe)return K;const le=w?.byName?.[oe];if(!le)return K;const ce=s(le),H={
					...K 
				};return ce?H.imageGen=ce:delete H.imageGen,H 
			});
			Z.characters=X,insertOrAssignVariables({
				phone_data:Z 
			},{
				type:"character" 
			}) 
		}catch(S){
			console.warn("[CharacterPromptOverrides] \u4FDD\u5B58\u4EBA\u7269\u7ED8\u56FE\u4FE1\u606F\u5931\u8D25(\u5FFD\u7565):",S) 
		} 
	},c="__user__";
	function A(){
		try{
			const w=getVariables({
				type:"character" 
			}),S=w?.phone_data?.user;
			if(S&&typeof S=="object")return{
				name:String(S.name??"").trim()||"\u7528\u6237",nickname:S.nickname?String(S.nickname).trim():void 0,avatar:S.avatar?String(S.avatar).trim():void 0 
			} 
		}catch{}
		try{
			const w=String(window.parent.SillyTavern?.name1??"").trim();
			if(w)return{
				name:w 
			} 
		}catch{}
		return{
			name:"\u7528\u6237" 
		} 
	}
	function p(){
		const w=A();
		return w.nickname||w.name||"\u7528\u6237" 
	}
	function C(){
		return A().avatar||"" 
	}
	function E(){
		try{
			const w=getVariables({
				type:"character" 
			}),S=w?.phone_data?.user?.imageGen;
			return o(S) 
		}catch{
			return o(null) 
		} 
	}
	function $(w){
		try{
			const S=getVariables({
				type:"character" 
			}),Z=S?.phone_data&&typeof S.phone_data=="object"&&!Array.isArray(S.phone_data)?{
				...S.phone_data 
			}:{},te=Z.user&&typeof Z.user=="object"?{
				...Z.user 
			}:{},X=s(w);
			X?te.imageGen=X:delete te.imageGen,Z.user=te,insertOrAssignVariables({
				phone_data:Z 
			},{
				type:"character" 
			}) 
		}catch(S){
			console.warn("[CharacterPromptOverrides] \u4FDD\u5B58\u7528\u6237\u7ED8\u56FE\u4FE1\u606F\u5931\u8D25(\u5FFD\u7565):",S) 
		} 
	}
	function O(){
		const w=i(),S=E();
		return(function(){
			const Z=A(),te=new Set;return Z.name&&te.add(Z.name),Z.nickname&&te.add(Z.nickname),te.add("{{user}}"),te.add("\u7528\u6237"),Array.from(te) 
		})().forEach(Z=>{
			w.byName[Z]=S 
		}),w 
	} 
}});
