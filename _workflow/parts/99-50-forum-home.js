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

;/*O3 活绑定暴露（跨模块共享；getter/setter 复刻单脚本作用域语义）*/
try{Object.defineProperty(globalThis,"Lf",{get:()=>Lf,set:v=>Lf=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"Mb",{get:()=>Mb,set:v=>Mb=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"rx",{get:()=>rx,set:v=>rx=v,configurable:true})}catch(__e){}
