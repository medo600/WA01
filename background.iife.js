(function(){"use strict";var Le=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},De={exports:{}};(function(e,n){(function(a,d){d(e)})(typeof globalThis<"u"?globalThis:typeof self<"u"?self:Le,function(a){if(!(globalThis.chrome&&globalThis.chrome.runtime&&globalThis.chrome.runtime.id))throw new Error("This script should only be loaded in a browser extension.");if(globalThis.browser&&globalThis.browser.runtime&&globalThis.browser.runtime.id)a.exports=globalThis.browser;else{const d="The message port closed before a response was received.",s=t=>{const r={alarms:{clear:{minArgs:0,maxArgs:1},clearAll:{minArgs:0,maxArgs:0},get:{minArgs:0,maxArgs:1},getAll:{minArgs:0,maxArgs:0}},bookmarks:{create:{minArgs:1,maxArgs:1},get:{minArgs:1,maxArgs:1},getChildren:{minArgs:1,maxArgs:1},getRecent:{minArgs:1,maxArgs:1},getSubTree:{minArgs:1,maxArgs:1},getTree:{minArgs:0,maxArgs:0},move:{minArgs:2,maxArgs:2},remove:{minArgs:1,maxArgs:1},removeTree:{minArgs:1,maxArgs:1},search:{minArgs:1,maxArgs:1},update:{minArgs:2,maxArgs:2}},browserAction:{disable:{minArgs:0,maxArgs:1,fallbackToNoCallback:!0},enable:{minArgs:0,maxArgs:1,fallbackToNoCallback:!0},getBadgeBackgroundColor:{minArgs:1,maxArgs:1},getBadgeText:{minArgs:1,maxArgs:1},getPopup:{minArgs:1,maxArgs:1},getTitle:{minArgs:1,maxArgs:1},openPopup:{minArgs:0,maxArgs:0},setBadgeBackgroundColor:{minArgs:1,maxArgs:1,fallbackToNoCallback:!0},setBadgeText:{minArgs:1,maxArgs:1,fallbackToNoCallback:!0},setIcon:{minArgs:1,maxArgs:1},setPopup:{minArgs:1,maxArgs:1,fallbackToNoCallback:!0},setTitle:{minArgs:1,maxArgs:1,fallbackToNoCallback:!0}},browsingData:{remove:{minArgs:2,maxArgs:2},removeCache:{minArgs:1,maxArgs:1},removeCookies:{minArgs:1,maxArgs:1},removeDownloads:{minArgs:1,maxArgs:1},removeFormData:{minArgs:1,maxArgs:1},removeHistory:{minArgs:1,maxArgs:1},removeLocalStorage:{minArgs:1,maxArgs:1},removePasswords:{minArgs:1,maxArgs:1},removePluginData:{minArgs:1,maxArgs:1},settings:{minArgs:0,maxArgs:0}},commands:{getAll:{minArgs:0,maxArgs:0}},contextMenus:{remove:{minArgs:1,maxArgs:1},removeAll:{minArgs:0,maxArgs:0},update:{minArgs:2,maxArgs:2}},cookies:{get:{minArgs:1,maxArgs:1},getAll:{minArgs:1,maxArgs:1},getAllCookieStores:{minArgs:0,maxArgs:0},remove:{minArgs:1,maxArgs:1},set:{minArgs:1,maxArgs:1}},devtools:{inspectedWindow:{eval:{minArgs:1,maxArgs:2,singleCallbackArg:!1}},panels:{create:{minArgs:3,maxArgs:3,singleCallbackArg:!0},elements:{createSidebarPane:{minArgs:1,maxArgs:1}}}},downloads:{cancel:{minArgs:1,maxArgs:1},download:{minArgs:1,maxArgs:1},erase:{minArgs:1,maxArgs:1},getFileIcon:{minArgs:1,maxArgs:2},open:{minArgs:1,maxArgs:1,fallbackToNoCallback:!0},pause:{minArgs:1,maxArgs:1},removeFile:{minArgs:1,maxArgs:1},resume:{minArgs:1,maxArgs:1},search:{minArgs:1,maxArgs:1},show:{minArgs:1,maxArgs:1,fallbackToNoCallback:!0}},extension:{isAllowedFileSchemeAccess:{minArgs:0,maxArgs:0},isAllowedIncognitoAccess:{minArgs:0,maxArgs:0}},history:{addUrl:{minArgs:1,maxArgs:1},deleteAll:{minArgs:0,maxArgs:0},deleteRange:{minArgs:1,maxArgs:1},deleteUrl:{minArgs:1,maxArgs:1},getVisits:{minArgs:1,maxArgs:1},search:{minArgs:1,maxArgs:1}},i18n:{detectLanguage:{minArgs:1,maxArgs:1},getAcceptLanguages:{minArgs:0,maxArgs:0}},identity:{launchWebAuthFlow:{minArgs:1,maxArgs:1}},idle:{queryState:{minArgs:1,maxArgs:1}},management:{get:{minArgs:1,maxArgs:1},getAll:{minArgs:0,maxArgs:0},getSelf:{minArgs:0,maxArgs:0},setEnabled:{minArgs:2,maxArgs:2},uninstallSelf:{minArgs:0,maxArgs:1}},notifications:{clear:{minArgs:1,maxArgs:1},create:{minArgs:1,maxArgs:2},getAll:{minArgs:0,maxArgs:0},getPermissionLevel:{minArgs:0,maxArgs:0},update:{minArgs:2,maxArgs:2}},pageAction:{getPopup:{minArgs:1,maxArgs:1},getTitle:{minArgs:1,maxArgs:1},hide:{minArgs:1,maxArgs:1,fallbackToNoCallback:!0},setIcon:{minArgs:1,maxArgs:1},setPopup:{minArgs:1,maxArgs:1,fallbackToNoCallback:!0},setTitle:{minArgs:1,maxArgs:1,fallbackToNoCallback:!0},show:{minArgs:1,maxArgs:1,fallbackToNoCallback:!0}},permissions:{contains:{minArgs:1,maxArgs:1},getAll:{minArgs:0,maxArgs:0},remove:{minArgs:1,maxArgs:1},request:{minArgs:1,maxArgs:1}},runtime:{getBackgroundPage:{minArgs:0,maxArgs:0},getPlatformInfo:{minArgs:0,maxArgs:0},openOptionsPage:{minArgs:0,maxArgs:0},requestUpdateCheck:{minArgs:0,maxArgs:0},sendMessage:{minArgs:1,maxArgs:3},sendNativeMessage:{minArgs:2,maxArgs:2},setUninstallURL:{minArgs:1,maxArgs:1}},sessions:{getDevices:{minArgs:0,maxArgs:1},getRecentlyClosed:{minArgs:0,maxArgs:1},restore:{minArgs:0,maxArgs:1}},storage:{local:{clear:{minArgs:0,maxArgs:0},get:{minArgs:0,maxArgs:1},getBytesInUse:{minArgs:0,maxArgs:1},remove:{minArgs:1,maxArgs:1},set:{minArgs:1,maxArgs:1}},managed:{get:{minArgs:0,maxArgs:1},getBytesInUse:{minArgs:0,maxArgs:1}},sync:{clear:{minArgs:0,maxArgs:0},get:{minArgs:0,maxArgs:1},getBytesInUse:{minArgs:0,maxArgs:1},remove:{minArgs:1,maxArgs:1},set:{minArgs:1,maxArgs:1}}},tabs:{captureVisibleTab:{minArgs:0,maxArgs:2},create:{minArgs:1,maxArgs:1},detectLanguage:{minArgs:0,maxArgs:1},discard:{minArgs:0,maxArgs:1},duplicate:{minArgs:1,maxArgs:1},executeScript:{minArgs:1,maxArgs:2},get:{minArgs:1,maxArgs:1},getCurrent:{minArgs:0,maxArgs:0},getZoom:{minArgs:0,maxArgs:1},getZoomSettings:{minArgs:0,maxArgs:1},goBack:{minArgs:0,maxArgs:1},goForward:{minArgs:0,maxArgs:1},highlight:{minArgs:1,maxArgs:1},insertCSS:{minArgs:1,maxArgs:2},move:{minArgs:2,maxArgs:2},query:{minArgs:1,maxArgs:1},reload:{minArgs:0,maxArgs:2},remove:{minArgs:1,maxArgs:1},removeCSS:{minArgs:1,maxArgs:2},sendMessage:{minArgs:2,maxArgs:3},setZoom:{minArgs:1,maxArgs:2},setZoomSettings:{minArgs:1,maxArgs:2},update:{minArgs:1,maxArgs:2}},topSites:{get:{minArgs:0,maxArgs:0}},webNavigation:{getAllFrames:{minArgs:1,maxArgs:1},getFrame:{minArgs:1,maxArgs:1}},webRequest:{handlerBehaviorChanged:{minArgs:0,maxArgs:0}},windows:{create:{minArgs:0,maxArgs:1},get:{minArgs:1,maxArgs:2},getAll:{minArgs:0,maxArgs:1},getCurrent:{minArgs:0,maxArgs:1},getLastFocused:{minArgs:0,maxArgs:1},remove:{minArgs:1,maxArgs:1},update:{minArgs:2,maxArgs:2}}};if(Object.keys(r).length===0)throw new Error("api-metadata.json has not been included in browser-polyfill");class i extends WeakMap{constructor(f,w=void 0){super(w),this.createItem=f}get(f){return this.has(f)||this.set(f,this.createItem(f)),super.get(f)}}const o=y=>y&&typeof y=="object"&&typeof y.then=="function",c=(y,f)=>(...w)=>{t.runtime.lastError?y.reject(new Error(t.runtime.lastError.message)):f.singleCallbackArg||w.length<=1&&f.singleCallbackArg!==!1?y.resolve(w[0]):y.resolve(w)},l=y=>y==1?"argument":"arguments",m=(y,f)=>function($,...L){if(L.length<f.minArgs)throw new Error(`Expected at least ${f.minArgs} ${l(f.minArgs)} for ${y}(), got ${L.length}`);if(L.length>f.maxArgs)throw new Error(`Expected at most ${f.maxArgs} ${l(f.maxArgs)} for ${y}(), got ${L.length}`);return new Promise((b,B)=>{if(f.fallbackToNoCallback)try{$[y](...L,c({resolve:b,reject:B},f))}catch(k){console.warn(`${y} API method doesn't seem to support the callback parameter, falling back to call it without a callback: `,k),$[y](...L),f.fallbackToNoCallback=!1,f.noCallback=!0,b()}else f.noCallback?($[y](...L),b()):$[y](...L,c({resolve:b,reject:B},f))})},p=(y,f,w)=>new Proxy(f,{apply($,L,b){return w.call(L,y,...b)}});let g=Function.call.bind(Object.prototype.hasOwnProperty);const _=(y,f={},w={})=>{let $=Object.create(null),L={has(B,k){return k in y||k in $},get(B,k,N){if(k in $)return $[k];if(!(k in y))return;let v=y[k];if(typeof v=="function")if(typeof f[k]=="function")v=p(y,y[k],f[k]);else if(g(w,k)){let j=m(k,w[k]);v=p(y,y[k],j)}else v=v.bind(y);else if(typeof v=="object"&&v!==null&&(g(f,k)||g(w,k)))v=_(v,f[k],w[k]);else if(g(w,"*"))v=_(v,f[k],w["*"]);else return Object.defineProperty($,k,{configurable:!0,enumerable:!0,get(){return y[k]},set(j){y[k]=j}}),v;return $[k]=v,v},set(B,k,N,v){return k in $?$[k]=N:y[k]=N,!0},defineProperty(B,k,N){return Reflect.defineProperty($,k,N)},deleteProperty(B,k){return Reflect.deleteProperty($,k)}},b=Object.create(y);return new Proxy(b,L)},u=y=>({addListener(f,w,...$){f.addListener(y.get(w),...$)},hasListener(f,w){return f.hasListener(y.get(w))},removeListener(f,w){f.removeListener(y.get(w))}}),R=new i(y=>typeof y!="function"?y:function(w){const $=_(w,{},{getContent:{minArgs:0,maxArgs:0}});y($)}),I=new i(y=>typeof y!="function"?y:function(w,$,L){let b=!1,B,k=new Promise(W=>{B=function(P){b=!0,W(P)}}),N;try{N=y(w,$,B)}catch(W){N=Promise.reject(W)}const v=N!==!0&&o(N);if(N!==!0&&!v&&!b)return!1;const j=W=>{W.then(P=>{L(P)},P=>{let H;P&&(P instanceof Error||typeof P.message=="string")?H=P.message:H="An unexpected error occurred",L({__mozWebExtensionPolyfillReject__:!0,message:H})}).catch(P=>{console.error("Failed to send onMessage rejected reply",P)})};return j(v?N:k),!0}),M=({reject:y,resolve:f},w)=>{t.runtime.lastError?t.runtime.lastError.message===d?f():y(new Error(t.runtime.lastError.message)):w&&w.__mozWebExtensionPolyfillReject__?y(new Error(w.message)):f(w)},O=(y,f,w,...$)=>{if($.length<f.minArgs)throw new Error(`Expected at least ${f.minArgs} ${l(f.minArgs)} for ${y}(), got ${$.length}`);if($.length>f.maxArgs)throw new Error(`Expected at most ${f.maxArgs} ${l(f.maxArgs)} for ${y}(), got ${$.length}`);return new Promise((L,b)=>{const B=M.bind(null,{resolve:L,reject:b});$.push(B),w.sendMessage(...$)})},S={devtools:{network:{onRequestFinished:u(R)}},runtime:{onMessage:u(I),onMessageExternal:u(I),sendMessage:O.bind(null,"sendMessage",{minArgs:1,maxArgs:3})},tabs:{sendMessage:O.bind(null,"sendMessage",{minArgs:2,maxArgs:3})}},A={clear:{minArgs:1,maxArgs:1},get:{minArgs:1,maxArgs:1},set:{minArgs:1,maxArgs:1}};return r.privacy={network:{"*":A},services:{"*":A},websites:{"*":A}},_(t,S,r)};a.exports=s(chrome)}})})(De);var K=(e=>(e.Local="local",e.Sync="sync",e.Managed="managed",e.Session="session",e))(K||{}),de=(e=>(e.ExtensionPagesOnly="TRUSTED_CONTEXTS",e.ExtensionPagesAndContentScripts="TRUSTED_AND_UNTRUSTED_CONTEXTS",e))(de||{}),V=(e,n,a)=>new Promise((d,s)=>{var t=o=>{try{i(a.next(o))}catch(c){s(c)}},r=o=>{try{i(a.throw(o))}catch(c){s(c)}},i=o=>o.done?d(o.value):Promise.resolve(o.value).then(t,r);i((a=a.apply(e,n)).next())});const U=globalThis.chrome;function le(e,n){return V(this,null,function*(){function a(s){return typeof s=="function"}function d(s){return s instanceof Promise}return a(e)?(d(e),e(n)):e})}let me=!1;function pe(e){if(U&&U.storage[e]===void 0)throw new Error(`Check your storage permission in manifest.json: ${e} is not defined`)}function ve(e,n,a){var d,s,t,r,i,o;let c=null,l=[];const m=(d=a==null?void 0:a.storageEnum)!=null?d:K.Local,p=(s=a==null?void 0:a.liveUpdate)!=null?s:!1,g=(r=(t=a==null?void 0:a.serialization)==null?void 0:t.serialize)!=null?r:A=>A,_=(o=(i=a==null?void 0:a.serialization)==null?void 0:i.deserialize)!=null?o:A=>A;me===!1&&m===K.Session&&(a==null?void 0:a.sessionAccessForContentScripts)===!0&&(pe(m),U==null||U.storage[m].setAccessLevel({accessLevel:de.ExtensionPagesAndContentScripts}).catch(A=>{console.warn(A),console.warn("Please call setAccessLevel into different context, like a background script.")}),me=!0);const u=()=>V(this,null,function*(){var A;pe(m);const y=yield U==null?void 0:U.storage[m].get([e]);return y&&(A=_(y[e]))!=null?A:n}),R=()=>{l.forEach(A=>A())},I=A=>V(this,null,function*(){c=yield le(A,c),yield U==null?void 0:U.storage[m].set({[e]:g(c)}),R()}),M=A=>(l=[...l,A],()=>{l=l.filter(y=>y!==A)}),O=()=>c;u().then(A=>{c=A,R()});function S(A){return V(this,null,function*(){if(A[e]===void 0)return;const y=_(A[e].newValue);c!==y&&(c=yield le(y,c),R())})}return p&&(U==null||U.storage[m].onChanged.addListener(S)),{get:u,set:I,getSnapshot:O,subscribe:M}}var Ce=Object.defineProperty,be=Object.defineProperties,Be=Object.getOwnPropertyDescriptors,ge=Object.getOwnPropertySymbols,Ne=Object.prototype.hasOwnProperty,Pe=Object.prototype.propertyIsEnumerable,he=(e,n,a)=>n in e?Ce(e,n,{enumerable:!0,configurable:!0,writable:!0,value:a}):e[n]=a,Ue=(e,n)=>{for(var a in n||(n={}))Ne.call(n,a)&&he(e,a,n[a]);if(ge)for(var a of ge(n))Pe.call(n,a)&&he(e,a,n[a]);return e},xe=(e,n)=>be(e,Be(n)),je=(e,n,a)=>new Promise((d,s)=>{var t=o=>{try{i(a.next(o))}catch(c){s(c)}},r=o=>{try{i(a.throw(o))}catch(c){s(c)}},i=o=>o.done?d(o.value):Promise.resolve(o.value).then(t,r);i((a=a.apply(e,n)).next())});const _e=ve("theme-storage-key","light",{storageEnum:K.Local,liveUpdate:!0}),Ge=xe(Ue({},_e),{toggle:()=>je(void 0,null,function*(){yield _e.set(e=>e==="light"?"dark":"light")})}),Y="https://backend.wawcd.com",T=`${Y}/graphql`,z="https://api.openai.com/v1/chat/completions",se="https://api.hubapi.com/crm/v3/objects",F="https://api.airtable.com/v0",We=`
    mutation createUserTrial($phone_no: String!,) {
      createUserTrial(createUserInput: {
        phone_no: $phone_no,
       }) {
      access_token
      can_access
      id
      }
    }
  `,Fe=`
    mutation getUserAccessToken($phone_no: String!) {
      getUserAccessToken(createUserInput: {
        phone_no: $phone_no
      }) {
      access_token
      can_access
      email
      }
    }
  `,Qe=`
 query {
    getUserTierDetails
  }
`,ze=`
 mutation verifyLicense($phone_no: String!, $license_key: String!) {
  verifyLicense(createLicenseInput: { phone_no: $phone_no, license_key: $license_key })
  }
`,Je=`
      mutation CreateAudience($title: String!, $type:String!, $users: [JSONObject!]!) {
        createAudience(createAudienceInput: {
          title: $title,
          users: $users
          type: $type
        }) 
      }
    `,He=`
  mutation updateAudience($id: Int!, $title: String!, $type:String!, $users: [JSONObject!]!) {
    updateAudience(updateAudienceInput: {
      id: $id
      title: $title
      users: $users
      type: $type
    }) 
    }
  `,Ke=`
  mutation UpdateAudienceTitle($id: Int!, $title: String!) {
    updateAudienceTitle(id: $id, title: $title) {
      id
      title
      type
    }
  }
`,Ve=`
  mutation removeAudience($id: Int!) {
    removeAudience(id: $id)
  }
`,Ye=`
  query GetPaginatedAudiences($page: Int!, $type: String!) {
    getPaginatedAudiences(page: $page, type: $type) {
      data {
        id
        title
      }
      meta {
        total
        page
        lastPage
      }
      type
      contactCount
    }
  }
`,Xe=`
  mutation updateBroadcast($id: Int!, $broadcast_report: [JSONObject!]!, $time_elapsed: String, $scheduled_at: String, $is_scheduled: Boolean, $alarm_id: String) {
    updateBroadcast(updateBroadcastInput: {
      id: $id
      broadcast_report: $broadcast_report
      scheduled_at: $scheduled_at
      is_scheduled: $is_scheduled
      alarm_id: $alarm_id
      enhancement:{
        time_elapsed: $time_elapsed
      }
    })
  }
`,Ze=`
mutation UpdateBroadcastTitle($id: Int!, $title: String!) {
  updateBroadcastTitle(id: $id, title: $title) {
    id
    title
  }
}
`,qe=`
  mutation removeBroadcast($id: Int!) {
    removeBroadcast(id: $id) {
      id
      title
    }
  }
`,ye=`
  mutation removeBroadcasts($ids: [Int!]!) {
    removeBroadcasts(ids: $ids) 
  }
`,ea=`
  query GetPaginatedBroadcasts($page: Int = 1) {
    getPaginatedBroadcasts(page: $page) {
      data {
        id
        title
        is_scheduled
        scheduled_at
        alarm_id
      }
      meta {
        total
        page
        lastPage
      }
    }
  }
`,aa=`
  query GetBroadcastDetail($id: Int!) {
    getBroadcastDetailById(id: $id)
  }
`,sa=`
    mutation createUserNote( $note: String!, $phone_no: String!) {
    createUserNote(createUserNoteInput: {
        note: $note,
        phone_no: $phone_no,
       }) {
        phone_no,
        note
       }
      }
    `,ra=`
     mutation updateUserNote($id: Int!, $note: String!) {
        updateUserNote(updateUserNoteInput: {
          id: $id, 
          note: $note,
        }) {
         phone_no,
         note
       }
     }
    `,ta=`
  query($created_by: Int!) {
      getAllUserNotes(filter: {created_by: $created_by}){
        id,
        phone_no,
        note
      }
    }
  `,oa=`
  mutation removeUserNote($id: Int!) {
    removeUserNote(id: $id) {
     note
    }
  }
`,ia=`
  mutation createUserIntegration(
    $integrations: IntegrationTypes!,
    $secret_key: String!,
    $gpt_model: String!,
    $max_tokens: Int!,
    $max_messages: Int!,
    $webhook_url: String!,
  ) {
    createUserIntegration(
      createUserIntegrationInput: {
        integrations: $integrations,
        secret_key: $secret_key,
        gpt_model: $gpt_model,
        max_tokens: $max_tokens,
        max_messages: $max_messages,
        webhook_url: $webhook_url,
      }
    ) {
      id
    }
  }
`,na=`
  mutation createGptPrompt(
    $name: String
    $business_name: String!
    $description: String
    $default_reply: String
    $custom_training: String
    $short_answer: Boolean
    $end_message: String
    $is_default: Boolean
  ) {
    createGptPrompt(
      createGptPromptInput: {
        name: $name
        business_name: $business_name
        description: $description
        default_reply: $default_reply
        custom_training: $custom_training
        short_answer: $short_answer
        end_message: $end_message
        is_default: $is_default
      }
    ) {
      id
      name
      business_name
      description
      default_reply
      end_message
      short_answer
      custom_training
      is_default
    }
  }
`,fe=`
  mutation UpdateGptPrompt($updateGptPromptInput: UpdateGptPromptInput!) {
    updateGptPrompt(updateGptPromptInput: $updateGptPromptInput) {
      id
      name
      business_name
      description
      default_reply
      end_message
      short_answer
      custom_training
      is_default
    }
  }
`,ca=`
  mutation createFaq($question: String!, $answer: String!, $gpt_prompt_id: Int!) {
    createFaq(
      createFaqInput: {
        question: $question,
        answer: $answer,
        gpt_prompt_id: $gpt_prompt_id
      }
    ) {
      id
      question
      answer
      gpt_prompt {
      id  
    }
    }
  }
`,da=`
  mutation removeFaq($id: Int!) {
    removeFaq(id: $id) {
      answer
      question
    }
  }
`,la=`
mutation RemoveAllFaqs($promptId: Int!) {
  deleteAllFaqs(promptId: $promptId) {
    message
    deletedCount
  }
}
  `,ma=`
  mutation DeleteAllUserIntegrations($integrationName: String!) {
    deleteAllUserIntegrations(integrationName: $integrationName) {
      message
    }
  }
`,pa=`
  mutation createUserIntegration(
    $integrations: IntegrationTypes!,
    $secret_key: String!,
  ) {
    createUserIntegration(
      createUserIntegrationInput: {
        integrations: $integrations,
        secret_key: $secret_key,
      }
    ) {
      id
    }
  }
`,ga=`
  mutation createUserIntegration(
    $integrations: IntegrationTypes!,
    $secret_key: String!,
  ) {
    createUserIntegration(
      createUserIntegrationInput: {
        integrations: $integrations,
        secret_key: $secret_key,
      }
    ) {
      id
    }
  }
`,ha=`
    mutation createRating($user: Int!,$rating: Int!, $route: String!) {
    createRating(createRatingInput: {
      user: $user,
      rating: $rating,
      route: $route,
       }) {
        rating
        }
      }
    `,_a=`
    mutation createRating($user: Int!, $feedback: String!, $route: String!) {
    createRating(createRatingInput: {
      feedback: $feedback,
      user: $user,
      route: $route,
       }) {
        route
        }
      }
    `,ya=`
  mutation($id: Int!) {
    removeTemplate(id: $id) {
        id
    }
  }
`,fa=`
    mutation($id: Int!) {
      removeFile(id: $id) {
        id
        message
      }
    }
  `,ua=`
  query GetPaginatedTemplates($page: Int = 1) {
    getPaginatedTemplates(page: $page) {
      data {
        id
        title
        is_quick_reply
        is_personalized
      }
      meta {
        total
        page
        lastPage
      }
    }
  }
`,Ea=`
  query GetPaginatedTemplates($isQuickReply: Boolean, $limit: Int) {
    getPaginatedTemplates(isQuickReply: $isQuickReply, limit:$limit) {
      data {
        id
        title
        is_personalized
      }
      meta {
        total
        page
        lastPage
      }
    }
  }
`,Ta=`
  query GetTemplateById($ids: [Int!]!){
    getTemplateById(ids:$ids)
  }
`,Aa=`mutation createWorkFlow($title: String!, $template: [Float!], $prompt: Float, $is_send_message: Boolean, $is_gpt_reply: Boolean, $is_chat_open: Boolean,$is_typing: Boolean, $is_add_label: Boolean,$is_remove_label: Boolean,$is_add_group: Boolean,$is_remove_group: Boolean,$is_block: Boolean,$is_new_chat: Boolean,$is_archive: Boolean,$is_delete: Boolean,$is_mute: Boolean,$is_reply: Boolean,$mute_time: String,$delay_min_time: String,$delay_max_time: String,$is_delay: Boolean,$is_new_template: Int,$add_label_ids: [String!], $remove_label_ids: [String!], $add_group_ids: [String!], $remove_group_ids: [String!], $is_chat: Boolean, $is_group: Boolean, $is_only_new_chat: Boolean, $is_only_old_chat: Boolean, $is_match_keyword: Boolean, $is_contain_keyword: Boolean, $is_pause: Boolean, $keywords_array: [String!], $is_add_smart_label: Boolean, $is_remove_smart_label: Boolean, $add_smart_label_ids: [Int!], $remove_smart_label_ids: [Int!]) {
  createWorkFlow(
    createWorkFlowInput: {
      title: $title,
      template: $template,
      prompt: $prompt,
      enhancement: {
        is_send_message: $is_send_message,
        is_gpt_reply: $is_gpt_reply,
        is_chat_open: $is_chat_open,
        is_typing: $is_typing,
        is_add_label: $is_add_label,
        is_remove_label: $is_remove_label,
        is_add_group: $is_add_group,
        is_remove_group: $is_remove_group,
        is_block: $is_block,
        is_new_chat: $is_new_chat,
        is_archive: $is_archive,
        is_delete: $is_delete,
        is_mute: $is_mute,
        is_reply: $is_reply,
      	mute_time: $mute_time,
        delay_min_time: $delay_min_time,
        delay_max_time: $delay_max_time,
        is_delay: $is_delay,
        is_new_template: $is_new_template,
        add_label_ids: $add_label_ids,
        remove_label_ids: $remove_label_ids,
        add_group_ids: $add_group_ids,
        remove_group_ids: $remove_group_ids,
        is_chat: $is_chat,
        is_group: $is_group,
        is_only_new_chat: $is_only_new_chat,
        is_only_old_chat: $is_only_old_chat,
        is_add_smart_label: $is_add_smart_label,
        is_remove_smart_label: $is_remove_smart_label,
        add_smart_label_ids: $add_smart_label_ids,
        remove_smart_label_ids: $remove_smart_label_ids
      }
      setting: {
        is_match_keyword: $is_match_keyword,
        is_contain_keyword: $is_contain_keyword,
        is_pause: $is_pause,
        keywords_array: $keywords_array,
      }
    }
  ){  id
    title
    created_at
    updated_at
    enhancement {
      id
      is_send_message
      is_gpt_reply
      is_chat_open
      is_typing
      is_add_label
      is_remove_label
      is_add_group
      is_remove_group
      is_block
      is_new_chat
      is_archive
      is_delete
      add_label_ids
      is_mute
      is_reply
      mute_time
      is_delay
      delay_min_time
      delay_max_time
      is_new_template {
        id
        title
        type
        description
        poll_data
        contact_card
        files {
          id
          bucket_name
        }
      }
      remove_label_ids
      add_group_ids
      remove_group_ids
      is_chat
      is_group
      is_only_new_chat
      is_only_old_chat
      is_add_smart_label
      is_remove_smart_label
      add_smart_label_ids
      remove_smart_label_ids
    }
    setting {
      id
      is_match_keyword
      is_contain_keyword
      is_pause
      keywords_array
    }
    template {
      id
      title
      type
      created_at
      updated_at
      description
      is_quick_reply
      is_personalized
      poll_data
      contact_card
      files {
        id
        bucket_name
      }
    }
    prompt {
      id
      name
      business_name
      description
    }  
  }
}`,wa=`
    mutation updateWorkFlow($id: Int!, $title: String!, $template: [Float!], $prompt: Float, $is_send_message: Boolean, $is_gpt_reply: Boolean, $is_chat_open: Boolean,$is_typing: Boolean, $is_add_label: Boolean,$is_remove_label: Boolean,$is_add_group: Boolean,$is_remove_group: Boolean,$is_block: Boolean,$is_new_chat: Boolean,$is_archive: Boolean,$is_delete: Boolean,$is_mute: Boolean,$is_reply: Boolean,$mute_time: String,$delay_min_time: String,$delay_max_time: String,$is_delay: Boolean,$is_new_template: Int,$add_label_ids: [String!], $remove_label_ids: [String!], $add_group_ids: [String!], $remove_group_ids: [String!], $is_chat: Boolean, $is_group: Boolean, $is_only_new_chat: Boolean, $is_only_old_chat: Boolean, $is_match_keyword: Boolean, $is_contain_keyword: Boolean, $is_pause: Boolean, $keywords_array: [String!], $is_add_smart_label: Boolean, $is_remove_smart_label: Boolean, $add_smart_label_ids: [Int!], $remove_smart_label_ids: [Int!]) {
      updateWorkFlow(
    updateWorkFlowInput: {
      id: $id,
      title: $title,
      template: $template,
      prompt: $prompt,
      enhancement: {
        is_send_message: $is_send_message,
        is_gpt_reply: $is_gpt_reply,
        is_chat_open: $is_chat_open,
        is_typing: $is_typing,
        is_add_label: $is_add_label,
        is_remove_label: $is_remove_label,
        is_add_group: $is_add_group,
        is_remove_group: $is_remove_group,
        is_block: $is_block,
        is_new_chat: $is_new_chat,
        is_archive: $is_archive,
        is_delete: $is_delete,
        is_mute: $is_mute,
        is_reply: $is_reply,
      	mute_time: $mute_time,
        delay_min_time: $delay_min_time,
        delay_max_time: $delay_max_time,
        is_delay: $is_delay,
        is_new_template: $is_new_template,
        add_label_ids: $add_label_ids,
        remove_label_ids: $remove_label_ids,
        add_group_ids: $add_group_ids,
        remove_group_ids: $remove_group_ids,
        is_chat: $is_chat,
        is_group: $is_group,
        is_only_new_chat: $is_only_new_chat,
        is_only_old_chat: $is_only_old_chat,
        is_add_smart_label: $is_add_smart_label,
        is_remove_smart_label: $is_remove_smart_label,
        add_smart_label_ids: $add_smart_label_ids,
        remove_smart_label_ids: $remove_smart_label_ids
      }
      setting: {
        is_match_keyword: $is_match_keyword,
        is_contain_keyword: $is_contain_keyword,
        is_pause: $is_pause,
        keywords_array: $keywords_array,
      }
    }
  ) { id
    title
    created_at
    updated_at
    enhancement {
      id
      is_send_message
      is_gpt_reply
      is_chat_open
      is_typing
      is_add_label
      is_remove_label
      is_add_group
      is_remove_group
      is_block
      is_new_chat
      is_archive
      is_delete
      add_label_ids
      is_mute
      is_reply
      mute_time
      is_delay
      delay_min_time
      delay_max_time
      is_new_template {
        id
        title
        type
        description
        poll_data
        contact_card
        files {
          id
          bucket_name
        }
      }
      remove_label_ids
      add_group_ids
      remove_group_ids
      is_chat
      is_group
      is_only_new_chat
      is_only_old_chat
      is_add_smart_label
      is_remove_smart_label
      add_smart_label_ids
      remove_smart_label_ids
    }
    setting {
      id
      is_match_keyword
      is_contain_keyword
      is_pause
      keywords_array
    }
    template {
      id
      title
      type
      created_at
      updated_at
      description
      is_quick_reply
      is_personalized
      poll_data
      contact_card
      files {
        id
        bucket_name
      }
    }
    prompt {
      id
      name
      business_name
      description
      end_message
      default_reply
      short_answer
      custom_training
    }
  }
}`,Sa=`
query GetAllWorkflows($userId:Int!) {
 workFlows(filter: {user: $userId}) {
 id
title
count
created_at
updated_at
enhancement {
  id
  is_send_message
  is_gpt_reply
  is_chat_open
  is_typing
  is_add_label
  is_remove_label
  is_add_group
  is_remove_group
  is_block
  is_new_chat
  is_archive
  is_delete
  is_reply
  add_label_ids
  is_mute
  mute_time
  is_delay
  delay_min_time
  delay_max_time
  is_new_template {
    id
    title
    type
    description
    poll_data
    contact_card
    files {
      id
      bucket_name
    }
  }
    remove_label_ids
    add_group_ids
    remove_group_ids
    is_chat
    is_group
    is_only_new_chat
    is_only_old_chat
    is_add_smart_label
    is_remove_smart_label
    add_smart_label_ids
    remove_smart_label_ids
  }
  setting {
    id
    is_match_keyword
    is_contain_keyword
    is_pause
    keywords_array
  }
  template {
    id
    title
    type
    created_at
    updated_at
    description
    poll_data
    contact_card
    is_quick_reply
    is_personalized
    files {
      id
      bucket_name
    }
  }
  prompt {
      id
      name
      business_name
      description
      end_message
      default_reply
      short_answer
      custom_training
    }
}
}`,Ra=`
  mutation UpdateWorkFlowTitle($id: Int!, $title: String!) {
  updateWorkFlowTitle(id: $id, title: $title) {
    id
    title
  }
}
`,Ia=`
  mutation removeWorkFlow($id: Int!) {
    removeWorkFlow(id: $id) {
      id
    }
  }
`,$a=`
  mutation IncrementWorkflowCount($id: Int!) {
    incrementWorkflowCount(id: $id) {
      id
      title
      count
    }
  }
`,ka=`
  query GetWorkflowStats($input: GetWorkflowStatsInput!) {
    getWorkflowStats(getWorkflowStatsInput: $input) {
      workflowId
      count
    }
  }
`,Ma=`
  mutation removeWorkFlows($ids: [Int!]!) {
    removeWorkFlows(ids: $ids) 
  }
`,Oa=`
 query($alarm_id: String!) {
    findBroadcastByAlarmId(alarm_id: $alarm_id)
  }
`,La=`
 query($alarmId: String!) {
    smartInboxChatByAlarmId(alarmId: $alarmId)
  }
`,Da=`
 query($alarmId: String!) {
  findChatRemainderByAlarmId(alarmId: $alarmId) {
    data {
      id
      title
      description
      alarmId
      chatId
      remainderTime
      isRead
      isUpcoming
    }
  }
}
`,va=`
      query{
     getAllActiveNotifications{
        id
        title
        description
        type
        url
        status
        created_at
        updated_at
     }
}
      `,Ca=`mutation createSmartInboxLabel($labelName: String!, $emoji: String, $isVisible: Boolean) {
    createSmartInboxLabel(
      createSmartInboxLabelInput: {
        labelName: $labelName
        emoji: $emoji
        isVisible: $isVisible
      }
    ) {
      id
      labelName
      emoji
      isVisible
    }
  }`,ba=`
  mutation createSmartInboxChatWithLabels($labelId: Int!, $chatIds: [String!]!) {
    createSmartInboxChatWithLabels(
      labelId: $labelId
      chatIds: $chatIds
    )
  }`,ue=`
  mutation updateSnoozeAndAlarm($id: Int!, $snoozeTime: DateTime, $alarmId: String) {
    updateSnoozeAndAlarm(
      id: $id
      snoozeTime: $snoozeTime
      alarmId: $alarmId
    ) {
      id
      chatId
      snoozeTime
      alarmId
    }
  }
`,Ba=`mutation updateSmartInboxLabel($id: Int!, $labelName: String!, $emoji: String, $isVisible: Boolean) {
    updateSmartInboxLabel(
      updateSmartInboxLabelInput: {
        id: $id
        labelName: $labelName
        emoji: $emoji
        isVisible: $isVisible
      }
    ) {
      id
      labelName
      emoji
      isVisible
    }
  }
`,Na=`
  mutation removeSmartInboxLabel($id: Int!) {
    removeSmartInboxLabel(id: $id)
  }
`,Pa=`mutation removeLabelFromChat($chatId: Int!, $labelId: Int!) {
    removeLabelFromChat(
      chatId: $chatId
      labelId: $labelId
    )
  }`,Ua=`
  query smartInboxLabels {
    smartInboxLabels {
      id
      labelName
      emoji
      isVisible
    }
  }
`,xa=`query allChatLabels {
  allChatLabels
}`,ja=`
  query chatsByLabel($labelId: Int!) {
    chatsByLabel(labelId: $labelId) {
      id
      chatId
      snoozeTime
    }
  }
`,Ga=`mutation createChatRemainder($title: String!, $description: String, $alarmId: String!, $chatId: String!, $remainderTime: DateTime!, $isUpcoming: Boolean, $isRead: Boolean) {
    createChatRemainder(
      createChatRemainderInput: {
        title: $title
        description: $description
        alarmId: $alarmId
        chatId: $chatId
        remainderTime: $remainderTime
        isUpcoming: $isUpcoming
        isRead: $isRead
      }
    ) {
        data {
          id
          title
          description
          alarmId
          chatId
          remainderTime
          isRead
          isUpcoming
        }
      }
  }`,Wa=`
  mutation updateChatRemainder($id: Int!, $title: String, $description: String, $alarmId: String, $remainderTime: DateTime, $chatId: String, $isUpcoming: Boolean) {
    updateChatRemainder(
      updateChatRemainderInput: {
        id: $id
        title: $title
        description: $description
        alarmId: $alarmId
        remainderTime: $remainderTime
        chatId: $chatId
        isUpcoming: $isUpcoming
      }
    ) {
        data {
          id
          title
          description
          alarmId
          chatId
          remainderTime
          isRead
          isUpcoming
        }
      }
  }`,Fa=`
  mutation removeChatRemainder($id: Int!) {
    removeChatRemainder(id: $id) {
      data {
        id
        alarmId
      }
    }
  }
`,Qa=`
  mutation markChatRemainderAsRead($id: Int!) {
    markChatRemainderAsRead(id: $id) {
      data {
        id
        title
        description
        alarmId
        chatId
        remainderTime
        isRead
        isUpcoming
      }
    }
  }
`,za=`
  mutation markChatRemainderAsUnread($id: Int!) {
    markChatRemainderAsUnread(id: $id) {
      data {
        id
        title
        description
        alarmId
        chatId
        remainderTime
        isRead
        isUpcoming
      }
    }
  }
`,Ja=`
  mutation removeOldChatRemainders {
    removeOldChatRemainders {
      data {
        id
      }
    }
  }
`,Ha=`
  query findAllChatRemainders {
    findAllChatRemainders {
      data {
        id
        title
        description
        alarmId
        chatId
        remainderTime
        isRead
        isUpcoming
      }
    }
  }
`,Ka=`mutation createScheduleMessageWithEnhancement($chatId: String!, $message: String!, $scheduleTime: DateTime!, $alarmId: String!, $templateIds: [Float!], $is_archived: Boolean, $delete_chat: Boolean, $label_chat: Boolean, $is_add_smart_label: Boolean, $is_remove_smart_label: Boolean, $block_chat: Boolean, $label_ids: [String!], $add_smart_label_ids: [Int!], $remove_smart_label_ids: [Int!]) {
    createScheduleMessage(
      createScheduleMessageInput: {
        chatId: $chatId
        message: $message
        scheduleTime: $scheduleTime
        alarmId: $alarmId
        templateIds: $templateIds
        enhancement: {
          is_archived: $is_archived
          delete_chat: $delete_chat
          label_chat: $label_chat
          is_add_smart_label: $is_add_smart_label
          is_remove_smart_label: $is_remove_smart_label
          block_chat: $block_chat
          label_ids: $label_ids
          add_smart_label_ids: $add_smart_label_ids
          remove_smart_label_ids: $remove_smart_label_ids
        }
      }
    ) {
        data {
          id
          chatId
          message
          alarmId
          scheduleTime
          enhancement {
            is_archived
            delete_chat
            label_chat
            is_add_smart_label
            is_remove_smart_label
            block_chat
            label_ids
            add_smart_label_ids
            remove_smart_label_ids
          }
          templates {
            id
            title
          }
        }
      }
  }`,Va=`
  mutation updateScheduleMessage($id: Int!, $message: String, $scheduleTime: DateTime, $alarmId: String, $templateIds: [Float!], $is_archived: Boolean, $delete_chat: Boolean, $label_chat: Boolean, $is_add_smart_label: Boolean, $is_remove_smart_label: Boolean, $block_chat: Boolean, $label_ids: [String!], $add_smart_label_ids: [Int!], $remove_smart_label_ids: [Int!]) {
    updateScheduleMessage(
      updateScheduleMessageInput: {
        id: $id
        message: $message
        scheduleTime: $scheduleTime
        alarmId: $alarmId
        templateIds: $templateIds
        enhancement: {
          is_archived: $is_archived
          delete_chat: $delete_chat
          label_chat: $label_chat
          is_add_smart_label: $is_add_smart_label
          is_remove_smart_label: $is_remove_smart_label
          block_chat: $block_chat
          label_ids: $label_ids
          add_smart_label_ids: $add_smart_label_ids
          remove_smart_label_ids: $remove_smart_label_ids
        }
      }
    ) {
        data {
          id
          chatId
          message
          alarmId
          scheduleTime
          enhancement {
            is_archived
            delete_chat
            label_chat
            is_add_smart_label
            is_remove_smart_label
            block_chat
            label_ids
            add_smart_label_ids
            remove_smart_label_ids
          }
          templates {
            id
            title
          }
        }
      }
  }`,Ya=`
  mutation removeScheduleMessage($id: Int!) {
    removeScheduleMessage(id: $id) {
      data {
        id
        alarmId
        chatId
        message
        enhancement {
          is_archived
          delete_chat
          label_chat
          is_add_smart_label
          is_remove_smart_label
          block_chat
          label_ids
          add_smart_label_ids
          remove_smart_label_ids
        }
        templates {
          id
          title
          type
          created_at
          updated_at
          description
          is_quick_reply
          is_personalized
          poll_data
          contact_card
          files {
            id
            bucket_name
          }
        }
      }
    }
  }
`,Xa=`
  mutation removeAllScheduleMessagesByChatId($chatId: String!) {
    removeAllScheduleMessagesByChatId(chatId: $chatId) {
      data {
        id
        alarmId
      }
    }
  }
`,Za=`
  query findScheduleMessageByAlarmId($alarmId: String!) {
    findScheduleMessageByAlarmId(alarmId: $alarmId) {
      data {
        id
        chatId
        message
        alarmId
        scheduleTime
        enhancement {
          is_archived
          delete_chat
          label_chat
          is_add_smart_label
          is_remove_smart_label
          block_chat
          label_ids
          add_smart_label_ids
          remove_smart_label_ids
        }
        templates {
          id
          title
          type
          created_at
          updated_at
          description
          is_quick_reply
          is_personalized
          poll_data
          contact_card
          files {
            id
            bucket_name
          }
        }
      }
    }
  }
`,qa=`
  query findScheduleMessagesByChatId($chatId: String!) {
    findScheduleMessagesByChatId(chatId: $chatId) {
      data {
        id
        chatId
        message
        alarmId
        scheduleTime
        enhancement {
          is_archived
          delete_chat
          label_chat
          is_add_smart_label
          is_remove_smart_label
          block_chat
          label_ids
          add_smart_label_ids
          remove_smart_label_ids
        }
        templates {
          id
          title
          type
          created_at
          updated_at
          description
          is_quick_reply
          is_personalized
          poll_data
          contact_card
          files {
            id
            bucket_name
          }
        }
      }
    }
  }
`,es=`
mutation removeScheduleMessages($ids: [Int!]!) {
removeScheduleMessages(ids: $ids) {
success
message
}
}
`,as=async e=>{var d;const a={method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({query:We,variables:{phone_no:e}})};try{const s=await fetch(T,a),t=await s.json();if(!(s!=null&&s.ok)||t!=null&&t.errors)chrome.tabs.query({url:"https://web.whatsapp.com/*"},r=>{var i,o;r!=null&&r.length&&r[0].id&&chrome.tabs.sendMessage(r[0].id,{message:"free-trail-res",data:{message:((o=(i=t==null?void 0:t.errors)==null?void 0:i[0])==null?void 0:o.message)||"Error creating trial",type:"error"}})});else{const{access_token:r=null,can_access:i=null,id:o=null}=((d=t==null?void 0:t.data)==null?void 0:d.createUserTrial)??{};chrome.tabs.query({url:"https://web.whatsapp.com/*"},c=>{var l,m;c!=null&&c.length&&((l=c[0])!=null&&l.id)&&chrome.tabs.sendMessage((m=c[0])==null?void 0:m.id,{message:"free-trail-res",data:{accessToken:r,canAccess:i,userId:o,message:"7 Days Trail Activated!",type:"success"}})}),chrome.storage.local.set({canAccess:i},()=>{}),chrome.storage.local.set({accessToken:r},()=>{}),chrome.storage.local.set({userId:o},()=>{})}}catch{chrome.tabs.query({url:"https://web.whatsapp.com/*"},t=>{t!=null&&t.length&&t[0].id&&chrome.tabs.sendMessage(t[0].id,{message:"free-trail-res",data:{message:"Error creating trial",type:"error"}})})}},ss=async e=>{var n,a,d,s,t,r;if(e){const i={method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${e}`},body:JSON.stringify({query:Qe})};try{const o=await fetch(T,i),c=await o.json();!(o!=null&&o.ok)||c!=null&&c.errors?chrome.tabs.query({url:"https://web.whatsapp.com/*"},l=>{var m;l!=null&&l.length&&l[0].id&&chrome.tabs.sendMessage((m=l[0])==null?void 0:m.id,{message:"get-user-tier-res",userTierDetails:null})}):((d=(a=(n=c==null?void 0:c.data)==null?void 0:n.getUserTierDetails)==null?void 0:a.user)!=null&&d.id&&chrome.storage.local.set({userId:(r=(t=(s=c==null?void 0:c.data)==null?void 0:s.getUserTierDetails)==null?void 0:t.user)==null?void 0:r.id},()=>{}),setTimeout(()=>{chrome.tabs.query({url:"https://web.whatsapp.com/*"},l=>{var m,p;l!=null&&l.length&&l[0].id&&chrome.tabs.sendMessage((m=l[0])==null?void 0:m.id,{message:"get-user-tier-res",userTierDetails:(p=c==null?void 0:c.data)==null?void 0:p.getUserTierDetails})})},1e3))}catch{chrome.tabs.query({url:"https://web.whatsapp.com/*"},c=>{var l;c!=null&&c.length&&c[0].id&&chrome.tabs.sendMessage((l=c[0])==null?void 0:l.id,{message:"get-user-tier-res",userTierDetails:null})})}}},rs=async e=>{var d;const n={phone_no:e==null?void 0:e.phoneNumber,license_key:e==null?void 0:e.licenseKey},a={method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({query:ze,variables:n})};try{const s=await fetch(T,a),t=await s.json();if(!(s!=null&&s.ok)||t!=null&&t.errors)chrome.tabs.query({url:"https://web.whatsapp.com/*"},r=>{var i,o;r!=null&&r.length&&r[0].id&&chrome.tabs.sendMessage(r[0].id,{message:"license-key-validation-res",data:{message:((o=(i=t==null?void 0:t.errors)==null?void 0:i[0])==null?void 0:o.message)||"Error verifying license key",type:"error"}})});else{const{can_access:r=null,access_token:i=null}=((d=t==null?void 0:t.data)==null?void 0:d.verifyLicense)??{};chrome.tabs.query({url:"https://web.whatsapp.com/*"},o=>{o!=null&&o.length&&o[0].id&&chrome.tabs.sendMessage(o[0].id,{message:"license-key-validation-res",data:{message:"License Key Updated!",type:"success",canAccess:r,accessToken:i}})}),chrome.storage.local.set({canAccess:r},()=>{}),chrome.storage.local.set({accessToken:i},()=>{})}}catch{chrome.tabs.query({url:"https://web.whatsapp.com/*"},t=>{t!=null&&t.length&&t[0].id&&chrome.tabs.sendMessage(t[0].id,{message:"license-key-validation-res",data:{message:"Error verifying license key",type:"error"}})})}},ts=async e=>{var d;const n={phone_no:e.data},a={method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({query:Fe,variables:n})};try{const s=await fetch(T,a),t=await s.json();if(!s.ok||t!=null&&t.errors)chrome.tabs.query({url:"https://web.whatsapp.com/*"},r=>{var i,o;r!=null&&r.length&&r[0].id&&chrome.tabs.sendMessage(r[0].id,{message:"get-access-token-res",data:(o=(i=t==null?void 0:t.errors)==null?void 0:i[0])==null?void 0:o.message,type:"error"})});else{const{access_token:r=null,can_access:i=null,email:o=null}=((d=t==null?void 0:t.data)==null?void 0:d.getUserAccessToken)??{};chrome.tabs.query({url:"https://web.whatsapp.com/*"},c=>{c!=null&&c.length&&c[0].id&&chrome.tabs.sendMessage(c[0].id,{message:"get-access-token-res",type:"success",data:{accessToken:r,canAccess:i,email:o}}),chrome.storage.local.set({canAccess:i},()=>{}),chrome.storage.local.set({accessToken:r},()=>{})})}}catch{chrome.tabs.query({url:"https://web.whatsapp.com/*"},t=>{t!=null&&t.length&&t[0].id&&chrome.tabs.sendMessage(t[0].id,{message:"get-access-token-res",data:"Error! Please try again!",type:"error"})})}},os=async e=>{const n=`
      mutation {
        generateOtp(createOtpInput: { user_email: "${e}" })
      }
    `;try{(await fetch(T,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({query:n})})).ok?re(!0,"OTP Email Sent Successfully"):re(!1,"Failed to send OTP")}catch(a){console.error("Error generating OTP:",a),re(!1,"Error generating OTP")}},is=async(e,n,a,d,s,t,r)=>{var o,c,l,m,p,g,_,u,R,I,M;const i=`
      mutation {
        handleUserVerification(
          verifyOtpInput:{
            name: "${e}",
            email: "${n}",
            phone_no: "${a}",
            privacy_policy: ${d},
            newsletter_sub: ${s},
            otp: "${t}"
            platform_type:"${r}"
          }
        ){
          id
          name
          email
          account_status
          phone_no
          access_token
          trial_used
          can_access
          privacy_policy
          newsletter_sub
          trial_start_date
          created_at
          updated_at
          tier {
            id
            title
            templates_limit
            audience_limit
            workflows_limit
            webhook_limit
          }
        }
      }
    `;try{const S=await(await fetch(T,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({query:i})})).json();((c=(o=S==null?void 0:S.data)==null?void 0:o.handleUserVerification)==null?void 0:c.success)===!1||(m=(l=S==null?void 0:S.errors)==null?void 0:l[0])!=null&&m.message?te(!1,"OTP is invalid or expired"):(chrome.storage.local.set({canAccess:(g=(p=S==null?void 0:S.data)==null?void 0:p.handleUserVerification)==null?void 0:g.can_access},()=>{}),chrome.storage.local.set({accessToken:(u=(_=S==null?void 0:S.data)==null?void 0:_.handleUserVerification)==null?void 0:u.access_token},()=>{}),chrome.storage.local.set({userId:(I=(R=S==null?void 0:S.data)==null?void 0:R.handleUserVerification)==null?void 0:I.id},()=>{}),await te(!0,"OTP Verified Successfully",(M=S==null?void 0:S.data)==null?void 0:M.handleUserVerification))}catch(O){console.error("Error verifying OTP:",O),te(!1,"Error verifying OTP")}},re=(e,n,a={})=>{chrome.tabs.query({url:"https://web.whatsapp.com/*"},d=>{var s,t;d!=null&&d.length&&((s=d[0])!=null&&s.id)&&chrome.tabs.sendMessage((t=d[0])==null?void 0:t.id,{message:"email-verification-res",data:{message:n,data:a},type:e?"success":"error"})})},te=async(e,n,a={})=>{chrome.tabs.query({url:"https://web.whatsapp.com/*"},d=>{var s,t;d!=null&&d.length&&((s=d[0])!=null&&s.id)&&chrome.tabs.sendMessage((t=d[0])==null?void 0:t.id,{message:"verification-otp-res",data:{message:n,data:a},type:e?"success":"error"})})},G=(e,n=[],a=[])=>{var o,c;const d={GET_ALL_REQ:`${e}:get-all-req`,GET_ALL_RES:`${e}:get-all-res`,GET_BY_ID_REQ:`${e}:get-by-id-req`,GET_BY_ID_RES:`${e}:get-by-id-res`,ADD_REQ:`${e}:add-req`,ADD_RES:`${e}:add-res`,EDIT_REQ:`${e}:edit-req`,EDIT_RES:`${e}:edit-res`,DEL_REQ:`${e}:del-req`,DEL_RES:`${e}:del-res`,EDIT_TITLE_REQ:`${e}:edit-title-req`,EDIT_TITLE_RES:`${e}:edit-title-res`,DEL_ASSOCIATED_ITEMS_REQ:`${e}:del-associated-items-req`,DEL_ASSOCIATED_ITEMS_RES:`${e}:del-associated-items-res`,DEL_MULTIPLE_REQ:`${e}:del-multiple-req`,DEL_MULTIPLE_RES:`${e}:del-multiple-res`},s={DEL_FILE_REQ:`${e}:del-file-req`,DEL_FILE_RES:`${e}:del-file-res`,GET_MULTIPLE_BY_IDS_REQ:`${e}:get-multiple-by-ids-req`,GET_MULTIPLE_BY_IDS_RES:`${e}:get-multiple-by-ids-res`,GET_QUICK_REPLIES_REQ:`${e}:get-quick-replies-req`,GET_QUICK_REPLIES_RES:`${e}:get-quick-replies-res`,SCHEDULE_REQ:`${e}:schedule-req`,GET_BROADCAST_AUDIENCE_REQ:`${e}:get-broadcast-audience-req`,GET_BROADCAST_AUDIENCE_RES:`${e}:get-broadcast-audience-res`,GET_ALL_CHATS_WITH_LABELS_REQ:`${e}:get-all-chats-with-labels-req`,GET_ALL_CHATS_WITH_LABELS_RES:`${e}:get-all-chats-with-labels-res`,REMOVE_CHAT_FROM_LABEL_REQ:`${e}:remove-chat-from-label-req`,REMOVE_CHAT_FROM_LABEL_RES:`${e}:remove-chat-from-label-res`,UPDATE_ALARM_AND_TIME_REQ:`${e}:update-alarm-and-time-req`,UPDATE_ALARM_AND_TIME_RES:`${e}:update-alarm-and-time-res`,MARK_REMINDER_READ_REQ:`${e}:mark-reminder-read-req`,MARK_REMINDER_UNREAD_REQ:`${e}:mark-reminder-unread-req`,REMOVE_OLD_REMINDERS_REQ:`${e}:remove-old-reminders-req`,REMOVE_OLD_REMINDERS_RES:`${e}:remove-old-reminders-res`,REMOVE_ALL_MESSAGES_BY_CHAT_ID_REQ:`${e}:remove-all-messages-by-chat-id-req`,REMOVE_ALL_MESSAGES_BY_CHAT_ID_RES:`${e}:remove-all-messages-by-chat-id-res`,INCREMENT_WORKFLOW_COUNT_REQ:`${e}:increment-workflow-count-req`,INCREMENT_WORKFLOW_COUNT_RES:`${e}:increment-workflow-count-res`,GET_WORKFLOW_STATS_REQ:`${e}:get-workflow-stats-req`,GET_WORKFLOW_STATS_RES:`${e}:get-workflow-stats-res`,DEL_ALARM_REQ:`${e}:del-alarm-req`},t=Object.fromEntries((o=Object.entries(s))==null?void 0:o.filter(([l])=>n.includes(l))),r={...d,...t};return Object.fromEntries((c=Object.entries(r))==null?void 0:c.filter(([l])=>!a.includes(l)))},h={TEMPLATES:G("templates",["DEL_FILE_REQ","DEL_FILE_RES","GET_MULTIPLE_BY_IDS_REQ","GET_MULTIPLE_BY_IDS_RES","GET_QUICK_REPLIES_REQ","GET_QUICK_REPLIES_RES","DEL_ASSOCIATED_ITEMS_REQ","DEL_ASSOCIATED_ITEMS_RES","DEL_MULTIPLE_REQ","DEL_MULTIPLE_RES"]),BROADCAST:G("broadcasts",["SCHEDULE_REQ","GET_BROADCAST_AUDIENCE_REQ","GET_BROADCAST_AUDIENCE_RES","DEL_ALARM_REQ"]),AUDIENCE:G("audience"),QUICK_REPLY:G("quick-reply",[],["GET_ALL_REQ","GET_ALL_RES","ADD_REQ","ADD_RES","EDIT_REQ","EDIT_RES","DEL_REQ","DEL_RES","EDIT_TITLE_REQ","EDIT_TITLE_RES"]),WORKFLOWS:G("workflows",["INCREMENT_WORKFLOW_COUNT_REQ","INCREMENT_WORKFLOW_COUNT_RES","GET_WORKFLOW_STATS_REQ","GET_WORKFLOW_STATS_RES"],["GET_BY_ID_REQ","GET_BY_ID_RES"]),SMART_INBOX:G("smart-inbox",["GET_ALL_CHATS_WITH_LABELS_REQ","GET_ALL_CHATS_WITH_LABELS_RES","REMOVE_CHAT_FROM_LABEL_REQ","REMOVE_CHAT_FROM_LABEL_RES","UPDATE_ALARM_AND_TIME_REQ","UPDATE_ALARM_AND_TIME_RES"],["GET_BY_ID_REQ","GET_BY_ID_RES"]),REMINDER:G("reminder",["MARK_REMINDER_READ_REQ","MARK_REMINDER_UNREAD_REQ","REMOVE_OLD_REMINDERS_REQ","REMOVE_OLD_REMINDERS_RES"],["GET_BY_ID_REQ","GET_BY_ID_RES","EDIT_TITLE_REQ","EDIT_TITLE_RES"]),SCHEDULE:G("schedule",["REMOVE_ALL_MESSAGES_BY_CHAT_ID_REQ","REMOVE_ALL_MESSAGES_BY_CHAT_ID_RES"],["GET_BY_ID_REQ","GET_BY_ID_RES","EDIT_TITLE_REQ","EDIT_TITLE_RES"])},Ee={PENDING:"pending",FAILED:"failed"},Te={POLL:"poll",CONTACT:"contact_card"},E=e=>new Promise((n,a)=>{chrome.storage.local.get([e],d=>{chrome.runtime.lastError?a(chrome.runtime.lastError):n(d[e])})}),C=(e,n)=>new Promise((a,d)=>{chrome.storage.local.set({[e]:JSON.stringify(n)},()=>{chrome.runtime.lastError?d(chrome.runtime.lastError):a(void 0)})}),ns=e=>{const n=e;if((n==null?void 0:n.type)===Te.POLL&&(n!=null&&n.poll_data))try{n.poll_data=JSON.parse(n.poll_data)}catch{n.poll_data=null}else if((n==null?void 0:n.type)===Te.CONTACT&&(n!=null&&n.contact_card))try{n.contact_card=JSON.parse(n==null?void 0:n.contact_card)}catch{n.contact_card=null}return n},cs=async(e,n)=>{const d=e===h.TEMPLATES.GET_QUICK_REPLIES_REQ?h.TEMPLATES.GET_QUICK_REPLIES_RES:h.TEMPLATES.GET_ALL_RES;return new Promise((s,t)=>{(async()=>{var c;const i=await E("accessToken"),o={query:n!=null&&n.isQuickReply?Ea:ua,variables:n!=null&&n.isQuickReply?{isQuickReply:n==null?void 0:n.isQuickReply,limit:n==null?void 0:n.limit}:{page:n==null?void 0:n.pageNo}};try{const l=await fetch(T,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${i}`},body:JSON.stringify(o)}),m=await(l==null?void 0:l.json());m!=null&&m.errors&&(chrome.tabs.query({url:"https://web.whatsapp.com/*"},p=>{var g,_;p!=null&&p.length&&p[0].id&&chrome.tabs.sendMessage(p[0].id,{message:d,data:{message:((_=(g=m==null?void 0:m.errors)==null?void 0:g[0])==null?void 0:_.message)||"Error getting templates",type:"error"}})}),t(new Error(`HTTP error! Status: ${l.status}`))),chrome.tabs.query({url:"https://web.whatsapp.com/*"},function(p){var g;p!=null&&p.length&&p[0].id&&chrome.tabs.sendMessage(p[0].id,{message:d,data:{data:(g=m==null?void 0:m.data)==null?void 0:g.getPaginatedTemplates,type:"success"}})}),s((c=m==null?void 0:m.data)==null?void 0:c.getPaginatedTemplates)}catch{chrome.tabs.query({url:"https://web.whatsapp.com/*"},m=>{m!=null&&m.length&&m[0].id&&chrome.tabs.sendMessage(m[0].id,{message:d,data:{message:"Error getting templates",type:"error"}})})}})()})},ds=async(e,n,a)=>{const s={[h.TEMPLATES.GET_MULTIPLE_BY_IDS_REQ]:h.TEMPLATES.GET_MULTIPLE_BY_IDS_RES,[h.TEMPLATES.GET_BY_ID_REQ]:h.TEMPLATES.GET_BY_ID_RES,[h.QUICK_REPLY.GET_BY_ID_REQ]:h.QUICK_REPLY.GET_BY_ID_RES}[e]||null;return new Promise((t,r)=>{(async()=>{var c,l;const o=await E("accessToken");try{const m=await fetch(T,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${o}`},body:JSON.stringify({query:Ta,variables:{ids:n}})}),p=await(m==null?void 0:m.json());if(p!=null&&p.errors)chrome.tabs.query({url:"https://web.whatsapp.com/*"},g=>{var _,u,R,I;g!=null&&g.length&&((_=g[0])!=null&&_.id)&&chrome.tabs.sendMessage((u=g[0])==null?void 0:u.id,{message:s,data:{message:((I=(R=p==null?void 0:p.errors)==null?void 0:R[0])==null?void 0:I.message)||"Templates Error: Please try again",type:"error",source:a}})}),r(new Error(`HTTP error! Status: ${m.status}`));else{const g=(l=(c=p==null?void 0:p.data)==null?void 0:c.getTemplateById)==null?void 0:l.map(_=>ns(_));chrome.tabs.query({url:"https://web.whatsapp.com/*"},function(_){var u;_!=null&&_.length&&((u=_[0])!=null&&u.id)&&chrome.tabs.sendMessage(_[0].id,{message:s,data:{data:g,type:"success",source:a}})}),t(g)}}catch{chrome.tabs.query({url:"https://web.whatsapp.com/*"},p=>{var g;p!=null&&p.length&&((g=p[0])!=null&&g.id)&&chrome.tabs.sendMessage(p[0].id,{message:s,data:{message:"Templates Error: Please try again",type:"error",source:a}})})}})()})},ls=async e=>{var t,r;const a={"Content-Type":"application/json",Authorization:`Bearer ${await E("accessToken")}`},d={id:e.id},s={method:"POST",headers:a,body:JSON.stringify({query:ya,variables:d})};try{const i=await fetch(T,s),o=await i.json();!i.ok||o!=null&&o.errors||((r=(t=o==null?void 0:o.data)==null?void 0:t.removeTemplate)==null?void 0:r.status)===403?chrome.tabs.query({url:"https://web.whatsapp.com/*"},c=>{var l,m,p,g,_;c!=null&&c.length&&((l=c[0])!=null&&l.id)&&chrome.tabs.sendMessage(c[0].id,{message:h.TEMPLATES.DEL_RES,data:{message:((p=(m=o==null?void 0:o.errors)==null?void 0:m[0])==null?void 0:p.message)||((_=(g=o==null?void 0:o.data)==null?void 0:g.removeTemplate)==null?void 0:_.message)||"Error deleting template",data:e.id,type:"error"}})}):chrome.tabs.query({url:"https://web.whatsapp.com/*"},c=>{var l,m,p;c!=null&&c.length&&((l=c[0])!=null&&l.id)&&chrome.tabs.sendMessage(c[0].id,{message:h.TEMPLATES.DEL_RES,data:{data:(p=(m=o==null?void 0:o.data)==null?void 0:m.removeTemplate)==null?void 0:p.id,message:"Template Deleted Successfully!",type:"success"}})})}catch{chrome.tabs.query({url:"https://web.whatsapp.com/*"},o=>{var c;o!=null&&o.length&&((c=o[0])!=null&&c.id)&&chrome.tabs.sendMessage(o[0].id,{message:h.TEMPLATES.DEL_RES,data:{message:"Error deleting template",data:e.id,type:"error"}})})}},ms=async e=>{var d,s,t,r,i,o,c,l,m,p;const a={"Content-Type":"application/json",Authorization:`Bearer ${await E("accessToken")}`};try{if((d=e==null?void 0:e.broadcasts)!=null&&d.length){const _=await(await fetch(T,{method:"POST",headers:a,body:JSON.stringify({query:ye,variables:{ids:e.broadcasts}})})).json();if(_.errors)throw new Error(`Failed to delete broadcasts: ${(s=_.errors[0])==null?void 0:s.message}`)}if((t=e==null?void 0:e.workflows)!=null&&t.length){const _=await(await fetch(T,{method:"POST",headers:a,body:JSON.stringify({query:Ma,variables:{ids:e.workflows}})})).json();if((i=(r=_==null?void 0:_.errors)==null?void 0:r[0])!=null&&i.message)throw new Error(`Failed to delete workflows: ${(o=_.errors[0])==null?void 0:o.message}`)}if((c=e==null?void 0:e.scheduleMessages)!=null&&c.length){const _=await(await fetch(T,{method:"POST",headers:a,body:JSON.stringify({query:es,variables:{ids:e.scheduleMessages}})})).json();if((m=(l=_==null?void 0:_.errors)==null?void 0:l[0])!=null&&m.message)throw new Error(`Failed to delete schedule messages: ${(p=_.errors[0])==null?void 0:p.message}`)}chrome.tabs.query({url:"https://web.whatsapp.com/*"},g=>{g.length&&g[0].id&&chrome.tabs.sendMessage(g[0].id,{message:h.TEMPLATES.DEL_ASSOCIATED_ITEMS_RES,data:{message:"Associated Items Deleted Successfully!",template:e.template,broadcasts:e.broadcasts,workflows:e.workflows,scheduleMessages:e.scheduleMessages,templateId:e.templateId,type:"success"}})})}catch(g){console.error("Deletion error:",g),chrome.tabs.query({url:"https://web.whatsapp.com/*"},_=>{_.length&&_[0].id&&chrome.tabs.sendMessage(_[0].id,{message:h.TEMPLATES.DEL_ASSOCIATED_ITEMS_RES,data:{message:"Error deleting associated items",type:"error",templateId:e.templateId}})})}},ps=async e=>{var t,r,i;const a={"Content-Type":"application/json",Authorization:`Bearer ${await E("accessToken")}`},d={id:(t=e.data)==null?void 0:t.fileId},s={method:"POST",headers:a,body:JSON.stringify({query:fa,variables:d})};try{const o=await fetch(T,s),c=await(o==null?void 0:o.json());!o.ok||c!=null&&c.errors||((i=(r=c==null?void 0:c.data)==null?void 0:r.removeFile)==null?void 0:i.status)===403?chrome.tabs.query({url:"https://web.whatsapp.com/*"},l=>{var m,p,g,_,u;l!=null&&l.length&&((m=l[0])!=null&&m.id)&&chrome.tabs.sendMessage(l[0].id,{message:h.TEMPLATES.DEL_FILE_RES,data:{message:((g=(p=c==null?void 0:c.errors)==null?void 0:p[0])==null?void 0:g.message)||((u=(_=c==null?void 0:c.data)==null?void 0:_.removeFile)==null?void 0:u.message)||"Error deleting file",type:"error"}})}):chrome.tabs.query({url:"https://web.whatsapp.com/*"},l=>{var m,p,g,_;l!=null&&l.length&&((m=l[0])!=null&&m.id)&&chrome.tabs.sendMessage(l[0].id,{message:h.TEMPLATES.DEL_FILE_RES,data:{fileId:(g=(p=c==null?void 0:c.data)==null?void 0:p.removeFile)==null?void 0:g.id,currentTemplate:(_=e==null?void 0:e.data)==null?void 0:_.currentTemplate,message:"File Deleted Successfully!",type:"success"}})})}catch{chrome.tabs.query({url:"https://web.whatsapp.com/*"},c=>{var l;c!=null&&c.length&&((l=c[0])!=null&&l.id)&&chrome.tabs.sendMessage(c[0].id,{message:h.TEMPLATES.DEL_FILE_RES,data:{message:"Error deleting file",type:"error"}})})}},gs=async e=>{var s,t;const n=(s=e.data)==null?void 0:s.users,a=1e3,d=(t=e.data)==null?void 0:t.title;for(let r=0;r<(n==null?void 0:n.length);r+=a){const i=n.slice(r,r+a),o=Math.floor(r/a)+1,c=r+a>=n.length,l={...e,data:{...e.data,title:o===1?d:`${d} ${o}`,users:i,isLastBatch:c}};if(!await Ae(l))break}},Ae=async e=>{var a,d,s;const n=await E("accessToken");if(n){const t={title:(a=e.data)==null?void 0:a.title,users:(d=e.data)==null?void 0:d.users,type:(s=e.data)==null?void 0:s.type},r={method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${n}`},body:JSON.stringify({query:Je,variables:t})};try{const i=await fetch(T,r),o=await i.json();return!i.ok||o!=null&&o.errors?(chrome.tabs.query({url:"https://web.whatsapp.com/*"},c=>{var l,m;c!=null&&c.length&&c[0].id&&chrome.tabs.sendMessage(c[0].id,{message:h.AUDIENCE.ADD_RES,data:{message:((m=(l=o==null?void 0:o.errors)==null?void 0:l[0])==null?void 0:m.message)||"Error Creating Audience!",type:"error",isLastBatch:!1}})}),!1):(chrome.tabs.query({url:"https://web.whatsapp.com/*"},c=>{var l;c!=null&&c.length&&c[0].id&&chrome.tabs.sendMessage(c[0].id,{message:h.AUDIENCE.ADD_RES,data:{data:(l=o==null?void 0:o.data)==null?void 0:l.createAudience,message:"Audience Created Successfully!",type:"success",isLastBatch:e.data.isLastBatch}})}),!0)}catch(i){return chrome.tabs.query({url:"https://web.whatsapp.com/*"},o=>{var c;o!=null&&o.length&&o[0].id&&chrome.tabs.sendMessage(o[0].id,{message:h.AUDIENCE.ADD_RES,data:{message:((c=i==null?void 0:i.data)==null?void 0:c.message)||"Error Creating Audience!",type:"error",isLastBatch:!1}})}),!1}}else return chrome.tabs.query({url:"https://web.whatsapp.com/*"},t=>{t!=null&&t.length&&t[0].id&&chrome.tabs.sendMessage(t[0].id,{message:h.AUDIENCE.ADD_RES,data:{message:"User Not Authorised!",type:"error",isLastBatch:!1}})}),!1},hs=async e=>{var s,t;const n=(s=e.data)==null?void 0:s.users,a=1e3,d=(t=e.data)==null?void 0:t.title;for(let r=0;r<(n==null?void 0:n.length);r+=a){const i=n.slice(r,r+a),o=Math.floor(r/a)+1,c=r+a>=n.length,l={...e,data:{...e.data,title:o===1?d:`${d} ${o}`,users:i,isLastBatch:c}};let m=!1;if(r===0?m=await _s(l):m=await Ae(l),!m)break}},_s=async e=>{var s,t,r,i;const n=await E("accessToken"),a={id:(s=e.data)==null?void 0:s.id,title:(t=e.data)==null?void 0:t.title,users:(r=e.data)==null?void 0:r.users,type:(i=e.data)==null?void 0:i.type},d={method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${n}`},body:JSON.stringify({query:He,variables:a})};try{const o=await fetch(T,d),c=await o.json();return!o.ok||c!=null&&c.errors?(chrome.tabs.query({url:"https://web.whatsapp.com/*"},l=>{var m,p;l!=null&&l.length&&l[0].id&&chrome.tabs.sendMessage(l[0].id,{message:h.AUDIENCE.EDIT_RES,data:{message:((p=(m=c==null?void 0:c.errors)==null?void 0:m[0])==null?void 0:p.message)||"Error updating audience",type:"error",isLastBatch:!1}})}),!1):(chrome.tabs.query({url:"https://web.whatsapp.com/*"},l=>{var m;l!=null&&l.length&&l[0].id&&chrome.tabs.sendMessage(l[0].id,{message:h.AUDIENCE.EDIT_RES,data:{data:(m=c==null?void 0:c.data)==null?void 0:m.updateAudience,message:"Audience Updated Successfully!",type:"success",isLastBatch:e.data.isLastBatch}})}),!0)}catch(o){return chrome.tabs.query({url:"https://web.whatsapp.com/*"},c=>{var l;c!=null&&c.length&&c[0].id&&chrome.tabs.sendMessage(c[0].id,{message:h.AUDIENCE.EDIT_RES,data:{message:((l=o==null?void 0:o.data)==null?void 0:l.message)||"Error updating audience",type:"error",isLastBatch:!1}})}),!1}},ys=async e=>{var s,t;const n=await E("accessToken"),a={id:(s=e==null?void 0:e.data)==null?void 0:s.id,title:(t=e==null?void 0:e.data)==null?void 0:t.title},d={method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${n}`},body:JSON.stringify({query:Ke,variables:a})};try{const r=await fetch(T,d),i=await r.json();!r.ok||i!=null&&i.errors?chrome.tabs.query({url:"https://web.whatsapp.com/*"},o=>{var c,l;o!=null&&o.length&&o[0].id&&chrome.tabs.sendMessage(o[0].id,{message:h.AUDIENCE.EDIT_TITLE_RES,data:{message:((l=(c=i==null?void 0:i.errors)==null?void 0:c[0])==null?void 0:l.message)||"Error Updating Title!",type:"error"}})}):chrome.tabs.query({url:"https://web.whatsapp.com/*"},o=>{var c;o!=null&&o.length&&o[0].id&&chrome.tabs.sendMessage(o[0].id,{message:h.AUDIENCE.EDIT_TITLE_RES,data:{data:(c=i==null?void 0:i.data)==null?void 0:c.updateAudienceTitle,message:"Title Updated Successfully!",type:"success"}})})}catch(r){chrome.tabs.query({url:"https://web.whatsapp.com/*"},i=>{var o;i!=null&&i.length&&i[0].id&&chrome.tabs.sendMessage(i[0].id,{message:h.AUDIENCE.EDIT_TITLE_RES,data:{message:((o=r==null?void 0:r.data)==null?void 0:o.message)||"Error Updating Title!",type:"error"}})})}},fs=async e=>{const a={"Content-Type":"application/json",Authorization:`Bearer ${await E("accessToken")}`},d={id:e.id},s={method:"POST",headers:a,body:JSON.stringify({query:Ve,variables:d})};try{const t=await fetch(T,s),r=await t.json();!t.ok||r!=null&&r.errors?chrome.tabs.query({active:!0,currentWindow:!0},i=>{var o,c;i[0].id&&chrome.tabs.sendMessage(i[0].id,{message:h.AUDIENCE.DEL_RES,data:{message:((c=(o=r==null?void 0:r.errors)==null?void 0:o[0])==null?void 0:c.message)||"Error Deleting Audience!",id:e.id,type:"error"}})}):chrome.tabs.query({active:!0,currentWindow:!0},i=>{var o;i[0].id&&chrome.tabs.sendMessage(i[0].id,{message:h.AUDIENCE.DEL_RES,data:{data:(o=r==null?void 0:r.data)==null?void 0:o.removeAudience,id:e.id,message:"Audience Deleted Successfully!",type:"success"}})})}catch(t){chrome.tabs.query({active:!0,currentWindow:!0},r=>{var i;r[0].id&&chrome.tabs.sendMessage(r[0].id,{message:h.AUDIENCE.DEL_RES,data:{message:((i=t==null?void 0:t.data)==null?void 0:i.message)||"Error Deleting Audience!",id:e.id,type:"error"}})})}},us=async e=>new Promise((n,a)=>{(async()=>{var s;try{const t=await E("accessToken"),r={page:e.page,type:e.type},i=await fetch(T,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${t}`},body:JSON.stringify({query:Ye,variables:r})}),o=await i.json();if(o!=null&&o.errors){chrome.tabs.query({url:"https://web.whatsapp.com/*"},c=>{var l,m;c!=null&&c.length&&c[0].id&&chrome.tabs.sendMessage(c[0].id,{message:h.AUDIENCE.GET_ALL_RES,data:{message:((m=(l=o==null?void 0:o.errors)==null?void 0:l[0])==null?void 0:m.message)||"Error getting audience",type:"error"}})}),a(new Error(`HTTP error! Status: ${i.status}`));return}chrome.tabs.query({url:"https://web.whatsapp.com/*"},c=>{var l;c!=null&&c.length&&c[0].id&&chrome.tabs.sendMessage(c[0].id,{message:h.AUDIENCE.GET_ALL_RES,data:{data:(l=o==null?void 0:o.data)==null?void 0:l.getPaginatedAudiences,type:"success"}})}),n((s=o==null?void 0:o.data)==null?void 0:s.getPaginatedAudiences)}catch(t){chrome.tabs.query({url:"https://web.whatsapp.com/*"},r=>{r!=null&&r.length&&r[0].id&&chrome.tabs.sendMessage(r[0].id,{message:h.AUDIENCE.GET_ALL_RES,data:{message:"Error getting audience",type:"error"}})}),a(t)}})()}),Q=e=>{const{year:n,month:a,day:d,hour:s,minute:t,alarm_id:r}=e,i=new Date,c=new Date(n,a-1,d,s,t,0,0)-i;if(c<0)return;const l=c/(1e3*60);chrome.alarms.create(r,{delayInMinutes:l})},x=e=>{chrome.alarms.clear(e,n=>{console.log(n?`Alarm "${e}" successfully cleared!`:`Failed to clear alarm "${e}".`)})},Es=async e=>{var o,c,l,m,p,g,_,u,R,I,M,O,S;const n=await E("accessToken"),a=await E("userId"),d=(c=(o=e==null?void 0:e.data)==null?void 0:o.numbers)==null?void 0:c.filter(A=>[Ee.PENDING,Ee.FAILED].includes(A.status)),s={id:(l=e.data)==null?void 0:l.id,broadcast_report:(m=e.data)==null?void 0:m.numbers,time_elapsed:(g=(p=e==null?void 0:e.data)==null?void 0:p.time_elapsed)==null?void 0:g.toString()};let t=null,r=null;if((_=e==null?void 0:e.data)!=null&&_.is_change_alarm&&(d==null?void 0:d.length)>0&&((u=e==null?void 0:e.data)!=null&&u.start_time)){t=`${a}-${Date.now()}`;const A=new Date,[y,f]=e.data.start_time.split(":"),w=parseInt(y,10),$=parseInt(f,10),L=A.getHours(),b=A.getMinutes();(L>w||L===w&&b>=$)&&A.setDate(A.getDate()+1),A.setHours(w),A.setMinutes($),A.setSeconds(0),r=(R=A==null?void 0:A.toLocaleString("sv",{year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1}))==null?void 0:R.replace(",",""),s.alarm_id=t,s.scheduled_at=r,s.is_scheduled=!0}const i={method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${n}`},body:JSON.stringify({query:Xe,variables:s})};try{const A=await fetch(T,i),y=await A.json();if(!A.ok||y!=null&&y.errors)chrome.tabs.query({url:"https://web.whatsapp.com/*"},f=>{var w,$;f!=null&&f.length&&f[0].id&&chrome.tabs.sendMessage(f[0].id,{message:h.BROADCAST.EDIT_RES,data:{message:(($=(w=y==null?void 0:y.errors)==null?void 0:w[0])==null?void 0:$.message)||"Error Updating Broadcast!",type:"error"}})});else if(chrome.tabs.query({url:"https://web.whatsapp.com/*"},f=>{var w;f!=null&&f.length&&f[0].id&&chrome.tabs.sendMessage(f[0].id,{message:h.BROADCAST.EDIT_RES,data:{data:(w=y==null?void 0:y.data)==null?void 0:w.updateBroadcast,message:"Broadcast Updated Successfully!",type:"success"}})}),e!=null&&e.data&&((I=e==null?void 0:e.data)!=null&&I.is_change_alarm)&&(d==null?void 0:d.length)>0){const[f,w]=((M=r==null?void 0:r.split(" "))==null?void 0:M.map(String))??"",[$,L,b]=((O=f==null?void 0:f.split("-"))==null?void 0:O.map(Number))??[],[B,k]=((S=w==null?void 0:w.split(":"))==null?void 0:S.map(Number))??[];r&&t&&Q({year:$,month:L,day:b,hour:B,minute:k,alarm_id:t})}}catch{chrome.tabs.query({url:"https://web.whatsapp.com/*"},y=>{y!=null&&y.length&&y[0].id&&chrome.tabs.sendMessage(y[0].id,{message:h.BROADCAST.EDIT_RES,data:{message:"Error Updating Broadcast!",type:"error"}})})}},Ts=async e=>{var s,t,r,i,o,c;const n=await E("accessToken"),a={id:(s=e.data)==null?void 0:s.id,title:(t=e.data)==null?void 0:t.title,template:(i=(r=e==null?void 0:e.data)==null?void 0:r.template)!=null&&i.length?(c=(o=e==null?void 0:e.data)==null?void 0:o.template)==null?void 0:c.map(l=>l.id):[]},d={method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${n}`},body:JSON.stringify({query:Ze,variables:a})};try{const l=await fetch(T,d),m=await l.json();!l.ok||m!=null&&m.errors?chrome.tabs.query({url:"https://web.whatsapp.com/*"},p=>{var g,_;p!=null&&p.length&&p[0].id&&chrome.tabs.sendMessage(p[0].id,{message:h.BROADCAST.EDIT_TITLE_RES,data:{message:((_=(g=m==null?void 0:m.errors)==null?void 0:g[0])==null?void 0:_.message)||"Error updating title",type:"error"}})}):chrome.tabs.query({url:"https://web.whatsapp.com/*"},p=>{var g,_;p!=null&&p.length&&p[0].id&&chrome.tabs.sendMessage(p[0].id,{message:h.BROADCAST.EDIT_TITLE_RES,data:{data:(g=m==null?void 0:m.data)==null?void 0:g.updateBroadcastTitle,message:"Title Updated Successfully!",template:(_=e==null?void 0:e.data)==null?void 0:_.template,type:"success"}})})}catch{chrome.tabs.query({url:"https://web.whatsapp.com/*"},m=>{m!=null&&m.length&&m[0].id&&chrome.tabs.sendMessage(m[0].id,{message:h.BROADCAST.EDIT_TITLE_RES,data:{message:"Error updating title!",type:"error"}})})}},As=async e=>{var t,r,i;const a={"Content-Type":"application/json",Authorization:`Bearer ${await E("accessToken")}`},d={id:(t=e.data)==null?void 0:t.id},s={method:"POST",headers:a,body:JSON.stringify({query:qe,variables:d})};try{const o=await fetch(T,s),c=await o.json();!o.ok||c!=null&&c.errors?chrome.tabs.query({url:"https://web.whatsapp.com/*"},l=>{var m,p,g;l!=null&&l.length&&l[0].id&&chrome.tabs.sendMessage(l[0].id,{message:h.BROADCAST.DEL_RES,data:{message:((p=(m=c==null?void 0:c.errors)==null?void 0:m[0])==null?void 0:p.message)||"Error Deleting Broadcast!",id:(g=e==null?void 0:e.data)==null?void 0:g.currBroadcastId,type:"error"}})}):((r=e==null?void 0:e.data)!=null&&r.alarmId&&x((i=e==null?void 0:e.data)==null?void 0:i.alarmId),chrome.tabs.query({url:"https://web.whatsapp.com/*"},l=>{var m,p,g,_;l!=null&&l.length&&l[0].id&&chrome.tabs.sendMessage(l[0].id,{message:h.BROADCAST.DEL_RES,data:{id:(p=(m=c==null?void 0:c.data)==null?void 0:m.removeBroadcast)==null?void 0:p.id,currBroadcastId:((g=e==null?void 0:e.data)==null?void 0:g.currBroadcastId)||null,message:"Broadcast Deleted Successfully!",template:(_=e==null?void 0:e.data)==null?void 0:_.template,type:"success"}})}))}catch{chrome.tabs.query({url:"https://web.whatsapp.com/*"},c=>{var l;c!=null&&c.length&&c[0].id&&chrome.tabs.sendMessage(c[0].id,{message:h.BROADCAST.DEL_RES,data:{message:"Error Deleting Broadcast!",id:(l=e==null?void 0:e.data)==null?void 0:l.currBroadcastId,type:"error"}})})}},ws=async e=>{var r,i,o,c;const a={"Content-Type":"application/json",Authorization:`Bearer ${await E("accessToken")}`},s={ids:(i=(r=e.data)==null?void 0:r.broadcasts)==null?void 0:i.map(l=>l.id)},t={method:"POST",headers:a,body:JSON.stringify({query:ye,variables:s})};try{const l=await fetch(T,t),m=await l.json();!l.ok||m!=null&&m.errors?chrome.tabs.query({url:"https://web.whatsapp.com/*"},p=>{var g,_;p!=null&&p.length&&p[0].id&&chrome.tabs.sendMessage(p[0].id,{message:h.BROADCAST.DEL_MULTIPLE_RES,data:{message:((_=(g=m==null?void 0:m.errors)==null?void 0:g[0])==null?void 0:_.message)||"Error Deleting Broadcasts!",type:"error"}})}):((o=e==null?void 0:e.data)!=null&&o.broadcasts&&Array.isArray((c=e==null?void 0:e.data)==null?void 0:c.broadcasts)&&e.data.broadcasts.forEach(p=>{p.alarmId&&x(p.alarmId)}),chrome.tabs.query({url:"https://web.whatsapp.com/*"},p=>{var g;p!=null&&p.length&&p[0].id&&chrome.tabs.sendMessage(p[0].id,{message:h.BROADCAST.DEL_MULTIPLE_RES,data:{ids:(g=e==null?void 0:e.data)==null?void 0:g.broadcasts,message:"Broadcasts Deleted Successfully!",type:"success"}})}))}catch{chrome.tabs.query({url:"https://web.whatsapp.com/*"},m=>{m!=null&&m.length&&m[0].id&&chrome.tabs.sendMessage(m[0].id,{message:h.BROADCAST.DEL_MULTIPLE_RES,data:{message:"Error Deleting Broadcasts!",type:"error"}})})}},Ss=async e=>{const a={method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${await E("accessToken")}`},body:JSON.stringify({query:aa,variables:{id:e}})};try{const d=await fetch(T,a),s=await d.json();!d.ok||s!=null&&s.errors?chrome.tabs.query({url:"https://web.whatsapp.com/*"},t=>{var r,i;t!=null&&t.length&&t[0].id&&chrome.tabs.sendMessage(t[0].id,{message:h.BROADCAST.GET_BY_ID_RES,data:{message:((i=(r=s==null?void 0:s.errors)==null?void 0:r[0])==null?void 0:i.message)||"Error getting broadcast",type:"error"}})}):chrome.tabs.query({url:"https://web.whatsapp.com/*"},t=>{var r;t!=null&&t.length&&t[0].id&&chrome.tabs.sendMessage(t[0].id,{message:h.BROADCAST.GET_BY_ID_RES,data:{data:(r=s==null?void 0:s.data)==null?void 0:r.getBroadcastDetailById,type:"success"}})})}catch{}},Rs=async e=>new Promise((n,a)=>{(async()=>{var r;const t={method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${await E("accessToken")}`},body:JSON.stringify({query:ea,variables:{page:e||1}})};try{const i=await fetch(T,t),o=await i.json();o!=null&&o.errors?(chrome.tabs.query({url:"https://web.whatsapp.com/*"},c=>{var l,m;c!=null&&c.length&&c[0].id&&chrome.tabs.sendMessage(c[0].id,{message:h.BROADCAST.GET_ALL_RES,data:{message:((m=(l=o==null?void 0:o.errors)==null?void 0:l[0])==null?void 0:m.message)||"Error getting broadcast",type:"error"}})}),a(new Error(`HTTP error! Status: ${i.status}`))):(chrome.tabs.query({url:"https://web.whatsapp.com/*"},c=>{var l;c!=null&&c.length&&c[0].id&&chrome.tabs.sendMessage(c[0].id,{message:h.BROADCAST.GET_ALL_RES,data:{data:(l=o==null?void 0:o.data)==null?void 0:l.getPaginatedBroadcasts,type:"success"}})}),n((r=o==null?void 0:o.data)==null?void 0:r.getPaginatedBroadcasts))}catch(i){chrome.tabs.query({url:"https://web.whatsapp.com/*"},o=>{o!=null&&o.length&&o[0].id&&chrome.tabs.sendMessage(o[0].id,{message:h.BROADCAST.GET_ALL_RES,data:{message:"Error getting broadcasts",type:"error"}})}),a(i)}})()}),Is=async e=>{var i,o,c;const n=await E("accessToken"),a=e==null?void 0:e.workFlow,d=e.setting,s=a==null?void 0:a.enhancement,t={title:a==null?void 0:a.title,template:(i=a==null?void 0:a.template)!=null&&i.length?(o=a==null?void 0:a.template)==null?void 0:o.map(l=>l.id):[],prompt:(a==null?void 0:a.prompt)||null,is_send_message:(s==null?void 0:s.is_send_message)||!1,is_gpt_reply:(s==null?void 0:s.is_gpt_reply)||!1,is_chat_open:(s==null?void 0:s.is_chat_open)||!1,is_typing:(s==null?void 0:s.is_typing)||!1,is_add_label:(s==null?void 0:s.is_add_label)||!1,is_remove_label:(s==null?void 0:s.is_remove_label)||!1,is_add_smart_label:(s==null?void 0:s.is_add_smart_label)||!1,is_remove_smart_label:(s==null?void 0:s.is_remove_smart_label)||!1,is_add_group:(s==null?void 0:s.is_add_group)||!1,is_remove_group:(s==null?void 0:s.is_remove_group)||!1,is_block:(s==null?void 0:s.is_block)||!1,is_new_chat:(s==null?void 0:s.is_new_chat)||!1,is_archive:(s==null?void 0:s.is_archive)||!1,is_delete:(s==null?void 0:s.is_delete)||!1,is_mute:(s==null?void 0:s.is_mute)||!1,is_reply:(s==null?void 0:s.is_reply)||!1,mute_time:(s==null?void 0:s.mute_time)||null,delay_min_time:s!=null&&s.is_delay?(s==null?void 0:s.delay_min_time)||"5":null,delay_max_time:s!=null&&s.is_delay?(s==null?void 0:s.delay_max_time)||"10":null,is_delay:(s==null?void 0:s.is_delay)||!1,is_new_template:((c=s==null?void 0:s.is_new_template)==null?void 0:c.id)||null,add_label_ids:(s==null?void 0:s.add_label_ids)||[],remove_label_ids:(s==null?void 0:s.remove_label_ids)||[],add_smart_label_ids:(s==null?void 0:s.add_smart_label_ids)||[],remove_smart_label_ids:(s==null?void 0:s.remove_smart_label_ids)||[],add_group_ids:(s==null?void 0:s.add_group_ids)||[],remove_group_ids:(s==null?void 0:s.remove_group_ids)||[],is_chat:(s==null?void 0:s.is_chat)||!1,is_group:(s==null?void 0:s.is_group)||!1,is_only_new_chat:(s==null?void 0:s.is_only_new_chat)||!1,is_only_old_chat:(s==null?void 0:s.is_only_old_chat)||!1,is_match_keyword:(d==null?void 0:d.is_match_keyword)||!1,is_contain_keyword:(d==null?void 0:d.is_contain_keyword)||!1,is_pause:(d==null?void 0:d.is_pause)||!1,keywords_array:(d==null?void 0:d.keywords_array)||[]},r={method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${n}`},body:JSON.stringify({query:Aa,variables:t})};try{const l=await fetch(T,r),m=await l.json();!l.ok||m!=null&&m.errors?chrome.tabs.query({url:"https://web.whatsapp.com/*"},p=>{var g,_,u;p!=null&&p.length&&((g=p[0])!=null&&g.id)&&chrome.tabs.sendMessage(p[0].id,{message:h.WORKFLOWS.ADD_RES,data:{message:((u=(_=m==null?void 0:m.errors)==null?void 0:_[0])==null?void 0:u.message)||"Error Adding Workflow!",type:"error"}})}):chrome.tabs.query({url:"https://web.whatsapp.com/*"},p=>{var g,_;p!=null&&p.length&&((g=p[0])!=null&&g.id)&&chrome.tabs.sendMessage(p[0].id,{message:h.WORKFLOWS.ADD_RES,data:{data:(_=m==null?void 0:m.data)==null?void 0:_.createWorkFlow,message:"Workflow Added Successfully!",type:"success"}})})}catch(l){chrome.tabs.query({url:"https://web.whatsapp.com/*"},m=>{var p,g;m!=null&&m.length&&((p=m[0])!=null&&p.id)&&chrome.tabs.sendMessage(m[0].id,{message:h.WORKFLOWS.ADD_RES,data:{message:((g=l==null?void 0:l.data)==null?void 0:g.message)||"Error Adding Workflow!",type:"error"}})})}},$s=async e=>{var i,o,c;const n=await E("accessToken"),a=e==null?void 0:e.workFlow,d=e.setting,s=a==null?void 0:a.enhancement,t={id:a==null?void 0:a.id,title:a==null?void 0:a.title,template:(i=a==null?void 0:a.template)!=null&&i.length?(o=a==null?void 0:a.template)==null?void 0:o.map(l=>l.id):[],prompt:(a==null?void 0:a.prompt)||null,is_send_message:(s==null?void 0:s.is_send_message)||!1,is_gpt_reply:(s==null?void 0:s.is_gpt_reply)||!1,is_chat_open:(s==null?void 0:s.is_chat_open)||!1,is_typing:(s==null?void 0:s.is_typing)||!1,is_add_label:(s==null?void 0:s.is_add_label)||!1,is_remove_label:(s==null?void 0:s.is_remove_label)||!1,is_add_smart_label:(s==null?void 0:s.is_add_smart_label)||!1,is_remove_smart_label:(s==null?void 0:s.is_remove_smart_label)||!1,is_add_group:(s==null?void 0:s.is_add_group)||!1,is_remove_group:(s==null?void 0:s.is_remove_group)||!1,is_block:(s==null?void 0:s.is_block)||!1,is_new_chat:(s==null?void 0:s.is_new_chat)||!1,is_archive:(s==null?void 0:s.is_archive)||!1,is_delete:(s==null?void 0:s.is_delete)||!1,is_mute:(s==null?void 0:s.is_mute)||!1,is_reply:(s==null?void 0:s.is_reply)||!1,mute_time:(s==null?void 0:s.mute_time)||null,delay_min_time:s!=null&&s.delay_min_time||s!=null&&s.is_delay?"5":null,delay_max_time:s!=null&&s.delay_max_time||s!=null&&s.is_delay?"10":null,is_delay:(s==null?void 0:s.is_delay)||!1,is_new_template:((c=s==null?void 0:s.is_new_template)==null?void 0:c.id)||null,add_label_ids:(s==null?void 0:s.add_label_ids)||[],remove_label_ids:(s==null?void 0:s.remove_label_ids)||[],add_group_ids:(s==null?void 0:s.add_group_ids)||[],remove_group_ids:(s==null?void 0:s.remove_group_ids)||[],add_smart_label_ids:(s==null?void 0:s.add_smart_label_ids)||[],remove_smart_label_ids:(s==null?void 0:s.remove_smart_label_ids)||[],is_chat:(s==null?void 0:s.is_chat)||!1,is_group:(s==null?void 0:s.is_group)||!1,is_only_new_chat:(s==null?void 0:s.is_only_new_chat)||!1,is_only_old_chat:(s==null?void 0:s.is_only_old_chat)||!1,is_match_keyword:(d==null?void 0:d.is_match_keyword)||!1,is_contain_keyword:(d==null?void 0:d.is_contain_keyword)||!1,is_pause:(d==null?void 0:d.is_pause)||!1,keywords_array:(d==null?void 0:d.keywords_array)||[]},r={method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${n}`},body:JSON.stringify({query:wa,variables:t})};try{const l=await fetch(T,r),m=await l.json();!l.ok||m!=null&&m.errors?chrome.tabs.query({url:"https://web.whatsapp.com/*"},p=>{var g,_,u;p!=null&&p.length&&((g=p[0])!=null&&g.id)&&chrome.tabs.sendMessage(p[0].id,{message:h.WORKFLOWS.EDIT_RES,data:{message:((u=(_=m==null?void 0:m.errors)==null?void 0:_[0])==null?void 0:u.message)||"Error Updating Workflow!",type:"error"}})}):chrome.tabs.query({url:"https://web.whatsapp.com/*"},p=>{var g,_;p!=null&&p.length&&((g=p[0])!=null&&g.id)&&chrome.tabs.sendMessage(p[0].id,{message:h.WORKFLOWS.EDIT_RES,data:{data:(_=m==null?void 0:m.data)==null?void 0:_.updateWorkFlow,message:"Workflow Updated Successfully!",type:"success"}})})}catch(l){chrome.tabs.query({url:"https://web.whatsapp.com/*"},m=>{var p,g;m!=null&&m.length&&((p=m[0])!=null&&p.id)&&chrome.tabs.sendMessage(m[0].id,{message:h.WORKFLOWS.EDIT_RES,data:{message:((g=l==null?void 0:l.data)==null?void 0:g.message)||"Error Updating Workflow!",type:"error"}})})}},ks=async e=>{var s,t,r,i,o,c;const n=await E("accessToken"),a={id:(s=e==null?void 0:e.data)==null?void 0:s.id,title:(t=e==null?void 0:e.data)==null?void 0:t.title,template:(i=(r=e==null?void 0:e.data)==null?void 0:r.template)!=null&&i.length?(c=(o=e==null?void 0:e.data)==null?void 0:o.template)==null?void 0:c.map(l=>l.id):[]},d={method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${n}`},body:JSON.stringify({query:Ra,variables:a})};try{const l=await fetch(T,d),m=await l.json();!l.ok||m!=null&&m.errors?chrome.tabs.query({url:"https://web.whatsapp.com/*"},p=>{var g,_,u;p!=null&&p.length&&((g=p[0])!=null&&g.id)&&chrome.tabs.sendMessage(p[0].id,{message:h.WORKFLOWS.EDIT_TITLE_RES,data:{message:((u=(_=m==null?void 0:m.errors)==null?void 0:_[0])==null?void 0:u.message)||"Error Updating Title!",type:"error"}})}):chrome.tabs.query({url:"https://web.whatsapp.com/*"},p=>{var g,_,u;p!=null&&p.length&&((g=p[0])!=null&&g.id)&&chrome.tabs.sendMessage(p[0].id,{message:h.WORKFLOWS.EDIT_TITLE_RES,data:{data:(_=m==null?void 0:m.data)==null?void 0:_.updateWorkFlowTitle,message:"Title Updated Successfully!",template:(u=e==null?void 0:e.data)==null?void 0:u.template,type:"success"}})})}catch(l){chrome.tabs.query({url:"https://web.whatsapp.com/*"},m=>{var p,g;m!=null&&m.length&&((p=m[0])!=null&&p.id)&&chrome.tabs.sendMessage(m[0].id,{message:h.WORKFLOWS.EDIT_TITLE_RES,data:{message:((g=l==null?void 0:l.data)==null?void 0:g.message)||"Error Updating Title!",type:"error"}})})}},Ms=async e=>{var t;const a={"Content-Type":"application/json",Authorization:`Bearer ${await E("accessToken")}`},d={id:(t=e.data)==null?void 0:t.id},s={method:"POST",headers:a,body:JSON.stringify({query:Ia,variables:d})};try{const r=await fetch(T,s),i=await r.json();!r.ok||i!=null&&i.errors?chrome.tabs.query({url:"https://web.whatsapp.com/*"},o=>{var c,l,m,p;o!=null&&o.length&&((c=o[0])!=null&&c.id)&&chrome.tabs.sendMessage(o[0].id,{message:h.WORKFLOWS.DEL_RES,data:{id:e.id,selectedId:(l=e.data)==null?void 0:l.selectedId,message:((p=(m=i==null?void 0:i.errors)==null?void 0:m[0])==null?void 0:p.message)||"Error Deleting Workflow!",type:"error"}})}):chrome.tabs.query({url:"https://web.whatsapp.com/*"},o=>{var c,l,m,p;o!=null&&o.length&&((c=o[0])!=null&&c.id)&&chrome.tabs.sendMessage(o[0].id,{message:h.WORKFLOWS.DEL_RES,data:{data:(l=i==null?void 0:i.data)==null?void 0:l.removeWorkFlow,selectedId:(m=e.data)==null?void 0:m.selectedId,message:"Workflow Deleted Successfully!",template:(p=e.data)==null?void 0:p.template,type:"success"}})})}catch(r){chrome.tabs.query({url:"https://web.whatsapp.com/*"},i=>{var o,c,l;i!=null&&i.length&&((o=i[0])!=null&&o.id)&&chrome.tabs.sendMessage(i[0].id,{message:h.WORKFLOWS.DEL_RES,data:{id:e.id,selectedId:(c=e.data)==null?void 0:c.selectedId,message:((l=r==null?void 0:r.data)==null?void 0:l.message)||"Error Deleting Workflow!",type:"error"}})})}},Os=async()=>new Promise((e,n)=>{(async()=>{const d=await E("userId"),s=await E("accessToken");if(d)try{const t=await fetch(T,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${s}`},body:JSON.stringify({query:Sa,variables:{userId:d}})}),r=await t.json();(!t.ok||r!=null&&r.errors)&&(chrome.tabs.query({url:"https://web.whatsapp.com/*"},i=>{var o,c,l;i!=null&&i.length&&((o=i[0])!=null&&o.id)&&chrome.tabs.sendMessage(i[0].id,{message:h.WORKFLOWS.GET_ALL_RES,data:{message:((l=(c=r==null?void 0:r.errors)==null?void 0:c[0])==null?void 0:l.message)||"Error Getting Workflows!",type:"error"}})}),n(new Error(`HTTP error! Status: ${t.status}`))),setTimeout(()=>{chrome.tabs.query({url:"https://web.whatsapp.com/*"},function(i){var o,c,l;i!=null&&i.length&&((o=i[0])!=null&&o.id)&&chrome.tabs.sendMessage((c=i[0])==null?void 0:c.id,{message:h.WORKFLOWS.GET_ALL_RES,data:{data:(l=r==null?void 0:r.data)==null?void 0:l.workFlows,type:"success"}}),e(r==null?void 0:r.data)})},1e3)}catch(t){chrome.tabs.query({url:"https://web.whatsapp.com/*"},r=>{var i;r!=null&&r.length&&((i=r[0])!=null&&i.id)&&chrome.tabs.sendMessage(r[0].id,{message:h.WORKFLOWS.GET_ALL_RES,data:{message:"Error Getting Workflows!",type:"error"}})}),n(t)}})()}),Ls=async e=>{try{const n=await E("accessToken"),a={id:e},d={method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${n}`},body:JSON.stringify({query:$a,variables:a})};try{const s=await fetch(T,d),t=await s.json();!s.ok||t!=null&&t.errors?chrome.tabs.query({url:"https://web.whatsapp.com/*"},r=>{var i,o,c;r!=null&&r.length&&((i=r[0])!=null&&i.id)&&chrome.tabs.sendMessage(r[0].id,{message:h.WORKFLOWS.INCREMENT_WORKFLOW_COUNT_RES,data:{message:((c=(o=t==null?void 0:t.errors)==null?void 0:o[0])==null?void 0:c.message)||"Error Updating Workflow Count!",type:"error"}})}):chrome.tabs.query({url:"https://web.whatsapp.com/*"},r=>{var i,o;r!=null&&r.length&&((i=r[0])!=null&&i.id)&&chrome.tabs.sendMessage(r[0].id,{message:h.WORKFLOWS.INCREMENT_WORKFLOW_COUNT_RES,data:{data:(o=t==null?void 0:t.data)==null?void 0:o.incrementWorkflowCount,message:"Workflow Count Updated Successfully!",type:"success"}})})}catch(s){chrome.tabs.query({url:"https://web.whatsapp.com/*"},t=>{var r,i;t!=null&&t.length&&((r=t[0])!=null&&r.id)&&chrome.tabs.sendMessage(t[0].id,{message:h.WORKFLOWS.INCREMENT_WORKFLOW_COUNT_RES,data:{message:((i=s==null?void 0:s.data)==null?void 0:i.message)||"Error Updating Workflow Count!",type:"error"}})})}}catch(n){chrome.tabs.query({url:"https://web.whatsapp.com/*"},a=>{var d,s;a!=null&&a.length&&((d=a[0])!=null&&d.id)&&chrome.tabs.sendMessage(a[0].id,{message:h.WORKFLOWS.INCREMENT_WORKFLOW_COUNT_RES,data:{message:((s=n==null?void 0:n.data)==null?void 0:s.message)||"Error Updating Workflow Count!",type:"error"}})})}},Ds=async e=>{var n,a;try{const d=await E("accessToken"),s={input:{workflowId:(n=e==null?void 0:e.data)==null?void 0:n.workflowId,timeFrame:(a=e==null?void 0:e.data)==null?void 0:a.timeFrame}},t={method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${d}`},body:JSON.stringify({query:ka,variables:s})};try{const r=await fetch(T,t),i=await r.json();!r.ok||i!=null&&i.errors?chrome.tabs.query({url:"https://web.whatsapp.com/*"},o=>{var c,l,m;o!=null&&o.length&&((c=o[0])!=null&&c.id)&&chrome.tabs.sendMessage(o[0].id,{message:h.WORKFLOWS.GET_WORKFLOW_STATS_RES,data:{message:((m=(l=i==null?void 0:i.errors)==null?void 0:l[0])==null?void 0:m.message)||"Error Getting Workflow Stats!",type:"error"}})}):chrome.tabs.query({url:"https://web.whatsapp.com/*"},o=>{var c,l;o!=null&&o.length&&((c=o[0])!=null&&c.id)&&chrome.tabs.sendMessage(o[0].id,{message:h.WORKFLOWS.GET_WORKFLOW_STATS_RES,data:{data:(l=i==null?void 0:i.data)==null?void 0:l.getWorkflowStats,message:"Workflow Stats Fetched Successfully!",type:"success"}})})}catch(r){chrome.tabs.query({url:"https://web.whatsapp.com/*"},i=>{var o,c;i!=null&&i.length&&((o=i[0])!=null&&o.id)&&chrome.tabs.sendMessage(i[0].id,{message:h.WORKFLOWS.GET_WORKFLOW_STATS_RES,data:{message:((c=r==null?void 0:r.data)==null?void 0:c.message)||"Error Getting Workflow Stats!",type:"error"}})})}}catch(d){chrome.tabs.query({url:"https://web.whatsapp.com/*"},s=>{var t,r;s!=null&&s.length&&((t=s[0])!=null&&t.id)&&chrome.tabs.sendMessage(s[0].id,{message:h.WORKFLOWS.GET_WORKFLOW_STATS_RES,data:{message:((r=d==null?void 0:d.data)==null?void 0:r.message)||"Error Getting Workflow Stats!",type:"error"}})})}},vs=async e=>{var a,d,s;const n=await E("accessToken");if(n){const t={labelName:(a=e.data)==null?void 0:a.title,emoji:((d=e.data)==null?void 0:d.emoji)||null,isVisible:((s=e.data)==null?void 0:s.isVisible)!==!1},r={method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${n}`},body:JSON.stringify({query:Ca,variables:t})};try{const i=await fetch(T,r),o=await i.json();!i.ok||o!=null&&o.errors?chrome.tabs.query({url:"https://web.whatsapp.com/*"},c=>{var l,m;c!=null&&c.length&&c[0].id&&chrome.tabs.sendMessage(c[0].id,{message:h.SMART_INBOX.ADD_RES,data:{message:((m=(l=o==null?void 0:o.errors)==null?void 0:l[0])==null?void 0:m.message)||"Error Creating Label!",type:"error"}})}):chrome.tabs.query({url:"https://web.whatsapp.com/*"},c=>{var l;c!=null&&c.length&&c[0].id&&chrome.tabs.sendMessage(c[0].id,{message:h.SMART_INBOX.ADD_RES,data:{data:(l=o==null?void 0:o.data)==null?void 0:l.createSmartInboxLabel,message:"Label Created Successfully!",type:"success"}})})}catch(i){chrome.tabs.query({url:"https://web.whatsapp.com/*"},o=>{var c;o!=null&&o.length&&o[0].id&&chrome.tabs.sendMessage(o[0].id,{message:h.SMART_INBOX.ADD_RES,data:{message:((c=i==null?void 0:i.data)==null?void 0:c.message)||"Error Creating Label!",type:"error"}})})}}else chrome.tabs.query({url:"https://web.whatsapp.com/*"},t=>{t!=null&&t.length&&t[0].id&&chrome.tabs.sendMessage(t[0].id,{message:h.SMART_INBOX.ADD_RES,data:{message:"User Not Authorised!",type:"error"}})})},Cs=async e=>{var d,s;const n=await E("accessToken"),a=await E("userId");if(n){const t={labelId:(d=e.data)==null?void 0:d.labelId,chatIds:(s=e.data)==null?void 0:s.chatIds},r={method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${n}`},body:JSON.stringify({query:ba,variables:t})};try{const i=await fetch(T,r),o=await i.json();!i.ok||o!=null&&o.errors?chrome.tabs.query({url:"https://web.whatsapp.com/*"},c=>{var l,m;c!=null&&c.length&&c[0].id&&chrome.tabs.sendMessage(c[0].id,{message:h.SMART_INBOX.EDIT_RES,data:{message:((m=(l=o==null?void 0:o.errors)==null?void 0:l[0])==null?void 0:m.message)||"Error Updating Chat Label!",type:"error"}})}):chrome.tabs.query({url:"https://web.whatsapp.com/*"},c=>{var l,m,p,g,_,u,R,I;if(c!=null&&c.length&&c[0].id&&(chrome.tabs.sendMessage(c[0].id,{message:h.SMART_INBOX.EDIT_RES,data:{data:(l=o==null?void 0:o.data)==null?void 0:l.createSmartInboxChatWithLabels,snoozeTime:((m=e.data)==null?void 0:m.dateTime)||null,message:"Chat Linked Successfully!",type:"success"}}),(p=e.data)!=null&&p.dateTime)){const M=`snooze-${a}-${(g=e.data)==null?void 0:g.chatIds[0]}-${Date.now()}`;we((R=(u=(_=o==null?void 0:o.data)==null?void 0:_.createSmartInboxChatWithLabels[0])==null?void 0:u.chat)==null?void 0:R.id,(I=e.data)==null?void 0:I.dateTime,M)}})}catch(i){chrome.tabs.query({url:"https://web.whatsapp.com/*"},o=>{var c;o!=null&&o.length&&o[0].id&&chrome.tabs.sendMessage(o[0].id,{message:h.SMART_INBOX.EDIT_RES,data:{message:((c=i==null?void 0:i.data)==null?void 0:c.message)||"Error Updating Chat Label!",type:"error"}})})}}else chrome.tabs.query({url:"https://web.whatsapp.com/*"},t=>{t!=null&&t.length&&t[0].id&&chrome.tabs.sendMessage(t[0].id,{message:h.SMART_INBOX.EDIT_RES,data:{message:"User Not Authorised!",type:"error"}})})},bs=async(e,n,a)=>{var d,s;if(a){const t={id:e,snoozeTime:n},r={method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${a}`},body:JSON.stringify({query:ue,variables:t})};try{const o=await(await fetch(T,r)).json();return(s=(d=o==null?void 0:o.data)==null?void 0:d.updateSnoozeAndAlarm)==null?void 0:s.alarmId}catch{return null}}},we=async(e,n,a)=>{const d=await E("accessToken"),s=await E("userId"),t=a||`snooze-${s}-${e}-${Date.now()}`;let r=null;if(d){a||(r=await bs(e,n,d));const i={id:e,snoozeTime:n,alarmId:t},o={method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${d}`},body:JSON.stringify({query:ue,variables:i})};try{const c=await fetch(T,o),l=await c.json();a||(!c.ok||l!=null&&l.errors?chrome.tabs.query({url:"https://web.whatsapp.com/*"},I=>{var M,O;I!=null&&I.length&&I[0].id&&chrome.tabs.sendMessage(I[0].id,{message:h.SMART_INBOX.UPDATE_ALARM_AND_TIME_RES,data:{message:((O=(M=l==null?void 0:l.errors)==null?void 0:M[0])==null?void 0:O.message)||"Error Updating Time!",type:"error"}})}):chrome.tabs.query({url:"https://web.whatsapp.com/*"},I=>{var M;I!=null&&I.length&&I[0].id&&chrome.tabs.sendMessage(I[0].id,{message:h.SMART_INBOX.UPDATE_ALARM_AND_TIME_RES,data:{data:(M=l==null?void 0:l.data)==null?void 0:M.updateSnoozeAndAlarm,message:"Time Updated Successfully!",type:"success"}})})),r&&x(r);const m=new Date(n),p=m.getFullYear(),g=m.getMonth()+1,_=m.getDate(),u=m.getHours(),R=m.getMinutes();m&&t&&Q({year:p,month:g,day:_,hour:u,minute:R,alarm_id:t})}catch(c){a||chrome.tabs.query({url:"https://web.whatsapp.com/*"},l=>{var m;l!=null&&l.length&&l[0].id&&chrome.tabs.sendMessage(l[0].id,{message:h.SMART_INBOX.UPDATE_ALARM_AND_TIME_RES,data:{message:((m=c==null?void 0:c.data)==null?void 0:m.message)||"Error Updating Time!",type:"error"}})})}}},Bs=async e=>{var s,t,r,i;const n=await E("accessToken"),a={id:(s=e==null?void 0:e.data)==null?void 0:s.id,labelName:(t=e==null?void 0:e.data)==null?void 0:t.labelName,emoji:(r=e==null?void 0:e.data)==null?void 0:r.emoji,isVisible:(i=e==null?void 0:e.data)==null?void 0:i.isVisible},d={method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${n}`},body:JSON.stringify({query:Ba,variables:a})};try{const o=await fetch(T,d),c=await o.json();!o.ok||c!=null&&c.errors?chrome.tabs.query({url:"https://web.whatsapp.com/*"},l=>{var m,p;l!=null&&l.length&&l[0].id&&chrome.tabs.sendMessage(l[0].id,{message:h.SMART_INBOX.EDIT_TITLE_RES,data:{message:((p=(m=c==null?void 0:c.errors)==null?void 0:m[0])==null?void 0:p.message)||"Error Updating Label!",type:"error"}})}):chrome.tabs.query({url:"https://web.whatsapp.com/*"},l=>{var m;l!=null&&l.length&&l[0].id&&chrome.tabs.sendMessage(l[0].id,{message:h.SMART_INBOX.EDIT_TITLE_RES,data:{data:(m=c==null?void 0:c.data)==null?void 0:m.updateSmartInboxLabel,message:"Label Updated Successfully!",type:"success"}})})}catch(o){chrome.tabs.query({url:"https://web.whatsapp.com/*"},c=>{var l;c!=null&&c.length&&c[0].id&&chrome.tabs.sendMessage(c[0].id,{message:h.SMART_INBOX.EDIT_TITLE_RES,data:{message:((l=o==null?void 0:o.data)==null?void 0:l.message)||"Error Updating Label!",type:"error"}})})}},Se=async e=>{const a={"Content-Type":"application/json",Authorization:`Bearer ${await E("accessToken")}`},d={id:e.id},s={method:"POST",headers:a,body:JSON.stringify({query:Na,variables:d})};try{const t=await fetch(T,s),r=await t.json();!t.ok||r!=null&&r.errors?chrome.tabs.query({url:"https://web.whatsapp.com/*"},i=>{var o,c;i!=null&&i.length&&i[0].id&&chrome.tabs.sendMessage(i[0].id,{message:h.SMART_INBOX.DEL_RES,data:{message:((c=(o=r==null?void 0:r.errors)==null?void 0:o[0])==null?void 0:c.message)||"Error Deleting Label!",id:e.id,type:"error"}})}):chrome.tabs.query({url:"https://web.whatsapp.com/*"},i=>{var o;i!=null&&i.length&&i[0].id&&chrome.tabs.sendMessage(i[0].id,{message:h.SMART_INBOX.DEL_RES,data:{data:(o=r==null?void 0:r.data)==null?void 0:o.removeSmartInboxLabel,message:"Label Deleted Successfully!",type:"success"}})})}catch(t){chrome.tabs.query({url:"https://web.whatsapp.com/*"},r=>{var i;r!=null&&r.length&&r[0].id&&chrome.tabs.sendMessage(r[0].id,{message:h.SMART_INBOX.DEL_RES,data:{message:((i=t==null?void 0:t.data)==null?void 0:i.message)||"Error Deleting Label!",id:e.id,type:"error"}})})}},Re=async e=>{var t,r,i,o,c;const a={"Content-Type":"application/json",Authorization:`Bearer ${await E("accessToken")}`},d={chatId:(t=e.data)==null?void 0:t.chatId,labelId:(r=e.data)==null?void 0:r.labelId},s={method:"POST",headers:a,body:JSON.stringify({query:Pa,variables:d})};try{const l=await fetch(T,s),m=await l.json();!l.ok||m!=null&&m.errors?chrome.tabs.query({url:"https://web.whatsapp.com/*"},p=>{var g,_;p!=null&&p.length&&p[0].id&&chrome.tabs.sendMessage(p[0].id,{message:h.SMART_INBOX.REMOVE_CHAT_FROM_LABEL_RES,data:{message:((_=(g=m==null?void 0:m.errors)==null?void 0:g[0])==null?void 0:_.message)||"Error Removing Chat!",id:e.id,type:"error"}})}):(chrome.tabs.query({url:"https://web.whatsapp.com/*"},p=>{var g,_,u;p!=null&&p.length&&p[0].id&&chrome.tabs.sendMessage(p[0].id,{message:h.SMART_INBOX.REMOVE_CHAT_FROM_LABEL_RES,data:{data:{chatId:(g=e.data)==null?void 0:g.chatId,labelId:(_=e.data)==null?void 0:_.labelId,currentChatId:(u=e.data)==null?void 0:u.currentChatId},message:"Chat Removed Successfully!",type:"success"}})}),(i=e.data)!=null&&i.isSnooze&&x((c=(o=m==null?void 0:m.data)==null?void 0:o.removeLabelFromChat)==null?void 0:c.alarmId))}catch(l){chrome.tabs.query({url:"https://web.whatsapp.com/*"},m=>{var p;m!=null&&m.length&&m[0].id&&chrome.tabs.sendMessage(m[0].id,{message:h.SMART_INBOX.REMOVE_CHAT_FROM_LABEL_RES,data:{message:((p=l==null?void 0:l.data)==null?void 0:p.message)||"Error Removing Chat!",id:e.id,type:"error"}})})}},Ns=async()=>new Promise((e,n)=>{(async()=>{try{const d=await E("accessToken"),s=await fetch(T,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${d}`},body:JSON.stringify({query:Ua})}),t=await s.json();if(t!=null&&t.errors){chrome.tabs.query({url:"https://web.whatsapp.com/*"},i=>{var o,c;i!=null&&i.length&&i[0].id&&chrome.tabs.sendMessage(i[0].id,{message:h.SMART_INBOX.GET_ALL_RES,data:{message:((c=(o=t==null?void 0:t.errors)==null?void 0:o[0])==null?void 0:c.message)||"Error getting audience",type:"error"}})}),n(new Error(`HTTP error! Status: ${s.status}`));return}const r=await Promise.all(t.data.smartInboxLabels.map(async i=>{const o=await Us(i==null?void 0:i.id);return{...i,chatIds:o||[]}}));chrome.tabs.query({url:"https://web.whatsapp.com/*"},i=>{i!=null&&i.length&&i[0].id&&chrome.tabs.sendMessage(i[0].id,{message:h.SMART_INBOX.GET_ALL_RES,data:{data:r,type:"success"}})}),e(r)}catch(d){chrome.tabs.query({url:"https://web.whatsapp.com/*"},s=>{s!=null&&s.length&&s[0].id&&chrome.tabs.sendMessage(s[0].id,{message:h.SMART_INBOX.GET_ALL_RES,data:{message:"Error getting labels",type:"error"}})}),n(d)}})()}),Ps=async()=>new Promise((e,n)=>{(async()=>{try{const d=await E("accessToken"),s=await fetch(T,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${d}`},body:JSON.stringify({query:xa})}),t=await s.json();if(t!=null&&t.errors){chrome.tabs.query({url:"https://web.whatsapp.com/*"},r=>{var i,o;r!=null&&r.length&&r[0].id&&chrome.tabs.sendMessage(r[0].id,{message:h.SMART_INBOX.GET_ALL_CHATS_WITH_LABELS_RES,data:{message:((o=(i=t==null?void 0:t.errors)==null?void 0:i[0])==null?void 0:o.message)||"Error getting audience",type:"error"}})}),n(new Error(`HTTP error! Status: ${s.status}`));return}}catch(d){chrome.tabs.query({url:"https://web.whatsapp.com/*"},s=>{s!=null&&s.length&&s[0].id&&chrome.tabs.sendMessage(s[0].id,{message:h.SMART_INBOX.GET_ALL_CHATS_WITH_LABELS_RES,data:{message:"Error getting audience",type:"error"}})}),n(d)}})()}),Us=async e=>{var a,d,s;const n=await E("accessToken");try{const t=await fetch(T,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${n}`},body:JSON.stringify({query:ja,variables:{labelId:e}})}),r=await(t==null?void 0:t.json());return r!=null&&r.errors?((d=(a=r==null?void 0:r.errors)==null?void 0:a[0])==null?void 0:d.message)||"Error Getting Label!":(s=r==null?void 0:r.data)==null?void 0:s.chatsByLabel}catch{return"Error Getting Label!"}},xs=async e=>{var d,s,t,r,i,o;const n=await E("accessToken"),a=await E("userId");if(n){const c={title:e==null?void 0:e.title,description:e==null?void 0:e.description,chatId:e==null?void 0:e.chatId,alarmId:`reminder-${a}-${e==null?void 0:e.chatId}-${Date.now()}`,remainderTime:e==null?void 0:e.remainderTime,isUpcoming:e==null?void 0:e.isUpcoming,isRead:e==null?void 0:e.isRead},l={method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${n}`},body:JSON.stringify({query:Ga,variables:c})};try{const m=await fetch(T,l),p=await m.json();if(!m.ok||p!=null&&p.errors)chrome.tabs.query({url:"https://web.whatsapp.com/*"},g=>{var _,u;g!=null&&g.length&&g[0].id&&chrome.tabs.sendMessage(g[0].id,{message:h.REMINDER.ADD_RES,data:{message:((u=(_=p==null?void 0:p.errors)==null?void 0:_[0])==null?void 0:u.message)||"Error Creating Reminder!",type:"error"}})});else{chrome.tabs.query({url:"https://web.whatsapp.com/*"},S=>{var A,y;S!=null&&S.length&&S[0].id&&chrome.tabs.sendMessage(S[0].id,{message:h.REMINDER.ADD_RES,data:{data:(y=(A=p==null?void 0:p.data)==null?void 0:A.createChatRemainder)==null?void 0:y.data,message:"Reminder Created Successfully!",type:"success"}})});const g=new Date((t=(s=(d=p==null?void 0:p.data)==null?void 0:d.createChatRemainder)==null?void 0:s.data)==null?void 0:t.remainderTime),_=g.getFullYear(),u=g.getMonth()+1,R=g.getDate(),I=g.getHours(),M=g.getMinutes(),O=(o=(i=(r=p==null?void 0:p.data)==null?void 0:r.createChatRemainder)==null?void 0:i.data)==null?void 0:o.alarmId;g&&O&&Q({year:_,month:u,day:R,hour:I,minute:M,alarm_id:O})}}catch(m){chrome.tabs.query({url:"https://web.whatsapp.com/*"},p=>{var g;p!=null&&p.length&&p[0].id&&chrome.tabs.sendMessage(p[0].id,{message:h.REMINDER.ADD_RES,data:{message:((g=m==null?void 0:m.data)==null?void 0:g.message)||"Error Creating Reminder!",type:"error"}})})}}else chrome.tabs.query({url:"https://web.whatsapp.com/*"},c=>{c!=null&&c.length&&c[0].id&&chrome.tabs.sendMessage(c[0].id,{message:h.REMINDER.ADD_RES,data:{message:"User Not Authorised!",type:"error"}})})},Ie=async e=>{var d,s,t,r,i,o,c,l,m,p,g,_,u,R,I;const n=await E("accessToken"),a=await E("userId");if(n){const M={id:(d=e.data)==null?void 0:d.id,title:(s=e.data)==null?void 0:s.title,description:(t=e.data)==null?void 0:t.description,alarmId:(r=e.data)!=null&&r.alarmId?`reminder-${a}-${(i=e==null?void 0:e.data)==null?void 0:i.chatId}-${Date.now()}`:null,remainderTime:(o=e.data)==null?void 0:o.remainderTime,isUpcoming:(c=e.data)==null?void 0:c.isUpcoming},O={method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${n}`},body:JSON.stringify({query:Wa,variables:M})};try{const S=await fetch(T,O),A=await S.json();if(!S.ok||A!=null&&A.errors)chrome.tabs.query({url:"https://web.whatsapp.com/*"},y=>{var f,w,$;y!=null&&y.length&&y[0].id&&chrome.tabs.sendMessage(y[0].id,{message:h.REMINDER.EDIT_RES,data:{message:((w=(f=A==null?void 0:A.errors)==null?void 0:f[0])==null?void 0:w.message)||"Error Updating Reminder!",id:($=e.data)==null?void 0:$.id,type:"error"}})});else{chrome.tabs.query({url:"https://web.whatsapp.com/*"},k=>{var N,v,j,W,P,H,Oe;k!=null&&k.length&&k[0].id&&chrome.tabs.sendMessage(k[0].id,{message:h.REMINDER.EDIT_RES,data:{data:(v=(N=A==null?void 0:A.data)==null?void 0:N.updateChatRemainder)==null?void 0:v.data,isEdit:!0,id:(j=e.data)==null?void 0:j.id,message:(W=e.data)!=null&&W.isFromAlarm?`You have reminder with chat ${(Oe=(H=(P=A==null?void 0:A.data)==null?void 0:P.updateChatRemainder)==null?void 0:H.data)==null?void 0:Oe.chatId.slice(0,-5)}`:"Reminder Updated Successfully!",type:"success"}})}),(l=e.data)!=null&&l.alarmId&&x((m=e.data)==null?void 0:m.alarmId);const y=new Date((_=(g=(p=A==null?void 0:A.data)==null?void 0:p.updateChatRemainder)==null?void 0:g.data)==null?void 0:_.remainderTime),f=y.getFullYear(),w=y.getMonth()+1,$=y.getDate(),L=y.getHours(),b=y.getMinutes(),B=(I=(R=(u=A==null?void 0:A.data)==null?void 0:u.updateChatRemainder)==null?void 0:R.data)==null?void 0:I.alarmId;y&&B&&Q({year:f,month:w,day:$,hour:L,minute:b,alarm_id:B})}}catch(S){chrome.tabs.query({url:"https://web.whatsapp.com/*"},A=>{var y,f;A!=null&&A.length&&A[0].id&&chrome.tabs.sendMessage(A[0].id,{message:h.REMINDER.EDIT_RES,data:{message:((y=S==null?void 0:S.data)==null?void 0:y.message)||"Error Updating Reminder!",id:(f=e.data)==null?void 0:f.id,type:"error"}})})}}else chrome.tabs.query({url:"https://web.whatsapp.com/*"},M=>{var O;M!=null&&M.length&&M[0].id&&chrome.tabs.sendMessage(M[0].id,{message:h.REMINDER.EDIT_RES,data:{message:"User Not Authorised!",id:(O=e.data)==null?void 0:O.id,type:"error"}})})},js=async e=>{const n=await E("accessToken"),a={id:e==null?void 0:e.id},d={method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${n}`},body:JSON.stringify({query:Qa,variables:a})};try{const s=await fetch(T,d),t=await s.json();!s.ok||t!=null&&t.errors?chrome.tabs.query({url:"https://web.whatsapp.com/*"},r=>{var i,o;r!=null&&r.length&&r[0].id&&chrome.tabs.sendMessage(r[0].id,{message:h.REMINDER.EDIT_RES,data:{message:((o=(i=t==null?void 0:t.errors)==null?void 0:i[0])==null?void 0:o.message)||"Error Marking as Read!",id:e.id,type:"error"}})}):chrome.tabs.query({url:"https://web.whatsapp.com/*"},r=>{var i,o;r!=null&&r.length&&r[0].id&&chrome.tabs.sendMessage(r[0].id,{message:h.REMINDER.EDIT_RES,data:{data:(o=(i=t==null?void 0:t.data)==null?void 0:i.markChatRemainderAsRead)==null?void 0:o.data,isMarkedRead:!0,id:e.id,message:"Marked as Read Successfully!",type:"success"}})})}catch(s){chrome.tabs.query({url:"https://web.whatsapp.com/*"},t=>{var r;t!=null&&t.length&&t[0].id&&chrome.tabs.sendMessage(t[0].id,{message:h.REMINDER.EDIT_RES,data:{message:((r=s==null?void 0:s.data)==null?void 0:r.message)||"Error Marking as Read!",id:e.id,type:"error"}})})}},Gs=async e=>{const n=await E("accessToken"),a={id:e==null?void 0:e.id},d={method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${n}`},body:JSON.stringify({query:za,variables:a})};try{const s=await fetch(T,d),t=await s.json();!s.ok||t!=null&&t.errors?chrome.tabs.query({url:"https://web.whatsapp.com/*"},r=>{var i,o;r!=null&&r.length&&r[0].id&&chrome.tabs.sendMessage(r[0].id,{message:h.REMINDER.EDIT_RES,data:{message:((o=(i=t==null?void 0:t.errors)==null?void 0:i[0])==null?void 0:o.message)||"Error Marking as Unread!",id:e.id,type:"error"}})}):chrome.tabs.query({url:"https://web.whatsapp.com/*"},r=>{var i,o;r!=null&&r.length&&r[0].id&&chrome.tabs.sendMessage(r[0].id,{message:h.REMINDER.EDIT_RES,data:{data:(o=(i=t==null?void 0:t.data)==null?void 0:i.markChatRemainderAsUnread)==null?void 0:o.data,id:e.id,isMarkedUnread:!0,message:"Marked as Unread Successfully!",type:"success"}})})}catch(s){chrome.tabs.query({url:"https://web.whatsapp.com/*"},t=>{var r;t!=null&&t.length&&t[0].id&&chrome.tabs.sendMessage(t[0].id,{message:h.REMINDER.EDIT_RES,data:{message:((r=s==null?void 0:s.data)==null?void 0:r.message)||"Error Marking as Unread!",id:e.id,type:"error"}})})}},Ws=async e=>{const a={"Content-Type":"application/json",Authorization:`Bearer ${await E("accessToken")}`},d={id:e.id},s={method:"POST",headers:a,body:JSON.stringify({query:Fa,variables:d})};try{const t=await fetch(T,s),r=await t.json();!t.ok||r!=null&&r.errors?chrome.tabs.query({url:"https://web.whatsapp.com/*"},i=>{var o,c;i!=null&&i.length&&i[0].id&&chrome.tabs.sendMessage(i[0].id,{message:h.REMINDER.DEL_RES,data:{message:((c=(o=r==null?void 0:r.errors)==null?void 0:o[0])==null?void 0:c.message)||"Error Deleting Reminder!",id:e.id,type:"error"}})}):chrome.tabs.query({url:"https://web.whatsapp.com/*"},i=>{var o,c,l,m,p,g,_,u;i!=null&&i.length&&i[0].id&&chrome.tabs.sendMessage(i[0].id,{message:h.REMINDER.DEL_RES,data:{data:(c=(o=r==null?void 0:r.data)==null?void 0:o.removeChatRemainder)==null?void 0:c.data,id:e.id,message:"Reminder Deleted Successfully!",type:"success"}}),(p=(m=(l=r==null?void 0:r.data)==null?void 0:l.removeChatRemainder)==null?void 0:m.data)!=null&&p.alarmId&&x((u=(_=(g=r==null?void 0:r.data)==null?void 0:g.removeChatRemainder)==null?void 0:_.data)==null?void 0:u.alarmId)})}catch(t){chrome.tabs.query({url:"https://web.whatsapp.com/*"},r=>{var i;r!=null&&r.length&&r[0].id&&chrome.tabs.sendMessage(r[0].id,{message:h.REMINDER.DEL_RES,data:{message:((i=t==null?void 0:t.data)==null?void 0:i.message)||"Error Deleting Reminder!",id:e.id,type:"error"}})})}},Fs=async()=>{const a={method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${await E("accessToken")}`},body:JSON.stringify({query:Ja})};try{const d=await fetch(T,a),s=await d.json();(!d.ok||s!=null&&s.errors)&&console.error("error",s)}catch(d){console.error("error",d)}},Qs=async()=>new Promise((e,n)=>{(async()=>{var d,s;try{const t=await E("accessToken"),r=await fetch(T,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${t}`},body:JSON.stringify({query:Ha})}),i=await r.json();if(i!=null&&i.errors){chrome.tabs.query({url:"https://web.whatsapp.com/*"},o=>{var c,l;o!=null&&o.length&&o[0].id&&chrome.tabs.sendMessage(o[0].id,{message:h.REMINDER.GET_ALL_RES,data:{message:((l=(c=i==null?void 0:i.errors)==null?void 0:c[0])==null?void 0:l.message)||"Error getting upcoming reminders",type:"error"}})}),n(new Error(`HTTP error! Status: ${r.status}`));return}chrome.tabs.query({url:"https://web.whatsapp.com/*"},o=>{var c,l;o!=null&&o.length&&o[0].id&&chrome.tabs.sendMessage(o[0].id,{message:h.REMINDER.GET_ALL_RES,data:{data:(l=(c=i==null?void 0:i.data)==null?void 0:c.findAllChatRemainders)==null?void 0:l.data,type:"success"}})}),e((s=(d=i==null?void 0:i.data)==null?void 0:d.findAllChatRemainders)==null?void 0:s.data)}catch(t){chrome.tabs.query({url:"https://web.whatsapp.com/*"},r=>{r!=null&&r.length&&r[0].id&&chrome.tabs.sendMessage(r[0].id,{message:h.REMINDER.GET_ALL_RES,data:{message:"Error getting upcoming reminders",type:"error"}})}),n(t)}})()}),zs=async e=>{var d,s,t,r,i,o;const n=await E("accessToken"),a=await E("userId");if(n){const c={chatId:e==null?void 0:e.chatId,message:e==null?void 0:e.message,scheduleTime:e==null?void 0:e.scheduleTime,alarmId:`schedule-${a}-${e==null?void 0:e.chatId}-${Date.now()}`,templateIds:(e==null?void 0:e.template_ids)||[],is_archived:(e==null?void 0:e.is_archived)||!1,delete_chat:(e==null?void 0:e.is_deleted)||!1,block_chat:(e==null?void 0:e.is_blocked)||!1,label_chat:(e==null?void 0:e.is_labeled)||!1,is_add_smart_label:(e==null?void 0:e.is_add_smart_label)||!1,is_remove_smart_label:(e==null?void 0:e.is_remove_smart_label)||!1,label_ids:(e==null?void 0:e.label_ids)||[],add_smart_label_ids:(e==null?void 0:e.add_smart_label_ids)||[],remove_smart_label_ids:(e==null?void 0:e.remove_smart_label_ids)||[]},l={method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${n}`},body:JSON.stringify({query:Ka,variables:c})};try{const m=await fetch(T,l),p=await m.json();if(!m.ok||p!=null&&p.errors)chrome.tabs.query({url:"https://web.whatsapp.com/*"},g=>{var _,u;g!=null&&g.length&&g[0].id&&chrome.tabs.sendMessage(g[0].id,{message:h.SCHEDULE.ADD_RES,data:{message:((u=(_=p==null?void 0:p.errors)==null?void 0:_[0])==null?void 0:u.message)||"Error Creating Schedule Message!",type:"error"}})});else{chrome.tabs.query({url:"https://web.whatsapp.com/*"},S=>{var A,y;S!=null&&S.length&&S[0].id&&chrome.tabs.sendMessage(S[0].id,{message:h.SCHEDULE.ADD_RES,data:{data:(y=(A=p==null?void 0:p.data)==null?void 0:A.createScheduleMessage)==null?void 0:y.data,message:"Schedule Message Created Successfully!",type:"success"}})});const g=new Date((t=(s=(d=p==null?void 0:p.data)==null?void 0:d.createScheduleMessage)==null?void 0:s.data)==null?void 0:t.scheduleTime),_=g.getFullYear(),u=g.getMonth()+1,R=g.getDate(),I=g.getHours(),M=g.getMinutes(),O=(o=(i=(r=p==null?void 0:p.data)==null?void 0:r.createScheduleMessage)==null?void 0:i.data)==null?void 0:o.alarmId;g&&O&&Q({year:_,month:u,day:R,hour:I,minute:M,alarm_id:O})}}catch(m){chrome.tabs.query({url:"https://web.whatsapp.com/*"},p=>{var g;p!=null&&p.length&&p[0].id&&chrome.tabs.sendMessage(p[0].id,{message:h.SCHEDULE.ADD_RES,data:{message:((g=m==null?void 0:m.data)==null?void 0:g.message)||"Error Creating Schedule Message!",type:"error"}})})}}else chrome.tabs.query({url:"https://web.whatsapp.com/*"},c=>{c!=null&&c.length&&c[0].id&&chrome.tabs.sendMessage(c[0].id,{message:h.SCHEDULE.ADD_RES,data:{message:"User Not Authorised!",type:"error"}})})},Js=async e=>{var d,s,t,r,i,o;const n=await E("accessToken"),a=await E("userId");if(n){const c={id:e==null?void 0:e.id,message:e==null?void 0:e.message,scheduleTime:e==null?void 0:e.scheduleTime,alarmId:e!=null&&e.alarmId?`schedule-${a}-${e==null?void 0:e.chatId}-${Date.now()}`:null,templateIds:(e==null?void 0:e.template_ids)||[],is_archived:(e==null?void 0:e.is_archived)||!1,delete_chat:(e==null?void 0:e.is_deleted)||!1,block_chat:(e==null?void 0:e.is_blocked)||!1,label_chat:(e==null?void 0:e.is_labeled)||!1,is_add_smart_label:(e==null?void 0:e.is_add_smart_label)||!1,is_remove_smart_label:(e==null?void 0:e.is_remove_smart_label)||!1,label_ids:(e==null?void 0:e.label_ids)||[],add_smart_label_ids:(e==null?void 0:e.add_smart_label_ids)||[],remove_smart_label_ids:(e==null?void 0:e.remove_smart_label_ids)||[]},l={method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${n}`},body:JSON.stringify({query:Va,variables:c})};try{const m=await fetch(T,l),p=await m.json();if(!m.ok||p!=null&&p.errors)chrome.tabs.query({url:"https://web.whatsapp.com/*"},g=>{var _,u,R;g!=null&&g.length&&g[0].id&&chrome.tabs.sendMessage(g[0].id,{message:h.SCHEDULE.EDIT_RES,data:{message:((u=(_=p==null?void 0:p.errors)==null?void 0:_[0])==null?void 0:u.message)||"Error Updating Schedule Message!",id:(R=e.data)==null?void 0:R.id,type:"error"}})});else{chrome.tabs.query({url:"https://web.whatsapp.com/*"},S=>{var A,y;S!=null&&S.length&&S[0].id&&chrome.tabs.sendMessage(S[0].id,{message:h.SCHEDULE.EDIT_RES,data:{data:(y=(A=p==null?void 0:p.data)==null?void 0:A.updateScheduleMessage)==null?void 0:y.data,isEdit:!0,id:e==null?void 0:e.id,message:"Schedule Message Updated Successfully!",type:"success"}})}),e!=null&&e.alarmId&&x(e==null?void 0:e.alarmId);const g=new Date((t=(s=(d=p==null?void 0:p.data)==null?void 0:d.updateScheduleMessage)==null?void 0:s.data)==null?void 0:t.scheduleTime),_=g.getFullYear(),u=g.getMonth()+1,R=g.getDate(),I=g.getHours(),M=g.getMinutes(),O=(o=(i=(r=p==null?void 0:p.data)==null?void 0:r.updateScheduleMessage)==null?void 0:i.data)==null?void 0:o.alarmId;g&&O&&Q({year:_,month:u,day:R,hour:I,minute:M,alarm_id:O})}}catch(m){chrome.tabs.query({url:"https://web.whatsapp.com/*"},p=>{var g,_;p!=null&&p.length&&p[0].id&&chrome.tabs.sendMessage(p[0].id,{message:h.SCHEDULE.EDIT_RES,data:{message:((g=m==null?void 0:m.data)==null?void 0:g.message)||"Error Updating Schedule Message!",id:(_=e.data)==null?void 0:_.id,type:"error"}})})}}else chrome.tabs.query({url:"https://web.whatsapp.com/*"},c=>{var l;c!=null&&c.length&&c[0].id&&chrome.tabs.sendMessage(c[0].id,{message:h.SCHEDULE.EDIT_RES,data:{message:"User Not Authorised!",id:(l=e.data)==null?void 0:l.id,type:"error"}})})},Hs=async e=>{const n=await E("accessToken"),a={id:e==null?void 0:e.id},d={method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${n}`},body:JSON.stringify({query:Xa,variables:a})};try{const s=await fetch(T,d),t=await s.json();!s.ok||t!=null&&t.errors?chrome.tabs.query({url:"https://web.whatsapp.com/*"},r=>{var i,o;r!=null&&r.length&&r[0].id&&chrome.tabs.sendMessage(r[0].id,{message:h.SCHEDULE.REMOVE_ALL_MESSAGES_BY_CHAT_ID_RES,data:{message:((o=(i=t==null?void 0:t.errors)==null?void 0:i[0])==null?void 0:o.message)||"Error Removing All Messages!",id:e.id,type:"error"}})}):chrome.tabs.query({url:"https://web.whatsapp.com/*"},r=>{var i,o;r!=null&&r.length&&r[0].id&&chrome.tabs.sendMessage(r[0].id,{message:h.SCHEDULE.REMOVE_ALL_MESSAGES_BY_CHAT_ID_RES,data:{data:(o=(i=t==null?void 0:t.data)==null?void 0:i.removeAllScheduleMessagesByChatId)==null?void 0:o.data,id:e.id,isMarkedUnread:!0,message:"All Messages Removed Successfully!",type:"success"}})})}catch(s){chrome.tabs.query({url:"https://web.whatsapp.com/*"},t=>{var r;t!=null&&t.length&&t[0].id&&chrome.tabs.sendMessage(t[0].id,{message:h.SCHEDULE.REMOVE_ALL_MESSAGES_BY_CHAT_ID_RES,data:{message:((r=s==null?void 0:s.data)==null?void 0:r.message)||"Error Removing All Messages!",id:e.id,type:"error"}})})}},$e=async e=>{const a={"Content-Type":"application/json",Authorization:`Bearer ${await E("accessToken")}`},d={id:e.id},s={method:"POST",headers:a,body:JSON.stringify({query:Ya,variables:d})};try{const t=await fetch(T,s),r=await t.json();!t.ok||r!=null&&r.errors?chrome.tabs.query({url:"https://web.whatsapp.com/*"},i=>{var o,c;i!=null&&i.length&&i[0].id&&chrome.tabs.sendMessage(i[0].id,{message:h.SCHEDULE.DEL_RES,data:{message:((c=(o=r==null?void 0:r.errors)==null?void 0:o[0])==null?void 0:c.message)||"Error Deleting Schedule Message!",id:e.id,isAlarmTrigger:e==null?void 0:e.isAlarmTrigger,type:"error"}})}):chrome.tabs.query({url:"https://web.whatsapp.com/*"},i=>{var o,c,l,m,p,g,_,u;i!=null&&i.length&&i[0].id&&chrome.tabs.sendMessage(i[0].id,{message:h.SCHEDULE.DEL_RES,data:{data:(c=(o=r==null?void 0:r.data)==null?void 0:o.removeScheduleMessage)==null?void 0:c.data,id:e.id,isAlarmTrigger:e==null?void 0:e.isAlarmTrigger,message:"Schedule Message Deleted Successfully!",type:"success"}}),(p=(m=(l=r==null?void 0:r.data)==null?void 0:l.removeScheduleMessage)==null?void 0:m.data)!=null&&p.alarmId&&!(e!=null&&e.isAlarmTrigger)&&x((u=(_=(g=r==null?void 0:r.data)==null?void 0:g.removeScheduleMessage)==null?void 0:_.data)==null?void 0:u.alarmId)})}catch(t){chrome.tabs.query({url:"https://web.whatsapp.com/*"},r=>{var i;r!=null&&r.length&&r[0].id&&chrome.tabs.sendMessage(r[0].id,{message:h.SCHEDULE.DEL_RES,data:{message:((i=t==null?void 0:t.data)==null?void 0:i.message)||"Error Deleting Schedule Message!",id:e.id,isAlarmTrigger:e==null?void 0:e.isAlarmTrigger,type:"error"}})})}},Ks=async e=>new Promise((n,a)=>{(async()=>{var s,t;try{const r=await E("accessToken"),i=await fetch(T,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${r}`},body:JSON.stringify({query:qa,variables:{chatId:e.chatId}})}),o=await i.json();if(o!=null&&o.errors){chrome.tabs.query({url:"https://web.whatsapp.com/*"},c=>{var l,m;c!=null&&c.length&&c[0].id&&chrome.tabs.sendMessage(c[0].id,{message:h.SCHEDULE.GET_ALL_RES,data:{message:((m=(l=o==null?void 0:o.errors)==null?void 0:l[0])==null?void 0:m.message)||"Error getting upcoming schedule messages",type:"error"}})}),a(new Error(`HTTP error! Status: ${i.status}`));return}chrome.tabs.query({url:"https://web.whatsapp.com/*"},c=>{var l,m;c!=null&&c.length&&c[0].id&&chrome.tabs.sendMessage(c[0].id,{message:h.SCHEDULE.GET_ALL_RES,data:{data:(m=(l=o==null?void 0:o.data)==null?void 0:l.findScheduleMessagesByChatId)==null?void 0:m.data,chatId:e.chatId,type:"success"}})}),n((t=(s=o==null?void 0:o.data)==null?void 0:s.findScheduleMessagesByChatId)==null?void 0:t.data)}catch(r){chrome.tabs.query({url:"https://web.whatsapp.com/*"},i=>{i!=null&&i.length&&i[0].id&&chrome.tabs.sendMessage(i[0].id,{message:h.SCHEDULE.GET_ALL_RES,data:{message:"Error getting schedule messages!",type:"error"}})}),a(r)}})()}),Vs=async e=>{const a={method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${await E("accessToken")}`},body:JSON.stringify({query:Oa,variables:{alarm_id:e}})};try{const d=await fetch(T,a),s=await d.json();!d.ok||s!=null&&s.errors?chrome.tabs.query({url:"https://web.whatsapp.com/*"},t=>{var r,i;t!=null&&t.length&&t[0].id&&chrome.tabs.sendMessage(t[0].id,{message:"get-alarm-by-id",data:((i=(r=s==null?void 0:s.errors)==null?void 0:r[0])==null?void 0:i.message)||"Error getting broadcast",type:"error"})}):chrome.tabs.query({url:"https://web.whatsapp.com/*"},t=>{var r;t!=null&&t.length&&t[0].id&&chrome.tabs.sendMessage(t[0].id,{message:"get-alarm-by-id",data:(r=s==null?void 0:s.data)==null?void 0:r.findBroadcastByAlarmId,type:"success"})})}catch{}},Ys=async e=>{var d;const a={method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${await E("accessToken")}`},body:JSON.stringify({query:La,variables:{alarmId:e}})};try{const s=await fetch(T,a),t=await s.json();if(!s.ok||t!=null&&t.errors)return;{const r=(d=t==null?void 0:t.data)==null?void 0:d.smartInboxChatByAlarmId;Re({data:{chatId:r==null?void 0:r.id,labelId:r==null?void 0:r.labelId,currentChatId:r==null?void 0:r.chatId}})}}catch{}},Xs=async e=>{var d,s;const a={method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${await E("accessToken")}`},body:JSON.stringify({query:Da,variables:{alarmId:e}})};try{const t=await fetch(T,a),r=await t.json();if(!t.ok||r!=null&&r.errors)return;{const i=(d=r==null?void 0:r.data)==null?void 0:d.findChatRemainderByAlarmId;Ie({data:{id:(s=i==null?void 0:i.data)==null?void 0:s.id,alarmId:null,isUpcoming:!1,isFromAlarm:!0}})}}catch{}},Zs=async e=>{var d,s,t;const a={method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${await E("accessToken")}`},body:JSON.stringify({query:Za,variables:{alarmId:e}})};try{const r=await fetch(T,a),i=await r.json();if(!r.ok||i!=null&&i.errors)return;$e({id:(t=(s=(d=i==null?void 0:i.data)==null?void 0:d.findScheduleMessageByAlarmId)==null?void 0:s.data)==null?void 0:t.id,isAlarmTrigger:!0})}catch{}},D=(e,n,a)=>{chrome.tabs.query({url:"https://web.whatsapp.com/*"},d=>{d!=null&&d.length&&d[0].id&&chrome.tabs.sendMessage(d[0].id,{message:e,data:n,type:a})})},qs=async e=>{if(!e){D("airtable-token-validation-res",{error:"Access token is not provided"},"error");return}try{const n=await fetch(`${F}/meta/bases`,{method:"GET",headers:{Authorization:`Bearer ${e}`,"Content-Type":"application/json"}}),a=await n.json();if(n.ok){chrome.storage.local.set({airtableToken:e,airtableBases:JSON.stringify(a.bases)},()=>{});const d=await or(e);if(!d.success){D("airtable-token-validation-res",{error:d.error},"error");return}D("airtable-token-validation-res",{response:"Airtable token validated and saved successfully",bases:a.bases,accessToken:e},"success")}else D("airtable-token-validation-res",{error:"Invalid token"},"error")}catch(n){D("airtable-token-validation-res",{error:n.message},"error")}},er=async e=>{var a;const n=await ir("airtable");if(!n){D("airtable-tables-res",{error:"Missing Airtable token"},"error");return}try{const d=await fetch(`${F}/meta/bases/${e==null?void 0:e.id}/tables`,{method:"GET",headers:{Authorization:`Bearer ${n}`,"Content-Type":"application/json"}}),s=await d.json();d.ok?(chrome.storage.local.get(["airtableBaseId"],t=>{const r=JSON.parse((t==null?void 0:t.airtableBaseId)||"{}");r!=null&&r.id&&r.id!==(e==null?void 0:e.id)&&chrome.storage.local.remove(["airtableTableId","airtableColumns"],()=>{})}),chrome.storage.local.set({airtableBaseId:JSON.stringify(e),airtableTables:JSON.stringify(s.tables)},()=>{}),D("airtable-tables-res",{response:"Base ID stored successfully",tables:s.tables,baseId:e},"success")):D("airtable-tables-res",{error:((a=s.error)==null?void 0:a.message)||"Failed to fetch tables"},"error")}catch(d){D("airtable-tables-res",{error:d.message},"error")}},ar=async(e,n)=>{chrome.storage.local.set({airtableTableId:JSON.stringify(e),airtableColumns:JSON.stringify(n)},()=>{D("airtable-table-set-res",{response:"Table ID stored successfully",tableId:e,columns:n},"success")})},sr=async e=>{chrome.storage.local.get(["airtableToken","airtableBaseId","airtableTableId"],async n=>{var s,t,r;if(!(n!=null&&n.airtableToken)||!(n!=null&&n.airtableBaseId)||!(n!=null&&n.airtableTableId)){D("airtable-record-creation-res",{error:"Missing Airtable configuration"},"error");return}const a=JSON.parse(n.airtableBaseId),d=JSON.parse(n.airtableTableId);try{const o=await(await fetch(`${F}/${a.id}/${d.id}?filterByFormula={phone}="${e.phone}"`,{headers:{Authorization:`Bearer ${n.airtableToken}`,"Content-Type":"application/json"}})).json();let c;if(((s=o.records)==null?void 0:s.length)>0){const m=JSON.parse(n.airtableBaseId),p=JSON.parse(n.airtableTableId);c=await fetch(`${F}/${m.id}/${p.id}/${o.records[0].id}`,{method:"PATCH",headers:{Authorization:`Bearer ${n.airtableToken}`,"Content-Type":"application/json"},body:JSON.stringify({fields:e})})}else{const m=JSON.parse(n.airtableBaseId),p=JSON.parse(n.airtableTableId);c=await fetch(`${F}/${m.id}/${p.id}`,{method:"POST",headers:{Authorization:`Bearer ${n.airtableToken}`,"Content-Type":"application/json"},body:JSON.stringify({records:[{fields:e}]})})}const l=await c.json();c.ok?D("airtable-record-creation-res",{response:((t=o.records)==null?void 0:t.length)>0?"Record updated successfully":"Record created successfully",data:l},"success"):D("airtable-record-creation-res",{error:((r=l.error)==null?void 0:r.message)||"Failed to create/update record"},"error")}catch(i){D("airtable-record-creation-res",{error:i.message},"error")}})},rr=async e=>{chrome.storage.local.get(["airtableToken","airtableBaseId","airtableTableId"],async n=>{var a,d;if(!(n!=null&&n.airtableToken)||!(n!=null&&n.airtableBaseId)||!(n!=null&&n.airtableTableId)){D("airtable-record-details-res",{error:"Missing Airtable configuration"},"error");return}try{const s=JSON.parse(n.airtableBaseId),t=JSON.parse(n.airtableTableId),r=await fetch(`${F}/${s.id}/${t.id}?filterByFormula={phone}="${e}"`,{headers:{Authorization:`Bearer ${n.airtableToken}`,"Content-Type":"application/json"}}),i=await r.json();r.ok?D("airtable-record-details-res",{exists:i.records.length>0,data:{fields:((a=i.records[0])==null?void 0:a.fields)||null,phone:e}},"success"):D("airtable-record-details-res",{error:((d=i.error)==null?void 0:d.message)||"Failed to fetch record"},"error")}catch(s){D("airtable-record-details-res",{error:s.message},"error")}})},tr=async e=>{chrome.storage.local.get(["airtableToken","airtableBaseId","airtableTableId"],async n=>{var a;if(!(n!=null&&n.airtableToken)||!(n!=null&&n.airtableBaseId)||!(n!=null&&n.airtableTableId)){D("airtable-record-deletion-res",{error:"Missing Airtable configuration"},"error");return}try{const d=JSON.parse(n.airtableBaseId),s=JSON.parse(n.airtableTableId),t=await fetch(`${F}/${d.id}/${s.id}/${e}`,{method:"DELETE",headers:{Authorization:`Bearer ${n.airtableToken}`,"Content-Type":"application/json"}}),r=await t.json();t.ok?D("airtable-record-deletion-res",{response:"Record deleted successfully",data:r},"success"):D("airtable-record-deletion-res",{error:((a=r.error)==null?void 0:a.message)||"Failed to delete record"},"error")}catch(d){D("airtable-record-deletion-res",{error:d.message},"error")}})},or=async e=>{var d;const n=await E("accessToken");if(!n)return{success:!1,error:"No access token available"};const a={method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${n}`},body:JSON.stringify({query:pa,variables:{integrations:"AIRTABLE",secret_key:e}})};try{const t=await(await fetch(T,a)).json();return t!=null&&t.errors?{success:!1,error:((d=t.errors[0])==null?void 0:d.message)||"Error adding Airtable key"}:{success:!0}}catch{return{success:!1,error:"Error sending Airtable key"}}},ir=async e=>{var s,t,r;const n=await E("accessToken");if(!n)return null;const d=await(await fetch(T,{method:"POST",headers:{Authorization:`Bearer ${n}`,"Content-Type":"application/json"},body:JSON.stringify({query:`
        query {
          getUserIntegrations {
            integration
            secret_key
          }
        }
      `})})).json();return(r=(t=(s=d==null?void 0:d.data)==null?void 0:s.getUserIntegrations)==null?void 0:t.find(i=>i.integration.toLowerCase()===e.toLowerCase()))==null?void 0:r.secret_key},nr=async()=>{var a,d;const e=await E("accessToken");if(!e)return;const n=`
    query {
      getUserIntegrations {
        integration
        secret_key
      }
    }
  `;try{const s=await fetch(T,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${e}`},body:JSON.stringify({query:n})}),t=await(s==null?void 0:s.json()),r=(d=(a=t==null?void 0:t.data)==null?void 0:a.getUserIntegrations)==null?void 0:d.find(i=>i.integration.toLowerCase()==="airtable");if(r!=null&&r.secret_key){await C("airtableToken",r.secret_key);const i=r.secret_key;chrome.storage.local.get(["airtableBaseId","airtableTableId","airtableBases","airtableTables"],o=>{chrome.tabs.query({url:"https://web.whatsapp.com/*"},function(c){var l,m;c!=null&&c.length&&((l=c[0])!=null&&l.id)&&chrome.tabs.sendMessage((m=c[0])==null?void 0:m.id,{message:"retrieved-airtable-token",data:{data:{token:i,baseId:o.airtableBaseId,tableId:o.airtableTableId,bases:o.airtableBases,tables:o.airtableTables},message:"Airtable token retrieved successfully!",type:"success"}})})})}else console.log("Airtable token not found")}catch(s){console.error("Airtable Token Fetch Error:",s.message)}},oe="recent-gpt-messages",ie="gpt-message-count",cr=e=>e?{businessName:e.business_name||e.businessName,description:e.description,endMessage:e.end_message||e.endMessage,defaultReply:e.default_reply||e.defaultReply,customTraining:e.custom_training||e.customTraining,shortAnswer:e.short_answer||e.shortAnswer}:{},ne=async e=>{chrome.storage.local.get([oe,ie,"gpt-settings","gpt-prompt"],async n=>{var i;let a=n["gpt-settings"]||{};const d=e.prompt||n["gpt-prompt"]||{};let s=cr(d),t=n[oe]||[];const r=n[ie]||{count:0,timestamp:Date.now()};if(typeof a=="string"&&(a=JSON.parse(a)),typeof s=="string"&&s!=="{}")try{s=JSON.parse(s)}catch{s={}}if(a&&a.apiKey){const o=e.keyword,c=o.trim().toLowerCase().startsWith("rephrase:"),l=o.trim().toLowerCase().startsWith("correct grammar:");let m;if(c)m=[{role:"user",content:o}];else if(l)m=[{role:"user",content:o+" If the grammar is correct, return the same sentence. If the grammar is incorrect, return the corrected sentence. Do not provide explanations or any additional content."}];else if(!c&&!l){const p=a.maxMessages||10;if(await mr(r,p)){Object.keys(s).length===0||s.businessName===""||s.description===""?m=[{role:"user",content:"You are a helpful assistant. "+o}]:m=await ur(s,o),m=Array.isArray(m)?m:[],m=m.filter(u=>typeof u=="object"&&u.role&&u.content),t=Array.isArray(t)?t:[],m=[...(i=t==null?void 0:t.slice(-5))==null?void 0:i.filter(u=>typeof u=="object"&&u.role&&u.content),...m];const _=await X(a,s,m);pr(t,o,_),ee(_)}else{J("Maximum messages per hour limit reached. Please try again later.");return}}if(c||l){const p=await X(a,s,m);ee(p)}}else J("Missing ChatGPT Secret Key To use ChatGPT")})},dr=async e=>{chrome.storage.local.get(["gpt-settings"],async n=>{let a=n["gpt-settings"]||{};if(typeof a=="string"&&(a=JSON.parse(a)),!a.apiKey){J("Missing ChatGPT API Key");return}const{messages:d,options:s}=e,t=[];for(const c of d){const l=t[t.length-1];l&&l.sender===c.sender?l.messages.push(c.message):t.push({sender:c.sender,messages:[c.message]})}const i=[{role:"user",content:`Summarize the following conversation using simple, natural sentences.
    Just state what happened and what was discussed, clearly and casually, as if explaining it to someone who wasn’t there.
    Avoid robotic or overly formal language. The summary should be written in the same language as the original conversation.
    
    ${t.map(c=>`${c.sender}: ${c.messages.join(" ")}`).join(`
`)}
        `}];a.maxTokens=s.longAnswer?800:300;const o=await X(a,{},i);o&&chrome.tabs.query({url:"https://web.whatsapp.com/*"},c=>{var l,m;c!=null&&c.length&&((l=c[0])!=null&&l.id)&&chrome.tabs.sendMessage((m=c[0])==null?void 0:m.id,{message:"get-chat-summary-res",data:{type:"success",message:"Chat summarized successfully",data:o}})}),ee(o)})},lr=async e=>{chrome.storage.local.get(["gpt-settings"],async n=>{let a=n["gpt-settings"]||{};if(typeof a=="string"&&(a=JSON.parse(a)),!a.apiKey){J("Missing ChatGPT API Key");return}const{messages:d,options:s}=e,t=[];for(const c of d){const l=t[t.length-1];l&&l.sender===c.sender?l.messages.push(c.message):t.push({sender:c.sender,messages:[c.message]})}const i=[{role:"user",content:`Based on the following WhatsApp conversation, generate a natural and friendly 
        follow-up message that continues the conversation smoothly. Make sure the tone is 
        conversational, polite, and human-like. The follow up should be written in the same language as the original conversation.
        ${t.map(c=>`${c.sender}: ${c.messages.join(" ")}`).join(`
`)}
      `}];a.maxTokens=s.longAnswer?300:150;const o=await X(a,{},i);o&&chrome.tabs.query({url:"https://web.whatsapp.com/*"},c=>{var l,m;c!=null&&c.length&&((l=c[0])!=null&&l.id)&&chrome.tabs.sendMessage((m=c[0])==null?void 0:m.id,{message:"get-chat-follow-up-res",data:{type:"success",message:"Follow-up generated successfully",data:o}})}),ee(o)})},mr=async(e,n)=>{const a=Date.now(),d=a-36e5;if(typeof e=="string"&&(e=JSON.parse(e)),e.timestamp<d)e={count:1,timestamp:a};else{if(e.count>=n)return!1;e.count=parseInt(e.count)+1}return await C(ie,e),!0},pr=async(e,n,a)=>{e.push({role:"user",content:n}),e.push({role:"assistant",content:a}),e.length>10&&(e=e.slice(-10)),await C(oe,e)},X=async(e,n,a)=>{var s;const d=n.shortAnswers?.3:.7;try{const r=await(await fetch(z,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${e.apiKey}`},body:JSON.stringify({model:e.gptModel||"gpt-3.5-turbo",messages:a,max_tokens:e.maxTokens||2500,temperature:d,n:1})})).json();if(r!=null&&r.error)J((s=r==null?void 0:r.error)==null?void 0:s.message);else return r.choices[0].message.content}catch(t){J(t.message)}},ke=async e=>{var i,o,c,l;const n=await E("gpt-settings");if(!n||n.apiKey==="")return Z("Please set up ChatGPT settings");const a=await E("accessToken");if(!a)return Z("No access token available");const d=!!(e!=null&&e.id),s=d?fe:na,t={name:e.name,business_name:e.businessName,description:e.description,default_reply:e.defaultReply,custom_training:e.customTraining,short_answer:e.shortAnswers,end_message:e.endMessage,is_default:e.isDefault},r=d?{updateGptPromptInput:{id:e.id,...t}}:t;try{const p=await(await fetch(T,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${a}`},body:JSON.stringify({query:s,variables:r})})).json(),g=d?(i=p==null?void 0:p.data)==null?void 0:i.updateGptPrompt:(o=p==null?void 0:p.data)==null?void 0:o.createGptPrompt;if(Array.isArray(p==null?void 0:p.errors)&&p.errors.length>0||!g)return Z(((l=(c=p==null?void 0:p.errors)==null?void 0:c[0])==null?void 0:l.message)||"Error saving GPT prompt");const _={id:g.id,name:g.name,businessName:g.business_name,description:g.description,defaultReply:g.default_reply,customTraining:g.custom_training,shortAnswers:g.short_answer,endMessage:g.end_message,isDefault:g.is_default},u=await E("gpt-prompts"),R=Array.isArray(u)?u:typeof u=="string"?JSON.parse(u):[],I=d?R.map(M=>M.id===_.id?_:M):[...R,_];return await C("gpt-prompts",I),_.isDefault&&await C("gpt-prompt",_),gr(d?"GPT Prompt updated successfully":"GPT Prompt saved successfully",_),{success:!0}}catch{return Z("Error saving GPT prompt")}},gr=(e,n)=>{chrome.tabs.query({url:"https://web.whatsapp.com/*"},a=>{var d;(d=a==null?void 0:a[0])!=null&&d.id&&chrome.tabs.sendMessage(a[0].id,{message:"gpt-prompt-saved-res",data:{type:"success",message:e,data:n}})})},Z=e=>(chrome.tabs.query({url:"https://web.whatsapp.com/*"},n=>{var a;(a=n==null?void 0:n[0])!=null&&a.id&&chrome.tabs.sendMessage(n[0].id,{message:"gpt-prompt-saved-res",data:{type:"error",message:e}})}),{success:!1,error:e}),hr=async()=>{const e=await E("accessToken");if(e){const n=`
      query {
        findChatgptSettingsByUserId {
          user_integrations {
            secret_key
          }
          gpt_model
          max_tokens
          max_messages
          webhook_url
        }
      }
    `;try{const d=await(await fetch(T,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${e}`},body:JSON.stringify({query:n})})).json();if(d.data&&d.data.findChatgptSettingsByUserId){const s=d.data.findChatgptSettingsByUserId,t={apiKey:s.user_integrations.secret_key,gptModel:(s==null?void 0:s.gpt_model)||"gpt-3.5-turbo",maxTokens:(s==null?void 0:s.max_tokens)||800,maxMessages:(s==null?void 0:s.max_messages)||10,webhookUrl:(s==null?void 0:s.webhook_url)||z};return await C("gpt-settings",t),chrome.tabs.query({url:"https://web.whatsapp.com/*"},r=>{var i,o;r!=null&&r.length&&((i=r[0])!=null&&i.id)&&chrome.tabs.sendMessage((o=r[0])==null?void 0:o.id,{message:"get-all-gpt-settings-res",data:{type:"success",message:"ChatGPT Settings retrieved successfully",data:t}})}),t}else{const s={apiKey:"",gptModel:"gpt-3.5-turbo",maxTokens:800,maxMessages:10,webhookUrl:z};await C("gpt-settings",s),chrome.tabs.query({url:"https://web.whatsapp.com/*"},t=>{var r,i;t!=null&&t.length&&((r=t[0])!=null&&r.id)&&chrome.tabs.sendMessage((i=t[0])==null?void 0:i.id,{message:"get-all-gpt-settings-res",data:{type:"error",message:"Fails to retrieved ChatGPT Settings",data:s}})})}}catch(a){console.error("GraphQL Query Error:",a.message)}}return null},_r=async()=>{var n;const e=await E("accessToken");if(e){const a=`
      query {
        findGptPromptByUserId {
          id
          name
          business_name
          description
          custom_training
          short_answer
          default_reply
          end_message
          is_default
        }
      }
    `;try{const s=await(await fetch(T,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${e}`},body:JSON.stringify({query:a})})).json(),t=(n=s==null?void 0:s.data)==null?void 0:n.findGptPromptByUserId;if(Array.isArray(t)&&t.length>0){const r=t.map(o=>({id:o==null?void 0:o.id,name:(o==null?void 0:o.name)||"",businessName:(o==null?void 0:o.business_name)||"",endMessage:(o==null?void 0:o.end_message)||"",customTraining:(o==null?void 0:o.custom_training)||"",defaultReply:(o==null?void 0:o.default_reply)||"",description:(o==null?void 0:o.description)||"",shortAnswers:(o==null?void 0:o.short_answer)||!1,isDefault:(o==null?void 0:o.is_default)||!1})),i=r.find(o=>o.isDefault)||null;return await C("gpt-prompts",r),await C("gpt-prompt",i),await Me(),chrome.tabs.query({url:"https://web.whatsapp.com/*"},o=>{var c;o!=null&&o.length&&((c=o[0])!=null&&c.id)&&chrome.tabs.sendMessage(o[0].id,{message:"get-all-gpt-prompt-res",data:{type:"success",message:"ChatGPT Prompts retrieved successfully",data:r}})}),{gptPrompts:r,defaultPrompt:i}}else{const r=[];await C("gpt-prompts",r),await C("gpt-prompt",null),chrome.tabs.query({url:"https://web.whatsapp.com/*"},i=>{var o;i!=null&&i.length&&((o=i[0])!=null&&o.id)&&chrome.tabs.sendMessage(i[0].id,{message:"get-all-gpt-prompt-res",data:{type:"error",message:"No GPT Prompts found for user",data:r}})})}}catch(d){console.error("GraphQL Query Error:",d.message)}}return null},Me=async()=>{var n;const e=await E("accessToken");if(e){const a=`
  query {
    findFaqsByUserId {
      id
      question
      answer
      gpt_prompt {
        id
      }
    }
  }
`;try{const s=await(await fetch(T,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${e}`},body:JSON.stringify({query:a})})).json(),t=((n=s==null?void 0:s.data)==null?void 0:n.findFaqsByUserId)||[];return await C("gpt-faqs",t),chrome.tabs.query({url:"https://web.whatsapp.com/*"},r=>{var i,o;r!=null&&r.length&&((i=r[0])!=null&&i.id)&&chrome.tabs.sendMessage((o=r[0])==null?void 0:o.id,{message:"get-all-gpt-faq-res",data:{type:t.length?"success":"error",message:t.length?"ChatGPT Faqs retrieved successfully":"No FAQs found for this User",data:t}})}),t}catch(d){console.error("GraphQL Query Error:",d.message)}}return null},yr=async()=>{let e=await E("gpt-prompt");e=e||"{}",typeof e=="string"&&(e=JSON.parse(e)),chrome.tabs.query({url:"https://web.whatsapp.com/*"},n=>{var a,d;n!=null&&n.length&&((a=n[0])!=null&&a.id)&&chrome.tabs.sendMessage((d=n[0])==null?void 0:d.id,{message:"retrieved-gpt-prompt",data:e})})},fr=async()=>{let e=await E("gpt-prompts");if(e=e||"[]",typeof e=="string")try{e=JSON.parse(e)}catch(n){console.error("Error parsing gpt-prompts from storage:",n),e=[]}chrome.tabs.query({url:"https://web.whatsapp.com/*"},n=>{var a;n!=null&&n.length&&((a=n[0])!=null&&a.id)&&chrome.tabs.sendMessage(n[0].id,{message:"retrieved-gpt-prompts",data:e})})},ur=async(e,n)=>{const a=new Date().toLocaleString(),d={role:"system",content:`You are a customer service agent for ${e.businessName||"our company"}. Please answer questions strictly related to ${e.businessName||"our company"} only. The current date and time is: ${a}.
    
    Answer only within the scope of your training. If you are asked about something outside of your knowledge, respond with: "${e.defaultReply||"I'm sorry, I don't have that information."}". Please avoid guessing or providing unrelated information.
    
    Here is some additional information about us in case someone asks:
    ${e.description||"No further details are provided about our company."}
    
    ${e.endMessage?`Append the following text to the end of your reply:
${e.endMessage}.`:""}
  
    Treat "
" as new lines and avoid improvisation beyond the provided content.
    
    Also answer questions in the following format: In the same language as the question, and in the same format as the question, answer in more human nature as possible.
    `},s=e.customTraining?{role:"system",content:e.customTraining}:null,t=[d];let r=await E("gpt-faqs");if(typeof r=="string")try{r=JSON.parse(r)}catch(o){console.error("Error parsing gpt-faqs:",o),r=[]}const i=Array.isArray(r)?r.map(o=>({role:"system",content:`Q: ${o.question}
A: ${o.answer}`})):[];return i.length>0&&t.push(...i),s&&t.push(s),t.push({role:"user",content:n}),t==null?void 0:t.filter(o=>o.content!==null&&o.content.trim()!=="")},Er=async e=>{var a,d;const n={apiKey:e.gptSetting.apiKey||"",gptModel:e.gptSetting.gptModel||"gpt-3.5-turbo",maxTokens:e.gptSetting.maxTokens||800,maxMessages:e.gptSetting.maxMessages||10,webhookUrl:e.gptSetting.webhookUrl||z};try{(await fetch(z,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${(a=e==null?void 0:e.gptSetting)==null?void 0:a.apiKey}`},body:JSON.stringify({model:((d=e==null?void 0:e.gptSetting)==null?void 0:d.gptModel)||"gpt-3.5-turbo",messages:[{role:"user",content:"Test"}],max_tokens:5})})).ok?(await Tr(n)).success?(await C("gpt-settings",n),q(!0,"ChatGPT settings saved successfully",n)):q(!1,"Failed to save ChatGPT settings"):q(!1,"Failed to validate ChatGPT API key")}catch{q(!1,"Error validating ChatGPT API key")}},Tr=async e=>{var a,d;const n=await E("accessToken");if(n){const s={method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${n}`},body:JSON.stringify({query:ia,variables:{integrations:"CHATGPT",secret_key:e==null?void 0:e.apiKey,gpt_model:e==null?void 0:e.gptModel,max_tokens:e==null?void 0:e.maxTokens,max_messages:e==null?void 0:e.maxMessages,webhook_url:e==null?void 0:e.webhookUrl}})};try{const r=await(await fetch(T,s)).json();return r!=null&&r.errors?{success:!1,error:((d=(a=r==null?void 0:r.errors)==null?void 0:a[0])==null?void 0:d.message)||"Error adding ChatGPT key"}:{success:!0}}catch{return{success:!1,error:"Error adding ChatGPT key"}}}else return{success:!1,error:"No access token available"}},Ar=async()=>{let e=await E("gpt-settings");if(typeof e=="string")try{e=JSON.parse(e)}catch(n){console.error("Error parsing gpt-settings:",n),e=null}chrome.tabs.query({url:"https://web.whatsapp.com/*"},n=>{var a,d;n!=null&&n.length&&((a=n[0])!=null&&a.id)&&chrome.tabs.sendMessage((d=n[0])==null?void 0:d.id,{message:"retrieved-gpt-settings",data:e||{apiKey:"",gptModel:"gpt-3.5-turbo",maxTokens:800,maxMessages:10,webhookUrl:z}})})},q=(e,n,a={})=>{chrome.tabs.query({url:"https://web.whatsapp.com/*"},d=>{var s,t;d!=null&&d.length&&((s=d[0])!=null&&s.id)&&chrome.tabs.sendMessage((t=d[0])==null?void 0:t.id,{message:"gpt-settings-validation-res",data:{type:e?"success":"error",message:n,data:a}})})},ee=e=>{chrome.tabs.query({url:"https://web.whatsapp.com/*"},n=>{var a,d;n!=null&&n.length&&((a=n[0])!=null&&a.id)&&chrome.tabs.sendMessage((d=n[0])==null?void 0:d.id,{message:"gpt-req-res",type:"success",data:e})})},J=e=>{chrome.tabs.query({url:"https://web.whatsapp.com/*"},n=>{var a,d;n!=null&&n.length&&((a=n[0])!=null&&a.id)&&chrome.tabs.sendMessage((d=n[0])==null?void 0:d.id,{message:"gpt-error-res",data:e,type:"error"})})},wr=async(e,n,a)=>{var s,t;const d=await E("accessToken");if(d){const r={method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${d}`},body:JSON.stringify({query:ca,variables:{question:e,answer:n,gpt_prompt_id:a}})};try{const o=await(await fetch(T,r)).json();return o!=null&&o.errors?(chrome.tabs.query({url:"https://web.whatsapp.com/*"},c=>{var l,m,p;c!=null&&c.length&&((l=c[0])!=null&&l.id)&&chrome.tabs.sendMessage((m=c[0])==null?void 0:m.id,{message:"create-faq-res",data:{type:"error",message:((p=o==null?void 0:o.errors[0])==null?void 0:p.message)||"Error Creating FAQs"}})}),{success:!1,error:(s=o==null?void 0:o.errors[0])==null?void 0:s.message}):(Ir((t=o==null?void 0:o.data)==null?void 0:t.createFaq),{success:!0,data:o.data.createFaq})}catch{return chrome.tabs.query({url:"https://web.whatsapp.com/*"},o=>{var c,l;o!=null&&o.length&&((c=o[0])!=null&&c.id)&&chrome.tabs.sendMessage((l=o[0])==null?void 0:l.id,{message:"create-faq-res",data:{type:"error",message:"Error Creating FAQ"}})}),{success:!1,error:"Error creating FAQ"}}}else return{success:!1,error:"No access token available"}},Sr=async e=>{var a,d;const n=await E("accessToken");if(n){const s={method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${n}`},body:JSON.stringify({query:da,variables:{id:e}})};try{const r=await(await fetch(T,s)).json();return r!=null&&r.errors?(console.error("Error removing FAQ:",(a=r==null?void 0:r.errors[0])==null?void 0:a.message),chrome.tabs.query({url:"https://web.whatsapp.com/*"},i=>{var o,c,l;i!=null&&i.length&&((o=i[0])!=null&&o.id)&&chrome.tabs.sendMessage((c=i[0])==null?void 0:c.id,{message:"remove-faq-res",data:{type:"error",message:((l=r==null?void 0:r.errors[0])==null?void 0:l.message)||"Error Deleting FAQs"}})}),{success:!1,error:(d=r==null?void 0:r.errors[0])==null?void 0:d.message}):($r(e),{success:!0,data:r.data.removeFaq})}catch{return chrome.tabs.query({url:"https://web.whatsapp.com/*"},r=>{var i,o;r!=null&&r.length&&((i=r[0])!=null&&i.id)&&chrome.tabs.sendMessage((o=r[0])==null?void 0:o.id,{message:"remove-faq-res",data:{type:"error",message:"Error Deleting FAQs"}})}),{success:!1,error:"Error removing FAQ"}}}else return{success:!1,error:"No access token available"}},Rr=async e=>{var s,t,r;const{promptId:n}=e.data,a=await E("accessToken");if(!a)return{success:!1,error:"No access token available"};const d={method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${a}`},body:JSON.stringify({query:la,variables:{promptId:n}})};try{const o=await(await fetch(T,d)).json();if(o!=null&&o.errors){const g=((s=o.errors[0])==null?void 0:s.message)||"Failed to delete all FAQs";return chrome.tabs.query({url:"https://web.whatsapp.com/*"},_=>{var u;_!=null&&_.length&&((u=_[0])!=null&&u.id)&&chrome.tabs.sendMessage(_[0].id,{message:"remove-all-faqs-res",data:{type:"error",message:g}})}),{success:!1,error:g}}const c=((r=(t=o.data)==null?void 0:t.deleteAllFaqs)==null?void 0:r.message)||"All FAQs deleted successfully",l=await E("gpt-faqs"),m=typeof l=="string"?JSON.parse(l):l,p=m==null?void 0:m.filter(g=>{var _;return Number((_=g==null?void 0:g.gpt_prompt)==null?void 0:_.id)!==Number(n)});return await C("gpt-faqs",p),chrome.tabs.query({url:"https://web.whatsapp.com/*"},g=>{var _;g!=null&&g.length&&((_=g[0])!=null&&_.id)&&chrome.tabs.sendMessage(g[0].id,{message:"remove-all-faqs-res",data:{type:"success",message:c,promptId:n}})}),{success:!0,message:c}}catch{return chrome.tabs.query({url:"https://web.whatsapp.com/*"},o=>{var c;o!=null&&o.length&&((c=o[0])!=null&&c.id)&&chrome.tabs.sendMessage(o[0].id,{message:"remove-all-faqs-res",data:{type:"error",message:"Error deleting all FAQs"}})}),{success:!1,error:"Error deleting all FAQs"}}},Ir=async e=>{let n=await E("gpt-faqs");if(!Array.isArray(n))if(n==null)n=[];else if(typeof n=="string")try{n=JSON.parse(n),Array.isArray(n)||(n=[])}catch(a){console.error("Error parsing currentFaqs:",a),n=[]}else n=[];n.push(e),await C("gpt-faqs",n),chrome.tabs.query({url:"https://web.whatsapp.com/*"},a=>{var d,s;a!=null&&a.length&&((d=a[0])!=null&&d.id)&&chrome.tabs.sendMessage((s=a[0])==null?void 0:s.id,{message:"create-faq-res",data:{type:"success",message:"FAQ Successfully Created",data:n}})})},$r=async e=>{let n=await E("gpt-faqs");if(!Array.isArray(n))if(n==null)n=[];else if(typeof n=="string")try{n=JSON.parse(n),Array.isArray(n)||(n=[])}catch(d){console.error("Error parsing currentFaqs:",d),n=[]}else n=[];const a=n==null?void 0:n.filter(d=>d.id!==e);await C("gpt-faqs",a),chrome.tabs.query({url:"https://web.whatsapp.com/*"},d=>{var s,t;d!=null&&d.length&&((s=d[0])!=null&&s.id)&&chrome.tabs.sendMessage((t=d[0])==null?void 0:t.id,{message:"remove-faq-res",data:{type:"success",message:"FAQ Successfully Removed",data:a}})})},kr=async e=>{var a,d;const n=e.data;try{const s=await E("accessToken"),t=await fetch(`${T}`,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${s}`},body:JSON.stringify({query:ma,variables:{integrationName:n}})}),r=await t.json();if(!t.ok||r.errors)throw new Error(((d=(a=r.errors)==null?void 0:a[0])==null?void 0:d.message)||"Prompt deletion failed");await chrome.storage.local.remove(["gpt-settings","gpt-prompt","gpt-faqs"]),chrome.tabs.query({url:"https://web.whatsapp.com/*"},i=>{var o,c,l;(o=i[0])!=null&&o.id&&chrome.tabs.sendMessage(i[0].id,{message:"delete-gpt-data-res",data:{type:"success",message:((l=(c=r==null?void 0:r.data)==null?void 0:c.deleteAllUserIntegrations)==null?void 0:l.message)||"Deleted GPT Data successfully."}})})}catch(s){chrome.tabs.query({url:"https://web.whatsapp.com/*"},t=>{var r;(r=t[0])!=null&&r.id&&chrome.tabs.sendMessage(t[0].id,{message:"delete-gpt-data-res",data:{type:"error",error:s.message||"Unknown error occurred during deletion."}})})}},Mr=async e=>{var a,d;const n=e==null?void 0:e.data;if(!n){console.error("Missing promptId in request");return}try{const s=await E("accessToken"),t=await fetch(T,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${s}`},body:JSON.stringify({query:`
          mutation DeleteGptPrompt($id: Int!) {
            deleteGptPromptById(id: $id)
          }
        `,variables:{id:n}})}),r=await t.json();if(!t.ok||r.errors)throw new Error(((d=(a=r.errors)==null?void 0:a[0])==null?void 0:d.message)||"Prompt deletion failed");const i=await E("gpt-prompts"),o=Array.isArray(i)?i:typeof i=="string"?JSON.parse(i):[],c=o==null?void 0:o.filter(_=>_.id!==n);await C("gpt-prompts",c);const l=await E("gpt-prompt");(l==null?void 0:l.id)===n&&await chrome.storage.local.remove(["gpt-prompt"]);const m=await E("gpt-faqs"),p=Array.isArray(m)?m:typeof m=="string"?JSON.parse(m):[],g=p==null?void 0:p.filter(_=>{var u;return((u=_.gpt_prompt)==null?void 0:u.id)!==n});await C("gpt-faqs",g),chrome.tabs.query({url:"https://web.whatsapp.com/*"},_=>{var u,R;(u=_[0])!=null&&u.id&&chrome.tabs.sendMessage(_[0].id,{message:"delete-gpt-prompt-data-res",data:{type:"success",message:"Prompt deleted successfully.",data:(R=r==null?void 0:r.data)==null?void 0:R.deleteGptPromptById,deletedPromptId:n}})})}catch(s){console.error("Error deleting GPT prompt data:",s.message),chrome.tabs.query({url:"https://web.whatsapp.com/*"},t=>{var r;(r=t[0])!=null&&r.id&&chrome.tabs.sendMessage(t[0].id,{message:"delete-gpt-prompt-data-res",data:{type:"error",error:s.message||"Unknown error occurred during deletion.",promptId:n}})})}},Or=async e=>{var s,t,r;const n=await E("accessToken"),a={id:(s=e==null?void 0:e.data)==null?void 0:s.id,name:(t=e==null?void 0:e.data)==null?void 0:t.name},d={method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${n}`},body:JSON.stringify({query:`
        mutation UpdatePromptName($id: Int!, $name: String!) {
          updatePromptName(id: $id, name: $name) {
            id
            name
          }
        }
      `,variables:a})};try{const o=await(await fetch(T,d)).json(),c=(r=o==null?void 0:o.data)==null?void 0:r.updatePromptName;chrome.tabs.query({url:"https://web.whatsapp.com/*"},l=>{var m;l!=null&&l.length&&((m=l[0])!=null&&m.id)&&chrome.tabs.sendMessage(l[0].id,{message:"edit-gpt-prompt-name-res",data:{data:c,message:"Prompt Name Updated Successfully!",type:"success"}})})}catch(i){chrome.tabs.query({url:"https://web.whatsapp.com/*"},o=>{var c;o!=null&&o.length&&((c=o[0])!=null&&c.id)&&chrome.tabs.sendMessage(o[0].id,{message:"edit-gpt-prompt-name-res",data:{message:(i==null?void 0:i.message)||"Error Updating Prompt Name!",type:"error"}})})}},Lr=async e=>{var s,t;const n=await E("accessToken"),a={updateGptPromptInput:{id:(s=e==null?void 0:e.data)==null?void 0:s.id,is_default:!0}},d={method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${n}`},body:JSON.stringify({query:fe,variables:a})};try{const i=await(await fetch(T,d)).json(),o=(t=i==null?void 0:i.data)==null?void 0:t.updateGptPrompt;o!=null&&o.is_default&&C("gpt-prompt",o),chrome.tabs.query({url:"https://web.whatsapp.com/*"},c=>{var l;c!=null&&c.length&&((l=c[0])!=null&&l.id)&&chrome.tabs.sendMessage(c[0].id,{message:"update-default-prompt-res",data:{data:o,message:"Prompt marked as default successfully!",type:"success"}})})}catch(r){chrome.tabs.query({url:"https://web.whatsapp.com/*"},i=>{var o;i!=null&&i.length&&((o=i[0])!=null&&o.id)&&chrome.tabs.sendMessage(i[0].id,{message:"update-default-prompt-res",data:{message:(r==null?void 0:r.message)||"Error setting default prompt!",type:"error"}})})}},Dr=async e=>new Promise(n=>{chrome.storage.local.get(["hubspotToken"],async a=>{var d,s;if(a!=null&&a.hubspotToken){const t=a.hubspotToken,r=`${se}/contacts`,{phone:i,...o}=e.contactDetails,c=i.startsWith("+")?i:`+${i}`;try{const m=await(await fetch(`${r}/search`,{method:"POST",headers:{Authorization:`Bearer ${t}`,"Content-Type":"application/json"},body:JSON.stringify({filterGroups:[{filters:[{propertyName:"phone",operator:"EQ",value:i.startsWith("+")?i:`+${i}`}]}]})})).json();let p;if(m.total>0){const _=(d=m==null?void 0:m.results[0])==null?void 0:d.id,u=(s=Object.entries(o))==null?void 0:s.reduce((R,[I,M])=>(M!==null&&!["createdate","hs_object_id","lastmodifieddate"].includes(I)&&(R[I]=M),R),{});if(p=await fetch(`${r}/${_}`,{method:"PATCH",headers:{Authorization:`Bearer ${t}`,"Content-Type":"application/json"},body:JSON.stringify({properties:u})}),!p.ok){const R=await p.text();throw console.error("PATCH error response:",R),new Error(`HTTP error! status: ${p.status}`)}}else p=await fetch(r,{method:"POST",headers:{Authorization:`Bearer ${t}`,"Content-Type":"application/json"},body:JSON.stringify({properties:{...e.contactDetails,phone:c}})});if(!p.ok)throw new Error(`HTTP error! status: ${p==null?void 0:p.status}`);const g=await p.json();n({message:m.total>0?"Contact updated successfully":"Contact created successfully",type:"success",data:g})}catch(l){console.error("Error creating/updating contact in HubSpot:",l),n({message:"Error creating/updating contact",type:"error",error:l.message})}}else n({message:"Missing HubSpot Token Key To use HubSpot",type:"error",data:"Missing HubSpot Token Key To use HubSpot"})})}),vr=async e=>{if(!e)return{isValid:!1,error:"Access token is not provided"};const n=`${se}/contacts`;try{const a=await fetch(n,{method:"GET",headers:{Authorization:`Bearer ${e}`,"Content-Type":"application/json"}});if(a.ok){chrome.storage.local.set({hubspotToken:e},()=>{});const d=await Cr(e);return d.success?{isValid:!0,accessToken:e}:{isValid:!0,accessToken:e,error:d.error}}else return a.status===401?{isValid:!1,error:"Invalid or expired access token"}:{isValid:!1,error:`HTTP error! status: ${a.status}`}}catch(a){return console.error("Error validating HubSpot token:",a),{isValid:!1,error:a.message}}},Cr=async e=>{var d;const n=await E("accessToken");if(!n)return{success:!1,error:"No access token available"};const a={method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${n}`},body:JSON.stringify({query:ga,variables:{integrations:"HUBSPOT",secret_key:e}})};try{const t=await(await fetch(T,a)).json();return t!=null&&t.errors?{success:!1,error:((d=t.errors[0])==null?void 0:d.message)||"Error adding HubSpot key"}:{success:!0}}catch{return{success:!1,error:"Error sending HubSpot key"}}},br=async(e,n)=>{var d;const a=`${se}/contacts/search`;try{const s=await fetch(a,{method:"POST",headers:{Authorization:`Bearer ${e}`,"Content-Type":"application/json"},body:JSON.stringify({filterGroups:[{filters:[{propertyName:"phone",operator:"EQ",value:n.startsWith("+")?n:`+${n}`}]}],properties:["id","email","firstname","lastname","phone","company","website","lifecyclestage","jobtitle"]})});if(!s.ok)throw new Error(`HTTP error! status: ${s==null?void 0:s.status}`);const t=await s.json();return t.total>0?{exists:!0,data:(d=t.results[0])==null?void 0:d.properties}:{exists:!1,data:null}}catch(s){return console.error("Error fetching contact details from HubSpot:",s),{exists:!1,error:s.message}}},Br=async()=>{var a,d;const e=await E("accessToken");if(!e)return;const n=`
    query {
      getUserIntegrations {
        integration
        secret_key
      }
    }
  `;try{const t=await(await fetch(T,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${e}`},body:JSON.stringify({query:n})})).json(),r=(d=(a=t==null?void 0:t.data)==null?void 0:a.getUserIntegrations)==null?void 0:d.find(i=>i.integration.toLowerCase()==="hubspot");if(r!=null&&r.secret_key)return await C("hubspotToken",r.secret_key),chrome.tabs.query({url:"https://web.whatsapp.com/*"},i=>{var o;i!=null&&i.length&&((o=i[0])!=null&&o.id)&&chrome.tabs.sendMessage(i[0].id,{message:"retrieved-hubspot-token",data:r.secret_key})}),r.secret_key;throw new Error("Hubspot token not found")}catch(s){console.error("Hubspot Token Fetch Error:",s.message)}},Nr=async()=>new Promise((e,n)=>{(async()=>{const d=await E("accessToken");try{const s=await fetch(`${Y}/strapi/getFaqs`,{headers:{Authorization:`Bearer ${d}`}});s.ok||console.error("failed");const t=await s.json();s.ok?chrome.tabs.query({url:"https://web.whatsapp.com/*"},r=>{var i;r!=null&&r.length&&r[0].id&&chrome.tabs.sendMessage(r[0].id,{message:"get-faqs-response",faqs:(i=t==null?void 0:t.data)==null?void 0:i.attributes,type:"success"})}):(chrome.tabs.query({url:"https://web.whatsapp.com/*"},r=>{r!=null&&r.length&&r[0].id&&chrome.tabs.sendMessage(r[0].id,{message:"get-faqs-response",error:"Error getting notifications",type:"error"})}),n("Error getting notifications")),e(t==null?void 0:t.data)}catch(s){console.error("GraphQL Query Error:",s.message),chrome.tabs.query({url:"https://web.whatsapp.com/*"},t=>{t!=null&&t.length&&t[0].id&&chrome.tabs.sendMessage(t[0].id,{message:"get-faqs-response",error:"Error getting notifications",type:"error"})}),n(s)}})()}),ae=async()=>{chrome.storage.local.get(["userId"],async e=>{if(e.userId){const n={created_by:e.userId},a={method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({query:ta,variables:n})};try{const d=await fetch(T,a);if(!d.ok)throw new Error(`HTTP error! Status: ${d.status}`);const s=await d.json();chrome.tabs.query({url:"https://web.whatsapp.com/*"},function(t){var r;t!=null&&t.length&&t[0].id&&chrome.tabs.sendMessage(t[0].id,{message:"get-all-notes",data:(r=s==null?void 0:s.data)==null?void 0:r.getAllUserNotes})})}catch{}}})},Pr=async e=>{const n={note:e.note,phone_no:e.chatNumber},a={method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${e==null?void 0:e.accessToken}`},body:JSON.stringify({query:sa,variables:n})};try{const d=await fetch(T,a),s=await d.json();!d.ok||s!=null&&s.errors?chrome.tabs.query({active:!0,currentWindow:!0},t=>{var r,i,o;(r=t[0])!=null&&r.id&&chrome.tabs.sendMessage(t[0].id,{message:"add-note-res",data:((o=(i=s==null?void 0:s.errors)==null?void 0:i[0])==null?void 0:o.message)||"Error adding note",type:"error"})}):(chrome.tabs.query({active:!0,currentWindow:!0},t=>{var r;(r=t[0])!=null&&r.id&&chrome.tabs.sendMessage(t[0].id,{message:"add-note-res",data:s,type:"success"})}),ae())}catch{}},Ur=async e=>{const n={id:e.id,note:e.note},a={method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({query:ra,variables:n})};try{const d=await fetch(T,a),s=await d.json();!d.ok||s!=null&&s.errors?chrome.tabs.query({active:!0,currentWindow:!0},t=>{var r,i,o;(r=t[0])!=null&&r.id&&chrome.tabs.sendMessage(t[0].id,{message:"update-note-res",data:((o=(i=s==null?void 0:s.errors)==null?void 0:i[0])==null?void 0:o.message)||"Error adding note",type:"error"})}):(chrome.tabs.query({active:!0,currentWindow:!0},t=>{var r;(r=t[0])!=null&&r.id&&chrome.tabs.sendMessage(t[0].id,{message:"update-note-res",data:s,type:"success"})}),ae())}catch{chrome.tabs.query({active:!0,currentWindow:!0},s=>{var t;(t=s[0])!=null&&t.id&&chrome.tabs.sendMessage(s[0].id,{message:"update-note-res",data:"Error adding note",type:"error"})})}},xr=async e=>{const n={"Content-Type":"application/json"},a={id:e.id},d={method:"POST",headers:n,body:JSON.stringify({query:oa,variables:a})};try{const s=await fetch(T,d),t=await s.json();!s.ok||t!=null&&t.errors?chrome.tabs.query({active:!0,currentWindow:!0},r=>{var i,o,c;(i=r[0])!=null&&i.id&&chrome.tabs.sendMessage(r[0].id,{message:"delete-note-res",data:((c=(o=t==null?void 0:t.errors)==null?void 0:o[0])==null?void 0:c.message)||"Error deleting notes",type:"error"})}):(chrome.tabs.query({active:!0,currentWindow:!0},r=>{var i;(i=r[0])!=null&&i.id&&chrome.tabs.sendMessage(r[0].id,{message:"delete-note-res",data:t==null?void 0:t.data,type:"success"})}),ae())}catch(s){chrome.tabs.query({active:!0,currentWindow:!0},t=>{var r,i;(r=t[0])!=null&&r.id&&chrome.tabs.sendMessage(t[0].id,{message:"delete-notes-res",data:((i=s==null?void 0:s.data)==null?void 0:i.message)||"Error deleting notes",type:"error"})})}},jr=e=>{chrome.storage.local.get(["userId"],async n=>{const a={user:n.userId,rating:e.rating,route:e.route},d={method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({query:ha,variables:a})};fetch(T,d).then(s=>s.json()).then(s=>{s.errors}).catch(()=>{})})},Gr=e=>{chrome.storage.local.get(["userId"],async n=>{const a={user:n.userId,feedback:e.feedback,route:e.route},d={method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({query:_a,variables:a})};fetch(T,d).then(s=>s.json()).then(s=>{s.errors?chrome.tabs.query({active:!0,currentWindow:!0},t=>{var r,i,o;(r=t[0])!=null&&r.id&&chrome.tabs.sendMessage(t[0].id,{message:"feedback-res",data:(o=(i=s==null?void 0:s.errors)==null?void 0:i[0])==null?void 0:o.message,type:"error"})}):chrome.tabs.query({active:!0,currentWindow:!0},t=>{var r;(r=t[0])!=null&&r.id&&chrome.tabs.sendMessage(t[0].id,{message:"feedback-res",data:"Feedback Submitted Successfully!",type:"success"})})}).catch(()=>{})})},Wr=async()=>new Promise((e,n)=>{(async()=>{const d=await E("accessToken");try{const s=await fetch(T,{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${d}`},body:JSON.stringify({query:va})}),t=await(s==null?void 0:s.json());s.ok?chrome.tabs.query({url:"https://web.whatsapp.com/*"},r=>{var i;r!=null&&r.length&&r[0].id&&chrome.tabs.sendMessage(r[0].id,{message:"get-notifications-response",notifications:(i=t==null?void 0:t.data)==null?void 0:i.getAllActiveNotifications,type:"success"})}):(chrome.tabs.query({url:"https://web.whatsapp.com/*"},r=>{r!=null&&r.length&&r[0].id&&chrome.tabs.sendMessage(r[0].id,{message:"get-notifications-response",error:"Error getting notifications",type:"error"})}),n("Error getting notifications")),e(t==null?void 0:t.data)}catch(s){console.error("GraphQL Query Error:",s.message),n(s)}})()}),Fr=async()=>new Promise((e,n)=>{(async()=>{const d=await E("accessToken");try{const s=await fetch(Y+"/analytics",{method:"GET",headers:{"Content-Type":"application/json",Authorization:`Bearer ${d}`}}),t=await(s==null?void 0:s.json());s.ok?chrome.tabs.query({url:"https://web.whatsapp.com/*"},r=>{r!=null&&r.length&&r[0].id&&chrome.tabs.sendMessage(r[0].id,{message:"get-analytics-response",analytics:t,type:"success"})}):(chrome.tabs.query({url:"https://web.whatsapp.com/*"},r=>{r!=null&&r.length&&r[0].id&&chrome.tabs.sendMessage(r[0].id,{message:"get-analytics-response",error:"Error getting analytics",type:"error"})}),n("Error getting analytics")),e(t)}catch(s){console.error("Error getting analytics:",s.message),n(s)}})()}),Qr=async e=>new Promise((n,a)=>{(async()=>{var t,r,i,o,c;const s=await E("accessToken");try{const l={timeFrame:((t=e==null?void 0:e.data)==null?void 0:t.timeFrame)||"today"};(r=e==null?void 0:e.data)!=null&&r.startDate&&(l.fromDate=(i=e==null?void 0:e.data)==null?void 0:i.startDate),(o=e==null?void 0:e.data)!=null&&o.endDate&&(l.toDate=(c=e==null?void 0:e.data)==null?void 0:c.endDate);const m=await fetch(Y+"/analytics/broadcasts",{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${s}`},body:JSON.stringify(l)}),p=await(m==null?void 0:m.json());m.ok?chrome.tabs.query({url:"https://web.whatsapp.com/*"},g=>{g!=null&&g.length&&g[0].id&&chrome.tabs.sendMessage(g[0].id,{message:"get-analytics-broadcast-response",analytics:p,type:"success"})}):(chrome.tabs.query({url:"https://web.whatsapp.com/*"},g=>{g!=null&&g.length&&g[0].id&&chrome.tabs.sendMessage(g[0].id,{message:"get-analytics-broadcast-response",error:"Error getting analytics",type:"error"})}),a("Error getting analytics")),n(p)}catch(l){console.error("Error getting analytics:",l.message),a(l)}})()}),ce={name:"wawcd-whatsapp-crm-with-contact-saver-broadcasting-and-more",version:"3.5.4",description:"Maximize Your Impact with the Most Powerful WhatsApp™ Solution! Privacy, Contact Saver, Broadcasting, and seamless Integrations.",license:"MIT",repository:{type:"git",url:"https://github.com/WAWCD-LLC/wawcd-ext.git"},type:"module",scripts:{"clean:bundle":"rimraf dist && rimraf dist-zip && turbo clean:bundle","clean:node_modules":"turbo daemon stop && pnpx rimraf node_modules && pnpx turbo clean:node_modules","clean:turbo":"turbo daemon stop && rimraf .turbo && turbo clean:turbo",clean:"pnpm clean:bundle && pnpm clean:turbo && pnpm clean:node_modules","clean:install":"pnpm clean:node_modules && pnpm install --frozen-lockfile",build:"pnpm clean:bundle && turbo ready && turbo build","build:firefox":"pnpm clean:bundle && turbo ready && cross-env __FIREFOX__=true turbo build",zip:"pnpm build && pnpm -F zipper zip","zip:firefox":"pnpm build:firefox && cross-env __FIREFOX__=true pnpm -F zipper zip",dev:"turbo ready && cross-env __DEV__=true turbo watch dev --concurrency 20","dev:firefox":"turbo ready && cross-env __DEV__=true __FIREFOX__=true turbo watch dev --concurrency 20",e2e:"pnpm build && pnpm zip && turbo e2e","e2e:firefox":"pnpm build:firefox && pnpm zip:firefox && cross-env __FIREFOX__=true turbo e2e","type-check":"turbo type-check",lint:"turbo lint --continue -- --fix --cache --cache-location node_modules/.cache/.eslintcache","lint:fix":"turbo lint:fix --continue -- --fix --cache --cache-location node_modules/.cache/.eslintcache",prettier:"turbo prettier --continue -- --cache --cache-location node_modules/.cache/.prettiercache",prepare:"husky","update-version":"bash update_version.sh"},dependencies:{"@growthops/ext-ts":"^3.4.4","@headlessui/react":"^2.1.10","@heroicons/react":"^2.1.5","@reduxjs/toolkit":"^2.3.0","@strapi/blocks-react-renderer":"^1.0.1","@types/papaparse":"^5.3.14","@types/wavesurfer.js":"^6.0.12","@wavesurfer/react":"^1.0.7",axios:"^1.7.7","chart.js":"^4.4.8","driver.js":"^1.3.6","eslint-plugin-tailwindcss":"^3.17.4","framer-motion":"^11.11.10",graphql:"^16.9.0",papaparse:"^5.4.1",react:"18.3.1","react-chartjs-2":"^5.3.0","react-dnd":"^16.0.1","react-dnd-html5-backend":"^16.0.1","react-dom":"18.3.1","react-dropzone":"^14.2.9","react-emoji-picker":"^1.0.13","react-redux":"^9.1.2","react-router":"^6.27.0","react-router-dom":"^6.27.0","react-speech-recognition":"^4.0.1","react-tooltip":"^5.28.0","react-virtualized":"^9.22.5",redux:"^5.0.1",remeda:"1.29.0","wavesurfer.js":"^7.8.7",xlsx:"^0.18.5"},devDependencies:{"@types/chrome":"^0.0.270","@types/node":"^20.16.5","@types/react":"^18.3.3","@types/react-dom":"^18.3.0","@types/react-speech-recognition":"^3.9.6","@types/react-virtualized":"^9.21.30","@typescript-eslint/eslint-plugin":"^7.18.0","@typescript-eslint/parser":"^7.18.0",autoprefixer:"^10.4.20","cross-env":"^7.0.3",esbuild:"^0.23.0",eslint:"8.57.0","eslint-config-airbnb-typescript":"18.0.0","eslint-config-prettier":"9.1.0","eslint-plugin-import":"2.29.1","eslint-plugin-jsx-a11y":"6.9.0","eslint-plugin-prettier":"5.2.1","eslint-plugin-react":"7.35.0","eslint-plugin-react-hooks":"4.6.2",husky:"^9.1.4","lint-staged":"^15.2.7",postcss:"^8.4.47",prettier:"^3.3.3",rimraf:"^6.0.1",tailwindcss:"^3.4.11",tslib:"^2.6.3",turbo:"^2.0.12",typescript:"5.5.4",vite:"5.4.3"},"lint-staged":{"*.{js,jsx,ts,tsx,json}":["prettier --write"]},packageManager:"pnpm@9.9.0",engines:{node:">=18.19.1"}},zr=async e=>{const n="G-LEYYSF0TEL",a="W-DlxLFIQnm1Wy6djNwPiQ",d={client_id:e,events:[{name:"install_chrome",params:{extension_version:ce==null?void 0:ce.version,user_number:e}}]},s=`https://www.google-analytics.com/mp/collect?measurement_id=${n}&api_secret=${a}&debug_mode=true`;fetch(s,{method:"POST",mode:"no-cors",headers:{"Content-Type":"application/json"},body:JSON.stringify(d)}).then(t=>{console.log("GA4 Debug response:",t)}).catch(t=>{console.error("Failed to send GA4 event:",t)})},Jr=()=>{var n;(n=chrome==null?void 0:chrome.runtime)==null||n.onMessage.addListener(async a=>{var d,s,t,r,i,o,c,l,m,p,g,_,u,R,I,M,O,S,A;if(a!=null&&a.name){if(a.name==="send-gclid-toltId"&&chrome.tabs.query({url:"https://web.whatsapp.com/*"},y=>{y.length>0&&y[0].id&&chrome.tabs.sendMessage(y[0].id,{message:"receive-gclid-toltId",gclid:a.gclid,toltId:a.toltId})}),a.name==="call-ga4-api-req"&&zr(a.data),a.name==="get-notifications-api"&&Wr(),a.name==="get-faqs-api"?Nr():a.name==="get-analytics"?Fr():a.name==="get-analytics-broadcast"&&Qr(a.data),[h.TEMPLATES.GET_BY_ID_REQ,h.TEMPLATES.GET_MULTIPLE_BY_IDS_REQ,h.QUICK_REPLY.GET_BY_ID_REQ].includes(a.name))ds(a.name,(d=a.data)==null?void 0:d.ids,((s=a.data)==null?void 0:s.source)||"");else if([h.TEMPLATES.GET_ALL_REQ,h.TEMPLATES.GET_QUICK_REPLIES_REQ].includes(a.name))cs(a.name,a==null?void 0:a.data);else if(a.name==="get-all-gpt-settings")hr();else if(a.name==="get-all-gpt-prompt")_r();else if(a.name==="edit-gpt-prompt-name-req")Or(a);else if(a.name==="get-all-gpt-faq")Me();else if(a.name==="create-faq")wr(a.data.question,a.data.answer,a.data.gptPromptId);else if(a.name==="remove-faq")Sr(a.id);else if(a.name==="remove-all-faqs")Rr(a);else if(a.name===h.TEMPLATES.DEL_REQ)ls(a);else if(a.name===h.TEMPLATES.DEL_FILE_REQ)ps(a);else if(a.name===h.TEMPLATES.DEL_ASSOCIATED_ITEMS_REQ)ms(a==null?void 0:a.data);else if(a.name===h.AUDIENCE.ADD_REQ)gs(a);else if(a.name===h.AUDIENCE.GET_ALL_REQ)us(a==null?void 0:a.data);else if(a.name===h.AUDIENCE.DEL_REQ)fs(a);else if(a.name===h.AUDIENCE.EDIT_REQ)hs(a);else if(a.name===h.AUDIENCE.EDIT_TITLE_REQ)ys(a);else if(a.name===h.SMART_INBOX.ADD_REQ)vs(a);else if(a.name===h.SMART_INBOX.GET_ALL_CHATS_WITH_LABELS_REQ)Ps();else if(a.name===h.SMART_INBOX.GET_ALL_REQ)Ns();else if(a.name===h.SMART_INBOX.GET)Se(a);else if(a.name===h.SMART_INBOX.DEL_REQ)Se(a);else if(a.name===h.SMART_INBOX.REMOVE_CHAT_FROM_LABEL_REQ)Re(a);else if(a.name===h.SMART_INBOX.EDIT_REQ)Cs(a);else if(a.name===h.SMART_INBOX.EDIT_TITLE_REQ)Bs(a);else if(a.name===h.SMART_INBOX.UPDATE_ALARM_AND_TIME_REQ)we((t=a==null?void 0:a.data)==null?void 0:t.chatId,(r=a==null?void 0:a.data)==null?void 0:r.snoozeTime);else if(a.name===h.BROADCAST.SCHEDULE_REQ)Q(a.data);else if(a.name===h.BROADCAST.EDIT_REQ)Es(a);else if(a.name===h.BROADCAST.EDIT_TITLE_REQ)Ts(a);else if(a.name===h.BROADCAST.GET_ALL_REQ)Rs((i=a==null?void 0:a.data)==null?void 0:i.pageNo);else if(a.name===h.BROADCAST.DEL_REQ)As(a);else if(a.name===h.BROADCAST.DEL_MULTIPLE_REQ)ws(a);else if(a.name===h.BROADCAST.DEL_ALARM_REQ)x((o=a==null?void 0:a.data)==null?void 0:o.alarmId);else if(a.name===h.BROADCAST.GET_BY_ID_REQ)Ss((c=a.data)==null?void 0:c.id);else if(a.name==="start-free-trail-api")as(a.phoneNumber);else if(a.name==="get-user-tier-api")chrome.storage.local.get(["canAccess","accessToken"],async y=>{y.canAccess&&ss(y.accessToken)});else if(a.name==="user-license-key-api")rs(a);else if(a.name===h.WORKFLOWS.ADD_REQ)Is(a==null?void 0:a.data);else if(a.name===h.WORKFLOWS.GET_ALL_REQ)Os();else if(a.name===h.WORKFLOWS.DEL_REQ)Ms(a);else if(a.name===h.WORKFLOWS.EDIT_REQ)$s(a==null?void 0:a.data);else if(a.name===h.WORKFLOWS.EDIT_TITLE_REQ)ks(a);else if(a.name===h.WORKFLOWS.INCREMENT_WORKFLOW_COUNT_REQ)Ls((l=a==null?void 0:a.data)==null?void 0:l.id);else if(a.name===h.WORKFLOWS.GET_WORKFLOW_STATS_REQ)Ds(a);else if(a.name===h.REMINDER.GET_ALL_REQ)Qs();else if(a.name===h.REMINDER.ADD_REQ)xs(a==null?void 0:a.data);else if(a.name===h.REMINDER.EDIT_REQ)Ie(a==null?void 0:a.data);else if(a.name===h.REMINDER.DEL_REQ)Ws(a==null?void 0:a.data);else if(a.name===h.REMINDER.MARK_REMINDER_READ_REQ)js(a==null?void 0:a.data);else if(a.name===h.REMINDER.MARK_REMINDER_UNREAD_REQ)Gs(a==null?void 0:a.data);else if(a.name===h.REMINDER.REMOVE_OLD_REMINDERS_REQ)Fs();else if(a.name===h.SCHEDULE.GET_ALL_REQ)Ks(a==null?void 0:a.data);else if(a.name===h.SCHEDULE.ADD_REQ)zs(a==null?void 0:a.data);else if(a.name===h.SCHEDULE.EDIT_REQ)Js(a==null?void 0:a.data);else if(a.name===h.SCHEDULE.DEL_REQ)$e(a==null?void 0:a.data);else if(a.name===h.SCHEDULE.REMOVE_ALL_MESSAGES_BY_CHAT_ID_REQ)Hs(a==null?void 0:a.data);else if(a.name==="feature-rating-api")jr(a);else if(a.name==="feature-feedback-api")Gr(a);else if(a.name==="save-user-note-api")Pr(a);else if(a.name==="update-user-note-api")Ur(a);else if(a.name==="delete-user-note-api")xr(a);else if(a.name=="get-all-user-note-api")ae();else if((a==null?void 0:a.name)==="email-verification-api")os((m=a.data)==null?void 0:m.email);else if((a==null?void 0:a.name)==="verification-otp-api")is((p=a.data)==null?void 0:p.name,(g=a.data)==null?void 0:g.email,(_=a.data)==null?void 0:_.phoneNumber,(u=a.data)==null?void 0:u.privacyPolicy,(R=a.data)==null?void 0:R.newsLetter,(I=a.data)==null?void 0:I.otp,(M=a.data)==null?void 0:M.platformType);else if((a==null?void 0:a.name)==="validate-and-save-gpt-settings")Er(a.data);else if((a==null?void 0:a.name)==="retrieve-gpt-settings")Ar();else if((a==null?void 0:a.name)==="delete-gpt-data")kr(a);else if((a==null?void 0:a.name)==="delete-gpt-prompt-data")Mr(a);else if((a==null?void 0:a.name)==="get-gpt-key-res-api")ne(a);else if((a==null?void 0:a.name)==="get-chat-summary-req")dr(a);else if((a==null?void 0:a.name)==="get-chat-follow-up-req")lr(a);else if(a.name==="save-gpt-prompt")ke(a.data);else if(a.name==="update-gpt-prompt")ke(a.data);else if(a.name==="retrieve-gpt-prompt")yr();else if(a.name==="retrieve-gpt-prompts")fr();else if(a.name=="update-default-prompt-req")Lr(a);else if(a.name=="retrieve-hubspot-token")Br();else if(a.name==="validate-hubspot-token")vr(a.token).then(y=>{chrome.tabs.query({url:"https://web.whatsapp.com/*"},function(f){var w;f!=null&&f.length&&f[0].id&&chrome.tabs.sendMessage((w=f[0])==null?void 0:w.id,{message:"hubspot-token-validation-res",data:{response:y!=null&&y.isValid?"HubSpot token validated successfully":y.error,accessToken:y.accessToken||""},type:y.isValid?"success":"error"})})});else if(a.name==="create-hubspot-contact"){if(!a.contactDetails||!((O=a==null?void 0:a.contactDetails)!=null&&O.phone)){e({message:"hubspot-contact-creation-res",data:{message:"Phone number is missing in the request"},type:"error"});return}Dr(a).then(y=>{e({message:"hubspot-contact-creation-res",data:y,type:y==null?void 0:y.type})})}else if(a.name==="get-hubspot-contact"){const y=await new Promise(f=>{chrome.storage.local.get(["hubspotToken"],w=>{f(w==null?void 0:w.hubspotToken)})});y?br(y,a.phoneNumber).then(f=>{chrome.tabs.query({url:"https://web.whatsapp.com/*"},function(w){var $;w!=null&&w.length&&w[0].id&&chrome.tabs.sendMessage(($=w[0])==null?void 0:$.id,{message:"hubspot-contact-details-res",data:f})})}):chrome.tabs.query({url:"https://web.whatsapp.com/*"},function(f){var w;f!=null&&f.length&&f[0].id&&chrome.tabs.sendMessage((w=f[0])==null?void 0:w.id,{message:"hubspot-contact-details-res",data:{exists:!1,error:"HubSpot token not found"}})})}else a.name==="validate-airtable-token"?qs(a.token):a.name==="get-airtable-tables"?er(a.baseId):a.name==="set-airtable-table"?ar(a.tableId,a.columns):a.name==="create-airtable-record"?sr(a.recordData):a.name==="get-airtable-record"?rr(a.phoneNumber):a.name==="delete-airtable-record"?tr(a.recordId):a.name=="retrieve-airtable-token"?nr():a.name==="get-gpt-key-res-api"&&ne(a);if(a.name==="get-gpt-rephrase-res-api"&&ne(a),(a==null?void 0:a.name)==="get-access-token"){const y=a.data;chrome.tabs.query({url:"https://wawcd.com/*"},f=>{f.length&&f[0].id&&chrome.tabs.sendMessage(f[0].id,{messageName:"receive-phone-number",phoneNumber:y})}),ts(a)}(a==null?void 0:a.name)===h.BROADCAST.DELETE_ALARM_REQ&&x((S=a==null?void 0:a.data)==null?void 0:S.alarmId),a.name==="set-promo-modal-alarm-req"&&chrome.alarms.create("promoModalAlarm",{delayInMinutes:(A=a==null?void 0:a.data)==null?void 0:A.data})}});function e(a){chrome.tabs.query({url:"https://web.whatsapp.com/*"},function(d){d!=null&&d.length&&d[0].id&&chrome.tabs.sendMessage(d[0].id,a)})}};Ge.get().then(e=>{console.log("theme",e)}),console.log("background loaded"),chrome.runtime.onInstalled.addListener(e=>{chrome.tabs.query({url:"https://web.whatsapp.com/*"},function(d){var s,t,r,i;d!=null&&d.length&&((s=d[0])!=null&&s.id)?(chrome.tabs.reload((t=d[0])==null?void 0:t.id),chrome.tabs.update((r=d[0])==null?void 0:r.id,{active:!0}),n((i=d[0])==null?void 0:i.id)):chrome.tabs.create({url:"https://web.whatsapp.com/",active:!0},o=>{o!=null&&o.id&&n(o==null?void 0:o.id)})});function n(d){function s(t,r){t===d&&(r==null?void 0:r.status)==="complete"&&(chrome.tabs.sendMessage(d,{message:"wawcd-installed"}),chrome.tabs.onUpdated.removeListener(s))}chrome.tabs.onUpdated.addListener(s)}const a=(e==null?void 0:e.reason)==="install"?"https://wawcd.com/":"https://wawcd.com/changelog/";chrome.tabs.query({url:a},function(d){var s,t,r;d!=null&&d.length&&((s=d[0])!=null&&s.id)?(chrome.tabs.reload((t=d[0])==null?void 0:t.id),chrome.tabs.update((r=d[0])==null?void 0:r.id,{active:!1})):chrome.tabs.create({url:a,active:!1})}),chrome.runtime.setUninstallURL&&chrome.runtime.setUninstallURL("https://wawcd.com/uninstall/")}),chrome.tabs.onUpdated.addListener(function(e,n,a){chrome.tabs.query({active:!0,currentWindow:!0},function(){n.status==="complete"&&a.active&&chrome.storage.local.get(["accessToken"],d=>{chrome.tabs.query({active:!0,currentWindow:!0},s=>{var t,r;(t=s[0])!=null&&t.id&&chrome.tabs.sendMessage((r=s[0])==null?void 0:r.id,{message:"save-access-token",accessToken:(d==null?void 0:d.accessToken)||null})})})})}),chrome.action.onClicked.addListener(()=>{chrome.tabs.query({url:"https://web.whatsapp.com/*"},function(e){var n,a;e!=null&&e.length&&((n=e[0])!=null&&n.id)?chrome.tabs.update((a=e[0])==null?void 0:a.id,{active:!0}):chrome.tabs.create({url:"https://web.whatsapp.com/",active:!0})}),chrome.tabs.query({active:!0,currentWindow:!0},e=>{const n=e[0];n&&(n!=null&&n.id)&&chrome.tabs.sendMessage(n==null?void 0:n.id,{message:"clicked-browser-action"})})}),chrome.alarms.onAlarm.addListener(e=>{var n,a,d;(e==null?void 0:e.name)==="promoModalAlarm"?chrome.tabs.query({url:"https://web.whatsapp.com/*"},s=>{var t;s!=null&&s.length&&s[0].id&&chrome.tabs.sendMessage((t=s==null?void 0:s[0])==null?void 0:t.id,{message:"open-promo-modal-res"})}):(n=e==null?void 0:e.name)!=null&&n.startsWith("snooze-")?Ys(e==null?void 0:e.name):(a=e==null?void 0:e.name)!=null&&a.startsWith("reminder-")?Xs(e==null?void 0:e.name):(d=e==null?void 0:e.name)!=null&&d.startsWith("schedule-")?Zs(e==null?void 0:e.name):Vs(e==null?void 0:e.name)}),Jr()})();
