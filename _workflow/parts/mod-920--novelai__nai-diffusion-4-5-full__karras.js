Object.assign(globalThis.__wkMods,{920(a,r,t){
	t.r(r),t.d(r,{
		GEMINI_IMAGE_SIZE_OPTIONS:()=>o,IMAGE_ASPECT_RATIO_OPTIONS:()=>n,getDefaultNovelAiConfig:()=>C,loadNovelAiConfig:()=>H,saveNovelAiConfig:()=>se 
	});
	const n=["auto","1:1","2:3","3:2","3:4","4:3","4:5","5:4","9:16","16:9","21:9"],o=["auto","1K","2K","4K"],s="phone_novelai_config",i="novelai",l="none",c={
		url:"https://image.novelai.net",key:"",model:"nai-diffusion-4-5-full",promptPrefix:"",promptSuffix:"",negativePrompt:"",width:1024,height:1024,steps:28,cfg:5,sampler:"k_euler",scheduler:"karras",seed:-1,ucPreset:0,qualityToggle:!0,autoSmea:!1,decrisper:!1,sm:!1,smDyn:!1,cfgRescale:0,varietyBoost:!1,characterReferenceEnabled:!1,characterReferenceStyleAware:!0,characterReferenceFidelity:.8 
	},A={
		url:"",key:"",model:"",promptPrefix:"",promptSuffix:"",aspectRatio:"auto" 
	},p={
		url:"",key:"",model:"",promptPrefix:"",promptSuffix:"",aspectRatio:"auto",imageSize:"auto" 
	};
	function C(){
		return{
			provider:"direct",baibaiEnabled:!1,lwbEnabled:!1,apiFormat:i,promptComposeMode:l,novelai:{
				...c 
			},openai:{
				...A 
			},gemini:{
				...p 
			} 
		} 
	}
	function E(R,y,M){
		return Number.isFinite(R)?Math.min(M,Math.max(y,R)):y 
	}
	function $(R,y){
		if(typeof R=="number"&&Number.isFinite(R))return R;
		if(typeof R=="string"&&R.trim()!==""){
			const M=Number(R);
			if(Number.isFinite(M))return M 
		}
		return y 
	}
	function O(R,y){
		const M=$(R,y);
		return Number.isFinite(M)?Math.trunc(M):y 
	}
	function w(R,y){
		const M=E(O(R,y),64,4096);
		return 64*Math.round(M/64) 
	}
	function S(R,y){
		const M=O(R,y);
		return M<0?-1:E(M,0,4294967295) 
	}
	function Z(R,y){
		const M=String(R??"").trim();
		return M==="novelai"||M==="openai"||M==="gemini"||M==="baibai"||M==="lwb"?M:y 
	}
	function Q(R,y){
		const M=String(R??"").trim();
		return M==="auto"||M==="direct"||M==="baibai"?M:y 
	}
	function te(R,y){
		const M=String(R??"").trim();
		return M==="tags"||M==="natural"?M:y 
	}
	function X(R,y){
		const M=String(R??"").trim();
		return M==="auto"?"auto":n.includes(M)?M:y 
	}
	function K(R,y){
		const M=String(R??"").trim();
		return M==="auto"?"auto":M==="1K"||M==="2K"||M==="4K"?M:y 
	}
	function oe(R,y){
		const M=R&&typeof R=="object"?R:{},B=String(M.referenceImageMode??M.reference_image_mode??M.referenceMode??M.reference_mode??"").trim(),T=typeof M.characterReferenceEnabled=="boolean"?M.characterReferenceEnabled:B==="character_reference"||B==="auto"||B!=="vibe"&&y.characterReferenceEnabled;
		return{
			url:typeof M.url=="string"?M.url:y.url,key:typeof M.key=="string"?M.key:y.key,model:typeof M.model=="string"?M.model:y.model,promptPrefix:typeof M.promptPrefix=="string"?M.promptPrefix:y.promptPrefix,promptSuffix:typeof M.promptSuffix=="string"?M.promptSuffix:y.promptSuffix,negativePrompt:typeof M.negativePrompt=="string"?M.negativePrompt:y.negativePrompt,width:w(M.width,y.width),height:w(M.height,y.height),steps:E(O(M.steps,y.steps),1,60),cfg:E($(M.cfg,y.cfg),0,30),sampler:typeof M.sampler=="string"?M.sampler:y.sampler,scheduler:typeof M.scheduler=="string"?M.scheduler:y.scheduler,seed:S(M.seed,y.seed),ucPreset:E(O(M.ucPreset,y.ucPreset),0,3),qualityToggle:typeof M.qualityToggle=="boolean"?M.qualityToggle:y.qualityToggle,autoSmea:typeof M.autoSmea=="boolean"?M.autoSmea:y.autoSmea,decrisper:typeof M.decrisper=="boolean"?M.decrisper:y.decrisper,sm:typeof M.sm=="boolean"?M.sm:y.sm,smDyn:typeof M.smDyn=="boolean"?M.smDyn:y.smDyn,cfgRescale:E($(M.cfgRescale,y.cfgRescale),0,1),varietyBoost:typeof M.varietyBoost=="boolean"?M.varietyBoost:y.varietyBoost,characterReferenceEnabled:T,characterReferenceStyleAware:typeof M.characterReferenceStyleAware=="boolean"?M.characterReferenceStyleAware:y.characterReferenceStyleAware,characterReferenceFidelity:E($(M.characterReferenceFidelity,y.characterReferenceFidelity),0,1) 
		} 
	}
	function le(R,y){
		const M=R&&typeof R=="object"?R:{};
		return{
			url:typeof M.url=="string"?M.url:y.url,key:typeof M.key=="string"?M.key:y.key,model:typeof M.model=="string"?M.model:y.model,promptPrefix:typeof M.promptPrefix=="string"?M.promptPrefix:y.promptPrefix,promptSuffix:typeof M.promptSuffix=="string"?M.promptSuffix:y.promptSuffix,aspectRatio:X(M.aspectRatio,y.aspectRatio) 
		} 
	}
	function ce(R,y){
		const M=R&&typeof R=="object"?R:{},B=M.imageSize??M.geminiImageSize;
		return{
			url:typeof M.url=="string"?M.url:y.url,key:typeof M.key=="string"?M.key:y.key,model:typeof M.model=="string"?M.model:y.model,promptPrefix:typeof M.promptPrefix=="string"?M.promptPrefix:y.promptPrefix,promptSuffix:typeof M.promptSuffix=="string"?M.promptSuffix:y.promptSuffix,aspectRatio:X(M.aspectRatio,y.aspectRatio),imageSize:K(B,y.imageSize) 
		} 
	}
	function H(){
		try{
			const R=localStorage.getItem(s);
			if(!R)return C();
			const y=JSON.parse(R);
			if(!y||typeof y!="object")return C();
			const K=Q(y.provider,"direct"),M=Z(y.apiFormat,i),B=te(y.promptComposeMode,l);
			if(y.novelai&&typeof y.novelai=="object"||y.openai&&typeof y.openai=="object"||y.gemini&&typeof y.gemini=="object")return{
				provider:K,baibaiEnabled:y.baibaiEnabled===!0,lwbEnabled:y.lwbEnabled===!0,apiFormat:M,promptComposeMode:B,novelai:oe(y.novelai,c),openai:le(y.openai,A),gemini:ce(y.gemini,p) 
			};
			const T=y,N=oe(T,c),P=le(T,A),U=ce(T,p);
			return M!=="novelai"&&(N.url=c.url,N.key=c.key,N.model=c.model,N.promptPrefix=c.promptPrefix,N.promptSuffix=c.promptSuffix),M!=="openai"&&(P.url=A.url,P.key=A.key,P.model=A.model,P.promptPrefix=A.promptPrefix,P.promptSuffix=A.promptSuffix),M!=="gemini"&&(U.url=p.url,U.key=p.key,U.model=p.model,U.promptPrefix=p.promptPrefix,U.promptSuffix=p.promptSuffix),{
				provider:K,baibaiEnabled:y.baibaiEnabled===!0,lwbEnabled:y.lwbEnabled===!0,apiFormat:M,promptComposeMode:B,novelai:N,openai:P,gemini:U 
			} 
		}catch{
			return C() 
		} 
	}
	function se(R){
		const y={
			provider:Q(R?.provider,"direct"),baibaiEnabled:R?.baibaiEnabled===!0,lwbEnabled:R?.lwbEnabled===!0,apiFormat:Z(R?.apiFormat,i),promptComposeMode:te(R?.promptComposeMode,l),novelai:oe(R?.novelai,c),openai:le(R?.openai,A),gemini:ce(R?.gemini,p) 
		};
		localStorage.setItem(s,JSON.stringify(y)) 
	} 
}});
