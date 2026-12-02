Object.assign(globalThis.__wkMods,{9970(a,r,t){
	t.d(r,{
		NightCityApp:()=>Nc,fetchNightCityDataFromAi:()=>nc 
	});
	var n=t(4061),o=t(112),s=t(2224),i=t.n(s),l=t(7856),c=t.n(l),a=t(8700),p=t(9852),En=t(920),Fn=t(685),tt=t(4660);
	// 不夜城板块定义
	const BOARDS=[
		{id:"darkroom",name:"暗房",desc:"自拍/私房/全裸图集区。发帖人本人或分享他人的成人向图片，每条必带 1-3 张；文字以发帖人视角写露骨挑逗与画面描述（谁、在哪、穿没穿、什么姿势、光从哪来）。"},
		{id:"nighttalk",name:"夜话",desc:"成人向交流区：经验分享、教程、求助、约伴、悬赏、玩梗、测评（玩具/姿势/场所/安全）。语气热络随意，像一群熟客在深夜互相打趣。"},
		{id:"city",name:"城市",desc:"同城约：报城市/坐标/年龄身材/想约什么/开房还是上门/怎么联系。语气直白饥渴，带一点现实里的戒备与试探。"},
		{id:"backstage",name:"后台",desc:"幕主播与观众：打赏故事、线下约见、主播私照与私密房内容。可与舞台模块互相引用——帖中出现的台主名可以正是此刻正在开台的那位。"},
		{id:"forbidden",name:"禁区",desc:"背德禁忌：突破伦理与身份界限的关系与性事。语气隐秘、刺激、负罪又沉溺，强调「不能被知道」的紧张感。"},
		{id:"rooftop",name:"天台",desc:"露出与公共场合：暴露、真空出门、野战、被人撞见的经历与计划。语气兴奋、羞耻、上瘾，强调随时会被发现的危险感。"}
	];

	// 读取角色变量中的 phone_data
	function getPhoneData(){
		try{
			const v=getVariables({type:"character"});
			return i().get(v,"phone_data")||{};
		}catch(e){
			console.warn("[NightCity] 无法读取 phone_data:",e);
			return{};
		}
	}

	// 获取角色名单（不夜城只读世界背景，不关联正文）
	function getRoster(){
		const pd=getPhoneData();
		const characters=pd.characters||[];
		const user=pd.user||{};
		return{
			protagonistName:user.name||SillyTavern.name1||"主角",
			contacts:characters.map(c=>({name:c.name,nickname:c.nickname,personality:c.personality||""})),
			global:{
				location:pd.world?.location||"",
				time:pd.world?.time||""
			}
		};
	}

	// 从聊天历史读取不夜城帖子
	function loadNightPosts(){
		try{
			const lastId=getLastMessageId();
			if(lastId<0)return[];
			const readCount=(0,p.Q)().historyReadCount;
			const start=readCount===0?0:Math.max(0,lastId-readCount+1);
			const re=new RegExp(`<phone_module\\b[^>]*\\btype="night"[^>]*>([\\s\\S]*?)</phone_module>`,"g");
			const posts=[];
			// 从一组消息里解析 night module（从新到旧）
			const parseFrom=(msgs)=>{
				if(!msgs||!msgs.length)return!1;
				let found=!1;
				for(let idx=msgs.length-1;idx>=0;idx--){
					const msg=msgs[idx];
					const text=String(msg.message||"");
					const matches=Array.from(text.matchAll(re));
					for(let mi=matches.length-1;mi>=0;mi--){
						try{
							const data=c().parse(String(matches[mi][1]||"").trim());
							if(Array.isArray(data.posts)){
								for(const post of data.posts){
									posts.push({...post,time:data.time||post.time||""});
								}
								found=!0;
							}
						}catch(e){
							console.warn("[NightCity] 解析历史帖子失败:",e);
						}
					}
				}
				return found;
			};
			// 先读读取窗口内的楼层
			parseFrom(getChatMessages(`${start}-${lastId}`));
			// 窗口内没找到（楼层被剧情顶出窗口）→ 全量扫描整个聊天记录兜底
			if(!posts.length)parseFrom(getChatMessages(`0-${lastId}`));
			return posts;
		}catch(e){
			console.warn("[NightCity] 读取历史帖子失败:",e);
			return[];
		}
	}

	// 清理历史楼层里的旧 night module：有其他内容的楼层原地剥离模块，纯不夜城楼层才整楼删除
	async function deleteExistingNightMessages(){
		try{
			const lastId=getLastMessageId();
			if(lastId<0)return;
			// 全量扫描，避免旧模块落在读取窗口外漏删
			const msgs=getChatMessages(`0-${lastId}`);
			if(!msgs||!msgs.length)return;
			const modRe=/<phone_module\b[^>]*\btype="night"[^>]*>[\s\S]*?<\/phone_module>/g;
			const hasRe=/<phone_module\b[^>]*\btype="night"[^>]*>/;
			const toDelete=[],rewrites=[];
			for(const msg of msgs){
				const text=String(msg.message||"");
				if(!hasRe.test(text))continue;
				const stripped=text.replace(modRe,"").replace(/\n{3,}/g,"\n\n").trim();
				if(stripped){
					// 楼层里还有别的内容（如 chat_history），只剥离模块，不动整楼
					rewrites.push({message_id:msg.message_id,message:stripped});
				}else{
					toDelete.push(msg.message_id);
				}
			}
			if(rewrites.length){
				await setChatMessages(rewrites);
				console.info("[NightCity] 已从 "+rewrites.length+" 条消息中剥离旧不夜城模块");
			}
			if(toDelete.length){
				await deleteChatMessages(toDelete);
				console.info("[NightCity] 已删除 "+toDelete.length+" 条旧不夜城楼层");
			}
		}catch(e){
			console.warn("[NightCity] 清理旧消息失败:",e);
		}
	}

	// 保存不夜城帖子：已有楼层优先原地更新；无旧楼层时跟随「追加到最后楼层」设置（关=新开一层）
	async function saveNightPosts(posts,boards){
		try{
			const data={boards:boards||BOARDS.map(b=>b.id),posts:posts.slice(0,100),time:new Date().toLocaleString("zh-CN")};
			const t=c().stringify(data);
			const msg=`<phone_module type="night" timestamp="${Date.now()}">\n${t}\n</phone_module>`;
			const lastId=getLastMessageId();
			if(lastId>=0){
				// 原地更新：把最新内容写回已有 night module 所在楼层（不删楼、不新建，图片与楼层都稳定）
				const msgs=getChatMessages(`0-${lastId}`)||[];
				const modRe=/<phone_module\b[^>]*\btype="night"[^>]*>[\s\S]*?<\/phone_module>/;
				for(let i=msgs.length-1;i>=0;i--){
					const text=String(msgs[i]&&msgs[i].message||"");
					if(!modRe.test(text))continue;
					const updated=text.replace(modRe,msg);
					await setChatMessages([{message_id:msgs[i].message_id,message:updated}]);
					console.info("[NightCity] 已原地更新不夜城楼层 #"+msgs[i].message_id);
					return;
				}
			}
			if((0,p.Q)().appendToLastMessage&&lastId>=0){
				// 跟随设置：追加到最后楼层末尾
				const cur=getChatMessages(String(lastId));
				const base=cur&&cur[0]?String(cur[0].message||""):"";
				await setChatMessages([{message_id:lastId,message:(base?base+"\n\n":"")+msg}]);
				console.info("[NightCity] 已追加到最后一层 #"+lastId);
			}else{
				// 新开一层：先清理旧楼层再创建
				await deleteExistingNightMessages();
				await createChatMessages([{role:"assistant",message:msg,is_hidden:!1}]);
				console.info("[NightCity] 已保存帖子到新楼层");
			}
		}catch(e){
			console.error("[NightCity] 保存帖子失败:",e);
			try{toastr.error("保存不夜城数据失败: "+(e instanceof Error?e.message:"未知错误"));}catch(ge){}
		}
	}

	// 直接 fetch API（绕开 phone preset，让不夜城 prompt 纯净执行）
	async function fetchNightCityDirect(prompt){
		// 读手机文本 API 配置，支持副 API（viewApiMap.night → secondary，否则 primary）
		let rawCfg=null,cfg=null;
		try{rawCfg=JSON.parse(localStorage.getItem("phone_api_config")||"null");}catch(e){}
		if(rawCfg&&rawCfg.primary){
			// 新版嵌套结构
			const useSecondary=rawCfg.enableSecondApi&&rawCfg.viewApiMap&&rawCfg.viewApiMap.night==="secondary"&&rawCfg.secondary&&rawCfg.secondary.url&&rawCfg.secondary.key&&rawCfg.secondary.model;
			cfg=useSecondary?rawCfg.secondary:rawCfg.primary;
		}else if(rawCfg&&rawCfg.url){
			// 旧版扁平结构
			cfg=rawCfg;
		}
		if(!cfg||!cfg.url||!cfg.key||!cfg.model){
			try{toastr.error("[NightCity] 请先在手机设置-AI配置中填写 API URL、Key 和模型");}catch(e){}
			return{success:!1,error:"请先配置手机文本 API"};
		}
		try{toastr.info("[NightCity] 直连 API: "+cfg.apiFormat+"/"+cfg.model);}catch(e){}
		// 组装 endpoint
		let endpoint=String(cfg.url).trim();
		if(cfg.apiFormat==="gemini"){
			let base=endpoint.trim().replace(/\/+$/,"");
			base=base.endsWith("/v1beta/models")?base.slice(0,-7):(base.endsWith("/v1beta")?base:base+"/v1beta");
			endpoint=`${base}/models/${cfg.model.startsWith("models/")?cfg.model.slice(7):cfg.model}:generateContent?key=${encodeURIComponent(cfg.key)}`;
		}else{
			endpoint=endpoint.endsWith("/")?endpoint.slice(0,-1):endpoint;
			endpoint=endpoint.endsWith("/chat/completions")?endpoint:(/\/v\d+$/.test(endpoint)?endpoint+"/chat/completions":endpoint+"/v1/chat/completions");
		}
		const messages=[
			{role:"system",content:"你是一个深夜论坛内容生成器。只输出 JSON，不要任何额外文字。"},
			{role:"user",content:prompt}
		];
		const body=cfg.apiFormat==="gemini"?{
			contents:[{role:"user",parts:[{text:prompt}]}],
			generationConfig:{temperature:0.9}
		}:{
			model:cfg.model,
			messages,
			temperature:0.9,
			stream:!1
		};
		const headers=cfg.apiFormat==="gemini"
			?{"Content-Type":"application/json"}
			:{"Content-Type":"application/json","Authorization":"Bearer "+cfg.key};
		// 发送请求：先直连，失败时（CORS）fallback 本地代理
		const payload=JSON.stringify(body);
		const directFetch=async()=>await fetch(endpoint,{method:"POST",headers,body:payload});
		const proxyFetch=async()=>{
			const proxyUrl=(location.origin||"http://127.0.0.1:8765")+"/_proxy?url="+encodeURIComponent(endpoint);
			const proxyHeaders=cfg.apiFormat==="gemini"
				?{"Content-Type":"application/json"}
				:{"Content-Type":"application/json","x-resp-authorization":"Bearer "+cfg.key};
			return await fetch(proxyUrl,{method:"POST",headers:proxyHeaders,body:payload});
		};
		let resp=null;
		try{
			resp=await directFetch();
		}catch(e){
			// 直连失败（CORS / Load failed），尝试本地代理
			console.info("[NightCity] 直连失败，尝试本地代理...");
			try{toastr.info("[NightCity] 直连失败，尝试本地代理...");}catch(e){}
			try{resp=await proxyFetch();}catch(e2){
				try{toastr.error("[NightCity] 网络错误: "+(e instanceof Error?e.message:String(e)));}catch(_){}
				return{success:!1,error:e instanceof Error?e.message:"网络错误（CORS 被拦？尝试跑本地 serve.py 代理）"};
			}
		}
		if(!resp.ok){
			const txt=await resp.text();
			try{toastr.error("[NightCity] API "+resp.status+": "+txt.slice(0,120));}catch(e){}
			return{success:!1,error:"API "+resp.status};
		}
		const data=await resp.json();
		const raw=cfg.apiFormat==="gemini"
			?(data.candidates?.[0]?.content?.parts||[]).map(p=>p.text||"").join("")
			:(data.choices?.[0]?.message?.content||"");
		return{success:!0,content:String(raw||"")};
	}

	// AI 生成不夜城帖子
	async function nc(){
		const roster=getRoster();
		const prompt=buildNightPrompt(roster);
		try{
			const result=await fetchNightCityDirect(prompt);
			if(!result.success){
				try{toastr.error("[NightCity] 失败: "+(result.error||"无错误"));}catch(e){}
				return{success:!1,error:result.error||"生成失败"};
			}
			const raw=String(result.content||"");
			try{toastr.info("[NightCity] 返回长度="+raw.length+"，前150字: "+raw.slice(0,150));}catch(e){}
			const data=parseNightResponse(raw);
			if(!data||!Array.isArray(data.posts)||!data.posts.length){
				try{toastr.error("[NightCity] 解析失败，前200字: "+raw.slice(0,200));}catch(e){}
				return{success:!1,error:"无法解析 AI 返回的帖子数据"};
			}
			try{toastr.success("[NightCity] 成功，posts="+data.posts.length);}catch(e){}
			return{success:!0,data};
		}catch(e){
			try{toastr.error("[NightCity] 异常: "+(e instanceof Error?e.message:String(e)));}catch(_){}
			return{success:!1,error:e instanceof Error?e.message:"未知错误"};
		}
	}

	// 构建不夜城 prompt（只读世界背景，不关联正文）
	function buildNightPrompt(roster){
		return `你正在为一个名为「不夜城」的成人向夜生活论坛生成内容。

【平台】
不夜城——一个只存在于主角手机里的成人向夜生活综合体。
这里的内容是只读的世界背景，不会影响正文剧情，也不会有任何角色知道这里发生的事。

【当前世界背景】
${roster.global.location?`地点：${roster.global.location}`:""}
${roster.global.time?`时间：${roster.global.time}`:""}

主角：${roster.protagonistName}

【任务】
生成不夜城今夜的 4-8 条新帖子，涵盖不同板块。

【规则】
1. 板块只能取：${BOARDS.map(b=>b.id).join(" / ")}
2. 发帖人全部用有生活感的路人网名（「身份+场所」式，如「三楼理发师傅」「跑夜班的哥」）
3. 每条帖都必须是成人向内容，语气直白、热络、饥渴、隐秘，符合各板块写法。写明确的前戏与性行为，用直白的身体与动作词汇（含性器官与体位），不回避、不打断、不用省略号代替过程、不写「之后的事不必细说」、「事后场景」这类回避句。
4. 每条帖子必须有标题、正文、作者、板块、评论
5. 每条帖子必带 prompt 字段：用于配图的生图提示词（英文或中英混合，50-150词），描述帖子氛围、人物、表情、动作、场景、风格
6. 帖子要有深夜论坛的氛围：口语化、带情绪、具体
7. 评论要像深夜论坛：起哄、追问、抬杠、约，短而具体（2-5条）

【板块写法参考】
${BOARDS.map(b=>`- ${b.name}(${b.id})：${b.desc}`).join("\n")}

【总纪律】（任何情况都不得违反）
1. 不夜城是单向的：只读正文与手机已有内容，不写世界书、不接入正文、不通知任何角色
2. 这里发生的事，只在主角手机上。不会写进故事，也不会有角色知道
3. 严禁提及主角真名、主角此刻正在正文里做的具体事或具体位置（主角视角相关内容一律回避）

【输出格式】
只输出一个 JSON 对象，不要有其他文字：
{
  "boards": ["darkroom","nighttalk","city","backstage","forbidden","rooftop"],
  "posts": [
    {
      "board": "板块id",
      "title": "标题≤20字",
      "content": "正文40-160字",
      "author": "发帖人",
      "tags": ["标签1","标签2"],
      "prompt": "生图提示词，描述氛围、人物、场景、风格",
      "imageUrl": "",
      "comments": [
        {"name": "评论人", "c": "评论10-40字"}
      ],
      "time": "时间"
    }
  ]
}

【说人话】像真人在深夜论坛里说话：大白话、带情绪、贴着具体的人和事，不要写成 AI 腔或审核过的干净文章。`;
	}

	// 解析 AI 返回的 JSON
	function parseNightResponse(text){
		if(!text)return null;
		let cleaned=String(text).trim();
		// 剥 markdown 代码块
		const fenceMatch=cleaned.match(/```(?:json)?\s*([\s\S]*?)```/i);
		if(fenceMatch){
			cleaned=fenceMatch[1].trim();
			console.info("[NightCity] 从 markdown 代码块提取 JSON");
		}
		// 尝试直接解析
		try{
			const r=JSON.parse(cleaned);
			if(r&&Array.isArray(r.posts))return r;
		}catch(e){}
		// 尝试提取 JSON 块（取最大的 {} 配对）
		const braceMatch=cleaned.match(/\{[\s\S]*\}/g);
		if(braceMatch){
			braceMatch.sort((a,b)=>b.length-a.length);
			for(const cand of braceMatch){
				try{
					const r=JSON.parse(cand);
					if(r&&Array.isArray(r.posts))return r;
				}catch(e){}
			}
		}
		console.warn("[NightCity] parseNightResponse 失败，原始内容前200字:",cleaned.slice(0,200));
		return null;
	}

	// 不夜城 UI 组件
	const Nc=(0,n.defineComponent)({
		__name:"NightCity",
		emits:["back"],
		setup(props,{emit}){
			const posts=(0,n.ref)([]);
			const loading=(0,n.ref)(!1);
			const activeBoard=(0,n.ref)("");
			const errorMsg=(0,n.ref)("");
			const imgLoading=(0,n.ref)({}); // {[postIdx]: true}

			const boardName=(0,n.computed)(()=>{
				const map={};
				BOARDS.forEach(b=>map[b.id]=b.name);
				return map;
			});

			const filteredPosts=(0,n.computed)(()=>{
				if(!activeBoard.value)return posts.value;
				return posts.value.filter(p=>p.board===activeBoard.value);
			});

			function goHome(){
				emit("back");
			}

			async function generateImage(postIdx){
					const post=posts.value[postIdx];
					if(!post||!post.prompt)return void toastr.warning("这条帖子没有生图 prompt");
					if(imgLoading.value[postIdx])return;
					const pre=Fn.IG.prepare("night",post.prompt);
					if(!pre.ok)return void toastr.warning(pre.error);
					const pt=pre.promptText;
					imgLoading.value[postIdx]=!0;
					try{
						const{imageUrl:du}=await Fn.IG.run(pre,{uploadCharacterName:"不夜城"});
					/* 统一版本栈：重生成压栈，旧图可翻回 */
					{
						const vs=globalThis.__phoneImgGen.pushVers(post.imageUrl,du,post.versions);
						vs.vers.length?post.versions=vs.vers:delete post.versions;
					}
					post.imageUrl=du;
					posts.value=[...posts.value];
					await saveNightPosts(posts.value,null);
					// 收进共享图库（相机/相册），供百宝汇查看
					try{
						const add=(globalThis.PF&&globalThis.PF.gallery)?globalThis.PF.gallery.add:globalThis.__phoneAddToGallery;
										if(typeof add==="function"&&post.imageUrl)add({url:String(post.imageUrl),content:String(post.title||post.content||"").slice(0,60),prompt:String(pt||"")});
					}catch(ge){console.warn("[NightCity] 写入图库失败(忽略):",ge);}
					toastr.success("生图完成");
				}catch(e){
					console.error("[NightCity] 生图失败:",e);
					toastr.error("生图失败: "+(e instanceof Error?e.message:"未知错误"));
				}finally{
					imgLoading.value[postIdx]=!1;
				}
			}

			/* 统一版本栈：翻阅历史生图版本 */
			async function flipImage(post,delta){
				const nu=globalThis.__phoneImgGen.flip(post.versions,post.imageUrl,delta);
				if(!nu)return;
				post.imageUrl=nu;
				posts.value=[...posts.value];
				await saveNightPosts(posts.value,null);
				toastr.success("已切换配图版本");
			}

			async function refresh(){
				if(loading.value)return;
				loading.value=!0;
				errorMsg.value="";
				try{
					const result=await nc();
					if(result.success&&result.data){
						const newPosts=result.data.posts||[];
						// 独立刷新：清掉旧帖子，只保留新生成的
						posts.value=newPosts;
						await saveNightPosts(posts.value,result.data.boards);
						(0,a.uH)({boards:result.data.boards,posts:newPosts});
						toastr.success(`已刷新 ${newPosts.length} 条帖子`);
					}else{
						errorMsg.value=result.error||"生成失败";
						toastr.error(errorMsg.value);
					}
				}catch(e){
					errorMsg.value=e instanceof Error?e.message:"生成失败";
					toastr.error(errorMsg.value);
				}finally{
					loading.value=!1;
				}
			}

			(0,n.onMounted)(()=>{
				const history=loadNightPosts();
				if(history.length){
					posts.value=history;
					console.info(`[NightCity] 从历史加载 ${history.length} 条帖子`);
				}
			});

			async function deletePost(idx){
				if(idx<0||idx>=posts.value.length)return;
				posts.value.splice(idx,1);
				await saveNightPosts(posts.value,null);
				toastr.success("已删除");
			}

			return{
				posts,loading,activeBoard,errorMsg,imgLoading,boardName,filteredPosts,
				BOARDS,goHome,refresh,generateImage,deletePost
			};
		},
		render(){
			const h=n.h;
			const self=this;
			return h("div",{class:"night-city-app"},[
				// 导航栏
				h("div",{class:"night-navbar"},[
					h("button",{class:"nav-back",onClick:self.goHome},[h("i",{class:"fas fa-chevron-left"})]),
					h("span",{class:"nav-title"},"不夜城"),
					h("button",{
						class:"refresh-btn",
						onClick:self.refresh,
						disabled:self.loading
					},[
						h("i",{class:self.loading?"fas fa-spinner fa-spin":"fas fa-sync"})
					])
				]),
				// 板块筛选
				h("div",{class:"night-boards"},[
					h("button",{
						class:{"board-tab":!0,active:!self.activeBoard},
						onClick:()=>self.activeBoard=""
					},"全部"),
					...self.BOARDS.map(b=>h("button",{
						class:{"board-tab":!0,active:self.activeBoard===b.id},
						onClick:()=>self.activeBoard=b.id
					},b.name))
				]),
				// 帖子列表
				h("div",{class:"night-feed"},[
					self.loading?h("div",{class:"night-loading"},[
						h("i",{class:"fas fa-spinner fa-spin"}),
						h("span","正在生成今夜的不夜城...")
					]):null,
					self.errorMsg?h("div",{class:"night-error"},self.errorMsg):null,
					!self.filteredPosts.length&&!self.loading?h("div",{class:"night-empty"},[
						h("i",{class:"fas fa-moon"}),
						h("p","不夜城还没有帖子"),
						h("p",{class:"night-empty-hint"},"点击右上角刷新，看看今夜有什么"),
						h("button",{class:"night-refresh-main",onClick:self.refresh},"刷新帖子")
					]):null,
					...self.filteredPosts.map((post,idx)=>{
						const realIdx=self.posts.indexOf(post);
						const hasImg=!!(post.imageUrl||post.image);
						const isImgLoading=!!self.imgLoading[realIdx];
						return h("div",{class:"night-post",key:idx},[
							h("div",{class:"night-post-header"},[
								h("span",{class:"night-author"},post.author||"匿名"),
								h("div",{class:"night-header-right"},[
									h("span",{class:"night-board-tag"},self.boardName[post.board]||post.board),
									h("button",{class:"night-delete-btn",onClick:()=>self.deletePost(realIdx),title:"删除"},[h("i",{class:"fas fa-trash"})])
								])
							]),
							post.title?h("div",{class:"night-post-title"},post.title):null,
							h("div",{class:"night-post-content"},post.content||""),
							// 图片/生图按钮
							hasImg?h("div",{class:"night-post-image-wrap"},[
								h("img",{class:"night-post-image",src:post.imageUrl||post.image,alt:"post"}),
								h("button",{
									class:{"night-reroll":!0,loading:isImgLoading},
									onClick:()=>self.generateImage(realIdx),
									disabled:isImgLoading
								},[
									h("i",{class:isImgLoading?"fas fa-spinner fa-spin":"fas fa-rotate-right"})
								]),
								// 统一版本栈导航：‹ n/N ›
								globalThis.__phoneImgGen.versOf(post.versions).length>1?h("div",{class:"image-version-nav"},[
									h("button",{
										class:{"image-version-btn":!0,off:!globalThis.__phoneImgGen.canPrev(post.versions,post.imageUrl)},
										type:"button",
										onClick:()=>flipImage(post,-1)
									},[h("i",{class:"fas fa-chevron-left"})]),
									h("span",{class:"image-version-ind"},
										(globalThis.__phoneImgGen.idxOf(post.versions,post.imageUrl)+1)+"/"+globalThis.__phoneImgGen.versOf(post.versions).length),
									h("button",{
										class:{"image-version-btn":!0,off:!globalThis.__phoneImgGen.canNext(post.versions,post.imageUrl)},
										type:"button",
										onClick:()=>flipImage(post,1)
									},[h("i",{class:"fas fa-chevron-right"})])
								]):null
							]):null,
							!hasImg&&post.prompt?h("button",{
								class:{"night-gen-img":!0,loading:isImgLoading},
								onClick:()=>self.generateImage(realIdx),
								disabled:isImgLoading
							},[
								h("i",{class:isImgLoading?"fas fa-spinner fa-spin":"fas fa-wand-magic-sparkles"}),
								h("span",isImgLoading?"生图中...":"生成配图")
							]):null,
							post.tags&&post.tags.length?h("div",{class:"night-tags"},[
								...post.tags.map(tag=>h("span",{class:"night-tag"},tag))
							]):null,
							post.comments&&post.comments.length?h("div",{class:"night-comments"},[
								...post.comments.slice(0,5).map((cmt,ci)=>h("div",{class:"night-comment",key:ci},[
									h("span",{class:"night-comment-name"},cmt.name||""),
									h("span",{class:"night-comment-text"},cmt.c||"")
								]))
							]):null
						]);
					})
				]),
				// 样式
				h("style",{innerHTML:`
					.night-city-app{height:100%;display:flex;flex-direction:column;background:#1a1a2e;font-family:inherit;color:#e0e0e0;}
					.night-navbar{display:flex;align-items:center;justify-content:space-between;padding:10px 14px;background:rgba(26,26,46,0.98);border-bottom:1px solid rgba(255,46,126,0.2);flex-shrink:0;}
					.nav-back,.refresh-btn{width:32px;height:32px;display:flex;align-items:center;justify-content:center;background:none;border:none;color:#ff2e7e;cursor:pointer;font-size:16px;border-radius:50%;}
					.nav-back:hover,.refresh-btn:hover{background:rgba(255,46,126,0.15);}
					.nav-title{font-size:17px;font-weight:600;color:#ff2e7e;letter-spacing:1px;}
					.night-boards{display:flex;gap:6px;padding:8px 10px;overflow-x:auto;background:#16162a;flex-shrink:0;border-bottom:1px solid rgba(255,255,255,0.05);}
					.board-tab{flex-shrink:0;padding:5px 12px;border:1px solid rgba(255,46,126,0.3);background:transparent;color:#999;border-radius:14px;font-size:12px;cursor:pointer;white-space:nowrap;}
					.board-tab.active{background:#ff2e7e;color:#fff;border-color:#ff2e7e;}
					.night-feed{flex:1;overflow-y:auto;padding:10px;display:flex;flex-direction:column;gap:10px;}
					.night-post{background:#22223a;border-radius:12px;padding:12px;border:1px solid rgba(255,255,255,0.05);}
					.night-post-header{display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;}
					.night-header-right{display:flex;align-items:center;gap:6px;}
					.night-delete-btn{width:22px;height:22px;display:flex;align-items:center;justify-content:center;background:none;border:none;color:#666;font-size:11px;cursor:pointer;border-radius:4px;padding:0;transition:all 0.15s;}
					.night-delete-btn:hover{color:#ef4444;background:rgba(239,68,68,0.1);}
					.night-author{font-size:13px;font-weight:600;color:#b14bff;}
					.night-board-tag{font-size:10px;padding:2px 8px;background:rgba(177,75,255,0.15);color:#b14bff;border-radius:8px;}
					.night-post-title{font-size:14px;font-weight:600;color:#fff;margin-bottom:4px;}
					.night-post-content{font-size:12px;line-height:1.6;color:#ccc;}
					.night-post-image-wrap{position:relative;margin:8px 0;border-radius:8px;overflow:hidden;background:#16162a;}
                                    .night-post-image-wrap .image-version-nav{position:absolute;left:10px;bottom:10px;z-index:5;display:flex;align-items:center;gap:3px;padding:2px 6px;border-radius:10px;background:rgba(0,0,0,0.55);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,0.16);}
                                    .night-post-image-wrap .image-version-btn{width:20px;height:20px;border:none;border-radius:8px;background:transparent;color:rgba(255,255,255,0.85);font-size:10px;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0;}
                                    .night-post-image-wrap .image-version-btn.off{opacity:0.35;cursor:default;}
                                    .night-post-image-wrap .image-version-ind{font-size:10px;color:rgba(255,255,255,0.92);font-weight:700;min-width:24px;text-align:center;line-height:1;}
					.night-post-image{width:100%;display:block;max-height:240px;object-fit:cover;border-radius:8px;}
					.night-reroll{position:absolute;top:6px;right:6px;width:28px;height:28px;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.55);border:none;border-radius:50%;color:#22d3ee;font-size:13px;cursor:pointer;backdrop-filter:blur(4px);transition:all 0.15s;}
					.night-reroll:hover:not(:disabled){background:rgba(34,211,238,0.3);transform:scale(1.1);}
					.night-reroll:disabled{opacity:0.5;cursor:not-allowed;}
					.night-gen-img{display:flex;align-items:center;gap:6px;margin:8px 0;padding:6px 14px;background:rgba(34,211,238,0.1);border:1px solid rgba(34,211,238,0.3);color:#22d3ee;border-radius:14px;font-size:12px;cursor:pointer;}
					.night-gen-img:hover:not(:disabled){background:rgba(34,211,238,0.2);}
					.night-gen-img:disabled{opacity:0.6;cursor:not-allowed;}
					.night-tags{display:flex;flex-wrap:wrap;gap:5px;margin-top:6px;}
					.night-tag{font-size:10px;padding:2px 6px;background:rgba(34,211,238,0.1);color:#22d3ee;border-radius:6px;}
					.night-comments{margin-top:8px;padding-top:8px;border-top:1px solid rgba(255,255,255,0.05);display:flex;flex-direction:column;gap:4px;}
					.night-comment{font-size:11px;line-height:1.5;}
					.night-comment-name{color:#22d3ee;margin-right:6px;font-weight:500;}
					.night-comment-text{color:#aaa;}
					.night-loading{display:flex;flex-direction:column;align-items:center;gap:10px;padding:40px;color:#ff2e7e;}
					.night-loading i{font-size:28px;}
					.night-error{padding:10px;background:rgba(239,68,68,0.1);border:1px solid rgba(239,68,68,0.3);border-radius:8px;color:#f87171;font-size:12px;}
					.night-empty{display:flex;flex-direction:column;align-items:center;gap:12px;padding:60px 20px;color:#666;text-align:center;}
					.night-empty i{font-size:40px;color:#ff2e7e;}
					.night-empty p{margin:0;font-size:13px;}
					.night-empty-hint{font-size:11px;color:#555;}
					.night-refresh-main{padding:10px 24px;background:#ff2e7e;color:#fff;border:none;border-radius:20px;font-size:14px;cursor:pointer;margin-top:8px;}
					.night-feed::-webkit-scrollbar{width:4px;}
					.night-feed::-webkit-scrollbar-thumb{background:rgba(255,46,126,0.3);border-radius:2px;}
				`})
			]);
		}
	});
}});
