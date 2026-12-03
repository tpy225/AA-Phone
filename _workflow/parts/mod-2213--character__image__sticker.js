Object.assign(globalThis.__wkMods,{2213(a,r,t){
	t.d(r,{
		FI:()=>S,Gf:()=>oe,IS:()=>U,KI:()=>Z,MI:()=>ce,Ns:()=>B,Sp:()=>h,U_:()=>C,ar:()=>p,bX:()=>K,ev:()=>E,f6:()=>P,jH:()=>le,nC:()=>O,qU:()=>N,sd:()=>d,uk:()=>T,wH:()=>$,xd:()=>b 
	});
	var n=t(7856),o=t.n(n),s=t(2224),i=t.n(s),l=t(8366),c=t(5849),A=t(9852);
	function p(){
		try{
			const m=getVariables({
				type:"chat"
			})||{},u=i().get(m,"phone_data");
			if(u&&Array.isArray(u.characters))return{
				characters:u.characters,randomAvatars:Array.isArray(u.randomAvatars)&&u.randomAvatars.length?u.randomAvatars:(c.I1||[])
			}
		}catch(m){
			console.warn("[Data] \u65E0\u6CD5\u4ECE\u804A\u5929\u53D8\u91CF\u8BFB\u53D6\u57FA\u672C\u4FE1\u606F:",m)
		}
		return console.info("[Data] \u804A\u5929\u53D8\u91CF\u65E0\u624B\u673A\u6570\u636E"),{
			characters:[],randomAvatars:c.I1||[]
		}
	}
	function C(){
		return p().randomAvatars||[] 
	}
	function E(m){
		const u=C();
		return u.length===0?"":u[m.split("").reduce((G,q)=>G+q.charCodeAt(0),0)%u.length] 
	}
	function $(m){
		const u=O(m);
		if(u?.avatar)return u.avatar;
		const G=w(m);
		return G?.avatar?G.avatar:E(m) 
	}
	function O(m){
		const{
			characters:u 
		}=p();
		return u?.find(G=>G.name===m)||u?.find(G=>G.nickname===m) 
	}
	function w(m){
		try{
			const u=getVariables({
				type:"chat"
			})||{},G=i().get(u,"phone_data.user");
			if(G&&(G.name===m||G.nickname===m))return G
		}catch(u){
			console.warn("[Data] \u65E0\u6CD5\u8BFB\u53D6\u7528\u6237\u4FE1\u606F:",u) 
		} 
	}
	function S(m){
		const u=O(m);
		if(u)return u.nickname||u.name||m;
		const G=w(m);
		return G&&(G.nickname||G.name)||m 
	}
	function Z(m){
		return O(m)?.name||m 
	}
	const te=l;
	function X(){
		const m=(function(){
			try{
				const G=getVariables({
					type:"character" 
				}),q=i().get(G,"phone_sticker_library");if(q&&Array.isArray(q)&&q.length>0)return q 
			}catch(G){
				console.warn("[Data] \u83B7\u53D6\u4FDD\u5B58\u7684\u8868\u60C5\u5305\u5E93\u5931\u8D25:",G) 
			}
			return te 
		})(),u=(function(){
			try{
				const G=getVariables({
					type:"character" 
				}),q=i().get(G,"phone_character_sticker_library");return q&&typeof q=="object"?q:{} 
			}catch{
				return{} 
			} 
		})();
		return[...m,...Object.values(u).flat().filter(G=>!!(G&&typeof G.name=="string"&&typeof G.url=="string"))] 
	}
	function K(m){
		const __u=X().find(G=>G.name===m)?.url||null;return __u&&typeof globalThis.__phoneAbsUrl=="function"?globalThis.__phoneAbsUrl(__u):__u
	}
	function oe(m){
		if(m.startsWith("http://")||m.startsWith("https://"))return typeof globalThis.__phoneAbsUrl=="function"?globalThis.__phoneAbsUrl(m):m;
		const u=(function(){
			try{
				const G=getVariables({
					type:"character" 
				}),q=i().get(G,"phone_character_images");return q&&typeof q=="object"?q:{} 
			}catch{
				return{} 
			} 
		})();
		for(const G of Object.values(u)){
			const q=G.find(v=>v.name===m);
			if(q)return typeof globalThis.__phoneAbsUrl=="function"?globalThis.__phoneAbsUrl(q.url):q.url
		}
		return null 
	}
	function le(m){
		if(!m)return null;
		if(m.startsWith("http://")||m.startsWith("https://"))return typeof globalThis.__phoneAbsUrl=="function"?globalThis.__phoneAbsUrl(m):m;
		const u=(function(){
			try{
				const G=getVariables({
					type:"character" 
				}),q=i().get(G,"phone_character_live_images");return q&&typeof q=="object"?q:{} 
			}catch{
				return{} 
			} 
		})();
		for(const G of Object.values(u)){
			const q=G.find(v=>v.name===m);
			if(q)return typeof globalThis.__phoneAbsUrl=="function"?globalThis.__phoneAbsUrl(q.url):q.url
		}
		return null 
	}
	function ce(m,u){
		const G={
			id:`${u+1}`,time:m.time,isMe:m.me??!1 
		};
		switch(m.sender&&(G.sender={
			name:m.sender.name,avatar:$(m.sender.name) 
		}),m.t){
			case"text":return{
				...G,type:"text",content:m.c 
			};
			case"image":return{
				...G,type:"image",content:m.c,description:m.desc,prompt:m.prompt??null,versions:Array.isArray(m.vers)?m.vers.filter(q=>typeof q=="string"&&q):[] 
			};
			case"sticker":return{
				...G,type:"sticker",content:m.c 
			};
			case"imgdesc":return{
				...G,type:"text-image",content:m.c,description:m.c,prompt:m.prompt??null 
			};
			case"voice":return{
				...G,type:"voice",duration:"0:15",voiceText:m.c,audioFile:m.audio 
			};
			case"transfer":return{
				...G,type:"transfer",amount:String(m.amt||"0"),note:m.note,transferTime:m.transferTime 
			};
			case"location":return{
				...G,type:"location",partnerLocation:m.partnerLoc,userLocation:m.myLoc,distance:m.dist 
			};
			case"recalled":return{
				...G,type:"recalled",originalContent:m.orig 
			};
			case"news":return{
				...G,type:"news",title:m.title,source:m.source,publishDate:m.publishDate,views:m.views,content:m.content,keyData:m.keyData,likes:m.likes,comments:m.comments 
			};
			case"link":return{
				...G,type:"browser-share",title:m.title,source:m.source,description:m.preview,url:m.url 
			};
			case"file":return{
				...G,type:"file",filename:m.name,filesize:m.size,description:m.desc 
			};
			case"quote":return{
				...G,type:"quote",content:m.c,quote:m.quote?{
					name:m.quote.name,type:m.quote.t,content:m.quote.c 
				}:void 0 
			};
			case"call-ended":return{
				...G,type:"call-ended",duration:m.duration||"0:00" 
			};
			case"transfer-accepted":return{
				...G,type:"transfer-accepted",amount:String(m.amt||"0") 
			};
			case"transfer-rejected":return{
				...G,type:"transfer-rejected",amount:String(m.amt||"0") 
			};
			case"poke":return{
				...G,type:"poke" 
			};
			case"listen-together":return{
				...G,type:"listen-together" 
			};
			case"listen-accepted":return{
				...G,type:"listen-accepted" 
			};
			case"listen-rejected":return{
				...G,type:"listen-rejected" 
			};
			default:return{
				...G,type:"text",content:m.c||"[\u672A\u77E5\u6D88\u606F]" 
			} 
		} 
	}
	function H(m){
		if(!m)return"\u6682\u65E0\u6D88\u606F";
		switch(m.t){
			case"text":default:return m.c||"\u6682\u65E0\u6D88\u606F";
			case"image":case"imgdesc":return"[\u56FE\u7247]";
			case"sticker":return"[\u8868\u60C5]";
			case"voice":return"[\u8BED\u97F3]";
			case"transfer":return"[\u8F6C\u8D26]";
			case"location":return"[\u4F4D\u7F6E]";
			case"recalled":return"[\u6D88\u606F\u5DF2\u64A4\u56DE]";
			case"news":return"[\u65B0\u95FB\u5206\u4EAB]";
			case"link":return"[\u94FE\u63A5]";
			case"file":return"[\u6587\u4EF6]";
			case"quote":return`${m.quote?.name?`@${m.quote.name} `:""}${m.c||""}`.trim()||"[\u5F15\u7528]";
			case"call-ended":return"[\u901A\u8BDD\u7ED3\u675F]";
			case"transfer-accepted":return"[\u5DF2\u9886\u53D6\u8F6C\u8D26]";
			case"transfer-rejected":return"[\u5DF2\u62D2\u7EDD\u8F6C\u8D26]";
			case"listen-together":return"[\u4E00\u8D77\u542C]";
			case"listen-accepted":return"[\u5DF2\u63A5\u53D7\u4E00\u8D77\u542C]";
			case"listen-rejected":return"[\u5DF2\u62D2\u7EDD\u4E00\u8D77\u542C]" 
		} 
	}
	function se(m,u){
		return u==="private"?(function(G){
			const q=String(G||"").trim();if(!q)return"";if(q.includes(",")){
				const v=q.split(",").map(x=>x.trim()).filter(Boolean).sort((x,f)=>x.localeCompare(f,"zh-CN"));return v.length===2?`${v[0]},${v[1]}`:v.join(",") 
			}
			if(q.includes("\u548C")){
				const v=q.split("\u548C").map(x=>x.trim()).filter(Boolean).sort((x,f)=>x.localeCompare(f,"zh-CN"));if(v.length===2)return`${v[0]},${v[1]}` 
			}
			return q 
		})(m):String(m||"").trim() 
	}
	function R(m,u){
		const G=String(u?.kind||"").trim();
		return G==="private"||G==="group"?G:String(m||"").trim().includes(",")?"private":"group" 
	}
	function y(m,u){
		return m==="private"?u.replace(","," \xB7 "):u 
	}
	function M(){
		const m=new Map;
		try{
			const u=getLastMessageId();
			if(u<0)return m;
			const G=(0,A.Q)().historyReadCount,q=G===0?0:Math.max(0,u-G+1),v=getChatMessages(`${q}-${u}`);
			if(!v||v.length===0)return m;
			const x=/<chat_history\s+target="([^"]+)"\s+type="(private|group)"[^>]*>([\s\S]*?)<\/chat_history>/g;
			for(let f=v.length-1;f>=0;f--){
				const D=v[f];
				let Y;
				const j=String(D.message||"");
				for(;(Y=x.exec(j))!==null;){
					const g=Y[1],F=Y[2],J=Y[3].trim(),re=`${F}:${g}`;
					if(!m.has(re))try{
						const Ce=o().parse(J);
						Ce&&Ce.messages&&Array.isArray(Ce.messages)&&m.set(re,{
							target:g,type:F,messages:Ce.messages,messageId:D.message_id 
						}) 
					}catch(Ce){
						console.warn(`[Data] \u89E3\u6790\u697C\u5C42 ${D.message_id} \u7684\u804A\u5929\u8BB0\u5F55\u5931\u8D25:`,Ce) 
					} 
				}
				x.lastIndex=0 
			} 
		}catch(u){
			console.error("[Data] \u8BFB\u53D6\u9152\u9986\u804A\u5929\u5386\u53F2\u5931\u8D25:",u) 
		}
		return m 
	}
	async function B(){
		const m=[];
		try{
			const u=M();
			let G=-1;
			for(const x of u.values())x.messageId>G&&(G=x.messageId);
			// 候选池（聊天级 phone_data.characters 中 isFriend===false）+ 楼层私聊建议（未在联系人中的）
			const q=globalThis.__phoneLoadData?await globalThis.__phoneLoadData():null,v=new Set;
			if(q&&Array.isArray(q.characters))for(const x of q.characters){
				const f=String(x?.name||"").trim();
				if(f)v.add(f),x?.nickname&&v.add(String(x.nickname).trim())
			}
			q&&q.user&&typeof q.user==="object"&&(q.user.name&&v.add(String(q.user.name).trim()),q.user.nickname&&v.add(String(q.user.nickname).trim()));
			for(const x of q&&Array.isArray(q.characters)?q.characters:[]){
				if(!x||x.isFriend!==false)continue;
				const f=String(x.name||"").trim();
				if(!f)continue;
				m.push({
					id:x.id||`nf_${f}`,name:f,avatar:x.avatar||E(f),preview:"\u5019\u9009\u8054\u7CFB\u4EBA",time:"",unread:!1,messageId:-1,inPool:!0
				})
			}
			if(u.size>0){
				for(const x of u.values()){
					if(x.type!=="private")continue;
					const f=String(x.target||"").trim();
					if(!f||v.has(f)||!Array.isArray(x.messages)||x.messages.length===0||!x.messages.some(g=>!g?.me))continue;
					const D=x.messages[x.messages.length-1],Y=H(D),j=String(D?.time||"").trim()||"00:00";
					m.push({
						id:`nf_${f}`,name:f,avatar:E(f),preview:Y,time:j,unread:x.messageId===G,messageId:x.messageId,inPool:!1
					})
				}
				m.sort((x,f)=>(f.messageId||0)-(x.messageId||0))
			}
		}catch(u){
			console.error("[Data] \u8BFB\u53D6\u65B0\u670B\u53CB\u5217\u8868\u5931\u8D25:",u)
		}
		return m
	}
	function T(){
		const m=[];
		try{
			const u=getLastMessageId();
			if(u<0)return m;
			const G=(0,A.Q)().historyReadCount,q=G===0?0:Math.max(0,u-G+1),v=getChatMessages(`${q}-${u}`);
			if(!v||v.length===0)return m;
			const x=new Map,f=/<chat_history[^>]*\btype="peek"[^>]*>([\s\S]*?)<\/chat_history>/g;
			for(let Y=v.length-1;Y>=0;Y--){
				const j=v[Y],g=typeof j?.message_id=="number"?j.message_id:Y,F=String(j.message||"");
				let J;
				for(;(J=f.exec(F))!==null;){
					const re=F.substring(J.index,J.index+J[0].indexOf(">")+1).match(/target="([^"]+)"/),Ce=re?re[1]:"";
					try{
						const Ee=J[1].trim(),fe=o().parse(Ee);
						if(!fe?.messages||!Array.isArray(fe.messages))continue;
						const ne=R(Ce,fe),I=se(Ce,ne);
						if(!I)continue;
						const Q=`${ne}:${I}`;
						x.has(Q)||x.set(Q,{
							target:I,kind:ne,messages:fe.messages,messageId:g 
						}) 
					}catch(Ee){
						console.warn(`[Data] \u89E3\u6790\u697C\u5C42 ${g} \u7684\u5077\u770B\u8BB0\u5F55\u5931\u8D25:`,Ee) 
					} 
				}
				f.lastIndex=0 
			}
			if(x.size===0)return m;
			let D=-1;
			for(const Y of x.values())Y.messageId>D&&(D=Y.messageId);
			for(const Y of x.values()){
				const j=Y.messages[Y.messages.length-1],g=H(j),F=j?.time||"00:00",J=y(Y.kind,Y.target),re=Y.kind==="private"&&Y.target.split(",")[0]||Y.target;
				m.push({
					id:`peek_${Y.kind}_${Y.target}`,kind:Y.kind,target:Y.target,name:J,avatar:E(re),preview:g,time:F,unread:Y.messageId===D,messageId:Y.messageId 
				}) 
			} 
		}catch(u){
			console.error("[Data] \u8BFB\u53D6\u5077\u770B\u804A\u5929\u5217\u8868\u5931\u8D25:",u) 
		}
		return m 
	}
	function N(m,u,G=100){
		const q=[];
		try{
			const v=getLastMessageId();
			if(v<0)return q;
			const x=(0,A.Q)().historyReadCount,f=x===0?0:Math.max(0,v-x+1),D=getChatMessages(`${f}-${v}`);
			if(!D||D.length===0)return q;
			const Y=se(m,u),j=new RegExp('<chat_history[^>]*\\btype="peek"[^>]*>([\\s\\S]*?)</chat_history>',"g");
			for(let g=D.length-1;g>=0&&q.length<G;g--){
				const F=D[g],J=typeof F?.message_id=="number"?F.message_id:g,re=String(F.message||"");
				let Ce;
				const Ee=[];
				for(;(Ce=j.exec(re))!==null;){
					const fe=re.substring(Ce.index,Ce.index+Ce[0].indexOf(">")+1).match(/target="([^"]+)"/),ne=fe?fe[1]:"";
					try{
						const I=Ce[1].trim(),Q=o().parse(I);
						if(!Q?.messages||!Array.isArray(Q.messages))continue;
						const be=R(ne,Q),Se=se(ne,be);
						if(be!==u||Se!==Y)continue;
						const Be={
							info:{
								name:Q.name||y(u,Y),kind:u,date:Q.date,time:Q.time 
							},messages:Q.messages,messageId:J,blockIndex:Ee.length 
						};
						Ee.push(Be) 
					}catch(I){
						console.warn(`[Data] \u89E3\u6790\u697C\u5C42 ${J} \u7684\u5077\u770B\u8BB0\u5F55\u5931\u8D25:`,I) 
					} 
				}
				j.lastIndex=0,q.unshift(...Ee) 
			} 
		}catch(v){
			console.error("[Data] \u8BFB\u53D6\u5077\u770B\u5386\u53F2\u5931\u8D25:",v) 
		}
		return q 
	}
	function P(){
		const m=[],G=M();
		let q=-1;
		for(const D of G.values())D.messageId>q&&(q=D.messageId);
		// 唯一真源=聊天级 phone_data；信息列表只显示 isFriend!==false 的好友（候选池联系人不出现在这里）
		let u=[],v={};
		try{
			v=getVariables({
				type:"chat"
			})||{}
		}catch(D){
			console.warn("[Data] \u65E0\u6CD5\u8BFB\u53D6\u804A\u5929\u53D8\u91CF:",D)
		}
		if(Array.isArray(v.phone_data?.characters))u=v.phone_data.characters.filter(D=>D&&D.isFriend!==false);
		let x=[];
		u.length>0&&(x=u.map(D=>D.name)),console.info("[Data] privateChats \u6765\u6E90: \u804A\u5929\u7EA7 phone_data.characters(isFriend), \u6570\u91CF:",x.length);
		let f=[];
		Array.isArray(v.phone_group_chats)?f=v.phone_group_chats:v.phone_data?.groups&&(f=v.phone_data.groups),console.info("[Data] \u804A\u5929\u5217\u8868\u914D\u7F6E:",{
			privateChats:x,groupChats:f,tavernHistoryKeys:Array.from(G.keys()),latestMessageId:q 
		});
		for(const D of x){
			const Y=u.find(Ce=>Ce.name===D),j=`private:${D}`,g=G.get(j);
			let F="\u6682\u65E0\u6D88\u606F",J="00:00",re=0;
			if(g&&g.messages.length>0){
				const Ce=g.messages[g.messages.length-1];
				F=H(Ce),J=Ce.time||"00:00",g.messageId===q&&(re=g.messages.length) 
			}
			m.push({
				id:Y?.id||`char_${D}`,type:"single",name:D,avatar:Y?.avatar||E(D),preview:F,time:J,unread:re 
			}) 
		}
		for(const D of f){
			const Y=`group:${D.name}`,j=G.get(Y);
			let g="\u6682\u65E0\u6D88\u606F",F="00:00",J=0;
			if(j&&j.messages.length>0){
				const re=j.messages[j.messages.length-1];
				g=H(re),F=re.time||"00:00",j.messageId===q&&(J=j.messages.length) 
			}
			m.push({
				id:D.id||`group_${D.name}`,type:"group",name:D.name,avatar:D.avatar||E(D.name),preview:g,time:F,unread:J 
			}) 
		}
		return m 
	}
	function U(m,u=100){
		const G=[];
		try{
			const q=getLastMessageId();
			if(q<0)return G;
			const v=(0,A.Q)().historyReadCount,x=v===0?0:Math.max(0,q-v+1),f=getChatMessages(`${x}-${q}`);
			if(!f||f.length===0)return G;
			const D=new RegExp(`<chat_history\\s+target="${m}"\\s+type="private"[^>]*>([\\s\\S]*?)</chat_history>`,"g");
			for(let j=f.length-1;j>=0&&G.length<u;j--){
				const g=f[j];
				let F;
				const J=String(g.message||""),re=[];
				for(;(F=D.exec(J))!==null;)try{
					const Ce=F[1].trim(),Ee=o().parse(Ce);
					if(Ee?.messages&&Array.isArray(Ee.messages)){
						const fe={
							info:{
								name:Ee.name||m,date:Ee.date,time:Ee.time,emotion:Ee.emotion,location:Ee.location,state:Ee.state,thought:Ee.thought 
							},messages:Ee.messages,messageId:g.message_id,blockIndex:re.length 
						};
						re.push(fe) 
					} 
				}catch(Ce){
					console.warn(`[Data] \u89E3\u6790\u697C\u5C42 ${g.message_id} \u7684\u79C1\u804A\u8BB0\u5F55\u5931\u8D25:`,Ce) 
				}
				D.lastIndex=0,G.unshift(...re) 
			}
			const Y=G.reduce((j,g)=>j+g.messages.length,0);
			console.info(`[Data] \u8BFB\u53D6 ${m} \u7684\u79C1\u804A\u8BB0\u5F55: ${G.length} \u5C42, ${Y} \u6761\u6D88\u606F`) 
		}catch(q){
			console.error("[Data] \u8BFB\u53D6\u79C1\u804A\u5386\u53F2\u5931\u8D25:",q) 
		}
		return G 
	}
	function h(m,u=100){
		const G=[];
		try{
			const q=getLastMessageId();
			if(console.info(`[Data] \u7FA4\u804A\u5386\u53F2 - lastMsgId: ${q}, \u7FA4\u540D: "${m}"`),q<0)return G;
			let v="",x=0;
			try{
				const J=getVariables({
					type:"chat"
				})||{},re=Array.isArray(J.phone_group_chats)?J.phone_group_chats:i().get(J,"phone_data.groups");
				if(Array.isArray(re)){
					const Ce=re.find(fe=>String(fe?.name||"").trim()===m);
					v=typeof Ce?.avatar=="string"?Ce.avatar:"";
					const Ee=Array.isArray(Ce?.mainMembers)?Ce.mainMembers.length:Number(Ce?.members);
					x=Number.isFinite(Ee)?Ee:0 
				} 
			}catch(J){
				console.warn("[Data] \u8BFB\u53D6\u7FA4\u804A\u5934\u50CF\u5931\u8D25(\u5FFD\u7565):",J) 
			}
			const f=v||E(m),D=(0,A.Q)().historyReadCount,Y=D===0?0:Math.max(0,q-D+1),j=getChatMessages(`${Y}-${q}`);
			if(!j||j.length===0)return G;
			const g=new RegExp('<chat_history[^>]*\\btype="group"[^>]*>([\\s\\S]*?)</chat_history>',"g");
			for(let J=j.length-1;J>=0&&G.length<u;J--){
				const re=j[J],Ce=typeof re?.message_id=="number"?re.message_id:J,Ee=String(re.message||"");
				let fe;
				const ne=[];
				for(;(fe=g.exec(Ee))!==null;){
					const I=Ee.substring(fe.index,fe.index+fe[0].indexOf(">")+1).match(/target="([^"]+)"/);
					if((I?String(I[1]).trim():"")===String(m||"").trim())try{
						const Q=fe[1].trim(),be=o().parse(Q);
						if(be?.messages&&Array.isArray(be.messages)){
							const Se=Number(be?.members),Be={
								info:{
									id:m,name:m,avatar:f,members:Number.isFinite(Se)?Se:x,date:be?.date,time:be?.time 
								},messages:be.messages,messageId:Ce,blockIndex:ne.length 
							};
							ne.push(Be),console.info(`[Data] \u7FA4\u804A\u5386\u53F2 - \u627E\u5230\u697C\u5C42 ${Ce}, \u6D88\u606F\u6570: ${be.messages.length}`) 
						} 
					}catch(Q){
						console.warn(`[Data] \u89E3\u6790\u697C\u5C42 ${Ce} \u7684\u7FA4\u804A\u8BB0\u5F55\u5931\u8D25:`,Q) 
					} 
				}
				g.lastIndex=0,G.unshift(...ne) 
			}
			const F=G.reduce((J,re)=>J+re.messages.length,0);
			console.info(`[Data] \u8BFB\u53D6 ${m} \u7684\u7FA4\u804A\u8BB0\u5F55: ${G.length} \u5C42, ${F} \u6761\u6D88\u606F`) 
		}catch(q){
			console.error("[Data] \u8BFB\u53D6\u7FA4\u804A\u5386\u53F2\u5931\u8D25:",q) 
		}
		return G 
	}
	function d(m){
		const u=[];
		try{
			const G=getLastMessageId();
			if(G<0)return u;
			const q=(0,A.Q)(),v=q.historyReadCount,x=v===0?0:Math.max(0,G-v+1),f=getChatMessages(`${x}-${G}`);
			if(!f||f.length===0)return u;
			const D=(F=>F.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"))(String(m||"")),Y=new RegExp(`<phone_module\\s+type="listenTogether"\\s+character="${D}"[^>]*>([\\s\\S]*?)</phone_module>`,"g"),j=F=>{
				const J=[],re=String(F?.message||""),Ce=typeof F?.message_id=="number"?F.message_id:-1;
				let Ee;
				for(;(Ee=Y.exec(re))!==null;)try{
					const fe=String(Ee?.[1]||"").trim();
					if(!fe)continue;
					const ne=o().parse(fe);
					ne?.messages&&Array.isArray(ne.messages)&&J.push({
						info:{
							name:ne.name,date:ne.date,time:ne.time,state:ne.state,thought:ne.thought 
						},messages:ne.messages,messageId:Ce 
					}) 
				}catch(fe){
					console.warn(`[Data] \u89E3\u6790\u697C\u5C42 ${Ce} \u7684\u4E00\u8D77\u542C\u8BB0\u5F55\u5931\u8D25:`,fe) 
				}
				return Y.lastIndex=0,J 
			};
			if(q.appendToLastMessage)for(let F=0;F<f.length;F++){
				const J=j(f[F]);
				J.length>0&&u.push(...J) 
			}else for(let F=f.length-1;F>=0;F--){
				const J=j(f[F]);
				if(J.length===0)break;
				u.unshift(...J) 
			}
			const g=u.reduce((F,J)=>F+J.messages.length,0);
			console.info(`[Data] \u8BFB\u53D6 ${m} \u7684\u4E00\u8D77\u542C\u8BB0\u5F55: ${u.length} \u5C42, ${g} \u6761\u6D88\u606F`) 
		}catch(G){
			console.error("[Data] \u8BFB\u53D6\u4E00\u8D77\u542C\u5386\u53F2\u5931\u8D25:",G) 
		}
		return u 
	}
	async function b(m,u,G,q=!1){
		try{
			const v=Date.now(),x={
				name:G.name||m,date:G.date,time:G.time,state:G.state||"",thought:G.thought||"",messages:u 
			},f=`<phone_module type="listenTogether" character="${m}" timestamp="${v}">
${o().stringify(x)}</phone_module>`;
			if(q){
				const D=getLastMessageId();
				if(D>=0){
					const Y=getChatMessages(String(D))||getChatMessages(`${D}-${D}`);
					if(Y&&Y.length>0){
						const j=Y[0].message+`

`+f;
						return await setChatMessages([{
							message_id:D,message:j 
						}]),console.info("[Data] \u4E00\u8D77\u542C\u8BB0\u5F55\u5DF2\u8FFD\u52A0\u5230\u697C\u5C42",D),!0 
					} 
				} 
			}
			return await createChatMessages([{
				role:"assistant",message:f,is_hidden:!1 
			}]),console.info("[Data] \u4E00\u8D77\u542C\u8BB0\u5F55\u5DF2\u4FDD\u5B58\u5230\u65B0\u697C\u5C42"),!0 
		}catch(v){
			return console.error("[Data] \u4FDD\u5B58\u4E00\u8D77\u542C\u5386\u53F2\u5931\u8D25:",v),!1 
		} 
	} 
	;try{globalThis.__aaDefaultLibrary={avatars:Array.isArray(c.I1)?c.I1:[],backgrounds:Array.isArray(c.sQ)?c.sQ:[],music:Array.isArray(c.Og)?c.Og:[]}}catch(e){}
}});
