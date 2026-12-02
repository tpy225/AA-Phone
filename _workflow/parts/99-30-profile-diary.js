const jm=(0,Ye.A)(Tm,[["__scopeId","data-v-63adae68"]]),Ym={
	class:"profile-page" 
},Gm={
	key:0,class:"loading-overlay" 
},Um={
	class:"profile-card" 
},Wm={
	class:"avatar-container" 
},Pm=["src"],qm={
	class:"profile-info" 
},_m={
	class:"profile-name" 
},$m={
	class:"profile-username" 
},Lm={
	class:"profile-bio" 
},Rm={
	class:"profile-stats" 
},Om={
	class:"stat-value" 
},Xm={
	class:"stat-value" 
},Qm={
	class:"stat-value" 
},Zm={
	class:"tabs-container" 
},Hm=["onClick"],Jm={
	class:"timeline" 
},Km={
	class:"post-header" 
},eg={
	class:"post-avatar-wrapper" 
},ng=["src"],tg={
	class:"post-info" 
},ag={
	class:"post-name" 
},rg={
	class:"post-time" 
},og={
	class:"post-content" 
},ig=["onClick"],sg=["disabled","title","onClick"],lg={
	key:1,class:"fas fa-spinner fa-spin" 
},cg=["onClick"],Ag=["src","onLoad"],dg={
	key:3,class:"fas fa-image image-icon" 
},pg={
	class:"image-caption" 
},Cg={
	key:1,class:"post-generate-row" 
},mg=["disabled","onClick"],gg={
	key:0,class:"fas fa-magic" 
},ug={
	key:1,class:"fas fa-spinner fa-spin" 
},fg={
	class:"post-actions" 
},bg=["onClick"],vg={
	class:"action-count" 
},xg=["onClick"],hg={
	class:"action-count" 
},Bg={
	class:"action-count" 
},yg={
	key:2,class:"comments-section" 
},kg={
	class:"comments-header" 
},Eg={
	class:"comments-count" 
},wg={
	class:"comment-avatar-wrapper" 
},Fg=["src"],Ng={
	class:"comment-body" 
},Vg={
	class:"comment-header" 
},Dg=["onClick"],Sg={
	class:"comment-text" 
},zg={
	class:"comment-actions" 
},Mg={
	class:"bottom-nav" 
},Ig=["onClick"],Tg={
	class:"nav-icon" 
},jg={
	class:"nav-text" 
},Yg={
	key:0,class:"nav-badge" 
},Gg={
	key:0,class:"toast-container" 
},Ug={
	class:"toast-content" 
},Wg=(0,e.defineComponent)({
	__name:"Profile",props:{
		userName:{},avatarUrl:{} 
	},emits:["back"],setup(a,{
		emit:r 
	}){
		const t=a,n=r,o={
			signature:"",followers:0,following:0,likes:0,posts:[] 
		},s=(0,e.ref)(!1),i=(0,e.ref)(null),l=(0,e.ref)(o),c=(0,e.ref)(!1);async function A(){
			c.value=!0,l.value=o;try{
				const{
					fetchDynamicHomeDataFromAi:v 
				}=await Promise.resolve().then(Fe.bind(Fe,112)),x=await v(t.userName);x.success&&x.data?(l.value=x.data,__phoneCollectPostImages(x.data?.posts),(0,We.uH)(x.data),await Wn("dynamicHome",t.userName,x.data),P("\u5237\u65B0\u6210\u529F")):P(x.error||"\u5237\u65B0\u5931\u8D25") 
			}catch{
				P("\u5237\u65B0\u5931\u8D25") 
			}finally{
				c.value=!1 
			} 
		}
		const p=(0,e.ref)([]);function C(){
			const v=(function(f,D){
				const Y=[];try{
					const j=ne=>ne.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),g=At(D),F=getLastMessageId();if(F<0)return Y;const J=(0,Cn.Q)().historyReadCount,re=J===0?0:Math.max(0,F-J+1),Ce=getChatMessages(`${re}-${F}`);if(!Ce||Ce.length===0)return Y;const Ee=Array.from(new Set([...wt(D),g,D])).filter(Boolean).map(j).join("|"),fe=new RegExp(`<phone_module\\b[^>]*\\btype="${f}"[^>]*\\bcharacter="(?:${Ee})"[^>]*>([\\s\\S]*?)</phone_module>`,"g");for(let ne=Ce.length-1;ne>=0;ne--){
						const I=Ce[ne],Q=String(I?.message||""),be=Array.from(Q.matchAll(fe));if(!be.length)continue;const Se=f==="dynamicHome";for(let Be=be.length-1;Be>=0;Be--){
							const ge=be[Be];try{
								const ve=String(ge?.[1]||"").trim();if(!ve)continue;const Ve=Qe().parse(ve);if(Y.push({
									data:Ve,messageId:I.message_id 
								}),!Se)break 
							}catch(ve){
								console.warn(`[History] ${f}:${D} - \u89E3\u6790\u697C\u5C42 ${I.message_id} \u6570\u636E\u5931\u8D25:`,ve) 
							} 
						} 
					}
					return console.info(`[History] ${f}:${D} - \u4ECE\u5386\u53F2\u4E2D\u8BFB\u53D6\u5230 ${Y.length} \u6761\u6570\u636E`),Y 
				}catch(j){
					return console.error(`[History] ${f}:${D} - \u8BFB\u53D6\u6240\u6709\u5386\u53F2\u5931\u8D25:`,j),Y 
				} 
			})("dynamicHome",t.userName).slice(1),x=[];for(const{
				data:f 
			}of v){
				if(!f?.posts||!Array.isArray(f.posts))continue;const D=f.date||"";for(const Y of f.posts)x.push({
					...Y,time:D||Y.time||"\u5386\u53F2\u52A8\u6001",isHistory:!0 
				}) 
			}
			p.value=x,__phoneCollectPostImages(x),console.info("[Profile] \u52A0\u8F7D\u5386\u53F2\u52A8\u6001:",x.length,"\u6761") 
		}(0,e.onMounted)(()=>{
			(async function(){
				console.info("[Profile] \u5F00\u59CB\u52A0\u8F7D\u52A8\u6001\u4E3B\u9875\u6570\u636E\uFF0C\u4EBA\u7269:",t.userName);const v=t.userName,x=await ja("dynamicHome",v);if(x)return console.info("[Profile] \u4ECE\u697C\u5C42\u5386\u53F2\u52A0\u8F7D\u5230\u6570\u636E"),l.value=x,__phoneCollectPostImages(x?.posts),void(0,We.uH)(x);const f=(0,Ue.nC)(v),D=f?.name&&f.name!==v?f.name:f?.nickname&&f.nickname!==v?f.nickname:"";if(D){
					const Y=await ja("dynamicHome",D);if(Y)return console.info("[Profile] \u4ECE\u697C\u5C42\u5386\u53F2(\u517C\u5BB9key)\u52A0\u8F7D\u5230\u6570\u636E:",D),l.value=Y,__phoneCollectPostImages(Y?.posts),void(0,We.uH)(Y) 
				}
				console.info("[Profile] \u65E0\u5386\u53F2\u6570\u636E\uFF0C\u89E6\u53D1 AI \u751F\u6210"),s.value=!0,i.value=null;try{
					const{
						fetchDynamicHomeDataFromAi:Y,loadApiConfigForView:j 
					}=await Promise.resolve().then(Fe.bind(Fe,112)),g=j("dynamicHome");if(!g.url||!g.key||!g.model)return void(i.value="\u8BF7\u5148\u5728\u8BBE\u7F6E\u4E2D\u914D\u7F6E API");const F=await Y(t.userName);F.success&&F.data?(console.info("[Profile] AI \u751F\u6210\u6210\u529F:",F.data),l.value=F.data,__phoneCollectPostImages(F.data?.posts),(0,We.uH)(F.data),await Wn("dynamicHome",t.userName,F.data)):(i.value=F.error||"\u52A0\u8F7D\u5931\u8D25",console.error("[Profile] AI \u751F\u6210\u5931\u8D25:",F.error)) 
				}catch(Y){
					i.value=Y instanceof Error?Y.message:"\u52A0\u8F7D\u65F6\u53D1\u751F\u672A\u77E5\u9519\u8BEF",console.error("[Profile] \u52A0\u8F7D\u5F02\u5E38:",Y) 
				}finally{
					s.value=!1 
				} 
			})(),C() 
		});const E={
			characters:[] 
		},$=(0,e.computed)(()=>{
			const v=(D=>{
				try{
					const Y=getVariables({
						type:"character" 
					}),j=Te().get(Y,"phone_data");if(j&&Array.isArray(j.characters))return j.characters.find(g=>g.name===D||g.nickname===D) 
				}catch(Y){
					console.warn("\u65E0\u6CD5\u4ECE\u89D2\u8272\u53D8\u91CF\u52A0\u8F7D\u89D2\u8272\u6570\u636E:",Y) 
				}
				return null 
			})(t.userName),x=E.characters.find(D=>D.name===t.userName||D.nickname===t.userName),f=v||x||{};return{
				name:(0,Ue.FI)(t.userName||f.name||""),avatar:t.avatarUrl||f.avatar||"",dynamicBg:f.dynamicBg||"",email:f.email||"",bio:l.value.signature||f.bio||"",state:f.state 
			} 
		}),O=(0,e.computed)(()=>({
			following:Number(l.value.following)||0,followers:Number(l.value.followers)||0,likes:Number(l.value.likes)||0 
		})),w=v=>{
			const x=Number(v)||0;return x>=1e4?(x/1e4).toFixed(1)+"w":x>=1e3?(x/1e3).toFixed(1)+"k":x.toString() 
		},S=(0,e.ref)([{
			key:"posts",label:"\u52A8\u6001",icon:"fas fa-th-large" 
		},{
			key:"photos",label:"\u76F8\u518C",icon:"fas fa-images" 
		},{
			key:"likes",label:"\u559C\u6B22",icon:"fas fa-heart" 
		}]),Z=(0,e.ref)("posts"),te=(0,e.ref)([{
			key:"home",label:"\u9996\u9875",icon:"fas fa-home" 
		},{
			key:"discover",label:"\u53D1\u73B0",icon:"fas fa-compass" 
		},{
			key:"notification",label:"\u6D88\u606F",icon:"fas fa-bell" 
		},{
			key:"profile",label:"\u6211\u7684",icon:"fas fa-user" 
		}]),X=(0,e.ref)("profile"),K=(0,e.ref)(new Map),oe=["2\u5C0F\u65F6\u524D","5\u5C0F\u65F6\u524D","1\u5929\u524D","2\u5929\u524D","3\u5929\u524D"],le=(0,e.computed)(()=>{
			const v=(l.value.posts||[]).map((f,D)=>{
				const Y=K.value.get(D)||{
					liked:!1,retweeted:!1 
				};return{
					id:D+1,content:f.content||"",time:f.time||oe[D]||"\u6628\u5929",comments:Number(f.commentCount)||0,likes:(Number(f.likes)||0)+(Y.liked?1:0),shares:(Number(f.shares)||0)+(Y.retweeted?1:0),liked:Y.liked,retweeted:Y.retweeted,image:f.image||"",imageUrl:f.imageUrl||"",prompt:f.prompt??null,commentList:(f.comments||[]).map(j=>({
						author:(0,Ue.FI)(String(j.name??j.user??j.author??"")),time:String(j.time??j.t??j.date??""),content:String(j.c??j.content??j.text??"") 
					})),isHistory:!1 
				} 
			}),x=p.value.map((f,D)=>{
				const Y=v.length+D,j=K.value.get(Y)||{
					liked:!1,retweeted:!1 
				};return{
					id:Y+1,content:f.content||"",time:f.time||"\u5386\u53F2\u52A8\u6001",comments:Number(f.commentCount)||0,likes:(Number(f.likes)||0)+(j.liked?1:0),shares:(Number(f.shares)||0)+(j.retweeted?1:0),liked:j.liked,retweeted:j.retweeted,image:f.image||"",imageUrl:f.imageUrl||"",prompt:f.prompt??null,commentList:(f.comments||[]).map(g=>({
						author:(0,Ue.FI)(String(g?.name??g?.user??g?.author??"")),time:String(g?.time??g?.t??g?.date??""),content:String(g?.c??g?.content??g?.text??"") 
					})),isHistory:!0 
				} 
			});return[...v,...x] 
		}),ce=(0,e.ref)({}),H=v=>!!ce.value[v],se=(0,e.ref)({}),R=v=>{
			const x=se.value[v];return x?{
				"--post-image-aspect":x 
			}:{} 
		},y=v=>{
			const __u=String(v?.imageUrl||"").trim();let x=__u; if(!x){
				const __t=String(v?.image||"").trim();if(/^(https?:|data:|blob:|tauri:|\/|\.\/)/i.test(__t)||/\.(png|jpe?g|gif|webp|avif|bmp|svg)(\?|#|$)/i.test(__t))x=__t 
			}
			if(!x)return""; if(/^(https?:|data:|blob:)/i.test(x))return x; if(/^(tauri|asset|file):/i.test(x)||x[0]==="/"||x.slice(0,2)==="./")return(globalThis.__phoneAbsUrl||(z=>z))(x); return"" 
		},M=async v=>{
			if(H(v))return;const x=l.value.posts?.[v];if(!x)return;if(!x.prompt)return void toastr.warning("\u8BE5\u52A8\u6001\u6CA1\u6709 prompt\uFF0C\u65E0\u6CD5\u751F\u56FE");const pre=(0,Fn.IG.prepare)("dynamic-home",x.prompt);if(!pre.ok)return void toastr.warning(pre.error);const j=pre.promptText;{
				ce.value[v]=!0;try{
					const{
						imageUrl:J 
					}=await(0,Fn.IG.run)(pre,{
						uploadCharacterName:t.userName 
					});{
						/* 统一版本栈：重生成压栈，旧配图可翻回 */
						const vs=globalThis.__phoneImgGen.pushVers(x.imageUrl,J,x.versions);vs.vers.length?x.versions=vs.vers:delete x.versions 
					}
					x.imageUrl=J,l.value.posts=[...l.value.posts],globalThis.PF.gallery.add({
					url:J,content:String(x.content||"").slice(0,60),prompt:String(j||"") 
				}),await Ta("dynamicHome",t.userName,l.value)||console.warn("[Profile] \u672A\u627E\u5230 dynamicHome \u539F\u697C\u5C42\uFF0C\u751F\u56FE\u7ED3\u679C\u4E0D\u4F1A\u6301\u4E45\u5316"),toastr.success("\u751F\u56FE\u5B8C\u6210") 
				}catch(F){
					console.error("[Profile] \u751F\u56FE\u5931\u8D25:",F),toastr.error("\u751F\u56FE\u5931\u8D25: "+(F instanceof Error?F.message:"\u672A\u77E5\u9519\u8BEF")) 
				}finally{
					ce.value[v]=!1 
				} 
			}
		},__pfFlip=async(v,g)=>{
			const x=l.value.posts?.[v];if(!x)return;const J=globalThis.__phoneImgGen.flip(x.versions,x.imageUrl,g);if(!J)return;x.imageUrl=J,l.value.posts=[...l.value.posts],await Ta("dynamicHome",t.userName,l.value)||console.warn("[Profile] \u7248\u672C\u5207\u6362\u672A\u6301\u4E45\u5316"),toastr.success("\u5DF2\u5207\u6362\u914D\u56FE\u7248\u672C") 
		},B=(0,e.ref)(null),T=(0,e.ref)("");let N=null;const P=v=>{
			N&&clearTimeout(N),T.value=v,N=setTimeout(()=>{
				T.value="" 
			},2e3) 
		},U=()=>{
			pe.chat.showProfile=!1,n("back") 
		},h=()=>{
			(0,kn.lP)(),s.value=!1,n("back") 
		},d=()=>{
			P("\u67E5\u770B\u5934\u50CF\u5927\u56FE") 
		},b=()=>{
			P(`\u4E0E${$.value.name}\u5F00\u59CB\u79C1\u804A`) 
		},m=()=>{
			P("\u5DF2\u5173\u6CE8") 
		},u=()=>{
			P("\u5206\u4EAB\u4E2A\u4EBA\u4E3B\u9875") 
		},G=v=>{
			const x=y(v);var f;x?q(x):(f=v.id,B.value===f?B.value=null:B.value=f) 
		},q=v=>{
			Ft(v) 
		};return(v,x)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",Ym,[(0,e.createCommentVNode)(" \u52A0\u8F7D\u72B6\u6001\u906E\u7F69 "),(0,e.createVNode)(e.Transition,{
			name:"fade" 
		},{
			default:(0,e.withCtx)(()=>[s.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",Gm,[(0,e.createElementVNode)("div",{
				class:"loading-spinner" 
			},[x[11]||(x[11]=(0,e.createElementVNode)("i",{
				class:"fas fa-spinner fa-spin" 
			},null,-1)),x[12]||(x[12]=(0,e.createElementVNode)("span",null,"\u6B63\u5728\u83B7\u53D6\u52A8\u6001\u4E3B\u9875\u6570\u636E...",-1)),(0,e.createElementVNode)("button",{
				class:"abort-btn",onClick:h 
			},[...x[10]||(x[10]=[(0,e.createElementVNode)("i",{
				class:"fas fa-stop" 
			},null,-1),(0,e.createElementVNode)("span",null,"\u7EC8\u6B62\u751F\u6210",-1)])])])])):(0,e.createCommentVNode)("v-if",!0)]),_:1 
		}),(0,e.createCommentVNode)(" \u9519\u8BEF\u63D0\u793A "),(0,e.createVNode)(e.Transition,{
			name:"slide-down" 
		},{
			default:(0,e.withCtx)(()=>[i.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",{
				key:0,class:"error-toast",onClick:x[0]||(x[0]=f=>i.value=null) 
			},[x[13]||(x[13]=(0,e.createElementVNode)("i",{
				class:"fas fa-exclamation-triangle" 
			},null,-1)),(0,e.createElementVNode)("span",null,(0,e.toDisplayString)(i.value),1)])):(0,e.createCommentVNode)("v-if",!0)]),_:1 
		}),(0,e.createCommentVNode)(" \u9876\u90E8\u80CC\u666F\u533A\u57DF "),(0,e.createElementVNode)("div",{
			class:"profile-section",style:(0,e.normalizeStyle)({
				backgroundImage:`url(${$.value.dynamicBg})` 
			}) 
		},[(0,e.createCommentVNode)(" \u8FD4\u56DE\u6309\u94AE "),(0,e.createElementVNode)("div",{
			class:"back-button",onClick:U 
		},[...x[14]||(x[14]=[(0,e.createElementVNode)("i",{
			class:"fas fa-arrow-left" 
		},null,-1)])]),(0,e.createCommentVNode)(" \u5237\u65B0\u6309\u94AE "),(0,e.createElementVNode)("div",{
			class:"refresh-button",onClick:A 
		},[(0,e.createElementVNode)("i",{
			class:(0,e.normalizeClass)(["fas fa-sync-alt",{
				"fa-spin":c.value 
			}]) 
		},null,2)]),(0,e.createCommentVNode)(" \u66F4\u591A\u6309\u94AE "),(0,e.createElementVNode)("div",{
			class:"more-button",onClick:x[1]||(x[1]=f=>P("\u66F4\u591A\u9009\u9879")) 
		},[...x[15]||(x[15]=[(0,e.createElementVNode)("i",{
			class:"fas fa-ellipsis-h" 
		},null,-1)])]),(0,e.createCommentVNode)(" \u6E10\u53D8\u906E\u7F69 "),x[16]||(x[16]=(0,e.createElementVNode)("div",{
			class:"profile-header-overlay" 
		},null,-1))],4),(0,e.createCommentVNode)(" \u4E2A\u4EBA\u4FE1\u606F\u5361\u7247 "),(0,e.createElementVNode)("div",Um,[(0,e.createCommentVNode)(" \u5934\u50CF\u5BB9\u5668 "),(0,e.createElementVNode)("div",Wm,[(0,e.createElementVNode)("div",{
			class:"profile-avatar-wrapper",onClick:d 
		},[(0,e.createElementVNode)("img",{
			src:$.value.avatar,class:"profile-avatar",alt:"Avatar" 
		},null,8,Pm),x[17]||(x[17]=(0,e.createElementVNode)("div",{
			class:"online-badge" 
		},null,-1))])]),(0,e.createCommentVNode)(" \u4E2A\u4EBA\u4FE1\u606F "),(0,e.createElementVNode)("div",qm,[(0,e.createElementVNode)("div",_m,[(0,e.createTextVNode)((0,e.toDisplayString)($.value.name)+" ",1),x[18]||(x[18]=(0,e.createElementVNode)("i",{
			class:"fas fa-check-circle verified-badge" 
		},null,-1))]),(0,e.createElementVNode)("div",$m,(0,e.toDisplayString)($.value.email||"@"+$.value.name),1),(0,e.createElementVNode)("div",Lm,(0,e.toDisplayString)($.value.bio||$.value.state||"\u8FD9\u4E2A\u4EBA\u5F88\u61D2\uFF0C\u4EC0\u4E48\u90FD\u6CA1\u5199~"),1),(0,e.createCommentVNode)(" \u64CD\u4F5C\u6309\u94AE "),(0,e.createElementVNode)("div",{
			class:"profile-actions" 
		},[(0,e.createElementVNode)("button",{
			class:"action-btn primary",onClick:b 
		},[...x[19]||(x[19]=[(0,e.createElementVNode)("i",{
			class:"fas fa-comment-dots" 
		},null,-1),(0,e.createElementVNode)("span",null,"\u79C1\u4FE1",-1)])]),(0,e.createElementVNode)("button",{
			class:"action-btn secondary",onClick:m 
		},[...x[20]||(x[20]=[(0,e.createElementVNode)("i",{
			class:"fas fa-user-plus" 
		},null,-1),(0,e.createElementVNode)("span",null,"\u5173\u6CE8",-1)])]),(0,e.createElementVNode)("button",{
			class:"action-btn icon-only",onClick:u 
		},[...x[21]||(x[21]=[(0,e.createElementVNode)("i",{
			class:"fas fa-share-alt" 
		},null,-1)])])]),(0,e.createCommentVNode)(" \u7EDF\u8BA1\u6570\u636E "),(0,e.createElementVNode)("div",Rm,[(0,e.createElementVNode)("div",{
			class:"stat-item",onClick:x[2]||(x[2]=f=>P("\u67E5\u770B\u5173\u6CE8\u4E2D")) 
		},[(0,e.createElementVNode)("span",Om,(0,e.toDisplayString)(w(O.value.following)),1),x[22]||(x[22]=(0,e.createElementVNode)("span",{
			class:"stat-label" 
		},"\u5173\u6CE8",-1))]),x[25]||(x[25]=(0,e.createElementVNode)("div",{
			class:"stat-divider" 
		},null,-1)),(0,e.createElementVNode)("div",{
			class:"stat-item",onClick:x[3]||(x[3]=f=>P("\u67E5\u770B\u7C89\u4E1D")) 
		},[(0,e.createElementVNode)("span",Xm,(0,e.toDisplayString)(w(O.value.followers)),1),x[23]||(x[23]=(0,e.createElementVNode)("span",{
			class:"stat-label" 
		},"\u7C89\u4E1D",-1))]),x[26]||(x[26]=(0,e.createElementVNode)("div",{
			class:"stat-divider" 
		},null,-1)),(0,e.createElementVNode)("div",{
			class:"stat-item",onClick:x[4]||(x[4]=f=>P("\u67E5\u770B\u83B7\u8D5E")) 
		},[(0,e.createElementVNode)("span",Qm,(0,e.toDisplayString)(w(O.value.likes)),1),x[24]||(x[24]=(0,e.createElementVNode)("span",{
			class:"stat-label" 
		},"\u83B7\u8D5E",-1))])])])]),(0,e.createCommentVNode)(" \u6807\u7B7E\u5207\u6362 "),(0,e.createElementVNode)("div",Zm,[((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(S.value,f=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:f.key,class:(0,e.normalizeClass)(["tab-item",{
				active:Z.value===f.key 
			}]),onClick:D=>Z.value=f.key 
		},[(0,e.createElementVNode)("i",{
			class:(0,e.normalizeClass)(f.icon) 
		},null,2),(0,e.createElementVNode)("span",null,(0,e.toDisplayString)(f.label),1)],10,Hm))),128))]),(0,e.createCommentVNode)(" \u52A8\u6001\u65F6\u95F4\u7EBF "),(0,e.createElementVNode)("div",Jm,[((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(le.value,(f,D)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:f.id,class:"post-card",style:(0,e.normalizeStyle)({
				animationDelay:.08*D+"s" 
			}) 
		},[(0,e.createCommentVNode)(" \u52A8\u6001\u5934\u90E8 "),(0,e.createElementVNode)("div",Km,[(0,e.createElementVNode)("div",eg,[(0,e.createElementVNode)("img",{
			src:$.value.avatar,class:"post-avatar",alt:"Avatar" 
		},null,8,ng)]),(0,e.createElementVNode)("div",tg,[(0,e.createElementVNode)("div",ag,[(0,e.createTextVNode)((0,e.toDisplayString)($.value.name)+" ",1),x[27]||(x[27]=(0,e.createElementVNode)("i",{
			class:"fas fa-check-circle verified-small" 
		},null,-1))]),(0,e.createElementVNode)("div",rg,(0,e.toDisplayString)(f.time),1)]),(0,e.createElementVNode)("div",{
			class:"post-more",onClick:x[5]||(x[5]=Y=>P("\u66F4\u591A\u64CD\u4F5C")) 
		},[...x[28]||(x[28]=[(0,e.createElementVNode)("i",{
			class:"fas fa-ellipsis-h" 
		},null,-1)])])]),(0,e.createCommentVNode)(" \u52A8\u6001\u5185\u5BB9 "),(0,e.createElementVNode)("div",og,(0,e.toDisplayString)(f.content),1),(0,e.createCommentVNode)(" \u52A8\u6001\u914D\u56FE - \u906E\u7F69\u6A21\u5F0F\uFF08\u4E0E\u52A8\u6001\u5217\u8868\u4E00\u81F4\uFF09 "),f.image||f.imageUrl?((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:0,class:(0,e.normalizeClass)(["post-image",{
				"show-caption":B.value===f.id,"has-real-image":!!y(f) 
			}]),style:(0,e.normalizeStyle)(R(D)),onClick:Y=>G(f) 
		},[f.prompt?((0,e.openBlock)(),(0,e.createElementBlock)("button",{
			key:0,class:"post-image-generate-btn",disabled:H(D),title:y(f)?"\u91CD\u65B0\u751F\u6210\u914D\u56FE":"\u751F\u6210\u914D\u56FE",onClick:(0,e.withModifiers)(Y=>M(D),["stop"]) 
		},[H(D)?((0,e.openBlock)(),(0,e.createElementBlock)("i",lg)):((0,e.openBlock)(),(0,e.createElementBlock)("i",{
			key:0,class:(0,e.normalizeClass)(y(f)?"fas fa-redo":"fas fa-magic") 
		},null,2))],8,sg)):(0,e.createCommentVNode)("v-if",!0),y(f)?((0,e.openBlock)(),(0,e.createElementBlock)("button",{
			key:1,class:"post-image-save-btn",title:"\u4FDD\u5B58\u5230\u56FE\u5E93",onClick:(0,e.withModifiers)(Y=>(j=>{
				const g=y(j);if(!g)return void toastr.warning("\u6CA1\u6709\u53EF\u4FDD\u5B58\u7684\u56FE\u7247");const F=globalThis.PF.gallery.add({
					url:g,content:String(j?.image??"").trim() 
				});F.status==="added"?toastr.success("\u5DF2\u4FDD\u5B58\u5230\u56FE\u5E93"):F.status==="exists"?toastr.info("\u8BE5\u56FE\u7247\u5DF2\u5728\u56FE\u5E93\u4E2D"):toastr.error("\u4FDD\u5B58\u5931\u8D25\uFF1A\u56FE\u7247\u4FE1\u606F\u65E0\u6548") 
			})(f),["stop"]) 
		},[...x[29]||(x[29]=[(0,e.createElementVNode)("i",{
			class:"fas fa-bookmark" 
		},null,-1)])],8,cg)):(0,e.createCommentVNode)("v-if",!0),y(f)?((0,e.openBlock)(),(0,e.createElementBlock)("img",{
			key:2,src:y(f),class:"post-image-real",alt:"post image",onLoad:Y=>((j,g)=>{
				const F=g.target;F&&F.naturalWidth&&F.naturalHeight&&(se.value[j]=`${F.naturalWidth} / ${F.naturalHeight}`) 
			})(D,Y) 
		},null,40,Ag)):((0,e.openBlock)(),(0,e.createElementBlock)("i",dg)),(0,e.createElementVNode)("div",pg,(0,e.toDisplayString)(f.image),1),Array.isArray(f.versions)&&f.versions.length>1?((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:3,class:"image-version-nav",onClick:x[40]||(x[40]=(0,e.withModifiers)(()=>{},["stop"])) 
		},[(0,e.createElementVNode)("button",{
			class:"image-version-btn",type:"button",onClick:(0,e.withModifiers)(Y=>__pfFlip(D,-1),["stop"]) 
		},[...x[41]||(x[41]=[(0,e.createElementVNode)("i",{
			class:"fas fa-chevron-left" 
		},null,-1)])]),(0,e.createElementVNode)("span",{
			class:"image-version-ind" 
		},(0,e.toDisplayString)(globalThis.__phoneImgGen.idxOf(f.versions,y(f))+1)+"/"+(0,e.toDisplayString)(f.versions.length),1),(0,e.createElementVNode)("button",{
			class:"image-version-btn",type:"button",onClick:(0,e.withModifiers)(Y=>__pfFlip(D,1),["stop"]) 
		},[...x[42]||(x[42]=[(0,e.createElementVNode)("i",{
			class:"fas fa-chevron-right" 
		},null,-1)])])],2)):(0,e.createCommentVNode)("v-if",!0)],14,ig)):f.prompt?((0,e.openBlock)(),(0,e.createElementBlock)("div",Cg,[(0,e.createElementVNode)("button",{
			class:"post-generate-btn",disabled:H(D),onClick:(0,e.withModifiers)(Y=>M(D),["stop"]) 
		},[H(D)?((0,e.openBlock)(),(0,e.createElementBlock)("i",ug)):((0,e.openBlock)(),(0,e.createElementBlock)("i",gg)),(0,e.createElementVNode)("span",null,(0,e.toDisplayString)(H(D)?"\u751F\u6210\u4E2D...":"\u751F\u6210\u914D\u56FE"),1)],8,mg)])):(0,e.createCommentVNode)("v-if",!0),(0,e.createCommentVNode)(" \u52A8\u6001\u64CD\u4F5C "),(0,e.createElementVNode)("div",fg,[(0,e.createElementVNode)("div",{
			class:(0,e.normalizeClass)(["action-item",{
				active:f.liked 
			}]),onClick:Y=>(j=>{
				const g=j.id-1,F=K.value.get(g)||{
					liked:!1,retweeted:!1 
				},J={
					...F,liked:!F.liked 
				};K.value.set(g,J),K.value=new Map(K.value),P(J.liked?"\u5DF2\u70B9\u8D5E":"\u53D6\u6D88\u70B9\u8D5E") 
			})(f) 
		},[x[30]||(x[30]=(0,e.createElementVNode)("i",{
			class:"fas fa-heart" 
		},null,-1)),(0,e.createElementVNode)("span",vg,(0,e.toDisplayString)(f.likes),1)],10,bg),(0,e.createElementVNode)("div",{
			class:(0,e.normalizeClass)(["action-item",{
				active:f.retweeted 
			}]),onClick:Y=>(j=>{
				const g=j.id-1,F=K.value.get(g)||{
					liked:!1,retweeted:!1 
				},J={
					...F,retweeted:!F.retweeted 
				};K.value.set(g,J),K.value=new Map(K.value),P(J.retweeted?"\u5DF2\u8F6C\u53D1":"\u53D6\u6D88\u8F6C\u53D1") 
			})(f) 
		},[x[31]||(x[31]=(0,e.createElementVNode)("i",{
			class:"fas fa-share" 
		},null,-1)),(0,e.createElementVNode)("span",hg,(0,e.toDisplayString)(f.shares),1)],10,xg),(0,e.createElementVNode)("div",{
			class:"action-item",onClick:x[6]||(x[6]=Y=>P("\u8BC4\u8BBA\u529F\u80FD\u5F00\u53D1\u4E2D")) 
		},[x[32]||(x[32]=(0,e.createElementVNode)("i",{
			class:"fas fa-comment" 
		},null,-1)),(0,e.createElementVNode)("span",Bg,(0,e.toDisplayString)(f.comments),1)]),(0,e.createElementVNode)("div",{
			class:"action-item",onClick:x[7]||(x[7]=Y=>P("\u5DF2\u6536\u85CF")) 
		},[...x[33]||(x[33]=[(0,e.createElementVNode)("i",{
			class:"fas fa-bookmark" 
		},null,-1)])])]),(0,e.createCommentVNode)(" \u8BC4\u8BBA\u533A "),f.commentList&&f.commentList.length>0?((0,e.openBlock)(),(0,e.createElementBlock)("div",yg,[(0,e.createElementVNode)("div",kg,[x[34]||(x[34]=(0,e.createElementVNode)("span",null,"\u70ED\u95E8\u8BC4\u8BBA",-1)),(0,e.createElementVNode)("span",Eg,"\u5171 "+(0,e.toDisplayString)(f.comments)+" \u6761",1)]),((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(f.commentList,(Y,j)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:`${Y?.author||""}_${j}`,class:"comment-item" 
		},[(0,e.createElementVNode)("div",wg,[(0,e.createElementVNode)("img",{
			src:(0,e.unref)(Ue.wH)(Y.author),class:"comment-avatar",alt:"Commenter" 
		},null,8,Fg)]),(0,e.createElementVNode)("div",Ng,[(0,e.createElementVNode)("div",Vg,[(0,e.createElementVNode)("span",{
			class:"comment-author",onClick:(0,e.withModifiers)(g=>P(`\u67E5\u770B${Y.author}\u7684\u4E3B\u9875`),["stop"]) 
		},(0,e.toDisplayString)(Y.author),9,Dg)]),(0,e.createElementVNode)("div",Sg,(0,e.toDisplayString)(Y.content),1),(0,e.createElementVNode)("div",zg,[(0,e.createElementVNode)("span",{
			class:"comment-action comment-reply-action",onClick:x[8]||(x[8]=(0,e.withModifiers)(g=>P("\u56DE\u590D\u8BC4\u8BBA"),["stop"])) 
		},[...x[35]||(x[35]=[(0,e.createElementVNode)("i",{
			class:"fas fa-reply" 
		},null,-1),(0,e.createTextVNode)(" \u56DE\u590D ",-1)])]),(0,e.createElementVNode)("span",{
			class:"comment-action",onClick:x[9]||(x[9]=(0,e.withModifiers)(g=>P("\u70B9\u8D5E\u8BC4\u8BBA"),["stop"])) 
		},[...x[36]||(x[36]=[(0,e.createElementVNode)("i",{
			class:"fas fa-heart" 
		},null,-1),(0,e.createTextVNode)(" \u8D5E ",-1)])])])])]))),128))])):(0,e.createCommentVNode)("v-if",!0)],4))),128))]),(0,e.createCommentVNode)(" \u5E95\u90E8\u5BFC\u822A "),(0,e.createElementVNode)("div",Mg,[((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(te.value,f=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:f.key,class:(0,e.normalizeClass)(["nav-item",{
				active:X.value===f.key 
			}]),onClick:D=>(Y=>{
				Y==="home"?U():(X.value=Y,P(`${te.value.find(j=>j.key===Y)?.label}\u529F\u80FD\u5F00\u53D1\u4E2D`)) 
			})(f.key) 
		},[(0,e.createElementVNode)("div",Tg,[(0,e.createElementVNode)("i",{
			class:(0,e.normalizeClass)(f.icon) 
		},null,2)]),(0,e.createElementVNode)("span",jg,(0,e.toDisplayString)(f.label),1),f.key==="notification"?((0,e.openBlock)(),(0,e.createElementBlock)("div",Yg,"3")):(0,e.createCommentVNode)("v-if",!0)],10,Ig))),128))]),(0,e.createCommentVNode)(" Toast \u63D0\u793A "),(0,e.createVNode)(e.Transition,{
			name:"toast" 
		},{
			default:(0,e.withCtx)(()=>[T.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",Gg,[(0,e.createElementVNode)("div",Ug,[x[37]||(x[37]=(0,e.createElementVNode)("i",{
				class:"fas fa-check-circle toast-icon" 
			},null,-1)),(0,e.createElementVNode)("span",null,(0,e.toDisplayString)(T.value),1)])])):(0,e.createCommentVNode)("v-if",!0)]),_:1 
		})])) 
	} 
});
Fe(6748);
const sr=(0,Ye.A)(Wg,[["__scopeId","data-v-601069f2"]]),Pg={
	class:"nf-modal",role:"dialog","aria-modal":"true","aria-label":"\u6DFB\u52A0\u597D\u53CB" 
},qg={
	class:"nf-body" 
},_g={
	class:"nf-row" 
},$g=["src"],Lg={
	class:"nf-field" 
},Rg={
	class:"nf-input-row" 
},Og=["onKeydown"],Xg={
	class:"nf-avatars" 
},Qg={
	key:0,class:"nf-avatars-empty" 
},Zg={
	key:1,class:"nf-avatars-grid" 
},Hg=["title","onClick"],Jg=["src"],Kg={
	class:"nf-field" 
},eu={
	class:"nf-field" 
},nu={
	class:"nf-field" 
},tu={
	class:"nf-footer" 
},au=["disabled"],ru=(0,e.defineComponent)({
	__name:"AddNewFriendModal",props:{
		visible:{
			type:Boolean 
		},defaultName:{},fallbackAvatar:{},avatarPool:{} 
	},emits:["update:visible","confirm"],setup(a,{
		emit:r 
	}){
		const t=a,n=r,o=(0,e.ref)(""),s=(0,e.ref)(""),i=(0,e.ref)(""),l=(0,e.ref)(""),c=(0,e.ref)(""),E1=(0,e.ref)(""),B1=(0,e.ref)(""),X1=(0,e.ref)(""),D1=(0,e.ref)(""),V1=(0,e.ref)("");(0,e.watch)(()=>t.visible,O=>{
			O&&(o.value=String(t.defaultName||"").trim(),s.value="",i.value="",l.value="",c.value="",E1.value="",B1.value="",X1.value="",D1.value="",V1.value="") 
		},{
			immediate:!0 
		});const A=(0,e.computed)(()=>String(o.value||"").trim()&&String(s.value||"").trim()),p=()=>n("update:visible",!1),C=O=>{
			l.value=String(O||"").trim() 
		},E=()=>{
			const O=String(c.value||"").trim();O&&C(O) 
		},$=()=>{
			A.value&&n("confirm",{
				name:String(o.value||"").trim(),nickname:String(s.value||"").trim(),onlineStyle:String(i.value||"").trim(),avatarUrl:String(l.value||"").trim(),email:String(E1.value||"").trim(),bio:String(B1.value||"").trim(),state:String(X1.value||"").trim(),chatBg:String(D1.value||"").trim(),dynamicBg:String(V1.value||"").trim() 
			}) 
		};return(O,w)=>a.visible?((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:0,class:"nf-overlay",onClick:(0,e.withModifiers)(p,["self"]) 
		},[(0,e.createElementVNode)("div",Pg,[(0,e.createElementVNode)("div",{
			class:"nf-header" 
		},[w[5]||(w[5]=(0,e.createElementVNode)("div",{
			class:"nf-title" 
		},"\u6DFB\u52A0\u89D2\u8272",-1)),(0,e.createElementVNode)("button",{
			class:"nf-close",type:"button",onClick:p,"aria-label":"\u5173\u95ED" 
		},[...w[4]||(w[4]=[(0,e.createElementVNode)("i",{
			class:"fas fa-times" 
		},null,-1)])])]),(0,e.createElementVNode)("div",qg,[(0,e.createElementVNode)("div",_g,[(0,e.createElementVNode)("img",{
			class:"nf-avatar",src:l.value||a.fallbackAvatar,alt:"avatar" 
		},null,8,$g),w[6]||(w[6]=(0,e.createElementVNode)("div",{
			class:"nf-avatar-actions" 
		},[(0,e.createElementVNode)("div",{
			class:"nf-avatar-label" 
		},"\u5934\u50CF"),(0,e.createElementVNode)("div",{
			class:"nf-avatar-hint" 
		},"\u53EF\u70B9\u9009\u5934\u50CF\u5E93\u6216\u586B\u5199\u94FE\u63A5")],-1))]),(0,e.createElementVNode)("div",Lg,[w[7]||(w[7]=(0,e.createElementVNode)("label",{
			class:"nf-label" 
		},"\u5934\u50CF\u94FE\u63A5\uFF08\u53EF\u9009\uFF09",-1)),(0,e.createElementVNode)("div",Rg,[(0,e.withDirectives)((0,e.createElementVNode)("input",{
			"onUpdate:modelValue":w[0]||(w[0]=S=>c.value=S),class:"nf-input",type:"text",placeholder:"https://...",autocomplete:"off",onKeydown:(0,e.withKeys)((0,e.withModifiers)(E,["prevent"]),["enter"]) 
		},null,40,Og),[[e.vModelText,c.value]]),(0,e.createElementVNode)("button",{
			class:"nf-btn",type:"button",onClick:E 
		},"\u4F7F\u7528")])]),(0,e.createElementVNode)("div",Xg,[w[8]||(w[8]=(0,e.createElementVNode)("div",{
			class:"nf-avatars-title" 
		},"\u5934\u50CF\u5E93",-1)),a.avatarPool.length?((0,e.openBlock)(),(0,e.createElementBlock)("div",Zg,[((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(a.avatarPool,(S,Z)=>((0,e.openBlock)(),(0,e.createElementBlock)("button",{
			key:Z,class:"nf-avatars-item",type:"button",title:S,onClick:te=>C(S) 
		},[(0,e.createElementVNode)("img",{
			src:S,alt:"avatar",loading:"lazy",decoding:"async" 
		},null,8,Jg)],8,Hg))),128))])):((0,e.openBlock)(),(0,e.createElementBlock)("div",Qg,"\u5934\u50CF\u5E93\u4E3A\u7A7A"))]),(0,e.createElementVNode)("div",Kg,[w[9]||(w[9]=(0,e.createElementVNode)("label",{
			class:"nf-label" 
		},"\u59D3\u540D",-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{
			"onUpdate:modelValue":w[1]||(w[1]=S=>o.value=S),class:"nf-input",type:"text",placeholder:"\u81EA\u52A8\u586B\u5145",autocomplete:"off" 
		},null,512),[[e.vModelText,o.value]])]),(0,e.createElementVNode)("div",eu,[w[10]||(w[10]=(0,e.createElementVNode)("label",{
			class:"nf-label" 
		},"\u7F51\u540D\uFF08\u5FC5\u586B\uFF09",-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{
			"onUpdate:modelValue":w[2]||(w[2]=S=>s.value=S),class:"nf-input",type:"text",placeholder:"\u8BF7\u8F93\u5165\u7F51\u540D",autocomplete:"off" 
		},null,512),[[e.vModelText,s.value]])]),(0,e.createElementVNode)("div",nu,[w[11]||(w[11]=(0,e.createElementVNode)("label",{
			class:"nf-label" 
		},"\u7EBF\u4E0A\u98CE\u683C\uFF08\u9009\u586B\uFF09",-1)),(0,e.withDirectives)((0,e.createElementVNode)("textarea",{
			"onUpdate:modelValue":w[3]||(w[3]=S=>i.value=S),class:"nf-textarea",rows:"3",placeholder:"\u4E00\u53E5\u8BDD\u63CF\u8FF0\u5BF9\u65B9\u7EBF\u4E0A\u804A\u5929\u4E60\u60EF\uFF08\u53EF\u7A7A\uFF09" 
		},null,512),[[e.vModelText,i.value]])]),(0,e.createElementVNode)("div",Kg,[(0,e.createElementVNode)("label",{class:"nf-label"},"\u90AE\u7BB1\uFF08\u53EF\u9009\uFF09"),(0,e.withDirectives)((0,e.createElementVNode)("input",{"onUpdate:modelValue":S=>E1.value=S,class:"nf-input",type:"text",placeholder:"\u53EF\u7559\u7A7A",autocomplete:"off"},null,512),[[e.vModelText,E1.value]])]),(0,e.createElementVNode)("div",eu,[(0,e.createElementVNode)("label",{class:"nf-label"},"\u7B80\u4ECB\uFF08\u53EF\u9009\uFF09"),(0,e.withDirectives)((0,e.createElementVNode)("textarea",{"onUpdate:modelValue":S=>B1.value=S,class:"nf-textarea",rows:"2",placeholder:"\u4E00\u53E5\u8BDD\u4ECB\u7ECD\uFF08\u53EF\u7A7A\uFF09"},null,512),[[e.vModelText,B1.value]])]),(0,e.createElementVNode)("div",nu,[(0,e.createElementVNode)("label",{class:"nf-label"},"\u72B6\u6001\uFF08\u53EF\u9009\uFF09"),(0,e.withDirectives)((0,e.createElementVNode)("input",{"onUpdate:modelValue":S=>X1.value=S,class:"nf-input",type:"text",placeholder:"\u5728\u7EBF",autocomplete:"off"},null,512),[[e.vModelText,X1.value]])]),(0,e.createElementVNode)("div",Kg,[(0,e.createElementVNode)("label",{class:"nf-label"},"\u804A\u5929\u80CC\u666F\u94FE\u63A5\uFF08\u53EF\u9009\uFF09"),(0,e.withDirectives)((0,e.createElementVNode)("input",{"onUpdate:modelValue":S=>D1.value=S,class:"nf-input",type:"text",placeholder:"https://...",autocomplete:"off"},null,512),[[e.vModelText,D1.value]])]),(0,e.createElementVNode)("div",eu,[(0,e.createElementVNode)("label",{class:"nf-label"},"\u52A8\u6001\u80CC\u666F\u94FE\u63A5\uFF08\u53EF\u9009\uFF09"),(0,e.withDirectives)((0,e.createElementVNode)("input",{"onUpdate:modelValue":S=>V1.value=S,class:"nf-input",type:"text",placeholder:"https://...",autocomplete:"off"},null,512),[[e.vModelText,V1.value]])])]),(0,e.createElementVNode)("div",tu,[(0,e.createElementVNode)("button",{
			class:"nf-btn nf-btn-primary",type:"button",disabled:!A.value,onClick:$ 
		}," \u521B\u5EFA\u89D2\u8272 ",8,au)])])])):(0,e.createCommentVNode)("v-if",!0) 
	} 
});
Fe(5485);
const ou=(0,Ye.A)(ru,[["__scopeId","data-v-74f170fc"]]),iu={
	class:"app-chat-container" 
},su={
	class:"nav-bar" 
},lu={
	class:"nav-title" 
},cu={
	class:"nav-actions" 
},Au={
	class:"chat-list" 
},du=["onClick"],pu=["src"],Cu={
	class:"chat-info" 
},mu={
	class:"chat-header" 
},gu={
	class:"chat-name" 
},uu={
	class:"chat-preview" 
},fu={
	class:"chat-right" 
},bu={
	class:"chat-time" 
},vu={
	key:0,class:"unread-badge" 
},xu=["onClick"],hu={
	class:"peek-avatar-area" 
},Bu={
	key:0,class:"peek-avatar-stack","aria-label":"\u5077\u770B\u79C1\u804A\u5934\u50CF" 
},yu=["src"],ku=["src"],Eu=["src"],wu={
	class:"chat-info" 
},Fu={
	class:"chat-header" 
},Nu={
	class:"chat-name" 
},Vu={
	class:"chat-preview" 
},Du={
	class:"chat-right" 
},Su={
	class:"chat-time" 
},zu={
	key:0,class:"unread-dot","aria-label":"\u672A\u8BFB" 
},Mu={
	key:0,class:"new-friends-empty" 
},Iu={
	key:1 
},Tu=["src"],ju={
	class:"chat-info" 
},Yu={
	class:"chat-header" 
},Gu={
	class:"chat-name" 
},Uu={
	class:"chat-preview" 
},Wu={
	class:"chat-right" 
},Pu={
	class:"chat-time" 
},qu=["onClick"],_u={
	class:"bottom-tabs",role:"tablist","aria-label":"\u6D88\u606F\u5BFC\u822A" 
},$u=["aria-selected"],Lu=["aria-selected"],Ru={
	class:"bottom-tab-icon","aria-hidden":"true" 
},Ou={
	key:0,class:"bottom-tab-badge" 
},EcTabBadge=(0,e.defineComponent)({
	props:{count:{type:Number,default:0}},
	setup(a){
		return()=>a.count>0?(0,e.createElementVNode)("span",Ou,(0,e.toDisplayString)(a.count),1):(0,e.createCommentVNode)("v-if",!0)
	}
}),EcFriendBtns=(0,e.defineComponent)({
	props:{item:{type:Object,default:()=>({})},onAccept:{type:Function,default:()=>{}},onRemove:{type:Function,default:()=>{}},onSuggest:{type:Function,default:()=>{}}},
	setup(a){
		const _bs="appearance:none;-webkit-appearance:none;border:0;background:transparent;color:#8FB8ED;font-size:14px;padding:6px;cursor:pointer;line-height:1;outline:none;box-shadow:none",_rs="display:flex;align-items:center;gap:4px";
		return()=>a.item.inPool?(0,e.createElementVNode)("div",{class:"friend-actions",style:_rs},[
			(0,e.createElementVNode)("button",{class:"add-friend-btn",style:_bs,type:"button",title:"\u52A0\u597D\u53CB",onClick:(0,e.withModifiers)(()=>a.onAccept(a.item),["stop"])},[(0,e.createElementVNode)("i",{class:"fas fa-user-plus"},null,-1)]),
			(0,e.createElementVNode)("button",{class:"add-friend-btn add-friend-btn-danger",style:_bs,type:"button",title:"\u5F7B\u5E95\u79FB\u9664",onClick:(0,e.withModifiers)(()=>a.onRemove(a.item),["stop"])},[(0,e.createElementVNode)("i",{class:"fas fa-user-minus"},null,-1)])
		]):(0,e.createElementVNode)("button",{class:"add-friend-btn",style:_bs,type:"button",title:"\u6DFB\u52A0",onClick:(0,e.withModifiers)(()=>a.onSuggest(a.item),["stop"])},[(0,e.createElementVNode)("i",{class:"fas fa-user-plus"},null,-1)])
	}
}),Xu=(0,e.defineComponent)({
	__name:"index",setup(a){
		const r=(0,e.computed)(()=>{
			try{
				const T=getVariables({
					type:"character" 
				}),N=Te().get(T,"phone_data.user.chatListBg");if(N)return{
					backgroundImage:`url(${N})` 
				} 
			}catch(T){
				console.warn("[Chat] \u83B7\u53D6\u804A\u5929\u5217\u8868\u80CC\u666F\u5931\u8D25:",T) 
			}
			return{} 
		}),t=()=>{
			pe.activeApp="home"
		},o=(0,e.ref)("messages"),s=T=>{
			o.value=T,T!=="messages"&&(i.value=!1,c.value=null),T==="newFriends"&&$() 
		},i=(0,e.ref)(!1),l=(0,e.ref)([]),c=(0,e.ref)(null),A=(0,e.ref)([]),p=(0,e.computed)(()=>(0,Ue.U_)()),C=Te().throttle(()=>{
			pe.activeApp==="chat"&&(pe.chat.activeConversationId||pe.chat.showProfile||o.value==="messages"&&pt()) 
		},500,{
			trailing:!0 
		}),E=Te().throttle(()=>{
			pe.activeApp==="chat"&&(pe.chat.activeConversationId||pe.chat.showProfile||c.value||i.value&&o.value==="messages"&&(l.value=(0,Ue.uk)())) 
		},500,{
			trailing:!0 
		}),$=Te().throttle(async()=>{
			pe.activeApp==="chat"&&!pe.chat.activeConversationId&&!pe.chat.showProfile&&!c.value&&(A.value=await(0,Ue.Ns)())
		},500,{
			trailing:!0
		}),O=()=>{
			i.value=!i.value,i.value&&(l.value=(0,Ue.uk)()) 
		},w=()=>{
			c.value=null,E() 
		},S=T=>{
			const N=String(T||"").split(",").map(P=>P.trim()).filter(Boolean);return[N[0]||"",N[1]||""] 
		},Z=T=>{
			const N=String(T||"").trim();return N?(0,Ue.wH)(N):"" 
		};(0,e.onMounted)(async()=>{
			pt(),console.info("[Chat] Mounted, chat list count:",pe.chat.chatList.length),l.value=(0,Ue.uk)(),A.value=await(0,Ue.Ns)(),eventOn(tavern_events.GENERATION_ENDED,()=>{
				C(),E(),$() 
			}) 
		}),(0,e.watch)(()=>pe.activeApp,(T,N)=>{
			T==="chat"&&N!=="chat"&&(C(),E(),$(),pe.__phoneChatTab&&s(pe.__phoneChatTab),pe.__phoneChatTab=null) 
		}),(0,e.watch)(()=>pe.chat.activeConversationId,(T,N)=>{
			!T&&N&&(console.info("[Chat] \u8FD4\u56DE\u6D88\u606F\u5217\u8868\uFF0C\u5237\u65B0\u6570\u636E"),pt()) 
		});const te=(0,e.computed)(()=>[...pe.chat.chatList].sort((T,N)=>{
			const P=T.unread>0,U=N.unread>0;return P&&!U?-1:!P&&U?1:T.unread!==N.unread?N.unread-T.unread:N.time.localeCompare(T.time) 
		})),X=(0,e.computed)(()=>[...l.value].sort((T,N)=>T.unread&&!N.unread?-1:!T.unread&&N.unread?1:T.messageId!==N.messageId?N.messageId-T.messageId:N.time.localeCompare(T.time))),K=(0,e.computed)(()=>[...A.value].sort((T,N)=>T.unread&&!N.unread?-1:!T.unread&&N.unread?1:T.messageId!==N.messageId?N.messageId-T.messageId:N.time.localeCompare(T.time))),oe=(0,e.computed)(()=>o.value==="newFriends"?"\u8054\u7EDC\u4EBA":i.value?"\u5077\u770B":"\u6D88\u606F"),le=(0,e.computed)(()=>(function(){
			const T=pe.chat.activeConversationId;return T&&pe.chat.chatList.find(P=>P.id===T)?.type||null 
		})()),ce=(0,e.computed)(()=>{
			const T=pe.chat.activeConversationId;return T&&pe.chat.chatList.find(N=>N.id===T)||null 
		}),H=(0,e.ref)(!1),se=(0,e.ref)(null),R=(0,e.computed)(()=>{
			const T=String(se.value?.name||"").trim();return T?(0,Ue.ev)(T):"" 
		});function y(T,N,P){
			if(!Array.isArray(T)||T.length===0)return"";const U=String(N||"").split("").reduce((h,d)=>h+d.charCodeAt(0),0)+997*P;return T[Math.abs(U)%T.length]||"" 
		}
		const ecAccept=async P=>{try{await(globalThis.__phoneAcceptFriend?globalThis.__phoneAcceptFriend(P.name,"new_friends_tab"):Promise.reject()),toastr.success(`已添加好友 ${P.name}`),A.value=await(0,Ue.Ns)(),pt()}catch(h){toastr.error("添加好友失败（请查看控制台）")}},ecRemove=async P=>{try{const h=await(globalThis.__phoneLoadData?globalThis.__phoneLoadData():null),d=Array.isArray(h?.characters)?h.characters.findIndex(v=>String(v?.name||"").trim()===P.name):-1;d>=0&&globalThis.__phoneDeleteContact&&await globalThis.__phoneDeleteContact("character",d,"new_friends_tab"),toastr.info(`已移除 ${P.name}`),A.value=await(0,Ue.Ns)(),pt()}catch(h){toastr.error("移除失败")}},ecSuggest=P=>{se.value=P,H.value=!0},M=async T=>{
			const N=String(T?.name||"").trim(),P=String(T?.nickname||"").trim(),U=String(T?.onlineStyle||"").trim();
			if(!(N&&P))return void(H.value=!1);
			try{
				// 唯一添加入口：写聊天级候选池（isFriend:false），确认好友后进信息列表
				const h=await Promise.race([
					globalThis.__phoneAddContact?globalThis.__phoneAddContact({
						name:N,nickname:P,avatarUrl:String(T?.avatarUrl||"").trim(),onlineStyle:U,email:String(T?.email||"").trim(),bio:String(T?.bio||"").trim(),state:String(T?.state||"").trim(),chatBg:String(T?.chatBg||"").trim(),dynamicBg:String(T?.dynamicBg||"").trim()
					},"new_friends_modal"):Promise.reject(new Error("数据层未就绪")),
					new Promise((re,je)=>setTimeout(()=>je(new Error("写入超时")),8000))
				]);
				h&&h.updated?toastr.info(`${N} 已在联系人中，已回到联络人列表`):toastr.success(`已添加 ${N} 到联络人`);
			}catch(h){
				console.error("[Chat] add friend failed:",h),toastr.error("添加失败："+(h&&h.message||"写入聊天变量失败（请查看控制台）"));
			}finally{
				// 防卡死保险丝：无论成功/失败/超时都强制关弹窗（恢复手机可关闭/可点击）
				H.value=!1,$(),pt()
			}
		},B=()=>{
			pe.chat.showProfile=!1,console.info("[Chat] Profile closed") 
		};return(T,N)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",iu,[(0,e.withDirectives)((0,e.createElementVNode)("div",{
			class:"chat-list-view",style:(0,e.normalizeStyle)(r.value) 
		},[(0,e.createElementVNode)("div",su,[(0,e.createElementVNode)("div",{
			class:"nav-left" 
		},[(0,e.createElementVNode)("button",{
			class:"nav-back",title:"\u8FD4\u56DE",onClick:t 
		},[...N[3]||(N[3]=[(0,e.createElementVNode)("i",{
			class:"fas fa-chevron-left" 
		},null,-1)])])]),(0,e.createElementVNode)("span",lu,(0,e.toDisplayString)(oe.value),1),(0,e.createElementVNode)("div",cu,[o.value==="messages"?((0,e.openBlock)(),(0,e.createElementBlock)("button",{
			key:0,class:(0,e.normalizeClass)(["nav-btn",{
				active:i.value 
			}]),title:"\u5077\u770B",onClick:O 
		},[...N[4]||(N[4]=[(0,e.createElementVNode)("i",{
			class:"fa-solid fa-eye" 
		},null,-1)])],2)):(0,e.createCommentVNode)("v-if",!0),(o.value==="newFriends"?((0,e.openBlock)(),(0,e.createElementBlock)("button",{key:1,class:"nav-btn",title:"\u6DFB\u52A0\u89D2\u8272",onClick:P=>(se.value=null,H.value=!0)},[(0,e.createElementVNode)("i",{class:"fas fa-plus"},null,-1)])):(0,e.createCommentVNode)("v-if",!0)),(o.value==="messages"?((0,e.openBlock)(),(0,e.createElementBlock)("button",{
			key:2,class:"nav-btn",title:"\u65B0\u589E\u7FA4\u804A",onClick:()=>{pe.settingsTargetView="characters",pe.__settingsAutoAddGroup=!0,pe.activeApp="settings"}
		},[...N[5]||(N[5]=[(0,e.createElementVNode)("i",{
			class:"fas fa-user-plus"
		},null,-1)])])):(0,e.createCommentVNode)("v-if",!0))])]),(0,e.createElementVNode)("div",Au,[o.value==="messages"?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{
			key:0 
		},[i.value?((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,{
			key:1 
		},(0,e.renderList)(X.value,P=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:P.id,class:"chat-list-item",onClick:U=>(h=>{
				c.value=h 
			})(P) 
		},[(0,e.createElementVNode)("div",hu,[P.kind==="private"?((0,e.openBlock)(),(0,e.createElementBlock)("div",Bu,[(0,e.createElementVNode)("img",{
			src:Z(S(P.target)[0]),class:"peek-avatar peek-avatar-back" 
		},null,8,yu),(0,e.createElementVNode)("img",{
			src:Z(S(P.target)[1]),class:"peek-avatar peek-avatar-front" 
		},null,8,ku)])):((0,e.openBlock)(),(0,e.createElementBlock)("img",{
			key:1,src:P.avatar,class:"chat-avatar" 
		},null,8,Eu))]),(0,e.createElementVNode)("div",wu,[(0,e.createElementVNode)("div",Fu,[(0,e.createElementVNode)("span",Nu,(0,e.toDisplayString)(P.name),1)]),(0,e.createElementVNode)("div",Vu,(0,e.toDisplayString)(P.preview),1)]),(0,e.createElementVNode)("div",Du,[(0,e.createElementVNode)("span",Su,(0,e.toDisplayString)(P.time),1),P.unread?((0,e.openBlock)(),(0,e.createElementBlock)("div",zu)):(0,e.createCommentVNode)("v-if",!0)])],8,xu))),128)):((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,{
			key:0 
		},(0,e.renderList)(te.value,P=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:P.id,class:"chat-list-item",onClick:U=>(h=>{
				console.info("[Chat] Open chat:",h.name,h.id),pe.chat.activeConversationId=h.id 
			})(P) 
		},[(0,e.createElementVNode)("img",{
			src:P.avatar,class:"chat-avatar" 
		},null,8,pu),(0,e.createElementVNode)("div",Cu,[(0,e.createElementVNode)("div",mu,[(0,e.createElementVNode)("span",gu,(0,e.toDisplayString)(P.name),1)]),(0,e.createElementVNode)("div",uu,(0,e.toDisplayString)(P.preview),1)]),(0,e.createElementVNode)("div",fu,[(0,e.createElementVNode)("span",bu,(0,e.toDisplayString)(P.time),1),P.unread>0?((0,e.openBlock)(),(0,e.createElementBlock)("div",vu,(0,e.toDisplayString)(P.unread),1)):(0,e.createCommentVNode)("v-if",!0)])],8,du))),128))],64)):((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{
			key:1 
		},[K.value.length?((0,e.openBlock)(),(0,e.createElementBlock)("div",Iu,[((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(K.value,P=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:P.id,class:"chat-list-item chat-list-item-static",onClick:async()=>{
				const _nm=String(P.name||"").trim();
				if(!_nm)return;
				if(!P.inPool&&globalThis.__phoneAddContact){try{await globalThis.__phoneAddContact({name:_nm},"contacts_tab_edit")}catch(_e){console.warn("[Chat] add contact before edit failed:",_e)}}
				pe.__settingsSelectCharacterName=_nm,pe.settingsTargetView="characters",pe.activeApp="settings"
			}
		},[(0,e.createElementVNode)("img",{
			src:P.avatar,class:"chat-avatar" 
		},null,8,Tu),(0,e.createElementVNode)("div",ju,[(0,e.createElementVNode)("div",Yu,[(0,e.createElementVNode)("span",Gu,(0,e.toDisplayString)(P.name),1)]),(0,e.createElementVNode)("div",Uu,(0,e.toDisplayString)(P.preview),1)]),(0,e.createElementVNode)("div",Wu,[(0,e.createElementVNode)("span",Pu,(0,e.toDisplayString)(P.time),1),(0,e.createVNode)(EcFriendBtns,{item:P,onAccept:ecAccept,onRemove:ecRemove,onSuggest:ecSuggest})])]))),128))])):((0,e.openBlock)(),(0,e.createElementBlock)("div",Mu,[...N[6]||(N[6]=[(0,e.createElementVNode)("div",{
			class:"new-friends-empty-title" 
		},"\u6682\u65E0\u8054\u7EDC\u4EBA",-1),(0,e.createElementVNode)("div",{
			class:"new-friends-empty-desc" 
		},"\u6709\u79C1\u804A\u8BB0\u5F55\u4F46\u672A\u6DFB\u52A0\u4E3A\u597D\u53CB\u7684\u89D2\u8272\u4F1A\u51FA\u73B0\u5728\u8FD9\u91CC",-1)])]))],64))]),(0,e.createElementVNode)("div",_u,[(0,e.createElementVNode)("button",{
			class:(0,e.normalizeClass)(["bottom-tab",{
				active:o.value==="messages" 
			}]),type:"button",role:"tab","aria-selected":o.value==="messages",onClick:N[0]||(N[0]=P=>s("messages")) 
		},[...N[8]||(N[8]=[(0,e.createElementVNode)("span",{
			class:"bottom-tab-icon","aria-hidden":"true" 
		},[(0,e.createElementVNode)("i",{
			class:"fas fa-comment-dots" 
		})],-1),(0,e.createElementVNode)("span",{
			class:"bottom-tab-label" 
		},"\u6D88\u606F",-1)])],10,$u),(0,e.createElementVNode)("button",{
			class:(0,e.normalizeClass)(["bottom-tab",{
				active:o.value==="newFriends" 
			}]),type:"button",role:"tab","aria-selected":o.value==="newFriends",onClick:N[1]||(N[1]=P=>s("newFriends")) 
		},[(0,e.createElementVNode)("span",Ru,[N[9]||(N[9]=(0,e.createElementVNode)("i",{
			class:"fas fa-user-plus" 
		},null,-1)),(0,e.createVNode)(EcTabBadge,{count:K.value.length})]),(0,e.createElementVNode)("span",{
			class:"bottom-tab-label" 
		},"\u8054\u7EDC\u4EBA",-1)],10,Lu)]),(0,e.createVNode)(ou,{
			visible:H.value,"onUpdate:visible":N[2]||(N[2]=P=>H.value=P),"default-name":se.value?.name||"","fallback-avatar":R.value,"avatar-pool":p.value,onConfirm:M 
		},null,8,["visible","default-name","fallback-avatar","avatar-pool"])],4),[[e.vShow,!(0,e.unref)(pe).chat.activeConversationId&&!c.value]]),(0,e.createCommentVNode)(" \u6839\u636E\u804A\u5929\u7C7B\u578B\u663E\u793A\u4E0D\u540C\u8BE6\u60C5\u9875 "),(0,e.unref)(pe).chat.activeConversationId&&le.value==="single"&&!(0,e.unref)(pe).chat.showProfile?((0,e.openBlock)(),(0,e.createBlock)(Wp,{
			key:0 
		})):(0,e.unref)(pe).chat.activeConversationId&&le.value==="group"&&!(0,e.unref)(pe).chat.showProfile?((0,e.openBlock)(),(0,e.createBlock)(um,{
			key:1 
		})):c.value?((0,e.openBlock)(),(0,e.createBlock)(jm,{
			key:2,kind:c.value.kind,target:c.value.target,onBack:w 
		},null,8,["kind","target"])):(0,e.createCommentVNode)("v-if",!0),(0,e.createCommentVNode)(" \u4E2A\u4EBA\u4E3B\u9875 "),(0,e.unref)(pe).chat.showProfile&&ce.value?((0,e.openBlock)(),(0,e.createBlock)(sr,{
			key:3,"user-name":ce.value.name,"avatar-url":ce.value.avatar,onBack:B 
		},null,8,["user-name","avatar-url"])):(0,e.createCommentVNode)("v-if",!0)])) 
	} 
});
Fe(3756);
const Qu=(0,Ye.A)(Xu,[["__scopeId","data-v-03979619"]]),Zu={
	class:"diary-detail-container" 
},Hu={
	class:"nav-bar" 
},Ju={
	class:"nav-title" 
},Ku={
	class:"diary-content-wrapper" 
},e0={
	class:"diary-notebook" 
},n0={
	class:"diary-header" 
},t0={
	class:"diary-date" 
},a0={
	class:"diary-weather" 
},r0=["innerHTML"],o0={
	key:0,class:"collection-section" 
},i0={
	class:"collection-card" 
},s0={
	class:"collection-info" 
},l0={
	class:"collection-name" 
},c0={
	class:"collection-desc" 
},A0=(0,e.defineComponent)({
	__name:"DiaryDetail",props:{
		diary:{} 
	},emits:["back"],setup(a,{
		emit:r 
	}){
		const t=a,n=r,o=()=>{
			n("back") 
		},s=()=>document,i=p=>{
			const C=p;C.style.backgroundColor="#475569",C.style.color="#475569",C.style.cursor="pointer",C.style.borderRadius="2px",C.style.padding="0 2px",C.style.userSelect="none",C.dataset.hidden="true" 
		},l=p=>{
			const C=p.currentTarget;C.dataset.hidden==="true"?(E=>{
				const $=E;$.style.backgroundColor="",$.style.color="",$.style.userSelect="",$.dataset.hidden="false" 
			})(C):i(C) 
		},c=()=>{
			setTimeout(()=>{
				const p=s().querySelectorAll(".diary-body .censored");console.log("[DiaryDetail] \u627E\u5230\u9690\u85CF\u5757\u6570\u91CF:",p.length),p.forEach((C,E)=>{
					console.log(`[DiaryDetail] \u5904\u7406\u7B2C ${E+1} \u4E2A\u9690\u85CF\u5757:`,C.textContent),i(C),C.hasAttribute("data-has-listener")||(C.setAttribute("data-has-listener","true"),C.addEventListener("click",l)) 
				}) 
			},100) 
		},A=()=>{
			s().querySelectorAll(".diary-body .censored").forEach(p=>{
				p.removeEventListener("click",l) 
			}) 
		};return(0,e.watch)(()=>t.diary,()=>{
			A(),c() 
		}),(0,e.onMounted)(()=>{
			c() 
		}),(0,e.onUnmounted)(()=>{
			A() 
		}),(p,C)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",Zu,[(0,e.createCommentVNode)(" \u9876\u90E8\u5BFC\u822A\u680F "),(0,e.createElementVNode)("div",Hu,[(0,e.createElementVNode)("div",{
			class:"nav-back",onClick:o 
		},[...C[0]||(C[0]=[(0,e.createElementVNode)("i",{
			class:"fas fa-chevron-left" 
		},null,-1)])]),(0,e.createElementVNode)("div",Ju,(0,e.toDisplayString)(a.diary?.name)+"\u7684\u65E5\u8BB0",1),C[1]||(C[1]=(0,e.createElementVNode)("div",{
			class:"nav-placeholder" 
		},null,-1))]),(0,e.createCommentVNode)(" \u65E5\u8BB0\u5185\u5BB9\u533A "),(0,e.createElementVNode)("div",Ku,[(0,e.createCommentVNode)(" \u65E5\u8BB0\u672C\u6837\u5F0F\u5BB9\u5668 "),(0,e.createElementVNode)("div",e0,[(0,e.createCommentVNode)(" \u65E5\u8BB0\u5934\u90E8 "),(0,e.createElementVNode)("div",n0,[(0,e.createElementVNode)("div",t0,(0,e.toDisplayString)(a.diary?.date),1),(0,e.createElementVNode)("div",a0,(0,e.toDisplayString)(a.diary?.weather),1)]),(0,e.createCommentVNode)(" \u5206\u9694\u7EBF "),C[5]||(C[5]=(0,e.createElementVNode)("div",{
			class:"diary-divider" 
		},null,-1)),(0,e.createCommentVNode)(" \u65E5\u8BB0\u6B63\u6587 "),(0,e.createElementVNode)("div",{
			class:"diary-body",innerHTML:a.diary?.content 
		},null,8,r0),(0,e.createCommentVNode)(" \u6536\u96C6\u54C1\u5C55\u793A "),a.diary?.collection?((0,e.openBlock)(),(0,e.createElementBlock)("div",o0,[C[4]||(C[4]=(0,e.createElementVNode)("div",{
			class:"collection-divider" 
		},null,-1)),(0,e.createElementVNode)("div",i0,[C[3]||(C[3]=(0,e.createElementVNode)("div",{
			class:"collection-icon" 
		},[(0,e.createElementVNode)("i",{
			class:"fas fa-gem" 
		})],-1)),(0,e.createElementVNode)("div",s0,[C[2]||(C[2]=(0,e.createElementVNode)("div",{
			class:"collection-label" 
		},"\u4ECA\u65E5\u6536\u96C6",-1)),(0,e.createElementVNode)("div",l0,(0,e.toDisplayString)(a.diary.collection.name),1),(0,e.createElementVNode)("div",c0,(0,e.toDisplayString)(a.diary.collection.desc),1)])])])):(0,e.createCommentVNode)("v-if",!0),(0,e.createCommentVNode)(" \u88C5\u9970\u5143\u7D20 "),C[6]||(C[6]=(0,e.createElementVNode)("div",{
			class:"diary-decoration" 
		},[(0,e.createElementVNode)("div",{
			class:"decoration-flower" 
		},"\u273F")],-1))])])])) 
	} 
});
Fe(1801);
const d0=(0,Ye.A)(A0,[["__scopeId","data-v-27f3b0f8"]]),p0={
	class:"diary-container" 
},C0={
	key:0,class:"loading-state" 
},m0={
	class:"character-section" 
},g0=["onClick"],u0={
	class:"avatar-wrapper" 
},f0={
	key:0,class:"diary-badge" 
},b0={
	class:"character-name" 
},v0={
	key:0,class:"diary-list-section" 
},x0={
	class:"section-title" 
},h0={
	class:"diary-count" 
},B0={
	key:0,class:"diary-list" 
},y0=["onClick"],k0={
	class:"diary-date-badge" 
},E0={
	class:"date-day" 
},w0={
	class:"date-month" 
},F0={
	class:"diary-info" 
},N0={
	class:"diary-title" 
},V0={
	class:"diary-weather" 
},D0={
	class:"diary-preview" 
},S0={
	key:1,class:"empty-diary-list" 
},z0={
	key:1,class:"bottom-action" 
},M0=["disabled"],I0=(0,e.defineComponent)({
	__name:"index",setup(a){
		const r=(0,e.ref)([]),t=(0,e.ref)([]),n=(0,e.ref)(null),o=(0,e.ref)(!1),s=(0,e.ref)(null),i=(0,e.ref)(!0),l=(0,e.ref)(!1),c=(0,e.ref)(null),A=(0,e.ref)(!1),p=(0,e.ref)(0),C=(0,e.ref)(0),E=(0,e.computed)(()=>n.value?t.value.filter(R=>R.name===n.value?.name).sort((R,y)=>(y.timestamp||0)-(R.timestamp||0)):[]);function $(){
			const R=[];try{
				const y=getLastMessageId();if(y<0)return R;const M=getChatMessages(`0-${y}`);if(!M||M.length===0)return R;const B=/<phone_module\s+type="diary"\s+character="([^"]+)"[^>]*timestamp="(\d+)"[^>]*>([\s\S]*?)<\/phone_module>/g,T=/<phone_module[^>]*type="diary"[^>]*>([\s\S]*?)<\/phone_module>/g;let N=0;for(let P=0;P<M.length;P++){
					const U=M[P],h=String(U.message||"");let d;for(;(d=B.exec(h))!==null;)try{
						const b=d[1],m=parseInt(d[2],10),u=d[3].trim(),G=Qe().parse(u);G&&(N++,R.push({
							id:String(N),date:G.date||"",weather:G.weather||"",name:b,content:G.content||"",collection:G.collection,timestamp:m 
						})) 
					}catch(b){
						console.warn(`[Diary] \u89E3\u6790\u697C\u5C42 ${P} \u7684\u65E5\u8BB0\u6570\u636E\u5931\u8D25:`,b) 
					}
					for(B.lastIndex=0;(d=T.exec(h))!==null;){
						const b=h.substring(d.index,d.index+d[0].indexOf(">")+1);if(!b.includes('type="diary"'))continue;const m=b.match(/character="([^"]+)"/),u=b.match(/timestamp="(\d+)"/);if(!m)continue;const G=u?parseInt(u[1],10):0;if(!R.some(q=>q.timestamp===G&&q.name===m[1]))try{
							const q=d[1].trim(),v=Qe().parse(q);v&&(N++,R.push({
								id:String(N),date:v.date||"",weather:v.weather||"",name:m[1],content:v.content||"",collection:v.collection,timestamp:G 
							})) 
						}catch(q){
							console.warn(`[Diary] \u89E3\u6790\u697C\u5C42 ${P} \u7684\u65E5\u8BB0\u6570\u636E\u5931\u8D25(\u5907\u7528):`,q) 
						} 
					}
					T.lastIndex=0 
				}
				console.info(`[Diary] \u4ECE\u5386\u53F2\u4E2D\u8BFB\u53D6\u5230 ${R.length} \u7BC7\u65E5\u8BB0`) 
			}catch(y){
				console.error("[Diary] \u8BFB\u53D6\u65E5\u8BB0\u5386\u53F2\u5931\u8D25:",y) 
			}
			return R 
		}
		function O(){
			const R=(0,Ue.ar)(),y=[];return R.characters&&R.characters.length>0&&R.characters.forEach((M,B)=>{
				y.push({
					id:M.id||String(B+1),name:M.name,avatar:M.avatar||(0,Ue.wH)(M.name) 
				}) 
			}),y 
		}
		function w(R){
			return t.value.filter(y=>y.name===R).length 
		}
		function S(R){
			c.value&&(A.value=!0,p.value=R.pageX,C.value=c.value.scrollLeft) 
		}
		function Z(R){
			if(!A.value||!c.value)return;R.preventDefault();const y=R.pageX-p.value;c.value.scrollLeft=C.value-y 
		}
		function te(){
			A.value=!1 
		}(0,e.onMounted)(()=>{
			i.value=!0;const R=O(),y=$();t.value=y;const M=new Set(y.map(T=>T.name)),B=[];for(const T of M)R.some(N=>N.name===T)||B.push({
				id:`diary_char_${T}`,name:T,avatar:(0,Ue.wH)(T) 
			});r.value=[...R,...B],r.value.length>0&&(n.value=r.value[0]),i.value=!1,console.info("[Diary] \u521D\u59CB\u5316\u5B8C\u6210:",{
				\u89D2\u8272\u6570:r.value.length,\u65E5\u8BB0\u6570:y.length 
			}) 
		});const X=()=>{
			pe.activeApp="home" 
		},K=R=>{
			s.value=R,o.value=!0 
		},oe=()=>{
			o.value=!1,s.value=null 
		},le=async()=>{
			if(!n.value||l.value)return;const R=n.value.name;l.value=!0;try{
				const{
					fetchDiaryDataFromAi:y,loadApiConfigForView:M 
				}=await Promise.resolve().then(Fe.bind(Fe,112)),B=M("diary");if(!B.url||!B.key||!B.model)return void console.error("[Diary] \u8BF7\u5148\u5728\u8BBE\u7F6E\u4E2D\u914D\u7F6E API");console.info("[Diary] \u5F00\u59CB\u751F\u6210\u65E5\u8BB0\uFF0C\u89D2\u8272:",R);const T=await y(R);if(T.success&&T.data){
					const N=T.data,P=N.diary||N,U=Date.now(),h=Qe().stringify({
						date:P.date||"",weather:P.weather||"",content:P.content||"",collection:P.collection 
					}),d=`<phone_module type="diary" character="${R}" timestamp="${U}">
${h}</phone_module>`;if((0,Cn.Q)().appendToLastMessage){
						const v=getLastMessageId();if(v>=0){
							const x=getChatMessages(String(v));if(x&&x.length>0){
								const f=x[0]?.message??"",D=(f?f+`

`:"")+d;await setChatMessages([{
									message_id:v,message:D 
								}]),console.info(`[Diary] \u65E5\u8BB0\u5DF2\u8FFD\u52A0\u5230\u697C\u5C42 ${v}`) 
							}else console.warn(`[Diary] appendToLastMessage \u5F00\u542F\uFF0C\u4F46\u8BFB\u53D6\u4E0D\u5230\u6700\u540E\u697C\u5C42\u5185\u5BB9\uFF0C\u6539\u4E3A\u521B\u5EFA\u65B0\u697C\u5C42: ${v}`),await createChatMessages([{
								role:"assistant",message:d,is_hidden:!1 
							}]),console.info("[Diary] \u65E5\u8BB0\u5DF2\u4FDD\u5B58\u5230\u65B0\u697C\u5C42") 
						}else console.warn("[Diary] appendToLastMessage \u5F00\u542F\uFF0C\u4F46\u5F53\u524D\u6CA1\u6709\u697C\u5C42\uFF0C\u6539\u4E3A\u521B\u5EFA\u65B0\u697C\u5C42"),await createChatMessages([{
							role:"assistant",message:d,is_hidden:!1 
						}]),console.info("[Diary] \u65E5\u8BB0\u5DF2\u4FDD\u5B58\u5230\u65B0\u697C\u5C42") 
					}else await createChatMessages([{
						role:"assistant",message:d,is_hidden:!1 
					}]),console.info("[Diary] \u65E5\u8BB0\u5DF2\u4FDD\u5B58\u5230\u65B0\u697C\u5C42");const b=$();t.value=b;const m=O(),u=new Set(b.map(v=>v.name)),G=[];for(const v of u)m.some(x=>x.name===v)||G.push({
						id:`diary_char_${v}`,name:v,avatar:(0,Ue.wH)(v) 
					});r.value=[...m,...G];const q=b.find(v=>v.timestamp===U&&v.name===R);q&&K(q),console.info("[Diary] \u65E5\u8BB0\u751F\u6210\u6210\u529F:",q) 
				}else console.error("[Diary] \u65E5\u8BB0\u751F\u6210\u5931\u8D25:",T.error) 
			}catch(y){
				console.error("[Diary] \u751F\u6210\u65E5\u8BB0\u65F6\u53D1\u751F\u9519\u8BEF:",y) 
			}finally{
				l.value=!1 
			} 
		},ce=R=>{
			const y=R.match(/(\d+)日/);return y?y[1]:"" 
		},H=R=>{
			const y=R.match(/(\d+)月/);return y?y[1]+"\u6708":"" 
		},se=R=>{
			const y=R.replace(/<[^>]+>/g,"");return y.length>40?y.substring(0,40)+"...":y 
		};return(R,y)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",p0,[(0,e.createCommentVNode)(" \u65E5\u8BB0\u8BE6\u60C5\u9875 "),o.value?((0,e.openBlock)(),(0,e.createBlock)(d0,{
			key:0,diary:s.value,onBack:oe 
		},null,8,["diary"])):((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{
			key:1 
		},[(0,e.createCommentVNode)(" \u4E3B\u9875\u9762 "),(0,e.createCommentVNode)(" \u9876\u90E8\u5BFC\u822A\u680F "),(0,e.createElementVNode)("div",{
			class:"nav-bar" 
		},[(0,e.createElementVNode)("div",{
			class:"nav-back",onClick:X 
		},[...y[0]||(y[0]=[(0,e.createElementVNode)("i",{
			class:"fas fa-chevron-left" 
		},null,-1)])]),y[1]||(y[1]=(0,e.createElementVNode)("div",{
			class:"nav-title" 
		},"\u65E5\u8BB0",-1)),y[2]||(y[2]=(0,e.createElementVNode)("div",{
			class:"nav-placeholder" 
		},null,-1))]),(0,e.createCommentVNode)(" \u52A0\u8F7D\u72B6\u6001 "),i.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",C0,[...y[3]||(y[3]=[(0,e.createElementVNode)("i",{
			class:"fas fa-spinner fa-spin" 
		},null,-1),(0,e.createElementVNode)("span",null,"\u52A0\u8F7D\u4E2D...",-1)])])):r.value.length===0?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{
			key:1 
		},[(0,e.createCommentVNode)(" \u7A7A\u72B6\u6001 - \u6CA1\u6709\u89D2\u8272 "),y[4]||(y[4]=(0,e.createElementVNode)("div",{
			class:"empty-state" 
		},[(0,e.createElementVNode)("i",{
			class:"fas fa-users" 
		}),(0,e.createElementVNode)("div",{
			class:"empty-title" 
		},"\u6682\u65E0\u89D2\u8272"),(0,e.createElementVNode)("div",{
			class:"empty-desc" 
		},"\u8BF7\u5148\u5728\u89D2\u8272\u5361\u4E2D\u6DFB\u52A0\u89D2\u8272")],-1))],2112)):((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{
			key:2 
		},[(0,e.createCommentVNode)(" \u6B63\u5E38\u663E\u793A "),(0,e.createCommentVNode)(" \u89D2\u8272\u9009\u62E9\u533A "),(0,e.createElementVNode)("div",m0,[y[5]||(y[5]=(0,e.createElementVNode)("div",{
			class:"section-title" 
		},"\u9009\u62E9\u89D2\u8272",-1)),(0,e.createElementVNode)("div",{
			ref_key:"characterListRef",ref:c,class:(0,e.normalizeClass)(["character-list",{
				"is-dragging":A.value 
			}]),onMousedown:S,onMousemove:Z,onMouseup:te,onMouseleave:te 
		},[((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(r.value,M=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:M.id,class:(0,e.normalizeClass)(["character-item",{
				active:n.value?.id===M.id 
			}]),onClick:B=>(T=>{
				n.value=T 
			})(M) 
		},[(0,e.createElementVNode)("div",u0,[(0,e.createElementVNode)("div",{
			class:"character-avatar",style:(0,e.normalizeStyle)({
				backgroundImage:`url(${M.avatar})` 
			}) 
		},null,4),w(M.name)>0?((0,e.openBlock)(),(0,e.createElementBlock)("div",f0,(0,e.toDisplayString)(w(M.name)),1)):(0,e.createCommentVNode)("v-if",!0)]),(0,e.createElementVNode)("div",b0,(0,e.toDisplayString)(M.name),1)],10,g0))),128))],34)]),(0,e.createCommentVNode)(" \u65E5\u8BB0\u5217\u8868 "),n.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",v0,[(0,e.createElementVNode)("div",x0,[(0,e.createElementVNode)("span",null,(0,e.toDisplayString)(n.value.name)+"\u7684\u65E5\u8BB0",1),(0,e.createElementVNode)("span",h0,"\u5171 "+(0,e.toDisplayString)(E.value.length)+" \u7BC7",1)]),E.value.length>0?((0,e.openBlock)(),(0,e.createElementBlock)("div",B0,[((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(E.value,M=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:M.id,class:"diary-item",onClick:B=>K(M) 
		},[(0,e.createElementVNode)("div",k0,[(0,e.createElementVNode)("div",E0,(0,e.toDisplayString)(ce(M.date)),1),(0,e.createElementVNode)("div",w0,(0,e.toDisplayString)(H(M.date)),1)]),(0,e.createElementVNode)("div",F0,[(0,e.createElementVNode)("div",N0,(0,e.toDisplayString)(M.date),1),(0,e.createElementVNode)("div",V0,(0,e.toDisplayString)(M.weather),1),(0,e.createElementVNode)("div",D0,(0,e.toDisplayString)(se(M.content)),1)]),y[6]||(y[6]=(0,e.createElementVNode)("div",{
			class:"diary-arrow" 
		},[(0,e.createElementVNode)("i",{
			class:"fas fa-chevron-right" 
		})],-1))],8,y0))),128))])):((0,e.openBlock)(),(0,e.createElementBlock)("div",S0,[...y[7]||(y[7]=[(0,e.createElementVNode)("span",null,"\u8BE5\u89D2\u8272\u6682\u65E0\u65E5\u8BB0",-1)])]))])):(0,e.createCommentVNode)("v-if",!0),(0,e.createCommentVNode)(" \u5E95\u90E8\u6309\u94AE "),n.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",z0,[(0,e.createElementVNode)("button",{
			class:"view-latest-btn",onClick:le,disabled:l.value 
		},[l.value?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{
			key:0 
		},[y[8]||(y[8]=(0,e.createElementVNode)("i",{
			class:"fas fa-spinner fa-spin" 
		},null,-1)),y[9]||(y[9]=(0,e.createElementVNode)("span",null,"\u751F\u6210\u4E2D...",-1))],64)):((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{
			key:1 
		},[y[10]||(y[10]=(0,e.createElementVNode)("i",{
			class:"fas fa-magic" 
		},null,-1)),y[11]||(y[11]=(0,e.createElementVNode)("span",null,"\u751F\u6210\u6700\u65B0\u65E5\u8BB0",-1))],64))],8,M0)])):(0,e.createCommentVNode)("v-if",!0)],64))],64))])) 
	} 
});
Fe(4947);
const T0=(0,Ye.A)(I0,[["__scopeId","data-v-0076818b"]]);

;/*O3 活绑定暴露（跨模块共享；getter/setter 复刻单脚本作用域语义）*/
try{Object.defineProperty(globalThis,"Qu",{get:()=>Qu,set:v=>Qu=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"T0",{get:()=>T0,set:v=>T0=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"sr",{get:()=>sr,set:v=>sr=v,configurable:true})}catch(__e){}
