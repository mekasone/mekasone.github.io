(function(){const s=document.createElement("link").relList;if(s&&s.supports&&s.supports("modulepreload"))return;for(const c of document.querySelectorAll('link[rel="modulepreload"]'))o(c);new MutationObserver(c=>{for(const d of c)if(d.type==="childList")for(const h of d.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&o(h)}).observe(document,{childList:!0,subtree:!0});function r(c){const d={};return c.integrity&&(d.integrity=c.integrity),c.referrerPolicy&&(d.referrerPolicy=c.referrerPolicy),c.crossOrigin==="use-credentials"?d.credentials="include":c.crossOrigin==="anonymous"?d.credentials="omit":d.credentials="same-origin",d}function o(c){if(c.ep)return;c.ep=!0;const d=r(c);fetch(c.href,d)}})();var qu={exports:{}},ms={};var up;function Kv(){if(up)return ms;up=1;var i=Symbol.for("react.transitional.element"),s=Symbol.for("react.fragment");function r(o,c,d){var h=null;if(d!==void 0&&(h=""+d),c.key!==void 0&&(h=""+c.key),"key"in c){d={};for(var y in c)y!=="key"&&(d[y]=c[y])}else d=c;return c=d.ref,{$$typeof:i,type:o,key:h,ref:c!==void 0?c:null,props:d}}return ms.Fragment=s,ms.jsx=r,ms.jsxs=r,ms}var cp;function Qv(){return cp||(cp=1,qu.exports=Kv()),qu.exports}var f=Qv(),Xu={exports:{}},ps={},Pu={exports:{}},Zu={};var fp;function Fv(){return fp||(fp=1,(function(i){function s(z,F){var J=z.length;z.push(F);t:for(;0<J;){var ft=J-1>>>1,A=z[ft];if(0<c(A,F))z[ft]=F,z[J]=A,J=ft;else break t}}function r(z){return z.length===0?null:z[0]}function o(z){if(z.length===0)return null;var F=z[0],J=z.pop();if(J!==F){z[0]=J;t:for(var ft=0,A=z.length,P=A>>>1;ft<P;){var W=2*(ft+1)-1,O=z[W],B=W+1,I=z[B];if(0>c(O,J))B<A&&0>c(I,O)?(z[ft]=I,z[B]=J,ft=B):(z[ft]=O,z[W]=J,ft=W);else if(B<A&&0>c(I,J))z[ft]=I,z[B]=J,ft=B;else break t}}return F}function c(z,F){var J=z.sortIndex-F.sortIndex;return J!==0?J:z.id-F.id}if(i.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var d=performance;i.unstable_now=function(){return d.now()}}else{var h=Date,y=h.now();i.unstable_now=function(){return h.now()-y}}var x=[],p=[],v=1,b=null,T=3,U=!1,C=!1,H=!1,V=!1,G=typeof setTimeout=="function"?setTimeout:null,q=typeof clearTimeout=="function"?clearTimeout:null,_=typeof setImmediate<"u"?setImmediate:null;function k(z){for(var F=r(p);F!==null;){if(F.callback===null)o(p);else if(F.startTime<=z)o(p),F.sortIndex=F.expirationTime,s(x,F);else break;F=r(p)}}function Z(z){if(H=!1,k(z),!C)if(r(x)!==null)C=!0,nt||(nt=!0,ht());else{var F=r(p);F!==null&&At(Z,F.startTime-z)}}var nt=!1,at=-1,Q=5,lt=-1;function it(){return V?!0:!(i.unstable_now()-lt<Q)}function ut(){if(V=!1,nt){var z=i.unstable_now();lt=z;var F=!0;try{t:{C=!1,H&&(H=!1,q(at),at=-1),U=!0;var J=T;try{e:{for(k(z),b=r(x);b!==null&&!(b.expirationTime>z&&it());){var ft=b.callback;if(typeof ft=="function"){b.callback=null,T=b.priorityLevel;var A=ft(b.expirationTime<=z);if(z=i.unstable_now(),typeof A=="function"){b.callback=A,k(z),F=!0;break e}b===r(x)&&o(x),k(z)}else o(x);b=r(x)}if(b!==null)F=!0;else{var P=r(p);P!==null&&At(Z,P.startTime-z),F=!1}}break t}finally{b=null,T=J,U=!1}F=void 0}}finally{F?ht():nt=!1}}}var ht;if(typeof _=="function")ht=function(){_(ut)};else if(typeof MessageChannel<"u"){var Xt=new MessageChannel,Ot=Xt.port2;Xt.port1.onmessage=ut,ht=function(){Ot.postMessage(null)}}else ht=function(){G(ut,0)};function At(z,F){at=G(function(){z(i.unstable_now())},F)}i.unstable_IdlePriority=5,i.unstable_ImmediatePriority=1,i.unstable_LowPriority=4,i.unstable_NormalPriority=3,i.unstable_Profiling=null,i.unstable_UserBlockingPriority=2,i.unstable_cancelCallback=function(z){z.callback=null},i.unstable_forceFrameRate=function(z){0>z||125<z?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Q=0<z?Math.floor(1e3/z):5},i.unstable_getCurrentPriorityLevel=function(){return T},i.unstable_next=function(z){switch(T){case 1:case 2:case 3:var F=3;break;default:F=T}var J=T;T=F;try{return z()}finally{T=J}},i.unstable_requestPaint=function(){V=!0},i.unstable_runWithPriority=function(z,F){switch(z){case 1:case 2:case 3:case 4:case 5:break;default:z=3}var J=T;T=z;try{return F()}finally{T=J}},i.unstable_scheduleCallback=function(z,F,J){var ft=i.unstable_now();switch(typeof J=="object"&&J!==null?(J=J.delay,J=typeof J=="number"&&0<J?ft+J:ft):J=ft,z){case 1:var A=-1;break;case 2:A=250;break;case 5:A=1073741823;break;case 4:A=1e4;break;default:A=5e3}return A=J+A,z={id:v++,callback:F,priorityLevel:z,startTime:J,expirationTime:A,sortIndex:-1},J>ft?(z.sortIndex=J,s(p,z),r(x)===null&&z===r(p)&&(H?(q(at),at=-1):H=!0,At(Z,J-ft))):(z.sortIndex=A,s(x,z),C||U||(C=!0,nt||(nt=!0,ht()))),z},i.unstable_shouldYield=it,i.unstable_wrapCallback=function(z){var F=T;return function(){var J=T;T=F;try{return z.apply(this,arguments)}finally{T=J}}}})(Zu)),Zu}var hp;function Jv(){return hp||(hp=1,Pu.exports=Fv()),Pu.exports}var Ku={exports:{}},dt={};var dp;function Wv(){if(dp)return dt;dp=1;var i=Symbol.for("react.transitional.element"),s=Symbol.for("react.portal"),r=Symbol.for("react.fragment"),o=Symbol.for("react.strict_mode"),c=Symbol.for("react.profiler"),d=Symbol.for("react.consumer"),h=Symbol.for("react.context"),y=Symbol.for("react.forward_ref"),x=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),b=Symbol.iterator;function T(A){return A===null||typeof A!="object"?null:(A=b&&A[b]||A["@@iterator"],typeof A=="function"?A:null)}var U={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},C=Object.assign,H={};function V(A,P,W){this.props=A,this.context=P,this.refs=H,this.updater=W||U}V.prototype.isReactComponent={},V.prototype.setState=function(A,P){if(typeof A!="object"&&typeof A!="function"&&A!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,A,P,"setState")},V.prototype.forceUpdate=function(A){this.updater.enqueueForceUpdate(this,A,"forceUpdate")};function G(){}G.prototype=V.prototype;function q(A,P,W){this.props=A,this.context=P,this.refs=H,this.updater=W||U}var _=q.prototype=new G;_.constructor=q,C(_,V.prototype),_.isPureReactComponent=!0;var k=Array.isArray,Z={H:null,A:null,T:null,S:null,V:null},nt=Object.prototype.hasOwnProperty;function at(A,P,W,O,B,I){return W=I.ref,{$$typeof:i,type:A,key:P,ref:W!==void 0?W:null,props:I}}function Q(A,P){return at(A.type,P,void 0,void 0,void 0,A.props)}function lt(A){return typeof A=="object"&&A!==null&&A.$$typeof===i}function it(A){var P={"=":"=0",":":"=2"};return"$"+A.replace(/[=:]/g,function(W){return P[W]})}var ut=/\/+/g;function ht(A,P){return typeof A=="object"&&A!==null&&A.key!=null?it(""+A.key):P.toString(36)}function Xt(){}function Ot(A){switch(A.status){case"fulfilled":return A.value;case"rejected":throw A.reason;default:switch(typeof A.status=="string"?A.then(Xt,Xt):(A.status="pending",A.then(function(P){A.status==="pending"&&(A.status="fulfilled",A.value=P)},function(P){A.status==="pending"&&(A.status="rejected",A.reason=P)})),A.status){case"fulfilled":return A.value;case"rejected":throw A.reason}}throw A}function At(A,P,W,O,B){var I=typeof A;(I==="undefined"||I==="boolean")&&(A=null);var $=!1;if(A===null)$=!0;else switch(I){case"bigint":case"string":case"number":$=!0;break;case"object":switch(A.$$typeof){case i:case s:$=!0;break;case v:return $=A._init,At($(A._payload),P,W,O,B)}}if($)return B=B(A),$=O===""?"."+ht(A,0):O,k(B)?(W="",$!=null&&(W=$.replace(ut,"$&/")+"/"),At(B,P,W,"",function($t){return $t})):B!=null&&(lt(B)&&(B=Q(B,W+(B.key==null||A&&A.key===B.key?"":(""+B.key).replace(ut,"$&/")+"/")+$)),P.push(B)),1;$=0;var Tt=O===""?".":O+":";if(k(A))for(var xt=0;xt<A.length;xt++)O=A[xt],I=Tt+ht(O,xt),$+=At(O,P,W,I,B);else if(xt=T(A),typeof xt=="function")for(A=xt.call(A),xt=0;!(O=A.next()).done;)O=O.value,I=Tt+ht(O,xt++),$+=At(O,P,W,I,B);else if(I==="object"){if(typeof A.then=="function")return At(Ot(A),P,W,O,B);throw P=String(A),Error("Objects are not valid as a React child (found: "+(P==="[object Object]"?"object with keys {"+Object.keys(A).join(", ")+"}":P)+"). If you meant to render a collection of children, use an array instead.")}return $}function z(A,P,W){if(A==null)return A;var O=[],B=0;return At(A,O,"","",function(I){return P.call(W,I,B++)}),O}function F(A){if(A._status===-1){var P=A._result;P=P(),P.then(function(W){(A._status===0||A._status===-1)&&(A._status=1,A._result=W)},function(W){(A._status===0||A._status===-1)&&(A._status=2,A._result=W)}),A._status===-1&&(A._status=0,A._result=P)}if(A._status===1)return A._result.default;throw A._result}var J=typeof reportError=="function"?reportError:function(A){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var P=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof A=="object"&&A!==null&&typeof A.message=="string"?String(A.message):String(A),error:A});if(!window.dispatchEvent(P))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",A);return}console.error(A)};function ft(){}return dt.Children={map:z,forEach:function(A,P,W){z(A,function(){P.apply(this,arguments)},W)},count:function(A){var P=0;return z(A,function(){P++}),P},toArray:function(A){return z(A,function(P){return P})||[]},only:function(A){if(!lt(A))throw Error("React.Children.only expected to receive a single React element child.");return A}},dt.Component=V,dt.Fragment=r,dt.Profiler=c,dt.PureComponent=q,dt.StrictMode=o,dt.Suspense=x,dt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Z,dt.__COMPILER_RUNTIME={__proto__:null,c:function(A){return Z.H.useMemoCache(A)}},dt.cache=function(A){return function(){return A.apply(null,arguments)}},dt.cloneElement=function(A,P,W){if(A==null)throw Error("The argument must be a React element, but you passed "+A+".");var O=C({},A.props),B=A.key,I=void 0;if(P!=null)for($ in P.ref!==void 0&&(I=void 0),P.key!==void 0&&(B=""+P.key),P)!nt.call(P,$)||$==="key"||$==="__self"||$==="__source"||$==="ref"&&P.ref===void 0||(O[$]=P[$]);var $=arguments.length-2;if($===1)O.children=W;else if(1<$){for(var Tt=Array($),xt=0;xt<$;xt++)Tt[xt]=arguments[xt+2];O.children=Tt}return at(A.type,B,void 0,void 0,I,O)},dt.createContext=function(A){return A={$$typeof:h,_currentValue:A,_currentValue2:A,_threadCount:0,Provider:null,Consumer:null},A.Provider=A,A.Consumer={$$typeof:d,_context:A},A},dt.createElement=function(A,P,W){var O,B={},I=null;if(P!=null)for(O in P.key!==void 0&&(I=""+P.key),P)nt.call(P,O)&&O!=="key"&&O!=="__self"&&O!=="__source"&&(B[O]=P[O]);var $=arguments.length-2;if($===1)B.children=W;else if(1<$){for(var Tt=Array($),xt=0;xt<$;xt++)Tt[xt]=arguments[xt+2];B.children=Tt}if(A&&A.defaultProps)for(O in $=A.defaultProps,$)B[O]===void 0&&(B[O]=$[O]);return at(A,I,void 0,void 0,null,B)},dt.createRef=function(){return{current:null}},dt.forwardRef=function(A){return{$$typeof:y,render:A}},dt.isValidElement=lt,dt.lazy=function(A){return{$$typeof:v,_payload:{_status:-1,_result:A},_init:F}},dt.memo=function(A,P){return{$$typeof:p,type:A,compare:P===void 0?null:P}},dt.startTransition=function(A){var P=Z.T,W={};Z.T=W;try{var O=A(),B=Z.S;B!==null&&B(W,O),typeof O=="object"&&O!==null&&typeof O.then=="function"&&O.then(ft,J)}catch(I){J(I)}finally{Z.T=P}},dt.unstable_useCacheRefresh=function(){return Z.H.useCacheRefresh()},dt.use=function(A){return Z.H.use(A)},dt.useActionState=function(A,P,W){return Z.H.useActionState(A,P,W)},dt.useCallback=function(A,P){return Z.H.useCallback(A,P)},dt.useContext=function(A){return Z.H.useContext(A)},dt.useDebugValue=function(){},dt.useDeferredValue=function(A,P){return Z.H.useDeferredValue(A,P)},dt.useEffect=function(A,P,W){var O=Z.H;if(typeof W=="function")throw Error("useEffect CRUD overload is not enabled in this build of React.");return O.useEffect(A,P)},dt.useId=function(){return Z.H.useId()},dt.useImperativeHandle=function(A,P,W){return Z.H.useImperativeHandle(A,P,W)},dt.useInsertionEffect=function(A,P){return Z.H.useInsertionEffect(A,P)},dt.useLayoutEffect=function(A,P){return Z.H.useLayoutEffect(A,P)},dt.useMemo=function(A,P){return Z.H.useMemo(A,P)},dt.useOptimistic=function(A,P){return Z.H.useOptimistic(A,P)},dt.useReducer=function(A,P,W){return Z.H.useReducer(A,P,W)},dt.useRef=function(A){return Z.H.useRef(A)},dt.useState=function(A){return Z.H.useState(A)},dt.useSyncExternalStore=function(A,P,W){return Z.H.useSyncExternalStore(A,P,W)},dt.useTransition=function(){return Z.H.useTransition()},dt.version="19.1.0",dt}var mp;function Lc(){return mp||(mp=1,Ku.exports=Wv()),Ku.exports}var Qu={exports:{}},le={};var pp;function $v(){if(pp)return le;pp=1;var i=Lc();function s(x){var p="https://react.dev/errors/"+x;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var v=2;v<arguments.length;v++)p+="&args[]="+encodeURIComponent(arguments[v])}return"Minified React error #"+x+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function r(){}var o={d:{f:r,r:function(){throw Error(s(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},c=Symbol.for("react.portal");function d(x,p,v){var b=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:c,key:b==null?null:""+b,children:x,containerInfo:p,implementation:v}}var h=i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function y(x,p){if(x==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return le.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=o,le.createPortal=function(x,p){var v=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(s(299));return d(x,p,null,v)},le.flushSync=function(x){var p=h.T,v=o.p;try{if(h.T=null,o.p=2,x)return x()}finally{h.T=p,o.p=v,o.d.f()}},le.preconnect=function(x,p){typeof x=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,o.d.C(x,p))},le.prefetchDNS=function(x){typeof x=="string"&&o.d.D(x)},le.preinit=function(x,p){if(typeof x=="string"&&p&&typeof p.as=="string"){var v=p.as,b=y(v,p.crossOrigin),T=typeof p.integrity=="string"?p.integrity:void 0,U=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;v==="style"?o.d.S(x,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:b,integrity:T,fetchPriority:U}):v==="script"&&o.d.X(x,{crossOrigin:b,integrity:T,fetchPriority:U,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},le.preinitModule=function(x,p){if(typeof x=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var v=y(p.as,p.crossOrigin);o.d.M(x,{crossOrigin:v,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0})}}else p==null&&o.d.M(x)},le.preload=function(x,p){if(typeof x=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var v=p.as,b=y(v,p.crossOrigin);o.d.L(x,v,{crossOrigin:b,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},le.preloadModule=function(x,p){if(typeof x=="string")if(p){var v=y(p.as,p.crossOrigin);o.d.m(x,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:v,integrity:typeof p.integrity=="string"?p.integrity:void 0})}else o.d.m(x)},le.requestFormReset=function(x){o.d.r(x)},le.unstable_batchedUpdates=function(x,p){return x(p)},le.useFormState=function(x,p,v){return h.H.useFormState(x,p,v)},le.useFormStatus=function(){return h.H.useHostTransitionStatus()},le.version="19.1.0",le}var yp;function Iv(){if(yp)return Qu.exports;yp=1;function i(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i)}catch(s){console.error(s)}}return i(),Qu.exports=$v(),Qu.exports}var gp;function t1(){if(gp)return ps;gp=1;var i=Jv(),s=Lc(),r=Iv();function o(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function c(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function d(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,(e.flags&4098)!==0&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function h(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function y(t){if(d(t)!==t)throw Error(o(188))}function x(t){var e=t.alternate;if(!e){if(e=d(t),e===null)throw Error(o(188));return e!==t?null:t}for(var n=t,a=e;;){var l=n.return;if(l===null)break;var u=l.alternate;if(u===null){if(a=l.return,a!==null){n=a;continue}break}if(l.child===u.child){for(u=l.child;u;){if(u===n)return y(l),t;if(u===a)return y(l),e;u=u.sibling}throw Error(o(188))}if(n.return!==a.return)n=l,a=u;else{for(var m=!1,g=l.child;g;){if(g===n){m=!0,n=l,a=u;break}if(g===a){m=!0,a=l,n=u;break}g=g.sibling}if(!m){for(g=u.child;g;){if(g===n){m=!0,n=u,a=l;break}if(g===a){m=!0,a=u,n=l;break}g=g.sibling}if(!m)throw Error(o(189))}}if(n.alternate!==a)throw Error(o(190))}if(n.tag!==3)throw Error(o(188));return n.stateNode.current===n?t:e}function p(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=p(t),e!==null)return e;t=t.sibling}return null}var v=Object.assign,b=Symbol.for("react.element"),T=Symbol.for("react.transitional.element"),U=Symbol.for("react.portal"),C=Symbol.for("react.fragment"),H=Symbol.for("react.strict_mode"),V=Symbol.for("react.profiler"),G=Symbol.for("react.provider"),q=Symbol.for("react.consumer"),_=Symbol.for("react.context"),k=Symbol.for("react.forward_ref"),Z=Symbol.for("react.suspense"),nt=Symbol.for("react.suspense_list"),at=Symbol.for("react.memo"),Q=Symbol.for("react.lazy"),lt=Symbol.for("react.activity"),it=Symbol.for("react.memo_cache_sentinel"),ut=Symbol.iterator;function ht(t){return t===null||typeof t!="object"?null:(t=ut&&t[ut]||t["@@iterator"],typeof t=="function"?t:null)}var Xt=Symbol.for("react.client.reference");function Ot(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Xt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case C:return"Fragment";case V:return"Profiler";case H:return"StrictMode";case Z:return"Suspense";case nt:return"SuspenseList";case lt:return"Activity"}if(typeof t=="object")switch(t.$$typeof){case U:return"Portal";case _:return(t.displayName||"Context")+".Provider";case q:return(t._context.displayName||"Context")+".Consumer";case k:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case at:return e=t.displayName||null,e!==null?e:Ot(t.type)||"Memo";case Q:e=t._payload,t=t._init;try{return Ot(t(e))}catch{}}return null}var At=Array.isArray,z=s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,F=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,J={pending:!1,data:null,method:null,action:null},ft=[],A=-1;function P(t){return{current:t}}function W(t){0>A||(t.current=ft[A],ft[A]=null,A--)}function O(t,e){A++,ft[A]=t.current,t.current=e}var B=P(null),I=P(null),$=P(null),Tt=P(null);function xt(t,e){switch(O($,e),O(I,t),O(B,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?_m(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=_m(e),t=Lm(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}W(B),O(B,t)}function $t(){W(B),W(I),W($)}function ya(t){t.memoizedState!==null&&O(Tt,t);var e=B.current,n=Lm(e,t.type);e!==n&&(O(I,t),O(B,n))}function Us(t){I.current===t&&(W(B),W(I)),Tt.current===t&&(W(Tt),us._currentValue=J)}var Cr=Object.prototype.hasOwnProperty,wr=i.unstable_scheduleCallback,Rr=i.unstable_cancelCallback,E0=i.unstable_shouldYield,M0=i.unstable_requestPaint,Xe=i.unstable_now,D0=i.unstable_getCurrentPriorityLevel,gf=i.unstable_ImmediatePriority,xf=i.unstable_UserBlockingPriority,Vs=i.unstable_NormalPriority,C0=i.unstable_LowPriority,vf=i.unstable_IdlePriority,w0=i.log,R0=i.unstable_setDisableYieldValue,ga=null,ye=null;function vn(t){if(typeof w0=="function"&&R0(t),ye&&typeof ye.setStrictMode=="function")try{ye.setStrictMode(ga,t)}catch{}}var ge=Math.clz32?Math.clz32:z0,N0=Math.log,O0=Math.LN2;function z0(t){return t>>>=0,t===0?32:31-(N0(t)/O0|0)|0}var Bs=256,_s=4194304;function Qn(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194048;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function Ls(t,e,n){var a=t.pendingLanes;if(a===0)return 0;var l=0,u=t.suspendedLanes,m=t.pingedLanes;t=t.warmLanes;var g=a&134217727;return g!==0?(a=g&~u,a!==0?l=Qn(a):(m&=g,m!==0?l=Qn(m):n||(n=g&~t,n!==0&&(l=Qn(n))))):(g=a&~u,g!==0?l=Qn(g):m!==0?l=Qn(m):n||(n=a&~t,n!==0&&(l=Qn(n)))),l===0?0:e!==0&&e!==l&&(e&u)===0&&(u=l&-l,n=e&-e,u>=n||u===32&&(n&4194048)!==0)?e:l}function xa(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function U0(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function bf(){var t=Bs;return Bs<<=1,(Bs&4194048)===0&&(Bs=256),t}function Sf(){var t=_s;return _s<<=1,(_s&62914560)===0&&(_s=4194304),t}function Nr(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function va(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function V0(t,e,n,a,l,u){var m=t.pendingLanes;t.pendingLanes=n,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=n,t.entangledLanes&=n,t.errorRecoveryDisabledLanes&=n,t.shellSuspendCounter=0;var g=t.entanglements,S=t.expirationTimes,w=t.hiddenUpdates;for(n=m&~n;0<n;){var L=31-ge(n),X=1<<L;g[L]=0,S[L]=-1;var R=w[L];if(R!==null)for(w[L]=null,L=0;L<R.length;L++){var N=R[L];N!==null&&(N.lane&=-536870913)}n&=~X}a!==0&&Tf(t,a,0),u!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=u&~(m&~e))}function Tf(t,e,n){t.pendingLanes|=e,t.suspendedLanes&=~e;var a=31-ge(e);t.entangledLanes|=e,t.entanglements[a]=t.entanglements[a]|1073741824|n&4194090}function Af(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var a=31-ge(n),l=1<<a;l&e|t[a]&e&&(t[a]|=e),n&=~l}}function Or(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function zr(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function jf(){var t=F.p;return t!==0?t:(t=window.event,t===void 0?32:ip(t.type))}function B0(t,e){var n=F.p;try{return F.p=t,e()}finally{F.p=n}}var bn=Math.random().toString(36).slice(2),ae="__reactFiber$"+bn,ce="__reactProps$"+bn,vi="__reactContainer$"+bn,Ur="__reactEvents$"+bn,_0="__reactListeners$"+bn,L0="__reactHandles$"+bn,Ef="__reactResources$"+bn,ba="__reactMarker$"+bn;function Vr(t){delete t[ae],delete t[ce],delete t[Ur],delete t[_0],delete t[L0]}function bi(t){var e=t[ae];if(e)return e;for(var n=t.parentNode;n;){if(e=n[vi]||n[ae]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=Ym(t);t!==null;){if(n=t[ae])return n;t=Ym(t)}return e}t=n,n=t.parentNode}return null}function Si(t){if(t=t[ae]||t[vi]){var e=t.tag;if(e===5||e===6||e===13||e===26||e===27||e===3)return t}return null}function Sa(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(o(33))}function Ti(t){var e=t[Ef];return e||(e=t[Ef]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function Qt(t){t[ba]=!0}var Mf=new Set,Df={};function Fn(t,e){Ai(t,e),Ai(t+"Capture",e)}function Ai(t,e){for(Df[t]=e,t=0;t<e.length;t++)Mf.add(e[t])}var G0=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Cf={},wf={};function H0(t){return Cr.call(wf,t)?!0:Cr.call(Cf,t)?!1:G0.test(t)?wf[t]=!0:(Cf[t]=!0,!1)}function Gs(t,e,n){if(H0(e))if(n===null)t.removeAttribute(e);else{switch(typeof n){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var a=e.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,""+n)}}function Hs(t,e,n){if(n===null)t.removeAttribute(e);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,""+n)}}function tn(t,e,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttributeNS(e,n,""+a)}}var Br,Rf;function ji(t){if(Br===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);Br=e&&e[1]||"",Rf=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Br+t+Rf}var _r=!1;function Lr(t,e){if(!t||_r)return"";_r=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(e){var X=function(){throw Error()};if(Object.defineProperty(X.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(X,[])}catch(N){var R=N}Reflect.construct(t,[],X)}else{try{X.call()}catch(N){R=N}t.call(X.prototype)}}else{try{throw Error()}catch(N){R=N}(X=t())&&typeof X.catch=="function"&&X.catch(function(){})}}catch(N){if(N&&R&&typeof N.stack=="string")return[N.stack,R.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var u=a.DetermineComponentFrameRoot(),m=u[0],g=u[1];if(m&&g){var S=m.split(`
`),w=g.split(`
`);for(l=a=0;a<S.length&&!S[a].includes("DetermineComponentFrameRoot");)a++;for(;l<w.length&&!w[l].includes("DetermineComponentFrameRoot");)l++;if(a===S.length||l===w.length)for(a=S.length-1,l=w.length-1;1<=a&&0<=l&&S[a]!==w[l];)l--;for(;1<=a&&0<=l;a--,l--)if(S[a]!==w[l]){if(a!==1||l!==1)do if(a--,l--,0>l||S[a]!==w[l]){var L=`
`+S[a].replace(" at new "," at ");return t.displayName&&L.includes("<anonymous>")&&(L=L.replace("<anonymous>",t.displayName)),L}while(1<=a&&0<=l);break}}}finally{_r=!1,Error.prepareStackTrace=n}return(n=t?t.displayName||t.name:"")?ji(n):""}function k0(t){switch(t.tag){case 26:case 27:case 5:return ji(t.type);case 16:return ji("Lazy");case 13:return ji("Suspense");case 19:return ji("SuspenseList");case 0:case 15:return Lr(t.type,!1);case 11:return Lr(t.type.render,!1);case 1:return Lr(t.type,!0);case 31:return ji("Activity");default:return""}}function Nf(t){try{var e="";do e+=k0(t),t=t.return;while(t);return e}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}function Me(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Of(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function Y0(t){var e=Of(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),a=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var l=n.get,u=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return l.call(this)},set:function(m){a=""+m,u.call(this,m)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return a},setValue:function(m){a=""+m},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function ks(t){t._valueTracker||(t._valueTracker=Y0(t))}function zf(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),a="";return t&&(a=Of(t)?t.checked?"true":"false":t.value),t=a,t!==n?(e.setValue(t),!0):!1}function Ys(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}var q0=/[\n"\\]/g;function De(t){return t.replace(q0,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function Gr(t,e,n,a,l,u,m,g){t.name="",m!=null&&typeof m!="function"&&typeof m!="symbol"&&typeof m!="boolean"?t.type=m:t.removeAttribute("type"),e!=null?m==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+Me(e)):t.value!==""+Me(e)&&(t.value=""+Me(e)):m!=="submit"&&m!=="reset"||t.removeAttribute("value"),e!=null?Hr(t,m,Me(e)):n!=null?Hr(t,m,Me(n)):a!=null&&t.removeAttribute("value"),l==null&&u!=null&&(t.defaultChecked=!!u),l!=null&&(t.checked=l&&typeof l!="function"&&typeof l!="symbol"),g!=null&&typeof g!="function"&&typeof g!="symbol"&&typeof g!="boolean"?t.name=""+Me(g):t.removeAttribute("name")}function Uf(t,e,n,a,l,u,m,g){if(u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(t.type=u),e!=null||n!=null){if(!(u!=="submit"&&u!=="reset"||e!=null))return;n=n!=null?""+Me(n):"",e=e!=null?""+Me(e):n,g||e===t.value||(t.value=e),t.defaultValue=e}a=a??l,a=typeof a!="function"&&typeof a!="symbol"&&!!a,t.checked=g?t.checked:!!a,t.defaultChecked=!!a,m!=null&&typeof m!="function"&&typeof m!="symbol"&&typeof m!="boolean"&&(t.name=m)}function Hr(t,e,n){e==="number"&&Ys(t.ownerDocument)===t||t.defaultValue===""+n||(t.defaultValue=""+n)}function Ei(t,e,n,a){if(t=t.options,e){e={};for(var l=0;l<n.length;l++)e["$"+n[l]]=!0;for(n=0;n<t.length;n++)l=e.hasOwnProperty("$"+t[n].value),t[n].selected!==l&&(t[n].selected=l),l&&a&&(t[n].defaultSelected=!0)}else{for(n=""+Me(n),e=null,l=0;l<t.length;l++){if(t[l].value===n){t[l].selected=!0,a&&(t[l].defaultSelected=!0);return}e!==null||t[l].disabled||(e=t[l])}e!==null&&(e.selected=!0)}}function Vf(t,e,n){if(e!=null&&(e=""+Me(e),e!==t.value&&(t.value=e),n==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=n!=null?""+Me(n):""}function Bf(t,e,n,a){if(e==null){if(a!=null){if(n!=null)throw Error(o(92));if(At(a)){if(1<a.length)throw Error(o(93));a=a[0]}n=a}n==null&&(n=""),e=n}n=Me(e),t.defaultValue=n,a=t.textContent,a===n&&a!==""&&a!==null&&(t.value=a)}function Mi(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var X0=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function _f(t,e,n){var a=e.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?a?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":a?t.setProperty(e,n):typeof n!="number"||n===0||X0.has(e)?e==="float"?t.cssFloat=n:t[e]=(""+n).trim():t[e]=n+"px"}function Lf(t,e,n){if(e!=null&&typeof e!="object")throw Error(o(62));if(t=t.style,n!=null){for(var a in n)!n.hasOwnProperty(a)||e!=null&&e.hasOwnProperty(a)||(a.indexOf("--")===0?t.setProperty(a,""):a==="float"?t.cssFloat="":t[a]="");for(var l in e)a=e[l],e.hasOwnProperty(l)&&n[l]!==a&&_f(t,l,a)}else for(var u in e)e.hasOwnProperty(u)&&_f(t,u,e[u])}function kr(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var P0=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Z0=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function qs(t){return Z0.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}var Yr=null;function qr(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Di=null,Ci=null;function Gf(t){var e=Si(t);if(e&&(t=e.stateNode)){var n=t[ce]||null;t:switch(t=e.stateNode,e.type){case"input":if(Gr(t,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+De(""+e)+'"][type="radio"]'),e=0;e<n.length;e++){var a=n[e];if(a!==t&&a.form===t.form){var l=a[ce]||null;if(!l)throw Error(o(90));Gr(a,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(e=0;e<n.length;e++)a=n[e],a.form===t.form&&zf(a)}break t;case"textarea":Vf(t,n.value,n.defaultValue);break t;case"select":e=n.value,e!=null&&Ei(t,!!n.multiple,e,!1)}}}var Xr=!1;function Hf(t,e,n){if(Xr)return t(e,n);Xr=!0;try{var a=t(e);return a}finally{if(Xr=!1,(Di!==null||Ci!==null)&&(Cl(),Di&&(e=Di,t=Ci,Ci=Di=null,Gf(e),t)))for(e=0;e<t.length;e++)Gf(t[e])}}function Ta(t,e){var n=t.stateNode;if(n===null)return null;var a=n[ce]||null;if(a===null)return null;n=a[e];t:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(t=t.type,a=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!a;break t;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(o(231,e,typeof n));return n}var en=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Pr=!1;if(en)try{var Aa={};Object.defineProperty(Aa,"passive",{get:function(){Pr=!0}}),window.addEventListener("test",Aa,Aa),window.removeEventListener("test",Aa,Aa)}catch{Pr=!1}var Sn=null,Zr=null,Xs=null;function kf(){if(Xs)return Xs;var t,e=Zr,n=e.length,a,l="value"in Sn?Sn.value:Sn.textContent,u=l.length;for(t=0;t<n&&e[t]===l[t];t++);var m=n-t;for(a=1;a<=m&&e[n-a]===l[u-a];a++);return Xs=l.slice(t,1<a?1-a:void 0)}function Ps(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Zs(){return!0}function Yf(){return!1}function fe(t){function e(n,a,l,u,m){this._reactName=n,this._targetInst=l,this.type=a,this.nativeEvent=u,this.target=m,this.currentTarget=null;for(var g in t)t.hasOwnProperty(g)&&(n=t[g],this[g]=n?n(u):u[g]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?Zs:Yf,this.isPropagationStopped=Yf,this}return v(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Zs)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Zs)},persist:function(){},isPersistent:Zs}),e}var Jn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ks=fe(Jn),ja=v({},Jn,{view:0,detail:0}),K0=fe(ja),Kr,Qr,Ea,Qs=v({},ja,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Jr,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Ea&&(Ea&&t.type==="mousemove"?(Kr=t.screenX-Ea.screenX,Qr=t.screenY-Ea.screenY):Qr=Kr=0,Ea=t),Kr)},movementY:function(t){return"movementY"in t?t.movementY:Qr}}),qf=fe(Qs),Q0=v({},Qs,{dataTransfer:0}),F0=fe(Q0),J0=v({},ja,{relatedTarget:0}),Fr=fe(J0),W0=v({},Jn,{animationName:0,elapsedTime:0,pseudoElement:0}),$0=fe(W0),I0=v({},Jn,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),tx=fe(I0),ex=v({},Jn,{data:0}),Xf=fe(ex),nx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},ix={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},ax={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function sx(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=ax[t])?!!e[t]:!1}function Jr(){return sx}var lx=v({},ja,{key:function(t){if(t.key){var e=nx[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Ps(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?ix[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Jr,charCode:function(t){return t.type==="keypress"?Ps(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Ps(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),rx=fe(lx),ox=v({},Qs,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Pf=fe(ox),ux=v({},ja,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Jr}),cx=fe(ux),fx=v({},Jn,{propertyName:0,elapsedTime:0,pseudoElement:0}),hx=fe(fx),dx=v({},Qs,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),mx=fe(dx),px=v({},Jn,{newState:0,oldState:0}),yx=fe(px),gx=[9,13,27,32],Wr=en&&"CompositionEvent"in window,Ma=null;en&&"documentMode"in document&&(Ma=document.documentMode);var xx=en&&"TextEvent"in window&&!Ma,Zf=en&&(!Wr||Ma&&8<Ma&&11>=Ma),Kf=" ",Qf=!1;function Ff(t,e){switch(t){case"keyup":return gx.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Jf(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var wi=!1;function vx(t,e){switch(t){case"compositionend":return Jf(e);case"keypress":return e.which!==32?null:(Qf=!0,Kf);case"textInput":return t=e.data,t===Kf&&Qf?null:t;default:return null}}function bx(t,e){if(wi)return t==="compositionend"||!Wr&&Ff(t,e)?(t=kf(),Xs=Zr=Sn=null,wi=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Zf&&e.locale!=="ko"?null:e.data;default:return null}}var Sx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Wf(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!Sx[t.type]:e==="textarea"}function $f(t,e,n,a){Di?Ci?Ci.push(a):Ci=[a]:Di=a,e=Ul(e,"onChange"),0<e.length&&(n=new Ks("onChange","change",null,n,a),t.push({event:n,listeners:e}))}var Da=null,Ca=null;function Tx(t){Om(t,0)}function Fs(t){var e=Sa(t);if(zf(e))return t}function If(t,e){if(t==="change")return e}var th=!1;if(en){var $r;if(en){var Ir="oninput"in document;if(!Ir){var eh=document.createElement("div");eh.setAttribute("oninput","return;"),Ir=typeof eh.oninput=="function"}$r=Ir}else $r=!1;th=$r&&(!document.documentMode||9<document.documentMode)}function nh(){Da&&(Da.detachEvent("onpropertychange",ih),Ca=Da=null)}function ih(t){if(t.propertyName==="value"&&Fs(Ca)){var e=[];$f(e,Ca,t,qr(t)),Hf(Tx,e)}}function Ax(t,e,n){t==="focusin"?(nh(),Da=e,Ca=n,Da.attachEvent("onpropertychange",ih)):t==="focusout"&&nh()}function jx(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Fs(Ca)}function Ex(t,e){if(t==="click")return Fs(e)}function Mx(t,e){if(t==="input"||t==="change")return Fs(e)}function Dx(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var xe=typeof Object.is=="function"?Object.is:Dx;function wa(t,e){if(xe(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),a=Object.keys(e);if(n.length!==a.length)return!1;for(a=0;a<n.length;a++){var l=n[a];if(!Cr.call(e,l)||!xe(t[l],e[l]))return!1}return!0}function ah(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function sh(t,e){var n=ah(t);t=0;for(var a;n;){if(n.nodeType===3){if(a=t+n.textContent.length,t<=e&&a>=e)return{node:n,offset:e-t};t=a}t:{for(;n;){if(n.nextSibling){n=n.nextSibling;break t}n=n.parentNode}n=void 0}n=ah(n)}}function lh(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?lh(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function rh(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=Ys(t.document);e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=Ys(t.document)}return e}function to(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var Cx=en&&"documentMode"in document&&11>=document.documentMode,Ri=null,eo=null,Ra=null,no=!1;function oh(t,e,n){var a=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;no||Ri==null||Ri!==Ys(a)||(a=Ri,"selectionStart"in a&&to(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),Ra&&wa(Ra,a)||(Ra=a,a=Ul(eo,"onSelect"),0<a.length&&(e=new Ks("onSelect","select",null,e,n),t.push({event:e,listeners:a}),e.target=Ri)))}function Wn(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Ni={animationend:Wn("Animation","AnimationEnd"),animationiteration:Wn("Animation","AnimationIteration"),animationstart:Wn("Animation","AnimationStart"),transitionrun:Wn("Transition","TransitionRun"),transitionstart:Wn("Transition","TransitionStart"),transitioncancel:Wn("Transition","TransitionCancel"),transitionend:Wn("Transition","TransitionEnd")},io={},uh={};en&&(uh=document.createElement("div").style,"AnimationEvent"in window||(delete Ni.animationend.animation,delete Ni.animationiteration.animation,delete Ni.animationstart.animation),"TransitionEvent"in window||delete Ni.transitionend.transition);function $n(t){if(io[t])return io[t];if(!Ni[t])return t;var e=Ni[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in uh)return io[t]=e[n];return t}var ch=$n("animationend"),fh=$n("animationiteration"),hh=$n("animationstart"),wx=$n("transitionrun"),Rx=$n("transitionstart"),Nx=$n("transitioncancel"),dh=$n("transitionend"),mh=new Map,ao="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");ao.push("scrollEnd");function _e(t,e){mh.set(t,e),Fn(e,[t])}var ph=new WeakMap;function Ce(t,e){if(typeof t=="object"&&t!==null){var n=ph.get(t);return n!==void 0?n:(e={value:t,source:e,stack:Nf(e)},ph.set(t,e),e)}return{value:t,source:e,stack:Nf(e)}}var we=[],Oi=0,so=0;function Js(){for(var t=Oi,e=so=Oi=0;e<t;){var n=we[e];we[e++]=null;var a=we[e];we[e++]=null;var l=we[e];we[e++]=null;var u=we[e];if(we[e++]=null,a!==null&&l!==null){var m=a.pending;m===null?l.next=l:(l.next=m.next,m.next=l),a.pending=l}u!==0&&yh(n,l,u)}}function Ws(t,e,n,a){we[Oi++]=t,we[Oi++]=e,we[Oi++]=n,we[Oi++]=a,so|=a,t.lanes|=a,t=t.alternate,t!==null&&(t.lanes|=a)}function lo(t,e,n,a){return Ws(t,e,n,a),$s(t)}function zi(t,e){return Ws(t,null,null,e),$s(t)}function yh(t,e,n){t.lanes|=n;var a=t.alternate;a!==null&&(a.lanes|=n);for(var l=!1,u=t.return;u!==null;)u.childLanes|=n,a=u.alternate,a!==null&&(a.childLanes|=n),u.tag===22&&(t=u.stateNode,t===null||t._visibility&1||(l=!0)),t=u,u=u.return;return t.tag===3?(u=t.stateNode,l&&e!==null&&(l=31-ge(n),t=u.hiddenUpdates,a=t[l],a===null?t[l]=[e]:a.push(e),e.lane=n|536870912),u):null}function $s(t){if(50<es)throw es=0,du=null,Error(o(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var Ui={};function Ox(t,e,n,a){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ve(t,e,n,a){return new Ox(t,e,n,a)}function ro(t){return t=t.prototype,!(!t||!t.isReactComponent)}function nn(t,e){var n=t.alternate;return n===null?(n=ve(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&65011712,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n.refCleanup=t.refCleanup,n}function gh(t,e){t.flags&=65011714;var n=t.alternate;return n===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,t.type=n.type,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function Is(t,e,n,a,l,u){var m=0;if(a=t,typeof t=="function")ro(t)&&(m=1);else if(typeof t=="string")m=Uv(t,n,B.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(t){case lt:return t=ve(31,n,e,l),t.elementType=lt,t.lanes=u,t;case C:return In(n.children,l,u,e);case H:m=8,l|=24;break;case V:return t=ve(12,n,e,l|2),t.elementType=V,t.lanes=u,t;case Z:return t=ve(13,n,e,l),t.elementType=Z,t.lanes=u,t;case nt:return t=ve(19,n,e,l),t.elementType=nt,t.lanes=u,t;default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case G:case _:m=10;break t;case q:m=9;break t;case k:m=11;break t;case at:m=14;break t;case Q:m=16,a=null;break t}m=29,n=Error(o(130,t===null?"null":typeof t,"")),a=null}return e=ve(m,n,e,l),e.elementType=t,e.type=a,e.lanes=u,e}function In(t,e,n,a){return t=ve(7,t,a,e),t.lanes=n,t}function oo(t,e,n){return t=ve(6,t,null,e),t.lanes=n,t}function uo(t,e,n){return e=ve(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var Vi=[],Bi=0,tl=null,el=0,Re=[],Ne=0,ti=null,an=1,sn="";function ei(t,e){Vi[Bi++]=el,Vi[Bi++]=tl,tl=t,el=e}function xh(t,e,n){Re[Ne++]=an,Re[Ne++]=sn,Re[Ne++]=ti,ti=t;var a=an;t=sn;var l=32-ge(a)-1;a&=~(1<<l),n+=1;var u=32-ge(e)+l;if(30<u){var m=l-l%5;u=(a&(1<<m)-1).toString(32),a>>=m,l-=m,an=1<<32-ge(e)+l|n<<l|a,sn=u+t}else an=1<<u|n<<l|a,sn=t}function co(t){t.return!==null&&(ei(t,1),xh(t,1,0))}function fo(t){for(;t===tl;)tl;ÛˆÞ
K‹J^Ý\ËYÏ]\ËšÙ^O[‹\ËœÚX›[™Ï]\Ë˜Ú[]\Ëœ™]\›]\ËœÝ]S›ÙO]\Ë\O]\Ë™[[Y[\O[[\Ëš[™^L\Ëœ™YÛX[\]\Ëœ™Y[[\Ëœ[™[™Ô›ÜÏYK\Ë™\[™[˜ÚY\Ï]\Ë›Y[[Ú^™YÝ]O]\Ë\]T]Y]YO]\Ë›Y[[Ú^™Y›ÜÏ[[\Ë›[ÙOXK\ËœÝX™YQ›YÜÏ]\Ë™›YÜÏL\Ë™[][ÛœÏ[[\Ë˜Ú[[™\Ï]\Ë›[™\ÏL\Ë˜[\›˜]O[[Y[˜Ý[Ûˆ™JK‹J^Ü™]\›ˆ™]ÈÞ
K‹J_Y[˜Ý[Ûˆ›Ê
^Ü™]\›ˆ]œ›ÝÝ\KJ]]š\Ô™XXÝÛÛ\Û™[
_Y[˜Ý[Ûˆ›ŠJ^Ý˜\ˆ]˜[\›˜]NÜ™]\›ˆOO[[Ê]™JYËKšÙ^K›[ÙJK‹™[[Y[\O]™[[Y[\K‹\O]\K‹œÝ]S›ÙO]œÝ]S›ÙK‹˜[\›˜]O]˜[\›˜]O[ŠNŠ‹œ[™[™Ô›ÜÏYK‹\O]\K‹™›YÜÏL‹œÝX™YQ›YÜÏL‹™[][ÛœÏ[[
K‹™›YÜÏ]™›YÜÉLLMÌL‹‹˜Ú[[™\Ï]˜Ú[[™\Ë‹›[™\Ï]›[™\Ë‹˜Ú[]˜Ú[‹›Y[[Ú^™Y›ÜÏ]›Y[[Ú^™Y›ÜË‹›Y[[Ú^™YÝ]O]›Y[[Ú^™YÝ]K‹\]T]Y]YO]\]T]Y]YKO]™\[™[˜ÚY\Ë‹™\[™[˜ÚY\ÏYOOO[[Û[žÛ[™\Î™K›[™\Ëš\œÝÛÛ^™K™š\œÝÛÛ^K‹œÚX›[™Ï]œÚX›[™Ë‹š[™^]š[™^‹œ™Y]œ™Y‹‹œ™YÛX[\]œ™YÛX[\ŸY[˜Ý[ÛˆÚ
J^Ý™›YÜÉMLLMÌMÝ˜\ˆ]˜[\›˜]NÜ™]\›ˆOO[[Ê˜Ú[[™\ÏL›[™\ÏYK˜Ú[[[œÝX™YQ›YÜÏL›Y[[Ú^™Y›ÜÏ[[›Y[[Ú^™YÝ]O[[\]T]Y]YO[[™\[™[˜ÚY\Ï[[œÝ]S›ÙO[[
NŠ˜Ú[[™\Ï[‹˜Ú[[™\Ë›[™\Ï[‹›[™\Ë˜Ú[[‹˜Ú[œÝX™YQ›YÜÏL™[][ÛœÏ[[›Y[[Ú^™Y›ÜÏ[‹›Y[[Ú^™Y›ÜË›Y[[Ú^™YÝ]O[‹›Y[[Ú^™YÝ]K\]T]Y]YO[‹\]T]Y]YK\O[‹\KO[‹™\[™[˜ÚY\Ë™\[™[˜ÚY\ÏYOOO[[Û[žÛ[™\Î™K›[™\Ëš\œÝÛÛ^™K™š\œÝÛÛ^JKY[˜Ý[Ûˆ\ÊK‹KJ^Ý˜\ˆOLÚYŠO]\[ÙˆOH™[˜Ý[ÛˆŠ\›Ê
I‰ŠOLJNÙ[ÙHYŠ\[ÙˆOHœÝš[™ÈŠ[OU]Š‹‹˜Ý\œ™[
OÌŽOOHš[ŸOOHšXYŸOOH˜›ÙHÌÎNÙ[ÙHœÝÚ]Ú

^ØØ\ÙHœ™]\›ˆ]™JÌK‹K
K™[[Y[\O[›[™\Ï]KØØ\ÙHÎœ™]\›ˆ[Š‹˜Ú[™[‹KJNØØ\ÙH›ONLØœ™XZÎØØ\ÙHŽœ™]\›ˆ]™JL‹‹KŠK™[[Y[\OU‹›[™\Ï]KØØ\ÙHŽœ™]\›ˆ]™JLË‹K
K™[[Y[\OV‹›[™\Ï]KØØ\ÙHœ™]\›ˆ]™JNK‹K
K™[[Y[\O[›[™\Ï]KÙY˜][šYŠ\[ÙˆOH›Øš™XÝ‰‰OO[[
\ÝÚ]Ú
‰	\[ÙŠ^ØØ\ÙHÎ˜Ø\ÙHÎ›OLLØœ™XZÈØØ\ÙHN›ONNØœ™XZÈØØ\ÙHÎ›OLLNØœ™XZÈØØ\ÙH]›OLMØœ™XZÈØØ\ÙHN›OLM‹O[[Øœ™XZÈ[OLŽKQ\œ›ÜŠÊLÌOO[[È›[Ž\[ÙˆˆŠJKO[[\™]\›ˆO]™JK‹K
KK™[[Y[\O]K\OXKK›[™\Ï]K_Y[˜Ý[Ûˆ[ŠK‹J^Ü™]\›ˆ]™JËKJK›[™\Ï[‹Y[˜Ý[ÛˆÛÊKŠ^Ü™]\›ˆ]™J‹[JK›[™\Ï[‹Y[˜Ý[Ûˆ[ÊKŠ^Ü™]\›ˆO]™J˜Ú[™[ˆOO[[Ý˜Ú[™[Ž–×KšÙ^KJKK›[™\Ï[‹KœÝ]S›ÙO^ØÛÛZ[™\’[™›Î˜ÛÛZ[™\’[™›Ë[™[™ÐÚ[™[Ž›[[\[Y[][ÛŽš[\[Y[][ÛŸK_]˜\ˆšOV×KšOL[[[L™OV×K™OLO[[[LKÛHˆŽÙ[˜Ý[ÛˆZJJ^ÕšVÐšJÊ×OY[šVÐšJÊ×O]][Y_Y[˜Ý[Ûˆ
KŠ^Ô™VÓ™JÊ×OX[‹™VÓ™JÊ×O\Û‹™VÓ™JÊ×O]KO]Ý˜\ˆOX[ŽÝ\ÛŽÝ˜\ˆLÌ‹YÙJJKLNØI_ŠO
KŠÏLNÝ˜\ˆOLÌ‹YÙJJJÛÚYŠÌJ^Ý˜\ˆO[[	MNÝOJIŠOJKLJKÔÝš[™ÊÌŠKO[KO[K[LOÌ‹YÙJJJÛKÛ]JÝY[ÙH[LO_KÛ]Y[˜Ý[ÛˆÛÊ
^Ýœ™]\›ˆOO[[	‰ŠZJJK
K
J_Y[˜Ý[Ûˆ›Ê
^Ù›ÜŠÝOO]Ê]UšVËKPšWKšVÐšWO[[[UšVËKPšWKšVÐšWO[[Ù›ÜŠÝOO]NÊ]OT™VËKS™WK™VÓ™WO[[ÛT™VËKS™WK™VÓ™WO[[[T™VËKS™WK™VÓ™WO[[]˜\ˆ™O[[[[ÝHLKšO[[OHLKÏQ\œ›ÜŠÊLNJJNÙ[˜Ý[ÛˆZJ
^Ý˜\ˆOQ\œ›ÜŠÊNˆŠJNÝ›ÝÈ˜JÙJK
JKßY[˜Ý[Ûˆš

^Ý˜\ˆO]œÝ]S›ÙK]\KO]›Y[[Ú^™Y›ÜÎÜÝÚ]Ú
VØYWO]VØÙWOXKŠ^ØØ\ÙH™X[ÙÈŽ™Ý
˜Ø[˜Ù[‹JKÝ
˜ÛÜÙH‹JNØœ™XZÎØØ\ÙHšYœ˜[YHŽ˜Ø\ÙH›Øš™XÝŽ˜Ø\ÙH™[X™YŽ™Ý
›ØY‹JNØœ™XZÎØØ\ÙHšY[ÈŽ˜Ø\ÙH˜]Y[ÈŽ™›ÜŠLÛ\Ë›[™ÝÛŠÊÊYÝ
\ÖÛ—KJNØœ™XZÎØØ\ÙHœÛÝ\˜ÙHŽ™Ý
™\œ›Üˆ‹JNØœ™XZÎØØ\ÙHš[YÈŽ˜Ø\ÙHš[XYÙHŽ˜Ø\ÙH›[šÈŽ™Ý
™\œ›Üˆ‹JKÝ
›ØY‹JNØœ™XZÎØØ\ÙH™]Z[ÈŽ™Ý
ÙÙÛH‹JNØœ™XZÎØØ\ÙHš[œ]Ž™Ý
š[˜[Y‹JKYŠKK˜[YKK™Y˜][˜[YKK˜ÚXÚÙYK™Y˜][ÚXÚÙYK\KK›˜[YKL
KÜÊJNØœ™XZÎØØ\ÙHœÙ[XÝŽ™Ý
š[˜[Y‹JNØœ™XZÎØØ\ÙH^\™XHŽ™Ý
š[˜[Y‹JK™ŠKK˜[YKK™Y˜][˜[YKK˜Ú[™[ŠKÜÊJ_[XK˜Ú[™[‹\[ÙˆˆOHœÝš[™È‰‰\[ÙˆˆOH›[X™\ˆ‰‰\[ÙˆˆOH˜šYÚ[ŸK^ÛÛ[OOHˆŠÛŸKœÝ\™\ÜÒY˜][Û•Ø\›š[™ÏOOHL›JK^ÛÛ[ŠOÊKœÜÝ™\ˆO[[	‰ŠÝ
˜™Y›Ü™]ÙÙÛH‹JKÝ
ÙÙÛH‹JJKK›Û”ØÜ›ÛO[[	‰™Ý
œØÜ›Û‹JKK›Û”ØÜ›Û[™O[[	‰™Ý
œØÜ›Û[™‹JKK›ÛÛXÚÈO[[	‰ŠK›Û˜ÛXÚÏU›
KOHL
N™OHLK_ZJ
_Y[˜Ý[Ûˆš

^Ù›ÜŠ™O]œ™]\›ŽÜ™NÊ\ÝÚ]Ú
™KYÊ^ØØ\ÙHN˜Ø\ÙHLÎ”OHLNÜ™]\›ŽØØ\ÙHÎ˜Ø\ÙHÎ”OHLÜ™]\›ŽÙY˜][œ™O\™Kœ™]\›Ÿ_Y[˜Ý[Ûˆ˜J
^ÚYŠOO\™J\™]\›ˆLNÚYŠTÝ
\™]\›ˆš

KÝHLLNÝ˜\ˆO]YËŽÚYŠ
YHOOLÉ‰™HOOLÊI‰Š
YOOOMJI‰Š]\KHJˆOOH™›Ü›H‰‰›ˆOOH˜]ÛˆŠ_ÝJ\K›Y[[Ú^™Y›ÜÊJKH[ŠK‰‰	‰šZJ
Kš

KOOOLLÊ^ÚYŠ]›Y[[Ú^™YÝ]K]OO[[Ý™ZY˜]Y›[]
]›ÝÈ\œ›ÜŠÊÌMÊJNÝžÙ›ÜŠ]›™^ÚX›[™ËOLÝÊ^ÚYŠ››ÙU\OOON
ZYŠ]™]KOOH‹ÉŠ^ÚYŠOOOL
^ÐQÙJ›™^ÚX›[™ÊNØœ™XZÈYKK_Y[ÙHˆOOH‰‰‰›ˆOOH‰H‰‰›ˆOOH‰ÈŸJÊÎÝ]›™^ÚX›[™ßP[[_Y[ÙHOOOLÏÊOPÛŠ\JOÊ^KO[[]
NYJN\™OÑÙJœÝ]S›ÙK›™^ÚX›[™ÊN›[Ü™]\›ˆLY[˜Ý[ÛˆØJ
^Ð\™O[[ÝHL_Y[˜Ý[ÛˆÚ

^Ý˜\ˆ[šNÜ™]\›ˆOO[[	‰ŠYOOO[[ÛYO]›YKœ\Ú˜\JYK
KšO[[
KY[˜Ý[Ûˆ˜J
^ÛšOOO[[ÛšOVÝN›šKœ\Ú

_]˜\ˆ[ÏT
[
KZO[[[[Ù[˜Ý[ÛˆŠKŠ^ÓÊ[ËK—ØÝ\œ™[˜[YJKK—ØÝ\œ™[˜[YO[ŸY[˜Ý[Ûˆ›Š
^Ý—ØÝ\œ™[˜[YO[[Ë˜Ý\œ™[Ê[Ê_Y[˜Ý[ÛˆÊKŠ^Ù›ÜŠÝOO[[Ê^Ý˜\ˆO]˜[\›˜]NÚYŠ
˜Ú[[™\É™JHOOYOÊ˜Ú[[™\ßYKHOO[[	‰ŠK˜Ú[[™\ßYJJN˜HOO[[	‰ŠK˜Ú[[™\É™JHOOYI‰ŠK˜Ú[[™\ßYJKOO[ŠXœ™XZÎÝ]œ™]\›Ÿ_Y[˜Ý[Ûˆ[ÊK‹J^Ý˜\ˆ]˜Ú[Ù›ÜŠOO[[	‰Šœ™]\›]
NÛOO[[Ê^Ý˜\ˆO[™\[™[˜ÚY\ÎÚYŠHOO[[
^Ý˜\ˆO[˜Ú[ÝO]K™š\œÝÛÛ^Ý™›ÜŠÝHOO[[Ê^Ý˜\ˆÏ]NÝO[Ù›ÜŠ˜\ˆÏLÔÏK›[™ÝÔÊÊÊZYŠË˜ÛÛ^OOYVÔ×J^ÝK›[™\ß[‹Ï]K˜[\›˜]KÈOO[[	‰ŠË›[™\ß[ŠKÊKœ™]\›‹‹
K_
O[[
NØœ™XZÈ]OYË›™^_Y[ÙHYŠYÏOOLN
^ÚYŠO[œ™]\›‹OOO[[
]›ÝÈ\œ›ÜŠÊÍJJNÛK›[™\ß[‹O[K˜[\›˜]KHOO[[	‰ŠK›[™\ß[ŠKÊK‹
KO[[Y[ÙHO[˜Ú[ÚYŠHOO[[
[Kœ™]\›[Ù[ÙH›ÜŠO[ÛHOO[[Ê^ÚYŠOOO]
^ÛO[[Øœ™XZßZYŠ[KœÚX›[™ËOO[[
^Ûœ™]\›[Kœ™]\›‹O[Øœ™XZß[O[Kœ™]\›Ÿ[[__Y[˜Ý[ÛˆXJK‹J^Ý[[Ù›ÜŠ˜\ˆYKOHLNÛOO[[Ê^ÚYŠ]J^ÚYŠ
™›YÜÉLŽ
HOOL
]OHLÙ[ÙHYŠ
™›YÜÉŒŒŒM
HOOL
Xœ™XZßZYŠYÏOOLL
^Ý˜\ˆO[˜[\›˜]NÚYŠOOO[[
]›ÝÈ\œ›ÜŠÊÎÊJNÚYŠO[K›Y[[Ú^™Y›ÜËHOO[[
^Ý˜\ˆÏ[\NÞJœ[™[™Ô›ÜË˜[YKK˜[YJ_
OO[[Ýœ\Ú
ÊNVÙ×J__Y[ÙHYŠOOU˜Ý\œ™[
^ÚYŠO[˜[\›˜]KOOO[[
]›ÝÈ\œ›ÜŠÊÎÊJNÛK›Y[[Ú^™YÝ]K›Y[[Ú^™YÝ]HOO[›Y[[Ú^™YÝ]K›Y[[Ú^™YÝ]I‰ŠOO[[Ýœ\Ú
\ÊNVÝ\×J_[[œ™]\›Ÿ]OO[[	‰ž[ÊK‹JKK™›YÜßLŒŒMY[˜Ý[Ûˆ›

^Ù›ÜŠ]™š\œÝÛÛ^ÝOO[[Ê^ÚYŠ^J˜ÛÛ^—ØÝ\œ™[˜[YK›Y[[Ú^™Y˜[YJJ\™]\›ˆLÝ]›™^\™]\›ˆL_Y[˜Ý[ÛˆÚJ
^ØZO][[]™\[™[˜ÚY\ËOO[[	‰Š™š\œÝÛÛ^[[
_Y[˜Ý[ÛˆÙJ
^Ü™]\›ˆ
ZK
_Y[˜Ý[Ûˆ[
J^Ü™]\›ˆZOOO[[	‰œÚJ
K
J_Y[˜Ý[Ûˆ
J^Ý˜\ˆYK—ØÝ\œ™[˜[YNÚYŠO^ØÛÛ^™KY[[Ú^™Y˜[YN›‹™^›[KOO[[
^ÚYŠOO[[
]›ÝÈ\œ›ÜŠÊÌ
JNÛYK™\[™[˜ÚY\Ï^Û[™\ÎŒš\œÝÛÛ^™_K™›YÜßMLŽY[ÙH[‹›™^YNÜ™]\›ˆŸ]˜\ˆž]\[ÙˆX›ÜÛÛ›Û\HÐX›ÜÛÛ›Û\Ž™[˜Ý[ÛŠ
^Ý˜\ˆV×KO]\ËœÚYÛ˜[^ØX›ÜYˆLKY]™[\Ý[™\Ž™[˜Ý[ÛŠ‹J^Ýœ\Ú
J__NÝ\Ë˜X›ÜY[˜Ý[ÛŠ
^ÙK˜X›ÜYHL™›Ü‘XXÚ
[˜Ý[ÛŠŠ^Ü™]\›ˆŠ
_J__K^ZK[œÝX›WÜØÚY[PØ[˜XÚËžZK[œÝX›WÓ›Ü›X[š[Üš]K^É	\[ÙŽ—ËÛÛœÝ[Y\Ž›[›ÝšY\Ž›[ØÝ\œ™[˜[YN›[ØÝ\œ™[˜[YLŽ›[Ý™XYÛÝ[ŒNÙ[˜Ý[ÛˆÛÊ
^Ü™]\›žØÛÛ›Û\Ž›™]Èž]N›™]ÈX\™YÛÝ[Œ_Y[˜Ý[Ûˆ˜J
^Ýœ™YÛÝ[KKœ™YÛÝ[OOL	‰•^
ž[˜Ý[ÛŠ
^Ý˜ÛÛ›Û\‹˜X›Ü

_J_]˜\ˆ˜O[[ÏLÚOLO[[Ù[˜Ý[Ûˆž
J^ÚYŠ˜OOO[[
^Ý˜\ˆP˜OV×NÞÏLÚOXJ
KO^ÜÝ]\Îˆœ[™[™È‹˜[YN›ÚY[Ž™[˜Ý[ÛŠJ^Û‹œ\Ú
J___\™]\›ˆÊÊËK[ŠZZ
K_Y[˜Ý[ÛˆZ

^ÚYŠK^ÏOOL	‰˜HOO[[
^ÓHOO[[	‰ŠKœÝ]\ÏH™[š[YŠNÝ˜\ˆP˜NÐ˜O[[ÚOLO[[Ù›ÜŠ˜\ˆOLÙO›[™ÝÙJÊÊJÙWJJ
__Y[˜Ý[ÛˆÞ
J^Ý˜\ˆV×KO^ÜÝ]\Îˆœ[™[™È‹˜[YN›[™X\ÛÛŽ›[[Ž™[˜Ý[ÛŠ
^Û‹œ\Ú

__NÜ™]\›ˆ[Š[˜Ý[ÛŠ
^ØKœÝ]\ÏH™[š[Y‹K˜[YOYNÙ›ÜŠ˜\ˆLÛ‹›[™ÝÛ
ÊÊJ–ÛJJJ_K[˜Ý[ÛŠ
^Ù›ÜŠKœÝ]\ÏHœ™Z™XÝY‹Kœ™X\ÛÛ[LÛ‹›[™ÝÛ
ÊÊJ–ÛJJ›ÚY
_JK_]˜\ˆš^‹”ÎÞ‹”ÏY[˜Ý[ÛŠJ^Ý\[ÙˆOOH›Øš™XÝ‰‰™HOO[[	‰\[ÙˆK[OH™[˜Ý[Ûˆ‰‰ž
JKšOO[[	‰šš
J_NÝ˜\ˆOT
[
NÙ[˜Ý[Ûˆ›Ê
^Ý˜\ˆ[K˜Ý\œ™[Ü™]\›ˆOO[[ÝžœÛÛYØXÚ_Y[˜Ý[Ûˆ[
J^ÙOOO[[ÓÊKK˜Ý\œ™[
N“ÊKKœÛÛ
_Y[˜Ý[ÛˆZ

^Ý˜\ˆ]›Ê
NÜ™]\›ˆOO[[Û[žÜ\™[”—ØÝ\œ™[˜[YKÛÛ_]˜\ˆØOQ\œ›ÜŠÊŒ
JKZQ\œ›ÜŠÊÍ
JKÛQ\œ›ÜŠÊMŠJK›Ï^Ý[Ž™[˜Ý[ÛŠ
^ß_NÙ[˜Ý[Ûˆ

^Ü™]\›ˆ]œÝ]\ËOOH™[š[YŸOOHœ™Z™XÝYŸY[˜Ý[Ûˆ

^ßY[˜Ý[ÛˆÚ
KŠ^ÜÝÚ]Ú
]Û—KOO]›ÚYÝœ\Ú
JN›ˆOOYI‰ŠK[Š
KO[ŠKKœÝ]\Ê^ØØ\ÙH™[š[YŽœ™]\›ˆK˜[YNØØ\ÙHœ™Z™XÝYŽ›ÝÈYKœ™X\ÛÛ‹š

KÙY˜][šYŠ\[ÙˆKœÝ]\ÏOHœÝš[™ÈŠYK[Š
NÙ[Ù^ÚYŠ^OO[[	‰ŒLœÚ[Ý\Ü[™ÛÝ[\Š]›ÝÈ\œ›ÜŠÊŠJNÝYKœÝ]\ÏHœ[™[™È‹[Š[˜Ý[ÛŠJ^ÚYŠKœÝ]\ÏOOHœ[™[™ÈŠ^Ý˜\ˆYNÛœÝ]\ÏH™[š[Y‹˜[YOX__K[˜Ý[ÛŠJ^ÚYŠKœÝ]\ÏOOHœ[™[™ÈŠ^Ý˜\ˆYNÛœÝ]\ÏHœ™Z™XÝY‹œ™X\ÛÛX__J_\ÝÚ]Ú
KœÝ]\Ê^ØØ\ÙH™[š[YŽœ™]\›ˆK˜[YNØØ\ÙHœ™Z™XÝYŽ›ÝÈYKœ™X\ÛÛ‹š

K]›ÝÈOYKØ__]˜\ˆO[[Ù[˜Ý[ÛˆÚ

^ÚYŠOOO[[
]›ÝÈ\œ›ÜŠÊNJJNÝ˜\ˆSNÜ™]\›ˆO[[Y[˜Ý[Ûˆš

^ÚYŠOOWØ_OO\Û
]›ÝÈ\œ›ÜŠÊÊJ_]˜\ˆ[HLNÙ[˜Ý[ÛˆÛÊ
^Ý\]T]Y]YO^Ø˜\ÙTÝ]N›Y[[Ú^™YÝ]Kš\œÝ˜\ÙU\]N›[\Ý˜\ÙU\]N›[Ú\™YžÜ[™[™Î›[[™\ÎŒY[Ø[˜XÚÜÎ›[KØ[˜XÚÜÎ›[_Y[˜Ý[ÛˆÊJ^Ý]\]T]Y]YKK\]T]Y]YOOO]	‰ŠK\]T]Y]YO^Ø˜\ÙTÝ]N˜˜\ÙTÝ]Kš\œÝ˜\ÙU\]N™š\œÝ˜\ÙU\]K\Ý˜\ÙU\]N›\Ý˜\ÙU\]KÚ\™YœÚ\™YØ[˜XÚÜÎ›[J_Y[˜Ý[Ûˆ›Š
^Ü™]\›žÛ[™NYÎŒ^[ØY›[Ø[˜XÚÎ›[™^›[_Y[˜Ý[Ûˆ[ŠKŠ^Ý˜\ˆO]\]T]Y]YNÚYŠOOO[[
\™]\›ˆ[ÚYŠOXKœÚ\™Y
	ŒŠHOOL
^Ý˜\ˆXKœ[™[™ÎÜ™]\›ˆOO[[ÙK›™^YNŠK›™^[›™^›™^YJKKœ[™[™ÏYKOIÊ
KZ
[ŠK_\™]\›ˆÜÊKKŠK	Ê
_Y[˜Ý[ÛˆØJKŠ^ÚYŠOYK\]T]Y]YKHOO[[	‰ŠOYKœÚ\™Y
‰NM
HOOL
J^Ý˜\ˆOYK›[™\ÎØI]œ[™[™Ó[™\ËŸXKK›[™\Ï[‹YŠŠ__Y[˜Ý[Ûˆ[ÊJ^Ý˜\ˆ]\]T]Y]YKO]˜[\›˜]NÚYŠHOO[[	‰ŠOXK\]T]Y]YKOOXJJ^Ý˜\ˆ[[O[[ÚYŠ[‹™š\œÝ˜\ÙU\]KˆOO[[
^ÙÞÝ˜\ˆO^Û[™N›‹›[™KYÎ›‹YË^[ØY›‹œ^[ØYØ[˜XÚÎ›[™^›[NÝOOO[[Û]O[NO]K›™^[K[‹›™^]Ú[JˆOO[[
NÝOOO[[Û]OYNO]K›™^Y_Y[ÙH]OYNÛ^Ø˜\ÙTÝ]N˜K˜˜\ÙTÝ]Kš\œÝ˜\ÙU\]N›\Ý˜\ÙU\]NKÚ\™Y˜KœÚ\™YØ[˜XÚÜÎ˜K˜Ø[˜XÚÜßK\]T]Y]YO[ŽÜ™]\›Ÿ][‹›\Ý˜\ÙU\]KOO[[Û‹™š\œÝ˜\ÙU\]OYN›™^YK‹›\Ý˜\ÙU\]OY_]˜\ˆ›ÏHLNÙ[˜Ý[ÛˆJ
^ÚYŠ›Ê^Ý˜\ˆSNÚYŠOO[[
]›ÝÈ_Y[˜Ý[ÛˆØJK‹J^Ú›ÏHLNÝ˜\ˆ]\]T]Y]YNÐ[HLNÝ˜\ˆO[™š\œÝ˜\ÙU\]KO[›\Ý˜\ÙU\]KÏ[œÚ\™Yœ[™[™ÎÚYŠÈOO[[
^ÛœÚ\™Yœ[™[™Ï[[Ý˜\ˆÏYËÏTË›™^ÔË›™^[[OOO[[ÝO]Î›K›™^]ËOTÎÝ˜\ˆ]˜[\›˜]NÓOO[[	‰ŠS\]T]Y]YKÏS›\Ý˜\ÙU\]KÈOO[I‰ŠÏOO[[Ó™š\œÝ˜\ÙU\]O]Î™Ë›™^]Ë›\Ý˜\ÙU\]OTÊJ_ZYŠHOO[[
^Ý˜\ˆ[˜˜\ÙTÝ]NÛOL]ÏTÏ[[Ï]NÙÞÝ˜\ˆYË›[™I‹MLÍŽÌLLËTˆOOYË›[™NÚYŠÊ	”ŠOOOTŽŠI”ŠOOOTŠ^ÔˆOOL	‰”OOWÚI‰Š›ÏHL
KOO[[	‰ŠS›™^^Û[™NŒYÎ™ËYË^[ØY™Ëœ^[ØYØ[˜XÚÎ›[™^›[JNÝžÝ˜\ˆÝ]YÎÔYNÝ˜\ˆÝ[ŽÜÝÚ]Ú
YÊ^ØØ\ÙHNšYŠÝ\œ^[ØY\[ÙˆÝOH™[˜Ý[ÛˆŠ^ÖXÝ˜Ø[
ÝŠNØœ™XZÈVXÝØœ™XZÈØØ\ÙHÎ˜Ý™›YÜÏXÝ™›YÜÉ‹MMLÍßLŽØØ\ÙHšYŠÝ\œ^[ØY]\[ÙˆÝOH™[˜Ý[ÛˆØÝ˜Ø[
ÝŠN˜ÝO[[
Xœ™XZÈÖ]ŠßKŠNØœ™XZÈØØ\ÙHŽ[HL_TYË˜Ø[˜XÚËˆOO[[	‰Š™›YÜßM‰‰Š™›YÜßNNLŠK[˜Ø[˜XÚÜËOO[[Û˜Ø[˜XÚÜÏVÔ—N“‹œ\Ú
ŠJ_Y[ÙH^Û[™N”‹YÎ™ËYË^[ØY™Ëœ^[ØYØ[˜XÚÎ™Ë˜Ø[˜XÚË™^›[KOO[[ÊÏSS‹ÏV
N“S›™^S‹_TŽÚYŠÏYË›™^ÏOO[[
^ÚYŠÏ[œÚ\™Yœ[™[™ËÏOO[[
Xœ™XZÎÓYËÏS‹›™^‹›™^[[›\Ý˜\ÙU\]OS‹œÚ\™Yœ[™[™Ï[[_]Ú[JL
NÓOO[[	‰ŠÏV
K˜˜\ÙTÝ]OTË™š\œÝ˜\ÙU\]O]Ë›\Ý˜\ÙU\]OSOOO[[	‰ŠœÚ\™Y›[™\ÏL
K›Ÿ[K›[™\Ï[K›Y[[Ú^™YÝ]OV_Y[˜Ý[Ûˆš
J^ÚYŠ\[ÙˆOH™[˜Ý[ÛˆŠ]›ÝÈ\œ›ÜŠÊNLK
JNÝ˜Ø[
J_Y[˜Ý[ÛˆÚ
J^Ý˜\ˆ]˜Ø[˜XÚÜÎÚYŠˆOO[[
Y›ÜŠ˜Ø[˜XÚÜÏ[[LÝ‹›[™ÝÝ
ÊÊSš
–ÝKJ_]˜\ˆÚOT
[
K›T

NÙ[˜Ý[Ûˆš
J^Ý[[‹Ê›
KÊÚKJK[]K˜˜\ÙS[™\ßY[˜Ý[Ûˆ[Ê
^ÓÊ›[ŠKÊÚKÚK˜Ý\œ™[
_Y[˜Ý[Ûˆ[Ê
^Û[\›˜Ý\œ™[ÊÚJKÊ›
_]˜\ˆ[L][[][[Ý[[ÛHLKOHLKšOHLK[LXOLÚO[[LÙ[˜Ý[ÛˆÝ

^Ý›ÝÈ\œ›ÜŠÊÌŒJJ_Y[˜Ý[ÛˆÊJ^ÚYŠOOO[[
\™]\›ˆLNÙ›ÜŠ˜\ˆLÛK›[™Ý	‰››[™ÝÛŠÊÊZYŠ^JÛ—KVÛ—JJ\™]\›ˆLNÜ™]\›ˆLY[˜Ý[ÛˆÛÊK‹KJ^Ü™]\›ˆ[]K]YKK›Y[[Ú^™YÝ]O[[K\]T]Y]YO[[K›[™\ÏL‹’]OO[[›Y[[Ú^™YÝ]OOO[[ÞY™ÙšOHLKO[ŠK
KšOHLKI‰ŠOUš
K‹K
JKZ

K_Y[˜Ý[ÛˆZ

^Þ‹’\Ý˜\ˆOS]OO[[	‰“]›™^OO[[ÚYŠ[LÝS][][[ÛHLKXOLÚO[[J]›ÝÈ\œ›ÜŠÊÌ
JNÝOO[[
]™\[™[˜ÚY\ËOO[[	‰››

I‰ŠHL
J_Y[˜Ý[Ûˆš
K‹J^Û]]Ý˜\ˆLÙÞÚYŠI‰ŠÚO[[
KXOLOHLKO[
]›ÝÈ\œ›ÜŠÊÌJJNÚYŠ
ÏLKÝS][[\]T]Y]YHO[[
^Ý˜\ˆO]\]T]Y]YNÝK›\ÝY™™XÝ[[K™]™[Ï[[KœÝÜ™\Ï[[K›Y[[ÐØXÚHO[[	‰ŠK›Y[[ÐØXÚKš[™^L
_^‹’TOYJ‹J_]Ú[JJNÜ™]\›ˆ_Y[˜Ý[ÛˆÞ

^Ý˜\ˆ^‹’O]\ÙTÝ]J
VÌNÜ™]\›ˆO]\[ÙˆK[OH™[˜Ý[ÛˆÜXJJN™K]\ÙTÝ]J
VÌK
]OO[[Ó]›Y[[Ú^™YÝ]N›[
HOO]	‰Š]™›YÜßLL
K_Y[˜Ý[ÛˆÛÊ
^Ý˜\ˆ][OOLÜ™]\›ˆ[LY[˜Ý[Ûˆ›ÊKŠ^ÙK\]T]Y]YO]\]T]Y]YKK™›YÜÉKLŒLË›[™\É_›ŸY[˜Ý[Ûˆ›Ê
^ÚYŠÛ
^Ù›ÜŠ]›Y[[Ú^™YÝ]NÝOO[[Ê^Ý˜\ˆO]œ]Y]YNÙHOO[[	‰ŠKœ[™[™Ï[[
K]›™^[ÛHL_S[LÝS][][[OHLKXO][LÚO[[Y[˜Ý[ÛˆJ
^Ý˜\ˆ^ÛY[[Ú^™YÝ]N›[˜\ÙTÝ]N›[˜\ÙT]Y]YN›[]Y]YN›[™^›[NÜ™]\›ˆÝOO[[Û]›Y[[Ú^™YÝ]OZÝ]šÝZÝ›™^]ÝY[˜Ý[Ûˆ]

^ÚYŠ]OO[[
^Ý˜\ˆ[]˜[\›˜]NÝ]OO[[Ý›Y[[Ú^™YÝ]N›[Y[ÙHS]›™^Ý˜\ˆOZÝOO[[Û]›Y[[Ú^™YÝ]NšÝ›™^ÚYŠHOO[[
ZÝYK]]Ù[Ù^ÚYŠOO[[
]›ÝÈ]˜[\›˜]OOO[[Ñ\œ›ÜŠÊÊJN‘\œ›ÜŠÊÌL
JNÓ]]^ÛY[[Ú^™YÝ]N“]›Y[[Ú^™YÝ]K˜\ÙTÝ]N“]˜˜\ÙTÝ]K˜\ÙT]Y]YN“]˜˜\ÙT]Y]YK]Y]YN“]œ]Y]YK™^›[KÝOO[[Û]›Y[[Ú^™YÝ]OZÝ]šÝZÝ›™^]\™]\›ˆÝY[˜Ý[ÛˆÛÊ
^Ü™]\›žÛ\ÝY™™XÝ›[]™[Î›[ÝÜ™\Î›[Y[[ÐØXÚN›[_Y[˜Ý[ÛˆXJ
^Ý˜\ˆOVXNÜ™]\›ˆXJÏLKÚOOO[[	‰ŠÚOV×JKPÚ
ÚKJKO[]
ÝOO[[ÙK›Y[[Ú^™YÝ]NšÝ›™^
OOO[[	‰ŠOYK˜[\›˜]K‹’YOOO[[K›Y[[Ú^™YÝ]OOO[[ÞY™Ù
KY[˜Ý[ÛˆÛ

^ÚYŠOO[[	‰\[ÙˆOH›Øš™XÝŠ^ÚYŠ\[Ùˆ[OH™[˜Ý[ÛˆŠ\™]\›ˆXJ
NÚYŠ‰	\[ÙOOWÊ\™]\›ˆÙJ
_]›ÝÈ\œ›ÜŠÊÎÝš[™Ê
JJ_Y[˜Ý[Ûˆ›Ê
^Ý˜\ˆO[[[]\]T]Y]YNÚYŠˆOO[[	‰ŠO[‹›Y[[ÐØXÚJKOO[[
^Ý˜\ˆO[]˜[\›˜]NØHOO[[	‰ŠOXK\]T]Y]YKHOO[[	‰ŠOXK›Y[[ÐØXÚKHO[[	‰ŠO^Ù]N˜K™]K›X\
[˜Ý[ÛŠ
^Ü™]\›ˆœÛXÙJ
_JK[™^ŒJJJ_ZYŠOO[[	‰ŠO^Ù]N–×K[™^ŒJKOO[[	‰ŠSÛÊ
K]\]T]Y]YO[ŠK‹›Y[[ÐØXÚOYKYK™]VÙKš[™^KOO]›ÚY
Y›ÜŠYK™]VÙKš[™^OP\œ˜^J
KOLØOØJÊÊ[–ØWOZ]Ü™]\›ˆKš[™^
ÊËŸY[˜Ý[ÛˆÛŠJ^Ü™]\›ˆ\[ÙˆOOH™[˜Ý[ÛˆÙJ
N™_Y[˜Ý[Ûˆ›

^Ý˜\ˆOV]

NÜ™]\›ˆ[ÊK]
_Y[˜Ý[Ûˆ[ÊKŠ^Ý˜\ˆO]œ]Y]YNÚYŠOOO[[
]›ÝÈ\œ›ÜŠÊÌLJJNØK›\Ý™[™\™Y™YXÙ\[ŽÝ˜\ˆ]˜˜\ÙT]Y]YKOXKœ[™[™ÎÚYŠHOO[[
^ÚYŠOO[[
^Ý˜\ˆO[›™^Û›™^]K›™^K›™^[_YK˜˜\ÙT]Y]YO[]KKœ[™[™Ï[[ZYŠO]˜˜\ÙTÝ]KOO[[
]›Y[[Ú^™YÝ]O]NÙ[Ù^ÙO[›™^Ý˜\ˆÏ[O[[Ï[[ÏYKHLNÙÞÝ˜\ˆ]Ë›[™I‹MLÍŽÌLLÎÚYŠOO]Ë›[™OÊ	–
OOOVŠ[‰–
OOOV
^Ý˜\ˆ]Ëœ™]™\[™NÚYŠOOL
TÈOO[[	‰ŠÏTË›™^^Û[™NŒ™]™\[™NŒXÝ[ÛŽË˜XÝ[Û‹\ÑXYÙ\”Ý]NËš\ÑXYÙ\”Ý]KXYÙ\”Ý]NË™XYÙ\”Ý]K™^›[JKOOWÚI‰ŠHL
NÙ[ÙHYŠ
[‰”ŠOOOTŠ^ÝÏ]Ë›™^OOWÚI‰ŠHL
NØÛÛ[Y_Y[ÙH^Û[™NŒ™]™\[™NËœ™]™\[™KXÝ[ÛŽË˜XÝ[Û‹\ÑXYÙ\”Ý]NËš\ÑXYÙ\”Ý]KXYÙ\”Ý]NË™XYÙ\”Ý]K™^›[KÏOO[[ÊÏTÏVO]JN”ÏTË›™^V]›[™\ßT‹›ŸTŽÖ]Ë˜XÝ[Û‹šI‰›ŠK
KO]Ëš\ÑXYÙ\”Ý]OÝË™XYÙ\”Ý]N›ŠK
_Y[ÙH^Û[™N–™]™\[™NËœ™]™\[™KXÝ[ÛŽË˜XÝ[Û‹\ÑXYÙ\”Ý]NËš\ÑXYÙ\”Ý]KXYÙ\”Ý]NË™XYÙ\”Ý]K™^›[KÏOO[[ÊÏTÏT‹O]JN”ÏTË›™^T‹]›[™\ßV›ŸVÝÏ]Ë›™^]Ú[JÈOO[[	‰ÈOOYJNÚYŠÏOO[[ÛO]N”Ë›™^YË^JK›Y[[Ú^™YÝ]JI‰ŠHL	‰ŠSKˆOO[[
JJ]›ÝÈŽÝ›Y[[Ú^™YÝ]O]K˜˜\ÙTÝ]O[K˜˜\ÙT]Y]YOTËK›\Ý™[™\™YÝ]O]_\™]\›ˆOO[[	‰ŠK›[™\ÏL
KÝ›Y[[Ú^™YÝ]KK™\Ü]Ú_Y[˜Ý[Ûˆ›Ê
^Ý˜\ˆOV]

KYKœ]Y]YNÚYŠOO[[
]›ÝÈ\œ›ÜŠÊÌLJJNÛ‹›\Ý™[™\™Y™YXÙ\]Ý˜\ˆO[‹™\Ü]Ú[‹œ[™[™ËOYK›Y[[Ú^™YÝ]NÚYŠOO[[
^Û‹œ[™[™Ï[[Ý˜\ˆO[[›™^ÙÈO]
KK˜XÝ[ÛŠKO[K›™^ÝÚ[JHOO[
NÞJKK›Y[[Ú^™YÝ]J_
HL
KK›Y[[Ú^™YÝ]O]KK˜˜\ÙT]Y]YOOO[[	‰ŠK˜˜\ÙTÝ]O]JK‹›\Ý™[™\™YÝ]O]_\™]\›–ÝKW_Y[˜Ý[Ûˆš
KŠ^Ý˜\ˆO[]V]

KOTÝÚYŠJ^ÚYŠOO]›ÚY
]›ÝÈ\œ›ÜŠÊÊJNÛ[Š
_Y[ÙHYJ
NÝ˜\ˆOH^J
]
K›Y[[Ú^™YÝ]KŠNÛI‰Š›Y[[Ú^™YÝ]O[‹HL
K[œ]Y]YNÝ˜\ˆÏQÚ˜š[™
[K
NÚYŠJŒËÝJK™Ù]Û˜\ÚÝOOY__ÝOO[[	‰šÝ›Y[[Ú^™YÝ]KYÉŒJ^ÚYŠK™›YÜßLŒZJK

K˜š[™
[K‹JK[
KOO[[
]›ÝÈ\œ›ÜŠÊÍJJNÝ_
[‰ŒL
HOOLÚ
KKŠ_\™]\›ˆŸY[˜Ý[ÛˆÚ
KŠ^Ý™›YÜßLMŒÎ^ÙÙ]Û˜\ÚÝ™K˜[YN›ŸKO[]\]T]Y]YKOOO[[ÊOSÛÊ
K]\]T]Y]YOYKKœÝÜ™\ÏVÝJNŠYKœÝÜ™\ËOO[[ÙKœÝÜ™\ÏVÝN›‹œ\Ú

J_Y[˜Ý[Ûˆ
K‹J^ÙK˜[YO[‹K™Ù]Û˜\ÚÝXK
JI‰šÚ

_Y[˜Ý[ÛˆÚ
KŠ^Ü™]\›ˆŠ[˜Ý[ÛŠ
^Ò
JI‰šÚ

_J_Y[˜Ý[Ûˆ

^Ý˜\ˆO]™Ù]Û˜\ÚÝÝ]˜[YNÝž^Ý˜\ˆYJ
NÜ™]\›ˆ^JŠ_XØ]ÚÜ™]\›ˆL_Y[˜Ý[ÛˆÚ

^Ý˜\ˆO^šJŠNÙHOO[[	‰š™JKŠ_Y[˜Ý[Ûˆ›Ê
^Ý˜\ˆOZJ
NÚYŠ\[ÙˆOH™[˜Ý[ÛˆŠ^Ý˜\ˆ]ÚYŠ[Š
KšJ^Ý›ŠL
NÝž^ÛŠ
_Yš[˜[^Ý›ŠLJ___\™]\›ˆK›Y[[Ú^™YÝ]OYK˜˜\ÙTÝ]O]Kœ]Y]YO^Ü[™[™Î›[[™\ÎŒ\Ü]Ú›[\Ý™[™\™Y™YXÙ\Ž›Û‹\Ý™[™\™YÝ]NK_Y[˜Ý[ÛˆZ
K‹J^Ü™]\›ˆ˜˜\ÙTÝ]O[‹[Ê]\[ÙˆOOH™[˜Ý[ÛˆØN›ÛŠ_Y[˜Ý[Ûˆ
K‹K
^ÚYŠ[

J]›ÝÈ\œ›ÜŠÊJJNÚYŠYK˜XÝ[Û‹OO[[
^Ý˜\ˆO^Ü^[ØY›XÝ[ÛŽ™^›[\Õ˜[œÚ][ÛŽˆLÝ]\Îˆœ[™[™È‹˜[YN›[™X\ÛÛŽ›[\Ý[™\œÎ–×K[Ž™[˜Ý[ÛŠJ^ÝK›\Ý[™\œËœ\Ú
J__NÞ‹•OO[[ÛŠL
NKš\Õ˜[œÚ][ÛHLKJJKYKœ[™[™ËOO[[ÊK›™^YKœ[™[™Ï]KZ
KJJNŠK›™^[‹›™^Kœ[™[™Ï[‹›™^]J__Y[˜Ý[ÛˆZ
J^Ý˜\ˆYK˜XÝ[Û‹OYKœ^[ØY]œÝ]NÚYŠKš\Õ˜[œÚ][ÛŠ^Ý˜\ˆO^‹•O^ßNÞ‹•[NÝž^Ý˜\ˆÏ[ŠJKÏ^‹”ÎÔÈOO[[	‰”ÊKÊK
KÊ_XØ]Ú
Ê^×ÛÊKÊ_Yš[˜[^Þ‹•]__Y[ÙHž^ÝO[ŠJK
KJ_XØ]Ú
Ê^×ÛÊKÊ__Y[˜Ý[Ûˆ
KŠ^ÛˆOO[[	‰\[ÙˆOH›Øš™XÝ‰‰\[Ùˆ‹[OH™[˜Ý[ÛˆÛ‹[Š[˜Ý[ÛŠJ^Ô
KJ_K[˜Ý[ÛŠJ^Ü™]\›ˆÛÊKJ_JN”
KŠ_Y[˜Ý[Ûˆ
KŠ^ÙKœÝ]\ÏH™[š[Y‹K˜[YO[‹š
JKœÝ]O[‹O]œ[™[™ËHOO[[	‰ŠYK›™^OOYOÝœ[™[™Ï[[Š[‹›™^K›™^[‹Z
ŠJJ_Y[˜Ý[ÛˆÛÊKŠ^Ý˜\ˆO]œ[™[™ÎÚYŠœ[™[™Ï[[HOO[[
^ØOXK›™^ÙÈKœÝ]\ÏHœ™Z™XÝY‹Kœ™X\ÛÛ[‹š
JKOYK›™^ÝÚ[JHOOXJ_]˜XÝ[Û[[Y[˜Ý[Ûˆš

^Ý]›\Ý[™\œÎÙ›ÜŠ˜\ˆOLÙO›[™ÝÙJÊÊJÙWJJ
_Y[˜Ý[ÛˆÚ
J^Ü™]\›ˆ_Y[˜Ý[ÛˆZ
J^ÚYŠÝ
^Ý˜\ˆ^™›Ü›TÝ]NÚYŠˆOO[[
^ÝžÝ˜\ˆO[]ÚYŠÝ
^ÚYŠ
^ÙNžÙ›ÜŠ˜\ˆPOTNÛ››ÙU\HOONÊ^ÚYŠ]J^Û[[Øœ™XZÈ_ZYŠQÙJ›™^ÚX›[™ÊKOO[[
^Û[[Øœ™XZÈ__]O[™]K]OOOH‘ˆHŸOOOH‘ˆÛ›[ZYŠ
^ÐQÙJ›™^ÚX›[™ÊKO[™]OOOH‘ˆHŽØœ™XZÈ_ZZJJ_XOHL_XI‰ŠO[–ÌJ__\™]\›ˆZJ
K‹›Y[[Ú^™YÝ]O[‹˜˜\ÙTÝ]OYKO^Ü[™[™Î›[[™\ÎŒ\Ü]Ú›[\Ý™[™\™Y™YXÙ\Ž’Ú\Ý™[™\™YÝ]N™_K‹œ]Y]YOXKY˜š[™
[]JKK™\Ü]Ú[‹OP›ÊLJKOV[Ë˜š[™
[]LKKœ]Y]YJKOZJ
K^ÜÝ]N™K\Ü]Ú›[XÝ[ÛŽ[™[™Î›[KKœ]Y]YO[R˜š[™
[]KŠK™\Ü]Ú[‹K›Y[[Ú^™YÝ]O]ÙK‹LW_Y[˜Ý[Ûˆš

^Ý˜\ˆOV]

NÜ™]\›ˆš
K]
_Y[˜Ý[Ûˆš
KŠ^ÚYŠOU[ÊKÚ
VÌKY›
ÛŠVÌK\[ÙˆOOH›Øš™XÝ‰‰™HOO[[	‰\[ÙˆK[OH™[˜Ý[ÛˆŠ]ž^Ý˜\ˆO\XJJ_XØ]Ú
J^Ý›ÝÈOOOWØOÜÛ›_Y[ÙHOYNÙOV]

NÝ˜\ˆYKœ]Y]YKO[™\Ü]ÚÜ™]\›ˆˆOOYK›Y[[Ú^™YÝ]I‰Š]™›YÜßLŒZJK

KÞ˜š[™
[ŠK[
JKØKK_Y[˜Ý[ÛˆÞ
J^Ý˜XÝ[ÛY_Y[˜Ý[ÛˆÚ

^Ý˜\ˆOV]

KS]ÚYŠˆOO[[
\™]\›ˆš
K‹
NÖ]

KOYK›Y[[Ú^™YÝ]KV]

NÝ˜\ˆO[‹œ]Y]YK™\Ü]ÚÜ™]\›ˆ‹›Y[[Ú^™YÝ]O]ÙKKLW_Y[˜Ý[ÛˆZJK‹J^Ü™]\›ˆ^ÝYÎÜ™X]N›‹\Î˜K[œÝ™K™^›[KO[]\]T]Y]YKOOO[[	‰ŠOSÛÊ
K]\]T]Y]YOYJKYK›\ÝY™™XÝOO[[ÙK›\ÝY™™XÝ]›™^]ŠO[‹›™^‹›™^]›™^XKK›\ÝY™™XÝ]
KY[˜Ý[Ûˆ

^Ü™]\›žÙ\Ý›ÞN›ÚY™\ÛÝ\˜ÙN›ÚY_Y[˜Ý[Ûˆ	

^Ü™]\›ˆ]

K›Y[[Ú^™YÝ]_Y[˜Ý[Ûˆ
K‹J^Ý˜\ˆZJ
NØOXOOO]›ÚYÛ[˜K]™›YÜß]›Y[[Ú^™YÝ]OVZJ_K

K‹J_Y[˜Ý[ÛˆJK‹J^Ý˜\ˆV]

NØOXOOO]›ÚYÛ[˜NÝ˜\ˆO[›Y[[Ú^™YÝ]Kš[œÝÓ]OO[[	‰˜HOO[[	‰‘ÊK]›Y[[Ú^™YÝ]K™\ÊOÛ›Y[[Ú^™YÝ]OVZJKK‹JNŠ]™›YÜß]›Y[[Ú^™YÝ]OVZJ_KK‹JJ_Y[˜Ý[ÛˆZ
J^Ù
ÎLM‹J_Y[˜Ý[Ûˆ
J^ÖJŒJ_Y[˜Ý[ÛˆY
J^Ü™]\›ˆJ‹J_Y[˜Ý[Ûˆ™
J^Ü™]\›ˆJJ_Y[˜Ý[ÛˆY
J^ÚYŠ\[ÙˆOOH™[˜Ý[ÛˆŠ^Ý]

NÝ˜\ˆYJ
NÜ™]\›ˆ[˜Ý[ÛŠ
^Ý\[ÙˆOH™[˜Ý[ÛˆÛŠ
N™J[
__ZYŠHO[[
\™]\›ˆ]

KK˜Ý\œ™[][˜Ý[ÛŠ
^ÙK˜Ý\œ™[[[_Y[˜Ý[ÛˆY
KŠ^Û[ˆO[[Û‹˜ÛÛ˜Ø]
ÝJN›[JY˜š[™
[K
KŠ_Y[˜Ý[ÛˆÊ
^ßY[˜Ý[ÛˆÙ
J^Ý˜\ˆV]

NÙOYOOO]›ÚYÛ[™NÝ˜\ˆO[‹›Y[[Ú^™YÝ]NÜ™]\›ˆHOO[[	‰‘ÊKVÌWJOØVÌNŠ‹›Y[[Ú^™YÝ]OVÝWK
_Y[˜Ý[Ûˆ
J^Ý˜\ˆV]

NÙOYOOO]›ÚYÛ[™NÝ˜\ˆO[‹›Y[[Ú^™YÝ]NÚYŠHOO[[	‰‘ÊKVÌWJJ\™]\›ˆVÌNÚYŠO]

KšJ^Ý›ŠL
NÝž^Ý

_Yš[˜[^Ý›ŠLJ__\™]\›ˆ‹›Y[[Ú^™YÝ]OVØKWK_Y[˜Ý[ÛˆÛÊKŠ^Ü™]\›ˆOO]›ÚY
[‰ŒLÌÍÍN
HOOLÝ›Y[[Ú^™YÝ]OYNŠ›Y[[Ú^™YÝ]O[‹][J
K]›[™\ß]›Ÿ]Š_Y[˜Ý[Ûˆ™
K‹J^Ü™]\›ˆJ‹JOÛŽ‘ÚK˜Ý\œ™[OO[[ÊQÛÊ‹JKJJ_
HL
K
NŠ[‰ŠOOOLÊHL›Y[[Ú^™YÝ]O[ŠNŠ][J
K]›[™\ß]›Ÿ]J_Y[˜Ý[ÛˆÙ
K‹K
^Ý˜\ˆOQ‹œÑ‹œ]HOOL	‰ŽOÝNŽÝ˜\ˆO^‹•Ï^ßNÞ‹•YË[ÊLKKŠNÝž^Ý˜\ˆÏ[

KÏ^‹”ÎÚYŠÈOO[[	‰ÊËÊKÈOO[[	‰\[ÙˆÏOH›Øš™XÝ‰‰\[ÙˆË[OH™[˜Ý[ÛˆŠ^Ý˜\ˆWÞ
ËJNÔJKYJ
J_Y[ÙHJKKYJ
J_XØ]Ú

^ÔJKÝ[Ž™[˜Ý[ÛŠ
^ßKÝ]\Îˆœ™Z™XÝY‹™X\ÛÛŽ–KYJ
J_Yš[˜[^Ñ‹œ]K‹•[__Y[˜Ý[Ûˆ^

^ßY[˜Ý[ÛˆÊK‹J^ÚYŠYÈOOMJ]›ÝÈ\œ›ÜŠÊÍŠJNÝ˜\ˆ]Y

Kœ]Y]YNÛÙ
K‹OO[[Ö^™[˜Ý[ÛŠ
^Ü™]\›ˆÙ

KŠJ_J_Y[˜Ý[ÛˆY

^Ý˜\ˆO]›Y[[Ú^™YÝ]NÚYŠHOO[[
\™]\›ˆNÙO^ÛY[[Ú^™YÝ]N’‹˜\ÙTÝ]N’‹˜\ÙT]Y]YN›[]Y]YNžÜ[™[™Î›[[™\ÎŒ\Ü]Ú›[\Ý™[™\™Y™YXÙ\Ž›Û‹\Ý™[™\™YÝ]N’ŸK™^›[NÝ˜\ˆ^ßNÜ™]\›ˆK›™^^ÛY[[Ú^™YÝ]N›‹˜\ÙTÝ]N›‹˜\ÙT]Y]YN›[]Y]YNžÜ[™[™Î›[[™\ÎŒ\Ü]Ú›[\Ý™[™\™Y™YXÙ\Ž›Û‹\Ý™[™\™YÝ]N›ŸK™^›[K›Y[[Ú^™YÝ]OYK]˜[\›˜]KOO[[	‰Š›Y[[Ú^™YÝ]OYJK_Y[˜Ý[ÛˆÙ

^Ý˜\ˆO]Y

K›™^œ]Y]YNÔJKßKYJ
J_Y[˜Ý[ÛˆÛÊ
^Ü™]\›ˆÙJ\Ê_Y[˜Ý[Ûˆ™

^Ü™]\›ˆ]

K›Y[[Ú^™YÝ]_Y[˜Ý[Ûˆ

^Ü™]\›ˆ]

K›Y[[Ú^™YÝ]_Y[˜Ý[Ûˆ^

^Ù›ÜŠ˜\ˆO]œ™]\›ŽÙHOO[[Ê^ÜÝÚ]Ú
KYÊ^ØØ\ÙH˜Ø\ÙHÎ˜\ˆPYJ
NÝZ›ŠŠNÝ˜\ˆOQ[ŠKŠNØHOO[[	‰Š™JKKŠKØJKKŠJKO^ØØXÚN™ÛÊ
_Kœ^[ØYYNÜ™]\›ŸYOYKœ™]\›Ÿ_Y[˜Ý[Ûˆ
KŠ^Ý˜\ˆOPYJ
NÛ^Û[™N˜K™]™\[™NŒXÝ[ÛŽ›‹\ÑXYÙ\”Ý]NˆLKXYÙ\”Ý]N›[™^›[K[

OÛY
KŠNŠ[ÊK‹JKˆOO[[	‰Š™J‹JK
‹KJJJ_Y[˜Ý[Ûˆ
KŠ^Ý˜\ˆOPYJ
NÔJK‹J_Y[˜Ý[ÛˆJK‹J^Ý˜\ˆ^Û[™N˜K™]™\[™NŒXÝ[ÛŽ›‹\ÑXYÙ\”Ý]NˆLKXYÙ\”Ý]N›[™^›[NÚYŠ[

J[Y
K
NÙ[Ù^Ý˜\ˆO]˜[\›˜]NÚYŠ›[™\ÏOOL	‰ŠOOO[[K›[™\ÏOOL
I‰ŠOYK›\Ý™[™\™Y™YXÙ\‹HOO[[
J]ž^Ý˜\ˆOYK›\Ý™[™\™YÝ]KÏ]JKŠNÚYŠš\ÑXYÙ\”Ý]OHL™XYÙ\”Ý]OYËJËJJ\™]\›ˆÜÊK
KOO[[	‰’œÊ
KL_XØ]ÚßZYŠ[ÊKJKˆOO[[
\™]\›ˆ™J‹JK
‹KJKL\™]\›ˆL_Y[˜Ý[Ûˆ[ÊK‹J^ÚYŠO^Û[™NŒ‹™]™\[™N˜J
KXÝ[ÛŽ˜K\ÑXYÙ\”Ý]NˆLKXYÙ\”Ý]N›[™^›[K[

J^ÚYŠJ]›ÝÈ\œ›ÜŠÊÎJJ_Y[ÙHO[Ê‹KŠKHOO[[	‰š™JKŠ_Y[˜Ý[Ûˆ[

^Ý˜\ˆO]˜[\›˜]NÜ™]\›ˆOO[]HOO[[	‰™OOO[]Y[˜Ý[ÛˆY
J^ÒO[ÛHLÝ˜\ˆ]œ[™[™ÎÛOO[[ÙK›™^YNŠK›™^[‹›™^‹›™^YJKœ[™[™ÏY_Y[˜Ý[Ûˆ
KŠ^ÚYŠ
‰NM
HOOL
^Ý˜\ˆOYK›[™\ÎØI]œ[™[™Ó[™\ËŸXKK›[™\Ï[‹YŠŠ__]˜\ˆ^Ü™XYÛÛ^œÙK\ÙN˜Û\ÙPØ[˜XÚÎ‘Ý\ÙPÛÛ^‘Ý\ÙQY™™XÝ‘Ý\ÙR[\\˜]]™R[™N‘Ý\ÙS^[Ý]Y™™XÝ‘Ý\ÙR[œÙ\[Û‘Y™™XÝ‘Ý\ÙSY[[Î‘Ý\ÙT™YXÙ\Ž‘Ý\ÙT™YŽ‘Ý\ÙTÝ]N‘Ý\ÙQXYÕ˜[YN‘Ý\ÙQY™\œ™Y˜[YN‘Ý\ÙU˜[œÚ][ÛŽ‘Ý\ÙTÞ[˜Ñ^\›˜[ÝÜ™N‘Ý\ÙRY‘Ý\ÙRÜÝ˜[œÚ][Û”Ý]\Î‘Ý\ÙQ›Ü›TÝ]N‘Ý\ÙPXÝ[Û”Ý]N‘Ý\ÙSÜ[Z\ÝXÎ‘Ý\ÙSY[[ÐØXÚN‘Ý\ÙPØXÚT™Yœ™\Ú‘ÝKY^Ü™XYÛÛ^œÙK\ÙN˜Û\ÙPØ[˜XÚÎ™[˜Ý[ÛŠJ^Ü™]\›ˆJ
K›Y[[Ú^™YÝ]OVÝOOO]›ÚYÛ[™WKK\ÙPÛÛ^œÙK\ÙQY™™XÝ’Z\ÙR[\\˜]]™R[™N™[˜Ý[ÛŠKŠ^Û[ˆO[[Û‹˜ÛÛ˜Ø]
ÝJN›[
NMÌY˜š[™
[K
KŠ_K\ÙS^[Ý]Y™™XÝ™[˜Ý[ÛŠJ^Ü™]\›ˆ
NMÌJ_K\ÙR[œÙ\[Û‘Y™™XÝ™[˜Ý[ÛŠJ^Ù
‹J_K\ÙSY[[Î™[˜Ý[ÛŠJ^Ý˜\ˆZJ
NÙOYOOO]›ÚYÛ[™NÝ˜\ˆO]

NÚYŠšJ^Ý›ŠL
NÝž^Ý

_Yš[˜[^Ý›ŠLJ__\™]\›ˆ‹›Y[[Ú^™YÝ]OVØKWK_K\ÙT™YXÙ\Ž™[˜Ý[ÛŠKŠ^Ý˜\ˆOZJ
NÚYŠˆOO]›ÚY
^Ý˜\ˆ[ŠJNÚYŠšJ^Ý›ŠL
NÝž^ÛŠJ_Yš[˜[^Ý›ŠLJ___Y[ÙHYNÜ™]\›ˆK›Y[[Ú^™YÝ]OXK˜˜\ÙTÝ]O[^Ü[™[™Î›[[™\ÎŒ\Ü]Ú›[\Ý™[™\™Y™YXÙ\Ž\Ý™[™\™YÝ]N›KKœ]Y]YO]]™\Ü]ÚV˜š[™
[]
KØK›Y[[Ú^™YÝ]K_K\ÙT™YŽ™[˜Ý[ÛŠ
^Ý˜\ˆOZJ
NÜ™]\›ˆ^ØÝ\œ™[KK›Y[[Ú^™YÝ]O]K\ÙTÝ]N™[˜Ý[ÛŠ
^ÝP›Ê
NÝ˜\ˆO]œ]Y]YKY˜š[™
[]JNÜ™]\›ˆK™\Ü]Ú[‹Ý›Y[[Ú^™YÝ]K—_K\ÙQXYÕ˜[YN“Ë\ÙQY™\œ™Y˜[YN™[˜Ý[ÛŠJ^Ý˜\ˆZJ
NÜ™]\›ˆÛÊ‹J_K\ÙU˜[œÚ][ÛŽ™[˜Ý[ÛŠ
^Ý˜\ˆP›ÊLJNÜ™]\›ˆ[Ù˜š[™
[]œ]Y]YKLLJKJ
K›Y[[Ú^™YÝ]O]ÈLK_K\ÙTÞ[˜Ñ^\›˜[ÝÜ™N™[˜Ý[ÛŠKŠ^Ý˜\ˆO[]ZJ
NÚYŠÝ
^ÚYŠOO]›ÚY
]›ÝÈ\œ›ÜŠÊÊJNÛ[Š
_Y[Ù^ÚYŠYJ
KOO[[
]›ÝÈ\œ›ÜŠÊÍJJNÊ	ŒL
HOOLÚ
KKŠ_[›Y[[Ú^™YÝ]O[ŽÝ˜\ˆO^Ý˜[YN›‹Ù]Û˜\ÚÝ™_NÜ™]\›ˆœ]Y]YO]KZ
Ú˜š[™
[KK
KÝJKK™›YÜßLŒZJK

K˜š[™
[KK‹JK[
KŸK\ÙRY™[˜Ý[ÛŠ
^Ý˜\ˆZJ
KO^šY[YšY\”™Yš^ÚYŠÝ
^Ý˜\ˆ\Û‹OX[ŽÛJIŸŠOÌ‹YÙJJKLJJKÔÝš[™ÊÌŠJÛ‹OH°ªÈŠÙJÈ”ˆŠÛ‹][
ÊË‰‰ŠJÏH’ŠÛ‹ÔÝš[™ÊÌŠJKJÏH°®ÈŸY[ÙHS
ÊËOH°ªÈŠÙJÈœˆŠÛ‹ÔÝš[™ÊÌŠJÈ°®ÈŽÜ™]\›ˆ›Y[[Ú^™YÝ]OY_K\ÙRÜÝ˜[œÚ][Û”Ý]\ÎšÛË\ÙQ›Ü›TÝ]N”Z\ÙPXÝ[Û”Ý]N”Z\ÙSÜ[Z\ÝXÎ™[˜Ý[ÛŠ
^Ý˜\ˆOZJ
NÙK›Y[[Ú^™YÝ]OYK˜˜\ÙTÝ]O]Ý˜\ˆ^Ü[™[™Î›[[™\ÎŒ\Ü]Ú›[\Ý™[™\™Y™YXÙ\Ž›[\Ý™[™\™YÝ]N›[NÜ™]\›ˆKœ]Y]YO[‹OV[Ë˜š[™
[]LŠK‹™\Ü]ÚYKÝW_K\ÙSY[[ÐØXÚNž›Ë\ÙPØXÚT™Yœ™\Ú™[˜Ý[ÛŠ
^Ü™]\›ˆJ
K›Y[[Ú^™YÝ]O\^˜š[™
[]
__KÙ^Ü™XYÛÛ^œÙK\ÙN˜Û\ÙPØ[˜XÚÎœÙ\ÙPÛÛ^œÙK\ÙQY™™XÝ\ÙR[\\˜]]™R[™N˜Y\ÙR[œÙ\[Û‘Y™™XÝ™Y\ÙS^[Ý]Y™™XÝ›™\ÙSY[[Î›\ÙT™YXÙ\Ž™›\ÙT™YŽ‰\ÙTÝ]N™[˜Ý[ÛŠ
^Ü™]\›ˆ›
ÛŠ_K\ÙQXYÕ˜[YN“Ë\ÙQY™\œ™Y˜[YN™[˜Ý[ÛŠJ^Ý˜\ˆV]

NÜ™]\›ˆ™
‹]›Y[[Ú^™YÝ]KJ_K\ÙU˜[œÚ][ÛŽ™[˜Ý[ÛŠ
^Ý˜\ˆY›
ÛŠVÌKOV]

K›Y[[Ú^™YÝ]NÜ™]\›–Ý\[ÙˆOH˜›ÛÛX[ˆÝœXJ
KW_K\ÙTÞ[˜Ñ^\›˜[ÝÜ™Nš\ÙRY™™\ÙRÜÝ˜[œÚ][Û”Ý]\ÎšÛË\ÙQ›Ü›TÝ]N‘š\ÙPXÝ[Û”Ý]N‘š\ÙSÜ[Z\ÝXÎ™[˜Ý[ÛŠJ^Ý˜\ˆV]

NÜ™]\›ˆZ
‹]J_K\ÙSY[[ÐØXÚNž›Ë\ÙPØXÚT™Yœ™\ÚšK^Ü™XYÛÛ^œÙK\ÙN˜Û\ÙPØ[˜XÚÎœÙ\ÙPÛÛ^œÙK\ÙQY™™XÝ\ÙR[\\˜]]™R[™N˜Y\ÙR[œÙ\[Û‘Y™™XÝ™Y\ÙS^[Ý]Y™™XÝ›™\ÙSY[[Î›\ÙT™YXÙ\Ž•›Ë\ÙT™YŽ‰\ÙTÝ]N™[˜Ý[ÛŠ
^Ü™]\›ˆ›ÊÛŠ_K\ÙQXYÕ˜[YN“Ë\ÙQY™\œ™Y˜[YN™[˜Ý[ÛŠJ^Ý˜\ˆV]

NÜ™]\›ˆ]OO[[ÑÛÊ‹JNœ™
‹]›Y[[Ú^™YÝ]KJ_K\ÙU˜[œÚ][ÛŽ™[˜Ý[ÛŠ
^Ý˜\ˆU›ÊÛŠVÌKOV]

K›Y[[Ú^™YÝ]NÜ™]\›–Ý\[ÙˆOH˜›ÛÛX[ˆÝœXJ
KW_K\ÙTÞ[˜Ñ^\›˜[ÝÜ™Nš\ÙRY™™\ÙRÜÝ˜[œÚ][Û”Ý]\ÎšÛË\ÙQ›Ü›TÝ]N•Ú\ÙPXÝ[Û”Ý]N•Ú\ÙSÜ[Z\ÝXÎ™[˜Ý[ÛŠJ^Ý˜\ˆV]

NÜ™]\›ˆ]OO[[ÖZ
‹]JNŠ‹˜˜\ÙTÝ]O]Ý‹œ]Y]YK™\Ü]ÚJ_K\ÙSY[[ÐØXÚNž›Ë\ÙPØXÚT™Yœ™\ÚšKZO[[˜OLÙ[˜Ý[Ûˆ[

^Ý˜\ˆOV˜NÜ™]\›ˆ˜JÏLKZOOO[[	‰ŠZOV×JKÚ
ZKJ_Y[˜Ý[ÛˆØJJ^ÙOYKœ›ÜËœ™Y‹œ™YYHOO]›ÚYÙN›[Y[˜Ý[ÛˆÛ
J^Ý›ÝÈK‰	\[ÙOOXÑ\œ›ÜŠÊLJJNŠSØš™XÝœ›ÝÝ\KÔÝš[™Ë˜Ø[
JK\œ›ÜŠÊÌKOOH–ÛØš™XÝØš™XÝHÈ›Øš™XÝÚ]Ù^\ÈÈŠÓØš™XÝšÙ^\ÊJKš›Ú[Š‹ŠJÈŸHŽ
JJ_Y[˜Ý[Ûˆ

^Ý˜\ˆO]—Ú[š]Ü™]\›ˆJ—Ü^[ØY
_Y[˜Ý[Ûˆ™

^Ù[˜Ý[ÛˆJKŠ^ÚYŠ
^Ý˜\ˆSK™[][ÛœÎÑOO[[ÊK™[][ÛœÏVÚ—KK™›YÜßLMŠN‘œ\Ú
Š__Y[˜Ý[ÛˆŠKŠ^ÚYŠ]
\™]\›ˆ[Ù›ÜŠÚˆOO[[ÊYJKŠKZ‹œÚX›[™ÎÜ™]\›ˆ[Y[˜Ý[ÛˆJJ^Ù›ÜŠ˜\ˆ[™]ÈX\ÓHOO[[ÊSKšÙ^HOO[[Ú‹œÙ]
KšÙ^KJNš‹œÙ]
Kš[™^JKOSKœÚX›[™ÎÜ™]\›ˆŸY[˜Ý[Ûˆ
KŠ^Ü™]\›ˆO[›ŠKŠKKš[™^LKœÚX›[™Ï[[_Y[˜Ý[ÛˆJK‹
^Ü™]\›ˆKš[™^QÊSK˜[\›˜]KOO[[ÊQš[™^ÊK™›YÜßMÌL‹ŠN‘
NŠK™›YÜßMÌL‹ŠJNŠK™›YÜßLLMÍ‹Š_Y[˜Ý[ÛˆJJ^Ü™]\›ˆ	‰“K˜[\›˜]OOO[[	‰ŠK™›YÜßMÌLŠK_Y[˜Ý[ÛˆÊK‹J^Ü™]\›ˆOO[[‹YÈOOMÊ[ÛÊK›[ÙKJK‹œ™]\›SKŠNŠ[
‹
K‹œ™]\›SKŠ_Y[˜Ý[ÛˆÊK‹J^Ý˜\ˆQ\NÜ™]\›ˆOOPÏÓ
K‹œ›ÜË˜Ú[™[‹KšÙ^JNšˆOO[[	‰Š‹™[[Y[\OOO]\[ÙˆOH›Øš™XÝ‰‰OO[[	‰‰	\[ÙOOTI‰ž

OOOZ‹\JOÊ[
‹œ›ÜÊKØJ‹
K‹œ™]\›SKŠNŠR\Ê\KšÙ^Kœ›ÜË[K›[ÙKJKØJ‹
K‹œ™]\›SKŠ_Y[˜Ý[ÛˆÊK‹J^Ü™]\›ˆOO[[‹YÈOOM‹œÝ]S›ÙK˜ÛÛZ[™\’[™›ÈOOQ˜ÛÛZ[™\’[™›ß‹œÝ]S›ÙKš[\[Y[][ÛˆOOQš[\[Y[][ÛÊ][ÊK›[ÙKJK‹œ™]\›SKŠNŠ[
‹˜Ú[™[Ÿ×JK‹œ™]\›SKŠ_Y[˜Ý[Ûˆ
K‹K
^Ü™]\›ˆOO[[‹YÈOOMÏÊR[ŠK›[ÙKK
K‹œ™]\›SKŠNŠ[
‹
K‹œ™]\›SKŠ_Y[˜Ý[Ûˆ
K‹
^ÚYŠ\[ÙˆOHœÝš[™È‰‰šˆOOHˆŸ\[ÙˆOH›[X™\ˆŸ\[ÙˆOH˜šYÚ[Š\™]\›ˆ[ÛÊˆŠÚ‹K›[ÙK
K‹œ™]\›SKŽÚYŠ\[ÙˆOH›Øš™XÝ‰‰šˆOO[[
^ÜÝÚ]Ú
‹‰	\[ÙŠ^ØØ\ÙHœ™]\›ˆR\Ê‹\K‹šÙ^K‹œ›ÜË[K›[ÙK
KØJŠKœ™]\›SKØØ\ÙHNœ™]\›ˆ][Ê‹K›[ÙK
K‹œ™]\›SKŽØØ\ÙHN˜\ˆOZ‹—Ú[š]Ü™]\›ˆVJ‹—Ü^[ØY
K
K‹
_ZYŠ]
Š_
ŠJ\™]\›ˆR[Š‹K›[ÙK[
K‹œ™]\›SKŽÚYŠ\[Ùˆ‹[OH™[˜Ý[ÛˆŠ\™]\›ˆ
K[
ŠK
NÚYŠ‹‰	\[ÙOOWÊ\™]\›ˆ
K[
KŠK
NÙÛ
KŠ_\™]\›ˆ[Y[˜Ý[ÛˆŠK‹J^Ý˜\ˆZˆOO[[Ú‹šÙ^N›[ÚYŠ\[ÙˆOHœÝš[™È‰‰‘OOHˆŸ\[ÙˆOH›[X™\ˆŸ\[ÙˆOH˜šYÚ[Š\™]\›ˆOO[[Û[™ÊK‹ˆŠÑJNÚYŠ\[ÙˆOH›Øš™XÝ‰‰‘OO[[
^ÜÝÚ]Ú
‰	\[ÙŠ^ØØ\ÙHœ™]\›ˆšÙ^OOO]ÔÊK‹JN›[ØØ\ÙHNœ™]\›ˆšÙ^OOO]ÝÊK‹JN›[ØØ\ÙHNœ™]\›ˆQ—Ú[š]]
—Ü^[ØY
KŠK‹J_ZYŠ]

_

J\™]\›ˆOO[[Û[“
K‹K[
NÚYŠ\[Ùˆ[OH™[˜Ý[ÛˆŠ\™]\›ˆŠK‹[

KJNÚYŠ‰	\[ÙOOWÊ\™]\›ˆŠK‹[
K
KJNÙÛ
K
_\™]\›ˆ[Y[˜Ý[ÛˆŠK‹K
^ÚYŠ\[ÙˆOOHœÝš[™È‰‰–HOOHˆŸ\[ÙˆOOH›[X™\ˆŸ\[ÙˆOOH˜šYÚ[Š\™]\›ˆOSK™Ù]

_[Ê‹KˆŠÖK
NÚYŠ\[ÙˆOOH›Øš™XÝ‰‰–HOO[[
^ÜÝÚ]Ú
K‰	\[ÙŠ^ØØ\ÙHœ™]\›ˆOSK™Ù]
KšÙ^OOO[[Ñ–KšÙ^J_[Ê‹KK
NØØ\ÙHNœ™]\›ˆOSK™Ù]
KšÙ^OOO[[Ñ–KšÙ^J_[Ê‹KK
NØØ\ÙHN˜\ˆVK—Ú[š]Ü™]\›ˆO\
K—Ü^[ØY
KŠK‹K
_ZYŠ]
J_
JJ\™]\›ˆOSK™Ù]

_[
‹KK[
NÚYŠ\[ÙˆK[OH™[˜Ý[ÛˆŠ\™]\›ˆŠK‹[
JK
NÚYŠK‰	\[ÙOOWÊ\™]\›ˆŠK‹[
‹JK
NÙÛ
‹J_\™]\›ˆ[Y[˜Ý[ÛˆÝ
K‹J^Ù›ÜŠ˜\ˆ[[[[ÝZ‹ÝZLÝ[[ÜÝOO[[	‰›Ý›[™ÝÛÝ
ÊÊ^ÜÝš[™^›ÝÊÝ\ÝÝ[[
N•Ý\ÝœÚX›[™ÎÝ˜\ˆTŠKÝÛÝKJNÚYŠOO[[
^ÜÝOO[[	‰ŠÝUÝ
NØœ™XZß]	‰œÝ	‰˜˜[\›˜]OOO[[	‰™JKÝ
K]J‹Ý
KOO[[ÝXœœÚX›[™ÏXXÝUÝZYŠÝOOQ›[™Ý
\™]\›ˆŠKÝ
KÝ	‰™ZJKÝ
KÚYŠÝOO[[
^Ù›ÜŠÛÝ›[™ÝÛÝ
ÊÊ\ÝV
KÛÝKJKÝOO[[	‰Š]JÝ‹Ý
KOO[[Ý\ÝœœÚX›[™Ï\Ý\Ý
NÜ™]\›ˆÝ	‰™ZJKÝ
KY›ÜŠÝXJÝ
NÛÝ›[™ÝÛÝ
ÊÊUÝSŠÝKÝÛÝKJKÝOO[[	‰Š	‰•Ý˜[\›˜]HOO[[	‰œÝ™[]JÝšÙ^OOO[[ÛÝ•ÝšÙ^JK]JÝ‹Ý
KOO[[ÝUÝœœÚX›[™ÏUÝUÝ
NÜ™]\›ˆ	‰œÝ™›Ü‘XXÚ
[˜Ý[ÛŠ[Š^Ü™]\›ˆJK[Š_JKÝ	‰™ZJKÝ
KY[˜Ý[Ûˆ
K‹J^ÚYŠO[[
]›ÝÈ\œ›ÜŠÊMLJJNÙ›ÜŠ˜\ˆ[[[[ÝZ‹ÝZLÝ[[Q›™^

NÜÝOO[[	‰ˆX™Û™NÛÝ
ÊËQ›™^

J^ÜÝš[™^›ÝÊÝ\ÝÝ[[
N•Ý\ÝœÚX›[™ÎÝ˜\ˆ[TŠKÝ˜[YKJNÚYŠ[OO[[
^ÜÝOO[[	‰ŠÝUÝ
NØœ™XZß]	‰œÝ	‰–[‹˜[\›˜]OOO[[	‰™JKÝ
K]J[‹‹Ý
KOO[[ÝV[ŽœœÚX›[™ÏV[‹V[‹ÝUÝZYŠ™Û™J\™]\›ˆŠKÝ
KÝ	‰™ZJKÝ
KÚYŠÝOO[[
^Ù›ÜŠÈX™Û™NÛÝ
ÊËQ›™^

JXV
K˜[YKJKOO[[	‰Š]J‹Ý
KOO[[ÝXœœÚX›[™ÏXX
NÜ™]\›ˆÝ	‰™ZJKÝ
KY›ÜŠÝXJÝ
NÈX™Û™NÛÝ
ÊËQ›™^

JXSŠÝKÝ˜[YKJKOO[[	‰Š	‰˜˜[\›˜]HOO[[	‰œÝ™[]JšÙ^OOO[[ÛÝ˜šÙ^JK]J‹Ý
KOO[[ÝXœœÚX›[™ÏXX
NÜ™]\›ˆ	‰œÝ™›Ü‘XXÚ
[˜Ý[ÛŠŠ^Ü™]\›ˆJKŠ_JKÝ	‰™ZJKÝ
KY[˜Ý[ÛˆÝ
K‹J^ÚYŠ\[ÙˆOH›Øš™XÝ‰‰‘OO[[	‰‘\OOOPÉ‰‘šÙ^OOO[[	‰ŠQœ›ÜË˜Ú[™[ŠK\[ÙˆOH›Øš™XÝ‰‰‘OO[[
^ÜÝÚ]Ú
‰	\[ÙŠ^ØØ\ÙHžÙ›ÜŠ˜\ˆQšÙ^NÚˆOO[[Ê^ÚYŠ‹šÙ^OOO]
^ÚYŠQ\KOOPÊ^ÚYŠ‹YÏOOMÊ^ÛŠK‹œÚX›[™ÊKO[
‹œ›ÜË˜Ú[™[ŠKKœ™]\›SKOVNØœ™XZÈ_Y[ÙHYŠ‹™[[Y[\OOO]\[ÙˆOH›Øš™XÝ‰‰OO[[	‰‰	\[ÙOOTI‰ž

OOOZ‹\J^ÛŠK‹œÚX›[™ÊKO[
‹œ›ÜÊKØJK
KKœ™]\›SKOVNØœ™XZÈ[ŠKŠNØœ™XZßY[ÙHJKŠNÚZ‹œÚX›[™ßQ\OOOPÏÊOR[Šœ›ÜË˜Ú[™[‹K›[ÙKKšÙ^JKKœ™]\›SKOVJNŠOR\Ê\KšÙ^Kœ›ÜË[K›[ÙKJKØJK
KKœ™]\›SKOVJ_\™]\›ˆJJNØØ\ÙHNžÙ›ÜŠQšÙ^NÚˆOO[[Ê^ÚYŠ‹šÙ^OOO]
ZYŠ‹YÏOOM	‰š‹œÝ]S›ÙK˜ÛÛZ[™\’[™›ÏOOQ˜ÛÛZ[™\’[™›É‰š‹œÝ]S›ÙKš[\[Y[][ÛOOQš[\[Y[][ÛŠ^ÛŠK‹œÚX›[™ÊKO[
‹˜Ú[™[Ÿ×JKKœ™]\›SKOVNØœ™XZÈY[Ù^ÛŠKŠNØœ™XZßY[ÙHJKŠNÚZ‹œÚX›[™ßVO][ÊK›[ÙKJKKœ™]\›SKOV_\™]\›ˆJJNØØ\ÙHNœ™]\›ˆQ—Ú[š]]
—Ü^[ØY
KÝ
K‹J_ZYŠ]

J\™]\›ˆÝ
K‹JNÚYŠ

J^ÚYŠZ

K\[ÙˆOH™[˜Ý[ÛˆŠ]›ÝÈ\œ›ÜŠÊML
JNÜ™]\›ˆ]˜Ø[

K
K‹J_ZYŠ\[Ùˆ[OH™[˜Ý[ÛˆŠ\™]\›ˆÝ
K‹[

KJNÚYŠ‰	\[ÙOOWÊ\™]\›ˆÝ
K‹[
K
KJNÙÛ
K
_\™]\›ˆ\[ÙˆOHœÝš[™È‰‰‘OOHˆŸ\[ÙˆOH›[X™\ˆŸ\[ÙˆOH˜šYÚ[ÊHˆŠÑˆOO[[	‰š‹YÏOOMÊŠK‹œÚX›[™ÊKO[
‹
KKœ™]\›SKOVJNŠŠKŠKO[ÛÊK›[ÙKJKKœ™]\›SKOVJKJJJN›ŠKŠ_\™]\›ˆ[˜Ý[ÛŠK‹J^Ýž^Ö˜OLÝ˜\ˆPÝ
K‹JNÜ™]\›ˆZO[[XØ]Ú
Ý
^ÚYŠÝOOWØ_ÝOO\Û
]›ÝÈÝÝ˜\ˆ]™JŽKÝ[K›[ÙJNÜ™]\›ˆ›[™\ÏVKœ™]\›SK__]˜\ˆO]™
L
K™]™
LJKÙOT
[
K™O[[Ù[˜Ý[ÛˆŠ
^Ý˜\ˆO]˜[\›˜]NÓÊ˜Ý\œ™[	ŒJKÊÙK
K™OOO[[	‰ŠOOO[[ÚK˜Ý\œ™[OO[[K›Y[[Ú^™YÝ]HOO[[
I‰Š™O]
_Y[˜Ý[ÛˆÙ

^ÚYŠYÏOOLŒŠ^ÚYŠÊ˜Ý\œ™[
KÊÙK
K™OOO[[
^Ý˜\ˆO]˜[\›˜]NÙHOO[[	‰™K›Y[[Ú^™YÝ]HOO[[	‰Š™O]
__Y[ÙHÛŠ
_Y[˜Ý[ÛˆÛŠ
^ÓÊ˜Ý\œ™[
KÊÙKÙK˜Ý\œ™[
_Y[˜Ý[Ûˆ[Š
^ÕÊÙJK™OOO]	‰Š™O[[
KÊ
_]˜\ˆT

NÙ[˜Ý[Ûˆ

^Ù›ÜŠ˜\ˆO]ÙHOO[[Ê^ÚYŠKYÏOOLLÊ^Ý˜\ˆYK›Y[[Ú^™YÝ]NÚYŠˆOO[[	‰Š[‹™ZY˜]YOO[[‹™]OOOH‰ÈŸÝJŠJJ\™]\›ˆ_Y[ÙHYŠKYÏOOLNI‰™K›Y[[Ú^™Y›ÜËœ™]™X[Ü™\ˆOO]›ÚY
^ÚYŠ
K™›YÜÉŒLŽ
HOOL
\™]\›ˆ_Y[ÙHYŠK˜Ú[OO[[
^ÙK˜Ú[œ™]\›YKOYK˜Ú[ØÛÛ[Y_ZYŠOOO]
Xœ™XZÎÙ›ÜŠÙKœÚX›[™ÏOO[[Ê^ÚYŠKœ™]\›OO[[Kœ™]\›OO]
\™]\›ˆ[ÙOYKœ™]\›ŸYKœÚX›[™Ëœ™]\›YKœ™]\›‹OYKœÚX›[™ß\™]\›ˆ[Y[˜Ý[Ûˆ[ÊK‹J^ÙO]›Y[[Ú^™YÝ]K[ŠKJK[O[[ÙNŠßKKŠK›Y[[Ú^™YÝ]O[‹›[™\ÏOOL	‰Š\]T]Y]YK˜˜\ÙTÝ]O[Š_]˜\ˆÏ^Ù[œ]Y]YTÙ]Ý]N™[˜Ý[ÛŠKŠ^Ý]—Ü™XXÝ[\›˜[ÎÝ˜\ˆOPYJ
KZ›ŠJNÛœ^[ØYYKˆO[[	‰Š˜Ø[˜XÚÏ[ŠKOQ[ŠJKHOO[[	‰Š™JKJKØJKJJ_K[œ]Y]YT™\XÙTÝ]N™[˜Ý[ÛŠKŠ^Ý]—Ü™XXÝ[\›˜[ÎÝ˜\ˆOPYJ
KZ›ŠJNÛYÏLKœ^[ØYYKˆO[[	‰Š˜Ø[˜XÚÏ[ŠKOQ[ŠJKHOO[[	‰Š™JKJKØJKJJ_K[œ]Y]YQ›Ü˜ÙU\]N™[˜Ý[ÛŠJ^Ý]—Ü™XXÝ[\›˜[ÎÝ˜\ˆPYJ
KOZ›ŠŠNØKYÏL‹HO[[	‰ŠK˜Ø[˜XÚÏYJKOQ[ŠKŠKHOO[[	‰Š™JKŠKØJKŠJ__NÙ[˜Ý[Ûˆ
K‹KKJ^Ü™]\›ˆ]œÝ]S›ÙK\[ÙˆœÚÝ[ÛÛ\Û™[\]OOH™[˜Ý[ÛˆÝœÚÝ[ÛÛ\Û™[\]JKKJN™Kœ›ÝÝ\I‰™Kœ›ÝÝ\Kš\Ô\™T™XXÝÛÛ\Û™[È]ØJ‹J_]ØJJNˆLY[˜Ý[ÛˆY
K‹J^ÝYKœÝ]K\[ÙˆK˜ÛÛ\Û™[Ú[™XÙZ]™T›ÜÏOH™[˜Ý[Ûˆ‰‰™K˜ÛÛ\Û™[Ú[™XÙZ]™T›ÜÊ‹JK\[ÙˆK•S”ÐQ‘WØÛÛ\Û™[Ú[™XÙZ]™T›ÜÏOH™[˜Ý[Ûˆ‰‰™K•S”ÐQ‘WØÛÛ\Û™[Ú[™XÙZ]™T›ÜÊ‹JKKœÝ]HOO]	‰–Ë™[œ]Y]YT™\XÙTÝ]JKKœÝ]K[
_Y[˜Ý[ÛˆÚJJ^Ý˜\ˆYNÚYŠœ™Yˆš[ˆJ^Û^ßNÙ›ÜŠ˜\ˆH[ˆJXHOOHœ™Yˆ‰‰Š–ØWOYVØWJ_ZYŠ]™Y˜][›ÜÊ^ÛOOYI‰Š]ŠßKŠJNÙ›ÜŠ˜\ˆ[ˆ
[–ÛOOO]›ÚY	‰Š–ÛO]ÛJ_\™]\›ˆŸ]˜\ˆ›]\[Ùˆ™\Ü\œ›ÜOH™[˜Ý[ÛˆÜ™\Ü\œ›ÜŽ™[˜Ý[ÛŠ
^ÚYŠ\[ÙˆÚ[™ÝÏOH›Øš™XÝ‰‰\[ÙˆÚ[™ÝË‘\œ›Ü‘]™[OH™[˜Ý[ÛˆŠ^Ý˜\ˆO[™]ÈÚ[™ÝË‘\œ›Ü‘]™[
™\œ›Üˆ‹ØX˜›\ÎˆLØ[˜Ù[X›NˆLY\ÜØYÙN\[ÙˆOH›Øš™XÝ‰‰OO[[	‰\[Ùˆ›Y\ÜØYÙOOHœÝš[™ÈÔÝš[™Ê›Y\ÜØYÙJN”Ýš[™Ê
K\œ›ÜŽJNÚYŠ]Ú[™ÝË™\Ü]Ú]™[
JJ\™]\›ŸY[ÙHYŠ\[Ùˆ›ØÙ\ÜÏOH›Øš™XÝ‰‰\[Ùˆ›ØÙ\ÜË™[Z]OH™[˜Ý[ÛˆŠ^Ü›ØÙ\ÜË™[Z]
[˜Ø]YÚ^Ù\[Ûˆ‹
NÜ™]\›ŸXÛÛœÛÛK™\œ›ÜŠ
_NÙ[˜Ý[Ûˆ™

^Ý›

_Y[˜Ý[ÛˆY

^ØÛÛœÛÛK™\œ›ÜŠ
_Y[˜Ý[ÛˆY

^Ý›

_Y[˜Ý[Ûˆ›
J^Ýž^Ý˜\ˆ]›Û•[˜Ø]YÚ\œ›ÜŽÛŠK˜[YKØÛÛ\Û™[ÝXÚÎ™KœÝXÚßJ_XØ]Ú
J^ÜÙ][Y[Ý]
[˜Ý[ÛŠ
^Ý›ÝÈ_J__Y[˜Ý[Ûˆ
KŠ^Ýž^Ý˜\ˆO]›ÛØ]YÚ\œ›ÜŽØJ‹˜[YKØÛÛ\Û™[ÝXÚÎ›‹œÝXÚË\œ›Ü›Ý[™\žN™KYÏOOLOÙKœÝ]S›ÙN›[J_XØ]Ú

^ÜÙ][Y[Ý]
[˜Ý[ÛŠ
^Ý›ÝÈJ__Y[˜Ý[ÛˆÊKŠ^Ü™]\›ˆZ›ŠŠK‹YÏLË‹œ^[ØY^Ù[[Y[›[K‹˜Ø[˜XÚÏY[˜Ý[ÛŠ
^Ø›
J_KŸY[˜Ý[ÛˆÙ

^Ü™]\›ˆZ›Š
KYÏLËY[˜Ý[ÛˆÙ
K‹J^Ý˜\ˆ[‹\K™Ù]\š]™YÝ]Qœ›ÛQ\œ›ÜŽÚYŠ\[ÙˆOH™[˜Ý[ÛˆŠ^Ý˜\ˆOXK˜[YNÝœ^[ØYY[˜Ý[ÛŠ
^Ü™]\›ˆ
J_K˜Ø[˜XÚÏY[˜Ý[ÛŠ
^Ñ
K‹J__]˜\ˆO[‹œÝ]S›ÙNÛHOO[[	‰\[ÙˆK˜ÛÛ\Û™[YØ]ÚOH™[˜Ý[Ûˆ‰‰Š˜Ø[˜XÚÏY[˜Ý[ÛŠ
^Ñ
K‹JK\[ÙˆOH™[˜Ý[Ûˆ‰‰Š[OO[[Õ[[™]ÈÙ]
Ý\×JN•[‹˜Y
\ÊJNÝ˜\ˆÏXKœÝXÚÎÝ\Ë˜ÛÛ\Û™[YØ]Ú
K˜[YKØÛÛ\Û™[ÝXÚÎ™ÈOO[[ÙÎˆˆŸJ_J_Y[˜Ý[Ûˆž
K‹K
^ÚYŠ‹™›YÜßLÌÍŽHOO[[	‰\[ÙˆOOH›Øš™XÝ‰‰\[ÙˆK[OH™[˜Ý[ÛˆŠ^ÚYŠO[‹˜[\›˜]KHOO[[	‰•XJK‹L
KSÙK˜Ý\œ™[ˆOO[[
^ÜÝÚ]Ú
‹YÊ^ØØ\ÙHLÎœ™]\›ˆ™OOO[[ÜJ
N›‹˜[\›˜]OOO[[	‰—ÝOOL	‰ŠÝLÊK‹™›YÜÉKLMË‹™›YÜßMMLÍ‹‹›[™\Ï[OOOX›ÏÛ‹™›YÜßLMŒÎŠO[‹\]T]Y]YKOOO[[Û‹\]T]Y]YO[™]ÈÙ]
ØWJN™K˜Y
JKÝJK
JKLNØØ\ÙHŒŽœ™]\›ˆ‹™›YÜßMMLÍ‹OOOX›ÏÛ‹™›YÜßLMŒÎŠO[‹\]T]Y]YKOOO[[ÊO^Ý˜[œÚ][ÛœÎ›[X\šÙ\’[œÝ[˜Ù\Î›[™]žT]Y]YN›™]ÈÙ]
ØWJ_K‹\]T]Y]YOYJNŠYKœ™]žT]Y]YKOO[[ÙKœ™]žT]Y]YO[™]ÈÙ]
ØWJN›‹˜Y
JJKÝJK
JKL_]›ÝÈ\œ›ÜŠÊÍK‹YÊJ_\™]\›ˆÝJK
KJ
KL_ZYŠÝ
\™]\›ˆOSÙK˜Ý\œ™[HOO[[Ê
K™›YÜÉMLÍŠOOOL	‰ŠK™›YÜßLMŠKK™›YÜßMMLÍ‹K›[™\Ï[HOOZÉ‰ŠQ\œ›ÜŠÊŒŠKØØ]\ÙN˜_JK˜JÙJŠJJJNŠHOOZÉ‰ŠOQ\œ›ÜŠÊŒÊKØØ]\ÙN˜_JK˜JÙJKŠJJK]˜Ý\œ™[˜[\›˜]K™›YÜßMMLÍ‹	K[›[™\ß[OPÙJKŠKTÊœÝ]S›ÙKK
K[Ê
KÝOOM	‰ŠÝLŠJKLNÝ˜\ˆOQ\œ›ÜŠÊLŒ
KØØ]\ÙN˜_JNÚYŠOPÙJKŠKÏOO[[ÝÏVÝWNËœ\Ú
JKÝOOM	‰ŠÝLŠKOOO[[
\™]\›ˆLØOPÙJKŠKYNÙÞÜÝÚ]Ú
‹YÊ^ØØ\ÙHÎœ™]\›ˆ‹™›YÜßMMLÍ‹[	‹[‹›[™\ß]TÊ‹œÝ]S›ÙKK
K[Ê‹
KLNØØ\ÙHNšYŠO[‹\KO[‹œÝ]S›ÙK
‹™›YÜÉŒLŽ
OOOL	‰Š\[ÙˆK™Ù]\š]™YÝ]Qœ›ÛQ\œ›ÜOH™[˜Ý[ÛˆŸHOO[[	‰\[ÙˆK˜ÛÛ\Û™[YØ]ÚOH™[˜Ý[Ûˆ‰‰Š[OO[[U[‹š\ÊJJJJ\™]\›ˆ‹™›YÜßMMLÍ‹	K[‹›[™\ß[PÙ

KÙ
‹JK[Ê‹
KL_[[‹œ™]\›Ÿ]Ú[JˆOO[[
NÜ™]\›ˆL_]˜\ˆ™Q\œ›ÜŠÊŒJJKHLNÙ[˜Ý[Ûˆ]
K‹J^ÙK˜Ú[]OO[[Ø™
K[‹JN–JK˜Ú[‹J_Y[˜Ý[Ûˆ™
K‹K
^Û[‹œ™[™\ŽÝ˜\ˆOYKœ™YŽÚYŠœ™Yˆš[ˆJ^Ý˜\ˆO^ßNÙ›ÜŠ˜\ˆÈ[ˆJYÈOOHœ™Yˆ‰‰ŠVÙ×OXVÙ×J_Y[ÙHOXNÜ™]\›ˆÚJJKOPÛÊK‹KK
KÏ]ÛÊ
KOO[[	‰ˆQÊ›ÊK
KÛŠK
JNŠÝ	‰™É‰˜ÛÊJKK™›YÜßLK]
KK
KK˜Ú[
_Y[˜Ý[ÛˆÙ
K‹K
^ÚYŠOO[[
^Ý˜\ˆO[‹\NÜ™]\›ˆ\[ÙˆOOH™[˜Ý[Ûˆ‰‰ˆ\›ÊJI‰K™Y˜][›ÜÏOO]›ÚY	‰›‹˜ÛÛ\\™OOO[[ÊKYÏLMKK\O]K™
KKK
JNŠR\Ê‹\K[KKK›[ÙK
Kœ™YYKœ™Y‹œ™]\›YKK˜Ú[]
_ZYŠO]˜Ú[R[Ê
J^Ý˜\ˆO]K›Y[[Ú^™Y›ÜÎÚYŠ[‹˜ÛÛ\\™K[ˆOO[[ÛŽØKŠKJI‰œ™YOOYKœ™YŠ\™]\›ˆÛŠK
_\™]\›ˆK™›YÜßLK[›ŠKJKœ™YYKœ™Y‹œ™]\›YKK˜Ú[]Y[˜Ý[Ûˆ™
K‹K
^ÚYŠOO[[
^Ý˜\ˆO]›Y[[Ú^™Y›ÜÎÚYŠØJKJI‰œ™YOOYKœ™YŠZYŠHLKKœ[™[™Ô›ÜÏXO]K[Ê
JJ™›YÜÉŒLÌLÌŠHOOL	‰ŠHL
NÙ[ÙH™]\›ˆK›[™\Ï]›[™\ËÛŠK
_\™]\›ˆ›ÊK‹K
_Y[˜Ý[ÛˆY
KŠ^Ý˜\ˆOYKœ[™[™Ô›ÜËXK˜Ú[™[‹O]OO[[Ý›Y[[Ú^™YÝ]N›[ÚYŠK›[ÙOOOHšY[ˆŠ^ÚYŠ
K™›YÜÉŒLŽ
HOOL
^ÚYŠO]HOO[[ÝK˜˜\ÙS[™\ßŽ›‹OO[[
^Ù›ÜŠYK˜Ú[]˜Ú[OLÛOO[[Ê]O]_›[™\ß˜Ú[[™\Ë[œÚX›[™ÎÙK˜Ú[[™\Ï]IŸ˜_Y[ÙHK˜Ú[[™\ÏLK˜Ú[[[Ü™]\›ˆ™
KKŠ_ZYŠ
‰LÍŽÌLLŠHOOL
YK›Y[[Ú^™YÝ]O^Ø˜\ÙS[™\ÎŒØXÚTÛÛ›[KOO[[	‰˜[
KHOO[[ÝK˜ØXÚTÛÛ›[
KHOO[[Þš
KJN‘[Ê
KÙ
JNÙ[ÙH™]\›ˆK›[™\ÏYK˜Ú[[™\ÏMLÍŽÌLL‹™
KHOO[[ÝK˜˜\ÙS[™\ßŽ›‹Š_Y[ÙHHOO[[Ê[
KK˜ØXÚTÛÛ
Kš
KJKÛŠ
KK›Y[[Ú^™YÝ]O[[
NŠOO[[	‰˜[
K[
K[Ê
KÛŠ
JNÜ™]\›ˆ]
KŠKK˜Ú[Y[˜Ý[Ûˆ™
K‹J^Ý˜\ˆ]›Ê
NÜ™]\›ˆ[OO[[Û[žÜ\™[”—ØÝ\œ™[˜[YKÛÛ›KK›Y[[Ú^™YÝ]O^Ø˜\ÙS[™\Î›‹ØXÚTÛÛ›KOO[[	‰˜[
K[
K[Ê
KÙ
JKOO[[	‰•XJKKL
K[Y[˜Ý[ÛˆÛ
J^Ý˜\ˆYKœ™YŽÚYŠOO[[
]OO[[	‰œ™YˆOO[[	‰ŠK™›YÜßMNMMŠNÙ[Ù^ÚYŠ\[ÙˆˆOH™[˜Ý[Ûˆ‰‰\[ÙˆˆOH›Øš™XÝŠ]›ÝÈ\œ›ÜŠÊŽ
JNÊOO[[œ™YˆOO[ŠI‰ŠK™›YÜßMNMMŠ__Y[˜Ý[Ûˆ›ÊK‹K
^Ü™]\›ˆÚJJKPÛÊK‹K›ÚY
KO]ÛÊ
KOO[[	‰ˆQÊ›ÊK
KÛŠK
JNŠÝ	‰˜I‰˜ÛÊJKK™›YÜßLK]
K‹
KK˜Ú[
_Y[˜Ý[Ûˆ™
K‹KJ^Ü™]\›ˆÚJJKK\]T]Y]YO[[Uš
KK‹
KZ

KO]ÛÊ
KOO[[	‰ˆQÊ›ÊKJKÛŠKJJNŠÝ	‰˜I‰˜ÛÊJKK™›YÜßLK]
K‹JKK˜Ú[
_Y[˜Ý[ÛˆÙ
K‹K
^ÚYŠÚJJKKœÝ]S›ÙOOO[[
^Ý˜\ˆOUZKO[‹˜ÛÛ^\NÝ\[ÙˆOOH›Øš™XÝ‰‰›HOO[[	‰ŠO\ÙJJJKO[™]ÈŠKJKK›Y[[Ú^™YÝ]O]KœÝ]HOO[[	‰KœÝ]HOO]›ÚYÝKœÝ]N›[K\]\VËKœÝ]S›ÙO]KK—Ü™XXÝ[\›˜[ÏYKOYKœÝ]S›ÙKKœ›ÜÏXKKœÝ]OYK›Y[[Ú^™YÝ]KKœ™YœÏ^ßKÛÊJKO[‹˜ÛÛ^\KK˜ÛÛ^]\[ÙˆOOH›Øš™XÝ‰‰›HOO[[ÜÙJJN•ZKKœÝ]OYK›Y[[Ú^™YÝ]KO[‹™Ù]\š]™YÝ]Qœ›ÛT›ÜË\[ÙˆOOH™[˜Ý[Ûˆ‰‰Š[ÊK‹KJKKœÝ]OYK›Y[[Ú^™YÝ]JK\[Ùˆ‹™Ù]\š]™YÝ]Qœ›ÛT›ÜÏOH™[˜Ý[ÛˆŸ\[ÙˆK™Ù]Û˜\ÚÝ™Y›Ü™U\]OOH™[˜Ý[ÛˆŸ\[ÙˆK•S”ÐQ‘WØÛÛ\Û™[Ú[[Ý[OH™[˜Ý[Ûˆ‰‰\[ÙˆK˜ÛÛ\Û™[Ú[[Ý[OH™[˜Ý[ÛˆŸ
O]KœÝ]K\[ÙˆK˜ÛÛ\Û™[Ú[[Ý[OH™[˜Ý[Ûˆ‰‰K˜ÛÛ\Û™[Ú[[Ý[

K\[ÙˆK•S”ÐQ‘WØÛÛ\Û™[Ú[[Ý[OH™[˜Ý[Ûˆ‰‰K•S”ÐQ‘WØÛÛ\Û™[Ú[[Ý[

KHOO]KœÝ]I‰–Ë™[œ]Y]YT™\XÙTÝ]JKKœÝ]K[
KØJKKK
KJ
KKœÝ]OYK›Y[[Ú^™YÝ]JK\[ÙˆK˜ÛÛ\Û™[Y[Ý[OH™[˜Ý[Ûˆ‰‰ŠK™›YÜßMNMÌ
KOHLY[ÙHYŠOO[[
^ÝOYKœÝ]S›ÙNÝ˜\ˆÏYK›Y[[Ú^™Y›ÜËÏ[ÚJ‹ÊNÝKœ›ÜÏTÎÝ˜\ˆÏ]K˜ÛÛ^[‹˜ÛÛ^\NÛOUZK\[ÙˆOH›Øš™XÝ‰‰“OO[[	‰ŠO\ÙJ
JNÝ˜\ˆ[‹™Ù]\š]™YÝ]Qœ›ÛT›ÜÎÓ]\[ÙˆOH™[˜Ý[ÛˆŸ\[ÙˆK™Ù]Û˜\ÚÝ™Y›Ü™U\]OOH™[˜Ý[Ûˆ‹ÏYKœ[™[™Ô›ÜÈOOYË\[ÙˆK•S”ÐQ‘WØÛÛ\Û™[Ú[™XÙZ]™T›ÜÈOH™[˜Ý[Ûˆ‰‰\[ÙˆK˜ÛÛ\Û™[Ú[™XÙZ]™T›ÜÈOH™[˜Ý[ÛˆŸ
ßÈOO[JI‰Y
KKKJK[HLNÝ˜\ˆYK›Y[[Ú^™YÝ]NÝKœÝ]OT‹ØJKKK
KJ
KÏYK›Y[[Ú^™YÝ]KßˆOO]ß[Ê\[ÙˆOH™[˜Ý[Ûˆ‰‰Š[ÊK‹JKÏYK›Y[[Ú^™YÝ]JK
ÏP[Ÿ
K‹ËK‹ËJJOÊ\[ÙˆK•S”ÐQ‘WØÛÛ\Û™[Ú[[Ý[OH™[˜Ý[Ûˆ‰‰\[ÙˆK˜ÛÛ\Û™[Ú[[Ý[OH™[˜Ý[ÛˆŸ
\[ÙˆK˜ÛÛ\Û™[Ú[[Ý[OH™[˜Ý[Ûˆ‰‰K˜ÛÛ\Û™[Ú[[Ý[

K\[ÙˆK•S”ÐQ‘WØÛÛ\Û™[Ú[[Ý[OH™[˜Ý[Ûˆ‰‰K•S”ÐQ‘WØÛÛ\Û™[Ú[[Ý[

JK\[ÙˆK˜ÛÛ\Û™[Y[Ý[OH™[˜Ý[Ûˆ‰‰ŠK™›YÜßMNMÌ
JNŠ\[ÙˆK˜ÛÛ\Û™[Y[Ý[OH™[˜Ý[Ûˆ‰‰ŠK™›YÜßMNMÌ
KK›Y[[Ú^™Y›ÜÏXKK›Y[[Ú^™YÝ]O]ÊKKœ›ÜÏXKKœÝ]O]ËK˜ÛÛ^[KOTÊNŠ\[ÙˆK˜ÛÛ\Û™[Y[Ý[OH™[˜Ý[Ûˆ‰‰ŠK™›YÜßMNMÌ
KOHLJ_Y[Ù^ÝOYKœÝ]S›ÙKÊJKOYK›Y[[Ú^™Y›ÜË[ÚJ‹JKKœ›ÜÏSYKœ[™[™Ô›ÜË]K˜ÛÛ^Ï[‹˜ÛÛ^\KÏUZK\[ÙˆÏOH›Øš™XÝ‰‰ÈOO[[	‰ŠÏ\ÙJÊJKÏ[‹™Ù]\š]™YÝ]Qœ›ÛT›ÜË
Ï]\[ÙˆÏOH™[˜Ý[ÛˆŸ\[ÙˆK™Ù]Û˜\ÚÝ™Y›Ü™U\]OOH™[˜Ý[ÛˆŠ_\[ÙˆK•S”ÐQ‘WØÛÛ\Û™[Ú[™XÙZ]™T›ÜÈOH™[˜Ý[Ûˆ‰‰\[ÙˆK˜ÛÛ\Û™[Ú[™XÙZ]™T›ÜÈOH™[˜Ý[ÛˆŸ
HOOVˆOOTÊI‰Y
KKKÊK[HLKYK›Y[[Ú^™YÝ]KKœÝ]OT‹ØJKKK
KJ
NÝ˜\ˆYK›Y[[Ú^™YÝ]NÛHOOVˆOOSŸ[ŸOO[[	‰™\[™[˜ÚY\ÈOO[[	‰››
™\[™[˜ÚY\ÊOÊ\[ÙˆÏOH™[˜Ý[Ûˆ‰‰Š[ÊK‹ËJKYK›Y[[Ú^™YÝ]JK
P[Ÿ
K‹K‹‹Ê_OO[[	‰™\[™[˜ÚY\ÈOO[[	‰››
™\[™[˜ÚY\ÊJOÊß\[ÙˆK•S”ÐQ‘WØÛÛ\Û™[Ú[\]HOH™[˜Ý[Ûˆ‰‰\[ÙˆK˜ÛÛ\Û™[Ú[\]HOH™[˜Ý[ÛˆŸ
\[ÙˆK˜ÛÛ\Û™[Ú[\]OOH™[˜Ý[Ûˆ‰‰K˜ÛÛ\Û™[Ú[\]JK‹ÊK\[ÙˆK•S”ÐQ‘WØÛÛ\Û™[Ú[\]OOH™[˜Ý[Ûˆ‰‰K•S”ÐQ‘WØÛÛ\Û™[Ú[\]JK‹ÊJK\[ÙˆK˜ÛÛ\Û™[Y\]OOH™[˜Ý[Ûˆ‰‰ŠK™›YÜßM
K\[ÙˆK™Ù]Û˜\ÚÝ™Y›Ü™U\]OOH™[˜Ý[Ûˆ‰‰ŠK™›YÜßLL
JNŠ\[ÙˆK˜ÛÛ\Û™[Y\]HOH™[˜Ý[ÛˆŸOOO]›Y[[Ú^™Y›ÜÉ‰”OO]›Y[[Ú^™YÝ]_
K™›YÜßM
K\[ÙˆK™Ù]Û˜\ÚÝ™Y›Ü™U\]HOH™[˜Ý[ÛˆŸOOO]›Y[[Ú^™Y›ÜÉ‰”OO]›Y[[Ú^™YÝ]_
K™›YÜßLL
KK›Y[[Ú^™Y›ÜÏXKK›Y[[Ú^™YÝ]OSŠKKœ›ÜÏXKKœÝ]OS‹K˜ÛÛ^TËOS
NŠ\[ÙˆK˜ÛÛ\Û™[Y\]HOH™[˜Ý[ÛˆŸOOO]›Y[[Ú^™Y›ÜÉ‰”OO]›Y[[Ú^™YÝ]_
K™›YÜßM
K\[ÙˆK™Ù]Û˜\ÚÝ™Y›Ü™U\]HOH™[˜Ý[ÛˆŸOOO]›Y[[Ú^™Y›ÜÉ‰”OO]›Y[[Ú^™YÝ]_
K™›YÜßLL
KOHLJ_\™]\›ˆOXKÛ
JKOJK™›YÜÉŒLŽ
HOOL_OÊOYKœÝ]S›ÙKXI‰\[Ùˆ‹™Ù]\š]™YÝ]Qœ›ÛQ\œ›ÜˆOH™[˜Ý[ÛˆÛ[Kœ™[™\Š
KK™›YÜßLKOO[[	‰˜OÊK˜Ú[VJK˜Ú[[
KK˜Ú[VJK[‹
JN’]
K‹
KK›Y[[Ú^™YÝ]O]KœÝ]KYK˜Ú[
NXÛŠK
KY[˜Ý[Ûˆ
K‹J^Ü™]\›ˆØJ
KK™›YÜßLM‹]
K‹JKK˜Ú[]˜\ˆÛÏ^ÙZY˜]Y›[™YPÛÛ^›[™]žS[™NŒY˜][Û‘\œ›ÜœÎ›[NÙ[˜Ý[Ûˆ[Ê
^Ü™]\›žØ˜\ÙS[™\ÎØXÚTÛÛ‘Z

__Y[˜Ý[Ûˆ›ÊKŠ^Ü™]\›ˆ]OO[[Ý˜Ú[[™\ÉŸ›ŽŒI‰Š^™JKY[˜Ý[ÛˆÙ
KŠ^Ý˜\ˆOYKœ[™[™Ô›ÜËHLKOJK™›YÜÉŒLŽ
HOOLNÚYŠ
O]J_
O]OO[[	‰›Y[[Ú^™YÝ]OOO[[ÈLNŠ˜Ý\œ™[	ŒŠHOOL
KI‰ŠHLK™›YÜÉKLLŽJKOJK™›YÜÉŒÌŠHOOLK™›YÜÉKLÌËOO[[
^ÚYŠÝ
^ÚYŠÑŠJNÛŠ
KÝ
^Ý˜\ˆÏPÎÚYŠÏYÊ^ÝžÙ›ÜŠÏYËÏTNÔË››ÙU\HOONÊ^ÚYŠYÊ^ÙÏ[[Øœ™XZÈZYŠÏQÙJË›™^ÚX›[™ÊKÏOO[[
^ÙÏ[[Øœ™XZÈ_YÏTßYÈOO[[ÊK›Y[[Ú^™YÝ]O^ÙZY˜]Y™Ë™YPÛÛ^HOO[[ÞÚY˜[‹Ý™\™›ÝÎœÛŸN›[™]žS[™NLÍŽÌLL‹Y˜][Û‘\œ›ÜœÎ›[KÏ]™JN[[
KËœÝ]S›ÙOYËËœ™]\›YKK˜Ú[TË™OYK[[ÏHL
N”ÏHL_TßZJJ_ZYŠÏYK›Y[[Ú^™YÝ]KÈOO[[	‰ŠÏYË™ZY˜]YÈOO[[
J\™]\›ˆÝJÊOÙK›[™\ÏLÌŽ™K›[™\ÏMLÍŽÌLL‹[Ý[ŠJ_\™]\›ˆÏXK˜Ú[™[‹OXK™˜[˜XÚËÊÛŠ
KYK›[ÙKÏU
Û[ÙNˆšY[ˆ‹Ú[™[Ž™ßK
KOR[ŠK‹[
KËœ™]\›YKKœ™]\›YKËœÚX›[™ÏXKK˜Ú[YËYK˜Ú[›Y[[Ú^™YÝ]OT[ÊŠK˜Ú[[™\ÏQ›ÊKŠKK›Y[[Ú^™YÝ]ORÛËJNŠŠJK›ÊKÊJ_ZYŠÏ]›Y[[Ú^™YÝ]KÈOO[[	‰ŠÏTË™ZY˜]YÈOO[[
J^ÚYŠJYK™›YÜÉŒMÊŠJKK™›YÜÉKLMËOUÛÊKŠJN™K›Y[[Ú^™YÝ]HOO[[ÊÛŠ
KK˜Ú[]˜Ú[K™›YÜßLLŽO[[
NŠÛŠ
KXK™˜[˜XÚËÏYK›[ÙKOU
Û[ÙNˆš\ÚX›H‹Ú[™[Ž˜K˜Ú[™[ŸKÊKR[ŠË‹[
K™›YÜßL‹Kœ™]\›YKœ™]\›YKKœÚX›[™Ï[K˜Ú[XKJK˜Ú[[ŠKOYK˜Ú[K›Y[[Ú^™YÝ]OT[ÊŠKK˜Ú[[™\ÏQ›ÊKŠKK›Y[[Ú^™YÝ]ORÛËO[
NÙ[ÙHYŠŠJKÝJÊJ^ÚYŠOYË›™^ÚX›[™É‰™Ë›™^ÚX›[™Ë™]\Ù]J]˜\ˆÏ[K™ÜÝÛO]ËOQ\œ›ÜŠÊNJJKKœÝXÚÏHˆ‹K™YÙ\Ý[K˜JÝ˜[YN˜KÛÝ\˜ÙN›[ÝXÚÎ›[JKOUÛÊKŠ_Y[ÙHYŠXJK‹LJKOJ‰˜Ú[[™\ÊHOOLJ^ÚYŠO^HOO[[	‰ŠO[‰‹[‹OJIŠHOOLÌN“ÜŠJKOJIŠKœÝ\Ü[™Y[™\ßŠJHOOLÌ˜KHOOL	‰˜HOOTËœ™]žS[™JJ]›ÝÈËœ™]žS[™OXKšJJK™JKJK™ÙË™]OOOH‰ÈŸJ
KOUÛÊKŠ_Y[ÙHË™]OOOH‰ÈÊK™›YÜßLNL‹K˜Ú[]˜Ú[O[[
NŠTË™YPÛÛ^QÙJË›™^ÚX›[™ÊK™OYKÝHLšO[[OHLKOO[[	‰Š™VÓ™JÊ×OX[‹™VÓ™JÊ×O\Û‹™VÓ™JÊ×O]K[]šYÛ]›Ý™\™›ÝËOYJKOR›ÊKK˜Ú[™[ŠKK™›YÜßMMŠNÜ™]\›ˆ_\™]\›ˆÊÛŠ
KXK™˜[˜XÚËÏYK›[ÙKÏ]˜Ú[ÏTËœÚX›[™ËO[›ŠËÛ[ÙNˆšY[ˆ‹Ú[™[Ž˜K˜Ú[™[ŸJKKœÝX™YQ›YÜÏTËœÝX™YQ›YÜÉLLMÌL‹ÈOO[[Û[›ŠË
NŠR[ŠË‹[
K™›YÜßLŠKœ™]\›YKKœ™]\›YKKœÚX›[™Ï[K˜Ú[XKO[YK˜Ú[Ï]˜Ú[›Y[[Ú^™YÝ]KÏOO[[ÙÏT[ÊŠNŠÏYË˜ØXÚTÛÛÈOO[[ÊÏT—ØÝ\œ™[˜[YKÏTËœ\™[OO]ÏÞÜ\™[ËÛÛßN”ÊN”ÏQZ

KÏ^Ø˜\ÙS[™\Î™Ë˜˜\ÙS[™\ß‹ØXÚTÛÛ”ßJK›Y[[Ú^™YÝ]OYË˜Ú[[™\ÏQ›ÊKŠKK›Y[[Ú^™YÝ]ORÛËJNŠŠJK]˜Ú[[‹œÚX›[™Ë[›Š‹Û[ÙNˆš\ÚX›H‹Ú[™[Ž˜K˜Ú[™[ŸJK‹œ™]\›YK‹œÚX›[™Ï[[OO[[	‰ŠOYK™[][ÛœËOOO[[ÊK™[][ÛœÏVÝKK™›YÜßLMŠN›Kœ\Ú

JKK˜Ú[[‹K›Y[[Ú^™YÝ]O[[Š_Y[˜Ý[Ûˆ›ÊJ^Ü™]\›ˆOU
Û[ÙNˆš\ÚX›H‹Ú[™[Ž™_K›[ÙJKKœ™]\›]˜Ú[Y_Y[˜Ý[Ûˆ
J^Ü™]\›ˆ]™JŒ‹[JK›[™\ÏLœÝ]S›ÙO^×Ýš\ÚXš[]NŒKÜ[™[™ÓX\šÙ\œÎ›[Ü™]žPØXÚN›[Ý˜[œÚ][ÛœÎ›[KY[˜Ý[ÛˆÛÊKŠ^Ü™]\›ˆJK˜Ú[[ŠKR›ÊKKœ[™[™Ô›ÜË˜Ú[™[ŠK™›YÜßL‹K›Y[[Ú^™YÝ]O[[Y[˜Ý[Ûˆ
KŠ^Ý›[™\ßYNÝ˜\ˆO]˜[\›˜]NØHOO[[	‰ŠK›[™\ßYJKÊœ™]\›‹KŠ_Y[˜Ý[Ûˆ	ÊK‹K
^Ý˜\ˆO]›Y[[Ú^™YÝ]NÝOOO[[Ý›Y[[Ú^™YÝ]O^Ú\Ð˜XÚÝØ\™Î™K™[™\š[™Î›[™[™\š[™ÔÝ\[YNŒ\Ý˜KZ[›‹Z[[ÙN›NŠKš\Ð˜XÚÝØ\™ÏYKKœ™[™\š[™Ï[[Kœ™[™\š[™ÔÝ\[YOLK›\ÝXKKZ[[‹KZ[[ÙO[
_Y[˜Ý[ÛˆÙ
KŠ^Ý˜\ˆOYKœ[™[™Ô›ÜËXKœ™]™X[Ü™\‹OXKZ[ÚYŠ]
KK˜Ú[™[‹ŠKOV˜Ý\œ™[
IŒŠHOOL
XOXIŒ_‹K™›YÜßLLŽÙ[Ù^ÚYŠOO[[	‰Š™›YÜÉŒLŽ
HOOL
]™›ÜŠYK˜Ú[ÝOO[[Ê^ÚYŠYÏOOLLÊ]›Y[[Ú^™YÝ]HOO[[	‰’
‹JNÙ[ÙHYŠYÏOOLNJR
‹JNÙ[ÙHYŠ˜Ú[OO[[
^Ý˜Ú[œ™]\›]]˜Ú[ØÛÛ[Y_ZYŠOOYJXœ™XZÈÙ›ÜŠÝœÚX›[™ÏOO[[Ê^ÚYŠœ™]\›OO[[œ™]\›OOYJXœ™XZÈÝ]œ™]\›Ÿ]œÚX›[™Ëœ™]\›]œ™]\›‹]œÚX›[™ßXIL_\ÝÚ]Ú
ÊJK
^ØØ\ÙH™›ÜØ\™ÈŽ™›ÜŠYK˜Ú[[[ÛˆOO[[Ê][‹˜[\›˜]KOO[[	‰ž

OOO[[	‰Š[ŠK[‹œÚX›[™ÎÛ[OO[[ÊYK˜Ú[K˜Ú[[[
NŠ[‹œÚX›[™Ë‹œÚX›[™Ï[[
K	ÊKLK‹JNØœ™XZÎØØ\ÙH˜˜XÚÝØ\™ÈŽ™›ÜŠ[[YK˜Ú[K˜Ú[[[ÛOO[[Ê^ÚYŠ[˜[\›˜]KOO[[	‰ž

OOO[[
^ÙK˜Ú[[Øœ™XZß][œÚX›[™ËœÚX›[™Ï[‹[]IÊKL‹[JNØœ™XZÎØØ\ÙHÙÙ]\ˆŽ‰ÊKLK[[›ÚY
NØœ™XZÎÙY˜][™K›Y[[Ú^™YÝ]O[[\™]\›ˆK˜Ú[Y[˜Ý[ÛˆÛŠKŠ^ÚYŠOO[[	‰ŠK™\[™[˜ÚY\Ï]™\[™[˜ÚY\ÊK›ŸYK›[™\Ë
‰™K˜Ú[[™\ÊOOOL
ZYŠOO[[
^ÚYŠXJK‹LJK
‰™K˜Ú[[™\ÊOOOL
\™]\›ˆ[Y[ÙH™]\›ˆ[ÚYŠOO[[	‰™K˜Ú[OO]˜Ú[
]›ÝÈ\œ›ÜŠÊMLÊJNÚYŠK˜Ú[OO[[
^Ù›ÜŠYK˜Ú[[›Šœ[™[™Ô›ÜÊKK˜Ú[[‹‹œ™]\›YNÝœÚX›[™ÈOO[[Ê]]œÚX›[™Ë[‹œÚX›[™Ï[›Šœ[™[™Ô›ÜÊK‹œ™]\›YNÛ‹œÚX›[™Ï[[\™]\›ˆK˜Ú[Y[˜Ý[Ûˆ[ÊJ^Ü™]\›Š›[™\É™JHOOLÈLŠ]™\[™[˜ÚY\ËHJOO[[	‰››

JJ_Y[˜Ý[ÛˆÞ
KŠ^ÜÝÚ]Ú
KYÊ^ØØ\ÙHÎž
KKœÝ]S›ÙK˜ÛÛZ[™\’[™›ÊKŠK›Y[[Ú^™YÝ]K˜ØXÚJKØJ
NØœ™XZÎØØ\ÙHÎ˜Ø\ÙHNžXJJNØœ™XZÎØØ\ÙHž
KKœÝ]S›ÙK˜ÛÛZ[™\’[™›ÊNØœ™XZÎØØ\ÙHL•ŠKK\KK›Y[[Ú^™Y›ÜË˜[YJNØœ™XZÎØØ\ÙHLÎ˜\ˆOYK›Y[[Ú^™YÝ]NÚYŠHOO[[
\™]\›ˆK™ZY˜]YOO[[ÊŠJKK™›YÜßLLŽ[
NŠ‰™K˜Ú[˜Ú[[™\ÊHOOLÑÙ
KŠNŠŠJKXÛŠKŠKOO[[ÝœÚX›[™Î›[
NÑŠJNØœ™XZÎØØ\ÙHNN˜\ˆJ™›YÜÉŒLŽ
HOOLÚYŠOJ‰™K˜Ú[[™\ÊHOOL_
XJK‹LJKOJ‰™K˜Ú[[™\ÊHOOL
K
^ÚYŠJ\™]\›ˆÙ
KŠNÙK™›YÜßLLŽZYŠYK›Y[[Ú^™YÝ]KOO[[	‰Šœ™[™\š[™Ï[[Z[[[›\ÝY™™XÝ[[
KÊ˜Ý\œ™[
KJXœ™XZÎÜ™]\›ˆ[ØØ\ÙHŒŽ˜Ø\ÙHŒÎœ™]\›ˆK›[™\ÏLY
KŠNØØ\ÙH•ŠK›Y[[Ú^™YÝ]K˜ØXÚJ_\™]\›ˆÛŠKŠ_Y[˜Ý[ÛˆY
KŠ^ÚYŠOO[[
ZYŠ›Y[[Ú^™Y›ÜÈOOYKœ[™[™Ô›ÜÊQHLÙ[Ù^ÚYŠR[ÊŠI‰ŠK™›YÜÉŒLŽ
OOOL
\™]\›ˆHLKÞ
KŠNÑJ™›YÜÉŒLÌLÌŠHOOLY[ÙHHLKÝ	‰ŠK™›YÜÉŒLMÍŠHOOL	‰ž
K[Kš[™^
NÜÝÚ]Ú
K›[™\ÏLKYÊ^ØØ\ÙHMŽžÝYKœ[™[™Ô›ÜÎÝ˜\ˆOYK™[[Y[\KXK—Ú[š]ÚYŠO[
K—Ü^[ØY
KK\OXK\[ÙˆOOH™[˜Ý[ÛˆŠ\›ÊJOÊ[ÚJK
KKYÏLKOWÙ
[KKŠJNŠKYÏLOV›Ê[KKŠJNÙ[Ù^ÚYŠHO[[
^ÚYŠXK‰	\[Ù‹OOZÊ^ÙKYÏLLKOS™
[KKŠNØœ™XZÈY[ÙHYŠOOX]
^ÙKYÏLMOSÙ
[KKŠNØœ™XZÈ_]›ÝÈOSÝ
J_K\œ›ÜŠÊÌ‹KˆŠJ__\™]\›ˆNØØ\ÙHœ™]\›ˆ›ÊKK\KKœ[™[™Ô›ÜËŠNØØ\ÙHNœ™]\›ˆOYK\K[ÚJKKœ[™[™Ô›ÜÊKÙ
KKŠNØØ\ÙHÎžÚYŠ
KKœÝ]S›ÙK˜ÛÛZ[™\’[™›ÊKOO[[
]›ÝÈ\œ›ÜŠÊÎÊJNØOYKœ[™[™Ô›ÜÎÝ˜\ˆOYK›Y[[Ú^™YÝ]NÛ]K™[[Y[ÊJKØJKK[ŠNÝ˜\ˆOYK›Y[[Ú^™YÝ]NÚYŠO[K˜ØXÚKŠKJKHOO]K˜ØXÚI‰ž[ÊKÔK‹L
KJ
KO[K™[[Y[Kš\ÑZY˜]Y
ZYŠO^Ù[[Y[˜K\ÑZY˜]YˆLKØXÚN›K˜ØXÚ_KK\]T]Y]YK˜˜\ÙTÝ]O]KK›Y[[Ú^™YÝ]O]KK™›YÜÉŒMŠ^ÙOS
KKŠNØœ™XZÈY[ÙHYŠHOO[
^ÛPÙJ\œ›ÜŠÊ
JKJK˜J
KOS
KKŠNØœ™XZÈY[ÙH›ÜŠYKœÝ]S›ÙK˜ÛÛZ[™\’[™›Ë››ÙU\OOONOÝ]˜›ÙN]››ÙS˜[YOOOH’SÝ›ÝÛ™\‘ØÝ[Y[˜›ÙNQÙJ™š\œÝÚ[
K™OYKÝHLšO[[OHLX™
K[KŠKK˜Ú[[ŽÛŽÊ[‹™›YÜÏ[‹™›YÜÉ‹LßM‹[‹œÚX›[™ÎÙ[Ù^ÚYŠØJ
KOOO[
^ÙOXÛŠKŠNØœ™XZÈR]
KKŠ_YOYK˜Ú[\™]\›ˆNØØ\ÙHŽœ™]\›ˆÛ
JKOO[[ÊV›JK\K[Kœ[™[™Ô›ÜË[
JOÙK›Y[[Ú^™YÝ]O[Ž”Ý
YK\KYKœ[™[™Ô›ÜËOP›
	˜Ý\œ™[
K˜Ü™X]Q[[Y[
ŠKVØYWOYKVØÙWO]YJK‹
K]
JKKœÝ]S›ÙOXJN™K›Y[[Ú^™YÝ]OV›JK\K›Y[[Ú^™Y›ÜËKœ[™[™Ô›ÜË›Y[[Ú^™YÝ]JK[ØØ\ÙHÎœ™]\›ˆXJJKOO[[	‰”Ý	‰ŠOYKœÝ]S›ÙO\[JK\KKœ[™[™Ô›ÜË	˜Ý\œ™[
K™OYKOHLPÛŠK\JOÊO[QÙJK™š\œÝÚ[
JN[
K]
KKœ[™[™Ô›ÜË˜Ú[™[‹ŠKÛ
JKOO[[	‰ŠK™›YÜßMNMÌ
KK˜Ú[ØØ\ÙHNœ™]\›ˆOO[[	‰”Ý	‰Š
XOP
I‰ŠOTÝŠKK\KKœ[™[™Ô›ÜËJKHOO[[ÊKœÝ]S›ÙOXK™OYKQÙJK™š\œÝÚ[
KOHLKHL
N›HLJKZJJJKXJJKYK\KOYKœ[™[™Ô›ÜËO]OO[[Ý›Y[[Ú^™Y›ÜÎ›[O]K˜Ú[™[‹ÝJJOØO[[›HOO[[	‰ÝJJI‰ŠK™›YÜßLÌŠKK›Y[[Ú^™YÝ]HOO[[	‰ŠPÛÊKÞ[[ŠK\Ë—ØÝ\œ™[˜[YO[
KÛ
JK]
KKŠKK˜Ú[ØØ\ÙHŽœ™]\›ˆOO[[	‰”Ý	‰Š
[P
I‰ŠUŠ‹Kœ[™[™Ô›ÜËJKˆOO[[ÊKœÝ]S›ÙO[‹™OYK[[HL
NHLJKZJJJK[ØØ\ÙHLÎœ™]\›ˆÙ
KŠNØØ\ÙHœ™]\›ˆ
KKœÝ]S›ÙK˜ÛÛZ[™\’[™›ÊKOYKœ[™[™Ô›ÜËOO[[ÙK˜Ú[VJK[KŠN’]
KKŠKK˜Ú[ØØ\ÙHLNœ™]\›ˆ™
KK\KKœ[™[™Ô›ÜËŠNØØ\ÙHÎœ™]\›ˆ]
KKœ[™[™Ô›ÜËŠKK˜Ú[ØØ\ÙHœ™]\›ˆ]
KKœ[™[™Ô›ÜË˜Ú[™[‹ŠKK˜Ú[ØØ\ÙHLŽœ™]\›ˆ]
KKœ[™[™Ô›ÜË˜Ú[™[‹ŠKK˜Ú[ØØ\ÙHLœ™]\›ˆOYKœ[™[™Ô›ÜËŠKK\KK˜[YJK]
KK˜Ú[™[‹ŠKK˜Ú[ØØ\ÙHNœ™]\›ˆYK\K—ØÛÛ^OYKœ[™[™Ô›ÜË˜Ú[™[‹ÚJJK\ÙJ
KOXJ
KK™›YÜßLK]
KKŠKK˜Ú[ØØ\ÙHMœ™]\›ˆÙ
KK\KKœ[™[™Ô›ÜËŠNØØ\ÙHMNœ™]\›ˆ™
KK\KKœ[™[™Ô›ÜËŠNØØ\ÙHNNœ™]\›ˆÙ
KŠNØØ\ÙHÌNœ™]\›ˆOYKœ[™[™Ô›ÜËYK›[ÙKO^Û[ÙN˜K›[ÙKÚ[™[Ž˜K˜Ú[™[ŸKOO[[ÊU
KŠK‹œ™YYKœ™Y‹K˜Ú[[‹‹œ™]\›YKO[ŠNŠ[›Š˜Ú[JK‹œ™YYKœ™Y‹K˜Ú[[‹‹œ™]\›YKO[ŠKNØØ\ÙHŒŽœ™]\›ˆY
KŠNØØ\ÙHœ™]\›ˆÚJJKO\ÙJ
KOO[[Ê]›Ê
KOO[[	‰Š^OYÛÊ
KœÛÛYØXÚO]KKœ™YÛÝ[
ÊËHOO[[	‰ŠœÛÛYØXÚS[™\ß[ŠK]JKK›Y[[Ú^™YÝ]O^Ü\™[˜KØXÚN›KÛÊJKŠK
JNŠ
›[™\É›ŠHOOL	‰ŠÊJKØJK[[ŠKJ
JK]›Y[[Ú^™YÝ]KOYK›Y[[Ú^™YÝ]Kœ\™[OOXOÊ^Ü\™[˜KØXÚN˜_KK›Y[[Ú^™YÝ]O[K›[™\ÏOOL	‰ŠK›Y[[Ú^™YÝ]OYK\]T]Y]YK˜˜\ÙTÝ]O[
KŠKJJNŠO]K˜ØXÚKŠKJKHOO[˜ØXÚI‰ž[ÊKÔK‹L
JJK]
KKœ[™[™Ô›ÜË˜Ú[™[‹ŠKK˜Ú[ØØ\ÙHŽN›ÝÈKœ[™[™Ô›Üß]›ÝÈ\œ›ÜŠÊMM‹KYÊJ_Y[˜Ý[Ûˆ›Š
^Ý™›YÜßMY[˜Ý[ÛˆY
J^ÚYŠK\HOOHœÝ[\ÚY]Ÿ
KœÝ]K›ØY[™É
HOOL
]™›YÜÉKLMÍÍÌŒMÎÙ[ÙHYŠ™›YÜßLMÍÍÌŒM‹UÛJJJ^ÚYŠOSÙK˜Ý\œ™[HOO[[	‰Š
	NM
OOO]Ö™HOO[[Š	ŒŽLMMŒ
HOO]	‰Š	LÍŽÌLLŠOOOLHOOV™JJ]›ÝÈOX›ËZÝ™›YÜßNNLŸ_Y[˜Ý[Ûˆ[
J^ÙHOO[[	‰Š™›YÜßM
K™›YÜÉŒMŒÎ	‰ŠO]YÈOOLŒÔÙŠ
NLÍŽÌLL‹›[™\ßYKZ_YJ_Y[˜Ý[ÛˆXJJ^ÚYŠTÝ
\ÝÚ]Ú
Z[[ÙJ^ØØ\ÙHšY[ˆŽ™O]Z[Ù›ÜŠ˜\ˆ[[ÙHOO[[ÊYK˜[\›˜]HOO[[	‰ŠYJKOYKœÚX›[™ÎÛOO[[ÝZ[[[›‹œÚX›[™Ï[[Øœ™XZÎØØ\ÙH˜ÛÛ\ÙYŽ›]Z[Ù›ÜŠ˜\ˆO[[ÛˆOO[[Ê[‹˜[\›˜]HOO[[	‰ŠO[ŠK[‹œÚX›[™ÎØOOO[[Ù_Z[OO[[ÝZ[[[Z[œÚX›[™Ï[[˜KœÚX›[™Ï[[_Y[˜Ý[Ûˆ

^Ý˜\ˆO]˜[\›˜]HOO[[	‰˜[\›˜]K˜Ú[OO]˜Ú[LOLÚYŠJY›ÜŠ˜\ˆ]˜Ú[ÛOO[[Ê[Ÿ[›[™\ß˜Ú[[™\Ë_[œÝX™YQ›YÜÉLLMÌL‹_[™›YÜÉLLMÌL‹œ™]\›][œÚX›[™ÎÙ[ÙH›ÜŠ]˜Ú[ÛOO[[Ê[Ÿ[›[™\ß˜Ú[[™\Ë_[œÝX™YQ›YÜË_[™›YÜËœ™]\›][œÚX›[™ÎÜ™]\›ˆœÝX™YQ›YÜßXK˜Ú[[™\Ï[‹_Y[˜Ý[Ûˆ^
KŠ^Ý˜\ˆOYKœ[™[™Ô›ÜÎÜÝÚ]Ú
›ÊJKKYÊ^ØØ\ÙHÌN˜Ø\ÙHMŽ˜Ø\ÙHMN˜Ø\ÙH˜Ø\ÙHLN˜Ø\ÙHÎ˜Ø\ÙH˜Ø\ÙHLŽ˜Ø\ÙHN˜Ø\ÙHMœ™]\›ˆ
JK[ØØ\ÙHNœ™]\›ˆ
JK[ØØ\ÙHÎœ™]\›ˆYKœÝ]S›ÙKO[[OO[[	‰ŠO]›Y[[Ú^™YÝ]K˜ØXÚJKK›Y[[Ú^™YÝ]K˜ØXÚHOOXI‰ŠK™›YÜßLŒ
K›Š
K	

K‹œ[™[™ÐÛÛ^	‰Š‹˜ÛÛ^[‹œ[™[™ÐÛÛ^‹œ[™[™ÐÛÛ^[[
K
OO[[˜Ú[OO[[
I‰Š˜JJOÙ›ŠJNOO[[›Y[[Ú^™YÝ]Kš\ÑZY˜]Y	‰ŠK™›YÜÉŒMŠOOOL
K™›YÜßLLÚ

JJK
JK[ØØ\ÙHŽœ™]\›ˆYK›Y[[Ú^™YÝ]KOO[[Ê›ŠJKˆOO[[Ê
JKY
KŠJNŠ
JKK™›YÜÉKLMÍÍÌŒMÊJN›ÛˆOO]›Y[[Ú^™YÝ]OÊ›ŠJK
JKY
KŠJNŠ
JKK™›YÜÉKLMÍÍÌŒMÊNŠ›Y[[Ú^™Y›ÜÈOOXI‰™›ŠJK
JKK™›YÜÉKLMÍÍÌŒMÊK[ØØ\ÙHÎ•\ÊJKI˜Ý\œ™[Ý˜\ˆYK\NÚYŠOO[[	‰™KœÝ]S›ÙHO[[
]›Y[[Ú^™Y›ÜÈOOXI‰™›ŠJNÙ[Ù^ÚYŠXJ^ÚYŠKœÝ]S›ÙOOO[[
]›ÝÈ\œ›ÜŠÊMŠJNÜ™]\›ˆ
JK[]P‹˜Ý\œ™[˜JJOÝš
JNŠ\[JKŠKKœÝ]S›ÙO]›ŠJJ_\™]\›ˆ
JK[ØØ\ÙHNšYŠ\ÊJKYK\KOO[[	‰™KœÝ]S›ÙHO[[
]›Y[[Ú^™Y›ÜÈOOXI‰™›ŠJNÙ[Ù^ÚYŠXJ^ÚYŠKœÝ]S›ÙOOO[[
]›ÝÈ\œ›ÜŠÊMŠJNÜ™]\›ˆ
JK[ZYŠP‹˜Ý\œ™[˜JJJ]š
JNÙ[Ù^ÜÝÚ]Ú
P›
	˜Ý\œ™[
K
^ØØ\ÙHN[˜Ü™X]Q[[Y[”Êš‹ËÝÝÝËÌË›Ü™ËÌŒÜÝ™È‹ŠNØœ™XZÎØØ\ÙHŽ[˜Ü™X]Q[[Y[”Êš‹ËÝÝÝËÌË›Ü™ËÌNNNÓX]ÓX]S‹ŠNØœ™XZÎÙY˜][œÝÚ]Ú
Š^ØØ\ÙHœÝ™ÈŽ[˜Ü™X]Q[[Y[”Êš‹ËÝÝÝËÌË›Ü™ËÌŒÜÝ™È‹ŠNØœ™XZÎØØ\ÙH›X]Ž[˜Ü™X]Q[[Y[”Êš‹ËÝÝÝËÌË›Ü™ËÌNNNÓX]ÓX]S‹ŠNØœ™XZÎØØ\ÙHœØÜš\Ž[˜Ü™X]Q[[Y[
™]ˆŠKš[›™\’SHØÜš\ÜØÜš\ˆ‹]œ™[[Ý™PÚ[
™š\œÝÚ[
NØœ™XZÎØØ\ÙHœÙ[XÝŽ]\[ÙˆKš\ÏOHœÝš[™ÈÛ˜Ü™X]Q[[Y[
œÙ[XÝ‹Ú\Î˜Kš\ßJN›˜Ü™X]Q[[Y[
œÙ[XÝŠKK›][\OÝ›][\OHL˜KœÚ^™I‰ŠœÚ^™OXKœÚ^™JNØœ™XZÎÙY˜][]\[ÙˆKš\ÏOHœÝš[™ÈÛ˜Ü™X]Q[[Y[
‹Ú\Î˜Kš\ßJN›˜Ü™X]Q[[Y[
Š__]ØYWOYKØÙWOXNÝ™›ÜŠYK˜Ú[ÛOO[[Ê^ÚYŠYÏOOM_YÏOOMŠ]˜\[™Ú[
œÝ]S›ÙJNÙ[ÙHYŠYÈOOM	‰›YÈOOLÉ‰›˜Ú[OO[[
^Û˜Ú[œ™]\›[[˜Ú[ØÛÛ[Y_ZYŠOOYJXœ™XZÈÙ›ÜŠÛœÚX›[™ÏOO[[Ê^ÚYŠœ™]\›OO[[œ™]\›OOYJXœ™XZÈÛ[œ™]\›Ÿ[œÚX›[™Ëœ™]\›[œ™]\›‹[œÚX›[™ßYKœÝ]S›ÙO]ÝœÝÚ]Ú
YJ‹JKŠ^ØØ\ÙH˜]ÛˆŽ˜Ø\ÙHš[œ]Ž˜Ø\ÙHœÙ[XÝŽ˜Ø\ÙH^\™XHŽHHXK˜]]Ñ›ØÝ\ÎØœ™XZÈØØ\ÙHš[YÈŽHLØœ™XZÈÙY˜][HL_]	‰™›ŠJ__\™]\›ˆ
JKK™›YÜÉKLMÍÍÌŒMË[ØØ\ÙHŽšYŠ	‰™KœÝ]S›ÙHO[[
]›Y[[Ú^™Y›ÜÈOOXI‰™›ŠJNÙ[Ù^ÚYŠ\[ÙˆHOHœÝš[™È‰‰™KœÝ]S›ÙOOO[[
]›ÝÈ\œ›ÜŠÊMŠJNÚYŠI˜Ý\œ™[˜JJJ^ÚYŠYKœÝ]S›ÙKYK›Y[[Ú^™Y›ÜËO[[\™KOO[[
\ÝÚ]Ú
YÊ^ØØ\ÙHÎ˜Ø\ÙHN˜O[›Y[[Ú^™Y›Üß]ØYWOYKHHJ››ÙU˜[YOOO[ŸHOO[[	‰˜KœÝ\™\ÜÒY˜][Û•Ø\›š[™ÏOOHL›J››ÙU˜[YKŠJKZJJ_Y[ÙHP›

K˜Ü™X]U^›ÙJJKØYWOYKKœÝ]S›ÙO]\™]\›ˆ
JK[ØØ\ÙHLÎšYŠOYK›Y[[Ú^™YÝ]KOO[[›Y[[Ú^™YÝ]HOO[[	‰›Y[[Ú^™YÝ]K™ZY˜]YOO[[
^ÚYŠS˜JJKHOO[[	‰˜K™ZY˜]YOO[[
^ÚYŠOO[[
^ÚYŠ[
]›ÝÈ\œ›ÜŠÊÌN
JNÚYŠYK›Y[[Ú^™YÝ]K[OO[[Û™ZY˜]Y›[[
]›ÝÈ\œ›ÜŠÊÌMÊJNÛØYWOY_Y[ÙHØJ
K
K™›YÜÉŒLŽ
OOOL	‰ŠK›Y[[Ú^™YÝ]O[[
KK™›YÜßMÕ
JKHL_Y[ÙHTÚ

KOO[[	‰›Y[[Ú^™YÝ]HOO[[	‰Š›Y[[Ú^™YÝ]KšY˜][Û‘\œ›ÜœÏ[
KHLÚYŠ[
\™]\›ˆK™›YÜÉŒMÊ[ŠJKJNŠ[ŠJK[
_ZYŠ[ŠJK
K™›YÜÉŒLŽ
HOOL
\™]\›ˆK›[™\Ï[‹NÚYŠXHOO[[]OO[[	‰›Y[[Ú^™YÝ]HOO[[Š^ØOYK˜Ú[[[K˜[\›˜]HOO[[	‰˜K˜[\›˜]K›Y[[Ú^™YÝ]HOO[[	‰˜K˜[\›˜]K›Y[[Ú^™YÝ]K˜ØXÚTÛÛOO[[	‰ŠXK˜[\›˜]K›Y[[Ú^™YÝ]K˜ØXÚTÛÛœÛÛ
NÝ˜\ˆO[[ØK›Y[[Ú^™YÝ]HOO[[	‰˜K›Y[[Ú^™YÝ]K˜ØXÚTÛÛOO[[	‰ŠOXK›Y[[Ú^™YÝ]K˜ØXÚTÛÛœÛÛ
KHOO[	‰ŠK™›YÜßLŒ
_\™]\›ˆˆOO]	‰›‰‰ŠK˜Ú[™›YÜßNNLŠK[
KK\]T]Y]YJK
JK[ØØ\ÙHœ™]\›ˆ	

KOO[[	‰šJKœÝ]S›ÙK˜ÛÛZ[™\’[™›ÊK
JK[ØØ\ÙHLœ™]\›ˆ›ŠK\JK
JK[ØØ\ÙHNNšYŠÊ
KYK›Y[[Ú^™YÝ]KOO[[
\™]\›ˆ
JK[ÚYŠOJK™›YÜÉŒLŽ
HOOLO[œ™[™\š[™ËOOO[[
ZYŠJTXJLJNÙ[Ù^ÚYŠÝOOLOO[[	‰Š™›YÜÉŒLŽ
HOOL
Y›ÜŠYK˜Ú[ÝOO[[Ê^ÚYŠO^

KHOO[[
^Ù›ÜŠK™›YÜßLLŽXJLJK]K\]T]Y]YKK\]T]Y]YO][
K
KKœÝX™YQ›YÜÏL[‹YK˜Ú[ÛˆOO[[ÊYÚ
‹
K[‹œÚX›[™ÎÜ™]\›ˆÊ˜Ý\œ™[	Œ_ŠKK˜Ú[]]œÚX›[™ß[Z[OO[[	‰–J
O“[	‰ŠK™›YÜßLLŽOHLXJLJKK›[™\ÏMNMÌ
_Y[Ù^ÚYŠXJZYŠ^
JKOO[[
^ÚYŠK™›YÜßLLŽOHL]\]T]Y]YKK\]T]Y]YO][
K
KXJL
KZ[OO[[	‰›Z[[ÙOOOHšY[ˆ‰‰ˆ]K˜[\›˜]I‰ˆTÝ
\™]\›ˆ
JK[Y[ÙHŠ–J
K[œ™[™\š[™ÔÝ\[YO“[	‰›ˆOOMLÍŽÌLL‰‰ŠK™›YÜßLLŽOHLXJLJKK›[™\ÏMNMÌ
NÛš\Ð˜XÚÝØ\™ÏÊKœÚX›[™ÏYK˜Ú[K˜Ú[]JNŠ[›\ÝOO[[ÝœÚX›[™Ï]N™K˜Ú[]K›\Ý]J_\™]\›ˆZ[OO[[ÊO[Z[œ™[™\š[™ÏYKZ[YKœÚX›[™Ëœ™[™\š[™ÔÝ\[YOVJ
KKœÚX›[™Ï[[V˜Ý\œ™[ÊOÝ	Œ_Ž	ŒJKJNŠ
JK[
NØØ\ÙHŒŽ˜Ø\ÙHŒÎœ™]\›ˆ[ŠJK[Ê
KOYK›Y[[Ú^™YÝ]HOO[[OO[[Ý›Y[[Ú^™YÝ]HOO[[OOXI‰ŠK™›YÜßNNLŠN˜I‰ŠK™›YÜßNNLŠKOÊ‰LÍŽÌLLŠHOOL	‰ŠK™›YÜÉŒLŽ
OOOL	‰Š
JKKœÝX™YQ›YÜÉ‰‰ŠK™›YÜßNNLŠJN•
JKYK\]T]Y]YKˆOO[[	‰[
K‹œ™]žT]Y]YJK[[OO[[	‰›Y[[Ú^™YÝ]HOO[[	‰›Y[[Ú^™YÝ]K˜ØXÚTÛÛOO[[	‰Š]›Y[[Ú^™YÝ]K˜ØXÚTÛÛœÛÛ
KO[[K›Y[[Ú^™YÝ]HOO[[	‰™K›Y[[Ú^™YÝ]K˜ØXÚTÛÛOO[[	‰ŠOYK›Y[[Ú^™YÝ]K˜ØXÚTÛÛœÛÛ
KHOO[‰‰ŠK™›YÜßLŒ
KOO[[	‰•ÊJK[ØØ\ÙHœ™]\›ˆ[[OO[[	‰Š]›Y[[Ú^™YÝ]K˜ØXÚJKK›Y[[Ú^™YÝ]K˜ØXÚHOO[‰‰ŠK™›YÜßLŒ
K›Š
K
JK[ØØ\ÙHNœ™]\›ˆ[ØØ\ÙHÌœ™]\›ˆ[]›ÝÈ\œ›ÜŠÊMM‹KYÊJ_Y[˜Ý[Ûˆž
J^ÜÝÚ]Ú
›ÊJKKYÊ^ØØ\ÙHNœ™]\›ˆYK™›YÜË	MLÍÊK™›YÜÏ]	‹MMLÍßLŽJN›[ØØ\ÙHÎœ™]\›ˆ›Š
K	

KYK™›YÜË
	MLÍŠHOOL	‰Š	ŒLŽ
OOOLÊK™›YÜÏ]	‹MMLÍßLŽJN›[ØØ\ÙHŽ˜Ø\ÙHÎ˜Ø\ÙHNœ™]\›ˆ\ÊJK[ØØ\ÙHLÎšYŠ[ŠJKYK›Y[[Ú^™YÝ]KOO[[	‰™ZY˜]YOO[[
^ÚYŠK˜[\›˜]OOO[[
]›ÝÈ\œ›ÜŠÊÍ
JNÓØJ
_\™]\›ˆYK™›YÜË	MLÍÊK™›YÜÏ]	‹MMLÍßLŽJN›[ØØ\ÙHNNœ™]\›ˆÊ
K[ØØ\ÙHœ™]\›ˆ	

K[ØØ\ÙHLœ™]\›ˆ›ŠK\JK[ØØ\ÙHŒŽ˜Ø\ÙHŒÎœ™]\›ˆ[ŠJK[Ê
KOO[[	‰•ÊJKYK™›YÜË	MLÍÊK™›YÜÏ]	‹MMLÍßLŽJN›[ØØ\ÙHœ™]\›ˆ›Š
K[ØØ\ÙHNœ™]\›ˆ[ÙY˜][œ™]\›ˆ[_Y[˜Ý[Ûˆ
J^ÜÝÚ]Ú
›ÊJKKYÊ^ØØ\ÙHÎœ›Š
K	

NØœ™XZÎØØ\ÙHŽ˜Ø\ÙHÎ˜Ø\ÙHN•\ÊJNØœ™XZÎØØ\ÙH‰

NØœ™XZÎØØ\ÙHLÎ[ŠJNØœ™XZÎØØ\ÙHNN•Ê
NØœ™XZÎØØ\ÙHLœ›ŠK\JNØœ™XZÎØØ\ÙHŒŽ˜Ø\ÙHŒÎ[ŠJK[Ê
KOO[[	‰•ÊJNØœ™XZÎØØ\ÙHœ›Š
__Y[˜Ý[Ûˆ˜JJ^Ýž^Ý˜\ˆYK\]T]Y]YKO[ˆOO[[Û‹›\ÝY™™XÝ›[ÚYŠHOO[[
^Ý˜\ˆXK›™^Û[ÙÞÚYŠ
‹YÉ
OOO]
^ØO]›ÚYÝ˜\ˆO[‹˜Ü™X]KO[‹š[œÝØO]J
KK™\Ý›ÞOX_[[‹›™^]Ú[JˆOO[
__XØ]Ú
Ê^ÝÝ
KKœ™]\›‹Ê__Y[˜Ý[ÛˆÛŠKŠ^Ýž^Ý˜\ˆOYK\]T]Y]YKXHOO[[ØK›\ÝY™™XÝ›[ÚYŠOO[[
^Ý˜\ˆO[›™^ØO]NÙÞÚYŠ
KYÉ
OOO]
^Ý˜\ˆOXKš[œÝÏ[K™\Ý›ÞNÚYŠÈOO]›ÚY
^ÛK™\Ý›ÞO]›ÚYYNÝ˜\ˆÏ[‹ÏYÎÝž^ÝÊ
_XØ]Ú

^ÝÝ
Ë
___XOXK›™^]Ú[JHOO]J__XØ]Ú

^ÝÝ
KKœ™]\›‹
__Y[˜Ý[Ûˆ

^Ý˜\ˆO]\]T]Y]YNÚYŠHOO[[
^Ý˜\ˆ]œÝ]S›ÙNÝž^ÓÚ
KŠ_XØ]Ú
J^ÝÝ
œ™]\›‹J___Y[˜Ý[Ûˆ™
KŠ^Û‹œ›ÜÏ[ÚJ\K›Y[[Ú^™Y›ÜÊK‹œÝ]O]›Y[[Ú^™YÝ]NÝž^Û‹˜ÛÛ\Û™[Ú[[›[Ý[

_XØ]Ú
J^ÝÝ
KJ__Y[˜Ý[Ûˆ˜JJ^Ýž^Ý˜\ˆ]œ™YŽÚYŠˆOO[[
^ÜÝÚ]Ú
YÊ^ØØ\ÙHŽ˜Ø\ÙHÎ˜Ø\ÙHN˜\ˆO]œÝ]S›ÙNØœ™XZÎØØ\ÙHÌ˜O]œÝ]S›ÙNØœ™XZÎÙY˜][˜O]œÝ]S›Ù_]\[ÙˆOH™[˜Ý[ÛˆÝœ™YÛX[\[ŠJN›‹˜Ý\œ™[X__XØ]Ú

^ÝÝ
K
__Y[˜Ý[ÛˆÙJJ^Ý˜\ˆ]œ™Y‹O]œ™YÛX[\ÚYŠˆOO[[
ZYŠ\[ÙˆOOH™[˜Ý[ÛˆŠ]ž^ØJ
_XØ]Ú

^ÝÝ
K
_Yš[˜[^Ýœ™YÛX[\[[]˜[\›˜]KO[[	‰Šœ™YÛX[\[[
_Y[ÙHYŠ\[ÙˆOH™[˜Ý[ÛˆŠ]ž^ÛŠ[
_XØ]Ú

^ÝÝ
K
_Y[ÙH‹˜Ý\œ™[[[Y[˜Ý[ÛˆÙ

^Ý˜\ˆO]\K]›Y[[Ú^™Y›ÜËO]œÝ]S›ÙNÝž^ÝœÝÚ]Ú
J^ØØ\ÙH˜]ÛˆŽ˜Ø\ÙHš[œ]Ž˜Ø\ÙHœÙ[XÝŽ˜Ø\ÙH^\™XHŽ›‹˜]]Ñ›ØÝ\É‰˜K™›ØÝ\Ê
NØœ™XZÈØØ\ÙHš[YÈŽ›‹œÜ˜ÏØKœÜ˜Ï[‹œÜ˜Î›‹œÜ˜ÔÙ]	‰ŠKœÜ˜ÜÙ][‹œÜ˜ÔÙ]
__XØ]Ú

^ÝÝ
œ™]\›‹
__Y[˜Ý[ÛˆJKŠ^Ýž^Ý˜\ˆO]œÝ]S›ÙNÞ]ŠK\K‹JKVØÙWOY_XØ]Ú

^ÝÝ
œ™]\›‹
__Y[˜Ý[ÛˆY

^Ü™]\›ˆYÏOOM_YÏOOLßYÏOOLŸYÏOOLÉ‰—ÛŠ\J_YÏOOMY[˜Ý[Ûˆ]J
^Ý™›ÜŠÎÊ^Ù›ÜŠÝœÚX›[™ÏOO[[Ê^ÚYŠœ™]\›OO[[Y
œ™]\›ŠJ\™]\›ˆ[Ý]œ™]\›ŸY›ÜŠœÚX›[™Ëœ™]\›]œ™]\›‹]œÚX›[™ÎÝYÈOOMI‰YÈOOM‰‰YÈOOLNÊ^ÚYŠYÏOOLÉ‰—ÛŠ\J_™›YÜÉŒŸ˜Ú[OO[[YÏOOM
XÛÛ[YHÝ˜Ú[œ™]\›]]˜Ú[ZYŠJ™›YÜÉŒŠJ\™]\›ˆœÝ]S›Ù__Y[˜Ý[ÛˆJKŠ^Ý˜\ˆO]YÎÚYŠOOOM_OOOMŠ]]œÝ]S›ÙKOÊ‹››ÙU\OOONOÛ‹˜›ÙN›‹››ÙS˜[YOOOH’SÛ‹›ÝÛ™\‘ØÝ[Y[˜›ÙN›ŠKš[œÙ\™Y›Ü™JJNŠO[‹››ÙU\OOONOÛ‹˜›ÙN›‹››ÙS˜[YOOOH’SÛ‹›ÝÛ™\‘ØÝ[Y[˜›ÙN›‹K˜\[™Ú[

K[‹—Ü™XXÝ›ÛÝÛÛZ[™\‹ˆO[[K›Û˜ÛXÚÈOO[[
K›Û˜ÛXÚÏU›
JNÙ[ÙHYŠHOOM	‰ŠOOOLÉ‰—ÛŠ\JI‰Š]œÝ]S›ÙKO[[
K]˜Ú[OO[[
JY›ÜŠJKŠK]œÚX›[™ÎÝOO[[Ê[JKŠK]œÚX›[™ßY[˜Ý[Ûˆ›
KŠ^Ý˜\ˆO]YÎÚYŠOOOM_OOOMŠ]]œÝ]S›ÙKOÛ‹š[œÙ\™Y›Ü™JJN›‹˜\[™Ú[

NÙ[ÙHYŠHOOM	‰ŠOOOLÉ‰—ÛŠ\JI‰Š]œÝ]S›ÙJK]˜Ú[OO[[
JY›ÜŠ›
KŠK]œÚX›[™ÎÝOO[[ÊZ›
KŠK]œÚX›[™ßY[˜Ý[Ûˆ™

^Ý˜\ˆO]œÝ]S›ÙK]›Y[[Ú^™Y›ÜÎÝž^Ù›ÜŠ˜\ˆO]\KYK˜]šX]\ÎÛ›[™ÝÊYKœ™[[Ý™P]šX]S›ÙJÌJNÙYJKKŠKVØYWO]VØÙWO[ŸXØ]Ú
J^ÝÝ
œ™]\›‹J__]˜\ˆHLKHLK]OHLK™]\[ÙˆÙXZÔÙ]OH™[˜Ý[ÛˆÕÙXZÔÙ]”Ù][[Ù[˜Ý[Ûˆž
J^ÚYŠ]˜ÛÛZ[™\’[™›ËOV[\š

KÊ
J^ÚYŠœÙ[XÝ[Û”Ý\š[ˆ
]˜\ˆ^ÜÝ\œÙ[XÝ[Û”Ý\[™œÙ[XÝ[Û‘[™NÙ[ÙHžÛJ]›ÝÛ™\‘ØÝ[Y[
I‰›‹™Y˜][šY]ßÚ[™ÝÎÝ˜\ˆO[‹™Ù]Ù[XÝ[Û‰‰›‹™Ù]Ù[XÝ[ÛŠ
NÚYŠI‰˜Kœ˜[™ÙPÛÝ[OOL
^ÛXK˜[˜ÚÜ“›ÙNÝ˜\ˆXK˜[˜ÚÜ“Ù™œÙ]OXK™›ØÝ\Ó›ÙNØOXK™›ØÝ\ÓÙ™œÙ]Ýž^Û‹››ÙU\KK››ÙU\_XØ]ÚÛ[[Øœ™XZÈ]˜\ˆOLÏKLKÏKLKÏLL][[ÙN™›ÜŠÎÊ^Ù›ÜŠ˜\ˆŽÖOO[ŸOOL	‰–››ÙU\HOOLß
Ï[JÛ
KOO]_HOOL	‰–››ÙU\HOOLß
Ï[JØJK››ÙU\OOOLÉ‰ŠJÏV››ÙU˜[YK›[™Ý
K
V™š\œÝÚ[
HOO[[ÊTVSŽÙ›ÜŠÎÊ^ÚYŠOO]
Xœ™XZÈNÚYŠOO[‰‰ŠÊÝÏOO[	‰ŠÏ[JKOO]I‰ŠÊÓOOXI‰ŠÏ[JK
V›™^ÚX›[™ÊHOO[[
Xœ™XZÎÖT‹Vœ\™[›Ù_VSŸ[YÏOOKL_ÏOOKLOÛ[žÜÝ\™Ë[™”ß_Y[ÙH[[[[ŸÜÝ\Œ[™Œ_Y[ÙH[[Ù›ÜŠÝO^Ù›ØÝ\ÙY[[NÙ[XÝ[Û”˜[™ÙN›ŸK[HLKYNÒOO[[ÊZYŠORYK˜Ú[
KœÝX™YQ›YÜÉŒL
HOOL	‰OO[[
]œ™]\›YK]Ù[ÙH›ÜŠÒOO[[Ê^ÜÝÚ]Ú
OROYK˜[\›˜]KYK™›YÜËKYÊ^ØØ\ÙH˜œ™XZÎØØ\ÙHLN˜Ø\ÙHMN˜œ™XZÎØØ\ÙHNšYŠ
	ŒL
HOOL	‰HOO[[
^Ý]›ÚYYK]K›Y[[Ú^™Y›ÜËO]K›Y[[Ú^™YÝ]KO[‹œÝ]S›ÙNÝž^Ý˜\ˆÝ[ÚJ‹\K‹™[[Y[\OOO[‹\JNÝXK™Ù]Û˜\ÚÝ™Y›Ü™U\]JÝJKK—×Ü™XXÝ[\›˜[Û˜\ÚÝ™Y›Ü™U\]O]XØ]Ú

^ÝÝ
‹‹œ™]\›‹
__Xœ™XZÎØØ\ÙHÎšYŠ
	ŒL
HOOL
^ÚYŠYKœÝ]S›ÙK˜ÛÛZ[™\’[™›Ë]››ÙU\KOONJSJ
NÙ[ÙHYŠOOLJ\ÝÚ]Ú
››ÙS˜[YJ^ØØ\ÙH’PQŽ˜Ø\ÙH’SŽ˜Ø\ÙH“ÑHŽ“J
NØœ™XZÎÙY˜][^ÛÛ[HˆŸ_Xœ™XZÎØØ\ÙHN˜Ø\ÙHŽ˜Ø\ÙHÎ˜Ø\ÙHŽ˜Ø\ÙH˜Ø\ÙHMÎ˜œ™XZÎÙY˜][šYŠ
	ŒL
HOOL
]›ÝÈ\œ›ÜŠÊMŒÊJ_ZYŠYKœÚX›[™ËOO[[
^Ýœ™]\›YKœ™]\›‹]Øœ™XZßRYKœ™]\›Ÿ_Y[˜Ý[ÛˆÙ
KŠ^Ý˜\ˆO[‹™›YÜÎÜÝÚ]Ú
‹YÊ^ØØ\ÙH˜Ø\ÙHLN˜Ø\ÙHMN”›ŠŠKI	‰‘˜JKŠNØœ™XZÎØØ\ÙHNšYŠ›ŠŠKI
ZYŠ[‹œÝ]S›ÙKOOO[[
]ž^Ý˜ÛÛ\Û™[Y[Ý[

_XØ]Ú
J^ÝÝ
‹‹œ™]\›‹J_Y[Ù^Ý˜\ˆ[ÚJ‹\KK›Y[[Ú^™Y›ÜÊNÙOYK›Y[[Ú^™YÝ]NÝž^Ý˜ÛÛ\Û™[Y\]JK—×Ü™XXÝ[\›˜[Û˜\ÚÝ™Y›Ü™U\]J_XØ]Ú
J^ÝÝ
‹‹œ™]\›‹J__XI	‰”
ŠKILL‰‰’˜J‹‹œ™]\›ŠNØœ™XZÎØØ\ÙHÎšYŠ›ŠŠKI	‰Š[‹\]T]Y]YKOO[[
J^ÚYŠO[[‹˜Ú[OO[[
\ÝÚ]Ú
‹˜Ú[YÊ^ØØ\ÙHÎ˜Ø\ÙHN™O[‹˜Ú[œÝ]S›ÙNØœ™XZÎØØ\ÙHN™O[‹˜Ú[œÝ]S›Ù_]ž^ÓÚ
J_XØ]Ú
J^ÝÝ
‹‹œ™]\›‹J__Xœ™XZÎØØ\ÙHÎ™OOO[[	‰˜I	‰‘™
ŠNØØ\ÙHŽ˜Ø\ÙHN”›ŠŠKOOO[[	‰˜I	‰’Ù
ŠKILL‰‰’˜J‹‹œ™]\›ŠNØœ™XZÎØØ\ÙHLŽ”›ŠŠNØœ™XZÎØØ\ÙHLÎ”›ŠŠKI	‰JŠKI	‰Š[‹›Y[[Ú^™YÝ]KOO[[	‰Š]™ZY˜]YOO[[	‰Š\Ý‹˜š[™
[ŠK]ŠŠJJJNØœ™XZÎØØ\ÙHŒŽšYŠO[‹›Y[[Ú^™YÝ]HOO[[‹XJ^ÙOYHOO[[	‰™K›Y[[Ú^™YÝ]HOO[[ZŽÝ˜\ˆORÚXK
YJI‰ˆ]OÓ›Š‹
‹œÝX™YQ›YÜÉŽÍÌŠHOOL
N”›ŠŠK[]_Xœ™XZÎØØ\ÙHÌ˜œ™XZÎÙY˜][”›ŠŠ__Y[˜Ý[Ûˆ	

^Ý˜\ˆO]˜[\›˜]NÙHOO[[	‰Š˜[\›˜]O[[	
JJK˜Ú[[[™[][ÛœÏ[[œÚX›[™Ï[[YÏOOMI‰ŠO]œÝ]S›ÙKHOO[[	‰•œŠJJKœÝ]S›ÙO[[œ™]\›[[™\[™[˜ÚY\Ï[[›Y[[Ú^™Y›ÜÏ[[›Y[[Ú^™YÝ]O[[œ[™[™Ô›ÜÏ[[œÝ]S›ÙO[[\]T]Y]YO[[]˜\ˆ][[OHLNÙ[˜Ý[ÛˆŠKŠ^Ù›ÜŠ[‹˜Ú[ÛˆOO[[ÊRY
KŠK[‹œÚX›[™ßY[˜Ý[ÛˆY
KŠ^ÚYŠYI‰\[ÙˆYK›ÛÛÛ[Z]šX™\•[›[Ý[OH™[˜Ý[ÛˆŠ]ž^ÞYK›ÛÛÛ[Z]šX™\•[›[Ý[
ØKŠ_XØ]Úß\ÝÚ]Ú
‹YÊ^ØØ\ÙHŽ’ÙJ‹JKŠKŠK‹›Y[[Ú^™YÝ]OÛ‹›Y[[Ú^™YÝ]K˜ÛÝ[KN›‹œÝ]S›ÙI‰Š[‹œÝ]S›ÙK‹œ\™[›ÙKœ™[[Ý™PÚ[
ŠJNØœ™XZÎØØ\ÙHÎ’ÙJ‹JNÝ˜\ˆOU]YN×ÛŠ‹\JI‰Š][‹œÝ]S›ÙKOHLJKŠKŠKÜÊ‹œÝ]S›ÙJK]XKO[Øœ™XZÎØØ\ÙHN’ÙJ‹JNØØ\ÙHŽšYŠOU]YK][[ŠKŠK]XKO[]OO[[
ZYŠJ]ž^Ê]››ÙU\OOONOÕ]˜›ÙN•]››ÙS˜[YOOOH’SÕ]›ÝÛ™\‘ØÝ[Y[˜›ÙN•]
Kœ™[[Ý™PÚ[
‹œÝ]S›ÙJ_XØ]Ú
J^ÝÝ
‹KJ_Y[ÙHž^Õ]œ™[[Ý™PÚ[
‹œÝ]S›ÙJ_XØ]Ú
J^ÝÝ
‹KJ_Xœ™XZÎØØ\ÙHN•]OO[[	‰ŠOÊU]ÛJ››ÙU\OOONOÝ˜›ÙN››ÙS˜[YOOOH’SÝ›ÝÛ™\‘ØÝ[Y[˜›ÙN‹œÝ]S›ÙJKÊ
JNšÛJ]‹œÝ]S›ÙJJNØœ™XZÎØØ\ÙH˜OU]YK][‹œÝ]S›ÙK˜ÛÛZ[™\’[™›ËOHLŠKŠK]XKO[Øœ™XZÎØØ\ÙH˜Ø\ÙHLN˜Ø\ÙHM˜Ø\ÙHMN’ÛŠ‹‹JKÛŠ‹JKŠKŠNØœ™XZÎØØ\ÙHN’
ÙJ‹JKO[‹œÝ]S›ÙK\[ÙˆK˜ÛÛ\Û™[Ú[[›[Ý[OH™[˜Ý[Ûˆ‰‰–™
‹KJJKŠKŠNØœ™XZÎØØ\ÙHŒN™ŠKŠNØœ™XZÎØØ\ÙHŒŽ’JOR
_‹›Y[[Ú^™YÝ]HOO[[ŠKŠKXNØœ™XZÎÙY˜][™ŠKŠ__Y[˜Ý[ÛˆJJ^ÚYŠK›Y[[Ú^™YÝ]OOO[[	‰ŠYK˜[\›˜]KOO[[	‰Š]›Y[[Ú^™YÝ]KOO[[	‰Š]™ZY˜]YOO[[
JJJ]ž^ÙÊ
_XØ]Ú
Š^ÝÝ
KKœ™]\›‹Š__Y[˜Ý[ÛˆÞ

^ÜÝÚ]Ú
YÊ^ØØ\ÙHLÎ˜Ø\ÙHNN˜\ˆO]œÝ]S›ÙNÜ™]\›ˆOOO[[	‰ŠO]œÝ]S›ÙO[™]È™
KNØØ\ÙHŒŽœ™]\›ˆ]œÝ]S›ÙKO]—Ü™]žPØXÚKOOO[[	‰ŠO]—Ü™]žPØXÚO[™]È™
KNÙY˜][›ÝÈ\œ›ÜŠÊÍKYÊJ__Y[˜Ý[Ûˆ]JJ^Ý˜\ˆUÞ

NÙK™›Ü‘XXÚ
[˜Ý[ÛŠJ^Ý˜\ˆ[‹˜š[™
[JNÛ‹š\ÊJ_
‹˜Y
JKK[Š
J_J_Y[˜Ý[Ûˆ™JJ^Ý˜\ˆYK™[][ÛœÎÚYŠˆOO[[
Y›ÜŠ˜\ˆOLØO‹›[™ÝØJÊÊ^Ý˜\ˆ[–ØWKO]OYKÏ[NÝ™›ÜŠÙÈOO[[Ê^ÜÝÚ]Ú
ËYÊ^ØØ\ÙHÎšYŠÛŠË\JJ^Õ]YËœÝ]S›ÙKOHLNØœ™XZÈXœ™XZÎØØ\ÙHN•]YËœÝ]S›ÙKOHLNØœ™XZÈØØ\ÙHÎ˜Ø\ÙH•]YËœÝ]S›ÙK˜ÛÛZ[™\’[™›ËOHLØœ™XZÈYÏYËœ™]\›ŸZYŠ]OO[[
]›ÝÈ\œ›ÜŠÊMŒ
JNÒY
KK
K][[OHLKO[˜[\›˜]KHOO[[	‰ŠKœ™]\›[[
Kœ™]\›[[ZYŠKœÝX™YQ›YÜÉŒLÎÎ
Y›ÜŠOYK˜Ú[ÙHOO[[ÊY[JK
KOYKœÚX›[™ß]˜\ˆO[[Ù[˜Ý[Ûˆ[JJ^Ý˜\ˆ]˜[\›˜]KO]™›YÜÎÜÝÚ]Ú
YÊ^ØØ\ÙH˜Ø\ÙHLN˜Ø\ÙHM˜Ø\ÙHMN˜™JK
KÙJ
KI	‰ŠÛŠËœ™]\›ŠK˜JË
KÛŠKœ™]\›ŠJNØœ™XZÎØØ\ÙHN˜™JK
KÙJ
KILL‰‰ŠOO[[ÙJ‹‹œ™]\›ŠJKI	‰š‰‰Š]\]T]Y]YKOO[[	‰ŠO]˜Ø[˜XÚÜËHOO[[	‰Š]œÚ\™YšY[Ø[˜XÚÜËœÚ\™YšY[Ø[˜XÚÜÏ[OO[[ØN›‹˜ÛÛ˜Ø]
JJJJNØœ™XZÎØØ\ÙHŽ˜\ˆSNÚYŠ™JK
KÙJ
KILL‰‰ŠOO[[ÙJ‹‹œ™]\›ŠJKI
^Ý˜\ˆO[ˆOO[[Û‹›Y[[Ú^™YÝ]N›[ÚYŠO]›Y[[Ú^™YÝ]KOO[[
ZYŠOOO[[
ZYŠœÝ]S›ÙOOO[[
^ÝžØO]\K]›Y[[Ú^™Y›ÜË[›ÝÛ™\‘ØÝ[Y[ÙNœÝÚ]Ú
J^ØØ\ÙH]HŽO[™Ù][[Y[ÐžUYÓ˜[YJ]HŠVÌK
]_VØ˜W_VØYW_K›˜[Y\ÜXÙUT’OOOHš‹ËÝÝÝËÌË›Ü™ËÌŒÜÝ™ÈŸKš\Ð]šX]Jš][\›ÜŠJI‰ŠO[˜Ü™X]Q[[Y[
JKšXYš[œÙ\™Y›Ü™JKœ]Y\žTÙ[XÝÜŠšXYˆ]HŠJJKYJKKŠKVØYWO]]
JKO]NØœ™XZÈØØ\ÙH›[šÈŽ˜\ˆOQ›J›[šÈ‹š™Yˆ‹
K™Ù]
JÊ‹š™YŸˆŠJNÚYŠJ^Ù›ÜŠ˜\ˆÏLÙÏK›[™ÝÙÊÊÊZYŠO[VÙ×KK™Ù]]šX]Jš™YˆŠOOOJ‹š™YO[[‹š™YOOHˆÛ[›‹š™YŠI‰K™Ù]]šX]Jœ™[ŠOOOJ‹œ™[O[[Û[›‹œ™[
I‰K™Ù]]šX]J]HŠOOOJ‹]OO[[Û[›‹]JI‰K™Ù]]šX]J˜Ü›ÜÜÛÜšYÚ[ˆŠOOOJ‹˜Ü›ÜÜÓÜšYÚ[O[[Û[›‹˜Ü›ÜÜÓÜšYÚ[ŠJ^ÛKœÜXÙJËJNØœ™XZÈ__]O[˜Ü™X]Q[[Y[
JKYJKKŠKšXY˜\[™Ú[
JNØœ™XZÎØØ\ÙH›Y]HŽšYŠOQ›J›Y]H‹˜ÛÛ[‹
K™Ù]
JÊ‹˜ÛÛ[ˆŠJJ^Ù›ÜŠÏLÙÏK›[™ÝÙÊÊÊZYŠO[VÙ×KK™Ù]]šX]J˜ÛÛ[ŠOOOJ‹˜ÛÛ[O[[Û[ˆˆŠÛ‹˜ÛÛ[
I‰K™Ù]]šX]J›˜[YHŠOOOJ‹›˜[YOO[[Û[›‹›˜[YJI‰K™Ù]]šX]Jœ›Ü\HŠOOOJ‹œ›Ü\OO[[Û[›‹œ›Ü\JI‰K™Ù]]šX]JšY\]Z]ˆŠOOOJ‹š\]Z]O[[Û[›‹š\]Z]ŠI‰K™Ù]]šX]J˜Ú\œÙ]ŠOOOJ‹˜Ú\”Ù]O[[Û[›‹˜Ú\”Ù]
J^ÛKœÜXÙJËJNØœ™XZÈ__]O[˜Ü™X]Q[[Y[
JKYJKKŠKšXY˜\[™Ú[
JNØœ™XZÎÙY˜][›ÝÈ\œ›ÜŠÊŽJJ_]VØYWO]]
JKO]_]œÝ]S›ÙOX_Y[ÙH›J\KœÝ]S›ÙJNÙ[ÙHœÝ]S›ÙOT[JK›Y[[Ú^™Y›ÜÊNÙ[ÙHHOOXOÊOOO[[Û‹œÝ]S›ÙHOO[[	‰Š[‹œÝ]S›ÙK‹œ\™[›ÙKœ™[[Ý™PÚ[
ŠJNK˜ÛÝ[KKOOO[[Ò›J\KœÝ]S›ÙJN”[JK›Y[[Ú^™Y›ÜÊJN˜OOO[[	‰œÝ]S›ÙHOO[[	‰J›Y[[Ú^™Y›ÜË‹›Y[[Ú^™Y›ÜÊ_Xœ™XZÎØØ\ÙHÎ˜™JK
KÙJ
KILL‰‰ŠOO[[ÙJ‹‹œ™]\›ŠJKˆOO[[	‰˜I	‰J›Y[[Ú^™Y›ÜË‹›Y[[Ú^™Y›ÜÊNØœ™XZÎØØ\ÙHNšYŠ™JK
KÙJ
KILL‰‰ŠOO[[ÙJ‹‹œ™]\›ŠJK™›YÜÉŒÌŠ^Û]œÝ]S›ÙNÝž^ÓZJˆŠ_XØ]Ú
Š^ÝÝ
œ™]\›‹Š__XI	‰œÝ]S›ÙHO[[	‰Š]›Y[[Ú^™Y›ÜËJˆOO[[Û‹›Y[[Ú^™Y›ÜÎ›
JKIŒL	‰Š]OHL
NØœ™XZÎØØ\ÙHŽšYŠ™JK
KÙJ
KI
^ÚYŠœÝ]S›ÙOOO[[
]›ÝÈ\œ›ÜŠÊMŒŠJNØO]›Y[[Ú^™Y›ÜË]œÝ]S›ÙNÝž^Û‹››ÙU˜[YOX_XØ]Ú
Š^ÝÝ
œ™]\›‹Š__Xœ™XZÎØØ\ÙHÎšYŠÛ[[SKOWÛ
K˜ÛÛZ[™\’[™›ÊK™JK
KO[ÙJ
KI	‰›ˆOO[[	‰›‹›Y[[Ú^™YÝ]Kš\ÑZY˜]Y
]ž^ÙÊK˜ÛÛZ[™\’[™›Ê_XØ]Ú
Š^ÝÝ
œ™]\›‹Š_Z]I‰Š]OHLK›J
JNØœ™XZÎØØ\ÙH˜OSKOWÛ
œÝ]S›ÙK˜ÛÛZ[™\’[™›ÊK™JK
KÙJ
KOXNØœ™XZÎØØ\ÙHLŽ˜™JK
KÙJ
NØœ™XZÎØØ\ÙHLÎ˜™JK
KÙJ
K˜Ú[™›YÜÉŽNL‰‰›Y[[Ú^™YÝ]HOO[[OJˆOO[[	‰›‹›Y[[Ú^™YÝ]HOO[[
I‰ŠÝOVJ
JKI	‰ŠO]\]T]Y]YKHOO[[	‰Š\]T]Y]YO[[]JJJJNØœ™XZÎØØ\ÙHŒŽ›]›Y[[Ú^™YÝ]HOO[[Ý˜\ˆÏ[ˆOO[[	‰›‹›Y[[Ú^™YÝ]HOO[[ÏZ‹RÚYŠ]ßSË™JK
KS]ËÙJ
KIŽNLŠ]™›ÜŠO]œÝ]S›ÙKK—Ýš\ÚXš[]O[ÙK—Ýš\ÚXš[]I‹LŽ™K—Ýš\ÚXš[]_K	‰ŠOO[[ßŸZJ
JK[[O]ÎÊ^ÚYŠKYÏOOM_KYÏOOLŠ^ÚYŠOO[[
^ÔÏ[YNÝž^ÚYŠOTËœÝ]S›ÙK
[O]KœÝ[K\[ÙˆKœÙ]›Ü\OOH™[˜Ý[ÛˆÛKœÙ]›Ü\J™\Ü^H‹››Û™H‹š[\Ü[ŠN›K™\Ü^OH››Û™HŽÙ[Ù^ÙÏTËœÝ]S›ÙNÝ˜\ˆTË›Y[[Ú^™Y›ÜËœÝ[KVO[[	‰–š\ÓÝÛ”›Ü\J™\Ü^HŠOÖ™\Ü^N›[ÙËœÝ[K™\Ü^OTO[[\[ÙˆOH˜›ÛÛX[ˆÈˆŽŠˆŠÔŠKš[J
__XØ]Ú
Š^ÝÝ
ËËœ™]\›‹Š___Y[ÙHYŠKYÏOOMŠ^ÚYŠOO[[
^ÔÏYNÝž^ÔËœÝ]S›ÙK››ÙU˜[YO[ÈˆŽ”Ë›Y[[Ú^™Y›ÜßXØ]Ú
Š^ÝÝ
ËËœ™]\›‹Š___Y[ÙHYŠ
KYÈOOLŒ‰‰™KYÈOOLŒßK›Y[[Ú^™YÝ]OOO[[OOO]
I‰™K˜Ú[OO[[
^ÙK˜Ú[œ™]\›YKOYK˜Ú[ØÛÛ[Y_ZYŠOOO]
Xœ™XZÈÙ›ÜŠÙKœÚX›[™ÏOO[[Ê^ÚYŠKœ™]\›OO[[Kœ™]\›OO]
Xœ™XZÈÛOOYI‰Š[[
KOYKœ™]\›Ÿ[OOYI‰Š[[
KKœÚX›[™Ëœ™]\›YKœ™]\›‹OYKœÚX›[™ßXI	‰ŠO]\]T]Y]YKHOO[[	‰ŠXKœ™]žT]Y]YKˆOO[[	‰ŠKœ™]žT]Y]YO[[]JŠJJJNØœ™XZÎØØ\ÙHNN˜™JK
KÙJ
KI	‰ŠO]\]T]Y]YKHOO[[	‰Š\]T]Y]YO[[]JJJJNØœ™XZÎØØ\ÙHÌ˜œ™XZÎØØ\ÙHŒN˜œ™XZÎÙY˜][˜™JK
KÙJ
__Y[˜Ý[ÛˆÙJ
^Ý˜\ˆO]™›YÜÎÚYŠIŒŠ^Ýž^Ù›ÜŠ˜\ˆ‹O]œ™]\›ŽØHOO[[Ê^ÚYŠY
JJ^ÛXNØœ™XZßXOXKœ™]\›ŸZYŠO[[
]›ÝÈ\œ›ÜŠÊMŒ
JNÜÝÚ]Ú
‹YÊ^ØØ\ÙHÎ˜\ˆ[‹œÝ]S›ÙKOY]J
NÚ›
K
NØœ™XZÎØØ\ÙHN˜\ˆO[‹œÝ]S›ÙNÛ‹™›YÜÉŒÌ‰‰ŠZJKˆŠK‹™›YÜÉKLÌÊNÝ˜\ˆÏY]J
NÚ›
ËJNØœ™XZÎØØ\ÙHÎ˜Ø\ÙH˜\ˆÏ[‹œÝ]S›ÙK˜ÛÛZ[™\’[™›ËÏY]J
NÛJËÊNØœ™XZÎÙY˜][›ÝÈ\œ›ÜŠÊMŒJJ__XØ]Ú

^ÝÝ
œ™]\›‹
_]™›YÜÉKLßYIM‰‰Š™›YÜÉKMMÊ_Y[˜Ý[Ûˆ›J
^ÚYŠœÝX™YQ›YÜÉŒL
Y›ÜŠ]˜Ú[ÝOO[[Ê^Ý˜\ˆO]Û›JJKKYÏOOMI‰™K™›YÜÉŒL	‰™KœÝ]S›ÙKœ™\Ù]

K]œÚX›[™ß_Y[˜Ý[Ûˆ›ŠJ^ÚYŠKœÝX™YQ›YÜÉŽÍÌŠY›ÜŠOYK˜Ú[ÙHOO[[ÊUÙ
K˜[\›˜]KJKOYKœÚX›[™ßY[˜Ý[ÛˆZJ
^Ù›ÜŠ]˜Ú[ÝOO[[Ê^Ý˜\ˆO]ÜÝÚ]Ú
KYÊ^ØØ\ÙH˜Ø\ÙHLN˜Ø\ÙHM˜Ø\ÙHMNÛŠKKœ™]\›ŠKZJJNØœ™XZÎØØ\ÙHN’ÙJKKœ™]\›ŠNÝ˜\ˆYKœÝ]S›ÙNÝ\[Ùˆ‹˜ÛÛ\Û™[Ú[[›[Ý[OH™[˜Ý[Ûˆ‰‰–™
KKœ™]\›‹ŠKZJJNØœ™XZÎØØ\ÙHÎœÜÊKœÝ]S›ÙJNØØ\ÙHŽ˜Ø\ÙHN’ÙJKKœ™]\›ŠKZJJNØœ™XZÎØØ\ÙHŒŽ™K›Y[[Ú^™YÝ]OOO[[	‰ZJJNØœ™XZÎØØ\ÙHÌZJJNØœ™XZÎÙY˜][ZJJ_]]œÚX›[™ß_Y[˜Ý[Ûˆ›ŠKŠ^Ù›ÜŠ[‰‰ŠKœÝX™YQ›YÜÉŽÍÌŠHOOLOYK˜Ú[ÙHOO[[Ê^Ý˜\ˆOYK˜[\›˜]K]OYKO]K™›YÜÎÜÝÚ]Ú
KYÊ^ØØ\ÙH˜Ø\ÙHLN˜Ø\ÙHMN“›ŠKŠK˜JJNØœ™XZÎØØ\ÙHNšYŠ›ŠKŠKO]KXKœÝ]S›ÙK\[Ùˆ˜ÛÛ\Û™[Y[Ý[OH™[˜Ý[ÛˆŠ]ž^Û˜ÛÛ\Û™[Y[Ý[

_XØ]Ú
Ê^ÝÝ
KKœ™]\›‹Ê_ZYŠO]KXK\]T]Y]YKOO[[
^Ý˜\ˆÏXKœÝ]S›ÙNÝž^Ý˜\ˆÏ[œÚ\™YšY[Ø[˜XÚÜÎÚYŠÈOO[[
Y›ÜŠœÚ\™YšY[Ø[˜XÚÜÏ[[LÛË›[™ÝÛ
ÊÊSš
ÖÛKÊ_XØ]Ú
Ê^ÝÝ
KKœ™]\›‹Ê__[‰‰›I	‰”
JK˜JKKœ™]\›ŠNØœ™XZÎØØ\ÙHÎ‘™
JNØØ\ÙHŽ˜Ø\ÙHN“›ŠKŠK‰‰˜OOO[[	‰›I	‰’Ù
JK˜JKKœ™]\›ŠNØœ™XZÎØØ\ÙHLŽ“›ŠKŠNØœ™XZÎØØ\ÙHLÎ“›ŠKŠK‰‰›I	‰JJNØœ™XZÎØØ\ÙHŒŽK›Y[[Ú^™YÝ]OOO[[	‰“›ŠKŠK˜JKKœ™]\›ŠNØœ™XZÎØØ\ÙHÌ˜œ™XZÎÙY˜][“›ŠKŠ_YOYKœÚX›[™ß_Y[˜Ý[ÛˆÝJJ^Ý˜\ˆ[[ÝOO[[	‰›Y[[Ú^™YÝ]HOO[[	‰›Y[[Ú^™YÝ]K˜ØXÚTÛÛOO[[	‰Š]›Y[[Ú^™YÝ]K˜ØXÚTÛÛœÛÛ
K[[K›Y[[Ú^™YÝ]HOO[[	‰™K›Y[[Ú^™YÝ]K˜ØXÚTÛÛOO[[	‰ŠYK›Y[[Ú^™YÝ]K˜ØXÚTÛÛœÛÛ
KOO[‰‰ŠO[[	‰œ™YÛÝ[
ÊËˆO[[	‰•˜JŠJ_Y[˜Ý[ÛˆJJ^Ý[[K˜[\›˜]HOO[[	‰ŠYK˜[\›˜]K›Y[[Ú^™YÝ]K˜ØXÚJKOYK›Y[[Ú^™YÝ]K˜ØXÚKHOO]	‰ŠKœ™YÛÝ[
ÊËO[[	‰•˜J
J_Y[˜Ý[ÛˆYJK‹J^ÚYŠKœÝX™YQ›YÜÉŒLMŠY›ÜŠOYK˜Ú[ÙHOO[[ÊZ[JK‹JKOYKœÚX›[™ßY[˜Ý[Ûˆ[JK‹J^Ý˜\ˆYK™›YÜÎÜÝÚ]Ú
KYÊ^ØØ\ÙH˜Ø\ÙHLN˜Ø\ÙHMN”YJK‹JK	ŒŒ	‰‘˜JKJNØœ™XZÎØØ\ÙHN”YJK‹JNØœ™XZÎØØ\ÙHÎ”YJK‹JK	ŒŒ	‰Š[[K˜[\›˜]HOO[[	‰ŠYK˜[\›˜]K›Y[[Ú^™YÝ]K˜ØXÚJKOYK›Y[[Ú^™YÝ]K˜ØXÚKHOO]	‰ŠKœ™YÛÝ[
ÊËO[[	‰•˜J
JJNØœ™XZÎØØ\ÙHLŽšYŠ	ŒŒ
^ÔYJK‹JKYKœÝ]S›ÙNÝž^Ý˜\ˆOYK›Y[[Ú^™Y›ÜËO]KšYÏ]K›Û”ÜÝÛÛ[Z]Ý\[ÙˆÏOH™[˜Ý[Ûˆ‰‰™ÊKK˜[\›˜]OOO[[È›[Ý[Žˆ\]H‹œ\ÜÚ]™QY™™XÝ\˜][Û‹L
_XØ]Ú
Ê^ÝÝ
KKœ™]\›‹Ê__Y[ÙHYJK‹JNØœ™XZÎØØ\ÙHLÎ”YJK‹JNØœ™XZÎØØ\ÙHŒÎ˜œ™XZÎØØ\ÙHŒŽOYKœÝ]S›ÙKOYK˜[\›˜]KK›Y[[Ú^™YÝ]HOO[[ÝK—Ýš\ÚXš[]IŒÔYJK‹JN•ØJJNK—Ýš\ÚXš[]IŒÔYJK‹JNŠK—Ýš\ÚXš[]_L‹JK‹K
KœÝX™YQ›YÜÉŒLMŠHOOL
JK	ŒŒ	‰œÝJKJNØœ™XZÎØØ\ÙH”YJK‹JK	ŒŒ	‰›JK˜[\›˜]KJNØœ™XZÎÙY˜][”YJK‹J__Y[˜Ý[ÛˆJK‹K
^Ù›ÜŠ[	‰ŠKœÝX™YQ›YÜÉŒLMŠHOOLOYK˜Ú[ÙHOO[[Ê^Ý˜\ˆO]OYKÏ[‹ÏXKÏ[K™›YÜÎÜÝÚ]Ú
KYÊ^ØØ\ÙH˜Ø\ÙHLN˜Ø\ÙHMN”JKKËË
K˜JJNØœ™XZÎØØ\ÙHŒÎ˜œ™XZÎØØ\ÙHŒŽ˜\ˆ[KœÝ]S›ÙNÛK›Y[[Ú^™YÝ]HOO[[Ó—Ýš\ÚXš[]IŒÔJKKËË
N•ØJKJNŠ—Ýš\ÚXš[]_L‹JKKËË
JK	‰ÉŒŒ	‰œÝJK˜[\›˜]KJNØœ™XZÎØØ\ÙH”JKKËË
K	‰ÉŒŒ	‰›JK˜[\›˜]KJNØœ™XZÎÙY˜][”JKKËË
_YOYKœÚX›[™ß_Y[˜Ý[ÛˆØJJ^ÚYŠKœÝX™YQ›YÜÉŒLMŠY›ÜŠOYK˜Ú[ÙHOO[[Ê^Ý˜\ˆ]OYKXK™›YÜÎÜÝÚ]Ú
KYÊ^ØØ\ÙHŒŽ•ØJ‹JK	ŒŒ	‰œÝJK˜[\›˜]KJNØœ™XZÎØØ\ÙH•ØJ‹JK	ŒŒ	‰›JK˜[\›˜]KJNØœ™XZÎÙY˜][•ØJ‹J_YOYKœÚX›[™ß_]˜\ˆ	ONNLŽÙ[˜Ý[ÛˆšJ
^ÚYŠœÝX™YQ›YÜÉ‰JY›ÜŠ]˜Ú[ÝOO[[ÊX[J
K]œÚX›[™ßY[˜Ý[Ûˆ[J
^ÜÝÚ]Ú
YÊ^ØØ\ÙHŽ–šJ
K™›YÜÉ‰I‰›Y[[Ú^™YÝ]HOO[[	‰ŠK›Y[[Ú^™YÝ]K›Y[[Ú^™Y›ÜÊNØœ™XZÎØØ\ÙHN–šJ
NØœ™XZÎØØ\ÙHÎ˜Ø\ÙH˜\ˆOSNÓOWÛ
œÝ]S›ÙK˜ÛÛZ[™\’[™›ÊKšJ
KOYNØœ™XZÎØØ\ÙHŒŽ›Y[[Ú^™YÝ]OOO[[	‰ŠO]˜[\›˜]KHOO[[	‰™K›Y[[Ú^™YÝ]HOO[[ÊOIK	OLMÍÍÌŒM‹šJ
K	OYJN–šJ
JNØœ™XZÎÙY˜][–šJ
__Y[˜Ý[ÛˆÛJ
^Ý˜\ˆO]˜[\›˜]NÚYŠHOO[[	‰ŠYK˜Ú[OO[[
J^ÙK˜Ú[[[ÙÈO]œÚX›[™ËœÚX›[™Ï[[YNÝÚ[JOO[[
__Y[˜Ý[ÛˆXJ
^Ý˜\ˆO]™[][ÛœÎÚYŠ
™›YÜÉŒMŠHOOL
^ÚYŠHOO[[
Y›ÜŠ˜\ˆLÛK›[™ÝÛŠÊÊ^Ý˜\ˆOYVÛ—NÒXK›JK
_\ÛJ
_ZYŠœÝX™YQ›YÜÉŒLMŠY›ÜŠ]˜Ú[ÝOO[[Ê[J
K]œÚX›[™ßY[˜Ý[ÛˆJ
^ÜÝÚ]Ú
YÊ^ØØ\ÙH˜Ø\ÙHLN˜Ø\ÙHMN’XJ
K™›YÜÉŒŒ	‰ÛŠKœ™]\›ŠNØœ™XZÎØØ\ÙHÎ’XJ
NØœ™XZÎØØ\ÙHLŽ’XJ
NØœ™XZÎØØ\ÙHŒŽ˜\ˆO]œÝ]S›ÙNÝ›Y[[Ú^™YÝ]HOO[[	‰™K—Ýš\ÚXš[]IŒ‰‰Šœ™]\›OO[[œ™]\›‹YÈOOLLÊOÊK—Ýš\ÚXš[]IKLË[

JN’XJ
NØœ™XZÎÙY˜][’XJ
__Y[˜Ý[Ûˆ[

^Ý˜\ˆO]™[][ÛœÎÚYŠ
™›YÜÉŒMŠHOOL
^ÚYŠHOO[[
Y›ÜŠ˜\ˆLÛK›[™ÝÛŠÊÊ^Ý˜\ˆOYVÛ—NÒXK›JK
_\ÛJ
_Y›ÜŠ]˜Ú[ÝOO[[Ê^ÜÝÚ]Ú
O]KYÊ^ØØ\ÙH˜Ø\ÙHLN˜Ø\ÙHMNÛŠKKœ™]\›ŠK[
JNØœ™XZÎØØ\ÙHŒŽ›YKœÝ]S›ÙK‹—Ýš\ÚXš[]IŒ‰‰Š‹—Ýš\ÚXš[]IKLË[
JJNØœ™XZÎÙY˜][‘[
J_]]œÚX›[™ß_Y[˜Ý[Ûˆ›JJ^Ù›ÜŠÒOO[[Ê^Ý˜\ˆRÜÝÚ]Ú
‹YÊ^ØØ\ÙH˜Ø\ÙHLN˜Ø\ÙHMNÛŠ‹JNØœ™XZÎØØ\ÙHŒÎ˜Ø\ÙHŒŽšYŠ‹›Y[[Ú^™YÝ]HOO[[	‰›‹›Y[[Ú^™YÝ]K˜ØXÚTÛÛOO[[
^Ý˜\ˆO[‹›Y[[Ú^™YÝ]K˜ØXÚTÛÛœÛÛØHO[[	‰˜Kœ™YÛÝ[
ÊßXœ™XZÎØØ\ÙH•˜J‹›Y[[Ú^™YÝ]K˜ØXÚJ_ZYŠO[‹˜Ú[HOO[[
XKœ™]\›[‹XNÙ[ÙH™›ÜŠ]ÒOO[[Ê^ØORÝ˜\ˆXKœÚX›[™ËOXKœ™]\›ŽÚYŠ	
JKOOO[Š^Ò[[Øœ™XZÈZYŠOO[[
^Ûœ™]\›]K[Øœ™XZÈR]___]˜\ˆ	^ÙÙ]ØXÚQ›Ü•\N™[˜Ý[ÛŠ
^Ý˜\ˆO\ÙJ
KYK™]K™Ù]

NÜ™]\›ˆOO]›ÚY	‰Š]

KK™]KœÙ]
ŠJKŸ_K^]\[ÙˆÙXZÓX\OH™[˜Ý[ÛˆÕÙXZÓX\“X\L[[][[L]LO[[ÛHLKÚOHLKOHLK[LÝL›LÚOLÝOL™OLZOLÏ[[YO[[]OHLKÝOL[LKÌ[[[[[OL›[[šO[[šOLOLO[[ÛO[[\ÏLO[[Ù[˜Ý[ÛˆYJ
^ÚYŠ
	ŒŠHOOL	‰OOL
\™]\›ˆ	‹]ÚYŠ‹•OO[[
^Ý˜\ˆWÚNÜ™]\›ˆOOLÝ˜J
_\™]\›ˆ™Š
_Y[˜Ý[Ûˆ[J
^Þ™OOOL	‰Š™OJ	LÍŽÌLLŠOOOLÝØ™Š
NLÍŽÌLLŠNÝ˜\ˆSÙK˜Ý\œ™[Ü™]\›ˆOO[[	‰Š™›YÜßLÌŠK™_Y[˜Ý[Ûˆ™JKŠ^ÊOO^	‰Š]OOLŸ]OONJ_˜Ø[˜Ù[[™[™ÐÛÛ[Z]OO[[
I‰ŠÚJ
K›Š™KLJJK˜JŠK

	ŒŠOOOLOO^
I‰ŠOO^	‰Š
	ŒŠOOOL	‰ŠÚ_[ŠKÝOOM	‰›Š™KLJJK™J
J_Y[˜Ý[ÛˆÛJKŠ^ÚYŠ
	ŠHOOL
]›ÝÈ\œ›ÜŠÊÌÊJNÝ˜\ˆOH[‰‰ŠIŒL
OOOL	‰ŠI™^\™Y[™\ÊOOOLJJKXOÛŠJNž]JKL
KOXNÙÞÚYŠOOL
^ÒÚI‰ˆXI‰›ŠKLJNØœ™XZßY[Ù^ÚYŠ]˜Ý\œ™[˜[\›˜]KI‰ˆ]ŠŠJ^Û^]JKLJKOHLNØÛÛ[Y_ZYŠOOLŠ^ÚYŠOYK™\œ›Ü”™XÛÝ™\žQ\ØX›Y[™\ÉJ]˜\ˆOLÙ[ÙHO]œ[™[™Ó[™\É‹MLÍŽÌLLËO[HOOLÛN›ILÍŽÌLLÍLÍŽÌLLŽŒÚYŠHOOL
^ÙO[NÝžÝ˜\ˆÏ]Û]ÎÝ˜\ˆÏYË˜Ý\œ™[›Y[[Ú^™YÝ]Kš\ÑZY˜]YÚYŠÉ‰ŠÚJËJK™›YÜßLMŠKO^]JËKLJKHOOLŠ^ÚYŠI‰ˆTÊ^ÙË™\œ›Ü”™XÛÝ™\žQ\ØX›Y[™\ß]KÚ_]KMØœ™XZÈ]O[YKYO[HOO[[	‰ŠYOOO[[ÛYO]N›YKœ\Ú˜\JYKJJ_[[_ZYŠOHLKOOLŠXÛÛ[Y__ZYŠOOLJ^ÕÚJ
K›ŠKL
NØœ™XZß]žÜÝÚ]Ú
O]O[J^ØØ\ÙH˜Ø\ÙHN›ÝÈ\œ›ÜŠÊÍJJNØØ\ÙHšYŠ
INM
HOOYJXœ™XZÎØØ\ÙHŽ›ŠKK™KSÛŠNØœ™XZÈØØ\ÙHŽ›YO[[Øœ™XZÎØØ\ÙHÎ˜Ø\ÙHN˜œ™XZÎÙY˜][›ÝÈ\œ›ÜŠÊÌŽJJ_ZYŠ
IŒŽLMMŒ
OOOYI‰ŠXÝJÌÌVJ
KL
J^ÚYŠ›ŠKK™KSÛŠKÊKL
HOOL
Xœ™XZÈØK[Y[Ý][™OQÛJ›K˜š[™
[K‹YK]KK™KÚKZKÛ‹K‹L
K
NØœ™XZÈY›JK‹YK]KK™KÚKZKÛ‹KL
__Xœ™XZß]Ú[JL
NÑ™J
_Y[˜Ý[Ûˆ›JK‹KKKËËË‹Š^ÚYŠ[Y[Ý][™OKLKYKœÝX™YQ›YÜË
	ŽNLŸ
	ŒMÎM
OOOLMÎM
I‰ŠÜÏ^ÜÝ[\ÚY]Î›[ÛÝ[Œ[œÝ\Ü[™•ŸK[JJKWÝŠ
KOO[[
J^Ý˜Ø[˜Ù[[™[™ÐÛÛ[Z]V
K˜š[™
[KK‹KKËËK‹ŠJK›ŠKK]ÊNÜ™]\›Ÿ^JKK‹KKËÊ_Y[˜Ý[ÛˆŠ
^Ù›ÜŠ˜\ˆO]ÎÊ^Ý˜\ˆYKYÎÚYŠ
OOLOOLL_OOLMJI‰™K™›YÜÉŒMŒÎ	‰ŠYK\]T]Y]YKˆOO[[	‰Š[‹œÝÜ™\ËˆOO[[
JJY›ÜŠ˜\ˆOLØO‹›[™ÝØJÊÊ^Ý˜\ˆ[–ØWKO[™Ù]Û˜\ÚÝÛ[˜[YNÝž^ÚYŠ^JJ
K
J\™]\›ˆL_XØ]ÚÜ™]\›ˆL__ZYŠYK˜Ú[KœÝX™YQ›YÜÉŒMŒÎ	‰›ˆOO[[
[‹œ™]\›YKO[ŽÙ[Ù^ÚYŠOOO]
Xœ™XZÎÙ›ÜŠÙKœÚX›[™ÏOO[[Ê^ÚYŠKœ™]\›OO[[Kœ™]\›OO]
\™]\›ˆLÙOYKœ™]\›ŸYKœÚX›[™Ëœ™]\›YKœ™]\›‹OYKœÚX›[™ß_\™]\›ˆLY[˜Ý[Ûˆ›ŠK‹J^ÙI_›ÝKI_˜ÚKœÝ\Ü[™Y[™\ßYKœ[™ÙY[™\É_™KI‰ŠØ\›S[™\ßYJKO]™^\˜][Û•[Y\ÎÙ›ÜŠ˜\ˆYNÌÊ^Ý˜\ˆOLÌKYÙJ
KOLONØVÝWOKLK	_›_[ˆOOL	‰•Š‹J_Y[˜Ý[ÛˆÛ

^Ü™]\›Š	ŠOOOLÊœÊ
KLJNˆLY[˜Ý[Ûˆ]J
^ÚYŠ]OO[[
^ÚYŠ]OOL
]˜\ˆ^]œ™]\›ŽÙ[ÙH^]XZO[[›Ê
KZO[[˜OL^]Ù›ÜŠÝOO[[ÊV
˜[\›˜]K
K]œ™]\›ŽÞ][[_Y[˜Ý[ÛˆÚJJ^Ý˜\ˆ][Y[Ý][™NÛˆOOKLI‰Š[Y[Ý][™OKLKŠŠJK]˜Ø[˜Ù[[™[™ÐÛÛ[Z]ˆOO[[	‰Š˜Ø[˜Ù[[™[™ÐÛÛ[Z][[Š
JK]J
K]][[›Š˜Ý\œ™[[
KYK]LO[[ÛHLKÚO^JJKOHLKZO^™O[ÝOXÚO^›WÝLYO]Ï[[]OHLK
IŽ
HOOL	‰Š_YIŒÌŠNÝ˜\ˆO]™[[™ÛY[™\ÎÚYŠHOOL
Y›ÜŠ]™[[™Û[Y[ËIYNÌNÊ^Ý˜\ˆLÌKYÙJJKOLOÙ_]ÛKI__\™]\›ˆ[YKœÊ
KŸY[˜Ý[ÛˆJJ^Û][[‹’\OOOWØ_OOO\ÛÊO]Ú

K]LÊN™OOOSZÊO]Ú

K]M
N‘]YOOOT™Î™HOO[[	‰\[ÙˆOOH›Øš™XÝ‰‰\[ÙˆK[OH™[˜Ý[ÛˆÍŽŒKOYK]OO[[	‰ŠÝLK›
ÙJK˜Ý\œ™[
JJ_Y[˜Ý[ÛˆJ
^Ý˜\ˆ^‹’Ü™]\›ˆ‹’\OO[[ÜY[˜Ý[Ûˆ[J
^Ý˜\ˆ^‹NÜ™]\›ˆ‹OIY[˜Ý[ÛˆJ
^×ÝMÛŸ
	NM
HOO]	‰“ÙK˜Ý\œ™[OO[[
ÚOHL
K
›‰ŒLÍŒMÍÌÊOOOL	‰ŠÚIŒLÍŒMÍÌÊOOOLOO[[›Š™KLJ_Y[˜Ý[Ûˆ]JKŠ^Ý˜\ˆOZÚLŽÝ˜\ˆYJ
KO[[J
NÊOO]OOYJI‰Š[[ÚJJJKOHLNÝ˜\ˆOWÝÝ™Èž^ÚYŠ]OOL	‰ž]OO[[
^Ý˜\ˆÏ^]ÏUNÜÝÚ]Ú
]
^ØØ\ÙH›]J
KOMŽØœ™XZÈØØ\ÙHÎ˜Ø\ÙHŽ˜Ø\ÙHN˜Ø\ÙHŽ“ÙK˜Ý\œ™[OO[[	‰ŠOHL
NÝ˜\ˆÏQ]ÚYŠ]LO[[	JËËÊK‰‰’ÚJ^ÛOLØœ™XZÈXœ™XZÎÙY˜][ÏQ]]LO[[	JËËÊ__Y]Š
KOWÝØœ™XZßXØ]Ú

^ÚJ
_]Ú[JL
NÜ™]\›ˆI‰œÚ[Ý\Ü[™ÛÝ[\ŠÊËXZO[[XK‹’[‹O]K]OO[[	‰Š[[LœÊ
JK_Y[˜Ý[Ûˆ]Š
^Ù›ÜŠÞ]OO[[Ê\J]
_Y[˜Ý[ÛˆŠJ^Ý˜\ˆZÚLŽÝ˜\ˆOYJ
K[[J
NÞOO]OOYOÊ[[[VJ
JÍLÚJJJN’ÚO^JJNÝ™Èž^ÚYŠ]OOL	‰ž]OO[[
^ÙO^]Ý˜\ˆOUNÙNœÝÚ]Ú
]
^ØØ\ÙHN‘]LO[[	JKKJNØœ™XZÎØØ\ÙHŽ˜Ø\ÙHNšYŠ
JJ^Ñ]LO[[[JJNØœ™XZßYOY[˜Ý[ÛŠ
^Ñ]OOL‰‰‘]OON_OO]
]MÊK™J
_KK[ŠKJNØœ™XZÈØØ\ÙHÎ‘]MÎØœ™XZÈØØ\ÙH‘]MNØœ™XZÈØØ\ÙHÎ‘
JOÊ]LO[[[JJJNŠ]LO[[	JKKÊJNØœ™XZÎØØ\ÙHN˜\ˆO[[ÜÝÚ]Ú
]YÊ^ØØ\ÙHŽ›O^]›Y[[Ú^™YÝ]NØØ\ÙHN˜Ø\ÙHÎ˜\ˆÏ^]ÚYŠ[_ÛJJJ^Ñ]LO[[Ý˜\ˆÏYËœÚX›[™ÎÚYŠÈOO[[
^]TÎÙ[Ù^Ý˜\ˆÏYËœ™]\›ŽÝÈOO[[Ê]]ËÛ
ÊJNž][[Xœ™XZÈ__Q]LO[[	JKKJNØœ™XZÎØØ\ÙHŽ‘]LO[[	JKKŠNØœ™XZÎØØ\ÙH›]J
KÝMŽØœ™XZÈÙY˜][›ÝÈ\œ›ÜŠÊŒŠJ__Z]Š
NØœ™XZßXØ]Ú

^ÚJ
_]Ú[JL
NÜ™]\›ˆXZO[[‹’XK‹O[[‹]OO[[ÌŠ[[LœÊ
KÝ
_Y[˜Ý[Ûˆ]Š
^Ù›ÜŠÞ]OO[[	‰ˆQL

NÊ\J]
_Y[˜Ý[ÛˆJ
^Ý˜\ˆOVY
˜[\›˜]K[ŠNÝ›Y[[Ú^™Y›ÜÏ]œ[™[™Ô›ÜËOOO[[ÝÛ

Nž]Y_Y[˜Ý[Ûˆ[J
^Ý˜\ˆO]YK˜[\›˜]NÜÝÚ]Ú
KYÊ^ØØ\ÙHMN˜Ø\ÙH™OP™
‹KKœ[™[™Ô›ÜËK\K›ÚY
NØœ™XZÎØØ\ÙHLN™OP™
‹KKœ[™[™Ô›ÜËK\Kœ™[™\‹Kœ™Y‹
NØœ™XZÎØØ\ÙHN“›ÊJNÙY˜][–
‹JKO^]YÚ
K[ŠKOVY
‹K[Š_]›Y[[Ú^™Y›ÜÏ]œ[™[™Ô›ÜËOOO[[ÝÛ

Nž]Y_Y[˜Ý[Ûˆ	JK‹J^ÛXZO[[›ÊJKZO[[˜OLÝ˜\ˆYKœ™]\›ŽÝž^ÚYŠž
K‹
J^×ÝLK›
ÙJ‹˜Ý\œ™[
JK][[Ü™]\›Ÿ_XØ]Ú
J^ÚYŠOO[[
]›ÝÈ][N×ÝLK›
ÙJ‹˜Ý\œ™[
JK][[Ü™]\›ŸYK™›YÜÉŒÌÍŽÊÝOOOLOÝHL’Ú_
	LÍŽÌLLŠHOOLÝHLNŠÛ]HL
OOOLŸOOON_OOOLßOOOMŠI‰ŠOSÙK˜Ý\œ™[HOO[[	‰˜KYÏOOLLÉ‰ŠK™›YÜßLMŒÎ
JJKÛJK
JNÛ
J_Y[˜Ý[ÛˆÛ

^Ý˜\ˆO]ÙÞÚYŠ
K™›YÜÉŒÌÍŽ
HOOL
^ÙÛJKÛŠNÜ™]\›Ÿ]YKœ™]\›ŽÝ˜\ˆT^
K˜[\›˜]KK[ŠNÚYŠˆOO[[
^Þ][ŽÜ™]\›ŸZYŠOYKœÚX›[™ËHOO[[
^Þ]YNÜ™]\›Ÿ^]YO]]Ú[JHOO[[
N×ÝOOL	‰ŠÝMJ_Y[˜Ý[ÛˆÛJJ^ÙÞÝ˜\ˆQž
˜[\›˜]K
NÚYŠˆOO[[
^Û‹™›YÜÉLÌÍË][ŽÜ™]\›ŸZYŠ]œ™]\›‹ˆOO[[	‰Š‹™›YÜßLÌÍŽ‹œÝX™YQ›YÜÏL‹™[][ÛœÏ[[
KYI‰Š]œÚX›[™ËOO[[
J^Þ]]Ü™]\›Ÿ^]][Ÿ]Ú[JOO[[
N×ÝM‹][[Y[˜Ý[ÛˆJK‹KKKËÊ^Ý˜Ø[˜Ù[[™[™ÐÛÛ[Z][[ÙÈ›

NÝÚ[JHOOL
NÚYŠ
	ŠHOOL
]›ÝÈ\œ›ÜŠÊÌÊJNÚYŠHOO[[
^ÚYŠOOO]˜Ý\œ™[
]›ÝÈ\œ›ÜŠÊMÍÊJNÚYŠOYK›[™\ßK˜Ú[[™\Ë_\ÛËŒ
‹KKËÊKOO^	‰Š]^[[L
KšOYK›]šO[‹O]KO[ÛOXK
KœÝX™YQ›YÜÉŒLMŠHOOL
K™›YÜÉŒLMŠHOOLÊ˜Ø[˜XÚÓ›ÙO[[˜Ø[˜XÚÔš[Üš]OLŠœË[˜Ý[ÛŠ
^Ü™]\›ˆ[J
K[JJNŠ˜Ø[˜XÚÓ›ÙO[[˜Ø[˜XÚÔš[Üš]OL
KOJK™›YÜÉŒLÎÎ
HOOL
KœÝX™YQ›YÜÉŒLÎÎ
HOOLJ^ØO^‹•‹•[[Q‹œ‹œL‹OZMÝž^Òž
KŠ_Yš[˜[^Ú[K‹œ[‹•X__]OLK›J
K›J
KÛJ
__Y[˜Ý[Ûˆ›J
^ÚYŠOOOLJ^ÝOLÝ˜\ˆU›‹OQšKJK™›YÜÉŒLÎÎ
HOOLÚYŠ
KœÝX™YQ›YÜÉŒLÎÎ
HOOLŠ^Û^‹•‹•[[Ý˜\ˆOQ‹œÑ‹œLŽÝ˜\ˆZÚMÝž^Ù[JK
NÝ˜\ˆOPÝKO\š
˜ÛÛZ[™\’[™›ÊKÏ]K™›ØÝ\ÙY[[KÏ]KœÙ[XÝ[Û”˜[™ÙNÚYŠHOOYÉ‰™É‰™Ë›ÝÛ™\‘ØÝ[Y[	‰›
Ë›ÝÛ™\‘ØÝ[Y[™ØÝ[Y[[[Y[ÊJ^ÚYŠÈOO[[	‰ÊÊJ^Ý˜\ˆÏTËœÝ\TË™[™ÚYŠOO]›ÚY	‰Š]ÊKœÙ[XÝ[Û”Ý\š[ˆÊYËœÙ[XÝ[Û”Ý\]ËËœÙ[XÝ[Û‘[™SX]›Z[ŠË˜[YK›[™Ý
NÙ[Ù^Ý˜\ˆYË›ÝÛ™\‘ØÝ[Y[ØÝ[Y[V	‰–™Y˜][šY]ßÚ[™ÝÎÚYŠ‹™Ù]Ù[XÝ[ÛŠ^Ý˜\ˆT‹™Ù]Ù[XÝ[ÛŠ
KÝYË^ÛÛ[›[™ÝSX]›Z[ŠËœÝ\Ý
KÝTË™[™OO]›ÚYÜ“X]›Z[ŠË™[™Ý
NÈS‹™^[™	‰œÝ	‰ŠOPÝÝ\[JNÝ˜\ˆO\Ú
Ë
K\Ú
ËÝ
NÚYŠI‰š‰‰Š‹œ˜[™ÙPÛÝ[OOL_‹˜[˜ÚÜ“›ÙHOOSK››Ù_‹˜[˜ÚÜ“Ù™œÙ]OOSK›Ù™œÙ]‹™›ØÝ\Ó›ÙHOOZ‹››Ù_‹™›ØÝ\ÓÙ™œÙ]OOZ‹›Ù™œÙ]
J^Ý˜\ˆV˜Ü™X]T˜[™ÙJ
NÑœÙ]Ý\
K››ÙKK›Ù™œÙ]
K‹œ™[[Ý™P[˜[™Ù\Ê
KÝÊ‹˜Y˜[™ÙJ
K‹™^[™
‹››ÙK‹›Ù™œÙ]
JNŠœÙ][™
‹››ÙK‹›Ù™œÙ]
K‹˜Y˜[™ÙJ
J____Y›ÜŠV×KYÎÓS‹œ\™[›ÙNÊS‹››ÙU\OOOLI‰–œ\Ú
Ù[[Y[“‹Y“‹œØÜ›ÛYÜ“‹œØÜ›ÛÜJNÙ›ÜŠ\[ÙˆË™›ØÝ\ÏOH™[˜Ý[Ûˆ‰‰™Ë™›ØÝ\Ê
KÏLÙÏ›[™ÝÙÊÊÊ^Ý˜\ˆOVÙ×NÖK™[[Y[œØÜ›ÛYVK›YK™[[Y[œØÜ›ÛÜVKÜ_V[HHQKÝOQO[[Yš[˜[^Ú[‹œXK‹•[Ÿ_]˜Ý\œ™[YKOLŸ_Y[˜Ý[Ûˆ›J
^ÚYŠOOOLŠ^ÝOLÝ˜\ˆU›‹OQšKJK™›YÜÉŽÍÌŠHOOLÚYŠ
KœÝX™YQ›YÜÉŽÍÌŠHOOLŠ^Û^‹•‹•[[Ý˜\ˆOQ‹œÑ‹œLŽÝ˜\ˆZÚMÝž^ÕÙ
K˜[\›˜]KJ_Yš[˜[^Ú[‹œXK‹•[Ÿ_]OLß_Y[˜Ý[ÛˆÛJ
^ÚYŠOOOMOOOLÊ^ÝOLL

NÝ˜\ˆU›‹OQšKRšKO[ÛNÊKœÝX™YQ›YÜÉŒLMŠHOOL
K™›YÜÉŒLMŠHOOLÝOMNŠOLšOU›[[Jœ[™[™Ó[™\ÊJNÝ˜\ˆ]œ[™[™Ó[™\ÎÚYŠOOL	‰Š[[[
KœŠŠKOYKœÝ]S›ÙKYI‰\[ÙˆYK›ÛÛÛ[Z]šX™\”›ÛÝOH™[˜Ý[ÛˆŠ]ž^ÞYK›ÛÛÛ[Z]šX™\”›ÛÝ
ØKK›ÚY
K˜Ý\œ™[™›YÜÉŒLŽ
OOOLLŽ
_XØ]ÚßZYŠHOO[[
^ÙO^‹•Q‹œ‹œL‹‹•[[Ýž^Ù›ÜŠ˜\ˆO]›Û”™XÛÝ™\˜X›Q\œ›Ü‹OLÛOK›[™ÝÛJÊÊ^Ý˜\ˆÏXVÛWNÝJË˜[YKØÛÛ\Û™[ÝXÚÎ™ËœÝXÚßJ__Yš[˜[^Þ‹•YK‹œ[_JšIŒÊHOOL	‰”›

K™J
K]œ[™[™Ó[™\Ë
‰NML
HOOL	‰Š	ŠHOOLÝOOYOÙ\ÊÊÎŠ\ÏLO]
N™\ÏLœÊ
__Y[˜Ý[ÛˆJJ^ÊœÛÛYØXÚS[™\ÉYJOOOL	‰ŠO]œÛÛYØXÚKHO[[	‰ŠœÛÛYØXÚO[[˜JJJJ_Y[˜Ý[Ûˆ›

^Ü™]\›ˆ›J
K›J
KÛJ
K[J
_Y[˜Ý[Ûˆ[J
^ÚYŠHOOMJ\™]\›ˆLNÝ˜\ˆU›‹OYNÙOLÝ˜\ˆ^œŠšJKO^‹•Q‹œÝž^Ñ‹œLÌ›ÌÌŽ›‹‹•[[ZKO[[Ý˜\ˆOU›‹ORšNÚYŠOLšOU›[[šOL
	ŠHOOL
]›ÝÈ\œ›ÜŠÊÌÌJJNÝ˜\ˆÏZÚYŠMJK˜Ý\œ™[
K[JKK˜Ý\œ™[KŠKYËœÊLJKYI‰\[ÙˆYK›Û”ÜÝÛÛ[Z]šX™\”›ÛÝOH™[˜Ý[ÛˆŠ]ž^ÞYK›Û”ÜÝÛÛ[Z]šX™\”›ÛÝ
ØKJ_XØ]Úß\™]\›ˆLYš[˜[^Ñ‹œ[‹•XKJJ__Y[˜Ý[Ûˆ›JKŠ^ÙOPÙJ‹JKOTÊœÝ]S›ÙKKŠKQ[ŠKŠKOO[[	‰Š˜JŠK™J
J_Y[˜Ý[ÛˆÝ
KŠ^ÚYŠYÏOOLÊZ›JŠNÙ[ÙH›ÜŠÙHOO[[Ê^ÚYŠKYÏOOLÊ^Ú›JKŠNØœ™XZßY[ÙHYŠKYÏOOLJ^Ý˜\ˆOYKœÝ]S›ÙNÚYŠ\[ÙˆK\K™Ù]\š]™YÝ]Qœ›ÛQ\œ›ÜOH™[˜Ý[ÛˆŸ\[ÙˆK˜ÛÛ\Û™[YØ]ÚOH™[˜Ý[Ûˆ‰‰Š[OO[[U[‹š\ÊJJJ^ÝPÙJ‹
KPÙ
ŠKOQ[ŠK‹ŠKHOO[[	‰ŠÙ
‹KK
K˜JKŠK™JJJNØœ™XZß_YOYKœ™]\›Ÿ_Y[˜Ý[ÛˆÝJKŠ^Ý˜\ˆO]œ[™ÐØXÚNÚYŠOOO[[
^ØO]œ[™ÐØXÚO[™]È^Ý˜\ˆ[™]ÈÙ]ØKœÙ]
K
_Y[ÙHXK™Ù]
JKOO]›ÚY	‰Š[™]ÈÙ]KœÙ]
K
JNÛš\ÊŠ_
OHL˜Y
ŠKX]‹˜š[™
[KŠKK[Š
J_Y[˜Ý[Ûˆ]ŠKŠ^Ý˜\ˆO]œ[™ÐØXÚNØHOO[[	‰˜K™[]JJKœ[™ÙY[™\ß]œÝ\Ü[™Y[™\É›‹Ø\›S[™\É_›‹OO]	‰Š	›ŠOOO[‰‰ŠÝOOMÝOOLÉ‰Š	ŒŽLMMŒ
OOO]	‰ŒÌ–J
KXÝOÊ	ŒŠOOOL	‰•ÚJ
N›Ý_[‹ZOOO]	‰ŠZOL
JK™J
_Y[˜Ý[Ûˆ[JJ^ÙOOOL	‰ŠOTÙŠ
JK^šJJKOO[[	‰Š˜JJK™J
J_Y[˜Ý[ÛˆÝŠ
^Ý˜\ˆO]›Y[[Ú^™YÝ]KLÙHOO[[	‰ŠYKœ™]žS[™JK[JŠ_Y[˜Ý[ÛˆŠJ^Ý˜\ˆLÜÝÚ]Ú
YÊ^ØØ\ÙHLÎ˜\ˆO]œÝ]S›ÙK]›Y[[Ú^™YÝ]NÛOO[[	‰Š[œ™]žS[™JNØœ™XZÎØØ\ÙHNN˜O]œÝ]S›ÙNØœ™XZÎØØ\ÙHŒŽ˜O]œÝ]S›ÙK—Ü™]žPØXÚNØœ™XZÎÙY˜][›ÝÈ\œ›ÜŠÊÌM
J_XHOO[[	‰˜K™[]JJK[JŠ_Y[˜Ý[ÛˆŠJ^Ü™]\›ˆÜŠJ_]˜\ˆ›[[ZO[[OHLKÛHLKOHLKšOLÙ[˜Ý[Ûˆ™J
^ÝOORZI‰›™^OO[[	‰ŠZOOO[[Ó›RZO]’ZORZK›™^]
KÛHL_
OHL]Š
J_Y[˜Ý[ÛˆœÊJ^ÚYŠ]I‰“Û
^ÝOHLÙÈ›ÜŠ˜\ˆHLKOS›ØHOO[[Ê^ÚYŠOOL
^Ý˜\ˆXKœ[™[™Ó[™\ÎÚYŠOOL
]˜\ˆOLÙ[Ù^Ý˜\ˆOXKœÝ\Ü[™Y[™\ËÏXKœ[™ÙY[™\ÎÝOJOÌKYÙJŸ
JÌJKLKI[	ŸŠIŸ™ÊKO]IŒŒLÌÍOÝIŒŒLÌÍ_NOÝ_ŽŒ]HOOL	‰ŠHLÛJKJJ_Y[ÙHO]OSÊKOOO^ÝNŒK˜Ø[˜Ù[[™[™ÐÛÛ[Z]OO[[K[Y[Ý][™HOOKLJK
IŒÊOOOLJKJ_
HLÛJKJJNØOXK›™^]Ú[JŠNÝOHL__Y[˜Ý[ÛˆÝŠ
^Ó[J
_Y[˜Ý[Ûˆ[J
^ÓÛ^OHLNÝ˜\ˆLÙšHOOL	‰ŠÝŠ
I‰ŠYšJKšOL
NÙ›ÜŠ˜\ˆOVJ
K[[OS›ØHOO[[Ê^Ý˜\ˆXK›™^OQJKJNÝOOOLÊK›™^[[OO[[Ó›[›‹›™^[OO[[	‰ŠZO[ŠJNŠXK
OOL
IŒÊHOOL
I‰ŠÛHL
JKO[[œÊ
_Y[˜Ý[ÛˆJJ^Ù›ÜŠ˜\ˆ]œÝ\Ü[™Y[™\ËO]œ[™ÙY[™\Ë]™^\˜][Û•[Y\ËO]œ[™[™Ó[™\É‹MŒŽLMMŒNÌNÊ^Ý˜\ˆOLÌKYÙJJKÏLOKÏ[ÛWNÔÏOOKLOÊ
É›ŠOOOL
É˜JHOOL
I‰ŠÛWOUL
ËJJN”ÏYI‰Š™^\™Y[™\ßYÊKI_™ßZYŠO^]SÊOOYOÛŽŒ˜Ø[˜Ù[[™[™ÐÛÛ[Z]OO[[[Y[Ý][™HOOKLJKO]˜Ø[˜XÚÓ›ÙKOOLOOYI‰Š]OOLŸ]OONJ_˜Ø[˜Ù[[™[™ÐÛÛ[Z]OO[[
\™]\›ˆHOO[[	‰˜HOO[[	‰”œŠJK˜Ø[˜XÚÓ›ÙO[[˜Ø[˜XÚÔš[Üš]OLÚYŠ
‰ŒÊOOOLJŠJ^ÚYŠO[‰‹[‹OOO]˜Ø[˜XÚÔš[Üš]J\™]\›ˆNÜÝÚ]Ú
HOO[[	‰”œŠJKœŠŠJ^ØØ\ÙHŽ˜Ø\ÙH›^ŽØœ™XZÎØØ\ÙHÌŽ›UœÎØœ™XZÎØØ\ÙHŽÍMMŽ›]™ŽØœ™XZÎÙY˜][›Uœß\™]\›ˆOPÛK˜š[™
[
K]ÜŠ‹JK˜Ø[˜XÚÔš[Üš]OYK˜Ø[˜XÚÓ›ÙO[‹_\™]\›ˆHOO[[	‰˜HOO[[	‰”œŠJK˜Ø[˜XÚÔš[Üš]OL‹˜Ø[˜XÚÓ›ÙO[[ŸY[˜Ý[ÛˆÛJJ^ÚYŠHOOL	‰HOOMJ\™]\›ˆ˜Ø[˜XÚÓ›ÙO[[˜Ø[˜XÚÔš[Üš]OL[Ý˜\ˆ]˜Ø[˜XÚÓ›ÙNÚYŠ›

I‰˜Ø[˜XÚÓ›ÙHOO[Š\™]\›ˆ[Ý˜\ˆO]Ü™]\›ˆOSÊOO^ØNŒ˜Ø[˜Ù[[™[™ÐÛÛ[Z]OO[[[Y[Ý][™HOOKLJKOOOLÛ[ŠÛJKJKJJ
JK˜Ø[˜XÚÓ›ÙHO[[	‰˜Ø[˜XÚÓ›ÙOOO[ÐÛK˜š[™
[
N›[
_Y[˜Ý[ÛˆÛJJ^ÚYŠ›

J\™]\›ˆ[ØÛJKL
_Y[˜Ý[Ûˆ]Š
^ÝŠ[˜Ý[ÛŠ
^Ê	ŠHOOLÝÜŠÙ‹ÝŠN“[J
_J_Y[˜Ý[ÛˆJ
^Ü™]\›ˆšOOOL	‰ŠšOX™Š
JKš_Y[˜Ý[Ûˆ›J
^Ü™]\›ˆO[[\[ÙˆOHœÞ[X›ÛŸ\[ÙˆOH˜›ÛÛX[ˆÛ[\[ÙˆOH™[˜Ý[ÛˆÝœ\ÊˆŠÝ
_Y[˜Ý[Ûˆ›JJ^Ý˜\ˆYK›ÝÛ™\‘ØÝ[Y[˜Ü™X]Q[[Y[
š[œ]ŠNÜ™]\›ˆ‹›˜[YOYK›˜[YK‹˜[YOYK˜[YKšY	‰›‹œÙ]]šX]J™›Ü›H‹šY
KKœ\™[›ÙKš[œÙ\™Y›Ü™J‹JK[™]È›Ü›Q]J
K‹œ\™[›ÙKœ™[[Ý™PÚ[
ŠKY[˜Ý[ÛˆÝŠK‹K
^ÚYŠOOOHœÝX›Z]‰‰›‰‰›‹œÝ]S›ÙOOO[
^Ý˜\ˆOT›J
ØÙW_[
K˜XÝ[ÛŠKOXKœÝX›Z]\ŽÛI‰ŠOJO[VØÙW_[
OÔ›JK™›Ü›PXÝ[ÛŠN›K™Ù]]šX]J™›Ü›PXÝ[ÛˆŠKHOO[[	‰ŠOYKO[[
JNÝ˜\ˆÏ[™]ÈÜÊ˜XÝ[Ûˆ‹˜XÝ[Ûˆ‹[K
NÝœ\Ú
Ù]™[™Ë\Ý[™\œÎ–ÞÚ[œÝ[˜ÙN›[\Ý[™\Ž™[˜Ý[ÛŠ
^ÚYŠK™Y˜][™]™[Y
^ÚYŠšHOOL
^Ý˜\ˆÏ[OÓ›JJN›™]È›Ü›Q]J
NÒÊ‹Ü[™[™ÎˆL]N”ËY]Ù››Y]ÙXÝ[ÛŽ_K[Ê__Y[ÙH\[ÙˆOOH™[˜Ý[Ûˆ‰‰ŠËœ™]™[Y˜][

KÏ[OÓ›JJN›™]È›Ü›Q]J
KÊ‹Ü[™[™ÎˆL]N”ËY]Ù››Y]ÙXÝ[ÛŽ_KKÊJ_KÝ\œ™[\™Ù]›W_J__Y›ÜŠ˜\ˆÝOLÔÝO[Ë›[™ÝÔÝJÊÊ^Ý˜\ˆOX[ÖÔÝWKUKÓÝÙ\Ø\ÙJ
KUVÌKÕ\\Ø\ÙJ
JÕKœÛXÙJJN×ÙJ‹›ÛˆŠÚŠ_WÙJÚ›Û[š[X][Û‘[™ŠKÙJš›Û[š[X][Û’]\˜][ÛˆŠKÙJ›Û[š[X][Û”Ý\ŠKÙJ™›ÛXÚÈ‹›Û‘ÝX›PÛXÚÈŠKÙJ™›ØÝ\Ú[ˆ‹›Û‘›ØÝ\ÈŠKÙJ™›ØÝ\ÛÝ]‹›Û›\ˆŠKÙJÞ›Û•˜[œÚ][Û”[ˆŠKÙJž›Û•˜[œÚ][Û”Ý\ŠKÙJž›Û•˜[œÚ][ÛØ[˜Ù[ŠKÙJ›Û•˜[œÚ][Û‘[™ŠKZJ›Û“[Ý\ÙQ[\ˆ‹È›[Ý\Ù[Ý]‹›[Ý\Ù[Ý™\ˆ—JKZJ›Û“[Ý\ÙSX]™H‹È›[Ý\Ù[Ý]‹›[Ý\Ù[Ý™\ˆ—JKZJ›Û”Ú[\‘[\ˆ‹ÈœÚ[\›Ý]‹œÚ[\›Ý™\ˆ—JKZJ›Û”Ú[\“X]™H‹ÈœÚ[\›Ý]‹œÚ[\›Ý™\ˆ—JK›Š›ÛÚ[™ÙH‹˜Ú[™ÙHÛXÚÈ›ØÝ\Ú[ˆ›ØÝ\ÛÝ][œ]Ù^YÝÛˆÙ^]\Ù[XÝ[Û˜Ú[™ÙH‹œÜ]
ˆŠJK›Š›Û”Ù[XÝ‹™›ØÝ\ÛÝ]ÛÛ^Y[H˜YÙ[™›ØÝ\Ú[ˆÙ^YÝÛˆÙ^]\[Ý\ÙYÝÛˆ[Ý\Ù]\Ù[XÝ[Û˜Ú[™ÙH‹œÜ]
ˆŠJK›Š›Û™Y›Ü™R[œ]‹È˜ÛÛ\ÜÚ][Û™[™‹šÙ^\™\ÜÈ‹^[œ]‹œ\ÝH—JK›Š›ÛÛÛ\ÜÚ][Û‘[™‹˜ÛÛ\ÜÚ][Û™[™›ØÝ\ÛÝ]Ù^YÝÛˆÙ^\™\ÜÈÙ^]\[Ý\ÙYÝÛˆ‹œÜ]
ˆŠJK›Š›ÛÛÛ\ÜÚ][Û”Ý\‹˜ÛÛ\ÜÚ][ÛœÝ\›ØÝ\ÛÝ]Ù^YÝÛˆÙ^\™\ÜÈÙ^]\[Ý\ÙYÝÛˆ‹œÜ]
ˆŠJK›Š›ÛÛÛ\ÜÚ][Û•\]H‹˜ÛÛ\ÜÚ][Û\]H›ØÝ\ÛÝ]Ù^YÝÛˆÙ^\™\ÜÈÙ^]\[Ý\ÙYÝÛˆ‹œÜ]
ˆŠJNÝ˜\ˆ\ÏH˜X›ÜØ[œ^HØ[œ^]›ÝYÚ\˜][Û˜Ú[™ÙH[\YY[˜Üž\Y[™Y\œ›ÜˆØYY]HØYYY]Y]HØYÝ\]\ÙH^H^Z[™È›ÙÜ™\ÜÈ˜]XÚ[™ÙH™\Ú^™HÙYZÙYÙYZÚ[™ÈÝ[YÝ\Ü[™[Y]\]H›Û[YXÚ[™ÙHØZ][™È‹œÜ]
ˆŠK[™]ÈÙ]
˜™Y›Ü™]ÙÙÛHØ[˜Ù[ÛÜÙH[˜[YØYØÜ›ÛØÜ›Û[™ÙÙÛH‹œÜ]
ˆŠK˜ÛÛ˜Ø]
\ÊJNÙ[˜Ý[ÛˆÛJJ^ÙOJI
HOOLÙ›ÜŠ˜\ˆLÛ›[™ÝÛŠÊÊ^Ý˜\ˆO]Û—KXK™]™[ØOXK›\Ý[™\œÎÝžÝ˜\ˆO]›ÚYÚYŠJY›ÜŠ˜\ˆOXK›[™ÝLNÌ[NÛKKJ^Ý˜\ˆÏXVÛWKÏYËš[œÝ[˜ÙKÏYË˜Ý\œ™[\™Ù]ÚYŠÏYË›\Ý[™\‹ÈOO]I‰›š\Ô›ÜYØ][Û”ÝÜY

JXœ™XZÈÝOYË˜Ý\œ™[\™Ù]]ÎÝž^ÝJ
_XØ]Ú

^Ý›

_[˜Ý\œ™[\™Ù][[OTßY[ÙH›ÜŠOLÛOK›[™ÝÛJÊÊ^ÚYŠÏXVÛWKÏYËš[œÝ[˜ÙKÏYË˜Ý\œ™[\™Ù]ÏYË›\Ý[™\‹ÈOO]I‰›š\Ô›ÜYØ][Û”ÝÜY

JXœ™XZÈÝOYË˜Ý\œ™[\™Ù]]ÎÝž^ÝJ
_XØ]Ú

^Ý›

_[˜Ý\œ™[\™Ù][[OTß___Y[˜Ý[ÛˆÝ
J^Ý˜\ˆYVÕ\—NÛOO]›ÚY	‰ŠYVÕ\—O[™]ÈÙ]
NÝ˜\ˆO]
È—×ØX˜›HŽÛ‹š\ÊJ_
›JK‹LJK‹˜Y
JJ_Y[˜Ý[Ûˆ]JKŠ^Ý˜\ˆOLÙI‰Š_M
K›J‹KJ_]˜\ˆ›H—Ü™XXÝ\Ý[š[™ÈŠÓX]œ˜[™ÛJ
KÔÝš[™ÊÍŠKœÛXÙJŠNÙ[˜Ý[ÛˆJ
^ÚYŠ]Þ›J^ÝÞ›OHLY‹™›Ü‘XXÚ
[˜Ý[ÛŠŠ^ÛˆOOHœÙ[XÝ[Û˜Ú[™ÙH‰‰Š‹š\ÊŠ_]J‹LK
K]J‹L
J_JNÝ˜\ˆO]››ÙU\OOONOÝ›ÝÛ™\‘ØÝ[Y[ÙOOO[[VÞ›_
VÞ›OHL]JœÙ[XÝ[Û˜Ú[™ÙH‹LKJJ__Y[˜Ý[Ûˆ›JK‹J^ÜÝÚ]Ú
\
JJ^ØØ\ÙHŽ˜\ˆRŽØœ™XZÎØØ\ÙH›ZÝŽØœ™XZÎÙY˜][›S_[[˜š[™
[K‹
K]›ÚYTŸHOOHÝXÚÝ\‰‰™HOOHÝXÚ[Ý™H‰‰™HOOHÚY[Ÿ
HL
KOÛOO]›ÚYÝ˜Y]™[\Ý[™\ŠK‹ØØ\\™NˆL\ÜÚ]™N›JN˜Y]™[\Ý[™\ŠK‹L
N›OO]›ÚYÝ˜Y]™[\Ý[™\ŠK‹Ü\ÜÚ]™N›JN˜Y]™[\Ý[™\ŠK‹LJ_Y[˜Ý[Ûˆ]JK‹K
^Ý˜\ˆOXNÚYŠ
IŒJOOOL	‰ŠIŒŠOOOL	‰˜HOO[[
]™›ÜŠÎÊ^ÚYŠOOO[[
\™]\›ŽÝ˜\ˆOXKYÎÚYŠOOOLßOOOM
^Ý˜\ˆÏXKœÝ]S›ÙK˜ÛÛZ[™\’[™›ÎÚYŠÏOO[
Xœ™XZÎÚYŠOOOM
Y›ÜŠOXKœ™]\›ŽÛHOO[[Ê^Ý˜\ˆÏ[KYÎÚYŠ
ÏOOLßÏOOM
I‰›KœÝ]S›ÙK˜ÛÛZ[™\’[™›ÏOO[
\™]\›ŽÛO[Kœ™]\›ŸY›ÜŠÙÈOO[[Ê^ÚYŠOXšJÊKOOO[[
\™]\›ŽÚYŠÏ[KYËÏOOM_ÏOOMŸÏOOLŸÏOOLÊ^ØO]O[NØÛÛ[YHYÏYËœ\™[›Ù__XOXKœ™]\›ŸRŠ[˜Ý[ÛŠ
^Ý˜\ˆÏ]K\\ŠŠKV×NÝžÝ˜\ˆ[Z™Ù]

NÚYŠˆOO]›ÚY
^Ý˜\ˆRÜËÝ]ÜÝÚ]Ú

^ØØ\ÙHšÙ^\™\ÜÈŽšYŠÊŠOOOL
Xœ™XZÈØØ\ÙHšÙ^YÝÛˆŽ˜Ø\ÙHšÙ^]\Ž“\žØœ™XZÎØØ\ÙH™›ØÝ\Ú[ˆŽ˜ÝH™›ØÝ\È‹QœŽØœ™XZÎØØ\ÙH™›ØÝ\ÛÝ]Ž˜ÝH˜›\ˆ‹QœŽØœ™XZÎØØ\ÙH˜™Y›Ü™X›\ˆŽ˜Ø\ÙH˜Y\˜›\ˆŽ“QœŽØœ™XZÎØØ\ÙH˜ÛXÚÈŽšYŠ‹˜]ÛOOLŠXœ™XZÈØØ\ÙH˜]^ÛXÚÈŽ˜Ø\ÙH™›ÛXÚÈŽ˜Ø\ÙH›[Ý\ÙYÝÛˆŽ˜Ø\ÙH›[Ý\Ù[[Ý™HŽ˜Ø\ÙH›[Ý\Ù]\Ž˜Ø\ÙH›[Ý\Ù[Ý]Ž˜Ø\ÙH›[Ý\Ù[Ý™\ˆŽ˜Ø\ÙH˜ÛÛ^Y[HŽ“\YŽØœ™XZÎØØ\ÙH™˜YÈŽ˜Ø\ÙH™˜YÙ[™Ž˜Ø\ÙH™˜YÙ[\ˆŽ˜Ø\ÙH™˜YÙ^]Ž˜Ø\ÙH™˜YÛX]™HŽ˜Ø\ÙH™˜YÛÝ™\ˆŽ˜Ø\ÙH™˜YÜÝ\Ž˜Ø\ÙH™›ÜŽ“QŒØœ™XZÎØØ\ÙHÝXÚØ[˜Ù[Ž˜Ø\ÙHÝXÚ[™Ž˜Ø\ÙHÝXÚ[Ý™HŽ˜Ø\ÙHÝXÚÝ\Ž“XÞØœ™XZÎØØ\ÙHÚ˜Ø\ÙHš˜Ø\ÙH“IØœ™XZÎØØ\ÙH“ZØœ™XZÎØØ\ÙHœØÜ›ÛŽ˜Ø\ÙHœØÜ›Û[™Ž“RÌØœ™XZÎØØ\ÙHÚY[Ž“[^Øœ™XZÎØØ\ÙH˜ÛÜHŽ˜Ø\ÙH˜Ý]Ž˜Ø\ÙHœ\ÝHŽ“]Øœ™XZÎØØ\ÙH™ÛÝÚ[\˜Ø\\™HŽ˜Ø\ÙH›ÜÝÚ[\˜Ø\\™HŽ˜Ø\ÙHœÚ[\˜Ø[˜Ù[Ž˜Ø\ÙHœÚ[\™ÝÛˆŽ˜Ø\ÙHœÚ[\›[Ý™HŽ˜Ø\ÙHœÚ[\›Ý]Ž˜Ø\ÙHœÚ[\›Ý™\ˆŽ˜Ø\ÙHœÚ[\\Ž“TŽØœ™XZÎØØ\ÙHÙÙÛHŽ˜Ø\ÙH˜™Y›Ü™]ÙÙÛHŽ“^^]˜\ˆJI
HOOLÝH\	‰ŠOOHœØÜ›ÛŸOOHœØÜ›Û[™ŠKO\ÔˆOO[[ÔŠÈØ\\™HŽ›[”ŽÜV×NÙ›ÜŠ˜\ˆ]ËÚˆOO[[Ê^Ý˜\ˆOZŽÚYŠVKœÝ]S›ÙKOVKYËHOOMI‰–HOOL‰‰–HOOLßOO[[OOO[[
OUJ‹JKHO[[	‰œœ\Ú
\Ê‹K
JJKÝ
Xœ™XZÎÚZ‹œ™]\›ŸL›[™Ý	‰Š[™]ÈŠ‹Ý[‹
Kœ\Ú
Ù]™[”‹\Ý[™\œÎœJJ__ZYŠ
IÊOOOL
^ÝžÚYŠ]OOH›[Ý\Ù[Ý™\ˆŸOOHœÚ[\›Ý™\ˆ‹]OOH›[Ý\Ù[Ý]ŸOOHœÚ[\›Ý]‹‰‰›ˆOOV\‰‰ŠÝ[‹œ™[]Y\™Ù]‹™œ›ÛQ[[Y[
I‰ŠšJÝ
_ÝÝšWJJXœ™XZÈÚYŠ
ŸŠI‰ŠSÚ[™ÝÏOOSÓŠS›ÝÛ™\‘ØÝ[Y[
OÔ‹™Y˜][šY]ß‹œ\™[Ú[™ÝÎÚ[™ÝËÊÝ[‹œ™[]Y\™Ù]‹Ñ[[Y[]ËÝXÝØšJÝ
N›[ÝOO[[	‰ŠÝY
Ý
KXÝYËÝOOPÝOOMI‰œOOLÉ‰œOOMŠI‰ŠÝ[[
JNŠ[[Ý]ÊKˆOOXÝ
J^ÚYŠ\Y‹OH›Û“[Ý\ÙSX]™H‹OH›Û“[Ý\ÙQ[\ˆ‹H›[Ý\ÙH‹
OOHœÚ[\›Ý]ŸOOHœÚ[\›Ý™\ˆŠI‰ŠT‹OH›Û”Ú[\“X]™H‹OH›Û”Ú[\‘[\ˆ‹HœÚ[\ˆŠKÝSO[[ÔŽ”ØJŠKXÝO[[ÔŽ”ØJÝ
K[™]È
KŠÈ›X]™H‹‹‹
K‹\™Ù]PÝ‹œ™[]Y\™Ù]QO[[šJ
OOO]É‰Š[™]È
KŠÈ™[\ˆ‹Ý‹
K\™Ù]Qœ™[]Y\™Ù]PÝO\
KÝVK‰‰˜Ý
YNžÙ›ÜŠS‹OXÝL\ÑÑ]J
JZŠÊÎÙ›ÜŠLOSNÖNÖO]JJJQ
ÊÎÙ›ÜŠÌ‹QÊ\]J
K‹KNÙ›ÜŠÌZŽÊSO]JJKKNÙ›ÜŠÚ‹KNÊ^ÚYŠOOS_HOO[[	‰œOOSK˜[\›˜]JXœ™XZÈNÜ]J
KO]JJ_\[[Y[ÙH[[ÓˆOO[[	‰•[J‹‹LJKÝOO[[	‰ÝOO[[	‰•[JÝÝL
__]žÚYŠ]ÏÔØJÊNÚ[™ÝËT‹››ÙS˜[YI‰”‹››ÙS˜[YKÓÝÙ\Ø\ÙJ
KOOHœÙ[XÝŸOOHš[œ]‰‰”‹\OOOH™š[HŠ]˜\ˆRYŽÙ[ÙHYŠÙŠŠJZYŠ
]S^Ù[Ù^ÝZžÝ˜\ˆP^Y[ÙHT‹››ÙS˜[YKSŸ‹ÓÝÙ\Ø\ÙJ
HOOHš[œ]Ÿ‹\HOOH˜ÚXÚØ›Þ‰‰”‹\HOOHœ˜Y[ÈÝÉ‰šÜŠË™[[Y[\JI‰ŠRYŠNQ^ÚYŠ	‰Š]
ÊJJ^ÉŠ‹
NØœ™XZÈ\	‰œ
‹ÊKOOH™›ØÝ\ÛÝ]‰‰É‰”‹\OOOH›[X™\ˆ‰‰Ë›Y[[Ú^™Y›ÜË˜[YHO[[	‰’Š‹›[X™\ˆ‹‹˜[YJ_\ÝÚ]Ú
]ÏÔØJÊNÚ[™ÝË
^ØØ\ÙH™›ØÝ\Ú[ˆŽŠÙŠ
_˜ÛÛ[Y]X›OOOHYHŠI‰ŠšO\[Ï]Ë˜O[[
NØœ™XZÎØØ\ÙH™›ØÝ\ÛÝ]Ž”˜OY[ÏTšO[[Øœ™XZÎØØ\ÙH›[Ý\ÙYÝÛˆŽ››ÏHLØœ™XZÎØØ\ÙH˜ÛÛ^Y[HŽ˜Ø\ÙH›[Ý\Ù]\Ž˜Ø\ÙH™˜YÙ[™Ž››ÏHLKÚ
‹
NØœ™XZÎØØ\ÙHœÙ[XÝ[Û˜Ú[™ÙHŽšYŠÞ
Xœ™XZÎØØ\ÙHšÙ^YÝÛˆŽ˜Ø\ÙHšÙ^]\Ž›Ú
‹
_]˜\ˆÝÚYŠÜŠ]žÜÝÚ]Ú

^ØØ\ÙH˜ÛÛ\ÜÚ][ÛœÝ\Ž˜\ˆÝH›ÛÛÛ\ÜÚ][Û”Ý\ŽØœ™XZÈØØ\ÙH˜ÛÛ\ÜÚ][Û™[™Ž›ÝH›ÛÛÛ\ÜÚ][Û‘[™ŽØœ™XZÈØØ\ÙH˜ÛÛ\ÜÚ][Û\]HŽ›ÝH›ÛÛÛ\ÜÚ][Û•\]HŽØœ™XZÈ[Ý]›ÚYY[ÙHÚOÑ™ŠŠI‰ŠÝH›ÛÛÛ\ÜÚ][Û‘[™ŠNOOHšÙ^YÝÛˆ‰‰›‹šÙ^PÛÙOOOLŒŽI‰ŠÝH›ÛÛÛ\ÜÚ][Û”Ý\ŠNÛÝ	‰Š™‰‰›‹›ØØ[HOOHšÛÈ‰‰ŠÚ_ÝOOH›ÛÛÛ\ÜÚ][Û”Ý\ÛÝOOH›ÛÛÛ\ÜÚ][Û‘[™‰‰ÚI‰ŠÝZÙŠ
JNŠÛSœH˜[YHš[ˆÛÔÛ‹˜[YN”Û‹^ÛÛ[ÚOHL
JKU[
ËÝ
K›[™Ý	‰ŠÝ[™]ÈŠÝ[‹
Kœ\Ú
Ù]™[›Ý\Ý[™\œÎœJKÝÛÝ™]O\ÝŠÝR™ŠŠKÝOO[[	‰ŠÝ™]O\Ý
JJJK
Ý^Ýž
ŠN˜ž
ŠJI‰ŠÝU[
Ë›Û™Y›Ü™R[œ]ŠKÝ›[™Ý	‰Š[™]ÈŠ›Û™Y›Ü™R[œ]‹˜™Y›Ü™Z[œ]‹[‹
Kœ\Ú
Ù]™[œ\Ý[™\œÎ›ÝJK™]O\Ý
JKÝŠË‹
_SÛJJ_J_Y[˜Ý[Ûˆ\ÊKŠ^Ü™]\›žÚ[œÝ[˜ÙN\Ý[™\Ž™KÝ\œ™[\™Ù]›Ÿ_Y[˜Ý[Ûˆ[
J^Ù›ÜŠ˜\ˆYJÈØ\\™H‹OV×NÝOO[[Ê^Ý˜\ˆ]O[œÝ]S›ÙNÚYŠ[YËOOMI‰›OOL‰‰›OOLßOOO[[
UJŠKO[[	‰˜K[œÚY
\ÊJJKUJJKO[[	‰˜Kœ\Ú
\ÊJJJKYÏOOLÊ\™]\›ˆNÝ]œ™]\›Ÿ\™]\›–×_Y[˜Ý[ÛˆJ
^ÚYŠOO[[
\™]\›ˆ[ÙÈ]œ™]\›ŽÝÚ[J	‰YÈOOMI‰YÈOOLÊNÜ™]\›ˆ[Y[˜Ý[Ûˆ[JK‹K
^Ù›ÜŠ˜\ˆOYK—Ü™XXÝ˜[YKOV×NÛˆOO[[	‰›ˆOOXNÊ^Ý˜\ˆÏ[‹ÏYË˜[\›˜]KÏYËœÝ]S›ÙNÚYŠÏYËYËÈOO[[	‰”ÏOOXJXœ™XZÎÙÈOOMI‰™ÈOOL‰‰™ÈOOLßÏOO[[
Ï]ËÊÏUJ‹JKÈO[[	‰›K[œÚY
\Ê‹ËÊJJN›
ÏUJ‹JKÈO[[	‰›Kœ\Ú
\Ê‹ËÊJJJK[‹œ™]\›Ÿ[K›[™ÝOOL	‰œ\Ú
Ù]™[™K\Ý[™\œÎ›_J_]˜\ˆ]K×—ËÙËK×LQ‘‘‘ÙÎÙ[˜Ý[Ûˆ›J
^Ü™]\›Š\[ÙˆOHœÝš[™ÈÝˆˆŠÝ
Kœ™\XÙJ]‹˜
Kœ™\XÙJ‹ˆŠ_Y[˜Ý[Ûˆ›JJ^Ü™]\›ˆOU›JJK›J
OOOY_Y[˜Ý[Ûˆ›

^ßY[˜Ý[Ûˆ
K‹KJ^ÜÝÚ]Ú
Š^ØØ\ÙH˜Ú[™[ˆŽ\[ÙˆOOHœÝš[™ÈÙOOOH˜›ÙHŸOOOH^\™XH‰‰˜OOOHˆŸZJJNŠ\[ÙˆOOH›[X™\ˆŸ\[ÙˆOOH˜šYÚ[ŠI‰™HOOH˜›ÙH‰‰“ZJˆŠØJNØœ™XZÎØØ\ÙH˜Û\ÜÓ˜[YHŽ’Ê˜Û\ÜÈ‹JNØœ™XZÎØØ\ÙHX’[™^Ž’ÊXš[™^‹JNØœ™XZÎØØ\ÙH™\ˆŽ˜Ø\ÙHœ›ÛHŽ˜Ø\ÙHšY]Ð›ÞŽ˜Ø\ÙHÚYŽ˜Ø\ÙHšZYÚŽ’Ê‹JNØœ™XZÎØØ\ÙHœÝ[HŽ“ŠKJNØœ™XZÎØØ\ÙH™]HŽšYŠHOOH›Øš™XÝŠ^ÒÊ™]H‹JNØœ™XZßXØ\ÙHœÜ˜ÈŽ˜Ø\ÙHš™YˆŽšYŠOOOHˆ‰‰ŠHOOH˜HŸˆOOHš™YˆŠJ^Ýœ™[[Ý™P]šX]JŠNØœ™XZßZYŠOO[[\[ÙˆOOH™[˜Ý[ÛˆŸ\[ÙˆOOHœÞ[X›ÛŸ\[ÙˆOOH˜›ÛÛX[ˆŠ^Ýœ™[[Ý™P]šX]JŠNØœ™XZßXO\\ÊˆŠØJKœÙ]]šX]J‹JNØœ™XZÎØØ\ÙH˜XÝ[ÛˆŽ˜Ø\ÙH™›Ü›PXÝ[ÛˆŽšYŠ\[ÙˆOOH™[˜Ý[ÛˆŠ^ÝœÙ]]šX]J‹š˜]˜\ØÜš\›ÝÈ™]È\œ›ÜŠ	ÐH™XXÝ›Ü›HØ\È[™^XÝYHÝX›Z]YˆYˆ[ÝHØ[Y›Ü›KœÝX›Z]

HX[X[KÛÛœÚY\ˆ\Ú[™È›Ü›Kœ™\]Y\ÝÝX›Z]

H[œÝXYˆYˆ[ÝW	Ü™HžZ[™ÈÈ\ÙH]™[œÝÜ›ÜYØ][ÛŠ
H[ˆHÝX›Z]]™[[™\‹ÛÛœÚY\ˆ[ÛÈØ[[™È]™[œ™]™[Y˜][

K‰ÊHŠNØœ™XZßY[ÙH\[ÙˆOOH™[˜Ý[Ûˆ‰‰ŠOOH™›Ü›PXÝ[ÛˆÊHOOHš[œ]‰‰‘
K›˜[YH‹›˜[YK[
K
K™›Ü›Q[˜Õ\H‹™›Ü›Q[˜Õ\K[
K
K™›Ü›SY]Ù‹™›Ü›SY]Ù[
K
K™›Ü›U\™Ù]‹™›Ü›U\™Ù][
JNŠ
K™[˜Õ\H‹™[˜Õ\K[
K
K›Y]Ù‹›Y]Ù[
K
K\™Ù]‹\™Ù][
JJNÚYŠOO[[\[ÙˆOOHœÞ[X›ÛŸ\[ÙˆOOH˜›ÛÛX[ˆŠ^Ýœ™[[Ý™P]šX]JŠNØœ™XZßXO\\ÊˆŠØJKœÙ]]šX]J‹JNØœ™XZÎØØ\ÙH›ÛÛXÚÈŽ˜HO[[	‰Š›Û˜ÛXÚÏU›
NØœ™XZÎØØ\ÙH›Û”ØÜ›ÛŽ˜HO[[	‰™Ý
œØÜ›Û‹
NØœ™XZÎØØ\ÙH›Û”ØÜ›Û[™Ž˜HO[[	‰™Ý
œØÜ›Û[™‹
NØœ™XZÎØØ\ÙH™[™Ù\›Ý\ÛTÙ][›™\’SŽšYŠHO[[
^ÚYŠ\[ÙˆHOH›Øš™XÝŸJ—×Ú[š[ˆJJ]›ÝÈ\œ›ÜŠÊŒJJNÚYŠXK—×Ú[ˆO[[
^ÚYŠ˜Ú[™[ˆO[[
]›ÝÈ\œ›ÜŠÊŒ
JNÝš[›™\’S[Ÿ_Xœ™XZÎØØ\ÙH›][\HŽ›][\OXI‰\[ÙˆHOH™[˜Ý[Ûˆ‰‰\[ÙˆHOHœÞ[X›ÛŽØœ™XZÎØØ\ÙH›]]YŽ›]]YXI‰\[ÙˆHOH™[˜Ý[Ûˆ‰‰\[ÙˆHOHœÞ[X›ÛŽØœ™XZÎØØ\ÙHœÝ\™\ÜÐÛÛ[Y]X›UØ\›š[™ÈŽ˜Ø\ÙHœÝ\™\ÜÒY˜][Û•Ø\›š[™ÈŽ˜Ø\ÙH™Y˜][˜[YHŽ˜Ø\ÙH™Y˜][ÚXÚÙYŽ˜Ø\ÙHš[›™\’SŽ˜Ø\ÙHœ™YˆŽ˜œ™XZÎØØ\ÙH˜]]Ñ›ØÝ\ÈŽ˜œ™XZÎØØ\ÙHž[šÒ™YˆŽšYŠOO[[\[ÙˆOOH™[˜Ý[ÛˆŸ\[ÙˆOOH˜›ÛÛX[ˆŸ\[ÙˆOOHœÞ[X›ÛŠ^Ýœ™[[Ý™P]šX]Jž[šÎš™YˆŠNØœ™XZß[\\ÊˆŠØJKœÙ]]šX]S”Êš‹ËÝÝÝËÌË›Ü™ËÌNNNKÞ[šÈ‹ž[šÎš™Yˆ‹ŠNØœ™XZÎØØ\ÙH˜ÛÛ[Y]X›HŽ˜Ø\ÙHœÜ[ÚXÚÈŽ˜Ø\ÙH™˜YÙØX›HŽ˜Ø\ÙH˜[YHŽ˜Ø\ÙH˜]]Ô™]™\œÙHŽ˜Ø\ÙH™^\›˜[™\ÛÝ\˜Ù\Ô™\]Z\™YŽ˜Ø\ÙH™›ØÝ\ØX›HŽ˜Ø\ÙHœ™\Ù\™P[HŽ˜HO[[	‰\[ÙˆHOH™[˜Ý[Ûˆ‰‰\[ÙˆHOHœÞ[X›ÛÝœÙ]]šX]J‹ˆŠØJNœ™[[Ý™P]šX]JŠNØœ™XZÎØØ\ÙHš[™\Ž˜Ø\ÙH˜[ÝÑ[ØÜ™Y[ˆŽ˜Ø\ÙH˜\Þ[˜ÈŽ˜Ø\ÙH˜]]Ô^HŽ˜Ø\ÙH˜ÛÛ›ÛÈŽ˜Ø\ÙH™Y˜][Ž˜Ø\ÙH™Y™\ˆŽ˜Ø\ÙH™\ØX›YŽ˜Ø\ÙH™\ØX›TXÝ\™R[”XÝ\™HŽ˜Ø\ÙH™\ØX›T™[[ÝT^X˜XÚÈŽ˜Ø\ÙH™›Ü›S›Õ˜[Y]HŽ˜Ø\ÙHšY[ˆŽ˜Ø\ÙH›ÛÜŽ˜Ø\ÙH››Ó[Ù[HŽ˜Ø\ÙH››Õ˜[Y]HŽ˜Ø\ÙH›Ü[ˆŽ˜Ø\ÙHœ^\Ò[›[™HŽ˜Ø\ÙHœ™XYÛ›HŽ˜Ø\ÙHœ™\]Z\™YŽ˜Ø\ÙHœ™]™\œÙYŽ˜Ø\ÙHœØÛÜYŽ˜Ø\ÙHœÙX[[\ÜÈŽ˜Ø\ÙHš][TØÛÜHŽ˜I‰\[ÙˆHOH™[˜Ý[Ûˆ‰‰\[ÙˆHOHœÞ[X›ÛÝœÙ]]šX]J‹ˆŠNœ™[[Ý™P]šX]JŠNØœ™XZÎØØ\ÙH˜Ø\\™HŽ˜Ø\ÙH™ÝÛ›ØYŽ˜OOOHLÝœÙ]]šX]J‹ˆŠN˜HOOHLI‰˜HO[[	‰\[ÙˆHOH™[˜Ý[Ûˆ‰‰\[ÙˆHOHœÞ[X›ÛÝœÙ]]šX]J‹JNœ™[[Ý™P]šX]JŠNØœ™XZÎØØ\ÙH˜ÛÛÈŽ˜Ø\ÙHœ›ÝÜÈŽ˜Ø\ÙHœÚ^™HŽ˜Ø\ÙHœÜ[ˆŽ˜HO[[	‰\[ÙˆHOH™[˜Ý[Ûˆ‰‰\[ÙˆHOHœÞ[X›Û‰‰ˆZ\Ó˜SŠJI‰ŒOXOÝœÙ]]šX]J‹JNœ™[[Ý™P]šX]JŠNØœ™XZÎØØ\ÙHœ›ÝÔÜ[ˆŽ˜Ø\ÙHœÝ\Ž˜OO[[\[ÙˆOOH™[˜Ý[ÛˆŸ\[ÙˆOOHœÞ[X›ÛŸ\Ó˜SŠJOÝœ™[[Ý™P]šX]JŠNœÙ]]šX]J‹JNØœ™XZÎØØ\ÙHœÜÝ™\ˆŽ™Ý
˜™Y›Ü™]ÙÙÛH‹
KÝ
ÙÙÛH‹
KÜÊœÜÝ™\ˆ‹JNØœ™XZÎØØ\ÙHž[šÐXÝX]HŽŠš‹ËÝÝÝËÌË›Ü™ËÌNNNKÞ[šÈ‹ž[šÎ˜XÝX]H‹JNØœ™XZÎØØ\ÙHž[šÐ\˜Ü›ÛHŽŠš‹ËÝÝÝËÌË›Ü™ËÌNNNKÞ[šÈ‹ž[šÎ˜\˜Ü›ÛH‹JNØœ™XZÎØØ\ÙHž[šÔ›ÛHŽŠš‹ËÝÝÝËÌË›Ü™ËÌNNNKÞ[šÈ‹ž[šÎœ›ÛH‹JNØœ™XZÎØØ\ÙHž[šÔÚÝÈŽŠš‹ËÝÝÝËÌË›Ü™ËÌNNNKÞ[šÈ‹ž[šÎœÚÝÈ‹JNØœ™XZÎØØ\ÙHž[šÕ]HŽŠš‹ËÝÝÝËÌË›Ü™ËÌNNNKÞ[šÈ‹ž[šÎ]H‹JNØœ™XZÎØØ\ÙHž[šÕ\HŽŠš‹ËÝÝÝËÌË›Ü™ËÌNNNKÞ[šÈ‹ž[šÎ\H‹JNØœ™XZÎØØ\ÙHž[˜\ÙHŽŠš‹ËÝÝÝËÌË›Ü™ËÖSÌNNNÛ˜[Y\ÜXÙH‹ž[˜˜\ÙH‹JNØœ™XZÎØØ\ÙHž[[™ÈŽŠš‹ËÝÝÝËÌË›Ü™ËÖSÌNNNÛ˜[Y\ÜXÙH‹ž[›[™È‹JNØœ™XZÎØØ\ÙHž[ÜXÙHŽŠš‹ËÝÝÝËÌË›Ü™ËÖSÌNNNÛ˜[Y\ÜXÙH‹ž[œÜXÙH‹JNØœ™XZÎØØ\ÙHš\ÈŽ‘ÜÊš\È‹JNØœ™XZÎØØ\ÙHš[›™\•^Ž˜Ø\ÙH^ÛÛ[Ž˜œ™XZÎÙY˜][ŠJ‹›[™Ý
_–ÌHOOH›È‰‰›–ÌHOOH“ÈŸ–ÌWHOOH›ˆ‰‰›–ÌWHOOH“ˆŠI‰ŠT™Ù]
Š_‹ÜÊ‹JJ__Y[˜Ý[Ûˆ]JK‹KJ^ÜÝÚ]Ú
Š^ØØ\ÙHœÝ[HŽ“ŠKJNØœ™XZÎØØ\ÙH™[™Ù\›Ý\ÛTÙ][›™\’SŽšYŠHO[[
^ÚYŠ\[ÙˆHOH›Øš™XÝŸJ—×Ú[š[ˆJJ]›ÝÈ\œ›ÜŠÊŒJJNÚYŠXK—×Ú[ˆO[[
^ÚYŠ˜Ú[™[ˆO[[
]›ÝÈ\œ›ÜŠÊŒ
JNÝš[›™\’S[Ÿ_Xœ™XZÎØØ\ÙH˜Ú[™[ˆŽ\[ÙˆOOHœÝš[™ÈÓZJJNŠ\[ÙˆOOH›[X™\ˆŸ\[ÙˆOOH˜šYÚ[ŠI‰“ZJˆŠØJNØœ™XZÎØØ\ÙH›Û”ØÜ›ÛŽ˜HO[[	‰™Ý
œØÜ›Û‹
NØœ™XZÎØØ\ÙH›Û”ØÜ›Û[™Ž˜HO[[	‰™Ý
œØÜ›Û[™‹
NØœ™XZÎØØ\ÙH›ÛÛXÚÈŽ˜HO[[	‰Š›Û˜ÛXÚÏU›
NØœ™XZÎØØ\ÙHœÝ\™\ÜÐÛÛ[Y]X›UØ\›š[™ÈŽ˜Ø\ÙHœÝ\™\ÜÒY˜][Û•Ø\›š[™ÈŽ˜Ø\ÙHš[›™\’SŽ˜Ø\ÙHœ™YˆŽ˜œ™XZÎØØ\ÙHš[›™\•^Ž˜Ø\ÙH^ÛÛ[Ž˜œ™XZÎÙY˜][šYŠQ‹š\ÓÝÛ”›Ü\JŠJ]žÚYŠ–ÌOOOH›È‰‰›–ÌWOOOH›ˆ‰‰Š[‹™[™ÕÚ]
Ø\\™HŠKO[‹œÛXÙJ‹Û‹›[™ÝMÎ›ÚY
KO]ØÙW_[O]HO[[ÝVÛ—N›[\[ÙˆOOH™[˜Ý[Ûˆ‰‰œ™[[Ý™Q]™[\Ý[™\ŠKK
K\[ÙˆOOH™[˜Ý[ÛˆŠJ^Ý\[ÙˆHOH™[˜Ý[Ûˆ‰‰HOO[[	‰Šˆ[ˆÝÛ—O[[š\Ð]šX]JŠI‰œ™[[Ý™P]šX]JŠJK˜Y]™[\Ý[™\ŠKK
NØœ™XZÈ[ˆ[ˆÝÛ—OXN˜OOOHLÝœÙ]]šX]J‹ˆŠN‘ÜÊ‹J___Y[˜Ý[ÛˆYJKŠ^ÜÝÚ]Ú
J^ØØ\ÙH™]ˆŽ˜Ø\ÙHœÜ[ˆŽ˜Ø\ÙHœÝ™ÈŽ˜Ø\ÙHœ]Ž˜Ø\ÙH˜HŽ˜Ø\ÙH™ÈŽ˜Ø\ÙHœŽ˜Ø\ÙH›HŽ˜œ™XZÎØØ\ÙHš[YÈŽ™Ý
™\œ›Üˆ‹
KÝ
›ØY‹
NÝ˜\ˆOHLKHLKNÙ›ÜŠH[ˆŠZYŠ‹š\ÓÝÛ”›Ü\JJJ^Ý˜\ˆO[–ÝWNÚYŠHO[[
\ÝÚ]Ú
J^ØØ\ÙHœÜ˜ÈŽ˜OHLØœ™XZÎØØ\ÙHœÜ˜ÔÙ]Ž›HLØœ™XZÎØØ\ÙH˜Ú[™[ˆŽ˜Ø\ÙH™[™Ù\›Ý\ÛTÙ][›™\’SŽ›ÝÈ\œ›ÜŠÊLÍËJJNÙY˜][‘
KKK‹[
__[	‰‘
KœÜ˜ÔÙ]‹‹œÜ˜ÔÙ]‹[
KI‰‘
KœÜ˜È‹‹œÜ˜Ë‹[
NÜ™]\›ŽØØ\ÙHš[œ]Ž™Ý
š[˜[Y‹
NÝ˜\ˆÏ]O[O[[[Ï[[Ï[[Ù›ÜŠH[ˆŠZYŠ‹š\ÓÝÛ”›Ü\JJJ^Ý˜\ˆ[–ØWNÚYŠO[[
\ÝÚ]Ú
J^ØØ\ÙH›˜[YHŽ›SØœ™XZÎØØ\ÙH\HŽ›OSØœ™XZÎØØ\ÙH˜ÚXÚÙYŽ”ÏSØœ™XZÎØØ\ÙH™Y˜][ÚXÚÙYŽÏSØœ™XZÎØØ\ÙH˜[YHŽOSØœ™XZÎØØ\ÙH™Y˜][˜[YHŽ™ÏSØœ™XZÎØØ\ÙH˜Ú[™[ˆŽ˜Ø\ÙH™[™Ù\›Ý\ÛTÙ][›™\’SŽšYŠO[[
]›ÝÈ\œ›ÜŠÊLÍËJJNØœ™XZÎÙY˜][‘
KK‹[
__UYŠKËËËKLJKÜÊ
NÜ™]\›ŽØØ\ÙHœÙ[XÝŽ™Ý
š[˜[Y‹
KO[O]O[[Ù›ÜŠ[ˆŠZYŠ‹š\ÓÝÛ”›Ü\J
I‰ŠÏ[–ÛKÈO[[
J\ÝÚ]Ú

^ØØ\ÙH˜[YHŽOYÎØœ™XZÎØØ\ÙH™Y˜][˜[YHŽ›OYÎØœ™XZÎØØ\ÙH›][\HŽ˜OYÎÙY˜][‘
KË‹[
_YO]K[K›][\OHHXKHO[[ÑZJHXKKLJN›ˆO[[	‰‘ZJHXK‹L
NÜ™]\›ŽØØ\ÙH^\™XHŽ™Ý
š[˜[Y‹
KO[XO[[Ù›ÜŠH[ˆŠZYŠ‹š\ÓÝÛ”›Ü\JJI‰ŠÏ[–ÛWKÈO[[
J\ÝÚ]Ú
J^ØØ\ÙH˜[YHŽ˜OYÎØœ™XZÎØØ\ÙH™Y˜][˜[YHŽ›YÎØœ™XZÎØØ\ÙH˜Ú[™[ˆŽOYÎØœ™XZÎØØ\ÙH™[™Ù\›Ý\ÛTÙ][›™\’SŽšYŠÈO[[
]›ÝÈ\œ›ÜŠÊLJJNØœ™XZÎÙY˜][‘
KKË‹[
_P™ŠKJKÜÊ
NÜ™]\›ŽØØ\ÙH›Ü[ÛˆŽ™›ÜŠÈ[ˆŠ[‹š\ÓÝÛ”›Ü\JÊI‰ŠO[–Ô×KHO[[
I‰ŠÏOOHœÙ[XÝYÝœÙ[XÝYXI‰\[ÙˆHOH™[˜Ý[Ûˆ‰‰\[ÙˆHOHœÞ[X›ÛŽ‘
KËK‹[
JNÜ™]\›ŽØØ\ÙH™X[ÙÈŽ™Ý
˜™Y›Ü™]ÙÙÛH‹
KÝ
ÙÙÛH‹
KÝ
˜Ø[˜Ù[‹
KÝ
˜ÛÜÙH‹
NØœ™XZÎØØ\ÙHšYœ˜[YHŽ˜Ø\ÙH›Øš™XÝŽ™Ý
›ØY‹
NØœ™XZÎØØ\ÙHšY[ÈŽ˜Ø\ÙH˜]Y[ÈŽ™›ÜŠOLØO\Ë›[™ÝØJÊÊYÝ
\ÖØWK
NØœ™XZÎØØ\ÙHš[XYÙHŽ™Ý
™\œ›Üˆ‹
KÝ
›ØY‹
NØœ™XZÎØØ\ÙH™]Z[ÈŽ™Ý
ÙÙÛH‹
NØœ™XZÎØØ\ÙH™[X™YŽ˜Ø\ÙHœÛÝ\˜ÙHŽ˜Ø\ÙH›[šÈŽ™Ý
™\œ›Üˆ‹
KÝ
›ØY‹
NØØ\ÙH˜\™XHŽ˜Ø\ÙH˜˜\ÙHŽ˜Ø\ÙH˜œˆŽ˜Ø\ÙH˜ÛÛŽ˜Ø\ÙHšˆŽ˜Ø\ÙHšÙ^YÙ[ˆŽ˜Ø\ÙH›Y]HŽ˜Ø\ÙHœ\˜[HŽ˜Ø\ÙH˜XÚÈŽ˜Ø\ÙHØœˆŽ˜Ø\ÙH›Y[Z][HŽ™›ÜŠÈ[ˆŠZYŠ‹š\ÓÝÛ”›Ü\JÊI‰ŠO[–Ý×KHO[[
J\ÝÚ]Ú
Ê^ØØ\ÙH˜Ú[™[ˆŽ˜Ø\ÙH™[™Ù\›Ý\ÛTÙ][›™\’SŽ›ÝÈ\œ›ÜŠÊLÍËJJNÙY˜][‘
KËK‹[
_\™]\›ŽÙY˜][šYŠÜŠJJ^Ù›ÜŠ[ˆŠ[‹š\ÓÝÛ”›Ü\J
I‰ŠO[–ÓKHOO]›ÚY	‰“]JKK‹›ÚY
JNÜ™]\›Ÿ_Y›ÜŠÈ[ˆŠ[‹š\ÓÝÛ”›Ü\JÊI‰ŠO[–Ù×KHO[[	‰‘
KËK‹[
J_Y[˜Ý[Ûˆ]ŠK‹J^ÜÝÚ]Ú
J^ØØ\ÙH™]ˆŽ˜Ø\ÙHœÜ[ˆŽ˜Ø\ÙHœÝ™ÈŽ˜Ø\ÙHœ]Ž˜Ø\ÙH˜HŽ˜Ø\ÙH™ÈŽ˜Ø\ÙHœŽ˜Ø\ÙH›HŽ˜œ™XZÎØØ\ÙHš[œ]Ž˜\ˆ[[O[[O[[Ï[[Ï[[Ï[[[[Ù›ÜŠˆ[ˆŠ^Ý˜\ˆ[–Ó—NÚYŠ‹š\ÓÝÛ”›Ü\JŠI‰–O[[
\ÝÚ]Ú
Š^ØØ\ÙH˜ÚXÚÙYŽ˜œ™XZÎØØ\ÙH˜[YHŽ˜œ™XZÎØØ\ÙH™Y˜][˜[YHŽ”ÏVÙY˜][˜Kš\ÓÝÛ”›Ü\JŠ_
K‹[K
__Y›ÜŠ˜\ˆˆ[ˆJ^Ý˜\ˆXVÔ—NÚYŠ[–Ô—KKš\ÓÝÛ”›Ü\JŠI‰ŠˆO[[O[[
J\ÝÚ]Ú
Š^ØØ\ÙH\HŽOSŽØœ™XZÎØØ\ÙH›˜[YHŽ›SŽØœ™XZÎØØ\ÙH˜ÚXÚÙYŽÏSŽØœ™XZÎØØ\ÙH™Y˜][ÚXÚÙYŽ“SŽØœ™XZÎØØ\ÙH˜[YHŽ›OSŽØœ™XZÎØØ\ÙH™Y˜][˜[YHŽ™ÏSŽØœ™XZÎØØ\ÙH˜Ú[™[ˆŽ˜Ø\ÙH™[™Ù\›Ý\ÛTÙ][›™\’SŽšYŠˆO[[
]›ÝÈ\œ›ÜŠÊLÍËJJNØœ™XZÎÙY˜][“ˆOOV	‰‘
K‹‹K
__QÜŠKËËËK
NÜ™]\›ŽØØ\ÙHœÙ[XÝŽ“[OYÏT[[Ù›ÜŠH[ˆŠZYŠÏ[–ÝWK‹š\ÓÝÛ”›Ü\JJI‰”ÈO[[
\ÝÚ]Ú
J^ØØ\ÙH˜[YHŽ˜œ™XZÎØØ\ÙH›][\HŽ“TÎÙY˜][˜Kš\ÓÝÛ”›Ü\JJ_
KK[KÊ_Y›ÜŠ[ˆJZYŠOXVÛKÏ[–ÛKKš\ÓÝÛ”›Ü\J
I‰ŠHO[[ÈO[[
J\ÝÚ]Ú

^ØØ\ÙH˜[YHŽ”]NØœ™XZÎØØ\ÙH™Y˜][˜[YHŽ™Ï]NØœ™XZÎØØ\ÙH›][\HŽ›O]NÙY˜][HOOTÉ‰‘
KKKÊ_YOYË[KOS‹ˆO[[ÑZJH[‹‹LJNˆHXHOHH[‰‰ŠHO[[ÑZJH[‹KL
N‘ZJH[‹Ö×Nˆˆ‹LJJNÜ™]\›ŽØØ\ÙH^\™XHŽ“T[[Ù›ÜŠÈ[ˆŠZYŠ[–Ù×K‹š\ÓÝÛ”›Ü\JÊI‰›O[[	‰ˆXKš\ÓÝÛ”›Ü\JÊJ\ÝÚ]Ú
Ê^ØØ\ÙH˜[YHŽ˜œ™XZÎØØ\ÙH˜Ú[™[ˆŽ˜œ™XZÎÙY˜][‘
KË[K
_Y›ÜŠH[ˆJZYŠXVÛWKO[–ÛWKKš\ÓÝÛ”›Ü\JJI‰ŠO[[HO[[
J\ÝÚ]Ú
J^ØØ\ÙH˜[YHŽ”[Øœ™XZÎØØ\ÙH™Y˜][˜[YHŽ“[Øœ™XZÎØØ\ÙH˜Ú[™[ˆŽ˜œ™XZÎØØ\ÙH™[™Ù\›Ý\ÛTÙ][›™\’SŽšYŠO[[
]›ÝÈ\œ›ÜŠÊLJJNØœ™XZÎÙY˜][›OO]I‰‘
KKKJ_U™Š‹ŠNÜ™]\›ŽØØ\ÙH›Ü[ÛˆŽ™›ÜŠ˜\ˆÝ[ˆŠT[–ØÝK‹š\ÓÝÛ”›Ü\JÝ
I‰”ˆO[[	‰ˆXKš\ÓÝÛ”›Ü\JÝ
I‰ŠÝOOHœÙ[XÝYÝœÙ[XÝYHLN‘
KÝ[KŠJNÙ›ÜŠÈ[ˆJTXVÔ×K[–Ô×KKš\ÓÝÛ”›Ü\JÊI‰”ˆOOS‰‰ŠˆO[[ˆO[[
I‰ŠÏOOHœÙ[XÝYÝœÙ[XÝYT‰‰\[ÙˆˆOH™[˜Ý[Ûˆ‰‰\[ÙˆˆOHœÞ[X›ÛŽ‘
KË‹KŠJNÜ™]\›ŽØØ\ÙHš[YÈŽ˜Ø\ÙH›[šÈŽ˜Ø\ÙH˜\™XHŽ˜Ø\ÙH˜˜\ÙHŽ˜Ø\ÙH˜œˆŽ˜Ø\ÙH˜ÛÛŽ˜Ø\ÙH™[X™YŽ˜Ø\ÙHšˆŽ˜Ø\ÙHšÙ^YÙ[ˆŽ˜Ø\ÙH›Y]HŽ˜Ø\ÙHœ\˜[HŽ˜Ø\ÙHœÛÝ\˜ÙHŽ˜Ø\ÙH˜XÚÈŽ˜Ø\ÙHØœˆŽ˜Ø\ÙH›Y[Z][HŽ™›ÜŠ˜\ˆ[ˆŠT[–ÜK‹š\ÓÝÛ”›Ü\J
I‰”ˆO[[	‰ˆXKš\ÓÝÛ”›Ü\J
I‰‘
K[KŠNÙ›ÜŠÈ[ˆJZYŠXVÝ×K[–Ý×KKš\ÓÝÛ”›Ü\JÊI‰”ˆOOS‰‰ŠˆO[[ˆO[[
J\ÝÚ]Ú
Ê^ØØ\ÙH˜Ú[™[ˆŽ˜Ø\ÙH™[™Ù\›Ý\ÛTÙ][›™\’SŽšYŠˆO[[
]›ÝÈ\œ›ÜŠÊLÍËJJNØœ™XZÎÙY˜][‘
KË‹KŠ_\™]\›ŽÙY˜][šYŠÜŠJJ^Ù›ÜŠ˜\ˆÝ[ˆŠT[–ÐÝK‹š\ÓÝÛ”›Ü\JÝ
I‰”ˆOO]›ÚY	‰ˆXKš\ÓÝÛ”›Ü\JÝ
I‰“]JKÝ›ÚYKŠNÙ›ÜŠ[ˆJTXVÓK[–ÓKXKš\ÓÝÛ”›Ü\J
_OOSŸOO]›ÚY	‰“OO]›ÚY]JK‹KŠNÜ™]\›Ÿ_Y›ÜŠ˜\ˆH[ˆŠT[–ÓWK‹š\ÓÝÛ”›Ü\JJI‰”ˆO[[	‰ˆXKš\ÓÝÛ”›Ü\JJI‰‘
KK[KŠNÙ›ÜŠ[ˆJTXVÖK[–ÖKXKš\ÓÝÛ”›Ü\J
_OOSŸO[[	‰“O[[
K‹KŠ_]˜\ˆO[[ÝO[[Ù[˜Ý[Ûˆ›

^Ü™]\›ˆ››ÙU\OOONOÝ›ÝÛ™\‘ØÝ[Y[Y[˜Ý[ÛˆÛJ
^ÜÝÚ]Ú

^ØØ\ÙHš‹ËÝÝÝËÌË›Ü™ËÌŒÜÝ™ÈŽœ™]\›ˆNØØ\ÙHš‹ËÝÝÝËÌË›Ü™ËÌNNNÓX]ÓX]SŽœ™]\›ˆŽÙY˜][œ™]\›ˆ_Y[˜Ý[ÛˆJJ^ÚYŠOOL
\ÝÚ]Ú
J^ØØ\ÙHœÝ™ÈŽœ™]\›ˆNØØ\ÙH›X]Žœ™]\›ˆŽÙY˜][œ™]\›ˆ\™]\›ˆOOLI‰™OOOH™›Ü™ZYÛ“Øš™XÝÌY[˜Ý[ÛˆÝJJ^Ü™]\›ˆOOH^\™XHŸOOH››ÜØÜš\Ÿ\[ÙˆK˜Ú[™[OHœÝš[™ÈŸ\[ÙˆK˜Ú[™[OH›[X™\ˆŸ\[ÙˆK˜Ú[™[OH˜šYÚ[Ÿ\[ÙˆK™[™Ù\›Ý\ÛTÙ][›™\’SOH›Øš™XÝ‰‰™K™[™Ù\›Ý\ÛTÙ][›™\’SOO[[	‰™K™[™Ù\›Ý\ÛTÙ][›™\’S—×Ú[O[[]˜\ˆO[[Ù[˜Ý[ÛˆÝŠ
^Ý˜\ˆ]Ú[™ÝË™]™[Ü™]\›ˆ	‰\OOOHœÜÝ]HÝOOTOÈLNŠO]L
NŠO[[LJ_]˜\ˆÛO]\[ÙˆÙ][Y[Ý]OH™[˜Ý[ÛˆÜÙ][Y[Ý]›ÚY]\[ÙˆÛX\•[Y[Ý]OH™[˜Ý[ÛˆØÛX\•[Y[Ý]›ÚYO]\[Ùˆ›ÛZ\ÙOOH™[˜Ý[ÛˆÔ›ÛZ\ÙN›ÚY]\[Ùˆ]Y]YSZXÜ›Ý\ÚÏOH™[˜Ý[ÛˆÜ]Y]YSZXÜ›Ý\ÚÎ\[ÙˆOHÙ[˜Ý[ÛŠ
^Ü™]\›ˆKœ™\ÛÛ™J[
K[Š
K˜Ø]Ú
Š_N‘ÛNÙ[˜Ý[ÛˆŠ
^ÜÙ][Y[Ý]
[˜Ý[ÛŠ
^Ý›ÝÈJ_Y[˜Ý[ÛˆÛŠ
^Ü™]\›ˆOOHšXYŸY[˜Ý[ÛˆÛJJ^Ý˜\ˆYKOLLÙÞÝ˜\ˆO[‹›™^ÚX›[™ÎÚYŠœ™[[Ý™PÚ[
ŠKI‰K››ÙU\OOON
ZYŠ]K™]KOOH‹ÉŠ^ÚYŠI‰Ž˜J^ÛXNÝ˜\ˆO]›ÝÛ™\‘ØÝ[Y[ÚYŠ‰ŒI‰œÜÊK™ØÝ[Y[[[Y[
K‰Œ‰‰œÜÊK˜›ÙJK‰
Y›ÜŠ[KšXYÜÊŠKO[‹™š\œÝÚ[ÛNÊ^Ý˜\ˆÏ[K›™^ÚX›[™ËÏ[K››ÙS˜[YNÛVØ˜W_ÏOOH”ÐÔ’TŸÏOOH”ÕSHŸÏOOH“S’È‰‰›Kœ™[ÓÝÙ\Ø\ÙJ
OOOHœÝ[\ÚY]Ÿ‹œ™[[Ý™PÚ[
JKOYß_ZYŠOOL
^Ýœ™[[Ý™PÚ[
JKÊJNÜ™]\›Ÿ[K_Y[ÙHOOH‰ŸOOH‰ÈŸOOH‰HÛ
ÊÎ˜O[‹˜Ú\ÛÙP]

KMÙ[ÙHOLÛ]_]Ú[JŠNÙÊJ_Y[˜Ý[ÛˆJ
^Ý˜\ˆO]™š\œÝÚ[Ù›ÜŠI‰™K››ÙU\OOOLL	‰ŠOYK›™^ÚX›[™ÊNÙNÊ^Ý˜\ˆYNÜÝÚ]Ú
OYK›™^ÚX›[™Ë‹››ÙS˜[YJ^ØØ\ÙH’SŽ˜Ø\ÙH’PQŽ˜Ø\ÙH“ÑHŽ“JŠKœŠŠNØÛÛ[YNØØ\ÙH”ÐÔ’TŽ˜Ø\ÙH”ÕSHŽ˜ÛÛ[YNØØ\ÙH“S’ÈŽšYŠ‹œ™[ÓÝÙ\Ø\ÙJ
OOOHœÝ[\ÚY]ŠXÛÛ[Y_]œ™[[Ý™PÚ[
Š__Y[˜Ý[ÛˆÝŠK‹J^Ù›ÜŠÝ››ÙU\OOOLNÊ^Ý˜\ˆ[ŽÚYŠ››ÙS˜[YKÓÝÙ\Ø\ÙJ
HOOYKÓÝÙ\Ø\ÙJ
J^ÚYŠXI‰Š››ÙS˜[YHOOH’S”UŸ\HOOHšY[ˆŠJXœ™XZßY[ÙHYŠJ^ÚYŠ]Ø˜WJ\ÝÚ]Ú
J^ØØ\ÙH›Y]HŽšYŠ]š\Ð]šX]Jš][\›ÜŠJXœ™XZÎÜ™]\›ˆØØ\ÙH›[šÈŽšYŠO]™Ù]]šX]Jœ™[ŠKOOOHœÝ[\ÚY]‰‰š\Ð]šX]J™]K\™XÙY[˜ÙHŠJXœ™XZÎÚYŠHOO[œ™[™Ù]]šX]Jš™YˆŠHOOJš™YO[[š™YOOHˆÛ[›š™YŠ_™Ù]]šX]J˜Ü›ÜÜÛÜšYÚ[ˆŠHOOJ˜Ü›ÜÜÓÜšYÚ[O[[Û[›˜Ü›ÜÜÓÜšYÚ[Š_™Ù]]šX]J]HŠHOOJ]OO[[Û[›]JJXœ™XZÎÜ™]\›ˆØØ\ÙHœÝ[HŽšYŠš\Ð]šX]J™]K\™XÙY[˜ÙHŠJXœ™XZÎÜ™]\›ˆØØ\ÙHœØÜš\ŽšYŠO]™Ù]]šX]JœÜ˜ÈŠK
HOOJœÜ˜ÏO[[Û[›œÜ˜Ê_™Ù]]šX]J\HŠHOOJ\OO[[Û[›\J_™Ù]]šX]J˜Ü›ÜÜÛÜšYÚ[ˆŠHOOJ˜Ü›ÜÜÓÜšYÚ[O[[Û[›˜Ü›ÜÜÓÜšYÚ[ŠJI‰I‰š\Ð]šX]J˜\Þ[˜ÈŠI‰ˆ]š\Ð]šX]Jš][\›ÜŠJXœ™XZÎÜ™]\›ˆÙY˜][œ™]\›ˆ_Y[ÙHYŠOOOHš[œ]‰‰\OOOHšY[ˆŠ^Ý˜\ˆO[›˜[YOO[[Û[ˆˆŠÛ›˜[YNÚYŠ\OOOHšY[ˆ‰‰™Ù]]šX]J›˜[YHŠOOO]J\™]\›ˆY[ÙH™]\›ˆÚYŠQÙJ›™^ÚX›[™ÊKOO[[
Xœ™XZß\™]\›ˆ[Y[˜Ý[ÛˆŠKŠ^ÚYŠOOOHˆŠ\™]\›ˆ[Ù›ÜŠÝ››ÙU\HOOLÎÊZYŠ
››ÙU\HOOL_››ÙS˜[YHOOH’S”UŸ\HOOHšY[ˆŠI‰ˆ[Ÿ
QÙJ›™^ÚX›[™ÊKOO[[
J\™]\›ˆ[Ü™]\›ˆY[˜Ý[ÛˆÝJ
^Ü™]\›ˆ™]OOOH‰HŸ™]OOOH‰È‰‰›ÝÛ™\‘ØÝ[Y[œ™XYTÝ]OOOH˜ÛÛ\]HŸY[˜Ý[Ûˆ]ŠJ^Ý˜\ˆ]›ÝÛ™\‘ØÝ[Y[ÚYŠ™]HOOH‰ÈŸ‹œ™XYTÝ]OOOH˜ÛÛ\]HŠYJ
NÙ[Ù^Ý˜\ˆOY[˜Ý[ÛŠ
^ÙJ
K‹œ™[[Ý™Q]™[\Ý[™\Š‘ÓPÛÛ[ØYY‹J_NÛ‹˜Y]™[\Ý[™\Š‘ÓPÛÛ[ØYY‹JK—Ü™XXÝ™]žOX__Y[˜Ý[ÛˆÙJ
^Ù›ÜŠÝO[[Ý]›™^ÚX›[™Ê^Ý˜\ˆO]››ÙU\NÚYŠOOOL_OOOLÊXœ™XZÎÚYŠOOON
^ÚYŠO]™]KOOOH‰ŸOOOH‰HŸOOOH‰ÈŸOOOH‘ˆHŸOOOH‘ˆŠXœ™XZÎÚYŠOOOH‹ÉŠ\™]\›ˆ[_\™]\›ˆ]˜\ˆO[[Ù[˜Ý[Ûˆ[J
^Ý]œ™]š[Ý\ÔÚX›[™ÎÙ›ÜŠ˜\ˆOLÝÊ^ÚYŠ››ÙU\OOON
^Ý˜\ˆ]™]NÚYŠOOH‰ŸOOH‰HŸOOH‰ÈŠ^ÚYŠOOOL
\™]\›ˆÙKK_Y[ÙHOOH‹É‰‰™JÊß]]œ™]š[Ý\ÔÚX›[™ß\™]\›ˆ[Y[˜Ý[Ûˆ[JKŠ^ÜÝÚ]Ú
OP›
ŠK
^ØØ\ÙHš[ŽšYŠYK™ØÝ[Y[[[Y[]
]›ÝÈ\œ›ÜŠÊLŠJNÜ™]\›ˆØØ\ÙHšXYŽšYŠYKšXY]
]›ÝÈ\œ›ÜŠÊLÊJNÜ™]\›ˆØØ\ÙH˜›ÙHŽšYŠYK˜›ÙK]
]›ÝÈ\œ›ÜŠÊM
JNÜ™]\›ˆÙY˜][›ÝÈ\œ›ÜŠÊLJJ__Y[˜Ý[ÛˆÜÊ
^Ù›ÜŠ˜\ˆO]˜]šX]\ÎÙK›[™ÝÊ]œ™[[Ý™P]šX]S›ÙJVÌJNÕœŠ
_]˜\ˆYO[™]ÈX\O[™]ÈÙ]Ù[˜Ý[ÛˆÛ

^Ü™]\›ˆ\[Ùˆ™Ù]›ÛÝ›ÙOOH™[˜Ý[ÛˆÝ™Ù]›ÛÝ›ÙJ
N››ÙU\OOONOÝ›ÝÛ™\‘ØÝ[Y[]˜\ˆQ‹™Ñ‹™^ÙŽš‹Ž‘]‹“]‹Î‘‹Ý‹NÝ‹“‹Î”‹N“ÝŸNÙ[˜Ý[ÛˆŠ
^Ý˜\ˆ\‹™Š
KOPÛ

NÜ™]\›ˆ_Y[˜Ý[Ûˆ]Š
^Ý˜\ˆOTÚJ
NÙHOO[[	‰™KYÏOOMI‰™K\OOOH™›Ü›HØÙ
JNœ‹œŠ
_]˜\ˆXO]\[ÙˆØÝ[Y[ˆHÛ[™ØÝ[Y[Ù[˜Ý[ÛˆJKŠ^Ý˜\ˆOYXNÚYŠI‰\[ÙˆOOHœÝš[™È‰‰™J^Ý˜\ˆQJJNÛIÛ[šÖÜ™[H‰ÊÝ
ÉÈ—VÚ™YH‰ÊÛ
ÉÈ—IË\[ÙˆOHœÝš[™È‰‰Š
ÏIÖØÜ›ÜÜÛÜšYÚ[H‰ÊÛŠÉÈ—IÊKKš\Ê
_
K˜Y

K^Ü™[Ü›ÜÜÓÜšYÚ[Ž›‹™YŽ™_KKœ]Y\žTÙ[XÝÜŠ
OOO[[	‰ŠOXK˜Ü™X]Q[[Y[
›[šÈŠKYJK›[šÈ‹
K]
JKKšXY˜\[™Ú[
JJJ__Y[˜Ý[Ûˆ]Š
^Ü‹‘

KJ™œË\™Y™]Ú‹[
_Y[˜Ý[ÛˆŠJ^Ü‹ÊJKJœ™XÛÛ›™XÝ‹J_Y[˜Ý[ÛˆÝŠKŠ^Ü‹“
KŠNÝ˜\ˆOYXNÚYŠI‰	‰™J^Ý˜\ˆIÛ[šÖÜ™[Hœ™[ØY—VØ\ÏH‰ÊÑJJJÉÈ—IÎÙOOOHš[XYÙH‰‰›‰‰›‹š[XYÙTÜ˜ÔÙ]Ê
ÏIÖÚ[XYÙ\Ü˜ÜÙ]H‰ÊÑJ‹š[XYÙTÜ˜ÔÙ]
JÉÈ—IË\[Ùˆ‹š[XYÙTÚ^™\ÏOHœÝš[™È‰‰Š
ÏIÖÚ[XYÙ\Ú^™\ÏH‰ÊÑJ‹š[XYÙTÚ^™\ÊJÉÈ—IÊJN›
ÏIÖÚ™YH‰ÊÑJ
JÉÈ—IÎÝ˜\ˆO[ÜÝÚ]Ú
J^ØØ\ÙHœÝ[HŽO[˜J
NØœ™XZÎØØ\ÙHœØÜš\ŽOZXJ
_UYKš\ÊJ_
]ŠÜ™[ˆœ™[ØY‹™YŽ™OOOHš[XYÙH‰‰›‰‰›‹š[XYÙTÜ˜ÔÙ]Ý›ÚY\Î™_KŠKYKœÙ]
K
KKœ]Y\žTÙ[XÝÜŠ
HOO[[OOOHœÝ[H‰‰˜Kœ]Y\žTÙ[XÝÜŠÊJJ_OOOHœØÜš\‰‰˜Kœ]Y\žTÙ[XÝÜŠœÊJJ_
OXK˜Ü™X]Q[[Y[
›[šÈŠKYJK›[šÈ‹
K]
JKKšXY˜\[™Ú[
JJJ__Y[˜Ý[ÛˆÝŠJ^Ü‹›JJNÝ˜\ˆYXNÚYŠ‰‰
^Ý˜\ˆOYI‰\[ÙˆK˜\ÏOHœÝš[™ÈÙK˜\ÎˆœØÜš\‹IÛ[šÖÜ™[H›[Ù[\™[ØY—VØ\ÏH‰ÊÑJJJÉÈ—VÚ™YH‰ÊÑJ
JÉÈ—IËO[ÜÝÚ]Ú
J^ØØ\ÙH˜]Y[ÝÛÜšÛ]Ž˜Ø\ÙHœZ[ÛÜšÛ]Ž˜Ø\ÙHœÙ\šXÙ]ÛÜšÙ\ˆŽ˜Ø\ÙHœÚ\™YÛÜšÙ\ˆŽ˜Ø\ÙHÛÜšÙ\ˆŽ˜Ø\ÙHœØÜš\ŽOZXJ
_ZYŠUYKš\ÊJI‰Š]ŠÜ™[ˆ›[Ù[\™[ØY‹™YŽKJKYKœÙ]
K
K‹œ]Y\žTÙ[XÝÜŠ
OOO[[
J^ÜÝÚ]Ú
J^ØØ\ÙH˜]Y[ÝÛÜšÛ]Ž˜Ø\ÙHœZ[ÛÜšÛ]Ž˜Ø\ÙHœÙ\šXÙ]ÛÜšÙ\ˆŽ˜Ø\ÙHœÚ\™YÛÜšÙ\ˆŽ˜Ø\ÙHÛÜšÙ\ˆŽ˜Ø\ÙHœØÜš\ŽšYŠ‹œ]Y\žTÙ[XÝÜŠœÊJJJ\™]\›ŸXO[‹˜Ü™X]Q[[Y[
›[šÈŠKYJK›[šÈ‹
K]
JK‹šXY˜\[™Ú[
J___Y[˜Ý[ÛˆŠKŠ^Ü‹”ÊKŠNÝ˜\ˆOYXNÚYŠI‰
^Ý˜\ˆUJJKšÚ\ÝX›TÝ[\ËO[˜J
NÙOY_™Y˜][ŽÝ˜\ˆO[™Ù]
JNÚYŠ[J^Ý˜\ˆÏ^ÛØY[™ÎŒ™[ØY›[NÚYŠOXKœ]Y\žTÙ[XÝÜŠÊJJJYË›ØY[™ÏMNÙ[Ù^Ý]ŠÜ™[ˆœÝ[\ÚY]‹™YŽ™]K\™XÙY[˜ÙHŽ™_KŠK
UYK™Ù]
JJI‰•]JŠNÝ˜\ˆÏ[OXK˜Ü™X]Q[[Y[
›[šÈŠNÔ]
ÊKYJË›[šÈ‹
KË—Ü[™]È›ÛZ\ÙJ[˜Ý[ÛŠË
^ÔË›Û›ØY]ËË›Û™\œ›ÜSJKË˜Y]™[\Ý[™\Š›ØY‹[˜Ý[ÛŠ
^ÙË›ØY[™ßL_JKË˜Y]™[\Ý[™\Š™\œ›Üˆ‹[˜Ý[ÛŠ
^ÙË›ØY[™ßLŸJKË›ØY[™ßM
KKJ_[O^Ý\NˆœÝ[\ÚY]‹[œÝ[˜ÙN›KÛÝ[ŒKÝ]N™ßKœÙ]
KJ___Y[˜Ý[ÛˆŠJ^Ü‹–
JNÝ˜\ˆYXNÚYŠ‰‰
^Ý˜\ˆOUJŠKšÚ\ÝX›TØÜš\ËZXJ
KOXK™Ù]

NÝ_
O[‹œ]Y\žTÙ[XÝÜŠœÊ
JK_
]ŠÜÜ˜Î\Þ[˜ÎˆLKJK
OUYK™Ù]

JI‰•JJKO[‹˜Ü™X]Q[[Y[
œØÜš\ŠK]
JKYJK›[šÈ‹
K‹šXY˜\[™Ú[
JJKO^Ý\NˆœØÜš\‹[œÝ[˜ÙNKÛÝ[ŒKÝ]N›[KKœÙ]
JJ__Y[˜Ý[ÛˆÝŠJ^Ü‹“JJNÝ˜\ˆYXNÚYŠ‰‰
^Ý˜\ˆOUJŠKšÚ\ÝX›TØÜš\ËZXJ
KOXK™Ù]

NÝ_
O[‹œ]Y\žTÙ[XÝÜŠœÊ
JK_
]ŠÜÜ˜Î\Þ[˜ÎˆL\Nˆ›[Ù[HŸKJK
OUYK™Ù]

JI‰•JJKO[‹˜Ü™X]Q[[Y[
œØÜš\ŠK]
JKYJK›[šÈ‹
K‹šXY˜\[™Ú[
JJKO^Ý\NˆœØÜš\‹[œÝ[˜ÙNKÛÝ[ŒKÝ]N›[KKœÙ]
JJ__Y[˜Ý[Ûˆ›JK‹J^Ý˜\ˆJI˜Ý\œ™[
O×Û

N›[ÚYŠ[
]›ÝÈ\œ›ÜŠÊŠJNÜÝÚ]Ú

^ØØ\ÙH›Y]HŽ˜Ø\ÙH]HŽœ™]\›ˆ[ØØ\ÙHœÝ[HŽœ™]\›ˆ\[Ùˆ‹œ™XÙY[˜ÙOOHœÝš[™È‰‰\[Ùˆ‹š™YOHœÝš[™ÈÊO[˜J‹š™YŠKUJ
KšÚ\ÝX›TÝ[\ËO[‹™Ù]
JK_
O^Ý\NˆœÝ[H‹[œÝ[˜ÙN›[ÛÝ[ŒÝ]N›[K‹œÙ]
KJJKJNžÝ\Nˆ›ÚY‹[œÝ[˜ÙN›[ÛÝ[ŒÝ]N›[NØØ\ÙH›[šÈŽšYŠ‹œ™[OOHœÝ[\ÚY]‰‰\[Ùˆ‹š™YOHœÝš[™È‰‰\[Ùˆ‹œ™XÙY[˜ÙOOHœÝš[™ÈŠ^Ý[˜J‹š™YŠNÝ˜\ˆOUJ
KšÚ\ÝX›TÝ[\ËO]K™Ù]

NÚYŠ_
[›ÝÛ™\‘ØÝ[Y[O^Ý\NˆœÝ[\ÚY]‹[œÝ[˜ÙN›[ÛÝ[ŒÝ]NžÛØY[™ÎŒ™[ØY›[_KKœÙ]
JK
O[œ]Y\žTÙ[XÝÜŠÊ
JJI‰ˆ]K—Ü	‰ŠKš[œÝ[˜ÙO]KKœÝ]K›ØY[™ÏMJKYKš\Ê
_
^Ü™[ˆœ™[ØY‹\ÎˆœÝ[H‹™YŽ›‹š™Y‹Ü›ÜÜÓÜšYÚ[Ž›‹˜Ü›ÜÜÓÜšYÚ[‹[YÜš]N›‹š[YÜš]KYYXN›‹›YYXK™Y“[™Î›‹š™Y“[™Ë™Y™\œ™\”ÛXÞN›‹œ™Y™\œ™\”ÛXÞ_KYKœÙ]
ŠK_Š‹KœÝ]JJJKI‰˜OOO[[
]›ÝÈ\œ›ÜŠÊLŽˆŠJNÜ™]\›ˆ_ZYŠI‰˜HOO[[
]›ÝÈ\œ›ÜŠÊLŽKˆŠJNÜ™]\›ˆ[ØØ\ÙHœØÜš\Žœ™]\›ˆO[‹˜\Þ[˜Ë[‹œÜ˜Ë\[ÙˆOHœÝš[™È‰‰™I‰\[ÙˆHOH™[˜Ý[Ûˆ‰‰\[ÙˆHOHœÞ[X›ÛÊOZXJŠKUJ
KšÚ\ÝX›TØÜš\ËO[‹™Ù]
JK_
O^Ý\NˆœØÜš\‹[œÝ[˜ÙN›[ÛÝ[ŒÝ]N›[K‹œÙ]
KJJKJNžÝ\Nˆ›ÚY‹[œÝ[˜ÙN›[ÛÝ[ŒÝ]N›[NÙY˜][›ÝÈ\œ›ÜŠÊ
J__Y[˜Ý[Ûˆ˜J
^Ü™]\›‰Ú™YH‰ÊÑJ
JÉÈ‰ßY[˜Ý[ÛˆÊ
^Ü™]\›‰Û[šÖÜ™[HœÝ[\ÚY]—VÉÊÝ
È—HŸY[˜Ý[ÛˆÛJ
^Ü™]\›ˆŠßKÈ™]K\™XÙY[˜ÙHŽœ™XÙY[˜ÙK™XÙY[˜ÙN›[J_Y[˜Ý[ÛˆŠK‹J^Ýœ]Y\žTÙ[XÝÜŠ	Û[šÖÜ™[Hœ™[ØY—VØ\ÏHœÝ[H—VÉÊÙJÈ—HŠOØK›ØY[™ÏLNŠO]˜Ü™X]Q[[Y[
›[šÈŠKKœ™[ØYYKK˜Y]™[\Ý[™\Š›ØY‹[˜Ý[ÛŠ
^Ü™]\›ˆK›ØY[™ßL_JKK˜Y]™[\Ý[™\Š™\œ›Üˆ‹[˜Ý[ÛŠ
^Ü™]\›ˆK›ØY[™ßLŸJKYJK›[šÈ‹ŠK]
JKšXY˜\[™Ú[
JJ_Y[˜Ý[ÛˆXJ
^Ü™]\›‰ÖÜÜ˜ÏH‰ÊÑJ
JÉÈ—IßY[˜Ý[ÛˆœÊ
^Ü™]\›ˆœØÜš\Ø\Þ[˜×HŠÝY[˜Ý[Ûˆ[JKŠ^ÚYŠK˜ÛÝ[
ÊËKš[œÝ[˜ÙOOO[[
\ÝÚ]Ú
K\J^ØØ\ÙHœÝ[HŽ˜\ˆO]œ]Y\žTÙ[XÝÜŠ	ÜÝ[VÙ]KZ™YŸH‰ÊÑJ‹š™YŠJÉÈ—IÊNÚYŠJ\™]\›ˆKš[œÝ[˜ÙOXK]
JKNÝ˜\ˆ]ŠßK‹È™]KZ™YˆŽ›‹š™Y‹™]K\™XÙY[˜ÙHŽ›‹œ™XÙY[˜ÙK™YŽ›[™XÙY[˜ÙN›[JNÜ™]\›ˆOJ›ÝÛ™\‘ØÝ[Y[
K˜Ü™X]Q[[Y[
œÝ[HŠK]
JKYJKœÝ[H‹
K
K‹œ™XÙY[˜ÙK
KKš[œÝ[˜ÙOXNØØ\ÙHœÝ[\ÚY]Ž›[˜J‹š™YŠNÝ˜\ˆO]œ]Y\žTÙ[XÝÜŠÊ
JNÚYŠJ\™]\›ˆKœÝ]K›ØY[™ßMKš[œÝ[˜ÙO]K]
JKNØORÛJŠK
UYK™Ù]

JI‰•]JK
KOJ›ÝÛ™\‘ØÝ[Y[
K˜Ü™X]Q[[Y[
›[šÈŠK]
JNÝ˜\ˆO]NÜ™]\›ˆK—Ü[™]È›ÛZ\ÙJ[˜Ý[ÛŠËÊ^ÛK›Û›ØYYËK›Û™\œ›ÜTßJKYJK›[šÈ‹JKKœÝ]K›ØY[™ßM
K‹œ™XÙY[˜ÙK
KKš[œÝ[˜ÙO]NØØ\ÙHœØÜš\Žœ™]\›ˆOZXJ‹œÜ˜ÊK
]œ]Y\žTÙ[XÝÜŠœÊJJJOÊKš[œÝ[˜ÙO[]

K
NŠO[‹
UYK™Ù]
JJI‰ŠO]ŠßKŠKJK
JK]›ÝÛ™\‘ØÝ[Y[]˜Ü™X]Q[[Y[
œØÜš\ŠK]

KYJ›[šÈ‹JKšXY˜\[™Ú[

KKš[œÝ[˜ÙO[
NØØ\ÙH›ÚYŽœ™]\›ˆ[ÙY˜][›ÝÈ\œ›ÜŠÊËK\JJ_Y[ÙHK\OOOHœÝ[\ÚY]‰‰ŠKœÝ]K›ØY[™É
OOOL	‰ŠOYKš[œÝ[˜ÙKKœÝ]K›ØY[™ßM
K‹œ™XÙY[˜ÙK
JNÜ™]\›ˆKš[œÝ[˜Ù_Y[˜Ý[Ûˆ
KŠ^Ù›ÜŠ˜\ˆO[‹œ]Y\žTÙ[XÝÜ[
	Û[šÖÜ™[HœÝ[\ÚY]—VÙ]K\™XÙY[˜ÙWKÝ[VÙ]K\™XÙY[˜ÙWIÊKXK›[™ÝØVØK›[™ÝLWN›[O[OLÛOK›[™ÝÛJÊÊ^Ý˜\ˆÏXVÛWNÚYŠË™]\Ù]œ™XÙY[˜ÙOOOYJ]OYÎÙ[ÙHYŠHOO[
Xœ™XZß]OÝKœ\™[›ÙKš[œÙ\™Y›Ü™JK›™^ÚX›[™ÊNŠO[‹››ÙU\OOONOÛ‹šXY›‹Kš[œÙ\™Y›Ü™JK™š\œÝÚ[
J_Y[˜Ý[Ûˆ]JJ^Ý˜Ü›ÜÜÓÜšYÚ[O[[	‰Š˜Ü›ÜÜÓÜšYÚ[YK˜Ü›ÜÜÓÜšYÚ[ŠKœ™Y™\œ™\”ÛXÞOO[[	‰Šœ™Y™\œ™\”ÛXÞOYKœ™Y™\œ™\”ÛXÞJK]OO[[	‰Š]OYK]J_Y[˜Ý[ÛˆJJ^Ý˜Ü›ÜÜÓÜšYÚ[O[[	‰Š˜Ü›ÜÜÓÜšYÚ[YK˜Ü›ÜÜÓÜšYÚ[ŠKœ™Y™\œ™\”ÛXÞOO[[	‰Šœ™Y™\œ™\”ÛXÞOYKœ™Y™\œ™\”ÛXÞJKš[YÜš]OO[[	‰Šš[YÜš]OYKš[YÜš]J_]˜\ˆÛ[[Ù[˜Ý[Ûˆ›JKŠ^ÚYŠÛOO[[
^Ý˜\ˆO[™]ÈX\QÛ[™]ÈX\ÛœÙ]
‹J_Y[ÙHQÛO[™Ù]
ŠK_
O[™]ÈX\œÙ]
‹JJNÚYŠKš\Ê
J\™]\›ˆNÙ›ÜŠKœÙ]
[
K[‹™Ù][[Y[ÐžUYÓ˜[YJ
KLÛ‹›[™ÝÛ
ÊÊ^Ý˜\ˆO[–ÛNÚYŠJVØ˜W_VØYW_OOH›[šÈ‰‰K™Ù]]šX]Jœ™[ŠOOOHœÝ[\ÚY]ŠI‰K›˜[Y\ÜXÙUT’HOOHš‹ËÝÝÝËÌË›Ü™ËÌŒÜÝ™ÈŠ^Ý˜\ˆO]K™Ù]]šX]JJ_ˆŽÛO]
ÛNÝ˜\ˆÏXK™Ù]
JNÙÏÙËœ\Ú
JN˜KœÙ]
KÝWJ__\™]\›ˆ_Y[˜Ý[Ûˆ›JKŠ^Ý]›ÝÛ™\‘ØÝ[Y[šXYš[œÙ\™Y›Ü™J‹OOOH]HÝœ]Y\žTÙ[XÝÜŠšXYˆ]HŠN›[
_Y[˜Ý[Ûˆ]ŠKŠ^ÚYŠOOL_Kš][T›ÜO[[
\™]\›ˆLNÜÝÚ]Ú

^ØØ\ÙH›Y]HŽ˜Ø\ÙH]HŽœ™]\›ˆLØØ\ÙHœÝ[HŽšYŠ\[ÙˆKœ™XÙY[˜ÙHOHœÝš[™ÈŸ\[ÙˆKš™YˆOHœÝš[™ÈŸKš™YOOHˆŠXœ™XZÎÜ™]\›ˆLØØ\ÙH›[šÈŽšYŠ\[ÙˆKœ™[OHœÝš[™ÈŸ\[ÙˆKš™YˆOHœÝš[™ÈŸKš™YOOHˆŸK›Û“ØYK›Û‘\œ›ÜŠXœ™XZÎÜ™]\›ˆKœ™[OOHœÝ[\ÚY]ÊYK™\ØX›Y\[ÙˆKœ™XÙY[˜ÙOOHœÝš[™È‰‰O[[
NˆLØØ\ÙHœØÜš\ŽšYŠK˜\Þ[˜É‰\[ÙˆK˜\Þ[˜ÈOH™[˜Ý[Ûˆ‰‰\[ÙˆK˜\Þ[˜ÈOHœÞ[X›Û‰‰ˆYK›Û“ØY	‰ˆYK›Û‘\œ›Ü‰‰™KœÜ˜É‰\[ÙˆKœÜ˜ÏOHœÝš[™ÈŠ\™]\›ˆL\™]\›ˆL_Y[˜Ý[ÛˆÛJ
^Ü™]\›ˆJ\OOOHœÝ[\ÚY]‰‰ŠœÝ]K›ØY[™ÉŒÊOOOL
_]˜\ˆÜÏ[[Ù[˜Ý[ÛˆŠ
^ßY[˜Ý[ÛˆŠKŠ^ÚYŠÜÏOO[[
]›ÝÈ\œ›ÜŠÊÍJJNÝ˜\ˆO[ÜÎÚYŠK\OOOHœÝ[\ÚY]‰‰Š\[Ùˆ‹›YYXHOHœÝš[™ÈŸX]ÚYYXJ‹›YYXJK›X]Ú\ÈOOHLJI‰ŠKœÝ]K›ØY[™É
OOOL
^ÚYŠKš[œÝ[˜ÙOOO[[
^Ý˜\ˆ[˜J‹š™YŠKO]œ]Y\žTÙ[XÝÜŠÊ
JNÚYŠJ^Ý]K—ÜOO[[	‰\[ÙˆOH›Øš™XÝ‰‰\[Ùˆ[OH™[˜Ý[Ûˆ‰‰ŠK˜ÛÝ[
ÊËOR˜š[™
JK[ŠKJJKKœÝ]K›ØY[™ßMKš[œÝ[˜ÙO]K]
JNÜ™]\›Ÿ]O]›ÝÛ™\‘ØÝ[Y[RÛJŠK
UYK™Ù]

JI‰•]J‹
KO]K˜Ü™X]Q[[Y[
›[šÈŠK]
JNÝ˜\ˆO]NÛK—Ü[™]È›ÛZ\ÙJ[˜Ý[ÛŠËÊ^ÛK›Û›ØYYËK›Û™\œ›ÜTßJKYJK›[šÈ‹ŠKKš[œÝ[˜ÙO]_XKœÝ[\ÚY]ÏOO[[	‰ŠKœÝ[\ÚY]Ï[™]ÈX\
KKœÝ[\ÚY]ËœÙ]
K
K
YKœÝ]Kœ™[ØY
I‰ŠKœÝ]K›ØY[™ÉŒÊOOOL	‰ŠK˜ÛÝ[
ÊËOR˜š[™
JK˜Y]™[\Ý[™\Š›ØY‹JK˜Y]™[\Ý[™\Š™\œ›Üˆ‹JJ__Y[˜Ý[ÛˆÝŠ
^ÚYŠÜÏOO[[
]›ÝÈ\œ›ÜŠÊÍJJNÝ˜\ˆ[ÜÎÜ™]\›ˆœÝ[\ÚY]É‰˜ÛÝ[OOL	‰JœÝ[\ÚY]ÊK˜ÛÝ[Ù[˜Ý[ÛŠJ^Ý˜\ˆ\Ù][Y[Ý]
[˜Ý[ÛŠ
^ÚYŠœÝ[\ÚY]É‰JœÝ[\ÚY]ÊK[œÝ\Ü[™
^Ý˜\ˆO][œÝ\Ü[™Ý[œÝ\Ü[™[[J
__K™M
NÜ™]\›ˆ[œÝ\Ü[™YK[˜Ý[ÛŠ
^Ý[œÝ\Ü[™[[ÛX\•[Y[Ý]
Š__N›[Y[˜Ý[Ûˆ

^ÚYŠ\Ë˜ÛÝ[KK\Ë˜ÛÝ[OOL
^ÚYŠ\ËœÝ[\ÚY]ÊPJ\Ë\ËœÝ[\ÚY]ÊNÙ[ÙHYŠ\Ë[œÝ\Ü[™
^Ý˜\ˆ]\Ë[œÝ\Ü[™Ý\Ë[œÝ\Ü[™[[

___]˜\ˆÛ[[Ù[˜Ý[ÛˆJJ^ÝœÝ[\ÚY]Ï[[[œÝ\Ü[™OO[[	‰Š˜ÛÝ[
ÊËÛ[™]ÈX\K™›Ü‘XXÚ
‹
KÛ[[˜Ø[

J_Y[˜Ý[ÛˆŠJ^ÚYŠJKœÝ]K›ØY[™É
J^Ý˜\ˆZÛ™Ù]

NÚYŠŠ]˜\ˆO[‹™Ù]
[
NÙ[Ù^Û[™]ÈX\ÛœÙ]
ŠNÙ›ÜŠ˜\ˆ]œ]Y\žTÙ[XÝÜ[
›[šÖÙ]K\™XÙY[˜ÙWKÝ[VÙ]K\™XÙY[˜ÙWHŠKOLÝO›[™ÝÝJÊÊ^Ý˜\ˆO[ÝWNÊK››ÙS˜[YOOOH“S’ÈŸK™Ù]]šX]J›YYXHŠHOOH››Ý[ŠI‰Š‹œÙ]
K™]\Ù]œ™XÙY[˜ÙKJKO[J_XI‰›‹œÙ]
[J_[YKš[œÝ[˜ÙKO[™Ù]]šX]J™]K\™XÙY[˜ÙHŠKO[‹™Ù]
J_KOOOXI‰›‹œÙ]
[
K‹œÙ]
K
K\Ë˜ÛÝ[
ÊËOR˜š[™
\ÊK˜Y]™[\Ý[™\Š›ØY‹JK˜Y]™[\Ý[™\Š™\œ›Üˆ‹JKOÝKœ\™[›ÙKš[œÙ\™Y›Ü™JK›™^ÚX›[™ÊNŠ]››ÙU\OOONOÝšXYš[œÙ\™Y›Ü™J™š\œÝÚ[
JKKœÝ]K›ØY[™ßM_]˜\ˆ\Ï^É	\[ÙŽ—Ë›ÝšY\Ž›[ÛÛœÝ[Y\Ž›[ØÝ\œ™[˜[YN’‹ØÝ\œ™[˜[YLŽ’‹Ý™XYÛÝ[ŒNÙ[˜Ý[ÛˆÝŠK‹KKKÊ^Ý\ËYÏLK\Ë˜ÛÛZ[™\’[™›Ï]\Ëœ[™ÐØXÚO]\Ë˜Ý\œ™[]\Ëœ[™[™ÐÚ[™[[[\Ë[Y[Ý][™OKLK\Ë˜Ø[˜XÚÓ›ÙO]\Ë›™^]\Ëœ[™[™ÐÛÛ^]\Ë˜ÛÛ^]\Ë˜Ø[˜Ù[[™[™ÐÛÛ[Z][[\Ë˜Ø[˜XÚÔš[Üš]OL\Ë™^\˜][Û•[Y\ÏSœŠLJK\Ë™[[™ÛY[™\Ï]\ËœÚ[Ý\Ü[™ÛÝ[\]\Ë™\œ›Ü”™XÛÝ™\žQ\ØX›Y[™\Ï]\Ë™^\™Y[™\Ï]\ËØ\›S[™\Ï]\Ëœ[™ÙY[™\Ï]\ËœÝ\Ü[™Y[™\Ï]\Ëœ[™[™Ó[™\ÏL\Ë™[[™Û[Y[ÏSœŠ
K\ËšY[•\]\ÏSœŠ[
K\ËšY[YšY\”™Yš^XK\Ë›Û•[˜Ø]YÚ\œ›Ü[\Ë›ÛØ]YÚ\œ›Ü]K\Ë›Û”™XÛÝ™\˜X›Q\œ›Ü[K\ËœÛÛYØXÚO[[\ËœÛÛYØXÚS[™\ÏL\Ë™›Ü›TÝ]OYË\Ëš[˜ÛÛ\]U˜[œÚ][ÛœÏ[™]ÈX\Y[˜Ý[Ûˆ	JK‹KKKËËË
^Ü™]\›ˆ[™]ÈÝŠK‹KËËË
KOLKOOOHL	‰Š_L
KO]™JË[[JK˜Ý\œ™[]KKœÝ]S›ÙO]OYÛÊ
KKœ™YÛÝ[
ÊËœÛÛYØXÚOYKKœ™YÛÝ[
ÊËK›Y[[Ú^™YÝ]O^Ù[[Y[˜K\ÑZY˜]Y›‹ØXÚN™_KÛÊJKY[˜Ý[Ûˆ[J
^Ü™]\›ˆÊUZK
N•Z_Y[˜Ý[Ûˆ
K‹KJ^ÛR[J
KK˜ÛÛ^OO[[ØK˜ÛÛ^[˜Kœ[™[™ÐÛÛ^[OZ›ŠJKKœ^[ØY^Ù[[Y[›ŸKO]OOO]›ÚYÛ[KHOO[[	‰ŠK˜Ø[˜XÚÏ]JKQ[ŠKJKˆOO[[	‰Š™J‹JKØJ‹JJ_Y[˜Ý[Ûˆ\
J^ÚYŠ]›Y[[Ú^™YÝ]KOO[[	‰™ZY˜]YOO[[
^Ý˜\ˆ]œ™]žS[™NÝœ™]žS[™O[ˆOOL	‰›OÛŽ™__Y[˜Ý[ÛˆÝJJ^Ù\
JK
]˜[\›˜]JI‰™\
J_Y[˜Ý[Ûˆœ

^ÚYŠYÏOOLLÊ^Ý˜\ˆO^šJÌL
NÙHOO[[	‰š™JKÌL
KÝJÌL
__]˜\ˆ[HLÙ[˜Ý[ÛˆŠK‹J^Ý˜\ˆ^‹•Þ‹•[[Ý˜\ˆOQ‹œÝž^Ñ‹œL‹JK‹J_Yš[˜[^Ñ‹œ]K‹•[_Y[˜Ý[ÛˆÝŠK‹J^Ý˜\ˆ^‹•Þ‹•[[Ý˜\ˆOQ‹œÝž^Ñ‹œNJK‹J_Yš[˜[^Ñ‹œ]K‹•[_Y[˜Ý[ÛˆJK‹J^ÚYŠ[
^Ý˜\ˆQÝJJNÚYŠOO[[
Q]JKK[ŠK\
JNÙ[ÙHYŠ]ŠK‹JJXKœÝÜ›ÜYØ][ÛŠ
NÙ[ÙHYŠ\
JKI	‰‹LO]‹š[™^ÙŠ
J^Ù›ÜŠÛOO[[Ê^Ý˜\ˆOTÚJ
NÚYŠHOO[[
\ÝÚ]Ú
KYÊ^ØØ\ÙHÎšYŠO]KœÝ]S›ÙKK˜Ý\œ™[›Y[[Ú^™YÝ]Kš\ÑZY˜]Y
^Ý˜\ˆOT[ŠKœ[™[™Ó[™\ÊNÚYŠHOOL
^Ý˜\ˆÏ]NÙ›ÜŠËœ[™[™Ó[™\ßL‹Ë™[[™ÛY[™\ßLŽÛNÊ^Ý˜\ˆÏLOÌKYÙJJNÙË™[[™Û[Y[ÖÌW_TËI_”ßQ™JJK
	ŠOOOL	‰Š[VJ
JÍLœÊ
J__Xœ™XZÎØØ\ÙHLÎ™Ï^šJKŠKÈOO[[	‰š™JËKŠKÛ

KÝJKŠ_ZYŠOQÝJJKOOO[[	‰‘]JKK[ŠKOOO[
Xœ™XZÎÛ]_[OO[[	‰˜KœÝÜ›ÜYØ][ÛŠ
_Y[ÙH]JKK[Š__Y[˜Ý[ÛˆÝJ
^Ü™]\›ˆ\\Š
KJ
_]˜\ˆ[[[Ù[˜Ý[ÛˆJ
^ÚYŠ[[[XšJ
KOO[[
^Ý˜\ˆOY

NÚYŠOOO[[
][[Ù[Ù^Ý˜\ˆYKYÎÚYŠOOLLÊ^ÚYŠZ
JKOO[[
\™]\›ˆÝ[[Y[ÙHYŠOOLÊ^ÚYŠKœÝ]S›ÙK˜Ý\œ™[›Y[[Ú^™YÝ]Kš\ÑZY˜]Y
\™]\›ˆKYÏOOLÏÙKœÝ]S›ÙK˜ÛÛZ[™\’[™›Î›[Ý[[Y[ÙHHOO]	‰Š[[
__\™]\›ˆ[][Y[˜Ý[Ûˆ\

^ÜÝÚ]Ú

^ØØ\ÙH˜™Y›Ü™]ÙÙÛHŽ˜Ø\ÙH˜Ø[˜Ù[Ž˜Ø\ÙH˜ÛXÚÈŽ˜Ø\ÙH˜ÛÜÙHŽ˜Ø\ÙH˜ÛÛ^Y[HŽ˜Ø\ÙH˜ÛÜHŽ˜Ø\ÙH˜Ý]Ž˜Ø\ÙH˜]^ÛXÚÈŽ˜Ø\ÙH™›ÛXÚÈŽ˜Ø\ÙH™˜YÙ[™Ž˜Ø\ÙH™˜YÜÝ\Ž˜Ø\ÙH™›ÜŽ˜Ø\ÙH™›ØÝ\Ú[ˆŽ˜Ø\ÙH™›ØÝ\ÛÝ]Ž˜Ø\ÙHš[œ]Ž˜Ø\ÙHš[˜[YŽ˜Ø\ÙHšÙ^YÝÛˆŽ˜Ø\ÙHšÙ^\™\ÜÈŽ˜Ø\ÙHšÙ^]\Ž˜Ø\ÙH›[Ý\ÙYÝÛˆŽ˜Ø\ÙH›[Ý\Ù]\Ž˜Ø\ÙHœ\ÝHŽ˜Ø\ÙHœ]\ÙHŽ˜Ø\ÙHœ^HŽ˜Ø\ÙHœÚ[\˜Ø[˜Ù[Ž˜Ø\ÙHœÚ[\™ÝÛˆŽ˜Ø\ÙHœÚ[\\Ž˜Ø\ÙHœ˜]XÚ[™ÙHŽ˜Ø\ÙHœ™\Ù]Ž˜Ø\ÙHœ™\Ú^™HŽ˜Ø\ÙHœÙYZÙYŽ˜Ø\ÙHœÝX›Z]Ž˜Ø\ÙHÙÙÛHŽ˜Ø\ÙHÝXÚØ[˜Ù[Ž˜Ø\ÙHÝXÚ[™Ž˜Ø\ÙHÝXÚÝ\Ž˜Ø\ÙH›Û[YXÚ[™ÙHŽ˜Ø\ÙH˜Ú[™ÙHŽ˜Ø\ÙHœÙ[XÝ[Û˜Ú[™ÙHŽ˜Ø\ÙH^[œ]Ž˜Ø\ÙH˜ÛÛ\ÜÚ][ÛœÝ\Ž˜Ø\ÙH˜ÛÛ\ÜÚ][Û™[™Ž˜Ø\ÙH˜ÛÛ\ÜÚ][Û\]HŽ˜Ø\ÙH˜™Y›Ü™X›\ˆŽ˜Ø\ÙH˜Y\˜›\ˆŽ˜Ø\ÙH˜™Y›Ü™Z[œ]Ž˜Ø\ÙH˜›\ˆŽ˜Ø\ÙH™[ØÜ™Y[˜Ú[™ÙHŽ˜Ø\ÙH™›ØÝ\ÈŽ˜Ø\ÙHš\ÚÚ[™ÙHŽ˜Ø\ÙHœÜÝ]HŽ˜Ø\ÙHœÙ[XÝŽ˜Ø\ÙHœÙ[XÝÝ\Žœ™]\›ˆŽØØ\ÙH™˜YÈŽ˜Ø\ÙH™˜YÙ[\ˆŽ˜Ø\ÙH™˜YÙ^]Ž˜Ø\ÙH™˜YÛX]™HŽ˜Ø\ÙH™˜YÛÝ™\ˆŽ˜Ø\ÙH›[Ý\Ù[[Ý™HŽ˜Ø\ÙH›[Ý\Ù[Ý]Ž˜Ø\ÙH›[Ý\Ù[Ý™\ˆŽ˜Ø\ÙHœÚ[\›[Ý™HŽ˜Ø\ÙHœÚ[\›Ý]Ž˜Ø\ÙHœÚ[\›Ý™\ˆŽ˜Ø\ÙHœØÜ›ÛŽ˜Ø\ÙHÝXÚ[Ý™HŽ˜Ø\ÙHÚY[Ž˜Ø\ÙH›[Ý\ÙY[\ˆŽ˜Ø\ÙH›[Ý\Ù[X]™HŽ˜Ø\ÙHœÚ[\™[\ˆŽ˜Ø\ÙHœÚ[\›X]™HŽœ™]\›ˆØØ\ÙH›Y\ÜØYÙHŽœÝÚ]Ú


J^ØØ\ÙHÙŽœ™]\›ˆŽØØ\ÙHŽœ™]\›ˆØØ\ÙHœÎ˜Ø\ÙHÌœ™]\›ˆÌŽØØ\ÙH™Žœ™]\›ˆŽÍMMŽÙY˜][œ™]\›ˆÌŸYY˜][œ™]\›ˆÌŸ_]˜\ˆÝOHLK[[Û[[[[ÜÏ[™]ÈX\œÏ[™]ÈX\ÛV×K]H›[Ý\ÙYÝÛˆ[Ý\Ù]\ÝXÚØ[˜Ù[ÝXÚ[™ÝXÚÝ\]^ÛXÚÈ›ÛXÚÈÚ[\˜Ø[˜Ù[Ú[\™ÝÛˆÚ[\\˜YÙ[™˜YÜÝ\›ÜÛÛ\ÜÚ][Û™[™ÛÛ\ÜÚ][ÛœÝ\Ù^YÝÛˆÙ^\™\ÜÈÙ^]\[œ]^[œ]ÛÜHÝ]\ÝHÛXÚÈÚ[™ÙHÛÛ^Y[H™\Ù]‹œÜ]
ˆŠNÙ[˜Ý[Ûˆ\
J^ÜÝÚ]Ú

^ØØ\ÙH™›ØÝ\Ú[ˆŽ˜Ø\ÙH™›ØÝ\ÛÝ]Ž“[[Øœ™XZÎØØ\ÙH™˜YÙ[\ˆŽ˜Ø\ÙH™˜YÛX]™HŽ‘Û[[Øœ™XZÎØØ\ÙH›[Ý\Ù[Ý™\ˆŽ˜Ø\ÙH›[Ý\Ù[Ý]Ž’[[Øœ™XZÎØØ\ÙHœÚ[\›Ý™\ˆŽ˜Ø\ÙHœÚ[\›Ý]Ž˜ÜË™[]JKœÚ[\’Y
NØœ™XZÎØØ\ÙH™ÛÝÚ[\˜Ø\\™HŽ˜Ø\ÙH›ÜÝÚ[\˜Ø\\™HŽ™œË™[]JKœÚ[\’Y
__Y[˜Ý[ÛˆÊK‹KJ^Ü™]\›ˆOO[[›˜]]™Q]™[OO]OÊ^Ø›ØÚÙYÛŽ™KÛQ]™[˜[YN›‹]™[Þ\Ý[Q›YÜÎ˜K˜]]™Q]™[K\™Ù]ÛÛZ[™\œÎ–Û_KHOO[[	‰ŠOTÚJJKHOO[[	‰›œ
JJK
NŠ™]™[Þ\Ý[Q›YÜßXKO]\™Ù]ÛÛZ[™\œËOO[[	‰™Kš[™^ÙŠ
OOOKLI‰™Kœ\Ú

K
_Y[˜Ý[Ûˆ]ŠK‹K
^ÜÝÚ]Ú
J^ØØ\ÙH™›ØÝ\Ú[ˆŽœ™]\›ˆZÊ‹K‹K
KLØØ\ÙH™˜YÙ[\ˆŽœ™]\›ˆÛZÊÛ‹K‹K
KLØØ\ÙH›[Ý\Ù[Ý™\ˆŽœ™]\›ˆZÊ‹K‹K
KLØØ\ÙHœÚ[\›Ý™\ˆŽ˜\ˆO[œÚ[\’YÜ™]\›ˆÜËœÙ]
KÊÜË™Ù]
J_[K‹K
JKLØØ\ÙH™ÛÝÚ[\˜Ø\\™HŽœ™]\›ˆO[œÚ[\’YœËœÙ]
KÊœË™Ù]
J_[K‹K
JKL\™]\›ˆL_Y[˜Ý[ÛˆÜ

^Ý˜\ˆOXšJ\™Ù]
NÚYŠHOO[[
^Ý˜\ˆY
JNÚYŠˆOO[[
^ÚYŠO[‹YËOOOLLÊ^ÚYŠOZ
ŠKHOO[[
^Ý˜›ØÚÙYÛYKŒ
œš[Üš]K[˜Ý[ÛŠ
^ÚYŠ‹YÏOOLLÊ^Ý˜\ˆOPYJ
NØOSÜŠJNÝ˜\ˆ^šJ‹JNÛOO[[	‰š™J‹JKÝJ‹J__JNÜ™]\›Ÿ_Y[ÙHYŠOOOLÉ‰›‹œÝ]S›ÙK˜Ý\œ™[›Y[[Ú^™YÝ]Kš\ÑZY˜]Y
^Ý˜›ØÚÙYÛ[‹YÏOOLÏÛ‹œÝ]S›ÙK˜ÛÛZ[™\’[™›Î›[Ü™]\›Ÿ__]˜›ØÚÙYÛ[[Y[˜Ý[Ûˆ

^ÚYŠ˜›ØÚÙYÛˆOO[[
\™]\›ˆLNÙ›ÜŠ˜\ˆO]\™Ù]ÛÛZ[™\œÎÌK›[™ÝÊ^Ý˜\ˆQÝJ›˜]]™Q]™[
NÚYŠOO[[
^Û]›˜]]™Q]™[Ý˜\ˆO[™]È‹˜ÛÛœÝXÝÜŠ‹\KŠNÖ\XK‹\™Ù]™\Ü]Ú]™[
JK\[[Y[ÙH™]\›ˆOTÚJŠKHOO[[	‰›œ
JK˜›ØÚÙYÛ[‹LNÙKœÚY

_\™]\›ˆLY[˜Ý[Ûˆ
KŠ^Ö

I‰›‹™[]JJ_Y[˜Ý[ÛˆŠ
^ÚÝOHLKˆOO[[	‰–
ŠI‰Š[[
KÛˆOO[[	‰–
ÛŠI‰ŠÛ[[
KˆOO[[	‰–
ŠI‰Š[[
KÜË™›Ü‘XXÚ

KœË™›Ü‘XXÚ

_Y[˜Ý[Ûˆ
J^Ý˜›ØÚÙYÛOOYI‰Š˜›ØÚÙYÛ[[Ý_
ÝOHLK[œÝX›WÜØÚY[PØ[˜XÚÊK[œÝX›WÓ›Ü›X[š[Üš]KŠJJ_]˜\ˆ›[[Ù[˜Ý[Ûˆœ

^Ö›OO]	‰Š›]K[œÝX›WÜØÚY[PØ[˜XÚÊK[œÝX›WÓ›Ü›X[š[Üš]K[˜Ý[ÛŠ
^Ö›OO]	‰Š›[[
NÙ›ÜŠ˜\ˆOLÙO›[™ÝÙJÏLÊ^Ý˜\ˆ]ÙWKO]ÙJÌWK]ÙJÌ—NÚYŠ\[ÙˆHOH™[˜Ý[ÛˆŠ^ÚYŠJ_ŠOOO[[
XÛÛ[YNØœ™XZß]˜\ˆOTÚJŠNÝHOO[[	‰ŠœÜXÙJKÊKKOLËÊKÜ[™[™ÎˆL]N›Y]Ù›‹›Y]ÙXÝ[ÛŽ˜_KK
J__JJ_Y[˜Ý[ÛˆÊ
^Ù[˜Ý[ÛˆJÊ^Ü™]\›ˆ
Ë
_SˆOO[[	‰”
‹
KÛˆOO[[	‰”
Û‹
KˆOO[[	‰”
‹
KÜË™›Ü‘XXÚ
JKœË™›Ü‘XXÚ
JNÙ›ÜŠ˜\ˆLÛÛ‹›[™ÝÛŠÊÊ^Ý˜\ˆOZÛ–Û—NØK˜›ØÚÙYÛOO]	‰ŠK˜›ØÚÙYÛ[[
_Y›ÜŠÌÛ‹›[™Ý	‰ŠZÛ–ÌK‹˜›ØÚÙYÛOO[[
NÊ\Ü
ŠK‹˜›ØÚÙYÛOO[[	‰šÛ‹œÚY

NÚYŠJ›ÝÛ™\‘ØÝ[Y[
K‰	™XXÝ›Ü›T™\^KˆO[[
Y›ÜŠOLØO‹›[™ÝØJÏLÊ^Ý˜\ˆ[–ØWKO[–ØJÌWKO[ØÙW_[ÚYŠ\[ÙˆOOH™[˜Ý[ÛˆŠ[_œ
ŠNÙ[ÙHYŠJ^Ý˜\ˆÏ[[ÚYŠI‰Kš\Ð]šX]J™›Ü›PXÝ[ÛˆŠJ^ÚYŠ]KO]VØÙW_[
YÏ[K™›Ü›PXÝ[ÛŽÙ[ÙHYŠJ
HOO[[
XÛÛ[Y_Y[ÙHÏ[K˜XÝ[ÛŽÝ\[ÙˆÏOH™[˜Ý[ÛˆÛ–ØJÌWOYÎŠ‹œÜXÙJKÊKKOLÊKœ
Š___Y[˜Ý[Ûˆ]J
^Ý\Ë—Ú[\›˜[›ÛÝ]RÛœ›ÝÝ\Kœ™[™\V]Kœ›ÝÝ\Kœ™[™\Y[˜Ý[ÛŠ
^Ý˜\ˆO]\Ë—Ú[\›˜[›ÛÝÚYŠOOO[[
]›ÝÈ\œ›ÜŠÊJJNÝ˜\ˆYK˜Ý\œ™[OPYJ
NÝ
‹KK[[
_KÛœ›ÝÝ\K[›[Ý[V]Kœ›ÝÝ\K[›[Ý[Y[˜Ý[ÛŠ
^Ý˜\ˆ]\Ë—Ú[\›˜[›ÛÝÚYŠOO[[
^Ý\Ë—Ú[\›˜[›ÛÝ[[Ý˜\ˆO]˜ÛÛZ[™\’[™›ÎÝ
˜Ý\œ™[‹[[[
KÛ

KVÝšWO[[_NÙ[˜Ý[ÛˆÛ

^Ý\Ë—Ú[\›˜[›ÛÝ]RÛœ›ÝÝ\K[œÝX›WÜØÚY[RY˜][ÛY[˜Ý[ÛŠ
^ÚYŠ
^Ý˜\ˆOZ™Š
NÝ^Ø›ØÚÙYÛŽ›[\™Ù]š[Üš]N™_NÙ›ÜŠ˜\ˆLÛÛ‹›[™Ý	‰™HOOL	‰™OÛ–Û—Kœš[Üš]NÛŠÊÊNÚÛ‹œÜXÙJ‹
KOOL	‰œÜ

__NÝ˜\ˆÜ\Ë™\œÚ[ÛŽÚYŠÜOOHŒNKŒKŒŠ]›ÝÈ\œ›ÜŠÊLËÜŒNKŒKŒŠJNÑ‹™š[™ÓS›ÙOY[˜Ý[ÛŠ
^Ý˜\ˆO]—Ü™XXÝ[\›˜[ÎÚYŠOOO]›ÚY
]›ÝÈ\[Ùˆœ™[™\OH™[˜Ý[ÛˆÑ\œ›ÜŠÊN
JNŠSØš™XÝšÙ^\Ê
Kš›Ú[Š‹ŠK\œ›ÜŠÊŽ
JJNÜ™]\›ˆ^
JK]OO[[Ü

N›[]OO[[Û[œÝ]S›ÙKNÝ˜\ˆ^Ø[™U\NŒ™\œÚ[ÛŽˆŒNKŒKŒ‹™[™\™\”XÚØYÙS˜[YNˆœ™XXÝYÛH‹Ý\œ™[\Ü]Ú\”™YŽž‹™XÛÛ˜Ú[\•™\œÚ[ÛŽˆŒNKŒKŒŸNÚYŠ\[Ùˆ×Ô‘PPÕÑU•ÓÓ×ÑÓÐSÒÓÒ××ÏHŠ^Ý˜\ˆ[W×Ô‘PPÕÑU•ÓÓ×ÑÓÐSÒÓÒ××ÎÚYŠT[š\Ñ\ØX›Y	‰”[œÝ\ÜÑšX™\Š]ž^ÙØOT[š[š™XÝ
ŠKYOT[XØ]Úß_\™]\›ˆË˜Ü™X]T›ÛÝY[˜Ý[ÛŠJ^ÚYŠXÊ
J]›ÝÈ\œ›ÜŠÊŽNJJNÝ˜\ˆHLKOHˆ‹Z™OQYOSYÏ[[Ü™]\›ˆHO[[	‰ŠK[œÝX›WÜÝšXÝ[ÙOOOHL	‰ŠHL
KKšY[YšY\”™Yš^OO]›ÚY	‰ŠOYKšY[YšY\”™Yš^
KK›Û•[˜Ø]YÚ\œ›ÜˆOO]›ÚY	‰ŠYK›Û•[˜Ø]YÚ\œ›ÜŠKK›ÛØ]YÚ\œ›ÜˆOO]›ÚY	‰ŠOYK›ÛØ]YÚ\œ›ÜŠKK›Û”™XÛÝ™\˜X›Q\œ›ÜˆOO]›ÚY	‰ŠOYK›Û”™XÛÝ™\˜X›Q\œ›ÜŠKK[œÝX›WÝ˜[œÚ][ÛØ[˜XÚÜÈOO]›ÚY	‰ŠÏYK[œÝX›WÝ˜[œÚ][ÛØ[˜XÚÜÊJKOIJKLK[[‹KKKË[
KÝšWOYK˜Ý\œ™[J
K™]È]JJ_KËšY˜]T›ÛÝY[˜Ý[ÛŠKŠ^ÚYŠXÊ
J]›ÝÈ\œ›ÜŠÊŽNJJNÝ˜\ˆOHLKHˆ‹OZ™OQYÏSYÏ[[Ï[[Ü™]\›ˆˆO[[	‰Š‹[œÝX›WÜÝšXÝ[ÙOOOHL	‰ŠOHL
K‹šY[YšY\”™Yš^OO]›ÚY	‰Š[‹šY[YšY\”™Yš^
K‹›Û•[˜Ø]YÚ\œ›ÜˆOO]›ÚY	‰ŠO[‹›Û•[˜Ø]YÚ\œ›ÜŠK‹›ÛØ]YÚ\œ›ÜˆOO]›ÚY	‰ŠO[‹›ÛØ]YÚ\œ›ÜŠK‹›Û”™XÛÝ™\˜X›Q\œ›ÜˆOO]›ÚY	‰ŠÏ[‹›Û”™XÛÝ™\˜X›Q\œ›ÜŠK‹[œÝX›WÝ˜[œÚ][ÛØ[˜XÚÜÈOO]›ÚY	‰ŠÏ[‹[œÝX›WÝ˜[œÚ][ÛØ[˜XÚÜÊK‹™›Ü›TÝ]HOO]›ÚY	‰ŠÏ[‹™›Ü›TÝ]JJKOIJKLKÏÛ[KKKËËÊKK˜ÛÛ^R[J[
KYK˜Ý\œ™[OPYJ
KOSÜŠJKZ›ŠJK˜Ø[˜XÚÏ[[[Š‹JKXKK˜Ý\œ™[›[™\Ï[‹˜JKŠK™JJKÝšWOYK˜Ý\œ™[J
K™]ÈÛ
J_KË™\œÚ[ÛHŒNKŒKŒ‹ß]˜\ˆÙ[˜Ý[ÛˆLJ
^ÚYŠ
\™]\›ˆK™^ÜÎÞLNÙ[˜Ý[ÛˆJ
^ÚYŠJ\[Ùˆ×Ô‘PPÕÑU•ÓÓ×ÑÓÐSÒÓÒ××ÏˆHŸ\[Ùˆ×Ô‘PPÕÑU•ÓÓ×ÑÓÐSÒÓÒ××Ë˜ÚXÚÑÑHOH™[˜Ý[ÛˆŠJ]ž^××Ô‘PPÕÑU•ÓÓ×ÑÓÐSÒÓÒ××Ë˜ÚXÚÑÑJJ_XØ]Ú
Ê^ØÛÛœÛÛK™\œ›ÜŠÊ__\™]\›ˆJ
KK™^ÜÏ]J
KK™^Üß]˜\ˆŒOYLJ
KÏSÊ
NØÛÛœÝØÏRË˜Ü™X]PÛÛ^
ßJNÙ[˜Ý[ÛˆÊJ^ØÛÛœÝÏRË\ÙT™YŠ[
NÜ™]\›ˆË˜Ý\œ™[OO[[	‰ŠË˜Ý\œ™[ZJ
JKË˜Ý\œ™[XÛÛœÝLO]\[ÙˆÚ[™ÝÏH‹ØÏZLOÒË\ÙS^[Ý]Y™™XÝ’Ë\ÙQY™™XÝÜRË˜Ü™X]PÛÛ^
[
NÙ[˜Ý[ÛˆXÊKÊ^ÚKš[™^ÙŠÊOOOKLI‰šKœ\Ú
Ê_Y[˜Ý[ÛˆÜŠKÊ^ØÛÛœÝZKš[™^ÙŠÊNÜ‹LI‰šKœÜXÙJ‹J_XÛÛœÝYOJKËŠOOœœÏÜÎœOÚNœŽÛ]J
OOžßNØÛÛœÝ^ßKOZOO‹×‹OÊÎ—
ÊÎ——
ÊOß—
ÊIÝK\Ý
JKÞOZOO\[ÙˆOOH›Øš™XÝ‰‰šHOO[[^OZOO‹×Œ×‹—×JÉÝK\Ý
JNÙ[˜Ý[Ûˆ^JJ^Û]ÎÜ™]\›Š
OOŠÏOO]›ÚY	‰ŠÏZJ
JKÊ_XÛÛœÝ™OZOOšKÜÏJ‹‹šJOOšKœ™YXÙJ
ËŠOO›ÏOœŠÊÊJJK\ÏJKËŠOOžØÛÛœÝÏ\ËZNÜ™]\›ˆÏÊ‹ZJKÛÎŒ_NØÛ\ÜÈXÞØÛÛœÝXÝÜŠ
^Ý\ËœÝXœØÜš\[ÛœÏV×_XY
Ê^Ü™]\›ˆXÊ\ËœÝXœØÜš\[ÛœËÊK

OO˜ÜŠ\ËœÝXœØÜš\[ÛœËÊ_[›ÝYžJË‹Ê^ØÛÛœÝÏ]\ËœÝXœØÜš\[ÛœË›[™ÝÚYŠÊZYŠÏOOLJ]\ËœÝXœØÜš\[ÛœÖÌJË‹ÊNÙ[ÙH›ÜŠ]LÙÎÙ
ÊÊ^ØÛÛœÝ]\ËœÝXœØÜš\[ÛœÖÙNÚ	‰š
Ë‹Ê__YÙ]Ú^™J
^Ü™]\›ˆ\ËœÝXœØÜš\[ÛœË›[™ÝXÛX\Š
^Ý\ËœÝXœØÜš\[ÛœË›[™ÝL_XÛÛœÝYOZOOšJŒYLË™OZOOšKÌYLËOJKÊOOœÏÚJŠYLËÜÊNŒOJKËŠOOŠ

KLÊœŠÌÊœÊJšJÊÊœ‹MŠœÊJJšJÌÊœÊJšKLOLYKMËÌOLLŽÙ[˜Ý[ÛˆJKË‹ËÊ^Û]OLÙÈ\ÊÊ‹\ÊKÌ‹TJËÊKZKŒÜZœÏZÝÚ[JX]˜XœÊ
O˜LI‰ŠÊÞOÌJNÜ™]\›ˆY[˜Ý[ÛˆœÊKË‹Ê^ÚYŠOOO\É‰œOO[Ê\™]\›ˆ™NØÛÛœÝÏYO›JKKŠNÜ™]\›ˆO™OOLOOLOÙ”JÊ
KËÊ_XÛÛœÝžOZOOœÏOœÏKOÚJŠœÊKÌŽŠ‹ZJŠŠK\ÊJJKÌ‹ÞOZOOœÏOŒKZJK\ÊK^OTœÊŒÌËKLËŽKŽNJKÏRÞJ^JKžOVžJÊKžOZOOšOLOÌNŠJLŠOOËJ–ÊJN‹JŠ‹SX]œÝÊ‹LL
ŠKLJJJKÏZOOŒKSX]œÚ[ŠX]˜XÛÜÊJJKÞORÞJÊK	OVžJÊKŒOTœÊ‹KJKÌOTœÊNJK^OTœÊ‹NJKLOZOO\œ˜^Kš\Ð\œ˜^JJI‰\[ÙˆVÌHOH›[X™\ˆ‹ÏZOO\œ˜^Kš\Ð\œ˜^JJI‰\[ÙˆVÌOOH›[X™\ˆ‹ÌO^Û[™X\Ž™KX\ÙR[ŽœŒKX\ÙR[“Ý]’^KX\ÙSÝ]›ÌKÚ\˜Ò[Ž”ËÚ\˜Ò[“Ý]‰KÚ\˜ÓÝ]•ÞK˜XÚÒ[Ž–Ë˜XÚÒ[“Ý]‘žK˜XÚÓÝ]”^K[XÚ\]N’ž_KŒOZOO\[ÙˆOOHœÝš[™È‹œZOOžÚYŠÊJJ^ÕŠK›[™ÝOOM
NØÛÛœÝÜË‹Ë×OZNÜ™]\›ˆœÊË‹ËÊ_Y[ÙHYŠŒJJJ\™]\›ˆÌVÚWNÜ™]\›ˆ_K›VÈœÙ]\‹œ™XY‹œ™\ÛÛ™RÙ^Yœ˜[Y\È‹œ™U\]H‹\]H‹œ™T™[™\ˆ‹œ™[™\ˆ‹œÜÝ™[™\ˆ—NÙ[˜Ý[ÛˆJJ^Û]Ï[™]ÈÙ][™]ÈÙ]ÏHLKÏHLNØÛÛœÝ[™]ÈÙXZÔÙ]Û]^Ù[NŒ[Y\Ý[\Œ\Ô›ØÙ\ÜÚ[™ÎˆL_NÙ[˜Ý[ÛˆJ
^Ùš\Ê
I‰ŠœØÚY[J
KJ
JK

_XÛÛœÝ^ÜØÚY[NŠHLKHLJOOžØÛÛœÝOX‰‰›ÏÜÎœŽÜ™]\›ˆ‰‰™˜Y

KK˜Y

KKØ[˜Ù[œOžÜ‹™[]J
K™[]J
_K›ØÙ\ÜÎœOžÚYŠ\Ê^ØÏHLÜ™]\›Ÿ[ÏHLØÛÛœÝ\ÎÜÏ\‹]‹Ë™›Ü‘XXÚ
JKË˜ÛX\Š
KÏHLKÉ‰ŠÏHLKœ›ØÙ\ÜÊ
J__NÜ™]\›ˆXÛÛœÝOMÙ[˜Ý[ÛˆYÊKÊ^Û]HLKÏHLØÛÛœÝÏ^Ù[NŒ[Y\Ý[\Œ\Ô›ØÙ\ÜÚ[™ÎˆL_KJ
OOœHLQ›œ™YXÙJ
ËÊOOŠÖÚ×OZJ
KÊKßJKÜÙ]\žK™XYž™\ÛÛ™RÙ^Yœ˜[Y\Îœ™U\]N‹\]N˜‹™T™[™\Ž•™[™\Ž•KÜÝ™[™\ŽßOZJ
OOžØÛÛœÝÏT‹\ÙSX[X[[Z[™ËÏWÏØË[Y\Ý[\œ\™›Ü›X[˜ÙK››ÝÊ
NÜHLKß
Ë™[O[ÏÌYLËÍŒ“X]›X^
X]›Z[ŠËXË[Y\Ý[\JKJJKË[Y\Ý[\ZËËš\Ô›ØÙ\ÜÚ[™ÏHLKœ›ØÙ\ÜÊÊKœ›ØÙ\ÜÊÊKœ›ØÙ\ÜÊÊK‹œ›ØÙ\ÜÊÊK‹œ›ØÙ\ÜÊÊKœ›ØÙ\ÜÊÊKKœ›ØÙ\ÜÊÊKËœ›ØÙ\ÜÊÊKËš\Ô›ØÙ\ÜÚ[™ÏHLK‰‰œÉ‰ŠÏHLKJ
J_KJ
OOžÜHLÏHLËš\Ô›ØÙ\ÜÚ[™ßJ
_NÜ™]\›žÜØÚY[N‘›œ™YXÙJ
ËÊOOžØÛÛœÝZÚ×NÜ™]\›ˆÖÚ×OJ]HLKOHLJOOŠŸŠ
K‹œØÚY[J]JJKßKßJKØ[˜Ù[—ÏOžÙ›ÜŠ]ÏLÚÏ››[™ÝÚÊÊÊZÑ›Ú×WK˜Ø[˜Ù[
Ê_KÝ]N˜ËÝ\Îš_XÛÛœÝÜØÚY[N“Ø[˜Ù[–›‹Ý]N›™KÝ\Î‘_OYYÊ\[Ùˆ™\]Y\Ý[š[X][Û‘œ˜[YOHÜ™\]Y\Ý[š[X][Û‘œ˜[YN™KL
NÛ]\ŽÙ[˜Ý[ÛˆLJ
^Ù\]›ÚYXÛÛœÝÙO^Û›ÝÎŠ
OOŠ\OO]›ÚY	‰›ÙKœÙ]
™Kš\Ô›ØÙ\ÜÚ[™ß‹\ÙSX[X[[Z[™ÏÛ™K[Y\Ý[\œ\™›Ü›X[˜ÙK››ÝÊ
JK\ŠKÙ]šOOžÙ\ZK]Y]YSZXÜ›Ý\ÚÊLJ__K™ÏZOOœÏO\[ÙˆÏOHœÝš[™È‰‰œËœÝ\ÕÚ]
JKYÏ[™Ê‹KHŠKO[™Ê˜\ŠKHŠK˜ÏZOOœJJOÞLK\Ý
KœÜ]
‹ÊˆŠVÌKš[J
JNˆLKLOKÝ˜\—
KJÎ–×ËWJ×ÊŸ×ËWJ×Ê‹
Î—Ê–×ŠJ×_Ê—

Î–×ŠJ_
×ŠJJ—
JJ—
JJ×ÊŠW
IÚ]NÙ[˜Ý[Ûˆœ
J^Ü™]\›ˆ\[ÙˆHOHœÝš[™ÈÈLNšKœÜ]
‹ÊˆŠVÌKš[˜ÛY\Ê˜\ŠKHŠ_XÛÛœÝO^Ý\ÝšOO\[ÙˆOOH›[X™\ˆ‹\œÙNœ\œÙQ›Ø]˜[œÙ›Ü›NšOOš_K\Ï^Ë‹‹™K˜[œÙ›Ü›NšOO’YJKJ_K›^Ë‹‹™KY˜][Œ_KœÏZOO“X]œ›Ý[™
JŒYMJKÌYMKØÏKËOÊÎ—
ÊÎ——
ÊOß—
ÊKÙÝNÙ[˜Ý[ÛˆÌJJ^Ü™]\›ˆOO[[XÛÛœÝOK×ŠÎˆÖ×KY—^ÌË_
Îœ™ØŸÛ
XO×

Î‹OÖ×—JÉOÖË×JÊ^ÌŸKOÖ×—JÉO×ÊŠÎ–Ë×WÊŠOÊÎ——
ÊÎ——
ÊOß—
ÊOÉO×
JIÚ]KXÏJKÊOOœOˆHJ\[ÙˆOHœÝš[™È‰‰žK\Ý
ŠI‰œ‹œÝ\ÕÚ]
J_É‰ˆYÌJŠI‰“Øš™XÝœ›ÝÝ\Kš\ÓÝÛ”›Ü\K˜Ø[
‹ÊJKYÏJKËŠOO›ÏOžÚYŠ\[ÙˆÈOHœÝš[™ÈŠ\™]\›ˆÎØÛÛœÝØËWO[Ë›X]Ú
ØÊNÜ™]\›žÖÚWNœ\œÙQ›Ø]
ÊKÜ×Nœ\œÙQ›Ø]

KÜ—Nœ\œÙQ›Ø]

K[NžHOO]›ÚYÜ\œÙQ›Ø]
JNŒ__KŒOZOO’YJMKJKO^Ë‹‹™K˜[œÙ›Ü›NšOO“X]œ›Ý[™
ŒJJJ_KZO^Ý\Ý”XÊœ™Øˆ‹œ™YŠK\œÙN˜YÊœ™Y‹™Ü™Y[ˆ‹˜›YHŠK˜[œÙ›Ü›NŠÜ™YšKÜ™Y[ŽœË›YNœ‹[N›ÏL_JOOˆœ™Ø˜JŠÒK˜[œÙ›Ü›JJJÈ‹ŠÒK˜[œÙ›Ü›JÊJÈ‹ŠÒK˜[œÙ›Ü›JŠJÈ‹ŠÝœÊ\Ë˜[œÙ›Ü›JÊJJÈŠHŸNÙ[˜Ý[ÛˆŒJJ^Û]ÏHˆ‹Hˆ‹ÏHˆ‹ÏHˆŽÜ™]\›ˆK›[™ÝOÊÏZKœÝXœÝš[™ÊKÊKZKœÝXœÝš[™ÊËJKÏZKœÝXœÝš[™ÊKÊKÏZKœÝXœÝš[™ÊËJJNŠÏZKœÝXœÝš[™ÊKŠKZKœÝXœÝš[™Ê‹ÊKÏZKœÝXœÝš[™ÊË
KÏZKœÝXœÝš[™ÊJKÊÏ\ËŠÏ\‹ÊÏ[ËÊÏXÊKÜ™Yœ\œÙR[
ËMŠKÜ™Y[Žœ\œÙR[
‹MŠK›YNœ\œÙR[
ËMŠK[N˜ÏÜ\œÙR[
ËMŠKÌMNŒ__XÛÛœÝÏ^Ý\Ý”XÊˆÈŠK\œÙN˜ŒK˜[œÙ›Ü›N›ZK˜[œÙ›Ü›_KœÏZOOŠÝ\ÝœÏO\[ÙˆÏOHœÝš[™È‰‰œË™[™ÕÚ]
JI‰œËœÜ]
ˆŠK›[™ÝOOLK\œÙNœ\œÙQ›Ø]˜[œÙ›Ü›NœÏO˜	ÜßIÚ_XJKÛSœÊ™YÈŠK	OSœÊ‰HŠK]SœÊœŠKÌOSœÊšŠKOSœÊÈŠKÜ^Ë‹‹‰K\œÙNšOO‰Kœ\œÙJJKÌL˜[œÙ›Ü›NšOO‰K˜[œÙ›Ü›JJŒL
_KO^Ý\Ý”XÊšÛ‹šYHŠK\œÙN˜YÊšYH‹œØ]\˜][Ûˆ‹›YÚ™\ÜÈŠK˜[œÙ›Ü›NŠÚYNšKØ]\˜][ÛŽœËYÚ™\ÜÎœ‹[N›ÏL_JOOˆšÛJŠÓX]œ›Ý[™
JJÈ‹ŠÉK˜[œÙ›Ü›JœÊÊJJÈ‹ŠÉK˜[œÙ›Ü›JœÊŠJJÈ‹ŠÝœÊ\Ë˜[œÙ›Ü›JÊJJÈŠHŸK]^Ý\ÝšOO›ZK\Ý
J_Ë\Ý
J_K\Ý
JK\œÙNšOO›ZK\Ý
JOÛZKœ\œÙJJN›K\Ý
JOÛKœ\œÙJJNšËœ\œÙJJK˜[œÙ›Ü›NšOO\[ÙˆOOHœÝš[™ÈÚNšKš\ÓÝÛ”›Ü\Jœ™YŠOÛZK˜[œÙ›Ü›JJN›K˜[œÙ›Ü›JJKÙ][š[X]X›S›Û™NšOOžØÛÛœÝÏ\]œ\œÙJJNÜ™]\›ˆË˜[OL]˜[œÙ›Ü›JÊ__KLOKÊÎˆÖ×KY—^ÌË_
Îœ™ØŸÛ
XO×

Î‹OÖ×—JÉOÖË×JÊ^ÌŸKOÖ×—JÉO×ÊŠÎ–Ë×WÊŠOÊÎ——
ÊÎ——
ÊOß—
ÊOÉO×
JKÙÚ]NÙ[˜Ý[ÛˆŒJJ^Ü™]\›ˆ\Ó˜SŠJI‰\[ÙˆOOHœÝš[™È‰‰ŠK›X]Ú
ØÊOË›[™Ý
JÊK›X]Ú
LJOË›[™Ý
OŒXÛÛœÝÙÏH›[X™\ˆ‹ÏH˜ÛÛÜˆ‹LOH˜\ˆ‹LOH˜\Š‹H‰ßH‹OKÝ˜\—Ê—
Ê‹KJÎ–×ËWJ×ÊŸ×ËWJ×Ê‹
Î—Ê–×ŠJ×_Ê—

Î–×ŠJ_
×ŠJJ—
JJ—
JJ×ÊŠW
_Ö×KY—^ÌË_
Îœ™ØŸÛ
XO×

Î‹OÖ×—JÉOÖË×JÊ^ÌŸKOÖ×—JÉO×ÊŠÎ–Ë×WÊŠOÊÎ——
ÊÎ——
ÊOß—
ÊOÉO×
_OÊÎ—
ÊÎ——
ÊOß—
ÊKÙÚ]NÙ[˜Ý[Ûˆ˜JJ^ØÛÛœÝÏZKÔÝš[™Ê
KV×KÏ^ØÛÛÜŽ–×K[X™\Ž–×K˜\Ž–×_KÏV×NÛ]LØÛÛœÝO\Ëœ™\XÙJKOŠ]\Ý

OÊË˜ÛÛÜ‹œ\Ú

KËœ\Ú
ÊK‹œ\Ú
]œ\œÙJ
JJNžœÝ\ÕÚ]
LJOÊË˜\‹œ\Ú

KËœ\Ú
LJK‹œ\Ú

JNŠË›[X™\‹œ\Ú

KËœ\Ú
ÙÊK‹œ\Ú
\œÙQ›Ø]

JJK
ÊÙ
JKœÜ]

NÜ™]\›žÝ˜[Y\Îœ‹Ü]žK[™^\Î›Ë\\Î˜ß_Y[˜Ý[ÛˆÌJJ^Ü™]\›ˆ˜JJK˜[Y\ßY[˜Ý[Ûˆ™ÊÜÜ]šK\\ÎœßJ^ØÛÛœÝZK›[™ÝÜ™]\›ˆÏOžÛ]ÏHˆŽÙ›ÜŠ]LÙŽÙ
ÊÊZYŠÊÏZVÙKÖÙHOO]›ÚY
^ØÛÛœÝ\ÖÙNÚOO\ÙÏØÊÏ]œÊÖÙJNšOO[ÏØÊÏ\]˜[œÙ›Ü›JÖÙJN˜ÊÏ[ÖÙ_\™]\›ˆß_Y[˜Ý[ÛˆÌJJ^Ü™]\›ˆ™Ê˜JJJ_XÛÛœÝŒOZOO\[ÙˆOOH›[X™\ˆÌœ]\Ý
JOÜ]™Ù][š[X]X›S›Û™JJNšKŒOJKÊOO\[ÙˆOOH›[X™\ˆÜÏËš[J
K™[™ÕÚ]
‹ÈŠOÚNŒ”ŒJJNÙ[˜Ý[ÛˆÌJJ^ØÛÛœÝÏY˜JJNÜ™]\›ˆ™ÊÊJË˜[Y\Ë›X\

ËÊOO“ŒJËËœÜ]Ø×JJJ_XÛÛœÝYO^Ý\ÝšŒK\œÙNÌKÜ™X]U˜[œÙ›Ü›Y\ŽÌKÙ][š[X]X›S›Û™N“Ì_NÙ[˜Ý[ÛˆÝJKËŠ^Ü™]\›ˆ	‰ŠŠÏLJKŒI‰Š‹OLJKKÍÚJÊËZJJŠœŽœKÌÜÎœ‹ÌÏÚJÊËZJJŠ‹ÌË\ŠJŽš_Y[˜Ý[ÛˆŒJÚYNšKØ]\˜][ÛŽœËYÚ™\ÜÎœ‹[N›ßJ^ÚKÏLÍŒËÏLL‹ÏLLÛ]ÏLLLÚYŠ\ÊXÏYZ\ŽÙ[Ù^ØÛÛœÝO\OÜŠŠJÜÊNœŠÜË\ŠœËLŠœ‹^NØÏUÝJKJÌKÌÊKUÝJKJKUÝJKKLKÌÊ_\™]\›žÜ™Y“X]œ›Ý[™
ÊŒMJKÜ™Y[Ž“X]œ›Ý[™

ŒMJK›YN“X]œ›Ý[™

ŒMJK[N›ß_Y[˜Ý[ÛˆœŠKÊ^Ü™]\›ˆOœŒÜÎš_XÛÛœÝJKËŠOOšJÊËZJJœ‹	OJKËŠOOžØÛÛœÝÏZJšKÏ\ŠŠÊœË[ÊJÛÎÜ™]\›ˆÏÌ“X]œÜ\
Ê_KLOVÚËZKWKŒOZOO•LK™š[™
ÏOœË\Ý
JJNÙ[˜Ý[Ûˆ\
J^ØÛÛœÝÏUŒJJNÚYŠ\Ê\™]\›ˆLNÛ]\Ëœ\œÙJJNÜ™]\›ˆÏOO[I‰Š^ŒJŠJKŸXÛÛœÝœJKÊOOžØÛÛœÝP\
JKÏP\
ÊNÚYŠ\Ÿ[Ê\™]\›ˆœŠKÊNØÛÛœÝÏ^Ë‹‹œŸNÜ™]\›ˆOŠËœ™YIJ‹œ™YËœ™Y
KË™Ü™Y[IJ‹™Ü™Y[‹Ë™Ü™Y[‹
KË˜›YOIJ‹˜›YKË˜›YK
KË˜[OT
‹˜[KË˜[K
KZK˜[œÙ›Ü›JÊJ_KÏ[™]ÈÙ]
È››Û™H‹šY[ˆ—JNÙ[˜Ý[ÛˆŒJKÊ^Ü™]\›ˆËš\ÊJOÜOœLÚNœÎœOœLOÜÎš_Y[˜Ý[ÛˆÌJKÊ^Ü™]\›ˆO”
KËŠ_Y[˜Ý[Ûˆ˜ÊJ^Ü™]\›ˆ\[ÙˆOOH›[X™\ˆ×ÌN\[ÙˆOOHœÝš[™ÈÖ˜ÊJOÙœŽœ]\Ý
JOÚœ’N\œ˜^Kš\Ð\œ˜^JJOÛÙÎ\[ÙˆOOH›Øš™XÝÜ]\Ý
JOÚœ“N™œŸY[˜Ý[ÛˆÙÊKÊ^ØÛÛœÝVË‹‹šWKÏ\‹›[™ÝÏZK›X\


OO‘˜Ê
JÖÚJJNÜ™]\›ˆOžÙ›ÜŠ]LÚÎÚ
ÊÊ\–ÚOXÖÚJ
NÜ™]\›ˆŸ_Y[˜Ý[ÛˆJKÊ^ØÛÛœÝ^Ë‹‹šK‹‹œßKÏ^ßNÙ›ÜŠÛÛœÝÈ[ˆŠZVØ×HOO]›ÚY	‰œÖØ×HOO]›ÚY	‰ŠÖØ×OQ˜ÊVØ×JJVØ×KÖØ×JJNÜ™]\›ˆÏOžÙ›ÜŠÛÛœÝ[ˆÊ\–ÙO[ÖÙJÊNÜ™]\›ˆŸ_Y[˜Ý[ÛˆÌJKÊ^ØÛÛœÝV×KÏ^ØÛÛÜŽŒ˜\ŽŒ[X™\ŽŒNÙ›ÜŠ]ÏLØÏË˜[Y\Ë›[™ÝØÊÊÊ^ØÛÛœÝ\Ë\\ÖØ×KZKš[™^\ÖÙVÛÖÙWKOZK˜[Y\ÖÚOÏÌÜ–Ø×O^KÖÙJÊß\™]\›ˆŸXÛÛœÝOJKÊOOžØÛÛœÝ\YK˜Ü™X]U˜[œÙ›Ü›Y\ŠÊKÏY˜JJKÏY˜JÊNÜ™]\›ˆËš[™^\Ë˜\‹›[™ÝOOXËš[™^\Ë˜\‹›[™Ý	‰›Ëš[™^\Ë˜ÛÛÜ‹›[™ÝOOXËš[™^\Ë˜ÛÛÜ‹›[™Ý	‰›Ëš[™^\Ë›[X™\‹›[™ÝXËš[™^\Ë›[X™\‹›[™ÝÙËš\ÊJI‰ˆXË˜[Y\Ë›[™ÝËš\ÊÊI‰ˆ[Ë˜[Y\Ë›[™ÝÐŒJKÊNÜÊÙÊÌJËÊKË˜[Y\ÊKŠN™œŠKÊ_NÙ[˜Ý[ÛˆYÊKËŠ^Ü™]\›ˆ\[ÙˆOOH›[X™\ˆ‰‰\[ÙˆÏOH›[X™\ˆ‰‰\[ÙˆOH›[X™\ˆÔ
KËŠN‘˜ÊJJKÊ_XÛÛœÝÌOZOOžØÛÛœÝÏJÝ[Y\Ý[\œŸJOOšJŠNÜ™]\›žÜÝ\ŠHL
OO“\]JËŠKÝÜŠ
OO–›ŠÊK›ÝÎŠ
OO›™Kš\Ô›ØÙ\ÜÚ[™ÏÛ™K[Y\Ý[\›ÙK››ÝÊ
__KÙÏJKËLL
OOžÛ]ÏHˆŽØÛÛœÝÏSX]›X^
X]œ›Ý[™
ËÜŠKŠNÙ›ÜŠ]LÙÎÙ
ÊÊ[ÊÏSX]œ›Ý[™
JÊËLJJJŒYM
KÌYM
È‹ŽÜ™]\›˜[™X\Š	ÛËœÝXœÝš[™ÊË›[™ÝLŠ_JXKL™MÙ[˜Ý[Ûˆ˜ÊJ^Û]ÏLØÛÛœÝMLÛ]ÏZK›™^
ÊNÙ›ÜŠÈ[Ë™Û™I‰œÏŽÊ\ÊÏ\‹ÏZK›™^
ÊNÜ™]\›ˆÏZÌKÌœßY[˜Ý[ÛˆLJKÏLLŠ^ØÛÛœÝÏ\ŠË‹‹šKÙ^Yœ˜[Y\Î–Ì×_JKÏSX]›Z[Š˜ÊÊKŠNÜ™]\›žÝ\NˆšÙ^Yœ˜[Y\È‹X\ÙN™O›Ë›™^
Ê™
K˜[YKÜË\˜][ÛŽ•™JÊ__XÛÛœÝ^ÜÝY™›™\ÜÎŒL[\[™ÎŒLX\ÜÎŒK™[ØÚ]NŒ\˜][ÛŽŽ›Ý[˜ÙN‹ŒËš\ÝX[\˜][ÛŽ‹ŒË™\ÝÜYYžÙÜ˜[[\Ž‹ŒKY˜][ŒŸK™\Ý[NžÙÜ˜[[\Ž‹ŒKY˜][‹_KZ[‘\˜][ÛŽ‹ŒKX^\˜][ÛŽŒLZ[‘[\[™Î‹ŒKX^[\[™ÎŒ_NÙ[˜Ý[ÛˆXÊKÊ^Ü™]\›ˆJ“X]œÜ\
K\ÊœÊ_XÛÛœÝLOLLŽÙ[˜Ý[ÛˆJKËŠ^Û]Ï\ŽÙ›ÜŠ]ÏLNØÏLNØÊÊÊ[Ï[ËZJÊKÜÊÊNÜ™]\›ˆßXÛÛœÝ]OKŒNÙ[˜Ý[ÛˆJÙ\˜][ÛŽšOS™\˜][Û‹›Ý[˜ÙNœÏS˜›Ý[˜ÙK™[ØÚ]NœS™[ØÚ]KX\ÜÎ›ÏS›X\ÜßJ^Û]ËLK\ÎÚRYJ›Z[‘[\[™Ë›X^[\[™Ë
KORYJ›Z[‘\˜][Û‹›X^\˜][Û‹™JJJKOÊÏ\OžØÛÛœÝ\
š]ŠšK]‹\‹O[XÊ
KÏSX]™^
XŠNÜ™]\›ˆ]KUÕJßK\OžØÛÛœÝ\
š
šKXŠœŠÜ‹OSX]œÝÊŠJ“X]œÝÊŠJšKÏSX]™^
XŠK[XÊX]œÝÊŠK
NÜ™]\›ŠXÊ
JÒ]OŒËLNŒJJŠ
UJJÊKÒJNŠÏ\OžØÛÛœÝSX]™^
\
šJKJ\ŠJšJÌNÜ™]\›‹R]JÝŠ˜ŸK\OžØÛÛœÝSX]™^
\
šJKJ‹\
JŠJšJNÜ™]\›ˆŠ˜ŸJNØÛÛœÝOMKÚKVJËJNÚYŠOQYJJK\Ó˜SŠ
J\™]\›žÜÝY™›™\ÜÎ“œÝY™›™\ÜË[\[™Î“™[\[™Ë\˜][ÛŽš_NÞØÛÛœÝSX]œÝÊŠJ›ÎÜ™]\›žÜÝY™›™\ÜÎœ[\[™Îš
ŒŠ“X]œÜ\
Êœ
K\˜][ÛŽš___XÛÛœÝŒOVÈ™\˜][Ûˆ‹˜›Ý[˜ÙH—KÌOVÈœÝY™›™\ÜÈ‹™[\[™È‹›X\ÜÈ—NÙ[˜Ý[Ûˆ\
KÊ^Ü™]\›ˆËœÛÛYJOšVÜ—HOO]›ÚY
_Y[˜Ý[ÛˆLJJ^Û]Ï^Ý™[ØÚ]N“™[ØÚ]KÝY™›™\ÜÎ“œÝY™›™\ÜË[\[™Î“™[\[™ËX\ÜÎ“›X\ÜË\Ô™\ÛÛ™Yœ›ÛQ\˜][ÛŽˆLK‹‹š_NÚYŠQ\
KÌJI‰‘\
KŒJJZYŠË™[ØÚ]OLKš\ÝX[\˜][ÛŠ^ØÛÛœÝZKš\ÝX[\˜][Û‹ÏLŠ“X]”KÊŠŒKŒŠKÏ[Ê›ËLŠ’YJŒKKKJK˜›Ý[˜Ù_
JJ“X]œÜ\
ÊNÜÏ^Ë‹‹œËX\ÜÎ“›X\ÜËÝY™›™\ÜÎ˜Ë[\[™Î™_Y[Ù^ØÛÛœÝTJË‹‹šK™[ØÚ]NŒJNÜÏ^Ë‹‹œË‹‹œ‹X\ÜÎ“›X\ÜßKËš\Ô™\ÛÛ™Yœ›ÛQ\˜][ÛHL\™]\›ˆßY[˜Ý[ÛˆŠOSš\ÝX[\˜][Û‹ÏS˜›Ý[˜ÙJ^ØÛÛœÝ]\[ÙˆHOH›Øš™XÝÞÝš\ÝX[\˜][ÛŽšKÙ^Yœ˜[Y\Î–ÌWK›Ý[˜ÙNœßNšNÛ]Ü™\ÝÜYY›Ë™\Ý[N˜ßO\ŽØÛÛœÝ\‹šÙ^Yœ˜[Y\ÖÌK\‹šÙ^Yœ˜[Y\ÖÜ‹šÙ^Yœ˜[Y\Ë›[™ÝLWKO^ÙÛ™NˆLK˜[YN™KÜÝY™›™\ÜÎž[\[™ÎœX\ÜÎ‹\˜][ÛŽ˜‹™[ØÚ]N•\Ô™\ÛÛ™Yœ›ÛQ\˜][ÛŽ•_OTLJË‹‹œ‹™[ØÚ]N‹U™J‹™[ØÚ]_
_JKÏU\ÊŠ“X]œÜ\

ŠJKZYÏU™JX]œÜ\
ÝŠJKOSX]˜XœÊŠONÛß
Ï\OÓœ™\ÝÜYY™Ü˜[[\Ž“œ™\ÝÜYY™Y˜][
Kß
Ï\OÓœ™\Ý[K™Ü˜[[\Ž“œ™\Ý[K™Y˜][
NÛ]ËË‹]NÚYŠJV[XÊË
KJÊÒ
‘Ê•ŠKÖ‹ÏZ]OžØÛÛœÝ]SX]™^
R
‘Êš]
NÜ™]\›ˆ]]
Š
“X]œÚ[ŠŠš]
JÕŠ“X]˜ÛÜÊŠš]
J_K]R
‘Ê›
ÕŠ–‹OR
‘Ê•‹[
–‹ÏZ]O“X]™^
R
‘Êš]
JŠ]
“X]œÚ[ŠŠš]
JÔJ“X]˜ÛÜÊŠš]
JNÙ[ÙHYŠOOLJ^×Ï]]OšSX]™^
QÊ]
JŠŠÊÊÑÊ•ŠJ]
NØÛÛœÝ]PÊÑÊ•ŽÚÏ]]O“X]™^
QÊ]
JŠÊš]
]PÊ_Y[Ù^ØÛÛœÝ]QÊ“X]œÜ\

’LJN×ÏSÝOžØÛÛœÝ]SX]™^
R
‘Ê“Ý
KSX]›Z[Š]
“ÝÌ
NÜ™]\›ˆP]
Š
ÊÒ
‘Ê•ŠJ“X]œÚ[š
ŠJÚ]
•Š“X]˜ÛÜÚ
ŠJKÚ]NØÛÛœÝ]JÊÒ
‘Ê•ŠKÚ]R
‘Ê]UŠš]R
‘Ê•‹]]
š]ÚÏSÝOžØÛÛœÝ]SX]™^
R
‘Ê“Ý
KSX]›Z[Š]
“ÝÌ
NÜ™]\›ˆ]
Š
“X]œÚ[š
ŠJÖ
“X]˜ÛÜÚ
ŠJ__XÛÛœÝ^ØØ[Ý[]Y\˜][ÛŽ•I‰˜Ÿ[™[ØÚ]Nš]O‘YJÊ]
JK™^š]OžÚYŠUI‰’J^ØÛÛœÝSX]™^
R
‘Êš]
KSX]œÚ[ŠŠš]
KÝSX]˜ÛÜÊŠš]
K]ZZ
Š
–
ÕŠ“Ý
KQYJ
Š]
–
ÔJ“Ý
JNÜ™]\›ˆK™Û™OSX]˜XœÊŠO[É‰“X]˜XœÊP]
OXËK˜[YO^K™Û™OÚ]_XÛÛœÝ]WÊ]
NÚYŠJ^K™Û™OZ]XŽÙ[Ù^ØÛÛœÝQYJÊ]
JNÞK™Û™OSX]˜XœÊ
O[É‰“X]˜XœÊ]]
OXß\™]\›ˆK˜[YO^K™Û™OÚ]_KÔÝš[™ÎŠ
OOžØÛÛœÝ]SX]›Z[Š˜Ê
KŠK]XÙÊO››™^
]
š
K˜[YK]Ì
NÜ™]\›ˆ]
È›\ÈŠÝ]KÕ˜[œÚ][ÛŽŠ
OOžß_NÜ™]\›ˆY‹˜\UÓÜ[ÛœÏZOOžØÛÛœÝÏVLJKLŠNÜ™]\›ˆK™X\ÙO\Ë™X\ÙKK™\˜][ÛQYJË™\˜][ÛŠKK\OHšÙ^Yœ˜[Y\È‹_NØÛÛœÝŒOMNÙ[˜Ý[Ûˆ™ÊKËŠ^ØÛÛœÝÏSX]›X^
ËQŒK
NÜ™]\›ˆJ‹ZJÊKË[Ê_Y[˜Ý[ÛˆÊÚÙ^Yœ˜[Y\ÎšK™[ØÚ]NœÏLÝÙ\ŽœKŽ[YPÛÛœÝ[›ÏLÌK›Ý[˜ÙQ[\[™Î˜ÏLL›Ý[˜ÙTÝY™›™\ÜÎ™ML[ÙYžU\™Ù]šZ[ŽžKX^ž™\Ý[NœKK™\ÝÜYYŸJ^ØÛÛœÝZVÌK^ÙÛ™NˆLK˜[YN˜ŸKOTOOžHOO]›ÚY	‰”O_OO]›ÚY	‰”OžÏTOOžOOO]›ÚYÞžOO]›ÚYX]˜XœÊKTJOX]˜XœÊTJOÞNžÛ]\ŠœÎØÛÛœÝXŠÒÏZOO]›ÚYÕŽš
ŠNÑÈOOU‰‰ŠQËXŠNØÛÛœÝOTOO‹R
“X]™^
TKÛÊKÏTOO‘ÊÜJJKÏTOOžØÛÛœÝ\JJK]WÊJNÕ™Û™OSX]˜XœÊ
O\˜[YOU™Û™OÑÎš]NÛ]‹ØÛÛœÝ]TOOžÕJ˜[YJI‰ŠTKYŠÚÙ^Yœ˜[Y\Î–Õ˜[YKÊ˜[YJWK™[ØÚ]N™™ÊËK˜[YJK[\[™Î˜ËÝY™›™\ÜÎ™™\Ý[Nœ™\ÝÜYYŸJJ_NÜ™]\›ˆ]

KØØ[Ý[]Y\˜][ÛŽ›[™^”OOžÛ]HLNÜ™]\›ˆ[	‰–OO]›ÚY	‰ŠHLÊJK]
JJKˆOO]›ÚY	‰”OVÛ›™^
KVŠNŠ[	‰šÊJK
___Y[˜Ý[ÛˆŒJKËŠ^ØÛÛœÝÏV×KÏ\Ÿ‹›Z^YËZK›[™ÝLNÙ›ÜŠ]LÚÚ
ÊÊ^Û]OXÊVÚKVÚ
ÌWJNÚYŠÊ^ØÛÛœÝP\œ˜^Kš\Ð\œ˜^JÊOÜÖÚ_™NœÎÞO]ÜÊJ_[Ëœ\Ú
J_\™]\›ˆßY[˜Ý[ÛˆÌJKËØÛ[\œHLX\ÙN›ËZ^\Ž˜ßO^ßJ^ØÛÛœÝZK›[™ÝÚYŠŠOO\Ë›[™Ý
KOOLJ\™]\›Š
OOœÖÌNÚYŠOOL‰‰œÖÌOOO\ÖÌWJ\™]\›Š
OOœÖÌWNØÛÛœÝZVÌOOOZVÌWNÚVÌOšVÙLWI‰ŠOVË‹‹šWKœ™]™\œÙJ
KÏVË‹‹œ×Kœ™]™\œÙJ
JNØÛÛœÝORŒJËËÊK^K›[™Ý]OžÚYŠ	‰VÌJ\™]\›ˆÖÌNÛ]LÚYŠŒJY›ÜŠØK›[™ÝL‰‰ˆJVØŠÌWJNØŠÊÊNØÛÛœÝQ\ÊVØ—KVØŠÌWKŠNÜ™]\›ˆVØ—J
_NÜ™]\›ˆÝOœ
YJVÌKVÙLWKŠJNœY[˜Ý[Ûˆ	JKÊ^ØÛÛœÝZVÚK›[™ÝLWNÙ›ÜŠ]ÏLNÛÏ\ÎÛÊÊÊ^ØÛÛœÝÏQ\ÊËÊNÚKœ\Ú

‹KÊJ__Y[˜Ý[ÛˆLJJ^ØÛÛœÝÏVÌNÜ™]\›ˆ	JËK›[™ÝLJKßY[˜Ý[ÛˆŠKÊ^Ü™]\›ˆK›X\
OœŠœÊ_Y[˜Ý[ÛˆXŠKÊ^Ü™]\›ˆK›X\


OOœß^JKœÜXÙJK›[™ÝLJ_Y[˜Ý[ÛˆœÊÙ\˜][ÛŽšOLÌÙ^Yœ˜[Y\ÎœË[Y\Îœ‹X\ÙN›ÏH™X\ÙR[“Ý]ŸJ^ØÛÛœÝÏ]LJÊOÛË›X\
œ
Nœ
ÊK^ÙÛ™NˆLK˜[YNœÖÌ_K]Š‰‰œ‹›[™ÝOO\Ë›[™ÝÜŽ’LJÊKJKOUÌJËÙX\ÙN\œ˜^Kš\Ð\œ˜^JÊOØÎ™XŠËÊ_JNÜ™]\›žØØ[Ý[]Y\˜][ÛŽšK™^žOŠ˜[YO^J
K™Û™O^ZK
__XÛÛœÝ˜ZOOšHOO[[Ù[˜Ý[Ûˆ\ŠKÜ™\X]œË™\X]\NœH›ÛÜŸKËÏLJ^ØÛÛœÝZK™š[\Š˜ŠKOXÏÉ‰œˆOOH›ÛÜ‰‰œÉLOOLOÌ™›[™ÝLNÜ™]\›ˆ^_ÏOO]›ÚYÙÞWN›ßXÛÛœÝX^ÙXØ^NœË[™\XNœËÙY[Ž˜œËÙ^Yœ˜[Y\Î˜œËÜš[™Î™ŸNÙ[˜Ý[ÛˆÊJ^Ý\[ÙˆK\OOHœÝš[™È‰‰ŠK\OZX–ÚK\WJ_XÛ\ÜÈØÞØÛÛœÝXÝÜŠ
^Ý\Ë\]Qš[š\ÚY

_YÙ]š[š\ÚY

^Ü™]\›ˆ\Ë—Ùš[š\ÚY]\]Qš[š\ÚY

^Ý\Ë—Ùš[š\ÚY[™]È›ÛZ\ÙJÏOžÝ\Ëœ™\ÛÛ™O\ßJ_[›ÝYžQš[š\ÚY

^Ý\Ëœ™\ÛÛ™J
_][ŠËŠ^Ü™]\›ˆ\Ë™š[š\ÚY[ŠËŠ__XÛÛœÝXZOOšKÌLØÛ\ÜÈ\ˆ^[™ÈØÞØÛÛœÝXÝÜŠÊ^ÜÝ\\Š
K\ËœÝ]OHšYH‹\ËœÝ\[YO[[\Ëš\ÔÝÜYHLK\Ë˜Ý\œ™[[YOL\ËšÛ[YO[[\Ëœ^X˜XÚÔÜYYLK\Ë™[^TÝ]O^ÙÛ™NˆLK˜[YN›ÚYK\ËœÝÜJ
OOžØÛÛœÝÛ[Ý[Û•˜[YNœŸO]\Ë›Ü[ÛœÎÜ‰‰œ‹\]Y]OO[ÙK››ÝÊ
I‰\ËXÚÊÙK››ÝÊ
JK\Ëš\ÔÝÜYHL\ËœÝ]HOOHšYH‰‰Š\ËX\™ÝÛŠ
K\Ë›Ü[ÛœË›Û”ÝÜËŠ
J_K\Ë›Ü[ÛœÏ\Ë\Ëš[š][š[X][ÛŠ
K\Ëœ^J
KË˜]]Ü^OOOHLI‰\Ëœ]\ÙJ
_Z[š][š[X][ÛŠ
^ØÛÛœÝÛÜ[ÛœÎœßO]\ÎÚÊÊNØÛÛœÝÝ\NœXœË™\X]›ÏL™\X][^N˜ÏL™\X]\N™™[ØÚ]NšLO\ÎÛ]ÚÙ^Yœ˜[Y\Îž_O\ÎØÛÛœÝ\ŸœÎÞOOXœÉ‰\[ÙˆVÌHOH›[X™\ˆ‰‰Š\Ë›Z^Ù^Yœ˜[Y\Ï]ÜÊX‹YÊVÌKVÌWJJKOVÌLJNØÛÛœÝ^
Ë‹‹œËÙ^Yœ˜[Y\Îž_JNÙOOH›Z\œ›Üˆ‰‰Š\Ë›Z\œ›Ü™YÙ[™\˜]Ü^
Ë‹‹œËÙ^Yœ˜[Y\Î–Ë‹‹žWKœ™]™\œÙJ
K™[ØÚ]N‹ZJJK˜Ø[Ý[]Y\˜][ÛOO[[	‰Š˜Ø[Ý[]Y\˜][ÛR˜Ê
JNØÛÛœÝØØ[Ý[]Y\˜][ÛŽŸO\Ý\Ë˜Ø[Ý[]Y\˜][Û]‹\Ëœ™\ÛÛ™Y\˜][Û]ŠØË\ËÝ[\˜][Û]\Ëœ™\ÛÛ™Y\˜][ÛŠŠÊÌJKXË\Ë™Ù[™\˜]Ü\]\]U[YJÊ^ØÛÛœÝSX]œ›Ý[™
Ë]\ËœÝ\[YJJ\Ëœ^X˜XÚÔÜYYÝ\ËšÛ[YHOO[[Ý\Ë˜Ý\œ™[[YO]\ËšÛ[YN\Ë˜Ý\œ™[[YO\Ÿ]XÚÊËHLJ^ØÛÛœÝÙÙ[™\˜]ÜŽ›ËÝ[\˜][ÛŽ˜ËZ^Ù^Yœ˜[Y\Î™Z\œ›Ü™YÙ[™\˜]ÜŽš™\ÛÛ™Y\˜][ÛŽžKØ[Ý[]Y\˜][ÛŽžO]\ÎÚYŠ\ËœÝ\[YOOO[[
\™]\›ˆË›™^

NØÛÛœÝÙ[^NœLÙ^Yœ˜[Y\Î‹™\X]˜‹™\X]\N•™\X][^N•K\NËÛ•\]N’š[˜[Ù^Yœ˜[YN•ŸO]\Ë›Ü[ÛœÎÝ\ËœÜYYŒÝ\ËœÝ\[YOSX]›Z[Š\ËœÝ\[YKÊN\ËœÜYY	‰Š\ËœÝ\[YOSX]›Z[ŠËXËÝ\ËœÜYY\ËœÝ\[YJJKÝ\Ë˜Ý\œ™[[YO\Î\Ë\]U[YJÊNØÛÛœÝÏ]\Ë˜Ý\œ™[[YK\
Š\Ëœ^X˜XÚÔÜYYLÌN‹LJKO]\Ëœ^X˜XÚÔÜYYLÑÏ‘Ï˜ÎÝ\Ë˜Ý\œ™[[YOSX]›X^
Ë
K\ËœÝ]OOOH™š[š\ÚY‰‰\ËšÛ[YOOO[[	‰Š\Ë˜Ý\œ™[[YOXÊNÛ]Ï]\Ë˜Ý\œ™[[YKÏ[ÎÚYŠŠ^ØÛÛœÝOSX]›Z[Š\Ë˜Ý\œ™[[YKÊKÞNÛ]SX]™›ÛÜŠJK]TILNÈZ]	‰”OLI‰Š]LJK]OOLI‰›KKSX]›Z[ŠŠÌJK	L‰‰ŠOOHœ™]™\œÙHÊ]LKZ]I‰Š]OUKÞJJN•OOH›Z\œ›Üˆ‰‰ŠÏZ
JKÏRYJK]
Jž_[]ŽÜOÊ\Ë™[^TÝ]K˜[YO]–ÌK]\Ë™[^TÝ]JN–ZË›™^
ÊK	‰ˆ\I‰Š‹˜[YOY
‹˜[YJJNÛ]ÙÛ™N›OVŽÈ\I‰žOO[[	‰Š]\Ëœ^X˜XÚÔÜYYLÝ\Ë˜Ý\œ™[[YOXÎ\Ë˜Ý\œ™[[YOL
NØÛÛœÝ]]\ËšÛ[YOOO[[	‰Š\ËœÝ]OOOH™š[š\ÚYŸ\ËœÝ]OOOHœ[›š[™È‰‰›
NÜ™]\›ˆ]	‰ÈOO\É‰Š‹˜[YOP\Š‹\Ë›Ü[ÛœË‹\ËœÜYY
JK	‰’
‹˜[YJK]	‰\Ë™š[š\Ú

KŸ][ŠËŠ^Ü™]\›ˆ\Ë™š[š\ÚY[ŠËŠ_YÙ]\˜][ÛŠ
^Ü™]\›ˆ™J\Ë˜Ø[Ý[]Y\˜][ÛŠ_YÙ]]\˜][Û‘\˜][ÛŠ
^ØÛÛœÝÙ[^NœÏLO]\Ë›Ü[ÛœßßNÜ™]\›ˆ\Ë™\˜][ÛŠÕ™JÊ_YÙ][YJ
^Ü™]\›ˆ™J\Ë˜Ý\œ™[[YJ_\Ù][YJÊ^ÜÏQYJÊK\Ë˜Ý\œ™[[YO\Ë\ËœÝ\[YOOO[[\ËšÛ[YHOO[[\Ëœ^X˜XÚÔÜYYOOLÝ\ËšÛ[YO\Î\Ë™š]™\‰‰Š\ËœÝ\[YO]\Ë™š]™\‹››ÝÊ
K\ËÝ\Ëœ^X˜XÚÔÜYY
K\Ë™š]™\Ý\Ë™š]™\‹œÝ\
LJNŠ\ËœÝ\[YOL\ËœÝ]OHœ]\ÙY‹\ËšÛ[YO\Ë\ËXÚÊÊJ_YÙ]Ù[™\˜]Ü•™[ØÚ]J
^ØÛÛœÝÏ]\Ë˜Ý\œ™[[YNÚYŠÏL
\™]\›ˆ\Ë›Ü[ÛœË™[ØÚ]_ÚYŠ\Ë™Ù[™\˜]Ü‹™[ØÚ]J\™]\›ˆ\Ë™Ù[™\˜]Ü‹™[ØÚ]JÊNØÛÛœÝ]\Ë™Ù[™\˜]Ü‹›™^
ÊK˜[YNÜ™]\›ˆ™ÊÏO\Ë™Ù[™\˜]Ü‹›™^
ÊK˜[YKËŠ_YÙ]ÜYY

^Ü™]\›ˆ\Ëœ^X˜XÚÔÜYY\Ù]ÜYY
Ê^ØÛÛœÝ]\Ëœ^X˜XÚÔÜYYOO\ÎÜ‰‰\Ë™š]™\‰‰\Ë\]U[YJÙK››ÝÊ
JK\Ëœ^X˜XÚÔÜYY\Ë‰‰\Ë™š]™\‰‰Š\Ë[YOU™J\Ë˜Ý\œ™[[YJJ_\^J
^ÚYŠ\Ëš\ÔÝÜY
\™]\›ŽØÛÛœÝÙš]™\ŽœÏZÌKÝ\[YNœŸO]\Ë›Ü[ÛœÎÝ\Ë™š]™\Ÿ
\Ë™š]™\\ÊÏO\ËXÚÊÊJJK\Ë›Ü[ÛœË›Û”^OËŠ
NØÛÛœÝÏ]\Ë™š]™\‹››ÝÊ
NÝ\ËœÝ]OOOH™š[š\ÚYÊ\Ë\]Qš[š\ÚY

K\ËœÝ\[YO[ÊN\ËšÛ[YHOO[[Ý\ËœÝ\[YO[Ë]\ËšÛ[YN\ËœÝ\[Y_
\ËœÝ\[YO\ÏÛÊK\ËœÝ]OOOH™š[š\ÚY‰‰\ËœÜYY	‰Š\ËœÝ\[YJÏ]\Ë˜Ø[Ý[]Y\˜][ÛŠK\ËšÛ[YO[[\ËœÝ]OHœ[›š[™È‹\Ë™š]™\‹œÝ\

_\]\ÙJ
^Ý\ËœÝ]OHœ]\ÙY‹\Ë\]U[YJÙK››ÝÊ
JK\ËšÛ[YO]\Ë˜Ý\œ™[[Y_XÛÛ\]J
^Ý\ËœÝ]HOOHœ[›š[™È‰‰\Ëœ^J
K\ËœÝ]OH™š[š\ÚY‹\ËšÛ[YO[[Yš[š\Ú

^Ý\Ë››ÝYžQš[š\ÚY

K\ËX\™ÝÛŠ
K\ËœÝ]OH™š[š\ÚY‹\Ë›Ü[ÛœË›ÛÛÛ\]OËŠ
_XØ[˜Ù[

^Ý\ËšÛ[YO[[\ËœÝ\[YOL\ËXÚÊ
K\ËX\™ÝÛŠ
K\Ë›Ü[ÛœË›ÛØ[˜Ù[ËŠ
_]X\™ÝÛŠ
^Ý\ËœÝ]OHšYH‹\ËœÝÜš]™\Š
K\ËœÝ\[YO]\ËšÛ[YO[[\ÝÜš]™\Š
^Ý\Ë™š]™\‰‰Š\Ë™š]™\‹œÝÜ

K\Ë™š]™\]›ÚY
_\Ø[\JÊ^Ü™]\›ˆ\ËœÝ\[YOL\ËXÚÊËL
_X]XÚ[Y[[™JÊ^Ü™]\›ˆ\Ë›Ü[ÛœË˜[ÝÑ›][‰‰Š\Ë›Ü[ÛœË\OHšÙ^Yœ˜[Y\È‹\Ë›Ü[ÛœË™X\ÙOH›[™X\ˆ‹\Ëš[š][š[X][ÛŠ
JK\Ë™š]™\ËœÝÜ

KË›ØœÙ\™J\Ê__Y[˜Ý[ÛˆØŠJ^Ù›ÜŠ]ÏLNÜÏK›[™ÝÜÊÊÊZVÜ×OÏÊVÜ×OZVÜËLWJ_XÛÛœÝOZOOšJŒNÓX]”KXÏZOOžØÛÛœÝÏ\JX]˜][ŒŠVÌWKVÌJJNÜ™]\›ˆØÊÊ_K^ÞNK˜[œÛ]V˜[œÛ]VNKØØ[VŒØØ[VNŒËØØ[NšOOŠX]˜XœÊVÌJJÓX]˜XœÊVÌ×JJKÌ‹›Ý]NžXË›Ý]VŽžXËÚÙ]ÖšOOœJX]˜][ŠVÌWJJKÚÙ]ÖNšOOœJX]˜][ŠVÌ—JJKÚÙ]ÎšOOŠX]˜XœÊVÌWJJÓX]˜XœÊVÌ—JJKÌŸKØÏZOOŠOZILÍŒO	‰ŠJÏLÍŒ
KJK\^XËZOO“X]œÜ\
VÌJšVÌJÚVÌWJšVÌWJKÜZOO“X]œÜ\
VÍJšVÍJÚVÍWJšVÍWJK˜^ÞŒL‹NŒLËŽŒM˜[œÛ]VŒL‹˜[œÛ]VNŒLË˜[œÛ]VŽŒMØØ[V‘ØØ[VNÜØØ[NšOOŠ
JJÐÜ
JJKÌ‹›Ý]VšOO™ØÊJX]˜][ŒŠVÍ—KVÍWJJJK›Ý]VNšOO™ØÊJX]˜][ŒŠZVÌ—KVÌJJJK›Ý]VŽ“\›Ý]N“\ÚÙ]ÖšOOœJX]˜][ŠVÍJJKÚÙ]ÖNšOOœJX]˜][ŠVÌWJJKÚÙ]ÎšOOŠX]˜XœÊVÌWJJÓX]˜XœÊVÍJJKÌŸNÙ[˜Ý[ÛˆÊJ^Ü™]\›ˆKš[˜ÛY\ÊœØØ[HŠOÌNŒY[˜Ý[Ûˆ˜ÊKÊ^ÚYŠZ_OOOH››Û™HŠ\™]\›ˆÊÊNØÛÛœÝZK›X]Ú
×›X]š^Ù

ËW™WËJÊW
IÝJNÛ]ËÎÚYŠŠ[Ï\˜‹Ï\ŽÙ[Ù^ØÛÛœÝOZK›X]Ú
×›X]š^

ËW™WËJÊW
IÝJNÛÏ[‹Ï^_ZYŠXÊ\™]\›ˆÊÊNØÛÛœÝ[ÖÜ×KXÖÌWKœÜ]
‹ŠK›X\
XŠNÜ™]\›ˆ\[ÙˆOH™[˜Ý[ÛˆÙ

NšÙ_XÛÛœÝØJKÊOOžØÛÛœÝÝ˜[œÙ›Ü›NœH››Û™HŸOYÙ]ÛÛ\]YÝ[JJNÜ™]\›ˆ˜Ê‹Ê_NÙ[˜Ý[ÛˆXŠJ^Ü™]\›ˆ\œÙQ›Ø]
Kš[J
J_XÛÛœÝXOVÈ˜[œÙ›Ü›T\œÜXÝ]™H‹ž‹žH‹žˆ‹˜[œÛ]V‹˜[œÛ]VH‹˜[œÛ]Vˆ‹œØØ[H‹œØØ[V‹œØØ[VH‹œ›Ý]H‹œ›Ý]V‹œ›Ý]VH‹œ›Ý]Vˆ‹œÚÙ]È‹œÚÙ]Ö‹œÚÙ]ÖH—KO[™]ÈÙ]
Ë‹‹›XKœ]›Ý][Ûˆ—JKÜZOOšOOOY_OOOY]Ø[™]ÈÙ]
Èž‹žH‹žˆ—JK˜[XK™š[\ŠOOˆXØ‹š\ÊJJNÙ[˜Ý[ÛˆŠJ^ØÛÛœÝÏV×NÜ™]\›ˆ˜‹™›Ü‘XXÚ
OžØÛÛœÝÏZK™Ù]˜[YJŠNÛÈOO]›ÚY	‰ŠËœ\Ú
Ü‹Ë™Ù]

WJKËœÙ]
‹œÝ\ÕÚ]
œØØ[HŠOÌNŒ
J_JKßXÛÛœÝ[^ÝÚYŠÞš_KÜY[™ÓYœÏHŒ‹Y[™ÔšYÚœHŒ‹›ÞÚ^š[™Î›ßJOOžØÛÛœÝÏZK›X^ZK›Z[ŽÜ™]\›ˆÏOOH˜›Ü™\‹X›ÞØÎ˜Ë\\œÙQ›Ø]
ÊK\\œÙQ›Ø]
Š_KZYÚŠÞNš_KÜY[™ÕÜœÏHŒ‹Y[™Ð›ÝÛNœHŒ‹›ÞÚ^š[™Î›ßJOOžØÛÛœÝÏZK›X^ZK›Z[ŽÜ™]\›ˆÏOOH˜›Ü™\‹X›ÞØÎ˜Ë\\œÙQ›Ø]
ÊK\\œÙQ›Ø]
Š_KÜŠKÝÜœßJOOœ\œÙQ›Ø]
ÊKYŠKÛYœßJOOœ\œÙQ›Ø]
ÊK›ÝÛNŠÞNš_KÝÜœßJOOœ\œÙQ›Ø]
ÊJÊK›X^ZK›Z[ŠKšYÚŠÞš_KÛYœßJOOœ\œÙQ›Ø]
ÊJÊK›X^ZK›Z[ŠKŠKÝ˜[œÙ›Ü›NœßJOO˜ÊËžŠKNŠKÝ˜[œÙ›Ü›NœßJOO˜ÊËžHŠ_NÜ[‹˜[œÛ]V\[‹žÜ[‹˜[œÛ]VO\[‹žNØÛÛœÝZO[™]ÈÙ]Û]˜ÏHLKØÏHLKÏHLNÙ[˜Ý[ÛˆÊ
^ÚYŠØÊ^ØÛÛœÝOP\œ˜^K™œ›ÛJZJK™š[\ŠÏO›Ë›™YYÓYX\Ý\™[Y[
KÏ[™]ÈÙ]
K›X\
ÏO›Ë™[[Y[
JK[™]ÈX\ÜË™›Ü‘XXÚ
ÏOžØÛÛœÝÏZŠÊNØË›[™Ý	‰Š‹œÙ]
ËÊKËœ™[™\Š
J_JKK™›Ü‘XXÚ
ÏO›Ë›YX\Ý\™R[š]X[Ý]J
JKË™›Ü‘XXÚ
ÏOžÛËœ™[™\Š
NØÛÛœÝÏ\‹™Ù]
ÊNØÉ‰˜Ë™›Ü‘XXÚ

ÙJOOžÛË™Ù]˜[YJ
OËœÙ]

_J_JKK™›Ü‘XXÚ
ÏO›Ë›YX\Ý\™Q[™Ý]J
JKK™›Ü‘XXÚ
ÏOžÛËœÝ\Ü[™YØÜ›ÛHOO]›ÚY	‰Ú[™ÝËœØÜ›ÛÊËœÝ\Ü[™YØÜ›ÛJ_J_TØÏHLK˜ÏHLKZK™›Ü‘XXÚ
OOšK˜ÛÛ\]JÊJKZK˜ÛX\Š
_Y[˜Ý[ÛˆYÊ
^ÞZK™›Ü‘XXÚ
OOžÚKœ™XYÙ^Yœ˜[Y\Ê
KK›™YYÓYX\Ý\™[Y[	‰ŠØÏHL
_J_Y[˜Ý[ÛˆŠ
^ÕÏHLYÊ
KÊ
KÏHL_XÛ\ÜÈ	ÞØÛÛœÝXÝÜŠË‹ËËHLJ^Ý\ËœÝ]OHœ[™[™È‹\Ëš\Ð\Þ[˜ÏHLK\Ë›™YYÓYX\Ý\™[Y[HLK\Ë[œ™\ÛÛ™YÙ^Yœ˜[Y\ÏVË‹‹œ×K\Ë›ÛÛÛ\]O\‹\Ë›˜[YO[Ë\Ë›[Ý[Û•˜[YOXË\Ë™[[Y[Y\Ëš\Ð\Þ[˜ÏZ\ØÚY[T™\ÛÛ™J
^Ý\ËœÝ]OHœØÚY[Y‹\Ëš\Ð\Þ[˜ÏÊZK˜Y
\ÊK˜ß
˜ÏHLœ™XY
YÊKœ™\ÛÛ™RÙ^Yœ˜[Y\ÊÊJJNŠ\Ëœ™XYÙ^Yœ˜[Y\Ê
K\Ë˜ÛÛ\]J
J_\™XYÙ^Yœ˜[Y\Ê
^ØÛÛœÝÝ[œ™\ÛÛ™YÙ^Yœ˜[Y\ÎœË˜[YNœ‹[[Y[›Ë[Ý[Û•˜[YN˜ßO]\ÎÚYŠÖÌOOO[[
^ØÛÛœÝXÏË™Ù]

K\ÖÜË›[™ÝLWNÚYŠOO]›ÚY
\ÖÌOYÙ[ÙHYŠÉ‰œŠ^ØÛÛœÝO[Ëœ™XY˜[YJ‹
NÞHO[[	‰ŠÖÌO^J_\ÖÌOOO]›ÚY	‰ŠÖÌOZ
KÉ‰™OO]›ÚY	‰˜ËœÙ]
ÖÌJ_\ØŠÊ_\Ù]š[˜[Ù^Yœ˜[YJ
^ß[YX\Ý\™R[š]X[Ý]J
^ß\™[™\‘[™Ý[\Ê
^ß[YX\Ý\™Q[™Ý]J
^ßXÛÛ\]JÏHLJ^Ý\ËœÝ]OH˜ÛÛ\]H‹\Ë›ÛÛÛ\]J\Ë[œ™\ÛÛ™YÙ^Yœ˜[Y\Ë\Ë™š[˜[Ù^Yœ˜[YKÊKZK™[]J\Ê_XØ[˜Ù[

^Ý\ËœÝ]OOOHœØÚY[Y‰‰ŠZK™[]J\ÊK\ËœÝ]OHœ[™[™ÈŠ_\™\Ý[YJ
^Ý\ËœÝ]OOOHœ[™[™È‰‰\ËœØÚY[T™\ÛÛ™J
__XÛÛœÝXZOOšKœÝ\ÕÚ]
‹KHŠNÙ[˜Ý[ÛˆÊKËŠ^ÛXŠÊOÚKœÝ[KœÙ]›Ü\JËŠNšKœÝ[VÜ×O\ŸXÛÛœÝ^ßNÙ[˜Ý[ÛˆYÊKÊ^ØÛÛœÝ\^JJNÜ™]\›Š
OOœ–Ü×OÏÜŠ
_XÛÛœÝX^YÊ

OOÚ[™ÝË”ØÜ›Û[Y[[™HOO]›ÚYœØÜ›Û[Y[[™HŠKÙÏ^YÊ

OOžÝž^ÙØÝ[Y[˜Ü™X]Q[[Y[
™]ˆŠK˜[š[X]JÛÜXÚ]NŒKÙX\Ú[™Îˆ›[™X\ŠJHŸJ_XØ]ÚÜ™]\›ˆL_\™]\›ˆLK›[™X\‘X\Ú[™ÈŠKÜÏJÚKË‹×JOO˜ÝXšXËX™^šY\Š	Ú_K	ÜßK	ÜŸK	ÛßJXœ^Û[™X\Žˆ›[™X\ˆ‹X\ÙNˆ™X\ÙH‹X\ÙR[Žˆ™X\ÙKZ[ˆ‹X\ÙSÝ]ˆ™X\ÙK[Ý]‹X\ÙR[“Ý]ˆ™X\ÙKZ[‹[Ý]‹Ú\˜Ò[Ž™ÜÊÌKMKWJKÚ\˜ÓÝ]™ÜÊËMKKWJK˜XÚÒ[Ž™ÜÊËŒÌKŒK‹KNWJK˜XÚÓÝ]™ÜÊËŒÌËKLËŽKŽNWJ_NÙ[˜Ý[ÛˆÊKÊ^ÚYŠJ\™]\›ˆ\[ÙˆOOH™[˜Ý[ÛˆÙÙÊ
OØÙÊKÊNˆ™X\ÙK[Ý]ŽÊJOÙÜÊJN\œ˜^Kš\Ð\œ˜^JJOÚK›X\
OžÊ‹Ê_œ™X\ÙSÝ]
N”œÚW_Y[˜Ý[ÛˆØŠKË‹Ù[^N›ÏL\˜][ÛŽ˜ÏLÌ™\X]™L™\X]\NšH›ÛÜ‹X\ÙNžOH™X\ÙSÝ]‹[Y\ÎžO^ßK]›ÚY
^ØÛÛœÝ^ÖÜ×NœŸNÞ	‰Š‹›Ù™œÙ]^
NØÛÛœÝ^ÊKÊNÐ\œ˜^Kš\Ð\œ˜^JŠI‰Š‹™X\Ú[™ÏXŠNØÛÛœÝ^Ù[^N›Ë\˜][ÛŽ˜ËX\Ú[™Î\œ˜^Kš\Ð\œ˜^JŠOÈ›[™X\ˆŽ˜‹š[ˆ˜›Ý‹]\˜][ÛœÎ™
ÌK\™XÝ[ÛŽšOOHœ™]™\œÙHÈ˜[\›˜]HŽˆ››Ü›X[ŸNÜ™]\›ˆ	‰ŠœÙ]YÑ[[Y[\
KK˜[š[X]J‹
_Y[˜Ý[Ûˆ™ÊJ^Ü™]\›ˆ\[ÙˆOOH™[˜Ý[Ûˆ‰‰ˆ˜\UÓÜ[ÛœÈš[ˆ_Y[˜Ý[ÛˆŠÝ\NšK‹‹œßJ^Ü™]\›ˆ™ÊJI‰™ÙÊ
OÚK˜\UÓÜ[ÛœÊÊNŠË™\˜][ÛÏÊË™\˜][ÛLÌ
KË™X\ÙOÏÊË™X\ÙOH™X\ÙSÝ]ŠKÊ_XÛ\ÜÈ™È^[™ÈØÞØÛÛœÝXÝÜŠÊ^ÚYŠÝ\\Š
K\Ë™š[š\ÚY[YO[[\Ëš\ÔÝÜYHLK\Ë›X[X[Ý\[YO[[\Ê\™]\›ŽØÛÛœÝÙ[[Y[œ‹˜[YN›ËÙ^Yœ˜[Y\Î˜ËÙ]YÑ[[Y[™[ÝÑ›][ŽšHLKš[˜[Ù^Yœ˜[YNžKÛÛÛ\]NžO\ÎÝ\Ëš\ÔÙ]YÑ[[Y[HHY\Ë˜[ÝÑ›][Z\Ë›Ü[ÛœÏ\ËŠ\[ÙˆË\HOHœÝš[™ÈŠNØÛÛœÝ^ŠÊNÝ\Ë˜[š[X][ÛYØŠ‹ËË
K˜]]Ü^OOOHLI‰\Ë˜[š[X][Û‹œ]\ÙJ
K\Ë˜[š[X][Û‹›Û™š[š\ÚJ
OOžÚYŠ\Ë™š[š\ÚY[YO]\Ë[YKY
^ØÛÛœÝP\ŠË\Ë›Ü[ÛœËK\ËœÜYY
NÝ\Ë\]S[Ý[Û•˜[YI‰\Ë\]S[Ý[Û•˜[YJŠKÊ‹ËŠK\Ë˜[š[X][Û‹˜Ø[˜Ù[

_^ËŠ
K\Ë››ÝYžQš[š\ÚY

__\^J
^Ý\Ëš\ÔÝÜY
\Ë›X[X[Ý\[YO[[\Ë˜[š[X][Û‹œ^J
K\ËœÝ]OOOH™š[š\ÚY‰‰\Ë\]Qš[š\ÚY

J_\]\ÙJ
^Ý\Ë˜[š[X][Û‹œ]\ÙJ
_XÛÛ\]J
^Ý\Ë˜[š[X][Û‹™š[š\ÚËŠ
_XØ[˜Ù[

^Ýž^Ý\Ë˜[š[X][Û‹˜Ø[˜Ù[

_XØ]Úß_\ÝÜ

^ÚYŠ\Ëš\ÔÝÜY
\™]\›ŽÝ\Ëš\ÔÝÜYHLØÛÛœÝÜÝ]NœßO]\ÎÜÏOOHšYHŸÏOOH™š[š\ÚYŸ
\Ë\]S[Ý[Û•˜[YOÝ\Ë\]S[Ý[Û•˜[YJ
N\Ë˜ÛÛ[Z]Ý[\Ê
K\Ëš\ÔÙ]YÑ[[Y[\Ë˜Ø[˜Ù[

J_XÛÛ[Z]Ý[\Ê
^ØÛÛœÝÏ]\Ë›Ü[ÛœÏË™[[Y[È]\Ëš\ÔÙ]YÑ[[Y[	‰œÏËš\ÐÛÛ›™XÝY	‰\Ë˜[š[X][Û‹˜ÛÛ[Z]Ý[\ÏËŠ
_YÙ]\˜][ÛŠ
^ØÛÛœÝÏ]\Ë˜[š[X][Û‹™Y™™XÝË™Ù]ÛÛ\]Y[Z[™ÏËŠ
K™\˜][ÛŸÜ™]\›ˆ™J[X™\ŠÊJ_YÙ]]\˜][Û‘\˜][ÛŠ
^ØÛÛœÝÙ[^NœÏLO]\Ë›Ü[ÛœßßNÜ™]\›ˆ\Ë™\˜][ÛŠÕ™JÊ_YÙ][YJ
^Ü™]\›ˆ™J[X™\Š\Ë˜[š[X][Û‹˜Ý\œ™[[YJ_
_\Ù][YJÊ^ØÛÛœÝ]\Ë™š[š\ÚY[YHOO[[Ý\Ë›X[X[Ý\[YO[[\Ë™š[š\ÚY[YO[[\Ë˜[š[X][Û‹˜Ý\œ™[[YOQYJÊK‰‰\Ë˜[š[X][Û‹œ]\ÙJ
_YÙ]ÜYY

^Ü™]\›ˆ\Ë˜[š[X][Û‹œ^X˜XÚÔ˜]_\Ù]ÜYY
Ê^ÜÏ	‰Š\Ë™š[š\ÚY[YO[[
K\Ë˜[š[X][Û‹œ^X˜XÚÔ˜]O\ßYÙ]Ý]J
^Ü™]\›ˆ\Ë™š[š\ÚY[YHOO[[È™š[š\ÚYŽ\Ë˜[š[X][Û‹œ^TÝ]_YÙ]Ý\[YJ
^Ü™]\›ˆ\Ë›X[X[Ý\[YOÏÓ[X™\Š\Ë˜[š[X][Û‹œÝ\[YJ_\Ù]Ý\[YJÊ^Ý\Ë›X[X[Ý\[YO]\Ë˜[š[X][Û‹œÝ\[YO\ßX]XÚ[Y[[™JÝ[Y[[™NœË˜[™ÙTÝ\œ‹˜[™ÙQ[™›ËØœÙ\™N˜ßJ^Ü™]\›ˆ\Ë˜[ÝÑ›][‰‰\Ë˜[š[X][Û‹™Y™™XÝË\]U[Z[™ÊÙX\Ú[™Îˆ›[™X\ˆŸJK\Ë˜[š[X][Û‹›Û™š[š\Ú[[É‰žXŠ
OÊ\Ë˜[š[X][Û‹[Y[[™O\Ë‰‰Š\Ë˜[š[X][Û‹œ˜[™ÙTÝ\\ŠKÉ‰Š\Ë˜[š[X][Û‹œ˜[™ÙQ[™[ÊK™JN˜Ê\Ê__XÛÛœÝÙÏ^Ø[XÚ\]N’žK˜XÚÒ[“Ý]‘žKÚ\˜Ò[“Ý]‰_NÙ[˜Ý[Ûˆ˜ŠJ^Ü™]\›ˆH[ˆÙßY[˜Ý[Ûˆ˜ŠJ^Ý\[ÙˆK™X\ÙOOHœÝš[™È‰‰˜ŠK™X\ÙJI‰ŠK™X\ÙOTÙÖÚK™X\ÙWJ_XÛÛœÝÏLLØÛ\ÜÈØˆ^[™È™ÞØÛÛœÝXÝÜŠÊ^Ø˜ŠÊKÊÊKÝ\\ŠÊKËœÝ\[YHOO]›ÚY	‰œË˜]]Ü^HOOHLI‰Š\ËœÝ\[YO\ËœÝ\[YJK\Ë›Ü[ÛœÏ\ß]\]S[Ý[Û•˜[YJÊ^ØÛÛœÝÛ[Ý[Û•˜[YNœ‹Û•\]N›ËÛÛÛ\]N˜Ë[[Y[™‹‹šO]\Ë›Ü[ÛœÎÚYŠ\Š\™]\›ŽÚYŠÈOO]›ÚY
^Ü‹œÙ]
ÊNÜ™]\›ŸXÛÛœÝO[™]È\ŠË‹‹š]]Ü^NˆL_JKSX]›X^
ËÙK››ÝÊ
K]\ËœÝ\[YJKRYJË]ÊK^KœØ[\J
K˜[YKÛ˜[YN˜ŸO]\Ë›Ü[ÛœÎÙ	‰˜‰‰œÊ‹ŠK‹œÙ]Ú]™[ØÚ]JKœØ[\JX]›X^
\
JK˜[YK‹
KKœÝÜ

__XÛÛœÝœJKÊOOœÏOOHž’[™^ÈLNˆHJ\[ÙˆOOH›[X™\ˆŸ\œ˜^Kš\Ð\œ˜^JJ_\[ÙˆOOHœÝš[™È‰‰ŠYK\Ý
J_OOOHŒŠI‰ˆZKœÝ\ÕÚ]
\›
ŠJNÙ[˜Ý[ÛˆŠJ^ØÛÛœÝÏZVÌNÚYŠK›[™ÝOOLJ\™]\›ˆLÙ›ÜŠ]LÜK›[™ÝÜŠÊÊZYŠVÜ—HOO\Ê\™]\›ˆLY[˜Ý[ÛˆXŠKË‹Ê^ØÛÛœÝÏZVÌNÚYŠÏOO[[
\™]\›ˆLNÚYŠÏOOH™\Ü^HŸÏOOHš\ÚXš[]HŠ\™]\›ˆLØÛÛœÝZVÚK›[™ÝLWKSœ
ËÊKOSœ
ÊNÜ™]\›ˆZ^OÈLN•ŠJ_
OOHœÜš[™ÈŸ™ÊŠJI‰›ßY[˜Ý[ÛˆXÊJ^ÚK™\˜][ÛLK\OHšÙ^Yœ˜[Y\ÈŸXÛÛœÝÏ[™]ÈÙ]
È›ÜXÚ]H‹˜Û\]‹™š[\ˆ‹˜[œÙ›Ü›H‹˜˜XÚÙÜ›Ý[™ÛÛÜˆ—JK˜K×ŠÎ›ÚÛÚÚÛXŸXŸÚÛÛÜŸÛÛÜ‹[Z^YÚY\šÊW
ÎÙ[˜Ý[ÛˆXŠJ^Ù›ÜŠ]ÏLÜÏK›[™ÝÜÊÊÊZYŠ\[ÙˆVÜ×OOHœÝš[™È‰‰š˜‹\Ý
VÜ×JJ\™]\›ˆLÜ™]\›ˆL_XÛÛœÝX[™]ÈÙ]
È˜ÛÛÜˆ‹˜˜XÚÙÜ›Ý[™ÛÛÜˆ‹›Ý][™PÛÛÜˆ‹™š[‹œÝ›ÚÙH‹˜›Ü™\ÛÛÜˆ‹˜›Ü™\•ÜÛÛÜˆ‹˜›Ü™\”šYÚÛÛÜˆ‹˜›Ü™\›ÝÛPÛÛÜˆ‹˜›Ü™\“YÛÛÜˆ—JK\^J

OO“Øš™XÝš\ÓÝÛ”›Ü\K˜Ø[
[[Y[œ›ÝÝ\K˜[š[X]HŠJNÙ[˜Ý[ÛˆØŠJ^ØÛÛœÝÛ[Ý[Û•˜[YNœË˜[YNœ‹™\X][^N›Ë™\X]\N˜Ë[\[™Î™\NšÙ^Yœ˜[Y\Îž_OZK\ÏË›ÝÛ™\Ë˜Ý\œ™[ÚYŠJ[œÝ[˜Ù[ÙˆS[[Y[
I‰ˆJ[œÝ[˜Ù[ÙˆÕ‘Ñ[[Y[
J\™]\›ˆLNØÛÛœÝÛÛ•\]Nœ˜[œÙ›Ü›U[\]NŸO\Ë›ÝÛ™\‹™Ù]›ÜÊ
NÜ™]\›ˆŠ
I‰œ‰‰ŠËš\ÊŠ_X‹š\ÊŠI‰‘XŠJJI‰ŠˆOOH˜[œÙ›Ü›HŸ]ŠI‰ˆ\	‰ˆ[É‰˜ÈOOH›Z\œ›Üˆ‰‰™OOL	‰šOOHš[™\XHŸXÛÛœÝØMØÛ\ÜÈ˜ˆ^[™ÈØÞØÛÛœÝXÝÜŠØ]]Ü^NœÏHL[^NœL\N›ÏHšÙ^Yœ˜[Y\È‹™\X]˜ÏL™\X][^N™L™\X]\NšH›ÛÜ‹Ù^Yœ˜[Y\ÎžK˜[YNž[Ý[Û•˜[YNœ[[Y[‹‹‹˜ŸJ^ÜÝ\\Š
K\ËœÝÜJ
OOžÝ\Ë—Ø[š[X][Û‰‰Š\Ë—Ø[š[X][Û‹œÝÜ

K\ËœÝÜ[Y[[™OËŠ
JK\ËšÙ^Yœ˜[YT™\ÛÛ™\Ë˜Ø[˜Ù[

_K\Ë˜Ü™X]Y][ÙK››ÝÊ
NØÛÛœÝ^Ø]]Ü^NœË[^Nœ‹\N›Ë™\X]˜Ë™\X][^N™™\X]\Nš˜[YNž[Ý[Û•˜[YNœ[[Y[‹‹‹˜ŸKO]Ë’Ù^Yœ˜[YT™\ÛÛ™\Ÿ	ÎÝ\ËšÙ^Yœ˜[YT™\ÛÛ™\[™]ÈJK
ËŠOO\Ë›Û’Ù^Yœ˜[Y\Ô™\ÛÛ™Y
ËUŠKŠK\ËšÙ^Yœ˜[YT™\ÛÛ™\ËœØÚY[T™\ÛÛ™J
_[Û’Ù^Yœ˜[Y\Ô™\ÛÛ™Y
Ë‹ËÊ^Ý\ËšÙ^Yœ˜[YT™\ÛÛ™\]›ÚYØÛÛœÝÛ˜[YN™\Nš™[ØÚ]NžK[^Nž\Ò[™Ù™ŽœÛ•\]NŸO[ÎÝ\Ëœ™\ÛÛ™Y][ÙK››ÝÊ
NÛ]HLÐXŠËJ_
HLK
‹š[œÝ[[š[X][Ûœß^
I‰ËŠ\ŠËËŠJKÖÌO\ÖÜË›[™ÝLWKXÊÊKËœ™\X]L
NØÛÛœÝO^ÜÝ\[YN˜ÏÝ\Ëœ™\ÛÛ™Y]Ý\Ëœ™\ÛÛ™Y]]\Ë˜Ü™X]Y]ØÝ\Ëœ™\ÛÛ™Y]\Ë˜Ü™X]Y]\Ë˜Ü™X]Y]›ÚYš[˜[Ù^Yœ˜[YNœ‹‹‹›ËÙ^Yœ˜[Y\ÎœßKÏX‰‰ˆ\	‰ØŠJKUK›[Ý[Û•˜[YOË›ÝÛ™\Ë˜Ý\œ™[Û]ŽÚYŠÊ]ž^Õ[™]ÈØŠË‹‹•K[[Y[’J_XØ]ÚÕ[™]È\ŠJ_Y[ÙH[™]È\ŠJNÕ‹™š[š\ÚY[Š

OOžÝ\Ë››ÝYžQš[š\ÚY

_JK˜Ø]Ú
™JK\Ëœ[™[™Õ[Y[[™I‰Š\ËœÝÜ[Y[[™OU‹˜]XÚ[Y[[™J\Ëœ[™[™Õ[Y[[™JK\Ëœ[™[™Õ[Y[[™O]›ÚY
K\Ë—Ø[š[X][ÛUŸYÙ]š[š\ÚY

^Ü™]\›ˆ\Ë—Ø[š[X][ÛÝ\Ë˜[š[X][Û‹™š[š\ÚY\Ë—Ùš[š\ÚY][ŠËŠ^Ü™]\›ˆ\Ë™š[š\ÚY™š[˜[JÊK[Š

OOžßJ_YÙ][š[X][ÛŠ
^Ü™]\›ˆ\Ë—Ø[š[X][ÛŸ
\ËšÙ^Yœ˜[YT™\ÛÛ™\Ëœ™\Ý[YJ
KŠ
JK\Ë—Ø[š[X][ÛŸYÙ]\˜][ÛŠ
^Ü™]\›ˆ\Ë˜[š[X][Û‹™\˜][ÛŸYÙ]]\˜][Û‘\˜][ÛŠ
^Ü™]\›ˆ\Ë˜[š[X][Û‹š]\˜][Û‘\˜][ÛŸYÙ][YJ
^Ü™]\›ˆ\Ë˜[š[X][Û‹[Y_\Ù][YJÊ^Ý\Ë˜[š[X][Û‹[YO\ßYÙ]ÜYY

^Ü™]\›ˆ\Ë˜[š[X][Û‹œÜYYYÙ]Ý]J
^Ü™]\›ˆ\Ë˜[š[X][Û‹œÝ]_\Ù]ÜYY
Ê^Ý\Ë˜[š[X][Û‹œÜYY\ßYÙ]Ý\[YJ
^Ü™]\›ˆ\Ë˜[š[X][Û‹œÝ\[Y_X]XÚ[Y[[™JÊ^Ü™]\›ˆ\Ë—Ø[š[X][ÛÝ\ËœÝÜ[Y[[™O]\Ë˜[š[X][Û‹˜]XÚ[Y[[™JÊN\Ëœ[™[™Õ[Y[[™O\Ë

OO\ËœÝÜ

_\^J
^Ý\Ë˜[š[X][Û‹œ^J
_\]\ÙJ
^Ý\Ë˜[š[X][Û‹œ]\ÙJ
_XÛÛ\]J
^Ý\Ë˜[š[X][Û‹˜ÛÛ\]J
_XØ[˜Ù[

^Ý\Ë—Ø[š[X][Û‰‰\Ë˜[š[X][Û‹˜Ø[˜Ù[

K\ËšÙ^Yœ˜[YT™\ÛÛ™\Ë˜Ø[˜Ù[

__Y[˜Ý[ÛˆYÊKË‹ÏLÏLJ^ØÛÛœÝP\œ˜^K™œ›ÛJJKœÛÜ

ŠOOœœÛÜ›ÙTÜÚ][ÛŠŠJKš[™^ÙŠÊKZKœÚ^™KOJLJJ›ÎÜ™]\›ˆ\[ÙˆOH™[˜Ý[ÛˆÜŠ
N˜ÏOOLOÙ
›ÎžKY
›ßXÛÛœÝÜLÌ˜ZOOˆZ\Ó˜SŠ\œÙQ›Ø]
JJNØÛ\ÜÈØžØÛÛœÝXÝÜŠË^ßJ^Ý\Ë˜Ø[•˜XÚÕ™[ØÚ]O[[\Ë™]™[Ï^ßK\Ë\]P[™›ÝYžO[ÏOžØÛÛœÝÏ[ÙK››ÝÊ
NÚYŠ\Ë\]Y]OOXÉ‰\ËœÙ]™]‘œ˜[YU˜[YJ
K\Ëœ™]]\Ë˜Ý\œ™[\ËœÙ]Ý\œ™[
ÊK\Ë˜Ý\œ™[OO]\Ëœ™]‰‰Š\Ë™]™[Ë˜Ú[™ÙOË››ÝYžJ\Ë˜Ý\œ™[
K\Ë™\[™[ÊJY›ÜŠÛÛœÝÙˆ\Ë™\[™[ÊY™\J
_K\Ëš\Ð[š[X]YHLK\ËœÙ]Ý\œ™[
ÊK\Ë›ÝÛ™\\‹›ÝÛ™\Ÿ\Ù]Ý\œ™[
Ê^Ý\Ë˜Ý\œ™[\Ë\Ë\]Y][ÙK››ÝÊ
K\Ë˜Ø[•˜XÚÕ™[ØÚ]OOO[[	‰œÈOO]›ÚY	‰Š\Ë˜Ø[•˜XÚÕ™[ØÚ]OS˜Š\Ë˜Ý\œ™[
J_\Ù]™]‘œ˜[YU˜[YJÏ]\Ë˜Ý\œ™[
^Ý\Ëœ™]‘œ˜[YU˜[YO\Ë\Ëœ™]•\]Y]]\Ë\]Y][ÛÚ[™ÙJÊ^Ü™]\›ˆ\Ë›ÛŠ˜Ú[™ÙH‹Ê_[ÛŠËŠ^Ý\Ë™]™[ÖÜ×_
\Ë™]™[ÖÜ×O[™]ÈXÊNØÛÛœÝÏ]\Ë™]™[ÖÜ×K˜Y
ŠNÜ™]\›ˆÏOOH˜Ú[™ÙHÊ
OOžÛÊ
Kœ™XY


OOžÝ\Ë™]™[Ë˜Ú[™ÙK™Ù]Ú^™J
_\ËœÝÜ

_J_N›ßXÛX\“\Ý[™\œÊ
^Ù›ÜŠÛÛœÝÈ[ˆ\Ë™]™[Ê]\Ë™]™[ÖÜ×K˜ÛX\Š
_X]XÚ
ËŠ^Ý\Ëœ\ÜÚ]™QY™™XÝ\Ë\ËœÝÜ\ÜÚ]™QY™™XÝ\Ÿ\Ù]
Ê^Ý\Ëœ\ÜÚ]™QY™™XÝÝ\Ëœ\ÜÚ]™QY™™XÝ
Ë\Ë\]P[™›ÝYžJN\Ë\]P[™›ÝYžJÊ_\Ù]Ú]™[ØÚ]JË‹Ê^Ý\ËœÙ]
ŠK\Ëœ™]]›ÚY\Ëœ™]‘œ˜[YU˜[YO\Ë\Ëœ™]•\]Y]]\Ë\]Y][ßZ[\
ËHL
^Ý\Ë\]P[™›ÝYžJÊK\Ëœ™]\Ë\Ëœ™]•\]Y]]\Ëœ™]‘œ˜[YU˜[YO]›ÚY‰‰\ËœÝÜ

K\ËœÝÜ\ÜÚ]™QY™™XÝ	‰\ËœÝÜ\ÜÚ]™QY™™XÝ

_Y\J
^Ý\Ë™]™[Ë˜Ú[™ÙOË››ÝYžJ\Ë˜Ý\œ™[
_XY\[™[
Ê^Ý\Ë™\[™[ß
\Ë™\[™[Ï[™]ÈÙ]
K\Ë™\[™[Ë˜Y
Ê_\™[[Ý™Q\[™[
Ê^Ý\Ë™\[™[É‰\Ë™\[™[Ë™[]JÊ_YÙ]

^Ü™]\›ˆ\Ë˜Ý\œ™[YÙ]™]š[Ý\Ê
^Ü™]\›ˆ\Ëœ™]ŸYÙ]™[ØÚ]J
^ØÛÛœÝÏ[ÙK››ÝÊ
NÚYŠ]\Ë˜Ø[•˜XÚÕ™[ØÚ]_\Ëœ™]‘œ˜[YU˜[YOOO]›ÚYË]\Ë\]Y]“Ü
\™]\›ˆØÛÛœÝSX]›Z[Š\Ë\]Y]]\Ëœ™]•\]Y]Ü
NÜ™]\›ˆJ\œÙQ›Ø]
\Ë˜Ý\œ™[
K\\œÙQ›Ø]
\Ëœ™]‘œ˜[YU˜[YJKŠ_\Ý\
Ê^Ü™]\›ˆ\ËœÝÜ

K™]È›ÛZ\ÙJOžÝ\Ëš\Ð[š[X]YHL\Ë˜[š[X][Û\ÊŠK\Ë™]™[Ë˜[š[X][Û”Ý\	‰\Ë™]™[Ë˜[š[X][Û”Ý\››ÝYžJ
_JK[Š

OOžÝ\Ë™]™[Ë˜[š[X][ÛÛÛ\]I‰\Ë™]™[Ë˜[š[X][ÛÛÛ\]K››ÝYžJ
K\Ë˜ÛX\[š[X][ÛŠ
_J_\ÝÜ

^Ý\Ë˜[š[X][Û‰‰Š\Ë˜[š[X][Û‹œÝÜ

K\Ë™]™[Ë˜[š[X][ÛØ[˜Ù[	‰\Ë™]™[Ë˜[š[X][ÛØ[˜Ù[››ÝYžJ
JK\Ë˜ÛX\[š[X][ÛŠ
_Z\Ð[š[X][™Ê
^Ü™]\›ˆH]\Ë˜[š[X][ÛŸXÛX\[š[X][ÛŠ
^Ù[]H\Ë˜[š[X][ÛŸY\Ý›ÞJ
^Ý\Ë™\[™[ÏË˜ÛX\Š
K\Ë™]™[Ë™\Ý›ÞOË››ÝYžJ
K\Ë˜ÛX\“\Ý[™\œÊ
K\ËœÝÜ

K\ËœÝÜ\ÜÚ]™QY™™XÝ	‰\ËœÝÜ\ÜÚ]™QY™™XÝ

__Y[˜Ý[ÛˆJKÊ^Ü™]\›ˆ™]ÈØŠKÊ_Y[˜Ý[Ûˆ™ÊKÊ^ÚYŠOËš[š\š]	‰œÊ^ØÛÛœÝÚ[š\š]œ‹‹‹›ßOZNÜ™]\›žË‹‹œË‹‹›ß_\™]\›ˆ_Y[˜Ý[ÛˆXÊKÊ^ØÛÛœÝZOË–Ü×OÏÚOË™Y˜][ÏÚNÜ™]\›ˆˆOOZOÚ™Ê‹JNœŸXÛÛœÝ˜^Ý\NˆœÜš[™È‹ÝY™›™\ÜÎL[\[™ÎŒK™\ÝÜYYŒLKXZOOŠÝ\NˆœÜš[™È‹ÝY™›™\ÜÎML[\[™ÎšOOOLÌŠ“X]œÜ\
ML
NŒÌ™\ÝÜYYŒLJK˜^Ý\NˆšÙ^Yœ˜[Y\È‹\˜][ÛŽ‹ŽK˜^Ý\NˆšÙ^Yœ˜[Y\È‹X\ÙN–ËŒKŒKŒÍKWK\˜][ÛŽ‹ŒßKØJKÚÙ^Yœ˜[Y\ÎœßJOOœË›[™ÝŒÕ˜ŽœKš\ÊJOÚKœÝ\ÕÚ]
œØØ[HŠOÕXŠÖÌWJNž˜Ž˜‹[™]ÈÙ]
ÈÚ[ˆ‹™[^H‹™[^PÚ[™[ˆ‹œÝYÙÙ\Ú[™[ˆ‹œÝYÙÙ\‘\™XÝ[Ûˆ‹œ™\X]‹œ™\X]\H‹œ™\X][^H‹™œ›ÛH‹™[\ÙY—JNÙ[˜Ý[ÛˆØŠJ^Ù›ÜŠÛÛœÝÈ[ˆJZYŠS‹š\ÊÊJ\™]\›ˆLÜ™]\›ˆL_XÛÛœÝJKË‹Ï^ßKË
OOšOžØÛÛœÝORXÊËJ_ßK^K™[^_Ë™[^_Û]Ù[\ÙYœLO[ÎÜ\QYJ
NØÛÛœÝ^ÚÙ^Yœ˜[Y\Î\œ˜^Kš\Ð\œ˜^JŠOÜŽ–Û[—KX\ÙNˆ™X\ÙSÝ]‹™[ØÚ]NœË™Ù]™[ØÚ]J
K‹‹žK[^N‹\Û•\]N•OžÜËœÙ]

KK›Û•\]I‰žK›Û•\]J
_KÛÛÛ\]NŠ
OOžÚ

KK›ÛÛÛ\]I‰žK›ÛÛÛ\]J
_K˜[YNšK[Ý[Û•˜[YNœË[[Y[™Ý›ÚY˜ßNÑØŠJ_Øš™XÝ˜\ÜÚYÛŠ‹ØŠKŠJK‹™\˜][Û‰‰Š‹™\˜][ÛQYJ‹™\˜][ÛŠJK‹œ™\X][^I‰Š‹œ™\X][^OQYJ‹œ™\X][^JJK‹™œ›ÛHOO]›ÚY	‰Š‹šÙ^Yœ˜[Y\ÖÌO]‹™œ›ÛJNÛ]HLNÚYŠ
‹\OOOHL_‹™\˜][ÛOOL	‰ˆ]‹œ™\X][^JI‰ŠXÊŠK‹™[^OOOL	‰ŠHL
JK
‹š[œÝ[[š[X][Ûœß‹œÚÚ\[š[X][ÛœßÏËœÚÝ[ÚÚ\[š[X][ÛœßKœÚÚ\[š[X][ÛœÊI‰ŠHLXÊŠK‹™[^OL
K‹˜[ÝÑ›][H^K\I‰ˆ^K™X\ÙK‰‰ˆY	‰œË™Ù]

HOO]›ÚY
^ØÛÛœÝP\Š‹šÙ^Yœ˜[Y\ËJNÚYŠOO]›ÚY
^Ó\]J

OOžÝ‹›Û•\]J
K‹›ÛÛÛ\]J
_JNÜ™]\›Ÿ_\™]\›ˆKš\ÔÞ[˜ÏÛ™]È\ŠŠN›™]È˜ŠŠ_KK×˜\—
KJÎŠ×ËWJÊ_
×ËWJÊKÊØK^KV—

IHË‹WJÊJW
KÝNÙ[˜Ý[ÛˆØŠJ^ØÛÛœÝÏR‹™^XÊJNÚYŠ\Ê\™]\›–ËNØÛÛœÝË‹Ë×O\ÎÜ™]\›–ØKIÜÏÛßX×_Y[˜Ý[ÛˆYÊKËLJ^ØÛÛœÝÛË×OZØŠJNÚYŠ[Ê\™]\›ŽØÛÛœÝ]Ú[™ÝË™Ù]ÛÛ\]YÝ[JÊK™Ù]›Ü\U˜[YJÊNÚYŠ
^ØÛÛœÝYš[J
NÜ™]\›ˆJ
OÜ\œÙQ›Ø]

Nš\™]\›ˆ˜ÊÊOÑYÊËËŠÌJN˜ßY[˜Ý[Ûˆœ
J^ØÛÛœÝÏVÞßKßWNÜ™]\›ˆOË˜[Y\Ë™›Ü‘XXÚ

‹ÊOOžÜÖÌVÛ×O\‹™Ù]

KÖÌWVÛ×O\‹™Ù]™[ØÚ]J
_JKßY[˜Ý[ÛˆYŠKË‹Ê^ÚYŠ\[ÙˆÏOH™[˜Ý[ÛˆŠ^ØÛÛœÝØËO^œ
ÊNÜÏ\ÊˆOO]›ÚYÜŽšK˜Ý\ÝÛKË
_ZYŠ\[ÙˆÏOHœÝš[™È‰‰ŠÏZK˜\šX[É‰šK˜\šX[ÖÜ×JK\[ÙˆÏOH™[˜Ý[ÛˆŠ^ØÛÛœÝØËO^œ
ÊNÜÏ\ÊˆOO]›ÚYÜŽšK˜Ý\ÝÛKË
_\™]\›ˆßY[˜Ý[ÛˆÚJKËŠ^ØÛÛœÝÏZK™Ù]›ÜÊ
NÜ™]\›ˆYŠËËˆOO]›ÚYÜŽ›Ë˜Ý\ÝÛKJ_XÛÛœÝYÏ[™]ÈÙ]
ÈÚY‹šZYÚ‹Ü‹›Y‹œšYÚ‹˜›ÝÛH‹‹‹›XWJK˜ÏZOO\œ˜^Kš\Ð\œ˜^JJNÙ[˜Ý[ÛˆXŠKËŠ^ÚKš\Õ˜[YJÊOÚK™Ù]˜[YJÊKœÙ]
ŠNšK˜Y˜[YJËJŠJ_Y[˜Ý[ÛˆXŠJ^Ü™]\›ˆ˜ÊJOÚVÚK›[™ÝLW_š_Y[˜Ý[ÛˆŠKÊ^ØÛÛœÝYÚJKÊNÛ]Ý˜[œÚ][Û‘[™›Ï^ßK˜[œÚ][ÛŽ˜Ï^ßK‹‹™O\ŸßNÙ^Ë‹‹™‹‹›ßNÙ›ÜŠÛÛœÝ[ˆ
^ØÛÛœÝO\XŠÚJNÖXŠKJ__XÛÛœÝYOZOOˆHJI‰šK™Ù]™[ØÚ]JNÙ[˜Ý[ÛˆŠJ^Ü™]\›ˆHJYJJI‰šK˜Y
_Y[˜Ý[ÛˆXÊKÊ^ØÛÛœÝZK™Ù]˜[YJÚ[Ú[™ÙHŠNÚYŠŠŠJ\™]\›ˆ‹˜Y
ÊNÚYŠ\‰‰”‹•Ú[Ú[™ÙJ^ØÛÛœÝÏ[™]È‹•Ú[Ú[™ÙJ˜]]ÈŠNÚK˜Y˜[YJÚ[Ú[™ÙH‹ÊKË˜Y
Ê__Y[˜Ý[Ûˆ™ŠJ^Ü™]\›ˆKœ™\XÙJÊÐKV—JKÙËÏO˜IÜËÓÝÙ\Ø\ÙJ
_X
_XÛÛœÝ˜H™œ˜[Y\\X\’Y‹ÏH™]KHŠÛ™Š˜ŠNÙ[˜Ý[ÛˆÙÊJ^Ü™]\›ˆKœ›ÜÖÑ×_Y[˜Ý[ÛˆØŠÜ›ÝXÝYÙ^\ÎšK™YYÐ[š[X][™ÎœßKŠ^ØÛÛœÝÏZKš\ÓÝÛ”›Ü\JŠI‰œÖÜ—HOOHLÜ™]\›ˆÖÜ—OHLKßY[˜Ý[ÛˆÙÊKËÙ[^NœL˜[œÚ][Û“Ý™\œšYN›Ë\N˜ßO^ßJ^Û]Ý˜[œÚ][ÛŽ™˜[œÚ][Û‘[™š‹‹ž_O\ÎØÛÛœÝZK™Ù]Y˜][˜[œÚ][ÛŠ
NÙYÚ™Ê
NžØÛÛœÝYËœ™YXÙS[Ý[Û‹YËœÚÚ\[š[X][ÛœÎÛÉ‰Š[ÊNØÛÛœÝV×KXÉ‰šK˜[š[X][Û”Ý]I‰šK˜[š[X][Û”Ý]K™Ù]Ý]J
VØ×KOYËœ]ÕI‰•K˜[š[X]Uš\ÝX[[[Y[
KK‹ŠNÙ›ÜŠÛÛœÝÈ[ˆJ^ØÛÛœÝZK™Ù]˜[YJËK›]\Ý˜[Y\ÖÐ×OÏÛ[
K^VÐ×NÚYŠOO]›ÚY	‰’ØŠÊJXÛÛ[YNØÛÛœÝÏ^Ù[^Nœ‹‹‹’XÊßKÊ_NÝ‰‰ŠËœÚÚ\[š[X][ÛœÏHL
NØÛÛœÝOR™Ù]

NÚYŠHOO]›ÚY	‰ˆRš\Ð[š[X][™Ê
I‰ˆP\œ˜^Kš\Ð\œ˜^JŠI‰•OO\I‰ˆQË™[ØÚ]J^Ó\]J

OO’œÙ]
ŠJNØÛÛ[Y_[]ÏHLNÚYŠÚ[™ÝË“[Ý[Û’[™Ù™[š[X][ÛŠ^ØÛÛœÝPÙÊJNÚYŠ
^ØÛÛœÝ]]Ú[™ÝË“[Ý[Û’[™Ù™[š[X][ÛŠË
NØ]OO[[	‰ŠËœÝ\[YOX]ÏHL
__QXÊKÊNØÛÛœÝÏ\ÏÚKœÚÝ[™YXÙS[Ý[ÛŽÒœÝ\
ŠË‹É‰“YËš\ÊÊOÞÝ\NˆL_N‘ËKÊJNØÛÛœÝR˜[š[X][ÛŽÖ‰‰˜‹œ\Ú
Š_ZYŠ
^ØÛÛœÝÏJ
OO“\]J

OOžÚ	‰–ŠK
_JNØ‹›[™ÝÔ›ÛZ\ÙK˜[
ŠK[ŠÊNÊ
_\™]\›ˆŸY[˜Ý[ÛˆXÊKË^ßJ^ØÛÛœÝÏYÚJKË‹\OOOH™^]ÚKœ™\Ù[˜ÙPÛÛ^Ë˜Ý\ÝÛN›ÚY
NÛ]Ý˜[œÚ][ÛŽ˜ÏZK™Ù]Y˜][˜[œÚ][ÛŠ
_ß_O[ßßNÜ‹˜[œÚ][Û“Ý™\œšYI‰ŠÏ\‹˜[œÚ][Û“Ý™\œšYJNØÛÛœÝ[ÏÊ
OO”›ÛZ\ÙK˜[
ÙÊKËŠJNŠ
OO”›ÛZ\ÙKœ™\ÛÛ™J
KZK˜\šX[Ú[™[‰‰šK˜\šX[Ú[™[‹œÚ^™OÊL
OOžØÛÛœÝÙ[^PÚ[™[ŽœLÝYÙÙ\Ú[™[Ž‹ÝYÙÙ\‘\™XÝ[ÛŽ˜ŸOXÎÜ™]\›ˆXŠKË‹‹Š_NŠ
OO”›ÛZ\ÙKœ™\ÛÛ™J
KÝÚ[Žž_OXÎÚYŠJ^ØÛÛœÝÞO^OOOH˜™Y›Ü™PÚ[™[ˆÖÙN–ÚNÜ™]\›ˆ

K[Š

OOœ

J_Y[ÙH™]\›ˆ›ÛZ\ÙK˜[
Ù

K
‹™[^JWJ_Y[˜Ý[ÛˆXŠKËLÏLÏLLK
^ØÛÛœÝOV×NÙ›ÜŠÛÛœÝÙˆK˜\šX[Ú[™[Š^››ÝYžJ[š[X][Û”Ý\‹ÊKKœ\Ú
XÊËË‹‹š[^NœŠÊ\[ÙˆÏOH™[˜Ý[ÛˆÌ›ÊJÐYÊK˜\šX[Ú[™[‹ËË
_JK[Š

OOž››ÝYžJ[š[X][ÛÛÛ\]H‹ÊJJNÜ™]\›ˆ›ÛZ\ÙK˜[
J_Y[˜Ý[Ûˆ˜ŠKË^ßJ^ÚK››ÝYžJ[š[X][Û”Ý\‹ÊNÛ]ÎÚYŠ\œ˜^Kš\Ð\œ˜^JÊJ^ØÛÛœÝÏ\Ë›X\
O“XÊKŠJNÛÏT›ÛZ\ÙK˜[
Ê_Y[ÙHYŠ\[ÙˆÏOHœÝš[™ÈŠ[ÏSXÊKËŠNÙ[Ù^ØÛÛœÝÏ]\[ÙˆÏOH™[˜Ý[ÛˆÙÚJKË‹˜Ý\ÝÛJNœÎÛÏT›ÛZ\ÙK˜[
ÙÊKËŠJ_\™]\›ˆË[Š

OOžÚK››ÝYžJ[š[X][ÛÛÛ\]H‹Ê_J_XÛÛœÝ˜^Ý\ÝšOOšOOOH˜]]È‹\œÙNšOOš_K™ÏZOOœÏOœË\Ý
JK™ÏVÙK]	KÛ‹KÌK˜—K\ZOO“™Ë™š[™
™ÊJJNÙ[˜Ý[ÛˆØŠJ^Ü™]\›ˆ\[ÙˆOOH›[X™\ˆÚOOOLšHOO[[ÚOOOH››Û™HŸOOOHŒŸ^JJNˆLXÛÛœÝ	[™]ÈÙ]
È˜œšYÚ™\ÜÈ‹˜ÛÛ˜\Ý‹œØ]\˜]H‹›ÜXÚ]H—JNÙ[˜Ý[ÛˆXŠJ^ØÛÛœÝÜË—OZKœÛXÙJLJKœÜ]
ŠŠNÚYŠÏOOH™›Ü\ÚYÝÈŠ\™]\›ˆNØÛÛœÝÛ×O\‹›X]Ú
ØÊ_×NÚYŠ[Ê\™]\›ˆNØÛÛœÝÏ\‹œ™\XÙJËˆŠNÛ]I‹š\ÊÊOÌNŒÜ™]\›ˆÈOO\‰‰Š
LL
KÊÈŠŠÙ
ØÊÈŠHŸXÛÛœÝÏK×ŠØK^‹WJŠW
Š×
KÙÝKÏ^Ë‹‹œYKÙ][š[X]X›S›Û™NšOOžØÛÛœÝÏZK›X]Ú
ÊNÜ™]\›ˆÏÜË›X\
XŠKš›Ú[ŠˆŠNš__KØÏ^Ë‹‹œYKÙ][š[X]X›S›Û™NšOOžØÛÛœÝÏ\YKœ\œÙJJNÜ™]\›ˆYK˜Ü™X]U˜[œÙ›Ü›Y\ŠJJË›X\
ÏO\[ÙˆÏOH›[X™\ˆÌ\[ÙˆÏOH›Øš™XÝÞË‹‹›Ë[NŒ_N›ÊJ__Kœ^Ë‹‹™K˜[œÙ›Ü›N“X]œ›Ý[™KTÏ^Ü›Ý]N™Û‹]›Ý][ÛŽ™Û‹›Ý]V™Û‹›Ý]VN™Û‹›Ý]VŽ™Û‹ØØ[N’›ØØ[V’›ØØ[VN’›ØØ[VŽ’›ÚÙ]Î™Û‹ÚÙ]Ö™Û‹ÚÙ]ÖN™Û‹\Ý[˜ÙN™]˜[œÛ]V™]˜[œÛ]VN™]˜[œÛ]VŽ™]™]N™]Ž™]\œÜXÝ]™N™]˜[œÙ›Ü›T\œÜXÝ]™N™]ÜXÚ]N“\ËÜšYÚ[–”ÜÜšYÚ[–N”ÜÜšYÚ[–Ž™]K^Ø›Ü™\•ÚY™]›Ü™\•ÜÚY™]›Ü™\”šYÚÚY™]›Ü™\›ÝÛUÚY™]›Ü™\“YÚY™]›Ü™\”˜Y]\Î™]›Ü™\•ÜY˜Y]\Î™]›Ü™\•ÜšYÚ˜Y]\Î™]›Ü™\›ÝÛTšYÚ˜Y]\Î™]›Ü™\›ÝÛSY˜Y]\Î™]ÚY™]X^ÚY™]ZYÚ™]X^ZYÚ™]Ü™]šYÚ™]›ÝÛN™]Y™][œÙ]™][œÙ]›ØÚÎ™][œÙ]›ØÚÔÝ\™][œÙ]›ØÚÑ[™™][œÙ][›[™N™][œÙ][›[™TÝ\™][œÙ][›[™Q[™™]Y[™Î™]Y[™ÕÜ™]Y[™ÔšYÚ™]Y[™Ð›ÝÛN™]Y[™ÓY™]Y[™Ð›ØÚÎ™]Y[™Ð›ØÚÔÝ\™]Y[™Ð›ØÚÑ[™™]Y[™Ò[›[™N™]Y[™Ò[›[™TÝ\™]Y[™Ò[›[™Q[™™]X\™Ú[Ž™]X\™Ú[•Ü™]X\™Ú[”šYÚ™]X\™Ú[›ÝÛN™]X\™Ú[“Y™]X\™Ú[›ØÚÎ™]X\™Ú[›ØÚÔÝ\™]X\™Ú[›ØÚÑ[™™]X\™Ú[’[›[™N™]X\™Ú[’[›[™TÝ\™]X\™Ú[’[›[™Q[™™]›ÛÚ^™N™]˜XÚÙÜ›Ý[™ÜÚ][Û–™]˜XÚÙÜ›Ý[™ÜÚ][Û–N™]‹‹™TË’[™^•œš[ÜXÚ]N“\ËÝ›ÚÙSÜXÚ]N“\Ë[SØÝ]™\Î•œK”Ï^Ë‹‹œ‹ÛÛÜŽœ]˜XÚÙÜ›Ý[™ÛÛÜŽœ]Ý][™PÛÛÜŽœ]š[œ]Ý›ÚÙNœ]›Ü™\ÛÛÜŽœ]›Ü™\•ÜÛÛÜŽœ]›Ü™\”šYÚÛÛÜŽœ]›Ü™\›ÝÛPÛÛÜŽœ]›Ü™\“YÛÛÜŽœ]š[\Ž‘ËÙXšÚ]š[\Ž‘ËX\ÚÎØËÙXšÚ]X\ÚÎØßKÙÏZOO›”ÖÚWKTÏ[™]ÈÙ]
ÑËØ×JNÙ[˜Ý[Ûˆ™ÊKÊ^Û]SÙÊJNÜ™]\›ˆTËš\ÊŠ_
\YJK‹™Ù][š[X]X›S›Û™OÜ‹™Ù][š[X]X›S›Û™JÊN›ÚYXÛÛœÝTÏ[™]ÈÙ]
È˜]]È‹››Û™H‹Œ—JNÙ[˜Ý[ÛˆÔÊKËŠ^Û]ÏLÎÙ›ÜŠÛÏK›[™Ý	‰ˆXÎÊ^ØÛÛœÝZVÛ×NÝ\[ÙˆOHœÝš[™È‰‰ˆXTËš\Ê
I‰™˜J
K˜[Y\Ë›[™Ý	‰ŠÏZVÛ×JKÊÊßZYŠÉ‰œŠY›ÜŠÛÛœÝÙˆÊZVÙO^™Ê‹Ê_XÛ\ÜÈÈ^[™È	ÞØÛÛœÝXÝÜŠË‹ËË
^ÜÝ\\ŠË‹ËËL
_\™XYÙ^Yœ˜[Y\Ê
^ØÛÛœÝÝ[œ™\ÛÛ™YÙ^Yœ˜[Y\ÎœË[[Y[œ‹˜[YN›ßO]\ÎÚYŠ\Ÿ\‹˜Ý\œ™[
\™]\›ŽÜÝ\\‹œ™XYÙ^Yœ˜[Y\Ê
NÙ›ÜŠ]LÝË›[™ÝÝŠÊÊ^Û]\ÖÝ—NÚYŠ\[ÙˆOHœÝš[™È‰‰ŠX‹š[J
K˜ÊŠJJ^ØÛÛœÝQYÊ‹‹˜Ý\œ™[
NÕOO]›ÚY	‰ŠÖÝ—OU
KOO\Ë›[™ÝLI‰Š\Ë™š[˜[Ù^Yœ˜[YOXŠ__ZYŠ\Ëœ™\ÛÛ™S›Û™RÙ^Yœ˜[Y\Ê
KSYËš\ÊÊ_Ë›[™ÝOOLŠ\™]\›ŽØÛÛœÝØËO\ËU\
ÊKOU\

KXœ
ÊKXœ

NÚYŠOO\	‰œ[–Û×J^Ý\Ë›™YYÓYX\Ý\™[Y[HLÜ™]\›ŸZYŠOO^JZYŠÜ

I‰Ü
JJY›ÜŠ]LÝË›[™ÝÝŠÊÊ^ØÛÛœÝ\ÖÝ—NÝ\[ÙˆOHœÝš[™È‰‰ŠÖÝ—O\\œÙQ›Ø]
ŠJ_Y[ÙH[–Û×I‰Š\Ë›™YYÓYX\Ý\™[Y[HL
_\™\ÛÛ™S›Û™RÙ^Yœ˜[Y\Ê
^ØÛÛœÝÝ[œ™\ÛÛ™YÙ^Yœ˜[Y\ÎœË˜[YNœŸO]\ËÏV×NÙ›ÜŠ]ÏLØÏË›[™ÝØÊÊÊJÖØ×OOO[[ØŠÖØ×JJI‰›Ëœ\Ú
ÊNÛË›[™Ý	‰œÔÊËËŠ_[YX\Ý\™R[š]X[Ý]J
^ØÛÛœÝÙ[[Y[œË[œ™\ÛÛ™YÙ^Yœ˜[Y\Îœ‹˜[YN›ßO]\ÎÚYŠ\ß\Ë˜Ý\œ™[
\™]\›ŽÛÏOOHšZYÚ‰‰Š\ËœÝ\Ü[™YØÜ›ÛO]Ú[™ÝËœYÙVSÙ™œÙ]
K\Ë›YX\Ý\™YÜšYÚ[\[–Û×JË›YX\Ý\™UšY]ÜÜ›Þ

KÚ[™ÝË™Ù]ÛÛ\]YÝ[JË˜Ý\œ™[
JK–ÌO]\Ë›YX\Ý\™YÜšYÚ[ŽØÛÛœÝÏ\–Ü‹›[™ÝLWNØÈOO]›ÚY	‰œË™Ù]˜[YJËÊKš[\
ËLJ_[YX\Ý\™Q[™Ý]J
^ØÛÛœÝÙ[[Y[œË˜[YNœ‹[œ™\ÛÛ™YÙ^Yœ˜[Y\Î›ßO]\ÎÚYŠ\ß\Ë˜Ý\œ™[
\™]\›ŽØÛÛœÝÏ\Ë™Ù]˜[YJŠNØÉ‰˜Ëš[\
\Ë›YX\Ý\™YÜšYÚ[‹LJNØÛÛœÝ[Ë›[™ÝLK[ÖÙNÛÖÙO\[–Ü—JË›YX\Ý\™UšY]ÜÜ›Þ

KÚ[™ÝË™Ù]ÛÛ\]YÝ[JË˜Ý\œ™[
JKOO[[	‰\Ë™š[˜[Ù^Yœ˜[YOOO]›ÚY	‰Š\Ë™š[˜[Ù^Yœ˜[YOZ
K\Ëœ™[[Ý™Y˜[œÙ›Ü›\ÏË›[™Ý	‰\Ëœ™[[Ý™Y˜[œÙ›Ü›\Ë™›Ü‘XXÚ

ÞKJOOžÜË™Ù]˜[YJJKœÙ]

_JK\Ëœ™\ÛÛ™S›Û™RÙ^Yœ˜[Y\Ê
__XÛÛœÝYVÈ˜›Ü™\•ÜY˜Y]\È‹˜›Ü™\•ÜšYÚ˜Y]\È‹˜›Ü™\›ÝÛTšYÚ˜Y]\È‹˜›Ü™\›ÝÛSY˜Y]\È—NÙ[˜Ý[ÛˆYÊKËŠ^ÚYŠOO[[
\™]\›–×NÚYŠH[œÝ[˜Ù[Ùˆ]™[\™Ù]
\™]\›–ÚWNÚYŠ\[ÙˆOOHœÝš[™ÈŠ^Û]ÏYØÝ[Y[ØÛÛœÝÏ\Ë–ÚWOÏÛËœ]Y\žTÙ[XÝÜ[
JNÜ™]\›ˆÏÐ\œ˜^K™œ›ÛJÊN–×_\™]\›ˆ\œ˜^K™œ›ÛJJK™š[\ŠÏO›ÈO[[
_XÛÛœÝØÏJKÊOOœÉ‰\[ÙˆOOH›[X™\ˆÜË˜[œÙ›Ü›JJNšNÙ[˜Ý[ÛˆœŠJ^Ü™]\›ˆÞJJI‰ˆ›Ù™œÙ]ZYÚš[ˆI‰ˆJ›ÝÛ™\”Õ‘Ñ[[Y[š[ˆJ_XÛÛœÝÜØÚY[NœÙŸOYYÊ]Y]YSZXÜ›Ý\ÚËLJKÙO^ÞˆLKNˆL_NÙ[˜Ý[Ûˆ™Ê
^Ü™]\›ˆÙKžÙKž_Y[˜Ý[Ûˆ”ÊJ^Ü™]\›ˆOOOHžŸOOOHžHÚÙVÚWOÛ[ŠÙVÚWOHL

OOžÚÙVÚWOHL_JNšÙKžÙKžOÛ[ŠÙKžZÙKžOHL

OOžÚÙKžZÙKžOHL_J_Y[˜Ý[Ûˆ™ÊKÊ^ØÛÛœÝUYÊJKÏ[™]ÈX›ÜÛÛ›Û\‹Ï^Ü\ÜÚ]™NˆL‹‹œËÚYÛ˜[›ËœÚYÛ˜[NÜ™]\›–Ü‹Ë

OO›Ë˜X›Ü

W_Y[˜Ý[ÛˆÔÊJ^Ü™]\›ˆJKœÚ[\•\OOOHÝXÚŸ™Ê
J_Y[˜Ý[ÛˆTÊKË^ßJ^ØÛÛœÝÛËËOP™ÊKŠNÜ™]\›ˆË™›Ü‘XXÚ
OžÛ]OHLKHLKØÛÛœÝJ
OOžÚœ™[[Ý™Q]™[\Ý[™\ŠœÚ[\›X]™H‹Ê_KUOžÜ	‰Š
ŠK]›ÚY
KŠ
_KUOžÞOHLKÚ[™ÝËœ™[[Ý™Q]™[\Ý[™\ŠœÚ[\\‹
KÚ[™ÝËœ™[[Ý™Q]™[\Ý[™\ŠœÚ[\˜Ø[˜Ù[‹
K	‰ŠHLKŠŠJ_KOJ
OOžÞOHLÚ[™ÝË˜Y]™[\Ý[™\ŠœÚ[\\‹ÊKÚ[™ÝË˜Y]™[\Ý[™\ŠœÚ[\˜Ø[˜Ù[‹Ê_KÏUOžÚYŠ‹œÚ[\•\HOOHÝXÚŠ^ÚYŠJ^ÞHLÜ™]\›ŸXŠŠ__KUOžÚYŠ[ÔÊŠJ\™]\›ŽÞHLNØÛÛœÝÏ\ÊŠNÝ\[ÙˆÏOH™[˜Ý[Ûˆ‰‰ŠQË˜Y]™[\Ý[™\ŠœÚ[\›X]™H‹ËÊJ_NÚ˜Y]™[\Ý[™\ŠœÚ[\™[\ˆ‹ÊK˜Y]™[\Ý[™\ŠœÚ[\™ÝÛˆ‹KÊ_JKXÛÛœÝÙÏJKÊOOœÏÚOOO\ÏÈL—ÙÊKËœ\™[[[Y[
NˆLKZOOšKœÚ[\•\OOOH›[Ý\ÙHÝ\[ÙˆK˜]ÛˆOH›[X™\ˆŸK˜]ÛLšKš\Ôš[X\žHOOHLKÔÏ[™]ÈÙ]
È•UÓˆ‹’S”U‹”ÑSPÕ‹•VT‘PH‹H—JNÙ[˜Ý[Ûˆ”ÊJ^Ü™]\›ˆÔËš\ÊKYÓ˜[YJ_Kš\ÐÛÛ[Y]X›OOOHLXÛÛœÝÏ[™]ÈÙ]
È’S”U‹”ÑSPÕ‹•VT‘PH—JNÙ[˜Ý[ÛˆÊJ^Ü™]\›ˆËš\ÊKYÓ˜[YJ_Kš\ÐÛÛ[Y]X›OOOHLXÛÛœÝ\[™]ÈÙXZÔÙ]Ù[˜Ý[Ûˆœ
J^Ü™]\›ˆÏOžÜËšÙ^OOOH‘[\ˆ‰‰šJÊ__Y[˜Ý[ÛˆXÊKÊ^ÚK™\Ü]Ú]™[
™]ÈÚ[\‘]™[
œÚ[\ˆŠÜËÚ\Ôš[X\žNˆLX˜›\ÎˆLJJ_XÛÛœÝTÏJKÊOOžØÛÛœÝZK˜Ý\œ™[\™Ù]ÚYŠ\Š\™]\›ŽØÛÛœÝÏPœ


OOžÚYŠ\‹š\ÊŠJ\™]\›ŽÙXÊ‹™ÝÛˆŠNØÛÛœÝÏPœ


OOžÙXÊ‹\Š_JKJ
OO™XÊ‹˜Ø[˜Ù[ŠNÜ‹˜Y]™[\Ý[™\ŠšÙ^]\‹ËÊK‹˜Y]™[\Ý[™\Š˜›\ˆ‹Ê_JNÜ‹˜Y]™[\Ý[™\ŠšÙ^YÝÛˆ‹ËÊK‹˜Y]™[\Ý[™\Š˜›\ˆ‹

OOœ‹œ™[[Ý™Q]™[\Ý[™\ŠšÙ^YÝÛˆ‹ÊKÊ_NÙ[˜Ý[ÛˆÜ
J^Ü™]\›ˆŠJI‰ˆU™Ê
_XÛÛœÝ[™]ÈÙXZÔÙ]Ù[˜Ý[ÛˆÊKË^ßJ^ØÛÛœÝÛËËOP™ÊKŠK^OOžØÛÛœÝ^K˜Ý\œ™[\™Ù]ÚYŠWÜ
J_š\ÊJJ\™]\›ŽÚ\‹˜Y

K‹œÝÜ›ÜYØ][Û‰‰“˜Y
JNØÛÛœÝ\ÊJK^Ë‹‹˜ËØ\\™NˆLKJË
OOžÝÚ[™ÝËœ™[[Ý™Q]™[\Ý[™\ŠœÚ[\\‹ŠKÚ[™ÝËœ™[[Ý™Q]™[\Ý[™\ŠœÚ[\˜Ø[˜Ù[‹KŠK\‹š\Ê
I‰š\‹™[]J
KÜ
ÊI‰\[ÙˆOH™[˜Ý[Ûˆ‰‰œ
ËÜÝXØÙ\ÜÎ’J_KPÏOžØŠËOO]Ú[™ÝßOOYØÝ[Y[‹\ÙQÛØ˜[\™Ù]ÙÊË\™Ù]
J_KOPÏOžØŠËLJ_NÝÚ[™ÝË˜Y]™[\Ý[™\ŠœÚ[\\‹ŠKÚ[™ÝË˜Y]™[\Ý[™\ŠœÚ[\˜Ø[˜Ù[‹KŠ_NÜ™]\›ˆË™›Ü‘XXÚ
OOžÊ‹\ÙQÛØ˜[\™Ù]ÝÚ[™ÝÎžJK˜Y]™[\Ý[™\ŠœÚ[\™ÝÛˆ‹ÊKœŠJI‰ŠK˜Y]™[\Ý[™\Š™›ØÝ\È‹O›TÊÊJKY”ÊJI‰ˆ^Kš\Ð]šX]JXš[™^ŠI‰ŠKX’[™^L
J_JKY[˜Ý[Ûˆ™ŠJ^Ü™]\›ˆÞJJI‰ˆ›ÝÛ™\”Õ‘Ñ[[Y[š[ˆ_XÛÛœÝ\[™]ÈÙXZÓX\Û]ÜŽØÛÛœÝÏJKËŠOOŠËÊOO˜É‰˜ÖÌOØÖÌVÚJÈ”Ú^™H—Nœ™ŠÊI‰ˆ™Ù]›Þš[ˆÏÛË™Ù]›Þ

VÜ×N›ÖÜ—KTÏSÊš[›[™H‹ÚY‹›Ù™œÙ]ÚYŠKÔÏSÊ˜›ØÚÈ‹šZYÚ‹›Ù™œÙ]ZYÚŠNÙ[˜Ý[ÛˆÊÝ\™Ù]šK›Ü™\›ÞÚ^™NœßJ^Ø\‹™Ù]
JOË™›Ü‘XXÚ
OžÜŠKÙÙ]ÚY

^Ü™]\›ˆTÊKÊ_KÙ]ZYÚ

^Ü™]\›ˆÔÊKÊ__J_J_Y[˜Ý[Ûˆ”ÊJ^ÚK™›Ü‘XXÚ
Ê_Y[˜Ý[Ûˆ”Ê
^Ý\[Ùˆ™\Ú^™SØœÙ\™\ˆHŸ
Ü[™]È™\Ú^™SØœÙ\™\Š”ÊJ_Y[˜Ý[ÛˆÔÊKÊ^ÜÜŸ”Ê
NØÛÛœÝUYÊJNÜ™]\›ˆ‹™›Ü‘XXÚ
ÏOžÛ]ÏX\‹™Ù]
ÊNØß
Ï[™]ÈÙ]\‹œÙ]
ËÊJKË˜Y
ÊKÜË›ØœÙ\™JÊ_JK

OOžÜ‹™›Ü‘XXÚ
ÏOžØÛÛœÝÏX\‹™Ù]
ÊNØÏË™[]JÊKÏËœÚ^™_ÜË[›ØœÙ\™JÊ_J__XÛÛœÝ[™]ÈÙ]Û]˜NÙ[˜Ý[ÛˆÊ
^Ü˜OJ
OOžØÛÛœÝO^ÙÙ]ÚY

^Ü™]\›ˆÚ[™ÝËš[›™\•ÚYKÙ]ZYÚ

^Ü™]\›ˆÚ[™ÝËš[›™\’ZYÚ_NÛ‹™›Ü‘XXÚ
ÏOœÊJJ_KÚ[™ÝË˜Y]™[\Ý[™\Šœ™\Ú^™H‹˜J_Y[˜Ý[ÛˆTÊJ^Ü™]\›ˆ‹˜Y
JK˜_Ê
K

OOžÛ‹™[]JJK[‹œÚ^™I‰\[Ùˆ˜OOH™[˜Ý[Ûˆ‰‰ŠÚ[™ÝËœ™[[Ý™Q]™[\Ý[™\Šœ™\Ú^™H‹˜JK˜O]›ÚY
__Y[˜Ý[ÛˆÜ
KÊ^Ü™]\›ˆ\[ÙˆOOH™[˜Ý[ÛˆÐTÊJN”ÔÊKÊ_Y[˜Ý[Ûˆ”ÊJ^Ü™]\›ˆ™ŠJI‰šKYÓ˜[YOOOHœÝ™ÈŸXÛÛœÝTÏVË‹‹“™Ë]YWKTÏZOO‘TË™š[™
™ÊJJKJ
OOŠÝ˜[œÛ]NŒØØ[NŒKÜšYÚ[ŽŒÜšYÚ[”Ú[ŒJKØOJ
OOŠÞ’

KN’

_JKÜJ
OOŠÛZ[ŽŒX^ŒJKÝJ
OOŠÞšÜ

KNšÜ

_JKÏ[™]ÈÙXZÓX\Ù[˜Ý[ÛˆœŠJ^Ü™]\›ˆHOO[[	‰\[ÙˆOOH›Øš™XÝ‰‰\[ÙˆKœÝ\OH™[˜Ý[ÛˆŸY[˜Ý[ÛˆÊJ^Ü™]\›ˆ\[ÙˆOOHœÝš[™ÈŸ\œ˜^Kš\Ð\œ˜^JJ_XÛÛœÝÙVÈ˜[š[X]H‹Ú[R[•šY]È‹Ú[Q›ØÝ\È‹Ú[RÝ™\ˆ‹Ú[U\‹Ú[Q˜YÈ‹™^]—KYVÈš[š]X[‹‹‹›Ù—NÙ[˜Ý[Ûˆ\ŠJ^Ü™]\›ˆœŠK˜[š[X]J_Y‹œÛÛYJÏO‘ÊVÜ×JJ_Y[˜Ý[ÛˆÙÊJ^Ü™]\›ˆHJ\ŠJ_K˜\šX[Ê_Y[˜Ý[ÛˆÔÊKËŠ^Ù›ÜŠÛÛœÝÈ[ˆÊ^ØÛÛœÝÏ\ÖÛ×K\–Û×NÚYŠYJÊJZK˜Y˜[YJËÊNÙ[ÙHYŠYJ
JZK˜Y˜[YJËJËÛÝÛ™\Žš_JJNÙ[ÙHYŠOOXÊZYŠKš\Õ˜[YJÊJ^ØÛÛœÝZK™Ù]˜[YJÊNÚ›]™TÝ[OOOHLÚš[\
ÊNšš\Ð[š[X]YœÙ]
Ê_Y[Ù^ØÛÛœÝZK™Ù]Ý]XÕ˜[YJÊNÚK˜Y˜[YJËJOO]›ÚYÚ˜ËÛÝÛ™\Žš_JJ__Y›ÜŠÛÛœÝÈ[ˆŠ\ÖÛ×OOO]›ÚY	‰šKœ™[[Ý™U˜[YJÊNÜ™]\›ˆßXÛÛœÝ˜Ï^ØÝ\œ™[›[KÏ^ØÝ\œ™[ˆL_KÔÏ]\[ÙˆÚ[™ÝÏHŽÙ[˜Ý[Ûˆ”Ê
^ÚYŠË˜Ý\œ™[HLH]ÔÊZYŠÚ[™ÝË›X]ÚYYXJ^ØÛÛœÝO]Ú[™ÝË›X]ÚYYXJŠ™Y™\œË\™YXÙY[[Ý[ÛŠHŠKÏJ
OO”˜Ë˜Ý\œ™[ZK›X]Ú\ÎÚK˜Y]™[\Ý[™\Š˜Ú[™ÙH‹ÊKÊ
_Y[ÙH˜Ë˜Ý\œ™[HL_XÛÛœÝ\VÈ[š[X][Û”Ý\‹[š[X][ÛÛÛ\]H‹•\]H‹™Y›Ü™S^[Ý]YX\Ý\™H‹“^[Ý]YX\Ý\™H‹“^[Ý][š[X][Û”Ý\‹“^[Ý][š[X][ÛÛÛ\]H—NÛ]\^ßNÙ[˜Ý[ÛˆÙÊJ^Þ\Z_Y[˜Ý[Ûˆ”Ê
^Ü™]\›ˆ\ŸXÛ\ÜÈÔÞÜØÜ˜\S[Ý[Û•˜[Y\Ñœ›ÛT›ÜÊË‹Ê^Ü™]\›žß_XÛÛœÝXÝÜŠÜ\™[œË›ÜÎœ‹™\Ù[˜ÙPÛÛ^›Ë™YXÙY[Ý[ÛÛÛ™šYÎ˜ËÚÚ\[š[X][ÛœÎ™›ØÚÒ[š]X[[š[X][ÛŽšš\ÝX[Ý]Nž_K^ßJ^Ý\Ë˜Ý\œ™[[[\Ë˜Ú[™[[™]ÈÙ]\Ëš\Õ˜\šX[›ÙOHLK\Ëš\ÐÛÛ›Û[™Õ˜\šX[ÏHLK\ËœÚÝ[™YXÙS[Ý[Û[[\ËœÚÝ[ÚÚ\[š[X][ÛœÏHLK\Ë˜[Y\Ï[™]ÈX\\Ë’Ù^Yœ˜[YT™\ÛÛ™\IË\Ë™™X]\™\Ï^ßK\Ë˜[YTÝXœØÜš\[ÛœÏ[™]ÈX\\Ëœ™]“[Ý[Û•˜[Y\Ï^ßK\Ëš\Ð™Y[“[Ý[YHLK\Ë™]™[Ï^ßK\Ëœ›Ü]™[ÝXœØÜš\[ÛœÏ^ßK\Ë››ÝYžU\]OJ
OO\Ë››ÝYžJ•\]H‹\Ë›]\Ý˜[Y\ÊK\Ëœ™[™\J
OOžÝ\Ë˜Ý\œ™[	‰Š\ËšYÙÙ\Z[

K\Ëœ™[™\’[œÝ[˜ÙJ\Ë˜Ý\œ™[\Ëœ™[™\”Ý]K\Ëœ›ÜËœÝ[K\Ëœ›Ú™XÝ[ÛŠJ_K\Ëœ™[™\”ØÚY[Y]L\ËœØÚY[T™[™\J
OOžØÛÛœÝO[ÙK››ÝÊ
NÝ\Ëœ™[™\”ØÚY[Y]I‰Š\Ëœ™[™\”ØÚY[Y]UKœ™[™\Š\Ëœ™[™\‹LKL
J_NØÛÛœÝÛ]\Ý˜[Y\Îœ™[™\”Ý]NŸO^NÝ\Ë›]\Ý˜[Y\Ï\\Ë˜˜\ÙU\™Ù]^Ë‹‹œK\Ëš[š]X[˜[Y\Ï\‹š[š]X[ÞË‹‹œNžßK\Ëœ™[™\”Ý]O]‹\Ëœ\™[\Ë\Ëœ›ÜÏ\‹\Ëœ™\Ù[˜ÙPÛÛ^[Ë\Ë™\\ÏÜË™\
ÌNŒ\Ëœ™YXÙY[Ý[ÛÛÛ™šYÏXË\ËœÚÚ\[š[X][ÛœÐÛÛ™šYÏY\Ë›Ü[ÛœÏ^\Ë˜›ØÚÒ[š]X[[š[X][ÛHHZ\Ëš\ÐÛÛ›Û[™Õ˜\šX[ÏQ\ŠŠK\Ëš\Õ˜\šX[›ÙOQÙÊŠK\Ëš\Õ˜\šX[›ÙI‰Š\Ë˜\šX[Ú[™[[™]ÈÙ]
K\Ë›X[X[P[š[X]SÛ“[Ý[HHJÉ‰œË˜Ý\œ™[
NØÛÛœÝÝÚ[Ú[™ÙN˜‹‹‹•O]\ËœØÜ˜\S[Ý[Û•˜[Y\Ñœ›ÛT›ÜÊ‹ßK\ÊNÙ›ÜŠÛÛœÝH[ˆ
^ØÛÛœÝÏUÕWNÜÕWHOO]›ÚY	‰šYJÊI‰ËœÙ]
ÕWJ__[[Ý[
Ê^ÚYŠ\Ëš\Ð™Y[“[Ý[Y
Y›ÜŠÛÛœÝˆ[ˆ\Ëš[š]X[˜[Y\Ê]\Ë˜[Y\Ë™Ù]
ŠOËš[\
\Ëš[š]X[˜[Y\ÖÜ—JK\Ë›]\Ý˜[Y\ÖÜ—O]\Ëš[š]X[˜[Y\ÖÜ—NÝ\Ë˜Ý\œ™[\ËËœÙ]
Ë\ÊK\Ëœ›Ú™XÝ[Û‰‰ˆ]\Ëœ›Ú™XÝ[Û‹š[œÝ[˜ÙI‰\Ëœ›Ú™XÝ[Û‹›[Ý[
ÊK\Ëœ\™[	‰\Ëš\Õ˜\šX[›ÙI‰ˆ]\Ëš\ÐÛÛ›Û[™Õ˜\šX[É‰Š\Ëœ™[[Ý™Qœ›ÛU˜\šX[™YO]\Ëœ\™[˜Y˜\šX[Ú[
\ÊJK\Ë˜[Y\Ë™›Ü‘XXÚ

‹ÊOO\Ë˜š[™Ó[Ý[Û•˜[YJËŠJK\Ëœ™YXÙY[Ý[ÛÛÛ™šYÏOOH›™]™\ˆÝ\ËœÚÝ[™YXÙS[Ý[ÛHLN\Ëœ™YXÙY[Ý[ÛÛÛ™šYÏOOH˜[Ø^\ÈÝ\ËœÚÝ[™YXÙS[Ý[ÛHLŠË˜Ý\œ™[”Ê
K\ËœÚÝ[™YXÙS[Ý[ÛT˜Ë˜Ý\œ™[
K\ËœÚÝ[ÚÚ\[š[X][ÛœÏ]\ËœÚÚ\[š[X][ÛœÐÛÛ™šYÏÏÈLK\Ëœ\™[Ë˜YÚ[
\ÊK\Ë\]J\Ëœ›ÜË\Ëœ™\Ù[˜ÙPÛÛ^
K\Ëš\Ð™Y[“[Ý[YHL][›[Ý[

^Ý\Ëœ›Ú™XÝ[Û‰‰\Ëœ›Ú™XÝ[Û‹[›[Ý[

K›Š\Ë››ÝYžU\]JK›Š\Ëœ™[™\ŠK\Ë˜[YTÝXœØÜš\[ÛœË™›Ü‘XXÚ
ÏOœÊ
JK\Ë˜[YTÝXœØÜš\[ÛœË˜ÛX\Š
K\Ëœ™[[Ý™Qœ›ÛU˜\šX[™YI‰\Ëœ™[[Ý™Qœ›ÛU˜\šX[™YJ
K\Ëœ\™[Ëœ™[[Ý™PÚ[
\ÊNÙ›ÜŠÛÛœÝÈ[ˆ\Ë™]™[Ê]\Ë™]™[ÖÜ×K˜ÛX\Š
NÙ›ÜŠÛÛœÝÈ[ˆ\Ë™™X]\™\Ê^ØÛÛœÝ]\Ë™™X]\™\ÖÜ×NÜ‰‰Š‹[›[Ý[

K‹š\Ó[Ý[YHLJ_]\Ë˜Ý\œ™[[[XYÚ[
Ê^Ý\Ë˜Ú[™[‹˜Y
ÊK\Ë™[\š[™ÐÚ[™[ÏÊ\Ë™[\š[™ÐÚ[™[[™]ÈÙ]
K\Ë™[\š[™ÐÚ[™[‹˜Y
Ê_\™[[Ý™PÚ[
Ê^Ý\Ë˜Ú[™[‹™[]JÊK\Ë™[\š[™ÐÚ[™[‰‰\Ë™[\š[™ÐÚ[™[‹™[]JÊ_Xš[™Ó[Ý[Û•˜[YJËŠ^ÚYŠ\Ë˜[YTÝXœØÜš\[ÛœËš\ÊÊI‰\Ë˜[YTÝXœØÜš\[ÛœË™Ù]
ÊJ
K‹˜XØÙ[\˜]I‰•Ëš\ÊÊI‰\Ë˜Ý\œ™[[œÝ[˜Ù[ÙˆS[[Y[
^ØÛÛœÝÙ˜XÝÜžNšÙ^Yœ˜[Y\ÎžK[Y\ÎžX\ÙNœ\˜][ÛŽŸO\‹˜XØÙ[\˜]K[™]È™ÊÙ[[Y[\Ë˜Ý\œ™[˜[YNœËÙ^Yœ˜[Y\ÎžK[Y\ÎžX\ÙNœ\˜][ÛŽ‘YJŠ_JKZ
ŠNÝ\Ë˜[YTÝXœØÜš\[ÛœËœÙ]
Ë

OOžÕ

K‹˜Ø[˜Ù[

_JNÜ™]\›ŸXÛÛœÝÏ\Kš\ÊÊNÛÉ‰\Ë›Ûš[™˜[œÙ›Ü›I‰\Ë›Ûš[™˜[œÙ›Ü›J
NØÛÛœÝÏ\‹›ÛŠ˜Ú[™ÙH‹OžÝ\Ë›]\Ý˜[Y\ÖÜ×OZ\Ëœ›ÜË›Û•\]I‰“œ™T™[™\Š\Ë››ÝYžU\]JKÉ‰\Ëœ›Ú™XÝ[Û‰‰Š\Ëœ›Ú™XÝ[Û‹š\Õ˜[œÙ›Ü›Q\OHL
K\ËœØÚY[T™[™\Š
_JNÛ]Ý\[ÙˆÚ[™ÝÏH‰‰Ú[™ÝË“[Ý[ÛÚXÚÐ\X\”Þ[˜É‰Š]Ú[™ÝË“[Ý[ÛÚXÚÐ\X\”Þ[˜Ê\ËËŠJK\Ë˜[YTÝXœØÜš\[ÛœËœÙ]
Ë

OOžØÊ
K	‰™

_J_\ÛÜ›ÙTÜÚ][ÛŠÊ^Ü™]\›ˆ]\Ë˜Ý\œ™[]\ËœÛÜ[œÝ[˜ÙS›ÙTÜÚ][ÛŸ\Ë\HOO\Ë\OÌ\ËœÛÜ[œÝ[˜ÙS›ÙTÜÚ][ÛŠ\Ë˜Ý\œ™[Ë˜Ý\œ™[
_]\]Q™X]\™\Ê
^Û]ÏH˜[š[X][ÛˆŽÙ›ÜŠÈ[ˆ\Š^ØÛÛœÝ^\–Ü×NÚYŠ\ŠXÛÛ[YNØÛÛœÝÚ\Ñ[˜X›Y›Ë™X]\™N˜ßO\ŽÚYŠ]\Ë™™X]\™\ÖÜ×I‰˜É‰›Ê\Ëœ›ÜÊI‰Š\Ë™™X]\™\ÖÜ×O[™]ÈÊ\ÊJK\Ë™™X]\™\ÖÜ×J^ØÛÛœÝ]\Ë™™X]\™\ÖÜ×NÙš\Ó[Ý[YÙ\]J
NŠ›[Ý[

Kš\Ó[Ý[YHL
___]šYÙÙ\Z[

^Ý\Ë˜Z[
\Ëœ™[™\”Ý]K\Ë›]\Ý˜[Y\Ë\Ëœ›ÜÊ_[YX\Ý\™UšY]ÜÜ›Þ

^Ü™]\›ˆ\Ë˜Ý\œ™[Ý\Ë›YX\Ý\™R[œÝ[˜ÙUšY]ÜÜ›Þ
\Ë˜Ý\œ™[\Ëœ›ÜÊN’Ý

_YÙ]Ý]XÕ˜[YJÊ^Ü™]\›ˆ\Ë›]\Ý˜[Y\ÖÜ×_\Ù]Ý]XÕ˜[YJËŠ^Ý\Ë›]\Ý˜[Y\ÖÜ×O\Ÿ]\]JËŠ^ÊË˜[œÙ›Ü›U[\]_\Ëœ›ÜË˜[œÙ›Ü›U[\]JI‰\ËœØÚY[T™[™\Š
K\Ëœ™]”›ÜÏ]\Ëœ›ÜË\Ëœ›ÜÏ\Ë\Ëœ™]”™\Ù[˜ÙPÛÛ^]\Ëœ™\Ù[˜ÙPÛÛ^\Ëœ™\Ù[˜ÙPÛÛ^\ŽÙ›ÜŠ]ÏLÛÏ\›[™ÝÛÊÊÊ^ØÛÛœÝÏV\Û×NÝ\Ëœ›Ü]™[ÝXœØÜš\[ÛœÖØ×I‰Š\Ëœ›Ü]™[ÝXœØÜš\[ÛœÖØ×J
K[]H\Ëœ›Ü]™[ÝXœØÜš\[ÛœÖØ×JNØÛÛœÝH›ÛˆŠØË\ÖÙNÚ	‰Š\Ëœ›Ü]™[ÝXœØÜš\[ÛœÖØ×O]\Ë›ÛŠË
J_]\Ëœ™]“[Ý[Û•˜[Y\ÏPÔÊ\Ë\ËœØÜ˜\S[Ý[Û•˜[Y\Ñœ›ÛT›ÜÊË\Ëœ™]”›ÜßßK\ÊK\Ëœ™]“[Ý[Û•˜[Y\ÊK\Ëš[™PÚ[[Ý[Û•˜[YI‰\Ëš[™PÚ[[Ý[Û•˜[YJ
_YÙ]›ÜÊ
^Ü™]\›ˆ\Ëœ›ÜßYÙ]˜\šX[
Ê^Ü™]\›ˆ\Ëœ›ÜË˜\šX[ÏÝ\Ëœ›ÜË˜\šX[ÖÜ×N›ÚYYÙ]Y˜][˜[œÚ][ÛŠ
^Ü™]\›ˆ\Ëœ›ÜË˜[œÚ][ÛŸYÙ]˜[œÙ›Ü›TYÙTÚ[

^Ü™]\›ˆ\Ëœ›ÜË˜[œÙ›Ü›TYÙTÚ[YÙ]ÛÜÙ\Ý˜\šX[›ÙJ
^Ü™]\›ˆ\Ëš\Õ˜\šX[›ÙOÝ\Î\Ëœ\™[Ý\Ëœ\™[™Ù]ÛÜÙ\Ý˜\šX[›ÙJ
N›ÚYXY˜\šX[Ú[
Ê^ØÛÛœÝ]\Ë™Ù]ÛÜÙ\Ý˜\šX[›ÙJ
NÚYŠŠ\™]\›ˆ‹˜\šX[Ú[™[‰‰œ‹˜\šX[Ú[™[‹˜Y
ÊK

OOœ‹˜\šX[Ú[™[‹™[]JÊ_XY˜[YJËŠ^ØÛÛœÝÏ]\Ë˜[Y\Ë™Ù]
ÊNÜˆOO[É‰ŠÉ‰\Ëœ™[[Ý™U˜[YJÊK\Ë˜š[™Ó[Ý[Û•˜[YJËŠK\Ë˜[Y\ËœÙ]
ËŠK\Ë›]\Ý˜[Y\ÖÜ×O\‹™Ù]

J_\™[[Ý™U˜[YJÊ^Ý\Ë˜[Y\Ë™[]JÊNØÛÛœÝ]\Ë˜[YTÝXœØÜš\[ÛœË™Ù]
ÊNÜ‰‰ŠŠ
K\Ë˜[YTÝXœØÜš\[ÛœË™[]JÊJK[]H\Ë›]\Ý˜[Y\ÖÜ×K\Ëœ™[[Ý™U˜[YQœ›ÛT™[™\”Ý]JË\Ëœ™[™\”Ý]J_Z\Õ˜[YJÊ^Ü™]\›ˆ\Ë˜[Y\Ëš\ÊÊ_YÙ]˜[YJËŠ^ÚYŠ\Ëœ›ÜË˜[Y\É‰\Ëœ›ÜË˜[Y\ÖÜ×J\™]\›ˆ\Ëœ›ÜË˜[Y\ÖÜ×NÛ]Ï]\Ë˜[Y\Ë™Ù]
ÊNÜ™]\›ˆÏOO]›ÚY	‰œˆOO]›ÚY	‰ŠÏZJOO[[Ý›ÚYœ‹ÛÝÛ™\Ž\ßJK\Ë˜Y˜[YJËÊJKß\™XY˜[YJËŠ^Û]Ï]\Ë›]\Ý˜[Y\ÖÜ×HOO]›ÚY]\Ë˜Ý\œ™[Ý\Ë›]\Ý˜[Y\ÖÜ×N\Ë™Ù]˜\ÙU\™Ù]œ›ÛT›ÜÊ\Ëœ›ÜËÊOÏÝ\Ëœ™XY˜[YQœ›ÛR[œÝ[˜ÙJ\Ë˜Ý\œ™[Ë\Ë›Ü[ÛœÊNÜ™]\›ˆÈO[[	‰Š\[ÙˆÏOHœÝš[™È‰‰ŠJÊ_^JÊJOÛÏ\\œÙQ›Ø]
ÊNˆSTÊÊI‰œYK\Ý
ŠI‰ŠÏ^™ÊËŠJK\ËœÙ]˜\ÙU\™Ù]
ËYJÊOÛË™Ù]

N›ÊJKYJÊOÛË™Ù]

N›ß\Ù]˜\ÙU\™Ù]
ËŠ^Ý\Ë˜˜\ÙU\™Ù]Ü×O\ŸYÙ]˜\ÙU\™Ù]
Ê^ØÛÛœÝÚ[š]X[œŸO]\Ëœ›ÜÎÛ]ÎÚYŠ\[ÙˆOHœÝš[™ÈŸ\[ÙˆOH›Øš™XÝŠ^ØÛÛœÝYYŠ\Ëœ›ÜË‹\Ëœ™\Ù[˜ÙPÛÛ^Ë˜Ý\ÝÛJNÙ	‰ŠÏYÜ×J_ZYŠ‰‰›ÈOO]›ÚY
\™]\›ˆÎØÛÛœÝÏ]\Ë™Ù]˜\ÙU\™Ù]œ›ÛT›ÜÊ\Ëœ›ÜËÊNÜ™]\›ˆÈOO]›ÚY	‰ˆZYJÊOØÎ\Ëš[š]X[˜[Y\ÖÜ×HOO]›ÚY	‰›ÏOO]›ÚYÝ›ÚY\Ë˜˜\ÙU\™Ù]Ü×_[ÛŠËŠ^Ü™]\›ˆ\Ë™]™[ÖÜ×_
\Ë™]™[ÖÜ×O[™]ÈXÊK\Ë™]™[ÖÜ×K˜Y
Š_[›ÝYžJË‹‹œŠ^Ý\Ë™]™[ÖÜ×I‰\Ë™]™[ÖÜ×K››ÝYžJ‹‹œŠ_\ØÚY[T™[™\“ZXÜ›Ý\ÚÊ
^ÜÙ‹œ™[™\Š\Ëœ™[™\Š__XÛ\ÜÈYÈ^[™ÈÔÞØÛÛœÝXÝÜŠ
^ÜÝ\\Š‹‹˜\™Ý[Y[ÊK\Ë’Ù^Yœ˜[YT™\ÛÛ™\[ß\ÛÜ[œÝ[˜ÙS›ÙTÜÚ][ÛŠËŠ^Ü™]\›ˆË˜ÛÛ\\™QØÝ[Y[ÜÚ][ÛŠŠIŒÌN‹L_YÙ]˜\ÙU\™Ù]œ›ÛT›ÜÊËŠ^ØÛÛœÝÏ\ËœÝ[NÜ™]\›ˆÏÛÖÜ—N›ÚY\™[[Ý™U˜[YQœ›ÛT™[™\”Ý]JËÝ˜\œÎœ‹Ý[N›ßJ^Ù[]H–Ü×K[]HÖÜ×_Z[™PÚ[[Ý[Û•˜[YJ
^Ý\Ë˜Ú[ÝXœØÜš\[Û‰‰Š\Ë˜Ú[ÝXœØÜš\[ÛŠ
K[]H\Ë˜Ú[ÝXœØÜš\[ÛŠNØÛÛœÝØÚ[™[ŽœßO]\Ëœ›ÜÎÚYJÊI‰Š\Ë˜Ú[ÝXœØÜš\[Û\Ë›ÛŠ˜Ú[™ÙH‹OžÝ\Ë˜Ý\œ™[	‰Š\Ë˜Ý\œ™[^ÛÛ[X	ÜŸX
_JJ__XÛ\ÜÈÛžØÛÛœÝXÝÜŠÊ^Ý\Ëš\Ó[Ý[YHLK\Ë››ÙO\ß]\]J
^ß_Y[˜Ý[ÛˆYÊÝÜšKYœËšYÚœ‹›ÝÛN›ßJ^Ü™]\›žÞžÛZ[ŽœËX^œŸKNžÛZ[ŽšKX^›ß__Y[˜Ý[Ûˆ”ÊÞšKNœßJ^Ü™]\›žÝÜœË›Z[‹šYÚšK›X^›ÝÛNœË›X^YšK›Z[Ÿ_Y[˜Ý[ÛˆTÊKÊ^ÚYŠ\Ê\™]\›ˆNØÛÛœÝ\ÊÞšK›YNšKÜJKÏ\ÊÞšKœšYÚNšK˜›ÝÛ_JNÜ™]\›žÝÜœ‹žKYœ‹ž›ÝÛN›ËžKšYÚ›Ëž_Y[˜Ý[Ûˆ˜ÊJ^Ü™]\›ˆOOO]›ÚYOOOL_Y[˜Ý[Ûˆ˜ÊÜØØ[NšKØØ[VœËØØ[VNœŸJ^Ü™]\›ˆ[˜ÊJ_[˜ÊÊ_[˜ÊŠ_Y[˜Ý[ÛˆJJ^Ü™]\›ˆ˜ÊJ_ÊJ_KžŸKœ›Ý]_Kœ›Ý]VKœ›Ý]V_KœÚÙ]ÖKœÚÙ]Ö_Y[˜Ý[ÛˆÊJ^Ü™]\›ˆ\
Kž
_\
KžJ_Y[˜Ý[Ûˆ\
J^Ü™]\›ˆI‰šHOOHŒ	HŸY[˜Ý[ÛˆÜŠKËŠ^ØÛÛœÝÏZK\‹Ï\Ê›ÎÜ™]\›ˆŠØßY[˜Ý[Ûˆ
KË‹ËÊ^Ü™]\›ˆÈOO]›ÚY	‰ŠOYÜŠKËÊJKÜŠK‹ÊJÜßY[˜Ý[ÛˆØÊKÏLLKËÊ^ÚK›Z[V
K›Z[‹Ë‹ËÊKK›X^V
K›X^Ë‹ËÊ_Y[˜Ý[ÛˆÊKÞœËNœŸJ^ÓØÊKžË˜[œÛ]KËœØØ[KË›ÜšYÚ[”Ú[
KØÊKžK‹˜[œÛ]K‹œØØ[K‹›ÜšYÚ[”Ú[
_XÛÛœÝKŽNNNNNNNNNNNKœLKŒNÙ[˜Ý[Ûˆ”ÊKË‹ÏHLJ^ØÛÛœÝÏ\‹›[™ÝÚYŠXÊ\™]\›ŽÜËž\ËžOLNÛ]Ù›ÜŠ]OLÞOÎÞJÊÊ^Ù\–ÞWKYœ›Ú™XÝ[Û‘[NØÛÛœÝÝš\ÝX[[[Y[žOY›Ü[ÛœÎÞ	‰žœ›ÜËœÝ[I‰žœ›ÜËœÝ[K™\Ü^OOOH˜ÛÛ[ÈŸ
É‰™›Ü[ÛœË›^[Ý]ØÜ›Û	‰™œØÜ›Û	‰™OOYœ›ÛÝ	‰ŠÙJKžYœØÜ›Û›Ù™œÙ]ž
KÙJKžKYœØÜ›Û›Ù™œÙ]žJJK	‰ŠËž
ZžœØØ[KËžJZžKœØØ[KÊK
JKÉ‰™J›]\Ý˜[Y\ÊI‰œœŠK›]\Ý˜[Y\Ë›^[Ý]Ë›^[Ý]›Þ
J_\Ëžœ	‰œËž”	‰ŠËžLJKËžOœ	‰œËžO”	‰ŠËžOLJ_Y[˜Ý[ÛˆÙJKÊ^ÚK›Z[ŠÏ\ËK›X^
Ï\ßY[˜Ý[ÛˆÜ
KË‹ËÏKJ^ØÛÛœÝT
K›Z[‹K›X^ÊNÓØÊKË‹Ê_Y[˜Ý[Ûˆ\
KÊ^Ü™]\›ˆ\[ÙˆOOHœÝš[™ÈÜ\œÙQ›Ø]
JKÌL
ŠË›X^\Ë›Z[ŠNš_Y[˜Ý[ÛˆœŠKËŠ^ØÛÛœÝÏ\ÏÚNÒÜ
Kž\
ËžËž
KËœØØ[VËœØØ[KË›ÜšYÚ[–
KÜ
KžK\
ËžKËžJKËœØØ[VKËœØØ[KË›ÜšYÚ[–J_Y[˜Ý[Ûˆ™ÊKÊ^Ü™]\›ˆYÊTÊK™Ù]›Ý[™[™ÐÛY[™XÝ

KÊJ_Y[˜Ý[Ûˆ”ÊKËŠ^ØÛÛœÝÏV™ÊKŠKÜØÜ›Û˜ßO\ÎÜ™]\›ˆÉ‰ŠÙJËžË›Ù™œÙ]ž
KÙJËžKË›Ù™œÙ]žJJKßXÛÛœÝÔÏ^Þˆ˜[œÛ]V‹Nˆ˜[œÛ]VH‹Žˆ˜[œÛ]Vˆ‹˜[œÙ›Ü›T\œÜXÝ]™Nˆœ\œÜXÝ]™HŸKÏ[XK›[™ÝÙ[˜Ý[ÛˆÔÊKËŠ^Û]ÏHˆ‹ÏHLÙ›ÜŠ]LÚÎÚ
ÊÊ^ØÛÛœÝO[XVÚKZVÞWNÚYŠOO]›ÚY
XÛÛ[YNÛ]HLÚYŠ\[ÙˆOH›[X™\ˆŠ\^OOJKœÝ\ÕÚ]
œØØ[HŠOÌNŒ
NÙ[Ù^ØÛÛœÝ\\œÙQ›Ø]

NÜ^KœÝ\ÕÚ]
œØØ[HŠOÝOOLNOOLZYŠ\Š^ØÛÛœÝ]ØÊ–ÞWJNÚYŠ\
^ØÏHLNØÛÛœÝWÔÖÞW_NÛÊÏX	ØŸJ	ÝŸJH\‰‰ŠÖÞWO]Š__XÛÛœÝZKœ]›Ý][ÛŽÜ™]\›ˆ	‰ŠÏHLKÊÏX›Ý]J	ÝØÊ‹œ]›Ý][ÛŠ_JH
KÏ[Ëš[J
KÛÏ\ŠËÏÈˆŽ›ÊN˜É‰ŠÏH››Û™HŠKßY[˜Ý[ÛˆÙŠKËŠ^ØÛÛœÝÜÝ[N›Ë˜\œÎ˜Ë˜[œÙ›Ü›SÜšYÚ[Ž™OZNÛ]HLKOHLNÙ›ÜŠÛÛœÝ[ˆÊ^ØÛÛœÝ\ÖÞNÚYŠKš\Ê
J^ÚHLØÛÛ[Y_Y[ÙHYŠYÊ
J^ØÖÞO\ØÛÛ[Y_Y[Ù^ØÛÛœÝ]ØÊ–ÞJNÞœÝ\ÕÚ]
›ÜšYÚ[ˆŠOÊOHLÞO]ŠN›ÖÞO]Ÿ_ZYŠË˜[œÙ›Ü›_
ÛË˜[œÙ›Ü›OQÔÊËK˜[œÙ›Ü›KŠN›Ë˜[œÙ›Ü›I‰ŠË˜[œÙ›Ü›OH››Û™HŠJKJ^ØÛÛœÝÛÜšYÚ[–žHL	H‹ÜšYÚ[–NœHL	H‹ÜšYÚ[–ŽLOYÛË˜[œÙ›Ü›SÜšYÚ[X	ÞH	ÜH	ÝŸX_Y[˜Ý[ÛˆÙÊKÜÝ[NœË˜\œÎœŸKËÊ^ØÛÛœÝZKœÝ[NÛ]Ù›ÜŠ[ˆÊYÚO\ÖÚNØÏË˜\T›Ú™XÝ[Û”Ý[\ÊÊNÙ›ÜŠ[ˆŠYœÙ]›Ü\J–ÚJ_Y[˜Ý[Ûˆœ
KÊ^Ü™]\›ˆË›X^OO\Ë›Z[ÌšKÊË›X^\Ë›Z[ŠJŒLXÛÛœÝ\Ï^ØÛÜœ™XÝŠKÊOOžÚYŠ\Ë\™Ù]
\™]\›ˆNÚYŠ\[ÙˆOOHœÝš[™ÈŠZYŠ]\Ý
JJZO\\œÙQ›Ø]
JNÙ[ÙH™]\›ˆNØÛÛœÝQœ
KË\™Ù]ž
KÏQœ
KË\™Ù]žJNÜ™]\›˜	ÜŸIH	ÛßIX_KÏ^ØÛÜœ™XÝŠKÝ™YTØØ[NœË›Ú™XÝ[Û‘[NœŸJOOžØÛÛœÝÏZKÏ\YKœ\œÙJJNÚYŠË›[™ÝJ\™]\›ˆÎØÛÛœÝ\YK˜Ü™X]U˜[œÙ›Ü›Y\ŠJK]\[ÙˆÖÌHOH›[X™\ˆÌNŒO\‹žœØØ[JœËž\‹žKœØØ[JœËžNØÖÌ
ÚKÏ^KÖÌJÚKÏ^ØÛÛœÝT
KJNÜ™]\›ˆ\[ÙˆÖÌŠÚOOH›[X™\ˆ‰‰ŠÖÌŠÚKÏ\
K\[ÙˆÖÌÊÚOOH›[X™\ˆ‰‰ŠÖÌÊÚKÏ\
K
Ê__K˜Ï^Ø›Ü™\”˜Y]\ÎžË‹‹ž\Ë\UÎ–Ë‹‹˜Y—_K›Ü™\•ÜY˜Y]\Îž\Ë›Ü™\•ÜšYÚ˜Y]\Îž\Ë›Ü™\›ÝÛSY˜Y]\Îž\Ë›Ü™\›ÝÛTšYÚ˜Y]\Îž\Ë›ÞÚYÝÎ’ßNÙ[˜Ý[ÛˆYÊKÛ^[Ý]œË^[Ý]YœŸJ^Ü™]\›ˆKš\ÊJ_KœÝ\ÕÚ]
›ÜšYÚ[ˆŠ_
ßˆOO]›ÚY
I‰ŠH^˜ÖÚW_OOOH›ÜXÚ]HŠ_Y[˜Ý[Ûˆ™ŠKËŠ^ØÛÛœÝÏZKœÝ[KÏ\ÏËœÝ[K^ßNÚYŠ[Ê\™]\›ˆÙ›ÜŠÛÛœÝ[ˆÊJYJÖÚJ_É‰šYJÖÚJ_YÊJ_Ë™Ù]˜[YJ
OË›]™TÝ[HOO]›ÚY
I‰ŠÚO[ÖÚJNÜ™]\›ˆY[˜Ý[ÛˆÔÊJ^Ü™]\›ˆÚ[™ÝË™Ù]ÛÛ\]YÝ[JJ_XÛ\ÜÈTÈ^[™ÈYÞØÛÛœÝXÝÜŠ
^ÜÝ\\Š‹‹˜\™Ý[Y[ÊK\Ë\OHš[‹\Ëœ™[™\’[œÝ[˜ÙORÙß[[Ý[
Ê^ÕŠH\ËœÝ[JKÝ\\‹›[Ý[
Ê_\™XY˜[YQœ›ÛR[œÝ[˜ÙJËŠ^ÚYŠKš\ÊŠJ\™]\›ˆ\Ëœ›Ú™XÝ[ÛËš\Ô›Ú™XÝ[™ÏÞÊŠN›ØŠËŠNÞØÛÛœÝÏZÔÊÊKÏJYÊŠOÛË™Ù]›Ü\U˜[YJŠN›ÖÜ—J_Ü™]\›ˆ\[ÙˆÏOHœÝš[™ÈØËš[J
N˜ß_[YX\Ý\™R[œÝ[˜ÙUšY]ÜÜ›Þ
ËÝ˜[œÙ›Ü›TYÙTÚ[œŸJ^Ü™]\›ˆ™ÊËŠ_XZ[
Ë‹Ê^ØÙŠË‹Ë˜[œÙ›Ü›U[\]J_\ØÜ˜\S[Ý[Û•˜[Y\Ñœ›ÛT›ÜÊË‹Ê^Ü™]\›ˆ™ŠË‹Ê__XÛÛœÝTÏ^ÛÙ™œÙ]ˆœÝ›ÚÙKY\ÚÙ™œÙ]‹\œ˜^NˆœÝ›ÚÙKY\Ú\œ˜^HŸKÏ^ÛÙ™œÙ]ˆœÝ›ÚÙQ\ÚÙ™œÙ]‹\œ˜^NˆœÝ›ÚÙQ\Ú\œ˜^HŸNÙ[˜Ý[ÛˆÊKËLKÏLÏHL
^ÚKœ][™ÝLNØÛÛœÝXÏÜTÎ–ÎÚVÙ›Ù™œÙ]OX	Ë[ßXVÙ˜\œ˜^WOX	ÜßH	ÜŸXXÛÛœÝ”ÏVÈ›Ù™œÙ]\Ý[˜ÙH‹›Ù™œÙ]]‹›Ù™œÙ]›Ý]H‹›Ù™œÙ][˜ÚÜˆ—NÙ[˜Ý[Ûˆ™ÊKØ]–œË]–Nœ‹]”ØØ[N›Ë][™Ý˜Ë]ÜXÚ[™Î™LK]Ù™œÙ]šL‹‹ž_KŠ^ÚYŠÙŠKK
K
^ÚKœÝ[KšY]Ð›Þ	‰ŠK˜]œËšY]Ð›ÞZKœÝ[KšY]Ð›Þ
NÜ™]\›ŸZK˜]œÏZKœÝ[KKœÝ[O^ßNØÛÛœÝØ]œÎ˜‹Ý[N•OZNØ‹˜[œÙ›Ü›I‰Š˜[œÙ›Ü›OX‹˜[œÙ›Ü›K[]H‹˜[œÙ›Ü›JK
˜[œÙ›Ü›_‹˜[œÙ›Ü›SÜšYÚ[ŠI‰Š˜[œÙ›Ü›SÜšYÚ[X‹˜[œÙ›Ü›SÜšYÚ[ÏÈL	HL	H‹[]H‹˜[œÙ›Ü›SÜšYÚ[ŠK˜[œÙ›Ü›I‰Š˜[œÙ›Ü›P›Þ]Ë˜[œÙ›Ü›P›ÞÏÈ™š[X›Þ‹[]H‹˜[œÙ›Ü›P›Þ
NÙ›ÜŠÛÛœÝHÙˆ”ÊX–ÕWHOO]›ÚY	‰ŠÕWOX–ÕWK[]H–ÕWJNÜÈOO]›ÚY	‰Š‹ž\ÊKˆOO]›ÚY	‰Š‹žO\ŠKÈOO]›ÚY	‰Š‹œØØ[O[ÊKÈOO]›ÚY	‰”Ê‹ËLJ_XÛÛœÝ™Ï[™]ÈÙ]
È˜˜\ÙQœ™\]Y[˜ÞH‹™Y™\ÙPÛÛœÝ[‹šÙ\›™[X]š^‹šÙ\›™[[š][™Ý‹šÙ^TÜ[™\È‹šÙ^U[Y\È‹›[Z][™ÐÛÛ™P[™ÛH‹›X\šÙ\’ZYÚ‹›X\šÙ\•ÚY‹›[SØÝ]™\È‹\™Ù]‹\™Ù]H‹œÝ\™˜XÙTØØ[H‹œÜXÝ[\ÛÛœÝ[‹œÜXÝ[\‘^Û™[‹œÝ]šX][Ûˆ‹X›U˜[Y\È‹šY]Ð›Þ‹™Ü˜YY[˜[œÙ›Ü›H‹œ][™Ý‹œÝ\Ù™œÙ]‹^[™Ý‹›[™ÝY\Ý—JKÙÏZOO\[ÙˆOOHœÝš[™È‰‰šKÓÝÙ\Ø\ÙJ
OOOHœÝ™ÈŽÙ[˜Ý[ÛˆÔÊKË‹Ê^ÒÙÊKË›ÚYÊNÙ›ÜŠÛÛœÝÈ[ˆË˜]œÊZKœÙ]]šX]J™Ëš\ÊÊOØÎ›™ŠÊKË˜]œÖØ×J_Y[˜Ý[Ûˆ	ÊKËŠ^ØÛÛœÝÏY™ŠKËŠNÙ›ÜŠÛÛœÝÈ[ˆJZYŠYJVØ×J_YJÖØ×JJ^ØÛÛœÝ[XKš[™^ÙŠÊHOOKLOÈ˜]ˆŠØË˜Ú\]

KÕ\\Ø\ÙJ
JØËœÝXœÝš[™ÊJN˜ÎÛÖÙOZVØ×_\™]\›ˆßXÛ\ÜÈTÈ^[™ÈYÞØÛÛœÝXÝÜŠ
^ÜÝ\\Š‹‹˜\™Ý[Y[ÊK\Ë\OHœÝ™È‹\Ëš\ÔÕ‘ÕYÏHLK\Ë›YX\Ý\™R[œÝ[˜ÙUšY]ÜÜ›ÞRÝYÙ]˜\ÙU\™Ù]œ›ÛT›ÜÊËŠ^Ü™]\›ˆÖÜ—_\™XY˜[YQœ›ÛR[œÝ[˜ÙJËŠ^ÚYŠKš\ÊŠJ^ØÛÛœÝÏSÙÊŠNÜ™]\›ˆÉ‰›Ë™Y˜][\™]\›ˆR™Ëš\ÊŠOÜŽ›™ŠŠKË™Ù]]šX]JŠ_\ØÜ˜\S[Ý[Û•˜[Y\Ñœ›ÛT›ÜÊË‹Ê^Ü™]\›ˆ	ÊË‹Ê_XZ[
Ë‹Ê^Ñ™ÊË‹\Ëš\ÔÕ‘ÕYËË˜[œÙ›Ü›U[\]KËœÝ[J_\™[™\’[œÝ[˜ÙJË‹ËÊ^ÒÔÊË‹ËÊ_[[Ý[
Ê^Ý\Ëš\ÔÕ‘ÕYÏUÙÊËYÓ˜[YJKÝ\\‹›[Ý[
Ê__XÛÛœÝ”Ï]Y‹›[™ÝÙ[˜Ý[ÛˆYÊJ^ÚYŠZJ\™]\›ŽÚYŠZKš\ÐÛÛ›Û[™Õ˜\šX[Ê^ØÛÛœÝZKœ\™[ÒYÊKœ\™[
_ßNžßNÜ™]\›ˆKœ›ÜËš[š]X[OO]›ÚY	‰Š‹š[š]X[ZKœ›ÜËš[š]X[
KŸXÛÛœÝÏ^ßNÙ›ÜŠ]LÜ”ÎÜŠÊÊ^ØÛÛœÝÏ]Y–Ü—KÏZKœ›ÜÖÛ×NÊÊÊ_ÏOOHLJI‰ŠÖÛ×OXÊ_\™]\›ˆßY[˜Ý[Ûˆ
KÊ^ÚYŠP\œ˜^Kš\Ð\œ˜^JÊJ\™]\›ˆLNØÛÛœÝ\Ë›[™ÝÚYŠˆOOZK›[™Ý
\™]\›ˆLNÙ›ÜŠ]ÏLÛÏŽÛÊÊÊZYŠÖÛ×HOOZVÛ×J\™]\›ˆLNÜ™]\›ˆLXÛÛœÝ”ÏVË‹‹›Ù—Kœ™]™\œÙJ
KÔÏ[Ù‹›[™ÝÙ[˜Ý[Ûˆ	ÊJ^Ü™]\›ˆÏO”›ÛZ\ÙK˜[
Ë›X\

Ø[š[X][ÛŽœ‹Ü[ÛœÎ›ßJOO‘˜ŠK‹ÊJJ_Y[˜Ý[ÛˆTÊJ^Û]ÏIÊJKRœ

KÏHLÏHLNØÛÛœÝ\OŠ‹ŠOOžØÛÛœÝYÚJK‹OOH™^]ÚKœ™\Ù[˜ÙPÛÛ^Ë˜Ý\ÝÛN›ÚY
NÚYŠ
^ØÛÛœÝÝ˜[œÚ][ÛŽ•K˜[œÚ][Û‘[™Ë‹‹’OUÝ^Ë‹‹‹‹‹’‹‹ß_\™]\›ˆŸNÙ[˜Ý[Ûˆ

^ÜÏ\
J_Y[˜Ý[ÛˆJ
^ØÛÛœÝÜ›ÜÎŸOZKRYÊKœ\™[
_ßKV×KO[™]ÈÙ]Û]Ï^ßKLKÌÙ›ÜŠ]ÏLÑÏÔÎÑÊÊÊ^ØÛÛœÝOR”ÖÑ×KÏ\–ÜWKÏ]–ÜWHOO]›ÚYÝ–ÜWN˜–ÜWKQÊÊK\OOO\×Ëš\ÐXÝ]™N›[ÛOOHLI‰ŠQÊNÛ]]ZÏOOX–ÜWI‰šÈOO]–ÜWI‰–ŽÚYŠ]	‰ŠßÊI‰šK›X[X[P[š[X]SÛ“[Ý[	‰Š]HLJKËœ›ÝXÝYÙ^\Ï^Ë‹‹ßKWËš\ÐXÝ]™I‰›OO[[ZÉ‰ˆWËœ™]”›ÜœŠÊ_\[ÙˆÏOH˜›ÛÛX[ˆŠXÛÛ[YNÚYŠOOOH™^]‰‰—Ëš\ÐXÝ]™I‰›OOHL
^×Ëœ™]”™\ÛÛ™Y˜[Y\É‰ŠÏ^Ë‹‹Ë‹‹—Ëœ™]”™\ÛÛ™Y˜[Y\ßJNØÛÛ[Y_XÛÛœÝO]ŠËœ™]”›ÜÊNÛ]T_OOO\	‰—Ëš\ÐXÝ]™I‰ˆX]	‰–ŸÏ’	‰–‹]HLNØÛÛœÝ]P\œ˜^Kš\Ð\œ˜^JÊOÚÎ–Ú×NÛ]]]œ™YXÙJ
JKßJNÛOOHLI‰Š^ßJNØÛÛœÝÜ™]”™\ÛÛ™Y˜[Y\Î–^ß_OWËÝ^Ë‹‹–‹‹šK]ROžÛHLKš\ÊŠI‰Š]HLK™[]JŠJKË›™YYÐ[š[X][™ÖÒ—OHLØÛÛœÝZK™Ù]˜[YJŠNÙ	‰Š›]™TÝ[OHLJ_NÙ›ÜŠÛÛœÝˆ[ˆÝ
^ØÛÛœÝZÒ—KOVÒ—NÚYŠËš\ÓÝÛ”›Ü\JŠJXÛÛ[YNÛ]HLNÚ˜Ê
I‰š˜ÊJOÔH]
J_N”YOOPKÙO[[Ð]
ŠN•K˜Y
ŠN™OO]›ÚY	‰•Kš\ÊŠOÐ]
ŠN—Ëœ›ÝXÝYÙ^\ÖÒ—OHLWËœ™]”›ÜZËËœ™]”™\ÛÛ™Y˜[Y\ÏZËš\ÐXÝ]™I‰ŠÏ^Ë‹‹Ë‹‹šJK
ßÊI‰šK˜›ØÚÒ[š]X[[š[X][Û‰‰ŠHLJNØÛÛœÝX]	‰”NÛ	‰Š^Ÿ]
I‰•œ\Ú
‹‹]›X\
OžØÛÛœÝ^Ý\Nœ_NÚYŠ\[ÙˆOHœÝš[™È‰‰ŠßÊI‰ˆ^‰‰šK›X[X[P[š[X]SÛ“[Ý[	‰šKœ\™[
^ØÛÛœÝÜ\™[_OZKYÚJKŠNÚYŠK™[\š[™ÐÚ[™[‰‰”
^ØÛÛœÝÙ[^PÚ[™[Ž•ßOT˜[œÚ][ÛŸßNÙ™[^OPYÊK™[\š[™ÐÚ[™[‹KÊ__\™]\›žØ[š[X][ÛŽ’‹Ü[ÛœÎ™_JJ_ZYŠKœÚ^™J^ØÛÛœÝÏ^ßNÚYŠ\[Ùˆ‹š[š]X[OH˜›ÛÛX[ˆŠ^ØÛÛœÝOYÚJK\œ˜^Kš\Ð\œ˜^J‹š[š]X[
OÝ‹š[š]X[ÌN‹š[š]X[
NÜI‰œK˜[œÚ][Û‰‰ŠË˜[œÚ][Û\K˜[œÚ][ÛŠ_UK™›Ü‘XXÚ
OOžØÛÛœÝÏZK™Ù]˜\ÙU\™Ù]
JKÏZK™Ù]˜[YJJNÚÉ‰ŠË›]™TÝ[OHL
KÖÜWOWÏÏÛ[JKœ\Ú
Ø[š[X][ÛŽ‘ßJ_[]HHU›[™ÝÜ™]\›ˆÉ‰Š‹š[š]X[OOHL_‹š[š]X[OO]‹˜[š[X]JI‰ˆZK›X[X[P[š[X]SÛ“[Ý[	‰ŠHLJKÏHLKÏHLKÜÊ
N”›ÛZ\ÙKœ™\ÛÛ™J
_Y[˜Ý[Ûˆ
Š^ÚYŠ–ÜKš\ÐXÝ]™OOO]Š\™]\›ˆ›ÛZ\ÙKœ™\ÛÛ™J
NÚK˜\šX[Ú[™[Ë™›Ü‘XXÚ
O•˜[š[X][Û”Ý]OËœÙ]XÝ]™JŠJK–ÜKš\ÐXÝ]™O]ŽØÛÛœÝ^J
NÙ›ÜŠÛÛœÝ[ˆŠ\–ÕKœ›ÝXÝYÙ^\Ï^ßNÜ™]\›ˆŸ\™]\›žØ[š[X]PÚ[™Ù\ÎžKÙ]XÝ]™NžÙ][š[X]Q[˜Ý[ÛŽšÙ]Ý]NŠ
OOœ‹™\Ù]Š
OOžÜRœ

KÏHL__Y[˜Ý[ÛˆŠKÊ^Ü™]\›ˆ\[ÙˆÏOHœÝš[™ÈÜÈOOZN\œ˜^Kš\Ð\œ˜^JÊOÈ]
ËJNˆL_Y[˜Ý[ÛˆJOHLJ^Ü™]\›žÚ\ÐXÝ]™NšK›ÝXÝYÙ^\ÎžßK™YYÐ[š[X][™ÎžßK™]”™\ÛÛ™Y˜[Y\Îžß__Y[˜Ý[Ûˆœ

^Ü™]\›žØ[š[X]NšJL
KÚ[R[•šY]ÎšJ
KÚ[RÝ™\ŽšJ
KÚ[U\šJ
KÚ[Q˜YÎšJ
KÚ[Q›ØÝ\ÎšJ
K^]šJ
__Y[˜Ý[ÛˆXÊKÊ^ÚK›Z[\Ë›Z[‹K›X^\Ë›X^Y[˜Ý[ÛˆJKÊ^ÕXÊKžËž
KXÊKžKËžJ_Y[˜Ý[ÛˆÜ
KÊ^ÚK˜[œÛ]O\Ë˜[œÛ]KKœØØ[O\ËœØØ[KK›ÜšYÚ[”Ú[\Ë›ÜšYÚ[”Ú[K›ÜšYÚ[\Ë›ÜšYÚ[ŸXÛÛœÝLLYKMLLKYLŒLJÙLŒKŒKLL[ŒLL
ÛŒÙ[˜Ý[ÛˆYJJ^Ü™]\›ˆK›X^ZK›Z[ŸY[˜Ý[ÛˆÌŠKËŠ^Ü™]\›ˆX]˜XœÊK\ÊO\ŸY[˜Ý[Ûˆ	
KË‹ÏKJ^ÚK›ÜšYÚ[[ËK›ÜšYÚ[”Ú[T
Ë›Z[‹Ë›X^K›ÜšYÚ[ŠKKœØØ[O]YJŠKÝYJÊKK˜[œÛ]OT
‹›Z[‹‹›X^K›ÜšYÚ[ŠKZK›ÜšYÚ[”Ú[
KœØØ[OYL‰‰šKœØØ[O[ŒŸ\Ó˜SŠKœØØ[JJI‰ŠKœØØ[OLJK
K˜[œÛ]OZL‰‰šK˜[œÛ]OXLŸ\Ó˜SŠK˜[œÛ]JJI‰ŠK˜[œÛ]OL
_Y[˜Ý[ÛˆÜÊKË‹Ê^É
KžËž‹žÏÛË›ÜšYÚ[–›ÚY
K	
KžKËžK‹žKÏÛË›ÜšYÚ[–N›ÚY
_Y[˜Ý[Ûˆ\
KË‹ÏL
^ØÛÛœÝÏ[ÏÔ
‹›Z[‹‹›X^ÊNœ‹›Z[ŽÚK›Z[XÊÜË›Z[‹K›X^ZK›Z[ŠÝYJÊ_Y[˜Ý[ÛˆŠKË‹Ê^Ò\
KžËž‹žÏËž
K\
KžKËžK‹žKÏËžJ_Y[˜Ý[ÛˆJKË‹ÏL
^ØÛÛœÝÏ[ÏÔ
‹›Z[‹‹›X^ÊNœ‹›Z[ŽÚK›Z[\Ë›Z[‹XËK›X^ZK›Z[ŠÝYJÊ_Y[˜Ý[ÛˆŠKË‹Ê^ÝJKžËž‹žÏËž
KJKžKËžK‹žKÏËžJ_Y[˜Ý[Ûˆ^JKË‹ËÊ^Ü™]\›ˆKO\ËOYÜŠKKÜ‹ÊKÈOO]›ÚY	‰ŠOYÜŠKKØËÊJK_Y[˜Ý[ÛˆŒŠKÏLLKÏKKËZKZJ^ÚYŠ	K\Ý
ÊI‰ŠÏ\\œÙQ›Ø]
ÊKÏT
›Z[‹›X^ËÌL
KZ›Z[ŠK\[ÙˆÈOH›[X™\ˆŠ\™]\›ŽÛ]OT
›Z[‹›X^ÊNÚOOOY	‰ŠKO\ÊKK›Z[Y^JK›Z[‹Ë‹KÊKK›X^Y^JK›X^Ë‹KÊ_Y[˜Ý[ÛˆžJKËÜ‹Ë×K
^ÜŒŠKÖÜ—KÖÛ×KÖØ×KËœØØ[K
_XÛÛœÝÌVÈž‹œØØ[V‹›ÜšYÚ[–—KLVÈžH‹œØØ[VH‹›ÜšYÚ[–H—NÙ[˜Ý[Ûˆ^JKË‹Ê^ÛžJKžËÌ‹Ü‹ž›ÚYÏÛËž›ÚY
KžJKžKËL‹Ü‹žN›ÚYÏÛËžN›ÚY
_Y[˜Ý[Ûˆ^JJ^Ü™]\›ˆK˜[œÛ]OOOL	‰šKœØØ[OOOL_Y[˜Ý[ÛˆL
J^Ü™]\›ˆ^JKž
I‰˜^JKžJ_Y[˜Ý[ÛˆÞJKÊ^Ü™]\›ˆK›Z[OO\Ë›Z[‰‰šK›X^OO\Ë›X^Y[˜Ý[ÛˆÌŠKÊ^Ü™]\›ˆÞJKžËž
I‰œÞJKžKËžJ_Y[˜Ý[ÛˆJKÊ^Ü™]\›ˆX]œ›Ý[™
K›Z[ŠOOOSX]œ›Ý[™
Ë›Z[ŠI‰“X]œ›Ý[™
K›X^
OOOSX]œ›Ý[™
Ë›X^
_Y[˜Ý[ÛˆL
KÊ^Ü™]\›ˆJKžËž
I‰›JKžKËžJ_Y[˜Ý[ÛˆžJJ^Ü™]\›ˆYJKž
KÝYJKžJ_Y[˜Ý[ÛˆÞJKÊ^Ü™]\›ˆK˜[œÛ]OOO\Ë˜[œÛ]I‰šKœØØ[OOO\ËœØØ[I‰šK›ÜšYÚ[”Ú[OO\Ë›ÜšYÚ[”Ú[Y[˜Ý[Ûˆ™JJ^Ü™]\›–ÚJžŠKJžHŠW_Y[˜Ý[ÛˆŒŠKËŠ^Û]ÏHˆŽØÛÛœÝÏZKž˜[œÛ]KÜËžZKžK˜[œÛ]KÜËžK\ËžŸÚYŠ
ß
I‰ŠÏX˜[œÛ]LÙ
	Øß\	Ù\	Ú\
H
K
ËžOOL_ËžHOOLJI‰ŠÊÏXØØ[J	ÌKÜËžK	ÌKÜËž_JH
KŠ^ØÛÛœÝÝ˜[œÙ›Ü›T\œÜXÝ]™Nœ›Ý]N‹]›Ý][ÛŽ˜‹›Ý]V•›Ý]VN•KÚÙ]ÖËÚÙ]ÖN’O\ŽÜ	‰ŠÏX\œÜXÝ]™J	Ü\
H	ÛßX
K‰‰ŠÊÏX›Ý]J	ÝŸYYÊH
K‰‰ŠÊÏX›Ý]J	ØŸYYÊH
K	‰ŠÊÏX›Ý]V
	ÕYYÊH
KI‰ŠÊÏX›Ý]VJ	Õ_YYÊH
KÉ‰ŠÊÏXÚÙ]Ö
	ÐßYYÊH
K	‰ŠÊÏXÚÙ]ÖJ	ÒYYÊH
_XÛÛœÝOZKžœØØ[JœËžZKžKœØØ[JœËžNÜ™]\›ŠHOOL_OOLJI‰ŠÊÏXØØ[J	Þ_K	ÞJX
Kß››Û™HŸXÛÛœÝXY‹›[™Ý^OZOO\[ÙˆOOHœÝš[™ÈÜ\œÙQ›Ø]
JNšKÞOZOO\[ÙˆOOH›[X™\ˆŸ]\Ý
JNÙ[˜Ý[ÛˆŠKË‹ËË
^ØÏÊK›ÜXÚ]OT
‹›ÜXÚ]OÏÌKLŠÊJKK›ÜXÚ]Q^]T
Ë›ÜXÚ]OÏÌKŠÊJJN™	‰ŠK›ÜXÚ]OT
Ë›ÜXÚ]OÏÌK‹›ÜXÚ]OÏÌKÊJNÙ›ÜŠ]LÚŽÚ
ÊÊ^ØÛÛœÝOXY–ÚNÛ]YžJËJKYžJ‹JNÚYŠOO]›ÚY	‰œOO]›ÚY
XÛÛ[YNÞ
L
K
L
KOOLOOLÞJ
OOOXÞJ
OÊVÞWOSX]›X^

^J
K^J
KÊK
K
	K\Ý

_	K\Ý

JI‰ŠVÞWJÏH‰HŠJNšVÞWO\JËœ›Ý]_‹œ›Ý]JI‰ŠKœ›Ý]OT
Ëœ›Ý]_‹œ›Ý]_ÊJ_Y[˜Ý[ÛˆžJKÊ^Ü™]\›ˆVÜ×HOO]›ÚYÚVÜ×NšK˜›Ü™\”˜Y]\ßXÛÛœÝL\Ì
KÞJK\Ì
KŽMK™JNÙ[˜Ý[ÛˆÌ
KËŠ^Ü™]\›ˆÏO›ÏOÌ›ÏœÏÌNœŠ\ÊKËÊJ_Y[˜Ý[ÛˆLŠKËŠ^ØÛÛœÝÏZYJJOÚNšJJNÜ™]\›ˆËœÝ\
Šˆ‹ËËŠJKË˜[š[X][ÛŸY[˜Ý[ÛˆÜÊKË‹Ï^Ü\ÜÚ]™NˆLJ^Ü™]\›ˆK˜Y]™[\Ý[™\ŠË‹ÊK

OOšKœ™[[Ý™Q]™[\Ý[™\ŠË‹Ê_XÛÛœÝÌJKÊOOšK™\\Ë™\ØÛ\ÜÈžØÛÛœÝXÝÜŠ
^Ý\Ë˜Ú[™[V×K\Ëš\Ñ\OHL_XY
Ê^ÖXÊ\Ë˜Ú[™[‹ÊK\Ëš\Ñ\OHL\™[[Ý™JÊ^ØÜŠ\Ë˜Ú[™[‹ÊK\Ëš\Ñ\OHLY›Ü‘XXÚ
Ê^Ý\Ëš\Ñ\I‰\Ë˜Ú[™[‹œÛÜ
ÌŠK\Ëš\Ñ\OHLK\Ë˜Ú[™[‹™›Ü‘XXÚ
Ê__Y[˜Ý[ÛˆŒŠKÊ^ØÛÛœÝ[ÙK››ÝÊ
KÏJÝ[Y\Ý[\˜ßJOOžØÛÛœÝXË\ŽÙ\É‰Š›ŠÊKJ\ÊJ_NÜ™]\›ˆœÙ]\
ËL
K

OO–›ŠÊ_Y[˜Ý[ÛˆÜŠJ^Ü™]\›ˆYJJOÚK™Ù]

Nš_XÛ\ÜÈŒžØÛÛœÝXÝÜŠ
^Ý\Ë›Y[X™\œÏV×_XY
Ê^ÖXÊ\Ë›Y[X™\œËÊNÙ›ÜŠ]]\Ë›Y[X™\œË›[™ÝLNÜLÜ‹KJ^ØÛÛœÝÏ]\Ë›Y[X™\œÖÜ—NÚYŠÏOO\ßÏOO]\Ë›XYÏOO]\Ëœ™]“XY
XÛÛ[YNØÛÛœÝÏ[Ëš[œÝ[˜ÙNÊXßËš\ÐÛÛ›™XÝYOOHLJI‰ˆ[ËœÛ˜\ÚÝ	‰ŠÜŠ\Ë›Y[X™\œËÊKË[›[Ý[

J_\ËœØÚY[T™[™\Š
_\™[[Ý™JÊ^ÚYŠÜŠ\Ë›Y[X™\œËÊKÏOO]\Ëœ™]“XY	‰Š\Ëœ™]“XY]›ÚY
KÏOO]\Ë›XY
^ØÛÛœÝ]\Ë›Y[X™\œÖÝ\Ë›Y[X™\œË›[™ÝLWNÜ‰‰\Ëœ›Û[ÝJŠ__\™[YØ]JÊ^Ù›ÜŠ]]\Ë›Y[X™\œËš[™^ÙŠÊKLNÜLÜ‹KJ^ØÛÛœÝÏ]\Ë›Y[X™\œÖÜ—NÚYŠËš\Ô™\Ù[OOHLI‰›Ëš[œÝ[˜ÙOËš\ÐÛÛ›™XÝYOOHLJ\™]\›ˆ\Ëœ›Û[ÝJÊKL\™]\›ˆL_\›Û[ÝJËŠ^ØÛÛœÝÏ]\Ë›XYÚYŠÈOO[É‰Š\Ëœ™]“XY[Ë\Ë›XY\ËËœÚÝÊ
KÊJ^ÛË\]TÛ˜\ÚÝ

KËœØÚY[T™[™\Š
NØÛÛœÝÛ^[Ý]\[™[˜ÞN˜ßO[Ë›Ü[ÛœËÛ^[Ý]\[™[˜ÞN™O\Ë›Ü[ÛœÎÊÏOO]›ÚYÈOOY
I‰ŠËœ™\Ý[YQœ›ÛO[Ë‰‰ŠËœ™\Ù\™SÜXÚ]OHL
KËœÛ˜\ÚÝ	‰ŠËœÛ˜\ÚÝ[ËœÛ˜\ÚÝËœÛ˜\ÚÝ›]\Ý˜[Y\Ï[Ë˜[š[X][Û•˜[Y\ßË›]\Ý˜[Y\ÊKËœ›ÛÝËš\Õ\][™É‰ŠËš\Ó^[Ý]\OHL
JKË›Ü[ÛœË˜Ü›ÜÜÙ˜YOOOHLI‰›ËšYJ
__Y^][š[X][ÛÛÛ\]J
^Ý\Ë›Y[X™\œË™›Ü‘XXÚ
ÏOžÜË›Ü[ÛœË›Û‘^]ÛÛ\]OËŠ
KËœ™\Ý[Z[™Ñœ›ÛOË›Ü[ÛœË›Û‘^]ÛÛ\]OËŠ
_J_\ØÚY[T™[™\Š
^Ý\Ë›Y[X™\œË™›Ü‘XXÚ
ÏOœËš[œÝ[˜ÙI‰œËœØÚY[T™[™\ŠLJJ_\™[[Ý™SXYÛ˜\ÚÝ

^Ý\Ë›XYËœÛ˜\ÚÝ	‰Š\Ë›XYœÛ˜\ÚÝ]›ÚY
__XÛÛœÝ\^Ú\Ð[š[X]YÚ[˜ÙT™\Ú^™NˆL\Ñ]™\•\]YˆL_KXÏVÈˆ‹–‹–H‹–ˆ—KÌLYLÎÛ]LÙ[˜Ý[ÛˆXÊKË‹Ê^ØÛÛœÝÛ]\Ý˜[Y\Î˜ßO\ÎØÖÚWI‰Š–ÚWOXÖÚWKËœÙ]Ý]XÕ˜[YJK
KÉ‰ŠÖÚWOL
J_Y[˜Ý[Ûˆ
J^ÚYŠKš\ÐÚXÚÙYÜ[Z\ÙY\X\HLKœ›ÛÝOOZJ\™]\›ŽØÛÛœÝÝš\ÝX[[[Y[œßOZK›Ü[ÛœÎÚYŠ\Ê\™]\›ŽØÛÛœÝPÙÊÊNÚYŠÚ[™ÝË“[Ý[Û’\ÓÜ[Z\ÙY[š[X][ÛŠ‹˜[œÙ›Ü›HŠJ^ØÛÛœÝÛ^[Ý]˜Ë^[Ý]Y™OZK›Ü[ÛœÎÝÚ[™ÝË“[Ý[ÛØ[˜Ù[Ü[Z\ÙY[š[X][ÛŠ‹˜[œÙ›Ü›H‹Jß
J_XÛÛœÝÜ\™[›ßOZNÛÉ‰ˆ[Ëš\ÐÚXÚÙYÜ[Z\ÙY\X\‰‰›
Ê_Y[˜Ý[ÛˆŒ
Ø]XÚ™\Ú^™S\Ý[™\ŽšKY˜][\™[œËYX\Ý\™TØÜ›Ûœ‹ÚXÚÒ\ÔØÜ›Û›ÛÝ›Ë™\Ù]˜[œÙ›Ü›N˜ßJ^Ü™]\›ˆÛ\ÜÞØÛÛœÝXÝÜŠ^ßKO\ÏËŠ
J^Ý\ËšYUŠÊË\Ë˜[š[X][Û’YL\Ë˜[š[X][ÛÛÛ[Z]YL\Ë˜Ú[™[[™]ÈÙ]\Ë›Ü[ÛœÏ^ßK\Ëš\Õ™YP[š[X][™ÏHLK\Ëš\Ð[š[X][Û›ØÚÙYHLK\Ëš\Ó^[Ý]\OHLK\Ëš\Ô›Ú™XÝ[Û‘\OHLK\Ëš\ÔÚ\™Y›Ú™XÝ[Û‘\OHLK\Ëš\Õ˜[œÙ›Ü›Q\OHLK\Ë\]SX[X[P›ØÚÙYHLK\Ë\]P›ØÚÙYžT™\Ú^™OHLK\Ëš\Õ\][™ÏHLK\Ëš\ÔÕ‘ÏHLK\Ë›™YYÔ™\Ù]HLK\ËœÚÝ[™\Ù]˜[œÙ›Ü›OHLK\Ëš\ÐÚXÚÙYÜ[Z\ÙY\X\HLK\Ë™YTØØ[O^ÞŒKNŒ_K\Ë™]™[[™\œÏ[™]ÈX\\Ëš\Õ™YP[š[X]YHLK\Ë›^[Ý]™\œÚ[ÛL\Ë\]TØÚY[YHLK\ËœØÚY[U\]OJ
OO\Ë\]J
K\Ëœ›Ú™XÝ[Û•\]TØÚY[YHLK\Ë˜ÚXÚÕ\]Q˜Z[YJ
OOžÝ\Ëš\Õ\][™É‰Š\Ëš\Õ\][™ÏHLK\Ë˜ÛX\[Û˜\ÚÝÊ
J_K\Ë\]T›Ú™XÝ[ÛJ
OOžÝ\Ëœ›Ú™XÝ[Û•\]TØÚY[YHLK\Ë››Ù\Ë™›Ü‘XXÚ
LŠK\Ë››Ù\Ë™›Ü‘XXÚ
ŒŠK\Ë››Ù\Ë™›Ü‘XXÚ
ÌŠK\Ë››Ù\Ë™›Ü‘XXÚ
LŠ_K\Ëœ™\ÛÛ™Y™[]]™U\™Ù]]L\Ë›[šÙY\™[™\œÚ[ÛL\Ëš\Ô›Ú™XÝYHLK\Ëš\Õš\ÚX›OHL\Ë˜[š[X][Û”›ÙÜ™\ÜÏL\ËœÚ\™Y›Ù\Ï[™]ÈX\\Ë›]\Ý˜[Y\ÏZ\Ëœ›ÛÝ^OÞKœ›ÛÝN\Ë\Ëœ]^OÖË‹‹žKœ]WN–×K\Ëœ\™[^K\Ë™\^OÞK™\
ÌNŒÙ›ÜŠ]LÞ\Ëœ]›[™ÝÞ
ÊÊ]\Ëœ]ÞKœÚÝ[™\Ù]˜[œÙ›Ü›OHLÝ\Ëœ›ÛÝOO]\É‰Š\Ë››Ù\Ï[™]ÈŠ_XY]™[\Ý[™\ŠJ^Ü™]\›ˆ\Ë™]™[[™\œËš\Ê
_\Ë™]™[[™\œËœÙ]
™]ÈXÊK\Ë™]™[[™\œË™Ù]

K˜Y
J_[›ÝYžS\Ý[™\œÊ‹‹žJ^ØÛÛœÝ]\Ë™]™[[™\œË™Ù]

NÞ	‰ž››ÝYžJ‹‹žJ_Z\Ó\Ý[™\œÊ
^Ü™]\›ˆ\Ë™]™[[™\œËš\Ê
_[[Ý[

^ÚYŠ\Ëš[œÝ[˜ÙJ\™]\›ŽÝ\Ëš\ÔÕ‘Ï\™Š
I‰ˆZ”Ê
K\Ëš[œÝ[˜ÙOZØÛÛœÝÛ^[Ý]YžK^[Ý]žš\ÝX[[[Y[œO]\Ë›Ü[ÛœÎÚYŠ	‰ˆ\˜Ý\œ™[	‰œ›[Ý[

K\Ëœ›ÛÝ››Ù\Ë˜Y
\ÊK\Ëœ\™[	‰\Ëœ\™[˜Ú[™[‹˜Y
\ÊK\Ëœ›ÛÝš\Õ™YP[š[X]Y	‰ŠJI‰Š\Ëš\Ó^[Ý]\OHL
KJ^Û]‹LØÛÛœÝJ
OO\Ëœ›ÛÝ\]P›ØÚÙYžT™\Ú^™OHLNÓœ™XY


OOžØ]Ú[™ÝËš[›™\•ÚYJKJ

OOžØÛÛœÝO]Ú[™ÝËš[›™\•ÚYÕHOOX‰‰ŠUK\Ëœ›ÛÝ\]P›ØÚÙYžT™\Ú^™OHL‰‰Š
K]ŒŠL
K\‹š\Ð[š[X]YÚ[˜ÙT™\Ú^™I‰Š\‹š\Ð[š[X]YÚ[˜ÙT™\Ú^™OHLK\Ë››Ù\Ë™›Ü‘XXÚ
^JJJ_J_^I‰\Ëœ›ÛÝœ™YÚ\Ý\”Ú\™Y›ÙJK\ÊK\Ë›Ü[ÛœË˜[š[X]HOOHLI‰œ	‰Š_
I‰\Ë˜Y]™[\Ý[™\Š™Y\]H‹
Ù[N‹\Ó^[Ý]Ú[™ÙY˜‹\Ô™[]]™S^[Ý]Ú[™ÙY•^[Ý]•_JOOžÚYŠ\Ëš\Õ™YP[š[X][Û›ØÚÙY

J^Ý\Ë\™Ù]]›ÚY\Ëœ™[]]™U\™Ù]]›ÚYÜ™]\›ŸXÛÛœÝÏ]\Ë›Ü[ÛœË˜[œÚ][ÛŸ™Ù]Y˜][˜[œÚ][ÛŠ
_Ì‹ÛÛ“^[Ý][š[X][Û”Ý\’Û“^[Ý][š[X][ÛÛÛ\]N•ŸO\™Ù]›ÜÊ
KÏH]\Ë\™Ù]^[Ý]XL
\Ë\™Ù]^[Ý]JKOHX‰‰•ÚYŠ\Ë›Ü[ÛœË›^[Ý]›ÛÝ\Ëœ™\Ý[YQœ›Û__‰‰Šß]\Ë˜Ý\œ™[[š[X][ÛŠJ^Ý\Ëœ™\Ý[YQœ›ÛI‰Š\Ëœ™\Ý[Z[™Ñœ›ÛO]\Ëœ™\Ý[YQœ›ÛK\Ëœ™\Ý[Z[™Ñœ›ÛKœ™\Ý[Z[™Ñœ›ÛO]›ÚY
NØÛÛœÝÏ^Ë‹‹’XÊË›^[Ý]ŠKÛ”^N’ÛÛÛ\]N•ŸNÊœÚÝ[™YXÙS[Ý[ÛŸ\Ë›Ü[ÛœË›^[Ý]›ÛÝ
I‰ŠË™[^OLË\OHLJK\ËœÝ\[š[X][ÛŠÊK\ËœÙ][š[X][Û“ÜšYÚ[Š‹KËœ]
_Y[ÙHŸ^J\ÊK\Ëš\ÓXY

I‰\Ë›Ü[ÛœË›Û‘^]ÛÛ\]I‰\Ë›Ü[ÛœË›Û‘^]ÛÛ\]J
NÝ\Ë\™Ù]^[Ý]U_J_][›[Ý[

^Ý\Ë›Ü[ÛœË›^[Ý]Y	‰\ËÚ[\]J
K\Ëœ›ÛÝ››Ù\Ëœ™[[Ý™J\ÊNØÛÛœÝ]\Ë™Ù]ÝXÚÊ
NÚ	‰šœ™[[Ý™J\ÊK\Ëœ\™[	‰\Ëœ\™[˜Ú[™[‹™[]J\ÊK\Ëš[œÝ[˜ÙO]›ÚY\Ë™]™[[™\œË˜ÛX\Š
K›Š\Ë\]T›Ú™XÝ[ÛŠ_X›ØÚÕ\]J
^Ý\Ë\]SX[X[P›ØÚÙYHL][˜›ØÚÕ\]J
^Ý\Ë\]SX[X[P›ØÚÙYHL_Z\Õ\]P›ØÚÙY

^Ü™]\›ˆ\Ë\]SX[X[P›ØÚÙY\Ë\]P›ØÚÙYžT™\Ú^™_Z\Õ™YP[š[X][Û›ØÚÙY

^Ü™]\›ˆ\Ëš\Ð[š[X][Û›ØÚÙY\Ëœ\™[	‰\Ëœ\™[š\Õ™YP[š[X][Û›ØÚÙY

_L_\Ý\\]J
^Ý\Ëš\Õ\]P›ØÚÙY

_
\Ëš\Õ\][™ÏHL\Ë››Ù\É‰\Ë››Ù\Ë™›Ü‘XXÚ
ŒŠK\Ë˜[š[X][Û’Y
ÊÊ_YÙ]˜[œÙ›Ü›U[\]J
^ØÛÛœÝÝš\ÝX[[[Y[šO]\Ë›Ü[ÛœÎÜ™]\›ˆ	‰š™Ù]›ÜÊ
K˜[œÙ›Ü›U[\]_]Ú[\]JHL
^ÚYŠ\Ëœ›ÛÝš\Õ™YP[š[X]YHL\Ëœ›ÛÝš\Õ\]P›ØÚÙY

J^Ý\Ë›Ü[ÛœË›Û‘^]ÛÛ\]I‰\Ë›Ü[ÛœË›Û‘^]ÛÛ\]J
NÜ™]\›ŸZYŠÚ[™ÝË“[Ý[ÛØ[˜Ù[Ü[Z\ÙY[š[X][Û‰‰ˆ]\Ëš\ÐÚXÚÙYÜ[Z\ÙY\X\‰‰›
\ÊK]\Ëœ›ÛÝš\Õ\][™É‰\Ëœ›ÛÝœÝ\\]J
K\Ëš\Ó^[Ý]\J\™]\›ŽÝ\Ëš\Ó^[Ý]\OHLÙ›ÜŠ]LÝ\Ëœ]›[™ÝÝŠÊÊ^ØÛÛœÝ]\Ëœ]Ý—NØ‹œÚÝ[™\Ù]˜[œÙ›Ü›OHL
\[Ùˆ‹›]\Ý˜[Y\ËžOHœÝš[™ÈŸ\[Ùˆ‹›]\Ý˜[Y\ËžOOHœÝš[™ÈŠI‰Š‹š\Ó^[Ý]\OHL
K‹\]TØÜ›Û
œÛ˜\ÚÝŠK‹›Ü[ÛœË›^[Ý]›ÛÝ	‰˜‹Ú[\]JLJ_XÛÛœÝÛ^[Ý]YžK^[Ý]žO]\Ë›Ü[ÛœÎÚYŠOOO]›ÚY	‰ˆ^
\™]\›ŽØÛÛœÝ]\Ë™Ù]˜[œÙ›Ü›U[\]J
NÝ\Ëœ™]•˜[œÙ›Ü›U[\]U˜[YO\Ü
\Ë›]\Ý˜[Y\ËˆŠN›ÚY\Ë\]TÛ˜\ÚÝ

K	‰\Ë››ÝYžS\Ý[™\œÊÚ[\]HŠ_]\]J
^ÚYŠ\Ë\]TØÚY[YHLK\Ëš\Õ\]P›ØÚÙY

J^ØÛÛœÝ]\Ë\]P›ØÚÙYžT™\Ú^™NÝ\Ë[˜›ØÚÕ\]J
K\Ë\]P›ØÚÙYžT™\Ú^™OHLK\Ë˜ÛX\[Û˜\ÚÝÊ
K	‰\Ë››Ù\Ë™›Ü‘XXÚ
ÌŠK\Ë››Ù\Ë™›Ü‘XXÚ
JNÜ™]\›ŸZYŠ\Ë˜[š[X][Û’Y]\Ë˜[š[X][ÛÛÛ[Z]Y
^Ý\Ë››Ù\Ë™›Ü‘XXÚ
JNÜ™]\›Ÿ]\Ë˜[š[X][ÛÛÛ[Z]Y]\Ë˜[š[X][Û’Y\Ëš\Õ\][™ÏÊ\Ëš\Õ\][™ÏHLK\Ë››Ù\Ë™›Ü‘XXÚ
ÌŠK\Ë››Ù\Ë™›Ü‘XXÚ
ŒŠK\Ë››Ù\Ë™›Ü‘XXÚ
LŠK\Ë››Ù\Ë™›Ü‘XXÚ
ŒŠJN\Ë››Ù\Ë™›Ü‘XXÚ
JK\Ë˜ÛX\[Û˜\ÚÝÊ
NØÛÛœÝO[ÙK››ÝÊ
NÛ™K™[ORYJYLËÍŒK[™K[Y\Ý[\
K™K[Y\Ý[\^K™Kš\Ô›ØÙ\ÜÚ[™ÏHLK\]Kœ›ØÙ\ÜÊ™JKKœ™T™[™\‹œ›ØÙ\ÜÊ™JKKœ™[™\‹œ›ØÙ\ÜÊ™JK™Kš\Ô›ØÙ\ÜÚ[™ÏHL_YY\]J
^Ý\Ë\]TØÚY[Y
\Ë\]TØÚY[YHLÙ‹œ™XY
\ËœØÚY[U\]JJ_XÛX\[Û˜\ÚÝÊ
^Ý\Ë››Ù\Ë™›Ü‘XXÚ
ŠK\ËœÚ\™Y›Ù\Ë™›Ü‘XXÚ
LŠ_\ØÚY[U\]T›Ú™XÝ[ÛŠ
^Ý\Ëœ›Ú™XÝ[Û•\]TØÚY[Y
\Ëœ›Ú™XÝ[Û•\]TØÚY[YHLœ™T™[™\Š\Ë\]T›Ú™XÝ[Û‹LKL
J_\ØÚY[PÚXÚÐY\•[›[Ý[

^ÓœÜÝ™[™\Š

OOžÝ\Ëš\Ó^[Ý]\OÝ\Ëœ›ÛÝ™Y\]J
N\Ëœ›ÛÝ˜ÚXÚÕ\]Q˜Z[Y

_J_]\]TÛ˜\ÚÝ

^Ý\ËœÛ˜\ÚÝ]\Ëš[œÝ[˜Ù_
\ËœÛ˜\ÚÝ]\Ë›YX\Ý\™J
K\ËœÛ˜\ÚÝ	‰ˆ]YJ\ËœÛ˜\ÚÝ›YX\Ý\™Y›Þž
I‰ˆ]YJ\ËœÛ˜\ÚÝ›YX\Ý\™Y›ÞžJI‰Š\ËœÛ˜\ÚÝ]›ÚY
J_]\]S^[Ý]

^ÚYŠ]\Ëš[œÝ[˜Ù_
\Ë\]TØÜ›Û

KJ\Ë›Ü[ÛœË˜[Ø^\ÓYX\Ý\™S^[Ý]	‰\Ëš\ÓXY

JI‰ˆ]\Ëš\Ó^[Ý]\JJ\™]\›ŽÚYŠ\Ëœ™\Ý[YQœ›ÛI‰ˆ]\Ëœ™\Ý[YQœ›ÛKš[œÝ[˜ÙJY›ÜŠ]LÞ\Ëœ]›[™ÝÞ
ÊÊ]\Ëœ]ÞK\]TØÜ›Û

NØÛÛœÝ]\Ë›^[Ý]Ý\Ë›^[Ý]]\Ë›YX\Ý\™JLJK\Ë›^[Ý]™\œÚ[ÛŠÊË\Ë›^[Ý]ÛÜœ™XÝY
\Ë›^[Ý]ÛÜœ™XÝYRÝ

JK\Ëš\Ó^[Ý]\OHLK\Ëœ›Ú™XÝ[Û‘[O]›ÚY\Ë››ÝYžS\Ý[™\œÊ›YX\Ý\™H‹\Ë›^[Ý]›^[Ý]›Þ
NØÛÛœÝÝš\ÝX[[[Y[ž_O]\Ë›Ü[ÛœÎÞI‰žK››ÝYžJ“^[Ý]YX\Ý\™H‹\Ë›^[Ý]›^[Ý]›ÞÚ›^[Ý]›Þ›ÚY
_]\]TØÜ›Û
H›YX\Ý\™HŠ^Û]OHHJ\Ë›Ü[ÛœË›^[Ý]ØÜ›Û	‰\Ëš[œÝ[˜ÙJNÚYŠ\ËœØÜ›Û	‰\ËœØÜ›Û˜[š[X][Û’YOO]\Ëœ›ÛÝ˜[š[X][Û’Y	‰\ËœØÜ›Ûœ\ÙOOOZ	‰ŠOHLJKI‰\Ëš[œÝ[˜ÙJ^ØÛÛœÝ[Ê\Ëš[œÝ[˜ÙJNÝ\ËœØÜ›Û^Ø[š[X][Û’Y\Ëœ›ÛÝ˜[š[X][Û’Y\ÙNš\Ô›ÛÝžÙ™œÙ]œŠ\Ëš[œÝ[˜ÙJKØ\Ô›ÛÝ\ËœØÜ›ÛÝ\ËœØÜ›Ûš\Ô›ÛÝž__\™\Ù]˜[œÙ›Ü›J
^ÚYŠXÊ\™]\›ŽØÛÛœÝ]\Ëš\Ó^[Ý]\_\ËœÚÝ[™\Ù]˜[œÙ›Ü›_\Ë›Ü[ÛœË˜[Ø^\ÓYX\Ý\™S^[Ý]O]\Ëœ›Ú™XÝ[Û‘[I‰ˆZL
\Ëœ›Ú™XÝ[Û‘[JK]\Ë™Ù]˜[œÙ›Ü›U[\]J
K^Þ
\Ë›]\Ý˜[Y\ËˆŠN›ÚY\OO]\Ëœ™]•˜[œÙ›Ü›U[\]U˜[YNÚ	‰\Ëš[œÝ[˜ÙI‰Š_J\Ë›]\Ý˜[Y\Ê_ŠI‰ŠÊ\Ëš[œÝ[˜ÙK
K\ËœÚÝ[™\Ù]˜[œÙ›Ü›OHLK\ËœØÚY[T™[™\Š
J_[YX\Ý\™JHL
^ØÛÛœÝO]\Ë›YX\Ý\™TYÙP›Þ

NÛ]]\Ëœ™[[Ý™Q[[Y[ØÜ›Û
JNÜ™]\›ˆ	‰Š]\Ëœ™[[Ý™U˜[œÙ›Ü›J
JKŠ
KØ[š[X][Û’Y\Ëœ›ÛÝ˜[š[X][Û’YYX\Ý\™Y›ÞžK^[Ý]›Þž]\Ý˜[Y\ÎžßKÛÝ\˜ÙN\ËšY_[YX\Ý\™TYÙP›Þ

^ØÛÛœÝÝš\ÝX[[[Y[šO]\Ë›Ü[ÛœÎÚYŠZ
\™]\›ˆÝ

NØÛÛœÝOZ›YX\Ý\™UšY]ÜÜ›Þ

NÚYŠJ\ËœØÜ›ÛËØ\Ô›ÛÝ\Ëœ]œÛÛYJÌŠJJ^ØÛÛœÝÜØÜ›ÛœO]\Ëœ›ÛÝÜ	‰ŠÙJKž›Ù™œÙ]ž
KÙJKžK›Ù™œÙ]žJJ_\™]\›ˆ_\™[[Ý™Q[[Y[ØÜ›Û

^ØÛÛœÝORÝ

NÚYŠJK
K\ËœØÜ›ÛËØ\Ô›ÛÝ
\™]\›ˆNÙ›ÜŠ]LÞ\Ëœ]›[™ÝÞ
ÊÊ^ØÛÛœÝ]\Ëœ]ÞKÜØÜ›Û‹Ü[ÛœÎ˜ŸO\ÜOO]\Ëœ›ÛÝ	‰‰‰˜‹›^[Ý]ØÜ›Û	‰Š‹Ø\Ô›ÛÝ	‰’JK
KÙJKž‹›Ù™œÙ]ž
KÙJKžK‹›Ù™œÙ]žJJ_\™]\›ˆ_X\U˜[œÙ›Ü›JOHLK
^ØÛÛœÝ^Ý

NÒJ
NÙ›ÜŠ]LÝ\Ëœ]›[™ÝÝŠÊÊ^ØÛÛœÝ]\Ëœ]Ý—NÈ^I‰˜‹›Ü[ÛœË›^[Ý]ØÜ›Û	‰˜‹œØÜ›Û	‰˜ˆOOX‹œ›ÛÝ	‰ŠÙJžX‹œØÜ›Û›Ù™œÙ]ž
KÙJžKX‹œØÜ›Û›Ù™œÙ]žJJKJ‹›]\Ý˜[Y\ÊI‰œœŠ‹›]\Ý˜[Y\Ë‹›^[Ý]Ë›^[Ý]›Þ
_\™]\›ˆJ\Ë›]\Ý˜[Y\ÊI‰œœŠ\Ë›]\Ý˜[Y\Ë\Ë›^[Ý]Ë›^[Ý]›Þ
K\™[[Ý™U˜[œÙ›Ü›J
^ØÛÛœÝORÝ

NÒJK
NÙ›ÜŠ]LÞ\Ëœ]›[™ÝÞ
ÊÊ^ØÛÛœÝ]\Ëœ]ÞNÚYŠYJ›]\Ý˜[Y\ÊJXÛÛ[YNÛ]ŽÜš[œÝ[˜ÙI‰Š˜Ê›]\Ý˜[Y\ÊI‰œ\]TÛ˜\ÚÝ

KRÝ

KJ‹›YX\Ý\™TYÙP›Þ

JJK^JK›]\Ý˜[Y\ËœÛ˜\ÚÝË›^[Ý]›ÞŠ_\™]\›ˆJ\Ë›]\Ý˜[Y\ÊI‰š^JK\Ë›]\Ý˜[Y\ÊK_\Ù]\™Ù][J
^Ý\Ë\™Ù][OZ\Ëœ›ÛÝœØÚY[U\]T›Ú™XÝ[ÛŠ
K\Ëš\Ô›Ú™XÝ[Û‘\OHL\Ù]Ü[ÛœÊ
^Ý\Ë›Ü[ÛœÏ^Ë‹‹\Ë›Ü[ÛœË‹‹šÜ›ÜÜÙ˜YNš˜Ü›ÜÜÙ˜YHOO]›ÚYÚ˜Ü›ÜÜÙ˜YNˆL_XÛX\“YX\Ý\™[Y[Ê
^Ý\ËœØÜ›Û]›ÚY\Ë›^[Ý]]›ÚY\ËœÛ˜\ÚÝ]›ÚY\Ëœ™]•˜[œÙ›Ü›U[\]U˜[YO]›ÚY\Ë\™Ù][O]›ÚY\Ë\™Ù]]›ÚY\Ëš\Ó^[Ý]\OHL_Y›Ü˜ÙT™[]]™T\™[Ô™\ÛÛ™U\™Ù]

^Ý\Ëœ™[]]™T\™[	‰\Ëœ™[]]™T\™[œ™\ÛÛ™Y™[]]™U\™Ù]]OO[™K[Y\Ý[\	‰\Ëœ™[]]™T\™[œ™\ÛÛ™U\™Ù][JL
_\™\ÛÛ™U\™Ù][JHLJ^ØÛÛœÝO]\Ë™Ù]XY

NÝ\Ëš\Ô›Ú™XÝ[Û‘\_
\Ëš\Ô›Ú™XÝ[Û‘\O^Kš\Ô›Ú™XÝ[Û‘\JK\Ëš\Õ˜[œÙ›Ü›Q\_
\Ëš\Õ˜[œÙ›Ü›Q\O^Kš\Õ˜[œÙ›Ü›Q\JK\Ëš\ÔÚ\™Y›Ú™XÝ[Û‘\_
\Ëš\ÔÚ\™Y›Ú™XÝ[Û‘\O^Kš\ÔÚ\™Y›Ú™XÝ[Û‘\JNØÛÛœÝHH]\Ëœ™\Ý[Z[™Ñœ›Û_\ÈOO^NÚYŠJ	‰\Ëš\ÔÚ\™Y›Ú™XÝ[Û‘\_\Ëš\Ô›Ú™XÝ[Û‘\_\Ëœ\™[Ëš\Ô›Ú™XÝ[Û‘\_\Ë˜][\Ô™\ÛÛ™T™[]]™U\™Ù]\Ëœ›ÛÝ\]P›ØÚÙYžT™\Ú^™JJ\™]\›ŽØÛÛœÝÛ^[Ý]‹^[Ý]Y˜ŸO]\Ë›Ü[ÛœÎÚYŠ]\Ë›^[Ý]JŸŠJ\™]\›ŽÝ\Ëœ™\ÛÛ™Y™[]]™U\™Ù]][™K[Y\Ý[\ØÛÛœÝ]\Ë™Ù]ÛÜÙ\Ý›Ú™XÝ[™Ô\™[

NÕ	‰\Ë›[šÙY\™[™\œÚ[ÛˆOOU›^[Ý]™\œÚ[Û‰‰ˆU›Ü[ÛœË›^[Ý]›ÛÝ	‰\Ëœ™[[Ý™T™[]]™U\™Ù]

K]\Ë\™Ù][I‰ˆ]\Ëœ™[]]™U\™Ù]	‰Š\Ë›Ü[ÛœË›^[Ý][˜ÚÜˆOOHLI‰•	‰•›^[Ý]Ý\Ë˜Ü™X]T™[]]™U\™Ù]
\Ë›^[Ý]›^[Ý]›Þ›^[Ý]›^[Ý]›Þ
N\Ëœ™[[Ý™T™[]]™U\™Ù]

JKJ]\Ëœ™[]]™U\™Ù]	‰ˆ]\Ë\™Ù][JI‰Š\Ë\™Ù]
\Ë\™Ù]RÝ

K\Ë\™Ù]Ú]˜[œÙ›Ü›\ÏRÝ

JK\Ëœ™[]]™U\™Ù]	‰\Ëœ™[]]™U\™Ù]ÜšYÚ[‰‰\Ëœ™[]]™T\™[	‰\Ëœ™[]]™T\™[\™Ù]Ê\Ë™›Ü˜ÙT™[]]™T\™[Ô™\ÛÛ™U\™Ù]

KŠ\Ë\™Ù]\Ëœ™[]]™U\™Ù]\Ëœ™[]]™T\™[\™Ù]\Ë›Ü[ÛœË›^[Ý][˜ÚÜŸ›ÚY
JN\Ë\™Ù][OÊ\Ëœ™\Ý[Z[™Ñœ›ÛOÝ\Ë˜\U˜[œÙ›Ü›J\Ë›^[Ý]›^[Ý]›ÞLK\Ë\™Ù]
N’J\Ë\™Ù]\Ë›^[Ý]›^[Ý]›Þ
KÊ\Ë\™Ù]\Ë\™Ù][JJN’J\Ë\™Ù]\Ë›^[Ý]›^[Ý]›Þ
K\Ë˜][\Ô™\ÛÛ™T™[]]™U\™Ù]	‰Š\Ë˜][\Ô™\ÛÛ™T™[]]™U\™Ù]HLK\Ë›Ü[ÛœË›^[Ý][˜ÚÜˆOOHLI‰•	‰ˆHUœ™\Ý[Z[™Ñœ›ÛOOHH]\Ëœ™\Ý[Z[™Ñœ›ÛI‰ˆU›Ü[ÛœË›^[Ý]ØÜ›Û	‰•\™Ù]	‰\Ë˜[š[X][Û”›ÙÜ™\ÜÈOOLOÝ\Ë˜Ü™X]T™[]]™U\™Ù]
\Ë\™Ù]\™Ù]
N\Ëœ™[]]™T\™[]\Ëœ™[]]™U\™Ù]]›ÚY
J_YÙ]ÛÜÙ\Ý›Ú™XÝ[™Ô\™[

^ÚYŠJ]\Ëœ\™[˜Ê\Ëœ\™[›]\Ý˜[Y\Ê_Ê\Ëœ\™[›]\Ý˜[Y\ÊJJ\™]\›ˆ\Ëœ\™[š\Ô›Ú™XÝ[™Ê
OÝ\Ëœ\™[\Ëœ\™[™Ù]ÛÜÙ\Ý›Ú™XÝ[™Ô\™[

_Z\Ô›Ú™XÝ[™Ê
^Ü™]\›ˆHJ
\Ëœ™[]]™U\™Ù]\Ë\™Ù][_\Ë›Ü[ÛœË›^[Ý]›ÛÝ
I‰\Ë›^[Ý]
_XÜ™X]T™[]]™U\™Ù]
K
^Ý\Ëœ™[]]™T\™[Z\Ë›[šÙY\™[™\œÚ[ÛZ›^[Ý]™\œÚ[Û‹\Ë™›Ü˜ÙT™[]]™T\™[Ô™\ÛÛ™U\™Ù]

K\Ëœ™[]]™U\™Ù]RÝ

K\Ëœ™[]]™U\™Ù]ÜšYÚ[RÝ

KŠ\Ëœ™[]]™U\™Ù]ÜšYÚ[‹K\Ë›Ü[ÛœË›^[Ý][˜ÚÜŸ›ÚY
KJ\Ëœ™[]]™U\™Ù]\Ëœ™[]]™U\™Ù]ÜšYÚ[Š_\™[[Ý™T™[]]™U\™Ù]

^Ý\Ëœ™[]]™T\™[]\Ëœ™[]]™U\™Ù]]›ÚYXØ[Ô›Ú™XÝ[ÛŠ
^ØÛÛœÝ]\Ë™Ù]XY

KOHH]\Ëœ™\Ý[Z[™Ñœ›Û_\ÈOOZÛ]HLÚYŠ
\Ëš\Ô›Ú™XÝ[Û‘\_\Ëœ\™[Ëš\Ô›Ú™XÝ[Û‘\JI‰ŠHLJKI‰Š\Ëš\ÔÚ\™Y›Ú™XÝ[Û‘\_\Ëš\Õ˜[œÙ›Ü›Q\JI‰ŠHLJK\Ëœ™\ÛÛ™Y™[]]™U\™Ù]]OO[™K[Y\Ý[\	‰ŠHLJK
\™]\›ŽØÛÛœÝÛ^[Ý]œ^[Ý]YŸO]\Ë›Ü[ÛœÎÚYŠ\Ëš\Õ™YP[š[X][™ÏHHJ\Ëœ\™[	‰\Ëœ\™[š\Õ™YP[š[X][™ß\Ë˜Ý\œ™[[š[X][ÛŸ\Ëœ[™[™Ð[š[X][ÛŠK\Ëš\Õ™YP[š[X][™ß
\Ë\™Ù][O]\Ëœ™[]]™U\™Ù]]›ÚY
K]\Ë›^[Ý]JŠJ\™]\›ŽÒJ\Ë›^[Ý]ÛÜœ™XÝY\Ë›^[Ý]›^[Ý]›Þ
NØÛÛœÝ]\Ë™YTØØ[Kž]\Ë™YTØØ[KžNÕ”Ê\Ë›^[Ý]ÛÜœ™XÝY\Ë™YTØØ[K\Ëœ]JK›^[Ý]	‰ˆZ\™Ù]	‰Š\Ë™YTØØ[KžOOL_\Ë™YTØØ[KžHOOLJI‰Š\™Ù]Z›^[Ý]›^[Ý]›Þ\™Ù]Ú]˜[œÙ›Ü›\ÏRÝ

JNØÛÛœÝÝ\™Ù]•_OZÚYŠUJ^Ý\Ëœ™]”›Ú™XÝ[Û‘[I‰Š\Ë˜Ü™X]T›Ú™XÝ[Û‘[\Ê
K\ËœØÚY[T™[™\Š
JNÜ™]\›ŸH]\Ëœ›Ú™XÝ[Û‘[_]\Ëœ™]”›Ú™XÝ[Û‘[OÝ\Ë˜Ü™X]T›Ú™XÝ[Û‘[\Ê
NŠÜ
\Ëœ™]”›Ú™XÝ[Û‘[Kž\Ëœ›Ú™XÝ[Û‘[Kž
KÜ
\Ëœ™]”›Ú™XÝ[Û‘[KžK\Ëœ›Ú™XÝ[Û‘[KžJJKÜÊ\Ëœ›Ú™XÝ[Û‘[K\Ë›^[Ý]ÛÜœ™XÝYK\Ë›]\Ý˜[Y\ÊK
\Ë™YTØØ[KžOOXŸ\Ë™YTØØ[KžHOOU[ÞJ\Ëœ›Ú™XÝ[Û‘[Kž\Ëœ™]”›Ú™XÝ[Û‘[Kž
_[ÞJ\Ëœ›Ú™XÝ[Û‘[KžK\Ëœ™]”›Ú™XÝ[Û‘[KžJJI‰Š\Ëš\Ô›Ú™XÝYHL\ËœØÚY[T™[™\Š
K\Ë››ÝYžS\Ý[™\œÊœ›Ú™XÝ[Û•\]H‹JJ_ZYJ
^Ý\Ëš\Õš\ÚX›OHL_\ÚÝÊ
^Ý\Ëš\Õš\ÚX›OHL\ØÚY[T™[™\ŠHL
^ÚYŠ\Ë›Ü[ÛœËš\ÝX[[[Y[ËœØÚY[T™[™\Š
K
^ØÛÛœÝO]\Ë™Ù]ÝXÚÊ
NÞI‰žKœØÚY[T™[™\Š
_]\Ëœ™\Ý[Z[™Ñœ›ÛI‰ˆ]\Ëœ™\Ý[Z[™Ñœ›ÛKš[œÝ[˜ÙI‰Š\Ëœ™\Ý[Z[™Ñœ›ÛO]›ÚY
_XÜ™X]T›Ú™XÝ[Û‘[\Ê
^Ý\Ëœ™]”›Ú™XÝ[Û‘[O[ØJ
K\Ëœ›Ú™XÝ[Û‘[O[ØJ
K\Ëœ›Ú™XÝ[Û‘[UÚ]˜[œÙ›Ü›O[ØJ
_\Ù][š[X][Û“ÜšYÚ[ŠOHLK
^ØÛÛœÝ]\ËœÛ˜\ÚÝ\Ü›]\Ý˜[Y\ÎžßK^Ë‹‹\Ë›]\Ý˜[Y\ßK[ØJ
NÊ]\Ëœ™[]]™T\™[]\Ëœ™[]]™T\™[›Ü[ÛœË›^[Ý]›ÛÝ
I‰Š\Ëœ™[]]™U\™Ù]]\Ëœ™[]]™U\™Ù]ÜšYÚ[]›ÚY
K\Ë˜][\Ô™\ÛÛ™T™[]]™U\™Ù]H^NØÛÛœÝORÝ

KÏ\ÜœÛÝ\˜ÙN›ÚY]\Ë›^[Ý]Ý\Ë›^[Ý]œÛÝ\˜ÙN›ÚYPÈOORÏ]\Ë™Ù]ÝXÚÊ
KOHQßË›Y[X™\œË›[™ÝLKÏHHJ‰‰ˆ\I‰\Ë›Ü[ÛœË˜Ü›ÜÜÙ˜YOOOHL	‰ˆ]\Ëœ]œÛÛYJŒŠJNÝ\Ë˜[š[X][Û”›ÙÜ™\ÜÏLÛ]ÎØÛÛœÝ^Ëš[\œÛ]T›Ú™XÝ[ÛŠ
NÝ\Ë›Z^\™Ù][O[OžØÛÛœÝ][ÌYLËOVËŠ]
NÔOÊž˜[œÛ]OTKžžœØØ[OT
žœØØ[KK]
Kž›ÜšYÚ[Zž›ÜšYÚ[‹ž›ÜšYÚ[”Ú[Zž›ÜšYÚ[”Ú[žK˜[œÛ]OTKžKžKœØØ[OT
žKœØØ[KK]
KžK›ÜšYÚ[ZžK›ÜšYÚ[‹žK›ÜšYÚ[”Ú[ZžK›ÜšYÚ[”Ú[
NŠJžž]
KJžKžK]
JK\ËœÙ]\™Ù][J
K\Ëœ™[]]™U\™Ù]	‰\Ëœ™[]]™U\™Ù]ÜšYÚ[‰‰\Ë›^[Ý]	‰\Ëœ™[]]™T\™[	‰\Ëœ™[]]™T\™[›^[Ý]	‰ŠŠK\Ë›^[Ý]›^[Ý]›Þ\Ëœ™[]]™T\™[›^[Ý]›^[Ý]›Þ\Ë›Ü[ÛœË›^[Ý][˜ÚÜŸ›ÚY
KŒŠ\Ëœ™[]]™U\™Ù]\Ëœ™[]]™U\™Ù]ÜšYÚ[‹K]
KÉ‰˜ÌŠ\Ëœ™[]]™U\™Ù]ÊI‰Š\Ëš\Ô›Ú™XÝ[Û‘\OHLJKß
ÏRÝ

JKJË\Ëœ™[]]™U\™Ù]
JK‰‰Š\Ë˜[š[X][Û•˜[Y\ÏX‹Š‹‹\Ë›]\Ý˜[Y\Ë]ËJJKI‰”Kœ›Ý]HOO]›ÚY	‰Š\Ë˜[š[X][Û•˜[Y\ß
\Ë˜[š[X][Û•˜[Y\ÏXŠK\Ë˜[š[X][Û•˜[Y\Ëœ]›Ý][ÛTKœ›Ý]JK\Ëœ›ÛÝœØÚY[U\]T›Ú™XÝ[ÛŠ
K\ËœØÚY[T™[™\Š
K\Ë˜[š[X][Û”›ÙÜ™\ÜÏX]K\Ë›Z^\™Ù][J\Ë›Ü[ÛœË›^[Ý]›ÛÝÌYLÎŒ
_\Ý\[š[X][ÛŠ
^Ý\Ë››ÝYžS\Ý[™\œÊ˜[š[X][Û”Ý\ŠK\Ë˜Ý\œ™[[š[X][ÛËœÝÜ

K\Ëœ™\Ý[Z[™Ñœ›ÛOË˜Ý\œ™[[š[X][ÛËœÝÜ

K\Ëœ[™[™Ð[š[X][Û‰‰Š›Š\Ëœ[™[™Ð[š[X][ÛŠK\Ëœ[™[™Ð[š[X][Û]›ÚY
K\Ëœ[™[™Ð[š[X][ÛS\]J

OOžÝ\‹š\Ð[š[X]YÚ[˜ÙT™\Ú^™OHL\Ë›[Ý[Û•˜[Y_
\Ë›[Ý[Û•˜[YOZJ
JK\Ë›[Ý[Û•˜[YKš[\
LJK\Ë˜Ý\œ™[[š[X][Û^LŠ\Ë›[Ý[Û•˜[YKÌYL×KË‹‹š™[ØÚ]NŒ\ÔÞ[˜ÎˆLÛ•\]NžOOžÝ\Ë›Z^\™Ù][JJK›Û•\]I‰š›Û•\]JJ_KÛÛÛ\]NŠ
OOžÚ›ÛÛÛ\]I‰š›ÛÛÛ\]J
K\Ë˜ÛÛ\]P[š[X][ÛŠ
__JK\Ëœ™\Ý[Z[™Ñœ›ÛI‰Š\Ëœ™\Ý[Z[™Ñœ›ÛK˜Ý\œ™[[š[X][Û]\Ë˜Ý\œ™[[š[X][ÛŠK\Ëœ[™[™Ð[š[X][Û]›ÚYJ_XÛÛ\]P[š[X][ÛŠ
^Ý\Ëœ™\Ý[Z[™Ñœ›ÛI‰Š\Ëœ™\Ý[Z[™Ñœ›ÛK˜Ý\œ™[[š[X][Û]›ÚY\Ëœ™\Ý[Z[™Ñœ›ÛKœ™\Ù\™SÜXÚ]O]›ÚY
NØÛÛœÝ]\Ë™Ù]ÝXÚÊ
NÚ	‰š™^][š[X][ÛÛÛ\]J
K\Ëœ™\Ý[Z[™Ñœ›ÛO]\Ë˜Ý\œ™[[š[X][Û]\Ë˜[š[X][Û•˜[Y\Ï]›ÚY\Ë››ÝYžS\Ý[™\œÊ˜[š[X][ÛÛÛ\]HŠ_Yš[š\Ú[š[X][ÛŠ
^Ý\Ë˜Ý\œ™[[š[X][Û‰‰Š\Ë›Z^\™Ù][I‰\Ë›Z^\™Ù][JÌŠK\Ë˜Ý\œ™[[š[X][Û‹œÝÜ

JK\Ë˜ÛÛ\]P[š[X][ÛŠ
_X\U˜[œÙ›Ü›\ÕÕ\™Ù]

^ØÛÛœÝ]\Ë™Ù]XY

NÛ]Ý\™Ù]Ú]˜[œÙ›Ü›\ÎžK\™Ù]ž^[Ý]œ]\Ý˜[Y\ÎŸOZÚYŠJ^_^\
J^ÚYŠ\ÈOOZ	‰\Ë›^[Ý]	‰œ	‰›Ì
\Ë›Ü[ÛœË˜[š[X][Û•\K\Ë›^[Ý]›^[Ý]›Þ›^[Ý]›Þ
J^Þ]\Ë\™Ù]Ý

NØÛÛœÝ]YJ\Ë›^[Ý]›^[Ý]›Þž
NÞž›Z[Z\™Ù]ž›Z[‹ž›X^^ž›Z[ŠØŽØÛÛœÝ]YJ\Ë›^[Ý]›^[Ý]›ÞžJNÞžK›Z[Z\™Ù]žK›Z[‹žK›X^^žK›Z[ŠÕRJK
KœŠKŠKÜÊ\Ëœ›Ú™XÝ[Û‘[UÚ]˜[œÙ›Ü›K\Ë›^[Ý]ÛÜœ™XÝYKŠ__\™YÚ\Ý\”Ú\™Y›ÙJJ^Ý\ËœÚ\™Y›Ù\Ëš\Ê
_\ËœÚ\™Y›Ù\ËœÙ]
™]ÈŒŠK\ËœÚ\™Y›Ù\Ë™Ù]

K˜Y
JNØÛÛœÝ^K›Ü[ÛœËš[š]X[›Û[Ý[ÛÛÛ™šYÎÞKœ›Û[ÝJÝ˜[œÚ][ÛŽœÜ˜[œÚ][ÛŽ›ÚY™\Ù\™Q›ÛÝÓÜXÚ]Nœ	‰œœÚÝ[™\Ù\™Q›ÛÝÓÜXÚ]OÜœÚÝ[™\Ù\™Q›ÛÝÓÜXÚ]JJN›ÚYJ_Z\ÓXY

^ØÛÛœÝ]\Ë™Ù]ÝXÚÊ
NÜ™]\›ˆÚ›XYOO]\ÎˆLYÙ]XY

^ØÛÛœÝÛ^[Ý]YšO]\Ë›Ü[ÛœÎÜ™]\›ˆÝ\Ë™Ù]ÝXÚÊ
OË›XY\Î\ßYÙ]™]“XY

^ØÛÛœÝÛ^[Ý]YšO]\Ë›Ü[ÛœÎÜ™]\›ˆÝ\Ë™Ù]ÝXÚÊ
OËœ™]“XY›ÚYYÙ]ÝXÚÊ
^ØÛÛœÝÛ^[Ý]YšO]\Ë›Ü[ÛœÎÚYŠ
\™]\›ˆ\Ëœ›ÛÝœÚ\™Y›Ù\Ë™Ù]

_\›Û[ÝJÛ™YYÔ™\Ù]š˜[œÚ][ÛŽžK™\Ù\™Q›ÛÝÓÜXÚ]NžO^ßJ^ØÛÛœÝ]\Ë™Ù]ÝXÚÊ
NÜ	‰œœ›Û[ÝJ\Ë
K	‰Š\Ëœ›Ú™XÝ[Û‘[O]›ÚY\Ë›™YYÔ™\Ù]HL
KI‰\ËœÙ]Ü[ÛœÊÝ˜[œÚ][ÛŽž_J_\™[YØ]J
^ØÛÛœÝ]\Ë™Ù]ÝXÚÊ
NÜ™]\›ˆÚœ™[YØ]J\ÊNˆL_\™\Ù]ÚÙ]Ð[™›Ý][ÛŠ
^ØÛÛœÝÝš\ÝX[[[Y[šO]\Ë›Ü[ÛœÎÚYŠZ
\™]\›ŽÛ]OHLNØÛÛœÝÛ]\Ý˜[Y\ÎžOZÚYŠ
žŸœ›Ý]_œ›Ý]Vœ›Ý]V_œ›Ý]VŸœÚÙ]ÖœÚÙ]ÖJI‰ŠOHL
K^J\™]\›ŽØÛÛœÝ^ßNÞž‰‰˜XÊžˆ‹\Ë˜[š[X][Û•˜[Y\ÊNÙ›ÜŠ]LÝXË›[™ÝÝŠÊÊXXÊ›Ý]IÚXÖÝ—_X\Ë˜[š[X][Û•˜[Y\ÊKXÊÚÙ]ÉÚXÖÝ—_X\Ë˜[š[X][Û•˜[Y\ÊNÚœ™[™\Š
NÙ›ÜŠÛÛœÝˆ[ˆ
ZœÙ]Ý]XÕ˜[YJ‹Ý—JK\Ë˜[š[X][Û•˜[Y\É‰Š\Ë˜[š[X][Û•˜[Y\ÖÝ—O\Ý—JNÚœØÚY[T™[™\Š
_X\T›Ú™XÝ[Û”Ý[\ÊJ^ÚYŠ]\Ëš[œÝ[˜Ù_\Ëš\ÔÕ‘Ê\™]\›ŽÚYŠ]\Ëš\Õš\ÚX›J^Úš\ÚXš[]OHšY[ˆŽÜ™]\›ŸXÛÛœÝ]\Ë™Ù]˜[œÙ›Ü›U[\]J
NÚYŠ\Ë›™YYÔ™\Ù]
^Ý\Ë›™YYÔ™\Ù]HLKš\ÚXš[]OHˆ‹›ÜXÚ]OHˆ‹œÚ[\‘]™[Ï[ÜŠOËœÚ[\‘]™[Ê_ˆ‹˜[œÙ›Ü›O^Þ
\Ë›]\Ý˜[Y\ËˆŠNˆ››Û™HŽÜ™]\›ŸXÛÛœÝ]\Ë™Ù]XY

NÚYŠ]\Ëœ›Ú™XÝ[Û‘[_]\Ë›^[Ý]\\™Ù]
^Ý\Ë›Ü[ÛœË›^[Ý]Y	‰Š›ÜXÚ]O]\Ë›]\Ý˜[Y\Ë›ÜXÚ]HOO]›ÚYÝ\Ë›]\Ý˜[Y\Ë›ÜXÚ]NŒKœÚ[\‘]™[Ï[ÜŠOËœÚ[\‘]™[Ê_ˆŠK\Ëš\Ô›Ú™XÝY	‰ˆYJ\Ë›]\Ý˜[Y\ÊI‰Š˜[œÙ›Ü›O^Þ
ßKˆŠNˆ››Û™H‹\Ëš\Ô›Ú™XÝYHLJNÜ™]\›ŸZš\ÚXš[]OHˆŽØÛÛœÝ\˜[š[X][Û•˜[Y\ß›]\Ý˜[Y\ÎÝ\Ë˜\U˜[œÙ›Ü›\ÕÕ\™Ù]

NÛ]YŒŠ\Ëœ›Ú™XÝ[Û‘[UÚ]˜[œÙ›Ü›K\Ë™YTØØ[KŠNÞ	‰Š^
‹ŠJK˜[œÙ›Ü›OXŽØÛÛœÝÞ•N•_O]\Ëœ›Ú™XÝ[Û‘[NÚ˜[œÙ›Ü›SÜšYÚ[X	Õ›ÜšYÚ[ŠŒLIH	ÕK›ÜšYÚ[ŠŒLIH˜[š[X][Û•˜[Y\ÏÚ›ÜXÚ]O\OO]\ÏÝ‹›ÜXÚ]OÏÝ\Ë›]\Ý˜[Y\Ë›ÜXÚ]OÏÌN\Ëœ™\Ù\™SÜXÚ]OÝ\Ë›]\Ý˜[Y\Ë›ÜXÚ]N‹›ÜXÚ]Q^]š›ÜXÚ]O\OO]\ÏÝ‹›ÜXÚ]HOO]›ÚYÝ‹›ÜXÚ]NˆˆŽ‹›ÜXÚ]Q^]OO]›ÚYÝ‹›ÜXÚ]Q^]ŒÙ›ÜŠÛÛœÝÈ[ˆ˜Ê^ÚYŠ–Ð×OOO]›ÚY
XÛÛ[YNØÛÛœÝØÛÜœ™XÝ’\UÎ•‹\ÐÔÔÕ˜\šXX›N‘ßO^˜ÖÐ×KOXOOH››Û™HÝ–Ð×N’
–Ð×K
NÚYŠŠ^ØÛÛœÝÏU‹›[™ÝÙ›ÜŠ]ÏLÚÏÎÚÊÊÊZÕ–Ú×WO\_Y[ÙHÏÝ\Ë›Ü[ÛœËš\ÝX[[[Y[œ™[™\”Ý]K˜\œÖÐ×O\NšÐ×O\_]\Ë›Ü[ÛœË›^[Ý]Y	‰ŠœÚ[\‘]™[Ï\OO]\ÏÛÜŠOËœÚ[\‘]™[Ê_ˆŽˆ››Û™HŠ_XÛX\”Û˜\ÚÝ

^Ý\Ëœ™\Ý[YQœ›ÛO]\ËœÛ˜\ÚÝ]›ÚY\™\Ù]™YJ
^Ý\Ëœ›ÛÝ››Ù\Ë™›Ü‘XXÚ
Oš˜Ý\œ™[[š[X][ÛËœÝÜ

JK\Ëœ›ÛÝ››Ù\Ë™›Ü‘XXÚ
JK\Ëœ›ÛÝœÚ\™Y›Ù\Ë˜ÛX\Š
___Y[˜Ý[ÛˆLŠJ^ÚK\]S^[Ý]

_Y[˜Ý[ÛˆŒŠJ^ØÛÛœÝÏZKœ™\Ý[YQœ›ÛOËœÛ˜\ÚÝKœÛ˜\ÚÝÚYŠKš\ÓXY

I‰šK›^[Ý]	‰œÉ‰šKš\Ó\Ý[™\œÊ™Y\]HŠJ^ØÛÛœÝÛ^[Ý]›Þœ‹YX\Ý\™Y›Þ›ßOZK›^[Ý]Ø[š[X][Û•\N˜ßOZK›Ü[ÛœË\ËœÛÝ\˜ÙHOOZK›^[Ý]œÛÝ\˜ÙNÚYŠÏOOHœÚ^™HŠR™JOžØÛÛœÝYÜË›YX\Ý\™Y›ÞÝ—NœË›^[Ý]›ÞÝ—K]YJŠNØ‹›Z[\–Ý—K›Z[‹‹›X^X‹›Z[ŠÕJNÙ[ÙHYŠÏOOHžŸÏOOHžHŠ^ØÛÛœÝXÏOOHžÈžHŽˆžŽÕXÊÜË›YX\Ý\™Y›ÞÝ—NœË›^[Ý]›ÞÝ—K–Ý—J_Y[ÙHÌ
ËË›^[Ý]›ÞŠI‰’™JOžØÛÛœÝYÜË›YX\Ý\™Y›ÞÝ—NœË›^[Ý]›ÞÝ—K]YJ–Ý—JNØ‹›X^X‹›Z[ŠÕKœ™[]]™U\™Ù]	‰ˆZK˜Ý\œ™[[š[X][Û‰‰ŠKš\Ô›Ú™XÝ[Û‘\OHLKœ™[]]™U\™Ù]Ý—K›X^ZKœ™[]]™U\™Ù]Ý—K›Z[ŠÕ
_JNØÛÛœÝ[ØJ
NÔÜÊ‹Ë›^[Ý]›Þ
NØÛÛœÝO[ØJ
NÙÔÜÊKK˜\U˜[œÙ›Ü›JËL
KË›YX\Ý\™Y›Þ
N”ÜÊK‹Ë›^[Ý]›Þ
NØÛÛœÝHZL

NÛ]HLNÚYŠZKœ™\Ý[YQœ›ÛJ^ØÛÛœÝZK™Ù]ÛÜÙ\Ý›Ú™XÝ[™Ô\™[

NÚYŠ‰‰ˆ]‹œ™\Ý[YQœ›ÛJ^ØÛÛœÝÜÛ˜\ÚÝ˜‹^[Ý]•O]ŽÚYŠ‰‰•
^ØÛÛœÝOZK›Ü[ÛœË›^[Ý][˜ÚÜŸ›ÚYÏRÝ

NÞŠËË›^[Ý]›Þ‹›^[Ý]›ÞJNØÛÛœÝRÝ

NÞŠ‹›^[Ý]›ÞJKL
Ë
_
HL
K‹›Ü[ÛœË›^[Ý]›ÛÝ	‰ŠKœ™[]]™U\™Ù]RKœ™[]]™U\™Ù]ÜšYÚ[PËKœ™[]]™T\™[]Š___ZK››ÝYžS\Ý[™\œÊ™Y\]H‹Û^[Ý]œ‹Û˜\ÚÝœË[NžK^[Ý][Nš\Ó^[Ý]Ú[™ÙYž\Ô™[]]™S^[Ý]Ú[™ÙYœJ_Y[ÙHYŠKš\ÓXY

J^ØÛÛœÝÛÛ‘^]ÛÛ\]NœŸOZK›Ü[ÛœÎÜ‰‰œŠ
_ZK›Ü[ÛœË˜[œÚ][Û]›ÚYY[˜Ý[ÛˆLŠJ^ÚKœ\™[	‰ŠKš\Ô›Ú™XÝ[™Ê
_
Kš\Ô›Ú™XÝ[Û‘\OZKœ\™[š\Ô›Ú™XÝ[Û‘\JKKš\ÔÚ\™Y›Ú™XÝ[Û‘\_
Kš\ÔÚ\™Y›Ú™XÝ[Û‘\OHHJKš\Ô›Ú™XÝ[Û‘\_Kœ\™[š\Ô›Ú™XÝ[Û‘\_Kœ\™[š\ÔÚ\™Y›Ú™XÝ[Û‘\JJKKš\Õ˜[œÙ›Ü›Q\_
Kš\Õ˜[œÙ›Ü›Q\OZKœ\™[š\Õ˜[œÙ›Ü›Q\JJ_Y[˜Ý[ÛˆLŠJ^ÚKš\Ô›Ú™XÝ[Û‘\OZKš\ÔÚ\™Y›Ú™XÝ[Û‘\OZKš\Õ˜[œÙ›Ü›Q\OHL_Y[˜Ý[ÛˆŠJ^ÚK˜ÛX\”Û˜\ÚÝ

_Y[˜Ý[ÛˆJJ^ÚK˜ÛX\“YX\Ý\™[Y[Ê
_Y[˜Ý[ÛˆÌŠJ^ÚKš\Ó^[Ý]\OHLK\]S^[Ý]

_Y[˜Ý[ÛˆJJ^ÚKš\Ó^[Ý]\OHL_Y[˜Ý[ÛˆÌŠJ^ÚKš\Ð[š[X][Û›ØÚÙY	‰šK›^[Ý]	‰ˆZKš\Ó^[Ý]\I‰ŠKœÛ˜\ÚÝZK›^[Ý]Kš\Ó^[Ý]\OHL
_Y[˜Ý[ÛˆŒŠJ^ØÛÛœÝÝš\ÝX[[[Y[œßOZK›Ü[ÛœÎÜÉ‰œË™Ù]›ÜÊ
K›Û™Y›Ü™S^[Ý]YX\Ý\™I‰œË››ÝYžJ™Y›Ü™S^[Ý]YX\Ý\™HŠKKœ™\Ù]˜[œÙ›Ü›J
_Y[˜Ý[Ûˆ^JJ^ÚK™š[š\Ú[š[X][ÛŠ
KK\™Ù][OZKœ™[]]™U\™Ù]ZK\™Ù]]›ÚYKš\Ô›Ú™XÝ[Û‘\OHLY[˜Ý[ÛˆŒŠJ^ÚKœ™\ÛÛ™U\™Ù][J
_Y[˜Ý[ÛˆÌŠJ^ÚK˜Ø[Ô›Ú™XÝ[ÛŠ
_Y[˜Ý[ÛˆŒŠJ^ÚKœ™\Ù]ÚÙ]Ð[™›Ý][ÛŠ
_Y[˜Ý[ÛˆLŠJ^ÚKœ™[[Ý™SXYÛ˜\ÚÝ

_Y[˜Ý[ÛˆJKËŠ^ÚK˜[œÛ]OT
Ë˜[œÛ]KŠKKœØØ[OT
ËœØØ[KKŠKK›ÜšYÚ[\Ë›ÜšYÚ[‹K›ÜšYÚ[”Ú[\Ë›ÜšYÚ[”Ú[Y[˜Ý[Ûˆ^JKË‹Ê^ÚK›Z[T
Ë›Z[‹‹›Z[‹ÊKK›X^T
Ë›X^‹›X^Ê_Y[˜Ý[ÛˆŒŠKË‹Ê^Þ^JKžËž‹žÊK^JKžKËžK‹žKÊ_Y[˜Ý[ÛˆŒŠJ^Ü™]\›ˆK˜[š[X][Û•˜[Y\É‰šK˜[š[X][Û•˜[Y\Ë›ÜXÚ]Q^]OO]›ÚYXÛÛœÝÌ^Ù\˜][ÛŽ‹KX\ÙN–ËŒKW_KÞOZOO\[Ùˆ˜]šYØ]ÜH‰‰›˜]šYØ]Ü‹\Ù\YÙ[	‰›˜]šYØ]Ü‹\Ù\YÙ[ÓÝÙ\Ø\ÙJ
Kš[˜ÛY\ÊJKOYÞJ˜\]ÙXšÚ]ÈŠI‰ˆYÞJ˜Ú›ÛYKÈŠOÓX]œ›Ý[™™NÙ[˜Ý[ÛˆžJJ^ÚK›Z[^JK›Z[ŠKK›X^^JK›X^
_Y[˜Ý[ÛˆŠJ^ÝžJKž
KžJKžJ_Y[˜Ý[ÛˆÌ
KËŠ^Ü™]\›ˆOOOHœÜÚ][ÛˆŸOOOHœ™\Ù\™KX\ÜXÝ‰‰ˆ\ÌŠžJÊKžJŠKŒŠ_Y[˜Ý[ÛˆÌŠJ^Ü™]\›ˆHOOZKœ›ÛÝ	‰šKœØÜ›ÛËØ\Ô›ÛÝXÛÛœÝ\Œ
Ø]XÚ™\Ú^™S\Ý[™\ŽŠKÊOOÜÊKœ™\Ú^™H‹ÊKYX\Ý\™TØÜ›ÛŠ
OOŠÞ™ØÝ[Y[™ØÝ[Y[[[Y[œØÜ›ÛYØÝ[Y[˜›ÙOËœØÜ›ÛYN™ØÝ[Y[™ØÝ[Y[[[Y[œØÜ›ÛÜØÝ[Y[˜›ÙOËœØÜ›ÛÜJKÚXÚÒ\ÔØÜ›Û›ÛÝŠ
OOˆLJKØÏ^ØÝ\œ™[›ÚYKL\Œ
ÛYX\Ý\™TØÜ›ÛšOOŠÞšKœØÜ›ÛYNšKœØÜ›ÛÜJKY˜][\™[Š
OOžÚYŠ\ØË˜Ý\œ™[
^ØÛÛœÝO[™]ÈŠßJNÚK›[Ý[
Ú[™ÝÊKKœÙ]Ü[ÛœÊÛ^[Ý]ØÜ›ÛˆLJKØË˜Ý\œ™[Z_\™]\›ˆØË˜Ý\œ™[K™\Ù]˜[œÙ›Ü›NŠKÊOOžÚKœÝ[K˜[œÙ›Ü›O\ÈOO]›ÚYÜÎˆ››Û™HŸKÚXÚÒ\ÔØÜ›Û›ÛÝšOOÚ[™ÝË™Ù]ÛÛ\]YÝ[JJKœÜÚ][ÛOOH™š^YŸJKRË˜Ü™X]PÛÛ^
Ý˜[œÙ›Ü›TYÙTÚ[šOOšK\ÔÝ]XÎˆLK™YXÙY[Ý[ÛŽˆ›™]™\ˆŸJNÙ[˜Ý[ÛˆžJKÊ^ÚYŠ\[ÙˆOOH™[˜Ý[ÛˆŠ\™]\›ˆJÊNÚHO[[	‰ŠK˜Ý\œ™[\Ê_Y[˜Ý[ÛˆÌŠ‹‹šJ^Ü™]\›ˆÏOžÛ]HLNØÛÛœÝÏZK›X\
ÏOžØÛÛœÝXžJËÊNÜ™]\›ˆ\‰‰\[ÙˆOH™[˜Ý[Ûˆ‰‰ŠHL
KJNÚYŠŠ\™]\›Š
OOžÙ›ÜŠ]ÏLØÏË›[™ÝØÊÊÊ^ØÛÛœÝ[ÖØ×NÝ\[ÙˆOH™[˜Ý[ÛˆÙ

N˜žJVØ×K[
____Y[˜Ý[ÛˆLŠ‹‹šJ^Ü™]\›ˆË\ÙPØ[˜XÚÊÌŠ‹‹šJKJ_XÛ\ÜÈLˆ^[™ÈËÛÛ\Û™[ÙÙ]Û˜\ÚÝ™Y›Ü™U\]JÊ^ØÛÛœÝ]\Ëœ›ÜË˜Ú[™Y‹˜Ý\œ™[ÚYŠœŠŠI‰œËš\Ô™\Ù[	‰ˆ]\Ëœ›ÜËš\Ô™\Ù[	‰\Ëœ›ÜËœÜOOHLJ^ØÛÛœÝÏ\‹›Ù™œÙ]\™[Ï[œŠÊI‰›Ë›Ù™œÙ]ÚY[œŠÊI‰›Ë›Ù™œÙ]ZYÚYÙ]ÛÛ\]YÝ[JŠKO]\Ëœ›ÜËœÚ^™T™Y‹˜Ý\œ™[ÞKšZYÚ\\œÙQ›Ø]
šZYÚ
KKÚY\\œÙQ›Ø]
ÚY
KKÜ\‹›Ù™œÙ]ÜK›Y\‹›Ù™œÙ]YKœšYÚXË^KÚY^K›YK˜›ÝÛOY^KšZYÚ^KÜK™\™XÝ[ÛZ™\™XÝ[ÛŸ\™]\›ˆ[XÛÛ\Û™[Y\]J
^ß\™[™\Š
^Ü™]\›ˆ\Ëœ›ÜË˜Ú[™[Ÿ_Y[˜Ý[ÛˆŠØÚ[™[ŽšK\Ô™\Ù[œË[˜ÚÜ–œ‹[˜ÚÜ–N›Ë›ÛÝ˜ËÜ™J^ØÛÛœÝRË\ÙRY

KORË\ÙT™YŠ[
KRË\ÙT™YŠÝÚYŒZYÚŒÜŒYŒšYÚŒ›ÝÛNŒ\™XÝ[ÛŽˆ›ˆŸJKÛ›Û˜ÙNœORË\ÙPÛÛ^
ŠKYOOHLOÚKœ›ÜÏËœ™YÏÚOËœ™YŽ›ÚYVLŠKŠNÜ™]\›ˆË\ÙR[œÙ\[Û‘Y™™XÝ


OOžØÛÛœÝÝÚY•ZYÚ•KÜËY’šYÚ•‹›ÝÛN‘Ë\™XÝ[ÛŽœ_O^˜Ý\œ™[ÚYŠßOOHL_^K˜Ý\œ™[UUJ\™]\›ŽØÛÛœÝÏ\OOOHœ‹Ï\OOH›Y×ÏØšYÚˆ	ÕŸX˜Yˆ	ÒX—ÏØYˆ	ÒX˜šYÚˆ	ÕŸX[ÏOOH˜›ÝÛHØ›ÝÛNˆ	ÑßX˜Üˆ	ÐßXÞK˜Ý\œ™[™]\Ù]›[Ý[Û”ÜYZØÛÛœÝYØÝ[Y[˜Ü™X]Q[[Y[
œÝ[HŠNÜ	‰Š››Û˜ÙO\
NØÛÛœÝ]XÏÏÙØÝ[Y[šXYÜ™]\›ˆ]˜\[™Ú[

KœÚY]	‰›œÚY]š[œÙ\[JˆÙ]K[[Ý[Û‹\ÜZYH‰ÚH—HÂˆÜÚ][ÛŽˆXœÛÛ]HZ[\Ü[ÂˆÚYˆ	Õ\Z[\Ü[ÂˆZYÚˆ	Õ_\Z[\Ü[Âˆ	Úß\Z[\Ü[Âˆ	ÖŸ\Z[\Ü[ÂˆBˆ
K

OOžÞK˜Ý\œ™[Ëœ™[[Ý™P]šX]J™]K[[Ý[Û‹\ÜZYŠK]˜ÛÛZ[œÊ
I‰˜]œ™[[Ý™PÚ[

__KÜ×JK‹šœÞ
L‹Ú\Ô™\Ù[œËÚ[™YŽžKÚ^™T™YŽžÜ™Ú[™[Ž™OOHLOÚN’Ë˜ÛÛ™Q[[Y[
KÜ™YŽ˜ŸJ_J_XÛÛœÝJØÚ[™[ŽšK[š]X[œË\Ô™\Ù[œ‹Û‘^]ÛÛ\]N›ËÝ\ÝÛN˜Ë™\Ù[˜ÙPY™™XÝÓ^[Ý]™[ÙNš[˜ÚÜ–žK[˜ÚÜ–Nž›ÛÝœJOOžØÛÛœÝRÊŒŠKRË\ÙRY

KRË\ÙT™YŠŠKORË\ÙT™YŠÊNÚØÊ

OOžÕ˜Ý\œ™[\‹K˜Ý\œ™[[ßJNÛ]ÏHLRË\ÙSY[[Ê

OOŠÏHLKÚY˜‹[š]X[œË\Ô™\Ù[œ‹Ý\ÝÛN˜ËÛ‘^]ÛÛ\]N•OžÝ‹œÙ]
‹L
NÙ›ÜŠÛÛœÝÈÙˆ‹˜[Y\Ê
JZYŠQÊ\™]\›ŽÛÉ‰›Ê
_K™YÚ\Ý\Ž•OŠ‹œÙ]
‹LJK

OOžÝ‹™[]JŠKU˜Ý\œ™[	‰ˆ]‹œÚ^™I‰•K˜Ý\œ™[ËŠ
_J_JKÜ‹‹×JNÜ™]\›ˆ	‰É‰Š^Ë‹‹’JKË\ÙSY[[Ê

OOžÝ‹™›Ü‘XXÚ

‹ÊOO‹œÙ]
ËLJJ_KÜ—JKË\ÙQY™™XÝ


OOžÈ\‰‰ˆ]‹œÚ^™I‰›É‰›Ê
_KÜ—JKOY‹šœÞ
‹ÜÜšOOHœÜ^[Ý]‹\Ô™\Ù[œ‹[˜ÚÜ–žK[˜ÚÜ–Nž›ÛÝœÚ[™[Žš_JK‹šœÞ
Ü‹”›ÝšY\‹Ý˜[YN’Ú[™[Žš_J_NÙ[˜Ý[ÛˆŒŠ
^Ü™]\›ˆ™]ÈX\Y[˜Ý[ÛˆÌ
OHL
^ØÛÛœÝÏRË\ÙPÛÛ^
ÜŠNÚYŠÏOO[[
\™]\›–ÈL[NØÛÛœÝÚ\Ô™\Ù[œ‹Û‘^]ÛÛ\]N›Ë™YÚ\Ý\Ž˜ßO\ËRË\ÙRY

NÒË\ÙQY™™XÝ


OOžÚYŠJ\™]\›ˆÊ
_KÚWJNØÛÛœÝRË\ÙPØ[˜XÚÊ

OOšI‰›É‰›Ê
KÙËWJNÜ™]\›ˆ\‰‰›ÏÖÈLKN–ÈL_XÛÛœÝÛZOOšKšÙ^_ˆŽÙ[˜Ý[ÛˆÞJJ^ØÛÛœÝÏV×NÜ™]\›ˆËÚ[™[‹™›Ü‘XXÚ
KOžÒËš\Õ˜[Y[[Y[
ŠI‰œËœ\Ú
Š_JKßXÛÛœÝJØÚ[™[ŽšKÝ\ÝÛNœË[š]X[œHLÛ‘^]ÛÛ\]N›Ë™\Ù[˜ÙPY™™XÝÓ^[Ý]˜ÏHL[ÙN™HœÞ[˜È‹›ÜYØ]NšHLK[˜ÚÜ–žOH›Y‹[˜ÚÜ–NžHÜ‹›ÛÝœJOOžØÛÛœÝÝ‹—OXÌ

KRË\ÙSY[[Ê

OO”ÞJJKÚWJKOZ	‰ˆ]Ö×N•›X\
Û
KÏRË\ÙT™YŠL
KRË\ÙT™YŠ
KRÊ

OO›™]ÈX\
KÏRË\ÙT™YŠ™]ÈÙ]
KÜK×ORË\ÙTÝ]J
KÚË—ORË\ÙTÝ]J
NÚØÊ

OOžÐË˜Ý\œ™[HLK˜Ý\œ™[UÙ›ÜŠ]OLÔOË›[™ÝÔJÊÊ^ØÛÛœÝUÛ
ÖÔWJNÕKš[˜ÛY\Ê
OÊ‹™[]J
KË˜Ý\œ™[™[]J
JN•‹™Ù]

HOOHL	‰•‹œÙ]
LJ__KÚËK›[™ÝKš›Ú[Š‹HŠWJNØÛÛœÝV×NÚYŠOO\J^Û]OVË‹‹•NÙ›ÜŠ]LÛË›[™ÝÛ
ÊÊ^ØÛÛœÝ]ZÖÛK]UÛ
]
NÕKš[˜ÛY\Ê]
_
KœÜXÙJ]
Kœ\Ú
]
J_\™]\›ˆOOHØZ]‰‰››[™Ý	‰ŠO[
KŠÞJJJKÊ
K[XÛÛœÝÙ›Ü˜ÙT™[™\Ž˜]ORË\ÙPÛÛ^
ØÊNÜ™]\›ˆ‹šœÞ
‹‘œ˜YÛY[ØÚ[™[ŽšË›X\
OOžØÛÛœÝUÛ
JK]Z	‰ˆ]ÈLN•OOZßKš[˜ÛY\Ê
K]J
OOžÚYŠË˜Ý\œ™[š\Ê
J\™]\›ŽÚYŠ‹š\Ê
JQË˜Ý\œ™[˜Y

K‹œÙ]
L
NÙ[ÙH™]\›ŽÛ]HLÕ‹™›Ü‘XXÚ
OžÖ
HLJ_JK	‰Š]ËŠ
KŠ˜Ý\œ™[
K	‰˜ËŠ
KÉ‰›Ê
J_NÜ™]\›ˆ‹šœÞ
‹Ú\Ô™\Ù[š][š]X[ˆPË˜Ý\œ™[Ý›ÚYˆLKÝ\ÝÛNœË™\Ù[˜ÙPY™™XÝÓ^[Ý]˜Ë[ÙN™›ÛÝœÛ‘^]ÛÛ\]Nš]Ý›ÚY][˜ÚÜ–žK[˜ÚÜ–NžÚ[™[Ž”_K
_J_J_KŒRË˜Ü™X]PÛÛ^
ÜÝšXÝˆL_JKO^Ø[š[X][ÛŽ–È˜[š[X]H‹˜\šX[È‹Ú[RÝ™\ˆ‹Ú[U\‹™^]‹Ú[R[•šY]È‹Ú[Q›ØÝ\È‹Ú[Q˜YÈ—K^]–È™^]—K˜YÎ–È™˜YÈ‹™˜YÐÛÛ›ÛÈ—K›ØÝ\Î–ÈÚ[Q›ØÝ\È—KÝ™\Ž–ÈÚ[RÝ™\ˆ‹›Û’Ý™\”Ý\‹›Û’Ý™\‘[™—K\–ÈÚ[U\‹›Û•\‹›Û•\Ý\‹›Û•\Ø[˜Ù[—K[Ž–È›Û”[ˆ‹›Û”[”Ý\‹›Û”[”Ù\ÜÚ[Û”Ý\‹›Û”[‘[™—K[•šY]Î–ÈÚ[R[•šY]È‹›Û•šY]ÜÜ[\ˆ‹›Û•šY]ÜÜX]™H—K^[Ý]–È›^[Ý]‹›^[Ý]Y—_NÛ]^OHLNÙ[˜Ý[ÛˆÌŠ
^ÚYŠ^J\™]\›ŽØÛÛœÝO^ßNÙ›ÜŠÛÛœÝÈ[ˆJZVÜ×O^Ú\Ñ[˜X›YœO•VÜ×KœÛÛYJÏOˆH\–Û×J_NÚÙÊJK^OHLY[˜Ý[Ûˆ

^Ü™]\›ˆÌŠ
K”Ê
_Y[˜Ý[ÛˆLŠJ^ØÛÛœÝÏZ

NÙ›ÜŠÛÛœÝˆ[ˆJ\ÖÜ—O^Ë‹‹œÖÜ—K‹‹šVÜ—_NÚÙÊÊ_XÛÛœÝŒ[™]ÈÙ]
È˜[š[X]H‹™^]‹˜\šX[È‹š[š]X[‹œÝ[H‹˜[Y\È‹˜\šX[È‹˜[œÚ][Ûˆ‹˜[œÙ›Ü›U[\]H‹˜Ý\ÝÛH‹š[š\š]‹›Û™Y›Ü™S^[Ý]YX\Ý\™H‹›Û[š[X][Û”Ý\‹›Û[š[X][ÛÛÛ\]H‹›Û•\]H‹›Û‘˜YÔÝ\‹›Û‘˜YÈ‹›Û‘˜YÑ[™‹›Û“YX\Ý\™Q˜YÐÛÛœÝ˜Z[È‹›Û‘\™XÝ[Û“ØÚÈ‹›Û‘˜YÕ˜[œÚ][Û‘[™‹—Ù˜YÖ‹—Ù˜YÖH‹›Û’Ý™\”Ý\‹›Û’Ý™\‘[™‹›Û•šY]ÜÜ[\ˆ‹›Û•šY]ÜÜX]™H‹™ÛØ˜[\\™Ù]‹œ›ÜYØ]H‹šYÛ›Ü™TÝšXÝ‹šY]ÜÜ—JNÙ[˜Ý[ÛˆœŠJ^Ü™]\›ˆKœÝ\ÕÚ]
Ú[HŠ_KœÝ\ÕÚ]
™˜YÈŠI‰šHOOH™˜YÙØX›HŸKœÝ\ÕÚ]
›^[Ý]Š_KœÝ\ÕÚ]
›Û•\Š_KœÝ\ÕÚ]
›Û”[ˆŠ_KœÝ\ÕÚ]
›Û“^[Ý]Š_Œ‹š\ÊJ_[]ZOOˆ]œŠJNÙ[˜Ý[ÛˆŒŠJ^Ý\[ÙˆOOH™[˜Ý[Ûˆ‰‰Š\ÏOœËœÝ\ÕÚ]
›ÛˆŠOÈ]œŠÊNšJÊJ_]ž^ÒŒŠ™\]Z\™J[[Ý[Û‹Ú\Ë\›Ü]˜[YŠK™Y˜][
_XØ]ÚßY[˜Ý[ÛˆÌŠKËŠ^ØÛÛœÝÏ^ßNÙ›ÜŠÛÛœÝÈ[ˆJXÏOOH˜[Y\È‰‰\[ÙˆK˜[Y\ÏOH›Øš™XÝŸYJVØ×J_

Ê_OOHL	‰œŠÊ_\É‰ˆ]œŠÊ_K™˜YÙØX›I‰˜ËœÝ\ÕÚ]
›Û‘˜YÈŠJI‰ŠÖØ×OZVØ×JNÜ™]\›ˆßXÛÛœÝ\RË˜Ü™X]PÛÛ^
ßJNÙ[˜Ý[Ûˆ	ŠKÊ^ÚYŠ\ŠJJ^ØÛÛœÝÚ[š]X[œ‹[š[X]N›ßOZNÜ™]\›žÚ[š]X[œOOHL_ÊŠOÜŽ›ÚY[š[X]N‘ÊÊOÛÎ›ÚY_\™]\›ˆKš[š\š]OOHLOÜÎžß_Y[˜Ý[ÛˆLŠJ^ØÛÛœÝÚ[š]X[œË[š[X]NœŸOIŠKË\ÙPÛÛ^
\ŠJNÜ™]\›ˆË\ÙSY[[Ê

OOŠÚ[š]X[œË[š[X]NœŸJKÚžJÊKžJŠWJ_Y[˜Ý[ÛˆžJJ^Ü™]\›ˆ\œ˜^Kš\Ð\œ˜^JJOÚKš›Ú[ŠˆŠNš_XÛÛœÝYJ
OOŠÜÝ[NžßK˜[œÙ›Ü›NžßK˜[œÙ›Ü›SÜšYÚ[ŽžßK˜\œÎžß_JNÙ[˜Ý[ÛˆL
KËŠ^Ù›ÜŠÛÛœÝÈ[ˆÊHZYJÖÛ×JI‰ˆTYÊËŠI‰ŠVÛ×O\ÖÛ×J_Y[˜Ý[Ûˆ
Ý˜[œÙ›Ü›U[\]Nš_KÊ^Ü™]\›ˆË\ÙSY[[Ê

OOžØÛÛœÝ[YŠ
NÜ™]\›ˆÙŠ‹ËJKØš™XÝ˜\ÜÚYÛŠßK‹˜\œË‹œÝ[J_KÜ×J_Y[˜Ý[ÛˆU
KÊ^ØÛÛœÝZKœÝ[_ßKÏ^ßNÜ™]\›ˆL
Ë‹JKØš™XÝ˜\ÜÚYÛŠË
KÊJKßY[˜Ý[Ûˆ•
KÊ^ØÛÛœÝ^ßKÏYU
KÊNÜ™]\›ˆK™˜YÉ‰šK™˜YÓ\Ý[™\ˆOOHLI‰Š‹™˜YÙØX›OHLKË\Ù\”Ù[XÝ[Ë•ÙXšÚ]\Ù\”Ù[XÝ[Ë•ÙXšÚ]ÝXÚØ[Ý]H››Û™H‹ËÝXÚXÝ[ÛZK™˜YÏOOHLÈ››Û™HŽ˜[‹IÚK™˜YÏOOHžÈžHŽˆžŸX
KKX’[™^OO]›ÚY	‰ŠK›Û•\K›Û•\Ý\KÚ[U\
I‰Š‹X’[™^L
K‹œÝ[O[ËŸXÛÛœÝJ
OOŠË‹‹›YŠ
K]œÎžß_JNÙ[˜Ý[ÛˆU
KË‹Ê^ØÛÛœÝÏRË\ÙSY[[Ê

OOžØÛÛœÝ\

NÜ™]\›ˆ™ÊËÙÊÊKK˜[œÙ›Ü›U[\]KKœÝ[JKË‹‹™˜]œËÝ[NžË‹‹™œÝ[___KÜ×JNÚYŠKœÝ[J^ØÛÛœÝ^ßNÛL
KœÝ[KJKËœÝ[O^Ë‹‹™‹‹˜ËœÝ[__\™]\›ˆßXÛÛœÝUVÈ˜[š[X]H‹˜Ú\˜ÛH‹™YœÈ‹™\ØÈ‹™[\ÙH‹™È‹š[XYÙH‹›[™H‹™š[\ˆ‹›X\šÙ\ˆ‹›X\ÚÈ‹›Y]Y]H‹œ]‹œ]\›ˆ‹œÛYÛÛˆ‹œÛ[[™H‹œ™XÝ‹œÝÜ‹œÝÚ]Ú‹œÞ[X›Û‹œÝ™È‹^‹Ü[ˆ‹\ÙH‹šY]È—NÙ[˜Ý[ÛˆŠJ^Ü™]\›ˆ\[ÙˆHOHœÝš[™ÈŸKš[˜ÛY\Ê‹HŠOÈLNˆHJUš[™^ÙŠJO‹L_ÖÐKV—KÝK\Ý
JJ_Y[˜Ý[ÛˆÕ
KË‹Û]\Ý˜[Y\Î›ßKËHLK
^ØÛÛœÝJÏÜŠJOÚU›•
JËËËJKUÌŠË\[ÙˆOOHœÝš[™È‹
KZHOORË‘œ˜YÛY[ÞË‹‹œ‹‹ž™YŽœŸNžßKØÚ[™[Ž˜ŸO\ËRË\ÙSY[[Ê

OOšYJŠOØ‹™Ù]

N˜‹Ø—JNÜ™]\›ˆË˜Ü™X]Q[[Y[
KË‹‹‹Ú[™[Ž•J_Y[˜Ý[Ûˆ
ÜØÜ˜\S[Ý[Û•˜[Y\Ñœ›ÛT›ÜÎšKÜ™X]T™[™\”Ý]NœßK‹ËÊ^Ü™]\›žÛ]\Ý˜[Y\Îœ•
‹ËËJK™[™\”Ý]NœÊ
__Y[˜Ý[Ûˆ•
KË‹Ê^ØÛÛœÝÏ^ßK[ÊKßJNÙ›ÜŠÛÛœÝ[ˆ
XÖÕO[ÜŠÕJNÛ]Ú[š]X[š[š[X]Nž_OZNØÛÛœÝQ\ŠJKQÙÊJNÜÉ‰œ	‰ˆ^	‰šKš[š\š]OOHLI‰ŠOO]›ÚY	‰Š\Ëš[š]X[
KOOO]›ÚY	‰ŠO\Ë˜[š[X]JJNÛ]\Ü‹š[š]X[OOHLNˆLNÝ]ŸOOHLNØÛÛœÝ]ÞNšÚYŠ‰‰\[ÙˆˆOH˜›ÛÛX[ˆ‰‰ˆZœŠŠJ^ØÛÛœÝP\œ˜^Kš\Ð\œ˜^JŠOØŽ–Ø—NÙ›ÜŠ]OLÕO›[™ÝÕJÊÊ^ØÛÛœÝÏYYŠKÕWJNÚYŠÊ^ØÛÛœÝÝ˜[œÚ][Û‘[™’˜[œÚ][ÛŽ•‹‹‹‘ßOPÎÙ›ÜŠÛÛœÝH[ˆÊ^Û]ÏQÖÜWNÚYŠ\œ˜^Kš\Ð\œ˜^JÊJ^ØÛÛœÝÏ]×Ë›[™ÝLNŒ×ÏWÖÚ×_WÈOO[[	‰ŠÖÜWOWÊ_Y›ÜŠÛÛœÝH[ˆ
XÖÜWORÜW___\™]\›ˆßXÛÛœÝLZOOŠËŠOOžØÛÛœÝÏRË\ÙPÛÛ^
\ŠKÏRË\ÙPÛÛ^
ÜŠKJ
OO›
KËËÊNÜ™]\›ˆÙ

N’Ê
_KÕ^L
ÜØÜ˜\S[Ý[Û•˜[Y\Ñœ›ÛT›ÜÎ™™‹Ü™X]T™[™\”Ý]N›YŸJKU^L
ÜØÜ˜\S[Ý[Û•˜[Y\Ñœ›ÛT›ÜÎ‰ËÜ™X]T™[™\”Ý]NœJKÕTÞ[X›Û™›ÜŠ›[Ý[ÛÛÛ\Û™[Þ[X›ÛŠNÙ[˜Ý[Ûˆ•
KËŠ^ØÛÛœÝÏRË\ÙT™YŠŠNÒË\ÙR[œÙ\[Û‘Y™™XÝ


OOžÛË˜Ý\œ™[\ŸJNØÛÛœÝÏRË\ÙT™YŠ[
NÜ™]\›ˆË\ÙPØ[˜XÚÊOžÙ	‰šK›Û“[Ý[ËŠ
KÉ‰ŠÜË›[Ý[

NœË[›[Ý[

JNØÛÛœÝ[Ë˜Ý\œ™[ÚYŠ\[ÙˆOH™[˜Ý[ÛˆŠZYŠ
^ØÛÛœÝOZ

NÝ\[ÙˆOOH™[˜Ý[Ûˆ‰‰ŠË˜Ý\œ™[^J_Y[ÙHË˜Ý\œ™[ÊË˜Ý\œ™[

KË˜Ý\œ™[[[
Nš

NÙ[ÙH	‰Š˜Ý\œ™[Y
_KÜ×J_XÛÛœÝÌRË˜Ü™X]PÛÛ^
ßJNÙ[˜Ý[ÛˆØJJ^Ü™]\›ˆI‰\[ÙˆOOH›Øš™XÝ‰‰“Øš™XÝœ›ÝÝ\Kš\ÓÝÛ”›Ü\K˜Ø[
K˜Ý\œ™[Š_Y[˜Ý[Ûˆ
KË‹ËË
^ØÛÛœÝÝš\ÝX[[[Y[šORË\ÙPÛÛ^
\ŠKORË\ÙPÛÛ^
Œ
KRË\ÙPÛÛ^
ÜŠKRË\ÙPÛÛ^
ŠK\œ™YXÙY[Ý[Û‹\œÚÚ\[š[X][ÛœËRË\ÙT™YŠ[
KORË\ÙT™YŠLJNÛÏ[ßKœ™[™\™\‹U˜Ý\œ™[	‰›É‰Š˜Ý\œ™[[ÊKÝš\ÝX[Ý]NœË\™[š›ÜÎœ‹™\Ù[˜ÙPÛÛ^ž›ØÚÒ[š]X[[š[X][ÛŽžÞš[š]X[OOHLNˆLK™YXÙY[Ý[ÛÛÛ™šYÎ‹ÚÚ\[š[X][ÛœÎ˜‹\ÔÕ‘Î™JKK˜Ý\œ™[	‰•˜Ý\œ™[	‰Š˜Ý\œ™[›X[X[P[š[X]SÛ“[Ý[HL
JNØÛÛœÝÏU˜Ý\œ™[RË\ÙPÛÛ^
Ì
NÐÉ‰ˆPËœ›Ú™XÝ[Û‰‰˜É‰ŠË\OOOHš[ŸË\OOOHœÝ™ÈŠI‰™
˜Ý\œ™[‹Ë
NØÛÛœÝRË\ÙT™YŠLJNÒË\ÙR[œÙ\[Û‘Y™™XÝ


OOžÐÉ‰•‹˜Ý\œ™[	‰Ë\]J‹
_JNØÛÛœÝÏ\–Ñ×KORË\ÙT™YŠHQÉ‰\[ÙˆÚ[™ÝÏH‰‰ˆ]Ú[™ÝË“[Ý[Û’[™Ù™’\ÐÛÛ\]OËŠÊI‰Ú[™ÝË“[Ý[Û’\ÓÜ[Z\ÙY[š[X][ÛËŠÊJNÜ™]\›ˆØÊ

OOžÕK˜Ý\œ™[HLÉ‰Š‹˜Ý\œ™[HLÚ[™ÝË“[Ý[Û’\Ó[Ý[YHLË\]Q™X]\™\Ê
KËœØÚY[T™[™\“ZXÜ›Ý\ÚÊ
KK˜Ý\œ™[	‰Ë˜[š[X][Û”Ý]I‰Ë˜[š[X][Û”Ý]K˜[š[X]PÚ[™Ù\Ê
J_JKË\ÙQY™™XÝ


OOžÐÉ‰Š\K˜Ý\œ™[	‰Ë˜[š[X][Û”Ý]I‰Ë˜[š[X][Û”Ý]K˜[š[X]PÚ[™Ù\Ê
KK˜Ý\œ™[	‰Š]Y]YSZXÜ›Ý\ÚÊ

OOžÝÚ[™ÝË“[Ý[Û’[™Ù™“X\šÐ\ÐÛÛ\]OËŠÊ_JKK˜Ý\œ™[HLJKË™[\š[™ÐÚ[™[]›ÚY
_JKßY[˜Ý[Ûˆ
KË‹Ê^ØÛÛœÝÛ^[Ý]Y˜Ë^[Ý]™˜YÎš˜YÐÛÛœÝ˜Z[ÎžK^[Ý]ØÜ›Ûž^[Ý]›ÛÝœ^[Ý][˜ÚÜŽ‹^[Ý]Ü›ÜÜÙ˜YN˜ŸO\ÎÚKœ›Ú™XÝ[Û[™]ÈŠK›]\Ý˜[Y\ËÖÈ™]KYœ˜[Y\‹\Ü[ZY—OÝ›ÚYž
Kœ\™[
JKKœ›Ú™XÝ[Û‹œÙ]Ü[ÛœÊÛ^[Ý]Y˜Ë^[Ý]™[Ø^\ÓYX\Ý\™S^[Ý]ˆHZI‰œØJJKš\ÝX[[[Y[šK[š[X][Û•\N\[ÙˆOHœÝš[™ÈÙˆ˜›Ý‹[š]X[›Û[Ý[ÛÛÛ™šYÎ›ËÜ›ÜÜÙ˜YN˜‹^[Ý]ØÜ›Ûž^[Ý]›ÛÝœ^[Ý][˜ÚÜŽŸJ_Y[˜Ý[Ûˆ
J^ÚYŠJ\™]\›ˆK›Ü[ÛœË˜[ÝÔ›Ú™XÝ[ÛˆOOHLOÚKœ›Ú™XÝ[ÛŽž
Kœ\™[
_Y[˜Ý[ÛˆÊKÙ›ÜØ\™[Ý[Û”›ÜÎœÏHLK\NœŸO^ßKËÊ^ÛÉ‰”LŠÊNØÛÛœÝ\ÜOOHœÝ™ÈŽœŠJKYÝU›ÕÙ[˜Ý[ÛˆJŠ^Û]ŽØÛÛœÝ^Ë‹‹’Ë\ÙPÛÛ^
ŠK‹‹œ^[Ý]Y›U

_KÚ\ÔÝ]XÎ•_OUÏRLŠ
KZ
JNÚYŠUI‰\[ÙˆÚ[™ÝÏHŠ^Ü

NØÛÛœÝ^U

NØU‹“YX\Ý\™S^[Ý]Ëš\ÝX[[[Y[Z
KË‹”›Ú™XÝ[Û“›ÙK
_\™]\›ˆ‹šœÞÊ\‹”›ÝšY\‹Ý˜[YNËÚ[™[Ž–Ø‰‰Ëš\ÝX[[[Y[Ù‹šœÞ
‹Ýš\ÝX[[[Y[Ëš\ÝX[[[Y[‹‹•JN›[Õ
K•
Ëš\ÝX[[[Y[ŠKKË
W_J_^K™\Ü^S˜[YOX[Ý[Û‹‰Ý\[ÙˆOOHœÝš[™ÈÚN˜Ü™X]J	ÚK™\Ü^S˜[YOÏÚK›˜[YOÏÈˆŸJXXØÛÛœÝRË™›ÜØ\™™YŠJNÜ™]\›ˆØÕOZKY[˜Ý[ÛˆU
Û^[Ý]Yš_J^ØÛÛœÝÏRË\ÙPÛÛ^
ØÊKšYÜ™]\›ˆÉ‰šHOO]›ÚYÜÊÈ‹HŠÚNš_Y[˜Ý[Ûˆ
KÊ^ÒË\ÙPÛÛ^
Œ
KœÝšXÝY[˜Ý[ÛˆU
J^ØÛÛœÝÏZ

KÙ˜YÎœ‹^[Ý]›ßO\ÎÚYŠ\‰‰ˆ[Ê\™]\›žßNØÛÛœÝÏ^Ë‹‹œ‹‹‹›ßNÜ™]\›žÓYX\Ý\™S^[Ý]œËš\Ñ[˜X›Y
J_ÏËš\Ñ[˜X›Y
JOØË“YX\Ý\™S^[Ý]›ÚY›Ú™XÝ[Û“›ÙN˜Ë”›Ú™XÝ[Û“›Ù__Y[˜Ý[ÛˆÕ
KÊ^ÚYŠ\[Ùˆ›ÞOˆHŠ\™]\›ˆÎØÛÛœÝ[™]ÈX\ÏJ
OO›ÊKÊKÏJ
OO›Ê
NÜ™]\›ˆ™]È›ÞJËÙÙ]Š
OOšOOH˜Ü™X]HÛÎŠ‹š\Ê
_‹œÙ]
Ê›ÚYKÊJK‹™Ù]

J_J_XÛÛœÝJKÊOOœËš\ÔÕ‘ÏÏÜŠJOÛ™]ÈTÊÊN›™]ÈTÊËØ[ÝÔ›Ú™XÝ[ÛŽšHOORË‘œ˜YÛY[JNØÛ\ÜÈ•^[™ÈÛžØÛÛœÝXÝÜŠÊ^ÜÝ\\ŠÊKË˜[š[X][Û”Ý]_
Ë˜[š[X][Û”Ý]ORTÊÊJ_]\]P[š[X][ÛÛÛ›ÛÔÝXœØÜš\[ÛŠ
^ØÛÛœÝØ[š[X]NœßO]\Ë››ÙK™Ù]›ÜÊ
NÚœŠÊI‰Š\Ë[›[Ý[ÛÛ›ÛÏ\ËœÝXœØÜšX™J\Ë››ÙJJ_[[Ý[

^Ý\Ë\]P[š[X][ÛÛÛ›ÛÔÝXœØÜš\[ÛŠ
_]\]J
^ØÛÛœÝØ[š[X]NœßO]\Ë››ÙK™Ù]›ÜÊ
KØ[š[X]NœŸO]\Ë››ÙKœ™]”›ÜßßNÜÈOO\‰‰\Ë\]P[š[X][ÛÛÛ›ÛÔÝXœØÜš\[ÛŠ
_][›[Ý[

^Ý\Ë››ÙK˜[š[X][Û”Ý]Kœ™\Ù]

K\Ë[›[Ý[ÛÛ›ÛÏËŠ
__[]•LØÛ\ÜÈÕ^[™ÈÛžØÛÛœÝXÝÜŠ
^ÜÝ\\Š‹‹˜\™Ý[Y[ÊK\ËšYX•
ÊË\Ëš\Ñ^]ÛÛ\]OHL_]\]J
^ÚYŠ]\Ë››ÙKœ™\Ù[˜ÙPÛÛ^
\™]\›ŽØÛÛœÝÚ\Ô™\Ù[œËÛ‘^]ÛÛ\]NœŸO]\Ë››ÙKœ™\Ù[˜ÙPÛÛ^Ú\Ô™\Ù[›ßO]\Ë››ÙKœ™]”™\Ù[˜ÙPÛÛ^ßNÚYŠ]\Ë››ÙK˜[š[X][Û”Ý]_ÏOO[Ê\™]\›ŽÚYŠÉ‰›ÏOOHLJ^ÚYŠ\Ëš\Ñ^]ÛÛ\]J^ØÛÛœÝÚ[š]X[™Ý\ÝÛNšO]\Ë››ÙK™Ù]›ÜÊ
NÚYŠ\[ÙˆOHœÝš[™ÈŸ\[ÙˆOH›Øš™XÝ‰‰™OO[[	‰ˆP\œ˜^Kš\Ð\œ˜^J
J^ØÛÛœÝOYÚJ\Ë››ÙK
NÚYŠJ^ØÛÛœÝÝ˜[œÚ][ÛŽž˜[œÚ][Û‘[™œ‹‹ŸO^NÙ›ÜŠÛÛœÝˆ[ˆŠ]\Ë››ÙK™Ù]˜[YJŠOËš[\
–Ø—J__]\Ë››ÙK˜[š[X][Û”Ý]Kœ™\Ù]

K\Ë››ÙK˜[š[X][Û”Ý]K˜[š[X]PÚ[™Ù\Ê
_Y[ÙH\Ë››ÙK˜[š[X][Û”Ý]KœÙ]XÝ]™J™^]‹LJNÝ\Ëš\Ñ^]ÛÛ\]OHLNÜ™]\›ŸXÛÛœÝÏ]\Ë››ÙK˜[š[X][Û”Ý]KœÙ]XÝ]™J™^]‹\ÊNÜ‰‰ˆ\É‰˜Ë[Š

OOžÝ\Ëš\Ñ^]ÛÛ\]OHLŠ\ËšY
_J_[[Ý[

^ØÛÛœÝÜ™YÚ\Ý\ŽœËÛ‘^]ÛÛ\]NœŸO]\Ë››ÙKœ™\Ù[˜ÙPÛÛ^ßNÜ‰‰œŠ\ËšY
KÉ‰Š\Ë[›[Ý[\Ê\ËšY
J_][›[Ý[

^ß_XÛÛœÝ^Ø[š[X][ÛŽžÑ™X]\™N•K^]žÑ™X]\™N”Õ_NÙ[˜Ý[ÛˆÜÊJ^Ü™]\›žÜÚ[žÞšKœYÙVNšKœYÙV___XÛÛœÝUZOOœÏO›ŠÊI‰šJËÜÊÊJNÙ[˜Ý[ÛˆÊKË‹Ê^Ü™]\›ˆÜÊKËU
ŠKÊ_XÛÛœÝŒJØÝ\œ™[š_JOOšOÚK›ÝÛ™\‘ØÝ[Y[™Y˜][šY]Î›[^OJKÊOO“X]˜XœÊK\ÊNÙ[˜Ý[Ûˆ•
KÊ^ØÛÛœÝQ^JKžËž
KÏQ^JKžKËžJNÜ™]\›ˆX]œÜ\
ŠŠŒŠÛÊŠŒŠ_XÛÛœÝ^O[™]ÈÙ]
È˜]]È‹œØÜ›Û—JNØÛ\ÜÈŒØÛÛœÝXÝÜŠË‹Ý˜[œÙ›Ü›TYÙTÚ[›ËÛÛ^Ú[™ÝÎ˜Ï]Ú[™ÝË˜YÔÛ˜\ÓÜšYÚ[Ž™HLK\Ý[˜ÙU™\ÚÛšLË[[Y[ž_O^ßJ^ÚYŠ\ËœÝ\]™[[[\Ë›\Ý[Ý™Q]™[[[\Ë›\Ý[Ý™Q]™[[™›Ï[[\Ë›\Ý˜]Ó[Ý™Q]™[[™›Ï[[\Ëš[™\œÏ^ßK\Ë˜ÛÛ^Ú[™ÝÏ]Ú[™ÝË\ËœØÜ›ÛÜÚ][ÛœÏ[™]ÈX\\Ëœ™[[Ý™TØÜ›Û\Ý[™\œÏ[[\Ë›Û‘[[Y[ØÜ›ÛPÏOžÝ\Ëš[™TØÜ›Û
Ë\™Ù]
_K\Ë›Û•Ú[™ÝÔØÜ›ÛJ
OOžÝ\Ëš[™TØÜ›Û
Ú[™ÝÊ_K\Ë\]TÚ[J
OOžÚYŠJ\Ë›\Ý[Ý™Q]™[	‰\Ë›\Ý[Ý™Q]™[[™›ÊJ\™]\›ŽÝ\Ë›\Ý˜]Ó[Ý™Q]™[[™›É‰Š\Ë›\Ý[Ý™Q]™[[™›ÏI
\Ë›\Ý˜]Ó[Ý™Q]™[[™›Ë\Ë˜[œÙ›Ü›TYÙTÚ[
JNØÛÛœÝÏ\˜Ê\Ë›\Ý[Ý™Q]™[[™›Ë\Ëš\ÝÜžJK]\ËœÝ\]™[OO[[Z•
Ë›Ù™œÙ]ÞŒNŒJO]\Ë™\Ý[˜ÙU™\ÚÛÚYŠR	‰ˆUŠ\™]\›ŽØÛÛœÝÜÚ[‘ßOPËÝ[Y\Ý[\œ_O[™NÝ\Ëš\ÝÜžKœ\Ú
Ë‹‹‘Ë[Y\Ý[\œ_JNØÛÛœÝÛÛ”Ý\—ËÛ“[Ý™NšßO]\Ëš[™\œÎÒ
É‰—Ê\Ë›\Ý[Ý™Q]™[ÊK\ËœÝ\]™[]\Ë›\Ý[Ý™Q]™[
KÉ‰šÊ\Ë›\Ý[Ý™Q]™[Ê_K\Ëš[™TÚ[\“[Ý™OJË
OOžÝ\Ë›\Ý[Ý™Q]™[PË\Ë›\Ý˜]Ó[Ý™Q]™[[™›ÏR\Ë›\Ý[Ý™Q]™[[™›ÏI
\Ë˜[œÙ›Ü›TYÙTÚ[
K\]J\Ë\]TÚ[L
_K\Ëš[™TÚ[\•\JË
OOžÝ\Ë™[™

NØÛÛœÝÛÛ‘[™•‹Û”Ù\ÜÚ[Û‘[™‘Ë™\Ý[YP[š[X][ÛŽœ_O]\Ëš[™\œÎÚYŠ
\Ë™˜YÔÛ˜\ÓÜšYÚ[Ÿ]\ËœÝ\]™[
I‰œI‰œJ
KJ\Ë›\Ý[Ý™Q]™[	‰\Ë›\Ý[Ý™Q]™[[™›ÊJ\™]\›ŽØÛÛœÝÏ\˜ÊË\OOOHœÚ[\˜Ø[˜Ù[Ý\Ë›\Ý[Ý™Q]™[[™›Î‰
\Ë˜[œÙ›Ü›TYÙTÚ[
K\Ëš\ÝÜžJNÝ\ËœÝ\]™[	‰•‰‰•ŠËÊKÉ‰‘ÊËÊ_K[ŠÊJ\™]\›ŽÝ\Ë™˜YÔÛ˜\ÓÜšYÚ[Y\Ëš[™\œÏ\‹\Ë˜[œÙ›Ü›TYÙTÚ[[Ë\Ë™\Ý[˜ÙU™\ÚÛZ\Ë˜ÛÛ^Ú[™ÝÏXßÚ[™ÝÎØÛÛœÝSÜÊÊKI
\Ë˜[œÙ›Ü›TYÙTÚ[
KÜÚ[ŸO\Ý[Y\Ý[\˜ŸO[™NÝ\Ëš\ÝÜžOVÞË‹‹‹[Y\Ý[\˜ŸWNØÛÛœÝÛÛ”Ù\ÜÚ[Û”Ý\•O\ŽÕ	‰•
Ë˜Ê\Ëš\ÝÜžJJNØÛÛœÝO^Ü\ÜÚ]™NˆLØ\\™NˆLNÝ\Ëœ™[[Ý™S\Ý[™\œÏ]ÜÊÊ\Ë˜ÛÛ^Ú[™ÝËœÚ[\›[Ý™H‹\Ëš[™TÚ[\“[Ý™KJKÊ\Ë˜ÛÛ^Ú[™ÝËœÚ[\\‹\Ëš[™TÚ[\•\JKÊ\Ë˜ÛÛ^Ú[™ÝËœÚ[\˜Ø[˜Ù[‹\Ëš[™TÚ[\•\JJKI‰\ËœÝ\ØÜ›Û˜XÚÚ[™ÊJ_\Ý\ØÜ›Û˜XÚÚ[™ÊÊ^Û]\Ëœ\™[[[Y[Ù›ÜŠÜŽÊ^ØÛÛœÝÏYÙ]ÛÛ\]YÝ[JŠNÊ^Kš\ÊË›Ý™\™›ÝÖ
_^Kš\ÊË›Ý™\™›ÝÖJJI‰\ËœØÜ›ÛÜÚ][ÛœËœÙ]
‹Þœ‹œØÜ›ÛYNœ‹œØÜ›ÛÜJK\‹œ\™[[[Y[]\ËœØÜ›ÛÜÚ][ÛœËœÙ]
Ú[™ÝËÞÚ[™ÝËœØÜ›ÛNÚ[™ÝËœØÜ›Û_JKÚ[™ÝË˜Y]™[\Ý[™\ŠœØÜ›Û‹\Ë›Û‘[[Y[ØÜ›ÛØØ\\™NˆLJKÚ[™ÝË˜Y]™[\Ý[™\ŠœØÜ›Û‹\Ë›Û•Ú[™ÝÔØÜ›Û
K\Ëœ™[[Ý™TØÜ›Û\Ý[™\œÏJ
OOžÝÚ[™ÝËœ™[[Ý™Q]™[\Ý[™\ŠœØÜ›Û‹\Ë›Û‘[[Y[ØÜ›ÛØØ\\™NˆLJKÚ[™ÝËœ™[[Ý™Q]™[\Ý[™\ŠœØÜ›Û‹\Ë›Û•Ú[™ÝÔØÜ›Û
__Z[™TØÜ›Û
Ê^ØÛÛœÝ]\ËœØÜ›ÛÜÚ][ÛœË™Ù]
ÊNÚYŠ\Š\™]\›ŽØÛÛœÝÏ\ÏOO]Ú[™ÝËÏ[ÏÞÞÚ[™ÝËœØÜ›ÛNÚ[™ÝËœØÜ›Û_NžÞœËœØÜ›ÛYNœËœØÜ›ÛÜK^Þ˜Ëž\‹žN˜ËžK\‹ž_NÙžOOL	‰™žOOOL
ÏÝ\Ë›\Ý[Ý™Q]™[[™›É‰Š\Ë›\Ý[Ý™Q]™[[™›ËœÚ[ž
ÏYž\Ë›\Ý[Ý™Q]™[[™›ËœÚ[žJÏYžJN\Ëš\ÝÜžK›[™ÝŒ	‰Š\Ëš\ÝÜžVÌKžOYž\Ëš\ÝÜžVÌKžKOYžJK\ËœØÜ›ÛÜÚ][ÛœËœÙ]
ËÊK\]J\Ë\]TÚ[L
J_]\]R[™\œÊÊ^Ý\Ëš[™\œÏ\ßY[™

^Ý\Ëœ™[[Ý™S\Ý[™\œÉ‰\Ëœ™[[Ý™S\Ý[™\œÊ
K\Ëœ™[[Ý™TØÜ›Û\Ý[™\œÉ‰\Ëœ™[[Ý™TØÜ›Û\Ý[™\œÊ
K\ËœØÜ›ÛÜÚ][ÛœË˜ÛX\Š
K›Š\Ë\]TÚ[
__Y[˜Ý[Ûˆ	
KÊ^Ü™]\›ˆÏÞÜÚ[œÊKœÚ[
_Nš_Y[˜Ý[ÛˆJKÊ^Ü™]\›žÞšKž\ËžNšKžK\Ëž__Y[˜Ý[Ûˆ˜ÊÜÚ[š_KÊ^Ü™]\›žÜÚ[šK[N‘JKÌ
ÊJKÙ™œÙ]‘JKU
ÊJK™[ØÚ]N“U
ËŒJ__Y[˜Ý[ÛˆU
J^Ü™]\›ˆVÌ_Y[˜Ý[ÛˆÌ
J^Ü™]\›ˆVÚK›[™ÝLW_Y[˜Ý[ÛˆU
KÊ^ÚYŠK›[™ÝŠ\™]\›žÞŒNŒNÛ]ZK›[™ÝLKÏ[[ØÛÛœÝÏTÌ
JNÙ›ÜŠÜL	‰ŠÏZVÜ—KJË[Y\Ý[\[Ë[Y\Ý[\‘YJÊJJNÊ\‹KNÚYŠ[Ê\™]\›žÞŒNŒNÛÏOOZVÌI‰šK›[™ÝŒ‰‰˜Ë[Y\Ý[\[Ë[Y\Ý[\‘YJÊJŒ‰‰ŠÏZVÌWJNØÛÛœÝU™JË[Y\Ý[\[Ë[Y\Ý[\
NÚYŠOOL
\™]\›žÞŒNŒNØÛÛœÝ^ÞŠËž[Ëž
KÙNŠËžK[ËžJKÙNÜ™]\›ˆžOOLKÌ	‰ŠžL
KžOOOLKÌ	‰ŠžOL
KY[˜Ý[Ûˆ
KÛZ[ŽœËX^œŸKÊ^Ü™]\›ˆÈOO]›ÚY	‰šOÏÚO[ÏÔ
ËKË›Z[ŠN“X]›X^
KÊNœˆOO]›ÚY	‰šOœ‰‰ŠO[ÏÔ
‹KË›X^
N“X]›Z[ŠKŠJK_Y[˜Ý[ÛˆÞJKËŠ^Ü™]\›žÛZ[ŽœÈOO]›ÚYÚK›Z[ŠÜÎ›ÚYX^œˆOO]›ÚYÚK›X^
Ü‹JK›X^ZK›Z[ŠN›ÚY_Y[˜Ý[ÛˆÕ
KÝÜœËYœ‹›ÝÛN›ËšYÚ˜ßJ^Ü™]\›žÞÞJKž‹ÊKNÞJKžKËÊ__Y[˜Ý[ÛˆÞJKÊ^Û]\Ë›Z[‹ZK›Z[‹Ï\Ë›X^ZK›X^Ü™]\›ˆË›X^\Ë›Z[K›X^ZK›Z[‰‰ŠÜ‹×OVÛË—JKÛZ[Žœ‹X^›ß_Y[˜Ý[ÛˆÕ
KÊ^Ü™]\›žÞÞJKžËž
KNÞJKžKËžJ__Y[˜Ý[Ûˆ•
KÊ^Û]KNØÛÛœÝÏ]YJJKÏ]YJÊNÜ™]\›ˆÏ›ÏÜQ\ÊË›Z[‹Ë›X^[ËK›Z[ŠN›Ï˜É‰ŠQ\ÊK›Z[‹K›X^XËË›Z[ŠJKYJKŠ_Y[˜Ý[Ûˆ•
KÊ^ØÛÛœÝ^ßNÜ™]\›ˆË›Z[ˆOO]›ÚY	‰Š‹›Z[\Ë›Z[‹ZK›Z[ŠKË›X^OO]›ÚY	‰Š‹›X^\Ë›X^ZK›Z[ŠKŸXÛÛœÝ˜ÏKŒÍNÙ[˜Ý[ÛˆÕ
OU˜Ê^Ü™]\›ˆOOOHLOÚOLšOOOHL	‰ŠOU˜ÊKÞ”žJK›Y‹œšYÚŠKN”žJKÜ‹˜›ÝÛHŠ__Y[˜Ý[ÛˆžJKËŠ^Ü™]\›žÛZ[Ž“žJKÊKX^“žJKŠ__Y[˜Ý[ÛˆžJKÊ^Ü™]\›ˆ\[ÙˆOOH›[X™\ˆÚNšVÜ×_XÛÛœÝ•[™]ÈÙXZÓX\ØÛ\ÜÈUØÛÛœÝXÝÜŠÊ^Ý\Ë›Ü[‘˜YÓØÚÏ[[\Ëš\Ñ˜YÙÚ[™ÏHLK\Ë˜Ý\œ™[\™XÝ[Û[[\Ë›ÜšYÚ[”Ú[^ÞŒNŒK\Ë˜ÛÛœÝ˜Z[ÏHLK\Ëš\Ó]]]YÛÛœÝ˜Z[ÏHLK\Ë™[\ÝXÏRÝ

K\Ë›]\ÝÚ[\‘]™[[[\Ë›]\Ý[’[™›Ï[[\Ëš\ÝX[[[Y[\ß\Ý\
ËÜÛ˜\ÐÝ\œÛÜŽœHLK\Ý[˜ÙU™\ÚÛ›ßO^ßJ^ØÛÛœÝÜ™\Ù[˜ÙPÛÛ^˜ßO]\Ëš\ÝX[[[Y[ÚYŠÉ‰˜Ëš\Ô™\Ù[OOHLJ\™]\›ŽØÛÛœÝXOžÜ‰‰\ËœÛ˜\ÐÝ\œÛÜŠÜÊŠKœÚ[
K\ËœÝÜ[š[X][ÛŠ
_KJ‹
OOžØÛÛœÝÙ˜YÎ•K˜YÔ›ÜYØ][ÛŽËÛ‘˜YÔÝ\’O]\Ë™Ù]›ÜÊ
NÚYŠI‰ˆPÉ‰Š\Ë›Ü[‘˜YÓØÚÉ‰\Ë›Ü[‘˜YÓØÚÊ
K\Ë›Ü[‘˜YÓØÚÏ\”ÊJK]\Ë›Ü[‘˜YÓØÚÊJ\™]\›ŽÝ\Ë›]\ÝÚ[\‘]™[X‹\Ë›]\Ý[’[™›ÏU\Ëš\Ñ˜YÙÚ[™ÏHL\Ë˜Ý\œ™[\™XÝ[Û[[\Ëœ™\ÛÛ™PÛÛœÝ˜Z[Ê
K\Ëš\ÝX[[[Y[œ›Ú™XÝ[Û‰‰Š\Ëš\ÝX[[[Y[œ›Ú™XÝ[Û‹š\Ð[š[X][Û›ØÚÙYHL\Ëš\ÝX[[[Y[œ›Ú™XÝ[Û‹\™Ù]]›ÚY
K™JÏOžÛ]O]\Ë™Ù]^\Ó[Ý[Û•˜[YJÊK™Ù]

_ÚYŠ	K\Ý
JJ^ØÛÛœÝÜ›Ú™XÝ[ÛŽ—ßO]\Ëš\ÝX[[[Y[ÚYŠÉ‰—Ë›^[Ý]
^ØÛÛœÝÏWË›^[Ý]›^[Ý]›ÞÑ×NÚÉ‰ŠO]YJÊJŠ\œÙQ›Ø]
JKÌL
J__]\Ë›ÜšYÚ[”Ú[Ñ×O\_JK	‰“\]J

OO’
‹
KLKL
KXÊ\Ëš\ÝX[[[Y[˜[œÙ›Ü›HŠNØÛÛœÝØ[š[X][Û”Ý]N•ŸO]\Ëš\ÝX[[[Y[Õ‰‰•‹œÙ]XÝ]™JÚ[Q˜YÈ‹L
_KOJ‹
OOžÝ\Ë›]\ÝÚ[\‘]™[X‹\Ë›]\Ý[’[™›ÏUØÛÛœÝÙ˜YÔ›ÜYØ][ÛŽ•K˜YÑ\™XÝ[Û“ØÚÎËÛ‘\™XÝ[Û“ØÚÎ’Û‘˜YÎ•ŸO]\Ë™Ù]›ÜÊ
NÚYŠUI‰ˆ]\Ë›Ü[‘˜YÓØÚÊ\™]\›ŽØÛÛœÝÛÙ™œÙ]‘ßOUÚYŠÉ‰\Ë˜Ý\œ™[\™XÝ[ÛOO[[
^Ý\Ë˜Ý\œ™[\™XÝ[ÛP•
ÊK\Ë˜Ý\œ™[\™XÝ[ÛˆOO[[	‰’	‰’
\Ë˜Ý\œ™[\™XÝ[ÛŠNÜ™]\›Ÿ]\Ë\]P^\Êž‹œÚ[ÊK\Ë\]P^\ÊžH‹œÚ[ÊK\Ëš\ÝX[[[Y[œ™[™\Š
K‰‰“\]J

OO•Š‹
KLKL
_KJ‹
OOžÝ\Ë›]\ÝÚ[\‘]™[X‹\Ë›]\Ý[’[™›ÏU\ËœÝÜ
‹
K\Ë›]\ÝÚ[\‘]™[[[\Ë›]\Ý[’[™›Ï[[KJ
OOžØÛÛœÝÙ˜YÔÛ˜\ÓÜšYÚ[Ž˜ŸO]\Ë™Ù]›ÜÊ
NÊŸ\Ë˜ÛÛœÝ˜Z[ÊI‰\ËœÝ\[š[X][ÛŠÞŒNŒJ_KÙ˜YÔÛ˜\ÓÜšYÚ[ŽŸO]\Ë™Ù]›ÜÊ
NÝ\Ëœ[”Ù\ÜÚ[Û[™]ÈŒ
ËÛÛ”Ù\ÜÚ[Û”Ý\™Û”Ý\šÛ“[Ý™NžKÛ”Ù\ÜÚ[Û‘[™ž™\Ý[YP[š[X][ÛŽœKÝ˜[œÙ›Ü›TYÙTÚ[\Ëš\ÝX[[[Y[™Ù]˜[œÙ›Ü›TYÙTÚ[

K˜YÔÛ˜\ÓÜšYÚ[Ž‹\Ý[˜ÙU™\ÚÛ›ËÛÛ^Ú[™ÝÎŒ
\Ëš\ÝX[[[Y[
K[[Y[\Ëš\ÝX[[[Y[˜Ý\œ™[J_\ÝÜ
ËŠ^ØÛÛœÝÏ\ß\Ë›]\ÝÚ[\‘]™[Ï\Ÿ\Ë›]\Ý[’[™›Ë]\Ëš\Ñ˜YÙÚ[™ÎÚYŠ\Ë˜Ø[˜Ù[

KYXß[Ê\™]\›ŽØÛÛœÝÝ™[ØÚ]NšOXÎÝ\ËœÝ\[š[X][ÛŠ
NØÛÛœÝÛÛ‘˜YÑ[™ž_O]\Ë™Ù]›ÜÊ
NÞI‰“œÜÝ™[™\Š

OOžJËÊJ_XØ[˜Ù[

^Ý\Ëš\Ñ˜YÙÚ[™ÏHLNØÛÛœÝÜ›Ú™XÝ[ÛŽœË[š[X][Û”Ý]NœŸO]\Ëš\ÝX[[[Y[ÜÉ‰ŠËš\Ð[š[X][Û›ØÚÙYHLJK\Ë™[™[”Ù\ÜÚ[ÛŠ
NØÛÛœÝÙ˜YÔ›ÜYØ][ÛŽ›ßO]\Ë™Ù]›ÜÊ
NÈ[É‰\Ë›Ü[‘˜YÓØÚÉ‰Š\Ë›Ü[‘˜YÓØÚÊ
K\Ë›Ü[‘˜YÓØÚÏ[[
K‰‰œ‹œÙ]XÝ]™JÚ[Q˜YÈ‹LJ_Y[™[”Ù\ÜÚ[ÛŠ
^Ý\Ëœ[”Ù\ÜÚ[Û‰‰\Ëœ[”Ù\ÜÚ[Û‹™[™

K\Ëœ[”Ù\ÜÚ[Û]›ÚY]\]P^\ÊË‹Ê^ØÛÛœÝÙ˜YÎ˜ßO]\Ë™Ù]›ÜÊ
NÚYŠ[ßR[
ËË\Ë˜Ý\œ™[\™XÝ[ÛŠJ\™]\›ŽØÛÛœÝ]\Ë™Ù]^\Ó[Ý[Û•˜[YJÊNÛ]]\Ë›ÜšYÚ[”Ú[Ü×JÛÖÜ×NÝ\Ë˜ÛÛœÝ˜Z[É‰\Ë˜ÛÛœÝ˜Z[ÖÜ×I‰ŠQ
\Ë˜ÛÛœÝ˜Z[ÖÜ×K\Ë™[\ÝXÖÜ×JJKœÙ]

_\™\ÛÛ™PÛÛœÝ˜Z[Ê
^ØÛÛœÝÙ˜YÐÛÛœÝ˜Z[ÎœË˜YÑ[\ÝXÎœŸO]\Ë™Ù]›ÜÊ
KÏ]\Ëš\ÝX[[[Y[œ›Ú™XÝ[Û‰‰ˆ]\Ëš\ÝX[[[Y[œ›Ú™XÝ[Û‹›^[Ý]Ý\Ëš\ÝX[[[Y[œ›Ú™XÝ[Û‹›YX\Ý\™JLJN\Ëš\ÝX[[[Y[œ›Ú™XÝ[ÛË›^[Ý]Ï]\Ë˜ÛÛœÝ˜Z[ÎÜÉ‰œØJÊOÝ\Ë˜ÛÛœÝ˜Z[ß
\Ë˜ÛÛœÝ˜Z[Ï]\Ëœ™\ÛÛ™T™YÛÛœÝ˜Z[Ê
JNœÉ‰›ÏÝ\Ë˜ÛÛœÝ˜Z[ÏPÕ
Ë›^[Ý]›ÞÊN\Ë˜ÛÛœÝ˜Z[ÏHLK\Ë™[\ÝXÏSÕ
ŠKÈOO]\Ë˜ÛÛœÝ˜Z[É‰ˆ\ØJÊI‰›É‰\Ë˜ÛÛœÝ˜Z[É‰ˆ]\Ëš\Ó]]]YÛÛœÝ˜Z[É‰’™JOžÝ\Ë˜ÛÛœÝ˜Z[ÈOOHLI‰\Ë™Ù]^\Ó[Ý[Û•˜[YJ
I‰Š\Ë˜ÛÛœÝ˜Z[ÖÙOS•
Ë›^[Ý]›ÞÙK\Ë˜ÛÛœÝ˜Z[ÖÙJJ_J_\™\ÛÛ™T™YÛÛœÝ˜Z[Ê
^ØÛÛœÝÙ˜YÐÛÛœÝ˜Z[ÎœËÛ“YX\Ý\™Q˜YÐÛÛœÝ˜Z[ÎœŸO]\Ë™Ù]›ÜÊ
NÚYŠ\ß\ØJÊJ\™]\›ˆLNØÛÛœÝÏ\Ë˜Ý\œ™[Ü›Ú™XÝ[ÛŽ˜ßO]\Ëš\ÝX[[[Y[ÚYŠXßXË›^[Ý]
\™]\›ˆLNØËœ›ÛÝ	‰ŠËœ›ÛÝœØÜ›Û]›ÚYËœ›ÛÝ\]TØÜ›Û

JNØÛÛœÝP”ÊËËœ›ÛÝ\Ëš\ÝX[[[Y[™Ù]˜[œÙ›Ü›TYÙTÚ[

JNÛ]]Õ
Ë›^[Ý]›^[Ý]›Þ
NÚYŠŠ^ØÛÛœÝO\Š”Ê
JNÝ\Ëš\Ó]]]YÛÛœÝ˜Z[ÏHH^KI‰Š\YÊJJ_\™]\›ˆ\Ý\[š[X][ÛŠÊ^ØÛÛœÝÙ˜YÎœ‹˜YÓ[ÛY[[N›Ë˜YÑ[\ÝXÎ˜Ë˜YÕ˜[œÚ][ÛŽ™˜YÔÛ˜\ÓÜšYÚ[ŽšÛ‘˜YÕ˜[œÚ][Û‘[™ž_O]\Ë™Ù]›ÜÊ
K]\Ë˜ÛÛœÝ˜Z[ßßKR™JOžÚYŠR[
‹‹\Ë˜Ý\œ™[\™XÝ[ÛŠJ\™]\›ŽÛ]^	‰žÝ—_ßNÊOOHLOO]ŠI‰Š^ÛZ[ŽŒX^ŒJNØÛÛœÝXÏÌŒŒYM‹OXÏÍŒYMËÏ^Ý\Nˆš[™\XH‹™[ØÚ]N›ÏÜÖÝ—NŒ›Ý[˜ÙTÝY™›™\ÜÎ•›Ý[˜ÙQ[\[™Î•K[YPÛÛœÝ[ÍL™\Ý[NŒK™\ÝÜYYŒL‹‹™‹‹˜ŸNÜ™]\›ˆ\ËœÝ\^\Õ˜[YP[š[X][ÛŠ‹Ê_JNÜ™]\›ˆ›ÛZ\ÙK˜[

K[ŠJ_\Ý\^\Õ˜[YP[š[X][ÛŠËŠ^ØÛÛœÝÏ]\Ë™Ù]^\Ó[Ý[Û•˜[YJÊNÜ™]\›ˆXÊ\Ëš\ÝX[[[Y[ÊKËœÝ\
ŠËË‹\Ëš\ÝX[[[Y[LJJ_\ÝÜ[š[X][ÛŠ
^Ò™JÏO\Ë™Ù]^\Ó[Ý[Û•˜[YJÊKœÝÜ

J_YÙ]^\Ó[Ý[Û•˜[YJÊ^ØÛÛœÝXÙ˜YÉÜËÕ\\Ø\ÙJ
_XÏ]\Ëš\ÝX[[[Y[™Ù]›ÜÊ
VÜ—NÜ™]\›ˆß\Ëš\ÝX[[[Y[™Ù]˜[YJË\Ëš\ÝX[[[Y[›]\Ý˜[Y\ÖÜ×OÏÌ
_\Û˜\ÐÝ\œÛÜŠÊ^Ò™JOžØÛÛœÝÙ˜YÎ›ßO]\Ë™Ù]›ÜÊ
NÚYŠR[
‹Ë\Ë˜Ý\œ™[\™XÝ[ÛŠJ\™]\›ŽØÛÛœÝÜ›Ú™XÝ[ÛŽ˜ßO]\Ëš\ÝX[[[Y[]\Ë™Ù]^\Ó[Ý[Û•˜[YJŠNÚYŠÉ‰˜Ë›^[Ý]
^ØÛÛœÝÛZ[ŽšX^ž_OXË›^[Ý]›^[Ý]›ÞÜ—KY™Ù]

_ÙœÙ]
ÖÜ—KT
KJJÞ
__J_\ØØ[TÜÚ][Û•Ú][ÛÛœÝ˜Z[Ê
^ÚYŠ]\Ëš\ÝX[[[Y[˜Ý\œ™[
\™]\›ŽØÛÛœÝÙ˜YÎœË˜YÐÛÛœÝ˜Z[ÎœŸO]\Ë™Ù]›ÜÊ
KÜ›Ú™XÝ[ÛŽ›ßO]\Ëš\ÝX[[[Y[ÚYŠ\ØJŠ_[ß]\Ë˜ÛÛœÝ˜Z[Ê\™]\›ŽÝ\ËœÝÜ[š[X][ÛŠ
NØÛÛœÝÏ^ÞŒNŒNÒ™JOžØÛÛœÝO]\Ë™Ù]^\Ó[Ý[Û•˜[YJ
NÚYŠI‰\Ë˜ÛÛœÝ˜Z[ÈOOHLJ^ØÛÛœÝ^K™Ù]

NØÖÚOT•
ÛZ[ŽžX^žK\Ë˜ÛÛœÝ˜Z[ÖÚJ__JNØÛÛœÝÝ˜[œÙ›Ü›U[\]N™O]\Ëš\ÝX[[[Y[™Ù]›ÜÊ
NÝ\Ëš\ÝX[[[Y[˜Ý\œ™[œÝ[K˜[œÙ›Ü›OYÙ
ßKˆŠNˆ››Û™H‹Ëœ›ÛÝ	‰›Ëœ›ÛÝ\]TØÜ›Û

KË\]S^[Ý]

K\Ë˜ÛÛœÝ˜Z[ÏHLK\Ëœ™\ÛÛ™PÛÛœÝ˜Z[Ê
K™JOžÚYŠR[
Ë[
J\™]\›ŽØÛÛœÝO]\Ë™Ù]^\Ó[Ý[Û•˜[YJ
KÛZ[ŽžX^œO]\Ë˜ÛÛœÝ˜Z[ÖÚNÞKœÙ]

ÖÚJJ_JK\Ëš\ÝX[[[Y[œ™[™\Š
_XY\Ý[™\œÊ
^ÚYŠ]\Ëš\ÝX[[[Y[˜Ý\œ™[
\™]\›ŽÞ•œÙ]
\Ëš\ÝX[[[Y[\ÊNØÛÛœÝÏ]\Ëš\ÝX[[[Y[˜Ý\œ™[UÊËœÚ[\™ÝÛˆ‹OžØÛÛœÝÙ˜YÎ‹˜YÓ\Ý[™\Ž˜HLO]\Ë™Ù]›ÜÊ
K\\™Ù]OUOO\É‰™Ê
NÝ‰‰˜‰‰ˆUI‰\ËœÝ\

_JNÛ]ÎØÛÛœÝÏJ
OOžØÛÛœÝÙ˜YÐÛÛœÝ˜Z[ÎœO]\Ë™Ù]›ÜÊ
NÜØJ
I‰œ˜Ý\œ™[	‰Š\Ë˜ÛÛœÝ˜Z[Ï]\Ëœ™\ÛÛ™T™YÛÛœÝ˜Z[Ê
Kß
ÏU•
Ë˜Ý\œ™[

OO\ËœØØ[TÜÚ][Û•Ú][ÛÛœÝ˜Z[Ê
JJJ_KÜ›Ú™XÝ[ÛŽ™O]\Ëš\ÝX[[[Y[Y˜Y]™[\Ý[™\Š›YX\Ý\™H‹ÊNÙ	‰ˆY›^[Ý]	‰Šœ›ÛÝ	‰™œ›ÛÝ\]TØÜ›Û

K\]S^[Ý]

JKœ™XY
ÊNØÛÛœÝOPÜÊÚ[™ÝËœ™\Ú^™H‹

OO\ËœØØ[TÜÚ][Û•Ú][ÛÛœÝ˜Z[Ê
JKY˜Y]™[\Ý[™\Š™Y\]H‹

Ù[Nœ\Ó^[Ý]Ú[™ÙYŸJOOžÝ\Ëš\Ñ˜YÙÚ[™É‰‰‰Š™JOžØÛÛœÝ]\Ë™Ù]^\Ó[Ý[Û•˜[YJŠNÕ	‰Š\Ë›ÜšYÚ[”Ú[Ø—JÏ\Ø—K˜[œÛ]KœÙ]
™Ù]

JÜØ—K˜[œÛ]JJ_JK\Ëš\ÝX[[[Y[œ™[™\Š
J_JJNÜ™]\›Š
OOžÞJ
KŠ
K

K	‰ž

KÉ‰›Ê
__YÙ]›ÜÊ
^ØÛÛœÝÏ]\Ëš\ÝX[[[Y[™Ù]›ÜÊ
KÙ˜YÎœHLK˜YÑ\™XÝ[Û“ØÚÎ›ÏHLK˜YÔ›ÜYØ][ÛŽ˜ÏHLK˜YÐÛÛœÝ˜Z[Î™HLK˜YÑ[\ÝXÎšU˜Ë˜YÓ[ÛY[[NžOHLO\ÎÜ™]\›žË‹‹œË˜YÎœ‹˜YÑ\™XÝ[Û“ØÚÎ›Ë˜YÔ›ÜYØ][ÛŽ˜Ë˜YÐÛÛœÝ˜Z[Î™˜YÑ[\ÝXÎš˜YÓ[ÛY[[Nž___Y[˜Ý[ÛˆÞJJ^Û]ÏHLÜ™]\›Š
OOžÚYŠÊ^ÜÏHLNÜ™]\›ŸZJ
__Y[˜Ý[Ûˆ•
KËŠ^ØÛÛœÝÏQÜ
KÞJŠJKÏQÜ
ËÞJŠJNÜ™]\›Š
OOžÛÊ
KÊ
__Y[˜Ý[Ûˆ[
KËŠ^Ü™]\›ŠÏOOHLÏOOZJI‰ŠOO[[OOZJ_Y[˜Ý[Ûˆ•
KÏLL
^Û][[Ü™]\›ˆX]˜XœÊKžJOœÏÜHžHŽ“X]˜XœÊKž
OœÉ‰ŠHžŠKŸXÛ\ÜÈÕ^[™ÈÛžØÛÛœÝXÝÜŠÊ^ÜÝ\\ŠÊK\Ëœ™[[Ý™QÜ›Ý\ÛÛ›ÛÏP™K\Ëœ™[[Ý™S\Ý[™\œÏP™K\Ë˜ÛÛ›ÛÏ[™]ÈU
Ê_[[Ý[

^ØÛÛœÝÙ˜YÐÛÛ›ÛÎœßO]\Ë››ÙK™Ù]›ÜÊ
NÜÉ‰Š\Ëœ™[[Ý™QÜ›Ý\ÛÛ›ÛÏ\ËœÝXœØÜšX™J\Ë˜ÛÛ›ÛÊJK\Ëœ™[[Ý™S\Ý[™\œÏ]\Ë˜ÛÛ›ÛË˜Y\Ý[™\œÊ
_™_]\]J
^ØÛÛœÝÙ˜YÐÛÛ›ÛÎœßO]\Ë››ÙK™Ù]›ÜÊ
KÙ˜YÐÛÛ›ÛÎœŸO]\Ë››ÙKœ™]”›ÜßßNÜÈOO\‰‰Š\Ëœ™[[Ý™QÜ›Ý\ÛÛ›ÛÊ
KÉ‰Š\Ëœ™[[Ý™QÜ›Ý\ÛÛ›ÛÏ\ËœÝXœØÜšX™J\Ë˜ÛÛ›ÛÊJJ_][›[Ý[

^Ý\Ëœ™[[Ý™QÜ›Ý\ÛÛ›ÛÊ
K\Ëœ™[[Ý™S\Ý[™\œÊ
K\Ë˜ÛÛ›ÛËš\Ñ˜YÙÚ[™ß\Ë˜ÛÛ›ÛË™[™[”Ù\ÜÚ[ÛŠ
__XÛÛœÝØÏZOOŠËŠOOžÚI‰“\]J

OOšJËŠKLKL
_NØÛ\ÜÈ^[™ÈÛžØÛÛœÝXÝÜŠ
^ÜÝ\\Š‹‹˜\™Ý[Y[ÊK\Ëœ™[[Ý™TÚ[\‘ÝÛ“\Ý[™\P™_[Û”Ú[\‘ÝÛŠÊ^Ý\ËœÙ\ÜÚ[Û[™]ÈŒ
Ë\Ë˜Ü™X]T[’[™\œÊ
KÝ˜[œÙ›Ü›TYÙTÚ[\Ë››ÙK™Ù]˜[œÙ›Ü›TYÙTÚ[

KÛÛ^Ú[™ÝÎŒ
\Ë››ÙJ_J_XÜ™X]T[’[™\œÊ
^ØÛÛœÝÛÛ”[”Ù\ÜÚ[Û”Ý\œËÛ”[”Ý\œ‹Û”[Ž›ËÛ”[‘[™˜ßO]\Ë››ÙK™Ù]›ÜÊ
NÜ™]\›žÛÛ”Ù\ÜÚ[Û”Ý\›ØÊÊKÛ”Ý\›ØÊŠKÛ“[Ý™N›ØÊÊKÛ‘[™Š
OOžÙ[]H\ËœÙ\ÜÚ[Û‹É‰“œÜÝ™[™\Š

OO˜Ê
J___[[Ý[

^Ý\Ëœ™[[Ý™TÚ[\‘ÝÛ“\Ý[™\UÊ\Ë››ÙK˜Ý\œ™[œÚ[\™ÝÛˆ‹ÏO\Ë›Û”Ú[\‘ÝÛŠÊJ_]\]J
^Ý\ËœÙ\ÜÚ[Û‰‰\ËœÙ\ÜÚ[Û‹\]R[™\œÊ\Ë˜Ü™X]T[’[™\œÊ
J_][›[Ý[

^Ý\Ëœ™[[Ý™TÚ[\‘ÝÛ“\Ý[™\Š
K\ËœÙ\ÜÚ[Û‰‰\ËœÙ\ÜÚ[Û‹™[™

__[]XÏHLNØÛ\ÜÈÕ^[™ÈËÛÛ\Û™[ØÛÛ\Û™[Y[Ý[

^ØÛÛœÝÝš\ÝX[[[Y[œË^[Ý]Ü›Ý\œ‹ÝÚ]Ú^[Ý]Ü›Ý\›Ë^[Ý]Y˜ßO]\Ëœ›ÜËÜ›Ú™XÝ[ÛŽ™O\ÎÙ	‰Š‹™Ü›Ý\	‰œ‹™Ü›Ý\˜Y

KÉ‰›Ëœ™YÚ\Ý\‰‰˜É‰›Ëœ™YÚ\Ý\Š
KXÉ‰™œ›ÛÝ™Y\]J
K˜Y]™[\Ý[™\Š˜[š[X][ÛÛÛ\]H‹

OOžÝ\ËœØY™UÔ™[[Ý™J
_JKœÙ]Ü[ÛœÊË‹‹™›Ü[ÛœË^[Ý]\[™[˜ÞN\Ëœ›ÜË›^[Ý]\[™[˜ÞKÛ‘^]ÛÛ\]NŠ
OO\ËœØY™UÔ™[[Ý™J
_JJK\‹š\Ñ]™\•\]YHLYÙ]Û˜\ÚÝ™Y›Ü™U\]JÊ^ØÛÛœÝÛ^[Ý]\[™[˜ÞNœ‹š\ÝX[[[Y[›Ë˜YÎ˜Ë\Ô™\Ù[™O]\Ëœ›ÜËÜ›Ú™XÝ[ÛŽšO[ÎÜ™]\›ˆ	‰Šš\Ô™\Ù[YË›^[Ý]\[™[˜ÞHOO\‰‰šœÙ]Ü[ÛœÊË‹‹š›Ü[ÛœË^[Ý]\[™[˜ÞNœŸJKXÏHLßË›^[Ý]\[™[˜ÞHOO\ŸOO]›ÚYËš\Ô™\Ù[OOYÚÚ[\]J
N\ËœØY™UÔ™[[Ý™J
KËš\Ô™\Ù[OOY	‰ŠÚœ›Û[ÝJ
Nšœ™[YØ]J
_œÜÝ™[™\Š

OOžØÛÛœÝOZ™Ù]ÝXÚÊ
NÊ^_^K›Y[X™\œË›[™Ý
I‰\ËœØY™UÔ™[[Ý™J
_JJJK[XÛÛ\Û™[Y\]J
^ØÛÛœÝÝš\ÝX[[[Y[œË^[Ý][˜ÚÜŽœŸO]\Ëœ›ÜËÜ›Ú™XÝ[ÛŽ›ßO\ÎÛÉ‰ŠË›Ü[ÛœË›^[Ý][˜ÚÜ\‹Ëœ›ÛÝ™Y\]J
KÙ‹œÜÝ™[™\Š

OOžÈ[Ë˜Ý\œ™[[š[X][Û‰‰›Ëš\ÓXY

I‰\ËœØY™UÔ™[[Ý™J
_JJ_XÛÛ\Û™[Ú[[›[Ý[

^ØÛÛœÝÝš\ÝX[[[Y[œË^[Ý]Ü›Ý\œ‹ÝÚ]Ú^[Ý]Ü›Ý\›ßO]\Ëœ›ÜËÜ›Ú™XÝ[ÛŽ˜ßO\ÎÝXÏHLÉ‰ŠËœØÚY[PÚXÚÐY\•[›[Ý[

K‰‰œ‹™Ü›Ý\	‰œ‹™Ü›Ý\œ™[[Ý™JÊKÉ‰›Ë™\™YÚ\Ý\‰‰›Ë™\™YÚ\Ý\ŠÊJ_\ØY™UÔ™[[Ý™J
^ØÛÛœÝÜØY™UÔ™[[Ý™NœßO]\Ëœ›ÜÎÜÉ‰œÊ
_\™[™\Š
^Ü™]\›ˆ[_Y[˜Ý[Ûˆ
J^ØÛÛœÝÜË—OXÌ

KÏRË\ÙPÛÛ^
ØÊNÜ™]\›ˆ‹šœÞ
ÕË‹‹šK^[Ý]Ü›Ý\›ËÝÚ]Ú^[Ý]Ü›Ý\’Ë\ÙPÛÛ^
Ì
K\Ô™\Ù[œËØY™UÔ™[[Ý™NœŸJ_XÛÛœÝ^Ü[ŽžÑ™X]\™N“K˜YÎžÑ™X]\™N—Õ›Ú™XÝ[Û“›ÙNLYX\Ý\™S^[Ý]•_NÙ[˜Ý[ÛˆžJKËŠ^ØÛÛœÝÜ›ÜÎ›ßOZNÚK˜[š[X][Û”Ý]I‰›ËÚ[RÝ™\‰‰šK˜[š[X][Û”Ý]KœÙ]XÝ]™JÚ[RÝ™\ˆ‹OOH”Ý\ŠNØÛÛœÝÏH›Û’Ý™\ˆŠÜ‹[ÖØ×NÙ	‰“œÜÝ™[™\Š

OO™
ËÜÊÊJJ_XÛ\ÜÈÕ^[™ÈÛžÛ[Ý[

^ØÛÛœÝØÝ\œ™[œßO]\Ë››ÙNÜÉ‰Š\Ë[›[Ý[]TÊË
‹ÊOOŠžJ\Ë››ÙKË”Ý\ŠKÏOžžJ\Ë››ÙKË‘[™ŠJJJ_][›[Ý[

^ß_XÛ\ÜÈU^[™ÈÛžØÛÛœÝXÝÜŠ
^ÜÝ\\Š‹‹˜\™Ý[Y[ÊK\Ëš\ÐXÝ]™OHL_[Û‘›ØÝ\Ê
^Û]ÏHLNÝž^ÜÏ]\Ë››ÙK˜Ý\œ™[›X]Ú\ÊŽ™›ØÝ\Ë]š\ÚX›HŠ_XØ]ÚÜÏHLH\ß]\Ë››ÙK˜[š[X][Û”Ý]_
\Ë››ÙK˜[š[X][Û”Ý]KœÙ]XÝ]™JÚ[Q›ØÝ\È‹L
K\Ëš\ÐXÝ]™OHL
_[Û›\Š
^È]\Ëš\ÐXÝ]™_]\Ë››ÙK˜[š[X][Û”Ý]_
\Ë››ÙK˜[š[X][Û”Ý]KœÙ]XÝ]™JÚ[Q›ØÝ\È‹LJK\Ëš\ÐXÝ]™OHLJ_[[Ý[

^Ý\Ë[›[Ý[]ÜÊÜÊ\Ë››ÙK˜Ý\œ™[™›ØÝ\È‹

OO\Ë›Û‘›ØÝ\Ê
JKÜÊ\Ë››ÙK˜Ý\œ™[˜›\ˆ‹

OO\Ë›Û›\Š
JJ_][›[Ý[

^ß_Y[˜Ý[Ûˆ^JKËŠ^ØÛÛœÝÜ›ÜÎ›ßOZNÚYŠK˜Ý\œ™[[œÝ[˜Ù[ÙˆS]Û‘[[Y[	‰šK˜Ý\œ™[™\ØX›Y
\™]\›ŽÚK˜[š[X][Û”Ý]I‰›ËÚ[U\	‰šK˜[š[X][Û”Ý]KœÙ]XÝ]™JÚ[U\‹OOH”Ý\ŠNØÛÛœÝÏH›Û•\ŠÊOOH‘[™ÈˆŽœŠK[ÖØ×NÙ	‰“œÜÝ™[™\Š

OO™
ËÜÊÊJJ_XÛ\ÜÈU^[™ÈÛžÛ[Ý[

^ØÛÛœÝØÝ\œ™[œßO]\Ë››ÙNÚYŠ\Ê\™]\›ŽØÛÛœÝÙÛØ˜[\\™Ù]œ‹›ÜYØ]N›ßO]\Ë››ÙKœ›ÜÎÝ\Ë[›[Ý[\ÊË
Ë
OOŠ^J\Ë››ÙK”Ý\ŠK
ÜÝXØÙ\ÜÎž_JOO•^J\Ë››ÙKOÈ‘[™ŽˆØ[˜Ù[ŠJKÝ\ÙQÛØ˜[\™Ù]œ‹ÝÜ›ÜYØ][ÛŽ›ÏË\OOHL_J_][›[Ý[

^ß_XÛÛœÝ˜Ï[™]ÈÙXZÓX\ØÏ[™]ÈÙXZÓX\ZOOžØÛÛœÝÏP˜Ë™Ù]
K\™Ù]
NÜÉ‰œÊJ_KZOOžÚK™›Ü‘XXÚ

_NÙ[˜Ý[Ûˆ•
Ü›ÛÝšK‹‹œßJ^ØÛÛœÝZ_ØÝ[Y[ØØËš\ÊŠ_ØËœÙ]
‹ßJNØÛÛœÝÏXØË™Ù]
ŠKÏR”ÓÓ‹œÝš[™ÚYžJÊNÜ™]\›ˆÖØ×_
ÖØ×O[™]È[\œÙXÝ[Û“ØœÙ\™\ŠÜ›ÛÝšK‹‹œßJJKÖØ×_Y[˜Ý[ÛˆÕ
KËŠ^ØÛÛœÝÏV•
ÊNÜ™]\›ˆ˜ËœÙ]
KŠKË›ØœÙ\™JJK

OOžÐ˜Ë™[]JJKË[›ØœÙ\™JJ__XÛÛœÝU^ÜÛÛYNŒ[Œ_NØÛ\ÜÈ•^[™ÈÛžØÛÛœÝXÝÜŠ
^ÜÝ\\Š‹‹˜\™Ý[Y[ÊK\Ëš\Ñ[\™YšY]ÏHLK\Ëš\Ò[•šY]ÏHL_\Ý\ØœÙ\™\Š
^Ý\ËœÝÜØœÙ\™\ËŠ
NØÛÛœÝÝšY]ÜÜœÏ^ß_O]\Ë››ÙK™Ù]›ÜÊ
KÜ›ÛÝœ‹X\™Ú[Ž›Ë[[Ý[˜ÏHœÛÛYH‹Û˜ÙN™O\Ë^Ü›ÛÝœÜ‹˜Ý\œ™[›ÚY›ÛÝX\™Ú[Ž›Ë™\ÚÛ\[ÙˆÏOH›[X™\ˆØÎ”UØ×_KO^OžØÛÛœÝÚ\Ò[\œÙXÝ[™ÎœO^ÚYŠ\Ëš\Ò[•šY]ÏOO\
\Ëš\Ò[•šY]Ï\	‰ˆ\	‰\Ëš\Ñ[\™YšY]ÊJ\™]\›ŽÜ	‰Š\Ëš\Ñ[\™YšY]ÏHL
K\Ë››ÙK˜[š[X][Û”Ý]I‰\Ë››ÙK˜[š[X][Û”Ý]KœÙ]XÝ]™JÚ[R[•šY]È‹
NØÛÛœÝÛÛ•šY]ÜÜ[\Ž‹Û•šY]ÜÜX]™N˜ŸO]\Ë››ÙK™Ù]›ÜÊ
K\ÝŽ˜ŽÕ	‰•

_NÝ\ËœÝÜØœÙ\™\RÕ
\Ë››ÙK˜Ý\œ™[J_[[Ý[

^Ý\ËœÝ\ØœÙ\™\Š
_]\]J
^ÚYŠ\[Ùˆ[\œÙXÝ[Û“ØœÙ\™\ˆHŠ\™]\›ŽØÛÛœÝÜ›ÜÎœË™]”›ÜÎœŸO]\Ë››ÙNÖÈ˜[[Ý[‹›X\™Ú[ˆ‹œ›ÛÝ—KœÛÛYJ•
ËŠJI‰\ËœÝ\ØœÙ\™\Š
_][›[Ý[

^Ý\ËœÝÜØœÙ\™\ËŠ
K\Ëš\Ñ[\™YšY]ÏHLK\Ëš\Ò[•šY]ÏHL__Y[˜Ý[Ûˆ•
ÝšY]ÜÜšO^ß_KÝšY]ÜÜœÏ^ß_O^ßJ^Ü™]\›ˆOšVÜ—HOO\ÖÜ—_XÛÛœÝÕ^Ú[•šY]ÎžÑ™X]\™N‘•K\žÑ™X]\™NœUK›ØÝ\ÎžÑ™X]\™N–UKÝ™\ŽžÑ™X]\™NšÕ_K	^Û^[Ý]žÔ›Ú™XÝ[Û“›ÙNLYX\Ý\™S^[Ý]•_KU^Ë‹‹•‹‹•Õ‹‹’‹‹‰KœYÕ
U
NØÛÛœÝOZOOšKœ™\XÙJÊØK^ŒNWJJÐKV—JKÙË‰KIˆŠKÓÝÙ\Ø\ÙJ
KPOZOOšKœ™\XÙJ×ŠÐKV—J_×ËW×JÊÊKÙË
Ë‹ÊOO›ÏÛËÕ\\Ø\ÙJ
Nœ‹ÓÝÙ\Ø\ÙJ
JKžOZOOžØÛÛœÝÏYPJJNÜ™]\›ˆË˜Ú\]

KÕ\\Ø\ÙJ
JÜËœÛXÙJJ_KLJ‹‹šJOOšK™š[\Š
Ë‹ÊOOˆH\É‰œËš[J
HOOHˆ‰‰›Ëš[™^ÙŠÊOOO\ŠKš›Ú[ŠˆŠKš[J
KOZOOžÙ›ÜŠÛÛœÝÈ[ˆJZYŠËœÝ\ÕÚ]
˜\šXKHŠ_ÏOOHœ›ÛHŸÏOOH]HŠ\™]\›ˆLNÝ˜\ˆPO^Þ[œÎˆš‹ËÝÝÝËÌË›Ü™ËÌŒÜÝ™È‹ÚYŒZYÚŒšY]Ð›ÞˆŒ‹š[ˆ››Û™H‹Ý›ÚÙNˆ˜Ý\œ™[ÛÛÜˆ‹Ý›ÚÙUÚYŒ‹Ý›ÚÙS[™XØ\ˆœ›Ý[™‹Ý›ÚÙS[™Z›Ú[Žˆœ›Ý[™ŸNØÛÛœÝPORË™›ÜØ\™™YŠ
ØÛÛÜŽšOH˜Ý\œ™[ÛÛÜˆ‹Ú^™NœÏLÝ›ÚÙUÚYœL‹XœÛÛ]TÝ›ÚÙUÚY›ËÛ\ÜÓ˜[YN˜ÏHˆ‹Ú[™[Ž™XÛÛ“›ÙNš‹‹ž_K
OO’Ë˜Ü™X]Q[[Y[
œÝ™È‹Ü™YŽž‹‹šPKÚYœËZYÚœËÝ›ÚÙNšKÝ›ÚÙUÚY›ÏÓ[X™\ŠŠJŒÓ[X™\ŠÊNœ‹Û\ÜÓ˜[YNL
›XÚYH‹ÊK‹‹ˆY	‰ˆ[JJI‰žÈ˜\šXKZY[ˆŽˆYHŸK‹‹ž_KË‹‹š›X\

Ü—JOO’Ë˜Ü™X]Q[[Y[
ŠJK‹‹\œ˜^Kš\Ð\œ˜^J
OÙ–ÙWJJNØÛÛœÝJKÊOOžØÛÛœÝRË™›ÜØ\™™YŠ
ØÛ\ÜÓ˜[YN›Ë‹‹˜ßK
OO’Ë˜Ü™X]Q[[Y[
PKÜ™YŽ™XÛÛ“›ÙNœËÛ\ÜÓ˜[YNL
XÚYKIÝJžJJJ_XXÚYKIÚ_XÊK‹‹˜ßJJNÜ™]\›ˆ‹™\Ü^S˜[YOUžJJKŸNØÛÛœÝÐOVÖÈœ]‹Ùˆ“MÈÚLŒL‹Ù^NˆŒ]]›ŽHŸWKÈœ]‹Ùˆ“MÈMÈMÈÈ‹Ù^NˆŒ]šÚ^˜HŸWWKOQŠ˜\œ›ÝË]\\šYÚ‹ÐJNØÛÛœÝOVÖÈœ]‹Ùˆ›NHN‹M‹M‹Mˆ‹Ù^Nˆ›]ÜHŸWWKÐOQŠ˜Ú]œ›Û‹\šYÚ‹JNØÛÛœÝPOVÖÈœ]‹Ùˆ“MHXLˆˆHËŒLKÌŽLKŽNMÈ‹ŽNNLˆˆHŒÈËNLLˆÐLˆˆHHN^ˆ‹Ù^NˆŒLZÙŒHŸWWKÐOQŠœ^H‹PJNØÛÛœÝOVÖÈœ]‹Ùˆ›LNMM‹Ù^NˆŒLLˆŸWKÈœ]‹Ùˆ›LNˆM‹Ù^NˆœXÜYŸWKÈœ]‹Ùˆ“LˆNKŽMÌØMËŒËLKÛKMN˜MHËŒËLKÒŒˆ‹Ù^NˆŒXZ[ÚŸWKÈœ]‹Ùˆ“LˆšKŽMÌ˜MHËˆ‹Œˆ‹Ù^NˆšÛMMÝžŸWKÈœ]‹Ùˆ“LŒˆNM‹ŒXMKLËŒËLKŽKŒÍNKKH‹Ù^Nˆ›ÜÌNHŸWWKOQŠœÚY™›H‹JKO^ÙÜNˆˆÙŒY‹ÜTÎˆˆÙ˜™MH‹ÜSˆˆÙYXMˆ‹ÜNˆˆÌØMØ‹ÜTÎˆˆÙLÙM™È‹™]ˆˆÌØ˜H‹™]ÎˆˆÙYYŽ‹NˆˆÌÙLˆ‹ŽˆˆØŒØH‹”ÎˆˆÙ™LY‹ÝÎˆˆÌLÎ™ˆ‹ÝÔÎˆˆÙYŒN‹Ý˜ÎˆˆÎMÙÌˆ‹Ý˜ÔÎˆˆÙXÙNH‹ÝˆˆÙŒ‹[šÎˆˆÌMŒŒ˜È‹]]ˆˆÍYÌˆ‹[™NˆˆÙYØÍH‹\\ŽˆˆÙ˜™˜Yˆ‹˜XÚÎˆˆÙXÙNHŸKžOHšÎ‹ËÙØÜË›™\œØË™ÛÝ‹ÜÞ\Ý[\ËÜ\›]]\‹Ø\˜Ú]XÝ\™KÈŽÛ]Y[[ØÛÛœÝØÏ[™]ÈÙ]ŒJ
OO—ØË™›Ü‘XXÚ
OOšJ
JNÙ[˜Ý[ÛˆJKËŠ^ÞY^ØÛÛ[šKœËNœŸKŒ

_Y[˜Ý[ÛˆPJ
^ÞY[[Œ

_Y[˜Ý[ÛˆJJ^Ü™]\›žÛÛ“[Ý\ÙS[Ý™NœÏO™JKË˜ÛY[Ë˜ÛY[JKÛ“[Ý\ÙSX]™N›P__Y[˜Ý[ÛˆJ
^ØÛÛœÝORË\ÙTÞ[˜Ñ^\›˜[ÝÜ™JOŠØË˜Y
ŠK

OO—ØË™[]JŠJK

OOžYŠNÚYŠZJ\™]\›ˆ[ØÛÛœÝÏSX]›Z[ŠKž
ÌMÚ[™ÝËš[›™\•ÚYLŽL
NÜ™]\›ˆ‹šœÞ
™]ˆ‹ØÛ\ÜÓ˜[YNˆœÚ[\‹Y]™[Ë[›Û™Hš^Y‹MLX^]ËVÌÌH›Ý[™YVÌÜH›Ü™\ˆ›Ü™\‹\ÚYX˜\‹X›Ü™\ˆ™Ë\ÜÝ™\ˆL‹HKLKH^VÌLK\HXY[™Ë\ÛYÈ^\ÜÝ™\‹Y›Ü™YÜ›Ý[™ÚYÝË[È‹Ý[NžÛYœËÜšKžJÌMKÚ[™[ŽšK˜ÛÛ[J_Y[˜Ý[ÛˆŠØÚ[™[ŽšOH™\š]™YŸJ^Ü™]\›ˆ‹šœÞ
œÜ[ˆ‹ØÛ\ÜÓ˜[YNˆ›[LH[›[™KX›ØÚÈ›Ý[™YVÌœH›Ü™\ˆ›Ü™\‹Y\ÚY›Ü™\‹VÈØŽŒ—HLH[YÛ‹[ZYH›Û[[Û›È^VÎK\H\\˜Ø\ÙH˜XÚÚ[™Ë]ÚY\ˆ^VÈÎMH‹Ú[™[Žš_J_Y[˜Ý[ÛˆJØÚ[™[Žš_J^Ü™]\›ˆ‹šœÞ
œ‹ØÛ\ÜÓ˜[YNˆ›]Lˆ›Ü™\‹[Lˆ›Ü™\‹VÈÙXMH™ËVÈÙ˜™ŒÙ—HL‹HKLKH^VÌLK\HXY[™Ë\ÛYÈ^VÈÍ˜ŒH‹Ú[™[Žš_J_Y[˜Ý[ÛˆØJØÎšK™ÎœËÚ[™[ŽœŸJ^Ü™]\›ˆ‹šœÞ
œÜ[ˆ‹ØÛ\ÜÓ˜[YNˆš[›[™KX›ØÚÈ›Ý[™YVÌœHLKHKVÌ\H›Û[[Û›È^VÌL\H›Û\Ù[ZX›Û‹Ý[NžØÛÛÜŽšK˜XÚÙÜ›Ý[™œßKÚ[™[ŽœŸJ_Y[˜Ý[Ûˆ\ÊÝ˜[YNšKÜ[ÛœÎœËÛÚ[™ÙNœ‹Y›ßJ^Ü™]\›ˆ‹šœÞ
™]ˆ‹ØÛ\ÜÓ˜[YNˆš[›[™KY›^›Ý[™YVÌÜH›Ü™\ˆ›Ü™\‹Z[œ]™ËXØ\™LH‹Ú[™[ŽœË›X\
ÏOžØÛÛœÝXËOOZNÜ™]\›ˆ‹šœÞÊ˜]Ûˆ‹È™]K]\ÝYŽ˜]Û‹IÛßKIØËŸXÛÛXÚÎŠ
OOœŠËŠKÛ\ÜÓ˜[YN˜›^][\ËXÙ[\ˆØ\LKH›Ý[™YVÌœHL‹HKLH^VÌLœH›Û[YY][H˜[œÚ][Û‹XÛÛÜœÈ	ÙÈ˜™Ë\š[X\žH^\š[X\žKY›Ü™YÜ›Ý[™Žˆ^[]]YY›Ü™YÜ›Ý[™Ý™\Ž^Y›Ü™YÜ›Ý[™ŸXÚ[™[Ž–ØË˜ÛÛÜ‰‰™‹šœÞ
œÜ[ˆ‹ØÛ\ÜÓ˜[YNˆšLˆËLˆ›Ý[™YVÌ\H‹Ý[NžØ˜XÚÙÜ›Ý[™˜Ë˜ÛÛÜŸ_JKË›X™[_KËŠ_J_J_Y[˜Ý[ÛˆYJØÚ[™[ŽšKÚXÚÙ\ŽœßJ^Ü™]\›ˆ‹šœÞÊ™]ˆ‹ØÛ\ÜÓ˜[YNˆ›X‹LKH‹Ú[™[Ž–ÜÉ‰™‹šœÞ
™]ˆ‹ØÛ\ÜÓ˜[YNˆ™›Û[[Û›È^VÌLH\\˜Ø\ÙH˜XÚÚ[™ËVÌŒM[WH^[]]YY›Ü™YÜ›Ý[™‹Ú[™[ŽœßJK‹šœÞ
šˆ‹ØÛ\ÜÓ˜[YNˆ™›ÛXÛÛ™^VÌM\H›Û\Ù[ZX›ÛXY[™Ë]YÚ‹Ú[™[Žš_JW_J_Y[˜Ý[ÛˆŠØÚ[™[Žš_J^Ü™]\›ˆ‹šœÞ
šÈ‹ØÛ\ÜÓ˜[YNˆ›X‹LH]LÈ›Û[[Û›È^VÌL\H›Û\Ù[ZX›Û\\˜Ø\ÙH˜XÚÚ[™ËVÌŒL™[WH^[]]YY›Ü™YÜ›Ý[™‹Ú[™[Žš_J_Y[˜Ý[ÛˆÞJØÚ[™[ŽšKÛ\ÜÓ˜[YNœÏHˆŸJ^Ü™]\›ˆ‹šœÞ
™]ˆ‹ØÛ\ÜÓ˜[YN˜›Ý[™YVÍH›Ü™\ˆ›Ü™\‹XØ\™X›Ü™\ˆ™ËXØ\™	ÜßXÚ[™[Žš_J_Y[˜Ý[ÛˆœÊÛXZ[ŽšKÚYNœßJ^Ü™]\›ˆ‹šœÞÊ™]ˆ‹ØÛ\ÜÓ˜[YNˆ™ÜšYØ\LÈÎ™ÜšYXÛÛËVÛZ[›X^
KYœŠWÛZ[›X^
ŽYœŠWH‹Ú[™[Ž–Ù‹šœÞ
ÞKØÛ\ÜÓ˜[YNˆ›Z[‹]ËLLÈ‹Ú[™[Žš_JK‹šœÞ
ÞKØÛ\ÜÓ˜[YNˆ›Z[‹]ËLLÈ‹Ú[™[ŽœßJW_J_XÛÛœÝPOVÞÝ]NˆYÙÜ™YØ]HXZÈ”‹[š]ˆ”ˆ‹X^ÍK˜\œÎ–ÞÛˆ‘ÔH\][Ûˆ0­ÈLLÈ‹ŽŽKKÎ‘K™ÜKˆ•[œÛÜ‹XÛÜ™H”ˆMˆŸKÛˆ‘ÔH\][Ûˆ0­ÈTPÈÔ\È‹ŽKÎ‘K™ÜSKÛˆÔH\][Ûˆ‹ŽŒMKÎ‘K˜Ü_W_KÝ]NˆYÙÜ™YØ]HY[[ÜžH‹[š]ˆ•ˆ‹X^ŒMŒ˜\œÎ–ÞÛˆ‘ÔH\][Ûˆ0­È“H‹ŽŒÌŽÎ‘K™Ü_KÛˆ‘ÔH\][Ûˆ0­È‹ŽÎ‘K™ÜSKÛˆÔH\][Ûˆ0­È‹ŽŒMLÍ‹Î‘K˜Ü_W_WNÙ[˜Ý[ÛˆÐJ
^Û]OMŽØÛÛœÝÏMÜ™]\›ˆ‹šœÞ
œËÛXZ[Ž™‹šœÞÊ‹‘œ˜YÛY[ØÚ[™[Ž–Ù‹šœÞ
YKÚÚXÚÙ\ŽˆŒHÈÝ™\šY]È‹Ú[™[Žˆ”\][ÛœÈ[™Ú\™HHÛÛ\]HÚ]ÈŸJK‹šœÞ
œ‹ØÛ\ÜÓ˜[YNˆ^[]]YY›Ü™YÜ›Ý[™‹Ú[™[Žˆ’Ý™\ˆH˜\ˆ›Üˆ^XÝšYÝ\™\ËˆHÔH\][ÛˆÛÛšX]\È[ÜÝÙˆH”XZËÚ[HHÔH\][ÛˆÛÈ[ÜÝÙˆHYÙÜ™YØ]HY[[ÜžKˆŸJK‹šœÞÊœÝ™È‹ÝšY]Ð›ÞˆŒŽL‹Û\ÜÓ˜[YNˆ›]LˆËY[‹Ú[™[Ž–ÞPK›X\

‹ÊOOžØÛÛœÝÏZKY‹šœÞÊ™È‹ØÚ[™[Ž–Ù‹šœÞÊ^‹ÞŒN˜ÊÌL‹›ÛÚ^™NŒL‹K›ÛÙZYÚŒš[‘Kš[šËÚ[™[Ž–Ü‹]Kˆ‹‹šœÞÊÜ[ˆ‹Ùš[‘K›]]›ÛÙZYÚÚ[™[Ž–ÈŠ‹‹[š]OOH”ˆÈ”“ÔÈŽˆ•ˆ‹ŠH—_JW_JKÌŒKKÍKWK›X\
O™‹šœÞÊ™È‹ØÚ[™[Ž–Ù‹šœÞ
›[™H‹ÞNŒNL
ÜÊšŽŒNL
ÜÊšLN˜ÊÌŒ‹LŽ˜ÊÌŒŠÎÝ›ÚÙN‘K›[™KÝ›ÚÙQ\Ú\œ˜^NˆŒˆÈŸJK‹šœÞ
^‹ÞŒNL
ÜÊšN˜ÊÌŒŠÎ
ÌLK›ÛÚ^™NŽKš[‘K›]]^[˜ÚÜŽˆ›ZYH‹›Û˜[Z[Nˆ’P“H^[Û›È‹Ú[™[Ž“X]œ›Ý[™
‹›X^
š
_JW_K
JK‹˜˜\œË›X\

JOOžØÛÛœÝXÊÌ
ÞJŒŽ\Êš‹Ü‹›X^Ü™]\›ˆ‹šœÞÊ™È‹Ë‹‹œJ‹šœÞÊ‹‘œ˜YÛY[ØÚ[™[Ž–Ù‹šœÞ
˜ˆ‹ØÚ[™[Žš›JK‹šœÞ
˜œˆ‹ßJK‹ˆ‹‹[š]ž	‰™‹šœÞÊ‹‘œ˜YÛY[ØÚ[™[Ž–Ù‹šœÞ
˜œˆ‹ßJKž_JW_JJKÛ\ÜÓ˜[YNˆš]‹Ú[™[Ž–Ù‹šœÞ
^‹ÞŒNž
ÌLË›ÛÚ^™NŒLKKš[‘K›]]Ú[™[Žš›JK‹šœÞ
œ™XÝ‹ÞŒNLNžÚYœËZYÚŒNš[‘K˜XÚËžŒ_JK‹šœÞ
œ™XÝ‹ÞŒNLNžÚYœZYÚŒNš[š˜ËžŒKÝ[NžÝ˜[œÙ›Ü›P›Þˆ™š[X›Þ‹˜[œÙ›Ü›SÜšYÚ[Žˆ›Y‹[š[X][ÛŽ˜Ü›ÝÈŽ\ÈÝXšXËX™^šY\ŠŒ‹ËŒ‹JH	ËŒJÊÊŒÊÞJJ‹Œß\È›Ý_JK‹šœÞ
^‹ÞŒNMŠÜNž
ÌLË›ÛÚ^™NŒLKK›ÛÙZYÚŒš[‘Kš[šË›Û˜[Z[Nˆ’P“H^[Û›È‹Ú[™[Žš‹ÓØØ[TÝš[™Ê
_JW_K›
_JW_K‹]JNÜ™]\›ˆJÏLLÎJK‹šœÞ
œÝ[H‹ØÚ[™[ŽˆÙ^Yœ˜[Y\ÈÜ›ÝÞÙœ›Û^Ý˜[œÙ›Ü›NœØØ[V

_]ÞÝ˜[œÙ›Ü›NœØØ[V
J__HŸJW_JK‹šœÞ
™]ˆ‹ØÛ\ÜÓ˜[YNˆ›]LH›^›^]Ü˜\Ø\LÈ^VÌLK\H^[]]YY›Ü™YÜ›Ý[™‹Ú[™[Ž–ÖÑK™ÜK‘Ô\È[ˆÔH›Ù\È—KÑK™ÜSÔ\È[ˆÔH›Ù\È—KÑK˜ÜKÔK[Û›H\][Ûˆ—WK›X\

Ü‹×JOO™‹šœÞÊœÜ[ˆ‹ØÛ\ÜÓ˜[YNˆ™›^][\ËXÙ[\ˆØ\LKH‹Ú[™[Ž–Ù‹šœÞ
œÜ[ˆ‹ØÛ\ÜÓ˜[YNˆšL‹HËLËH‹Ý[NžØ˜XÚÙÜ›Ý[™œŸ_JK×_KÊJ_JW_JKÚYN™‹šœÞÊ‹‘œ˜YÛY[ØÚ[™[Ž–Ù‹šœÞ
YKÚÚXÚÙ\ŽˆœÜXÜÈ‹Ú[™[Žˆ”Þ\Ý[HÜXÚYšXØ][ÛœÈŸJK‹šœÞÊX›H‹ØÛ\ÜÓ˜[YNˆœÜXÈ‹Ú[™[Ž–Ù‹šœÞ
XY‹ØÚ[™[Ž™‹šœÞÊˆ‹ØÚ[™[Ž–Ù‹šœÞ
‹ØÚ[™[Žˆ”\][ÛˆŸJK‹šœÞ
‹ØÚ[™[Žˆ“›Ù\ÈŸJK‹šœÞ
‹ØÚ[™[Žˆ”\ˆ›ÙHŸJK‹šœÞ
‹ØÚ[™[Žˆ“’PÜÈŸJW_J_JK‹šœÞÊ›ÙH‹ØÚ[™[Ž–Ù‹šœÞÊˆ‹ØÚ[™[Ž–Ù‹šœÞ
‹ØÚ[™[Ž™‹šœÞ
ØKØÎ‘K™ÜK™Î‘K™ÜTËÚ[™[Žˆ‘ÔHŸJ_JK‹šœÞ
‹ØÛ\ÜÓ˜[YNˆ›[H‹Ú[™[ŽˆŒKLÍˆŸJK‹šœÞ
‹ØÚ[™[ŽˆŒpåÈTPÈÍÍŒÈ
È0åÈLLÐˆŸJK‹šœÞ
‹ØÛ\ÜÓ˜[YNˆ›[H‹Ú[™[ŽˆŸJW_JK‹šœÞÊˆ‹ØÚ[™[Ž–Ù‹šœÞ
‹ØÚ[™[Ž™‹šœÞ
ØKØÎ‘K™ÜK™Î‘K™ÜTËÚ[™[Žˆ‘ÔHŸJ_JK‹šœÞ
‹ØÛ\ÜÓ˜[YNˆ›[H‹Ú[™[ŽˆŒMˆŸJK‹šœÞ
‹ØÚ[™[ŽˆŒpåÈTPÈÍÍŒÈ
È0åÈLLÐˆŸJK‹šœÞ
‹ØÛ\ÜÓ˜[YNˆ›[H‹Ú[™[ŽˆŸJW_JK‹šœÞÊˆ‹ØÚ[™[Ž–Ù‹šœÞ
‹ØÚ[™[Ž™‹šœÞ
ØKØÎ‘K˜ÜK™Î‘K˜ÜTËÚ[™[ŽˆÔHŸJ_JK‹šœÞ
‹ØÛ\ÜÓ˜[YNˆ›[H‹Ú[™[ŽˆŒËÌˆŸJK‹šœÞ
‹ØÚ[™[ŽˆŒ°åÈTPÈÍÍŒÈŸJK‹šœÞ
‹ØÛ\ÜÓ˜[YNˆ›[H‹Ú[™[ŽˆŒHŸJW_JK‹šœÞÊˆ‹ØÚ[™[Ž–Ù‹šœÞ
‹ØÚ[™[Žˆ“ÙÚ[ˆŸJK‹šœÞ
‹ØÛ\ÜÓ˜[YNˆ›[H‹Ú[™[ŽˆŸJK‹šœÞ
‹ØÚ[™[ŽˆŒ°åÈTPÈÍÌLÈ
ÈpåÈLLÐˆŸJK‹šœÞ
‹ØÚ[™[Žˆ‹HŸJW_JW_JW_JK‹šœÞ
‹ØÚ[™[Žˆ”™XY[™ÈH\˜Ú]XÝ\™HÜYÝÛˆŸJK‹šœÞ
X›H‹ØÛ\ÜÓ˜[YNˆœÜXÈ‹Ú[™[Ž™‹šœÞÊ›ÙH‹ØÚ[™[Ž–Ù‹šœÞÊˆ‹ØÚ[™[Ž–Ù‹šœÞ
‹ØÚ[™[ŽˆØXš[™]ŸJK‹šœÞ
‹ØÚ[™[ŽˆŽÚ\ÜÚ\ÈŸJW_JK‹šœÞÊˆ‹ØÚ[™[Ž–Ù‹šœÞ
‹ØÚ[™[ŽˆÚ\ÜÚ\ÈŸJK‹šœÞ
‹ØÚ[™[ŽˆŽÛÛ\]H›Y\È
œ›Û
H
ÈÝÚ]Ú›Y\È
™X\ŠNˆÔHÈˆÔHŸJW_JK‹šœÞÊˆ‹ØÚ[™[Ž–Ù‹šœÞ
‹ØÚ[™[Žˆ›YHŸJK‹šœÞ
‹ØÚ[™[ŽˆŒˆÔH›Ù\ÈÜˆÔH›Ù\ÈŸJW_JK‹šœÞÊˆ‹ØÚ[™[Ž–Ù‹šœÞ
‹ØÚ[™[Žˆ“™]ÛÜšÈÜ›Ý\ŸJK‹šœÞ
‹ØÚ[™[ŽˆŒMˆÝÚ]Ú\Ë[]ËX[ÛÜ\ˆŸJW_JK‹šœÞÊˆ‹ØÚ[™[Ž–Ù‹šœÞ
‹ØÚ[™[Žˆ‘Ü›Ý\ÈŸJK‹šœÞ
‹ØÚ[™[ŽˆÛÛ›™XÝYžHÜXØ[ÛØ˜[[šÜÈŸJW_JK‹šœÞÊˆ‹ØÚ[™[Ž–Ù‹šœÞ
‹ØÚ[™[ŽˆLLÔ\ÈŸJK‹šœÞÊ‹ØÛ\ÜÓ˜[YNˆ›[H‹Ú[™[Ž–ÈËMŽ‹‹šœÞ
‹ØÚ[™[Žˆ™\š]™YˆKÎLˆ0åÈŸJW_JW_JW_J_JK‹šœÞ
KØÚ[™[Ž˜˜[Y\ÈÛÛYHœ›ÛH‘T”ÐÉÜÈYÙKˆšYÝ\™\ÈX\šÙY™\š]™Yˆ\™HÚ[\H\š]Y]XÈœ›ÛHÜÙH˜[Y\Ë›ÝÙ\\˜][HX›\ÚY‘T”ÐÈ[X™\œË˜JW_J_J_XÛÛœÝOZOOšOOOH™ÜHÞØÛÛ‘K™ÜKÛÙ‘K™ÜTË˜[YNˆ‘ÔH‹ÝÎœŽŒ‹šXÎØXœÎŒMÜœŒŸNžØÛÛ‘K˜ÜKÛÙ‘K˜ÜTË˜[YNˆÔK[Û›H‹ÝÎŒ‹œŽšXÎŒKØXœÎŒL‹ÜœŒ_NÙ[˜Ý[ÛˆJÛÜ[“›ÙNš_J^ØÛÛœÝÜË—ORË\ÙTÝ]J™ÜHŠKÛË×ORË\ÙTÝ]JœÞ\Ý[HŠKÙORË\ÙTÝ]J
KÞKORË\ÙTÝ]J
KSJÊKVÈœÞ\Ý[H‹˜ØXš[™]‹˜Ú\ÜÚ\È‹˜›YH—K^ÜÞ\Ý[Nˆ”Þ\Ý[H‹ØXš[™]˜	Ü›˜[Y_HØXš[™]Ú\ÜÚ\Î˜Ú\ÜÚ\È	Ù
Ì_X›YN˜›YH	ÞJÌ_XK]‹š[™^ÙŠÊNÛ]O[[Ï[[HˆŽÚYŠÏOOHœÞ\Ý[H‰‰ŠHÛÛ\]HØXš[™]È
\š]™YÛÝ[›ÝH\ÚXØ[›ÛÜˆ^[Ý]
H‹OVË‹‹\œ˜^JM
K™š[
™ÜHŠK‹‹\œ˜^JLŠK™š[
˜ÜHŠWK›X\

ËJOOžØÛÛœÝÏSJÊKÏ\ILLËSX]™›ÛÜŠKÌLÊKN
ÚÊ]LM
ÖŠŒMÌÜ™]\›ˆ‹šœÞÊ™È‹ØÛ\ÜÓ˜[YNˆš]‹™]K]\ÝYŽ˜ØXš[™]IÜ_XÛÛXÚÎŠ
OOžÜŠÊKÊ˜ØXš[™]Š_K‹‹œJ	×Ë›˜[Y_HØXš[™]	ÑÏOOH™ÜHÜJÌNœKLLßNˆÛXÚÈÈÜ[˜
KÚ[™[Ž–Ù‹šœÞ
œ™XÝ‹Þ›N˜]ÚYZYÚŒMžŒ‹š[—ËœÛÙÝ›ÚÙN—Ë˜ÛÛÝ›ÚÙUÚYŒK_JK\œ˜^K™œ›ÛJÛ[™ÝŽK
K
OO™‹šœÞ
œ™XÝ‹Þ›
ÍN˜]
ÍŠÛ
ŒM‹ŽÚYŒÌ‹ZYÚŒLËš[—Ë˜ÛÛÜXÚ]N‹ŒÍ_K
JK‹šœÞ
^‹Þ›
ÌŒN˜]
ÌMM‹›ÛÚ^™NŒL^[˜ÚÜŽˆ›ZYH‹š[—Ë˜ÛÛ›Û˜[Z[Nˆ’P“H^[Û›È‹Ú[™[Ž‘ËÕ\\Ø\ÙJ
_JW_KJ_JKÏY‹šœÞÊ‹‘œ˜YÛY[ØÚ[™[Ž–Ù‹šœÞ
YKÚÚXÚÙ\Žˆ›]™[‹Ú[™[Žˆ”Þ\Ý[HŸJK‹šœÞ
œ‹ØÚ[™[Žˆ”\›]]\ˆ\ÈH]\›ÙÙ[™[Ý\ÈHÜ˜^HVÞ\Ý[HÚ]KÎLˆÔH›Ù\È[™ËÌˆÔK[Û›H›Ù\ËˆŸJK‹šœÞÊX›H‹ØÛ\ÜÓ˜[YNˆœÜXÈ‹Ú[™[Ž–Ù‹šœÞ
XY‹ØÚ[™[Ž™‹šœÞÊˆ‹ØÚ[™[Ž–Ù‹šœÞ
‹ßJK‹šœÞ
‹ØÚ[™[Žˆ‘ÔHŸJK‹šœÞ
‹ØÚ[™[ŽˆÔK[Û›HŸJW_J_JK‹šœÞÊ›ÙH‹ØÚ[™[Ž–Ù‹šœÞÊˆ‹ØÚ[™[Ž–Ù‹šœÞ
‹ØÚ[™[Žˆ“›Ù\È\ˆØXš[™]ŸJK‹šœÞ
‹ØÛ\ÜÓ˜[YNˆ›[H‹Ú[™[ŽˆŽ0åÈ0åÈˆHLŽŸJK‹šœÞ
‹ØÛ\ÜÓ˜[YNˆ›[H‹Ú[™[ŽˆŽ0åÈ0åÈHMˆŸJW_JK‹šœÞÊˆ‹ØÚ[™[Ž–Ù‹šœÞÊ‹ØÚ[™[Ž–ÈØXš[™]È‹‹šœÞ
‹ßJW_JK‹šœÞ
‹ØÛ\ÜÓ˜[YNˆ›[H‹Ú[™[ŽˆŒMŸJK‹šœÞ
‹ØÛ\ÜÓ˜[YNˆ›[H‹Ú[™[ŽˆŒLˆŸJW_JK‹šœÞÊˆ‹ØÚ[™[Ž–Ù‹šœÞ
‹ØÚ[™[Žˆ”ÝÚ]Ú›Y\ÈÈØXš[™]ŸJK‹šœÞ
‹ØÛ\ÜÓ˜[YNˆ›[H‹Ú[™[ŽˆŒÌˆŸJK‹šœÞ
‹ØÛ\ÜÓ˜[YNˆ›[H‹Ú[™[ŽˆŒMˆŸJW_JK‹šœÞÊˆ‹ØÚ[™[Ž–Ù‹šœÞ
‹ØÚ[™[Žˆ‘˜YÛÛ™›HÜ›Ý\ÈÈØXš[™]ŸJK‹šœÞ
‹ØÛ\ÜÓ˜[YNˆ›[H‹Ú[™[ŽˆŒˆŸJK‹šœÞ
‹ØÛ\ÜÓ˜[YNˆ›[H‹Ú[™[ŽˆŒHŸJW_JW_JW_JK‹šœÞ
KØÚ[™[ŽˆØXš[™]ÛÝ[È\™HØ[Ý[]Yœ›ÛH›ÙHÛÝ[ËˆKÓËÙ\šXÙK[™ÙÚ[ˆ[™œ˜\ÝXÝ\™H\™H›ÝÚÝÛˆ\™KˆŸJW_JJKÏOOH˜ØXš[™]‰‰ŠX	Ü›˜[Y_HØXš[™]ˆÚ\ÜÚ\È
ÛXÚÈÛ™JXOY‹šœÞÊ‹‘œ˜YÛY[ØÚ[™[Ž–Ð\œ˜^K™œ›ÛJÛ[™ÝŽK
‹ÊOOžØÛÛœÝON
ÑÊÎÜ™]\›ˆ‹šœÞÊ™È‹ØÛ\ÜÓ˜[YNˆš]‹™]K]\ÝYŽ˜Ú\ÜÚ\ËIÑßXÛÛXÚÎŠ
OOžÚ
ÊKÊ˜Ú\ÜÚ\ÈŠ_K‹‹œJÚ\ÜÚ\È	ÑÊÌ_NˆÛÛ\]H›Y\È
È	ÜœÝßHÝÚ]Ú›Y\Ø
KÚ[™[Ž–Ù‹šœÞ
œ™XÝ‹ÞŒMLNœKÚYŒÍZYÚŒÎžŒ‹š[œœÛÙÝ›ÚÙNœ˜ÛÛJK\œ˜^K™œ›ÛJÛ[™ÝŽK
ËÊOO™‹šœÞ
œ™XÝ‹ÞŒMN
ÚÊŒÌNœJÍKÚYŒZYÚŒŽš[œ˜ÛÛÜXÚ]N‹MKžŒ_KÊJK\œ˜^K™œ›ÛJÛ[™ÝœœÝßK
ËÊOO™‹šœÞ
œ™XÝ‹ÞJÚÊŠÜœÝÊKNœJÍKÚYŽÜœÝËMZYÚŒŽš[‘K›™]ÜXÚ]N‹ËžŒ_KÊJK‹šœÞÊ^‹ÞŒMNœJÌ›ÛÚ^™NŒLK^[˜ÚÜŽˆ™[™‹š[‘K›]]›Û˜[Z[Nˆ’P“H^[Û›È‹Ú[™[Ž–ÈÒ‹Ýš[™ÊÊÌJKœYÝ\
‹ŒŠW_JW_KÊ_JK‹šœÞ
^‹ÞŒMNNŒÍ›ÛÚ^™NŒLKš[œ˜ÛÛÚ[™[Žˆ˜ÛÛ\]H›Y\È
œ›Û
HŸJK‹šœÞ
^‹ÞKNŒÍ›ÛÚ^™NŒLKš[‘K›™]Ú[™[ŽˆœÝÚ]Ú›Y\È
™X\ŠHŸJW_JKÏY‹šœÞÊ‹‘œ˜YÛY[ØÚ[™[Ž–Ù‹šœÞÊYKÚÚXÚÙ\Žˆ›]™[H‹Ú[™[Ž–Ü›˜[YKˆØXš[™]—_JK‹šœÞ
X›H‹ØÛ\ÜÓ˜[YNˆœÜXÈ‹Ú[™[Ž™‹šœÞÊ›ÙH‹ØÚ[™[Ž–Ù‹šœÞÊˆ‹ØÚ[™[Ž–Ù‹šœÞ
‹ØÚ[™[ŽˆÚ\ÜÚ\ÈŸJK‹šœÞ
‹ØÛ\ÜÓ˜[YNˆ›[H‹Ú[™[ŽˆŽŸJW_JK‹šœÞÊˆ‹ØÚ[™[Ž–Ù‹šœÞ
‹ØÚ[™[ŽˆÛÛ\]H›Y\ÈŸJK‹šœÞ
‹ØÛ\ÜÓ˜[YNˆ›[H‹Ú[™[ŽˆŽ\ˆÚ\ÜÚ\È0­ÈÝ[ŸJW_JK‹šœÞÊˆ‹ØÚ[™[Ž–Ù‹šœÞ
‹ØÚ[™[Žˆ”ÝÚ]Ú›Y\ÈŸJK‹šœÞÊ‹ØÛ\ÜÓ˜[YNˆ›[H‹Ú[™[Ž–ÜœÝËˆ\ˆÚ\ÜÚ\È0­È‹œÝÊŽˆÝ[—_JW_JK‹šœÞÊˆ‹ØÚ[™[Ž–Ù‹šœÞ
‹ØÚ[™[Žˆ“›Ù\ÈŸJK‹šœÞÊ‹ØÛ\ÜÓ˜[YNˆ›[H‹Ú[™[Ž–Ü›œ‹ˆ\ˆ›YH0­È‹
œ›œ‹ˆÝ[—_JW_JK‹šœÞÊˆ‹ØÚ[™[Ž–Ù‹šœÞ
‹ØÚ[™[Žˆ‘˜YÛÛ™›HÜ›Ý\ÈŸJK‹šœÞÊ‹ØÛ\ÜÓ˜[YNˆ›[H‹Ú[™[Ž–Ü™Üœˆ0åÈMˆÝÚ]Ú\È—_JW_JW_J_JK‹šœÞ
œ‹ØÛ\ÜÓ˜[YNˆ›]Lˆ‹Ú[™[ŽœÏOOH™ÜHÈ•HÔHØXš[™]\Ù\ÈÚXÙH\ÈX[žHÝÚ]Ú›Y\È™XØ]\ÙHXXÚÔH›ÙH\È’PÜËˆŽˆ•HÔK[Û›HØXš[™]XÚÜÈ[Ü™H›Ù\È\ˆ›YK]XXÚ›ÙH\ÈHÚ[™ÛH’PËˆŸJW_JJKÏOOH˜Ú\ÜÚ\ÈŠ^ÒXÚ\ÜÚ\È	Ù
Ì_Nˆ›È˜XÚÜ[™NÈ™X\ˆÝÚ]Ú›Y\ÈÜ›ÜÜÈHœ›ÛÛÛ\]H›Y\ØØÛÛœÝP\œ˜^K™œ›ÛJÛ[™ÝŽK
ËJOOŒ
ÜJŠNÕOY‹šœÞÊ‹‘œ˜YÛY[ØÚ[™[Ž–Õ‹›X\

ËJOO™‹šœÞÊ™È‹ØÛ\ÜÓ˜[YNˆš]‹™]K]\ÝYŽ˜›YKIÜ_XÛÛXÚÎŠ
OOžÞ
JKÊ˜›YHŠ_K‹‹œJÛÛ\]H›YH	ÜJÌ_Nˆ	Ü›œŸH	ÜÏOOH™ÜHÈ‘ÔHŽˆÔHŸH›Ù\ËˆÛXÚÈÈÜ[‹˜
KÚ[™[Ž–Ù‹šœÞ
œ™XÝ‹Þ‘ËNŒMÚYLZYÚŒÌžŒ‹š[œœÛÙÝ›ÚÙNœ˜ÛÛÝ›ÚÙUÚYŒK_JK\œ˜^K™œ›ÛJÛ[™Ýœ›œŸK
ËÊOO™‹šœÞ
œ™XÝ‹Þ‘ÊÍ‹NŒ
ÚÊŠŽÜ›œŠKÚYŒÎZYÚŒŽÜ›œ‹NžŒKš[œ˜ÛÛÜXÚ]N‹_KÊJK‹šœÞÊ^‹Þ‘ÊÌKNŒÌÌ‹›ÛÚ^™NŒLK^[˜ÚÜŽˆ›ZYH‹š[‘K›]]›Û˜[Z[Nˆ’P“H^[Û›È‹Ú[™[Ž–Èˆ‹JÌW_JW_KJJK\œ˜^K™œ›ÛJÛ[™ÝœœÝßK
ËJOOžØÛÛœÝÏM
ÜJŠLÜœÝÊJÊœÝÏOOLÍŒ
NÜ™]\›ˆ‹šœÞÊ™È‹Ë‹‹œJÝÚ]Ú›YH	ÜJÌ_Nˆ[šÜÈÈ›Ù\ËH[šÜÈ[œÚYHHÜ›Ý\ˆÜXØ[[šÜÈÈÝ\ˆÜ›Ý\Ø
KÝ[NžÜÚ[\‘]™[Îˆ˜[ŸKÚ[™[Ž–Õ‹›X\
ÏO™‹šœÞ
˜Ú\˜ÛH‹ØÞšÊÌKÞN—ÊÎKŽš[‘Kœ\\‹Ý›ÚÙN‘K›™]Ý›ÚÙUÚYŒK_KÊJK‹šœÞ
œ™XÝ‹ÞN—ËÚYMŒZYÚŒNžŒ‹š[‘K›™]ÜXÚ]N‹ŽJK‹šœÞÊ^‹ÞŒÌŒN—ÊÌLË›ÛÚ^™NŒLK^[˜ÚÜŽˆ›ZYH‹š[ˆˆÙ™™ˆ‹›ÛÙZYÚŒÚ[™[Ž–È”ÝÚ]Ú›YH‹JÌKˆ
™X\ŠH0­ÈÛ[™ÜÚÝ—_JW_KJ_JW_JKÏY‹šœÞÊ‹‘œ˜YÛY[ØÚ[™[Ž–Ù‹šœÞ
YKÚÚXÚÙ\Žˆ›]™[ˆ‹Ú[™[ŽˆÚ\ÜÚ\ÈŸJK‹šœÞ
œ‹ØÚ[™[ŽˆÛÛ\]H›Y\ÈÚ][ˆHœ›ÛÈÝÚ]Ú›Y\ÈÚ]]H™X\‹ÜšY[YXÜ›ÜÜÈ[Kˆ\ÈÜÙÛÛ˜[\œ˜[™Ù[Y[ÛÛ›™XÝÈ›Y\ÈÈÝÚ]Ú\ÈÚ]Ý]HÚ\ÜÚ\È˜XÚÜ[™KˆŸJK‹šœÞ
X›H‹ØÛ\ÜÓ˜[YNˆœÜXÈ‹Ú[™[Ž™‹šœÞÊ›ÙH‹ØÚ[™[Ž–Ù‹šœÞÊˆ‹ØÚ[™[Ž–Ù‹šœÞ
‹ØÚ[™[ŽˆÛÛ\]H›Y\ÈŸJK‹šœÞ
‹ØÛ\ÜÓ˜[YNˆ›[H‹Ú[™[ŽˆŽŸJW_JK‹šœÞÊˆ‹ØÚ[™[Ž–Ù‹šœÞ
‹ØÚ[™[Žˆ”ÝÚ]Ú›Y\ÈŸJK‹šœÞ
‹ØÛ\ÜÓ˜[YNˆ›[H‹Ú[™[ŽœœÝßJW_JK‹šœÞÊˆ‹ØÚ[™[Ž–Ù‹šœÞ
‹ØÚ[™[Žˆ“›Ù\ÈŸJK‹šœÞ
‹ØÛ\ÜÓ˜[YNˆ›[H‹Ú[™[ŽŽ
œ›œŸJW_JK‹šœÞÊˆ‹ØÚ[™[Ž–Ù‹šœÞÊ‹ØÚ[™[Ž–È“’PÈÛÛ›™XÝ[ÛœÈ‹‹šœÞ
‹ßJW_JK‹šœÞÊ‹ØÛ\ÜÓ˜[YNˆ›[H‹Ú[™[Ž–Î
œ›œ‹ˆ0åÈ‹›šXËˆH‹
œ›œŠœ›šX×_JW_JW_J_JK‹šœÞ
KØÚ[™[Žˆ•HXYÜ˜[H™\™\Ù[ÈHØÝ[Y[YÜÙÛÛ˜[›YKÜÝÚ]Ú\œ˜[™Ù[Y[›ÝH^XÝØX›H\ÜÚYÛ›Y[ˆŸJW_J_ZYŠÏOOH˜›YHŠ^ÒXÛÛ\]H›YH	ÞJÌ_Nˆ	Ü›œŸH›Ù\È
ÛXÚÈH›ÙJXØÛÛœÝMLŒÜ›œŽÕOY‹šœÞÊ‹‘œ˜YÛY[ØÚ[™[Ž–Ù‹šœÞ
œ™XÝ‹ÞNŒLÚYMŒZYÚŒÌÌžš[œœÛÙÝ›ÚÙNœ˜ÛÛÝ›ÚÙUÚYŒŸJK\œ˜^K™œ›ÛJÛ[™Ýœ›œŸK
ËJOOžØÛÛœÝÏMŒ
ÜJ•‹ÏU‹LŒÜ™]\›ˆ‹šœÞÊ™È‹ØÛ\ÜÓ˜[YNˆš]‹™]K]\ÝYŽ˜›ÙKIÜ_XÛÛXÚÎŠ
OOšJÊK‹‹œJ“Ü[ˆH›ÙHXYÜ˜[HŠKÚ[™[Ž–Ù‹šœÞ
œ™XÝ‹Þ—ËNŒÌÚYšËZYÚŒŽLžŒËš[‘Kœ\\‹Ý›ÚÙNœ˜ÛÛÝ›ÚÙUÚYŒK_JK‹šœÞÊ^‹Þ—ÊÚËÌ‹NL‹›ÛÚ^™NŒL‹K›ÛÙZYÚŒ^[˜ÚÜŽˆ›ZYH‹š[œ˜ÛÛÚ[™[Ž–È“›ÙH‹JÌW_JKÏOOH™ÜHÙ‹šœÞÊ‹‘œ˜YÛY[ØÚ[™[Ž–Ù‹šœÞ
œ™XÝ‹Þ—ÊÌŒN‹ÚYšËMZYÚžŒ‹š[‘K˜ÜTËÝ›ÚÙN‘K˜Ü_JK‹šœÞ
^‹Þ—ÊÚËÌ‹NŽLK›ÛÚ^™NŒLK^[˜ÚÜŽˆ›ZYH‹š[‘Kš[šËÚ[™[ŽˆŒpåÈTPÈÍÍŒÈŸJKÌK‹×K›X\
OžØÛÛœÝJËM
KÌ‹M]WÊÌŒ
Ö‰LŠŠ
Î
KOLLŒ
ÓX]™›ÛÜŠ‹ÌŠJLÜ™]\›ˆ‹šœÞÊ™È‹ØÚ[™[Ž–Ù‹šœÞ
œ™XÝ‹Þ˜]N”KÚY›ZYÚ‹žŒ‹š[‘K™ÜTËÝ›ÚÙN‘K™Ü_JK‹šœÞ
^‹Þ˜]
ÛÌ‹N”JÌK›ÛÚ^™NŒLK^[˜ÚÜŽˆ›ZYH‹š[‘Kš[šËÚ[™[ŽˆLLŸJW_KŠ_JKÌK‹×K›X\
O™‹šœÞ
œ™XÝ‹Þ—ÊÌŒ
ÖŠŠ
ËM
KÍ
KNŒŒÌ‹ÚYŠËM
KÍMKZYÚŒŒ‹žŒKš[‘K›™]ËÝ›ÚÙN‘K›™]KŠJK‹šœÞ
^‹Þ—ÊÚËÌ‹NŒÍ›ÛÚ^™NŒLK^[˜ÚÜŽˆ›ZYH‹š[‘K›™]Ú[™[Žˆ0åÈÛ[™ÜÚÝ’PÈŸJW_JN™‹šœÞÊ‹‘œ˜YÛY[ØÚ[™[Ž–ÖÌWK›X\
O™‹šœÞÊ™È‹ØÚ[™[Ž–Ù‹šœÞ
œ™XÝ‹Þ—ÊÌLNŠÖŠÌÚYšËLŒZYÚNžŒ‹š[‘K˜ÜTËÝ›ÚÙN‘K˜Ü_JK‹šœÞ
^‹Þ—ÊÚËÌ‹NŽNJÖŠÌ›ÛÚ^™NŒL^[˜ÚÜŽˆ›ZYH‹š[‘Kš[šËÚ[™[Žˆ‘TPÈÍÍŒÈŸJW_KŠJK‹šœÞ
œ™XÝ‹Þ—ÊÌM‹NŒŒÌ‹ÚYšËLÌ‹ZYÚŒŒ‹žŒKš[‘K›™]ËÝ›ÚÙN‘K›™]JK‹šœÞ
^‹Þ—ÊÚËÌ‹NŒÍ›ÛÚ^™NŒLK^[˜ÚÜŽˆ›ZYH‹š[‘K›™]Ú[™[ŽˆŒpåÈ’PÈŸJW_JW_KJ_JW_JKÏY‹šœÞÊ‹‘œ˜YÛY[ØÚ[™[Ž–Ù‹šœÞ
YKÚÚXÚÙ\Žˆ›]™[È‹Ú[™[ŽˆÛÛ\]H›YHŸJK‹šœÞ
œ‹ØÚ[™[ŽœÏOOH™ÜHÈ‘XXÚÔH›YHÛÛZ[œÈˆÔKXXØÙ[\˜]Y›Ù\ËˆŽˆ‘XXÚÔK[Û›H›YHÛÛZ[œÈÔH›Ù\ËˆŸJK‹šœÞ
X›H‹ØÛ\ÜÓ˜[YNˆœÜXÈ‹Ú[™[Ž™‹šœÞÊ›ÙH‹ØÚ[™[Ž–Ù‹šœÞÊˆ‹ØÚ[™[Ž–Ù‹šœÞ
‹ØÚ[™[Žˆ“›Ù\ÈŸJK‹šœÞ
‹ØÛ\ÜÓ˜[YNˆ›[H‹Ú[™[Žœ›œŸJW_JK‹šœÞÊˆ‹ØÚ[™[Ž–Ù‹šœÞ
‹ØÚ[™[Žˆ“’PÜÈ\ˆ›ÙHŸJK‹šœÞ
‹ØÛ\ÜÓ˜[YNˆ›[H‹Ú[™[Žœ›šXßJW_JK‹šœÞÊˆ‹ØÚ[™[Ž–Ù‹šœÞÊ‹ØÚ[™[Ž–È’[š™XÝ[Ûˆ˜[™ÚY\ˆ›ÙH‹‹šœÞ
‹ßJW_JK‹šœÞÊ‹ØÛ\ÜÓ˜[YNˆ›[H‹Ú[™[Ž–Ü›šXËˆ0åÈHÐ‹ÜÈH‹›šXÊŒKˆÐ‹ÜÈ—_JW_JW_J_JK‹šœÞ
œ‹ØÛ\ÜÓ˜[YNˆ›]Lˆ‹Ú[™[ŽˆÛXÚÈH›ÙHÈÙYH]ÈÔKÔKY[[ÜžK[™’PÈ^[Ý]ˆŸJW_J_\™]\›ˆ‹šœÞ
œËÛXZ[Ž™‹šœÞÊ‹‘œ˜YÛY[ØÚ[™[Ž–Ù‹šœÞÊ™]ˆ‹ØÛ\ÜÓ˜[YNˆ›X‹Lˆ›^›^]Ü˜\][\ËXÙ[\ˆØ\Lˆ‹Ú[™[Ž–Ù‹šœÞ
\ËÚYˆ˜ØXš[™]]\H‹˜[YNœËÛÚ[™ÙN•OžÜŠŠKÊ˜ØXš[™]Š_KÜ[ÛœÎ–ÞÝŽˆ™ÜH‹X™[ˆ‘ÔHØXš[™]‹ÛÛÜŽ‘K™Ü_KÝŽˆ˜ÜH‹X™[ˆÔK[Û›HØXš[™]‹ÛÛÜŽ‘K˜Ü_W_JK‹šœÞ
œÜ[ˆ‹ØÛ\ÜÓ˜[YNˆ^VÌLœH^[]]YY›Ü™YÜ›Ý[™‹Ú[™[ŽˆÛXÚÈ[ˆ[[Y[Èš[ÝÛ‹ˆŸJW_JK‹šœÞ
›˜]ˆ‹ØÛ\ÜÓ˜[YNˆ›X‹Lˆ›^›^]Ü˜\][\ËXÙ[\ˆØ\LH›Û[[Û›È^VÌLK\H‹˜\šXK[X™[Žˆ’Y\˜\˜ÚH‹Ú[™[Ž‹œÛXÙJ
ÌJK›X\

‹ÊOO™‹šœÞÊœÜ[ˆ‹ØÛ\ÜÓ˜[YNˆ™›^][\ËXÙ[\ˆØ\LH‹Ú[™[Ž–ÑÏŒ	‰™‹šœÞ
ÐKØÛ\ÜÓ˜[YNˆšLÈËLÈ^[]]YY›Ü™YÜ›Ý[™ŸJKÏÙ‹šœÞ
˜]Ûˆ‹È™]K]\ÝYŽ˜Ü[X‹IÕŸXÛ\ÜÓ˜[YNˆ^VÈÌØ˜WH[™\›[™K[Ù™œÙ]LˆÝ™\Ž[™\›[™H‹ÛÛXÚÎŠ
OO˜ÊŠKÚ[™[Ž˜–Õ—_JN™‹šœÞ
œÜ[ˆ‹ØÛ\ÜÓ˜[YNˆœ›Ý[™YVÌœH™Ë\ÙXÛÛ™\žHLKHKLH›Û\Ù[ZX›Û‹Ú[™[Ž˜–Õ—_JW_KŠJ_JK‹šœÞ
™]ˆ‹ØÛ\ÜÓ˜[YNˆ›X‹LH^VÌL‹\H›Û\Ù[ZX›Û‹Ú[™[Ž’JK‹šœÞ
‹Û[ÙNˆØZ]‹Ú[™[Ž™‹šœÞ
œ‹œÝ™ËÝšY]Ð›ÞˆŒÍÌ‹Û\ÜÓ˜[YNˆËY[‹[š]X[žÛÜXÚ]NŒØØ[N‹ŽNK[š[X]NžÛÜXÚ]NŒKØØ[NŒ_K^]žÛÜXÚ]NŒØØ[NŒKŒŸK˜[œÚ][ÛŽžÙ\˜][ÛŽ‹ŒŒŸKÚ[™[Ž•_KÊÜÊÙ
ÞJ_JW_JKÚYN™‹šœÞ
™]ˆ‹ØÚ[™[ŽßKÊÜÊ_J_XÛÛœÝ[MÏZOOšOŽÈ™ÜHŽˆ˜ÜH‹ZOOšOOOH™ÜHÑK™ÜN‘K˜ÜKOZOOšOOOH™ÜHÑK™ÜTÎ‘K˜ÜTËXO^Û›ˆ“‹Î‘K›™]K˜Ï^Û›ˆ“H‹Î‘K›_KO^Û›ˆ“ˆ‹Î‘K›ŸNÙ[˜Ý[ÛˆÐJKË‹Ê^ØÛÛœÝÏJK
OOŠÚÎˆ››ÙH‹šžKÎžJKJJOOŠÚÎˆœÝÈ‹šÎž_JNÜ™]\›ˆOOOHœÝÚ]ÚÞÛ›Ù\Î–ØÊËœÜ˜È›ÙHŠK
œÝÚ]ÚH‹Ü›Ý\	ÜŠÌ_X
KÊË™Ý›ÙHŠWK[šÜÎ–ØXKXWKÜÎŒ^–È“›ÙH8¡¤ˆÝÚ]ÚHÝ™\ˆ[ˆÛÜ\ˆÜÝ[šËˆ‹”ÝÚ]ÚH[]™\œÈ\™XÝHÈ[›Ý\ˆ›ÙHÛˆHØ[YHÝÚ]ÚÝ™\ˆˆ‹”ÝÚ]Ú]Ë\ÝÚ]ÚÜÎˆˆ—_NšOOOH™Ü›Ý\ÞÛ›Ù\Î–ØÊËœÜ˜È›ÙHŠK
œÝÚ]ÚH‹Ü›Ý\	ÜŠÌ_X
K
œÝÚ]Úˆ‹Ü›Ý\	ÜŠÌ_X
KÊË™Ý›ÙHŠWK[šÜÎ–ØXK˜ËXWKÜÎŒK^–È“›ÙH8¡¤ˆÝÚ]ÚHÝ™\ˆˆ‹”ÝÚ]ÚH8¡¤ˆÝÚ]ÚŽˆÛ™HHÛÜ\ˆÜˆ]™\žHÝÚ]Ú[ˆHM‹\ÝÚ]ÚÜ›Ý\ÛÛ›™XÝÈ\™XÝHÈ]™\žHÝ\‹ˆ‹”ÝÚ]Úˆ8¡¤ˆ\Ý[˜][Ûˆ›ÙHÝ™\ˆˆ‹”ÝÚ]Ú]Ë\ÝÚ]ÚÜÎˆKˆ—_NžÛ›Ù\Î–ØÊËœÜ˜È›ÙHŠK
œÝÚ]ÚH‹Ü›Ý\	ÜŠÌ_X
K
œÝÚ]Úˆ‹Ü›Ý\	ÜŠÌ_X
K
œÝÚ]ÚÈ‹Ü›Ý\	ÛÊÌ_X
K
œÝÚ]Ú‹Ü›Ý\	ÛÊÌ_X
KÊÊÊK™Ý›ÙHŠWK[šÜÎ–ØXK˜ËK˜ËXWKÜÎŒË^–Ø›ÙH8¡¤ˆÝÚ]ÚH[ˆÜ›Ý\	ÜŠÌ_HÝ™\ˆ˜H8¡¤ˆˆÝ™\ˆNˆ[Ý™HÈHÝÚ]Ú]\ÈHÛØ˜[[šÈÝØ\™H\Ý[˜][ÛˆÜ›Ý\ˆ‹ˆ8¡¤ˆÈÝ™\ˆ[ˆÜXØ[ˆÛØ˜[[šÎˆÜ›Ý\	ÜŠÌ_H8¡¤ˆÜ›Ý\	ÛÊÌ_K˜È8¡¤ˆÝ™\ˆH[œÚYHH\Ý[˜][ÛˆÜ›Ý\ˆ‹‘8¡¤ˆ\Ý[˜][Ûˆ›ÙHÝ™\ˆˆ‹”ÝÚ]Ú]Ë\ÝÚ]ÚÜÈ[ˆ\ÈZ[š[X[[\Ý˜]Y]ˆÈ
H8¡¤ˆˆ8¡¤ˆJKˆ—__Y[˜Ý[ÛˆJ
^ØÛÛœÝÚK×ORË\ÙTÝ]J™ÛØ˜[ŠKÜ‹×ORË\ÙTÝ]J™ÜHŠKØËORË\ÙTÝ]JÊKÚWORË\ÙTÝ]JÌJKÞORË\ÙTÝ]JL
KÝ‹—ORË\ÙTÝ]JL
KÕWORË\ÙTÝ]JœÜ˜ÈŠKÐËORË\ÙTÝ]J[
KÕ‹×ORË\ÙTÝ]JLJKORË\ÙT™YŠ
KÏTÐJK‹Ë
KÏWË››Ù\Ë›[™ÝLKPÏO[[ËLN“X]›Z[ŠX]™›ÛÜŠÊKËLJKPÏO[[ÌÏZÏ×Ë^›[™Ý“X]›Z[ŠX]™›ÛÜŠÊJÌKË^›[™Ý
NÒË\ÙQY™™XÝ


OOŠ
OO˜Ø[˜Ù[[š[X][Û‘œ˜[YJK˜Ý\œ™[
K×JNØÛÛœÝ]J
OOžØØ[˜Ù[[š[X][Û‘œ˜[YJK˜Ý\œ™[
KOOOH™ÛØ˜[‰‰šOOXÉ‰žJ
ÊÌLJI^[ŠKÊL
NØÛÛœÝÏNL
šÎÛ][[ØÛÛœÝOIOžÐO[[	‰ŠI
NØÛÛœÝSX]›Z[Š
	PŠKÓÊšËÊNÒ

KÉ‰ŠK˜Ý\œ™[\™\]Y\Ý[š[X][Û‘œ˜[YJJJ_NÜK˜Ý\œ™[\™\]Y\Ý[š[X][Û‘œ˜[YJJ_KOJ
OOžØØ[˜Ù[[š[X][Û‘œ˜[YJK˜Ý\œ™[
K
[
KÊLJ_KJ
OOžÔJ
NØÛÛœÝÏSX]™›ÛÜŠX]œ˜[™ÛJ
Jž[ŠNÛ]SÎÙ›ÜŠÐOOSÎÊPSX]™›ÛÜŠX]œ˜[™ÛJ
Jž[ŠNÙ
ÊKJŠKÊ™ÛØ˜[ŠKÊÊÊJ_K]JËŠOOžÔJ
NØÛÛœÝOPŸOOH™ÝŽÛ]	XËZÒOÕSÎŠ	SËÊÊÊJJK	OOU	‰ŠOÉJÊÍÊI^[Ž•JÊÍÊI^[ŠK
	
KJ
_K]WË››Ù\Ë›X\

ËŠOOŒÌ
ÐŠNÚÊNÛ][[ÚYŠÈO[[
^ØÛÛœÝÏSX]›Z[ŠX]™›ÛÜŠÊKËLJKPËSÎÚ]]Ó×JÊ]ÓÊÌWK]]Ó×JJŸXÛÛœÝPÈO[[	‰ÏZËÝJËLLN
OOžØÛÛœÝOKSX]”KÌŠÓÊŒŠ“X]”KÞ[ŽÜ™]\›–ÌMŒ
ÐŠ“X]˜ÛÜÊJKMŒ
ÐŠ“X]œÚ[ŠJW_K]V×NÚYŠŠY›ÜŠ]ÏLÓÏ[ŽÓÊÊÊY›ÜŠ]SÊÌNÐ[ŽÐŠÊÊ^ØÛÛœÝÒK	OVÓÝ
ÊKÝ
ŠWNÐ]œ\Ú
‹šœÞ
›[™H‹ÞN’VÌKLN’VÌWKŽ‰ÌKLŽ‰ÌWKÝ›ÚÙN‘K›‹Ý›ÚÙUÚY‹KÜXÚ]N‹ŒK	ÓßKIÐŸX
J_XÛÛœÝZOOOH™ÛØ˜[‰‰•‹^‰‰–L‹JËLLL
OOžØÛÛœÝOKSX]”KÌŠÓÊŒŠ“X]”KÌMŽÜ™]\›–ÌMŒ
ÐŠ“X]˜ÛÜÊJKMŒ
ÐŠ“X]œÚ[ŠJW_K^ÊÊKOV×NÚYŠ
Y›ÜŠ]ÏLÓÏMŽÓÊÊÊY›ÜŠ]SÊÌNÐMŽÐŠÊÊ^ØÛÛœÝÒK	OVÒŠÊKŠŠWNÐKœ\Ú
‹šœÞ
›[™H‹ÞN’VÌKLN’VÌWKŽ‰ÌKLŽ‰ÌWKÝ›ÚÙN‘K›KÝ›ÚÙUÚY‹ËÜXÚ]N‹ŒŸK	ÓßKIÐŸX
J_XÛÛœÝZOOOHœÝÚ]ÚÖÌ—N–Ì‹WKÏU‰‰šHOOHœÝÚ]ÚŽÜ™]\›ˆ‹šœÞ
œËÛXZ[Ž™‹šœÞÊ‹‘œ˜YÛY[ØÚ[™[Ž–Ù‹šœÞ
YKÚÚXÚÙ\ŽˆŒÈÈ˜YÛÛ™›H‹Ú[™[Žˆ”Ù[™HY\ÜØYÙHXÜ›ÜÜÈH˜YÛÛ™›HŸJK‹šœÞÊ™]ˆ‹ØÛ\ÜÓ˜[YNˆ›^KLˆ›^›^]Ü˜\][\ËXÙ[\ˆØ\Lˆ‹Ú[™[Ž–Ù‹šœÞ
\ËÚYˆ™\Ý‹˜[YNšKÛÚ[™ÙN“ÏOžÔJ
KÊÊ_KÜ[ÛœÎ–ÞÝŽˆœÝÚ]Ú‹X™[ˆ”Ø[YHÝÚ]ÚŸKÝŽˆ™Ü›Ý\‹X™[ˆ”Ø[YHÜ›Ý\ŸKÝŽˆ™ÛØ˜[‹X™[ˆ“Ý\ˆÜ›Ý\ŸW_JK‹šœÞ
\ËÚYˆœÜ˜Ë]\H‹˜[YNœ‹ÛÚ[™ÙN“ÏOžÔJ
KÊÊ_KÜ[ÛœÎ–ÞÝŽˆ™ÜH‹X™[ˆ‘ÔHÜ˜È‹ÛÛÜŽ‘K™Ü_KÝŽˆ˜ÜH‹X™[ˆÔHÜ˜È‹ÛÛÜŽ‘K˜Ü_W_JK‹šœÞÊ˜]Ûˆ‹È™]K]\ÝYŽˆ˜]Û‹\Ù[™‹ÛÛXÚÎ˜]Û\ÜÓ˜[YNˆ™›^][\ËXÙ[\ˆØ\LKH›Ý[™YVÌÜH™ËVÈÙŒHLÈKLKH^VÌLœH›Û\Ù[ZX›Û^VÈÌMŒŒ˜×H˜[œÚ][Û‹]˜[œÙ›Ü›HÝ™\Ž˜œšYÚ™\ÜËNMHXÝ]™N˜[œÛ]K^K\‹Ú[™[Ž–Ù‹šœÞ
ÐKØÛ\ÜÓ˜[YNˆšLËHËLËHš[XÝ\œ™[ŸJKˆÙ[™XÚÙ]—_JK‹šœÞÊ˜]Ûˆ‹È™]K]\ÝYŽˆ˜]Û‹\˜[™ÛH‹ÛÛXÚÎ›Û\ÜÓ˜[YNˆ™›^][\ËXÙ[\ˆØ\LKH›Ý[™YVÌÜH›Ü™\ˆ›Ü™\‹Z[œ]™ËXØ\™L‹HKLKH^VÌLœH^[]]YY›Ü™YÜ›Ý[™Ý™\Ž^Y›Ü™YÜ›Ý[™‹Ú[™[Ž–Ù‹šœÞ
KØÛ\ÜÓ˜[YNˆšLËHËLËHŸJKˆ˜[™ÛHÜ›Ý\È—_JW_JK‹šœÞ
™]ˆ‹ØÛ\ÜÓ˜[YNˆ›Ý™\™›ÝË^X]]È›Ý[™YVÌÜH›Ü™\ˆ›Ü™\‹X›Ü™\ˆ™ËVÈÙÙYY—H‹Ú[™[Ž™‹šœÞÊœÝ™È‹ÝšY]Ð›ÞˆŒLN‹Û\ÜÓ˜[YNˆ›Z[‹]ËVÍLŒH‹Ú[™[Ž–×Ë›[šÜË›X\

ËŠOOžØÛÛœÝOPÈO[[	‰ŠŸ
NÜ™]\›ˆ‹šœÞÊ™È‹ØÚ[™[Ž–Ù‹šœÞ
›[™H‹ÞN]Ð—KLNL‹Ž]ÐŠÌWKLŽL‹Ý›ÚÙN“Ë˜ËÝ›ÚÙUÚY“Ë››OOH“ˆÍŒËÝ›ÚÙQ\Ú\œ˜^N“Ë››OOH“ˆÈÈŽ›ÚYÜXÚ]N’_OOPÌN‹_JK‹šœÞ
œ™XÝ‹ÞŠ]Ð—JÝ]ÐŠÌWJKÌ‹LL‹NŒÌÚYŒZYÚŒLËžŒ‹š[“Ë˜ßJK‹šœÞ
^‹ÞŠ]Ð—JÝ]ÐŠÌWJKÌ‹N›ÛÚ^™NŽKK^[˜ÚÜŽˆ›ZYH‹›ÛÙZYÚŒš[ˆˆÙ™™ˆ‹›Û˜[Z[Nˆ’P“H^[Û›È‹Ú[™[Ž“Ë››JW_KŠ_JKË››Ù\Ë›X\

ËŠOO™‹šœÞÊ™È‹ØÚ[™[Ž–ÓËšÏOOH››ÙHÙ‹šœÞ
œ™XÝ‹Þ]Ð—KLM‹NŒÎÚYŒÌ‹ZYÚŒŽžŒ‹š[JË
KÝ›ÚÙNŠË
KÝ›ÚÙUÚYŒK_JN™‹šœÞ
œ™XÝ‹Þ]Ð—KLLKNKÚYŒŒ‹ZYÚŒŒ‹žŒ‹š[‘Kš[šËÝ›ÚÙNšO[[	‰“X]˜XœÊ]]Ð—JOÑKœÝ‘Kš[šËÝ›ÚÙUÚYŒŸJK‹šœÞ
^‹Þ]Ð—KNŽ‹›ÛÚ^™NŒLK^[˜ÚÜŽˆ›ZYH‹š[‘Kš[šËÚ[™[Ž“Ë›JKË™É‰™‹šœÞ
^‹Þ]Ð—KNŽNK›ÛÚ^™NŽKK^[˜ÚÜŽˆ›ZYH‹š[‘K›]]›Û˜[Z[Nˆ’P“H^[Û›È‹Ú[™[Ž“Ë™ßJW_KŠJKO[[	‰™‹šœÞÊ™È‹ØÚ[™[Ž–Ù‹šœÞ
˜Ú\˜ÛH‹ØÞšÞNL‹ŽŒLKš[‘KœÝÜXÚ]N‹Œ_JK‹šœÞ
˜Ú\˜ÛH‹ØÞšÞNL‹Ž‹Kš[‘KœÝÝ›ÚÙN‘Kš[šËÝ›ÚÙUÚYŒK_JW_JW_J_JK‹šœÞÊ™]ˆ‹ØÛ\ÜÓ˜[YNˆ›]LKH›^›^]Ü˜\Ø\LÈ^VÌLK\H^[]]YY›Ü™YÜ›Ý[™‹Ú[™[Ž–Ù‹šœÞÊœÜ[ˆ‹ØÛ\ÜÓ˜[YNˆ™›^][\ËXÙ[\ˆØ\LKH‹Ú[™[Ž–Ù‹šœÞ
œÜ[ˆ‹ØÛ\ÜÓ˜[YNˆšVÌÜHËM‹Ý[NžØ˜XÚÙÜ›Ý[™‘K›™]_JK“ÜÝÙYÙH[šÈ
ÛÜ\ŠH—_JK‹šœÞÊœÜ[ˆ‹ØÛ\ÜÓ˜[YNˆ™›^][\ËXÙ[\ˆØ\LKH‹Ú[™[Ž–Ù‹šœÞ
œÜ[ˆ‹ØÛ\ÜÓ˜[YNˆšVÌÜHËM‹Ý[NžØ˜XÚÙÜ›Ý[™‘K›__JK“HÜ›Ý\ÛØØ[[šÈ
ÛÜ\ŠH—_JK‹šœÞÊœÜ[ˆ‹ØÛ\ÜÓ˜[YNˆ™›^][\ËXÙ[\ˆØ\LKH‹Ú[™[Ž–Ù‹šœÞ
œÜ[ˆ‹ØÛ\ÜÓ˜[YNˆšVÌÜHËM‹Ý[NžØ˜XÚÙÜ›Ý[™˜™\X][™Ë[[™X\‹YÜ˜YY[
LYË	ÑK›ŸH\˜[œÜ\™[\
X_JK“ˆÛØ˜[[šÈ
ÜXØ[
H—_JW_JK‹šœÞÊ™]ˆ‹ØÛ\ÜÓ˜[YNˆ›]LÈ›^›^]Ü˜\][\ËXÙ[\ˆØ\Lˆ›Ü™\‹]›Ü™\‹X›Ü™\ˆL‹H‹Ú[™[Ž–Ù‹šœÞ
œÜ[ˆ‹ØÛ\ÜÓ˜[YNˆ™›Û[[Û›È^VÌL\H\\˜Ø\ÙH˜XÚÚ[™Ë]ÚY\ˆ^[]]YY›Ü™YÜ›Ý[™‹Ú[™[Žˆ“^Y\œÈŸJKÖÈ›H‹“H[œÚYHÜ›Ý\‹K›WKÈ›ˆ‹“ˆ™]ÙY[ˆÜ›Ý\È‹‹‹K›—WK›X\

ÓË‹K	JOO™‹šœÞÊ˜]Ûˆ‹È™]K]\ÝYŽ˜ÙÙÛKIÓßXÛÛXÚÎŠ
OO‰
RJKÛ\ÜÓ˜[YN˜›^][\ËXÙ[\ˆØ\LKH›Ý[™YVÌÜH›Ü™\ˆL‹HKLH^VÌLœH˜[œÚ][Û‹XÛÛÜœÈ	ÒOÈ˜›Ü™\‹]˜[œÜ\™[^]Ú]HŽˆ˜›Ü™\‹Z[œ]™ËXØ\™^[]]YY›Ü™YÜ›Ý[™ŸXÝ[N’OÞØ˜XÚÙÜ›Ý[™•N›ÚYÚ[™[Ž–Ù‹šœÞ
œÜ[ˆ‹ØÛ\ÜÓ˜[YN˜LˆËLˆ›Ý[™YVÌ\H›Ü™\ˆ	ÒOÈ˜›Ü™\‹]Ú]H™Ë]Ú]HŽˆ˜›Ü™\‹XÝ\œ™[ŸXJK—_KÊJK‹šœÞÊœÜ[ˆ‹ØÛ\ÜÓ˜[YNˆ›[X]]È›^][\ËXÙ[\ˆØ\Lˆ^VÌLK\H^[]]YY›Ü™YÜ›Ý[™‹Ú[™[Ž–È”š[™ÈÛXÚÈÙ]È‹‹šœÞ
\ËÚYˆœXÚÈ‹˜[YN•ÛÚ[™ÙN“ÏO•JÊKÜ[ÛœÎ–ÞÝŽˆœÜ˜È‹X™[ˆ”ÛÝ\˜ÙHŸKÝŽˆ™Ý‹X™[ˆ‘\Ý[˜][ÛˆŸW_JW_JW_JK‹šœÞÊ™]ˆ‹ØÛ\ÜÓ˜[YNˆ›]LˆÜšYØ\LÈÛN™ÜšYXÛÛËLˆ‹Ú[™[Ž–Ù‹šœÞÊ™]ˆ‹ØÚ[™[Ž–Ù‹šœÞ
‹ØÚ[™[ŽˆÛÛ\]HÝXœÞ\Ý[H0­ÈÜ›Ý\ÈŸJK‹šœÞÊœÝ™È‹ÝšY]Ð›ÞˆŒÌŒÌŒ‹Û\ÜÓ˜[YNˆËY[‹Ú[™[Ž–Ð]‹šœÞ
œ]‹Ùˆ“HLŒHMMHMMHLŒÌL‹š[ˆ››Û™H‹Ý›ÚÙN‘KœÝËÝ›ÚÙUÚY‹ÜXÚ]N‹_JK‹šœÞ
^‹ÞNŒÌM‹›ÛÚ^™NŒLš[‘KœÝËÚ[™[Žˆ’KÓÈÝXœÞ\Ý[HŸJK‹šœÞ
œ]‹Ùˆ“HŒÌLHMMHMMHÌLŒ‹š[ˆ››Û™H‹Ý›ÚÙN‘KœÝ˜ËÝ›ÚÙUÚY‹ÜXÚ]N‹_JK‹šœÞ
^‹ÞŒŒŽNŒÌM‹›ÛÚ^™NŒLš[‘KœÝ˜ËÚ[™[Žˆ”Ù\šXÙHÝXœÞ\Ý[HŸJK‰‰‰‰Š

OOžØÛÛœÝÓË—OVÓÝ
ÊKÝ

WNÜ™]\›ˆ‹šœÞ
›[™H‹ÞN“ÖÌKLN“ÖÌWKŽ–ÌKLŽ–ÌWKÝ›ÚÙN‘K›‹Ý›ÚÙUÚY‘ÌËŒŽŒK‹ÜXÚ]N‘ÌN‹KÛ\ÜÓ˜[YNˆ™›ÝÈŸJ_JJ
K\œ˜^K™œ›ÛJÛ[™Ýž[ŸK
ËŠOOžØÛÛœÝÒK	OSÝ
ŠK^ÊŠKPOOXË	ZOOOH™ÛØ˜[‰‰OOZÜ™]\›ˆ‹šœÞÊ™È‹ØÛ\ÜÓ˜[YNˆš]‹™]K]\ÝYŽ˜Ü›Ý\IÐŸXÛÛXÚÎžXOOš]
‹XKœÚYÙ^JK‹‹œJ‹šœÞÊ‹‘œ˜YÛY[ØÚ[™[Ž–ÕÕ\\Ø\ÙJ
KˆÜ›Ý\‹ŠÌK	‰ˆˆ0­ÈÛÝ\˜ÙH‹		‰ˆˆ0­È\Ý[˜][Ûˆ‹‹šœÞ
˜œˆ‹ßJKÛXÚÎˆÙ]‹OOHœÜ˜ÈÈœÛÝ\˜ÙHŽˆ™\Ý[˜][Ûˆ‹ˆ0­ÈÚYXÛXÚÎˆÙ]\Ý[˜][Ûˆ—_JJKÚ[™[Ž–Ù‹šœÞ
˜Ú\˜ÛH‹ØÞ’KÞN‰ŽŒLKš[ˆ˜[œÜ\™[ŸJK‹šœÞ
˜Ú\˜ÛH‹ØÞ’KÞN‰Žž	ÎNKKš[ž	ÑKœ\\ŽŠ
KÝ›ÚÙNŠ
KÝ›ÚÙUÚYž	ÌÎŒ_JK
	
I‰™‹šœÞ
^‹Þ“Ý
‹M
VÌKN“Ý
‹M
VÌWJÌË›ÛÚ^™NŽK^[˜ÚÜŽˆ›ZYH‹›ÛÙZYÚÌš[‘Kš[šË›Û˜[Z[Nˆ’P“H^[Û›È‹Ú[™[ŽžÈ”ÔÈŽˆ‘ÕŸJW_KŠ_JK‹šœÞ
^‹ÞŒMŒNŒMM^[˜ÚÜŽˆ›ZYH‹›ÛÚ^™NŒLKK›ÛÙZYÚŒš[‘Kš[šËÚ[™[ŽˆÛÛ\]HÜ›Ý\ÈŸJK‹šœÞ
^‹ÞŒMŒNŒMŽK^[˜ÚÜŽˆ›ZYH‹›ÛÚ^™NŒLš[‘K›]]Ú[™[ŽˆŒŽÔH0­ÈLˆÔH
\š]™Y
HŸJK‹šœÞ
^‹ÞŒMŒNŒNË^[˜ÚÜŽˆ›ZYH‹›ÛÚ^™NŽKKš[‘K›]]Ú[™[Žˆ˜ÛXÚÈÈÚYXÛXÚÈÜ›Ý\ÈŸJW_JW_JK‹šœÞÊ™]ˆ‹ØÚ[™[Ž–Ù‹šœÞÊ‹ØÚ[™[Ž–È”ÛÝ\˜ÙHÜ›Ý\‹ÊÌKˆ
‹Õ\\Ø\ÙJ
KŠH0­ÈMˆÝÚ]Ú\È—_JK‹šœÞÊœÝ™È‹ÝšY]Ð›ÞˆŒÌŒÌŒ‹Û\ÜÓ˜[YNˆËY[‹Ú[™[Ž–ÐKÉ‰Š

OOžØÛÛœÝÓË—OVÒŠŠKŠJWKOVLNÜ™]\›ˆ‹šœÞ
›[™H‹ÞN“ÖÌKLN“ÖÌWKŽ–ÌKLŽ–ÌWKÝ›ÚÙN‘KœÝÝ›ÚÙUÚYŒËÜXÚ]N’OÌN‹Û\ÜÓ˜[YNˆ™›ÝÈŸJ_JJ
K\œ˜^K™œ›ÛJÛ[™ÝŒMŸK
ËŠOOžØÛÛœÝÒK	ORŠŠKÕORŠ‹LÍŠK	U‰‰”š[˜ÛY\ÊŠNÜ™]\›ˆ‹šœÞÊ™È‹Ë‹‹œJÝÚ]Ú	ÐŠÌ_NˆHÛÜ\ˆÈ[MHÝ\ˆÝÚ]Ú\ÎÈ[šÜÈÈ›Ù\ÎÈÛÛYHÜÈØ\œžHˆÛØ˜[[šÜØ
KÚ[™[Ž–Ù‹šœÞ
›[™H‹ÞN’KLN‰Ž•LŽžÝ›ÚÙN‘K›™]Ý›ÚÙUÚYŒKÜXÚ]N‹M_JK‹šœÞ
˜Ú\˜ÛH‹ØÞ•ÞNžŽŒËš[Š
_JK‹šœÞ
œ™XÝ‹Þ’KNN‰NÚYŒM‹ZYÚŒM‹žŒ‹š[‰ÑKœÝ‘Kš[šËÝ›ÚÙN‰ÑKš[šÎˆ››Û™HŸJW_KŠ_JK‹šœÞ
^‹ÞŒMŒNŒMM‹^[˜ÚÜŽˆ›ZYH‹›ÛÚ^™NŒLKK›ÛÙZYÚŒš[‘Kš[šËÚ[™[Žˆ˜[]ËX[HŸJK‹šœÞ
^‹ÞŒMŒNŒMÌK^[˜ÚÜŽˆ›ZYH‹›ÛÚ^™NŒLš[‘K›]]Ú[™[ŽˆŒLŒÝÚ]ÚZ\œÈ0­È[šÜÈXXÚŸJW_JW_JW_JW_JKÚYN™‹šœÞÊ‹‘œ˜YÛY[ØÚ[™[Ž–Ù‹šœÞ
YKÚÚXÚÙ\Žˆ˜XÙH‹Ú[™[Žˆ•Ú]\[™YŸJK‹šœÞ
™]ˆ‹È™]K]\ÝYŽˆ›ÙÈ‹Û\ÜÓ˜[YNˆ›Z[‹ZVÌLH›Ý[™YVÌÜH™ËVÈÌMŒŒ˜×HL‹H›Û[[Û›È^VÌLK\HXY[™Ë\™[^Y^VÈÙNMH‹Ú[™[ŽÏO[[Ù‹šœÞÊœÜ[ˆ‹ØÛ\ÜÓ˜[YNˆ^VÈÎŽLØLH‹Ú[™[Ž–ÉÉ™\ÜÈ”Ù[™XÚÙ]‰Ë‹šœÞ
œÜ[ˆ‹ØÛ\ÜÓ˜[YNˆ›[LH[›[™KX›ØÚÈLÈËLKH[š[X]K\[ÙH™ËVÈÙŒH[YÛ‹[ZYHŸJW_JN—Ë^œÛXÙJ
K›X\

ËŠOO™‹šœÞÊ™]ˆ‹ØÛ\ÜÓ˜[YNˆ˜[š[X]KZ[ˆ˜YKZ[ˆÛYKZ[‹Yœ›ÛK[YLH\˜][Û‹LÌ‹Ú[™[Ž–Ù‹šœÞ
œÜ[ˆ‹ØÛ\ÜÓ˜[YNˆ^VÈÙŒH‹Ú[™[Ž”Ýš[™ÊŠÌJKœYÝ\
‹ŒŠ_JKˆ‹×_KŠJ_JK‹šœÞÊ™]ˆ‹ØÛ\ÜÓ˜[YNˆ›]Lˆ›^][\ËX˜\Ù[[™HØ\Lˆ‹Ú[™[Ž–Ù‹šœÞ
œÜ[ˆ‹ØÛ\ÜÓ˜[YNˆ™›Û[[Û›È^VÌL\H\\˜Ø\ÙH˜XÚÚ[™Ë]ÚY\ˆ^[]]YY›Ü™YÜ›Ý[™‹Ú[™[ŽˆœÝÚ]Ú]Ë\ÝÚ]ÚÜÈŸJK‹šœÞ
œÜ[ˆ‹ØÛ\ÜÓ˜[YNˆ›[H^VÌŒH›Û\Ù[ZX›Û‹Ú[™[Ž—ËšÜßJW_JK‹šœÞ
‹ØÚ[™[Žˆ“[šÈ]™[ÈŸJK‹šœÞ
X›H‹ØÛ\ÜÓ˜[YNˆœÜXÈ‹Ú[™[Ž™‹šœÞÊ›ÙH‹ØÚ[™[Ž–Ù‹šœÞÊˆ‹ØÚ[™[Ž–Ù‹šœÞ
‹ØÚ[™[Ž™‹šœÞ
ØKØÎˆˆÙ™™ˆ‹™Î‘K›™]Ú[™[Žˆ“ŸJ_JK‹šœÞ
‹ØÚ[™[Ž‰ÐÛÜ\‹ˆ›ÙH8¡¥ÝÚ]ÚˆXXÚØX›HØ\œšY\Èˆ[šÜËÜ][ÈÛÈÚ[™ÛK[[šÈ›ÙHÛÛ›™XÝ[ÛœÈ
šÜÝˆÜˆ™YÙHˆ[šÜÊK‰ßJW_JK‹šœÞÊˆ‹ØÚ[™[Ž–Ù‹šœÞ
‹ØÚ[™[Ž™‹šœÞ
ØKØÎˆˆÙ™™ˆ‹™Î‘K›KÚ[™[Žˆ“HŸJ_JK‹šœÞ
‹ØÚ[™[Ž‰ÐÛÜ\‹ˆÝÚ]Ú8¡¥ÝÚ]Ú[œÚYHHM‹\ÝÚ]ÚÜ›Ý\È[[]ËX[ˆØX›\È
[šÜÊH\ˆÝÚ]ÚZ\ˆ
™Ü›Ý\ˆÜˆ›ØØ[ˆ[šÜÊK‰ßJW_JK‹šœÞÊˆ‹ØÚ[™[Ž–Ù‹šœÞ
‹ØÚ[™[Ž™‹šœÞ
ØKØÎˆˆÙ™™ˆ‹™Î‘K›‹Ú[™[Žˆ“ˆŸJ_JK‹šœÞ
‹ØÚ[™[Ž‰ÓÜXØ[ˆÜ›Ý\8¡¥Ü›Ý\[™™]ÙY[ˆHÛÛ\]KKÓË[™Ù\šXÙHÝXœÞ\Ý[\ËˆXXÚØX›HØ\œšY\Èˆ[šÜÈ\ˆ\™XÝ[Ûˆ
™ÛØ˜[ˆ[šÜÊK‰ßJW_JW_J_JK‹šœÞ
‹ØÚ[™[Žˆ•ÚH˜YÛÛ™›HŸJK‹šœÞ
œ‹ØÚ[™[Žˆ‘[œÙK[™^[œÚ]™HÛÜ\ˆÛÛ›™XÝÈÝÚ]Ú\ÈÚ][ˆHÜ›Ý\È™]Ù\ˆÛ™ÈÜXØ[ØX›\ÈÛÛ›™XÝÜ›Ý\ËˆHYÙH\ØÜšX™\ÈHËZÜ˜YÛÛ™›HÜÛÙÞK[\Ý˜]Y\™H\ÈØØ[8¡¤ˆÛØ˜[8¡¤ˆØØ[ÝÚ]Ú]Ë\ÝÚ]ÚÜËˆŸJK‹šœÞÊ‹ØÚ[™[Ž–È‘Ü›Ý\È‹‹šœÞ
‹ßJW_JK‹šœÞ
X›H‹ØÛ\ÜÓ˜[YNˆœÜXÈ‹Ú[™[Ž™‹šœÞÊ›ÙH‹ØÚ[™[Ž–Ù‹šœÞÊˆ‹ØÚ[™[Ž–Ù‹šœÞ
‹ØÚ[™[Žˆ‘ÔHØXš[™]ŸJK‹šœÞ
‹ØÚ[™[ŽˆŒˆÜ›Ý\È
ÌˆÝÚ]Ú›Y\ÊHŸJW_JK‹šœÞÊˆ‹ØÚ[™[Ž–Ù‹šœÞ
‹ØÚ[™[ŽˆÔHØXš[™]ŸJK‹šœÞ
‹ØÚ[™[ŽˆŒHÜ›Ý\
MˆÝÚ]Ú›Y\ÊHŸJW_JK‹šœÞÊˆ‹ØÚ[™[Ž–Ù‹šœÞ
‹ØÚ[™[Žˆ‘ÔHØXš[™]ÈŸJK‹šœÞ
‹ØÛ\ÜÓ˜[YNˆ›[H‹Ú[™[ŽˆŒKÎLˆ0íÈLŽ›Ù\ÈHM8¡¤ˆŽÜ›Ý\ÈŸJW_JK‹šœÞÊˆ‹ØÚ[™[Ž–Ù‹šœÞ
‹ØÚ[™[ŽˆÔHØXš[™]ÈŸJK‹šœÞ
‹ØÛ\ÜÓ˜[YNˆ›[H‹Ú[™[ŽˆŒËÌˆ0íÈMˆ›Ù\ÈHLˆ8¡¤ˆLˆÜ›Ý\ÈŸJW_JW_J_JK‹šœÞ
KØÚ[™[Žˆ•Hš[™È[™›Ý]H\™HØÚ[X]XËˆ‘T”ÐÉÜÈYÙHÙ\È›ÝX›\ÚÚXÚÝÚ]Ú\ÈÝÛˆXXÚÛØ˜[[šËH^XÝ[\‹YÜ›Ý\Ú\š[™Ë›Ý][™ÈÛXÞKÜˆKÓÈ[™Ù\šXÙHÜ›Ý\ÛÝ[ËˆŸJW_J_J_Y[˜Ý[ÛˆXJÞšKNœËÎœ‹›Ëš[˜ËÝ›ÚÙN™X™[šÝXŽžKžJ^Ü™]\›ˆ‹šœÞÊ™È‹Ë‹‹žÜJ
NžßKÚ[™[Ž–Ù‹šœÞ
œ™XÝ‹ÞšKNœËÚYœ‹ZYÚ›ËžŒËš[˜ËÝ›ÚÙN™Ý›ÚÙUÚYŒK_JK‹šœÞ
^‹ÞšJÜ‹Ì‹NœÊÛËÌŠÊOËLÎ
K^[˜ÚÜŽˆ›ZYH‹›ÛÚ^™NŒL‹›ÛÙZYÚŒš[‘Kš[šËÚ[™[ŽšJKI‰™‹šœÞ
^‹ÞšJÜ‹Ì‹NœÊÛËÌŠÌL‹^[˜ÚÜŽˆ›ZYH‹›ÛÚ^™NŒLš[‘K›]]Ú[™[Žž_JW_J_Y[˜Ý[ÛˆœÊÞNšKLNœËŽœ‹LŽ›ËÛÛ˜ËÎ™L‹›šJ^Ü™]\›ˆ‹šœÞÊ‹‘œ˜YÛY[ØÚ[™[Ž–Ù‹šœÞ
›[™H‹ÞNšKLNœËŽœ‹LŽ›ËÝ›ÚÙN˜ËÝ›ÚÙUÚY™Û\ÜÓ˜[YNˆ™›ÝÈŸJK	‰™‹šœÞ
^‹ÞŠJÜŠKÌŠÍNŠÊÛÊKÌ‹LË›ÛÚ^™NŽKKš[˜ËÚ[™[ŽšJW_J_Y[˜Ý[ÛˆPJ
^ØÛÛœÝOVÍŒŒÍKÏLMÌZK›X\
ÏO–ØÊÍLÊÍWJKÏV×NÙ›ÜŠ]ÏLØÏØÊÊÊY›ÜŠ]XÊÌNÙÙ
ÊÊ[Ëœ\Ú
ØËJNÜ™]\›ˆ‹šœÞÊ‹‘œ˜YÛY[ØÚ[™[Ž–Ù‹šœÞ
^‹ÞŒNŒM‹›ÛÚ^™NŒLË›ÛÙZYÚŒš[‘Kš[šËÚ[™[Žˆ‘ÔKXXØÙ[\˜]Y›ÙHŸJK‹šœÞ
XKÞŒŒNÎŒMŒš[‘K˜XÚËÝ›ÚÙN‘K›]]X™[ˆ‘0­ÈMˆÐˆ‹ÝXŽˆŒŒŽÐ‹ÜÈ‹ˆÔHY[[ÜžNˆMˆÐˆŒŽÐ‹ÜÈŸJK‹šœÞ
œËÞNŒMŒLNÌŽŒŒÌLŽÌÛÛ‘K›]]ÎŒßJK‹šœÞ
XKÞŒŒÌNŒÍKÎŒNÌš[‘K˜ÜTËÝ›ÚÙN‘K˜ÜKX™[ˆSQTPÈÍÍŒÈ‹ÝXŽˆÛÜ™\È0­ÈZ[[ˆ‹ˆŒpåÈSQTPÈÍÍŒÈ
Z[[ŠKÛÜ™\ÈŸJKË›X\

ØËJOOžØÛÛœÝ\–Ø×KO\–ÙKM
ÊXÊJŒŒŽÜ™]\›ˆ‹šœÞ
œ]‹Ù˜H	ÚÌ_H	ÚÌWJÍ_HH	ÊÌJÞVÌJKÌŸH	ÚÌWJÍJÞH	ÞVÌ_H	ÞVÌWJÍ_Xš[ˆ››Û™H‹Ý›ÚÙN‘K™ÜKÝ›ÚÙUÚYŒ‹Û\ÜÓ˜[YNˆ™›ÝÈ]‹‹‹œJ‹šœÞÊ‹‘œ˜YÛY[ØÚ[™[Ž–È“•“[šÈÈ™]ÙY[ˆÔH‹ÊÌKˆ[™ÔH‹
ÌKŽˆ[šÜÈ0åÈHÐ‹ÜÈ\ˆ\™XÝ[ÛˆHLÐ‹ÜÈ\ˆ\™XÝ[Ûˆ‹‹šœÞ
šH‹ØÚ[™[ŽˆŠ\š]™Y
HŸJW_JJ_K	ØßIÙX
_JKK›X\

Ë
OO™‹šœÞÊ™È‹ØÚ[™[Ž–Ù‹šœÞ
œËÞNŒÌŒLNŒLKŽ˜ÊÍLLŽœËÛÛ‘K˜ÜKÎŒK‹›™OOLÈ”ÒYHŒŽ›ÚYJK‹šœÞ
XKÞ˜ËNœËÎŒLŽLš[‘K™ÜTËÝ›ÚÙN‘K™ÜKX™[˜LLÉÙ
Ì_XÝXŽˆÜˆÐˆ“H‹™‹šœÞÊ‹‘œ˜YÛY[ØÚ[™[Ž–È“•’QPHLL‹‹šœÞ
˜œˆ‹ßJKÐˆ“LŽˆKMMHÐ‹ÜÈ‹‹šœÞ
˜œˆ‹ßJKŽÐˆ“L™Nˆ‹ÎHÐ‹ÜÈ‹‹šœÞ
˜œˆ‹ßJK‘”KÈˆ0­È”[œÛÜˆNKHˆ—_J_JW_K
JK‹šœÞ
^‹ÞŒÌŒNœÊÌMK^[˜ÚÜŽˆ›ZYH‹›ÛÚ^™NŒLKš[‘K™ÜKÚ[™[Žˆ“•“[šÈÎˆ]™\žHÔHZ\ˆ\™XÝHÛÛ›™XÝY0­È[šÜÈ0åÈHÐ‹ÜËÙ\™XÝ[ÛˆŸJKÌK‹×K›X\
ÏOžØÛÛœÝM
ØÊÜ™]\›ˆ‹šœÞÊ™È‹ØÚ[™[Ž–Ù‹šœÞ
œËÞNLLNŒŽ™
ÌŒLŽŒÍLÛÛ‘K›™]ÎŒKŒŸJK‹šœÞ
XKÞ™NŒÍLÎ‹ŒÍš[‘K›™]ËÝ›ÚÙN‘K›™]X™[ˆ“’PÈ‹ÝXŽˆŒHÐ‹ÜÈ‹™‹šœÞÊ‹‘œ˜YÛY[ØÚ[™[Ž–È’HÛ[™ÜÚÝLH
Ø\ÜÚ[šJH’PÈ‹‹šœÞ
˜œˆ‹ßJKŒŒØ‹ÜÈHHÐ‹ÜÈ0­ÈÒYHŒÈ›ÙH—_J_JW_KÊ_JK‹šœÞ
^‹ÞŒÌNŒÍÌ‹^[˜ÚÜŽˆ™[™‹›ÛÚ^™NŒLKš[‘K›™]Ú[™[Žˆ’PÜÈ8¡¤ˆLÐ‹ÜÈ[š™XÝ[Ûˆ
\š]™Y
HŸJW_J_Y[˜Ý[ÛˆJ
^Ü™]\›ˆ‹šœÞÊ‹‘œ˜YÛY[ØÚ[™[Ž–Ù‹šœÞ
^‹ÞŒNŒM‹›ÛÚ^™NŒLË›ÛÙZYÚŒš[‘Kš[šËÚ[™[ŽˆÔK[Û›H›ÙNˆˆÛØÚÙ]Ë•SPHÛXZ[œÈ\ˆÛØÚÙ]
”ÏM
HŸJKÌWK›X\
OOžØÛÛœÝÏLÌ
ÚJŒÌLÜ™]\›ˆ‹šœÞÊ™È‹ØÚ[™[Ž–Ù‹šœÞ
XKÞœËNÎŒÌLš[‘K˜XÚËÝ›ÚÙN‘K›]]X™[˜0­ÈÛØÚÙ]	ÚJÌ_XÝXŽˆŒŒŽÐ‹ÜÈ\ˆÛØÚÙ]‹ˆLLˆÐˆ[ˆÝ[ÈŒŽÐ‹ÜÈY[[ÜžH˜[™ÚY\ˆÔHŸJK‹šœÞ
œËÞNœÊÌLÍKLNŽLŽœÊÌLÍKLŽŒLŒÛÛ‘K›]]ÎŒßJK‹šœÞ
œ™XÝ‹ÞœËNŒLŒÚYŒÌZYÚŒNLžš[‘K˜ÜTËÝ›ÚÙN‘K˜ÜKÝ›ÚÙUÚYŒKŽJK‹šœÞÊ^‹ÞœÊÌLÍKNŒM^[˜ÚÜŽˆ›ZYH‹›ÛÚ^™NŒL‹›ÛÙZYÚŒš[‘Kš[šËÚ[™[Ž–È‘TPÈÍÍŒÈ0­ÈÛØÚÙ]‹JÌKˆ0­ÈÛÜ™\È—_JKÌK‹×K›X\
OžØÛÛœÝÏ\ÊÌLŠÜ‰LŠŒLŽÏLMLŠÓX]™›ÛÜŠ‹ÌŠJÍŽÜ™]\›ˆ‹šœÞÊ™È‹ØÛ\ÜÓ˜[YNˆš]‹‹‹œJ‹šœÞÊ‹‘œ˜YÛY[ØÚ[™[Ž–È“•SPHÛXZ[ˆ‹J
Ü‹ŽˆMˆÛÜ™\È
\š]™Yˆ0íÈ
H‹‹šœÞ
˜œˆ‹ßJK’ÙY\[™ÈH›ØÙ\ÜÉÜÈY[[ÜžHØØ[È]È•SPHÛXZ[ˆ™YXÙ\ÈXØÙ\ÜÈ][˜ÞKˆ—_JJKÚ[™[Ž–Ù‹šœÞ
œ™XÝ‹Þ›ËN˜ËÚYŒLNZYÚŽžŒ‹š[‘Kœ\\‹Ý›ÚÙN‘K˜ÜKÝ›ÚÙQ\Ú\œ˜^NˆÈŸJK‹šœÞÊ^‹Þ›ÊÍNKN˜ÊÌLË^[˜ÚÜŽˆ›ZYH‹›ÛÚ^™NŽKKš[‘K˜ÜK›Û˜[Z[Nˆ’P“H^[Û›È‹Ú[™[Ž–È“•SPH‹J
Ü—_JK\œ˜^K™œ›ÛJÛ[™ÝŒMŸK

OO™‹šœÞ
œ™XÝ‹Þ›ÊÎ
Ú	N
ŒLËKN˜ÊÌŒ
ÓX]™›ÛÜŠÎ
JŒŒ‹ÚYŒLZYÚŒM‹žŒKš[‘K˜ÜKÜXÚ]N‹_K
JW_KŠ_JW_KJ_JK‹šœÞ
›[™H‹ÞNŒÌLNŒŒMKŽŒÍLŽŒŒMKÝ›ÚÙN‘K˜ÜKÝ›ÚÙUÚYJK‹šœÞ
^‹ÞŒÌŒNŒŒK^[˜ÚÜŽˆ›ZYH‹›ÛÚ^™NŽKKš[‘K˜ÜKÚ[™[Žˆš[\‹\ÛØÚÙ]ŸJK‹šœÞ
œËÞNŒÌŒLNŒÌLŽŒÌŒLŽŒÍKÛÛ‘K›™]JK‹šœÞ
XKÞŒLNŒÍKÎŒMš[‘K›™]ËÝ›ÚÙN‘K›™]X™[ˆŒpåÈÛ[™ÜÚÝ’PÈ‹ÝXŽˆŒHÐ‹ÜÈ0­ÈÒYHŒ‹ˆ’HÛ[™ÜÚÝLH’PËŒØ‹ÜÈ
HÐ‹ÜÊKÒYHŒŸJW_J_XÛÛœÝPOVÖÈ‘”‹K×KÈ‘”Ìˆ‹NKWKÈ‘”[œÛÜˆ‹NKWKÈ•ŒÌˆ[œÛÜˆ‹MMKŽWKÈ‘”Mˆ[œÛÜˆ‹ÌLKŽWWNÙ[˜Ý[ÛˆPJÝ\NšKÙ]\NœßJ^Ü™]\›ˆ‹šœÞ
œËÛXZ[Ž™‹šœÞÊ‹‘œ˜YÛY[ØÚ[™[Ž–Ù‹šœÞÊ™]ˆ‹ØÛ\ÜÓ˜[YNˆ›X‹Lˆ›^›^]Ü˜\][\ËXÙ[\ˆØ\Lˆ‹Ú[™[Ž–Ù‹šœÞ
\ËÚYˆ››ÙK]\H‹˜[YNšKÛÚ[™ÙNœËÜ[ÛœÎ–ÞÝŽˆ™ÜH‹X™[ˆ‘ÔH›ÙH‹ÛÛÜŽ‘K™Ü_KÝŽˆ˜ÜH‹X™[ˆÔH›ÙH‹ÛÛÜŽ‘K˜Ü_W_JK‹šœÞ
œÜ[ˆ‹ØÛ\ÜÓ˜[YNˆ^VÌLœH^[]]YY›Ü™YÜ›Ý[™‹Ú[™[Žˆ’Ý™\ˆÛÛ\Û™[ÎÈ[š[X]Y[™\ÈÚÝÈ]H]ËˆŸJW_JK‹šœÞ
™]ˆ‹ØÛ\ÜÓ˜[YNˆ›Ý™\™›ÝË^X]]È‹Ú[™[Ž™‹šœÞ
‹Û[ÙNˆØZ]‹Ú[™[Ž™‹šœÞ
œ‹œÝ™ËÝšY]Ð›ÞˆŒ‹Û\ÜÓ˜[YNˆ›Z[‹]ËVÍLŒH‹[š]X[žÛÜXÚ]NŒNŸK[š[X]NžÛÜXÚ]NŒKNŒK^]žÛÜXÚ]NŒN‹MŸK˜[œÚ][ÛŽžÙ\˜][ÛŽ‹ŒŸKÚ[™[ŽšOOOH™ÜHÙ‹šœÞ
PKßJN™‹šœÞ
KßJ_KJ_J_JW_JKÚYNšOOOH™ÜHÙ‹šœÞÊ‹‘œ˜YÛY[ØÚ[™[Ž–Ù‹šœÞ
YKÚÚXÚÙ\ŽˆŒÈ›ÙH‹Ú[™[Žˆ‘ÔH›ÙHŸJK‹šœÞ
X›H‹ØÛ\ÜÓ˜[YNˆœÜXÈ‹Ú[™[Ž™‹šœÞÊ›ÙH‹ØÚ[™[Ž–Ù‹šœÞÊˆ‹ØÚ[™[Ž–Ù‹šœÞ
‹ØÚ[™[ŽˆÔHŸJK‹šœÞ
‹ØÚ[™[ŽˆŒpåÈSQTPÈÍÍŒËÛÜ™\ÈŸJW_JK‹šœÞÊˆ‹ØÚ[™[Ž–Ù‹šœÞ
‹ØÚ[™[Žˆ‘Ô\ÈŸJK‹šœÞ
‹ØÚ[™[Žˆ0åÈ•’QPHLL
ÐˆÜˆÐŠHŸJW_JK‹šœÞÊˆ‹ØÚ[™[Ž–Ù‹šœÞ
‹ØÚ[™[ŽˆÔHY[[ÜžHŸJK‹šœÞ
‹ØÛ\ÜÓ˜[YNˆ›[H‹Ú[™[ŽˆŒMˆÐˆ0­ÈŒŽÐ‹ÜÈŸJW_JK‹šœÞÊˆ‹ØÚ[™[Ž–Ù‹šœÞ
‹ØÚ[™[Žˆ‘ÔHY[[ÜžH˜[™ÚYŸJK‹šœÞ
‹ØÛ\ÜÓ˜[YNˆ›[H‹Ú[™[ŽˆŒKMMHÐ‹ÜÈ
ÐŠH0­È‹ÎHÐ‹ÜÈ
ÐŠH\ˆÔHŸJW_JK‹šœÞÊˆ‹ØÚ[™[Ž–Ù‹šœÞ
‹ØÚ[™[Žˆ‘Ôx $ÐÔHÈ’Pø $ÐÔHŸJK‹šœÞ
‹ØÚ[™[Žˆ”ÒYHŒŸJW_JK‹šœÞÊˆ‹ØÚ[™[Ž–Ù‹šœÞ
‹ØÚ[™[Žˆ‘Ôx $ÑÔHŸJK‹šœÞ
‹ØÚ[™[Žˆ•“[šÈÈ[šÜÈ\ˆZ\ˆ0­ÈHÐ‹ÜËÙ\™XÝ[ÛˆXXÚŸJW_JK‹šœÞÊˆ‹ØÚ[™[Ž–Ù‹šœÞ
‹ØÚ[™[Žˆ“™]ÛÜšÈŸJK‹šœÞ
‹ØÚ[™[Žˆ0åÈÛ[™ÜÚÝLH’PÜÈ0­ÈHÐ‹ÜÈXXÚŸJW_JK‹šœÞÊˆ‹ØÚ[™[Ž–Ù‹šœÞÊ‹ØÚ[™[Ž–È’[š™XÝ[Ûˆ‹‹šœÞ
‹ßJW_JK‹šœÞ
‹ØÛ\ÜÓ˜[YNˆ›[H‹Ú[™[Žˆ0åÈHÐ‹ÜÈHLÐ‹ÜÈŸJW_JW_J_JK‹šœÞ
‹ØÚ[™[Žˆ”\‹QÔHXZÈ›ÝYÚ]
“ÔÊHŸJK‹šœÞÊœÝ™È‹ÝšY]Ð›ÞˆŒÌM‹Û\ÜÓ˜[YNˆËY[‹Ú[™[Ž–ÑPK›X\

Ü‹×KÊOO™‹šœÞÊ™È‹ØÚ[™[Ž–Ù‹šœÞ
^‹ÞŒNŒŒ
ØÊŒË›ÛÚ^™NŒLKš[‘K›]]Ú[™[ŽœŸJK‹šœÞ
œ™XÝ‹ÞŽNŽ
ØÊŒËÚYŒNZYÚŒM‹š[‘K˜XÚßJK‹šœÞ
œ™XÝ‹ÞŽNŽ
ØÊŒËÚYŒN
›ËÌÌLKŽKZYÚŒM‹š[‘K™ÜKÝ[NžÝ˜[œÙ›Ü›P›Þˆ™š[X›Þ‹˜[œÙ›Ü›SÜšYÚ[Žˆ›Y‹[š[X][ÛŽ˜Ü›ÝÈŽÈÝXšXËX™^šY\ŠŒ‹ËŒ‹JH	ØÊ‹ŒŸ\È›Ý_JK‹šœÞ
^‹ÞŽ
ÌN
›ËÌÌLKŽKNŒŒ
ØÊŒË›ÛÚ^™NŒLK›ÛÙZYÚŒš[‘Kš[šË›Û˜[Z[Nˆ’P“H^[Û›È‹Ú[™[Ž›ßJW_KŠJK‹šœÞ
œÝ[H‹ØÚ[™[ŽˆÙ^Yœ˜[Y\ÈÜ›ÝÞÙœ›Û^Ý˜[œÙ›Ü›NœØØ[V

_]ÞÝ˜[œÙ›Ü›NœØØ[V
J__HŸJW_JK‹šœÞ
KØÚ[™[Žˆ•H˜[™ÚYY\˜\˜ÚH\ÈHÙ^HÚ[ˆ“H[œÚYHHÔH\È˜\ˆ˜\Ý\ˆ[ˆ•“[šÈ™]ÙY[ˆÔ\ËÚXÚ\È˜\Ý\ˆ[ˆHÚ[™ÛH™]ÛÜšÈ’PËˆ]HXÙ[Y[Ù[ˆ]\›Z[™\È\XØ][Ûˆ\™›Ü›X[˜ÙKˆŸJW_JN™‹šœÞÊ‹‘œ˜YÛY[ØÚ[™[Ž–Ù‹šœÞ
YKÚÚXÚÙ\ŽˆŒÈ›ÙH‹Ú[™[ŽˆÔK[Û›H›ÙHŸJK‹šœÞ
X›H‹ØÛ\ÜÓ˜[YNˆœÜXÈ‹Ú[™[Ž™‹šœÞÊ›ÙH‹ØÚ[™[Ž–Ù‹šœÞÊˆ‹ØÚ[™[Ž–Ù‹šœÞ
‹ØÚ[™[ŽˆÔ\ÈŸJK‹šœÞ
‹ØÚ[™[ŽˆŒ°åÈSQTPÈÍÍŒÈ
Z[[ŠHŸJW_JK‹šœÞÊˆ‹ØÚ[™[Ž–Ù‹šœÞ
‹ØÚ[™[ŽˆÛÜ™\ÈŸJK‹šœÞ
‹ØÛ\ÜÓ˜[YNˆ›[H‹Ú[™[Žˆ\ˆÔH0­ÈLŽ\ˆ›ÙHŸJW_JK‹šœÞÊˆ‹ØÚ[™[Ž–Ù‹šœÞ
‹ØÚ[™[Žˆ“Y[[ÜžHŸJK‹šœÞ
‹ØÛ\ÜÓ˜[YNˆ›[H‹Ú[™[ŽˆLLˆÐˆÝ[0­ÈŒŽÐ‹ÜÈ\ˆÔHŸJW_JK‹šœÞÊˆ‹ØÚ[™[Ž–Ù‹šœÞ
‹ØÚ[™[Žˆ“•SPHŸJK‹šœÞ
‹ØÚ[™[ŽˆÛXZ[œÈ\ˆÛØÚÙ]
”ÏM
HŸJW_JK‹šœÞÊˆ‹ØÚ[™[Ž–Ù‹šœÞ
‹ØÚ[™[Žˆ•™XÝÜˆTÐHŸJK‹šœÞ
‹ØÚ[™[ŽˆU–ˆŸJW_JK‹šœÞÊˆ‹ØÚ[™[Ž–Ù‹šœÞ
‹ØÚ[™[Žˆ”XZÈŸJK‹šœÞ
‹ØÛ\ÜÓ˜[YNˆ›[H‹Ú[™[ŽˆŒÎKŒˆÑ“ÔËØÛÜ™H0­È‹LH“ÔËÜÛØÚÙ]ŸJW_JK‹šœÞÊˆ‹ØÚ[™[Ž–Ù‹šœÞ
‹ØÚ[™[Žˆ“™]ÛÜšÈŸJK‹šœÞ
‹ØÚ[™[ŽˆŒpåÈÛ[™ÜÚÝLH’PÈ0­ÈHÐ‹ÜÈŸJW_JK‹šœÞÊˆ‹ØÚ[™[Ž–Ù‹šœÞÊ‹ØÚ[™[Ž–È’[š™XÝ[Ûˆ‹‹šœÞ
‹ßJW_JK‹šœÞ
‹ØÛ\ÜÓ˜[YNˆ›[H‹Ú[™[ŽˆŒH0åÈHÐ‹ÜÈHHÐ‹ÜÈŸJW_JW_J_JK‹šœÞ
‹ØÚ[™[Žˆ•ÚH•SPHX]\œÈŸJK‹šœÞ
œ‹ØÚ[™[Žˆ•Ú]”ÏMXXÚÛØÚÙ]\X\œÈ\È›Ý\ˆY[[ÜžHÛXZ[œËˆš[™[™ÈTH˜[šÜÈÜˆ™XYÈ™X\ˆZ\ˆY[[ÜžH\ÝX[H[\›Ý™\È˜[™ÚY[™][˜ÞH›ÜˆY[[ÜžKZ[[œÚ]™HÛÙ\ËˆŸJK‹šœÞ
KØÚ[™[Žˆ’[\‹\ÛØÚÙ][šÈ˜[™ÚY\È›ÝÝ]YÛˆH‘T”ÐÈYÙKÛÈ]\ÈÚÝÛˆÚ]Ý]H˜[YKˆŸJW_J_J_Y[˜Ý[ÛˆJ
^Ü™]\›ˆ‹šœÞ
œËÛXZ[Ž™‹šœÞÊ‹‘œ˜YÛY[ØÚ[™[Ž–Ù‹šœÞ
YKÚÚXÚÙ\ŽˆŒHÈÝÜ˜YÙH‹Ú[™[Žˆ”\›]]\ˆØÜ˜]Úš[HÞ\Ý[HŸJK‹šœÞ
™]ˆ‹ØÛ\ÜÓ˜[YNˆ›Ý™\™›ÝË^X]]È‹Ú[™[Ž™‹šœÞÊœÝ™È‹ÝšY]Ð›ÞˆŒÌÌ‹Û\ÜÓ˜[YNˆ›Z[‹]ËVÍLŒH‹Ú[™[Ž–Ù‹šœÞÊ™È‹Ë‹‹œJ‘ÔH[™ÔHÛÛ\]H›Ù\ÈŠKÚ[™[Ž–Ù‹šœÞ
œ™XÝ‹ÞŒLNŒÌÚYŒMLZYÚŒLLžŒËš[‘K™ÜTËÝ›ÚÙN‘K™ÜKÝ›ÚÙUÚYŒK_JK‹šœÞ
œ™XÝ‹ÞŒLNŽKÚYŒMLZYÚMKžŒš[‘K˜ÜTßJK‹šœÞ
œ™XÝ‹ÞŒLNŒÌÚYŒMLZYÚŒLLžŒËš[ˆ››Û™H‹Ý›ÚÙN‘Kš[šËÝ›ÚÙUÚYŒKÜXÚ]N‹ŒßJK‹šœÞ
^‹ÞŽKNŒ‹^[˜ÚÜŽˆ›ZYH‹›ÛÚ^™NŒL‹›ÛÙZYÚŒš[‘Kš[šËÚ[™[ŽˆÛÛ\]HÝXœÞ\Ý[HŸJK‹šœÞ
^‹ÞŽKNŒL^[˜ÚÜŽˆ›ZYH‹›ÛÚ^™NŒLš[‘K›]]Ú[™[Žˆ‘ÔH
ÈÔH›Ù\ÈŸJW_JK‹šœÞ
œ™XÝ‹ÞŒLNŒMÌÚYŒMLZYÚŒžŒËš[‘KœÝ˜ÔËÝ›ÚÙN‘KœÝ˜ËÝ›ÚÙUÚYŒK_JK‹šœÞ
^‹ÞŽKNŒŒ^[˜ÚÜŽˆ›ZYH‹›ÛÚ^™NŒL‹›ÛÙZYÚŒš[‘Kš[šËÚ[™[Žˆ”Ù\šXÙHÝXœÞ\Ý[HŸJK‹šœÞ
›[™H‹ÞNŒMŒLNŽKŽŒLLŽŒMÝ›ÚÙN‘K›‹Ý›ÚÙUÚYŒËÛ\ÜÓ˜[YNˆ™›ÝÈŸJK‹šœÞ
^‹ÞŒNNŒL›ÛÚ^™NŽKKš[‘K›‹Ú[™[Žˆ“ˆÜXØ[ŸJK‹šœÞ
›[™H‹ÞNŒMŒLNŒŒŽŒLLŽŒMŒÝ›ÚÙN‘K›‹Ý›ÚÙUÚYŒ‹Û\ÜÓ˜[YNˆ™›ÝÈŸJK‹šœÞ
œ™XÝ‹ÞŒLNŒLLÚYŒLLZYÚÌžŒËš[‘K›”ËÝ›ÚÙN‘K›‹Ý›ÚÙUÚYŒK_JK‹šœÞ
^‹ÞŒÌKNŒM‹^[˜ÚÜŽˆ›ZYH‹›ÛÚ^™NŒL‹›ÛÙZYÚŒš[‘Kš[šËÚ[™[Žˆ”Û[™ÜÚÝŸJK‹šœÞ
^‹ÞŒÌKNŒMMË^[˜ÚÜŽˆ›ZYH‹›ÛÚ^™NŒLš[‘K›]]Ú[™[Žˆ™˜YÛÛ™›H˜XœšXÈŸJK‹šœÞ
›[™H‹ÞNŒÍŒLNŒLÌŽÌLŽŽÝ›ÚÙN‘KœÝËÝ›ÚÙUÚYŒËÛ\ÜÓ˜[YNˆ™›ÝÈŸJK‹šœÞ
›[™H‹ÞNŒÍŒLNŒMŒŽÌLŽŒŒŒÝ›ÚÙN‘KœÝËÝ›ÚÙUÚYŒËÛ\ÜÓ˜[YNˆ™›ÝÈŸJK‹šœÞÊ™È‹ØÛ\ÜÓ˜[YNˆš]‹‹‹œJ“Y]Y]HÙ\™\œÈ[™Hš[HÜ[œËÜ™X]\ËÝ]Ë[™\™XÝÜžHÜ\˜][ÛœÈŠKÚ[™[Ž–Ù‹šœÞ
œ™XÝ‹ÞÌNÚYŒŒZYÚŽžŒËš[‘KœÝÔËÝ›ÚÙN‘KœÝËÝ›ÚÙUÚYŒK_JK‹šœÞ
^‹ÞLÌNN^[˜ÚÜŽˆ›ZYH‹›ÛÚ^™NŒL‹›ÛÙZYÚŒš[‘Kš[šËÚ[™[ŽˆŒMˆY]Y]HÙ\™\œÈ
QÊHŸJK\œ˜^K™œ›ÛJÛ[™ÝŒMŸK
KÊOO™‹šœÞ
œ™XÝ‹ÞŠÜÊŒLKKNÌ‹ÚYŽZYÚŒÌžŒKš[‘KœÝËÜXÚ]N‹ŽKÊJW_JK‹šœÞÊ™È‹ØÛ\ÜÓ˜[YNˆš]‹‹‹œJŒÍÌÔÔÜÈÙ\™Hš[H]H[ˆ\˜[[0­ÈËŽ‹ÜÈYÙÜ™YØ]H™XY0­È‹ˆ‹ÜÈÜš]HŠKÚ[™[Ž–Ù‹šœÞ
œ™XÝ‹ÞÌNŒMLÚYŒŒZYÚŒLÌžŒËš[‘KœÝÔËÝ›ÚÙN‘KœÝËÝ›ÚÙUÚYŒK_JK‹šœÞ
^‹ÞLÌNŒMŽ^[˜ÚÜŽˆ›ZYH‹›ÛÚ^™NŒL‹›ÛÙZYÚŒš[‘Kš[šËÚ[™[ŽˆŒÍÌØš™XÝÝÜ˜YÙHÙ\™\œÈ
ÔÔÊHŸJK\œ˜^K™œ›ÛJÛ[™ÝŒÍÌK
KÊOO™‹šœÞ
œ™XÝ‹Þ
ÜÉLÍÊKNŒMÎ
ÓX]™›ÛÜŠËÌÍÊJŽKÚYŒËKZYÚËš[‘KœÝËÜXÚ]N‹ÌŸKÊJW_JK‹šœÞ
^‹ÞLÌNŒÌ^[˜ÚÜŽˆ›ZYH‹›ÛÚ^™NŒLKK›ÛÙZYÚŒš[‘KœÝËÚ[™[Žˆˆ[Y›\Ú0­ÈHSÔÈ
ÚPˆ˜[™ÛJHŸJKÖÈ”™XY‹ËŽKÈ•Üš]H‹‹—WK›X\

ÚK×KŠOO™‹šœÞÊ™È‹ØÚ[™[Ž–Ù‹šœÞ
^‹ÞŒLNŒÌ
ÜŠŒŒ‹›ÛÚ^™NŒLKš[‘K›]]Ú[™[Žš_JK‹šœÞ
œ™XÝ‹ÞLNŒNJÜŠŒŒ‹ÚYŒÌZYÚŒMKš[‘K˜XÚßJK‹šœÞ
œ™XÝ‹ÞLNŒNJÜŠŒŒ‹ÚYŒÌ
œËÎZYÚŒMKš[‘KœÝËÝ[NžÝ˜[œÙ›Ü›P›Þˆ™š[X›Þ‹˜[œÙ›Ü›SÜšYÚ[Žˆ›Y‹[š[X][ÛŽ˜Ü›ÝÈŽ\ÈÝXšXËX™^šY\ŠŒ‹ËŒ‹JH	ÜŠ‹Œ_\È›Ý_JK‹šœÞÊ^‹ÞMŠÌÌ
œËÎNŒÌJÜŠŒŒ‹›ÛÚ^™NŒLK›ÛÙZYÚŒš[‘Kš[šË›Û˜[Z[Nˆ’P“H^[Û›È‹Ú[™[Ž–ÜËˆ‹ÜÈ—_JW_KJJK‹šœÞ
œÝ[H‹ØÚ[™[ŽˆÙ^Yœ˜[Y\ÈÜ›ÝÞÙœ›Û^Ý˜[œÙ›Ü›NœØØ[V

_]ÞÝ˜[œÙ›Ü›NœØØ[V
J__HŸJW_J_JW_JKÚYN™‹šœÞÊ‹‘œ˜YÛY[ØÚ[™[Ž–Ù‹šœÞÊX›H‹ØÛ\ÜÓ˜[YNˆœÜXÈ‹Ú[™[Ž–Ù‹šœÞ
XY‹ØÚ[™[Ž™‹šœÞÊˆ‹ØÚ[™[Ž–Ù‹šœÞ
‹ØÚ[™[Žˆ“Y]šXÈŸJK‹šœÞ
‹ØÚ[™[Žˆ•˜[YHŸJW_J_JK‹šœÞÊ›ÙH‹ØÚ[™[Ž–Ù‹šœÞÊˆ‹ØÚ[™[Ž–Ù‹šœÞ
‹ØÚ[™[Žˆ“YYXHŸJK‹šœÞ
‹ØÚ[™[Žˆ[Y›\ÚŸJW_JK‹šœÞÊˆ‹ØÚ[™[Ž–Ù‹šœÞ
‹ØÚ[™[ŽˆØ\XÚ]HŸJK‹šœÞ
‹ØÛ\ÜÓ˜[YNˆ›[H‹Ú[™[ŽˆˆŸJW_JK‹šœÞÊˆ‹ØÚ[™[Ž–Ù‹šœÞ
‹ØÚ[™[ŽˆYÙÜ™YØ]H™XYŸJK‹šœÞ
‹ØÛ\ÜÓ˜[YNˆ›[H‹Ú[™[ŽˆËŽ‹ÜÈŸJW_JK‹šœÞÊˆ‹ØÚ[™[Ž–Ù‹šœÞ
‹ØÚ[™[ŽˆYÙÜ™YØ]HÜš]HŸJK‹šœÞ
‹ØÛ\ÜÓ˜[YNˆ›[H‹Ú[™[Žˆ‹ˆ‹ÜÈŸJW_JK‹šœÞÊˆ‹ØÚ[™[Ž–Ù‹šœÞ
‹ØÚ[™[Žˆ”˜[™ÛHKÓÈŸJK‹šœÞ
‹ØÛ\ÜÓ˜[YNˆ›[H‹Ú[™[ŽˆZ[[ÛˆSÔÈ
ÚPŠHŸJW_JK‹šœÞÊˆ‹ØÚ[™[Ž–Ù‹šœÞ
‹ØÚ[™[Žˆ“Y]Y]HÙ\™\œÈ
QÊHŸJK‹šœÞ
‹ØÛ\ÜÓ˜[YNˆ›[H‹Ú[™[ŽˆŒMˆŸJW_JK‹šœÞÊˆ‹ØÚ[™[Ž–Ù‹šœÞ
‹ØÚ[™[Žˆ“Øš™XÝÝÜ˜YÙHÙ\™\œÈ
ÔÔÊHŸJK‹šœÞ
‹ØÛ\ÜÓ˜[YNˆ›[H‹Ú[™[ŽˆŒÍÌŸJW_JK‹šœÞÊˆ‹ØÚ[™[Ž–Ù‹šœÞÊ‹ØÚ[™[Ž–È]™È™XY\ˆÔÔÈ‹‹šœÞ
‹ßJW_JK‹šœÞ
‹ØÛ\ÜÓ˜[YNˆ›[H‹Ú[™[Žˆ¸¢bŒHÐ‹ÜÈŸJW_JW_JW_JK‹šœÞ
‹ØÚ[™[Žˆ’ÝÈÈ™XY]ŸJK‹šœÞÊœ‹ØÚ[™[Ž–Ù‹šœÞ
˜ˆ‹ØÚ[™[Žˆ“Y]Y]HÙ\™\œÈŸJKˆ[™H˜[Y\ÜXÙHÛÜšÈÝXÚ\ÈÜ[š[™Èš[\È[™\Ý[™È\™XÝÜšY\Ëˆ‹‹šœÞ
˜ˆ‹ØÚ[™[Žˆ“ÔÔÜÈŸJKˆ[Ý™Hš[H]Kˆ\™ÙH\˜[[™XYÈ[™Üš]\È\™HÜ™XYXÜ›ÜÜÈX[žHÔÔÜÎÈÛÜšÛØYÈÛZ[˜]YžHZ[[ÛœÈÙˆÛX[š[\ÈÝ™\ÜÈY]Y]H[œÝXYˆ—_JK‹šœÞ
œ‹ØÚ[™[Žˆ•H\˜Ú]XÝ\™HYÙHØ^\ÈˆØX›\È[ÛÈÛÛ›™XÝHÛÛ\]KKÓË[™Ù\šXÙHÝXœÞ\Ý[\ÎÈ\ÈXYÜ˜[HÚÝÜÈ]™[][ÛœÚ\ØÚ[X]XØ[KˆŸJK‹šœÞ
KØÚ[™[Žˆ”›ÝYÚ\š]™YÛÛ\\š\ÛÛŽˆËŽ‹ÜÈ0íÈÍÌÔÔÜÈ8¢bŒHÐ‹ÜÈ\ˆÔÔÈÛˆ]™\˜YÙKˆ]\È[ˆYÙÜ™YØ]H]™\˜YÙK›ÝHX›\ÚY\‹\Ù\™\ˆ[Z]ˆŸJW_J_J_XÛÛœÝÐOVÞÚYˆ›Ý™\šY]È‹X™[ˆ“Ý™\šY]È‹Î‘Kš[šßKÚYˆšY\ˆ‹X™[ˆ”\ÚXØ[Y\˜\˜ÚH‹Î‘K™Ü_KÚYˆ›™]‹X™[ˆ‘˜YÛÛ™›H™]ÛÜšÈ‹Î‘K›ŸKÚYˆ››ÙH‹X™[ˆ’[œÚYHH›ÙH‹Î‘K˜Ü_KÚYˆœÝÈ‹X™[ˆ”ÝÜ˜YÙH‹Î‘KœÝßWKÐOVÞÝŽˆŒKÎLˆ‹ˆ‘ÔKXXØÙ[\˜]Y›Ù\È‹Î‘K™Ü_KÝŽˆŒËÌˆ‹ˆÔK[Û›H›Ù\È‹Î‘K˜Ü_KÝŽˆËMŽ‹ˆ“•’QPHLLÔ\È‹Î‘K™ÜKˆ™\š]™YˆKÎLˆ0åÈŸKÝŽˆŽKHˆ‹ˆ‘ÔHXZÈ”0­ÈMˆ”[œÛÜˆ‹Î‘K™Ü_KÝŽˆŒMKˆ‹ˆÔH\][ÛˆXZÈ”‹Î‘K˜Ü_KÝŽˆˆ‹ˆ˜[Y›\ÚØÜ˜]Ú0­ÈËŽ‹ÜÈ™XY‹Î‘KœÝßWNÙ[˜Ý[ÛˆJ
^ØÛÛœÝÚK×ORË\ÙTÝ]J›Ý™\šY]ÈŠKÜ‹×ORË\ÙTÝ]J™ÜHŠNÜ™]\›ˆ‹šœÞÊ™]ˆ‹ØÛ\ÜÓ˜[YNˆ›Z[‹ZVÌLšH‹Ú[™[Ž–Ù‹šœÞ
šXY\ˆ‹ØÛ\ÜÓ˜[YNˆ˜™Ë\ÚYX˜\ˆ^\ÚYX˜\‹Y›Ü™YÜ›Ý[™‹Ú[™[Ž™‹šœÞÊ™]ˆ‹ØÛ\ÜÓ˜[YNˆ›^X]]È›^X^]ËVÌMH›^]Ü˜\][\ËXÙ[\ˆØ\^MØ\^KLHMKL‹H‹Ú[™[Ž–Ù‹šœÞÊ™]ˆ‹ØÛ\ÜÓ˜[YNˆ™›^][\ËXÙ[\ˆØ\L‹H‹Ú[™[Ž–Ù‹šœÞÊœÝ™È‹ÝÚYˆŒŒˆ‹ZYÚˆŒŒˆ‹šY]Ð›ÞˆŒŒˆŒˆ‹˜\šXKZY[ˆŽˆLÚ[™[Ž–Ù‹šœÞ
œ™XÝ‹ÞˆŒH‹NˆŒH‹ÚYˆŽH‹ZYÚˆŽH‹š[‘K™Ü_JK‹šœÞ
œ™XÝ‹ÞˆŒLˆ‹NˆŒH‹ÚYˆŽH‹ZYÚˆŽH‹š[‘K˜Ü_JK‹šœÞ
œ™XÝ‹ÞˆŒH‹NˆŒLˆ‹ÚYˆŽH‹ZYÚˆŽH‹š[‘K›ŸJK‹šœÞ
œ™XÝ‹ÞˆŒLˆ‹NˆŒLˆ‹ÚYˆŽH‹ZYÚˆŽH‹š[‘KœÝJW_JK‹šœÞÊšH‹ØÛ\ÜÓ˜[YNˆ™›ÛXÛÛ™^VÌMÜH›Û\Ù[ZX›Û˜XÚÚ[™Ë]YÚ‹Ú[™[Ž–È”\›]]\ˆ‹‹šœÞ
œÜ[ˆ‹ØÛ\ÜÓ˜[YNˆ™›Û[›Ü›X[^VÈØNXŒ˜WH‹Ú[™[Žˆ‘šY[ÝZYHŸJW_JW_JK‹šœÞ
œÜ[ˆ‹ØÛ\ÜÓ˜[YNˆ^VÌLœH^VÈØNXŒ˜WH‹Ú[™[Žˆ’HÜ˜^HV
Ú\ÝJH]‘T”ÐÈ0­È]\›ÙÙ[™[Ý\ÈÔH
ÈÔH0­ÈÛ[™ÜÚÝLH˜YÛÛ™›HŸJK‹šœÞÊ˜H‹È™]K]\ÝYŽˆ›[šË\ÛÝ\˜ÙH‹™YŽžK\™Ù]ˆ—Ø›[šÈ‹™[ˆ››ÛÜ[™\ˆ›Ü™Y™\œ™\ˆ‹Û\ÜÓ˜[YNˆ›[X]]È›^][\ËXÙ[\ˆØ\LH›Û[[Û›È^VÌLK\H^VÈÙŒHÝ™\Ž[™\›[™H‹Ú[™[Ž–È”ÛÝ\˜ÙNˆ‘T”ÐÈØÜÈ‹‹šœÞ
KØÛ\ÜÓ˜[YNˆšLËHËLËHŸJW_JW_J_JK‹šœÞÊ™]ˆ‹ØÛ\ÜÓ˜[YNˆ›^X]]ÈX^]ËVÌMHLÈÛNœM‹Ú[™[Ž–Ù‹šœÞ
™]ˆ‹ØÛ\ÜÓ˜[YNˆ›]LÈÜšYÜšYXÛÛËLˆØ\\Ý™\™›ÝËZY[ˆ›Ý[™YVÍH›Ü™\ˆ›Ü™\‹XØ\™X›Ü™\ˆ™ËXØ\™X›Ü™\ˆÛN™ÜšYXÛÛËLÈÎ™ÜšYXÛÛËMˆ‹Ú[™[ŽÐK›X\

Ë
OO™‹šœÞÊ™]ˆ‹È™]K]\ÝYŽ˜Ý]IÙXÛ\ÜÓ˜[YNˆœ™[]]™H™ËXØ\™LÈKLˆ‹Ú[™[Ž–Ù‹šœÞ
œÜ[ˆ‹ØÛ\ÜÓ˜[YNˆ˜XœÛÛ]HYLÜLY[ËVÌÜH‹Ý[NžØ˜XÚÙÜ›Ý[™˜Ë˜ß_JK‹šœÞ
™]ˆ‹ØÛ\ÜÓ˜[YNˆ›[H^VÌN\H›Û\Ù[ZX›ÛXY[™Ë]YÚ‹Ú[™[Ž˜ËŸJK‹šœÞ
™]ˆ‹ØÛ\ÜÓ˜[YNˆ^VÌLK\HXY[™Ë\ÛYÈ^[]]YY›Ü™YÜ›Ý[™‹Ú[™[Ž˜Ë›JKË™	‰™‹šœÞÊ™]ˆ‹ØÛ\ÜÓ˜[YNˆ™›Û[[Û›È^VÌLH^VÈÎMH‹Ú[™[Ž–ÈŠ‹Ë™ŠH—_JW_K
J_JK‹šœÞ
›˜]ˆ‹ØÛ\ÜÓ˜[YNˆœÝXÚÞHÜL‹LŒ[^LÈ]LÈÝ™\™›ÝË^X]]È™ËX˜XÚÙÜ›Ý[™ÎLLÈ˜XÚÙ›ÜX›\ˆÛN‹[^MÛNœM‹Ú[™[Ž™‹šœÞ
™]ˆ‹ØÛ\ÜÓ˜[YNˆ™›^Z[‹]Ë[X^Ø\L›Ü™\‹Xˆ›Ü™\‹X›Ü™\ˆ‹Ú[™[ŽÐK›X\

Ë
OOžØÛÛœÝZOOOXËšYÜ™]\›ˆ‹šœÞÊ˜]Ûˆ‹È™]K]\ÝYŽ˜X‹IØËšYXÛÛXÚÎŠ
OOœÊËšY
KÛ\ÜÓ˜[YN˜™[]]™H›^][\ËXÙ[\ˆØ\LˆLÈKLˆ^VÌL‹\H˜[œÚ][Û‹XÛÛÜœÈ	ÚÈ™›Û\Ù[ZX›Û^Y›Ü™YÜ›Ý[™Žˆ^[]]YY›Ü™YÜ›Ý[™Ý™\Ž^Y›Ü™YÜ›Ý[™ŸXÚ[™[Ž–Ù‹šœÞ
œÜ[ˆ‹ØÛ\ÜÓ˜[YNˆ™›Û[[Û›È^VÌL\HÜXÚ]KMŒ‹Ú[™[Ž”Ýš[™Ê
ÌJKœYÝ\
‹ŒŠ_JKË›X™[	‰™‹šœÞ
œ‹œÜ[‹Û^[Ý]YˆX˜˜\ˆ‹Û\ÜÓ˜[YNˆ˜XœÛÛ]H[œÙ]^LX›ÝÛK\VÌœH‹Ý[NžØ˜XÚÙÜ›Ý[™˜Ë˜ß_JW_KËšY
_J_J_JK‹šœÞ
›XZ[ˆ‹ØÛ\ÜÓ˜[YNˆœKLÈ‹Ú[™[Ž™‹šœÞ
‹Û[ÙNˆØZ]‹Ú[™[Ž™‹šœÞÊœ‹™]‹Ú[š]X[žÛÜXÚ]NŒNK[š[X]NžÛÜXÚ]NŒKNŒK^]žÛÜXÚ]NŒK˜[œÚ][ÛŽžÙ\˜][ÛŽ‹ŒMŸKÚ[™[Ž–ÚOOOH›Ý™\šY]È‰‰™‹šœÞ
ÐKßJKOOOHšY\ˆ‰‰™‹šœÞ
KÛÜ[“›ÙN˜ÏOžÛÊÊKÊ››ÙHŠ__JKOOOH›™]‰‰™‹šœÞ
KßJKOOOH››ÙH‰‰™‹šœÞ
PKÝ\Nœ‹Ù]\N›ßJKOOOHœÝÈ‰‰™‹šœÞ
KßJW_KJ_J_JK‹šœÞÊ™›ÛÝ\ˆ‹ØÛ\ÜÓ˜[YNˆ™›^›^]Ü˜\Ø\^MØ\^KLH›Ü™\‹]›Ü™\‹X›Ü™\ˆ‹MHL‹H^VÌLK\H^[]]YY›Ü™YÜ›Ý[™‹Ú[™[Ž–Ù‹šœÞ
œÜ[ˆ‹ØÚ[™[Ž‰ÐZ[œ›ÛHHX›XÈ‘T”ÐÈ”\›]]\ˆ\˜Ú]XÝ\™HˆYÙKˆXYÜ˜[\È\™HYXØ][Û˜[ØÚ[X]XÜË›Ý[™Ú[™Y\š[™È˜]Ú[™ÜË‰ßJK‹šœÞ
œÜ[ˆ‹ØÚ[™[Žˆ’[\‹YÜ›Ý\Ú\š[™Ë›Ý][™ÈÛXÞK[™KÓÈ[™Ù\šXÙHÜ›Ý\ÛÝ[È\™H›ÝX›\ÚYÈÜÙH\È\™HØÚ[X]XËˆŸJK‹šœÞ
˜H‹Ú™YŽžK\™Ù]ˆ—Ø›[šÈ‹™[ˆ››ÛÜ[™\ˆ›Ü™Y™\œ™\ˆ‹Û\ÜÓ˜[YNˆ^VÈÌØ˜WHÝ™\Ž[™\›[™H‹™]K]\ÝYŽˆ›[šË\ÛÝ\˜ÙKY›ÛÝ\ˆ‹Ú[™[Žˆ™ØÜË›™\œØË™ÛÝ‹ÜÞ\Ý[\ËÜ\›]]\‹Ø\˜Ú]XÝ\™HŸJW_JW_JK‹šœÞ
KßJW_J_Y[˜Ý[ÛˆÞJJ^ÚYŠH[œÝ[˜Ù[Ùˆ\œ›ÜŠ\™]\›ˆNÚYŠ\[ÙˆOOHœÝš[™ÈŠ\™]\›ˆ™]È\œ›ÜŠJNÝž^Ü™]\›ˆ™]È\œ›ÜŠ”ÓÓ‹œÝš[™ÚYžJJJ_XØ]ÚÜ™]\›ˆ™]È\œ›ÜŠÝš[™ÊJJ__Y[˜Ý[ÛˆJÙ\œ›ÜŽšK™\Ù]\œ›ÜŽœßJ^Ü™]\›ˆ‹šœÞ
™]ˆ‹ØÛ\ÜÓ˜[YNˆ›Z[‹Z\ØÜ™Y[ˆËY[›^][\ËXÙ[\ˆ\ÝYžKXÙ[\ˆ™ËYÜ˜^KMLMˆ‹Ú[™[Ž™‹šœÞÊ™]ˆ‹ØÛ\ÜÓ˜[YNˆ›X^]Ë[ÈËY[^XÙ[\ˆ‹Ú[™[Ž–Ù‹šœÞ
šH‹ØÛ\ÜÓ˜[YNˆ^^›Û\Ù[ZX›Û^YÜ˜^KNL‹Ú[™[Žˆ”ÛÛY][™ÈÙ[Ü›Û™ÈŸJK‹šœÞ
œ‹ØÛ\ÜÓ˜[YNˆ›]Lˆ^\ÛH^YÜ˜^KMŒ‹Ú[™[Žˆ•\È\ÙˆH\][ˆ\œ›Ü‹ˆH™\ÝÙˆH\\ÈÝ[[›š[™ËˆŸJK[‹šœÞ
˜]Ûˆ‹Ý\Nˆ˜]Ûˆ‹ÛÛXÚÎœËÛ\ÜÓ˜[YNˆ›]M›Ý[™Y™ËYÜ˜^KNLMKLˆ^\ÛH^]Ú]HÝ™\Ž˜™ËYÜ˜^KMÌ‹Ú[™[Žˆ•žHYØZ[ˆŸJW_J_J_XÛ\ÜÈÐH^[™ÈËÛÛ\Û™[ÜÝ]O^Ù\œ›ÜŽ›[NÜÝ]XÈÙ]\š]™YÝ]Qœ›ÛQ\œ›ÜŠÊ^Ü™]\›žÙ\œ›ÜŽ‘ÞJÊ__XÛÛ\Û™[YØ]Ú
ËŠ^ØÛÛœÛÛK™\œ›ÜŠ‘\œ›Ü›Ý[™\žHØ]YÚ[ˆ\œ›ÜŽˆ‹ÞJÊK‹˜ÛÛ\Û™[ÝXÚÊ_XÛÛ\Û™[Y\]JÊ^Ý\ËœÝ]K™\œ›ÜˆOO[[	‰œËœ™\Ù]Ù^HOO]\Ëœ›ÜËœ™\Ù]Ù^I‰\Ëœ™\Ù]\œ›ÜŠ
_\™\Ù]\œ›ÜJ
OOžÝ\ËœÙ]Ý]JÙ\œ›ÜŽ›[J_NÜ™[™\Š
^ØÛÛœÝÙ\œ›ÜŽœßO]\ËœÝ]NÚYŠÏOO[[
\™]\›ˆ\Ëœ›ÜË˜Ú[™[ŽØÛÛœÝ]\Ëœ›ÜË‘˜[˜XÚÐÛÛ\Û™[ÏÓNÜ™]\›ˆ‹šœÞ
‹Ù\œ›ÜŽœË™\Ù]\œ›ÜŽ\Ëœ™\Ù]\œ›ÜŸJ__[ŒK˜Ü™X]T›ÛÝ
ØÝ[Y[™Ù][[Y[žRY
œ›ÛÝŠKÛÛØ]YÚ\œ›ÜŽŠKÊOOžØÛÛœÛÛK™\œ›ÜŠKË˜ÛÛ\Û™[ÝXÚÊ__JKœ™[™\Š‹šœÞ
ÐKØÚ[™[Ž™‹šœÞ
KßJ_JJNÂ