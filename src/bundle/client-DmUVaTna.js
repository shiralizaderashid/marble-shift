import{D as xn,s as aa,h as la,R as ca,w as ai,a as li,L as ha}from"./main-Bug1dI3K.js";import{b as ft,a as On}from"./course-BZRGqe6Y.js";const Mn={apiKey:"AIzaSyC3_zhCewUxRHrZTharfeE4l4CYCQ6ZkKA",authDomain:"marble-shift-mp-1238.firebaseapp.com",databaseURL:"https://marble-shift-mp-1238-default-rtdb.europe-west1.firebasedatabase.app",projectId:"marble-shift-mp-1238",storageBucket:"marble-shift-mp-1238.firebasestorage.app",messagingSenderId:"1072718571391",appId:"1:1072718571391:web:6953bf5dec2c24fd0c1c4a"},Cs="ms_firebase_config_v1";function Ke(n){return!!(n&&typeof n=="object"&&typeof n.databaseURL=="string"&&/^https:\/\/[a-z0-9.-]+(firebaseio\.com|firebasedatabase\.app)\/?$/i.test(n.databaseURL.trim()))}function hr(n){if(!n||typeof n!="string")return null;const e=n.trim();if(!e)return null;if(/^https?:\/\//i.test(e)){const o={databaseURL:e.replace(/\/+$/,"")};return Ke(o)?o:null}const t=e.indexOf("{"),s=e.lastIndexOf("}");if(t===-1||s<=t)return null;let i=e.slice(t,s+1);try{const r=JSON.parse(i);return r.databaseURL&&(r.databaseURL=String(r.databaseURL).trim().replace(/\/+$/,"")),Ke(r)?r:null}catch{try{const r=i.replace(/\/\/[^\n]*/g,"").replace(/\/\*[\s\S]*?\*\//g,"").replace(/(['"])?([a-zA-Z0-9_]+)\1\s*:/g,'"$2":').replace(/'([^']*)'/g,'"$1"').replace(/,\s*}/g,"}"),o=JSON.parse(r);return o.databaseURL&&(o.databaseURL=String(o.databaseURL).trim().replace(/\/+$/,"")),Ke(o)?o:null}catch{return null}}}function ci(){try{const e=new URLSearchParams(location.search).get("fb");if(e){const t=hr(e);if(t)return ur(t),t}}catch{}try{const n=localStorage.getItem(Cs);if(n){const e=JSON.parse(n);if(Ke(e))return e}}catch{}return Ke(Mn)?{...Mn,databaseURL:Mn.databaseURL.trim().replace(/\/+$/,"")}:null}function ur(n){if(!Ke(n))return!1;const e={...n,databaseURL:n.databaseURL.trim().replace(/\/+$/,"")};try{localStorage.setItem(Cs,JSON.stringify(e))}catch{}return!0}function ua(){try{localStorage.removeItem(Cs)}catch{}}const da=()=>{};var hi={};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const dr={NODE_ADMIN:!1,SDK_VERSION:"${JSCORE_VERSION}"};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const p=function(n,e){if(!n)throw ot(e)},ot=function(n){return new Error("Firebase Database ("+dr.SDK_VERSION+") INTERNAL ASSERT FAILED: "+n)};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const fr=function(n){const e=[];let t=0;for(let s=0;s<n.length;s++){let i=n.charCodeAt(s);i<128?e[t++]=i:i<2048?(e[t++]=i>>6|192,e[t++]=i&63|128):(i&64512)===55296&&s+1<n.length&&(n.charCodeAt(s+1)&64512)===56320?(i=65536+((i&1023)<<10)+(n.charCodeAt(++s)&1023),e[t++]=i>>18|240,e[t++]=i>>12&63|128,e[t++]=i>>6&63|128,e[t++]=i&63|128):(e[t++]=i>>12|224,e[t++]=i>>6&63|128,e[t++]=i&63|128)}return e},fa=function(n){const e=[];let t=0,s=0;for(;t<n.length;){const i=n[t++];if(i<128)e[s++]=String.fromCharCode(i);else if(i>191&&i<224){const r=n[t++];e[s++]=String.fromCharCode((i&31)<<6|r&63)}else if(i>239&&i<365){const r=n[t++],o=n[t++],a=n[t++],l=((i&7)<<18|(r&63)<<12|(o&63)<<6|a&63)-65536;e[s++]=String.fromCharCode(55296+(l>>10)),e[s++]=String.fromCharCode(56320+(l&1023))}else{const r=n[t++],o=n[t++];e[s++]=String.fromCharCode((i&15)<<12|(r&63)<<6|o&63)}}return e.join("")},Es={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();const t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,s=[];for(let i=0;i<n.length;i+=3){const r=n[i],o=i+1<n.length,a=o?n[i+1]:0,l=i+2<n.length,c=l?n[i+2]:0,u=r>>2,h=(r&3)<<4|a>>4;let d=(a&15)<<2|c>>6,m=c&63;l||(m=64,o||(d=64)),s.push(t[u],t[h],t[d],t[m])}return s.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(fr(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):fa(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();const t=e?this.charToByteMapWebSafe_:this.charToByteMap_,s=[];for(let i=0;i<n.length;){const r=t[n.charAt(i++)],a=i<n.length?t[n.charAt(i)]:0;++i;const c=i<n.length?t[n.charAt(i)]:64;++i;const h=i<n.length?t[n.charAt(i)]:64;if(++i,r==null||a==null||c==null||h==null)throw new pa;const d=r<<2|a>>4;if(s.push(d),c!==64){const m=a<<4&240|c>>2;if(s.push(m),h!==64){const v=c<<6&192|h;s.push(v)}}}return s},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}};class pa extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const pr=function(n){const e=fr(n);return Es.encodeByteArray(e,!0)},Jt=function(n){return pr(n).replace(/\./g,"")},Xn=function(n){try{return Es.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function _a(n){return _r(void 0,n)}function _r(n,e){if(!(e instanceof Object))return e;switch(e.constructor){case Date:const t=e;return new Date(t.getTime());case Object:n===void 0&&(n={});break;case Array:n=[];break;default:return e}for(const t in e)!e.hasOwnProperty(t)||!ma(t)||(n[t]=_r(n[t],e[t]));return n}function ma(n){return n!=="__proto__"}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ga(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ya=()=>ga().__FIREBASE_DEFAULTS__,va=()=>{if(typeof process>"u"||typeof hi>"u")return;const n=hi.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},ba=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]|::1)$/i,Ca=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]):(\d{1,5})$/i,ui=new Set;function Ln(n){ui.has(n)||(ui.add(n),console.warn(`[@firebase/util] ${n}`))}function Ea(n){if(typeof n!="string")return!1;const e=Ca.exec(n);if(!e)return!1;const t=Number(e[1]);return t>=1&&t<=65535}function wa(n){if(!n||typeof n!="object"||Array.isArray(n))return;const e=n;if("forceEnvironment"in e&&(Ln("Ignoring `forceEnvironment` in the __FIREBASE_DEFAULTS__ cookie."),delete e.forceEnvironment),"emulatorHosts"in e){const t=typeof location<"u"&&location?location.hostname:document.location?.hostname;if(!t||!ba.test(t))Ln(`Ignoring \`emulatorHosts\` in the __FIREBASE_DEFAULTS__ cookie because '${t||"unknown"}' is not a loopback address, so the SDK will connect to production services. Call connect*Emulator() to use the emulators here.`),delete e.emulatorHosts;else if(!e.emulatorHosts||typeof e.emulatorHosts!="object"||Array.isArray(e.emulatorHosts))delete e.emulatorHosts;else{for(const s of Object.keys(e.emulatorHosts)){const i=e.emulatorHosts[s];Ea(i)||(Ln(`Ignoring \`emulatorHosts.${s}\` in the __FIREBASE_DEFAULTS__ cookie because '${String(i)}' is not a loopback host, so '${s}' will connect to production. Call connect*Emulator() to use an emulator on another host.`),delete e.emulatorHosts[s])}Object.keys(e.emulatorHosts).length===0&&delete e.emulatorHosts}}return Object.keys(e).length>0?e:void 0}const Sa=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=n&&Xn(n[1]);return e?wa(JSON.parse(e)):void 0},mr=()=>{try{return da()||ya()||va()||Sa()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},Ia=n=>mr()?.emulatorHosts?.[n],Ta=n=>{const e=Ia(n);if(!e)return;const t=e.lastIndexOf(":");if(t<=0||t+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);const s=parseInt(e.substring(t+1),10);return e[0]==="["?[e.substring(1,t-1),s]:[e.substring(0,t),s]},gr=()=>mr()?.config;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pe{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,s)=>{t?this.reject(t):this.resolve(s),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,s))}}}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ra(n,e){if(n.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const t={alg:"none",type:"JWT"},s=e||"demo-project",i=n.iat||0,r=n.sub||n.user_id;if(!r)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const o={iss:`https://securetoken.google.com/${s}`,aud:s,iat:i,exp:i+3600,auth_time:i,sub:r,user_id:r,firebase:{sign_in_provider:"custom",identities:{}},...n};return[Jt(JSON.stringify(t)),Jt(JSON.stringify(o)),""].join(".")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Na(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function yr(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Na())}function ka(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function Aa(){return dr.NODE_ADMIN===!0}function Da(){try{return typeof indexedDB=="object"}catch{return!1}}function Pa(){return new Promise((n,e)=>{try{let t=!0;const s="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(s);i.onsuccess=()=>{i.result.close(),t||self.indexedDB.deleteDatabase(s),n(!0)},i.onupgradeneeded=()=>{t=!1},i.onerror=()=>{e(i.error?.message||"")}}catch(t){e(t)}})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const xa="FirebaseError";class Lt extends Error{constructor(e,t,s){super(t),this.code=e,this.customData=s,this.name=xa,Object.setPrototypeOf(this,Lt.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,vr.prototype.create)}}class vr{constructor(e,t,s){this.service=e,this.serviceName=t,this.errors=s}create(e,...t){const s=t[0]||{},i=`${this.service}/${e}`,r=this.errors[e],o=r?Oa(r,s):"Error",a=`${this.serviceName}: ${o} (${i}).`;return new Lt(i,a,s)}}function Oa(n,e){try{let t=0,s="";for(;t<n.length;){const i=n.indexOf("{$",t);if(i===-1){s+=n.substring(t);break}const r=n.indexOf("}",i+2);if(r===-1){s+=n.substring(t);break}const o=n.substring(i+2,r),a=e[o];s+=n.substring(t,i)+(a!=null?String(a):`<${o}?>`),t=r+1}return s}catch{return n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function It(n){return JSON.parse(n)}function G(n){return JSON.stringify(n)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const br=function(n){let e={},t={},s={},i="";try{const r=n.split(".");e=It(Xn(r[0])||""),t=It(Xn(r[1])||""),i=r[2],s=t.d||{},delete t.d}catch{}return{header:e,claims:t,data:s,signature:i}},Ma=function(n){const e=br(n),t=e.claims;return!!t&&typeof t=="object"&&t.hasOwnProperty("iat")},La=function(n){const e=br(n).claims;return typeof e=="object"&&e.admin===!0};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function _e(n,e){return Object.prototype.hasOwnProperty.call(n,e)}function Ze(n,e){if(Object.prototype.hasOwnProperty.call(n,e))return n[e]}function Zn(n){for(const e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}function Xt(n,e,t){const s={};for(const i in n)Object.prototype.hasOwnProperty.call(n,i)&&(s[i]=e.call(t,n[i],i,n));return s}function Zt(n,e){if(n===e)return!0;const t=Object.keys(n),s=Object.keys(e);for(const i of t){if(!s.includes(i))return!1;const r=n[i],o=e[i];if(di(r)&&di(o)){if(!Zt(r,o))return!1}else if(r!==o)return!1}for(const i of s)if(!t.includes(i))return!1;return!0}function di(n){return n!==null&&typeof n=="object"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Fa(n){const e=[];for(const[t,s]of Object.entries(n))Array.isArray(s)?s.forEach(i=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(i))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(s));return e.length?"&"+e.join("&"):""}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $a{constructor(){this.chain_=[],this.buf_=[],this.W_=[],this.pad_=[],this.inbuf_=0,this.total_=0,this.blockSize=512/8,this.pad_[0]=128;for(let e=1;e<this.blockSize;++e)this.pad_[e]=0;this.reset()}reset(){this.chain_[0]=1732584193,this.chain_[1]=4023233417,this.chain_[2]=2562383102,this.chain_[3]=271733878,this.chain_[4]=3285377520,this.inbuf_=0,this.total_=0}compress_(e,t){t||(t=0);const s=this.W_;if(typeof e=="string")for(let h=0;h<16;h++)s[h]=e.charCodeAt(t)<<24|e.charCodeAt(t+1)<<16|e.charCodeAt(t+2)<<8|e.charCodeAt(t+3),t+=4;else for(let h=0;h<16;h++)s[h]=e[t]<<24|e[t+1]<<16|e[t+2]<<8|e[t+3],t+=4;for(let h=16;h<80;h++){const d=s[h-3]^s[h-8]^s[h-14]^s[h-16];s[h]=(d<<1|d>>>31)&4294967295}let i=this.chain_[0],r=this.chain_[1],o=this.chain_[2],a=this.chain_[3],l=this.chain_[4],c,u;for(let h=0;h<80;h++){h<40?h<20?(c=a^r&(o^a),u=1518500249):(c=r^o^a,u=1859775393):h<60?(c=r&o|a&(r|o),u=2400959708):(c=r^o^a,u=3395469782);const d=(i<<5|i>>>27)+c+l+u+s[h]&4294967295;l=a,a=o,o=(r<<30|r>>>2)&4294967295,r=i,i=d}this.chain_[0]=this.chain_[0]+i&4294967295,this.chain_[1]=this.chain_[1]+r&4294967295,this.chain_[2]=this.chain_[2]+o&4294967295,this.chain_[3]=this.chain_[3]+a&4294967295,this.chain_[4]=this.chain_[4]+l&4294967295}update(e,t){if(e==null)return;t===void 0&&(t=e.length);const s=t-this.blockSize;let i=0;const r=this.buf_;let o=this.inbuf_;for(;i<t;){if(o===0)for(;i<=s;)this.compress_(e,i),i+=this.blockSize;if(typeof e=="string"){for(;i<t;)if(r[o]=e.charCodeAt(i),++o,++i,o===this.blockSize){this.compress_(r),o=0;break}}else for(;i<t;)if(r[o]=e[i],++o,++i,o===this.blockSize){this.compress_(r),o=0;break}}this.inbuf_=o,this.total_+=t}digest(){const e=[];let t=this.total_*8;this.inbuf_<56?this.update(this.pad_,56-this.inbuf_):this.update(this.pad_,this.blockSize-(this.inbuf_-56));for(let i=this.blockSize-1;i>=56;i--)this.buf_[i]=t&255,t/=256;this.compress_(this.buf_);let s=0;for(let i=0;i<5;i++)for(let r=24;r>=0;r-=8)e[s]=this.chain_[i]>>r&255,++s;return e}}function et(n,e){return`${n} failed: ${e} argument `}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ba=function(n){const e=[];let t=0;for(let s=0;s<n.length;s++){let i=n.charCodeAt(s);if(i>=55296&&i<=56319){const r=i-55296;s++,p(s<n.length,"Surrogate pair missing trail surrogate.");const o=n.charCodeAt(s)-56320;i=65536+(r<<10)+o}i<128?e[t++]=i:i<2048?(e[t++]=i>>6|192,e[t++]=i&63|128):i<65536?(e[t++]=i>>12|224,e[t++]=i>>6&63|128,e[t++]=i&63|128):(e[t++]=i>>18|240,e[t++]=i>>12&63|128,e[t++]=i>>6&63|128,e[t++]=i&63|128)}return e},_n=function(n){let e=0;for(let t=0;t<n.length;t++){const s=n.charCodeAt(t);s<128?e++:s<2048?e+=2:s>=55296&&s<=56319?(e+=4,t++):e+=3}return e};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ve(n){return n&&n._delegate?n._delegate:n}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Cr(n){try{return(n.startsWith("http://")||n.startsWith("https://")?new URL(n).hostname:n).endsWith(".cloudworkstations.dev")}catch{return!1}}async function Ua(n){return(await fetch(n,{credentials:"include"})).ok}class Tt{constructor(e,t,s){this.name=e,this.instanceFactory=t,this.type=s,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Le="[DEFAULT]";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Wa{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){const s=new pe;if(this.instancesDeferred.set(t,s),this.isInitialized(t)||this.shouldAutoInitialize())try{const i=this.getOrInitializeService({instanceIdentifier:t});i&&s.resolve(i)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){const t=this.normalizeInstanceIdentifier(e?.identifier),s=e?.optional??!1;if(this.isInitialized(t)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:t})}catch(i){if(s)return null;throw i}else{if(s)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(Va(e))try{this.getOrInitializeService({instanceIdentifier:Le})}catch{}for(const[t,s]of this.instancesDeferred.entries()){const i=this.normalizeInstanceIdentifier(t);try{const r=this.getOrInitializeService({instanceIdentifier:i});s.resolve(r)}catch{}}}}clearInstance(e=Le){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Le){return this.instances.has(e)}getOptions(e=Le){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:t={}}=e,s=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(s))throw Error(`${this.name}(${s}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const i=this.getOrInitializeService({instanceIdentifier:s,options:t});for(const[r,o]of this.instancesDeferred.entries()){const a=this.normalizeInstanceIdentifier(r);s===a&&o.resolve(i)}return i}onInit(e,t){const s=this.normalizeInstanceIdentifier(t),i=this.onInitCallbacks.get(s)??new Set;i.add(e),this.onInitCallbacks.set(s,i);const r=this.instances.get(s);return r&&e(r,s),()=>{i.delete(e)}}invokeOnInitCallbacks(e,t){const s=this.onInitCallbacks.get(t);if(s)for(const i of s)try{i(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let s=this.instances.get(e);if(!s&&this.component&&(s=this.component.instanceFactory(this.container,{instanceIdentifier:Ha(e),options:t}),this.instances.set(e,s),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(s,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,s)}catch{}return s||null}normalizeInstanceIdentifier(e=Le){return this.component?this.component.multipleInstances?e:Le:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function Ha(n){return n===Le?void 0:n}function Va(n){return n.instantiationMode==="EAGER"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class za{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const t=new Wa(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var fi;(function(n){n.LAZY="LAZY",n.EAGER="EAGER",n.EXPLICIT="EXPLICIT"})(fi||(fi={}));var pi;(function(n){n.PUBLIC="PUBLIC",n.PRIVATE="PRIVATE",n.VERSION="VERSION"})(pi||(pi={}));/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var M;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(M||(M={}));const ja={debug:M.DEBUG,verbose:M.VERBOSE,info:M.INFO,warn:M.WARN,error:M.ERROR,silent:M.SILENT},Ga=M.INFO,qa={[M.DEBUG]:"log",[M.VERBOSE]:"log",[M.INFO]:"info",[M.WARN]:"warn",[M.ERROR]:"error"},Ya=(n,e,...t)=>{if(e<n.logLevel)return;const s=new Date().toISOString(),i=qa[e];if(i)console[i](`[${s}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class Er{constructor(e){this.name=e,this._logLevel=Ga,this._logHandler=Ya,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in M))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?ja[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,M.DEBUG,...e),this._logHandler(this,M.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,M.VERBOSE,...e),this._logHandler(this,M.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,M.INFO,...e),this._logHandler(this,M.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,M.WARN,...e),this._logHandler(this,M.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,M.ERROR,...e),this._logHandler(this,M.ERROR,...e)}}const Ka=(n,e)=>e.some(t=>n instanceof t);let _i,mi;function Qa(){return _i||(_i=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function Ja(){return mi||(mi=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const wr=new WeakMap,es=new WeakMap,Sr=new WeakMap,Fn=new WeakMap,ws=new WeakMap;function Xa(n){const e=new Promise((t,s)=>{const i=()=>{n.removeEventListener("success",r),n.removeEventListener("error",o)},r=()=>{t(Ie(n.result)),i()},o=()=>{s(n.error),i()};n.addEventListener("success",r),n.addEventListener("error",o)});return e.then(t=>{t instanceof IDBCursor&&wr.set(t,n)}).catch(()=>{}),ws.set(e,n),e}function Za(n){if(es.has(n))return;const e=new Promise((t,s)=>{const i=()=>{n.removeEventListener("complete",r),n.removeEventListener("error",o),n.removeEventListener("abort",o)},r=()=>{t(),i()},o=()=>{s(n.error||new DOMException("AbortError","AbortError")),i()};n.addEventListener("complete",r),n.addEventListener("error",o),n.addEventListener("abort",o)});es.set(n,e)}let ts={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return es.get(n);if(e==="objectStoreNames")return n.objectStoreNames||Sr.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return Ie(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function el(n){ts=n(ts)}function tl(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){const s=n.call($n(this),e,...t);return Sr.set(s,e.sort?e.sort():[e]),Ie(s)}:Ja().includes(n)?function(...e){return n.apply($n(this),e),Ie(wr.get(this))}:function(...e){return Ie(n.apply($n(this),e))}}function nl(n){return typeof n=="function"?tl(n):(n instanceof IDBTransaction&&Za(n),Ka(n,Qa())?new Proxy(n,ts):n)}function Ie(n){if(n instanceof IDBRequest)return Xa(n);if(Fn.has(n))return Fn.get(n);const e=nl(n);return e!==n&&(Fn.set(n,e),ws.set(e,n)),e}const $n=n=>ws.get(n);function sl(n,e,{blocked:t,upgrade:s,blocking:i,terminated:r}={}){const o=indexedDB.open(n,e),a=Ie(o);return s&&o.addEventListener("upgradeneeded",l=>{s(Ie(o.result),l.oldVersion,l.newVersion,Ie(o.transaction),l)}),t&&o.addEventListener("blocked",l=>t(l.oldVersion,l.newVersion,l)),a.then(l=>{r&&l.addEventListener("close",()=>r()),i&&l.addEventListener("versionchange",c=>i(c.oldVersion,c.newVersion,c))}).catch(()=>{}),a}const il=["get","getKey","getAll","getAllKeys","count"],rl=["put","add","delete","clear"],Bn=new Map;function gi(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if(Bn.get(e))return Bn.get(e);const t=e.replace(/FromIndex$/,""),s=e!==t,i=rl.includes(t);if(!(t in(s?IDBIndex:IDBObjectStore).prototype)||!(i||il.includes(t)))return;const r=async function(o,...a){const l=this.transaction(o,i?"readwrite":"readonly");let c=l.store;return s&&(c=c.index(a.shift())),(await Promise.all([c[t](...a),i&&l.done]))[0]};return Bn.set(e,r),r}el(n=>({...n,get:(e,t,s)=>gi(e,t)||n.get(e,t,s),has:(e,t)=>!!gi(e,t)||n.has(e,t)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ol{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(al(t)){const s=t.getImmediate();return`${s.library}/${s.version}`}else return null}).filter(t=>t).join(" ")}}function al(n){return n.getComponent()?.type==="VERSION"}const ns="@firebase/app",yi="0.16.8";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const be=new Er("@firebase/app"),ll="@firebase/app-compat",cl="@firebase/analytics-compat",hl="@firebase/analytics",ul="@firebase/app-check-compat",dl="@firebase/app-check",fl="@firebase/auth",pl="@firebase/auth-compat",_l="@firebase/crashlytics",ml="@firebase/database",gl="@firebase/data-connect",yl="@firebase/database-compat",vl="@firebase/functions",bl="@firebase/functions-compat",Cl="@firebase/installations",El="@firebase/installations-compat",wl="@firebase/messaging",Sl="@firebase/messaging-compat",Il="@firebase/performance",Tl="@firebase/performance-compat",Rl="@firebase/remote-config",Nl="@firebase/remote-config-compat",kl="@firebase/storage",Al="@firebase/storage-compat",Dl="@firebase/firestore",Pl="@firebase/ai",xl="@firebase/firestore-compat",Ol="firebase",Ml="13.5.0";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ss="[DEFAULT]",Ll={[ns]:"fire-core",[ll]:"fire-core-compat",[hl]:"fire-analytics",[cl]:"fire-analytics-compat",[dl]:"fire-app-check",[ul]:"fire-app-check-compat",[fl]:"fire-auth",[pl]:"fire-auth-compat",[_l]:"fire-cls",[ml]:"fire-rtdb",[gl]:"fire-data-connect",[yl]:"fire-rtdb-compat",[vl]:"fire-fn",[bl]:"fire-fn-compat",[Cl]:"fire-iid",[El]:"fire-iid-compat",[wl]:"fire-fcm",[Sl]:"fire-fcm-compat",[Il]:"fire-perf",[Tl]:"fire-perf-compat",[Rl]:"fire-rc",[Nl]:"fire-rc-compat",[kl]:"fire-gcs",[Al]:"fire-gcs-compat",[Dl]:"fire-fst",[xl]:"fire-fst-compat",[Pl]:"fire-vertex","fire-js":"fire-js",[Ol]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Be=new Map,is=new Map,rs=new Map;function vi(n,e){try{n.container.addComponent(e)}catch(t){be.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function en(n){const e=n.name;if(rs.has(e))return be.debug(`There were multiple attempts to register component ${e}.`),!1;rs.set(e,n);for(const t of Be.values())vi(t,n);for(const t of is.values())vi(t,n);return!0}function Fl(n,e){const t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function $l(n){return n==null?!1:n.settings!==void 0}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Bl={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different {$mismatchedParam}. Existing: '{$oldValue}'. New: '{$newValue}'.","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},ge=new vr("app","Firebase",Bl);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ul{constructor(e,t,s){this._isDeleted=!1,this._options={...e},this._config={...t},this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=s,this.container.addComponent(new Tt("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw ge.create("app-deleted",{appName:this._name})}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Wl=Ml;function Ir(n,e={}){let t=n;typeof e!="object"&&(e={name:e});const s={name:ss,automaticDataCollectionEnabled:!0,...e},i=s.name;if(typeof i!="string"||!i)throw ge.create("bad-app-name",{appName:String(i)});if(t||(t=gr()),!t)throw ge.create("no-options");const r=Be.get(i);if(r)if(Zt(t,r.options)){if(Zt(s,r.config))return r;throw ge.create("duplicate-app",{appName:i,mismatchedParam:"config",oldValue:JSON.stringify(r.config),newValue:JSON.stringify(s)})}else throw ge.create("duplicate-app",{appName:i,mismatchedParam:"options",oldValue:JSON.stringify(r.options),newValue:JSON.stringify(t)});const o=new za(i);for(const l of rs.values())o.addComponent(l);const a=new Ul(t,s,o);return Be.set(i,a),a}function Hl(n=ss){const e=Be.get(n);if(!e&&n===ss&&gr())return Ir();if(!e)throw ge.create("no-app",{appName:n});return e}function Vl(){return Array.from(Be.values())}async function zl(n){let e=!1;const t=n.name;Be.has(t)?(e=!0,Be.delete(t)):is.has(t)&&n.decRefCount()<=0&&(is.delete(t),e=!0),e&&(await Promise.all(n.container.getProviders().map(s=>s.delete())),n.isDeleted=!0)}function Qe(n,e,t){let s=Ll[n]??n;t&&(s+=`-${t}`);const i=s.match(/\s|\//),r=e.match(/\s|\//);if(i||r){const o=[`Unable to register library "${s}" with version "${e}":`];i&&o.push(`library name "${s}" contains illegal characters (whitespace or "/")`),i&&r&&o.push("and"),r&&o.push(`version name "${e}" contains illegal characters (whitespace or "/")`),be.warn(o.join(" "));return}en(new Tt(`${s}-version`,()=>({library:s,version:e}),"VERSION"))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const jl="firebase-heartbeat-database",Gl=1,Rt="firebase-heartbeat-store";let Un=null;function Tr(){return Un||(Un=sl(jl,Gl,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(Rt)}catch(t){console.warn(t)}}}}).catch(n=>{throw ge.create("idb-open",{originalErrorMessage:n.message})})),Un}async function ql(n){try{const t=(await Tr()).transaction(Rt),s=await t.objectStore(Rt).get(Rr(n));return await t.done,s}catch(e){if(e instanceof Lt)be.warn(e.message);else{const t=ge.create("idb-get",{originalErrorMessage:e?.message});be.warn(t.message)}}}async function bi(n,e){try{const s=(await Tr()).transaction(Rt,"readwrite");await s.objectStore(Rt).put(e,Rr(n)),await s.done}catch(t){if(t instanceof Lt)be.warn(t.message);else{const s=ge.create("idb-set",{originalErrorMessage:t?.message});be.warn(s.message)}}}function Rr(n){return`${n.name}!${n.options.appId}`}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Yl=1024,Kl=30;class Ql{constructor(e){this.container=e,this._heartbeatsCache=null;const t=this.container.getProvider("app").getImmediate();this._storage=new Xl(t),this._heartbeatsCachePromise=this._storage.read().then(s=>(this._heartbeatsCache=s,s))}async triggerHeartbeat(){try{const t=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),s=Ci();if(this._heartbeatsCache?.heartbeats==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null)||this._heartbeatsCache.lastSentHeartbeatDate===s||this._heartbeatsCache.heartbeats.some(i=>i.date===s))return;if(this._heartbeatsCache.heartbeats.push({date:s,agent:t}),this._heartbeatsCache.heartbeats.length>Kl){const i=Zl(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(i,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(e){be.warn(e)}}async getHeartbeatsHeader(){try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null||this._heartbeatsCache.heartbeats.length===0)return"";const e=Ci(),{heartbeatsToSend:t,unsentEntries:s}=Jl(this._heartbeatsCache.heartbeats),i=Jt(JSON.stringify({version:2,heartbeats:t}));return this._heartbeatsCache.lastSentHeartbeatDate=e,s.length>0?(this._heartbeatsCache.heartbeats=s,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),i}catch(e){return be.warn(e),""}}}function Ci(){return new Date().toISOString().substring(0,10)}function Jl(n,e=Yl){const t=[];let s=n.slice();for(const i of n){const r=t.find(o=>o.agent===i.agent);if(r){if(r.dates.push(i.date),Ei(t)>e){r.dates.pop();break}}else if(t.push({agent:i.agent,dates:[i.date]}),Ei(t)>e){t.pop();break}s=s.slice(1)}return{heartbeatsToSend:t,unsentEntries:s}}class Xl{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return Da()?Pa().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const t=await ql(this.app);return t?.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){const s=await this.read();return bi(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??s.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){const s=await this.read();return bi(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??s.lastSentHeartbeatDate,heartbeats:[...s.heartbeats,...e.heartbeats]})}else return}}function Ei(n){return Jt(JSON.stringify({version:2,heartbeats:n})).length}function Zl(n){if(n.length===0)return-1;let e=0,t=n[0].date;for(let s=1;s<n.length;s++)n[s].date<t&&(t=n[s].date,e=s);return e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ec(n){en(new Tt("platform-logger",e=>new ol(e),"PRIVATE")),en(new Tt("heartbeat",e=>new Ql(e),"PRIVATE")),Qe(ns,yi,n),Qe(ns,yi,"esm2020"),Qe("fire-js","")}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ec("");var tc="firebase",nc="13.5.1";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Qe(tc,nc,"app");var wi={};const Si="@firebase/database",Ii="1.1.8";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Nr="";function sc(n){Nr=n}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ic{constructor(e){this.domStorage_=e,this.prefix_="firebase:"}set(e,t){t==null?this.domStorage_.removeItem(this.prefixedName_(e)):this.domStorage_.setItem(this.prefixedName_(e),G(t))}get(e){const t=this.domStorage_.getItem(this.prefixedName_(e));return t==null?null:It(t)}remove(e){this.domStorage_.removeItem(this.prefixedName_(e))}prefixedName_(e){return this.prefix_+e}toString(){return this.domStorage_.toString()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class rc{constructor(){this.cache_={},this.isInMemoryStorage=!0}set(e,t){t==null?delete this.cache_[e]:this.cache_[e]=t}get(e){return _e(this.cache_,e)?this.cache_[e]:null}remove(e){delete this.cache_[e]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const kr=function(n){try{if(typeof window<"u"&&typeof window[n]<"u"){const e=window[n];return e.setItem("firebase:sentinel","cache"),e.removeItem("firebase:sentinel"),new ic(e)}}catch{}return new rc},$e=kr("localStorage"),oc=kr("sessionStorage");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Je=new Er("@firebase/database"),ac=(function(){let n=1;return function(){return n++}})(),Ar=function(n){const e=Ba(n),t=new $a;t.update(e);const s=t.digest();return Es.encodeByteArray(s)},Ft=function(...n){let e="";for(let t=0;t<n.length;t++){const s=n[t];Array.isArray(s)||s&&typeof s=="object"&&typeof s.length=="number"?e+=Ft.apply(null,s):typeof s=="object"?e+=G(s):e+=s,e+=" "}return e};let bt=null,Ti=!0;const lc=function(n,e){p(!0,"Can't turn on custom loggers persistently."),Je.logLevel=M.VERBOSE,bt=Je.log.bind(Je)},K=function(...n){if(Ti===!0&&(Ti=!1,bt===null&&oc.get("logging_enabled")===!0&&lc()),bt){const e=Ft.apply(null,n);bt(e)}},$t=function(n){return function(...e){K(n,...e)}},os=function(...n){const e="FIREBASE INTERNAL ERROR: "+Ft(...n);Je.error(e)},Ce=function(...n){const e=`FIREBASE FATAL ERROR: ${Ft(...n)}`;throw Je.error(e),new Error(e)},te=function(...n){const e="FIREBASE WARNING: "+Ft(...n);Je.warn(e)},cc=function(){typeof window<"u"&&window.location&&window.location.protocol&&window.location.protocol.indexOf("https:")!==-1&&te("Insecure Firebase access from a secure page. Please use https in calls to new Firebase().")},mn=function(n){return typeof n=="number"&&(n!==n||n===Number.POSITIVE_INFINITY||n===Number.NEGATIVE_INFINITY)},hc=function(n){if(document.readyState==="complete")n();else{let e=!1;const t=function(){if(!document.body){setTimeout(t,Math.floor(10));return}e||(e=!0,n())};document.addEventListener?(document.addEventListener("DOMContentLoaded",t,!1),window.addEventListener("load",t,!1)):document.attachEvent&&(document.attachEvent("onreadystatechange",()=>{document.readyState==="complete"&&t()}),window.attachEvent("onload",t))}},tt="[MIN_NAME]",Ue="[MAX_NAME]",ze=function(n,e){if(n===e)return 0;if(n===tt||e===Ue)return-1;if(e===tt||n===Ue)return 1;{const t=Ri(n),s=Ri(e);return t!==null?s!==null?t-s===0?n.length-e.length:t-s:-1:s!==null?1:n<e?-1:1}},uc=function(n,e){return n===e?0:n<e?-1:1},pt=function(n,e){if(e&&n in e)return e[n];throw new Error("Missing required key ("+n+") in object: "+G(e))},Ss=function(n){if(typeof n!="object"||n===null)return G(n);const e=[];for(const s in n)e.push(s);e.sort();let t="{";for(let s=0;s<e.length;s++)s!==0&&(t+=","),t+=G(e[s]),t+=":",t+=Ss(n[e[s]]);return t+="}",t},Dr=function(n,e){const t=n.length;if(t<=e)return[n];const s=[];for(let i=0;i<t;i+=e)i+e>t?s.push(n.substring(i,t)):s.push(n.substring(i,i+e));return s};function Q(n,e){for(const t in n)n.hasOwnProperty(t)&&e(t,n[t])}const Pr=function(n){p(!mn(n),"Invalid JSON number");const e=11,t=52,s=(1<<e-1)-1;let i,r,o,a,l;n===0?(r=0,o=0,i=1/n===-1/0?1:0):(i=n<0,n=Math.abs(n),n>=Math.pow(2,1-s)?(a=Math.min(Math.floor(Math.log(n)/Math.LN2),s),r=a+s,o=Math.round(n*Math.pow(2,t-a)-Math.pow(2,t))):(r=0,o=Math.round(n/Math.pow(2,1-s-t))));const c=[];for(l=t;l;l-=1)c.push(o%2?1:0),o=Math.floor(o/2);for(l=e;l;l-=1)c.push(r%2?1:0),r=Math.floor(r/2);c.push(i?1:0),c.reverse();const u=c.join("");let h="";for(l=0;l<64;l+=8){let d=parseInt(u.substr(l,8),2).toString(16);d.length===1&&(d="0"+d),h=h+d}return h.toLowerCase()},dc=function(){return!!(typeof window=="object"&&window.chrome&&window.chrome.extension&&!/^chrome/.test(window.location.href))},fc=function(){return typeof Windows=="object"&&typeof Windows.UI=="object"},pc=new RegExp("^-?(0*)\\d{1,10}$"),_c=-2147483648,mc=2147483647,Ri=function(n){if(pc.test(n)){const e=Number(n);if(e>=_c&&e<=mc)return e}return null},at=function(n){try{n()}catch(e){setTimeout(()=>{const t=e.stack||"";throw te("Exception was thrown by user callback.",t),e},Math.floor(0))}},gc=function(){return(typeof window=="object"&&window.navigator&&window.navigator.userAgent||"").search(/googlebot|google webmaster tools|bingbot|yahoo! slurp|baiduspider|yandexbot|duckduckbot/i)>=0},Ct=function(n,e){const t=setTimeout(n,e);return typeof t=="number"&&typeof Deno<"u"&&Deno.unrefTimer?Deno.unrefTimer(t):typeof t=="object"&&t.unref&&t.unref(),t};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class yc{constructor(e,t){this.appCheckProvider=t,this.appName=e.name,$l(e)&&e.settings.appCheckToken&&(this.serverAppAppCheckToken=e.settings.appCheckToken),this.appCheck=t?.getImmediate({optional:!0}),this.appCheck||t?.get().then(s=>this.appCheck=s)}getToken(e){if(this.serverAppAppCheckToken){if(e)throw new Error("Attempted reuse of `FirebaseServerApp.appCheckToken` after previous usage failed.");return Promise.resolve({token:this.serverAppAppCheckToken})}return this.appCheck?this.appCheck.getToken(e):new Promise((t,s)=>{setTimeout(()=>{this.appCheck?this.getToken(e).then(t,s):t(null)},0)})}addTokenChangeListener(e){this.appCheckProvider?.get().then(t=>t.addTokenListener(e))}notifyForInvalidToken(){te(`Provided AppCheck credentials for the app named "${this.appName}" are invalid. This usually indicates your app was not initialized correctly.`)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vc{constructor(e,t,s){this.appName_=e,this.firebaseOptions_=t,this.authProvider_=s,this.auth_=null,this.auth_=s.getImmediate({optional:!0}),this.auth_||s.onInit(i=>this.auth_=i)}getToken(e){return this.auth_?this.auth_.getToken(e).catch(t=>t&&t.code==="auth/token-not-initialized"?(K("Got auth/token-not-initialized error.  Treating as null token."),null):Promise.reject(t)):new Promise((t,s)=>{setTimeout(()=>{this.auth_?this.getToken(e).then(t,s):t(null)},0)})}addTokenChangeListener(e){this.auth_?this.auth_.addAuthTokenListener(e):this.authProvider_.get().then(t=>t.addAuthTokenListener(e))}removeTokenChangeListener(e){this.authProvider_.get().then(t=>t.removeAuthTokenListener(e))}notifyForInvalidToken(){let e='Provided authentication credentials for the app named "'+this.appName_+'" are invalid. This usually indicates your app was not initialized correctly. ';"credential"in this.firebaseOptions_?e+='Make sure the "credential" property provided to initializeApp() is authorized to access the specified "databaseURL" and is from the correct project.':"serviceAccount"in this.firebaseOptions_?e+='Make sure the "serviceAccount" property provided to initializeApp() is authorized to access the specified "databaseURL" and is from the correct project.':e+='Make sure the "apiKey" and "databaseURL" properties provided to initializeApp() match the values provided for your app at https://console.firebase.google.com/.',te(e)}}class Kt{constructor(e){this.accessToken=e}getToken(e){return Promise.resolve({accessToken:this.accessToken})}addTokenChangeListener(e){e(this.accessToken)}removeTokenChangeListener(e){}notifyForInvalidToken(){}}Kt.OWNER="owner";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Is="5",xr="v",Or="s",Mr="r",Lr="f",Fr=/(console\.firebase|firebase-console-\w+\.corp|firebase\.corp)\.google\.com/,$r="ls",Br="p",as="ac",Ur="websocket",Wr="long_polling";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Hr{constructor(e,t,s,i,r=!1,o="",a=!1,l=!1,c=null){this.secure=t,this.namespace=s,this.webSocketOnly=i,this.nodeAdmin=r,this.persistenceKey=o,this.includeNamespaceInQueryParams=a,this.isUsingEmulator=l,this.emulatorOptions=c,this._host=e.toLowerCase(),this._domain=this._host.substr(this._host.indexOf(".")+1),this.internalHost=$e.get("host:"+e)||this._host}isCacheableHost(){return this.internalHost.substr(0,2)==="s-"}isCustomHost(){return this._domain!=="firebaseio.com"&&this._domain!=="firebaseio-demo.com"}get host(){return this._host}set host(e){e!==this.internalHost&&(this.internalHost=e,this.isCacheableHost()&&$e.set("host:"+this._host,this.internalHost))}toString(){let e=this.toURLString();return this.persistenceKey&&(e+="<"+this.persistenceKey+">"),e}toURLString(){const e=this.secure?"https://":"http://",t=this.includeNamespaceInQueryParams?`?ns=${this.namespace}`:"";return`${e}${this.host}/${t}`}}function bc(n){return n.host!==n.internalHost||n.isCustomHost()||n.includeNamespaceInQueryParams}function Vr(n,e,t){p(typeof e=="string","typeof type must == string"),p(typeof t=="object","typeof params must == object");let s;if(e===Ur)s=(n.secure?"wss://":"ws://")+n.internalHost+"/.ws?";else if(e===Wr)s=(n.secure?"https://":"http://")+n.internalHost+"/.lp?";else throw new Error("Unknown connection type: "+e);bc(n)&&(t.ns=n.namespace);const i=[];return Q(t,(r,o)=>{i.push(r+"="+o)}),s+i.join("&")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Cc{constructor(){this.counters_={}}incrementCounter(e,t=1){_e(this.counters_,e)||(this.counters_[e]=0),this.counters_[e]+=t}get(){return _a(this.counters_)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Wn={},Hn={};function Ts(n){const e=n.toString();return Wn[e]||(Wn[e]=new Cc),Wn[e]}function Ec(n,e){const t=n.toString();return Hn[t]||(Hn[t]=e()),Hn[t]}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wc{constructor(e){this.onMessage_=e,this.pendingResponses=[],this.currentResponseNum=0,this.closeAfterResponse=-1,this.onClose=null}closeAfter(e,t){this.closeAfterResponse=e,this.onClose=t,this.closeAfterResponse<this.currentResponseNum&&(this.onClose(),this.onClose=null)}handleResponse(e,t){for(this.pendingResponses[e]=t;this.pendingResponses[this.currentResponseNum];){const s=this.pendingResponses[this.currentResponseNum];delete this.pendingResponses[this.currentResponseNum];for(let i=0;i<s.length;++i)s[i]&&at(()=>{this.onMessage_(s[i])});if(this.currentResponseNum===this.closeAfterResponse){this.onClose&&(this.onClose(),this.onClose=null);break}this.currentResponseNum++}}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ni="start",Sc="close",Ic="pLPCommand",Tc="pRTLPCB",zr="id",jr="pw",Gr="ser",Rc="cb",Nc="seg",kc="ts",Ac="d",Dc="dframe",qr=1870,Yr=30,Pc=qr-Yr,xc=25e3,Oc=3e4;class qe{constructor(e,t,s,i,r,o,a){this.connId=e,this.repoInfo=t,this.applicationId=s,this.appCheckToken=i,this.authToken=r,this.transportSessionId=o,this.lastSessionId=a,this.bytesSent=0,this.bytesReceived=0,this.everConnected_=!1,this.log_=$t(e),this.stats_=Ts(t),this.urlFn=l=>(this.appCheckToken&&(l[as]=this.appCheckToken),Vr(t,Wr,l))}open(e,t){this.curSegmentNum=0,this.onDisconnect_=t,this.myPacketOrderer=new wc(e),this.isClosed_=!1,this.connectTimeoutTimer_=setTimeout(()=>{this.log_("Timed out trying to connect."),this.onClosed_(),this.connectTimeoutTimer_=null},Math.floor(Oc)),hc(()=>{if(this.isClosed_)return;this.scriptTagHolder=new Rs((...r)=>{const[o,a,l,c,u]=r;if(this.incrementIncomingBytes_(r),!!this.scriptTagHolder)if(this.connectTimeoutTimer_&&(clearTimeout(this.connectTimeoutTimer_),this.connectTimeoutTimer_=null),this.everConnected_=!0,o===Ni)this.id=a,this.password=l;else if(o===Sc)a?(this.scriptTagHolder.sendNewPolls=!1,this.myPacketOrderer.closeAfter(a,()=>{this.onClosed_()})):this.onClosed_();else throw new Error("Unrecognized command received: "+o)},(...r)=>{const[o,a]=r;this.incrementIncomingBytes_(r),this.myPacketOrderer.handleResponse(o,a)},()=>{this.onClosed_()},this.urlFn);const s={};s[Ni]="t",s[Gr]=Math.floor(Math.random()*1e8),this.scriptTagHolder.uniqueCallbackIdentifier&&(s[Rc]=this.scriptTagHolder.uniqueCallbackIdentifier),s[xr]=Is,this.transportSessionId&&(s[Or]=this.transportSessionId),this.lastSessionId&&(s[$r]=this.lastSessionId),this.applicationId&&(s[Br]=this.applicationId),this.appCheckToken&&(s[as]=this.appCheckToken),typeof location<"u"&&location.hostname&&Fr.test(location.hostname)&&(s[Mr]=Lr);const i=this.urlFn(s);this.log_("Connecting via long-poll to "+i),this.scriptTagHolder.addTag(i,()=>{})})}start(){this.scriptTagHolder.startLongPoll(this.id,this.password),this.addDisconnectPingFrame(this.id,this.password)}static forceAllow(){qe.forceAllow_=!0}static forceDisallow(){qe.forceDisallow_=!0}static isAvailable(){return qe.forceAllow_?!0:!qe.forceDisallow_&&typeof document<"u"&&document.createElement!=null&&!dc()&&!fc()}markConnectionHealthy(){}shutdown_(){this.isClosed_=!0,this.scriptTagHolder&&(this.scriptTagHolder.close(),this.scriptTagHolder=null),this.myDisconnFrame&&(document.body.removeChild(this.myDisconnFrame),this.myDisconnFrame=null),this.connectTimeoutTimer_&&(clearTimeout(this.connectTimeoutTimer_),this.connectTimeoutTimer_=null)}onClosed_(){this.isClosed_||(this.log_("Longpoll is closing itself"),this.shutdown_(),this.onDisconnect_&&(this.onDisconnect_(this.everConnected_),this.onDisconnect_=null))}close(){this.isClosed_||(this.log_("Longpoll is being closed."),this.shutdown_())}send(e){const t=G(e);this.bytesSent+=t.length,this.stats_.incrementCounter("bytes_sent",t.length);const s=pr(t),i=Dr(s,Pc);for(let r=0;r<i.length;r++)this.scriptTagHolder.enqueueSegment(this.curSegmentNum,i.length,i[r]),this.curSegmentNum++}addDisconnectPingFrame(e,t){this.myDisconnFrame=document.createElement("iframe");const s={};s[Dc]="t",s[zr]=e,s[jr]=t,this.myDisconnFrame.src=this.urlFn(s),this.myDisconnFrame.style.display="none",document.body.appendChild(this.myDisconnFrame)}incrementIncomingBytes_(e){const t=G(e).length;this.bytesReceived+=t,this.stats_.incrementCounter("bytes_received",t)}}class Rs{constructor(e,t,s,i){this.onDisconnect=s,this.urlFn=i,this.outstandingRequests=new Set,this.pendingSegs=[],this.currentSerial=Math.floor(Math.random()*1e8),this.sendNewPolls=!0;{this.uniqueCallbackIdentifier=ac(),window[Ic+this.uniqueCallbackIdentifier]=e,window[Tc+this.uniqueCallbackIdentifier]=t,this.myIFrame=Rs.createIFrame_();let r="";this.myIFrame.src&&this.myIFrame.src.substr(0,11)==="javascript:"&&(r='<script>document.domain="'+document.domain+'";<\/script>');const o="<html><body>"+r+"</body></html>";try{this.myIFrame.doc.open(),this.myIFrame.doc.write(o),this.myIFrame.doc.close()}catch(a){K("frame writing exception"),a.stack&&K(a.stack),K(a)}}}static createIFrame_(){const e=document.createElement("iframe");if(e.style.display="none",document.body){document.body.appendChild(e);try{e.contentWindow.document||K("No IE domain setting required")}catch{const s=document.domain;e.src="javascript:void((function(){document.open();document.domain='"+s+"';document.close();})())"}}else throw"Document body has not initialized. Wait to initialize Firebase until after the document is ready.";return e.contentDocument?e.doc=e.contentDocument:e.contentWindow?e.doc=e.contentWindow.document:e.document&&(e.doc=e.document),e}close(){this.alive=!1,this.myIFrame&&(this.myIFrame.doc.body.textContent="",setTimeout(()=>{this.myIFrame!==null&&(document.body.removeChild(this.myIFrame),this.myIFrame=null)},Math.floor(0)));const e=this.onDisconnect;e&&(this.onDisconnect=null,e())}startLongPoll(e,t){for(this.myID=e,this.myPW=t,this.alive=!0;this.newRequest_(););}newRequest_(){if(this.alive&&this.sendNewPolls&&this.outstandingRequests.size<(this.pendingSegs.length>0?2:1)){this.currentSerial++;const e={};e[zr]=this.myID,e[jr]=this.myPW,e[Gr]=this.currentSerial;let t=this.urlFn(e),s="",i=0;for(;this.pendingSegs.length>0&&this.pendingSegs[0].d.length+Yr+s.length<=qr;){const o=this.pendingSegs.shift();s=s+"&"+Nc+i+"="+o.seg+"&"+kc+i+"="+o.ts+"&"+Ac+i+"="+o.d,i++}return t=t+s,this.addLongPollTag_(t,this.currentSerial),!0}else return!1}enqueueSegment(e,t,s){this.pendingSegs.push({seg:e,ts:t,d:s}),this.alive&&this.newRequest_()}addLongPollTag_(e,t){this.outstandingRequests.add(t);const s=()=>{this.outstandingRequests.delete(t),this.newRequest_()},i=setTimeout(s,Math.floor(xc)),r=()=>{clearTimeout(i),s()};this.addTag(e,r)}addTag(e,t){setTimeout(()=>{try{if(!this.sendNewPolls)return;const s=this.myIFrame.doc.createElement("script");s.type="text/javascript",s.async=!0,s.src=e,s.onload=s.onreadystatechange=function(){const i=s.readyState;(!i||i==="loaded"||i==="complete")&&(s.onload=s.onreadystatechange=null,s.parentNode&&s.parentNode.removeChild(s),t())},s.onerror=()=>{K("Long-poll script failed to load: "+e),this.sendNewPolls=!1,this.close()},this.myIFrame.doc.body.appendChild(s)}catch{}},Math.floor(1))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Mc=16384,Lc=45e3;let tn=null;typeof MozWebSocket<"u"?tn=MozWebSocket:typeof WebSocket<"u"&&(tn=WebSocket);class le{constructor(e,t,s,i,r,o,a){this.connId=e,this.applicationId=s,this.appCheckToken=i,this.authToken=r,this.keepaliveTimer=null,this.frames=null,this.totalFrames=0,this.bytesSent=0,this.bytesReceived=0,this.log_=$t(this.connId),this.stats_=Ts(t),this.connURL=le.connectionURL_(t,o,a,i,s),this.nodeAdmin=t.nodeAdmin}static connectionURL_(e,t,s,i,r){const o={};return o[xr]=Is,typeof location<"u"&&location.hostname&&Fr.test(location.hostname)&&(o[Mr]=Lr),t&&(o[Or]=t),s&&(o[$r]=s),i&&(o[as]=i),r&&(o[Br]=r),Vr(e,Ur,o)}open(e,t){this.onDisconnect=t,this.onMessage=e,this.log_("Websocket connecting to "+this.connURL),this.everConnected_=!1,$e.set("previous_websocket_failure",!0);try{let s;Aa(),this.mySock=new tn(this.connURL,[],s)}catch(s){this.log_("Error instantiating WebSocket.");const i=s.message||s.data;i&&this.log_(i),this.onClosed_();return}this.mySock.onopen=()=>{this.log_("Websocket connected."),this.everConnected_=!0},this.mySock.onclose=()=>{this.log_("Websocket connection was disconnected."),this.mySock=null,this.onClosed_()},this.mySock.onmessage=s=>{this.handleIncomingFrame(s)},this.mySock.onerror=s=>{this.log_("WebSocket error.  Closing connection.");const i=s.message||s.data;i&&this.log_(i),this.onClosed_()}}start(){}static forceDisallow(){le.forceDisallow_=!0}static isAvailable(){let e=!1;if(typeof navigator<"u"&&navigator.userAgent){const t=/Android ([0-9]{0,}\.[0-9]{0,})/,s=navigator.userAgent.match(t);s&&s.length>1&&parseFloat(s[1])<4.4&&(e=!0)}return!e&&tn!==null&&!le.forceDisallow_}static previouslyFailed(){return $e.isInMemoryStorage||$e.get("previous_websocket_failure")===!0}markConnectionHealthy(){$e.remove("previous_websocket_failure")}appendFrame_(e){if(this.frames.push(e),this.frames.length===this.totalFrames){const t=this.frames.join("");this.frames=null;const s=It(t);this.onMessage(s)}}handleNewFrameCount_(e){this.totalFrames=e,this.frames=[]}extractFrameCount_(e){if(p(this.frames===null,"We already have a frame buffer"),e.length<=6){const t=Number(e);if(!isNaN(t))return this.handleNewFrameCount_(t),null}return this.handleNewFrameCount_(1),e}handleIncomingFrame(e){if(this.mySock===null)return;const t=e.data;if(this.bytesReceived+=t.length,this.stats_.incrementCounter("bytes_received",t.length),this.resetKeepAlive(),this.frames!==null)this.appendFrame_(t);else{const s=this.extractFrameCount_(t);s!==null&&this.appendFrame_(s)}}send(e){this.resetKeepAlive();const t=G(e);this.bytesSent+=t.length,this.stats_.incrementCounter("bytes_sent",t.length);const s=Dr(t,Mc);s.length>1&&this.sendString_(String(s.length));for(let i=0;i<s.length;i++)this.sendString_(s[i])}shutdown_(){this.isClosed_=!0,this.keepaliveTimer&&(clearInterval(this.keepaliveTimer),this.keepaliveTimer=null),this.mySock&&(this.mySock.close(),this.mySock=null)}onClosed_(){this.isClosed_||(this.log_("WebSocket is closing itself"),this.shutdown_(),this.onDisconnect&&(this.onDisconnect(this.everConnected_),this.onDisconnect=null))}close(){this.isClosed_||(this.log_("WebSocket is being closed"),this.shutdown_())}resetKeepAlive(){clearInterval(this.keepaliveTimer),this.keepaliveTimer=setInterval(()=>{this.mySock&&this.sendString_("0"),this.resetKeepAlive()},Math.floor(Lc))}sendString_(e){try{this.mySock.send(e)}catch(t){this.log_("Exception thrown from WebSocket.send():",t.message||t.data,"Closing connection."),setTimeout(this.onClosed_.bind(this),0)}}}le.responsesRequiredToBeHealthy=2;le.healthyTimeout=3e4;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Nt{static get ALL_TRANSPORTS(){return[qe,le]}static get IS_TRANSPORT_INITIALIZED(){return this.globalTransportInitialized_}constructor(e){this.initTransports_(e)}initTransports_(e){const t=le&&le.isAvailable();let s=t&&!le.previouslyFailed();if(e.webSocketOnly&&(t||te("wss:// URL used, but browser isn't known to support websockets.  Trying anyway."),s=!0),s)this.transports_=[le];else{const i=this.transports_=[];for(const r of Nt.ALL_TRANSPORTS)r&&r.isAvailable()&&i.push(r);Nt.globalTransportInitialized_=!0}}initialTransport(){if(this.transports_.length>0)return this.transports_[0];throw new Error("No transports available")}upgradeTransport(){return this.transports_.length>1?this.transports_[1]:null}}Nt.globalTransportInitialized_=!1;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Fc=6e4,$c=5e3,Bc=10*1024,Uc=100*1024,Vn="t",ki="d",Wc="s",Ai="r",Hc="e",Di="o",Pi="a",xi="n",Oi="p",Vc="h";class zc{constructor(e,t,s,i,r,o,a,l,c,u){this.id=e,this.repoInfo_=t,this.applicationId_=s,this.appCheckToken_=i,this.authToken_=r,this.onMessage_=o,this.onReady_=a,this.onDisconnect_=l,this.onKill_=c,this.lastSessionId=u,this.connectionCount=0,this.pendingDataMessages=[],this.state_=0,this.log_=$t("c:"+this.id+":"),this.transportManager_=new Nt(t),this.log_("Connection created"),this.start_()}start_(){const e=this.transportManager_.initialTransport();this.conn_=new e(this.nextTransportId_(),this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,null,this.lastSessionId),this.primaryResponsesRequired_=e.responsesRequiredToBeHealthy||0;const t=this.connReceiver_(this.conn_),s=this.disconnReceiver_(this.conn_);this.tx_=this.conn_,this.rx_=this.conn_,this.secondaryConn_=null,this.isHealthy_=!1,setTimeout(()=>{this.conn_&&this.conn_.open(t,s)},Math.floor(0));const i=e.healthyTimeout||0;i>0&&(this.healthyTimeout_=Ct(()=>{this.healthyTimeout_=null,this.isHealthy_||(this.conn_&&this.conn_.bytesReceived>Uc?(this.log_("Connection exceeded healthy timeout but has received "+this.conn_.bytesReceived+" bytes.  Marking connection healthy."),this.isHealthy_=!0,this.conn_.markConnectionHealthy()):this.conn_&&this.conn_.bytesSent>Bc?this.log_("Connection exceeded healthy timeout but has sent "+this.conn_.bytesSent+" bytes.  Leaving connection alive."):(this.log_("Closing unhealthy connection after timeout."),this.close()))},Math.floor(i)))}nextTransportId_(){return"c:"+this.id+":"+this.connectionCount++}disconnReceiver_(e){return t=>{e===this.conn_?this.onConnectionLost_(t):e===this.secondaryConn_?(this.log_("Secondary connection lost."),this.onSecondaryConnectionLost_()):this.log_("closing an old connection")}}connReceiver_(e){return t=>{this.state_!==2&&(e===this.rx_?this.onPrimaryMessageReceived_(t):e===this.secondaryConn_?this.onSecondaryMessageReceived_(t):this.log_("message on old connection"))}}sendRequest(e){const t={t:"d",d:e};this.sendData_(t)}tryCleanupConnection(){this.tx_===this.secondaryConn_&&this.rx_===this.secondaryConn_&&(this.log_("cleaning up and promoting a connection: "+this.secondaryConn_.connId),this.conn_=this.secondaryConn_,this.secondaryConn_=null)}onSecondaryControl_(e){if(Vn in e){const t=e[Vn];t===Pi?this.upgradeIfSecondaryHealthy_():t===Ai?(this.log_("Got a reset on secondary, closing it"),this.secondaryConn_.close(),(this.tx_===this.secondaryConn_||this.rx_===this.secondaryConn_)&&this.close()):t===Di&&(this.log_("got pong on secondary."),this.secondaryResponsesRequired_--,this.upgradeIfSecondaryHealthy_())}}onSecondaryMessageReceived_(e){const t=pt("t",e),s=pt("d",e);if(t==="c")this.onSecondaryControl_(s);else if(t==="d")this.pendingDataMessages.push(s);else throw new Error("Unknown protocol layer: "+t)}upgradeIfSecondaryHealthy_(){this.secondaryResponsesRequired_<=0?(this.log_("Secondary connection is healthy."),this.isHealthy_=!0,this.secondaryConn_.markConnectionHealthy(),this.proceedWithUpgrade_()):(this.log_("sending ping on secondary."),this.secondaryConn_.send({t:"c",d:{t:Oi,d:{}}}))}proceedWithUpgrade_(){this.secondaryConn_.start(),this.log_("sending client ack on secondary"),this.secondaryConn_.send({t:"c",d:{t:Pi,d:{}}}),this.log_("Ending transmission on primary"),this.conn_.send({t:"c",d:{t:xi,d:{}}}),this.tx_=this.secondaryConn_,this.tryCleanupConnection()}onPrimaryMessageReceived_(e){const t=pt("t",e),s=pt("d",e);t==="c"?this.onControl_(s):t==="d"&&this.onDataMessage_(s)}onDataMessage_(e){this.onPrimaryResponse_(),this.onMessage_(e)}onPrimaryResponse_(){this.isHealthy_||(this.primaryResponsesRequired_--,this.primaryResponsesRequired_<=0&&(this.log_("Primary connection is healthy."),this.isHealthy_=!0,this.conn_.markConnectionHealthy()))}onControl_(e){const t=pt(Vn,e);if(ki in e){const s=e[ki];if(t===Vc){const i={...s};this.repoInfo_.isUsingEmulator&&(i.h=this.repoInfo_.host),this.onHandshake_(i)}else if(t===xi){this.log_("recvd end transmission on primary"),this.rx_=this.secondaryConn_;for(let i=0;i<this.pendingDataMessages.length;++i)this.onDataMessage_(this.pendingDataMessages[i]);this.pendingDataMessages=[],this.tryCleanupConnection()}else t===Wc?this.onConnectionShutdown_(s):t===Ai?this.onReset_(s):t===Hc?os("Server Error: "+s):t===Di?(this.log_("got pong on primary."),this.onPrimaryResponse_(),this.sendPingOnPrimaryIfNecessary_()):os("Unknown control packet command: "+t)}}onHandshake_(e){const t=e.ts,s=e.v,i=e.h;this.sessionId=e.s,this.repoInfo_.host=i,this.state_===0&&(this.conn_.start(),this.onConnectionEstablished_(this.conn_,t),Is!==s&&te("Protocol version mismatch detected"),this.tryStartUpgrade_())}tryStartUpgrade_(){const e=this.transportManager_.upgradeTransport();e&&this.startUpgrade_(e)}startUpgrade_(e){this.secondaryConn_=new e(this.nextTransportId_(),this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,this.sessionId),this.secondaryResponsesRequired_=e.responsesRequiredToBeHealthy||0;const t=this.connReceiver_(this.secondaryConn_),s=this.disconnReceiver_(this.secondaryConn_);this.secondaryConn_.open(t,s),Ct(()=>{this.secondaryConn_&&(this.log_("Timed out trying to upgrade."),this.secondaryConn_.close())},Math.floor(Fc))}onReset_(e){this.log_("Reset packet received.  New host: "+e),this.repoInfo_.host=e,this.state_===1?this.close():(this.closeConnections_(),this.start_())}onConnectionEstablished_(e,t){this.log_("Realtime connection established."),this.conn_=e,this.state_=1,this.onReady_&&(this.onReady_(t,this.sessionId),this.onReady_=null),this.primaryResponsesRequired_===0?(this.log_("Primary connection is healthy."),this.isHealthy_=!0):Ct(()=>{this.sendPingOnPrimaryIfNecessary_()},Math.floor($c))}sendPingOnPrimaryIfNecessary_(){!this.isHealthy_&&this.state_===1&&(this.log_("sending ping on primary."),this.sendData_({t:"c",d:{t:Oi,d:{}}}))}onSecondaryConnectionLost_(){const e=this.secondaryConn_;this.secondaryConn_=null,(this.tx_===e||this.rx_===e)&&this.close()}onConnectionLost_(e){this.conn_=null,!e&&this.state_===0?(this.log_("Realtime connection failed."),this.repoInfo_.isCacheableHost()&&($e.remove("host:"+this.repoInfo_.host),this.repoInfo_.internalHost=this.repoInfo_.host)):this.state_===1&&this.log_("Realtime connection lost."),this.close()}onConnectionShutdown_(e){this.log_("Connection shutdown command received. Shutting down..."),this.onKill_&&(this.onKill_(e),this.onKill_=null),this.onDisconnect_=null,this.close()}sendData_(e){if(this.state_!==1)throw"Connection is not connected";this.tx_.send(e)}close(){this.state_!==2&&(this.log_("Closing realtime connection."),this.state_=2,this.closeConnections_(),this.onDisconnect_&&(this.onDisconnect_(),this.onDisconnect_=null))}closeConnections_(){this.log_("Shutting down all connections"),this.conn_&&(this.conn_.close(),this.conn_=null),this.secondaryConn_&&(this.secondaryConn_.close(),this.secondaryConn_=null),this.healthyTimeout_&&(clearTimeout(this.healthyTimeout_),this.healthyTimeout_=null)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Kr{put(e,t,s,i){}merge(e,t,s,i){}refreshAuthToken(e){}refreshAppCheckToken(e){}onDisconnectPut(e,t,s){}onDisconnectMerge(e,t,s){}onDisconnectCancel(e,t){}reportStats(e){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Qr{constructor(e){this.allowedEvents_=e,this.listeners_={},p(Array.isArray(e)&&e.length>0,"Requires a non-empty array")}trigger(e,...t){if(Array.isArray(this.listeners_[e])){const s=[...this.listeners_[e]];for(let i=0;i<s.length;i++)s[i].callback.apply(s[i].context,t)}}on(e,t,s){this.validateEventType_(e),this.listeners_[e]=this.listeners_[e]||[],this.listeners_[e].push({callback:t,context:s});const i=this.getInitialEvent(e);i&&t.apply(s,i)}off(e,t,s){this.validateEventType_(e);const i=this.listeners_[e]||[];for(let r=0;r<i.length;r++)if(i[r].callback===t&&(!s||s===i[r].context)){i.splice(r,1);return}}validateEventType_(e){p(this.allowedEvents_.find(t=>t===e),"Unknown event: "+e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class nn extends Qr{static getInstance(){return new nn}constructor(){super(["online"]),this.online_=!0,typeof window<"u"&&typeof window.addEventListener<"u"&&!yr()&&(window.addEventListener("online",()=>{this.online_||(this.online_=!0,this.trigger("online",!0))},!1),window.addEventListener("offline",()=>{this.online_&&(this.online_=!1,this.trigger("online",!1))},!1))}getInitialEvent(e){return p(e==="online","Unknown event type: "+e),[this.online_]}currentlyOnline(){return this.online_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Mi=32,Li=768;class D{constructor(e,t){if(t===void 0){this.pieces_=e.split("/");let s=0;for(let i=0;i<this.pieces_.length;i++)this.pieces_[i].length>0&&(this.pieces_[s]=this.pieces_[i],s++);this.pieces_.length=s,this.pieceNum_=0}else this.pieces_=e,this.pieceNum_=t}toString(){let e="";for(let t=this.pieceNum_;t<this.pieces_.length;t++)this.pieces_[t]!==""&&(e+="/"+this.pieces_[t]);return e||"/"}}function k(){return new D("")}function w(n){return n.pieceNum_>=n.pieces_.length?null:n.pieces_[n.pieceNum_]}function Ne(n){return n.pieces_.length-n.pieceNum_}function P(n){let e=n.pieceNum_;return e<n.pieces_.length&&e++,new D(n.pieces_,e)}function Ns(n){return n.pieceNum_<n.pieces_.length?n.pieces_[n.pieces_.length-1]:null}function jc(n){let e="";for(let t=n.pieceNum_;t<n.pieces_.length;t++)n.pieces_[t]!==""&&(e+="/"+encodeURIComponent(String(n.pieces_[t])));return e||"/"}function kt(n,e=0){return n.pieces_.slice(n.pieceNum_+e)}function Jr(n){if(n.pieceNum_>=n.pieces_.length)return null;const e=[];for(let t=n.pieceNum_;t<n.pieces_.length-1;t++)e.push(n.pieces_[t]);return new D(e,0)}function F(n,e){const t=[];for(let s=n.pieceNum_;s<n.pieces_.length;s++)t.push(n.pieces_[s]);if(e instanceof D)for(let s=e.pieceNum_;s<e.pieces_.length;s++)t.push(e.pieces_[s]);else{const s=e.split("/");for(let i=0;i<s.length;i++)s[i].length>0&&t.push(s[i])}return new D(t,0)}function I(n){return n.pieceNum_>=n.pieces_.length}function ee(n,e){const t=w(n),s=w(e);if(t===null)return e;if(t===s)return ee(P(n),P(e));throw new Error("INTERNAL ERROR: innerPath ("+e+") is not within outerPath ("+n+")")}function Gc(n,e){const t=kt(n,0),s=kt(e,0);for(let i=0;i<t.length&&i<s.length;i++){const r=ze(t[i],s[i]);if(r!==0)return r}return t.length===s.length?0:t.length<s.length?-1:1}function ks(n,e){if(Ne(n)!==Ne(e))return!1;for(let t=n.pieceNum_,s=e.pieceNum_;t<=n.pieces_.length;t++,s++)if(n.pieces_[t]!==e.pieces_[s])return!1;return!0}function re(n,e){let t=n.pieceNum_,s=e.pieceNum_;if(Ne(n)>Ne(e))return!1;for(;t<n.pieces_.length;){if(n.pieces_[t]!==e.pieces_[s])return!1;++t,++s}return!0}class qc{constructor(e,t){this.errorPrefix_=t,this.parts_=kt(e,0),this.byteLength_=Math.max(1,this.parts_.length);for(let s=0;s<this.parts_.length;s++)this.byteLength_+=_n(this.parts_[s]);Xr(this)}}function Yc(n,e){n.parts_.length>0&&(n.byteLength_+=1),n.parts_.push(e),n.byteLength_+=_n(e),Xr(n)}function Kc(n){const e=n.parts_.pop();n.byteLength_-=_n(e),n.parts_.length>0&&(n.byteLength_-=1)}function Xr(n){if(n.byteLength_>Li)throw new Error(n.errorPrefix_+"has a key path longer than "+Li+" bytes ("+n.byteLength_+").");if(n.parts_.length>Mi)throw new Error(n.errorPrefix_+"path specified exceeds the maximum depth that can be written ("+Mi+") or object contains a cycle "+Fe(n))}function Fe(n){return n.parts_.length===0?"":"in property '"+n.parts_.join(".")+"'"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class As extends Qr{static getInstance(){return new As}constructor(){super(["visible"]);let e,t;typeof document<"u"&&typeof document.addEventListener<"u"&&(typeof document.hidden<"u"?(t="visibilitychange",e="hidden"):typeof document.mozHidden<"u"?(t="mozvisibilitychange",e="mozHidden"):typeof document.msHidden<"u"?(t="msvisibilitychange",e="msHidden"):typeof document.webkitHidden<"u"&&(t="webkitvisibilitychange",e="webkitHidden")),this.visible_=!0,t&&document.addEventListener(t,()=>{const s=!document[e];s!==this.visible_&&(this.visible_=s,this.trigger("visible",s))},!1)}getInitialEvent(e){return p(e==="visible","Unknown event type: "+e),[this.visible_]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const _t=1e3,Qc=300*1e3,Fi=30*1e3,Jc=1.3,Xc=3e4,Zc="server_kill",$i=3;class ve extends Kr{constructor(e,t,s,i,r,o,a,l){if(super(),this.repoInfo_=e,this.applicationId_=t,this.onDataUpdate_=s,this.onConnectStatus_=i,this.onServerInfoUpdate_=r,this.authTokenProvider_=o,this.appCheckTokenProvider_=a,this.authOverride_=l,this.id=ve.nextPersistentConnectionId_++,this.log_=$t("p:"+this.id+":"),this.interruptReasons_={},this.listens=new Map,this.outstandingPuts_=[],this.outstandingGets_=[],this.outstandingPutCount_=0,this.outstandingGetCount_=0,this.onDisconnectRequestQueue_=[],this.connected_=!1,this.reconnectDelay_=_t,this.maxReconnectDelay_=Qc,this.securityDebugCallback_=null,this.lastSessionId=null,this.establishConnectionTimer_=null,this.visible_=!1,this.requestCBHash_={},this.requestNumber_=0,this.realtime_=null,this.authToken_=null,this.appCheckToken_=null,this.forceTokenRefresh_=!1,this.invalidAuthTokenCount_=0,this.invalidAppCheckTokenCount_=0,this.firstConnection_=!0,this.lastConnectionAttemptTime_=null,this.lastConnectionEstablishedTime_=null,l)throw new Error("Auth override specified in options, but not supported on non Node.js platforms");As.getInstance().on("visible",this.onVisible_,this),e.host.indexOf("fblocal")===-1&&nn.getInstance().on("online",this.onOnline_,this)}sendRequest(e,t,s){const i=++this.requestNumber_,r={r:i,a:e,b:t};this.log_(G(r)),p(this.connected_,"sendRequest call when we're not connected not allowed."),this.realtime_.sendRequest(r),s&&(this.requestCBHash_[i]=s)}get(e){this.initConnection_();const t=new pe,i={action:"g",request:{p:e._path.toString(),q:e._queryObject},onComplete:o=>{const a=o.d;o.s==="ok"?t.resolve(a):t.reject(a)}};this.outstandingGets_.push(i),this.outstandingGetCount_++;const r=this.outstandingGets_.length-1;return this.connected_&&this.sendGet_(r),t.promise}listen(e,t,s,i){this.initConnection_();const r=e._queryIdentifier,o=e._path.toString();this.log_("Listen called for "+o+" "+r),this.listens.has(o)||this.listens.set(o,new Map),p(e._queryParams.isDefault()||!e._queryParams.loadsAllData(),"listen() called for non-default but complete query"),p(!this.listens.get(o).has(r),"listen() called twice for same path/queryId.");const a={onComplete:i,hashFn:t,query:e,tag:s};this.listens.get(o).set(r,a),this.connected_&&this.sendListen_(a)}sendGet_(e){const t=this.outstandingGets_[e];this.sendRequest("g",t.request,s=>{delete this.outstandingGets_[e],this.outstandingGetCount_--,this.outstandingGetCount_===0&&(this.outstandingGets_=[]),t.onComplete&&t.onComplete(s)})}sendListen_(e){const t=e.query,s=t._path.toString(),i=t._queryIdentifier;this.log_("Listen on "+s+" for "+i);const r={p:s},o="q";e.tag&&(r.q=t._queryObject,r.t=e.tag),r.h=e.hashFn(),this.sendRequest(o,r,a=>{const l=a.d,c=a.s;ve.warnOnListenWarnings_(l,t),(this.listens.get(s)&&this.listens.get(s).get(i))===e&&(this.log_("listen response",a),c!=="ok"&&this.removeListen_(s,i),e.onComplete&&e.onComplete(c,l))})}static warnOnListenWarnings_(e,t){if(e&&typeof e=="object"&&_e(e,"w")){const s=Ze(e,"w");if(Array.isArray(s)&&~s.indexOf("no_index")){const i='".indexOn": "'+t._queryParams.getIndex().toString()+'"',r=t._path.toString();te(`Using an unspecified index. Your data will be downloaded and filtered on the client. Consider adding ${i} at ${r} to your security rules for better performance.`)}}}refreshAuthToken(e){this.authToken_=e,this.log_("Auth token refreshed"),this.authToken_?this.tryAuth():this.connected_&&this.sendRequest("unauth",{},()=>{}),this.reduceReconnectDelayIfAdminCredential_(e)}reduceReconnectDelayIfAdminCredential_(e){(e&&e.length===40||La(e))&&(this.log_("Admin auth credential detected.  Reducing max reconnect time."),this.maxReconnectDelay_=Fi)}refreshAppCheckToken(e){this.appCheckToken_=e,this.log_("App check token refreshed"),this.appCheckToken_?this.tryAppCheck():this.connected_&&this.sendRequest("unappeck",{},()=>{})}tryAuth(){if(this.connected_&&this.authToken_){const e=this.authToken_,t=Ma(e)?"auth":"gauth",s={cred:e};this.authOverride_===null?s.noauth=!0:typeof this.authOverride_=="object"&&(s.authvar=this.authOverride_),this.sendRequest(t,s,i=>{const r=i.s,o=i.d||"error";this.authToken_===e&&(r==="ok"?this.invalidAuthTokenCount_=0:this.onAuthRevoked_(r,o))})}}tryAppCheck(){this.connected_&&this.appCheckToken_&&this.sendRequest("appcheck",{token:this.appCheckToken_},e=>{const t=e.s,s=e.d||"error";t==="ok"?this.invalidAppCheckTokenCount_=0:this.onAppCheckRevoked_(t,s)})}unlisten(e,t){const s=e._path.toString(),i=e._queryIdentifier;this.log_("Unlisten called for "+s+" "+i),p(e._queryParams.isDefault()||!e._queryParams.loadsAllData(),"unlisten() called for non-default but complete query"),this.removeListen_(s,i)&&this.connected_&&this.sendUnlisten_(s,i,e._queryObject,t)}sendUnlisten_(e,t,s,i){this.log_("Unlisten on "+e+" for "+t);const r={p:e},o="n";i&&(r.q=s,r.t=i),this.sendRequest(o,r)}onDisconnectPut(e,t,s){this.initConnection_(),this.connected_?this.sendOnDisconnect_("o",e,t,s):this.onDisconnectRequestQueue_.push({pathString:e,action:"o",data:t,onComplete:s})}onDisconnectMerge(e,t,s){this.initConnection_(),this.connected_?this.sendOnDisconnect_("om",e,t,s):this.onDisconnectRequestQueue_.push({pathString:e,action:"om",data:t,onComplete:s})}onDisconnectCancel(e,t){this.initConnection_(),this.connected_?this.sendOnDisconnect_("oc",e,null,t):this.onDisconnectRequestQueue_.push({pathString:e,action:"oc",data:null,onComplete:t})}sendOnDisconnect_(e,t,s,i){const r={p:t,d:s};this.log_("onDisconnect "+e,r),this.sendRequest(e,r,o=>{i&&setTimeout(()=>{i(o.s,o.d)},Math.floor(0))})}put(e,t,s,i){this.putInternal("p",e,t,s,i)}merge(e,t,s,i){this.putInternal("m",e,t,s,i)}putInternal(e,t,s,i,r){this.initConnection_();const o={p:t,d:s};r!==void 0&&(o.h=r),this.outstandingPuts_.push({action:e,request:o,onComplete:i}),this.outstandingPutCount_++;const a=this.outstandingPuts_.length-1;this.connected_?this.sendPut_(a):this.log_("Buffering put: "+t)}sendPut_(e){const t=this.outstandingPuts_[e].action,s=this.outstandingPuts_[e].request,i=this.outstandingPuts_[e].onComplete;this.outstandingPuts_[e].queued=this.connected_,this.sendRequest(t,s,r=>{this.log_(t+" response",r),delete this.outstandingPuts_[e],this.outstandingPutCount_--,this.outstandingPutCount_===0&&(this.outstandingPuts_=[]),i&&i(r.s,r.d)})}reportStats(e){if(this.connected_){const t={c:e};this.log_("reportStats",t),this.sendRequest("s",t,s=>{if(s.s!=="ok"){const r=s.d;this.log_("reportStats","Error sending stats: "+r)}})}}onDataMessage_(e){if("r"in e){this.log_("from server: "+G(e));const t=e.r,s=this.requestCBHash_[t];s&&(delete this.requestCBHash_[t],s(e.b))}else{if("error"in e)throw"A server-side error has occurred: "+e.error;"a"in e&&this.onDataPush_(e.a,e.b)}}onDataPush_(e,t){this.log_("handleServerMessage",e,t),e==="d"?this.onDataUpdate_(t.p,t.d,!1,t.t):e==="m"?this.onDataUpdate_(t.p,t.d,!0,t.t):e==="c"?this.onListenRevoked_(t.p,t.q):e==="ac"?this.onAuthRevoked_(t.s,t.d):e==="apc"?this.onAppCheckRevoked_(t.s,t.d):e==="sd"?this.onSecurityDebugPacket_(t):os("Unrecognized action received from server: "+G(e)+`
Are you using the latest client?`)}onReady_(e,t){this.log_("connection ready"),this.connected_=!0,this.lastConnectionEstablishedTime_=new Date().getTime(),this.handleTimestamp_(e),this.lastSessionId=t,this.firstConnection_&&this.sendConnectStats_(),this.restoreState_(),this.firstConnection_=!1,this.onConnectStatus_(!0)}scheduleConnect_(e){p(!this.realtime_,"Scheduling a connect when we're already connected/ing?"),this.establishConnectionTimer_&&clearTimeout(this.establishConnectionTimer_),this.establishConnectionTimer_=setTimeout(()=>{this.establishConnectionTimer_=null,this.establishConnection_()},Math.floor(e))}initConnection_(){!this.realtime_&&this.firstConnection_&&this.scheduleConnect_(0)}onVisible_(e){e&&!this.visible_&&this.reconnectDelay_===this.maxReconnectDelay_&&(this.log_("Window became visible.  Reducing delay."),this.reconnectDelay_=_t,this.realtime_||this.scheduleConnect_(0)),this.visible_=e}onOnline_(e){e?(this.log_("Browser went online."),this.reconnectDelay_=_t,this.realtime_||this.scheduleConnect_(0)):(this.log_("Browser went offline.  Killing connection."),this.realtime_&&this.realtime_.close())}onRealtimeDisconnect_(){if(this.log_("data client disconnected"),this.connected_=!1,this.realtime_=null,this.cancelSentTransactions_(),this.requestCBHash_={},this.shouldReconnect_()){this.visible_?this.lastConnectionEstablishedTime_&&(new Date().getTime()-this.lastConnectionEstablishedTime_>Xc&&(this.reconnectDelay_=_t),this.lastConnectionEstablishedTime_=null):(this.log_("Window isn't visible.  Delaying reconnect."),this.reconnectDelay_=this.maxReconnectDelay_,this.lastConnectionAttemptTime_=new Date().getTime());const e=Math.max(0,new Date().getTime()-this.lastConnectionAttemptTime_);let t=Math.max(0,this.reconnectDelay_-e);t=Math.random()*t,this.log_("Trying to reconnect in "+t+"ms"),this.scheduleConnect_(t),this.reconnectDelay_=Math.min(this.maxReconnectDelay_,this.reconnectDelay_*Jc)}this.onConnectStatus_(!1)}async establishConnection_(){if(this.shouldReconnect_()){this.log_("Making a connection attempt"),this.lastConnectionAttemptTime_=new Date().getTime(),this.lastConnectionEstablishedTime_=null;const e=this.onDataMessage_.bind(this),t=this.onReady_.bind(this),s=this.onRealtimeDisconnect_.bind(this),i=this.id+":"+ve.nextConnectionId_++,r=this.lastSessionId;let o=!1,a=null;const l=function(){a?a.close():(o=!0,s())},c=function(h){p(a,"sendRequest call when we're not connected not allowed."),a.sendRequest(h)};this.realtime_={close:l,sendRequest:c};const u=this.forceTokenRefresh_;this.forceTokenRefresh_=!1;try{const[h,d]=await Promise.all([this.authTokenProvider_.getToken(u),this.appCheckTokenProvider_.getToken(u)]);o?K("getToken() completed but was canceled"):(K("getToken() completed. Creating connection."),this.authToken_=h&&h.accessToken,this.appCheckToken_=d&&d.token,a=new zc(i,this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,e,t,s,m=>{te(m+" ("+this.repoInfo_.toString()+")"),this.interrupt(Zc)},r))}catch(h){this.log_("Failed to get token: "+h),o||(this.repoInfo_.nodeAdmin&&te(h),l())}}}interrupt(e){K("Interrupting connection for reason: "+e),this.interruptReasons_[e]=!0,this.realtime_?this.realtime_.close():(this.establishConnectionTimer_&&(clearTimeout(this.establishConnectionTimer_),this.establishConnectionTimer_=null),this.connected_&&this.onRealtimeDisconnect_())}resume(e){K("Resuming connection for reason: "+e),delete this.interruptReasons_[e],Zn(this.interruptReasons_)&&(this.reconnectDelay_=_t,this.realtime_||this.scheduleConnect_(0))}handleTimestamp_(e){const t=e-new Date().getTime();this.onServerInfoUpdate_({serverTimeOffset:t})}cancelSentTransactions_(){for(let e=0;e<this.outstandingPuts_.length;e++){const t=this.outstandingPuts_[e];t&&"h"in t.request&&t.queued&&(t.onComplete&&t.onComplete("disconnect"),delete this.outstandingPuts_[e],this.outstandingPutCount_--)}this.outstandingPutCount_===0&&(this.outstandingPuts_=[])}onListenRevoked_(e,t){let s;t?s=t.map(r=>Ss(r)).join("$"):s="default";const i=this.removeListen_(e,s);i&&i.onComplete&&i.onComplete("permission_denied")}removeListen_(e,t){const s=new D(e).toString();let i;if(this.listens.has(s)){const r=this.listens.get(s);i=r.get(t),r.delete(t),r.size===0&&this.listens.delete(s)}else i=void 0;return i}onAuthRevoked_(e,t){K("Auth token revoked: "+e+"/"+t),this.authToken_=null,this.forceTokenRefresh_=!0,this.realtime_.close(),(e==="invalid_token"||e==="permission_denied")&&(this.invalidAuthTokenCount_++,this.invalidAuthTokenCount_>=$i&&(this.reconnectDelay_=Fi,this.authTokenProvider_.notifyForInvalidToken()))}onAppCheckRevoked_(e,t){K("App check token revoked: "+e+"/"+t),this.appCheckToken_=null,this.forceTokenRefresh_=!0,(e==="invalid_token"||e==="permission_denied")&&(this.invalidAppCheckTokenCount_++,this.invalidAppCheckTokenCount_>=$i&&this.appCheckTokenProvider_.notifyForInvalidToken())}onSecurityDebugPacket_(e){this.securityDebugCallback_?this.securityDebugCallback_(e):"msg"in e&&console.log("FIREBASE: "+e.msg.replace(`
`,`
FIREBASE: `))}restoreState_(){this.tryAuth(),this.tryAppCheck();for(const e of this.listens.values())for(const t of e.values())this.sendListen_(t);for(let e=0;e<this.outstandingPuts_.length;e++)this.outstandingPuts_[e]&&this.sendPut_(e);for(;this.onDisconnectRequestQueue_.length;){const e=this.onDisconnectRequestQueue_.shift();this.sendOnDisconnect_(e.action,e.pathString,e.data,e.onComplete)}for(let e=0;e<this.outstandingGets_.length;e++)this.outstandingGets_[e]&&this.sendGet_(e)}sendConnectStats_(){const e={};let t="js";e["sdk."+t+"."+Nr.replace(/\./g,"-")]=1,yr()?e["framework.cordova"]=1:ka()&&(e["framework.reactnative"]=1),this.reportStats(e)}shouldReconnect_(){const e=nn.getInstance().currentlyOnline();return Zn(this.interruptReasons_)&&e}}ve.nextPersistentConnectionId_=0;ve.nextConnectionId_=0;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class T{constructor(e,t){this.name=e,this.node=t}static Wrap(e,t){return new T(e,t)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class gn{getCompare(){return this.compare.bind(this)}indexedValueChanged(e,t){const s=new T(tt,e),i=new T(tt,t);return this.compare(s,i)!==0}minPost(){return T.MIN}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let qt;class Zr extends gn{static get __EMPTY_NODE(){return qt}static set __EMPTY_NODE(e){qt=e}compare(e,t){return ze(e.name,t.name)}isDefinedOn(e){throw ot("KeyIndex.isDefinedOn not expected to be called.")}indexedValueChanged(e,t){return!1}minPost(){return T.MIN}maxPost(){return new T(Ue,qt)}makePost(e,t){return p(typeof e=="string","KeyIndex indexValue must always be a string."),new T(e,qt)}toString(){return".key"}}const Xe=new Zr;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Yt{constructor(e,t,s,i,r=null){this.isReverse_=i,this.resultGenerator_=r,this.nodeStack_=[];let o=1;for(;!e.isEmpty();)if(e=e,o=t?s(e.key,t):1,i&&(o*=-1),o<0)this.isReverse_?e=e.left:e=e.right;else if(o===0){this.nodeStack_.push(e);break}else this.nodeStack_.push(e),this.isReverse_?e=e.right:e=e.left}getNext(){if(this.nodeStack_.length===0)return null;let e=this.nodeStack_.pop(),t;if(this.resultGenerator_?t=this.resultGenerator_(e.key,e.value):t={key:e.key,value:e.value},this.isReverse_)for(e=e.left;!e.isEmpty();)this.nodeStack_.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack_.push(e),e=e.left;return t}hasNext(){return this.nodeStack_.length>0}peek(){if(this.nodeStack_.length===0)return null;const e=this.nodeStack_[this.nodeStack_.length-1];return this.resultGenerator_?this.resultGenerator_(e.key,e.value):{key:e.key,value:e.value}}}class Y{constructor(e,t,s,i,r){this.key=e,this.value=t,this.color=s??Y.RED,this.left=i??se.EMPTY_NODE,this.right=r??se.EMPTY_NODE}copy(e,t,s,i,r){return new Y(e??this.key,t??this.value,s??this.color,i??this.left,r??this.right)}count(){return this.left.count()+1+this.right.count()}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||!!e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min_(){return this.left.isEmpty()?this:this.left.min_()}minKey(){return this.min_().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,s){let i=this;const r=s(e,i.key);return r<0?i=i.copy(null,null,null,i.left.insert(e,t,s),null):r===0?i=i.copy(null,t,null,null,null):i=i.copy(null,null,null,null,i.right.insert(e,t,s)),i.fixUp_()}removeMin_(){if(this.left.isEmpty())return se.EMPTY_NODE;let e=this;return!e.left.isRed_()&&!e.left.left.isRed_()&&(e=e.moveRedLeft_()),e=e.copy(null,null,null,e.left.removeMin_(),null),e.fixUp_()}remove(e,t){let s,i;if(s=this,t(e,s.key)<0)!s.left.isEmpty()&&!s.left.isRed_()&&!s.left.left.isRed_()&&(s=s.moveRedLeft_()),s=s.copy(null,null,null,s.left.remove(e,t),null);else{if(s.left.isRed_()&&(s=s.rotateRight_()),!s.right.isEmpty()&&!s.right.isRed_()&&!s.right.left.isRed_()&&(s=s.moveRedRight_()),t(e,s.key)===0){if(s.right.isEmpty())return se.EMPTY_NODE;i=s.right.min_(),s=s.copy(i.key,i.value,null,null,s.right.removeMin_())}s=s.copy(null,null,null,null,s.right.remove(e,t))}return s.fixUp_()}isRed_(){return this.color}fixUp_(){let e=this;return e.right.isRed_()&&!e.left.isRed_()&&(e=e.rotateLeft_()),e.left.isRed_()&&e.left.left.isRed_()&&(e=e.rotateRight_()),e.left.isRed_()&&e.right.isRed_()&&(e=e.colorFlip_()),e}moveRedLeft_(){let e=this.colorFlip_();return e.right.left.isRed_()&&(e=e.copy(null,null,null,null,e.right.rotateRight_()),e=e.rotateLeft_(),e=e.colorFlip_()),e}moveRedRight_(){let e=this.colorFlip_();return e.left.left.isRed_()&&(e=e.rotateRight_(),e=e.colorFlip_()),e}rotateLeft_(){const e=this.copy(null,null,Y.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight_(){const e=this.copy(null,null,Y.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip_(){const e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth_(){const e=this.check_();return Math.pow(2,e)<=this.count()+1}check_(){if(this.isRed_()&&this.left.isRed_())throw new Error("Red node has red child("+this.key+","+this.value+")");if(this.right.isRed_())throw new Error("Right child of ("+this.key+","+this.value+") is red");const e=this.left.check_();if(e!==this.right.check_())throw new Error("Black depths differ");return e+(this.isRed_()?0:1)}}Y.RED=!0;Y.BLACK=!1;class eh{copy(e,t,s,i,r){return this}insert(e,t,s){return new Y(e,t,null)}remove(e,t){return this}count(){return 0}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}check_(){return 0}isRed_(){return!1}}class se{constructor(e,t=se.EMPTY_NODE){this.comparator_=e,this.root_=t}insert(e,t){return new se(this.comparator_,this.root_.insert(e,t,this.comparator_).copy(null,null,Y.BLACK,null,null))}remove(e){return new se(this.comparator_,this.root_.remove(e,this.comparator_).copy(null,null,Y.BLACK,null,null))}get(e){let t,s=this.root_;for(;!s.isEmpty();){if(t=this.comparator_(e,s.key),t===0)return s.value;t<0?s=s.left:t>0&&(s=s.right)}return null}getPredecessorKey(e){let t,s=this.root_,i=null;for(;!s.isEmpty();)if(t=this.comparator_(e,s.key),t===0){if(s.left.isEmpty())return i?i.key:null;for(s=s.left;!s.right.isEmpty();)s=s.right;return s.key}else t<0?s=s.left:t>0&&(i=s,s=s.right);throw new Error("Attempted to find predecessor key for a nonexistent key.  What gives?")}isEmpty(){return this.root_.isEmpty()}count(){return this.root_.count()}minKey(){return this.root_.minKey()}maxKey(){return this.root_.maxKey()}inorderTraversal(e){return this.root_.inorderTraversal(e)}reverseTraversal(e){return this.root_.reverseTraversal(e)}getIterator(e){return new Yt(this.root_,null,this.comparator_,!1,e)}getIteratorFrom(e,t){return new Yt(this.root_,e,this.comparator_,!1,t)}getReverseIteratorFrom(e,t){return new Yt(this.root_,e,this.comparator_,!0,t)}getReverseIterator(e){return new Yt(this.root_,null,this.comparator_,!0,e)}}se.EMPTY_NODE=new eh;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function th(n,e){return ze(n.name,e.name)}function Ds(n,e){return ze(n,e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let ls;function nh(n){ls=n}const eo=function(n){return typeof n=="number"?"number:"+Pr(n):"string:"+n},to=function(n){if(n.isLeafNode()){const e=n.val();p(typeof e=="string"||typeof e=="number"||typeof e=="object"&&_e(e,".sv"),"Priority must be a string or number.")}else p(n===ls||n.isEmpty(),"priority of unexpected type.");p(n===ls||n.getPriority().isEmpty(),"Priority nodes can't have a priority of their own.")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Bi;class q{static set __childrenNodeConstructor(e){Bi=e}static get __childrenNodeConstructor(){return Bi}constructor(e,t=q.__childrenNodeConstructor.EMPTY_NODE){this.value_=e,this.priorityNode_=t,this.lazyHash_=null,p(this.value_!==void 0&&this.value_!==null,"LeafNode shouldn't be created with null/undefined value."),to(this.priorityNode_)}isLeafNode(){return!0}getPriority(){return this.priorityNode_}updatePriority(e){return new q(this.value_,e)}getImmediateChild(e){return e===".priority"?this.priorityNode_:q.__childrenNodeConstructor.EMPTY_NODE}getChild(e){return I(e)?this:w(e)===".priority"?this.priorityNode_:q.__childrenNodeConstructor.EMPTY_NODE}hasChild(){return!1}getPredecessorChildName(e,t){return null}updateImmediateChild(e,t){return e===".priority"?this.updatePriority(t):t.isEmpty()&&e!==".priority"?this:q.__childrenNodeConstructor.EMPTY_NODE.updateImmediateChild(e,t).updatePriority(this.priorityNode_)}updateChild(e,t){const s=w(e);return s===null?t:t.isEmpty()&&s!==".priority"?this:(p(s!==".priority"||Ne(e)===1,".priority must be the last token in a path"),this.updateImmediateChild(s,q.__childrenNodeConstructor.EMPTY_NODE.updateChild(P(e),t)))}isEmpty(){return!1}numChildren(){return 0}forEachChild(e,t){return!1}val(e){return e&&!this.getPriority().isEmpty()?{".value":this.getValue(),".priority":this.getPriority().val()}:this.getValue()}hash(){if(this.lazyHash_===null){let e="";this.priorityNode_.isEmpty()||(e+="priority:"+eo(this.priorityNode_.val())+":");const t=typeof this.value_;e+=t+":",t==="number"?e+=Pr(this.value_):e+=this.value_,this.lazyHash_=Ar(e)}return this.lazyHash_}getValue(){return this.value_}compareTo(e){return e===q.__childrenNodeConstructor.EMPTY_NODE?1:e instanceof q.__childrenNodeConstructor?-1:(p(e.isLeafNode(),"Unknown node type"),this.compareToLeafNode_(e))}compareToLeafNode_(e){const t=typeof e.value_,s=typeof this.value_,i=q.VALUE_TYPE_ORDER.indexOf(t),r=q.VALUE_TYPE_ORDER.indexOf(s);return p(i>=0,"Unknown leaf type: "+t),p(r>=0,"Unknown leaf type: "+s),i===r?s==="object"?0:this.value_<e.value_?-1:this.value_===e.value_?0:1:r-i}withIndex(){return this}isIndexed(){return!0}equals(e){if(e===this)return!0;if(e.isLeafNode()){const t=e;return this.value_===t.value_&&this.priorityNode_.equals(t.priorityNode_)}else return!1}}q.VALUE_TYPE_ORDER=["object","boolean","number","string"];/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let no,so;function sh(n){no=n}function ih(n){so=n}class rh extends gn{compare(e,t){const s=e.node.getPriority(),i=t.node.getPriority(),r=s.compareTo(i);return r===0?ze(e.name,t.name):r}isDefinedOn(e){return!e.getPriority().isEmpty()}indexedValueChanged(e,t){return!e.getPriority().equals(t.getPriority())}minPost(){return T.MIN}maxPost(){return new T(Ue,new q("[PRIORITY-POST]",so))}makePost(e,t){const s=no(e);return new T(t,new q("[PRIORITY-POST]",s))}toString(){return".priority"}}const $=new rh;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const oh=Math.log(2);class ah{constructor(e){const t=r=>parseInt(Math.log(r)/oh,10),s=r=>parseInt(Array(r+1).join("1"),2);this.count=t(e+1),this.current_=this.count-1;const i=s(this.count);this.bits_=e+1&i}nextBitIsOne(){const e=!(this.bits_&1<<this.current_);return this.current_--,e}}const sn=function(n,e,t,s){n.sort(e);const i=function(l,c){const u=c-l;let h,d;if(u===0)return null;if(u===1)return h=n[l],d=t?t(h):h,new Y(d,h.node,Y.BLACK,null,null);{const m=parseInt(u/2,10)+l,v=i(l,m),R=i(m+1,c);return h=n[m],d=t?t(h):h,new Y(d,h.node,Y.BLACK,v,R)}},r=function(l){let c=null,u=null,h=n.length;const d=function(v,R){const L=h-v,ne=h;h-=v;const me=i(L+1,ne),ie=n[L],Pe=t?t(ie):ie;m(new Y(Pe,ie.node,R,null,me))},m=function(v){c?(c.left=v,c=v):(u=v,c=v)};for(let v=0;v<l.count;++v){const R=l.nextBitIsOne(),L=Math.pow(2,l.count-(v+1));R?d(L,Y.BLACK):(d(L,Y.BLACK),d(L,Y.RED))}return u},o=new ah(n.length),a=r(o);return new se(s||e,a)};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let zn;const Ge={};class ye{static get Default(){return p(Ge&&$,"ChildrenNode.ts has not been loaded"),zn=zn||new ye({".priority":Ge},{".priority":$}),zn}constructor(e,t){this.indexes_=e,this.indexSet_=t}get(e){const t=Ze(this.indexes_,e);if(!t)throw new Error("No index defined for "+e);return t instanceof se?t:null}hasIndex(e){return _e(this.indexSet_,e.toString())}addIndex(e,t){p(e!==Xe,"KeyIndex always exists and isn't meant to be added to the IndexMap.");const s=[];let i=!1;const r=t.getIterator(T.Wrap);let o=r.getNext();for(;o;)i=i||e.isDefinedOn(o.node),s.push(o),o=r.getNext();let a;i?a=sn(s,e.getCompare()):a=Ge;const l=e.toString(),c={...this.indexSet_};c[l]=e;const u={...this.indexes_};return u[l]=a,new ye(u,c)}addToIndexes(e,t){const s=Xt(this.indexes_,(i,r)=>{const o=Ze(this.indexSet_,r);if(p(o,"Missing index implementation for "+r),i===Ge)if(o.isDefinedOn(e.node)){const a=[],l=t.getIterator(T.Wrap);let c=l.getNext();for(;c;)c.name!==e.name&&a.push(c),c=l.getNext();return a.push(e),sn(a,o.getCompare())}else return Ge;else{const a=t.get(e.name);let l=i;return a&&(l=l.remove(new T(e.name,a))),l.insert(e,e.node)}});return new ye(s,this.indexSet_)}removeFromIndexes(e,t){const s=Xt(this.indexes_,i=>{if(i===Ge)return i;{const r=t.get(e.name);return r?i.remove(new T(e.name,r)):i}});return new ye(s,this.indexSet_)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let mt;class C{static get EMPTY_NODE(){return mt||(mt=new C(new se(Ds),null,ye.Default))}constructor(e,t,s){this.children_=e,this.priorityNode_=t,this.indexMap_=s,this.lazyHash_=null,this.priorityNode_&&to(this.priorityNode_),this.children_.isEmpty()&&p(!this.priorityNode_||this.priorityNode_.isEmpty(),"An empty node cannot have a priority")}isLeafNode(){return!1}getPriority(){return this.priorityNode_||mt}updatePriority(e){return this.children_.isEmpty()?this:new C(this.children_,e,this.indexMap_)}getImmediateChild(e){if(e===".priority")return this.getPriority();{const t=this.children_.get(e);return t===null?mt:t}}getChild(e){const t=w(e);return t===null?this:this.getImmediateChild(t).getChild(P(e))}hasChild(e){return this.children_.get(e)!==null}updateImmediateChild(e,t){if(p(t,"We should always be passing snapshot nodes"),e===".priority")return this.updatePriority(t);{const s=new T(e,t);let i,r;t.isEmpty()?(i=this.children_.remove(e),r=this.indexMap_.removeFromIndexes(s,this.children_)):(i=this.children_.insert(e,t),r=this.indexMap_.addToIndexes(s,this.children_));const o=i.isEmpty()?mt:this.priorityNode_;return new C(i,o,r)}}updateChild(e,t){const s=w(e);if(s===null)return t;{p(w(e)!==".priority"||Ne(e)===1,".priority must be the last token in a path");const i=this.getImmediateChild(s).updateChild(P(e),t);return this.updateImmediateChild(s,i)}}isEmpty(){return this.children_.isEmpty()}numChildren(){return this.children_.count()}val(e){if(this.isEmpty())return null;const t={};let s=0,i=0,r=!0;if(this.forEachChild($,(o,a)=>{t[o]=a.val(e),s++,r&&C.INTEGER_REGEXP_.test(o)?i=Math.max(i,Number(o)):r=!1}),!e&&r&&i<2*s){const o=[];for(const a in t)o[a]=t[a];return o}else return e&&!this.getPriority().isEmpty()&&(t[".priority"]=this.getPriority().val()),t}hash(){if(this.lazyHash_===null){let e="";this.getPriority().isEmpty()||(e+="priority:"+eo(this.getPriority().val())+":"),this.forEachChild($,(t,s)=>{const i=s.hash();i!==""&&(e+=":"+t+":"+i)}),this.lazyHash_=e===""?"":Ar(e)}return this.lazyHash_}getPredecessorChildName(e,t,s){const i=this.resolveIndex_(s);if(i){const r=i.getPredecessorKey(new T(e,t));return r?r.name:null}else return this.children_.getPredecessorKey(e)}getFirstChildName(e){const t=this.resolveIndex_(e);if(t){const s=t.minKey();return s&&s.name}else return this.children_.minKey()}getFirstChild(e){const t=this.getFirstChildName(e);return t?new T(t,this.children_.get(t)):null}getLastChildName(e){const t=this.resolveIndex_(e);if(t){const s=t.maxKey();return s&&s.name}else return this.children_.maxKey()}getLastChild(e){const t=this.getLastChildName(e);return t?new T(t,this.children_.get(t)):null}forEachChild(e,t){const s=this.resolveIndex_(e);return s?s.inorderTraversal(i=>t(i.name,i.node)):this.children_.inorderTraversal(t)}getIterator(e){return this.getIteratorFrom(e.minPost(),e)}getIteratorFrom(e,t){const s=this.resolveIndex_(t);if(s)return s.getIteratorFrom(e,i=>i);{const i=this.children_.getIteratorFrom(e.name,T.Wrap);let r=i.peek();for(;r!=null&&t.compare(r,e)<0;)i.getNext(),r=i.peek();return i}}getReverseIterator(e){return this.getReverseIteratorFrom(e.maxPost(),e)}getReverseIteratorFrom(e,t){const s=this.resolveIndex_(t);if(s)return s.getReverseIteratorFrom(e,i=>i);{const i=this.children_.getReverseIteratorFrom(e.name,T.Wrap);let r=i.peek();for(;r!=null&&t.compare(r,e)>0;)i.getNext(),r=i.peek();return i}}compareTo(e){return this.isEmpty()?e.isEmpty()?0:-1:e.isLeafNode()||e.isEmpty()?1:e===Bt?-1:0}withIndex(e){if(e===Xe||this.indexMap_.hasIndex(e))return this;{const t=this.indexMap_.addIndex(e,this.children_);return new C(this.children_,this.priorityNode_,t)}}isIndexed(e){return e===Xe||this.indexMap_.hasIndex(e)}equals(e){if(e===this)return!0;if(e.isLeafNode())return!1;{const t=e;if(this.getPriority().equals(t.getPriority()))if(this.children_.count()===t.children_.count()){const s=this.getIterator($),i=t.getIterator($);let r=s.getNext(),o=i.getNext();for(;r&&o;){if(r.name!==o.name||!r.node.equals(o.node))return!1;r=s.getNext(),o=i.getNext()}return r===null&&o===null}else return!1;else return!1}}resolveIndex_(e){return e===Xe?null:this.indexMap_.get(e.toString())}}C.INTEGER_REGEXP_=/^(0|[1-9]\d*)$/;class lh extends C{constructor(){super(new se(Ds),C.EMPTY_NODE,ye.Default)}compareTo(e){return e===this?0:1}equals(e){return e===this}getPriority(){return this}getImmediateChild(e){return C.EMPTY_NODE}isEmpty(){return!1}}const Bt=new lh;Object.defineProperties(T,{MIN:{value:new T(tt,C.EMPTY_NODE)},MAX:{value:new T(Ue,Bt)}});Zr.__EMPTY_NODE=C.EMPTY_NODE;q.__childrenNodeConstructor=C;nh(Bt);ih(Bt);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ch=!0;function U(n,e=null){if(n===null)return C.EMPTY_NODE;if(typeof n=="object"&&".priority"in n&&(e=n[".priority"]),p(e===null||typeof e=="string"||typeof e=="number"||typeof e=="object"&&".sv"in e,"Invalid priority type found: "+typeof e),typeof n=="object"&&".value"in n&&n[".value"]!==null&&(n=n[".value"]),typeof n!="object"||".sv"in n){const t=n;return new q(t,U(e))}if(!(n instanceof Array)&&ch){const t=[];let s=!1;if(Q(n,(o,a)=>{if(o.substring(0,1)!=="."){const l=U(a);l.isEmpty()||(s=s||!l.getPriority().isEmpty(),t.push(new T(o,l)))}}),t.length===0)return C.EMPTY_NODE;const r=sn(t,th,o=>o.name,Ds);if(s){const o=sn(t,$.getCompare());return new C(r,U(e),new ye({".priority":o},{".priority":$}))}else return new C(r,U(e),ye.Default)}else{let t=C.EMPTY_NODE;return Q(n,(s,i)=>{if(_e(n,s)&&s.substring(0,1)!=="."){const r=U(i);(r.isLeafNode()||!r.isEmpty())&&(t=t.updateImmediateChild(s,r))}}),t.updatePriority(U(e))}}sh(U);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class hh extends gn{constructor(e){super(),this.indexPath_=e,p(!I(e)&&w(e)!==".priority","Can't create PathIndex with empty path or .priority key")}extractChild(e){return e.getChild(this.indexPath_)}isDefinedOn(e){return!e.getChild(this.indexPath_).isEmpty()}compare(e,t){const s=this.extractChild(e.node),i=this.extractChild(t.node),r=s.compareTo(i);return r===0?ze(e.name,t.name):r}makePost(e,t){const s=U(e),i=C.EMPTY_NODE.updateChild(this.indexPath_,s);return new T(t,i)}maxPost(){const e=C.EMPTY_NODE.updateChild(this.indexPath_,Bt);return new T(Ue,e)}toString(){return kt(this.indexPath_,0).join("/")}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class uh extends gn{compare(e,t){const s=e.node.compareTo(t.node);return s===0?ze(e.name,t.name):s}isDefinedOn(e){return!0}indexedValueChanged(e,t){return!e.equals(t)}minPost(){return T.MIN}maxPost(){return T.MAX}makePost(e,t){const s=U(e);return new T(t,s)}toString(){return".value"}}const dh=new uh;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function io(n){return{type:"value",snapshotNode:n}}function nt(n,e){return{type:"child_added",snapshotNode:e,childName:n}}function At(n,e){return{type:"child_removed",snapshotNode:e,childName:n}}function Dt(n,e,t){return{type:"child_changed",snapshotNode:e,childName:n,oldSnap:t}}function fh(n,e){return{type:"child_moved",snapshotNode:e,childName:n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ps{constructor(e){this.index_=e}updateChild(e,t,s,i,r,o){p(e.isIndexed(this.index_),"A node must be indexed if only a child is updated");const a=e.getImmediateChild(t);return a.getChild(i).equals(s.getChild(i))&&a.isEmpty()===s.isEmpty()||(o!=null&&(s.isEmpty()?e.hasChild(t)?o.trackChildChange(At(t,a)):p(e.isLeafNode(),"A child remove without an old child only makes sense on a leaf node"):a.isEmpty()?o.trackChildChange(nt(t,s)):o.trackChildChange(Dt(t,s,a))),e.isLeafNode()&&s.isEmpty())?e:e.updateImmediateChild(t,s).withIndex(this.index_)}updateFullNode(e,t,s){return s!=null&&(e.isLeafNode()||e.forEachChild($,(i,r)=>{t.hasChild(i)||s.trackChildChange(At(i,r))}),t.isLeafNode()||t.forEachChild($,(i,r)=>{if(e.hasChild(i)){const o=e.getImmediateChild(i);o.equals(r)||s.trackChildChange(Dt(i,r,o))}else s.trackChildChange(nt(i,r))})),t.withIndex(this.index_)}updatePriority(e,t){return e.isEmpty()?C.EMPTY_NODE:e.updatePriority(t)}filtersNodes(){return!1}getIndexedFilter(){return this}getIndex(){return this.index_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Pt{constructor(e){this.indexedFilter_=new Ps(e.getIndex()),this.index_=e.getIndex(),this.startPost_=Pt.getStartPost_(e),this.endPost_=Pt.getEndPost_(e),this.startIsInclusive_=!e.startAfterSet_,this.endIsInclusive_=!e.endBeforeSet_}getStartPost(){return this.startPost_}getEndPost(){return this.endPost_}matches(e){const t=this.startIsInclusive_?this.index_.compare(this.getStartPost(),e)<=0:this.index_.compare(this.getStartPost(),e)<0,s=this.endIsInclusive_?this.index_.compare(e,this.getEndPost())<=0:this.index_.compare(e,this.getEndPost())<0;return t&&s}updateChild(e,t,s,i,r,o){return this.matches(new T(t,s))||(s=C.EMPTY_NODE),this.indexedFilter_.updateChild(e,t,s,i,r,o)}updateFullNode(e,t,s){t.isLeafNode()&&(t=C.EMPTY_NODE);let i=t.withIndex(this.index_);i=i.updatePriority(C.EMPTY_NODE);const r=this;return t.forEachChild($,(o,a)=>{r.matches(new T(o,a))||(i=i.updateImmediateChild(o,C.EMPTY_NODE))}),this.indexedFilter_.updateFullNode(e,i,s)}updatePriority(e,t){return e}filtersNodes(){return!0}getIndexedFilter(){return this.indexedFilter_}getIndex(){return this.index_}static getStartPost_(e){if(e.hasStart()){const t=e.getIndexStartName();return e.getIndex().makePost(e.getIndexStartValue(),t)}else return e.getIndex().minPost()}static getEndPost_(e){if(e.hasEnd()){const t=e.getIndexEndName();return e.getIndex().makePost(e.getIndexEndValue(),t)}else return e.getIndex().maxPost()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ph{constructor(e){this.withinDirectionalStart=t=>this.reverse_?this.withinEndPost(t):this.withinStartPost(t),this.withinDirectionalEnd=t=>this.reverse_?this.withinStartPost(t):this.withinEndPost(t),this.withinStartPost=t=>{const s=this.index_.compare(this.rangedFilter_.getStartPost(),t);return this.startIsInclusive_?s<=0:s<0},this.withinEndPost=t=>{const s=this.index_.compare(t,this.rangedFilter_.getEndPost());return this.endIsInclusive_?s<=0:s<0},this.rangedFilter_=new Pt(e),this.index_=e.getIndex(),this.limit_=e.getLimit(),this.reverse_=!e.isViewFromLeft(),this.startIsInclusive_=!e.startAfterSet_,this.endIsInclusive_=!e.endBeforeSet_}updateChild(e,t,s,i,r,o){return this.rangedFilter_.matches(new T(t,s))||(s=C.EMPTY_NODE),e.getImmediateChild(t).equals(s)?e:e.numChildren()<this.limit_?this.rangedFilter_.getIndexedFilter().updateChild(e,t,s,i,r,o):this.fullLimitUpdateChild_(e,t,s,r,o)}updateFullNode(e,t,s){let i;if(t.isLeafNode()||t.isEmpty())i=C.EMPTY_NODE.withIndex(this.index_);else if(this.limit_*2<t.numChildren()&&t.isIndexed(this.index_)){i=C.EMPTY_NODE.withIndex(this.index_);let r;this.reverse_?r=t.getReverseIteratorFrom(this.rangedFilter_.getEndPost(),this.index_):r=t.getIteratorFrom(this.rangedFilter_.getStartPost(),this.index_);let o=0;for(;r.hasNext()&&o<this.limit_;){const a=r.getNext();if(this.withinDirectionalStart(a))if(this.withinDirectionalEnd(a))i=i.updateImmediateChild(a.name,a.node),o++;else break;else continue}}else{i=t.withIndex(this.index_),i=i.updatePriority(C.EMPTY_NODE);let r;this.reverse_?r=i.getReverseIterator(this.index_):r=i.getIterator(this.index_);let o=0;for(;r.hasNext();){const a=r.getNext();o<this.limit_&&this.withinDirectionalStart(a)&&this.withinDirectionalEnd(a)?o++:i=i.updateImmediateChild(a.name,C.EMPTY_NODE)}}return this.rangedFilter_.getIndexedFilter().updateFullNode(e,i,s)}updatePriority(e,t){return e}filtersNodes(){return!0}getIndexedFilter(){return this.rangedFilter_.getIndexedFilter()}getIndex(){return this.index_}fullLimitUpdateChild_(e,t,s,i,r){let o;if(this.reverse_){const h=this.index_.getCompare();o=(d,m)=>h(m,d)}else o=this.index_.getCompare();const a=e;p(a.numChildren()===this.limit_,"");const l=new T(t,s),c=this.reverse_?a.getFirstChild(this.index_):a.getLastChild(this.index_),u=this.rangedFilter_.matches(l);if(a.hasChild(t)){const h=a.getImmediateChild(t);let d=i.getChildAfterChild(this.index_,c,this.reverse_);for(;d!=null&&(d.name===t||a.hasChild(d.name));)d=i.getChildAfterChild(this.index_,d,this.reverse_);const m=d==null?1:o(d,l);if(u&&!s.isEmpty()&&m>=0)return r?.trackChildChange(Dt(t,s,h)),a.updateImmediateChild(t,s);{r?.trackChildChange(At(t,h));const R=a.updateImmediateChild(t,C.EMPTY_NODE);return d!=null&&this.rangedFilter_.matches(d)?(r?.trackChildChange(nt(d.name,d.node)),R.updateImmediateChild(d.name,d.node)):R}}else return s.isEmpty()?e:u&&o(c,l)>=0?(r!=null&&(r.trackChildChange(At(c.name,c.node)),r.trackChildChange(nt(t,s))),a.updateImmediateChild(t,s).updateImmediateChild(c.name,C.EMPTY_NODE)):e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xs{constructor(){this.limitSet_=!1,this.startSet_=!1,this.startNameSet_=!1,this.startAfterSet_=!1,this.endSet_=!1,this.endNameSet_=!1,this.endBeforeSet_=!1,this.limit_=0,this.viewFrom_="",this.indexStartValue_=null,this.indexStartName_="",this.indexEndValue_=null,this.indexEndName_="",this.index_=$}hasStart(){return this.startSet_}isViewFromLeft(){return this.viewFrom_===""?this.startSet_:this.viewFrom_==="l"}getIndexStartValue(){return p(this.startSet_,"Only valid if start has been set"),this.indexStartValue_}getIndexStartName(){return p(this.startSet_,"Only valid if start has been set"),this.startNameSet_?this.indexStartName_:tt}hasEnd(){return this.endSet_}getIndexEndValue(){return p(this.endSet_,"Only valid if end has been set"),this.indexEndValue_}getIndexEndName(){return p(this.endSet_,"Only valid if end has been set"),this.endNameSet_?this.indexEndName_:Ue}hasLimit(){return this.limitSet_}hasAnchoredLimit(){return this.limitSet_&&this.viewFrom_!==""}getLimit(){return p(this.limitSet_,"Only valid if limit has been set"),this.limit_}getIndex(){return this.index_}loadsAllData(){return!(this.startSet_||this.endSet_||this.limitSet_)}isDefault(){return this.loadsAllData()&&this.index_===$}copy(){const e=new xs;return e.limitSet_=this.limitSet_,e.limit_=this.limit_,e.startSet_=this.startSet_,e.startAfterSet_=this.startAfterSet_,e.indexStartValue_=this.indexStartValue_,e.startNameSet_=this.startNameSet_,e.indexStartName_=this.indexStartName_,e.endSet_=this.endSet_,e.endBeforeSet_=this.endBeforeSet_,e.indexEndValue_=this.indexEndValue_,e.endNameSet_=this.endNameSet_,e.indexEndName_=this.indexEndName_,e.index_=this.index_,e.viewFrom_=this.viewFrom_,e}}function _h(n){return n.loadsAllData()?new Ps(n.getIndex()):n.hasLimit()?new ph(n):new Pt(n)}function Ui(n){const e={};if(n.isDefault())return e;let t;if(n.index_===$?t="$priority":n.index_===dh?t="$value":n.index_===Xe?t="$key":(p(n.index_ instanceof hh,"Unrecognized index type!"),t=n.index_.toString()),e.orderBy=G(t),n.startSet_){const s=n.startAfterSet_?"startAfter":"startAt";e[s]=G(n.indexStartValue_),n.startNameSet_&&(e[s]+=","+G(n.indexStartName_))}if(n.endSet_){const s=n.endBeforeSet_?"endBefore":"endAt";e[s]=G(n.indexEndValue_),n.endNameSet_&&(e[s]+=","+G(n.indexEndName_))}return n.limitSet_&&(n.isViewFromLeft()?e.limitToFirst=n.limit_:e.limitToLast=n.limit_),e}function Wi(n){const e={};if(n.startSet_&&(e.sp=n.indexStartValue_,n.startNameSet_&&(e.sn=n.indexStartName_),e.sin=!n.startAfterSet_),n.endSet_&&(e.ep=n.indexEndValue_,n.endNameSet_&&(e.en=n.indexEndName_),e.ein=!n.endBeforeSet_),n.limitSet_){e.l=n.limit_;let t=n.viewFrom_;t===""&&(n.isViewFromLeft()?t="l":t="r"),e.vf=t}return n.index_!==$&&(e.i=n.index_.toString()),e}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class rn extends Kr{reportStats(e){throw new Error("Method not implemented.")}static getListenId_(e,t){return t!==void 0?"tag$"+t:(p(e._queryParams.isDefault(),"should have a tag if it's not a default query."),e._path.toString())}constructor(e,t,s,i){super(),this.repoInfo_=e,this.onDataUpdate_=t,this.authTokenProvider_=s,this.appCheckTokenProvider_=i,this.log_=$t("p:rest:"),this.listens_={}}listen(e,t,s,i){const r=e._path.toString();this.log_("Listen called for "+r+" "+e._queryIdentifier);const o=rn.getListenId_(e,s),a={};this.listens_[o]=a;const l=Ui(e._queryParams);this.restRequest_(r+".json",l,(c,u)=>{let h=u;if(c===404&&(h=null,c=null),c===null&&this.onDataUpdate_(r,h,!1,s),Ze(this.listens_,o)===a){let d;c?c===401?d="permission_denied":d="rest_error:"+c:d="ok",i(d,null)}})}unlisten(e,t){const s=rn.getListenId_(e,t);delete this.listens_[s]}get(e){const t=Ui(e._queryParams),s=e._path.toString(),i=new pe;return this.restRequest_(s+".json",t,(r,o)=>{let a=o;r===404&&(a=null,r=null),r===null?(this.onDataUpdate_(s,a,!1,null),i.resolve(a)):i.reject(new Error(a))}),i.promise}refreshAuthToken(e){}restRequest_(e,t={},s){return t.format="export",Promise.all([this.authTokenProvider_.getToken(!1),this.appCheckTokenProvider_.getToken(!1)]).then(([i,r])=>{i&&i.accessToken&&(t.auth=i.accessToken),r&&r.token&&(t.ac=r.token);const o=(this.repoInfo_.secure?"https://":"http://")+this.repoInfo_.host+e+"?ns="+this.repoInfo_.namespace+Fa(t);this.log_("Sending REST request for "+o);const a=new XMLHttpRequest;a.onreadystatechange=()=>{if(s&&a.readyState===4){this.log_("REST Response for "+o+" received. status:",a.status,"response:",a.responseText);let l=null;if(a.status>=200&&a.status<300){try{l=It(a.responseText)}catch{te("Failed to parse JSON response for "+o+": "+a.responseText)}s(null,l)}else a.status!==401&&a.status!==404&&te("Got unsuccessful REST response for "+o+" Status: "+a.status),s(a.status);s=null}},a.open("GET",o,!0),a.send()})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mh{constructor(){this.rootNode_=C.EMPTY_NODE}getNode(e){return this.rootNode_.getChild(e)}updateSnapshot(e,t){this.rootNode_=this.rootNode_.updateChild(e,t)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function on(){return{value:null,children:new Map}}function lt(n,e,t){if(I(e))n.value=t,n.children.clear();else if(n.value!==null)n.value=n.value.updateChild(e,t);else{const s=w(e);n.children.has(s)||n.children.set(s,on());const i=n.children.get(s);e=P(e),lt(i,e,t)}}function cs(n,e){if(I(e))return n.value=null,n.children.clear(),!0;if(n.value!==null){if(n.value.isLeafNode())return!1;{const t=n.value;return n.value=null,t.forEachChild($,(s,i)=>{lt(n,new D(s),i)}),cs(n,e)}}else if(n.children.size>0){const t=w(e);return e=P(e),n.children.has(t)&&cs(n.children.get(t),e)&&n.children.delete(t),n.children.size===0}else return!0}function hs(n,e,t){n.value!==null?t(e,n.value):gh(n,(s,i)=>{const r=new D(e.toString()+"/"+s);hs(i,r,t)})}function gh(n,e){n.children.forEach((t,s)=>{e(s,t)})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class yh{constructor(e){this.collection_=e,this.last_=null}get(){const e=this.collection_.get(),t={...e};return this.last_&&Q(this.last_,(s,i)=>{t[s]=t[s]-i}),this.last_=e,t}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Hi=10*1e3,vh=30*1e3,bh=300*1e3;class Ch{constructor(e,t){this.server_=t,this.statsToReport_={},this.statsListener_=new yh(e);const s=Hi+(vh-Hi)*Math.random();Ct(this.reportStats_.bind(this),Math.floor(s))}reportStats_(){const e=this.statsListener_.get(),t={};let s=!1;Q(e,(i,r)=>{r>0&&_e(this.statsToReport_,i)&&(t[i]=r,s=!0)}),s&&this.server_.reportStats(t),Ct(this.reportStats_.bind(this),Math.floor(Math.random()*2*bh))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ce;(function(n){n[n.OVERWRITE=0]="OVERWRITE",n[n.MERGE=1]="MERGE",n[n.ACK_USER_WRITE=2]="ACK_USER_WRITE",n[n.LISTEN_COMPLETE=3]="LISTEN_COMPLETE"})(ce||(ce={}));function Os(){return{fromUser:!0,fromServer:!1,queryId:null,tagged:!1}}function Ms(){return{fromUser:!1,fromServer:!0,queryId:null,tagged:!1}}function Ls(n){return{fromUser:!1,fromServer:!0,queryId:n,tagged:!0}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class an{constructor(e,t,s){this.path=e,this.affectedTree=t,this.revert=s,this.type=ce.ACK_USER_WRITE,this.source=Os()}operationForChild(e){if(I(this.path)){if(this.affectedTree.value!=null)return p(this.affectedTree.children.isEmpty(),"affectedTree should not have overlapping affected paths."),this;{const t=this.affectedTree.subtree(new D(e));return new an(k(),t,this.revert)}}else return p(w(this.path)===e,"operationForChild called for unrelated child."),new an(P(this.path),this.affectedTree,this.revert)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xt{constructor(e,t){this.source=e,this.path=t,this.type=ce.LISTEN_COMPLETE}operationForChild(e){return I(this.path)?new xt(this.source,k()):new xt(this.source,P(this.path))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class We{constructor(e,t,s){this.source=e,this.path=t,this.snap=s,this.type=ce.OVERWRITE}operationForChild(e){return I(this.path)?new We(this.source,k(),this.snap.getImmediateChild(e)):new We(this.source,P(this.path),this.snap)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class st{constructor(e,t,s){this.source=e,this.path=t,this.children=s,this.type=ce.MERGE}operationForChild(e){if(I(this.path)){const t=this.children.subtree(new D(e));return t.isEmpty()?null:t.value?new We(this.source,k(),t.value):new st(this.source,k(),t)}else return p(w(this.path)===e,"Can't get a merge for a child not on the path of the operation"),new st(this.source,P(this.path),this.children)}toString(){return"Operation("+this.path+": "+this.source.toString()+" merge: "+this.children.toString()+")"}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ke{constructor(e,t,s){this.node_=e,this.fullyInitialized_=t,this.filtered_=s}isFullyInitialized(){return this.fullyInitialized_}isFiltered(){return this.filtered_}isCompleteForPath(e){if(I(e))return this.isFullyInitialized()&&!this.filtered_;const t=w(e);return this.isCompleteForChild(t)}isCompleteForChild(e){return this.isFullyInitialized()&&!this.filtered_||this.node_.hasChild(e)}getNode(){return this.node_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Eh{constructor(e){this.query_=e,this.index_=this.query_._queryParams.getIndex()}}function wh(n,e,t,s){const i=[],r=[];return e.forEach(o=>{o.type==="child_changed"&&n.index_.indexedValueChanged(o.oldSnap,o.snapshotNode)&&r.push(fh(o.childName,o.snapshotNode))}),gt(n,i,"child_removed",e,s,t),gt(n,i,"child_added",e,s,t),gt(n,i,"child_moved",r,s,t),gt(n,i,"child_changed",e,s,t),gt(n,i,"value",e,s,t),i}function gt(n,e,t,s,i,r){const o=s.filter(a=>a.type===t);o.sort((a,l)=>Ih(n,a,l)),o.forEach(a=>{const l=Sh(n,a,r);i.forEach(c=>{c.respondsTo(a.type)&&e.push(c.createEvent(l,n.query_))})})}function Sh(n,e,t){return e.type==="value"||e.type==="child_removed"||(e.prevName=t.getPredecessorChildName(e.childName,e.snapshotNode,n.index_)),e}function Ih(n,e,t){if(e.childName==null||t.childName==null)throw ot("Should only compare child_ events.");const s=new T(e.childName,e.snapshotNode),i=new T(t.childName,t.snapshotNode);return n.index_.compare(s,i)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function yn(n,e){return{eventCache:n,serverCache:e}}function Et(n,e,t,s){return yn(new ke(e,t,s),n.serverCache)}function ro(n,e,t,s){return yn(n.eventCache,new ke(e,t,s))}function ln(n){return n.eventCache.isFullyInitialized()?n.eventCache.getNode():null}function He(n){return n.serverCache.isFullyInitialized()?n.serverCache.getNode():null}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let jn;const Th=()=>(jn||(jn=new se(uc)),jn);class O{static fromObject(e){let t=new O(null);return Q(e,(s,i)=>{t=t.set(new D(s),i)}),t}constructor(e,t=Th()){this.value=e,this.children=t}isEmpty(){return this.value===null&&this.children.isEmpty()}findRootMostMatchingPathAndValue(e,t){if(this.value!=null&&t(this.value))return{path:k(),value:this.value};if(I(e))return null;{const s=w(e),i=this.children.get(s);if(i!==null){const r=i.findRootMostMatchingPathAndValue(P(e),t);return r!=null?{path:F(new D(s),r.path),value:r.value}:null}else return null}}findRootMostValueAndPath(e){return this.findRootMostMatchingPathAndValue(e,()=>!0)}subtree(e){if(I(e))return this;{const t=w(e),s=this.children.get(t);return s!==null?s.subtree(P(e)):new O(null)}}set(e,t){if(I(e))return new O(t,this.children);{const s=w(e),r=(this.children.get(s)||new O(null)).set(P(e),t),o=this.children.insert(s,r);return new O(this.value,o)}}remove(e){if(I(e))return this.children.isEmpty()?new O(null):new O(null,this.children);{const t=w(e),s=this.children.get(t);if(s){const i=s.remove(P(e));let r;return i.isEmpty()?r=this.children.remove(t):r=this.children.insert(t,i),this.value===null&&r.isEmpty()?new O(null):new O(this.value,r)}else return this}}get(e){if(I(e))return this.value;{const t=w(e),s=this.children.get(t);return s?s.get(P(e)):null}}setTree(e,t){if(I(e))return t;{const s=w(e),r=(this.children.get(s)||new O(null)).setTree(P(e),t);let o;return r.isEmpty()?o=this.children.remove(s):o=this.children.insert(s,r),new O(this.value,o)}}fold(e){return this.fold_(k(),e)}fold_(e,t){const s={};return this.children.inorderTraversal((i,r)=>{s[i]=r.fold_(F(e,i),t)}),t(e,this.value,s)}findOnPath(e,t){return this.findOnPath_(e,k(),t)}findOnPath_(e,t,s){const i=this.value?s(t,this.value):!1;if(i)return i;if(I(e))return null;{const r=w(e),o=this.children.get(r);return o?o.findOnPath_(P(e),F(t,r),s):null}}foreachOnPath(e,t){return this.foreachOnPath_(e,k(),t)}foreachOnPath_(e,t,s){if(I(e))return this;{this.value&&s(t,this.value);const i=w(e),r=this.children.get(i);return r?r.foreachOnPath_(P(e),F(t,i),s):new O(null)}}foreach(e){this.foreach_(k(),e)}foreach_(e,t){this.children.inorderTraversal((s,i)=>{i.foreach_(F(e,s),t)}),this.value&&t(e,this.value)}foreachChild(e){this.children.inorderTraversal((t,s)=>{s.value&&e(t,s.value)})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class he{constructor(e){this.writeTree_=e}static empty(){return new he(new O(null))}}function wt(n,e,t){if(I(e))return new he(new O(t));{const s=n.writeTree_.findRootMostValueAndPath(e);if(s!=null){const i=s.path;let r=s.value;const o=ee(i,e);return r=r.updateChild(o,t),new he(n.writeTree_.set(i,r))}else{const i=new O(t),r=n.writeTree_.setTree(e,i);return new he(r)}}}function us(n,e,t){let s=n;return Q(t,(i,r)=>{s=wt(s,F(e,i),r)}),s}function Vi(n,e){if(I(e))return he.empty();{const t=n.writeTree_.setTree(e,new O(null));return new he(t)}}function ds(n,e){return je(n,e)!=null}function je(n,e){const t=n.writeTree_.findRootMostValueAndPath(e);return t!=null?n.writeTree_.get(t.path).getChild(ee(t.path,e)):null}function zi(n){const e=[],t=n.writeTree_.value;return t!=null?t.isLeafNode()||t.forEachChild($,(s,i)=>{e.push(new T(s,i))}):n.writeTree_.children.inorderTraversal((s,i)=>{i.value!=null&&e.push(new T(s,i.value))}),e}function Te(n,e){if(I(e))return n;{const t=je(n,e);return t!=null?new he(new O(t)):new he(n.writeTree_.subtree(e))}}function fs(n){return n.writeTree_.isEmpty()}function it(n,e){return oo(k(),n.writeTree_,e)}function oo(n,e,t){if(e.value!=null)return t.updateChild(n,e.value);{let s=null;return e.children.inorderTraversal((i,r)=>{i===".priority"?(p(r.value!==null,"Priority writes must always be leaf nodes"),s=r.value):t=oo(F(n,i),r,t)}),!t.getChild(n).isEmpty()&&s!==null&&(t=t.updateChild(F(n,".priority"),s)),t}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function vn(n,e){return ho(e,n)}function Rh(n,e,t,s,i){p(s>n.lastWriteId,"Stacking an older write on top of newer ones"),i===void 0&&(i=!0),n.allWrites.push({path:e,snap:t,writeId:s,visible:i}),i&&(n.visibleWrites=wt(n.visibleWrites,e,t)),n.lastWriteId=s}function Nh(n,e,t,s){p(s>n.lastWriteId,"Stacking an older merge on top of newer ones"),n.allWrites.push({path:e,children:t,writeId:s,visible:!0}),n.visibleWrites=us(n.visibleWrites,e,t),n.lastWriteId=s}function kh(n,e){for(let t=0;t<n.allWrites.length;t++){const s=n.allWrites[t];if(s.writeId===e)return s}return null}function Ah(n,e){const t=n.allWrites.findIndex(a=>a.writeId===e);p(t>=0,"removeWrite called with nonexistent writeId.");const s=n.allWrites[t];n.allWrites.splice(t,1);let i=s.visible,r=!1,o=n.allWrites.length-1;for(;i&&o>=0;){const a=n.allWrites[o];a.visible&&(o>=t&&Dh(a,s.path)?i=!1:re(s.path,a.path)&&(r=!0)),o--}if(i){if(r)return Ph(n),!0;if(s.snap)n.visibleWrites=Vi(n.visibleWrites,s.path);else{const a=s.children;Q(a,l=>{n.visibleWrites=Vi(n.visibleWrites,F(s.path,l))})}return!0}else return!1}function Dh(n,e){if(n.snap)return re(n.path,e);for(const t in n.children)if(n.children.hasOwnProperty(t)&&re(F(n.path,t),e))return!0;return!1}function Ph(n){n.visibleWrites=ao(n.allWrites,xh,k()),n.allWrites.length>0?n.lastWriteId=n.allWrites[n.allWrites.length-1].writeId:n.lastWriteId=-1}function xh(n){return n.visible}function ao(n,e,t){let s=he.empty();for(let i=0;i<n.length;++i){const r=n[i];if(e(r)){const o=r.path;let a;if(r.snap)re(t,o)?(a=ee(t,o),s=wt(s,a,r.snap)):re(o,t)&&(a=ee(o,t),s=wt(s,k(),r.snap.getChild(a)));else if(r.children){if(re(t,o))a=ee(t,o),s=us(s,a,r.children);else if(re(o,t))if(a=ee(o,t),I(a))s=us(s,k(),r.children);else{const l=Ze(r.children,w(a));if(l){const c=l.getChild(P(a));s=wt(s,k(),c)}}}else throw ot("WriteRecord should have .snap or .children")}}return s}function lo(n,e,t,s,i){if(!s&&!i){const r=je(n.visibleWrites,e);if(r!=null)return r;{const o=Te(n.visibleWrites,e);if(fs(o))return t;if(t==null&&!ds(o,k()))return null;{const a=t||C.EMPTY_NODE;return it(o,a)}}}else{const r=Te(n.visibleWrites,e);if(!i&&fs(r))return t;if(!i&&t==null&&!ds(r,k()))return null;{const o=function(c){return(c.visible||i)&&(!s||!~s.indexOf(c.writeId))&&(re(c.path,e)||re(e,c.path))},a=ao(n.allWrites,o,e),l=t||C.EMPTY_NODE;return it(a,l)}}}function Oh(n,e,t){let s=C.EMPTY_NODE;const i=je(n.visibleWrites,e);if(i)return i.isLeafNode()||i.forEachChild($,(r,o)=>{s=s.updateImmediateChild(r,o)}),s;if(t){const r=Te(n.visibleWrites,e);return t.forEachChild($,(o,a)=>{const l=it(Te(r,new D(o)),a);s=s.updateImmediateChild(o,l)}),zi(r).forEach(o=>{s=s.updateImmediateChild(o.name,o.node)}),s}else{const r=Te(n.visibleWrites,e);return zi(r).forEach(o=>{s=s.updateImmediateChild(o.name,o.node)}),s}}function Mh(n,e,t,s,i){p(s||i,"Either existingEventSnap or existingServerSnap must exist");const r=F(e,t);if(ds(n.visibleWrites,r))return null;{const o=Te(n.visibleWrites,r);return fs(o)?i.getChild(t):it(o,i.getChild(t))}}function Lh(n,e,t,s){const i=F(e,t),r=je(n.visibleWrites,i);if(r!=null)return r;if(s.isCompleteForChild(t)){const o=Te(n.visibleWrites,i);return it(o,s.getNode().getImmediateChild(t))}else return null}function Fh(n,e){return je(n.visibleWrites,e)}function $h(n,e,t,s,i,r,o){let a;const l=Te(n.visibleWrites,e),c=je(l,k());if(c!=null)a=c;else if(t!=null)a=it(l,t);else return[];if(a=a.withIndex(o),!a.isEmpty()&&!a.isLeafNode()){const u=[],h=o.getCompare(),d=r?a.getReverseIteratorFrom(s,o):a.getIteratorFrom(s,o);let m=d.getNext();for(;m&&u.length<i;)h(m,s)!==0&&u.push(m),m=d.getNext();return u}else return[]}function Bh(){return{visibleWrites:he.empty(),allWrites:[],lastWriteId:-1}}function cn(n,e,t,s){return lo(n.writeTree,n.treePath,e,t,s)}function Fs(n,e){return Oh(n.writeTree,n.treePath,e)}function ji(n,e,t,s){return Mh(n.writeTree,n.treePath,e,t,s)}function hn(n,e){return Fh(n.writeTree,F(n.treePath,e))}function Uh(n,e,t,s,i,r){return $h(n.writeTree,n.treePath,e,t,s,i,r)}function $s(n,e,t){return Lh(n.writeTree,n.treePath,e,t)}function co(n,e){return ho(F(n.treePath,e),n.writeTree)}function ho(n,e){return{treePath:n,writeTree:e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Wh{constructor(){this.changeMap=new Map}trackChildChange(e){const t=e.type,s=e.childName;p(t==="child_added"||t==="child_changed"||t==="child_removed","Only child changes supported for tracking"),p(s!==".priority","Only non-priority child changes can be tracked.");const i=this.changeMap.get(s);if(i){const r=i.type;if(t==="child_added"&&r==="child_removed")this.changeMap.set(s,Dt(s,e.snapshotNode,i.snapshotNode));else if(t==="child_removed"&&r==="child_added")this.changeMap.delete(s);else if(t==="child_removed"&&r==="child_changed")this.changeMap.set(s,At(s,i.oldSnap));else if(t==="child_changed"&&r==="child_added")this.changeMap.set(s,nt(s,e.snapshotNode));else if(t==="child_changed"&&r==="child_changed")this.changeMap.set(s,Dt(s,e.snapshotNode,i.oldSnap));else throw ot("Illegal combination of changes: "+e+" occurred after "+i)}else this.changeMap.set(s,e)}getChanges(){return Array.from(this.changeMap.values())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Hh{getCompleteChild(e){return null}getChildAfterChild(e,t,s){return null}}const uo=new Hh;class Bs{constructor(e,t,s=null){this.writes_=e,this.viewCache_=t,this.optCompleteServerCache_=s}getCompleteChild(e){const t=this.viewCache_.eventCache;if(t.isCompleteForChild(e))return t.getNode().getImmediateChild(e);{const s=this.optCompleteServerCache_!=null?new ke(this.optCompleteServerCache_,!0,!1):this.viewCache_.serverCache;return $s(this.writes_,e,s)}}getChildAfterChild(e,t,s){const i=this.optCompleteServerCache_!=null?this.optCompleteServerCache_:He(this.viewCache_),r=Uh(this.writes_,i,t,1,s,e);return r.length===0?null:r[0]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Vh(n){return{filter:n}}function zh(n,e){p(e.eventCache.getNode().isIndexed(n.filter.getIndex()),"Event snap not indexed"),p(e.serverCache.getNode().isIndexed(n.filter.getIndex()),"Server snap not indexed")}function jh(n,e,t,s,i){const r=new Wh;let o,a;if(t.type===ce.OVERWRITE){const c=t;c.source.fromUser?o=ps(n,e,c.path,c.snap,s,i,r):(p(c.source.fromServer,"Unknown source."),a=c.source.tagged||e.serverCache.isFiltered()&&!I(c.path),o=un(n,e,c.path,c.snap,s,i,a,r))}else if(t.type===ce.MERGE){const c=t;c.source.fromUser?o=qh(n,e,c.path,c.children,s,i,r):(p(c.source.fromServer,"Unknown source."),a=c.source.tagged||e.serverCache.isFiltered(),o=_s(n,e,c.path,c.children,s,i,a,r))}else if(t.type===ce.ACK_USER_WRITE){const c=t;c.revert?o=Qh(n,e,c.path,s,i,r):o=Yh(n,e,c.path,c.affectedTree,s,i,r)}else if(t.type===ce.LISTEN_COMPLETE)o=Kh(n,e,t.path,s,r);else throw ot("Unknown operation type: "+t.type);const l=r.getChanges();return Gh(e,o,l),{viewCache:o,changes:l}}function Gh(n,e,t){const s=e.eventCache;if(s.isFullyInitialized()){const i=s.getNode().isLeafNode()||s.getNode().isEmpty(),r=ln(n);(t.length>0||!n.eventCache.isFullyInitialized()||i&&!s.getNode().equals(r)||!s.getNode().getPriority().equals(r.getPriority()))&&t.push(io(ln(e)))}}function fo(n,e,t,s,i,r){const o=e.eventCache;if(hn(s,t)!=null)return e;{let a,l;if(I(t))if(p(e.serverCache.isFullyInitialized(),"If change path is empty, we must have complete server data"),e.serverCache.isFiltered()){const c=He(e),u=c instanceof C?c:C.EMPTY_NODE,h=Fs(s,u);a=n.filter.updateFullNode(e.eventCache.getNode(),h,r)}else{const c=cn(s,He(e));a=n.filter.updateFullNode(e.eventCache.getNode(),c,r)}else{const c=w(t);if(c===".priority"){p(Ne(t)===1,"Can't have a priority with additional path components");const u=o.getNode();l=e.serverCache.getNode();const h=ji(s,t,u,l);h!=null?a=n.filter.updatePriority(u,h):a=o.getNode()}else{const u=P(t);let h;if(o.isCompleteForChild(c)){l=e.serverCache.getNode();const d=ji(s,t,o.getNode(),l);d!=null?h=o.getNode().getImmediateChild(c).updateChild(u,d):h=o.getNode().getImmediateChild(c)}else h=$s(s,c,e.serverCache);h!=null?a=n.filter.updateChild(o.getNode(),c,h,u,i,r):a=o.getNode()}}return Et(e,a,o.isFullyInitialized()||I(t),n.filter.filtersNodes())}}function un(n,e,t,s,i,r,o,a){const l=e.serverCache;let c;const u=o?n.filter:n.filter.getIndexedFilter();if(I(t))c=u.updateFullNode(l.getNode(),s,null);else if(u.filtersNodes()&&!l.isFiltered()){const m=l.getNode().updateChild(t,s);c=u.updateFullNode(l.getNode(),m,null)}else{const m=w(t);if(!l.isCompleteForPath(t)&&Ne(t)>1)return e;const v=P(t),L=l.getNode().getImmediateChild(m).updateChild(v,s);m===".priority"?c=u.updatePriority(l.getNode(),L):c=u.updateChild(l.getNode(),m,L,v,uo,null)}const h=ro(e,c,l.isFullyInitialized()||I(t),u.filtersNodes()),d=new Bs(i,h,r);return fo(n,h,t,i,d,a)}function ps(n,e,t,s,i,r,o){const a=e.eventCache;let l,c;const u=new Bs(i,e,r);if(I(t))c=n.filter.updateFullNode(e.eventCache.getNode(),s,o),l=Et(e,c,!0,n.filter.filtersNodes());else{const h=w(t);if(h===".priority")c=n.filter.updatePriority(e.eventCache.getNode(),s),l=Et(e,c,a.isFullyInitialized(),a.isFiltered());else{const d=P(t),m=a.getNode().getImmediateChild(h);let v;if(I(d))v=s;else{const R=u.getCompleteChild(h);R!=null?Ns(d)===".priority"&&R.getChild(Jr(d)).isEmpty()?v=R:v=R.updateChild(d,s):v=C.EMPTY_NODE}if(m.equals(v))l=e;else{const R=n.filter.updateChild(a.getNode(),h,v,d,u,o);l=Et(e,R,a.isFullyInitialized(),n.filter.filtersNodes())}}}return l}function Gi(n,e){return n.eventCache.isCompleteForChild(e)}function qh(n,e,t,s,i,r,o){let a=e;return s.foreach((l,c)=>{const u=F(t,l);Gi(e,w(u))&&(a=ps(n,a,u,c,i,r,o))}),s.foreach((l,c)=>{const u=F(t,l);Gi(e,w(u))||(a=ps(n,a,u,c,i,r,o))}),a}function qi(n,e,t){return t.foreach((s,i)=>{e=e.updateChild(s,i)}),e}function _s(n,e,t,s,i,r,o,a){if(e.serverCache.getNode().isEmpty()&&!e.serverCache.isFullyInitialized())return e;let l=e,c;I(t)?c=s:c=new O(null).setTree(t,s);const u=e.serverCache.getNode();return c.children.inorderTraversal((h,d)=>{if(u.hasChild(h)){const m=e.serverCache.getNode().getImmediateChild(h),v=qi(n,m,d);l=un(n,l,new D(h),v,i,r,o,a)}}),c.children.inorderTraversal((h,d)=>{const m=!e.serverCache.isCompleteForChild(h)&&d.value===null;if(!u.hasChild(h)&&!m){const v=e.serverCache.getNode().getImmediateChild(h),R=qi(n,v,d);l=un(n,l,new D(h),R,i,r,o,a)}}),l}function Yh(n,e,t,s,i,r,o){if(hn(i,t)!=null)return e;const a=e.serverCache.isFiltered(),l=e.serverCache;if(s.value!=null){if(I(t)&&l.isFullyInitialized()||l.isCompleteForPath(t))return un(n,e,t,l.getNode().getChild(t),i,r,a,o);if(I(t)){let c=new O(null);return l.getNode().forEachChild(Xe,(u,h)=>{c=c.set(new D(u),h)}),_s(n,e,t,c,i,r,a,o)}else return e}else{let c=new O(null);return s.foreach((u,h)=>{const d=F(t,u);l.isCompleteForPath(d)&&(c=c.set(u,l.getNode().getChild(d)))}),_s(n,e,t,c,i,r,a,o)}}function Kh(n,e,t,s,i){const r=e.serverCache,o=ro(e,r.getNode(),r.isFullyInitialized()||I(t),r.isFiltered());return fo(n,o,t,s,uo,i)}function Qh(n,e,t,s,i,r){let o;if(hn(s,t)!=null)return e;{const a=new Bs(s,e,i),l=e.eventCache.getNode();let c;if(I(t)||w(t)===".priority"){let u;if(e.serverCache.isFullyInitialized())u=cn(s,He(e));else{const h=e.serverCache.getNode();p(h instanceof C,"serverChildren would be complete if leaf node"),u=Fs(s,h)}u=u,c=n.filter.updateFullNode(l,u,r)}else{const u=w(t);let h=$s(s,u,e.serverCache);h==null&&e.serverCache.isCompleteForChild(u)&&(h=l.getImmediateChild(u)),h!=null?c=n.filter.updateChild(l,u,h,P(t),a,r):e.eventCache.getNode().hasChild(u)?c=n.filter.updateChild(l,u,C.EMPTY_NODE,P(t),a,r):c=l,c.isEmpty()&&e.serverCache.isFullyInitialized()&&(o=cn(s,He(e)),o.isLeafNode()&&(c=n.filter.updateFullNode(c,o,r)))}return o=e.serverCache.isFullyInitialized()||hn(s,k())!=null,Et(e,c,o,n.filter.filtersNodes())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Jh{constructor(e,t){this.query_=e,this.eventRegistrations_=[];const s=this.query_._queryParams,i=new Ps(s.getIndex()),r=_h(s);this.processor_=Vh(r);const o=t.serverCache,a=t.eventCache,l=i.updateFullNode(C.EMPTY_NODE,o.getNode(),null),c=r.updateFullNode(C.EMPTY_NODE,a.getNode(),null),u=new ke(l,o.isFullyInitialized(),i.filtersNodes()),h=new ke(c,a.isFullyInitialized(),r.filtersNodes());this.viewCache_=yn(h,u),this.eventGenerator_=new Eh(this.query_)}get query(){return this.query_}}function Xh(n){return n.viewCache_.serverCache.getNode()}function Zh(n){return ln(n.viewCache_)}function eu(n,e){const t=He(n.viewCache_);return t&&(n.query._queryParams.loadsAllData()||!I(e)&&!t.getImmediateChild(w(e)).isEmpty())?t.getChild(e):null}function Yi(n){return n.eventRegistrations_.length===0}function tu(n,e){n.eventRegistrations_.push(e)}function Ki(n,e,t){const s=[];if(t){p(e==null,"A cancel should cancel all event registrations.");const i=n.query._path;n.eventRegistrations_.forEach(r=>{const o=r.createCancelEvent(t,i);o&&s.push(o)})}if(e){let i=[];for(let r=0;r<n.eventRegistrations_.length;++r){const o=n.eventRegistrations_[r];if(!o.matches(e))i.push(o);else if(e.hasAnyCallback()){i=i.concat(n.eventRegistrations_.slice(r+1));break}}n.eventRegistrations_=i}else n.eventRegistrations_=[];return s}function Qi(n,e,t,s){e.type===ce.MERGE&&e.source.queryId!==null&&(p(He(n.viewCache_),"We should always have a full cache before handling merges"),p(ln(n.viewCache_),"Missing event cache, even though we have a server cache"));const i=n.viewCache_,r=jh(n.processor_,i,e,t,s);return zh(n.processor_,r.viewCache),p(r.viewCache.serverCache.isFullyInitialized()||!i.serverCache.isFullyInitialized(),"Once a server snap is complete, it should never go back"),n.viewCache_=r.viewCache,po(n,r.changes,r.viewCache.eventCache.getNode(),null)}function nu(n,e){const t=n.viewCache_.eventCache,s=[];return t.getNode().isLeafNode()||t.getNode().forEachChild($,(r,o)=>{s.push(nt(r,o))}),t.isFullyInitialized()&&s.push(io(t.getNode())),po(n,s,t.getNode(),e)}function po(n,e,t,s){const i=s?[s]:n.eventRegistrations_;return wh(n.eventGenerator_,e,t,i)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let dn;class _o{constructor(){this.views=new Map}}function su(n){p(!dn,"__referenceConstructor has already been defined"),dn=n}function iu(){return p(dn,"Reference.ts has not been loaded"),dn}function ru(n){return n.views.size===0}function Us(n,e,t,s){const i=e.source.queryId;if(i!==null){const r=n.views.get(i);return p(r!=null,"SyncTree gave us an op for an invalid query."),Qi(r,e,t,s)}else{let r=[];for(const o of n.views.values())r=r.concat(Qi(o,e,t,s));return r}}function mo(n,e,t,s,i){const r=e._queryIdentifier,o=n.views.get(r);if(!o){let a=cn(t,i?s:null),l=!1;a?l=!0:s instanceof C?(a=Fs(t,s),l=!1):(a=C.EMPTY_NODE,l=!1);const c=yn(new ke(a,l,!1),new ke(s,i,!1));return new Jh(e,c)}return o}function ou(n,e,t,s,i,r){const o=mo(n,e,s,i,r);return n.views.has(e._queryIdentifier)||n.views.set(e._queryIdentifier,o),tu(o,t),nu(o,t)}function au(n,e,t,s){const i=e._queryIdentifier,r=[];let o=[];const a=Ae(n);if(i==="default")for(const[l,c]of n.views.entries())o=o.concat(Ki(c,t,s)),Yi(c)&&(n.views.delete(l),c.query._queryParams.loadsAllData()||r.push(c.query));else{const l=n.views.get(i);l&&(o=o.concat(Ki(l,t,s)),Yi(l)&&(n.views.delete(i),l.query._queryParams.loadsAllData()||r.push(l.query)))}return a&&!Ae(n)&&r.push(new(iu())(e._repo,e._path)),{removed:r,events:o}}function go(n){const e=[];for(const t of n.views.values())t.query._queryParams.loadsAllData()||e.push(t);return e}function Re(n,e){let t=null;for(const s of n.views.values())t=t||eu(s,e);return t}function yo(n,e){if(e._queryParams.loadsAllData())return bn(n);{const s=e._queryIdentifier;return n.views.get(s)}}function vo(n,e){return yo(n,e)!=null}function Ae(n){return bn(n)!=null}function bn(n){for(const e of n.views.values())if(e.query._queryParams.loadsAllData())return e;return null}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let fn;function lu(n){p(!fn,"__referenceConstructor has already been defined"),fn=n}function cu(){return p(fn,"Reference.ts has not been loaded"),fn}let hu=1;class Ji{constructor(e){this.listenProvider_=e,this.syncPointTree_=new O(null),this.pendingWriteTree_=Bh(),this.tagToQueryMap=new Map,this.queryToTagMap=new Map}}function bo(n,e,t,s,i){return Rh(n.pendingWriteTree_,e,t,s,i),i?ct(n,new We(Os(),e,t)):[]}function uu(n,e,t,s){Nh(n.pendingWriteTree_,e,t,s);const i=O.fromObject(t);return ct(n,new st(Os(),e,i))}function Se(n,e,t=!1){const s=kh(n.pendingWriteTree_,e);if(Ah(n.pendingWriteTree_,e)){let r=new O(null);return s.snap!=null?r=r.set(k(),!0):Q(s.children,o=>{r=r.set(new D(o),!0)}),ct(n,new an(s.path,r,t))}else return[]}function Ut(n,e,t){return ct(n,new We(Ms(),e,t))}function du(n,e,t){const s=O.fromObject(t);return ct(n,new st(Ms(),e,s))}function fu(n,e){return ct(n,new xt(Ms(),e))}function pu(n,e,t){const s=Hs(n,t);if(s){const i=Vs(s),r=i.path,o=i.queryId,a=ee(r,e),l=new xt(Ls(o),a);return zs(n,r,l)}else return[]}function pn(n,e,t,s,i=!1){const r=e._path,o=n.syncPointTree_.get(r);let a=[];if(o&&(e._queryIdentifier==="default"||vo(o,e))){const l=au(o,e,t,s);ru(o)&&(n.syncPointTree_=n.syncPointTree_.remove(r));const c=l.removed;if(a=l.events,!i){const u=c.findIndex(d=>d._queryParams.loadsAllData())!==-1,h=n.syncPointTree_.findOnPath(r,(d,m)=>Ae(m));if(u&&!h){const d=n.syncPointTree_.subtree(r);if(!d.isEmpty()){const m=gu(d);for(let v=0;v<m.length;++v){const R=m[v],L=R.query,ne=So(n,R);n.listenProvider_.startListening(St(L),Ot(n,L),ne.hashFn,ne.onComplete)}}}!h&&c.length>0&&!s&&(u?n.listenProvider_.stopListening(St(e),null):c.forEach(d=>{const m=n.queryToTagMap.get(Cn(d));n.listenProvider_.stopListening(St(d),m)}))}yu(n,c)}return a}function Co(n,e,t,s){const i=Hs(n,s);if(i!=null){const r=Vs(i),o=r.path,a=r.queryId,l=ee(o,e),c=new We(Ls(a),l,t);return zs(n,o,c)}else return[]}function _u(n,e,t,s){const i=Hs(n,s);if(i){const r=Vs(i),o=r.path,a=r.queryId,l=ee(o,e),c=O.fromObject(t),u=new st(Ls(a),l,c);return zs(n,o,u)}else return[]}function ms(n,e,t,s=!1){const i=e._path;let r=null,o=!1;n.syncPointTree_.foreachOnPath(i,(d,m)=>{const v=ee(d,i);r=r||Re(m,v),o=o||Ae(m)});let a=n.syncPointTree_.get(i);a?(o=o||Ae(a),r=r||Re(a,k())):(a=new _o,n.syncPointTree_=n.syncPointTree_.set(i,a));let l;r!=null?l=!0:(l=!1,r=C.EMPTY_NODE,n.syncPointTree_.subtree(i).foreachChild((m,v)=>{const R=Re(v,k());R&&(r=r.updateImmediateChild(m,R))}));const c=vo(a,e);if(!c&&!e._queryParams.loadsAllData()){const d=Cn(e);p(!n.queryToTagMap.has(d),"View does not exist, but we have a tag");const m=vu();n.queryToTagMap.set(d,m),n.tagToQueryMap.set(m,d)}const u=vn(n.pendingWriteTree_,i);let h=ou(a,e,t,u,r,l);if(!c&&!o&&!s){const d=yo(a,e);h=h.concat(bu(n,e,d))}return h}function Ws(n,e,t){const i=n.pendingWriteTree_,r=n.syncPointTree_.findOnPath(e,(o,a)=>{const l=ee(o,e),c=Re(a,l);if(c)return c});return lo(i,e,r,t,!0)}function mu(n,e){const t=e._path;let s=null;n.syncPointTree_.foreachOnPath(t,(c,u)=>{const h=ee(c,t);s=s||Re(u,h)});let i=n.syncPointTree_.get(t);i?s=s||Re(i,k()):(i=new _o,n.syncPointTree_=n.syncPointTree_.set(t,i));const r=s!=null,o=r?new ke(s,!0,!1):null,a=vn(n.pendingWriteTree_,e._path),l=mo(i,e,a,r?o.getNode():C.EMPTY_NODE,r);return Zh(l)}function ct(n,e){return Eo(e,n.syncPointTree_,null,vn(n.pendingWriteTree_,k()))}function Eo(n,e,t,s){if(I(n.path))return wo(n,e,t,s);{const i=e.get(k());t==null&&i!=null&&(t=Re(i,k()));let r=[];const o=w(n.path),a=n.operationForChild(o),l=e.children.get(o);if(l&&a){const c=t?t.getImmediateChild(o):null,u=co(s,o);r=r.concat(Eo(a,l,c,u))}return i&&(r=r.concat(Us(i,n,s,t))),r}}function wo(n,e,t,s){const i=e.get(k());t==null&&i!=null&&(t=Re(i,k()));let r=[];return e.children.inorderTraversal((o,a)=>{const l=t?t.getImmediateChild(o):null,c=co(s,o),u=n.operationForChild(o);u&&(r=r.concat(wo(u,a,l,c)))}),i&&(r=r.concat(Us(i,n,s,t))),r}function So(n,e){const t=e.query,s=Ot(n,t);return{hashFn:()=>(Xh(e)||C.EMPTY_NODE).hash(),onComplete:i=>{if(i==="ok")return s?pu(n,t._path,s):fu(n,t._path);{const r=Cu(i,t);return pn(n,t,null,r)}}}}function Ot(n,e){const t=Cn(e);return n.queryToTagMap.get(t)}function Cn(n){return n._path.toString()+"$"+n._queryIdentifier}function Hs(n,e){return n.tagToQueryMap.get(e)}function Vs(n){const e=n.indexOf("$");return p(e!==-1&&e<n.length-1,"Bad queryKey."),{queryId:n.substr(e+1),path:new D(n.substr(0,e))}}function zs(n,e,t){const s=n.syncPointTree_.get(e);p(s,"Missing sync point for query tag that we're tracking");const i=vn(n.pendingWriteTree_,e);return Us(s,t,i,null)}function gu(n){return n.fold((e,t,s)=>{if(t&&Ae(t))return[bn(t)];{let i=[];return t&&(i=go(t)),Q(s,(r,o)=>{i=i.concat(o)}),i}})}function St(n){return n._queryParams.loadsAllData()&&!n._queryParams.isDefault()?new(cu())(n._repo,n._path):n}function yu(n,e){for(let t=0;t<e.length;++t){const s=e[t];if(!s._queryParams.loadsAllData()){const i=Cn(s),r=n.queryToTagMap.get(i);n.queryToTagMap.delete(i),n.tagToQueryMap.delete(r)}}}function vu(){return hu++}function bu(n,e,t){const s=e._path,i=Ot(n,e),r=So(n,t),o=n.listenProvider_.startListening(St(e),i,r.hashFn,r.onComplete),a=n.syncPointTree_.subtree(s);if(i)p(!Ae(a.value),"If we're adding a query, it shouldn't be shadowed");else{const l=a.fold((c,u,h)=>{if(!I(c)&&u&&Ae(u))return[bn(u).query];{let d=[];return u&&(d=d.concat(go(u).map(m=>m.query))),Q(h,(m,v)=>{d=d.concat(v)}),d}});for(let c=0;c<l.length;++c){const u=l[c];n.listenProvider_.stopListening(St(u),Ot(n,u))}}return o}function Cu(n,e){let t="Unknown Error";n==="too_big"?t="The data requested exceeds the maximum size that can be accessed with a single request.":n==="permission_denied"?t="Client doesn't have permission to access the desired data.":n==="unavailable"&&(t="The service is unavailable");const s=new Error(n+" at "+e._path.toString()+": "+t);return s.code=n.toUpperCase(),s}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class js{constructor(e){this.node_=e}getImmediateChild(e){const t=this.node_.getImmediateChild(e);return new js(t)}node(){return this.node_}}class Gs{constructor(e,t){this.syncTree_=e,this.path_=t}getImmediateChild(e){const t=F(this.path_,e);return new Gs(this.syncTree_,t)}node(){return Ws(this.syncTree_,this.path_)}}const Eu=function(n){return n=n||{},n.timestamp=n.timestamp||new Date().getTime(),n},Xi=function(n,e,t){if(!n||typeof n!="object")return n;if(p(".sv"in n,"Unexpected leaf node or priority contents"),typeof n[".sv"]=="string")return wu(n[".sv"],e,t);if(typeof n[".sv"]=="object")return Su(n[".sv"],e);p(!1,"Unexpected server value: "+JSON.stringify(n,null,2))},wu=function(n,e,t){switch(n){case"timestamp":return t.timestamp;default:p(!1,"Unexpected server value: "+n)}},Su=function(n,e,t){n.hasOwnProperty("increment")||p(!1,"Unexpected server value: "+JSON.stringify(n,null,2));const s=n.increment;typeof s!="number"&&p(!1,"Unexpected increment value: "+s);const i=e.node();if(p(i!==null&&typeof i<"u","Expected ChildrenNode.EMPTY_NODE for nulls"),!i.isLeafNode())return s;const o=i.getValue();return typeof o!="number"?s:o+s},Io=function(n,e,t,s){return qs(e,new Gs(t,n),s)},To=function(n,e,t){return qs(n,new js(e),t)};function qs(n,e,t){const s=n.getPriority().val(),i=Xi(s,e.getImmediateChild(".priority"),t);let r;if(n.isLeafNode()){const o=n,a=Xi(o.getValue(),e,t);return a!==o.getValue()||i!==o.getPriority().val()?new q(a,U(i)):n}else{const o=n;return r=o,i!==o.getPriority().val()&&(r=r.updatePriority(new q(i))),o.forEachChild($,(a,l)=>{const c=qs(l,e.getImmediateChild(a),t);c!==l&&(r=r.updateImmediateChild(a,c))}),r}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ys{constructor(e="",t=null,s={children:{},childCount:0}){this.name=e,this.parent=t,this.node=s}}function Ks(n,e){let t=e instanceof D?e:new D(e),s=n,i=w(t);for(;i!==null;){const r=Ze(s.node.children,i)||{children:{},childCount:0};s=new Ys(i,s,r),t=P(t),i=w(t)}return s}function ht(n){return n.node.value}function Ro(n,e){n.node.value=e,gs(n)}function No(n){return n.node.childCount>0}function Iu(n){return ht(n)===void 0&&!No(n)}function En(n,e){Q(n.node.children,(t,s)=>{e(new Ys(t,n,s))})}function ko(n,e,t,s){t&&e(n),En(n,i=>{ko(i,e,!0)})}function Tu(n,e,t){let s=n.parent;for(;s!==null;){if(e(s))return!0;s=s.parent}return!1}function Wt(n){return new D(n.parent===null?n.name:Wt(n.parent)+"/"+n.name)}function gs(n){n.parent!==null&&Ru(n.parent,n.name,n)}function Ru(n,e,t){const s=Iu(t),i=_e(n.node.children,e);s&&i?(delete n.node.children[e],n.node.childCount--,gs(n)):!s&&!i&&(n.node.children[e]=t.node,n.node.childCount++,gs(n))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Nu=/[\[\].#$\/\u0000-\u001F\u007F]/,ku=/[\[\].#$\u0000-\u001F\u007F]/,Gn=10*1024*1024,Qs=function(n){return typeof n=="string"&&n.length!==0&&!Nu.test(n)},Ao=function(n){return typeof n=="string"&&n.length!==0&&!ku.test(n)},Au=function(n){return n&&(n=n.replace(/^\/*\.info(\/|$)/,"/")),Ao(n)},Do=function(n){return n===null||typeof n=="string"||typeof n=="number"&&!mn(n)||n&&typeof n=="object"&&_e(n,".sv")},ys=function(n,e,t,s){wn(et(n,"value"),e,t)},wn=function(n,e,t){const s=t instanceof D?new qc(t,n):t;if(e===void 0)throw new Error(n+"contains undefined "+Fe(s));if(typeof e=="function")throw new Error(n+"contains a function "+Fe(s)+" with contents = "+e.toString());if(mn(e))throw new Error(n+"contains "+e.toString()+" "+Fe(s));if(typeof e=="string"&&e.length>Gn/3&&_n(e)>Gn)throw new Error(n+"contains a string greater than "+Gn+" utf8 bytes "+Fe(s)+" ('"+e.substring(0,50)+"...')");if(e&&typeof e=="object"){let i=!1,r=!1;if(Q(e,(o,a)=>{if(o===".value")i=!0;else if(o!==".priority"&&o!==".sv"&&(r=!0,!Qs(o)))throw new Error(n+" contains an invalid key ("+o+") "+Fe(s)+`.  Keys must be non-empty strings and can't contain ".", "#", "$", "/", "[", or "]"`);Yc(s,o),wn(n,a,s),Kc(s)}),i&&r)throw new Error(n+' contains ".value" child '+Fe(s)+" in addition to actual children.")}},Du=function(n,e){let t,s;for(t=0;t<e.length;t++){s=e[t];const r=kt(s);for(let o=0;o<r.length;o++)if(!(r[o]===".priority"&&o===r.length-1)){if(!Qs(r[o]))throw new Error(n+"contains an invalid key ("+r[o]+") in path "+s.toString()+`. Keys must be non-empty strings and can't contain ".", "#", "$", "/", "[", or "]"`)}}e.sort(Gc);let i=null;for(t=0;t<e.length;t++){if(s=e[t],i!==null&&re(i,s))throw new Error(n+"contains a path "+i.toString()+" that is ancestor of another path "+s.toString());i=s}},Po=function(n,e,t,s){const i=et(n,"values");if(!(e&&typeof e=="object")||Array.isArray(e))throw new Error(i+" must be an object containing the children to replace.");const r=[];Q(e,(o,a)=>{const l=new D(o);if(wn(i,a,F(t,l)),Ns(l)===".priority"&&!Do(a))throw new Error(i+"contains an invalid value for '"+l.toString()+"', which must be a valid Firebase priority (a string, finite number, server value, or null).");r.push(l)}),Du(i,r)},Pu=function(n,e,t){if(mn(e))throw new Error(et(n,"priority")+"is "+e.toString()+", but must be a valid Firebase priority (a string, finite number, server value, or null).");if(!Do(e))throw new Error(et(n,"priority")+"must be a valid Firebase priority (a string, finite number, server value, or null).")},xo=function(n,e,t,s){if(!Ao(t))throw new Error(et(n,e)+'was an invalid path = "'+t+`". Paths must be non-empty strings and can't contain ".", "#", "$", "[", or "]"`)},xu=function(n,e,t,s){t&&(t=t.replace(/^\/*\.info(\/|$)/,"/")),xo(n,e,t)},Ye=function(n,e){if(w(e)===".info")throw new Error(n+" failed = Can't modify data under /.info/")},Ou=function(n,e){const t=e.path.toString();if(typeof e.repoInfo.host!="string"||e.repoInfo.host.length===0||!Qs(e.repoInfo.namespace)&&e.repoInfo.host.split(":")[0]!=="localhost"||t.length!==0&&!Au(t))throw new Error(et(n,"url")+`must be a valid firebase URL and the path can't contain ".", "#", "$", "[", or "]".`)};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Mu{constructor(){this.eventLists_=[],this.recursionDepth_=0}}function Sn(n,e){let t=null;for(let s=0;s<e.length;s++){const i=e[s],r=i.getPath();t!==null&&!ks(r,t.path)&&(n.eventLists_.push(t),t=null),t===null&&(t={events:[],path:r}),t.events.push(i)}t&&n.eventLists_.push(t)}function Oo(n,e,t){Sn(n,t),Mo(n,s=>ks(s,e))}function oe(n,e,t){Sn(n,t),Mo(n,s=>re(s,e)||re(e,s))}function Mo(n,e){n.recursionDepth_++;let t=!0;for(let s=0;s<n.eventLists_.length;s++){const i=n.eventLists_[s];if(i){const r=i.path;e(r)?(Lu(n.eventLists_[s]),n.eventLists_[s]=null):t=!1}}t&&(n.eventLists_=[]),n.recursionDepth_--}function Lu(n){for(let e=0;e<n.events.length;e++){const t=n.events[e];if(t!==null){n.events[e]=null;const s=t.getEventRunner();bt&&K("event: "+t.toString()),at(s)}}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Fu="repo_interrupt",$u=25;class Bu{constructor(e,t,s,i){this.repoInfo_=e,this.forceRestClient_=t,this.authTokenProvider_=s,this.appCheckProvider_=i,this.dataUpdateCount=0,this.statsListener_=null,this.eventQueue_=new Mu,this.nextWriteId_=1,this.interceptServerDataCallback_=null,this.onDisconnect_=on(),this.transactionQueueTree_=new Ys,this.persistentConnection_=null,this.key=this.repoInfo_.toURLString()}toString(){return(this.repoInfo_.secure?"https://":"http://")+this.repoInfo_.host}}function Uu(n,e,t){if(n.stats_=Ts(n.repoInfo_),n.forceRestClient_||gc())n.server_=new rn(n.repoInfo_,(s,i,r,o)=>{Zi(n,s,i,r,o)},n.authTokenProvider_,n.appCheckProvider_),setTimeout(()=>er(n,!0),0);else{if(typeof t<"u"&&t!==null){if(typeof t!="object")throw new Error("Only objects are supported for option databaseAuthVariableOverride");try{G(t)}catch(s){throw new Error("Invalid authOverride provided: "+s)}}n.persistentConnection_=new ve(n.repoInfo_,e,(s,i,r,o)=>{Zi(n,s,i,r,o)},s=>{er(n,s)},s=>{Hu(n,s)},n.authTokenProvider_,n.appCheckProvider_,t),n.server_=n.persistentConnection_}n.authTokenProvider_.addTokenChangeListener(s=>{n.server_.refreshAuthToken(s)}),n.appCheckProvider_.addTokenChangeListener(s=>{n.server_.refreshAppCheckToken(s.token)}),n.statsReporter_=Ec(n.repoInfo_,()=>new Ch(n.stats_,n.server_)),n.infoData_=new mh,n.infoSyncTree_=new Ji({startListening:(s,i,r,o)=>{let a=[];const l=n.infoData_.getNode(s._path);return l.isEmpty()||(a=Ut(n.infoSyncTree_,s._path,l),setTimeout(()=>{o("ok")},0)),a},stopListening:()=>{}}),Js(n,"connected",!1),n.serverSyncTree_=new Ji({startListening:(s,i,r,o)=>(n.server_.listen(s,r,i,(a,l)=>{const c=o(a,l);oe(n.eventQueue_,s._path,c)}),[]),stopListening:(s,i)=>{n.server_.unlisten(s,i)}})}function Wu(n){const t=n.infoData_.getNode(new D(".info/serverTimeOffset")).val()||0;return new Date().getTime()+t}function In(n){return Eu({timestamp:Wu(n)})}function Zi(n,e,t,s,i){n.dataUpdateCount++;const r=new D(e);t=n.interceptServerDataCallback_?n.interceptServerDataCallback_(e,t):t;let o=[];if(i)if(s){const l=Xt(t,c=>U(c));o=_u(n.serverSyncTree_,r,l,i)}else{const l=U(t);o=Co(n.serverSyncTree_,r,l,i)}else if(s){const l=Xt(t,c=>U(c));o=du(n.serverSyncTree_,r,l)}else{const l=U(t);o=Ut(n.serverSyncTree_,r,l)}let a=r;o.length>0&&(a=rt(n,r)),oe(n.eventQueue_,a,o)}function er(n,e){Js(n,"connected",e),e===!1&&Gu(n)}function Hu(n,e){Q(e,(t,s)=>{Js(n,t,s)})}function Js(n,e,t){const s=new D("/.info/"+e),i=U(t);n.infoData_.updateSnapshot(s,i);const r=Ut(n.infoSyncTree_,s,i);oe(n.eventQueue_,s,r)}function Xs(n){return n.nextWriteId_++}function Vu(n,e,t){const s=mu(n.serverSyncTree_,e);return s!=null?Promise.resolve(s):n.server_.get(e).then(i=>{const r=U(i).withIndex(e._queryParams.getIndex());ms(n.serverSyncTree_,e,t,!0);let o;if(e._queryParams.loadsAllData())o=Ut(n.serverSyncTree_,e._path,r);else{const a=Ot(n.serverSyncTree_,e);o=Co(n.serverSyncTree_,e._path,r,a)}return oe(n.eventQueue_,e._path,o),pn(n.serverSyncTree_,e,t,null,!0),r},i=>(Ht(n,"get for query "+G(e)+" failed: "+i),Promise.reject(new Error(i))))}function zu(n,e,t,s,i){Ht(n,"set",{path:e.toString(),value:t,priority:s});const r=In(n),o=U(t,s),a=Ws(n.serverSyncTree_,e),l=To(o,a,r),c=Xs(n),u=bo(n.serverSyncTree_,e,l,c,!0);Sn(n.eventQueue_,u),n.server_.put(e.toString(),o.val(!0),(d,m)=>{const v=d==="ok";v||te("set at "+e+" failed: "+d);const R=Se(n.serverSyncTree_,c,!v);oe(n.eventQueue_,e,R),De(n,i,d,m)});const h=ei(n,e);rt(n,h),oe(n.eventQueue_,h,[])}function ju(n,e,t,s){Ht(n,"update",{path:e.toString(),value:t});let i=!0;const r=In(n),o={};if(Q(t,(a,l)=>{i=!1,o[a]=Io(F(e,a),U(l),n.serverSyncTree_,r)}),i)K("update() called with empty data.  Don't do anything."),De(n,s,"ok",void 0);else{const a=Xs(n),l=uu(n.serverSyncTree_,e,o,a);Sn(n.eventQueue_,l),n.server_.merge(e.toString(),t,(c,u)=>{const h=c==="ok";h||te("update at "+e+" failed: "+c);const d=Se(n.serverSyncTree_,a,!h),m=d.length>0?rt(n,e):e;oe(n.eventQueue_,m,d),De(n,s,c,u)}),Q(t,c=>{const u=ei(n,F(e,c));rt(n,u)}),oe(n.eventQueue_,e,[])}}function Gu(n){Ht(n,"onDisconnectEvents");const e=In(n),t=on();hs(n.onDisconnect_,k(),(i,r)=>{const o=Io(i,r,n.serverSyncTree_,e);lt(t,i,o)});let s=[];hs(t,k(),(i,r)=>{s=s.concat(Ut(n.serverSyncTree_,i,r));const o=ei(n,i);rt(n,o)}),n.onDisconnect_=on(),oe(n.eventQueue_,k(),s)}function qu(n,e,t){n.server_.onDisconnectCancel(e.toString(),(s,i)=>{s==="ok"&&cs(n.onDisconnect_,e),De(n,t,s,i)})}function tr(n,e,t,s){const i=U(t);n.server_.onDisconnectPut(e.toString(),i.val(!0),(r,o)=>{r==="ok"&&lt(n.onDisconnect_,e,i),De(n,s,r,o)})}function Yu(n,e,t,s,i){const r=U(t,s);n.server_.onDisconnectPut(e.toString(),r.val(!0),(o,a)=>{o==="ok"&&lt(n.onDisconnect_,e,r),De(n,i,o,a)})}function Ku(n,e,t,s){if(Zn(t)){K("onDisconnect().update() called with empty data.  Don't do anything."),De(n,s,"ok",void 0);return}n.server_.onDisconnectMerge(e.toString(),t,(i,r)=>{i==="ok"&&Q(t,(o,a)=>{const l=U(a);lt(n.onDisconnect_,F(e,o),l)}),De(n,s,i,r)})}function Qu(n,e,t){let s;w(e._path)===".info"?s=ms(n.infoSyncTree_,e,t):s=ms(n.serverSyncTree_,e,t),Oo(n.eventQueue_,e._path,s)}function nr(n,e,t){let s;w(e._path)===".info"?s=pn(n.infoSyncTree_,e,t):s=pn(n.serverSyncTree_,e,t),Oo(n.eventQueue_,e._path,s)}function Ju(n){n.persistentConnection_&&n.persistentConnection_.interrupt(Fu)}function Ht(n,...e){let t="";n.persistentConnection_&&(t=n.persistentConnection_.id+":"),K(t,...e)}function De(n,e,t,s){e&&at(()=>{if(t==="ok")e(null);else{const i=(t||"error").toUpperCase();let r=i;s&&(r+=": "+s);const o=new Error(r);o.code=i,e(o)}})}function Lo(n,e,t){return Ws(n.serverSyncTree_,e,t)||C.EMPTY_NODE}function Zs(n,e=n.transactionQueueTree_){if(e||Tn(n,e),ht(e)){const t=$o(n,e);p(t.length>0,"Sending zero length transaction queue"),t.every(i=>i.status===0)&&Xu(n,Wt(e),t)}else No(e)&&En(e,t=>{Zs(n,t)})}function Xu(n,e,t){const s=t.map(c=>c.currentWriteId),i=Lo(n,e,s);let r=i;const o=i.hash();for(let c=0;c<t.length;c++){const u=t[c];p(u.status===0,"tryToSendTransactionQueue_: items in queue should all be run."),u.status=1,u.retryCount++;const h=ee(e,u.path);r=r.updateChild(h,u.currentOutputSnapshotRaw)}const a=r.val(!0),l=e;n.server_.put(l.toString(),a,c=>{Ht(n,"transaction put response",{path:l.toString(),status:c});let u=[];if(c==="ok"){const h=[];for(let d=0;d<t.length;d++)t[d].status=2,u=u.concat(Se(n.serverSyncTree_,t[d].currentWriteId)),t[d].onComplete&&h.push(()=>t[d].onComplete(null,!0,t[d].currentOutputSnapshotResolved)),t[d].unwatcher();Tn(n,Ks(n.transactionQueueTree_,e)),Zs(n,n.transactionQueueTree_),oe(n.eventQueue_,e,u);for(let d=0;d<h.length;d++)at(h[d])}else{if(c==="datastale")for(let h=0;h<t.length;h++)t[h].status===3?t[h].status=4:t[h].status=0;else{te("transaction at "+l.toString()+" failed: "+c);for(let h=0;h<t.length;h++)t[h].status=4,t[h].abortReason=c}rt(n,e)}},o)}function rt(n,e){const t=Fo(n,e),s=Wt(t),i=$o(n,t);return Zu(n,i,s),s}function Zu(n,e,t){if(e.length===0)return;const s=[];let i=[];const o=e.filter(a=>a.status===0).map(a=>a.currentWriteId);for(let a=0;a<e.length;a++){const l=e[a],c=ee(t,l.path);let u=!1,h;if(p(c!==null,"rerunTransactionsUnderNode_: relativePath should not be null."),l.status===4)u=!0,h=l.abortReason,i=i.concat(Se(n.serverSyncTree_,l.currentWriteId,!0));else if(l.status===0)if(l.retryCount>=$u)u=!0,h="maxretry",i=i.concat(Se(n.serverSyncTree_,l.currentWriteId,!0));else{const d=Lo(n,l.path,o);l.currentInputSnapshot=d;const m=e[a].update(d.val());if(m!==void 0){wn("transaction failed: Data returned ",m,l.path);let v=U(m);typeof m=="object"&&m!=null&&_e(m,".priority")||(v=v.updatePriority(d.getPriority()));const L=l.currentWriteId,ne=In(n),me=To(v,d,ne);l.currentOutputSnapshotRaw=v,l.currentOutputSnapshotResolved=me,l.currentWriteId=Xs(n),o.splice(o.indexOf(L),1),i=i.concat(bo(n.serverSyncTree_,l.path,me,l.currentWriteId,l.applyLocally)),i=i.concat(Se(n.serverSyncTree_,L,!0))}else u=!0,h="nodata",i=i.concat(Se(n.serverSyncTree_,l.currentWriteId,!0))}oe(n.eventQueue_,t,i),i=[],u&&(e[a].status=2,(function(d){setTimeout(d,Math.floor(0))})(e[a].unwatcher),e[a].onComplete&&(h==="nodata"?s.push(()=>e[a].onComplete(null,!1,e[a].currentInputSnapshot)):s.push(()=>e[a].onComplete(new Error(h),!1,null))))}Tn(n,n.transactionQueueTree_);for(let a=0;a<s.length;a++)at(s[a]);Zs(n,n.transactionQueueTree_)}function Fo(n,e){let t,s=n.transactionQueueTree_;for(t=w(e);t!==null&&ht(s)===void 0;)s=Ks(s,t),e=P(e),t=w(e);return s}function $o(n,e){const t=[];return Bo(n,e,t),t.sort((s,i)=>s.order-i.order),t}function Bo(n,e,t){const s=ht(e);if(s)for(let i=0;i<s.length;i++)t.push(s[i]);En(e,i=>{Bo(n,i,t)})}function Tn(n,e){const t=ht(e);if(t){let s=0;for(let i=0;i<t.length;i++)t[i].status!==2&&(t[s]=t[i],s++);t.length=s,Ro(e,t.length>0?t:void 0)}En(e,s=>{Tn(n,s)})}function ei(n,e){const t=Wt(Fo(n,e)),s=Ks(n.transactionQueueTree_,e);return Tu(s,i=>{qn(n,i)}),qn(n,s),ko(s,i=>{qn(n,i)}),t}function qn(n,e){const t=ht(e);if(t){const s=[];let i=[],r=-1;for(let o=0;o<t.length;o++)t[o].status===3?(p(r===o-1,"All SENT_NEEDS_ABORT items should be at beginning of queue."),r=o):t[o].status===1?(p(r===o-1,"All SENT items should be at beginning of queue."),r=o,t[o].status=3,t[o].abortReason="set"):(p(t[o].status===0,"Unexpected transaction status in abort"),t[o].unwatcher(),i=i.concat(Se(n.serverSyncTree_,t[o].currentWriteId,!0)),t[o].onComplete&&s.push(t[o].onComplete.bind(null,new Error("set"),!1,null)));r===-1?Ro(e,void 0):t.length=r+1,oe(n.eventQueue_,Wt(e),i);for(let o=0;o<s.length;o++)at(s[o])}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ed(n){let e="";const t=n.split("/");for(let s=0;s<t.length;s++)if(t[s].length>0){let i=t[s];try{i=decodeURIComponent(i.replace(/\+/g," "))}catch{}e+="/"+i}return e}function td(n){const e={};n.charAt(0)==="?"&&(n=n.substring(1));for(const t of n.split("&")){if(t.length===0)continue;const s=t.split("=");s.length===2?e[decodeURIComponent(s[0])]=decodeURIComponent(s[1]):te(`Invalid query segment '${t}' in query '${n}'`)}return e}const sr=function(n,e){const t=nd(n),s=t.namespace;t.domain==="firebase.com"&&Ce(t.host+" is no longer supported. Please use <YOUR FIREBASE>.firebaseio.com instead"),(!s||s==="undefined")&&t.domain!=="localhost"&&Ce("Cannot parse Firebase url. Please use https://<YOUR FIREBASE>.firebaseio.com"),t.secure||cc();const i=t.scheme==="ws"||t.scheme==="wss";return{repoInfo:new Hr(t.host,t.secure,s,i,e,"",s!==t.subdomain),path:new D(t.pathString)}},nd=function(n){let e="",t="",s="",i="",r="",o=!0,a="https",l=443;if(typeof n=="string"){let c=n.indexOf("//");c>=0&&(a=n.substring(0,c-1),n=n.substring(c+2));let u=n.indexOf("/");u===-1&&(u=n.length);let h=n.indexOf("?");h===-1&&(h=n.length),e=n.substring(0,Math.min(u,h)),u<h&&(i=ed(n.substring(u,h)));const d=td(n.substring(Math.min(n.length,h)));c=e.indexOf(":"),c>=0?(o=a==="https"||a==="wss",l=parseInt(e.substring(c+1),10)):c=e.length;const m=e.slice(0,c);if(m.toLowerCase()==="localhost")t="localhost";else if(m.split(".").length<=2)t=m;else{const v=e.indexOf(".");s=e.substring(0,v).toLowerCase(),t=e.substring(v+1),r=s}"ns"in d&&(r=d.ns)}return{host:e,port:l,domain:t,subdomain:s,secure:o,scheme:a,pathString:i,namespace:r}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class sd{constructor(e,t,s,i){this.eventType=e,this.eventRegistration=t,this.snapshot=s,this.prevName=i}getPath(){const e=this.snapshot.ref;return this.eventType==="value"?e._path:e.parent._path}getEventType(){return this.eventType}getEventRunner(){return this.eventRegistration.getEventRunner(this)}toString(){return this.getPath().toString()+":"+this.eventType+":"+G(this.snapshot.exportVal())}}class id{constructor(e,t,s){this.eventRegistration=e,this.error=t,this.path=s}getPath(){return this.path}getEventType(){return"cancel"}getEventRunner(){return this.eventRegistration.getEventRunner(this)}toString(){return this.path.toString()+":cancel"}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Uo{constructor(e,t){this.snapshotCallback=e,this.cancelCallback=t}onValue(e,t){this.snapshotCallback.call(null,e,t)}onCancel(e){return p(this.hasCancelCallback,"Raising a cancel event on a listener with no cancel callback"),this.cancelCallback.call(null,e)}get hasCancelCallback(){return!!this.cancelCallback}matches(e){return this.snapshotCallback===e.snapshotCallback||this.snapshotCallback.userCallback!==void 0&&this.snapshotCallback.userCallback===e.snapshotCallback.userCallback&&this.snapshotCallback.context===e.snapshotCallback.context}}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class rd{constructor(e,t){this._repo=e,this._path=t}cancel(){const e=new pe;return qu(this._repo,this._path,e.wrapCallback(()=>{})),e.promise}remove(){Ye("OnDisconnect.remove",this._path);const e=new pe;return tr(this._repo,this._path,null,e.wrapCallback(()=>{})),e.promise}set(e){Ye("OnDisconnect.set",this._path),ys("OnDisconnect.set",e,this._path);const t=new pe;return tr(this._repo,this._path,e,t.wrapCallback(()=>{})),t.promise}setWithPriority(e,t){Ye("OnDisconnect.setWithPriority",this._path),ys("OnDisconnect.setWithPriority",e,this._path),Pu("OnDisconnect.setWithPriority",t);const s=new pe;return Yu(this._repo,this._path,e,t,s.wrapCallback(()=>{})),s.promise}update(e){Ye("OnDisconnect.update",this._path),Po("OnDisconnect.update",e,this._path);const t=new pe;return Ku(this._repo,this._path,e,t.wrapCallback(()=>{})),t.promise}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ti{constructor(e,t,s,i){this._repo=e,this._path=t,this._queryParams=s,this._orderByCalled=i}get key(){return I(this._path)?null:Ns(this._path)}get ref(){return new Ee(this._repo,this._path)}get _queryIdentifier(){const e=Wi(this._queryParams),t=Ss(e);return t==="{}"?"default":t}get _queryObject(){return Wi(this._queryParams)}isEqual(e){if(e=Ve(e),!(e instanceof ti))return!1;const t=this._repo===e._repo,s=ks(this._path,e._path),i=this._queryIdentifier===e._queryIdentifier;return t&&s&&i}toJSON(){return this.toString()}toString(){return this._repo.toString()+jc(this._path)}}class Ee extends ti{constructor(e,t){super(e,t,new xs,!1)}get parent(){const e=Jr(this._path);return e===null?null:new Ee(this._repo,e)}get root(){let e=this;for(;e.parent!==null;)e=e.parent;return e}}class Mt{constructor(e,t,s){this._node=e,this.ref=t,this._index=s}get priority(){return this._node.getPriority().val()}get key(){return this.ref.key}get size(){return this._node.numChildren()}child(e){const t=new D(e),s=vs(this.ref,e);return new Mt(this._node.getChild(t),s,$)}exists(){return!this._node.isEmpty()}exportVal(){return this._node.val(!0)}forEach(e){return this._node.isLeafNode()?!1:!!this._node.forEachChild(this._index,(s,i)=>e(new Mt(i,vs(this.ref,s),$)))}hasChild(e){const t=new D(e);return!this._node.getChild(t).isEmpty()}hasChildren(){return this._node.isLeafNode()?!1:!this._node.isEmpty()}toJSON(){return this.exportVal()}val(){return this._node.val()}}function j(n,e){return n=Ve(n),n._checkNotDeleted("ref"),e!==void 0?vs(n._root,e):n._root}function vs(n,e){return n=Ve(n),w(n._path)===null?xu("child","path",e):xo("child","path",e),new Ee(n._repo,F(n._path,e))}function ir(n){return n=Ve(n),new rd(n._repo,n._path)}function Yn(n){return Ye("remove",n._path),Qt(n,null)}function Qt(n,e){n=Ve(n),Ye("set",n._path),ys("set",e,n._path);const t=new pe;return zu(n._repo,n._path,e,null,t.wrapCallback(()=>{})),t.promise}function yt(n,e){Po("update",e,n._path);const t=new pe;return ju(n._repo,n._path,e,t.wrapCallback(()=>{})),t.promise}function Kn(n){n=Ve(n);const e=new Uo(()=>{}),t=new Rn(e);return Vu(n._repo,n,t).then(s=>new Mt(s,new Ee(n._repo,n._path),n._queryParams.getIndex()))}class Rn{constructor(e){this.callbackContext=e}respondsTo(e){return e==="value"}createEvent(e,t){const s=t._queryParams.getIndex();return new sd("value",this,new Mt(e.snapshotNode,new Ee(t._repo,t._path),s))}getEventRunner(e){return e.getEventType()==="cancel"?()=>this.callbackContext.onCancel(e.error):()=>this.callbackContext.onValue(e.snapshot,null)}createCancelEvent(e,t){return this.callbackContext.hasCancelCallback?new id(this,e,t):null}matches(e){return e instanceof Rn?!e.callbackContext||!this.callbackContext?!0:e.callbackContext.matches(this.callbackContext):!1}hasAnyCallback(){return this.callbackContext!==null}}function od(n,e,t,s,i){let r;if(typeof s=="object"&&(r=void 0,i=s),typeof s=="function"&&(r=s),i&&i.onlyOnce){const l=t,c=(u,h)=>{nr(n._repo,n,a),l(u,h)};c.userCallback=t.userCallback,c.context=t.context,t=c}const o=new Uo(t,r||void 0),a=new Rn(o);return Qu(n._repo,n,a),()=>nr(n._repo,n,a)}function Qn(n,e,t,s){return od(n,"value",e,t,s)}su(Ee);lu(Ee);/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ad="FIREBASE_DATABASE_EMULATOR_HOST",bs={};let ld=!1;function cd(n,e,t,s){const i=e.lastIndexOf(":"),r=e.substring(0,i),o=Cr(r);n.repoInfo_=new Hr(e,o,n.repoInfo_.namespace,n.repoInfo_.webSocketOnly,n.repoInfo_.nodeAdmin,n.repoInfo_.persistenceKey,n.repoInfo_.includeNamespaceInQueryParams,!0,t),s&&(n.authTokenProvider_=s)}function hd(n,e,t,s,i){let r=s||n.options.databaseURL;r===void 0&&(n.options.projectId||Ce("Can't determine Firebase Database URL. Be sure to include  a Project ID when calling firebase.initializeApp()."),K("Using default host for project ",n.options.projectId),r=`${n.options.projectId}-default-rtdb.firebaseio.com`);let o=sr(r,i),a=o.repoInfo,l;typeof process<"u"&&wi&&(l=wi[ad]),l?(r=`http://${l}?ns=${a.namespace}`,o=sr(r,i),a=o.repoInfo):o.repoInfo.secure;const c=new vc(n.name,n.options,e);Ou("Invalid Firebase Database URL",o),I(o.path)||Ce("Database URL must point to the root of a Firebase Database (not including a child path).");const u=dd(a,n,c,new yc(n,t));return new fd(u,n)}function ud(n,e){const t=bs[e];(!t||t[n.key]!==n)&&Ce(`Database ${e}(${n.repoInfo_}) has already been deleted.`),Ju(n),delete t[n.key]}function dd(n,e,t,s){let i=bs[e.name];i||(i={},bs[e.name]=i);let r=i[n.toURLString()];return r&&Ce("Database initialized multiple times. Please make sure the format of the database URL matches with each database() call."),r=new Bu(n,ld,t,s),i[n.toURLString()]=r,r}class fd{constructor(e,t){this._repoInternal=e,this.app=t,this.type="database",this._instanceStarted=!1}get _repo(){return this._instanceStarted||(Uu(this._repoInternal,this.app.options.appId,this.app.options.databaseAuthVariableOverride),this._instanceStarted=!0),this._repoInternal}get _root(){return this._rootInternal||(this._rootInternal=new Ee(this._repo,k())),this._rootInternal}_delete(){return this._rootInternal!==null&&(ud(this._repo,this.app.name),this._repoInternal=null,this._rootInternal=null),Promise.resolve()}_checkNotDeleted(e){this._rootInternal===null&&Ce("Cannot call "+e+" on a deleted database.")}}function pd(n=Hl(),e){const t=Fl(n,"database").getImmediate({identifier:e});if(!t._instanceStarted){const s=Ta("database");s&&_d(t,...s)}return t}function _d(n,e,t,s={}){n=Ve(n),n._checkNotDeleted("useEmulator");const i=`${e}:${t}`,r=n._repoInternal;if(n._instanceStarted){if(i===n._repoInternal.repoInfo_.host&&Zt(s,r.repoInfo_.emulatorOptions))return;Ce("connectDatabaseEmulator() cannot initialize or alter the emulator configuration after the database instance has started.")}let o;if(r.repoInfo_.nodeAdmin)s.mockUserToken&&Ce('mockUserToken is not supported by the Admin SDK. For client access with mock users, please use the "firebase" package instead of "firebase-admin".'),o=new Kt(Kt.OWNER);else if(s.mockUserToken){const a=typeof s.mockUserToken=="string"?s.mockUserToken:Ra(s.mockUserToken,n.app.options.projectId);o=new Kt(a)}Cr(e)&&Ua(e),cd(r,i,s,o)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function md(n){sc(Wl),en(new Tt("database",(e,{instanceIdentifier:t})=>{const s=e.getProvider("app").getImmediate(),i=e.getProvider("auth-internal"),r=e.getProvider("app-check-internal");return hd(s,i,r,t)},"PUBLIC").setMultipleInstances(!0)),Qe(Si,Ii,n),Qe(Si,Ii,"esm2020")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ve.prototype.simpleListen=function(n,e){this.sendRequest("q",{p:n},e)};ve.prototype.echo=function(n,e){this.sendRequest("echo",{d:n},e)};md();class gd{constructor(e){this.kind="firebase",this.config=e,this.offset=0,this.connected=!1,this._unsubs=[],this._appName="marble-shift-mp-"+Math.random().toString(36).slice(2,8),this._app=Ir(e,this._appName),this._db=pd(this._app);const t=j(this._db,".info/serverTimeOffset"),s=Qn(t,o=>{const a=o.val();typeof a=="number"&&Number.isFinite(a)&&(this.offset=a)}),i=j(this._db,".info/connected"),r=Qn(i,o=>{this.connected=!!o.val()});this._unsubs.push(s,r)}now(){return Date.now()+this.offset}async roomExists(e){return(await Kn(j(this._db,`rooms/${e}/meta`))).exists()}async createRoom(e,t,s){const i=j(this._db,`rooms/${e}`);await Qt(i,{meta:{...t,createdAt:this.now()},players:{[s.uid]:{...s,joinedAt:this.now()}},race:null,states:null}),await this._bindDisconnect(e,s.uid)}async joinRoom(e,t){const s=await Kn(j(this._db,`rooms/${e}/meta`));if(!s.exists())throw new Error("ROOM_NOT_FOUND");const i=s.val()||{},r=Math.max(2,Math.min(12,Number(i.maxPlayers)||12)),a=(await Kn(j(this._db,`rooms/${e}/players`))).val()||{};if(i.status==="racing"&&!a[t.uid])throw new Error("RACE_IN_PROGRESS");if(Object.keys(a).length>=r&&!a[t.uid])throw new Error("ROOM_FULL");return await Qt(j(this._db,`rooms/${e}/players/${t.uid}`),{...t,joinedAt:this.now()}),await this._bindDisconnect(e,t.uid),i}async _bindDisconnect(e,t){try{await ir(j(this._db,`rooms/${e}/players/${t}`)).remove(),await ir(j(this._db,`rooms/${e}/states/${t}`)).remove()}catch{}}async leaveRoom(e,t,s,i=[]){try{await Yn(j(this._db,`rooms/${e}/players/${t}`)),await Yn(j(this._db,`rooms/${e}/states/${t}`)),i.length===0?await Yn(j(this._db,`rooms/${e}`)):s&&await yt(j(this._db,`rooms/${e}/meta`),{hostId:i[0]})}catch{}}async updateMeta(e,t){await yt(j(this._db,`rooms/${e}/meta`),t)}async updatePlayer(e,t,s){await yt(j(this._db,`rooms/${e}/players/${t}`),s)}async startRace(e,t){await yt(j(this._db,`rooms/${e}`),{"meta/status":"racing",race:t,states:null})}async resetToLobby(e){await yt(j(this._db,`rooms/${e}`),{"meta/status":"lobby",race:null,states:null})}publishState(e,t,s){Qt(j(this._db,`rooms/${e}/states/${t}`),s).catch(()=>{})}subscribeRoom(e,t){const s=j(this._db,`rooms/${e}`),i=Qn(s,r=>{t(r.val())},r=>{console.warn("[FirebaseTransport] room subscription error:",r)});return()=>i()}async dispose(){for(const e of this._unsubs)try{e()}catch{}this._unsubs=[];try{Vl().some(e=>e.name===this._appName)&&await zl(this._app)}catch{}}}const vt="ms_local_room_v1_";class rr{constructor(){this.kind="local",this.connected=!0,this.offset=0,this._channel=typeof BroadcastChannel<"u"?new BroadcastChannel("marble-shift-local-mp"):null,this._listeners=new Map,this._channel&&(this._channel.onmessage=e=>{const t=e.data;if(!t||!t.code)return;const s=this._listeners.get(t.code);if(s){const i=this._read(t.code);for(const r of s)r(i)}}),this._onStorage=e=>{if(!e.key||!e.key.startsWith(vt))return;const t=e.key.slice(vt.length),s=this._listeners.get(t);if(s){const i=this._read(t);for(const r of s)r(i)}},window.addEventListener("storage",this._onStorage)}now(){return Date.now()}_read(e){try{const t=localStorage.getItem(vt+e);return t?JSON.parse(t):null}catch{return null}}_write(e,t){try{t===null?localStorage.removeItem(vt+e):localStorage.setItem(vt+e,JSON.stringify(t))}catch{}this._channel&&this._channel.postMessage({code:e,t:Date.now()});const s=this._listeners.get(e);if(s)for(const i of s)i(t)}async roomExists(e){const t=this._read(e);return!!(t&&t.meta)}async createRoom(e,t,s){this._write(e,{meta:{...t,createdAt:this.now()},players:{[s.uid]:{...s,joinedAt:this.now()}},race:null,states:{}})}async joinRoom(e,t){const s=this._read(e);if(!s||!s.meta)throw new Error("ROOM_NOT_FOUND");s.players=s.players||{};const i=Math.max(2,Math.min(12,Number(s.meta.maxPlayers)||12));if(s.meta.status==="racing"&&!s.players[t.uid])throw new Error("RACE_IN_PROGRESS");if(Object.keys(s.players).length>=i&&!s.players[t.uid])throw new Error("ROOM_FULL");return s.players[t.uid]={...t,joinedAt:this.now()},this._write(e,s),s.meta}async leaveRoom(e,t,s,i=[]){const r=this._read(e);if(!r)return;r.players&&delete r.players[t],r.states&&delete r.states[t];const o=Object.keys(r.players||{});o.length===0?this._write(e,null):(s&&r.meta&&(r.meta.hostId=i[0]||o[0]),this._write(e,r))}async updateMeta(e,t){const s=this._read(e);!s||!s.meta||(s.meta={...s.meta,...t},this._write(e,s))}async updatePlayer(e,t,s){const i=this._read(e);!i||!i.players||!i.players[t]||(i.players[t]={...i.players[t],...s},this._write(e,i))}async startRace(e,t){const s=this._read(e);s&&(s.meta={...s.meta||{},status:"racing"},s.race=t,s.states={},this._write(e,s))}async resetToLobby(e){const t=this._read(e);t&&(t.meta={...t.meta||{},status:"lobby"},t.race=null,t.states={},this._write(e,t))}publishState(e,t,s){const i=this._read(e);i&&(i.states=i.states||{},i.states[t]=s,this._write(e,i))}subscribeRoom(e,t){let s=this._listeners.get(e);return s||(s=new Set,this._listeners.set(e,s)),s.add(t),queueMicrotask(()=>t(this._read(e))),()=>{s.delete(t),s.size===0&&this._listeners.delete(e)}}async dispose(){window.removeEventListener("storage",this._onStorage),this._channel&&this._channel.close(),this._listeners.clear()}}const Wo="ms_player_name_v1",or="ms_player_uid_v1",Jn=[2,3,4,5,6,8,10,12],ar=[[0,0],[-2.25,1.62],[2.18,1.81],[-4.52,2.78],[4.4,3.06],[.05,4.3],[-3.24,5.68],[3.35,5.93],[-1.34,6.86],[1.55,7.34],[-4.39,8.12],[4.43,8.38]],yd=["Easy","Normal","Hard"];function vd(){try{let n=sessionStorage.getItem(or);return n||(n="p_"+Math.random().toString(36).slice(2,10)+Date.now().toString(36).slice(-4),sessionStorage.setItem(or,n)),n}catch{return"p_"+Math.random().toString(36).slice(2,10)}}function bd(){try{const n=localStorage.getItem(Wo);if(n&&n.trim())return n.trim().slice(0,16)}catch{}return"Player "+(10+Math.floor(Math.random()*89))}function lr(n){const e=String(n||"").trim().slice(0,16);if(e)try{localStorage.setItem(Wo,e)}catch{}return e}function cr(){const n="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";let e="";for(let t=0;t<4;t++)e+=n[Math.floor(Math.random()*n.length)];return e}function fe(n){return String(n??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Me(n,e,t){return Math.max(e,Math.min(t,n))}function Cd(n,e){return n.finish!==e.finish?e.finish===null||n.finish!==null&&n.finish<e.finish:n.finish===null&&n.s!==e.s?n.s>e.s:n.id<e.id}function Sd(n,e){const t=vd();let s=bd(),i=2,r=null,o=ci(),a=!1,l=null,c=null,u=null,h=!1,d=!1,m=!1,v=!1,R=null,L=!1,ne=!1,me=null,ie=null,Pe=!1,Vt=0,ut=0,Nn=0,kn=!1,Z=[],B="",ae="",zt="";try{const g=new URLSearchParams(location.search).get("room");g&&(zt=g.trim().toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,8))}catch{}function An(){if(r&&(r.dispose?.(),r=null),o=ci(),o)try{r=new gd(o)}catch(f){console.warn("[MP] Failed to init Firebase, falling back to LocalTransport:",f),B="Firebase connection failed: "+(f?.message||f),r=new rr}else r=new rr}An();function ue(){R&&(clearTimeout(R),R=null),L=!1}const W=document.createElement("dialog");W.className="ms-mp-dialog",W.addEventListener("keydown",f=>{f.key==="Escape"?(f.preventDefault(),Dn()):f.stopPropagation()}),document.body.appendChild(W);const xe=document.createElement("div");xe.className="mp-warm-pill",xe.hidden=!0,document.body.appendChild(xe);function jt(){return Me(Number(c?.meta?.maxPlayers)||i||2,2,12)}function Oe(){if(h&&m&&!d&&!W.open){const f=Object.keys(c?.players||{}).length,g=jt();xe.innerHTML=`<span>Room <b>${fe(l)}</b> · ${f}/${g}</span><button type="button" data-mp="open-lobby">Lobby</button>`,xe.hidden=!1}else xe.hidden=!0}xe.addEventListener("click",f=>{f.target.closest('[data-mp="open-lobby"]')&&Pn()});function we(){return!!(h&&c?.meta?.hostId===t)}function dt(){const f=c?.players||{};return Object.values(f).sort((g,y)=>(g.joinedAt||0)-(y.joinedAt||0))}function Ho(){const f=new URL(location.href);return f.searchParams.set("room",l),o?.databaseURL&&f.searchParams.set("fb",o.databaseURL),f.toString()}function Vo(){try{const f=new URL(location.href);f.searchParams.has("room")&&(f.searchParams.delete("room"),history.replaceState(null,"",f))}catch{}}function Dn(){W.open&&W.close(),Oe()}function H(){const f=r?.kind==="firebase"?"firebase":"local",g=f==="firebase"?"Firebase Online":"Local Multi-Tab";let y="";if(B&&(y+=`<div class="mp-error">${fe(B)}</div>`),ae&&(y+=`<div class="mp-notice">${fe(ae)}</div>`),a&&(y+=`
        <div class="mp-fb-panel">
          <div class="mp-label">Firebase Realtime Database Setup</div>
          <p class="mp-fb-help">
            1. Open Firebase Console &rarr; <b>Build &rarr; Realtime Database</b> &rarr; Create Database.<br/>
            2. Paste your Database URL (e.g. <code>https://your-app-default-rtdb.firebaseio.com</code>) or full <code>firebaseConfig</code> object below.<br/>
            3. Invite links automatically share your Firebase URL with friends!
          </p>
          <textarea class="mp-textarea" id="mp-fb-input" placeholder="https://your-project-default-rtdb.firebaseio.com&#10;or paste const firebaseConfig = { ... }">${fe(o?o.apiKey?JSON.stringify(o,null,2):o.databaseURL:"")}</textarea>
          <div class="mp-row">
            <button type="button" class="mp-btn mp-btn-cyan mp-btn-sm" data-mp="save-fb">Connect Firebase</button>
            <button type="button" class="mp-btn mp-btn-sm" data-mp="clear-fb">Local Mode</button>
            <button type="button" class="mp-btn mp-btn-sm" data-mp="toggle-fb">Done</button>
          </div>
        </div>
      `),h){const _=c?.meta||{},E=dt(),x=we(),N=jt(),z=Math.max(0,N-E.length),b=E.length>=N,A=Number(_.round)||0,S=_.track||ft(),V=_.difficulty??n.difficulty??1,X=_.fillBots!==!1,Gt=Object.entries(On).map(([J,de])=>`<option value="${J}" ${J===S?"selected":""}>${fe(de.name)} (${de.length} m)</option>`).join(""),ta=yd.map((J,de)=>`<option value="${de}" ${de===V?"selected":""}>${J}</option>`).join(""),na=Jn.filter(J=>J>=Math.max(2,E.length)).map(J=>`<option value="${J}" ${J===N?"selected":""}>${J} Players</option>`).join(""),sa=E.map(J=>{const de=J.uid===t,oi=J.uid===_.hostId,oa=Number.isInteger(J.skin)?J.skin:0;return`
            <div class="mp-player" data-self="${de}">
              <img src="./assets/skins/${oa}.webp" alt="" draggable="false" />
              <span class="mp-player-name">${fe(J.name||"Player")}</span>
              ${oi?'<span class="mp-player-tag host">HOST</span>':""}
              ${de?'<span class="mp-player-tag">YOU</span>':""}
            </div>
          `}).join(""),ia=Array.from({length:z},(J,de)=>`
          <div class="mp-player mp-player-empty">
            <span class="mp-slot-circle">${E.length+de+1}</span>
            <span class="mp-player-name">Waiting for player…</span>
          </div>
        `).join(""),ra=b?A===0||L?"All players joined! Starting race…":"All players ready! Host can start next race.":`Waiting for ${z} more ${z===1?"player":"players"} to join…`;y+=`
        <div class="mp-code-card">
          <div>
            <div class="mp-label">Room Code</div>
            <div class="mp-code-big">${fe(l)}</div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end">
            <button type="button" class="mp-btn mp-btn-cyan mp-btn-sm" data-mp="copy-link">Copy Invite</button>
          </div>
        </div>

        <div class="mp-wait-banner" data-ready="${b}">
          <span>${b?"✓":"⏳"} ${fe(ra)}</span>
          <span class="mp-wait-count">${E.length} / ${N}</span>
        </div>

        <div class="mp-field">
          <div class="mp-label">Players (${E.length} / ${N})</div>
          <div class="mp-players">${sa}${ia}</div>
        </div>

        <div class="mp-config-box">
          <div class="mp-row">
            <div class="mp-field">
              <label class="mp-label" for="mp-track">Track</label>
              <select id="mp-track" class="mp-select" ${x?"":"disabled"}>${Gt}</select>
            </div>
            <div class="mp-field">
              <label class="mp-label" for="mp-room-size">Room Size</label>
              <select id="mp-room-size" class="mp-select" ${x?"":"disabled"}>${na}</select>
            </div>
          </div>
          <div class="mp-row">
            <div class="mp-field">
              <label class="mp-label" for="mp-diff">Bot Skill</label>
              <select id="mp-diff" class="mp-select" ${x?"":"disabled"}>${ta}</select>
            </div>
            <label class="mp-toggle-row" style="align-self:end;padding-bottom:10px">
              <span>AI bots</span>
              <input id="mp-bots" type="checkbox" ${X?"checked":""} ${x?"":"disabled"} />
            </label>
          </div>
        </div>

        <div class="mp-row">
          ${x?`<button type="button" class="mp-btn mp-btn-gold" data-mp="start-race" ${b&&!L?"":"disabled"}>${L?"Starting…":b?"🏁 Start Race":`Waiting (${E.length}/${N})`}</button>`:`<button type="button" class="mp-btn mp-btn-cyan" data-mp="warmup" ${b?"disabled":""}>Warm Up</button>`}
          <button type="button" class="mp-btn mp-btn-danger" data-mp="leave">Leave</button>
        </div>
      `}else{const _=Jn.map(E=>`<button type="button" class="mp-size-btn" data-mp="pick-size" data-size="${E}" aria-pressed="${i===E}">${E} Players</button>`).join("");y+=`
        <div class="mp-field">
          <label class="mp-label" for="mp-name-input">Your Name (shown above marble)</label>
          <input id="mp-name-input" class="mp-input" type="text" maxlength="16" value="${fe(s)}" placeholder="Enter your name" />
        </div>

        <div class="mp-field">
          <div class="mp-label">Room Size (Race starts when all join)</div>
          <div class="mp-size-grid">${_}</div>
        </div>

        <button type="button" class="mp-btn mp-btn-gold" data-mp="create">
          + Create ${i}-Player Room
        </button>

        <div class="mp-divider">Or Join Friend's Room</div>

        <div class="mp-row">
          <input id="mp-code-input" class="mp-input mp-code-input" type="text" maxlength="8" value="${fe(zt)}" placeholder="CODE" />
          <button type="button" class="mp-btn mp-btn-cyan" data-mp="join">Join Room</button>
        </div>

        ${f==="local"&&!a?`<div class="mp-notice">
                 Running in <b>Local Multi-Tab Mode</b> (open two browser tabs to test immediately).
                 Click <b>Firebase</b> above to connect your Firebase Realtime Database and race friends online across devices!
               </div>`:""}
      `}W.innerHTML=`
      <div class="mp-head">
        <div class="mp-title-wrap">
          <h2 class="mp-title">Online Room</h2>
          <span class="mp-badge" data-mode="${f}"><i class="mp-dot"></i>${g}</span>
        </div>
        <div style="display:flex;gap:8px;align-items:center">
          ${h?"":'<button type="button" class="mp-btn mp-btn-sm" data-mp="toggle-fb">Firebase</button>'}
          <button type="button" class="mp-icon-btn" data-mp="close" aria-label="Close">×</button>
        </div>
      </div>
      <div class="mp-body">${y}</div>
    `}function zo(f){if(!h||!we()||d||ne){ue();return}const g=f?.meta;if(!g||g.status!=="lobby"){ue();return}const y=Me(Number(g.maxPlayers)||2,2,12),_=Object.keys(f.players||{}).length,E=Number(g.round)||0;_>=y&&E===0?R||(L=!0,R=setTimeout(()=>{R=null;const x=Object.keys(c?.players||{}).length,N=jt();h&&we()&&!d&&c?.meta?.status==="lobby"&&x>=N?ri():(L=!1,W.open&&H())},1100)):ue()}function ni(f){if(c=f,!h)return;if(!f||!f.meta){ue(),ii(),B="Room was closed.",H();return}const g=f.meta.track;g&&On[g]&&g!==ft()&&!d&&Promise.resolve(e.track?.(g)).catch(()=>{});const y=f.race;if(f.meta.status==="racing"&&y&&y.id&&y.id!==me&&y.slots&&y.slots[t]){ue(),jo(y);return}zo(f),W.open&&H(),Oe()}async function jo(f){me=f.id,ie=f,Pe=!1,d=!0,m=!1,ne=!1,Vt=performance.now(),ut=0,Nn=0,kn=!1,W.open&&W.close(),Oe(),f.track&&On[f.track]&&f.track!==ft()&&await Promise.resolve(e.track?.(f.track));const g=f.slots[t],y=g?g.slot:0,_=Object.entries(f.slots).map(([S,V])=>({uid:S,...V})).sort((S,V)=>S.slot-V.slot),E=_.filter(S=>S.uid!==t),x=new Set(_.map(S=>S.slot)),N=[];for(let S=0;S<12;S++)x.has(S)||N.push(S);const z=new Set(_.map(S=>S.skin)),b=[];for(let S=0;S<14;S++)z.has(S)||b.push(S);Z=[],Z.push({uid:t,slot:y,name:g?.name||s,skin:g?.skin??(n.skin||0),isHuman:!0,isLocal:!0});for(const S of E)Z.push({uid:S.uid,slot:S.slot,name:S.name||"Friend",skin:S.skin??1,isHuman:!0,isLocal:!1});let A=0;for(;Z.length<12;){const S=N[A]??Z.length,V=b[A]??Z.length%12;Z.push({uid:null,slot:S,name:null,skin:V,isHuman:!1,isLocal:!1}),A++}e.start?.({id:y,seed:f.seed,difficulty:f.difficulty??1})}function Go(f){const g=ie?.fillBots!==!1;for(let y=0;y<f.balls.length;y++){const _=f.balls[y],E=Z[y];if(!E)continue;const[x,N]=ar[E.slot]||ar[y]||[0,0];_.x=x,_.s=N,_.prevS=N,_.y=la(N,x)+ca,_.vx=0,_.vs=0,_.vy=0,_.world=ai(N),_.sector=li(N),_.paintId=E.skin,_.playerName=E.isHuman?E.name:null,_.isHuman=E.isHuman,_.isLocal=E.isLocal,_.out=!E.isHuman&&!g}si(f),Pe=!0}function si(f){f.active=0,f.finished=0;for(const g of f.balls)g.out||(f.active++,g.finish!==null&&f.finished++);for(const g of f.balls){if(g.out)continue;let y=1;for(const _ of f.balls)!_.out&&Cd(_,g)&&y++;g.rank=y}}function qo(f,g,y){const _=c?.states||{},E=1-Math.exp(-.008333333333333333*18),x=1-Math.exp(-.008333333333333333*14);for(let N=1;N<f.balls.length;N++){const z=Z[N];if(!z||!z.isHuman)continue;const b=f.balls[N];b.paintId=z.skin,b.playerName=z.name,b.isHuman=!0,b.isLocal=!1;const A=_[z.uid];if(!A)continue;const S=Me((y-(A.t||y))/1e3,0,.22),V=(A.s??b.s)+(A.vs??0)*S*(A.finish==null?1:0),X=Me((A.x??b.x)+(A.vx??0)*S*.5,-5.5,5.5),Gt=A.y??b.y;b.prevS=b.s,Math.abs(V-b.s)>16?(b.s=V,b.x=X,b.y=Gt):(b.s+=(V-b.s)*E,b.x+=(X-b.x)*E,b.y+=(Gt-b.y)*E),b.vs+=((A.vs??0)-b.vs)*x,b.vx+=((A.vx??0)-b.vx)*x,b.vy+=((A.vy??0)-b.vy)*x,b.spin=A.spin??0,b.roll=A.roll??0,b.rollS=A.rollS??b.vs,b.rollX=A.rollX??b.vx,b.boost=A.boost??0,b.grounded=A.grounded??!0,b.world=A.world??ai(b.s),b.sector=A.sector??li(b.s),A.finish!==void 0&&A.finish!==null&&(b.finish=A.finish,b.s=Math.max(b.s,ha))}}function Yo(f,g,y=!1){if(!h||!l||!r||!y&&g-Nn<50)return;Nn=g;const _=f.balls[0];_&&r.publishState(l,t,{s:Math.round(_.s*1e3)/1e3,x:Math.round(_.x*1e3)/1e3,y:Math.round(_.y*1e3)/1e3,vx:Math.round(_.vx*100)/100,vs:Math.round(_.vs*100)/100,vy:Math.round(_.vy*100)/100,spin:Math.round((_.spin||0)*100)/100,roll:Math.round((_.roll||0)*100)/100,rollS:Math.round((_.rollS||0)*100)/100,rollX:Math.round((_.rollX||0)*100)/100,boost:Math.round((_.boost||0)*100)/100,grounded:!!_.grounded,world:_.world??0,sector:_.sector??0,finish:_.finish!==null?Math.round(_.finish*1e3)/1e3:null,t:g})}function Ko(f,g){if(!d||!ie||!f)return null;Pe||Go(f);const y=r.now(),_=Math.max(0,(ie.startAt-y)/1e3);if(_>0)return Vt=performance.now(),ut=0,{countdown:_,delivered:!1};const E=performance.now(),x=Me((E-Vt)/1e3,0,.1);Vt=E,ut+=x;const N=[];let z=!1;const b=ie.fillBots!==!1;let A=0;for(;ut+1e-9>=xn&&A<12;){ut-=xn,A++,z=!0;const S=[];S[0]=g||{};for(let X=1;X<Z.length;X++)Z[X]?.isHuman&&(S[X]={steer:0,jump:!1,held:!1,brake:!1,launch:!1});aa(f,S);const V=f.balls[0];if(V&&Z[0]&&(V.paintId=Z[0].skin,V.playerName=Z[0].name,V.isHuman=!0,V.isLocal=!0),qo(f,xn,y),!b)for(let X=1;X<f.balls.length;X++)Z[X]?.isHuman||(f.balls[X].out=!0);if(f.events.length)for(const X of f.events)N.push(X)}if(z){si(f),f.events=N;const S=f.balls[0],V=!!(S&&S.finish!==null&&!kn);V&&(kn=!0),Yo(f,y,V)}return{countdown:0,delivered:z}}function ii(){ue(),u&&(u(),u=null),h=!1,d=!1,m=!1,ne=!1,l=null,c=null,me=null,ie=null,Pe=!1,Vo(),Oe()}async function Qo(){B="",ae="",ue();const f=W.querySelector("#mp-name-input"),g=lr(f?f.value:s);if(!g){B="Please enter your player name first.",H();return}s=g;const y=Me(i,2,12);try{let _=cr();for(let E=0;E<5&&await r.roomExists(_);E++)_=cr();l=_,await r.createRoom(l,{hostId:t,track:ft(),difficulty:n.difficulty??1,fillBots:!0,maxPlayers:y,round:0,status:"lobby"},{uid:t,name:s,skin:n.skin||0,ready:!0}),h=!0,d=!1,m=!1,me=null,ie=null,u=r.subscribeRoom(l,ni),H()}catch(_){l=null,B="Could not create room: "+(_?.message||_),H()}}async function Jo(f){B="",ae="",ue();const g=W.querySelector("#mp-name-input"),y=W.querySelector("#mp-code-input"),_=lr(g?g.value:s);if(!_){B="Please enter your player name first.",H();return}s=_;const E=String(y?y.value:"").trim().toUpperCase().replace(/[^A-Z0-9]/g,"");if(!E||E.length<3){B="Enter a valid room code.",H();return}try{await r.joinRoom(E,{uid:t,name:s,skin:n.skin||0,ready:!0}),l=E,h=!0,d=!1,m=!1,zt="",u=r.subscribeRoom(l,ni),H()}catch(x){x?.message==="ROOM_NOT_FOUND"?B=`Room "${E}" not found. Check the code or Firebase connection.`:x?.message==="ROOM_FULL"?B=`Room "${E}" is already full.`:x?.message==="RACE_IN_PROGRESS"?B=`Room "${E}" already started racing. Wait for the next round.`:B="Could not join room: "+(x?.message||x),H()}}async function Xo(){const f=l,g=we(),y=dt().map(_=>_.uid).filter(_=>_!==t);ii(),f&&await r.leaveRoom(f,t,g,y),e.home?.(),H()}async function ri(){if(!we()||!h||!l||ne||d)return;const f=dt(),g=jt();if(f.length<g){B=`Waiting for players (${f.length}/${g}).`,H();return}ne=!0,ue(),B="",ae="";const y={};f.forEach((N,z)=>{y[N.uid]={slot:z,name:N.name||`Player ${z+1}`,skin:Number.isInteger(N.skin)?N.skin:z%14}});const _=c?.meta||{},E=(Number(_.round)||0)+1,x={id:"r_"+Date.now().toString(36)+"_"+Math.random().toString(36).slice(2,6),seed:Math.random()*2147483647|0||1337,track:_.track||ft(),difficulty:_.difficulty??n.difficulty??1,fillBots:_.fillBots!==!1,startAt:r.now()+3400,slots:y};try{await r.updateMeta(l,{round:E}),await r.startRace(l,x)}catch(N){ne=!1,B="Failed to start race: "+(N?.message||N),H()}}W.addEventListener("click",async f=>{const g=f.target.closest("[data-mp]");if(!g)return;const y=g.dataset.mp;if(y==="close"){Dn();return}if(y==="pick-size"){const _=Number(g.dataset.size);Jn.includes(_)&&(i=_,H());return}if(y==="toggle-fb"){a=!a,B="",ae="",H();return}if(y==="save-fb"){const _=W.querySelector("#mp-fb-input"),E=hr(_?_.value:"");if(!E){B="Invalid Firebase URL or config. Paste your Realtime Database URL (https://...-rtdb.firebaseio.com) or firebaseConfig JSON.",H();return}ur(E),B="",ae="Connected to Firebase Realtime Database! You can now create or join rooms with friends.",a=!1,An(),H();return}if(y==="clear-fb"){ua(),B="",ae="Switched to Local Multi-Tab test mode.",a=!1,An(),H();return}if(y==="create"){await Qo();return}if(y==="join"){await Jo();return}if(y==="leave"){await Xo();return}if(y==="start-race"){await ri();return}if(y==="warmup"){m=!0,Dn(),e.warm?.(),Oe();return}if(y==="copy-link"){const _=Ho();try{await navigator.clipboard.writeText(_),ae="Invite link copied! Send it to your friends."}catch{ae="Share code "+l+" or URL: "+_}H();return}}),W.addEventListener("change",async f=>{if(!h||!we()||!l)return;const g=f.target;if(g.id==="mp-track")await r.updateMeta(l,{track:g.value}),e.track?.(g.value);else if(g.id==="mp-room-size"){const y=Me(Number(g.value)||2,Math.max(2,dt().length),12);i=y,await r.updateMeta(l,{maxPlayers:y})}else g.id==="mp-diff"?await r.updateMeta(l,{difficulty:Number(g.value)}):g.id==="mp-bots"&&await r.updateMeta(l,{fillBots:!!g.checked})}),W.addEventListener("input",f=>{f.target.id==="mp-name-input"&&(s=f.target.value.slice(0,16))});function Pn(){B="",ae="",h&&l&&c?.players?.[t]&&(c.players[t].skin!==(n.skin||0)&&r.updatePlayer(l,t,{skin:n.skin||0}).catch(()=>{}),we()&&c?.meta?.status==="racing"&&!d&&r.resetToLobby(l).catch(()=>{})),H(),W.open||W.showModal(),Oe()}function Zo(){ue(),d=!1,m=!1,ne=!1,ie=null,Pe=!1,Oe()}function ea(f){v=!!f}return window.addEventListener("beforeunload",()=>{if(h&&l&&r?.kind==="local"){const f=dt().map(g=>g.uid).filter(g=>g!==t);r.leaveRoom(l,t,we(),f)}}),zt&&setTimeout(()=>{!W.open&&!d&&Pn()},550),{open:Pn,drop:Zo,pause:ea,update:Ko,get inRoom(){return h},get playing(){return d},get warm(){return m},get status(){return{offline:!r?.connected,mode:r?.kind||"local",room:l,paused:v}}}}export{Sd as network};
