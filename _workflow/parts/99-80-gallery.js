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

;/*O3 活绑定暴露（跨模块共享；getter/setter 复刻单脚本作用域语义）*/
try{Object.defineProperty(globalThis,"Cw",{get:()=>Cw,set:v=>Cw=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"Gk",{get:()=>Gk,set:v=>Gk=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"_E",{get:()=>_E,set:v=>_E=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"jy",{get:()=>jy,set:v=>jy=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"lw",{get:()=>lw,set:v=>lw=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"mr",{get:()=>mr,set:v=>mr=v,configurable:true})}catch(__e){}
try{Object.defineProperty(globalThis,"nw",{get:()=>nw,set:v=>nw=v,configurable:true})}catch(__e){}
