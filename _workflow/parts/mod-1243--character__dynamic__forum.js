Object.assign(globalThis.__wkMods,{1243(a,r,t){
	t.d(r,{
		g0:()=>f,hM:()=>oe,hm:()=>x,x1:()=>ce,zC:()=>le 
	});
	var n=t(2224),o=t.n(n),s=t(7856),i=t.n(s),l=t(8366),c=t(9852),A=t(2213);
	function p(){
		return new Promise(D=>setTimeout(D,0)) 
	}
	function C(D){
		const Y=(function(){
			try{
				const j=getVariables({
					type:"character" 
				})||{},g=o().get(j,"phone_data"),F=String(g?.user?.nickname??"").trim();if(F)return F;const J=String(g?.user?.name??"").trim();if(J)return J;if(SillyTavern.name1)return SillyTavern.name1 
			}catch(j){
				console.warn("[AutoFill] \u83B7\u53D6\u7528\u6237\u540D\u5931\u8D25:",j) 
			}
			return"\u7528\u6237" 
		})();
		return D.replace(/\{\{User\}\}/g,Y).replace(/\{\{user\}\}/g,Y).replace(/<User>/g,Y).replace(/<user>/g,Y) 
	}
	function E(){
		try{
			const D=getVariables({
				type:"character" 
			}),Y=o().get(D,"phone_sticker_library");
			if(Y&&Array.isArray(Y)&&Y.length>0)return Y.map(j=>j.name) 
		}catch(D){
			console.warn("[AutoFill] \u83B7\u53D6\u4FDD\u5B58\u7684\u8868\u60C5\u5305\u5E93\u5931\u8D25:",D) 
		}
		return l.map(D=>D.name) 
	}
	function $(D){
		const Y=(function(){
			try{
				const g=getVariables({
					type:"character" 
				}),F=o().get(g,"phone_character_sticker_library");return F&&typeof F=="object"?F:{} 
			}catch{
				return{} 
			} 
		})(),j=Y[D]||Y[S(D)];
		return j&&Array.isArray(j)?j.map(g=>g.name):[] 
	}
	function O(D){
		const Y=(function(){
			try{
				const g=getVariables({
					type:"character" 
				}),F=o().get(g,"phone_character_images");return F&&typeof F=="object"?F:{} 
			}catch{
				return{} 
			} 
		})(),j=Y[D]||Y[S(D)];
		return j&&Array.isArray(j)?j.map(g=>g.name):[] 
	}
	function w(D){
		const Y=(function(){
			try{
				const g=getVariables({
					type:"character" 
				}),F=o().get(g,"phone_character_live_images");return F&&typeof F=="object"?F:{} 
			}catch{
				return{} 
			} 
		})(),j=Y[D]||Y[S(D)];
		return j&&Array.isArray(j)?j.map(g=>g.name):[] 
	}
	function S(D){
		const Y=(D||"").trim();
		return Y?(0,A.nC)(Y)?.name||Y:"" 
	}
	const Z={
		\u79C1\u804A:"privateChat",\u7FA4\u804A:"groupChat",\u901A\u8BDD:"voiceCall",\u52A8\u6001:"dynamic",\u52A8\u6001\u4E3B\u9875:"dynamicHome",\u8BBA\u575B:"forum",\u8BBA\u575B\u5E16\u5B50:"forumPost",\u76F4\u64AD\u5217\u8868:"liveList",\u76F4\u64AD:"live",\u5730\u56FE:"map",\u90AE\u7BB1:"email",\u6D4F\u89C8\u5668:"browser",\u97F3\u4E50:"music",\u65E5\u5386:"calendar",\u65E5\u8BB0:"diary" 
	};
	function te(){
		try{
			const D=getVariables({
				type:"character" 
			}),Y=o().get(D,"phone_data");
			if(Y&&Y.user&&Y.characters)return Y 
		}catch(D){
			console.warn("[AutoFill] \u83B7\u53D6\u624B\u673A\u57FA\u7840\u6570\u636E\u5931\u8D25:",D) 
		}
		return null 
	}
	function X(D,Y="\u672A\u8BBE\u7F6E"){
		return String(D??"").trim()||Y 
	}
	function K(D,Y){
		let j=null;
		try{
			const Ee=getVariables({
				type:"character" 
			})||{},fe=o().get(Ee,"phone_data");
			j=fe&&typeof fe=="object"?fe:null 
		}catch{
			j=null 
		}
		const g=j?.user||{},F=j?(function(Ee,fe){
			const ne=Array.isArray(Ee.characters)?Ee.characters:[];if(ne.length===0)return null;const I=fe.map(Q=>String(Q??"").trim()).filter(Boolean);for(const Q of I){
				const be=ne.find(Se=>String(Se?.name??"").trim()===Q||String(Se?.nickname??"").trim()===Q);if(be)return be 
			}
			return ne.length===1?ne[0]:null 
		})(j,[D,...Y||[]]):null;
		let J=String(g?.name??"").trim();
		if(!J)try{
			const Ee=String(SillyTavern?.name1??"").trim();
			Ee&&(J=Ee) 
		}catch{}
		const re=String(D??"").trim()||"\u672A\u8BBE\u7F6E",Ce=re==="\u672A\u8BBE\u7F6E"?"\u672A\u8BBE\u7F6E":re;
		return`\u7528\u6237\u4FE1\u606F\uFF1A
\u59D3\u540D\uFF1A${X(J)}
\u7F51\u540D\uFF1A${X(g.nickname)}
\u90AE\u7BB1\uFF1A${X(g.email)}
\u72B6\u6001\uFF1A${X(g.state)}
\u4E2A\u4EBA\u7B80\u4ECB\uFF1A${X(g.bio)}

\u597D\u53CB\u4FE1\u606F\uFF1A
\u59D3\u540D\uFF1A${X(F?.name,re)}
\u7F51\u540D\uFF1A${X(F?.nickname,Ce)}
\u90AE\u7BB1\uFF1A${X(F?.email)}
\u7EBF\u4E0A\u804A\u5929\u98CE\u683C\uFF1A${X(F?.onlineStyle)}` 
	}
	function oe(D){
		const Y=/<(前置|后置)(?=\||>)/g.exec(D);
		if(!Y||typeof Y.index!="number")return null;
		const j=Y.index;
		let g=D.indexOf(">",j+1);
		for(;g!==-1;){
			const F=D.slice(j+1,g).split("|"),J=String(F[0]??"").trim();
			if(J==="\u524D\u7F6E"||J==="\u540E\u7F6E"){
				const re=F.length>=2?String(F[1]??"").trim():void 0,Ce=F.length>=3?F.slice(2).join("|").trim():void 0,Ee=F.length>=2&&!re,fe=F.length>=3&&!Ce;
				if(!Ee&&!fe)return{
					type:J==="\u524D\u7F6E"?"before":"after",variablePath:re,range:Ce 
				} 
			}
			g=D.indexOf(">",g+1) 
		}
		return null 
	}
	function le(D){
		const Y=D.indexOf("<\u4EBA\u7269|");
		if(Y===-1)return null;
		let j=D.indexOf(">",Y+1);
		for(;j!==-1;){
			const g=D.slice(Y+1,j).split("|");
			if(String(g[0]??"").trim()==="\u4EBA\u7269"){
				const F=String(g[1]??"").trim(),J=g.length>=3?String(g[2]??"").trim():void 0,re=g.length>=4?g.slice(3).join("|").trim():void 0,Ce=!F,Ee=g.length>=3&&!J,fe=g.length>=4&&!re;
				if(!Ce&&!Ee&&!fe){
					const ne=F.split(/[,，、]/).map(I=>I.trim()).filter(Boolean);
					return ne.length===0?null:{
						type:"character",characterName:ne[0],characterNames:ne,variablePath:J,range:re 
					} 
				} 
			}
			j=D.indexOf(">",j+1) 
		}
		return null 
	}
	function ce(D){
		const Y=D.indexOf("<\u9875\u9762|");
		if(Y===-1)return null;
		let j=D.indexOf(">",Y+1);
		for(;j!==-1;){
			const g=D.slice(Y+1,j).split("|");
			if(String(g[0]??"").trim()==="\u9875\u9762"){
				const F=String(g[1]??"").trim(),J=g.length>=3?String(g[2]??"").trim():void 0,re=g.length>=4?g.slice(3).join("|").trim():void 0,Ce=!F,Ee=g.length>=3&&!J,fe=g.length>=4&&!re;
				if(!Ce&&!Ee&&!fe)return{
					type:"page",pageName:F,variablePath:J,range:re 
				} 
			}
			j=D.indexOf(">",j+1) 
		}
		return null 
	}
	function H(D,Y){
		const j=Y.match(/^(-?\d+(?:\.\d+)?)\s*-\s*(-?\d+(?:\.\d+)?)$/);
		if(j){
			const[,F,J]=j;
			return D>=parseFloat(F)&&D<=parseFloat(J) 
		}
		const g=Y.match(/^(>=?|<=?|=)\s*(-?\d+(?:\.\d+)?)$/);
		if(g){
			const[,F,J]=g,re=parseFloat(J);
			switch(F){
				case">":return D>re;
				case">=":return D>=re;
				case"<":return D<re;
				case"<=":return D<=re;
				case"=":return D===re 
			} 
		}
		return console.warn(`[AutoFill] \u65E0\u6CD5\u89E3\u6790\u8303\u56F4\u8868\u8FBE\u5F0F: ${Y}`),!0 
	}
	function se(D,Y){
		if(!D.variablePath)return!0;
		const j=o().get(Y,D.variablePath);
		return j!=null&&(!D.range||(typeof j=="number"?H(j,D.range):(console.warn(`[AutoFill] \u53D8\u91CF ${D.variablePath} \u4E0D\u662F\u6570\u503C\u7C7B\u578B\uFF0C\u65E0\u6CD5\u68C0\u67E5\u8303\u56F4`),!0))) 
	}
	function R(D,Y,j){
		if(!D.characterNames.some(F=>Y.includes(F)))return!1;
		if(!D.variablePath)return!0;
		const g=o().get(j,D.variablePath);
		return g!=null&&(!D.range||(typeof g=="number"?H(g,D.range):(console.warn(`[AutoFill] \u53D8\u91CF ${D.variablePath} \u4E0D\u662F\u6570\u503C\u7C7B\u578B\uFF0C\u65E0\u6CD5\u68C0\u67E5\u8303\u56F4`),!0))) 
	}
	function y(D,Y,j){
		if((Z[D.pageName]||D.pageName)!==(Z[Y]||Y))return!1;
		if(!D.variablePath)return!0;
		const g=o().get(j,D.variablePath);
		return g!=null&&(!D.range||(typeof g=="number"?H(g,D.range):(console.warn(`[AutoFill] \u53D8\u91CF ${D.variablePath} \u4E0D\u662F\u6570\u503C\u7C7B\u578B\uFF0C\u65E0\u6CD5\u68C0\u67E5\u8303\u56F4`),!0))) 
	}
	async function M(D,Y={}){
		const j=[];
		try{
			const g=getCharWorldbookNames("current"),F=[];
			g.primary&&F.push(g.primary),F.push(...g.additional);
			for(const J of F){
				try{
					const re=await getWorldbook(J);
					console.info(`[AutoFill] \u4E16\u754C\u4E66 "${J}" \u5171 ${re.length} \u4E2A\u6761\u76EE:`,re.map(Ee=>({
						name:Ee.name,enabled:Ee.enabled 
					})));
					let Ce=0;
					for(const Ee of re){
						const fe=oe(Ee.name);
						fe&&fe.type===D&&se(fe,Y)&&(Ee.content.trim()&&(j.push({
							order:Ee.position.order,content:Ee.content 
						}),console.info(`[AutoFill] \u5339\u914D\u6761\u76EE: "${Ee.name}" (enabled=${Ee.enabled})`)),Ce++,Ce%20==0&&await p()) 
					} 
				}catch(re){
					console.warn(`[AutoFill] \u8BFB\u53D6\u4E16\u754C\u4E66 "${J}" \u5931\u8D25:`,re) 
				}await p() 
			} 
		}catch(g){
			console.error("[AutoFill] \u83B7\u53D6\u4E16\u754C\u4E66\u5185\u5BB9\u5931\u8D25:",g) 
		}
		return o().sortBy(j,"order").map(g=>C(g.content)) 
	}
	async function B(D){
		return(await M("before",D)).join(`

`) 
	}
	async function T(D){
		return(await M("after",D)).join(`

`) 
	}
	async function N(D,Y={}){
		const j=[];
		if(!D)return[];
		try{
			const g=getCharWorldbookNames("current"),F=[];
			g.primary&&F.push(g.primary),F.push(...g.additional);
			for(const J of F)try{
				const re=await getWorldbook(J);
				for(const Ce of re){
					const Ee=ce(Ce.name);
					Ee&&y(Ee,D,Y)&&Ce.content.trim()&&(j.push({
						order:Ce.position.order,content:Ce.content 
					}),console.info(`[AutoFill] \u9875\u9762\u6761\u76EE\u5339\u914D: "${Ce.name}" (enabled=${Ce.enabled})`)) 
				} 
			}catch(re){
				console.warn(`[AutoFill] \u8BFB\u53D6\u4E16\u754C\u4E66 "${J}" \u5931\u8D25:`,re) 
			} 
		}catch(g){
			console.error("[AutoFill] \u83B7\u53D6\u9875\u9762\u4E16\u754C\u4E66\u5185\u5BB9\u5931\u8D25:",g) 
		}
		return o().sortBy(j,"order").map(g=>C(g.content)) 
	}
	async function P(D,Y){
		if(!D)return"";
		const j=await N(D,Y||{});
		return j.length===0?"":`# \u9875\u9762\u6307\u5BFC

${j.join(`

`)}` 
	}
	async function U(D,Y={},j){
		const g=new Map;
		for(const J of D)g.set(J,[]);
		try{
			const J=getCharWorldbookNames("current"),re=[];
			J.primary&&re.push(J.primary),re.push(...J.additional);
			for(const Ce of re)try{
				const Ee=await getWorldbook(Ce);
				for(const fe of Ee){
					const ne=le(fe.name);
					if(ne){
						if(j?.ignoreConditions){
							if(!ne.characterNames.some(I=>D.includes(I)))continue 
						}else if(!R(ne,D,Y))continue;
						if(fe.content.trim()){
							const I=ne.characterNames.filter(Q=>D.includes(Q));
							for(const Q of I){
								const be=g.get(Q)||[];
								be.push({
									order:fe.position.order,content:fe.content 
								}),g.set(Q,be) 
							}
							console.info(`[AutoFill] \u4EBA\u7269\u6761\u76EE\u5339\u914D: "${fe.name}" (enabled=${fe.enabled})`) 
						} 
					} 
				} 
			}catch(Ee){
				console.warn(`[AutoFill] \u8BFB\u53D6\u4E16\u754C\u4E66 "${Ce}" \u5931\u8D25:`,Ee) 
			} 
		}catch(J){
			console.error("[AutoFill] \u83B7\u53D6\u4EBA\u7269\u4E16\u754C\u4E66\u5185\u5BB9\u5931\u8D25:",J) 
		}
		const F=new Map;
		for(const[J,re]of g)F.set(J,o().sortBy(re,"order").map(Ce=>C(Ce.content)));
		return F 
	}
	async function W(){
		const Ee=new Map;
		try{
			const I=getCharWorldbookNames("current"),Q=[];
			I.primary&&Q.push(I.primary),Q.push(...I.additional);
			for(const be of Q)try{
				const Se=await getWorldbook(be);
				for(const Be of Se){
					const ge=le(Be.name);
					if(ge&&Be.content.trim())for(const ve of ge.characterNames){
						const Ve=Ee.get(ve)||[];
						Ve.push({
							order:Be.position.order,content:Be.content 
						}),Ee.set(ve,Ve) 
					} 
				} 
			}catch(Se){
				console.warn(`[AutoFill] \u8BFB\u53D6\u4E16\u754C\u4E66 "${be}" \u5931\u8D25:`,Se) 
			} 
		}catch(I){
			console.error("[AutoFill] \u83B7\u53D6\u4EBA\u7269\u4E16\u754C\u4E66\u5185\u5BB9\u5931\u8D25:",I) 
		}
		const fe=[],ne=Array.from(Ee.keys()).sort((I,Q)=>I.localeCompare(Q,"zh-Hans-CN"));
		for(const I of ne){
			const Q=Ee.get(I)||[],be=o().sortBy(Q,"order").map(Se=>C(Se.content));
			be.length>0&&fe.push(`## ${I}

${be.join(`

`)}`) 
		}
		return fe.length===0?"":`# \u4EBA\u7269\u6307\u5BFC

${fe.join(`

---

`)}` 
	}
	async function h(D,Y,j){
		if(!D||D.length===0)return"";
		const g=await U(D,Y||{},j),F=[];
		for(const[J,re]of g)re.length>0&&F.push(`## ${J}

${re.join(`

`)}`);
		return F.length===0?"":`# \u4EBA\u7269\u6307\u5BFC

${F.join(`

---

`)}` 
	}
	function d(D,Y){
		if(!Y||Y.length===0)return D;
		let j=D;
		for(const g of Y){
			if(!g.enabled)continue;
			const F=Ce=>Ce.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),J=F(g.startTag),re=g.endTag?F(g.endTag):"";
			if(g.mode==="remove"){
				if(re){
					const Ce=new RegExp(`${J}[\\s\\S]*?${re}`,"g");
					j=j.replace(Ce,"") 
				} 
			}else if(g.mode==="keep_inside"){
				if(re){
					const Ce=new RegExp(`${J}([\\s\\S]*?)${re}`,"g"),Ee=[];
					let fe;
					for(;(fe=Ce.exec(j))!==null;)Ee.push(fe[1]);
					j=Ee.join(`

`) 
				} 
			}else if(g.mode==="remove_before"){
				const Ce=new RegExp(`^[\\s\\S]*?${J}`,"");
				j=j.replace(Ce,"") 
			}else if(g.mode==="remove_after"){
				const Ce=new RegExp(`${J}[\\s\\S]*$`,"");
				j=j.replace(Ce,"") 
			} 
		}
		return j=j.replace(/\n{3,}/g,`

`).trim(),j 
	}
	async function b(D=100){
		try{
			const Y=typeof D=="number"?{
				maxMessages:D,includeSystem:!1,includeUser:!0 
			}:{
				includeUser:!0,...D 
			};
			let j=getChatMessages("0-{{lastMessageId}}");
			Y.includeSystem||(j=j.filter(re=>re.role!=="system")),Y.includeUser||(j=j.filter(re=>re.role!=="user"));
			const g=Y.maxMessages===0?j.length:Y.maxMessages,F=j.slice(-g),J=[];
			for(let re=0;re<F.length;re++){
				const Ce=F[re];
				let Ee;
				Ee=Ce.role==="user"?"\u7528\u6237":Ce.role==="system"?"\u7CFB\u7EDF":Ce.name||"AI";
				let fe=Ce.message.trim();
				fe=d(fe,Y.tagFilters),J.push(`\u3010${Ee}\u3011
${fe}`),(re+1)%15==0&&await p() 
			}
			return J.join(`

---

`) 
		}catch(Y){
			return console.error("[AutoFill] \u83B7\u53D6\u5BF9\u8BDD\u5386\u53F2\u5931\u8D25:",Y),"" 
		} 
	}
	function m(D){
		try{
			const Y=getCharData("current");
			if(!Y)return"";
			const j=[];
			return Y.name&&j.push(`## \u89D2\u8272: ${Y.name}`),Y.description&&j.push(`### \u89D2\u8272\u63CF\u8FF0
${Y.description}`),Y.personality&&j.push(`### \u4EBA\u683C\u7279\u5F81
${Y.personality}`),Y.scenario&&j.push(`### \u573A\u666F\u8BBE\u5B9A
${Y.scenario}`),j.join(`

`) 
		}catch(Y){
			return console.error("[AutoFill] \u83B7\u53D6\u89D2\u8272\u6307\u5BFC\u5931\u8D25:",Y),"" 
		} 
	}
	function u(D,Y){
		if(!(function(){
			try{
				const re=getVariables({
					type:"character" 
				});return o().get(re,"phone_sticker_inject_enabled")!==!1 
			}catch{
				return!0 
			} 
		})())return"";
		const j=[],g=(function(){
			try{
				const re=getVariables({
					type:"character" 
				}),Ce=o().get(re,"phone_sticker_char_only_mode");return Ce&&typeof Ce=="object"?Ce:{} 
			}catch{
				return{} 
			} 
		})(),F=(Y?S(Y):"")||Y||"",J=D==="private"&&F&&!!(g[F]||g[Y||""]);
		if(D==="private"&&F)if(J){
			const re=$(F);
			re.length>0&&j.push(`### ${F}\u7684\u8868\u60C5\u5305
${re.join("\u3001")}`) 
		}else{
			const re=E();
			re.length>0&&j.push(`### \u901A\u7528\u8868\u60C5\u5305
${re.join("\u3001")}`);
			const Ce=$(F);
			Ce.length>0&&j.push(`### ${F}\u7684\u8868\u60C5\u5305
${Ce.join("\u3001")}`) 
		}else{
			const re=E();
			re.length>0&&j.push(`### \u901A\u7528\u8868\u60C5\u5305
${re.join("\u3001")}`) 
		}
		return j.length===0?"":`## \u8868\u60C5\u5305\u5E93

\u4EE5\u4E0B\u662F\u53EF\u7528\u7684\u8868\u60C5\u5305\u540D\u79F0\u5217\u8868\uFF0C\u53D1\u9001\u8868\u60C5\u5305\u6D88\u606F\u65F6\u53EA\u9700\u586B\u5199\u8868\u60C5\u5305\u540D\u79F0\uFF0C\u65E0\u9700\u586B\u5199\u94FE\u63A5\uFF1A

${j.join(`

`)}

\u4F7F\u7528\u89C4\u5219\uFF1A
- \u8868\u60C5\u5305\u6D88\u606F\u7684 c \u5B57\u6BB5\u586B\u5199\u8868\u60C5\u5305\u540D\u79F0\u5373\u53EF
- \u7CFB\u7EDF\u4F1A\u81EA\u52A8\u6839\u636E\u540D\u79F0\u5339\u914D\u5BF9\u5E94\u7684\u56FE\u7247\u94FE\u63A5
- \u53EA\u80FD\u4F7F\u7528\u4E0A\u9762\u7ED9\u51FA\u7684\u8868\u60C5\u5305\uFF0C\u4E0D\u8981\u4F7F\u7528\u5217\u8868\u4E4B\u5916\u7684\u8868\u60C5\u5305
- \u5C3D\u91CF\u4E0D\u8981\u91CD\u590D\u4F7F\u7528\u8FC7\u53BB\u804A\u5929\u4E2D\u7528\u8FC7\u7684\u8868\u60C5\u5305` 
	}
	function G(D,Y=!1){
		const j=[],g=w("__common__");
		if(g.length>0){
			const F=g.join("\u3001");
			j.push(`### \u901A\u7528\u76F4\u64AD\u56FE\u7247\u5E93
${F}`) 
		}
		if(D&&D.length>0)for(const F of D){
			const J=w(F);
			if(J.length>0){
				const re=J.join("\u3001");
				j.push(`### ${F}\u7684\u76F4\u64AD\u56FE\u7247\u5E93
${re}`) 
			} 
		}
		return j.length===0?"":`## \u76F4\u64AD\u56FE\u7247\u5E93

${Y?"\u4EE5\u4E0B\u662F\u5F53\u524D\u4E3B\u64AD\u7684\u53EF\u7528\u76F4\u64AD\u56FE\u7247\u540D\u79F0\u5217\u8868":"\u4EE5\u4E0B\u662F\u5404\u4E3B\u64AD\u7684\u53EF\u7528\u76F4\u64AD\u56FE\u7247\u540D\u79F0\u5217\u8868"}\uFF0C\u5728\u76F4\u64AD\u5185\u5BB9\u4E2D\u5F15\u7528\u56FE\u7247\u65F6\u53EA\u9700\u586B\u5199\u56FE\u7247\u540D\u79F0\uFF1A

${j.join(`

`)}

\u4F7F\u7528\u89C4\u5219\uFF1A
- image \u5B57\u6BB5\u586B\u5199\u56FE\u7247\u540D\u79F0\u5373\u53EF
- \u7CFB\u7EDF\u4F1A\u81EA\u52A8\u6839\u636E\u540D\u79F0\u5339\u914D\u5BF9\u5E94\u7684\u56FE\u7247\u94FE\u63A5` 
	}
	function q(D,Y,j,g,F){
		if(!D||!Y)return"";
		const J=v(D,Y[D]);
		if(!J)return"";
		const re=[];
		if(D==="privateChat"){
			const Ce=u("private",j&&j.length>0?j[0]:void 0);
			Ce&&re.push(Ce) 
		}else if(D==="groupChat"){
			const Ce=u("group");
			Ce&&re.push(Ce) 
		}
		if((D==="privateChat"||D==="groupChat")&&j&&j.length>0){
			const Ce=(function(Ee){
				if(!Ee||Ee.length===0)return"";const fe=[],ne=O("__common__");if(ne.length>0){
					const I=ne.join("\u3001");fe.push(`### \u901A\u7528\u56FE\u7247\u5E93
${I}`) 
				}
				for(const I of Ee){
					const Q=O(I);if(Q.length>0){
						const be=Q.join("\u3001");fe.push(`### ${I}\u7684\u56FE\u7247\u5E93
${be}`) 
					} 
				}
				return fe.length===0?"":`## \u4EBA\u7269\u56FE\u7247\u5E93

\u4EE5\u4E0B\u662F\u5F53\u524D\u804A\u5929\u5BF9\u8C61\u7684\u53EF\u7528\u56FE\u7247\u540D\u79F0\u5217\u8868\uFF0C\u53D1\u9001\u56FE\u7247\u6D88\u606F\u65F6\u53EA\u9700\u586B\u5199\u56FE\u7247\u540D\u79F0\uFF0C\u65E0\u9700\u586B\u5199\u94FE\u63A5\uFF1A

${fe.join(`

`)}

\u4F7F\u7528\u89C4\u5219\uFF1A
- \u56FE\u7247\u6D88\u606F\u7684 c \u5B57\u6BB5\u586B\u5199\u56FE\u7247\u540D\u79F0\u5373\u53EF
- \u7CFB\u7EDF\u4F1A\u81EA\u52A8\u6839\u636E\u540D\u79F0\u5339\u914D\u5BF9\u5E94\u7684\u56FE\u7247\u94FE\u63A5
- \u4E5F\u53EF\u4EE5\u4F7F\u7528 imgdesc \u7C7B\u578B\u63CF\u8FF0\u56FE\u7247\u5185\u5BB9\uFF0C\u8BA9\u7CFB\u7EDF\u751F\u6210\u63CF\u8FF0\u6027\u56FE\u7247` 
			})(j);
			Ce&&re.push(Ce) 
		}
		if(D==="live"){
			if(j&&j.length>0){
				const Ce=G(j,!0);
				Ce&&re.push(Ce) 
			} 
		}else if(D==="liveList"){
			const Ce=g||j||[];
			if(Ce.length>0){
				const Ee=G(Ce,!1);
				Ee&&re.push(Ee) 
			} 
		}
		if(D==="map"){
			const Ce=(function(Ee){
				try{
					const fe=typeof getLastMessageId=="function"?getLastMessageId():globalThis?.SillyTavern?.chat?.length?globalThis.SillyTavern.chat.length-1:-1;if(typeof fe!="number"||fe<0)return null;const ne=(0,c.Q)().historyReadCount,I=ne===0?0:Math.max(0,fe-ne+1),Q=getChatMessages(`${I}-${fe}`);if(!Q||Q.length===0)return null;const be=new RegExp(`<phone_module\\s+type="${Ee}"[^>]*>([\\s\\S]*?)</phone_module>`);for(let Se=Q.length-1;Se>=0;Se--){
						const Be=Q[Se],ge=String(Be.message||""),ve=be.exec(ge);if(ve)try{
							const Ve=ve[1].trim();return i().parse(Ve) 
						}catch(Ve){
							return console.warn(`[AutoFill] \u89E3\u6790\u5386\u53F2\u6A21\u5757\u5931\u8D25: ${Ee}`,Ve),null 
						} 
					}
					return null 
				}catch(fe){
					return console.warn(`[AutoFill] \u8BFB\u53D6\u5386\u53F2\u6A21\u5757\u5931\u8D25: ${Ee}`,fe),null 
				} 
			})("map");
			if(Ce&&Ce.locations&&Object.keys(Ce.locations).length>0){
				const Ee=(function(){
					const fe=te();if(!fe||!fe.map||!fe.map.districts)return"";const ne=fe.map,I=[];I.push(`## \u5730\u56FE\u5730\u70B9\u6846\u67B6

\u3010\u91CD\u8981\u3011\u751F\u6210\u5730\u56FE\u6570\u636E\u65F6\uFF0C\u5FC5\u987B\u4E25\u683C\u6309\u7167\u4EE5\u4E0B\u5730\u70B9\u6846\u67B6\u7F16\u5199\uFF0C\u4E0D\u5F97\u81EA\u884C\u521B\u9020\u65B0\u5730\u70B9\uFF1A

\u5730\u56FE\u540D\u79F0: ${ne.name}`);const Q=[];for(const be of ne.districts)if(be.subLocations&&be.subLocations.length>0){
						const Se=be.subLocations.map(Be=>Be.name).join("\u3001");Q.push(`- ${be.name}\uFF08\u5B50\u5730\u70B9\uFF1A${Se}\uFF09`) 
					}else Q.push(`- ${be.name}`);return I.push(`\u5730\u70B9\u5217\u8868\uFF1A
${Q.join(`
`)}`),I.push(`\u89C4\u5219\u8BF4\u660E\uFF1A
- locations \u5B57\u6BB5\u4E2D\u7684\u952E\u540D\u5FC5\u987B\u662F\u4E0A\u8FF0\u5730\u70B9\u5217\u8868\u4E2D\u7684\u5730\u70B9\u540D\u79F0
- characters \u5B57\u6BB5\u4E2D\u7684 location \u503C\u5FC5\u987B\u4F7F\u7528\u4E0A\u8FF0\u5730\u70B9\u540D\u79F0
- \u5982\u679C\u89D2\u8272\u5728\u5B50\u5730\u70B9\uFF0Clocation \u683C\u5F0F\u4E3A"\u4E3B\u5730\u70B9/\u5B50\u5730\u70B9"\uFF0C\u5982"\u5B66\u6821/\u6559\u5BA4"
- \u4E0D\u8981\u521B\u9020\u4E0D\u5B58\u5728\u7684\u5730\u70B9\u540D\u79F0`),I.join(`

`) 
				})();
				Ee&&re.push(Ee) 
			} 
		}
		return F&&re.push(F),(()=>{
			try{
				const __v=typeof getVariables=="function"?getVariables({
					type:"character"
				})||{}:{};const __cs=(__v&&__v.phone_data&&__v.phone_data.characters)||[];const __rows=[];for(const __c of (Array.isArray(__cs)?__cs:[]).slice(0,15)){
					const __nm=[__c&&__c.name,__c&&__c.nickname].filter(Boolean).join("/");if(!__nm)continue;const __ig=(__c&&__c.imageGen)||{};const __ap=(__c&&__c.appearance&&__c.appearance.common)||{};const __tags=[String(__ig.traitsTags||"").trim(),[__ap.hairColor,__ap.hairStyle,__ap.bangs,__ap.eyeColor,__ap.skinTone,__ap.height,__ap.build].filter(x=>x&&x!=="\u5F85\u5B9A").join(",")].filter(Boolean).join(", ");const __nat=String(__ig.traitsNatural||"").trim();const __rels=(Array.isArray(__c&&__c.relationships)?__c.relationships:[]).map(r=>{
						const w=r&&r.with||"";const t=r&&r.type||"";const st=r&&r.status||"";return w?`${w}(${t}${st?", "+st:""})`:""
					}).filter(x=>x&&x!=="()").slice(0,6).join("; ");const __seg=[`- ${__nm}`];__tags&&__seg.push(`\u5916\u8c8ctag: ${__tags.slice(0,240)}`);__nat&&__seg.push(`\u5916\u8c8c\u63cf\u8ff0: ${__nat.slice(0,180)}`);__rels&&__seg.push(`\u4eba\u7269\u5173\u7cfb: ${__rels.slice(0,220)}`);__rows.push(__seg.join(" | "))
				}
				__rows.length&&re.push(`## \u89d2\u8272\u8bbe\u5b9a\u901f\u67e5\uff08\u751f\u56fe\u5916\u8c8c\u4e0e\u4eba\u7269\u5173\u7cfb\u5fc5\u987b\u4ee5\u6b64\u4e3a\u51c6\uff1b\u7981\u6b62\u7f16\u9020\u901f\u67e5\u4e2d\u6ca1\u6709\u7684\u5173\u7cfb\u8bcd\u5982 younger brother\uff0c\u6216\u901f\u67e5\u4e2d\u6ca1\u6709\u7684\u5916\u8c8c\uff1b\u901f\u67e5\u6ca1\u6709\u7684\u5b57\u6bb5\u7559\u7a7a\uff09

${__rows.join("\n")}`)
			}catch{}
		})(),re.push(`## \u8F93\u51FA\u683C\u5F0F\u8981\u6C42

${J}`),re.join(`\n\n`) 
	}
	function v(D,Y){
		if(!Y)return"";
		if(Y.includes("t: quote"))return Y;
		if(D==="privateChat")return Y+`

# \u5F15\u7528\u6D88\u606F\uFF08\u56DE\u590D/\u8F6C\u53D1\u5F15\u7528\uFF09
- t: quote          # \u5F15\u7528\u6D88\u606F\uFF08\u56DE\u590D/\u8F6C\u53D1\u5F15\u7528\uFF09
  quote:            # \u88AB\u5F15\u7528\u7684\u6D88\u606F\u4FE1\u606F
    name: {{\u88AB\u5F15\u7528\u4EBA\u59D3\u540D/\u7F51\u540D}}
    t: text|image|sticker|imgdesc|voice|file|link|...  # \u88AB\u5F15\u7528\u6D88\u606F\u7C7B\u578B
    c: {{\u88AB\u5F15\u7528\u6D88\u606F\u5185\u5BB9\uFF08\u4E0E\u5BF9\u5E94\u7C7B\u578B\u7684\u5185\u5BB9\u4E00\u81F4\uFF09}}
  c: {{\u81EA\u5DF1\u7684\u6D88\u606F\u5185\u5BB9\uFF08\u4E0E text \u4E00\u81F4\uFF09}}
  time: "{{\u65F6\u95F4}}"`;
		if(D==="groupChat"){
			const j=`

# \u5F15\u7528\u6D88\u606F\uFF08\u56DE\u590D/\u8F6C\u53D1\u5F15\u7528\uFF09
- t: quote          # \u5F15\u7528\u6D88\u606F\uFF08\u56DE\u590D/\u8F6C\u53D1\u5F15\u7528\uFF09
  quote:            # \u88AB\u5F15\u7528\u7684\u6D88\u606F\u4FE1\u606F
    name: {{\u88AB\u5F15\u7528\u4EBA\u59D3\u540D/\u7F51\u540D}}
    t: text|image|sticker|imgdesc|voice|file|link|...  # \u88AB\u5F15\u7528\u6D88\u606F\u7C7B\u578B
    c: {{\u88AB\u5F15\u7528\u6D88\u606F\u5185\u5BB9\uFF08\u4E0E\u5BF9\u5E94\u7C7B\u578B\u7684\u5185\u5BB9\u4E00\u81F4\uFF09}}
  c: {{\u81EA\u5DF1\u7684\u6D88\u606F\u5185\u5BB9\uFF08\u4E0E text \u4E00\u81F4\uFF09}}
  time: "{{\u65F6\u95F4}}"
  sender:
    name: {{\u53D1\u9001\u8005\u59D3\u540D}}`,g="# \u4EC5\u5141\u8BB8\u751F\u6210\u5176\u4ED6\u7FA4\u6210\u5458\u53D1\u9001\u7684\u6D88\u606F",F=Y.indexOf(g);
			return F!==-1?`${Y.slice(0,F).trimEnd()}${j}

${Y.slice(F)}`:Y+j 
		}
		return Y 
	}
	async function x(D,Y){
		let j={};
		try{
			const g=getLastMessageId();
			if(g>=0){
				const F=getVariables({
					type:"message",message_id:g 
				})||{},J=getVariables({
					type:"chat" 
				})||{},re=getVariables({
					type:"character" 
				})||{},Ce=getVariables({
					type:"global" 
				})||{};
				j={
					...F,message:F,chat:J,character:re,global:Ce 
				},console.info(`[AutoFill] \u4ECE\u697C\u5C42 ${g} \u8BFB\u53D6\u53D8\u91CF\uFF08\u5E76\u9644\u52A0 chat/character/global \u53D8\u91CF\uFF09`) 
			} 
		}catch(g){
			console.warn("[AutoFill] \u83B7\u53D6\u697C\u5C42\u53D8\u91CF\u5931\u8D25:",g) 
		}
		return await Promise.all(D.map(async g=>{
			const F={
				...g 
			};switch(g.id){
				case"char-description":{
					const J=getCharData("current");F.content=J?.description||"" 
				}
				break;case"persona-description":{
					const J=SillyTavern.powerUserSettings?.persona_description||"";F.content=J 
				}
				break;case"worldbook-before":F.content=await B(j);break;case"worldbook-after":F.content=await T(j);break;case"user-character-info":F.content=K(Y.characterName,Y.targetCharacters);break;case"history":F.content=await b(Y.historyConfig||{
					maxMessages:100,includeSystem:!1 
				});break;case"character":{
					const J=[],re=m(Y.characterName);if(re&&J.push(re),Y.currentView==="data"){
						const Ce=await W();Ce&&J.push(Ce) 
					}else if(Y.targetCharacters&&Y.targetCharacters.length>0){
						const Ce=await h(Y.targetCharacters,j);Ce&&J.push(Ce) 
					}else{
						const Ce=await W();Ce&&J.push(Ce) 
					}
					F.content=J.join(`

`) 
				}
				break;case"page":Y.currentPage&&(F.content=await P(Y.currentPage,j));break;case"format":F.content=q(Y.currentView,Y.formatGuide,Y.targetCharacters,Y.allCharacters,Y.extraInfo);break;case"input":Y.userInput&&(F.content=Y.userInput) 
			}
			return F 
		})) 
	}
	function f(D){
		return D.filter(Y=>Y.content.trim()).map(Y=>({
			role:Y.role,content:Y.content 
		})) 
	} 
}});
