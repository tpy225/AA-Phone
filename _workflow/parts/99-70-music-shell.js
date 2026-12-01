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

;/*O3 活绑定暴露（跨模块共享；getter/setter 复刻单脚本作用域语义）*/
try{Object.defineProperty(globalThis,"Hh",{get:()=>Hh,set:v=>Hh=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"LB",{get:()=>LB,set:v=>LB=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"Ty",{get:()=>Ty,set:v=>Ty=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"ih",{get:()=>ih,set:v=>ih=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"yy",{get:()=>yy,set:v=>yy=v,configurable:true})}catch(__e){}
