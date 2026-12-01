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
					});x.imageUrl=J,Vt({
					url:J,content:String(x.content||"").slice(0,60),prompt:String(j||"") 
				}),await Ta("dynamicHome",t.userName,l.value)||console.warn("[Profile] \u672A\u627E\u5230 dynamicHome \u539F\u697C\u5C42\uFF0C\u751F\u56FE\u7ED3\u679C\u4E0D\u4F1A\u6301\u4E45\u5316"),toastr.success("\u751F\u56FE\u5B8C\u6210") 
				}catch(F){
					console.error("[Profile] \u751F\u56FE\u5931\u8D25:",F),toastr.error("\u751F\u56FE\u5931\u8D25: "+(F instanceof Error?F.message:"\u672A\u77E5\u9519\u8BEF")) 
				}finally{
					ce.value[v]=!1 
				} 
			}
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
				const g=y(j);if(!g)return void toastr.warning("\u6CA1\u6709\u53EF\u4FDD\u5B58\u7684\u56FE\u7247");const F=Vt({
					url:g,content:String(j?.image??"").trim() 
				});F.status==="added"?toastr.success("\u5DF2\u4FDD\u5B58\u5230\u56FE\u5E93"):F.status==="exists"?toastr.info("\u8BE5\u56FE\u7247\u5DF2\u5728\u56FE\u5E93\u4E2D"):toastr.error("\u4FDD\u5B58\u5931\u8D25\uFF1A\u56FE\u7247\u4FE1\u606F\u65E0\u6548") 
			})(f),["stop"]) 
		},[...x[29]||(x[29]=[(0,e.createElementVNode)("i",{
			class:"fas fa-bookmark" 
		},null,-1)])],8,cg)):(0,e.createCommentVNode)("v-if",!0),y(f)?((0,e.openBlock)(),(0,e.createElementBlock)("img",{
			key:2,src:y(f),class:"post-image-real",alt:"post image",onLoad:Y=>((j,g)=>{
				const F=g.target;F&&F.naturalWidth&&F.naturalHeight&&(se.value[j]=`${F.naturalWidth} / ${F.naturalHeight}`) 
			})(D,Y) 
		},null,40,Ag)):((0,e.openBlock)(),(0,e.createElementBlock)("i",dg)),(0,e.createElementVNode)("div",pg,(0,e.toDisplayString)(f.image),1)],14,ig)):f.prompt?((0,e.openBlock)(),(0,e.createElementBlock)("div",Cg,[(0,e.createElementVNode)("button",{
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
		const t=a,n=r,o=(0,e.ref)(""),s=(0,e.ref)(""),i=(0,e.ref)(""),l=(0,e.ref)(""),c=(0,e.ref)("");(0,e.watch)(()=>t.visible,O=>{
			O&&(o.value=String(t.defaultName||"").trim(),s.value="",i.value="",l.value="",c.value="") 
		},{
			immediate:!0 
		});const A=(0,e.computed)(()=>String(o.value||"").trim()&&String(s.value||"").trim()),p=()=>n("update:visible",!1),C=O=>{
			l.value=String(O||"").trim() 
		},E=()=>{
			const O=String(c.value||"").trim();O&&C(O) 
		},$=()=>{
			A.value&&n("confirm",{
				name:String(o.value||"").trim(),nickname:String(s.value||"").trim(),onlineStyle:String(i.value||"").trim(),avatarUrl:String(l.value||"").trim() 
			}) 
		};return(O,w)=>a.visible?((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:0,class:"nf-overlay",onClick:(0,e.withModifiers)(p,["self"]) 
		},[(0,e.createElementVNode)("div",Pg,[(0,e.createElementVNode)("div",{
			class:"nf-header" 
		},[w[5]||(w[5]=(0,e.createElementVNode)("div",{
			class:"nf-title" 
		},"\u6DFB\u52A0\u597D\u53CB",-1)),(0,e.createElementVNode)("button",{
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
		},null,512),[[e.vModelText,i.value]])])]),(0,e.createElementVNode)("div",tu,[(0,e.createElementVNode)("button",{
			class:"nf-btn nf-btn-primary",type:"button",disabled:!A.value,onClick:$ 
		}," \u52A0\u597D\u53CB ",8,au)])])])):(0,e.createCommentVNode)("v-if",!0) 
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
},Xu=(0,e.defineComponent)({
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
		},n=()=>{
			pe.settingsTargetView="characters",pe.activeApp="settings" 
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
		}),$=Te().throttle(()=>{
			pe.activeApp==="chat"&&(pe.chat.activeConversationId||pe.chat.showProfile||c.value||(A.value=(0,Ue.Ns)())) 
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
		};(0,e.onMounted)(()=>{
			pt(),console.info("[Chat] Mounted, chat list count:",pe.chat.chatList.length),l.value=(0,Ue.uk)(),A.value=(0,Ue.Ns)(),eventOn(tavern_events.GENERATION_ENDED,()=>{
				C(),E(),$() 
			}) 
		}),(0,e.watch)(()=>pe.activeApp,(T,N)=>{
			T==="chat"&&N!=="chat"&&(C(),E(),$()) 
		}),(0,e.watch)(()=>pe.chat.activeConversationId,(T,N)=>{
			!T&&N&&(console.info("[Chat] \u8FD4\u56DE\u6D88\u606F\u5217\u8868\uFF0C\u5237\u65B0\u6570\u636E"),pt()) 
		});const te=(0,e.computed)(()=>[...pe.chat.chatList].sort((T,N)=>{
			const P=T.unread>0,U=N.unread>0;return P&&!U?-1:!P&&U?1:T.unread!==N.unread?N.unread-T.unread:N.time.localeCompare(T.time) 
		})),X=(0,e.computed)(()=>[...l.value].sort((T,N)=>T.unread&&!N.unread?-1:!T.unread&&N.unread?1:T.messageId!==N.messageId?N.messageId-T.messageId:N.time.localeCompare(T.time))),K=(0,e.computed)(()=>[...A.value].sort((T,N)=>T.unread&&!N.unread?-1:!T.unread&&N.unread?1:T.messageId!==N.messageId?N.messageId-T.messageId:N.time.localeCompare(T.time))),oe=(0,e.computed)(()=>o.value==="newFriends"?"\u65B0\u670B\u53CB":i.value?"\u5077\u770B":"\u6D88\u606F"),le=(0,e.computed)(()=>(function(){
			const T=pe.chat.activeConversationId;return T&&pe.chat.chatList.find(P=>P.id===T)?.type||null 
		})()),ce=(0,e.computed)(()=>{
			const T=pe.chat.activeConversationId;return T&&pe.chat.chatList.find(N=>N.id===T)||null 
		}),H=(0,e.ref)(!1),se=(0,e.ref)(null),R=(0,e.computed)(()=>{
			const T=String(se.value?.name||"").trim();return T?(0,Ue.ev)(T):"" 
		});function y(T,N,P){
			if(!Array.isArray(T)||T.length===0)return"";const U=String(N||"").split("").reduce((h,d)=>h+d.charCodeAt(0),0)+997*P;return T[Math.abs(U)%T.length]||"" 
		}
		const M=async T=>{
			const N=String(T?.name||"").trim(),P=String(T?.nickname||"").trim(),U=String(T?.onlineStyle||"").trim();if(N&&P)try{
				const h=getVariables({
					type:"character" 
				})||{},d=Te().get(h,"phone_data")||{},b=Array.isArray(d.characters)?d.characters.slice():[];if(b.some(q=>{
					const v=String(q?.name||"").trim(),x=String(q?.nickname||"").trim();return N&&(v===N||x===N)||P&&(v===P||x===P) 
				}))return toastr.warning("\u8BE5\u89D2\u8272\u5DF2\u5728\u8054\u7CFB\u4EBA\u4E2D"),H.value=!1,$(),void pt();const m=Array.isArray(d.backgrounds)?d.backgrounds:[],u=String(T?.avatarUrl||"").trim()||(0,Ue.ev)(N),G=`char_${Date.now().toString(16)}_${Math.random().toString(16).slice(2,8)}`;b.push({
					id:G,name:N,nickname:P,avatar:u,chatBg:y(m,N,0),dynamicBg:y(m,N,1),onlineStyle:U 
				}),Te().set(h,"phone_data",{
					...d,characters:b 
				}),await replaceVariables(h,{
					type:"character" 
				}),toastr.success(`\u5DF2\u6DFB\u52A0 ${N}`),H.value=!1,$(),pt() 
			}catch(h){
				console.error("[Chat] add friend failed:",h),toastr.error("\u6DFB\u52A0\u5931\u8D25\uFF1A\u5199\u5165\u89D2\u8272\u53D8\u91CF\u5931\u8D25\uFF08\u8BF7\u67E5\u770B\u63A7\u5236\u53F0\uFF09") 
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
		},null,-1)])],2)):(0,e.createCommentVNode)("v-if",!0),(0,e.createElementVNode)("button",{
			class:"nav-btn",title:"\u89D2\u8272\u6570\u636E",onClick:n 
		},[...N[5]||(N[5]=[(0,e.createElementVNode)("i",{
			class:"fas fa-ellipsis-h" 
		},null,-1)])])])]),(0,e.createElementVNode)("div",Au,[o.value==="messages"?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{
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
			key:P.id,class:"chat-list-item chat-list-item-static" 
		},[(0,e.createElementVNode)("img",{
			src:P.avatar,class:"chat-avatar" 
		},null,8,Tu),(0,e.createElementVNode)("div",ju,[(0,e.createElementVNode)("div",Yu,[(0,e.createElementVNode)("span",Gu,(0,e.toDisplayString)(P.name),1)]),(0,e.createElementVNode)("div",Uu,(0,e.toDisplayString)(P.preview),1)]),(0,e.createElementVNode)("div",Wu,[(0,e.createElementVNode)("span",Pu,(0,e.toDisplayString)(P.time),1),(0,e.createElementVNode)("button",{
			class:"add-friend-btn",type:"button",onClick:(0,e.withModifiers)(U=>(h=>{
				se.value=h,H.value=!0 
			})(P),["stop"]) 
		},[...N[7]||(N[7]=[(0,e.createElementVNode)("i",{
			class:"fas fa-user-plus" 
		},null,-1),(0,e.createTextVNode)(" \u52A0\u597D\u53CB ",-1)])],8,qu)])]))),128))])):((0,e.openBlock)(),(0,e.createElementBlock)("div",Mu,[...N[6]||(N[6]=[(0,e.createElementVNode)("div",{
			class:"new-friends-empty-title" 
		},"\u6682\u65E0\u65B0\u670B\u53CB",-1),(0,e.createElementVNode)("div",{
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
		},null,-1)),K.value.length?((0,e.openBlock)(),(0,e.createElementBlock)("span",Ou,(0,e.toDisplayString)(K.value.length),1)):(0,e.createCommentVNode)("v-if",!0)]),N[10]||(N[10]=(0,e.createElementVNode)("span",{
			class:"bottom-tab-label" 
		},"\u65B0\u670B\u53CB",-1))],10,Lu)]),(0,e.createVNode)(ou,{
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
const T0=(0,Ye.A)(I0,[["__scopeId","data-v-0076818b"]]),j0={
	class:"dynamic-container" 
},Y0={
	key:0,class:"loading-overlay" 
},G0={
	class:"loading-spinner" 
},U0={
	class:"nav-bar" 
},W0={
	class:"timeline" 
},P0={
	class:"post-header" 
},q0=["onClick"],_0={
	class:"post-info" 
},$0=["onClick"],L0={
	class:"post-time" 
},R0={
	class:"post-content" 
},O0=["onClick"],X0=["disabled","title","onClick"],Q0={
	key:1,class:"fas fa-spinner fa-spin" 
},Z0=["onClick"],H0=["src","onLoad"],J0={
	key:3,class:"fas fa-image image-icon" 
},K0={
	class:"image-caption" 
},ef={
	key:1,class:"post-generate-row" 
},nf=["disabled","onClick"],tf={
	key:0,class:"fas fa-magic" 
},af={
	key:1,class:"fas fa-spinner fa-spin" 
},rf={
	class:"post-actions" 
},of=["onClick"],sf=["onClick"],lf=["onClick"],cf={
	key:2,class:"comments" 
},Af=["onClick"],df={
	class:"comment-bubble" 
},pf={
	class:"comment-main" 
},Cf=["onClick"],mf={
	class:"comment-text" 
},gf=["onClick"],uf=["onClick"],ff={
	key:0,class:"comment-bar" 
},bf={
	class:"comment-bar-header" 
},vf={
	class:"comment-bar-title" 
},xf={
	key:0,class:"comment-replying" 
},hf={
	class:"comment-replying-text" 
},Bf={
	class:"comment-bar-body" 
},yf=["disabled"],kf={
	key:0,class:"fas fa-paper-plane" 
},Ef={
	key:1,class:"fas fa-spinner fa-spin" 
},wf={
	key:0,class:"bottom-nav" 
},Ff={
	class:"post-modal" 
},Nf={
	class:"post-modal-body" 
},Vf={
	class:"post-image-section" 
},Df={
	class:"post-image-header" 
},Sf={
	key:0,class:"post-image-selected" 
},zf=["src"],Mf={
	class:"post-image-selected-meta" 
},If={
	class:"post-image-selected-caption" 
},Tf={
	key:1,class:"post-gallery-grid" 
},jf={
	key:0,class:"post-gallery-empty" 
},Yf=["onClick"],Gf=["src"],Uf={
	key:0,class:"post-gallery-caption" 
},Wf={
	class:"post-modal-footer" 
},Pf=["disabled"],qf={
	key:0,class:"fas fa-spinner fa-spin" 
},_f={
	key:1 
},$f=(0,e.defineComponent)({
	__name:"index",setup(a){
		const r={
			posts:[] 
		},t={
			user:{
				name:"\u7528\u6237",avatar:"" 
			} 
		},n=(()=>{
			try{
				const Be=getVariables({
					type:"character" 
				}),ge=Te().get(Be,"phone_data");if(ge?.user)return ge.user 
			}catch(Be){
				console.warn("[Dynamic] \u65E0\u6CD5\u4ECE\u89D2\u8272\u53D8\u91CF\u52A0\u8F7D\u7528\u6237\u6570\u636E:",Be) 
			}
			return null 
		})(),o=(0,e.computed)(()=>n||t.user||{
			name:"\u6211",avatar:"https://files.catbox.moe/arh2ub.JPG" 
		}),s=(0,e.computed)(()=>Le.data?Le.data:r),i=(0,e.ref)([]);function l(){
			const Be=(function(ve){
				const Ve=[];try{
					const ae=getLastMessageId();if(ae<0)return Ve;const W=(0,Cn.Q)().historyReadCount,L=W===0?0:Math.max(0,ae-W+1),k=getChatMessages(`${L}-${ae}`);if(!k||k.length===0)return Ve;const ee=new RegExp(`<phone_module\\b[^>]*\\btype="${ve}"[^>]*>([\\s\\S]*?)</phone_module>`,"g");for(let ie=k.length-1;ie>=0;ie--){
						const V=k[ie],Ae=String(V.message||""),ye=Array.from(Ae.matchAll(ee));if(!ye.length)continue;const xe=ve==="dynamic";for(let ke=ye.length-1;ke>=0;ke--){
							const ze=ye[ke];try{
								const ue=String(ze?.[1]||"").trim();if(!ue)continue;const me=Qe().parse(ue);if(Ve.push({
									data:me,messageId:V.message_id 
								}),!xe)break 
							}catch(ue){
								console.warn(`[History] ${ve} - \u89E3\u6790\u697C\u5C42 ${V.message_id} \u6570\u636E\u5931\u8D25:`,ue) 
							} 
						} 
					}
					return console.info(`[History] ${ve} - \u4ECE\u5386\u53F2\u4E2D\u8BFB\u53D6\u5230 ${Ve.length} \u6761\u6570\u636E`),Ve 
				}catch(ae){
					return console.error(`[History] ${ve} - \u8BFB\u53D6\u6240\u6709\u5386\u53F2\u5931\u8D25:`,ae),Ve 
				} 
			})("dynamic").slice(1),ge=[];for(const{
				data:ve,messageId:Ve 
			}of Be){
				if(!ve?.posts||!Array.isArray(ve.posts))continue;const ae=ve.date||"";for(const W of ve.posts)ge.push({
					...W,time:ae||W.time||"\u5386\u53F2\u52A8\u6001",isHistory:!0 
				}) 
			}
			i.value=ge,__phoneCollectPostImages(ge),console.info("[Dynamic] \u52A0\u8F7D\u5386\u53F2\u52A8\u6001:",ge.length,"\u6761") 
		}(0,e.onMounted)(()=>{
			console.info("[Dynamic] onMounted \u89E6\u53D1"),console.info("[Dynamic] dynamicState.loaded:",Le.loaded),console.info("[Dynamic] dynamicState.isLoading:",Le.isLoading),l(),Le.loaded||Le.isLoading?console.info("[Dynamic] \u8DF3\u8FC7\u52A0\u8F7D\uFF08\u5DF2\u52A0\u8F7D\u6216\u6B63\u5728\u52A0\u8F7D\uFF09"):(console.info("[Dynamic] \u5F00\u59CB\u8C03\u7528 loadDynamicDataFromAi"),Ra()) 
		}),(0,e.watch)(()=>Le.data,Be=>{
			Be&&(0,We.uH)(Be) 
		},{
			immediate:!0 
		}),(0,e.watch)(()=>Le.loaded,Be=>{
			Be&&l() 
		});const c=(0,e.ref)(!1),A=(0,e.ref)(""),p=(0,e.ref)(""),C=(0,e.ref)(!1),E=(0,e.ref)(""),$=(0,e.ref)(""),O=(0,e.ref)(!1),w=(0,e.ref)([]),S=(0,e.ref)(!1),Z=(0,e.ref)(null),te={
			\u6797\u82E5\u66E6:"https://files.catbox.moe/flrjca.JPG",\u6A31\u7530\u7ED8\u7F8E:"https://files.catbox.moe/etauns.JPG",\u83AB\u96EA\u6F9C:"https://files.catbox.moe/0o4xd1.JPG" 
		},X=["https://files.catbox.moe/arh2ub.JPG","https://files.catbox.moe/7eb3q3.JPG","https://files.catbox.moe/o5ana8.JPG","https://files.catbox.moe/0ihdnf.JPG","https://files.catbox.moe/8zru9e.JPG","https://files.catbox.moe/n4uy3d.JPG"],K=["\u521A\u521A","1\u5C0F\u65F6\u524D","2\u5C0F\u65F6\u524D","3\u5C0F\u65F6\u524D","5\u5C0F\u65F6\u524D","\u6628\u5929"],oe=(0,e.ref)(new Map),le=(0,e.ref)({}),ce=(0,e.ref)({}),H=(0,e.computed)(()=>{
			const Be=(s.value.posts||[]).map((ve,Ve)=>{
				const ae=oe.value.get(Ve)||{
					liked:!1,shared:!1,showCaption:!1 
				};return{
					...ve,liked:ae.liked,shared:ae.shared,showCaption:ae.showCaption,time:ve.time||K[Ve]||"\u6628\u5929",_originalLikes:ve.likes,_originalShares:ve.shares,likes:ve.likes+(ae.liked?1:0),shares:ve.shares+(ae.shared?1:0),isHistory:!1,_originalIndex:Ve 
				} 
			}),ge=i.value.map((ve,Ve)=>{
				const ae=Be.length+Ve,W=oe.value.get(ae)||{
					liked:!1,shared:!1,showCaption:!1 
				};return{
					...ve,liked:W.liked,shared:W.shared,showCaption:W.showCaption,_originalLikes:ve.likes,_originalShares:ve.shares,likes:ve.likes+(W.liked?1:0),shares:ve.shares+(W.shared?1:0),_originalIndex:ae 
				} 
			});return[...Be,...ge] 
		}),se=Be=>!!le.value[Be],R=Be=>String(Be?.name??Be?.user??Be?.author??"").trim(),y=(0,e.ref)(null),M=(0,e.ref)(""),B=(0,e.ref)(!1),T=(0,e.ref)(null),N=(0,e.ref)(null),P=(0,e.computed)(()=>y.value!==null),U=(0,e.computed)(()=>{
			const Be=y.value,ge=Le.data;return Be!==null&&ge&&Array.isArray(ge.posts)&&ge.posts[Be]||null 
		}),h=(0,e.computed)(()=>{
			const Be=U.value;return Be?D(String(Be.name||""),!!Be.isMyPost):"" 
		}),d=async Be=>{
			if(Be?.isHistory)return void toastr.info("\u5386\u53F2\u52A8\u6001\u6682\u4E0D\u652F\u6301\u56DE\u590D");const ge=typeof Be?._originalIndex=="number"?Be._originalIndex:null;ge!==null&&(y.value=ge,M.value="",T.value=null,await(0,e.nextTick)(),N.value?.focus?.()) 
		},b=()=>{
			y.value=null,M.value="",T.value=null 
		},m=()=>{
			T.value=null,M.value="",(0,e.nextTick)(()=>N.value?.focus?.()) 
		},u=async()=>{
			if(B.value)return;const Be=y.value,ge=M.value.trim();if(Be===null||!ge)return;const ve=Le.data;if(ve&&Array.isArray(ve.posts)&&ve.posts[Be]){
				B.value=!0;try{
					const{
						generateDynamicReplyFromAi:Ve,loadApiConfigForView:ae 
					}=await Promise.resolve().then(Fe.bind(Fe,112)),W=ae("dynamicReply");if(!W.url||!W.key||!W.model)return void toastr.error("\u8BF7\u5148\u5728\u8BBE\u7F6E\u4E2D\u914D\u7F6E API\uFF08\u52A8\u6001\u56DE\u590D\uFF09");const L=ve.posts[Be],k=Array.isArray(L.comments)?L.comments:[],ee=(()=>{
						const xe=o.value;return String(xe?.nickname||xe?.name||"\u7528\u6237").trim()||"\u7528\u6237" 
					})(),ie={
						name:ee,c:ge 
					},V=[...k,ie];L.comments=V,L.commentCount=(Number(L.commentCount)||k.length)+1,Le.data={
						...ve,posts:[...ve.posts] 
					},await dt("dynamic",ve)||await fn("dynamic",ve);const Ae=await Ve({
						currentPage:"\u52A8\u6001",post:{
							author:D(String(L.name||""),!!L.isMyPost)||ee,content:String(L.content||"").trim(),comments:V 
						},userComment:{
							content:ge 
						} 
					});if(!Ae.success||!Ae.data)return toastr.error(Ae.error||"\u751F\u6210\u540E\u7EED\u8BC4\u8BBA\u5931\u8D25"),void b();const ye=Array.isArray(Ae.data.comments)?Ae.data.comments:[];ye.length>0&&(L.comments=[...V,...ye],L.commentCount=(Number(L.commentCount)||V.length)+ye.length,Le.data={
						...ve,posts:[...ve.posts] 
					},await dt("dynamic",ve)||await fn("dynamic",ve)),b() 
				}catch(Ve){
					toastr.error(Ve instanceof Error?Ve.message:"\u53D1\u8868\u8BC4\u8BBA\u65F6\u53D1\u751F\u9519\u8BEF"),b() 
				}finally{
					B.value=!1 
				} 
			}else toastr.error("\u52A8\u6001\u6570\u636E\u672A\u52A0\u8F7D\uFF0C\u65E0\u6CD5\u53D1\u8868\u8BC4\u8BBA") 
		},G=Be=>{
			const ge=ce.value[Be];return ge?{
				"--post-image-aspect":ge 
			}:{} 
		},q=Be=>{
			const __u=String(Be?.imageUrl||"").trim();let ge=__u; if(!ge){
				const __t=String(Be?.image||"").trim();if(/^(https?:|data:|blob:|tauri:|\/|\.\/)/i.test(__t)||/\.(png|jpe?g|gif|webp|avif|bmp|svg)(\?|#|$)/i.test(__t))ge=__t 
			}
			if(!ge)return""; if(/^(https?:|data:|blob:)/i.test(ge))return ge; if(/^(tauri|asset|file):/i.test(ge)||ge[0]==="/"||ge.slice(0,2)==="./")return(globalThis.__phoneAbsUrl||(z=>z))(ge); return"" 
		},v=async Be=>{
			if(se(Be))return;const ge=Le.data;if(!ge||!Array.isArray(ge.posts))return void toastr.error("\u52A8\u6001\u6570\u636E\u672A\u52A0\u8F7D\uFF0C\u65E0\u6CD5\u751F\u56FE");const ve=ge.posts?.[Be];if(!ve)return;if(!ve.prompt)return void toastr.warning("\u8BE5\u52A8\u6001\u6CA1\u6709 prompt\uFF0C\u65E0\u6CD5\u751F\u56FE");const pre=(0,Fn.IG.prepare)("dynamic",ve.prompt);if(!pre.ok)return void toastr.warning(pre.error);const L=pre.promptText;{
				le.value[Be]=!0;try{
					const{
						imageUrl:ie 
					}=await(0,Fn.IG.run)(pre,{
						uploadCharacterName:String(ve.name||"") 
					});ve.imageUrl=ie,Vt({
						url:ie,content:String(ve.content||"").slice(0,60),prompt:String(L||"") 
					}),await dt("dynamic",ge)||console.warn("[Dynamic] \u672A\u627E\u5230 dynamic \u539F\u697C\u5C42\uFF0C\u751F\u56FE\u7ED3\u679C\u4E0D\u4F1A\u6301\u4E45\u5316"),toastr.success("\u751F\u56FE\u5B8C\u6210") 
				}catch(ee){
					console.error("[Dynamic] \u751F\u56FE\u5931\u8D25:",ee),toastr.error("\u751F\u56FE\u5931\u8D25: "+(ee instanceof Error?ee.message:"\u672A\u77E5\u9519\u8BEF")) 
				}finally{
					le.value[Be]=!1 
				} 
			}
		},x=(0,e.ref)(!1),f=(Be,ge)=>{
			if(ge)return o.value.avatar;const ve=(0,Ue.wH)(Be);if(ve)return ve;if(te[Be])return te[Be];const Ve=Be.charCodeAt(0)%X.length;return X[Ve] 
		},D=(Be,ge)=>ge?o.value.name||"\u6211":(0,Ue.FI)(Be),Y=()=>{
			pe.activeApp="home" 
		},j=Be=>{
			const ge=(0,Ue.KI)(Be);A.value=ge,p.value=f(ge),c.value=!0 
		},g=()=>{
			c.value=!1,A.value="",p.value="" 
		},F=async()=>{
			x.value=!0,Le.loaded=!1,oe.value.clear(),await Ra(!0),x.value=!1 
		},J=()=>{
			C.value=!1,E.value="",$.value="",S.value=!1,Z.value=null 
		},re=async()=>{
			if(E.value.trim()&&!O.value){
				O.value=!0;try{
					const{
						postUserDynamic:Be 
					}=await Promise.resolve().then(Fe.bind(Fe,112)),ge=String(Z.value?.url||"").trim()||null,ve=String(Z.value?.content||"").trim()||null,Ve=String($.value||"").trim()||ve,ae=await Be(E.value.trim(),Ve,s.value.posts||[],{
						imageUrl:ge 
					});ae.success&&ae.data?(Le.data=ae.data,oe.value.clear(),await fn("dynamic",ae.data),J()):Le.error=ae.error||"\u53D1\u5E03\u5931\u8D25" 
				}catch(Be){
					Le.error=Be instanceof Error?Be.message:"\u53D1\u5E03\u65F6\u53D1\u751F\u9519\u8BEF" 
				}finally{
					O.value=!1 
				} 
			} 
		};(0,e.watch)(C,Be=>{
			Be?(w.value=ia(),S.value=!1):(S.value=!1,Z.value=null) 
		});const Ce=()=>{
			S.value||(w.value=ia()),S.value=!S.value 
		},Ee=()=>{
			Z.value=null 
		},__lpPick=()=>{
			if(__lpPick._b)return;const __i=document.createElement("input");__i.type="file";__i.accept="image/*";__i.style.display="none";try{
				document.body.appendChild(__i);
			}catch{}
			__i.onchange=async()=>{
				const __f=__i.files&&__i.files[0];__i.value="";if(!__f)return;__lpPick._b=1;try{
					const __du=await new Promise((rs,rj)=>{
						const rd=new FileReader;rd.onload=()=>rs(rd.result);rd.onerror=rj;rd.readAsDataURL(__f) 
					});const __u=await(0,tt.uploadImageDataUrlToSillyTavern)(__du,{
						characterName:"dynamic" 
					});Z.value={
						url:__u,content:"" 
					};S.value=!1;toastr&&toastr.success&&toastr.success("\u56FE\u7247\u5DF2\u4E0A\u4F20"); 
				}catch(__e){
					toastr&&toastr.error&&toastr.error("\u4E0A\u4F20\u5931\u8D25: "+(__e&&__e.message||__e)); 
				}finally{
					__lpPick._b=0; 
				} 
			};__i.click(); 
		},fe=Be=>H.value.findIndex(ge=>ge.content===Be.content&&ge.name===Be.name),ne=Be=>{
			const ge=q(Be);ge?I(ge):(ve=>{
				const Ve=fe(ve);if(Ve===-1)return;const ae=oe.value.get(Ve)||{
					liked:!1,shared:!1,showCaption:!1 
				};oe.value.set(Ve,{
					...ae,showCaption:!ae.showCaption 
				}),oe.value=new Map(oe.value) 
			})(Be) 
		},I=Be=>{
			Ft(Be) 
		},Q=()=>{
			Le.error=null 
		},be=(0,e.computed)(()=>B.value?"\u6B63\u5728\u751F\u6210\u8BC4\u8BBA...":"\u6B63\u5728\u83B7\u53D6\u52A8\u6001\u6570\u636E..."),Se=()=>{
			if((0,kn.lP)(),B.value)return B.value=!1,void b();Le.isLoading=!1,pe.activeApp="home" 
		};return(Be,ge)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",j0,[(0,e.createCommentVNode)(" \u52A0\u8F7D\u72B6\u6001\u906E\u7F69 "),(0,e.createVNode)(e.Transition,{
			name:"fade" 
		},{
			default:(0,e.withCtx)(()=>[(0,e.unref)(Le).isLoading||B.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",Y0,[(0,e.createElementVNode)("div",G0,[ge[5]||(ge[5]=(0,e.createElementVNode)("i",{
				class:"fas fa-spinner fa-spin" 
			},null,-1)),(0,e.createElementVNode)("span",null,(0,e.toDisplayString)(be.value),1),(0,e.createElementVNode)("button",{
				class:"abort-btn",onClick:Se 
			},[...ge[4]||(ge[4]=[(0,e.createElementVNode)("i",{
				class:"fas fa-stop" 
			},null,-1),(0,e.createElementVNode)("span",null,"\u7EC8\u6B62\u751F\u6210",-1)])])])])):(0,e.createCommentVNode)("v-if",!0)]),_:1 
		}),(0,e.createCommentVNode)(" \u9519\u8BEF\u63D0\u793A "),(0,e.createVNode)(e.Transition,{
			name:"slide-down" 
		},{
			default:(0,e.withCtx)(()=>[(0,e.unref)(Le).error?((0,e.openBlock)(),(0,e.createElementBlock)("div",{
				key:0,class:"error-toast",onClick:Q 
			},[ge[6]||(ge[6]=(0,e.createElementVNode)("i",{
				class:"fas fa-exclamation-triangle" 
			},null,-1)),(0,e.createElementVNode)("span",null,(0,e.toDisplayString)((0,e.unref)(Le).error),1),ge[7]||(ge[7]=(0,e.createElementVNode)("button",{
				class:"error-close" 
			},[(0,e.createElementVNode)("i",{
				class:"fas fa-times" 
			})],-1))])):(0,e.createCommentVNode)("v-if",!0)]),_:1 
		}),(0,e.createCommentVNode)(" \u4E2A\u4EBA\u52A8\u6001\u4E3B\u9875 "),c.value?((0,e.openBlock)(),(0,e.createBlock)(sr,{
			key:0,"user-name":A.value,"avatar-url":p.value,onBack:g 
		},null,8,["user-name","avatar-url"])):((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{
			key:1 
		},[(0,e.createCommentVNode)(" \u52A8\u6001\u5217\u8868\u9875\u9762 "),(0,e.createCommentVNode)(" \u9876\u90E8\u5BFC\u822A\u680F "),(0,e.createElementVNode)("div",U0,[(0,e.createElementVNode)("div",{
			class:"nav-back",onClick:Y 
		},[...ge[8]||(ge[8]=[(0,e.createElementVNode)("i",{
			class:"fas fa-chevron-left" 
		},null,-1)])]),ge[9]||(ge[9]=(0,e.createElementVNode)("div",{
			class:"nav-logo" 
		},"\u52A8\u6001",-1)),(0,e.createElementVNode)("div",{
			class:"nav-refresh",onClick:F 
		},[(0,e.createElementVNode)("i",{
			class:(0,e.normalizeClass)(["fas fa-sync-alt",{
				"fa-spin":x.value 
			}]) 
		},null,2)])]),(0,e.createCommentVNode)(" \u52A8\u6001\u5217\u8868 "),(0,e.createElementVNode)("div",W0,[((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(H.value,(ve,Ve)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:Ve,class:(0,e.normalizeClass)(["post",{
				"my-post":ve.isMyPost 
			}]) 
		},[(0,e.createCommentVNode)(" \u5E16\u5B50\u5934\u90E8 "),(0,e.createElementVNode)("div",P0,[(0,e.createElementVNode)("div",{
			class:"post-avatar",style:(0,e.normalizeStyle)({
				backgroundImage:`url(${f(ve.name,ve.isMyPost)})` 
			}),onClick:ae=>!ve.isMyPost&&j(ve.name) 
		},null,12,q0),(0,e.createElementVNode)("div",_0,[(0,e.createElementVNode)("div",{
			class:"post-name",onClick:ae=>!ve.isMyPost&&j(ve.name) 
		},(0,e.toDisplayString)(D(ve.name,ve.isMyPost)),9,$0),(0,e.createElementVNode)("div",L0,(0,e.toDisplayString)(ve.time||"\u521A\u521A"),1)]),ge[10]||(ge[10]=(0,e.createElementVNode)("div",{
			class:"post-more" 
		},[(0,e.createElementVNode)("i",{
			class:"fas fa-ellipsis-h" 
		})],-1))]),(0,e.createCommentVNode)(" \u5E16\u5B50\u5185\u5BB9 "),(0,e.createElementVNode)("div",R0,(0,e.toDisplayString)(ve.content),1),(0,e.createCommentVNode)(" \u5E16\u5B50\u56FE\u7247\uFF08\u7EAF\u906E\u7F69+\u6587\u5B57\u6A21\u62DF\uFF09 "),ve.image||ve.imageUrl?((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:0,class:(0,e.normalizeClass)(["post-image",{
				"show-caption":ve.showCaption,"has-real-image":!!q(ve) 
			}]),style:(0,e.normalizeStyle)(G(Ve)),onClick:ae=>ne(ve) 
		},[ve.prompt?((0,e.openBlock)(),(0,e.createElementBlock)("button",{
			key:0,class:"post-image-generate-btn",disabled:se(Ve),title:q(ve)?"\u91CD\u65B0\u751F\u6210\u914D\u56FE":"\u751F\u6210\u914D\u56FE",onClick:(0,e.withModifiers)(ae=>v(Ve),["stop"]) 
		},[se(Ve)?((0,e.openBlock)(),(0,e.createElementBlock)("i",Q0)):((0,e.openBlock)(),(0,e.createElementBlock)("i",{
			key:0,class:(0,e.normalizeClass)(q(ve)?"fas fa-redo":"fas fa-magic") 
		},null,2))],8,X0)):(0,e.createCommentVNode)("v-if",!0),q(ve)?((0,e.openBlock)(),(0,e.createElementBlock)("button",{
			key:1,class:"post-image-save-btn",title:"\u4FDD\u5B58\u5230\u56FE\u5E93",onClick:(0,e.withModifiers)(ae=>(W=>{
				const L=q(W);if(!L)return void toastr.warning("\u6CA1\u6709\u53EF\u4FDD\u5B58\u7684\u56FE\u7247");const k=Vt({
					url:L,content:String(W?.image??"").trim() 
				});k.status==="added"?toastr.success("\u5DF2\u4FDD\u5B58\u5230\u56FE\u5E93"):k.status==="exists"?toastr.info("\u8BE5\u56FE\u7247\u5DF2\u5728\u56FE\u5E93\u4E2D"):toastr.error("\u4FDD\u5B58\u5931\u8D25\uFF1A\u56FE\u7247\u4FE1\u606F\u65E0\u6548") 
			})(ve),["stop"]) 
		},[...ge[11]||(ge[11]=[(0,e.createElementVNode)("i",{
			class:"fas fa-bookmark" 
		},null,-1)])],8,Z0)):(0,e.createCommentVNode)("v-if",!0),q(ve)?((0,e.openBlock)(),(0,e.createElementBlock)("img",{
			key:2,src:q(ve),class:"post-image-real",alt:"post image",onLoad:ae=>((W,L)=>{
				const k=L.target;k&&k.naturalWidth&&k.naturalHeight&&(ce.value[W]=`${k.naturalWidth} / ${k.naturalHeight}`) 
			})(Ve,ae) 
		},null,40,H0)):((0,e.openBlock)(),(0,e.createElementBlock)("i",J0)),(0,e.createElementVNode)("div",K0,(0,e.toDisplayString)(ve.image),1)],14,O0)):ve.prompt?((0,e.openBlock)(),(0,e.createElementBlock)("div",ef,[(0,e.createElementVNode)("button",{
			class:"post-generate-btn",disabled:se(Ve),onClick:(0,e.withModifiers)(ae=>v(Ve),["stop"]) 
		},[se(Ve)?((0,e.openBlock)(),(0,e.createElementBlock)("i",af)):((0,e.openBlock)(),(0,e.createElementBlock)("i",tf)),(0,e.createElementVNode)("span",null,(0,e.toDisplayString)(se(Ve)?"\u751F\u6210\u4E2D...":"\u751F\u6210\u914D\u56FE"),1)],8,nf)])):(0,e.createCommentVNode)("v-if",!0),(0,e.createCommentVNode)(" \u4E92\u52A8\u6309\u94AE "),(0,e.createElementVNode)("div",rf,[(0,e.createElementVNode)("div",{
			class:(0,e.normalizeClass)(["post-action",{
				liked:ve.liked 
			}]),onClick:ae=>(W=>{
				const L=fe(W);if(L===-1)return;const k=oe.value.get(L)||{
					liked:!1,shared:!1,showCaption:!1 
				};oe.value.set(L,{
					...k,liked:!k.liked 
				}),oe.value=new Map(oe.value) 
			})(ve) 
		},[ge[12]||(ge[12]=(0,e.createElementVNode)("i",{
			class:"fas fa-heart" 
		},null,-1)),(0,e.createElementVNode)("span",null,(0,e.toDisplayString)(ve.likes),1)],10,of),(0,e.createElementVNode)("div",{
			class:(0,e.normalizeClass)(["post-action",{
				shared:ve.shared 
			}]),onClick:ae=>(W=>{
				const L=fe(W);if(L===-1)return;const k=oe.value.get(L)||{
					liked:!1,shared:!1,showCaption:!1 
				};oe.value.set(L,{
					...k,shared:!k.shared 
				}),oe.value=new Map(oe.value) 
			})(ve) 
		},[ge[13]||(ge[13]=(0,e.createElementVNode)("i",{
			class:"fas fa-retweet" 
		},null,-1)),(0,e.createElementVNode)("span",null,(0,e.toDisplayString)(ve.shares),1)],10,sf),(0,e.createElementVNode)("div",{
			class:(0,e.normalizeClass)(["post-action",{
				active:!ve.isHistory&&y.value===ve._originalIndex 
			}]),onClick:ae=>d(ve) 
		},[ge[14]||(ge[14]=(0,e.createElementVNode)("i",{
			class:"fas fa-comment" 
		},null,-1)),(0,e.createElementVNode)("span",null,(0,e.toDisplayString)(ve.commentCount),1)],10,lf),ge[15]||(ge[15]=(0,e.createElementVNode)("div",{
			class:"post-action" 
		},[(0,e.createElementVNode)("i",{
			class:"fas fa-bookmark" 
		})],-1))]),(0,e.createCommentVNode)(" \u8BC4\u8BBA\u533A "),ve.comments&&ve.comments.length>0?((0,e.openBlock)(),(0,e.createElementBlock)("div",cf,[((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(ve.comments||[],(ae,W)=>{
			return(0,e.openBlock)(),(0,e.createElementBlock)("div",{
				key:`${ae?.name||""}_${W}`,class:"comment" 
			},[(0,e.createElementVNode)("div",{
				class:"comment-avatar",style:(0,e.normalizeStyle)({
					backgroundImage:`url(${f(R(ae))})` 
				}),onClick:k=>j(R(ae)) 
			},null,12,Af),(0,e.createElementVNode)("div",df,[(0,e.createElementVNode)("div",pf,[(0,e.createElementVNode)("span",{
				class:"comment-name",onClick:k=>j(R(ae)) 
			},(0,e.toDisplayString)(D(R(ae))),9,Cf),(0,e.createElementVNode)("span",mf,(0,e.toDisplayString)((L=ae,String(L?.c??L?.content??L?.text??"").trim())),1)]),ve.isHistory?(0,e.createCommentVNode)("v-if",!0):((0,e.openBlock)(),(0,e.createElementBlock)("button",{
				key:0,class:"comment-reply-btn",title:"\u56DE\u590D",onClick:(0,e.withModifiers)(k=>(async(ee,ie)=>{
					if(ee?.isHistory)return;const V=typeof ee?._originalIndex=="number"?ee._originalIndex:null;if(V===null)return;const Ae=D(R(ie));y.value=V,T.value=Ae||null,M.value=Ae?`@${Ae} `:"",await(0,e.nextTick)(),N.value?.focus?.() 
				})(ve,ae),["stop"]) 
			},[...ge[16]||(ge[16]=[(0,e.createElementVNode)("i",{
				class:"fas fa-reply" 
			},null,-1),(0,e.createElementVNode)("span",null,"\u56DE\u590D",-1)])],8,gf))])]);var L 
		}),128)),ve.isHistory?(0,e.createCommentVNode)("v-if",!0):((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:0,class:"more-comments",onClick:ae=>d(ve) 
		}," \u5199\u8BC4\u8BBA... ",8,uf))])):(0,e.createCommentVNode)("v-if",!0)],2))),128))]),(0,e.createCommentVNode)(" \u8BC4\u8BBA\u8F93\u5165\u680F\uFF08\u751F\u6210\u540E\u7EED\u8BC4\u8BBA\uFF09 "),(0,e.createVNode)(e.Transition,{
			name:"slide-up" 
		},{
			default:(0,e.withCtx)(()=>[P.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",ff,[(0,e.createElementVNode)("div",bf,[(0,e.createElementVNode)("div",vf," \u8BC4\u8BBA\uFF1A"+(0,e.toDisplayString)(h.value||"\u52A8\u6001"),1),(0,e.createElementVNode)("button",{
				class:"comment-bar-close",type:"button",onClick:b 
			},[...ge[17]||(ge[17]=[(0,e.createElementVNode)("i",{
				class:"fas fa-times" 
			},null,-1)])])]),T.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",xf,[(0,e.createElementVNode)("span",hf,"\u56DE\u590D @"+(0,e.toDisplayString)(T.value),1),(0,e.createElementVNode)("button",{
				class:"comment-replying-cancel",type:"button",onClick:m 
			}," \u53D6\u6D88 ")])):(0,e.createCommentVNode)("v-if",!0),(0,e.createElementVNode)("div",Bf,[(0,e.withDirectives)((0,e.createElementVNode)("textarea",{
				ref_key:"commentInputRef",ref:N,"onUpdate:modelValue":ge[0]||(ge[0]=ve=>M.value=ve),class:"comment-bar-input",placeholder:"\u5199\u8BC4\u8BBA\u2026",rows:"1" 
			},null,512),[[e.vModelText,M.value]]),(0,e.createElementVNode)("button",{
				class:"comment-bar-send",type:"button",disabled:B.value||!M.value.trim(),onClick:u 
			},[B.value?((0,e.openBlock)(),(0,e.createElementBlock)("i",Ef)):((0,e.openBlock)(),(0,e.createElementBlock)("i",kf))],8,yf)])])):(0,e.createCommentVNode)("v-if",!0)]),_:1 
		}),(0,e.createCommentVNode)(" \u5E95\u90E8\u5BFC\u822A "),P.value?(0,e.createCommentVNode)("v-if",!0):((0,e.openBlock)(),(0,e.createElementBlock)("div",wf,[ge[20]||(ge[20]=(0,e.createElementVNode)("div",{
			class:"bottom-nav-item active" 
		},[(0,e.createElementVNode)("i",{
			class:"fas fa-home" 
		}),(0,e.createElementVNode)("span",null,"\u9996\u9875")],-1)),ge[21]||(ge[21]=(0,e.createElementVNode)("div",{
			class:"bottom-nav-item" 
		},[(0,e.createElementVNode)("i",{
			class:"fas fa-search" 
		}),(0,e.createElementVNode)("span",null,"\u53D1\u73B0")],-1)),(0,e.createElementVNode)("div",{
			class:"bottom-nav-item add-btn",onClick:ge[1]||(ge[1]=ve=>C.value=!0) 
		},[...ge[18]||(ge[18]=[(0,e.createElementVNode)("i",{
			class:"fas fa-plus" 
		},null,-1)])]),ge[22]||(ge[22]=(0,e.createElementVNode)("div",{
			class:"bottom-nav-item" 
		},[(0,e.createElementVNode)("i",{
			class:"fas fa-bell" 
		}),(0,e.createElementVNode)("span",null,"\u901A\u77E5")],-1)),(0,e.createElementVNode)("div",{
			class:"bottom-nav-item",onClick:Y 
		},[...ge[19]||(ge[19]=[(0,e.createElementVNode)("i",{
			class:"fas fa-user" 
		},null,-1),(0,e.createElementVNode)("span",null,"\u6211\u7684",-1)])])])),(0,e.createCommentVNode)(" \u53D1\u5E03\u52A8\u6001\u5F39\u7A97 "),(0,e.createVNode)(e.Transition,{
			name:"fade" 
		},{
			default:(0,e.withCtx)(()=>[C.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",{
				key:0,class:"post-modal-overlay",onClick:(0,e.withModifiers)(J,["self"]) 
			},[(0,e.createElementVNode)("div",Ff,[(0,e.createElementVNode)("div",{
				class:"post-modal-header" 
			},[ge[24]||(ge[24]=(0,e.createElementVNode)("span",{
				class:"post-modal-title" 
			},"\u53D1\u5E03\u52A8\u6001",-1)),(0,e.createElementVNode)("button",{
				class:"post-modal-close",onClick:J 
			},[...ge[23]||(ge[23]=[(0,e.createElementVNode)("i",{
				class:"fas fa-times" 
			},null,-1)])])]),(0,e.createElementVNode)("div",Nf,[(0,e.withDirectives)((0,e.createElementVNode)("textarea",{
				"onUpdate:modelValue":ge[2]||(ge[2]=ve=>E.value=ve),class:"post-input",placeholder:"\u5206\u4EAB\u4F60\u7684\u60F3\u6CD5...",rows:"4" 
			},null,512),[[e.vModelText,E.value]]),(0,e.createElementVNode)("div",Vf,[(0,e.createElementVNode)("div",Df,[ge[26]||(ge[26]=(0,e.createElementVNode)("div",{
				class:"post-image-title" 
			},"\u914D\u56FE\uFF08\u53EF\u9009\uFF09",-1)),(0,e.createElementVNode)("div",{
				class:"post-image-actions" 
			},[(0,e.createElementVNode)("button",{
				class:"post-image-pick-btn",type:"button",title:"\u5F9E\u5716\u5EAB\u9078\u64C7",onClick:Ce 
			},[ge[25]||(ge[25]=(0,e.createElementVNode)("i",{
				class:"fas fa-images" 
			},null,-1))]),(0,e.createElementVNode)("button",{
				class:"post-image-pick-btn",type:"button",title:"\u672C\u5730\u4E0A\u50B3",onClick:__lpPick 
			},[(0,e.createElementVNode)("i",{
				class:"fas fa-upload" 
			})])])]),Z.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",Sf,[(0,e.createElementVNode)("img",{
				src:Z.value.url,class:"post-image-thumb",alt:"selected",draggable:"false" 
			},null,8,zf),(0,e.createElementVNode)("div",Mf,[(0,e.createElementVNode)("div",If,(0,e.toDisplayString)(Z.value.content||"\uFF08\u65E0\u63CF\u8FF0\uFF09"),1),(0,e.createElementVNode)("button",{
				class:"post-image-remove-btn",type:"button",onClick:Ee 
			},"\u79FB\u9664")])])):(0,e.createCommentVNode)("v-if",!0),S.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",Tf,[w.value.length===0?((0,e.openBlock)(),(0,e.createElementBlock)("div",jf," \u6682\u65E0\u56FE\u7247\uFF08\u53EF\u5728\u76F8\u673A\u9875\u9762\u751F\u6210\u540E\u70B9\u201C\u4FDD\u5B58\u5230\u56FE\u5E93\u201D\uFF09 ")):(0,e.createCommentVNode)("v-if",!0),((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(w.value,(ve,Ve)=>((0,e.openBlock)(),(0,e.createElementBlock)("button",{
				key:`${ve.url}_${Ve}`,type:"button",class:"post-gallery-item",onClick:ae=>(W=>{
					Z.value=W,S.value=!1,!$.value.trim()&&W.content&&($.value=W.content) 
				})(ve) 
			},[(0,e.createElementVNode)("img",{
				src:ve.url,alt:"gallery",loading:"lazy",decoding:"async",draggable:"false",class:"post-gallery-thumb" 
			},null,8,Gf),ve.content?((0,e.openBlock)(),(0,e.createElementBlock)("div",Uf,(0,e.toDisplayString)(ve.content),1)):(0,e.createCommentVNode)("v-if",!0)],8,Yf))),128))])):(0,e.createCommentVNode)("v-if",!0)]),(0,e.withDirectives)((0,e.createElementVNode)("input",{
				"onUpdate:modelValue":ge[3]||(ge[3]=ve=>$.value=ve),class:"image-input",placeholder:"\u914D\u56FE\u6587\u5B57\uFF08\u53EF\u9009\uFF0C\u5C06\u53D1\u9001\u7ED9 AI\uFF09" 
			},null,512),[[e.vModelText,$.value]])]),(0,e.createElementVNode)("div",Wf,[(0,e.createElementVNode)("button",{
				class:"post-cancel-btn",onClick:J 
			},"\u53D6\u6D88"),(0,e.createElementVNode)("button",{
				class:"post-submit-btn",disabled:!E.value.trim()||O.value,onClick:re 
			},[O.value?((0,e.openBlock)(),(0,e.createElementBlock)("i",qf)):((0,e.openBlock)(),(0,e.createElementBlock)("span",_f,"\u53D1\u5E03"))],8,Pf)])])])):(0,e.createCommentVNode)("v-if",!0)]),_:1 
		})],64))])) 
	} 
});
Fe(6962);
const Lf=(0,Ye.A)($f,[["__scopeId","data-v-e81ba448"]]),Rf={
	class:"email-app" 
},Of={
	key:0,class:"loading-overlay" 
},Xf={
	class:"email-header" 
},Qf={
	class:"email-title" 
},Zf={
	class:"email-detail" 
},Hf={
	class:"detail-card" 
},Jf={
	class:"detail-sender" 
},Kf={
	class:"sender-avatar" 
},eb=["src","alt"],nb={
	class:"sender-info" 
},tb={
	class:"sender-name" 
},ab={
	class:"sender-email" 
},rb={
	class:"detail-subject" 
},ob={
	class:"detail-time" 
},ib={
	class:"detail-content-card" 
},sb={
	class:"detail-text" 
},lb={
	key:0,class:"attachment-card" 
},cb={
	class:"attachment-info" 
},Ab={
	class:"attachment-name" 
},db={
	class:"attachment-size" 
},pb={
	key:0,class:"toast-message" 
},Cb={
	class:"email-header" 
},mb={
	class:"email-title" 
},gb={
	class:"header-actions" 
},ub={
	class:"email-list" 
},fb=["onClick"],bb={
	class:"email-sender" 
},vb={
	key:0,class:"attachment-icon" 
},xb={
	class:"email-address" 
},hb={
	class:"email-subject" 
},Bb={
	class:"email-preview" 
},yb={
	class:"email-time" 
},kb={
	class:"compose-dialog-content" 
},Eb={
	class:"form-group" 
},wb={
	class:"form-group" 
},Fb={
	class:"form-group" 
},Nb={
	class:"compose-dialog-buttons" 
},Vb=["disabled"],Db={
	key:0,class:"fas fa-spinner fa-spin" 
},Sb={
	key:1 
},zb=(0,e.defineComponent)({
	__name:"index",emits:["back"],setup(a){
		const r={
			emails:[] 
		},t=(0,e.computed)(()=>en.data?en.data:r),n=(0,e.computed)(()=>t.value.emails||[]),o=(0,e.ref)(""),s=(0,e.ref)(null),i=(0,e.ref)(!1),l=(0,e.ref)(!1),c=(0,e.ref)(!1),A=(0,e.ref)({
			to:"",subject:"",content:"" 
		}),p=(0,e.ref)(!1);(0,e.onMounted)(()=>{
			en.loaded||en.isLoading||Oa() 
		});const C=(0,e.computed)(()=>{
			if(!o.value)return n.value;const te=o.value.toLowerCase();return n.value.filter(X=>X.sender.name.toLowerCase().includes(te)||X.title.toLowerCase().includes(te)||X.preview.toLowerCase().includes(te)) 
		}),E=async()=>{
			c.value=!0,en.loaded=!1,await Oa(!0),c.value=!1 
		},$=()=>{
			en.error=null 
		},O=()=>{
			(0,kn.lP)(),en.isLoading=!1,pe.activeApp="home" 
		},w=te=>(0,Ue.nC)(te)?.avatar||"https://files.catbox.moe/arh2ub.JPG",S=async()=>{
			if(A.value.to.trim()&&A.value.subject.trim()&&!p.value){
				p.value=!0;try{
					const{
						sendUserEmail:te 
					}=await Promise.resolve().then(Fe.bind(Fe,112)),X=await te(A.value.to.trim(),A.value.subject.trim(),A.value.content.trim(),n.value);X.success&&X.data?(en.data=X.data,await fn("email",X.data),i.value=!1,A.value={
						to:"",subject:"",content:"" 
					}):en.error=X.error||"\u53D1\u9001\u5931\u8D25" 
				}catch(te){
					en.error=te instanceof Error?te.message:"\u53D1\u9001\u65F6\u53D1\u751F\u9519\u8BEF" 
				}finally{
					p.value=!1 
				} 
			} 
		},Z=()=>{
			l.value=!0,setTimeout(()=>{
				l.value=!1 
			},2e3) 
		};return(te,X)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",Rf,[(0,e.createCommentVNode)(" \u52A0\u8F7D\u72B6\u6001\u906E\u7F69 "),(0,e.createVNode)(e.Transition,{
			name:"fade" 
		},{
			default:(0,e.withCtx)(()=>[(0,e.unref)(en).isLoading?((0,e.openBlock)(),(0,e.createElementBlock)("div",Of,[(0,e.createElementVNode)("div",{
				class:"loading-spinner" 
			},[X[11]||(X[11]=(0,e.createElementVNode)("i",{
				class:"fas fa-spinner fa-spin" 
			},null,-1)),X[12]||(X[12]=(0,e.createElementVNode)("span",null,"\u6B63\u5728\u83B7\u53D6\u90AE\u4EF6...",-1)),(0,e.createElementVNode)("button",{
				class:"abort-btn",onClick:O 
			},[...X[10]||(X[10]=[(0,e.createElementVNode)("i",{
				class:"fas fa-stop" 
			},null,-1),(0,e.createElementVNode)("span",null,"\u7EC8\u6B62\u751F\u6210",-1)])])])])):(0,e.createCommentVNode)("v-if",!0)]),_:1 
		}),(0,e.createCommentVNode)(" \u9519\u8BEF\u63D0\u793A "),(0,e.createVNode)(e.Transition,{
			name:"slide-down" 
		},{
			default:(0,e.withCtx)(()=>[(0,e.unref)(en).error?((0,e.openBlock)(),(0,e.createElementBlock)("div",{
				key:0,class:"error-toast",onClick:$ 
			},[X[13]||(X[13]=(0,e.createElementVNode)("i",{
				class:"fas fa-exclamation-triangle" 
			},null,-1)),(0,e.createElementVNode)("span",null,(0,e.toDisplayString)((0,e.unref)(en).error),1)])):(0,e.createCommentVNode)("v-if",!0)]),_:1 
		}),(0,e.createCommentVNode)(" \u90AE\u4EF6\u8BE6\u60C5\u9875 "),s.value?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{
			key:0 
		},[(0,e.createElementVNode)("div",Xf,[(0,e.createElementVNode)("div",Qf,[(0,e.createElementVNode)("i",{
			class:"fas fa-arrow-left back-icon",onClick:X[0]||(X[0]=K=>s.value=null) 
		}),X[14]||(X[14]=(0,e.createTextVNode)(" \u90AE\u4EF6\u8BE6\u60C5 ",-1))])]),(0,e.createElementVNode)("div",Zf,[(0,e.createElementVNode)("div",Hf,[(0,e.createElementVNode)("div",Jf,[(0,e.createElementVNode)("div",Kf,[(0,e.createElementVNode)("img",{
			src:w(s.value.sender.name),alt:s.value.sender.name 
		},null,8,eb)]),(0,e.createElementVNode)("div",nb,[(0,e.createElementVNode)("div",tb,(0,e.toDisplayString)(s.value.sender.name),1),(0,e.createElementVNode)("div",ab,(0,e.toDisplayString)(s.value.sender.email),1)]),(0,e.createElementVNode)("i",{
			class:(0,e.normalizeClass)(["fas fa-star star-icon",{
				starred:s.value.starred 
			}]),onClick:X[1]||(X[1]=K=>s.value.starred=!s.value.starred) 
		},null,2)]),(0,e.createElementVNode)("div",rb,(0,e.toDisplayString)(s.value.title),1),(0,e.createElementVNode)("div",ob,(0,e.toDisplayString)(s.value.date)+" "+(0,e.toDisplayString)(s.value.time),1)]),(0,e.createElementVNode)("div",ib,[(0,e.createElementVNode)("div",sb,(0,e.toDisplayString)(s.value.content),1)]),s.value.attachment?((0,e.openBlock)(),(0,e.createElementBlock)("div",lb,[X[16]||(X[16]=(0,e.createElementVNode)("i",{
			class:"fas fa-paperclip" 
		},null,-1)),(0,e.createElementVNode)("div",cb,[(0,e.createElementVNode)("div",Ab,(0,e.toDisplayString)(s.value.attachment.name),1),(0,e.createElementVNode)("div",db,(0,e.toDisplayString)(s.value.attachment.size),1)]),(0,e.createElementVNode)("button",{
			class:"download-btn",onClick:Z 
		},[...X[15]||(X[15]=[(0,e.createElementVNode)("i",{
			class:"fas fa-download" 
		},null,-1),(0,e.createTextVNode)(" \u4E0B\u8F7D\u9644\u4EF6 ",-1)])])])):(0,e.createCommentVNode)("v-if",!0),(0,e.createCommentVNode)(" \u4E0B\u8F7D\u6210\u529F\u63D0\u793A "),(0,e.createVNode)(e.Transition,{
			name:"toast" 
		},{
			default:(0,e.withCtx)(()=>[l.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",pb,[...X[17]||(X[17]=[(0,e.createElementVNode)("i",{
				class:"fas fa-check-circle" 
			},null,-1),(0,e.createTextVNode)(" \u4E0B\u8F7D\u6210\u529F ",-1)])])):(0,e.createCommentVNode)("v-if",!0)]),_:1 
		})])],64)):((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{
			key:1 
		},[(0,e.createCommentVNode)(" \u90AE\u4EF6\u5217\u8868\u9875 "),(0,e.createElementVNode)("div",Cb,[(0,e.createElementVNode)("div",mb,[(0,e.createElementVNode)("i",{
			class:"fas fa-arrow-left back-icon",onClick:X[2]||(X[2]=K=>te.$emit("back")) 
		}),X[18]||(X[18]=(0,e.createTextVNode)(" \u90AE\u7BB1 ",-1))]),(0,e.createElementVNode)("div",gb,[(0,e.createElementVNode)("i",{
			class:(0,e.normalizeClass)(["fas fa-sync-alt refresh-icon",{
				"fa-spin":c.value 
			}]),onClick:E 
		},null,2),(0,e.withDirectives)((0,e.createElementVNode)("input",{
			"onUpdate:modelValue":X[3]||(X[3]=K=>o.value=K),type:"text",class:"email-search",placeholder:"\u641C\u7D22..." 
		},null,512),[[e.vModelText,o.value]])])]),(0,e.createElementVNode)("div",ub,[((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(C.value,(K,oe)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:K.id,class:"email-item",style:(0,e.normalizeStyle)({
				animationDelay:.1*oe+"s" 
			}),onClick:le=>(ce=>{
				ce.read=!0,s.value=ce 
			})(K) 
		},[(0,e.createElementVNode)("div",bb,[(0,e.createTextVNode)((0,e.toDisplayString)(K.sender.name)+" ",1),K.attachment?((0,e.openBlock)(),(0,e.createElementBlock)("span",vb,[...X[19]||(X[19]=[(0,e.createElementVNode)("i",{
			class:"fas fa-paperclip" 
		},null,-1)])])):(0,e.createCommentVNode)("v-if",!0)]),(0,e.createElementVNode)("div",xb,(0,e.toDisplayString)(K.sender.email),1),(0,e.createElementVNode)("div",hb,(0,e.toDisplayString)(K.title),1),(0,e.createElementVNode)("div",Bb,(0,e.toDisplayString)(K.preview),1),(0,e.createElementVNode)("div",yb,(0,e.toDisplayString)(K.time),1)],12,fb))),128))]),(0,e.createCommentVNode)(" \u5199\u90AE\u4EF6\u6309\u94AE "),(0,e.createElementVNode)("div",{
			class:"compose-button",onClick:X[4]||(X[4]=K=>i.value=!0) 
		},[...X[20]||(X[20]=[(0,e.createElementVNode)("i",{
			class:"fas fa-plus" 
		},null,-1)])]),(0,e.createCommentVNode)(" \u5199\u90AE\u4EF6\u5F39\u7A97 "),i.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:0,class:"compose-dialog",onClick:X[9]||(X[9]=(0,e.withModifiers)(K=>i.value=!1,["self"])) 
		},[(0,e.createElementVNode)("div",kb,[X[24]||(X[24]=(0,e.createElementVNode)("div",{
			class:"compose-dialog-title" 
		},"\u65B0\u90AE\u4EF6",-1)),(0,e.createElementVNode)("div",Eb,[X[21]||(X[21]=(0,e.createElementVNode)("label",null,"\u6536\u4EF6\u4EBA",-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{
			"onUpdate:modelValue":X[5]||(X[5]=K=>A.value.to=K),type:"text",class:"form-control",placeholder:"\u8BF7\u8F93\u5165\u6536\u4EF6\u4EBA..." 
		},null,512),[[e.vModelText,A.value.to]])]),(0,e.createElementVNode)("div",wb,[X[22]||(X[22]=(0,e.createElementVNode)("label",null,"\u4E3B\u9898",-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{
			"onUpdate:modelValue":X[6]||(X[6]=K=>A.value.subject=K),type:"text",class:"form-control",placeholder:"\u8BF7\u8F93\u5165\u90AE\u4EF6\u4E3B\u9898..." 
		},null,512),[[e.vModelText,A.value.subject]])]),(0,e.createElementVNode)("div",Fb,[X[23]||(X[23]=(0,e.createElementVNode)("label",null,"\u5185\u5BB9",-1)),(0,e.withDirectives)((0,e.createElementVNode)("textarea",{
			"onUpdate:modelValue":X[7]||(X[7]=K=>A.value.content=K),class:"form-control form-textarea",placeholder:"\u8BF7\u8F93\u5165\u90AE\u4EF6\u5185\u5BB9..." 
		},null,512),[[e.vModelText,A.value.content]])]),(0,e.createElementVNode)("div",Nb,[(0,e.createElementVNode)("button",{
			class:"compose-dialog-button cancel-button",onClick:X[8]||(X[8]=K=>i.value=!1) 
		},"\u53D6\u6D88"),(0,e.createElementVNode)("button",{
			class:"compose-dialog-button send-button",disabled:!A.value.to.trim()||!A.value.subject.trim()||p.value,onClick:S 
		},[p.value?((0,e.openBlock)(),(0,e.createElementBlock)("i",Db)):((0,e.openBlock)(),(0,e.createElementBlock)("span",Sb,"\u53D1\u9001"))],8,Vb)])])])):(0,e.createCommentVNode)("v-if",!0),(0,e.createCommentVNode)(" \u5E95\u90E8\u5BFC\u822A "),X[25]||(X[25]=(0,e.createStaticVNode)('<div class="email-nav" data-v-43de2113><div class="nav-item" data-v-43de2113><i class="fas fa-inbox nav-icon" data-v-43de2113></i> \u6536\u4EF6\u7BB1 </div><div class="nav-item" data-v-43de2113><i class="fas fa-users nav-icon" data-v-43de2113></i> \u8054\u7CFB\u4EBA </div><div class="nav-item" data-v-43de2113><i class="fas fa-archive nav-icon" data-v-43de2113></i> \u5F52\u6863 </div><div class="nav-item" data-v-43de2113><i class="fas fa-cog nav-icon" data-v-43de2113></i> \u8BBE\u7F6E </div></div>',1))],64))])) 
	} 
});
Fe(3157);
const Mb=(0,Ye.A)(zb,[["__scopeId","data-v-43de2113"]]),Ib={
	class:"forum-post" 
},Tb={
	key:0,class:"loading-overlay" 
},jb={
	class:"loading-spinner" 
},Yb={
	class:"post-container" 
},Gb={
	class:"post-header" 
},Ub={
	class:"post-title" 
},Wb={
	class:"post-info" 
},Pb={
	class:"post-author" 
},qb={
	class:"post-stat" 
},_b={
	class:"post-stat" 
},$b={
	class:"post-content" 
},Lb=["innerHTML"],Rb={
	class:"comments-section" 
},Ob={
	class:"comment-list" 
},Xb={
	class:"comment-meta" 
},Qb={
	class:"comment-author" 
},Zb={
	class:"comment-time" 
},Hb={
	key:0,class:"comment-reply" 
},Jb={
	key:0 
},Kb={
	class:"comment-content" 
},ev={
	class:"comment-actions-row" 
},nv=["onClick"],tv=["onClick"],av={
	key:1,class:"sub-comments" 
},rv={
	class:"comment-meta" 
},ov={
	class:"comment-author" 
},iv={
	class:"comment-time" 
},sv={
	class:"comment-content" 
},lv=["onClick"],cv={
	class:"comment-input-container" 
},Av={
	key:0,class:"replying-tip" 
},dv={
	key:0 
},pv=(0,e.defineComponent)({
	__name:"ForumPost",props:{
		postTitle:{},initialData:{} 
	},emits:["back"],setup(a,{
		emit:r 
	}){
		const t=a,n=r,o={
			title:"",author:"",content:"",views:0,commentCount:0,comments:[] 
		},s=(0,e.ref)(!1),i=(0,e.ref)(null),l=(0,e.ref)(!1),c=(0,e.ref)(o);function A(R){
			const y=b=>{
				if(!b)return;const m=String(b).trim(),u=m.match(/(\d{1,2})\s*:\s*(\d{1,2})/);return u?`${String(Number(u[1])).padStart(2,"0")}:${String(Number(u[2])).padStart(2,"0")}`:m||void 0 
			},M=R.map((b,m)=>({
				...b,id:`${m}`,rootId:`${m}`,replies:[] 
			})),B=(b,m)=>`${b}@@${y(m)??""}`,T=new Map,N=new Map,P=(b,m,u)=>{
				const G=b.get(m);G?G.push(u):b.set(m,[u]) 
			};M.forEach((b,m)=>{
				const u=String(b.name??"").trim();if(!u)return;P(N,u,m);const G=y(b.time);G&&P(T,B(u,G),m) 
			});const U=new Map;for(let b=0;b<M.length;b+=1){
				const m=M[b],u=m.reply,G=String(u?.name??"").trim();if(!G)continue;const q=u?.time&&y(u.time)?T.get(B(G,u.time))??N.get(G):N.get(G);if(!q||q.length===0){
					m.unresolvedReply=!0;continue 
				}
				let v;for(let x=q.length-1;x>=0;x-=1){
					const f=q[x];if(f<b){
						v=f;break 
					} 
				}
				if(v==null)for(let x=0;x<q.length;x+=1){
					const f=q[x];if(f>b){
						v=f;break 
					} 
				}
				v!=null&&v!==b?U.set(m.id,v):m.unresolvedReply=!0 
			}
			for(const b of M){
				const m=U.get(b.id);m!=null&&M[m]?.replies.push(b) 
			}
			const h=new Map;M.forEach(b=>{
				b.rootId=(m=>{
					const u=h.get(m.id);if(u)return u;const G=new Set;let q=m;for(;q&&!G.has(q.id);){
						G.add(q.id);const x=U.get(q.id);if(x==null)break;q=M[x] 
					}
					const v=q?.id??m.id;return h.set(m.id,v),v 
				})(b) 
			});const d=new Set(U.keys());return M.filter(b=>!d.has(b.id)) 
		}
		function p(R){
			if(!R||typeof R!="object")return o;const y=R,M=[],B=Array.isArray(y.comments)?y.comments:[],T=(N,P,U)=>{
				if(!N||typeof N!="object")return null;const h=String(N.name??N.user??N.author??"").trim(),d=N.time??N.t??N.date,b=d==null?void 0:String(d).trim(),m=N.c??N.content??"";let u=typeof m=="string"?m:String(m??"");if(u=u.trim(),!h||!u)return null;const G=(q=>{
					if(!q||typeof q!="object")return;const v=String(q.name??q.user??q.author??"").trim();if(!v)return;const x=q.time??q.t??q.date;return{
						name:v,time:x==null?void 0:String(x).trim() 
					} 
				})(N.reply);return P?{
					name:h,time:b,c:u,reply:{
						name:P,time:U 
					} 
				}:{
					name:h,time:b,c:u,reply:G 
				} 
			};for(const N of B){
				const P=T(N);P&&M.push(P);const U=N?.replies;if(Array.isArray(U)&&P)for(const h of U){
					const d=T(h,P.name,P.time);d&&M.push(d) 
				} 
			}
			return{
				date:y.date?String(y.date):void 0,time:y.time?String(y.time):void 0,title:String(y.title??""),author:String(y.author??""),views:Number(y.views)||0,commentCount:Number(y.commentCount)||M.length,content:String(y.content??""),comments:M 
			} 
		}
		async function C(){
			if(t.initialData){
				console.info("[ForumPost] \u4F7F\u7528\u4F20\u5165\u7684\u521D\u59CB\u6570\u636E"),c.value=p(t.initialData);try{
					et(c.value.title||t.postTitle,c.value) 
				}catch{} 
			}else if(t.postTitle){
				try{
					const R=(function(y){
						const M=Ia(y);if(!M)return null;try{
							const B=localStorage.getItem(M);if(!B)return null;const T=JSON.parse(B);return Ma(T?.data??null) 
						}catch(B){
							return console.warn("[Cache] \u8BFB\u53D6 forumPost \u8BE6\u60C5\u7F13\u5B58\u5931\u8D25(\u5FFD\u7565):",B),null 
						} 
					})(t.postTitle);if(R)return console.info("[ForumPost] \u4F7F\u7528\u672C\u5730\u7F13\u5B58\u6570\u636E"),void(c.value=p(R)) 
				}catch{}
				try{
					const R=await Mo(t.postTitle);if(R){
						console.info("[ForumPost] \u4F7F\u7528\u697C\u5C42\u5386\u53F2\u7F13\u5B58\u6570\u636E"),c.value=p(R);try{
							et(t.postTitle,R) 
						}catch{}
						return 
					} 
				}catch{}
				s.value=!0,i.value=null;try{
					const{
						fetchForumPostDataFromAi:R,loadApiConfigForView:y 
					}=await Promise.resolve().then(Fe.bind(Fe,112)),M=y("forumPost");if(!M.url||!M.key||!M.model)return void(i.value="\u8BF7\u5148\u5728\u8BBE\u7F6E\u4E2D\u914D\u7F6E API");const B=await R(t.postTitle);if(B.success&&B.data){
						c.value=p(B.data);const T=await fn("forumPost",B.data);try{
							et(t.postTitle,B.data,T??void 0) 
						}catch{} 
					}else i.value=B.error||"\u52A0\u8F7D\u5931\u8D25" 
				}catch(R){
					i.value=R instanceof Error?R.message:"\u52A0\u8F7D\u65F6\u53D1\u751F\u672A\u77E5\u9519\u8BEF" 
				}finally{
					s.value=!1 
				} 
			} 
		}(0,e.onMounted)(()=>{
			C() 
		});const E=(0,e.computed)(()=>(c.value.content||"").replace(/\n/g,"<br>")),$=(0,e.ref)(""),O=(0,e.ref)(null),w=(0,e.computed)(()=>A(c.value.comments||[])),S=(0,e.ref)({}),Z=R=>!!S.value[R.rootId],te=R=>{
			const y=[];Array.isArray(R.replies)&&y.push(...R.replies);let M=0;for(;y.length>0;){
				const B=y.pop();B&&(M+=1,Array.isArray(B.replies)&&B.replies.length>0&&y.push(...B.replies)) 
			}
			return M 
		},X=()=>{
			const R=new Date;return`${String(R.getHours()).padStart(2,"0")}:${String(R.getMinutes()).padStart(2,"0")}` 
		},K=R=>{
			const y=[],M=[];for(M.push({
				comment:R,depth:0,index:0 
			});M.length>0;){
				const B=M[M.length-1],T=B.comment.replies;if(!T||B.index>=T.length){
					M.pop();continue 
				}
				const N=T[B.index];B.index+=1,y.push({
					comment:N,depth:B.depth+1 
				}),M.push({
					comment:N,depth:B.depth+1,index:0 
				}) 
			}
			return y 
		},oe=()=>{
			n("back") 
		},le=()=>{
			(0,kn.lP)(),s.value=!1,l.value=!1,n("back") 
		},ce=R=>{
			O.value={
				name:R.name,time:R.time 
			};const y=R?.rootId,M=R?.id,B=typeof y=="string"?y:typeof M=="string"?M:null;B&&(S.value[B]=!0) 
		},H=()=>{
			O.value=null 
		},se=async()=>{
			if(!$.value.trim())return;const R=$.value.trim();console.info("[ForumPost] \u53D1\u8868\u8BC4\u8BBA:",R),l.value=!0,i.value=null;try{
				const{
					generateForumPostForumCommentFromAi:y,loadApiConfigForView:M 
				}=await Promise.resolve().then(Fe.bind(Fe,112)),B=M("forumComment");if(!B.url||!B.key||!B.model)return void(i.value="\u8BF7\u5148\u5728\u8BBE\u7F6E\u4E2D\u914D\u7F6E API");const T={
					name:(()=>{
						try{
							const h=getVariables({
								type:"character" 
							}),d=Te().get(h,"phone_data"),b=String(d?.user?.nickname||"").trim(),m=String(d?.user?.name||"").trim();return b||m||"\u7528\u6237" 
						}catch{
							return"\u7528\u6237" 
						} 
					})(),time:X(),c:R,reply:O.value?{
						name:O.value.name,time:O.value.time 
					}:void 0 
				},N=Array.isArray(c.value.comments)?c.value.comments:[],P={
					...c.value,comments:[...N,T],commentCount:(Number(c.value.commentCount)||N.length)+1 
				};c.value=p(P);try{
					et(c.value.title||t.postTitle,c.value) 
				}catch{}
				const U=await y({
					title:c.value.title,author:c.value.author,content:c.value.content,comments:c.value.comments 
				},{
					content:R,replyTo:O.value?{
						name:O.value.name,time:O.value.time 
					}:void 0 
				});if(U.success&&U.data){
					const h=Array.isArray(U.data.comments)?U.data.comments:[],d={
						...c.value,comments:[...c.value.comments||[],...h],commentCount:Number(c.value.commentCount)+h.length 
					};c.value=p(d);const b=await fn("forumPost",c.value);try{
						et(c.value.title||t.postTitle,c.value,b??void 0) 
					}catch{}
					$.value="",O.value=null 
				}else{
					i.value=U.error||"\u53D1\u8868\u8BC4\u8BBA\u5931\u8D25";const h=await fn("forumPost",c.value);try{
						et(c.value.title||t.postTitle,c.value,h??void 0) 
					}catch{} 
				} 
			}catch(y){
				i.value=y instanceof Error?y.message:"\u53D1\u8868\u8BC4\u8BBA\u65F6\u53D1\u751F\u9519\u8BEF" 
			}finally{
				l.value=!1 
			} 
		};return(R,y)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",Ib,[(0,e.createCommentVNode)(" \u52A0\u8F7D\u72B6\u6001\u906E\u7F69 "),(0,e.createVNode)(e.Transition,{
			name:"fade" 
		},{
			default:(0,e.withCtx)(()=>[s.value||l.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",Tb,[(0,e.createElementVNode)("div",jb,[y[3]||(y[3]=(0,e.createElementVNode)("i",{
				class:"fas fa-spinner fa-spin" 
			},null,-1)),(0,e.createElementVNode)("span",null,(0,e.toDisplayString)(l.value?"\u6B63\u5728\u63D0\u4EA4\u8BC4\u8BBA...":"\u6B63\u5728\u52A0\u8F7D\u5E16\u5B50\u5185\u5BB9..."),1),(0,e.createElementVNode)("button",{
				class:"abort-btn",onClick:le 
			},[...y[2]||(y[2]=[(0,e.createElementVNode)("i",{
				class:"fas fa-stop" 
			},null,-1),(0,e.createElementVNode)("span",null,"\u7EC8\u6B62\u751F\u6210",-1)])])])])):(0,e.createCommentVNode)("v-if",!0)]),_:1 
		}),(0,e.createCommentVNode)(" \u9519\u8BEF\u63D0\u793A "),(0,e.createVNode)(e.Transition,{
			name:"slide-down" 
		},{
			default:(0,e.withCtx)(()=>[i.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",{
				key:0,class:"error-toast",onClick:y[0]||(y[0]=M=>i.value=null) 
			},[y[4]||(y[4]=(0,e.createElementVNode)("i",{
				class:"fas fa-exclamation-triangle" 
			},null,-1)),(0,e.createElementVNode)("span",null,(0,e.toDisplayString)(i.value),1)])):(0,e.createCommentVNode)("v-if",!0)]),_:1 
		}),(0,e.createCommentVNode)(" \u9876\u90E8\u5BFC\u822A\u680F "),(0,e.createElementVNode)("nav",{
			class:"navbar" 
		},[(0,e.createElementVNode)("div",{
			class:"nav-back",onClick:oe 
		},[...y[5]||(y[5]=[(0,e.createElementVNode)("i",{
			class:"fas fa-chevron-left" 
		},null,-1)])]),y[6]||(y[6]=(0,e.createElementVNode)("div",{
			class:"nav-title" 
		},"\u5E16\u5B50\u8BE6\u60C5",-1)),y[7]||(y[7]=(0,e.createElementVNode)("div",{
			class:"nav-right" 
		},null,-1))]),(0,e.createCommentVNode)(" \u5E16\u5B50\u5185\u5BB9\u533A\u57DF "),(0,e.createElementVNode)("div",Yb,[(0,e.createCommentVNode)(" \u5E16\u5B50\u5934\u90E8 "),(0,e.createElementVNode)("div",Gb,[(0,e.createElementVNode)("h1",Ub,(0,e.toDisplayString)(c.value.title),1),(0,e.createElementVNode)("div",Wb,[(0,e.createElementVNode)("span",Pb,[y[8]||(y[8]=(0,e.createElementVNode)("i",{
			class:"fas fa-user-circle" 
		},null,-1)),(0,e.createTextVNode)(" "+(0,e.toDisplayString)(c.value.author),1)]),(0,e.createElementVNode)("span",qb,[y[9]||(y[9]=(0,e.createElementVNode)("i",{
			class:"fas fa-eye" 
		},null,-1)),(0,e.createTextVNode)(" "+(0,e.toDisplayString)(c.value.views),1)]),(0,e.createElementVNode)("span",_b,[y[10]||(y[10]=(0,e.createElementVNode)("i",{
			class:"fas fa-comment-dots" 
		},null,-1)),(0,e.createTextVNode)(" "+(0,e.toDisplayString)(c.value.commentCount),1)])])]),(0,e.createCommentVNode)(" \u5E16\u5B50\u6B63\u6587 "),(0,e.createElementVNode)("div",$b,[(0,e.createElementVNode)("div",{
			innerHTML:E.value 
		},null,8,Lb)]),(0,e.createCommentVNode)(" \u8BC4\u8BBA\u533A "),(0,e.createElementVNode)("div",Rb,[y[18]||(y[18]=(0,e.createElementVNode)("h2",{
			class:"comments-title" 
		},[(0,e.createElementVNode)("i",{
			class:"fas fa-comments" 
		}),(0,e.createTextVNode)(" \u8BC4\u8BBA\u533A ")],-1)),(0,e.createCommentVNode)(" \u8BC4\u8BBA\u5217\u8868\uFF08reply \u6307\u9488 -> \u697C\u4E2D\u697C\u5C55\u793A\uFF09 "),(0,e.createElementVNode)("div",Ob,[((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(w.value,M=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:M.id,class:"comment-item" 
		},[(0,e.createElementVNode)("div",Xb,[(0,e.createElementVNode)("span",Qb,[y[11]||(y[11]=(0,e.createElementVNode)("i",{
			class:"fas fa-user" 
		},null,-1)),(0,e.createTextVNode)(" "+(0,e.toDisplayString)(M.name),1)]),(0,e.createElementVNode)("span",Zb,[y[12]||(y[12]=(0,e.createElementVNode)("i",{
			class:"far fa-clock" 
		},null,-1)),(0,e.createTextVNode)(" "+(0,e.toDisplayString)(M.time||"\u521A\u521A"),1)])]),(0,e.createCommentVNode)(" \u4EC5\u5F53 reply \u6307\u9488\u65E0\u6CD5\u5B9A\u4F4D\u5230\u7236\u8BC4\u8BBA\u65F6\u624D\u663E\u793A\u8BE5\u63D0\u793A "),M.reply?.name&&M.unresolvedReply?((0,e.openBlock)(),(0,e.createElementBlock)("div",Hb,[y[13]||(y[13]=(0,e.createElementVNode)("i",{
			class:"fas fa-reply" 
		},null,-1)),(0,e.createElementVNode)("span",null,[(0,e.createTextVNode)(" \u56DE\u590D "+(0,e.toDisplayString)(M.reply.name),1),M.reply.time?((0,e.openBlock)(),(0,e.createElementBlock)("span",Jb," \xB7 "+(0,e.toDisplayString)(M.reply.time),1)):(0,e.createCommentVNode)("v-if",!0)])])):(0,e.createCommentVNode)("v-if",!0),(0,e.createElementVNode)("div",Kb,(0,e.toDisplayString)(M.c),1),(0,e.createElementVNode)("div",ev,[M.replies.length>0?((0,e.openBlock)(),(0,e.createElementBlock)("button",{
			key:0,class:"toggle-replies-btn",onClick:B=>(T=>{
				S.value[T.rootId]=!S.value[T.rootId] 
			})(M) 
		},[(0,e.createElementVNode)("i",{
			class:(0,e.normalizeClass)(Z(M)?"fas fa-chevron-up":"fas fa-chevron-down") 
		},null,2),(0,e.createTextVNode)(" "+(0,e.toDisplayString)(Z(M)?"\u6536\u8D77\u56DE\u590D":`\u5C55\u5F00 ${te(M)} \u6761\u56DE\u590D`),1)],8,nv)):(0,e.createCommentVNode)("v-if",!0),(0,e.createElementVNode)("button",{
			class:"reply-btn",onClick:B=>ce(M) 
		},[...y[14]||(y[14]=[(0,e.createElementVNode)("i",{
			class:"fas fa-reply" 
		},null,-1),(0,e.createTextVNode)(" \u56DE\u590D ",-1)])],8,tv)]),M.replies.length>0&&Z(M)?((0,e.openBlock)(),(0,e.createElementBlock)("div",av,[((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(K(M),B=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:B.comment.id,class:"sub-comment-item" 
		},[(0,e.createElementVNode)("div",rv,[(0,e.createElementVNode)("span",ov,[y[15]||(y[15]=(0,e.createElementVNode)("i",{
			class:"fas fa-reply" 
		},null,-1)),(0,e.createTextVNode)(" "+(0,e.toDisplayString)(B.comment.name),1)]),(0,e.createElementVNode)("span",iv,[y[16]||(y[16]=(0,e.createElementVNode)("i",{
			class:"far fa-clock" 
		},null,-1)),(0,e.createTextVNode)(" "+(0,e.toDisplayString)(B.comment.time||"\u521A\u521A"),1)])]),(0,e.createElementVNode)("div",sv,(0,e.toDisplayString)(B.comment.c),1),(0,e.createElementVNode)("button",{
			class:"reply-btn sub-reply-btn",onClick:T=>ce(B.comment) 
		},[...y[17]||(y[17]=[(0,e.createElementVNode)("i",{
			class:"fas fa-reply" 
		},null,-1),(0,e.createTextVNode)(" \u56DE\u590D ",-1)])],8,lv)]))),128))])):(0,e.createCommentVNode)("v-if",!0)]))),128))])]),(0,e.createCommentVNode)(" \u8BC4\u8BBA\u8F93\u5165 "),(0,e.createElementVNode)("div",cv,[O.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",Av,[(0,e.createElementVNode)("span",null,[(0,e.createTextVNode)(" \u56DE\u590D "+(0,e.toDisplayString)(O.value.name),1),O.value.time?((0,e.openBlock)(),(0,e.createElementBlock)("span",dv," \xB7 "+(0,e.toDisplayString)(O.value.time),1)):(0,e.createCommentVNode)("v-if",!0)]),(0,e.createElementVNode)("button",{
			class:"replying-cancel",onClick:H 
		},"\u53D6\u6D88")])):(0,e.createCommentVNode)("v-if",!0),(0,e.withDirectives)((0,e.createElementVNode)("textarea",{
			"onUpdate:modelValue":y[1]||(y[1]=M=>$.value=M),class:"comment-input",rows:"3",placeholder:"\u53D1\u8868\u4F60\u7684\u770B\u6CD5..." 
		},null,512),[[e.vModelText,$.value]]),(0,e.createElementVNode)("button",{
			class:"submit-comment-btn",onClick:se 
		},[...y[19]||(y[19]=[(0,e.createElementVNode)("i",{
			class:"fas fa-paper-plane" 
		},null,-1),(0,e.createTextVNode)(" \u53D1\u8868\u8BC4\u8BBA ",-1)])])])])])) 
	} 
});
Fe(2421);
const Cv=(0,Ye.A)(pv,[["__scopeId","data-v-5a4c9f87"]]),mv={
	class:"app-forum" 
},gv={
	key:0,class:"loading-overlay" 
},uv={
	class:"navbar" 
},fv={
	class:"nav-right" 
},bv={
	class:"tab-bar" 
},vv=["onClick"],xv={
	class:"forum-container" 
},hv={
	class:"post-list" 
},Bv={
	class:"post-title" 
},yv={
	class:"post-content" 
},kv={
	class:"post-meta" 
},Ev={
	class:"post-stats" 
},wv={
	class:"post-stat" 
},Fv={
	class:"post-stat" 
},Nv=["onClick"],Vv={
	class:"trending-content" 
},Dv={
	class:"post-title" 
},Sv={
	class:"post-content" 
},zv={
	class:"post-meta" 
},Mv={
	class:"post-author-type" 
},Iv={
	class:"post-author" 
},Tv={
	class:"post-type" 
},jv={
	class:"post-stats" 
},Yv={
	key:0,class:"post-stat hot" 
},Gv={
	class:"post-stat" 
},Uv={
	class:"post-stat" 
},Wv=["onClick"],Pv={
	class:"post-title" 
},qv={
	class:"post-content" 
},_v={
	class:"post-meta" 
},$v={
	class:"post-author-type" 
},Lv={
	class:"post-author" 
},Rv={
	class:"post-type" 
},Ov={
	class:"post-stats" 
},Xv={
	class:"post-stat" 
},Qv={
	class:"post-stat" 
},Zv={
	class:"post-stat" 
},Hv={
	class:"post-modal" 
},Jv={
	class:"post-modal-body" 
},Kv=["value"],ex={
	class:"post-modal-footer" 
},nx=["disabled"],tx={
	key:0,class:"fas fa-spinner fa-spin" 
},ax={
	key:1 
},rx=(0,e.defineComponent)({
	__name:"index",setup(a){
		const r=[{
			id:"nearby",name:"\u9644\u8FD1",icon:"fas fa-map-marker-alt" 
		},{
			id:"discover",name:"\u53D1\u73B0",icon:"fas fa-compass" 
		},{
			id:"trending",name:"\u70ED\u641C",icon:"fas fa-fire" 
		}],t=(0,e.ref)("nearby"),n=[{
			id:"\u5206\u4EAB",name:"\u5206\u4EAB" 
		},{
			id:"\u6C42\u52A9",name:"\u6C42\u52A9" 
		},{
			id:"\u95F2\u804A",name:"\u95F2\u804A" 
		},{
			id:"\u7206\u6599",name:"\u7206\u6599" 
		},{
			id:"\u5410\u69FD",name:"\u5410\u69FD" 
		},{
			id:"\u7ECF\u9A8C",name:"\u7ECF\u9A8C" 
		}],o=(0,e.ref)(!1),s=(0,e.ref)(""),i=(0,e.ref)(null),l=se=>{
			s.value=se?.title||"",i.value=null,o.value=!0 
		},c=()=>{
			o.value=!1,s.value="",i.value=null 
		},A={
			nearby:[],discover:[],trending:[] 
		},p=(0,e.computed)(()=>Je.data?Je.data:A),C=(0,e.computed)(()=>p.value.pinned),E=(0,e.computed)(()=>{
			const se=p.value;if(se.nearby||se.discover||se.trending)switch(t.value){
				case"nearby":return se.nearby||[];case"discover":return se.discover||[];case"trending":return se.trending||[];default:return[] 
			}
			return se.posts||[] 
		}),$=se=>se===0?"rank-1":se===1?"rank-2":se===2?"rank-3":"",O=()=>{
			pe.activeApp="home" 
		},w=()=>{
			(0,kn.lP)(),Je.isLoading=!1,pe.activeApp="home" 
		},S=(0,e.ref)(!1),Z=(0,e.ref)(""),te=(0,e.ref)(""),X=(0,e.ref)(""),K=(0,e.ref)(!1),oe=()=>{
			S.value=!1,Z.value="",te.value="",X.value="" 
		},le=async()=>{
			if(Z.value.trim()&&te.value&&X.value.trim()&&!K.value){
				K.value=!0;try{
					const{
						postUserForumPost:R 
					}=await Promise.resolve().then(Fe.bind(Fe,112)),y=await R(Z.value.trim(),te.value,X.value.trim(),E.value);y.success&&y.data?(await fn("forumPost",y.data),oe(),se=y.data,s.value=se?.title||"",i.value=se,o.value=!0):Je.error=y.error||"\u53D1\u5E03\u5931\u8D25" 
				}catch(R){
					Je.error=R instanceof Error?R.message:"\u53D1\u5E03\u65F6\u53D1\u751F\u9519\u8BEF" 
				}finally{
					K.value=!1 
				}
				var se 
			} 
		},ce=(0,e.ref)(!1);async function H(){
			ce.value=!0,Je.data=null,Je.loaded=!1,Je.error=null,await Xa(!0),ce.value=!1 
		}
		return(0,e.onMounted)(()=>{
			Je.loaded||Je.isLoading||Xa() 
		}),(se,R)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",mv,[(0,e.createCommentVNode)(" \u52A0\u8F7D\u72B6\u6001\u906E\u7F69 "),(0,e.createVNode)(e.Transition,{
			name:"fade" 
		},{
			default:(0,e.withCtx)(()=>[(0,e.unref)(Je).isLoading?((0,e.openBlock)(),(0,e.createElementBlock)("div",gv,[(0,e.createElementVNode)("div",{
				class:"loading-spinner" 
			},[R[7]||(R[7]=(0,e.createElementVNode)("i",{
				class:"fas fa-spinner fa-spin" 
			},null,-1)),R[8]||(R[8]=(0,e.createElementVNode)("span",null,"\u6B63\u5728\u83B7\u53D6\u8BBA\u575B\u6570\u636E...",-1)),(0,e.createElementVNode)("button",{
				class:"abort-btn",onClick:w 
			},[...R[6]||(R[6]=[(0,e.createElementVNode)("i",{
				class:"fas fa-stop" 
			},null,-1),(0,e.createElementVNode)("span",null,"\u7EC8\u6B62\u751F\u6210",-1)])])])])):(0,e.createCommentVNode)("v-if",!0)]),_:1 
		}),(0,e.createCommentVNode)(" \u9519\u8BEF\u63D0\u793A "),(0,e.createVNode)(e.Transition,{
			name:"slide-down" 
		},{
			default:(0,e.withCtx)(()=>[(0,e.unref)(Je).error?((0,e.openBlock)(),(0,e.createElementBlock)("div",{
				key:0,class:"error-toast",onClick:R[0]||(R[0]=y=>(0,e.unref)(Je).error=null) 
			},[R[9]||(R[9]=(0,e.createElementVNode)("i",{
				class:"fas fa-exclamation-triangle" 
			},null,-1)),(0,e.createElementVNode)("span",null,(0,e.toDisplayString)((0,e.unref)(Je).error),1)])):(0,e.createCommentVNode)("v-if",!0)]),_:1 
		}),(0,e.createCommentVNode)(" \u5E16\u5B50\u8BE6\u60C5\u9875 "),o.value?((0,e.openBlock)(),(0,e.createBlock)(Cv,{
			key:0,"post-title":s.value,"initial-data":i.value,onBack:c 
		},null,8,["post-title","initial-data"])):((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{
			key:1 
		},[(0,e.createCommentVNode)(" \u8BBA\u575B\u5217\u8868\u9875 "),(0,e.createCommentVNode)(" \u9876\u90E8\u5BFC\u822A\u680F "),(0,e.createElementVNode)("nav",uv,[(0,e.createElementVNode)("div",{
			class:"nav-back",onClick:O 
		},[...R[10]||(R[10]=[(0,e.createElementVNode)("i",{
			class:"fas fa-chevron-left" 
		},null,-1)])]),R[11]||(R[11]=(0,e.createElementVNode)("div",{
			class:"nav-title" 
		},"\u8BBA\u575B",-1)),(0,e.createElementVNode)("div",fv,[(0,e.createElementVNode)("div",{
			class:"refresh-btn",onClick:H 
		},[(0,e.createElementVNode)("i",{
			class:(0,e.normalizeClass)(["fas fa-sync-alt",{
				"fa-spin":ce.value 
			}]) 
		},null,2)])])]),(0,e.createCommentVNode)(" \u677F\u5757\u5207\u6362\u6807\u7B7E\u680F "),(0,e.createElementVNode)("div",bv,[((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(r,y=>(0,e.createElementVNode)("div",{
			key:y.id,class:(0,e.normalizeClass)(["tab-item",{
				active:t.value===y.id 
			}]),onClick:M=>t.value=y.id 
		},[(0,e.createElementVNode)("i",{
			class:(0,e.normalizeClass)(y.icon) 
		},null,2),(0,e.createElementVNode)("span",null,(0,e.toDisplayString)(y.name),1)],10,vv)),64))]),(0,e.createCommentVNode)(" \u8BBA\u575B\u5185\u5BB9 "),(0,e.createElementVNode)("div",xv,[(0,e.createCommentVNode)(" \u5E16\u5B50\u5217\u8868 "),(0,e.createElementVNode)("div",hv,[(0,e.createCommentVNode)(" \u7F6E\u9876\u5E16\uFF08\u6240\u6709\u677F\u5757\u90FD\u663E\u793A\uFF09 "),C.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:0,class:"post-item sticky",onClick:R[1]||(R[1]=y=>l(C.value)) 
		},[(0,e.createElementVNode)("h2",Bv,(0,e.toDisplayString)(C.value.title),1),(0,e.createElementVNode)("p",yv,(0,e.toDisplayString)(C.value.content),1),(0,e.createElementVNode)("div",kv,[R[14]||(R[14]=(0,e.createElementVNode)("div",{
			class:"post-author-type" 
		},[(0,e.createElementVNode)("span",{
			class:"post-author" 
		},"\u5B98\u65B9\u516C\u544A"),(0,e.createElementVNode)("span",{
			class:"post-type" 
		},"\u7F6E\u9876")],-1)),(0,e.createElementVNode)("div",Ev,[(0,e.createElementVNode)("span",wv,[R[12]||(R[12]=(0,e.createElementVNode)("i",{
			class:"fas fa-eye" 
		},null,-1)),(0,e.createTextVNode)(" "+(0,e.toDisplayString)(C.value.views),1)]),(0,e.createElementVNode)("span",Fv,[R[13]||(R[13]=(0,e.createElementVNode)("i",{
			class:"fas fa-comment-dots" 
		},null,-1)),(0,e.createTextVNode)(" "+(0,e.toDisplayString)(C.value.comments),1)])])])])):(0,e.createCommentVNode)("v-if",!0),(0,e.createCommentVNode)(" \u70ED\u641C\u677F\u5757\u7279\u6B8A\u663E\u793A\uFF08\u5E26\u6392\u540D\uFF09 "),t.value==="trending"?((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,{
			key:1 
		},(0,e.renderList)(E.value,(y,M)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:y.title,class:"post-item trending-item",onClick:B=>l(y) 
		},[(0,e.createElementVNode)("div",{
			class:(0,e.normalizeClass)(["trending-rank",$(M)]) 
		},(0,e.toDisplayString)(M+1),3),(0,e.createElementVNode)("div",Vv,[(0,e.createElementVNode)("h2",Dv,(0,e.toDisplayString)(y.title),1),(0,e.createElementVNode)("p",Sv,(0,e.toDisplayString)(y.content),1),(0,e.createElementVNode)("div",zv,[(0,e.createElementVNode)("div",Mv,[(0,e.createElementVNode)("span",Iv,(0,e.toDisplayString)(y.author),1),(0,e.createElementVNode)("span",Tv,(0,e.toDisplayString)(y.category),1)]),(0,e.createElementVNode)("div",jv,[y.hot?((0,e.openBlock)(),(0,e.createElementBlock)("span",Yv,[R[15]||(R[15]=(0,e.createElementVNode)("i",{
			class:"fas fa-fire" 
		},null,-1)),(0,e.createTextVNode)(" "+(0,e.toDisplayString)(y.hot),1)])):(0,e.createCommentVNode)("v-if",!0),(0,e.createElementVNode)("span",Gv,[R[16]||(R[16]=(0,e.createElementVNode)("i",{
			class:"fas fa-eye" 
		},null,-1)),(0,e.createTextVNode)(" "+(0,e.toDisplayString)(y.views),1)]),(0,e.createElementVNode)("span",Uv,[R[17]||(R[17]=(0,e.createElementVNode)("i",{
			class:"fas fa-comment-dots" 
		},null,-1)),(0,e.createTextVNode)(" "+(0,e.toDisplayString)(y.comments),1)])])])])],8,Nv))),128)):((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{
			key:2 
		},[(0,e.createCommentVNode)(" \u666E\u901A\u5E16\u5B50\uFF08\u9644\u8FD1/\u53D1\u73B0\u677F\u5757\uFF09 "),((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(E.value,y=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:y.title,class:"post-item",onClick:M=>l(y) 
		},[(0,e.createElementVNode)("h2",Pv,(0,e.toDisplayString)(y.title),1),(0,e.createElementVNode)("p",qv,(0,e.toDisplayString)(y.content),1),(0,e.createElementVNode)("div",_v,[(0,e.createElementVNode)("div",$v,[(0,e.createElementVNode)("span",Lv,(0,e.toDisplayString)(y.author),1),(0,e.createElementVNode)("span",Rv,(0,e.toDisplayString)(y.category),1)]),(0,e.createElementVNode)("div",Ov,[(0,e.createElementVNode)("span",Xv,[R[18]||(R[18]=(0,e.createElementVNode)("i",{
			class:"fas fa-eye" 
		},null,-1)),(0,e.createTextVNode)(" "+(0,e.toDisplayString)(y.views),1)]),(0,e.createElementVNode)("span",Qv,[R[19]||(R[19]=(0,e.createElementVNode)("i",{
			class:"fas fa-comment-dots" 
		},null,-1)),(0,e.createTextVNode)(" "+(0,e.toDisplayString)(y.comments),1)]),(0,e.createElementVNode)("span",Zv,[R[20]||(R[20]=(0,e.createElementVNode)("i",{
			class:"fas fa-thumbs-up" 
		},null,-1)),(0,e.createTextVNode)(" "+(0,e.toDisplayString)(y.likes),1)])])])],8,Wv))),128))],64))])]),(0,e.createCommentVNode)(" \u53D1\u5E16\u6309\u94AE "),(0,e.createElementVNode)("button",{
			class:"new-post-btn",onClick:R[2]||(R[2]=y=>S.value=!0) 
		},[...R[21]||(R[21]=[(0,e.createElementVNode)("i",{
			class:"fas fa-pen-to-square" 
		},null,-1),(0,e.createTextVNode)(" \u53D1\u8868\u65B0\u5E16 ",-1)])]),(0,e.createCommentVNode)(" \u53D1\u5E03\u5E16\u5B50\u5F39\u7A97 "),(0,e.createVNode)(e.Transition,{
			name:"fade" 
		},{
			default:(0,e.withCtx)(()=>[S.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",{
				key:0,class:"post-modal-overlay",onClick:(0,e.withModifiers)(oe,["self"]) 
			},[(0,e.createElementVNode)("div",Hv,[(0,e.createElementVNode)("div",{
				class:"post-modal-header" 
			},[R[23]||(R[23]=(0,e.createElementVNode)("span",{
				class:"post-modal-title" 
			},"\u53D1\u5E03\u65B0\u5E16",-1)),(0,e.createElementVNode)("button",{
				class:"post-modal-close",onClick:oe 
			},[...R[22]||(R[22]=[(0,e.createElementVNode)("i",{
				class:"fas fa-times" 
			},null,-1)])])]),(0,e.createElementVNode)("div",Jv,[(0,e.withDirectives)((0,e.createElementVNode)("input",{
				"onUpdate:modelValue":R[3]||(R[3]=y=>Z.value=y),class:"post-title-input",placeholder:"\u5E16\u5B50\u6807\u9898" 
			},null,512),[[e.vModelText,Z.value]]),(0,e.withDirectives)((0,e.createElementVNode)("select",{
				"onUpdate:modelValue":R[4]||(R[4]=y=>te.value=y),class:"post-category-select" 
			},[R[24]||(R[24]=(0,e.createElementVNode)("option",{
				value:"" 
			},"\u9009\u62E9\u5206\u7C7B",-1)),((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(n,y=>(0,e.createElementVNode)("option",{
				key:y.id,value:y.id 
			},(0,e.toDisplayString)(y.name),9,Kv)),64))],512),[[e.vModelSelect,te.value]]),(0,e.withDirectives)((0,e.createElementVNode)("textarea",{
				"onUpdate:modelValue":R[5]||(R[5]=y=>X.value=y),class:"post-content-input",placeholder:"\u5206\u4EAB\u4F60\u7684\u60F3\u6CD5...",rows:"5" 
			},null,512),[[e.vModelText,X.value]])]),(0,e.createElementVNode)("div",ex,[(0,e.createElementVNode)("button",{
				class:"post-cancel-btn",onClick:oe 
			},"\u53D6\u6D88"),(0,e.createElementVNode)("button",{
				class:"post-submit-btn",disabled:!Z.value.trim()||!te.value||!X.value.trim()||K.value,onClick:le 
			},[K.value?((0,e.openBlock)(),(0,e.createElementBlock)("i",tx)):((0,e.openBlock)(),(0,e.createElementBlock)("span",ax,"\u53D1\u5E03"))],8,nx)])])])):(0,e.createCommentVNode)("v-if",!0)]),_:1 
		})],64))])) 
	} 
});
Fe(2161);
const ox=(0,Ye.A)(rx,[["__scopeId","data-v-b06db7de"]]),ix={
	class:"app-home-screen" 
},sx={
	class:"widget-container" 
},lx={
	class:"time" 
},cx={
	class:"date" 
},Ax={
	class:"widget widget-weather" 
},dx={
	class:"temp" 
},px={
	class:"condition" 
},Cx={
	class:"app-grid" 
},mx={
	class:"bottom-bar" 
},gx=(0,e.defineComponent)({
	__name:"index",setup(a){
		const r=n=>{
			pe.activeApp=n 
		},t=()=>{
			pe.phone.timeJumpModalOpen=!0 
		};return(n,o)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",ix,[(0,e.createCommentVNode)(" Widgets "),(0,e.createElementVNode)("div",sx,[(0,e.createElementVNode)("div",{
			class:"widget widget-clock",onClick:t 
		},[(0,e.createElementVNode)("div",lx,(0,e.toDisplayString)((0,e.unref)(pe).phone.time),1),(0,e.createElementVNode)("div",cx,(0,e.toDisplayString)((0,e.unref)(pe).phone.date),1)]),(0,e.createElementVNode)("div",Ax,[(0,e.createElementVNode)("div",dx,(0,e.toDisplayString)((0,e.unref)(pe).phone.weather.temp),1),(0,e.createElementVNode)("div",px,(0,e.toDisplayString)((0,e.unref)(pe).phone.weather.condition),1)])]),(0,e.createCommentVNode)(" App Grid "),(0,e.createElementVNode)("div",Cx,[(0,e.createElementVNode)("div",{
			class:"app-block",onClick:o[0]||(o[0]=s=>r("chat")) 
		},[...o[14]||(o[14]=[(0,e.createElementVNode)("div",{
			class:"icon-container" 
		},[(0,e.createCommentVNode)(" Chat Icon "),(0,e.createElementVNode)("i",{
			class:"fas fa-comments" 
		})],-1),(0,e.createElementVNode)("span",null,"\u6D88\u606F",-1)])]),(0,e.createElementVNode)("div",{
			class:"app-block",onClick:o[1]||(o[1]=s=>r("forum")) 
		},[...o[15]||(o[15]=[(0,e.createElementVNode)("div",{
			class:"icon-container" 
		},[(0,e.createCommentVNode)(" Forum Icon "),(0,e.createElementVNode)("i",{
			class:"fas fa-users" 
		})],-1),(0,e.createElementVNode)("span",null,"\u8BBA\u575B",-1)])]),(0,e.createElementVNode)("div",{
			class:"app-block",onClick:o[2]||(o[2]=s=>r("dynamic")) 
		},[...o[16]||(o[16]=[(0,e.createElementVNode)("div",{
			class:"icon-container" 
		},[(0,e.createCommentVNode)(" Dynamic Feed Icon "),(0,e.createElementVNode)("i",{
			class:"fas fa-rss" 
		})],-1),(0,e.createElementVNode)("span",null,"\u52A8\u6001",-1)])]),(0,e.createElementVNode)("div",{
			class:"app-block",onClick:o[3]||(o[3]=s=>r("map")) 
		},[...o[17]||(o[17]=[(0,e.createElementVNode)("div",{
			class:"icon-container" 
		},[(0,e.createCommentVNode)(" Map Icon "),(0,e.createElementVNode)("i",{
			class:"fas fa-map-marked-alt" 
		})],-1),(0,e.createElementVNode)("span",null,"\u5730\u56FE",-1)])]),(0,e.createElementVNode)("div",{
			class:"app-block",onClick:o[4]||(o[4]=s=>r("music")) 
		},[...o[18]||(o[18]=[(0,e.createElementVNode)("div",{
			class:"icon-container" 
		},[(0,e.createCommentVNode)(" Music Icon "),(0,e.createElementVNode)("i",{
			class:"fas fa-music" 
		})],-1),(0,e.createElementVNode)("span",null,"\u97F3\u4E50",-1)])]),(0,e.createElementVNode)("div",{
			class:"app-block",onClick:o[5]||(o[5]=s=>r("live")) 
		},[...o[19]||(o[19]=[(0,e.createElementVNode)("div",{
			class:"icon-container" 
		},[(0,e.createCommentVNode)(" Live Icon "),(0,e.createElementVNode)("i",{
			class:"fas fa-video" 
		})],-1),(0,e.createElementVNode)("span",null,"\u76F4\u64AD",-1)])]),(0,e.createElementVNode)("div",{
			class:"app-block",onClick:o[6]||(o[6]=s=>r("camera")) 
		},[...o[20]||(o[20]=[(0,e.createElementVNode)("div",{
			class:"icon-container" 
		},[(0,e.createCommentVNode)(" Camera Icon "),(0,e.createElementVNode)("i",{
			class:"fas fa-camera" 
		})],-1),(0,e.createElementVNode)("span",null,"\u76F8\u673A",-1)])]),(0,e.createElementVNode)("div",{
			class:"app-block",onClick:o[7]||(o[7]=s=>r("calendar")) 
		},[...o[21]||(o[21]=[(0,e.createElementVNode)("div",{
			class:"icon-container" 
		},[(0,e.createCommentVNode)(" Calendar Icon "),(0,e.createElementVNode)("i",{
			class:"fas fa-calendar-alt" 
		})],-1),(0,e.createElementVNode)("span",null,"\u65E5\u5386",-1)])]),(0,e.createElementVNode)("div",{
			class:"app-block",onClick:o[8]||(o[8]=s=>r("diary")) 
		},[...o[22]||(o[22]=[(0,e.createElementVNode)("div",{
			class:"icon-container" 
		},[(0,e.createCommentVNode)(" Diary Icon "),(0,e.createElementVNode)("i",{
			class:"fas fa-book" 
		})],-1),(0,e.createElementVNode)("span",null,"\u65E5\u8BB0",-1)])]),(0,e.createElementVNode)("div",{
			class:"app-block",onClick:o[9]||(o[9]=s=>r("assist")) 
		},[...o[23]||(o[23]=[(0,e.createElementVNode)("div",{
			class:"icon-container" 
		},[(0,e.createCommentVNode)(" Assist Icon "),(0,e.createElementVNode)("i",{
			class:"fas fa-toolbox" 
		})],-1),(0,e.createElementVNode)("span",null,"\u8F85\u52A9\u529F\u80FD",-1)])]),(0,e.createElementVNode)("div",{
			class:"app-block",onClick:o[91]||(o[91]=s=>r("night"))
		},[...o[92]||(o[92]=[(0,e.createElementVNode)("div",{
			class:"icon-container"
		},[(0,e.createCommentVNode)(" NightCity Icon "),(0,e.createElementVNode)("i",{
			class:"fas fa-moon"
		})],-1),(0,e.createElementVNode)("span",null,"\u4E0D\u591C\u57CE",-1)])])]),(0,e.createCommentVNode)(" Bottom Dock "),(0,e.createElementVNode)("div",mx,[(0,e.createElementVNode)("div",{
			class:"app",onClick:o[10]||(o[10]=s=>r("phone")) 
		},[...o[24]||(o[24]=[(0,e.createElementVNode)("div",{
			class:"icon-container" 
		},[(0,e.createCommentVNode)(" Phone/Chat Icon "),(0,e.createElementVNode)("i",{
			class:"fas fa-phone-alt" 
		})],-1),(0,e.createElementVNode)("span",null,"\u7535\u8BDD",-1)])]),(0,e.createElementVNode)("div",{
			class:"app",onClick:o[11]||(o[11]=s=>r("email")) 
		},[...o[25]||(o[25]=[(0,e.createElementVNode)("div",{
			class:"icon-container" 
		},[(0,e.createCommentVNode)(" Mail Icon "),(0,e.createElementVNode)("i",{
			class:"fas fa-envelope" 
		})],-1),(0,e.createElementVNode)("span",null,"\u90AE\u7BB1",-1)])]),(0,e.createElementVNode)("div",{
			class:"app",onClick:o[12]||(o[12]=s=>r("browser")) 
		},[...o[26]||(o[26]=[(0,e.createElementVNode)("div",{
			class:"icon-container" 
		},[(0,e.createCommentVNode)(" Compass/Browser Icon "),(0,e.createElementVNode)("i",{
			class:"fas fa-compass" 
		})],-1),(0,e.createElementVNode)("span",null,"\u6D4F\u89C8\u5668",-1)])]),(0,e.createElementVNode)("div",{
			class:"app",onClick:o[13]||(o[13]=s=>r("settings")) 
		},[...o[27]||(o[27]=[(0,e.createElementVNode)("div",{
			class:"icon-container" 
		},[(0,e.createCommentVNode)(" Settings Icon "),(0,e.createElementVNode)("i",{
			class:"fas fa-cog" 
		})],-1),(0,e.createElementVNode)("span",null,"\u8BBE\u7F6E",-1)])])])])) 
	} 
});
Fe(8770);
const ux=(0,Ye.A)(gx,[["__scopeId","data-v-7485b218"]]),fx={
	class:"live-list-container" 
},bx={
	key:0,class:"loading-overlay" 
},vx={
	class:"live-header" 
},xx=["disabled"],hx={
	class:"category-tabs" 
},Bx=["onClick"],yx={
	class:"live-list" 
},kx=["onClick"],Ex={
	class:"card-cover" 
},wx=["src"],Fx={
	key:0,class:"fas fa-circle live-dot" 
},Nx={
	class:"viewer-count" 
},Vx=["disabled","onClick"],Dx={
	key:0,class:"fas fa-redo" 
},Sx={
	key:1,class:"fas fa-spinner fa-spin" 
},zx={
	class:"card-info" 
},Mx={
	class:"info-top" 
},Ix=["src"],Tx={
	class:"info-text" 
},jx={
	class:"room-title" 
},Yx={
	class:"streamer-name" 
},Gx={
	class:"info-stats" 
},Ux={
	class:"stat-item" 
},Wx={
	class:"stat-item" 
},Px=(0,e.defineComponent)({
	__name:"LiveList",emits:["back","enter-room"],setup(a,{
		emit:r 
	}){
		const t=r,n={
			rooms:[] 
		},o=(0,e.ref)(!1),s=(0,e.ref)(null),i=(0,e.computed)(()=>dn.data?.rooms||n.rooms||[]),l=(0,e.ref)([{
			key:"all",label:"\u63A8\u8350" 
		},{
			key:"live",label:"\u76F4\u64AD\u4E2D" 
		},{
			key:"game",label:"\u6E38\u620F" 
		},{
			key:"music",label:"\u97F3\u4E50" 
		},{
			key:"chat",label:"\u804A\u5929" 
		}]),c=(0,e.ref)("all"),A=(0,e.computed)(()=>c.value==="all"?i.value:c.value==="live"?i.value.filter(S=>S.status==="\u76F4\u64AD\u4E2D"):i.value),p=S=>S>=1e4?(S/1e4).toFixed(1)+"w":S>=1e3?(S/1e3).toFixed(1)+"k":S.toString(),C=(0,e.ref)({}),E=S=>`${S.name}::${S.title}`,$=S=>!!C.value[E(S)];async function O(){
			dn.data=null,dn.loaded=!1,dn.error=null,o.value=!0,s.value=null;try{
				await Qa(!0),dn.error&&(s.value=dn.error) 
			}catch(S){
				s.value=S instanceof Error?S.message:"\u5237\u65B0\u5931\u8D25" 
			}finally{
				o.value=!1 
			} 
		}(0,e.onMounted)(()=>{
			dn.loaded||(async function(){
				o.value=!0,s.value=null;try{
					await Qa(),dn.error&&(s.value=dn.error) 
				}catch(S){
					s.value=S instanceof Error?S.message:"\u52A0\u8F7D\u5931\u8D25" 
				}finally{
					o.value=!1 
				} 
			})() 
		});const w=()=>{
			(0,kn.lP)(),o.value=!1,t("back") 
		};return(S,Z)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",fx,[(0,e.createCommentVNode)(" \u52A0\u8F7D\u72B6\u6001\u906E\u7F69 "),(0,e.createVNode)(e.Transition,{
			name:"fade" 
		},{
			default:(0,e.withCtx)(()=>[o.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",bx,[(0,e.createElementVNode)("div",{
				class:"loading-spinner" 
			},[Z[3]||(Z[3]=(0,e.createElementVNode)("i",{
				class:"fas fa-spinner fa-spin" 
			},null,-1)),Z[4]||(Z[4]=(0,e.createElementVNode)("span",null,"\u6B63\u5728\u52A0\u8F7D\u76F4\u64AD\u5217\u8868...",-1)),(0,e.createElementVNode)("button",{
				class:"abort-btn",onClick:w 
			},[...Z[2]||(Z[2]=[(0,e.createElementVNode)("i",{
				class:"fas fa-stop" 
			},null,-1),(0,e.createElementVNode)("span",null,"\u7EC8\u6B62\u751F\u6210",-1)])])])])):(0,e.createCommentVNode)("v-if",!0)]),_:1 
		}),(0,e.createCommentVNode)(" \u9519\u8BEF\u63D0\u793A "),(0,e.createVNode)(e.Transition,{
			name:"slide-down" 
		},{
			default:(0,e.withCtx)(()=>[s.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",{
				key:0,class:"error-toast",onClick:Z[0]||(Z[0]=te=>s.value=null) 
			},[Z[5]||(Z[5]=(0,e.createElementVNode)("i",{
				class:"fas fa-exclamation-triangle" 
			},null,-1)),(0,e.createElementVNode)("span",null,(0,e.toDisplayString)(s.value),1)])):(0,e.createCommentVNode)("v-if",!0)]),_:1 
		}),(0,e.createCommentVNode)(" \u5934\u90E8 "),(0,e.createElementVNode)("div",vx,[(0,e.createElementVNode)("button",{
			class:"back-btn",onClick:Z[1]||(Z[1]=te=>S.$emit("back")) 
		},[...Z[6]||(Z[6]=[(0,e.createElementVNode)("i",{
			class:"fas fa-chevron-left" 
		},null,-1)])]),Z[7]||(Z[7]=(0,e.createElementVNode)("h1",{
			class:"header-title" 
		},"\u76F4\u64AD",-1)),(0,e.createElementVNode)("button",{
			class:"refresh-btn",disabled:o.value,onClick:O 
		},[(0,e.createElementVNode)("i",{
			class:(0,e.normalizeClass)(["fas fa-sync-alt",{
				"fa-spin":o.value 
			}]) 
		},null,2)],8,xx)]),(0,e.createCommentVNode)(" \u5206\u7C7B\u6807\u7B7E "),(0,e.createElementVNode)("div",hx,[((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(l.value,te=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:te.key,class:(0,e.normalizeClass)(["tab-item",{
				active:c.value===te.key 
			}]),onClick:X=>c.value=te.key 
		},(0,e.toDisplayString)(te.label),11,Bx))),128))]),(0,e.createCommentVNode)(" \u76F4\u64AD\u5217\u8868 - \u5355\u5217\u5E03\u5C40 "),(0,e.createElementVNode)("div",yx,[((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(A.value,(te,X)=>{
			return(0,e.openBlock)(),(0,e.createElementBlock)("div",{
				key:X,class:"live-card",onClick:le=>(ce=>{
					console.log("\u8FDB\u5165\u76F4\u64AD\u95F4:",ce.name),t("enter-room",ce) 
				})(te) 
			},[(0,e.createCommentVNode)(" \u5C01\u9762\u56FE "),(0,e.createElementVNode)("div",Ex,[((oe=te.image,r=(0,Ue.jH)(oe)||(/^(https?:|data:|blob:|tauri:)/.test(oe)?oe:""))?((0,e.openBlock)(),(0,e.createElementBlock)("img",{
				src:r,alt:"cover" 
			},null,8,wx)):((0,e.openBlock)(),(0,e.createElementBlock)("div",{
				style:"position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,#1a1a2e,#16213e)" 
			},[(0,e.createElementVNode)("i",{
				class:"fas fa-image",style:"font-size:30px;color:rgba(255,255,255,0.2)"
			})]))),(0,e.createElementVNode)("div",{
				class:(0,e.normalizeClass)(["live-badge",{
					ended:te.status==="\u5DF2\u7ED3\u675F" 
				}]) 
			},[te.status==="\u76F4\u64AD\u4E2D"?((0,e.openBlock)(),(0,e.createElementBlock)("i",Fx)):(0,e.createCommentVNode)("v-if",!0),(0,e.createTextVNode)(" "+(0,e.toDisplayString)(te.status),1)],2),(0,e.createElementVNode)("div",Nx,[Z[8]||(Z[8]=(0,e.createElementVNode)("i",{
				class:"fas fa-eye" 
			},null,-1)),(0,e.createTextVNode)(" "+(0,e.toDisplayString)(p(te.viewers)),1)]),te.prompt?((0,e.openBlock)(),(0,e.createElementBlock)("button",{
				key:0,class:"cover-generate-btn",disabled:$(te),title:"\u91CD\u65B0\u751F\u6210\u5C01\u9762",onClick:(0,e.withModifiers)(le=>(async ce=>{
					if($(ce))return;const H=dn.data;if(!H||!Array.isArray(H.rooms))return void toastr.error("\u76F4\u64AD\u5217\u8868\u672A\u52A0\u8F7D\uFF0C\u65E0\u6CD5\u751F\u56FE");if(!ce.prompt)return void toastr.warning("\u8BE5\u76F4\u64AD\u95F4\u6CA1\u6709 prompt\uFF0C\u65E0\u6CD5\u751F\u56FE");const pre=(0,Fn.IG.prepare)("live-list",ce.prompt);if(!pre.ok)return void toastr.warning(pre.error);const M=pre.promptText,T=E(ce);C.value[T]=!0;try{
						const{
							imageUrl:P 
						}=await(0,Fn.IG.run)(pre,{
							uploadCharacterName:String(ce.name||"") 
						});ce.image=P,await dt("liveList",H)||console.warn("[LiveList] \u672A\u627E\u5230 liveList \u539F\u697C\u5C42\uFF0C\u5C01\u9762\u66F4\u65B0\u4E0D\u4F1A\u6301\u4E45\u5316"),toastr.success("\u5C01\u9762\u5DF2\u66F4\u65B0");try{const $t=globalThis.__phoneAddToGallery;if(typeof $t==="function"&&P)$t({url:String(P),content:String(ce.title||ce.name||"").slice(0,60),prompt:String(M||"")})}catch($t){} 
					}catch(N){
						console.error("[LiveList] \u751F\u56FE\u5931\u8D25:",N),toastr.error("\u751F\u56FE\u5931\u8D25: "+(N instanceof Error?N.message:"\u672A\u77E5\u9519\u8BEF")) 
					}finally{
						C.value[T]=!1 
					} 
				})(te),["stop"]) 
			},[$(te)?((0,e.openBlock)(),(0,e.createElementBlock)("i",Sx)):((0,e.openBlock)(),(0,e.createElementBlock)("i",Dx))],8,Vx)):(0,e.createCommentVNode)("v-if",!0)]),(0,e.createCommentVNode)(" \u4FE1\u606F\u533A "),(0,e.createElementVNode)("div",zx,[(0,e.createElementVNode)("div",Mx,[(0,e.createElementVNode)("img",{
				src:(K=te.name,(0,Ue.wH)(K)),class:"streamer-avatar",alt:"avatar" 
			},null,8,Ix),(0,e.createElementVNode)("div",Tx,[(0,e.createElementVNode)("div",jx,(0,e.toDisplayString)(te.title),1),(0,e.createElementVNode)("div",Yx,(0,e.toDisplayString)(te.name),1)])]),(0,e.createElementVNode)("div",Gx,[(0,e.createElementVNode)("span",Ux,[Z[9]||(Z[9]=(0,e.createElementVNode)("i",{
				class:"fas fa-heart" 
			},null,-1)),(0,e.createTextVNode)(" "+(0,e.toDisplayString)(p(te.likes)),1)]),(0,e.createElementVNode)("span",Wx,[Z[10]||(Z[10]=(0,e.createElementVNode)("i",{
				class:"fas fa-user-plus" 
			},null,-1)),(0,e.createTextVNode)(" "+(0,e.toDisplayString)(p(te.followers)),1)])])])],8,kx);var K,oe 
		}),128))])])) 
	} 
});
Fe(2573);
const qx=(0,Ye.A)(Px,[["__scopeId","data-v-9aadda54"]]),_x={
	class:"live-room-container" 
},$x={
	key:0,class:"loading-overlay" 
},Lx={
	class:"top-bar" 
},Rx={
	class:"streamer-info" 
},Ox=["src"],Xx={
	class:"streamer-detail" 
},Qx={
	class:"streamer-name" 
},Zx={
	class:"follower-count" 
},Hx={
	class:"video-area",style:{
		position:"relative",width:"100%","min-height":"200px",background:"#000" 
	} 
},Jx=["src"],Kx=["disabled"],e1={
	key:0,class:"fas fa-redo" 
},n1={
	key:1,class:"fas fa-spinner fa-spin" 
},t1={
	class:"viewer-badge" 
},a1={
	class:"barrage-overlay",style:{
		position:"absolute",top:"0",left:"0",right:"0",bottom:"0",overflow:"hidden","pointer-events":"none" 
	} 
},r1={
	style:{
		color:"#7dd3fc","margin-right":"6px" 
	} 
},o1={
	style:{
		"margin-right":"6px" 
	} 
},i1={
	style:{
		background:"rgba(255,255,255,0.2)",padding:"1px 6px","border-radius":"10px","font-size":"11px","margin-right":"6px" 
	} 
},s1={
	class:"room-info" 
},l1={
	class:"room-title" 
},c1={
	class:"room-desc" 
},A1={
	class:"room-stats" 
},d1={
	class:"stat" 
},p1={
	class:"stat" 
},C1={
	class:"section-title" 
},m1={
	class:"content-indicator" 
},g1={
	class:"live-content-box" 
},u1={
	class:"content-dialogue" 
},f1={
	class:"content-state" 
},b1={
	class:"section-title" 
},v1={
	class:"thought-hint" 
},x1={
	key:0,class:"superchat-section" 
},h1={
	class:"superchat-list" 
},B1=["src"],y1={
	class:"sc-content" 
},k1={
	class:"sc-header" 
},E1={
	class:"sc-name" 
},w1={
	class:"sc-amount" 
},F1={
	class:"sc-text" 
},N1={
	class:"ranking-section" 
},V1={
	class:"ranking-list" 
},D1=["src"],S1={
	class:"rank-name" 
},z1={
	class:"rank-score" 
},M1={
	class:"chat-section" 
},I1={
	class:"chat-list" 
},T1={
	class:"chat-name" 
},j1={
	class:"chat-text" 
},Y1={
	class:"bottom-bar" 
},G1={
	class:"input-area" 
},U1={
	class:"action-buttons" 
},W1={
	class:"gift-content" 
},P1={
	class:"gift-header" 
},q1={
	class:"anonymous-toggle" 
},_1={
	class:"toggle-label" 
},$1={
	class:"gift-grid" 
},L1=["onClick"],R1={
	class:"gift-icon" 
},O1={
	class:"gift-name" 
},X1={
	class:"gift-price" 
},Q1={
	class:"superchat-content" 
},Z1={
	class:"superchat-header" 
},H1={
	class:"superchat-form" 
},J1={
	class:"anonymous-toggle" 
},K1={
	class:"toggle-label" 
},eh={
	class:"amount-section" 
},nh={
	class:"amount-options" 
},th=["onClick"],ah={
	class:"message-section" 
},rh={
	class:"char-count" 
},oh=(0,e.defineComponent)({
	__name:"LiveRoom",props:{
		streamerName:{},roomTitle:{} 
	},emits:["back"],setup(a){
		function r(){
			try{
				const h=getVariables({
					type:"character" 
				})||{},d=Te().get(h,"phone_data")||{};if(d?.user?.name)return d.user.name;const b=SillyTavern.name1;if(b)return b 
			}catch(h){
				console.warn("[LiveRoom] \u65E0\u6CD5\u8BFB\u53D6\u7528\u6237\u59D3\u540D:",h) 
			}
			return"\u6211" 
		}
		const t=a,n=()=>{
			(0,kn.lP)(),o.value=!1 
		},o=(0,e.ref)(!1),s=(0,e.ref)(null),i=(0,e.ref)({
			streamer:"",roomTitle:"",roomDesc:"",viewers:0,likes:0,followers:0,image:"",thought:"",contents:[{
				dialogue:"",state:"" 
			}],barrage:[],superchat:[],ranking:[] 
		}),l=(0,e.ref)([{
			icon:"\u{1F339}",name:"\u73AB\u7470",price:1 
		},{
			icon:"\u{1F496}",name:"\u7231\u5FC3",price:5 
		},{
			icon:"\u{1F36C}",name:"\u7CD6\u679C",price:10 
		},{
			icon:"\u{1F381}",name:"\u793C\u76D2",price:20 
		},{
			icon:"\u{1F31F}",name:"\u661F\u661F",price:50 
		},{
			icon:"\u{1F680}",name:"\u706B\u7BAD",price:100 
		},{
			icon:"\u{1F48E}",name:"\u94BB\u77F3",price:200 
		},{
			icon:"\u{1F451}",name:"\u7687\u51A0",price:500 
		},{
			icon:"\u{1F984}",name:"\u72EC\u89D2\u517D",price:1e3 
		},{
			icon:"\u{1F3F0}",name:"\u57CE\u5821",price:2e3 
		},{
			icon:"\u{1F308}",name:"\u5F69\u8679",price:5e3 
		},{
			icon:"\u{1F6A2}",name:"\u6E38\u8247",price:1e4 
		}]),c=(0,e.ref)(!1),A=(0,e.ref)(!1),p=(0,e.ref)(""),C=(0,e.ref)(!1),E=(0,e.ref)(!1),$=(0,e.ref)(30),O=(0,e.ref)(""),w=(0,e.ref)(0),S=(0,e.ref)(!0),Z=(0,e.ref)(!1),te=(0,e.computed)(()=>i.value.contents[w.value]),X=()=>{
			w.value=(w.value+1)%i.value.contents.length 
		},K=()=>{
			S.value=!S.value 
		},oe=(0,e.computed)(()=>i.value.barrage.slice(0,3)),le=h=>h>=1e4?(h/1e4).toFixed(1)+"w":h>=1e3?(h/1e3).toFixed(1)+"k":h.toString(),ce=h=>(0,Ue.wH)(h),H=(0,e.ref)(!1),se=async()=>{
			if(H.value)return;const h=i.value?.prompt;if(!h)return void toastr.warning("\u8BE5\u76F4\u64AD\u95F4\u6CA1\u6709 prompt\uFF0C\u65E0\u6CD5\u751F\u56FE");const pre=(0,Fn.IG.prepare)("live-room",h);if(!pre.ok)return void toastr.warning(pre.error);const u=pre.promptText;{
				H.value=!0;try{
					const{
						imageUrl:v
					}=await(0,Fn.IG.run)(pre,{
						uploadCharacterName:t.streamerName||i.value.streamer
					});i.value.image=v,await Ta("live",t.streamerName||i.value.streamer,i.value)||console.warn("[LiveRoom] \u672A\u627E\u5230 live \u539F\u697C\u5C42\uFF0C\u753B\u9762\u66F4\u65B0\u4E0D\u4F1A\u6301\u4E45\u5316"),toastr.success("\u753B\u9762\u5DF2\u66F4\u65B0");try{const $t=globalThis.__phoneAddToGallery;if(typeof $t==="function"&&v)$t({url:String(v),content:String(i.value.title||i.value.streamer||"").slice(0,60),prompt:String(u||"")})}catch($t){} 
				}catch(q){
					console.error("[LiveRoom] \u751F\u56FE\u5931\u8D25:",q),toastr.error("\u751F\u56FE\u5931\u8D25: "+(q instanceof Error?q.message:"\u672A\u77E5\u9519\u8BEF")) 
				}finally{
					H.value=!1
				}
			}
		},R=()=>{
			c.value=!c.value
		},y=()=>{
			A.value=!A.value,A.value?i.value.likes++:i.value.likes-- 
		},M=(0,e.ref)(!1);async function B(h){
			if(t.streamerName&&t.roomTitle){
				M.value=!0;try{
					console.info("[LiveRoom] \u89E6\u53D1AI\u56DE\u590D\uFF0C\u7528\u6237\u884C\u4E3A:",h);const d=await(0,wn.fetchLiveDataFromAi)(t.streamerName,t.roomTitle,h);d.success&&d.data?(i.value=d.data,await Wn("live",t.streamerName,d.data),console.info("[LiveRoom] AI\u56DE\u590D\u6210\u529F")):console.error("[LiveRoom] AI\u56DE\u590D\u5931\u8D25:",d.error) 
				}catch(d){
					console.error("[LiveRoom] AI\u56DE\u590D\u5F02\u5E38:",d) 
				}finally{
					M.value=!1 
				} 
			}else console.warn("[LiveRoom] \u65E0\u6CD5\u89E6\u53D1AI\u56DE\u590D\uFF1A\u7F3A\u5C11\u4E3B\u64AD\u4FE1\u606F") 
		}
		const T=async()=>{
			if(p.value.trim()){
				const h=r(),d=p.value.trim();i.value.barrage.unshift({
					name:h,c:d 
				});const b=`${h}\u53D1\u9001\u5F39\u5E55\uFF1A${d}`;p.value="",await B(b) 
			} 
		},N=async()=>{
			if(O.value.trim()&&$.value>0){
				const h=Z.value?"\u533F\u540D\u7528\u6237":r(),d=O.value.trim(),b=$.value;i.value.superchat.unshift({
					name:h,amount:b,c:d 
				});const m=`${h}\u53D1\u9001\u9192\u76EE\u7559\u8A00\uFF1A${d}\uFF08\xA5${b}\uFF09`;O.value="",$.value=30,E.value=!1,await B(m) 
			} 
		},P=h=>{
			console.error("[LiveRoom] \u56FE\u7247\u52A0\u8F7D\u5931\u8D25:",i.value.image,h) 
		},U=()=>{
			console.log("[LiveRoom] \u56FE\u7247\u52A0\u8F7D\u6210\u529F:",i.value.image) 
		};return(0,e.onMounted)(()=>{
			setTimeout(()=>{
				(async function(){
					if(t.streamerName&&t.roomTitle){
						o.value=!0,s.value=null;try{
							const{
								fetchLiveDataFromAi:h,loadApiConfigForView:d 
							}=await Promise.resolve().then(Fe.bind(Fe,112)),b=d("live");if(!b.url||!b.key||!b.model)return void(s.value="\u8BF7\u5148\u5728\u8BBE\u7F6E\u4E2D\u914D\u7F6E API");const m=await h(t.streamerName,t.roomTitle);m.success&&m.data?(i.value=m.data,await Wn("live",t.streamerName,m.data)):s.value=m.error||"\u52A0\u8F7D\u5931\u8D25" 
						}catch(h){
							s.value=h instanceof Error?h.message:"\u52A0\u8F7D\u65F6\u53D1\u751F\u672A\u77E5\u9519\u8BEF" 
						}finally{
							o.value=!1 
						} 
					}else console.info("[LiveRoom] \u672A\u4F20\u5165\u4E3B\u64AD\u4FE1\u606F\uFF0C\u4F7F\u7528\u9ED8\u8BA4\u6570\u636E") 
				})() 
			},0) 
		}),(h,d)=>{
			return(0,e.openBlock)(),(0,e.createElementBlock)("div",_x,[(0,e.createCommentVNode)(" \u52A0\u8F7D\u72B6\u6001\u906E\u7F69 "),(0,e.createVNode)(e.Transition,{
				name:"fade" 
			},{
				default:(0,e.withCtx)(()=>[o.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",$x,[(0,e.createElementVNode)("div",{
					class:"loading-spinner" 
				},[d[13]||(d[13]=(0,e.createElementVNode)("i",{
					class:"fas fa-spinner fa-spin" 
				},null,-1)),d[14]||(d[14]=(0,e.createElementVNode)("span",null,"\u6B63\u5728\u52A0\u8F7D\u76F4\u64AD\u5185\u5BB9...",-1)),(0,e.createElementVNode)("button",{
					class:"abort-btn",onClick:n 
				},[...d[12]||(d[12]=[(0,e.createElementVNode)("i",{
					class:"fas fa-stop" 
				},null,-1),(0,e.createElementVNode)("span",null,"\u7EC8\u6B62\u751F\u6210",-1)])])])])):(0,e.createCommentVNode)("v-if",!0)]),_:1 
			}),(0,e.createCommentVNode)(" \u9519\u8BEF\u63D0\u793A "),(0,e.createVNode)(e.Transition,{
				name:"slide-down" 
			},{
				default:(0,e.withCtx)(()=>[s.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",{
					key:0,class:"error-toast",onClick:d[0]||(d[0]=m=>s.value=null) 
				},[d[15]||(d[15]=(0,e.createElementVNode)("i",{
					class:"fas fa-exclamation-triangle" 
				},null,-1)),(0,e.createElementVNode)("span",null,(0,e.toDisplayString)(s.value),1)])):(0,e.createCommentVNode)("v-if",!0)]),_:1 
			}),(0,e.createCommentVNode)(" \u9876\u90E8\u5BFC\u822A\u680F "),(0,e.createElementVNode)("div",Lx,[(0,e.createElementVNode)("button",{
				class:"back-btn",onClick:d[1]||(d[1]=m=>h.$emit("back")) 
			},[...d[16]||(d[16]=[(0,e.createElementVNode)("i",{
				class:"fas fa-chevron-left" 
			},null,-1)])]),(0,e.createElementVNode)("div",Rx,[(0,e.createElementVNode)("img",{
				src:ce(i.value.streamer),class:"streamer-avatar",alt:"avatar" 
			},null,8,Ox),(0,e.createElementVNode)("div",Xx,[(0,e.createElementVNode)("span",Qx,(0,e.toDisplayString)(i.value.streamer),1),(0,e.createElementVNode)("span",Zx,(0,e.toDisplayString)(le(i.value.followers))+" \u7C89\u4E1D",1)])]),(0,e.createElementVNode)("button",{
				class:(0,e.normalizeClass)(["follow-btn",{
					following:c.value 
				}]),onClick:R 
			},(0,e.toDisplayString)(c.value?"\u5DF2\u5173\u6CE8":"+ \u5173\u6CE8"),3)]),(0,e.createCommentVNode)(" \u76F4\u64AD\u89C6\u9891\u533A\u57DF "),(0,e.createElementVNode)("div",Hx,[((b=i.value.image,r=(0,Ue.jH)(b)||(/^(https?:|data:|blob:|tauri:)/.test(b)?b:""))?((0,e.openBlock)(),(0,e.createElementBlock)("img",{
				src:r,alt:"直播画面",style:{
					width:"100%",height:"100%","object-fit":"cover",display:"block" 
				},onError:P,onLoad:U 
			},null,40,Jx)):((0,e.openBlock)(),(0,e.createElementBlock)("div",{
				style:"position:absolute;inset:0;display:flex;align-items:center;justify-content:center" 
			},[(0,e.createElementVNode)("i",{
				class:"fas fa-image",style:"font-size:42px;color:rgba(255,255,255,0.22)"
			})]))),i.value.prompt?((0,e.openBlock)(),(0,e.createElementBlock)("button",{
				key:0,class:"live-image-generate-btn",disabled:H.value,title:"\u91CD\u65B0\u751F\u6210\u753B\u9762",onClick:(0,e.withModifiers)(se,["stop"]) 
			},[H.value?((0,e.openBlock)(),(0,e.createElementBlock)("i",n1)):((0,e.openBlock)(),(0,e.createElementBlock)("i",e1))],8,Kx)):(0,e.createCommentVNode)("v-if",!0),d[18]||(d[18]=(0,e.createElementVNode)("div",{
				class:"live-indicator" 
			},[(0,e.createElementVNode)("i",{
				class:"fas fa-circle" 
			}),(0,e.createTextVNode)(" \u76F4\u64AD\u4E2D ")],-1)),(0,e.createElementVNode)("div",t1,[d[17]||(d[17]=(0,e.createElementVNode)("i",{
				class:"fas fa-eye" 
			},null,-1)),(0,e.createTextVNode)(" "+(0,e.toDisplayString)(le(i.value.viewers)),1)]),(0,e.createCommentVNode)(" \u5F39\u5E55\u533A\u57DF - \u5728\u56FE\u7247\u4E0A\u6ED1\u8FC7 "),(0,e.createElementVNode)("div",a1,[(0,e.createCommentVNode)(" \u666E\u901A\u5F39\u5E55 - \u4F7F\u7528\u8F68\u9053 0, 2, 4, 6 "),((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(oe.value,(m,u)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{
				key:"n-"+m.name+"-"+m.c,class:"barrage-item",style:(0,e.normalizeStyle)({
					position:"absolute",top:2*u*24+10+"px",left:"100%",whiteSpace:"nowrap",padding:"2px 8px",borderRadius:"15px",backgroundColor:"rgba(0, 0, 0, 0.3)",fontSize:"11px",color:"#fff",animation:`barrageScroll ${6+Math.min(8,String(m.c).length/5)+1.5*u}s linear forwards`,animationDelay:0.8*u+"s" 
				}) 
			},[(0,e.createElementVNode)("span",r1,(0,e.toDisplayString)(m.name),1),(0,e.createElementVNode)("span",null,(0,e.toDisplayString)(m.c),1)],4))),128)),(0,e.createCommentVNode)(" \u9192\u76EE\u7559\u8A00\u5F39\u5E55 - \u4F7F\u7528\u8F68\u9053 1, 3 "),((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(i.value.superchat.slice(0,2),(m,u)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{
				key:"sc-"+m.name+"-"+m.c+"-"+m.amount,style:(0,e.normalizeStyle)({
					position:"absolute",top:24*(2*u+1)+10+"px",left:"100%",whiteSpace:"nowrap",padding:"2px 8px",borderRadius:"15px",background:m.amount>=100?"linear-gradient(135deg, #f59e0b, #fbbf24)":m.amount>=50?"linear-gradient(135deg, #ec4899, #f472b6)":"linear-gradient(135deg, #3b82f6, #60a5fa)",fontSize:"11px",color:"#fff",animation:`barrageScroll ${8+Math.min(10,String(m.c).length/4)+1.5*u}s linear forwards`,animationDelay:0.8*u+"s" 
				}) 
			},[(0,e.createElementVNode)("span",o1,(0,e.toDisplayString)(m.name),1),(0,e.createElementVNode)("span",i1,"\xA5"+(0,e.toDisplayString)(m.amount),1),(0,e.createElementVNode)("span",null,(0,e.toDisplayString)(m.c),1)],4))),128))])]),(0,e.createCommentVNode)(" \u76F4\u64AD\u95F4\u4FE1\u606F "),(0,e.createElementVNode)("div",s1,[(0,e.createElementVNode)("div",l1,(0,e.toDisplayString)(i.value.roomTitle),1),(0,e.createElementVNode)("div",c1,(0,e.toDisplayString)(i.value.roomDesc),1),(0,e.createElementVNode)("div",A1,[(0,e.createElementVNode)("span",d1,[d[19]||(d[19]=(0,e.createElementVNode)("i",{
				class:"fas fa-eye" 
			},null,-1)),(0,e.createTextVNode)(" "+(0,e.toDisplayString)(le(i.value.viewers))+" \u89C2\u770B",1)]),(0,e.createElementVNode)("span",p1,[d[20]||(d[20]=(0,e.createElementVNode)("i",{
				class:"fas fa-heart" 
			},null,-1)),(0,e.createTextVNode)(" "+(0,e.toDisplayString)(le(i.value.likes))+" \u559C\u6B22",1)])])]),(0,e.createCommentVNode)(" \u76F4\u64AD\u5185\u5BB9\u533A\u57DF "),(0,e.createElementVNode)("div",{
				class:"live-content-section",onClick:X 
			},[(0,e.createElementVNode)("div",C1,[d[21]||(d[21]=(0,e.createElementVNode)("i",{
				class:"fas fa-video" 
			},null,-1)),d[22]||(d[22]=(0,e.createTextVNode)(" \u76F4\u64AD\u5185\u5BB9 ",-1)),(0,e.createElementVNode)("span",m1,(0,e.toDisplayString)(w.value+1)+"/"+(0,e.toDisplayString)(i.value.contents.length),1)]),(0,e.createElementVNode)("div",g1,[(0,e.createElementVNode)("div",u1,"\u300C"+(0,e.toDisplayString)(te.value.dialogue)+"\u300D",1),(0,e.createElementVNode)("div",f1,(0,e.toDisplayString)(te.value.state),1)]),d[23]||(d[23]=(0,e.createElementVNode)("div",{
				class:"content-hint" 
			},"\u70B9\u51FB\u5207\u6362\u4E0B\u4E00\u6761",-1))]),(0,e.createCommentVNode)(" \u60F3\u6CD5\u533A\u57DF "),(0,e.createElementVNode)("div",{
				class:"thought-section",onClick:K 
			},[(0,e.createElementVNode)("div",b1,[d[24]||(d[24]=(0,e.createElementVNode)("i",{
				class:"fas fa-heart" 
			},null,-1)),d[25]||(d[25]=(0,e.createTextVNode)(" \u5185\u5FC3\u60F3\u6CD5 ",-1)),(0,e.createElementVNode)("span",v1,(0,e.toDisplayString)(S.value?"\u70B9\u51FB\u67E5\u770B":"\u70B9\u51FB\u9690\u85CF"),1)]),(0,e.createElementVNode)("div",{
				class:(0,e.normalizeClass)(["thought-box",{
					blurred:S.value 
				}]) 
			},[d[26]||(d[26]=(0,e.createElementVNode)("i",{
				class:"fas fa-quote-left" 
			},null,-1)),(0,e.createTextVNode)(" "+(0,e.toDisplayString)(i.value.thought)+" ",1),d[27]||(d[27]=(0,e.createElementVNode)("i",{
				class:"fas fa-quote-right" 
			},null,-1))],2)]),(0,e.createCommentVNode)(" \u9192\u76EE\u7559\u8A00 "),i.value.superchat.length>0?((0,e.openBlock)(),(0,e.createElementBlock)("div",x1,[d[28]||(d[28]=(0,e.createElementVNode)("div",{
				class:"section-title" 
			},[(0,e.createElementVNode)("i",{
				class:"fas fa-gift" 
			}),(0,e.createTextVNode)(" \u9192\u76EE\u7559\u8A00 ")],-1)),(0,e.createElementVNode)("div",h1,[((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(i.value.superchat,(m,u)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{
				key:u,class:"superchat-item" 
			},[(0,e.createElementVNode)("img",{
				src:ce(m.name),class:"sc-avatar",alt:"avatar" 
			},null,8,B1),(0,e.createElementVNode)("div",y1,[(0,e.createElementVNode)("div",k1,[(0,e.createElementVNode)("span",E1,(0,e.toDisplayString)(m.name),1),(0,e.createElementVNode)("span",w1,"\xA5"+(0,e.toDisplayString)(m.amount),1)]),(0,e.createElementVNode)("div",F1,(0,e.toDisplayString)(m.c),1)])]))),128))])])):(0,e.createCommentVNode)("v-if",!0),(0,e.createCommentVNode)(" \u8D21\u732E\u699C "),(0,e.createElementVNode)("div",N1,[d[29]||(d[29]=(0,e.createElementVNode)("div",{
				class:"section-title" 
			},[(0,e.createElementVNode)("i",{
				class:"fas fa-trophy" 
			}),(0,e.createTextVNode)(" \u8D21\u732E\u699C ")],-1)),(0,e.createElementVNode)("div",V1,[((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(i.value.ranking,(m,u)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{
				key:u,class:"ranking-item" 
			},[(0,e.createElementVNode)("span",{
				class:(0,e.normalizeClass)(["rank-number",{
					top:u<3 
				}]) 
			},(0,e.toDisplayString)(u+1),3),(0,e.createElementVNode)("img",{
				src:ce(m.name),class:"rank-avatar",alt:"avatar" 
			},null,8,D1),(0,e.createElementVNode)("span",S1,(0,e.toDisplayString)(m.name),1),(0,e.createElementVNode)("span",z1,(0,e.toDisplayString)(le(m.score)),1)]))),128))])]),(0,e.createCommentVNode)(" \u6700\u8FD1\u5F39\u5E55 "),(0,e.createElementVNode)("div",M1,[d[30]||(d[30]=(0,e.createElementVNode)("div",{
				class:"section-title" 
			},[(0,e.createElementVNode)("i",{
				class:"fas fa-comments" 
			}),(0,e.createTextVNode)(" \u5F39\u5E55 ")],-1)),(0,e.createElementVNode)("div",I1,[((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(i.value.barrage.slice(0,8),(m,u)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{
				key:u,class:"chat-item" 
			},[(0,e.createElementVNode)("span",T1,(0,e.toDisplayString)(m.name)+":",1),(0,e.createElementVNode)("span",j1,(0,e.toDisplayString)(m.c),1)]))),128))])]),(0,e.createCommentVNode)(" \u5E95\u90E8\u4E92\u52A8\u680F "),(0,e.createElementVNode)("div",Y1,[(0,e.createElementVNode)("div",G1,[(0,e.withDirectives)((0,e.createElementVNode)("input",{
				"onUpdate:modelValue":d[2]||(d[2]=m=>p.value=m),type:"text",placeholder:"\u53D1\u9001\u5F39\u5E55..." 
			},null,512),[[e.vModelText,p.value]]),(0,e.createElementVNode)("button",{
				class:"send-btn",onClick:T 
			},[...d[31]||(d[31]=[(0,e.createElementVNode)("i",{
				class:"fas fa-paper-plane" 
			},null,-1)])])]),(0,e.createElementVNode)("div",U1,[(0,e.createElementVNode)("button",{
				class:"action-btn",onClick:y 
			},[(0,e.createElementVNode)("i",{
				class:(0,e.normalizeClass)(["fas fa-heart",{
					liked:A.value 
				}]) 
			},null,2)]),(0,e.createElementVNode)("button",{
				class:"action-btn gift-btn",onClick:d[3]||(d[3]=m=>C.value=!0) 
			},[...d[32]||(d[32]=[(0,e.createElementVNode)("i",{
				class:"fas fa-gift" 
			},null,-1)])]),(0,e.createElementVNode)("button",{
				class:"action-btn superchat-btn",onClick:d[4]||(d[4]=m=>E.value=!0) 
			},[...d[33]||(d[33]=[(0,e.createElementVNode)("i",{
				class:"fas fa-comment-dollar" 
			},null,-1)])])])]),(0,e.createCommentVNode)(" \u793C\u7269\u9762\u677F "),C.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",{
				key:1,class:"gift-panel",onClick:d[7]||(d[7]=(0,e.withModifiers)(m=>C.value=!1,["self"])) 
			},[(0,e.createElementVNode)("div",W1,[(0,e.createElementVNode)("div",P1,[d[35]||(d[35]=(0,e.createElementVNode)("span",null,"\u9001\u793C\u7269",-1)),(0,e.createElementVNode)("button",{
				class:"close-btn",onClick:d[5]||(d[5]=m=>C.value=!1) 
			},[...d[34]||(d[34]=[(0,e.createElementVNode)("i",{
				class:"fas fa-times" 
			},null,-1)])])]),(0,e.createElementVNode)("div",q1,[(0,e.createElementVNode)("label",_1,[(0,e.withDirectives)((0,e.createElementVNode)("input",{
				"onUpdate:modelValue":d[6]||(d[6]=m=>Z.value=m),type:"checkbox" 
			},null,512),[[e.vModelCheckbox,Z.value]]),d[36]||(d[36]=(0,e.createElementVNode)("span",{
				class:"toggle-text" 
			},"\u533F\u540D\u53D1\u9001",-1))])]),(0,e.createElementVNode)("div",$1,[((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(l.value,(m,u)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{
				key:u,class:"gift-item",onClick:G=>(async q=>{
					const v=`${Z.value?"\u533F\u540D\u7528\u6237":r()}\u8D60\u9001\u793C\u7269\uFF1A${q.name}\u4EF7\u503C${q.price}\u5E01`;console.log("[LiveRoom]",v),C.value=!1,await B(v) 
				})(m) 
			},[(0,e.createElementVNode)("div",R1,(0,e.toDisplayString)(m.icon),1),(0,e.createElementVNode)("div",O1,(0,e.toDisplayString)(m.name),1),(0,e.createElementVNode)("div",X1,(0,e.toDisplayString)(m.price)+"\u5E01",1)],8,L1))),128))])])])):(0,e.createCommentVNode)("v-if",!0),(0,e.createCommentVNode)(" \u9192\u76EE\u7559\u8A00\u9762\u677F "),E.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",{
				key:2,class:"superchat-panel",onClick:d[11]||(d[11]=(0,e.withModifiers)(m=>E.value=!1,["self"])) 
			},[(0,e.createElementVNode)("div",Q1,[(0,e.createElementVNode)("div",Z1,[d[38]||(d[38]=(0,e.createElementVNode)("span",null,"\u53D1\u9001\u9192\u76EE\u7559\u8A00",-1)),(0,e.createElementVNode)("button",{
				class:"close-btn",onClick:d[8]||(d[8]=m=>E.value=!1) 
			},[...d[37]||(d[37]=[(0,e.createElementVNode)("i",{
				class:"fas fa-times" 
			},null,-1)])])]),(0,e.createElementVNode)("div",H1,[(0,e.createElementVNode)("div",J1,[(0,e.createElementVNode)("label",K1,[(0,e.withDirectives)((0,e.createElementVNode)("input",{
				"onUpdate:modelValue":d[9]||(d[9]=m=>Z.value=m),type:"checkbox" 
			},null,512),[[e.vModelCheckbox,Z.value]]),d[39]||(d[39]=(0,e.createElementVNode)("span",{
				class:"toggle-text" 
			},"\u533F\u540D\u53D1\u9001",-1))])]),(0,e.createElementVNode)("div",eh,[d[40]||(d[40]=(0,e.createElementVNode)("label",null,"\u91D1\u989D",-1)),(0,e.createElementVNode)("div",nh,[((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)([30,50,100,200],m=>(0,e.createElementVNode)("button",{
				key:m,class:(0,e.normalizeClass)(["amount-btn",{
					active:$.value===m 
				}]),onClick:u=>$.value=m 
			}," \xA5"+(0,e.toDisplayString)(m),11,th)),64))])]),(0,e.createElementVNode)("div",ah,[d[41]||(d[41]=(0,e.createElementVNode)("label",null,"\u7559\u8A00\u5185\u5BB9",-1)),(0,e.withDirectives)((0,e.createElementVNode)("textarea",{
				"onUpdate:modelValue":d[10]||(d[10]=m=>O.value=m),placeholder:"\u8F93\u5165\u4F60\u60F3\u8BF4\u7684\u8BDD...",maxlength:"50" 
			},null,512),[[e.vModelText,O.value]]),(0,e.createElementVNode)("span",rh,(0,e.toDisplayString)(O.value.length)+"/50",1)]),(0,e.createElementVNode)("button",{
				class:"send-superchat-btn",onClick:N 
			},[d[42]||(d[42]=(0,e.createElementVNode)("i",{
				class:"fas fa-paper-plane" 
			},null,-1)),(0,e.createTextVNode)(" \u53D1\u9001 \xA5"+(0,e.toDisplayString)($.value),1)])])])])):(0,e.createCommentVNode)("v-if",!0)]);var b 
		} 
	} 
});
Fe(3565),Fe(3391);
const ih=(0,Ye.A)(oh,[["__scopeId","data-v-47db8558"]]),sh={
	class:"map-app" 
},lh={
	key:0,class:"characters-list" 
},ch={
	class:"characters-list-content" 
},Ah=["onClick"],dh=["src","alt"],ph={
	class:"character-info" 
},Ch={
	class:"character-name" 
},mh={
	class:"character-location" 
},gh={
	class:"map-container" 
},uh={
	class:"map-title" 
},fh={
	class:"map-row" 
},bh=["onClick"],vh={
	class:"character-markers" 
},xh=["onClick"],hh=["src","alt"],Bh={
	key:2,class:"road-vertical" 
},yh={
	key:0,class:"map-row road-row" 
},kh={
	key:0,class:"loading-overlay" 
},Eh={
	key:0,class:"location-popup" 
},wh={
	class:"location-popup-header" 
},Fh={
	class:"location-popup-title" 
},Nh={
	class:"location-popup-section" 
},Vh={
	class:"location-popup-characters-container" 
},Dh={
	class:"location-popup-characters-group" 
},Sh={
	class:"location-popup-characters main-characters" 
},zh=["onClick"],Mh=["src","alt"],Ih={
	key:1,class:"location-popup-empty-message" 
},Th={
	class:"location-popup-characters-group" 
},jh={
	class:"location-popup-characters other-characters" 
},Yh={
	key:0,class:"location-popup-empty-message normal" 
},Gh={
	key:1,class:"location-popup-empty-message" 
},Uh={
	class:"location-popup-section" 
},Wh={
	class:"location-popup-content" 
},Ph={
	class:"location-popup-section" 
},qh={
	class:"location-popup-content" 
},_h={
	key:0,class:"character-detail-popup" 
},$h={
	class:"character-detail-header" 
},Lh=["src","alt"],Rh={
	class:"character-detail-info" 
},Oh={
	class:"character-detail-name" 
},Xh={
	class:"character-detail-location" 
},Qh={
	class:"character-detail-status" 
},Zh=(0,e.defineComponent)({
	__name:"index",emits:["back"],setup(a){
		const r={
			characters:[],map:{
				name:"",districts:[] 
			},randomAvatars:[] 
		},t={
			date:"",time:"",locations:{},characters:{} 
		},n=(()=>{
			try{
				const h=getVariables({
					type:"character" 
				}),d=Te().get(h,"phone_data");if(d)return d 
			}catch(h){
				console.warn("\u65E0\u6CD5\u4ECE\u89D2\u8272\u53D8\u91CF\u52A0\u8F7D\u6570\u636E:",h) 
			}
			return null 
		})(),o={
			characters:n?.characters||r.characters,map:n?.map||r.map,randomAvatars:n?.randomAvatars||r.randomAvatars 
		},s=(0,e.computed)(()=>Ke.data?{
			date:Ke.data.date||"",time:Ke.data.time||"",locations:Ke.data.locations||{},characters:Ke.data.characters||{} 
		}:t);(0,e.onMounted)(()=>{
			Ke.loaded||Ke.isLoading||La() 
		});const i=(0,e.ref)(!1),l=async()=>{
			i.value=!0,Ke.loaded=!1,await La(!0),i.value=!1 
		},c=(0,e.ref)(null),A=(0,e.ref)(!1),p=(0,e.ref)(null),C=(0,e.ref)(null),E=(0,e.computed)(()=>p.value!==null||C.value!==null),$=(0,e.computed)(()=>c.value?c.value.name+"\u5730\u56FE":s.value.mapName||o.map.name||"\u5730\u56FE"),O=(0,e.computed)(()=>{
			if(c.value&&c.value.subLocations)return c.value.subLocations;const h=s.value.locations;return h&&Object.keys(h).length!==0?Object.entries(h).map(([d,b])=>({
				position:b.position||1,name:d,icon:b.icon||"fa-map-marker-alt",subLocations:b.subLocations?Object.entries(b.subLocations).map(([m,u])=>({
					position:u.position||1,name:m,icon:u.icon||"fa-map-marker-alt" 
				})):void 0 
			})):[] 
		}),w=(h,d)=>{
			const b=3*(h-1)+d;return O.value.find(m=>m.position===b)||null 
		},S=h=>{
			const d=s.value.locations[h];return!!(d&&d.subLocations&&Object.keys(d.subLocations).length>0) 
		},Z=new Map,te=h=>{
			const d=(()=>{
				try{
					const q=getVariables({
						type:"character" 
					});return Te().get(q,"phone_data.user")||null 
				}catch{
					return null 
				} 
			})();if(d){
				const q=d.name||"";if(h==="\u6211"||h===q)return d.avatar||"" 
			}
			const b=o.characters.find(q=>q.name===h);if(b?.avatar)return b.avatar;const m=o.randomAvatars;if(!m||m.length===0)return"";if(Z.has(h))return Z.get(h);let u=0;for(let q=0;q<h.length;q++)u=(u<<5)-u+h.charCodeAt(q),u&=u;const G=m[Math.abs(u)%m.length];return Z.set(h,G),G 
		},X=(()=>{
			const h={};for(const d of o.map.districts)if(d.subLocations)for(const b of d.subLocations)h[b.name]=d.name;return h 
		})(),K=h=>h.includes("/")?h.split("/")[1]:h,oe=h=>{
			const d=(u=>{
				const G=[];for(const[q,v]of Object.entries(X))v===u&&G.push(q);return G 
			})(h),b=[],m=s.value.characters;if(!m||typeof m!="object")return b;for(const[u,G]of Object.entries(m)){
				if(!G||typeof G.location!="string")continue;const q=K(G.location);(q===h||d.includes(q))&&b.push({
					name:u,avatar:te(u),location:G.location,status:G.status||"" 
				}) 
			}
			return b 
		},le=(h,d)=>{
			if(d===1)return{
				left:"50%",top:"15%" 
			};if(d===2)return[{
				left:"30%",top:"15%" 
			},{
				left:"70%",top:"15%" 
			}][h];const b=[{
				left:"50%",top:"8%" 
			},{
				left:"25%",top:"25%" 
			},{
				left:"75%",top:"25%" 
			},{
				left:"35%",top:"40%" 
			},{
				left:"65%",top:"40%" 
			}];return b[h%b.length] 
		},ce=()=>{
			c.value?c.value=null:pe.activeApp="home" 
		},H=()=>{
			(0,kn.lP)(),Ke.isLoading=!1,pe.activeApp="home" 
		},se=()=>{
			A.value=!A.value,A.value&&(y(),T()) 
		},R=h=>{
			const d=(b=>{
				const m=s.value.locations;if(!m||typeof m!="object")return null;if(m[b])return m[b];for(const[,u]of Object.entries(m))if(u&&u.subLocations&&u.subLocations[b])return u.subLocations[b];return null 
			})(h);if(d){
				const b=oe(h);p.value={
					name:h,description:d.description||"",mainCharacters:b,otherCharacters:d.otherCharacters||"",status:d.status||"",events:d.events||"" 
				},A.value=!1 
			} 
		},y=()=>{
			p.value=null 
		},M=()=>{
			Ke.error=null 
		},B=(h,d)=>{
			C.value={
				name:h,avatar:te(h),location:d?.location||"",status:d?.status||"" 
			},A.value=!1,p.value=null 
		},T=()=>{
			C.value=null 
		},N=()=>{
			y(),T(),A.value=!1 
		},P=()=>{
			p.value&&(console.info("[Map] \u524D\u5F80:",p.value.name),y()) 
		},U=()=>{
			if(C.value){
				const h=C.value.name,d=pe.chat.chatList.find(b=>b.type==="single"&&b.name===h);d?(pe.chat.activeConversationId=d.id,pe.activeApp="chat",console.info("[Map] \u8DF3\u8F6C\u5230\u79C1\u804A:",h,d.id)):console.info("[Map] \u8BE5\u89D2\u8272\u6CA1\u6709\u79C1\u804A\u8BB0\u5F55:",h),T() 
			} 
		};return(h,d)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",sh,[(0,e.createCommentVNode)(" \u8FD4\u56DE\u6309\u94AE\uFF08\u59CB\u7EC8\u663E\u793A\uFF09 "),(0,e.createElementVNode)("button",{
			class:"back-button",onClick:ce 
		},[...d[0]||(d[0]=[(0,e.createElementVNode)("i",{
			class:"fas fa-arrow-left" 
		},null,-1)])]),(0,e.createCommentVNode)(" \u5237\u65B0\u6309\u94AE "),(0,e.createElementVNode)("button",{
			class:"refresh-button",onClick:l 
		},[(0,e.createElementVNode)("i",{
			class:(0,e.normalizeClass)(["fas fa-sync-alt",{
				"fa-spin":i.value 
			}]) 
		},null,2)]),(0,e.createCommentVNode)(" \u4EBA\u7269\u5217\u8868\u6309\u94AE "),(0,e.createElementVNode)("button",{
			class:"characters-button",onClick:se 
		},[...d[1]||(d[1]=[(0,e.createElementVNode)("i",{
			class:"fas fa-users" 
		},null,-1)])]),(0,e.createCommentVNode)(" \u4EBA\u7269\u5217\u8868\u5F39\u7A97 "),(0,e.createVNode)(e.Transition,{
			name:"slide" 
		},{
			default:(0,e.withCtx)(()=>[A.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",lh,[d[2]||(d[2]=(0,e.createElementVNode)("div",{
				class:"characters-list-title" 
			},"\u4EBA\u7269\u5217\u8868",-1)),(0,e.createElementVNode)("div",ch,[((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(s.value.characters,(b,m)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{
				key:m,class:"character-item",onClick:u=>B(m,b) 
			},[(0,e.createElementVNode)("img",{
				class:"character-avatar",src:te(m),alt:m 
			},null,8,dh),(0,e.createElementVNode)("div",ph,[(0,e.createElementVNode)("div",Ch,(0,e.toDisplayString)(m),1),(0,e.createElementVNode)("div",mh,(0,e.toDisplayString)(b.location),1)])],8,Ah))),128))])])):(0,e.createCommentVNode)("v-if",!0)]),_:1 
		}),(0,e.createCommentVNode)(" \u5730\u56FE\u5185\u5BB9 "),(0,e.createElementVNode)("div",gh,[(0,e.createElementVNode)("div",uh,(0,e.toDisplayString)($.value),1),(0,e.createCommentVNode)(" \u52A8\u6001\u6E32\u67D33x3\u7F51\u683C "),((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(3,b=>((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{
			key:"row-"+b 
		},[(0,e.createElementVNode)("div",fh,[((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(3,m=>((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{
			key:"col-"+m 
		},[(0,e.createCommentVNode)(" \u5730\u70B9\u683C\u5B50 "),w(b,m)?((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:0,class:(0,e.normalizeClass)(["location-button",{
				"school-button":S(w(b,m).name),"empty-location":!1 
			}]),onClick:u=>(G=>{
				const q=s.value.locations[G.name];if(q?.subLocations&&Object.keys(q.subLocations).length>0){
					const v=Object.entries(q.subLocations).map(([x,f])=>({
						position:f.position||1,name:x,icon:f.icon||"fa-map-marker-alt" 
					}));c.value={
						...G,subLocations:v 
					} 
				}else R(G.name) 
			})(w(b,m)) 
		},[(0,e.createCommentVNode)(" \u4EBA\u7269\u6807\u6CE8 "),(0,e.createElementVNode)("div",vh,[((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(oe(w(b,m).name),(u,G)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:u.name,class:"character-marker",style:(0,e.normalizeStyle)(le(G,oe(w(b,m).name).length)),onClick:(0,e.withModifiers)(q=>B(u.name,{
				location:u.location,status:u.status 
			}),["stop"]) 
		},[(0,e.createElementVNode)("img",{
			src:u.avatar,alt:u.name 
		},null,8,hh),d[3]||(d[3]=(0,e.createElementVNode)("div",{
			class:"marker-pin" 
		},null,-1))],12,xh))),128))]),(0,e.createElementVNode)("i",{
			class:(0,e.normalizeClass)(["fas",w(b,m).icon]) 
		},null,2),(0,e.createElementVNode)("span",null,(0,e.toDisplayString)(w(b,m).name),1)],10,bh)):((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{
			key:1 
		},[(0,e.createCommentVNode)(" \u7A7A\u4F4D\u7F6E "),d[4]||(d[4]=(0,e.createElementVNode)("div",{
			class:"location-button empty-location" 
		},[(0,e.createElementVNode)("i",{
			class:"fas fa-question" 
		}),(0,e.createElementVNode)("span",null,"\u6682\u65F6\u7559\u7A7A")],-1))],2112)),(0,e.createCommentVNode)(" \u7AD6\u5411\u9053\u8DEF\uFF08\u975E\u6700\u540E\u4E00\u5217\uFF09 "),m<3?((0,e.openBlock)(),(0,e.createElementBlock)("div",Bh)):(0,e.createCommentVNode)("v-if",!0)],64))),64))]),(0,e.createCommentVNode)(" \u6A2A\u5411\u9053\u8DEF\uFF08\u975E\u6700\u540E\u4E00\u884C\uFF09 "),b<3?((0,e.openBlock)(),(0,e.createElementBlock)("div",yh,[...d[5]||(d[5]=[(0,e.createElementVNode)("div",{
			class:"road-horizontal" 
		},null,-1)])])):(0,e.createCommentVNode)("v-if",!0)],64))),64))]),(0,e.createCommentVNode)(" \u52A0\u8F7D\u72B6\u6001\u906E\u7F69 "),(0,e.createVNode)(e.Transition,{
			name:"fade" 
		},{
			default:(0,e.withCtx)(()=>[(0,e.unref)(Ke).isLoading?((0,e.openBlock)(),(0,e.createElementBlock)("div",kh,[(0,e.createElementVNode)("div",{
				class:"loading-spinner" 
			},[d[7]||(d[7]=(0,e.createElementVNode)("i",{
				class:"fas fa-spinner fa-spin" 
			},null,-1)),d[8]||(d[8]=(0,e.createElementVNode)("span",null,"\u6B63\u5728\u83B7\u53D6\u5730\u56FE\u6570\u636E...",-1)),(0,e.createElementVNode)("button",{
				class:"abort-btn",onClick:H 
			},[...d[6]||(d[6]=[(0,e.createElementVNode)("i",{
				class:"fas fa-stop" 
			},null,-1),(0,e.createElementVNode)("span",null,"\u7EC8\u6B62\u751F\u6210",-1)])])])])):(0,e.createCommentVNode)("v-if",!0)]),_:1 
		}),(0,e.createCommentVNode)(" \u9519\u8BEF\u63D0\u793A "),(0,e.createVNode)(e.Transition,{
			name:"slide-down" 
		},{
			default:(0,e.withCtx)(()=>[(0,e.unref)(Ke).error?((0,e.openBlock)(),(0,e.createElementBlock)("div",{
				key:0,class:"error-toast",onClick:M 
			},[d[9]||(d[9]=(0,e.createElementVNode)("i",{
				class:"fas fa-exclamation-triangle" 
			},null,-1)),(0,e.createElementVNode)("span",null,(0,e.toDisplayString)((0,e.unref)(Ke).error),1),d[10]||(d[10]=(0,e.createElementVNode)("button",{
				class:"error-close" 
			},[(0,e.createElementVNode)("i",{
				class:"fas fa-times" 
			})],-1))])):(0,e.createCommentVNode)("v-if",!0)]),_:1 
		}),(0,e.createCommentVNode)(" \u80CC\u666F\u906E\u7F69 "),(0,e.createVNode)(e.Transition,{
			name:"fade" 
		},{
			default:(0,e.withCtx)(()=>[E.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",{
				key:0,class:"backdrop",onClick:N 
			})):(0,e.createCommentVNode)("v-if",!0)]),_:1 
		}),(0,e.createCommentVNode)(" \u5730\u70B9\u4FE1\u606F\u5F39\u7A97 "),(0,e.createVNode)(e.Transition,{
			name:"popup" 
		},{
			default:(0,e.withCtx)(()=>[p.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",Eh,[(0,e.createElementVNode)("div",wh,[(0,e.createElementVNode)("h2",Fh,(0,e.toDisplayString)(p.value.name),1),(0,e.createElementVNode)("div",{
				class:"location-popup-actions" 
			},[(0,e.createElementVNode)("button",{
				class:"location-popup-goto-btn",onClick:P 
			},[...d[11]||(d[11]=[(0,e.createElementVNode)("i",{
				class:"fas fa-walking" 
			},null,-1),(0,e.createTextVNode)(" \u524D\u5F80 ",-1)])]),(0,e.createElementVNode)("button",{
				class:"location-popup-close",onClick:y 
			},[...d[12]||(d[12]=[(0,e.createElementVNode)("i",{
				class:"fas fa-times" 
			},null,-1)])])])]),(0,e.createElementVNode)("div",Nh,[d[18]||(d[18]=(0,e.createElementVNode)("h3",{
				class:"location-popup-section-title" 
			},"\u4EBA\u7269",-1)),(0,e.createElementVNode)("div",Vh,[(0,e.createElementVNode)("div",Dh,[d[14]||(d[14]=(0,e.createElementVNode)("div",{
				class:"location-popup-characters-label" 
			},"\u4E3B\u8981\u4EBA\u7269",-1)),(0,e.createElementVNode)("div",Sh,[p.value.mainCharacters.length>0?((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,{
				key:0 
			},(0,e.renderList)(p.value.mainCharacters,b=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{
				key:b.name,class:"location-character",onClick:(0,e.withModifiers)(m=>B(b.name,{
					location:b.location,status:b.status 
				}),["stop"]) 
			},[(0,e.createElementVNode)("img",{
				src:b.avatar,alt:b.name 
			},null,8,Mh),(0,e.createElementVNode)("span",null,(0,e.toDisplayString)(b.name),1)],8,zh))),128)):((0,e.openBlock)(),(0,e.createElementBlock)("div",Ih,[...d[13]||(d[13]=[(0,e.createElementVNode)("i",{
				class:"fas fa-user-slash" 
			},null,-1),(0,e.createElementVNode)("span",null,"\u5F53\u524D\u6CA1\u6709\u4E3B\u8981\u4EBA\u7269\u5728\u6B64\u5730\u70B9",-1)])]))])]),(0,e.createElementVNode)("div",Th,[d[17]||(d[17]=(0,e.createElementVNode)("div",{
				class:"location-popup-characters-label" 
			},"\u5176\u4ED6\u4EBA\u7269",-1)),(0,e.createElementVNode)("div",jh,[p.value.otherCharacters?((0,e.openBlock)(),(0,e.createElementBlock)("div",Yh,[d[15]||(d[15]=(0,e.createElementVNode)("i",{
				class:"fas fa-users" 
			},null,-1)),(0,e.createElementVNode)("span",null,(0,e.toDisplayString)(p.value.otherCharacters),1)])):((0,e.openBlock)(),(0,e.createElementBlock)("div",Gh,[...d[16]||(d[16]=[(0,e.createElementVNode)("i",{
				class:"fas fa-users-slash" 
			},null,-1),(0,e.createElementVNode)("span",null,"\u65E0\u5176\u4ED6\u4EBA\u7269",-1)])]))])])])]),(0,e.createElementVNode)("div",Uh,[d[19]||(d[19]=(0,e.createElementVNode)("h3",{
				class:"location-popup-section-title" 
			},"\u5F53\u524D\u4F4D\u7F6E\u72B6\u6001",-1)),(0,e.createElementVNode)("p",Wh,(0,e.toDisplayString)(p.value.status),1)]),(0,e.createElementVNode)("div",Ph,[d[20]||(d[20]=(0,e.createElementVNode)("h3",{
				class:"location-popup-section-title" 
			},"\u91CD\u8981\u4E8B\u4EF6",-1)),(0,e.createElementVNode)("p",qh,(0,e.toDisplayString)(p.value.events),1)])])):(0,e.createCommentVNode)("v-if",!0)]),_:1 
		}),(0,e.createCommentVNode)(" \u4EBA\u7269\u8BE6\u60C5\u5F39\u7A97 "),(0,e.createVNode)(e.Transition,{
			name:"popup" 
		},{
			default:(0,e.withCtx)(()=>[C.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",_h,[(0,e.createElementVNode)("button",{
				class:"character-detail-close",onClick:T 
			},[...d[21]||(d[21]=[(0,e.createElementVNode)("i",{
				class:"fas fa-times" 
			},null,-1)])]),(0,e.createElementVNode)("div",$h,[(0,e.createElementVNode)("img",{
				class:"character-detail-avatar",src:C.value.avatar,alt:C.value.name 
			},null,8,Lh),(0,e.createElementVNode)("div",Rh,[(0,e.createElementVNode)("div",Oh,(0,e.toDisplayString)(C.value.name),1),(0,e.createElementVNode)("div",Xh,[d[22]||(d[22]=(0,e.createElementVNode)("i",{
				class:"fas fa-map-marker-alt" 
			},null,-1)),(0,e.createElementVNode)("span",null,(0,e.toDisplayString)(C.value.location),1)])])]),(0,e.createElementVNode)("div",Qh,(0,e.toDisplayString)(C.value.status),1),(0,e.createElementVNode)("div",{
				class:"character-detail-actions" 
			},[(0,e.createElementVNode)("button",{
				class:"character-detail-message-btn",onClick:U 
			},[...d[23]||(d[23]=[(0,e.createElementVNode)("i",{
				class:"fas fa-comment-dots" 
			},null,-1),(0,e.createTextVNode)(" \u53D1\u9001\u6D88\u606F ",-1)])])])])):(0,e.createCommentVNode)("v-if",!0)]),_:1 
		})])) 
	} 
});
Fe(1045);
const Hh=(0,Ye.A)(Zh,[["__scopeId","data-v-2626f931"]]),Jh={
	class:"music-player" 
},Kh={
	class:"vinyl-container" 
},eB={
	width:"100%",height:"100%",viewBox:"0 0 220 220",xmlns:"http://www.w3.org/2000/svg" 
},nB=["r"],tB={
	class:"song-info" 
},aB={
	class:"song-title" 
},rB={
	class:"song-artist" 
},oB={
	class:"progress-container" 
},iB={
	class:"progress-time" 
},sB={
	class:"controls" 
},lB={
	class:"invite-popup" 
},cB={
	class:"invite-header" 
},AB={
	class:"invite-content" 
},dB={
	key:0,class:"invite-empty" 
},pB={
	key:1,class:"invite-list" 
},CB=["onClick"],mB=["src"],gB={
	class:"invite-info" 
},uB={
	class:"invite-name" 
},fB={
	key:0,class:"invite-nickname" 
},bB={
	key:0,class:"volume-slider-container" 
},vB={
	class:"volume-value" 
},xB={
	key:0,class:"playlist" 
},hB={
	class:"playlist-items" 
},BB=["onClick"],yB={
	class:"playlist-item-number" 
},kB={
	class:"playlist-item-info" 
},EB={
	class:"playlist-item-title" 
},wB={
	class:"playlist-item-artist" 
},FB={
	key:0,class:"search-panel" 
},NB={
	class:"search-header" 
},VB={
	class:"search-input-container" 
},DB={
	class:"search-content" 
},SB={
	key:0,class:"search-status" 
},zB={
	key:1,class:"search-status error" 
},MB={
	key:2,class:"search-status" 
},IB={
	class:"search-results" 
},TB={
	key:0,class:"search-status search-status--inline" 
},jB=["onClick"],YB={
	key:0,class:"result-cover" 
},GB=["src"],UB={
	key:1,class:"result-cover placeholder" 
},WB={
	class:"result-info" 
},PB={
	class:"result-title" 
},qB={
	class:"result-artist" 
},_B={
	class:"result-source" 
},$B=(0,e.defineComponent)({
	__name:"index",setup(a){
		const r=(0,e.ref)(!1),t=(0,e.ref)(!1),n=(0,e.ref)(!1),o=(0,e.ref)([]),s=(0,e.ref)(!1),i=(0,e.ref)(""),l=(0,e.ref)([]),c=(0,e.ref)(!1),A=(0,e.ref)(""),p=(0,e.ref)(!1),C=(0,e.ref)(null),E=(0,e.computed)(()=>pe.music.songs),$=(0,e.computed)(()=>pe.music.currentIndex),O=(0,e.computed)(()=>pe.music.isPlaying),w=(0,e.computed)(()=>pe.music.currentTime),S=(0,e.computed)(()=>pe.music.duration),Z=(0,e.computed)(()=>pe.music.volume),te=(0,e.computed)(()=>pe.music.playMode),X=(0,e.computed)(()=>E.value[$.value]),K=(0,e.computed)(()=>S.value?w.value/S.value*100:0),oe=(0,e.computed)(()=>Z.value===0?"fa-volume-mute":Z.value<.5?"fa-volume-down":"fa-volume-up"),le=F=>`${Math.floor(F/60)}:${Math.floor(F%60).toString().padStart(2,"0")}`,ce=()=>Ua(),H=()=>Wa(),se=()=>Zt(),R=()=>_a(),y=F=>{
			if(!S.value)return;const J=F.currentTarget.getBoundingClientRect();Pa((F.clientX-J.left)/J.width*S.value) 
		},M=(0,e.ref)(null);let B=!1,T=null;const N=F=>{
			const J=M.value;if(!J)return;const re=J.getBoundingClientRect();qa(Math.max(0,Math.min(1,(re.bottom-F)/re.height))) 
		},P=F=>{
			N(F.clientY) 
		},U=F=>{
			B&&(F.preventDefault(),N(F.clientY)) 
		},h=()=>{
			B=!1;const F=T??window;F.removeEventListener("pointermove",U),F.removeEventListener("pointerup",h),F.removeEventListener("pointercancel",h),T=null 
		},d=F=>{
			F.pointerType==="mouse"&&F.button!==0||(F.preventDefault(),h(),B=!0,M.value?.setPointerCapture?.(F.pointerId),N(F.clientY),T=M.value?.ownerDocument?.defaultView??window,T.addEventListener("pointermove",U,{
				passive:!1 
			}),T.addEventListener("pointerup",h),T.addEventListener("pointercancel",h)) 
		};(0,e.onUnmounted)(()=>{
			h() 
		});const b=()=>{
			t.value=!t.value 
		},m=()=>{
			r.value=!r.value 
		},u=()=>{
			pe.activeApp="home" 
		};(0,e.onMounted)(()=>{
			pe.music.songs.length===0&&Ga(),pe.music.songs.length>0&&!pe.music.isPlaying&&pe.music.currentTime===0&&Ct(Math.floor(Math.random()*pe.music.songs.length)),(()=>{
				try{
					const F=getVariables({
						type:"character" 
					})||{},J=Te().get(F,"phone_data.characters");Array.isArray(J)&&(o.value=J.filter(re=>re?.name).map(re=>({
						name:typeof re.name=="string"?re.name.trim():"",nickname:typeof re.nickname=="string"?re.nickname.trim():void 0,avatar:typeof re.avatar=="string"?re.avatar:`https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(re.name||"default")}` 
					})).filter(re=>re.name)) 
				}catch(F){
					console.warn("[Music] \u52A0\u8F7D\u89D2\u8272\u5217\u8868\u5931\u8D25:",F) 
				} 
			})() 
		});let G=null,q=0;const v=()=>{
			G&&(G.abort(),G=null) 
		},x=async(F,J)=>{
			const re=new AbortController,Ce=()=>re.abort();let Ee=null;try{
				J&&(J.aborted?re.abort():J.addEventListener("abort",Ce,{
					once:!0 
				})),Ee=setTimeout(()=>re.abort(),8e3);const fe=await fetch(F,{
					signal:re.signal 
				});if(!fe.ok)throw new Error("Network response was not ok");return await fe.json() 
			}catch(fe){
				return fe instanceof DOMException&&fe.name==="AbortError"||console.error("HTTP\u8BF7\u6C42\u5931\u8D25:",fe),null 
			}finally{
				Ee&&clearTimeout(Ee),J?.removeEventListener?.("abort",Ce) 
			} 
		},f=(F,J)=>new Promise(re=>{
			if(J?.aborted)return void re(!1);const Ce=new Audio;Ce.preload="metadata";let Ee=null;const fe=I=>{
				Ee&&clearTimeout(Ee),J?.removeEventListener?.("abort",ne),Ce.src="",Ce.load(),re(I) 
			},ne=()=>fe(!1);J?.addEventListener?.("abort",ne,{
				once:!0 
			}),Ee=setTimeout(()=>fe(!1),3e3),Ce.onloadedmetadata=()=>{
				fe(!0) 
			},Ce.onerror=()=>{
				fe(!1) 
			},Ce.src=F,Ce.load() 
		}),D=()=>{
			s.value=!s.value,s.value?(r.value=!1,(0,e.nextTick)(()=>{
				C.value?.focus() 
			})):(v(),c.value=!1) 
		},Y=async()=>{
			if(c.value)return;const F=i.value.trim();if(!F)return;v(),q+=1;const J=q;G=new AbortController,c.value=!0,A.value="",l.value=[],p.value=!0;try{
				const re=await j(F,G.signal);if(J!==q)return;l.value=[...re];const Ce=await g(F,G.signal);if(J!==q)return;l.value=[...l.value,...Ce],l.value.length===0&&(A.value="") 
			}catch(re){
				re instanceof DOMException&&re.name==="AbortError"||(console.error("\u641C\u7D22\u5931\u8D25:",re),A.value="\u641C\u7D22\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5") 
			}finally{
				J===q&&(c.value=!1,G=null) 
			} 
		},j=async(F,J)=>{
			const re=[];try{
				const Ce=`https://api.vkeys.cn/v2/music/netease?word=${encodeURIComponent(F)}`,Ee=await x(Ce,J);if(!Ee?.data?.length)return re;for(const fe of Ee.data.slice(0,5)){
					if(J?.aborted)break;if(fe.id){
						try{
							const ne=`https://api.vkeys.cn/v2/music/netease?id=${fe.id}`,I=await x(ne,J);I?.data?.url&&await f(I.data.url,J)&&re.push({
								title:fe.song||fe.name||fe.title||"\u672A\u77E5\u6B4C\u66F2",artist:fe.singer||fe.artist||"\u672A\u77E5\u6B4C\u624B",url:I.data.url,cover:fe.cover||"",source:"\u7F51\u6613\u4E91" 
							}) 
						}catch(ne){
							console.warn("\u83B7\u53D6\u7F51\u6613\u4E91\u97F3\u6E90\u5931\u8D25:",ne) 
						}
						if(re.length>=3)break 
					} 
				} 
			}catch(Ce){
				console.error("\u7F51\u6613\u4E91\u641C\u7D22\u5931\u8D25:",Ce) 
			}
			return re 
		},g=async(F,J)=>{
			const re=[];try{
				const Ce=F.replace(/\s/g,""),Ee=`https://api.vkeys.cn/v2/music/tencent?word=${encodeURIComponent(Ce)}`,fe=await x(Ee,J);if(!fe?.data?.length)return re;let ne="";const I=[],Q=new Set,be=new Map;for(const Se of fe.data.slice(0,20)){
					if(J?.aborted)break;if(!ne&&Se.cover&&(ne=Se.cover),Se.id){
						const Be=String(Se.id);Q.has(Be)||(Q.add(Be),I.push(Be),be.set(Be,Se)) 
					}
					if(Se.grp){
						for(const Be of Se.grp.slice(0,5))if(Be.id){
							const ge=String(Be.id);Q.has(ge)||(Q.add(ge),I.push(ge),be.set(ge,Be)) 
						} 
					} 
				}
				for(const Se of I.slice(0,5)){
					if(J?.aborted)break;try{
						const Be=`https://api.vkeys.cn/v2/music/tencent?id=${Se}`,ge=await x(Be,J);if(!ge?.data?.url)continue;if(await f(ge.data.url,J)){
							const ve=be.get(Se)||fe.data[0];re.push({
								title:ve?.song||ve?.name||ve?.title||"\u672A\u77E5\u6B4C\u66F2",artist:ve?.singer||ve?.artist||"\u672A\u77E5\u6B4C\u624B",url:ge.data.url,cover:ve?.cover||ne||"",source:"QQ\u97F3\u4E50" 
							}) 
						} 
					}catch(Be){
						console.warn("\u83B7\u53D6QQ\u97F3\u6E90\u5931\u8D25:",Be) 
					}
					if(re.length>=3)break 
				} 
			}catch(Ce){
				console.error("QQ\u97F3\u4E50\u641C\u7D22\u5931\u8D25:",Ce) 
			}
			return re 
		};return(F,J)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",Jh,[(0,e.createCommentVNode)(" \u5934\u90E8 "),(0,e.createElementVNode)("div",{
			class:"player-header" 
		},[(0,e.createElementVNode)("button",{
			class:"header-button",onClick:u 
		},[...J[5]||(J[5]=[(0,e.createElementVNode)("i",{
			class:"fas fa-chevron-left" 
		},null,-1)])]),J[8]||(J[8]=(0,e.createElementVNode)("div",{
			class:"player-title" 
		},"\u6B63\u5728\u64AD\u653E",-1)),(0,e.createElementVNode)("div",{
			class:"header-buttons" 
		},[(0,e.createElementVNode)("button",{
			class:"header-button",onClick:D 
		},[...J[6]||(J[6]=[(0,e.createElementVNode)("i",{
			class:"fas fa-search" 
		},null,-1)])]),(0,e.createElementVNode)("button",{
			class:"header-button",onClick:m 
		},[...J[7]||(J[7]=[(0,e.createElementVNode)("i",{
			class:"fas fa-bars" 
		},null,-1)])])])]),(0,e.createCommentVNode)(" \u5531\u7247 "),(0,e.createElementVNode)("div",Kh,[(0,e.createElementVNode)("div",{
			class:(0,e.normalizeClass)(["vinyl",{
				playing:O.value 
			}]) 
		},[(0,e.createCommentVNode)(" \u5149\u5F71\u6548\u679C\u5C42 "),J[12]||(J[12]=(0,e.createElementVNode)("div",{
			class:"vinyl-shine" 
		},null,-1)),J[13]||(J[13]=(0,e.createElementVNode)("div",{
			class:"vinyl-reflection" 
		},null,-1)),((0,e.openBlock)(),(0,e.createElementBlock)("svg",eB,[J[9]||(J[9]=(0,e.createElementVNode)("circle",{
			cx:"110",cy:"110",r:"110",fill:"#111" 
		},null,-1)),J[10]||(J[10]=(0,e.createElementVNode)("circle",{
			cx:"110",cy:"110",r:"109",fill:"none",stroke:"rgba(255,255,255,0.15)","stroke-width":"2" 
		},null,-1)),((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)([105,100,95,90,85,80,75,70,65,60,55,50,45,40],re=>(0,e.createElementVNode)("circle",{
			key:re,cx:"110",cy:"110",r:re,fill:"none",stroke:"rgba(255,255,255,0.04)","stroke-width":"1" 
		},null,8,nB)),64)),J[11]||(J[11]=(0,e.createStaticVNode)('<circle cx="110" cy="110" r="35" fill="#d5d5d5" stroke="rgba(0,0,0,0.2)" stroke-width="1" data-v-14720a8f></circle><circle cx="110" cy="110" r="34" fill="none" stroke="rgba(255,255,255,0.3)" stroke-width="0.5" data-v-14720a8f></circle><circle cx="110" cy="110" r="28" fill="#c0c0c0" stroke="rgba(0,0,0,0.1)" stroke-width="0.5" data-v-14720a8f></circle><circle cx="110" cy="110" r="20" fill="#b0b0b0" stroke="rgba(0,0,0,0.1)" stroke-width="0.5" data-v-14720a8f></circle><circle cx="110" cy="110" r="5" fill="#000" data-v-14720a8f></circle><circle cx="110" cy="110" r="4.5" fill="none" stroke="rgba(255,255,255,0.2)" stroke-width="0.5" data-v-14720a8f></circle>',6))])),J[14]||(J[14]=(0,e.createElementVNode)("div",{
			class:"vinyl-center" 
		},[(0,e.createElementVNode)("div",{
			class:"vinyl-hole" 
		})],-1))],2)]),(0,e.createCommentVNode)(" \u6B4C\u66F2\u4FE1\u606F "),(0,e.createElementVNode)("div",tB,[(0,e.createElementVNode)("div",aB,(0,e.toDisplayString)(X.value?.title||"\u52A0\u8F7D\u4E2D..."),1),(0,e.createElementVNode)("div",rB,(0,e.toDisplayString)(X.value?.artist||"\u52A0\u8F7D\u4E2D..."),1)]),(0,e.createCommentVNode)(" \u8FDB\u5EA6\u6761 "),(0,e.createElementVNode)("div",oB,[(0,e.createElementVNode)("div",{
			class:"progress-bar",onClick:y 
		},[(0,e.createElementVNode)("div",{
			class:"progress-current",style:(0,e.normalizeStyle)({
				width:K.value+"%" 
			}) 
		},[...J[15]||(J[15]=[(0,e.createElementVNode)("div",{
			class:"progress-handle" 
		},null,-1)])],4)]),(0,e.createElementVNode)("div",iB,[(0,e.createElementVNode)("span",null,(0,e.toDisplayString)(le(w.value)),1),(0,e.createElementVNode)("span",null,(0,e.toDisplayString)(le(S.value)),1)])]),(0,e.createCommentVNode)(" \u63A7\u5236\u6309\u94AE "),(0,e.createElementVNode)("div",sB,[(0,e.createElementVNode)("button",{
			class:"control-button",onClick:b 
		},[(0,e.createElementVNode)("i",{
			class:(0,e.normalizeClass)(["fas",oe.value]) 
		},null,2)]),(0,e.createElementVNode)("button",{
			class:"control-button",onClick:H 
		},[...J[16]||(J[16]=[(0,e.createElementVNode)("i",{
			class:"fas fa-step-backward" 
		},null,-1)])]),(0,e.createElementVNode)("button",{
			class:"control-button play-button",onClick:ce 
		},[(0,e.createElementVNode)("i",{
			class:(0,e.normalizeClass)(["fas",O.value?"fa-pause":"fa-play"]) 
		},null,2)]),(0,e.createElementVNode)("button",{
			class:"control-button",onClick:se 
		},[...J[17]||(J[17]=[(0,e.createElementVNode)("i",{
			class:"fas fa-step-forward" 
		},null,-1)])]),(0,e.createElementVNode)("button",{
			class:"control-button",onClick:R 
		},[(0,e.createElementVNode)("i",{
			class:(0,e.normalizeClass)(["fas",te.value==="sequence"?"fa-sync-alt":"fa-random"]) 
		},null,2)])]),(0,e.createCommentVNode)(" \u9080\u8BF7\u597D\u53CB\u6309\u94AE "),(0,e.createElementVNode)("button",{
			class:"invite-button",onClick:J[0]||(J[0]=re=>n.value=!0) 
		},[...J[18]||(J[18]=[(0,e.createElementVNode)("i",{
			class:"fas fa-user-plus" 
		},null,-1),(0,e.createElementVNode)("span",null,"\u9080\u8BF7\u4E00\u8D77\u542C",-1)])]),(0,e.createCommentVNode)(" \u9080\u8BF7\u597D\u53CB\u5F39\u7A97 "),(0,e.createVNode)(e.Transition,{
			name:"fade" 
		},{
			default:(0,e.withCtx)(()=>[n.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",{
				key:0,class:"invite-overlay",onClick:J[2]||(J[2]=(0,e.withModifiers)(re=>n.value=!1,["self"])) 
			},[(0,e.createElementVNode)("div",lB,[(0,e.createElementVNode)("div",cB,[J[20]||(J[20]=(0,e.createElementVNode)("span",{
				class:"invite-title" 
			},"\u9080\u8BF7\u597D\u53CB\u4E00\u8D77\u542C",-1)),(0,e.createElementVNode)("button",{
				class:"invite-close",onClick:J[1]||(J[1]=re=>n.value=!1) 
			},[...J[19]||(J[19]=[(0,e.createElementVNode)("i",{
				class:"fas fa-times" 
			},null,-1)])])]),(0,e.createElementVNode)("div",AB,[o.value.length===0?((0,e.openBlock)(),(0,e.createElementBlock)("div",dB,[...J[21]||(J[21]=[(0,e.createElementVNode)("i",{
				class:"fas fa-user-friends" 
			},null,-1),(0,e.createElementVNode)("span",null,"\u6682\u65E0\u53EF\u9080\u8BF7\u7684\u597D\u53CB",-1)])])):((0,e.openBlock)(),(0,e.createElementBlock)("div",pB,[((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(o.value,re=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{
				key:re.name,class:"invite-item",onClick:Ce=>(Ee=>{
					pe.listenTogetherPartner={
						name:Ee.name,avatar:Ee.avatar 
					},pe.activeApp="listen-together",n.value=!1 
				})(re) 
			},[(0,e.createElementVNode)("img",{
				src:re.avatar,class:"invite-avatar" 
			},null,8,mB),(0,e.createElementVNode)("div",gB,[(0,e.createElementVNode)("span",uB,(0,e.toDisplayString)(re.name),1),re.nickname?((0,e.openBlock)(),(0,e.createElementBlock)("span",fB,(0,e.toDisplayString)(re.nickname),1)):(0,e.createCommentVNode)("v-if",!0)])],8,CB))),128))]))])])])):(0,e.createCommentVNode)("v-if",!0)]),_:1 
		}),(0,e.createCommentVNode)(" \u97F3\u91CF\u63A7\u5236 "),(0,e.createVNode)(e.Transition,{
			name:"fade" 
		},{
			default:(0,e.withCtx)(()=>[t.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",bB,[(0,e.createElementVNode)("div",{
				ref_key:"volumeSliderRef",ref:M,class:"volume-slider",onPointerdown:d,onClick:P 
			},[(0,e.createElementVNode)("div",{
				class:"volume-slider-current",style:(0,e.normalizeStyle)({
					height:100*Z.value+"%" 
				}) 
			},[...J[22]||(J[22]=[(0,e.createElementVNode)("div",{
				class:"volume-slider-handle" 
			},null,-1)])],4)],544),(0,e.createElementVNode)("div",vB,(0,e.toDisplayString)(Math.round(100*Z.value))+"%",1)])):(0,e.createCommentVNode)("v-if",!0)]),_:1 
		}),(0,e.createCommentVNode)(" \u64AD\u653E\u5217\u8868 "),(0,e.createVNode)(e.Transition,{
			name:"slide-up" 
		},{
			default:(0,e.withCtx)(()=>[r.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",xB,[(0,e.createElementVNode)("div",{
				class:"playlist-header" 
			},[J[24]||(J[24]=(0,e.createElementVNode)("div",{
				class:"playlist-title" 
			},"\u64AD\u653E\u5217\u8868",-1)),(0,e.createElementVNode)("button",{
				class:"close-playlist",onClick:m 
			},[...J[23]||(J[23]=[(0,e.createElementVNode)("i",{
				class:"fas fa-times" 
			},null,-1)])])]),(0,e.createElementVNode)("div",hB,[((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(E.value,(re,Ce)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{
				key:Ce,class:(0,e.normalizeClass)(["playlist-item",{
					active:Ce===$.value 
				}]),onClick:Ee=>(fe=>{
					mt(fe),r.value=!1 
				})(Ce) 
			},[(0,e.createElementVNode)("div",yB,(0,e.toDisplayString)(Ce+1),1),(0,e.createElementVNode)("div",kB,[(0,e.createElementVNode)("div",EB,(0,e.toDisplayString)(re.title),1),(0,e.createElementVNode)("div",wB,(0,e.toDisplayString)(re.artist),1)])],10,BB))),128))])])):(0,e.createCommentVNode)("v-if",!0)]),_:1 
		}),(0,e.createCommentVNode)(" \u641C\u7D22\u5F39\u7A97 "),(0,e.createVNode)(e.Transition,{
			name:"slide-up" 
		},{
			default:(0,e.withCtx)(()=>[s.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",FB,[(0,e.createElementVNode)("div",NB,[(0,e.createElementVNode)("div",VB,[J[26]||(J[26]=(0,e.createElementVNode)("i",{
				class:"fas fa-search search-icon" 
			},null,-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{
				ref_key:"searchInputRef",ref:C,"onUpdate:modelValue":J[3]||(J[3]=re=>i.value=re),type:"text",class:"search-input",placeholder:"\u641C\u7D22\u6B4C\u66F2\u6216\u6B4C\u624B",onKeyup:(0,e.withKeys)(Y,["enter"]) 
			},null,544),[[e.vModelText,i.value]]),i.value?((0,e.openBlock)(),(0,e.createElementBlock)("button",{
				key:0,class:"clear-search",onClick:J[4]||(J[4]=re=>i.value="") 
			},[...J[25]||(J[25]=[(0,e.createElementVNode)("i",{
				class:"fas fa-times" 
			},null,-1)])])):(0,e.createCommentVNode)("v-if",!0)]),(0,e.createElementVNode)("button",{
				class:"close-search",onClick:D 
			},"\u53D6\u6D88")]),(0,e.createElementVNode)("div",DB,[(0,e.createCommentVNode)(" \u641C\u7D22\u72B6\u6001\u63D0\u793A "),c.value&&l.value.length===0?((0,e.openBlock)(),(0,e.createElementBlock)("div",SB,[...J[27]||(J[27]=[(0,e.createElementVNode)("i",{
				class:"fas fa-spinner fa-spin" 
			},null,-1),(0,e.createElementVNode)("span",null,"\u6B63\u5728\u641C\u7D22...",-1)])])):A.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",zB,[J[28]||(J[28]=(0,e.createElementVNode)("i",{
				class:"fas fa-exclamation-circle" 
			},null,-1)),(0,e.createElementVNode)("span",null,(0,e.toDisplayString)(A.value),1)])):l.value.length===0&&p.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",MB,[...J[29]||(J[29]=[(0,e.createElementVNode)("i",{
				class:"fas fa-music" 
			},null,-1),(0,e.createElementVNode)("span",null,"\u672A\u627E\u5230\u76F8\u5173\u6B4C\u66F2",-1)])])):((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{
				key:3 
			},[(0,e.createCommentVNode)(" \u641C\u7D22\u7ED3\u679C\u5217\u8868 "),(0,e.createElementVNode)("div",IB,[c.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",TB,[...J[30]||(J[30]=[(0,e.createElementVNode)("i",{
				class:"fas fa-spinner fa-spin" 
			},null,-1),(0,e.createElementVNode)("span",null,"\u6B63\u5728\u641C\u7D22...",-1)])])):(0,e.createCommentVNode)("v-if",!0),((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(l.value,(re,Ce)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{
				key:Ce,class:"search-result-item",onClick:Ee=>(fe=>{
					$a({
						url:fe.url,artist:fe.artist,title:fe.title 
					}),mt(0),s.value=!1 
				})(re) 
			},[re.cover?((0,e.openBlock)(),(0,e.createElementBlock)("div",YB,[(0,e.createElementVNode)("img",{
				src:re.cover,alt:"cover" 
			},null,8,GB)])):((0,e.openBlock)(),(0,e.createElementBlock)("div",UB,[...J[31]||(J[31]=[(0,e.createElementVNode)("i",{
				class:"fas fa-music" 
			},null,-1)])])),(0,e.createElementVNode)("div",WB,[(0,e.createElementVNode)("div",PB,(0,e.toDisplayString)(re.title),1),(0,e.createElementVNode)("div",qB,(0,e.toDisplayString)(re.artist),1)]),(0,e.createElementVNode)("div",_B,(0,e.toDisplayString)(re.source),1)],8,jB))),128))])],2112))])])):(0,e.createCommentVNode)("v-if",!0)]),_:1 
		})])) 
	} 
});
Fe(3814);
const LB=(0,Ye.A)($B,[["__scopeId","data-v-14720a8f"]]),RB={
	class:"listen-together" 
},OB={
	class:"avatars-section" 
},XB={
	class:"avatar-item" 
},QB={
	class:"avatar-wrapper" 
},ZB=["src"],HB={
	class:"avatar-name" 
},JB={
	class:"avatar-item" 
},KB={
	class:"avatar-wrapper" 
},e2=["src"],n2={
	class:"avatar-name" 
},t2={
	class:"lt-profile-modal" 
},a2={
	class:"lt-profile-modal-header" 
},r2={
	class:"lt-profile-name" 
},o2={
	key:0,class:"lt-profile-meta" 
},i2={
	key:0 
},s2={
	key:1 
},l2={
	class:"lt-profile-modal-content" 
},c2={
	key:0,class:"lt-profile-section" 
},A2={
	class:"lt-profile-section-content" 
},d2={
	key:1,class:"lt-profile-section" 
},p2={
	class:"lt-profile-section-content" 
},C2={
	key:2,class:"lt-profile-empty" 
},m2={
	class:"lt-profile-actions" 
},g2={
	class:"timer-section" 
},u2={
	class:"timer-block" 
},f2={
	class:"timer-text" 
},b2={
	class:"timer-text" 
},v2={
	class:"player-core" 
},x2={
	class:"song-section" 
},h2={
	class:"song-title" 
},B2={
	class:"song-artist" 
},y2={
	class:"progress-section" 
},k2={
	class:"progress-time" 
},E2={
	class:"controls-section" 
},w2={
	key:0,class:"volume-slider-container" 
},F2={
	class:"volume-value" 
},N2={
	class:"toggle-text" 
},V2={
	key:0,class:"chat-content" 
},D2={
	key:0,class:"chat-system-msg" 
},S2={
	class:"system-text" 
},z2={
	key:0,class:"system-song" 
},M2=["src"],I2={
	key:1,class:"msg-bubble" 
},T2={
	class:"msg-content" 
},j2={
	key:0,class:"msg-time" 
},Y2={
	class:"msg-bubble voice-bubble-wrapper" 
},G2=["onClick"],U2={
	class:"voice-play-btn" 
},W2={
	key:0,class:"fas fa-play" 
},P2={
	key:1,class:"fas fa-pause" 
},q2={
	class:"voice-duration" 
},_2={
	class:"voice-wave-bars" 
},$2={
	key:0,class:"voice-text-expand" 
},L2={
	class:"voice-text-content" 
},R2={
	key:1,class:"msg-time" 
},O2=["src"],X2={
	class:"chat-input-area" 
},Q2=["placeholder"],Z2=["disabled"],H2=["disabled"],J2={
	key:0,class:"playlist" 
},K2={
	class:"playlist-items" 
},ey=["onClick"],ny={
	class:"playlist-item-number" 
},ty={
	class:"playlist-item-info" 
},ay={
	class:"playlist-item-title" 
},ry={
	class:"playlist-item-artist" 
},oy={
	key:0,class:"search-panel" 
},iy={
	class:"search-header" 
},sy={
	class:"search-input-container" 
},ly={
	class:"search-content" 
},cy={
	key:0,class:"search-status" 
},Ay={
	key:1,class:"search-status error" 
},dy={
	key:2,class:"search-status" 
},py={
	key:3,class:"search-results" 
},Cy={
	key:0,class:"search-status search-status--inline" 
},my=["onClick"],gy={
	key:0,class:"result-cover" 
},uy=["src"],fy={
	key:1,class:"result-cover placeholder" 
},by={
	class:"result-info" 
},vy={
	class:"result-title" 
},xy={
	class:"result-artist" 
},hy={
	class:"result-source" 
},By=(0,e.defineComponent)({
	__name:"index",setup(a){
		const r=(0,e.ref)({
			name:"\u6211",avatar:"https://api.dicebear.com/7.x/avataaars/svg?seed=myuser123" 
		}),t=(0,e.computed)(()=>pe.listenTogetherPartner?pe.listenTogetherPartner:{
			name:"\u5C0F\u96EA",avatar:"https://api.dicebear.com/7.x/avataaars/svg?seed=xiaoxue" 
		}),n=(0,e.computed)(()=>pe.music.songs),o=(0,e.computed)(()=>pe.music.currentIndex),s=(0,e.computed)(()=>pe.music.isPlaying),i=(0,e.computed)(()=>pe.music.currentTime),l=(0,e.computed)(()=>pe.music.duration),c=(0,e.computed)(()=>pe.music.volume),A=(0,e.computed)(()=>pe.music.playMode),p=(0,e.ref)(!1),C=(0,e.ref)(!1),E=(0,e.ref)(!1),$=(0,e.ref)({}),O=(0,e.ref)(!1),w=(0,e.ref)(0);let S=null;const Z=(0,e.ref)(0),te=(0,e.computed)(()=>c.value===0?"fa-volume-mute":c.value<.5?"fa-volume-down":"fa-volume-up"),X=(0,e.ref)(!1),K=(0,e.ref)(""),oe=(0,e.ref)([]),le=(0,e.ref)(!1),ce=(0,e.ref)(""),H=(0,e.ref)(!1),se=(0,e.ref)(null),R=(0,e.computed)(()=>n.value[o.value]),y=(0,e.computed)(()=>i.value/l.value*100),M=(0,e.ref)(!1),B=(0,e.ref)(""),T=(0,e.ref)(null),N=(0,e.ref)(!1),P=(0,e.ref)(!1),U=(0,e.ref)([]),h=(0,e.ref)([]),d=(0,e.computed)(()=>[...h.value,...U.value]),b=(0,e.ref)(null),m=(0,e.reactive)({});let u=null;const G=()=>{
			O.value?E.value=!0:toastr.info("\u6682\u65E0\u4E00\u8D77\u542C\u8BB0\u5F55") 
		},q=()=>{
			const ue=t.value.name,me=(0,Ue.sd)(ue);if(me.length===0)return console.info("[ListenTogether] \u672A\u627E\u5230\u5386\u53F2\u804A\u5929\u8BB0\u5F55"),O.value=!1,$.value={},void(h.value=[]);O.value=!0;const we=me[me.length-1];$.value=we?.info||{},(we?.info?.date||we?.info?.time)&&(0,We.uH)({
				date:we.info.date,time:we.info.time 
			});const Me=[];for(const Ge of me)for(const Ne of Ge.messages)Me.push({
				type:Ne.t,content:Ne.c,isMe:Ne.me||!1,time:Ne.time,duration:Ne.duration,song:Ne.song,artist:Ne.artist,voiceText:Ne.t==="voice"?Ne.voiceText||Ne.c:void 0 
			});if(h.value=Me,console.info(`[ListenTogether] \u52A0\u8F7D\u4E86 ${Me.length} \u6761\u5386\u53F2\u6D88\u606F`),we&&we.messages)for(let Ge=we.messages.length-1;Ge>=0;Ge--){
				const Ne=we.messages[Ge];if(Ne.t==="song-change"&&!Ne.me&&Ne.song){
					const Pe=n.value.findIndex(qe=>qe.title===Ne.song||qe.title.includes(Ne.song)||Ne.song.includes(qe.title));Pe!==-1?(console.info(`[ListenTogether] \u68C0\u6D4B\u5230\u5BF9\u65B9\u5207\u6B4C\u300C${Ne.song}\u300D\uFF0C\u81EA\u52A8\u5207\u6362`),mt(Pe)):console.info(`[ListenTogether] \u5BF9\u65B9\u5207\u6B4C\u300C${Ne.song}\u300D\u4E0D\u5728\u6B4C\u5355\u4E2D\uFF0C\u5FFD\u7565`);break 
				} 
			} 
		},v=ue=>{
			u&&(clearInterval(u),u=null),b.value=null 
		},x=ue=>`${Math.floor(ue/60)}:${Math.floor(ue%60).toString().padStart(2,"0")}`,f=ue=>{
			const me=Math.floor(ue/3600),we=Math.floor(ue%3600/60),Me=Math.floor(ue%60);return`${me.toString().padStart(2,"0")}:${we.toString().padStart(2,"0")}:${Me.toString().padStart(2,"0")}` 
		},D=ue=>{
			if(!l.value)return;const me=ue.currentTarget.getBoundingClientRect();Pa((ue.clientX-me.left)/me.width*l.value) 
		},Y=()=>Ua(),j=(ue,me,we)=>{
			const Me={
				type:"song-change",song:ue,artist:me,isMe:we 
			};U.value.push(Me) 
		},g=()=>{
			const ue=(o.value-1+n.value.length)%n.value.length,me=n.value[ue];me&&j(me.title,me.artist,!0),Wa() 
		},F=()=>{
			const ue=(o.value+1)%n.value.length,me=n.value[ue];me&&j(me.title,me.artist,!0),Zt() 
		},J=()=>_a(),re=()=>{
			C.value=!C.value 
		},Ce=(0,e.ref)(null);let Ee=!1,fe=null;const ne=ue=>{
			const me=Ce.value;if(!me)return;const we=me.getBoundingClientRect();qa(Math.max(0,Math.min(1,(we.bottom-ue)/we.height))) 
		},I=ue=>{
			ne(ue.clientY) 
		},Q=ue=>{
			Ee&&(ue.preventDefault(),ne(ue.clientY)) 
		},be=()=>{
			Ee=!1;const ue=fe??window;ue.removeEventListener("pointermove",Q),ue.removeEventListener("pointerup",be),ue.removeEventListener("pointercancel",be),fe=null 
		},Se=ue=>{
			ue.pointerType==="mouse"&&ue.button!==0||(ue.preventDefault(),be(),Ee=!0,Ce.value?.setPointerCapture?.(ue.pointerId),ne(ue.clientY),fe=Ce.value?.ownerDocument?.defaultView??window,fe.addEventListener("pointermove",Q,{
				passive:!1 
			}),fe.addEventListener("pointerup",be),fe.addEventListener("pointercancel",be)) 
		},Be=()=>{
			M.value=!M.value 
		},ge=()=>{
			N.value=!N.value 
		},ve=()=>{
			if(!B.value.trim())return;let ue;if(N.value){
				const me=B.value.trim(),we=Math.ceil(me.length/5);ue={
					type:"voice",content:me,voiceText:me,duration:`${Math.floor(we/60)}:${(we%60).toString().padStart(2,"0")}`,isMe:!0 
				} 
			}else ue={
				type:"text",content:B.value,isMe:!0 
			};U.value.push(ue),B.value="",(0,e.nextTick)(()=>{
				T.value&&(T.value.scrollTop=T.value.scrollHeight) 
			}) 
		},Ve=ue=>{
			if(ue.isMe)switch(ue.type){
				case"text":return`[\u7528\u6237] ${ue.content}`;case"voice":return`[\u7528\u6237\u8BED\u97F3] ${ue.voiceText||ue.content}`;case"song-change":return`[\u7CFB\u7EDF] \u7528\u6237\u5207\u6362\u4E86\u6B4C\u66F2\u300C${ue.song}\u300D`;default:return`[\u7528\u6237] ${ue.content||""}` 
			}
			return"" 
		},ae=async()=>{
			if(!P.value){
				P.value=!0,console.info("[ListenTogether] \u5F00\u59CB\u5237\u65B0\uFF0C\u53D1\u9001\u63D0\u793A\u8BCD\u7ED9AI");try{
					const ue=U.value.map(Ve).filter(Me=>Me.length>0),me={
						playlist:n.value.map(Me=>({
							title:Me.title,artist:Me.artist 
						})),currentIndex:o.value,totalPlayTime:w.value,completedCount:Z.value 
					},we=await(0,wn.e_)(t.value.name,ue,me);if(we.success&&we.data){
						console.info("[ListenTogether] AI\u54CD\u5E94\u6210\u529F:",we.data);const Me=we.data,Ge=Me.date||(0,We.I)(),Ne=Me.time||(0,We.NX)(),Pe=U.value.map(He=>(Re=>{
							const gn=new Date,cn=Re.time||`${gn.getHours().toString().padStart(2,"0")}:${gn.getMinutes().toString().padStart(2,"0")}`;return Re.type==="text"?{
								t:"text",c:Re.content||"",time:cn,me:Re.isMe 
							}:Re.type==="voice"?{
								t:"voice",c:Re.voiceText||Re.content||"",duration:Re.duration,time:cn,me:Re.isMe 
							}:{
								t:"song-change",song:Re.song,artist:Re.artist,time:cn,me:Re.isMe 
							} 
						})(He)),qe=(Me.messages||[]).map(He=>({
							t:He.t,c:He.c,time:He.time||"",me:!1,duration:He.duration,song:He.song,artist:He.artist 
						})),Ze=[...Pe,...qe],mn={
							name:Me.name||t.value.name,date:Ge,time:Ne,state:Me.state||"",thought:Me.thought||"" 
						};await(0,Ue.xd)(t.value.name,Ze,mn,(0,Cn.Q)().appendToLastMessage)&&(console.info("[ListenTogether] \u4FDD\u5B58\u6210\u529F"),U.value=[],q()) 
					}else console.error("[ListenTogether] AI\u54CD\u5E94\u5931\u8D25:",we.error) 
				}catch(ue){
					console.error("[ListenTogether] \u5237\u65B0\u51FA\u9519:",ue) 
				}finally{
					P.value=!1 
				} 
			} 
		},W=()=>{
			pe.activeApp="chat" 
		},L=()=>{
			p.value=!p.value,p.value&&(X.value=!1) 
		},k=()=>{
			X.value=!X.value,X.value?(p.value=!1,(0,e.nextTick)(()=>{
				se.value?.focus() 
			})):(V(),le.value=!1) 
		};let ee=null,ie=0;const V=()=>{
			ee&&(ee.abort(),ee=null) 
		},Ae=async(ue,me)=>{
			const we=new AbortController,Me=()=>we.abort();let Ge=null;try{
				me&&(me.aborted?we.abort():me.addEventListener("abort",Me,{
					once:!0 
				})),Ge=setTimeout(()=>we.abort(),8e3);const Ne=await fetch(ue,{
					signal:we.signal 
				});if(!Ne.ok)throw new Error("Network response was not ok");return await Ne.json() 
			}catch(Ne){
				return Ne instanceof DOMException&&Ne.name==="AbortError"||console.error("HTTP\u8BF7\u6C42\u5931\u8D25:",Ne),null 
			}finally{
				Ge&&clearTimeout(Ge),me?.removeEventListener?.("abort",Me) 
			} 
		},ye=(ue,me)=>new Promise(we=>{
			if(me?.aborted)return void we(!1);const Me=new Audio;Me.preload="metadata";let Ge=null;const Ne=qe=>{
				Ge&&clearTimeout(Ge),me?.removeEventListener?.("abort",Pe),Me.src="",Me.load(),we(qe) 
			},Pe=()=>Ne(!1);me?.addEventListener?.("abort",Pe,{
				once:!0 
			}),Ge=setTimeout(()=>Ne(!1),3e3),Me.onloadedmetadata=()=>{
				Ne(!0) 
			},Me.onerror=()=>{
				Ne(!1) 
			},Me.src=ue,Me.load() 
		}),xe=async()=>{
			if(le.value)return;const ue=K.value.trim();if(!ue)return;V(),ie+=1;const me=ie;ee=new AbortController,le.value=!0,ce.value="",oe.value=[],H.value=!0;try{
				const we=await ke(ue,ee.signal);if(me!==ie)return;oe.value=[...we];const Me=await ze(ue,ee.signal);if(me!==ie)return;oe.value=[...oe.value,...Me] 
			}catch(we){
				we instanceof DOMException&&we.name==="AbortError"||(console.error("\u641C\u7D22\u5931\u8D25:",we),ce.value="\u641C\u7D22\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5") 
			}finally{
				me===ie&&(le.value=!1,ee=null) 
			} 
		},ke=async(ue,me)=>{
			const we=[];try{
				const Me=`https://api.vkeys.cn/v2/music/netease?word=${encodeURIComponent(ue)}`,Ge=await Ae(Me,me);if(!Ge?.data?.length)return we;for(const Ne of Ge.data.slice(0,5)){
					if(me?.aborted)break;if(Ne.id){
						try{
							const Pe=`https://api.vkeys.cn/v2/music/netease?id=${Ne.id}`,qe=await Ae(Pe,me);qe?.data?.url&&await ye(qe.data.url,me)&&we.push({
								title:Ne.song||Ne.name||Ne.title||"\u672A\u77E5\u6B4C\u66F2",artist:Ne.singer||Ne.artist||"\u672A\u77E5\u6B4C\u624B",url:qe.data.url,cover:Ne.cover||"",source:"\u7F51\u6613\u4E91" 
							}) 
						}catch(Pe){
							console.warn("\u83B7\u53D6\u7F51\u6613\u4E91\u97F3\u6E90\u5931\u8D25:",Pe) 
						}
						if(we.length>=3)break 
					} 
				} 
			}catch(Me){
				console.error("\u7F51\u6613\u4E91\u641C\u7D22\u5931\u8D25:",Me) 
			}
			return we 
		},ze=async(ue,me)=>{
			const we=[];try{
				const Me=ue.replace(/\s/g,""),Ge=`https://api.vkeys.cn/v2/music/tencent?word=${encodeURIComponent(Me)}`,Ne=await Ae(Ge,me);if(!Ne?.data?.length)return we;let Pe="";const qe=[],Ze=new Set,mn=new Map;for(const He of Ne.data.slice(0,20)){
					if(me?.aborted)break;if(!Pe&&He.cover&&(Pe=He.cover),He.id){
						const Re=String(He.id);Ze.has(Re)||(Ze.add(Re),qe.push(Re),mn.set(Re,He)) 
					}
					if(He.grp){
						for(const Re of He.grp.slice(0,5))if(Re.id){
							const gn=String(Re.id);Ze.has(gn)||(Ze.add(gn),qe.push(gn),mn.set(gn,Re)) 
						} 
					} 
				}
				for(const He of qe.slice(0,5)){
					if(me?.aborted)break;try{
						const Re=`https://api.vkeys.cn/v2/music/tencent?id=${He}`,gn=await Ae(Re,me);if(!gn?.data?.url)continue;if(await ye(gn.data.url,me)){
							const cn=mn.get(He)||Ne.data[0];we.push({
								title:cn?.song||cn?.name||cn?.title||"\u672A\u77E5\u6B4C\u66F2",artist:cn?.singer||cn?.artist||"\u672A\u77E5\u6B4C\u624B",url:gn.data.url,cover:cn?.cover||Pe||"",source:"QQ\u97F3\u4E50" 
							}) 
						} 
					}catch(Re){
						console.warn("\u83B7\u53D6QQ\u97F3\u6E90\u5931\u8D25:",Re) 
					}
					if(we.length>=3)break 
				} 
			}catch(Me){
				console.error("QQ\u97F3\u4E50\u641C\u7D22\u5931\u8D25:",Me) 
			}
			return we 
		};return(0,e.onMounted)(()=>{
			pe.music.songs.length===0&&Ga(),pe.music.songs.length>0&&!pe.music.isPlaying&&pe.music.currentTime===0&&Ct(Math.floor(Math.random()*pe.music.songs.length));try{
				const ue=getVariables({
					type:"character" 
				}),me=Te().get(ue,"phone_data");me?.user&&(me.user.name&&(r.value.name=me.user.name),me.user.avatar&&(r.value.avatar=me.user.avatar)) 
			}catch(ue){
				console.warn("[ListenTogether] \u65E0\u6CD5\u52A0\u8F7D\u7528\u6237\u6570\u636E:",ue) 
			}
			S=setInterval(()=>{
				w.value++ 
			},1e3),Ya(()=>{
				Z.value++ 
			}),q() 
		}),(0,e.onUnmounted)(()=>{
			be(),S&&(clearInterval(S),S=null),Ya(null),v() 
		}),(ue,me)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",RB,[(0,e.createCommentVNode)(" \u5934\u90E8 "),(0,e.createElementVNode)("div",{
			class:"lt-header" 
		},[(0,e.createElementVNode)("button",{
			class:"header-btn",onClick:W 
		},[...me[5]||(me[5]=[(0,e.createElementVNode)("i",{
			class:"fas fa-chevron-left" 
		},null,-1)])]),me[8]||(me[8]=(0,e.createElementVNode)("div",{
			class:"header-title" 
		},"\u4E00\u8D77\u542C",-1)),(0,e.createElementVNode)("div",{
			class:"header-buttons" 
		},[(0,e.createElementVNode)("button",{
			class:"header-btn",onClick:k 
		},[...me[6]||(me[6]=[(0,e.createElementVNode)("i",{
			class:"fas fa-search" 
		},null,-1)])]),(0,e.createElementVNode)("button",{
			class:"header-btn",onClick:L 
		},[...me[7]||(me[7]=[(0,e.createElementVNode)("i",{
			class:"fas fa-bars" 
		},null,-1)])])])]),(0,e.createCommentVNode)(" \u53CC\u5934\u50CF\u533A\u57DF "),(0,e.createElementVNode)("div",OB,[(0,e.createCommentVNode)(" \u5DE6\u4FA7\u5934\u50CF "),(0,e.createElementVNode)("div",XB,[(0,e.createElementVNode)("div",QB,[(0,e.createElementVNode)("div",{
			class:(0,e.normalizeClass)(["ripple-ring",{
				active:s.value 
			}]) 
		},null,2),(0,e.createElementVNode)("div",{
			class:(0,e.normalizeClass)(["ripple-ring delay1",{
				active:s.value 
			}]) 
		},null,2),(0,e.createElementVNode)("div",{
			class:(0,e.normalizeClass)(["note-field note-field--left",{
				active:s.value 
			}]) 
		},[...me[9]||(me[9]=[(0,e.createElementVNode)("span",{
			class:"note note-1" 
		},"\u266A",-1),(0,e.createElementVNode)("span",{
			class:"note note-2" 
		},"\u266B",-1),(0,e.createElementVNode)("span",{
			class:"note note-3" 
		},"\u266C",-1)])],2),(0,e.createElementVNode)("div",{
			class:(0,e.normalizeClass)(["avatar-ring",{
				active:s.value 
			}]) 
		},[(0,e.createElementVNode)("img",{
			src:r.value.avatar,class:"user-avatar" 
		},null,8,ZB)],2)]),(0,e.createElementVNode)("div",HB,(0,e.toDisplayString)(r.value.name),1)]),(0,e.createCommentVNode)(" \u53F3\u4FA7\u5934\u50CF "),(0,e.createElementVNode)("div",JB,[(0,e.createElementVNode)("div",KB,[(0,e.createElementVNode)("div",{
			class:(0,e.normalizeClass)(["ripple-ring",{
				active:s.value 
			}]) 
		},null,2),(0,e.createElementVNode)("div",{
			class:(0,e.normalizeClass)(["ripple-ring delay1",{
				active:s.value 
			}]) 
		},null,2),(0,e.createElementVNode)("div",{
			class:(0,e.normalizeClass)(["note-field note-field--right",{
				active:s.value 
			}]) 
		},[...me[10]||(me[10]=[(0,e.createElementVNode)("span",{
			class:"note note-1" 
		},"\u266A",-1),(0,e.createElementVNode)("span",{
			class:"note note-2" 
		},"\u266B",-1),(0,e.createElementVNode)("span",{
			class:"note note-3" 
		},"\u266C",-1)])],2),(0,e.createElementVNode)("div",{
			class:(0,e.normalizeClass)(["avatar-ring avatar-ring--clickable",{
				active:s.value 
			}]),onClick:G 
		},[(0,e.createElementVNode)("img",{
			src:t.value.avatar,class:"user-avatar" 
		},null,8,e2)],2)]),(0,e.createElementVNode)("div",n2,(0,e.toDisplayString)(t.value.name),1)])]),(0,e.createCommentVNode)(" \u5BF9\u65B9\u72B6\u6001/\u60F3\u6CD5\uFF08\u4ECE\u9152\u9986\u4E00\u8D77\u542C\u8BB0\u5F55\u8BFB\u53D6\uFF09 "),(0,e.createVNode)(e.Transition,{
			name:"fade" 
		},{
			default:(0,e.withCtx)(()=>[E.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",{
				key:0,class:"lt-profile-overlay",onClick:me[1]||(me[1]=(0,e.withModifiers)(we=>E.value=!1,["self"])) 
			},[(0,e.createElementVNode)("div",t2,[(0,e.createElementVNode)("div",a2,[(0,e.createElementVNode)("div",{
				class:"lt-profile-avatar",style:(0,e.normalizeStyle)({
					backgroundImage:`url(${t.value.avatar})` 
				}) 
			},null,4),(0,e.createElementVNode)("div",r2,(0,e.toDisplayString)(t.value.name),1),$.value.date||$.value.time?((0,e.openBlock)(),(0,e.createElementBlock)("div",o2,[$.value.date?((0,e.openBlock)(),(0,e.createElementBlock)("span",i2,(0,e.toDisplayString)($.value.date),1)):(0,e.createCommentVNode)("v-if",!0),$.value.time?((0,e.openBlock)(),(0,e.createElementBlock)("span",s2,(0,e.toDisplayString)($.value.time),1)):(0,e.createCommentVNode)("v-if",!0)])):(0,e.createCommentVNode)("v-if",!0)]),(0,e.createElementVNode)("div",l2,[$.value.state?((0,e.openBlock)(),(0,e.createElementBlock)("div",c2,[me[11]||(me[11]=(0,e.createElementVNode)("div",{
				class:"lt-profile-section-title" 
			},"\u5F53\u524D\u72B6\u6001",-1)),(0,e.createElementVNode)("div",A2,(0,e.toDisplayString)($.value.state),1)])):(0,e.createCommentVNode)("v-if",!0),$.value.thought?((0,e.openBlock)(),(0,e.createElementBlock)("div",d2,[me[12]||(me[12]=(0,e.createElementVNode)("div",{
				class:"lt-profile-section-title" 
			},"\u5185\u5FC3\u60F3\u6CD5",-1)),(0,e.createElementVNode)("div",p2,(0,e.toDisplayString)($.value.thought),1)])):(0,e.createCommentVNode)("v-if",!0),$.value.state||$.value.thought?(0,e.createCommentVNode)("v-if",!0):((0,e.openBlock)(),(0,e.createElementBlock)("div",C2,"\u6682\u65E0\u72B6\u6001/\u60F3\u6CD5"))]),(0,e.createElementVNode)("div",m2,[(0,e.createElementVNode)("button",{
				class:"lt-profile-close",onClick:me[0]||(me[0]=we=>E.value=!1) 
			},"\u5173\u95ED")])])])):(0,e.createCommentVNode)("v-if",!0)]),_:1 
		}),(0,e.createElementVNode)("div",g2,[(0,e.createElementVNode)("div",u2,[(0,e.createElementVNode)("span",f2,(0,e.toDisplayString)(f(w.value)),1),me[13]||(me[13]=(0,e.createElementVNode)("span",{
			class:"timer-divider" 
		},"\xB7",-1)),(0,e.createElementVNode)("span",b2,"\u5DF2\u542C\u5B8C "+(0,e.toDisplayString)(Z.value)+" \u9996",1)])]),(0,e.createElementVNode)("div",v2,[(0,e.createCommentVNode)(" \u6B4C\u66F2\u4FE1\u606F "),(0,e.createElementVNode)("div",x2,[(0,e.createElementVNode)("div",h2,(0,e.toDisplayString)(R.value?.title||"\u6682\u65E0\u6B4C\u66F2"),1),(0,e.createElementVNode)("div",B2,(0,e.toDisplayString)(R.value?.artist||"\u8BF7\u6DFB\u52A0\u6B4C\u66F2"),1)]),(0,e.createCommentVNode)(" \u8FDB\u5EA6\u6761 "),(0,e.createElementVNode)("div",y2,[(0,e.createElementVNode)("div",{
			class:"progress-bar",onClick:D 
		},[(0,e.createElementVNode)("div",{
			class:"progress-fill",style:(0,e.normalizeStyle)({
				width:y.value+"%" 
			}) 
		},[...me[14]||(me[14]=[(0,e.createElementVNode)("div",{
			class:"progress-dot" 
		},null,-1)])],4)]),(0,e.createElementVNode)("div",k2,[(0,e.createElementVNode)("span",null,(0,e.toDisplayString)(x(i.value)),1),(0,e.createElementVNode)("span",null,(0,e.toDisplayString)(x(l.value)),1)])]),(0,e.createCommentVNode)(" \u63A7\u5236\u6309\u94AE "),(0,e.createElementVNode)("div",E2,[(0,e.createElementVNode)("button",{
			class:"ctrl-btn",onClick:re 
		},[(0,e.createElementVNode)("i",{
			class:(0,e.normalizeClass)(["fas",te.value]) 
		},null,2)]),(0,e.createElementVNode)("button",{
			class:"ctrl-btn",onClick:g 
		},[...me[15]||(me[15]=[(0,e.createElementVNode)("i",{
			class:"fas fa-step-backward" 
		},null,-1)])]),(0,e.createElementVNode)("button",{
			class:"ctrl-btn play-btn",onClick:Y 
		},[(0,e.createElementVNode)("i",{
			class:(0,e.normalizeClass)(["fas",s.value?"fa-pause":"fa-play"]) 
		},null,2)]),(0,e.createElementVNode)("button",{
			class:"ctrl-btn",onClick:F 
		},[...me[16]||(me[16]=[(0,e.createElementVNode)("i",{
			class:"fas fa-step-forward" 
		},null,-1)])]),(0,e.createElementVNode)("button",{
			class:"ctrl-btn",onClick:J 
		},[(0,e.createElementVNode)("i",{
			class:(0,e.normalizeClass)(["fas",A.value==="sequence"?"fa-sync-alt":"fa-random"]) 
		},null,2)])])]),(0,e.createCommentVNode)(" \u97F3\u91CF\u63A7\u5236 "),(0,e.createVNode)(e.Transition,{
			name:"fade" 
		},{
			default:(0,e.withCtx)(()=>[C.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",w2,[(0,e.createElementVNode)("div",{
				ref_key:"volumeSliderRef",ref:Ce,class:"volume-slider",onPointerdown:Se,onClick:I 
			},[(0,e.createElementVNode)("div",{
				class:"volume-slider-current",style:(0,e.normalizeStyle)({
					height:100*c.value+"%" 
				}) 
			},[...me[17]||(me[17]=[(0,e.createElementVNode)("div",{
				class:"volume-slider-handle" 
			},null,-1)])],4)],544),(0,e.createElementVNode)("div",F2,(0,e.toDisplayString)(Math.round(100*c.value))+"%",1)])):(0,e.createCommentVNode)("v-if",!0)]),_:1 
		}),(0,e.createCommentVNode)(" \u804A\u5929\u533A\u57DF\uFF08\u53EF\u6298\u53E0\uFF09 "),(0,e.createElementVNode)("div",{
			class:(0,e.normalizeClass)(["chat-section",{
				expanded:M.value 
			}]) 
		},[(0,e.createElementVNode)("div",{
			class:"chat-toggle",onClick:Be 
		},[me[18]||(me[18]=(0,e.createElementVNode)("div",{
			class:"toggle-bar" 
		},null,-1)),(0,e.createElementVNode)("span",N2,(0,e.toDisplayString)(M.value?"\u6536\u8D77\u804A\u5929":"\u5C55\u5F00\u804A\u5929"),1)]),(0,e.createVNode)(e.Transition,{
			name:"slide" 
		},{
			default:(0,e.withCtx)(()=>[M.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",V2,[(0,e.createElementVNode)("div",{
				class:"chat-messages",ref_key:"chatMessagesRef",ref:T 
			},[(0,e.createCommentVNode)(" \u5207\u6B4C\u7CFB\u7EDF\u6D88\u606F "),((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(d.value,(we,Me)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{
				key:Me 
			},[we.type==="song-change"?((0,e.openBlock)(),(0,e.createElementBlock)("div",D2,[(0,e.createElementVNode)("span",S2,(0,e.toDisplayString)(we.isMe?"\u4F60":t.value.name)+" \u5207\u6362\u4E86\u6B4C\u66F2",1),we.song?((0,e.openBlock)(),(0,e.createElementBlock)("span",z2,"\u300C"+(0,e.toDisplayString)(we.song)+"\u300D",1)):(0,e.createCommentVNode)("v-if",!0),(0,e.createCommentVNode)(" song-change \u4E0D\u663E\u793A\u65F6\u95F4 ")])):((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{
				key:1 
			},[(0,e.createCommentVNode)(" \u666E\u901A\u6D88\u606F "),(0,e.createElementVNode)("div",{
				class:(0,e.normalizeClass)(["chat-msg",{
					mine:we.isMe 
				}]) 
			},[we.isMe?(0,e.createCommentVNode)("v-if",!0):((0,e.openBlock)(),(0,e.createElementBlock)("img",{
				key:0,src:t.value.avatar,class:"msg-avatar" 
			},null,8,M2)),(0,e.createCommentVNode)(" \u6587\u5B57\u6D88\u606F "),we.type==="text"?((0,e.openBlock)(),(0,e.createElementBlock)("div",I2,[(0,e.createElementVNode)("div",T2,(0,e.toDisplayString)(we.content),1),we.time?((0,e.openBlock)(),(0,e.createElementBlock)("div",j2,(0,e.toDisplayString)(we.time),1)):(0,e.createCommentVNode)("v-if",!0)])):we.type==="voice"?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{
				key:2 
			},[(0,e.createCommentVNode)(" \u8BED\u97F3\u6D88\u606F "),(0,e.createElementVNode)("div",Y2,[(0,e.createElementVNode)("div",{
				class:(0,e.normalizeClass)(["voice-bubble-content",{
					playing:b.value===Me 
				}]),onClick:Ge=>(Ne=>{
					const Pe=h.value[Ne];if(!Pe||Pe.type!=="voice")return;if(b.value===Ne)return void v(Ne);b.value!==null&&v(b.value),b.value=Ne;const qe=Pe.voiceText||Pe.content||"";if(!qe)return void(b.value=null);let Ze=(m[Ne]||"").length;m[Ne]===void 0&&(m[Ne]=""),Ze<qe.length&&(m[Ne]=qe.substring(0,Ze+1),Ze++),u=setInterval(()=>{
						if(Ze<qe.length){
							const mn=qe.substring(0,Ze+1);m[Ne]=mn,Ze++ 
						}else m[Ne]=qe,v(Ne) 
					},200) 
				})(Me) 
			},[(0,e.createElementVNode)("div",U2,[b.value!==Me?((0,e.openBlock)(),(0,e.createElementBlock)("i",W2)):((0,e.openBlock)(),(0,e.createElementBlock)("i",P2))]),(0,e.createElementVNode)("span",q2,(0,e.toDisplayString)(we.duration||"0:00"),1),(0,e.createElementVNode)("div",_2,[((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(5,Ge=>(0,e.createElementVNode)("span",{
				key:Ge 
			})),64))])],10,G2),(0,e.createCommentVNode)(" \u8BED\u97F3\u8F6C\u6587\u5B57\u533A\u57DF "),m[Me]!==void 0?((0,e.openBlock)(),(0,e.createElementBlock)("div",$2,[(0,e.createElementVNode)("span",L2,(0,e.toDisplayString)(m[Me]),1)])):(0,e.createCommentVNode)("v-if",!0),we.time?((0,e.openBlock)(),(0,e.createElementBlock)("div",R2,(0,e.toDisplayString)(we.time),1)):(0,e.createCommentVNode)("v-if",!0)])],2112)):(0,e.createCommentVNode)("v-if",!0),we.isMe?((0,e.openBlock)(),(0,e.createElementBlock)("img",{
				key:3,src:r.value.avatar,class:"msg-avatar" 
			},null,8,O2)):(0,e.createCommentVNode)("v-if",!0)],2)],2112))]))),128))],512),(0,e.createElementVNode)("div",X2,[(0,e.createElementVNode)("button",{
				class:(0,e.normalizeClass)(["voice-mode-btn",{
					active:N.value 
				}]),onClick:ge 
			},[...me[19]||(me[19]=[(0,e.createElementVNode)("i",{
				class:"fas fa-microphone" 
			},null,-1)])],2),(0,e.withDirectives)((0,e.createElementVNode)("input",{
				"onUpdate:modelValue":me[2]||(me[2]=we=>B.value=we),type:"text",placeholder:N.value?"\u8BED\u97F3\u6A21\u5F0F\u5DF2\u5F00\u542F...":"\u8BF4\u70B9\u4EC0\u4E48...",onKeyup:(0,e.withKeys)(ve,["enter"]) 
			},null,40,Q2),[[e.vModelText,B.value]]),(0,e.createElementVNode)("button",{
				class:"send-btn",onClick:ve,disabled:!B.value.trim() 
			},[...me[20]||(me[20]=[(0,e.createElementVNode)("i",{
				class:"fas fa-paper-plane" 
			},null,-1)])],8,Z2),(0,e.createElementVNode)("button",{
				class:(0,e.normalizeClass)(["refresh-btn",{
					refreshing:P.value 
				}]),onClick:ae,disabled:P.value 
			},[(0,e.createElementVNode)("i",{
				class:(0,e.normalizeClass)(["fas fa-sync-alt",{
					"fa-spin":P.value 
				}]) 
			},null,2)],10,H2)])])):(0,e.createCommentVNode)("v-if",!0)]),_:1 
		})],2),(0,e.createCommentVNode)(" \u64AD\u653E\u5217\u8868 "),(0,e.createVNode)(e.Transition,{
			name:"slide-up" 
		},{
			default:(0,e.withCtx)(()=>[p.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",J2,[(0,e.createElementVNode)("div",{
				class:"playlist-header" 
			},[me[22]||(me[22]=(0,e.createElementVNode)("div",{
				class:"playlist-title" 
			},"\u64AD\u653E\u5217\u8868",-1)),(0,e.createElementVNode)("button",{
				class:"close-btn",onClick:L 
			},[...me[21]||(me[21]=[(0,e.createElementVNode)("i",{
				class:"fas fa-times" 
			},null,-1)])])]),(0,e.createElementVNode)("div",K2,[((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(n.value,(we,Me)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{
				key:Me,class:(0,e.normalizeClass)(["playlist-item",{
					active:Me===o.value 
				}]),onClick:Ge=>(Ne=>{
					const Pe=n.value[Ne];Pe&&j(Pe.title,Pe.artist,!0),mt(Ne),p.value=!1 
				})(Me) 
			},[(0,e.createElementVNode)("div",ny,(0,e.toDisplayString)(Me+1),1),(0,e.createElementVNode)("div",ty,[(0,e.createElementVNode)("div",ay,(0,e.toDisplayString)(we.title),1),(0,e.createElementVNode)("div",ry,(0,e.toDisplayString)(we.artist),1)])],10,ey))),128))])])):(0,e.createCommentVNode)("v-if",!0)]),_:1 
		}),(0,e.createCommentVNode)(" \u641C\u7D22\u9762\u677F "),(0,e.createVNode)(e.Transition,{
			name:"slide-up" 
		},{
			default:(0,e.withCtx)(()=>[X.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",oy,[(0,e.createElementVNode)("div",iy,[(0,e.createElementVNode)("div",sy,[me[24]||(me[24]=(0,e.createElementVNode)("i",{
				class:"fas fa-search search-icon" 
			},null,-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{
				ref_key:"searchInputRef",ref:se,"onUpdate:modelValue":me[3]||(me[3]=we=>K.value=we),type:"text",class:"search-input",placeholder:"\u641C\u7D22\u6B4C\u66F2\u6216\u6B4C\u624B",onKeyup:(0,e.withKeys)(xe,["enter"]) 
			},null,544),[[e.vModelText,K.value]]),K.value?((0,e.openBlock)(),(0,e.createElementBlock)("button",{
				key:0,class:"clear-search",onClick:me[4]||(me[4]=we=>K.value="") 
			},[...me[23]||(me[23]=[(0,e.createElementVNode)("i",{
				class:"fas fa-times" 
			},null,-1)])])):(0,e.createCommentVNode)("v-if",!0)]),(0,e.createElementVNode)("button",{
				class:"close-search",onClick:k 
			},"\u53D6\u6D88")]),(0,e.createElementVNode)("div",ly,[le.value&&oe.value.length===0?((0,e.openBlock)(),(0,e.createElementBlock)("div",cy,[...me[25]||(me[25]=[(0,e.createElementVNode)("i",{
				class:"fas fa-spinner fa-spin" 
			},null,-1),(0,e.createElementVNode)("span",null,"\u6B63\u5728\u641C\u7D22...",-1)])])):ce.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",Ay,[me[26]||(me[26]=(0,e.createElementVNode)("i",{
				class:"fas fa-exclamation-circle" 
			},null,-1)),(0,e.createElementVNode)("span",null,(0,e.toDisplayString)(ce.value),1)])):oe.value.length===0&&H.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",dy,[...me[27]||(me[27]=[(0,e.createElementVNode)("i",{
				class:"fas fa-music" 
			},null,-1),(0,e.createElementVNode)("span",null,"\u672A\u627E\u5230\u76F8\u5173\u6B4C\u66F2",-1)])])):((0,e.openBlock)(),(0,e.createElementBlock)("div",py,[le.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",Cy,[...me[28]||(me[28]=[(0,e.createElementVNode)("i",{
				class:"fas fa-spinner fa-spin" 
			},null,-1),(0,e.createElementVNode)("span",null,"\u6B63\u5728\u641C\u7D22...",-1)])])):(0,e.createCommentVNode)("v-if",!0),((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(oe.value,(we,Me)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{
				key:Me,class:"search-result-item",onClick:Ge=>(Ne=>{
					$a({
						url:Ne.url,artist:Ne.artist,title:Ne.title 
					}),mt(0),X.value=!1 
				})(we) 
			},[we.cover?((0,e.openBlock)(),(0,e.createElementBlock)("div",gy,[(0,e.createElementVNode)("img",{
				src:we.cover,alt:"cover" 
			},null,8,uy)])):((0,e.openBlock)(),(0,e.createElementBlock)("div",fy,[...me[29]||(me[29]=[(0,e.createElementVNode)("i",{
				class:"fas fa-music" 
			},null,-1)])])),(0,e.createElementVNode)("div",by,[(0,e.createElementVNode)("div",vy,(0,e.toDisplayString)(we.title),1),(0,e.createElementVNode)("div",xy,(0,e.toDisplayString)(we.artist),1)]),(0,e.createElementVNode)("div",hy,(0,e.toDisplayString)(we.source),1)],8,my))),128))]))])])):(0,e.createCommentVNode)("v-if",!0)]),_:1 
		})])) 
	} 
});
Fe(840);
const yy=(0,Ye.A)(By,[["__scopeId","data-v-94596e8e"]]),ky={
	class:"phone-app" 
},Ey={
	class:"phone-header" 
},wy={
	class:"header-top" 
},Fy={
	class:"search-bar" 
},Ny={
	class:"contact-list" 
},Vy=["onClick"],Dy={
	class:"contact-avatar" 
},Sy=["src","alt"],zy={
	class:"contact-info" 
},My={
	class:"contact-name" 
},Iy={
	class:"contact-nickname" 
},Ty=(0,e.defineComponent)({
	__name:"index",emits:["back"],setup(a){
		const r=(()=>{
			try{
				const c=getVariables({
					type:"character" 
				}),A=Te().get(c,"phone_data");if(A&&Array.isArray(A.characters))return A.characters 
			}catch(c){
				console.warn("\u65E0\u6CD5\u4ECE\u89D2\u8272\u53D8\u91CF\u52A0\u8F7D\u89D2\u8272\u6570\u636E:",c) 
			}
			return null 
		})()||[],t=(0,e.ref)(r.map(c=>({
			id:c.id,name:c.name,avatar:c.avatar,nickname:c.nickname||c.name 
		}))),n=(0,e.ref)(""),o=(0,e.reactive)({
			active:!1,isLoading:!1,error:null,data:null 
		}),s=(0,e.computed)(()=>{
			if(!n.value)return t.value;const c=n.value.toLowerCase();return t.value.filter(A=>A.name.toLowerCase().includes(c)||A.nickname.toLowerCase().includes(c)) 
		}),i=c=>{
			console.info("[Phone] Call ended, duration:",c),o.active=!1,o.isLoading=!1,o.error=null,o.data=null 
		},l=async c=>{
			if(console.info("[Phone] User said:",c),!o.data)return;const A=o.data.name;o.isLoading=!0;try{
				const p=await(0,wn.fetchVoiceCallDataFromAi)(A,c);if(p.success&&p.data){
					const C=p.data;o.data.thought=C.thought||o.data.thought,o.data.content=C.content||"",await Wn("call",A,{
						name:o.data.name,thought:o.data.thought,content:o.data.content 
					}) 
				} 
			}catch(p){
				console.error("[Phone] Call reply error:",p) 
			}finally{
				o.isLoading=!1 
			} 
		};return(c,A)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",ky,[(0,e.createCommentVNode)(" Voice Call Overlay (\u5168\u5C4F\u663E\u793A) "),o.active&&o.data?((0,e.openBlock)(),(0,e.createBlock)(ir,{
			key:0,"call-data":o.data,"is-loading":o.isLoading,onEnd:i,onReply:l 
		},null,8,["call-data","is-loading"])):((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{
			key:1 
		},[(0,e.createCommentVNode)(" \u8054\u7CFB\u4EBA\u5217\u8868 (\u901A\u8BDD\u65F6\u9690\u85CF) "),(0,e.createCommentVNode)(" Header "),(0,e.createElementVNode)("div",Ey,[(0,e.createElementVNode)("div",wy,[(0,e.createElementVNode)("i",{
			class:"fas fa-arrow-left back-btn",onClick:A[0]||(A[0]=p=>c.$emit("back")) 
		}),A[2]||(A[2]=(0,e.createElementVNode)("h1",null,"\u7535\u8BDD",-1))]),(0,e.createElementVNode)("div",Fy,[A[3]||(A[3]=(0,e.createElementVNode)("i",{
			class:"fas fa-search" 
		},null,-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{
			"onUpdate:modelValue":A[1]||(A[1]=p=>n.value=p),type:"text",placeholder:"\u641C\u7D22\u8054\u7CFB\u4EBA..." 
		},null,512),[[e.vModelText,n.value]])])]),(0,e.createCommentVNode)(" Contact List "),(0,e.createElementVNode)("div",Ny,[((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(s.value,p=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:p.id,class:"contact-item",onClick:C=>(async E=>{
				o.active=!0,o.isLoading=!0,o.error=null,o.data={
					name:E.name,avatar:E.avatar,thought:"\u6B63\u5728\u63A5\u901A\u4E2D...",content:"\u8BF7\u7A0D\u5019..." 
				};try{
					const $=(0,wn.loadApiConfigForView)("voiceCall");if(!$.url||!$.key||!$.model)return o.error="\u8BF7\u5148\u5728\u8BBE\u7F6E\u4E2D\u914D\u7F6E API",o.data.thought="\u65E0\u6CD5\u63A5\u901A",o.data.content="\u8BF7\u5148\u5728\u8BBE\u7F6E\u4E2D\u914D\u7F6E API",void(o.isLoading=!1);const O=await(0,wn.fetchVoiceCallDataFromAi)(E.name);if(O.success&&O.data){
						const w=O.data;o.data={
							name:w.name||E.name,avatar:E.avatar,thought:w.thought||"\u901A\u8BDD\u4E2D...",content:w.content||"\u901A\u8BDD\u5DF2\u63A5\u901A..." 
						},await Wn("call",E.name,{
							name:o.data.name,thought:o.data.thought,content:o.data.content 
						}) 
					}else o.error=O.error||"\u83B7\u53D6\u901A\u8BDD\u6570\u636E\u5931\u8D25",o.data.thought="\u901A\u8BDD\u8FDE\u63A5\u5931\u8D25",o.data.content=O.error||"\u65E0\u6CD5\u83B7\u53D6\u901A\u8BDD\u5185\u5BB9" 
				}catch($){
					o.error=$ instanceof Error?$.message:"\u901A\u8BDD\u65F6\u53D1\u751F\u672A\u77E5\u9519\u8BEF",o.data.thought="\u901A\u8BDD\u51FA\u9519",o.data.content="\u901A\u8BDD\u65F6\u53D1\u751F\u9519\u8BEF\uFF0C\u8BF7\u91CD\u8BD5" 
				}finally{
					o.isLoading=!1 
				} 
			})(p) 
		},[(0,e.createElementVNode)("div",Dy,[(0,e.createElementVNode)("img",{
			src:p.avatar,alt:p.name 
		},null,8,Sy)]),(0,e.createElementVNode)("div",zy,[(0,e.createElementVNode)("div",My,(0,e.toDisplayString)(p.name),1),(0,e.createElementVNode)("div",Iy,(0,e.toDisplayString)(p.nickname),1)]),A[4]||(A[4]=(0,e.createElementVNode)("div",{
			class:"call-button" 
		},[(0,e.createElementVNode)("i",{
			class:"fas fa-phone-alt" 
		})],-1))],8,Vy))),128))])],64))])) 
	} 
});
Fe(6281);
const jy=(0,Ye.A)(Ty,[["__scopeId","data-v-a9a52278"]]),Yy={
	class:"sticker-library" 
},Gy={
	class:"nav-bar" 
},Uy={
	class:"nav-left" 
},Wy={
	class:"nav-actions" 
},Py={
	class:"tab-bar" 
},qy={
	class:"inject-toggle" 
},_y={
	class:"toggle-switch" 
},$y={
	key:0,class:"duplicate-warning" 
},Ly={
	class:"sticker-content" 
},Ry={
	class:"sticker-grid" 
},Oy=["onClick"],Xy=["onClick"],Qy={
	key:0,class:"fas fa-check" 
},Zy={
	class:"sticker-image" 
},Hy=["src","alt"],Jy={
	class:"sticker-name" 
},Ky={
	key:1,class:"selection-bar" 
},e5={
	class:"selection-count" 
},n5={
	class:"selection-actions" 
},t5={
	class:"nav-bar" 
},a5={
	class:"nav-left" 
},r5={
	class:"tab-bar" 
},o5={
	class:"character-list" 
},i5=["onClick"],s5={
	class:"char-avatar" 
},l5=["src","alt"],c5={
	class:"char-info" 
},A5={
	class:"char-name" 
},d5={
	class:"char-count" 
},p5={
	class:"nav-bar" 
},C5={
	class:"nav-title" 
},m5={
	class:"nav-actions" 
},g5={
	class:"inject-toggle" 
},u5={
	class:"toggle-switch" 
},f5={
	class:"sticker-content" 
},b5={
	class:"sticker-grid" 
},v5=["onClick"],x5=["onClick"],h5={
	key:0,class:"fas fa-check" 
},B5={
	class:"sticker-image" 
},y5=["src","alt"],k5={
	class:"sticker-name" 
},E5={
	key:0,class:"selection-bar" 
},w5={
	class:"selection-count" 
},F5={
	class:"selection-actions" 
},N5={
	class:"dialog-box" 
},V5={
	class:"dialog-header" 
},D5={
	class:"dialog-body" 
},S5={
	class:"form-group" 
},z5={
	key:0,class:"preview-box" 
},M5=["src"],I5={
	key:0,class:"preview-error" 
},T5={
	class:"form-group" 
},j5={
	class:"dialog-footer" 
},Y5=["disabled"],G5={
	class:"dialog-box" 
},U5={
	class:"dialog-header" 
},W5={
	class:"dialog-body" 
},P5={
	class:"preview-box large" 
},q5=["src"],_5={
	class:"form-group" 
},$5={
	class:"dialog-box" 
},L5={
	class:"dialog-header" 
},R5={
	class:"dialog-body" 
},O5={
	class:"form-group" 
},X5={
	class:"dialog-footer" 
},Q5=["disabled"],Z5={
	class:"dialog-box" 
},H5={
	class:"dialog-header" 
},J5={
	class:"dialog-body" 
},K5={
	class:"import-info" 
},ek={
	class:"import-desc" 
},nk={
	class:"mode-options" 
},tk={
	class:"dialog-footer" 
},ak={
	class:"dialog-box" 
},rk={
	class:"dialog-header" 
},ok={
	class:"dialog-body" 
},ik={
	class:"form-group" 
},sk={
	key:0,class:"preview-box" 
},lk=["src"],ck={
	key:0,class:"preview-error" 
},Ak={
	class:"form-group" 
},dk={
	class:"dialog-footer" 
},pk=["disabled"],Ck={
	class:"dialog-box" 
},mk={
	class:"dialog-header" 
},gk={
	class:"dialog-body" 
},uk={
	class:"preview-box large" 
},fk=["src"],bk={
	class:"form-group" 
},vk={
	class:"dialog-box" 
},xk={
	class:"dialog-header" 
},hk={
	class:"dialog-body" 
},Bk={
	class:"form-group" 
},yk={
	class:"dialog-footer" 
},kk=["disabled"],Ek={
	class:"dialog-box target-dialog" 
},wk={
	class:"dialog-header" 
},Fk={
	class:"dialog-body" 
},Nk={
	class:"target-list" 
},Vk={
	class:"target-info" 
},Dk={
	class:"target-count" 
},Sk=["onClick"],zk={
	class:"target-avatar" 
},Mk=["src","alt"],Ik={
	class:"target-info" 
},Tk={
	class:"target-name" 
},jk={
	class:"target-count" 
},lr="phone_sticker_library",cr="phone_character_sticker_library",Ar="phone_sticker_inject_enabled",dr="phone_sticker_char_only_mode",Yk=(0,e.defineComponent)({
	__name:"StickerLibrary",props:{
		characters:{} 
	},emits:["back"],setup(a){
		const r=(0,e.ref)("common"),t=(0,e.ref)([]),n=(0,e.ref)(!0),o=(0,e.ref)(!1),s=(0,e.ref)(!1),i=(0,e.ref)(!1),l=(0,e.ref)(!1),c=(0,e.ref)(-1),A=(0,e.ref)(!1),p=(0,e.ref)(null),C=(0,e.ref)({
			url:"",name:"" 
		}),E=(0,e.ref)({
			url:"",name:"" 
		}),$=(0,e.ref)(""),O=(0,e.ref)(null),w=(0,e.ref)({}),S=(0,e.ref)(null),Z=(0,e.ref)(!1),te=(0,e.ref)(!1),X=(0,e.ref)(!1),K=(0,e.ref)(-1),oe=(0,e.ref)({
			url:"",name:"" 
		}),le=(0,e.ref)({
			url:"",name:"" 
		}),ce=(0,e.ref)(""),H=(0,e.ref)({}),se=(0,e.computed)({
			get:()=>!!S.value&&!!H.value[S.value],set(L){
				S.value&&(H.value[S.value]=L,Y()) 
			} 
		}),R=(0,e.ref)(new Set),y=(0,e.ref)(new Set),M=(0,e.ref)(!1),B=(0,e.ref)("move"),T=(0,e.ref)("common"),N=(0,e.computed)(()=>S.value&&w.value[S.value]||[]);function P(L){
			return(w.value[L]||[]).length 
		}
		function U(L){
			const k=new Set(R.value);k.has(L)?k.delete(L):k.add(L),R.value=k 
		}
		function h(L){
			const k=new Set(y.value);k.has(L)?k.delete(L):k.add(L),y.value=k 
		}
		function d(){
			R.value=new Set 
		}
		function b(){
			y.value=new Set 
		}
		async function m(){
			const L=R.value.size;if(!await Ie.confirm(`\u786E\u5B9A\u8981\u5220\u9664\u9009\u4E2D\u7684 ${L} \u4E2A\u8868\u60C5\u5305\u5417\uFF1F`))return;const k=Array.from(R.value).sort((ee,ie)=>ie-ee);for(const ee of k)t.value.splice(ee,1);f(),d(),Ie.success(`\u5DF2\u5220\u9664 ${L} \u4E2A\u8868\u60C5\u5305`) 
		}
		async function u(){
			if(!S.value)return;const L=y.value.size;if(!await Ie.confirm(`\u786E\u5B9A\u8981\u5220\u9664\u9009\u4E2D\u7684 ${L} \u4E2A\u8868\u60C5\u5305\u5417\uFF1F`))return;const k=Array.from(y.value).sort((ie,V)=>V-ie),ee=w.value[S.value]||[];for(const ie of k)ee.splice(ie,1);w.value[S.value]=ee,Se(),b(),Ie.success(`\u5DF2\u5220\u9664 ${L} \u4E2A\u8868\u60C5\u5305`) 
		}
		function G(L){
			T.value=L,B.value="move",M.value=!0 
		}
		function q(L){
			T.value=L,B.value="copy",M.value=!0 
		}
		function v(L){
			const k=B.value==="move";if(T.value==="common"){
				const ee=Array.from(R.value).map(ie=>({
					...t.value[ie] 
				}));if(w.value[L]||(w.value[L]=[]),w.value[L].unshift(...ee),Se(),k){
					const ie=Array.from(R.value).sort((V,Ae)=>Ae-V);for(const V of ie)t.value.splice(V,1);f() 
				}
				d(),Ie.success(`\u5DF2${k?"\u79FB\u52A8":"\u590D\u5236"} ${ee.length} \u4E2A\u8868\u60C5\u5305\u5230 ${L}`) 
			}else{
				if(!S.value)return;const ee=w.value[S.value]||[],ie=Array.from(y.value).map(Ae=>({
					...ee[Ae] 
				}));if(L==="common"?(t.value.unshift(...ie),f()):(w.value[L]||(w.value[L]=[]),w.value[L].unshift(...ie)),k){
					const Ae=Array.from(y.value).sort((ye,xe)=>xe-ye);for(const ye of Ae)ee.splice(ye,1);w.value[S.value]=ee 
				}
				Se(),b();const V=L==="common"?"\u901A\u7528\u8868\u60C5\u5305\u5E93":L;Ie.success(`\u5DF2${k?"\u79FB\u52A8":"\u590D\u5236"} ${ie.length} \u4E2A\u8868\u60C5\u5305\u5230 ${V}`) 
			}
			M.value=!1 
		}
		const x=(0,e.computed)(()=>{
			const L=new Map;for(const k of t.value){
				const ee=L.get(k.name)||0;L.set(k.name,ee+1) 
			}
			return Array.from(L.entries()).filter(([,k])=>k>1).map(([k])=>k) 
		});function f(){
			try{
				insertOrAssignVariables({
					[lr]:t.value 
				},{
					type:"character" 
				}) 
			}catch(L){
				console.error("\u4FDD\u5B58\u8868\u60C5\u5305\u5E93\u5931\u8D25:",L) 
			} 
		}
		function D(){
			try{
				insertOrAssignVariables({
					[Ar]:n.value 
				},{
					type:"character" 
				}) 
			}catch(L){
				console.error("\u4FDD\u5B58\u6CE8\u5165\u8BBE\u7F6E\u5931\u8D25:",L) 
			} 
		}
		function Y(){
			try{
				insertOrAssignVariables({
					[dr]:H.value 
				},{
					type:"character" 
				}) 
			}catch(L){
				console.error("\u4FDD\u5B58\u89D2\u8272\u8868\u60C5\u5305\u6A21\u5F0F\u8BBE\u7F6E\u5931\u8D25:",L) 
			} 
		}
		async function j(){
			await Ie.confirm("\u786E\u5B9A\u8981\u6062\u590D\u9ED8\u8BA4\u8868\u60C5\u5305\u5E93\u5417\uFF1F\u5F53\u524D\u8868\u60C5\u5305\u5C06\u88AB\u66FF\u6362\u3002")&&(t.value=[...Pn],f(),Ie.success("\u5DF2\u6062\u590D\u9ED8\u8BA4\u8868\u60C5\u5305\u5E93")) 
		}
		function g(){
			A.value=!1 
		}
		function F(L){
			L.target.src='data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg"/>' 
		}
		function J(){
			C.value.url&&C.value.name&&(t.value.unshift({
				...C.value 
			}),f(),C.value={
				url:"",name:"" 
			},o.value=!1) 
		}
		function re(){
			if(!$.value.trim())return;const L=$.value.trim().split(`
`),k=[];for(const ee of L){
				const ie=ee.trim();if(!ie)continue;const V=ie.indexOf(" ");if(V===-1)continue;const Ae=ie.substring(0,V).trim(),ye=ie.substring(V+1).trim();Ae&&ye&&k.push({
					url:Ae,name:ye 
				}) 
			}
			k.length!==0?(O.value=k,l.value=!0):Ie.warning("\u6CA1\u6709\u6709\u6548\u7684\u8868\u60C5\u5305\u6570\u636E") 
		}
		function Ce(L){
			if(!O.value)return;const k=O.value;t.value=L==="replace"?k:[...k,...t.value],f(),$.value="",i.value=!1,l.value=!1,O.value=null,Ie.success(`\u6210\u529F\u5BFC\u5165 ${k.length} \u4E2A\u8868\u60C5\u5305\uFF08${L==="replace"?"\u66FF\u6362":"\u8FFD\u52A0"}\u6A21\u5F0F\uFF09`) 
		}
		function Ee(L){
			c.value=L,E.value={
				...t.value[L] 
			},s.value=!0 
		}
		function fe(){
			c.value>=0&&E.value.name&&(t.value[c.value]={
				...E.value 
			},f()),s.value=!1 
		}
		function ne(){
			c.value>=0&&(t.value.splice(c.value,1),f()),s.value=!1 
		}
		function I(){
			const L=JSON.stringify(t.value,null,2),k=new Blob([L],{
				type:"application/json" 
			}),ee=URL.createObjectURL(k),ie=an(),V=ie.createElement("a");V.href=ee,V.download="sticker_library.json",ie.body.appendChild(V),V.click(),V.remove(),URL.revokeObjectURL(ee) 
		}
		function Q(){
			p.value?.click() 
		}
		function be(L){
			const k=L.target,ee=k.files?.[0];if(!ee)return;const ie=new FileReader;ie.onload=V=>{
				try{
					const Ae=JSON.parse(V.target?.result);if(Array.isArray(Ae)){
						const ye=Ae.filter(xe=>xe.url&&xe.name);if(ye.length===0)return void Ie.warning("\u6587\u4EF6\u4E2D\u6CA1\u6709\u6709\u6548\u7684\u8868\u60C5\u5305\u6570\u636E");O.value=ye,l.value=!0 
					} 
				}catch{
					Ie.error("JSON \u6587\u4EF6\u683C\u5F0F\u9519\u8BEF") 
				} 
			},ie.readAsText(ee),k.value="" 
		}
		function Se(){
			try{
				insertOrAssignVariables({
					[cr]:w.value 
				},{
					type:"character" 
				}) 
			}catch(L){
				console.error("\u4FDD\u5B58\u89D2\u8272\u8868\u60C5\u5305\u5E93\u5931\u8D25:",L) 
			} 
		}
		function Be(){
			S.value&&oe.value.url&&oe.value.name&&(w.value[S.value]||(w.value[S.value]=[]),w.value[S.value].unshift({
				...oe.value 
			}),Se(),oe.value={
				url:"",name:"" 
			},Z.value=!1) 
		}
		function ge(L){
			K.value=L,le.value={
				...N.value[L] 
			},te.value=!0 
		}
		function ve(){
			!S.value||K.value<0||!le.value.name||(w.value[S.value][K.value]={
				...le.value 
			},Se(),te.value=!1) 
		}
		function Ve(){
			!S.value||K.value<0||(w.value[S.value].splice(K.value,1),Se(),te.value=!1) 
		}
		function ae(){
			if(!S.value||!ce.value.trim())return;const L=ce.value.trim().split(`
`),k=[];for(const ee of L){
				const ie=ee.trim();if(!ie)continue;const V=ie.indexOf(" ");if(V===-1)continue;const Ae=ie.substring(0,V).trim(),ye=ie.substring(V+1).trim();Ae&&ye&&k.push({
					url:Ae,name:ye 
				}) 
			}
			k.length!==0?(w.value[S.value]||(w.value[S.value]=[]),w.value[S.value]=[...k,...w.value[S.value]],Se(),ce.value="",X.value=!1,Ie.success(`\u6210\u529F\u5BFC\u5165 ${k.length} \u4E2A\u8868\u60C5\u5305`)):Ie.warning("\u6CA1\u6709\u6709\u6548\u7684\u8868\u60C5\u5305\u6570\u636E") 
		}
		function W(){
			const L=JSON.stringify(w.value,null,2),k=new Blob([L],{
				type:"application/json" 
			}),ee=URL.createObjectURL(k),ie=an(),V=ie.createElement("a");V.href=ee,V.download="character_sticker_library.json",ie.body.appendChild(V),V.click(),V.remove(),URL.revokeObjectURL(ee) 
		}
		return(0,e.onMounted)(()=>{
			(function(){
				try{
					const L=getVariables({
						type:"character" 
					}),k=Te().get(L,lr);k&&Array.isArray(k)&&k.length>0?t.value=k:(t.value=[...Pn],f()) 
				}catch(L){
					console.error("\u52A0\u8F7D\u8868\u60C5\u5305\u5E93\u5931\u8D25:",L),t.value=[...Pn] 
				} 
			})(),(function(){
				try{
					const L=getVariables({
						type:"character" 
					}),k=Te().get(L,Ar);n.value=k!==!1 
				}catch(L){
					console.error("\u52A0\u8F7D\u6CE8\u5165\u8BBE\u7F6E\u5931\u8D25:",L) 
				} 
			})(),(function(){
				try{
					const L=getVariables({
						type:"character" 
					}),k=Te().get(L,cr);w.value=k&&typeof k=="object"?k:{} 
				}catch(L){
					console.error("\u52A0\u8F7D\u89D2\u8272\u8868\u60C5\u5305\u5E93\u5931\u8D25:",L),w.value={} 
				} 
			})(),(function(){
				try{
					const L=getVariables({
						type:"character" 
					}),k=Te().get(L,dr);H.value=k||{} 
				}catch(L){
					console.error("\u52A0\u8F7D\u89D2\u8272\u8868\u60C5\u5305\u6A21\u5F0F\u8BBE\u7F6E\u5931\u8D25:",L) 
				} 
			})() 
		}),(L,k)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",Yy,[(0,e.createCommentVNode)(" \u901A\u7528\u8868\u60C5\u5305\u5E93\u89C6\u56FE "),r.value==="common"?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{
			key:0 
		},[(0,e.createCommentVNode)(" \u5BFC\u822A\u680F "),(0,e.createElementVNode)("div",Gy,[(0,e.createElementVNode)("div",Uy,[(0,e.createElementVNode)("button",{
			class:"nav-back",onClick:k[0]||(k[0]=ee=>L.$emit("back")) 
		},[...k[53]||(k[53]=[(0,e.createElementVNode)("i",{
			class:"fas fa-chevron-left" 
		},null,-1)])]),(0,e.createElementVNode)("button",{
			class:"nav-save",onClick:f,title:"\u4FDD\u5B58" 
		},[...k[54]||(k[54]=[(0,e.createElementVNode)("i",{
			class:"fas fa-save" 
		},null,-1)])])]),k[58]||(k[58]=(0,e.createElementVNode)("span",{
			class:"nav-title" 
		},"\u8868\u60C5\u5305\u5E93",-1)),(0,e.createElementVNode)("div",Wy,[(0,e.createElementVNode)("button",{
			class:"nav-btn",onClick:k[1]||(k[1]=ee=>i.value=!0),title:"\u6279\u91CF\u6DFB\u52A0" 
		},[...k[55]||(k[55]=[(0,e.createElementVNode)("i",{
			class:"fas fa-plus" 
		},null,-1)])]),(0,e.createElementVNode)("button",{
			class:"nav-btn",onClick:Q,title:"\u5BFC\u5165" 
		},[...k[56]||(k[56]=[(0,e.createElementVNode)("i",{
			class:"fas fa-file-import" 
		},null,-1)])]),(0,e.createElementVNode)("button",{
			class:"nav-btn",onClick:I,title:"\u5BFC\u51FA" 
		},[...k[57]||(k[57]=[(0,e.createElementVNode)("i",{
			class:"fas fa-file-export" 
		},null,-1)])])])]),(0,e.createCommentVNode)(" \u6807\u7B7E\u9875\u5207\u6362 "),(0,e.createElementVNode)("div",Py,[(0,e.createElementVNode)("button",{
			class:(0,e.normalizeClass)(["tab-btn",{
				active:r.value==="common" 
			}]),onClick:k[2]||(k[2]=ee=>r.value="common") 
		},[...k[59]||(k[59]=[(0,e.createElementVNode)("i",{
			class:"fas fa-globe" 
		},null,-1),(0,e.createTextVNode)(" \u901A\u7528\u8868\u60C5\u5305 ",-1)])],2),(0,e.createElementVNode)("button",{
			class:(0,e.normalizeClass)(["tab-btn",{
				active:r.value==="character" 
			}]),onClick:k[3]||(k[3]=ee=>r.value="character") 
		},[...k[60]||(k[60]=[(0,e.createElementVNode)("i",{
			class:"fas fa-user" 
		},null,-1),(0,e.createTextVNode)(" \u89D2\u8272\u8868\u60C5\u5305 ",-1)])],2)]),(0,e.createCommentVNode)(" \u63D0\u793A\u8BCD\u6CE8\u5165\u5F00\u5173 "),(0,e.createElementVNode)("div",qy,[k[62]||(k[62]=(0,e.createElementVNode)("div",{
			class:"inject-label" 
		},[(0,e.createElementVNode)("i",{
			class:"fas fa-syringe" 
		}),(0,e.createElementVNode)("span",null,"\u6CE8\u5165\u63D0\u793A\u8BCD")],-1)),(0,e.createElementVNode)("label",_y,[(0,e.withDirectives)((0,e.createElementVNode)("input",{
			type:"checkbox","onUpdate:modelValue":k[4]||(k[4]=ee=>n.value=ee),onChange:D 
		},null,544),[[e.vModelCheckbox,n.value]]),k[61]||(k[61]=(0,e.createElementVNode)("span",{
			class:"toggle-slider" 
		},null,-1))])]),(0,e.createCommentVNode)(" \u91CD\u540D\u8B66\u544A "),x.value.length>0?((0,e.openBlock)(),(0,e.createElementBlock)("div",$y,[k[63]||(k[63]=(0,e.createElementVNode)("i",{
			class:"fas fa-exclamation-triangle" 
		},null,-1)),(0,e.createElementVNode)("span",null,"\u53D1\u73B0\u91CD\u540D\u8868\u60C5\u5305\uFF1A"+(0,e.toDisplayString)(x.value.join("\u3001")),1)])):(0,e.createCommentVNode)("v-if",!0),(0,e.createCommentVNode)(" \u8868\u60C5\u5305\u7F51\u683C "),(0,e.createElementVNode)("div",Ly,[(0,e.createElementVNode)("div",Ry,[(0,e.createCommentVNode)(" \u6DFB\u52A0\u6309\u94AE "),(0,e.createElementVNode)("div",{
			class:"sticker-item add-item",onClick:k[5]||(k[5]=ee=>o.value=!0) 
		},[...k[64]||(k[64]=[(0,e.createElementVNode)("div",{
			class:"add-icon" 
		},[(0,e.createElementVNode)("i",{
			class:"fas fa-plus" 
		})],-1),(0,e.createElementVNode)("span",{
			class:"add-text" 
		},"\u6DFB\u52A0",-1)])]),(0,e.createCommentVNode)(" \u8868\u60C5\u5305\u5217\u8868 "),((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(t.value,(ee,ie)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:ie,class:(0,e.normalizeClass)(["sticker-item",{
				selected:R.value.has(ie) 
			}]),onClick:V=>Ee(ie) 
		},[(0,e.createElementVNode)("div",{
			class:(0,e.normalizeClass)(["select-circle",{
				checked:R.value.has(ie) 
			}]),onClick:(0,e.withModifiers)(V=>U(ie),["stop"]) 
		},[R.value.has(ie)?((0,e.openBlock)(),(0,e.createElementBlock)("i",Qy)):(0,e.createCommentVNode)("v-if",!0)],10,Xy),(0,e.createElementVNode)("div",Zy,[(0,e.createElementVNode)("img",{
			src:ee.url,alt:ee.name,loading:"lazy",decoding:"async",onError:F 
		},null,40,Hy)]),(0,e.createElementVNode)("div",Jy,(0,e.toDisplayString)(ee.name),1)],10,Oy))),128))]),(0,e.createCommentVNode)(" \u5E95\u90E8\u6062\u590D\u9ED8\u8BA4\u6309\u94AE "),(0,e.createElementVNode)("div",{
			class:"bottom-actions" 
		},[(0,e.createElementVNode)("button",{
			class:"btn-restore-default",onClick:j 
		},[...k[65]||(k[65]=[(0,e.createElementVNode)("i",{
			class:"fas fa-undo" 
		},null,-1),(0,e.createTextVNode)(" \u6062\u590D\u9ED8\u8BA4\u8868\u60C5\u5305 ",-1)])])])]),(0,e.createCommentVNode)(" \u591A\u9009\u64CD\u4F5C\u680F "),R.value.size>0?((0,e.openBlock)(),(0,e.createElementBlock)("div",Ky,[(0,e.createElementVNode)("span",e5,"\u5DF2\u9009\u62E9 "+(0,e.toDisplayString)(R.value.size)+" \u4E2A",1),(0,e.createElementVNode)("div",n5,[(0,e.createElementVNode)("button",{
			class:"action-btn",onClick:k[6]||(k[6]=ee=>G("common")) 
		},"\u79FB\u52A8"),(0,e.createElementVNode)("button",{
			class:"action-btn",onClick:k[7]||(k[7]=ee=>q("common")) 
		},"\u590D\u5236"),(0,e.createElementVNode)("button",{
			class:"action-btn delete",onClick:m 
		},"\u5220\u9664")]),(0,e.createElementVNode)("button",{
			class:"cancel-btn",onClick:d 
		},[...k[66]||(k[66]=[(0,e.createElementVNode)("i",{
			class:"fas fa-times" 
		},null,-1)])])])):(0,e.createCommentVNode)("v-if",!0)],64)):r.value!=="character"||S.value?r.value==="character"&&S.value?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{
			key:2 
		},[(0,e.createCommentVNode)(" \u89D2\u8272\u8868\u60C5\u5305\u5E93 - \u89D2\u8272\u8BE6\u60C5\u89C6\u56FE "),(0,e.createElementVNode)("div",p5,[(0,e.createElementVNode)("button",{
			class:"nav-back",onClick:k[11]||(k[11]=ee=>S.value=null) 
		},[...k[74]||(k[74]=[(0,e.createElementVNode)("i",{
			class:"fas fa-chevron-left" 
		},null,-1)])]),(0,e.createElementVNode)("span",C5,(0,e.toDisplayString)(S.value)+" \u7684\u8868\u60C5\u5305",1),(0,e.createElementVNode)("div",m5,[(0,e.createElementVNode)("button",{
			class:"nav-btn",onClick:k[12]||(k[12]=ee=>X.value=!0),title:"\u6279\u91CF\u5BFC\u5165" 
		},[...k[75]||(k[75]=[(0,e.createElementVNode)("i",{
			class:"fas fa-plus" 
		},null,-1)])])])]),(0,e.createCommentVNode)(" \u79C1\u804A\u4EC5\u4F7F\u7528\u8BE5\u89D2\u8272\u8868\u60C5\u5305 "),(0,e.createElementVNode)("div",g5,[k[77]||(k[77]=(0,e.createElementVNode)("div",{
			class:"inject-label" 
		},[(0,e.createElementVNode)("i",{
			class:"fas fa-syringe" 
		}),(0,e.createElementVNode)("span",null,"\u79C1\u804A\u4EC5\u4F7F\u7528\u8BE5\u89D2\u8272\u8868\u60C5\u5305")],-1)),(0,e.createElementVNode)("label",u5,[(0,e.withDirectives)((0,e.createElementVNode)("input",{
			type:"checkbox","onUpdate:modelValue":k[13]||(k[13]=ee=>se.value=ee) 
		},null,512),[[e.vModelCheckbox,se.value]]),k[76]||(k[76]=(0,e.createElementVNode)("span",{
			class:"toggle-slider" 
		},null,-1))])]),(0,e.createElementVNode)("div",f5,[(0,e.createElementVNode)("div",b5,[(0,e.createCommentVNode)(" \u6DFB\u52A0\u6309\u94AE "),(0,e.createElementVNode)("div",{
			class:"sticker-item add-item",onClick:k[14]||(k[14]=ee=>Z.value=!0) 
		},[...k[78]||(k[78]=[(0,e.createElementVNode)("div",{
			class:"add-icon" 
		},[(0,e.createElementVNode)("i",{
			class:"fas fa-plus" 
		})],-1),(0,e.createElementVNode)("span",{
			class:"add-text" 
		},"\u6DFB\u52A0",-1)])]),(0,e.createCommentVNode)(" \u8868\u60C5\u5305\u5217\u8868 "),((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(N.value,(ee,ie)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:ie,class:(0,e.normalizeClass)(["sticker-item",{
				selected:y.value.has(ie) 
			}]),onClick:V=>ge(ie) 
		},[(0,e.createElementVNode)("div",{
			class:(0,e.normalizeClass)(["select-circle",{
				checked:y.value.has(ie) 
			}]),onClick:(0,e.withModifiers)(V=>h(ie),["stop"]) 
		},[y.value.has(ie)?((0,e.openBlock)(),(0,e.createElementBlock)("i",h5)):(0,e.createCommentVNode)("v-if",!0)],10,x5),(0,e.createElementVNode)("div",B5,[(0,e.createElementVNode)("img",{
			src:ee.url,alt:ee.name,loading:"lazy",decoding:"async",onError:F 
		},null,40,y5)]),(0,e.createElementVNode)("div",k5,(0,e.toDisplayString)(ee.name),1)],10,v5))),128))])]),(0,e.createCommentVNode)(" \u591A\u9009\u64CD\u4F5C\u680F "),y.value.size>0?((0,e.openBlock)(),(0,e.createElementBlock)("div",E5,[(0,e.createElementVNode)("span",w5,"\u5DF2\u9009\u62E9 "+(0,e.toDisplayString)(y.value.size)+" \u4E2A",1),(0,e.createElementVNode)("div",F5,[(0,e.createElementVNode)("button",{
			class:"action-btn",onClick:k[15]||(k[15]=ee=>G("character")) 
		},"\u79FB\u52A8"),(0,e.createElementVNode)("button",{
			class:"action-btn",onClick:k[16]||(k[16]=ee=>q("character")) 
		},"\u590D\u5236"),(0,e.createElementVNode)("button",{
			class:"action-btn delete",onClick:u 
		},"\u5220\u9664")]),(0,e.createElementVNode)("button",{
			class:"cancel-btn",onClick:b 
		},[...k[79]||(k[79]=[(0,e.createElementVNode)("i",{
			class:"fas fa-times" 
		},null,-1)])])])):(0,e.createCommentVNode)("v-if",!0)],64)):(0,e.createCommentVNode)("v-if",!0):((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{
			key:1 
		},[(0,e.createCommentVNode)(" \u89D2\u8272\u8868\u60C5\u5305\u5E93 - \u89D2\u8272\u5217\u8868\u89C6\u56FE "),(0,e.createElementVNode)("div",t5,[(0,e.createElementVNode)("div",a5,[(0,e.createElementVNode)("button",{
			class:"nav-back",onClick:k[8]||(k[8]=ee=>L.$emit("back")) 
		},[...k[67]||(k[67]=[(0,e.createElementVNode)("i",{
			class:"fas fa-chevron-left" 
		},null,-1)])]),(0,e.createElementVNode)("button",{
			class:"nav-save",onClick:Se,title:"\u4FDD\u5B58" 
		},[...k[68]||(k[68]=[(0,e.createElementVNode)("i",{
			class:"fas fa-save" 
		},null,-1)])])]),k[70]||(k[70]=(0,e.createElementVNode)("span",{
			class:"nav-title" 
		},"\u8868\u60C5\u5305\u5E93",-1)),(0,e.createElementVNode)("div",{
			class:"nav-actions" 
		},[(0,e.createElementVNode)("button",{
			class:"nav-btn",onClick:W,title:"\u5BFC\u51FA\u5168\u90E8" 
		},[...k[69]||(k[69]=[(0,e.createElementVNode)("i",{
			class:"fas fa-file-export" 
		},null,-1)])])])]),(0,e.createCommentVNode)(" \u6807\u7B7E\u9875\u5207\u6362 "),(0,e.createElementVNode)("div",r5,[(0,e.createElementVNode)("button",{
			class:(0,e.normalizeClass)(["tab-btn",{
				active:r.value==="common" 
			}]),onClick:k[9]||(k[9]=ee=>r.value="common") 
		},[...k[71]||(k[71]=[(0,e.createElementVNode)("i",{
			class:"fas fa-globe" 
		},null,-1),(0,e.createTextVNode)(" \u901A\u7528\u8868\u60C5\u5305 ",-1)])],2),(0,e.createElementVNode)("button",{
			class:(0,e.normalizeClass)(["tab-btn",{
				active:r.value==="character" 
			}]),onClick:k[10]||(k[10]=ee=>r.value="character") 
		},[...k[72]||(k[72]=[(0,e.createElementVNode)("i",{
			class:"fas fa-user" 
		},null,-1),(0,e.createTextVNode)(" \u89D2\u8272\u8868\u60C5\u5305 ",-1)])],2)]),(0,e.createCommentVNode)(" \u89D2\u8272\u5217\u8868 "),(0,e.createElementVNode)("div",o5,[((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(a.characters,ee=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:ee.name,class:"character-card-wrapper" 
		},[(0,e.createElementVNode)("div",{
			class:"character-card",onClick:ie=>{
				return V=ee.name,S.value=V,void y.value.clear();var V 
			} 
		},[(0,e.createElementVNode)("div",s5,[(0,e.createElementVNode)("img",{
			src:ee.avatar,alt:ee.name,onError:F 
		},null,40,l5)]),(0,e.createElementVNode)("div",c5,[(0,e.createElementVNode)("div",A5,(0,e.toDisplayString)(ee.name),1),(0,e.createElementVNode)("div",d5,(0,e.toDisplayString)(P(ee.name))+" \u4E2A\u8868\u60C5\u5305",1)]),k[73]||(k[73]=(0,e.createElementVNode)("i",{
			class:"fas fa-chevron-right char-arrow" 
		},null,-1))],8,i5)]))),128))])],64)),(0,e.createCommentVNode)(" \u6DFB\u52A0\u8868\u60C5\u5305\u5BF9\u8BDD\u6846 "),o.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:3,class:"dialog-overlay",onClick:k[23]||(k[23]=(0,e.withModifiers)(ee=>o.value=!1,["self"])) 
		},[(0,e.createElementVNode)("div",N5,[(0,e.createElementVNode)("div",V5,[k[81]||(k[81]=(0,e.createElementVNode)("span",null,"\u6DFB\u52A0\u8868\u60C5\u5305",-1)),(0,e.createElementVNode)("button",{
			class:"dialog-close",onClick:k[17]||(k[17]=ee=>o.value=!1) 
		},[...k[80]||(k[80]=[(0,e.createElementVNode)("i",{
			class:"fas fa-times" 
		},null,-1)])])]),(0,e.createElementVNode)("div",D5,[(0,e.createElementVNode)("div",S5,[k[82]||(k[82]=(0,e.createElementVNode)("label",null,"\u56FE\u7247URL",-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{
			"onUpdate:modelValue":k[18]||(k[18]=ee=>C.value.url=ee),type:"text",placeholder:"\u8F93\u5165\u8868\u60C5\u5305\u56FE\u7247\u94FE\u63A5",onInput:g 
		},null,544),[[e.vModelText,C.value.url]])]),C.value.url?((0,e.openBlock)(),(0,e.createElementBlock)("div",z5,[(0,e.createElementVNode)("img",{
			src:C.value.url,alt:"\u9884\u89C8",onError:k[19]||(k[19]=ee=>A.value=!0),onLoad:k[20]||(k[20]=ee=>A.value=!1) 
		},null,40,M5),A.value?((0,e.openBlock)(),(0,e.createElementBlock)("span",I5,"\u56FE\u7247\u52A0\u8F7D\u5931\u8D25")):(0,e.createCommentVNode)("v-if",!0)])):(0,e.createCommentVNode)("v-if",!0),(0,e.createElementVNode)("div",T5,[k[83]||(k[83]=(0,e.createElementVNode)("label",null,"\u540D\u79F0",-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{
			"onUpdate:modelValue":k[21]||(k[21]=ee=>C.value.name=ee),type:"text",placeholder:"\u8F93\u5165\u8868\u60C5\u5305\u540D\u79F0" 
		},null,512),[[e.vModelText,C.value.name]])])]),(0,e.createElementVNode)("div",j5,[(0,e.createElementVNode)("button",{
			class:"btn-cancel",onClick:k[22]||(k[22]=ee=>o.value=!1) 
		},"\u53D6\u6D88"),(0,e.createElementVNode)("button",{
			class:"btn-confirm",onClick:J,disabled:!C.value.url||!C.value.name 
		}," \u6DFB\u52A0 ",8,Y5)])])])):(0,e.createCommentVNode)("v-if",!0),(0,e.createCommentVNode)(" \u7F16\u8F91\u8868\u60C5\u5305\u5BF9\u8BDD\u6846 "),s.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:4,class:"dialog-overlay",onClick:k[26]||(k[26]=(0,e.withModifiers)(ee=>s.value=!1,["self"])) 
		},[(0,e.createElementVNode)("div",G5,[(0,e.createElementVNode)("div",U5,[k[85]||(k[85]=(0,e.createElementVNode)("span",null,"\u7F16\u8F91\u8868\u60C5\u5305",-1)),(0,e.createElementVNode)("button",{
			class:"dialog-close",onClick:k[24]||(k[24]=ee=>s.value=!1) 
		},[...k[84]||(k[84]=[(0,e.createElementVNode)("i",{
			class:"fas fa-times" 
		},null,-1)])])]),(0,e.createElementVNode)("div",W5,[(0,e.createElementVNode)("div",P5,[(0,e.createElementVNode)("img",{
			src:E.value.url,alt:"\u9884\u89C8" 
		},null,8,q5)]),(0,e.createElementVNode)("div",_5,[k[86]||(k[86]=(0,e.createElementVNode)("label",null,"\u540D\u79F0",-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{
			"onUpdate:modelValue":k[25]||(k[25]=ee=>E.value.name=ee),type:"text",placeholder:"\u8F93\u5165\u8868\u60C5\u5305\u540D\u79F0" 
		},null,512),[[e.vModelText,E.value.name]])])]),(0,e.createElementVNode)("div",{
			class:"dialog-footer" 
		},[(0,e.createElementVNode)("button",{
			class:"btn-delete",onClick:ne 
		},[...k[87]||(k[87]=[(0,e.createElementVNode)("i",{
			class:"fas fa-trash" 
		},null,-1),(0,e.createTextVNode)(" \u5220\u9664 ",-1)])]),(0,e.createElementVNode)("button",{
			class:"btn-confirm",onClick:fe 
		},"\u4FDD\u5B58")])])])):(0,e.createCommentVNode)("v-if",!0),(0,e.createCommentVNode)(" \u6279\u91CF\u5BFC\u5165\u5BF9\u8BDD\u6846 "),i.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:5,class:"dialog-overlay",onClick:k[30]||(k[30]=(0,e.withModifiers)(ee=>i.value=!1,["self"])) 
		},[(0,e.createElementVNode)("div",$5,[(0,e.createElementVNode)("div",L5,[k[89]||(k[89]=(0,e.createElementVNode)("span",null,"\u6279\u91CF\u6DFB\u52A0\u8868\u60C5\u5305",-1)),(0,e.createElementVNode)("button",{
			class:"dialog-close",onClick:k[27]||(k[27]=ee=>i.value=!1) 
		},[...k[88]||(k[88]=[(0,e.createElementVNode)("i",{
			class:"fas fa-times" 
		},null,-1)])])]),(0,e.createElementVNode)("div",R5,[(0,e.createElementVNode)("div",O5,[k[90]||(k[90]=(0,e.createElementVNode)("label",null,"\u6BCF\u884C\u683C\u5F0F\uFF1A\u94FE\u63A5 \u540D\u79F0",-1)),(0,e.withDirectives)((0,e.createElementVNode)("textarea",{
			"onUpdate:modelValue":k[28]||(k[28]=ee=>$.value=ee),placeholder:`https://example.com/sticker1.gif \u5F00\u5FC3
https://example.com/sticker2.gif \u96BE\u8FC7`,rows:"8" 
		},null,512),[[e.vModelText,$.value]])]),k[91]||(k[91]=(0,e.createElementVNode)("div",{
			class:"import-hint" 
		},[(0,e.createElementVNode)("i",{
			class:"fas fa-info-circle" 
		}),(0,e.createElementVNode)("span",null,"\u6BCF\u884C\u4E00\u6761\uFF0C\u94FE\u63A5\u548C\u540D\u79F0\u7528\u7A7A\u683C\u5206\u9694")],-1))]),(0,e.createElementVNode)("div",X5,[(0,e.createElementVNode)("button",{
			class:"btn-cancel",onClick:k[29]||(k[29]=ee=>i.value=!1) 
		},"\u53D6\u6D88"),(0,e.createElementVNode)("button",{
			class:"btn-confirm",onClick:re,disabled:!$.value.trim() 
		}," \u4E0B\u4E00\u6B65 ",8,Q5)])])])):(0,e.createCommentVNode)("v-if",!0),(0,e.createCommentVNode)(" \u5BFC\u5165\u6A21\u5F0F\u9009\u62E9\u5F39\u7A97 "),l.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:6,class:"dialog-overlay",onClick:k[35]||(k[35]=(0,e.withModifiers)(ee=>l.value=!1,["self"])) 
		},[(0,e.createElementVNode)("div",Z5,[(0,e.createElementVNode)("div",H5,[k[93]||(k[93]=(0,e.createElementVNode)("span",null,"\u9009\u62E9\u5BFC\u5165\u65B9\u5F0F",-1)),(0,e.createElementVNode)("button",{
			class:"dialog-close",onClick:k[31]||(k[31]=ee=>l.value=!1) 
		},[...k[92]||(k[92]=[(0,e.createElementVNode)("i",{
			class:"fas fa-times" 
		},null,-1)])])]),(0,e.createElementVNode)("div",J5,[(0,e.createElementVNode)("p",K5,"\u68C0\u6D4B\u5230 "+(0,e.toDisplayString)(O.value?.length||0)+" \u4E2A\u8868\u60C5\u5305",1),(0,e.createElementVNode)("p",ek,"\u5F53\u524D\u5DF2\u6709 "+(0,e.toDisplayString)(t.value.length)+" \u4E2A\u8868\u60C5\u5305",1),(0,e.createElementVNode)("div",nk,[(0,e.createElementVNode)("button",{
			class:"mode-btn",onClick:k[32]||(k[32]=ee=>Ce("replace")) 
		},[...k[94]||(k[94]=[(0,e.createElementVNode)("i",{
			class:"fas fa-exchange-alt" 
		},null,-1),(0,e.createElementVNode)("span",null,"\u66FF\u6362",-1),(0,e.createElementVNode)("small",null,"\u6E05\u7A7A\u73B0\u6709\u8868\u60C5\u5305\uFF0C\u4F7F\u7528\u65B0\u7684\u8868\u60C5\u5305",-1)])]),(0,e.createElementVNode)("button",{
			class:"mode-btn",onClick:k[33]||(k[33]=ee=>Ce("append")) 
		},[...k[95]||(k[95]=[(0,e.createElementVNode)("i",{
			class:"fas fa-plus-circle" 
		},null,-1),(0,e.createElementVNode)("span",null,"\u8FFD\u52A0",-1),(0,e.createElementVNode)("small",null,"\u4FDD\u7559\u73B0\u6709\u8868\u60C5\u5305\uFF0C\u5C06\u65B0\u7684\u6DFB\u52A0\u5230\u524D\u9762",-1)])])])]),(0,e.createElementVNode)("div",tk,[(0,e.createElementVNode)("button",{
			class:"btn-cancel",onClick:k[34]||(k[34]=ee=>l.value=!1) 
		},"\u53D6\u6D88")])])])):(0,e.createCommentVNode)("v-if",!0),(0,e.createCommentVNode)(" \u89D2\u8272\u8868\u60C5\u5305 - \u6DFB\u52A0\u5BF9\u8BDD\u6846 "),Z.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:7,class:"dialog-overlay",onClick:k[42]||(k[42]=(0,e.withModifiers)(ee=>Z.value=!1,["self"])) 
		},[(0,e.createElementVNode)("div",ak,[(0,e.createElementVNode)("div",rk,[k[97]||(k[97]=(0,e.createElementVNode)("span",null,"\u6DFB\u52A0\u8868\u60C5\u5305",-1)),(0,e.createElementVNode)("button",{
			class:"dialog-close",onClick:k[36]||(k[36]=ee=>Z.value=!1) 
		},[...k[96]||(k[96]=[(0,e.createElementVNode)("i",{
			class:"fas fa-times" 
		},null,-1)])])]),(0,e.createElementVNode)("div",ok,[(0,e.createElementVNode)("div",ik,[k[98]||(k[98]=(0,e.createElementVNode)("label",null,"\u56FE\u7247URL",-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{
			"onUpdate:modelValue":k[37]||(k[37]=ee=>oe.value.url=ee),type:"text",placeholder:"\u8F93\u5165\u8868\u60C5\u5305\u56FE\u7247\u94FE\u63A5" 
		},null,512),[[e.vModelText,oe.value.url]])]),oe.value.url?((0,e.openBlock)(),(0,e.createElementBlock)("div",sk,[(0,e.createElementVNode)("img",{
			src:oe.value.url,alt:"\u9884\u89C8",onError:k[38]||(k[38]=ee=>A.value=!0),onLoad:k[39]||(k[39]=ee=>A.value=!1) 
		},null,40,lk),A.value?((0,e.openBlock)(),(0,e.createElementBlock)("span",ck,"\u56FE\u7247\u52A0\u8F7D\u5931\u8D25")):(0,e.createCommentVNode)("v-if",!0)])):(0,e.createCommentVNode)("v-if",!0),(0,e.createElementVNode)("div",Ak,[k[99]||(k[99]=(0,e.createElementVNode)("label",null,"\u540D\u79F0",-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{
			"onUpdate:modelValue":k[40]||(k[40]=ee=>oe.value.name=ee),type:"text",placeholder:"\u8F93\u5165\u8868\u60C5\u5305\u540D\u79F0" 
		},null,512),[[e.vModelText,oe.value.name]])])]),(0,e.createElementVNode)("div",dk,[(0,e.createElementVNode)("button",{
			class:"btn-cancel",onClick:k[41]||(k[41]=ee=>Z.value=!1) 
		},"\u53D6\u6D88"),(0,e.createElementVNode)("button",{
			class:"btn-confirm",onClick:Be,disabled:!oe.value.url||!oe.value.name 
		}," \u6DFB\u52A0 ",8,pk)])])])):(0,e.createCommentVNode)("v-if",!0),(0,e.createCommentVNode)(" \u89D2\u8272\u8868\u60C5\u5305 - \u7F16\u8F91\u5BF9\u8BDD\u6846 "),te.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:8,class:"dialog-overlay",onClick:k[45]||(k[45]=(0,e.withModifiers)(ee=>te.value=!1,["self"])) 
		},[(0,e.createElementVNode)("div",Ck,[(0,e.createElementVNode)("div",mk,[k[101]||(k[101]=(0,e.createElementVNode)("span",null,"\u7F16\u8F91\u8868\u60C5\u5305",-1)),(0,e.createElementVNode)("button",{
			class:"dialog-close",onClick:k[43]||(k[43]=ee=>te.value=!1) 
		},[...k[100]||(k[100]=[(0,e.createElementVNode)("i",{
			class:"fas fa-times" 
		},null,-1)])])]),(0,e.createElementVNode)("div",gk,[(0,e.createElementVNode)("div",uk,[(0,e.createElementVNode)("img",{
			src:le.value.url,alt:"\u9884\u89C8" 
		},null,8,fk)]),(0,e.createElementVNode)("div",bk,[k[102]||(k[102]=(0,e.createElementVNode)("label",null,"\u540D\u79F0",-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{
			"onUpdate:modelValue":k[44]||(k[44]=ee=>le.value.name=ee),type:"text",placeholder:"\u8F93\u5165\u8868\u60C5\u5305\u540D\u79F0" 
		},null,512),[[e.vModelText,le.value.name]])])]),(0,e.createElementVNode)("div",{
			class:"dialog-footer" 
		},[(0,e.createElementVNode)("button",{
			class:"btn-delete",onClick:Ve 
		},[...k[103]||(k[103]=[(0,e.createElementVNode)("i",{
			class:"fas fa-trash" 
		},null,-1),(0,e.createTextVNode)(" \u5220\u9664 ",-1)])]),(0,e.createElementVNode)("button",{
			class:"btn-confirm",onClick:ve 
		},"\u4FDD\u5B58")])])])):(0,e.createCommentVNode)("v-if",!0),(0,e.createCommentVNode)(" \u89D2\u8272\u8868\u60C5\u5305 - \u6279\u91CF\u5BFC\u5165\u5BF9\u8BDD\u6846 "),X.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:9,class:"dialog-overlay",onClick:k[49]||(k[49]=(0,e.withModifiers)(ee=>X.value=!1,["self"])) 
		},[(0,e.createElementVNode)("div",vk,[(0,e.createElementVNode)("div",xk,[k[105]||(k[105]=(0,e.createElementVNode)("span",null,"\u6279\u91CF\u6DFB\u52A0\u8868\u60C5\u5305",-1)),(0,e.createElementVNode)("button",{
			class:"dialog-close",onClick:k[46]||(k[46]=ee=>X.value=!1) 
		},[...k[104]||(k[104]=[(0,e.createElementVNode)("i",{
			class:"fas fa-times" 
		},null,-1)])])]),(0,e.createElementVNode)("div",hk,[(0,e.createElementVNode)("div",Bk,[k[106]||(k[106]=(0,e.createElementVNode)("label",null,"\u6BCF\u884C\u683C\u5F0F\uFF1A\u94FE\u63A5 \u540D\u79F0",-1)),(0,e.withDirectives)((0,e.createElementVNode)("textarea",{
			"onUpdate:modelValue":k[47]||(k[47]=ee=>ce.value=ee),placeholder:`https://example.com/sticker1.gif \u5F00\u5FC3
https://example.com/sticker2.gif \u96BE\u8FC7`,rows:"8" 
		},null,512),[[e.vModelText,ce.value]])]),k[107]||(k[107]=(0,e.createElementVNode)("div",{
			class:"import-hint" 
		},[(0,e.createElementVNode)("i",{
			class:"fas fa-info-circle" 
		}),(0,e.createElementVNode)("span",null,"\u6BCF\u884C\u4E00\u6761\uFF0C\u94FE\u63A5\u548C\u540D\u79F0\u7528\u7A7A\u683C\u5206\u9694")],-1))]),(0,e.createElementVNode)("div",yk,[(0,e.createElementVNode)("button",{
			class:"btn-cancel",onClick:k[48]||(k[48]=ee=>X.value=!1) 
		},"\u53D6\u6D88"),(0,e.createElementVNode)("button",{
			class:"btn-confirm",onClick:ae,disabled:!ce.value.trim() 
		}," \u5BFC\u5165 ",8,kk)])])])):(0,e.createCommentVNode)("v-if",!0),(0,e.createCommentVNode)(" \u79FB\u52A8/\u590D\u5236\u76EE\u6807\u9009\u62E9\u5F39\u7A97 "),M.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:10,class:"dialog-overlay",onClick:k[52]||(k[52]=(0,e.withModifiers)(ee=>M.value=!1,["self"])) 
		},[(0,e.createElementVNode)("div",Ek,[(0,e.createElementVNode)("div",wk,[(0,e.createElementVNode)("span",null,(0,e.toDisplayString)(B.value==="move"?"\u79FB\u52A8\u5230":"\u590D\u5236\u5230"),1),(0,e.createElementVNode)("button",{
			class:"dialog-close",onClick:k[50]||(k[50]=ee=>M.value=!1) 
		},[...k[108]||(k[108]=[(0,e.createElementVNode)("i",{
			class:"fas fa-times" 
		},null,-1)])])]),(0,e.createElementVNode)("div",Fk,[(0,e.createElementVNode)("div",Nk,[(0,e.createCommentVNode)(" \u901A\u7528\u8868\u60C5\u5305\u9009\u9879\uFF08\u4ECE\u89D2\u8272\u8868\u60C5\u5305\u79FB\u52A8/\u590D\u5236\u65F6\u663E\u793A\uFF09 "),T.value==="character"?((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:0,class:"target-item",onClick:k[51]||(k[51]=ee=>v("common")) 
		},[k[110]||(k[110]=(0,e.createElementVNode)("div",{
			class:"target-icon common" 
		},[(0,e.createElementVNode)("i",{
			class:"fas fa-globe" 
		})],-1)),(0,e.createElementVNode)("div",Vk,[k[109]||(k[109]=(0,e.createElementVNode)("div",{
			class:"target-name" 
		},"\u901A\u7528\u8868\u60C5\u5305\u5E93",-1)),(0,e.createElementVNode)("div",Dk,(0,e.toDisplayString)(t.value.length)+" \u4E2A\u8868\u60C5\u5305",1)])])):(0,e.createCommentVNode)("v-if",!0),(0,e.createCommentVNode)(" \u89D2\u8272\u5217\u8868\uFF08\u4ECE\u901A\u7528\u8868\u60C5\u5305\u79FB\u52A8/\u590D\u5236\u65F6\u663E\u793A\uFF09 "),((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(a.characters,ee=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:ee.name,class:"target-item",onClick:ie=>v(ee.name) 
		},[(0,e.createElementVNode)("div",zk,[(0,e.createElementVNode)("img",{
			src:ee.avatar,alt:ee.name,onError:F 
		},null,40,Mk)]),(0,e.createElementVNode)("div",Ik,[(0,e.createElementVNode)("div",Tk,(0,e.toDisplayString)(ee.name),1),(0,e.createElementVNode)("div",jk,(0,e.toDisplayString)(P(ee.name))+" \u4E2A\u8868\u60C5\u5305",1)])],8,Sk))),128))])])])])):(0,e.createCommentVNode)("v-if",!0),(0,e.createCommentVNode)(" \u9690\u85CF\u7684\u6587\u4EF6\u8F93\u5165 "),(0,e.createElementVNode)("input",{
			ref_key:"fileInput",ref:p,type:"file",accept:".json",style:{
				display:"none" 
			},onChange:be 
		},null,544)])) 
	} 
});
Fe(6306);
const Gk=(0,Ye.A)(Yk,[["__scopeId","data-v-2ec91670"]]),Uk={
	class:"image-library" 
},Wk={
	class:"nav-bar" 
},Pk={
	class:"nav-left" 
},qk={
	class:"inject-toggle" 
},_k={
	class:"toggle-switch" 
},$k={
	class:"duplicate-toast-body" 
},Lk={
	class:"duplicate-toast-content" 
},Rk={
	class:"tab-bar" 
},Ok={
	class:"character-list" 
},Xk={
	class:"char-info" 
},Qk={
	class:"char-count" 
},Zk=["onClick"],Hk={
	class:"char-avatar" 
},Jk=["src","alt"],Kk={
	class:"char-info" 
},eE={
	class:"char-name" 
},nE={
	class:"char-count" 
},tE={
	class:"nav-bar" 
},aE={
	class:"nav-title" 
},rE={
	class:"nav-actions" 
},oE={
	class:"image-content" 
},iE={
	class:"image-grid" 
},sE=["onClick"],lE={
	class:"image-preview" 
},cE=["src","alt"],AE={
	class:"image-name" 
},dE={
	class:"dialog-box" 
},pE={
	class:"dialog-header" 
},CE={
	class:"dialog-body" 
},mE={
	class:"form-group" 
},gE={
	class:"dialog-footer" 
},uE=["disabled"],fE={
	class:"dialog-box" 
},bE={
	class:"dialog-header" 
},vE={
	class:"dialog-body" 
},xE={
	class:"form-group" 
},hE={
	key:0,class:"preview-box" 
},BE=["src"],yE={
	key:0,class:"preview-error" 
},kE={
	class:"form-group" 
},EE={
	class:"dialog-footer" 
},wE=["disabled"],FE={
	class:"dialog-box" 
},NE={
	class:"dialog-header" 
},VE={
	class:"dialog-body" 
},DE={
	class:"preview-box large" 
},SE=["src"],zE={
	class:"form-group" 
},ME={
	class:"dialog-box" 
},IE={
	class:"dialog-header" 
},TE={
	class:"dialog-body" 
},jE={
	key:0,class:"validation-warnings" 
},YE={
	class:"warning-list" 
},GE={
	class:"import-info" 
},UE={
	class:"import-desc" 
},WE={
	class:"mode-options" 
},PE={
	class:"dialog-footer" 
},ca="phone_character_images",Aa="phone_character_live_images",pr="phone_image_inject_enabled",qE=(0,e.defineComponent)({
	__name:"CharacterImageLibrary",props:{
		characters:{} 
	},emits:["back","save"],setup(a){
		const r=a,t=(0,e.ref)("chat"),n=(0,e.ref)(!0),o=(0,e.ref)({}),s=(0,e.ref)({}),i=(0,e.computed)({
			get:()=>t.value==="chat"?o.value:s.value,set:q=>{
				t.value==="chat"?o.value=q:s.value=q 
			} 
		}),l=(0,e.ref)(null),c=(0,e.ref)(!1),A=(0,e.ref)(!1),p=(0,e.ref)(!1),C=(0,e.ref)(!1),E=(0,e.ref)(-1),$=(0,e.ref)(!1),O=(0,e.ref)(null),w=(0,e.ref)({
			url:"",name:"" 
		}),S=(0,e.ref)(""),Z=(0,e.ref)({
			url:"",name:"" 
		}),te=(0,e.ref)(null),X=(0,e.ref)(null),K=(0,e.computed)(()=>{
			const q=[],v=new Map;for(const Y of Object.values(o.value))if(Array.isArray(Y))for(const j of Y){
				const g=v.get(j.name)||0;v.set(j.name,g+1) 
			}
			const x=Array.from(v.entries()).filter(([,Y])=>Y>1).map(([Y])=>Y);x.length>0&&q.push({
				character:"\u804A\u5929\u56FE\u7247\u5E93",names:x 
			});const f=new Map;for(const Y of Object.values(s.value))if(Array.isArray(Y))for(const j of Y){
				const g=f.get(j.name)||0;f.set(j.name,g+1) 
			}
			const D=Array.from(f.entries()).filter(([,Y])=>Y>1).map(([Y])=>Y);return D.length>0&&q.push({
				character:"\u76F4\u64AD\u56FE\u7247\u5E93",names:D 
			}),q 
		}),oe=(0,e.computed)(()=>K.value&&K.value.length!==0?K.value.map(q=>`${q.character}:${q.names.join(",")}`).join("|"):""),le=(0,e.ref)(""),ce=(0,e.ref)(!1),iu=(0,e.ref)(!1);function H(){
			le.value=oe.value,ce.value=!1 
		}(0,e.watch)(()=>[l.value,oe.value],([q,v])=>{
			if(!q)return v?void(le.value!==v&&(ce.value=!0)):(ce.value=!1,void(le.value=""));ce.value=!1 
		},{
			immediate:!0 
		});const se=(0,e.computed)(()=>l.value&&i.value[l.value]||[]);function R(q){
			return(i.value[q]||[]).length 
		}
		function y(q){
			const v={
				isValid:!0,missingInImport:[],missingInCharacters:[],warnings:[] 
			},x=new Set;q.chat&&Object.keys(q.chat).forEach(D=>x.add(D)),q.live&&Object.keys(q.live).forEach(D=>x.add(D));const f=new Set(r.characters.map(D=>D.name));for(const D of f)x.has(D)||v.missingInImport.push(D);for(const D of x)D==="__common__"||f.has(D)||v.missingInCharacters.push(D);return v.missingInImport.length>0&&v.warnings.push(`\u4EE5\u4E0B\u89D2\u8272\u5728\u5BFC\u5165\u6570\u636E\u4E2D\u6CA1\u6709\u56FE\u7247\uFF1A${v.missingInImport.join("\u3001")}`),v.missingInCharacters.length>0&&v.warnings.push(`\u5BFC\u5165\u6570\u636E\u5305\u542B\u4E0D\u5728\u89D2\u8272\u5217\u8868\u4E2D\u7684\u89D2\u8272\uFF1A${v.missingInCharacters.join("\u3001")}`),v.isValid=v.warnings.length===0,v 
		}
		function M(){
			try{
				const q=t.value==="chat"?ca:Aa,v=t.value==="chat"?o.value:s.value;insertOrAssignVariables({
					[q]:v 
				},{
					type:"character" 
				}) 
			}catch(q){
				console.error("\u4FDD\u5B58\u89D2\u8272\u56FE\u7247\u5E93\u5931\u8D25:",q) 
			} 
		}
		function B(){
			try{
				insertOrAssignVariables({
					[pr]:n.value 
				},{
					type:"character" 
				}) 
			}catch(q){
				console.error("\u4FDD\u5B58\u6CE8\u5165\u8BBE\u7F6E\u5931\u8D25:",q) 
			} 
		}
		function T(q){
			l.value=q,i.value[q]||(i.value[q]=[]) 
		}
		function N(q){
			q.target.src='data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg"/>' 
		}
		function P(){
			w.value.url&&w.value.name&&l.value&&(i.value[l.value]||(i.value[l.value]=[]),i.value[l.value].unshift({
				...w.value 
			}),M(),w.value={
				url:"",name:"" 
			},c.value=!1) 
		}
		async function V(){
			if(iu.value)return; const q=an().createElement("input"); q.type="file",q.accept="image/*",q.style.display="none";try{
				an().body.appendChild(q);
			}catch{}
			q.onchange=()=>{
				const v=q.files?.[0];if(!v)return; const x=new FileReader; x.onload=async()=>{
					iu.value=!0; try{
						const{
							uploadImageDataUrlToSillyTavern:f 
						}=await Promise.resolve().then(Fe.bind(Fe,4660)),D=await f(String(x.result),{
							characterName:l.value==="__common__"?"":l.value||"" 
						}); w.value.url=D,w.value.name||(w.value.name=v.name.replace(/\.[^.]+$/,"")) 
					}catch(f){
						Ie.error(f instanceof Error?f.message:"本地上传失败，请检查酒馆的图片上传接口") 
					}finally{
						iu.value=!1 
					} 
				},x.readAsDataURL(v) 
			},q.click() 
		}
		function U(){
			if(!S.value.trim()||!l.value)return;const q=S.value.trim().split(`
`),v=[];for(const x of q){
				const f=x.trim();if(!f)continue;const D=f.indexOf(" ");if(D===-1)continue;const Y=f.substring(0,D).trim(),j=f.substring(D+1).trim();Y&&j&&v.push({
					url:Y,name:j 
				}) 
			}
			v.length!==0?(i.value[l.value]||(i.value[l.value]=[]),i.value[l.value]=[...v,...i.value[l.value]],M(),S.value="",A.value=!1,Ie.success(`\u6210\u529F\u5BFC\u5165 ${v.length} \u5F20\u56FE\u7247`)):Ie.warning("\u6CA1\u6709\u6709\u6548\u7684\u56FE\u7247\u6570\u636E") 
		}
		function h(){
			!l.value||E.value<0||!Z.value.name||(i.value[l.value][E.value]={
				...Z.value 
			},M(),p.value=!1) 
		}
		function d(){
			!l.value||E.value<0||(i.value[l.value].splice(E.value,1),M(),p.value=!1) 
		}
		function b(){
			const q={
				chat:o.value,live:s.value 
			},v=JSON.stringify(q,null,2),x=new Blob([v],{
				type:"application/json" 
			}),f=URL.createObjectURL(x),D=an(),Y=D.createElement("a");Y.href=f,Y.download="character_images.json",D.body.appendChild(Y),Y.click(),Y.remove(),URL.revokeObjectURL(f) 
		}
		function m(){
			O.value?.click() 
		}
		function u(q){
			const v=q.target,x=v.files?.[0];if(!x)return;const f=new FileReader;f.onload=D=>{
				try{
					const Y=JSON.parse(D.target?.result);if(Y&&typeof Y=="object"&&("chat"in Y||"live"in Y)){
						const j={};if(Y.chat&&typeof Y.chat=="object"){
							const F={};for(const[J,re]of Object.entries(Y.chat))if(Array.isArray(re)){
								const Ce=re.filter(Ee=>Ee.url&&Ee.name);Ce.length>0&&(F[J]=Ce) 
							}
							j.chat=F 
						}
						if(Y.live&&typeof Y.live=="object"){
							const F={};for(const[J,re]of Object.entries(Y.live))if(Array.isArray(re)){
								const Ce=re.filter(Ee=>Ee.url&&Ee.name);Ce.length>0&&(F[J]=Ce) 
							}
							j.live=F 
						}
						const g=y(j);te.value=j,X.value=g,C.value=!0 
					}else{
						const j=Y;if(typeof j=="object"&&j!==null){
							const g={};for(const[re,Ce]of Object.entries(j))if(Array.isArray(Ce)){
								const Ee=Ce.filter(fe=>fe.url&&fe.name);Ee.length>0&&(g[re]=Ee) 
							}
							const F=t.value==="chat"?{
								chat:g 
							}:{
								live:g 
							},J=y(F);te.value=F,X.value=J,C.value=!0 
						} 
					} 
				}catch{
					Ie.error("JSON \u6587\u4EF6\u683C\u5F0F\u9519\u8BEF") 
				} 
			},f.readAsText(x),v.value="" 
		}
		function G(q){
			if(!te.value)return;const v=te.value;let x=0;if(v.chat){
				if(q==="replace")o.value=v.chat;else for(const[f,D]of Object.entries(v.chat))o.value[f]||(o.value[f]=[]),o.value[f]=[...D,...o.value[f]];x+=Object.values(v.chat).reduce((f,D)=>f+D.length,0) 
			}
			if(v.live){
				if(q==="replace")s.value=v.live;else for(const[f,D]of Object.entries(v.live))s.value[f]||(s.value[f]=[]),s.value[f]=[...D,...s.value[f]];x+=Object.values(v.live).reduce((f,D)=>f+D.length,0) 
			}
			insertOrAssignVariables({
				[ca]:o.value 
			},{
				type:"character" 
			}),insertOrAssignVariables({
				[Aa]:s.value 
			},{
				type:"character" 
			}),C.value=!1,te.value=null,X.value=null,Ie.success(`\u6210\u529F\u5BFC\u5165 ${x} \u5F20\u56FE\u7247\uFF08${q==="replace"?"\u66FF\u6362":"\u8FFD\u52A0"}\u6A21\u5F0F\uFF09`) 
		}
		return(0,e.onMounted)(()=>{
			(function(){
				try{
					const q=getVariables({
						type:"character" 
					}),v=Te().get(q,ca);v&&typeof v=="object"&&(o.value=v);const x=Te().get(q,Aa);x&&typeof x=="object"&&(s.value=x) 
				}catch(q){
					console.error("\u52A0\u8F7D\u89D2\u8272\u56FE\u7247\u5E93\u5931\u8D25:",q) 
				} 
			})(),(function(){
				try{
					const q=getVariables({
						type:"character" 
					}),v=Te().get(q,pr);n.value=v!==!1 
				}catch(q){
					console.error("\u52A0\u8F7D\u6CE8\u5165\u8BBE\u7F6E\u5931\u8D25:",q) 
				} 
			})() 
		}),(q,v)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",Uk,[(0,e.createCommentVNode)(" \u89D2\u8272\u5217\u8868\u89C6\u56FE "),l.value?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{
			key:1 
		},[(0,e.createCommentVNode)(" \u89D2\u8272\u56FE\u7247\u8BE6\u60C5\u89C6\u56FE "),(0,e.createElementVNode)("div",tE,[(0,e.createElementVNode)("button",{
			class:"nav-back",onClick:v[7]||(v[7]=x=>l.value=null) 
		},[...v[45]||(v[45]=[(0,e.createElementVNode)("i",{
			class:"fas fa-chevron-left" 
		},null,-1)])]),(0,e.createElementVNode)("span",aE,(0,e.toDisplayString)(l.value==="__common__"?"\u901A\u7528":l.value)+" \u7684"+(0,e.toDisplayString)(t.value==="chat"?"\u804A\u5929":"\u76F4\u64AD")+"\u56FE\u7247",1),(0,e.createElementVNode)("div",rE,[(0,e.createElementVNode)("button",{
			class:"nav-btn",onClick:v[8]||(v[8]=x=>A.value=!0),title:"\u6279\u91CF\u5BFC\u5165" 
		},[...v[46]||(v[46]=[(0,e.createElementVNode)("i",{
			class:"fas fa-plus" 
		},null,-1)])])])]),(0,e.createElementVNode)("div",oE,[(0,e.createElementVNode)("div",iE,[(0,e.createCommentVNode)(" \u6DFB\u52A0\u6309\u94AE "),(0,e.createElementVNode)("div",{
			class:"image-item add-item",onClick:v[9]||(v[9]=x=>c.value=!0) 
		},[...v[47]||(v[47]=[(0,e.createElementVNode)("div",{
			class:"add-icon" 
		},[(0,e.createElementVNode)("i",{
			class:"fas fa-plus" 
		})],-1),(0,e.createElementVNode)("span",{
			class:"add-text" 
		},"\u6DFB\u52A0",-1)])]),(0,e.createCommentVNode)(" \u56FE\u7247\u5217\u8868 "),((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(se.value,(x,f)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:f,class:"image-item",onClick:D=>(function(Y){
				l.value&&(E.value=Y,Z.value={
					...se.value[Y] 
				},p.value=!0) 
			})(f) 
		},[(0,e.createElementVNode)("div",lE,[(0,e.createElementVNode)("img",{
			src:x.url,alt:x.name,loading:"lazy",decoding:"async",onError:N 
		},null,40,cE)]),(0,e.createElementVNode)("div",AE,(0,e.toDisplayString)(x.name),1)],8,sE))),128))])])],64)):((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{
			key:0 
		},[(0,e.createElementVNode)("div",Wk,[(0,e.createElementVNode)("div",Pk,[(0,e.createElementVNode)("button",{
			class:"nav-back",onClick:v[0]||(v[0]=x=>q.$emit("back")) 
		},[...v[29]||(v[29]=[(0,e.createElementVNode)("i",{
			class:"fas fa-chevron-left" 
		},null,-1)])]),(0,e.createElementVNode)("button",{
			class:"nav-save",onClick:v[1]||(v[1]=x=>q.$emit("save")),title:"\u4FDD\u5B58" 
		},[...v[30]||(v[30]=[(0,e.createElementVNode)("i",{
			class:"fas fa-save" 
		},null,-1)])])]),v[33]||(v[33]=(0,e.createElementVNode)("span",{
			class:"nav-title" 
		},"\u89D2\u8272\u56FE\u7247\u5E93",-1)),(0,e.createElementVNode)("div",{
			class:"nav-actions" 
		},[(0,e.createElementVNode)("button",{
			class:"nav-btn",onClick:m,title:"\u5BFC\u5165\u5168\u90E8" 
		},[...v[31]||(v[31]=[(0,e.createElementVNode)("i",{
			class:"fas fa-file-import" 
		},null,-1)])]),(0,e.createElementVNode)("button",{
			class:"nav-btn",onClick:b,title:"\u5BFC\u51FA\u5168\u90E8" 
		},[...v[32]||(v[32]=[(0,e.createElementVNode)("i",{
			class:"fas fa-file-export" 
		},null,-1)])])])]),(0,e.createCommentVNode)(" \u63D0\u793A\u8BCD\u6CE8\u5165\u5F00\u5173 "),(0,e.createElementVNode)("div",qk,[v[35]||(v[35]=(0,e.createElementVNode)("div",{
			class:"inject-label" 
		},[(0,e.createElementVNode)("i",{
			class:"fas fa-syringe" 
		}),(0,e.createElementVNode)("span",null,"\u6CE8\u5165\u63D0\u793A\u8BCD")],-1)),(0,e.createElementVNode)("label",_k,[(0,e.withDirectives)((0,e.createElementVNode)("input",{
			type:"checkbox","onUpdate:modelValue":v[2]||(v[2]=x=>n.value=x),onChange:B 
		},null,544),[[e.vModelCheckbox,n.value]]),v[34]||(v[34]=(0,e.createElementVNode)("span",{
			class:"toggle-slider" 
		},null,-1))])]),(0,e.createCommentVNode)(" \u91CD\u540D\u8B66\u544A\uFF08\u6D6E\u7A97\uFF0C\u53EF\u5173\u95ED\uFF09 "),ce.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:0,class:"duplicate-toast",onClick:v[3]||(v[3]=(0,e.withModifiers)(()=>{},["stop"])) 
		},[v[38]||(v[38]=(0,e.createElementVNode)("div",{
			class:"duplicate-toast-icon" 
		},[(0,e.createElementVNode)("i",{
			class:"fas fa-exclamation-triangle" 
		})],-1)),(0,e.createElementVNode)("div",$k,[v[36]||(v[36]=(0,e.createElementVNode)("div",{
			class:"duplicate-toast-title" 
		},"\u53D1\u73B0\u91CD\u540D\u56FE\u7247",-1)),(0,e.createElementVNode)("div",Lk,[((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(K.value,(x,f)=>((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{
			key:x.character 
		},[(0,e.createTextVNode)((0,e.toDisplayString)(x.character)+"("+(0,e.toDisplayString)(x.names.join("\u3001"))+")",1),f<K.value.length-1?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{
			key:0 
		},[(0,e.createTextVNode)("\uFF1B")],64)):(0,e.createCommentVNode)("v-if",!0)],64))),128))])]),(0,e.createElementVNode)("button",{
			class:"duplicate-toast-close",type:"button",title:"\u5173\u95ED",onClick:H 
		},[...v[37]||(v[37]=[(0,e.createElementVNode)("i",{
			class:"fas fa-times" 
		},null,-1)])])])):(0,e.createCommentVNode)("v-if",!0),(0,e.createCommentVNode)(" \u6807\u7B7E\u9875\u5207\u6362 "),(0,e.createElementVNode)("div",Rk,[(0,e.createElementVNode)("button",{
			class:(0,e.normalizeClass)(["tab-btn",{
				active:t.value==="chat" 
			}]),onClick:v[4]||(v[4]=x=>t.value="chat") 
		},[...v[39]||(v[39]=[(0,e.createElementVNode)("i",{
			class:"fas fa-comment" 
		},null,-1),(0,e.createTextVNode)(" \u804A\u5929\u56FE\u7247 ",-1)])],2),(0,e.createElementVNode)("button",{
			class:(0,e.normalizeClass)(["tab-btn",{
				active:t.value==="live" 
			}]),onClick:v[5]||(v[5]=x=>t.value="live") 
		},[...v[40]||(v[40]=[(0,e.createElementVNode)("i",{
			class:"fas fa-video" 
		},null,-1),(0,e.createTextVNode)(" \u76F4\u64AD\u56FE\u7247 ",-1)])],2)]),(0,e.createElementVNode)("div",Ok,[(0,e.createCommentVNode)(" \u901A\u7528\u56FE\u7247\u5E93\u5165\u53E3 "),(0,e.createElementVNode)("div",{
			class:"character-card common-card",onClick:v[6]||(v[6]=x=>T("__common__")) 
		},[v[42]||(v[42]=(0,e.createElementVNode)("div",{
			class:"char-avatar common-avatar" 
		},[(0,e.createElementVNode)("i",{
			class:"fas fa-globe" 
		})],-1)),(0,e.createElementVNode)("div",Xk,[v[41]||(v[41]=(0,e.createElementVNode)("div",{
			class:"char-name" 
		},"\u901A\u7528\u56FE\u7247\u5E93",-1)),(0,e.createElementVNode)("div",Qk,(0,e.toDisplayString)(R("__common__"))+" \u5F20\u56FE\u7247",1)]),v[43]||(v[43]=(0,e.createElementVNode)("i",{
			class:"fas fa-chevron-right char-arrow" 
		},null,-1))]),(0,e.createCommentVNode)(" \u89D2\u8272\u5217\u8868 "),((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(a.characters,x=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:x.name,class:"character-card",onClick:f=>T(x.name) 
		},[(0,e.createElementVNode)("div",Hk,[(0,e.createElementVNode)("img",{
			src:x.avatar,alt:x.name,onError:N 
		},null,40,Jk)]),(0,e.createElementVNode)("div",Kk,[(0,e.createElementVNode)("div",eE,(0,e.toDisplayString)(x.name),1),(0,e.createElementVNode)("div",nE,(0,e.toDisplayString)(R(x.name))+" \u5F20\u56FE\u7247",1)]),v[44]||(v[44]=(0,e.createElementVNode)("i",{
			class:"fas fa-chevron-right char-arrow" 
		},null,-1))],8,Zk))),128))])],64)),(0,e.createCommentVNode)(" \u6279\u91CF\u5BFC\u5165\u5BF9\u8BDD\u6846 "),A.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:2,class:"dialog-overlay",onClick:v[13]||(v[13]=(0,e.withModifiers)(x=>A.value=!1,["self"])) 
		},[(0,e.createElementVNode)("div",dE,[(0,e.createElementVNode)("div",pE,[v[49]||(v[49]=(0,e.createElementVNode)("span",null,"\u6279\u91CF\u5BFC\u5165\u56FE\u7247",-1)),(0,e.createElementVNode)("button",{
			class:"dialog-close",onClick:v[10]||(v[10]=x=>A.value=!1) 
		},[...v[48]||(v[48]=[(0,e.createElementVNode)("i",{
			class:"fas fa-times" 
		},null,-1)])])]),(0,e.createElementVNode)("div",CE,[(0,e.createElementVNode)("div",mE,[v[50]||(v[50]=(0,e.createElementVNode)("label",null,"\u6BCF\u884C\u683C\u5F0F\uFF1A\u94FE\u63A5 \u56FE\u7247\u540D",-1)),(0,e.withDirectives)((0,e.createElementVNode)("textarea",{
			"onUpdate:modelValue":v[11]||(v[11]=x=>S.value=x),placeholder:`https://example.com/img1.jpg \u56FE\u72471
https://example.com/img2.jpg \u56FE\u72472`,rows:"8" 
		},null,512),[[e.vModelText,S.value]])]),v[51]||(v[51]=(0,e.createElementVNode)("div",{
			class:"import-hint" 
		},[(0,e.createElementVNode)("i",{
			class:"fas fa-info-circle" 
		}),(0,e.createElementVNode)("span",null,"\u6BCF\u884C\u4E00\u6761\uFF0C\u94FE\u63A5\u548C\u540D\u79F0\u7528\u7A7A\u683C\u5206\u9694")],-1))]),(0,e.createElementVNode)("div",gE,[(0,e.createElementVNode)("button",{
			class:"btn-cancel",onClick:v[12]||(v[12]=x=>A.value=!1) 
		},"\u53D6\u6D88"),(0,e.createElementVNode)("button",{
			class:"btn-confirm",onClick:U,disabled:!S.value.trim() 
		}," \u5BFC\u5165 ",8,uE)])])])):(0,e.createCommentVNode)("v-if",!0),(0,e.createCommentVNode)(" \u6DFB\u52A0\u56FE\u7247\u5BF9\u8BDD\u6846 "),c.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:3,class:"dialog-overlay",onClick:v[20]||(v[20]=(0,e.withModifiers)(x=>c.value=!1,["self"])) 
		},[(0,e.createElementVNode)("div",fE,[(0,e.createElementVNode)("div",bE,[v[53]||(v[53]=(0,e.createElementVNode)("span",null,"\u6DFB\u52A0\u56FE\u7247",-1)),(0,e.createElementVNode)("button",{
			class:"dialog-close",onClick:v[14]||(v[14]=x=>c.value=!1) 
		},[...v[52]||(v[52]=[(0,e.createElementVNode)("i",{
			class:"fas fa-times" 
		},null,-1)])])]),(0,e.createElementVNode)("div",vE,[(0,e.createElementVNode)("div",xE,[v[54]||(v[54]=(0,e.createElementVNode)("label",null,"\u56FE\u7247URL",-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{
			"onUpdate:modelValue":v[15]||(v[15]=x=>w.value.url=x),type:"text",placeholder:"\u8F93\u5165\u56FE\u7247\u94FE\u63A5" 
		},null,512),[[e.vModelText,w.value.url]])]),w.value.url?((0,e.openBlock)(),(0,e.createElementBlock)("div",hE,[(0,e.createElementVNode)("img",{
			src:w.value.url,alt:"\u9884\u89C8",onError:v[16]||(v[16]=x=>$.value=!0),onLoad:v[17]||(v[17]=x=>$.value=!1) 
		},null,40,BE),$.value?((0,e.openBlock)(),(0,e.createElementBlock)("span",yE,"\u56FE\u7247\u52A0\u8F7D\u5931\u8D25")):(0,e.createCommentVNode)("v-if",!0)])):(0,e.createCommentVNode)("v-if",!0),(0,e.createElementVNode)("div",kE,[v[55]||(v[55]=(0,e.createElementVNode)("label",null,"\u56FE\u7247\u540D\u79F0",-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{
			"onUpdate:modelValue":v[18]||(v[18]=x=>w.value.name=x),type:"text",placeholder:"\u8F93\u5165\u56FE\u7247\u540D\u79F0\uFF08\u7528\u4E8E\u6D88\u606F\u5F15\u7528\uFF09" 
		},null,512),[[e.vModelText,w.value.name]])]),(0,e.createElementVNode)("button",{
			type:"button",style:"width:100%;margin-top:14px;padding:10px;border:none;border-radius:10px;background:linear-gradient(135deg,#8FB8ED,#A8D0F0);color:#fff;font-size:13px;font-weight:600;cursor:pointer;",disabled:iu.value,onClick:v[65]||(v[65]=(...x)=>V(...x)) 
		},iu.value?"\u4E0A\u4F20\u4E2D\u2026":"\u672C\u5730\u9009\u62E9\u56FE\u7247",8,["disabled"])]),(0,e.createElementVNode)("div",EE,[(0,e.createElementVNode)("button",{
			class:"btn-cancel",onClick:v[19]||(v[19]=x=>c.value=!1) 
		},"\u53D6\u6D88"),(0,e.createElementVNode)("button",{
			class:"btn-confirm",onClick:P,disabled:!w.value.url||!w.value.name 
		}," \u6DFB\u52A0 ",8,wE)])])])):(0,e.createCommentVNode)("v-if",!0),(0,e.createCommentVNode)(" \u7F16\u8F91\u56FE\u7247\u5BF9\u8BDD\u6846 "),p.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:4,class:"dialog-overlay",onClick:v[23]||(v[23]=(0,e.withModifiers)(x=>p.value=!1,["self"])) 
		},[(0,e.createElementVNode)("div",FE,[(0,e.createElementVNode)("div",NE,[v[57]||(v[57]=(0,e.createElementVNode)("span",null,"\u7F16\u8F91\u56FE\u7247",-1)),(0,e.createElementVNode)("button",{
			class:"dialog-close",onClick:v[21]||(v[21]=x=>p.value=!1) 
		},[...v[56]||(v[56]=[(0,e.createElementVNode)("i",{
			class:"fas fa-times" 
		},null,-1)])])]),(0,e.createElementVNode)("div",VE,[(0,e.createElementVNode)("div",DE,[(0,e.createElementVNode)("img",{
			src:Z.value.url,alt:"\u9884\u89C8" 
		},null,8,SE)]),(0,e.createElementVNode)("div",zE,[v[58]||(v[58]=(0,e.createElementVNode)("label",null,"\u56FE\u7247\u540D\u79F0",-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{
			"onUpdate:modelValue":v[22]||(v[22]=x=>Z.value.name=x),type:"text",placeholder:"\u8F93\u5165\u56FE\u7247\u540D\u79F0" 
		},null,512),[[e.vModelText,Z.value.name]])])]),(0,e.createElementVNode)("div",{
			class:"dialog-footer" 
		},[(0,e.createElementVNode)("button",{
			class:"btn-delete",onClick:d 
		},[...v[59]||(v[59]=[(0,e.createElementVNode)("i",{
			class:"fas fa-trash" 
		},null,-1),(0,e.createTextVNode)(" \u5220\u9664 ",-1)])]),(0,e.createElementVNode)("button",{
			class:"btn-confirm",onClick:h 
		},"\u4FDD\u5B58")])])])):(0,e.createCommentVNode)("v-if",!0),(0,e.createCommentVNode)(" \u9690\u85CF\u7684\u6587\u4EF6\u8F93\u5165 "),(0,e.createElementVNode)("input",{
			ref_key:"fileInput",ref:O,type:"file",accept:".json",style:{
				display:"none" 
			},onChange:u 
		},null,544),(0,e.createCommentVNode)(" \u5BFC\u5165\u6A21\u5F0F\u9009\u62E9\u5F39\u7A97 "),C.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:5,class:"dialog-overlay",onClick:v[28]||(v[28]=(0,e.withModifiers)(x=>C.value=!1,["self"])) 
		},[(0,e.createElementVNode)("div",ME,[(0,e.createElementVNode)("div",IE,[v[61]||(v[61]=(0,e.createElementVNode)("span",null,"\u9009\u62E9\u5BFC\u5165\u65B9\u5F0F",-1)),(0,e.createElementVNode)("button",{
			class:"dialog-close",onClick:v[24]||(v[24]=x=>C.value=!1) 
		},[...v[60]||(v[60]=[(0,e.createElementVNode)("i",{
			class:"fas fa-times" 
		},null,-1)])])]),(0,e.createElementVNode)("div",TE,[(0,e.createCommentVNode)(" \u9A8C\u8BC1\u8B66\u544A "),X.value&&X.value.warnings.length>0?((0,e.openBlock)(),(0,e.createElementBlock)("div",jE,[v[62]||(v[62]=(0,e.createElementVNode)("i",{
			class:"fas fa-exclamation-triangle" 
		},null,-1)),(0,e.createElementVNode)("div",YE,[((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(X.value.warnings,(x,f)=>((0,e.openBlock)(),(0,e.createElementBlock)("p",{
			key:f 
		},(0,e.toDisplayString)(x),1))),128))])])):(0,e.createCommentVNode)("v-if",!0),(0,e.createElementVNode)("p",GE," \u68C0\u6D4B\u5230 "+(0,e.toDisplayString)(te.value?.chat?Object.keys(te.value.chat).length:0)+" \u4E2A\u89D2\u8272\u7684\u804A\u5929\u56FE\u7247\uFF0C "+(0,e.toDisplayString)(te.value?.live?Object.keys(te.value.live).length:0)+" \u4E2A\u89D2\u8272\u7684\u76F4\u64AD\u56FE\u7247 ",1),(0,e.createElementVNode)("p",UE," \u5F53\u524D\u5DF2\u6709 "+(0,e.toDisplayString)(Object.keys(o.value).length)+" \u4E2A\u89D2\u8272\u7684\u804A\u5929\u56FE\u7247\uFF0C "+(0,e.toDisplayString)(Object.keys(s.value).length)+" \u4E2A\u89D2\u8272\u7684\u76F4\u64AD\u56FE\u7247 ",1),(0,e.createElementVNode)("div",WE,[(0,e.createElementVNode)("button",{
			class:"mode-btn",onClick:v[25]||(v[25]=x=>G("replace")) 
		},[...v[63]||(v[63]=[(0,e.createElementVNode)("i",{
			class:"fas fa-exchange-alt" 
		},null,-1),(0,e.createElementVNode)("span",null,"\u66FF\u6362",-1),(0,e.createElementVNode)("small",null,"\u6E05\u7A7A\u73B0\u6709\u56FE\u7247\uFF0C\u4F7F\u7528\u5BFC\u5165\u7684\u56FE\u7247",-1)])]),(0,e.createElementVNode)("button",{
			class:"mode-btn",onClick:v[26]||(v[26]=x=>G("append")) 
		},[...v[64]||(v[64]=[(0,e.createElementVNode)("i",{
			class:"fas fa-plus-circle" 
		},null,-1),(0,e.createElementVNode)("span",null,"\u8FFD\u52A0",-1),(0,e.createElementVNode)("small",null,"\u4FDD\u7559\u73B0\u6709\u56FE\u7247\uFF0C\u5C06\u5BFC\u5165\u7684\u56FE\u7247\u6DFB\u52A0\u5230\u524D\u9762",-1)])])])]),(0,e.createElementVNode)("div",PE,[(0,e.createElementVNode)("button",{
			class:"btn-cancel",onClick:v[27]||(v[27]=x=>C.value=!1) 
		},"\u53D6\u6D88")])])])):(0,e.createCommentVNode)("v-if",!0)])) 
	} 
});
Fe(2994);
const _E=(0,Ye.A)(qE,[["__scopeId","data-v-714cb759"]]),$E={
	class:"image-picker-header" 
},LE={
	class:"image-picker-title" 
},RE={
	class:"image-picker-input-section" 
},OE={
	class:"image-picker-input-row" 
},XE=["disabled"],QE={
	class:"image-picker-library" 
},ZE=["onClick"],HE=["src"],JE=["onClick"],KE=["src"],ew=(0,e.defineComponent)({
	__name:"ImagePickerModal",props:{
		visible:{
			type:Boolean 
		},type:{},avatars:{},backgrounds:{} 
	},emits:["update:visible","select"],setup(a,{
		emit:r 
	}){
		const t=a,n=r,o=(0,e.ref)("");(0,e.watch)(()=>t.visible,p=>{
			p&&(o.value="") 
		});const s=()=>{
			n("update:visible",!1) 
		},i=p=>{
			n("select",p),n("update:visible",!1) 
		},l=()=>{
			o.value.trim()&&(n("select",o.value.trim()),n("update:visible",!1)) 
		},c=(0,e.ref)(!1),A=()=>{
			if(c.value)return;const p=document.createElement("input");p.type="file",p.accept="image/*",p.style.display="none";try{
				document.body.appendChild(p);
			}catch{}
			p.onchange=()=>{
				const C=p.files?.[0];if(!C)return;const E=new FileReader;E.onload=async()=>{
					c.value=!0;try{
						const $=await Cr(String(E.result));n("select",$),n("update:visible",!1) 
					}catch($){
						globalThis.toastr?.error?globalThis.toastr.error($ instanceof Error?$.message:"\u672C\u5730\u56FE\u7247\u4E0A\u4F20\u5931\u8D25"):alert($ instanceof Error?$.message:"\u4E0A\u4F20\u5931\u8D25") 
					}finally{
						c.value=!1 
					} 
				},E.readAsDataURL(C) 
			},p.click() 
		};return(p,C)=>a.visible?((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:0,class:"image-picker-overlay",onClick:s 
		},[(0,e.createElementVNode)("div",{
			class:"image-picker-modal",onClick:C[1]||(C[1]=(0,e.withModifiers)(()=>{},["stop"])) 
		},[(0,e.createElementVNode)("div",$E,[(0,e.createElementVNode)("h2",LE,"\u9009\u62E9"+(0,e.toDisplayString)(a.type==="avatar"?"\u5934\u50CF":"\u80CC\u666F"),1),(0,e.createElementVNode)("button",{
			class:"image-picker-close",onClick:s 
		},[...C[2]||(C[2]=[(0,e.createElementVNode)("i",{
			class:"fas fa-times" 
		},null,-1)])])]),(0,e.createCommentVNode)(" \u8F93\u5165URL "),(0,e.createElementVNode)("div",RE,[C[4]||(C[4]=(0,e.createElementVNode)("label",{
			class:"image-picker-label" 
		},"\u8F93\u5165\u56FE\u7247\u94FE\u63A5",-1)),(0,e.createElementVNode)("div",OE,[(0,e.withDirectives)((0,e.createElementVNode)("input",{
			"onUpdate:modelValue":C[0]||(C[0]=E=>o.value=E),type:"text",class:"image-picker-input",placeholder:"\u8BF7\u8F93\u5165\u56FE\u7247URL..." 
		},null,512),[[e.vModelText,o.value]]),(0,e.createElementVNode)("button",{
			class:"image-picker-confirm-btn",disabled:!o.value.trim(),onClick:l 
		},[...C[3]||(C[3]=[(0,e.createElementVNode)("i",{
			class:"fas fa-check" 
		},null,-1)])],8,XE)]),(0,e.createElementVNode)("button",{
			type:"button",class:"image-picker-local-btn",style:"width:100%;margin-top:10px;padding:10px;border:none;border-radius:10px;background:linear-gradient(135deg,#8FB8ED,#A8D0F0);color:#fff;font-size:13px;font-weight:600;cursor:pointer;",disabled:c.value,onClick:C[6]||(C[6]=(...E)=>A(...E)) 
		},c.value?"\u4E0A\u4F20\u4E2D\u2026":"\u672C\u5730\u9009\u62E9\u56FE\u7247",8,["disabled"])]),(0,e.createCommentVNode)(" \u6216\u4ECE\u5E93\u4E2D\u9009\u62E9 "),(0,e.createElementVNode)("div",QE,[C[5]||(C[5]=(0,e.createElementVNode)("label",{
			class:"image-picker-label" 
		},"\u6216\u4ECE\u5E93\u4E2D\u9009\u62E9",-1)),(0,e.createElementVNode)("div",{
			class:(0,e.normalizeClass)(["image-picker-grid",a.type==="background"?"bg-grid":""]) 
		},[a.type==="avatar"?((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,{
			key:0 
		},(0,e.renderList)(a.avatars,(E,$)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:"lib-avatar-"+$,class:"image-picker-item",onClick:O=>i(E) 
		},[(0,e.createElementVNode)("img",{
			src:E,alt:"avatar" 
		},null,8,HE)],8,ZE))),128)):((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,{
			key:1 
		},(0,e.renderList)(a.backgrounds,(E,$)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:"lib-bg-"+$,class:"image-picker-item bg-item",onClick:O=>i(E) 
		},[(0,e.createElementVNode)("img",{
			src:E,alt:"background" 
		},null,8,KE)],8,JE))),128))],2)])])])):(0,e.createCommentVNode)("v-if",!0) 
	} 
});
Fe(400);
const nw=(0,Ye.A)(ew,[["__scopeId","data-v-04d4e2aa"]]),tw={
	class:"url-input-header" 
},aw={
	class:"url-input-title" 
},rw={
	class:"url-input-body" 
},ow={
	class:"url-input-actions" 
},iw=["disabled"];
async function Cr(a){
	const r=/^data:([^;]+);base64,(.*)$/.exec(a);
	if(!r)throw new Error("\u56FE\u7247\u6570\u636E\u683C\u5F0F\u9519\u8BEF");
	const t=r[1]||"image/png",n=r[2],o=t.includes("jpeg")||t.includes("jpg")?"jpg":t.includes("webp")?"webp":"png",s=String(globalThis.SillyTavern?.name2||"").trim()||"phone",i=new Date,l=($,O=2)=>String($).padStart(O,"0"),c=`${s}_${i.getFullYear()}-${l(i.getMonth()+1)}-${l(i.getDate())}@${l(i.getHours())}h${l(i.getMinutes())}m${l(i.getSeconds())}s${l(i.getMilliseconds(),3)}ms.${o}`,A=globalThis.SillyTavern?.getRequestHeaders?{
		...globalThis.SillyTavern.getRequestHeaders(),"Content-Type":"application/json" 
	}:{
		"Content-Type":"application/json" 
	},p=await fetch("/api/images/upload",{
		method:"POST",headers:A,body:JSON.stringify({
			image:n,format:o,ch_name:s,filename:c 
		}) 
	});
	if(!p.ok)throw new Error(`\u4E0A\u4F20\u5931\u8D25 HTTP ${p.status}`);
	const C=await p.json().catch(()=>null);
	let E=String(C?.path||"");
	if(!E)throw new Error("\u4E0A\u4F20\u5931\u8D25\uFF1A\u672A\u8FD4\u56DE\u8DEF\u5F84");
	E=(globalThis.__phoneAbsUrl||(q=>q))(E);
	return E 
}
const sw=(0,e.defineComponent)({
	__name:"UrlInputModal",props:{
		visible:{
			type:Boolean 
		},type:{} 
	},emits:["update:visible","confirm"],setup(a,{
		emit:r 
	}){
		const t=a,n=r,o=(0,e.ref)(""),s=(0,e.ref)(!1),i=()=>{
			if(s.value)return;const A=document.createElement("input");A.type="file",A.accept="image/*",A.onchange=()=>{
				const p=A.files?.[0];if(!p)return;const C=new FileReader;C.onload=async()=>{
					s.value=!0;try{
						const E=await Cr(String(C.result));n("confirm",E),n("update:visible",!1) 
					}catch(E){
						globalThis.toastr?.error?globalThis.toastr.error(E instanceof Error?E.message:"\u672C\u5730\u56FE\u7247\u4E0A\u4F20\u5931\u8D25"):alert(E instanceof Error?E.message:"\u4E0A\u4F20\u5931\u8D25") 
					}finally{
						s.value=!1 
					} 
				},C.readAsDataURL(p) 
			},A.click() 
		};(0,e.watch)(()=>t.visible,A=>{
			A&&(o.value="") 
		});const l=()=>{
			n("update:visible",!1) 
		},c=()=>{
			o.value.trim()&&(n("confirm",o.value.trim()),n("update:visible",!1)) 
		};return(A,p)=>a.visible?((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:0,class:"url-input-overlay",onClick:l 
		},[(0,e.createElementVNode)("div",{
			class:"url-input-modal",onClick:p[1]||(p[1]=(0,e.withModifiers)(()=>{},["stop"])) 
		},[(0,e.createElementVNode)("div",tw,[(0,e.createElementVNode)("h2",aw,"\u6DFB\u52A0"+(0,e.toDisplayString)(a.type==="avatar"?"\u5934\u50CF":"\u80CC\u666F"),1),(0,e.createElementVNode)("button",{
			class:"url-input-close",onClick:l 
		},[...p[2]||(p[2]=[(0,e.createElementVNode)("i",{
			class:"fas fa-times" 
		},null,-1)])])]),(0,e.createElementVNode)("div",rw,[p[3]||(p[3]=(0,e.createElementVNode)("label",{
			class:"url-input-label" 
		},"\u8BF7\u8F93\u5165\u56FE\u7247\u94FE\u63A5",-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{
			"onUpdate:modelValue":p[0]||(p[0]=C=>o.value=C),type:"text",class:"url-input-field",placeholder:"https://example.com/image.jpg",onKeyup:(0,e.withKeys)(c,["enter"]) 
		},null,544),[[e.vModelText,o.value]]),(0,e.createElementVNode)("button",{
			type:"button",class:"url-input-local-btn",style:"width:100%;margin-top:10px;padding:10px;border:none;border-radius:10px;background:linear-gradient(135deg,#8FB8ED,#A8D0F0);color:#fff;font-size:13px;font-weight:600;cursor:pointer;",onClick:p[5]||(p[5]=(...C)=>i(...C)),disabled:s.value 
		},s.value?"\u4E0A\u4F20\u4E2D\u2026":"\u672C\u5730\u9009\u62E9\u56FE\u7247",8,["disabled"])]),(0,e.createElementVNode)("div",ow,[(0,e.createElementVNode)("button",{
			class:"url-input-cancel",onClick:l 
		},"\u53D6\u6D88"),(0,e.createElementVNode)("button",{
			class:"url-input-confirm",onClick:c,disabled:!o.value.trim() 
		},[...p[4]||(p[4]=[(0,e.createElementVNode)("i",{
			class:"fas fa-check" 
		},null,-1),(0,e.createElementVNode)("span",null,"\u786E\u8BA4\u6DFB\u52A0",-1)])],8,iw)])])])):(0,e.createCommentVNode)("v-if",!0) 
	} 
});
Fe(2123);
const lw=(0,Ye.A)(sw,[["__scopeId","data-v-72016271"]]),mr=[{
	key:"privateChat",name:"\u79C1\u804A" 
},{
	key:"groupChat",name:"\u7FA4\u804A" 
},{
	key:"voiceCall",name:"\u901A\u8BDD" 
},{
	key:"dynamic",name:"\u52A8\u6001" 
},{
	key:"dynamicHome",name:"\u52A8\u6001\u4E3B\u9875" 
},{
	key:"forum",name:"\u8BBA\u575B" 
},{
	key:"forumPost",name:"\u8BBA\u575B\u5E16\u5B50" 
},{
	key:"liveList",name:"\u76F4\u64AD\u5217\u8868" 
},{
	key:"live",name:"\u76F4\u64AD" 
},{
	key:"map",name:"\u5730\u56FE" 
},{
	key:"email",name:"\u90AE\u7BB1" 
},{
	key:"browser",name:"\u6D4F\u89C8\u5668" 
},{
	key:"music",name:"\u97F3\u4E50" 
},{
	key:"diary",name:"\u65E5\u8BB0" 
},{
	key:"calendar",name:"\u65E5\u5386" 
},{
	key:"listenTogether",name:"\u4E00\u8D77\u542C" 
},{
	key:"camera",name:"\u76F8\u673A" 
}],gr={
	location:{
		name:"\u5730\u70B9",icons:["fa-map-marker-alt","fa-map-pin","fa-compass","fa-location-arrow","fa-globe","fa-earth-asia","fa-mountain","fa-mountain-sun","fa-tree","fa-leaf","fa-water","fa-umbrella-beach"] 
	},building:{
		name:"\u5EFA\u7B51",icons:["fa-home","fa-house","fa-building","fa-city","fa-store","fa-shop","fa-hospital","fa-school","fa-church","fa-mosque","fa-landmark","fa-monument","fa-warehouse","fa-industry","fa-hotel","fa-igloo"] 
	},transport:{
		name:"\u4EA4\u901A",icons:["fa-car","fa-bus","fa-train","fa-subway","fa-plane","fa-ship","fa-bicycle","fa-motorcycle","fa-road","fa-route","fa-gas-pump","fa-parking"] 
	},nature:{
		name:"\u81EA\u7136",icons:["fa-sun","fa-moon","fa-star","fa-cloud","fa-snowflake","fa-leaf","fa-seedling","fa-fire","fa-bolt","fa-rainbow","fa-wind","fa-tornado"] 
	},food:{
		name:"\u9910\u996E",icons:["fa-utensils","fa-mug-hot","fa-coffee","fa-wine-glass","fa-beer","fa-cocktail","fa-pizza-slice","fa-hamburger","fa-ice-cream","fa-cake-candles","fa-cookie","fa-apple-whole"] 
	},entertainment:{
		name:"\u5A31\u4E50",icons:["fa-gamepad","fa-dice","fa-chess","fa-puzzle-piece","fa-music","fa-headphones","fa-film","fa-tv","fa-masks-theater","fa-ticket","fa-bowling-ball","fa-basketball"] 
	},service:{
		name:"\u670D\u52A1",icons:["fa-phone","fa-envelope","fa-bell","fa-clock","fa-calendar","fa-bank","fa-coins","fa-credit-card","fa-briefcase","fa-graduation-cap","fa-book","fa-newspaper"] 
	},other:{
		name:"\u5176\u4ED6",icons:["fa-heart","fa-flag","fa-gem","fa-crown","fa-gift","fa-key","fa-lock","fa-shield","fa-anchor","fa-rocket","fa-atom","fa-infinity"] 
	} 
},cw={
	class:"icon-category-tabs" 
},Aw=["onClick"],dw={
	class:"icon-picker-grid" 
},pw=["onClick"],Cw=(0,e.defineComponent)({
	__name:"IconPickerModal",props:{
		visible:{
			type:Boolean 
		} 
	},emits:["update:visible","select"],setup(a,{
		emit:r 
	}){
		const t=a,n=r,o=(0,e.ref)("location");(0,e.watch)(()=>t.visible,i=>{
			i&&(o.value="location") 
		});const s=()=>{
			n("update:visible",!1) 
		};return(i,l)=>a.visible?((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:0,class:"icon-picker-overlay",onClick:s 
		},[(0,e.createElementVNode)("div",{
			class:"icon-picker-modal",onClick:l[0]||(l[0]=(0,e.withModifiers)(()=>{},["stop"])) 
		},[(0,e.createElementVNode)("div",{
			class:"icon-picker-header" 
		},[l[2]||(l[2]=(0,e.createElementVNode)("h2",{
			class:"icon-picker-title" 
		},"\u9009\u62E9\u56FE\u6807",-1)),(0,e.createElementVNode)("button",{
			class:"icon-picker-close",onClick:s 
		},[...l[1]||(l[1]=[(0,e.createElementVNode)("i",{
			class:"fas fa-times" 
		},null,-1)])])]),(0,e.createCommentVNode)(" \u5206\u7C7B\u9009\u9879\u5361 "),(0,e.createElementVNode)("div",cw,[((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)((0,e.unref)(gr),(c,A)=>((0,e.openBlock)(),(0,e.createElementBlock)("button",{
			key:A,class:(0,e.normalizeClass)(["icon-category-tab",{
				active:o.value===A 
			}]),onClick:p=>o.value=A 
		},(0,e.toDisplayString)(c.name),11,Aw))),128))]),(0,e.createCommentVNode)(" \u56FE\u6807\u7F51\u683C "),(0,e.createElementVNode)("div",dw,[((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)((0,e.unref)(gr)[o.value].icons,c=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:c,class:"icon-picker-item",onClick:A=>(p=>{
				n("select",p),n("update:visible",!1) 
			})(c) 
		},[(0,e.createElementVNode)("i",{
			class:(0,e.normalizeClass)(["fas",c]) 
		},null,2)],8,pw))),128))])])])):(0,e.createCommentVNode)("v-if",!0) 
	} 
});
Fe(8202);
const mw=(0,Ye.A)(Cw,[["__scopeId","data-v-6a5ceb3b"]]),gw={
	key:0,class:"music-search-overlay" 
},uw={
	class:"music-search-modal" 
},fw={
	class:"music-search-header" 
},bw={
	class:"music-search-input-container" 
},vw={
	class:"music-search-content" 
},xw={
	key:0,class:"music-search-status" 
},hw={
	key:1,class:"music-search-status error" 
},Bw={
	key:2,class:"music-search-status" 
},yw={
	class:"music-search-results" 
},kw={
	key:0,class:"music-search-status music-search-status--inline" 
},Ew=["onClick"],ww={
	key:0,class:"music-result-cover" 
},Fw=["src"],Nw={
	key:1,class:"music-result-cover placeholder" 
},Vw={
	class:"music-result-info" 
},Dw={
	class:"music-result-title" 
},Sw={
	class:"music-result-artist" 
},zw=(0,e.defineComponent)({
	__name:"MusicSearchModal",props:{
		visible:{
			type:Boolean 
		},results:{},isSearching:{
			type:Boolean 
		},searchError:{},hasSearched:{
			type:Boolean 
		} 
	},emits:["update:visible","search","select"],setup(a,{
		emit:r 
	}){
		const t=a,n=r,o=(0,e.ref)(""),s=(0,e.ref)(null);(0,e.watch)(()=>t.visible,c=>{
			c&&(o.value="",(0,e.nextTick)(()=>{
				s.value?.focus() 
			})) 
		});const i=()=>{
			n("update:visible",!1) 
		},l=()=>{
			o.value.trim()&&n("search",o.value.trim()) 
		};return(c,A)=>a.visible?((0,e.openBlock)(),(0,e.createElementBlock)("div",gw,[(0,e.createElementVNode)("div",uw,[(0,e.createElementVNode)("div",fw,[(0,e.createElementVNode)("div",bw,[A[3]||(A[3]=(0,e.createElementVNode)("i",{
			class:"fas fa-search music-search-icon" 
		},null,-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{
			ref_key:"searchInputRef",ref:s,"onUpdate:modelValue":A[0]||(A[0]=p=>o.value=p),type:"text",class:"music-search-input",placeholder:"\u641C\u7D22\u6B4C\u66F2\u6216\u6B4C\u624B",onKeyup:(0,e.withKeys)(l,["enter"]) 
		},null,544),[[e.vModelText,o.value]]),o.value?((0,e.openBlock)(),(0,e.createElementBlock)("button",{
			key:0,class:"music-clear-search",onClick:A[1]||(A[1]=p=>o.value="") 
		},[...A[2]||(A[2]=[(0,e.createElementVNode)("i",{
			class:"fas fa-times" 
		},null,-1)])])):(0,e.createCommentVNode)("v-if",!0)]),(0,e.createElementVNode)("button",{
			class:"music-close-search",onClick:i 
		},"\u53D6\u6D88")]),(0,e.createElementVNode)("div",vw,[(0,e.createCommentVNode)(" \u641C\u7D22\u72B6\u6001\u63D0\u793A "),a.isSearching&&a.results.length===0?((0,e.openBlock)(),(0,e.createElementBlock)("div",xw,[...A[4]||(A[4]=[(0,e.createElementVNode)("i",{
			class:"fas fa-spinner fa-spin" 
		},null,-1),(0,e.createElementVNode)("span",null,"\u6B63\u5728\u641C\u7D22...",-1)])])):a.searchError?((0,e.openBlock)(),(0,e.createElementBlock)("div",hw,[A[5]||(A[5]=(0,e.createElementVNode)("i",{
			class:"fas fa-exclamation-circle" 
		},null,-1)),(0,e.createElementVNode)("span",null,(0,e.toDisplayString)(a.searchError),1)])):a.results.length===0&&a.hasSearched?((0,e.openBlock)(),(0,e.createElementBlock)("div",Bw,[...A[6]||(A[6]=[(0,e.createElementVNode)("i",{
			class:"fas fa-music" 
		},null,-1),(0,e.createElementVNode)("span",null,"\u672A\u627E\u5230\u76F8\u5173\u6B4C\u66F2",-1)])])):((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{
			key:3 
		},[(0,e.createCommentVNode)(" \u641C\u7D22\u7ED3\u679C\u5217\u8868 "),(0,e.createElementVNode)("div",yw,[a.isSearching?((0,e.openBlock)(),(0,e.createElementBlock)("div",kw,[...A[7]||(A[7]=[(0,e.createElementVNode)("i",{
			class:"fas fa-spinner fa-spin" 
		},null,-1),(0,e.createElementVNode)("span",null,"\u6B63\u5728\u641C\u7D22...",-1)])])):(0,e.createCommentVNode)("v-if",!0),((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(a.results,(p,C)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:C,class:"music-search-result-item",onClick:E=>($=>{
				n("select",$) 
			})(p) 
		},[p.cover?((0,e.openBlock)(),(0,e.createElementBlock)("div",ww,[(0,e.createElementVNode)("img",{
			src:p.cover,alt:"cover" 
		},null,8,Fw)])):((0,e.openBlock)(),(0,e.createElementBlock)("div",Nw,[...A[8]||(A[8]=[(0,e.createElementVNode)("i",{
			class:"fas fa-music" 
		},null,-1)])])),(0,e.createElementVNode)("div",Vw,[(0,e.createElementVNode)("div",Dw,(0,e.toDisplayString)(p.title),1),(0,e.createElementVNode)("div",Sw,(0,e.toDisplayString)(p.artist),1)]),A[9]||(A[9]=(0,e.createElementVNode)("div",{
			class:"music-result-add" 
		},[(0,e.createElementVNode)("i",{
			class:"fas fa-plus" 
		})],-1))],8,Ew))),128))])],2112))])])])):(0,e.createCommentVNode)("v-if",!0) 
	} 
});
Fe(8560);
const Mw=(0,Ye.A)(zw,[["__scopeId","data-v-608ca0c0"]]),Iw={
	class:"url-input-body" 
},Tw={
	class:"url-input-actions" 
},jw=["disabled"],Yw=(0,e.defineComponent)({
	__name:"MusicUrlModal",props:{
		visible:{
			type:Boolean 
		} 
	},emits:["update:visible","confirm"],setup(a,{
		emit:r 
	}){
		const t=a,n=r,o=(0,e.ref)({
			title:"",artist:"",url:"" 
		});(0,e.watch)(()=>t.visible,l=>{
			l&&(o.value={
				title:"",artist:"",url:"" 
			}) 
		});const s=()=>{
			n("update:visible",!1) 
		},i=()=>{
			o.value.url.trim()&&o.value.title.trim()&&(n("confirm",{
				title:o.value.title.trim(),artist:o.value.artist.trim()||"\u672A\u77E5\u6B4C\u624B",url:o.value.url.trim() 
			}),n("update:visible",!1)) 
		};return(l,c)=>a.visible?((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:0,class:"url-input-overlay",onClick:s 
		},[(0,e.createElementVNode)("div",{
			class:"url-input-modal",onClick:c[3]||(c[3]=(0,e.withModifiers)(()=>{},["stop"])) 
		},[(0,e.createElementVNode)("div",{
			class:"url-input-header" 
		},[c[5]||(c[5]=(0,e.createElementVNode)("h2",{
			class:"url-input-title" 
		},"\u6DFB\u52A0\u6B4C\u66F2",-1)),(0,e.createElementVNode)("button",{
			class:"url-input-close",onClick:s 
		},[...c[4]||(c[4]=[(0,e.createElementVNode)("i",{
			class:"fas fa-times" 
		},null,-1)])])]),(0,e.createElementVNode)("div",Iw,[c[6]||(c[6]=(0,e.createElementVNode)("label",{
			class:"url-input-label" 
		},"\u6B4C\u66F2\u540D\u79F0",-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{
			"onUpdate:modelValue":c[0]||(c[0]=A=>o.value.title=A),type:"text",class:"url-input-field",placeholder:"\u8BF7\u8F93\u5165\u6B4C\u66F2\u540D\u79F0" 
		},null,512),[[e.vModelText,o.value.title]]),c[7]||(c[7]=(0,e.createElementVNode)("label",{
			class:"url-input-label",style:{
				"margin-top":"12px" 
			} 
		},"\u6B4C\u624B",-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{
			"onUpdate:modelValue":c[1]||(c[1]=A=>o.value.artist=A),type:"text",class:"url-input-field",placeholder:"\u8BF7\u8F93\u5165\u6B4C\u624B\u540D\u79F0" 
		},null,512),[[e.vModelText,o.value.artist]]),c[8]||(c[8]=(0,e.createElementVNode)("label",{
			class:"url-input-label",style:{
				"margin-top":"12px" 
			} 
		},"\u97F3\u9891\u94FE\u63A5",-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{
			"onUpdate:modelValue":c[2]||(c[2]=A=>o.value.url=A),type:"text",class:"url-input-field",placeholder:"https://example.com/song.mp3",onKeyup:(0,e.withKeys)(i,["enter"]) 
		},null,544),[[e.vModelText,o.value.url]])]),(0,e.createElementVNode)("div",Tw,[(0,e.createElementVNode)("button",{
			class:"url-input-cancel",onClick:s 
		},"\u53D6\u6D88"),(0,e.createElementVNode)("button",{
			class:"url-input-confirm",onClick:i,disabled:!o.value.url.trim()||!o.value.title.trim() 
		},[...c[9]||(c[9]=[(0,e.createElementVNode)("i",{
			class:"fas fa-check" 
		},null,-1),(0,e.createElementVNode)("span",null,"\u786E\u8BA4\u6DFB\u52A0",-1)])],8,jw)])])])):(0,e.createCommentVNode)("v-if",!0) 
	} 
});
Fe(7640);
const Gw=(0,Ye.A)(Yw,[["__scopeId","data-v-4c531d11"]]),Uw={
	class:"settings-main" 
},Ww={
	class:"nav-bar" 
},Pw={
	class:"nav-actions" 
},qw={
	class:"modules-list" 
},_w={
	class:"module-info" 
},$w={
	class:"module-desc" 
},Lw={
	class:"module-info" 
},Rw={
	class:"module-desc" 
},Ow={
	class:"module-info" 
},Xw={
	class:"module-desc" 
},Qw={
	class:"module-info" 
},Zw={
	class:"module-desc" 
},Hw=(0,e.defineComponent)({
	__name:"MainMenu",props:{
		characterCount:{},avatarCount:{},backgroundCount:{},musicCount:{},mapName:{},districtCount:{} 
	},emits:["navigate","refresh","importData","exportData"],setup(a){
		const r=()=>{
			pe.activeApp="home" 
		};return(t,n)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",Uw,[(0,e.createCommentVNode)(" \u5BFC\u822A\u680F "),(0,e.createElementVNode)("div",Ww,[(0,e.createElementVNode)("div",{
			class:"nav-left" 
		},[(0,e.createElementVNode)("button",{
			class:"nav-back",onClick:r 
		},[...n[17]||(n[17]=[(0,e.createElementVNode)("i",{
			class:"fas fa-chevron-left" 
		},null,-1)])])]),n[21]||(n[21]=(0,e.createElementVNode)("span",{
			class:"nav-title" 
		},"\u8BBE\u7F6E",-1)),(0,e.createElementVNode)("div",Pw,[(0,e.createElementVNode)("button",{
			class:"nav-btn",title:"\u5237\u65B0\u6570\u636E",onClick:n[0]||(n[0]=o=>t.$emit("refresh")) 
		},[...n[18]||(n[18]=[(0,e.createElementVNode)("i",{
			class:"fas fa-sync-alt" 
		},null,-1)])]),(0,e.createElementVNode)("button",{
			class:"nav-btn",title:"\u5BFC\u5165\u6570\u636E",onClick:n[1]||(n[1]=o=>t.$emit("importData")) 
		},[...n[19]||(n[19]=[(0,e.createElementVNode)("i",{
			class:"fas fa-file-import" 
		},null,-1)])]),(0,e.createElementVNode)("button",{
			class:"nav-btn",title:"\u5BFC\u51FA\u6570\u636E",onClick:n[2]||(n[2]=o=>t.$emit("exportData")) 
		},[...n[20]||(n[20]=[(0,e.createElementVNode)("i",{
			class:"fas fa-file-export" 
		},null,-1)])])])]),(0,e.createCommentVNode)(" \u6A21\u5757\u5217\u8868 "),(0,e.createElementVNode)("div",qw,[(0,e.createCommentVNode)(" API \u914D\u7F6E "),(0,e.createElementVNode)("div",{
			class:"module-card",onClick:n[10]||(n[10]=o=>t.$emit("navigate","api")) 
		},[...n[37]||(n[37]=[(0,e.createStaticVNode)('<div class="module-icon api-icon" data-v-5262ba3a><i class="fas fa-plug" data-v-5262ba3a></i></div><div class="module-info" data-v-5262ba3a><div class="module-title" data-v-5262ba3a>API \u914D\u7F6E</div><div class="module-desc" data-v-5262ba3a>\u914D\u7F6E\u804A\u5929\u63A5\u53E3\u5730\u5740\u548C\u5BC6\u94A5</div></div><i class="fas fa-chevron-right module-arrow" data-v-5262ba3a></i>',3)])]),(0,e.createCommentVNode)(" \u7ED8\u56FE\u914D\u7F6E "),(0,e.createElementVNode)("div",{
			class:"module-card",onClick:n[11]||(n[11]=o=>t.$emit("navigate","imageGen")) 
		},[...n[38]||(n[38]=[(0,e.createStaticVNode)('<div class="module-icon api-icon" data-v-5262ba3a><i class="fas fa-paint-brush" data-v-5262ba3a></i></div><div class="module-info" data-v-5262ba3a><div class="module-title" data-v-5262ba3a>\u7ED8\u56FE\u914D\u7F6E</div><div class="module-desc" data-v-5262ba3a>\u914D\u7F6E NovelAI \u751F\u56FE\u5730\u5740\u548C\u5BC6\u94A5</div></div><i class="fas fa-chevron-right module-arrow" data-v-5262ba3a></i>',3)])]),(0,e.createCommentVNode)(" \u9884\u8BBE\u914D\u7F6E "),(0,e.createElementVNode)("div",{
			class:"module-card",onClick:n[12]||(n[12]=o=>t.$emit("navigate","preset")) 
		},[...n[39]||(n[39]=[(0,e.createStaticVNode)('<div class="module-icon preset-icon" data-v-5262ba3a><i class="fas fa-sliders-h" data-v-5262ba3a></i></div><div class="module-info" data-v-5262ba3a><div class="module-title" data-v-5262ba3a>\u9884\u8BBE\u914D\u7F6E</div><div class="module-desc" data-v-5262ba3a>\u7BA1\u7406\u9884\u586B\u5145\u63D0\u793A\u8BCD</div></div><i class="fas fa-chevron-right module-arrow" data-v-5262ba3a></i>',3)])]),(0,e.createCommentVNode)(" \u7528\u6237\u6570\u636E "),(0,e.createElementVNode)("div",{
			class:"module-card",onClick:n[3]||(n[3]=o=>t.$emit("navigate","user")) 
		},[...n[22]||(n[22]=[(0,e.createStaticVNode)('<div class="module-icon user-icon" data-v-5262ba3a><i class="fas fa-user" data-v-5262ba3a></i></div><div class="module-info" data-v-5262ba3a><div class="module-title" data-v-5262ba3a>\u7528\u6237\u6570\u636E</div><div class="module-desc" data-v-5262ba3a>\u67E5\u770B\u5F53\u524D\u7528\u6237\u7684\u4E2A\u4EBA\u4FE1\u606F</div></div><i class="fas fa-chevron-right module-arrow" data-v-5262ba3a></i>',3)])]),(0,e.createCommentVNode)(" \u89D2\u8272\u6570\u636E "),(0,e.createElementVNode)("div",{
			class:"module-card",onClick:n[4]||(n[4]=o=>t.$emit("navigate","characters")) 
		},[n[24]||(n[24]=(0,e.createElementVNode)("div",{
			class:"module-icon character-icon" 
		},[(0,e.createElementVNode)("i",{
			class:"fas fa-users" 
		})],-1)),(0,e.createElementVNode)("div",_w,[n[23]||(n[23]=(0,e.createElementVNode)("div",{
			class:"module-title" 
		},"\u89D2\u8272\u6570\u636E",-1)),(0,e.createElementVNode)("div",$w,"\u5171 "+(0,e.toDisplayString)(a.characterCount)+" \u4E2A\u89D2\u8272",1)]),n[25]||(n[25]=(0,e.createElementVNode)("i",{
			class:"fas fa-chevron-right module-arrow" 
		},null,-1))]),(0,e.createCommentVNode)(" \u5934\u50CF\u80CC\u666F\u5E93 "),(0,e.createElementVNode)("div",{
			class:"module-card",onClick:n[5]||(n[5]=o=>t.$emit("navigate","avatars")) 
		},[n[27]||(n[27]=(0,e.createElementVNode)("div",{
			class:"module-icon avatar-icon" 
		},[(0,e.createElementVNode)("i",{
			class:"fas fa-images" 
		})],-1)),(0,e.createElementVNode)("div",Lw,[n[26]||(n[26]=(0,e.createElementVNode)("div",{
			class:"module-title" 
		},"\u5934\u50CF\u80CC\u666F\u5E93",-1)),(0,e.createElementVNode)("div",Rw,(0,e.toDisplayString)(a.avatarCount)+" \u5F20\u5934\u50CF \xB7 "+(0,e.toDisplayString)(a.backgroundCount)+" \u5F20\u80CC\u666F",1)]),n[28]||(n[28]=(0,e.createElementVNode)("i",{
			class:"fas fa-chevron-right module-arrow" 
		},null,-1))]),(0,e.createCommentVNode)(" \u97F3\u4E50\u5E93 "),(0,e.createElementVNode)("div",{
			class:"module-card",onClick:n[6]||(n[6]=o=>t.$emit("navigate","music")) 
		},[n[30]||(n[30]=(0,e.createElementVNode)("div",{
			class:"module-icon music-icon" 
		},[(0,e.createElementVNode)("i",{
			class:"fas fa-music" 
		})],-1)),(0,e.createElementVNode)("div",Ow,[n[29]||(n[29]=(0,e.createElementVNode)("div",{
			class:"module-title" 
		},"\u97F3\u4E50\u5E93",-1)),(0,e.createElementVNode)("div",Xw,"\u5171 "+(0,e.toDisplayString)(a.musicCount)+" \u9996\u6B4C\u66F2",1)]),n[31]||(n[31]=(0,e.createElementVNode)("i",{
			class:"fas fa-chevron-right module-arrow" 
		},null,-1))]),(0,e.createCommentVNode)(" \u8868\u60C5\u5305\u5E93 "),(0,e.createElementVNode)("div",{
			class:"module-card",onClick:n[7]||(n[7]=o=>t.$emit("navigate","sticker")) 
		},[...n[32]||(n[32]=[(0,e.createStaticVNode)('<div class="module-icon sticker-icon" data-v-5262ba3a><i class="fas fa-smile" data-v-5262ba3a></i></div><div class="module-info" data-v-5262ba3a><div class="module-title" data-v-5262ba3a>\u8868\u60C5\u5305\u5E93</div><div class="module-desc" data-v-5262ba3a>\u7BA1\u7406\u804A\u5929\u8868\u60C5\u5305</div></div><i class="fas fa-chevron-right module-arrow" data-v-5262ba3a></i>',3)])]),(0,e.createCommentVNode)(" \u89D2\u8272\u56FE\u7247\u5E93 "),(0,e.createElementVNode)("div",{
			class:"module-card",onClick:n[8]||(n[8]=o=>t.$emit("navigate","characterImages")) 
		},[...n[33]||(n[33]=[(0,e.createStaticVNode)('<div class="module-icon char-image-icon" data-v-5262ba3a><i class="fas fa-portrait" data-v-5262ba3a></i></div><div class="module-info" data-v-5262ba3a><div class="module-title" data-v-5262ba3a>\u89D2\u8272\u56FE\u7247\u5E93</div><div class="module-desc" data-v-5262ba3a>\u7BA1\u7406\u89D2\u8272\u56FE\u7247\u8D44\u6E90</div></div><i class="fas fa-chevron-right module-arrow" data-v-5262ba3a></i>',3)])]),(0,e.createCommentVNode)(" \u5730\u56FE\u6570\u636E "),(0,e.createElementVNode)("div",{
			class:"module-card",onClick:n[9]||(n[9]=o=>t.$emit("navigate","map")) 
		},[n[35]||(n[35]=(0,e.createElementVNode)("div",{
			class:"module-icon map-icon" 
		},[(0,e.createElementVNode)("i",{
			class:"fas fa-map-marked-alt" 
		})],-1)),(0,e.createElementVNode)("div",Qw,[n[34]||(n[34]=(0,e.createElementVNode)("div",{
			class:"module-title" 
		},"\u5730\u56FE\u6570\u636E",-1)),(0,e.createElementVNode)("div",Zw,(0,e.toDisplayString)(a.mapName)+" \xB7 "+(0,e.toDisplayString)(a.districtCount)+" \u4E2A\u5730\u533A",1)]),n[36]||(n[36]=(0,e.createElementVNode)("i",{
			class:"fas fa-chevron-right module-arrow" 
		},null,-1))]),(0,e.createCommentVNode)(" \u4E16\u754C\u4E66\u7BA1\u7406 "),(0,e.createElementVNode)("div",{
			class:"module-card",onClick:n[13]||(n[13]=o=>t.$emit("navigate","worldbookManager")) 
		},[...n[40]||(n[40]=[(0,e.createStaticVNode)('<div class="module-icon worldbook-icon" data-v-5262ba3a><i class="fas fa-book" data-v-5262ba3a></i></div><div class="module-info" data-v-5262ba3a><div class="module-title" data-v-5262ba3a>\u4E16\u754C\u4E66\u7BA1\u7406</div><div class="module-desc" data-v-5262ba3a>\u7BA1\u7406\u7ED1\u5B9A\u4E16\u754C\u4E66\u6807\u7B7E\u4E0E\u53D8\u91CF\u6761\u4EF6</div></div><i class="fas fa-chevron-right module-arrow" data-v-5262ba3a></i>',3)])]),(0,e.createCommentVNode)(" \u81EA\u52A8\u56DE\u590D "),(0,e.createElementVNode)("div",{
			class:"module-card",onClick:n[14]||(n[14]=o=>t.$emit("navigate","autoReply")) 
		},[...n[41]||(n[41]=[(0,e.createStaticVNode)('<div class="module-icon auto-reply-icon" data-v-5262ba3a><i class="fas fa-robot" data-v-5262ba3a></i></div><div class="module-info" data-v-5262ba3a><div class="module-title" data-v-5262ba3a>\u81EA\u52A8\u56DE\u590D</div><div class="module-desc" data-v-5262ba3a>AI\u4E3B\u52A8\u53D1\u9001\u6D88\u606F\u8BBE\u7F6E</div></div><i class="fas fa-chevron-right module-arrow" data-v-5262ba3a></i>',3)])]),(0,e.createCommentVNode)(" \u804A\u5929\u6C14\u6CE1 "),(0,e.createElementVNode)("div",{
			class:"module-card",onClick:n[15]||(n[15]=o=>t.$emit("navigate","chatCss")) 
		},[...n[42]||(n[42]=[(0,e.createStaticVNode)('<div class="module-icon chat-css-icon" data-v-5262ba3a><i class="fas fa-code" data-v-5262ba3a></i></div><div class="module-info" data-v-5262ba3a><div class="module-title" data-v-5262ba3a>\u804A\u5929\u6C14\u6CE1</div><div class="module-desc" data-v-5262ba3a>\u81EA\u5B9A\u4E49\u79C1\u804A/\u7FA4\u804A\u6C14\u6CE1\uFF08CSS\uFF09</div></div><i class="fas fa-chevron-right module-arrow" data-v-5262ba3a></i>',3)])]),(0,e.createCommentVNode)(" \u5176\u4ED6\u8BBE\u7F6E "),(0,e.createElementVNode)("div",{
			class:"module-card",onClick:n[16]||(n[16]=o=>t.$emit("navigate","other")) 
		},[...n[43]||(n[43]=[(0,e.createStaticVNode)('<div class="module-icon other-icon" data-v-5262ba3a><i class="fas fa-cog" data-v-5262ba3a></i></div><div class="module-info" data-v-5262ba3a><div class="module-title" data-v-5262ba3a>\u5176\u4ED6\u8BBE\u7F6E</div><div class="module-desc" data-v-5262ba3a>\u663E\u793A\u8BBE\u7F6E\u7B49</div></div><i class="fas fa-chevron-right module-arrow" data-v-5262ba3a></i>',3)])])]),(0,e.createCommentVNode)(" \u5E95\u90E8\u63D0\u793A "),n[44]||(n[44]=(0,e.createElementVNode)("div",{
			class:"footer-note" 
		},[(0,e.createElementVNode)("i",{
			class:"fas fa-edit" 
		}),(0,e.createElementVNode)("span",null,"\u70B9\u51FB\u5404\u9879\u53EF\u7F16\u8F91\u6570\u636E\uFF0C\u4FEE\u6539\u540E\u8BF7\u4FDD\u5B58")],-1))])) 
	} 
});
Fe(8023);
const Jw=(0,Ye.A)(Hw,[["__scopeId","data-v-5262ba3a"]]),Kw={
	class:"detail-page" 
},e4={
	class:"nav-bar" 
},n4={
	class:"nav-left" 
},t4={
	key:0,class:"detail-content" 
},a4={
	class:"user-profile-card" 
},r4=["src"],o4={
	class:"profile-input-item" 
},i4={
	class:"profile-input-item" 
},s4={
	class:"info-section" 
},l4={
	class:"info-item" 
},c4={
	class:"info-item" 
},A4={
	class:"info-item" 
},d4={
	class:"info-item bio-item" 
},p4={
	class:"bg-section" 
},C4=["src"],m4={
	class:"bg-section" 
},g4=["src"],u4={
	key:1,class:"bg-placeholder" 
},f4={
	class:"font-section" 
},b4={
	class:"font-current" 
},v4={
	key:0,class:"font-list" 
},x4={
	key:0,class:"fas fa-check" 
},h4=["onClick"],B4={
	class:"font-actions" 
},y4={
	key:0,class:"fas fa-check" 
},k4=["onClick"],E4={
	class:"font-dialog" 
},w4={
	class:"font-dialog-header" 
},F4={
	class:"font-dialog-content" 
},N4={
	class:"font-input-group" 
},V4={
	class:"font-input-group" 
},D4={
	class:"font-input-group" 
},S4={
	class:"font-dialog-actions" 
},z4={
	class:"ai-dialog" 
},M4={
	class:"ai-dialog-content" 
},I4={
	class:"ai-checkbox" 
},T4=["disabled"],j4={
	class:"ai-input-group" 
},Y4=["disabled"],G4={
	class:"ai-dialog-actions" 
},U4=["disabled"],W4=["disabled"],P4={
	key:0,class:"fas fa-spinner fa-spin" 
},q4={
	class:"ai-dialog ai-preview-dialog" 
},_4={
	class:"ai-dialog-content" 
},$4={
	key:0,class:"ai-error" 
},L4={
	class:"ai-preview" 
},R4={
	class:"ai-dialog-actions" 
},O4=["disabled"],X4=(0,e.defineComponent)({
	__name:"UserSettings",props:{
		editableData:{} 
	},emits:["back","save","openImagePicker"],setup(a,{
		emit:r 
	}){
		const t=a,n=r,o=(0,e.ref)(!1),s=(0,e.ref)(!1),i=(0,e.ref)(""),l=(0,e.ref)(""),c=(0,e.ref)(""),A=(0,e.computed)(()=>t.editableData?.fonts||[]),p=U=>{
			t.editableData&&(t.editableData.user.font=U),Xt(U||""),In("UserSettings.selectFont",{
				font:U 
			}),o.value=!1 
		},C=()=>{
			if(!t.editableData)return;if((()=>{
				if(i.value.trim()&&l.value.trim())return;const h=c.value.trim();if(!h)return;const d=(function(b){
					const m=String(b||""),u=m.match(/@import\s+url\(\s*['"]?([^'")\s]+)['"]?\s*\)\s*;?/i)||m.match(/@import\s+['"]([^'"]+)['"]\s*;?/i),G=u?.[1]?.trim();let f=((m.match(/body\s*\{[\s\S]*?\}/i)?.[0]||m).match(/font-family\s*:\s*([^;]+);/i)||m.match(/font-family\s*:\s*([^;]+);/i))?.[1]||"";return f=f.replace(/!important/gi,"").trim(),f.includes(",")&&(f=f.split(",")[0].trim()),f=f.replace(/^['"]|['"]$/g,"").trim(),{
						url:G||void 0,name:f||void 0 
					} 
				})(h);!l.value.trim()&&d.url&&(l.value=d.url),!i.value.trim()&&d.name&&(i.value=d.name),(d.url||d.name)&&(i.value.trim()||l.value.trim())&&In("UserSettings.addFont.parsedFromCss",d) 
			})(),!i.value.trim()||!l.value.trim())return void Ie.warning("\u8BF7\u586B\u5199\u201C\u5B57\u4F53\u540D\u79F0 + CSS \u94FE\u63A5\u201D\uFF0C\u6216\u7C98\u8D34\u53EF\u89E3\u6790\u7684 CSS");if(t.editableData.fonts||(t.editableData.fonts=[]),t.editableData.fonts.some(h=>h.name===i.value.trim()))return void Ie.warning("\u8BE5\u5B57\u4F53\u5DF2\u5B58\u5728");const U={
				name:i.value.trim(),url:l.value.trim() 
			};t.editableData.fonts.push(U);try{
				const h=an(),d=(()=>{
					try{
						return typeof getScriptId=="function"?String(getScriptId()??""):"" 
					}catch{
						return"" 
					} 
				})()||"default";if(!Array.from(h.head.querySelectorAll("link[data-phone-font]")).some(b=>b.getAttribute("data-phone-font")===U.name)){
					const b=h.createElement("link");b.rel="stylesheet",b.href=U.url,b.setAttribute("data-phone-font",U.name),b.setAttribute("data-phone-font-script",d),h.head.appendChild(b) 
				} 
			}catch(h){
				console.warn("[Font] \u65E0\u6CD5\u52A0\u8F7D\u5B57\u4F53 CSS \u5230\u5BBF\u4E3B\u6587\u6863:",h) 
			}
			i.value="",l.value="",c.value="",s.value=!1 
		},E=(0,e.ref)(!1),$=(0,e.ref)(!1),O=(0,e.ref)(!0),w=(0,e.ref)(""),S=(0,e.ref)(!1),Z=(0,e.ref)(""),te=(0,e.ref)(null),X=(0,e.ref)(null),K=()=>{
			t.editableData?E.value=!0:Ie.warning("\u5F53\u524D\u6CA1\u6709\u53EF\u7528\u7684\u6570\u636E") 
		},oe=()=>{
			S.value||(E.value=!1) 
		},le=()=>{
			$.value=!1,te.value=null,Z.value="",X.value=null 
		};function ce(U){
			if(typeof U=="string"){
				const h=U.trim();return h.startsWith("data:image/")&&h.length>300?`[data:image;base64 omitted, length=${h.length}]`:U 
			}
			if(Array.isArray(U))return U.map(ce);if(U&&typeof U=="object"){
				const h={};for(const[d,b]of Object.entries(U))h[d]=ce(b);return h 
			}
			return U 
		}
		function H(U,h=""){
			return typeof U=="string"?U:h 
		}
		function se(U,h=""){
			return typeof U!="string"?h:U.trim()?U:h 
		}
		function R(U,h){
			const d=U&&typeof U=="object"?U:void 0,b=h&&typeof h=="object"?h:void 0;if(!d&&!b)return;const m=d?{
				...d 
			}:{},u=typeof b?.traitsTags=="string"?b.traitsTags:"",G=typeof b?.traitsNatural=="string"?b.traitsNatural:"";return u.trim()&&(m.traitsTags=u),G.trim()&&(m.traitsNatural=G),d||String(m.traitsTags||"").trim()||String(m.traitsNatural||"").trim()?m:void 0 
		}
		function y(U){
			if(Array.isArray(U))return U.map(d=>y(d));if(!U||typeof U!="object")return U;const h={};for(const[d,b]of Object.entries(U))d!=="avatar"&&(h[d]=y(b));return h 
		}
		function M(U){
			return y({
				user:Te().omit(U.user,["avatar","phoneBg","chatListBg","font"]),characters:(U.characters||[]).map(h=>Te().omit(h,["avatar","chatBg","dynamicBg"])),groups:(U.groups||[]).map(h=>Te().omit(h,["avatar","chatBg"])) 
			}) 
		}
		function B(U){
			const h=Array.isArray(U)?U.filter(Boolean):[];return h.length>0&&Te().sample(h)||"" 
		}
		function T(U,h){
			const d=Te().cloneDeep(U);var b,m;return h&&typeof h=="object"&&(h.user&&typeof h.user=="object"&&(d.user=(b=h.user,m=d.user,b&&typeof b=="object"?{
				...m,id:H(b.id,m.id),name:H(b.name,m.name),nickname:H(b.nickname,m.nickname),avatar:m.avatar,email:H(b.email,m.email),bio:H(b.bio,m.bio),state:H(b.state,m.state),phoneBg:se(b.phoneBg,m.phoneBg),chatListBg:se(b.chatListBg,m.chatListBg),font:se(b.font,m.font),imageGen:R(m.imageGen,b.imageGen) 
			}:m)),h.characters&&(d.characters=(function(u,G){
				const q=Te().cloneDeep(Array.isArray(G)?G:[]),v=new Map;if(q.forEach((f,D)=>{
					const Y=String(f?.name||"").trim();Y&&v.set(Y,D) 
				}),!Array.isArray(u))return q;let x=q.length+1;return u.filter(f=>f&&typeof f=="object").forEach(f=>{
					const D=H(f.name,"").trim();if(!D)return;const Y=v.get(D),j=Y!=null?q[Y]:{
						id:se(f.id,String(x++)),name:D,avatar:"",nickname:"",email:"",chatBg:"",dynamicBg:"" 
					},g={
						...j,name:D,id:Y!=null?j.id:se(f.id,j.id),nickname:se(f.nickname,j.nickname),email:se(f.email,j.email),avatar:j.avatar,chatBg:se(f.chatBg,j.chatBg),dynamicBg:se(f.dynamicBg,j.dynamicBg),onlineStyle:typeof f.onlineStyle=="string"?f.onlineStyle:j.onlineStyle,imageGen:R(j.imageGen,f.imageGen) 
					};Y!=null?q[Y]=g:(v.set(D,q.length),q.push(g)) 
				}),q.filter(f=>!!String(f?.name||"").trim()) 
			})(h.characters,d.characters)),h.groups&&(d.groups=(function(u,G){
				const q=Te().cloneDeep(Array.isArray(G)?G:[]),v=new Map;if(q.forEach((f,D)=>{
					const Y=String(f?.name||"").trim();Y&&v.set(Y,D) 
				}),!Array.isArray(u))return q;let x=q.length+1;return u.filter(f=>f&&typeof f=="object").forEach(f=>{
					const D=H(f.name,"").trim();if(!D)return;const Y=v.get(D),j=Y!=null?q[Y]:{
						id:se(f.id,String(x++)),name:D,avatar:"",mainMembers:[],otherMembers:"",description:"",chatBg:"" 
					},g=Array.isArray(f.mainMembers)&&f.mainMembers.length>0?f.mainMembers.map(J=>String(J??"").trim()).filter(Boolean):j.mainMembers,F={
						...j,name:D,id:Y!=null?j.id:se(f.id,j.id),avatar:j.avatar,mainMembers:g,otherMembers:se(f.otherMembers,j.otherMembers),description:se(f.description,j.description),chatBg:se(f.chatBg,j.chatBg) 
					};Y!=null?q[Y]=F:(v.set(D,q.length),q.push(F)) 
				}),q.filter(f=>!!String(f?.name||"").trim()) 
			})(h.groups,d.groups))),Array.isArray(d.groups)||(d.groups=[]),d 
		}
		const N=async()=>{
			if(!S.value)if(t.editableData){
				S.value=!0;try{
					const{
						fetchPhoneDataFromAi:U,loadActivePreset:h 
					}=await Promise.resolve().then(Fe.bind(Fe,112)),d=h();if(!String(d?.formatGuide?.data??"").trim())return void await Ie.warning("\u8BF7\u5148\u5728 \u81EA\u52A8\u586B\u5145\u7BA1\u7406 \u2192 \u683C\u5F0F\u6307\u5BFC \u4E2D\u586B\u5199\u300C\u6570\u636E\u300D\u683C\u5F0F\u6307\u5BFC");const b=w.value.trim(),m=[b?`\u7528\u6237\u8981\u6C42\uFF1A${b}`:"","\u6309\u683C\u5F0F\u8981\u6C42\u751F\u6210\u5B8C\u6574\u6570\u636E"].filter(Boolean).join(`
`),u=(()=>{
						if(!O.value)return"";const f=ce(M(t.editableData));return`\u4EE5\u4E0B\u662F\u73B0\u6709\u7684\u6570\u636E\uFF0C\u8BF7\u5728\u6B64\u57FA\u7840\u4E0A\u6309\u7167\u5DF2\u77E5\u4FE1\u606F\u8865\u5145\u6570\u636E\uFF0C\u5141\u8BB8\u65B0\u589E\u4EBA\u7269\u7FA4\u804A\uFF1A

\`\`\`yaml
${Qe().stringify({phone_data:f}).trim()}
\`\`\`` 
					})(),G=await U({
						userInput:m,extraInfo:u 
					});if(!G.success)return te.value=G.error||"\u751F\u6210\u5931\u8D25",Z.value=G.content||"",X.value=null,$.value=!0,void(E.value=!1);const q=await(0,wn.parseYamlFromResponse)(G.content)??(0,wn.parseJsonFromResponse)(G.content);if(!q)return te.value="\u65E0\u6CD5\u89E3\u6790 AI \u54CD\u5E94",Z.value=G.content||"",X.value=null,$.value=!0,void(E.value=!1);const v=(function(f){
						return f&&typeof f=="object"?f.phone_data&&typeof f.phone_data=="object"?f.phone_data:f.phoneData&&typeof f.phoneData=="object"?f.phoneData:f:null 
					})(q),x=(function(f,D){
						const Y=Te().cloneDeep(D),j=new Set((f.characters||[]).map(re=>String(re?.name||"").trim()).filter(Boolean)),g=new Set((f.groups||[]).map(re=>String(re?.name||"").trim()).filter(Boolean)),F=Array.isArray(f.randomAvatars)?f.randomAvatars:[],J=Array.isArray(f.backgrounds)?f.backgrounds:[];return Y.characters=(Y.characters||[]).map(re=>{
							const Ce=String(re?.name||"").trim();if(!Ce||j.has(Ce))return re;const Ee=String(re?.avatar||"").trim()||B(F),fe=B(J),ne=String(re?.chatBg||"").trim()||fe,I=String(re?.dynamicBg||"").trim()||fe;return{
								...re,avatar:Ee,chatBg:ne,dynamicBg:I 
							} 
						}),Y.groups=(Y.groups||[]).map(re=>{
							const Ce=String(re?.name||"").trim();if(!Ce||g.has(Ce))return re;const Ee=String(re?.avatar||"").trim()||B(F),fe=String(re?.chatBg||"").trim()||B(J);return{
								...re,avatar:Ee,chatBg:fe 
							} 
						}),Y 
					})(t.editableData,T(t.editableData,v));X.value=x,Z.value=Qe().stringify({
						phone_data:ce(x) 
					}).trim(),te.value=null,$.value=!0,E.value=!1 
				}catch(U){
					te.value=U instanceof Error?U.message:"\u751F\u6210\u5931\u8D25\uFF1A\u672A\u77E5\u9519\u8BEF",Z.value="",X.value=null,$.value=!0,E.value=!1 
				}finally{
					S.value=!1 
				} 
			}else await Ie.warning("\u5F53\u524D\u6CA1\u6709\u53EF\u7528\u7684\u6570\u636E") 
		},P=async()=>{
			if(!t.editableData||!X.value)return;const U=Te().cloneDeep(X.value);t.editableData.user=U.user,t.editableData.characters=U.characters,t.editableData.groups=U.groups,t.editableData.randomAvatars=U.randomAvatars,t.editableData.backgrounds=U.backgrounds,t.editableData.music=U.music,t.editableData.map=U.map,t.editableData.fonts=U.fonts,le(),n("save") 
		};return(U,h)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",Kw,[(0,e.createElementVNode)("div",e4,[(0,e.createElementVNode)("div",n4,[(0,e.createElementVNode)("button",{
			class:"nav-back",onClick:h[0]||(h[0]=d=>U.$emit("back")) 
		},[...h[22]||(h[22]=[(0,e.createElementVNode)("i",{
			class:"fas fa-chevron-left" 
		},null,-1)])]),(0,e.createElementVNode)("button",{
			class:"nav-save",onClick:h[1]||(h[1]=d=>U.$emit("save")),title:"\u4FDD\u5B58" 
		},[...h[23]||(h[23]=[(0,e.createElementVNode)("i",{
			class:"fas fa-save" 
		},null,-1)])])]),h[25]||(h[25]=(0,e.createElementVNode)("span",{
			class:"nav-title" 
		},"\u7528\u6237\u6570\u636E",-1)),(0,e.createElementVNode)("div",{
			class:"nav-right" 
		},[(0,e.createElementVNode)("button",{
			class:"nav-ai",title:"AI \u751F\u6210\u6570\u636E",onClick:K 
		},[...h[24]||(h[24]=[(0,e.createElementVNode)("i",{
			class:"fas fa-robot" 
		},null,-1)])])])]),a.editableData?((0,e.openBlock)(),(0,e.createElementBlock)("div",t4,[(0,e.createElementVNode)("div",a4,[(0,e.createElementVNode)("div",{
			class:"user-avatar-large editable-avatar",onClick:h[2]||(h[2]=d=>U.$emit("openImagePicker","avatar",b=>{
				a.editableData&&(a.editableData.user.avatar=b) 
			})) 
		},[(0,e.createElementVNode)("img",{
			src:a.editableData.user.avatar,alt:"avatar" 
		},null,8,r4)]),(0,e.createElementVNode)("div",o4,[h[26]||(h[26]=(0,e.createElementVNode)("div",{
			class:"info-label",style:{
				"text-align":"center" 
			} 
		},"\u59D3\u540D",-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{
			"onUpdate:modelValue":h[3]||(h[3]=d=>a.editableData.user.name=d),class:"editable-input",style:{
				"text-align":"center","font-size":"18px","font-weight":"600","max-width":"200px" 
			},placeholder:"\u59D3\u540D" 
		},null,512),[[e.vModelText,a.editableData.user.name]])]),(0,e.createElementVNode)("div",i4,[h[27]||(h[27]=(0,e.createElementVNode)("div",{
			class:"info-label",style:{
				"text-align":"center" 
			} 
		},"\u7F51\u540D",-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{
			"onUpdate:modelValue":h[4]||(h[4]=d=>a.editableData.user.nickname=d),class:"editable-input",style:{
				"text-align":"center","font-size":"14px","max-width":"150px" 
			},placeholder:"\u7F51\u540D" 
		},null,512),[[e.vModelText,a.editableData.user.nickname]])])]),(0,e.createElementVNode)("div",s4,[(0,e.createElementVNode)("div",l4,[h[28]||(h[28]=(0,e.createElementVNode)("div",{
			class:"info-label" 
		},"\u7528\u6237ID",-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{
			"onUpdate:modelValue":h[5]||(h[5]=d=>a.editableData.user.id=d),class:"editable-input",style:{
				"max-width":"150px" 
			} 
		},null,512),[[e.vModelText,a.editableData.user.id]])]),(0,e.createElementVNode)("div",c4,[h[29]||(h[29]=(0,e.createElementVNode)("div",{
			class:"info-label" 
		},"\u90AE\u7BB1",-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{
			"onUpdate:modelValue":h[6]||(h[6]=d=>a.editableData.user.email=d),class:"editable-input",style:{
				"max-width":"200px" 
			} 
		},null,512),[[e.vModelText,a.editableData.user.email]])]),(0,e.createElementVNode)("div",A4,[h[30]||(h[30]=(0,e.createElementVNode)("div",{
			class:"info-label" 
		},"\u72B6\u6001",-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{
			"onUpdate:modelValue":h[7]||(h[7]=d=>a.editableData.user.state=d),class:"editable-input",style:{
				"max-width":"100px" 
			} 
		},null,512),[[e.vModelText,a.editableData.user.state]])]),(0,e.createElementVNode)("div",d4,[h[31]||(h[31]=(0,e.createElementVNode)("div",{
			class:"info-label" 
		},"\u4E2A\u4EBA\u7B80\u4ECB",-1)),(0,e.withDirectives)((0,e.createElementVNode)("textarea",{
			"onUpdate:modelValue":h[8]||(h[8]=d=>a.editableData.user.bio=d),class:"editable-textarea",rows:"3" 
		},null,512),[[e.vModelText,a.editableData.user.bio]])])]),(0,e.createCommentVNode)(" \u624B\u673A\u5C4F\u5E55\u80CC\u666F "),(0,e.createElementVNode)("div",p4,[h[32]||(h[32]=(0,e.createElementVNode)("div",{
			class:"bg-title" 
		},"\u624B\u673A\u5C4F\u5E55\u80CC\u666F",-1)),(0,e.createElementVNode)("div",{
			class:"bg-preview editable-bg-preview",onClick:h[9]||(h[9]=d=>U.$emit("openImagePicker","background",b=>{
				a.editableData&&(a.editableData.user.phoneBg=b) 
			})) 
		},[(0,e.createElementVNode)("img",{
			src:a.editableData.user.phoneBg,alt:"\u624B\u673A\u5C4F\u5E55\u80CC\u666F" 
		},null,8,C4)])]),(0,e.createCommentVNode)(" \u804A\u5929\u5217\u8868\u80CC\u666F "),(0,e.createElementVNode)("div",m4,[h[34]||(h[34]=(0,e.createElementVNode)("div",{
			class:"bg-title" 
		},"\u804A\u5929\u5217\u8868\u80CC\u666F",-1)),(0,e.createElementVNode)("div",{
			class:"bg-preview editable-bg-preview",onClick:h[10]||(h[10]=d=>U.$emit("openImagePicker","background",b=>{
				a.editableData&&(a.editableData.user.chatListBg=b) 
			})) 
		},[a.editableData.user.chatListBg?((0,e.openBlock)(),(0,e.createElementBlock)("img",{
			key:0,src:a.editableData.user.chatListBg,alt:"\u804A\u5929\u5217\u8868\u80CC\u666F" 
		},null,8,g4)):((0,e.openBlock)(),(0,e.createElementBlock)("div",u4,[...h[33]||(h[33]=[(0,e.createElementVNode)("i",{
			class:"fas fa-image" 
		},null,-1),(0,e.createElementVNode)("span",null,"\u70B9\u51FB\u8BBE\u7F6E\u80CC\u666F",-1)])]))])]),(0,e.createCommentVNode)(" \u5B57\u4F53\u8BBE\u7F6E "),(0,e.createElementVNode)("div",f4,[(0,e.createElementVNode)("div",{
			class:"font-header",onClick:h[11]||(h[11]=d=>o.value=!o.value) 
		},[h[35]||(h[35]=(0,e.createElementVNode)("div",{
			class:"font-title" 
		},[(0,e.createElementVNode)("i",{
			class:"fas fa-font" 
		}),(0,e.createElementVNode)("span",null,"\u754C\u9762\u5B57\u4F53")],-1)),(0,e.createElementVNode)("div",b4,[(0,e.createElementVNode)("span",{
			style:(0,e.normalizeStyle)({
				fontFamily:a.editableData.user.font||"inherit" 
			}) 
		},(0,e.toDisplayString)(a.editableData.user.font||"\u9ED8\u8BA4\u5B57\u4F53"),5),(0,e.createElementVNode)("i",{
			class:(0,e.normalizeClass)(["fas",o.value?"fa-chevron-up":"fa-chevron-down"]) 
		},null,2)])]),o.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",v4,[(0,e.createCommentVNode)(" \u9ED8\u8BA4\u5B57\u4F53\u9009\u9879 "),(0,e.createElementVNode)("div",{
			class:(0,e.normalizeClass)(["font-item",{
				active:!a.editableData.user.font 
			}]),onClick:h[12]||(h[12]=d=>p("")) 
		},[h[36]||(h[36]=(0,e.createElementVNode)("span",{
			class:"font-preview" 
		},"\u9ED8\u8BA4\u5B57\u4F53",-1)),a.editableData.user.font?(0,e.createCommentVNode)("v-if",!0):((0,e.openBlock)(),(0,e.createElementBlock)("i",x4))],2),(0,e.createCommentVNode)(" \u5DF2\u6DFB\u52A0\u7684\u5B57\u4F53 "),((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(A.value,d=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:d.name,class:(0,e.normalizeClass)(["font-item",{
				active:a.editableData.user.font===d.name 
			}]) 
		},[(0,e.createElementVNode)("span",{
			class:"font-preview",style:(0,e.normalizeStyle)({
				fontFamily:d.name 
			}),onClick:b=>p(d.name) 
		},(0,e.toDisplayString)(d.name),13,h4),(0,e.createElementVNode)("div",B4,[a.editableData.user.font===d.name?((0,e.openBlock)(),(0,e.createElementBlock)("i",y4)):(0,e.createCommentVNode)("v-if",!0),(0,e.createElementVNode)("i",{
			class:"fas fa-trash delete-font",onClick:(0,e.withModifiers)(b=>(m=>{
				if(!t.editableData?.fonts)return;const u=t.editableData.fonts.findIndex(G=>G.name===m);if(u>-1){
					t.editableData.fonts.splice(u,1);try{
						an().querySelectorAll(`link[data-phone-font="${m}"]`).forEach(G=>G.remove()) 
					}catch{}
					t.editableData.user.font===m&&(t.editableData.user.font="",Xt(""),In("UserSettings.deleteFont.resetActive",{
						fontName:m 
					})) 
				} 
			})(d.name),["stop"]),title:"\u5220\u9664\u5B57\u4F53" 
		},null,8,k4)])],2))),128)),(0,e.createCommentVNode)(" \u6DFB\u52A0\u5B57\u4F53\u6309\u94AE "),(0,e.createElementVNode)("div",{
			class:"font-item add-font-item",onClick:h[13]||(h[13]=d=>s.value=!0) 
		},[...h[37]||(h[37]=[(0,e.createElementVNode)("i",{
			class:"fas fa-plus" 
		},null,-1),(0,e.createElementVNode)("span",null,"\u6DFB\u52A0\u5B57\u4F53",-1)])])])):(0,e.createCommentVNode)("v-if",!0)]),(0,e.createCommentVNode)(" \u6DFB\u52A0\u5B57\u4F53\u5F39\u7A97 "),s.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:0,class:"font-dialog-overlay",onClick:h[19]||(h[19]=(0,e.withModifiers)(d=>s.value=!1,["self"])) 
		},[(0,e.createElementVNode)("div",E4,[(0,e.createElementVNode)("div",w4,[h[38]||(h[38]=(0,e.createElementVNode)("span",null,"\u6DFB\u52A0\u5B57\u4F53",-1)),(0,e.createElementVNode)("i",{
			class:"fas fa-times",onClick:h[14]||(h[14]=d=>s.value=!1) 
		})]),(0,e.createElementVNode)("div",F4,[(0,e.createElementVNode)("div",N4,[h[39]||(h[39]=(0,e.createElementVNode)("label",null,"\u5B57\u4F53\u540D\u79F0 (font-family)",-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{
			"onUpdate:modelValue":h[15]||(h[15]=d=>i.value=d),class:"font-input" 
		},null,512),[[e.vModelText,i.value]]),h[40]||(h[40]=(0,e.createElementVNode)("div",{
			class:"font-input-hint" 
		},"\u5FC5\u987B\u4E0E CSS \u4E2D\u5B9A\u4E49\u7684 font-family \u4E00\u81F4",-1))]),(0,e.createElementVNode)("div",V4,[h[41]||(h[41]=(0,e.createElementVNode)("label",null,"CSS \u94FE\u63A5",-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{
			"onUpdate:modelValue":h[16]||(h[16]=d=>l.value=d),class:"font-input" 
		},null,512),[[e.vModelText,l.value]])]),(0,e.createElementVNode)("div",D4,[h[42]||(h[42]=(0,e.createElementVNode)("label",null,"\u6216\u76F4\u63A5\u7C98\u8D34 CSS\uFF08\u53EF\u81EA\u52A8\u89E3\u6790\uFF09",-1)),(0,e.withDirectives)((0,e.createElementVNode)("textarea",{
			"onUpdate:modelValue":h[17]||(h[17]=d=>c.value=d),class:"font-input font-textarea",rows:"6" 
		},null,512),[[e.vModelText,c.value]]),h[43]||(h[43]=(0,e.createElementVNode)("div",{
			class:"font-input-hint" 
		},"\u70B9\u51FB\u201C\u6DFB\u52A0\u201D\u4F1A\u81EA\u52A8\u5C1D\u8BD5\u89E3\u6790 @import \u94FE\u63A5\u4E0E font-family",-1))]),h[44]||(h[44]=(0,e.createElementVNode)("div",{
			class:"font-dialog-tip" 
		},[(0,e.createElementVNode)("i",{
			class:"fas fa-info-circle" 
		}),(0,e.createElementVNode)("span",null,"\u6253\u5F00 CSS \u94FE\u63A5\u67E5\u770B font-family \u7684\u503C")],-1))]),(0,e.createElementVNode)("div",S4,[(0,e.createElementVNode)("button",{
			class:"font-btn cancel",onClick:h[18]||(h[18]=d=>s.value=!1) 
		},"\u53D6\u6D88"),(0,e.createElementVNode)("button",{
			class:"font-btn confirm",onClick:C 
		},"\u6DFB\u52A0")])])])):(0,e.createCommentVNode)("v-if",!0),(0,e.createCommentVNode)(" AI \u751F\u6210 phone_data \u5F39\u7A97 "),E.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:1,class:"ai-dialog-overlay",onClick:(0,e.withModifiers)(oe,["self"]) 
		},[(0,e.createElementVNode)("div",z4,[(0,e.createElementVNode)("div",{
			class:"ai-dialog-header" 
		},[h[45]||(h[45]=(0,e.createElementVNode)("span",null,"AI \u751F\u6210\u6570\u636E",-1)),(0,e.createElementVNode)("i",{
			class:"fas fa-times",onClick:oe 
		})]),(0,e.createElementVNode)("div",M4,[h[48]||(h[48]=(0,e.createElementVNode)("div",{
			class:"ai-warning" 
		},[(0,e.createElementVNode)("i",{
			class:"fas fa-exclamation-triangle" 
		}),(0,e.createElementVNode)("span",null,"\u751F\u6210\u7ED3\u679C\u5C06\u66FF\u6362\u6240\u6709\u7684\u7528\u6237\u548C\u89D2\u8272\u6570\u636E\uFF0C\u5EFA\u8BAE\u5148\u5BFC\u51FA\u5907\u4EFD\u3002")],-1)),(0,e.createElementVNode)("label",I4,[(0,e.withDirectives)((0,e.createElementVNode)("input",{
			type:"checkbox","onUpdate:modelValue":h[20]||(h[20]=d=>O.value=d),disabled:S.value 
		},null,8,T4),[[e.vModelCheckbox,O.value]]),h[46]||(h[46]=(0,e.createElementVNode)("span",null,"\u9644\u52A0\u73B0\u6709\u4FE1\u606F\uFF08\u4F1A\u653E\u5728\u683C\u5F0F\u6307\u5BFC\u4E4B\u524D\uFF09",-1))]),(0,e.createElementVNode)("div",j4,[h[47]||(h[47]=(0,e.createElementVNode)("div",{
			class:"ai-label" 
		},"\u7528\u6237\u8981\u6C42\uFF08\u53EF\u9009\uFF09",-1)),(0,e.withDirectives)((0,e.createElementVNode)("textarea",{
			"onUpdate:modelValue":h[21]||(h[21]=d=>w.value=d),class:"ai-textarea",rows:"4",placeholder:"\u4F8B\u5982\uFF1A\u65B0\u589E\u4E00\u4E2A\u89D2\u8272\uFF1B\u8C03\u6574\u7528\u6237\u4FE1\u606F\uFF1B\u65B0\u589E\u4E00\u4E2A\u7FA4\u804A\u2026",disabled:S.value 
		},null,8,Y4),[[e.vModelText,w.value]])])]),(0,e.createElementVNode)("div",G4,[(0,e.createElementVNode)("button",{
			class:"ai-btn cancel",onClick:oe,disabled:S.value 
		},"\u53D6\u6D88",8,U4),(0,e.createElementVNode)("button",{
			class:"ai-btn confirm",onClick:N,disabled:S.value 
		},[S.value?((0,e.openBlock)(),(0,e.createElementBlock)("i",P4)):(0,e.createCommentVNode)("v-if",!0),(0,e.createElementVNode)("span",null,(0,e.toDisplayString)(S.value?"\u751F\u6210\u4E2D...":"\u751F\u6210"),1)],8,W4)])])])):(0,e.createCommentVNode)("v-if",!0),(0,e.createCommentVNode)(" AI \u7ED3\u679C\u9884\u89C8\u5F39\u7A97 "),$.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:2,class:"ai-dialog-overlay",onClick:(0,e.withModifiers)(le,["self"]) 
		},[(0,e.createElementVNode)("div",q4,[(0,e.createElementVNode)("div",{
			class:"ai-dialog-header" 
		},[h[49]||(h[49]=(0,e.createElementVNode)("span",null,"\u9884\u89C8\u751F\u6210\u7ED3\u679C",-1)),(0,e.createElementVNode)("i",{
			class:"fas fa-times",onClick:le 
		})]),(0,e.createElementVNode)("div",_4,[te.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",$4,[h[50]||(h[50]=(0,e.createElementVNode)("i",{
			class:"fas fa-exclamation-circle" 
		},null,-1)),(0,e.createElementVNode)("span",null,(0,e.toDisplayString)(te.value),1)])):(0,e.createCommentVNode)("v-if",!0),(0,e.createElementVNode)("pre",L4,[(0,e.createElementVNode)("code",null,(0,e.toDisplayString)(Z.value),1)])]),(0,e.createElementVNode)("div",R4,[(0,e.createElementVNode)("button",{
			class:"ai-btn cancel",onClick:le 
		},"\u53D6\u6D88"),(0,e.createElementVNode)("button",{
			class:"ai-btn confirm",disabled:!X.value,onClick:P 
		}," \u786E\u8BA4\u66FF\u6362\u5E76\u4FDD\u5B58 ",8,O4)])])])):(0,e.createCommentVNode)("v-if",!0)])):(0,e.createCommentVNode)("v-if",!0)])) 
	} 
});
Fe(763);
const Q4=(0,Ye.A)(X4,[["__scopeId","data-v-02906d27"]]),Z4={
	class:"detail-page" 
},H4={
	class:"nav-bar" 
},J4={
	class:"nav-left" 
},K4={
	class:"nav-dropdown-wrapper" 
},e8={
	key:0,class:"nav-dropdown-menu" 
},n8={
	key:0,class:"detail-content" 
},t8={
	class:"section-header" 
},a8=["onClick"],r8={
	class:"char-avatar" 
},o8=["src"],i8={
	class:"char-info" 
},s8={
	class:"char-name" 
},l8={
	class:"char-nickname" 
},c8={
	class:"section-header",style:{
		"margin-top":"16px" 
	} 
},A8=["onClick"],d8={
	class:"char-avatar" 
},p8=["src"],C8={
	class:"char-info" 
},m8={
	class:"char-name" 
},g8={
	class:"char-nickname" 
},u8=(0,e.defineComponent)({
	__name:"CharacterList",props:{
		editableData:{} 
	},emits:["back","selectCharacter","selectGroup","addCharacter","addGroup"],setup(a,{
		emit:r 
	}){
		const t=r,n=(0,e.ref)(!1);function o(){
			t("addCharacter"),n.value=!1 
		}
		function s(){
			t("addGroup"),n.value=!1 
		}
		return(i,l)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",Z4,[(0,e.createElementVNode)("div",H4,[(0,e.createElementVNode)("div",J4,[(0,e.createElementVNode)("button",{
			class:"nav-back",onClick:l[0]||(l[0]=c=>i.$emit("back")) 
		},[...l[2]||(l[2]=[(0,e.createElementVNode)("i",{
			class:"fas fa-chevron-left" 
		},null,-1)])])]),l[6]||(l[6]=(0,e.createElementVNode)("span",{
			class:"nav-title" 
		},"\u89D2\u8272\u6570\u636E",-1)),(0,e.createElementVNode)("div",K4,[(0,e.createElementVNode)("button",{
			class:"nav-btn",onClick:l[1]||(l[1]=c=>n.value=!n.value) 
		},[...l[3]||(l[3]=[(0,e.createElementVNode)("i",{
			class:"fas fa-plus" 
		},null,-1)])]),n.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",e8,[(0,e.createElementVNode)("div",{
			class:"dropdown-item",onClick:o 
		},[...l[4]||(l[4]=[(0,e.createElementVNode)("i",{
			class:"fas fa-user" 
		},null,-1),(0,e.createElementVNode)("span",null,"\u6DFB\u52A0\u89D2\u8272",-1)])]),(0,e.createElementVNode)("div",{
			class:"dropdown-item",onClick:s 
		},[...l[5]||(l[5]=[(0,e.createElementVNode)("i",{
			class:"fas fa-users" 
		},null,-1),(0,e.createElementVNode)("span",null,"\u6DFB\u52A0\u7FA4\u804A",-1)])])])):(0,e.createCommentVNode)("v-if",!0)])]),a.editableData?((0,e.openBlock)(),(0,e.createElementBlock)("div",n8,[(0,e.createCommentVNode)(" \u89D2\u8272\u5217\u8868 "),(0,e.createElementVNode)("div",t8,[l[7]||(l[7]=(0,e.createElementVNode)("i",{
			class:"fas fa-user" 
		},null,-1)),(0,e.createElementVNode)("span",null,"\u89D2\u8272 ("+(0,e.toDisplayString)(a.editableData.characters.length)+")",1)]),((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(a.editableData.characters,(c,A)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:c.id,class:"character-card",onClick:p=>i.$emit("selectCharacter",A) 
		},[(0,e.createElementVNode)("div",r8,[(0,e.createElementVNode)("img",{
			src:c.avatar,alt:"avatar" 
		},null,8,o8)]),(0,e.createElementVNode)("div",i8,[(0,e.createElementVNode)("div",s8,(0,e.toDisplayString)(c.name),1),(0,e.createElementVNode)("div",l8,"@"+(0,e.toDisplayString)(c.nickname),1)]),l[8]||(l[8]=(0,e.createElementVNode)("i",{
			class:"fas fa-chevron-right char-arrow" 
		},null,-1))],8,a8))),128)),(0,e.createCommentVNode)(" \u7FA4\u804A\u5217\u8868 "),(0,e.createElementVNode)("div",c8,[l[9]||(l[9]=(0,e.createElementVNode)("i",{
			class:"fas fa-users" 
		},null,-1)),(0,e.createElementVNode)("span",null,"\u7FA4\u804A ("+(0,e.toDisplayString)(a.editableData.groups?.length||0)+")",1)]),((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(a.editableData.groups||[],(c,A)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:c.id,class:"character-card",onClick:p=>i.$emit("selectGroup",A) 
		},[(0,e.createElementVNode)("div",d8,[(0,e.createElementVNode)("img",{
			src:c.avatar,alt:"avatar" 
		},null,8,p8)]),(0,e.createElementVNode)("div",C8,[(0,e.createElementVNode)("div",m8,(0,e.toDisplayString)(c.name),1),(0,e.createElementVNode)("div",g8,(0,e.toDisplayString)(c.mainMembers?.length||0)+"\u4F4D\u91CD\u8981\u6210\u5458",1)]),l[10]||(l[10]=(0,e.createElementVNode)("i",{
			class:"fas fa-chevron-right char-arrow" 
		},null,-1))],8,A8))),128))])):(0,e.createCommentVNode)("v-if",!0)])) 
	} 
});
Fe(7120);
const f8=(0,Ye.A)(u8,[["__scopeId","data-v-8e71ab1a"]]),b8={
	class:"detail-page" 
},v8={
	class:"nav-bar" 
},x8={
	class:"nav-left" 
},h8={
	class:"nav-title" 
},B8={
	key:0,class:"detail-content" 
},y8={
	class:"char-detail-card" 
},k8=["src"],E8={
	class:"profile-input-item" 
},w8=["value"],F8={
	class:"profile-input-item" 
},N8=["value"],V8={
	class:"info-section" 
},D8={
	class:"info-item" 
},S8=["value"],z8={
	class:"info-item" 
},M8=["value"],I8={
	class:"bg-section" 
},T8=["src"],j8={
	class:"bg-section" 
},Y8=["src"],G8={
	class:"style-section" 
},U8=["value"],W8=(0,e.defineComponent)({
	__name:"CharacterDetail",props:{
		character:{} 
	},emits:["back","save","delete","updateField","openImagePicker"],setup:a=>(r,t)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",b8,[(0,e.createElementVNode)("div",v8,[(0,e.createElementVNode)("div",x8,[(0,e.createElementVNode)("button",{
		class:"nav-back",onClick:t[0]||(t[0]=n=>r.$emit("back")) 
	},[...t[11]||(t[11]=[(0,e.createElementVNode)("i",{
		class:"fas fa-chevron-left" 
	},null,-1)])]),(0,e.createElementVNode)("button",{
		class:"nav-save",onClick:t[1]||(t[1]=n=>r.$emit("save")),title:"\u4FDD\u5B58" 
	},[...t[12]||(t[12]=[(0,e.createElementVNode)("i",{
		class:"fas fa-save" 
	},null,-1)])])]),(0,e.createElementVNode)("span",h8,(0,e.toDisplayString)(a.character?.name||"\u89D2\u8272\u8BE6\u60C5"),1),(0,e.createElementVNode)("button",{
		class:"nav-btn delete-btn",onClick:t[2]||(t[2]=n=>r.$emit("delete")),title:"\u5220\u9664\u89D2\u8272" 
	},[...t[13]||(t[13]=[(0,e.createElementVNode)("i",{
		class:"fas fa-trash" 
	},null,-1)])])]),a.character?((0,e.openBlock)(),(0,e.createElementBlock)("div",B8,[(0,e.createCommentVNode)(" \u89D2\u8272\u5934\u50CF\u548C\u57FA\u672C\u4FE1\u606F "),(0,e.createElementVNode)("div",y8,[(0,e.createElementVNode)("div",{
		class:"char-detail-avatar editable-avatar",onClick:t[3]||(t[3]=n=>r.$emit("openImagePicker","avatar",o=>r.$emit("updateField","avatar",o))) 
	},[(0,e.createElementVNode)("img",{
		src:a.character.avatar,alt:"avatar" 
	},null,8,k8)]),(0,e.createElementVNode)("div",E8,[t[14]||(t[14]=(0,e.createElementVNode)("div",{
		class:"info-label",style:{
			"text-align":"center" 
		} 
	},"\u59D3\u540D",-1)),(0,e.createElementVNode)("input",{
		value:a.character.name,onInput:t[4]||(t[4]=n=>r.$emit("updateField","name",n.target.value)),class:"editable-input",style:{
			"text-align":"center","font-size":"20px","font-weight":"600","max-width":"200px" 
		},placeholder:"\u89D2\u8272\u540D\u79F0" 
	},null,40,w8)]),(0,e.createElementVNode)("div",F8,[t[15]||(t[15]=(0,e.createElementVNode)("div",{
		class:"info-label",style:{
			"text-align":"center" 
		} 
	},"\u7F51\u540D",-1)),(0,e.createElementVNode)("input",{
		value:a.character.nickname,onInput:t[5]||(t[5]=n=>r.$emit("updateField","nickname",n.target.value)),class:"editable-input",style:{
			"text-align":"center","font-size":"14px","max-width":"150px" 
		},placeholder:"\u7F51\u540D" 
	},null,40,N8)])]),(0,e.createCommentVNode)(" \u57FA\u672C\u4FE1\u606F "),(0,e.createElementVNode)("div",V8,[(0,e.createElementVNode)("div",D8,[t[16]||(t[16]=(0,e.createElementVNode)("div",{
		class:"info-label" 
	},"ID",-1)),(0,e.createElementVNode)("input",{
		value:a.character.id,onInput:t[6]||(t[6]=n=>r.$emit("updateField","id",n.target.value)),class:"editable-input",style:{
			"max-width":"100px" 
		} 
	},null,40,S8)]),(0,e.createElementVNode)("div",z8,[t[17]||(t[17]=(0,e.createElementVNode)("div",{
		class:"info-label" 
	},"\u90AE\u7BB1",-1)),(0,e.createElementVNode)("input",{
		value:a.character.email,onInput:t[7]||(t[7]=n=>r.$emit("updateField","email",n.target.value)),class:"editable-input",style:{
			"max-width":"200px" 
		} 
	},null,40,M8)])]),(0,e.createCommentVNode)(" \u804A\u5929\u80CC\u666F "),(0,e.createElementVNode)("div",I8,[t[18]||(t[18]=(0,e.createElementVNode)("div",{
		class:"bg-title" 
	},"\u804A\u5929\u80CC\u666F",-1)),(0,e.createElementVNode)("div",{
		class:"bg-preview editable-bg-preview",onClick:t[8]||(t[8]=n=>r.$emit("openImagePicker","background",o=>r.$emit("updateField","chatBg",o))) 
	},[(0,e.createElementVNode)("img",{
		src:a.character.chatBg,alt:"\u804A\u5929\u80CC\u666F" 
	},null,8,T8)])]),(0,e.createCommentVNode)(" \u52A8\u6001\u80CC\u666F "),(0,e.createElementVNode)("div",j8,[t[19]||(t[19]=(0,e.createElementVNode)("div",{
		class:"bg-title" 
	},"\u52A8\u6001\u80CC\u666F",-1)),(0,e.createElementVNode)("div",{
		class:"bg-preview editable-bg-preview",onClick:t[9]||(t[9]=n=>r.$emit("openImagePicker","background",o=>r.$emit("updateField","dynamicBg",o))) 
	},[(0,e.createElementVNode)("img",{
		src:a.character.dynamicBg,alt:"\u52A8\u6001\u80CC\u666F" 
	},null,8,Y8)])]),(0,e.createCommentVNode)(" \u7EBF\u4E0A\u98CE\u683C "),(0,e.createElementVNode)("div",G8,[t[20]||(t[20]=(0,e.createElementVNode)("div",{
		class:"style-title" 
	},[(0,e.createElementVNode)("i",{
		class:"fas fa-comment-dots" 
	}),(0,e.createElementVNode)("span",null,"\u7EBF\u4E0A\u804A\u5929\u98CE\u683C")],-1)),(0,e.createElementVNode)("textarea",{
		value:a.character.onlineStyle,onInput:t[10]||(t[10]=n=>r.$emit("updateField","onlineStyle",n.target.value)),class:"editable-textarea",rows:"4",placeholder:"\u63CF\u8FF0\u8BE5\u89D2\u8272\u7684\u7EBF\u4E0A\u804A\u5929\u98CE\u683C..." 
	},null,40,U8)])])):(0,e.createCommentVNode)("v-if",!0)])) 
});
Fe(6480);
const P8=(0,Ye.A)(W8,[["__scopeId","data-v-0442d337"]]),q8={
	class:"detail-page" 
},_8={
	class:"nav-bar" 
},$8={
	class:"nav-left" 
},L8={
	class:"nav-title" 
},R8={
	key:0,class:"detail-content" 
},O8={
	class:"char-detail-card" 
},X8={
	class:"avatar-wrapper" 
},Q8=["src"],Z8={
	class:"profile-input-item" 
},H8=["value"],J8={
	class:"member-section" 
},K8={
	class:"member-section-title" 
},e3={
	class:"member-count" 
},n3={
	class:"member-select-grid" 
},t3=["onClick"],a3=["src"],r3={
	class:"member-name" 
},o3={
	key:0,class:"fas fa-check member-check" 
},i3={
	class:"info-section" 
},s3={
	class:"info-item bio-item" 
},l3=["value"],c3={
	class:"info-section" 
},A3={
	class:"info-item bio-item" 
},d3=["value"],p3={
	class:"bg-section" 
},C3=["src"],m3=(0,e.defineComponent)({
	__name:"GroupDetail",props:{
		group:{},user:{},characters:{} 
	},emits:["back","save","delete","updateField","toggleMember","openImagePicker"],setup(a){
		const r=a,t=(0,e.computed)(()=>{
			const n=[],o=String(r.user?.name||SillyTavern?.name1||"\u7528\u6237").trim()||"\u7528\u6237";n.push({
				id:`__user__${String(r.user?.id||"user")}`,name:o,avatar:String(r.user?.avatar||"").trim() 
			});for(const s of r.characters||[])n.push({
				id:String(s.id),name:String(s.name),avatar:String(s.avatar||"") 
			});return n 
		});return(n,o)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",q8,[(0,e.createElementVNode)("div",_8,[(0,e.createElementVNode)("div",$8,[(0,e.createElementVNode)("button",{
			class:"nav-back",onClick:o[0]||(o[0]=s=>n.$emit("back")) 
		},[...o[8]||(o[8]=[(0,e.createElementVNode)("i",{
			class:"fas fa-chevron-left" 
		},null,-1)])]),(0,e.createElementVNode)("button",{
			class:"nav-save",onClick:o[1]||(o[1]=s=>n.$emit("save")),title:"\u4FDD\u5B58" 
		},[...o[9]||(o[9]=[(0,e.createElementVNode)("i",{
			class:"fas fa-save" 
		},null,-1)])])]),(0,e.createElementVNode)("span",L8,(0,e.toDisplayString)(a.group?.name||"\u7FA4\u804A\u8BE6\u60C5"),1),(0,e.createElementVNode)("button",{
			class:"nav-btn delete-btn",onClick:o[2]||(o[2]=s=>n.$emit("delete")),title:"\u5220\u9664\u7FA4\u804A" 
		},[...o[10]||(o[10]=[(0,e.createElementVNode)("i",{
			class:"fas fa-trash" 
		},null,-1)])])]),a.group?((0,e.openBlock)(),(0,e.createElementBlock)("div",R8,[(0,e.createCommentVNode)(" \u7FA4\u804A\u5934\u50CF\u548C\u540D\u79F0 "),(0,e.createElementVNode)("div",O8,[(0,e.createElementVNode)("div",X8,[(0,e.createElementVNode)("div",{
			class:"char-detail-avatar",onClick:o[3]||(o[3]=s=>n.$emit("openImagePicker","avatar",i=>n.$emit("updateField","avatar",i))) 
		},[(0,e.createElementVNode)("img",{
			src:a.group.avatar,alt:"avatar" 
		},null,8,Q8)]),o[11]||(o[11]=(0,e.createElementVNode)("div",{
			class:"avatar-camera-icon" 
		},[(0,e.createElementVNode)("i",{
			class:"fas fa-camera" 
		})],-1))]),(0,e.createElementVNode)("div",Z8,[o[12]||(o[12]=(0,e.createElementVNode)("div",{
			class:"info-label",style:{
				"text-align":"center" 
			} 
		},"\u7FA4\u804A\u540D\u79F0",-1)),(0,e.createElementVNode)("input",{
			value:a.group.name,onInput:o[4]||(o[4]=s=>n.$emit("updateField","name",s.target.value)),class:"editable-input",style:{
				"text-align":"center","font-size":"20px","font-weight":"600","max-width":"200px" 
			},placeholder:"\u7FA4\u804A\u540D\u79F0" 
		},null,40,H8)])]),(0,e.createCommentVNode)(" \u91CD\u8981\u4EBA\u7269\u9009\u62E9 "),(0,e.createElementVNode)("div",J8,[(0,e.createElementVNode)("div",K8,[o[13]||(o[13]=(0,e.createElementVNode)("i",{
			class:"fas fa-star" 
		},null,-1)),o[14]||(o[14]=(0,e.createElementVNode)("span",null,"\u91CD\u8981\u4EBA\u7269",-1)),(0,e.createElementVNode)("span",e3,(0,e.toDisplayString)(a.group.mainMembers?.length||0)+"\u4EBA",1)]),(0,e.createElementVNode)("div",n3,[((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(t.value,s=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:s.id,class:(0,e.normalizeClass)(["member-select-item",{
				selected:a.group.mainMembers?.includes(s.name) 
			}]),onClick:i=>n.$emit("toggleMember",s.name) 
		},[(0,e.createElementVNode)("img",{
			src:s.avatar,class:"member-avatar" 
		},null,8,a3),(0,e.createElementVNode)("span",r3,(0,e.toDisplayString)(s.name),1),a.group.mainMembers?.includes(s.name)?((0,e.openBlock)(),(0,e.createElementBlock)("i",o3)):(0,e.createCommentVNode)("v-if",!0)],10,t3))),128))])]),(0,e.createCommentVNode)(" \u5176\u4ED6\u6210\u5458 "),(0,e.createElementVNode)("div",i3,[(0,e.createElementVNode)("div",s3,[o[15]||(o[15]=(0,e.createElementVNode)("div",{
			class:"info-label" 
		},"\u5176\u4ED6\u6210\u5458",-1)),(0,e.createElementVNode)("input",{
			value:a.group.otherMembers,onInput:o[5]||(o[5]=s=>n.$emit("updateField","otherMembers",s.target.value)),class:"editable-input",placeholder:"\u5982\uFF1A3\u73ED\u7684\u5176\u4ED6\u5B66\u751F\u548C\u8001\u5E08" 
		},null,40,l3)])]),(0,e.createCommentVNode)(" \u7FA4\u804A\u7B80\u4ECB "),(0,e.createElementVNode)("div",c3,[(0,e.createElementVNode)("div",A3,[o[16]||(o[16]=(0,e.createElementVNode)("div",{
			class:"info-label" 
		},"\u7FA4\u804A\u7B80\u4ECB",-1)),(0,e.createElementVNode)("textarea",{
			value:a.group.description,onInput:o[6]||(o[6]=s=>n.$emit("updateField","description",s.target.value)),class:"editable-textarea",rows:"3",placeholder:"\u7FA4\u804A\u7B80\u4ECB..." 
		},null,40,d3)])]),(0,e.createCommentVNode)(" \u804A\u5929\u80CC\u666F "),(0,e.createElementVNode)("div",p3,[o[17]||(o[17]=(0,e.createElementVNode)("div",{
			class:"bg-title" 
		},"\u804A\u5929\u80CC\u666F",-1)),(0,e.createElementVNode)("div",{
			class:"bg-preview editable-bg-preview",onClick:o[7]||(o[7]=s=>n.$emit("openImagePicker","background",i=>n.$emit("updateField","chatBg",i))) 
		},[(0,e.createElementVNode)("img",{
			src:a.group.chatBg,alt:"\u804A\u5929\u80CC\u666F" 
		},null,8,C3)])])])):(0,e.createCommentVNode)("v-if",!0)])) 
	} 
});
Fe(609);
const g3=(0,Ye.A)(m3,[["__scopeId","data-v-a3a7f840"]]),u3={
	key:0,class:"detail-page" 
},f3={
	class:"nav-bar" 
},b3={
	class:"nav-left" 
},v3={
	class:"nav-right" 
},x3={
	class:"detail-content" 
},h3={
	class:"section-header" 
},B3={
	class:"section-count" 
},y3={
	class:"avatars-grid" 
},k3=["onClick"],E3=["src"],w3=["onClick"],F3={
	class:"section-header",style:{
		"margin-top":"20px" 
	} 
},N3={
	class:"section-count" 
},V3={
	class:"backgrounds-grid" 
},D3=["onClick"],S3=["src"],z3=["onClick"],M3={
	class:"detail-page avatar-detail-page" 
},I3={
	class:"nav-bar" 
},T3={
	class:"avatar-preview-content" 
},j3={
	class:"avatar-preview-large" 
},Y3=["src"],G3={
	class:"avatar-preview-url" 
},U3={
	class:"url-value" 
},W3={
	class:"batch-import-modal" 
},P3={
	class:"batch-import-header" 
},q3={
	class:"batch-import-body" 
},_3={
	class:"import-type-selector" 
},$3={
	key:0,class:"import-preview-count" 
},L3={
	class:"batch-import-footer" 
},R3=["disabled"],O3=(0,e.defineComponent)({
	__name:"AvatarLibrary",props:{
		avatars:{},backgrounds:{} 
	},emits:["back","save","deleteAvatar","deleteBackground","addAvatar","addBackground","batchImportAvatars","batchImportBackgrounds"],setup(a,{
		emit:r 
	}){
		const t=r,n=(0,e.ref)(null),o=(0,e.ref)(!1),s=(0,e.ref)("avatar"),i=(0,e.ref)(""),l=p=>{
			n.value=p 
		},c=(0,e.computed)(()=>i.value.split(`
`).map(p=>p.trim()).filter(p=>p.length>0&&(p.startsWith("http://")||p.startsWith("https://")))),A=()=>{
			c.value.length!==0&&(s.value==="avatar"?t("batchImportAvatars",c.value):t("batchImportBackgrounds",c.value),i.value="",o.value=!1) 
		};return(p,C)=>((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,null,[n.value?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{
			key:1 
		},[(0,e.createCommentVNode)(" \u5934\u50CF\u9884\u89C8\u9875\u9762 "),(0,e.createElementVNode)("div",M3,[(0,e.createElementVNode)("div",I3,[(0,e.createElementVNode)("button",{
			class:"nav-back",onClick:C[5]||(C[5]=E=>n.value=null) 
		},[...C[26]||(C[26]=[(0,e.createElementVNode)("i",{
			class:"fas fa-chevron-left" 
		},null,-1)])]),C[27]||(C[27]=(0,e.createElementVNode)("span",{
			class:"nav-title" 
		},"\u56FE\u7247\u9884\u89C8",-1)),C[28]||(C[28]=(0,e.createElementVNode)("div",{
			style:{
				width:"28px" 
			} 
		},null,-1))]),(0,e.createElementVNode)("div",T3,[(0,e.createElementVNode)("div",j3,[(0,e.createElementVNode)("img",{
			src:n.value,alt:"preview" 
		},null,8,Y3)]),(0,e.createElementVNode)("div",G3,[C[29]||(C[29]=(0,e.createElementVNode)("div",{
			class:"url-label" 
		},"\u56FE\u7247\u5730\u5740",-1)),(0,e.createElementVNode)("div",U3,(0,e.toDisplayString)(n.value),1)])])])],2112)):((0,e.openBlock)(),(0,e.createElementBlock)("div",u3,[(0,e.createCommentVNode)(" \u5934\u50CF\u80CC\u666F\u5E93\u5217\u8868 "),(0,e.createElementVNode)("div",f3,[(0,e.createElementVNode)("div",b3,[(0,e.createElementVNode)("button",{
			class:"nav-back",onClick:C[0]||(C[0]=E=>p.$emit("back")) 
		},[...C[12]||(C[12]=[(0,e.createElementVNode)("i",{
			class:"fas fa-chevron-left" 
		},null,-1)])]),(0,e.createElementVNode)("button",{
			class:"nav-save",onClick:C[1]||(C[1]=E=>p.$emit("save")),title:"\u4FDD\u5B58" 
		},[...C[13]||(C[13]=[(0,e.createElementVNode)("i",{
			class:"fas fa-save" 
		},null,-1)])])]),C[15]||(C[15]=(0,e.createElementVNode)("span",{
			class:"nav-title" 
		},"\u5934\u50CF\u80CC\u666F\u5E93",-1)),(0,e.createElementVNode)("div",v3,[(0,e.createElementVNode)("button",{
			class:"nav-import",onClick:C[2]||(C[2]=E=>o.value=!0),title:"\u6279\u91CF\u5BFC\u5165" 
		},[...C[14]||(C[14]=[(0,e.createElementVNode)("i",{
			class:"fas fa-plus" 
		},null,-1)])])])]),(0,e.createElementVNode)("div",x3,[(0,e.createCommentVNode)(" \u5934\u50CF\u90E8\u5206 "),(0,e.createElementVNode)("div",h3,[C[16]||(C[16]=(0,e.createElementVNode)("i",{
			class:"fas fa-user-circle" 
		},null,-1)),C[17]||(C[17]=(0,e.createElementVNode)("span",null,"\u968F\u673A\u5934\u50CF",-1)),(0,e.createElementVNode)("span",B3,(0,e.toDisplayString)(a.avatars.length),1)]),(0,e.createElementVNode)("div",y3,[((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(a.avatars,(E,$)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:"avatar-"+$,class:"avatar-item-wrapper" 
		},[(0,e.createElementVNode)("div",{
			class:"avatar-item",onClick:O=>l(E) 
		},[(0,e.createElementVNode)("img",{
			src:E,alt:"avatar" 
		},null,8,E3)],8,k3),(0,e.createElementVNode)("button",{
			class:"delete-overlay",onClick:(0,e.withModifiers)(O=>p.$emit("deleteAvatar",$),["stop"]) 
		},[...C[18]||(C[18]=[(0,e.createElementVNode)("i",{
			class:"fas fa-times" 
		},null,-1)])],8,w3)]))),128)),(0,e.createCommentVNode)(" \u6DFB\u52A0\u6309\u94AE "),(0,e.createElementVNode)("div",{
			class:"avatar-item add-item-btn",onClick:C[3]||(C[3]=E=>p.$emit("addAvatar")) 
		},[...C[19]||(C[19]=[(0,e.createElementVNode)("i",{
			class:"fas fa-plus" 
		},null,-1)])])]),C[24]||(C[24]=(0,e.createElementVNode)("div",{
			class:"avatars-note" 
		},[(0,e.createElementVNode)("i",{
			class:"fas fa-info-circle" 
		}),(0,e.createElementVNode)("span",null,"\u7528\u4E8E\u4E0D\u5728\u8054\u7CFB\u4EBA\u5217\u8868\u4E2D\u7684\u968F\u673A\u4EBA\u7269")],-1)),(0,e.createCommentVNode)(" \u80CC\u666F\u90E8\u5206 "),(0,e.createElementVNode)("div",F3,[C[20]||(C[20]=(0,e.createElementVNode)("i",{
			class:"fas fa-image" 
		},null,-1)),C[21]||(C[21]=(0,e.createElementVNode)("span",null,"\u80CC\u666F\u56FE\u7247",-1)),(0,e.createElementVNode)("span",N3,(0,e.toDisplayString)(a.backgrounds.length),1)]),(0,e.createElementVNode)("div",V3,[((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(a.backgrounds,(E,$)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:"bg-"+$,class:"background-item-wrapper" 
		},[(0,e.createElementVNode)("div",{
			class:"background-item",onClick:O=>l(E) 
		},[(0,e.createElementVNode)("img",{
			src:E,alt:"background" 
		},null,8,S3)],8,D3),(0,e.createElementVNode)("button",{
			class:"delete-overlay",onClick:(0,e.withModifiers)(O=>p.$emit("deleteBackground",$),["stop"]) 
		},[...C[22]||(C[22]=[(0,e.createElementVNode)("i",{
			class:"fas fa-times" 
		},null,-1)])],8,z3)]))),128)),(0,e.createCommentVNode)(" \u6DFB\u52A0\u6309\u94AE "),(0,e.createElementVNode)("div",{
			class:"background-item add-item-btn",onClick:C[4]||(C[4]=E=>p.$emit("addBackground")) 
		},[...C[23]||(C[23]=[(0,e.createElementVNode)("i",{
			class:"fas fa-plus" 
		},null,-1)])])]),C[25]||(C[25]=(0,e.createElementVNode)("div",{
			class:"avatars-note" 
		},[(0,e.createElementVNode)("i",{
			class:"fas fa-info-circle" 
		}),(0,e.createElementVNode)("span",null,"\u7528\u4E8E\u804A\u5929\u3001\u52A8\u6001\u7B49\u754C\u9762\u7684\u80CC\u666F")],-1))])])),(0,e.createCommentVNode)(" \u6279\u91CF\u5BFC\u5165\u5F39\u7A97 "),o.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:2,class:"batch-import-overlay",onClick:C[11]||(C[11]=(0,e.withModifiers)(E=>o.value=!1,["self"])) 
		},[(0,e.createElementVNode)("div",W3,[(0,e.createElementVNode)("div",P3,[C[31]||(C[31]=(0,e.createElementVNode)("span",null,"\u6279\u91CF\u5BFC\u5165",-1)),(0,e.createElementVNode)("button",{
			class:"batch-import-close",onClick:C[6]||(C[6]=E=>o.value=!1) 
		},[...C[30]||(C[30]=[(0,e.createElementVNode)("i",{
			class:"fas fa-times" 
		},null,-1)])])]),(0,e.createElementVNode)("div",q3,[(0,e.createElementVNode)("div",_3,[(0,e.createElementVNode)("label",{
			class:(0,e.normalizeClass)(["import-type-option",{
				active:s.value==="avatar" 
			}]) 
		},[(0,e.withDirectives)((0,e.createElementVNode)("input",{
			type:"radio","onUpdate:modelValue":C[7]||(C[7]=E=>s.value=E),value:"avatar" 
		},null,512),[[e.vModelRadio,s.value]]),C[32]||(C[32]=(0,e.createElementVNode)("i",{
			class:"fas fa-user-circle" 
		},null,-1)),C[33]||(C[33]=(0,e.createElementVNode)("span",null,"\u5934\u50CF",-1))],2),(0,e.createElementVNode)("label",{
			class:(0,e.normalizeClass)(["import-type-option",{
				active:s.value==="background" 
			}]) 
		},[(0,e.withDirectives)((0,e.createElementVNode)("input",{
			type:"radio","onUpdate:modelValue":C[8]||(C[8]=E=>s.value=E),value:"background" 
		},null,512),[[e.vModelRadio,s.value]]),C[34]||(C[34]=(0,e.createElementVNode)("i",{
			class:"fas fa-image" 
		},null,-1)),C[35]||(C[35]=(0,e.createElementVNode)("span",null,"\u80CC\u666F",-1))],2)]),C[37]||(C[37]=(0,e.createElementVNode)("div",{
			class:"import-textarea-label" 
		},"\u6BCF\u884C\u4E00\u4E2A\u94FE\u63A5\uFF1A",-1)),(0,e.withDirectives)((0,e.createElementVNode)("textarea",{
			"onUpdate:modelValue":C[9]||(C[9]=E=>i.value=E),class:"import-textarea",placeholder:`https://example.com/image1.jpg
https://example.com/image2.jpg
...`,rows:"8" 
		},null,512),[[e.vModelText,i.value]]),c.value.length>0?((0,e.openBlock)(),(0,e.createElementBlock)("div",$3,[C[36]||(C[36]=(0,e.createElementVNode)("i",{
			class:"fas fa-check-circle" 
		},null,-1)),(0,e.createElementVNode)("span",null,"\u8BC6\u522B\u5230 "+(0,e.toDisplayString)(c.value.length)+" \u4E2A\u6709\u6548\u94FE\u63A5",1)])):(0,e.createCommentVNode)("v-if",!0)]),(0,e.createElementVNode)("div",L3,[(0,e.createElementVNode)("button",{
			class:"batch-import-btn cancel",onClick:C[10]||(C[10]=E=>o.value=!1) 
		},"\u53D6\u6D88"),(0,e.createElementVNode)("button",{
			class:"batch-import-btn confirm",onClick:A,disabled:c.value.length===0 
		}," \u5BFC\u5165 ",8,R3)])])])):(0,e.createCommentVNode)("v-if",!0)],64)) 
	} 
});
Fe(4069);
const X3=(0,Ye.A)(O3,[["__scopeId","data-v-a67c8076"]]),Q3={
	class:"detail-page" 
},Z3={
	class:"nav-bar" 
},H3={
	class:"nav-left" 
},J3={
	key:0,class:"detail-content" 
},K3={
	class:"map-overview" 
},e6={
	class:"map-stats" 
},n6={
	class:"district-header" 
},t6=["onClick"],a6=["onUpdate:modelValue"],r6={
	class:"move-btns" 
},o6=["onClick","disabled"],i6=["onClick","disabled"],s6=["onClick"],l6={
	key:0,class:"sub-locations" 
},c6=["onClick"],A6=["onUpdate:modelValue"],d6={
	class:"move-btns move-btns-sub" 
},p6=["onClick","disabled"],C6=["onClick","disabled"],m6=["onClick"],g6=["onClick"],u6={
	key:1,class:"limit-hint" 
},f6={
	key:1,class:"sub-locations" 
},b6=["onClick"],v6=(0,e.defineComponent)({
	__name:"MapSettings",props:{
		editableData:{} 
	},emits:["back","save","openIconPicker"],setup(a){
		const r=a,t=()=>{
			if(!r.editableData)return;if(r.editableData.map.districts.length>=9)return void Ie.warning("\u5730\u533A\u6570\u91CF\u5DF2\u8FBE\u4E0A\u9650(9\u4E2A)");const i=r.editableData.map.districts.map(c=>c.position);let l=1;for(let c=1;c<=9;c++)if(!i.includes(c)){
				l=c;break 
			}
			r.editableData.map.districts.push({
				position:l,name:"\u65B0\u5730\u533A",icon:"fa-map-marker-alt",subLocations:[] 
			}) 
		},n=(i,l)=>{
			if(!r.editableData)return;const c=r.editableData.map.districts,A=l==="up"?i-1:i+1;if(A<0||A>=c.length)return;const p=c[i];c.splice(i,1),c.splice(A,0,p) 
		},o=i=>{
			if(!r.editableData)return;const l=r.editableData.map.districts[i];if(l.subLocations||(l.subLocations=[]),l.subLocations.length>=9)return void Ie.warning("\u5B50\u5730\u70B9\u6570\u91CF\u5DF2\u8FBE\u4E0A\u9650(9\u4E2A)");const c=l.subLocations.map(p=>p.position);let A=1;for(let p=1;p<=9;p++)if(!c.includes(p)){
				A=p;break 
			}
			l.subLocations.push({
				position:A,name:"\u65B0\u5730\u70B9",icon:"fa-location-dot" 
			}) 
		},s=(i,l,c)=>{
			if(!r.editableData)return;const A=r.editableData.map.districts[i].subLocations;if(!A)return;const p=c==="up"?l-1:l+1;if(p<0||p>=A.length)return;const C=A[l];A.splice(l,1),A.splice(p,0,C) 
		};return(i,l)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",Q3,[(0,e.createElementVNode)("div",Z3,[(0,e.createElementVNode)("div",H3,[(0,e.createElementVNode)("button",{
			class:"nav-back",onClick:l[0]||(l[0]=c=>i.$emit("back")) 
		},[...l[3]||(l[3]=[(0,e.createElementVNode)("i",{
			class:"fas fa-chevron-left" 
		},null,-1)])]),(0,e.createElementVNode)("button",{
			class:"nav-save",onClick:l[1]||(l[1]=c=>i.$emit("save")),title:"\u4FDD\u5B58" 
		},[...l[4]||(l[4]=[(0,e.createElementVNode)("i",{
			class:"fas fa-save" 
		},null,-1)])])]),l[6]||(l[6]=(0,e.createElementVNode)("span",{
			class:"nav-title" 
		},"\u5730\u56FE\u6570\u636E",-1)),(0,e.createElementVNode)("button",{
			class:"nav-btn",onClick:t 
		},[...l[5]||(l[5]=[(0,e.createElementVNode)("i",{
			class:"fas fa-plus" 
		},null,-1)])])]),a.editableData?((0,e.openBlock)(),(0,e.createElementBlock)("div",J3,[(0,e.createElementVNode)("div",K3,[(0,e.withDirectives)((0,e.createElementVNode)("input",{
			"onUpdate:modelValue":l[2]||(l[2]=c=>a.editableData.map.name=c),class:"editable-input",style:{
				"text-align":"center","font-size":"18px","font-weight":"600","max-width":"200px" 
			},placeholder:"\u5730\u56FE\u540D\u79F0" 
		},null,512),[[e.vModelText,a.editableData.map.name]]),(0,e.createElementVNode)("div",e6,"\u5171 "+(0,e.toDisplayString)(a.editableData.map.districts.length)+" \u4E2A\u5730\u533A",1)]),((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(a.editableData.map.districts,(c,A)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:"district-"+A,class:"district-card" 
		},[(0,e.createElementVNode)("div",n6,[(0,e.createElementVNode)("div",{
			class:"district-icon icon-selectable",onClick:p=>i.$emit("openIconPicker",C=>{
				c.icon=C 
			}),title:"\u70B9\u51FB\u9009\u62E9\u56FE\u6807" 
		},[(0,e.createElementVNode)("i",{
			class:(0,e.normalizeClass)(["fas",c.icon]) 
		},null,2)],8,t6),(0,e.withDirectives)((0,e.createElementVNode)("input",{
			"onUpdate:modelValue":p=>c.name=p,class:"editable-input district-name-input",placeholder:"\u5730\u533A\u540D\u79F0" 
		},null,8,a6),[[e.vModelText,c.name]]),(0,e.createElementVNode)("div",r6,[(0,e.createElementVNode)("button",{
			class:"move-btn",onClick:p=>n(A,"up"),disabled:A===0,title:"\u4E0A\u79FB" 
		},[...l[7]||(l[7]=[(0,e.createElementVNode)("i",{
			class:"fas fa-chevron-up" 
		},null,-1)])],8,o6),(0,e.createElementVNode)("button",{
			class:"move-btn",onClick:p=>n(A,"down"),disabled:A===a.editableData.map.districts.length-1,title:"\u4E0B\u79FB" 
		},[...l[8]||(l[8]=[(0,e.createElementVNode)("i",{
			class:"fas fa-chevron-down" 
		},null,-1)])],8,i6)]),(0,e.createElementVNode)("button",{
			class:"block-action-btn delete",onClick:p=>(async C=>{
				r.editableData&&await Ie.confirm("\u786E\u5B9A\u8981\u5220\u9664\u8FD9\u4E2A\u5730\u533A\u5417\uFF1F")&&r.editableData.map.districts.splice(C,1) 
			})(A),title:"\u5220\u9664\u5730\u533A" 
		},[...l[9]||(l[9]=[(0,e.createElementVNode)("i",{
			class:"fas fa-trash" 
		},null,-1)])],8,s6)]),(0,e.createCommentVNode)(" \u5B50\u5730\u70B9\u5217\u8868 "),c.subLocations?((0,e.openBlock)(),(0,e.createElementBlock)("div",l6,[((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(c.subLocations,(p,C)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:"sub-"+C,class:"sub-location-item" 
		},[(0,e.createElementVNode)("i",{
			class:(0,e.normalizeClass)(["fas",p.icon,"sub-icon","icon-selectable"]),onClick:E=>i.$emit("openIconPicker",$=>{
				p.icon=$ 
			}),title:"\u70B9\u51FB\u9009\u62E9\u56FE\u6807" 
		},null,10,c6),(0,e.withDirectives)((0,e.createElementVNode)("input",{
			"onUpdate:modelValue":E=>p.name=E,class:"editable-input sub-name-input",placeholder:"\u5B50\u5730\u70B9\u540D\u79F0" 
		},null,8,A6),[[e.vModelText,p.name]]),(0,e.createElementVNode)("div",d6,[(0,e.createElementVNode)("button",{
			class:"move-btn move-btn-sub",onClick:E=>s(A,C,"up"),disabled:C===0,title:"\u4E0A\u79FB" 
		},[...l[10]||(l[10]=[(0,e.createElementVNode)("i",{
			class:"fas fa-chevron-up" 
		},null,-1)])],8,p6),(0,e.createElementVNode)("button",{
			class:"move-btn move-btn-sub",onClick:E=>s(A,C,"down"),disabled:C===c.subLocations.length-1,title:"\u4E0B\u79FB" 
		},[...l[11]||(l[11]=[(0,e.createElementVNode)("i",{
			class:"fas fa-chevron-down" 
		},null,-1)])],8,C6)]),(0,e.createElementVNode)("button",{
			class:"block-action-btn delete",onClick:E=>{
				return $=A,O=C,void(r.editableData&&r.editableData.map.districts[$].subLocations.splice(O,1));var $,O 
			},title:"\u5220\u9664\u5B50\u5730\u70B9" 
		},[...l[12]||(l[12]=[(0,e.createElementVNode)("i",{
			class:"fas fa-trash" 
		},null,-1)])],8,m6)]))),128)),(0,e.createCommentVNode)(" \u6DFB\u52A0\u5B50\u5730\u70B9\u6309\u94AE "),c.subLocations.length<9?((0,e.openBlock)(),(0,e.createElementBlock)("button",{
			key:0,class:"add-sub-btn",onClick:p=>o(A) 
		},[...l[13]||(l[13]=[(0,e.createElementVNode)("i",{
			class:"fas fa-plus" 
		},null,-1),(0,e.createElementVNode)("span",null,"\u6DFB\u52A0\u5B50\u5730\u70B9",-1)])],8,g6)):((0,e.openBlock)(),(0,e.createElementBlock)("div",u6,[...l[14]||(l[14]=[(0,e.createElementVNode)("i",{
			class:"fas fa-info-circle" 
		},null,-1),(0,e.createElementVNode)("span",null,"\u5B50\u5730\u70B9\u5DF2\u8FBE\u4E0A\u9650(9\u4E2A)",-1)])]))])):((0,e.openBlock)(),(0,e.createElementBlock)("div",f6,[(0,e.createElementVNode)("button",{
			class:"add-sub-btn",onClick:p=>{
				return C=A,void(r.editableData&&(r.editableData.map.districts[C].subLocations=[],o(C)));var C 
			} 
		},[...l[15]||(l[15]=[(0,e.createElementVNode)("i",{
			class:"fas fa-plus" 
		},null,-1),(0,e.createElementVNode)("span",null,"\u6DFB\u52A0\u5B50\u5730\u70B9",-1)])],8,b6)]))]))),128))])):(0,e.createCommentVNode)("v-if",!0)])) 
	} 
});
Fe(5271);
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
		const a=localStorage.getItem(API_PROFILES_KEY),r=a?JSON.parse(a):null;
		return Array.isArray(r)?r.filter(o=>o&&o.id&&o.name&&o.config&&typeof o.config=="object"):[] 
	}catch{
		return[] 
	} 
}
function persistApiProfiles(){
	try{
		localStorage.setItem(API_PROFILES_KEY,JSON.stringify(apiProfilesRef.value)) 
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
					const getCsrf=async()=>{
						try{
							const wh=window.getRequestHeaders&&window.getRequestHeaders(),tk=wh&&(wh["X-CSRF-Token"]||wh["x-csrf-token"]);
							if(tk)return tk 
						}catch{}
						try{
							const j=await(await fetch(`/csrf-token?_=${Date.now()}`,{
								credentials:"include",cache:"no-store" 
							})).json();
							return j.token||"" 
						}catch{
							return"" 
						} 
					};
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
const PF=(0,Ye.A)(WF,[["__scopeId","data-v-66fc3ffb"]]),qF=[{
	id:"nai-diffusion-4-5-full",name:"NAI Diffusion V4.5 Full (\u6700\u65B0)" 
},{
	id:"nai-diffusion-4-5-curated",name:"NAI Diffusion V4.5 Curated" 
},{
	id:"nai-diffusion-4-curated-preview",name:"NAI Diffusion V4 Curated" 
},{
	id:"nai-diffusion-4-full",name:"NAI Diffusion V4 Full" 
},{
	id:"nai-diffusion-3",name:"NAI Diffusion V3" 
},{
	id:"nai-diffusion-furry-3",name:"NAI Diffusion Furry V3" 
},{
	id:"safe-diffusion",name:"Safe Diffusion" 
},{
	id:"furry-3",name:"Furry V3" 
}],_F=[{
	id:"k_euler",name:"Euler" 
},{
	id:"k_euler_ancestral",name:"Euler a" 
},{
	id:"k_dpmpp_2m",name:"DPM++ 2M" 
},{
	id:"k_dpmpp_2m_ancestral",name:"DPM++ 2M a" 
},{
	id:"k_dpmpp_sde",name:"DPM++ SDE" 
},{
	id:"ddim",name:"DDIM" 
}],$F=[{
	id:"karras",name:"Karras" 
},{
	id:"normal",name:"Normal" 
},{
	id:"exponential",name:"Exponential" 
},{
	id:"polyexponential",name:"Polyexponential" 
}],kr=[{
	id:"normal",label:"NORMAL",items:[{
		w:832,h:1216,label:"Portrait (832x1216)" 
	},{
		w:1216,h:832,label:"Landscape (1216x832)" 
	},{
		w:1024,h:1024,label:"Square (1024x1024)" 
	}] 
},{
	id:"small",label:"SMALL",items:[{
		w:512,h:768,label:"Portrait (512x768)" 
	},{
		w:768,h:512,label:"Landscape (768x512)" 
	},{
		w:640,h:640,label:"Square (640x640)" 
	}] 
},{
	id:"large",label:"LARGE\uFF08\u6D88\u8017\u989D\u5916\u70B9\u6570\uFF09",items:[{
		w:1024,h:1536,label:"Portrait (1024x1536)" 
	},{
		w:1536,h:1024,label:"Landscape (1536x1024)" 
	},{
		w:1472,h:1472,label:"Square (1472x1472)" 
	}] 
},{
	id:"wallpaper",label:"WALLPAPER\uFF08\u6D88\u8017\u989D\u5916\u70B9\u6570\uFF09",items:[{
		w:1088,h:1920,label:"Portrait (1088x1920)" 
	},{
		w:1920,h:1088,label:"Landscape (1920x1088)" 
	}] 
}],LF=kr.flatMap(a=>a.items),RF={
	class:"detail-page" 
},OF={
	class:"nav-bar" 
},XF={
	class:"detail-content" 
},QF={
	class:"api-section" 
},ZF={
	class:"format-switch" 
},HF={
	class:"section-title" 
},JF={
	class:"format-switch" 
},KF={
	class:"input-group" 
},eN=["placeholder"],nN={
	class:"input-group" 
},tN={
	class:"password-input" 
},aN=["type"],rN={
	class:"input-hint",style:{
		"margin-top":"6px" 
	} 
},oN={
	class:"input-group" 
},iN={
	class:"model-select-text" 
},sN={
	key:0,class:"model-dropdown" 
},lN=["placeholder"],cN={
	class:"model-list" 
},AN={
	style:{
		opacity:"0.9" 
	} 
},dN=["onClick"],pN={
	style:{
		opacity:"0.6" 
	} 
},CN={
	key:1,class:"model-empty" 
},mN={
	key:0,class:"fetch-models-row" 
},gN=["disabled"],uN={
	class:"input-hint",style:{
		"margin-top":"6px" 
	} 
},fN={
	key:1,class:"input-hint",style:{
		"margin-top":"6px" 
	} 
},bN={
	key:0,class:"input-group" 
},vN=["value"],xN={
	key:1,class:"input-group" 
},hN=["value"],BN={
	key:2,class:"input-group" 
},yN=["value"],kN={
	class:"input-group" 
},EN=["label"],wN=["value"],FN={
	class:"input-row" 
},NN={
	class:"input-group" 
},VN={
	class:"input-group" 
},DN={
	class:"input-row" 
},SN={
	class:"input-group" 
},zN={
	class:"input-group" 
},MN={
	class:"input-row" 
},IN={
	class:"input-group" 
},TN=["value"],jN={
	class:"input-group" 
},YN=["value"],GN={
	class:"input-group" 
},UN={
	class:"input-group" 
},WN={
	class:"input-group" 
},PN={
	key:4,class:"input-group" 
},qN={
	class:"toggle-row" 
},_N={
	class:"toggle-switch" 
},$N={
	class:"toggle-row" 
},LN={
	class:"toggle-switch" 
},RN={
	class:"toggle-row" 
},ON={
	class:"toggle-switch" 
},XN={
	class:"input-row" 
},QN={
	class:"toggle-row vertical" 
},ZN={
	class:"toggle-switch" 
},HN={
	class:"toggle-row vertical" 
},JN={
	class:"toggle-switch" 
},KN={
	class:"toggle-row" 
},eV={
	class:"toggle-switch" 
},nV={
	class:"toggle-row" 
},tV={
	class:"toggle-switch" 
},aV=["disabled"],rV={
	class:"toggle-row" 
},oV={
	class:"toggle-switch" 
},iV=["disabled"],sV={
	class:"slider-group",style:{
		"margin-bottom":"12px" 
	} 
},lV={
	class:"slider-header" 
},cV={
	class:"slider-value" 
},AV=["disabled"],dV={
	class:"input-row" 
},pV={
	class:"input-group" 
},CV={
	class:"input-group" 
},mV={
	class:"char-prompt-body" 
},gV={
	key:0,class:"char-prompt-error" 
},uV={
	class:"char-prompt-card user-card" 
},fV=["src"],bV={
	key:1,class:"char-prompt-avatar placeholder user-avatar" 
},vV={
	class:"char-prompt-name" 
},xV={
	class:"char-prompt-status-icons" 
},hV={
	key:0,class:"fas fa-palette status-icon active",title:"\u5DF2\u542F\u7528\u5916\u89C2\u66FF\u6362" 
},BV={
	key:1,class:"fas fa-image status-icon active",title:"\u5DF2\u542F\u7528\u53C2\u8003\u56FE" 
},yV={
	key:0,class:"char-prompt-card-body" 
},kV={
	class:"toggle-row",style:{
		"margin-bottom":"10px" 
	} 
},EV={
	class:"toggle-switch" 
},wV={
	class:"input-group",style:{
		"margin-bottom":"12px" 
	} 
},FV={
	class:"input-group",style:{
		"margin-bottom":"12px" 
	} 
},NV={
	class:"toggle-row",style:{
		"margin-bottom":"10px" 
	} 
},VV={
	class:"toggle-switch" 
},DV={
	class:"char-prompt-ref-row" 
},SV={
	class:"char-prompt-ref-preview" 
},zV=["src"],MV={
	key:1,class:"char-prompt-ref-placeholder" 
},IV={
	class:"char-prompt-ref-actions" 
},TV=["disabled"],jV={
	key:1,class:"char-prompt-empty" 
},YV=["onClick"],GV=["src"],UV={
	key:1,class:"char-prompt-avatar placeholder" 
},WV={
	class:"char-prompt-name" 
},PV={
	class:"char-prompt-status-icons" 
},qV={
	key:0,class:"fas fa-palette status-icon active",title:"\u5DF2\u542F\u7528\u5916\u89C2\u66FF\u6362" 
},_V={
	key:1,class:"fas fa-image status-icon active",title:"\u5DF2\u542F\u7528\u53C2\u8003\u56FE" 
},$V={
	key:0,class:"char-prompt-card-body" 
},LV={
	class:"toggle-row",style:{
		"margin-bottom":"10px" 
	} 
},RV={
	class:"toggle-switch" 
},OV=["onUpdate:modelValue"],XV={
	class:"input-group",style:{
		"margin-bottom":"12px" 
	} 
},QV=["onUpdate:modelValue"],ZV={
	class:"input-group",style:{
		"margin-bottom":"12px" 
	} 
},HV=["onUpdate:modelValue"],JV={
	class:"toggle-row",style:{
		"margin-bottom":"10px" 
	} 
},KV={
	class:"toggle-switch" 
},e7=["onUpdate:modelValue"],n7={
	class:"char-prompt-ref-row" 
},t7={
	class:"char-prompt-ref-preview" 
},a7=["src"],r7={
	key:1,class:"char-prompt-ref-placeholder" 
},o7={
	class:"char-prompt-ref-actions" 
},i7=["onClick"],s7=["disabled","onClick"],l7={
	class:"char-prompt-actions" 
},c7=["disabled"],A7=["disabled"],d7=(0,e.defineComponent)({
	__name:"ImageGenSettings",emits:["back"],setup(a){
		const r=(0,e.ref)((0,En.loadNovelAiConfig)()); if(!String(r.value.novelai.url||"").trim()){
			r.value.novelai.url="https://image.novelai.net";try{
				(0,En.saveNovelAiConfig)(r.value)
			}catch(__naie){}
		}
		const t=(0,e.ref)(!1),n=(0,e.computed)(()=>String(r.value.novelai.model||"").includes("nai-diffusion-4-5"));(0,e.watch)(()=>r.value.novelai.model,()=>{
			!n.value&&r.value.novelai.characterReferenceEnabled&&(r.value.novelai.characterReferenceEnabled=!1,r.value.novelai.characterReferenceStyleAware&&(r.value.novelai.characterReferenceStyleAware=!1)) 
		}),(0,e.watch)(()=>r.value.novelai.characterReferenceEnabled,j=>{
			!j&&r.value.novelai.characterReferenceStyleAware&&(r.value.novelai.characterReferenceStyleAware=!1) 
		});const o=(0,e.ref)(!1),s=(0,e.ref)([]),i=(0,e.ref)(""),l=(0,e.ref)(""),c=(0,e.ref)(!1),A=(0,e.ref)((0,ln.dp)()),p=(0,e.ref)(""),C=(0,e.ref)(null),E=(0,e.ref)({
			traitsOverrideEnabled:!1,traitsTags:"",traitsNatural:"",referenceImageEnabled:!1,referenceImage:"" 
		}),$=(0,e.ref)((0,ln.J3)()),O=(0,e.ref)((0,ln.dM)()),w=j=>{
			const g=String(j||"").trim(),F=A.value.byName[g];if(F)return F;const J={
				traitsOverrideEnabled:!1,traitsTags:"",traitsNatural:"",referenceImageEnabled:!1,referenceImage:"",updatedAt:Date.now() 
			};return A.value.byName[g]=J,J 
		},S=()=>{
			(()=>{
				l.value="";try{
					const j=getVariables({
						type:"character" 
					}),g=j?.phone_data?.characters,F=Array.isArray(g)?g.map(J=>({
						name:String(J?.name??"").trim(),avatar:typeof J?.avatar=="string"?J.avatar:"" 
					})).filter(J=>!!J.name):[];s.value=F,A.value=(0,ln.Y3)(),s.value.forEach(J=>w(J.name)),E.value=(0,ln.DK)(),$.value=(0,ln.J3)(),O.value=(0,ln.dM)() 
				}catch(j){
					s.value=[],A.value=(0,ln.dp)(),l.value=j instanceof Error?j.message:"\u8BFB\u53D6\u89D2\u8272\u53D8\u91CF\u5931\u8D25" 
				} 
			})(),o.value=!0,i.value="" 
		},Z=()=>{
			o.value=!1,l.value="",p.value="" 
		},te=j=>{
			const g=String(j||"").trim();g&&(w(g),i.value=i.value===g?"":g) 
		},X=()=>{
			if(!c.value){
				c.value=!0;try{
					const j=Date.now();Object.values(A.value.byName).forEach(g=>{
						g&&typeof g=="object"&&(g.updatedAt=j) 
					}),(0,ln.Hg)(A.value),E.value.updatedAt=j,(0,ln.MW)(E.value),Ie.success("\u5DF2\u4FDD\u5B58\u5230\u89D2\u8272\u53D8\u91CF") 
				}catch(j){
					console.error("[ImageGenSettings] \u4FDD\u5B58\u4EBA\u7269\u63D0\u793A\u8BCD\u5931\u8D25:",j),Ie.error(j instanceof Error?j.message:"\u4FDD\u5B58\u5931\u8D25") 
				}finally{
					c.value=!1 
				} 
			} 
		},K=j=>{
			const g=String(j||"").trim();g&&(g!==ln.Hx&&w(g),p.value=g,C.value?.click()) 
		},oe=j=>{
			const g=String(j||"").trim();g&&(g===ln.Hx?E.value.referenceImage="":w(g).referenceImage="") 
		},le=async j=>{
			const g=URL.createObjectURL(j);try{
				const F=await(async I=>await new Promise((Q,be)=>{
					const Se=new Image;Se.onload=()=>Q(Se),Se.onerror=()=>be(new Error("\u56FE\u7247\u52A0\u8F7D\u5931\u8D25")),Se.src=I 
				}))(g),J=768,re=Math.min(1,J/Math.max(F.width||1,F.height||1)),Ce=Math.max(1,Math.round((F.width||1)*re)),Ee=Math.max(1,Math.round((F.height||1)*re)),fe=document.createElement("canvas");fe.width=Ce,fe.height=Ee;const ne=fe.getContext("2d");if(!ne)throw new Error("\u65E0\u6CD5\u521B\u5EFA Canvas \u4E0A\u4E0B\u6587");return ne.drawImage(F,0,0,Ce,Ee),fe.toDataURL("image/jpeg",.9)}finally{URL.revokeObjectURL(g)}},ce=async j=>{const g=j.target,F=g?.files?.[0];g&&(g.value="");const J=p.value;if(p.value="",F&&J)try{const re=await le(F);if(J===ln.Hx)E.value.referenceImage=re,E.value.referenceImageEnabled=!0,E.value.updatedAt=Date.now();else{const Ce=w(J);Ce.referenceImage=re,Ce.referenceImageEnabled=!0,Ce.updatedAt=Date.now()}}catch(re){console.error("[ImageGenSettings] \u5904\u7406\u53C2\u8003\u56FE\u5931\u8D25:",re),Ie.error(re instanceof Error?re.message:"\u5904\u7406\u53C2\u8003\u56FE\u5931\u8D25")}},H=j=>{if(r.value.promptComposeMode!==j){r.value.promptComposeMode=j,(0,En.saveNovelAiConfig)(r.value);try{console.info(`[ImageGenSettings] \u5DF2\u5207\u6362\u4E3A\u300C${j==="none"?"\u975E\u7ED8\u56FE":j==="natural"?"\u81EA\u7136\u8BED\u8A00":"\u6807\u7B7E"}\u300D\u6A21\u5F0F\uFF08\u4E0D\u5207\u6362\u9884\u8BBE\uFF09`)}catch(g){console.error("[ImageGenSettings] \u5207\u6362\u7ED8\u56FE\u6A21\u5F0F\u5931\u8D25:",g)}}},se=(0,e.computed)(()=>{switch(r.value.apiFormat){case"openai":return r.value.openai;case"gemini":return r.value.gemini;default:return r.value.novelai}}),R=(0,e.computed)(()=>{switch(r.value.apiFormat){case"openai":return"OpenAI\uFF08\u517C\u5BB9\uFF09";case"gemini":return"Gemini\uFF08\u539F\u751F\uFF09";default:return"NovelAI"}}),y=(0,e.computed)(()=>{switch(r.value.apiFormat){case"openai":return"\u4F8B\u5982\uFF1Ahttps://api.openai.com";case"gemini":return"\u4F8B\u5982\uFF1Ahttps://generativelanguage.googleapis.com";default:return"\u4F8B\u5982\uFF1Ahttps://image.novelai.net"}}),M={novelai:"phone_novelai_models",openai:"phone_imagegen_models_openai",gemini:"phone_imagegen_models_gemini"},B=(0,e.ref)(!1),T=(0,e.ref)(""),N=(0,e.ref)(!1),P=(0,e.ref)([]),U=j=>{try{if(j==="novelai")return[];const F=M[j],J=localStorage.getItem(F);return J?(g=JSON.parse(J),Array.isArray(g)?g.map(re=>({id:String(re?.id??"").trim(),name:String(re?.name??"").trim()})).filter(re=>re.id).map(re=>({...re,name:re.name||re.id})):[]):[]}catch{return[]}var g};P.value=U(r.value.apiFormat),(0,e.watch)(()=>r.value.apiFormat,j=>{P.value=U(j),B.value=!1,T.value=""});const h=(0,e.computed)(()=>r.value.apiFormat==="novelai"?"\u5185\u7F6E":P.value.length>0?`\u5728\u7EBF(${P.value.length})`:"\u672A\u83B7\u53D6"),d=(0,e.computed)(()=>r.value.apiFormat==="novelai"?qF:P.value),b=(0,e.computed)(()=>{const j=d.value,g=T.value.trim().toLowerCase();return g?j.filter(F=>(F.name+" "+F.id).toLowerCase().includes(g)):j}),m=(0,e.computed)(()=>{const j=String(se.value.model||"").trim();return j?r.value.apiFormat==="novelai"?(function(F,J){const re=F.find(Ce=>Ce.id===J);return re?re.name:null})(d.value,j)||j:d.value.find(F=>F.id===j)?.name||j:r.value.apiFormat==="novelai"?"\u8BF7\u9009\u62E9\u6A21\u578B":"\u8BF7\u8F93\u5165\u6A21\u578B"}),u=(0,e.computed)({get:()=>{const j=`${r.value.novelai.width}x${r.value.novelai.height}`;return LF.some(g=>`${g.w}x${g.h}`===j)?j:""},set:j=>{const g=String(j||"").trim();if(!g)return;const[F,J]=g.split("x"),re=Number(F),Ce=Number(J);!Number.isFinite(re)||!Number.isFinite(Ce)||re<=0||Ce<=0||(r.value.novelai.width=re,r.value.novelai.height=Ce)}}),G=()=>{B.value=!B.value,B.value&&(T.value="")},q=j=>{const g=String(j||"").trim();g&&(se.value.model=g,B.value=!1,T.value="")};function v(j){const g=[],F=(fe,ne)=>{const I=String(fe??"").trim();if(!I)return;const Q=String(ne??"").trim();g.push({id:I,name:Q||I})},J=fe=>{if(!fe)return;if(typeof fe=="string")return void F(fe,fe);if(typeof fe!="object")return;const ne=fe.id??fe.model??fe.name??fe.identifier??fe.module,I=fe.name??fe.displayName??fe.title??fe.id;F(ne,I)};if(Array.isArray(j))j.forEach(J);else if(j&&typeof j=="object"){if(Array.isArray(j.data))return v(j.data);if(Array.isArray(j.models))return v(j.models);if(Array.isArray(j.modules))return v(j.modules);if(Array.isArray(j.items))return v(j.items);for(const[fe,ne]of Object.entries(j))if(ne&&typeof ne=="object"){const I=ne.id??fe,Q=ne.name??ne.displayName??ne.title??fe;F(I,Q)}else F(fe,fe)}const re=new Map;for(const fe of g)re.has(fe.id)||re.set(fe.id,fe);let Ce=[...re.values()];const Ee=Ce.filter(fe=>(function(ne){const I=String(ne||"").toLowerCase();return I.startsWith("nai-diffusion")||I==="safe-diffusion"||I==="furry-3"||I==="nai-diffusion-furry-3"})(fe.id));return Ee.length>0&&(Ce=Ee),Ce.sort((fe,ne)=>fe.name.localeCompare(ne.name))}const x=(j,g)=>{const F=j.replace(/\/+$/,"");return new RegExp(`/${g}(?:/|$)`).test(F)?F:`${F}/${g}`},f=async()=>{const j=se.value,g=r.value.apiFormat;if(g!=="novelai")if(j.url&&j.key){N.value=!0;try{const F=String(j.key||"").trim(),J={Accept:"application/json"};let re;if(g==="openai")re=(ne=>{const I=ne.replace(/\/+$/,"");if(/\/models$/i.test(I))return I;const Q=/\/chat\/completions$/i.test(I)?I.replace(/\/chat\/completions$/i,""):I;return`${x(Q,"v1")}/models`})(j.url),J.Authorization=`Bearer ${F}`,J["x-api-key"]=F;else if(re=(ne=>{const I=ne.replace(/\/+$/,"");if(/\/models$/i.test(I))return I;const Q=/:generateContent$/i.test(I)?I.replace(/\/models\/[^/]+:generateContent$/i,""):/\/models\/[^/]+$/i.test(I)?I.replace(/\/models\/[^/]+$/i,""):I;return`${x(Q,"v1beta")}/models`})(j.url),re.includes("generativelanguage.googleapis.com"))try{const ne=new URL(re);ne.searchParams.has("key")||ne.searchParams.set("key",F),re=ne.toString()}catch{re+=`${re.includes("?")?"&":"?"}key=${encodeURIComponent(F)}`}else J.Authorization=`Bearer ${F}`,J["x-api-key"]=F;const Ce=await fetch(re,{method:"GET",headers:J});if(!Ce.ok){const ne=await Ce.text().catch(()=>"");throw new Error(ne?`HTTP ${Ce.status}: ${ne}`:`HTTP ${Ce.status}: ${Ce.statusText}`)}let Ee=v(await Ce.json());g==="gemini"&&(Ee=Ee.map(ne=>{const I=String(ne.id||"").replace(/^models\//i,"").trim();return{id:I,name:String(ne.name||"").replace(/^models\//i,"").trim()||I}}).filter(ne=>ne.id));const fe=new Map;for(const ne of Ee)fe.has(ne.id)||fe.set(ne.id,ne);if(Ee=[...fe.values()].sort((ne,I)=>ne.name.localeCompare(I.name)),Ee.length===0)return void Ie.warning("\u672A\u83B7\u53D6\u5230\u53EF\u7528\u6A21\u578B");P.value=Ee,localStorage.setItem(M[g],JSON.stringify(Ee)),Ie.success(`\u6210\u529F\u83B7\u53D6 ${Ee.length} \u4E2A\u6A21\u578B`)}catch(F){console.error("[ImageGenSettings] fetchModels failed:",F),Ie.error(`\u83B7\u53D6\u6A21\u578B\u5931\u8D25: ${F instanceof Error?F.message:"\u672A\u77E5\u9519\u8BEF"}`)}finally{N.value=!1}}else Ie.warning("\u8BF7\u5148\u586B\u5199 URL \u548C Key");else Ie.warning("NovelAI \u5DF2\u5173\u95ED\u5728\u7EBF\u83B7\u53D6\u6A21\u578B\u529F\u80FD\uFF08\u4F7F\u7528\u5185\u7F6E\u6A21\u578B\u5217\u8868\uFF09")},D=()=>{(0,En.saveNovelAiConfig)(r.value),Ie.success("\u7ED8\u56FE\u914D\u7F6E\u5DF2\u4FDD\u5B58")},Y=()=>{const j=r.value.apiFormat,g=r.value.promptComposeMode,F={novelai:{url:r.value.novelai.url,key:r.value.novelai.key,model:r.value.novelai.model},openai:{url:r.value.openai.url,key:r.value.openai.key,model:r.value.openai.model},gemini:{url:r.value.gemini.url,key:r.value.gemini.key,model:r.value.gemini.model}},J=(0,En.getDefaultNovelAiConfig)();J.provider=r.value.provider,J.baibaiEnabled=!1,J.lwbEnabled=!1,J.apiFormat=j,J.promptComposeMode=g,J.novelai.url=F.novelai.url,J.novelai.key=F.novelai.key,J.novelai.model=F.novelai.model,J.openai.url=F.openai.url,J.openai.key=F.openai.key,J.openai.model=F.openai.model,J.gemini.url=F.gemini.url,J.gemini.key=F.gemini.key,J.gemini.model=F.gemini.model,r.value=J,Ie.success("\u5DF2\u6062\u590D\u9ED8\u8BA4\u53C2\u6570\uFF08\u672A\u4FDD\u5B58\uFF09")};
const __npKey="phone_novelai_presets",__npNames=(0,e.ref)([]),__npCur=(0,e.ref)("");
const __npRead=()=>{try{const v=JSON.parse(localStorage.getItem(__npKey)||"{}");return v&&typeof v=="object"?v:{}}catch(__e){return{}}};
const __npRefresh=()=>{__npNames.value=Object.keys(__npRead()).sort()};
__npRefresh();
const __npLoad=__nm=>{const __p=__npRead()[__nm];if(!__p)return;r.value=JSON.parse(JSON.stringify(__p)),(0,En.saveNovelAiConfig)(r.value),__npCur.value=__nm,Ie.success("\u5DF2\u8F09\u5165\u9810\u8A2D\uFF1A"+__nm)};
const __npWrite=__o=>{localStorage.setItem(__npKey,JSON.stringify(__o))};
const __npSaveAs=()=>{const __nm=String(window.prompt("\u9810\u8A2D\u540D\u7A31")||"").trim();if(!__nm)return;const __o=__npRead();__o[__nm]=JSON.parse(JSON.stringify(r.value)),__npWrite(__o),(0,En.saveNovelAiConfig)(r.value),__npCur.value=__nm,__npRefresh(),Ie.success("\u5DF2\u4FDD\u5B58\u9810\u8A2D\u4E26\u751F\u6548\u914D\u7F6E\uFF1A"+__nm)};
const __npUpdate=()=>{const __nm=__npCur.value;if(!__nm)return Ie.error("\u5C1A\u672A\u9078\u64C7\u9810\u8A2D");const __o=__npRead();__o[__nm]=JSON.parse(JSON.stringify(r.value)),__npWrite(__o),(0,En.saveNovelAiConfig)(r.value),__npRefresh(),Ie.success("\u5DF2\u66F4\u65B0\u9810\u8A2D\u4E26\u4FDD\u5B58\u914D\u7F6E\uFF1A"+__nm)};
const __npDelete=()=>{const __nm=__npCur.value;if(!__nm)return Ie.error("\u5C1A\u672A\u9078\u64C7\u9810\u8A2D");if(!window.confirm("\u522A\u9664\u9810\u8A2D\uFF1A"+__nm+"\uFF1F"))return;const __o=__npRead();delete __o[__nm],__npWrite(__o),__npCur.value="",__npRefresh(),Ie.success("\u5DF2\u522A\u9664\u9810\u8A2D\uFF1A"+__nm)};
const __npEvt=__ev=>{const __nm=String(__ev&&__ev.target&&__ev.target.value||"");if(__nm)__npLoad(__nm)};
return(j,g)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",RF,[(0,e.createElementVNode)("div",OF,[(0,e.createElementVNode)("button",{class:"nav-back",onClick:g[0]||(g[0]=F=>j.$emit("back"))},[...g[47]||(g[47]=[(0,e.createElementVNode)("i",{class:"fas fa-chevron-left"},null,-1)])]),g[49]||(g[49]=(0,e.createElementVNode)("span",{class:"nav-title"},"\u7ED8\u56FE\u914D\u7F6E",-1)),(0,e.createElementVNode)("button",{class:"nav-action",title:"\u4EBA\u7269\u63D0\u793A\u8BCD",onClick:S},[...g[48]||(g[48]=[(0,e.createElementVNode)("i",{class:"fas fa-user-pen"},null,-1)])])]),(0,e.createElementVNode)("div",XF,[(0,e.createElementVNode)("div",{class:"nai-preset-group"},[(0,e.createElementVNode)("label",{class:"nai-preset-label"},"\u5DF2\u4FDD\u5B58\u65B9\u6848"),(0,e.createElementVNode)("div",{class:"nai-preset-row"},[(0,e.createElementVNode)("select",{class:"nai-preset-select",value:__npCur.value,onChange:__npEvt},[(0,e.createElementVNode)("option",{value:""},"\u2014 \u9078\u64C7\u65B9\u6848 \u2014"),...__npNames.value.map(__nm=>(0,e.createElementVNode)("option",{value:__nm},__nm,1))]),(0,e.createElementVNode)("button",{class:"nai-preset-btn",type:"button",title:"\u4FDD\u5B58\uFF08\u66F4\u65B0\u7576\u524D\u9810\u8A2D\uFF09",onClick:__npUpdate},[(0,e.createElementVNode)("i",{class:"fas fa-save"})]),(0,e.createElementVNode)("button",{class:"nai-preset-btn",type:"button",title:"\u53E6\u5B58\u70BA\u65B0\u65B9\u6848",onClick:__npSaveAs},[(0,e.createElementVNode)("i",{class:"fas fa-copy"})]),(0,e.createElementVNode)("button",{class:"nai-preset-btn danger",type:"button",title:"\u522A\u9664",onClick:__npDelete},[(0,e.createElementVNode)("i",{class:"fas fa-trash"})])])]),(0,e.createElementVNode)("div",QF,[g[115]||(g[115]=(0,e.createElementVNode)("div",{class:"section-title"},"\u63D0\u793A\u8BCD\u7EC4\u6210\u6A21\u5F0F",-1)),(0,e.createElementVNode)("div",ZF,[(0,e.createElementVNode)("button",{type:"button",class:(0,e.normalizeClass)(["format-btn",{active:r.value.promptComposeMode==="none"}]),onClick:g[1]||(g[1]=F=>H("none"))}," \u975E\u7ED8\u56FE ",2),(0,e.createElementVNode)("button",{type:"button",class:(0,e.normalizeClass)(["format-btn",{active:r.value.promptComposeMode==="tags"}]),onClick:g[2]||(g[2]=F=>H("tags"))}," \u6807\u7B7E ",2),(0,e.createElementVNode)("button",{type:"button",class:(0,e.normalizeClass)(["format-btn",{active:r.value.promptComposeMode==="natural"}]),onClick:g[3]||(g[3]=F=>H("natural"))}," \u81EA\u7136\u8BED\u8A00 ",2)]),(0,e.createElementVNode)("div",{class:"input-hint",style:{"margin-top":"6px","margin-bottom":"18px"}},(0,e.toDisplayString)("none"===r.value.promptComposeMode?"\u672C\u8F6E\u4E0D\u751F\u6210\u56FE\u7247\uFF0C\u4EC5\u5957\u7528\u901A\u7528\u683C\u5F0F\u6307\u5BFC\u3002":"tags"===r.value.promptComposeMode?"\u8BA9 AI \u8F93\u51FA Danbooru \u98CE\u683C\u82F1\u6587\u6807\u7B7E\u3002":"\u8BA9 AI \u8F93\u51FA\u5206\u680F\u4E2D\u6587\u63CF\u8FF0\u53E5\u3002"),1),g[117]||(g[117]=(0,e.createElementVNode)("div",{class:"section-divider-line"},[(0,e.createElementVNode)("span",null,"API \u683C\u5F0F")],-1)),(0,e.createElementVNode)("div",HF,(0,e.toDisplayString)(R.value),1),(0,e.createElementVNode)("div",JF,[(0,e.createElementVNode)("button",{type:"button",class:(0,e.normalizeClass)(["format-btn",{active:r.value.apiFormat==="novelai"}]),onClick:g[4]||(g[4]=F=>r.value.apiFormat="novelai")}," NovelAI ",2),(0,e.createElementVNode)("button",{type:"button",class:(0,e.normalizeClass)(["format-btn",{active:r.value.apiFormat==="openai"}]),onClick:g[5]||(g[5]=F=>r.value.apiFormat="openai")}," OpenAI ",2),(0,e.createElementVNode)("button",{type:"button",class:(0,e.normalizeClass)(["format-btn",{active:r.value.apiFormat==="gemini"}]),onClick:g[6]||(g[6]=F=>r.value.apiFormat="gemini")}," Gemini ",2),(0,e.createElementVNode)("button",{type:"button",class:(0,e.normalizeClass)(["format-btn",{active:r.value.apiFormat==="baibai"}]),onClick:g[140]||(g[140]=F=>{r.value.apiFormat="baibai",(0,En.saveNovelAiConfig)(r.value)})},"柏宝绘",2),(0,e.createElementVNode)("button",{type:"button",class:(0,e.normalizeClass)(["format-btn",{active:r.value.apiFormat==="lwb"}]),onClick:F=>{r.value.apiFormat="lwb",(0,En.saveNovelAiConfig)(r.value)}},"小白X",2)]),r.value.apiFormat==="baibai"?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{key:141},[(0,e.createElementVNode)("label",{class:"input-label"},"柏宝绘后端"),(0,e.createElementVNode)("button",{type:"button",class:(0,e.normalizeClass)(["format-btn",{active:r.value.baibaiEnabled}]),onClick:g[142]||(g[142]=F=>{r.value.baibaiEnabled=!r.value.baibaiEnabled,(0,En.saveNovelAiConfig)(r.value)})},(0,e.toDisplayString)(r.value.baibaiEnabled?"已启用":"已停用"),3)],64)):r.value.apiFormat==="lwb"?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{key:143},[(0,e.createElementVNode)("label",{class:"input-label"},"小白X模块"),(0,e.createElementVNode)("button",{type:"button",class:(0,e.normalizeClass)(["format-btn",{active:r.value.lwbEnabled}]),onClick:F=>{r.value.lwbEnabled=!r.value.lwbEnabled,(0,En.saveNovelAiConfig)(r.value)}},(0,e.toDisplayString)(r.value.lwbEnabled?"已启用":"已停用"),3)],64)):(0,e.createCommentVNode)("v-if",!0),(0,e.createElementVNode)("div",KF,[g[50]||(g[50]=(0,e.createElementVNode)("label",{class:"input-label"},"API URL",-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{"onUpdate:modelValue":g[7]||(g[7]=F=>se.value.url=F),type:"text",class:"input-field",placeholder:y.value},null,8,eN),[[e.vModelText,se.value.url]])]),(0,e.createElementVNode)("div",nN,[g[64]||(g[64]=(0,e.createElementVNode)("label",{class:"input-label"},"API Key",-1)),(0,e.createElementVNode)("div",tN,[(0,e.withDirectives)((0,e.createElementVNode)("input",{"onUpdate:modelValue":g[8]||(g[8]=F=>se.value.key=F),type:t.value?"text":"password",class:"input-field",placeholder:"\u8BF7\u8F93\u5165 API Key"},null,8,aN),[[e.vModelDynamic,se.value.key]]),(0,e.createElementVNode)("button",{class:"toggle-visibility",onClick:g[9]||(g[9]=F=>t.value=!t.value)},[(0,e.createElementVNode)("i",{class:(0,e.normalizeClass)(["fas",t.value?"fa-eye-slash":"fa-eye"])},null,2)])]),(0,e.createElementVNode)("div",rN,[r.value.apiFormat==="novelai"?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{key:0},[g[51]||(g[51]=(0,e.createTextVNode)(" Token \u901A\u5E38\u4EE5 ",-1)),g[52]||(g[52]=(0,e.createElementVNode)("code",null,"pst-",-1)),g[53]||(g[53]=(0,e.createTextVNode)(" \u5F00\u5934\uFF1B\u9700\u8981\u4F7F\u7528\u652F\u6301 CORS \u7684 URL\uFF08\u5EFA\u8BAE\u4EE3\u7406/\u955C\u50CF\uFF09\u3002 ",-1))],64)):r.value.apiFormat==="openai"?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{key:1},[g[54]||(g[54]=(0,e.createTextVNode)(" Key \u901A\u5E38\u4EE5 ",-1)),g[55]||(g[55]=(0,e.createElementVNode)("code",null,"sk-",-1)),g[56]||(g[56]=(0,e.createTextVNode)(" \u5F00\u5934\uFF1B\u5C06\u81EA\u52A8\u8BF7\u6C42 ",-1)),g[57]||(g[57]=(0,e.createElementVNode)("code",null,"/v1/chat/completions",-1)),g[58]||(g[58]=(0,e.createTextVNode)(" \u5E76\u4ECE\u54CD\u5E94\u91CC\u63D0\u53D6\u56FE\u7247\u3002 ",-1))],64)):((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{key:2},[g[59]||(g[59]=(0,e.createTextVNode)(" Google Key \u901A\u5E38\u4EE5 ",-1)),g[60]||(g[60]=(0,e.createElementVNode)("code",null,"AIza",-1)),g[61]||(g[61]=(0,e.createTextVNode)(" \u5F00\u5934\uFF1B\u5C06\u81EA\u52A8\u8BF7\u6C42 ",-1)),g[62]||(g[62]=(0,e.createElementVNode)("code",null,"/v1beta/models/<model>:generateContent",-1)),g[63]||(g[63]=(0,e.createTextVNode)(" \u5E76\u4ECE\u54CD\u5E94\u91CC\u63D0\u53D6\u56FE\u7247\u3002 ",-1))],64))])]),g[118]||(g[118]=(0,e.createElementVNode)("div",{class:"section-divider-line"},[(0,e.createElementVNode)("span",null,"\u6A21\u578B\u4E0E\u53C2\u6570")],-1)),(0,e.createElementVNode)("div",oN,[g[71]||(g[71]=(0,e.createElementVNode)("label",{class:"input-label"},"\u6A21\u578B",-1)),(0,e.createElementVNode)("div",{class:"model-selector",onClick:g[13]||(g[13]=(0,e.withModifiers)(()=>{},["stop"]))},[(0,e.createElementVNode)("div",{class:"model-select-trigger",onClick:G},[(0,e.createElementVNode)("span",iN,(0,e.toDisplayString)(m.value),1),(0,e.createElementVNode)("i",{class:(0,e.normalizeClass)(["fas","fa-chevron-down",{rotate:B.value}])},null,2)]),B.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",sN,[(0,e.withDirectives)((0,e.createElementVNode)("input",{"onUpdate:modelValue":g[10]||(g[10]=F=>T.value=F),class:"model-filter-input",placeholder:(r.value.apiFormat,"\u8F93\u5165\u5173\u952E\u5B57\u7B5B\u9009..."),onClick:g[11]||(g[11]=(0,e.withModifiers)(()=>{},["stop"]))},null,8,lN),[[e.vModelText,T.value]]),(0,e.createElementVNode)("div",cN,[r.value.apiFormat!=="novelai"&&T.value.trim()?((0,e.openBlock)(),(0,e.createElementBlock)("div",{key:0,class:(0,e.normalizeClass)(["model-option",{"is-selected":T.value.trim()===se.value.model}]),onClick:g[12]||(g[12]=F=>q(T.value))},[g[65]||(g[65]=(0,e.createTextVNode)(" \u4F7F\u7528\u8F93\u5165\uFF1A",-1)),(0,e.createElementVNode)("span",AN,(0,e.toDisplayString)(T.value.trim()),1)],2)):(0,e.createCommentVNode)("v-if",!0),((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(b.value,F=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{key:F.id,class:(0,e.normalizeClass)(["model-option",{"is-selected":F.id===se.value.model}]),onClick:J=>{return re=F.id,void q(re);var re}},[(0,e.createTextVNode)((0,e.toDisplayString)(F.name)+" ",1),(0,e.createElementVNode)("span",pN,"("+(0,e.toDisplayString)(F.id)+")",1)],10,dN))),128)),b.value.length===0?((0,e.openBlock)(),(0,e.createElementBlock)("div",CN,[...g[66]||(g[66]=[(0,e.createElementVNode)("i",{class:"fas fa-search"},null,-1),(0,e.createElementVNode)("span",null,"\u6CA1\u6709\u5339\u914D\u7684\u6A21\u578B",-1)])])):(0,e.createCommentVNode)("v-if",!0)])])):(0,e.createCommentVNode)("v-if",!0)]),r.value.apiFormat!=="novelai"?((0,e.openBlock)(),(0,e.createElementBlock)("div",mN,[(0,e.createElementVNode)("button",{class:"fetch-models-btn",disabled:N.value,onClick:f},(0,e.toDisplayString)(N.value?"\u6B63\u5728\u5237\u65B0\u6A21\u578B\u2026":"\u5237\u65B0\u6A21\u578B\u5217\u8868"),9,gN)])):(0,e.createCommentVNode)("v-if",!0),(0,e.createElementVNode)("div",uN,[r.value.apiFormat==="openai"?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{key:0},[g[67]||(g[67]=(0,e.createTextVNode)(" OpenAI\uFF1A\u8BF7\u6C42 ",-1)),g[68]||(g[68]=(0,e.createElementVNode)("code",null,"/v1/chat/completions",-1))],64)):r.value.apiFormat==="gemini"?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{key:1},[g[69]||(g[69]=(0,e.createTextVNode)(" Gemini\uFF1A\u8BF7\u6C42 ",-1)),g[70]||(g[70]=(0,e.createElementVNode)("code",null,"/v1beta/models/<model>:generateContent",-1))],64)):((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{key:2},[(0,e.createTextVNode)(" \u6A21\u578B\u5217\u8868\u6765\u6E90\uFF1A"+(0,e.toDisplayString)(h.value),1)],64))]),r.value.apiFormat!=="novelai"?((0,e.openBlock)(),(0,e.createElementBlock)("div",fN," \u6A21\u578B\u5217\u8868\u6765\u6E90\uFF1A"+(0,e.toDisplayString)(h.value),1)):(0,e.createCommentVNode)("v-if",!0)]),r.value.apiFormat==="openai"?((0,e.openBlock)(),(0,e.createElementBlock)("div",bN,[g[72]||(g[72]=(0,e.createElementVNode)("label",{class:"input-label"},"\u56FE\u7247\u6BD4\u4F8B\uFF08\u53EF\u9009\uFF09",-1)),(0,e.withDirectives)((0,e.createElementVNode)("select",{"onUpdate:modelValue":g[14]||(g[14]=F=>r.value.openai.aspectRatio=F),class:"input-field"},[((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)((0,e.unref)(En.IMAGE_ASPECT_RATIO_OPTIONS),F=>((0,e.openBlock)(),(0,e.createElementBlock)("option",{key:F,value:F},(0,e.toDisplayString)(F==="auto"?"\u81EA\u9002\u5E94\uFF08\u4E0D\u4F20\uFF09":F),9,vN))),128))],512),[[e.vModelSelect,r.value.openai.aspectRatio]]),g[73]||(g[73]=(0,e.createElementVNode)("div",{class:"input-hint",style:{"margin-top":"6px"}}," OpenAI \u517C\u5BB9\u683C\u5F0F\u4E0D\u652F\u6301\u76F4\u63A5\u8BBE\u7F6E\u5BBD\u9AD8\uFF1B\u9009\u62E9\u201C\u81EA\u9002\u5E94\uFF08\u4E0D\u4F20\uFF09\u201D\u5219\u8BF7\u6C42\u4F53\u4E0D\u5305\u542B\u8BE5\u53C2\u6570\u3002 ",-1))])):(0,e.createCommentVNode)("v-if",!0),r.value.apiFormat==="gemini"?((0,e.openBlock)(),(0,e.createElementBlock)("div",xN,[g[74]||(g[74]=(0,e.createElementVNode)("label",{class:"input-label"},"\u56FE\u7247\u6BD4\u4F8B\uFF08\u53EF\u9009\uFF09",-1)),(0,e.withDirectives)((0,e.createElementVNode)("select",{"onUpdate:modelValue":g[15]||(g[15]=F=>r.value.gemini.aspectRatio=F),class:"input-field"},[((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)((0,e.unref)(En.IMAGE_ASPECT_RATIO_OPTIONS),F=>((0,e.openBlock)(),(0,e.createElementBlock)("option",{key:F,value:F},(0,e.toDisplayString)(F==="auto"?"\u81EA\u9002\u5E94\uFF08\u4E0D\u4F20\uFF09":F),9,hN))),128))],512),[[e.vModelSelect,r.value.gemini.aspectRatio]]),g[75]||(g[75]=(0,e.createElementVNode)("div",{class:"input-hint",style:{"margin-top":"6px"}}," Gemini \u539F\u751F\u683C\u5F0F\u4E0D\u652F\u6301\u76F4\u63A5\u8BBE\u7F6E\u5BBD\u9AD8\uFF1B\u9009\u62E9\u201C\u81EA\u9002\u5E94\uFF08\u4E0D\u4F20\uFF09\u201D\u5219\u8BF7\u6C42\u4F53\u4E0D\u5305\u542B\u8BE5\u53C2\u6570\u3002 ",-1))])):(0,e.createCommentVNode)("v-if",!0),r.value.apiFormat==="gemini"?((0,e.openBlock)(),(0,e.createElementBlock)("div",BN,[g[76]||(g[76]=(0,e.createElementVNode)("label",{class:"input-label"},"Gemini Image Size",-1)),(0,e.withDirectives)((0,e.createElementVNode)("select",{"onUpdate:modelValue":g[16]||(g[16]=F=>r.value.gemini.imageSize=F),class:"input-field"},[((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)((0,e.unref)(En.GEMINI_IMAGE_SIZE_OPTIONS),F=>((0,e.openBlock)(),(0,e.createElementBlock)("option",{key:F,value:F},(0,e.toDisplayString)(F==="auto"?"\u81EA\u9002\u5E94\uFF08\u4E0D\u4F20\uFF09":F),9,yN))),128))],512),[[e.vModelSelect,r.value.gemini.imageSize]]),g[77]||(g[77]=(0,e.createElementVNode)("div",{class:"input-hint",style:{"margin-top":"6px"}},[(0,e.createTextVNode)(" \u5BF9\u5E94 "),(0,e.createElementVNode)("code",null,"generationConfig.imageConfig.imageSize"),(0,e.createTextVNode)("\uFF1B\u9009\u62E9\u201C\u81EA\u9002\u5E94\uFF08\u4E0D\u4F20\uFF09\u201D\u5219\u8BF7\u6C42\u4F53\u4E0D\u5305\u542B\u8BE5\u53C2\u6570\u3002 ")],-1))])):(0,e.createCommentVNode)("v-if",!0),r.value.apiFormat==="novelai"?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{key:3},[(0,e.createElementVNode)("div",kN,[g[79]||(g[79]=(0,e.createElementVNode)("label",{class:"input-label"},"\u5206\u8FA8\u7387\u9884\u8BBE",-1)),(0,e.withDirectives)((0,e.createElementVNode)("select",{"onUpdate:modelValue":g[17]||(g[17]=F=>u.value=F),class:"input-field"},[g[78]||(g[78]=(0,e.createElementVNode)("option",{value:""},"\u81EA\u5B9A\u4E49\uFF08\u624B\u52A8\u586B\u5199\u5BBD\u9AD8\uFF09",-1)),((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)((0,e.unref)(kr),F=>((0,e.openBlock)(),(0,e.createElementBlock)("optgroup",{key:F.id,label:F.label},[((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(F.items,J=>((0,e.openBlock)(),(0,e.createElementBlock)("option",{key:`${J.w}x${J.h}`,value:`${J.w}x${J.h}`},(0,e.toDisplayString)(J.label),9,wN))),128))],8,EN))),128))],512),[[e.vModelSelect,u.value]]),g[80]||(g[80]=(0,e.createElementVNode)("div",{class:"input-hint",style:{"margin-top":"6px"}},"\u5BBD\u9AD8\u9700\u4E3A 64 \u7684\u500D\u6570\u3002",-1))]),(0,e.createElementVNode)("div",FN,[(0,e.createElementVNode)("div",NN,[g[81]||(g[81]=(0,e.createElementVNode)("label",{class:"input-label"},"Width\uFF08\u5BBD\u5EA6\uFF09",-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{"onUpdate:modelValue":g[18]||(g[18]=F=>r.value.novelai.width=F),type:"number",class:"input-field",min:"64",step:"64"},null,512),[[e.vModelText,r.value.novelai.width,void 0,{number:!0}]])]),(0,e.createElementVNode)("div",VN,[g[82]||(g[82]=(0,e.createElementVNode)("label",{class:"input-label"},"Height\uFF08\u9AD8\u5EA6\uFF09",-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{"onUpdate:modelValue":g[19]||(g[19]=F=>r.value.novelai.height=F),type:"number",class:"input-field",min:"64",step:"64"},null,512),[[e.vModelText,r.value.novelai.height,void 0,{number:!0}]])])]),(0,e.createElementVNode)("div",DN,[(0,e.createElementVNode)("div",SN,[g[83]||(g[83]=(0,e.createElementVNode)("label",{class:"input-label"},"Steps\uFF08\u6B65\u6570\uFF09",-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{"onUpdate:modelValue":g[20]||(g[20]=F=>r.value.novelai.steps=F),type:"number",class:"input-field",min:"1",max:"60",step:"1"},null,512),[[e.vModelText,r.value.novelai.steps,void 0,{number:!0}]])]),(0,e.createElementVNode)("div",zN,[g[84]||(g[84]=(0,e.createElementVNode)("label",{class:"input-label"},"CFG Scale",-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{"onUpdate:modelValue":g[21]||(g[21]=F=>r.value.novelai.cfg=F),type:"number",class:"input-field",min:"0",max:"30",step:"0.1"},null,512),[[e.vModelText,r.value.novelai.cfg,void 0,{number:!0}]])])]),(0,e.createElementVNode)("div",MN,[(0,e.createElementVNode)("div",IN,[g[85]||(g[85]=(0,e.createElementVNode)("label",{class:"input-label"},"Sampler\uFF08\u91C7\u6837\u5668\uFF09",-1)),(0,e.withDirectives)((0,e.createElementVNode)("select",{"onUpdate:modelValue":g[22]||(g[22]=F=>r.value.novelai.sampler=F),class:"input-field"},[((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)((0,e.unref)(_F),F=>((0,e.openBlock)(),(0,e.createElementBlock)("option",{key:F.id,value:F.id},(0,e.toDisplayString)(F.name)+" ("+(0,e.toDisplayString)(F.id)+")",9,TN))),128))],512),[[e.vModelSelect,r.value.novelai.sampler]])]),(0,e.createElementVNode)("div",jN,[g[86]||(g[86]=(0,e.createElementVNode)("label",{class:"input-label"},"Scheduler\uFF08\u8C03\u5EA6\u5668\uFF09",-1)),(0,e.withDirectives)((0,e.createElementVNode)("select",{"onUpdate:modelValue":g[23]||(g[23]=F=>r.value.novelai.scheduler=F),class:"input-field"},[((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)((0,e.unref)($F),F=>((0,e.openBlock)(),(0,e.createElementBlock)("option",{key:F.id,value:F.id},(0,e.toDisplayString)(F.name)+" ("+(0,e.toDisplayString)(F.id)+")",9,YN))),128))],512),[[e.vModelSelect,r.value.novelai.scheduler]])])]),(0,e.createElementVNode)("div",GN,[g[87]||(g[87]=(0,e.createElementVNode)("label",{class:"input-label"},"Seed\uFF08\u79CD\u5B50\uFF09",-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{"onUpdate:modelValue":g[24]||(g[24]=F=>r.value.novelai.seed=F),type:"number",class:"input-field",placeholder:"-1 \u8868\u793A\u968F\u673A",min:"-1",step:"1"},null,512),[[e.vModelText,r.value.novelai.seed,void 0,{number:!0}]]),g[88]||(g[88]=(0,e.createElementVNode)("div",{class:"input-hint",style:{"margin-top":"6px"}},"-1 \u8868\u793A\u968F\u673A\uFF1B\u56FA\u5B9A seed \u53EF\u590D\u73B0\u3002",-1))])],64)):(0,e.createCommentVNode)("v-if",!0),g[119]||(g[119]=(0,e.createElementVNode)("div",{class:"section-divider-line"},[(0,e.createElementVNode)("span",null,"\u63D0\u793A\u8BCD")],-1)),(0,e.createElementVNode)("div",UN,[g[89]||(g[89]=(0,e.createElementVNode)("label",{class:"input-label"},"Prompt Prefix\uFF08\u63D0\u793A\u8BCD\u524D\u7F00\uFF09",-1)),(0,e.withDirectives)((0,e.createElementVNode)("textarea",{"onUpdate:modelValue":g[25]||(g[25]=F=>se.value.promptPrefix=F),class:"textarea-field",rows:"3",placeholder:"\u4F1A\u81EA\u52A8\u52A0\u5728 prompt \u524D\u9762"},null,512),[[e.vModelText,se.value.promptPrefix]])]),(0,e.createElementVNode)("div",WN,[g[90]||(g[90]=(0,e.createElementVNode)("label",{class:"input-label"},"Prompt Suffix\uFF08\u63D0\u793A\u8BCD\u540E\u7F00\uFF09",-1)),(0,e.withDirectives)((0,e.createElementVNode)("textarea",{"onUpdate:modelValue":g[26]||(g[26]=F=>se.value.promptSuffix=F),class:"textarea-field",rows:"3",placeholder:"\u4F1A\u81EA\u52A8\u52A0\u5728 prompt \u540E\u9762"},null,512),[[e.vModelText,se.value.promptSuffix]])]),r.value.apiFormat==="novelai"?((0,e.openBlock)(),(0,e.createElementBlock)("div",PN,[g[91]||(g[91]=(0,e.createElementVNode)("label",{class:"input-label"},"Negative Prompt\uFF08\u8D1F\u9762\u63D0\u793A\u8BCD\uFF09",-1)),(0,e.withDirectives)((0,e.createElementVNode)("textarea",{"onUpdate:modelValue":g[27]||(g[27]=F=>r.value.novelai.negativePrompt=F),class:"textarea-field",rows:"4",placeholder:"\u8D1F\u9762\u63D0\u793A\u8BCD\uFF08negative prompt\uFF09"},null,512),[[e.vModelText,r.value.novelai.negativePrompt]])])):(0,e.createCommentVNode)("v-if",!0),r.value.apiFormat==="novelai"?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{key:5},[g[112]||(g[112]=(0,e.createElementVNode)("div",{class:"section-divider-line"},[(0,e.createElementVNode)("span",null,"\u9AD8\u7EA7")],-1)),(0,e.createElementVNode)("div",qN,[g[93]||(g[93]=(0,e.createElementVNode)("div",{class:"toggle-label"},[(0,e.createElementVNode)("label",{class:"input-label"},"Quality Toggle\uFF08\u8D28\u91CF\u5F00\u5173\uFF09"),(0,e.createElementVNode)("span",{class:"input-hint"},"\u6253\u5F00\u65F6\u4F1A\u542F\u7528\u6A21\u578B\u9ED8\u8BA4\u7684\u8D28\u91CF\u5F00\u5173")],-1)),(0,e.createElementVNode)("label",_N,[(0,e.withDirectives)((0,e.createElementVNode)("input",{"onUpdate:modelValue":g[28]||(g[28]=F=>r.value.novelai.qualityToggle=F),type:"checkbox"},null,512),[[e.vModelCheckbox,r.value.novelai.qualityToggle]]),g[92]||(g[92]=(0,e.createElementVNode)("span",{class:"toggle-slider"},null,-1))])]),(0,e.createElementVNode)("div",$N,[g[95]||(g[95]=(0,e.createElementVNode)("div",{class:"toggle-label"},[(0,e.createElementVNode)("label",{class:"input-label"},"Auto SMEA"),(0,e.createElementVNode)("span",{class:"input-hint"},"\u81EA\u52A8 SMEA\uFF08\u6548\u679C\u66F4\u9510\u4F46\u66F4\u6162\uFF09")],-1)),(0,e.createElementVNode)("label",LN,[(0,e.withDirectives)((0,e.createElementVNode)("input",{"onUpdate:modelValue":g[29]||(g[29]=F=>r.value.novelai.autoSmea=F),type:"checkbox"},null,512),[[e.vModelCheckbox,r.value.novelai.autoSmea]]),g[94]||(g[94]=(0,e.createElementVNode)("span",{class:"toggle-slider"},null,-1))])]),(0,e.createElementVNode)("div",RN,[g[97]||(g[97]=(0,e.createElementVNode)("div",{class:"toggle-label"},[(0,e.createElementVNode)("label",{class:"input-label"},"Decrisper\uFF08\u52A8\u6001\u9608\u503C\uFF09"),(0,e.createElementVNode)("span",{class:"input-hint"},"\u51CF\u5C11\u9AD8\u5BF9\u6BD4\u5EA6\u533A\u57DF\u7684\u8FC7\u66DD")],-1)),(0,e.createElementVNode)("label",ON,[(0,e.withDirectives)((0,e.createElementVNode)("input",{"onUpdate:modelValue":g[30]||(g[30]=F=>r.value.novelai.decrisper=F),type:"checkbox"},null,512),[[e.vModelCheckbox,r.value.novelai.decrisper]]),g[96]||(g[96]=(0,e.createElementVNode)("span",{class:"toggle-slider"},null,-1))])]),(0,e.createElementVNode)("div",XN,[(0,e.createElementVNode)("div",QN,[g[99]||(g[99]=(0,e.createElementVNode)("div",{class:"toggle-label"},[(0,e.createElementVNode)("label",{class:"input-label"},"SMEA\uFF08\u91C7\u6837\u589E\u5F3A\uFF09"),(0,e.createElementVNode)("span",{class:"input-hint"},"\u63D0\u5347\u7EC6\u8282\u4F46\u66F4\u6162")],-1)),(0,e.createElementVNode)("label",ZN,[(0,e.withDirectives)((0,e.createElementVNode)("input",{"onUpdate:modelValue":g[31]||(g[31]=F=>r.value.novelai.sm=F),type:"checkbox"},null,512),[[e.vModelCheckbox,r.value.novelai.sm]]),g[98]||(g[98]=(0,e.createElementVNode)("span",{class:"toggle-slider"},null,-1))])]),(0,e.createElementVNode)("div",HN,[g[101]||(g[101]=(0,e.createElementVNode)("div",{class:"toggle-label"},[(0,e.createElementVNode)("label",{class:"input-label"},"SMEA Dyn\uFF08\u52A8\u6001\u91C7\u6837\uFF09"),(0,e.createElementVNode)("span",{class:"input-hint"},"\u52A8\u6001\u8C03\u6574\u91C7\u6837\u5F3A\u5EA6")],-1)),(0,e.createElementVNode)("label",JN,[(0,e.withDirectives)((0,e.createElementVNode)("input",{"onUpdate:modelValue":g[32]||(g[32]=F=>r.value.novelai.smDyn=F),type:"checkbox"},null,512),[[e.vModelCheckbox,r.value.novelai.smDyn]]),g[100]||(g[100]=(0,e.createElementVNode)("span",{class:"toggle-slider"},null,-1))])])]),(0,e.createElementVNode)("div",KN,[g[103]||(g[103]=(0,e.createElementVNode)("div",{class:"toggle-label"},[(0,e.createElementVNode)("label",{class:"input-label"},"Variety Boost\uFF08\u591A\u6837\u6027\u589E\u5F3A\uFF09"),(0,e.createElementVNode)("span",{class:"input-hint"},"\u589E\u52A0\u751F\u6210\u7ED3\u679C\u7684\u591A\u6837\u6027")],-1)),(0,e.createElementVNode)("label",eV,[(0,e.withDirectives)((0,e.createElementVNode)("input",{"onUpdate:modelValue":g[33]||(g[33]=F=>r.value.novelai.varietyBoost=F),type:"checkbox"},null,512),[[e.vModelCheckbox,r.value.novelai.varietyBoost]]),g[102]||(g[102]=(0,e.createElementVNode)("span",{class:"toggle-slider"},null,-1))])]),(0,e.createElementVNode)("div",nV,[g[105]||(g[105]=(0,e.createElementVNode)("div",{class:"toggle-label"},[(0,e.createElementVNode)("label",{class:"input-label"},"\u89D2\u8272\u53C2\u8003\u56FE\uFF08Character Reference\uFF09"),(0,e.createElementVNode)("span",{class:"input-hint"},' \u4EC5 v4.5 \u6A21\u578B\u53EF\u7528\uFF1B\u9700\u5728\u53F3\u4E0A\u89D2"\u4EBA\u7269\u63D0\u793A\u8BCD"\u4E2D\u4E3A\u89D2\u8272\u5F00\u542F\u53C2\u8003\u56FE\u5E76\u4E0A\u4F20\u56FE\u7247\u624D\u4F1A\u751F\u6548\u3002 ')],-1)),(0,e.createElementVNode)("label",tV,[(0,e.withDirectives)((0,e.createElementVNode)("input",{"onUpdate:modelValue":g[34]||(g[34]=F=>r.value.novelai.characterReferenceEnabled=F),type:"checkbox",disabled:!n.value},null,8,aV),[[e.vModelCheckbox,r.value.novelai.characterReferenceEnabled]]),g[104]||(g[104]=(0,e.createElementVNode)("span",{class:"toggle-slider"},null,-1))])]),(0,e.createElementVNode)("div",rV,[g[107]||(g[107]=(0,e.createElementVNode)("div",{class:"toggle-label"},[(0,e.createElementVNode)("label",{class:"input-label"},"Style Aware\uFF08\u98CE\u683C\u611F\u77E5\uFF09"),(0,e.createElementVNode)("span",{class:"input-hint"},"\u5F00\u542F\u540E\u53C2\u8003\u56FE\u4F1A\u540C\u65F6\u5F71\u54CD\u89D2\u8272\u5916\u89C2\u548C\u753B\u98CE")],-1)),(0,e.createElementVNode)("label",oV,[(0,e.withDirectives)((0,e.createElementVNode)("input",{"onUpdate:modelValue":g[35]||(g[35]=F=>r.value.novelai.characterReferenceStyleAware=F),type:"checkbox",disabled:!n.value||!r.value.novelai.characterReferenceEnabled},null,8,iV),[[e.vModelCheckbox,r.value.novelai.characterReferenceStyleAware]]),g[106]||(g[106]=(0,e.createElementVNode)("span",{class:"toggle-slider"},null,-1))])]),(0,e.createElementVNode)("div",sV,[(0,e.createElementVNode)("div",lV,[g[108]||(g[108]=(0,e.createElementVNode)("label",{class:"input-label"},"Fidelity\uFF08\u53C2\u8003\u5F3A\u5EA6\uFF09",-1)),(0,e.createElementVNode)("span",cV,(0,e.toDisplayString)(r.value.novelai.characterReferenceFidelity.toFixed(2)),1)]),(0,e.withDirectives)((0,e.createElementVNode)("input",{"onUpdate:modelValue":g[36]||(g[36]=F=>r.value.novelai.characterReferenceFidelity=F),type:"range",class:"slider-input",min:"0",max:"1",step:"0.01",disabled:!n.value||!r.value.novelai.characterReferenceEnabled},null,8,AV),[[e.vModelText,r.value.novelai.characterReferenceFidelity,void 0,{number:!0}]])]),(0,e.createElementVNode)("div",dV,[(0,e.createElementVNode)("div",pV,[g[110]||(g[110]=(0,e.createElementVNode)("label",{class:"input-label"},"UC Preset\uFF08\u8D1F\u9762\u9884\u8BBE\uFF09",-1)),(0,e.withDirectives)((0,e.createElementVNode)("select",{"onUpdate:modelValue":g[37]||(g[37]=F=>r.value.novelai.ucPreset=F),class:"input-field"},[...g[109]||(g[109]=[(0,e.createElementVNode)("option",{value:0},"0",-1),(0,e.createElementVNode)("option",{value:1},"1",-1),(0,e.createElementVNode)("option",{value:2},"2",-1),(0,e.createElementVNode)("option",{value:3},"3",-1)])],512),[[e.vModelSelect,r.value.novelai.ucPreset,void 0,{number:!0}]])]),(0,e.createElementVNode)("div",CV,[g[111]||(g[111]=(0,e.createElementVNode)("label",{class:"input-label"},"CFG Rescale\uFF08CFG \u7F29\u653E\uFF09",-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{"onUpdate:modelValue":g[38]||(g[38]=F=>r.value.novelai.cfgRescale=F),type:"number",class:"input-field",min:"0",max:"1",step:"0.01"},null,512),[[e.vModelText,r.value.novelai.cfgRescale,void 0,{number:!0}]])])])],64)):(0,e.createCommentVNode)("v-if",!0),(0,e.createElementVNode)("button",{class:"save-btn",onClick:D},[...g[113]||(g[113]=[(0,e.createElementVNode)("i",{class:"fas fa-save"},null,-1),(0,e.createElementVNode)("span",null,"\u4FDD\u5B58\u914D\u7F6E",-1)])]),(0,e.createElementVNode)("button",{class:"reset-btn",onClick:Y},[...g[114]||(g[114]=[(0,e.createElementVNode)("i",{class:"fas fa-rotate-left"},null,-1),(0,e.createElementVNode)("span",null,"\u6062\u590D\u9ED8\u8BA4\u53C2\u6570\uFF08\u4FDD\u7559 URL/Key\uFF09",-1)])])]),g[120]||(g[120]=(0,e.createElementVNode)("div",{class:"api-note"},[(0,e.createElementVNode)("i",{class:"fas fa-info-circle"}),(0,e.createElementVNode)("span",null,"\u914D\u7F6E\u5C06\u4FDD\u5B58\u5230\u672C\u5730\u5B58\u50A8\u3002\u6CE8\u610F\uFF1AAPI URL \u9700\u8981\u652F\u6301\u8DE8\u57DF\uFF08CORS\uFF09\uFF0C\u5426\u5219\u6D4F\u89C8\u5668\u4F1A\u62E6\u622A\u8BF7\u6C42\u3002")],-1))]),(0,e.createCommentVNode)(" \u4EBA\u7269\u63D0\u793A\u8BCD\u7BA1\u7406 "),(0,e.createVNode)(e.Transition,{name:"modal-fade"},{default:(0,e.withCtx)(()=>[o.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",{key:0,class:"char-prompt-overlay",onClick:Z},[(0,e.createElementVNode)("div",{class:"char-prompt-modal",onClick:g[46]||(g[46]=(0,e.withModifiers)(()=>{},["stop"]))},[(0,e.createElementVNode)("div",{class:"char-prompt-header"},[g[122]||(g[122]=(0,e.createElementVNode)("div",{class:"char-prompt-title"},"\u4EBA\u7269\u63D0\u793A\u8BCD",-1)),(0,e.createElementVNode)("button",{class:"char-prompt-close",onClick:Z},[...g[121]||(g[121]=[(0,e.createElementVNode)("i",{class:"fas fa-times"},null,-1)])])]),(0,e.createElementVNode)("div",mV,[l.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",gV,(0,e.toDisplayString)(l.value),1)):(0,e.createCommentVNode)("v-if",!0),(0,e.createCommentVNode)(" \u7528\u6237\u8BBE\u7F6E\u5361\u7247 "),(0,e.createElementVNode)("div",uV,[(0,e.createElementVNode)("button",{type:"button",class:"char-prompt-card-header",onClick:g[39]||(g[39]=F=>te((0,e.unref)(ln.Hx)))},[O.value?((0,e.openBlock)(),(0,e.createElementBlock)("img",{key:0,class:"char-prompt-avatar user-avatar",src:O.value,alt:""},null,8,fV)):((0,e.openBlock)(),(0,e.createElementBlock)("div",bV,[...g[123]||(g[123]=[(0,e.createElementVNode)("i",{class:"fas fa-user-circle"},null,-1)])])),(0,e.createElementVNode)("div",vV,(0,e.toDisplayString)($.value)+"\uFF08\u7528\u6237\uFF09",1),(0,e.createElementVNode)("div",xV,[E.value.traitsOverrideEnabled?((0,e.openBlock)(),(0,e.createElementBlock)("i",hV)):(0,e.createCommentVNode)("v-if",!0),E.value.referenceImageEnabled&&E.value.referenceImage?((0,e.openBlock)(),(0,e.createElementBlock)("i",BV)):(0,e.createCommentVNode)("v-if",!0)]),(0,e.createElementVNode)("i",{class:(0,e.normalizeClass)(["fas","fa-chevron-down",{rotate:i.value===(0,e.unref)(ln.Hx)}])},null,2)]),i.value===(0,e.unref)(ln.Hx)?((0,e.openBlock)(),(0,e.createElementBlock)("div",yV,[(0,e.createElementVNode)("div",kV,[g[125]||(g[125]=(0,e.createElementVNode)("div",{class:"toggle-label"},[(0,e.createElementVNode)("label",{class:"input-label"},"\u66FF\u6362\u5916\u89C2"),(0,e.createElementVNode)("span",{class:"input-hint"},"\u542F\u7528\u540E\u5C06\u4F7F\u7528\u8FD9\u91CC\u4FDD\u5B58\u7684\u5916\u89C2\uFF0C\u5FFD\u7565 AI \u751F\u6210\u7684\u63CF\u8FF0")],-1)),(0,e.createElementVNode)("label",EV,[(0,e.withDirectives)((0,e.createElementVNode)("input",{"onUpdate:modelValue":g[40]||(g[40]=F=>E.value.traitsOverrideEnabled=F),type:"checkbox"},null,512),[[e.vModelCheckbox,E.value.traitsOverrideEnabled]]),g[124]||(g[124]=(0,e.createElementVNode)("span",{class:"toggle-slider"},null,-1))])]),(0,e.createElementVNode)("div",wV,[g[126]||(g[126]=(0,e.createElementVNode)("label",{class:"input-label"},"\u6807\u7B7E\u5916\u89C2\uFF08\u7528\u4E8E\u6807\u7B7E\u6A21\u5F0F\uFF09",-1)),(0,e.withDirectives)((0,e.createElementVNode)("textarea",{"onUpdate:modelValue":g[41]||(g[41]=F=>E.value.traitsTags=F),class:"textarea-field",rows:"3",placeholder:"\u9017\u53F7\u5206\u9694\u6216\u6362\u884C\uFF0C\u4F8B\u5982\uFF1Along hair, black hair, blue eyes"},null,512),[[e.vModelText,E.value.traitsTags]])]),(0,e.createElementVNode)("div",FV,[g[127]||(g[127]=(0,e.createElementVNode)("label",{class:"input-label"},"\u81EA\u7136\u8BED\u8A00\u5916\u89C2\uFF08\u7528\u4E8E\u81EA\u7136\u8BED\u8A00\u6A21\u5F0F\uFF09",-1)),(0,e.withDirectives)((0,e.createElementVNode)("textarea",{"onUpdate:modelValue":g[42]||(g[42]=F=>E.value.traitsNatural=F),class:"textarea-field",rows:"3",placeholder:"\u4F8B\u5982\uFF1A\u9ED1\u8272\u957F\u53D1\u3001\u9F50\u5218\u6D77\u3001\u84DD\u8272\u773C\u775B\uFF0C\u6210\u5E74\u7CBE\u7075\u5C11\u5973"},null,512),[[e.vModelText,E.value.traitsNatural]])]),(0,e.createElementVNode)("div",NV,[g[129]||(g[129]=(0,e.createElementVNode)("div",{class:"toggle-label"},[(0,e.createElementVNode)("label",{class:"input-label"},"\u89D2\u8272\u53C2\u8003\u56FE"),(0,e.createElementVNode)("span",{class:"input-hint"},"\u542F\u7528\u540E\u751F\u56FE\u65F6\u4F1A\u628A\u53C2\u8003\u56FE\u4E00\u5E76\u53D1\u7ED9\u7ED8\u56FE API")],-1)),(0,e.createElementVNode)("label",VV,[(0,e.withDirectives)((0,e.createElementVNode)("input",{"onUpdate:modelValue":g[43]||(g[43]=F=>E.value.referenceImageEnabled=F),type:"checkbox"},null,512),[[e.vModelCheckbox,E.value.referenceImageEnabled]]),g[128]||(g[128]=(0,e.createElementVNode)("span",{class:"toggle-slider"},null,-1))])]),(0,e.createElementVNode)("div",DV,[(0,e.createElementVNode)("div",SV,[E.value.referenceImage?((0,e.openBlock)(),(0,e.createElementBlock)("img",{key:0,src:E.value.referenceImage,class:"char-prompt-ref-img"},null,8,zV)):((0,e.openBlock)(),(0,e.createElementBlock)("div",MV,[...g[130]||(g[130]=[(0,e.createElementVNode)("i",{class:"fas fa-image"},null,-1),(0,e.createElementVNode)("span",null,"\u672A\u4E0A\u4F20",-1)])]))]),(0,e.createElementVNode)("div",IV,[(0,e.createElementVNode)("button",{type:"button",class:"char-prompt-mini-btn",onClick:g[44]||(g[44]=F=>K((0,e.unref)(ln.Hx)))}," \u4E0A\u4F20 "),(0,e.createElementVNode)("button",{type:"button",class:"char-prompt-mini-btn danger",disabled:!E.value.referenceImage,onClick:g[45]||(g[45]=F=>oe((0,e.unref)(ln.Hx)))}," \u6E05\u9664 ",8,TV)])])])):(0,e.createCommentVNode)("v-if",!0)]),s.value.length===0?((0,e.openBlock)(),(0,e.createElementBlock)("div",jV,[...g[131]||(g[131]=[(0,e.createElementVNode)("i",{class:"fas fa-user"},null,-1),(0,e.createElementVNode)("span",null,"\u89D2\u8272\u53D8\u91CF\u4E2D\u6682\u65E0\u4EBA\u7269\u5217\u8868\uFF08phone_data.characters \u4E3A\u7A7A\uFF09",-1)])])):(0,e.createCommentVNode)("v-if",!0),((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(s.value,F=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{key:F.name,class:"char-prompt-card"},[(0,e.createElementVNode)("button",{type:"button",class:"char-prompt-card-header",onClick:J=>te(F.name)},[F.avatar?((0,e.openBlock)(),(0,e.createElementBlock)("img",{key:0,src:F.avatar,class:"char-prompt-avatar"},null,8,GV)):((0,e.openBlock)(),(0,e.createElementBlock)("div",UV,[...g[132]||(g[132]=[(0,e.createElementVNode)("i",{class:"fas fa-user"},null,-1)])])),(0,e.createElementVNode)("div",WV,(0,e.toDisplayString)(F.name),1),(0,e.createElementVNode)("div",PV,[A.value.byName[F.name]?.traitsOverrideEnabled?((0,e.openBlock)(),(0,e.createElementBlock)("i",qV)):(0,e.createCommentVNode)("v-if",!0),A.value.byName[F.name]?.referenceImageEnabled&&A.value.byName[F.name]?.referenceImage?((0,e.openBlock)(),(0,e.createElementBlock)("i",_V)):(0,e.createCommentVNode)("v-if",!0)]),(0,e.createElementVNode)("i",{class:(0,e.normalizeClass)(["fas","fa-chevron-down",{rotate:i.value===F.name}])},null,2)],8,YV),i.value===F.name?((0,e.openBlock)(),(0,e.createElementBlock)("div",$V,[(0,e.createElementVNode)("div",LV,[g[134]||(g[134]=(0,e.createElementVNode)("div",{class:"toggle-label"},[(0,e.createElementVNode)("label",{class:"input-label"},"\u66FF\u6362\u5916\u89C2"),(0,e.createElementVNode)("span",{class:"input-hint"},"\u542F\u7528\u540E\u5C06\u4F7F\u7528\u8FD9\u91CC\u4FDD\u5B58\u7684\u5916\u89C2\uFF0C\u5FFD\u7565 AI \u751F\u6210\u7684\u63CF\u8FF0")],-1)),(0,e.createElementVNode)("label",RV,[(0,e.withDirectives)((0,e.createElementVNode)("input",{"onUpdate:modelValue":J=>A.value.byName[F.name].traitsOverrideEnabled=J,type:"checkbox"},null,8,OV),[[e.vModelCheckbox,A.value.byName[F.name].traitsOverrideEnabled]]),g[133]||(g[133]=(0,e.createElementVNode)("span",{class:"toggle-slider"},null,-1))])]),(0,e.createElementVNode)("div",XV,[g[135]||(g[135]=(0,e.createElementVNode)("label",{class:"input-label"},"\u6807\u7B7E\u5916\u89C2\uFF08\u7528\u4E8E\u6807\u7B7E\u6A21\u5F0F\uFF09",-1)),(0,e.withDirectives)((0,e.createElementVNode)("textarea",{"onUpdate:modelValue":J=>A.value.byName[F.name].traitsTags=J,class:"textarea-field",rows:"3",placeholder:"\u9017\u53F7\u5206\u9694\u6216\u6362\u884C\uFF0C\u4F8B\u5982\uFF1Along hair, black hair, blue eyes"},null,8,QV),[[e.vModelText,A.value.byName[F.name].traitsTags]])]),(0,e.createElementVNode)("div",ZV,[g[136]||(g[136]=(0,e.createElementVNode)("label",{class:"input-label"},"\u81EA\u7136\u8BED\u8A00\u5916\u89C2\uFF08\u7528\u4E8E\u81EA\u7136\u8BED\u8A00\u6A21\u5F0F\uFF09",-1)),(0,e.withDirectives)((0,e.createElementVNode)("textarea",{"onUpdate:modelValue":J=>A.value.byName[F.name].traitsNatural=J,class:"textarea-field",rows:"3",placeholder:"\u4F8B\u5982\uFF1A\u9ED1\u8272\u957F\u53D1\u3001\u9F50\u5218\u6D77\u3001\u84DD\u8272\u773C\u775B\uFF0C\u6210\u5E74\u7CBE\u7075\u5C11\u5973"},null,8,HV),[[e.vModelText,A.value.byName[F.name].traitsNatural]])]),(0,e.createElementVNode)("div",JV,[g[138]||(g[138]=(0,e.createElementVNode)("div",{class:"toggle-label"},[(0,e.createElementVNode)("label",{class:"input-label"},"\u89D2\u8272\u53C2\u8003\u56FE"),(0,e.createElementVNode)("span",{class:"input-hint"},"\u542F\u7528\u540E\u751F\u56FE\u65F6\u4F1A\u628A\u53C2\u8003\u56FE\u4E00\u5E76\u53D1\u7ED9\u7ED8\u56FE API\uFF08\u4E0D\u540C API \u65B9\u5F0F\u4E0D\u540C\uFF09\u3002")],-1)),(0,e.createElementVNode)("label",KV,[(0,e.withDirectives)((0,e.createElementVNode)("input",{"onUpdate:modelValue":J=>A.value.byName[F.name].referenceImageEnabled=J,type:"checkbox"},null,8,e7),[[e.vModelCheckbox,A.value.byName[F.name].referenceImageEnabled]]),g[137]||(g[137]=(0,e.createElementVNode)("span",{class:"toggle-slider"},null,-1))])]),(0,e.createElementVNode)("div",n7,[(0,e.createElementVNode)("div",t7,[A.value.byName[F.name].referenceImage?((0,e.openBlock)(),(0,e.createElementBlock)("img",{key:0,src:A.value.byName[F.name].referenceImage,class:"char-prompt-ref-img"},null,8,a7)):((0,e.openBlock)(),(0,e.createElementBlock)("div",r7,[...g[139]||(g[139]=[(0,e.createElementVNode)("i",{class:"fas fa-image"},null,-1),(0,e.createElementVNode)("span",null,"\u672A\u4E0A\u4F20",-1)])]))]),(0,e.createElementVNode)("div",o7,[(0,e.createElementVNode)("button",{type:"button",class:"char-prompt-mini-btn",onClick:J=>K(F.name)}," \u4E0A\u4F20 ",8,i7),(0,e.createElementVNode)("button",{type:"button",class:"char-prompt-mini-btn danger",disabled:!A.value.byName[F.name].referenceImage,onClick:J=>oe(F.name)}," \u6E05\u9664 ",8,s7)])])])):(0,e.createCommentVNode)("v-if",!0)]))),128)),(0,e.createElementVNode)("input",{ref_key:"characterRefFileInput",ref:C,type:"file",accept:"image/*",style:{display:"none"},onChange:ce},null,544)]),(0,e.createElementVNode)("div",l7,[(0,e.createElementVNode)("button",{class:"char-prompt-btn ghost",disabled:c.value,onClick:Z}," \u5173\u95ED ",8,c7),(0,e.createElementVNode)("button",{class:"char-prompt-btn primary",disabled:c.value,onClick:X},(0,e.toDisplayString)(c.value?"\u4FDD\u5B58\u4E2D\u2026":"\u4FDD\u5B58"),9,A7)])])])):(0,e.createCommentVNode)("v-if",!0)]),_:1})]))}});Fe(5587);const p7=(0,Ye.A)(d7,[["__scopeId","data-v-ad0d583a"]]),C7={class:"preset-modal-title"},m7={class:"preset-modal-actions"},g7=["disabled"],u7=(0,e.defineComponent)({__name:"PresetNameModal",props:{visible:{type:Boolean},mode:{},initialName:{}},emits:["update:visible","confirm"],setup(a,{emit:r}){const t=a,n=r,o=(0,e.ref)(""),s=(0,e.ref)(null);(0,e.watch)(()=>t.visible,c=>{c&&(o.value=t.initialName||"",(0,e.nextTick)(()=>{s.value?.focus()}))});const i=()=>{n("update:visible",!1)},l=()=>{const c=o.value.trim();c&&(n("confirm",c),n("update:visible",!1))};return(c,A)=>a.visible?((0,e.openBlock)(),(0,e.createElementBlock)("div",{key:0,class:"preset-modal-overlay",onClick:i},[(0,e.createElementVNode)("div",{class:"preset-modal",onClick:A[1]||(A[1]=(0,e.withModifiers)(()=>{},["stop"]))},[(0,e.createElementVNode)("div",C7,(0,e.toDisplayString)(a.mode==="create"?"\u65B0\u5EFA\u9884\u8BBE":"\u91CD\u547D\u540D\u9884\u8BBE"),1),(0,e.withDirectives)((0,e.createElementVNode)("input",{ref_key:"inputRef",ref:s,"onUpdate:modelValue":A[0]||(A[0]=p=>o.value=p),class:"preset-modal-input",placeholder:"\u8BF7\u8F93\u5165\u9884\u8BBE\u540D\u79F0",onKeyup:(0,e.withKeys)(l,["enter"])},null,544),[[e.vModelText,o.value]]),(0,e.createElementVNode)("div",m7,[(0,e.createElementVNode)("button",{class:"preset-modal-btn cancel",onClick:i},"\u53D6\u6D88"),(0,e.createElementVNode)("button",{class:"preset-modal-btn confirm",onClick:l,disabled:!o.value.trim()},"\u786E\u5B9A",8,g7)])])])):(0,e.createCommentVNode)("v-if",!0)}});Fe(1399);const Er=(0,Ye.A)(u7,[["__scopeId","data-v-f9ae494c"]]);var wr=Fe(5130);const Fr="phone_presets";function St(){return document}const f7=()=>[{id:"char-description",name:"\u89D2\u8272\u63CF\u8FF0",role:"system",content:"",fixed:!0,placeholder:"\u6B64\u5904\u5C06\u81EA\u52A8\u586B\u5145\u9152\u9986\u89D2\u8272\u5361\u63CF\u8FF0"},{id:"persona-description",name:"\u7528\u6237\u8BBE\u5B9A",role:"system",content:"",fixed:!0,placeholder:"\u6B64\u5904\u5C06\u81EA\u52A8\u586B\u5145\u9152\u9986\u7528\u6237\u8BBE\u5B9A\u63CF\u8FF0"},{id:"worldbook-before",name:"\u524D\u7F6E\u4E16\u754C\u4E66",role:"system",content:"",fixed:!0,placeholder:"\u6B64\u5904\u5C06\u81EA\u52A8\u586B\u5145\u524D\u7F6E\u4E16\u754C\u4E66\u5185\u5BB9"},{id:"history",name:"\u5BF9\u8BDD\u5386\u53F2",role:"system",content:"",fixed:!0,placeholder:"\u6B64\u5904\u5C06\u81EA\u52A8\u586B\u5145\u5BF9\u8BDD\u5386\u53F2"},{id:"worldbook-after",name:"\u540E\u7F6E\u4E16\u754C\u4E66",role:"system",content:"",fixed:!0,placeholder:"\u6B64\u5904\u5C06\u81EA\u52A8\u586B\u5145\u540E\u7F6E\u4E16\u754C\u4E66\u5185\u5BB9"},{id:"character",name:"\u89D2\u8272\u6307\u5BFC",role:"system",content:"",fixed:!0,placeholder:"\u6B64\u5904\u5C06\u81EA\u52A8\u586B\u5145\u89D2\u8272\u6307\u5BFC\u5185\u5BB9"},{id:"format",name:"\u683C\u5F0F\u6307\u5BFC",role:"system",content:"",fixed:!0,placeholder:"\u6B64\u5904\u5C06\u81EA\u52A8\u586B\u5145\u683C\u5F0F\u6307\u5BFC\u5185\u5BB9"},{id:"input",name:"\u7528\u6237\u8F93\u5165",role:"user",content:"",fixed:!0,placeholder:"\u6B64\u5904\u5C06\u81EA\u52A8\u586B\u5145\u7528\u6237\u8F93\u5165"}],vn=(0,e.ref)([]),rn=(0,e.ref)(null),hn=(0,e.ref)([{id:"char-description",name:"\u89D2\u8272\u63CF\u8FF0",role:"system",content:"",fixed:!0,placeholder:"\u6B64\u5904\u5C06\u81EA\u52A8\u586B\u5145\u9152\u9986\u89D2\u8272\u5361\u63CF\u8FF0"},{id:"persona-description",name:"\u7528\u6237\u8BBE\u5B9A",role:"system",content:"",fixed:!0,placeholder:"\u6B64\u5904\u5C06\u81EA\u52A8\u586B\u5145\u9152\u9986\u7528\u6237\u8BBE\u5B9A\u63CF\u8FF0"},{id:"worldbook-before",name:"\u524D\u7F6E\u4E16\u754C\u4E66",role:"system",content:"",fixed:!0,placeholder:"\u6B64\u5904\u5C06\u81EA\u52A8\u586B\u5145\u524D\u7F6E\u4E16\u754C\u4E66\u5185\u5BB9"},{id:"history",name:"\u5BF9\u8BDD\u5386\u53F2",role:"system",content:"",fixed:!0,placeholder:"\u6B64\u5904\u5C06\u81EA\u52A8\u586B\u5145\u5BF9\u8BDD\u5386\u53F2"},{id:"worldbook-after",name:"\u540E\u7F6E\u4E16\u754C\u4E66",role:"system",content:"",fixed:!0,placeholder:"\u6B64\u5904\u5C06\u81EA\u52A8\u586B\u5145\u540E\u7F6E\u4E16\u754C\u4E66\u5185\u5BB9"},{id:"character",name:"\u89D2\u8272\u6307\u5BFC",role:"system",content:"",fixed:!0,placeholder:"\u6B64\u5904\u5C06\u81EA\u52A8\u586B\u5145\u89D2\u8272\u6307\u5BFC\u5185\u5BB9"},{id:"format",name:"\u683C\u5F0F\u6307\u5BFC",role:"system",content:"",fixed:!0,placeholder:"\u6B64\u5904\u5C06\u81EA\u52A8\u586B\u5145\u683C\u5F0F\u6307\u5BFC\u5185\u5BB9"},{id:"input",name:"\u7528\u6237\u8F93\u5165",role:"user",content:"",fixed:!0,placeholder:"\u6B64\u5904\u5C06\u81EA\u52A8\u586B\u5145\u7528\u6237\u8F93\u5165"}]),Bt=(0,e.ref)(!1),ga=(0,e.ref)(""),ua=(0,e.ref)(!1),zt=(0,e.ref)("create");let Nr=!1;const b7=new Set(["builtin_default","builtin_drawing_tags","builtin_drawing_natural"]);function Qn(a){return!!a&&b7.has(a)}const v7=[{id:"builtin_default",name:"\u9ED8\u8BA4\u9884\u8BBE",data:wr}];function Mt(){const a=new Map(vn.value.map(n=>[n.id,n])),r=[...v7.map(n=>a.get(n.id)||(function(o){const s=typeof o.data.exportedAt=="number"?o.data.exportedAt:Date.now();return{id:o.id,name:o.name||o.data.name||o.id,blocks:(i=o.data.blocks,JSON.parse(JSON.stringify(i))),createdAt:s,updatedAt:s};var i})(n)),...vn.value.filter(n=>!Qn(n.id))],t=r.length!==vn.value.length||r.some((n,o)=>vn.value[o]?.id!==n.id);return vn.value=r,t}function Vr(){const a=(0,e.computed)(()=>rn.value&&vn.value.find(c=>c.id===rn.value)||null),r=(0,e.ref)({draggingIndex:-1,dragOverIndex:-1,touchStartY:0,touchCurrentY:0,isTouchDragging:!1}),t=()=>{const c=vn.value.filter(A=>!Qn(A.id)).map(A=>({id:A.id,name:A.name,blocks:A.blocks,createdAt:A.createdAt,updatedAt:A.updatedAt}));localStorage.setItem(Fr,JSON.stringify({presets:c,activePresetId:rn.value}))},n=c=>{if(Nr&&!c?.force)return;Nr=!0;const A=localStorage.getItem(Fr);if(A)try{const p=JSON.parse(A);vn.value=Array.isArray(p.presets)?p.presets:[];const C=p.activePresetId||null;if(rn.value=C==="builtin_drawing_tags"||C==="builtin_drawing_natural"?"builtin_default":C,Mt()&&t(),rn.value){const E=vn.value.find($=>$.id===rn.value);E&&(hn.value=JSON.parse(JSON.stringify(E.blocks)))}}catch{vn.value=[],rn.value=null,Mt()}else Mt()},o=()=>{ga.value="",zt.value="create",ua.value=!0};let s=null,i=null,l=-1;return n(),{presetList:vn,activePresetId:rn,presetBlocks:hn,showPresetDropdown:Bt,presetNameInput:ga,showPresetNameModal:ua,presetModalMode:zt,activePreset:a,isBuiltinPresetId:Qn,dragState:r,savePresetsToStorage:t,loadPresetsFromStorage:n,togglePresetDropdown:()=>{Bt.value=!Bt.value},selectPreset:c=>{rn.value=c.id,hn.value=JSON.parse(JSON.stringify(c.blocks)),Bt.value=!1,t()},openCreatePresetModal:o,openRenamePresetModal:()=>{a.value&&(Qn(a.value.id)?Ie.warning("\u5185\u7F6E\u9ED8\u8BA4\u9884\u8BBE\u4E0D\u53EF\u91CD\u547D\u540D"):(ga.value=a.value.name,zt.value="rename",ua.value=!0))},handlePresetNameConfirm:(c,A)=>{if(zt.value==="create"){const p={id:`preset_${Date.now()}`,name:c,blocks:JSON.parse(JSON.stringify(hn.value)),createdAt:Date.now(),updatedAt:Date.now()};vn.value.push(p),rn.value=p.id}else{if(Qn(rn.value))return void Ie.warning("\u5185\u7F6E\u9ED8\u8BA4\u9884\u8BBE\u4E0D\u53EF\u91CD\u547D\u540D");const p=vn.value.find(C=>C.id===rn.value);p&&(p.name=c,p.updatedAt=Date.now())}t()},updateCurrentPreset:()=>{if(!rn.value)return void o();if(Qn(rn.value))return Ie.info("\u5185\u7F6E\u9ED8\u8BA4\u9884\u8BBE\u4E0D\u53EF\u76F4\u63A5\u8986\u76D6\uFF0C\u8BF7\u53E6\u5B58\u4E3A\u65B0\u9884\u8BBE"),void o();const c=vn.value.find(A=>A.id===rn.value);c&&(c.blocks=JSON.parse(JSON.stringify(hn.value)),c.updatedAt=Date.now(),t(),Ie.success("\u9884\u8BBE\u5DF2\u66F4\u65B0"))},deleteCurrentPreset:async()=>{if(!rn.value)return void Ie.warning("\u8BF7\u5148\u9009\u62E9\u4E00\u4E2A\u9884\u8BBE");if(Qn(rn.value))return void Ie.warning("\u5185\u7F6E\u9ED8\u8BA4\u9884\u8BBE\u4E0D\u53EF\u5220\u9664");if(!await Ie.confirm("\u786E\u5B9A\u8981\u5220\u9664\u5F53\u524D\u9884\u8BBE\u5417\uFF1F"))return;const c=vn.value.findIndex(A=>A.id===rn.value);c!==-1&&(vn.value.splice(c,1),rn.value=null,hn.value=[{id:"char-description",name:"\u89D2\u8272\u63CF\u8FF0",role:"system",content:"",fixed:!0,placeholder:"\u6B64\u5904\u5C06\u81EA\u52A8\u586B\u5145\u9152\u9986\u89D2\u8272\u5361\u63CF\u8FF0"},{id:"persona-description",name:"\u7528\u6237\u8BBE\u5B9A",role:"system",content:"",fixed:!0,placeholder:"\u6B64\u5904\u5C06\u81EA\u52A8\u586B\u5145\u9152\u9986\u7528\u6237\u8BBE\u5B9A\u63CF\u8FF0"},{id:"worldbook-before",name:"\u524D\u7F6E\u4E16\u754C\u4E66",role:"system",content:"",fixed:!0,placeholder:"\u6B64\u5904\u5C06\u81EA\u52A8\u586B\u5145\u524D\u7F6E\u4E16\u754C\u4E66\u5185\u5BB9"},{id:"history",name:"\u5BF9\u8BDD\u5386\u53F2",role:"system",content:"",fixed:!0,placeholder:"\u6B64\u5904\u5C06\u81EA\u52A8\u586B\u5145\u5BF9\u8BDD\u5386\u53F2"},{id:"worldbook-after",name:"\u540E\u7F6E\u4E16\u754C\u4E66",role:"system",content:"",fixed:!0,placeholder:"\u6B64\u5904\u5C06\u81EA\u52A8\u586B\u5145\u540E\u7F6E\u4E16\u754C\u4E66\u5185\u5BB9"},{id:"character",name:"\u89D2\u8272\u6307\u5BFC",role:"system",content:"",fixed:!0,placeholder:"\u6B64\u5904\u5C06\u81EA\u52A8\u586B\u5145\u89D2\u8272\u6307\u5BFC\u5185\u5BB9"},{id:"format",name:"\u683C\u5F0F\u6307\u5BFC",role:"system",content:"",fixed:!0,placeholder:"\u6B64\u5904\u5C06\u81EA\u52A8\u586B\u5145\u683C\u5F0F\u6307\u5BFC\u5185\u5BB9"},{id:"input",name:"\u7528\u6237\u8F93\u5165",role:"user",content:"",fixed:!0,placeholder:"\u6B64\u5904\u5C06\u81EA\u52A8\u586B\u5145\u7528\u6237\u8F93\u5165"}],t())},resetToDefault:()=>{Mt();const c=vn.value.find(A=>A.id==="builtin_default");c?(rn.value=c.id,hn.value=JSON.parse(JSON.stringify(c.blocks))):(hn.value=JSON.parse(JSON.stringify(wr.blocks)),rn.value=null),Bt.value=!1,t()},exportPreset:()=>{if(!a.value)return void Ie.warning("\u8BF7\u5148\u9009\u62E9\u4E00\u4E2A\u9884\u8BBE");const c={name:a.value.name,blocks:a.value.blocks,exportedAt:Date.now(),version:"preset-only-1.0"},A=new Blob([JSON.stringify(c,null,2)],{type:"application/json"}),p=URL.createObjectURL(A),C=St(),E=C.createElement("a");E.href=p,E.download=`preset_${a.value.name}_${Date.now()}.json`,C.body.appendChild(E),E.click(),C.body.removeChild(E),URL.revokeObjectURL(p)},importPreset:c=>{const A=St().createElement("input");A.type="file",A.accept=".json",A.onchange=async p=>{const C=p.target.files?.[0];if(C)try{const E=await C.text(),$=JSON.parse(E);if(!$.blocks||!Array.isArray($.blocks))throw new Error("\u65E0\u6548\u7684\u9884\u8BBE\u6587\u4EF6\u683C\u5F0F");const O=(S=>{const Z=[{id:"char-description",name:"\u89D2\u8272\u63CF\u8FF0",role:"system",content:"",fixed:!0,placeholder:"\u6B64\u5904\u5C06\u81EA\u52A8\u586B\u5145\u9152\u9986\u89D2\u8272\u5361\u63CF\u8FF0"},{id:"persona-description",name:"\u7528\u6237\u8BBE\u5B9A",role:"system",content:"",fixed:!0,placeholder:"\u6B64\u5904\u5C06\u81EA\u52A8\u586B\u5145\u9152\u9986\u7528\u6237\u8BBE\u5B9A\u63CF\u8FF0"},{id:"worldbook-before",name:"\u524D\u7F6E\u4E16\u754C\u4E66",role:"system",content:"",fixed:!0,placeholder:"\u6B64\u5904\u5C06\u81EA\u52A8\u586B\u5145\u524D\u7F6E\u4E16\u754C\u4E66\u5185\u5BB9"},{id:"history",name:"\u5BF9\u8BDD\u5386\u53F2",role:"system",content:"",fixed:!0,placeholder:"\u6B64\u5904\u5C06\u81EA\u52A8\u586B\u5145\u5BF9\u8BDD\u5386\u53F2"},{id:"worldbook-after",name:"\u540E\u7F6E\u4E16\u754C\u4E66",role:"system",content:"",fixed:!0,placeholder:"\u6B64\u5904\u5C06\u81EA\u52A8\u586B\u5145\u540E\u7F6E\u4E16\u754C\u4E66\u5185\u5BB9"},{id:"character",name:"\u89D2\u8272\u6307\u5BFC",role:"system",content:"",fixed:!0,placeholder:"\u6B64\u5904\u5C06\u81EA\u52A8\u586B\u5145\u89D2\u8272\u6307\u5BFC\u5185\u5BB9"},{id:"format",name:"\u683C\u5F0F\u6307\u5BFC",role:"system",content:"",fixed:!0,placeholder:"\u6B64\u5904\u5C06\u81EA\u52A8\u586B\u5145\u683C\u5F0F\u6307\u5BFC\u5185\u5BB9"},{id:"input",name:"\u7528\u6237\u8F93\u5165",role:"user",content:"",fixed:!0,placeholder:"\u6B64\u5904\u5C06\u81EA\u52A8\u586B\u5145\u7528\u6237\u8F93\u5165"}],te=new Set(S.map(K=>K.id)),X=Z.filter(K=>K.fixed&&!te.has(K.id));return X.length===0?S:[...X,...S]})($.blocks),w={id:`preset_${Date.now()}`,name:$.name||`\u5BFC\u5165\u7684\u9884\u8BBE ${new Date().toLocaleDateString()}`,blocks:O,createdAt:Date.now(),updatedAt:Date.now()};vn.value.push(w),rn.value=w.id,hn.value=JSON.parse(JSON.stringify(w.blocks)),syncDraftsFromPreset(w),t(),c&&c(),Ie.success(`\u6210\u529F\u5BFC\u5165\u9884\u8BBE: ${w.name}`)}catch(E){console.error("\u5BFC\u5165\u9884\u8BBE\u5931\u8D25:",E),Ie.error(`\u5BFC\u5165\u5931\u8D25: ${E instanceof Error?E.message:"\u672A\u77E5\u9519\u8BEF"}`)}},A.click()},addPromptBlock:()=>{const c={id:`custom_${Date.now()}`,name:"\u65B0\u63D0\u793A\u8BCD",role:"system",content:"",fixed:!1};hn.value.push(c)},deleteBlock:c=>{hn.value[c].fixed||hn.value.splice(c,1)},moveBlock:(c,A)=>{const p=c+A;if(p>=0&&p<hn.value.length){const C=hn.value;[C[c],C[p]]=[C[p],C[c]]}},getDefaultBlocks:f7,handleDragStart:(c,A)=>{r.value.draggingIndex=A,c.dataTransfer&&(c.dataTransfer.effectAllowed="move",c.dataTransfer.setData("text/plain",A.toString()))},handleDragEnd:()=>{r.value.draggingIndex=-1,r.value.dragOverIndex=-1},handleDragOver:c=>{c.preventDefault(),c.dataTransfer&&(c.dataTransfer.dropEffect="move")},handleDragEnter:(c,A)=>{c.preventDefault(),r.value.draggingIndex!==A&&(r.value.dragOverIndex=A)},handleDragLeave:()=>{},handleDrop:(c,A)=>{c.preventDefault();const p=r.value.draggingIndex;if(p!==-1&&p!==A){const C=hn.value,[E]=C.splice(p,1);C.splice(A,0,E)}r.value.draggingIndex=-1,r.value.dragOverIndex=-1},handleTouchStart:(c,A)=>{const p=c.currentTarget,C=c.touches[0],E=p.ownerDocument||St(),$=p.querySelector(".block-drag");if($){const O=$.getBoundingClientRect();C.clientX>=O.left&&C.clientX<=O.right&&C.clientY>=O.top&&C.clientY<=O.bottom&&(c.preventDefault(),l=A,r.value.draggingIndex=A,r.value.touchStartY=C.clientY,r.value.isTouchDragging=!0,s=p,i=p.cloneNode(!0),i.style.position="fixed",i.style.left=`${p.getBoundingClientRect().left}px`,i.style.top=C.clientY-30+"px",i.style.width=`${p.offsetWidth}px`,i.style.opacity="0.8",i.style.zIndex="9999",i.style.pointerEvents="none",i.style.transform="scale(1.02)",i.style.boxShadow="0 8px 32px rgba(0, 0, 0, 0.2)",E.body.appendChild(i))}},handleTouchMove:c=>{if(!r.value.isTouchDragging||!i)return;c.preventDefault();const A=c.touches[0];r.value.touchCurrentY=A.clientY;const p=i.ownerDocument||St();i.style.top=A.clientY-30+"px";const C=p.elementsFromPoint(A.clientX,A.clientY).find(E=>E.classList.contains("preset-block")&&E!==i);if(C){const E=p.querySelectorAll(".preset-block"),$=Array.from(E).indexOf(C);$!==-1&&$!==l&&(r.value.dragOverIndex=$)}},handleTouchEnd:()=>{if(!r.value.isTouchDragging)return;const c=l,A=r.value.dragOverIndex;if(c!==-1&&A!==-1&&c!==A){const p=hn.value,[C]=p.splice(c,1);p.splice(A,0,C)}i&&i.parentNode&&i.parentNode.removeChild(i),i=null,s=null,l=-1,r.value.draggingIndex=-1,r.value.dragOverIndex=-1,r.value.isTouchDragging=!1},getRoleClass:c=>({"role-system":c==="system","role-assistant":c==="assistant","role-user":c==="user"}),getRoleIcon:c=>({system:"fas fa-cog",assistant:"fas fa-robot",user:"fas fa-user"})[c]||"fas fa-comment",getRoleName:c=>({system:"\u7CFB\u7EDF",assistant:"AI",user:"\u7528\u6237"})[c]||c}}const x7={class:"preset-settings"},h7={class:"detail-page"},B7={class:"nav-bar"},y7={class:"nav-actions"},k7={class:"detail-content preset-content"},E7={class:"preset-toolbar"},w7={class:"preset-select-text"},F7={key:0,class:"preset-dropdown"},N7={key:0,class:"preset-dropdown-divider"},V7=["onClick"],D7={class:"preset-dropdown-name"},S7={key:0,class:"preset-dropdown-builtin"},z7={key:1,class:"preset-dropdown-empty"},M7={class:"preset-actions"},I7=["disabled"],T7=["disabled"],j7=["disabled"],Y7={class:"preset-list"},G7=["onDragstart","onDragover","onDragenter","onDrop","onTouchstart"],U7={class:"block-header"},W7=["onUpdate:modelValue"],P7=["onUpdate:modelValue"],q7=["onClick"],_7={class:"block-name"},$7={class:"block-role"},L7=["onUpdate:modelValue"],R7={key:1,class:"block-content-fixed"},O7=(0,e.defineComponent)({__name:"PresetSettings",emits:["back","openAutoFill"],setup(a,{emit:r}){const t=r,{presetList:n,activePresetId:o,presetBlocks:s,showPresetDropdown:i,presetNameInput:l,showPresetNameModal:c,presetModalMode:A,activePreset:p,dragState:C,savePresetsToStorage:E,loadPresetsFromStorage:$,togglePresetDropdown:O,selectPreset:w,openCreatePresetModal:S,openRenamePresetModal:Z,handlePresetNameConfirm:te,updateCurrentPreset:X,deleteCurrentPreset:K,resetToDefault:oe,exportPreset:le,importPreset:ce,addPromptBlock:H,deleteBlock:se,handleDragStart:R,handleDragEnd:y,handleDragOver:M,handleDragEnter:B,handleDragLeave:T,handleDrop:N,handleTouchStart:P,handleTouchMove:U,handleTouchEnd:h,getRoleClass:d,getRoleIcon:b,getRoleName:m,isBuiltinPresetId:u}=Vr(),G=()=>{t("back")},q=()=>{ce()},v=x=>{(x.composedPath?.()??[]).some(f=>f?.closest?.(".preset-selector"))||(i.value=!1)};return(0,e.onMounted)(()=>{$(),an().addEventListener("click",v)}),(0,e.onUnmounted)(()=>{an().removeEventListener("click",v)}),(x,f)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",x7,[(0,e.createElementVNode)("div",h7,[(0,e.createElementVNode)("div",B7,[(0,e.createElementVNode)("div",{class:"nav-left"},[(0,e.createElementVNode)("button",{class:"nav-back",onClick:G},[...f[15]||(f[15]=[(0,e.createElementVNode)("i",{class:"fas fa-chevron-left"},null,-1)])])]),f[18]||(f[18]=(0,e.createElementVNode)("span",{class:"nav-title"},"\u9884\u8BBE\u914D\u7F6E",-1)),(0,e.createElementVNode)("div",y7,[(0,e.createElementVNode)("button",{class:"nav-btn",onClick:f[0]||(f[0]=D=>x.$emit("openAutoFill")),title:"\u81EA\u52A8\u586B\u5145\u7BA1\u7406"},[...f[16]||(f[16]=[(0,e.createElementVNode)("i",{class:"fas fa-magic"},null,-1)])]),(0,e.createElementVNode)("button",{class:"nav-btn",onClick:f[1]||(f[1]=(...D)=>(0,e.unref)(H)&&(0,e.unref)(H)(...D)),title:"\u6DFB\u52A0\u63D0\u793A\u8BCD\u5757"},[...f[17]||(f[17]=[(0,e.createElementVNode)("i",{class:"fas fa-plus"},null,-1)])])])]),(0,e.createElementVNode)("div",k7,[(0,e.createCommentVNode)(" \u9884\u8BBE\u7BA1\u7406\u5DE5\u5177\u680F "),(0,e.createElementVNode)("div",E7,[(0,e.createCommentVNode)(" \u7B2C\u4E00\u884C\uFF1A\u9884\u8BBE\u9009\u62E9\u4E0B\u62C9\u6846 "),(0,e.createElementVNode)("div",{class:"preset-selector",onClick:f[4]||(f[4]=(0,e.withModifiers)(()=>{},["stop"]))},[(0,e.createElementVNode)("div",{class:"preset-select-trigger",onClick:f[2]||(f[2]=(...D)=>(0,e.unref)(O)&&(0,e.unref)(O)(...D))},[(0,e.createElementVNode)("span",w7,(0,e.toDisplayString)((0,e.unref)(p)?.name||"\u672A\u9009\u62E9\u9884\u8BBE"),1),(0,e.createElementVNode)("i",{class:(0,e.normalizeClass)(["fas","fa-chevron-down",{rotate:(0,e.unref)(i)}])},null,2)]),(0,e.unref)(i)?((0,e.openBlock)(),(0,e.createElementBlock)("div",F7,[(0,e.createElementVNode)("div",{class:"preset-dropdown-item default",onClick:f[3]||(f[3]=(...D)=>(0,e.unref)(oe)&&(0,e.unref)(oe)(...D))},[...f[19]||(f[19]=[(0,e.createElementVNode)("i",{class:"fas fa-undo"},null,-1),(0,e.createElementVNode)("span",null,"\u9ED8\u8BA4\u914D\u7F6E",-1)])]),(0,e.unref)(n).length>0?((0,e.openBlock)(),(0,e.createElementBlock)("div",N7)):(0,e.createCommentVNode)("v-if",!0),((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)((0,e.unref)(n),D=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{key:D.id,class:(0,e.normalizeClass)(["preset-dropdown-item",{"is-active":D.id===(0,e.unref)(o)}]),onClick:Y=>(j=>{w(j)})(D)},[f[20]||(f[20]=(0,e.createElementVNode)("i",{class:"fas fa-file-alt"},null,-1)),(0,e.createElementVNode)("span",D7,(0,e.toDisplayString)(D.name),1),(0,e.unref)(u)(D.id)?((0,e.openBlock)(),(0,e.createElementBlock)("span",S7,"\u5185\u7F6E")):(0,e.createCommentVNode)("v-if",!0)],10,V7))),128)),(0,e.unref)(n).length===0?((0,e.openBlock)(),(0,e.createElementBlock)("div",z7," \u6682\u65E0\u4FDD\u5B58\u7684\u9884\u8BBE ")):(0,e.createCommentVNode)("v-if",!0)])):(0,e.createCommentVNode)("v-if",!0)]),(0,e.createCommentVNode)(" \u7B2C\u4E8C\u884C\uFF1A\u64CD\u4F5C\u6309\u94AE "),(0,e.createElementVNode)("div",M7,[(0,e.createElementVNode)("button",{class:"preset-action-btn",onClick:f[5]||(f[5]=(...D)=>(0,e.unref)(S)&&(0,e.unref)(S)(...D)),title:"\u65B0\u5EFA\u9884\u8BBE"},[...f[21]||(f[21]=[(0,e.createElementVNode)("i",{class:"fas fa-plus"},null,-1)])]),(0,e.createElementVNode)("button",{class:"preset-action-btn",onClick:f[6]||(f[6]=(...D)=>(0,e.unref)(X)&&(0,e.unref)(X)(...D)),title:"\u4FDD\u5B58\u66F4\u65B0"},[...f[22]||(f[22]=[(0,e.createElementVNode)("i",{class:"fas fa-save"},null,-1)])]),(0,e.createElementVNode)("button",{class:"preset-action-btn",onClick:f[7]||(f[7]=(...D)=>(0,e.unref)(Z)&&(0,e.unref)(Z)(...D)),disabled:!(0,e.unref)(o)||(0,e.unref)(u)((0,e.unref)(o)),title:"\u91CD\u547D\u540D"},[...f[23]||(f[23]=[(0,e.createElementVNode)("i",{class:"fas fa-edit"},null,-1)])],8,I7),(0,e.createElementVNode)("button",{class:"preset-action-btn danger",onClick:f[8]||(f[8]=(...D)=>(0,e.unref)(K)&&(0,e.unref)(K)(...D)),disabled:!(0,e.unref)(o)||(0,e.unref)(u)((0,e.unref)(o)),title:"\u5220\u9664"},[...f[24]||(f[24]=[(0,e.createElementVNode)("i",{class:"fas fa-trash"},null,-1)])],8,T7),f[27]||(f[27]=(0,e.createElementVNode)("div",{class:"preset-action-divider"},null,-1)),(0,e.createElementVNode)("button",{class:"preset-action-btn",onClick:q,title:"\u5BFC\u5165"},[...f[25]||(f[25]=[(0,e.createElementVNode)("i",{class:"fas fa-file-import"},null,-1)])]),(0,e.createElementVNode)("button",{class:"preset-action-btn",onClick:f[9]||(f[9]=(...D)=>(0,e.unref)(le)&&(0,e.unref)(le)(...D)),disabled:!(0,e.unref)(o),title:"\u5BFC\u51FA"},[...f[26]||(f[26]=[(0,e.createElementVNode)("i",{class:"fas fa-file-export"},null,-1)])],8,j7)])]),(0,e.createCommentVNode)(" \u9884\u8BBE\u540D\u79F0\u5F39\u7A97 "),(0,e.createVNode)(Er,{visible:(0,e.unref)(c),"onUpdate:visible":f[10]||(f[10]=D=>(0,e.isRef)(c)?c.value=D:null),mode:(0,e.unref)(A),"initial-name":(0,e.unref)(l),onConfirm:(0,e.unref)(te)},null,8,["visible","mode","initial-name","onConfirm"]),(0,e.createElementVNode)("div",Y7,[((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)((0,e.unref)(s),(D,Y)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{key:D.id,class:(0,e.normalizeClass)(["preset-block",{"is-fixed":D.fixed,"is-dragging":(0,e.unref)(C).draggingIndex===Y,"drag-over":(0,e.unref)(C).dragOverIndex===Y}]),draggable:!0,onDragstart:j=>(0,e.unref)(R)(j,Y),onDragend:f[11]||(f[11]=(...j)=>(0,e.unref)(y)&&(0,e.unref)(y)(...j)),onDragover:j=>(0,e.unref)(M)(j,Y),onDragenter:j=>(0,e.unref)(B)(j,Y),onDragleave:f[12]||(f[12]=(...j)=>(0,e.unref)(T)&&(0,e.unref)(T)(...j)),onDrop:j=>(0,e.unref)(N)(j,Y),onTouchstart:j=>(0,e.unref)(P)(j,Y),onTouchmove:f[13]||(f[13]=(...j)=>(0,e.unref)(U)&&(0,e.unref)(U)(...j)),onTouchend:f[14]||(f[14]=(...j)=>(0,e.unref)(h)&&(0,e.unref)(h)(...j))},[(0,e.createElementVNode)("div",U7,[f[30]||(f[30]=(0,e.createElementVNode)("div",{class:"block-drag"},[(0,e.createElementVNode)("i",{class:"fas fa-grip-vertical"})],-1)),(0,e.createElementVNode)("div",{class:(0,e.normalizeClass)(["block-icon",(0,e.unref)(d)(D.role)])},[(0,e.createElementVNode)("i",{class:(0,e.normalizeClass)((0,e.unref)(b)(D.role))},null,2)],2),D.fixed?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{key:1},[(0,e.createElementVNode)("div",_7,(0,e.toDisplayString)(D.name),1),(0,e.createElementVNode)("div",$7,(0,e.toDisplayString)((0,e.unref)(m)(D.role)),1)],64)):((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{key:0},[(0,e.withDirectives)((0,e.createElementVNode)("input",{"onUpdate:modelValue":j=>D.name=j,class:"block-name-input",placeholder:"\u63D0\u793A\u8BCD\u540D\u79F0"},null,8,W7),[[e.vModelText,D.name]]),(0,e.withDirectives)((0,e.createElementVNode)("select",{"onUpdate:modelValue":j=>D.role=j,class:"role-select"},[...f[28]||(f[28]=[(0,e.createElementVNode)("option",{value:"system"},"\u7CFB\u7EDF",-1),(0,e.createElementVNode)("option",{value:"assistant"},"AI",-1),(0,e.createElementVNode)("option",{value:"user"},"\u7528\u6237",-1)])],8,P7),[[e.vModelSelect,D.role]]),(0,e.createElementVNode)("button",{class:"block-action-btn delete",onClick:j=>(0,e.unref)(se)(Y)},[...f[29]||(f[29]=[(0,e.createElementVNode)("i",{class:"fas fa-trash"},null,-1)])],8,q7)],64))]),D.fixed?((0,e.openBlock)(),(0,e.createElementBlock)("div",R7,[f[31]||(f[31]=(0,e.createElementVNode)("i",{class:"fas fa-lock"},null,-1)),(0,e.createElementVNode)("span",null,(0,e.toDisplayString)(D.placeholder),1)])):(0,e.withDirectives)(((0,e.openBlock)(),(0,e.createElementBlock)("textarea",{key:0,"onUpdate:modelValue":j=>D.content=j,class:"block-content",placeholder:"\u8F93\u5165\u63D0\u793A\u8BCD\u5185\u5BB9...",rows:"3"},null,8,L7)),[[e.vModelText,D.content]])],42,G7))),128))])])])]))}});Fe(1406);const X7=(0,Ye.A)(O7,[["__scopeId","data-v-0ec200de"]]);var fa=Fe(1243);const Q7={class:"autofill-preview-container"},Z7={key:0,class:"loading-state"},H7={class:"error-state"},J7={class:"empty-state"},K7={class:"hint-text"},e9={class:"entries-list"},n9=["onClick"],t9={class:"entry-status"},a9={class:"entry-info"},r9={class:"entry-name"},o9={key:0,class:"entry-character"},i9={key:1,class:"entry-page"},s9={key:0,class:"entry-conditions"},l9={key:0,class:"condition-item"},c9={class:"condition-value"},A9={key:0,class:"condition-current"},d9={key:1,class:"condition-item"},p9={class:"condition-value"},C9={class:"entry-content"},m9=(0,e.defineComponent)({__name:"AutoFillPreview",props:{type:{},iconColor:{default:"#8FB8ED"},emptyIcon:{default:"fa-book"},emptyText:{default:"\u6682\u65E0\u4E16\u754C\u4E66\u6761\u76EE"},hintText:{default:"\u8BF7\u5728\u4E16\u754C\u4E66\u4E2D\u6DFB\u52A0\u5E26\u6709\u76F8\u5E94\u6807\u7B7E\u7684\u6761\u76EE"}},setup(a){const r=a,t=(0,e.ref)(!0),n=(0,e.ref)(null),o=(0,e.ref)([]);function s(c){const A=(0,fa.hM)(c);if(A)return{type:A.type,variablePath:A.variablePath,range:A.range};const p=(0,fa.zC)(c);if(p)return{type:"character",characterName:p.characterName,variablePath:p.variablePath,range:p.range};const C=(0,fa.x1)(c);return C?{type:"page",pageName:C.pageName,variablePath:C.variablePath,range:C.range}:null}function i(c,A){if(!c.variablePath)return{isActive:!0};const p=Te().get(A,c.variablePath);if(console.info(`[AutoFillPreview] \u68C0\u67E5\u53D8\u91CF: ${c.variablePath}, \u503C: ${p}, \u7C7B\u578B: ${typeof p}, \u8303\u56F4: ${c.range}`),p==null)return{isActive:!1,currentValue:void 0};if(!c.range)return{isActive:!0,currentValue:p};const C=typeof p=="number"?p:parseFloat(String(p));if(!isNaN(C)){const E=(function($,O){const w=O.match(/^(-?\d+(?:\.\d+)?)\s*-\s*(-?\d+(?:\.\d+)?)$/);if(w){const[,Z,te]=w;return $>=parseFloat(Z)&&$<=parseFloat(te)}const S=O.match(/^(>=?|<=?|=)\s*(-?\d+(?:\.\d+)?)$/);if(S){const[,Z,te]=S,X=parseFloat(te);switch(Z){case">":return $>X;case">=":return $>=X;case"<":return $<X;case"<=":return $<=X;case"=":return $===X}}return!0})(C,c.range);return console.info(`[AutoFillPreview] \u8303\u56F4\u68C0\u67E5\u7ED3\u679C: ${E}, \u6570\u503C: ${C}`),{isActive:E,currentValue:p}}return{isActive:!0,currentValue:p}}async function l(){t.value=!0,n.value=null,o.value=[];try{let c={};try{const C=getLastMessageId();if(C>=0){const E=getVariables({type:"message",message_id:C})||{},$=getVariables({type:"chat"})||{},O=getVariables({type:"character"})||{},w=getVariables({type:"global"})||{};c={...E,message:E,chat:$,character:O,global:w},console.info(`[AutoFillPreview] \u4ECE\u697C\u5C42 ${C} \u8BFB\u53D6\u53D8\u91CF\uFF08\u5E76\u9644\u52A0 chat/character/global \u53D8\u91CF\uFF09`)}}catch(C){console.warn("\u83B7\u53D6\u697C\u5C42\u53D8\u91CF\u5931\u8D25:",C)}const A=getCharWorldbookNames("current"),p=[];if(A.primary&&p.push(A.primary),p.push(...A.additional),p.length===0)return void(t.value=!1);for(const C of p)try{const E=await getWorldbook(C);for(const $ of E){const O=s($.name);if(!O||r.type==="before"&&O.type!=="before"||r.type==="after"&&O.type!=="after"||r.type==="character"&&O.type!=="character"||r.type==="page"&&O.type!=="page")continue;const{isActive:w,currentValue:S}=i({variablePath:O.variablePath,range:O.range},c);o.value.push({name:$.name,content:$.content,enabled:$.enabled,variablePath:O.variablePath,range:O.range,characterName:O.characterName,pageName:O.pageName,currentValue:S,isActive:w,expanded:!1})}}catch(E){console.warn(`\u8BFB\u53D6\u4E16\u754C\u4E66 "${C}" \u5931\u8D25:`,E)}o.value.sort((C,E)=>C.isActive===E.isActive?0:C.isActive?-1:1)}catch(c){console.error("\u52A0\u8F7D\u4E16\u754C\u4E66\u6761\u76EE\u5931\u8D25:",c),n.value="\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u6216\u6743\u9650"}finally{t.value=!1}}return(0,e.watch)(()=>r.type,()=>{l()}),(0,e.onMounted)(()=>{l()}),(c,A)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",Q7,[(0,e.createCommentVNode)(" \u52A0\u8F7D\u72B6\u6001 "),t.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",Z7,[...A[0]||(A[0]=[(0,e.createElementVNode)("i",{class:"fas fa-spinner fa-spin"},null,-1),(0,e.createElementVNode)("span",null,"\u52A0\u8F7D\u4E2D...",-1)])])):n.value?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{key:1},[(0,e.createCommentVNode)(" \u9519\u8BEF\u72B6\u6001 "),(0,e.createElementVNode)("div",H7,[A[1]||(A[1]=(0,e.createElementVNode)("i",{class:"fas fa-exclamation-triangle"},null,-1)),(0,e.createElementVNode)("span",null,(0,e.toDisplayString)(n.value),1),(0,e.createElementVNode)("button",{class:"retry-btn",onClick:l},"\u91CD\u8BD5")])],2112)):o.value.length===0?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{key:2},[(0,e.createCommentVNode)(" \u7A7A\u72B6\u6001 "),(0,e.createElementVNode)("div",J7,[(0,e.createElementVNode)("i",{class:(0,e.normalizeClass)(["fas",a.emptyIcon]),style:(0,e.normalizeStyle)({color:a.iconColor})},null,6),(0,e.createElementVNode)("p",null,(0,e.toDisplayString)(a.emptyText),1),(0,e.createElementVNode)("p",K7,(0,e.toDisplayString)(a.hintText),1)])],2112)):((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{key:3},[(0,e.createCommentVNode)(" \u6761\u76EE\u5217\u8868 "),(0,e.createElementVNode)("div",e9,[((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(o.value,(p,C)=>{return(0,e.openBlock)(),(0,e.createElementBlock)("div",{key:`${p.name}-${p.range}-${C}`,class:(0,e.normalizeClass)(["entry-card",{"is-active":p.isActive,"is-inactive":!p.isActive}])},[(0,e.createElementVNode)("div",{class:"entry-header",onClick:$=>(function(O){O.expanded=!O.expanded})(p)},[(0,e.createElementVNode)("div",t9,[(0,e.createElementVNode)("i",{class:(0,e.normalizeClass)(["fas",p.isActive?"fa-check-circle":"fa-times-circle"])},null,2)]),(0,e.createElementVNode)("div",a9,[(0,e.createElementVNode)("div",r9,(0,e.toDisplayString)((E=p.name,E.replace(/<[^>]+>/g,"").trim()||E)),1),p.characterName?((0,e.openBlock)(),(0,e.createElementBlock)("div",o9,[A[2]||(A[2]=(0,e.createElementVNode)("i",{class:"fas fa-user"},null,-1)),(0,e.createElementVNode)("span",null,(0,e.toDisplayString)(p.characterName),1)])):(0,e.createCommentVNode)("v-if",!0),p.pageName?((0,e.openBlock)(),(0,e.createElementBlock)("div",i9,[A[3]||(A[3]=(0,e.createElementVNode)("i",{class:"fas fa-mobile-alt"},null,-1)),(0,e.createElementVNode)("span",null,(0,e.toDisplayString)(p.pageName),1)])):(0,e.createCommentVNode)("v-if",!0)]),(0,e.createElementVNode)("i",{class:(0,e.normalizeClass)([["fas",p.expanded?"fa-chevron-up":"fa-chevron-down"],"entry-toggle"])},null,2)],8,n9),(0,e.createCommentVNode)(" \u89E6\u53D1\u6761\u4EF6 "),p.variablePath||p.range?((0,e.openBlock)(),(0,e.createElementBlock)("div",s9,[p.variablePath?((0,e.openBlock)(),(0,e.createElementBlock)("div",l9,[A[4]||(A[4]=(0,e.createElementVNode)("span",{class:"condition-label"},"\u53D8\u91CF:",-1)),(0,e.createElementVNode)("code",c9,(0,e.toDisplayString)(p.variablePath),1),p.currentValue!==void 0?((0,e.openBlock)(),(0,e.createElementBlock)("span",A9," = "+(0,e.toDisplayString)(p.currentValue),1)):(0,e.createCommentVNode)("v-if",!0)])):(0,e.createCommentVNode)("v-if",!0),p.range?((0,e.openBlock)(),(0,e.createElementBlock)("div",d9,[A[5]||(A[5]=(0,e.createElementVNode)("span",{class:"condition-label"},"\u8303\u56F4:",-1)),(0,e.createElementVNode)("code",p9,(0,e.toDisplayString)(p.range),1),(0,e.createElementVNode)("span",{class:(0,e.normalizeClass)(["condition-status",p.isActive?"active":"inactive"])},(0,e.toDisplayString)(p.isActive?"\u6EE1\u8DB3":"\u4E0D\u6EE1\u8DB3"),3)])):(0,e.createCommentVNode)("v-if",!0)])):(0,e.createCommentVNode)("v-if",!0),(0,e.createCommentVNode)(" \u5185\u5BB9\u9884\u89C8 "),(0,e.withDirectives)((0,e.createElementVNode)("div",C9,[(0,e.createElementVNode)("pre",null,(0,e.toDisplayString)(p.content),1)],512),[[e.vShow,p.expanded]])],2);var E}),128))])],2112))]))}});Fe(5404);const It=(0,Ye.A)(m9,[["__scopeId","data-v-68a505bb"]]);typeof WorkerGlobalScope<"u"&&WorkerGlobalScope;const Dr=()=>{};function g9(a,r){return function(...t){return new Promise((n,o)=>{Promise.resolve(a(()=>r.apply(this,t),{fn:r,thisArg:this,args:t})).then(n).catch(o)})}}function u9(a,r={}){let t,n,o=Dr;const s=l=>{clearTimeout(l),o(),o=Dr};let i;return l=>{const c=(0,e.toValue)(a),A=(0,e.toValue)(r.maxWait);return t&&s(t),c<=0||A!==void 0&&A<=0?(n&&(s(n),n=void 0),Promise.resolve(l())):new Promise((p,C)=>{o=r.rejectOnCancel?C:p,i=l,A&&!n&&(n=setTimeout(()=>{t&&s(t),n=void 0,p(i())},A)),t=setTimeout(()=>{n&&s(n),n=void 0,p(l())},c)})}}function Sr(a){const r=Object.create(null);return t=>r[t]||(r[t]=a(t))}const f9=/\B([A-Z])/g,b9=(Sr(a=>a.replace(f9,"-$1").toLowerCase()),/-(\w)/g);Sr(a=>a.replace(b9,(r,t)=>t?t.toUpperCase():""));function zr(a,r=200,t={}){return g9(u9(r,t),a)}const v9={class:"history-preview-container"},x9={key:0,class:"loading-state"},h9={class:"error-state"},B9={class:"messages-list"},y9={class:"history-stats"},k9={class:"message-header"},E9={class:"message-role"},w9={class:"message-id"},F9={class:"message-content"},N9=(0,e.defineComponent)({__name:"HistoryPreview",props:{maxMessages:{default:100},includeSystem:{type:Boolean,default:!1},includeUser:{type:Boolean,default:!0},tagFilters:{default:()=>[]}},setup(a){function r(){return new Promise($=>setTimeout($,0))}const t=a,n=(0,e.ref)(!0),o=(0,e.ref)(null),s=(0,e.ref)([]),i=(0,e.ref)(0),l=(0,e.computed)(()=>t.maxMessages===0?i.value:Math.min(t.maxMessages,i.value));function c($){switch($){case"user":return"fa-user";case"assistant":return"fa-robot";case"system":return"fa-cog";default:return"fa-comment"}}function A($){switch($.role){case"user":return"\u7528\u6237";case"system":return"\u7CFB\u7EDF";default:return $.name||"AI"}}function p($,O=200){const w=(function(Z,te){if(!te||te.length===0)return Z;let X=Z;for(const K of te){if(!K.enabled)continue;const oe=H=>H.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),le=oe(K.startTag),ce=K.endTag?oe(K.endTag):"";if(K.mode==="remove"){if(ce){const H=new RegExp(`${le}[\\s\\S]*?${ce}`,"g");X=X.replace(H,"")}}else if(K.mode==="keep_inside"){if(ce){const H=new RegExp(`${le}([\\s\\S]*?)${ce}`,"g"),se=[];let R;for(;(R=H.exec(X))!==null;)se.push(R[1]);X=se.join(`

`)}}else if(K.mode==="remove_before"){const H=new RegExp(`^[\\s\\S]*?${le}`,"");X=X.replace(H,"")}else if(K.mode==="remove_after"){const H=new RegExp(`${le}[\\s\\S]*$`,"");X=X.replace(H,"")}}return X=X.replace(/\n{3,}/g,`

`).trim(),X})($,t.tagFilters),S=w.trim();return S.length<=O?S:S.slice(0,O)+"..."}async function C(){n.value=!0,o.value=null,s.value=[];try{await r();let $=getChatMessages("0-{{lastMessageId}}");t.includeSystem||($=$.filter(Z=>Z.role!=="system")),t.includeUser||($=$.filter(Z=>Z.role!=="user")),i.value=$.length;const O=t.maxMessages===0?$.length:t.maxMessages,w=$.slice(-O);await r();const S=[];for(let Z=0;Z<w.length;Z++){const te=w[Z];S.push({message_id:te.message_id,name:te.name,role:te.role,message:te.message}),(Z+1)%20==0&&await r()}s.value=S}catch($){console.error("\u52A0\u8F7D\u5BF9\u8BDD\u5386\u53F2\u5931\u8D25:",$),o.value="\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u662F\u5426\u6709\u6253\u5F00\u7684\u804A\u5929"}finally{n.value=!1}}const E=zr(C,150);return(0,e.watch)(()=>[t.maxMessages,t.includeSystem,t.includeUser,t.tagFilters],()=>{E()},{deep:!0}),(0,e.onMounted)(()=>{C()}),($,O)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",v9,[(0,e.createCommentVNode)(" \u52A0\u8F7D\u72B6\u6001 "),n.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",x9,[...O[0]||(O[0]=[(0,e.createElementVNode)("i",{class:"fas fa-spinner fa-spin"},null,-1),(0,e.createElementVNode)("span",null,"\u52A0\u8F7D\u4E2D...",-1)])])):o.value?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{key:1},[(0,e.createCommentVNode)(" \u9519\u8BEF\u72B6\u6001 "),(0,e.createElementVNode)("div",h9,[O[1]||(O[1]=(0,e.createElementVNode)("i",{class:"fas fa-exclamation-triangle"},null,-1)),(0,e.createElementVNode)("span",null,(0,e.toDisplayString)(o.value),1),(0,e.createElementVNode)("button",{class:"retry-btn",onClick:C},"\u91CD\u8BD5")])],2112)):s.value.length===0?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{key:2},[(0,e.createCommentVNode)(" \u7A7A\u72B6\u6001 "),O[2]||(O[2]=(0,e.createElementVNode)("div",{class:"empty-state"},[(0,e.createElementVNode)("i",{class:"fas fa-history",style:{color:"#A8D8B9"}}),(0,e.createElementVNode)("p",null,"\u6682\u65E0\u5BF9\u8BDD\u5386\u53F2"),(0,e.createElementVNode)("p",{class:"hint-text"},"\u5F00\u59CB\u5BF9\u8BDD\u540E\u5C06\u663E\u793A\u6D88\u606F\u8BB0\u5F55")],-1))],2112)):((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{key:3},[(0,e.createCommentVNode)(" \u6D88\u606F\u5217\u8868 "),(0,e.createElementVNode)("div",B9,[(0,e.createElementVNode)("div",y9,[(0,e.createElementVNode)("span",null,"\u5171 "+(0,e.toDisplayString)(i.value)+" \u6761\u6D88\u606F\uFF0C\u663E\u793A\u6700\u8FD1 "+(0,e.toDisplayString)(l.value)+" \uFF5C\u7EA6 "+(0,e.toDisplayString)(Math.round(s.value.reduce((__a,__m)=>{const __t=String(__m&&__m.message||"");return __a+((__t.match(/[\u4e00-\u9fff\u3040-\u30ff]/g)||[]).length+__t.replace(/[\u4e00-\u9fff\u3040-\u30ff]/g,"").length/3.5)},0)))+" \u6761",1)]),((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(s.value,(w,S)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{key:S,class:(0,e.normalizeClass)(["message-card",{"is-user":w.role==="user","is-assistant":w.role==="assistant","is-system":w.role==="system"}])},[(0,e.createElementVNode)("div",k9,[(0,e.createElementVNode)("div",E9,[(0,e.createElementVNode)("i",{class:(0,e.normalizeClass)(["fas",c(w.role)])},null,2),(0,e.createElementVNode)("span",null,(0,e.toDisplayString)(A(w)),1)]),(0,e.createElementVNode)("div",w9,"#"+(0,e.toDisplayString)(w.message_id),1)]),(0,e.createElementVNode)("div",F9,[(0,e.createElementVNode)("p",null,(0,e.toDisplayString)(p(w.message)),1)])],2))),128))])],2112))]))}});Fe(2877);const V9=(0,Ye.A)(N9,[["__scopeId","data-v-d0023de8"]]);var qn=Fe(5756);const Mr="phone_autofill_presets",Nn=a=>JSON.parse(JSON.stringify(a)),D9=new Set(["builtin_autofill_default"]);function Zn(a){return!!a&&D9.has(a)}const xn=(0,e.ref)([]),nn=(0,e.ref)(null),yt=(0,e.ref)(!1),ba=(0,e.ref)(""),va=(0,e.ref)(!1),Tt=(0,e.ref)("create");let Hn=null,Ir=!1;function S9(){const a=[new Map(xn.value.map(t=>[t.id,t])).get("builtin_autofill_default")||(function(){const t=typeof qn?.exportedAt=="number"?qn.exportedAt:Date.now(),n=qn.formatGuide||{},o=qn.formatGuideDrawing,s=qn.historyConfig||{maxMessages:100,includeSystem:!1,includeUser:!0,tagFilters:[]};return{id:"builtin_autofill_default",name:"\u9ED8\u8BA4\u81EA\u52A8\u586B\u5145",formatGuide:Nn(n),formatGuideDrawing:o?Nn(o):void 0,historyConfig:Nn(s),createdAt:t,updatedAt:t}})(),...xn.value.filter(t=>!Zn(t.id))],r=a.length!==xn.value.length||a.some((t,n)=>xn.value[n]?.id!==t.id);return xn.value=a,r}const Tr="phone_other_settings",ot=a=>JSON.parse(JSON.stringify(a));function jr(a){return String(a||"").replace(/image: \\{\\{配图文字描述30-50字，如无配图填null\\}\\}/g,"image: {{\u914D\u56FE\u6587\u5B57\u63CF\u8FF030-50\u5B57}}").replace(/image: \\{\\{配图文字描述，如无配图填null\\}\\}/g,"image: {{\u914D\u56FE\u6587\u5B57\u63CF\u8FF030-50\u5B57}}")}function z9(a){const r=String(a||"");return r.includes("prompt: null")||r.includes("\u5982\u65E0\u914D\u56FE\u586Bnull")}const M9={data:"",plotCharacters:"",privateChat:"",groupChat:"",voiceCall:"",dynamic:"",dynamicHome:"",dynamicReply:"",browser:"",forum:"",forumPost:"",forumComment:"",liveList:"",live:"",map:"",email:"",diary:"",calendar:"",listenTogether:"",camera:""},I9={maxMessages:100,includeSystem:!1,includeUser:!0,tagFilters:[]};function jt(){const a=qn.formatGuide;return{...M9,...a||{}}}function kt(){const a=qn.formatGuideDrawing;if(a)return ot(a)}function Yt(){const a=qn.historyConfig,r=Array.isArray(a?.tagFilters)?ot(a.tagFilters):[];return{...I9,...a||{},tagFilters:r}}const pn=(0,e.ref)({formatGuide:jt(),formatGuideDrawing:kt(),historyConfig:Yt(),updatedAt:Date.now()});let Yr=!1;function Gr(){pn.value.formatGuide.dynamic=jr(pn.value.formatGuide.dynamic),pn.value.formatGuide.dynamicHome=jr(pn.value.formatGuide.dynamicHome);const a=kt(),r=pn.value.formatGuideDrawing;if(r&&a)for(const t of["tags","natural"]){const n=r[t],o=a[t];if(n&&o)for(const s of["dynamic","dynamicHome"]){const i=n[s];typeof i=="string"&&z9(i)&&(n[s]=o[s])}}}function Ur(a){if(Yr&&!a?.force)return;Yr=!0;const r=localStorage.getItem(Tr);if(r)try{const t=JSON.parse(r);if(!t||typeof t!="object")return;if(t.formatGuide&&typeof t.formatGuide=="object"&&(pn.value.formatGuide={...jt(),...t.formatGuide}),t.formatGuideDrawing&&typeof t.formatGuideDrawing=="object"?pn.value.formatGuideDrawing=ot(t.formatGuideDrawing):pn.value.formatGuideDrawing=kt(),t.historyConfig&&typeof t.historyConfig=="object"){const n=Yt(),o=Array.isArray(t.historyConfig?.tagFilters)?ot(t.historyConfig.tagFilters):n.tagFilters;pn.value.historyConfig={...n,...t.historyConfig,tagFilters:o}}pn.value.updatedAt=typeof t.updatedAt=="number"?t.updatedAt:Date.now(),Gr()}catch{}else(function(){try{const t=localStorage.getItem("phone_presets");if(!t)return;const n=JSON.parse(t),o=n?.activePresetId,s=Array.isArray(n?.presets)?n.presets:[],i=(typeof o=="string"?s.find(p=>p?.id===o):null)||null,l=i?.formatGuide,c=i?.historyConfig,A=i?.formatGuideDrawing;if(l&&typeof l=="object"&&(pn.value.formatGuide={...pn.value.formatGuide,...l}),A&&typeof A=="object"&&(pn.value.formatGuideDrawing=ot(A)),c&&typeof c=="object"){const p=Array.isArray(c?.tagFilters)?ot(c.tagFilters):pn.value.historyConfig.tagFilters;pn.value.historyConfig={...pn.value.historyConfig,...c,tagFilters:p}}Gr()}catch{}})()}function Wr(){pn.value.updatedAt=Date.now(),localStorage.setItem(Tr,JSON.stringify(pn.value))}function T9(){pn.value={formatGuide:jt(),formatGuideDrawing:kt(),historyConfig:Yt(),updatedAt:Date.now()},Wr()}function j9(a,r,t){if(!r||t==="none")return a;const n=t==="natural"?r.natural:r.tags;return n?{...a,...n}:a}function Y9(){return Ur(),{otherSettings:pn,loadFromStorage:Ur,saveToStorage:Wr,resetToDefault:T9,applyFormatGuideDrawing:j9,getDefaultFormatGuide:jt,getDefaultFormatGuideDrawing:kt,getDefaultHistoryConfig:Yt}}const G9={key:0,class:"detail-page"},U9={key:0,class:"nav-bar"},W9={class:"detail-content"},P9={class:"preset-toolbar"},q9={class:"preset-select-text"},_9={key:0,class:"preset-dropdown"},$9={key:0,class:"preset-dropdown-divider"},L9=["onClick"],R9={class:"preset-dropdown-name"},O9={key:0,class:"preset-dropdown-builtin"},X9={key:1,class:"preset-dropdown-empty"},Q9={class:"preset-actions"},Z9=["disabled"],H9=["disabled"],J9=["disabled"],K9={class:"autofill-grid"},eD={class:"detail-page"},nD={class:"nav-bar"},tD={class:"detail-content"},aD={class:"detail-page"},rD={class:"nav-bar"},oD={class:"detail-content"},iD={class:"history-config-section"},sD={class:"config-item"},lD={class:"config-input-row"},cD={class:"config-item"},AD={class:"toggle-switch"},dD={class:"config-item"},pD={class:"toggle-switch"},CD={class:"config-action-row"},mD={key:0,class:"config-badge"},gD={class:"section-divider"},uD={class:"tag-filter-modal"},fD={class:"tag-filter-modal-header"},bD={class:"tag-filter-content"},vD={key:0,class:"tag-filter-list"},xD={class:"tag-filter-item-header"},hD={class:"toggle-switch toggle-small"},BD=["onUpdate:modelValue"],yD={class:"tag-filter-item-name"},kD={class:"tag-filter-item-actions"},ED=["onClick"],wD=["onClick"],FD={class:"tag-filter-item-detail"},ND={class:"tag-filter-tag"},VD={class:"tag-filter-tag"},DD={class:"tag-filter-edit-modal"},SD={class:"tag-filter-modal-header"},zD={class:"tag-filter-title"},MD={class:"tag-filter-edit-content"},ID={class:"edit-form-item"},TD={class:"edit-form-item"},jD={class:"mode-selector"},YD={class:"edit-form-item"},GD={class:"edit-form-item"},UD={class:"edit-form-item"},WD={class:"detail-page"},PD={class:"nav-bar"},qD={class:"detail-content"},_D={class:"detail-page"},$D={class:"nav-bar"},LD={class:"detail-content"},RD={class:"detail-page"},OD={class:"nav-bar"},XD={class:"detail-content"},QD={class:"page-names-section"},ZD={class:"page-names-grid"},HD={class:"page-name-label"},JD={class:"detail-page"},KD={class:"default-format-guide-menu"},eS={class:"detail-content"},nS={class:"format-toolbar"},tS={class:"format-actions"},aS={class:"format-guide-mode"},rS={class:"format-guide-list"},oS=["onClick"],iS={class:"format-guide-icon"},sS={class:"format-guide-title"},lS={class:"format-guide-content"},cS=["onUpdate:modelValue","placeholder"],AS={key:9,class:"unsaved-modal-overlay"},dS=(0,e.defineComponent)({__name:"AutoFillSettings",props:{embedded:{type:Boolean}},emits:["back","subview-change"],setup(a,{emit:r}){const t=a,n=r,o=ie=>JSON.parse(JSON.stringify(ie)),s=(0,e.ref)(null);(0,e.watch)(s,ie=>{n("subview-change",ie)});const i=(0,e.computed)(()=>!!t.embedded&&s.value===null),{otherSettings:l,saveToStorage:c,getDefaultFormatGuide:A,getDefaultFormatGuideDrawing:p,getDefaultHistoryConfig:C}=Y9(),{presetList:E,activePresetId:$,activePreset:O,showPresetDropdown:w,presetNameInput:S,showPresetNameModal:Z,presetModalMode:te,isBuiltinPresetId:X,loadPresetsFromStorage:K,togglePresetDropdown:oe,selectPreset:le,resetToDefault:ce,openCreatePresetModal:H,openRenamePresetModal:se,handlePresetNameConfirm:R,updateCurrentPreset:y,deleteCurrentPreset:M,exportPreset:B,importPreset:T}=(function(){const ie=(0,e.computed)(()=>nn.value&&xn.value.find(xe=>xe.id===nn.value)||null),V=()=>{const xe=xn.value.filter(ke=>!Zn(ke.id)).map(ke=>({id:ke.id,name:ke.name,formatGuide:ke.formatGuide,formatGuideDrawing:ke.formatGuideDrawing,historyConfig:ke.historyConfig,createdAt:ke.createdAt,updatedAt:ke.updatedAt}));localStorage.setItem(Mr,JSON.stringify({presets:xe,activePresetId:nn.value}))},Ae=xe=>{if(Ir&&!xe?.force)return;Ir=!0;const ke=localStorage.getItem(Mr);if(ke)try{const ue=JSON.parse(ke);xn.value=Array.isArray(ue.presets)?ue.presets:[],nn.value=typeof ue.activePresetId=="string"?ue.activePresetId:null}catch{xn.value=[],nn.value=null}const ze=S9();nn.value||(nn.value="builtin_autofill_default"),xn.value.some(ue=>ue.id===nn.value)||(nn.value="builtin_autofill_default"),ze&&V()},ye=xe=>{Hn=xe,ba.value="",Tt.value="create",va.value=!0};return{presetList:xn,activePresetId:nn,activePreset:ie,showPresetDropdown:yt,presetNameInput:ba,showPresetNameModal:va,presetModalMode:Tt,isBuiltinPresetId:Zn,loadPresetsFromStorage:Ae,togglePresetDropdown:()=>{yt.value=!yt.value},selectPreset:xe=>{nn.value=xe.id,yt.value=!1,V()},resetToDefault:()=>{Ae(),nn.value="builtin_autofill_default",yt.value=!1,V()},openCreatePresetModal:ye,openRenamePresetModal:()=>{ie.value&&(Zn(ie.value.id)?Ie.warning("\u5185\u7F6E\u9ED8\u8BA4\u81EA\u52A8\u586B\u5145\u4E0D\u53EF\u91CD\u547D\u540D"):(ba.value=ie.value.name,Tt.value="rename",va.value=!0))},handlePresetNameConfirm:xe=>{const ke=String(xe||"").trim();if(!ke)return;if(Tt.value==="create"){if(!Hn)return;const ue={id:`autofill_${Date.now()}`,name:ke,formatGuide:Nn(Hn.formatGuide),formatGuideDrawing:Hn.formatGuideDrawing?Nn(Hn.formatGuideDrawing):void 0,historyConfig:Nn(Hn.historyConfig),createdAt:Date.now(),updatedAt:Date.now()};return xn.value.push(ue),nn.value=ue.id,Hn=null,V(),void Ie.success(`\u81EA\u52A8\u586B\u5145\u5DF2\u4FDD\u5B58\u4E3A\uFF1A${ue.name}`)}if(!nn.value||Zn(nn.value))return void Ie.warning("\u5185\u7F6E\u9ED8\u8BA4\u81EA\u52A8\u586B\u5145\u4E0D\u53EF\u91CD\u547D\u540D");const ze=xn.value.find(ue=>ue.id===nn.value);ze&&(ze.name=ke,ze.updatedAt=Date.now(),V(),Ie.success("\u81EA\u52A8\u586B\u5145\u5DF2\u91CD\u547D\u540D"))},updateCurrentPreset:xe=>{if(!nn.value)return ye(xe),"needs_create";if(Zn(nn.value))return Ie.info("\u5185\u7F6E\u9ED8\u8BA4\u81EA\u52A8\u586B\u5145\u4E0D\u53EF\u76F4\u63A5\u8986\u76D6\uFF0C\u8BF7\u53E6\u5B58\u4E3A\u65B0\u81EA\u52A8\u586B\u5145"),ye(xe),"needs_create";const ke=xn.value.find(ze=>ze.id===nn.value);return ke?(ke.formatGuide=Nn(xe.formatGuide),ke.formatGuideDrawing=xe.formatGuideDrawing?Nn(xe.formatGuideDrawing):void 0,ke.historyConfig=Nn(xe.historyConfig),ke.updatedAt=Date.now(),V(),Ie.success("\u81EA\u52A8\u586B\u5145\u5DF2\u66F4\u65B0"),"saved"):(ye(xe),"needs_create")},deleteCurrentPreset:async()=>{if(!nn.value)return void Ie.warning("\u8BF7\u5148\u9009\u62E9\u4E00\u4E2A\u81EA\u52A8\u586B\u5145");if(Zn(nn.value))return void Ie.warning("\u5185\u7F6E\u9ED8\u8BA4\u81EA\u52A8\u586B\u5145\u4E0D\u53EF\u5220\u9664");if(!await Ie.confirm("\u786E\u5B9A\u8981\u5220\u9664\u5F53\u524D\u81EA\u52A8\u586B\u5145\u5417\uFF1F"))return;const xe=xn.value.findIndex(ke=>ke.id===nn.value);xe!==-1&&(xn.value.splice(xe,1),nn.value="builtin_autofill_default",V(),Ie.success("\u81EA\u52A8\u586B\u5145\u5DF2\u5220\u9664"))},exportPreset:()=>{if(!ie.value)return void Ie.warning("\u8BF7\u5148\u9009\u62E9\u4E00\u4E2A\u81EA\u52A8\u586B\u5145");const xe={name:ie.value.name,formatGuide:ie.value.formatGuide,formatGuideDrawing:ie.value.formatGuideDrawing,historyConfig:ie.value.historyConfig,exportedAt:Date.now(),version:"autofill-preset-1.0"},ke=new Blob([JSON.stringify(xe,null,2)],{type:"application/json"}),ze=URL.createObjectURL(ke),ue=document.createElement("a");ue.href=ze,ue.download=`autofill_${ie.value.name}_${Date.now()}.json`,document.body.appendChild(ue),ue.click(),document.body.removeChild(ue),URL.revokeObjectURL(ze)},importPreset:xe=>{const ke=document.createElement("input");ke.type="file",ke.accept=".json",ke.onchange=async ze=>{const ue=ze.target.files?.[0];if(ue)try{const me=await ue.text(),we=JSON.parse(me);if(!we?.formatGuide||typeof we.formatGuide!="object")throw new Error("\u7F3A\u5C11 formatGuide");if(!we?.historyConfig||typeof we.historyConfig!="object")throw new Error("\u7F3A\u5C11 historyConfig");const Me={id:`autofill_${Date.now()}`,name:String(we.name||`\u5BFC\u5165\u7684\u81EA\u52A8\u586B\u5145 ${new Date().toLocaleDateString()}`).trim(),formatGuide:Nn(we.formatGuide),formatGuideDrawing:we.formatGuideDrawing&&typeof we.formatGuideDrawing=="object"?Nn(we.formatGuideDrawing):void 0,historyConfig:Nn(we.historyConfig),createdAt:Date.now(),updatedAt:Date.now()};xn.value.push(Me),nn.value=Me.id,V(),xe&&xe(),Ie.success(`\u6210\u529F\u5BFC\u5165\u81EA\u52A8\u586B\u5145: ${Me.name}`)}catch(me){console.error("\u5BFC\u5165\u81EA\u52A8\u586B\u5145\u5931\u8D25:",me),Ie.error(`\u5BFC\u5165\u5931\u8D25: ${me instanceof Error?me.message:"\u672A\u77E5\u9519\u8BEF"}`)}},ke.click()}}})(),N=(0,e.ref)("base"),P=ie=>(l.value.formatGuideDrawing||(l.value.formatGuideDrawing={}),ie==="tags"?(l.value.formatGuideDrawing.tags||(l.value.formatGuideDrawing.tags={}),l.value.formatGuideDrawing.tags):(l.value.formatGuideDrawing.natural||(l.value.formatGuideDrawing.natural={}),l.value.formatGuideDrawing.natural)),U=(0,e.computed)(()=>N.value==="base"?l.value.formatGuide:P(N.value)),h=()=>{c(),s.value==="formatGuide"&&(ae.value={formatGuide:o(l.value.formatGuide),formatGuideDrawing:l.value.formatGuideDrawing?o(l.value.formatGuideDrawing):void 0}),toastr.success("\u8BBE\u7F6E\u5DF2\u4FDD\u5B58")},d=()=>{c(),s.value==="formatGuide"&&(ae.value={formatGuide:o(l.value.formatGuide),formatGuideDrawing:l.value.formatGuideDrawing?o(l.value.formatGuideDrawing):void 0})},b=()=>({formatGuide:o(l.value.formatGuide),formatGuideDrawing:l.value.formatGuideDrawing?o(l.value.formatGuideDrawing):void 0,historyConfig:o(l.value.historyConfig)}),m=ie=>{ie&&(l.value.formatGuide=o(ie.formatGuide||{}),l.value.formatGuideDrawing=ie.formatGuideDrawing?o(ie.formatGuideDrawing):void 0,l.value.historyConfig=o(ie.historyConfig||C()))},u=()=>{H(b())},G=()=>{y(b())==="saved"&&d()},q=ie=>{R(ie);const V=O.value;V&&m(V),d()},v=()=>{ce();const ie=O.value;ie&&m(ie),d()},x=async()=>{await M();const ie=O.value;ie&&m(ie),d()},f=()=>{const ie=O.value;ie&&m(ie),d()},D=ie=>{const V=ie.target;V&&(V.closest(".autofill-preset-selector")||(w.value=!1))};(0,e.onMounted)(()=>{K();const ie=O.value;ie&&m(ie),d(),an().addEventListener("click",D)}),(0,e.onUnmounted)(()=>{an().removeEventListener("click",D)});const Y=(0,e.computed)({get:()=>l.value.historyConfig,set:ie=>{l.value.historyConfig=ie}}),j=(0,e.ref)(!1),g=["data","plotCharacters","privateChat","groupChat","voiceCall","dynamic","dynamicHome","dynamicReply","browser","forum","forumPost","forumComment","liveList","live","map","email","diary","calendar","listenTogether","camera"],F=["privateChat","groupChat","dynamic","dynamicHome","liveList","live","camera"],J=(0,e.computed)(()=>N.value==="base"?g:F),re={data:{title:"\u6570\u636E",icon:"fa-database",placeholder:"\u63CF\u8FF0 phone_data \u7684\u8F93\u51FA\u683C\u5F0F\u89C4\u8303\uFF08\u5C06\u7528\u4E8E AI \u751F\u6210/\u66F4\u65B0\u7528\u6237\u4E0E\u89D2\u8272\u6570\u636E\uFF09..."},plotCharacters:{title:"\u4EBA\u7269\u751F\u6210",icon:"fa-user-plus",placeholder:"\u63CF\u8FF0\u201C\u5267\u60C5\u4EBA\u7269\u751F\u6210\u201D\u7684\u8F93\u51FA\u683C\u5F0F\u89C4\u8303\uFF08\u5EFA\u8BAE\u4F7F\u7528 <plot_characters> \u6807\u7B7E\uFF0C\u53EA\u8F93\u51FA\u7ED3\u6784\u5316 YAML\uFF09..."},privateChat:{title:"\u79C1\u804A",icon:"fa-comment",placeholder:"\u63CF\u8FF0\u79C1\u804A\u754C\u9762\u7684\u8F93\u51FA\u683C\u5F0F\u89C4\u8303..."},groupChat:{title:"\u7FA4\u804A",icon:"fa-comments",placeholder:"\u63CF\u8FF0\u7FA4\u804A\u754C\u9762\u7684\u8F93\u51FA\u683C\u5F0F\u89C4\u8303..."},voiceCall:{title:"\u901A\u8BDD",icon:"fa-phone",placeholder:"\u63CF\u8FF0\u901A\u8BDD\u754C\u9762\u7684\u8F93\u51FA\u683C\u5F0F\u89C4\u8303..."},dynamic:{title:"\u52A8\u6001",icon:"fa-stream",placeholder:"\u63CF\u8FF0\u52A8\u6001\u754C\u9762\u7684\u8F93\u51FA\u683C\u5F0F\u89C4\u8303..."},dynamicHome:{title:"\u52A8\u6001\u4E3B\u9875",icon:"fa-home",placeholder:"\u63CF\u8FF0\u52A8\u6001\u4E3B\u9875\u754C\u9762\u7684\u8F93\u51FA\u683C\u5F0F\u89C4\u8303..."},dynamicReply:{title:"\u52A8\u6001\u56DE\u590D",icon:"fa-reply",placeholder:"\u63CF\u8FF0\u201C\u52A8\u6001\u56DE\u590D\uFF08\u4EC5\u751F\u6210\u540E\u7EED\u8BC4\u8BBA\uFF09\u201D\u7684\u8F93\u51FA\u683C\u5F0F\u89C4\u8303\uFF08\u5EFA\u8BAE\u4F7F\u7528 <dynamic_reply> \u6807\u7B7E\uFF0C\u4EC5\u8F93\u51FA\u65B0\u589E\u8BC4\u8BBA\u5217\u8868\uFF09..."},browser:{title:"\u6D4F\u89C8\u5668",icon:"fa-globe",placeholder:"\u63CF\u8FF0\u6D4F\u89C8\u5668\u754C\u9762\u7684\u8F93\u51FA\u683C\u5F0F\u89C4\u8303..."},forum:{title:"\u8BBA\u575B",icon:"fa-list",placeholder:"\u63CF\u8FF0\u8BBA\u575B\u5217\u8868\u754C\u9762\u7684\u8F93\u51FA\u683C\u5F0F\u89C4\u8303..."},forumPost:{title:"\u8BBA\u575B\u5E16\u5B50",icon:"fa-file-alt",placeholder:"\u63CF\u8FF0\u8BBA\u575B\u5E16\u5B50\u754C\u9762\u7684\u8F93\u51FA\u683C\u5F0F\u89C4\u8303..."},forumComment:{title:"\u8BBA\u575B\u8BC4\u8BBA",icon:"fa-reply",placeholder:"\u63CF\u8FF0\u201C\u8BBA\u575B\u8BC4\u8BBA\uFF08\u4EC5\u751F\u6210\u540E\u7EED\u8BC4\u8BBA\uFF09\u201D\u7684\u8F93\u51FA\u683C\u5F0F\u89C4\u8303\uFF08\u5EFA\u8BAE\u4F7F\u7528 <forum_comment> \u6807\u7B7E\uFF0C\u4EC5\u8F93\u51FA\u65B0\u589E\u8BC4\u8BBA\u5217\u8868\uFF09..."},liveList:{title:"\u76F4\u64AD\u5217\u8868",icon:"fa-tv",placeholder:"\u63CF\u8FF0\u76F4\u64AD\u5217\u8868\u754C\u9762\u7684\u8F93\u51FA\u683C\u5F0F\u89C4\u8303..."},live:{title:"\u76F4\u64AD",icon:"fa-video",placeholder:"\u63CF\u8FF0\u76F4\u64AD\u754C\u9762\u7684\u8F93\u51FA\u683C\u5F0F\u89C4\u8303..."},map:{title:"\u5730\u56FE",icon:"fa-map-marked-alt",placeholder:"\u63CF\u8FF0\u5730\u56FE\u754C\u9762\u7684\u8F93\u51FA\u683C\u5F0F\u89C4\u8303..."},email:{title:"\u90AE\u4EF6",icon:"fa-envelope",placeholder:"\u63CF\u8FF0\u90AE\u4EF6\u754C\u9762\u7684\u8F93\u51FA\u683C\u5F0F\u89C4\u8303..."},diary:{title:"\u65E5\u8BB0",icon:"fa-book",placeholder:"\u63CF\u8FF0\u65E5\u8BB0\u754C\u9762\u7684\u8F93\u51FA\u683C\u5F0F\u89C4\u8303\uFF0C\u5305\u542B\u65E5\u671F\u3001\u5929\u6C14\u3001\u5185\u5BB9\u3001\u6536\u96C6\u54C1\u7B49\u5B57\u6BB5..."},calendar:{title:"\u65E5\u5386",icon:"fa-calendar-alt",placeholder:"\u63CF\u8FF0\u65E5\u5386\u754C\u9762\u7684\u8F93\u51FA\u683C\u5F0F\u89C4\u8303..."},listenTogether:{title:"\u4E00\u8D77\u542C",icon:"fa-headphones",placeholder:"\u63CF\u8FF0\u4E00\u8D77\u542C\u754C\u9762\u7684\u8F93\u51FA\u683C\u5F0F\u89C4\u8303..."},camera:{title:"\u76F8\u673A",icon:"fa-camera",placeholder:"\u63CF\u8FF0\u76F8\u673A\u754C\u9762\u7684\u8F93\u51FA\u683C\u5F0F\u89C4\u8303\uFF0C\u5305\u542B\u65E5\u671F\u3001\u65F6\u95F4\u3001\u914D\u56FE\u63CF\u8FF0\u3001\u7ED8\u56FE\u63D0\u793A\u8BCD\u7B49\u5B57\u6BB5..."}},Ce=(0,e.ref)(!1),Ee=(0,e.ref)(!1),fe=(0,e.ref)(-1),ne=(0,e.ref)({id:"",name:"",startTag:"",endTag:"",mode:"remove",enabled:!0}),I=(0,e.computed)(()=>Y.value.tagFilters?.filter(ie=>ie.enabled).length||0),Q=ie=>{switch(ie){case"remove":return"\u79FB\u9664\u5185\u5BB9";case"keep_inside":return"\u4FDD\u7559\u5185\u5BB9";case"remove_before":return"\u79FB\u9664\u4E4B\u524D";case"remove_after":return"\u79FB\u9664\u4E4B\u540E";default:return ie}},be=()=>{fe.value=-1,ne.value={id:`filter_${Date.now()}_${Math.random().toString(36).substr(2,9)}`,name:"",startTag:"",endTag:"",mode:"remove",enabled:!0},Ee.value=!0},Se=()=>{Ee.value=!1},Be=()=>{if(!ne.value.name.trim())return void toastr.warning("\u8BF7\u8F93\u5165\u89C4\u5219\u540D\u79F0");if(!ne.value.startTag.trim())return void toastr.warning("\u8BF7\u8F93\u5165\u5F00\u59CB\u6807\u7B7E");!(ne.value.mode==="remove"||ne.value.mode==="keep_inside")||ne.value.endTag.trim()?(Y.value.tagFilters||(Y.value.tagFilters=[]),fe.value===-1?Y.value.tagFilters.push({...ne.value}):Y.value.tagFilters[fe.value]={...ne.value},Ee.value=!1,toastr.success(fe.value===-1?"\u89C4\u5219\u5DF2\u6DFB\u52A0":"\u89C4\u5219\u5DF2\u66F4\u65B0")):toastr.warning("\u8BF7\u8F93\u5165\u7ED3\u675F\u6807\u7B7E")},ge=()=>{h(),Ce.value=!1},ve=(0,e.ref)(null),Ve=(0,e.ref)(!1),ae=(0,e.ref)(null),W=()=>{(()=>{if(!ae.value)return!1;const ie={formatGuide:l.value.formatGuide,formatGuideDrawing:l.value.formatGuideDrawing};return JSON.stringify(ie)!==JSON.stringify(ae.value)})()?Ve.value=!0:s.value=null},L=()=>{Ve.value=!1,ae.value&&(l.value.formatGuide=o(ae.value.formatGuide),l.value.formatGuideDrawing=ae.value.formatGuideDrawing?o(ae.value.formatGuideDrawing):void 0),s.value=null},k=()=>{Ve.value=!1,h(),s.value=null};(0,e.watch)(s,ie=>{ie==="formatGuide"&&(ae.value={formatGuide:o(l.value.formatGuide),formatGuideDrawing:l.value.formatGuideDrawing?o(l.value.formatGuideDrawing):void 0})});const ee=async ie=>{j.value=!1;const V=ie==="base"?"\u6062\u590D\u9ED8\u8BA4\uFF08\u901A\u7528\uFF09\u683C\u5F0F\u6307\u5BFC":ie==="tags"?"\u6062\u590D\u9ED8\u8BA4\uFF08\u7ED8\u56FE\xB7\u6807\u7B7E\uFF09\u683C\u5F0F\u6307\u5BFC":"\u6062\u590D\u9ED8\u8BA4\uFF08\u7ED8\u56FE\xB7\u81EA\u7136\u8BED\u8A00\uFF09\u683C\u5F0F\u6307\u5BFC";if(await Ie.confirm(`\u786E\u5B9A\u8981${V}\u5417\uFF1F\u8FD9\u5C06\u8986\u76D6\u5F53\u524D\u7684\u6240\u6709\u683C\u5F0F\u6307\u5BFC\u5185\u5BB9\u3002`)){if(ie==="base")l.value.formatGuide={...A()};else{const Ae=p()?.[ie]||{},ye=P(ie);Object.keys(ye).forEach(xe=>delete ye[xe]),Object.assign(ye,Ae)}h(),toastr.success(`\u5DF2${V}\u5E76\u4FDD\u5B58`)}};return(ie,V)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{class:(0,e.normalizeClass)(["autofill-settings",{"embedded-main":i.value}])},[(0,e.createCommentVNode)(" \u81EA\u52A8\u586B\u5145\u7BA1\u7406\u4E3B\u9875\u9762 "),s.value?s.value==="worldbookPre"?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{key:1},[(0,e.createCommentVNode)(" \u524D\u7F6E\u4E16\u754C\u4E66\u9875\u9762 "),(0,e.createElementVNode)("div",eD,[(0,e.createElementVNode)("div",nD,[(0,e.createElementVNode)("button",{class:"nav-back",onClick:V[13]||(V[13]=Ae=>s.value=null)},[...V[59]||(V[59]=[(0,e.createElementVNode)("i",{class:"fas fa-chevron-left"},null,-1)])]),V[60]||(V[60]=(0,e.createElementVNode)("span",{class:"nav-title"},"\u524D\u7F6E\u4E16\u754C\u4E66",-1)),V[61]||(V[61]=(0,e.createElementVNode)("div",{style:{width:"28px"}},null,-1))]),(0,e.createElementVNode)("div",tD,[V[62]||(V[62]=(0,e.createElementVNode)("div",{class:"autofill-intro"},[(0,e.createElementVNode)("p",null,"\u524D\u7F6E\u4E16\u754C\u4E66\u6761\u76EE\u4F1A\u5728\u5BF9\u8BDD\u524D\u6CE8\u5165\uFF0C\u7528\u4E8E\u8BBE\u5B9A\u80CC\u666F\u548C\u89C4\u5219\u3002"),(0,e.createElementVNode)("p",{class:"tag-hint"},[(0,e.createTextVNode)("\u5728\u4E16\u754C\u4E66\u6761\u76EE\u6807\u9898\u4E2D\u6DFB\u52A0 "),(0,e.createElementVNode)("code",null,"<\u524D\u7F6E>"),(0,e.createTextVNode)(" \u6216 "),(0,e.createElementVNode)("code",null,"<\u524D\u7F6E|\u53D8\u91CF|\u8303\u56F4>"),(0,e.createTextVNode)(" \u6807\u7B7E")])],-1)),(0,e.createVNode)(It,{type:"before","icon-color":"#8FB8ED","empty-icon":"fa-book","empty-text":"\u6682\u65E0\u524D\u7F6E\u4E16\u754C\u4E66\u6761\u76EE","hint-text":"\u8BF7\u5728\u4E16\u754C\u4E66\u4E2D\u6DFB\u52A0\u5E26\u6709 <\u524D\u7F6E> \u6807\u7B7E\u7684\u6761\u76EE"})])])],2112)):s.value==="history"?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{key:2},[(0,e.createCommentVNode)(" \u5BF9\u8BDD\u5386\u53F2\u9875\u9762 "),(0,e.createElementVNode)("div",aD,[(0,e.createElementVNode)("div",rD,[(0,e.createElementVNode)("button",{class:"nav-back",onClick:V[14]||(V[14]=Ae=>s.value=null)},[...V[63]||(V[63]=[(0,e.createElementVNode)("i",{class:"fas fa-chevron-left"},null,-1)])]),V[64]||(V[64]=(0,e.createElementVNode)("span",{class:"nav-title"},"\u5BF9\u8BDD\u5386\u53F2",-1)),V[65]||(V[65]=(0,e.createElementVNode)("div",{style:{width:"28px"}},null,-1))]),(0,e.createElementVNode)("div",oD,[(0,e.createElementVNode)("div",iD,[(0,e.createElementVNode)("div",sD,[V[67]||(V[67]=(0,e.createElementVNode)("div",{class:"config-label"},[(0,e.createElementVNode)("span",null,"\u6700\u5927\u6D88\u606F\u6570"),(0,e.createElementVNode)("span",{class:"config-hint"},"0 \u8868\u793A\u4E0D\u9650\u5236")],-1)),(0,e.createElementVNode)("div",lD,[(0,e.withDirectives)((0,e.createElementVNode)("input",{type:"number","onUpdate:modelValue":V[15]||(V[15]=Ae=>Y.value.maxMessages=Ae),min:"0",max:"1000",class:"config-number-input"},null,512),[[e.vModelText,Y.value.maxMessages,void 0,{number:!0}]]),V[66]||(V[66]=(0,e.createElementVNode)("span",{class:"config-unit"},"\u6761",-1))])]),(0,e.createElementVNode)("div",cD,[V[69]||(V[69]=(0,e.createElementVNode)("div",{class:"config-label"},[(0,e.createElementVNode)("span",null,"\u5305\u542B\u7CFB\u7EDF\u6D88\u606F"),(0,e.createElementVNode)("span",{class:"config-hint"},"\u662F\u5426\u5305\u542B system \u89D2\u8272\u7684\u6D88\u606F")],-1)),(0,e.createElementVNode)("label",AD,[(0,e.withDirectives)((0,e.createElementVNode)("input",{type:"checkbox","onUpdate:modelValue":V[16]||(V[16]=Ae=>Y.value.includeSystem=Ae)},null,512),[[e.vModelCheckbox,Y.value.includeSystem]]),V[68]||(V[68]=(0,e.createElementVNode)("span",{class:"toggle-slider"},null,-1))])]),(0,e.createElementVNode)("div",dD,[V[71]||(V[71]=(0,e.createElementVNode)("div",{class:"config-label"},[(0,e.createElementVNode)("span",null,"\u5305\u542B\u7528\u6237\u6D88\u606F"),(0,e.createElementVNode)("span",{class:"config-hint"},"\u662F\u5426\u5305\u542B user \u89D2\u8272\u7684\u6D88\u606F")],-1)),(0,e.createElementVNode)("label",pD,[(0,e.withDirectives)((0,e.createElementVNode)("input",{type:"checkbox","onUpdate:modelValue":V[17]||(V[17]=Ae=>Y.value.includeUser=Ae)},null,512),[[e.vModelCheckbox,Y.value.includeUser]]),V[70]||(V[70]=(0,e.createElementVNode)("span",{class:"toggle-slider"},null,-1))])]),(0,e.createElementVNode)("div",{class:"config-item config-item-action",onClick:V[18]||(V[18]=Ae=>Ce.value=!0)},[V[73]||(V[73]=(0,e.createElementVNode)("div",{class:"config-label"},[(0,e.createElementVNode)("span",null,"\u6807\u7B7E\u8FC7\u6EE4\u89C4\u5219"),(0,e.createElementVNode)("span",{class:"config-hint"},"\u8FC7\u6EE4\u6D88\u606F\u4E2D\u7684\u7279\u5B9A\u6807\u7B7E\u5185\u5BB9")],-1)),(0,e.createElementVNode)("div",CD,[I.value>0?((0,e.openBlock)(),(0,e.createElementBlock)("span",mD,(0,e.toDisplayString)(I.value)+" \u6761\u542F\u7528",1)):(0,e.createCommentVNode)("v-if",!0),V[72]||(V[72]=(0,e.createElementVNode)("i",{class:"fas fa-chevron-right config-arrow"},null,-1))])])]),(0,e.createElementVNode)("div",gD,[(0,e.createElementVNode)("span",null,"\u9884\u89C8\uFF08\u663E\u793A\u6700\u8FD1 "+(0,e.toDisplayString)(Y.value.maxMessages||"\u5168\u90E8")+" \u6761\uFF09",1)]),(0,e.createVNode)(V9,{"max-messages":Y.value.maxMessages,"include-system":Y.value.includeSystem,"include-user":Y.value.includeUser,"tag-filters":Y.value.tagFilters},null,8,["max-messages","include-system","include-user","tag-filters"])])])],2112)):(0,e.createCommentVNode)("v-if",!0):((0,e.openBlock)(),(0,e.createElementBlock)("div",G9,[a.embedded?(0,e.createCommentVNode)("v-if",!0):((0,e.openBlock)(),(0,e.createElementBlock)("div",U9,[(0,e.createElementVNode)("button",{class:"nav-back",type:"button",onClick:V[0]||(V[0]=Ae=>ie.$emit("back"))},[...V[41]||(V[41]=[(0,e.createElementVNode)("i",{class:"fas fa-chevron-left"},null,-1)])]),V[42]||(V[42]=(0,e.createElementVNode)("span",{class:"nav-title"},"\u81EA\u52A8\u586B\u5145\u7BA1\u7406",-1)),V[43]||(V[43]=(0,e.createElementVNode)("div",{style:{width:"28px"}},null,-1))])),(0,e.createElementVNode)("div",W9,[(0,e.createCommentVNode)(" \u81EA\u52A8\u586B\u5145\u9884\u8BBE\u7BA1\u7406\uFF1A\u5E03\u5C40/\u6309\u94AE\u6837\u5F0F\u4E0E\u201C\u9884\u8BBE\u914D\u7F6E\u201D\u4E00\u81F4 "),(0,e.createElementVNode)("div",P9,[(0,e.createElementVNode)("div",{class:"preset-selector autofill-preset-selector",onClick:V[2]||(V[2]=(0,e.withModifiers)(()=>{},["stop"]))},[(0,e.createElementVNode)("div",{class:"preset-select-trigger",onClick:V[1]||(V[1]=(...Ae)=>(0,e.unref)(oe)&&(0,e.unref)(oe)(...Ae))},[(0,e.createElementVNode)("span",q9,(0,e.toDisplayString)((0,e.unref)(O)?.name||"\u672A\u9009\u62E9\u81EA\u52A8\u586B\u5145"),1),(0,e.createElementVNode)("i",{class:(0,e.normalizeClass)(["fas","fa-chevron-down",{rotate:(0,e.unref)(w)}])},null,2)]),(0,e.unref)(w)?((0,e.openBlock)(),(0,e.createElementBlock)("div",_9,[(0,e.createElementVNode)("div",{class:"preset-dropdown-item default",onClick:v},[...V[44]||(V[44]=[(0,e.createElementVNode)("i",{class:"fas fa-undo"},null,-1),(0,e.createElementVNode)("span",null,"\u9ED8\u8BA4\u914D\u7F6E",-1)])]),(0,e.unref)(E).length>0?((0,e.openBlock)(),(0,e.createElementBlock)("div",$9)):(0,e.createCommentVNode)("v-if",!0),((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)((0,e.unref)(E),Ae=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{key:Ae.id,class:(0,e.normalizeClass)(["preset-dropdown-item",{"is-active":Ae.id===(0,e.unref)($)}]),onClick:ye=>(xe=>{le(xe),m(xe),d()})(Ae)},[V[45]||(V[45]=(0,e.createElementVNode)("i",{class:"fas fa-file-alt"},null,-1)),(0,e.createElementVNode)("span",R9,(0,e.toDisplayString)(Ae.name),1),(0,e.unref)(X)(Ae.id)?((0,e.openBlock)(),(0,e.createElementBlock)("span",O9,"\u5185\u7F6E")):(0,e.createCommentVNode)("v-if",!0)],10,L9))),128)),(0,e.unref)(E).length===0?((0,e.openBlock)(),(0,e.createElementBlock)("div",X9,"\u6682\u65E0\u4FDD\u5B58\u7684\u81EA\u52A8\u586B\u5145")):(0,e.createCommentVNode)("v-if",!0)])):(0,e.createCommentVNode)("v-if",!0)]),(0,e.createElementVNode)("div",Q9,[(0,e.createElementVNode)("button",{class:"preset-action-btn",type:"button",title:"\u65B0\u5EFA\u81EA\u52A8\u586B\u5145",onClick:u},[...V[46]||(V[46]=[(0,e.createElementVNode)("i",{class:"fas fa-plus"},null,-1)])]),(0,e.createElementVNode)("button",{class:"preset-action-btn",type:"button",title:"\u4FDD\u5B58\u66F4\u65B0",onClick:G},[...V[47]||(V[47]=[(0,e.createElementVNode)("i",{class:"fas fa-save"},null,-1)])]),(0,e.createElementVNode)("button",{class:"preset-action-btn",type:"button",title:"\u91CD\u547D\u540D",onClick:V[3]||(V[3]=(...Ae)=>(0,e.unref)(se)&&(0,e.unref)(se)(...Ae)),disabled:!(0,e.unref)($)||(0,e.unref)(X)((0,e.unref)($))},[...V[48]||(V[48]=[(0,e.createElementVNode)("i",{class:"fas fa-edit"},null,-1)])],8,Z9),(0,e.createElementVNode)("button",{class:"preset-action-btn danger",type:"button",title:"\u5220\u9664",onClick:x,disabled:!(0,e.unref)($)||(0,e.unref)(X)((0,e.unref)($))},[...V[49]||(V[49]=[(0,e.createElementVNode)("i",{class:"fas fa-trash"},null,-1)])],8,H9),V[52]||(V[52]=(0,e.createElementVNode)("div",{class:"preset-action-divider"},null,-1)),(0,e.createElementVNode)("button",{class:"preset-action-btn",type:"button",title:"\u5BFC\u5165",onClick:V[4]||(V[4]=Ae=>(0,e.unref)(T)(f))},[...V[50]||(V[50]=[(0,e.createElementVNode)("i",{class:"fas fa-file-import"},null,-1)])]),(0,e.createElementVNode)("button",{class:"preset-action-btn",type:"button",title:"\u5BFC\u51FA",onClick:V[5]||(V[5]=(...Ae)=>(0,e.unref)(B)&&(0,e.unref)(B)(...Ae)),disabled:!(0,e.unref)($)},[...V[51]||(V[51]=[(0,e.createElementVNode)("i",{class:"fas fa-file-export"},null,-1)])],8,J9)])]),(0,e.createVNode)(Er,{visible:(0,e.unref)(Z),"onUpdate:visible":V[6]||(V[6]=Ae=>(0,e.isRef)(Z)?Z.value=Ae:null),mode:(0,e.unref)(te),"initial-name":(0,e.unref)(S),onConfirm:q},null,8,["visible","mode","initial-name"]),(0,e.createElementVNode)("div",K9,[(0,e.createElementVNode)("div",{class:"autofill-card",onClick:V[7]||(V[7]=Ae=>s.value="worldbookPre")},[...V[53]||(V[53]=[(0,e.createStaticVNode)('<div class="autofill-icon" style="background:linear-gradient(135deg, #8FB8ED, #7AA8E0);" data-v-812ec3d4><i class="fas fa-book" data-v-812ec3d4></i></div><div class="autofill-info" data-v-812ec3d4><div class="autofill-title" data-v-812ec3d4>\u524D\u7F6E\u4E16\u754C\u4E66</div><div class="autofill-desc" data-v-812ec3d4>\u5BF9\u8BDD\u524D\u7684\u80CC\u666F\u8BBE\u5B9A</div></div><i class="fas fa-chevron-right autofill-arrow" data-v-812ec3d4></i>',3)])]),(0,e.createElementVNode)("div",{class:"autofill-card",onClick:V[8]||(V[8]=Ae=>s.value="history")},[...V[54]||(V[54]=[(0,e.createStaticVNode)('<div class="autofill-icon" style="background:linear-gradient(135deg, #A8D8B9, #8BC9A0);" data-v-812ec3d4><i class="fas fa-history" data-v-812ec3d4></i></div><div class="autofill-info" data-v-812ec3d4><div class="autofill-title" data-v-812ec3d4>\u5BF9\u8BDD\u5386\u53F2</div><div class="autofill-desc" data-v-812ec3d4>\u5386\u53F2\u6D88\u606F\u8BB0\u5F55\u683C\u5F0F</div></div><i class="fas fa-chevron-right autofill-arrow" data-v-812ec3d4></i>',3)])]),(0,e.createElementVNode)("div",{class:"autofill-card",onClick:V[9]||(V[9]=Ae=>s.value="worldbookPost")},[...V[55]||(V[55]=[(0,e.createStaticVNode)('<div class="autofill-icon" style="background:linear-gradient(135deg, #FFC8DD, #FFB3C6);" data-v-812ec3d4><i class="fas fa-book-open" data-v-812ec3d4></i></div><div class="autofill-info" data-v-812ec3d4><div class="autofill-title" data-v-812ec3d4>\u540E\u7F6E\u4E16\u754C\u4E66</div><div class="autofill-desc" data-v-812ec3d4>\u5BF9\u8BDD\u540E\u7684\u8865\u5145\u8BBE\u5B9A</div></div><i class="fas fa-chevron-right autofill-arrow" data-v-812ec3d4></i>',3)])]),(0,e.createElementVNode)("div",{class:"autofill-card",onClick:V[10]||(V[10]=Ae=>s.value="charGuide")},[...V[56]||(V[56]=[(0,e.createStaticVNode)('<div class="autofill-icon" style="background:linear-gradient(135deg, #FFD699, #FFC266);" data-v-812ec3d4><i class="fas fa-user-edit" data-v-812ec3d4></i></div><div class="autofill-info" data-v-812ec3d4><div class="autofill-title" data-v-812ec3d4>\u4EBA\u7269\u6307\u5BFC</div><div class="autofill-desc" data-v-812ec3d4>\u7279\u5B9A\u4EBA\u7269\u7684\u884C\u4E3A\u6307\u5BFC</div></div><i class="fas fa-chevron-right autofill-arrow" data-v-812ec3d4></i>',3)])]),(0,e.createElementVNode)("div",{class:"autofill-card",onClick:V[11]||(V[11]=Ae=>s.value="pageGuide")},[...V[57]||(V[57]=[(0,e.createStaticVNode)('<div class="autofill-icon" style="background:linear-gradient(135deg, #67E8F9, #22D3EE);" data-v-812ec3d4><i class="fas fa-mobile-alt" data-v-812ec3d4></i></div><div class="autofill-info" data-v-812ec3d4><div class="autofill-title" data-v-812ec3d4>\u9875\u9762\u6307\u5BFC</div><div class="autofill-desc" data-v-812ec3d4>\u5404\u9875\u9762\u4E13\u5C5E\u8F93\u51FA\u6307\u5BFC</div></div><i class="fas fa-chevron-right autofill-arrow" data-v-812ec3d4></i>',3)])]),(0,e.createElementVNode)("div",{class:"autofill-card",onClick:V[12]||(V[12]=Ae=>s.value="formatGuide")},[...V[58]||(V[58]=[(0,e.createStaticVNode)('<div class="autofill-icon" style="background:linear-gradient(135deg, #C4B5FD, #A78BFA);" data-v-812ec3d4><i class="fas fa-file-alt" data-v-812ec3d4></i></div><div class="autofill-info" data-v-812ec3d4><div class="autofill-title" data-v-812ec3d4>\u683C\u5F0F\u6307\u5BFC</div><div class="autofill-desc" data-v-812ec3d4>\u8F93\u51FA\u683C\u5F0F\u89C4\u8303\u8BBE\u7F6E</div></div><i class="fas fa-chevron-right autofill-arrow" data-v-812ec3d4></i>',3)])])])])])),(0,e.createCommentVNode)(" \u6807\u7B7E\u8FC7\u6EE4\u914D\u7F6E\u5F39\u7A97 "),Ce.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",{key:3,class:"tag-filter-modal-overlay",onClick:V[20]||(V[20]=(0,e.withModifiers)(Ae=>Ce.value=!1,["self"]))},[(0,e.createElementVNode)("div",uD,[(0,e.createElementVNode)("div",fD,[V[75]||(V[75]=(0,e.createElementVNode)("div",{class:"tag-filter-header-icon"},[(0,e.createElementVNode)("i",{class:"fas fa-filter"})],-1)),V[76]||(V[76]=(0,e.createElementVNode)("span",{class:"tag-filter-title"},"\u6807\u7B7E\u8FC7\u6EE4\u89C4\u5219",-1)),(0,e.createElementVNode)("button",{class:"tag-filter-close",onClick:V[19]||(V[19]=Ae=>Ce.value=!1)},[...V[74]||(V[74]=[(0,e.createElementVNode)("i",{class:"fas fa-times"},null,-1)])])]),V[84]||(V[84]=(0,e.createElementVNode)("div",{class:"tag-filter-intro"},[(0,e.createElementVNode)("p",null,"\u914D\u7F6E\u9700\u8981\u4ECE\u5BF9\u8BDD\u5386\u53F2\u4E2D\u8FC7\u6EE4\u7684\u6807\u7B7E\u5185\u5BB9")],-1)),(0,e.createElementVNode)("div",bD,[(0,e.createCommentVNode)(" \u89C4\u5219\u5217\u8868 "),Y.value.tagFilters&&Y.value.tagFilters.length>0?((0,e.openBlock)(),(0,e.createElementBlock)("div",vD,[((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(Y.value.tagFilters,(Ae,ye)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{key:Ae.id,class:(0,e.normalizeClass)(["tag-filter-item",{"is-disabled":!Ae.enabled}])},[(0,e.createElementVNode)("div",xD,[(0,e.createElementVNode)("label",hD,[(0,e.withDirectives)((0,e.createElementVNode)("input",{type:"checkbox","onUpdate:modelValue":xe=>Ae.enabled=xe},null,8,BD),[[e.vModelCheckbox,Ae.enabled]]),V[77]||(V[77]=(0,e.createElementVNode)("span",{class:"toggle-slider"},null,-1))]),(0,e.createElementVNode)("span",yD,(0,e.toDisplayString)(Ae.name),1),(0,e.createElementVNode)("div",kD,[(0,e.createElementVNode)("button",{class:"tag-filter-item-btn",onClick:xe=>(ke=>{const ze=Y.value.tagFilters?.[ke];ze&&(fe.value=ke,ne.value={...ze},Ee.value=!0)})(ye),title:"\u7F16\u8F91"},[...V[78]||(V[78]=[(0,e.createElementVNode)("i",{class:"fas fa-edit"},null,-1)])],8,ED),(0,e.createElementVNode)("button",{class:"tag-filter-item-btn tag-filter-item-btn-danger",onClick:xe=>(ke=>{Y.value.tagFilters&&Y.value.tagFilters.splice(ke,1)})(ye),title:"\u5220\u9664"},[...V[79]||(V[79]=[(0,e.createElementVNode)("i",{class:"fas fa-trash"},null,-1)])],8,wD)])]),(0,e.createElementVNode)("div",FD,[(0,e.createElementVNode)("span",ND,(0,e.toDisplayString)(Ae.startTag),1),Ae.mode==="remove"||Ae.mode==="keep_inside"?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{key:0},[V[80]||(V[80]=(0,e.createElementVNode)("span",{class:"tag-filter-arrow"},"\u2192",-1)),(0,e.createElementVNode)("span",VD,(0,e.toDisplayString)(Ae.endTag),1)],64)):(0,e.createCommentVNode)("v-if",!0),(0,e.createElementVNode)("span",{class:(0,e.normalizeClass)(["tag-filter-mode-badge",Ae.mode])},(0,e.toDisplayString)(Q(Ae.mode)),3)])],2))),128))])):((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{key:1},[(0,e.createCommentVNode)(" \u7A7A\u72B6\u6001 "),V[81]||(V[81]=(0,e.createStaticVNode)('<div class="tag-filter-empty" data-v-812ec3d4><div class="tag-filter-empty-icon" data-v-812ec3d4><i class="fas fa-filter" data-v-812ec3d4></i></div><span class="tag-filter-empty-text" data-v-812ec3d4>\u6682\u65E0\u8FC7\u6EE4\u89C4\u5219</span><span class="tag-filter-empty-hint" data-v-812ec3d4>\u70B9\u51FB\u4E0B\u65B9\u6309\u94AE\u6DFB\u52A0\u89C4\u5219</span></div>',1))],2112))]),(0,e.createElementVNode)("div",{class:"tag-filter-footer"},[(0,e.createElementVNode)("button",{class:"tag-filter-add-btn",onClick:be},[...V[82]||(V[82]=[(0,e.createElementVNode)("i",{class:"fas fa-plus"},null,-1),(0,e.createElementVNode)("span",null,"\u6DFB\u52A0\u89C4\u5219",-1)])]),(0,e.createElementVNode)("button",{class:"tag-filter-save-btn",onClick:ge},[...V[83]||(V[83]=[(0,e.createElementVNode)("i",{class:"fas fa-save"},null,-1),(0,e.createElementVNode)("span",null,"\u4FDD\u5B58",-1)])])])])])):(0,e.createCommentVNode)("v-if",!0),(0,e.createCommentVNode)(" \u6807\u7B7E\u8FC7\u6EE4\u7F16\u8F91\u5F39\u7A97 "),Ee.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",{key:4,class:"tag-filter-modal-overlay",onClick:(0,e.withModifiers)(Se,["self"])},[(0,e.createElementVNode)("div",DD,[(0,e.createElementVNode)("div",SD,[V[86]||(V[86]=(0,e.createElementVNode)("div",{class:"tag-filter-header-icon"},[(0,e.createElementVNode)("i",{class:"fas fa-edit"})],-1)),(0,e.createElementVNode)("span",zD,(0,e.toDisplayString)(fe.value===-1?"\u6DFB\u52A0\u89C4\u5219":"\u7F16\u8F91\u89C4\u5219"),1),(0,e.createElementVNode)("button",{class:"tag-filter-close",onClick:Se},[...V[85]||(V[85]=[(0,e.createElementVNode)("i",{class:"fas fa-times"},null,-1)])])]),(0,e.createElementVNode)("div",MD,[(0,e.createElementVNode)("div",ID,[V[87]||(V[87]=(0,e.createElementVNode)("label",{class:"edit-form-label"},"\u89C4\u5219\u540D\u79F0",-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{type:"text","onUpdate:modelValue":V[21]||(V[21]=Ae=>ne.value.name=Ae),class:"edit-form-input",placeholder:"\u5982\uFF1A\u8FC7\u6EE4\u601D\u8003\u5185\u5BB9"},null,512),[[e.vModelText,ne.value.name]])]),(0,e.createElementVNode)("div",TD,[V[92]||(V[92]=(0,e.createElementVNode)("label",{class:"edit-form-label"},"\u8FC7\u6EE4\u6A21\u5F0F",-1)),(0,e.createElementVNode)("div",jD,[(0,e.createElementVNode)("button",{class:(0,e.normalizeClass)(["mode-btn",{active:ne.value.mode==="remove"}]),onClick:V[22]||(V[22]=Ae=>ne.value.mode="remove")},[...V[88]||(V[88]=[(0,e.createElementVNode)("span",null,"\u79FB\u9664\u6807\u7B7E\u53CA\u5185\u5BB9",-1)])],2),(0,e.createElementVNode)("button",{class:(0,e.normalizeClass)(["mode-btn",{active:ne.value.mode==="keep_inside"}]),onClick:V[23]||(V[23]=Ae=>ne.value.mode="keep_inside")},[...V[89]||(V[89]=[(0,e.createElementVNode)("span",null,"\u53EA\u4FDD\u7559\u6807\u7B7E\u5185\u5BB9",-1)])],2),(0,e.createElementVNode)("button",{class:(0,e.normalizeClass)(["mode-btn",{active:ne.value.mode==="remove_before"}]),onClick:V[24]||(V[24]=Ae=>ne.value.mode="remove_before")},[...V[90]||(V[90]=[(0,e.createElementVNode)("span",null,"\u79FB\u9664\u6807\u7B7E\u4E4B\u524D",-1)])],2),(0,e.createElementVNode)("button",{class:(0,e.normalizeClass)(["mode-btn",{active:ne.value.mode==="remove_after"}]),onClick:V[25]||(V[25]=Ae=>ne.value.mode="remove_after")},[...V[91]||(V[91]=[(0,e.createElementVNode)("span",null,"\u79FB\u9664\u6807\u7B7E\u4E4B\u540E",-1)])],2)])]),(0,e.createCommentVNode)(" \u53CC\u6807\u7B7E\u6A21\u5F0F\uFF1A\u5F00\u59CB\u548C\u7ED3\u675F\u6807\u7B7E "),ne.value.mode==="remove"||ne.value.mode==="keep_inside"?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{key:0},[(0,e.createElementVNode)("div",YD,[V[93]||(V[93]=(0,e.createElementVNode)("label",{class:"edit-form-label"},"\u5F00\u59CB\u6807\u7B7E",-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{type:"text","onUpdate:modelValue":V[26]||(V[26]=Ae=>ne.value.startTag=Ae),class:"edit-form-input",placeholder:"\u5982\uFF1A<think>"},null,512),[[e.vModelText,ne.value.startTag]])]),(0,e.createElementVNode)("div",GD,[V[94]||(V[94]=(0,e.createElementVNode)("label",{class:"edit-form-label"},"\u7ED3\u675F\u6807\u7B7E",-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{type:"text","onUpdate:modelValue":V[27]||(V[27]=Ae=>ne.value.endTag=Ae),class:"edit-form-input",placeholder:"\u5982\uFF1A</think>"},null,512),[[e.vModelText,ne.value.endTag]])])],64)):((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{key:1},[(0,e.createCommentVNode)(" \u5355\u6807\u7B7E\u6A21\u5F0F\uFF1A\u53EA\u9700\u8981\u4E00\u4E2A\u6807\u7B7E "),(0,e.createElementVNode)("div",UD,[V[95]||(V[95]=(0,e.createElementVNode)("label",{class:"edit-form-label"},"\u6807\u7B7E",-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{type:"text","onUpdate:modelValue":V[28]||(V[28]=Ae=>ne.value.startTag=Ae),class:"edit-form-input",placeholder:"\u5982\uFF1A</think>"},null,512),[[e.vModelText,ne.value.startTag]])])],64))]),(0,e.createElementVNode)("div",{class:"tag-filter-edit-footer"},[(0,e.createElementVNode)("button",{class:"edit-cancel-btn",onClick:Se},"\u53D6\u6D88"),(0,e.createElementVNode)("button",{class:"edit-confirm-btn",onClick:Be},"\u786E\u5B9A")])])])):s.value==="worldbookPost"?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{key:5},[(0,e.createCommentVNode)(" \u540E\u7F6E\u4E16\u754C\u4E66\u9875\u9762 "),(0,e.createElementVNode)("div",WD,[(0,e.createElementVNode)("div",PD,[(0,e.createElementVNode)("button",{class:"nav-back",onClick:V[29]||(V[29]=Ae=>s.value=null)},[...V[96]||(V[96]=[(0,e.createElementVNode)("i",{class:"fas fa-chevron-left"},null,-1)])]),V[97]||(V[97]=(0,e.createElementVNode)("span",{class:"nav-title"},"\u540E\u7F6E\u4E16\u754C\u4E66",-1)),V[98]||(V[98]=(0,e.createElementVNode)("div",{style:{width:"28px"}},null,-1))]),(0,e.createElementVNode)("div",qD,[V[99]||(V[99]=(0,e.createElementVNode)("div",{class:"autofill-intro"},[(0,e.createElementVNode)("p",null,"\u540E\u7F6E\u4E16\u754C\u4E66\u6761\u76EE\u4F1A\u5728\u5BF9\u8BDD\u540E\u6CE8\u5165\uFF0C\u7528\u4E8E\u8865\u5145\u8BBE\u5B9A\u548C\u7EA6\u675F\u3002"),(0,e.createElementVNode)("p",{class:"tag-hint"},[(0,e.createTextVNode)("\u5728\u4E16\u754C\u4E66\u6761\u76EE\u6807\u9898\u4E2D\u6DFB\u52A0 "),(0,e.createElementVNode)("code",null,"<\u540E\u7F6E>"),(0,e.createTextVNode)(" \u6216 "),(0,e.createElementVNode)("code",null,"<\u540E\u7F6E|\u53D8\u91CF|\u8303\u56F4>"),(0,e.createTextVNode)(" \u6807\u7B7E")])],-1)),(0,e.createVNode)(It,{type:"after","icon-color":"#FFC8DD","empty-icon":"fa-book-open","empty-text":"\u6682\u65E0\u540E\u7F6E\u4E16\u754C\u4E66\u6761\u76EE","hint-text":"\u8BF7\u5728\u4E16\u754C\u4E66\u4E2D\u6DFB\u52A0\u5E26\u6709 <\u540E\u7F6E> \u6807\u7B7E\u7684\u6761\u76EE"})])])],2112)):s.value==="charGuide"?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{key:6},[(0,e.createCommentVNode)(" \u89D2\u8272\u6307\u5BFC\u9875\u9762 "),(0,e.createElementVNode)("div",_D,[(0,e.createElementVNode)("div",$D,[(0,e.createElementVNode)("button",{class:"nav-back",onClick:V[30]||(V[30]=Ae=>s.value=null)},[...V[100]||(V[100]=[(0,e.createElementVNode)("i",{class:"fas fa-chevron-left"},null,-1)])]),V[101]||(V[101]=(0,e.createElementVNode)("span",{class:"nav-title"},"\u4EBA\u7269\u6307\u5BFC",-1)),V[102]||(V[102]=(0,e.createElementVNode)("div",{style:{width:"28px"}},null,-1))]),(0,e.createElementVNode)("div",LD,[V[103]||(V[103]=(0,e.createElementVNode)("div",{class:"autofill-intro"},[(0,e.createElementVNode)("p",null,"\u4EBA\u7269\u6307\u5BFC\u6761\u76EE\u7528\u4E8E\u4E3A\u7279\u5B9A\u4EBA\u7269\u63D0\u4F9B\u4E13\u5C5E\u63CF\u8FF0\u548C\u884C\u4E3A\u89C4\u5219\u3002"),(0,e.createElementVNode)("p",{class:"tag-hint"},[(0,e.createTextVNode)(" \u5728\u4E16\u754C\u4E66\u6761\u76EE\u6807\u9898\u4E2D\u6DFB\u52A0 "),(0,e.createElementVNode)("code",null,"<\u4EBA\u7269|\u59D3\u540D>"),(0,e.createTextVNode)(" \u6216 "),(0,e.createElementVNode)("code",null,"<\u4EBA\u7269|\u59D3\u540D|\u53D8\u91CF|\u8303\u56F4>"),(0,e.createTextVNode)(" \u6807\u7B7E\uFF08\u652F\u6301\u591A\u4EBA\u7269\uFF1A"),(0,e.createElementVNode)("code",null,"<\u4EBA\u7269|XXX,XXX,...>"),(0,e.createTextVNode)("\uFF09 ")])],-1)),(0,e.createVNode)(It,{type:"character","icon-color":"#FFD699","empty-icon":"fa-user-edit","empty-text":"\u6682\u65E0\u4EBA\u7269\u6307\u5BFC\u6761\u76EE","hint-text":"\u8BF7\u5728\u4E16\u754C\u4E66\u4E2D\u6DFB\u52A0\u5E26\u6709 <\u4EBA\u7269|\u59D3\u540D> \u6216 <\u4EBA\u7269|XXX,XXX,...> \u6807\u7B7E\u7684\u6761\u76EE"})])])],2112)):s.value==="pageGuide"?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{key:7},[(0,e.createCommentVNode)(" \u9875\u9762\u6307\u5BFC\u9875\u9762 "),(0,e.createElementVNode)("div",RD,[(0,e.createElementVNode)("div",OD,[(0,e.createElementVNode)("button",{class:"nav-back",onClick:V[31]||(V[31]=Ae=>s.value=null)},[...V[104]||(V[104]=[(0,e.createElementVNode)("i",{class:"fas fa-chevron-left"},null,-1)])]),V[105]||(V[105]=(0,e.createElementVNode)("span",{class:"nav-title"},"\u9875\u9762\u6307\u5BFC",-1)),V[106]||(V[106]=(0,e.createElementVNode)("div",{style:{width:"28px"}},null,-1))]),(0,e.createElementVNode)("div",XD,[V[108]||(V[108]=(0,e.createElementVNode)("div",{class:"autofill-intro"},[(0,e.createElementVNode)("p",null,"\u9875\u9762\u6307\u5BFC\u6761\u76EE\u7528\u4E8E\u4E3A\u7279\u5B9A\u9875\u9762\u8BBE\u7F6E\u4E13\u5C5E\u7684\u8F93\u51FA\u6307\u5BFC\u3002"),(0,e.createElementVNode)("p",{class:"tag-hint"},[(0,e.createTextVNode)("\u5728\u4E16\u754C\u4E66\u6761\u76EE\u6807\u9898\u4E2D\u6DFB\u52A0 "),(0,e.createElementVNode)("code",null,"<\u9875\u9762|\u9875\u9762\u540D>"),(0,e.createTextVNode)(" \u6807\u7B7E")])],-1)),(0,e.createElementVNode)("div",QD,[V[107]||(V[107]=(0,e.createElementVNode)("div",{class:"section-title-small"},"\u53EF\u7528\u9875\u9762\u540D\u79F0\uFF1A",-1)),(0,e.createElementVNode)("div",ZD,[((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)((0,e.unref)(mr),Ae=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{class:"page-name-tag",key:Ae.key},[(0,e.createElementVNode)("span",HD,(0,e.toDisplayString)(Ae.name),1)]))),128))])]),(0,e.createVNode)(It,{type:"page","icon-color":"#67E8F9","empty-icon":"fa-mobile-alt","empty-text":"\u6682\u65E0\u9875\u9762\u6307\u5BFC\u6761\u76EE","hint-text":"\u8BF7\u5728\u4E16\u754C\u4E66\u4E2D\u6DFB\u52A0\u5E26\u6709 <\u9875\u9762|\u9875\u9762\u540D> \u6807\u7B7E\u7684\u6761\u76EE"})])])],2112)):s.value==="formatGuide"?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{key:8},[(0,e.createCommentVNode)(" \u683C\u5F0F\u6307\u5BFC\u9875\u9762 "),(0,e.createElementVNode)("div",JD,[(0,e.createElementVNode)("div",{class:"nav-bar"},[(0,e.createElementVNode)("button",{class:"nav-back",onClick:W},[...V[109]||(V[109]=[(0,e.createElementVNode)("i",{class:"fas fa-chevron-left"},null,-1)])]),V[110]||(V[110]=(0,e.createElementVNode)("span",{class:"nav-title"},"\u683C\u5F0F\u6307\u5BFC",-1)),V[111]||(V[111]=(0,e.createElementVNode)("div",{style:{width:"28px"}},null,-1))]),j.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",{key:0,class:"default-format-guide-menu-overlay",onClick:V[36]||(V[36]=(0,e.withModifiers)(Ae=>j.value=!1,["self"]))},[(0,e.createElementVNode)("div",KD,[(0,e.createElementVNode)("button",{class:"default-format-guide-menu-item",onClick:V[32]||(V[32]=Ae=>ee("base"))},"\u6062\u590D\u9ED8\u8BA4\uFF08\u901A\u7528\uFF09"),(0,e.createElementVNode)("button",{class:"default-format-guide-menu-item",onClick:V[33]||(V[33]=Ae=>ee("tags"))},"\u6062\u590D\u9ED8\u8BA4\uFF08\u7ED8\u56FE\xB7\u6807\u7B7E\uFF09"),(0,e.createElementVNode)("button",{class:"default-format-guide-menu-item",onClick:V[34]||(V[34]=Ae=>ee("natural"))},"\u6062\u590D\u9ED8\u8BA4\uFF08\u7ED8\u56FE\xB7\u81EA\u7136\u8BED\u8A00\uFF09"),(0,e.createElementVNode)("button",{class:"default-format-guide-menu-cancel",onClick:V[35]||(V[35]=Ae=>j.value=!1)},"\u53D6\u6D88")])])):(0,e.createCommentVNode)("v-if",!0),(0,e.createElementVNode)("div",eS,[(0,e.createElementVNode)("div",nS,[(0,e.createElementVNode)("div",tS,[(0,e.createElementVNode)("button",{class:"format-action-btn",title:"\u4FDD\u5B58",onClick:h},[...V[112]||(V[112]=[(0,e.createElementVNode)("i",{class:"fas fa-save"},null,-1)])]),(0,e.createElementVNode)("button",{class:"format-action-btn",title:"\u6062\u590D\u9ED8\u8BA4",onClick:V[37]||(V[37]=Ae=>j.value=!j.value)},[...V[113]||(V[113]=[(0,e.createElementVNode)("i",{class:"fas fa-undo"},null,-1)])])])]),(0,e.createElementVNode)("div",aS,[(0,e.createElementVNode)("button",{class:(0,e.normalizeClass)(["format-guide-mode-btn",{active:N.value==="base"}]),onClick:V[38]||(V[38]=Ae=>N.value="base")},"\u901A\u7528",2),(0,e.createElementVNode)("button",{class:(0,e.normalizeClass)(["format-guide-mode-btn",{active:N.value==="tags"}]),onClick:V[39]||(V[39]=Ae=>N.value="tags")},"\u7ED8\u56FE\xB7\u6807\u7B7E",2),(0,e.createElementVNode)("button",{class:(0,e.normalizeClass)(["format-guide-mode-btn",{active:N.value==="natural"}]),onClick:V[40]||(V[40]=Ae=>N.value="natural")},"\u7ED8\u56FE\xB7\u81EA\u7136\u8BED\u8A00",2)]),(0,e.createElementVNode)("div",rS,[((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(J.value,Ae=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{key:Ae,class:"format-guide-item"},[(0,e.createElementVNode)("div",{class:"format-guide-header",onClick:ye=>(xe=>{ve.value===xe?ve.value=null:ve.value=xe})(Ae)},[(0,e.createElementVNode)("div",iS,[(0,e.createElementVNode)("i",{class:(0,e.normalizeClass)(["fas",re[Ae].icon])},null,2)]),(0,e.createElementVNode)("span",sS,(0,e.toDisplayString)(re[Ae].title),1),(0,e.createElementVNode)("i",{class:(0,e.normalizeClass)([["fas",ve.value===Ae?"fa-chevron-up":"fa-chevron-down"],"format-guide-toggle"])},null,2)],8,oS),(0,e.withDirectives)((0,e.createElementVNode)("div",lS,[(0,e.withDirectives)((0,e.createElementVNode)("textarea",{"onUpdate:modelValue":ye=>U.value[Ae]=ye,placeholder:re[Ae].placeholder,class:"format-guide-textarea"},null,8,cS),[[e.vModelText,U.value[Ae]]])],512),[[e.vShow,ve.value===Ae]])]))),128))])])])],2112)):(0,e.createCommentVNode)("v-if",!0),(0,e.createCommentVNode)(" \u672A\u4FDD\u5B58\u63D0\u9192\u5F39\u7A97 "),Ve.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",AS,[(0,e.createElementVNode)("div",{class:"unsaved-modal"},[V[114]||(V[114]=(0,e.createElementVNode)("div",{class:"unsaved-modal-icon"},[(0,e.createElementVNode)("i",{class:"fas fa-exclamation-triangle"})],-1)),V[115]||(V[115]=(0,e.createElementVNode)("div",{class:"unsaved-modal-title"},"\u672A\u4FDD\u5B58\u7684\u66F4\u6539",-1)),V[116]||(V[116]=(0,e.createElementVNode)("div",{class:"unsaved-modal-text"},"\u683C\u5F0F\u6307\u5BFC\u6709\u672A\u4FDD\u5B58\u7684\u66F4\u6539\uFF0C\u662F\u5426\u4FDD\u5B58\uFF1F",-1)),(0,e.createElementVNode)("div",{class:"unsaved-modal-actions"},[(0,e.createElementVNode)("button",{class:"unsaved-btn unsaved-btn-cancel",onClick:L},"\u4E0D\u4FDD\u5B58"),(0,e.createElementVNode)("button",{class:"unsaved-btn unsaved-btn-save",onClick:k},"\u4FDD\u5B58")])])])):(0,e.createCommentVNode)("v-if",!0)],2))}});Fe(5418);const pS=(0,Ye.A)(dS,[["__scopeId","data-v-812ec3d4"]]),CS={class:"variable-node"},mS={key:0,class:"variable-toggle"},gS={key:1,class:"variable-toggle-placeholder"},uS={class:"variable-type"},fS={key:2,class:"variable-value"},bS={key:0,class:"variable-children"},vS=(0,e.defineComponent)({__name:"VariableTreeNode",props:{name:{},value:{},path:{}},emits:["copy"],setup(a){const r=a,t=(0,e.ref)(!1),n=(0,e.computed)(()=>r.value!==null&&typeof r.value=="object"),o=(0,e.computed)(()=>{if(r.value===null)return"null";if(Array.isArray(r.value))return`array[${r.value.length}]`;const l=typeof r.value;return l==="object"?`object{${Object.keys(r.value).length}}`:l}),s=(0,e.computed)(()=>r.value===null?"null":r.value===void 0?"undefined":typeof r.value=="string"?`"${r.value.length>50?r.value.slice(0,50)+"...":r.value}"`:typeof r.value=="boolean"?r.value?"true":"false":String(r.value)),i=()=>{n.value&&(t.value=!t.value)};return(l,c)=>{const A=(0,e.resolveComponent)("VariableTreeNode",!0);return(0,e.openBlock)(),(0,e.createElementBlock)("div",CS,[(0,e.createElementVNode)("div",{class:"variable-row",onClick:i},[n.value?((0,e.openBlock)(),(0,e.createElementBlock)("span",mS,[(0,e.createElementVNode)("i",{class:(0,e.normalizeClass)(["fas",t.value?"fa-chevron-down":"fa-chevron-right"])},null,2)])):((0,e.openBlock)(),(0,e.createElementBlock)("span",gS)),(0,e.createElementVNode)("span",{class:"variable-name",onClick:c[0]||(c[0]=(0,e.withModifiers)(p=>l.$emit("copy",a.path),["stop"]))},(0,e.toDisplayString)(a.name),1),(0,e.createElementVNode)("span",uS,(0,e.toDisplayString)(o.value),1),n.value?(0,e.createCommentVNode)("v-if",!0):((0,e.openBlock)(),(0,e.createElementBlock)("span",fS,(0,e.toDisplayString)(s.value),1)),(0,e.createElementVNode)("button",{class:"variable-copy-btn",onClick:c[1]||(c[1]=(0,e.withModifiers)(p=>l.$emit("copy",a.path),["stop"])),title:"\u590D\u5236\u53D8\u91CF\u8DEF\u5F84"},[...c[3]||(c[3]=[(0,e.createElementVNode)("i",{class:"fas fa-copy"},null,-1)])])]),t.value&&n.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",bS,[((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(a.value,(p,C)=>((0,e.openBlock)(),(0,e.createBlock)(A,{key:C,name:String(C),value:p,path:`${a.path}.${C}`,onCopy:c[2]||(c[2]=E=>l.$emit("copy",E))},null,8,["name","value","path"]))),128))])):(0,e.createCommentVNode)("v-if",!0)])}}});Fe(1657);const Pr=(0,Ye.A)(vS,[["__scopeId","data-v-928fc24a"]]),xS={class:"variable-viewer-modal"},hS={class:"variable-type-selector"},BS=["onClick"],yS={class:"variable-info-bar"},kS={class:"variable-viewer-content"},ES={key:0,class:"variable-empty"},wS={class:"variable-empty-text"},FS={class:"variable-empty-hint"},NS={key:1,class:"variable-tree"},VS={class:"variable-viewer-footer"},DS={class:"variable-count"},SS=(0,e.defineComponent)({__name:"VariableViewerModal",props:{visible:{type:Boolean}},emits:["update:visible"],setup(a,{emit:r}){const t=a,n=r,o=()=>n("update:visible",!1),s=[{key:"message",label:"\u697C\u5C42\u53D8\u91CF",icon:"fa-layer-group",description:"\u5F53\u524D\u697C\u5C42\u7684\u53D8\u91CF\u6570\u636E",hint:"\u697C\u5C42\u53D8\u91CF\u968F\u6D88\u606F\u697C\u5C42\u5B58\u50A8\uFF0C\u6BCF\u4E2A\u697C\u5C42\u72EC\u7ACB"},{key:"chat",label:"\u804A\u5929\u53D8\u91CF",icon:"fa-comments",description:"\u5F53\u524D\u804A\u5929\u7684\u53D8\u91CF\u6570\u636E",hint:"\u804A\u5929\u53D8\u91CF\u5728\u5F53\u524D\u5BF9\u8BDD\u4E2D\u5171\u4EAB"},{key:"character",label:"\u89D2\u8272\u53D8\u91CF",icon:"fa-user",description:"\u5F53\u524D\u89D2\u8272\u5361\u7684\u53D8\u91CF\u6570\u636E",hint:"\u89D2\u8272\u53D8\u91CF\u7ED1\u5B9A\u5728\u89D2\u8272\u5361\u4E0A"},{key:"global",label:"\u5168\u5C40\u53D8\u91CF",icon:"fa-globe",description:"\u5168\u5C40\u5171\u4EAB\u7684\u53D8\u91CF\u6570\u636E",hint:"\u5168\u5C40\u53D8\u91CF\u5728\u6240\u6709\u5BF9\u8BDD\u4E2D\u5171\u4EAB"}],i=(0,e.ref)("message"),l=(0,e.ref)(0),c=(0,e.computed)(()=>{try{return getLastMessageId()}catch{return-1}}),A=(0,e.computed)(()=>{l.value;try{const Z=te=>getVariables(te);switch(i.value){case"message":{const te=c.value;return te<0?{}:Z({type:"message",message_id:te})||{}}case"chat":return Z({type:"chat"})||{};case"character":return Z({type:"character"})||{};case"global":return Z({type:"global"})||{};default:return{}}}catch{return{}}}),p=(0,e.computed)(()=>Object.keys(A.value||{}).length),C=(0,e.computed)(()=>{const Z=s.find(te=>te.key===i.value);return Z?i.value==="message"?`${Z.description} (\u697C\u5C42 ${c.value})`:Z.description:""}),E=(0,e.computed)(()=>s.find(Z=>Z.key===i.value)?.label||"\u53D8\u91CF"),$=(0,e.computed)(()=>s.find(Z=>Z.key===i.value)?.hint||""),O=()=>{l.value++,toastr.success("\u53D8\u91CF\u5DF2\u5237\u65B0")},w=async Z=>{if(!Z)return;try{return await navigator.clipboard.writeText(Z),void toastr.success(`\u5DF2\u590D\u5236: ${Z}`)}catch{}const te=an(),X=te.createElement("textarea");X.value=Z,X.style.position="fixed",X.style.left="-9999px",X.style.top="-9999px",te.body.appendChild(X),X.focus(),X.select();try{te.execCommand("copy")?toastr.success(`\u5DF2\u590D\u5236: ${Z}`):toastr.error("\u590D\u5236\u5931\u8D25")}catch{toastr.error("\u590D\u5236\u5931\u8D25")}finally{X.remove()}},S=Z=>{t.visible&&Z.key==="Escape"&&o()};try{window.addEventListener("keydown",S)}catch{}return(0,e.onUnmounted)(()=>{try{window.removeEventListener("keydown",S)}catch{}}),(Z,te)=>a.visible?((0,e.openBlock)(),(0,e.createElementBlock)("div",{key:0,class:"variable-viewer-overlay",onClick:(0,e.withModifiers)(o,["self"])},[(0,e.createElementVNode)("div",xS,[(0,e.createElementVNode)("div",{class:"variable-viewer-header"},[te[1]||(te[1]=(0,e.createElementVNode)("div",{class:"variable-viewer-header-icon"},[(0,e.createElementVNode)("i",{class:"fas fa-database"})],-1)),te[2]||(te[2]=(0,e.createElementVNode)("span",{class:"variable-viewer-title"},"\u53D8\u91CF\u67E5\u770B\u5668",-1)),(0,e.createElementVNode)("button",{class:"variable-viewer-close",type:"button",onClick:o},[...te[0]||(te[0]=[(0,e.createElementVNode)("i",{class:"fas fa-times"},null,-1)])])]),(0,e.createElementVNode)("div",hS,[((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(s,X=>(0,e.createElementVNode)("button",{key:X.key,class:(0,e.normalizeClass)(["variable-type-btn",{active:i.value===X.key}]),type:"button",onClick:K=>i.value=X.key},[(0,e.createElementVNode)("i",{class:(0,e.normalizeClass)(["fas",X.icon])},null,2),(0,e.createElementVNode)("span",null,(0,e.toDisplayString)(X.label),1)],10,BS)),64))]),(0,e.createElementVNode)("div",yS,[te[3]||(te[3]=(0,e.createElementVNode)("i",{class:"fas fa-info-circle"},null,-1)),(0,e.createElementVNode)("span",null,(0,e.toDisplayString)(C.value),1)]),(0,e.createElementVNode)("div",kS,[A.value&&Object.keys(A.value).length!==0?((0,e.openBlock)(),(0,e.createElementBlock)("div",NS,[((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(A.value,(X,K)=>((0,e.openBlock)(),(0,e.createBlock)(Pr,{key:K,name:String(K),value:X,path:String(K),onCopy:w},null,8,["name","value","path"]))),128))])):((0,e.openBlock)(),(0,e.createElementBlock)("div",ES,[te[4]||(te[4]=(0,e.createElementVNode)("div",{class:"variable-empty-icon"},[(0,e.createElementVNode)("i",{class:"fas fa-inbox"})],-1)),(0,e.createElementVNode)("span",wS,"\u6682\u65E0"+(0,e.toDisplayString)(E.value)+"\u6570\u636E",1),(0,e.createElementVNode)("span",FS,(0,e.toDisplayString)($.value),1)]))]),(0,e.createElementVNode)("div",VS,[(0,e.createElementVNode)("span",DS,"\u5171 "+(0,e.toDisplayString)(p.value)+" \u4E2A\u9876\u7EA7\u53D8\u91CF",1),(0,e.createElementVNode)("button",{class:"variable-refresh-btn",type:"button",title:"\u5237\u65B0\u53D8\u91CF",onClick:O},[...te[5]||(te[5]=[(0,e.createElementVNode)("i",{class:"fas fa-sync-alt"},null,-1),(0,e.createElementVNode)("span",null,"\u5237\u65B0",-1)])])])])])):(0,e.createCommentVNode)("v-if",!0)}});Fe(9529);const zS=(0,Ye.A)(SS,[["__scopeId","data-v-4785cfbd"]]),MS={class:"preset-auto-fill"},IS={class:"detail-page"},TS={class:"nav-bar"},jS={class:"nav-left"},YS={class:"nav-title"},GS={class:"nav-actions"},US={class:"tab-bar"},WS={class:"inner"},PS={class:"pane"},qS={class:"pane"},_S=(0,e.defineComponent)({__name:"PresetAutoFillSettings",props:{initialTab:{}},emits:["back"],setup(a){const r=a,{addPromptBlock:t}=Vr(),n=(0,e.ref)(r.initialTab||"preset");(0,e.watch)(()=>r.initialTab,c=>{c&&(n.value=c)});const o=(0,e.ref)(null),s=(0,e.computed)(()=>n.value==="autoFill"&&o.value!==null),i=(0,e.computed)(()=>n.value==="autoFill"?"\u81EA\u52A8\u586B\u5145\u7BA1\u7406":"\u9884\u8BBE\u914D\u7F6E"),l=(0,e.ref)(!1);return(c,A)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",MS,[(0,e.createElementVNode)("div",IS,[(0,e.withDirectives)((0,e.createElementVNode)("div",TS,[(0,e.createElementVNode)("div",jS,[(0,e.createElementVNode)("button",{class:"nav-back",type:"button",onClick:A[0]||(A[0]=p=>c.$emit("back"))},[...A[8]||(A[8]=[(0,e.createElementVNode)("i",{class:"fas fa-chevron-left"},null,-1)])])]),(0,e.createElementVNode)("span",YS,(0,e.toDisplayString)(i.value),1),(0,e.createElementVNode)("div",GS,[(0,e.createElementVNode)("button",{class:"nav-text-btn",type:"button",onClick:A[1]||(A[1]=p=>l.value=!0)},"\u53D8\u91CF"),n.value==="preset"?((0,e.openBlock)(),(0,e.createElementBlock)("button",{key:0,class:"nav-btn",type:"button",title:"\u6DFB\u52A0\u63D0\u793A\u8BCD\u5757",onClick:A[2]||(A[2]=(...p)=>(0,e.unref)(t)&&(0,e.unref)(t)(...p))},[...A[9]||(A[9]=[(0,e.createElementVNode)("i",{class:"fas fa-plus"},null,-1)])])):(0,e.createCommentVNode)("v-if",!0)])],512),[[e.vShow,!s.value]]),(0,e.createElementVNode)("div",{class:(0,e.normalizeClass)(["detail-content",{"no-padding":s.value}])},[(0,e.withDirectives)((0,e.createElementVNode)("div",US,[(0,e.createElementVNode)("button",{class:(0,e.normalizeClass)(["tab-btn",{active:n.value==="preset"}]),type:"button",onClick:A[3]||(A[3]=p=>n.value="preset")},[...A[10]||(A[10]=[(0,e.createElementVNode)("i",{class:"fas fa-file-alt"},null,-1),(0,e.createTextVNode)(" \u9884\u8BBE\u914D\u7F6E ",-1)])],2),(0,e.createElementVNode)("button",{class:(0,e.normalizeClass)(["tab-btn",{active:n.value==="autoFill"}]),type:"button",onClick:A[4]||(A[4]=p=>n.value="autoFill")},[...A[11]||(A[11]=[(0,e.createElementVNode)("i",{class:"fas fa-magic"},null,-1),(0,e.createTextVNode)(" \u81EA\u52A8\u586B\u5145\u7BA1\u7406 ",-1)])],2)],512),[[e.vShow,!s.value]]),(0,e.createElementVNode)("div",WS,[(0,e.withDirectives)((0,e.createElementVNode)("div",PS,[(0,e.createVNode)(X7,{onOpenAutoFill:A[5]||(A[5]=p=>n.value="autoFill")})],512),[[e.vShow,n.value==="preset"]]),(0,e.withDirectives)((0,e.createElementVNode)("div",qS,[(0,e.createVNode)(pS,{embedded:!0,onSubviewChange:A[6]||(A[6]=p=>o.value=p)})],512),[[e.vShow,n.value==="autoFill"]])])],2)]),(0,e.createVNode)(zS,{visible:l.value,"onUpdate:visible":A[7]||(A[7]=p=>l.value=p)},null,8,["visible"])]))}});Fe(1572);const $S=(0,Ye.A)(_S,[["__scopeId","data-v-55f9fca0"]]),LS=JSON.parse('{"id":"f2715441-1d0e-48ad-bce8-c0487312bcaf","scriptName":"\u624B\u673A-\u6D88\u606F\u7F8E\u5316","disabled":true,"runOnEdit":true,"findRegex":"/<msg>([^|]+)\\\\|([^|]+)\\\\|text\\\\|([^|]+)\\\\|([^|]+)\\\\|([^<]+)<\\\\/msg>/g","replaceString":"<style>\\n.msg-chat-container {\\n  display: flex;\\n  flex-direction: column;\\n  margin: 12px 0;\\n}\\n\\n.msg-chat-container[data-sender*=\\"{{user}}\\"] .msg-char-bubble,\\n.msg-chat-container:not([data-sender*=\\"{{user}}\\"]) .msg-user-bubble {\\n  display: none;\\n}\\n\\n/* \u5934\u50CF\u884C\u5E03\u5C40\uFF08\u4EC5\u89D2\u8272\u6D88\u606F\u4F7F\u7528\u5934\u50CF\uFF1B\u5934\u50CF\u4F1A\u88AB\u811A\u672C\u7528\u89D2\u8272\u53D8\u91CF\u8986\u76D6\uFF0C\u627E\u4E0D\u5230\u5219\u56DE\u9000\u968F\u673A\u5934\u50CF\u5E93\uFF09 */\\n.msg-row {\\n  display: flex;\\n  align-items: flex-end;\\n  gap: 8px;\\n}\\n\\n.msg-avatar {\\n  width: 40px;\\n  height: 40px;\\n  border-radius: 50%;\\n  object-fit: cover;\\n  border: 2px solid #fff;\\n  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.08);\\n  flex-shrink: 0;\\n}\\n\\n.msg-body {\\n  display: flex;\\n  flex-direction: column;\\n  min-width: 0;\\n}\\n\\n/* \u89D2\u8272\u53D1\u9001\u7684\u6D88\u606F - \u5DE6\u4FA7 */\\n.msg-char-bubble {\\n  max-width: 85%;\\n  display: flex;\\n  flex-direction: column;\\n  align-items: flex-start;\\n  margin-right: auto;\\n}\\n\\n.msg-char-bubble .msg-sender {\\n  font-size: 12px;\\n  color: #888;\\n  margin-bottom: 4px;\\n  margin-left: 48px;\\n  padding-left: 4px;\\n}\\n\\n.msg-char-bubble .msg-bubble {\\n  background: #fff;\\n  color: #333;\\n  padding: 10px 14px;\\n  border-radius: 18px;\\n  border-bottom-left-radius: 4px;\\n  font-size: 14px;\\n  line-height: 1.4;\\n  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);\\n  word-wrap: break-word;\\n  word-break: break-word;\\n}\\n\\n.msg-char-bubble .msg-time {\\n  font-size: 11px;\\n  color: #aaa;\\n  margin-top: 4px;\\n  margin-left: 48px;\\n  padding-left: 4px;\\n}\\n\\n/* \u7528\u6237\u53D1\u9001\u7684\u6D88\u606F - \u53F3\u4FA7 */\\n.msg-user-bubble {\\n  max-width: 85%;\\n  display: flex;\\n  flex-direction: column;\\n  align-items: flex-end;\\n  margin-left: auto;\\n}\\n\\n.msg-user-bubble .msg-sender {\\n  font-size: 12px;\\n  color: #888;\\n  margin-bottom: 4px;\\n  padding-right: 4px;\\n}\\n\\n.msg-user-bubble .msg-bubble {\\n  background: linear-gradient(135deg, #6c8cd5, #4a6fbf);\\n  color: #fff;\\n  padding: 10px 14px;\\n  border-radius: 18px;\\n  border-bottom-right-radius: 4px;\\n  font-size: 14px;\\n  line-height: 1.4;\\n  word-wrap: break-word;\\n  word-break: break-word;\\n}\\n\\n.msg-user-bubble .msg-time {\\n  font-size: 11px;\\n  color: #aaa;\\n  margin-top: 4px;\\n  padding-right: 4px;\\n}\\n</style>\\n\\n<div class=\\"msg-chat-container\\" data-sender=\\"$1\\">\\n  <div class=\\"msg-char-bubble\\">\\n    <div class=\\"msg-sender\\">$1</div>\\n    <div class=\\"msg-row\\">\\n      <img\\n        class=\\"msg-avatar\\"\\n        data-msg-avatar-name=\\"$1\\"\\n        src=\\"https://api.dicebear.com/7.x/avataaars/svg?seed=$1\\"\\n      />\\n      <div class=\\"msg-body\\">\\n        <div class=\\"msg-bubble\\">$3</div>\\n      </div>\\n    </div>\\n    <div class=\\"msg-time\\">$4 $5</div>\\n  </div>\\n  <div class=\\"msg-user-bubble\\">\\n    <div class=\\"msg-sender\\">$1</div>\\n    <div class=\\"msg-bubble\\">$3</div>\\n    <div class=\\"msg-time\\">$4 $5</div>\\n  </div>\\n</div>\\n","trimStrings":[],"placement":[2],"substituteRegex":0,"minDepth":null,"maxDepth":3,"markdownOnly":true,"promptOnly":false}'),RS=JSON.parse('{"id":"8032130d-2bbd-41fe-a454-ce87e81f2af5","scriptName":"\u624B\u673A-\u8868\u60C5\u5305\u7F8E\u5316","disabled":true,"runOnEdit":true,"findRegex":"/<msg>([^|]+)\\\\|([^|]+)\\\\|sticker\\\\|([^|]+)\\\\|([^|]+)\\\\|([^<]+)<\\\\/msg>/g","replaceString":"<style>\\n.msg-sticker-container {\\n  display: flex;\\n  flex-direction: column;\\n  margin: 12px 0;\\n}\\n\\n.msg-sticker-container[data-sender*=\\"{{user}}\\"] .msg-sticker-char,\\n.msg-sticker-container:not([data-sender*=\\"{{user}}\\"]) .msg-sticker-user {\\n  display: none;\\n}\\n\\n/* \u5934\u50CF\u884C\u5E03\u5C40\uFF08\u4EC5\u89D2\u8272\u6D88\u606F\u4F7F\u7528\u5934\u50CF\uFF1B\u5934\u50CF\u4F1A\u88AB\u811A\u672C\u7528\u89D2\u8272\u53D8\u91CF\u8986\u76D6\uFF0C\u627E\u4E0D\u5230\u5219\u56DE\u9000\u968F\u673A\u5934\u50CF\u5E93\uFF09 */\\n.msg-row {\\n  display: flex;\\n  align-items: flex-end;\\n  gap: 8px;\\n}\\n\\n.msg-avatar {\\n  width: 40px;\\n  height: 40px;\\n  border-radius: 50%;\\n  object-fit: cover;\\n  border: 2px solid #fff;\\n  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.08);\\n  flex-shrink: 0;\\n}\\n\\n.msg-body {\\n  display: flex;\\n  flex-direction: column;\\n  min-width: 0;\\n}\\n\\n/* \u89D2\u8272\u53D1\u9001 - \u5DE6\u4FA7 */\\n.msg-sticker-char {\\n  max-width: 85%;\\n  display: flex;\\n  flex-direction: column;\\n  align-items: flex-start;\\n  margin-right: auto;\\n}\\n\\n.msg-sticker-char .msg-sender {\\n  font-size: 12px;\\n  color: #888;\\n  margin-bottom: 4px;\\n  margin-left: 48px;\\n  padding-left: 4px;\\n}\\n\\n.msg-sticker-char .msg-time {\\n  font-size: 11px;\\n  color: #aaa;\\n  margin-top: 4px;\\n  margin-left: 48px;\\n  padding-left: 4px;\\n}\\n\\n/* \u7528\u6237\u53D1\u9001 - \u53F3\u4FA7 */\\n.msg-sticker-user {\\n  max-width: 85%;\\n  display: flex;\\n  flex-direction: column;\\n  align-items: flex-end;\\n  margin-left: auto;\\n}\\n\\n.msg-sticker-user .msg-sender {\\n  font-size: 12px;\\n  color: #888;\\n  margin-bottom: 4px;\\n  padding-right: 4px;\\n}\\n\\n.msg-sticker-user .msg-time {\\n  font-size: 11px;\\n  color: #aaa;\\n  margin-top: 4px;\\n  padding-right: 4px;\\n}\\n\\n/* \u8868\u60C5\u5305\u56FE\u7247 */\\n.msg-sticker-bubble {\\n  padding: 0;\\n  background: none;\\n  box-shadow: none;\\n}\\n\\n.msg-sticker-img {\\n  width: 120px;\\n  height: 120px;\\n  object-fit: contain;\\n  border-radius: 10px;\\n  background: transparent;\\n  display: block;\\n}\\n</style>\\n\\n<div class=\\"msg-sticker-container\\" data-sender=\\"$1\\">\\n  <div class=\\"msg-sticker-char\\">\\n    <div class=\\"msg-sender\\">$1</div>\\n    <div class=\\"msg-row\\">\\n      <img\\n        class=\\"msg-avatar\\"\\n        data-msg-avatar-name=\\"$1\\"\\n        src=\\"https://api.dicebear.com/7.x/avataaars/svg?seed=$1\\"\\n      />\\n      <div class=\\"msg-body\\">\\n        <div class=\\"msg-sticker-bubble\\">\\n          <img\\n            class=\\"msg-sticker-img\\"\\n            data-msg-sticker-name=\\"$3\\"\\n            src=\\"https://api.dicebear.com/7.x/thumbs/svg?seed=$3\\"\\n            alt=\\"$3\\"\\n            title=\\"$3\\"\\n          />\\n        </div>\\n      </div>\\n    </div>\\n    <div class=\\"msg-time\\">$4 $5</div>\\n  </div>\\n  <div class=\\"msg-sticker-user\\">\\n    <div class=\\"msg-sender\\">$1</div>\\n    <div class=\\"msg-sticker-bubble\\">\\n      <img\\n        class=\\"msg-sticker-img\\"\\n        data-msg-sticker-name=\\"$3\\"\\n        src=\\"https://api.dicebear.com/7.x/thumbs/svg?seed=$3\\"\\n        alt=\\"$3\\"\\n        title=\\"$3\\"\\n      />\\n    </div>\\n    <div class=\\"msg-time\\">$4 $5</div>\\n  </div>\\n</div>\\n","trimStrings":[],"placement":[2],"substituteRegex":0,"minDepth":null,"maxDepth":3,"markdownOnly":true,"promptOnly":false}'),OS=JSON.parse('{"id":"bf78b9ca-27c8-4421-92b3-57c4c52930df","scriptName":"\u624B\u673A-\u8F6C\u8D26\u7F8E\u5316","disabled":true,"runOnEdit":true,"findRegex":"/<msg>([^|]+)\\\\|([^|]+)\\\\|transfer\\\\|([^|]+)\\\\|([^|]+)\\\\|([^<]+)<\\\\/msg>/g","replaceString":"<style>\\n.msg-transfer-container {\\n  display: flex;\\n  flex-direction: column;\\n  margin: 12px 0;\\n}\\n\\n.msg-transfer-container[data-sender*=\\"{{user}}\\"] .msg-transfer-char,\\n.msg-transfer-container:not([data-sender*=\\"{{user}}\\"]) .msg-transfer-user {\\n  display: none;\\n}\\n\\n/* \u5934\u50CF\u884C\u5E03\u5C40\uFF08\u4EC5\u89D2\u8272\u6D88\u606F\u4F7F\u7528\u5934\u50CF\uFF1B\u5934\u50CF\u4F1A\u88AB\u811A\u672C\u7528\u89D2\u8272\u53D8\u91CF\u8986\u76D6\uFF0C\u627E\u4E0D\u5230\u5219\u56DE\u9000\u968F\u673A\u5934\u50CF\u5E93\uFF09 */\\n.msg-row {\\n  display: flex;\\n  align-items: flex-end;\\n  gap: 8px;\\n}\\n\\n.msg-avatar {\\n  width: 40px;\\n  height: 40px;\\n  border-radius: 50%;\\n  object-fit: cover;\\n  border: 2px solid #fff;\\n  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.08);\\n  flex-shrink: 0;\\n}\\n\\n.msg-body {\\n  display: flex;\\n  flex-direction: column;\\n  min-width: 0;\\n}\\n\\n/* \u89D2\u8272\u53D1\u9001 - \u5DE6\u4FA7 */\\n.msg-transfer-char {\\n  max-width: 85%;\\n  display: flex;\\n  flex-direction: column;\\n  align-items: flex-start;\\n  margin-right: auto;\\n}\\n\\n.msg-transfer-char .msg-sender {\\n  font-size: 12px;\\n  color: #888;\\n  margin-bottom: 4px;\\n  margin-left: 48px;\\n  padding-left: 4px;\\n}\\n\\n.msg-transfer-char .msg-time {\\n  font-size: 11px;\\n  color: #aaa;\\n  margin-top: 4px;\\n  margin-left: 48px;\\n  padding-left: 4px;\\n}\\n\\n/* \u7528\u6237\u53D1\u9001 - \u53F3\u4FA7 */\\n.msg-transfer-user {\\n  max-width: 85%;\\n  display: flex;\\n  flex-direction: column;\\n  align-items: flex-end;\\n  margin-left: auto;\\n}\\n\\n.msg-transfer-user .msg-sender {\\n  font-size: 12px;\\n  color: #888;\\n  margin-bottom: 4px;\\n  padding-right: 4px;\\n}\\n\\n.msg-transfer-user .msg-time {\\n  font-size: 11px;\\n  color: #aaa;\\n  margin-top: 4px;\\n  padding-right: 4px;\\n}\\n\\n/* \u8F6C\u8D26\u5361\u7247 */\\n.msg-transfer-card {\\n  display: flex;\\n  flex-direction: column;\\n  width: 240px;\\n  max-width: 100%;\\n  border-radius: 12px;\\n  overflow: hidden;\\n  border: 1px solid rgba(0, 0, 0, 0.08);\\n  box-shadow: 0 2px 8px rgba(245, 178, 115, 0.14);\\n}\\n\\n.msg-transfer-main {\\n  display: flex;\\n  align-items: center;\\n  gap: 10px;\\n  padding: 14px 14px 12px;\\n  background-color: #f5b273;\\n}\\n\\n.msg-transfer-icon {\\n  width: 32px;\\n  height: 32px;\\n  border-radius: 50%;\\n  border: 2px solid rgba(255, 255, 255, 0.95);\\n  display: flex;\\n  align-items: center;\\n  justify-content: center;\\n  color: rgba(255, 255, 255, 0.95);\\n  font-size: 14px;\\n  flex-shrink: 0;\\n}\\n\\n.msg-transfer-info {\\n  flex: 1;\\n  min-width: 0;\\n}\\n\\n.msg-transfer-amount {\\n  font-size: 18px;\\n  font-weight: 700;\\n  color: rgba(255, 255, 255, 0.98);\\n}\\n\\n.msg-transfer-footer {\\n  background: #ffffff;\\n  border-top: 1px solid rgba(0, 0, 0, 0.06);\\n  padding: 6px 12px 8px;\\n}\\n\\n.msg-transfer-label {\\n  font-size: 12px;\\n  color: #999;\\n}\\n</style>\\n\\n<div class=\\"msg-transfer-container\\" data-sender=\\"$1\\">\\n  <div class=\\"msg-transfer-char\\">\\n    <div class=\\"msg-sender\\">$1</div>\\n    <div class=\\"msg-row\\">\\n      <img\\n        class=\\"msg-avatar\\"\\n        data-msg-avatar-name=\\"$1\\"\\n        src=\\"https://api.dicebear.com/7.x/avataaars/svg?seed=$1\\"\\n      />\\n      <div class=\\"msg-body\\">\\n        <div class=\\"msg-transfer-card\\">\\n          <div class=\\"msg-transfer-main\\">\\n            <div class=\\"msg-transfer-icon\\"><i class=\\"fas fa-exchange-alt\\"></i></div>\\n            <div class=\\"msg-transfer-info\\">\\n              <div class=\\"msg-transfer-amount\\">\uFFE5$3</div>\\n            </div>\\n          </div>\\n          <div class=\\"msg-transfer-footer\\">\\n            <div class=\\"msg-transfer-label\\">\u8F6C\u8D26</div>\\n          </div>\\n        </div>\\n      </div>\\n    </div>\\n    <div class=\\"msg-time\\">$4 $5</div>\\n  </div>\\n  <div class=\\"msg-transfer-user\\">\\n    <div class=\\"msg-sender\\">$1</div>\\n    <div class=\\"msg-transfer-card\\">\\n      <div class=\\"msg-transfer-main\\">\\n        <div class=\\"msg-transfer-icon\\"><i class=\\"fas fa-exchange-alt\\"></i></div>\\n        <div class=\\"msg-transfer-info\\">\\n          <div class=\\"msg-transfer-amount\\">\uFFE5$3</div>\\n        </div>\\n      </div>\\n      <div class=\\"msg-transfer-footer\\">\\n        <div class=\\"msg-transfer-label\\">\u8F6C\u8D26</div>\\n      </div>\\n    </div>\\n    <div class=\\"msg-time\\">$4 $5</div>\\n  </div>\\n</div>\\n","trimStrings":[],"placement":[2],"substituteRegex":0,"minDepth":null,"maxDepth":3,"markdownOnly":true,"promptOnly":false}'),XS=JSON.parse('{"id":"40631dc8-f80d-431c-a771-a036aec62c80","scriptName":"\u624B\u673A-\u6587\u4EF6\u7F8E\u5316","disabled":true,"runOnEdit":true,"findRegex":"/<msg>([^|]+)\\\\|([^|]+)\\\\|file\\\\|([^$]+)\\\\$([^$]+)\\\\$([^|]*)\\\\|([^|]+)\\\\|([^<]+)<\\\\/msg>/g","replaceString":"<style>\\n.msg-file-container {\\n  display: flex;\\n  flex-direction: column;\\n  margin: 12px 0;\\n}\\n\\n.msg-file-container[data-sender*=\\"{{user}}\\"] .msg-file-char,\\n.msg-file-container:not([data-sender*=\\"{{user}}\\"]) .msg-file-user {\\n  display: none;\\n}\\n\\n/* \u5934\u50CF\u884C\u5E03\u5C40\uFF08\u4EC5\u89D2\u8272\u6D88\u606F\u4F7F\u7528\u5934\u50CF\uFF1B\u5934\u50CF\u4F1A\u88AB\u811A\u672C\u7528\u89D2\u8272\u53D8\u91CF\u8986\u76D6\uFF0C\u627E\u4E0D\u5230\u5219\u56DE\u9000\u968F\u673A\u5934\u50CF\u5E93\uFF09 */\\n.msg-row {\\n  display: flex;\\n  align-items: flex-end;\\n  gap: 8px;\\n}\\n\\n.msg-avatar {\\n  width: 40px;\\n  height: 40px;\\n  border-radius: 50%;\\n  object-fit: cover;\\n  border: 2px solid #fff;\\n  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.08);\\n  flex-shrink: 0;\\n}\\n\\n.msg-body {\\n  display: flex;\\n  flex-direction: column;\\n  min-width: 0;\\n}\\n\\n/* \u89D2\u8272\u53D1\u9001 - \u5DE6\u4FA7 */\\n.msg-file-char {\\n  max-width: 85%;\\n  display: flex;\\n  flex-direction: column;\\n  align-items: flex-start;\\n  margin-right: auto;\\n}\\n\\n.msg-file-char .msg-sender {\\n  font-size: 12px;\\n  color: #888;\\n  margin-bottom: 4px;\\n  padding-left: 4px;\\n}\\n\\n.msg-file-char .msg-time {\\n  font-size: 11px;\\n  color: #aaa;\\n  margin-top: 4px;\\n  margin-left: 48px;\\n  padding-left: 4px;\\n}\\n\\n/* \u7528\u6237\u53D1\u9001 - \u53F3\u4FA7 */\\n.msg-file-user {\\n  max-width: 85%;\\n  display: flex;\\n  flex-direction: column;\\n  align-items: flex-end;\\n  margin-left: auto;\\n}\\n\\n.msg-file-user .msg-sender {\\n  font-size: 12px;\\n  color: #888;\\n  margin-bottom: 4px;\\n  padding-right: 4px;\\n}\\n\\n.msg-file-user .msg-time {\\n  font-size: 11px;\\n  color: #aaa;\\n  margin-top: 4px;\\n  padding-right: 4px;\\n}\\n\\n/* \u6587\u4EF6\u5361\u7247 */\\n.msg-file-card {\\n  display: flex;\\n  padding: 10px;\\n  background: white;\\n  border-radius: 12px;\\n  width: 200px;\\n  align-items: center;\\n  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);\\n}\\n\\n.msg-file-icon {\\n  width: 36px;\\n  height: 36px;\\n  border-radius: 8px;\\n  display: flex;\\n  align-items: center;\\n  justify-content: center;\\n  margin-right: 10px;\\n  flex-shrink: 0;\\n  background: #999;\\n}\\n\\n.msg-file-icon svg {\\n  width: 20px;\\n  height: 20px;\\n}\\n\\n.msg-file-info {\\n  flex: 1;\\n  min-width: 0;\\n}\\n\\n.msg-file-name {\\n  font-size: 13px;\\n  color: #333;\\n  font-weight: 500;\\n  white-space: nowrap;\\n  overflow: hidden;\\n  text-overflow: ellipsis;\\n}\\n\\n.msg-file-size {\\n  font-size: 11px;\\n  color: rgba(17, 24, 39, 0.7);\\n  margin-top: 2px;\\n}\\n</style>\\n\\n<div class=\\"msg-file-container\\" data-sender=\\"$1\\">\\n  <div class=\\"msg-file-char\\">\\n    <div class=\\"msg-row\\">\\n      <img\\n        class=\\"msg-avatar\\"\\n        data-msg-avatar-name=\\"$1\\"\\n        src=\\"https://api.dicebear.com/7.x/avataaars/svg?seed=$1\\"\\n      />\\n      <div class=\\"msg-body\\">\\n        <div class=\\"msg-sender\\">$1</div>\\n        <div class=\\"msg-file-card\\">\\n          <div class=\\"msg-file-icon\\">\\n            <svg viewBox=\\"0 0 24 24\\" fill=\\"white\\">\\n              <path d=\\"M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z\\" />\\n            </svg>\\n          </div>\\n          <div class=\\"msg-file-info\\">\\n            <div class=\\"msg-file-name\\">$3</div>\\n            <div class=\\"msg-file-size\\">$4</div>\\n          </div>\\n        </div>\\n      </div>\\n    </div>\\n    <div class=\\"msg-time\\">$6 $7</div>\\n  </div>\\n  <div class=\\"msg-file-user\\">\\n    <div class=\\"msg-sender\\">$1</div>\\n    <div class=\\"msg-file-card\\">\\n      <div class=\\"msg-file-icon\\">\\n        <svg viewBox=\\"0 0 24 24\\" fill=\\"white\\">\\n          <path d=\\"M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z\\" />\\n        </svg>\\n      </div>\\n      <div class=\\"msg-file-info\\">\\n        <div class=\\"msg-file-name\\">$3</div>\\n        <div class=\\"msg-file-size\\">$4</div>\\n      </div>\\n    </div>\\n    <div class=\\"msg-time\\">$6 $7</div>\\n  </div>\\n</div>\\n","trimStrings":[],"placement":[2],"substituteRegex":0,"minDepth":null,"maxDepth":3,"markdownOnly":true,"promptOnly":false}'),QS=JSON.parse('{"id":"81b241b6-c3a6-4fba-9ea5-d2531bd53d44","scriptName":"\u624B\u673A-\u6587\u5B57\u56FE\u50CF\u7F8E\u5316","disabled":true,"runOnEdit":true,"findRegex":"/<msg>([^|]+)\\\\|([^|]+)\\\\|imgdesc\\\\|([^|]+)\\\\|([^|]+)\\\\|([^|]+)(?:\\\\|([^<]+))?<\\\\/msg>/g","replaceString":"<style>\\n.msg-imgdesc-container {\\n  display: flex;\\n  flex-direction: column;\\n  margin: 12px 0;\\n}\\n\\n.msg-imgdesc-container[data-sender*=\\"{{user}}\\"] .msg-imgdesc-char,\\n.msg-imgdesc-container:not([data-sender*=\\"{{user}}\\"]) .msg-imgdesc-user {\\n  display: none;\\n}\\n\\n/* \u5934\u50CF\u884C\u5E03\u5C40\uFF08\u4EC5\u89D2\u8272\u6D88\u606F\u4F7F\u7528\u5934\u50CF\uFF1B\u5934\u50CF\u4F1A\u88AB\u811A\u672C\u7528\u89D2\u8272\u53D8\u91CF\u8986\u76D6\uFF0C\u627E\u4E0D\u5230\u5219\u56DE\u9000\u968F\u673A\u5934\u50CF\u5E93\uFF09 */\\n.msg-row {\\n  display: flex;\\n  align-items: flex-end;\\n  gap: 8px;\\n}\\n\\n.msg-avatar {\\n  width: 40px;\\n  height: 40px;\\n  border-radius: 50%;\\n  object-fit: cover;\\n  border: 2px solid #fff;\\n  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.08);\\n  flex-shrink: 0;\\n}\\n\\n.msg-body {\\n  display: flex;\\n  flex-direction: column;\\n  min-width: 0;\\n}\\n\\n/* \u89D2\u8272\u53D1\u9001 - \u5DE6\u4FA7 */\\n.msg-imgdesc-char {\\n  max-width: 85%;\\n  display: flex;\\n  flex-direction: column;\\n  align-items: flex-start;\\n  margin-right: auto;\\n}\\n\\n.msg-imgdesc-char .msg-sender {\\n  font-size: 12px;\\n  color: #888;\\n  margin-bottom: 4px;\\n  margin-left: 48px;\\n  padding-left: 4px;\\n}\\n\\n/* \u6587\u5B57\u56FE\u50CF\uFF08\u906E\u7F69\u5F62\u5F0F\uFF09\uFF1A\u70B9\u51FB\u663E\u793A\uFF0C\u518D\u70B9\u51FB\u9690\u85CF */\\n.msg-text-image {\\n  position: relative;\\n  width: clamp(240px, 70vw, 320px);\\n  aspect-ratio: 4 / 3;\\n  border-radius: 18px;\\n  overflow: hidden;\\n  cursor: pointer;\\n}\\n\\n.msg-imgdesc-char .msg-text-image {\\n  border-bottom-left-radius: 4px;\\n  background: #f5f5f5;\\n}\\n\\n.msg-imgdesc-char .msg-time {\\n  font-size: 11px;\\n  color: #aaa;\\n  margin-top: 4px;\\n  margin-left: 48px;\\n  padding-left: 4px;\\n}\\n\\n/* \u7528\u6237\u53D1\u9001 - \u53F3\u4FA7 */\\n.msg-imgdesc-user {\\n  max-width: 85%;\\n  display: flex;\\n  flex-direction: column;\\n  align-items: flex-end;\\n  margin-left: auto;\\n}\\n\\n.msg-imgdesc-user .msg-sender {\\n  font-size: 12px;\\n  color: #888;\\n  margin-bottom: 4px;\\n  padding-right: 4px;\\n}\\n\\n.msg-imgdesc-user .msg-text-image {\\n  border-bottom-right-radius: 4px;\\n  background: rgba(255, 255, 255, 0.15);\\n}\\n\\n.msg-imgdesc-user .msg-time {\\n  font-size: 11px;\\n  color: #aaa;\\n  margin-top: 4px;\\n  padding-right: 4px;\\n}\\n\\n.msg-text-image summary {\\n  display: block;\\n  height: 100%;\\n  list-style: none;\\n  outline: none;\\n}\\n\\n.msg-text-image summary::-webkit-details-marker {\\n  display: none;\\n}\\n\\n.msg-text-image-mask {\\n  position: absolute;\\n  inset: 0;\\n  background: linear-gradient(135deg, #e8e8e8 0%, #d0d0d0 100%);\\n  display: flex;\\n  flex-direction: column;\\n  align-items: center;\\n  justify-content: center;\\n  gap: 8px;\\n  transition: opacity 0.2s ease, visibility 0.2s ease;\\n  z-index: 2;\\n}\\n\\n.msg-imgdesc-user .msg-text-image-mask {\\n  background: linear-gradient(135deg, rgba(108, 140, 213, 0.8) 0%, rgba(74, 111, 191, 0.8) 100%);\\n}\\n\\n.msg-text-image-icon {\\n  width: 48px;\\n  height: 48px;\\n  background: rgba(255, 255, 255, 0.9);\\n  border-radius: 50%;\\n  display: flex;\\n  align-items: center;\\n  justify-content: center;\\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);\\n}\\n\\n.msg-text-image-icon i {\\n  font-size: 20px;\\n  color: #6c8cd5;\\n}\\n\\n.msg-text-image-hint {\\n  font-size: 12px;\\n  color: #666;\\n  background: rgba(255, 255, 255, 0.8);\\n  padding: 4px 12px;\\n  border-radius: 12px;\\n}\\n\\n.msg-imgdesc-user .msg-text-image-hint {\\n  color: #4a6fbf;\\n}\\n\\n.msg-text-image-open-hint {\\n  position: absolute;\\n  left: 50%;\\n  bottom: 10px;\\n  transform: translateX(-50%);\\n  display: none;\\n  z-index: 3;\\n}\\n\\n.msg-text-image[open] .msg-text-image-open-hint {\\n  display: inline-block;\\n}\\n\\n.msg-text-image-text {\\n  position: absolute;\\n  inset: 0;\\n  padding: 14px;\\n  box-sizing: border-box;\\n  font-size: 13px;\\n  line-height: 1.6;\\n  color: #333;\\n  opacity: 0;\\n  transition: opacity 0.2s ease;\\n  z-index: 1;\\n  overflow: auto;\\n  -webkit-overflow-scrolling: touch;\\n  word-break: break-word;\\n}\\n\\n.msg-imgdesc-user .msg-text-image-text {\\n  color: #fff;\\n}\\n\\n.msg-text-image[open] .msg-text-image-mask {\\n  opacity: 0;\\n  visibility: hidden;\\n}\\n\\n.msg-text-image[open] .msg-text-image-text {\\n  opacity: 1;\\n}\\n</style>\\n\\n<div class=\\"msg-imgdesc-container\\" data-sender=\\"$1\\">\\n  <div class=\\"msg-imgdesc-char\\">\\n    <div class=\\"msg-sender\\">$1</div>\\n    <div class=\\"msg-row\\">\\n      <img\\n        class=\\"msg-avatar\\"\\n        data-msg-avatar-name=\\"$1\\"\\n        src=\\"https://api.dicebear.com/7.x/avataaars/svg?seed=$1\\"\\n      />\\n      <div class=\\"msg-body\\">\\n        <details class=\\"msg-text-image\\">\\n          <summary>\\n            <div class=\\"msg-text-image-mask\\">\\n              <div class=\\"msg-text-image-icon\\"><i class=\\"fas fa-image\\"></i></div>\\n              <div class=\\"msg-text-image-hint\\">\u70B9\u51FB\u67E5\u770B\u56FE\u7247\u63CF\u8FF0</div>\\n            </div>\\n            <div class=\\"msg-text-image-open-hint msg-text-image-hint\\">\u70B9\u51FB\u9690\u85CF</div>\\n            <div class=\\"msg-text-image-text\\">$3</div>\\n          </summary>\\n        </details>\\n      </div>\\n    </div>\\n    <div class=\\"msg-time\\">$4 $5</div>\\n  </div>\\n  <div class=\\"msg-imgdesc-user\\">\\n    <div class=\\"msg-sender\\">$1</div>\\n    <details class=\\"msg-text-image\\">\\n      <summary>\\n        <div class=\\"msg-text-image-mask\\">\\n          <div class=\\"msg-text-image-icon\\"><i class=\\"fas fa-image\\"></i></div>\\n          <div class=\\"msg-text-image-hint\\">\u70B9\u51FB\u67E5\u770B\u56FE\u7247\u63CF\u8FF0</div>\\n        </div>\\n        <div class=\\"msg-text-image-open-hint msg-text-image-hint\\">\u70B9\u51FB\u9690\u85CF</div>\\n        <div class=\\"msg-text-image-text\\">$3</div>\\n      </summary>\\n    </details>\\n    <div class=\\"msg-time\\">$4 $5</div>\\n  </div>\\n</div>\\n","trimStrings":[],"placement":[2],"substituteRegex":0,"minDepth":null,"maxDepth":3,"markdownOnly":true,"promptOnly":false}'),ZS=JSON.parse(`{"id":"5afe90f8-c46d-4d74-a955-a1857d506888","scriptName":"\u624B\u673A-\u52A0\u597D\u53CB","disabled":true,"runOnEdit":true,"findRegex":"/<add>([^|]+)\\\\|([^|]+)\\\\|([^<|]+)<\\\\/add>/g","replaceString":"\`\`\`html\\n<!DOCTYPE html>\\n<html lang=\\"zh-CN\\">\\n  <head>\\n    <meta charset=\\"UTF-8\\" />\\n    <meta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1.0\\" />\\n    <title>\u52A0\u597D\u53CB</title>\\n    <link\\n      rel=\\"stylesheet\\"\\n      href=\\"https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css\\"\\n      crossorigin=\\"anonymous\\"\\n      referrerpolicy=\\"no-referrer\\"\\n    />\\n    <style>\\n      * {\\n        box-sizing: border-box;\\n      }\\n\\n      html,\\n      body {\\n        margin: 0;\\n        padding: 0;\\n      }\\n\\n      body {\\n        background: transparent;\\n        padding: 10px;\\n        font-family: -apple-system, BlinkMacSystemFont, 'Helvetica Neue', 'PingFang SC',\\n          'Microsoft YaHei', sans-serif;\\n      }\\n\\n      .add-wrap {\\n        width: 100%;\\n        max-width: 380px;\\n        margin: 0 auto;\\n      }\\n\\n      .add-card {\\n        background: #0b0f14;\\n        border: 1px solid rgba(255, 255, 255, 0.08);\\n        border-radius: 18px;\\n        padding: 14px;\\n        box-shadow: 0 10px 28px rgba(0, 0, 0, 0.25);\\n        color: rgba(255, 255, 255, 0.92);\\n      }\\n\\n      .add-top {\\n        display: flex;\\n        align-items: center;\\n        gap: 12px;\\n      }\\n\\n      .add-avatar {\\n        width: 62px;\\n        height: 62px;\\n        border-radius: 50%;\\n        border: 2px solid rgba(255, 255, 255, 0.14);\\n        box-shadow: 0 8px 18px rgba(0, 0, 0, 0.35);\\n        background: rgba(148, 163, 184, 0.18);\\n        background-size: cover;\\n        background-position: center;\\n        flex-shrink: 0;\\n        cursor: pointer;\\n        position: relative;\\n      }\\n\\n      .add-avatar-hint {\\n        position: absolute;\\n        left: 50%;\\n        bottom: -10px;\\n        transform: translateX(-50%);\\n        background: rgba(255, 255, 255, 0.1);\\n        border: 1px solid rgba(255, 255, 255, 0.1);\\n        color: rgba(255, 255, 255, 0.86);\\n        font-size: 10px;\\n        padding: 3px 8px;\\n        border-radius: 999px;\\n        white-space: nowrap;\\n        pointer-events: none;\\n      }\\n\\n      .add-meta {\\n        flex: 1;\\n        min-width: 0;\\n      }\\n\\n      .add-name-row {\\n        display: flex;\\n        align-items: baseline;\\n        gap: 8px;\\n        min-width: 0;\\n      }\\n\\n      .add-name {\\n        font-size: 15px;\\n        font-weight: 700;\\n        letter-spacing: 0.2px;\\n        color: rgba(255, 255, 255, 0.94);\\n        white-space: nowrap;\\n        overflow: hidden;\\n        text-overflow: ellipsis;\\n      }\\n\\n      .add-handle {\\n        font-size: 12px;\\n        color: rgba(255, 255, 255, 0.55);\\n        white-space: nowrap;\\n        overflow: hidden;\\n        text-overflow: ellipsis;\\n      }\\n\\n      .add-subtitle {\\n        margin-top: 2px;\\n        font-size: 11px;\\n        color: rgba(255, 255, 255, 0.45);\\n      }\\n\\n      .add-style {\\n        margin-top: 10px;\\n        padding: 10px 12px;\\n        border-radius: 14px;\\n        background: rgba(255, 255, 255, 0.06);\\n        border: 1px solid rgba(255, 255, 255, 0.08);\\n        color: rgba(255, 255, 255, 0.86);\\n        font-size: 13px;\\n        line-height: 1.55;\\n        word-break: break-word;\\n        white-space: pre-wrap;\\n      }\\n\\n      .add-actions {\\n        margin-top: 12px;\\n        display: flex;\\n        justify-content: flex-end;\\n      }\\n\\n      .add-btn {\\n        appearance: none;\\n        border: 1px solid rgba(255, 255, 255, 0.14);\\n        background: rgba(255, 255, 255, 0.08);\\n        color: rgba(255, 255, 255, 0.9);\\n        font-size: 13px;\\n        padding: 8px 12px;\\n        border-radius: 12px;\\n        cursor: pointer;\\n        user-select: none;\\n      }\\n\\n      .add-btn:active {\\n        transform: translateY(1px);\\n      }\\n\\n      .add-btn[disabled] {\\n        opacity: 0.5;\\n        cursor: not-allowed;\\n      }\\n\\n      .add-btn-emoji {\\n        margin-right: 6px;\\n      }\\n\\n      .add-btn i {\\n        margin-right: 6px;\\n        font-size: 14px;\\n        line-height: 1;\\n      }\\n\\n      .add-modal-backdrop {\\n        position: fixed;\\n        inset: 0;\\n        background: rgba(0, 0, 0, 0.55);\\n        z-index: 9999;\\n        display: none;\\n      }\\n\\n      .add-modal {\\n        position: fixed;\\n        left: 50%;\\n        top: 50%;\\n        transform: translate(-50%, -50%);\\n        width: min(520px, 92vw);\\n        max-height: min(86vh, 720px);\\n        background: #0b0f14;\\n        border: 1px solid rgba(255, 255, 255, 0.1);\\n        border-radius: 18px;\\n        box-shadow: 0 18px 50px rgba(0, 0, 0, 0.45);\\n        z-index: 10000;\\n        display: none;\\n        overflow: hidden;\\n        color: rgba(255, 255, 255, 0.92);\\n        flex-direction: column;\\n      }\\n\\n      .add-modal-header {\\n        display: flex;\\n        align-items: center;\\n        justify-content: space-between;\\n        padding: 12px 12px 10px;\\n        border-bottom: 1px solid rgba(255, 255, 255, 0.08);\\n      }\\n\\n      .add-modal-title {\\n        font-size: 13px;\\n        font-weight: 700;\\n      }\\n\\n      .add-modal-close {\\n        appearance: none;\\n        border: 1px solid rgba(255, 255, 255, 0.12);\\n        background: rgba(255, 255, 255, 0.06);\\n        color: rgba(255, 255, 255, 0.9);\\n        font-size: 12px;\\n        padding: 6px 10px;\\n        border-radius: 999px;\\n        cursor: pointer;\\n      }\\n\\n      .add-modal-body {\\n        padding: 12px;\\n        overflow: auto;\\n        -webkit-overflow-scrolling: touch;\\n        flex: 1;\\n      }\\n\\n      .add-modal-row {\\n        display: flex;\\n        gap: 10px;\\n        align-items: center;\\n      }\\n\\n      .add-modal-input {\\n        flex: 1;\\n        min-width: 0;\\n        border: 1px solid rgba(255, 255, 255, 0.12);\\n        background: rgba(255, 255, 255, 0.06);\\n        color: rgba(255, 255, 255, 0.92);\\n        border-radius: 12px;\\n        padding: 10px 12px;\\n        font-size: 13px;\\n        outline: none;\\n        box-sizing: border-box;\\n      }\\n\\n      .add-modal-btn {\\n        appearance: none;\\n        border: 1px solid rgba(255, 255, 255, 0.14);\\n        background: rgba(255, 255, 255, 0.1);\\n        color: rgba(255, 255, 255, 0.92);\\n        font-size: 13px;\\n        padding: 10px 12px;\\n        border-radius: 12px;\\n        cursor: pointer;\\n        user-select: none;\\n        white-space: nowrap;\\n      }\\n\\n      .add-modal-hint {\\n        margin-top: 10px;\\n        font-size: 12px;\\n        color: rgba(255, 255, 255, 0.55);\\n      }\\n\\n      .add-modal-error {\\n        margin-top: 10px;\\n        font-size: 12px;\\n        color: rgba(255, 180, 180, 0.9);\\n        display: none;\\n      }\\n\\n      .add-avatar-grid {\\n        margin-top: 10px;\\n        display: grid;\\n        grid-template-columns: repeat(auto-fill, minmax(54px, 1fr));\\n        gap: 10px;\\n      }\\n\\n      .add-avatar-item {\\n        width: 54px;\\n        height: 54px;\\n        border-radius: 14px;\\n        overflow: hidden;\\n        border: 1px solid rgba(255, 255, 255, 0.1);\\n        background: rgba(255, 255, 255, 0.06);\\n        cursor: pointer;\\n        padding: 0;\\n      }\\n\\n      .add-avatar-item img {\\n        width: 100%;\\n        height: 100%;\\n        display: block;\\n        object-fit: cover;\\n      }\\n    </style>\\n  </head>\\n  <body>\\n    <div class=\\"add-wrap\\" data-add-root=\\"1\\" data-add-name=\\"$1\\" data-add-handle=\\"$2\\">\\n      <div class=\\"add-card\\">\\n        <div class=\\"add-top\\">\\n          <div class=\\"add-avatar\\" data-add-avatar=\\"1\\" data-avatar-name=\\"$1\\" role=\\"button\\" tabindex=\\"0\\">\\n            <span class=\\"add-avatar-hint\\">\u70B9\u51FB\u66F4\u6362\u5934\u50CF</span>\\n          </div>\\n          <div class=\\"add-meta\\">\\n            <div class=\\"add-name-row\\">\\n              <div class=\\"add-name\\">$1</div>\\n              <div class=\\"add-handle\\">@$2</div>\\n            </div>\\n            <div class=\\"add-subtitle\\">\u2795 \u65B0\u597D\u53CB\u540D\u7247</div>\\n          </div>\\n        </div>\\n\\n        <div class=\\"add-style\\">$3</div>\\n\\n        <div class=\\"add-actions\\">\\n          <button class=\\"add-btn\\" type=\\"button\\" data-add-commit=\\"1\\">\\n            <span class=\\"add-btn-emoji\\" aria-hidden=\\"true\\">\u2795</span>\u6DFB\u52A0\u597D\u53CB\\n          </button>\\n        </div>\\n      </div>\\n    </div>\\n\\n    <div id=\\"add-avatar-modal-backdrop\\" class=\\"add-modal-backdrop\\" aria-hidden=\\"true\\"></div>\\n    <div id=\\"add-avatar-modal\\" class=\\"add-modal\\" role=\\"dialog\\" aria-modal=\\"true\\" aria-label=\\"\u9009\u62E9\u5934\u50CF\\">\\n      <div class=\\"add-modal-header\\">\\n        <div class=\\"add-modal-title\\">\u9009\u62E9\u5934\u50CF</div>\\n        <button class=\\"add-modal-close\\" type=\\"button\\" id=\\"add-avatar-modal-close\\">\u5173\u95ED</button>\\n      </div>\\n      <div class=\\"add-modal-body\\">\\n        <div class=\\"add-modal-row\\">\\n          <input\\n            id=\\"add-avatar-url\\"\\n            class=\\"add-modal-input\\"\\n            type=\\"text\\"\\n            inputmode=\\"url\\"\\n            placeholder=\\"\u8F93\u5165\u5934\u50CF\u94FE\u63A5\uFF08\u53EF\u9009\uFF09\\"\\n            autocomplete=\\"off\\"\\n          />\\n          <button id=\\"add-avatar-url-use\\" class=\\"add-modal-btn\\" type=\\"button\\">\u4F7F\u7528\u94FE\u63A5</button>\\n        </div>\\n        <div class=\\"add-modal-error\\" id=\\"add-avatar-error\\"></div>\\n        <div class=\\"add-modal-hint\\">\u4E0B\u65B9\u4E3A\u89D2\u8272\u53D8\u91CF \`phone_data.randomAvatars\` \u7684\u5934\u50CF\u5E93\uFF08\u70B9\u51FB\u5373\u53EF\u4F7F\u7528\uFF09\u3002</div>\\n        <div class=\\"add-avatar-grid\\" id=\\"add-avatar-grid\\"></div>\\n      </div>\\n    </div>\\n\\n    <script>\\n      (function () {\\n        function resolveApiHost() {\\n          const candidates = [];\\n          try {\\n            candidates.push(window);\\n          } catch (e) {}\\n\\n          try {\\n            let w = window;\\n            for (let i = 0; i < 8; i++) {\\n              const p = w.parent;\\n              if (!p || p === w) break;\\n              candidates.push(p);\\n              w = p;\\n            }\\n          } catch (e) {}\\n\\n          try {\\n            if (window.top) candidates.push(window.top);\\n          } catch (e) {}\\n\\n          try {\\n            if (window.opener) candidates.push(window.opener);\\n          } catch (e) {}\\n\\n          function pick(c) {\\n            if (!c) return null;\\n            try {\\n              if (typeof c.getVariables === 'function' || typeof c.insertOrAssignVariables === 'function') return c;\\n            } catch (e) {}\\n            try {\\n              const th = c.TavernHelper;\\n              if (th && (typeof th.getVariables === 'function' || typeof th.insertOrAssignVariables === 'function')) return th;\\n            } catch (e) {}\\n            return null;\\n          }\\n\\n          for (let i = 0; i < candidates.length; i++) {\\n            const api = pick(candidates[i]);\\n            if (api && typeof api.getVariables === 'function') return api;\\n          }\\n\\n          for (let i = 0; i < candidates.length; i++) {\\n            const api = pick(candidates[i]);\\n            if (api && typeof api.insertOrAssignVariables === 'function') return api;\\n          }\\n\\n          return pick(window) || window;\\n        }\\n\\n        function resolveToastrHost() {\\n          const candidates = [];\\n          try {\\n            candidates.push(window);\\n          } catch (e) {}\\n          try {\\n            if (window.parent) candidates.push(window.parent);\\n          } catch (e) {}\\n          try {\\n            if (window.top) candidates.push(window.top);\\n          } catch (e) {}\\n          try {\\n            if (window.opener) candidates.push(window.opener);\\n          } catch (e) {}\\n\\n          for (let i = 0; i < candidates.length; i++) {\\n            const c = candidates[i];\\n            try {\\n              if (c && c.toastr) return c;\\n            } catch (e) {}\\n          }\\n          return null;\\n        }\\n\\n        const api = resolveApiHost();\\n        const toastrHost = resolveToastrHost();\\n\\n        function safeGetCharVars() {\\n          try {\\n            return typeof api.getVariables === 'function' ? api.getVariables({ type: 'character' }) || {} : {};\\n          } catch (e) {\\n            return {};\\n          }\\n        }\\n\\n        function safeInsertCharVars(patch) {\\n          if (!patch || typeof patch !== 'object') return false;\\n          try {\\n            if (typeof api.insertOrAssignVariables === 'function') {\\n              api.insertOrAssignVariables(patch, { type: 'character' });\\n              return true;\\n            }\\n          } catch (e) {}\\n          return false;\\n        }\\n\\n        function hash(s) {\\n          s = String(s || '');\\n          let h = 0;\\n          for (let i = 0; i < s.length; i++) h += s.charCodeAt(i);\\n          return h;\\n        }\\n\\n        function findByName(characters, name) {\\n          name = String(name || '').trim();\\n          if (!name || !Array.isArray(characters)) return null;\\n          for (let i = 0; i < characters.length; i++) {\\n            const c = characters[i] || {};\\n            if (String(c.name || '').trim() === name) return c;\\n          }\\n          for (let i = 0; i < characters.length; i++) {\\n            const c = characters[i] || {};\\n            if (String(c.nickname || '').trim() === name) return c;\\n          }\\n          return null;\\n        }\\n\\n        function getPhoneData() {\\n          const vars = safeGetCharVars();\\n          let phoneData = (vars && vars.phone_data) || {};\\n          if (typeof phoneData === 'string') {\\n            try {\\n              phoneData = JSON.parse(phoneData);\\n            } catch (e) {\\n              phoneData = {};\\n            }\\n          }\\n          const characters = Array.isArray(phoneData.characters) ? phoneData.characters : [];\\n          const randomAvatars = Array.isArray(phoneData.randomAvatars) ? phoneData.randomAvatars : [];\\n          const backgrounds = Array.isArray(phoneData.backgrounds) ? phoneData.backgrounds : [];\\n          return { phoneData, characters, randomAvatars, backgrounds };\\n        }\\n\\n        function getAvatarUrlDefault(name) {\\n          const { characters, randomAvatars } = getPhoneData();\\n          const c = findByName(characters, name);\\n          if (c && c.avatar) return String(c.avatar || '').trim();\\n          if (randomAvatars.length) return String(randomAvatars[hash(name) % randomAvatars.length] || '').trim();\\n          return '';\\n        }\\n\\n        function setAvatar(el, url) {\\n          url = String(url || '').trim();\\n          if (!url) return;\\n          el.style.backgroundImage = \\"url('\\" + url.replace(/'/g, \\"\\\\\\\\'\\") + \\"')\\";\\n          el.setAttribute('data-add-avatar-url', url);\\n        }\\n\\n        function pickBackground(list, name, offset) {\\n          if (!Array.isArray(list) || !list.length) return '';\\n          return String(list[(hash(name) + Number(offset || 0)) % list.length] || '').trim();\\n        }\\n\\n        function toast(msg, type) {\\n          try {\\n            const t = (toastrHost && toastrHost.toastr) || (window && window.toastr);\\n            if (!t) return;\\n            if (type === 'error' && typeof t.error === 'function') return t.error(msg);\\n            if (type === 'warning' && typeof t.warning === 'function') return t.warning(msg);\\n            if (typeof t.success === 'function') return t.success(msg);\\n          } catch (e) {}\\n        }\\n\\n        function normalizeHandle(handle) {\\n          handle = String(handle || '').trim();\\n          if (handle.charAt(0) === '@') handle = handle.slice(1).trim();\\n          return handle;\\n        }\\n\\n        function openAvatarPicker(rootEl, avatarEl) {\\n          const modal = document.getElementById('add-avatar-modal');\\n          const backdrop = document.getElementById('add-avatar-modal-backdrop');\\n          const closeBtn = document.getElementById('add-avatar-modal-close');\\n          const input = document.getElementById('add-avatar-url');\\n          const useBtn = document.getElementById('add-avatar-url-use');\\n          const grid = document.getElementById('add-avatar-grid');\\n          const err = document.getElementById('add-avatar-error');\\n\\n          if (!modal || !backdrop || !closeBtn || !input || !useBtn || !grid || !err) {\\n            return;\\n          }\\n\\n          function showError(msg) {\\n            err.textContent = String(msg || '');\\n            err.style.display = err.textContent ? 'block' : 'none';\\n          }\\n\\n          function hide() {\\n            modal.style.display = 'none';\\n            backdrop.style.display = 'none';\\n            showError('');\\n          }\\n\\n          function show() {\\n            modal.style.display = 'flex';\\n            backdrop.style.display = 'block';\\n            try {\\n              input.focus();\\n              input.select();\\n            } catch (e) {}\\n          }\\n\\n          function useUrl(url) {\\n            url = String(url || '').trim();\\n            if (!url) return showError('\u8BF7\u8F93\u5165\u5934\u50CF\u94FE\u63A5\uFF0C\u6216\u4ECE\u4E0B\u65B9\u5934\u50CF\u5E93\u70B9\u9009\u3002');\\n            setAvatar(avatarEl, url);\\n            hide();\\n          }\\n\\n          // \u586B\u5145\u8F93\u5165\u6846\u4E3A\u5F53\u524D\u5934\u50CF\uFF08\u82E5\u6709\uFF09\\n          try {\\n            const current = String(avatarEl.getAttribute('data-add-avatar-url') || '').trim();\\n            input.value = current;\\n          } catch (e) {}\\n\\n          // \u6E32\u67D3\u5934\u50CF\u5E93\\n          try {\\n            const { randomAvatars } = getPhoneData();\\n            grid.innerHTML = '';\\n            const frag = document.createDocumentFragment();\\n            if (!randomAvatars.length) {\\n              showError('\u5934\u50CF\u5E93\u4E3A\u7A7A\uFF08phone_data.randomAvatars \u672A\u914D\u7F6E\uFF09\u3002');\\n            }\\n            for (let i = 0; i < randomAvatars.length; i++) {\\n              const url = String(randomAvatars[i] || '').trim();\\n              if (!url) continue;\\n              const btn = document.createElement('button');\\n              btn.type = 'button';\\n              btn.className = 'add-avatar-item';\\n              btn.title = url;\\n              const img = document.createElement('img');\\n              img.src = url;\\n              img.loading = 'lazy';\\n              img.decoding = 'async';\\n              btn.appendChild(img);\\n              btn.addEventListener('click', function () {\\n                setAvatar(avatarEl, url);\\n                hide();\\n              });\\n              frag.appendChild(btn);\\n            }\\n            grid.appendChild(frag);\\n          } catch (e) {\\n            showError('\u65E0\u6CD5\u8BFB\u53D6\u5934\u50CF\u5E93\uFF08phone_data.randomAvatars\uFF09\u3002');\\n          }\\n\\n          // \u7ED1\u5B9A\u5173\u95ED/\u4F7F\u7528\\n          backdrop.onclick = hide;\\n          closeBtn.onclick = hide;\\n          useBtn.onclick = function () {\\n            showError('');\\n            useUrl(input.value);\\n          };\\n          input.onkeydown = function (e) {\\n            if (e.key === 'Enter') {\\n              e.preventDefault();\\n              showError('');\\n              useUrl(input.value);\\n            }\\n            if (e.key === 'Escape') {\\n              e.preventDefault();\\n              hide();\\n            }\\n          };\\n\\n          show();\\n        }\\n\\n        function commitAdd(rootEl, btnEl) {\\n          const name = String(rootEl.getAttribute('data-add-name') || '').trim();\\n          const handle = normalizeHandle(rootEl.getAttribute('data-add-handle') || '');\\n          const styleEl = rootEl.querySelector('.add-style');\\n          const onlineStyle = String((styleEl && styleEl.textContent) || '').trim();\\n\\n          if (!name) return;\\n          if (typeof api.insertOrAssignVariables !== 'function') {\\n            toast('\u65E0\u6CD5\u5199\u5165\u89D2\u8272\u53D8\u91CF\uFF1A\u672A\u627E\u5230 insertOrAssignVariables\uFF08\u8BF7\u786E\u8BA4 TavernHelper \u53EF\u7528\uFF09', 'error');\\n            return;\\n          }\\n\\n          const vars = safeGetCharVars();\\n          let phoneData = (vars && vars.phone_data) || {};\\n          if (typeof phoneData === 'string') {\\n            try {\\n              phoneData = JSON.parse(phoneData);\\n            } catch (e) {\\n              phoneData = {};\\n            }\\n          }\\n          const characters = Array.isArray(phoneData.characters) ? phoneData.characters.slice() : [];\\n\\n          // \u53BB\u91CD\uFF1A\u771F\u5B9E\u59D3\u540D/\u7F51\u540D \u53CC\u5411\u5339\u914D\\n          let exists = false;\\n          for (let i = 0; i < characters.length; i++) {\\n            const c = characters[i] || {};\\n            const n = String(c.name || '').trim();\\n            const nn = String(c.nickname || '').trim();\\n            if (name && (n === name || nn === name)) {\\n              exists = true;\\n              break;\\n            }\\n            if (handle && (n === handle || nn === handle)) {\\n              exists = true;\\n              break;\\n            }\\n          }\\n          if (exists) {\\n            btnEl.disabled = true;\\n            btnEl.innerHTML = '<i class=\\"fas fa-check\\" aria-hidden=\\"true\\"></i>\u5DF2\u5728\u89D2\u8272\u5217\u8868';\\n            return;\\n          }\\n\\n          const avatarEl = rootEl.querySelector('[data-add-avatar=\\"1\\"]');\\n          let avatarUrl = '';\\n          if (avatarEl) avatarUrl = String(avatarEl.getAttribute('data-add-avatar-url') || '').trim();\\n          if (!avatarUrl) avatarUrl = getAvatarUrlDefault(name);\\n\\n          const backgrounds = Array.isArray(phoneData.backgrounds) ? phoneData.backgrounds : [];\\n\\n          const id = 'char_' + Math.random().toString(16).slice(2, 10);\\n          const newChar = {\\n            id: id,\\n            name: name,\\n            avatar: avatarUrl || '',\\n            nickname: handle || '',\\n            chatBg: pickBackground(backgrounds, name, 0),\\n            dynamicBg: pickBackground(backgrounds, name, 1),\\n            onlineStyle: onlineStyle || '',\\n          };\\n\\n          characters.push(newChar);\\n          const updatedPhoneData = Object.assign({}, phoneData, { characters: characters });\\n          const ok = safeInsertCharVars({ phone_data: updatedPhoneData });\\n          if (!ok) {\\n            toast('\u6DFB\u52A0\u5931\u8D25\uFF1A\u5199\u5165\u89D2\u8272\u53D8\u91CF\u5931\u8D25\uFF08\u8BF7\u68C0\u67E5\u63A7\u5236\u53F0\u62A5\u9519\uFF09', 'error');\\n            return;\\n          }\\n\\n          try {\\n            const verifyVars = safeGetCharVars();\\n            let verifyPhoneData = (verifyVars && verifyVars.phone_data) || {};\\n            if (typeof verifyPhoneData === 'string') verifyPhoneData = JSON.parse(verifyPhoneData);\\n            const verifyChars = Array.isArray(verifyPhoneData.characters) ? verifyPhoneData.characters : [];\\n            const found = findByName(verifyChars, name) || (handle ? findByName(verifyChars, handle) : null);\\n            if (!found) {\\n              toast(\\n                '\u5DF2\u8BF7\u6C42\u5199\u5165\uFF0C\u4F46\u672A\u5728 phone_data.characters \u4E2D\u627E\u5230\u65B0\u589E\u9879\uFF08\u53EF\u80FD\u672A\u9009\u4E2D\u89D2\u8272\u5361/\u5199\u5165\u88AB\u62E6\u622A\uFF09',\\n                'warning',\\n              );\\n            }\\n          } catch (e) {}\\n\\n          btnEl.disabled = true;\\n          btnEl.innerHTML = '<i class=\\"fas fa-check\\" aria-hidden=\\"true\\"></i>\u5DF2\u6DFB\u52A0';\\n          toast('\u5DF2\u6DFB\u52A0 ' + name, 'success');\\n        }\\n\\n        document.addEventListener('DOMContentLoaded', function () {\\n          const rootEl = document.querySelector('[data-add-root=\\"1\\"]');\\n          if (!rootEl) return;\\n\\n          const name = String(rootEl.getAttribute('data-add-name') || '').trim();\\n          const avatarEl = rootEl.querySelector('[data-add-avatar=\\"1\\"]');\\n          if (avatarEl) setAvatar(avatarEl, getAvatarUrlDefault(name));\\n\\n          const onPick = function () {\\n            try {\\n              openAvatarPicker(rootEl, avatarEl);\\n            } catch (e) {\\n              console.warn('[add] pick avatar failed', e);\\n            }\\n          };\\n\\n          if (avatarEl) {\\n            avatarEl.addEventListener('click', onPick);\\n            avatarEl.addEventListener('keydown', function (e) {\\n              if (e.key === 'Enter' || e.key === ' ') {\\n                e.preventDefault();\\n                onPick();\\n              }\\n            });\\n          }\\n\\n          const btnEl = rootEl.querySelector('[data-add-commit=\\"1\\"]');\\n          if (btnEl) {\\n            btnEl.addEventListener('click', function () {\\n              try {\\n                commitAdd(rootEl, btnEl);\\n              } catch (e) {\\n                console.warn('[add] commit failed', e);\\n                try {\\n                  btnEl.disabled = false;\\n                } catch (e2) {}\\n              }\\n            });\\n          }\\n        });\\n      })();\\n    <\/script>\\n  </body>\\n</html>\\n\`\`\`","trimStrings":[],"placement":[2],"substituteRegex":0,"minDepth":null,"maxDepth":3,"markdownOnly":true,"promptOnly":false}`),HS=JSON.parse(`{"id":"17af91e4-ce12-4766-8c45-edcf9bb1cbe5","scriptName":"\u624B\u673A-\u52A8\u6001","disabled":true,"runOnEdit":true,"findRegex":"/<dyn>([^|]+)\\\\|([^|]+)\\\\|([^|]+)\\\\|([^|]+)\\\\|([^|]+)\\\\|([^|]+)\\\\|([^|]+)\\\\|([^<]+)<\\\\/dyn>/g","replaceString":"\`\`\`html\\n<!DOCTYPE html>\\n<html lang=\\"zh-CN\\">\\n  <head>\\n    <meta charset=\\"UTF-8\\" />\\n    <meta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1.0\\" />\\n    <title>\u52A8\u6001</title>\\n    <link\\n      rel=\\"stylesheet\\"\\n      href=\\"https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css\\"\\n      crossorigin=\\"anonymous\\"\\n      referrerpolicy=\\"no-referrer\\"\\n    />\\n    <style>\\n      * {\\n        box-sizing: border-box;\\n      }\\n\\n      html,\\n      body {\\n        margin: 0;\\n        padding: 0;\\n      }\\n\\n      body {\\n        background: transparent;\\n        padding: 10px;\\n        font-family: -apple-system, BlinkMacSystemFont, 'Helvetica Neue', 'PingFang SC',\\n          'Microsoft YaHei', sans-serif;\\n      }\\n\\n      .dyn-post {\\n        width: 100%;\\n        max-width: 380px;\\n        margin: 0 auto;\\n      }\\n\\n      .dyn-card {\\n        background: #fff;\\n        border-radius: 20px;\\n        padding: 14px;\\n        border: 1px solid rgba(226, 232, 240, 0.9);\\n        box-shadow: 0 6px 22px rgba(15, 23, 42, 0.08);\\n        overflow: hidden;\\n      }\\n\\n      .dyn-header {\\n        display: flex;\\n        align-items: center;\\n        gap: 10px;\\n        margin-bottom: 12px;\\n      }\\n\\n      .dyn-avatar {\\n        width: 42px;\\n        height: 42px;\\n        border-radius: 50%;\\n        border: 2px solid rgba(143, 184, 237, 0.4);\\n        box-shadow: 0 2px 10px rgba(143, 184, 237, 0.2);\\n        flex-shrink: 0;\\n        overflow: hidden;\\n        background: rgba(148, 163, 184, 0.18);\\n        background-size: cover;\\n        background-position: center;\\n      }\\n\\n      .dyn-info {\\n        flex: 1;\\n        min-width: 0;\\n      }\\n\\n      .dyn-name {\\n        font-size: 14px;\\n        font-weight: 600;\\n        color: #475569;\\n        white-space: nowrap;\\n        overflow: hidden;\\n        text-overflow: ellipsis;\\n      }\\n\\n      .dyn-time {\\n        font-size: 11px;\\n        color: #94a3b8;\\n        margin-top: 2px;\\n        white-space: nowrap;\\n        overflow: hidden;\\n        text-overflow: ellipsis;\\n      }\\n\\n      .dyn-more {\\n        width: 28px;\\n        height: 28px;\\n        display: flex;\\n        align-items: center;\\n        justify-content: center;\\n        color: #94a3b8;\\n        border-radius: 50%;\\n        user-select: none;\\n        flex-shrink: 0;\\n      }\\n\\n      .dyn-more i {\\n        font-size: 16px;\\n        line-height: 1;\\n      }\\n\\n      .dyn-content {\\n        font-size: 14px;\\n        line-height: 1.6;\\n        color: #475569;\\n        margin-bottom: 12px;\\n        word-break: break-word;\\n        white-space: pre-wrap;\\n      }\\n\\n      .dyn-image-wrap[data-dyn-image='null'],\\n      .dyn-image-wrap[data-dyn-image='NULL'],\\n      .dyn-image-wrap[data-dyn-image='Null'],\\n      .dyn-image-wrap[data-dyn-image=''] {\\n        display: none;\\n      }\\n\\n      .dyn-image {\\n        width: 100%;\\n        aspect-ratio: 1/1;\\n        border-radius: 14px;\\n        margin-bottom: 12px;\\n        position: relative;\\n        overflow: hidden;\\n        background: rgba(143, 184, 237, 0.3);\\n        cursor: pointer;\\n        border: none;\\n        padding: 0;\\n      }\\n\\n      .dyn-image summary {\\n        list-style: none;\\n        outline: none;\\n        width: 100%;\\n        height: 100%;\\n        display: flex;\\n        align-items: center;\\n        justify-content: center;\\n        position: relative;\\n      }\\n\\n      .dyn-image summary::-webkit-details-marker {\\n        display: none;\\n      }\\n\\n      .dyn-image-icon {\\n        font-size: 34px;\\n        line-height: 1;\\n        color: rgba(143, 184, 237, 0.6);\\n        transition: opacity 0.25s ease;\\n      }\\n\\n      .dyn-image-desc {\\n        position: absolute;\\n        inset: 0;\\n        padding: 18px;\\n        color: #444;\\n        font-size: 14px;\\n        line-height: 1.6;\\n        text-align: center;\\n        white-space: pre-wrap;\\n        opacity: 0;\\n        transition: opacity 0.25s ease;\\n        overflow: auto;\\n        -webkit-overflow-scrolling: touch;\\n        word-break: break-word;\\n        display: flex;\\n        align-items: center;\\n        justify-content: center;\\n      }\\n\\n      .dyn-image[open] {\\n        background: rgba(255, 255, 255, 0.92);\\n      }\\n\\n      .dyn-image[open] .dyn-image-icon {\\n        opacity: 0;\\n      }\\n\\n      .dyn-image[open] .dyn-image-desc {\\n        opacity: 1;\\n      }\\n\\n      .dyn-actions {\\n        display: flex;\\n        justify-content: space-between;\\n        padding: 10px 4px 6px;\\n        border-top: 1px solid rgba(143, 184, 237, 0.15);\\n      }\\n\\n      .dyn-action {\\n        display: flex;\\n        align-items: center;\\n        gap: 6px;\\n        padding: 6px 10px;\\n        border-radius: 20px;\\n        color: #94a3b8;\\n        font-size: 13px;\\n        user-select: none;\\n      }\\n\\n      .dyn-action i {\\n        flex-shrink: 0;\\n        font-size: 14px;\\n        line-height: 1;\\n      }\\n    </style>\\n  </head>\\n  <body>\\n    <div class=\\"dyn-post\\" data-author=\\"$1\\">\\n      <div class=\\"dyn-card\\">\\n        <div class=\\"dyn-header\\">\\n          <div class=\\"dyn-avatar\\" data-avatar-name=\\"$1\\" aria-label=\\"\u5934\u50CF\\"></div>\\n          <div class=\\"dyn-info\\">\\n            <div class=\\"dyn-name\\">$1</div>\\n            <div class=\\"dyn-time\\" title=\\"$7 $8\\">$8</div>\\n          </div>\\n          <div class=\\"dyn-more\\" aria-hidden=\\"true\\">\\n            <i class=\\"fas fa-ellipsis-h\\" aria-hidden=\\"true\\"></i>\\n          </div>\\n        </div>\\n\\n        <div class=\\"dyn-content\\">$2</div>\\n\\n        <div class=\\"dyn-image-wrap\\" data-dyn-image=\\"$3\\">\\n          <details class=\\"dyn-image\\">\\n            <summary>\\n              <i class=\\"fas fa-image dyn-image-icon\\" aria-hidden=\\"true\\"></i>\\n              <div class=\\"dyn-image-desc\\">$3</div>\\n            </summary>\\n          </details>\\n        </div>\\n\\n        <div class=\\"dyn-actions\\">\\n          <div class=\\"dyn-action\\">\\n            <i class=\\"fas fa-heart\\" aria-hidden=\\"true\\"></i>\\n            <span>$4</span>\\n          </div>\\n          <div class=\\"dyn-action\\">\\n            <i class=\\"fas fa-retweet\\" aria-hidden=\\"true\\"></i>\\n            <span>$5</span>\\n          </div>\\n          <div class=\\"dyn-action\\">\\n            <i class=\\"fas fa-comment\\" aria-hidden=\\"true\\"></i>\\n            <span>$6</span>\\n          </div>\\n          <div class=\\"dyn-action\\" aria-hidden=\\"true\\">\\n            <i class=\\"fas fa-bookmark\\" aria-hidden=\\"true\\"></i>\\n          </div>\\n        </div>\\n      </div>\\n    </div>\\n\\n    <script>\\n      (function () {\\n        function resolveApiHost() {\\n          const candidates = [];\\n          try {\\n            candidates.push(window);\\n          } catch (e) {}\\n\\n          try {\\n            let w = window;\\n            for (let i = 0; i < 8; i++) {\\n              const p = w.parent;\\n              if (!p || p === w) break;\\n              candidates.push(p);\\n              w = p;\\n            }\\n          } catch (e) {}\\n\\n          try {\\n            if (window.top) candidates.push(window.top);\\n          } catch (e) {}\\n\\n          try {\\n            if (window.opener) candidates.push(window.opener);\\n          } catch (e) {}\\n\\n          for (let i = 0; i < candidates.length; i++) {\\n            const c = candidates[i];\\n            try {\\n              if (c && typeof c.getVariables === 'function') return c;\\n            } catch (e) {}\\n          }\\n\\n          return window;\\n        }\\n\\n        const api = resolveApiHost();\\n\\n        function safeGetVariables() {\\n          try {\\n            return typeof api.getVariables === 'function' ? api.getVariables({ type: 'character' }) || {} : {};\\n          } catch (e) {\\n            return {};\\n          }\\n        }\\n\\n        function hash(s) {\\n          s = String(s || '');\\n          let h = 0;\\n          for (let i = 0; i < s.length; i++) h += s.charCodeAt(i);\\n          return h;\\n        }\\n\\n        function findByName(characters, name) {\\n          name = String(name || '').trim();\\n          if (!name || !Array.isArray(characters)) return null;\\n          for (let i = 0; i < characters.length; i++) {\\n            const c = characters[i] || {};\\n            if (String(c.name || '').trim() === name) return c;\\n          }\\n          for (let i = 0; i < characters.length; i++) {\\n            const c = characters[i] || {};\\n            if (String(c.nickname || '').trim() === name) return c;\\n          }\\n          return null;\\n        }\\n\\n        function getAvatarUrlByName(name) {\\n          const vars = safeGetVariables();\\n          let phoneData = (vars && vars.phone_data) || {};\\n          if (typeof phoneData === 'string') {\\n            try {\\n              phoneData = JSON.parse(phoneData);\\n            } catch (e) {\\n              phoneData = {};\\n            }\\n          }\\n          const characters = Array.isArray(phoneData.characters) ? phoneData.characters : [];\\n          const user = phoneData.user || {};\\n\\n          const c = findByName(characters, name);\\n          if (c && c.avatar) return String(c.avatar || '').trim();\\n\\n          const n = String(name || '').trim();\\n          if (n && (String(user.name || '').trim() === n || String(user.nickname || '').trim() === n) && user.avatar) {\\n            return String(user.avatar || '').trim();\\n          }\\n\\n          const randomAvatars = Array.isArray(phoneData.randomAvatars) ? phoneData.randomAvatars : [];\\n          if (randomAvatars.length) return String(randomAvatars[hash(n) % randomAvatars.length] || '').trim();\\n\\n          return '';\\n        }\\n\\n        function setAvatar(el, name) {\\n          const url = getAvatarUrlByName(name);\\n          if (url) el.style.backgroundImage = \\"url('\\" + url.replace(/'/g, \\"\\\\\\\\'\\") + \\"')\\";\\n        }\\n\\n        document.addEventListener('DOMContentLoaded', function () {\\n          const nodes = document.querySelectorAll('[data-avatar-name]');\\n          for (let i = 0; i < nodes.length; i++) {\\n            const el = nodes[i];\\n            const name = el.getAttribute('data-avatar-name') || '';\\n            setAvatar(el, name);\\n          }\\n        });\\n      })();\\n    <\/script>\\n  </body>\\n</html>\\n\`\`\`","trimStrings":[],"placement":[2],"substituteRegex":0,"minDepth":null,"maxDepth":3,"markdownOnly":true,"promptOnly":false}`),JS=JSON.parse('{"id":"967adc1b-8fa3-4fbd-9e21-f65e7054f743","scriptName":"\u624B\u673A-\u52A8\u6001\u8BC4\u8BBA","disabled":true,"runOnEdit":true,"findRegex":"/<dcm>([^|]+)\\\\|([^|]+)\\\\|([^|]+)\\\\|([^|]+)\\\\|([^|]+)\\\\|([^<]+)<\\\\/dcm>/g","replaceString":"<style>\\n.dyn-comment {\\n  width: clamp(260px, 92%, 380px);\\n  margin: 8px auto;\\n  background: #fff;\\n  border-radius: 20px;\\n  border: 1px solid rgba(226, 232, 240, 0.9);\\n  box-shadow: 0 6px 22px rgba(15, 23, 42, 0.08);\\n  padding: 14px;\\n  box-sizing: border-box;\\n}\\n\\n/* \u8BA9\u8BC4\u8BBA\u5361\u7247\u4E0E\u524D\u540E\u7684\u52A8\u6001/\u8BC4\u8BBA\u201C\u65E0\u7F1D\u8FDE\u8D77\u6765\u201D */\\n@supports selector(:has(+ *)) {\\n  /* \u63A5\u5728\u52A8\u6001\u5361\u7247\u540E */\\n  .dyn-post + .dyn-comment {\\n    margin-top: 0;\\n    border-top-left-radius: 0;\\n    border-top-right-radius: 0;\\n    border-top: none;\\n  }\\n\\n  /* \u8FDE\u7EED\u8BC4\u8BBA\u5806\u53E0 */\\n  .dyn-comment + .dyn-comment {\\n    margin-top: 0;\\n    border-top-left-radius: 0;\\n    border-top-right-radius: 0;\\n    border-top: none;\\n  }\\n\\n  /* \u4E2D\u95F4\u6BB5\uFF08\u540E\u9762\u8FD8\u6709\u8BC4\u8BBA\uFF09\u4E0D\u9700\u8981\u9634\u5F71/\u4E0B\u8FB9\u6846 */\\n  .dyn-comment:has(+ .dyn-comment) {\\n    border-bottom-left-radius: 0;\\n    border-bottom-right-radius: 0;\\n    border-bottom: none;\\n    box-shadow: none;\\n  }\\n}\\n\\n/* \u5B8C\u5168\u590D\u523B\uFF1A\u624B\u673A\u5185\u7F6E\u201C\u52A8\u6001\u201D\u8BC4\u8BBA\uFF08\u4E0E src/\u624B\u673A\u6539\u8FDBShadow/apps/Dynamic/index.vue \u7684\u8BC4\u8BBA\u6837\u5F0F\u4E00\u81F4\uFF09 */\\n.dyn-comment .comment {\\n  display: flex;\\n  gap: 8px;\\n  margin-bottom: 8px;\\n}\\n\\n.dyn-comment .comment-avatar {\\n  width: 26px;\\n  height: 26px;\\n  border-radius: 50%;\\n  background-size: cover;\\n  background-position: center;\\n  border: 1.5px solid rgba(143, 184, 237, 0.3);\\n  flex-shrink: 0;\\n  overflow: hidden;\\n}\\n\\n.dyn-comment .comment-avatar-img {\\n  width: 100%;\\n  height: 100%;\\n  display: block;\\n  object-fit: cover;\\n}\\n\\n.dyn-comment .comment-bubble {\\n  flex: 1;\\n  background: rgba(143, 184, 237, 0.1);\\n  padding: 8px 12px 24px;\\n  border-radius: 14px;\\n  font-size: 12px;\\n  color: #475569;\\n  line-height: 1.4;\\n  position: relative;\\n}\\n\\n.dyn-comment .comment-main {\\n  flex: 1;\\n  min-width: 0;\\n}\\n\\n.dyn-comment .comment-name {\\n  font-weight: 600;\\n  color: #8FB8ED;\\n  margin-right: 6px;\\n}\\n\\n.dyn-comment .comment-text {\\n  color: #475569;\\n  word-break: break-word;\\n}\\n</style>\\n\\n<div class=\\"dyn-comment\\" data-dcm-target=\\"$1\\" data-dcm-date=\\"$2\\" data-dcm-time=\\"$3\\">\\n  <div class=\\"comment\\">\\n    <div class=\\"comment-avatar\\">\\n      <img\\n        class=\\"comment-avatar-img\\"\\n        data-msg-avatar-name=\\"$4\\"\\n        src=\\"https://api.dicebear.com/7.x/avataaars/svg?seed=$4\\"\\n      />\\n    </div>\\n    <div class=\\"comment-bubble\\" title=\\"$6\\">\\n      <div class=\\"comment-main\\">\\n        <span class=\\"comment-name\\">$4</span>\\n        <span class=\\"comment-text\\">$5</span>\\n      </div>\\n    </div>\\n  </div>\\n</div>","trimStrings":[],"placement":[2],"substituteRegex":0,"minDepth":null,"maxDepth":3,"markdownOnly":true,"promptOnly":false}'),qr={private_chat:"\u79C1\u804A",group_chat:"\u7FA4\u804A",dynamic:"\u52A8\u6001",live_list:"\u76F4\u64AD"},tn={container:null,currentId:0},_r=`
.auto-message-notification {
  position: fixed;
  top: 30px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 99999;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 20px;
  background: rgba(30, 30, 30, 0.75);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
  backdrop-filter: blur(10px);
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  font-size: 14px;
  color: #fff;
  animation: slideDown 0.3s ease-out;
  max-width: 400px;
}

@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateX(-50%) translateY(-20px);
  }
  to {
    opacity: 1;
    transform: translateX(-50%) translateY(0);
  }
}

@keyframes slideUp {
  from {
    opacity: 1;
    transform: translateX(-50%) translateY(0);
  }
  to {
    opacity: 0;
    transform: translateX(-50%) translateY(-20px);
  }
}

.auto-message-notification.hiding {
  animation: slideUp 0.3s ease-out forwards;
}

.auto-message-notification__icon {
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.auto-message-notification__spinner {
  width: 20px;
  height: 20px;
  border: 2px solid rgba(255, 255, 255, 0.2);
  border-top-color: #60a5fa;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.auto-message-notification__icon--success {
  color: #4ade80;
  font-size: 20px;
}

.auto-message-notification__icon--error {
  color: #f87171;
  font-size: 20px;
}

.auto-message-notification__icon--warning {
  color: #fbbf24;
  font-size: 20px;
}

.auto-message-notification__content {
  flex: 1;
  min-width: 0;
}

.auto-message-notification__title {
  font-weight: 600;
  margin-bottom: 2px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.auto-message-notification__message {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.7);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.auto-message-notification__message--small {
  font-size: 10px;
  color: rgba(255, 255, 255, 0.5);
}

.auto-message-notification__actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
  flex: 0 0 auto;
  white-space: nowrap;
}

.auto-message-notification__title-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: nowrap;
}

.auto-message-notification__title-row .auto-message-notification__title {
  margin-bottom: 0;
  flex: 1;
  min-width: 0;
}

.auto-message-notification__btn {
  padding: 6px 12px;
  border: none;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
  white-space: nowrap;
}

.auto-message-notification__btn--primary {
  background: #3b82f6;
  color: #fff;
}

.auto-message-notification__btn--primary:hover {
  background: #2563eb;
}

.auto-message-notification__btn--close {
  background: rgba(255, 255, 255, 0.1);
  color: rgba(255, 255, 255, 0.8);
  padding: 6px 8px;
}

.auto-message-notification__btn--close:hover {
  background: rgba(255, 255, 255, 0.2);
}

.auto-message-notification__checkboxes {
  display: flex;
  flex-direction: row;
  gap: 16px;
  margin-top: 8px;
}

.auto-message-notification__checkbox {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: rgba(255, 255, 255, 0.8);
  cursor: pointer;
}

.auto-message-notification__checkbox input[type="checkbox"] {
  width: 14px;
  height: 14px;
  accent-color: #3b82f6;
  cursor: pointer;
  flex-shrink: 0;
  order: -1;
  margin: 0;
}

.auto-message-notification__checkbox span {
  user-select: none;
}
`;function $r(){try{const a=window.parent?.document;if(a)return a}catch{}return document}function Gt(){const a=$r(),r=a.getElementById("auto-message-notification-styles");if(r)return void(r.textContent=_r);const t=a.createElement("style");t.id="auto-message-notification-styles",t.textContent=_r,a.head.appendChild(t)}function Ut(){const a=$r();tn.container&&tn.container.remove();const r=a.querySelector(".auto-message-notification");r&&r.remove();const t=a.createElement("div");return t.className="auto-message-notification",a.body.appendChild(t),tn.container=t,tn.currentId++,t}function Vn(a){tn.currentId===a&&tn.container&&(tn.container.classList.add("hiding"),setTimeout(()=>{tn.container&&tn.currentId===a&&(tn.container.remove(),tn.container=null)},300))}function Lr(a,r){Gt();const t=Ut(),n=tn.currentId,o=qr[a]||a;return t.innerHTML=`
    <div class="auto-message-notification__icon">
      <div class="auto-message-notification__spinner"></div>
    </div>
    <div class="auto-message-notification__content">
      <div class="auto-message-notification__title">\u6B63\u5728\u751F\u6210${o}\u6D88\u606F</div>
      <div class="auto-message-notification__message">${r} \u53D1\u8D77\u7684\u6D88\u606F\u751F\u6210\u4E2D...</div>
    </div>
    <div class="auto-message-notification__actions">
      <button class="auto-message-notification__btn auto-message-notification__btn--close" id="auto-msg-close">
        <i class="fas fa-times"></i>
      </button>
    </div>
  `,t.querySelector("#auto-msg-close")?.addEventListener("click",()=>{Vn(n)}),n}function Rr(a,r){if(tn.currentId!==a||!tn.container)return;const t=tn.container;t.innerHTML=`
    <div class="auto-message-notification__icon auto-message-notification__icon--error">
      <i class="fas fa-exclamation-circle"></i>
    </div>
    <div class="auto-message-notification__content">
      <div class="auto-message-notification__title">\u751F\u6210\u5931\u8D25</div>
      <div class="auto-message-notification__message" title="${r}">${r}</div>
    </div>
    <div class="auto-message-notification__actions">
      <button class="auto-message-notification__btn auto-message-notification__btn--close" id="auto-msg-close">
        <i class="fas fa-times"></i>
      </button>
    </div>
  `,t.querySelector("#auto-msg-close")?.addEventListener("click",()=>{Vn(a)}),setTimeout(()=>{Vn(a)},8e3)}function KS(a,r){Gt();const t=Ut(),n=tn.currentId;t.innerHTML=`
    <div class="auto-message-notification__icon auto-message-notification__icon--success">
      <i class="fas fa-user-plus"></i>
    </div>
    <div class="auto-message-notification__content">
      <div class="auto-message-notification__title">\u6DFB\u52A0\u597D\u53CB\u6210\u529F</div>
      <div class="auto-message-notification__message">\u5DF2\u6DFB\u52A0 ${a} (${r}) \u4E3A\u597D\u53CB</div>
    </div>
    <div class="auto-message-notification__actions">
      <button class="auto-message-notification__btn auto-message-notification__btn--close" id="auto-msg-close">
        <i class="fas fa-times"></i>
      </button>
    </div>
  `,t.querySelector("#auto-msg-close")?.addEventListener("click",()=>{Vn(n)}),setTimeout(()=>{Vn(n)},5e3)}function Or(a){if(tn.currentId!==a||!tn.container)return;const r=tn.container;r.innerHTML=`
    <div class="auto-message-notification__icon auto-message-notification__icon--success">
      <i class="fas fa-mobile-alt"></i>
    </div>
    <div class="auto-message-notification__content">
      <div class="auto-message-notification__title">\u5916\u7F6E\u5C0F\u624B\u673A\u5DF2\u5C31\u7EEA</div>
      <div class="auto-message-notification__message auto-message-notification__message--small">\u4F5C\u8005\uFF1AAbstract \u53D1\u5E03\u4E8Ediscord\u7C7B\u8111/\u65C5\u7A0B</div>
    </div>
    <div class="auto-message-notification__actions">
      <button class="auto-message-notification__btn auto-message-notification__btn--close" id="auto-msg-close">
        <i class="fas fa-times"></i>
      </button>
    </div>
  `,r.querySelector("#auto-msg-close")?.addEventListener("click",()=>{Vn(a)}),setTimeout(()=>{Vn(a)},3e3)}const xa="[add_friend]AI\u4E3B\u52A8\u52A0\u597D\u53CB\u6307\u4EE4",Xr="[basic_info]\u89D2\u8272\u4E0E\u7FA4\u804A\u4FE1\u606F",Wt="addFriend",Qr="__tavern_helper_phone_basic_info_sync_cache__";function ez(){const a=(function(){try{const r=getVariables({type:"character"})||{},t=Te().get(r,"phone_data");if(!t)return"";const n=[],o=Array.isArray(t.characters)?t.characters:[];o.length>0&&(n.push("\u89D2\u8272\u5217\u8868:"),o.forEach(l=>{const c=String(l?.name||"").trim();if(!c)return;const A=String(l?.nickname||"").trim();n.push(A?`  - ${c} (\u7F51\u540D: ${A})`:`  - ${c}`)}),n.push(""));const s=Array.isArray(t.groups)?t.groups:[];s.length>0&&(n.push("\u7FA4\u804A\u5217\u8868:"),s.forEach(l=>{const c=String(l?.name||"").trim();c&&n.push(`  - ${c}`)}),n.push(""));const i=t.user;if(i&&typeof i=="object"){const l=String(i.name||"{{user}}").trim()||"{{user}}",c=String(i.nickname||"").trim();n.push("\u7528\u6237\u4FE1\u606F:"),n.push(c?`  - ${l} (\u7F51\u540D: ${c})`:`  - ${l}`)}return n.join(`
`).trim()}catch(r){return console.warn("[AddFriend] \u751F\u6210\u57FA\u672C\u4FE1\u606F\u6B63\u6587\u5931\u8D25:",r),""}})();return a?`<basic_info>
${a}
</basic_info>`:""}function Zr(){const a=globalThis,r=a[Qr];if(r&&typeof r=="object")return r;const t={};return a[Qr]=t,t}function Hr(a,r=0){const t=(function(){try{const n=getVariables({type:"character"})||{};return(Te().get(n,"phone_data")||{}).backgrounds||[]}catch(n){return console.warn("[AddFriend] \u83B7\u53D6\u80CC\u666F\u5217\u8868\u5931\u8D25:",n),[]}})();return t.length===0?"":t[(a.split("").reduce((n,o)=>n+o.charCodeAt(0),0)+r)%t.length]}function Jr(){try{const a=getVariables({type:"character"})||{},r=Te().get(a,Wt);if(r)return{enabled:r.enabled??!0,updateBasicInfo:r.updateBasicInfo??!0};const t=getVariables({type:"chat"})||{},n=Te().get(t,Wt);if(n)try{insertOrAssignVariables({[Wt]:n},{type:"character"})}catch{}return{enabled:n?.enabled??!0,updateBasicInfo:n?.updateBasicInfo??!0}}catch(a){return console.warn("[AddFriend] \u52A0\u8F7D\u8BBE\u7F6E\u5931\u8D25:",a),{enabled:!0,updateBasicInfo:!0}}}function nz(a){const r=a.split(`
`),t=[];for(const n of r){const o=n.trim();o&&/^[\u4e00-\u9fa5a-zA-Z_][\u4e00-\u9fa5a-zA-Z0-9_]*\s*[:：]/.test(o)&&t.push(n.replace("\uFF1A",":"))}return t.join(`
`)}function Kr(a){const r=a.match(/name\s*[:：]\s*(.+?)(?:\n|$)/i),t=a.match(/nickName\s*[:：]\s*(.+?)(?:\n|$)/i)||a.match(/nickname\s*[:：]\s*(.+?)(?:\n|$)/i)||a.match(/nick_name\s*[:：]\s*(.+?)(?:\n|$)/i)||a.match(/昵称\s*[:：]\s*(.+?)(?:\n|$)/i),n=a.match(/onlineStyle\s*[:：]\s*([\s\S]*?)(?=\n(?:name|nickName|nickname|nick_name|昵称)\s*[:：]|$)/i)||a.match(/online_style\s*[:：]\s*([\s\S]*?)(?=\n(?:name|nickName|nickname|nick_name|昵称)\s*[:：]|$)/i)||a.match(/聊天风格\s*[:：]\s*([\s\S]*?)(?=\n(?:name|nickName|nickname|nick_name|昵称)\s*[:：]|$)/i);return r&&t&&n?{name:r[1].trim(),nickName:t[1].trim(),onlineStyle:n[1].trim()}:null}function tz(a,r){try{const t=getVariables({type:"character"})||{},n=Te().get(t,"phone_data")||{},o=n.characters||[],s=String(a.name||"").trim(),i=String(a.nickName||"").trim(),l=typeof r=="string"?r.trim():"";if(o.findIndex(p=>{const C=String(p?.name||"").trim(),E=String(p?.nickname||"").trim();return!(!s||C!==s&&E!==s)||!(!i||C!==i&&E!==i)})>=0)return console.info("[AddFriend] \u89D2\u8272\u5DF2\u5B58\u5728\uFF0C\u8DF3\u8FC7\u65B0\u589E:",s||a.nickName),!1;const c={id:`char_${wo().slice(0,8)}`,name:s,nickname:i,avatar:l||(0,Ue.ev)(s),chatBg:Hr(s,0),dynamicBg:Hr(s,1),onlineStyle:String(a.onlineStyle||"").trim()};o.push(c),console.info("[AddFriend] \u6DFB\u52A0\u65B0\u89D2\u8272:",c.name,"\u5934\u50CF:",c.avatar,"\u804A\u5929\u80CC\u666F:",c.chatBg);const A={...n,characters:o};insertOrAssignVariables({phone_data:A},{type:"character"}),console.info("[AddFriend] \u5DF2\u4FDD\u5B58\u89D2\u8272\u5230 phone_data.characters:",a.name);try{pe.chat.chatList=(0,Ue.f6)()}catch(p){console.warn("[AddFriend] \u5237\u65B0\u804A\u5929\u5217\u8868\u5931\u8D25(\u5FFD\u7565):",p)}return!0}catch(t){return console.error("[AddFriend] \u4FDD\u5B58\u65B0\u597D\u53CB\u5931\u8D25:",t),!1}}async function ha(a="manual"){try{const r=getCharWorldbookNames("current").primary;if(!r)return console.warn("[AddFriend] \u672A\u627E\u5230\u89D2\u8272\u4E16\u754C\u4E66"),!1;const t=(await getWorldbook(r)).find(s=>s.name===Xr);if(!t)return console.info("[AddFriend] \u57FA\u672C\u4FE1\u606F\u6761\u76EE\u4E0D\u5B58\u5728\uFF0C\u8DF3\u8FC7\u66F4\u65B0"),!1;const n=ez();if(!n)return console.info("[AddFriend] \u57FA\u672C\u4FE1\u606F\u4E3A\u7A7A\uFF0C\u8DF3\u8FC7\u66F4\u65B0"),!1;if(String(t.content||"")===n)return Zr()[r]=n,console.info("[AddFriend] \u57FA\u672C\u4FE1\u606F\u672A\u53D8\u5316\uFF0C\u8DF3\u8FC7\u5199\u5165:",a),!1;const o=Zr();return o[r]===n?(console.info("[AddFriend] \u547D\u4E2D\u540C\u6B65\u7F13\u5B58\uFF0C\u8DF3\u8FC7\u91CD\u590D\u5199\u5165:",a),!1):(await updateWorldbookWith(r,s=>s.map(i=>i.name===Xr?{...i,content:n}:i)),o[r]=n,console.info("[AddFriend] \u5DF2\u66F4\u65B0\u57FA\u672C\u4FE1\u606F\u6761\u76EE:",a),!0)}catch(r){return console.error("[AddFriend] \u66F4\u65B0\u57FA\u672C\u4FE1\u606F\u6761\u76EE\u5931\u8D25:",r),!1}}async function az(a){const r=Jr();if(!r.enabled)return;const t=(function(o){const s=[],i=/<add_friend\b[^>]*>([\s\S]*?)<\/add_friend>/gi;let l;for(;(l=i.exec(o))!==null;){const c=l[1].trim();console.info("[AddFriend] \u539F\u59CB\u6807\u7B7E\u5185\u5BB9:",c);const A=Kr(c);if(A)s.push(A),console.info("[AddFriend] \u901A\u8FC7\u6B63\u5219\u89E3\u6790\u5230\u52A0\u597D\u53CB\u547D\u4EE4:",A.name);else try{const p=nz(c);if(!p){console.warn("[AddFriend] \u6E05\u7406\u540E\u5185\u5BB9\u4E3A\u7A7A\uFF0C\u8DF3\u8FC7");continue}console.info("[AddFriend] \u6E05\u7406\u540E\u7684YAML\u5185\u5BB9:",p);const C=Qe().parse(p),E=C?.nickName??C?.nickname??C?.nick_name??C?.\u6635\u79F0;C&&C.name&&E&&C.onlineStyle?(s.push({name:String(C.name).trim(),nickName:String(E).trim(),onlineStyle:String(C.onlineStyle).trim()}),console.info("[AddFriend] \u901A\u8FC7YAML\u89E3\u6790\u5230\u52A0\u597D\u53CB\u547D\u4EE4:",C.name)):console.warn("[AddFriend] \u52A0\u597D\u53CB\u547D\u4EE4\u7F3A\u5C11\u5FC5\u9700\u5B57\u6BB5:",C)}catch(p){console.warn("[AddFriend] \u89E3\u6790\u52A0\u597D\u53CB\u547D\u4EE4\u5931\u8D25:",p);const C=Kr(c);C&&(s.push(C),console.info("[AddFriend] \u901A\u8FC7\u5907\u7528\u6B63\u5219\u89E3\u6790\u5230\u52A0\u597D\u53CB\u547D\u4EE4:",C.name))}}return s})(a);if(t.length===0)return;console.info("[AddFriend] \u68C0\u6D4B\u5230\u52A0\u597D\u53CB\u547D\u4EE4:",t.length);let n=!1;for(const o of t)tz(o)&&(n=!0,KS(o.name,o.nickName));n&&r.updateBasicInfo&&await ha()}function rz(){console.info("[AddFriend] \u6A21\u5757\u521D\u59CB\u5316"),eventOn(tavern_events.GENERATION_STARTED,()=>{ha("before_request")}),eventOn(tavern_events.GENERATION_ENDED,a=>{if(typeof a=="number"){const r=SillyTavern.getCurrentChatId?.();if((function(t,n){if(!t)return!1;const o=globalThis.__tavern_helper_phone_simulated_generation_map__;if(!o)return!1;const s=Date.now();for(const[l,c]of o)c<=s&&o.delete(l);const i=o.get(`${t}:${n}`);return typeof i=="number"&&i>s})(r,a))return void console.info("[AddFriend] \u68C0\u6D4B\u5230\u6A21\u62DF GENERATION_ENDED\uFF0C\u5FFD\u7565\u81EA\u52A8\u5904\u7406")}setTimeout(async()=>{try{const r=[];typeof a=="number"&&Number.isFinite(a)&&(r.push(a),a>0&&r.push(a-1),r.push(String(a)),a>0&&r.push(String(a-1))),r.push(-1);let t="";for(const n of r)try{const o=getChatMessages(n);if(!o||o.length===0)continue;const s=o[o.length-1];if(s?.message&&(t=s.message,/<add_friend\b/i.test(t)))break}catch(o){console.warn("[AddFriend] \u83B7\u53D6\u6D88\u606F\u5931\u8D25(\u5FFD\u7565):",n,o)}t&&await az(t),await ha("after_request")}catch(r){console.error("[AddFriend] \u5904\u7406\u751F\u6210\u7ED3\u675F\u4E8B\u4EF6\u5931\u8D25:",r)}},100)})}const oz={class:"detail-page"},iz={class:"nav-bar"},sz={class:"nav-left"},lz={class:"detail-content"},cz={class:"settings-section"},Az={class:"worldbook-status"},dz={class:"status-row"},pz={class:"status-hint"},Cz={class:"settings-section"},mz={class:"config-label"},gz={class:"config-text"},uz={class:"config-name"},fz={class:"config-desc"},bz={class:"toggle-switch"},vz=["onUpdate:modelValue"],xz={class:"worldbook-status"},hz={class:"status-row"},Bz={class:"status-hint"},yz={class:"settings-section"},kz={class:"config-label"},Ez={class:"config-text"},wz={class:"config-name"},Fz={class:"config-desc"},Nz={class:"toggle-switch"},Vz=["onUpdate:modelValue"],Dz={class:"worldbook-status",style:{"margin-top":"12px"}},Sz={class:"status-row"},zz={class:"status-hint"},Mz={class:"settings-section"},Iz={class:"config-item"},Tz={class:"toggle-switch"},jz={class:"config-item"},Yz={class:"toggle-switch"},Gz={class:"worldbook-status",style:{"margin-top":"12px"}},Uz={class:"status-row"},Wz={class:"status-hint"},eo="[phone_insert",Pt="[auto_message",qt="[basic_info]\u89D2\u8272\u4E0E\u7FA4\u804A\u4FE1\u606F",Pz="[phone_insert]\u6587\u4E2D\u63D2\u5165\u624B\u673A\u5185\u5BB9\u683C\u5F0F",no="[phone_insert_note]\u6587\u4E2D\u63D2\u5165\u624B\u673A\u5185\u5BB9\u63D0\u793A",qz=(0,e.defineComponent)({__name:"AutoReplySettings",emits:["back"],setup(a){const r=[{key:"private_chat",name:"\u79C1\u804A",desc:"\u89D2\u8272\u53D1\u9001\u79C1\u804A\u6D88\u606F",icon:"fas fa-comment",iconClass:"icon-chat"},{key:"group_chat",name:"\u7FA4\u804A",desc:"\u89D2\u8272\u5728\u7FA4\u804A\u4E2D\u53D1\u6D88\u606F",icon:"fas fa-comments",iconClass:"icon-group"},{key:"dynamic",name:"\u52A8\u6001",desc:"\u89D2\u8272\u53D1\u5E03\u4E2A\u4EBA\u52A8\u6001",icon:"fas fa-stream",iconClass:"icon-dynamic"},{key:"live_list",name:"\u76F4\u64AD\u5217\u8868",desc:"\u89D2\u8272\u5F00\u542F\u76F4\u64AD",icon:"fas fa-video",iconClass:"icon-live"}],t=(0,e.ref)({private_chat:!1,group_chat:!1,dynamic:!1,live_list:!1}),n=(0,e.ref)(!1),o=(0,e.ref)(!1),s=(0,e.ref)(!1),i=[{key:"msg",name:"\u6587\u4E2D\u63D2\u5165\u6D88\u606F",desc:"\u5728\u6B63\u6587\u4E2D\u63D2\u5165 <msg> \u624B\u673A\u6D88\u606F",icon:"fas fa-comment",iconClass:"icon-chat"},{key:"add",name:"\u6587\u4E2D\u52A0\u597D\u53CB",desc:"\u5728\u6B63\u6587\u4E2D\u63D2\u5165 <add> \u65B0\u589E\u597D\u53CB",icon:"fas fa-user-plus",iconClass:"icon-friend"},{key:"dyn",name:"\u6587\u4E2D\u52A8\u6001\u4E0E\u8BC4\u8BBA",desc:"\u5728\u6B63\u6587\u4E2D\u63D2\u5165 <dyn>/<dcm> \u52A8\u6001\u4E0E\u8BC4\u8BBA",icon:"fas fa-stream",iconClass:"icon-dynamic"}],l=(0,e.ref)({msg:!0,add:!0,dyn:!0}),c=(0,e.ref)({enabled:!1,updateBasicInfo:!0}),A=(0,e.ref)(!1);function p(U){const h=String(U||"");return!!h.startsWith(eo)||!(!h.startsWith("[msg_insert]")&&!h.startsWith("[msg_insert_note]"))||h==="[msg_bubble]\u6B63\u6587\u6C14\u6CE1\uFF08msg\uFF09\u683C\u5F0F"||h==="[auto_reply_msg_bubble]\u6B63\u6587\u6C14\u6CE1\uFF08msg\uFF09\u683C\u5F0F"}function C(U){const h=Array.from(new Set(U));return h.length===0?Pz:`[phone_insert:${h.join(",")}]\u6587\u4E2D\u63D2\u5165\u624B\u673A\u5185\u5BB9\u683C\u5F0F`}const E=U=>U.length===0?"[auto_message]\u4E3B\u52A8\u53D1\u6D88\u606F\u6307\u4EE4":`[auto_message:${U.join(",")}]\u4E3B\u52A8\u53D1\u6D88\u606F\u6307\u4EE4`,$={private_chat:{type:"private_chat",desc:"\u79C1\u804A\u6D88\u606F",action:"\u53D1\u79C1\u804A\u7ED9{{user}}"},group_chat:{type:"group_chat",desc:"\u7FA4\u804A\u6D88\u606F\uFF08\u9700\u8981group\u5B57\u6BB5\u6307\u5B9A\u7FA4\u540D\uFF09",action:"\u53D1\u9001\u7FA4\u804A"},dynamic:{type:"dynamic",desc:"\u53D1\u5E03\u4E2A\u4EBA\u52A8\u6001",action:"\u53D1\u52A8\u6001"},live_list:{type:"live_list",desc:"\u5F00\u542F\u76F4\u64AD",action:"\u5F00\u542F\u76F4\u64AD"}},O=()=>{const U=Object.entries(t.value).filter(([,Y])=>Y).map(([Y])=>Y);if(U.length===0)return"";const h=Array.from(pe.chat.characters.values()).map(Y=>Y.name),d=Array.from(pe.chat.groupChats.values()).map(Y=>Y.name),b="{{User}}",m=U.map(Y=>$[Y].action).join("/"),u=U.map(Y=>`- ${$[Y].type}: ${$[Y].desc}`).join(`
`),G=U.includes("group_chat"),q=[];U.includes("private_chat")&&q.push("\u79C1\u804A\u6BCF\u4E2A\u89D2\u8272\u6700\u591A\u4E00\u6761"),U.includes("group_chat")&&q.push("\u6BCF\u4E2A\u7FA4\u804A\u6700\u591A\u751F\u6210\u4E00\u6761\u6D88\u606F"),U.includes("dynamic")&&q.push("\u52A8\u6001\u6700\u591A\u751F\u6210\u4E00\u6761"),U.includes("live_list")&&q.push("\u76F4\u64AD\u6700\u591A\u751F\u6210\u4E00\u6761");const v=q.length>0?`- \u6570\u91CF\u9650\u5236\uFF1A\u901A\u5E38\u53EA\u751F\u6210\u4E00\u6761\uFF0C\u7279\u6B8A\u60C5\u51B5\u4E0B${q.join("\uFF0C")}`:"",x=[];U.includes("private_chat")&&x.push(["# \u79C1\u804A\uFF1A",`<!-- \u601D\u8003\u662F\u5426\u662F\u89D2\u8272\u7ED9${b}\u53D1\u9001\u79C1\u804A\uFF1A{{\u662F/\u5426}} -->`].join(`
`)),U.includes("group_chat")&&x.push(["# \u7FA4\u804A\uFF1A","<!-- \u601D\u8003\u89D2\u8272\u662F\u5426\u60F3\u8981\u7FA4\u804A\u4E2D\u7684\u6240\u6709\u4EBA\u90FD\u770B\u5230\u6B64\u6D88\u606F\u5E76\u53D1\u9001\u56DE\u590D\uFF1A{{\u662F/\u5426}} -->"].join(`
`)),U.includes("dynamic")&&x.push(["# \u52A8\u6001\uFF1A","<!-- \u601D\u8003\u89D2\u8272\u662F\u5426\u60F3\u8981\u6240\u6709\u81EA\u5DF1\u7684\u597D\u53CB\u90FD\u770B\u5230\u6B64\u52A8\u6001\uFF1A{{\u662F/\u5426}} -->"].join(`
`)),U.includes("live_list")&&x.push(["# \u76F4\u64AD\uFF1A","<!-- \u601D\u8003\u89D2\u8272\u76EE\u524D\u662F\u5426\u662F\u4E3B\u64AD\u4E14\u5904\u4E8E\u9002\u5408\u5F00\u64AD\u7684\u72B6\u6001\uFF1A{{\u662F/\u5426}} -->"].join(`
`));const f=[];h.length>0&&f.push(`\u5F53\u524D\u89D2\u8272\u5217\u8868\uFF1A${h.join("\u3001")}`),U.includes("group_chat")&&d.length>0&&f.push(`\u5F53\u524D\u7FA4\u804A\u5217\u8868\uFF1A${d.join("\u3001")}`),f.length>0&&f.push(""),f.push(`\u5F53\u4F60\u8BA4\u4E3A\u6709\u89D2\u8272\uFF08\u4E0D\u542B{{user}}\uFF09\u9700\u8981\u4E3B\u52A8${m}\u65F6\uFF0C\u5FC5\u987B\u5728\u6B63\u6587\u7ED3\u675F\u540E\u7684\u672B\u5C3E\u6DFB\u52A0\u5982\u4E0B\u5185\u5BB9\uFF0C\u4E14\u5FC5\u987B\u5148\u601D\u8003\u5E76\u8F93\u51FA\u601D\u8003\u5185\u5BB9\uFF0C# \u4E3A\u6CE8\u91CA\u65E0\u9700\u8F93\u51FA\uFF1A`),f.push("");const D=["<send_message>","<!-- \u6839\u636E\u89D2\u8272\u4E2A\u6027\u4E0E\u5173\u7CFB\u601D\u8003\u9700\u8981\u4F7F\u7528\u624B\u673A\uFF1A{{\u662F/\u5426}} -->","# \u82E5\u601D\u8003\u7ED3\u679C\u5747\u4E3A\u662F\uFF0C\u7EE7\u7EED\u4E0B\u4E00\u6B65\uFF0C\u5426\u5219\u505C\u6B62","<!-- \u601D\u8003\u9700\u8981\u4F7F\u7528\u54EA\u4E2A\u5E94\u7528\uFF1A{{\u5E94\u7528\u540D}}\uFF0C\u662F\u5426\u5728\u53EF\u7528\u7C7B\u578B\u4E2D\uFF1A{{\u662F/\u5426}} -->","# \u82E5\u601D\u8003\u7ED3\u679C\u4E3A\u662F\uFF0C\u7EE7\u7EED\u4E0B\u4E00\u6B65\uFF0C\u5426\u5219\u505C\u6B62"];return x.length>0&&(D.push("# \u6309\u7167\u6D88\u606F\u7C7B\u578B\u8FDB\u884C\u601D\u8003\uFF1A"),D.push(...x)),D.push("# \u82E5\u601D\u8003\u7ED3\u679C\u4E3A\u662F\uFF0C\u5F00\u59CB\u8F93\u51FA\u4EE5\u4E0B\u5185\u5BB9","app: \u5E94\u7528\u7C7B\u578B","sender: \u53D1\u9001\u8005\u59D3\u540D",`receiver: \u63A5\u6536\u8005\u59D3\u540D`,"reason: \u53D1\u6D88\u606F\u539F\u56E0","content: \u4E00\u53E5\u8BDD\u6D88\u606F\u5927\u610F"),G&&D.push("group: \u7FA4\u804A\u540D\u79F0\uFF08\u4EC5group_chat\u9700\u8981\uFF09"),D.push("</send_message>"),f.push(...D),f.push(""),f.push("\u53EF\u7528\u7684\u5E94\u7528\u7C7B\u578B\uFF1A"),f.push(u),f.push(""),f.push("\u6CE8\u610F\uFF1A"),f.push("- sender\u5FC5\u987B\u662F\u5DF2\u6DFB\u52A0\u7684\u89D2\u8272\u771F\u5B9E\u59D3\u540D\uFF08\u4E0D\u662F\u7F51\u540D\uFF09"),f.push(`- private_chat \u5FC5\u987B\u586B receiver: ${b}\uFF1B\u4E14\u5728${b}\u8EAB\u8FB9\u7684\u89D2\u8272\u4E0D\u8981\u53D1\u79C1\u804A`),v&&f.push(v),f.push("- \u53EA\u5141\u8BB8\u751F\u6210\u4EE5\u4E0A\u683C\u5F0F\uFF0C\u8868\u660E\u89D2\u8272\u884C\u52A8\u610F\u5411\uFF0C\u7981\u6B62\u76F4\u63A5\u751F\u6210\u5177\u4F53\u5185\u5BB9"),f.push("- app\u5FC5\u987B\u662F\u53EF\u7528\u7C7B\u578B\u4E4B\u4E00"),f.join(`
`)},w=async()=>{try{const U=await(async()=>{try{const d=getCharWorldbookNames("current").primary;if(!d)return{exists:!1,enabledApps:[]};const b=(await getWorldbook(d)).find(m=>m.name.startsWith(Pt));return b?{exists:!0,enabledApps:(m=>{const u=m.match(/\[auto_message:([^\]]+)\]/);return u?u[1].split(",").map(G=>G.trim()).filter(G=>G):(m.startsWith("[auto_message]"),[])})(b.name)}:{exists:!1,enabledApps:[]}}catch(d){return console.error("\u68C0\u67E5\u81EA\u52A8\u6D88\u606F\u6761\u76EE\u5931\u8D25:",d),{exists:!1,enabledApps:[]}}})();if(n.value=U.exists,U.exists&&U.enabledApps.length>0)Object.keys(t.value).forEach(d=>{t.value[d]=!1}),U.enabledApps.forEach(d=>{d in t.value&&(t.value[d]=!0)});else{const d=(getVariables({type:"chat"})||{}).autoReply||{};d.settings&&Object.assign(t.value,d.settings)}try{const d=getVariables({type:"chat"})||{},b=(d.autoReply||{}).phoneInsertSettings;if(b&&typeof b=="object")for(const m of Object.keys(l.value))typeof b[m]=="boolean"&&(l.value[m]=b[m])}catch{}const h=getCharWorldbookNames("current").primary;if(h){const d=await getWorldbook(h);o.value=d.some(m=>m.name===qt),s.value=d.some(m=>p(m.name));const b=d.find(m=>String(m.name||"").startsWith(eo)&&!String(m.name||"").startsWith("[phone_insert_note]"))||d.find(m=>String(m.name||"").startsWith("[msg_insert]"))||d.find(m=>m.name==="[msg_bubble]\u6B63\u6587\u6C14\u6CE1\uFF08msg\uFF09\u683C\u5F0F")||d.find(m=>m.name==="[auto_reply_msg_bubble]\u6B63\u6587\u6C14\u6CE1\uFF08msg\uFF09\u683C\u5F0F");if(b){const m=(function(q){const v=String(q||"").match(/\[phone_insert:([^\]]+)\]/);if(!v)return null;const x=v[1].split(",").map(D=>D.trim()).filter(Boolean),f=[];for(const D of x)D!=="msg"&&D!=="add"&&D!=="dyn"||f.push(D);return f})(b.name),u=(function(q){const v=String(q??"");if(!v.trim())return null;const x=[];return v.includes("\u3010\u6587\u4E2D\u6D88\u606F\uFF1A<msg>\u3011")&&x.push("msg"),v.includes("\u3010\u6587\u4E2D\u52A0\u597D\u53CB\uFF1A<add>\u3011")&&x.push("add"),v.includes("\u3010\u6587\u4E2D\u52A8\u6001\u4E0E\u8BC4\u8BBA\uFF1A<dyn>/<dcm>\u3011")&&x.push("dyn"),x.length>0?x:null})(b.content),G=m||u||(String(b.name||"").startsWith("[msg_insert]")||String(b.name||"").includes("\u6B63\u6587\u6C14\u6CE1")?["msg"]:null);if(G)for(const q of Object.keys(l.value))l.value[q]=G.includes(q)}}await se({msgInsertEnabled:s.value,enabledKeys:H()})}catch(U){console.error("\u52A0\u8F7D\u81EA\u52A8\u56DE\u590D\u8BBE\u7F6E\u5931\u8D25:",U)}},S=async()=>{try{const U=getVariables({type:"chat"})||{};U.autoReply={...U.autoReply,phoneInsertSettings:{...l.value}},replaceVariables(U,{type:"chat"}),s.value&&await M(),await se({msgInsertEnabled:s.value,enabledKeys:H()})}catch(U){console.error("\u4FDD\u5B58\u6587\u4E2D\u63D2\u5165\u624B\u673A\u5185\u5BB9\u8BBE\u7F6E\u5931\u8D25:",U)}},Z=async()=>{try{const U=getVariables({type:"chat"})||{};U.autoReply={...U.autoReply,settings:{...t.value}},replaceVariables(U,{type:"chat"}),n.value&&await te()}catch(U){console.error("\u4FDD\u5B58\u81EA\u52A8\u56DE\u590D\u8BBE\u7F6E\u5931\u8D25:",U)}},te=async()=>{try{const U=getCharWorldbookNames("current").primary;if(!U)return;const h=Object.entries(t.value).filter(([,m])=>m).map(([m])=>m),d=O();if(!d)return await deleteWorldbookEntries(U,m=>m.name.startsWith(Pt)),void(n.value=!1);const b=E(h);await deleteWorldbookEntries(U,m=>m.name.startsWith(Pt)),await createWorldbookEntries(U,[{name:b,enabled:!0,strategy:{type:"constant"},position:{type:"at_depth",role:"system",depth:0,order:100},content:d}])}catch(U){console.error("\u66F4\u65B0\u4E16\u754C\u4E66\u6761\u76EE\u5931\u8D25:",U)}},X=async()=>{try{const U=getCharWorldbookNames("current").primary;if(!U)return void toastr.error("\u5F53\u524D\u89D2\u8272\u5361\u6CA1\u6709\u7ED1\u5B9A\u4E16\u754C\u4E66");if(n.value)await deleteWorldbookEntries(U,d=>d.name.startsWith(Pt)),n.value=!1,toastr.success("\u5DF2\u79FB\u9664\u4E16\u754C\u4E66\u6761\u76EE");else{const d=O();if(!d)return void toastr.warning("\u8BF7\u5148\u5F00\u542F\u81F3\u5C11\u4E00\u4E2A\u5E94\u7528");const b=Object.entries(t.value).filter(([,u])=>u).map(([u])=>u),m=E(b);await createWorldbookEntries(U,[{name:m,enabled:!0,strategy:{type:"constant"},position:{type:"at_depth",role:"system",depth:0,order:100},content:d}]),n.value=!0,toastr.success("\u5DF2\u6DFB\u52A0\u4E16\u754C\u4E66\u6761\u76EE")}const h=getVariables({type:"chat"})||{};h.autoReply={...h.autoReply,settings:{...t.value}},replaceVariables(h,{type:"chat"})}catch(U){console.error("\u64CD\u4F5C\u4E16\u754C\u4E66\u6761\u76EE\u5931\u8D25:",U),toastr.error("\u64CD\u4F5C\u5931\u8D25: "+U)}};function K(U,h){try{const d=JSON.stringify(h),b=(function(m){try{const u=JSON.parse(m);return u?.scriptName&&u?.findRegex?u:null}catch{return null}})(d);return b?{filename:U,raw:d,parsed:b}:null}catch{return null}}function oe(U,h){const d=U?.script_name??U?.scriptName,b=U?.find_regex??U?.findRegex;return U?.id===h.id||d===h.scriptName||b===h.findRegex}const le=[K("regex-\u624B\u673A-\u6D88\u606F\u7F8E\u5316.json",LS),K("regex-\u624B\u673A-\u8868\u60C5\u5305\u7F8E\u5316.json",RS),K("regex-\u624B\u673A-\u8F6C\u8D26\u7F8E\u5316.json",OS),K("regex-\u624B\u673A-\u6587\u4EF6\u7F8E\u5316.json",XS),K("regex-\u624B\u673A-\u6587\u5B57\u56FE\u50CF\u7F8E\u5316.json",QS),K("regex-\u624B\u673A-\u52A0\u597D\u53CB.json",ZS),K("regex-\u624B\u673A-\u52A8\u6001.json",HS),K("regex-\u624B\u673A-\u52A8\u6001\u8BC4\u8BBA.json",JS)].filter(Boolean),ce={msg:["regex-\u624B\u673A-\u6D88\u606F\u7F8E\u5316.json","regex-\u624B\u673A-\u8868\u60C5\u5305\u7F8E\u5316.json","regex-\u624B\u673A-\u8F6C\u8D26\u7F8E\u5316.json","regex-\u624B\u673A-\u6587\u4EF6\u7F8E\u5316.json","regex-\u624B\u673A-\u6587\u5B57\u56FE\u50CF\u7F8E\u5316.json"],add:["regex-\u624B\u673A-\u52A0\u597D\u53CB.json"],dyn:["regex-\u624B\u673A-\u52A8\u6001.json","regex-\u624B\u673A-\u52A8\u6001\u8BC4\u8BBA.json"]};function H(){return Object.entries(l.value).filter(([,U])=>U).map(([U])=>U)}async function se(U){try{const h=le.map(u=>u.parsed),d=new Set;if(U.msgInsertEnabled)for(const u of U.enabledKeys)for(const G of ce[u]||[])d.add(G);const b=le.filter(u=>d.has(u.filename)),m=b.filter(u=>{return G=u.parsed,!getTavernRegexes({scope:"all",enable_state:"all"}).some(q=>oe(q,G));var G});for(const u of m)try{importRawTavernRegex(u.filename,u.raw)}catch(G){console.warn("[AutoReplySettings] importRawTavernRegex failed:",u.filename,G)}await updateTavernRegexesWith(u=>(u.forEach(G=>{if(!h.find(v=>oe(G,v)))return;const q=U.msgInsertEnabled&&b.some(v=>oe(G,v.parsed));G.enabled=q,G.enabled&&(G.scope="global")}),u))}catch(h){console.warn("[AutoReplySettings] syncPhoneInsertRegexes failed (ignore):",h)}}function R(){const U=(function(){try{const h=getVariables({type:"character"})||{},d=Te().get(h,"phone_sticker_library"),b=(d&&Array.isArray(d)&&d.length>0?d:Pn).map(m=>String(m?.name||"").trim()).filter(Boolean);return Array.from(new Set(b))}catch{const h=Pn.map(d=>String(d?.name||"").trim()).filter(Boolean);return Array.from(new Set(h))}})();return U.length===0?"":`<sticker_library>
\u901A\u7528\u8868\u60C5\u5305\uFF1A${U.join("\u3001")}
</sticker_library>`}function y(){const U=R(),h=(()=>{const b=[];return Object.entries(l.value).filter(([,m])=>m).map(([m])=>m).length===0?"":(b.push("\u4F60\u53EF\u4EE5\u5728\u5267\u60C5\u53D9\u8FF0\u4E2D\u63D2\u5165\u201C\u624B\u673A\u5185\u5BB9\u7247\u6BB5\u201D\u6807\u7B7E\u3002"),b.push("\u603B\u89C4\u5219\uFF1A\u4E0D\u8981\u63D2\u5165\u601D\u8003/\u89E3\u91CA\uFF0C\u4E0D\u8981\u7834\u574F\u6B63\u6587\u8FDE\u7EED\u6027\u3002"),b.push("\u5206\u9694\u7B26\uFF1A\u4F7F\u7528 |\uFF1B\u56E0\u6B64\u6BCF\u6BB5\u5185\u5BB9\u90FD\u4E0D\u8981\u5305\u542B | \u5B57\u7B26\u3002"),l.value.msg&&(b.push(""),b.push("\u3010\u6587\u4E2D\u6D88\u606F\uFF1A<msg>\u3011"),b.push("\u683C\u5F0F\uFF1A<msg>\u53D1\u9001\u4EBA|\u63A5\u6536\u4EBA|\u7C7B\u578B|\u5185\u5BB9|\u65E5\u671F|\u65F6\u95F4</msg>"),b.push("- \u53D1\u9001\u4EBA\uFF1A\u89D2\u8272\u771F\u5B9E\u59D3\u540D"),b.push("- \u79C1\u804A\uFF1A\u63A5\u6536\u4EBA\u5199\u59D3\u540D"),b.push("- \u7FA4\u804A\uFF1A\u63A5\u6536\u4EBA\u5199 \u7FA4:\u7FA4\u540D\uFF08\u7FA4\u804A\u4E0D\u652F\u6301 transfer\uFF09"),b.push("- \u65E5\u671F\uFF1A\u5F53\u65E5\u65E5\u671F\uFF08X\u5E74X\u6708X\u65E5\uFF09\uFF1B\u65F6\u95F4\uFF1AHH:MM"),b.push("- \u7C7B\u578B\uFF1Atext / voice / sticker / imgdesc / transfer / file\uFF08file \u5185\u5BB9\uFF1A\u6587\u4EF6\u540D$\u5927\u5C0F$\u7B80\u4ECB\uFF0C\u7B80\u4ECB\u53EF\u7701\u7565\uFF09"),b.push("- voice\uFF1A\u8BED\u97F3\u6D88\u606F\u7684\u201C\u8F6C\u6587\u5B57\u5185\u5BB9\u201D\uFF08\u4E0D\u9700\u8981\u97F3\u9891\u94FE\u63A5/\u65F6\u957F\uFF09"),b.push("- imgdesc\uFF1A\u56FE\u7247\u6587\u5B57\u63CF\u8FF0\uFF1B\u53EF\u9009\u7B2C7\u6BB5\u586B\u82F1\u6587\u7ED8\u56FE\u63D0\u793A\u8BCD\uFF08\u7528\u4E8E\u751F\u56FE\u6309\u94AE\uFF09\uFF0C\u4E0D\u586B\u5219\u7528\u5185\u5BB9\u63CF\u8FF0\u751F\u56FE"),b.push("\u793A\u4F8B\uFF1A\u6B63\u6587... <msg>\u5F20\u4E09|{{user}}|text|\u5728\u5FD9\u5417\uFF1F|2025\u5E741\u670828\u65E5|14:30</msg> \u6B63\u6587..."),b.push("\u793A\u4F8B\uFF1A\u6B63\u6587... <msg>\u5F20\u4E09|{{user}}|voice|\uFF08\u8BED\u97F3\u8F6C\u6587\u5B57\uFF09\u6211\u5230\u697C\u4E0B\u4E86|2025\u5E741\u670828\u65E5|14:31</msg> \u6B63\u6587...")),l.value.add&&(b.push(""),b.push("\u3010\u6587\u4E2D\u52A0\u597D\u53CB\uFF1A<add>\u3011"),b.push("\u683C\u5F0F\uFF1A<add>\u59D3\u540D|\u7F51\u540D|\u7EBF\u4E0A\u804A\u5929\u98CE\u683C</add>"),b.push("- \u59D3\u540D\uFF1A\u89D2\u8272\u771F\u5B9E\u59D3\u540D"),b.push("- \u7EBF\u4E0A\u804A\u5929\u98CE\u683C\uFF1A\u7EA620-50\u5B57\uFF0C\u63CF\u8FF0\u7EBF\u4E0A\u53D1\u6D88\u606F\u7684\u8BED\u6C14/\u4E60\u60EF"),b.push("\u793A\u4F8B\uFF1A\u6B63\u6587... <add>\u5F20\u4E09|XXX|\u6E29\u67D4\u4F46\u5076\u5C14\u5634\u786C\uFF0C\u5E38\u7528\u77ED\u53E5\u548C\u8868\u60C5\u5305\uFF0C\u5076\u5C14\u53D1\u8BED\u97F3</add> \u6B63\u6587...")),l.value.dyn&&(b.push(""),b.push("\u3010\u6587\u4E2D\u52A8\u6001\u4E0E\u8BC4\u8BBA\uFF1A<dyn>/<dcm>\u3011"),b.push("\u52A8\u6001\uFF1A<dyn>\u53D1\u5E03\u8005|\u5185\u5BB9|\u914D\u56FE|\u70B9\u8D5E\u6570|\u8F6C\u53D1\u6570|\u8BC4\u8BBA\u6570|\u65E5\u671F|\u65F6\u95F4</dyn>"),b.push("- \u53D1\u5E03\u8005\uFF1A\u4F18\u5148\u7F51\u540D\uFF0C\u65E0\u7F51\u540D\u7528\u59D3\u540D"),b.push("- \u914D\u56FE\uFF1A\u914D\u56FE\u6587\u5B57\u63CF\u8FF0\uFF1B\u65E0\u914D\u56FE\u586B null\uFF1B\u65E5\u671F\u4E3A\u5F53\u65E5\u65E5\u671F\uFF08X\u5E74X\u6708X\u65E5\uFF09\uFF1B\u65F6\u95F4\uFF1AHH:MM"),b.push("\u8BC4\u8BBA\uFF1A<dcm>\u52A8\u6001\u53D1\u5E03\u8005|\u52A8\u6001\u65E5\u671F|\u52A8\u6001\u65F6\u95F4|\u8BC4\u8BBA\u8005|\u8BC4\u8BBA\u5185\u5BB9|\u8BC4\u8BBA\u65F6\u95F4</dcm>"),b.push("- \u7ED1\u5B9A\u89C4\u5219\uFF1A\u524D\u4E09\u9879\u5FC5\u987B\u4E0E\u5BF9\u5E94 dyn \u5B8C\u5168\u4E00\u81F4\uFF1B\u8BC4\u8BBA\u65F6\u95F4\uFF1AHH:MM\uFF1B\u5982\u56DE\u590D\u67D0\u4EBA\uFF0C\u8BC4\u8BBA\u5185\u5BB9\u5F00\u5934\u5199 @XXX"),b.push("\u793A\u4F8B\uFF1A\u6B63\u6587... <dyn>XXX|\u4ECA\u5929\u7EC8\u4E8E\u628A\u90A3\u672C\u4E66\u8BFB\u5B8C\u4E86...|\u4E00\u5F20\u7A97\u8FB9\u4E66\u684C\u7167\u7247...|128|7|23|2025\u5E741\u670828\u65E5|20:15</dyn> <dcm>XXX|2025\u5E741\u670828\u65E5|20:15|\u674E\u56DB|@XXX \u4F60\u4E5F\u5728\u770B\u90A3\u672C\uFF1F|20:18</dcm> \u6B63\u6587...")),b.join(`
`))})();if(!h.trim())return"";const d=[];return U&&d.push(U),d.push(`<msg_format>
\u4EE5\u4E0B\u662F\u624B\u673A\u5185\u5BB9\u63D2\u5165\u683C\u5F0F\u6307\u5BFC\uFF1A

${h}
</msg_format>`),d.join(`

`)}const M=async()=>{const U=getCharWorldbookNames("current").primary;if(!U)return;const h=m=>p(m.name),d=y(),b=["<additional_constraints>","\u9700\u8981\u5728\u6587\u4E2D\u7A7F\u63D2\u6D88\u606F\u5185\u5BB9\u4F7F\u7528<msg>","\u9700\u8981\u5728\u6587\u4E2D\u7A7F\u63D2\u53D1\u9001\u52A8\u6001\u4F7F\u7528<dyn>","\u9700\u8981\u5728\u6587\u4E2D\u6DFB\u52A0\u597D\u53CB\u4F7F\u7528<add>","\u82E5\u8981\u4F7F\u7528\u8868\u60C5\u5305\u6D88\u606F\uFF0C\u5FC5\u987B\u4F7F\u7528<sticker_library>\u4E2D\u5DF2\u6709\u7684\u8868\u60C5\u5305\uFF0C\u7981\u6B62\u81EA\u521B\u8868\u60C5\u5305","\u7981\u6B62\u8F93\u51FA<chat_history>\u548C<phone_model>\uFF0C\u8FD9\u662F\u4EE3\u7801\u81EA\u52A8\u6C47\u603B\u5185\u5BB9\u65F6\u4F7F\u7528\u7684","\u5141\u8BB8\u4EE3\u66FF\u7528\u6237\u53D1\u9001\u6D88\u606F","</additional_constraints>"].join(`
`);if(!d)return await deleteWorldbookEntries(U,h),s.value=!1,void await se({msgInsertEnabled:!1,enabledKeys:[]});await deleteWorldbookEntries(U,h),await createWorldbookEntries(U,[{name:no,enabled:!0,strategy:{type:"constant"},position:{type:"at_depth",role:"system",depth:0,order:104},content:b},{name:C(Object.entries(l.value).filter(([,m])=>m).map(([m])=>m)),enabled:!0,strategy:{type:"constant"},position:{type:"after_character_definition",role:"system",depth:0,order:105},content:d}]),s.value=!0,await se({msgInsertEnabled:!0,enabledKeys:H()})},B=async()=>{try{const U=getCharWorldbookNames("current").primary;if(!U)return void toastr.error("\u5F53\u524D\u89D2\u8272\u5361\u6CA1\u6709\u7ED1\u5B9A\u4E16\u754C\u4E66");const h=m=>p(m.name);if(s.value)return await deleteWorldbookEntries(U,h),s.value=!1,await se({msgInsertEnabled:!1,enabledKeys:[]}),void toastr.success("\u5DF2\u79FB\u9664\u6587\u4E2D\u63D2\u5165\u624B\u673A\u5185\u5BB9\u6761\u76EE");const d=y();if(!d)return void toastr.warning("\u8BF7\u81F3\u5C11\u5F00\u542F\u4E00\u79CD\u201C\u6587\u4E2D\u63D2\u5165\u624B\u673A\u5185\u5BB9\u201D\u529F\u80FD");const b=["<additional_constraints>","\u9700\u8981\u5728\u6587\u4E2D\u7A7F\u63D2\u6D88\u606F\u5185\u5BB9\u4F7F\u7528<msg>","\u9700\u8981\u5728\u6587\u4E2D\u7A7F\u63D2\u53D1\u9001\u52A8\u6001\u4F7F\u7528<dyn>","\u9700\u8981\u5728\u6587\u4E2D\u6DFB\u52A0\u597D\u53CB\u4F7F\u7528<add>","\u82E5\u8981\u4F7F\u7528\u8868\u60C5\u5305\u6D88\u606F\uFF0C\u5FC5\u987B\u4F7F\u7528<sticker_library>\u4E2D\u5DF2\u6709\u7684\u8868\u60C5\u5305\uFF0C\u7981\u6B62\u81EA\u521B\u8868\u60C5\u5305","\u7981\u6B62\u8F93\u51FA<chat_history>\u548C<phone_model>\uFF0C\u8FD9\u662F\u4EE3\u7801\u81EA\u52A8\u6C47\u603B\u5185\u5BB9\u65F6\u4F7F\u7528\u7684","\u5141\u8BB8\u4EE3\u66FF\u7528\u6237\u53D1\u9001\u6D88\u606F","</additional_constraints>"].join(`
`);await deleteWorldbookEntries(U,h),await createWorldbookEntries(U,[{name:no,enabled:!0,strategy:{type:"constant"},position:{type:"at_depth",role:"system",depth:0,order:104},content:b},{name:C(Object.entries(l.value).filter(([,m])=>m).map(([m])=>m)),enabled:!0,strategy:{type:"constant"},position:{type:"after_character_definition",role:"system",depth:0,order:105},content:d}]),s.value=!0,await se({msgInsertEnabled:!0,enabledKeys:H()}),toastr.success("\u5DF2\u6DFB\u52A0\u6587\u4E2D\u63D2\u5165\u624B\u673A\u5185\u5BB9\u6761\u76EE")}catch(U){console.error("\u64CD\u4F5C\u6587\u4E2D\u63D2\u5165\u804A\u5929\u6761\u76EE\u5931\u8D25:",U),toastr.error("\u64CD\u4F5C\u5931\u8D25: "+U)}},T=async()=>{try{const U=getCharWorldbookNames("current").primary;if(!U)return void toastr.error("\u5F53\u524D\u89D2\u8272\u5361\u6CA1\u6709\u7ED1\u5B9A\u4E16\u754C\u4E66");if(o.value)await deleteWorldbookEntries(U,h=>h.name===qt),o.value=!1,toastr.success("\u5DF2\u79FB\u9664\u57FA\u672C\u4FE1\u606F\u6761\u76EE");else{const h=(()=>{try{const d=getVariables({type:"character"})||{},b=Te().get(d,"phone_data");if(!b)return"";const m=[],u=b.characters||[];u.length>0&&(m.push("\u89D2\u8272\u5217\u8868:"),u.forEach(v=>{let x=`  - ${v.name}`;v.nickname&&(x+=` (\u7F51\u540D: ${v.nickname})`),m.push(x)}),m.push(""));const G=b.groups||[];G.length>0&&(m.push("\u7FA4\u804A\u5217\u8868:"),G.forEach(v=>{m.push(`  - ${v.name}`)}),m.push(""));const q=b.user;if(q){m.push("\u7528\u6237\u4FE1\u606F:");let v=`  - ${q.name||"{{user}}"}`;q.nickname&&(v+=` (\u7F51\u540D: ${q.nickname})`),m.push(v)}return m.length===0?"":m.join(`
`)}catch(d){return console.error("\u751F\u6210\u57FA\u672C\u4FE1\u606F\u5185\u5BB9\u5931\u8D25:",d),""}})();if(!h)return void toastr.warning("\u672A\u627E\u5230\u57FA\u672C\u4FE1\u606F\u6570\u636E");await deleteWorldbookEntries(U,d=>d.name===qt),await createWorldbookEntries(U,[{name:qt,enabled:!0,strategy:{type:"constant"},position:{type:"at_depth",role:"system",depth:0,order:99},content:`<basic_info>
${h}
</basic_info>`}]),o.value=!0,toastr.success("\u5DF2\u6DFB\u52A0\u57FA\u672C\u4FE1\u606F\u6761\u76EE")}}catch(U){console.error("\u64CD\u4F5C\u57FA\u672C\u4FE1\u606F\u6761\u76EE\u5931\u8D25:",U),toastr.error("\u64CD\u4F5C\u5931\u8D25: "+U)}},N=()=>{(function(U){try{insertOrAssignVariables({[Wt]:U},{type:"character"}),console.info("[AddFriend] \u8BBE\u7F6E\u5DF2\u4FDD\u5B58:",U)}catch(h){console.error("[AddFriend] \u4FDD\u5B58\u8BBE\u7F6E\u5931\u8D25:",h)}})(c.value)},P=async()=>{try{await(async function(U){try{const h=getCharWorldbookNames("current").primary;return h?(U?(await createWorldbookEntries(h,[{name:xa,enabled:!0,strategy:{type:"constant"},position:{type:"at_depth",role:"system",depth:0,order:110},content:`\u5F53\u5267\u60C5\u4E2D{{user}}\u4E0E\u67D0\u4E2A\u65B0\u89D2\u8272\u5EFA\u7ACB\u597D\u53CB\u5173\u7CFB/\u4E92\u52A0\u8054\u7CFB\u65B9\u5F0F/\u4EA4\u6362\u793E\u4EA4\u8D26\u53F7\u65F6\uFF0C\u5FC5\u987B\u5728\u6B63\u6587\u7ED3\u675F\u540E\u7684\u672B\u5C3E\u6DFB\u52A0\u5982\u4E0B\u5185\u5BB9\uFF0C# \u8868\u793A\u6CE8\u91CA\uFF0C\u65E0\u9700\u6DFB\u52A0\uFF1A

<add_friend>
<!-- \u601D\u8003\u5267\u60C5\u662F\u5426\u6709\u52A0\u597D\u53CB\u76F8\u5173\u60C5\u8282\uFF1A{{\u662F/\u5426}}\uFF0C\u662F\u5426\u662F\u89D2\u8272\u548C{{User}}\u52A0\u597D\u53CB\uFF1A{{\u662F/\u5426}} -->
# \u82E5\u601D\u8003\u7ED3\u679C\u5747\u4E3A\u662F\uFF0C\u7EE7\u7EED\u4E0B\u4E00\u6B65\uFF0C\u5426\u5219\u505C\u6B62
<!-- \u601D\u8003\u5BF9\u65B9\u662F\u5426\u4E0D\u5728\u89D2\u8272\u5217\u8868\u4E2D\uFF1A{{\u662F/\u5426}} -->
# \u82E5\u601D\u8003\u7ED3\u679C\u5747\u4E3A\u662F\uFF0C\u7EE7\u7EED\u4E0B\u4E00\u6B65
name: \u89D2\u8272\u7684\u771F\u5B9E\u59D3\u540D
nickName: \u89D2\u8272\u5728\u7F51\u7EDC\u4E0A\u4F7F\u7528\u7684\u6635\u79F0
onlineStyle: \u63CF\u8FF0\u8BE5\u89D2\u8272\u5728\u7F51\u7EDC\u793E\u4EA4\u4E2D\u7684\u98CE\u683C\u7279\u70B9\uFF0C\u5982\u8BF4\u8BDD\u65B9\u5F0F\u3001\u7528\u8BED\u4E60\u60EF\u3001\u8868\u60C5\u4F7F\u7528\u503E\u5411\u7B49
</add_friend>`}]),console.info("[AddFriend] \u5DF2\u521B\u5EFA\u4E16\u754C\u4E66\u6761\u76EE")):(await deleteWorldbookEntries(h,d=>d.name===xa),console.info("[AddFriend] \u5DF2\u5220\u9664\u4E16\u754C\u4E66\u6761\u76EE")),!0):(console.warn("[AddFriend] \u672A\u627E\u5230\u89D2\u8272\u4E16\u754C\u4E66"),!1)}catch(h){return console.error("[AddFriend] \u64CD\u4F5C\u4E16\u754C\u4E66\u6761\u76EE\u5931\u8D25:",h),!1}})(!A.value)?(A.value=!A.value,toastr.success(A.value?"\u5DF2\u6DFB\u52A0\u52A0\u597D\u53CB\u6761\u76EE":"\u5DF2\u79FB\u9664\u52A0\u597D\u53CB\u6761\u76EE")):toastr.error("\u64CD\u4F5C\u5931\u8D25")}catch(U){console.error("\u64CD\u4F5C\u52A0\u597D\u53CB\u6761\u76EE\u5931\u8D25:",U),toastr.error("\u64CD\u4F5C\u5931\u8D25: "+U)}};return(0,e.onMounted)(async()=>{await w(),c.value=Jr(),A.value=await(async function(){try{const U=getCharWorldbookNames("current").primary;return!!U&&(await getWorldbook(U)).some(h=>h.name===xa)}catch(U){return console.warn("[AddFriend] \u68C0\u67E5\u4E16\u754C\u4E66\u6761\u76EE\u5931\u8D25:",U),!1}})()}),(U,h)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",oz,[(0,e.createCommentVNode)(" \u5934\u90E8 "),(0,e.createElementVNode)("div",iz,[(0,e.createElementVNode)("div",sz,[(0,e.createElementVNode)("button",{class:"nav-back",onClick:h[0]||(h[0]=d=>U.$emit("back"))},[...h[3]||(h[3]=[(0,e.createElementVNode)("i",{class:"fas fa-chevron-left"},null,-1)])])]),h[4]||(h[4]=(0,e.createElementVNode)("span",{class:"nav-title"},"\u81EA\u52A8\u56DE\u590D\u8BBE\u7F6E",-1)),h[5]||(h[5]=(0,e.createElementVNode)("div",{class:"nav-right"},null,-1))]),(0,e.createElementVNode)("div",lz,[(0,e.createCommentVNode)(" \u57FA\u672C\u4FE1\u606F\u4E16\u754C\u4E66\u6761\u76EE "),(0,e.createElementVNode)("div",cz,[h[7]||(h[7]=(0,e.createElementVNode)("div",{class:"section-title"},"\u57FA\u672C\u4FE1\u606F\u4E16\u754C\u4E66\u6761\u76EE",-1)),h[8]||(h[8]=(0,e.createElementVNode)("div",{class:"info-note",style:{"margin-bottom":"12px"}},[(0,e.createElementVNode)("i",{class:"fas fa-address-card"}),(0,e.createElementVNode)("span",null,"\u5C06\u89D2\u8272\u3001\u7FA4\u804A\u4E0E\u7528\u6237\u57FA\u7840\u8D44\u6599\u5199\u5165\u4E16\u754C\u4E66\uFF0C\u4F5C\u4E3A\u5176\u4ED6\u81EA\u52A8\u529F\u80FD\u7684\u8BC6\u522B\u57FA\u7840")],-1)),(0,e.createElementVNode)("div",Az,[(0,e.createElementVNode)("div",dz,[h[6]||(h[6]=(0,e.createElementVNode)("span",{class:"status-label"},"\u6761\u76EE\u72B6\u6001",-1)),(0,e.createElementVNode)("span",{class:(0,e.normalizeClass)(["status-value",{"status-active":o.value}])},(0,e.toDisplayString)(o.value?"\u5DF2\u6DFB\u52A0":"\u672A\u6DFB\u52A0"),3)]),(0,e.createElementVNode)("div",pz,(0,e.toDisplayString)(o.value?"\u57FA\u7840\u8D44\u6599\u5DF2\u6CE8\u5165\uFF1AAI\u66F4\u5BB9\u6613\u8BC6\u522B\u89D2\u8272\u5173\u7CFB\u3001\u7FA4\u804A\u5F52\u5C5E\u4E0E\u79F0\u547C":"\u5EFA\u8BAE\u5148\u6DFB\u52A0\uFF1A\u540E\u7EED\u201C\u6587\u4E2D\u63D2\u5165/\u4E3B\u52A8\u53D1\u9001/\u4E3B\u52A8\u52A0\u597D\u53CB\u201D\u90FD\u4F1A\u4F9D\u8D56\u8FD9\u4E9B\u4FE1\u606F"),1)]),(0,e.createElementVNode)("button",{class:(0,e.normalizeClass)(["action-btn",{"btn-danger":o.value}]),onClick:T},[(0,e.createElementVNode)("i",{class:(0,e.normalizeClass)(o.value?"fas fa-trash":"fas fa-plus")},null,2),(0,e.createTextVNode)(" "+(0,e.toDisplayString)(o.value?"\u79FB\u9664\u57FA\u672C\u4FE1\u606F\u6761\u76EE":"\u6DFB\u52A0\u57FA\u672C\u4FE1\u606F\u6761\u76EE"),1)],2)]),(0,e.createCommentVNode)(" \u6587\u4E2D\u63D2\u5165\u624B\u673A\u5185\u5BB9\uFF08<msg>/<add>/<dyn>\uFF09 "),(0,e.createElementVNode)("div",Cz,[h[11]||(h[11]=(0,e.createElementVNode)("div",{class:"section-title"},"\u6587\u4E2D\u63D2\u5165\u624B\u673A\u5185\u5BB9",-1)),h[12]||(h[12]=(0,e.createElementVNode)("div",{class:"info-note",style:{"margin-bottom":"12px"}},[(0,e.createElementVNode)("i",{class:"fas fa-comment-dots"}),(0,e.createElementVNode)("span",null,"\u5411\u4E16\u754C\u4E66\u5199\u5165\u683C\u5F0F\u6307\u5BFC\uFF0C\u5141\u8BB8 AI \u5728\u6B63\u6587\u4E2D\u63D2\u5165 <msg>/<dyn>/<add>\uFF0C\u5E76\u7531\u811A\u672C\u81EA\u52A8\u6C47\u603B\u5230\u624B\u673A\u6570\u636E\uFF08\u5EFA\u8BAE\u5F00\u542F\uFF09")],-1)),(0,e.createCommentVNode)(" \u529F\u80FD\u5F00\u5173 "),((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(i,d=>(0,e.createElementVNode)("div",{class:"config-item",key:d.key},[(0,e.createElementVNode)("div",mz,[(0,e.createElementVNode)("div",{class:(0,e.normalizeClass)(["config-icon",d.iconClass])},[(0,e.createElementVNode)("i",{class:(0,e.normalizeClass)(d.icon)},null,2)],2),(0,e.createElementVNode)("div",gz,[(0,e.createElementVNode)("span",uz,(0,e.toDisplayString)(d.name),1),(0,e.createElementVNode)("span",fz,(0,e.toDisplayString)(d.desc),1)])]),(0,e.createElementVNode)("label",bz,[(0,e.withDirectives)((0,e.createElementVNode)("input",{type:"checkbox","onUpdate:modelValue":b=>l.value[d.key]=b,onChange:S},null,40,vz),[[e.vModelCheckbox,l.value[d.key]]]),h[9]||(h[9]=(0,e.createElementVNode)("span",{class:"toggle-slider"},null,-1))])])),64)),(0,e.createElementVNode)("div",xz,[(0,e.createElementVNode)("div",hz,[h[10]||(h[10]=(0,e.createElementVNode)("span",{class:"status-label"},"\u4E16\u754C\u4E66\u6761\u76EE",-1)),(0,e.createElementVNode)("span",{class:(0,e.normalizeClass)(["status-value",{"status-active":s.value}])},(0,e.toDisplayString)(s.value?"\u5DF2\u6DFB\u52A0":"\u672A\u6DFB\u52A0"),3)]),(0,e.createElementVNode)("div",Bz,(0,e.toDisplayString)(s.value?"\u5DF2\u6DFB\u52A0\uFF1A\u6B63\u6587\u4E2D\u7684 <msg>/<dyn>/<add> \u7247\u6BB5\u4F1A\u88AB\u89E3\u6790\u5E76\u5199\u5165\u624B\u673A\u6A21\u5757":"\u672A\u6DFB\u52A0\uFF1AAI\u901A\u5E38\u4E0D\u4F1A\u7A33\u5B9A\u8F93\u51FA\u53EF\u89E3\u6790\u7684\u63D2\u5165\u6807\u7B7E"),1)]),(0,e.createElementVNode)("button",{class:(0,e.normalizeClass)(["action-btn",{"btn-danger":s.value}]),onClick:B},[(0,e.createElementVNode)("i",{class:(0,e.normalizeClass)(s.value?"fas fa-trash":"fas fa-plus")},null,2),(0,e.createTextVNode)(" "+(0,e.toDisplayString)(s.value?"\u79FB\u9664\u6587\u4E2D\u63D2\u5165\u624B\u673A\u5185\u5BB9\u6761\u76EE":"\u6DFB\u52A0\u6587\u4E2D\u63D2\u5165\u624B\u673A\u5185\u5BB9\u6761\u76EE"),1)],2)]),(0,e.createCommentVNode)(" AI\u4E3B\u52A8\u53D1\u9001\u4FE1\u606F "),(0,e.createElementVNode)("div",yz,[h[15]||(h[15]=(0,e.createElementVNode)("div",{class:"section-title"},"AI\u4E3B\u52A8\u53D1\u9001\u4FE1\u606F",-1)),h[16]||(h[16]=(0,e.createElementVNode)("div",{class:"info-note",style:{"margin-bottom":"12px"}},[(0,e.createElementVNode)("i",{class:"fas fa-paper-plane"}),(0,e.createElementVNode)("span",null,"\u6CE8\u5165\u53D1\u6D88\u606F\u89C4\u5219\u540E\uFF0CAI\u53EF\u5728\u5408\u9002\u65F6\u673A\u4E3B\u52A8\u53D1\u79C1\u804A/\u7FA4\u804A/\u52A8\u6001/\u76F4\u64AD\u7B49\u5185\u5BB9\uFF08\u4E0D\u5EFA\u8BAE\u9ED8\u8BA4\u5F00\u542F\uFF09")],-1)),(0,e.createCommentVNode)(" \u5E94\u7528\u5F00\u5173 "),((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(r,d=>(0,e.createElementVNode)("div",{class:"config-item",key:d.key},[(0,e.createElementVNode)("div",kz,[(0,e.createElementVNode)("div",{class:(0,e.normalizeClass)(["config-icon",d.iconClass])},[(0,e.createElementVNode)("i",{class:(0,e.normalizeClass)(d.icon)},null,2)],2),(0,e.createElementVNode)("div",Ez,[(0,e.createElementVNode)("span",wz,(0,e.toDisplayString)(d.name),1),(0,e.createElementVNode)("span",Fz,(0,e.toDisplayString)(d.desc),1)])]),(0,e.createElementVNode)("label",Nz,[(0,e.withDirectives)((0,e.createElementVNode)("input",{type:"checkbox","onUpdate:modelValue":b=>t.value[d.key]=b,onChange:Z},null,40,Vz),[[e.vModelCheckbox,t.value[d.key]]]),h[13]||(h[13]=(0,e.createElementVNode)("span",{class:"toggle-slider"},null,-1))])])),64)),(0,e.createCommentVNode)(" \u4E16\u754C\u4E66\u6761\u76EE\u72B6\u6001 "),(0,e.createElementVNode)("div",Dz,[(0,e.createElementVNode)("div",Sz,[h[14]||(h[14]=(0,e.createElementVNode)("span",{class:"status-label"},"\u4E16\u754C\u4E66\u6761\u76EE",-1)),(0,e.createElementVNode)("span",{class:(0,e.normalizeClass)(["status-value",{"status-active":n.value}])},(0,e.toDisplayString)(n.value?"\u5DF2\u6DFB\u52A0":"\u672A\u6DFB\u52A0"),3)]),(0,e.createElementVNode)("div",zz,(0,e.toDisplayString)(n.value?"\u89C4\u5219\u5DF2\u751F\u6548\uFF1AAI\u8F93\u51FA\u5BF9\u5E94\u683C\u5F0F\u540E\uFF0C\u811A\u672C\u4F1A\u81EA\u52A8\u89E3\u6790\u5E76\u663E\u793A\u5230\u624B\u673A\u9875\u9762":"\u672A\u6DFB\u52A0\uFF1A\u5373\u4F7F\u5F00\u542F\u5E94\u7528\u5F00\u5173\uFF0CAI\u4E5F\u7F3A\u5C11\u7A33\u5B9A\u7684\u4E3B\u52A8\u53D1\u6D88\u606F\u6307\u4EE4"),1)]),(0,e.createElementVNode)("button",{class:(0,e.normalizeClass)(["action-btn",{"btn-danger":n.value}]),onClick:X},[(0,e.createElementVNode)("i",{class:(0,e.normalizeClass)(n.value?"fas fa-trash":"fas fa-plus")},null,2),(0,e.createTextVNode)(" "+(0,e.toDisplayString)(n.value?"\u79FB\u9664\u53D1\u6D88\u606F\u6761\u76EE":"\u6DFB\u52A0\u53D1\u6D88\u606F\u6761\u76EE"),1)],2)]),(0,e.createCommentVNode)(" AI\u4E3B\u52A8\u52A0\u597D\u53CB "),(0,e.createElementVNode)("div",Mz,[h[22]||(h[22]=(0,e.createElementVNode)("div",{class:"section-title"},"AI\u4E3B\u52A8\u52A0\u597D\u53CB",-1)),h[23]||(h[23]=(0,e.createElementVNode)("div",{class:"info-note",style:{"margin-bottom":"12px"}},[(0,e.createElementVNode)("i",{class:"fas fa-user-plus"}),(0,e.createElementVNode)("span",null,"\u5141\u8BB8 AI \u5728\u5267\u60C5\u9700\u8981\u65F6\u8F93\u51FA\u52A0\u597D\u53CB\u6307\u4EE4\uFF0C\u5E76\u81EA\u52A8\u5C06\u65B0\u89D2\u8272\u5199\u5165\u597D\u53CB\u4E0E\u89D2\u8272\u6570\u636E\uFF08\u4E0D\u5EFA\u8BAE\u9ED8\u8BA4\u5F00\u542F\uFF09")],-1)),(0,e.createElementVNode)("div",Iz,[h[18]||(h[18]=(0,e.createStaticVNode)('<div class="config-label" data-v-58e3fee0><div class="config-icon icon-friend" data-v-58e3fee0><i class="fas fa-user-plus" data-v-58e3fee0></i></div><div class="config-text" data-v-58e3fee0><span class="config-name" data-v-58e3fee0>\u81EA\u52A8\u52A0\u597D\u53CB</span><span class="config-desc" data-v-58e3fee0>\u89E3\u6790AI\u8F93\u51FA\u4E2D\u7684\u52A0\u597D\u53CB\u6307\u4EE4</span></div></div>',1)),(0,e.createElementVNode)("label",Tz,[(0,e.withDirectives)((0,e.createElementVNode)("input",{type:"checkbox","onUpdate:modelValue":h[1]||(h[1]=d=>c.value.enabled=d),onChange:N},null,544),[[e.vModelCheckbox,c.value.enabled]]),h[17]||(h[17]=(0,e.createElementVNode)("span",{class:"toggle-slider"},null,-1))])]),(0,e.createElementVNode)("div",jz,[h[20]||(h[20]=(0,e.createStaticVNode)('<div class="config-label" data-v-58e3fee0><div class="config-icon icon-sync" data-v-58e3fee0><i class="fas fa-sync" data-v-58e3fee0></i></div><div class="config-text" data-v-58e3fee0><span class="config-name" data-v-58e3fee0>\u81EA\u52A8\u66F4\u65B0\u57FA\u672C\u4FE1\u606F</span><span class="config-desc" data-v-58e3fee0>\u6DFB\u52A0\u597D\u53CB\u540E\u81EA\u52A8\u66F4\u65B0\u4E16\u754C\u4E66\u6761\u76EE</span></div></div>',1)),(0,e.createElementVNode)("label",Yz,[(0,e.withDirectives)((0,e.createElementVNode)("input",{type:"checkbox","onUpdate:modelValue":h[2]||(h[2]=d=>c.value.updateBasicInfo=d),onChange:N},null,544),[[e.vModelCheckbox,c.value.updateBasicInfo]]),h[19]||(h[19]=(0,e.createElementVNode)("span",{class:"toggle-slider"},null,-1))])]),(0,e.createElementVNode)("div",Gz,[(0,e.createElementVNode)("div",Uz,[h[21]||(h[21]=(0,e.createElementVNode)("span",{class:"status-label"},"\u4E16\u754C\u4E66\u6761\u76EE",-1)),(0,e.createElementVNode)("span",{class:(0,e.normalizeClass)(["status-value",{"status-active":A.value}])},(0,e.toDisplayString)(A.value?"\u5DF2\u6DFB\u52A0":"\u672A\u6DFB\u52A0"),3)]),(0,e.createElementVNode)("div",Wz,(0,e.toDisplayString)(A.value?"\u89C4\u5219\u5DF2\u751F\u6548\uFF1A\u8BC6\u522B\u5230\u52A0\u597D\u53CB\u6307\u4EE4\u540E\u4F1A\u5C06\u89D2\u8272\u52A0\u5165\u597D\u53CB\u5217\u8868\uFF08\u53EF\u9009\u540C\u6B65\u57FA\u672C\u4FE1\u606F\uFF09":"\u672A\u6DFB\u52A0\uFF1AAI\u96BE\u4EE5\u7A33\u5B9A\u89E6\u53D1\u52A0\u597D\u53CB\u6D41\u7A0B"),1)]),(0,e.createElementVNode)("button",{class:(0,e.normalizeClass)(["action-btn",{"btn-danger":A.value}]),onClick:P},[(0,e.createElementVNode)("i",{class:(0,e.normalizeClass)(A.value?"fas fa-trash":"fas fa-plus")},null,2),(0,e.createTextVNode)(" "+(0,e.toDisplayString)(A.value?"\u79FB\u9664\u52A0\u597D\u53CB\u6761\u76EE":"\u6DFB\u52A0\u52A0\u597D\u53CB\u6761\u76EE"),1)],2)]),(0,e.createCommentVNode)(" \u4F7F\u7528\u8BF4\u660E "),h[24]||(h[24]=(0,e.createElementVNode)("div",{class:"settings-section"},[(0,e.createElementVNode)("div",{class:"section-title"},"\u4F7F\u7528\u8BF4\u660E"),(0,e.createElementVNode)("div",{class:"help-content"},[(0,e.createElementVNode)("p",null,"1. \u63A8\u8350\u987A\u5E8F\uFF1A\u5148\u6DFB\u52A0\u201C\u57FA\u672C\u4FE1\u606F\u4E16\u754C\u4E66\u6761\u76EE\u201D\uFF0C\u518D\u5F00\u542F\u5176\u4ED6\u529F\u80FD\u3002"),(0,e.createElementVNode)("p",null,"2. \u201C\u6587\u4E2D\u63D2\u5165\u624B\u673A\u5185\u5BB9\u201D\u7528\u4E8E\u5728\u6B63\u6587\u4E2D\u63D2\u5165 <msg>/<dyn>/<add>\uFF0C\u5E76\u81EA\u52A8\u6C47\u603B\u5230\u624B\u673A\u6A21\u5757\uFF0C\u5EFA\u8BAE\u5F00\u542F\u3002"),(0,e.createElementVNode)("p",null,"3. \u201CAI\u4E3B\u52A8\u53D1\u9001\u4FE1\u606F\u201D\u7528\u4E8E\u89E6\u53D1\u79C1\u804A/\u7FA4\u804A/\u52A8\u6001/\u76F4\u64AD\u7B49\u4E3B\u52A8\u6D88\u606F\uFF1B\u4EC5\u5728\u6761\u76EE\u5DF2\u6DFB\u52A0\u4E14\u5BF9\u5E94\u5F00\u5173\u5F00\u542F\u65F6\u751F\u6548\uFF0C\u4E0D\u5EFA\u8BAE\u5E38\u5F00\u3002"),(0,e.createElementVNode)("p",null,"4. \u201CAI\u4E3B\u52A8\u52A0\u597D\u53CB\u201D\u7528\u4E8E\u81EA\u52A8\u6269\u5C55\u8054\u7CFB\u4EBA\uFF0C\u4E0D\u5EFA\u8BAE\u9ED8\u8BA4\u5F00\u542F\uFF1B\u786E\u9700\u6269\u5C55\u8054\u7CFB\u4EBA\u65F6\u518D\u5F00\u542F\uFF0C\u5E76\u5EFA\u8BAE\u540C\u65F6\u5F00\u542F\u201C\u81EA\u52A8\u66F4\u65B0\u57FA\u672C\u4FE1\u606F\u201D\u3002"),(0,e.createElementVNode)("p",null,"5. \u8C03\u6574\u8BBE\u7F6E\u540E\u5EFA\u8BAE\u5148\u6D4B\u8BD5\u4E00\u8F6E\u5BF9\u8BDD\uFF0C\u786E\u8BA4\u683C\u5F0F\u88AB\u6B63\u786E\u89E3\u6790\u540E\u518D\u957F\u671F\u4F7F\u7528\u3002")])],-1))])]))}});Fe(7838);const _z=(0,Ye.A)(qz,[["__scopeId","data-v-58e3fee0"]]),$z={class:"detail-page"},Lz={class:"nav-bar"},Rz={class:"nav-left"},Oz={class:"detail-content"},Xz={class:"settings-section"},Qz={class:"config-item"},Zz={class:"toggle-switch"},Hz={class:"config-item config-item--column"},Jz={class:"preview-title"},Kz={class:"preview-badge"},eM={class:"preview-controls"},nM={class:"preview-toggle"},tM={class:"preview-body"},aM={class:"chat-preview-messages"},rM=["onClick"],oM={class:"section-header-left"},iM={class:"section-label"},sM={class:"section-count"},lM={class:"chat-preview-messages"},cM=["onClick"],AM={class:"section-header-left"},dM={class:"section-label"},pM={class:"section-count"},_t="https://files.catbox.moe/vvi92i.png",$t="https://files.catbox.moe/vvi92i.png",CM=(0,e.defineComponent)({__name:"ChatCssSettings",emits:["back"],setup(a){const{chatCssSettings:r,loadSettings:t,updateSetting:n}=Nt(),o=(0,e.ref)(!0),s=(0,e.ref)(""),i=(0,e.ref)(!1),l=(0,e.computed)(()=>o.value&&!!s.value.trim()),c=(0,e.ref)("private"),A=(ce,H=64)=>`data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${H}" height="${H}" viewBox="0 0 64 64">
    <rect width="64" height="64" rx="32" fill="${ce}"/>
    <circle cx="32" cy="24" r="10" fill="rgba(255,255,255,0.9)"/>
    <path d="M16 52c0-12 7-16 16-16s16 4 16 16" fill="rgba(255,255,255,0.9)"/>
  </svg>`)}`,p=A("#8fb8ed"),C=A("#34d399"),E=A("#f59e0b"),$=(0,e.ref)([{title:"\u6587\u672C text\uFF08\u6211\u65B9 + \u5BF9\u65B9\uFF09",messages:[{id:"p-text-r",type:"text",content:"\uFF08\u6587\u672C\uFF09\u5BF9\u65B9\u53D1\u6765\u4E00\u6761\u6D88\u606F",time:"12:01",isMe:!1},{id:"p-text-s",type:"text",content:"\uFF08\u6587\u672C\uFF09\u6211\u65B9\u56DE\u590D\u4E00\u6761\u6D88\u606F",time:"12:02",isMe:!0}]},{title:"\u5F15\u7528 quote\uFF08\u6211\u65B9 + \u5BF9\u65B9\uFF09",messages:[{id:"p-quote-r",type:"quote",quote:{name:"\u6211",type:"text",content:"\u88AB\u5F15\u7528\u7684\u6587\u672C\u5185\u5BB9\uFF08\u793A\u4F8B\uFF09"},content:"\uFF08\u5F15\u7528\uFF09\u5BF9\u65B9\u56DE\u590D\u6211\u7684\u5185\u5BB9\uFF08\u793A\u4F8B\uFF09",time:"12:02",isMe:!1},{id:"p-quote-s",type:"quote",quote:{name:"\u5BF9\u65B9",type:"image",content:"\u4E00\u5F20\u56FE\u7247\uFF08\u793A\u4F8B\uFF09"},content:"\uFF08\u5F15\u7528\uFF09\u6211\u65B9\u56DE\u590D\u5BF9\u65B9\u7684\u5185\u5BB9\uFF08\u793A\u4F8B\uFF09",time:"12:03",isMe:!0}]},{title:"\u56FE\u7247 image\uFF08\u6211\u65B9 + \u5BF9\u65B9\uFF09",messages:[{id:"p-img-r",type:"image",content:_t,time:"12:03",isMe:!1},{id:"p-img-s",type:"image",content:_t,time:"12:04",isMe:!0}]},{title:"\u8868\u60C5 sticker\uFF08\u6211\u65B9 + \u5BF9\u65B9\uFF09",messages:[{id:"p-stk-r",type:"sticker",content:$t,time:"12:05",isMe:!1},{id:"p-stk-s",type:"sticker",content:$t,time:"12:06",isMe:!0}]},{title:"\u56FE\u7247\u63CF\u8FF0 text-image\uFF08\u6211\u65B9 + \u5BF9\u65B9\uFF09",messages:[{id:"p-imgd-r",type:"text-image",content:"\uFF08\u56FE\u7247\u63CF\u8FF0\uFF09\u591C\u8272\u91CC\uFF0C\u96E8\u4E1D\u50CF\u94F6\u7EBF\u3002",time:"12:07",isMe:!1},{id:"p-imgd-s",type:"text-image",content:"\uFF08\u56FE\u7247\u63CF\u8FF0\uFF09\u8FDC\u5904\u9713\u8679\u6620\u5728\u6C34\u9762\u3002",time:"12:08",isMe:!0}]},{title:"\u8BED\u97F3 voice\uFF08\u6211\u65B9 + \u5BF9\u65B9\uFF09",messages:[{id:"p-voice-r",type:"voice",content:"\uFF08\u8BED\u97F3\uFF09\u5BF9\u65B9\u8BED\u97F3\u8F6C\u6587\u5B57\u793A\u4F8B",voiceText:"\uFF08\u8BED\u97F3\uFF09\u5BF9\u65B9\u8BED\u97F3\u8F6C\u6587\u5B57\u793A\u4F8B",time:"12:09",isMe:!1},{id:"p-voice-s",type:"voice",content:"\uFF08\u8BED\u97F3\uFF09\u6211\u65B9\u8BED\u97F3\u8F6C\u6587\u5B57\u793A\u4F8B",voiceText:"\uFF08\u8BED\u97F3\uFF09\u6211\u65B9\u8BED\u97F3\u8F6C\u6587\u5B57\u793A\u4F8B",time:"12:10",isMe:!0}]},{title:"\u6587\u4EF6 file\uFF08\u6211\u65B9 + \u5BF9\u65B9\uFF09",messages:[{id:"p-file-r",type:"file",filename:"\u5BF9\u65B9\u53D1\u6765\u7684\u6587\u4EF6.pdf",filesize:"256 KB",time:"12:11",isMe:!1},{id:"p-file-s",type:"file",filename:"\u6211\u65B9\u53D1\u9001\u7684\u6587\u4EF6.docx",filesize:"1.2 MB",time:"12:12",isMe:!0}]},{title:"\u8F6C\u8D26 transfer\uFF08\u6211\u65B9 + \u5BF9\u65B9\uFF09",messages:[{id:"p-tr-r",type:"transfer",amount:"88.88",time:"12:13",isMe:!1},{id:"p-tr-s",type:"transfer",amount:"66.66",time:"12:14",isMe:!0}]},{title:"\u4E00\u8D77\u542C listen-together\uFF08\u6211\u65B9 + \u5BF9\u65B9\uFF09",messages:[{id:"p-lt-r",type:"listen-together",time:"12:15",isMe:!1},{id:"p-lt-s",type:"listen-together",time:"12:16",isMe:!0}]},{title:"\u64A4\u56DE recalled\uFF08\u6211\u65B9 + \u5BF9\u65B9\uFF09",messages:[{id:"p-rec-r",type:"recalled",originalContent:"\uFF08\u64A4\u56DE\u539F\u6587\u793A\u4F8B\uFF09\u8FD9\u662F\u4E00\u6BB5\u66F4\u957F\u7684\u539F\u59CB\u5185\u5BB9\uFF0C\u7528\u4E8E\u6D4B\u8BD5\u201C\u5C55\u5F00/\u63D0\u793A\u6846\u201D\u5728\u9884\u89C8\u4E2D\u4E0D\u4F1A\u88AB\u622A\u65AD\u3002\u4F60\u5E94\u8BE5\u80FD\u5B8C\u6574\u770B\u5230\u8FD9\u6BB5\u6587\u5B57\u3002",time:"12:17",isMe:!1},{id:"p-rec-s",type:"recalled",originalContent:"\uFF08\u64A4\u56DE\u539F\u6587\u793A\u4F8B\uFF09\u8FD9\u662F\u4E00\u6BB5\u66F4\u957F\u7684\u539F\u59CB\u5185\u5BB9\uFF0C\u7528\u4E8E\u6D4B\u8BD5\u201C\u5C55\u5F00/\u63D0\u793A\u6846\u201D\u5728\u9884\u89C8\u4E2D\u4E0D\u4F1A\u88AB\u622A\u65AD\u3002\u4F60\u5E94\u8BE5\u80FD\u5B8C\u6574\u770B\u5230\u8FD9\u6BB5\u6587\u5B57\u3002",time:"12:18",isMe:!0}]},{title:"\u94FE\u63A5\u5206\u4EAB browser-share\uFF08\u6211\u65B9 + \u5BF9\u65B9\uFF09",messages:[{id:"p-link-r",type:"browser-share",title:"\u5BF9\u65B9\u5206\u4EAB\u7684\u94FE\u63A5",source:"example.com",description:"\u8FD9\u91CC\u662F\u9884\u89C8\u7B80\u4ECB\uFF08\u7528\u4E8E\u6D4B\u8BD5\u6C14\u6CE1\u5185\u7684\u5361\u7247\u6837\u5F0F\uFF09\u3002",url:"https://example.com",time:"12:19",isMe:!1},{id:"p-link-s",type:"browser-share",title:"\u4E00\u4E2A\u6709\u8DA3\u7684\u94FE\u63A5",source:"example.com",description:"\u8FD9\u91CC\u662F\u9884\u89C8\u7B80\u4ECB\uFF08\u7528\u4E8E\u6D4B\u8BD5\u6C14\u6CE1\u5185\u7684\u5361\u7247\u6837\u5F0F\uFF09\u3002",url:"https://example.com",time:"12:19",isMe:!0}]},{title:"\u4F4D\u7F6E location\uFF08\u4EC5\u5BF9\u65B9\uFF09",messages:[{id:"p-loc-r",type:"location",partnerLocation:"\u67D0\u5E02\xB7\u67D0\u8DEF 123 \u53F7",distance:"2.3km",time:"12:20",isMe:!1}]},{title:"\u65B0\u95FB news\uFF08\u4EC5\u5BF9\u65B9\uFF09",messages:[{id:"p-news-r",type:"news",title:"\u7A81\u53D1\uFF1A\u8857\u89D2\u51FA\u73B0\u795E\u79D8\u5E97\u94FA",source:"\u57CE\u5E02\u65E9\u62A5",publishDate:"\u4ECA\u5929",time:"12:21",isMe:!1}]},{title:"\u901A\u8BDD\u7ED3\u675F call-ended\uFF08\u7CFB\u7EDF\uFF09",messages:[{id:"p-calle",type:"call-ended",duration:"03:21",time:"12:23",isMe:!1}]},{title:"\u9886\u53D6\u8F6C\u8D26 transfer-accepted\uFF08\u6211\u65B9 + \u5BF9\u65B9\uFF09",messages:[{id:"p-ta-r",type:"transfer-accepted",amount:"88.88",time:"12:24",isMe:!1},{id:"p-ta-s",type:"transfer-accepted",amount:"66.66",time:"12:25",isMe:!0}]},{title:"\u62D2\u7EDD\u8F6C\u8D26 transfer-rejected\uFF08\u6211\u65B9 + \u5BF9\u65B9\uFF09",messages:[{id:"p-trj-r",type:"transfer-rejected",amount:"88.88",time:"12:26",isMe:!1},{id:"p-trj-s",type:"transfer-rejected",amount:"66.66",time:"12:27",isMe:!0}]},{title:"\u6233\u4E00\u6233 poke\uFF08\u6211\u65B9 + \u5BF9\u65B9\uFF09",messages:[{id:"p-poke-r",type:"poke",time:"12:28",isMe:!1},{id:"p-poke-s",type:"poke",time:"12:29",isMe:!0}]},{title:"\u63A5\u53D7\u4E00\u8D77\u542C listen-accepted\uFF08\u6211\u65B9 + \u5BF9\u65B9\uFF09",messages:[{id:"p-la-r",type:"listen-accepted",time:"12:30",isMe:!1},{id:"p-la-s",type:"listen-accepted",time:"12:31",isMe:!0}]},{title:"\u62D2\u7EDD\u4E00\u8D77\u542C listen-rejected\uFF08\u6211\u65B9 + \u5BF9\u65B9\uFF09",messages:[{id:"p-lr-r",type:"listen-rejected",time:"12:32",isMe:!1},{id:"p-lr-s",type:"listen-rejected",time:"12:33",isMe:!0}]},{title:"\u65E5\u671F\u5206\u9694 date-separator\uFF08\u7CFB\u7EDF\uFF09",messages:[{id:"p-date",type:"date-separator",content:"2026/01/18",time:"",isMe:!1}]}]),O=(0,e.ref)([{title:"\u6587\u672C text\uFF08\u6211\u65B9 + \u5BF9\u65B9\uFF09",messages:[{id:"g-text-r",type:"text",content:"\uFF08\u7FA4\u804A\u6587\u672C\uFF09\u7FA4\u53CBA\uFF1A\u5927\u5BB6\u597D",time:"12:01",isMe:!1,sender:{name:"\u7FA4\u53CBA",avatar:E}},{id:"g-text-s",type:"text",content:"\uFF08\u7FA4\u804A\u6587\u672C\uFF09\u6211\uFF1A\u4F60\u597D\uFF01",time:"12:02",isMe:!0}]},{title:"\u5F15\u7528 quote\uFF08\u6211\u65B9 + \u5BF9\u65B9\uFF09",messages:[{id:"g-quote-r",type:"quote",quote:{name:"\u6211",type:"text",content:"\u88AB\u5F15\u7528\u7684\u6587\u672C\u5185\u5BB9\uFF08\u793A\u4F8B\uFF09"},content:"\uFF08\u5F15\u7528\uFF09\u7FA4\u53CBA \u56DE\u590D\u6211\u7684\u5185\u5BB9\uFF08\u793A\u4F8B\uFF09",time:"12:02",isMe:!1,sender:{name:"\u7FA4\u53CBA",avatar:E}},{id:"g-quote-s",type:"quote",quote:{name:"\u7FA4\u53CBA",type:"sticker",content:"\u4E00\u4E2A\u8868\u60C5\uFF08\u793A\u4F8B\uFF09"},content:"\uFF08\u5F15\u7528\uFF09\u6211\u65B9\u56DE\u590D\u7FA4\u53CBA \u7684\u5185\u5BB9\uFF08\u793A\u4F8B\uFF09",time:"12:03",isMe:!0}]},{title:"\u56FE\u7247 image\uFF08\u6211\u65B9 + \u5BF9\u65B9\uFF09",messages:[{id:"g-img-r",type:"image",content:_t,time:"12:03",isMe:!1,sender:{name:"\u7FA4\u53CBA",avatar:E}},{id:"g-img-s",type:"image",content:_t,time:"12:04",isMe:!0}]},{title:"\u8868\u60C5 sticker\uFF08\u6211\u65B9 + \u5BF9\u65B9\uFF09",messages:[{id:"g-stk-r",type:"sticker",content:$t,time:"12:05",isMe:!1,sender:{name:"\u7FA4\u53CBA",avatar:E}},{id:"g-stk-s",type:"sticker",content:$t,time:"12:06",isMe:!0}]},{title:"\u56FE\u7247\u63CF\u8FF0 text-image\uFF08\u6211\u65B9 + \u5BF9\u65B9\uFF09",messages:[{id:"g-imgd-r",type:"text-image",content:"\uFF08\u7FA4\u804A\u56FE\u7247\u63CF\u8FF0\uFF09\u4E00\u5F20\u6C1B\u56F4\u56FE\u7684\u63CF\u8FF0",time:"12:07",isMe:!1,sender:{name:"\u7FA4\u53CBA",avatar:E}},{id:"g-imgd-s",type:"text-image",content:"\uFF08\u7FA4\u804A\u56FE\u7247\u63CF\u8FF0\uFF09\u6211\u65B9\u63CF\u8FF0\u4E00\u6BB5\u6587\u5B57",time:"12:08",isMe:!0}]},{title:"\u6587\u4EF6 file\uFF08\u6211\u65B9 + \u5BF9\u65B9\uFF09",messages:[{id:"g-file-r",type:"file",filename:"\u7FA4\u53CBA\u53D1\u7684\u8D44\u6599.zip",filesize:"3.4 MB",time:"12:09",isMe:!1,sender:{name:"\u7FA4\u53CBA",avatar:E}},{id:"g-file-s",type:"file",filename:"\u6211\u53D1\u7684\u9644\u4EF6.txt",filesize:"4 KB",time:"12:10",isMe:!0}]},{title:"\u65E5\u671F\u5206\u9694 date-separator\uFF08\u7CFB\u7EDF\uFF09",messages:[{id:"g-date",type:"date-separator",content:"\u4ECA\u5929",time:"",isMe:!1}]}]);(0,e.onMounted)(()=>{t(),o.value=r.value.enabled,s.value=r.value.cssText,i.value=!0});const w=zr(()=>{n("cssText",s.value)},400);(0,e.watch)(s,()=>{i.value&&w()});const S=()=>{n("enabled",o.value)},Z=()=>{n("cssText",s.value),toastr.success("\u5DF2\u4FDD\u5B58")},te=()=>{s.value="",n("cssText",""),toastr.success("\u5DF2\u6E05\u7A7A")},X=(0,e.ref)(!0),K=(0,e.ref)(!0),oe=(0,e.ref)(new Set),le=ce=>{oe.value.has(ce)?oe.value.delete(ce):oe.value.add(ce),oe.value=new Set(oe.value)};return(ce,H)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",$z,[(0,e.createCommentVNode)(" \u5934\u90E8\u5BFC\u822A\u680F "),(0,e.createElementVNode)("div",Lz,[(0,e.createElementVNode)("div",Rz,[(0,e.createElementVNode)("button",{class:"nav-back",onClick:H[0]||(H[0]=se=>ce.$emit("back"))},[...H[10]||(H[10]=[(0,e.createElementVNode)("i",{class:"fas fa-chevron-left"},null,-1)])])]),H[11]||(H[11]=(0,e.createElementVNode)("span",{class:"nav-title"},"\u804A\u5929\u6C14\u6CE1",-1)),H[12]||(H[12]=(0,e.createElementVNode)("div",{class:"nav-right"},null,-1))]),(0,e.createElementVNode)("div",Oz,[(0,e.createElementVNode)("div",Xz,[H[21]||(H[21]=(0,e.createElementVNode)("div",{class:"section-title"},"\u804A\u5929\u6C14\u6CE1\uFF08CSS\uFF09",-1)),H[22]||(H[22]=(0,e.createElementVNode)("div",{class:"info-note"},[(0,e.createElementVNode)("i",{class:"fas fa-code"}),(0,e.createElementVNode)("span",null,'\u4EC5\u4F5C\u7528\u4E8E\u624B\u673A\u5185"\u79C1\u804A/\u7FA4\u804A"\u7684\u804A\u5929\u8BE6\u60C5\u9875\uFF08\u81EA\u52A8\u6DFB\u52A0\u4F5C\u7528\u57DF\u524D\u7F00\uFF09')],-1)),(0,e.createCommentVNode)(" \u542F\u7528\u5F00\u5173 "),(0,e.createElementVNode)("div",Qz,[H[14]||(H[14]=(0,e.createStaticVNode)('<div class="config-label" data-v-e5e00eec><div class="config-icon icon-enable" data-v-e5e00eec><i class="fas fa-toggle-on" data-v-e5e00eec></i></div><div class="config-text" data-v-e5e00eec><span class="config-name" data-v-e5e00eec>\u542F\u7528\u81EA\u5B9A\u4E49 CSS</span><span class="config-desc" data-v-e5e00eec>\u5173\u95ED\u540E\u4E0D\u4F1A\u6CE8\u5165\u6837\u5F0F</span></div></div>',1)),(0,e.createElementVNode)("label",Zz,[(0,e.withDirectives)((0,e.createElementVNode)("input",{"onUpdate:modelValue":H[1]||(H[1]=se=>o.value=se),type:"checkbox",onChange:S},null,544),[[e.vModelCheckbox,o.value]]),H[13]||(H[13]=(0,e.createElementVNode)("span",{class:"toggle-slider"},null,-1))])]),(0,e.createCommentVNode)(" CSS \u4EE3\u7801\u7F16\u8F91\u533A "),(0,e.createElementVNode)("div",Hz,[H[20]||(H[20]=(0,e.createStaticVNode)('<div class="config-label" data-v-e5e00eec><div class="config-icon icon-css" data-v-e5e00eec><i class="fas fa-file-code" data-v-e5e00eec></i></div><div class="config-text" data-v-e5e00eec><span class="config-name" data-v-e5e00eec>\u6C14\u6CE1 CSS \u4EE3\u7801</span><span class="config-desc" data-v-e5e00eec>\u4FDD\u5B58\u540E\u5373\u65F6\u751F\u6548\uFF0C\u5EFA\u8BAE\u7528 `.message` / `.message-content` \u7B49\u9009\u62E9\u5668</span></div></div>',1)),(0,e.withDirectives)((0,e.createElementVNode)("textarea",{"onUpdate:modelValue":H[2]||(H[2]=se=>s.value=se),class:"css-textarea",rows:"14",placeholder:"\u7C98\u8D34/\u7F16\u5199 CSS\uFF08\u65E0\u9700\u5199\u524D\u7F00\uFF09"},null,512),[[e.vModelText,s.value]]),(0,e.createElementVNode)("div",{class:"action-row"},[(0,e.createElementVNode)("button",{class:"action-btn primary",onClick:Z},[...H[15]||(H[15]=[(0,e.createElementVNode)("i",{class:"fas fa-save"},null,-1),(0,e.createTextVNode)(" \u4FDD\u5B58 ",-1)])]),(0,e.createElementVNode)("button",{class:"action-btn danger",onClick:te},[...H[16]||(H[16]=[(0,e.createElementVNode)("i",{class:"fas fa-eraser"},null,-1),(0,e.createTextVNode)(" \u6E05\u7A7A ",-1)])])]),(0,e.createCommentVNode)(" \u4F7F\u7528\u63D0\u793A - \u53EF\u6298\u53E0 "),(0,e.createElementVNode)("div",{class:(0,e.normalizeClass)(["code-hint",{collapsed:K.value}])},[(0,e.createElementVNode)("div",{class:"hint-header",onClick:H[3]||(H[3]=se=>K.value=!K.value)},[H[17]||(H[17]=(0,e.createElementVNode)("i",{class:"fas fa-lightbulb"},null,-1)),H[18]||(H[18]=(0,e.createElementVNode)("span",null,"\u4F7F\u7528\u63D0\u793A",-1)),(0,e.createElementVNode)("i",{class:(0,e.normalizeClass)(["fas fa-chevron-down hint-arrow",{rotated:!K.value}])},null,2)]),H[19]||(H[19]=(0,e.createStaticVNode)('<div class="hint-content" data-v-e5e00eec><div class="hint-item" data-v-e5e00eec><i class="fas fa-ban" data-v-e5e00eec></i> <code data-v-e5e00eec>@import</code> \u4F1A\u88AB\u5FFD\u7565\uFF08\u907F\u514D\u5F71\u54CD\u9152\u9986\u9875\u9762\uFF09</div><div class="hint-item" data-v-e5e00eec><i class="fas fa-edit" data-v-e5e00eec></i> \u60F3\u53EA\u6539\u804A\u5929\u9875\uFF1A\u76F4\u63A5\u5199 <code data-v-e5e00eec>.message</code> / <code data-v-e5e00eec>.message-content</code> \u5373\u53EF</div><div class="hint-item" data-v-e5e00eec><i class="fas fa-code" data-v-e5e00eec></i> \u517C\u5BB9\u5199 <code data-v-e5e00eec>.chat-detail</code>\uFF1B\u4E5F\u53EF\u4EE5\u7528 <code data-v-e5e00eec>&amp;</code> \u4EE3\u8868\u804A\u5929\u9875\u6839\u5BB9\u5668</div><div class="hint-item" data-v-e5e00eec><i class="fas fa-palette" data-v-e5e00eec></i> \u53EF\u7528\u53D8\u91CF\u7EDF\u4E00\u6539\u5B57\u8272\uFF1A<code data-v-e5e00eec>--chat-sent-text-color</code> / <code data-v-e5e00eec>--chat-received-text-color</code></div><div class="hint-item" data-v-e5e00eec><i class="fas fa-users" data-v-e5e00eec></i> \u7FA4\u804A/\u79C1\u804A\u5171\u7528\u540C\u4E00\u5957 CSS</div></div>',1))],2)])])]),(0,e.createCommentVNode)(" \u9884\u89C8\u533A\u57DF - \u53EF\u5C55\u5F00/\u6536\u8D77 "),(0,e.createElementVNode)("div",{class:(0,e.normalizeClass)(["preview-dock",{collapsed:X.value}])},[(0,e.createCommentVNode)(" \u9884\u89C8\u5934\u90E8 - \u70B9\u51FB\u53EF\u5C55\u5F00/\u6536\u8D77 "),(0,e.createElementVNode)("div",{class:"preview-header",onClick:H[7]||(H[7]=se=>X.value=!X.value)},[(0,e.createElementVNode)("div",Jz,[H[23]||(H[23]=(0,e.createElementVNode)("i",{class:"fas fa-eye"},null,-1)),H[24]||(H[24]=(0,e.createElementVNode)("span",null,"\u5B9E\u65F6\u9884\u89C8",-1)),(0,e.createElementVNode)("span",Kz,(0,e.toDisplayString)(c.value==="private"?"\u79C1\u804A":"\u7FA4\u804A"),1)]),(0,e.createElementVNode)("div",eM,[(0,e.createElementVNode)("div",{class:"preview-tabs",onClick:H[6]||(H[6]=(0,e.withModifiers)(()=>{},["stop"]))},[(0,e.createElementVNode)("button",{class:(0,e.normalizeClass)(["preview-tab",{active:c.value==="private"}]),onClick:H[4]||(H[4]=se=>c.value="private")},[...H[25]||(H[25]=[(0,e.createElementVNode)("i",{class:"fas fa-user"},null,-1),(0,e.createTextVNode)(" \u79C1\u804A ",-1)])],2),(0,e.createElementVNode)("button",{class:(0,e.normalizeClass)(["preview-tab",{active:c.value==="group"}]),onClick:H[5]||(H[5]=se=>c.value="group")},[...H[26]||(H[26]=[(0,e.createElementVNode)("i",{class:"fas fa-users"},null,-1),(0,e.createTextVNode)(" \u7FA4\u804A ",-1)])],2)]),(0,e.createElementVNode)("button",nM,[(0,e.createElementVNode)("i",{class:(0,e.normalizeClass)(["fas fa-chevron-up",{rotated:X.value}])},null,2)])])]),(0,e.createCommentVNode)(" \u9884\u89C8\u5185\u5BB9\u533A "),(0,e.createElementVNode)("div",tM,[(0,e.createCommentVNode)(" \u79C1\u804A\u9884\u89C8 "),c.value==="private"?((0,e.openBlock)(),(0,e.createElementBlock)("div",{key:0,class:(0,e.normalizeClass)(["chat-preview chat-detail",{"chat-custom-css-enabled":l.value}])},[(0,e.createElementVNode)("div",aM,[((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)($.value,(se,R)=>((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{key:se.title},[(0,e.createCommentVNode)(" \u5206\u7C7B\u6807\u9898 - \u53EF\u6298\u53E0 "),(0,e.createElementVNode)("div",{class:(0,e.normalizeClass)(["preview-section-header",{collapsed:oe.value.has(`private-${R}`)}]),onClick:y=>le(`private-${R}`)},[(0,e.createElementVNode)("div",oM,[H[27]||(H[27]=(0,e.createElementVNode)("i",{class:"fas fa-chevron-right section-arrow"},null,-1)),(0,e.createElementVNode)("span",iM,(0,e.toDisplayString)(se.title),1)]),(0,e.createElementVNode)("span",sM,(0,e.toDisplayString)(se.messages.length)+" \u6761",1)],10,rM),(0,e.createCommentVNode)(" \u6D88\u606F\u5217\u8868 "),(0,e.createElementVNode)("div",{class:(0,e.normalizeClass)(["preview-section-content",{collapsed:oe.value.has(`private-${R}`)}])},[((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(se.messages,y=>((0,e.openBlock)(),(0,e.createBlock)(sa,{key:y.id,msg:y,"current-chat-avatar":(0,e.unref)(C),"is-group":!1,"user-avatar":(0,e.unref)(p),"partner-name":"\u5BF9\u65B9"},null,8,["msg","current-chat-avatar","user-avatar"]))),128))],2)],64))),128)),(0,e.createCommentVNode)(" \u6253\u5B57\u6307\u793A\u5668 "),(0,e.createElementVNode)("div",{class:(0,e.normalizeClass)(["preview-section-header",{collapsed:oe.value.has("private-typing")}]),onClick:H[8]||(H[8]=se=>le("private-typing"))},[...H[28]||(H[28]=[(0,e.createElementVNode)("div",{class:"section-header-left"},[(0,e.createElementVNode)("i",{class:"fas fa-chevron-right section-arrow"}),(0,e.createElementVNode)("span",{class:"section-label"},"\u6253\u5B57\u6307\u793A typing\uFF08\u4EC5\u5BF9\u65B9\uFF09")],-1),(0,e.createElementVNode)("span",{class:"section-count"},"1 \u6761",-1)])],2),(0,e.createElementVNode)("div",{class:(0,e.normalizeClass)(["preview-section-content",{collapsed:oe.value.has("private-typing")}])},[...H[29]||(H[29]=[(0,e.createStaticVNode)('<div class="message received typing-message" data-v-e5e00eec><div class="avatar-wrapper avatar-icon-wrapper" data-v-e5e00eec><i class="fas fa-user" data-v-e5e00eec></i></div><div class="message-wrapper" data-v-e5e00eec><div class="message-content typing-content" data-v-e5e00eec><div class="typing-indicator" data-v-e5e00eec><span class="typing-dot" data-v-e5e00eec></span><span class="typing-dot" data-v-e5e00eec></span><span class="typing-dot" data-v-e5e00eec></span></div></div></div></div>',1)])],2)])],2)):((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{key:1},[(0,e.createCommentVNode)(" \u7FA4\u804A\u9884\u89C8 "),(0,e.createElementVNode)("div",{class:(0,e.normalizeClass)(["chat-preview chat-detail",{"chat-custom-css-enabled":l.value}])},[(0,e.createElementVNode)("div",lM,[((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(O.value,(se,R)=>((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{key:se.title},[(0,e.createCommentVNode)(" \u5206\u7C7B\u6807\u9898 - \u53EF\u6298\u53E0 "),(0,e.createElementVNode)("div",{class:(0,e.normalizeClass)(["preview-section-header",{collapsed:oe.value.has(`group-${R}`)}]),onClick:y=>le(`group-${R}`)},[(0,e.createElementVNode)("div",AM,[H[30]||(H[30]=(0,e.createElementVNode)("i",{class:"fas fa-chevron-right section-arrow"},null,-1)),(0,e.createElementVNode)("span",dM,(0,e.toDisplayString)(se.title),1)]),(0,e.createElementVNode)("span",pM,(0,e.toDisplayString)(se.messages.length)+" \u6761",1)],10,cM),(0,e.createCommentVNode)(" \u6D88\u606F\u5217\u8868 "),(0,e.createElementVNode)("div",{class:(0,e.normalizeClass)(["preview-section-content",{collapsed:oe.value.has(`group-${R}`)}])},[((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(se.messages,y=>((0,e.openBlock)(),(0,e.createBlock)(la,{key:y.id,msg:y,"user-avatar":(0,e.unref)(p)},null,8,["msg","user-avatar"]))),128))],2)],64))),128)),(0,e.createCommentVNode)(" \u6253\u5B57\u6307\u793A\u5668 "),(0,e.createElementVNode)("div",{class:(0,e.normalizeClass)(["preview-section-header",{collapsed:oe.value.has("group-typing")}]),onClick:H[9]||(H[9]=se=>le("group-typing"))},[...H[31]||(H[31]=[(0,e.createElementVNode)("div",{class:"section-header-left"},[(0,e.createElementVNode)("i",{class:"fas fa-chevron-right section-arrow"}),(0,e.createElementVNode)("span",{class:"section-label"},"\u6253\u5B57\u6307\u793A typing\uFF08\u7FA4\u804A / \u5BF9\u65B9\uFF09")],-1),(0,e.createElementVNode)("span",{class:"section-count"},"1 \u6761",-1)])],2),(0,e.createElementVNode)("div",{class:(0,e.normalizeClass)(["preview-section-content",{collapsed:oe.value.has("group-typing")}])},[...H[32]||(H[32]=[(0,e.createStaticVNode)('<div class="message received typing-message" data-v-e5e00eec><div class="avatar-wrapper avatar-icon-wrapper avatar-group" data-v-e5e00eec><i class="fas fa-user" data-v-e5e00eec></i></div><div class="message-wrapper" data-v-e5e00eec><div class="message-sender-name" data-v-e5e00eec>\u7FA4\u53CBA</div><div class="message-content typing-content" data-v-e5e00eec><div class="typing-indicator" data-v-e5e00eec><span class="typing-dot" data-v-e5e00eec></span><span class="typing-dot" data-v-e5e00eec></span><span class="typing-dot" data-v-e5e00eec></span></div></div></div></div>',1)])],2)])],2)],2112))])],2)]))}});Fe(6857);const mM=(0,Ye.A)(CM,[["__scopeId","data-v-e5e00eec"]]),gM={class:"variable-picker-modal"},uM={class:"variable-picker-header"},fM={class:"variable-picker-title"},bM={class:"variable-type-selector"},vM=["onClick"],xM={class:"variable-picker-content"},hM={key:0,class:"variable-empty"},BM={class:"variable-empty-text"},yM={class:"variable-empty-hint"},kM={key:1,class:"variable-tree"},EM=(0,e.defineComponent)({__name:"VariablePickerModal",props:{modelValue:{type:Boolean},title:{},allowedTypes:{},initialType:{}},emits:["update:modelValue","select"],setup(a,{emit:r}){const t=a,n=r,o=(0,e.computed)(()=>t.title||"\u9009\u62E9\u53D8\u91CF"),s=[{key:"message",label:"\u697C\u5C42\u53D8\u91CF",icon:"fa-layer-group",hint:"\u697C\u5C42\u53D8\u91CF\u968F\u6D88\u606F\u697C\u5C42\u5B58\u50A8\uFF0C\u6BCF\u4E2A\u697C\u5C42\u72EC\u7ACB"},{key:"chat",label:"\u804A\u5929\u53D8\u91CF",icon:"fa-comments",hint:"\u804A\u5929\u53D8\u91CF\u5728\u5F53\u524D\u5BF9\u8BDD\u4E2D\u5171\u4EAB"},{key:"character",label:"\u89D2\u8272\u53D8\u91CF",icon:"fa-user",hint:"\u89D2\u8272\u53D8\u91CF\u7ED1\u5B9A\u5728\u89D2\u8272\u5361\u4E0A"},{key:"global",label:"\u5168\u5C40\u53D8\u91CF",icon:"fa-globe",hint:"\u5168\u5C40\u53D8\u91CF\u5728\u6240\u6709\u5BF9\u8BDD\u4E2D\u5171\u4EAB"}],i=(0,e.computed)(()=>t.allowedTypes||["message","chat"]),l=(0,e.computed)(()=>s.filter(Z=>i.value.includes(Z.key))),c=(0,e.ref)("message");(0,e.watch)(()=>t.modelValue,Z=>{if(!Z)return;const te=t.initialType&&i.value.includes(t.initialType)?t.initialType:null;c.value=te||l.value[0]?.key||"message"},{immediate:!0});const A=(0,e.ref)(0),p=(0,e.computed)(()=>{try{return getLastMessageId()}catch{return-1}}),C=(0,e.computed)(()=>{A.value;try{switch(c.value){case"message":{const Z=p.value;return Z<0?{}:getVariables({type:"message",message_id:Z})}case"chat":return getVariables({type:"chat"});case"character":return getVariables({type:"character"});case"global":return getVariables({type:"global"});default:return{}}}catch{return{}}}),E=(0,e.computed)(()=>s.find(te=>te.key===c.value)?.label||"\u53D8\u91CF"),$=(0,e.computed)(()=>s.find(te=>te.key===c.value)?.hint||""),O=()=>{A.value+=1},w=Z=>{const te=(Z||"").trim();te&&(n("select",{type:c.value,path:te}),n("update:modelValue",!1))},S=()=>n("update:modelValue",!1);return(Z,te)=>a.modelValue?((0,e.openBlock)(),(0,e.createElementBlock)("div",{key:0,class:"variable-picker-overlay",onClick:(0,e.withModifiers)(S,["self"])},[(0,e.createElementVNode)("div",gM,[(0,e.createElementVNode)("div",uM,[te[1]||(te[1]=(0,e.createElementVNode)("div",{class:"variable-picker-header-icon"},[(0,e.createElementVNode)("i",{class:"fas fa-database"})],-1)),(0,e.createElementVNode)("span",fM,(0,e.toDisplayString)(o.value),1),(0,e.createElementVNode)("button",{class:"variable-picker-close",onClick:S},[...te[0]||(te[0]=[(0,e.createElementVNode)("i",{class:"fas fa-times"},null,-1)])])]),(0,e.createElementVNode)("div",bM,[((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(l.value,X=>((0,e.openBlock)(),(0,e.createElementBlock)("button",{key:X.key,class:(0,e.normalizeClass)(["variable-type-btn",{active:c.value===X.key}]),onClick:K=>c.value=X.key},[(0,e.createElementVNode)("i",{class:(0,e.normalizeClass)(["fas",X.icon])},null,2),(0,e.createElementVNode)("span",null,(0,e.toDisplayString)(X.label),1)],10,vM))),128))]),te[4]||(te[4]=(0,e.createElementVNode)("div",{class:"variable-info-bar"},[(0,e.createElementVNode)("i",{class:"fas fa-info-circle"}),(0,e.createElementVNode)("span",null,"\u70B9\u51FB\u53D8\u91CF\u540D\u9009\u62E9\uFF08\u4F1A\u4FDD\u5B58\u53D8\u91CF\u8DEF\u5F84\uFF09")],-1)),(0,e.createElementVNode)("div",xM,[C.value&&Object.keys(C.value).length!==0?((0,e.openBlock)(),(0,e.createElementBlock)("div",kM,[((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(C.value,(X,K)=>((0,e.openBlock)(),(0,e.createBlock)(Pr,{key:K,name:String(K),value:X,path:String(K),onCopy:w},null,8,["name","value","path"]))),128))])):((0,e.openBlock)(),(0,e.createElementBlock)("div",hM,[te[2]||(te[2]=(0,e.createElementVNode)("div",{class:"variable-empty-icon"},[(0,e.createElementVNode)("i",{class:"fas fa-inbox"})],-1)),(0,e.createElementVNode)("span",BM,"\u6682\u65E0"+(0,e.toDisplayString)(E.value)+"\u6570\u636E",1),(0,e.createElementVNode)("span",yM,(0,e.toDisplayString)($.value),1)]))]),(0,e.createElementVNode)("div",{class:"variable-picker-footer"},[(0,e.createElementVNode)("button",{class:"variable-refresh-btn",onClick:O},[...te[3]||(te[3]=[(0,e.createElementVNode)("i",{class:"fas fa-sync-alt"},null,-1),(0,e.createElementVNode)("span",null,"\u5237\u65B0",-1)])]),(0,e.createElementVNode)("button",{class:"variable-cancel-btn",onClick:S},"\u53D6\u6D88")])])])):(0,e.createCommentVNode)("v-if",!0)}});Fe(5540);const Ba=(0,Ye.A)(EM,[["__scopeId","data-v-3af51561"]]),wM={class:"detail-page"},FM={class:"nav-bar"},NM={class:"nav-left"},VM={class:"detail-content"},DM={class:"settings-section"},SM={class:"config-item"},zM={class:"toggle-switch"},MM={class:"config-item"},IM={class:"toggle-switch"},TM={class:"config-item"},jM={class:"toggle-switch"},YM={class:"config-item"},GM={class:"toggle-switch"},UM={class:"config-item"},WM={class:"toggle-switch"},PM={class:"config-item"},qM={class:"config-item"},_M={class:"toggle-switch"},$M={class:"settings-section"},LM={class:"config-item"},RM={class:"toggle-switch"},OM={key:0,class:"config-item config-item-column"},XM={class:"binding-controls"},QM={key:1,class:"config-item config-item-column"},ZM={class:"binding-controls"},HM=(0,e.defineComponent)({__name:"OtherSettings",emits:["back"],setup(a){const{displaySettings:r,loadSettings:t,updateSetting:n}=(0,Cn.X)(),o=(0,e.ref)(!0),s=(0,e.ref)(!1),i=(0,e.ref)(!1),l=(0,e.ref)(!1),c=(0,e.ref)(100),A=(0,e.ref)(!1),p=(0,e.ref)(!1),C=(0,e.ref)(!1),E=(0,e.ref)(null),$=(0,e.ref)(null),O=(0,e.ref)(!1),w=(0,e.ref)(!1);(0,e.onMounted)(()=>{t(),o.value=r.value.showOnInit,s.value=r.value.showFloatingButton,i.value=r.value.appendToLastMessage,l.value=r.value.chatAppendToLastMessage,c.value=r.value.historyReadCount,A.value=r.value.emitGenerationEnded,p.value=r.value.controlsInNotchArea,(0,We.qQ)();const T=(0,We.Mr)();C.value=T.enabled,E.value=T.dateVariableBinding,$.value=T.timeVariableBinding,(0,We.Ms)()});const S=()=>{n("showOnInit",o.value)},Z=()=>{n("showFloatingButton",s.value)},te=()=>{n("appendToLastMessage",i.value)},X=()=>{n("chatAppendToLastMessage",l.value)},K=()=>{const T=c.value;let N;if(typeof T=="number"&&Number.isFinite(T))N=T;else if(typeof T=="string"&&T.trim()!==""){const P=Number(T);N=Number.isFinite(P)?P:100}else N=100;N=Math.floor(N),N<0&&(N=0),c.value=N,n("historyReadCount",N)},oe=()=>{n("emitGenerationEnded",A.value)},le=()=>{n("controlsInNotchArea",p.value)},ce=()=>{(0,We.vM)({enabled:C.value}),C.value&&(0,We.xm)(),(0,We.Ms)()},H=()=>{O.value=!0},se=()=>{w.value=!0},R=T=>{const N={type:T.type,path:T.path};E.value=N,(0,We.vM)({dateVariableBinding:N}),C.value&&((0,We.xm)(),(0,We.Ms)())},y=T=>{const N={type:T.type,path:T.path};$.value=N,(0,We.vM)({timeVariableBinding:N}),C.value&&((0,We.xm)(),(0,We.Ms)())},M=()=>{E.value=null,(0,We.vM)({dateVariableBinding:null})},B=()=>{$.value=null,(0,We.vM)({timeVariableBinding:null})};return(T,N)=>((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,null,[(0,e.createElementVNode)("div",wM,[(0,e.createCommentVNode)(" \u5934\u90E8 "),(0,e.createElementVNode)("div",FM,[(0,e.createElementVNode)("div",NM,[(0,e.createElementVNode)("button",{class:"nav-back",onClick:N[0]||(N[0]=P=>T.$emit("back"))},[...N[11]||(N[11]=[(0,e.createElementVNode)("i",{class:"fas fa-chevron-left"},null,-1)])])]),N[12]||(N[12]=(0,e.createElementVNode)("span",{class:"nav-title"},"\u5176\u4ED6\u8BBE\u7F6E",-1)),N[13]||(N[13]=(0,e.createElementVNode)("div",{class:"nav-right"},null,-1))]),(0,e.createElementVNode)("div",VM,[(0,e.createCommentVNode)(" \u663E\u793A\u8BBE\u7F6E "),(0,e.createElementVNode)("div",DM,[N[27]||(N[27]=(0,e.createElementVNode)("div",{class:"section-title"},"\u663E\u793A\u8BBE\u7F6E",-1)),N[28]||(N[28]=(0,e.createElementVNode)("div",{class:"info-note"},[(0,e.createElementVNode)("i",{class:"fas fa-mobile-alt"}),(0,e.createElementVNode)("span",null,"\u63A7\u5236\u624B\u673A\u754C\u9762\u7684\u663E\u793A\u884C\u4E3A")],-1)),(0,e.createElementVNode)("div",SM,[N[15]||(N[15]=(0,e.createStaticVNode)('<div class="config-label" data-v-faa407b8><div class="config-icon icon-display" data-v-faa407b8><i class="fas fa-power-off" data-v-faa407b8></i></div><div class="config-text" data-v-faa407b8><span class="config-name" data-v-faa407b8>\u521D\u59CB\u5316\u65F6\u663E\u793A\u624B\u673A</span><span class="config-desc" data-v-faa407b8>\u5173\u95ED\u540E\u52A0\u8F7D\u811A\u672C\u65F6\u4E0D\u81EA\u52A8\u5F39\u51FA\u624B\u673A</span></div></div>',1)),(0,e.createElementVNode)("label",zM,[(0,e.withDirectives)((0,e.createElementVNode)("input",{"onUpdate:modelValue":N[1]||(N[1]=P=>o.value=P),type:"checkbox",onChange:S},null,544),[[e.vModelCheckbox,o.value]]),N[14]||(N[14]=(0,e.createElementVNode)("span",{class:"toggle-slider"},null,-1))])]),(0,e.createElementVNode)("div",MM,[N[17]||(N[17]=(0,e.createStaticVNode)('<div class="config-label" data-v-faa407b8><div class="config-icon icon-floating-button" data-v-faa407b8><i class="fas fa-mobile-alt" data-v-faa407b8></i></div><div class="config-text" data-v-faa407b8><span class="config-name" data-v-faa407b8>\u663E\u793A\u60AC\u6D6E\u624B\u673A\u6309\u94AE</span><span class="config-desc" data-v-faa407b8>\u5728\u9152\u9986\u754C\u9762\u53F3\u4E0B\u89D2\u663E\u793A\u53EF\u62D6\u62FD\u6309\u94AE\uFF0C\u7528\u4E8E\u6253\u5F00\u624B\u673A</span></div></div>',1)),(0,e.createElementVNode)("label",IM,[(0,e.withDirectives)((0,e.createElementVNode)("input",{"onUpdate:modelValue":N[2]||(N[2]=P=>s.value=P),type:"checkbox",onChange:Z},null,544),[[e.vModelCheckbox,s.value]]),N[16]||(N[16]=(0,e.createElementVNode)("span",{class:"toggle-slider"},null,-1))])]),(0,e.createElementVNode)("div",TM,[N[19]||(N[19]=(0,e.createStaticVNode)('<div class="config-label" data-v-faa407b8><div class="config-icon icon-controls" data-v-faa407b8><i class="fas fa-arrows-alt" data-v-faa407b8></i></div><div class="config-text" data-v-faa407b8><span class="config-name" data-v-faa407b8>\u5C06\u79FB\u52A8/\u5173\u95ED\u6309\u94AE\u653E\u5230\u5218\u6D77\u4E0A\u65B9</span><span class="config-desc" data-v-faa407b8>\u5F00\u542F\u540E\u6309\u94AE\u663E\u793A\u5728\u624B\u673A\u5185\u9876\u90E8\uFF0C\u4E0D\u518D\u60AC\u6D6E\u5728\u5916\u4FA7</span></div></div>',1)),(0,e.createElementVNode)("label",jM,[(0,e.withDirectives)((0,e.createElementVNode)("input",{"onUpdate:modelValue":N[3]||(N[3]=P=>p.value=P),type:"checkbox",onChange:le},null,544),[[e.vModelCheckbox,p.value]]),N[18]||(N[18]=(0,e.createElementVNode)("span",{class:"toggle-slider"},null,-1))])]),(0,e.createElementVNode)("div",YM,[N[21]||(N[21]=(0,e.createStaticVNode)('<div class="config-label" data-v-faa407b8><div class="config-icon icon-append" data-v-faa407b8><i class="fas fa-layer-group" data-v-faa407b8></i></div><div class="config-text" data-v-faa407b8><span class="config-name" data-v-faa407b8>\u8FFD\u52A0\u5230\u6700\u540E\u697C\u5C42</span><span class="config-desc" data-v-faa407b8>\u65B0\u5185\u5BB9\u8FFD\u52A0\u5230\u6700\u540E\u697C\u5C42\u800C\u975E\u65B0\u5EFA\u697C\u5C42</span></div></div>',1)),(0,e.createElementVNode)("label",GM,[(0,e.withDirectives)((0,e.createElementVNode)("input",{"onUpdate:modelValue":N[4]||(N[4]=P=>i.value=P),type:"checkbox",onChange:te},null,544),[[e.vModelCheckbox,i.value]]),N[20]||(N[20]=(0,e.createElementVNode)("span",{class:"toggle-slider"},null,-1))])]),(0,e.createElementVNode)("div",UM,[N[23]||(N[23]=(0,e.createStaticVNode)('<div class="config-label" data-v-faa407b8><div class="config-icon icon-chat-append" data-v-faa407b8><i class="fas fa-comments" data-v-faa407b8></i></div><div class="config-text" data-v-faa407b8><span class="config-name" data-v-faa407b8>\u804A\u5929\u8FFD\u52A0\u5230\u6700\u540E\u697C\u5C42</span><span class="config-desc" data-v-faa407b8>\u79C1\u804A\u7FA4\u804A\u5185\u5BB9\u8FFD\u52A0\u5230\u6700\u540E\u697C\u5C42</span></div></div>',1)),(0,e.createElementVNode)("label",WM,[(0,e.withDirectives)((0,e.createElementVNode)("input",{"onUpdate:modelValue":N[5]||(N[5]=P=>l.value=P),type:"checkbox",onChange:X},null,544),[[e.vModelCheckbox,l.value]]),N[22]||(N[22]=(0,e.createElementVNode)("span",{class:"toggle-slider"},null,-1))])]),(0,e.createElementVNode)("div",PM,[N[24]||(N[24]=(0,e.createStaticVNode)('<div class="config-label" data-v-faa407b8><div class="config-icon icon-history" data-v-faa407b8><i class="fas fa-history" data-v-faa407b8></i></div><div class="config-text" data-v-faa407b8><span class="config-name" data-v-faa407b8>\u5386\u53F2\u697C\u5C42\u8BFB\u53D6\u6570\u91CF</span><span class="config-desc" data-v-faa407b8>\u8BFB\u53D6\u6700\u8FD1N\u5C42\u6D88\u606F\uFF0C0\u4E3A\u5168\u90E8\uFF0C\u8D8A\u5927\u8D8A\u6162</span></div></div>',1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{"onUpdate:modelValue":N[6]||(N[6]=P=>c.value=P),type:"number",class:"history-input",min:"0",placeholder:"100",onChange:K},null,544),[[e.vModelText,c.value,void 0,{number:!0}]])]),(0,e.createElementVNode)("div",qM,[N[26]||(N[26]=(0,e.createStaticVNode)('<div class="config-label" data-v-faa407b8><div class="config-icon icon-emit" data-v-faa407b8><i class="fas fa-broadcast-tower" data-v-faa407b8></i></div><div class="config-text" data-v-faa407b8><span class="config-name" data-v-faa407b8>\u6A21\u62DF\u751F\u6210\u5F00\u59CB/\u7ED3\u675F\u4E8B\u4EF6</span><span class="config-desc" data-v-faa407b8>\u4FDD\u5B58\u697C\u5C42\u540E\u89E6\u53D1\u9152\u9986 GENERATION_STARTED / GENERATION_ENDED</span></div></div>',1)),(0,e.createElementVNode)("label",_M,[(0,e.withDirectives)((0,e.createElementVNode)("input",{"onUpdate:modelValue":N[7]||(N[7]=P=>A.value=P),type:"checkbox",onChange:oe},null,544),[[e.vModelCheckbox,A.value]]),N[25]||(N[25]=(0,e.createElementVNode)("span",{class:"toggle-slider"},null,-1))])])]),(0,e.createCommentVNode)(" \u65F6\u95F4\u8BBE\u7F6E "),(0,e.createElementVNode)("div",$M,[N[37]||(N[37]=(0,e.createElementVNode)("div",{class:"section-title"},"\u65F6\u95F4\u8BBE\u7F6E",-1)),N[38]||(N[38]=(0,e.createElementVNode)("div",{class:"info-note"},[(0,e.createElementVNode)("i",{class:"fas fa-clock"}),(0,e.createElementVNode)("span",null,"\u7528\u4E8E\u540C\u6B65\u5267\u60C5\u4E2D\u7684\u65E5\u671F\u4E0E\u65F6\u95F4")],-1)),(0,e.createElementVNode)("div",LM,[N[30]||(N[30]=(0,e.createStaticVNode)('<div class="config-label" data-v-faa407b8><div class="config-icon icon-time" data-v-faa407b8><i class="fas fa-calendar-alt" data-v-faa407b8></i></div><div class="config-text" data-v-faa407b8><span class="config-name" data-v-faa407b8>\u4F7F\u7528\u65E5\u671F/\u65F6\u95F4\u53D8\u91CF</span><span class="config-desc" data-v-faa407b8>\u5F00\u542F\u540E\uFF1A\u9152\u9986\u771F\u5B9E\u751F\u6210\u7ED3\u675F\u4ECE\u7ED1\u5B9A\u53D8\u91CF\u8BFB\u53D6\uFF1B\u624B\u673A\u5185\u7F6E\u751F\u6210\u89E3\u6790\u5230 date/time \u4E5F\u4F1A\u5199\u5165</span></div></div>',1)),(0,e.createElementVNode)("label",RM,[(0,e.withDirectives)((0,e.createElementVNode)("input",{"onUpdate:modelValue":N[8]||(N[8]=P=>C.value=P),type:"checkbox",onChange:ce},null,544),[[e.vModelCheckbox,C.value]]),N[29]||(N[29]=(0,e.createElementVNode)("span",{class:"toggle-slider"},null,-1))])]),C.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",OM,[N[33]||(N[33]=(0,e.createStaticVNode)('<div class="config-label" data-v-faa407b8><div class="config-icon icon-date-bind" data-v-faa407b8><i class="fas fa-calendar-day" data-v-faa407b8></i></div><div class="config-text" data-v-faa407b8><span class="config-name" data-v-faa407b8>\u7ED1\u5B9A\u65E5\u671F\u53D8\u91CF\uFF08\u53EF\u9009\uFF09</span><span class="config-desc" data-v-faa407b8>\u4ECE\u53D8\u91CF\u8868\u9009\u62E9\uFF08\u804A\u5929\u53D8\u91CF/\u697C\u5C42\u53D8\u91CF\uFF09</span></div></div>',1)),(0,e.createElementVNode)("div",XM,[(0,e.createElementVNode)("button",{class:"binding-btn",onClick:H},[...N[31]||(N[31]=[(0,e.createElementVNode)("i",{class:"fas fa-list"},null,-1),(0,e.createElementVNode)("span",null,"\u9009\u62E9\u53D8\u91CF",-1)])]),(0,e.createElementVNode)("div",{class:(0,e.normalizeClass)(["binding-path",{empty:!E.value}])},(0,e.toDisplayString)(E.value?`${E.value.type}.${E.value.path}`:"\u672A\u7ED1\u5B9A"),3),E.value?((0,e.openBlock)(),(0,e.createElementBlock)("button",{key:0,class:"binding-clear",title:"\u6E05\u9664\u7ED1\u5B9A",onClick:M},[...N[32]||(N[32]=[(0,e.createElementVNode)("i",{class:"fas fa-times"},null,-1)])])):(0,e.createCommentVNode)("v-if",!0)])])):(0,e.createCommentVNode)("v-if",!0),C.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",QM,[N[36]||(N[36]=(0,e.createStaticVNode)('<div class="config-label" data-v-faa407b8><div class="config-icon icon-time-bind" data-v-faa407b8><i class="fas fa-clock" data-v-faa407b8></i></div><div class="config-text" data-v-faa407b8><span class="config-name" data-v-faa407b8>\u7ED1\u5B9A\u65F6\u95F4\u53D8\u91CF\uFF08\u53EF\u9009\uFF09</span><span class="config-desc" data-v-faa407b8>\u4ECE\u53D8\u91CF\u8868\u9009\u62E9\uFF08\u804A\u5929\u53D8\u91CF/\u697C\u5C42\u53D8\u91CF\uFF09</span></div></div>',1)),(0,e.createElementVNode)("div",ZM,[(0,e.createElementVNode)("button",{class:"binding-btn",onClick:se},[...N[34]||(N[34]=[(0,e.createElementVNode)("i",{class:"fas fa-list"},null,-1),(0,e.createElementVNode)("span",null,"\u9009\u62E9\u53D8\u91CF",-1)])]),(0,e.createElementVNode)("div",{class:(0,e.normalizeClass)(["binding-path",{empty:!$.value}])},(0,e.toDisplayString)($.value?`${$.value.type}.${$.value.path}`:"\u672A\u7ED1\u5B9A"),3),$.value?((0,e.openBlock)(),(0,e.createElementBlock)("button",{key:0,class:"binding-clear",title:"\u6E05\u9664\u7ED1\u5B9A",onClick:B},[...N[35]||(N[35]=[(0,e.createElementVNode)("i",{class:"fas fa-times"},null,-1)])])):(0,e.createCommentVNode)("v-if",!0)])])):(0,e.createCommentVNode)("v-if",!0)]),(0,e.createCommentVNode)(" \u4F7F\u7528\u8BF4\u660E "),N[39]||(N[39]=(0,e.createStaticVNode)('<div class="settings-section" data-v-faa407b8><div class="section-title" data-v-faa407b8>\u8BF4\u660E</div><div class="help-content" data-v-faa407b8><p data-v-faa407b8>\u2022 \u5173\u95ED&quot;\u521D\u59CB\u5316\u65F6\u663E\u793A\u624B\u673A&quot;\u540E\uFF0C\u811A\u672C\u52A0\u8F7D\u65F6\u624B\u673A\u4E0D\u4F1A\u81EA\u52A8\u5F39\u51FA</p><p data-v-faa407b8>\u2022 \u53EF\u4EE5\u901A\u8FC7\u70B9\u51FB\u9152\u9986\u52A9\u624B\u811A\u672C\u5E93\u4E2D\u7684&quot;\u663E\u793A/\u9690\u85CF\u624B\u673A&quot;\u6309\u94AE\u6765\u624B\u52A8\u6253\u5F00</p><p data-v-faa407b8>\u2022 \u5F00\u542F&quot;\u663E\u793A\u60AC\u6D6E\u624B\u673A\u6309\u94AE&quot;\u540E\uFF0C\u4F1A\u5728\u9152\u9986\u754C\u9762\u663E\u793A\u4E00\u4E2A\u53EF\u62D6\u62FD\u6309\u94AE\u6765\u6253\u5F00\u624B\u673A</p><p data-v-faa407b8>\u2022 \u5F00\u542F&quot;\u5C06\u79FB\u52A8/\u5173\u95ED\u6309\u94AE\u653E\u5230\u5218\u6D77\u4E0A\u65B9&quot;\u540E\uFF0C\u6309\u94AE\u4F1A\u79FB\u52A8\u5230\u624B\u673A\u5185\u90E8\u9876\u90E8\u533A\u57DF</p><p data-v-faa407b8>\u2022 \u5F00\u542F&quot;\u8FFD\u52A0\u5230\u6700\u540E\u697C\u5C42&quot;\u540E\uFF0C\u65B0\u751F\u6210\u7684\u6A21\u5757\u5185\u5BB9\u4F1A\u8FFD\u52A0\u5230\u6700\u540E\u697C\u5C42\u672B\u5C3E</p><p data-v-faa407b8>\u2022 \u5F00\u542F&quot;\u804A\u5929\u8FFD\u52A0\u5230\u6700\u540E\u697C\u5C42&quot;\u540E\uFF0C\u79C1\u804A\u548C\u7FA4\u804A\u5185\u5BB9\u4F1A\u8FFD\u52A0\u5230\u6700\u540E\u697C\u5C42\u672B\u5C3E</p><p data-v-faa407b8>\u2022 &quot;\u5386\u53F2\u697C\u5C42\u8BFB\u53D6\u6570\u91CF&quot;\u63A7\u5236\u8BFB\u53D6\u6700\u8FD1\u591A\u5C11\u5C42\u6D88\u606F\uFF0C0\u4E3A\u5168\u90E8\uFF0C\u9ED8\u8BA4100</p><p data-v-faa407b8>\u2022 \u5F00\u542F&quot;\u6A21\u62DF\u751F\u6210\u5F00\u59CB/\u7ED3\u675F\u4E8B\u4EF6&quot;\u540E\uFF0C\u4FDD\u5B58\u697C\u5C42\u4F1A\u89E6\u53D1\u9152\u9986 GENERATION_STARTED / GENERATION_ENDED\uFF0C\u4F9B\u603B\u7ED3\u7B49\u63D2\u4EF6\u4F7F\u7528</p><p data-v-faa407b8>\u2022 \u5F00\u542F&quot;\u4F7F\u7528\u65E5\u671F/\u65F6\u95F4\u53D8\u91CF&quot;\u540E\uFF1A\u9152\u9986\u771F\u5B9E\u751F\u6210\u5B8C\u6210\u4F1A\u4ECE\u7ED1\u5B9A\u53D8\u91CF\u8BFB\u53D6\u4E00\u6B21\uFF1B\u624B\u673A\u5185\u7F6E\u751F\u6210\u89E3\u6790\u5230 date/time \u4E5F\u4F1A\u66F4\u65B0\u804A\u5929\u53D8\u91CF</p><p data-v-faa407b8>\u2022 \u6B64\u8BBE\u7F6E\u4FDD\u5B58\u5728\u6D4F\u89C8\u5668\u672C\u5730\uFF0C\u66F4\u6362\u6D4F\u89C8\u5668\u9700\u91CD\u65B0\u8BBE\u7F6E</p></div></div>',1))])]),(0,e.createVNode)(Ba,{modelValue:O.value,"onUpdate:modelValue":N[9]||(N[9]=P=>O.value=P),title:"\u9009\u62E9\u65E5\u671F\u53D8\u91CF","allowed-types":["chat","message"],"initial-type":E.value?.type||"chat",onSelect:R},null,8,["modelValue","initial-type"]),(0,e.createVNode)(Ba,{modelValue:w.value,"onUpdate:modelValue":N[10]||(N[10]=P=>w.value=P),title:"\u9009\u62E9\u65F6\u95F4\u53D8\u91CF","allowed-types":["chat","message"],"initial-type":$.value?.type||"chat",onSelect:y},null,8,["modelValue","initial-type"])],64))}});Fe(8531);const JM=(0,Ye.A)(HM,[["__scopeId","data-v-faa407b8"]]),KM={class:"detail-page worldbook-manager"},eI={class:"nav-bar"},nI={class:"nav-left"},tI={class:"nav-right"},aI=["disabled"],rI={class:"detail-content"},oI={class:"settings-section"},iI={class:"section-title-main"},sI={class:"section-title-sub"},lI={key:0,class:"help-body"},cI={key:0,class:"loading-state"},AI={key:1,class:"error-state"},dI={key:2,class:"empty-state"},pI={key:3,class:"manager-content"},CI={key:0,class:"batch-panel"},mI={class:"batch-header"},gI={class:"batch-title"},uI={class:"batch-count"},fI={class:"batch-grid"},bI={class:"batch-row"},vI={key:0,class:"batch-row"},xI={key:1,class:"batch-row quick-row"},hI={class:"quick-tags"},BI=["onClick"],yI={key:2,class:"batch-row"},kI=["value"],EI={class:"batch-row"},wI={class:"binding-controls"},FI={class:"batch-row"},NI=["disabled"],VI={class:"worldbooks"},DI=["onClick"],SI={class:"worldbook-title"},zI={class:"worldbook-name"},MI={class:"worldbook-count"},II=["onClick"],TI=["onClick"],jI={class:"worldbook-entries"},YI={class:"entry-row"},GI={class:"entry-check"},UI=["onUpdate:modelValue"],WI={class:"entry-main"},PI={class:"entry-title"},qI={class:"entry-name"},_I={class:"entry-info"},$I={key:0,class:"entry-enabled"},LI={key:1,class:"entry-enabled disabled"},RI={class:"meta-item"},OI={class:"meta-item"},XI=["title"],QI={class:"entry-actions"},ZI=["onClick"],HI=["disabled","onClick"],JI={key:0,class:"entry-editor"},KI={class:"editor-grid"},eT={class:"editor-row"},nT=["onUpdate:modelValue"],tT={key:0,class:"editor-row"},aT=["onUpdate:modelValue"],rT={key:1,class:"editor-row quick-row"},oT={class:"quick-tags"},iT=["onClick"],sT={key:2,class:"editor-row"},lT=["onUpdate:modelValue"],cT=["value"],AT={class:"editor-row"},dT={class:"binding-controls"},pT=["onClick"],CT=["onClick"],mT={class:"editor-row"},gT=["onUpdate:modelValue"],uT=["disabled","onClick"],to="phone_worldbook_manager_help_expanded",fT=(0,e.defineComponent)({__name:"WorldbookManager",emits:["back"],setup(a){const r=(0,e.ref)(!1),t=(0,e.ref)(null),n=(0,e.ref)([]),o=(0,e.ref)([]),s=(0,e.ref)(!1);function i(){s.value=!s.value;try{localStorage.setItem(to,String(s.value))}catch{}}const l=(0,e.computed)(()=>{const d=new Set;for(const b of mr)d.add(b.name);return Array.from(d)}),c=(0,e.computed)(()=>{const d=[];for(const b of n.value)for(const m of b.entries)m.selected&&d.push(m);return d}),A=(0,e.reactive)({tagTypeMode:"keep",characterNamesText:"",pageName:"",variableMode:"keep",variableBinding:null,rangeMode:"keep",range:""}),p=(0,e.ref)(!1),C=(0,e.ref)(!1),E=(0,e.ref)("message"),$=(0,e.ref)(null);function O(d){if(!d)return"";const b=String(d.path||"").trim();return b?d.type==="message"?b:`${d.type}.${b}`:""}function w(d){return String(d||"").split(/[,，、]/).map(b=>b.trim()).filter(Boolean)}function S(d){const b=[],m=(function(q){const v=/<(前置|后置)(?=\||>)/g.exec(q);if(!v||typeof v.index!="number")return null;const x=v.index;let f=q.indexOf(">",x+1);for(;f!==-1;){const D=q.slice(x+1,f).split("|"),Y=String(D[0]??"").trim();if(Y==="\u524D\u7F6E"||Y==="\u540E\u7F6E"){const j=D.length>=2?String(D[1]??"").trim():void 0,g=D.length>=3?D.slice(2).join("|").trim():void 0,F=D.length>=2&&!j,J=D.length>=3&&!g;if(!F&&!J)return{type:Y==="\u524D\u7F6E"?"before":"after",startIndex:x,endIndex:f,variablePath:j,range:g}}f=q.indexOf(">",f+1)}return null})(d);m&&b.push(m);const u=(function(q){const v=q.indexOf("<\u4EBA\u7269|");if(v===-1)return null;let x=q.indexOf(">",v+1);for(;x!==-1;){const f=q.slice(v+1,x).split("|");if(String(f[0]??"").trim()==="\u4EBA\u7269"){const D=String(f[1]??"").trim(),Y=f.length>=3?String(f[2]??"").trim():void 0,j=f.length>=4?f.slice(3).join("|").trim():void 0,g=!D,F=f.length>=3&&!Y,J=f.length>=4&&!j;if(!g&&!F&&!J){const re=w(D);return re.length===0?null:{type:"character",startIndex:v,endIndex:x,characterNames:re,variablePath:Y,range:j}}}x=q.indexOf(">",x+1)}return null})(d);u&&b.push(u);const G=(function(q){const v=q.indexOf("<\u9875\u9762|");if(v===-1)return null;let x=q.indexOf(">",v+1);for(;x!==-1;){const f=q.slice(v+1,x).split("|");if(String(f[0]??"").trim()==="\u9875\u9762"){const D=String(f[1]??"").trim(),Y=f.length>=3?String(f[2]??"").trim():void 0,j=f.length>=4?f.slice(3).join("|").trim():void 0,g=!D,F=f.length>=3&&!Y,J=f.length>=4&&!j;if(!g&&!F&&!J)return{type:"page",startIndex:v,endIndex:x,pageName:D,variablePath:Y,range:j}}x=q.indexOf(">",x+1)}return null})(d);return G&&b.push(G),b.length===0?null:Te().minBy(b,q=>q.startIndex)||null}function Z(d,b){const m=S(b.name);let u="none",G="",q="",v=null,x="";m&&(m.type==="before"||m.type,u=m.type,m.type==="before"||m.type==="after"?u=m.type:m.type==="character"?(u="character",G=m.characterNames.join(",")):m.type==="page"&&(u="page",q=m.pageName),m.variablePath&&(v=(function(D){const Y=String(D||"").trim();if(!Y)return null;const j=Y.match(/^(message|chat|character|global)\.(.+)$/);return j?{type:j[1],path:String(j[2]||"").trim()}:{type:"message",path:Y}})(m.variablePath)),m.range&&(x=m.range));const f={tagType:u,characterNamesText:G,pageName:q,variableBinding:v,range:x};return{worldbookName:d,uid:b.uid,name:b.name,enabled:b.enabled,strategyType:b.strategy?.type??"constant",strategyScanDepth:b.strategy?.scan_depth??"same_as_global",positionType:b.position?.type??"after_character_definition",positionRole:b.position?.role??"system",positionDepth:typeof b.position?.depth=="number"?b.position.depth:0,tagType:u,characterNamesText:G,pageName:q,variableBinding:v,range:x,selected:!1,editing:!1,saving:!1,draft:f}}function te(d){const b=`${(function(m){switch(m){case"constant":default:return"\u{1F535}";case"selective":return"\u{1F7E2}";case"vectorized":return"\u{1F517}"}})(d.strategyType)} ${(function(m){switch(m){case"constant":default:return"\u6C38\u4E45";case"selective":return"\u5173\u952E\u8BCD";case"vectorized":return"\u5411\u91CF"}})(d.strategyType)}`;return d.strategyType==="selective"&&d.strategyScanDepth!=="same_as_global"&&typeof d.strategyScanDepth=="number"?`${b}\xB7\u6DF1\u5EA6${d.strategyScanDepth}`:b}function X(d){return d.positionType==="at_depth"?`${d.positionDepth>0?`\u6DF1\u5EA6${d.positionDepth}`:"\u6DF1\u5EA6"}\xB7${(function(b){switch(b){case"system":default:return"\u7CFB\u7EDF";case"assistant":return"\u52A9\u624B";case"user":return"\u7528\u6237"}})(d.positionRole)}`:(function(b){switch(b){case"before_character_definition":return"\u89D2\u8272\u5B9A\u4E49\u524D";case"after_character_definition":return"\u89D2\u8272\u5B9A\u4E49\u540E";case"before_example_messages":return"\u793A\u4F8B\u524D";case"after_example_messages":return"\u793A\u4F8B\u540E";case"before_author_note":return"\u4F5C\u8005\u6CE8\u91CA\u524D";case"after_author_note":return"\u4F5C\u8005\u6CE8\u91CA\u540E";case"at_depth":return"\u6DF1\u5EA6";default:return"\u4F4D\u7F6E"}})(d.positionType)}function K(d){const b=S(d.name);return b&&`${d.name.slice(0,b.startIndex)}${d.name.slice(b.endIndex+1)}`.trim()||d.name}function oe(d){const b=S(d.name);return b?d.name.slice(b.startIndex,b.endIndex+1).trim():""}function le(d){const b=d.tagType;if(b==="none")return"";const m=String(d.range||"").trim(),u=(function(G){if(!G)return;const q=String(G.path||"").trim();return q?G.type==="message"?q:`${G.type}.${q}`:void 0})(d.variableBinding);if(m&&!u)return toastr.warning("\u586B\u5199\u8303\u56F4\u524D\u8BF7\u5148\u7ED1\u5B9A\u53D8\u91CF"),null;if(b==="before"||b==="after"){const G=[b==="before"?"\u524D\u7F6E":"\u540E\u7F6E"];return u&&G.push(u),m&&G.push(m),`<${G.join("|")}>`}if(b==="character"){const G=w(d.characterNamesText);if(G.length===0)return toastr.warning("\u4EBA\u7269\u6807\u7B7E\u9700\u8981\u81F3\u5C11\u4E00\u4E2A\u59D3\u540D"),null;const q=["\u4EBA\u7269",G.join(",")];return u&&q.push(u),m&&q.push(m),`<${q.join("|")}>`}if(b==="page"){const G=String(d.pageName||"").trim();if(!G)return toastr.warning("\u9875\u9762\u6807\u7B7E\u9700\u8981\u9009\u62E9\u9875\u9762\u540D"),null;const q=["\u9875\u9762",G];return u&&q.push(u),m&&q.push(m),`<${q.join("|")}>`}return""}function ce(d,b){const m=le(b);if(m===null)return null;const u=S(d);return u?`${d.slice(0,u.startIndex)}${m}${d.slice(u.endIndex+1)}`:m?`${m}${d}`:d}function H(d,b){return w(d.draft.characterNamesText).includes(b)}function se(d){return w(A.characterNamesText).includes(d)}function R(){$.value={mode:"batch"},E.value=A.variableBinding?.type||"message",C.value=!0}function y(d){const b={type:d.type,path:d.path},m=$.value;if(!m)return;if(m.mode==="batch")return A.variableBinding=b,void(A.variableMode="set");const u=(function(G,q){for(const v of n.value){if(v.name!==G)continue;const x=v.entries.find(f=>f.uid===q);if(x)return x}return null})(m.worldbookName,m.uid);u&&(u.draft.variableBinding=b)}function M(){A.variableMode="keep",A.variableBinding=null}function B(){A.variableMode="clear",A.variableBinding=null,A.rangeMode="clear",A.range=""}function T(){A.rangeMode="clear",A.range=""}function N(){A.rangeMode="keep",A.range=""}function P(){for(const d of n.value)for(const b of d.entries)b.selected=!1}async function U(){if(c.value.length!==0){p.value=!0;try{const d=new Map;for(const b of c.value){const m=b.name,u=S(m),G={tagType:b.tagType,characterNamesText:b.characterNamesText,pageName:b.pageName,variableBinding:b.variableBinding,range:b.range};if(A.tagTypeMode==="remove"?G.tagType="none":A.tagTypeMode!=="keep"&&(G.tagType=A.tagTypeMode,G.tagType!=="character"&&(G.characterNamesText=""),G.tagType!=="page"&&(G.pageName="")),G.tagType==="character"&&A.tagTypeMode==="character"&&(G.characterNamesText=A.characterNamesText),G.tagType==="page"&&A.tagTypeMode==="page"&&(G.pageName=A.pageName),A.variableMode==="clear"?(G.variableBinding=null,G.range=""):A.variableMode==="set"&&(G.variableBinding=A.variableBinding),A.rangeMode==="clear"?G.range="":String(A.range||"").trim()!==""&&(G.range=A.range),!u&&A.tagTypeMode==="keep")continue;const q=ce(m,G);if(q===null)throw new Error("\u6279\u91CF\u5E94\u7528\u4E2D\u65AD\uFF1A\u5B58\u5728\u65E0\u6548\u7684\u6807\u7B7E\u914D\u7F6E");d.has(b.worldbookName)||d.set(b.worldbookName,new Map),d.get(b.worldbookName).set(b.uid,q)}for(const[b,m]of d)await updateWorldbookWith(b,u=>u.map(G=>{const q=m.get(G.uid);return q?{...G,name:q}:G}));toastr.success("\u6279\u91CF\u5E94\u7528\u5B8C\u6210"),await h()}catch(d){console.error("[WorldbookManager] \u6279\u91CF\u5E94\u7528\u5931\u8D25:",d),toastr.error("\u6279\u91CF\u5E94\u7528\u5931\u8D25: "+d)}finally{p.value=!1}}}async function h(){r.value=!0,t.value=null;try{const d=getCharWorldbookNames("current"),b=[];d.primary&&b.push(d.primary),b.push(...d.additional);const m=[];for(const u of b){const G=await getWorldbook(u);m.push({name:u,expanded:!0,entries:G.map(q=>Z(u,q))})}n.value=m,(function(){try{const u=getVariables({type:"character"})||{},G=Te().get(u,"phone_data"),q=[],v=String(G?.user?.name||"").trim();v&&q.push(v);const x=Array.isArray(G?.characters)?G.characters:[];for(const f of x){const D=String(f?.name||"").trim();D&&q.push(D)}o.value=Array.from(new Set(q))}catch{o.value=[]}})()}catch(d){console.error("[WorldbookManager] \u52A0\u8F7D\u5931\u8D25:",d),t.value=String(d||"\u52A0\u8F7D\u5931\u8D25"),n.value=[]}finally{r.value=!1}}return(0,e.onMounted)(()=>{(function(){try{const d=localStorage.getItem(to);if(d===null)return;s.value=d==="true"}catch{}})(),h()}),(d,b)=>((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,null,[(0,e.createElementVNode)("div",KM,[(0,e.createElementVNode)("div",eI,[(0,e.createElementVNode)("div",nI,[(0,e.createElementVNode)("button",{class:"nav-back",onClick:b[0]||(b[0]=m=>d.$emit("back"))},[...b[7]||(b[7]=[(0,e.createElementVNode)("i",{class:"fas fa-chevron-left"},null,-1)])])]),b[9]||(b[9]=(0,e.createElementVNode)("span",{class:"nav-title"},"\u4E16\u754C\u4E66\u7BA1\u7406",-1)),(0,e.createElementVNode)("div",tI,[(0,e.createElementVNode)("button",{class:"nav-text-btn",disabled:r.value,onClick:h},[...b[8]||(b[8]=[(0,e.createElementVNode)("i",{class:"fas fa-sync-alt"},null,-1),(0,e.createElementVNode)("span",null,"\u5237\u65B0",-1)])],8,aI)])]),(0,e.createElementVNode)("div",rI,[(0,e.createElementVNode)("div",oI,[(0,e.createElementVNode)("button",{type:"button",class:"section-title-row",onClick:i},[(0,e.createElementVNode)("div",iI,[b[10]||(b[10]=(0,e.createElementVNode)("span",null,"\u8BF4\u660E",-1)),(0,e.createElementVNode)("span",sI,(0,e.toDisplayString)(s.value?"\u70B9\u51FB\u6536\u8D77":"\u70B9\u51FB\u5C55\u5F00"),1)]),(0,e.createElementVNode)("i",{class:(0,e.normalizeClass)(["fas",s.value?"fa-chevron-up":"fa-chevron-down"])},null,2)]),s.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",lI,[...b[11]||(b[11]=[(0,e.createStaticVNode)('<div class="info-note" data-v-e97ed2dc><i class="fas fa-book" data-v-e97ed2dc></i><span data-v-e97ed2dc>\u81EA\u52A8\u8BFB\u53D6\u5F53\u524D\u89D2\u8272\u5361\u7ED1\u5B9A\u4E16\u754C\u4E66\uFF08\u4E3B\u4E16\u754C\u4E66 + \u9644\u52A0\u4E16\u754C\u4E66\uFF09\uFF0C\u53EF\u6279\u91CF/\u5355\u72EC\u7F16\u8F91\u6761\u76EE\u6807\u9898\u4E2D\u7684\u6807\u7B7E\u4E0E\u53D8\u91CF\u6761\u4EF6\u3002</span></div><div class="help-block" data-v-e97ed2dc><div class="help-subtitle" data-v-e97ed2dc>\u6807\u7B7E\u4F5C\u7528</div><div class="help-tags" data-v-e97ed2dc><div class="tag-example" data-v-e97ed2dc>&lt;\u524D\u7F6E&gt; / &lt;\u540E\u7F6E&gt;</div><div class="tag-example" data-v-e97ed2dc>&lt;\u4EBA\u7269|\u59D3\u540D&gt; / &lt;\u4EBA\u7269|A,B,...&gt;</div><div class="tag-example" data-v-e97ed2dc>&lt;\u9875\u9762|\u9875\u9762\u540D&gt;</div><div class="tag-example" data-v-e97ed2dc>&lt;...|\u53D8\u91CF|\u8303\u56F4&gt;\uFF08\u53EF\u9009\uFF09</div></div><div class="help-text" data-v-e97ed2dc><div class="help-line" data-v-e97ed2dc><span class="help-key" data-v-e97ed2dc>&lt;\u524D\u7F6E&gt;</span>\uFF1A\u653E\u5728\u5BF9\u8BDD\u5386\u53F2\u4E4B\u524D\uFF08\u5E38\u7528\u4E8E\u4E16\u754C\u89C2/\u8BBE\u5B9A\u7C7B\u4FE1\u606F\uFF09\u3002</div><div class="help-line" data-v-e97ed2dc><span class="help-key" data-v-e97ed2dc>&lt;\u540E\u7F6E&gt;</span>\uFF1A\u653E\u5728\u5BF9\u8BDD\u5386\u53F2\u4E4B\u540E\uFF08\u5E38\u7528\u4E8E\u9700\u8981\u66F4\u8D34\u8FD1\u5F53\u524D\u5267\u60C5\u7684\u8865\u5145\u4FE1\u606F\uFF09\u3002</div><div class="help-line" data-v-e97ed2dc><span class="help-key" data-v-e97ed2dc>&lt;\u4EBA\u7269|...&gt;</span>\uFF1A\u53EA\u5728\u8BE5\u4EBA\u7269\u76F8\u5173\u9875\u9762\u751F\u6548\uFF08\u4F8B\u5982\u79C1\u804A/\u52A8\u6001/\u76F4\u64AD\u7B49\uFF09\u3002 \u652F\u6301\u591A\u4EBA\uFF1A<span class="help-key" data-v-e97ed2dc>\u4EBA\u7269\u59D3\u540D\uFF08\u591A\u4E2A\u59D3\u540D\u7528,\u9694\u5F00\uFF09</span>\uFF08\u5206\u9694\u7B26\u652F\u6301 <span class="help-key" data-v-e97ed2dc>,</span>/<span class="help-key" data-v-e97ed2dc>\uFF0C</span>/<span class="help-key" data-v-e97ed2dc>\u3001</span>\uFF09\u3002 </div><div class="help-line" data-v-e97ed2dc><span class="help-key" data-v-e97ed2dc>&lt;\u9875\u9762|...&gt;</span>\uFF1A\u53EA\u5728\u6307\u5B9A\u9875\u9762\u751F\u6548\uFF08\u9875\u9762\u540D\u5EFA\u8BAE\u4ECE\u4E0B\u62C9\u9009\u9879\u4E2D\u9009\uFF09\u3002</div></div></div><div class="help-block" data-v-e97ed2dc><div class="help-subtitle" data-v-e97ed2dc>\u53D8\u91CF\u4E0E\u8303\u56F4\uFF08\u53EF\u9009\uFF09</div><div class="help-text" data-v-e97ed2dc><div class="help-line" data-v-e97ed2dc>\u5F53\u6807\u7B7E\u5F62\u5982 <span class="help-key" data-v-e97ed2dc>&lt;...|\u53D8\u91CF|\u8303\u56F4&gt;</span> \u65F6\uFF0C\u4EC5\u5728\u53D8\u91CF\u6EE1\u8DB3\u8303\u56F4\u6761\u4EF6\u65F6\u624D\u4F1A\u8BFB\u53D6\u8BE5\u6761\u76EE\u3002</div><div class="help-line" data-v-e97ed2dc>\u8303\u56F4\u793A\u4F8B\uFF1A<span class="help-key" data-v-e97ed2dc>0-50</span>\u3001<span class="help-key" data-v-e97ed2dc>&gt;5</span>\u3002</div><div class="help-line" data-v-e97ed2dc>\u53D8\u91CF\u53EF\u4ECE\u201C\u9009\u62E9\u53D8\u91CF\u201D\u6309\u94AE\u6311\u9009\uFF08\u652F\u6301 <span class="help-key" data-v-e97ed2dc>message/chat/character/global</span>\uFF09\u3002</div></div></div><div class="help-block" data-v-e97ed2dc><div class="help-subtitle" data-v-e97ed2dc>\u5DE5\u5177\u7528\u6CD5</div><div class="help-text" data-v-e97ed2dc><div class="help-line" data-v-e97ed2dc>1\uFF09\u70B9\u53F3\u4E0A\u89D2 <span class="help-key" data-v-e97ed2dc>\u5237\u65B0</span> \u91CD\u65B0\u8BFB\u53D6\u4E16\u754C\u4E66\u4E0E\u6761\u76EE\u5217\u8868\u3002</div><div class="help-line" data-v-e97ed2dc>2\uFF09\u53EF\u52FE\u9009\u591A\u6761\u6761\u76EE\u8FDB\u884C <span class="help-key" data-v-e97ed2dc>\u6279\u91CF\u64CD\u4F5C</span>\uFF0C\u6216\u70B9\u51FB\u5355\u6761\u53F3\u4FA7\u94C5\u7B14\u8FDB\u5165\u7F16\u8F91\u3002</div><div class="help-line" data-v-e97ed2dc>3\uFF09\u7F16\u8F91\u540E\u70B9 <span class="help-key" data-v-e97ed2dc>\u4FDD\u5B58</span> \u4F1A\u76F4\u63A5\u5199\u56DE\u4E16\u754C\u4E66\u6761\u76EE\u6807\u9898\uFF08\u4E0D\u4FEE\u6539\u6761\u76EE\u6B63\u6587\uFF09\u3002</div></div></div>',4)])])):(0,e.createCommentVNode)("v-if",!0)]),r.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",cI,[...b[12]||(b[12]=[(0,e.createElementVNode)("i",{class:"fas fa-spinner fa-spin"},null,-1),(0,e.createElementVNode)("span",null,"\u52A0\u8F7D\u4E2D...",-1)])])):t.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",AI,[b[13]||(b[13]=(0,e.createElementVNode)("i",{class:"fas fa-exclamation-triangle"},null,-1)),(0,e.createElementVNode)("span",null,(0,e.toDisplayString)(t.value),1),(0,e.createElementVNode)("button",{class:"retry-btn",onClick:h},"\u91CD\u8BD5")])):n.value.length===0?((0,e.openBlock)(),(0,e.createElementBlock)("div",dI,[...b[14]||(b[14]=[(0,e.createElementVNode)("div",{class:"empty-icon"},[(0,e.createElementVNode)("i",{class:"fas fa-book"})],-1),(0,e.createElementVNode)("div",{class:"empty-title"},"\u672A\u7ED1\u5B9A\u4E16\u754C\u4E66",-1),(0,e.createElementVNode)("div",{class:"empty-desc"},"\u8BF7\u5728\u89D2\u8272\u5361\u4E2D\u7ED1\u5B9A\u4E16\u754C\u4E66\u540E\u518D\u4F7F\u7528",-1)])])):((0,e.openBlock)(),(0,e.createElementBlock)("div",pI,[c.value.length>0?((0,e.openBlock)(),(0,e.createElementBlock)("div",CI,[(0,e.createElementVNode)("div",mI,[(0,e.createElementVNode)("div",gI,[b[15]||(b[15]=(0,e.createElementVNode)("i",{class:"fas fa-layer-group"},null,-1)),b[16]||(b[16]=(0,e.createElementVNode)("span",null,"\u6279\u91CF\u64CD\u4F5C",-1)),(0,e.createElementVNode)("span",uI,(0,e.toDisplayString)(c.value.length)+" \u6761",1)]),(0,e.createElementVNode)("button",{class:"batch-clear",title:"\u6E05\u7A7A\u9009\u62E9",onClick:P},[...b[17]||(b[17]=[(0,e.createElementVNode)("i",{class:"fas fa-times"},null,-1)])])]),(0,e.createElementVNode)("div",fI,[(0,e.createElementVNode)("div",bI,[b[19]||(b[19]=(0,e.createElementVNode)("span",{class:"batch-label"},"\u6807\u7B7E",-1)),(0,e.withDirectives)((0,e.createElementVNode)("select",{"onUpdate:modelValue":b[1]||(b[1]=m=>A.tagTypeMode=m),class:"batch-select"},[...b[18]||(b[18]=[(0,e.createStaticVNode)('<option value="keep" data-v-e97ed2dc>\u4FDD\u6301</option><option value="remove" data-v-e97ed2dc>\u79FB\u9664</option><option value="before" data-v-e97ed2dc>\u524D\u7F6E</option><option value="after" data-v-e97ed2dc>\u540E\u7F6E</option><option value="character" data-v-e97ed2dc>\u4EBA\u7269</option><option value="page" data-v-e97ed2dc>\u9875\u9762</option>',6)])],512),[[e.vModelSelect,A.tagTypeMode]])]),A.tagTypeMode==="character"?((0,e.openBlock)(),(0,e.createElementBlock)("div",vI,[b[20]||(b[20]=(0,e.createElementVNode)("span",{class:"batch-label"},"\u4EBA\u7269",-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{"onUpdate:modelValue":b[2]||(b[2]=m=>A.characterNamesText=m),class:"batch-input",placeholder:"\u4EBA\u7269\u59D3\u540D\uFF08\u591A\u4E2A\u59D3\u540D\u7528,\u9694\u5F00\uFF09"},null,512),[[e.vModelText,A.characterNamesText]])])):(0,e.createCommentVNode)("v-if",!0),A.tagTypeMode==="character"&&o.value.length>0?((0,e.openBlock)(),(0,e.createElementBlock)("div",xI,[(0,e.createElementVNode)("div",hI,[((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(o.value,m=>((0,e.openBlock)(),(0,e.createElementBlock)("button",{key:m,type:"button",class:(0,e.normalizeClass)(["quick-tag",{selected:se(m)}]),onClick:u=>(function(G){const q=w(A.characterNamesText);q.includes(G)?A.characterNamesText=q.filter(v=>v!==G).join(","):A.characterNamesText=q.length>0?`${q.join(",")},${G}`:G})(m)},(0,e.toDisplayString)(m),11,BI))),128))])])):(0,e.createCommentVNode)("v-if",!0),A.tagTypeMode==="page"?((0,e.openBlock)(),(0,e.createElementBlock)("div",yI,[b[22]||(b[22]=(0,e.createElementVNode)("span",{class:"batch-label"},"\u9875\u9762",-1)),(0,e.withDirectives)((0,e.createElementVNode)("select",{"onUpdate:modelValue":b[3]||(b[3]=m=>A.pageName=m),class:"batch-select"},[b[21]||(b[21]=(0,e.createElementVNode)("option",{value:""},"\u8BF7\u9009\u62E9",-1)),((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(l.value,m=>((0,e.openBlock)(),(0,e.createElementBlock)("option",{key:m,value:m},(0,e.toDisplayString)(m),9,kI))),128))],512),[[e.vModelSelect,A.pageName]])])):(0,e.createCommentVNode)("v-if",!0),(0,e.createElementVNode)("div",EI,[b[26]||(b[26]=(0,e.createElementVNode)("span",{class:"batch-label"},"\u53D8\u91CF",-1)),(0,e.createElementVNode)("div",wI,[(0,e.createElementVNode)("button",{class:"binding-btn",onClick:R},[...b[23]||(b[23]=[(0,e.createElementVNode)("i",{class:"fas fa-list"},null,-1)])]),(0,e.createElementVNode)("button",{class:"binding-danger",title:"\u6E05\u7A7A",onClick:B},[...b[24]||(b[24]=[(0,e.createElementVNode)("i",{class:"fas fa-trash"},null,-1)])]),(0,e.createElementVNode)("div",{class:(0,e.normalizeClass)(["binding-path",{empty:A.variableMode==="keep"}])},[A.variableMode==="keep"?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{key:0},[(0,e.createTextVNode)("\u4FDD\u6301")],64)):A.variableMode==="clear"?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{key:1},[(0,e.createTextVNode)("\u6E05\u7A7A")],64)):((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{key:2},[(0,e.createTextVNode)((0,e.toDisplayString)(O(A.variableBinding)),1)],64))],2),A.variableMode!=="keep"?((0,e.openBlock)(),(0,e.createElementBlock)("button",{key:0,class:"binding-clear",title:"\u91CD\u7F6E",onClick:M},[...b[25]||(b[25]=[(0,e.createElementVNode)("i",{class:"fas fa-undo"},null,-1)])])):(0,e.createCommentVNode)("v-if",!0)])]),(0,e.createElementVNode)("div",FI,[b[27]||(b[27]=(0,e.createElementVNode)("span",{class:"batch-label"},"\u8303\u56F4",-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{"onUpdate:modelValue":b[4]||(b[4]=m=>A.range=m),class:"batch-input range-input",placeholder:"0-50\u3001>5"},null,512),[[e.vModelText,A.range]]),(0,e.createElementVNode)("button",{class:"range-btn",onClick:T},"\u6E05\u7A7A"),A.rangeMode!=="keep"?((0,e.openBlock)(),(0,e.createElementBlock)("button",{key:0,class:"range-btn",onClick:N},"\u91CD\u7F6E")):(0,e.createCommentVNode)("v-if",!0)])]),(0,e.createElementVNode)("button",{class:"batch-apply",disabled:p.value,onClick:U},[(0,e.createElementVNode)("i",{class:(0,e.normalizeClass)(["fas",p.value?"fa-spinner fa-spin":"fa-check"])},null,2),(0,e.createElementVNode)("span",null,(0,e.toDisplayString)(p.value?"\u5E94\u7528\u4E2D...":"\u5E94\u7528"),1)],8,NI)])):(0,e.createCommentVNode)("v-if",!0),(0,e.createElementVNode)("div",VI,[((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(n.value,m=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{key:m.name,class:"worldbook-card"},[(0,e.createElementVNode)("div",{class:"worldbook-header",onClick:u=>m.expanded=!m.expanded},[(0,e.createElementVNode)("div",SI,[b[28]||(b[28]=(0,e.createElementVNode)("i",{class:"fas fa-book-open"},null,-1)),(0,e.createElementVNode)("span",zI,(0,e.toDisplayString)(m.name),1),(0,e.createElementVNode)("span",MI,(0,e.toDisplayString)(m.entries.length)+" \u6761",1)]),(0,e.createElementVNode)("div",{class:"worldbook-actions",onClick:b[5]||(b[5]=(0,e.withModifiers)(()=>{},["stop"]))},[(0,e.createElementVNode)("button",{class:"mini-btn",onClick:u=>(function(G){for(const q of G.entries)q.selected=!0})(m)},"\u5168\u9009",8,II),(0,e.createElementVNode)("button",{class:"mini-btn",onClick:u=>(function(G){for(const q of G.entries)q.selected=!1})(m)},"\u6E05\u7A7A",8,TI),(0,e.createElementVNode)("i",{class:(0,e.normalizeClass)([["fas",m.expanded?"fa-chevron-up":"fa-chevron-down"],"worldbook-toggle"])},null,2)])],8,DI),(0,e.withDirectives)((0,e.createElementVNode)("div",jI,[((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(m.entries,u=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{key:u.uid,class:(0,e.normalizeClass)(["entry-card",{editing:u.editing}])},[(0,e.createElementVNode)("div",YI,[(0,e.createElementVNode)("label",GI,[(0,e.withDirectives)((0,e.createElementVNode)("input",{"onUpdate:modelValue":G=>u.selected=G,type:"checkbox"},null,8,UI),[[e.vModelCheckbox,u.selected]]),b[29]||(b[29]=(0,e.createElementVNode)("span",{class:"checkmark"},null,-1))]),(0,e.createElementVNode)("div",WI,[(0,e.createElementVNode)("div",PI,[(0,e.createElementVNode)("span",qI,(0,e.toDisplayString)(K(u)),1)]),(0,e.createElementVNode)("div",_I,[u.enabled?((0,e.openBlock)(),(0,e.createElementBlock)("span",$I,"\u542F\u7528")):((0,e.openBlock)(),(0,e.createElementBlock)("span",LI,"\u7981\u7528")),(0,e.createElementVNode)("span",RI,(0,e.toDisplayString)(te(u)),1),(0,e.createElementVNode)("span",OI,(0,e.toDisplayString)(X(u)),1)]),(0,e.createElementVNode)("div",{class:(0,e.normalizeClass)(["entry-tag",{empty:!oe(u)}]),title:oe(u)||"\u65E0\u6807\u7B7E"},(0,e.toDisplayString)(oe(u)||"\u65E0\u6807\u7B7E"),11,XI)]),(0,e.createElementVNode)("div",QI,[u.editing?((0,e.openBlock)(),(0,e.createElementBlock)("button",{key:1,class:"entry-btn entry-btn-secondary entry-btn-icon",title:"\u53D6\u6D88",disabled:u.saving,onClick:G=>(function(q){q.editing=!1})(u)},[...b[31]||(b[31]=[(0,e.createElementVNode)("i",{class:"fas fa-times"},null,-1)])],8,HI)):((0,e.openBlock)(),(0,e.createElementBlock)("button",{key:0,class:"entry-btn entry-btn-icon",title:"\u7F16\u8F91",onClick:G=>(function(q){q.draft={tagType:q.tagType,characterNamesText:q.characterNamesText,pageName:q.pageName,variableBinding:q.variableBinding,range:q.range},q.editing=!0})(u)},[...b[30]||(b[30]=[(0,e.createElementVNode)("i",{class:"fas fa-edit"},null,-1)])],8,ZI))])]),u.editing?((0,e.openBlock)(),(0,e.createElementBlock)("div",JI,[(0,e.createElementVNode)("div",KI,[(0,e.createElementVNode)("div",eT,[b[33]||(b[33]=(0,e.createElementVNode)("span",{class:"editor-label"},"\u6807\u7B7E",-1)),(0,e.withDirectives)((0,e.createElementVNode)("select",{"onUpdate:modelValue":G=>u.draft.tagType=G,class:"editor-select"},[...b[32]||(b[32]=[(0,e.createStaticVNode)('<option value="none" data-v-e97ed2dc>\u65E0</option><option value="before" data-v-e97ed2dc>\u524D\u7F6E</option><option value="after" data-v-e97ed2dc>\u540E\u7F6E</option><option value="character" data-v-e97ed2dc>\u4EBA\u7269</option><option value="page" data-v-e97ed2dc>\u9875\u9762</option>',5)])],8,nT),[[e.vModelSelect,u.draft.tagType]])]),u.draft.tagType==="character"?((0,e.openBlock)(),(0,e.createElementBlock)("div",tT,[b[34]||(b[34]=(0,e.createElementVNode)("span",{class:"editor-label"},"\u4EBA\u7269",-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{"onUpdate:modelValue":G=>u.draft.characterNamesText=G,class:"editor-input",placeholder:"\u4EBA\u7269\u59D3\u540D\uFF08\u591A\u4E2A\u59D3\u540D\u7528,\u9694\u5F00\uFF09"},null,8,aT),[[e.vModelText,u.draft.characterNamesText]])])):(0,e.createCommentVNode)("v-if",!0),u.draft.tagType==="character"&&o.value.length>0?((0,e.openBlock)(),(0,e.createElementBlock)("div",rT,[(0,e.createElementVNode)("div",oT,[((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(o.value,G=>((0,e.openBlock)(),(0,e.createElementBlock)("button",{key:G,type:"button",class:(0,e.normalizeClass)(["quick-tag",{selected:H(u,G)}]),onClick:q=>(function(v,x){const f=w(v.draft.characterNamesText);f.includes(x)?v.draft.characterNamesText=f.filter(D=>D!==x).join(","):v.draft.characterNamesText=f.length>0?`${f.join(",")},${x}`:x})(u,G)},(0,e.toDisplayString)(G),11,iT))),128))])])):(0,e.createCommentVNode)("v-if",!0),u.draft.tagType==="page"?((0,e.openBlock)(),(0,e.createElementBlock)("div",sT,[b[36]||(b[36]=(0,e.createElementVNode)("span",{class:"editor-label"},"\u9875\u9762",-1)),(0,e.withDirectives)((0,e.createElementVNode)("select",{"onUpdate:modelValue":G=>u.draft.pageName=G,class:"editor-select"},[b[35]||(b[35]=(0,e.createElementVNode)("option",{value:""},"\u8BF7\u9009\u62E9",-1)),((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(l.value,G=>((0,e.openBlock)(),(0,e.createElementBlock)("option",{key:G,value:G},(0,e.toDisplayString)(G),9,cT))),128))],8,lT),[[e.vModelSelect,u.draft.pageName]])])):(0,e.createCommentVNode)("v-if",!0),(0,e.createElementVNode)("div",AT,[b[39]||(b[39]=(0,e.createElementVNode)("span",{class:"editor-label"},"\u53D8\u91CF",-1)),(0,e.createElementVNode)("div",dT,[(0,e.createElementVNode)("button",{class:"binding-btn",onClick:G=>(function(q){$.value={mode:"entry",worldbookName:q.worldbookName,uid:q.uid},E.value=q.draft.variableBinding?.type||"message",C.value=!0})(u)},[...b[37]||(b[37]=[(0,e.createElementVNode)("i",{class:"fas fa-list"},null,-1)])],8,pT),(0,e.createElementVNode)("div",{class:(0,e.normalizeClass)(["binding-path",{empty:!u.draft.variableBinding}])},(0,e.toDisplayString)(u.draft.variableBinding?O(u.draft.variableBinding):"\u672A\u7ED1\u5B9A"),3),u.draft.variableBinding?((0,e.openBlock)(),(0,e.createElementBlock)("button",{key:0,class:"binding-clear",title:"\u6E05\u9664",onClick:G=>(function(q){q.draft.variableBinding=null,q.draft.range=""})(u)},[...b[38]||(b[38]=[(0,e.createElementVNode)("i",{class:"fas fa-times"},null,-1)])],8,CT)):(0,e.createCommentVNode)("v-if",!0)])]),(0,e.createElementVNode)("div",mT,[b[40]||(b[40]=(0,e.createElementVNode)("span",{class:"editor-label"},"\u8303\u56F4",-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{"onUpdate:modelValue":G=>u.draft.range=G,class:"editor-input",placeholder:"0-50\u3001>5"},null,8,gT),[[e.vModelText,u.draft.range]])])]),(0,e.createElementVNode)("button",{class:"entry-save",disabled:u.saving,onClick:G=>(async function(q){const v=ce(q.name,q.draft);if(v!==null){q.saving=!0;try{await updateWorldbookWith(q.worldbookName,x=>x.map(f=>f.uid!==q.uid?f:{...f,name:v})),toastr.success("\u5DF2\u4FDD\u5B58"),await h()}catch(x){console.error("[WorldbookManager] \u4FDD\u5B58\u5931\u8D25:",x),toastr.error("\u4FDD\u5B58\u5931\u8D25: "+x)}finally{q.saving=!1}}})(u)},[(0,e.createElementVNode)("i",{class:(0,e.normalizeClass)(["fas",u.saving?"fa-spinner fa-spin":"fa-save"])},null,2),(0,e.createElementVNode)("span",null,(0,e.toDisplayString)(u.saving?"\u4FDD\u5B58\u4E2D...":"\u4FDD\u5B58"),1)],8,uT)])):(0,e.createCommentVNode)("v-if",!0)],2))),128))],512),[[e.vShow,m.expanded]])]))),128))])]))])]),(0,e.createVNode)(Ba,{modelValue:C.value,"onUpdate:modelValue":b[6]||(b[6]=m=>C.value=m),title:"\u9009\u62E9\u53D8\u91CF","allowed-types":["message","chat","character","global"],"initial-type":E.value,onSelect:y},null,8,["modelValue","initial-type"])],64))}});Fe(5136);const bT=(0,Ye.A)(fT,[["__scopeId","data-v-e97ed2dc"]]);function vT(){const a=(0,e.ref)(!1),r=(0,e.ref)([]),t=(0,e.ref)(!1),n=(0,e.ref)(""),o=(0,e.ref)(!1);let s=null,i=0;const l=()=>{s&&(s.abort(),s=null)},c=(0,e.ref)(!1),A=async($,O)=>{const w=new AbortController,S=()=>w.abort();let Z=null;try{O&&(O.aborted?w.abort():O.addEventListener("abort",S,{once:!0})),Z=setTimeout(()=>w.abort(),8e3);const te=await fetch($,{signal:w.signal});if(!te.ok)throw new Error("Network response was not ok");return await te.json()}catch(te){return te instanceof DOMException&&te.name==="AbortError"||console.error("HTTP\u8BF7\u6C42\u5931\u8D25:",te),null}finally{Z&&clearTimeout(Z),O?.removeEventListener?.("abort",S)}},p=($,O)=>new Promise(w=>{if(O?.aborted)return void w(!1);const S=new Audio;S.preload="metadata";let Z=null;const te=K=>{Z&&clearTimeout(Z),O?.removeEventListener?.("abort",X),S.src="",S.load(),w(K)},X=()=>te(!1);O?.addEventListener?.("abort",X,{once:!0}),Z=setTimeout(()=>te(!1),3e3),S.onloadedmetadata=()=>{te(!0)},S.onerror=()=>{te(!1)},S.src=$,S.load()}),C=async($,O)=>{const w=[];try{const S=`https://api.vkeys.cn/v2/music/netease?word=${encodeURIComponent($)}`,Z=await A(S,O);if(!Z?.data?.length)return w;for(const te of Z.data.slice(0,5)){if(O?.aborted)break;if(te.id){try{const X=`https://api.vkeys.cn/v2/music/netease?id=${te.id}`,K=await A(X,O);K?.data?.url&&await p(K.data.url,O)&&w.push({title:te.song||te.name||te.title||"\u672A\u77E5\u6B4C\u66F2",artist:te.singer||te.artist||"\u672A\u77E5\u6B4C\u624B",url:K.data.url,cover:te.cover||"",source:"\u7F51\u6613\u4E91"})}catch(X){console.warn("\u83B7\u53D6\u7F51\u6613\u4E91\u97F3\u6E90\u5931\u8D25:",X)}if(w.length>=3)break}}}catch(S){console.error("\u7F51\u6613\u4E91\u641C\u7D22\u5931\u8D25:",S)}return w},E=async($,O)=>{const w=[];try{const S=$.replace(/\s/g,""),Z=`https://api.vkeys.cn/v2/music/tencent?word=${encodeURIComponent(S)}`,te=await A(Z,O);if(!te?.data?.length)return w;let X="";const K=[],oe=new Set,le=new Map;for(const ce of te.data.slice(0,20)){if(O?.aborted)break;if(!X&&ce.cover&&(X=ce.cover),ce.id){const H=String(ce.id);oe.has(H)||(oe.add(H),K.push(H),le.set(H,ce))}if(ce.grp){for(const H of ce.grp.slice(0,5))if(H.id){const se=String(H.id);oe.has(se)||(oe.add(se),K.push(se),le.set(se,H))}}}for(const ce of K.slice(0,5)){if(O?.aborted)break;try{const H=`https://api.vkeys.cn/v2/music/tencent?id=${ce}`,se=await A(H,O);if(!se?.data?.url)continue;if(await p(se.data.url,O)){const R=le.get(ce)||te.data[0];w.push({title:R?.song||R?.name||R?.title||"\u672A\u77E5\u6B4C\u66F2",artist:R?.singer||R?.artist||"\u672A\u77E5\u6B4C\u624B",url:se.data.url,cover:R?.cover||X||"",source:"QQ\u97F3\u4E50"})}}catch(H){console.warn("\u83B7\u53D6QQ\u97F3\u6E90\u5931\u8D25:",H)}if(w.length>=3)break}}catch(S){console.error("QQ\u97F3\u4E50\u641C\u7D22\u5931\u8D25:",S)}return w};return{showMusicSearch:a,musicSearchResults:r,isMusicSearching:t,musicSearchError:n,hasMusicSearched:o,showMusicUrlModal:c,openMusicSearchPanel:()=>{a.value=!0,r.value=[],n.value="",o.value=!1,l()},openMusicUrlModal:()=>{c.value=!0},handleMusicSearch:async $=>{if(!$||t.value)return;l(),i+=1;const O=i;s=new AbortController,t.value=!0,n.value="",r.value=[],o.value=!0;try{const w=await C($,s.signal);if(O!==i)return;r.value=[...w];const S=await E($,s.signal);if(O!==i)return;r.value=[...r.value,...S],r.value.length===0&&(n.value="")}catch(w){w instanceof DOMException&&w.name==="AbortError"||(console.error("\u641C\u7D22\u5931\u8D25:",w),n.value="\u641C\u7D22\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5")}finally{O===i&&(t.value=!1,s=null)}},httpGet:A,checkAudioAvailability:p,searchNetease:C,searchQQ:E}}const xT={class:"settings-container"},hT=(0,e.defineComponent)({__name:"index",setup(a){const r=(0,e.ref)(null),t=(0,e.ref)(null),n=(0,e.ref)(-1),o=(0,e.ref)(-1),s=((0,e.ref)(!1),(0,e.ref)(null),()=>{pe.settingsTargetView&&(r.value=pe.settingsTargetView,pe.settingsTargetView=null)});(0,e.watch)(()=>pe.activeApp,W=>{W==="settings"&&s()}),(0,e.watch)(()=>pe.settingsTargetView,W=>{W&&pe.activeApp==="settings"&&s()});const i=(0,e.ref)(!1),l=(0,e.ref)("avatar"),c=(0,e.ref)(null),A=(W,L)=>{l.value=W,c.value=L,i.value=!0},p=W=>{c.value&&c.value(W),c.value=null},C=(0,e.ref)(!1),E=(0,e.ref)("avatar"),$=W=>{E.value=W,C.value=!0},O=W=>{E.value==="avatar"?I(W):be(W)},w=(0,e.ref)(!1),S=(0,e.ref)(null),Z=W=>{S.value=W,w.value=!0},te=W=>{S.value&&S.value(W),S.value=null},{loadApiConfig:X,primaryShowModelDropdown:K,secondaryShowModelDropdown:oe}=yr(),{showMusicSearch:le,musicSearchResults:ce,isMusicSearching:H,musicSearchError:se,hasMusicSearched:R,showMusicUrlModal:y,openMusicSearchPanel:M,openMusicUrlModal:B,handleMusicSearch:T}=vT(),{defaultBaseInfo:N,defaultMusicData:P,loadPhoneDataFromChat:U,savePhoneDataToChat:h,phoneData:d,baseInfo:b,musicData:m,editableData:u,isNewCharacter:G,isNewGroup:q,initPhoneData:v,initEditableData:x,saveEditableData:f}=(function(){const W={user:{id:"user",name:"\u7528\u6237",nickname:"",avatar:"",email:"",bio:"",state:"\u5728\u7EBF"},characters:[],groups:[],randomAvatars:[],backgrounds:[],map:{name:"",districts:[]}},L={songs:[]},k=()=>{try{const ze=getVariables({type:"character"}),ue=_.get(ze,"phone_data");if(ue&&ue.user&&ue.characters)return ue}catch(ze){console.warn("\u65E0\u6CD5\u4ECE\u89D2\u8272\u53D8\u91CF\u52A0\u8F7D\u624B\u673A\u6570\u636E:",ze)}return null},ee=ze=>{try{insertOrAssignVariables({phone_data:ze},{type:"character"})}catch(ue){console.error("\u4FDD\u5B58\u624B\u673A\u6570\u636E\u5230\u89D2\u8272\u53D8\u91CF\u5931\u8D25:",ue)}},ie=(0,e.ref)(null),V=(0,e.computed)(()=>ie.value?{user:ie.value.user,characters:ie.value.characters,randomAvatars:ie.value.randomAvatars,backgrounds:ie.value.backgrounds,map:ie.value.map}:W),Ae=(0,e.computed)(()=>ie.value&&ie.value.music?{songs:ie.value.music}:L),ye=(0,e.ref)(null),xe=(0,e.ref)(!1),ke=(0,e.ref)(!1);return{defaultBaseInfo:W,defaultMusicData:L,loadPhoneDataFromChat:k,savePhoneDataToChat:ee,phoneData:ie,baseInfo:V,musicData:Ae,editableData:ye,isNewCharacter:xe,isNewGroup:ke,initPhoneData:()=>{const ze=k();ze?(ie.value=ze,console.info("\u4ECE\u804A\u5929\u53D8\u91CF\u52A0\u8F7D\u624B\u673A\u6570\u636E\u6210\u529F")):console.info("\u4F7F\u7528YAML\u9ED8\u8BA4\u6570\u636E")},initEditableData:()=>{ie.value?(ye.value=JSON.parse(JSON.stringify(ie.value)),ye.value.groups||(ye.value.groups=[])):ye.value={user:JSON.parse(JSON.stringify(W.user)),characters:JSON.parse(JSON.stringify(W.characters)),groups:[],randomAvatars:[...W.randomAvatars],backgrounds:[...W.backgrounds],music:L.songs.map(ze=>({...ze})),map:JSON.parse(JSON.stringify(W.map))}},saveEditableData:(ze=!1)=>{ye.value&&(ye.value._exportMeta={version:"1.0",exportedAt:Date.now(),source:"phone_settings_edit"},ie.value=JSON.parse(JSON.stringify(ye.value)),ee(ye.value),ye.value.user?.font!==void 0&&(Xt(ye.value.user.font||""),In("saveEditableData.updateUserFont",{font:ye.value.user.font||""})),xe.value=!1,ke.value=!1,ze&&Ie.success("\u6570\u636E\u4FDD\u5B58\u6210\u529F\uFF01"))}}})(),D=()=>{const W={user:{id:b.value.user.id,name:b.value.user.name,nickname:b.value.user.nickname,avatar:b.value.user.avatar,email:b.value.user.email,bio:b.value.user.bio,state:b.value.user.state,phoneBg:b.value.user.phoneBg,chatListBg:b.value.user.chatListBg,font:b.value.user.font||""},characters:b.value.characters.map(V=>({id:V.id,name:V.name,avatar:V.avatar,nickname:V.nickname,email:V.email,chatBg:V.chatBg,dynamicBg:V.dynamicBg,onlineStyle:V.onlineStyle||""})),randomAvatars:b.value.randomAvatars,backgrounds:b.value.backgrounds,music:m.value.songs.map(V=>({url:V.url,artist:V.artist,title:V.title})),map:{name:b.value.map.name,districts:b.value.map.districts.map(V=>({position:V.position,name:V.name,icon:V.icon,subLocations:V.subLocations?.map(Ae=>({position:Ae.position,name:Ae.name,icon:Ae.icon}))||[]}))},groups:(u.value?.groups||[]).map(V=>({id:V.id,name:V.name,avatar:V.avatar,mainMembers:V.mainMembers||[],otherMembers:V.otherMembers||"",description:V.description||"",chatBg:V.chatBg})),fonts:(u.value?.fonts||[]).map(V=>({name:V.name,url:V.url})),_exportMeta:{version:"1.0",exportedAt:Date.now(),source:"phone_settings"}},L=new Blob([JSON.stringify(W,null,2)],{type:"application/json"}),k=URL.createObjectURL(L),ee=an(),ie=ee.createElement("a");ie.href=k,ie.download=`phone_data_${new Date().toISOString().slice(0,10)}.json`,ee.body.appendChild(ie),ie.click(),ee.body.removeChild(ie),URL.revokeObjectURL(k),Ie.success("\u6570\u636E\u5BFC\u51FA\u6210\u529F\uFF01")},Y=()=>{window.location.reload()},j=()=>{const W=an(),L=W.createElement("input");L.type="file",L.accept=".json",L.style.display="none",W.body.appendChild(L),L.onchange=async k=>{const ee=k.target.files?.[0];if(ee)try{const ie=await ee.text(),V=JSON.parse(ie);if(!V.user||!V.characters||!Array.isArray(V.characters))throw new Error("\u65E0\u6548\u7684\u6570\u636E\u683C\u5F0F\uFF1A\u7F3A\u5C11\u5FC5\u8981\u7684 user \u6216 characters \u5B57\u6BB5");const Ae={user:V.user,characters:V.characters,groups:V.groups||[],randomAvatars:V.randomAvatars||[],backgrounds:V.backgrounds||[],music:V.music||[],map:V.map||{name:"\u672A\u77E5",districts:[]},fonts:V.fonts||[],_exportMeta:{version:V._exportMeta?.version||"1.0",exportedAt:Date.now(),source:"import"}};h(Ae);try{const ye=an(),xe=(()=>{try{return typeof getScriptId=="function"?String(getScriptId()??""):""}catch{return""}})()||"default";ye.querySelectorAll(`link[data-phone-font-script="${xe}"]`).forEach(ke=>ke.remove()),document.querySelectorAll("link[data-phone-font]").forEach(ke=>ke.remove()),(Ae.fonts||[]).forEach(ke=>{if(!ke.url)return;const ze=ye.createElement("link");ze.rel="stylesheet",ze.href=ke.url,ze.setAttribute("data-phone-font",ke.name),ze.setAttribute("data-phone-font-script",xe),ye.head.appendChild(ze)})}catch(ye){console.warn("[Font] \u5BFC\u5165\u540E\u52A0\u8F7D\u5B57\u4F53 CSS \u5931\u8D25:",ye)}d.value=Ae,x(),Ie.success(`\u6570\u636E\u5BFC\u5165\u6210\u529F\uFF01
- ${Ae.characters.length} \u4E2A\u89D2\u8272
- ${Ae.groups.length} \u4E2A\u7FA4\u804A
- ${Ae.randomAvatars.length} \u5F20\u5934\u50CF
- ${Ae.backgrounds.length} \u5F20\u80CC\u666F
- ${Ae.music.length} \u9996\u97F3\u4E50
- ${(Ae.fonts||[]).length} \u4E2A\u5B57\u4F53`)}catch(ie){Ie.error(`\u5BFC\u5165\u5931\u8D25: ${ie instanceof Error?ie.message:"\u672A\u77E5\u9519\u8BEF"}`)}finally{L.remove()}else L.remove()},L.click()},g=W=>{n.value=W,u.value&&(t.value=u.value.characters[W]),r.value="characterDetail"},F=()=>{if(!u.value)return;const W=String(Date.now()),L={id:W,name:"\u65B0\u89D2\u8272",nickname:"\u6635\u79F0",avatar:u.value.randomAvatars[0]||"https://via.placeholder.com/100",email:`character${W}@example.com`,chatBg:u.value.backgrounds[0]||"https://via.placeholder.com/400x300",dynamicBg:u.value.backgrounds[0]||"https://via.placeholder.com/400x300",onlineStyle:""};u.value.characters.push(L),G.value=!0,g(u.value.characters.length-1)},J=(W,L)=>{if(!u.value||n.value<0)return;const k=u.value.characters[n.value];k&&(k[W]=L)},re=()=>{if(!u.value)return;u.value.groups||(u.value.groups=[]);const W={id:String(Date.now()),name:"\u65B0\u7FA4\u804A",avatar:u.value.randomAvatars[0]||"https://via.placeholder.com/100",mainMembers:[],otherMembers:"",description:"",chatBg:u.value.backgrounds[0]||"https://via.placeholder.com/400x300"};u.value.groups.push(W),q.value=!0,Ce(u.value.groups.length-1)},Ce=W=>{o.value=W,r.value="groupDetail"},Ee=()=>{G.value&&u.value&&(u.value.characters.pop(),G.value=!1),r.value="characters",n.value=-1},fe=()=>{q.value&&u.value&&(u.value.groups.pop(),q.value=!1),r.value="characters",o.value=-1},ne=(W,L)=>{if(!u.value||o.value<0)return;const k=u.value.groups[o.value];k&&(k[W]=L)},I=W=>{u.value&&u.value.randomAvatars.push(W)},Q=W=>{u.value&&u.value.randomAvatars.splice(W,1)},be=W=>{u.value&&u.value.backgrounds.push(W)},Se=W=>{u.value&&u.value.backgrounds.splice(W,1)},Be=W=>{u.value&&u.value.randomAvatars.push(...W)},ge=W=>{u.value&&u.value.backgrounds.push(...W)},ve=W=>{u.value&&u.value.music.push({url:W.url,title:W.title,artist:W.artist})},Ve=W=>{u.value&&(u.value.music.push({url:W.url,title:W.title,artist:W.artist}),Ie.success(`\u5DF2\u6DFB\u52A0\uFF1A${W.title}`))},ae=W=>{(W.composedPath?.()??[]).some(L=>L?.closest?.(".model-selector"))||(K.value=!1,oe.value=!1)};return(0,e.onMounted)(()=>{v(),x(),X(),an().addEventListener("click",ae)}),(0,e.onUnmounted)(()=>{an().removeEventListener("click",ae)}),(W,L)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",xT,[(0,e.createCommentVNode)(" \u4E3B\u83DC\u5355\u9875\u9762 "),r.value?r.value==="user"?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{key:1},[(0,e.createCommentVNode)(" \u7528\u6237\u6570\u636E\u8BE6\u60C5 "),(0,e.createVNode)(Q4,{"editable-data":(0,e.unref)(u),onBack:L[1]||(L[1]=k=>r.value=null),onSave:L[2]||(L[2]=k=>(0,e.unref)(f)(!0)),onOpenImagePicker:A},null,8,["editable-data"])],2112)):r.value==="characters"?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{key:2},[(0,e.createCommentVNode)(" \u89D2\u8272\u6570\u636E\u5217\u8868 "),(0,e.createVNode)(f8,{"editable-data":(0,e.unref)(u),onBack:L[3]||(L[3]=k=>r.value=null),onSelectCharacter:g,onSelectGroup:Ce,onAddCharacter:F,onAddGroup:re},null,8,["editable-data"])],2112)):r.value==="characterDetail"&&(0,e.unref)(u)&&n.value>=0?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{key:3},[(0,e.createCommentVNode)(" \u89D2\u8272\u8BE6\u60C5\u9875\u9762 "),(0,e.createVNode)(P8,{character:(0,e.unref)(u).characters[n.value],onBack:Ee,onSave:L[4]||(L[4]=k=>(0,e.unref)(f)(!0)),onDelete:L[5]||(L[5]=k=>(async ee=>{u.value&&await Ie.confirm("\u786E\u5B9A\u8981\u5220\u9664\u8FD9\u4E2A\u89D2\u8272\u5417\uFF1F")&&(u.value.characters.splice(ee,1),r.value="characters",n.value=-1,f())})(n.value)),onUpdateField:J,onOpenImagePicker:A},null,8,["character"])],2112)):r.value==="groupDetail"&&(0,e.unref)(u)&&o.value>=0?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{key:4},[(0,e.createCommentVNode)(" \u7FA4\u804A\u8BE6\u60C5\u9875\u9762 "),(0,e.createVNode)(g3,{group:(0,e.unref)(u).groups[o.value],user:(0,e.unref)(u).user,characters:(0,e.unref)(u).characters,onBack:fe,onSave:L[6]||(L[6]=k=>(0,e.unref)(f)(!0)),onDelete:L[7]||(L[7]=k=>(async ee=>{u.value&&await Ie.confirm("\u786E\u5B9A\u8981\u5220\u9664\u8FD9\u4E2A\u7FA4\u804A\u5417\uFF1F")&&(u.value.groups.splice(ee,1),r.value="characters",o.value=-1,f())})(o.value)),onUpdateField:ne,onToggleMember:L[8]||(L[8]=k=>((ee,ie)=>{if(!u.value||!u.value.groups[ee])return;const V=u.value.groups[ee];V.mainMembers||(V.mainMembers=[]);const Ae=String(ie||"").trim();if(!Ae)return;const ye=String(u.value.user?.name||SillyTavern?.name1||"").trim(),xe=V.mainMembers.indexOf(Ae);if(xe>=0?V.mainMembers.splice(xe,1):ye&&Ae===ye?V.mainMembers.unshift(Ae):V.mainMembers.push(Ae),ye){const ke=V.mainMembers.indexOf(ye);ke>0&&(V.mainMembers.splice(ke,1),V.mainMembers.unshift(ye))}})(o.value,k)),onOpenImagePicker:A},null,8,["group","user","characters"])],2112)):r.value==="avatars"||r.value==="avatarDetail"?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{key:5},[(0,e.createCommentVNode)(" \u5934\u50CF\u80CC\u666F\u5E93\u8BE6\u60C5 "),(0,e.createVNode)(X3,{avatars:(0,e.unref)(u)?.randomAvatars||[],backgrounds:(0,e.unref)(u)?.backgrounds||[],onBack:L[9]||(L[9]=k=>r.value=null),onSave:L[10]||(L[10]=k=>(0,e.unref)(f)(!0)),onDeleteAvatar:Q,onDeleteBackground:Se,onAddAvatar:L[11]||(L[11]=k=>$("avatar")),onAddBackground:L[12]||(L[12]=k=>$("background")),onBatchImportAvatars:Be,onBatchImportBackgrounds:ge},null,8,["avatars","backgrounds"])],2112)):r.value==="music"?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{key:6},[(0,e.createCommentVNode)(" \u97F3\u4E50\u5E93\u8BE6\u60C5 "),(0,e.createVNode)(Y6,{"editable-data":(0,e.unref)(u),onBack:L[13]||(L[13]=k=>r.value=null),onSave:L[14]||(L[14]=k=>(0,e.unref)(f)(!0)),onOpenMusicSearch:(0,e.unref)(M),onOpenMusicUrl:(0,e.unref)(B)},null,8,["editable-data","onOpenMusicSearch","onOpenMusicUrl"])],2112)):r.value==="sticker"?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{key:7},[(0,e.createCommentVNode)(" \u8868\u60C5\u5305\u5E93 "),(0,e.createVNode)(Gk,{characters:(0,e.unref)(b).characters,onBack:L[15]||(L[15]=k=>r.value=null)},null,8,["characters"])],2112)):r.value==="characterImages"?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{key:8},[(0,e.createCommentVNode)(" \u89D2\u8272\u56FE\u7247\u5E93 "),(0,e.createVNode)(_E,{characters:(0,e.unref)(b).characters,onBack:L[16]||(L[16]=k=>r.value=null),onSave:L[17]||(L[17]=k=>(0,e.unref)(f)(!0))},null,8,["characters"])],2112)):r.value==="map"?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{key:9},[(0,e.createCommentVNode)(" \u5730\u56FE\u6570\u636E\u8BE6\u60C5 "),(0,e.createVNode)(x6,{"editable-data":(0,e.unref)(u),onBack:L[18]||(L[18]=k=>r.value=null),onSave:L[19]||(L[19]=k=>(0,e.unref)(f)(!0)),onOpenIconPicker:Z},null,8,["editable-data"])],2112)):r.value==="api"?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{key:10},[(0,e.createCommentVNode)(" API \u914D\u7F6E\u9875\u9762 "),(0,e.createVNode)(PF,{onBack:L[20]||(L[20]=k=>r.value=null)})],2112)):r.value==="imageGen"?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{key:11},[(0,e.createCommentVNode)(" \u7ED8\u56FE\u914D\u7F6E\u9875\u9762 "),(0,e.createVNode)(p7,{onBack:L[21]||(L[21]=k=>r.value=null)})],2112)):r.value==="preset"||r.value==="autoFill"?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{key:12},[(0,e.createCommentVNode)(" \u9884\u8BBE\u914D\u7F6E / \u81EA\u52A8\u586B\u5145\u7BA1\u7406\uFF08\u540C\u4E00\u9875\u9762\u4E24\u4E2A\u5206\u9875\uFF09 "),(0,e.createVNode)($S,{"initial-tab":r.value==="autoFill"?"autoFill":"preset",onBack:L[22]||(L[22]=k=>r.value=null)},null,8,["initial-tab"])],2112)):r.value==="worldbookManager"?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{key:13},[(0,e.createCommentVNode)(" \u4E16\u754C\u4E66\u7BA1\u7406\u9875\u9762 "),(0,e.createVNode)(bT,{onBack:L[23]||(L[23]=k=>r.value=null)})],2112)):r.value==="autoReply"?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{key:14},[(0,e.createCommentVNode)(" \u81EA\u52A8\u56DE\u590D\u8BBE\u7F6E\u9875\u9762 "),(0,e.createVNode)(_z,{onBack:L[24]||(L[24]=k=>r.value=null)})],2112)):r.value==="chatCss"?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{key:15},[(0,e.createCommentVNode)(" \u804A\u5929\u6C14\u6CE1 "),(0,e.createVNode)(mM,{onBack:L[25]||(L[25]=k=>r.value=null)})],2112)):r.value==="other"?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{key:16},[(0,e.createCommentVNode)(" \u5176\u4ED6\u8BBE\u7F6E\u9875\u9762 "),(0,e.createVNode)(JM,{onBack:L[26]||(L[26]=k=>r.value=null)})],2112)):(0,e.createCommentVNode)("v-if",!0):((0,e.openBlock)(),(0,e.createBlock)(Jw,{key:0,"character-count":(0,e.unref)(b).characters.length,"avatar-count":(0,e.unref)(b).randomAvatars.length,"background-count":(0,e.unref)(b).backgrounds.length,"music-count":(0,e.unref)(m).songs.length,"map-name":(0,e.unref)(b).map.name,"district-count":(0,e.unref)(b).map.districts.length,onNavigate:L[0]||(L[0]=k=>r.value=k),onRefresh:Y,onImportData:j,onExportData:D},null,8,["character-count","avatar-count","background-count","music-count","map-name","district-count"])),(0,e.createCommentVNode)(" \u56FE\u7247\u9009\u62E9\u5F39\u7A97 "),(0,e.createVNode)(nw,{visible:i.value,"onUpdate:visible":L[27]||(L[27]=k=>i.value=k),type:l.value,avatars:(0,e.unref)(u)?.randomAvatars||[],backgrounds:(0,e.unref)(u)?.backgrounds||[],onSelect:p},null,8,["visible","type","avatars","backgrounds"]),(0,e.createCommentVNode)(" URL\u8F93\u5165\u5F39\u7A97\uFF08\u7528\u4E8E\u5934\u50CF\u80CC\u666F\u5E93\u6DFB\u52A0\uFF09 "),(0,e.createVNode)(lw,{visible:C.value,"onUpdate:visible":L[28]||(L[28]=k=>C.value=k),type:E.value,onConfirm:O},null,8,["visible","type"]),(0,e.createCommentVNode)(" \u56FE\u6807\u9009\u62E9\u5F39\u7A97 "),(0,e.createVNode)(mw,{visible:w.value,"onUpdate:visible":L[29]||(L[29]=k=>w.value=k),onSelect:te},null,8,["visible"]),(0,e.createCommentVNode)(" \u97F3\u4E50\u641C\u7D22\u5F39\u7A97 "),(0,e.createVNode)(Mw,{visible:(0,e.unref)(le),"onUpdate:visible":L[30]||(L[30]=k=>(0,e.isRef)(le)?le.value=k:null),results:(0,e.unref)(ce),"is-searching":(0,e.unref)(H),"search-error":(0,e.unref)(se),"has-searched":(0,e.unref)(R),onSearch:(0,e.unref)(T),onSelect:Ve},null,8,["visible","results","is-searching","search-error","has-searched","onSearch"]),(0,e.createCommentVNode)(" \u97F3\u4E50URL\u8F93\u5165\u5F39\u7A97 "),(0,e.createVNode)(Gw,{visible:(0,e.unref)(y),"onUpdate:visible":L[31]||(L[31]=k=>(0,e.isRef)(y)?y.value=k:null),onConfirm:ve},null,8,["visible"])]))}});Fe(5480);const BT=(0,Ye.A)(hT,[["__scopeId","data-v-dcb26006"]]),yT={class:"app-user"};Fe(2052);const kT={},ET=(0,Ye.A)(kT,[["render",function(a,r){return(0,e.openBlock)(),(0,e.createElementBlock)("div",yT,[...r[0]||(r[0]=[(0,e.createStaticVNode)('<div class="profile-header" data-v-20f47354><div class="avatar-large" data-v-20f47354></div><h2 data-v-20f47354>User Name</h2><p data-v-20f47354>Bio goes here...</p></div><div class="stats" data-v-20f47354><div class="stat" data-v-20f47354><strong data-v-20f47354>100</strong><span data-v-20f47354>Posts</span></div><div class="stat" data-v-20f47354><strong data-v-20f47354>200</strong><span data-v-20f47354>Following</span></div><div class="stat" data-v-20f47354><strong data-v-20f47354>500</strong><span data-v-20f47354>Followers</span></div></div>',2)])])}],["__scopeId","data-v-20f47354"]]),wT={class:"phone-screen"},FT={class:"status-bar"},NT={class:"status-bar-left"},VT={class:"time-jump-modal",role:"dialog","aria-modal":"true"},DT={class:"time-jump-form"},ST={class:"time-jump-field"},zT={class:"time-jump-field"},MT={key:0,class:"time-jump-error"},IT={class:"content-area"},TT={key:0,class:"home-indicator-area"},ao="phone_drag_position",jT=(0,e.defineComponent)({__name:"index",setup(a){const r=(()=>{try{const P=getVariables({type:"character"}),U=Te().get(P,"phone_data");if(U?.user)return U.user}catch(P){console.warn("\u65E0\u6CD5\u4ECE\u89D2\u8272\u53D8\u91CF\u52A0\u8F7D\u7528\u6237\u6570\u636E:",P)}return null})(),t=(0,e.ref)({user:r||{id:"user",name:"\u7528\u6237",nickname:"",avatar:"",email:"",bio:"",state:"\u5728\u7EBF"}}),n=(0,e.ref)(null);(()=>{try{const P=getVariables({type:"character"}),U=Te().get(P,"phone_data"),h=U?.fonts||[],d=an(),b=(function(){try{return typeof getScriptId=="function"?String(getScriptId()??""):""}catch{return""}})()||"default";d.querySelectorAll(`link[data-phone-font-script="${b}"]`).forEach(m=>m.remove()),document.querySelectorAll("link[data-phone-font]").forEach(m=>m.remove()),h.forEach(m=>{if(m.url){const u=d.createElement("link");u.rel="stylesheet",u.href=m.url,u.setAttribute("data-phone-font",m.name),u.setAttribute("data-phone-font-script",b),u.addEventListener("load",()=>In("fontLink.load",{name:m.name,url:m.url})),u.addEventListener("error",()=>In("fontLink.error",{name:m.name,url:m.url})),d.head.appendChild(u),console.info("[Font] \u5DF2\u52A0\u8F7D\u5B57\u4F53 CSS \u5230\u5BBF\u4E3B\u6587\u6863:",m.name,m.url)}}),In("loadFontStyles",{fontsCount:Array.isArray(h)?h.length:0,hostLinkCount:d.head.querySelectorAll(`link[data-phone-font-script="${b}"]`).length})}catch(P){console.warn("\u65E0\u6CD5\u52A0\u8F7D\u5B57\u4F53\u6837\u5F0F:",P)}})();const o=(0,e.computed)(()=>{const P={};return t.value.user.phoneBg&&(P.backgroundImage=`url(${t.value.user.phoneBg})`),pe.userFont?P["--phone-font-family"]=`"${pe.userFont}", "Microsoft YaHei", sans-serif`:P["--phone-font-family"]="",P}),{scopedCssText:s}=Nt();(0,e.watchEffect)(()=>{(()=>{try{const P=s.value||"",U=typeof getScriptId=="function"?getScriptId():"",h=U?`phone-chat-custom-css-${U}`:"phone-chat-custom-css",d=U?`div[script_id="${U}"] .phone-container .chat-detail`:"";if(document.querySelectorAll("style").forEach(m=>{const u=m.id||"",G=m.textContent||"";(u.startsWith("phone-chat-custom-css")||d&&G.includes(d))&&(P.trim()&&u===h||m.remove())}),!P.trim())return;let b=document.getElementById(h);b||(b=document.createElement("style"),b.id=h,document.head.appendChild(b)),b.textContent=P,document.head.appendChild(b)}catch(P){console.warn("[ChatCss] \u6CE8\u5165\u6837\u5F0F\u5931\u8D25:",P)}})()}),(function(){try{const P=getVariables({type:"character"}),U=Te().get(P,"phone_data");U?.user?.font&&(pe.userFont=U.user.font,console.info("[Store] \u7528\u6237\u5B57\u4F53\u5DF2\u52A0\u8F7D:",pe.userFont))}catch(P){console.warn("[Store] \u65E0\u6CD5\u52A0\u8F7D\u7528\u6237\u5B57\u4F53:",P)}})();const{displaySettings:i,loadSettings:l}=(0,Cn.X)();l();const c=()=>{pe.activeApp="home"},A=(0,e.ref)(""),p=(0,e.ref)(""),C=(0,e.ref)("");function E(P){const U=(P||"").trim().match(/^(\d{4})年(\d{1,2})月(\d{1,2})日$/);return U?`${U[1]}-${String(Number(U[2])).padStart(2,"0")}-${String(Number(U[3])).padStart(2,"0")}`:""}function $(){pe.activeApp==="home"&&((0,We.qQ)(),C.value="",A.value=E(pe.phone.date),p.value=(pe.phone.time||"").trim(),pe.phone.timeJumpModalOpen=!0)}function O(){pe.phone.timeJumpModalOpen=!1,C.value=""}async function w(){C.value="",(0,We.qQ)();const P=(function(b){const m=(b||"").trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);if(!m)return null;const u=m[1],G=String(Number(m[2])),q=String(Number(m[3]));return G&&q?`${u}\u5E74${G}\u6708${q}\u65E5`:null})(A.value),U=(p.value||"").trim()||null;if(!P&&!U)return void(C.value="\u8BF7\u81F3\u5C11\u586B\u5199\u65E5\u671F\u6216\u65F6\u95F4\u3002");(0,We.k$)({date:P??void 0,time:U??void 0}),(0,We.Mr)().enabled&&(P&&(pe.phone.date=P),U&&(pe.phone.time=U));const h=P||pe.phone.date,d=U||pe.phone.time;try{await createChatMessages([{role:"system",message:`\u8DF3\u8F6C\u65F6\u95F4\u5230 ${h} ${d}`,is_hidden:!1}])}catch(b){console.warn("[TimeJump] \u5199\u5165\u9152\u9986\u6D88\u606F\u5931\u8D25(\u5FFD\u7565):",b)}O()}(0,e.watch)(()=>pe.activeApp,()=>{pe.activeApp!=="home"&&O()}),(0,e.watch)(()=>pe.phone.timeJumpModalOpen,P=>{P&&pe.activeApp==="home"&&(C.value="",A.value=E(pe.phone.date),p.value=(pe.phone.time||"").trim())});const S=(0,e.ref)(null),Z=P=>{S.value=P,pe.activeApp="liveroom"},te=()=>{pe.activeApp="live"},X=()=>{try{const P=n.value?.getRootNode?.();P&&"querySelector"in P&&P.querySelector("#phone-image-preview-overlay")?.remove(),n.value?.ownerDocument?.getElementById("phone-image-preview-overlay")?.remove()}catch{}pe.phone.show=!1},K=(0,e.ref)((()=>{try{const P=localStorage.getItem(ao);if(P){const U=JSON.parse(P);if(typeof U.x=="number"&&typeof U.y=="number")return U}}catch(P){console.warn("[Drag] \u65E0\u6CD5\u52A0\u8F7D\u4F4D\u7F6E:",P)}return{x:0,y:0}})()),oe=(0,e.ref)(!1);try{window.addEventListener("aa-phone-reset",()=>{K.value={x:0,y:0};try{localStorage.removeItem(ao)}catch(P){}})}catch(P){}let le=0,ce=0,H=0,se=0,R=!1;const y=()=>{const P=n.value?.ownerDocument;if(P)return P;try{return window.parent?.document??document}catch{return document}},M=(0,e.computed)(()=>({"--phone-drag-x":`${K.value.x}px`,"--phone-drag-y":`${K.value.y}px`})),B=P=>{P.preventDefault(),P.stopPropagation(),oe.value=!0,R=P.type==="touchstart",R&&P.touches.length>0?(le=P.touches[0].clientX,ce=P.touches[0].clientY):(le=P.clientX,ce=P.clientY),H=K.value.x,se=K.value.y;const U=y();R?(U.addEventListener("touchmove",T,{passive:!1}),U.addEventListener("touchend",N)):(U.addEventListener("mousemove",T),U.addEventListener("mouseup",N))},T=P=>{if(!oe.value)return;let U,h;P.preventDefault(),R&&P.touches?.length>0?(U=P.touches[0].clientX,h=P.touches[0].clientY):(U=P.clientX,h=P.clientY);const d=U-le,b=h-ce;K.value={x:H+d,y:se+b}},N=()=>{oe.value=!1,(U=>{try{localStorage.setItem(ao,JSON.stringify(U))}catch(h){console.warn("[Drag] \u65E0\u6CD5\u4FDD\u5B58\u4F4D\u7F6E:",h)}})(K.value);const P=y();R?(P.removeEventListener("touchmove",T),P.removeEventListener("touchend",N)):(P.removeEventListener("mousemove",T),P.removeEventListener("mouseup",N))};return(0,e.onUnmounted)(()=>{const P=y();P.removeEventListener("mousemove",T),P.removeEventListener("mouseup",N),P.removeEventListener("touchmove",T),P.removeEventListener("touchend",N);try{const U=typeof getScriptId=="function"?getScriptId():"",h=U?`div[script_id="${U}"] .phone-container .chat-detail`:"";document.querySelectorAll("style").forEach(d=>{const b=d.id||"",m=d.textContent||"";(b.startsWith("phone-chat-custom-css")||h&&m.includes(h))&&d.remove()})}catch{}}),(P,U)=>(0,e.withDirectives)(((0,e.openBlock)(),(0,e.createElementBlock)("div",{ref_key:"phoneWrapperRef",ref:n,class:(0,e.normalizeClass)(["phone-wrapper",{"controls-in-notch":(0,e.unref)(i).controlsInNotchArea}]),style:(0,e.normalizeStyle)(M.value)},[(0,e.createCommentVNode)(" \u5173\u95ED\u6309\u94AE "),(0,e.createElementVNode)("button",{class:"phone-close-btn",title:"\u9690\u85CF\u624B\u673A",onClick:X},[...U[2]||(U[2]=[(0,e.createElementVNode)("i",{class:"fas fa-times"},null,-1)])]),(0,e.createCommentVNode)(" \u62D6\u62FD\u6309\u94AE "),(0,e.createElementVNode)("button",{class:"phone-drag-btn",title:"\u6309\u4F4F\u62D6\u62FD\u79FB\u52A8\u624B\u673A",onMousedown:B,onTouchstart:B,onDblclick:()=>{K.value={x:0,y:0};try{localStorage.removeItem(ao)}catch(P){}try{n.value?.style?.setProperty("--phone-kb","0px")}catch(P){}}},[...U[3]||(U[3]=[(0,e.createElementVNode)("i",{class:"fas fa-arrows-alt"},null,-1)])],32),U[11]||(U[11]=(0,e.createElementVNode)("div",{class:"phone-charm"},null,-1)),(0,e.createElementVNode)("div",{class:"phone-container",style:(0,e.normalizeStyle)(o.value)},[U[10]||(U[10]=(0,e.createElementVNode)("div",{class:"phone-notch"},[(0,e.createElementVNode)("div",{class:"notch-sensor"}),(0,e.createElementVNode)("div",{class:"notch-speaker"}),(0,e.createElementVNode)("div",{class:"notch-forum"})],-1)),(0,e.createElementVNode)("div",wT,[(0,e.createCommentVNode)(" Status Bar "),(0,e.createElementVNode)("div",FT,[(0,e.createElementVNode)("div",NT,[(0,e.createElementVNode)("span",{class:(0,e.normalizeClass)(["status-time",{clickable:(0,e.unref)(pe).activeApp==="home"}]),title:"\u70B9\u51FB\u8C03\u6574\u65F6\u95F4",onClick:$},(0,e.toDisplayString)((0,e.unref)(pe).phone.time),3)]),U[4]||(U[4]=(0,e.createElementVNode)("div",{class:"status-bar-right"},[(0,e.createCommentVNode)(" Signal Icon "),(0,e.createElementVNode)("i",{class:"fas fa-signal status-icon-svg"}),(0,e.createCommentVNode)(" Wifi Icon "),(0,e.createElementVNode)("i",{class:"fas fa-wifi status-icon-svg"}),(0,e.createCommentVNode)(" Battery Icon "),(0,e.createElementVNode)("i",{class:"fas fa-battery-three-quarters status-icon-svg"})],-1))]),(0,e.createVNode)(e.Transition,{name:"fade"},{default:(0,e.withCtx)(()=>[(0,e.unref)(pe).activeApp==="home"&&(0,e.unref)(pe).phone.timeJumpModalOpen?((0,e.openBlock)(),(0,e.createElementBlock)("div",{key:0,class:"time-jump-overlay",onClick:(0,e.withModifiers)(O,["self"])},[(0,e.createElementVNode)("div",VT,[U[7]||(U[7]=(0,e.createElementVNode)("div",{class:"time-jump-title"},"\u8DF3\u8F6C\u65F6\u95F4",-1)),U[8]||(U[8]=(0,e.createElementVNode)("div",{class:"time-jump-desc"},"\u8F93\u5165\u8981\u8DF3\u8F6C\u5230\u7684\u65E5\u671F\u548C\u65F6\u95F4\uFF08\u53EF\u53EA\u6539\u5176\u4E2D\u4E00\u4E2A\uFF09\u3002",-1)),(0,e.createElementVNode)("div",DT,[(0,e.createElementVNode)("label",ST,[U[5]||(U[5]=(0,e.createElementVNode)("div",{class:"time-jump-label"},"\u65E5\u671F",-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{"onUpdate:modelValue":U[0]||(U[0]=h=>A.value=h),class:"time-jump-input",type:"date"},null,512),[[e.vModelText,A.value]])]),(0,e.createElementVNode)("label",zT,[U[6]||(U[6]=(0,e.createElementVNode)("div",{class:"time-jump-label"},"\u65F6\u95F4",-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{"onUpdate:modelValue":U[1]||(U[1]=h=>p.value=h),class:"time-jump-input",type:"time"},null,512),[[e.vModelText,p.value]])])]),C.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",MT,(0,e.toDisplayString)(C.value),1)):(0,e.createCommentVNode)("v-if",!0),(0,e.createElementVNode)("div",{class:"time-jump-actions"},[(0,e.createElementVNode)("button",{class:"time-jump-btn ghost",onClick:O},"\u53D6\u6D88"),(0,e.createElementVNode)("button",{class:"time-jump-btn primary",onClick:w},"\u8DF3\u8F6C")])])])):(0,e.createCommentVNode)("v-if",!0)]),_:1}),(0,e.createCommentVNode)(" Content Area "),(0,e.createElementVNode)("div",IT,[(0,e.withDirectives)((0,e.createVNode)(ux,null,null,512),[[e.vShow,(0,e.unref)(pe).activeApp==="home"]]),(0,e.unref)(pe).activeApp==="assist"?((0,e.openBlock)(),(0,e.createBlock)(Si,{key:0})):(0,e.createCommentVNode)("v-if",!0),(0,e.withDirectives)((0,e.createVNode)(Qu,null,null,512),[[e.vShow,(0,e.unref)(pe).activeApp==="chat"]]),(0,e.withDirectives)((0,e.createVNode)(ET,null,null,512),[[e.vShow,(0,e.unref)(pe).activeApp==="user"]]),(0,e.unref)(pe).activeApp==="forum"?((0,e.openBlock)(),(0,e.createBlock)(ox,{key:1})):(0,e.createCommentVNode)("v-if",!0),(0,e.withDirectives)((0,e.createVNode)(BT,null,null,512),[[e.vShow,(0,e.unref)(pe).activeApp==="settings"]]),(0,e.unref)(pe).activeApp==="dynamic"?((0,e.openBlock)(),(0,e.createBlock)(Lf,{key:2})):(0,e.createCommentVNode)("v-if",!0),(0,e.unref)(pe).activeApp==="browser"?((0,e.openBlock)(),(0,e.createBlock)(fs,{key:3,onBack:c})):(0,e.createCommentVNode)("v-if",!0),(0,e.unref)(pe).activeApp==="phone"?((0,e.openBlock)(),(0,e.createBlock)(jy,{key:4,onBack:c})):(0,e.createCommentVNode)("v-if",!0),(0,e.unref)(pe).activeApp==="camera"?((0,e.openBlock)(),(0,e.createBlock)(al,{key:5,onBack:c})):(0,e.createCommentVNode)("v-if",!0),(0,e.unref)(pe).activeApp==="email"?((0,e.openBlock)(),(0,e.createBlock)(Mb,{key:6,onBack:c})):(0,e.createCommentVNode)("v-if",!0),(0,e.unref)(pe).activeApp==="map"?((0,e.openBlock)(),(0,e.createBlock)(Hh,{key:7,onBack:c})):(0,e.createCommentVNode)("v-if",!0),(0,e.unref)(pe).activeApp==="music"?((0,e.openBlock)(),(0,e.createBlock)(LB,{key:8,onBack:c})):(0,e.createCommentVNode)("v-if",!0),(0,e.unref)(pe).activeApp==="listen-together"?((0,e.openBlock)(),(0,e.createBlock)(yy,{key:9})):(0,e.createCommentVNode)("v-if",!0),(0,e.unref)(pe).activeApp==="live"?((0,e.openBlock)(),(0,e.createBlock)(qx,{key:10,onBack:c,onEnterRoom:Z})):(0,e.createCommentVNode)("v-if",!0),(0,e.unref)(pe).activeApp==="liveroom"?((0,e.openBlock)(),(0,e.createBlock)(ih,{key:11,"streamer-name":S.value?.name,"room-title":S.value?.title,onBack:te},null,8,["streamer-name","room-title"])):(0,e.createCommentVNode)("v-if",!0),(0,e.unref)(pe).activeApp==="calendar"?((0,e.openBlock)(),(0,e.createBlock)(cc,{key:12,onBack:c})):(0,e.createCommentVNode)("v-if",!0),(0,e.unref)(pe).activeApp==="diary"?((0,e.openBlock)(),(0,e.createBlock)(T0,{key:13})):(0,e.createCommentVNode)("v-if",!0),(0,e.unref)(pe).activeApp==="night"?((0,e.openBlock)(),(0,e.createBlock)(NightCity.NightCityApp,{key:14,onBack:c})):(0,e.createCommentVNode)("v-if",!0)]),(0,e.createCommentVNode)(" Navigation Bar / Home Indicator for iPhone style "),(0,e.unref)(pe).activeApp!=="home"?((0,e.openBlock)(),(0,e.createElementBlock)("div",TT,[...U[9]||(U[9]=[(0,e.createElementVNode)("div",{class:"home-indicator"},null,-1)])])):(0,e.createCommentVNode)("v-if",!0)])],4)],6)),[[e.vShow,(0,e.unref)(pe).phone.show]])}});Fe(8434);const YT=(0,Ye.A)(jT,[["__scopeId","data-v-8eb37bbc"]]);function _e(...a){console.log("[AutoMessage]",...a)}function on(...a){console.warn("[AutoMessage]",...a)}function it(a,r=120,t=160){const n=String(a??""),o=n.length;return{len:o,head:n.slice(0,r),tail:o<=t?n:n.slice(-t)}}function jn(a,r){const t=String(a??"");if(!t)return 0;let n,o=0;for(;(n=r.exec(t))!==null;)o++;return r.lastIndex=0,o}const Lt="{{User}}",ya=new Map;let ro;function GT(a){const r=["app","sender","receiver","reason","content","group"],t=a.trim().split(`
`),n=[];for(const o of t){const s=o.trim();if(!s)continue;const i=s.match(/^([\w\u4e00-\u9fa5]+):\s*(.*)/);if(i){const[,l,c]=i;if(r.includes(l)){let A=c;!c||c.startsWith('"')||c.startsWith("'")||(/[\u005B\u005D{}:@#!|>&*?`]/.test(c)||c.includes("://"))&&(A=`"${c.replace(/"/g,'\\"')}"`),n.push(`${l}: ${A}`)}}}return n.join(`
`)}const oo=/<msg>((?:(?!<msg>)[\s\S])*?)<\/msg>/g;function st(a){let r=String(a??"");return r=r.replace(/\r\n/g,`
`),r=r.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g,""),r}function Sn(a){let r=st(a).trim();return r?(r=r.replace(/[\r\n\t]+/g," "),r=r.replace(/\s{2,}/g," "),r=r.replace(/"/g,"\u201D"),r=r.replace(/[<>]/g,""),r=r.trim(),r.length>80&&(r=r.slice(0,80).trim()),r):""}function ka(a,r,t){if(!Number.isFinite(a)||!Number.isFinite(r)||!Number.isFinite(t)||a<1||a>9999||r<1||r>12||t<1||t>31)return!1;const n=new Date(a,r-1,t);return n.getFullYear()===a&&n.getMonth()===r-1&&n.getDate()===t}function Rt(a){const r=String(a??"").trim().replace(/^"|"$/g,"");if(!r)return null;const t=r.match(/^(\d{4})年(\d{1,2})月(\d{1,2})日$/);if(t){const s=Number(t[1]),i=Number(t[2]),l=Number(t[3]);return ka(s,i,l)?`${s}\u5E74${i}\u6708${l}\u65E5`:null}const n=r.match(/^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})$/);if(n){const s=Number(n[1]),i=Number(n[2]),l=Number(n[3]);return ka(s,i,l)?`${s}\u5E74${i}\u6708${l}\u65E5`:null}const o=r.match(/^(\d{1,2})月(\d{1,2})日$/);if(o){const s=Number(o[1]),i=Number(o[2]),l=(0,We.I)(),c=String(l).match(/^(\d{4})年/),A=c?Number(c[1]):new Date().getFullYear();if(ka(A,s,i))return`${A}\u5E74${s}\u6708${i}\u65E5`}return null}function Jn(a){const r=String(a??"").trim().replace(/^"|"$/g,"").replace(/：/g,":");if(!r)return null;const t=r.match(/^(\d{1,2}):(\d{2})$/);if(!t)return null;const n=Number(t[1]),o=Number(t[2]);return Number.isFinite(n)&&Number.isFinite(o)?n<0||n>23||o<0||o>59?null:`${String(n).padStart(2,"0")}:${String(o).padStart(2,"0")}`:null}function _n(a){return String(a??"").trim().toLowerCase()}function UT(a){const r=String(a??"").replace(/,/g,"").match(/(\d+(?:\.\d+)?)/);if(!r)return 0;const t=Number(r[1]);return Number.isFinite(t)?t:0}function WT(a){const r=String(a??"").trim();if(!r)return null;const[t,n,o]=r.split("$").map(s=>s.trim());return t&&n?o?{name:t,size:n,desc:o}:{name:t,size:n}:null}async function io(a,r,t){const n=String(t||"").trim();if(!n)return;let o=String(r||"");try{const l=getChatMessages(String(a));l&&l.length>0&&(o=String(l[0]?.message||""))}catch(l){on("\u8BFB\u53D6\u672C\u5C42\u6D88\u606F\u5931\u8D25(\u5FFD\u7565)\uFF0C\u5C06\u4F7F\u7528\u56DE\u9000\u6587\u672C:",l)}if(_e("appendPayloadToCurrentFloor.beforeWrite",{messageId:a,original:{...it(o),msgCount:jn(o,/<msg>/g),dynCount:jn(o,/<dyn>/g),chatHistoryCount:jn(o,/<chat_history\b/g),phoneModuleCount:jn(o,/<phone_module\b/g)},payload:it(n,0,200)}),o.includes(n))return void _e("\u68C0\u6D4B\u5230\u6C47\u603B\u5185\u5BB9\u5DF2\u5B58\u5728\u4E8E\u672C\u5C42\uFF0C\u8DF3\u8FC7\u8FFD\u52A0");const s=n,i=o?o+`

`+s:s;try{await setChatMessages([{message_id:a,message:i}]),_e("appendPayloadToCurrentFloor.afterSetChatMessages",{messageId:a,newMessage:it(i)});try{const l=getChatMessages(String(a)),c=l&&l.length>0?String(l[0]?.message||""):"";_e("appendPayloadToCurrentFloor.readBack",{messageId:a,after:{...it(c),msgCount:jn(c,/<msg>/g),dynCount:jn(c,/<dyn>/g),chatHistoryCount:jn(c,/<chat_history\b/g),phoneModuleCount:jn(c,/<phone_module\b/g)},equalsNewMessage:c===i,newMessageLen:i.length})}catch(l){on("appendPayloadToCurrentFloor.readBack failed (ignore):",l)}return}catch(l){on("\u8FFD\u52A0\u5230\u672C\u5C42\u5931\u8D25\uFF0C\u6539\u4E3A\u65B0\u5EFA\u697C\u5C42:",l)}await createChatMessages([{role:"assistant",message:s,is_hidden:!1}])}function PT(a){const{candidates:r}=so(),t=new Set(r.map(_n));t.add(_n("{{user}}")),t.add(_n("{{User}}")),t.add(_n("user"));const n=p=>t.has(_n(p)),o=lo(),s=new Map;for(const p of o){const C=String(p?.name||"").trim();C&&(s.set(_n(C),C),p.nickname&&String(p.nickname).trim()&&s.set(_n(String(p.nickname).trim()),C))}const i=p=>s.get(_n(p))||String(p||"").trim(),l=(function(){const p=new Map;try{const C=getVariables({type:"character"})||{};Array.isArray(C.phone_group_chats)&&C.phone_group_chats.forEach($=>{const O=String($?.name||"").trim();O&&p.set(O,{name:O,id:$?.id,members:Number($?.members)||void 0})});const E=Te().get(C,"phone_data.groups");Array.isArray(E)&&E.forEach($=>{const O=String($?.name||"").trim();if(!O)return;const w=Array.isArray($?.mainMembers)?$.mainMembers.length:void 0;p.set(O,{name:O,id:$?.id,members:w})})}catch(C){on("\u8BFB\u53D6\u7FA4\u804A\u5217\u8868\u5931\u8D25(\u5FFD\u7565):",C)}return p})(),c=new Set(Array.from(l.keys()).map(p=>String(p||"").trim()).filter(Boolean)),A=new Map;for(const p of a){const C=String(p.sender||"").trim(),E=String(p.recipient||"").trim();if(!C||!E)continue;const $=n(C),O=n(E),w=String(p.time||"").trim()||(0,We.NX)(),S=String(p.date||"").trim()||(0,We.I)(),Z=E.startsWith("\u7FA4:")||E.startsWith("\u7FA4\uFF1A")||c.has(E),te=E.replace(/^群[:：]/,"").trim(),X=Z?c.has(te)?te:te||E:"";let K,oe;if(Z)K="group",oe=Sn(X||te||E);else if($||O)K="private",oe=Sn(i($?E:C));else{K="peek";const R=[i(C),i(E)].map(Sn).filter(Boolean).sort((y,M)=>y.localeCompare(M,"zh-CN"));if(R.length!==2)continue;oe=`${R[0]},${R[1]}`}const le=`${K}:${oe}`;let ce=A.get(le);if(!ce){const R={date:S,time:w,messages:[]};if(K!=="group"&&(R.name=oe),K==="group"){const y=l.get(oe)||l.get(te)||l.get(E);R.members=y?.members??0}if(K==="peek"&&(R.kind=Z?"group":"private",!Z)){const y=oe.split(",").map(M=>M.trim()).filter(Boolean);y.length===2&&(R.participants=y)}ce={type:K,target:oe,yaml:R},A.set(le,ce)}const H=ce.yaml.messages,se={t:p.type,time:w};if(p.type==="text"||p.type==="voice"||p.type==="sticker"||p.type==="imgdesc")se.c=p.content;else if(p.type==="transfer")se.amt=UT(p.content),se.note=null,se.transferTime=w;else if(p.type==="file"){const R=WT(p.content);if(!R){on("file \u5185\u5BB9\u89E3\u6790\u5931\u8D25\uFF0C\u8DF3\u8FC7\u8BE5\u6761 <msg>:",p.content);continue}se.name=R.name,se.size=R.size,R.desc&&(se.desc=R.desc)}p.type==="imgdesc"&&se.c&&(se.prompt=p.prompt||se.c),ce.type!=="private"&&(se.sender={name:i(C)}),$&&(se.me=!0,delete se.sender),H.push(se)}return Array.from(A.values())}async function qT(a,r){const t=(function(o){const s=[];if(!o||typeof o!="string")return s;let i;for(;(i=oo.exec(o))!==null;){const l=st(i[1]??"").trim();if(!l)continue;if((l.match(/\|/g)||[]).length<3){on("\u5FFD\u7565\u7591\u4F3C\u793A\u4F8B/\u8BEF\u5339\u914D\u7684 <msg>\uFF08\u7BA1\u9053\u6570\u91CF\u4E0D\u8DB3\uFF09:",l.slice(0,80));continue}const c=l.split("|").map(A=>A.trim());c.length===7&&!String(c[6]||"").trim()&&c.pop();if(c.length===4){const[A,p,C,E]=c;if(!(A&&p&&C&&E))continue;s.push({sender:Sn(A),recipient:Sn(p),type:"text",content:st(C).trim(),date:(0,We.I)(),time:Jn(E)||(0,We.NX)()});continue}if(c.length===5){const[A,p,C,E,$]=c;if(!(A&&p&&C&&E&&$))continue;const O=Rt(E);if(O){s.push({sender:Sn(A),recipient:Sn(p),type:"text",content:st(C).trim(),date:O,time:Jn($)||(0,We.NX)()});continue}const w=String(C).trim();if(!["text","voice","sticker","imgdesc","transfer","file"].includes(w)){on("\u5FFD\u7565\u65E0\u6CD5\u89E3\u6790\u7684 <msg>\uFF08\u5206\u6BB5\u6570\u91CF=5\uFF09:",l);continue}s.push({sender:Sn(A),recipient:Sn(p),type:w,content:st(E).trim(),date:(0,We.I)(),time:Jn($)||(0,We.NX)()});continue}if(c.length===6){const[A,p,C,E,$,O]=c;if(!(A&&p&&C&&E&&$&&O))continue;const w=String(C).trim();if(!["text","voice","sticker","imgdesc","transfer","file"].includes(w)){on("\u5FFD\u7565\u4E0D\u652F\u6301\u7684 <msg> \u7C7B\u578B:",C);continue}s.push({sender:Sn(A),recipient:Sn(p),type:w,content:st(E).trim(),date:Rt($)||(0,We.I)(),time:Jn(O)||(0,We.NX)()});continue}if(c.length===7){const[A,p,C,E,$,O,w]=c;if(!(A&&p&&C&&E&&$&&O&&w))continue;const ty=String(C).trim();if(!["text","voice","sticker","imgdesc","transfer","file"].includes(ty)){on("\u5FFD\u7565\u4E0D\u652F\u6301\u7684 <msg> \u7C7B\u578B:",C);continue}s.push({sender:Sn(A),recipient:Sn(p),type:ty,content:st(E).trim(),date:Rt($)||(0,We.I)(),time:Jn(O)||(0,We.NX)(),prompt:ty==="imgdesc"?st(w).trim()||void 0:void 0})}}return oo.lastIndex=0,s.filter(l=>l.sender&&l.recipient&&l.content)})(a);if(t.length===0)return void _e("\u672A\u68C0\u6D4B\u5230 <msg>\uFF0C\u8DF3\u8FC7\u6587\u4E2D\u63D2\u5165\u804A\u5929\u89E3\u6790");const n=PT(t);n.length!==0&&(_e("\u6587\u4E2D\u63D2\u5165\u804A\u5929\u89E3\u6790\u5B8C\u6210\uFF0C\u751F\u6210 chat_history \u5757\u6570\u91CF:",n.length),await(async function(o,s,i){if(!i||i.length===0)return;const l=i.map(c=>{const A=Qe().stringify(c.yaml).trim();return`<chat_history target="${c.target}" type="${c.type}">
${A}
</chat_history>`}).join(`

`);await io(o,s,l)})(r,a,n))}const _T=/<dyn>((?:(?!<dyn>)[\s\S])*?)<\/dyn>/g,$T=/<dcm>((?:(?!<dcm>)[\s\S])*?)<\/dcm>/g;function Ea(a,r=0){const t=String(a??"").trim();if(!t)return r;const n=Number.parseInt(t.replace(/[^\d-]/g,""),10);return Number.isFinite(n)?Math.max(0,n):r}async function LT(a,r){const t=(function(p){const C=[];if(!p||typeof p!="string")return C;let E;for(;(E=_T.exec(p))!==null;){const $=String(E[1]??"").trim();if(!$)continue;const O=$.split("|").map(R=>R.trim());if(O.length!==8){on("\u5FFD\u7565\u65E0\u6CD5\u89E3\u6790\u7684 <dyn>\uFF08\u5206\u6BB5\u6570\u91CF!=8\uFF09:",$);continue}const[w,S,Z,te,X,K,oe,le]=O;if(!(w&&S&&oe&&le))continue;const ce=Rt(oe)||(0,We.I)(),H=Jn(le)||(0,We.NX)(),se=Z&&Z.toLowerCase()!=="null"?Z:null;C.push({publisher:w,content:S,image:se,likes:Ea(te,0),shares:Ea(X,0),commentCount:Ea(K,0),date:ce,time:H})}return C})(a),n=(function(p){const C=[];if(!p||typeof p!="string")return C;let E;for(;(E=$T.exec(p))!==null;){const $=String(E[1]??"").trim();if(!$)continue;const O=$.split("|").map(H=>H.trim());if(O.length!==6){on("\u5FFD\u7565\u65E0\u6CD5\u89E3\u6790\u7684 <dcm>\uFF08\u5206\u6BB5\u6570\u91CF!=6\uFF09:",$);continue}const[w,S,Z,te,X,K]=O;if(!(w&&S&&Z&&te&&X&&K))continue;const oe=Rt(S)||(0,We.I)(),le=Jn(Z)||(0,We.NX)(),ce=Jn(K)||(0,We.NX)();C.push({publisher:w,date:oe,time:le,commenter:te,comment:X,commentTime:ce})}return C})(a);if(t.length===0&&n.length===0)return void _e("\u672A\u68C0\u6D4B\u5230 <dyn>/<dcm>\uFF0C\u8DF3\u8FC7\u6587\u4E2D\u63D2\u5165\u52A8\u6001\u89E3\u6790");if(t.length===0)return void on("\u68C0\u6D4B\u5230 <dcm> \u4F46\u672A\u68C0\u6D4B\u5230 <dyn>\uFF0C\u8DF3\u8FC7\u6587\u4E2D\u63D2\u5165\u52A8\u6001\u89E3\u6790");const o=new Map,s=[];for(const p of t){const C=`${p.publisher}||${p.date}||${p.time}`;o.has(C)||(o.set(C,{key:C,post:{name:p.publisher,content:p.content,time:p.time,image:p.image,prompt:null,likes:p.likes,shares:p.shares,commentCount:p.commentCount,isMyPost:!1,comments:[]}}),s.push(C))}for(const p of n){const C=`${p.publisher}||${p.date}||${p.time}`,E=o.get(C);E?(E.post.comments=E.post.comments||[],E.post.comments.push({name:p.commenter,c:p.comment,time:p.commentTime})):on("\u672A\u627E\u5230\u5339\u914D <dyn> \u7684 <dcm>\uFF0C\u8DF3\u8FC7\u8BE5\u8BC4\u8BBA:",p)}const i=s.map(p=>o.get(p)).map(p=>{const C=p.post,E=Array.isArray(C.comments)?C.comments.length:0;return C.commentCount=Math.max(C.commentCount||0,E),C}),l={date:t[0]?.date||(0,We.I)(),time:t[0]?.time||(0,We.NX)(),posts:i};_e("\u6587\u4E2D\u63D2\u5165\u52A8\u6001\u89E3\u6790\u5B8C\u6210\uFF0C\u52A8\u6001\u6570\u91CF:",i.length,"\uFF08\u542B\u8BC4\u8BBA\uFF09");const c=Qe().stringify(l),A=`<phone_module type="dynamic" timestamp="${Date.now()}">
${c}</phone_module>`;await io(r,a,A)}function so(){const a=new Set;let r="\u6211";try{const t=(SillyTavern?.name1||"").trim();t&&(r=t,a.add(t))}catch(t){on("\u4ECE\u9152\u9986\u8BFB\u53D6\u7528\u6237\u540D\u5931\u8D25(\u5FFD\u7565):",t)}try{const t=getVariables({type:"character"})||{},n=Te().get(t,"phone_data.user");n?.name&&n.name.trim()&&(r=n.name.trim()),r&&a.add(r),n?.nickname&&n.nickname.trim()&&a.add(n.nickname.trim())}catch(t){on("\u83B7\u53D6\u7528\u6237\u4FE1\u606F\u5931\u8D25:",t)}return a.size===0&&r&&a.add(r),{userName:r,candidates:Array.from(a).filter(Boolean)}}function lo(){try{const a=getVariables({type:"character"})||{},r=Te().get(a,"phone_data.characters");if(Array.isArray(r))return r.map(t=>({name:typeof t?.name=="string"?t.name.trim():"",nickname:typeof t?.nickname=="string"?t.nickname.trim():void 0})).filter(t=>t.name)}catch(a){on("\u83B7\u53D6\u89D2\u8272\u5217\u8868\u5931\u8D25:",a)}return[]}function RT(a){const r=a.sender?.trim();if(!r)return"\u7F3A\u5C11 sender";const t=lo();if(!t.find(s=>s.name===r)){const s=t.find(i=>i.nickname===r);return s?`sender\u5FC5\u987B\u4E3A\u771F\u5B9E\u59D3\u540D\uFF0C\u8BF7\u4F7F\u7528\uFF1A${s.name}`:`\u6682\u672A\u6DFB\u52A0\u8FD9\u4E2A\u89D2\u8272\u597D\u53CB\uFF1A${r}`}const{candidates:n}=so(),o=(a.receiver||"").trim();return o?o===Lt?null:n.includes(o)?(on("[AutoMessage] receiver \u4F7F\u7528\u4E86\u771F\u5B9E\u7528\u6237\u540D(\u517C\u5BB9\u65E7\u683C\u5F0F):",o,"\u5EFA\u8BAE\u6539\u4E3A",Lt),null):`\u63A5\u6536\u8005\u5FC5\u987B\u4E3A ${Lt}`:`\u672A\u6307\u5B9A\u63A5\u6536\u8005\uFF08\u5FC5\u987B\u4E3A ${Lt}\uFF09`}async function OT(a){_e("\u5F00\u59CB\u5904\u7406\u53D1\u9001\u547D\u4EE4:",a);const r=Lr(a.app,a.sender);try{let t;switch(a.app){case"private_chat":{t=await(async function(s){_e("\u5904\u7406\u79C1\u804A\u6D88\u606F:",s.sender);const{fetchPrivateChatDataFromAi:i}=await Promise.resolve().then(Fe.bind(Fe,112)),l=`${s.sender}\u4E3B\u52A8\u53D1\u6D88\u606F\u7ED9\u7528\u6237\uFF0C\u539F\u56E0\uFF1A${s.reason}\uFF0C\u5927\u610F\uFF1A${s.content}`,c=await i(s.sender,[l]);if(_e("\u79C1\u804AAI\u8FD4\u56DE:",c.success),!c.success||!c.data)throw new Error(c.error||"\u79C1\u804A\u751F\u6210\u5931\u8D25");return c.data})(a);const n={name:a.sender,...t},o=`<chat_history target="${a.sender}" type="private">
${Qe().stringify(n)}</chat_history>`;if((0,Cn.Q)().chatAppendToLastMessage){const s=getLastMessageId();if(s>=0){const i=getChatMessages(String(s));if(i&&i.length>0){const l=i[0].message+`

`+o;await setChatMessages([{message_id:s,message:l}]);break}}}await createChatMessages([{role:"assistant",message:o,is_hidden:!1}]);break}case"group_chat":{t=await(async function(i){_e("\u5904\u7406\u7FA4\u804A\u6D88\u606F:",i.sender,"\u7FA4:",i.group);const{fetchGroupChatDataFromAi:l}=await Promise.resolve().then(Fe.bind(Fe,112)),c=i.group||"\u9ED8\u8BA4\u7FA4\u804A",A=`${i.sender}\u5728\u7FA4\u91CC\u53D1\u6D88\u606F\uFF0C\u539F\u56E0\uFF1A${i.reason}\uFF0C\u5927\u610F\uFF1A${i.content}`,p=await l(c,[i.sender],[A]);if(_e("\u7FA4\u804AAI\u8FD4\u56DE:",p.success),!p.success||!p.data)throw new Error(p.error||"\u7FA4\u804A\u751F\u6210\u5931\u8D25");return p.data})(a);const n=a.group||"\u9ED8\u8BA4\u7FA4\u804A",o=t&&typeof t=="object"?{...t}:{};delete o.id,delete o.name;const s=`<chat_history target="${n}" type="group">
${Qe().stringify(o)}</chat_history>`;if((0,Cn.Q)().chatAppendToLastMessage){const i=getLastMessageId();if(i>=0){const l=getChatMessages(String(i));if(l&&l.length>0){const c=l[0].message+`

`+s;await setChatMessages([{message_id:i,message:c}]);break}}}await createChatMessages([{role:"assistant",message:s,is_hidden:!1}]);break}case"dynamic":t=await(async function(n){_e("\u5904\u7406\u52A8\u6001\u6D88\u606F:",n.sender);const{fetchDynamicDataFromAi:o}=await Promise.resolve().then(Fe.bind(Fe,112)),s=await o();if(_e("\u52A8\u6001AI\u8FD4\u56DE:",s.success),!s.success||!s.data)throw new Error(s.error||"\u52A8\u6001\u751F\u6210\u5931\u8D25");return s.data})(a),await fn("dynamic",t);break;case"live_list":t=await(async function(n){_e("\u5904\u7406\u76F4\u64AD\u5217\u8868:",n.sender);const{fetchLiveListDataFromAi:o}=await Promise.resolve().then(Fe.bind(Fe,112)),s=await o();if(_e("\u76F4\u64AD\u5217\u8868AI\u8FD4\u56DE:",s.success),!s.success||!s.data)throw new Error(s.error||"\u76F4\u64AD\u5217\u8868\u751F\u6210\u5931\u8D25");return s.data})(a),await fn("liveList",t);break;default:return void on("\u672A\u77E5\u7684\u5E94\u7528\u7C7B\u578B:",a.app)}_e("\u5185\u5BB9\u5DF2\u4FDD\u5B58\u5230\u697C\u5C42"),(function(n,o,s){if(tn.currentId!==n||!tn.container)return;const i=qr[o]||o,l=tn.container;l.innerHTML=`
    <div class="auto-message-notification__icon auto-message-notification__icon--success">
      <i class="fas fa-check-circle"></i>
    </div>
    <div class="auto-message-notification__content">
      <div class="auto-message-notification__title">\u751F\u6210\u5B8C\u6210</div>
      <div class="auto-message-notification__message">${s} \u7684${i}\u6D88\u606F\u5DF2\u751F\u6210\uFF0C\u8FDB\u5165${i}\u9875\u9762\u67E5\u770B</div>
    </div>
    <div class="auto-message-notification__actions">
      <button class="auto-message-notification__btn auto-message-notification__btn--close" id="auto-msg-close">
        <i class="fas fa-times"></i>
      </button>
    </div>
  `,l.querySelector("#auto-msg-close")?.addEventListener("click",()=>{Vn(n)}),setTimeout(()=>{Vn(n)},5e3)})(r,a.app,a.sender)}catch(t){console.error("[AutoMessage] \u5904\u7406\u6D88\u606F\u5931\u8D25:",t),Rr(r,t instanceof Error?t.message:"\u672A\u77E5\u9519\u8BEF")}}async function XT(a){const r=(function(){try{const n=getVariables({type:"chat"})||{},o=n.autoReply?.settings||{private_chat:!1,group_chat:!1,dynamic:!1,live_list:!1};return _e("\u5F53\u524D\u81EA\u52A8\u56DE\u590D\u8BBE\u7F6E:",o),o}catch(n){return on("\u83B7\u53D6\u8BBE\u7F6E\u5931\u8D25:",n),{private_chat:!1,group_chat:!1,dynamic:!1,live_list:!1}}})(),t=Object.values(r).some(n=>n);try{const n=[];typeof a=="number"&&Number.isFinite(a)&&(n.push(String(a)),n.push(a)),n.push(-1),typeof a=="number"&&Number.isFinite(a)&&a>0&&(n.push(String(a-1)),n.push(a-1));let o=[],s=null;for(const A of n)try{const p=getChatMessages(A);{const C=p&&p.length>0?p[0]:null;_e("doProcessGeneration.tryRange",{inputMessageId:a,range:A,resLen:Array.isArray(p)?p.length:-1,firstMessageId:C?.message_id,firstSnapshot:C?.message?it(String(C.message)):null})}if(p&&p.length>0){o=p,s=A;break}}catch(p){on("\u83B7\u53D6\u6D88\u606F\u5931\u8D25(\u5FFD\u7565):",A,p)}if(o.length===0)return void on("\u672A\u83B7\u53D6\u5230\u6D88\u606F\u5185\u5BB9");const i=o[0];_e("\u6D88\u606F\u697C\u5C42:",i.message_id),_e("doProcessGeneration.selected",{inputMessageId:a,selectedRange:s,resolvedMessageId:i?.message_id,snapshot:it(String(i?.message||"")),msgCount:jn(String(i?.message||""),/<msg>/g),dynCount:jn(String(i?.message||""),/<dyn>/g)}),_e("\u6D88\u606F\u5185\u5BB9\u9884\u89C8:",i.message?.substring(0,200));const l=(function(){try{const A=getVariables({type:"chat"})||{},p=A.autoReply?.phoneInsertSettings,C={msg:!0,add:!0,dyn:!0};if(p&&typeof p=="object")for(const E of Object.keys(C)){const $=p[E];typeof $=="boolean"&&(C[E]=$)}return C}catch(A){return on("\u83B7\u53D6\u6587\u4E2D\u63D2\u5165\u624B\u673A\u5185\u5BB9\u8BBE\u7F6E\u5931\u8D25(\u5FFD\u7565):",A),{msg:!0,add:!0,dyn:!0}}})();if(l.msg)try{await qT(i.message||"",i.message_id)}catch(A){console.error("[AutoMessage] <msg> \u89E3\u6790/\u4FDD\u5B58\u5931\u8D25(\u5FFD\u7565):",A)}if(l.dyn)try{await LT(i.message||"",i.message_id)}catch(A){console.error("[AutoMessage] <dyn>/<dcm> \u89E3\u6790/\u4FDD\u5B58\u5931\u8D25(\u5FFD\u7565):",A)}if(!t)return void _e("\u81EA\u52A8\u56DE\u590D\u5E94\u7528\u672A\u542F\u7528\uFF0C\u5DF2\u5B8C\u6210\u6587\u4E2D\u63D2\u5165\u624B\u673A\u5185\u5BB9\u5904\u7406\uFF0C\u7ED3\u675F");const c=(function(A){_e("\u5F00\u59CB\u89E3\u6790\u6D88\u606F\uFF0C\u957F\u5EA6:",A.length);const p=/<send_message>([\s\S]*?)<\/send_message>/g,C=[];let E;for(;(E=p.exec(A))!==null;){_e("\u627E\u5230 send_message \u6807\u7B7E\uFF0C\u539F\u59CB\u5185\u5BB9:",E[1].substring(0,100));try{const $=GT(E[1]);if(_e(`\u6E05\u7406\u540E\u7684YAML:
`,$),!$){on("\u6E05\u7406\u540E\u5185\u5BB9\u4E3A\u7A7A\uFF0C\u8DF3\u8FC7");continue}const O=Qe().parse($);_e("YAML \u89E3\u6790\u7ED3\u679C:",O),O&&O.sender&&C.push({app:O.app||"private_chat",sender:O.sender,receiver:O.receiver,reason:O.reason||"",content:O.content||"",group:O.group})}catch($){console.error("[AutoMessage] \u89E3\u6790send_message\u5931\u8D25:",$),_e("\u5931\u8D25\u7684\u539F\u59CB\u5185\u5BB9:",E[1])}}return _e("\u89E3\u6790\u5B8C\u6210\uFF0C\u5171\u627E\u5230",C.length,"\u6761\u547D\u4EE4"),C})(i.message||"");if(c.length===0)return void _e("\u672A\u68C0\u6D4B\u5230 send_message \u547D\u4EE4");_e("\u68C0\u6D4B\u5230\u53D1\u9001\u547D\u4EE4\u6570\u91CF:",c.length);for(const A of c){if(!r[A.app]){_e(`\u8DF3\u8FC7 ${A.app}\uFF0C\u8BE5\u5E94\u7528\u672A\u5F00\u542F`);continue}const p=RT(A);if(p){Rr(Lr(A.app,A.sender),p);continue}await OT(A)}_e("=== \u6240\u6709\u547D\u4EE4\u5904\u7406\u5B8C\u6210 ===")}catch(n){console.error("[AutoMessage] \u83B7\u53D6\u6D88\u606F\u5931\u8D25:",n)}}function QT(a){_e("=== GENERATION_ENDED \u4E8B\u4EF6\u89E6\u53D1 ==="),_e("\u6D88\u606FID:",a);const r=SillyTavern.getCurrentChatId();if(_e("\u804A\u5929ID:",r),(function(s,i){if(!s)return!1;const l=globalThis.__tavern_helper_phone_simulated_generation_map__;if(!l)return!1;const c=Date.now();for(const[p,C]of l)C<=c&&l.delete(p);const A=l.get(`${s}:${i}`);return typeof A=="number"&&A>c})(r,a))return void _e("\u68C0\u6D4B\u5230\u6A21\u62DF GENERATION_ENDED\uFF0C\u5FFD\u7565\u81EA\u52A8\u5904\u7406");ro!==r&&(_e("\u68C0\u6D4B\u5230\u804A\u5929\u5207\u6362\uFF0C\u6E05\u7A7A\u5DF2\u5904\u7406\u6D88\u606F\u96C6\u5408"),ya.clear(),ro=r);const t=`${r}:${a}`,n=Date.now(),o=ya.get(t);o&&n-o<1e3?_e("\u6D88\u606F\u57281000ms\u5185\u5DF2\u5904\u7406\u8FC7\uFF0C\u8DF3\u8FC7"):(ya.set(t,n),setTimeout(()=>{XT(a)},100))}var $n=Fe(5849);function co(a,r,t){return a<r?r:a>t?t:a}function Ao(a){return`improved_phone_floating_button_position_${a||"default"}`}function po(){const a=Jt();return{w:a.innerWidth,h:a.innerHeight}}function wa(a,r){const{w:t,h:n}=po();return{left:co(a.left,0,Math.max(0,t-r)),top:co(a.top,0,Math.max(0,n-r))}}function ZT(a){const r=an(),t=`improved-phone-floating-button-${a.scriptId||"default"}`,n=`improved-phone-floating-button-style-${a.scriptId||"default"}`,o=42;let s=!1,i=!1,l=!1,c=!1,A=0,p=0,C=0,E=0;const $=[],O=()=>{r.getElementById(t)?.remove(),r.getElementById(n)?.remove()},w=X=>{X.style.display=s&&!i?"flex":"none"},S=(X,K)=>{const oe=wa(K,o);X.style.left=`${oe.left}px`,X.style.top=`${oe.top}px`},Z=X=>{const K=H=>{if(!s||i||H.button!==0&&H.pointerType!=="touch")return;l=!0,c=!1,A=H.clientX,p=H.clientY;const se=X.getBoundingClientRect();C=se.left,E=se.top;try{X.setPointerCapture(H.pointerId)}catch{}H.preventDefault(),H.stopPropagation()},oe=H=>{if(!l)return;const se=H.clientX-A,R=H.clientY-p;Math.abs(se)+Math.abs(R)>4&&(c=!0);const y=wa({left:C+se,top:E+R},o);X.style.left=`${y.left}px`,X.style.top=`${y.top}px`,H.preventDefault(),H.stopPropagation()},le=H=>{if(l){l=!1;try{X.releasePointerCapture(H.pointerId)}catch{}if(c){const se=X.getBoundingClientRect();(function(R,y){try{localStorage.setItem(Ao(R),JSON.stringify(y))}catch{}})(a.scriptId,wa({left:se.left,top:se.top},o))}H.preventDefault(),H.stopPropagation()}},ce=H=>{if(s){if(c)return c=!1,H.preventDefault(),void H.stopPropagation();a.onClick(),H.preventDefault(),H.stopPropagation()}};X.addEventListener("pointerdown",K,{passive:!1}),X.addEventListener("pointermove",oe,{passive:!1}),X.addEventListener("pointerup",le,{passive:!1}),X.addEventListener("pointercancel",le,{passive:!1}),X.addEventListener("click",ce,{passive:!1}),$.push(()=>X.removeEventListener("pointerdown",K)),$.push(()=>X.removeEventListener("pointermove",oe)),$.push(()=>X.removeEventListener("pointerup",le)),$.push(()=>X.removeEventListener("pointercancel",le)),$.push(()=>X.removeEventListener("click",ce))},te=()=>{if(!s)return $.splice(0).forEach(oe=>oe()),void O();(()=>{if(r.getElementById(n))return;const oe=r.createElement("style");oe.id=n,oe.textContent=`
      #${CSS.escape(t)} {
        position: fixed;
        width: 42px;
        height: 42px;
        border-radius: 999px;
        border: 1px solid rgba(255, 255, 255, 0.18);
        background: rgba(30, 41, 59, 0.66);
        color: rgba(255, 255, 255, 0.92);
        box-shadow: 0 10px 28px rgba(0, 0, 0, 0.28);
        cursor: pointer;
        z-index: 999998;
        display: flex;
        align-items: center;
        justify-content: center;
        user-select: none;
        -webkit-user-select: none;
        -webkit-tap-highlight-color: transparent;
        touch-action: none;
      }
      #${CSS.escape(t)}:hover { opacity: 0.95; }
      #${CSS.escape(t)}:active { transform: scale(0.96); }
    `,r.head.appendChild(oe)})();const X=(()=>{const oe=r.getElementById(t);if(oe&&oe.tagName==="BUTTON")return oe;const le=r.createElement("button");return le.id=t,le.type="button",le.title="\u6253\u5F00\u624B\u673A",le.setAttribute("aria-label","\u6253\u5F00\u624B\u673A"),le.innerHTML=`
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
        <rect x="7" y="2.5" width="10" height="19" rx="2.2" fill="none" stroke="currentColor" stroke-width="2" />
        <circle cx="12" cy="18" r="1" fill="currentColor" />
      </svg>
    `,r.body.appendChild(le),le})(),K=(function(oe){try{const le=localStorage.getItem(Ao(oe));if(!le)return null;const ce=JSON.parse(le);return typeof ce.left!="number"||typeof ce.top!="number"?null:Number.isFinite(ce.left)&&Number.isFinite(ce.top)?{left:ce.left,top:ce.top}:null}catch{return null}})(a.scriptId);S(X,K??(function(oe){const{w:le,h:ce}=po();return{left:Math.max(16,le-oe-16),top:Math.max(16,ce-oe-16-100)}})(o)),w(X),$.length===0&&(Z(X),(oe=>{const le=Jt(),ce=()=>{const H=oe.getBoundingClientRect();S(oe,{left:H.left,top:H.top})};le.addEventListener("resize",ce),$.push(()=>le.removeEventListener("resize",ce))})(X))};return{setEnabled(X){s=X,te()},setPhoneVisible(X){i=X;const K=r.getElementById(t);K&&w(K)},dispose(){$.splice(0).forEach(X=>X()),O()}}}function HT(a){const r=Te().throttle(()=>{try{(function(n){const o=Array.from(n.querySelectorAll("img[data-msg-avatar-name]"));for(const s of o){const i=s.getAttribute("data-msg-avatar-name")||"",l=String(i).trim();if(!l)continue;const c=(0,Ue.wH)(l);if(c)try{s.src!==c&&(s.src=c),s.loading="lazy",s.decoding="async"}catch{}}})(a),(function(n){const o=Array.from(n.querySelectorAll("img[data-msg-sticker-name]"));for(const s of o){const i=s.getAttribute("data-msg-sticker-name")||"",l=String(i).trim();if(!l)continue;const c=(0,Ue.bX)(l);if(c)try{s.src!==c&&(s.src=c),s.loading="lazy",s.decoding="async"}catch{}}})(a)}catch{}},200);r();const t=new MutationObserver(()=>r());return t.observe(a.body,{childList:!0,subtree:!0}),t}function Co(){try{return typeof getScriptId=="function"?String(getScriptId()):""}catch{return""}}function JT(a,r){let t=!1;const n=()=>{t=!1;const s=Array.from(a.head.querySelectorAll('style, link[rel="stylesheet"]')).map(i=>i.cloneNode(!0));r.replaceChildren(...s),(function(i,l,...c){if(!Da())return;const A=Date.now();A-(Va.get(i)??0)<l||(Va.set(i,A),In(...c))})("style-mirror",500,"styleMirror.syncNow",{sourceStyleCount:a.head.querySelectorAll("style").length,sourceLinkCount:a.head.querySelectorAll('link[rel="stylesheet"]').length,sourceFontLinkCount:a.head.querySelectorAll("link[data-phone-font]").length,clonedCount:s.length})},o=new MutationObserver(()=>{t||(t=!0,Promise.resolve().then(n))});return o.observe(a.head,{childList:!0,subtree:!0,characterData:!0,attributes:!0}),n(),In("styleMirror.created",{targetId:r.id}),{syncNow:n,destroy:()=>o.disconnect()}}async function mo(a){try{const r=String(SillyTavern?.name1||"").trim();if(!r)return;let t=!1;await updateVariablesWith(n=>{const o=n||{},s=Te().get(o,"phone_data");return!s||typeof s!="object"||String(Te().get(s,"user.name")||"").trim()||(Te().set(o,"phone_data.user.name",r),t=!0),o},{type:"character"}),t&&console.info(`[Improved Phone] \u5DF2\u81EA\u52A8\u8865\u9F50\u7528\u6237\u540D(${a}):`,r)}catch(r){console.warn("[Improved Phone] \u81EA\u52A8\u8865\u9F50\u7528\u6237\u540D\u5931\u8D25(\u5FFD\u7565):",r)}}const KT=[{filename:"regex-ab\u9690\u85CF\u624B\u673A1.json",raw:`{
    "id": "59efcad4-d4af-4090-b607-9c1877d86073",
    "scriptName": "Ab\u9690\u85CF\u624B\u673A1",
    "findRegex": "/<phone_module\\\\b[^>]*\\\\btype=\\"([^\\"]*)\\"[^>]*>([\\\\s\\\\S]*?)<\\\\/phone_module>/gs",
    "replaceString": "<details><summary>$1</summary>\\n$2\\n</details>",
    "trimStrings": [],
    "placement": [
        2
    ],
    "disabled": true,
    "markdownOnly": true,
    "promptOnly": false,
    "runOnEdit": true,
    "substituteRegex": 0,
    "minDepth": null,
    "maxDepth": null
}`},{filename:"regex-ab\u9690\u85CF\u624B\u673A2.json",raw:`{
    "id": "28d4825b-2356-4104-80a1-0da99caa7c72",
    "scriptName": "Ab\u9690\u85CF\u624B\u673A2",
    "findRegex": "/<chat_history\\\\b[^>]*\\\\btarget=\\"([^\\"]*)\\"[^>]*>([\\\\s\\\\S]*?)<\\\\/chat_history>/gs",
    "replaceString": "<details><summary>$1</summary>\\n$2\\n</details>",
    "trimStrings": [],
    "placement": [
        2
    ],
    "disabled": true,
    "markdownOnly": true,
    "promptOnly": false,
    "runOnEdit": true,
    "substituteRegex": 0,
    "minDepth": null,
    "maxDepth": null
}`},{filename:"regex-ab\u9690\u85CF\u624B\u673A3.json",raw:`{
    "id": "7b7a4a5d-a280-4fcc-9b6b-d9d6f1e0ebc4",
    "scriptName": "Ab\u9690\u85CF\u624B\u673A3",
    "findRegex": "/(<send_message>[\\\\s\\\\S]*?</send_message>)|(<add_friend>[\\\\s\\\\S]*?</add_friend>)/gs",
    "replaceString": "",
    "trimStrings": [],
    "placement": [
        2
    ],
    "disabled": false,
    "markdownOnly": true,
    "promptOnly": true,
    "runOnEdit": true,
    "substituteRegex": 0,
    "minDepth": null,
    "maxDepth": null
}`}];async function go(){const a=KT.map(({filename:t,raw:n})=>{const o=(function(s){try{const i=JSON.parse(s);return i?.scriptName&&i?.findRegex?i:null}catch{return null}})(n);return o?{filename:t,raw:n,parsed:o}:null}).filter(Boolean);if(a.length===0)return;const r=a.filter(({parsed:t})=>{return n=t,!getTavernRegexes({scope:"all",enable_state:"all"}).some(o=>{const s=o?.script_name??o?.scriptName,i=o?.find_regex??o?.findRegex;return s===n.scriptName||i===n.findRegex||o?.id===n.id});var n});if(r.length!==0){console.info(`[Improved Phone] Missing ${r.length} regex scripts, importing...`),r.forEach(({filename:t,raw:n})=>{try{importRawTavernRegex(t,n)}catch(o){console.warn("[Improved Phone] importRawTavernRegex failed:",t,o)}});try{await updateTavernRegexesWith(t=>{const n=new Set(r.map(i=>i.parsed.id)),o=new Set(r.map(i=>i.parsed.scriptName)),s=new Set(r.map(i=>i.parsed.findRegex));return t.forEach(i=>{const l=i?.script_name??i?.scriptName,c=i?.find_regex??i?.findRegex;(n.has(i.id)||o.has(l)||s.has(c))&&(i.scope="global")}),t})}catch(t){console.warn("[Improved Phone] updateTavernRegexesWith failed (ignore):",t)}}}async function ej(){typeof replaceScriptButtons!="function"&&(globalThis.replaceScriptButtons=()=>{});typeof getButtonEvent!="function"&&(globalThis.getButtonEvent=(n)=>({addEventListener:()=>{}}));console.log("[Improved Phone] Initializing...");const a=(function(){Gt();const K=Ut(),oe=tn.currentId;return K.innerHTML=`
    <div class="auto-message-notification__icon">
      <div class="auto-message-notification__spinner"></div>
    </div>
    <div class="auto-message-notification__content">
      <div class="auto-message-notification__title">\u6B63\u5728\u521D\u59CB\u5316\u5916\u7F6E\u5C0F\u624B\u673A</div>
      <div class="auto-message-notification__message auto-message-notification__message--small">\u4F5C\u8005\uFF1AAbstract \u53D1\u5E03\u4E8Ediscord\u7C7B\u8111/\u65C5\u7A0B</div>
    </div>
    <div class="auto-message-notification__actions">
      <button class="auto-message-notification__btn auto-message-notification__btn--close" id="auto-msg-close">
        <i class="fas fa-times"></i>
      </button>
    </div>
  `,K.querySelector("#auto-msg-close")?.addEventListener("click",()=>{Vn(oe)}),oe})(),r=Co();try{(function(){const K=Co(),oe=an(),{hostId:le}=Kt(K);oe.getElementById(le)?.remove(),document.getElementById((function(ce){return ce?`improved-phone-root-${ce}`:"improved-phone-root"})(K))?.remove(),ea(null)})()}catch(K){console.warn("[Improved Phone] Cleanup error:",K)}if((function(){const K=window.frameElement;K&&(K.style.pointerEvents="none",K.style.background="transparent")})(),(function(){try{const K=localStorage.getItem("improved_phone_import_regex");return K===null||K==="true"}catch{return!0}})()&&await go(),await mo("init_phone"),(function(){try{const K=SillyTavern.getCurrentChatId?.();return!(!K||K==="")}catch{return!1}})()&&!(function(){try{const K=getVariables({type:"character"})||{},oe=Te().get(K,"phone_data");return!(!oe||!Array.isArray(oe.characters)&&!oe.user)}catch{return!1}})()){Or(a),await new Promise(ce=>setTimeout(ce,500));const{loadData:K,loadStickers:oe,importRegex:le}=await new Promise(ce=>{Gt();const H=Ut(),se=tn.currentId,R=(()=>{try{const B=localStorage.getItem("improved_phone_import_regex");return B===null||B==="true"}catch{return!0}})();H.innerHTML=`
      <div class="auto-message-notification__icon auto-message-notification__icon--warning">
        <i class="fas fa-database"></i>
      </div>
      <div class="auto-message-notification__content">
        <div class="auto-message-notification__title-row">
          <div class="auto-message-notification__title">\u672A\u68C0\u6D4B\u5230\u89D2\u8272\u5361\u6570\u636E</div>
          <div class="auto-message-notification__actions">
            <button class="auto-message-notification__btn auto-message-notification__btn--primary" id="auto-msg-confirm">
              \u786E\u8BA4
            </button>
            <button class="auto-message-notification__btn auto-message-notification__btn--close" id="auto-msg-skip">
              \u8DF3\u8FC7
            </button>
          </div>
        </div>
        <div class="auto-message-notification__message">\u662F\u5426\u52A0\u8F7D\u793A\u4F8B\u6570\u636E\uFF1F</div>
        <div class="auto-message-notification__checkboxes">
          <label class="auto-message-notification__checkbox">
            <input type="checkbox" id="load-default-data" checked />
            <span>\u52A0\u8F7D\u9ED8\u8BA4\u6570\u636E</span>
          </label>
          <label class="auto-message-notification__checkbox">
            <input type="checkbox" id="load-default-stickers" checked />
            <span>\u52A0\u8F7D\u9ED8\u8BA4\u8868\u60C5\u5305</span>
          </label>
          <label class="auto-message-notification__checkbox">
            <input type="checkbox" id="import-default-regex" ${R?"checked":""} />
            <span>\u5BFC\u5165\u9ED8\u8BA4\u6B63\u5219\uFF08\u5168\u5C40\uFF09</span>
          </label>
        </div>
      </div>
    `,H.querySelector("#auto-msg-confirm")?.addEventListener("click",()=>{const B=H.querySelector("#load-default-data")?.checked??!1,T=H.querySelector("#load-default-stickers")?.checked??!1,N=H.querySelector("#import-default-regex")?.checked??!0;try{localStorage.setItem("improved_phone_import_regex",String(N))}catch{}Vn(se),ce({loadData:B,loadStickers:T,importRegex:N})}),H.querySelector("#auto-msg-skip")?.addEventListener("click",()=>{Vn(se),ce({loadData:!1,loadStickers:!1,importRegex:R})})});le&&await go(),K&&await(async function(){try{const ce=getVariables({type:"character"})||{},H={...Te().get(ce,"phone_data")||{},user:$n.kQ,characters:$n.hg,randomAvatars:$n.I1,backgrounds:$n.sQ,music:$n.Og,map:$n.Tj,groups:$n.TN,fonts:$n.lG};Te().set(ce,"phone_data",H),await replaceVariables(ce,{type:"character"}),console.info("[Improved Phone] \u5DF2\u52A0\u8F7D\u9ED8\u8BA4\u6570\u636E")}catch(ce){console.error("[Improved Phone] \u52A0\u8F7D\u9ED8\u8BA4\u6570\u636E\u5931\u8D25:",ce)}})(),oe&&await(async function(){try{const ce=getVariables({type:"character"})||{};Te().set(ce,"phone_stickers",Pn),await replaceVariables(ce,{type:"character"}),console.info("[Improved Phone] \u5DF2\u52A0\u8F7D\u9ED8\u8BA4\u8868\u60C5\u5305")}catch(ce){console.error("[Improved Phone] \u52A0\u8F7D\u9ED8\u8BA4\u8868\u60C5\u5305\u5931\u8D25:",ce)}})()}else Or(a);const t=an(),{hostId:n,appRootId:o,styleRootId:s}=Kt(r),i=t.createElement("div");i.id=n,i.style.position="fixed",i.style.inset="0",i.style.zIndex="999999",i.style.pointerEvents="none",i.style.background="transparent",i.style.display="block",t.body.appendChild(i);const l=i.attachShadow({mode:"open"});(function(K){if(K.querySelector('link[href*="font-awesome"]')||K.querySelector('link[href*="fontawesome"]')||K.querySelector('link[href*="cdnjs.cloudflare.com/ajax/libs/font-awesome"]'))return;const oe=K.ownerDocument.createElement("link");oe.rel="stylesheet",oe.href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css",K.appendChild(oe)})(l);const c=t.createElement("div");c.id=s,l.appendChild(c);const A=JT(document,c),p=t.createElement("div");p.id=o,r&&p.setAttribute("script_id",r),l.appendChild(p),ea({scriptId:r,hostDocument:t,hostElement:i,shadowRoot:l,appRoot:p,styleRoot:c}),pe.phone.show=!1;const C=(0,e.createApp)(YT);C.mount(p),A.syncNow();const{displaySettings:E,loadSettings:$}=(0,Cn.X)();$(),pe.phone.show=E.value.showOnInit;const O=ZT({scriptId:r,onClick:()=>{if(pe.phone.show){pe.phone.show=!1;return}try{window.dispatchEvent(new Event("aa-phone-reset"))}catch{}try{const W=l.querySelector(".phone-wrapper");W&&W.style.setProperty("--phone-kb","0px")}catch{}pe.phone.show=!0}});(0,e.watch)(()=>E.value.showFloatingButton,K=>{O.setEnabled(K)},{immediate:!0}),(0,e.watch)(()=>pe.phone.show,K=>{O.setPhoneVisible(K)},{immediate:!0}),window.addEventListener("pagehide",()=>{try{A.destroy()}catch{}try{O.dispose()}catch{}try{C.unmount()}catch{}try{i.remove()}catch{}ea(null)},{once:!0});const w="\u5220\u6700\u540E\u4E00\u5757";replaceScriptButtons([{name:"\u624B\u673A",visible:!0},{name:w,visible:!0},{name:"\u590D\u4F4D",visible:!0},{name:"\u5237\u65B0",visible:!0}]);const S=getButtonEvent("\u624B\u673A");eventOn(S,()=>{pe.phone.show=!pe.phone.show,console.log(`[Improved Phone] Toggled visibility: ${pe.phone.show}`)});const Z=getButtonEvent(w);eventOn(Z,async()=>{const K=getLastMessageId();if(K<0)return void toastr.warning("\u5F53\u524D\u6CA1\u6709\u53EF\u5220\u9664\u7684\u6D88\u606F\u697C\u5C42");let oe="";try{const M=getChatMessages(String(K));M&&M.length>0&&(oe=String(M[0]?.message||""))}catch(M){return console.error("[Improved Phone] Failed to load last message:",M),void toastr.error("\u8BFB\u53D6\u6700\u540E\u4E00\u5C42\u5931\u8D25")}const le=(function(M){const B=[],T=String(M||"");if(!T)return B;const N=[{type:"chat_history",regex:/<chat_history\b[^>]*>[\s\S]*?<\/chat_history>/g},{type:"phone_module",regex:/<phone_module\b[^>]*>[\s\S]*?<\/phone_module>/g}];for(const{type:P,regex:U}of N){let h;for(;(h=U.exec(T))!==null;){const d=typeof h.index=="number"?h.index:-1;if(d<0)continue;const b=String(h[0]||"");B.push({type:P,start:d,end:d+b.length,text:b})}U.lastIndex=0}return B.sort((P,U)=>P.start-U.start),B})(oe);if(le.length===0)return void toastr.warning("\u6700\u540E\u4E00\u5C42\u6CA1\u6709\u53EF\u5220\u9664\u7684\u624B\u673A\u5757\uFF08chat_history / phone_module / auto_payload\uFF09");const ce=!!(function(M){let B=String(M||"");return B?(B=B.replace(/<chat_history\b[^>]*>[\s\S]*?<\/chat_history>/g,""),B=B.replace(/<phone_module\b[^>]*>[\s\S]*?<\/phone_module>/g,""),B.trim()):""})(oe),H=le.length===1&&!ce,se=le[le.length-1],R=H?"\u5220\u9664\u8BE5\u697C\u5C42":"\u4EC5\u5220\u9664\u6700\u540E\u4E00\u5757",y=`${se.type}\uFF08${(function(M){const B=M.indexOf(">"),T=(B>=0?M.slice(0,B+1):M.slice(0,200)).replace(/\s+/g," ").trim(),N=T.match(/\btarget="([^"]+)"/),P=T.match(/\btype="([^"]+)"/),U=[];return N?.[1]&&U.push(`target=${N[1]}`),P?.[1]&&U.push(`type=${P[1]}`),U.length?U.join(", "):T})(se.text)}\uFF09`;if(await SillyTavern.callGenericPopup(`\u786E\u5B9A\u8981${R}\u5417\uFF1F\uFF08\u697C\u5C42 #${K}\uFF09
\u6700\u540E\u4E00\u5757\uFF1A${y}
\u5F53\u524D\u5171 ${le.length} \u5757`,SillyTavern.POPUP_TYPE.CONFIRM,void 0,{okButton:"\u786E\u8BA4",cancelButton:"\u53D6\u6D88"})===SillyTavern.POPUP_RESULT.AFFIRMATIVE)try{if(H)return await deleteChatMessages([K]),toastr.success("\u5DF2\u5220\u9664\u6700\u540E\u4E00\u5C42\u6D88\u606F"),void console.log(`[Improved Phone] Deleted message #${K}`);const M=(function(B,T){if(!T.length)return String(B||"");const N=T[T.length-1],P=String(B||"");let U=P.slice(0,N.start)+P.slice(N.end);return U=U.replace(/\n{3,}/g,`

`).trim(),U})(oe,le);if(!M)return await deleteChatMessages([K]),toastr.success("\u5DF2\u5220\u9664\u6700\u540E\u4E00\u5C42\u6D88\u606F"),void console.log(`[Improved Phone] Deleted message #${K} after trimming empty`);await setChatMessages([{message_id:K,message:M}]),toastr.success("\u5DF2\u5220\u9664\u6700\u540E\u4E00\u5757"),console.log(`[Improved Phone] Removed last block in message #${K}`)}catch(M){console.error("[Improved Phone] Failed to delete message:",M),toastr.error("\u5220\u9664\u5931\u8D25")}});const te=getButtonEvent("\u590D\u4F4D");eventOn(te,()=>{localStorage.removeItem("phone_drag_position"),toastr.success("\u624B\u673A\u4F4D\u7F6E\u5DF2\u590D\u4F4D"),console.log("[Improved Phone] Phone position reset"),window.location.reload()});const X=getButtonEvent("\u5237\u65B0");eventOn(X,()=>{window.location.reload()}),console.log("[AutoMessage] ========================================"),console.log("[AutoMessage] \u521D\u59CB\u5316\u81EA\u52A8\u56DE\u590D\u6A21\u5757"),console.log("[AutoMessage] \u8C03\u8BD5\u6A21\u5F0F:","\u5F00\u542F"),eventOn(tavern_events.GENERATION_ENDED,QT),console.log("[AutoMessage] \u5DF2\u6CE8\u518C\u4E8B\u4EF6: tavern_events.GENERATION_ENDED"),rz(),console.log("[AutoMessage] \u52A0\u597D\u53CB\u6A21\u5757\u5DF2\u521D\u59CB\u5316"),console.log("[AutoMessage] \u521D\u59CB\u5316\u5B8C\u6210"),console.log("[AutoMessage] ========================================"),(0,We.n6)(),console.log("[Improved Phone] Mounted successfully."),console.log("[AA] version 1.0.17")}
(function(){if(globalThis.__aaErrHook)return;globalThis.__aaErrHook=1;const w=typeof window<"u"?window:globalThis;w.addEventListener("error",ev=>{try{const m="[AA]错误:"+(ev&&ev.message||ev)+(ev&&ev.filename?" @"+String(ev.filename).slice(-24)+":"+ev.lineno:"");(w.toastr&&w.toastr.error?w.toastr.error:console.error)(m,6000)}catch{}});w.addEventListener("unhandledrejection",ev=>{try{const r=ev&&ev.reason,m="[AA]异常:"+(r&&r.message||r);(w.toastr&&w.toastr.error?w.toastr.error:console.error)(m,6000)}catch{}});})();
// 插件模式兜底：Slash Runner globals 兼容层已移至 98-shim.js（build 时在 tail 前拼入）
function nj(){try{return typeof eventOn=="function"&&typeof tavern_events<"u"&&!!SillyTavern?.getCurrentChatId}catch{return!1}}(async function(){console.log("[AA] init IIFE reached, guard=",nj());const a=Date.now();for(;!nj();){if(Date.now()-a>15e3)return void console.warn("[Improved Phone] Tavern APIs not ready, aborting init.");await new Promise(n=>setTimeout(n,50))}console.log("[AA] guard passed, initializing");try{await globalThis.__aaMigrateLegacyPhone();}catch(e){}try{await globalThis.__aaNormalizePhoneUrls();}catch(e){}let r="";try{r=String(SillyTavern.getCurrentChatId?.()||"")}catch{r=""}eventOn(tavern_events.CHAT_CHANGED,async n=>{const o=String(n||"");console.log("[Improved Phone] CHAT_CHANGED event fired:",o),o!==r?(r=o,await mo("chat_changed"),So(),globalThis.__aaMigrateLegacyPhone&&globalThis.__aaMigrateLegacyPhone()):console.log("[Improved Phone] CHAT_CHANGED chat_id unchanged, skip reload.")});const t=SillyTavern.getCurrentChatId()||"";console.log("[Improved Phone] Script loaded, initial chat_id:",t),(function(){try{const n=window.parent;n&&n.toastr&&(window.toastr=n.toastr)}catch{}})(),(function(){try{const n=an();if(!n?.body)return;HT(n)}catch(n){console.warn("[InlineMsgStyle] init failed:",n)}})(),(function(){try{if(globalThis.__phoneAbsUrl)return;globalThis.__phoneAbsUrl=function(p){p=String(p==null?"":p);if(!p)return p;if(/^(data:|blob:)/i.test(p))return p;if(/^(tauri|asset|file):\/\/[^/]+\/?/i.test(p))p="/"+p.replace(/^(tauri|asset|file):\/\/[^/]+\/?/i,"");if(/^https?:\/\/(?:localhost|127\.0\.0\.1|0\.0\.0\.0|\[::1\])(?::\d+)?/i.test(p)){try{var __lu=new URL(p);p=__lu.pathname+__lu.search+__lu.hash;}catch(e){}}else if(/^https?:/i.test(p))return p;
/* base 解析：手机图片存在 ST 服务器上（/user-images 等），base 必须取 ST 宿主页 origin。
   扩展(TT)环境下 document.baseURI 指向扩展资源页(tauri://或扩展端口)，会导致相对路径全部404。
   顺序：宿主(parent) origin → 自身 origin → baseURI(仅 http/https)。 */
var base="";function __pick(u){return /^https?:\/\//i.test(u||"")?u:""}
try{if(window.parent&&window.parent!==window)base=__pick(window.parent.location.origin)||__pick(window.parent.location.href)}catch(e){}
if(!base)try{base=__pick(location.origin)||__pick(location.href)}catch(e2){}
if(!base)try{base=__pick(document.baseURI)}catch(e3){}
try{return new URL(p,base||"/").href}catch(e4){return p}};}catch(e){}})(),ej(),(function(){try{var css="*{scrollbar-width:none!important;-ms-overflow-style:none!important}*::-webkit-scrollbar{width:0!important;height:0!important;display:none!important;background:0 0!important;-webkit-appearance:none!important}html,body{overflow-x:hidden!important;scrollbar-width:none!important;-ms-overflow-style:none!important}.phone-wrapper,.phone-container,.phone-screen{overflow-x:hidden!important}.nai-preset-group{margin:0 0 16px!important}.nai-preset-label{display:block!important;font-size:13px!important;font-weight:500!important;color:#64748b!important;margin:0 0 8px!important}.nai-preset-row{display:flex!important;align-items:center!important;gap:6px!important;margin-top:0!important}.nai-preset-select{flex:1 1 auto!important;min-width:0!important;width:auto!important;margin:0!important;height:36px!important;padding:0 12px!important;font-size:14px!important;color:#475569!important;background:#fff!important;border:1px solid rgba(143,184,237,.45)!important;border-radius:10px!important;box-sizing:border-box!important;-webkit-appearance:none!important;appearance:none!important}.nai-preset-btn{width:36px!important;height:36px!important;flex:0 0 36px!important;padding:0!important;border:none!important;border-radius:10px!important;background:linear-gradient(135deg,#8FB8ED,#7AA8E0)!important;color:#fff!important;display:flex!important;align-items:center!important;justify-content:center!important;font-size:14px!important;cursor:pointer!important;box-shadow:0 2px 8px rgba(143,184,237,.25)!important}.nai-preset-btn:active{transform:scale(.95)!important}.nai-preset-btn.danger{background:linear-gradient(135deg,#f87171,#ef4444)!important;box-shadow:0 2px 8px rgba(239,68,68,.25)!important}";var __docs=[];var __push=function(x){if(x&&x.head&&__docs.indexOf(x)<0)__docs.push(x)};__push(an());__push(document);try{window.parent&&window.parent!==window&&__push(window.parent.document)}catch(n1){}try{window.top&&window.top!==window&&__push(window.top.document)}catch(n2){}try{var __fr=document.querySelectorAll("iframe");for(var __fi=0;__fi<__fr.length;__fi++){try{__fr[__fi].contentDocument&&__push(__fr[__fi].contentDocument)}catch(n3){}}}catch(n4){}try{var __pf=window.parent&&window.parent.document;if(__pf){var __fr2=__pf.querySelectorAll("iframe");for(var __fi2=0;__fi2<__fr2.length;__fi2++){try{__fr2[__fi2].contentDocument&&__push(__fr2[__fi2].contentDocument)}catch(n5){}}}}catch(n6){}var __first=__docs[0];for(var __di=0;__di<__docs.length;__di++){var d=__docs[__di];if(d&&d.head&&!d.getElementById("phone-ui-scrollbar-fix")){var st=d.createElement("style");st.id="phone-ui-scrollbar-fix";st.textContent=css;d.head.appendChild(st);if(d===__first){var lk=d.createElement("link");lk.rel="preconnect";lk.href="https://files.catbox.moe";d.head.appendChild(lk)}}}}catch(n){console.warn("[PhoneUI] style init failed:",n)}})(),(function(){var __hookImg=function(doc){try{if(!doc||!doc.addEventListener)return;doc.addEventListener("error",function(e){try{var el=e&&e.target;if(!el||el.tagName!=="IMG"||(el.dataset&&el.dataset.__aaFb))return;var src=el.getAttribute("src")||"";if(!/^https?:\/\//i.test(src)||src.indexOf("/proxy/")===0)return;el.dataset.__aaFb="1";el.src="/proxy/"+encodeURIComponent(src);}catch(e2){}},true);}catch(e){}};try{__hookImg(document)}catch(e){}try{window.parent&&window.parent!==window&&__hookImg(window.parent.document)}catch(e){}try{window.top&&window.top!==window&&__hookImg(window.top.document)}catch(e){}})()})();
