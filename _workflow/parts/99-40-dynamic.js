const j0={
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
					});{
						/* 统一版本栈：重生成压栈，旧配图可翻回 */
						const vs=globalThis.__phoneImgGen.pushVers(ve.imageUrl,ie,ve.versions);vs.vers.length?ve.versions=vs.vers:delete ve.versions 
					}
					ve.imageUrl=ie,ge.posts=[...ge.posts],globalThis.PF.gallery.add({
						url:ie,content:String(ve.content||"").slice(0,60),prompt:String(L||"") 
					}),await dt("dynamic",ge)||console.warn("[Dynamic] \u672A\u627E\u5230 dynamic \u539F\u697C\u5C42\uFF0C\u751F\u56FE\u7ED3\u679C\u4E0D\u4F1A\u6301\u4E45\u5316"),toastr.success("\u751F\u56FE\u5B8C\u6210") 
				}catch(ee){
					console.error("[Dynamic] \u751F\u56FE\u5931\u8D25:",ee),toastr.error("\u751F\u56FE\u5931\u8D25: "+(ee instanceof Error?ee.message:"\u672A\u77E5\u9519\u8BEF")) 
				}finally{
					le.value[Be]=!1 
				} 
			}
		},__dyFlip=async(Be,ge)=>{
			const ve=Le.data?.posts?.[Be];if(!ve)return;const u=globalThis.__phoneImgGen.flip(ve.versions,ve.imageUrl,ge);if(!u)return;ve.imageUrl=u,Le.data&&(Le.data.posts=[...Le.data.posts]),await dt("dynamic",Le.data)||console.warn("[Dynamic] \u7248\u672C\u5207\u6362\u672A\u6301\u4E45\u5316"),toastr.success("\u5DF2\u5207\u6362\u914D\u56FE\u7248\u672C") 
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
				const L=q(W);if(!L)return void toastr.warning("\u6CA1\u6709\u53EF\u4FDD\u5B58\u7684\u56FE\u7247");const k=globalThis.PF.gallery.add({
					url:L,content:String(W?.image??"").trim() 
				});k.status==="added"?toastr.success("\u5DF2\u4FDD\u5B58\u5230\u56FE\u5E93"):k.status==="exists"?toastr.info("\u8BE5\u56FE\u7247\u5DF2\u5728\u56FE\u5E93\u4E2D"):toastr.error("\u4FDD\u5B58\u5931\u8D25\uFF1A\u56FE\u7247\u4FE1\u606F\u65E0\u6548") 
			})(ve),["stop"]) 
		},[...ge[11]||(ge[11]=[(0,e.createElementVNode)("i",{
			class:"fas fa-bookmark" 
		},null,-1)])],8,Z0)):(0,e.createCommentVNode)("v-if",!0),q(ve)?((0,e.openBlock)(),(0,e.createElementBlock)("img",{
			key:2,src:q(ve),class:"post-image-real",alt:"post image",onLoad:ae=>((W,L)=>{
				const k=L.target;k&&k.naturalWidth&&k.naturalHeight&&(ce.value[W]=`${k.naturalWidth} / ${k.naturalHeight}`) 
			})(Ve,ae) 
		},null,40,H0)):((0,e.openBlock)(),(0,e.createElementBlock)("i",J0)),(0,e.createElementVNode)("div",K0,(0,e.toDisplayString)(ve.image),1),Array.isArray(ve.versions)&&ve.versions.length>1?((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:3,class:"image-version-nav",onClick:ge[30]||(ge[30]=(0,e.withModifiers)(()=>{},["stop"])) 
		},[(0,e.createElementVNode)("button",{
			class:"image-version-btn",type:"button",onClick:(0,e.withModifiers)(ae=>__dyFlip(Ve,-1),["stop"]) 
		},[...ge[33]||(ge[33]=[(0,e.createElementVNode)("i",{
			class:"fas fa-chevron-left" 
		},null,-1)])]),(0,e.createElementVNode)("span",{
			class:"image-version-ind" 
		},(0,e.toDisplayString)(globalThis.__phoneImgGen.idxOf(ve.versions,q(ve))+1)+"/"+(0,e.toDisplayString)(ve.versions.length),1),(0,e.createElementVNode)("button",{
			class:"image-version-btn",type:"button",onClick:(0,e.withModifiers)(ae=>__dyFlip(Ve,1),["stop"]) 
		},[...ge[34]||(ge[34]=[(0,e.createElementVNode)("i",{
			class:"fas fa-chevron-right" 
		},null,-1)])])],2)):(0,e.createCommentVNode)("v-if",!0)],14,O0)):ve.prompt?((0,e.openBlock)(),(0,e.createElementBlock)("div",ef,[(0,e.createElementVNode)("button",{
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

;/*O3 活绑定暴露（跨模块共享；getter/setter 复刻单脚本作用域语义）*/
try{Object.defineProperty(globalThis,"$f",{get:()=>$f,set:v=>$f=v,configurable:true})}catch(__e){}
