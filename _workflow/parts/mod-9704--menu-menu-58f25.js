Object.assign(globalThis.__wkMods,{9704(a,r,t){
	t.r(r),t.d(r,{
		default:()=>l 
	});
	var n=t(3492),o=t.n(n),s=t(8748),i=t.n(s)()(o());
	i.push([a.id,".detail-page[data-v-58f257aa]{height:100%;display:flex;flex-direction:column;overflow:hidden;background:linear-gradient(180deg,#E8F4FD 0%,#F0F7FC 100%)}.nav-bar[data-v-58f257aa]{display:flex;align-items:center;justify-content:space-between;padding:14px 16px;background:hsla(0,0%,100%,.8);backdrop-filter:blur(12px);border-bottom:1px solid rgba(143,184,237,.15);flex-shrink:0}.nav-left[data-v-58f257aa],.nav-right[data-v-58f257aa]{min-width:72px;display:flex;align-items:center;justify-content:flex-start}.nav-right[data-v-58f257aa]{justify-content:flex-end}.nav-back[data-v-58f257aa]{width:32px;height:32px;border:none;background:rgba(143,184,237,.1);color:#8fb8ed;cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:14px;border-radius:10px;transition:all .2s}.nav-back[data-v-58f257aa]:active{transform:scale(0.95);background:rgba(143,184,237,.2)}.nav-title[data-v-58f257aa]{font-size:16px;font-weight:700;color:#334155}.detail-content[data-v-58f257aa]{flex:1;overflow-y:auto;padding:16px}.menu[data-v-58f257aa]{display:flex;flex-direction:column;gap:12px}.menu-card[data-v-58f257aa]{background:hsla(0,0%,100%,.7);backdrop-filter:blur(12px);border-radius:18px;border:1px solid hsla(0,0%,100%,.6);box-shadow:0 4px 20px rgba(143,184,237,.12);padding:14px;display:flex;align-items:center;gap:12px;cursor:pointer;transition:all .2s;outline:none}.menu-card[data-v-58f257aa]:hover{background:hsla(0,0%,100%,.85);transform:translateX(4px)}.menu-card[data-v-58f257aa]:active{transform:scale(0.99)}.menu-icon[data-v-58f257aa]{width:42px;height:42px;border-radius:12px;display:flex;align-items:center;justify-content:center;color:#fff;font-size:16px;flex-shrink:0;background:linear-gradient(135deg,#8FB8ED,#7AA8E0)}.menu-info[data-v-58f257aa]{flex:1;min-width:0}.menu-title[data-v-58f257aa]{font-size:14px;font-weight:600;color:#1e293b}.menu-desc[data-v-58f257aa]{margin-top:4px;font-size:12px;color:#94a3b8;line-height:1.35}.menu-arrow[data-v-58f257aa]{font-size:12px;color:#94a3b8}","",{
		version:3,sources:["webpack://./src/\u624B\u673A\u6539\u8FDBShadow/apps/Assist/index.vue"],names:[],mappings:"AACA,8BACE,WAAA,CACA,YAAA,CACA,qBAAA,CACA,eAAA,CACA,0DAAA,CAGF,0BACE,YAAA,CACA,kBAAA,CACA,6BAAA,CACA,iBAAA,CACA,6BAAA,CACA,0BAAA,CACA,6CAAA,CACA,aAAA,CAGF,uDAEE,cAAA,CACA,YAAA,CACA,kBAAA,CACA,0BAAA,CAGF,4BACE,wBAAA,CAGF,2BACE,UAAA,CACA,WAAA,CACA,WAAA,CACA,+BAAA,CACA,aAAA,CACA,cAAA,CACA,YAAA,CACA,kBAAA,CACA,sBAAA,CACA,cAAA,CACA,kBAAA,CACA,kBAAA,CAEA,kCACE,qBAAA,CACA,+BAAA,CAIJ,4BACE,cAAA,CACA,eAAA,CACA,aAAA,CAGF,iCACE,MAAA,CACA,eAAA,CACA,YAAA,CAGF,uBACE,YAAA,CACA,qBAAA,CACA,QAAA,CAGF,4BACE,6BAAA,CACA,0BAAA,CACA,kBAAA,CACA,mCAAA,CACA,2CAAA,CACA,YAAA,CACA,YAAA,CACA,kBAAA,CACA,QAAA,CACA,cAAA,CACA,kBAAA,CACA,YAAA,CAEA,kCACE,8BAAA,CACA,yBAAA,CAGF,mCACE,qBAAA,CAIJ,4BACE,UAAA,CACA,WAAA,CACA,kBAAA,CACA,YAAA,CACA,kBAAA,CACA,sBAAA,CACA,UAAA,CACA,cAAA,CACA,aAAA,CACA,kDAAA,CAGF,4BACE,MAAA,CACA,WAAA,CAGF,6BACE,cAAA,CACA,eAAA,CACA,aAAA,CAGF,4BACE,cAAA,CACA,cAAA,CACA,aAAA,CACA,gBAAA,CAGF,6BACE,cAAA,CACA,aAAA",sourcesContent:[`
.detail-page {
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: linear-gradient(180deg, #E8F4FD 0%, #F0F7FC 100%);
}

.nav-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 16px;
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(143, 184, 237, 0.15);
  flex-shrink: 0;
}

.nav-left,
.nav-right {
  min-width: 72px;
  display: flex;
  align-items: center;
  justify-content: flex-start;
}

.nav-right {
  justify-content: flex-end;
}

.nav-back {
  width: 32px;
  height: 32px;
  border: none;
  background: rgba(143, 184, 237, 0.1);
  color: #8FB8ED;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  border-radius: 10px;
  transition: all 0.2s;

  &:active {
    transform: scale(0.95);
    background: rgba(143, 184, 237, 0.2);
  }
}

.nav-title {
  font-size: 16px;
  font-weight: 700;
  color: #334155;
}

.detail-content {
  flex: 1;
  overflow-y: auto;
  padding: 16px;
}

.menu {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.menu-card {
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(12px);
  border-radius: 18px;
  border: 1px solid rgba(255, 255, 255, 0.6);
  box-shadow: 0 4px 20px rgba(143, 184, 237, 0.12);
  padding: 14px;
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  transition: all 0.2s;
  outline: none;

  &:hover {
    background: rgba(255, 255, 255, 0.85);
    transform: translateX(4px);
  }

  &:active {
    transform: scale(0.99);
  }
}

.menu-icon {
  width: 42px;
  height: 42px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 16px;
  flex-shrink: 0;
  background: linear-gradient(135deg, #8FB8ED, #7AA8E0);
}

.menu-info {
  flex: 1;
  min-width: 0;
}

.menu-title {
  font-size: 14px;
  font-weight: 600;
  color: #1E293B;
}

.menu-desc {
  margin-top: 4px;
  font-size: 12px;
  color: #94A3B8;
  line-height: 1.35;
}

.menu-arrow {
  font-size: 12px;
  color: #94A3B8;
}
`],sourceRoot:"" 
	}]);
	const l=i 
}});
