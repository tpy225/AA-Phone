Object.assign(globalThis.__wkMods,{9852(a,r,t){
	t.d(r,{
		Q:()=>A,X:()=>c 
	});
	var n=t(4061);
	const o="phone_display_settings",s={
		showOnInit:!0,showFloatingButton:!1,appendToLastMessage:!1,chatAppendToLastMessage:!1,historyReadCount:100,emitGenerationEnded:!1,controlsInNotchArea:!1,useDateTimeVariables:!1,dateVariableBinding:null,timeVariableBinding:null 
	},i=(0,n.ref)({
		...s 
	});
	let l=!1;
	function c(){
		const p=()=>{
			try{
				localStorage.setItem(o,JSON.stringify(i.value)),console.info("[DisplaySettings] \u8BBE\u7F6E\u5DF2\u4FDD\u5B58") 
			}catch(C){
				console.error("[DisplaySettings] \u4FDD\u5B58\u8BBE\u7F6E\u5931\u8D25:",C) 
			} 
		};
		return{
			displaySettings:i,loadSettings:()=>{
				if(l)return i.value;
				l=!0;
				try{
					const C=localStorage.getItem(o);
					if(C){
						const E=JSON.parse(C);
						i.value={
							showOnInit:E.showOnInit??s.showOnInit,showFloatingButton:E.showFloatingButton??s.showFloatingButton,appendToLastMessage:E.appendToLastMessage??s.appendToLastMessage,chatAppendToLastMessage:E.chatAppendToLastMessage??s.chatAppendToLastMessage,historyReadCount:E.historyReadCount??s.historyReadCount,emitGenerationEnded:E.emitGenerationEnded??s.emitGenerationEnded,controlsInNotchArea:E.controlsInNotchArea??s.controlsInNotchArea,useDateTimeVariables:E.useDateTimeVariables??s.useDateTimeVariables,dateVariableBinding:E.dateVariableBinding??s.dateVariableBinding,timeVariableBinding:E.timeVariableBinding??s.timeVariableBinding 
						} 
					} 
				}catch(C){
					console.error("[DisplaySettings] \u52A0\u8F7D\u8BBE\u7F6E\u5931\u8D25:",C) 
				}
				return i.value 
			},saveSettings:p,updateSetting:(C,E)=>{
				i.value[C]=E,p() 
			} 
		} 
	}
	function A(){
		try{
			const p=localStorage.getItem(o);
			if(p){
				const C=JSON.parse(p);
				return{
					showOnInit:C.showOnInit??s.showOnInit,showFloatingButton:C.showFloatingButton??s.showFloatingButton,appendToLastMessage:C.appendToLastMessage??s.appendToLastMessage,chatAppendToLastMessage:C.chatAppendToLastMessage??s.chatAppendToLastMessage,historyReadCount:C.historyReadCount??s.historyReadCount,emitGenerationEnded:C.emitGenerationEnded??s.emitGenerationEnded,controlsInNotchArea:C.controlsInNotchArea??s.controlsInNotchArea,useDateTimeVariables:C.useDateTimeVariables??s.useDateTimeVariables,dateVariableBinding:C.dateVariableBinding??s.dateVariableBinding,timeVariableBinding:C.timeVariableBinding??s.timeVariableBinding 
				} 
			} 
		}catch(p){
			console.error("[DisplaySettings] \u8BFB\u53D6\u8BBE\u7F6E\u5931\u8D25:",p) 
		}
		return{
			...s 
		} 
	} 
}});
