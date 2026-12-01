Object.assign(globalThis.__wkMods,{9536(a,r,t){
	t.r(r),t.d(r,{
		default:()=>l 
	});
	var n=t(3492),o=t.n(n),s=t(8748),i=t.n(s)()(o());
	i.push([a.id,`.history-preview-container[data-v-d0023de8]{padding:12px}.loading-state[data-v-d0023de8]{display:flex;flex-direction:column;align-items:center;justify-content:center;padding:48px 20px;color:#64748B}.loading-state i[data-v-d0023de8]{font-size:32px;margin-bottom:12px}.error-state[data-v-d0023de8]{display:flex;flex-direction:column;align-items:center;justify-content:center;padding:48px 20px;color:#EF4444}.error-state i[data-v-d0023de8]{font-size:32px;margin-bottom:12px}.retry-btn[data-v-d0023de8]{margin-top:12px;padding:8px 16px;background:#A8D8B9;color:white;border:none;border-radius:6px;cursor:pointer}.empty-state[data-v-d0023de8]{display:flex;flex-direction:column;align-items:center;justify-content:center;padding:48px 20px}.empty-state i[data-v-d0023de8]{font-size:48px;margin-bottom:16px}.empty-state p[data-v-d0023de8]{color:#64748B;margin:4px 0}.hint-text[data-v-d0023de8]{font-size:12px;color:#94A3B8 !important}.history-stats[data-v-d0023de8]{padding:8px 12px;background:#F1F5F9;border-radius:8px;font-size:12px;color:#64748B;margin-bottom:12px;text-align:center}.messages-list[data-v-d0023de8]{display:flex;flex-direction:column;gap:8px}.message-card[data-v-d0023de8]{background:white;border-radius:12px;overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,0.06)}.message-card.is-user[data-v-d0023de8]{border-left:3px solid #8FB8ED}.message-card.is-assistant[data-v-d0023de8]{border-left:3px solid #A8D8B9}.message-card.is-system[data-v-d0023de8]{border-left:3px solid #94A3B8}.message-header[data-v-d0023de8]{display:flex;align-items:center;justify-content:space-between;padding:10px 12px;background:#F8FAFC;border-bottom:1px solid #E2E8F0}.message-role[data-v-d0023de8]{display:flex;align-items:center;gap:6px;font-size:13px;font-weight:500}.message-card.is-user .message-role[data-v-d0023de8]{color:#8FB8ED}.message-card.is-assistant .message-role[data-v-d0023de8]{color:#A8D8B9}.message-card.is-system .message-role[data-v-d0023de8]{color:#94A3B8}.message-id[data-v-d0023de8]{font-size:11px;color:#94A3B8}.message-content[data-v-d0023de8]{padding:12px}.message-content p[data-v-d0023de8]{margin:0;font-size:13px;line-height:1.6;color:#475569;white-space:pre-wrap;word-break:break-word}
`,"",{
		version:3,sources:["webpack://./src/\u624B\u673A\u6539\u8FDBShadow/apps/Settings/HistoryPreview.vue"],names:[],mappings:"AAwPA,4CACE,YACF,CAGA,gCACE,YAAa,CACb,qBAAsB,CACtB,kBAAmB,CACnB,sBAAuB,CACvB,iBAAkB,CAClB,aACF,CAEA,kCACE,cAAe,CACf,kBACF,CAGA,8BACE,YAAa,CACb,qBAAsB,CACtB,kBAAmB,CACnB,sBAAuB,CACvB,iBAAkB,CAClB,aACF,CAEA,gCACE,cAAe,CACf,kBACF,CAEA,4BACE,eAAgB,CAChB,gBAAiB,CACjB,kBAAmB,CACnB,WAAY,CACZ,WAAY,CACZ,iBAAkB,CAClB,cACF,CAGA,8BACE,YAAa,CACb,qBAAsB,CACtB,kBAAmB,CACnB,sBAAuB,CACvB,iBACF,CAEA,gCACE,cAAe,CACf,kBACF,CAEA,gCACE,aAAc,CACd,YACF,CAEA,4BACE,cAAe,CACf,wBACF,CAGA,gCACE,gBAAiB,CACjB,kBAAmB,CACnB,iBAAkB,CAClB,cAAe,CACf,aAAc,CACd,kBAAmB,CACnB,iBACF,CAGA,gCACE,YAAa,CACb,qBAAsB,CACtB,OACF,CAEA,+BACE,gBAAiB,CACjB,kBAAmB,CACnB,eAAgB,CAChB,qCACF,CAEA,uCACE,6BACF,CAEA,4CACE,6BACF,CAEA,yCACE,6BACF,CAEA,iCACE,YAAa,CACb,kBAAmB,CACnB,6BAA8B,CAC9B,iBAAkB,CAClB,kBAAmB,CACnB,+BACF,CAEA,+BACE,YAAa,CACb,kBAAmB,CACnB,OAAQ,CACR,cAAe,CACf,eACF,CAEA,qDACE,aACF,CAEA,0DACE,aACF,CAEA,uDACE,aACF,CAEA,6BACE,cAAe,CACf,aACF,CAEA,kCACE,YACF,CAEA,oCACE,QAAS,CACT,cAAe,CACf,eAAgB,CAChB,aAAc,CACd,oBAAqB,CACrB,qBACF",sourcesContent:[`<template>\r
  <div class="history-preview-container">\r
    <!-- \u52A0\u8F7D\u72B6\u6001 -->\r
    <div v-if="loading" class="loading-state">\r
      <i class="fas fa-spinner fa-spin"></i>\r
      <span>\u52A0\u8F7D\u4E2D...</span>\r
    </div>\r
\r
    <!-- \u9519\u8BEF\u72B6\u6001 -->\r
    <div v-else-if="error" class="error-state">\r
      <i class="fas fa-exclamation-triangle"></i>\r
      <span>{{ error }}</span>\r
      <button class="retry-btn" @click="loadHistory">\u91CD\u8BD5</button>\r
    </div>\r
\r
    <!-- \u7A7A\u72B6\u6001 -->\r
    <div v-else-if="messages.length === 0" class="empty-state">\r
      <i class="fas fa-history" style="color: #A8D8B9;"></i>\r
      <p>\u6682\u65E0\u5BF9\u8BDD\u5386\u53F2</p>\r
      <p class="hint-text">\u5F00\u59CB\u5BF9\u8BDD\u540E\u5C06\u663E\u793A\u6D88\u606F\u8BB0\u5F55</p>\r
    </div>\r
\r
    <!-- \u6D88\u606F\u5217\u8868 -->\r
    <div v-else class="messages-list">\r
      <div class="history-stats">\r
        <span>\u5171 {{ totalMessages }} \u6761\u6D88\u606F\uFF0C\u663E\u793A\u6700\u8FD1 {{ displayCount }} \u6761</span>\r
      </div>\r
\r
      <div\r
        v-for="(msg, index) in messages"\r
        :key="index"\r
        class="message-card"\r
        :class="{ 'is-user': msg.role === 'user', 'is-assistant': msg.role === 'assistant', 'is-system': msg.role === 'system' }"\r
      >\r
        <div class="message-header">\r
          <div class="message-role">\r
            <i :class="['fas', getRoleIcon(msg.role)]"></i>\r
            <span>{{ getRoleName(msg) }}</span>\r
          </div>\r
          <div class="message-id">#{{ msg.message_id }}</div>\r
        </div>\r
        <div class="message-content">\r
          <p>{{ truncateContent(msg.message) }}</p>\r
        </div>\r
      </div>\r
    </div>\r
  </div>\r
</template>\r
\r
<script setup lang="ts">\r
import { ref, onMounted, watch, computed } from 'vue';\r
import { useDebounceFn } from '@vueuse/core';\r
\r
// \u8BA9\u51FA\u4E3B\u7EBF\u7A0B\u5DE5\u5177\u51FD\u6570\r
function yieldToMain(): Promise<void> {\r
  return new Promise(resolve => setTimeout(resolve, 0));\r
}\r
\r
// Props\r
interface TagFilterRule {\r
  id: string;\r
  name: string;\r
  startTag: string;\r
  endTag: string;\r
  mode: 'remove' | 'keep_inside' | 'remove_before' | 'remove_after';\r
  enabled: boolean;\r
}\r
\r
interface Props {\r
  maxMessages?: number;\r
  includeSystem?: boolean;\r
  includeUser?: boolean;\r
  tagFilters?: TagFilterRule[];\r
}\r
\r
const props = withDefaults(defineProps<Props>(), {\r
  maxMessages: 100,\r
  includeSystem: false,\r
  includeUser: true,\r
  tagFilters: () => [],\r
});\r
\r
// \u6D88\u606F\u7C7B\u578B\r
interface ChatMessage {\r
  message_id: number;\r
  name: string;\r
  role: 'user' | 'assistant' | 'system';\r
  message: string;\r
}\r
\r
// \u72B6\u6001\r
const loading = ref(true);\r
const error = ref<string | null>(null);\r
const messages = ref<ChatMessage[]>([]);\r
const totalMessages = ref(0);\r
\r
// \u8BA1\u7B97\u663E\u793A\u6761\u6570\r
const displayCount = computed(() => {\r
  return props.maxMessages === 0 ? totalMessages.value : Math.min(props.maxMessages, totalMessages.value);\r
});\r
\r
// \u83B7\u53D6\u89D2\u8272\u56FE\u6807\r
function getRoleIcon(role: string): string {\r
  switch (role) {\r
    case 'user': return 'fa-user';\r
    case 'assistant': return 'fa-robot';\r
    case 'system': return 'fa-cog';\r
    default: return 'fa-comment';\r
  }\r
}\r
\r
// \u83B7\u53D6\u89D2\u8272\u540D\u79F0\r
function getRoleName(msg: ChatMessage): string {\r
  switch (msg.role) {\r
    case 'user': return '\u7528\u6237';\r
    case 'system': return '\u7CFB\u7EDF';\r
    default: return msg.name || 'AI';\r
  }\r
}\r
\r
// \u5E94\u7528\u6807\u7B7E\u8FC7\u6EE4\u89C4\u5219\r
function applyTagFilters(content: string, rules?: TagFilterRule[]): string {\r
  if (!rules || rules.length === 0) return content;\r
\r
  let result = content;\r
\r
  for (const rule of rules) {\r
    if (!rule.enabled) continue;\r
\r
    // \u8F6C\u4E49\u6B63\u5219\u7279\u6B8A\u5B57\u7B26\r
    const escapeRegex = (str: string) => str.replace(/[.*+?^\${}()|[\\]\\\\]/g, '\\\\$&');\r
    const startTagEscaped = escapeRegex(rule.startTag);\r
    const endTagEscaped = rule.endTag ? escapeRegex(rule.endTag) : '';\r
\r
    if (rule.mode === 'remove') {\r
      // \u79FB\u9664\u6807\u7B7E\u53CA\u5176\u5185\u5BB9\uFF08\u9700\u8981\u5F00\u59CB\u548C\u7ED3\u675F\u6807\u7B7E\uFF09\r
      if (endTagEscaped) {\r
        const regex = new RegExp(\`\${startTagEscaped}[\\\\s\\\\S]*?\${endTagEscaped}\`, 'g');\r
        result = result.replace(regex, '');\r
      }\r
    } else if (rule.mode === 'keep_inside') {\r
      // \u53EA\u4FDD\u7559\u6807\u7B7E\u5185\u5BB9\uFF08\u79FB\u9664\u6807\u7B7E\u53CA\u5916\u90E8\u5185\u5BB9\uFF09\r
      if (endTagEscaped) {\r
        const regex = new RegExp(\`\${startTagEscaped}([\\\\s\\\\S]*?)\${endTagEscaped}\`, 'g');\r
        const matches: string[] = [];\r
        let match;\r
        while ((match = regex.exec(result)) !== null) {\r
          matches.push(match[1]);\r
        }\r
        result = matches.join('\\n\\n');\r
      }\r
    } else if (rule.mode === 'remove_before') {\r
      // \u79FB\u9664\u6807\u7B7E\u4E4B\u524D\u7684\u5185\u5BB9\uFF08\u53EA\u9700\u8981startTag\u4F5C\u4E3A\u6807\u7B7E\uFF09\r
      const regex = new RegExp(\`^[\\\\s\\\\S]*?\${startTagEscaped}\`, '');\r
      result = result.replace(regex, '');\r
    } else if (rule.mode === 'remove_after') {\r
      // \u79FB\u9664\u6807\u7B7E\u4E4B\u540E\u7684\u5185\u5BB9\uFF08\u53EA\u9700\u8981startTag\u4F5C\u4E3A\u6807\u7B7E\uFF09\r
      const regex = new RegExp(\`\${startTagEscaped}[\\\\s\\\\S]*$\`, '');\r
      result = result.replace(regex, '');\r
    }\r
  }\r
\r
  // \u6E05\u7406\u591A\u4F59\u7684\u7A7A\u884C\r
  result = result.replace(/\\n{3,}/g, '\\n\\n').trim();\r
\r
  return result;\r
}\r
\r
// \u622A\u65AD\u5185\u5BB9\uFF08\u5148\u5E94\u7528\u8FC7\u6EE4\u518D\u622A\u65AD\uFF09\r
function truncateContent(content: string, maxLength: number = 200): string {\r
  // \u5148\u5E94\u7528\u6807\u7B7E\u8FC7\u6EE4\r
  const filtered = applyTagFilters(content, props.tagFilters);\r
  const cleaned = filtered.trim();\r
  if (cleaned.length <= maxLength) return cleaned;\r
  return cleaned.slice(0, maxLength) + '...';\r
}\r
\r
// \u52A0\u8F7D\u5386\u53F2\r
async function loadHistory() {\r
  loading.value = true;\r
  error.value = null;\r
  messages.value = [];\r
\r
  try {\r
    // \u8BA9\u51FA\u4E3B\u7EBF\u7A0B\uFF0C\u907F\u514D\u963B\u585E UI\r
    await yieldToMain();\r
\r
    // \u4F7F\u7528\u6B63\u786E\u7684 range \u53C2\u6570\u683C\u5F0F\u83B7\u53D6\u6D88\u606F\r
    const allMessages = getChatMessages(\`0-{{lastMessageId}}\`);\r
\r
    // \u8FC7\u6EE4\u7CFB\u7EDF\u6D88\u606F\u548C\u7528\u6237\u6D88\u606F\r
    let filteredMessages = allMessages;\r
    if (!props.includeSystem) {\r
      filteredMessages = filteredMessages.filter(msg => msg.role !== 'system');\r
    }\r
    if (!props.includeUser) {\r
      filteredMessages = filteredMessages.filter(msg => msg.role !== 'user');\r
    }\r
\r
    totalMessages.value = filteredMessages.length;\r
\r
    // \u83B7\u53D6\u6700\u8FD1N\u6761\u6D88\u606F (0\u8868\u793A\u65E0\u4E0A\u9650)\r
    const limit = props.maxMessages === 0 ? filteredMessages.length : props.maxMessages;\r
    const recentMessages = filteredMessages.slice(-limit);\r
\r
    // \u8BA9\u51FA\u4E3B\u7EBF\u7A0B\r
    await yieldToMain();\r
\r
    // \u6279\u91CF\u5904\u7406\u6D88\u606F\uFF0C\u6BCF\u5904\u7406 20 \u6761\u8BA9\u51FA\u4E3B\u7EBF\u7A0B\r
    const result: ChatMessage[] = [];\r
    for (let i = 0; i < recentMessages.length; i++) {\r
      const msg = recentMessages[i];\r
      result.push({\r
        message_id: msg.message_id,\r
        name: msg.name,\r
        role: msg.role,\r
        message: msg.message,\r
      });\r
\r
      // \u6BCF\u5904\u7406 20 \u6761\u6D88\u606F\u540E\u8BA9\u51FA\u4E3B\u7EBF\u7A0B\r
      if ((i + 1) % 20 === 0) {\r
        await yieldToMain();\r
      }\r
    }\r
\r
    messages.value = result;\r
  } catch (e) {\r
    console.error('\u52A0\u8F7D\u5BF9\u8BDD\u5386\u53F2\u5931\u8D25:', e);\r
    error.value = '\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u662F\u5426\u6709\u6253\u5F00\u7684\u804A\u5929';\r
  } finally {\r
    loading.value = false;\r
  }\r
}\r
\r
// \u4F7F\u7528\u9632\u6296\u4F18\u5316\u9891\u7E41\u7684 props \u53D8\u5316\r
const debouncedLoadHistory = useDebounceFn(loadHistory, 150);\r
\r
// \u76D1\u542Cprops\u53D8\u5316\u91CD\u65B0\u52A0\u8F7D\uFF08\u4F7F\u7528\u9632\u6296\uFF09\r
watch(() => [props.maxMessages, props.includeSystem, props.includeUser, props.tagFilters], () => {\r
  debouncedLoadHistory();\r
}, { deep: true });\r
\r
onMounted(() => {\r
  loadHistory();\r
});\r
<\/script>\r
\r
<style scoped>\r
.history-preview-container {\r
  padding: 12px;\r
}\r
\r
/* \u52A0\u8F7D\u72B6\u6001 */\r
.loading-state {\r
  display: flex;\r
  flex-direction: column;\r
  align-items: center;\r
  justify-content: center;\r
  padding: 48px 20px;\r
  color: #64748B;\r
}\r
\r
.loading-state i {\r
  font-size: 32px;\r
  margin-bottom: 12px;\r
}\r
\r
/* \u9519\u8BEF\u72B6\u6001 */\r
.error-state {\r
  display: flex;\r
  flex-direction: column;\r
  align-items: center;\r
  justify-content: center;\r
  padding: 48px 20px;\r
  color: #EF4444;\r
}\r
\r
.error-state i {\r
  font-size: 32px;\r
  margin-bottom: 12px;\r
}\r
\r
.retry-btn {\r
  margin-top: 12px;\r
  padding: 8px 16px;\r
  background: #A8D8B9;\r
  color: white;\r
  border: none;\r
  border-radius: 6px;\r
  cursor: pointer;\r
}\r
\r
/* \u7A7A\u72B6\u6001 */\r
.empty-state {\r
  display: flex;\r
  flex-direction: column;\r
  align-items: center;\r
  justify-content: center;\r
  padding: 48px 20px;\r
}\r
\r
.empty-state i {\r
  font-size: 48px;\r
  margin-bottom: 16px;\r
}\r
\r
.empty-state p {\r
  color: #64748B;\r
  margin: 4px 0;\r
}\r
\r
.hint-text {\r
  font-size: 12px;\r
  color: #94A3B8 !important;\r
}\r
\r
/* \u7EDF\u8BA1\u4FE1\u606F */\r
.history-stats {\r
  padding: 8px 12px;\r
  background: #F1F5F9;\r
  border-radius: 8px;\r
  font-size: 12px;\r
  color: #64748B;\r
  margin-bottom: 12px;\r
  text-align: center;\r
}\r
\r
/* \u6D88\u606F\u5217\u8868 */\r
.messages-list {\r
  display: flex;\r
  flex-direction: column;\r
  gap: 8px;\r
}\r
\r
.message-card {\r
  background: white;\r
  border-radius: 12px;\r
  overflow: hidden;\r
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);\r
}\r
\r
.message-card.is-user {\r
  border-left: 3px solid #8FB8ED;\r
}\r
\r
.message-card.is-assistant {\r
  border-left: 3px solid #A8D8B9;\r
}\r
\r
.message-card.is-system {\r
  border-left: 3px solid #94A3B8;\r
}\r
\r
.message-header {\r
  display: flex;\r
  align-items: center;\r
  justify-content: space-between;\r
  padding: 10px 12px;\r
  background: #F8FAFC;\r
  border-bottom: 1px solid #E2E8F0;\r
}\r
\r
.message-role {\r
  display: flex;\r
  align-items: center;\r
  gap: 6px;\r
  font-size: 13px;\r
  font-weight: 500;\r
}\r
\r
.message-card.is-user .message-role {\r
  color: #8FB8ED;\r
}\r
\r
.message-card.is-assistant .message-role {\r
  color: #A8D8B9;\r
}\r
\r
.message-card.is-system .message-role {\r
  color: #94A3B8;\r
}\r
\r
.message-id {\r
  font-size: 11px;\r
  color: #94A3B8;\r
}\r
\r
.message-content {\r
  padding: 12px;\r
}\r
\r
.message-content p {\r
  margin: 0;\r
  font-size: 13px;\r
  line-height: 1.6;\r
  color: #475569;\r
  white-space: pre-wrap;\r
  word-break: break-word;\r
}\r
</style>\r
`],sourceRoot:"" 
	}]);
	const l=i 
}});
