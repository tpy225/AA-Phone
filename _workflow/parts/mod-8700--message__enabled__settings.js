Object.assign(globalThis.__wkMods,{8700(a,r,t){
	t.d(r,{
		I:()=>le,Mr:()=>S,Ms:()=>oe,NX:()=>ce,b0:()=>te,fg:()=>p,k$:()=>K,n6:()=>M,qQ:()=>X,uH:()=>R,vM:()=>Z,xm:()=>y 
	});
	var n=t(2224),o=t.n(n),s=t(8846);
	const i="phone_date_time",l="2025\u5E741\u67081\u65E5",c="12:00";
	let A=null;
	function p(B){
		A=B 
	}
	function C(B){
		if(A)try{
			A(B) 
		}catch(T){
			console.warn("[DateTimeVariables] \u66F4\u65B0\u624B\u673A\u65F6\u95F4\u663E\u793A\u5931\u8D25(\u5FFD\u7565):",T) 
		} 
	}
	function E(B,T,N){
		if(!Number.isFinite(B)||!Number.isFinite(T)||!Number.isFinite(N)||B<1||B>9999||T<1||T>12||N<1||N>31)return!1;
		const P=new Date(B,T-1,N);
		return P.getFullYear()===B&&P.getMonth()===T-1&&P.getDate()===N 
	}
	function $(B){
		const T=B.trim();
		if(!T)return T;
		const N=T.match(/^(\d{4})年(\d{1,2})月(\d{1,2})日$/);
		if(N){
			const b=Number(N[1]),m=Number(N[2]),u=Number(N[3]);
			return E(b,m,u)?`${b}\u5E74${m}\u6708${u}\u65E5`:T 
		}
		const P=T.match(/^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})$/);
		if(!P)return T;
		const U=Number(P[1]),h=Number(P[2]),d=Number(P[3]);
		return E(U,h,d)?`${U}\u5E74${h}\u6708${d}\u65E5`:T 
	}
	function O(B){
		return B==null?null:typeof B=="string"?B.trim()||null:typeof B=="number"||typeof B=="boolean"?String(B):null 
	}
	function w(B){
		if(!B||typeof B!="object")return null;
		const T=B.type,N=B.path;
		if(T!=="chat"&&T!=="message")return null;
		const P=typeof N=="string"?N.trim():"";
		return P?{
			type:T,path:P 
		}:null 
	}
	function S(){
		try{
			const B=getVariables({
				type:"chat" 
			})||{},T=o().get(B,`${i}.settings`);
			return{
				enabled:!!T?.enabled,dateVariableBinding:w(T?.dateVariableBinding),timeVariableBinding:w(T?.timeVariableBinding) 
			} 
		}catch(B){
			return console.warn("[DateTimeVariables] \u8BFB\u53D6\u65F6\u95F4\u8BBE\u7F6E\u5931\u8D25(\u5FFD\u7565):",B),{
				enabled:!1,dateVariableBinding:null,timeVariableBinding:null 
			} 
		} 
	}
	function Z(B){
		try{
			const T=getVariables({
				type:"chat" 
			})||{},N=o().get(T,`${i}.settings`),P=N&&typeof N=="object"&&!Array.isArray(N)?{
				...N 
			}:{};
			typeof B.enabled=="boolean"&&o().set(P,"enabled",B.enabled),"dateVariableBinding"in B&&o().set(P,"dateVariableBinding",B.dateVariableBinding),"timeVariableBinding"in B&&o().set(P,"timeVariableBinding",B.timeVariableBinding),o().set(T,`${i}.settings`,P),replaceVariables(T,{
				type:"chat" 
			}) 
		}catch(T){
			console.warn("[DateTimeVariables] \u4FDD\u5B58\u65F6\u95F4\u8BBE\u7F6E\u5931\u8D25(\u5FFD\u7565):",T) 
		} 
	}
	function te(){
		try{
			const B=getVariables({
				type:"chat" 
			})||{},T=O(o().get(B,`${i}.date`)),N=O(o().get(B,`${i}.time`)),P={};
			return T&&(P.date=T),N&&(P.time=N),P 
		}catch(B){
			return console.warn("[DateTimeVariables] \u8BFB\u53D6\u804A\u5929\u53D8\u91CF\u5931\u8D25(\u5FFD\u7565):",B),{} 
		} 
	}
	function X(){
		try{
			const B=getVariables({
				type:"chat" 
			})||{},T=o().get(B,i),N=T&&typeof T=="object"&&!Array.isArray(T)?{
				...T 
			}:{};
			O(o().get(N,"date"))||o().set(N,"date",l),O(o().get(N,"time"))||o().set(N,"time",c);
			const P=o().get(N,"settings"),U=P&&typeof P=="object"&&!Array.isArray(P)?{
				...P 
			}:{};
			typeof U.enabled!="boolean"&&(U.enabled=!1),"dateVariableBinding"in U||(U.dateVariableBinding=null),"timeVariableBinding"in U||(U.timeVariableBinding=null),o().set(N,"settings",U),o().set(B,i,N),replaceVariables(B,{
				type:"chat" 
			}) 
		}catch(B){
			console.warn("[DateTimeVariables] \u521D\u59CB\u5316\u804A\u5929\u53D8\u91CF\u5931\u8D25(\u5FFD\u7565):",B) 
		} 
	}
	function K(B){
		const T=O(B.date),N=T?$(T):null,P=O(B.time);
		if(N||P)try{
			const U=getVariables({
				type:"chat" 
			})||{},h=o().get(U,i),d=h&&typeof h=="object"&&!Array.isArray(h)?{
				...h 
			}:{};
			N&&o().set(d,"date",N),P&&o().set(d,"time",P),o().set(U,i,d),replaceVariables(U,{
				type:"chat" 
			}) 
		}catch(U){
			console.warn("[DateTimeVariables] \u4FDD\u5B58\u804A\u5929\u53D8\u91CF\u5931\u8D25(\u5FFD\u7565):",U) 
		} 
	}
	function oe(){
		if(X(),!S().enabled)return void C({
			date:l,time:c 
		});
		const B=te();
		C({
			date:B.date?$(B.date):l,time:B.time||c 
		}) 
	}
	function le(){
		if(!S().enabled)return l;
		const B=te().date;
		return B?$(B):l 
	}
	function ce(){
		return S().enabled&&te().time||c 
	}
	function H(B,T){
		if(!B)return null;
		const N=(B.path||"").trim();
		if(!N)return null;
		try{
			if(B.type==="chat"){
				const P=getVariables({
					type:"chat" 
				})||{};
				return O(o().get(P,N)) 
			}
			if(B.type==="message"){
				const P=typeof T=="number"&&T>=0?T:getLastMessageId();
				if(P<0)return null;
				const U=getVariables({
					type:"message",message_id:P 
				})||{};
				return O(o().get(U,N)) 
			} 
		}catch(P){
			console.warn("[DateTimeVariables] \u8BFB\u53D6\u7ED1\u5B9A\u53D8\u91CF\u5931\u8D25(\u5FFD\u7565):",B.type,N,P) 
		}
		return null 
	}
	function se(B){
		return!B||typeof B!="object"?{
			dateValue:null,timeValue:null 
		}:{
			dateValue:O(o().get(B,"date")),timeValue:O(o().get(B,"time")) 
		} 
	}
	function R(B){
		X();
		const T=S(),N=(function(h){
			const d=se(h);if(d.dateValue||d.timeValue||!h||typeof h!="object")return d;const b=[];for(const m of["group_message","listen_together","listen-together","dynamic","homepage","forum","forum_post","email","browser","call","phone_module"]){
				const u=h[m];u&&typeof u=="object"&&b.push(u) 
			}
			for(const m of b){
				const u=se(m);if(u.dateValue||u.timeValue)return u 
			}
			return{
				dateValue:null,timeValue:null 
			} 
		})(B),P=N.dateValue?$(N.dateValue):null,U=N.timeValue;
		(P||U)&&(K({
			date:P??void 0,time:U??void 0 
		}),T.enabled&&C({
			date:P??void 0,time:U??void 0 
		})) 
	}
	function y(B){
		X();
		const T=S();
		if(!T.enabled)return;
		const N=H(T.dateVariableBinding,B),P=N?$(N):null,U=H(T.timeVariableBinding,B);
		(P||U)&&(K({
			date:P??void 0,time:U??void 0 
		}),C({
			date:P??void 0,time:U??void 0 
		})) 
	}
	function M(){
		X(),oe(),eventOn(tavern_events.GENERATION_ENDED,B=>{
			if(S().enabled){
				if(typeof B=="number"){
					const T=SillyTavern.getCurrentChatId?.();if((0,s.v)(T,B))return 
				}
				y(B) 
			} 
		}) 
	} 
}});
