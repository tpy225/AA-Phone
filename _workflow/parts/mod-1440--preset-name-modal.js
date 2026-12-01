Object.assign(globalThis.__wkMods,{1440(a,r,t){
	t.r(r),t.d(r,{
		default:()=>l 
	});
	var n=t(3492),o=t.n(n),s=t(8748),i=t.n(s)()(o());
	i.push([a.id,`.preset-modal-overlay[data-v-f9ae494c]{position:absolute;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,0.4);display:flex;align-items:center;justify-content:center;z-index:1000;padding:20px;box-sizing:border-box}.preset-modal[data-v-f9ae494c]{width:280px;background:white;border-radius:16px;padding:20px;box-shadow:0 20px 40px rgba(0,0,0,0.2)}.preset-modal-title[data-v-f9ae494c]{font-size:16px;font-weight:600;color:#475569;text-align:center;margin-bottom:16px}.preset-modal-input[data-v-f9ae494c]{width:100%;padding:12px 14px;font-size:14px;color:#475569;background-color:rgba(255,255,255,0.7) !important;border:none !important;border-radius:12px;outline:none;box-sizing:border-box;transition:all 0.2s;-webkit-appearance:none;appearance:none;box-shadow:inset 0 1px 2px rgba(143,184,237,0.1)}.preset-modal-input[data-v-f9ae494c]:focus{background-color:rgba(255,255,255,0.9) !important;box-shadow:0 0 0 2px rgba(143,184,237,0.3),inset 0 1px 2px rgba(143,184,237,0.1)}.preset-modal-actions[data-v-f9ae494c]{display:flex;gap:10px;margin-top:16px}.preset-modal-btn[data-v-f9ae494c]{flex:1;padding:12px;font-size:14px;font-weight:500;border:none;border-radius:12px;cursor:pointer;transition:all 0.2s}.preset-modal-btn.cancel[data-v-f9ae494c]{background:#F1F5F9;color:#64748B}.preset-modal-btn.cancel[data-v-f9ae494c]:hover{background:#E2E8F0}.preset-modal-btn.confirm[data-v-f9ae494c]{background:linear-gradient(135deg,#8FB8ED,#7AA8E0);color:white}.preset-modal-btn.confirm[data-v-f9ae494c]:hover{box-shadow:0 4px 12px rgba(143,184,237,0.3)}.preset-modal-btn.confirm[data-v-f9ae494c]:disabled{opacity:0.5;cursor:not-allowed}.preset-modal-btn[data-v-f9ae494c]:active{transform:scale(0.98)}
`,"",{
		version:3,sources:["webpack://./src/\u624B\u673A\u6539\u8FDBShadow/apps/Settings/components/modals/PresetNameModal.vue"],names:[],mappings:"AA+DA,uCACE,iBAAkB,CAClB,KAAM,CACN,MAAO,CACP,OAAQ,CACR,QAAS,CACT,0BAA8B,CAC9B,YAAa,CACb,kBAAmB,CACnB,sBAAuB,CACvB,YAAa,CACb,YAAa,CACb,qBACF,CAEA,+BACE,WAAY,CACZ,gBAAiB,CACjB,kBAAmB,CACnB,YAAa,CACb,sCACF,CAEA,qCACE,cAAe,CACf,eAAgB,CAChB,aAAc,CACd,iBAAkB,CAClB,kBACF,CAEA,qCACE,UAAW,CACX,iBAAkB,CAClB,cAAe,CACf,aAAc,CACd,iDAAqD,CACrD,sBAAuB,CACvB,kBAAmB,CACnB,YAAa,CACb,qBAAsB,CACtB,mBAAoB,CACpB,uBAAwB,CAExB,eAAgB,CAChB,gDACF,CAEA,2CACE,iDAAqD,CACrD,gFACF,CAEA,uCACE,YAAa,CACb,QAAS,CACT,eACF,CAEA,mCACE,MAAO,CACP,YAAa,CACb,cAAe,CACf,eAAgB,CAChB,WAAY,CACZ,kBAAmB,CACnB,cAAe,CACf,mBACF,CAEA,0CACE,kBAAmB,CACnB,aACF,CAEA,gDACE,kBACF,CAEA,2CACE,kDAAqD,CACrD,WACF,CAEA,iDACE,2CACF,CAEA,oDACE,WAAY,CACZ,kBACF,CAEA,0CACE,qBACF",sourcesContent:[`<template>\r
  <div v-if="visible" class="preset-modal-overlay" @click="handleClose">\r
    <div class="preset-modal" @click.stop>\r
      <div class="preset-modal-title">\r
        {{ mode === 'create' ? '\u65B0\u5EFA\u9884\u8BBE' : '\u91CD\u547D\u540D\u9884\u8BBE' }}\r
      </div>\r
      <input\r
        ref="inputRef"\r
        v-model="nameValue"\r
        class="preset-modal-input"\r
        placeholder="\u8BF7\u8F93\u5165\u9884\u8BBE\u540D\u79F0"\r
        @keyup.enter="handleConfirm"\r
      />\r
      <div class="preset-modal-actions">\r
        <button class="preset-modal-btn cancel" @click="handleClose">\u53D6\u6D88</button>\r
        <button class="preset-modal-btn confirm" @click="handleConfirm" :disabled="!nameValue.trim()">\u786E\u5B9A</button>\r
      </div>\r
    </div>\r
  </div>\r
</template>\r
\r
<script setup lang="ts">\r
import { ref, watch, nextTick } from 'vue';\r
\r
const props = defineProps<{\r
  visible: boolean;\r
  mode: 'create' | 'rename';\r
  initialName?: string;\r
}>();\r
\r
const emit = defineEmits<{\r
  (e: 'update:visible', value: boolean): void;\r
  (e: 'confirm', name: string): void;\r
}>();\r
\r
const nameValue = ref('');\r
const inputRef = ref<HTMLInputElement | null>(null);\r
\r
// \u5F53\u5F39\u7A97\u6253\u5F00\u65F6\uFF0C\u8BBE\u7F6E\u521D\u59CB\u503C\u5E76\u805A\u7126\u8F93\u5165\u6846\r
watch(() => props.visible, (newVal) => {\r
  if (newVal) {\r
    nameValue.value = props.initialName || '';\r
    nextTick(() => {\r
      inputRef.value?.focus();\r
    });\r
  }\r
});\r
\r
const handleClose = () => {\r
  emit('update:visible', false);\r
};\r
\r
const handleConfirm = () => {\r
  const name = nameValue.value.trim();\r
  if (name) {\r
    emit('confirm', name);\r
    emit('update:visible', false);\r
  }\r
};\r
<\/script>\r
\r
<style scoped>\r
/* \u9884\u8BBE\u540D\u79F0\u5F39\u7A97 */\r
.preset-modal-overlay {\r
  position: absolute;\r
  top: 0;\r
  left: 0;\r
  right: 0;\r
  bottom: 0;\r
  background: rgba(0, 0, 0, 0.4);\r
  display: flex;\r
  align-items: center;\r
  justify-content: center;\r
  z-index: 1000;\r
  padding: 20px;\r
  box-sizing: border-box;\r
}\r
\r
.preset-modal {\r
  width: 280px;\r
  background: white;\r
  border-radius: 16px;\r
  padding: 20px;\r
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);\r
}\r
\r
.preset-modal-title {\r
  font-size: 16px;\r
  font-weight: 600;\r
  color: #475569;\r
  text-align: center;\r
  margin-bottom: 16px;\r
}\r
\r
.preset-modal-input {\r
  width: 100%;\r
  padding: 12px 14px;\r
  font-size: 14px;\r
  color: #475569;\r
  background-color: rgba(255, 255, 255, 0.7) !important;\r
  border: none !important;\r
  border-radius: 12px;\r
  outline: none;\r
  box-sizing: border-box;\r
  transition: all 0.2s;\r
  -webkit-appearance: none;\r
  -moz-appearance: none;\r
  appearance: none;\r
  box-shadow: inset 0 1px 2px rgba(143, 184, 237, 0.1);\r
}\r
\r
.preset-modal-input:focus {\r
  background-color: rgba(255, 255, 255, 0.9) !important;\r
  box-shadow: 0 0 0 2px rgba(143, 184, 237, 0.3), inset 0 1px 2px rgba(143, 184, 237, 0.1);\r
}\r
\r
.preset-modal-actions {\r
  display: flex;\r
  gap: 10px;\r
  margin-top: 16px;\r
}\r
\r
.preset-modal-btn {\r
  flex: 1;\r
  padding: 12px;\r
  font-size: 14px;\r
  font-weight: 500;\r
  border: none;\r
  border-radius: 12px;\r
  cursor: pointer;\r
  transition: all 0.2s;\r
}\r
\r
.preset-modal-btn.cancel {\r
  background: #F1F5F9;\r
  color: #64748B;\r
}\r
\r
.preset-modal-btn.cancel:hover {\r
  background: #E2E8F0;\r
}\r
\r
.preset-modal-btn.confirm {\r
  background: linear-gradient(135deg, #8FB8ED, #7AA8E0);\r
  color: white;\r
}\r
\r
.preset-modal-btn.confirm:hover {\r
  box-shadow: 0 4px 12px rgba(143, 184, 237, 0.3);\r
}\r
\r
.preset-modal-btn.confirm:disabled {\r
  opacity: 0.5;\r
  cursor: not-allowed;\r
}\r
\r
.preset-modal-btn:active {\r
  transform: scale(0.98);\r
}\r
</style>\r
`],sourceRoot:"" 
	}]);
	const l=i 
}});
