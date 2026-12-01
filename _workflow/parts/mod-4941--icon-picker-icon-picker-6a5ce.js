Object.assign(globalThis.__wkMods,{4941(a,r,t){
	t.r(r),t.d(r,{
		default:()=>l 
	});
	var n=t(3492),o=t.n(n),s=t(8748),i=t.n(s)()(o());
	i.push([a.id,`.icon-picker-overlay[data-v-6a5ceb3b]{position:absolute;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,0.5);display:flex;align-items:center;justify-content:center;z-index:1000;padding:20px;box-sizing:border-box}.icon-picker-modal[data-v-6a5ceb3b]{width:100%;max-width:320px;max-height:70vh;background:white;border-radius:20px;padding:16px;box-shadow:0 20px 50px rgba(0,0,0,0.25);display:flex;flex-direction:column;overflow:hidden}.icon-picker-header[data-v-6a5ceb3b]{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px}.icon-picker-title[data-v-6a5ceb3b]{font-size:18px;font-weight:600;color:#475569}.icon-picker-close[data-v-6a5ceb3b]{width:32px;height:32px;border-radius:50%;background:rgba(143,184,237,0.1);border:none;color:#64748B;display:flex;align-items:center;justify-content:center;cursor:pointer;transition:all 0.2s}.icon-picker-close[data-v-6a5ceb3b]:active{background:rgba(143,184,237,0.2);color:#8FB8ED}.icon-category-tabs[data-v-6a5ceb3b]{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px;padding-bottom:12px;border-bottom:1px solid rgba(143,184,237,0.15)}.icon-category-tab[data-v-6a5ceb3b]{padding:6px 12px;border-radius:16px;font-size:12px;font-weight:500;background:rgba(143,184,237,0.1);border:none;color:#64748B;cursor:pointer;transition:all 0.2s}.icon-category-tab.active[data-v-6a5ceb3b]{background:linear-gradient(135deg,#8FB8ED,#A8D0F0);color:white}.icon-category-tab[data-v-6a5ceb3b]:not(.active):active{background:rgba(143,184,237,0.2)}.icon-picker-grid[data-v-6a5ceb3b]{display:grid;grid-template-columns:repeat(6,1fr);gap:8px;overflow-y:auto;max-height:200px;padding:4px}.icon-picker-item[data-v-6a5ceb3b]{width:100%;aspect-ratio:1;display:flex;align-items:center;justify-content:center;background:rgba(143,184,237,0.08);border-radius:10px;cursor:pointer;transition:all 0.2s;font-size:18px;color:#64748B}.icon-picker-item[data-v-6a5ceb3b]:hover{background:rgba(143,184,237,0.15);color:#8FB8ED;transform:scale(1.05)}.icon-picker-item[data-v-6a5ceb3b]:active{transform:scale(0.95);background:rgba(143,184,237,0.25)}
`,"",{
		version:3,sources:["webpack://./src/\u624B\u673A\u6539\u8FDBShadow/apps/Settings/components/modals/IconPickerModal.vue"],names:[],mappings:"AAsEA,sCACE,iBAAkB,CAClB,KAAM,CACN,MAAO,CACP,OAAQ,CACR,QAAS,CACT,0BAA8B,CAC9B,YAAa,CACb,kBAAmB,CACnB,sBAAuB,CACvB,YAAa,CACb,YAAa,CACb,qBACF,CAEA,oCACE,UAAW,CACX,eAAgB,CAChB,eAAgB,CAChB,gBAAiB,CACjB,kBAAmB,CACnB,YAAa,CACb,uCAA2C,CAC3C,YAAa,CACb,qBAAsB,CACtB,eACF,CAEA,qCACE,YAAa,CACb,kBAAmB,CACnB,6BAA8B,CAC9B,kBACF,CAEA,oCACE,cAAe,CACf,eAAgB,CAChB,aACF,CAEA,oCACE,UAAW,CACX,WAAY,CACZ,iBAAkB,CAClB,gCAAoC,CACpC,WAAY,CACZ,aAAc,CACd,YAAa,CACb,kBAAmB,CACnB,sBAAuB,CACvB,cAAe,CACf,mBACF,CAEA,2CACE,gCAAoC,CACpC,aACF,CAEA,qCACE,YAAa,CACb,cAAe,CACf,OAAQ,CACR,kBAAmB,CACnB,mBAAoB,CACpB,8CACF,CAEA,oCACE,gBAAiB,CACjB,kBAAmB,CACnB,cAAe,CACf,eAAgB,CAChB,gCAAoC,CACpC,WAAY,CACZ,aAAc,CACd,cAAe,CACf,mBACF,CAEA,2CACE,kDAAqD,CACrD,WACF,CAEA,wDACE,gCACF,CAEA,mCACE,YAAa,CACb,mCAAqC,CACrC,OAAQ,CACR,eAAgB,CAChB,gBAAiB,CACjB,WACF,CAEA,mCACE,UAAW,CACX,cAAe,CACf,YAAa,CACb,kBAAmB,CACnB,sBAAuB,CACvB,iCAAqC,CACrC,kBAAmB,CACnB,cAAe,CACf,mBAAoB,CACpB,cAAe,CACf,aACF,CAEA,yCACE,iCAAqC,CACrC,aAAc,CACd,qBACF,CAEA,0CACE,qBAAsB,CACtB,iCACF",sourcesContent:[`<template>\r
  <div v-if="visible" class="icon-picker-overlay" @click="handleClose">\r
    <div class="icon-picker-modal" @click.stop>\r
      <div class="icon-picker-header">\r
        <h2 class="icon-picker-title">\u9009\u62E9\u56FE\u6807</h2>\r
        <button class="icon-picker-close" @click="handleClose">\r
          <i class="fas fa-times"></i>\r
        </button>\r
      </div>\r
      <!-- \u5206\u7C7B\u9009\u9879\u5361 -->\r
      <div class="icon-category-tabs">\r
        <button\r
          v-for="(cat, key) in iconCategories"\r
          :key="key"\r
          class="icon-category-tab"\r
          :class="{ active: selectedCategory === key }"\r
          @click="selectedCategory = key as IconCategoryKey"\r
        >\r
          {{ cat.name }}\r
        </button>\r
      </div>\r
      <!-- \u56FE\u6807\u7F51\u683C -->\r
      <div class="icon-picker-grid">\r
        <div\r
          v-for="icon in iconCategories[selectedCategory].icons"\r
          :key="icon"\r
          class="icon-picker-item"\r
          @click="handleSelect(icon)"\r
        >\r
          <i :class="['fas', icon]"></i>\r
        </div>\r
      </div>\r
    </div>\r
  </div>\r
</template>\r
\r
<script setup lang="ts">\r
import { ref, watch } from 'vue';\r
import { iconCategories, type IconCategoryKey } from '../../types';\r
\r
const props = defineProps<{\r
  visible: boolean;\r
}>();\r
\r
const emit = defineEmits<{\r
  (e: 'update:visible', value: boolean): void;\r
  (e: 'select', icon: string): void;\r
}>();\r
\r
const selectedCategory = ref<IconCategoryKey>('location');\r
\r
// \u91CD\u7F6E\u5206\u7C7B\r
watch(() => props.visible, (newVal) => {\r
  if (newVal) {\r
    selectedCategory.value = 'location';\r
  }\r
});\r
\r
const handleClose = () => {\r
  emit('update:visible', false);\r
};\r
\r
const handleSelect = (icon: string) => {\r
  emit('select', icon);\r
  emit('update:visible', false);\r
};\r
<\/script>\r
\r
<style scoped>\r
/* \u56FE\u6807\u9009\u62E9\u5F39\u7A97\u6837\u5F0F */\r
.icon-picker-overlay {\r
  position: absolute;\r
  top: 0;\r
  left: 0;\r
  right: 0;\r
  bottom: 0;\r
  background: rgba(0, 0, 0, 0.5);\r
  display: flex;\r
  align-items: center;\r
  justify-content: center;\r
  z-index: 1000;\r
  padding: 20px;\r
  box-sizing: border-box;\r
}\r
\r
.icon-picker-modal {\r
  width: 100%;\r
  max-width: 320px;\r
  max-height: 70vh;\r
  background: white;\r
  border-radius: 20px;\r
  padding: 16px;\r
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.25);\r
  display: flex;\r
  flex-direction: column;\r
  overflow: hidden;\r
}\r
\r
.icon-picker-header {\r
  display: flex;\r
  align-items: center;\r
  justify-content: space-between;\r
  margin-bottom: 12px;\r
}\r
\r
.icon-picker-title {\r
  font-size: 18px;\r
  font-weight: 600;\r
  color: #475569;\r
}\r
\r
.icon-picker-close {\r
  width: 32px;\r
  height: 32px;\r
  border-radius: 50%;\r
  background: rgba(143, 184, 237, 0.1);\r
  border: none;\r
  color: #64748B;\r
  display: flex;\r
  align-items: center;\r
  justify-content: center;\r
  cursor: pointer;\r
  transition: all 0.2s;\r
}\r
\r
.icon-picker-close:active {\r
  background: rgba(143, 184, 237, 0.2);\r
  color: #8FB8ED;\r
}\r
\r
.icon-category-tabs {\r
  display: flex;\r
  flex-wrap: wrap;\r
  gap: 6px;\r
  margin-bottom: 12px;\r
  padding-bottom: 12px;\r
  border-bottom: 1px solid rgba(143, 184, 237, 0.15);\r
}\r
\r
.icon-category-tab {\r
  padding: 6px 12px;\r
  border-radius: 16px;\r
  font-size: 12px;\r
  font-weight: 500;\r
  background: rgba(143, 184, 237, 0.1);\r
  border: none;\r
  color: #64748B;\r
  cursor: pointer;\r
  transition: all 0.2s;\r
}\r
\r
.icon-category-tab.active {\r
  background: linear-gradient(135deg, #8FB8ED, #A8D0F0);\r
  color: white;\r
}\r
\r
.icon-category-tab:not(.active):active {\r
  background: rgba(143, 184, 237, 0.2);\r
}\r
\r
.icon-picker-grid {\r
  display: grid;\r
  grid-template-columns: repeat(6, 1fr);\r
  gap: 8px;\r
  overflow-y: auto;\r
  max-height: 200px;\r
  padding: 4px;\r
}\r
\r
.icon-picker-item {\r
  width: 100%;\r
  aspect-ratio: 1;\r
  display: flex;\r
  align-items: center;\r
  justify-content: center;\r
  background: rgba(143, 184, 237, 0.08);\r
  border-radius: 10px;\r
  cursor: pointer;\r
  transition: all 0.2s;\r
  font-size: 18px;\r
  color: #64748B;\r
}\r
\r
.icon-picker-item:hover {\r
  background: rgba(143, 184, 237, 0.15);\r
  color: #8FB8ED;\r
  transform: scale(1.05);\r
}\r
\r
.icon-picker-item:active {\r
  transform: scale(0.95);\r
  background: rgba(143, 184, 237, 0.25);\r
}\r
</style>\r
`],sourceRoot:"" 
	}]);
	const l=i 
}});
