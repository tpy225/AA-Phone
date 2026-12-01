Object.assign(globalThis.__wkMods,{8748(a){
	a.exports=function(r){
		var t=[];
		return t.toString=function(){
			return this.map(function(n){
				var o="",s=n[5]!==void 0;return n[4]&&(o+="@supports (".concat(n[4],") {")),n[2]&&(o+="@media ".concat(n[2]," {")),s&&(o+="@layer".concat(n[5].length>0?" ".concat(n[5]):""," {")),o+=r(n),s&&(o+="}"),n[2]&&(o+="}"),n[4]&&(o+="}"),o 
			}).join("") 
		},t.i=function(n,o,s,i,l){
			typeof n=="string"&&(n=[[null,n,void 0]]);
			var c={};
			if(s)for(var A=0;A<this.length;A++){
				var p=this[A][0];
				p!=null&&(c[p]=!0) 
			}
			for(var C=0;C<n.length;C++){
				var E=[].concat(n[C]);
				s&&c[E[0]]||(l!==void 0&&(E[5]===void 0||(E[1]="@layer".concat(E[5].length>0?" ".concat(E[5]):""," {").concat(E[1],"}")),E[5]=l),o&&(E[2]&&(E[1]="@media ".concat(E[2]," {").concat(E[1],"}")),E[2]=o),i&&(E[4]?(E[1]="@supports (".concat(E[4],") {").concat(E[1],"}"),E[4]=i):E[4]="".concat(i)),t.push(E)) 
			} 
		},t 
	} 
}});
