// O3 拆分（自 99-90-settings.js 机械切分，语句边界 acorn/vm 验证，零代码改动）：原文件 L1–L1228 | Vue 设置组件（scopeId 工厂等）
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
