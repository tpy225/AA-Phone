const Cc={
	key:0,class:"date-separator" 
},mc={
	class:"date-separator-text" 
},gc={
	class:"system-message" 
},uc={
	class:"system-message-content" 
},fc={
	class:"system-message system-message-with-recall" 
},bc={
	class:"system-wrapper" 
},vc={
	class:"system-message-content" 
},xc={
	class:"system-message system-message-with-recall" 
},hc={
	class:"system-wrapper" 
},Bc={
	class:"system-message-content" 
},yc={
	class:"system-message poke-message" 
},kc={
	class:"poke-wrapper" 
},Ec={
	class:"system-message-content" 
},wc={
	class:"system-wrapper" 
},Fc={
	class:"system-message-content listen-system listen-system-clickable" 
},Nc={
	class:"system-message system-message-with-recall" 
},Vc={
	class:"system-wrapper" 
},Dc={
	class:"system-message-content listen-system" 
},Sc=["src"],zc={
	key:2,class:"avatar-wrapper user-avatar" 
},Mc=["src"],Ic={
	class:"message-wrapper" 
},Tc={
	key:0,class:"message-sender-name" 
},jc={
	key:1,class:"message-sender-name sent-name" 
},Yc={
	key:0,class:"message-content" 
},Gc={
	class:"message-content quote-message-content" 
},Uc={
	class:"quote-card" 
},Wc={
	key:0,class:"quote-header" 
},Pc={
	class:"quote-name" 
},qc={
	class:"quote-snippet" 
},_c={
	class:"quote-body" 
},$c={
	class:"message-content",style:{
		padding:"0",background:"none","box-shadow":"none" 
	} 
},Lc={
	class:"image-container" 
},Rc=["disabled"],Oc={
	key:0,class:"fas fa-redo" 
},Xc={
	key:1,class:"fas fa-spinner fa-spin" 
},Qc=["src"],Zc={
	class:"message-content",style:{
		padding:"0",background:"none","box-shadow":"none" 
	} 
},Hc=["src"],Jc={
	class:"message-content recalled" 
},Kc={
	viewBox:"0 0 24 24",style:{
		width:"14px",height:"14px","margin-right":"4px","vertical-align":"middle" 
	} 
},eA={
	key:0,class:"recalled-tooltip" 
},nA={
	class:"transfer-card-main" 
},tA={
	class:"transfer-card-info" 
},aA={
	class:"transfer-card-amount" 
},rA={
	key:0,class:"transfer-card-status" 
},oA={
	class:"listen-together-header" 
},iA={
	class:"listen-together-info" 
},sA={
	class:"listen-together-label" 
},lA={
	class:"listen-together-hint" 
},cA={
	key:0,class:"listen-together-actions" 
},AA={
	class:"message-content voice-message" 
},dA={
	class:"voice-play-btn" 
},pA={
	key:0,class:"fas fa-play" 
},CA={
	key:1,class:"fas fa-pause" 
},mA={
	class:"voice-duration" 
},gA={
	class:"voice-wave-bars" 
},uA={
	key:0,class:"voice-text-expand" 
},fA={
	class:"voice-text-content" 
},bA={
	class:"message-content location-content",style:{
		padding:"0" 
	} 
},vA={
	class:"location-preview" 
},xA={
	class:"location-right" 
},hA={
	class:"location-address" 
},BA={
	class:"location-distance" 
},yA={
	class:"news-card" 
},kA={
	class:"news-info" 
},EA={
	class:"news-title" 
},wA={
	class:"news-meta" 
},FA={
	class:"news-source-name" 
},NA={
	class:"news-date" 
},VA={
	class:"message-content" 
},DA={
	class:"browser-share" 
},SA={
	class:"browser-share-preview" 
},zA={
	class:"preview-content" 
},MA={
	class:"preview-title" 
},IA={
	class:"preview-meta" 
},TA={
	class:"preview-source" 
},jA={
	class:"preview-description" 
},YA={
	class:"preview-url" 
},GA={
	class:"file-container" 
},UA={
	class:"file-info" 
},WA={
	class:"file-name" 
},PA={
	class:"file-size" 
},qA={
	class:"message-content text-image-content",style:{
		padding:"0",overflow:"hidden" 
	} 
},_A=["disabled"],$A={
	key:0,class:"fas fa-magic" 
},LA={
	key:1,class:"fas fa-spinner fa-spin" 
},RA={
	class:"text-image-hint" 
},OA={
	class:"message-time" 
},XA=(0,e.defineComponent)({
	__name:"MessageItem",props:{
		msg:{},currentChatAvatar:{},isGroup:{
			type:Boolean 
		},userAvatar:{},partnerName:{},sentLabel:{} 
	},emits:["transfer-accept","transfer-reject","transfer-click","recall","edit","poke","listen-accept","listen-reject","showNewsDetail","enter-listen-together","prepare-quote","generate-image","preview-image","show-file-detail","image-version"],setup(a,{
		expose:r,emit:t 
	}){
		const n=a,o=(0,e.computed)(()=>String(n.sentLabel||"\u6211")),s=t,i=()=>{
			s("recall",n.msg.id) 
		},__oE=()=>{
			s("edit",n.msg.id) 
		},l=()=>{
			s("poke") 
		},c=()=>{
			s("listen-accept") 
		},A=()=>{
			s("listen-reject") 
		},p=()=>{
			s("enter-listen-together") 
		},C=(0,e.ref)(!1),E=()=>{
			C.value=!C.value 
		},$=()=>{
			s("generate-image",n.msg) 
		},O=()=>{
			s("show-file-detail",n.msg) 
		},w=()=>{
			const m=String(Z.value||"").trim();if(!m)return void toastr.warning("\u6CA1\u6709\u53EF\u4FDD\u5B58\u7684\u56FE\u7247");const u=globalThis.PF.gallery.add({
				url:m,content:String(n.msg?.description??"").trim(),prompt:String(n.msg?.prompt??"").trim() 
			});u.status==="added"?toastr.success("\u5DF2\u4FDD\u5B58\u5230\u56FE\u5E93"):u.status==="exists"?toastr.info("\u8BE5\u56FE\u7247\u5DF2\u5728\u56FE\u5E93\u4E2D"):toastr.error("\u4FDD\u5B58\u5931\u8D25\uFF1A\u56FE\u7247\u4FE1\u606F\u65E0\u6548") 
		},S=(0,e.computed)(()=>n.msg.type==="sticker"&&n.msg.content?n.msg.content.startsWith("http://")||n.msg.content.startsWith("https://")?n.msg.content:(0,Ue.bX)(n.msg.content)||n.msg.content:""),Z=(0,e.computed)(()=>n.msg.type==="image"&&n.msg.content?(0,Ue.Gf)(n.msg.content)||n.msg.content:""),te=(0,e.computed)(()=>n.msg.type==="image"&&!n.msg.isMe&&!!Z.value),__oVList=(0,e.computed)(()=>Array.isArray(n.msg.versions)?n.msg.versions.filter(q=>typeof q=="string"&&q):[]),__oVIdx=(0,e.computed)(()=>{const q=__oVList.value,L=q.indexOf(n.msg.content);return L>=0?L:q.length-1}),__oVFlip=q=>{const L=__oVList.value;if(L.length<2)return;q=__oVIdx.value+q;q<0||q>=L.length||s("image-version",{msg:n.msg,url:L[q]})},X=(0,e.computed)(()=>{
			if(n.msg.type!=="quote")return"";const m=n.msg.quote;if(!m)return"";const u=String(m.type??"").trim()||"text",G=String(m.content??"").trim();return u==="text"?G:`${(q=>{switch(q){case"image":case"text-image":case"imgdesc":return"[\u56FE\u7247]";case"sticker":return"[\u8868\u60C5]";case"voice":return"[\u8BED\u97F3]";case"file":return"[\u6587\u4EF6]";case"link":case"browser-share":return"[\u94FE\u63A5]";case"location":return"[\u4F4D\u7F6E]";case"news":return"[\u65B0\u95FB]";case"transfer":return"[\u8F6C\u8D26]";default:return`[${q}]`}})(u)}${G}`.trim() 
		}),K=(0,e.ref)(null),oe=(0,e.ref)(!1),le=()=>{
			n.msg.isMe||n.msg.type!=="date-separator"&&(ce(),oe.value=!1,K.value=setTimeout(()=>{
				oe.value=!0,s("prepare-quote",(()=>{
					const m=n.isGroup?n.msg.sender?.name:n.partnerName,u=String(m??n.msg.sender?.name??"\u5BF9\u65B9"),G=String(n.msg.type??"text"),q=String((()=>{
						switch(G){
							case"text":case"sticker":default:return n.msg.content;case"image":return String(n.msg.content??"").startsWith("data:image/")?"\u56FE\u7247":n.msg.content;case"text-image":return n.msg.content||n.msg.description;case"voice":return n.msg.voiceText||n.msg.content;case"file":return n.msg.filename||n.msg.description;case"browser-share":return n.msg.title||n.msg.url||n.msg.description;case"news":return n.msg.title;case"transfer":return n.msg.amount?`\uFFE5${n.msg.amount}`:n.msg.content;case"location":return n.msg.partnerLocation||n.msg.content;case"recalled":return n.msg.originalContent||"\u6B64\u6D88\u606F\u5DF2\u64A4\u56DE" 
						} 
					})()??"").replace(/\s+/g," ").trim();return{
						name:u,type:G,content:q 
					} 
				})()) 
			},450)) 
		},ce=()=>{
			K.value&&(clearTimeout(K.value),K.value=null) 
		},H=m=>{
			oe.value&&(m.preventDefault(),m.stopPropagation(),oe.value=!1) 
		},se=(0,e.ref)(!1);r({
			markProcessed:()=>{
				se.value=!0 
			} 
		});const R=(0,e.ref)(!1),y=(0,e.ref)(!1),M=(0,e.ref)(!1),B=(0,e.ref)(""),T=(0,e.ref)(0);let N=null;const P=(0,e.computed)(()=>{
			const m=n.msg.voiceText||n.msg.content||"";return Math.ceil(m.length/5) 
		}),U=(0,e.computed)(()=>{
			const m=R.value?T.value:P.value;return`${Math.floor(m/60)}:${String(m%60).padStart(2,"0")}` 
		}),h=()=>{
			R.value?(R.value=!1,y.value=!1,N&&(clearInterval(N),N=null)):(R.value=!0,M.value=!0,d()) 
		},d=()=>{
			const m=n.msg.voiceText||n.msg.content||"";if(!m)return void(R.value=!1);B.value="",y.value=!0,T.value=0;let u=0,G=0;N=setInterval(()=>{
				u<m.length?(B.value+=m[u],u++,G++,G>=5&&(T.value++,G=0)):(y.value=!1,R.value=!1,T.value=P.value,N&&(clearInterval(N),N=null)) 
			},200) 
		};(0,e.onUnmounted)(()=>{
			N&&clearInterval(N) 
		}),(0,e.watch)(()=>n.msg.id,()=>{
			R.value=!1,y.value=!1,M.value=!1,B.value="",T.value=0,N&&(clearInterval(N),N=null) 
		});const b=m=>{
			if(!m||!m.includes("."))return"unknown";const u=m.split(".").pop()?.toLowerCase()||"";if(!u)return"unknown";switch(u){
				case"doc":case"docx":return"docx";case"ppt":case"pptx":return"pptx";case"xls":case"xlsx":return"xlsx";case"rar":case"7z":case"zip":return"zip";case"pdf":return"pdf";default:return"unknown" 
			} 
		};return(m,u)=>((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,null,[(0,e.createCommentVNode)(" \u65E5\u671F\u5206\u9694\u7B26 "),a.msg.type==="date-separator"?((0,e.openBlock)(),(0,e.createElementBlock)("div",Cc,[(0,e.createElementVNode)("span",mc,(0,e.toDisplayString)(a.msg.content),1)])):a.msg.type==="call-ended"?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{
			key:1 
		},[(0,e.createCommentVNode)(" \u7CFB\u7EDF\u6D88\u606F - \u5C45\u4E2D\u663E\u793A "),(0,e.createCommentVNode)(" \u901A\u8BDD\u7ED3\u675F "),(0,e.createElementVNode)("div",gc,[(0,e.createElementVNode)("div",uc,[u[4]||(u[4]=(0,e.createElementVNode)("i",{
			class:"fas fa-phone-alt" 
		},null,-1)),(0,e.createTextVNode)(" \u901A\u8BDD\u5DF2\u7ED3\u675F\uFF0C\u65F6\u957F "+(0,e.toDisplayString)(a.msg.duration),1)])])],2112)):a.msg.type==="transfer-accepted"?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{
			key:2 
		},[(0,e.createCommentVNode)(" \u63A5\u53D7\u8F6C\u8D26 "),(0,e.createElementVNode)("div",fc,[(0,e.createElementVNode)("div",bc,[a.msg.isMe&&a.msg.isNewMessage?((0,e.openBlock)(),(0,e.createElementBlock)("button",{
			key:0,class:"recall-btn system-recall-btn",title:"\u64A4\u56DE",onClick:i 
		},[...u[5]||(u[5]=[(0,e.createElementVNode)("i",{
			class:"fas fa-undo-alt" 
		},null,-1)])])):(0,e.createCommentVNode)("v-if",!0),(0,e.createElementVNode)("div",vc,[u[6]||(u[6]=(0,e.createElementVNode)("i",{
			class:"fas fa-check-circle" 
		},null,-1)),(0,e.createTextVNode)(" "+(0,e.toDisplayString)(a.msg.isMe?"\u4F60":"\u5BF9\u65B9")+"\u5DF2\u9886\u53D6\u8F6C\u8D26 \uFFE5"+(0,e.toDisplayString)(a.msg.amount),1)])])])],2112)):a.msg.type==="transfer-rejected"?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{
			key:3 
		},[(0,e.createCommentVNode)(" \u62D2\u7EDD\u8F6C\u8D26 "),(0,e.createElementVNode)("div",xc,[(0,e.createElementVNode)("div",hc,[a.msg.isMe&&a.msg.isNewMessage?((0,e.openBlock)(),(0,e.createElementBlock)("button",{
			key:0,class:"recall-btn system-recall-btn",title:"\u64A4\u56DE",onClick:i 
		},[...u[7]||(u[7]=[(0,e.createElementVNode)("i",{
			class:"fas fa-undo-alt" 
		},null,-1)])])):(0,e.createCommentVNode)("v-if",!0),(0,e.createElementVNode)("div",Bc,[u[8]||(u[8]=(0,e.createElementVNode)("i",{
			class:"fas fa-times-circle" 
		},null,-1)),(0,e.createTextVNode)(" "+(0,e.toDisplayString)(a.msg.isMe?"\u4F60":"\u5BF9\u65B9")+"\u5DF2\u62D2\u7EDD\u8F6C\u8D26 \uFFE5"+(0,e.toDisplayString)(a.msg.amount),1)])])])],2112)):a.msg.type==="poke"?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{
			key:4 
		},[(0,e.createCommentVNode)(" \u6233\u4E00\u6233 "),(0,e.createElementVNode)("div",yc,[(0,e.createElementVNode)("div",kc,[a.msg.isMe&&a.msg.isNewMessage?((0,e.openBlock)(),(0,e.createElementBlock)("button",{
			key:0,class:"recall-btn poke-recall-btn",title:"\u64A4\u56DE",onClick:i 
		},[...u[9]||(u[9]=[(0,e.createElementVNode)("i",{
			class:"fas fa-undo-alt" 
		},null,-1)])])):(0,e.createCommentVNode)("v-if",!0),(0,e.createElementVNode)("div",Ec,[u[10]||(u[10]=(0,e.createElementVNode)("i",{
			class:"fas fa-hand-pointer" 
		},null,-1)),(0,e.createTextVNode)(" "+(0,e.toDisplayString)(a.msg.isMe?"\u4F60":a.partnerName)+" \u6233\u4E86\u6233 "+(0,e.toDisplayString)(a.msg.isMe?a.partnerName:"\u4F60"),1)])])])],2112)):a.msg.type==="listen-accepted"?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{
			key:5 
		},[(0,e.createCommentVNode)(" \u63A5\u53D7\u4E00\u8D77\u542C "),(0,e.createElementVNode)("div",{
			class:"system-message system-message-with-recall",onClick:p 
		},[(0,e.createElementVNode)("div",wc,[a.msg.isMe&&a.msg.isNewMessage?((0,e.openBlock)(),(0,e.createElementBlock)("button",{
			key:0,class:"recall-btn system-recall-btn",title:"\u64A4\u56DE",onClick:(0,e.withModifiers)(i,["stop"]) 
		},[...u[11]||(u[11]=[(0,e.createElementVNode)("i",{
			class:"fas fa-undo-alt" 
		},null,-1)])])):(0,e.createCommentVNode)("v-if",!0),(0,e.createElementVNode)("div",Fc,[u[12]||(u[12]=(0,e.createElementVNode)("i",{
			class:"fas fa-music" 
		},null,-1)),(0,e.createTextVNode)(" "+(0,e.toDisplayString)(a.msg.isMe?"\u4F60":a.partnerName)+"\u63A5\u53D7\u4E86\u4E00\u8D77\u542C\u9080\u8BF7 ",1),u[13]||(u[13]=(0,e.createElementVNode)("span",{
			class:"listen-enter-link" 
		},"\u70B9\u6B64\u8FDB\u5165",-1))])])])],2112)):a.msg.type==="listen-rejected"?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{
			key:6 
		},[(0,e.createCommentVNode)(" \u62D2\u7EDD\u4E00\u8D77\u542C "),(0,e.createElementVNode)("div",Nc,[(0,e.createElementVNode)("div",Vc,[a.msg.isMe&&a.msg.isNewMessage?((0,e.openBlock)(),(0,e.createElementBlock)("button",{
			key:0,class:"recall-btn system-recall-btn",title:"\u64A4\u56DE",onClick:i 
		},[...u[14]||(u[14]=[(0,e.createElementVNode)("i",{
			class:"fas fa-undo-alt" 
		},null,-1)])])):(0,e.createCommentVNode)("v-if",!0),(0,e.createElementVNode)("div",Dc,[u[15]||(u[15]=(0,e.createElementVNode)("i",{
			class:"fas fa-music" 
		},null,-1)),(0,e.createTextVNode)(" "+(0,e.toDisplayString)(a.msg.isMe?"\u4F60":a.partnerName)+"\u62D2\u7EDD\u4E86\u4E00\u8D77\u542C\u9080\u8BF7 ",1)])])])],2112)):((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{
			key:7 
		},[(0,e.createCommentVNode)(" \u666E\u901A\u6D88\u606F "),(0,e.createElementVNode)("div",{
			class:(0,e.normalizeClass)(["message",{
				sent:a.msg.isMe,received:!a.msg.isMe,"group-message":a.isGroup&&!a.msg.isMe,"recalled-message":a.msg.type==="recalled" 
			}]) 
		},[(0,e.createCommentVNode)(" \u64A4\u56DE\u6309\u94AE - \u672A\u6301\u4E45\u5316\u4EC5\u672C\u6B21\u53EF\u64A4\uFF0C\u5DF2\u6301\u4E45\u5316\u53CC\u65B9\u5747\u53EF\u7F16\u8F91/\u5220\u9664 "),((a.msg.isMe&&a.msg.isNewMessage)||a.msg.tavern)?((0,e.openBlock)(),(0,e.createElementBlock)("button",{
			key:0,class:"recall-btn",title:"\u64A4\u56DE",onClick:i
		},[...u[16]||(u[16]=[(0,e.createElementVNode)("i",{
			class:"fas fa-pen"
		},null,-1)])])):(0,e.createCommentVNode)("v-if",!0),(a.msg.tavern&&(a.msg.type==="text"||a.msg.type==="quote"))?((0,e.openBlock)(),(0,e.createElementBlock)("button",{
			key:18,class:"edit-btn",title:"\u7F16\u8F91",onClick:(0,e.withModifiers)(__oE,["stop"]) 
		},[...u[56]||(u[56]=[(0,e.createElementVNode)("i",{
			class:"fas fa-pen" 
		},null,-1)])])):(0,e.createCommentVNode)("v-if",!0),a.msg.isMe?(0,e.createCommentVNode)("v-if",!0):((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:1,class:"avatar-wrapper",title:"\u6233\u4E00\u6233",onClick:l 
		},[(0,e.createElementVNode)("img",{
			src:a.msg.sender?.avatar||a.currentChatAvatar||"",class:"avatar" 
		},null,8,Sc)])),a.msg.isMe&&a.userAvatar?((0,e.openBlock)(),(0,e.createElementBlock)("div",zc,[(0,e.createElementVNode)("img",{
			src:a.userAvatar,class:"avatar" 
		},null,8,Mc)])):(0,e.createCommentVNode)("v-if",!0),(0,e.createElementVNode)("div",Ic,[!a.msg.isMe&&a.isGroup&&a.msg.sender?.name?((0,e.openBlock)(),(0,e.createElementBlock)("div",Tc,(0,e.toDisplayString)(a.msg.sender?.name),1)):(0,e.createCommentVNode)("v-if",!0),a.msg.isMe&&a.isGroup?((0,e.openBlock)(),(0,e.createElementBlock)("div",jc,(0,e.toDisplayString)(o.value),1)):(0,e.createCommentVNode)("v-if",!0),(0,e.createElementVNode)("div",{
			class:"message-bubble-wrapper",onTouchstart:le,onTouchend:ce,onTouchcancel:ce,onMousedown:le,onMouseup:ce,onMouseleave:ce,onClickCapture:H,onContextmenu:u[3]||(u[3]=(0,e.withModifiers)(()=>{},["prevent"])) 
		},[(0,e.createCommentVNode)(" Text Message "),a.msg.type==="text"?((0,e.openBlock)(),(0,e.createElementBlock)("div",Yc,(0,e.toDisplayString)(a.msg.content),1)):a.msg.type==="quote"?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{
			key:1 
		},[(0,e.createCommentVNode)(" Quote Message "),(0,e.createElementVNode)("div",Gc,[(0,e.createElementVNode)("div",Uc,[a.msg.quote?.name?((0,e.openBlock)(),(0,e.createElementBlock)("div",Wc,[(0,e.createElementVNode)("span",Pc,(0,e.toDisplayString)(a.msg.quote?.name),1),u[17]||(u[17]=(0,e.createElementVNode)("i",{
			class:"fas fa-angle-up quote-arrow","aria-hidden":"true" 
		},null,-1))])):(0,e.createCommentVNode)("v-if",!0),(0,e.createElementVNode)("div",qc,(0,e.toDisplayString)(X.value),1)]),(0,e.createElementVNode)("div",_c,(0,e.toDisplayString)(a.msg.content),1)])],2112)):a.msg.type==="image"?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{
			key:2 
		},[(0,e.createCommentVNode)(" Image Message "),(0,e.createElementVNode)("div",$c,[(0,e.createElementVNode)("div",Lc,[te.value?((0,e.openBlock)(),(0,e.createElementBlock)("button",{
			key:0,class:"image-save-btn",title:"\u4FDD\u5B58\u5230\u56FE\u5E93",onClick:(0,e.withModifiers)(w,["stop"]) 
		},[...u[18]||(u[18]=[(0,e.createElementVNode)("i",{
			class:"fas fa-bookmark" 
		},null,-1)])])):(0,e.createCommentVNode)("v-if",!0),a.msg.prompt?((0,e.openBlock)(),(0,e.createElementBlock)("button",{
			key:1,class:(0,e.normalizeClass)(["text-image-generate-btn",{
				loading:a.msg.isGeneratingImage 
			}]),disabled:a.msg.isGeneratingImage,title:"\u91CD\u65B0\u751F\u56FE",onClick:(0,e.withModifiers)($,["stop"]) 
		},[a.msg.isGeneratingImage?((0,e.openBlock)(),(0,e.createElementBlock)("i",Xc)):((0,e.openBlock)(),(0,e.createElementBlock)("i",Oc))],10,Rc)):(0,e.createCommentVNode)("v-if",!0),Z.value?((0,e.openBlock)(),(0,e.createElementBlock)("img",{
			key:2,src:Z.value,class:"image-message",onClick:u[0]||(u[0]=G=>{
				return q=Z.value,console.log("[MessageItem] handleImageClick called, url:",q),void(q&&(s("preview-image",q),console.log("[MessageItem] preview-image event emitted")));var q 
			}) 
		},null,8,Qc)):(0,e.createCommentVNode)("v-if",!0),__oVList.value.length>1?((0,e.createElementVNode)("div",{key:3,class:"image-version-nav",onClick:u[57]||(u[57]=(0,e.withModifiers)(()=>{},["stop"]))},[(0,e.createElementVNode)("button",{class:"image-version-btn",disabled:__oVIdx.value<=0,onClick:u[58]||(u[58]=(0,e.withModifiers)(()=>__oVFlip(-1),["stop"]))},[...u[60]||(u[60]=[(0,e.createElementVNode)("i",{class:"fas fa-chevron-left"},null,-1)])]),(0,e.createElementVNode)("span",{class:"image-version-ind"},(0,e.toDisplayString)(__oVIdx.value+1)+"/"+(0,e.toDisplayString)(__oVList.value.length),1),(0,e.createElementVNode)("button",{class:"image-version-btn",disabled:__oVIdx.value>=__oVList.value.length-1,onClick:u[59]||(u[59]=(0,e.withModifiers)(()=>__oVFlip(1),["stop"]))},[...u[61]||(u[61]=[(0,e.createElementVNode)("i",{class:"fas fa-chevron-right"},null,-1)])])],2)):(0,e.createCommentVNode)("v-if",!0)])])],2112)):a.msg.type==="sticker"?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{
			key:3 
		},[(0,e.createCommentVNode)(" Sticker Message "),(0,e.createElementVNode)("div",Zc,[S.value?((0,e.openBlock)(),(0,e.createElementBlock)("img",{
			key:0,src:S.value,style:{
				"max-width":"120px","border-radius":"8px" 
			} 
		},null,8,Hc)):(0,e.createCommentVNode)("v-if",!0)])],2112)):a.msg.type==="recalled"?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{
			key:4 
		},[(0,e.createCommentVNode)(" Recalled Message "),(0,e.createElementVNode)("div",Jc,[((0,e.openBlock)(),(0,e.createElementBlock)("svg",Kc,[...u[19]||(u[19]=[(0,e.createElementVNode)("path",{
			fill:"currentColor",d:"M12,2C17.53,2 22,6.47 22,12C22,17.53 17.53,22 12,22C6.47,22 2,17.53 2,12C2,6.47 6.47,2 12,2M15.59,7L12,10.59L8.41,7L7,8.41L10.59,12L7,15.59L8.41,17L12,13.41L15.59,17L17,15.59L13.41,12L17,8.41L15.59,7Z" 
		},null,-1)])])),u[21]||(u[21]=(0,e.createTextVNode)(" \u6B64\u6D88\u606F\u5DF2\u64A4\u56DE ",-1)),a.msg.originalContent?((0,e.openBlock)(),(0,e.createElementBlock)("div",eA,[u[20]||(u[20]=(0,e.createElementVNode)("div",{
			style:{
				"font-weight":"bold","margin-bottom":"4px" 
			} 
		},"\u539F\u59CB\u6D88\u606F\u5185\u5BB9\uFF1A",-1)),(0,e.createElementVNode)("div",null,(0,e.toDisplayString)(a.msg.originalContent),1)])):(0,e.createCommentVNode)("v-if",!0)])],2112)):a.msg.type==="transfer"?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{
			key:5 
		},[(0,e.createCommentVNode)(" Transfer Message "),(0,e.createElementVNode)("div",{
			class:(0,e.normalizeClass)(["transfer-card",{
				processed:se.value,sent:a.msg.isMe 
			}]),onClick:u[1]||(u[1]=G=>!a.msg.isMe&&!se.value&&void(se.value||s("transfer-click",n.msg))) 
		},[(0,e.createElementVNode)("div",nA,[u[22]||(u[22]=(0,e.createElementVNode)("div",{
			class:"transfer-card-icon" 
		},[(0,e.createElementVNode)("i",{
			class:"fas fa-exchange-alt" 
		})],-1)),(0,e.createElementVNode)("div",tA,[(0,e.createElementVNode)("div",aA,"\uFFE5"+(0,e.toDisplayString)(a.msg.amount),1),a.msg.isMe||se.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",rA,(0,e.toDisplayString)(a.msg.isMe?"\u5DF2\u8F6C\u8D26":"\u5DF2\u6536\u6B3E"),1)):(0,e.createCommentVNode)("v-if",!0)])]),u[23]||(u[23]=(0,e.createElementVNode)("div",{
			class:"transfer-card-footer" 
		},[(0,e.createElementVNode)("div",{
			class:"transfer-card-footer-label" 
		},"\u8F6C\u8D26")],-1))],2)],2112)):a.msg.type==="listen-together"?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{
			key:6 
		},[(0,e.createCommentVNode)(" Listen Together Message "),(0,e.createElementVNode)("div",{
			class:(0,e.normalizeClass)(["listen-together-card",{
				sent:a.msg.isMe 
			}]) 
		},[(0,e.createElementVNode)("div",oA,[u[24]||(u[24]=(0,e.createElementVNode)("div",{
			class:"listen-together-icon" 
		},[(0,e.createElementVNode)("i",{
			class:"fas fa-headphones" 
		})],-1)),(0,e.createElementVNode)("div",iA,[(0,e.createElementVNode)("div",sA,(0,e.toDisplayString)(a.msg.isMe?"\u9080\u8BF7\u4E00\u8D77\u542C":"\u9080\u8BF7\u4F60\u4E00\u8D77\u542C"),1),(0,e.createElementVNode)("div",lA,(0,e.toDisplayString)(a.msg.isMe?"\u7B49\u5F85\u5BF9\u65B9\u54CD\u5E94":"\u662F\u5426\u52A0\u5165\u97F3\u4E50\u623F\u95F4"),1)]),u[25]||(u[25]=(0,e.createElementVNode)("div",{
			class:"listen-together-wave" 
		},[(0,e.createElementVNode)("span"),(0,e.createElementVNode)("span"),(0,e.createElementVNode)("span")],-1))]),(0,e.createCommentVNode)(" \u5BF9\u65B9\u53D1\u9001\u7684\u6D88\u606F\u663E\u793A\u6309\u94AE "),a.msg.isMe?(0,e.createCommentVNode)("v-if",!0):((0,e.openBlock)(),(0,e.createElementBlock)("div",cA,[(0,e.createElementVNode)("button",{
			class:"listen-btn reject",onClick:A 
		},[...u[26]||(u[26]=[(0,e.createElementVNode)("i",{
			class:"fas fa-times" 
		},null,-1),(0,e.createTextVNode)(" \u62D2\u7EDD ",-1)])]),(0,e.createElementVNode)("button",{
			class:"listen-btn accept",onClick:c 
		},[...u[27]||(u[27]=[(0,e.createElementVNode)("i",{
			class:"fas fa-check" 
		},null,-1),(0,e.createTextVNode)(" \u63A5\u53D7 ",-1)])])]))],2)],2112)):a.msg.type==="voice"?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{
			key:7 
		},[(0,e.createCommentVNode)(" Voice Message "),(0,e.createElementVNode)("div",AA,[(0,e.createElementVNode)("div",{
			class:(0,e.normalizeClass)(["voice-message-container",{
				playing:R.value 
			}]),onClick:h 
		},[(0,e.createElementVNode)("div",dA,[R.value?((0,e.openBlock)(),(0,e.createElementBlock)("i",CA)):((0,e.openBlock)(),(0,e.createElementBlock)("i",pA))]),(0,e.createElementVNode)("div",mA,(0,e.toDisplayString)(U.value),1),(0,e.createElementVNode)("div",gA,[((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(5,G=>(0,e.createElementVNode)("span",{
			key:G 
		})),64))])],2),(0,e.createCommentVNode)(" \u4E0B\u65B9\u6269\u5C55\u7684\u6587\u5B57\u533A\u57DF "),M.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",uA,[(0,e.createElementVNode)("span",fA,(0,e.toDisplayString)(B.value),1)])):(0,e.createCommentVNode)("v-if",!0)])],2112)):a.msg.type==="location"?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{
			key:8 
		},[(0,e.createCommentVNode)(" Location Message "),(0,e.createElementVNode)("div",bA,[(0,e.createElementVNode)("div",vA,[u[29]||(u[29]=(0,e.createElementVNode)("div",{
			class:"location-left" 
		},[(0,e.createElementVNode)("div",{
			class:"location-icon" 
		},"\u{1F4CD}")],-1)),(0,e.createElementVNode)("div",xA,[u[28]||(u[28]=(0,e.createElementVNode)("div",{
			class:"location-title" 
		},"\u4F4D\u7F6E\u5171\u4EAB\u4E2D",-1)),(0,e.createElementVNode)("div",hA,(0,e.toDisplayString)(a.msg.partnerLocation||"\u672A\u77E5\u4F4D\u7F6E"),1),(0,e.createElementVNode)("div",BA,"\u8DDD\u79BB\u4F60 "+(0,e.toDisplayString)(a.msg.distance),1)]),u[30]||(u[30]=(0,e.createElementVNode)("div",{
			class:"location-arrow" 
		},"\u203A",-1))])])],2112)):a.msg.type==="news"?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{
			key:9 
		},[(0,e.createCommentVNode)(" News Message "),(0,e.createElementVNode)("div",{
			class:"message-content news-message-content",onClick:u[2]||(u[2]=G=>m.$emit("showNewsDetail",a.msg)) 
		},[(0,e.createElementVNode)("div",yA,[u[32]||(u[32]=(0,e.createElementVNode)("div",{
			class:"news-icon" 
		},[(0,e.createElementVNode)("i",{
			class:"fa-solid fa-newspaper" 
		})],-1)),(0,e.createElementVNode)("div",kA,[(0,e.createElementVNode)("div",EA,(0,e.toDisplayString)(a.msg.title),1),(0,e.createElementVNode)("div",wA,[(0,e.createElementVNode)("span",FA,(0,e.toDisplayString)(a.msg.source),1),u[31]||(u[31]=(0,e.createElementVNode)("span",{
			class:"news-dot" 
		},"\xB7",-1)),(0,e.createElementVNode)("span",NA,(0,e.toDisplayString)(a.msg.publishDate),1)])]),u[33]||(u[33]=(0,e.createElementVNode)("div",{
			class:"news-arrow" 
		},[(0,e.createElementVNode)("i",{
			class:"fa-solid fa-chevron-right" 
		})],-1))])])],2112)):a.msg.type==="browser-share"?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{
			key:10 
		},[(0,e.createCommentVNode)(" Browser Share "),(0,e.createElementVNode)("div",VA,[(0,e.createElementVNode)("div",DA,[u[35]||(u[35]=(0,e.createElementVNode)("div",{
			class:"browser-share-header" 
		},[(0,e.createElementVNode)("svg",{
			class:"browser-share-icon",viewBox:"0 0 24 24",width:"16",height:"16" 
		},[(0,e.createElementVNode)("path",{
			fill:"currentColor",d:"M17.9 17.39c-.26-.8-1.01-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39M11 19.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" 
		})]),(0,e.createElementVNode)("span",{
			class:"browser-share-title" 
		},"\u6D4F\u89C8\u5206\u4EAB")],-1)),(0,e.createElementVNode)("div",SA,[(0,e.createElementVNode)("div",zA,[(0,e.createElementVNode)("div",MA,(0,e.toDisplayString)(a.msg.title),1),(0,e.createElementVNode)("div",IA,[(0,e.createElementVNode)("span",TA,(0,e.toDisplayString)(a.msg.source),1),u[34]||(u[34]=(0,e.createElementVNode)("span",{
			class:"preview-time" 
		},"\u521A\u521A\u6D4F\u89C8",-1))]),(0,e.createElementVNode)("div",jA,(0,e.toDisplayString)(a.msg.description),1),(0,e.createElementVNode)("div",YA,(0,e.toDisplayString)(a.msg.url),1)])])])])],2112)):a.msg.type==="file"?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{
			key:11 
		},[(0,e.createCommentVNode)(" File Message "),(0,e.createElementVNode)("div",{
			class:"message-content file-message-content",onClick:O 
		},[(0,e.createElementVNode)("div",GA,[(0,e.createElementVNode)("div",{
			class:(0,e.normalizeClass)(["file-icon",b(a.msg.filename)]) 
		},[...u[36]||(u[36]=[(0,e.createElementVNode)("svg",{
			viewBox:"0 0 24 24",fill:"white" 
		},[(0,e.createElementVNode)("path",{
			d:"M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z" 
		})],-1)])],2),(0,e.createElementVNode)("div",UA,[(0,e.createElementVNode)("div",WA,(0,e.toDisplayString)(a.msg.filename),1),(0,e.createElementVNode)("div",PA,(0,e.toDisplayString)(a.msg.filesize),1)])])])],2112)):a.msg.type==="text-image"?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{
			key:12 
		},[(0,e.createCommentVNode)(" Text Image Message (imgdesc) - \u5E26\u906E\u7F69\u7684\u56FE\u7247\u63CF\u8FF0 "),(0,e.createElementVNode)("div",qA,[(0,e.createElementVNode)("div",{
			class:"text-image-container",onClick:E 
		},[a.msg.prompt?((0,e.openBlock)(),(0,e.createElementBlock)("button",{
			key:0,class:(0,e.normalizeClass)(["text-image-generate-btn",{
				loading:a.msg.isGeneratingImage 
			}]),disabled:a.msg.isGeneratingImage,title:"\u751F\u56FE",onClick:(0,e.withModifiers)($,["stop"]) 
		},[a.msg.isGeneratingImage?((0,e.openBlock)(),(0,e.createElementBlock)("i",LA)):((0,e.openBlock)(),(0,e.createElementBlock)("i",$A))],10,_A)):(0,e.createCommentVNode)("v-if",!0),(0,e.createCommentVNode)(" \u906E\u7F69\u5C42 "),(0,e.createElementVNode)("div",{
			class:(0,e.normalizeClass)(["text-image-mask",{
				revealed:C.value 
			}]) 
		},[u[37]||(u[37]=(0,e.createElementVNode)("div",{
			class:"text-image-icon" 
		},[(0,e.createElementVNode)("i",{
			class:"fas fa-image" 
		})],-1)),(0,e.createElementVNode)("div",RA,(0,e.toDisplayString)(C.value?"\u70B9\u51FB\u9690\u85CF":"\u70B9\u51FB\u67E5\u770B\u56FE\u7247\u63CF\u8FF0"),1)],2),(0,e.createCommentVNode)(" \u6587\u5B57\u5185\u5BB9 "),(0,e.createElementVNode)("div",{
			class:(0,e.normalizeClass)(["text-image-text",{
				revealed:C.value 
			}]) 
		},(0,e.toDisplayString)(a.msg.content||a.msg.description),3)])])],2112)):((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{
			key:13 
		},[(0,e.createCommentVNode)(" Fallback "),u[38]||(u[38]=(0,e.createElementVNode)("div",{
			class:"message-content" 
		},"[\u672A\u77E5\u6D88\u606F\u7C7B\u578B]",-1))],2112))],32),(0,e.createElementVNode)("div",OA,(0,e.toDisplayString)(a.msg.time),1)])],2)],2112))],2112)) 
	} 
});
Fe(8090);
const sa=(0,Ye.A)(XA,[["__scopeId","data-v-5b3ad491"]]),QA={
	class:"voice-call" 
},ZA={
	class:"call-container" 
},HA={
	class:"avatar-container" 
},JA={
	class:"avatar-wrapper" 
},KA=["src"],ed={
	class:"caller-info" 
},nd={
	class:"caller-name" 
},td={
	class:"call-timer" 
},ad={
	key:0,class:"loading-indicator" 
},rd={
	key:0,class:"waiting-reply-container" 
},od={
	class:"inner-thoughts" 
},id={
	class:"call-controls" 
},sd={
	class:"modal-content" 
},ld={
	class:"modal-buttons" 
},cd=(0,e.defineComponent)({
	__name:"VoiceCall",props:{
		callData:{},isConnecting:{
			type:Boolean 
		},isWaitingReply:{
			type:Boolean 
		} 
	},emits:["end","reply"],setup(a,{
		emit:r 
	}){
		const t=a,n=r,o=(0,e.ref)(0),s=(0,e.ref)(!1),i=(0,e.ref)(!1),l=(0,e.ref)(""),c=(0,e.ref)([]),A=(0,e.ref)(null);let p=null,C=null;const E=(0,e.computed)(()=>{
			const X=Math.floor(o.value/60),K=o.value%60;return`${String(X).padStart(2,"0")}:${String(K).padStart(2,"0")}` 
		}),$=()=>{
			p=setInterval(()=>{
				o.value++ 
			},1e3) 
		},O=()=>{
			p&&(clearInterval(p),p=null) 
		},w=()=>{
			const X=t.callData.content.split(`
`).filter(le=>le.trim());let K=0;const oe=()=>{
				K<X.length&&(c.value.push(X[K]),K++,(0,e.nextTick)(()=>{
					A.value&&(A.value.scrollTop=A.value.scrollHeight) 
				}),C=setTimeout(oe,1500+1e3*Math.random())) 
			};C=setTimeout(oe,500) 
		},S=()=>{
			O(),n("end",E.value) 
		},Z=()=>{
			s.value=!s.value 
		},te=()=>{
			l.value.trim()&&(n("reply",l.value.trim()),l.value=""),i.value=!1 
		};return(0,e.onMounted)(()=>{
			t.isConnecting||($(),w()) 
		}),(0,e.onUnmounted)(()=>{
			O(),C&&clearTimeout(C) 
		}),(0,e.watch)(()=>t.isConnecting,(X,K)=>{
			K&&!X&&(o.value=0,c.value=[],$(),w()) 
		}),(0,e.watch)(()=>t.callData.content,()=>{
			t.isConnecting||(c.value=[],C&&clearTimeout(C),w()) 
		}),(X,K)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",QA,[(0,e.createElementVNode)("div",ZA,[(0,e.createCommentVNode)(" \u5934\u50CF\u533A\u57DF "),(0,e.createElementVNode)("div",HA,[K[4]||(K[4]=(0,e.createElementVNode)("div",{
			class:"avatar-decoration" 
		},null,-1)),(0,e.createElementVNode)("div",JA,[(0,e.createElementVNode)("img",{
			src:a.callData.avatar,class:"avatar",alt:"Caller Avatar" 
		},null,8,KA)])]),(0,e.createCommentVNode)(" \u901A\u8BDD\u4FE1\u606F "),(0,e.createElementVNode)("div",ed,[(0,e.createElementVNode)("div",nd,"\u2727 "+(0,e.toDisplayString)(a.callData.name)+" \u2727",1),(0,e.createElementVNode)("div",td,(0,e.toDisplayString)(a.isConnecting?"\u63A5\u901A\u4E2D...":E.value),1)]),(0,e.createCommentVNode)(" \u9996\u6B21\u63A5\u901A\u52A0\u8F7D\u6307\u793A\u5668 "),a.isConnecting?((0,e.openBlock)(),(0,e.createElementBlock)("div",ad,[...K[5]||(K[5]=[(0,e.createElementVNode)("div",{
			class:"loading-dots" 
		},[(0,e.createElementVNode)("span"),(0,e.createElementVNode)("span"),(0,e.createElementVNode)("span")],-1),(0,e.createElementVNode)("p",null,"\u6B63\u5728\u8FDE\u63A5\u901A\u8BDD...",-1)])])):((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{
			key:1 
		},[(0,e.createCommentVNode)(" \u5DF2\u63A5\u901A\u540E\u7684\u5185\u5BB9\u533A\u57DF "),(0,e.createCommentVNode)(" \u7B49\u5F85\u56DE\u590D\u65F6\uFF1A\u663E\u793A\u7B49\u5F85\u6307\u793A\u5668\u66FF\u6362\u5185\u5BB9\u533A\u57DF "),a.isWaitingReply?((0,e.openBlock)(),(0,e.createElementBlock)("div",rd,[...K[6]||(K[6]=[(0,e.createElementVNode)("div",{
			class:"waiting-reply-indicator" 
		},[(0,e.createElementVNode)("div",{
			class:"waiting-dots" 
		},[(0,e.createElementVNode)("span"),(0,e.createElementVNode)("span"),(0,e.createElementVNode)("span")]),(0,e.createElementVNode)("p",null,"\u5BF9\u65B9\u6B63\u5728\u601D\u8003...")],-1)])])):((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{
			key:1 
		},[(0,e.createCommentVNode)(" \u6B63\u5E38\u663E\u793A\uFF1A\u5185\u5FC3\u60F3\u6CD5\u548C\u901A\u8BDD\u5185\u5BB9 "),(0,e.createCommentVNode)(" \u5185\u5FC3\u60F3\u6CD5 "),(0,e.createElementVNode)("div",od,(0,e.toDisplayString)(a.callData.thought),1),(0,e.createCommentVNode)(" \u901A\u8BDD\u5185\u5BB9 "),(0,e.createElementVNode)("div",{
			ref_key:"conversationBox",ref:A,class:"conversation-box" 
		},[((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(c.value,(oe,le)=>((0,e.openBlock)(),(0,e.createElementBlock)("p",{
			key:le,class:"conversation-line" 
		},(0,e.toDisplayString)(oe),1))),128))],512)],64))],64)),(0,e.createCommentVNode)(" \u63A7\u5236\u6309\u94AE "),(0,e.createElementVNode)("div",id,[(0,e.createElementVNode)("button",{
			class:"control-button",onClick:K[0]||(K[0]=oe=>i.value=!0) 
		},[...K[7]||(K[7]=[(0,e.createElementVNode)("i",{
			class:"fas fa-microphone" 
		},null,-1)])]),(0,e.createElementVNode)("button",{
			class:"control-button end-call",onClick:S 
		},[...K[8]||(K[8]=[(0,e.createElementVNode)("i",{
			class:"fas fa-phone-slash" 
		},null,-1)])]),(0,e.createElementVNode)("button",{
			class:(0,e.normalizeClass)(["control-button",{
				active:s.value 
			}]),onClick:Z 
		},[(0,e.createElementVNode)("i",{
			class:(0,e.normalizeClass)(s.value?"fas fa-volume-mute":"fas fa-volume-up") 
		},null,2)],2)])]),(0,e.createCommentVNode)(" \u8F93\u5165\u5F39\u7A97 "),i.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:0,class:"modal-overlay",onClick:K[3]||(K[3]=(0,e.withModifiers)(oe=>i.value=!1,["self"])) 
		},[(0,e.createElementVNode)("div",sd,[K[9]||(K[9]=(0,e.createElementVNode)("h2",null,"\u8BF7\u8BB2\u8BDD",-1)),(0,e.withDirectives)((0,e.createElementVNode)("textarea",{
			"onUpdate:modelValue":K[1]||(K[1]=oe=>l.value=oe),placeholder:"\u8F93\u5165\u4F60\u60F3\u8BF4\u7684\u8BDD...",class:"voice-input" 
		},null,512),[[e.vModelText,l.value]]),(0,e.createElementVNode)("div",ld,[(0,e.createElementVNode)("button",{
			class:"modal-btn cancel",onClick:K[2]||(K[2]=oe=>i.value=!1) 
		},"\u53D6\u6D88"),(0,e.createElementVNode)("button",{
			class:"modal-btn confirm",onClick:te 
		},"\u786E\u8BA4")])])])):(0,e.createCommentVNode)("v-if",!0)])) 
	} 
});
Fe(7357);
const ir=(0,Ye.A)(cd,[["__scopeId","data-v-2357b198"]]);
var Pn=Fe(8366);
const Ad={
	class:"chat-header" 
},dd={
	class:"header-left" 
},pd=["src"],Cd={
	class:"header-text" 
},md={
	class:"header-status" 
},gd={
	key:0 
},ud={
	class:"profile-modal" 
},fd={
	class:"profile-header" 
},bd={
	class:"profile-name" 
},vd={
	key:0,class:"profile-emotion" 
},xd={
	class:"profile-emotion-value" 
},hd={
	key:1,class:"profile-location" 
},Bd={
	class:"profile-content" 
},yd={
	key:0,class:"profile-section" 
},kd={
	class:"profile-section-content" 
},Ed={
	key:1,class:"profile-section" 
},wd={
	class:"profile-section-content" 
},Fd={
	class:"profile-buttons" 
},Nd={
	key:0,class:"message received typing-message" 
},Vd={
	class:"avatar-wrapper" 
},Dd=["src"],Sd={
	class:"message-wrapper" 
},zd={
	key:0,class:"message-sender-name" 
},Md={
	key:1,class:"function-bar" 
},Id={
	key:2,class:"sticker-picker" 
},Td={
	class:"sticker-grid" 
},jd=["onClick"],Yd=["src","alt","title"],Gd={
	key:3,class:"emoji-picker-container" 
},Ud={
	class:"emoji-grid" 
},Wd=["onClick"],Pd={
	key:4,class:"extend-input-panel listen-together-invite-panel" 
},qd={
	key:5,class:"extend-input-panel" 
},_d={
	class:"extend-input-body" 
},$d={
	key:6,class:"extend-input-panel" 
},Ld={
	class:"extend-input-body" 
},Rd={
	key:7,class:"extend-input-panel" 
},Od={
	class:"extend-input-body chat-gallery-body" 
},Xd={
	key:0,class:"chat-gallery-empty" 
},Qd={
	key:1,class:"chat-gallery-grid" 
},Zd=["onClick"],Hd=["src"],Jd={
	key:0,class:"chat-gallery-caption" 
},Kd={
	key:8,class:"extend-input-panel transfer-panel" 
},ep={
	class:"transfer-input-group" 
},np={
	class:"transfer-field" 
},tp={
	class:"transfer-amount-wrapper" 
},ap={
	class:"transfer-field" 
},rp={
	key:9,class:"extend-input-panel file-panel" 
},op={
	class:"file-input-group" 
},ip={
	class:"file-field" 
},sp={
	class:"file-field" 
},lp={
	class:"file-field" 
},cp={
	class:"chat-input" 
},Ap={
	key:0,class:"generating-indicator" 
},dp={
	key:0,class:"quote-input-preview" 
},pp=["title"],Cp={
	class:"chat-input-row" 
},mp={
	class:"transfer-modal" 
},gp={
	class:"transfer-modal-amount" 
},up={
	key:0,class:"transfer-modal-note" 
},fp={
	class:"note-content" 
},bp={
	class:"news-modal" 
},vp={
	class:"news-modal-content" 
},xp={
	class:"news-modal-title" 
},hp={
	class:"news-modal-meta" 
},Bp={
	class:"news-modal-source" 
},yp={
	class:"news-modal-date" 
},kp={
	key:0,class:"news-modal-keydata" 
},Ep={
	key:1,class:"news-modal-body" 
},wp={
	class:"news-modal-stats" 
},Fp={
	class:"stat-item" 
},Np={
	class:"stat-item" 
},Vp={
	class:"stat-item" 
},Dp={
	class:"file-modal" 
},Sp={
	class:"file-modal-header" 
},zp={
	class:"file-modal-content" 
},Mp={
	class:"file-modal-name" 
},Ip={
	class:"file-modal-meta" 
},Tp={
	class:"file-modal-size" 
},jp={
	key:0,class:"file-modal-time" 
},Yp={
	key:0,class:"file-modal-desc" 
},Gp={
	class:"file-modal-desc-content" 
},Up=(0,e.defineComponent)({
	__name:"ChatDetail",emits:["back"],setup(a,{
		emit:r 
	}){
		const{
			isActive:t 
		}=Nt(),n=()=>(0,We.NX)(),o=r,s=(0,Ue.ar)(),i=(()=>{
			try{
				const he=getVariables({
					type:"character" 
				}),de=Te().get(he,"phone_data");if(de?.user)return de.user 
			}catch(he){
				console.warn("\u65E0\u6CD5\u4ECE\u89D2\u8272\u53D8\u91CF\u52A0\u8F7D\u7528\u6237\u6570\u636E:",he) 
			}
			return null 
		})(),l=(0,e.computed)(()=>i?.avatar||s.user?.avatar||""),c=()=>{
			pe.chat.activeConversationId=null,o("back") 
		},A=(0,e.computed)(()=>{
			const he=pe.chat.activeConversationId;if(!he)return null;const de=pe.chat.chatList.find(De=>De.id===he);return de&&de.type==="single"?{
				id:de.id,name:de.name,avatar:de.avatar,type:"single" 
			}:null 
		}),p=(0,e.ref)([]),C=(0,e.ref)(""),E=(0,e.ref)(null),$=he=>String(he??"").replace(/\s+/g," ").trim(),O=(he,de)=>{
			const De=String(he||"text").trim()||"text",je=$(de);return je?De==="text"?je:`${($e=>{switch($e){case"image":case"imgdesc":case"text-image":return"[\u56FE\u7247]";case"sticker":return"[\u8868\u60C5]";case"voice":return"[\u8BED\u97F3]";case"file":return"[\u6587\u4EF6]";case"link":case"browser-share":return"[\u94FE\u63A5]";case"location":return"[\u4F4D\u7F6E]";case"news":return"[\u65B0\u95FB]";case"transfer":return"[\u8F6C\u8D26]";default:return`[${$e}]`}})(De)}${je}`:"" 
		},w=(0,e.computed)(()=>{
			if(!E.value)return"";const he=$(E.value.name),de=O(E.value.type,E.value.content);return he?`${he}: ${de}`:de 
		}),S=he=>{
			E.value={
				name:$(he?.name),type:String(he?.type??"text"),content:$(he?.content) 
			} 
		},Z=()=>{
			E.value=null 
		},te=(0,e.ref)(null),X=(0,e.ref)(!1),K=(0,e.ref)(null),oe=(0,e.ref)(!1),le=(0,e.ref)(null),ce=(0,e.ref)(!1),H=(0,e.ref)(!1),se=(0,e.ref)(!1),R=(0,e.ref)(!1),y=(0,e.ref)(!1),M=(0,e.ref)(!1),B=(0,e.ref)(!1),T=(0,e.ref)(!1),N=(0,e.ref)(!1),P=(0,e.ref)(""),U=(0,e.ref)(""),h=(0,e.ref)(""),d=(0,e.ref)(""),b=(0,e.ref)(""),m=(0,e.ref)(""),u=(0,e.ref)(""),G=(0,e.ref)(null),q=(0,e.ref)([]);function v(he){
			if(!he||typeof he!="object")return null;const de=String(he.url??"").trim();return de?{
				url:de,content:String(he.content??"").trim() 
			}:null 
		}
		const x=(0,e.ref)(null),f=(0,e.ref)(!1),D=(0,e.ref)(!1),Y=(0,e.ref)(0);let j=0,g=0,F=null;const J=he=>{
			he==="reroll"?__oRerollLast():Date.now()<Y.value||Kn(he!=="listen-together"?he:"listen-together") 
		},re=he=>{
			if(he.pointerType!=="mouse"||he.button!==0)return;const de=x.value;de&&(D.value=!0,f.value=!1,j=he.clientX,g=de.scrollLeft,F=he.pointerId) 
		},Ce=he=>{
			if(!D.value||F!==he.pointerId)return;const de=x.value;if(!de)return;const De=he.clientX-j;!f.value&&Math.abs(De)>6&&(f.value=!0,Y.value=Date.now()+350),f.value&&(de.scrollLeft=g-De,he.preventDefault()) 
		},Ee=he=>{
			D.value&&(F!==null&&F!==he.pointerId||(D.value=!1,f.value=!1,F=null)) 
		},fe=["\u{1F600}","\u{1F603}","\u{1F604}","\u{1F601}","\u{1F606}","\u{1F605}","\u{1F923}","\u{1F602}","\u{1F642}","\u{1F60A}","\u{1F607}","\u{1F970}","\u{1F60D}","\u{1F929}","\u{1F618}","\u{1F617}","\u{1F61A}","\u{1F619}","\u{1F972}","\u{1F60B}","\u{1F61B}","\u{1F61C}","\u{1F92A}","\u{1F61D}","\u{1F911}","\u{1F917}","\u{1F92D}","\u{1F92B}","\u{1F914}","\u{1F910}","\u{1F928}","\u{1F610}","\u{1F611}","\u{1F636}","\u{1F60F}","\u{1F612}","\u{1F644}","\u{1F62C}","\u{1F925}","\u{1F60C}","\u{1F614}","\u{1F62A}","\u{1F924}","\u{1F634}","\u{1F637}","\u{1F912}","\u{1F915}","\u{1F922}","\u{1F92E}","\u{1F927}","\u{1F975}","\u{1F976}","\u{1F974}","\u{1F635}","\u{1F92F}","\u{1F920}","\u{1F973}","\u{1F978}","\u{1F60E}","\u{1F913}","\u{1F9D0}","\u{1F615}","\u{1F61F}","\u{1F641}","\u2639\uFE0F","\u{1F62E}","\u{1F62F}","\u{1F632}","\u{1F633}","\u{1F97A}","\u{1F626}","\u{1F627}","\u{1F628}","\u{1F630}","\u{1F625}","\u{1F622}","\u{1F62D}","\u{1F631}","\u{1F616}","\u{1F623}","\u{1F61E}","\u{1F613}","\u{1F629}","\u{1F62B}","\u{1F971}","\u{1F624}","\u{1F621}","\u{1F620}","\u{1F92C}","\u{1F608}","\u{1F47F}","\u{1F480}","\u2620\uFE0F","\u{1F4A9}","\u{1F921}","\u{1F479}","\u2764\uFE0F","\u{1F9E1}","\u{1F49B}","\u{1F49A}","\u{1F499}","\u{1F49C}","\u{1F5A4}","\u{1F90D}","\u{1F494}","\u2763\uFE0F","\u{1F495}","\u{1F49E}","\u{1F493}","\u{1F497}","\u{1F496}","\u{1F498}","\u{1F44D}","\u{1F44E}","\u{1F44A}","\u270A","\u{1F91B}","\u{1F91C}","\u{1F44F}","\u{1F64C}","\u{1F450}","\u{1F932}","\u{1F91D}","\u{1F64F}","\u270C\uFE0F","\u{1F91E}","\u{1F91F}","\u{1F918}"],ne=(0,e.ref)((()=>{
			try{
				const he=getVariables({
					type:"character" 
				}),de=Te().get(he,"phone_sticker_library");if(de&&Array.isArray(de)&&de.length>0)return de 
			}catch(he){
				console.warn("[ChatDetail] \u65E0\u6CD5\u4ECE\u89D2\u8272\u53D8\u91CF\u52A0\u8F7D\u8868\u60C5\u5305:",he) 
			}
			return[...Pn] 
		})()),I=(0,e.computed)(()=>{
			if(!A.value)return null;const he=(0,Ue.nC)(A.value.name),de=le.value;return{
				name:de?.name||he?.name||A.value.name,avatar:he?.avatar||A.value.avatar,chatBg:he?.chatBg,emotion:de?.emotion||he?.emotion,location:de?.location||he?.location,state:de?.state||he?.state,thought:de?.thought||he?.thought 
			} 
		}),Q=()=>{
			(0,e.nextTick)(()=>{
				te.value&&(te.value.scrollTop=te.value.scrollHeight) 
			}) 
		};(0,e.watch)(()=>pe.chat.activeConversationId,he=>{
			if(he&&A.value){
				const de=A.value.name,De=(0,Ue.IS)(de,100);if(De.length>0){
					le.value=De[De.length-1].info;const je=[];let $e=0;for(const Oe of De)Oe.info.date&&je.push({
						id:`date-${Oe.messageId}`,type:"date-separator",content:Oe.info.date,time:Oe.info.time||"",isMe:!1 
					}),Oe.messages.forEach((sn,An)=>{
						const un=(0,Ue.MI)(sn,$e++);un.tavern={
							messageId:Oe.messageId,blockIndex:Oe.blockIndex,messageIndex:An 
						},je.push(un) 
					});p.value=je,console.info("[ChatDetail] Loaded",De.length,"floors,",je.length,"messages for",de) 
				}else p.value=[],le.value=null,console.info("[ChatDetail] No messages found for",de);pe.pendingShareMessage&&(p.value.push(pe.pendingShareMessage),console.info("[ChatDetail] Added pending share message:",pe.pendingShareMessage),pe.pendingShareMessage=null) 
			}else p.value=[],le.value=null;Q()
		},{
			immediate:!0
		});try{let __swT=0;eventOn(tavern_events.MESSAGE_SWIPED,()=>{const now=Date.now();if(now-__swT<300)return;__swT=now;const id=pe.chat.activeConversationId;if(!id||!A.value||A.value.type!=="single")return;const cur=id;pe.chat.activeConversationId=null,(0,e.nextTick)(()=>{pe.chat.activeConversationId=cur})})}catch(__e){}const be=()=>{
			if(!C.value.trim())return;const he=n();E.value?(p.value.push({
				id:Date.now().toString(),content:C.value,time:he,isMe:!0,type:"quote",quote:{
					name:E.value.name,type:E.value.type,content:E.value.content 
				},isNewMessage:!0 
			}),E.value=null):p.value.push({
				id:Date.now().toString(),content:C.value,time:he,isMe:!0,type:"text",isNewMessage:!0 
			}),C.value="",Q() 
		},Se=async()=>{
			await(async function(he){
				const de=he||pe.chat.activeConversationId;if(console.info("[Store] startCall - id:",de),!de)return console.warn("[Store] startCall - \u6CA1\u6709\u4F1A\u8BDDID"),!1;const De=pe.chat.chatList.find(je=>je.id===de);if(console.info("[Store] startCall - chatItem:",De),!De||De.type!=="single")return console.warn("[Store] startCall - \u627E\u4E0D\u5230\u79C1\u804A\u6570\u636E\u6216\u4E0D\u662F\u79C1\u804A"),!1;pe.call.active=!0,pe.call.isConnecting=!0,pe.call.isWaitingReply=!1,pe.call.error=null,pe.call.data={
					name:De.name,avatar:De.avatar,thought:"\u6B63\u5728\u63A5\u901A\u4E2D...",content:"\u8BF7\u7A0D\u5019..." 
				},console.info("[Store] Call starting with:",De.name);try{
					const{
						fetchVoiceCallDataFromAi:je,loadApiConfigForView:$e 
					}=await Promise.resolve().then(Fe.bind(Fe,112)),Oe=$e("voiceCall");if(!Oe.url||!Oe.key||!Oe.model)return pe.call.error="\u8BF7\u5148\u5728\u8BBE\u7F6E\u4E2D\u914D\u7F6E API",pe.call.data.thought="\u65E0\u6CD5\u63A5\u901A",pe.call.data.content="\u8BF7\u5148\u5728\u8BBE\u7F6E\u4E2D\u914D\u7F6E API",pe.call.isConnecting=!1,!1;const sn=await je(De.name);if(sn.success&&sn.data){
						const An=sn.data;pe.call.data={
							name:An.name||De.name,avatar:De.avatar,thought:An.thought||"\u901A\u8BDD\u4E2D...",content:An.content||"\u901A\u8BDD\u5DF2\u63A5\u901A..." 
						},console.info("[Store] Call data loaded:",pe.call.data),await Wn("call",De.name,{
							name:pe.call.data.name,thought:pe.call.data.thought,content:pe.call.data.content 
						}) 
					}else pe.call.error=sn.error||"\u83B7\u53D6\u901A\u8BDD\u6570\u636E\u5931\u8D25",pe.call.data.thought="\u901A\u8BDD\u8FDE\u63A5\u5931\u8D25",pe.call.data.content=sn.error||"\u65E0\u6CD5\u83B7\u53D6\u901A\u8BDD\u5185\u5BB9",console.error("[Store] Call data load failed:",sn.error) 
				}catch(je){
					pe.call.error=je instanceof Error?je.message:"\u901A\u8BDD\u65F6\u53D1\u751F\u672A\u77E5\u9519\u8BEF",pe.call.data.thought="\u901A\u8BDD\u51FA\u9519",pe.call.data.content="\u901A\u8BDD\u65F6\u53D1\u751F\u9519\u8BEF\uFF0C\u8BF7\u91CD\u8BD5",console.error("[Store] Call error:",je) 
				}finally{
					pe.call.isConnecting=!1 
				}
				return!0 
			})()?console.info("[ChatDetail] Call started"):console.warn("[ChatDetail] Failed to start call") 
		},Be=he=>{
			pe.call.active=!1,pe.call.isConnecting=!1,pe.call.isWaitingReply=!1,pe.call.error=null,pe.call.data=null,console.info("[Store] Call ended");const de=n();p.value.push({
				id:Date.now().toString(),type:"call-ended",time:de,isMe:!1,duration:he 
			}),Q(),console.info("[ChatDetail] Call ended, duration:",he) 
		},ge=async he=>{
			console.info("[ChatDetail] User said during call:",he),await(async function(de){
				if(!pe.call.active||!pe.call.data)return;const De=pe.call.data.name;pe.call.isWaitingReply=!0;try{
					const{
						fetchVoiceCallDataFromAi:je 
					}=await Promise.resolve().then(Fe.bind(Fe,112)),$e=await je(De,de);if($e.success&&$e.data){
						const Oe=$e.data;pe.call.data.thought=Oe.thought||pe.call.data.thought,pe.call.data.content=Oe.content||"",console.info("[Store] Call reply loaded"),await Wn("call",De,{
							name:pe.call.data.name,thought:pe.call.data.thought,content:pe.call.data.content 
						}) 
					} 
				}catch(je){
					console.error("[Store] Call reply error:",je) 
				}finally{
					pe.call.isWaitingReply=!1 
				} 
			})(he) 
		},ve=(0,e.ref)(!1),Ve=(0,e.ref)(null),ae=new Map,W=(0,e.ref)(!1),L=(0,e.ref)(null),k=he=>{
			L.value=he,W.value=!0 
		},ee=()=>{
			W.value=!1 
		},ie=(0,e.ref)(!1),V=(0,e.ref)(null),Ae=he=>{
			V.value=he,ie.value=!0 
		},ye=()=>{
			ie.value=!1 
		},xe=he=>{
			if(!he||!he.includes("."))return"unknown";switch(he.split(".").pop()?.toLowerCase()||""){
				case"doc":case"docx":return"docx";case"ppt":case"pptx":return"pptx";case"xls":case"xlsx":return"xlsx";case"rar":case"7z":case"zip":return"zip";case"pdf":return"pdf";default:return"unknown" 
			} 
		},ke=((0,e.ref)(""),he=>{
			Ft(he) 
		}),ze=he=>{
			Ve.value=he,ve.value=!0 
		},ue=()=>{
			ve.value=!1 
		},me=()=>{
			if(!Ve.value)return;const he=n();p.value.push({
				id:Date.now().toString(),type:"transfer-accepted",time:he,isMe:!0,isNewMessage:!0,amount:Ve.value.amount 
			});const de=ae.get(Ve.value.id);de?.markProcessed&&de.markProcessed(),ue(),Q(),console.info("[ChatDetail] Transfer accepted:",Ve.value.amount) 
		},we=()=>{
			if(!Ve.value)return;const he=n();p.value.push({
				id:Date.now().toString(),type:"transfer-rejected",time:he,isMe:!0,isNewMessage:!0,amount:Ve.value.amount 
			});const de=ae.get(Ve.value.id);de?.markProcessed&&de.markProcessed(),ue(),Q(),console.info("[ChatDetail] Transfer rejected:",Ve.value.amount) 
		},Me=()=>{
			const he=n();p.value.push({
				id:Date.now().toString(),type:"listen-accepted",time:he,isMe:!0,isNewMessage:!0 
			}),Q(),console.info("[ChatDetail] Listen together accepted") 
		},Ge=()=>{
			const he=n();p.value.push({
				id:Date.now().toString(),type:"listen-rejected",time:he,isMe:!0,isNewMessage:!0 
			}),Q(),console.info("[ChatDetail] Listen together rejected") 
		},Ne=()=>{
			A.value&&(pe.listenTogetherPartner={
				name:A.value.name,avatar:A.value.avatar 
			},pe.activeApp="listen-together",console.info("[ChatDetail] Enter listen together with:",A.value.name)) 
		},Pe=()=>{
			pe.chat.showProfile=!0,console.info("[ChatDetail] Show profile page") 
		},qe=()=>{
			oe.value=!1,pe.chat.showProfile=!0,console.info("[ChatDetail] Navigate to profile page from modal") 
		},Ze=()=>{
			ce.value=!ce.value,ce.value||(H.value=!1,se.value=!1,R.value=!1,y.value=!1,M.value=!1,B.value=!1,T.value=!1,N.value=!1,G.value=null) 
		},mn=(0,e.ref)(!1),He=()=>{
			(0,kn.lP)(),mn.value=!1,X.value=!1,toastr.info("\u5DF2\u505C\u6B62\u751F\u6210") 
		},Re=async()=>{
			if(!A.value)return void toastr.warning("\u8BF7\u5148\u9009\u62E9\u804A\u5929\u5BF9\u8C61");if(mn.value)return void toastr.info("\u6B63\u5728\u751F\u6210\u4E2D\uFF0C\u8BF7\u7A0D\u5019...");const he=A.value.name;console.info("[ChatDetail] \u5F00\u59CB\u5237\u65B0\uFF0C\u76EE\u6807:",he);const de=p.value.filter(je=>je.isNewMessage&&je.isMe&&je.type!=="date-separator"),De=de.map(je=>uo(je));console.info("[ChatDetail] \u7528\u6237\u6D88\u606F:",De),mn.value=!0,X.value=!0;try{
				const je=await(0,wn.fetchPrivateChatDataFromAi)(he,De);if(!je.success)return void toastr.error(je.error||"AI \u751F\u6210\u5931\u8D25");const $e=je.data;console.info("[ChatDetail] AI \u8FD4\u56DE\u6570\u636E:",$e);const Oe=Xe=>{
					if(!Xe||typeof Xe!="object"||!Xe.sender||typeof Xe.sender!="object")return Xe;const Un=Xe.sender.name;return Un?{
						...Xe,sender:{
							name:String(Un) 
						} 
					}:{
						...Xe,sender:void 0 
					} 
				},sn=($e.messages||[]).map(Oe);if(sn.length===0)return void toastr.warning("AI \u672A\u8FD4\u56DE\u6709\u6548\u6D88\u606F");const An=[];for(const Xe of de)An.push(Oe(fo(Xe)));An.push(...sn);const un=$e.date||(0,We.I)(),Dn=sn.find(Xe=>Xe&&typeof Xe=="object"&&Xe.time!=null),zn=String($e.time??Dn?.time??"").trim()||(0,We.NX)();for(const Xe of An)Xe.me&&(Xe.time=zn);const Mn={
					name:$e.name||he,date:un,time:zn,emotion:$e.emotion,location:$e.location,state:$e.state,thought:$e.thought,messages:An 
				},lt=`<chat_history target="${he}" type="private">
${Qe().stringify(Mn)}</chat_history>`,Et=(0,Cn.Q)();let Ln=null;if(Et.chatAppendToLastMessage){
					const Xe=getLastMessageId();if(Xe>=0){
						const Un=getChatMessages(String(Xe));if(Un&&Un.length>0){
							const Yn=Un[0].message+`

`+lt;await setChatMessages([{
								message_id:Xe,message:Yn 
							}]),console.info("[ChatDetail] \u5DF2\u8FFD\u52A0\u5230\u697C\u5C42",Xe),Ln=Xe 
						} 
					} 
				}else await createChatMessages([{
					role:"assistant",message:lt,is_hidden:!1 
				}]),console.info("[ChatDetail] \u5DF2\u4FDD\u5B58\u5230\u65B0\u697C\u5C42"),Ln=getLastMessageId();Et.emitGenerationEnded&&typeof Ln=="number"&&Ln>=0&&await(0,Sa.B)(Ln);const ct=(0,Ue.IS)(he,100);if(ct.length>0){
					le.value=ct[ct.length-1].info;const Xe=[];let Un=0;for(const Yn of ct)Yn.info.date&&Xe.push({
						id:`date-${Yn.messageId}`,type:"date-separator",content:Yn.info.date,time:Yn.info.time||"",isMe:!1 
					}),Yn.messages.forEach((ko,Eo)=>{
						const Fa=(0,Ue.MI)(ko,Un++);Fa.tavern={
							messageId:Yn.messageId,blockIndex:Yn.blockIndex,messageIndex:Eo 
						},Xe.push(Fa) 
					});p.value=Xe,console.info("[ChatDetail] \u91CD\u65B0\u52A0\u8F7D\u4E86",ct.length,"\u5C42\u6D88\u606F") 
				}
				Q(),toastr.success("\u751F\u6210\u5B8C\u6210") 
			}catch(je){
				console.error("[ChatDetail] \u5237\u65B0\u5931\u8D25:",je),toastr.error("\u751F\u6210\u5931\u8D25: "+(je instanceof Error?je.message:"\u672A\u77E5\u9519\u8BEF")) 
			}finally{
				mn.value=!1,X.value=!1 
			} 
		},gn=async(he,de,De)=>{
			const je=getChatMessages(String(de.messageId));if(!je||je.length===0)throw new Error("\u627E\u4E0D\u5230\u8981\u66F4\u65B0\u7684\u9152\u9986\u697C\u5C42");const $e=String(je[0].message||""),Oe=String(he??"").replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),sn=new RegExp(`<chat_history[^>]*\\btarget="${Oe}"[^>]*\\btype="private"[^>]*>([\\s\\S]*?)</chat_history>`,"g"),An=[];let un;for(;(un=sn.exec($e))!==null;)An.push({
				kind:"legacy",start:un.index,end:sn.lastIndex,full:un[0],yaml:un[1]||"" 
			});sn.lastIndex=0;const Dn=An[de.blockIndex];if(!Dn)throw new Error("\u672A\u627E\u5230\u5BF9\u5E94\u7684 chat_history \u5757");const zn=Qe().parse(String(Dn.yaml||"").trim());De(zn);const Mn=Qe().stringify(zn).trim(),lt=Dn.full.indexOf(">")+1,Et=`${lt>0?Dn.full.slice(0,lt):`<chat_history target="${he}" type="private">`}
${Mn}
</chat_history>`,Ln=$e.slice(0,Dn.start)+Et+$e.slice(Dn.end);await setChatMessages([{
				message_id:de.messageId,message:Ln 
			}]) 
		},cn=async he=>{
			if(!A.value||!he||he.type!=="text-image"&&he.type!=="image"||he.isGeneratingImage)return;if(!he.prompt)return void toastr.warning("\u8BE5\u6D88\u606F\u6CA1\u6709 prompt\uFF0C\u65E0\u6CD5\u751F\u56FE");if(!he.tavern)return void toastr.error("\u65E0\u6CD5\u5B9A\u4F4D\u8BE5\u6D88\u606F\u6240\u5728\u697C\u5C42\uFF0C\u65E0\u6CD5\u4FDD\u5B58\u751F\u56FE\u7ED3\u679C");const pre=(0,Fn.IG.prepare)("chat",he.prompt);if(!pre.ok)return void toastr.warning(pre.error);const sn=he.type==="image",__oPrev=String(he.content||"").trim(),An=String(he.description??"").trim()||(he.type==="text-image"?String(he.content??"").trim():"");he.isGeneratingImage=!0;try{
				await(0,e.nextTick)();const{
					imageUrl:Dn 
				}=await(0,Fn.IG.run)(pre,{
					uploadCharacterName:A.value.name 
				});await gn(A.value.name,he.tavern,zn=>{
					if(!zn||typeof zn!="object")throw new Error("chat_history \u5185\u5BB9\u4E3A\u7A7A\u6216\u683C\u5F0F\u9519\u8BEF");if(!Array.isArray(zn.messages))throw new Error("chat_history.messages \u4E0D\u662F\u6570\u7EC4");const Mn=zn.messages[he.tavern.messageIndex];if(!Mn||typeof Mn!="object")throw new Error("\u672A\u627E\u5230\u8981\u66F4\u65B0\u7684\u6D88\u606F");Mn.t="image",Mn.prompt=he.prompt??null,An&&(Mn.desc=An);const vr=globalThis.__phoneImgGen.pushVers(__oPrev,Dn,Mn.vers);vr.vers.length?Mn.vers=vr.vers:delete Mn.vers,Mn.c=Dn 
				}),he.type="image",he.content=Dn,he.versions=globalThis.__phoneImgGen.pushVers(__oPrev,Dn,he.versions).vers,An&&(he.description=An),p.value=[...p.value],toastr.success(sn?"\u5DF2\u91CD\u65B0\u751F\u56FE":"\u751F\u56FE\u5B8C\u6210") 
			}catch(un){
				console.error("[ChatDetail] \u751F\u56FE\u5931\u8D25:",un),toastr.error("\u751F\u56FE\u5931\u8D25: "+(un instanceof Error?un.message:"\u672A\u77E5\u9519\u8BEF")) 
			}finally{
				he.isGeneratingImage=!1 
			} 
		},__oVSet=async __oP=>{
			const he=__oP&&__oP.msg,de=__oP&&__oP.url;if(!he||!de)return;if(!he.tavern)return void toastr.error("无法定位该消息所在楼层，不能切换版本");if(!A.value)return;try{
				const De=__phoneMsgBlockApply(A.value.name,he.tavern,__oData=>{const je=__oData&&Array.isArray(__oData.messages)?__oData.messages[he.tavern.messageIndex]:null;if(!je||typeof je!=="object")throw new Error("未找到该消息");je.c=de;},"private");await setChatMessages([{message_id:he.tavern.messageId,message:De}]);he.content=de,p.value=[...p.value],toastr.success("已切换图片版本")
			}catch(__oErr){console.error("[ChatDetail] 切换图片版本失败:",__oErr);toastr.error("切换失败: "+(__oErr instanceof Error?__oErr.message:"未知错误"))}
		},Bn=he=>{
			const de=p.value.findIndex(De=>De.id===he);if(de===-1)return;const De=p.value[de];
			if(!De.tavern){p.value.splice(de,1);console.info("[ChatDetail] Message recalled:",he);return}
			if(!A.value)return;const __oName=A.value.name,__oLast=!p.value.some(__oM=>__oM.tavern&&(__oM.tavern.messageId>De.tavern.messageId||(__oM.tavern.messageId===De.tavern.messageId&&__oM.tavern.blockIndex>De.tavern.blockIndex)));
			__phoneMsgOps.open({content:String(De.content??""),type:String(De.type||"text"),isMe:!!De.isMe,canReroll:__oLast,
				onEdit:(De.type==="text"||De.type==="quote")?async __oTxt=>{
					try{const __oNm=__phoneMsgBlockApply(__oName,De.tavern,__oData=>{const __oTg=__oData&&Array.isArray(__oData.messages)?__oData.messages[De.tavern.messageIndex]:null;if(!__oTg||typeof __oTg!=="object")throw new Error("未找到要编辑的消息");__oTg.c=__oTxt;},"private");await setChatMessages([{message_id:De.tavern.messageId,message:__oNm}]);De.content=__oTxt;toastr.success("已编辑")}catch(__oErr){console.error("[ChatDetail] 编辑失败:",__oErr);toastr.error("编辑失败: "+(__oErr instanceof Error?__oErr.message:"未知错误"))}
				}:undefined,
				onDelete:async()=>{
					try{const __oNm=__phoneMsgBlockApply(__oName,De.tavern,__oData=>{if(!__oData||!Array.isArray(__oData.messages))throw new Error("chat_history.messages 不是数组");__oData.messages.splice(De.tavern.messageIndex,1);},"private");await setChatMessages([{message_id:De.tavern.messageId,message:__oNm}]);p.value.forEach(__oM=>{if(__oM.tavern&&__oM.tavern.messageId===De.tavern.messageId&&__oM.tavern.blockIndex===De.tavern.blockIndex&&__oM.tavern.messageIndex>De.tavern.messageIndex)__oM.tavern.messageIndex--});p.value.splice(de,1);toastr.success("已删除")}catch(__oErr){console.error("[ChatDetail] 删除失败:",__oErr);toastr.error("删除失败: "+(__oErr instanceof Error?__oErr.message:"未知错误"))}
				},
				onReroll:async()=>{
					try{const __oNm=__phoneMsgDropNonMeInBlock(__oName,De.tavern,"private");await setChatMessages([{message_id:De.tavern.messageId,message:__oNm}]);Re()}catch(__oErr){console.error("[ChatDetail] 重roll失败:",__oErr);toastr.error("重roll失败: "+(__oErr instanceof Error?__oErr.message:"未知错误"))}
				}
			})
		},__oEdit=he=>{const De=p.value.find(__oM=>__oM.id===he);De&&De.tavern&&(De.type==="text"||De.type==="quote")&&Bn(he)},__oRerollLast=async()=>{
			const __oAis=p.value.filter(__oM=>__oM.tavern&&!__oM.isMe&&(__oM.type==="text"||__oM.type==="quote"));
			if(__oAis.length===0)return void toastr.warning("没有可重roll的 AI 回复");
			const De=__oAis[__oAis.length-1];if(!A.value)return;
			try{const __oNm=__phoneMsgDropNonMeInBlock(A.value.name,De.tavern,"private");await setChatMessages([{message_id:De.tavern.messageId,message:__oNm}]);Re()}catch(__oErr){console.error("[ChatDetail] 重roll失败:",__oErr);toastr.error("重roll失败: "+(__oErr instanceof Error?__oErr.message:"未知错误"))}
		},Kn=he=>{
			const de=()=>{
				H.value=!1,se.value=!1,R.value=!1,y.value=!1,M.value=!1,B.value=!1,T.value=!1,N.value=!1 
			};if(he==="reroll"){
				return void __oRerollLast() 
			}else if(he==="sticker"){
				const De=G.value==="sticker";de(),H.value=!De,G.value=De?null:"sticker" 
			}else if(he==="emoji"){
				const De=G.value==="emoji";de(),se.value=!De,G.value=De?null:"emoji" 
			}else if(he==="voice"){
				const De=G.value==="voice";de(),R.value=!De,G.value=De?null:"voice",De||(P.value="") 
			}else if(he==="image"){
				const De=G.value==="image";de(),y.value=!De,G.value=De?null:"image",De||(U.value="") 
			}else if(he==="gallery"){
				const De=G.value==="gallery";de(),M.value=!De,G.value=De?null:"gallery",De||(q.value=(function(){
					try{
						const je=getVariables({
							type:"chat" 
						})||{},$e=Te().get(je,"phone_camera_gallery");return Array.isArray($e)?$e.map(v).filter(Boolean):[] 
					}catch(je){
						return console.warn("[ChatDetail] \u8BFB\u53D6\u804A\u5929\u56FE\u5E93\u5931\u8D25(\u5FFD\u7565):",je),[] 
					} 
				})()) 
			}else if(he==="transfer"){
				const De=G.value==="transfer";de(),B.value=!De,G.value=De?null:"transfer",De||(h.value="",d.value="") 
			}else if(he==="file"){
				const De=G.value==="file";de(),T.value=!De,G.value=De?null:"file",De||(b.value="",m.value="",u.value="") 
			}else if(he==="listen-together"){
				const De=G.value==="listen-together";de(),N.value=!De,G.value=De?null:"listen-together" 
			}else de(),G.value=null,console.info("[ChatDetail] Function not implemented:",he) 
		},uo=he=>{
			switch(he.type){
				case"text":return`[\u6587\u5B57] ${he.content}`;case"quote":{
					const de=he.quote,De=$(de?.name),je=de?O(String(de.type??"text"),String(de.content??"")):"";return`[\u5F15\u7528|${De&&je?`${De}:${je}`:De||je}]${$(he.content)}` 
				}
				case"voice":return`[\u8BED\u97F3] ${he.voiceText||he.content}`;case"image":{
					const de=$(he.content),De=$(he.description),je=/^(https?:\/\/|data:image\/)/i.test(String(de||"").trim());return he.isMe&&je?De?`[\u56FE\u7247] ${De}`:"[\u56FE\u7247]":De?`[\u56FE\u7247] ${De}`:`[\u56FE\u7247] ${de}` 
				}
				case"text-image":return`[\u56FE\u7247\u63CF\u8FF0] ${he.content}`;case"sticker":return`[\u8868\u60C5\u5305] ${he.content}`;case"transfer":return`[\u8F6C\u8D26] \xA5${he.amount}${he.note?` \u5907\u6CE8: ${he.note}`:""}`;case"transfer-accepted":return"[\u7CFB\u7EDF]\u6211\u65B9\u63A5\u53D7\u8F6C\u8D26";case"transfer-rejected":return"[\u7CFB\u7EDF]\u6211\u65B9\u62D2\u7EDD\u8F6C\u8D26";case"file":return`[\u6587\u4EF6] ${he.filename}${he.description?` - ${he.description}`:""}`;case"browser-share":return`[\u94FE\u63A5] ${he.title}${he.url?` - ${he.url}`:""}`;case"call-ended":return`[\u901A\u8BDD\u7ED3\u675F] \u65F6\u957F: ${he.duration}`;case"poke":return`[\u7CFB\u7EDF]\u7528\u6237\u5BF9${A.value?.name||"\u5BF9\u65B9"}\u53D1\u9001\u6233\u4E00\u6233`;case"listen-accepted":return`[\u7CFB\u7EDF]${he.isMe?"\u6211\u65B9":"\u5BF9\u65B9"}\u63A5\u53D7\u4E00\u8D77\u542C\u9080\u8BF7`;case"listen-rejected":return`[\u7CFB\u7EDF]${he.isMe?"\u6211\u65B9":"\u5BF9\u65B9"}\u62D2\u7EDD\u4E00\u8D77\u542C\u9080\u8BF7`;case"listen-together":return`[\u4E00\u8D77\u542C]\u7528\u6237\u9080\u8BF7${A.value?.name||"\u5BF9\u65B9"}\u4E00\u8D77\u542C\u97F3\u4E50`;default:return he.content||"" 
			} 
		},fo=he=>{
			const de={
				t:"text",time:he.time,me:he.isMe 
			},De=je=>{
				switch(je){
					case"text-image":return"imgdesc";case"browser-share":return"link";default:return je 
				} 
			};switch(he.type){
				case"text":default:return{
					...de,t:"text",c:he.content 
				};case"quote":return{
					...de,t:"quote",c:he.content,quote:he.quote?{
						name:he.quote.name,t:De(he.quote.type),c:he.quote.content 
					}:void 0 
				};case"voice":return{
					...de,t:"voice",c:he.voiceText||he.content 
				};case"image":{
					const je={
						...de,t:"image",c:he.content,prompt:he.prompt??void 0 
					};return he.description&&(je.desc=he.description),Array.isArray(he.versions)&&he.versions.length>1&&(je.vers=[...he.versions]),je 
				}
				case"text-image":return{
					...de,t:"imgdesc",c:he.content,prompt:he.prompt??void 0 
				};case"sticker":return{
					...de,t:"sticker",c:he.content 
				};case"transfer":return{
					...de,t:"transfer",amt:parseFloat(he.amount||"0"),note:he.note 
				};case"transfer-accepted":return{
					...de,t:"transfer-accepted",amt:parseFloat(he.amount||"0") 
				};case"transfer-rejected":return{
					...de,t:"transfer-rejected",amt:parseFloat(he.amount||"0") 
				};case"call-ended":return{
					...de,t:"call-ended",duration:he.duration 
				};case"file":return{
					...de,t:"file",name:he.filename,size:he.filesize,desc:he.description 
				};case"browser-share":return{
					...de,t:"link",title:he.title,source:he.source,preview:he.description,url:he.url 
				};case"poke":return{
					...de,t:"poke" 
				};case"listen-together":return{
					...de,t:"listen-together" 
				};case"listen-accepted":return{
					...de,t:"listen-accepted" 
				};case"listen-rejected":return{
					...de,t:"listen-rejected" 
				} 
			} 
		},bo=()=>{
			if(!P.value.trim())return;const he=n();p.value.push({
				id:Date.now().toString(),type:"voice",content:P.value,voiceText:P.value,time:he,isMe:!0,isNewMessage:!0 
			}),P.value="",Q() 
		},vo=()=>{
			if(!U.value.trim())return;const he=n();p.value.push({
				id:Date.now().toString(),type:"text-image",content:U.value,time:he,isMe:!0,isNewMessage:!0 
			}),U.value="",Q() 
		},xo=()=>{
			if(!h.value)return;const he=n();p.value.push({
				id:Date.now().toString(),type:"transfer",amount:String(h.value),note:d.value||void 0,time:he,isMe:!0,isNewMessage:!0 
			}),h.value="",d.value="",B.value=!1,G.value=null,Q() 
		},ho=()=>{
			if(!b.value.trim())return;const he=n();p.value.push({
				id:Date.now().toString(),type:"file",filename:b.value.trim(),filesize:m.value.trim()||"\u672A\u77E5\u5927\u5C0F",description:u.value.trim()||void 0,time:he,isMe:!0,isNewMessage:!0 
			}),b.value="",m.value="",u.value="",T.value=!1,G.value=null,Q() 
		},Bo=()=>{
			const he=n();p.value.push({
				id:Date.now().toString(),type:"poke",content:"",time:he,isMe:!0,isNewMessage:!0 
			}),Q() 
		},yo=()=>{
			const he=n();p.value.push({
				id:Date.now().toString(),type:"listen-together",content:"",time:he,isMe:!0,isNewMessage:!0 
			}),ce.value=!1,H.value=!1,se.value=!1,R.value=!1,y.value=!1,M.value=!1,B.value=!1,T.value=!1,N.value=!1,G.value=null,Q(),console.info("[ChatDetail] Listen together invitation sent") 
		};return(0,e.onMounted)(()=>{
			Q() 
		}),(0,e.onUnmounted)(()=>{
			f.value=!1,D.value=!1,F=null 
		}),(he,de)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			class:(0,e.normalizeClass)(["chat-detail",{
				"chat-custom-css-enabled":(0,e.unref)(t) 
			}]),style:(0,e.normalizeStyle)(I.value?.chatBg?{
				backgroundImage:`url(${I.value.chatBg})` 
			}:{}) 
		},[(0,e.createCommentVNode)(" Header "),(0,e.createElementVNode)("div",Ad,[(0,e.createElementVNode)("div",dd,[(0,e.createElementVNode)("i",{
			class:"fas fa-chevron-left",onClick:c 
		}),A.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:0,class:"header-info",onClick:de[0]||(de[0]=De=>oe.value=!0) 
		},[(0,e.createElementVNode)("img",{
			src:A.value.avatar,class:"header-avatar" 
		},null,8,pd),(0,e.createElementVNode)("div",Cd,[(0,e.createElementVNode)("h2",null,(0,e.toDisplayString)(A.value.name),1),(0,e.createElementVNode)("div",md,[A.value.type==="group"?((0,e.openBlock)(),(0,e.createElementBlock)("span",gd,(0,e.toDisplayString)(A.value.members)+" \u4F4D\u91CD\u8981\u6210\u5458",1)):((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{
			key:1 
		},[de[19]||(de[19]=(0,e.createElementVNode)("div",{
			class:"status-dot" 
		},null,-1)),de[20]||(de[20]=(0,e.createElementVNode)("span",null,"\u5728\u7EBF",-1))],64))])])])):(0,e.createCommentVNode)("v-if",!0)]),(0,e.createElementVNode)("div",{
			class:"header-icons" 
		},[(0,e.createElementVNode)("div",{
			class:"header-icon",onClick:Se 
		},[...de[21]||(de[21]=[(0,e.createElementVNode)("i",{
			class:"fas fa-phone-alt" 
		},null,-1)])]),(0,e.createElementVNode)("div",{
			class:"header-icon",onClick:Pe 
		},[...de[22]||(de[22]=[(0,e.createElementVNode)("i",{
			class:"fas fa-user" 
		},null,-1)])]),(0,e.createElementVNode)("div",{
			class:"header-icon",onClick:De=>{const nm=A.value&&A.value.name;nm&&globalThis.__phoneEditContact?globalThis.__phoneEditContact(nm):toastr.error("\u6570\u636E\u5C42\u672A\u5C31\u7EEA")}
		},[(0,e.createElementVNode)("i",{
			class:"fas fa-ellipsis-v" 
		})])])]),(0,e.createCommentVNode)(" Profile Modal "),oe.value&&I.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:0,class:"profile-modal-overlay",onClick:de[2]||(de[2]=(0,e.withModifiers)(De=>oe.value=!1,["self"])) 
		},[(0,e.createElementVNode)("div",ud,[(0,e.createElementVNode)("div",fd,[(0,e.createElementVNode)("div",{
			class:"profile-avatar",style:(0,e.normalizeStyle)({
				backgroundImage:`url(${I.value.avatar})` 
			}) 
		},null,4),(0,e.createElementVNode)("div",bd,(0,e.toDisplayString)(I.value.name),1),I.value.emotion?((0,e.openBlock)(),(0,e.createElementBlock)("div",vd,[de[24]||(de[24]=(0,e.createElementVNode)("i",{
			class:"fas fa-heart" 
		},null,-1)),(0,e.createElementVNode)("span",xd,(0,e.toDisplayString)(I.value.emotion),1)])):(0,e.createCommentVNode)("v-if",!0),I.value.location?((0,e.openBlock)(),(0,e.createElementBlock)("div",hd,[de[25]||(de[25]=(0,e.createElementVNode)("i",{
			class:"fas fa-map-marker-alt" 
		},null,-1)),(0,e.createElementVNode)("span",null,(0,e.toDisplayString)(I.value.location),1)])):(0,e.createCommentVNode)("v-if",!0)]),(0,e.createElementVNode)("div",Bd,[I.value.state?((0,e.openBlock)(),(0,e.createElementBlock)("div",yd,[de[26]||(de[26]=(0,e.createElementVNode)("div",{
			class:"profile-section-title" 
		},"\u5F53\u524D\u72B6\u6001",-1)),(0,e.createElementVNode)("div",kd,(0,e.toDisplayString)(I.value.state),1)])):(0,e.createCommentVNode)("v-if",!0),I.value.thought?((0,e.openBlock)(),(0,e.createElementBlock)("div",Ed,[de[27]||(de[27]=(0,e.createElementVNode)("div",{
			class:"profile-section-title" 
		},"\u5185\u5FC3\u60F3\u6CD5",-1)),(0,e.createElementVNode)("div",wd,(0,e.toDisplayString)(I.value.thought),1)])):(0,e.createCommentVNode)("v-if",!0)]),(0,e.createElementVNode)("div",Fd,[(0,e.createElementVNode)("button",{
			class:"profile-button secondary",onClick:de[1]||(de[1]=De=>oe.value=!1) 
		},"\u5173\u95ED"),(0,e.createElementVNode)("button",{
			class:"profile-button primary",onClick:qe 
		},"\u67E5\u770B\u4E2A\u4EBA\u4E3B\u9875")])])])):(0,e.createCommentVNode)("v-if",!0),(0,e.createCommentVNode)(" Messages "),(0,e.createElementVNode)("div",{
			ref_key:"messagesContainer",ref:te,class:"chat-messages" 
		},[((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(p.value,De=>((0,e.openBlock)(),(0,e.createBlock)(sa,{
			key:De.id,ref_for:!0,ref:je=>(($e,Oe)=>{
				Oe&&ae.set($e,Oe) 
			})(De.id,je),msg:De,"current-chat-avatar":A.value?.avatar||"","is-group":A.value?.type==="group","user-avatar":l.value,"partner-name":A.value?.name||"",onTransferClick:ze,onRecall:Bn,onEdit:__oEdit,onPoke:Bo,onListenAccept:Me,onListenReject:Ge,onShowNewsDetail:k,onEnterListenTogether:Ne,onPrepareQuote:S,onGenerateImage:cn,onPreviewImage:ke,onShowFileDetail:Ae,onImageVersion:__oVSet 
		},null,8,["msg","current-chat-avatar","is-group","user-avatar","partner-name"]))),128)),(0,e.createCommentVNode)(" \u6253\u5B57\u6307\u793A\u5668 "),X.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",Nd,[(0,e.createElementVNode)("div",Vd,[(0,e.createElementVNode)("img",{
			src:K.value?.avatar||A.value?.avatar||"",class:"avatar" 
		},null,8,Dd)]),(0,e.createElementVNode)("div",Sd,[A.value?.type==="group"&&K.value?.name?((0,e.openBlock)(),(0,e.createElementBlock)("div",zd,(0,e.toDisplayString)(K.value.name),1)):(0,e.createCommentVNode)("v-if",!0),de[28]||(de[28]=(0,e.createStaticVNode)('<div class="message-content typing-content" data-v-12bb407c><div class="typing-indicator" data-v-12bb407c><span class="typing-dot" data-v-12bb407c></span><span class="typing-dot" data-v-12bb407c></span><span class="typing-dot" data-v-12bb407c></span></div></div>',1))])])):(0,e.createCommentVNode)("v-if",!0)],512),(0,e.createCommentVNode)(" Function Bar "),ce.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",Md,[(0,e.createElementVNode)("div",{
			ref_key:"functionScrollRef",ref:x,class:(0,e.normalizeClass)(["function-scroll",{
				dragging:f.value 
			}]),onPointerdown:re,onPointermove:Ce,onPointerup:Ee,onPointercancel:Ee,onPointerleave:Ee 
		},[(0,e.createElementVNode)("div",{
			class:(0,e.normalizeClass)(["function-item",{
				active:!1 
			}]),onClick:de[69]||(de[69]=De=>J("reroll"))
		},[...de[70]||(de[70]=[(0,e.createElementVNode)("i",{
			class:"fas fa-redo-alt"
		},null,-1),(0,e.createElementVNode)("span",null,"\u91CDroll\u6700\u540E\u56DE\u590D",-1)])],2),(0,e.createElementVNode)("div",{
			class:(0,e.normalizeClass)(["function-item",{
				active:G.value==="sticker" 
			}]),onClick:de[3]||(de[3]=De=>J("sticker")) 
		},[...de[29]||(de[29]=[(0,e.createElementVNode)("i",{
			class:"fas fa-face-grin-squint-tears" 
		},null,-1),(0,e.createElementVNode)("span",null,"\u8868\u60C5\u5305",-1)])],2),(0,e.createElementVNode)("div",{
			class:(0,e.normalizeClass)(["function-item",{
				active:G.value==="emoji" 
			}]),onClick:de[4]||(de[4]=De=>J("emoji")) 
		},[...de[30]||(de[30]=[(0,e.createElementVNode)("i",{
			class:"fas fa-face-smile" 
		},null,-1),(0,e.createElementVNode)("span",null,"Emoji",-1)])],2),(0,e.createElementVNode)("div",{
			class:(0,e.normalizeClass)(["function-item",{
				active:G.value==="voice" 
			}]),onClick:de[5]||(de[5]=De=>J("voice")) 
		},[...de[31]||(de[31]=[(0,e.createElementVNode)("i",{
			class:"fas fa-microphone" 
		},null,-1),(0,e.createElementVNode)("span",null,"\u8BED\u97F3",-1)])],2),(0,e.createElementVNode)("div",{
			class:(0,e.normalizeClass)(["function-item",{
				active:G.value==="image" 
			}]),onClick:de[6]||(de[6]=De=>J("image")) 
		},[...de[32]||(de[32]=[(0,e.createElementVNode)("i",{
			class:"fas fa-image" 
		},null,-1),(0,e.createElementVNode)("span",null,"\u56FE\u7247",-1)])],2),(0,e.createElementVNode)("div",{
			class:(0,e.normalizeClass)(["function-item",{
				active:G.value==="gallery" 
			}]),onClick:de[7]||(de[7]=De=>J("gallery")) 
		},[...de[33]||(de[33]=[(0,e.createElementVNode)("i",{
			class:"fas fa-images" 
		},null,-1),(0,e.createElementVNode)("span",null,"\u56FE\u5E93",-1)])],2),(0,e.createElementVNode)("div",{
			class:(0,e.normalizeClass)(["function-item",{
				active:G.value==="file" 
			}]),onClick:de[8]||(de[8]=De=>J("file")) 
		},[...de[34]||(de[34]=[(0,e.createElementVNode)("i",{
			class:"fas fa-file" 
		},null,-1),(0,e.createElementVNode)("span",null,"\u6587\u4EF6",-1)])],2),(0,e.createElementVNode)("div",{
			class:(0,e.normalizeClass)(["function-item",{
				active:G.value==="transfer" 
			}]),onClick:de[9]||(de[9]=De=>J("transfer")) 
		},[...de[35]||(de[35]=[(0,e.createElementVNode)("i",{
			class:"fas fa-yen-sign" 
		},null,-1),(0,e.createElementVNode)("span",null,"\u8F6C\u8D26",-1)])],2),(0,e.createElementVNode)("div",{
			class:(0,e.normalizeClass)(["function-item",{
				active:G.value==="listen-together" 
			}]),onClick:de[10]||(de[10]=De=>J("listen-together")) 
		},[...de[36]||(de[36]=[(0,e.createElementVNode)("i",{
			class:"fas fa-headphones" 
		},null,-1),(0,e.createElementVNode)("span",null,"\u4E00\u8D77\u542C",-1)])],2)],34)])):(0,e.createCommentVNode)("v-if",!0),(0,e.createCommentVNode)(" Sticker Picker "),H.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",Id,[(0,e.createElementVNode)("div",Td,[((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(ne.value,De=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:De.name,class:"sticker-item",onClick:je=>($e=>{
				const Oe=n();p.value.push({
					id:Date.now().toString(),type:"sticker",content:$e,time:Oe,isMe:!0,isNewMessage:!0 
				}),H.value=!1,G.value=null,Q() 
			})(De.name) 
		},[(0,e.createElementVNode)("img",{
			src:De.url,alt:De.name,title:De.name,loading:"lazy",decoding:"async" 
		},null,8,Yd)],8,jd))),128))])])):(0,e.createCommentVNode)("v-if",!0),(0,e.createCommentVNode)(" Emoji Picker "),se.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",Gd,[(0,e.createElementVNode)("div",Ud,[((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(fe,De=>(0,e.createElementVNode)("span",{
			key:De,class:"emoji-item",onClick:je=>($e=>{
				C.value+=$e 
			})(De) 
		},(0,e.toDisplayString)(De),9,Wd)),64))])])):(0,e.createCommentVNode)("v-if",!0),(0,e.createCommentVNode)(" Listen Together Invite Panel "),N.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",Pd,[de[37]||(de[37]=(0,e.createElementVNode)("div",{
			class:"extend-input-header" 
		},[(0,e.createElementVNode)("i",{
			class:"fas fa-headphones" 
		}),(0,e.createElementVNode)("span",null,"\u4E00\u8D77\u542C")],-1)),de[38]||(de[38]=(0,e.createElementVNode)("div",{
			class:"extend-input-body" 
		},[(0,e.createElementVNode)("div",{
			class:"listen-together-tip" 
		},"\u70B9\u51FB\u4E0B\u65B9\u6309\u94AE\u53D1\u9001\u9080\u8BF7\uFF0C\u5BF9\u65B9\u4F1A\u6536\u5230\u201C\u4E00\u8D77\u542C\u201D\u5361\u7247\u3002")],-1)),(0,e.createElementVNode)("div",{
			class:"extend-input-footer" 
		},[(0,e.createElementVNode)("button",{
			class:"extend-send-btn",onClick:yo 
		},"\u9080\u8BF7\u4E00\u8D77\u542C")])])):(0,e.createCommentVNode)("v-if",!0),(0,e.createCommentVNode)(" Voice Input Panel "),R.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",qd,[de[39]||(de[39]=(0,e.createElementVNode)("div",{
			class:"extend-input-header" 
		},[(0,e.createElementVNode)("i",{
			class:"fas fa-microphone" 
		}),(0,e.createElementVNode)("span",null,"\u8BED\u97F3\u8F6C\u6587\u5B57")],-1)),(0,e.createElementVNode)("div",_d,[(0,e.withDirectives)((0,e.createElementVNode)("textarea",{
			"onUpdate:modelValue":de[11]||(de[11]=De=>P.value=De),class:"extend-textarea",placeholder:"\u8F93\u5165\u8BED\u97F3\u5185\u5BB9...",rows:"1" 
		},null,512),[[e.vModelText,P.value]])]),(0,e.createElementVNode)("div",{
			class:"extend-input-footer" 
		},[(0,e.createElementVNode)("button",{
			class:"extend-send-btn",onClick:bo 
		},"\u53D1\u9001")])])):(0,e.createCommentVNode)("v-if",!0),(0,e.createCommentVNode)(" Image Input Panel "),y.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",$d,[de[40]||(de[40]=(0,e.createElementVNode)("div",{
			class:"extend-input-header" 
		},[(0,e.createElementVNode)("i",{
			class:"fas fa-image" 
		}),(0,e.createElementVNode)("span",null,"\u56FE\u7247\u63CF\u8FF0")],-1)),(0,e.createElementVNode)("div",Ld,[(0,e.withDirectives)((0,e.createElementVNode)("textarea",{
			"onUpdate:modelValue":de[12]||(de[12]=De=>U.value=De),class:"extend-textarea",placeholder:"\u63CF\u8FF0\u56FE\u7247\u5185\u5BB9...",rows:"1" 
		},null,512),[[e.vModelText,U.value]])]),(0,e.createElementVNode)("div",{
			class:"extend-input-footer" 
		},[(0,e.createElementVNode)("button",{
			class:"extend-send-btn",onClick:vo 
		},"\u53D1\u9001")])])):(0,e.createCommentVNode)("v-if",!0),(0,e.createCommentVNode)(" Chat Gallery Panel "),M.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",Rd,[de[41]||(de[41]=(0,e.createElementVNode)("div",{
			class:"extend-input-header" 
		},[(0,e.createElementVNode)("i",{
			class:"fas fa-images" 
		}),(0,e.createElementVNode)("span",null,"\u56FE\u5E93")],-1)),(0,e.createElementVNode)("div",Od,[q.value.length===0?((0,e.openBlock)(),(0,e.createElementBlock)("div",Xd," \u6682\u65E0\u56FE\u7247\uFF08\u53EF\u5728\u76F8\u673A\u9875\u9762\u751F\u6210\u540E\u70B9\u201C\u4FDD\u5B58\u5230\u56FE\u5E93\u201D\uFF09 ")):((0,e.openBlock)(),(0,e.createElementBlock)("div",Qd,[((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(q.value,(De,je)=>((0,e.openBlock)(),(0,e.createElementBlock)("button",{
			key:`${De.url}_${je}`,type:"button",class:"chat-gallery-item",onClick:$e=>(Oe=>{
				const sn=String(Oe?.url||"").trim();if(!sn)return;const An=n();p.value.push({
					id:Date.now().toString(),type:"image",content:sn,description:String(Oe?.content||"").trim()||void 0,time:An,isMe:!0,isNewMessage:!0 
				}),M.value=!1,G.value=null,Q() 
			})(De) 
		},[(0,e.createElementVNode)("img",{
			src:De.url,alt:"gallery",loading:"lazy",decoding:"async",draggable:"false",class:"chat-gallery-thumb" 
		},null,8,Hd),De.content?((0,e.openBlock)(),(0,e.createElementBlock)("div",Jd,(0,e.toDisplayString)(De.content),1)):(0,e.createCommentVNode)("v-if",!0)],8,Zd))),128))]))])])):(0,e.createCommentVNode)("v-if",!0),(0,e.createCommentVNode)(" Transfer Input Panel "),B.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",Kd,[de[45]||(de[45]=(0,e.createElementVNode)("div",{
			class:"extend-input-header transfer-header" 
		},[(0,e.createElementVNode)("i",{
			class:"fas fa-yen-sign" 
		}),(0,e.createElementVNode)("span",null,"\u8F6C\u8D26")],-1)),(0,e.createElementVNode)("div",ep,[(0,e.createElementVNode)("div",np,[de[43]||(de[43]=(0,e.createElementVNode)("label",{
			class:"transfer-label" 
		},"\u91D1\u989D",-1)),(0,e.createElementVNode)("div",tp,[de[42]||(de[42]=(0,e.createElementVNode)("span",{
			class:"currency-symbol" 
		},"\xA5",-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{
			"onUpdate:modelValue":de[13]||(de[13]=De=>h.value=De),type:"number",class:"transfer-amount-input",placeholder:"0.00" 
		},null,512),[[e.vModelText,h.value]])])]),(0,e.createElementVNode)("div",ap,[de[44]||(de[44]=(0,e.createElementVNode)("label",{
			class:"transfer-label" 
		},"\u5907\u6CE8",-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{
			"onUpdate:modelValue":de[14]||(de[14]=De=>d.value=De),type:"text",class:"transfer-note-input",placeholder:"\u6DFB\u52A0\u8F6C\u8D26\u5907\u6CE8\uFF08\u53EF\u9009\uFF09" 
		},null,512),[[e.vModelText,d.value]])])]),(0,e.createElementVNode)("div",{
			class:"extend-input-footer" 
		},[(0,e.createElementVNode)("button",{
			class:"extend-send-btn transfer-send-btn",onClick:xo 
		},"\u8F6C\u8D26")])])):(0,e.createCommentVNode)("v-if",!0),(0,e.createCommentVNode)(" File Input Panel "),T.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",rp,[de[49]||(de[49]=(0,e.createElementVNode)("div",{
			class:"extend-input-header file-header" 
		},[(0,e.createElementVNode)("i",{
			class:"fas fa-file" 
		}),(0,e.createElementVNode)("span",null,"\u53D1\u9001\u6587\u4EF6")],-1)),(0,e.createElementVNode)("div",op,[(0,e.createElementVNode)("div",ip,[de[46]||(de[46]=(0,e.createElementVNode)("label",{
			class:"file-label" 
		},"\u6587\u4EF6\u540D",-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{
			"onUpdate:modelValue":de[15]||(de[15]=De=>b.value=De),type:"text",class:"file-name-input",placeholder:"\u4F8B\u5982\uFF1A\u62A5\u544A.pdf" 
		},null,512),[[e.vModelText,b.value]])]),(0,e.createElementVNode)("div",sp,[de[47]||(de[47]=(0,e.createElementVNode)("label",{
			class:"file-label" 
		},"\u6587\u4EF6\u5927\u5C0F",-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{
			"onUpdate:modelValue":de[16]||(de[16]=De=>m.value=De),type:"text",class:"file-size-input",placeholder:"\u4F8B\u5982\uFF1A2.5MB" 
		},null,512),[[e.vModelText,m.value]])]),(0,e.createElementVNode)("div",lp,[de[48]||(de[48]=(0,e.createElementVNode)("label",{
			class:"file-label" 
		},"\u6587\u4EF6\u7B80\u4ECB",-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{
			"onUpdate:modelValue":de[17]||(de[17]=De=>u.value=De),type:"text",class:"file-desc-input",placeholder:"\u7B80\u5355\u63CF\u8FF0\u6587\u4EF6\u5185\u5BB9\uFF08\u53EF\u9009\uFF09" 
		},null,512),[[e.vModelText,u.value]])])]),(0,e.createElementVNode)("div",{
			class:"extend-input-footer" 
		},[(0,e.createElementVNode)("button",{
			class:"extend-send-btn file-send-btn",onClick:ho 
		},"\u53D1\u9001")])])):(0,e.createCommentVNode)("v-if",!0),(0,e.createCommentVNode)(" Input Area "),(0,e.createElementVNode)("div",cp,[(0,e.createCommentVNode)(" Generating Indicator "),(0,e.createVNode)(e.Transition,{
			name:"generating-fade" 
		},{
			default:(0,e.withCtx)(()=>[mn.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",Ap,[de[51]||(de[51]=(0,e.createElementVNode)("div",{
				class:"generating-content" 
			},[(0,e.createElementVNode)("span",{
				class:"generating-dot" 
			}),(0,e.createElementVNode)("span",{
				class:"generating-text" 
			},"\u751F\u6210\u4E2D")],-1)),(0,e.createElementVNode)("button",{
				class:"generating-stop-btn",onClick:He 
			},[...de[50]||(de[50]=[(0,e.createElementVNode)("i",{
				class:"fas fa-stop" 
			},null,-1)])])])):(0,e.createCommentVNode)("v-if",!0)]),_:1 
		}),E.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",dp,[(0,e.createElementVNode)("div",{
			class:"quote-input-text",title:w.value 
		},(0,e.toDisplayString)(w.value),9,pp),(0,e.createElementVNode)("button",{
			class:"quote-input-close",title:"\u53D6\u6D88\u5F15\u7528",onClick:Z 
		},[...de[52]||(de[52]=[(0,e.createElementVNode)("i",{
			class:"fas fa-times" 
		},null,-1)])])])):(0,e.createCommentVNode)("v-if",!0),(0,e.createElementVNode)("div",Cp,[(0,e.createElementVNode)("button",{
			class:(0,e.normalizeClass)(["more-btn",{
				active:ce.value 
			}]),onClick:Ze 
		},[...de[53]||(de[53]=[(0,e.createElementVNode)("i",{
			class:"fas fa-plus" 
		},null,-1)])],2),(0,e.withDirectives)((0,e.createElementVNode)("input",{
			"onUpdate:modelValue":de[18]||(de[18]=De=>C.value=De),type:"text",class:"input-field",placeholder:"\u53D1\u9001\u6D88\u606F...",onKeyup:(0,e.withKeys)(be,["enter"]) 
		},null,544),[[e.vModelText,C.value]]),(0,e.createElementVNode)("button",{
			class:"action-btn send-btn",onClick:be 
		},[...de[54]||(de[54]=[(0,e.createElementVNode)("i",{
			class:"fas fa-paper-plane" 
		},null,-1)])]),(0,e.createElementVNode)("button",{
			class:"action-btn refresh-btn",onClick:Re 
		},[...de[55]||(de[55]=[(0,e.createElementVNode)("i",{
			class:"fas fa-sync-alt" 
		},null,-1)])])])]),(0,e.createCommentVNode)(" Voice Call Overlay "),(0,e.unref)(pe).call.active&&(0,e.unref)(pe).call.data?((0,e.openBlock)(),(0,e.createBlock)(ir,{
			key:10,"call-data":(0,e.unref)(pe).call.data,"is-connecting":(0,e.unref)(pe).call.isConnecting,"is-waiting-reply":(0,e.unref)(pe).call.isWaitingReply,onEnd:Be,onReply:ge 
		},null,8,["call-data","is-connecting","is-waiting-reply"])):(0,e.createCommentVNode)("v-if",!0),(0,e.createCommentVNode)(" Transfer Modal "),ve.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:11,class:"transfer-modal-overlay",onClick:(0,e.withModifiers)(ue,["self"]) 
		},[(0,e.createElementVNode)("div",mp,[de[57]||(de[57]=(0,e.createElementVNode)("div",{
			class:"transfer-modal-header" 
		},[(0,e.createElementVNode)("div",{
			class:"transfer-modal-icon" 
		},[(0,e.createElementVNode)("i",{
			class:"fas fa-yen-sign" 
		})]),(0,e.createElementVNode)("span",null,"\u8F6C\u8D26")],-1)),(0,e.createElementVNode)("div",gp,"\uFFE5"+(0,e.toDisplayString)(Ve.value?.amount),1),Ve.value?.note?((0,e.openBlock)(),(0,e.createElementBlock)("div",up,[de[56]||(de[56]=(0,e.createElementVNode)("span",{
			class:"note-label" 
		},"\u8F6C\u8D26\u5907\u6CE8\uFF1A",-1)),(0,e.createElementVNode)("span",fp,(0,e.toDisplayString)(Ve.value.note),1)])):(0,e.createCommentVNode)("v-if",!0),(0,e.createElementVNode)("div",{
			class:"transfer-modal-buttons" 
		},[(0,e.createElementVNode)("button",{
			class:"transfer-btn reject",onClick:we 
		},"\u62D2\u7EDD"),(0,e.createElementVNode)("button",{
			class:"transfer-btn accept",onClick:me 
		},"\u6536\u6B3E")])])])):(0,e.createCommentVNode)("v-if",!0),(0,e.createCommentVNode)(" News Detail Modal "),W.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:12,class:"news-modal-overlay",onClick:(0,e.withModifiers)(ee,["self"]) 
		},[(0,e.createElementVNode)("div",bp,[(0,e.createElementVNode)("div",{
			class:"news-modal-header" 
		},[de[59]||(de[59]=(0,e.createElementVNode)("div",{
			class:"news-modal-icon" 
		},[(0,e.createElementVNode)("i",{
			class:"fa-solid fa-newspaper" 
		})],-1)),de[60]||(de[60]=(0,e.createElementVNode)("span",null,"\u65B0\u95FB\u8BE6\u60C5",-1)),(0,e.createElementVNode)("button",{
			class:"news-modal-close",onClick:ee 
		},[...de[58]||(de[58]=[(0,e.createElementVNode)("i",{
			class:"fa-solid fa-xmark" 
		},null,-1)])])]),(0,e.createElementVNode)("div",vp,[(0,e.createElementVNode)("h2",xp,(0,e.toDisplayString)(L.value?.title),1),(0,e.createElementVNode)("div",hp,[(0,e.createElementVNode)("span",Bp,(0,e.toDisplayString)(L.value?.source),1),(0,e.createElementVNode)("span",yp,(0,e.toDisplayString)(L.value?.publishDate),1)]),L.value?.keyData?((0,e.openBlock)(),(0,e.createElementBlock)("div",kp,[de[61]||(de[61]=(0,e.createElementVNode)("i",{
			class:"fa-solid fa-chart-line" 
		},null,-1)),(0,e.createTextVNode)(" "+(0,e.toDisplayString)(L.value.keyData),1)])):(0,e.createCommentVNode)("v-if",!0),L.value?.content?((0,e.openBlock)(),(0,e.createElementBlock)("div",Ep,(0,e.toDisplayString)(L.value.content),1)):(0,e.createCommentVNode)("v-if",!0),(0,e.createElementVNode)("div",wp,[(0,e.createElementVNode)("span",Fp,[de[62]||(de[62]=(0,e.createElementVNode)("i",{
			class:"fa-solid fa-eye" 
		},null,-1)),(0,e.createTextVNode)(" "+(0,e.toDisplayString)(L.value?.views||0),1)]),(0,e.createElementVNode)("span",Np,[de[63]||(de[63]=(0,e.createElementVNode)("i",{
			class:"fa-solid fa-thumbs-up" 
		},null,-1)),(0,e.createTextVNode)(" "+(0,e.toDisplayString)(L.value?.likes||0),1)]),(0,e.createElementVNode)("span",Vp,[de[64]||(de[64]=(0,e.createElementVNode)("i",{
			class:"fa-solid fa-comment" 
		},null,-1)),(0,e.createTextVNode)(" "+(0,e.toDisplayString)(L.value?.comments||0),1)])])])])])):(0,e.createCommentVNode)("v-if",!0),(0,e.createCommentVNode)(" File Detail Modal "),ie.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:13,class:"file-modal-overlay",onClick:(0,e.withModifiers)(ye,["self"]) 
		},[(0,e.createElementVNode)("div",Dp,[(0,e.createElementVNode)("div",Sp,[(0,e.createElementVNode)("div",{
			class:(0,e.normalizeClass)(["file-modal-icon",xe(V.value?.filename)]) 
		},[...de[65]||(de[65]=[(0,e.createElementVNode)("svg",{
			viewBox:"0 0 24 24",fill:"white" 
		},[(0,e.createElementVNode)("path",{
			d:"M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z" 
		})],-1)])],2),de[67]||(de[67]=(0,e.createElementVNode)("span",null,"\u6587\u4EF6\u8BE6\u60C5",-1)),(0,e.createElementVNode)("button",{
			class:"file-modal-close",onClick:ye 
		},[...de[66]||(de[66]=[(0,e.createElementVNode)("i",{
			class:"fa-solid fa-xmark" 
		},null,-1)])])]),(0,e.createElementVNode)("div",zp,[(0,e.createElementVNode)("div",Mp,(0,e.toDisplayString)(V.value?.filename),1),(0,e.createElementVNode)("div",Ip,[(0,e.createElementVNode)("span",Tp,(0,e.toDisplayString)(V.value?.filesize),1),V.value?.time?((0,e.openBlock)(),(0,e.createElementBlock)("span",jp,(0,e.toDisplayString)(V.value.time),1)):(0,e.createCommentVNode)("v-if",!0)]),V.value?.description?((0,e.openBlock)(),(0,e.createElementBlock)("div",Yp,[de[68]||(de[68]=(0,e.createElementVNode)("div",{
			class:"file-modal-desc-label" 
		},"\u6587\u4EF6\u7B80\u4ECB",-1)),(0,e.createElementVNode)("div",Gp,(0,e.toDisplayString)(V.value.description),1)])):(0,e.createCommentVNode)("v-if",!0)]),(0,e.createElementVNode)("div",{
			class:"file-modal-footer" 
		},[(0,e.createElementVNode)("button",{
			class:"file-modal-btn",onClick:ye 
		},"\u5173\u95ED")])])])):(0,e.createCommentVNode)("v-if",!0)],6)) 
	} 
});
Fe(3886);
const Wp=(0,Ye.A)(Up,[["__scopeId","data-v-12bb407c"]]),Pp={
	key:0,class:"date-separator" 
},qp={
	class:"date-separator-text" 
},_p={
	key:1,class:"avatar-wrapper" 
},$p=["src"],Lp={
	key:2,class:"avatar-wrapper user-avatar" 
},Rp=["src"],Op={
	class:"message-wrapper" 
},Xp={
	key:0,class:"message-sender-name" 
},Qp={
	key:1,class:"message-sender-name sent-name" 
},Zp={
	key:0,class:"message-content" 
},Hp={
	class:"message-content quote-message-content" 
},Jp={
	class:"quote-card" 
},Kp={
	key:0,class:"quote-header" 
},eC={
	class:"quote-name" 
},nC={
	class:"quote-snippet" 
},tC={
	class:"quote-body" 
},aC={
	class:"message-content",style:{
		padding:"0",background:"none","box-shadow":"none" 
	} 
},rC={
	class:"image-container" 
},oC=["disabled"],iC={
	key:0,class:"fas fa-redo" 
},sC={
	key:1,class:"fas fa-spinner fa-spin" 
},lC=["src"],cC={
	class:"message-content",style:{
		padding:"0",background:"none","box-shadow":"none" 
	} 
},AC=["src"],dC={
	class:"message-content text-image-content",style:{
		padding:"0",overflow:"hidden" 
	} 
},pC=["disabled"],CC={
	key:0,class:"fas fa-magic" 
},mC={
	key:1,class:"fas fa-spinner fa-spin" 
},gC={
	class:"text-image-hint" 
},uC={
	class:"file-container" 
},fC={
	class:"file-info" 
},bC={
	class:"file-name" 
},vC={
	class:"file-size" 
},xC={
	class:"message-time" 
},hC=(0,e.defineComponent)({
	__name:"GroupMessageItem",props:{
		msg:{},userAvatar:{},sentLabel:{} 
	},emits:["recall","edit","prepare-quote","generate-image","show-file-detail","image-version"],setup(a,{
		emit:r 
	}){
		const t=a,n=(0,e.computed)(()=>String(t.sentLabel||"\u6211")),o=r,s=()=>{
			o("recall",t.msg.id) 
		},i=()=>{
			o("show-file-detail",t.msg) 
		},l=(0,e.ref)(!1),c=()=>{
			l.value=!l.value 
		},A=()=>{
			o("generate-image",t.msg) 
		},p=()=>{
			const oe=String(E.value||"").trim();if(!oe)return void toastr.warning("\u6CA1\u6709\u53EF\u4FDD\u5B58\u7684\u56FE\u7247");const le=globalThis.PF.gallery.add({
				url:oe,content:String(t.msg?.description??"").trim(),prompt:String(t.msg?.prompt??"").trim() 
			});le.status==="added"?toastr.success("\u5DF2\u4FDD\u5B58\u5230\u56FE\u5E93"):le.status==="exists"?toastr.info("\u8BE5\u56FE\u7247\u5DF2\u5728\u56FE\u5E93\u4E2D"):toastr.error("\u4FDD\u5B58\u5931\u8D25\uFF1A\u56FE\u7247\u4FE1\u606F\u65E0\u6548") 
		},C=(0,e.computed)(()=>t.msg.type==="sticker"&&t.msg.content?t.msg.content.startsWith("http://")||t.msg.content.startsWith("https://")?t.msg.content:(0,Ue.bX)(t.msg.content)||t.msg.content:""),E=(0,e.computed)(()=>t.msg.type==="image"&&t.msg.content?(0,Ue.Gf)(t.msg.content)||t.msg.content:""),$=(0,e.computed)(()=>t.msg.type==="image"&&!t.msg.isMe&&!!E.value),__oVList=(0,e.computed)(()=>Array.isArray(t.msg.versions)?t.msg.versions.filter(oe=>typeof oe=="string"&&oe):[]),__oVIdx=(0,e.computed)(()=>{const oe=__oVList.value,H=oe.indexOf(t.msg.content);return H>=0?H:oe.length-1}),__oVFlip=oe=>{const H=__oVList.value;if(H.length<2)return;oe=__oVIdx.value+oe;oe<0||oe>=H.length||o("image-version",{msg:t.msg,url:H[oe]})},O=(0,e.computed)(()=>{
			if(t.msg.type!=="quote")return"";const oe=t.msg.quote;if(!oe)return"";const le=String(oe.type??"").trim()||"text",ce=String(oe.content??"").trim();return le==="text"?ce:`${(H=>{switch(H){case"image":case"imgdesc":case"text-image":return"[\u56FE\u7247]";case"sticker":return"[\u8868\u60C5]";case"voice":return"[\u8BED\u97F3]";case"file":return"[\u6587\u4EF6]";case"link":case"browser-share":return"[\u94FE\u63A5]";case"location":return"[\u4F4D\u7F6E]";case"news":return"[\u65B0\u95FB]";case"transfer":return"[\u8F6C\u8D26]";default:return`[${H}]`}})(le)}${ce}`.trim() 
		}),w=(0,e.ref)(null),S=(0,e.ref)(!1),Z=()=>{
			t.msg.isMe||t.msg.type!=="date-separator"&&(te(),S.value=!1,w.value=setTimeout(()=>{
				S.value=!0,o("prepare-quote",(()=>{
					const oe=String(t.msg.sender?.name??"\u5BF9\u65B9"),le=String(t.msg.type??"text"),ce=String((()=>{
						switch(le){
							case"text":case"image":case"sticker":case"text-image":default:return t.msg.content;case"file":return t.msg.filename||t.msg.description 
						} 
					})()??"").replace(/\s+/g," ").trim();return{
						name:oe,type:le,content:ce 
					} 
				})()) 
			},450)) 
		},te=()=>{
			w.value&&(clearTimeout(w.value),w.value=null) 
		},X=oe=>{
			S.value&&(oe.preventDefault(),oe.stopPropagation(),S.value=!1) 
		},K=oe=>{
			if(!oe||!oe.includes("."))return"unknown";const le=oe.split(".").pop()?.toLowerCase()||"";if(!le)return"unknown";switch(le){
				case"doc":case"docx":return"docx";case"ppt":case"pptx":return"pptx";case"xls":case"xlsx":return"xlsx";case"rar":case"7z":case"zip":return"zip";case"pdf":return"pdf";default:return"unknown" 
			} 
		};return(oe,le)=>((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,null,[(0,e.createCommentVNode)(" \u65E5\u671F\u5206\u9694\u7B26 "),a.msg.type==="date-separator"?((0,e.openBlock)(),(0,e.createElementBlock)("div",Pp,[(0,e.createElementVNode)("span",qp,(0,e.toDisplayString)(a.msg.content),1)])):((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:1,class:(0,e.normalizeClass)(["message",{
				sent:a.msg.isMe,received:!a.msg.isMe,"recalled-message":a.msg.type==="recalled" 
			}]) 
		},[(0,e.createCommentVNode)(" \u64A4\u56DE\u6309\u94AE - \u672A\u6301\u4E45\u5316\u4EC5\u672C\u6B21\u53EF\u64A4\uFF0C\u5DF2\u6301\u4E45\u5316\u53CC\u65B9\u5747\u53EF\u7F16\u8F91/\u5220\u9664 "),((a.msg.isMe&&a.msg.isNewMessage)||a.msg.tavern)?((0,e.openBlock)(),(0,e.createElementBlock)("button",{
			key:0,class:"recall-btn",title:"\u64A4\u56DE",onClick:s
		},[...le[1]||(le[1]=[(0,e.createElementVNode)("i",{
			class:"fas fa-pen"
		},null,-1)])])):(0,e.createCommentVNode)("v-if",!0),(a.msg.tavern&&(a.msg.type==="text"||a.msg.type==="quote"))?((0,e.openBlock)(),(0,e.createElementBlock)("button",{
			key:18,class:"edit-btn",title:"\u7F16\u8F91",onClick:(0,e.withModifiers)(le[7]||(le[7]=()=>a.msg.id&&t("edit",a.msg.id)),["stop"]) 
		},[...le[8]||(le[8]=[(0,e.createElementVNode)("i",{
			class:"fas fa-pen" 
		},null,-1)])])):(0,e.createCommentVNode)("v-if",!0),a.msg.isMe?(0,e.createCommentVNode)("v-if",!0):((0,e.openBlock)(),(0,e.createElementBlock)("div",_p,[(0,e.createElementVNode)("img",{
			src:a.msg.sender?.avatar||"",class:"avatar" 
		},null,8,$p)])),a.msg.isMe&&a.userAvatar?((0,e.openBlock)(),(0,e.createElementBlock)("div",Lp,[(0,e.createElementVNode)("img",{
			src:a.userAvatar,class:"avatar" 
		},null,8,Rp)])):(0,e.createCommentVNode)("v-if",!0),(0,e.createElementVNode)("div",Op,[a.msg.isMe?(0,e.createCommentVNode)("v-if",!0):((0,e.openBlock)(),(0,e.createElementBlock)("div",Xp,(0,e.toDisplayString)(a.msg.sender?.name),1)),a.msg.isMe?((0,e.openBlock)(),(0,e.createElementBlock)("div",Qp,(0,e.toDisplayString)(n.value),1)):(0,e.createCommentVNode)("v-if",!0),(0,e.createElementVNode)("div",{
			class:"message-bubble-wrapper",onTouchstart:Z,onTouchend:te,onTouchcancel:te,onMousedown:Z,onMouseup:te,onMouseleave:te,onClickCapture:X,onContextmenu:le[0]||(le[0]=(0,e.withModifiers)(()=>{},["prevent"])) 
		},[(0,e.createCommentVNode)(" Text Message "),a.msg.type==="text"?((0,e.openBlock)(),(0,e.createElementBlock)("div",Zp,(0,e.toDisplayString)(a.msg.content),1)):a.msg.type==="quote"?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{
			key:1 
		},[(0,e.createCommentVNode)(" Quote Message "),(0,e.createElementVNode)("div",Hp,[(0,e.createElementVNode)("div",Jp,[a.msg.quote?.name?((0,e.openBlock)(),(0,e.createElementBlock)("div",Kp,[(0,e.createElementVNode)("span",eC,(0,e.toDisplayString)(a.msg.quote?.name),1),le[2]||(le[2]=(0,e.createElementVNode)("i",{
			class:"fas fa-angle-up quote-arrow","aria-hidden":"true" 
		},null,-1))])):(0,e.createCommentVNode)("v-if",!0),(0,e.createElementVNode)("div",nC,(0,e.toDisplayString)(O.value),1)]),(0,e.createElementVNode)("div",tC,(0,e.toDisplayString)(a.msg.content),1)])],2112)):a.msg.type==="image"?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{
			key:2 
		},[(0,e.createCommentVNode)(" Image Message "),(0,e.createElementVNode)("div",aC,[(0,e.createElementVNode)("div",rC,[$.value?((0,e.openBlock)(),(0,e.createElementBlock)("button",{
			key:0,class:"image-save-btn",title:"\u4FDD\u5B58\u5230\u56FE\u5E93",onClick:(0,e.withModifiers)(p,["stop"]) 
		},[...le[3]||(le[3]=[(0,e.createElementVNode)("i",{
			class:"fas fa-bookmark" 
		},null,-1)])])):(0,e.createCommentVNode)("v-if",!0),a.msg.prompt?((0,e.openBlock)(),(0,e.createElementBlock)("button",{
			key:1,class:(0,e.normalizeClass)(["text-image-generate-btn",{
				loading:a.msg.isGeneratingImage 
			}]),disabled:a.msg.isGeneratingImage,title:"\u91CD\u65B0\u751F\u56FE",onClick:(0,e.withModifiers)(A,["stop"]) 
		},[a.msg.isGeneratingImage?((0,e.openBlock)(),(0,e.createElementBlock)("i",sC)):((0,e.openBlock)(),(0,e.createElementBlock)("i",iC))],10,oC)):(0,e.createCommentVNode)("v-if",!0),E.value?((0,e.openBlock)(),(0,e.createElementBlock)("img",{
			key:2,src:E.value,class:"image-message" 
		},null,8,lC)):(0,e.createCommentVNode)("v-if",!0),__oVList.value.length>1?((0,e.createElementVNode)("div",{key:3,class:"image-version-nav",onClick:le[20]||(le[20]=(0,e.withModifiers)(()=>{},["stop"]))},[(0,e.createElementVNode)("button",{class:"image-version-btn",disabled:__oVIdx.value<=0,onClick:le[21]||(le[21]=(0,e.withModifiers)(()=>__oVFlip(-1),["stop"]))},[...le[24]||(le[24]=[(0,e.createElementVNode)("i",{class:"fas fa-chevron-left"},null,-1)])]),(0,e.createElementVNode)("span",{class:"image-version-ind"},(0,e.toDisplayString)(__oVIdx.value+1)+"/"+(0,e.toDisplayString)(__oVList.value.length),1),(0,e.createElementVNode)("button",{class:"image-version-btn",disabled:__oVIdx.value>=__oVList.value.length-1,onClick:le[22]||(le[22]=(0,e.withModifiers)(()=>__oVFlip(1),["stop"]))},[...le[25]||(le[25]=[(0,e.createElementVNode)("i",{class:"fas fa-chevron-right"},null,-1)])])],2)):(0,e.createCommentVNode)("v-if",!0)])])],2112)):a.msg.type==="sticker"?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{
			key:3 
		},[(0,e.createCommentVNode)(" Sticker Message "),(0,e.createElementVNode)("div",cC,[C.value?((0,e.openBlock)(),(0,e.createElementBlock)("img",{
			key:0,src:C.value,style:{
				"max-width":"120px","border-radius":"8px" 
			} 
		},null,8,AC)):(0,e.createCommentVNode)("v-if",!0)])],2112)):a.msg.type==="text-image"?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{
			key:4 
		},[(0,e.createCommentVNode)(" Text Image Message (imgdesc) - \u5E26\u906E\u7F69\u7684\u56FE\u7247\u63CF\u8FF0 "),(0,e.createElementVNode)("div",dC,[(0,e.createElementVNode)("div",{
			class:"text-image-container",onClick:c 
		},[a.msg.prompt?((0,e.openBlock)(),(0,e.createElementBlock)("button",{
			key:0,class:(0,e.normalizeClass)(["text-image-generate-btn",{
				loading:a.msg.isGeneratingImage 
			}]),disabled:a.msg.isGeneratingImage,title:"\u751F\u6210\u56FE\u7247",onClick:(0,e.withModifiers)(A,["stop"]) 
		},[a.msg.isGeneratingImage?((0,e.openBlock)(),(0,e.createElementBlock)("i",mC)):((0,e.openBlock)(),(0,e.createElementBlock)("i",CC))],10,pC)):(0,e.createCommentVNode)("v-if",!0),(0,e.createCommentVNode)(" \u906E\u7F69\u5C42 "),(0,e.createElementVNode)("div",{
			class:(0,e.normalizeClass)(["text-image-mask",{
				revealed:l.value 
			}]) 
		},[le[4]||(le[4]=(0,e.createElementVNode)("div",{
			class:"text-image-icon" 
		},[(0,e.createElementVNode)("i",{
			class:"fas fa-image" 
		})],-1)),(0,e.createElementVNode)("div",gC,(0,e.toDisplayString)(l.value?"\u70B9\u51FB\u9690\u85CF":"\u70B9\u51FB\u67E5\u770B\u56FE\u7247\u63CF\u8FF0"),1)],2),(0,e.createCommentVNode)(" \u6587\u5B57\u5185\u5BB9 "),(0,e.createElementVNode)("div",{
			class:(0,e.normalizeClass)(["text-image-text",{
				revealed:l.value 
			}]) 
		},(0,e.toDisplayString)(a.msg.content),3)])])],2112)):a.msg.type==="file"?((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{
			key:5 
		},[(0,e.createCommentVNode)(" File Message "),(0,e.createElementVNode)("div",{
			class:"message-content file-message-content",onClick:i 
		},[(0,e.createElementVNode)("div",uC,[(0,e.createElementVNode)("div",{
			class:(0,e.normalizeClass)(["file-icon",K(a.msg.filename)]) 
		},[...le[5]||(le[5]=[(0,e.createElementVNode)("svg",{
			viewBox:"0 0 24 24",fill:"white" 
		},[(0,e.createElementVNode)("path",{
			d:"M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z" 
		})],-1)])],2),(0,e.createElementVNode)("div",fC,[(0,e.createElementVNode)("div",bC,(0,e.toDisplayString)(a.msg.filename),1),(0,e.createElementVNode)("div",vC,(0,e.toDisplayString)(a.msg.filesize),1)])])])],2112)):((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,{
			key:6 
		},[(0,e.createCommentVNode)(" Fallback "),le[6]||(le[6]=(0,e.createElementVNode)("div",{
			class:"message-content" 
		},"[\u672A\u77E5\u6D88\u606F\u7C7B\u578B]",-1))],2112))],32),(0,e.createElementVNode)("div",xC,(0,e.toDisplayString)(a.msg.time),1)])],2))],2112)) 
	} 
});
Fe(4341);
const la=(0,Ye.A)(hC,[["__scopeId","data-v-284ecdaf"]]),BC={
	class:"chat-header" 
},yC={
	key:0,class:"header-info" 
},kC=["src"],EC={
	class:"header-text" 
},wC={
	class:"header-status" 
},FC={
	key:0,class:"message received typing-message" 
},NC={
	class:"avatar-wrapper" 
},VC=["src"],DC={
	class:"message-wrapper" 
},SC={
	key:0,class:"message-sender-name" 
},zC={
	key:0,class:"function-bar" 
},MC={
	key:1,class:"sticker-picker" 
},IC={
	class:"sticker-grid" 
},TC=["onClick"],jC=["src","alt","title"],YC={
	key:2,class:"emoji-picker-container" 
},GC={
	class:"emoji-grid" 
},UC=["onClick"],WC={
	key:3,class:"extend-input-panel" 
},PC={
	class:"extend-input-body" 
},qC={
	key:4,class:"extend-input-panel" 
},_C={
	class:"extend-input-body chat-gallery-body" 
},$C={
	key:0,class:"chat-gallery-empty" 
},LC={
	key:1,class:"chat-gallery-grid" 
},RC=["onClick"],OC=["src"],XC={
	key:0,class:"chat-gallery-caption" 
},QC={
	key:5,class:"extend-input-panel file-panel" 
},ZC={
	class:"file-input-group" 
},HC={
	class:"file-field" 
},JC={
	class:"file-field" 
},KC={
	class:"file-field" 
},em={
	class:"chat-input" 
},nm={
	key:0,class:"generating-indicator" 
},tm={
	key:0,class:"quote-input-preview" 
},am=["title"],rm={
	class:"chat-input-row" 
},om=["disabled","placeholder"],im={
	class:"file-modal" 
},sm={
	class:"file-modal-header" 
},lm={
	class:"file-modal-content" 
},cm={
	class:"file-modal-name" 
},Am={
	class:"file-modal-meta" 
},dm={
	class:"file-modal-size" 
},pm={
	key:0,class:"file-modal-time" 
},Cm={
	key:0,class:"file-modal-desc" 
},mm={
	class:"file-modal-desc-content" 
},gm=(0,e.defineComponent)({
	__name:"GroupChatDetail",emits:["back"],setup(a,{
		emit:r 
	}){
		const{
			isActive:t 
		}=Nt(),n=()=>(0,We.NX)(),o=r,s=(()=>{
			try{
				const I=getVariables({
					type:"character" 
				}),Q=Te().get(I,"phone_data");if(Q?.user)return Q.user 
			}catch(I){
				console.warn("\u65E0\u6CD5\u4ECE\u89D2\u8272\u53D8\u91CF\u52A0\u8F7D\u7528\u6237\u6570\u636E:",I) 
			}
			return null 
		})(),i=(0,e.computed)(()=>s?.avatar||""),l=(0,e.computed)(()=>String(s?.name||SillyTavern?.name1||"").trim()),c=()=>{
			pe.chat.activeConversationId=null,o("back") 
		},A=(0,e.computed)(()=>{
			const I=pe.chat.activeConversationId;if(!I)return null;const Q=pe.chat.chatList.find(ge=>ge.id===I&&ge.type==="group");if(!Q)return console.warn("[GroupChatDetail] \u672A\u5728 chatList \u4E2D\u627E\u5230\u7FA4\u804A:",I),null;let be=[],Se=0,Be="";try{
				const ge=getVariables({
					type:"character" 
				}),ve=(ge?.phone_group_chats||ge?.phone_data?.groups||[]).find(Ve=>Ve.name===Q.name);ve&&(be=ve.mainMembers||[],Se=ve.mainMembers?.length||0,Be=ve.chatBg||"") 
			}catch(ge){
				console.warn("[GroupChatDetail] \u65E0\u6CD5\u83B7\u53D6\u7FA4\u804A\u914D\u7F6E:",ge) 
			}
			return console.info("[GroupChatDetail] currentChat:",Q.name,"mainMembers:",be),{
				id:Q.id,name:Q.name,avatar:Q.avatar,members:Se,mainMembers:be,chatBg:Be 
			} 
		}),p=(0,e.computed)(()=>{
			const I=l.value;return I?(A.value?.mainMembers||[]).includes(I):!0 
		}),C=(0,e.ref)([]),E=(0,e.ref)(""),$=(0,e.ref)(null),O=I=>String(I??"").replace(/\s+/g," ").trim(),w=(I,Q)=>{
			const be=String(I||"text").trim()||"text",Se=O(Q);return Se?be==="text"?Se:`${(Be=>{switch(Be){case"image":case"imgdesc":case"text-image":return"[\u56FE\u7247]";case"sticker":return"[\u8868\u60C5]";case"voice":return"[\u8BED\u97F3]";case"file":return"[\u6587\u4EF6]";case"link":case"browser-share":return"[\u94FE\u63A5]";case"location":return"[\u4F4D\u7F6E]";case"news":return"[\u65B0\u95FB]";case"transfer":return"[\u8F6C\u8D26]";default:return`[${Be}]`}})(be)}${Se}`:"" 
		},S=(0,e.computed)(()=>{
			if(!$.value)return"";const I=O($.value.name),Q=w($.value.type,$.value.content);return I?`${I}: ${Q}`:Q 
		}),Z=I=>{
			p.value&&($.value={
				name:O(I?.name),type:String(I?.type??"text"),content:O(I?.content) 
			}) 
		},te=()=>{
			$.value=null 
		},X=(0,e.ref)(null),K=(0,e.ref)(!1),oe=(0,e.ref)(null),le=(0,e.ref)(!1),ce=(0,e.ref)(!1),H=(0,e.ref)(!1),se=(0,e.ref)(!1),R=(0,e.ref)(!1),y=(0,e.ref)(!1),M=(0,e.ref)(""),B=(0,e.ref)(""),T=(0,e.ref)(""),N=(0,e.ref)(""),P=(0,e.ref)(null),U=(0,e.ref)([]);function h(I){
			if(!I||typeof I!="object")return null;const Q=String(I.url??"").trim();return Q?{
				url:Q,content:String(I.content??"").trim() 
			}:null 
		}
		const d=["\u{1F600}","\u{1F603}","\u{1F604}","\u{1F601}","\u{1F606}","\u{1F605}","\u{1F923}","\u{1F602}","\u{1F642}","\u{1F60A}","\u{1F607}","\u{1F970}","\u{1F60D}","\u{1F929}","\u{1F618}","\u{1F617}","\u{1F61A}","\u{1F619}","\u{1F972}","\u{1F60B}","\u{1F61B}","\u{1F61C}","\u{1F92A}","\u{1F61D}","\u{1F911}","\u{1F917}","\u{1F92D}","\u{1F92B}","\u{1F914}","\u{1F910}","\u{1F928}","\u{1F610}","\u{1F611}","\u{1F636}","\u{1F60F}","\u{1F612}","\u{1F644}","\u{1F62C}","\u{1F925}","\u{1F60C}","\u{1F614}","\u{1F62A}","\u{1F924}","\u{1F634}","\u{1F637}","\u{1F912}","\u{1F915}","\u{1F922}","\u{1F92E}","\u{1F927}","\u{1F975}","\u{1F976}","\u{1F974}","\u{1F635}","\u{1F92F}","\u{1F920}","\u{1F973}","\u{1F978}","\u{1F60E}","\u{1F913}","\u{1F9D0}","\u{1F615}","\u{1F61F}","\u{1F641}","\u2639\uFE0F","\u{1F62E}","\u{1F62F}","\u{1F632}","\u{1F633}","\u{1F97A}","\u{1F626}","\u{1F627}","\u{1F628}","\u{1F630}","\u{1F625}","\u{1F622}","\u{1F62D}","\u{1F631}","\u{1F616}","\u{1F623}","\u{1F61E}","\u{1F613}","\u{1F629}","\u{1F62B}","\u{1F971}","\u{1F624}","\u{1F621}","\u{1F620}","\u{1F92C}","\u{1F608}","\u{1F47F}","\u{1F480}","\u2620\uFE0F","\u{1F4A9}","\u{1F921}","\u{1F479}","\u2764\uFE0F","\u{1F9E1}","\u{1F49B}","\u{1F49A}","\u{1F499}","\u{1F49C}","\u{1F5A4}","\u{1F90D}","\u{1F494}","\u2763\uFE0F","\u{1F495}","\u{1F49E}","\u{1F493}","\u{1F497}","\u{1F496}","\u{1F498}","\u{1F44D}","\u{1F44E}","\u{1F44A}","\u270A","\u{1F91B}","\u{1F91C}","\u{1F44F}","\u{1F64C}","\u{1F450}","\u{1F932}","\u{1F91D}","\u{1F64F}","\u270C\uFE0F","\u{1F91E}","\u{1F91F}","\u{1F918}"],b=(0,e.ref)((()=>{
			try{
				const I=getVariables({
					type:"character" 
				}),Q=Te().get(I,"phone_sticker_library");if(Q&&Array.isArray(Q)&&Q.length>0)return Q 
			}catch(I){
				console.warn("[GroupChatDetail] \u65E0\u6CD5\u4ECE\u89D2\u8272\u53D8\u91CF\u52A0\u8F7D\u8868\u60C5\u5305:",I) 
			}
			return[...Pn] 
		})()),m=()=>{
			(0,e.nextTick)(()=>{
				X.value&&(X.value.scrollTop=X.value.scrollHeight) 
			}) 
		};(0,e.watch)(p,I=>{
			I||(le.value=!1,ce.value=!1,H.value=!1,se.value=!1,R.value=!1,y.value=!1,P.value=null,$.value=null,E.value="") 
		},{
			immediate:!0 
		}),(0,e.watch)(()=>pe.chat.activeConversationId,I=>{
			if(I&&A.value){
				const Q=A.value.name,be=(0,Ue.Sp)(Q,100);if(be.length>0){
					const Se=[];let Be=0;for(const ge of be)ge.info.date&&Se.push({
						id:`date-${ge.messageId}-${ge.blockIndex}`,type:"date-separator",content:ge.info.date,time:ge.info.time||"",isMe:!1 
					}),ge.messages.forEach((ve,Ve)=>{
						const ae=(0,Ue.MI)(ve,Be++);ae.tavern={
							messageId:ge.messageId,blockIndex:ge.blockIndex,messageIndex:Ve 
						},Se.push(ae) 
					});C.value=Se,console.info("[GroupChatDetail] Loaded",be.length,"floors,",Se.length,"messages for",Q) 
				}else C.value=[],console.info("[GroupChatDetail] No messages found for",Q) 
			}else C.value=[];m()
		},{
			immediate:!0
		});try{let __swTg=0;eventOn(tavern_events.MESSAGE_SWIPED,()=>{const now=Date.now();if(now-__swTg<300)return;__swTg=now;const id=pe.chat.activeConversationId;if(!id||!A.value||A.value.type!=="group")return;const cur=id;pe.chat.activeConversationId=null,(0,e.nextTick)(()=>{pe.chat.activeConversationId=cur})})}catch(__e){}const u=()=>{
			if(!p.value)return void toastr.warning("\u4F60\u4E0D\u5728\u8BE5\u7FA4\u804A\u4E2D\uFF0C\u65E0\u6CD5\u53D1\u8A00");if(!E.value.trim())return;const I=n();$.value?(C.value.push({
				id:Date.now().toString(),content:E.value,time:I,isMe:!0,type:"quote",quote:{
					name:$.value.name,type:$.value.type,content:$.value.content 
				},isNewMessage:!0 
			}),$.value=null):C.value.push({
				id:Date.now().toString(),content:E.value,time:I,isMe:!0,type:"text",isNewMessage:!0 
			}),E.value="",m() 
		},G=()=>{
			p.value&&(le.value=!le.value,le.value||(ce.value=!1,H.value=!1,se.value=!1,R.value=!1,y.value=!1,P.value=null)) 
		},q=(0,e.ref)(!1),v=()=>{
			(0,kn.lP)(),q.value=!1,K.value=!1,toastr.info("\u5DF2\u505C\u6B62\u751F\u6210") 
		},x=async()=>{
			if(!A.value)return void toastr.warning("\u8BF7\u5148\u9009\u62E9\u7FA4\u804A");if(q.value)return void toastr.info("\u6B63\u5728\u751F\u6210\u4E2D\uFF0C\u8BF7\u7A0D\u5019...");const I=A.value.name,Q=A.value.mainMembers||[];console.info("[GroupChatDetail] \u5F00\u59CB\u5237\u65B0\uFF0C\u7FA4\u804A:",I,"\u4E3B\u8981\u6210\u5458:",Q);const be=p.value?C.value.filter(Be=>Be.isNewMessage&&Be.isMe&&Be.type!=="date-separator"):[],Se=p.value?be.map(Be=>D(Be)):[];console.info("[GroupChatDetail] \u7528\u6237\u6D88\u606F:",Se),q.value=!0,K.value=!0;try{
				const Be=await(0,wn.fetchGroupChatDataFromAi)(I,Q,Se,{
					userInGroup:p.value 
				});if(!Be.success)return void toastr.error(Be.error||"AI \u751F\u6210\u5931\u8D25");const ge=Be.data;console.info("[GroupChatDetail] AI \u8FD4\u56DE\u6570\u636E:",ge);const ve=ge?.group_message&&typeof ge.group_message=="object"?ge.group_message:ge,Ve=ve?.messages||ge.messages||[],ae=ue=>{
					if(!ue||typeof ue!="object"||!ue.sender||typeof ue.sender!="object")return ue;const me=ue.sender.name;return me?{
						...ue,sender:{
							name:String(me) 
						} 
					}:{
						...ue,sender:void 0 
					} 
				},W=Ve.filter(ue=>!ue.me).map(ae);if(W.length===0)return void toastr.warning("AI \u672A\u8FD4\u56DE\u6709\u6548\u6D88\u606F");const L=[];console.info("[GroupChatDetail] \u7528\u6237\u6D88\u606F\u6570\u91CF:",be.length);for(const ue of be){
					const me=Y(ue);console.info("[GroupChatDetail] \u8F6C\u6362\u7528\u6237\u6D88\u606F:",ue,"->",me),L.push(ae(me)) 
				}
				console.info("[GroupChatDetail] AI\u6D88\u606F\u6570\u91CF:",W.length),L.push(...W),console.info("[GroupChatDetail] \u603B\u6D88\u606F\u6570\u91CF:",L.length);const k=ve?.date||ge.date||(0,We.I)(),ee=Ve.find(ue=>ue&&typeof ue=="object"&&ue.time!=null),ie=String(ve?.time??ge.time??ee?.time??"").trim()||(0,We.NX)();for(const ue of L)ue.me&&(ue.time=ie);const V=Number(ve?.members??ge.members??A.value.members),Ae={
					members:Number.isFinite(V)?V:A.value.members,date:k,time:ie,messages:L 
				},ye=`<chat_history target="${I}" type="group">
${Qe().stringify(Ae)}</chat_history>`,xe=(0,Cn.Q)();let ke=null;if(xe.chatAppendToLastMessage){
					const ue=getLastMessageId();if(ue>=0){
						const me=getChatMessages(String(ue));if(me&&me.length>0){
							const we=me[0].message+`

`+ye;await setChatMessages([{
								message_id:ue,message:we 
							}]),console.info("[GroupChatDetail] \u5DF2\u8FFD\u52A0\u5230\u697C\u5C42",ue),ke=ue 
						} 
					} 
				}else await createChatMessages([{
					role:"assistant",message:ye,is_hidden:!1 
				}]),console.info("[GroupChatDetail] \u5DF2\u4FDD\u5B58\u5230\u65B0\u697C\u5C42"),ke=getLastMessageId();xe.emitGenerationEnded&&typeof ke=="number"&&ke>=0&&await(0,Sa.B)(ke);const ze=(0,Ue.Sp)(I,100);if(ze.length>0){
					const ue=[];let me=0;for(const we of ze)we.info.date&&ue.push({
						id:`date-${we.messageId}-${we.blockIndex}`,type:"date-separator",content:we.info.date,time:we.info.time||"",isMe:!1 
					}),we.messages.forEach((Me,Ge)=>{
						const Ne=(0,Ue.MI)(Me,me++);Ne.tavern={
							messageId:we.messageId,blockIndex:we.blockIndex,messageIndex:Ge 
						},ue.push(Ne) 
					});C.value=ue,console.info("[GroupChatDetail] \u91CD\u65B0\u52A0\u8F7D\u4E86",ze.length,"\u5C42\u6D88\u606F") 
				}
				m(),toastr.success("\u751F\u6210\u5B8C\u6210") 
			}catch(Be){
				console.error("[GroupChatDetail] \u5237\u65B0\u5931\u8D25:",Be),toastr.error("\u751F\u6210\u5931\u8D25: "+(Be instanceof Error?Be.message:"\u672A\u77E5\u9519\u8BEF")) 
			}finally{
				q.value=!1,K.value=!1 
			} 
		},f=async I=>{
			if(!A.value||!I||I.type!=="text-image"&&I.type!=="image"||I.isGeneratingImage)return;if(!I.prompt)return void toastr.warning("\u8BE5\u6D88\u606F\u6CA1\u6709 prompt\uFF0C\u65E0\u6CD5\u751F\u56FE");if(!I.tavern)return void toastr.error("\u65E0\u6CD5\u5B9A\u4F4D\u8BE5\u6D88\u606F\u6240\u5728\u697C\u5C42\uFF0C\u65E0\u6CD5\u4FDD\u5B58\u751F\u56FE\u7ED3\u679C");const pre=(0,Fn.IG.prepare)("group",I.prompt);if(!pre.ok)return void toastr.warning(pre.error);const ve=I.type==="image",__oPrevG=String(I.content||"").trim(),Ve=String(I.description??"").trim()||(I.type==="text-image"?String(I.content??"").trim():"");I.isGeneratingImage=!0;try{
				await(0,e.nextTick)();const{
					imageUrl:W 
				}=await(0,Fn.IG.run)(pre,{
					uploadCharacterName:A.value.name 
				});await(async(L,k,ee)=>{
					const ie=getChatMessages(String(k.messageId));if(!ie||ie.length===0)throw new Error("\u627E\u4E0D\u5230\u8981\u66F4\u65B0\u7684\u9152\u9986\u697C\u5C42");const V=String(ie[0].message||""),Ae=/<chat_history\b[^>]*>([\s\S]*?)<\/chat_history>/g,ye=[];let xe;for(;(xe=Ae.exec(V))!==null;){
						const Me=xe[0],Ge=Me.indexOf(">")+1,Ne=Ge>0?Me.slice(0,Ge):"",Pe=Ne.match(/\btarget="([^"]+)"/)?.[1]??"",qe=Ne.match(/\btype="([^"]+)"/)?.[1]??"";Pe===L&&qe==="group"&&ye.push({
							kind:"legacy",start:xe.index,end:Ae.lastIndex,startTag:Ne,yaml:xe[1]||"" 
						}) 
					}
					Ae.lastIndex=0;const ke=ye[k.blockIndex];if(!ke)throw new Error("\u672A\u627E\u5230\u5BF9\u5E94\u7684 chat_history \u5757");const ze=Qe().parse(String(ke.yaml||"").trim());ee(ze);const ue=Qe().stringify(ze).trim(),me=`${ke.startTag}
${ue}
</chat_history>`,we=V.slice(0,ke.start)+me+V.slice(ke.end);await setChatMessages([{
						message_id:k.messageId,message:we 
					}]) 
				})(A.value.name,I.tavern,L=>{
					if(!L||typeof L!="object")throw new Error("chat_history \u5185\u5BB9\u4E3A\u7A7A\u6216\u683C\u5F0F\u9519\u8BEF");if(!Array.isArray(L.messages))throw new Error("chat_history.messages \u4E0D\u662F\u6570\u7EC4");const k=L.messages[I.tavern.messageIndex];if(!k||typeof k!="object")throw new Error("\u672A\u627E\u5230\u8981\u66F4\u65B0\u7684\u6D88\u606F");k.t="image",k.prompt=I.prompt??null,Ve&&(k.desc=Ve);const vr=globalThis.__phoneImgGen.pushVers(__oPrevG,W,k.vers);vr.vers.length?k.vers=vr.vers:delete k.vers,k.c=W 
				}),I.type="image",I.content=W,I.versions=globalThis.__phoneImgGen.pushVers(__oPrevG,W,I.versions).vers,Ve&&(I.description=Ve),C.value=[...C.value],toastr.success(ve?"\u5DF2\u91CD\u65B0\u751F\u56FE":"\u751F\u56FE\u5B8C\u6210") 
			}catch(ae){
				console.error("[GroupChatDetail] \u751F\u56FE\u5931\u8D25:",ae),toastr.error("\u751F\u56FE\u5931\u8D25: "+(ae instanceof Error?ae.message:"\u672A\u77E5\u9519\u8BEF")) 
			}finally{
				I.isGeneratingImage=!1 
			} 
		},D=I=>{
			switch(I.type){
				case"text":return`[\u6587\u5B57] ${I.content}`;case"quote":{
					const Q=I.quote,be=O(Q?.name),Se=Q?w(String(Q.type??"text"),String(Q.content??"")):"";return`[\u5F15\u7528|${be&&Se?`${be}:${Se}`:be||Se}]${O(I.content)}` 
				}
				case"image":{
					const Q=O(I.content),be=O(I.description),Se=/^(https?:\/\/|data:image\/)/i.test(String(Q||"").trim());return I.isMe&&Se?be?`[\u56FE\u7247] ${be}`:"[\u56FE\u7247]":be?`[\u56FE\u7247] ${be}`:`[\u56FE\u7247] ${Q}` 
				}
				case"sticker":return`[\u8868\u60C5\u5305] ${I.content}`;case"text-image":return`[\u56FE\u7247\u63CF\u8FF0] ${I.content}`;case"file":return`[\u6587\u4EF6] ${I.filename}${I.description?` - ${I.description}`:""}`;default:return I.content||"" 
			} 
		},Y=I=>{
			const Q={
				t:"text",time:I.time,me:I.isMe 
			};switch(I.type){
				case"text":default:return{
					...Q,t:"text",c:I.content 
				};case"quote":return{
					...Q,t:"quote",c:I.content,quote:I.quote?{
						name:I.quote.name,t:I.quote.type==="text-image"?"imgdesc":I.quote.type==="browser-share"?"link":I.quote.type,c:I.quote.content 
					}:void 0 
				};case"image":{
					const be={
						...Q,t:"image",c:I.content,prompt:I.prompt??void 0 
					};return I.description&&(be.desc=I.description),Array.isArray(I.versions)&&I.versions.length>1&&(be.vers=[...I.versions]),be 
				}
				case"sticker":return{
					...Q,t:"sticker",c:I.content 
				};case"text-image":return{
					...Q,t:"imgdesc",c:I.content,prompt:I.prompt??void 0 
				};case"file":return{
					...Q,t:"file",name:I.filename,size:I.filesize,desc:I.description 
				} 
			} 
		},j=I=>{
			const Q=C.value.findIndex(be=>be.id===I);if(Q===-1)return;const __oMsg=C.value[Q];
			if(!__oMsg.tavern){C.value.splice(Q,1);console.info("[GroupChatDetail] Message recalled:",I);return}
			if(!A.value)return;const __oName=A.value.name,__oLast=!C.value.some(__oM=>__oM.tavern&&(__oM.tavern.messageId>__oMsg.tavern.messageId||(__oM.tavern.messageId===__oMsg.tavern.messageId&&__oM.tavern.blockIndex>__oMsg.tavern.blockIndex)));
			__phoneMsgOps.open({content:String(__oMsg.content??""),type:String(__oMsg.type||"text"),isMe:!!__oMsg.isMe,canReroll:__oLast,
				onEdit:(__oMsg.type==="text"||__oMsg.type==="quote")?async __oTxt=>{
					try{const __oNm=__phoneMsgBlockApply(__oName,__oMsg.tavern,__oData=>{const __oTg=__oData&&Array.isArray(__oData.messages)?__oData.messages[__oMsg.tavern.messageIndex]:null;if(!__oTg||typeof __oTg!=="object")throw new Error("未找到要编辑的消息");__oTg.c=__oTxt;},"group");await setChatMessages([{message_id:__oMsg.tavern.messageId,message:__oNm}]);__oMsg.content=__oTxt;toastr.success("已编辑")}catch(__oErr){console.error("[GroupChatDetail] 编辑失败:",__oErr);toastr.error("编辑失败: "+(__oErr instanceof Error?__oErr.message:"未知错误"))}
				}:undefined,
				onDelete:async()=>{
					try{const __oNm=__phoneMsgBlockApply(__oName,__oMsg.tavern,__oData=>{if(!__oData||!Array.isArray(__oData.messages))throw new Error("chat_history.messages 不是数组");__oData.messages.splice(__oMsg.tavern.messageIndex,1);},"group");await setChatMessages([{message_id:__oMsg.tavern.messageId,message:__oNm}]);C.value.forEach(__oM=>{if(__oM.tavern&&__oM.tavern.messageId===__oMsg.tavern.messageId&&__oM.tavern.blockIndex===__oMsg.tavern.blockIndex&&__oM.tavern.messageIndex>__oMsg.tavern.messageIndex)__oM.tavern.messageIndex--});C.value.splice(Q,1);toastr.success("已删除")}catch(__oErr){console.error("[GroupChatDetail] 删除失败:",__oErr);toastr.error("删除失败: "+(__oErr instanceof Error?__oErr.message:"未知错误"))}
				},
				onReroll:async()=>{
					try{const __oNm=__phoneMsgDropNonMeInBlock(__oName,__oMsg.tavern,"group");await setChatMessages([{message_id:__oMsg.tavern.messageId,message:__oNm}]);x()}catch(__oErr){console.error("[GroupChatDetail] 重roll失败:",__oErr);toastr.error("重roll失败: "+(__oErr instanceof Error?__oErr.message:"未知错误"))}
				}
			})
		},Le=I=>{const Q=C.value.find(be=>be.id===I);Q&&Q.tavern&&(Q.type==="text"||Q.type==="quote")&&j(I)},__oVSetG=async __oP=>{
			const I=__oP&&__oP.msg,Q=__oP&&__oP.url;if(!I||!Q)return;if(!I.tavern)return void toastr.error("无法定位该消息所在楼层，不能切换版本");if(!A.value)return;try{
				const be=__phoneMsgBlockApply(A.value.name,I.tavern,__oData=>{const Se=__oData&&Array.isArray(__oData.messages)?__oData.messages[I.tavern.messageIndex]:null;if(!Se||typeof Se!=="object")throw new Error("未找到该消息");Se.c=Q;},"group");await setChatMessages([{message_id:I.tavern.messageId,message:be}]);I.content=Q,C.value=[...C.value],toastr.success("已切换图片版本")
			}catch(__oErr){console.error("[GroupChatDetail] 切换图片版本失败:",__oErr);toastr.error("切换失败: "+(__oErr instanceof Error?__oErr.message:"未知错误"))}
		},__oRerollLastG=async()=>{
			const __oAis=C.value.filter(__oM=>__oM.tavern&&!__oM.isMe&&(__oM.type==="text"||__oM.type==="quote"));
			if(__oAis.length===0)return void toastr.warning("没有可重roll的 AI 回复");
			const Q=__oAis[__oAis.length-1];if(!A.value)return;
			try{const __oNm=__phoneMsgDropNonMeInBlock(A.value.name,Q.tavern,"group");await setChatMessages([{message_id:Q.tavern.messageId,message:__oNm}]);x()}catch(__oErr){console.error("[GroupChatDetail] 重roll失败:",__oErr);toastr.error("重roll失败: "+(__oErr instanceof Error?__oErr.message:"未知错误"))}
		},g=(0,e.ref)(!1),F=(0,e.ref)(null),J=I=>{
			F.value=I,g.value=!0 
		},re=()=>{
			g.value=!1 
		},Ce=I=>{
			if(!I||!I.includes("."))return"unknown";const Q=I.split(".").pop()?.toLowerCase()||"";if(!Q)return"unknown";switch(Q){
				case"doc":case"docx":return"docx";case"ppt":case"pptx":return"pptx";case"xls":case"xlsx":return"xlsx";case"rar":case"7z":case"zip":return"zip";case"pdf":return"pdf";default:return"unknown" 
			} 
		},Ee=I=>{
			if(!p.value)return;const Q=()=>{
				ce.value=!1,H.value=!1,se.value=!1,R.value=!1,y.value=!1 
			};if(I==="reroll"){
				return void __oRerollLastG() 
			}else if(I==="sticker"){
				const be=P.value==="sticker";Q(),ce.value=!be,P.value=be?null:"sticker" 
			}else if(I==="emoji"){
				const be=P.value==="emoji";Q(),H.value=!be,P.value=be?null:"emoji" 
			}else if(I==="image"){
				const be=P.value==="image";Q(),se.value=!be,P.value=be?null:"image",be||(M.value="") 
			}else if(I==="gallery"){
				const be=P.value==="gallery";Q(),R.value=!be,P.value=be?null:"gallery",be||(U.value=(function(){
					try{
						const Se=getVariables({
							type:"chat" 
						})||{},Be=Te().get(Se,"phone_camera_gallery");return Array.isArray(Be)?Be.map(h).filter(Boolean):[] 
					}catch(Se){
						return console.warn("[GroupChatDetail] \u8BFB\u53D6\u804A\u5929\u56FE\u5E93\u5931\u8D25(\u5FFD\u7565):",Se),[] 
					} 
				})()) 
			}else if(I==="file"){
				const be=P.value==="file";Q(),y.value=!be,P.value=be?null:"file",be||(B.value="",T.value="",N.value="") 
			}else Q(),P.value=null,console.info("[GroupChatDetail] Function not implemented:",I) 
		},fe=()=>{
			if(!p.value||!M.value.trim())return;const I=n();C.value.push({
				id:Date.now().toString(),type:"text-image",content:M.value,time:I,isMe:!0,isNewMessage:!0 
			}),M.value="",m() 
		},ne=()=>{
			if(!p.value||!B.value.trim())return;const I=n();C.value.push({
				id:Date.now().toString(),type:"file",filename:B.value.trim(),filesize:T.value.trim()||"\u672A\u77E5\u5927\u5C0F",description:N.value.trim()||void 0,time:I,isMe:!0,isNewMessage:!0 
			}),B.value="",T.value="",N.value="",y.value=!1,P.value=null,m() 
		};return(0,e.onMounted)(()=>{
			m() 
		}),(I,Q)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			class:(0,e.normalizeClass)(["chat-detail",{
				"chat-custom-css-enabled":(0,e.unref)(t) 
			}]),style:(0,e.normalizeStyle)(A.value?.chatBg?{
				backgroundImage:`url(${A.value.chatBg})` 
			}:{}) 
		},[(0,e.createCommentVNode)(" Header "),(0,e.createElementVNode)("div",BC,[(0,e.createElementVNode)("div",{
			class:"header-left",onClick:c 
		},[Q[10]||(Q[10]=(0,e.createElementVNode)("i",{
			class:"fas fa-chevron-left" 
		},null,-1)),A.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",yC,[(0,e.createElementVNode)("img",{
			src:A.value.avatar,class:"header-avatar",style:{
				width:"36px",height:"36px","border-radius":"50%","object-fit":"cover" 
			} 
		},null,8,kC),(0,e.createElementVNode)("div",EC,[(0,e.createElementVNode)("h2",null,(0,e.toDisplayString)(A.value.name),1),(0,e.createElementVNode)("div",wC,[(0,e.createElementVNode)("span",null,(0,e.toDisplayString)(A.value.members)+" \u4F4D\u91CD\u8981\u6210\u5458",1)])])])):(0,e.createCommentVNode)("v-if",!0)]),(0,e.createElementVNode)("div",{
			class:"header-icons" 
		},[(0,e.createElementVNode)("div",{
			class:"header-icon" 
		},[(0,e.createElementVNode)("i",{
			class:"fas fa-users" 
		},null,-1)]),(0,e.createElementVNode)("div",{
			class:"header-icon",onClick:be=>{const nm=A.value&&A.value.name;nm&&globalThis.__phoneEditGroup?globalThis.__phoneEditGroup(nm):toastr.error("\u6570\u636E\u5C42\u672A\u5C31\u7EEA")}
		},[(0,e.createElementVNode)("i",{
			class:"fas fa-ellipsis-v" 
		},null,-1)])])]),(0,e.createCommentVNode)(" Messages "),(0,e.createElementVNode)("div",{
			ref_key:"messagesContainer",ref:X,class:"chat-messages" 
		},[((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(C.value,be=>((0,e.openBlock)(),(0,e.createBlock)(la,{
			key:be.id,msg:be,"user-avatar":i.value,onRecall:j,onEdit:Le,onPrepareQuote:Z,onGenerateImage:f,onShowFileDetail:J,onImageVersion:__oVSetG 
		},null,8,["msg","user-avatar"]))),128)),(0,e.createCommentVNode)(" \u6253\u5B57\u6307\u793A\u5668 "),K.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",FC,[(0,e.createElementVNode)("div",NC,[(0,e.createElementVNode)("img",{
			src:oe.value?.avatar||A.value?.avatar||"",class:"avatar" 
		},null,8,VC)]),(0,e.createElementVNode)("div",DC,[oe.value?.name?((0,e.openBlock)(),(0,e.createElementBlock)("div",SC,(0,e.toDisplayString)(oe.value.name),1)):(0,e.createCommentVNode)("v-if",!0),Q[12]||(Q[12]=(0,e.createStaticVNode)('<div class="message-content typing-content" data-v-c81a319a><div class="typing-indicator" data-v-c81a319a><span class="typing-dot" data-v-c81a319a></span><span class="typing-dot" data-v-c81a319a></span><span class="typing-dot" data-v-c81a319a></span></div></div>',1))])])):(0,e.createCommentVNode)("v-if",!0)],512),(0,e.createCommentVNode)(" Function Bar "),le.value&&p.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",zC,[(0,e.createElementVNode)("div",{
			class:(0,e.normalizeClass)(["function-item",{
				active:!1 
			}]),onClick:Q[36]||(Q[36]=be=>Ee("reroll"))
		},[...Q[37]||(Q[37]=[(0,e.createElementVNode)("i",{
			class:"fas fa-redo-alt"
		},null,-1),(0,e.createElementVNode)("span",null,"\u91CDroll\u6700\u540E\u56DE\u590D",-1)])],2),(0,e.createElementVNode)("div",{
			class:(0,e.normalizeClass)(["function-item",{
				active:P.value==="sticker" 
			}]),onClick:Q[0]||(Q[0]=be=>Ee("sticker")) 
		},[...Q[13]||(Q[13]=[(0,e.createElementVNode)("i",{
			class:"fas fa-face-grin-squint-tears" 
		},null,-1),(0,e.createElementVNode)("span",null,"\u8868\u60C5\u5305",-1)])],2),(0,e.createElementVNode)("div",{
			class:(0,e.normalizeClass)(["function-item",{
				active:P.value==="emoji" 
			}]),onClick:Q[1]||(Q[1]=be=>Ee("emoji")) 
		},[...Q[14]||(Q[14]=[(0,e.createElementVNode)("i",{
			class:"fas fa-face-smile" 
		},null,-1),(0,e.createElementVNode)("span",null,"Emoji",-1)])],2),Q[18]||(Q[18]=(0,e.createElementVNode)("div",{
			class:"function-item disabled" 
		},[(0,e.createElementVNode)("i",{
			class:"fas fa-microphone" 
		}),(0,e.createElementVNode)("span",null,"\u8BED\u97F3")],-1)),(0,e.createElementVNode)("div",{
			class:(0,e.normalizeClass)(["function-item",{
				active:P.value==="image" 
			}]),onClick:Q[2]||(Q[2]=be=>Ee("image")) 
		},[...Q[15]||(Q[15]=[(0,e.createElementVNode)("i",{
			class:"fas fa-image" 
		},null,-1),(0,e.createElementVNode)("span",null,"\u56FE\u7247",-1)])],2),(0,e.createElementVNode)("div",{
			class:(0,e.normalizeClass)(["function-item",{
				active:P.value==="gallery" 
			}]),onClick:Q[3]||(Q[3]=be=>Ee("gallery")) 
		},[...Q[16]||(Q[16]=[(0,e.createElementVNode)("i",{
			class:"fas fa-images" 
		},null,-1),(0,e.createElementVNode)("span",null,"\u56FE\u5E93",-1)])],2),(0,e.createElementVNode)("div",{
			class:(0,e.normalizeClass)(["function-item",{
				active:P.value==="file" 
			}]),onClick:Q[4]||(Q[4]=be=>Ee("file")) 
		},[...Q[17]||(Q[17]=[(0,e.createElementVNode)("i",{
			class:"fas fa-file" 
		},null,-1),(0,e.createElementVNode)("span",null,"\u6587\u4EF6",-1)])],2),Q[19]||(Q[19]=(0,e.createElementVNode)("div",{
			class:"function-item disabled" 
		},[(0,e.createElementVNode)("i",{
			class:"fas fa-yen-sign" 
		}),(0,e.createElementVNode)("span",null,"\u8F6C\u8D26")],-1))])):(0,e.createCommentVNode)("v-if",!0),(0,e.createCommentVNode)(" Sticker Picker "),ce.value&&p.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",MC,[(0,e.createElementVNode)("div",IC,[((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(b.value,be=>((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:be.name,class:"sticker-item",onClick:Se=>(Be=>{
				if(!p.value)return;const ge=n();C.value.push({
					id:Date.now().toString(),type:"sticker",content:Be,time:ge,isMe:!0,isNewMessage:!0 
				}),ce.value=!1,P.value=null,m() 
			})(be.name) 
		},[(0,e.createElementVNode)("img",{
			src:be.url,alt:be.name,title:be.name,loading:"lazy",decoding:"async" 
		},null,8,jC)],8,TC))),128))])])):(0,e.createCommentVNode)("v-if",!0),(0,e.createCommentVNode)(" Emoji Picker "),H.value&&p.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",YC,[(0,e.createElementVNode)("div",GC,[((0,e.openBlock)(),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(d,be=>(0,e.createElementVNode)("span",{
			key:be,class:"emoji-item",onClick:Se=>(Be=>{
				p.value&&(E.value+=Be) 
			})(be) 
		},(0,e.toDisplayString)(be),9,UC)),64))])])):(0,e.createCommentVNode)("v-if",!0),(0,e.createCommentVNode)(" Image Input Panel "),se.value&&p.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",WC,[Q[20]||(Q[20]=(0,e.createElementVNode)("div",{
			class:"extend-input-header" 
		},[(0,e.createElementVNode)("i",{
			class:"fas fa-image" 
		}),(0,e.createElementVNode)("span",null,"\u56FE\u7247\u63CF\u8FF0")],-1)),(0,e.createElementVNode)("div",PC,[(0,e.withDirectives)((0,e.createElementVNode)("textarea",{
			"onUpdate:modelValue":Q[5]||(Q[5]=be=>M.value=be),class:"extend-textarea",placeholder:"\u63CF\u8FF0\u56FE\u7247\u5185\u5BB9...",rows:"1" 
		},null,512),[[e.vModelText,M.value]])]),(0,e.createElementVNode)("div",{
			class:"extend-input-footer" 
		},[(0,e.createElementVNode)("button",{
			class:"extend-send-btn",onClick:fe 
		},"\u53D1\u9001")])])):(0,e.createCommentVNode)("v-if",!0),(0,e.createCommentVNode)(" Chat Gallery Panel "),R.value&&p.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",qC,[Q[21]||(Q[21]=(0,e.createElementVNode)("div",{
			class:"extend-input-header" 
		},[(0,e.createElementVNode)("i",{
			class:"fas fa-images" 
		}),(0,e.createElementVNode)("span",null,"\u56FE\u5E93")],-1)),(0,e.createElementVNode)("div",_C,[U.value.length===0?((0,e.openBlock)(),(0,e.createElementBlock)("div",$C," \u6682\u65E0\u56FE\u7247\uFF08\u53EF\u5728\u76F8\u673A\u9875\u9762\u751F\u6210\u540E\u70B9\u201C\u4FDD\u5B58\u5230\u56FE\u5E93\u201D\uFF09 ")):((0,e.openBlock)(),(0,e.createElementBlock)("div",LC,[((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,null,(0,e.renderList)(U.value,(be,Se)=>((0,e.openBlock)(),(0,e.createElementBlock)("button",{
			key:`${be.url}_${Se}`,type:"button",class:"chat-gallery-item",onClick:Be=>(ge=>{
				const ve=String(ge?.url||"").trim();if(!ve)return;const Ve=n();C.value.push({
					id:Date.now().toString(),type:"image",content:ve,description:String(ge?.content||"").trim()||void 0,time:Ve,isMe:!0,isNewMessage:!0 
				}),R.value=!1,P.value=null,m() 
			})(be) 
		},[(0,e.createElementVNode)("img",{
			src:be.url,alt:"gallery",loading:"lazy",decoding:"async",draggable:"false",class:"chat-gallery-thumb" 
		},null,8,OC),be.content?((0,e.openBlock)(),(0,e.createElementBlock)("div",XC,(0,e.toDisplayString)(be.content),1)):(0,e.createCommentVNode)("v-if",!0)],8,RC))),128))]))])])):(0,e.createCommentVNode)("v-if",!0),(0,e.createCommentVNode)(" File Input Panel "),y.value&&p.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",QC,[Q[25]||(Q[25]=(0,e.createElementVNode)("div",{
			class:"extend-input-header file-header" 
		},[(0,e.createElementVNode)("i",{
			class:"fas fa-file" 
		}),(0,e.createElementVNode)("span",null,"\u53D1\u9001\u6587\u4EF6")],-1)),(0,e.createElementVNode)("div",ZC,[(0,e.createElementVNode)("div",HC,[Q[22]||(Q[22]=(0,e.createElementVNode)("label",{
			class:"file-label" 
		},"\u6587\u4EF6\u540D",-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{
			"onUpdate:modelValue":Q[6]||(Q[6]=be=>B.value=be),type:"text",class:"file-name-input",placeholder:"\u4F8B\u5982\uFF1A\u62A5\u544A.pdf" 
		},null,512),[[e.vModelText,B.value]])]),(0,e.createElementVNode)("div",JC,[Q[23]||(Q[23]=(0,e.createElementVNode)("label",{
			class:"file-label" 
		},"\u6587\u4EF6\u5927\u5C0F",-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{
			"onUpdate:modelValue":Q[7]||(Q[7]=be=>T.value=be),type:"text",class:"file-size-input",placeholder:"\u4F8B\u5982\uFF1A2.5MB" 
		},null,512),[[e.vModelText,T.value]])]),(0,e.createElementVNode)("div",KC,[Q[24]||(Q[24]=(0,e.createElementVNode)("label",{
			class:"file-label" 
		},"\u6587\u4EF6\u7B80\u4ECB",-1)),(0,e.withDirectives)((0,e.createElementVNode)("input",{
			"onUpdate:modelValue":Q[8]||(Q[8]=be=>N.value=be),type:"text",class:"file-desc-input",placeholder:"\u7B80\u5355\u63CF\u8FF0\u6587\u4EF6\u5185\u5BB9\uFF08\u53EF\u9009\uFF09" 
		},null,512),[[e.vModelText,N.value]])])]),(0,e.createElementVNode)("div",{
			class:"extend-input-footer" 
		},[(0,e.createElementVNode)("button",{
			class:"extend-send-btn file-send-btn",onClick:ne 
		},"\u53D1\u9001")])])):(0,e.createCommentVNode)("v-if",!0),(0,e.createCommentVNode)(" Input Area "),(0,e.createElementVNode)("div",em,[(0,e.createCommentVNode)(" Generating Indicator "),(0,e.createVNode)(e.Transition,{
			name:"generating-fade" 
		},{
			default:(0,e.withCtx)(()=>[q.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",nm,[Q[27]||(Q[27]=(0,e.createElementVNode)("div",{
				class:"generating-content" 
			},[(0,e.createElementVNode)("span",{
				class:"generating-dot" 
			}),(0,e.createElementVNode)("span",{
				class:"generating-text" 
			},"\u751F\u6210\u4E2D")],-1)),(0,e.createElementVNode)("button",{
				class:"generating-stop-btn",onClick:v 
			},[...Q[26]||(Q[26]=[(0,e.createElementVNode)("i",{
				class:"fas fa-stop" 
			},null,-1)])])])):(0,e.createCommentVNode)("v-if",!0)]),_:1 
		}),$.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",tm,[(0,e.createElementVNode)("div",{
			class:"quote-input-text",title:S.value 
		},(0,e.toDisplayString)(S.value),9,am),(0,e.createElementVNode)("button",{
			class:"quote-input-close",title:"\u53D6\u6D88\u5F15\u7528",onClick:te 
		},[...Q[28]||(Q[28]=[(0,e.createElementVNode)("i",{
			class:"fas fa-times" 
		},null,-1)])])])):(0,e.createCommentVNode)("v-if",!0),(0,e.createElementVNode)("div",rm,[p.value?((0,e.openBlock)(),(0,e.createElementBlock)("button",{
			key:0,class:(0,e.normalizeClass)(["more-btn",{
				active:le.value 
			}]),onClick:G 
		},[...Q[29]||(Q[29]=[(0,e.createElementVNode)("i",{
			class:"fas fa-plus" 
		},null,-1)])],2)):(0,e.createCommentVNode)("v-if",!0),(0,e.withDirectives)((0,e.createElementVNode)("input",{
			"onUpdate:modelValue":Q[9]||(Q[9]=be=>E.value=be),type:"text",class:"input-field",disabled:!p.value,placeholder:p.value?"\u53D1\u9001\u6D88\u606F...":"\u4F60\u4E0D\u5728\u8BE5\u7FA4\u804A\u4E2D\uFF0C\u53EA\u80FD\u5237\u65B0\u67E5\u770B",onKeyup:(0,e.withKeys)(u,["enter"]) 
		},null,40,om),[[e.vModelText,E.value]]),p.value?((0,e.openBlock)(),(0,e.createElementBlock)("button",{
			key:1,class:"action-btn send-btn",onClick:u 
		},[...Q[30]||(Q[30]=[(0,e.createElementVNode)("i",{
			class:"fas fa-paper-plane" 
		},null,-1)])])):(0,e.createCommentVNode)("v-if",!0),(0,e.createElementVNode)("button",{
			class:"action-btn refresh-btn",onClick:x 
		},[...Q[31]||(Q[31]=[(0,e.createElementVNode)("i",{
			class:"fas fa-sync-alt" 
		},null,-1)])])])]),(0,e.createCommentVNode)(" File Detail Modal "),g.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:6,class:"file-modal-overlay",onClick:(0,e.withModifiers)(re,["self"]) 
		},[(0,e.createElementVNode)("div",im,[(0,e.createElementVNode)("div",sm,[(0,e.createElementVNode)("div",{
			class:(0,e.normalizeClass)(["file-modal-icon",Ce(F.value?.filename)]) 
		},[...Q[32]||(Q[32]=[(0,e.createElementVNode)("svg",{
			viewBox:"0 0 24 24",fill:"white" 
		},[(0,e.createElementVNode)("path",{
			d:"M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z" 
		})],-1)])],2),Q[34]||(Q[34]=(0,e.createElementVNode)("span",null,"\u6587\u4EF6\u8BE6\u60C5",-1)),(0,e.createElementVNode)("button",{
			class:"file-modal-close",onClick:re 
		},[...Q[33]||(Q[33]=[(0,e.createElementVNode)("i",{
			class:"fa-solid fa-xmark" 
		},null,-1)])])]),(0,e.createElementVNode)("div",lm,[(0,e.createElementVNode)("div",cm,(0,e.toDisplayString)(F.value?.filename),1),(0,e.createElementVNode)("div",Am,[(0,e.createElementVNode)("span",dm,(0,e.toDisplayString)(F.value?.filesize),1),F.value?.time?((0,e.openBlock)(),(0,e.createElementBlock)("span",pm,(0,e.toDisplayString)(F.value.time),1)):(0,e.createCommentVNode)("v-if",!0)]),F.value?.description?((0,e.openBlock)(),(0,e.createElementBlock)("div",Cm,[Q[35]||(Q[35]=(0,e.createElementVNode)("div",{
			class:"file-modal-desc-label" 
		},"\u6587\u4EF6\u7B80\u4ECB",-1)),(0,e.createElementVNode)("div",mm,(0,e.toDisplayString)(F.value.description),1)])):(0,e.createCommentVNode)("v-if",!0)]),(0,e.createElementVNode)("div",{
			class:"file-modal-footer" 
		},[(0,e.createElementVNode)("button",{
			class:"file-modal-btn",onClick:re 
		},"\u5173\u95ED")])])])):(0,e.createCommentVNode)("v-if",!0)],6)) 
	} 
});
Fe(5891);
const um=(0,Ye.A)(gm,[["__scopeId","data-v-c81a319a"]]),fm={
	class:"chat-detail" 
},bm={
	class:"chat-header" 
},vm={
	class:"header-info" 
},xm={
	key:0,class:"header-avatar-stack","aria-label":"\u5077\u770B\u79C1\u804A\u5934\u50CF" 
},hm=["src"],Bm=["src"],ym=["src"],km={
	class:"header-text" 
},Em={
	class:"header-status" 
},wm={
	class:"file-modal" 
},Fm={
	class:"file-modal-header" 
},Nm={
	class:"file-modal-content" 
},Vm={
	class:"file-modal-name" 
},Dm={
	class:"file-modal-meta" 
},Sm={
	class:"file-modal-size" 
},zm={
	key:0,class:"file-modal-time" 
},Mm={
	key:0,class:"file-modal-desc" 
},Im={
	class:"file-modal-desc-content" 
},Tm=(0,e.defineComponent)({
	__name:"PeekChatDetail",props:{
		kind:{},target:{} 
	},emits:["back"],setup(a,{
		emit:r 
	}){
		const t=a,n=r,o=(0,e.computed)(()=>t.kind),s=(0,e.computed)(()=>String(t.target||"").trim()),i=(0,e.computed)(()=>o.value!=="private"?[]:s.value.split(",").map(ce=>ce.trim()).filter(Boolean)),l=(0,e.computed)(()=>i.value[0]||s.value),c=(0,e.computed)(()=>i.value[1]||""),A=ce=>{
			const H=String(ce||"").trim();if(!H)return"";const se=(0,Ue.nC)(H);return String(se?.avatar||"").trim()||(0,Ue.ev)(H) 
		},p=(0,e.computed)(()=>A(l.value)),C=(0,e.computed)(()=>c.value?A(c.value):""),E=(0,e.computed)(()=>o.value==="private"?`${l.value} \xB7 ${c.value||""}`.trim():s.value),$=(0,e.computed)(()=>o.value==="private"?"\u5077\u770B\u79C1\u804A":"\u5077\u770B\u7FA4\u804A"),O=(0,e.computed)(()=>o.value==="private"?p.value:(0,Ue.ev)(s.value)),w=(0,e.ref)(null),S=(0,e.ref)([]),Z=()=>{
			const ce=(0,Ue.qU)(s.value,o.value,100),H=[];let se=0;for(const R of ce)R.info.date&&H.push({
				id:`date-${R.messageId}-${R.blockIndex}`,type:"date-separator",content:R.info.date,time:R.info.time||"",isMe:!1 
			}),(R.messages||[]).forEach((y,M)=>{
				const B=(0,Ue.MI)(y,se++);if(B.tavern={
					messageId:R.messageId,blockIndex:R.blockIndex,messageIndex:M 
				},o.value==="private"){
					const T=String(B?.sender?.name||"").trim();B.isMe=!!(l.value&&T===l.value) 
				}
				H.push(B) 
			});S.value=H,(0,e.nextTick)(()=>{
				w.value&&(w.value.scrollTop=w.value.scrollHeight) 
			}) 
		};(0,e.watch)(()=>[o.value,s.value],()=>Z(),{
			immediate:!0 
		});const te=(0,e.ref)(!1),X=(0,e.ref)(null),K=ce=>{
			X.value=ce,te.value=!0 
		},oe=()=>{
			te.value=!1 
		},le=ce=>{
			if(!ce||!ce.includes("."))return"unknown";const H=ce.split(".").pop()?.toLowerCase()||"";if(!H)return"unknown";switch(H){
				case"doc":case"docx":return"docx";case"ppt":case"pptx":return"pptx";case"xls":case"xlsx":return"xlsx";case"rar":case"7z":case"zip":return"zip";case"pdf":return"pdf";default:return"unknown" 
			} 
		};return(ce,H)=>((0,e.openBlock)(),(0,e.createElementBlock)("div",fm,[(0,e.createCommentVNode)(" Header "),(0,e.createElementVNode)("div",bm,[(0,e.createElementVNode)("div",{
			class:"header-left",onClick:H[0]||(H[0]=se=>n("back")) 
		},[H[1]||(H[1]=(0,e.createElementVNode)("i",{
			class:"fas fa-chevron-left" 
		},null,-1)),(0,e.createElementVNode)("div",vm,[o.value==="private"?((0,e.openBlock)(),(0,e.createElementBlock)("div",xm,[(0,e.createElementVNode)("img",{
			src:p.value,class:"header-avatar header-avatar-back" 
		},null,8,hm),(0,e.createElementVNode)("img",{
			src:C.value,class:"header-avatar header-avatar-front" 
		},null,8,Bm)])):((0,e.openBlock)(),(0,e.createElementBlock)("img",{
			key:1,src:O.value,class:"header-avatar" 
		},null,8,ym)),(0,e.createElementVNode)("div",km,[(0,e.createElementVNode)("h2",null,(0,e.toDisplayString)(E.value),1),(0,e.createElementVNode)("div",Em,[(0,e.createElementVNode)("span",null,(0,e.toDisplayString)($.value),1)])])])]),H[2]||(H[2]=(0,e.createElementVNode)("div",{
			class:"header-icons" 
		},[(0,e.createElementVNode)("div",{
			class:"header-icon",title:"\u5077\u770B" 
		},[(0,e.createElementVNode)("i",{
			class:"fa-solid fa-eye" 
		})])],-1))]),(0,e.createCommentVNode)(" Messages "),(0,e.createElementVNode)("div",{
			ref_key:"messagesContainer",ref:w,class:"chat-messages" 
		},[o.value==="private"?((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,{
			key:0 
		},(0,e.renderList)(S.value,se=>((0,e.openBlock)(),(0,e.createBlock)(sa,{
			key:se.id,msg:se,"current-chat-avatar":C.value,"user-avatar":p.value,"is-group":!0,"sent-label":l.value||"\u6211","partner-name":c.value,onShowFileDetail:K 
		},null,8,["msg","current-chat-avatar","user-avatar","sent-label","partner-name"]))),128)):((0,e.openBlock)(!0),(0,e.createElementBlock)(e.Fragment,{
			key:1 
		},(0,e.renderList)(S.value,se=>((0,e.openBlock)(),(0,e.createBlock)(la,{
			key:se.id,msg:se,"user-avatar":void 0,onShowFileDetail:K 
		},null,8,["msg"]))),128))],512),(0,e.createCommentVNode)(" File Detail Modal "),te.value?((0,e.openBlock)(),(0,e.createElementBlock)("div",{
			key:0,class:"file-modal-overlay",onClick:(0,e.withModifiers)(oe,["self"]) 
		},[(0,e.createElementVNode)("div",wm,[(0,e.createElementVNode)("div",Fm,[(0,e.createElementVNode)("div",{
			class:(0,e.normalizeClass)(["file-modal-icon",le(X.value?.filename)]) 
		},[...H[3]||(H[3]=[(0,e.createElementVNode)("svg",{
			viewBox:"0 0 24 24",fill:"white" 
		},[(0,e.createElementVNode)("path",{
			d:"M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z" 
		})],-1)])],2),H[5]||(H[5]=(0,e.createElementVNode)("span",null,"\u6587\u4EF6\u8BE6\u60C5",-1)),(0,e.createElementVNode)("button",{
			class:"file-modal-close",onClick:oe 
		},[...H[4]||(H[4]=[(0,e.createElementVNode)("i",{
			class:"fa-solid fa-xmark" 
		},null,-1)])])]),(0,e.createElementVNode)("div",Nm,[(0,e.createElementVNode)("div",Vm,(0,e.toDisplayString)(X.value?.filename),1),(0,e.createElementVNode)("div",Dm,[(0,e.createElementVNode)("span",Sm,(0,e.toDisplayString)(X.value?.filesize),1),X.value?.time?((0,e.openBlock)(),(0,e.createElementBlock)("span",zm,(0,e.toDisplayString)(X.value.time),1)):(0,e.createCommentVNode)("v-if",!0)]),X.value?.description?((0,e.openBlock)(),(0,e.createElementBlock)("div",Mm,[H[6]||(H[6]=(0,e.createElementVNode)("div",{
			class:"file-modal-desc-label" 
		},"\u6587\u4EF6\u7B80\u4ECB",-1)),(0,e.createElementVNode)("div",Im,(0,e.toDisplayString)(X.value.description),1)])):(0,e.createCommentVNode)("v-if",!0)]),(0,e.createElementVNode)("div",{
			class:"file-modal-footer" 
		},[(0,e.createElementVNode)("button",{
			class:"file-modal-btn",onClick:oe 
		},"\u5173\u95ED")])])])):(0,e.createCommentVNode)("v-if",!0)])) 
	} 
});
Fe(8756);

;/*O3 活绑定暴露（跨模块共享；getter/setter 复刻单脚本作用域语义）*/
try{Object.defineProperty(globalThis,"Pn",{get:()=>Pn,set:v=>Pn=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"Tm",{get:()=>Tm,set:v=>Tm=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"Wp",{get:()=>Wp,set:v=>Wp=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"ir",{get:()=>ir,set:v=>ir=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"la",{get:()=>la,set:v=>la=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"sa",{get:()=>sa,set:v=>sa=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"um",{get:()=>um,set:v=>um=v,configurable:true})}catch(__e){}
