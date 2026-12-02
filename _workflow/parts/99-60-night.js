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
		}]),c=(0,e.ref)("all"),A=(0,e.computed)(()=>c.value==="all"?i.value:c.value==="live"?i.value.filter(S=>S.status==="\u76F4\u64AD\u4E2D"):i.value),p=S=>S>=1e4?(S/1e4).toFixed(1)+"w":S>=1e3?(S/1e3).toFixed(1)+"k":S.toString(),C=(0,e.ref)({}),E=S=>`${S.name}::${S.title}`,$=S=>!!C.value[E(S)];async function __lvFlip(rm,d){
			if(!rm)return;const u=globalThis.__phoneImgGen.flip(rm.versions,rm.image,d);if(!u)return;rm.image=u,dn.data&&(dn.data.rooms=[...dn.data.rooms]),await dt("liveList",dn.data)||console.warn("[LiveList] \u7248\u672C\u5207\u6362\u672A\u6301\u4E45\u5316"),toastr.success("\u5DF2\u5207\u6362\u5C01\u9762\u7248\u672C") 
		};async function O(){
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
						});{
							/* 统一版本栈：重生成压栈，旧封面可翻回 */
							const vs=globalThis.__phoneImgGen.pushVers(ce.image,P,ce.versions);vs.vers.length?ce.versions=vs.vers:delete ce.versions 
						}
						ce.image=P,H.rooms=[...H.rooms],await dt("liveList",H)||console.warn("[LiveList] \u672A\u627E\u5230 liveList \u539F\u697C\u5C42\uFF0C\u5C01\u9762\u66F4\u65B0\u4E0D\u4F1A\u6301\u4E45\u5316"),toastr.success("\u5C01\u9762\u5DF2\u66F4\u65B0");try{const $t=globalThis.PF&&globalThis.PF.gallery;if(typeof $t?.add==="function"&&P)$t.add({url:String(P),content:String(ce.title||ce.name||"").slice(0,60),prompt:String(M||"")})}catch($t){}
					}catch(N){
						console.error("[LiveList] \u751F\u56FE\u5931\u8D25:",N),toastr.error("\u751F\u56FE\u5931\u8D25: "+(N instanceof Error?N.message:"\u672A\u77E5\u9519\u8BEF")) 
					}finally{
						C.value[T]=!1 
					} 
				})(te),["stop"]) 
			},[$(te)?((0,e.openBlock)(),(0,e.createElementBlock)("i",Sx)):((0,e.openBlock)(),(0,e.createElementBlock)("i",Dx))],8,Vx)):(0,e.createCommentVNode)("v-if",!0),Array.isArray(te.versions)&&te.versions.length>1?((0,e.openBlock)(),(0,e.createElementBlock)("div",{
				key:1,class:"image-version-nav",onClick:Z[11]||(Z[11]=(0,e.withModifiers)(()=>{},["stop"])) 
			},[(0,e.createElementVNode)("button",{
				class:"image-version-btn",type:"button",onClick:(0,e.withModifiers)(ce=>__lvFlip(te,-1),["stop"]) 
			},[...Z[14]||(Z[14]=[(0,e.createElementVNode)("i",{
				class:"fas fa-chevron-left" 
			},null,-1)])]),(0,e.createElementVNode)("span",{
				class:"image-version-ind" 
			},(0,e.toDisplayString)(globalThis.__phoneImgGen.idxOf(te.versions,te.image)+1)+"/"+(0,e.toDisplayString)(te.versions.length),1),(0,e.createElementVNode)("button",{
				class:"image-version-btn",type:"button",onClick:(0,e.withModifiers)(ce=>__lvFlip(te,1),["stop"]) 
			},[...Z[15]||(Z[15]=[(0,e.createElementVNode)("i",{
				class:"fas fa-chevron-right" 
			},null,-1)])])],2)):(0,e.createCommentVNode)("v-if",!0)]),(0,e.createCommentVNode)(" \u4FE1\u606F\u533A "),(0,e.createElementVNode)("div",zx,[(0,e.createElementVNode)("div",Mx,[(0,e.createElementVNode)("img",{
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
					});{
						/* 统一版本栈：重生成压栈，旧画面可翻回 */
						const vs=globalThis.__phoneImgGen.pushVers(i.value.image,v,i.value.versions);vs.vers.length?i.value.versions=vs.vers:delete i.value.versions
					}
					i.value={...i.value,image:v},await Ta("live",t.streamerName||i.value.streamer,i.value)||console.warn("[LiveRoom] \u672A\u627E\u5230 live \u539F\u697C\u5C42\uFF0C\u753B\u9762\u66F4\u65B0\u4E0D\u4F1A\u6301\u4E45\u5316"),toastr.success("\u753B\u9762\u5DF2\u66F4\u65B0");try{const $t=globalThis.PF&&globalThis.PF.gallery;if(typeof $t?.add==="function"&&v)$t.add({url:String(v),content:String(i.value.title||i.value.streamer||"").slice(0,60),prompt:String(u||"")})}catch($t){}
				}catch(q){
					console.error("[LiveRoom] \u751F\u56FE\u5931\u8D25:",q),toastr.error("\u751F\u56FE\u5931\u8D25: "+(q instanceof Error?q.message:"\u672A\u77E5\u9519\u8BEF")) 
				}finally{
					H.value=!1
				}
			}
		},R=()=>{
			c.value=!c.value
		},__lrFlip=async d=>{
			if(!i.value)return;const v=globalThis.__phoneImgGen.flip(i.value.versions,i.value.image,d);if(!v)return;i.value={...i.value,image:v},await Ta("live",t.streamerName||i.value.streamer,i.value)||console.warn("[LiveRoom] \u7248\u672C\u5207\u6362\u672A\u6301\u4E45\u5316"),toastr.success("\u5DF2\u5207\u6362\u753B\u9762\u7248\u672C")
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
			},[H.value?((0,e.openBlock)(),(0,e.createElementBlock)("i",n1)):((0,e.openBlock)(),(0,e.createElementBlock)("i",e1))],8,Kx)):(0,e.createCommentVNode)("v-if",!0),Array.isArray(i.value.versions)&&i.value.versions.length>1?((0,e.openBlock)(),(0,e.createElementBlock)("div",{
				key:1,class:"image-version-nav",onClick:d[22]||(d[22]=(0,e.withModifiers)(()=>{},["stop"])) 
			},[(0,e.createElementVNode)("button",{
				class:"image-version-btn",type:"button",onClick:d[23]||(d[23]=(0,e.withModifiers)(()=>__lrFlip(-1),["stop"])) 
			},[...d[25]||(d[25]=[(0,e.createElementVNode)("i",{
				class:"fas fa-chevron-left" 
			},null,-1)])]),(0,e.createElementVNode)("span",{
				class:"image-version-ind" 
			},(0,e.toDisplayString)(globalThis.__phoneImgGen.idxOf(i.value.versions,i.value.image)+1)+"/"+(0,e.toDisplayString)(i.value.versions.length),1),(0,e.createElementVNode)("button",{
				class:"image-version-btn",type:"button",onClick:d[24]||(d[24]=(0,e.withModifiers)(()=>__lrFlip(1),["stop"])) 
			},[...d[26]||(d[26]=[(0,e.createElementVNode)("i",{
				class:"fas fa-chevron-right" 
			},null,-1)])])],2)):(0,e.createCommentVNode)("v-if",!0),d[18]||(d[18]=(0,e.createElementVNode)("div",{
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

;/*O3 活绑定暴露（跨模块共享；getter/setter 复刻单脚本作用域语义）*/
try{Object.defineProperty(globalThis,"oh",{get:()=>oh,set:v=>oh=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"ox",{get:()=>ox,set:v=>ox=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"qx",{get:()=>qx,set:v=>qx=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"ux",{get:()=>ux,set:v=>ux=v,configurable:true})}catch(__e){}
