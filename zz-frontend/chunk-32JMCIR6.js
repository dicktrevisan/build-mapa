import{G as rn,H as rt,a as mt,c as tn,d as S,f as en,h as it,i as nn,l as N,m as Z,n as yt,o as ge,p as me,r as on,t as W,u as ut,v as ie,z as E}from"./chunk-TV5HB4CP.js";import{Ab as Ge,Cb as Pt,Da as $,Db as _t,G as T,H as z,Ib as qe,J as Q,Jc as Xe,Kb as Qe,Kc as Ze,L as f,La as Jt,Lb as M,Lc as Je,M as Ae,Ma as le,Mb as ne,Nb as oe,Qc as dt,Ra as K,S as Xt,Sa as j,T as Fe,Ta as Y,U as nt,Va as bt,Vb as R,Vc as Nt,Wa as D,Wc as fe,X as Zt,Xa as lt,Y as Re,Yb as be,_a as je,aa as P,bb as X,ca as F,d as Le,da as Ve,ea as ze,fa as C,ha as pt,kb as x,la as ht,lb as de,lc as ot,mb as ue,nb as Et,ob as ce,oc as _,pb as pe,qb as he,rb as te,sb as ee,sc as Ke,tb as He,uc as B,vb as We,vc as Ye,wb as Ue,xb as H,yb as ft,zb as gt}from"./chunk-7OIDTY64.js";import{a as b,b as Yt,c as Oe}from"./chunk-DAQOROHW.js";function sn(){let e=new Map;return{on(i,t){let n=e.get(i);return n?n.push(t):n=[t],e.set(i,n),this},off(i,t){let n=e.get(i);return n&&n.splice(n.indexOf(t)>>>0,1),this},emit(i,t){let n=e.get(i);n&&n.forEach(o=>{o(t)})},clear(){e.clear()}}}function st(...e){if(e){let i=[];for(let t=0;t<e.length;t++){let n=e[t];if(!n)continue;let o=typeof n;if(o==="string"||o==="number")i.push(n);else if(o==="object"){let r=Array.isArray(n)?[st(...n)]:Object.entries(n).map(([s,a])=>a?s:void 0);i=r.length?i.concat(r.filter(s=>!!s)):i}}return i.join(" ").trim()}}function an(e,i){return e?e.classList?e.classList.contains(i):new RegExp("(^| )"+i+"( |$)","gi").test(e.className):!1}function It(e,i){if(e&&i){let t=n=>{an(e,n)||(e.classList?e.classList.add(n):e.className+=" "+n)};[i].flat().filter(Boolean).forEach(n=>n.split(" ").forEach(t))}}function So(){return window.innerWidth-document.documentElement.offsetWidth}function ln(e){typeof e=="string"?It(document.body,e||"p-overflow-hidden"):(e!=null&&e.variableName&&document.body.style.setProperty(e.variableName,So()+"px"),It(document.body,e?.className||"p-overflow-hidden"))}function at(e,i){if(e&&i){let t=n=>{e.classList?e.classList.remove(n):e.className=e.className.replace(new RegExp("(^|\\b)"+n.split(" ").join("|")+"(\\b|$)","gi")," ")};[i].flat().filter(Boolean).forEach(n=>n.split(" ").forEach(t))}}function dn(e){typeof e=="string"?at(document.body,e||"p-overflow-hidden"):(e!=null&&e.variableName&&document.body.style.removeProperty(e.variableName),at(document.body,e?.className||"p-overflow-hidden"))}function $t(e){for(let i of document?.styleSheets)try{for(let t of i?.cssRules)for(let n of t?.style)if(e.test(n))return{name:n,value:t.style.getPropertyValue(n).trim()}}catch{}return null}function un(e){let i={width:0,height:0};if(e){let[t,n]=[e.style.visibility,e.style.display],o=e.getBoundingClientRect();e.style.visibility="hidden",e.style.display="block",i.width=o.width||e.offsetWidth,i.height=o.height||e.offsetHeight,e.style.display=n,e.style.visibility=t}return i}function cn(){let e=window,i=document,t=i.documentElement,n=i.getElementsByTagName("body")[0],o=e.innerWidth||t.clientWidth||n.clientWidth,r=e.innerHeight||t.clientHeight||n.clientHeight;return{width:o,height:r}}function ye(e){return e?Math.abs(e.scrollLeft):0}function wo(){let e=document.documentElement;return(window.pageXOffset||ye(e))-(e.clientLeft||0)}function Co(){let e=document.documentElement;return(window.pageYOffset||e.scrollTop)-(e.clientTop||0)}function xo(e){return e?getComputedStyle(e).direction==="rtl":!1}function ki(e,i,t=!0){var n,o,r,s;if(e){let a=e.offsetParent?{width:e.offsetWidth,height:e.offsetHeight}:un(e),l=a.height,d=a.width,u=i.offsetHeight,c=i.offsetWidth,p=i.getBoundingClientRect(),h=Co(),g=wo(),m=cn(),y,w,k="top";p.top+u+l>m.height?(y=p.top+h-l,k="bottom",y<0&&(y=h)):y=u+p.top+h,p.left+d>m.width?w=Math.max(0,p.left+g+c-d):w=p.left+g,xo(e)?e.style.insetInlineEnd=w+"px":e.style.insetInlineStart=w+"px",e.style.top=y+"px",e.style.transformOrigin=k,t&&(e.style.marginTop=k==="bottom"?`calc(${(o=(n=$t(/-anchor-gutter$/))==null?void 0:n.value)!=null?o:"2px"} * -1)`:(s=(r=$t(/-anchor-gutter$/))==null?void 0:r.value)!=null?s:"")}}function Ti(e,i){e&&(typeof i=="string"?e.style.cssText=i:Object.entries(i||{}).forEach(([t,n])=>e.style[t]=n))}function pn(e,i){if(e instanceof HTMLElement){let t=e.offsetWidth;if(i){let n=getComputedStyle(e);t+=parseFloat(n.marginLeft)+parseFloat(n.marginRight)}return t}return 0}function Ei(e,i,t=!0,n=void 0){var o;if(e){let r=e.offsetParent?{width:e.offsetWidth,height:e.offsetHeight}:un(e),s=i.offsetHeight,a=i.getBoundingClientRect(),l=cn(),d,u,c=n??"top";if(!n&&a.top+s+r.height>l.height?(d=-1*r.height,c="bottom",a.top+d<0&&(d=-1*a.top)):d=s,r.width>l.width?u=a.left*-1:a.left+r.width>l.width?u=(a.left+r.width-l.width)*-1:u=0,e.style.top=d+"px",e.style.insetInlineStart=u+"px",e.style.transformOrigin=c,t){let p=(o=$t(/-anchor-gutter$/))==null?void 0:o.value;e.style.marginTop=c==="bottom"?`calc(${p??"2px"} * -1)`:p??""}}}function hn(e){if(e){let i=e.parentNode;return i&&i instanceof ShadowRoot&&i.host&&(i=i.host),i}return null}function ko(e){return!!(e!==null&&typeof e<"u"&&e.nodeName&&hn(e))}function vt(e){return typeof Element<"u"?e instanceof Element:e!==null&&typeof e=="object"&&e.nodeType===1&&typeof e.nodeName=="string"}function bn(e){let i=e;return e&&typeof e=="object"&&(Object.hasOwn(e,"current")?i=e.current:Object.hasOwn(e,"el")&&(Object.hasOwn(e.el,"nativeElement")?i=e.el.nativeElement:i=e.el)),vt(i)?i:void 0}function To(e,i){var t,n,o;if(e)switch(e){case"document":return document;case"window":return window;case"body":return document.body;case"@next":return i?.nextElementSibling;case"@prev":return i?.previousElementSibling;case"@first":return i?.firstElementChild;case"@last":return i?.lastElementChild;case"@child":return(t=i?.children)==null?void 0:t[0];case"@parent":return i?.parentElement;case"@grandparent":return(n=i?.parentElement)==null?void 0:n.parentElement;default:{if(typeof e=="string"){let a=e.match(/^@child\[(\d+)]/);return a?((o=i?.children)==null?void 0:o[parseInt(a[1],10)])||null:document.querySelector(e)||null}let r=(a=>typeof a=="function"&&"call"in a&&"apply"in a)(e)?e():e,s=bn(r);return ko(s)?s:r?.nodeType===9?r:void 0}}}function Pi(e,i){let t=To(e,i);if(t)t.appendChild(i);else throw new Error("Cannot append "+i+" to "+e)}function re(e,i={}){if(vt(e)){let t=(n,o)=>{var r,s;let a=(r=e?.$attrs)!=null&&r[n]?[(s=e?.$attrs)==null?void 0:s[n]]:[];return[o].flat().reduce((l,d)=>{if(d!=null){let u=typeof d;if(u==="string"||u==="number")l.push(d);else if(u==="object"){let c=Array.isArray(d)?t(n,d):Object.entries(d).map(([p,h])=>n==="style"&&(h||h===0)?`${p.replace(/([a-z])([A-Z])/g,"$1-$2").toLowerCase()}:${h}`:h?p:void 0);l=c.length?l.concat(c.filter(p=>!!p)):l}}return l},a)};Object.entries(i).forEach(([n,o])=>{if(o!=null){let r=n.match(/^on(.+)/);r?e.addEventListener(r[1].toLowerCase(),o):n==="p-bind"||n==="pBind"?re(e,o):(o=n==="class"?[...new Set(t("class",o))].join(" ").trim():n==="style"?t("style",o).join(";").trim():o,(e.$attrs=e.$attrs||{})&&(e.$attrs[n]=o),e.setAttribute(n,o))}})}}function Eo(e,i={},...t){if(e){let n=document.createElement(e);return re(n,i),n.append(...t),n}}function _i(e,i){if(e){e.style.opacity="0";let t=+new Date,n="0",o=function(){n=`${+e.style.opacity+(new Date().getTime()-t)/i}`,e.style.opacity=n,t=+new Date,+n<1&&("requestAnimationFrame"in window?requestAnimationFrame(o):setTimeout(o,16))};o()}}function Po(e,i){return vt(e)?Array.from(e.querySelectorAll(i)):[]}function Ni(e,i){return vt(e)?e.matches(i)?e:e.querySelector(i):null}function Ii(e,i){e&&document.activeElement!==e&&e.focus(i)}function $i(e,i){if(vt(e)){let t=e.getAttribute(i);return isNaN(t)?t==="true"||t==="false"?t==="true":t:+t}}function _o(){let e=navigator.userAgent.toLowerCase(),i=/(chrome)[ ]([\w.]+)/.exec(e)||/(webkit)[ ]([\w.]+)/.exec(e)||/(opera)(?:.*version|)[ ]([\w.]+)/.exec(e)||/(msie) ([\w.]+)/.exec(e)||e.indexOf("compatible")<0&&/(mozilla)(?:.*? rv:([\w.]+)|)/.exec(e)||[];return{browser:i[1]||"",version:i[2]||"0"}}var J=null;function Bi(){if(!J){J={};let e=_o();e.browser&&(J[e.browser]=!0,J.version=e.version),J.chrome?J.webkit=!0:J.webkit&&(J.safari=!0)}return J}function fn(e,i=""){let t=Po(e,`button:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${i},
            [href]:not([tabindex = "-1"]):not([style*="display:none"]):not([hidden])${i},
            input:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${i},
            select:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${i},
            textarea:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${i},
            [tabIndex]:not([tabIndex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${i},
            [contenteditable]:not([tabIndex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${i}`),n=[];for(let o of t)getComputedStyle(o).display!="none"&&getComputedStyle(o).visibility!="hidden"&&n.push(o);return n}function Di(e,i){let t=fn(e,i);return t.length>0?t[0]:null}function ve(e){if(e){let i=e.offsetHeight,t=getComputedStyle(e);return i-=parseFloat(t.paddingTop)+parseFloat(t.paddingBottom)+parseFloat(t.borderTopWidth)+parseFloat(t.borderBottomWidth),i}return 0}function Mi(e){var i;if(e){let t=(i=hn(e))==null?void 0:i.childNodes,n=0;if(t)for(let o=0;o<t.length;o++){if(t[o]===e)return n;t[o].nodeType===1&&n++}}return-1}function Oi(e,i){let t=fn(e,i);return t.length>0?t[t.length-1]:null}function gn(e){if(e){let i=e.getBoundingClientRect();return{top:i.top+(window.pageYOffset||document.documentElement.scrollTop||document.body.scrollTop||0),left:i.left+(window.pageXOffset||ye(document.documentElement)||ye(document.body)||0)}}return{top:"auto",left:"auto"}}function Se(e,i){if(e){let t=e.offsetHeight;if(i){let n=getComputedStyle(e);t+=parseFloat(n.marginTop)+parseFloat(n.marginBottom)}return t}return 0}function Li(){if(window.getSelection)return window.getSelection().toString();if(document.getSelection)return document.getSelection().toString()}function we(e){if(e){let i=e.offsetWidth,t=getComputedStyle(e);return i-=parseFloat(t.paddingLeft)+parseFloat(t.paddingRight)+parseFloat(t.borderLeftWidth)+parseFloat(t.borderRightWidth),i}return 0}function Ai(){return/(android)/i.test(navigator.userAgent)}function Fi(e){if(e){let i=e.nodeName,t=e.parentElement&&e.parentElement.nodeName;return i==="INPUT"||i==="TEXTAREA"||i==="BUTTON"||i==="A"||t==="INPUT"||t==="TEXTAREA"||t==="BUTTON"||t==="A"||!!e.closest(".p-button, .p-checkbox, .p-radiobutton")}return!1}function Ri(e){return!!(e&&e.offsetParent!=null)}function Vi(){return/iPad|iPhone|iPod/.test(navigator.userAgent)&&!("MSStream"in window)}function zi(){return typeof window>"u"||!window.matchMedia?!1:window.matchMedia("(prefers-reduced-motion: reduce)").matches}function ji(){return"ontouchstart"in window||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0}function Hi(){return new Promise(e=>{requestAnimationFrame(()=>{requestAnimationFrame(e)})})}function mn(e){var i;e&&("remove"in Element.prototype?e.remove():(i=e.parentNode)==null||i.removeChild(e))}function Wi(e,i){let t=bn(e);if(t)t.removeChild(i);else throw new Error("Cannot remove "+i+" from "+e)}function Ui(e,i){let t=getComputedStyle(e).getPropertyValue("borderTopWidth"),n=t?parseFloat(t):0,o=getComputedStyle(e).getPropertyValue("paddingTop"),r=o?parseFloat(o):0,s=e.getBoundingClientRect(),a=i.getBoundingClientRect().top+document.body.scrollTop-(s.top+document.body.scrollTop)-n-r,l=e.scrollTop,d=e.clientHeight,u=Se(i);a<0?e.scrollTop=l+a:a+u>d&&(e.scrollTop=l+a-d+u)}function yn(e,i="",t){vt(e)&&t!==null&&t!==void 0&&e.setAttribute(i,t)}function Gi(e,i,t=null,n){var o;i&&((o=e?.style)==null||o.setProperty(i,t,n))}var No=Object.defineProperty,vn=Object.getOwnPropertySymbols,Io=Object.prototype.hasOwnProperty,$o=Object.prototype.propertyIsEnumerable,Sn=(e,i,t)=>i in e?No(e,i,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[i]=t,wn=(e,i)=>{for(var t in i||(i={}))Io.call(i,t)&&Sn(e,t,i[t]);if(vn)for(var t of vn(i))$o.call(i,t)&&Sn(e,t,i[t]);return e};function Cn(...e){if(e){let i=[];for(let t=0;t<e.length;t++){let n=e[t];if(!n)continue;let o=typeof n;if(o==="string"||o==="number")i.push(n);else if(o==="object"){let r=Array.isArray(n)?[Cn(...n)]:Object.entries(n).map(([s,a])=>a?s:void 0);i=r.length?i.concat(r.filter(s=>!!s)):i}}return i.join(" ").trim()}}function Bo(e){return typeof e=="function"&&"call"in e&&"apply"in e}function Do({skipUndefined:e=!1},...i){return i?.reduce((t,n={})=>{for(let o in n){let r=n[o];if(!(e&&r===void 0))if(o==="style")t.style=wn(wn({},t.style),n.style);else if(o==="class"||o==="className")t[o]=Cn(t[o],n[o]);else if(Bo(r)){let s=t[o];t[o]=s?(...a)=>{s(...a),r(...a)}:r}else t[o]=r}return t},{})}function Ce(...e){return Do({skipUndefined:!1},...e)}var se={};function Bt(e="pui_id_"){return Object.hasOwn(se,e)||(se[e]=0),se[e]++,`${e}${se[e]}`}var Mo=Object.defineProperty,Oo=Object.defineProperties,Lo=Object.getOwnPropertyDescriptors,ae=Object.getOwnPropertySymbols,Tn=Object.prototype.hasOwnProperty,En=Object.prototype.propertyIsEnumerable,xn=(e,i,t)=>i in e?Mo(e,i,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[i]=t,G=(e,i)=>{for(var t in i||(i={}))Tn.call(i,t)&&xn(e,t,i[t]);if(ae)for(var t of ae(i))En.call(i,t)&&xn(e,t,i[t]);return e},xe=(e,i)=>Oo(e,Lo(i)),tt=(e,i)=>{var t={};for(var n in e)Tn.call(e,n)&&i.indexOf(n)<0&&(t[n]=e[n]);if(e!=null&&ae)for(var n of ae(e))i.indexOf(n)<0&&En.call(e,n)&&(t[n]=e[n]);return t};function Xi(...e){return nn(...e)}var Ao=sn(),L=Ao,Dt=/{([^}]*)}/g,Pn=/(\d+\s+[\+\-\*\/]\s+\d+)/g,_n=/var\([^)]+\)/g;function kn(e){return Z(e)?e.replace(/[A-Z]/g,(i,t)=>t===0?i:"."+i.toLowerCase()).toLowerCase():e}function Fo(e){return it(e)&&e.hasOwnProperty("$value")&&e.hasOwnProperty("$type")?e.$value:e}function Ro(e){return e.replaceAll(/ /g,"").replace(/[^\w]/g,"-")}function ke(e="",i=""){return Ro(`${Z(e,!1)&&Z(i,!1)?`${e}-`:e}${i}`)}function Nn(e="",i=""){return`--${ke(e,i)}`}function Vo(e=""){let i=(e.match(/{/g)||[]).length,t=(e.match(/}/g)||[]).length;return(i+t)%2!==0}function In(e,i="",t="",n=[],o){if(Z(e)){let r=e.trim();if(Vo(r))return;if(W(r,Dt)){let s=r.replaceAll(Dt,a=>{let l=a.replace(/{|}/g,"").split(".").filter(d=>!n.some(u=>W(d,u)));return`var(${Nn(t,ie(l.join("-")))}${S(o)?`, ${o}`:""})`});return W(s.replace(_n,"0"),Pn)?`calc(${s})`:s}return r}else if(on(e))return e}function zo(e,i,t){Z(i,!1)&&e.push(`${i}:${t};`)}function St(e,i){return e?`${e}{${i}}`:""}function $n(e,i){if(e.indexOf("dt(")===-1)return e;function t(s,a){let l=[],d=0,u="",c=null,p=0;for(;d<=s.length;){let h=s[d];if((h==='"'||h==="'"||h==="`")&&s[d-1]!=="\\"&&(c=c===h?null:h),!c&&(h==="("&&p++,h===")"&&p--,(h===","||d===s.length)&&p===0)){let g=u.trim();g.startsWith("dt(")?l.push($n(g,a)):l.push(n(g)),u="",d++;continue}h!==void 0&&(u+=h),d++}return l}function n(s){let a=s[0];if((a==='"'||a==="'"||a==="`")&&s[s.length-1]===a)return s.slice(1,-1);let l=Number(s);return isNaN(l)?s:l}let o=[],r=[];for(let s=0;s<e.length;s++)if(e[s]==="d"&&e.slice(s,s+3)==="dt(")r.push(s),s+=2;else if(e[s]===")"&&r.length>0){let a=r.pop();r.length===0&&o.push([a,s])}if(!o.length)return e;for(let s=o.length-1;s>=0;s--){let[a,l]=o[s],d=e.slice(a+3,l),u=t(d,i),c=i(...u);e=e.slice(0,a)+c+e.slice(l+1)}return e}var Ee=e=>{var i;let t=v.getTheme(),n=Te(t,e,void 0,"variable"),o=(i=n?.match(/--[\w-]+/g))==null?void 0:i[0],r=Te(t,e,void 0,"value");return{name:o,variable:n,value:r}},et=(...e)=>Te(v.getTheme(),...e),Te=(e={},i,t,n)=>{if(i){let{variable:o,options:r}=v.defaults||{},{prefix:s,transform:a}=e?.options||r||{},l=W(i,Dt)?i:`{${i}}`;return n==="value"||mt(n)&&a==="strict"?v.getTokenValue(i):In(l,void 0,s,[o.excludedKeyRegex],t)}return""};function wt(e,...i){if(e instanceof Array){let t=e.reduce((n,o,r)=>{var s;return n+o+((s=N(i[r],{dt:et}))!=null?s:"")},"");return $n(t,et)}return N(e,{dt:et})}function jo(e,i={}){let t=v.defaults.variable,{prefix:n=t.prefix,selector:o=t.selector,excludedKeyRegex:r=t.excludedKeyRegex}=i,s=[],a=[],l=[{node:e,path:n}];for(;l.length;){let{node:u,path:c}=l.pop();for(let p in u){let h=u[p],g=Fo(h),m=W(p,r)?ke(c):ke(c,ie(p));if(it(g))l.push({node:g,path:m});else{let y=Nn(m),w=In(g,m,n,[r]);zo(a,y,w);let k=m;n&&k.startsWith(n+"-")&&(k=k.slice(n.length+1)),s.push(k.replace(/-/g,"."))}}}let d=a.join("");return{value:a,tokens:s,declarations:d,css:St(o,d)}}var U={regex:{rules:{class:{pattern:/^\.([a-zA-Z][\w-]*)$/,resolve(e){return{type:"class",selector:e,matched:this.pattern.test(e.trim())}}},attr:{pattern:/^\[(.*)\]$/,resolve(e){return{type:"attr",selector:`:root${e},:host${e}`,matched:this.pattern.test(e.trim())}}},media:{pattern:/^@media (.*)$/,resolve(e){return{type:"media",selector:e,matched:this.pattern.test(e.trim())}}},system:{pattern:/^system$/,resolve(e){return{type:"system",selector:"@media (prefers-color-scheme: dark)",matched:this.pattern.test(e.trim())}}},custom:{resolve(e){return{type:"custom",selector:e,matched:!0}}}},resolve(e){let i=Object.keys(this.rules).filter(t=>t!=="custom").map(t=>this.rules[t]);return[e].flat().map(t=>{var n;return(n=i.map(o=>o.resolve(t)).find(o=>o.matched))!=null?n:this.rules.custom.resolve(t)})}},_toVariables(e,i){return jo(e,{prefix:i?.prefix})},getCommon({name:e="",theme:i={},params:t,set:n,defaults:o}){var r,s,a,l,d,u,c;let{preset:p,options:h}=i,g,m,y,w,k,O,Mt;if(S(p)&&h.transform!=="strict"){let{primitive:Ot,semantic:Lt,extend:At}=p,xt=Lt||{},{colorScheme:Ft}=xt,Rt=tt(xt,["colorScheme"]),Vt=At||{},{colorScheme:zt}=Vt,kt=tt(Vt,["colorScheme"]),Tt=Ft||{},{dark:jt}=Tt,Ht=tt(Tt,["dark"]),Wt=zt||{},{dark:Ut}=Wt,Gt=tt(Wt,["dark"]),qt=S(Ot)?this._toVariables({primitive:Ot},h):{},Qt=S(Rt)?this._toVariables({semantic:Rt},h):{},Kt=S(Ht)?this._toVariables({light:Ht},h):{},$e=S(jt)?this._toVariables({dark:jt},h):{},Be=S(kt)?this._toVariables({semantic:kt},h):{},De=S(Gt)?this._toVariables({light:Gt},h):{},Me=S(Ut)?this._toVariables({dark:Ut},h):{},[eo,no]=[(r=qt.declarations)!=null?r:"",qt.tokens],[oo,io]=[(s=Qt.declarations)!=null?s:"",Qt.tokens||[]],[ro,so]=[(a=Kt.declarations)!=null?a:"",Kt.tokens||[]],[ao,lo]=[(l=$e.declarations)!=null?l:"",$e.tokens||[]],[uo,co]=[(d=Be.declarations)!=null?d:"",Be.tokens||[]],[po,ho]=[(u=De.declarations)!=null?u:"",De.tokens||[]],[bo,fo]=[(c=Me.declarations)!=null?c:"",Me.tokens||[]];g=this.transformCSS(e,eo,"light","variable",h,n,o),m=no;let go=this.transformCSS(e,`${oo}${ro}`,"light","variable",h,n,o),mo=this.transformCSS(e,`${ao}`,"dark","variable",h,n,o);y=`${go}${mo}`,w=[...new Set([...io,...so,...lo])];let yo=this.transformCSS(e,`${uo}${po}color-scheme:light`,"light","variable",h,n,o),vo=this.transformCSS(e,`${bo}color-scheme:dark`,"dark","variable",h,n,o);k=`${yo}${vo}`,O=[...new Set([...co,...ho,...fo])],Mt=N(p.css,{dt:et})}return{primitive:{css:g,tokens:m},semantic:{css:y,tokens:w},global:{css:k,tokens:O},style:Mt}},getPreset({name:e="",preset:i={},options:t,params:n,set:o,defaults:r,selector:s}){var a,l,d;let u,c,p;if(S(i)&&t.transform!=="strict"){let h=e.replace("-directive",""),g=i,{colorScheme:m,extend:y,css:w}=g,k=tt(g,["colorScheme","extend","css"]),O=y||{},{colorScheme:Mt}=O,Ot=tt(O,["colorScheme"]),Lt=m||{},{dark:At}=Lt,xt=tt(Lt,["dark"]),Ft=Mt||{},{dark:Rt}=Ft,Vt=tt(Ft,["dark"]),zt=S(k)?this._toVariables({[h]:G(G({},k),Ot)},t):{},kt=S(xt)?this._toVariables({[h]:G(G({},xt),Vt)},t):{},Tt=S(At)?this._toVariables({[h]:G(G({},At),Rt)},t):{},[jt,Ht]=[(a=zt.declarations)!=null?a:"",zt.tokens||[]],[Wt,Ut]=[(l=kt.declarations)!=null?l:"",kt.tokens||[]],[Gt,qt]=[(d=Tt.declarations)!=null?d:"",Tt.tokens||[]],Qt=this.transformCSS(h,`${jt}${Wt}`,"light","variable",t,o,r,s),Kt=this.transformCSS(h,Gt,"dark","variable",t,o,r,s);u=`${Qt}${Kt}`,c=[...new Set([...Ht,...Ut,...qt])],p=N(w,{dt:et})}return{css:u,tokens:c,style:p}},getPresetC({name:e="",theme:i={},params:t,set:n,defaults:o}){var r;let{preset:s,options:a}=i,l=(r=s?.components)==null?void 0:r[e];return this.getPreset({name:e,preset:l,options:a,params:t,set:n,defaults:o})},getPresetD({name:e="",theme:i={},params:t,set:n,defaults:o}){var r,s;let a=e.replace("-directive",""),{preset:l,options:d}=i,u=((r=l?.components)==null?void 0:r[a])||((s=l?.directives)==null?void 0:s[a]);return this.getPreset({name:a,preset:u,options:d,params:t,set:n,defaults:o})},applyDarkColorScheme(e){return!(e.darkModeSelector==="none"||e.darkModeSelector===!1)},getColorSchemeOption(e,i){var t;return this.applyDarkColorScheme(e)?this.regex.resolve(e.darkModeSelector===!0?i.options.darkModeSelector:(t=e.darkModeSelector)!=null?t:i.options.darkModeSelector):[]},getLayerOrder(e,i={},t,n){let{cssLayer:o}=i;return o?`@layer ${N(o.order||o.name||"primeui",t)}`:""},getCommonStyleSheet({name:e="",theme:i={},params:t,props:n={},set:o,defaults:r}){let s=this.getCommon({name:e,theme:i,params:t,set:o,defaults:r}),a=Object.entries(n).reduce((l,[d,u])=>l.push(`${d}="${u}"`)&&l,[]).join(" ");return Object.entries(s||{}).reduce((l,[d,u])=>{if(it(u)&&Object.hasOwn(u,"css")){let c=ut(u.css),p=`${d}-variables`;l.push(`<style type="text/css" data-primevue-style-id="${p}" ${a}>${c}</style>`)}return l},[]).join("")},getStyleSheet({name:e="",theme:i={},params:t,props:n={},set:o,defaults:r}){var s;let a={name:e,theme:i,params:t,set:o,defaults:r},l=(s=e.includes("-directive")?this.getPresetD(a):this.getPresetC(a))==null?void 0:s.css,d=Object.entries(n).reduce((u,[c,p])=>u.push(`${c}="${p}"`)&&u,[]).join(" ");return l?`<style type="text/css" data-primevue-style-id="${e}-variables" ${d}>${ut(l)}</style>`:""},createTokens(e={},i,t="",n="",o={}){let r=function(a,l={},d=[]){if(d.includes(this.path))return console.warn(`Circular reference detected at ${this.path}`),{colorScheme:a,path:this.path,paths:l,value:void 0};d.push(this.path),l.name=this.path,l.binding||(l.binding={});let u=this.value;if(typeof this.value=="string"&&Dt.test(this.value)){let c=this.value.trim().replace(Dt,p=>{var h;let g=p.slice(1,-1),m=this.tokens[g];if(!m)return console.warn(`Token not found for path: ${g}`),"__UNRESOLVED__";let y=m.computed(a,l,d);return Array.isArray(y)&&y.length===2?`light-dark(${y[0].value},${y[1].value})`:(h=y?.value)!=null?h:"__UNRESOLVED__"});u=Pn.test(c.replace(_n,"0"))?`calc(${c})`:c}return mt(l.binding)&&delete l.binding,d.pop(),{colorScheme:a,path:this.path,paths:l,value:u.includes("__UNRESOLVED__")?void 0:u}},s=(a,l,d)=>{Object.entries(a).forEach(([u,c])=>{let p=W(u,i.variable.excludedKeyRegex)?l:l?`${l}.${kn(u)}`:kn(u),h=d?`${d}.${u}`:u;it(c)?s(c,p,h):(o[p]||(o[p]={paths:[],computed:(g,m={},y=[])=>{if(o[p].paths.length===1)return o[p].paths[0].computed(o[p].paths[0].scheme,m.binding,y);if(g&&g!=="none")for(let w=0;w<o[p].paths.length;w++){let k=o[p].paths[w];if(k.scheme===g)return k.computed(g,m.binding,y)}return o[p].paths.map(w=>w.computed(w.scheme,m[w.scheme],y))}}),o[p].paths.push({path:h,value:c,scheme:h.includes("colorScheme.light")?"light":h.includes("colorScheme.dark")?"dark":"none",computed:r,tokens:o}))})};return s(e,t,n),o},getTokenValue(e,i,t){var n;let o=(a=>a.split(".").filter(l=>!W(l.toLowerCase(),t.variable.excludedKeyRegex)).join("."))(i),r=i.includes("colorScheme.light")?"light":i.includes("colorScheme.dark")?"dark":void 0,s=[(n=e[o])==null?void 0:n.computed(r)].flat().filter(a=>a);return s.length===1?s[0].value:s.reduce((a={},l)=>{let d=l,{colorScheme:u}=d,c=tt(d,["colorScheme"]);return a[u]=c,a},void 0)},getSelectorRule(e,i,t,n){return t==="class"||t==="attr"?St(S(i)?`${e}${i},${e} ${i}`:e,n):St(e,St(i??":root,:host",n))},transformCSS(e,i,t,n,o={},r,s,a){if(S(i)){let{cssLayer:l}=o;if(n!=="style"){let d=this.getColorSchemeOption(o,s);i=t==="dark"?d.reduce((u,{type:c,selector:p})=>(S(p)&&(u+=p.includes("[CSS]")?p.replace("[CSS]",i):this.getSelectorRule(p,a,c,i)),u),""):St(a??":root,:host",i)}if(l){let d={name:"primeui",order:"primeui"};it(l)&&(d.name=N(l.name,{name:e,type:n})),S(d.name)&&(i=St(`@layer ${d.name}`,i),r?.layerNames(d.name))}return i}return""}},v={defaults:{variable:{prefix:"p",selector:":root,:host",excludedKeyRegex:/^(primitive|semantic|components|directives|variables|colorscheme|light|dark|common|root|states|extend|css)$/gi},options:{prefix:"p",darkModeSelector:"system",cssLayer:!1}},_theme:void 0,_layerNames:new Set,_loadedStyleNames:new Set,_loadingStyles:new Set,_tokens:{},update(e={}){let{theme:i}=e;i&&(this._theme=xe(G({},i),{options:G(G({},this.defaults.options),i.options)}),this._tokens=U.createTokens(this.preset,this.defaults),this.clearLoadedStyleNames())},get theme(){return this._theme},get preset(){var e;return((e=this.theme)==null?void 0:e.preset)||{}},get options(){var e;return((e=this.theme)==null?void 0:e.options)||{}},get tokens(){return this._tokens},getTheme(){return this.theme},setTheme(e){this.update({theme:e}),L.emit("theme:change",e)},getPreset(){return this.preset},setPreset(e){this._theme=xe(G({},this.theme),{preset:e}),this._tokens=U.createTokens(e,this.defaults),this.clearLoadedStyleNames(),L.emit("preset:change",e),L.emit("theme:change",this.theme)},getOptions(){return this.options},setOptions(e){this._theme=xe(G({},this.theme),{options:e}),this.clearLoadedStyleNames(),L.emit("options:change",e),L.emit("theme:change",this.theme)},getLayerNames(){return[...this._layerNames]},setLayerNames(e){this._layerNames.add(e)},getLoadedStyleNames(){return this._loadedStyleNames},isStyleNameLoaded(e){return this._loadedStyleNames.has(e)},setLoadedStyleName(e){this._loadedStyleNames.add(e)},deleteLoadedStyleName(e){this._loadedStyleNames.delete(e)},clearLoadedStyleNames(){this._loadedStyleNames.clear()},getTokenValue(e){return U.getTokenValue(this.tokens,e,this.defaults)},getCommon(e="",i){return U.getCommon({name:e,theme:this.theme,params:i,defaults:this.defaults,set:{layerNames:this.setLayerNames.bind(this)}})},getComponent(e="",i){let t={name:e,theme:this.theme,params:i,defaults:this.defaults,set:{layerNames:this.setLayerNames.bind(this)}};return U.getPresetC(t)},getDirective(e="",i){let t={name:e,theme:this.theme,params:i,defaults:this.defaults,set:{layerNames:this.setLayerNames.bind(this)}};return U.getPresetD(t)},getCustomPreset(e="",i,t,n){let o={name:e,preset:i,options:this.options,selector:t,params:n,defaults:this.defaults,set:{layerNames:this.setLayerNames.bind(this)}};return U.getPreset(o)},getLayerOrderCSS(e=""){return U.getLayerOrder(e,this.options,{names:this.getLayerNames()},this.defaults)},transformCSS(e="",i,t="style",n){return U.transformCSS(e,i,n,t,this.options,{layerNames:this.setLayerNames.bind(this)},this.defaults)},getCommonStyleSheet(e="",i,t={}){return U.getCommonStyleSheet({name:e,theme:this.theme,params:i,props:t,defaults:this.defaults,set:{layerNames:this.setLayerNames.bind(this)}})},getStyleSheet(e,i,t={}){return U.getStyleSheet({name:e,theme:this.theme,params:i,props:t,defaults:this.defaults,set:{layerNames:this.setLayerNames.bind(this)}})},onStyleMounted(e){this._loadingStyles.add(e)},onStyleUpdated(e){this._loadingStyles.add(e)},onStyleLoaded(e,{name:i}){this._loadingStyles.size&&(this._loadingStyles.delete(i),L.emit(`theme:${i}:load`,e),!this._loadingStyles.size&&L.emit("theme:load"))}};var Bn=`
    *,
    ::before,
    ::after {
        box-sizing: border-box;
    }

    .p-collapsible-enter-active {
        animation: p-animate-collapsible-expand 0.2s ease-out;
        overflow: hidden;
    }

    .p-collapsible-leave-active {
        animation: p-animate-collapsible-collapse 0.2s ease-out;
        overflow: hidden;
    }

    @keyframes p-animate-collapsible-expand {
        from {
            grid-template-rows: 0fr;
        }
        to {
            grid-template-rows: 1fr;
        }
    }

    @keyframes p-animate-collapsible-collapse {
        from {
            grid-template-rows: 1fr;
        }
        to {
            grid-template-rows: 0fr;
        }
    }

    .p-disabled,
    .p-disabled * {
        cursor: default;
        pointer-events: none;
        user-select: none;
    }

    .p-disabled,
    .p-component:disabled {
        opacity: dt('disabled.opacity');
    }

    .pi {
        font-size: dt('icon.size');
    }

    .p-icon {
        width: dt('icon.size');
        height: dt('icon.size');
    }

    .p-overlay-mask {
        background: var(--px-mask-background, dt('mask.background'));
        color: dt('mask.color');
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
    }

    .p-overlay-mask-enter-active {
        animation: p-animate-overlay-mask-enter dt('mask.transition.duration') forwards;
    }

    .p-overlay-mask-leave-active {
        animation: p-animate-overlay-mask-leave dt('mask.transition.duration') forwards;
    }

    @keyframes p-animate-overlay-mask-enter {
        from {
            background: transparent;
        }
        to {
            background: var(--px-mask-background, dt('mask.background'));
        }
    }
    @keyframes p-animate-overlay-mask-leave {
        from {
            background: var(--px-mask-background, dt('mask.background'));
        }
        to {
            background: transparent;
        }
    }

    .p-anchored-overlay-enter-active {
        animation: p-animate-anchored-overlay-enter 300ms cubic-bezier(.19,1,.22,1);
    }

    .p-anchored-overlay-leave-active {
        animation: p-animate-anchored-overlay-leave 300ms cubic-bezier(.19,1,.22,1);
    }

    @keyframes p-animate-anchored-overlay-enter {
        from {
            opacity: 0;
            transform: scale(0.93);
        }
    }

    @keyframes p-animate-anchored-overlay-leave {
        to {
            opacity: 0;
            transform: scale(0.93);
        }
    }
`;var Ho=0,Dn=(()=>{class e{document=f(nt);use(t,n={}){let o=!1,r=t,s=null,{immediate:a=!0,manual:l=!1,name:d=`style_${++Ho}`,id:u=void 0,media:c=void 0,nonce:p=void 0,first:h=!1,props:g={}}=n;if(this.document){if(s=this.document.querySelector(`style[data-primeng-style-id="${d}"]`)||u&&this.document.getElementById(u)||this.document.createElement("style"),s){if(!s.isConnected){r=t;let m=this.document.head;yn(s,"nonce",p),h&&m.firstChild?m.insertBefore(s,m.firstChild):m.appendChild(s),re(s,{type:"text/css",media:c,nonce:p,"data-primeng-style-id":d})}s.textContent!==r&&(s.textContent=r)}return{id:u,name:d,el:s,css:r}}}static \u0275fac=function(n){return new(n||e)};static \u0275prov=T({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})();var Ct={_loadedStyleNames:new Set,getLoadedStyleNames(){return this._loadedStyleNames},isStyleNameLoaded(e){return this._loadedStyleNames.has(e)},setLoadedStyleName(e){this._loadedStyleNames.add(e)},deleteLoadedStyleName(e){this._loadedStyleNames.delete(e)},clearLoadedStyleNames(){this._loadedStyleNames.clear()}},Wo=`
.p-hidden-accessible {
    border: 0;
    clip: rect(0 0 0 0);
    height: 1px;
    margin: -1px;
    overflow: hidden;
    padding: 0;
    position: absolute;
    width: 1px;
}

.p-hidden-accessible input,
.p-hidden-accessible select {
    transform: scale(0);
}

.p-overflow-hidden {
    overflow: hidden;
    padding-right: dt('scrollbar.width');
}
`,I=(()=>{class e{name="base";useStyle=f(Dn);css=void 0;style=void 0;classes={};inlineStyles={};load=(t,n={},o=r=>r)=>{let r=o(wt`${N(t,{dt:et})}`);return r?this.useStyle.use(ut(r),b({name:this.name},n)):{}};loadCSS=(t={})=>this.load(this.css,t);loadStyle=(t={},n="")=>this.load(this.style,t,(o="")=>v.transformCSS(t.name||this.name,`${o}${wt`${n}`}`));loadBaseCSS=(t={})=>this.load(Wo,t);loadBaseStyle=(t={},n="")=>this.load(Bn,t,(o="")=>v.transformCSS(t.name||this.name,`${o}${wt`${n}`}`));getCommonTheme=t=>v.getCommon(this.name,t);getComponentTheme=t=>v.getComponent(this.name,t);getPresetTheme=(t,n,o)=>v.getCustomPreset(this.name,t,n,o);getLayerOrderThemeCSS=()=>v.getLayerOrderCSS(this.name);getStyleSheet=(t="",n={})=>{if(this.css){let o=N(this.css,{dt:et}),r=ut(wt`${o}${t}`),s=Object.entries(n).reduce((a,[l,d])=>a.push(`${l}="${d}"`)&&a,[]).join(" ");return`<style type="text/css" data-primeng-style-id="${this.name}" ${s}>${r}</style>`}return""};getCommonThemeStyleSheet=(t,n={})=>v.getCommonStyleSheet(this.name,t,n);getThemeStyleSheet=(t,n={})=>{let o=[v.getStyleSheet(this.name,t,n)];if(this.style){let r=this.name==="base"?"global-style":`${this.name}-style`,s=wt`${N(this.style,{dt:et})}`,a=ut(v.transformCSS(r,s)),l=Object.entries(n).reduce((d,[u,c])=>d.push(`${u}="${c}"`)&&d,[]).join(" ");o.push(`<style type="text/css" data-primeng-style-id="${r}" ${l}>${a}</style>`)}return o.join("")};static \u0275fac=function(n){return new(n||e)};static \u0275prov=T({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})();var Uo=(()=>{class e{theme=P(void 0);csp=P({nonce:void 0});isThemeChanged=!1;document=f(nt);baseStyle=f(I);constructor(){F(()=>{L.on("theme:change",t=>{Ve(()=>{this.isThemeChanged=!0,this.theme.set(t)})})}),F(()=>{let t=this.theme();this.document&&t&&(this.isThemeChanged||this.onThemeChange(t),this.isThemeChanged=!1)})}ngOnDestroy(){v.clearLoadedStyleNames(),L.clear()}onThemeChange(t){v.setTheme(t),this.document&&this.loadCommonTheme()}loadCommonTheme(){if(this.theme()!=="none"&&!v.isStyleNameLoaded("common")){let{primitive:t,semantic:n,global:o,style:r}=this.baseStyle.getCommonTheme?.()||{},s={nonce:this.csp?.()?.nonce};this.baseStyle.load(t?.css,b({name:"primitive-variables"},s)),this.baseStyle.load(n?.css,b({name:"semantic-variables"},s)),this.baseStyle.load(o?.css,b({name:"global-variables"},s)),this.baseStyle.loadBaseStyle(b({name:"global-style"},s),r),v.setLoadedStyleName("common")}}setThemeConfig(t){let{theme:n,csp:o}=t||{};n&&this.theme.set(n),o&&this.csp.set(o)}static \u0275fac=function(n){return new(n||e)};static \u0275prov=T({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})(),Pe=(()=>{class e extends Uo{ripple=P(!1);platformId=f(ht);inputStyle=P(null);inputVariant=P(null);overlayAppendTo=P("self");overlayOptions={};csp=P({nonce:void 0});unstyled=P(void 0);pt=P(void 0);ptOptions=P(void 0);filterMatchModeOptions={text:[E.STARTS_WITH,E.CONTAINS,E.NOT_CONTAINS,E.ENDS_WITH,E.EQUALS,E.NOT_EQUALS],numeric:[E.EQUALS,E.NOT_EQUALS,E.LESS_THAN,E.LESS_THAN_OR_EQUAL_TO,E.GREATER_THAN,E.GREATER_THAN_OR_EQUAL_TO],date:[E.DATE_IS,E.DATE_IS_NOT,E.DATE_BEFORE,E.DATE_AFTER]};translation={startsWith:"Starts with",contains:"Contains",notContains:"Not contains",endsWith:"Ends with",equals:"Equals",notEquals:"Not equals",noFilter:"No Filter",lt:"Less than",lte:"Less than or equal to",gt:"Greater than",gte:"Greater than or equal to",is:"Is",isNot:"Is not",before:"Before",after:"After",dateIs:"Date is",dateIsNot:"Date is not",dateBefore:"Date is before",dateAfter:"Date is after",clear:"Clear",apply:"Apply",matchAll:"Match All",matchAny:"Match Any",addRule:"Add Rule",removeRule:"Remove Rule",accept:"Yes",reject:"No",choose:"Choose",completed:"Completed",upload:"Upload",cancel:"Cancel",pending:"Pending",fileSizeTypes:["B","KB","MB","GB","TB","PB","EB","ZB","YB"],dayNames:["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],dayNamesShort:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],dayNamesMin:["Su","Mo","Tu","We","Th","Fr","Sa"],monthNames:["January","February","March","April","May","June","July","August","September","October","November","December"],monthNamesShort:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],chooseYear:"Choose Year",chooseMonth:"Choose Month",chooseDate:"Choose Date",prevDecade:"Previous Decade",nextDecade:"Next Decade",prevYear:"Previous Year",nextYear:"Next Year",prevMonth:"Previous Month",nextMonth:"Next Month",prevHour:"Previous Hour",nextHour:"Next Hour",prevMinute:"Previous Minute",nextMinute:"Next Minute",prevSecond:"Previous Second",nextSecond:"Next Second",am:"am",pm:"pm",dateFormat:"mm/dd/yy",firstDayOfWeek:0,today:"Today",weekHeader:"Wk",weak:"Weak",medium:"Medium",strong:"Strong",passwordPrompt:"Enter a password",emptyMessage:"No results found",searchMessage:"Search results are available",selectionMessage:"{0} items selected",emptySelectionMessage:"No selected item",emptySearchMessage:"No results found",emptyFilterMessage:"No results found",fileChosenMessage:"Files",noFileChosenMessage:"No file chosen",aria:{trueLabel:"True",falseLabel:"False",nullLabel:"Not Selected",star:"1 star",stars:"{star} stars",selectAll:"All items selected",unselectAll:"All items unselected",close:"Close",previous:"Previous",next:"Next",navigation:"Navigation",scrollTop:"Scroll Top",moveTop:"Move Top",moveUp:"Move Up",moveDown:"Move Down",moveBottom:"Move Bottom",moveToTarget:"Move to Target",moveToSource:"Move to Source",moveAllToTarget:"Move All to Target",moveAllToSource:"Move All to Source",pageLabel:"{page}",firstPageLabel:"First Page",lastPageLabel:"Last Page",nextPageLabel:"Next Page",prevPageLabel:"Previous Page",rowsPerPageLabel:"Rows per page",previousPageLabel:"Previous Page",jumpToPageDropdownLabel:"Jump to Page Dropdown",jumpToPageInputLabel:"Jump to Page Input",selectRow:"Row Selected",unselectRow:"Row Unselected",expandRow:"Row Expanded",collapseRow:"Row Collapsed",showFilterMenu:"Show Filter Menu",hideFilterMenu:"Hide Filter Menu",filterOperator:"Filter Operator",filterConstraint:"Filter Constraint",editRow:"Row Edit",saveEdit:"Save Edit",cancelEdit:"Cancel Edit",listView:"List View",gridView:"Grid View",slide:"Slide",slideNumber:"{slideNumber}",zoomImage:"Zoom Image",zoomIn:"Zoom In",zoomOut:"Zoom Out",rotateRight:"Rotate Right",rotateLeft:"Rotate Left",listLabel:"Option List",selectColor:"Select a color",removeLabel:"Remove",browseFiles:"Browse Files",maximizeLabel:"Maximize",minimizeLabel:"Minimize"}};zIndex={modal:1100,overlay:1e3,menu:1e3,tooltip:1100};translationSource=new Le;translationObserver=this.translationSource.asObservable();getTranslation(t){return this.translation[t]}setTranslation(t){this.translation=b(b({},this.translation),t),this.translationSource.next(this.translation)}setConfig(t){let{csp:n,ripple:o,inputStyle:r,inputVariant:s,theme:a,overlayOptions:l,translation:d,filterMatchModeOptions:u,overlayAppendTo:c,zIndex:p,ptOptions:h,pt:g,unstyled:m}=t||{};n&&this.csp.set(n),c&&this.overlayAppendTo.set(c),o&&this.ripple.set(o),r&&this.inputStyle.set(r),s&&this.inputVariant.set(s),l&&(this.overlayOptions=l),d&&this.setTranslation(d),u&&(this.filterMatchModeOptions=u),p&&(this.zIndex=p),g&&this.pt.set(g),h&&this.ptOptions.set(h),m&&this.unstyled.set(m),a&&this.setThemeConfig({theme:a,csp:n})}static \u0275fac=(()=>{let t;return function(o){return(t||(t=C(e)))(o||e)}})();static \u0275prov=T({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})(),Go=new Q("PRIME_NG_CONFIG");function Er(...e){let i=e?.map(n=>({provide:Go,useValue:n,multi:!1})),t=je(()=>{let n=f(Pe);e?.forEach(o=>n.setConfig(o))});return Ae([...i,t])}var Mn=(()=>{class e extends I{name="common";static \u0275fac=(()=>{let t;return function(o){return(t||(t=C(e)))(o||e)}})();static \u0275prov=T({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})(),ct=new Q("PARENT_INSTANCE"),V=(()=>{class e{document=f(nt);platformId=f(ht);el=f(pt);injector=f(Fe);cd=f(Ke);renderer=f(Jt);config=f(Pe);$parentInstance=f(ct,{optional:!0,skipSelf:!0})??void 0;baseComponentStyle=f(Mn);baseStyle=f(I);scopedStyleEl;parent=this.$params.parent;cn=st;_themeScopedListener;themeChangeListenerMap=new Map;dt=_();unstyled=_();pt=_();ptOptions=_();$attrSelector=Bt("pc");get $name(){return this.componentName||"UnknownComponent"}get $hostName(){return this.hostName}get $el(){return this.el?.nativeElement}directivePT=P(void 0);directiveUnstyled=P(void 0);$unstyled=ot(()=>this.unstyled()??this.directiveUnstyled()??this.config?.unstyled()??!1);$pt=ot(()=>N(this.pt()||this.directivePT(),this.$params));get $globalPT(){return this._getPT(this.config?.pt(),void 0,t=>N(t,this.$params))}get $defaultPT(){return this._getPT(this.config?.pt(),void 0,t=>this._getOptionValue(t,this.$hostName||this.$name,this.$params)||N(t,this.$params))}get $style(){return b(b({theme:void 0,css:void 0,classes:void 0,inlineStyles:void 0},(this._getHostInstance(this)||{}).$style),this._componentStyle)}get $styleOptions(){return{nonce:this.config?.csp().nonce}}get $params(){let t=this._getHostInstance(this)||this.$parentInstance;return{instance:this,parent:{instance:t}}}onInit(){}onChanges(t){}onDoCheck(){}onAfterContentInit(){}onAfterContentChecked(){}onAfterViewInit(){}onAfterViewChecked(){}onDestroy(){}constructor(){F(t=>{this.document&&!fe(this.platformId)&&(this.dt()?(this._loadScopedThemeStyles(this.dt()),this._themeScopedListener=()=>this._loadScopedThemeStyles(this.dt()),this._themeChangeListener("_themeScopedListener",this._themeScopedListener)):this._unloadScopedThemeStyles()),t(()=>{this._offThemeChangeListener("_themeScopedListener")})}),F(t=>{this.document&&!fe(this.platformId)&&(this.$unstyled()||(this._loadCoreStyles(),this._themeChangeListener("_loadCoreStyles",this._loadCoreStyles))),t(()=>{this._offThemeChangeListener("_loadCoreStyles")})}),this._hook("onBeforeInit")}ngOnInit(){this._loadCoreStyles(),this._loadStyles(),this.onInit(),this._hook("onInit")}ngOnChanges(t){this.onChanges(t),this._hook("onChanges",t)}ngDoCheck(){this.onDoCheck(),this._hook("onDoCheck")}ngAfterContentInit(){this.onAfterContentInit(),this._hook("onAfterContentInit")}ngAfterContentChecked(){this.onAfterContentChecked(),this._hook("onAfterContentChecked")}ngAfterViewInit(){this.$el?.setAttribute(this.$attrSelector,""),this.onAfterViewInit(),this._hook("onAfterViewInit")}ngAfterViewChecked(){this.onAfterViewChecked(),this._hook("onAfterViewChecked")}ngOnDestroy(){this._removeThemeListeners(),this._unloadScopedThemeStyles(),this.onDestroy(),this._hook("onDestroy")}_mergeProps(t,...n){return tn(t)?t(...n):Ce(...n)}_getHostInstance(t){return t?this.$hostName?this.$name===this.$hostName?t:this._getHostInstance(t.$parentInstance):t.$parentInstance:void 0}_getPropValue(t){return this[t]||this._getHostInstance(this)?.[t]}_getOptionValue(t,n="",o={}){return ge(t,n,o)}_hook(t,...n){if(!this.$hostName){let o=this._usePT(this._getPT(this.$pt(),this.$name),this._getOptionValue,`hooks.${t}`),r=this._useDefaultPT(this._getOptionValue,`hooks.${t}`);o?.(...n),r?.(...n)}}_load(){Ct.isStyleNameLoaded("base")||(this.baseStyle.loadBaseCSS(this.$styleOptions),this._loadGlobalStyles(),Ct.setLoadedStyleName("base")),this._loadThemeStyles()}_loadStyles(){this._load(),this._themeChangeListener("_load",()=>this._load())}_loadGlobalStyles(){let t=this._useGlobalPT(this._getOptionValue,"global.css",this.$params);S(t)&&this.baseStyle.load(t,b({name:"global"},this.$styleOptions))}_loadCoreStyles(){!Ct.isStyleNameLoaded(this.$style?.name)&&this.$style?.name&&(this.baseComponentStyle.loadCSS(this.$styleOptions),this.$style.loadCSS(this.$styleOptions),Ct.setLoadedStyleName(this.$style.name))}_loadThemeStyles(){if(!(this.$unstyled()||this.config?.theme()==="none")){if(!v.isStyleNameLoaded("common")){let{primitive:t,semantic:n,global:o,style:r}=this.$style?.getCommonTheme?.()||{};this.baseStyle.load(t?.css,b({name:"primitive-variables"},this.$styleOptions)),this.baseStyle.load(n?.css,b({name:"semantic-variables"},this.$styleOptions)),this.baseStyle.load(o?.css,b({name:"global-variables"},this.$styleOptions)),this.baseStyle.loadBaseStyle(b({name:"global-style"},this.$styleOptions),r),v.setLoadedStyleName("common")}if(!v.isStyleNameLoaded(this.$style?.name)&&this.$style?.name){let{css:t,style:n}=this.$style?.getComponentTheme?.()||{};this.$style?.load(t,b({name:`${this.$style?.name}-variables`},this.$styleOptions)),this.$style?.loadStyle(b({name:`${this.$style?.name}-style`},this.$styleOptions),n),v.setLoadedStyleName(this.$style?.name)}if(!v.isStyleNameLoaded("layer-order")){let t=this.$style?.getLayerOrderThemeCSS?.();this.baseStyle.load(t,b({name:"layer-order",first:!0},this.$styleOptions)),v.setLoadedStyleName("layer-order")}}}_loadScopedThemeStyles(t){let{css:n}=this.$style?.getPresetTheme?.(t,`[${this.$attrSelector}]`)||{},o=this.$style?.load(n,b({name:`${this.$attrSelector}-${this.$style?.name}`},this.$styleOptions));this.scopedStyleEl=o?.el}_unloadScopedThemeStyles(){this.scopedStyleEl?.remove()}_themeChangeListener(t,n=()=>{}){this._offThemeChangeListener(t),Ct.clearLoadedStyleNames();let o=n.bind(this);this.themeChangeListenerMap.set(t,o),L.on("theme:change",o)}_removeThemeListeners(){this._offThemeChangeListener("_themeScopedListener"),this._offThemeChangeListener("_loadCoreStyles"),this._offThemeChangeListener("_load")}_offThemeChangeListener(t){this.themeChangeListenerMap.has(t)&&(L.off("theme:change",this.themeChangeListenerMap.get(t)),this.themeChangeListenerMap.delete(t))}_getPTValue(t={},n="",o={},r=!0){let s=/./g.test(n)&&!!o[n.split(".")[0]],{mergeSections:a=!0,mergeProps:l=!1}=this._getPropValue("ptOptions")?.()||this.config?.ptOptions?.()||{},d=r?s?this._useGlobalPT(this._getPTClassValue,n,o):this._useDefaultPT(this._getPTClassValue,n,o):void 0,u=s?void 0:this._usePT(this._getPT(t,this.$hostName||this.$name),this._getPTClassValue,n,Yt(b({},o),{global:d||{}})),c=this._getPTDatasets(n);return a||!a&&u?l?this._mergeProps(l,d,u,c):b(b(b({},d),u),c):b(b({},u),c)}_getPTDatasets(t=""){let n="data-pc-",o=t==="root"&&S(this.$pt()?.["data-pc-section"]);return t!=="transition"&&Yt(b({},t==="root"&&Yt(b({[`${n}name`]:yt(o?this.$pt()?.["data-pc-section"]:this.$name)},o&&{[`${n}extend`]:yt(this.$name)}),{[`${this.$attrSelector}`]:""})),{[`${n}section`]:yt(t.includes(".")?t.split(".").at(-1)??"":t)})}_getPTClassValue(t,n,o){let r=this._getOptionValue(t,n,o);return Z(r)||me(r)?{class:r}:r}_getPT(t,n="",o){let r=(s,a=!1)=>{let l=o?o(s):s,d=yt(n),u=yt(this.$hostName||this.$name);return(a?d!==u?l?.[d]:void 0:l?.[d])??l};return t?.hasOwnProperty("_usept")?{_usept:t._usept,originalValue:r(t.originalValue),value:r(t.value)}:r(t,!0)}_usePT(t,n,o,r){let s=a=>n?.call(this,a,o,r);if(t?.hasOwnProperty("_usept")){let{mergeSections:a=!0,mergeProps:l=!1}=t._usept||this.config?.ptOptions()||{},d=s(t.originalValue),u=s(t.value);return d===void 0&&u===void 0?void 0:Z(u)?u:Z(d)?d:a||!a&&u?l?this._mergeProps(l,d,u):b(b({},d),u):u}return s(t)}_useGlobalPT(t,n,o){return this._usePT(this.$globalPT,t,n,o)}_useDefaultPT(t,n,o){return this._usePT(this.$defaultPT,t,n,o)}ptm(t="",n={}){return this._getPTValue(this.$pt(),t,b(b({},this.$params),n))}ptms(t,n={}){return t.reduce((o,r)=>(o=Ce(o,this.ptm(r,n))||{},o),{})}ptmo(t={},n="",o={}){return this._getPTValue(t,n,b({instance:this},o),!1)}cx(t,n={}){return this.$unstyled()?void 0:st(this._getOptionValue(this.$style.classes,t,b(b({},this.$params),n)))}sx(t="",n=!0,o={}){if(n){let r=this._getOptionValue(this.$style.inlineStyles,t,b(b({},this.$params),o)),s=this._getOptionValue(this.baseComponentStyle.inlineStyles,t,b(b({},this.$params),o));return b(b({},s),r)}}static \u0275fac=function(n){return new(n||e)};static \u0275dir=Y({type:e,inputs:{dt:[1,"dt"],unstyled:[1,"unstyled"],pt:[1,"pt"],ptOptions:[1,"ptOptions"]},features:[R([Mn,I]),ze]})}return e})();var _e=(()=>{class e{static zindex=1e3;static calculatedScrollbarWidth=null;static calculatedScrollbarHeight=null;static browser;static addClass(t,n){t&&n&&(t.classList?t.classList.add(n):t.className+=" "+n)}static addMultipleClasses(t,n){if(t&&n)if(t.classList){let o=n.trim().split(" ");for(let r=0;r<o.length;r++)t.classList.add(o[r])}else{let o=n.split(" ");for(let r=0;r<o.length;r++)t.className+=" "+o[r]}}static removeClass(t,n){t&&n&&(t.classList?t.classList.remove(n):t.className=t.className.replace(new RegExp("(^|\\b)"+n.split(" ").join("|")+"(\\b|$)","gi")," "))}static removeMultipleClasses(t,n){t&&n&&[n].flat().filter(Boolean).forEach(o=>o.split(" ").forEach(r=>this.removeClass(t,r)))}static hasClass(t,n){return t&&n?t.classList?t.classList.contains(n):new RegExp("(^| )"+n+"( |$)","gi").test(t.className):!1}static siblings(t){return Array.prototype.filter.call(t.parentNode.children,function(n){return n!==t})}static find(t,n){return Array.from(t.querySelectorAll(n))}static findSingle(t,n){return this.isElement(t)?t.querySelector(n):null}static index(t){let n=t.parentNode.childNodes,o=0;for(var r=0;r<n.length;r++){if(n[r]==t)return o;n[r].nodeType==1&&o++}return-1}static indexWithinGroup(t,n){let o=t.parentNode?t.parentNode.childNodes:[],r=0;for(var s=0;s<o.length;s++){if(o[s]==t)return r;o[s].attributes&&o[s].attributes[n]&&o[s].nodeType==1&&r++}return-1}static appendOverlay(t,n,o="self"){o!=="self"&&t&&n&&this.appendChild(t,n)}static alignOverlay(t,n,o="self",r=!0){t&&n&&(r&&(t.style.minWidth=`${e.getOuterWidth(n)}px`),o==="self"?this.relativePosition(t,n):this.absolutePosition(t,n))}static relativePosition(t,n,o=!0){let r=O=>{if(O)return getComputedStyle(O).getPropertyValue("position")==="relative"?O:r(O.parentElement)},s=t.offsetParent?{width:t.offsetWidth,height:t.offsetHeight}:this.getHiddenElementDimensions(t),a=n.offsetHeight,l=n.getBoundingClientRect(),d=this.getWindowScrollTop(),u=this.getWindowScrollLeft(),c=this.getViewport(),h=r(t)?.getBoundingClientRect()||{top:-1*d,left:-1*u},g,m,y="top";l.top+a+s.height>c.height?(g=l.top-h.top-s.height,y="bottom",l.top+g<0&&(g=-1*l.top)):(g=a+l.top-h.top,y="top");let w=l.left+s.width-c.width,k=l.left-h.left;if(s.width>c.width?m=(l.left-h.left)*-1:w>0?m=k-w:m=l.left-h.left,t.style.top=g+"px",t.style.left=m+"px",t.style.transformOrigin=y,o){let O=$t(/-anchor-gutter$/)?.value;t.style.marginTop=y==="bottom"?`calc(${O??"2px"} * -1)`:O??""}}static absolutePosition(t,n,o=!0){let r=t.offsetParent?{width:t.offsetWidth,height:t.offsetHeight}:this.getHiddenElementDimensions(t),s=r.height,a=r.width,l=n.offsetHeight,d=n.offsetWidth,u=n.getBoundingClientRect(),c=this.getWindowScrollTop(),p=this.getWindowScrollLeft(),h=this.getViewport(),g,m;u.top+l+s>h.height?(g=u.top+c-s,t.style.transformOrigin="bottom",g<0&&(g=c)):(g=l+u.top+c,t.style.transformOrigin="top"),u.left+a>h.width?m=Math.max(0,u.left+p+d-a):m=u.left+p,t.style.top=g+"px",t.style.left=m+"px",o&&(t.style.marginTop=origin==="bottom"?"calc(var(--p-anchor-gutter) * -1)":"calc(var(--p-anchor-gutter))")}static getParents(t,n=[]){return t.parentNode===null?n:this.getParents(t.parentNode,n.concat([t.parentNode]))}static getScrollableParents(t){let n=[];if(t){let o=this.getParents(t),r=/(auto|scroll)/,s=a=>{let l=window.getComputedStyle(a,null);return r.test(l.getPropertyValue("overflow"))||r.test(l.getPropertyValue("overflowX"))||r.test(l.getPropertyValue("overflowY"))};for(let a of o){let l=a.nodeType===1&&a.dataset.scrollselectors;if(l){let d=l.split(",");for(let u of d){let c=this.findSingle(a,u);c&&s(c)&&n.push(c)}}a.nodeType!==9&&s(a)&&n.push(a)}}return n}static getHiddenElementOuterHeight(t){t.style.visibility="hidden",t.style.display="block";let n=t.offsetHeight;return t.style.display="none",t.style.visibility="visible",n}static getHiddenElementOuterWidth(t){t.style.visibility="hidden",t.style.display="block";let n=t.offsetWidth;return t.style.display="none",t.style.visibility="visible",n}static getHiddenElementDimensions(t){let n={};return t.style.visibility="hidden",t.style.display="block",n.width=t.offsetWidth,n.height=t.offsetHeight,t.style.display="none",t.style.visibility="visible",n}static scrollInView(t,n){let o=getComputedStyle(t).getPropertyValue("borderTopWidth"),r=o?parseFloat(o):0,s=getComputedStyle(t).getPropertyValue("paddingTop"),a=s?parseFloat(s):0,l=t.getBoundingClientRect(),u=n.getBoundingClientRect().top+document.body.scrollTop-(l.top+document.body.scrollTop)-r-a,c=t.scrollTop,p=t.clientHeight,h=this.getOuterHeight(n);u<0?t.scrollTop=c+u:u+h>p&&(t.scrollTop=c+u-p+h)}static fadeIn(t,n){t.style.opacity=0;let o=+new Date,r=0,s=function(){r=+t.style.opacity.replace(",",".")+(new Date().getTime()-o)/n,t.style.opacity=r,o=+new Date,+r<1&&(window.requestAnimationFrame?window.requestAnimationFrame(s):setTimeout(s,16))};s()}static fadeOut(t,n){var o=1,r=50,s=n,a=r/s;let l=setInterval(()=>{o=o-a,o<=0&&(o=0,clearInterval(l)),t.style.opacity=o},r)}static getWindowScrollTop(){let t=document.documentElement;return(window.pageYOffset||t.scrollTop)-(t.clientTop||0)}static getWindowScrollLeft(){let t=document.documentElement;return(window.pageXOffset||t.scrollLeft)-(t.clientLeft||0)}static matches(t,n){var o=Element.prototype,r=o.matches||o.webkitMatchesSelector||o.mozMatchesSelector||o.msMatchesSelector||function(s){return[].indexOf.call(document.querySelectorAll(s),this)!==-1};return r.call(t,n)}static getOuterWidth(t,n){let o=t.offsetWidth;if(n){let r=getComputedStyle(t);o+=parseFloat(r.marginLeft)+parseFloat(r.marginRight)}return o}static getHorizontalPadding(t){let n=getComputedStyle(t);return parseFloat(n.paddingLeft)+parseFloat(n.paddingRight)}static getHorizontalMargin(t){let n=getComputedStyle(t);return parseFloat(n.marginLeft)+parseFloat(n.marginRight)}static innerWidth(t){let n=t.offsetWidth,o=getComputedStyle(t);return n+=parseFloat(o.paddingLeft)+parseFloat(o.paddingRight),n}static width(t){let n=t.offsetWidth,o=getComputedStyle(t);return n-=parseFloat(o.paddingLeft)+parseFloat(o.paddingRight),n}static getInnerHeight(t){let n=t.offsetHeight,o=getComputedStyle(t);return n+=parseFloat(o.paddingTop)+parseFloat(o.paddingBottom),n}static getOuterHeight(t,n){let o=t.offsetHeight;if(n){let r=getComputedStyle(t);o+=parseFloat(r.marginTop)+parseFloat(r.marginBottom)}return o}static getHeight(t){let n=t.offsetHeight,o=getComputedStyle(t);return n-=parseFloat(o.paddingTop)+parseFloat(o.paddingBottom)+parseFloat(o.borderTopWidth)+parseFloat(o.borderBottomWidth),n}static getWidth(t){let n=t.offsetWidth,o=getComputedStyle(t);return n-=parseFloat(o.paddingLeft)+parseFloat(o.paddingRight)+parseFloat(o.borderLeftWidth)+parseFloat(o.borderRightWidth),n}static getViewport(){let t=window,n=document,o=n.documentElement,r=n.getElementsByTagName("body")[0],s=t.innerWidth||o.clientWidth||r.clientWidth,a=t.innerHeight||o.clientHeight||r.clientHeight;return{width:s,height:a}}static getOffset(t){var n=t.getBoundingClientRect();return{top:n.top+(window.pageYOffset||document.documentElement.scrollTop||document.body.scrollTop||0),left:n.left+(window.pageXOffset||document.documentElement.scrollLeft||document.body.scrollLeft||0)}}static replaceElementWith(t,n){let o=t.parentNode;if(!o)throw"Can't replace element";return o.replaceChild(n,t)}static getUserAgent(){if(navigator&&this.isClient())return navigator.userAgent}static isIE(){var t=window.navigator.userAgent,n=t.indexOf("MSIE ");if(n>0)return!0;var o=t.indexOf("Trident/");if(o>0){var r=t.indexOf("rv:");return!0}var s=t.indexOf("Edge/");return s>0}static isIOS(){return/iPad|iPhone|iPod/.test(navigator.userAgent)&&!window.MSStream}static isAndroid(){return/(android)/i.test(navigator.userAgent)}static isTouchDevice(){return"ontouchstart"in window||navigator.maxTouchPoints>0}static appendChild(t,n){if(this.isElement(n))n.appendChild(t);else if(n&&n.el&&n.el.nativeElement)n.el.nativeElement.appendChild(t);else throw"Cannot append "+n+" to "+t}static removeChild(t,n){if(this.isElement(n))n.removeChild(t);else if(n.el&&n.el.nativeElement)n.el.nativeElement.removeChild(t);else throw"Cannot remove "+t+" from "+n}static removeElement(t){"remove"in Element.prototype?t.remove():t.parentNode?.removeChild(t)}static isElement(t){return typeof HTMLElement=="object"?t instanceof HTMLElement:t&&typeof t=="object"&&t!==null&&t.nodeType===1&&typeof t.nodeName=="string"}static calculateScrollbarWidth(t){if(t){let n=getComputedStyle(t);return t.offsetWidth-t.clientWidth-parseFloat(n.borderLeftWidth)-parseFloat(n.borderRightWidth)}else{if(this.calculatedScrollbarWidth!==null)return this.calculatedScrollbarWidth;let n=document.createElement("div");n.className="p-scrollbar-measure",document.body.appendChild(n);let o=n.offsetWidth-n.clientWidth;return document.body.removeChild(n),this.calculatedScrollbarWidth=o,o}}static calculateScrollbarHeight(){if(this.calculatedScrollbarHeight!==null)return this.calculatedScrollbarHeight;let t=document.createElement("div");t.className="p-scrollbar-measure",document.body.appendChild(t);let n=t.offsetHeight-t.clientHeight;return document.body.removeChild(t),this.calculatedScrollbarWidth=n,n}static invokeElementMethod(t,n,o){t[n].apply(t,o)}static clearSelection(){if(window.getSelection&&window.getSelection())window.getSelection()?.empty?window.getSelection()?.empty():window.getSelection()?.removeAllRanges&&(window.getSelection()?.rangeCount||0)>0&&(window.getSelection()?.getRangeAt(0)?.getClientRects()?.length||0)>0&&window.getSelection()?.removeAllRanges();else if(document.selection&&document.selection.empty)try{document.selection.empty()}catch{}}static getBrowser(){if(!this.browser){let t=this.resolveUserAgent();this.browser={},t.browser&&(this.browser[t.browser]=!0,this.browser.version=t.version),this.browser.chrome?this.browser.webkit=!0:this.browser.webkit&&(this.browser.safari=!0)}return this.browser}static resolveUserAgent(){let t=navigator.userAgent.toLowerCase(),n=/(chrome)[ \/]([\w.]+)/.exec(t)||/(webkit)[ \/]([\w.]+)/.exec(t)||/(opera)(?:.*version|)[ \/]([\w.]+)/.exec(t)||/(msie) ([\w.]+)/.exec(t)||t.indexOf("compatible")<0&&/(mozilla)(?:.*? rv:([\w.]+)|)/.exec(t)||[];return{browser:n[1]||"",version:n[2]||"0"}}static isInteger(t){return Number.isInteger?Number.isInteger(t):typeof t=="number"&&isFinite(t)&&Math.floor(t)===t}static isHidden(t){return!t||t.offsetParent===null}static isVisible(t){return t&&t.offsetParent!=null}static isExist(t){return t!==null&&typeof t<"u"&&t.nodeName&&t.parentNode}static focus(t,n){t&&document.activeElement!==t&&t.focus(n)}static getFocusableSelectorString(t=""){return`button:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${t},
        [href][clientHeight][clientWidth]:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${t},
        input:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${t},
        select:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${t},
        textarea:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${t},
        [tabIndex]:not([tabIndex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${t},
        [contenteditable]:not([tabIndex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${t},
        .p-inputtext:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${t},
        .p-button:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${t}`}static getFocusableElements(t,n=""){let o=this.find(t,this.getFocusableSelectorString(n)),r=[];for(let s of o){let a=getComputedStyle(s);this.isVisible(s)&&a.display!="none"&&a.visibility!="hidden"&&r.push(s)}return r}static getFocusableElement(t,n=""){let o=this.findSingle(t,this.getFocusableSelectorString(n));if(o){let r=getComputedStyle(o);if(this.isVisible(o)&&r.display!="none"&&r.visibility!="hidden")return o}return null}static getFirstFocusableElement(t,n=""){let o=this.getFocusableElements(t,n);return o.length>0?o[0]:null}static getLastFocusableElement(t,n){let o=this.getFocusableElements(t,n);return o.length>0?o[o.length-1]:null}static getNextFocusableElement(t,n=!1){let o=e.getFocusableElements(t),r=0;if(o&&o.length>0){let s=o.indexOf(o[0].ownerDocument.activeElement);n?s==-1||s===0?r=o.length-1:r=s-1:s!=-1&&s!==o.length-1&&(r=s+1)}return o[r]}static generateZIndex(){return this.zindex=this.zindex||999,++this.zindex}static getSelection(){return window.getSelection?window.getSelection()?.toString():document.getSelection?document.getSelection()?.toString():document.selection?document.selection.createRange().text:null}static getTargetElement(t,n){if(!t)return null;switch(t){case"document":return document;case"window":return window;case"@next":return n?.nextElementSibling;case"@prev":return n?.previousElementSibling;case"@parent":return n?.parentElement;case"@grandparent":return n?.parentElement?.parentElement;default:let o=typeof t;if(o==="string")return document.querySelector(t);if(o==="object"&&t.hasOwnProperty("nativeElement"))return this.isExist(t.nativeElement)?t.nativeElement:void 0;let s=(a=>!!(a&&a.constructor&&a.call&&a.apply))(t)?t():t;return s&&s.nodeType===9||this.isExist(s)?s:null}}static isClient(){return!!(typeof window<"u"&&window.document&&window.document.createElement)}static getAttribute(t,n){if(t){let o=t.getAttribute(n);return isNaN(o)?o==="true"||o==="false"?o==="true":o:+o}}static calculateBodyScrollbarWidth(){return window.innerWidth-document.documentElement.offsetWidth}static blockBodyScroll(t="p-overflow-hidden"){document.body.style.setProperty("--scrollbar-width",this.calculateBodyScrollbarWidth()+"px"),this.addClass(document.body,t)}static unblockBodyScroll(t="p-overflow-hidden"){document.body.style.removeProperty("--scrollbar-width"),this.removeClass(document.body,t)}static createElement(t,n={},...o){if(t){let r=document.createElement(t);return this.setAttributes(r,n),r.append(...o),r}}static setAttribute(t,n="",o){this.isElement(t)&&o!==null&&o!==void 0&&t.setAttribute(n,o)}static setAttributes(t,n={}){if(this.isElement(t)){let o=(r,s)=>{let a=t?.$attrs?.[r]?[t?.$attrs?.[r]]:[];return[s].flat().reduce((l,d)=>{if(d!=null){let u=typeof d;if(u==="string"||u==="number")l.push(d);else if(u==="object"){let c=Array.isArray(d)?o(r,d):Object.entries(d).map(([p,h])=>r==="style"&&(h||h===0)?`${p.replace(/([a-z])([A-Z])/g,"$1-$2").toLowerCase()}:${h}`:h?p:void 0);l=c.length?l.concat(c.filter(p=>!!p)):l}}return l},a)};Object.entries(n).forEach(([r,s])=>{if(s!=null){let a=r.match(/^on(.+)/);a?t.addEventListener(a[1].toLowerCase(),s):r==="pBind"?this.setAttributes(t,s):(s=r==="class"?[...new Set(o("class",s))].join(" ").trim():r==="style"?o("style",s).join(";").trim():s,(t.$attrs=t.$attrs||{})&&(t.$attrs[r]=s),t.setAttribute(r,s))}})}}static isFocusableElement(t,n=""){return this.isElement(t)?t.matches(`button:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${n},
                [href][clientHeight][clientWidth]:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${n},
                input:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${n},
                select:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${n},
                textarea:not([tabindex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${n},
                [tabIndex]:not([tabIndex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${n},
                [contenteditable]:not([tabIndex = "-1"]):not([disabled]):not([style*="display:none"]):not([hidden])${n}`):!1}}return e})();function jr(){ln({variableName:Ee("scrollbar.width").name})}function Hr(){dn({variableName:Ee("scrollbar.width").name})}var On=class{element;listener;scrollableParents;constructor(i,t=()=>{}){this.element=i,this.listener=t}bindScrollListener(){this.scrollableParents=_e.getScrollableParents(this.element);for(let i=0;i<this.scrollableParents.length;i++)this.scrollableParents[i].addEventListener("scroll",this.listener)}unbindScrollListener(){if(this.scrollableParents)for(let i=0;i<this.scrollableParents.length;i++)this.scrollableParents[i].removeEventListener("scroll",this.listener)}destroy(){this.unbindScrollListener(),this.element=null,this.listener=null,this.scrollableParents=null}};var Ln=(()=>{class e extends V{autofocus=!1;focused=!1;platformId=f(ht);document=f(nt);host=f(pt);onAfterContentChecked(){this.autofocus===!1?this.host.nativeElement.removeAttribute("autofocus"):this.host.nativeElement.setAttribute("autofocus",!0),this.focused||this.autoFocus()}onAfterViewChecked(){this.focused||this.autoFocus()}autoFocus(){Nt(this.platformId)&&this.autofocus&&setTimeout(()=>{let t=_e.getFocusableElements(this.host?.nativeElement);t.length===0&&this.host.nativeElement.focus(),t.length>0&&t[0].focus(),this.focused=!0})}static \u0275fac=(()=>{let t;return function(o){return(t||(t=C(e)))(o||e)}})();static \u0275dir=Y({type:e,selectors:[["","pAutoFocus",""]],inputs:{autofocus:[0,"pAutoFocus","autofocus"]},features:[D]})}return e})(),Zr=(()=>{class e{static \u0275fac=function(n){return new(n||e)};static \u0275mod=j({type:e});static \u0275inj=z({})}return e})();var A=(()=>{class e{el;renderer;pBind=_(void 0);_attrs=P(void 0);attrs=ot(()=>this._attrs()||this.pBind());styles=ot(()=>this.attrs()?.style);classes=ot(()=>st(this.attrs()?.class));listeners=[];constructor(t,n){this.el=t,this.renderer=n,F(()=>{let a=this.attrs()||{},{style:o,class:r}=a,s=Oe(a,["style","class"]);for(let[l,d]of Object.entries(s))if(l.startsWith("on")&&typeof d=="function"){let u=l.slice(2).toLowerCase();if(!this.listeners.some(c=>c.eventName===u)){let c=this.renderer.listen(this.el.nativeElement,u,d);this.listeners.push({eventName:u,unlisten:c})}}else d==null?this.renderer.removeAttribute(this.el.nativeElement,l):(this.renderer.setAttribute(this.el.nativeElement,l,d.toString()),l in this.el.nativeElement&&(this.el.nativeElement[l]=d))})}ngOnDestroy(){this.clearListeners()}setAttrs(t){en(this._attrs(),t)||this._attrs.set(t)}clearListeners(){this.listeners.forEach(({unlisten:t})=>t()),this.listeners=[]}static \u0275fac=function(n){return new(n||e)(le(pt),le(Jt))};static \u0275dir=Y({type:e,selectors:[["","pBind",""]],hostVars:4,hostBindings:function(n,o){n&2&&(Qe(o.styles()),M(o.classes()))},inputs:{pBind:[1,"pBind"]}})}return e})(),An=(()=>{class e{static \u0275fac=function(n){return new(n||e)};static \u0275mod=j({type:e});static \u0275inj=z({})}return e})();var Fn=`
    .p-badge {
        display: inline-flex;
        border-radius: dt('badge.border.radius');
        align-items: center;
        justify-content: center;
        padding: dt('badge.padding');
        background: dt('badge.primary.background');
        color: dt('badge.primary.color');
        font-size: dt('badge.font.size');
        font-weight: dt('badge.font.weight');
        min-width: dt('badge.min.width');
        height: dt('badge.height');
    }

    .p-badge-dot {
        width: dt('badge.dot.size');
        min-width: dt('badge.dot.size');
        height: dt('badge.dot.size');
        border-radius: 50%;
        padding: 0;
    }

    .p-badge-circle {
        padding: 0;
        border-radius: 50%;
    }

    .p-badge-secondary {
        background: dt('badge.secondary.background');
        color: dt('badge.secondary.color');
    }

    .p-badge-success {
        background: dt('badge.success.background');
        color: dt('badge.success.color');
    }

    .p-badge-info {
        background: dt('badge.info.background');
        color: dt('badge.info.color');
    }

    .p-badge-warn {
        background: dt('badge.warn.background');
        color: dt('badge.warn.color');
    }

    .p-badge-danger {
        background: dt('badge.danger.background');
        color: dt('badge.danger.color');
    }

    .p-badge-contrast {
        background: dt('badge.contrast.background');
        color: dt('badge.contrast.color');
    }

    .p-badge-sm {
        font-size: dt('badge.sm.font.size');
        min-width: dt('badge.sm.min.width');
        height: dt('badge.sm.height');
    }

    .p-badge-lg {
        font-size: dt('badge.lg.font.size');
        min-width: dt('badge.lg.min.width');
        height: dt('badge.lg.height');
    }

    .p-badge-xl {
        font-size: dt('badge.xl.font.size');
        min-width: dt('badge.xl.min.width');
        height: dt('badge.xl.height');
    }
`;var qo=`
    ${Fn}

    /* For PrimeNG (directive)*/
    .p-overlay-badge {
        position: relative;
    }

    .p-overlay-badge > .p-badge {
        position: absolute;
        top: 0;
        inset-inline-end: 0;
        transform: translate(50%, -50%);
        transform-origin: 100% 0;
        margin: 0;
    }
`,Qo={root:({instance:e})=>{let i=typeof e.value=="function"?e.value():e.value,t=typeof e.size=="function"?e.size():e.size,n=typeof e.badgeSize=="function"?e.badgeSize():e.badgeSize,o=typeof e.severity=="function"?e.severity():e.severity;return["p-badge p-component",{"p-badge-circle":S(i)&&String(i).length===1,"p-badge-dot":mt(i),"p-badge-sm":t==="small"||n==="small","p-badge-lg":t==="large"||n==="large","p-badge-xl":t==="xlarge"||n==="xlarge","p-badge-info":o==="info","p-badge-success":o==="success","p-badge-warn":o==="warn","p-badge-danger":o==="danger","p-badge-secondary":o==="secondary","p-badge-contrast":o==="contrast"}]}},Rn=(()=>{class e extends I{name="badge";style=qo;classes=Qo;static \u0275fac=(()=>{let t;return function(o){return(t||(t=C(e)))(o||e)}})();static \u0275prov=T({token:e,factory:e.\u0275fac})}return e})();var Vn=new Q("BADGE_INSTANCE");var Ie=(()=>{class e extends V{componentName="Badge";$pcBadge=f(Vn,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=f(A,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms(["host","root"]))}styleClass=_();badgeSize=_();size=_();severity=_();value=_();badgeDisabled=_(!1,{transform:B});_componentStyle=f(Rn);get dataP(){return this.cn({circle:this.value()!=null&&String(this.value()).length===1,empty:this.value()==null,disabled:this.badgeDisabled(),[this.severity()]:this.severity(),[this.size()]:this.size()})}static \u0275fac=(()=>{let t;return function(o){return(t||(t=C(e)))(o||e)}})();static \u0275cmp=K({type:e,selectors:[["p-badge"]],hostVars:5,hostBindings:function(n,o){n&2&&(X("data-p",o.dataP),M(o.cn(o.cx("root"),o.styleClass())),qe("display",o.badgeDisabled()?"none":null))},inputs:{styleClass:[1,"styleClass"],badgeSize:[1,"badgeSize"],size:[1,"size"],severity:[1,"severity"],value:[1,"value"],badgeDisabled:[1,"badgeDisabled"]},features:[R([Rn,{provide:Vn,useExisting:e},{provide:ct,useExisting:e}]),bt([A]),D],decls:1,vars:1,template:function(n,o){n&1&&ne(0),n&2&&oe(o.value())},dependencies:[dt,rt,An],encapsulation:2,changeDetection:0})}return e})(),zn=(()=>{class e{static \u0275fac=function(n){return new(n||e)};static \u0275mod=j({type:e});static \u0275inj=z({imports:[Ie,rt,rt]})}return e})();var Yo=["*"],Xo={root:"p-fluid"},jn=(()=>{class e extends I{name="fluid";classes=Xo;static \u0275fac=(()=>{let t;return function(o){return(t||(t=C(e)))(o||e)}})();static \u0275prov=T({token:e,factory:e.\u0275fac})}return e})();var Hn=new Q("FLUID_INSTANCE"),Wn=(()=>{class e extends V{componentName="Fluid";$pcFluid=f(Hn,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=f(A,{self:!0});onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptms(["host","root"]))}_componentStyle=f(jn);static \u0275fac=(()=>{let t;return function(o){return(t||(t=C(e)))(o||e)}})();static \u0275cmp=K({type:e,selectors:[["p-fluid"]],hostVars:2,hostBindings:function(n,o){n&2&&M(o.cx("root"))},features:[R([jn,{provide:Hn,useExisting:e},{provide:ct,useExisting:e}]),bt([A]),D],ngContentSelectors:Yo,decls:1,vars:0,template:function(n,o){n&1&&(ft(),gt(0))},dependencies:[dt],encapsulation:2,changeDetection:0})}return e})();var Zo=["*"],Jo=`
.p-icon {
    display: inline-block;
    vertical-align: baseline;
    flex-shrink: 0;
}

.p-icon-spin {
    -webkit-animation: p-icon-spin 2s infinite linear;
    animation: p-icon-spin 2s infinite linear;
}

@-webkit-keyframes p-icon-spin {
    0% {
        -webkit-transform: rotate(0deg);
        transform: rotate(0deg);
    }
    100% {
        -webkit-transform: rotate(359deg);
        transform: rotate(359deg);
    }
}

@keyframes p-icon-spin {
    0% {
        -webkit-transform: rotate(0deg);
        transform: rotate(0deg);
    }
    100% {
        -webkit-transform: rotate(359deg);
        transform: rotate(359deg);
    }
}
`,Un=(()=>{class e extends I{name="baseicon";css=Jo;static \u0275fac=(()=>{let t;return function(o){return(t||(t=C(e)))(o||e)}})();static \u0275prov=T({token:e,factory:e.\u0275fac,providedIn:"root"})}return e})();var Gn=(()=>{class e extends V{spin=!1;_componentStyle=f(Un);getClassNames(){return st("p-icon",{"p-icon-spin":this.spin})}static \u0275fac=(()=>{let t;return function(o){return(t||(t=C(e)))(o||e)}})();static \u0275cmp=K({type:e,selectors:[["ng-component"]],hostAttrs:["width","14","height","14","viewBox","0 0 14 14","fill","none","xmlns","http://www.w3.org/2000/svg"],hostVars:2,hostBindings:function(n,o){n&2&&M(o.getClassNames())},inputs:{spin:[2,"spin","spin",B]},features:[R([Un]),D],ngContentSelectors:Zo,decls:1,vars:0,template:function(n,o){n&1&&(ft(),gt(0))},encapsulation:2,changeDetection:0})}return e})();var ti=["data-p-icon","spinner"],qn=(()=>{class e extends Gn{pathId;onInit(){this.pathId="url(#"+Bt()+")"}static \u0275fac=(()=>{let t;return function(o){return(t||(t=C(e)))(o||e)}})();static \u0275cmp=K({type:e,selectors:[["","data-p-icon","spinner"]],features:[D],attrs:ti,decls:5,vars:2,consts:[["d","M6.99701 14C5.85441 13.999 4.72939 13.7186 3.72012 13.1832C2.71084 12.6478 1.84795 11.8737 1.20673 10.9284C0.565504 9.98305 0.165424 8.89526 0.041387 7.75989C-0.0826496 6.62453 0.073125 5.47607 0.495122 4.4147C0.917119 3.35333 1.59252 2.4113 2.46241 1.67077C3.33229 0.930247 4.37024 0.413729 5.4857 0.166275C6.60117 -0.0811796 7.76026 -0.0520535 8.86188 0.251112C9.9635 0.554278 10.9742 1.12227 11.8057 1.90555C11.915 2.01493 11.9764 2.16319 11.9764 2.31778C11.9764 2.47236 11.915 2.62062 11.8057 2.73C11.7521 2.78503 11.688 2.82877 11.6171 2.85864C11.5463 2.8885 11.4702 2.90389 11.3933 2.90389C11.3165 2.90389 11.2404 2.8885 11.1695 2.85864C11.0987 2.82877 11.0346 2.78503 10.9809 2.73C9.9998 1.81273 8.73246 1.26138 7.39226 1.16876C6.05206 1.07615 4.72086 1.44794 3.62279 2.22152C2.52471 2.99511 1.72683 4.12325 1.36345 5.41602C1.00008 6.70879 1.09342 8.08723 1.62775 9.31926C2.16209 10.5513 3.10478 11.5617 4.29713 12.1803C5.48947 12.7989 6.85865 12.988 8.17414 12.7157C9.48963 12.4435 10.6711 11.7264 11.5196 10.6854C12.3681 9.64432 12.8319 8.34282 12.8328 7C12.8328 6.84529 12.8943 6.69692 13.0038 6.58752C13.1132 6.47812 13.2616 6.41667 13.4164 6.41667C13.5712 6.41667 13.7196 6.47812 13.8291 6.58752C13.9385 6.69692 14 6.84529 14 7C14 8.85651 13.2622 10.637 11.9489 11.9497C10.6356 13.2625 8.85432 14 6.99701 14Z","fill","currentColor"],[3,"id"],["width","14","height","14","fill","white"]],template:function(n,o){n&1&&(Xt(),ce(0,"g"),he(1,"path",0),pe(),ce(2,"defs")(3,"clipPath",1),he(4,"rect",2),pe()()),n&2&&(X("clip-path",o.pathId),$(3),We("id",o.pathId))},encapsulation:2})}return e})();var Qn=`
    .p-ink {
        display: block;
        position: absolute;
        background: dt('ripple.background');
        border-radius: 100%;
        transform: scale(0);
        pointer-events: none;
    }

    .p-ink-active {
        animation: ripple 0.4s linear;
    }

    @keyframes ripple {
        100% {
            opacity: 0;
            transform: scale(2.5);
        }
    }
`;var ei=`
    ${Qn}

    /* For PrimeNG */
    .p-ripple {
        overflow: hidden;
        position: relative;
    }

    .p-ripple-disabled .p-ink {
        display: none !important;
    }

    @keyframes ripple {
        100% {
            opacity: 0;
            transform: scale(2.5);
        }
    }
`,ni={root:"p-ink"},Kn=(()=>{class e extends I{name="ripple";style=ei;classes=ni;static \u0275fac=(()=>{let t;return function(o){return(t||(t=C(e)))(o||e)}})();static \u0275prov=T({token:e,factory:e.\u0275fac})}return e})();var Yn=(()=>{class e extends V{componentName="Ripple";zone=f(Re);_componentStyle=f(Kn);animationListener;mouseDownListener;timeout;constructor(){super(),F(()=>{Nt(this.platformId)&&(this.config.ripple()?this.zone.runOutsideAngular(()=>{this.create(),this.mouseDownListener=this.renderer.listen(this.el.nativeElement,"mousedown",this.onMouseDown.bind(this))}):this.remove())})}onAfterViewInit(){}onMouseDown(t){let n=this.getInk();if(!n||this.document.defaultView?.getComputedStyle(n,null).display==="none")return;if(!this.$unstyled()&&at(n,"p-ink-active"),n.setAttribute("data-p-ink-active","false"),!ve(n)&&!we(n)){let a=Math.max(pn(this.el.nativeElement),Se(this.el.nativeElement));n.style.height=a+"px",n.style.width=a+"px"}let o=gn(this.el.nativeElement),r=t.pageX-o.left+this.document.body.scrollTop-we(n)/2,s=t.pageY-o.top+this.document.body.scrollLeft-ve(n)/2;this.renderer.setStyle(n,"top",s+"px"),this.renderer.setStyle(n,"left",r+"px"),!this.$unstyled()&&It(n,"p-ink-active"),n.setAttribute("data-p-ink-active","true"),this.timeout=setTimeout(()=>{let a=this.getInk();a&&(!this.$unstyled()&&at(a,"p-ink-active"),a.setAttribute("data-p-ink-active","false"))},401)}getInk(){let t=this.el.nativeElement.children;for(let n=0;n<t.length;n++)if(typeof t[n].className=="string"&&t[n].className.indexOf("p-ink")!==-1)return t[n];return null}resetInk(){let t=this.getInk();t&&(!this.$unstyled()&&at(t,"p-ink-active"),t.setAttribute("data-p-ink-active","false"))}onAnimationEnd(t){this.timeout&&clearTimeout(this.timeout),!this.$unstyled()&&at(t.currentTarget,"p-ink-active"),t.currentTarget.setAttribute("data-p-ink-active","false")}create(){let t=this.renderer.createElement("span");this.renderer.addClass(t,"p-ink"),this.renderer.appendChild(this.el.nativeElement,t),this.renderer.setAttribute(t,"data-p-ink","true"),this.renderer.setAttribute(t,"data-p-ink-active","false"),this.renderer.setAttribute(t,"aria-hidden","true"),this.renderer.setAttribute(t,"role","presentation"),this.animationListener||(this.animationListener=this.renderer.listen(t,"animationend",this.onAnimationEnd.bind(this)))}remove(){let t=this.getInk();t&&(this.mouseDownListener&&this.mouseDownListener(),this.animationListener&&this.animationListener(),this.mouseDownListener=null,this.animationListener=null,mn(t))}onDestroy(){this.config&&this.config.ripple()&&this.remove()}static \u0275fac=function(n){return new(n||e)};static \u0275dir=Y({type:e,selectors:[["","pRipple",""]],hostAttrs:[1,"p-ripple"],features:[R([Kn]),D]})}return e})(),na=(()=>{class e{static \u0275fac=function(n){return new(n||e)};static \u0275mod=j({type:e});static \u0275inj=z({})}return e})();var Xn=`
    .p-button {
        display: inline-flex;
        cursor: pointer;
        user-select: none;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        position: relative;
        color: dt('button.primary.color');
        background: dt('button.primary.background');
        border: 1px solid dt('button.primary.border.color');
        padding: dt('button.padding.y') dt('button.padding.x');
        font-size: 1rem;
        font-family: inherit;
        font-feature-settings: inherit;
        transition:
            background dt('button.transition.duration'),
            color dt('button.transition.duration'),
            border-color dt('button.transition.duration'),
            outline-color dt('button.transition.duration'),
            box-shadow dt('button.transition.duration');
        border-radius: dt('button.border.radius');
        outline-color: transparent;
        gap: dt('button.gap');
    }

    .p-button:disabled {
        cursor: default;
    }

    .p-button-icon-right {
        order: 1;
    }

    .p-button-icon-right:dir(rtl) {
        order: -1;
    }

    .p-button:not(.p-button-vertical) .p-button-icon:not(.p-button-icon-right):dir(rtl) {
        order: 1;
    }

    .p-button-icon-bottom {
        order: 2;
    }

    .p-button-icon-only {
        width: dt('button.icon.only.width');
        padding-inline-start: 0;
        padding-inline-end: 0;
        gap: 0;
    }

    .p-button-icon-only.p-button-rounded {
        border-radius: 50%;
        height: dt('button.icon.only.width');
    }

    .p-button-icon-only .p-button-label {
        visibility: hidden;
        width: 0;
    }

    .p-button-icon-only::after {
        content: "\xA0";
        visibility: hidden;
        width: 0;
    }

    .p-button-sm {
        font-size: dt('button.sm.font.size');
        padding: dt('button.sm.padding.y') dt('button.sm.padding.x');
    }

    .p-button-sm .p-button-icon {
        font-size: dt('button.sm.font.size');
    }

    .p-button-sm.p-button-icon-only {
        width: dt('button.sm.icon.only.width');
    }

    .p-button-sm.p-button-icon-only.p-button-rounded {
        height: dt('button.sm.icon.only.width');
    }

    .p-button-lg {
        font-size: dt('button.lg.font.size');
        padding: dt('button.lg.padding.y') dt('button.lg.padding.x');
    }

    .p-button-lg .p-button-icon {
        font-size: dt('button.lg.font.size');
    }

    .p-button-lg.p-button-icon-only {
        width: dt('button.lg.icon.only.width');
    }

    .p-button-lg.p-button-icon-only.p-button-rounded {
        height: dt('button.lg.icon.only.width');
    }

    .p-button-vertical {
        flex-direction: column;
    }

    .p-button-label {
        font-weight: dt('button.label.font.weight');
    }

    .p-button-fluid {
        width: 100%;
    }

    .p-button-fluid.p-button-icon-only {
        width: dt('button.icon.only.width');
    }

    .p-button:not(:disabled):hover {
        background: dt('button.primary.hover.background');
        border: 1px solid dt('button.primary.hover.border.color');
        color: dt('button.primary.hover.color');
    }

    .p-button:not(:disabled):active {
        background: dt('button.primary.active.background');
        border: 1px solid dt('button.primary.active.border.color');
        color: dt('button.primary.active.color');
    }

    .p-button:focus-visible {
        box-shadow: dt('button.primary.focus.ring.shadow');
        outline: dt('button.focus.ring.width') dt('button.focus.ring.style') dt('button.primary.focus.ring.color');
        outline-offset: dt('button.focus.ring.offset');
    }

    .p-button .p-badge {
        min-width: dt('button.badge.size');
        height: dt('button.badge.size');
        line-height: dt('button.badge.size');
    }

    .p-button-raised {
        box-shadow: dt('button.raised.shadow');
    }

    .p-button-rounded {
        border-radius: dt('button.rounded.border.radius');
    }

    .p-button-secondary {
        background: dt('button.secondary.background');
        border: 1px solid dt('button.secondary.border.color');
        color: dt('button.secondary.color');
    }

    .p-button-secondary:not(:disabled):hover {
        background: dt('button.secondary.hover.background');
        border: 1px solid dt('button.secondary.hover.border.color');
        color: dt('button.secondary.hover.color');
    }

    .p-button-secondary:not(:disabled):active {
        background: dt('button.secondary.active.background');
        border: 1px solid dt('button.secondary.active.border.color');
        color: dt('button.secondary.active.color');
    }

    .p-button-secondary:focus-visible {
        outline-color: dt('button.secondary.focus.ring.color');
        box-shadow: dt('button.secondary.focus.ring.shadow');
    }

    .p-button-success {
        background: dt('button.success.background');
        border: 1px solid dt('button.success.border.color');
        color: dt('button.success.color');
    }

    .p-button-success:not(:disabled):hover {
        background: dt('button.success.hover.background');
        border: 1px solid dt('button.success.hover.border.color');
        color: dt('button.success.hover.color');
    }

    .p-button-success:not(:disabled):active {
        background: dt('button.success.active.background');
        border: 1px solid dt('button.success.active.border.color');
        color: dt('button.success.active.color');
    }

    .p-button-success:focus-visible {
        outline-color: dt('button.success.focus.ring.color');
        box-shadow: dt('button.success.focus.ring.shadow');
    }

    .p-button-info {
        background: dt('button.info.background');
        border: 1px solid dt('button.info.border.color');
        color: dt('button.info.color');
    }

    .p-button-info:not(:disabled):hover {
        background: dt('button.info.hover.background');
        border: 1px solid dt('button.info.hover.border.color');
        color: dt('button.info.hover.color');
    }

    .p-button-info:not(:disabled):active {
        background: dt('button.info.active.background');
        border: 1px solid dt('button.info.active.border.color');
        color: dt('button.info.active.color');
    }

    .p-button-info:focus-visible {
        outline-color: dt('button.info.focus.ring.color');
        box-shadow: dt('button.info.focus.ring.shadow');
    }

    .p-button-warn {
        background: dt('button.warn.background');
        border: 1px solid dt('button.warn.border.color');
        color: dt('button.warn.color');
    }

    .p-button-warn:not(:disabled):hover {
        background: dt('button.warn.hover.background');
        border: 1px solid dt('button.warn.hover.border.color');
        color: dt('button.warn.hover.color');
    }

    .p-button-warn:not(:disabled):active {
        background: dt('button.warn.active.background');
        border: 1px solid dt('button.warn.active.border.color');
        color: dt('button.warn.active.color');
    }

    .p-button-warn:focus-visible {
        outline-color: dt('button.warn.focus.ring.color');
        box-shadow: dt('button.warn.focus.ring.shadow');
    }

    .p-button-help {
        background: dt('button.help.background');
        border: 1px solid dt('button.help.border.color');
        color: dt('button.help.color');
    }

    .p-button-help:not(:disabled):hover {
        background: dt('button.help.hover.background');
        border: 1px solid dt('button.help.hover.border.color');
        color: dt('button.help.hover.color');
    }

    .p-button-help:not(:disabled):active {
        background: dt('button.help.active.background');
        border: 1px solid dt('button.help.active.border.color');
        color: dt('button.help.active.color');
    }

    .p-button-help:focus-visible {
        outline-color: dt('button.help.focus.ring.color');
        box-shadow: dt('button.help.focus.ring.shadow');
    }

    .p-button-danger {
        background: dt('button.danger.background');
        border: 1px solid dt('button.danger.border.color');
        color: dt('button.danger.color');
    }

    .p-button-danger:not(:disabled):hover {
        background: dt('button.danger.hover.background');
        border: 1px solid dt('button.danger.hover.border.color');
        color: dt('button.danger.hover.color');
    }

    .p-button-danger:not(:disabled):active {
        background: dt('button.danger.active.background');
        border: 1px solid dt('button.danger.active.border.color');
        color: dt('button.danger.active.color');
    }

    .p-button-danger:focus-visible {
        outline-color: dt('button.danger.focus.ring.color');
        box-shadow: dt('button.danger.focus.ring.shadow');
    }

    .p-button-contrast {
        background: dt('button.contrast.background');
        border: 1px solid dt('button.contrast.border.color');
        color: dt('button.contrast.color');
    }

    .p-button-contrast:not(:disabled):hover {
        background: dt('button.contrast.hover.background');
        border: 1px solid dt('button.contrast.hover.border.color');
        color: dt('button.contrast.hover.color');
    }

    .p-button-contrast:not(:disabled):active {
        background: dt('button.contrast.active.background');
        border: 1px solid dt('button.contrast.active.border.color');
        color: dt('button.contrast.active.color');
    }

    .p-button-contrast:focus-visible {
        outline-color: dt('button.contrast.focus.ring.color');
        box-shadow: dt('button.contrast.focus.ring.shadow');
    }

    .p-button-outlined {
        background: transparent;
        border-color: dt('button.outlined.primary.border.color');
        color: dt('button.outlined.primary.color');
    }

    .p-button-outlined:not(:disabled):hover {
        background: dt('button.outlined.primary.hover.background');
        border-color: dt('button.outlined.primary.border.color');
        color: dt('button.outlined.primary.color');
    }

    .p-button-outlined:not(:disabled):active {
        background: dt('button.outlined.primary.active.background');
        border-color: dt('button.outlined.primary.border.color');
        color: dt('button.outlined.primary.color');
    }

    .p-button-outlined.p-button-secondary {
        border-color: dt('button.outlined.secondary.border.color');
        color: dt('button.outlined.secondary.color');
    }

    .p-button-outlined.p-button-secondary:not(:disabled):hover {
        background: dt('button.outlined.secondary.hover.background');
        border-color: dt('button.outlined.secondary.border.color');
        color: dt('button.outlined.secondary.color');
    }

    .p-button-outlined.p-button-secondary:not(:disabled):active {
        background: dt('button.outlined.secondary.active.background');
        border-color: dt('button.outlined.secondary.border.color');
        color: dt('button.outlined.secondary.color');
    }

    .p-button-outlined.p-button-success {
        border-color: dt('button.outlined.success.border.color');
        color: dt('button.outlined.success.color');
    }

    .p-button-outlined.p-button-success:not(:disabled):hover {
        background: dt('button.outlined.success.hover.background');
        border-color: dt('button.outlined.success.border.color');
        color: dt('button.outlined.success.color');
    }

    .p-button-outlined.p-button-success:not(:disabled):active {
        background: dt('button.outlined.success.active.background');
        border-color: dt('button.outlined.success.border.color');
        color: dt('button.outlined.success.color');
    }

    .p-button-outlined.p-button-info {
        border-color: dt('button.outlined.info.border.color');
        color: dt('button.outlined.info.color');
    }

    .p-button-outlined.p-button-info:not(:disabled):hover {
        background: dt('button.outlined.info.hover.background');
        border-color: dt('button.outlined.info.border.color');
        color: dt('button.outlined.info.color');
    }

    .p-button-outlined.p-button-info:not(:disabled):active {
        background: dt('button.outlined.info.active.background');
        border-color: dt('button.outlined.info.border.color');
        color: dt('button.outlined.info.color');
    }

    .p-button-outlined.p-button-warn {
        border-color: dt('button.outlined.warn.border.color');
        color: dt('button.outlined.warn.color');
    }

    .p-button-outlined.p-button-warn:not(:disabled):hover {
        background: dt('button.outlined.warn.hover.background');
        border-color: dt('button.outlined.warn.border.color');
        color: dt('button.outlined.warn.color');
    }

    .p-button-outlined.p-button-warn:not(:disabled):active {
        background: dt('button.outlined.warn.active.background');
        border-color: dt('button.outlined.warn.border.color');
        color: dt('button.outlined.warn.color');
    }

    .p-button-outlined.p-button-help {
        border-color: dt('button.outlined.help.border.color');
        color: dt('button.outlined.help.color');
    }

    .p-button-outlined.p-button-help:not(:disabled):hover {
        background: dt('button.outlined.help.hover.background');
        border-color: dt('button.outlined.help.border.color');
        color: dt('button.outlined.help.color');
    }

    .p-button-outlined.p-button-help:not(:disabled):active {
        background: dt('button.outlined.help.active.background');
        border-color: dt('button.outlined.help.border.color');
        color: dt('button.outlined.help.color');
    }

    .p-button-outlined.p-button-danger {
        border-color: dt('button.outlined.danger.border.color');
        color: dt('button.outlined.danger.color');
    }

    .p-button-outlined.p-button-danger:not(:disabled):hover {
        background: dt('button.outlined.danger.hover.background');
        border-color: dt('button.outlined.danger.border.color');
        color: dt('button.outlined.danger.color');
    }

    .p-button-outlined.p-button-danger:not(:disabled):active {
        background: dt('button.outlined.danger.active.background');
        border-color: dt('button.outlined.danger.border.color');
        color: dt('button.outlined.danger.color');
    }

    .p-button-outlined.p-button-contrast {
        border-color: dt('button.outlined.contrast.border.color');
        color: dt('button.outlined.contrast.color');
    }

    .p-button-outlined.p-button-contrast:not(:disabled):hover {
        background: dt('button.outlined.contrast.hover.background');
        border-color: dt('button.outlined.contrast.border.color');
        color: dt('button.outlined.contrast.color');
    }

    .p-button-outlined.p-button-contrast:not(:disabled):active {
        background: dt('button.outlined.contrast.active.background');
        border-color: dt('button.outlined.contrast.border.color');
        color: dt('button.outlined.contrast.color');
    }

    .p-button-outlined.p-button-plain {
        border-color: dt('button.outlined.plain.border.color');
        color: dt('button.outlined.plain.color');
    }

    .p-button-outlined.p-button-plain:not(:disabled):hover {
        background: dt('button.outlined.plain.hover.background');
        border-color: dt('button.outlined.plain.border.color');
        color: dt('button.outlined.plain.color');
    }

    .p-button-outlined.p-button-plain:not(:disabled):active {
        background: dt('button.outlined.plain.active.background');
        border-color: dt('button.outlined.plain.border.color');
        color: dt('button.outlined.plain.color');
    }

    .p-button-text {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.primary.color');
    }

    .p-button-text:not(:disabled):hover {
        background: dt('button.text.primary.hover.background');
        border-color: transparent;
        color: dt('button.text.primary.color');
    }

    .p-button-text:not(:disabled):active {
        background: dt('button.text.primary.active.background');
        border-color: transparent;
        color: dt('button.text.primary.color');
    }

    .p-button-text.p-button-secondary {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.secondary.color');
    }

    .p-button-text.p-button-secondary:not(:disabled):hover {
        background: dt('button.text.secondary.hover.background');
        border-color: transparent;
        color: dt('button.text.secondary.color');
    }

    .p-button-text.p-button-secondary:not(:disabled):active {
        background: dt('button.text.secondary.active.background');
        border-color: transparent;
        color: dt('button.text.secondary.color');
    }

    .p-button-text.p-button-success {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.success.color');
    }

    .p-button-text.p-button-success:not(:disabled):hover {
        background: dt('button.text.success.hover.background');
        border-color: transparent;
        color: dt('button.text.success.color');
    }

    .p-button-text.p-button-success:not(:disabled):active {
        background: dt('button.text.success.active.background');
        border-color: transparent;
        color: dt('button.text.success.color');
    }

    .p-button-text.p-button-info {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.info.color');
    }

    .p-button-text.p-button-info:not(:disabled):hover {
        background: dt('button.text.info.hover.background');
        border-color: transparent;
        color: dt('button.text.info.color');
    }

    .p-button-text.p-button-info:not(:disabled):active {
        background: dt('button.text.info.active.background');
        border-color: transparent;
        color: dt('button.text.info.color');
    }

    .p-button-text.p-button-warn {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.warn.color');
    }

    .p-button-text.p-button-warn:not(:disabled):hover {
        background: dt('button.text.warn.hover.background');
        border-color: transparent;
        color: dt('button.text.warn.color');
    }

    .p-button-text.p-button-warn:not(:disabled):active {
        background: dt('button.text.warn.active.background');
        border-color: transparent;
        color: dt('button.text.warn.color');
    }

    .p-button-text.p-button-help {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.help.color');
    }

    .p-button-text.p-button-help:not(:disabled):hover {
        background: dt('button.text.help.hover.background');
        border-color: transparent;
        color: dt('button.text.help.color');
    }

    .p-button-text.p-button-help:not(:disabled):active {
        background: dt('button.text.help.active.background');
        border-color: transparent;
        color: dt('button.text.help.color');
    }

    .p-button-text.p-button-danger {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.danger.color');
    }

    .p-button-text.p-button-danger:not(:disabled):hover {
        background: dt('button.text.danger.hover.background');
        border-color: transparent;
        color: dt('button.text.danger.color');
    }

    .p-button-text.p-button-danger:not(:disabled):active {
        background: dt('button.text.danger.active.background');
        border-color: transparent;
        color: dt('button.text.danger.color');
    }

    .p-button-text.p-button-contrast {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.contrast.color');
    }

    .p-button-text.p-button-contrast:not(:disabled):hover {
        background: dt('button.text.contrast.hover.background');
        border-color: transparent;
        color: dt('button.text.contrast.color');
    }

    .p-button-text.p-button-contrast:not(:disabled):active {
        background: dt('button.text.contrast.active.background');
        border-color: transparent;
        color: dt('button.text.contrast.color');
    }

    .p-button-text.p-button-plain {
        background: transparent;
        border-color: transparent;
        color: dt('button.text.plain.color');
    }

    .p-button-text.p-button-plain:not(:disabled):hover {
        background: dt('button.text.plain.hover.background');
        border-color: transparent;
        color: dt('button.text.plain.color');
    }

    .p-button-text.p-button-plain:not(:disabled):active {
        background: dt('button.text.plain.active.background');
        border-color: transparent;
        color: dt('button.text.plain.color');
    }

    .p-button-link {
        background: transparent;
        border-color: transparent;
        color: dt('button.link.color');
    }

    .p-button-link:not(:disabled):hover {
        background: transparent;
        border-color: transparent;
        color: dt('button.link.hover.color');
    }

    .p-button-link:not(:disabled):hover .p-button-label {
        text-decoration: underline;
    }

    .p-button-link:not(:disabled):active {
        background: transparent;
        border-color: transparent;
        color: dt('button.link.active.color');
    }
`;var oi=["content"],ii=["loadingicon"],ri=["icon"],si=["*"],to=(e,i)=>({class:e,pt:i});function ai(e,i){e&1&&He(0)}function li(e,i){if(e&1&&Et(0,"span",7),e&2){let t=H(3);M(t.cn(t.cx("loadingIcon"),"pi-spin",t.loadingIcon||(t.buttonProps==null?null:t.buttonProps.loadingIcon))),x("pBind",t.ptm("loadingIcon")),X("aria-hidden",!0)}}function di(e,i){if(e&1&&(Xt(),Et(0,"svg",8)),e&2){let t=H(3);M(t.cn(t.cx("loadingIcon"),t.cx("spinnerIcon"))),x("pBind",t.ptm("loadingIcon"))("spin",!0),X("aria-hidden",!0)}}function ui(e,i){if(e&1&&(te(0),lt(1,li,1,4,"span",3)(2,di,1,5,"svg",6),ee()),e&2){let t=H(2);$(),x("ngIf",t.loadingIcon||(t.buttonProps==null?null:t.buttonProps.loadingIcon)),$(),x("ngIf",!(t.loadingIcon||t.buttonProps!=null&&t.buttonProps.loadingIcon))}}function ci(e,i){}function pi(e,i){if(e&1&&lt(0,ci,0,0,"ng-template",9),e&2){let t=H(2);x("ngIf",t.loadingIconTemplate||t._loadingIconTemplate)}}function hi(e,i){if(e&1&&(te(0),lt(1,ui,3,2,"ng-container",2)(2,pi,1,1,null,5),ee()),e&2){let t=H();$(),x("ngIf",!t.loadingIconTemplate&&!t._loadingIconTemplate),$(),x("ngTemplateOutlet",t.loadingIconTemplate||t._loadingIconTemplate)("ngTemplateOutletContext",be(3,to,t.cx("loadingIcon"),t.ptm("loadingIcon")))}}function bi(e,i){if(e&1&&Et(0,"span",7),e&2){let t=H(2);M(t.cn(t.cx("icon"),t.icon||(t.buttonProps==null?null:t.buttonProps.icon))),x("pBind",t.ptm("icon")),X("data-p",t.dataIconP)}}function fi(e,i){}function gi(e,i){if(e&1&&lt(0,fi,0,0,"ng-template",9),e&2){let t=H(2);x("ngIf",!t.icon&&(t.iconTemplate||t._iconTemplate))}}function mi(e,i){if(e&1&&(te(0),lt(1,bi,1,4,"span",3)(2,gi,1,1,null,5),ee()),e&2){let t=H();$(),x("ngIf",(t.icon||(t.buttonProps==null?null:t.buttonProps.icon))&&!t.iconTemplate&&!t._iconTemplate),$(),x("ngTemplateOutlet",t.iconTemplate||t._iconTemplate)("ngTemplateOutletContext",be(3,to,t.cx("icon"),t.ptm("icon")))}}function yi(e,i){if(e&1&&(de(0,"span",7),ne(1),ue()),e&2){let t=H();M(t.cx("label")),x("pBind",t.ptm("label")),X("aria-hidden",(t.icon||(t.buttonProps==null?null:t.buttonProps.icon))&&!(t.label||t.buttonProps!=null&&t.buttonProps.label))("data-p",t.dataLabelP),$(),oe(t.label||(t.buttonProps==null?null:t.buttonProps.label))}}function vi(e,i){if(e&1&&Et(0,"p-badge",10),e&2){let t=H();x("value",t.badge||(t.buttonProps==null?null:t.buttonProps.badge))("severity",t.badgeSeverity||(t.buttonProps==null?null:t.buttonProps.badgeSeverity))("pt",t.ptm("pcBadge"))("unstyled",t.unstyled())}}var Si={root:({instance:e})=>["p-button p-component",{"p-button-icon-only":e.hasIcon&&!e.label&&!e.buttonProps?.label&&!e.badge,"p-button-vertical":(e.iconPos==="top"||e.iconPos==="bottom")&&e.label,"p-button-loading":e.loading||e.buttonProps?.loading,"p-button-link":e.link||e.buttonProps?.link,[`p-button-${e.severity||e.buttonProps?.severity}`]:e.severity||e.buttonProps?.severity,"p-button-raised":e.raised||e.buttonProps?.raised,"p-button-rounded":e.rounded||e.buttonProps?.rounded,"p-button-text":e.text||e.variant==="text"||e.buttonProps?.text||e.buttonProps?.variant==="text","p-button-outlined":e.outlined||e.variant==="outlined"||e.buttonProps?.outlined||e.buttonProps?.variant==="outlined","p-button-sm":e.size==="small"||e.buttonProps?.size==="small","p-button-lg":e.size==="large"||e.buttonProps?.size==="large","p-button-plain":e.plain||e.buttonProps?.plain,"p-button-fluid":e.hasFluid}],loadingIcon:"p-button-loading-icon",icon:({instance:e})=>["p-button-icon",{[`p-button-icon-${e.iconPos||e.buttonProps?.iconPos}`]:e.label||e.buttonProps?.label,"p-button-icon-left":(e.iconPos==="left"||e.buttonProps?.iconPos==="left")&&e.label||e.buttonProps?.label,"p-button-icon-right":(e.iconPos==="right"||e.buttonProps?.iconPos==="right")&&e.label||e.buttonProps?.label,"p-button-icon-top":(e.iconPos==="top"||e.buttonProps?.iconPos==="top")&&e.label||e.buttonProps?.label,"p-button-icon-bottom":(e.iconPos==="bottom"||e.buttonProps?.iconPos==="bottom")&&e.label||e.buttonProps?.label},e.icon,e.buttonProps?.icon],spinnerIcon:({instance:e})=>Object.entries(e.cx("icon")).filter(([,i])=>!!i).reduce((i,[t])=>i+` ${t}`,"p-button-loading-icon"),label:"p-button-label"},Zn=(()=>{class e extends I{name="button";style=Xn;classes=Si;static \u0275fac=(()=>{let t;return function(o){return(t||(t=C(e)))(o||e)}})();static \u0275prov=T({token:e,factory:e.\u0275fac})}return e})();var Jn=new Q("BUTTON_INSTANCE");var wi=(()=>{class e extends V{componentName="Button";hostName="";$pcButton=f(Jn,{optional:!0,skipSelf:!0})??void 0;bindDirectiveInstance=f(A,{self:!0});_componentStyle=f(Zn);onAfterViewChecked(){this.bindDirectiveInstance.setAttrs(this.ptm("host"))}type="button";badge;disabled;raised=!1;rounded=!1;text=!1;plain=!1;outlined=!1;link=!1;tabindex;size;variant;style;styleClass;badgeClass;badgeSeverity="secondary";ariaLabel;autofocus;iconPos="left";icon;label;loading=!1;loadingIcon;severity;buttonProps;fluid=_(void 0,{transform:B});onClick=new Zt;onFocus=new Zt;onBlur=new Zt;contentTemplate;loadingIconTemplate;iconTemplate;templates;pcFluid=f(Wn,{optional:!0,host:!0,skipSelf:!0});get hasFluid(){return this.fluid()??!!this.pcFluid}get hasIcon(){return this.icon||this.buttonProps?.icon||this.iconTemplate||this._iconTemplate||this.loadingIcon||this.loadingIconTemplate||this._loadingIconTemplate}_contentTemplate;_iconTemplate;_loadingIconTemplate;onAfterContentInit(){this.templates?.forEach(t=>{switch(t.getType()){case"content":this._contentTemplate=t.template;break;case"icon":this._iconTemplate=t.template;break;case"loadingicon":this._loadingIconTemplate=t.template;break;default:this._contentTemplate=t.template;break}})}get dataP(){return this.cn({[this.size]:this.size,"icon-only":this.hasIcon&&!this.label&&!this.badge,loading:this.loading,fluid:this.hasFluid,rounded:this.rounded,raised:this.raised,outlined:this.outlined||this.variant==="outlined",text:this.text||this.variant==="text",link:this.link,vertical:(this.iconPos==="top"||this.iconPos==="bottom")&&this.label})}get dataIconP(){return this.cn({[this.iconPos]:this.iconPos,[this.size]:this.size})}get dataLabelP(){return this.cn({[this.size]:this.size,"icon-only":this.hasIcon&&!this.label&&!this.badge})}static \u0275fac=(()=>{let t;return function(o){return(t||(t=C(e)))(o||e)}})();static \u0275cmp=K({type:e,selectors:[["p-button"]],contentQueries:function(n,o,r){if(n&1&&Ge(r,oi,5)(r,ii,5)(r,ri,5)(r,rn,4),n&2){let s;Pt(s=_t())&&(o.contentTemplate=s.first),Pt(s=_t())&&(o.loadingIconTemplate=s.first),Pt(s=_t())&&(o.iconTemplate=s.first),Pt(s=_t())&&(o.templates=s)}},inputs:{hostName:"hostName",type:"type",badge:"badge",disabled:[2,"disabled","disabled",B],raised:[2,"raised","raised",B],rounded:[2,"rounded","rounded",B],text:[2,"text","text",B],plain:[2,"plain","plain",B],outlined:[2,"outlined","outlined",B],link:[2,"link","link",B],tabindex:[2,"tabindex","tabindex",Ye],size:"size",variant:"variant",style:"style",styleClass:"styleClass",badgeClass:"badgeClass",badgeSeverity:"badgeSeverity",ariaLabel:"ariaLabel",autofocus:[2,"autofocus","autofocus",B],iconPos:"iconPos",icon:"icon",label:"label",loading:[2,"loading","loading",B],loadingIcon:"loadingIcon",severity:"severity",buttonProps:"buttonProps",fluid:[1,"fluid"]},outputs:{onClick:"onClick",onFocus:"onFocus",onBlur:"onBlur"},features:[R([Zn,{provide:Jn,useExisting:e},{provide:ct,useExisting:e}]),bt([A]),D],ngContentSelectors:si,decls:7,vars:17,consts:[["pRipple","",3,"click","focus","blur","ngStyle","disabled","pAutoFocus","pBind"],[4,"ngTemplateOutlet"],[4,"ngIf"],[3,"class","pBind",4,"ngIf"],[3,"value","severity","pt","unstyled",4,"ngIf"],[4,"ngTemplateOutlet","ngTemplateOutletContext"],["data-p-icon","spinner",3,"class","pBind","spin",4,"ngIf"],[3,"pBind"],["data-p-icon","spinner",3,"pBind","spin"],[3,"ngIf"],[3,"value","severity","pt","unstyled"]],template:function(n,o){n&1&&(ft(),de(0,"button",0),Ue("click",function(s){return o.onClick.emit(s)})("focus",function(s){return o.onFocus.emit(s)})("blur",function(s){return o.onBlur.emit(s)}),gt(1),lt(2,ai,1,0,"ng-container",1)(3,hi,3,6,"ng-container",2)(4,mi,3,6,"ng-container",2)(5,yi,2,6,"span",3)(6,vi,1,4,"p-badge",4),ue()),n&2&&(M(o.cn(o.cx("root"),o.styleClass,o.buttonProps==null?null:o.buttonProps.styleClass)),x("ngStyle",o.style||(o.buttonProps==null?null:o.buttonProps.style))("disabled",o.disabled||o.loading||(o.buttonProps==null?null:o.buttonProps.disabled))("pAutoFocus",o.autofocus||(o.buttonProps==null?null:o.buttonProps.autofocus))("pBind",o.ptm("root")),X("type",o.type||(o.buttonProps==null?null:o.buttonProps.type))("aria-label",o.ariaLabel||(o.buttonProps==null?null:o.buttonProps.ariaLabel))("tabindex",o.tabindex||(o.buttonProps==null?null:o.buttonProps.tabindex))("data-p",o.dataP)("data-p-disabled",o.disabled||o.loading||(o.buttonProps==null?null:o.buttonProps.disabled))("data-p-severity",o.severity||(o.buttonProps==null?null:o.buttonProps.severity)),$(2),x("ngTemplateOutlet",o.contentTemplate||o._contentTemplate),$(),x("ngIf",o.loading||(o.buttonProps==null?null:o.buttonProps.loading)),$(),x("ngIf",!(o.loading||o.buttonProps!=null&&o.buttonProps.loading)),$(),x("ngIf",!o.contentTemplate&&!o._contentTemplate&&(o.label||(o.buttonProps==null?null:o.buttonProps.label))),$(),x("ngIf",!o.contentTemplate&&!o._contentTemplate&&(o.badge||(o.buttonProps==null?null:o.buttonProps.badge))))},dependencies:[dt,Xe,Je,Ze,Yn,Ln,qn,zn,Ie,rt,A],encapsulation:2,changeDetection:0})}return e})(),Ba=(()=>{class e{static \u0275fac=function(n){return new(n||e)};static \u0275mod=j({type:e});static \u0275inj=z({imports:[dt,wi,rt,rt]})}return e})();export{an as a,It as b,at as c,un as d,cn as e,wo as f,Co as g,xo as h,ki as i,Ti as j,pn as k,Ei as l,To as m,Pi as n,Eo as o,_i as p,Po as q,Ni as r,Ii as s,$i as t,Bi as u,fn as v,Di as w,ve as x,Mi as y,Oi as z,gn as A,Se as B,Li as C,we as D,Ai as E,Fi as F,Ri as G,Vi as H,zi as I,ji as J,Hi as K,Wi as L,Ui as M,yn as N,Gi as O,Bt as P,Xi as Q,Ee as R,I as S,Er as T,ct as U,V,_e as W,jr as X,Hr as Y,On as Z,Ln as _,Zr as $,A as aa,An as ba,Ie as ca,zn as da,Wn as ea,Gn as fa,qn as ga,Yn as ha,na as ia,wi as ja,Ba as ka};
