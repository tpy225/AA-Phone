Object.assign(globalThis.__wkMods,{9103(a,r,t){
	t.r(r),t.d(r,{
		default:()=>l 
	});
	var n=t(3492),o=t.n(n),s=t(8748),i=t.n(s)()(o());
	i.push([a.id,`.message-modal-overlay{position:absolute;inset:0;background:rgba(0,0,0,0.4);display:flex;align-items:center;justify-content:center;z-index:10000;padding:20px;box-sizing:border-box;border-radius:inherit}.message-modal{width:280px;max-width:90%;background:white;border-radius:16px;padding:24px 20px 20px;box-shadow:0 20px 40px rgba(0,0,0,0.2);text-align:center}.message-modal-icon{width:48px;height:48px;margin:0 auto 16px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:24px}.message-modal-icon.success{background:linear-gradient(135deg,#10B981,#059669);color:white}.message-modal-icon.error{background:linear-gradient(135deg,#EF4444,#DC2626);color:white}.message-modal-icon.warning{background:linear-gradient(135deg,#F59E0B,#D97706);color:white}.message-modal-icon.info{background:linear-gradient(135deg,#8FB8ED,#7AA8E0);color:white}.message-modal-icon.confirm{background:linear-gradient(135deg,#8B5CF6,#7C3AED);color:white}.message-modal-title{font-size:16px;font-weight:600;color:#1E293B;margin-bottom:8px}.message-modal-content{font-size:14px;color:#64748B;line-height:1.5;margin-bottom:20px;word-break:break-word;white-space:pre-wrap}.message-modal-actions{display:flex;gap:10px}.message-modal-actions.single{justify-content:center}.message-modal-actions.single .message-modal-btn{min-width:120px;flex:none}.message-modal-btn{flex:1;padding:12px;font-size:14px;font-weight:500;border:none;border-radius:12px;cursor:pointer;transition:all 0.2s}.message-modal-btn.cancel{background:#F1F5F9;color:#64748B}.message-modal-btn.cancel:hover{background:#E2E8F0}.message-modal-btn.confirm{background:linear-gradient(135deg,#8FB8ED,#7AA8E0);color:white}.message-modal-btn.confirm:hover{box-shadow:0 4px 12px rgba(143,184,237,0.3)}.message-modal-btn.confirm.danger{background:linear-gradient(135deg,#EF4444,#DC2626)}.message-modal-btn.confirm.danger:hover{box-shadow:0 4px 12px rgba(239,68,68,0.3)}.message-modal-btn:active{transform:scale(0.98)}.modal-fade-enter-active,.modal-fade-leave-active{transition:opacity 0.2s ease}.modal-fade-enter-from,.modal-fade-leave-to{opacity:0}.modal-scale-enter-active,.modal-scale-leave-active{transition:all 0.2s ease}.modal-scale-enter-from,.modal-scale-leave-to{opacity:0;transform:scale(0.9)}
`,"",{
		version:3,sources:["webpack://./src/\u624B\u673A\u6539\u8FDBShadow/apps/Settings/components/modals/MessageModal.vue"],names:[],mappings:"AAqGA,uBACE,iBAAkB,CAClB,OAAQ,CACR,0BAA8B,CAC9B,YAAa,CACb,kBAAmB,CACnB,sBAAuB,CACvB,aAAc,CACd,YAAa,CACb,qBAAsB,CACtB,qBACF,CAEA,eACE,WAAY,CACZ,aAAc,CACd,gBAAiB,CACjB,kBAAmB,CACnB,sBAAuB,CACvB,sCAA0C,CAC1C,iBACF,CAEA,oBACE,UAAW,CACX,WAAY,CACZ,kBAAmB,CACnB,iBAAkB,CAClB,YAAa,CACb,kBAAmB,CACnB,sBAAuB,CACvB,cACF,CAEA,4BACE,kDAAqD,CACrD,WACF,CAEA,0BACE,kDAAqD,CACrD,WACF,CAEA,4BACE,kDAAqD,CACrD,WACF,CAEA,yBACE,kDAAqD,CACrD,WACF,CAEA,4BACE,kDAAqD,CACrD,WACF,CAEA,qBACE,cAAe,CACf,eAAgB,CAChB,aAAc,CACd,iBACF,CAEA,uBACE,cAAe,CACf,aAAc,CACd,eAAgB,CAChB,kBAAmB,CACnB,qBAAsB,CACtB,oBACF,CAEA,uBACE,YAAa,CACb,QACF,CAEA,8BACE,sBACF,CAEA,iDACE,eAAgB,CAChB,SACF,CAEA,mBACE,MAAO,CACP,YAAa,CACb,cAAe,CACf,eAAgB,CAChB,WAAY,CACZ,kBAAmB,CACnB,cAAe,CACf,mBACF,CAEA,0BACE,kBAAmB,CACnB,aACF,CAEA,gCACE,kBACF,CAEA,2BACE,kDAAqD,CACrD,WACF,CAEA,iCACE,2CACF,CAEA,kCACE,kDACF,CAEA,wCACE,yCACF,CAEA,0BACE,qBACF,CAGA,kDAEE,4BACF,CAEA,4CAEE,SACF,CAEA,oDAEE,wBACF,CAEA,8CAEE,SAAU,CACV,oBACF",sourcesContent:[`<template>
  <Transition name="modal-fade">
    <div v-if="visible" class="message-modal-overlay" @click="handleOverlayClick">
      <Transition name="modal-scale">
        <div v-if="visible" class="message-modal" @click.stop>
          <!-- \u56FE\u6807 -->
          <div class="message-modal-icon" :class="type">
            <i :class="iconClass"></i>
          </div>

          <!-- \u6807\u9898 -->
          <div v-if="title" class="message-modal-title">{{ title }}</div>

          <!-- \u5185\u5BB9 -->
          <div class="message-modal-content">{{ message }}</div>

          <!-- \u6309\u94AE -->
          <div class="message-modal-actions" :class="{ single: type !== 'confirm' }">
            <button
              v-if="type === 'confirm'"
              class="message-modal-btn cancel"
              @click="handleCancel"
            >
              {{ cancelText }}
            </button>
            <button
              class="message-modal-btn confirm"
              :class="confirmBtnClass"
              @click="handleConfirm"
            >
              {{ confirmText }}
            </button>
          </div>
        </div>
      </Transition>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { computed } from 'vue';

export type MessageType = 'success' | 'error' | 'warning' | 'info' | 'confirm';

const props = withDefaults(defineProps<{
  visible: boolean;
  type?: MessageType;
  title?: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  closeOnOverlay?: boolean;
}>(), {
  type: 'info',
  confirmText: '\u786E\u5B9A',
  cancelText: '\u53D6\u6D88',
  closeOnOverlay: true,
});

const emit = defineEmits<{
  (e: 'update:visible', value: boolean): void;
  (e: 'confirm'): void;
  (e: 'cancel'): void;
}>();

const iconClass = computed(() => {
  const icons: Record<MessageType, string> = {
    success: 'fas fa-check-circle',
    error: 'fas fa-times-circle',
    warning: 'fas fa-exclamation-triangle',
    info: 'fas fa-info-circle',
    confirm: 'fas fa-question-circle',
  };
  return icons[props.type];
});

const confirmBtnClass = computed(() => {
  if (props.type === 'error' || props.type === 'warning') {
    return 'danger';
  }
  return '';
});

const handleOverlayClick = () => {
  if (props.closeOnOverlay && props.type !== 'confirm') {
    handleConfirm();
  }
};

const handleConfirm = () => {
  emit('confirm');
  emit('update:visible', false);
};

const handleCancel = () => {
  emit('cancel');
  emit('update:visible', false);
};
<\/script>

<style>
.message-modal-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10000;
  padding: 20px;
  box-sizing: border-box;
  border-radius: inherit;
}

.message-modal {
  width: 280px;
  max-width: 90%;
  background: white;
  border-radius: 16px;
  padding: 24px 20px 20px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
  text-align: center;
}

.message-modal-icon {
  width: 48px;
  height: 48px;
  margin: 0 auto 16px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
}

.message-modal-icon.success {
  background: linear-gradient(135deg, #10B981, #059669);
  color: white;
}

.message-modal-icon.error {
  background: linear-gradient(135deg, #EF4444, #DC2626);
  color: white;
}

.message-modal-icon.warning {
  background: linear-gradient(135deg, #F59E0B, #D97706);
  color: white;
}

.message-modal-icon.info {
  background: linear-gradient(135deg, #8FB8ED, #7AA8E0);
  color: white;
}

.message-modal-icon.confirm {
  background: linear-gradient(135deg, #8B5CF6, #7C3AED);
  color: white;
}

.message-modal-title {
  font-size: 16px;
  font-weight: 600;
  color: #1E293B;
  margin-bottom: 8px;
}

.message-modal-content {
  font-size: 14px;
  color: #64748B;
  line-height: 1.5;
  margin-bottom: 20px;
  word-break: break-word;
  white-space: pre-wrap;
}

.message-modal-actions {
  display: flex;
  gap: 10px;
}

.message-modal-actions.single {
  justify-content: center;
}

.message-modal-actions.single .message-modal-btn {
  min-width: 120px;
  flex: none;
}

.message-modal-btn {
  flex: 1;
  padding: 12px;
  font-size: 14px;
  font-weight: 500;
  border: none;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.2s;
}

.message-modal-btn.cancel {
  background: #F1F5F9;
  color: #64748B;
}

.message-modal-btn.cancel:hover {
  background: #E2E8F0;
}

.message-modal-btn.confirm {
  background: linear-gradient(135deg, #8FB8ED, #7AA8E0);
  color: white;
}

.message-modal-btn.confirm:hover {
  box-shadow: 0 4px 12px rgba(143, 184, 237, 0.3);
}

.message-modal-btn.confirm.danger {
  background: linear-gradient(135deg, #EF4444, #DC2626);
}

.message-modal-btn.confirm.danger:hover {
  box-shadow: 0 4px 12px rgba(239, 68, 68, 0.3);
}

.message-modal-btn:active {
  transform: scale(0.98);
}

/* \u8FC7\u6E21\u52A8\u753B */
.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 0.2s ease;
}

.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}

.modal-scale-enter-active,
.modal-scale-leave-active {
  transition: all 0.2s ease;
}

.modal-scale-enter-from,
.modal-scale-leave-to {
  opacity: 0;
  transform: scale(0.9);
}
</style>
`],sourceRoot:"" 
	}]);
	const l=i 
}});
