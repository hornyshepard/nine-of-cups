(()=>{var Kw=Object.create;var ed=Object.defineProperty;var Qw=Object.getOwnPropertyDescriptor;var Zw=Object.getOwnPropertyNames;var Jw=Object.getPrototypeOf,$w=Object.prototype.hasOwnProperty;var td=(e=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(e,{get:(t,n)=>(typeof require<"u"?require:t)[n]}):e)(function(e){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')});var ja=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}},eT=(e,t)=>{for(var n in t)ed(e,n,{get:t[n],enumerable:!0})},tT=(e,t,n,a)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of Zw(t))!$w.call(e,i)&&i!==n&&ed(e,i,{get:()=>t[i],enumerable:!(a=Qw(t,i))||a.enumerable});return e};var Ye=(e,t,n)=>(n=e!=null?Kw(Jw(e)):{},tT(t||!e||!e.__esModule?ed(n,"default",{value:e,enumerable:!0}):n,e));var jp=ja($e=>{"use strict";var id=Symbol.for("react.transitional.element"),nT=Symbol.for("react.portal"),aT=Symbol.for("react.fragment"),iT=Symbol.for("react.strict_mode"),rT=Symbol.for("react.profiler"),oT=Symbol.for("react.consumer"),lT=Symbol.for("react.context"),sT=Symbol.for("react.forward_ref"),uT=Symbol.for("react.suspense"),cT=Symbol.for("react.memo"),qp=Symbol.for("react.lazy"),fT=Symbol.for("react.activity"),Gp=Symbol.iterator;function dT(e){return e===null||typeof e!="object"?null:(e=Gp&&e[Gp]||e["@@iterator"],typeof e=="function"?e:null)}var Xp={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Ip=Object.assign,Wp={};function yo(e,t,n){this.props=e,this.context=t,this.refs=Wp,this.updater=n||Xp}yo.prototype.isReactComponent={};yo.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};yo.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Yp(){}Yp.prototype=yo.prototype;function rd(e,t,n){this.props=e,this.context=t,this.refs=Wp,this.updater=n||Xp}var od=rd.prototype=new Yp;od.constructor=rd;Ip(od,yo.prototype);od.isPureReactComponent=!0;var Up=Array.isArray;function ad(){}var zt={H:null,A:null,T:null,S:null},Vp=Object.prototype.hasOwnProperty;function ld(e,t,n){var a=n.ref;return{$$typeof:id,type:e,key:t,ref:a!==void 0?a:null,props:n}}function hT(e,t){return ld(e.type,t,e.props)}function sd(e){return typeof e=="object"&&e!==null&&e.$$typeof===id}function mT(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var Np=/\/+/g;function nd(e,t){return typeof e=="object"&&e!==null&&e.key!=null?mT(""+e.key):t.toString(36)}function pT(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(ad,ad):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function vo(e,t,n,a,i){var r=typeof e;(r==="undefined"||r==="boolean")&&(e=null);var o=!1;if(e===null)o=!0;else switch(r){case"bigint":case"string":case"number":o=!0;break;case"object":switch(e.$$typeof){case id:case nT:o=!0;break;case qp:return o=e._init,vo(o(e._payload),t,n,a,i)}}if(o)return i=i(e),o=a===""?"."+nd(e,0):a,Up(i)?(n="",o!=null&&(n=o.replace(Np,"$&/")+"/"),vo(i,t,n,"",function(c){return c})):i!=null&&(sd(i)&&(i=hT(i,n+(i.key==null||e&&e.key===i.key?"":(""+i.key).replace(Np,"$&/")+"/")+o)),t.push(i)),1;o=0;var l=a===""?".":a+":";if(Up(e))for(var s=0;s<e.length;s++)a=e[s],r=l+nd(a,s),o+=vo(a,t,n,r,i);else if(s=dT(e),typeof s=="function")for(e=s.call(e),s=0;!(a=e.next()).done;)a=a.value,r=l+nd(a,s++),o+=vo(a,t,n,r,i);else if(r==="object"){if(typeof e.then=="function")return vo(pT(e),t,n,a,i);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return o}function _u(e,t,n){if(e==null)return e;var a=[],i=0;return vo(e,a,"","",function(r){return t.call(n,r,i++)}),a}function gT(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var Hp=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},bT={map:_u,forEach:function(e,t,n){_u(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return _u(e,function(){t++}),t},toArray:function(e){return _u(e,function(t){return t})||[]},only:function(e){if(!sd(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};$e.Activity=fT;$e.Children=bT;$e.Component=yo;$e.Fragment=aT;$e.Profiler=rT;$e.PureComponent=rd;$e.StrictMode=iT;$e.Suspense=uT;$e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=zt;$e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return zt.H.useMemoCache(e)}};$e.cache=function(e){return function(){return e.apply(null,arguments)}};$e.cacheSignal=function(){return null};$e.cloneElement=function(e,t,n){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var a=Ip({},e.props),i=e.key;if(t!=null)for(r in t.key!==void 0&&(i=""+t.key),t)!Vp.call(t,r)||r==="key"||r==="__self"||r==="__source"||r==="ref"&&t.ref===void 0||(a[r]=t[r]);var r=arguments.length-2;if(r===1)a.children=n;else if(1<r){for(var o=Array(r),l=0;l<r;l++)o[l]=arguments[l+2];a.children=o}return ld(e.type,i,a)};$e.createContext=function(e){return e={$$typeof:lT,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:oT,_context:e},e};$e.createElement=function(e,t,n){var a,i={},r=null;if(t!=null)for(a in t.key!==void 0&&(r=""+t.key),t)Vp.call(t,a)&&a!=="key"&&a!=="__self"&&a!=="__source"&&(i[a]=t[a]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var l=Array(o),s=0;s<o;s++)l[s]=arguments[s+2];i.children=l}if(e&&e.defaultProps)for(a in o=e.defaultProps,o)i[a]===void 0&&(i[a]=o[a]);return ld(e,r,i)};$e.createRef=function(){return{current:null}};$e.forwardRef=function(e){return{$$typeof:sT,render:e}};$e.isValidElement=sd;$e.lazy=function(e){return{$$typeof:qp,_payload:{_status:-1,_result:e},_init:gT}};$e.memo=function(e,t){return{$$typeof:cT,type:e,compare:t===void 0?null:t}};$e.startTransition=function(e){var t=zt.T,n={};zt.T=n;try{var a=e(),i=zt.S;i!==null&&i(n,a),typeof a=="object"&&a!==null&&typeof a.then=="function"&&a.then(ad,Hp)}catch(r){Hp(r)}finally{t!==null&&n.types!==null&&(t.types=n.types),zt.T=t}};$e.unstable_useCacheRefresh=function(){return zt.H.useCacheRefresh()};$e.use=function(e){return zt.H.use(e)};$e.useActionState=function(e,t,n){return zt.H.useActionState(e,t,n)};$e.useCallback=function(e,t){return zt.H.useCallback(e,t)};$e.useContext=function(e){return zt.H.useContext(e)};$e.useDebugValue=function(){};$e.useDeferredValue=function(e,t){return zt.H.useDeferredValue(e,t)};$e.useEffect=function(e,t){return zt.H.useEffect(e,t)};$e.useEffectEvent=function(e){return zt.H.useEffectEvent(e)};$e.useId=function(){return zt.H.useId()};$e.useImperativeHandle=function(e,t,n){return zt.H.useImperativeHandle(e,t,n)};$e.useInsertionEffect=function(e,t){return zt.H.useInsertionEffect(e,t)};$e.useLayoutEffect=function(e,t){return zt.H.useLayoutEffect(e,t)};$e.useMemo=function(e,t){return zt.H.useMemo(e,t)};$e.useOptimistic=function(e,t){return zt.H.useOptimistic(e,t)};$e.useReducer=function(e,t,n){return zt.H.useReducer(e,t,n)};$e.useRef=function(e){return zt.H.useRef(e)};$e.useState=function(e){return zt.H.useState(e)};$e.useSyncExternalStore=function(e,t,n){return zt.H.useSyncExternalStore(e,t,n)};$e.useTransition=function(){return zt.H.useTransition()};$e.version="19.2.6"});var fn=ja((v_,Kp)=>{"use strict";Kp.exports=jp()});var rg=ja(Gt=>{"use strict";function dd(e,t){var n=e.length;e.push(t);e:for(;0<n;){var a=n-1>>>1,i=e[a];if(0<Ru(i,t))e[a]=t,e[n]=i,n=a;else break e}}function Ka(e){return e.length===0?null:e[0]}function Lu(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;e:for(var a=0,i=e.length,r=i>>>1;a<r;){var o=2*(a+1)-1,l=e[o],s=o+1,c=e[s];if(0>Ru(l,n))s<i&&0>Ru(c,l)?(e[a]=c,e[s]=n,a=s):(e[a]=l,e[o]=n,a=o);else if(s<i&&0>Ru(c,n))e[a]=c,e[s]=n,a=s;else break e}}return t}function Ru(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}Gt.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(Qp=performance,Gt.unstable_now=function(){return Qp.now()}):(ud=Date,Zp=ud.now(),Gt.unstable_now=function(){return ud.now()-Zp});var Qp,ud,Zp,ci=[],Gi=[],vT=1,Aa=null,kn=3,hd=!1,Bl=!1,Pl=!1,md=!1,eg=typeof setTimeout=="function"?setTimeout:null,tg=typeof clearTimeout=="function"?clearTimeout:null,Jp=typeof setImmediate<"u"?setImmediate:null;function Cu(e){for(var t=Ka(Gi);t!==null;){if(t.callback===null)Lu(Gi);else if(t.startTime<=e)Lu(Gi),t.sortIndex=t.expirationTime,dd(ci,t);else break;t=Ka(Gi)}}function pd(e){if(Pl=!1,Cu(e),!Bl)if(Ka(ci)!==null)Bl=!0,So||(So=!0,xo());else{var t=Ka(Gi);t!==null&&gd(pd,t.startTime-e)}}var So=!1,Gl=-1,ng=5,ag=-1;function ig(){return md?!0:!(Gt.unstable_now()-ag<ng)}function cd(){if(md=!1,So){var e=Gt.unstable_now();ag=e;var t=!0;try{e:{Bl=!1,Pl&&(Pl=!1,tg(Gl),Gl=-1),hd=!0;var n=kn;try{t:{for(Cu(e),Aa=Ka(ci);Aa!==null&&!(Aa.expirationTime>e&&ig());){var a=Aa.callback;if(typeof a=="function"){Aa.callback=null,kn=Aa.priorityLevel;var i=a(Aa.expirationTime<=e);if(e=Gt.unstable_now(),typeof i=="function"){Aa.callback=i,Cu(e),t=!0;break t}Aa===Ka(ci)&&Lu(ci),Cu(e)}else Lu(ci);Aa=Ka(ci)}if(Aa!==null)t=!0;else{var r=Ka(Gi);r!==null&&gd(pd,r.startTime-e),t=!1}}break e}finally{Aa=null,kn=n,hd=!1}t=void 0}}finally{t?xo():So=!1}}}var xo;typeof Jp=="function"?xo=function(){Jp(cd)}:typeof MessageChannel<"u"?(fd=new MessageChannel,$p=fd.port2,fd.port1.onmessage=cd,xo=function(){$p.postMessage(null)}):xo=function(){eg(cd,0)};var fd,$p;function gd(e,t){Gl=eg(function(){e(Gt.unstable_now())},t)}Gt.unstable_IdlePriority=5;Gt.unstable_ImmediatePriority=1;Gt.unstable_LowPriority=4;Gt.unstable_NormalPriority=3;Gt.unstable_Profiling=null;Gt.unstable_UserBlockingPriority=2;Gt.unstable_cancelCallback=function(e){e.callback=null};Gt.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):ng=0<e?Math.floor(1e3/e):5};Gt.unstable_getCurrentPriorityLevel=function(){return kn};Gt.unstable_next=function(e){switch(kn){case 1:case 2:case 3:var t=3;break;default:t=kn}var n=kn;kn=t;try{return e()}finally{kn=n}};Gt.unstable_requestPaint=function(){md=!0};Gt.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=kn;kn=e;try{return t()}finally{kn=n}};Gt.unstable_scheduleCallback=function(e,t,n){var a=Gt.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?a+n:a):n=a,e){case 1:var i=-1;break;case 2:i=250;break;case 5:i=1073741823;break;case 4:i=1e4;break;default:i=5e3}return i=n+i,e={id:vT++,callback:t,priorityLevel:e,startTime:n,expirationTime:i,sortIndex:-1},n>a?(e.sortIndex=n,dd(Gi,e),Ka(ci)===null&&e===Ka(Gi)&&(Pl?(tg(Gl),Gl=-1):Pl=!0,gd(pd,n-a))):(e.sortIndex=i,dd(ci,e),Bl||hd||(Bl=!0,So||(So=!0,xo()))),e};Gt.unstable_shouldYield=ig;Gt.unstable_wrapCallback=function(e){var t=kn;return function(){var n=kn;kn=t;try{return e.apply(this,arguments)}finally{kn=n}}}});var lg=ja((x_,og)=>{"use strict";og.exports=rg()});var ug=ja(Gn=>{"use strict";var yT=fn();function sg(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Ui(){}var Pn={d:{f:Ui,r:function(){throw Error(sg(522))},D:Ui,C:Ui,L:Ui,m:Ui,X:Ui,S:Ui,M:Ui},p:0,findDOMNode:null},xT=Symbol.for("react.portal");function ST(e,t,n){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:xT,key:a==null?null:""+a,children:e,containerInfo:t,implementation:n}}var Ul=yT.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Du(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}Gn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Pn;Gn.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(sg(299));return ST(e,t,null,n)};Gn.flushSync=function(e){var t=Ul.T,n=Pn.p;try{if(Ul.T=null,Pn.p=2,e)return e()}finally{Ul.T=t,Pn.p=n,Pn.d.f()}};Gn.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,Pn.d.C(e,t))};Gn.prefetchDNS=function(e){typeof e=="string"&&Pn.d.D(e)};Gn.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var n=t.as,a=Du(n,t.crossOrigin),i=typeof t.integrity=="string"?t.integrity:void 0,r=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;n==="style"?Pn.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:a,integrity:i,fetchPriority:r}):n==="script"&&Pn.d.X(e,{crossOrigin:a,integrity:i,fetchPriority:r,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};Gn.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var n=Du(t.as,t.crossOrigin);Pn.d.M(e,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0})}}else t==null&&Pn.d.M(e)};Gn.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var n=t.as,a=Du(n,t.crossOrigin);Pn.d.L(e,n,{crossOrigin:a,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};Gn.preloadModule=function(e,t){if(typeof e=="string")if(t){var n=Du(t.as,t.crossOrigin);Pn.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0})}else Pn.d.m(e)};Gn.requestFormReset=function(e){Pn.d.r(e)};Gn.unstable_batchedUpdates=function(e,t){return e(t)};Gn.useFormState=function(e,t,n){return Ul.H.useFormState(e,t,n)};Gn.useFormStatus=function(){return Ul.H.useHostTransitionStatus()};Gn.version="19.2.6"});var dg=ja((w_,fg)=>{"use strict";function cg(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(cg)}catch(e){console.error(e)}}cg(),fg.exports=ug()});var Ey=ja(nf=>{"use strict";var hn=lg(),Gb=fn(),wT=dg();function Ee(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Ub(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Ms(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function Nb(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Hb(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function hg(e){if(Ms(e)!==e)throw Error(Ee(188))}function TT(e){var t=e.alternate;if(!t){if(t=Ms(e),t===null)throw Error(Ee(188));return t!==e?null:e}for(var n=e,a=t;;){var i=n.return;if(i===null)break;var r=i.alternate;if(r===null){if(a=i.return,a!==null){n=a;continue}break}if(i.child===r.child){for(r=i.child;r;){if(r===n)return hg(i),e;if(r===a)return hg(i),t;r=r.sibling}throw Error(Ee(188))}if(n.return!==a.return)n=i,a=r;else{for(var o=!1,l=i.child;l;){if(l===n){o=!0,n=i,a=r;break}if(l===a){o=!0,a=i,n=r;break}l=l.sibling}if(!o){for(l=r.child;l;){if(l===n){o=!0,n=r,a=i;break}if(l===a){o=!0,a=r,n=i;break}l=l.sibling}if(!o)throw Error(Ee(189))}}if(n.alternate!==a)throw Error(Ee(190))}if(n.tag!==3)throw Error(Ee(188));return n.stateNode.current===n?e:t}function qb(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=qb(e),t!==null)return t;e=e.sibling}return null}var Bt=Object.assign,ET=Symbol.for("react.element"),ku=Symbol.for("react.transitional.element"),Vl=Symbol.for("react.portal"),_o=Symbol.for("react.fragment"),Xb=Symbol.for("react.strict_mode"),Qd=Symbol.for("react.profiler"),Ib=Symbol.for("react.consumer"),vi=Symbol.for("react.context"),Wh=Symbol.for("react.forward_ref"),Zd=Symbol.for("react.suspense"),Jd=Symbol.for("react.suspense_list"),Yh=Symbol.for("react.memo"),Ni=Symbol.for("react.lazy"),$d=Symbol.for("react.activity"),MT=Symbol.for("react.memo_cache_sentinel"),mg=Symbol.iterator;function Nl(e){return e===null||typeof e!="object"?null:(e=mg&&e[mg]||e["@@iterator"],typeof e=="function"?e:null)}var AT=Symbol.for("react.client.reference");function eh(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===AT?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case _o:return"Fragment";case Qd:return"Profiler";case Xb:return"StrictMode";case Zd:return"Suspense";case Jd:return"SuspenseList";case $d:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case Vl:return"Portal";case vi:return e.displayName||"Context";case Ib:return(e._context.displayName||"Context")+".Consumer";case Wh:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Yh:return t=e.displayName||null,t!==null?t:eh(e.type)||"Memo";case Ni:t=e._payload,e=e._init;try{return eh(e(t))}catch{}}return null}var jl=Array.isArray,Ke=Gb.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,bt=wT.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Or={pending:!1,data:null,method:null,action:null},th=[],Ro=-1;function ei(e){return{current:e}}function vn(e){0>Ro||(e.current=th[Ro],th[Ro]=null,Ro--)}function Dt(e,t){Ro++,th[Ro]=e.current,e.current=t}var $a=ei(null),fs=ei(null),Zi=ei(null),fc=ei(null);function dc(e,t){switch(Dt(Zi,t),Dt(fs,e),Dt($a,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Sb(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Sb(t),e=cy(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}vn($a),Dt($a,e)}function Yo(){vn($a),vn(fs),vn(Zi)}function nh(e){e.memoizedState!==null&&Dt(fc,e);var t=$a.current,n=cy(t,e.type);t!==n&&(Dt(fs,e),Dt($a,n))}function hc(e){fs.current===e&&(vn($a),vn(fs)),fc.current===e&&(vn(fc),ws._currentValue=Or)}var bd,pg;function Lr(e){if(bd===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);bd=t&&t[1]||"",pg=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+bd+e+pg}var vd=!1;function yd(e,t){if(!e||vd)return"";vd=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(t){var d=function(){throw Error()};if(Object.defineProperty(d.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(d,[])}catch(h){var f=h}Reflect.construct(e,[],d)}else{try{d.call()}catch(h){f=h}e.call(d.prototype)}}else{try{throw Error()}catch(h){f=h}(d=e())&&typeof d.catch=="function"&&d.catch(function(){})}}catch(h){if(h&&f&&typeof h.stack=="string")return[h.stack,f.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var i=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");i&&i.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var r=a.DetermineComponentFrameRoot(),o=r[0],l=r[1];if(o&&l){var s=o.split(`
`),c=l.split(`
`);for(i=a=0;a<s.length&&!s[a].includes("DetermineComponentFrameRoot");)a++;for(;i<c.length&&!c[i].includes("DetermineComponentFrameRoot");)i++;if(a===s.length||i===c.length)for(a=s.length-1,i=c.length-1;1<=a&&0<=i&&s[a]!==c[i];)i--;for(;1<=a&&0<=i;a--,i--)if(s[a]!==c[i]){if(a!==1||i!==1)do if(a--,i--,0>i||s[a]!==c[i]){var u=`
`+s[a].replace(" at new "," at ");return e.displayName&&u.includes("<anonymous>")&&(u=u.replace("<anonymous>",e.displayName)),u}while(1<=a&&0<=i);break}}}finally{vd=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?Lr(n):""}function _T(e,t){switch(e.tag){case 26:case 27:case 5:return Lr(e.type);case 16:return Lr("Lazy");case 13:return e.child!==t&&t!==null?Lr("Suspense Fallback"):Lr("Suspense");case 19:return Lr("SuspenseList");case 0:case 15:return yd(e.type,!1);case 11:return yd(e.type.render,!1);case 1:return yd(e.type,!0);case 31:return Lr("Activity");default:return""}}function gg(e){try{var t="",n=null;do t+=_T(e,n),n=e,e=e.return;while(e);return t}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var ah=Object.prototype.hasOwnProperty,Vh=hn.unstable_scheduleCallback,xd=hn.unstable_cancelCallback,RT=hn.unstable_shouldYield,CT=hn.unstable_requestPaint,ca=hn.unstable_now,LT=hn.unstable_getCurrentPriorityLevel,Wb=hn.unstable_ImmediatePriority,Yb=hn.unstable_UserBlockingPriority,mc=hn.unstable_NormalPriority,DT=hn.unstable_LowPriority,Vb=hn.unstable_IdlePriority,kT=hn.log,zT=hn.unstable_setDisableYieldValue,As=null,fa=null;function Yi(e){if(typeof kT=="function"&&zT(e),fa&&typeof fa.setStrictMode=="function")try{fa.setStrictMode(As,e)}catch{}}var da=Math.clz32?Math.clz32:BT,OT=Math.log,FT=Math.LN2;function BT(e){return e>>>=0,e===0?32:31-(OT(e)/FT|0)|0}var zu=256,Ou=262144,Fu=4194304;function Dr(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Nc(e,t,n){var a=e.pendingLanes;if(a===0)return 0;var i=0,r=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var l=a&134217727;return l!==0?(a=l&~r,a!==0?i=Dr(a):(o&=l,o!==0?i=Dr(o):n||(n=l&~e,n!==0&&(i=Dr(n))))):(l=a&~r,l!==0?i=Dr(l):o!==0?i=Dr(o):n||(n=a&~e,n!==0&&(i=Dr(n)))),i===0?0:t!==0&&t!==i&&(t&r)===0&&(r=i&-i,n=t&-t,r>=n||r===32&&(n&4194048)!==0)?t:i}function _s(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function PT(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function jb(){var e=Fu;return Fu<<=1,(Fu&62914560)===0&&(Fu=4194304),e}function Sd(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Rs(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function GT(e,t,n,a,i,r){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var l=e.entanglements,s=e.expirationTimes,c=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-da(n),d=1<<u;l[u]=0,s[u]=-1;var f=c[u];if(f!==null)for(c[u]=null,u=0;u<f.length;u++){var h=f[u];h!==null&&(h.lane&=-536870913)}n&=~d}a!==0&&Kb(e,a,0),r!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=r&~(o&~t))}function Kb(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var a=31-da(t);e.entangledLanes|=t,e.entanglements[a]=e.entanglements[a]|1073741824|n&261930}function Qb(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var a=31-da(n),i=1<<a;i&t|e[a]&t&&(e[a]|=t),n&=~i}}function Zb(e,t){var n=t&-t;return n=(n&42)!==0?1:jh(n),(n&(e.suspendedLanes|t))!==0?0:n}function jh(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Kh(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Jb(){var e=bt.p;return e!==0?e:(e=window.event,e===void 0?32:Sy(e.type))}function bg(e,t){var n=bt.p;try{return bt.p=e,t()}finally{bt.p=n}}var cr=Math.random().toString(36).slice(2),Sn="__reactFiber$"+cr,Jn="__reactProps$"+cr,al="__reactContainer$"+cr,ih="__reactEvents$"+cr,UT="__reactListeners$"+cr,NT="__reactHandles$"+cr,vg="__reactResources$"+cr,Cs="__reactMarker$"+cr;function Qh(e){delete e[Sn],delete e[Jn],delete e[ih],delete e[UT],delete e[NT]}function Co(e){var t=e[Sn];if(t)return t;for(var n=e.parentNode;n;){if(t=n[al]||n[Sn]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Ab(e);e!==null;){if(n=e[Sn])return n;e=Ab(e)}return t}e=n,n=e.parentNode}return null}function il(e){if(e=e[Sn]||e[al]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Kl(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(Ee(33))}function Uo(e){var t=e[vg];return t||(t=e[vg]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function bn(e){e[Cs]=!0}var $b=new Set,ev={};function Ir(e,t){Vo(e,t),Vo(e+"Capture",t)}function Vo(e,t){for(ev[e]=t,e=0;e<t.length;e++)$b.add(t[e])}var HT=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),yg={},xg={};function qT(e){return ah.call(xg,e)?!0:ah.call(yg,e)?!1:HT.test(e)?xg[e]=!0:(yg[e]=!0,!1)}function Qu(e,t,n){if(qT(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var a=t.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,""+n)}}function Bu(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,""+n)}}function fi(e,t,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,""+a)}}function Ra(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function tv(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function XT(e,t,n){var a=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var i=a.get,r=a.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(o){n=""+o,r.call(this,o)}}),Object.defineProperty(e,t,{enumerable:a.enumerable}),{getValue:function(){return n},setValue:function(o){n=""+o},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function rh(e){if(!e._valueTracker){var t=tv(e)?"checked":"value";e._valueTracker=XT(e,t,""+e[t])}}function nv(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),a="";return e&&(a=tv(e)?e.checked?"true":"false":e.value),e=a,e!==n?(t.setValue(e),!0):!1}function pc(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var IT=/[\n"\\]/g;function Da(e){return e.replace(IT,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function oh(e,t,n,a,i,r,o,l){e.name="",o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.type=o:e.removeAttribute("type"),t!=null?o==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+Ra(t)):e.value!==""+Ra(t)&&(e.value=""+Ra(t)):o!=="submit"&&o!=="reset"||e.removeAttribute("value"),t!=null?lh(e,o,Ra(t)):n!=null?lh(e,o,Ra(n)):a!=null&&e.removeAttribute("value"),i==null&&r!=null&&(e.defaultChecked=!!r),i!=null&&(e.checked=i&&typeof i!="function"&&typeof i!="symbol"),l!=null&&typeof l!="function"&&typeof l!="symbol"&&typeof l!="boolean"?e.name=""+Ra(l):e.removeAttribute("name")}function av(e,t,n,a,i,r,o,l){if(r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.type=r),t!=null||n!=null){if(!(r!=="submit"&&r!=="reset"||t!=null)){rh(e);return}n=n!=null?""+Ra(n):"",t=t!=null?""+Ra(t):n,l||t===e.value||(e.value=t),e.defaultValue=t}a=a??i,a=typeof a!="function"&&typeof a!="symbol"&&!!a,e.checked=l?e.checked:!!a,e.defaultChecked=!!a,o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"&&(e.name=o),rh(e)}function lh(e,t,n){t==="number"&&pc(e.ownerDocument)===e||e.defaultValue===""+n||(e.defaultValue=""+n)}function No(e,t,n,a){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t["$"+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty("$"+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&a&&(e[n].defaultSelected=!0)}else{for(n=""+Ra(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,a&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function iv(e,t,n){if(t!=null&&(t=""+Ra(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+Ra(n):""}function rv(e,t,n,a){if(t==null){if(a!=null){if(n!=null)throw Error(Ee(92));if(jl(a)){if(1<a.length)throw Error(Ee(93));a=a[0]}n=a}n==null&&(n=""),t=n}n=Ra(t),e.defaultValue=n,a=e.textContent,a===n&&a!==""&&a!==null&&(e.value=a),rh(e)}function jo(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var WT=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Sg(e,t,n){var a=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?a?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":a?e.setProperty(t,n):typeof n!="number"||n===0||WT.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function ov(e,t,n){if(t!=null&&typeof t!="object")throw Error(Ee(62));if(e=e.style,n!=null){for(var a in n)!n.hasOwnProperty(a)||t!=null&&t.hasOwnProperty(a)||(a.indexOf("--")===0?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="");for(var i in t)a=t[i],t.hasOwnProperty(i)&&n[i]!==a&&Sg(e,i,a)}else for(var r in t)t.hasOwnProperty(r)&&Sg(e,r,t[r])}function Zh(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var YT=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),VT=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Zu(e){return VT.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function yi(){}var sh=null;function Jh(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Lo=null,Ho=null;function wg(e){var t=il(e);if(t&&(e=t.stateNode)){var n=e[Jn]||null;e:switch(e=t.stateNode,t.type){case"input":if(oh(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+Da(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var a=n[t];if(a!==e&&a.form===e.form){var i=a[Jn]||null;if(!i)throw Error(Ee(90));oh(a,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(t=0;t<n.length;t++)a=n[t],a.form===e.form&&nv(a)}break e;case"textarea":iv(e,n.value,n.defaultValue);break e;case"select":t=n.value,t!=null&&No(e,!!n.multiple,t,!1)}}}var wd=!1;function lv(e,t,n){if(wd)return e(t,n);wd=!0;try{var a=e(t);return a}finally{if(wd=!1,(Lo!==null||Ho!==null)&&(Jc(),Lo&&(t=Lo,e=Ho,Ho=Lo=null,wg(t),e)))for(t=0;t<e.length;t++)wg(e[t])}}function ds(e,t){var n=e.stateNode;if(n===null)return null;var a=n[Jn]||null;if(a===null)return null;n=a[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(e=e.type,a=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!a;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(Ee(231,t,typeof n));return n}var Ei=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),uh=!1;if(Ei)try{wo={},Object.defineProperty(wo,"passive",{get:function(){uh=!0}}),window.addEventListener("test",wo,wo),window.removeEventListener("test",wo,wo)}catch{uh=!1}var wo,Vi=null,$h=null,Ju=null;function sv(){if(Ju)return Ju;var e,t=$h,n=t.length,a,i="value"in Vi?Vi.value:Vi.textContent,r=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(a=1;a<=o&&t[n-a]===i[r-a];a++);return Ju=i.slice(e,1<a?1-a:void 0)}function $u(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Pu(){return!0}function Tg(){return!1}function $n(e){function t(n,a,i,r,o){this._reactName=n,this._targetInst=i,this.type=a,this.nativeEvent=r,this.target=o,this.currentTarget=null;for(var l in e)e.hasOwnProperty(l)&&(n=e[l],this[l]=n?n(r):r[l]);return this.isDefaultPrevented=(r.defaultPrevented!=null?r.defaultPrevented:r.returnValue===!1)?Pu:Tg,this.isPropagationStopped=Tg,this}return Bt(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Pu)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Pu)},persist:function(){},isPersistent:Pu}),t}var Wr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Hc=$n(Wr),Ls=Bt({},Wr,{view:0,detail:0}),jT=$n(Ls),Td,Ed,Hl,qc=Bt({},Ls,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:em,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Hl&&(Hl&&e.type==="mousemove"?(Td=e.screenX-Hl.screenX,Ed=e.screenY-Hl.screenY):Ed=Td=0,Hl=e),Td)},movementY:function(e){return"movementY"in e?e.movementY:Ed}}),Eg=$n(qc),KT=Bt({},qc,{dataTransfer:0}),QT=$n(KT),ZT=Bt({},Ls,{relatedTarget:0}),Md=$n(ZT),JT=Bt({},Wr,{animationName:0,elapsedTime:0,pseudoElement:0}),$T=$n(JT),eE=Bt({},Wr,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),tE=$n(eE),nE=Bt({},Wr,{data:0}),Mg=$n(nE),aE={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},iE={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},rE={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function oE(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=rE[e])?!!t[e]:!1}function em(){return oE}var lE=Bt({},Ls,{key:function(e){if(e.key){var t=aE[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=$u(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?iE[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:em,charCode:function(e){return e.type==="keypress"?$u(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?$u(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),sE=$n(lE),uE=Bt({},qc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Ag=$n(uE),cE=Bt({},Ls,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:em}),fE=$n(cE),dE=Bt({},Wr,{propertyName:0,elapsedTime:0,pseudoElement:0}),hE=$n(dE),mE=Bt({},qc,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),pE=$n(mE),gE=Bt({},Wr,{newState:0,oldState:0}),bE=$n(gE),vE=[9,13,27,32],tm=Ei&&"CompositionEvent"in window,Jl=null;Ei&&"documentMode"in document&&(Jl=document.documentMode);var yE=Ei&&"TextEvent"in window&&!Jl,uv=Ei&&(!tm||Jl&&8<Jl&&11>=Jl),_g=" ",Rg=!1;function cv(e,t){switch(e){case"keyup":return vE.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function fv(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Do=!1;function xE(e,t){switch(e){case"compositionend":return fv(t);case"keypress":return t.which!==32?null:(Rg=!0,_g);case"textInput":return e=t.data,e===_g&&Rg?null:e;default:return null}}function SE(e,t){if(Do)return e==="compositionend"||!tm&&cv(e,t)?(e=sv(),Ju=$h=Vi=null,Do=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return uv&&t.locale!=="ko"?null:t.data;default:return null}}var wE={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Cg(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!wE[e.type]:t==="textarea"}function dv(e,t,n,a){Lo?Ho?Ho.push(a):Ho=[a]:Lo=a,t=zc(t,"onChange"),0<t.length&&(n=new Hc("onChange","change",null,n,a),e.push({event:n,listeners:t}))}var $l=null,hs=null;function TE(e){ly(e,0)}function Xc(e){var t=Kl(e);if(nv(t))return e}function Lg(e,t){if(e==="change")return t}var hv=!1;Ei&&(Ei?(Uu="oninput"in document,Uu||(Ad=document.createElement("div"),Ad.setAttribute("oninput","return;"),Uu=typeof Ad.oninput=="function"),Gu=Uu):Gu=!1,hv=Gu&&(!document.documentMode||9<document.documentMode));var Gu,Uu,Ad;function Dg(){$l&&($l.detachEvent("onpropertychange",mv),hs=$l=null)}function mv(e){if(e.propertyName==="value"&&Xc(hs)){var t=[];dv(t,hs,e,Jh(e)),lv(TE,t)}}function EE(e,t,n){e==="focusin"?(Dg(),$l=t,hs=n,$l.attachEvent("onpropertychange",mv)):e==="focusout"&&Dg()}function ME(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Xc(hs)}function AE(e,t){if(e==="click")return Xc(t)}function _E(e,t){if(e==="input"||e==="change")return Xc(t)}function RE(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var ma=typeof Object.is=="function"?Object.is:RE;function ms(e,t){if(ma(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),a=Object.keys(t);if(n.length!==a.length)return!1;for(a=0;a<n.length;a++){var i=n[a];if(!ah.call(t,i)||!ma(e[i],t[i]))return!1}return!0}function kg(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function zg(e,t){var n=kg(e);e=0;for(var a;n;){if(n.nodeType===3){if(a=e+n.textContent.length,e<=t&&a>=t)return{node:n,offset:t-e};e=a}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=kg(n)}}function pv(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?pv(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function gv(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=pc(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=pc(e.document)}return t}function nm(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var CE=Ei&&"documentMode"in document&&11>=document.documentMode,ko=null,ch=null,es=null,fh=!1;function Og(e,t,n){var a=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;fh||ko==null||ko!==pc(a)||(a=ko,"selectionStart"in a&&nm(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),es&&ms(es,a)||(es=a,a=zc(ch,"onSelect"),0<a.length&&(t=new Hc("onSelect","select",null,t,n),e.push({event:t,listeners:a}),t.target=ko)))}function Cr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var zo={animationend:Cr("Animation","AnimationEnd"),animationiteration:Cr("Animation","AnimationIteration"),animationstart:Cr("Animation","AnimationStart"),transitionrun:Cr("Transition","TransitionRun"),transitionstart:Cr("Transition","TransitionStart"),transitioncancel:Cr("Transition","TransitionCancel"),transitionend:Cr("Transition","TransitionEnd")},_d={},bv={};Ei&&(bv=document.createElement("div").style,"AnimationEvent"in window||(delete zo.animationend.animation,delete zo.animationiteration.animation,delete zo.animationstart.animation),"TransitionEvent"in window||delete zo.transitionend.transition);function Yr(e){if(_d[e])return _d[e];if(!zo[e])return e;var t=zo[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in bv)return _d[e]=t[n];return e}var vv=Yr("animationend"),yv=Yr("animationiteration"),xv=Yr("animationstart"),LE=Yr("transitionrun"),DE=Yr("transitionstart"),kE=Yr("transitioncancel"),Sv=Yr("transitionend"),wv=new Map,dh="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");dh.push("scrollEnd");function Ya(e,t){wv.set(e,t),Ir(t,[e])}var gc=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},_a=[],Oo=0,am=0;function Ic(){for(var e=Oo,t=am=Oo=0;t<e;){var n=_a[t];_a[t++]=null;var a=_a[t];_a[t++]=null;var i=_a[t];_a[t++]=null;var r=_a[t];if(_a[t++]=null,a!==null&&i!==null){var o=a.pending;o===null?i.next=i:(i.next=o.next,o.next=i),a.pending=i}r!==0&&Tv(n,i,r)}}function Wc(e,t,n,a){_a[Oo++]=e,_a[Oo++]=t,_a[Oo++]=n,_a[Oo++]=a,am|=a,e.lanes|=a,e=e.alternate,e!==null&&(e.lanes|=a)}function im(e,t,n,a){return Wc(e,t,n,a),bc(e)}function Vr(e,t){return Wc(e,null,null,t),bc(e)}function Tv(e,t,n){e.lanes|=n;var a=e.alternate;a!==null&&(a.lanes|=n);for(var i=!1,r=e.return;r!==null;)r.childLanes|=n,a=r.alternate,a!==null&&(a.childLanes|=n),r.tag===22&&(e=r.stateNode,e===null||e._visibility&1||(i=!0)),e=r,r=r.return;return e.tag===3?(r=e.stateNode,i&&t!==null&&(i=31-da(n),e=r.hiddenUpdates,a=e[i],a===null?e[i]=[t]:a.push(t),t.lane=n|536870912),r):null}function bc(e){if(50<us)throw us=0,zh=null,Error(Ee(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Fo={};function zE(e,t,n,a){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function sa(e,t,n,a){return new zE(e,t,n,a)}function rm(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Si(e,t){var n=e.alternate;return n===null?(n=sa(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&65011712,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Ev(e,t){e.flags&=65011714;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function ec(e,t,n,a,i,r){var o=0;if(a=e,typeof e=="function")rm(e)&&(o=1);else if(typeof e=="string")o=BM(e,n,$a.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case $d:return e=sa(31,n,t,i),e.elementType=$d,e.lanes=r,e;case _o:return Fr(n.children,i,r,t);case Xb:o=8,i|=24;break;case Qd:return e=sa(12,n,t,i|2),e.elementType=Qd,e.lanes=r,e;case Zd:return e=sa(13,n,t,i),e.elementType=Zd,e.lanes=r,e;case Jd:return e=sa(19,n,t,i),e.elementType=Jd,e.lanes=r,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case vi:o=10;break e;case Ib:o=9;break e;case Wh:o=11;break e;case Yh:o=14;break e;case Ni:o=16,a=null;break e}o=29,n=Error(Ee(130,e===null?"null":typeof e,"")),a=null}return t=sa(o,n,t,i),t.elementType=e,t.type=a,t.lanes=r,t}function Fr(e,t,n,a){return e=sa(7,e,a,t),e.lanes=n,e}function Rd(e,t,n){return e=sa(6,e,null,t),e.lanes=n,e}function Mv(e){var t=sa(18,null,null,0);return t.stateNode=e,t}function Cd(e,t,n){return t=sa(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Fg=new WeakMap;function ka(e,t){if(typeof e=="object"&&e!==null){var n=Fg.get(e);return n!==void 0?n:(t={value:e,source:t,stack:gg(t)},Fg.set(e,t),t)}return{value:e,source:t,stack:gg(t)}}var Bo=[],Po=0,vc=null,ps=0,Ca=[],La=0,or=null,Qa=1,Za="";function gi(e,t){Bo[Po++]=ps,Bo[Po++]=vc,vc=e,ps=t}function Av(e,t,n){Ca[La++]=Qa,Ca[La++]=Za,Ca[La++]=or,or=e;var a=Qa;e=Za;var i=32-da(a)-1;a&=~(1<<i),n+=1;var r=32-da(t)+i;if(30<r){var o=i-i%5;r=(a&(1<<o)-1).toString(32),a>>=o,i-=o,Qa=1<<32-da(t)+i|n<<i|a,Za=r+e}else Qa=1<<r|n<<i|a,Za=e}function om(e){e.return!==null&&(gi(e,1),Av(e,1,0))}function lm(e){for(;e===vc;)vc=Bo[--Po],Bo[Po]=null,ps=Bo[--Po],Bo[Po]=null;for(;e===or;)or=Ca[--La],Ca[La]=null,Za=Ca[--La],Ca[La]=null,Qa=Ca[--La],Ca[La]=null}function _v(e,t){Ca[La++]=Qa,Ca[La++]=Za,Ca[La++]=or,Qa=t.id,Za=t.overflow,or=e}var wn=null,Ft=null,ft=!1,Ji=null,za=!1,hh=Error(Ee(519));function lr(e){var t=Error(Ee(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw gs(ka(t,e)),hh}function Bg(e){var t=e.stateNode,n=e.type,a=e.memoizedProps;switch(t[Sn]=e,t[Jn]=a,n){case"dialog":ot("cancel",t),ot("close",t);break;case"iframe":case"object":case"embed":ot("load",t);break;case"video":case"audio":for(n=0;n<xs.length;n++)ot(xs[n],t);break;case"source":ot("error",t);break;case"img":case"image":case"link":ot("error",t),ot("load",t);break;case"details":ot("toggle",t);break;case"input":ot("invalid",t),av(t,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":ot("invalid",t);break;case"textarea":ot("invalid",t),rv(t,a.value,a.defaultValue,a.children)}n=a.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||a.suppressHydrationWarning===!0||uy(t.textContent,n)?(a.popover!=null&&(ot("beforetoggle",t),ot("toggle",t)),a.onScroll!=null&&ot("scroll",t),a.onScrollEnd!=null&&ot("scrollend",t),a.onClick!=null&&(t.onclick=yi),t=!0):t=!1,t||lr(e,!0)}function Pg(e){for(wn=e.return;wn;)switch(wn.tag){case 5:case 31:case 13:za=!1;return;case 27:case 3:za=!0;return;default:wn=wn.return}}function To(e){if(e!==wn)return!1;if(!ft)return Pg(e),ft=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||Gh(e.type,e.memoizedProps)),n=!n),n&&Ft&&lr(e),Pg(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(Ee(317));Ft=Mb(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(Ee(317));Ft=Mb(e)}else t===27?(t=Ft,fr(e.type)?(e=qh,qh=null,Ft=e):Ft=t):Ft=wn?Fa(e.stateNode.nextSibling):null;return!0}function Ur(){Ft=wn=null,ft=!1}function Ld(){var e=Ji;return e!==null&&(Qn===null?Qn=e:Qn.push.apply(Qn,e),Ji=null),e}function gs(e){Ji===null?Ji=[e]:Ji.push(e)}var mh=ei(null),jr=null,xi=null;function qi(e,t,n){Dt(mh,t._currentValue),t._currentValue=n}function wi(e){e._currentValue=mh.current,vn(mh)}function ph(e,t,n){for(;e!==null;){var a=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,a!==null&&(a.childLanes|=t)):a!==null&&(a.childLanes&t)!==t&&(a.childLanes|=t),e===n)break;e=e.return}}function gh(e,t,n,a){var i=e.child;for(i!==null&&(i.return=e);i!==null;){var r=i.dependencies;if(r!==null){var o=i.child;r=r.firstContext;e:for(;r!==null;){var l=r;r=i;for(var s=0;s<t.length;s++)if(l.context===t[s]){r.lanes|=n,l=r.alternate,l!==null&&(l.lanes|=n),ph(r.return,n,e),a||(o=null);break e}r=l.next}}else if(i.tag===18){if(o=i.return,o===null)throw Error(Ee(341));o.lanes|=n,r=o.alternate,r!==null&&(r.lanes|=n),ph(o,n,e),o=null}else o=i.child;if(o!==null)o.return=i;else for(o=i;o!==null;){if(o===e){o=null;break}if(i=o.sibling,i!==null){i.return=o.return,o=i;break}o=o.return}i=o}}function rl(e,t,n,a){e=null;for(var i=t,r=!1;i!==null;){if(!r){if((i.flags&524288)!==0)r=!0;else if((i.flags&262144)!==0)break}if(i.tag===10){var o=i.alternate;if(o===null)throw Error(Ee(387));if(o=o.memoizedProps,o!==null){var l=i.type;ma(i.pendingProps.value,o.value)||(e!==null?e.push(l):e=[l])}}else if(i===fc.current){if(o=i.alternate,o===null)throw Error(Ee(387));o.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(e!==null?e.push(ws):e=[ws])}i=i.return}e!==null&&gh(t,e,n,a),t.flags|=262144}function yc(e){for(e=e.firstContext;e!==null;){if(!ma(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Nr(e){jr=e,xi=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Tn(e){return Rv(jr,e)}function Nu(e,t){return jr===null&&Nr(e),Rv(e,t)}function Rv(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},xi===null){if(e===null)throw Error(Ee(308));xi=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else xi=xi.next=t;return n}var OE=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,a){e.push(a)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},FE=hn.unstable_scheduleCallback,BE=hn.unstable_NormalPriority,ln={$$typeof:vi,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function sm(){return{controller:new OE,data:new Map,refCount:0}}function Ds(e){e.refCount--,e.refCount===0&&FE(BE,function(){e.controller.abort()})}var ts=null,bh=0,Ko=0,qo=null;function PE(e,t){if(ts===null){var n=ts=[];bh=0,Ko=zm(),qo={status:"pending",value:void 0,then:function(a){n.push(a)}}}return bh++,t.then(Gg,Gg),t}function Gg(){if(--bh===0&&ts!==null){qo!==null&&(qo.status="fulfilled");var e=ts;ts=null,Ko=0,qo=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function GE(e,t){var n=[],a={status:"pending",value:null,reason:null,then:function(i){n.push(i)}};return e.then(function(){a.status="fulfilled",a.value=t;for(var i=0;i<n.length;i++)(0,n[i])(t)},function(i){for(a.status="rejected",a.reason=i,i=0;i<n.length;i++)(0,n[i])(void 0)}),a}var Ug=Ke.S;Ke.S=function(e,t){q1=ca(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&PE(e,t),Ug!==null&&Ug(e,t)};var Br=ei(null);function um(){var e=Br.current;return e!==null?e:_t.pooledCache}function tc(e,t){t===null?Dt(Br,Br.current):Dt(Br,t.pool)}function Cv(){var e=um();return e===null?null:{parent:ln._currentValue,pool:e}}var ol=Error(Ee(460)),cm=Error(Ee(474)),Yc=Error(Ee(542)),xc={then:function(){}};function Ng(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Lv(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(yi,yi),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,qg(e),e;default:if(typeof t.status=="string")t.then(yi,yi);else{if(e=_t,e!==null&&100<e.shellSuspendCounter)throw Error(Ee(482));e=t,e.status="pending",e.then(function(a){if(t.status==="pending"){var i=t;i.status="fulfilled",i.value=a}},function(a){if(t.status==="pending"){var i=t;i.status="rejected",i.reason=a}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,qg(e),e}throw Pr=t,ol}}function kr(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(Pr=n,ol):n}}var Pr=null;function Hg(){if(Pr===null)throw Error(Ee(459));var e=Pr;return Pr=null,e}function qg(e){if(e===ol||e===Yc)throw Error(Ee(483))}var Xo=null,bs=0;function Hu(e){var t=bs;return bs+=1,Xo===null&&(Xo=[]),Lv(Xo,e,t)}function ql(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function qu(e,t){throw t.$$typeof===ET?Error(Ee(525)):(e=Object.prototype.toString.call(t),Error(Ee(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function Dv(e){function t(m,b){if(e){var v=m.deletions;v===null?(m.deletions=[b],m.flags|=16):v.push(b)}}function n(m,b){if(!e)return null;for(;b!==null;)t(m,b),b=b.sibling;return null}function a(m){for(var b=new Map;m!==null;)m.key!==null?b.set(m.key,m):b.set(m.index,m),m=m.sibling;return b}function i(m,b){return m=Si(m,b),m.index=0,m.sibling=null,m}function r(m,b,v){return m.index=v,e?(v=m.alternate,v!==null?(v=v.index,v<b?(m.flags|=67108866,b):v):(m.flags|=67108866,b)):(m.flags|=1048576,b)}function o(m){return e&&m.alternate===null&&(m.flags|=67108866),m}function l(m,b,v,S){return b===null||b.tag!==6?(b=Rd(v,m.mode,S),b.return=m,b):(b=i(b,v),b.return=m,b)}function s(m,b,v,S){var x=v.type;return x===_o?u(m,b,v.props.children,S,v.key):b!==null&&(b.elementType===x||typeof x=="object"&&x!==null&&x.$$typeof===Ni&&kr(x)===b.type)?(b=i(b,v.props),ql(b,v),b.return=m,b):(b=ec(v.type,v.key,v.props,null,m.mode,S),ql(b,v),b.return=m,b)}function c(m,b,v,S){return b===null||b.tag!==4||b.stateNode.containerInfo!==v.containerInfo||b.stateNode.implementation!==v.implementation?(b=Cd(v,m.mode,S),b.return=m,b):(b=i(b,v.children||[]),b.return=m,b)}function u(m,b,v,S,x){return b===null||b.tag!==7?(b=Fr(v,m.mode,S,x),b.return=m,b):(b=i(b,v),b.return=m,b)}function d(m,b,v){if(typeof b=="string"&&b!==""||typeof b=="number"||typeof b=="bigint")return b=Rd(""+b,m.mode,v),b.return=m,b;if(typeof b=="object"&&b!==null){switch(b.$$typeof){case ku:return v=ec(b.type,b.key,b.props,null,m.mode,v),ql(v,b),v.return=m,v;case Vl:return b=Cd(b,m.mode,v),b.return=m,b;case Ni:return b=kr(b),d(m,b,v)}if(jl(b)||Nl(b))return b=Fr(b,m.mode,v,null),b.return=m,b;if(typeof b.then=="function")return d(m,Hu(b),v);if(b.$$typeof===vi)return d(m,Nu(m,b),v);qu(m,b)}return null}function f(m,b,v,S){var x=b!==null?b.key:null;if(typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint")return x!==null?null:l(m,b,""+v,S);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case ku:return v.key===x?s(m,b,v,S):null;case Vl:return v.key===x?c(m,b,v,S):null;case Ni:return v=kr(v),f(m,b,v,S)}if(jl(v)||Nl(v))return x!==null?null:u(m,b,v,S,null);if(typeof v.then=="function")return f(m,b,Hu(v),S);if(v.$$typeof===vi)return f(m,b,Nu(m,v),S);qu(m,v)}return null}function h(m,b,v,S,x){if(typeof S=="string"&&S!==""||typeof S=="number"||typeof S=="bigint")return m=m.get(v)||null,l(b,m,""+S,x);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case ku:return m=m.get(S.key===null?v:S.key)||null,s(b,m,S,x);case Vl:return m=m.get(S.key===null?v:S.key)||null,c(b,m,S,x);case Ni:return S=kr(S),h(m,b,v,S,x)}if(jl(S)||Nl(S))return m=m.get(v)||null,u(b,m,S,x,null);if(typeof S.then=="function")return h(m,b,v,Hu(S),x);if(S.$$typeof===vi)return h(m,b,v,Nu(b,S),x);qu(b,S)}return null}function g(m,b,v,S){for(var x=null,T=null,w=b,E=b=0,M=null;w!==null&&E<v.length;E++){w.index>E?(M=w,w=null):M=w.sibling;var A=f(m,w,v[E],S);if(A===null){w===null&&(w=M);break}e&&w&&A.alternate===null&&t(m,w),b=r(A,b,E),T===null?x=A:T.sibling=A,T=A,w=M}if(E===v.length)return n(m,w),ft&&gi(m,E),x;if(w===null){for(;E<v.length;E++)w=d(m,v[E],S),w!==null&&(b=r(w,b,E),T===null?x=w:T.sibling=w,T=w);return ft&&gi(m,E),x}for(w=a(w);E<v.length;E++)M=h(w,m,E,v[E],S),M!==null&&(e&&M.alternate!==null&&w.delete(M.key===null?E:M.key),b=r(M,b,E),T===null?x=M:T.sibling=M,T=M);return e&&w.forEach(function(G){return t(m,G)}),ft&&gi(m,E),x}function p(m,b,v,S){if(v==null)throw Error(Ee(151));for(var x=null,T=null,w=b,E=b=0,M=null,A=v.next();w!==null&&!A.done;E++,A=v.next()){w.index>E?(M=w,w=null):M=w.sibling;var G=f(m,w,A.value,S);if(G===null){w===null&&(w=M);break}e&&w&&G.alternate===null&&t(m,w),b=r(G,b,E),T===null?x=G:T.sibling=G,T=G,w=M}if(A.done)return n(m,w),ft&&gi(m,E),x;if(w===null){for(;!A.done;E++,A=v.next())A=d(m,A.value,S),A!==null&&(b=r(A,b,E),T===null?x=A:T.sibling=A,T=A);return ft&&gi(m,E),x}for(w=a(w);!A.done;E++,A=v.next())A=h(w,m,E,A.value,S),A!==null&&(e&&A.alternate!==null&&w.delete(A.key===null?E:A.key),b=r(A,b,E),T===null?x=A:T.sibling=A,T=A);return e&&w.forEach(function(C){return t(m,C)}),ft&&gi(m,E),x}function y(m,b,v,S){if(typeof v=="object"&&v!==null&&v.type===_o&&v.key===null&&(v=v.props.children),typeof v=="object"&&v!==null){switch(v.$$typeof){case ku:e:{for(var x=v.key;b!==null;){if(b.key===x){if(x=v.type,x===_o){if(b.tag===7){n(m,b.sibling),S=i(b,v.props.children),S.return=m,m=S;break e}}else if(b.elementType===x||typeof x=="object"&&x!==null&&x.$$typeof===Ni&&kr(x)===b.type){n(m,b.sibling),S=i(b,v.props),ql(S,v),S.return=m,m=S;break e}n(m,b);break}else t(m,b);b=b.sibling}v.type===_o?(S=Fr(v.props.children,m.mode,S,v.key),S.return=m,m=S):(S=ec(v.type,v.key,v.props,null,m.mode,S),ql(S,v),S.return=m,m=S)}return o(m);case Vl:e:{for(x=v.key;b!==null;){if(b.key===x)if(b.tag===4&&b.stateNode.containerInfo===v.containerInfo&&b.stateNode.implementation===v.implementation){n(m,b.sibling),S=i(b,v.children||[]),S.return=m,m=S;break e}else{n(m,b);break}else t(m,b);b=b.sibling}S=Cd(v,m.mode,S),S.return=m,m=S}return o(m);case Ni:return v=kr(v),y(m,b,v,S)}if(jl(v))return g(m,b,v,S);if(Nl(v)){if(x=Nl(v),typeof x!="function")throw Error(Ee(150));return v=x.call(v),p(m,b,v,S)}if(typeof v.then=="function")return y(m,b,Hu(v),S);if(v.$$typeof===vi)return y(m,b,Nu(m,v),S);qu(m,v)}return typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint"?(v=""+v,b!==null&&b.tag===6?(n(m,b.sibling),S=i(b,v),S.return=m,m=S):(n(m,b),S=Rd(v,m.mode,S),S.return=m,m=S),o(m)):n(m,b)}return function(m,b,v,S){try{bs=0;var x=y(m,b,v,S);return Xo=null,x}catch(w){if(w===ol||w===Yc)throw w;var T=sa(29,w,null,m.mode);return T.lanes=S,T.return=m,T}}}var Hr=Dv(!0),kv=Dv(!1),Hi=!1;function fm(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function vh(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function $i(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function er(e,t,n){var a=e.updateQueue;if(a===null)return null;if(a=a.shared,(gt&2)!==0){var i=a.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),a.pending=t,t=bc(e),Tv(e,null,n),t}return Wc(e,a,t,n),bc(e)}function ns(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,Qb(e,n)}}function Dd(e,t){var n=e.updateQueue,a=e.alternate;if(a!==null&&(a=a.updateQueue,n===a)){var i=null,r=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};r===null?i=r=o:r=r.next=o,n=n.next}while(n!==null);r===null?i=r=t:r=r.next=t}else i=r=t;n={baseState:a.baseState,firstBaseUpdate:i,lastBaseUpdate:r,shared:a.shared,callbacks:a.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var yh=!1;function as(){if(yh){var e=qo;if(e!==null)throw e}}function is(e,t,n,a){yh=!1;var i=e.updateQueue;Hi=!1;var r=i.firstBaseUpdate,o=i.lastBaseUpdate,l=i.shared.pending;if(l!==null){i.shared.pending=null;var s=l,c=s.next;s.next=null,o===null?r=c:o.next=c,o=s;var u=e.alternate;u!==null&&(u=u.updateQueue,l=u.lastBaseUpdate,l!==o&&(l===null?u.firstBaseUpdate=c:l.next=c,u.lastBaseUpdate=s))}if(r!==null){var d=i.baseState;o=0,u=c=s=null,l=r;do{var f=l.lane&-536870913,h=f!==l.lane;if(h?(ut&f)===f:(a&f)===f){f!==0&&f===Ko&&(yh=!0),u!==null&&(u=u.next={lane:0,tag:l.tag,payload:l.payload,callback:null,next:null});e:{var g=e,p=l;f=t;var y=n;switch(p.tag){case 1:if(g=p.payload,typeof g=="function"){d=g.call(y,d,f);break e}d=g;break e;case 3:g.flags=g.flags&-65537|128;case 0:if(g=p.payload,f=typeof g=="function"?g.call(y,d,f):g,f==null)break e;d=Bt({},d,f);break e;case 2:Hi=!0}}f=l.callback,f!==null&&(e.flags|=64,h&&(e.flags|=8192),h=i.callbacks,h===null?i.callbacks=[f]:h.push(f))}else h={lane:f,tag:l.tag,payload:l.payload,callback:l.callback,next:null},u===null?(c=u=h,s=d):u=u.next=h,o|=f;if(l=l.next,l===null){if(l=i.shared.pending,l===null)break;h=l,l=h.next,h.next=null,i.lastBaseUpdate=h,i.shared.pending=null}}while(!0);u===null&&(s=d),i.baseState=s,i.firstBaseUpdate=c,i.lastBaseUpdate=u,r===null&&(i.shared.lanes=0),ur|=o,e.lanes=o,e.memoizedState=d}}function zv(e,t){if(typeof e!="function")throw Error(Ee(191,e));e.call(t)}function Ov(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)zv(n[e],t)}var Qo=ei(null),Sc=ei(0);function Xg(e,t){e=Ri,Dt(Sc,e),Dt(Qo,t),Ri=e|t.baseLanes}function xh(){Dt(Sc,Ri),Dt(Qo,Qo.current)}function dm(){Ri=Sc.current,vn(Qo),vn(Sc)}var pa=ei(null),Oa=null;function Xi(e){var t=e.alternate;Dt(en,en.current&1),Dt(pa,e),Oa===null&&(t===null||Qo.current!==null||t.memoizedState!==null)&&(Oa=e)}function Sh(e){Dt(en,en.current),Dt(pa,e),Oa===null&&(Oa=e)}function Fv(e){e.tag===22?(Dt(en,en.current),Dt(pa,e),Oa===null&&(Oa=e)):Ii(e)}function Ii(){Dt(en,en.current),Dt(pa,pa.current)}function la(e){vn(pa),Oa===e&&(Oa=null),vn(en)}var en=ei(0);function wc(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||Nh(n)||Hh(n)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder==="forwards"||t.memoizedProps.revealOrder==="backwards"||t.memoizedProps.revealOrder==="unstable_legacy-backwards"||t.memoizedProps.revealOrder==="together")){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Mi=0,tt=null,Mt=null,rn=null,Tc=!1,Io=!1,qr=!1,Ec=0,vs=0,Wo=null,UE=0;function Vt(){throw Error(Ee(321))}function hm(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!ma(e[n],t[n]))return!1;return!0}function mm(e,t,n,a,i,r){return Mi=r,tt=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Ke.H=e===null||e.memoizedState===null?d1:Mm,qr=!1,r=n(a,i),qr=!1,Io&&(r=Pv(t,n,a,i)),Bv(e),r}function Bv(e){Ke.H=ys;var t=Mt!==null&&Mt.next!==null;if(Mi=0,rn=Mt=tt=null,Tc=!1,vs=0,Wo=null,t)throw Error(Ee(300));e===null||sn||(e=e.dependencies,e!==null&&yc(e)&&(sn=!0))}function Pv(e,t,n,a){tt=e;var i=0;do{if(Io&&(Wo=null),vs=0,Io=!1,25<=i)throw Error(Ee(301));if(i+=1,rn=Mt=null,e.updateQueue!=null){var r=e.updateQueue;r.lastEffect=null,r.events=null,r.stores=null,r.memoCache!=null&&(r.memoCache.index=0)}Ke.H=h1,r=t(n,a)}while(Io);return r}function NE(){var e=Ke.H,t=e.useState()[0];return t=typeof t.then=="function"?ks(t):t,e=e.useState()[0],(Mt!==null?Mt.memoizedState:null)!==e&&(tt.flags|=1024),t}function pm(){var e=Ec!==0;return Ec=0,e}function gm(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function bm(e){if(Tc){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Tc=!1}Mi=0,rn=Mt=tt=null,Io=!1,vs=Ec=0,Wo=null}function Un(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return rn===null?tt.memoizedState=rn=e:rn=rn.next=e,rn}function tn(){if(Mt===null){var e=tt.alternate;e=e!==null?e.memoizedState:null}else e=Mt.next;var t=rn===null?tt.memoizedState:rn.next;if(t!==null)rn=t,Mt=e;else{if(e===null)throw tt.alternate===null?Error(Ee(467)):Error(Ee(310));Mt=e,e={memoizedState:Mt.memoizedState,baseState:Mt.baseState,baseQueue:Mt.baseQueue,queue:Mt.queue,next:null},rn===null?tt.memoizedState=rn=e:rn=rn.next=e}return rn}function Vc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function ks(e){var t=vs;return vs+=1,Wo===null&&(Wo=[]),e=Lv(Wo,e,t),t=tt,(rn===null?t.memoizedState:rn.next)===null&&(t=t.alternate,Ke.H=t===null||t.memoizedState===null?d1:Mm),e}function jc(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return ks(e);if(e.$$typeof===vi)return Tn(e)}throw Error(Ee(438,String(e)))}function vm(e){var t=null,n=tt.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var a=tt.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(t={data:a.data.map(function(i){return i.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=Vc(),tt.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),a=0;a<e;a++)n[a]=MT;return t.index++,n}function Ai(e,t){return typeof t=="function"?t(e):t}function nc(e){var t=tn();return ym(t,Mt,e)}function ym(e,t,n){var a=e.queue;if(a===null)throw Error(Ee(311));a.lastRenderedReducer=n;var i=e.baseQueue,r=a.pending;if(r!==null){if(i!==null){var o=i.next;i.next=r.next,r.next=o}t.baseQueue=i=r,a.pending=null}if(r=e.baseState,i===null)e.memoizedState=r;else{t=i.next;var l=o=null,s=null,c=t,u=!1;do{var d=c.lane&-536870913;if(d!==c.lane?(ut&d)===d:(Mi&d)===d){var f=c.revertLane;if(f===0)s!==null&&(s=s.next={lane:0,revertLane:0,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),d===Ko&&(u=!0);else if((Mi&f)===f){c=c.next,f===Ko&&(u=!0);continue}else d={lane:0,revertLane:c.revertLane,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},s===null?(l=s=d,o=r):s=s.next=d,tt.lanes|=f,ur|=f;d=c.action,qr&&n(r,d),r=c.hasEagerState?c.eagerState:n(r,d)}else f={lane:d,revertLane:c.revertLane,gesture:c.gesture,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},s===null?(l=s=f,o=r):s=s.next=f,tt.lanes|=d,ur|=d;c=c.next}while(c!==null&&c!==t);if(s===null?o=r:s.next=l,!ma(r,e.memoizedState)&&(sn=!0,u&&(n=qo,n!==null)))throw n;e.memoizedState=r,e.baseState=o,e.baseQueue=s,a.lastRenderedState=r}return i===null&&(a.lanes=0),[e.memoizedState,a.dispatch]}function kd(e){var t=tn(),n=t.queue;if(n===null)throw Error(Ee(311));n.lastRenderedReducer=e;var a=n.dispatch,i=n.pending,r=t.memoizedState;if(i!==null){n.pending=null;var o=i=i.next;do r=e(r,o.action),o=o.next;while(o!==i);ma(r,t.memoizedState)||(sn=!0),t.memoizedState=r,t.baseQueue===null&&(t.baseState=r),n.lastRenderedState=r}return[r,a]}function Gv(e,t,n){var a=tt,i=tn(),r=ft;if(r){if(n===void 0)throw Error(Ee(407));n=n()}else n=t();var o=!ma((Mt||i).memoizedState,n);if(o&&(i.memoizedState=n,sn=!0),i=i.queue,xm(Hv.bind(null,a,i,e),[e]),i.getSnapshot!==t||o||rn!==null&&rn.memoizedState.tag&1){if(a.flags|=2048,Zo(9,{destroy:void 0},Nv.bind(null,a,i,n,t),null),_t===null)throw Error(Ee(349));r||(Mi&127)!==0||Uv(a,t,n)}return n}function Uv(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=tt.updateQueue,t===null?(t=Vc(),tt.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Nv(e,t,n,a){t.value=n,t.getSnapshot=a,qv(t)&&Xv(e)}function Hv(e,t,n){return n(function(){qv(t)&&Xv(e)})}function qv(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!ma(e,n)}catch{return!0}}function Xv(e){var t=Vr(e,2);t!==null&&Zn(t,e,2)}function wh(e){var t=Un();if(typeof e=="function"){var n=e;if(e=n(),qr){Yi(!0);try{n()}finally{Yi(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ai,lastRenderedState:e},t}function Iv(e,t,n,a){return e.baseState=n,ym(e,Mt,typeof a=="function"?a:Ai)}function HE(e,t,n,a,i){if(Qc(e))throw Error(Ee(485));if(e=t.action,e!==null){var r={payload:i,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(o){r.listeners.push(o)}};Ke.T!==null?n(!0):r.isTransition=!1,a(r),n=t.pending,n===null?(r.next=t.pending=r,Wv(t,r)):(r.next=n.next,t.pending=n.next=r)}}function Wv(e,t){var n=t.action,a=t.payload,i=e.state;if(t.isTransition){var r=Ke.T,o={};Ke.T=o;try{var l=n(i,a),s=Ke.S;s!==null&&s(o,l),Ig(e,t,l)}catch(c){Th(e,t,c)}finally{r!==null&&o.types!==null&&(r.types=o.types),Ke.T=r}}else try{r=n(i,a),Ig(e,t,r)}catch(c){Th(e,t,c)}}function Ig(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(a){Wg(e,t,a)},function(a){return Th(e,t,a)}):Wg(e,t,n)}function Wg(e,t,n){t.status="fulfilled",t.value=n,Yv(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Wv(e,n)))}function Th(e,t,n){var a=e.pending;if(e.pending=null,a!==null){a=a.next;do t.status="rejected",t.reason=n,Yv(t),t=t.next;while(t!==a)}e.action=null}function Yv(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Vv(e,t){return t}function Yg(e,t){if(ft){var n=_t.formState;if(n!==null){e:{var a=tt;if(ft){if(Ft){t:{for(var i=Ft,r=za;i.nodeType!==8;){if(!r){i=null;break t}if(i=Fa(i.nextSibling),i===null){i=null;break t}}r=i.data,i=r==="F!"||r==="F"?i:null}if(i){Ft=Fa(i.nextSibling),a=i.data==="F!";break e}}lr(a)}a=!1}a&&(t=n[0])}}return n=Un(),n.memoizedState=n.baseState=t,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Vv,lastRenderedState:t},n.queue=a,n=u1.bind(null,tt,a),a.dispatch=n,a=wh(!1),r=Em.bind(null,tt,!1,a.queue),a=Un(),i={state:t,dispatch:null,action:e,pending:null},a.queue=i,n=HE.bind(null,tt,i,r,n),i.dispatch=n,a.memoizedState=e,[t,n,!1]}function Vg(e){var t=tn();return jv(t,Mt,e)}function jv(e,t,n){if(t=ym(e,t,Vv)[0],e=nc(Ai)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var a=ks(t)}catch(o){throw o===ol?Yc:o}else a=t;t=tn();var i=t.queue,r=i.dispatch;return n!==t.memoizedState&&(tt.flags|=2048,Zo(9,{destroy:void 0},qE.bind(null,i,n),null)),[a,r,e]}function qE(e,t){e.action=t}function jg(e){var t=tn(),n=Mt;if(n!==null)return jv(t,n,e);tn(),t=t.memoizedState,n=tn();var a=n.queue.dispatch;return n.memoizedState=e,[t,a,!1]}function Zo(e,t,n,a){return e={tag:e,create:n,deps:a,inst:t,next:null},t=tt.updateQueue,t===null&&(t=Vc(),tt.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(a=n.next,n.next=e,e.next=a,t.lastEffect=e),e}function Kv(){return tn().memoizedState}function ac(e,t,n,a){var i=Un();tt.flags|=e,i.memoizedState=Zo(1|t,{destroy:void 0},n,a===void 0?null:a)}function Kc(e,t,n,a){var i=tn();a=a===void 0?null:a;var r=i.memoizedState.inst;Mt!==null&&a!==null&&hm(a,Mt.memoizedState.deps)?i.memoizedState=Zo(t,r,n,a):(tt.flags|=e,i.memoizedState=Zo(1|t,r,n,a))}function Kg(e,t){ac(8390656,8,e,t)}function xm(e,t){Kc(2048,8,e,t)}function XE(e){tt.flags|=4;var t=tt.updateQueue;if(t===null)t=Vc(),tt.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Qv(e){var t=tn().memoizedState;return XE({ref:t,nextImpl:e}),function(){if((gt&2)!==0)throw Error(Ee(440));return t.impl.apply(void 0,arguments)}}function Zv(e,t){return Kc(4,2,e,t)}function Jv(e,t){return Kc(4,4,e,t)}function $v(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function e1(e,t,n){n=n!=null?n.concat([e]):null,Kc(4,4,$v.bind(null,t,e),n)}function Sm(){}function t1(e,t){var n=tn();t=t===void 0?null:t;var a=n.memoizedState;return t!==null&&hm(t,a[1])?a[0]:(n.memoizedState=[e,t],e)}function n1(e,t){var n=tn();t=t===void 0?null:t;var a=n.memoizedState;if(t!==null&&hm(t,a[1]))return a[0];if(a=e(),qr){Yi(!0);try{e()}finally{Yi(!1)}}return n.memoizedState=[a,t],a}function wm(e,t,n){return n===void 0||(Mi&1073741824)!==0&&(ut&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=I1(),tt.lanes|=e,ur|=e,n)}function a1(e,t,n,a){return ma(n,t)?n:Qo.current!==null?(e=wm(e,n,a),ma(e,t)||(sn=!0),e):(Mi&42)===0||(Mi&1073741824)!==0&&(ut&261930)===0?(sn=!0,e.memoizedState=n):(e=I1(),tt.lanes|=e,ur|=e,t)}function i1(e,t,n,a,i){var r=bt.p;bt.p=r!==0&&8>r?r:8;var o=Ke.T,l={};Ke.T=l,Em(e,!1,t,n);try{var s=i(),c=Ke.S;if(c!==null&&c(l,s),s!==null&&typeof s=="object"&&typeof s.then=="function"){var u=GE(s,a);rs(e,t,u,ha(e))}else rs(e,t,a,ha(e))}catch(d){rs(e,t,{then:function(){},status:"rejected",reason:d},ha())}finally{bt.p=r,o!==null&&l.types!==null&&(o.types=l.types),Ke.T=o}}function IE(){}function Eh(e,t,n,a){if(e.tag!==5)throw Error(Ee(476));var i=r1(e).queue;i1(e,i,t,Or,n===null?IE:function(){return o1(e),n(a)})}function r1(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Or,baseState:Or,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ai,lastRenderedState:Or},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ai,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function o1(e){var t=r1(e);t.next===null&&(t=e.alternate.memoizedState),rs(e,t.next.queue,{},ha())}function Tm(){return Tn(ws)}function l1(){return tn().memoizedState}function s1(){return tn().memoizedState}function WE(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=ha();e=$i(n);var a=er(t,e,n);a!==null&&(Zn(a,t,n),ns(a,t,n)),t={cache:sm()},e.payload=t;return}t=t.return}}function YE(e,t,n){var a=ha();n={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Qc(e)?c1(t,n):(n=im(e,t,n,a),n!==null&&(Zn(n,e,a),f1(n,t,a)))}function u1(e,t,n){var a=ha();rs(e,t,n,a)}function rs(e,t,n,a){var i={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(Qc(e))c1(t,i);else{var r=e.alternate;if(e.lanes===0&&(r===null||r.lanes===0)&&(r=t.lastRenderedReducer,r!==null))try{var o=t.lastRenderedState,l=r(o,n);if(i.hasEagerState=!0,i.eagerState=l,ma(l,o))return Wc(e,t,i,0),_t===null&&Ic(),!1}catch{}if(n=im(e,t,i,a),n!==null)return Zn(n,e,a),f1(n,t,a),!0}return!1}function Em(e,t,n,a){if(a={lane:2,revertLane:zm(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Qc(e)){if(t)throw Error(Ee(479))}else t=im(e,n,a,2),t!==null&&Zn(t,e,2)}function Qc(e){var t=e.alternate;return e===tt||t!==null&&t===tt}function c1(e,t){Io=Tc=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function f1(e,t,n){if((n&4194048)!==0){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,Qb(e,n)}}var ys={readContext:Tn,use:jc,useCallback:Vt,useContext:Vt,useEffect:Vt,useImperativeHandle:Vt,useLayoutEffect:Vt,useInsertionEffect:Vt,useMemo:Vt,useReducer:Vt,useRef:Vt,useState:Vt,useDebugValue:Vt,useDeferredValue:Vt,useTransition:Vt,useSyncExternalStore:Vt,useId:Vt,useHostTransitionStatus:Vt,useFormState:Vt,useActionState:Vt,useOptimistic:Vt,useMemoCache:Vt,useCacheRefresh:Vt};ys.useEffectEvent=Vt;var d1={readContext:Tn,use:jc,useCallback:function(e,t){return Un().memoizedState=[e,t===void 0?null:t],e},useContext:Tn,useEffect:Kg,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,ac(4194308,4,$v.bind(null,t,e),n)},useLayoutEffect:function(e,t){return ac(4194308,4,e,t)},useInsertionEffect:function(e,t){ac(4,2,e,t)},useMemo:function(e,t){var n=Un();t=t===void 0?null:t;var a=e();if(qr){Yi(!0);try{e()}finally{Yi(!1)}}return n.memoizedState=[a,t],a},useReducer:function(e,t,n){var a=Un();if(n!==void 0){var i=n(t);if(qr){Yi(!0);try{n(t)}finally{Yi(!1)}}}else i=t;return a.memoizedState=a.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},a.queue=e,e=e.dispatch=YE.bind(null,tt,e),[a.memoizedState,e]},useRef:function(e){var t=Un();return e={current:e},t.memoizedState=e},useState:function(e){e=wh(e);var t=e.queue,n=u1.bind(null,tt,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Sm,useDeferredValue:function(e,t){var n=Un();return wm(n,e,t)},useTransition:function(){var e=wh(!1);return e=i1.bind(null,tt,e.queue,!0,!1),Un().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var a=tt,i=Un();if(ft){if(n===void 0)throw Error(Ee(407));n=n()}else{if(n=t(),_t===null)throw Error(Ee(349));(ut&127)!==0||Uv(a,t,n)}i.memoizedState=n;var r={value:n,getSnapshot:t};return i.queue=r,Kg(Hv.bind(null,a,r,e),[e]),a.flags|=2048,Zo(9,{destroy:void 0},Nv.bind(null,a,r,n,t),null),n},useId:function(){var e=Un(),t=_t.identifierPrefix;if(ft){var n=Za,a=Qa;n=(a&~(1<<32-da(a)-1)).toString(32)+n,t="_"+t+"R_"+n,n=Ec++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=UE++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:Tm,useFormState:Yg,useActionState:Yg,useOptimistic:function(e){var t=Un();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=Em.bind(null,tt,!0,n),n.dispatch=t,[e,t]},useMemoCache:vm,useCacheRefresh:function(){return Un().memoizedState=WE.bind(null,tt)},useEffectEvent:function(e){var t=Un(),n={impl:e};return t.memoizedState=n,function(){if((gt&2)!==0)throw Error(Ee(440));return n.impl.apply(void 0,arguments)}}},Mm={readContext:Tn,use:jc,useCallback:t1,useContext:Tn,useEffect:xm,useImperativeHandle:e1,useInsertionEffect:Zv,useLayoutEffect:Jv,useMemo:n1,useReducer:nc,useRef:Kv,useState:function(){return nc(Ai)},useDebugValue:Sm,useDeferredValue:function(e,t){var n=tn();return a1(n,Mt.memoizedState,e,t)},useTransition:function(){var e=nc(Ai)[0],t=tn().memoizedState;return[typeof e=="boolean"?e:ks(e),t]},useSyncExternalStore:Gv,useId:l1,useHostTransitionStatus:Tm,useFormState:Vg,useActionState:Vg,useOptimistic:function(e,t){var n=tn();return Iv(n,Mt,e,t)},useMemoCache:vm,useCacheRefresh:s1};Mm.useEffectEvent=Qv;var h1={readContext:Tn,use:jc,useCallback:t1,useContext:Tn,useEffect:xm,useImperativeHandle:e1,useInsertionEffect:Zv,useLayoutEffect:Jv,useMemo:n1,useReducer:kd,useRef:Kv,useState:function(){return kd(Ai)},useDebugValue:Sm,useDeferredValue:function(e,t){var n=tn();return Mt===null?wm(n,e,t):a1(n,Mt.memoizedState,e,t)},useTransition:function(){var e=kd(Ai)[0],t=tn().memoizedState;return[typeof e=="boolean"?e:ks(e),t]},useSyncExternalStore:Gv,useId:l1,useHostTransitionStatus:Tm,useFormState:jg,useActionState:jg,useOptimistic:function(e,t){var n=tn();return Mt!==null?Iv(n,Mt,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:vm,useCacheRefresh:s1};h1.useEffectEvent=Qv;function zd(e,t,n,a){t=e.memoizedState,n=n(a,t),n=n==null?t:Bt({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Mh={enqueueSetState:function(e,t,n){e=e._reactInternals;var a=ha(),i=$i(a);i.payload=t,n!=null&&(i.callback=n),t=er(e,i,a),t!==null&&(Zn(t,e,a),ns(t,e,a))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var a=ha(),i=$i(a);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=er(e,i,a),t!==null&&(Zn(t,e,a),ns(t,e,a))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=ha(),a=$i(n);a.tag=2,t!=null&&(a.callback=t),t=er(e,a,n),t!==null&&(Zn(t,e,n),ns(t,e,n))}};function Qg(e,t,n,a,i,r,o){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(a,r,o):t.prototype&&t.prototype.isPureReactComponent?!ms(n,a)||!ms(i,r):!0}function Zg(e,t,n,a){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,a),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,a),t.state!==e&&Mh.enqueueReplaceState(t,t.state,null)}function Xr(e,t){var n=t;if("ref"in t){n={};for(var a in t)a!=="ref"&&(n[a]=t[a])}if(e=e.defaultProps){n===t&&(n=Bt({},n));for(var i in e)n[i]===void 0&&(n[i]=e[i])}return n}function m1(e){gc(e)}function p1(e){console.error(e)}function g1(e){gc(e)}function Mc(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(a){setTimeout(function(){throw a})}}function Jg(e,t,n){try{var a=e.onCaughtError;a(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(i){setTimeout(function(){throw i})}}function Ah(e,t,n){return n=$i(n),n.tag=3,n.payload={element:null},n.callback=function(){Mc(e,t)},n}function b1(e){return e=$i(e),e.tag=3,e}function v1(e,t,n,a){var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=a.value;e.payload=function(){return i(r)},e.callback=function(){Jg(t,n,a)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch=="function"&&(e.callback=function(){Jg(t,n,a),typeof i!="function"&&(tr===null?tr=new Set([this]):tr.add(this));var l=a.stack;this.componentDidCatch(a.value,{componentStack:l!==null?l:""})})}function VE(e,t,n,a,i){if(n.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(t=n.alternate,t!==null&&rl(t,n,i,!0),n=pa.current,n!==null){switch(n.tag){case 31:case 13:return Oa===null?Lc():n.alternate===null&&jt===0&&(jt=3),n.flags&=-257,n.flags|=65536,n.lanes=i,a===xc?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([a]):t.add(a),Id(e,a,i)),!1;case 22:return n.flags|=65536,a===xc?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([a])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([a]):n.add(a)),Id(e,a,i)),!1}throw Error(Ee(435,n.tag))}return Id(e,a,i),Lc(),!1}if(ft)return t=pa.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=i,a!==hh&&(e=Error(Ee(422),{cause:a}),gs(ka(e,n)))):(a!==hh&&(t=Error(Ee(423),{cause:a}),gs(ka(t,n))),e=e.current.alternate,e.flags|=65536,i&=-i,e.lanes|=i,a=ka(a,n),i=Ah(e.stateNode,a,i),Dd(e,i),jt!==4&&(jt=2)),!1;var r=Error(Ee(520),{cause:a});if(r=ka(r,n),ss===null?ss=[r]:ss.push(r),jt!==4&&(jt=2),t===null)return!0;a=ka(a,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=i&-i,n.lanes|=e,e=Ah(n.stateNode,a,e),Dd(n,e),!1;case 1:if(t=n.type,r=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||r!==null&&typeof r.componentDidCatch=="function"&&(tr===null||!tr.has(r))))return n.flags|=65536,i&=-i,n.lanes|=i,i=b1(i),v1(i,e,n,a),Dd(n,i),!1}n=n.return}while(n!==null);return!1}var Am=Error(Ee(461)),sn=!1;function xn(e,t,n,a){t.child=e===null?kv(t,null,n,a):Hr(t,e.child,n,a)}function $g(e,t,n,a,i){n=n.render;var r=t.ref;if("ref"in a){var o={};for(var l in a)l!=="ref"&&(o[l]=a[l])}else o=a;return Nr(t),a=mm(e,t,n,o,r,i),l=pm(),e!==null&&!sn?(gm(e,t,i),_i(e,t,i)):(ft&&l&&om(t),t.flags|=1,xn(e,t,a,i),t.child)}function eb(e,t,n,a,i){if(e===null){var r=n.type;return typeof r=="function"&&!rm(r)&&r.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=r,y1(e,t,r,a,i)):(e=ec(n.type,null,a,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(r=e.child,!_m(e,i)){var o=r.memoizedProps;if(n=n.compare,n=n!==null?n:ms,n(o,a)&&e.ref===t.ref)return _i(e,t,i)}return t.flags|=1,e=Si(r,a),e.ref=t.ref,e.return=t,t.child=e}function y1(e,t,n,a,i){if(e!==null){var r=e.memoizedProps;if(ms(r,a)&&e.ref===t.ref)if(sn=!1,t.pendingProps=a=r,_m(e,i))(e.flags&131072)!==0&&(sn=!0);else return t.lanes=e.lanes,_i(e,t,i)}return _h(e,t,n,a,i)}function x1(e,t,n,a){var i=a.children,r=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if((t.flags&128)!==0){if(r=r!==null?r.baseLanes|n:n,e!==null){for(a=t.child=e.child,i=0;a!==null;)i=i|a.lanes|a.childLanes,a=a.sibling;a=i&~r}else a=0,t.child=null;return tb(e,t,r,n,a)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&tc(t,r!==null?r.cachePool:null),r!==null?Xg(t,r):xh(),Fv(t);else return a=t.lanes=536870912,tb(e,t,r!==null?r.baseLanes|n:n,n,a)}else r!==null?(tc(t,r.cachePool),Xg(t,r),Ii(t),t.memoizedState=null):(e!==null&&tc(t,null),xh(),Ii(t));return xn(e,t,i,n),t.child}function Ql(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function tb(e,t,n,a,i){var r=um();return r=r===null?null:{parent:ln._currentValue,pool:r},t.memoizedState={baseLanes:n,cachePool:r},e!==null&&tc(t,null),xh(),Fv(t),e!==null&&rl(e,t,a,!0),t.childLanes=i,null}function ic(e,t){return t=Ac({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function nb(e,t,n){return Hr(t,e.child,null,n),e=ic(t,t.pendingProps),e.flags|=2,la(t),t.memoizedState=null,e}function jE(e,t,n){var a=t.pendingProps,i=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(ft){if(a.mode==="hidden")return e=ic(t,a),t.lanes=536870912,Ql(null,e);if(Sh(t),(e=Ft)?(e=dy(e,za),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:or!==null?{id:Qa,overflow:Za}:null,retryLane:536870912,hydrationErrors:null},n=Mv(e),n.return=t,t.child=n,wn=t,Ft=null)):e=null,e===null)throw lr(t);return t.lanes=536870912,null}return ic(t,a)}var r=e.memoizedState;if(r!==null){var o=r.dehydrated;if(Sh(t),i)if(t.flags&256)t.flags&=-257,t=nb(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(Ee(558));else if(sn||rl(e,t,n,!1),i=(n&e.childLanes)!==0,sn||i){if(a=_t,a!==null&&(o=Zb(a,n),o!==0&&o!==r.retryLane))throw r.retryLane=o,Vr(e,o),Zn(a,e,o),Am;Lc(),t=nb(e,t,n)}else e=r.treeContext,Ft=Fa(o.nextSibling),wn=t,ft=!0,Ji=null,za=!1,e!==null&&_v(t,e),t=ic(t,a),t.flags|=4096;return t}return e=Si(e.child,{mode:a.mode,children:a.children}),e.ref=t.ref,t.child=e,e.return=t,e}function rc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(Ee(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function _h(e,t,n,a,i){return Nr(t),n=mm(e,t,n,a,void 0,i),a=pm(),e!==null&&!sn?(gm(e,t,i),_i(e,t,i)):(ft&&a&&om(t),t.flags|=1,xn(e,t,n,i),t.child)}function ab(e,t,n,a,i,r){return Nr(t),t.updateQueue=null,n=Pv(t,a,n,i),Bv(e),a=pm(),e!==null&&!sn?(gm(e,t,r),_i(e,t,r)):(ft&&a&&om(t),t.flags|=1,xn(e,t,n,r),t.child)}function ib(e,t,n,a,i){if(Nr(t),t.stateNode===null){var r=Fo,o=n.contextType;typeof o=="object"&&o!==null&&(r=Tn(o)),r=new n(a,r),t.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r.updater=Mh,t.stateNode=r,r._reactInternals=t,r=t.stateNode,r.props=a,r.state=t.memoizedState,r.refs={},fm(t),o=n.contextType,r.context=typeof o=="object"&&o!==null?Tn(o):Fo,r.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o=="function"&&(zd(t,n,o,a),r.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(o=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),o!==r.state&&Mh.enqueueReplaceState(r,r.state,null),is(t,a,r,i),as(),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308),a=!0}else if(e===null){r=t.stateNode;var l=t.memoizedProps,s=Xr(n,l);r.props=s;var c=r.context,u=n.contextType;o=Fo,typeof u=="object"&&u!==null&&(o=Tn(u));var d=n.getDerivedStateFromProps;u=typeof d=="function"||typeof r.getSnapshotBeforeUpdate=="function",l=t.pendingProps!==l,u||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(l||c!==o)&&Zg(t,r,a,o),Hi=!1;var f=t.memoizedState;r.state=f,is(t,a,r,i),as(),c=t.memoizedState,l||f!==c||Hi?(typeof d=="function"&&(zd(t,n,d,a),c=t.memoizedState),(s=Hi||Qg(t,n,s,a,f,c,o))?(u||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount()),typeof r.componentDidMount=="function"&&(t.flags|=4194308)):(typeof r.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=a,t.memoizedState=c),r.props=a,r.state=c,r.context=o,a=s):(typeof r.componentDidMount=="function"&&(t.flags|=4194308),a=!1)}else{r=t.stateNode,vh(e,t),o=t.memoizedProps,u=Xr(n,o),r.props=u,d=t.pendingProps,f=r.context,c=n.contextType,s=Fo,typeof c=="object"&&c!==null&&(s=Tn(c)),l=n.getDerivedStateFromProps,(c=typeof l=="function"||typeof r.getSnapshotBeforeUpdate=="function")||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(o!==d||f!==s)&&Zg(t,r,a,s),Hi=!1,f=t.memoizedState,r.state=f,is(t,a,r,i),as();var h=t.memoizedState;o!==d||f!==h||Hi||e!==null&&e.dependencies!==null&&yc(e.dependencies)?(typeof l=="function"&&(zd(t,n,l,a),h=t.memoizedState),(u=Hi||Qg(t,n,u,a,f,h,s)||e!==null&&e.dependencies!==null&&yc(e.dependencies))?(c||typeof r.UNSAFE_componentWillUpdate!="function"&&typeof r.componentWillUpdate!="function"||(typeof r.componentWillUpdate=="function"&&r.componentWillUpdate(a,h,s),typeof r.UNSAFE_componentWillUpdate=="function"&&r.UNSAFE_componentWillUpdate(a,h,s)),typeof r.componentDidUpdate=="function"&&(t.flags|=4),typeof r.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof r.componentDidUpdate!="function"||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=a,t.memoizedState=h),r.props=a,r.state=h,r.context=s,a=u):(typeof r.componentDidUpdate!="function"||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),a=!1)}return r=a,rc(e,t),a=(t.flags&128)!==0,r||a?(r=t.stateNode,n=a&&typeof n.getDerivedStateFromError!="function"?null:r.render(),t.flags|=1,e!==null&&a?(t.child=Hr(t,e.child,null,i),t.child=Hr(t,null,n,i)):xn(e,t,n,i),t.memoizedState=r.state,e=t.child):e=_i(e,t,i),e}function rb(e,t,n,a){return Ur(),t.flags|=256,xn(e,t,n,a),t.child}var Od={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Fd(e){return{baseLanes:e,cachePool:Cv()}}function Bd(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=ua),e}function S1(e,t,n){var a=t.pendingProps,i=!1,r=(t.flags&128)!==0,o;if((o=r)||(o=e!==null&&e.memoizedState===null?!1:(en.current&2)!==0),o&&(i=!0,t.flags&=-129),o=(t.flags&32)!==0,t.flags&=-33,e===null){if(ft){if(i?Xi(t):Ii(t),(e=Ft)?(e=dy(e,za),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:or!==null?{id:Qa,overflow:Za}:null,retryLane:536870912,hydrationErrors:null},n=Mv(e),n.return=t,t.child=n,wn=t,Ft=null)):e=null,e===null)throw lr(t);return Hh(e)?t.lanes=32:t.lanes=536870912,null}var l=a.children;return a=a.fallback,i?(Ii(t),i=t.mode,l=Ac({mode:"hidden",children:l},i),a=Fr(a,i,n,null),l.return=t,a.return=t,l.sibling=a,t.child=l,a=t.child,a.memoizedState=Fd(n),a.childLanes=Bd(e,o,n),t.memoizedState=Od,Ql(null,a)):(Xi(t),Rh(t,l))}var s=e.memoizedState;if(s!==null&&(l=s.dehydrated,l!==null)){if(r)t.flags&256?(Xi(t),t.flags&=-257,t=Pd(e,t,n)):t.memoizedState!==null?(Ii(t),t.child=e.child,t.flags|=128,t=null):(Ii(t),l=a.fallback,i=t.mode,a=Ac({mode:"visible",children:a.children},i),l=Fr(l,i,n,null),l.flags|=2,a.return=t,l.return=t,a.sibling=l,t.child=a,Hr(t,e.child,null,n),a=t.child,a.memoizedState=Fd(n),a.childLanes=Bd(e,o,n),t.memoizedState=Od,t=Ql(null,a));else if(Xi(t),Hh(l)){if(o=l.nextSibling&&l.nextSibling.dataset,o)var c=o.dgst;o=c,a=Error(Ee(419)),a.stack="",a.digest=o,gs({value:a,source:null,stack:null}),t=Pd(e,t,n)}else if(sn||rl(e,t,n,!1),o=(n&e.childLanes)!==0,sn||o){if(o=_t,o!==null&&(a=Zb(o,n),a!==0&&a!==s.retryLane))throw s.retryLane=a,Vr(e,a),Zn(o,e,a),Am;Nh(l)||Lc(),t=Pd(e,t,n)}else Nh(l)?(t.flags|=192,t.child=e.child,t=null):(e=s.treeContext,Ft=Fa(l.nextSibling),wn=t,ft=!0,Ji=null,za=!1,e!==null&&_v(t,e),t=Rh(t,a.children),t.flags|=4096);return t}return i?(Ii(t),l=a.fallback,i=t.mode,s=e.child,c=s.sibling,a=Si(s,{mode:"hidden",children:a.children}),a.subtreeFlags=s.subtreeFlags&65011712,c!==null?l=Si(c,l):(l=Fr(l,i,n,null),l.flags|=2),l.return=t,a.return=t,a.sibling=l,t.child=a,Ql(null,a),a=t.child,l=e.child.memoizedState,l===null?l=Fd(n):(i=l.cachePool,i!==null?(s=ln._currentValue,i=i.parent!==s?{parent:s,pool:s}:i):i=Cv(),l={baseLanes:l.baseLanes|n,cachePool:i}),a.memoizedState=l,a.childLanes=Bd(e,o,n),t.memoizedState=Od,Ql(e.child,a)):(Xi(t),n=e.child,e=n.sibling,n=Si(n,{mode:"visible",children:a.children}),n.return=t,n.sibling=null,e!==null&&(o=t.deletions,o===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n)}function Rh(e,t){return t=Ac({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function Ac(e,t){return e=sa(22,e,null,t),e.lanes=0,e}function Pd(e,t,n){return Hr(t,e.child,null,n),e=Rh(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function ob(e,t,n){e.lanes|=t;var a=e.alternate;a!==null&&(a.lanes|=t),ph(e.return,t,n)}function Gd(e,t,n,a,i,r){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:a,tail:n,tailMode:i,treeForkCount:r}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=a,o.tail=n,o.tailMode=i,o.treeForkCount=r)}function w1(e,t,n){var a=t.pendingProps,i=a.revealOrder,r=a.tail;a=a.children;var o=en.current,l=(o&2)!==0;if(l?(o=o&1|2,t.flags|=128):o&=1,Dt(en,o),xn(e,t,a,n),a=ft?ps:0,!l&&e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&ob(e,n,t);else if(e.tag===19)ob(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case"forwards":for(n=t.child,i=null;n!==null;)e=n.alternate,e!==null&&wc(e)===null&&(i=n),n=n.sibling;n=i,n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),Gd(t,!1,i,n,r,a);break;case"backwards":case"unstable_legacy-backwards":for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&wc(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}Gd(t,!0,n,null,r,a);break;case"together":Gd(t,!1,null,null,void 0,a);break;default:t.memoizedState=null}return t.child}function _i(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),ur|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(rl(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(Ee(153));if(t.child!==null){for(e=t.child,n=Si(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Si(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function _m(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&yc(e)))}function KE(e,t,n){switch(t.tag){case 3:dc(t,t.stateNode.containerInfo),qi(t,ln,e.memoizedState.cache),Ur();break;case 27:case 5:nh(t);break;case 4:dc(t,t.stateNode.containerInfo);break;case 10:qi(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Sh(t),null;break;case 13:var a=t.memoizedState;if(a!==null)return a.dehydrated!==null?(Xi(t),t.flags|=128,null):(n&t.child.childLanes)!==0?S1(e,t,n):(Xi(t),e=_i(e,t,n),e!==null?e.sibling:null);Xi(t);break;case 19:var i=(e.flags&128)!==0;if(a=(n&t.childLanes)!==0,a||(rl(e,t,n,!1),a=(n&t.childLanes)!==0),i){if(a)return w1(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),Dt(en,en.current),a)break;return null;case 22:return t.lanes=0,x1(e,t,n,t.pendingProps);case 24:qi(t,ln,e.memoizedState.cache)}return _i(e,t,n)}function T1(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)sn=!0;else{if(!_m(e,n)&&(t.flags&128)===0)return sn=!1,KE(e,t,n);sn=(e.flags&131072)!==0}else sn=!1,ft&&(t.flags&1048576)!==0&&Av(t,ps,t.index);switch(t.lanes=0,t.tag){case 16:e:{var a=t.pendingProps;if(e=kr(t.elementType),t.type=e,typeof e=="function")rm(e)?(a=Xr(e,a),t.tag=1,t=ib(null,t,e,a,n)):(t.tag=0,t=_h(null,t,e,a,n));else{if(e!=null){var i=e.$$typeof;if(i===Wh){t.tag=11,t=$g(null,t,e,a,n);break e}else if(i===Yh){t.tag=14,t=eb(null,t,e,a,n);break e}}throw t=eh(e)||e,Error(Ee(306,t,""))}}return t;case 0:return _h(e,t,t.type,t.pendingProps,n);case 1:return a=t.type,i=Xr(a,t.pendingProps),ib(e,t,a,i,n);case 3:e:{if(dc(t,t.stateNode.containerInfo),e===null)throw Error(Ee(387));a=t.pendingProps;var r=t.memoizedState;i=r.element,vh(e,t),is(t,a,null,n);var o=t.memoizedState;if(a=o.cache,qi(t,ln,a),a!==r.cache&&gh(t,[ln],n,!0),as(),a=o.element,r.isDehydrated)if(r={element:a,isDehydrated:!1,cache:o.cache},t.updateQueue.baseState=r,t.memoizedState=r,t.flags&256){t=rb(e,t,a,n);break e}else if(a!==i){i=ka(Error(Ee(424)),t),gs(i),t=rb(e,t,a,n);break e}else for(e=t.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,Ft=Fa(e.firstChild),wn=t,ft=!0,Ji=null,za=!0,n=kv(t,null,a,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Ur(),a===i){t=_i(e,t,n);break e}xn(e,t,a,n)}t=t.child}return t;case 26:return rc(e,t),e===null?(n=Rb(t.type,null,t.pendingProps,null))?t.memoizedState=n:ft||(n=t.type,e=t.pendingProps,a=Oc(Zi.current).createElement(n),a[Sn]=t,a[Jn]=e,En(a,n,e),bn(a),t.stateNode=a):t.memoizedState=Rb(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return nh(t),e===null&&ft&&(a=t.stateNode=hy(t.type,t.pendingProps,Zi.current),wn=t,za=!0,i=Ft,fr(t.type)?(qh=i,Ft=Fa(a.firstChild)):Ft=i),xn(e,t,t.pendingProps.children,n),rc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&ft&&((i=a=Ft)&&(a=TM(a,t.type,t.pendingProps,za),a!==null?(t.stateNode=a,wn=t,Ft=Fa(a.firstChild),za=!1,i=!0):i=!1),i||lr(t)),nh(t),i=t.type,r=t.pendingProps,o=e!==null?e.memoizedProps:null,a=r.children,Gh(i,r)?a=null:o!==null&&Gh(i,o)&&(t.flags|=32),t.memoizedState!==null&&(i=mm(e,t,NE,null,null,n),ws._currentValue=i),rc(e,t),xn(e,t,a,n),t.child;case 6:return e===null&&ft&&((e=n=Ft)&&(n=EM(n,t.pendingProps,za),n!==null?(t.stateNode=n,wn=t,Ft=null,e=!0):e=!1),e||lr(t)),null;case 13:return S1(e,t,n);case 4:return dc(t,t.stateNode.containerInfo),a=t.pendingProps,e===null?t.child=Hr(t,null,a,n):xn(e,t,a,n),t.child;case 11:return $g(e,t,t.type,t.pendingProps,n);case 7:return xn(e,t,t.pendingProps,n),t.child;case 8:return xn(e,t,t.pendingProps.children,n),t.child;case 12:return xn(e,t,t.pendingProps.children,n),t.child;case 10:return a=t.pendingProps,qi(t,t.type,a.value),xn(e,t,a.children,n),t.child;case 9:return i=t.type._context,a=t.pendingProps.children,Nr(t),i=Tn(i),a=a(i),t.flags|=1,xn(e,t,a,n),t.child;case 14:return eb(e,t,t.type,t.pendingProps,n);case 15:return y1(e,t,t.type,t.pendingProps,n);case 19:return w1(e,t,n);case 31:return jE(e,t,n);case 22:return x1(e,t,n,t.pendingProps);case 24:return Nr(t),a=Tn(ln),e===null?(i=um(),i===null&&(i=_t,r=sm(),i.pooledCache=r,r.refCount++,r!==null&&(i.pooledCacheLanes|=n),i=r),t.memoizedState={parent:a,cache:i},fm(t),qi(t,ln,i)):((e.lanes&n)!==0&&(vh(e,t),is(t,null,null,n),as()),i=e.memoizedState,r=t.memoizedState,i.parent!==a?(i={parent:a,cache:a},t.memoizedState=i,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=i),qi(t,ln,a)):(a=r.cache,qi(t,ln,a),a!==i.cache&&gh(t,[ln],n,!0))),xn(e,t,t.pendingProps.children,n),t.child;case 29:throw t.pendingProps}throw Error(Ee(156,t.tag))}function di(e){e.flags|=4}function Ud(e,t,n,a,i){if((t=(e.mode&32)!==0)&&(t=!1),t){if(e.flags|=16777216,(i&335544128)===i)if(e.stateNode.complete)e.flags|=8192;else if(V1())e.flags|=8192;else throw Pr=xc,cm}else e.flags&=-16777217}function lb(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!gy(t))if(V1())e.flags|=8192;else throw Pr=xc,cm}function Xu(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?jb():536870912,e.lanes|=t,Jo|=t)}function Xl(e,t){if(!ft)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:a.sibling=null}}function Ot(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,a=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,a|=i.subtreeFlags&65011712,a|=i.flags&65011712,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,a|=i.subtreeFlags,a|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=a,e.childLanes=n,t}function QE(e,t,n){var a=t.pendingProps;switch(lm(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ot(t),null;case 1:return Ot(t),null;case 3:return n=t.stateNode,a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),wi(ln),Yo(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(To(t)?di(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Ld())),Ot(t),null;case 26:var i=t.type,r=t.memoizedState;return e===null?(di(t),r!==null?(Ot(t),lb(t,r)):(Ot(t),Ud(t,i,null,a,n))):r?r!==e.memoizedState?(di(t),Ot(t),lb(t,r)):(Ot(t),t.flags&=-16777217):(e=e.memoizedProps,e!==a&&di(t),Ot(t),Ud(t,i,e,a,n)),null;case 27:if(hc(t),n=Zi.current,i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&di(t);else{if(!a){if(t.stateNode===null)throw Error(Ee(166));return Ot(t),null}e=$a.current,To(t)?Bg(t,e):(e=hy(i,a,n),t.stateNode=e,di(t))}return Ot(t),null;case 5:if(hc(t),i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==a&&di(t);else{if(!a){if(t.stateNode===null)throw Error(Ee(166));return Ot(t),null}if(r=$a.current,To(t))Bg(t,r);else{var o=Oc(Zi.current);switch(r){case 1:r=o.createElementNS("http://www.w3.org/2000/svg",i);break;case 2:r=o.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;default:switch(i){case"svg":r=o.createElementNS("http://www.w3.org/2000/svg",i);break;case"math":r=o.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;case"script":r=o.createElement("div"),r.innerHTML="<script><\/script>",r=r.removeChild(r.firstChild);break;case"select":r=typeof a.is=="string"?o.createElement("select",{is:a.is}):o.createElement("select"),a.multiple?r.multiple=!0:a.size&&(r.size=a.size);break;default:r=typeof a.is=="string"?o.createElement(i,{is:a.is}):o.createElement(i)}}r[Sn]=t,r[Jn]=a;e:for(o=t.child;o!==null;){if(o.tag===5||o.tag===6)r.appendChild(o.stateNode);else if(o.tag!==4&&o.tag!==27&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===t)break e;for(;o.sibling===null;){if(o.return===null||o.return===t)break e;o=o.return}o.sibling.return=o.return,o=o.sibling}t.stateNode=r;e:switch(En(r,i,a),i){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}a&&di(t)}}return Ot(t),Ud(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==a&&di(t);else{if(typeof a!="string"&&t.stateNode===null)throw Error(Ee(166));if(e=Zi.current,To(t)){if(e=t.stateNode,n=t.memoizedProps,a=null,i=wn,i!==null)switch(i.tag){case 27:case 5:a=i.memoizedProps}e[Sn]=t,e=!!(e.nodeValue===n||a!==null&&a.suppressHydrationWarning===!0||uy(e.nodeValue,n)),e||lr(t,!0)}else e=Oc(e).createTextNode(a),e[Sn]=t,t.stateNode=e}return Ot(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(a=To(t),n!==null){if(e===null){if(!a)throw Error(Ee(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(Ee(557));e[Sn]=t}else Ur(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ot(t),e=!1}else n=Ld(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(la(t),t):(la(t),null);if((t.flags&128)!==0)throw Error(Ee(558))}return Ot(t),null;case 13:if(a=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(i=To(t),a!==null&&a.dehydrated!==null){if(e===null){if(!i)throw Error(Ee(318));if(i=t.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(Ee(317));i[Sn]=t}else Ur(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ot(t),i=!1}else i=Ld(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),i=!0;if(!i)return t.flags&256?(la(t),t):(la(t),null)}return la(t),(t.flags&128)!==0?(t.lanes=n,t):(n=a!==null,e=e!==null&&e.memoizedState!==null,n&&(a=t.child,i=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(i=a.alternate.memoizedState.cachePool.pool),r=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(r=a.memoizedState.cachePool.pool),r!==i&&(a.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),Xu(t,t.updateQueue),Ot(t),null);case 4:return Yo(),e===null&&Om(t.stateNode.containerInfo),Ot(t),null;case 10:return wi(t.type),Ot(t),null;case 19:if(vn(en),a=t.memoizedState,a===null)return Ot(t),null;if(i=(t.flags&128)!==0,r=a.rendering,r===null)if(i)Xl(a,!1);else{if(jt!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(r=wc(e),r!==null){for(t.flags|=128,Xl(a,!1),e=r.updateQueue,t.updateQueue=e,Xu(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Ev(n,e),n=n.sibling;return Dt(en,en.current&1|2),ft&&gi(t,a.treeForkCount),t.child}e=e.sibling}a.tail!==null&&ca()>Rc&&(t.flags|=128,i=!0,Xl(a,!1),t.lanes=4194304)}else{if(!i)if(e=wc(r),e!==null){if(t.flags|=128,i=!0,e=e.updateQueue,t.updateQueue=e,Xu(t,e),Xl(a,!0),a.tail===null&&a.tailMode==="hidden"&&!r.alternate&&!ft)return Ot(t),null}else 2*ca()-a.renderingStartTime>Rc&&n!==536870912&&(t.flags|=128,i=!0,Xl(a,!1),t.lanes=4194304);a.isBackwards?(r.sibling=t.child,t.child=r):(e=a.last,e!==null?e.sibling=r:t.child=r,a.last=r)}return a.tail!==null?(e=a.tail,a.rendering=e,a.tail=e.sibling,a.renderingStartTime=ca(),e.sibling=null,n=en.current,Dt(en,i?n&1|2:n&1),ft&&gi(t,a.treeForkCount),e):(Ot(t),null);case 22:case 23:return la(t),dm(),a=t.memoizedState!==null,e!==null?e.memoizedState!==null!==a&&(t.flags|=8192):a&&(t.flags|=8192),a?(n&536870912)!==0&&(t.flags&128)===0&&(Ot(t),t.subtreeFlags&6&&(t.flags|=8192)):Ot(t),n=t.updateQueue,n!==null&&Xu(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),a=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),a!==n&&(t.flags|=2048),e!==null&&vn(Br),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),wi(ln),Ot(t),null;case 25:return null;case 30:return null}throw Error(Ee(156,t.tag))}function ZE(e,t){switch(lm(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return wi(ln),Yo(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return hc(t),null;case 31:if(t.memoizedState!==null){if(la(t),t.alternate===null)throw Error(Ee(340));Ur()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(la(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(Ee(340));Ur()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return vn(en),null;case 4:return Yo(),null;case 10:return wi(t.type),null;case 22:case 23:return la(t),dm(),e!==null&&vn(Br),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return wi(ln),null;case 25:return null;default:return null}}function E1(e,t){switch(lm(t),t.tag){case 3:wi(ln),Yo();break;case 26:case 27:case 5:hc(t);break;case 4:Yo();break;case 31:t.memoizedState!==null&&la(t);break;case 13:la(t);break;case 19:vn(en);break;case 10:wi(t.type);break;case 22:case 23:la(t),dm(),e!==null&&vn(Br);break;case 24:wi(ln)}}function zs(e,t){try{var n=t.updateQueue,a=n!==null?n.lastEffect:null;if(a!==null){var i=a.next;n=i;do{if((n.tag&e)===e){a=void 0;var r=n.create,o=n.inst;a=r(),o.destroy=a}n=n.next}while(n!==i)}}catch(l){St(t,t.return,l)}}function sr(e,t,n){try{var a=t.updateQueue,i=a!==null?a.lastEffect:null;if(i!==null){var r=i.next;a=r;do{if((a.tag&e)===e){var o=a.inst,l=o.destroy;if(l!==void 0){o.destroy=void 0,i=t;var s=n,c=l;try{c()}catch(u){St(i,s,u)}}}a=a.next}while(a!==r)}}catch(u){St(t,t.return,u)}}function M1(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{Ov(t,n)}catch(a){St(e,e.return,a)}}}function A1(e,t,n){n.props=Xr(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(a){St(e,t,a)}}function os(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var a=e.stateNode;break;case 30:a=e.stateNode;break;default:a=e.stateNode}typeof n=="function"?e.refCleanup=n(a):n.current=a}}catch(i){St(e,t,i)}}function Ja(e,t){var n=e.ref,a=e.refCleanup;if(n!==null)if(typeof a=="function")try{a()}catch(i){St(e,t,i)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(i){St(e,t,i)}else n.current=null}function _1(e){var t=e.type,n=e.memoizedProps,a=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&a.focus();break e;case"img":n.src?a.src=n.src:n.srcSet&&(a.srcset=n.srcSet)}}catch(i){St(e,e.return,i)}}function Nd(e,t,n){try{var a=e.stateNode;bM(a,e.type,n,t),a[Jn]=t}catch(i){St(e,e.return,i)}}function R1(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&fr(e.type)||e.tag===4}function Hd(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||R1(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&fr(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Ch(e,t,n){var a=e.tag;if(a===5||a===6)e=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(e,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(e),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=yi));else if(a!==4&&(a===27&&fr(e.type)&&(n=e.stateNode,t=null),e=e.child,e!==null))for(Ch(e,t,n),e=e.sibling;e!==null;)Ch(e,t,n),e=e.sibling}function _c(e,t,n){var a=e.tag;if(a===5||a===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(a!==4&&(a===27&&fr(e.type)&&(n=e.stateNode),e=e.child,e!==null))for(_c(e,t,n),e=e.sibling;e!==null;)_c(e,t,n),e=e.sibling}function C1(e){var t=e.stateNode,n=e.memoizedProps;try{for(var a=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);En(t,a,n),t[Sn]=e,t[Jn]=n}catch(r){St(e,e.return,r)}}var bi=!1,on=!1,qd=!1,sb=typeof WeakSet=="function"?WeakSet:Set,gn=null;function JE(e,t){if(e=e.containerInfo,Bh=Gc,e=gv(e),nm(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var a=n.getSelection&&n.getSelection();if(a&&a.rangeCount!==0){n=a.anchorNode;var i=a.anchorOffset,r=a.focusNode;a=a.focusOffset;try{n.nodeType,r.nodeType}catch{n=null;break e}var o=0,l=-1,s=-1,c=0,u=0,d=e,f=null;t:for(;;){for(var h;d!==n||i!==0&&d.nodeType!==3||(l=o+i),d!==r||a!==0&&d.nodeType!==3||(s=o+a),d.nodeType===3&&(o+=d.nodeValue.length),(h=d.firstChild)!==null;)f=d,d=h;for(;;){if(d===e)break t;if(f===n&&++c===i&&(l=o),f===r&&++u===a&&(s=o),(h=d.nextSibling)!==null)break;d=f,f=d.parentNode}d=h}n=l===-1||s===-1?null:{start:l,end:s}}else n=null}n=n||{start:0,end:0}}else n=null;for(Ph={focusedElem:e,selectionRange:n},Gc=!1,gn=t;gn!==null;)if(t=gn,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,gn=e;else for(;gn!==null;){switch(t=gn,r=t.alternate,e=t.flags,t.tag){case 0:if((e&4)!==0&&(e=t.updateQueue,e=e!==null?e.events:null,e!==null))for(n=0;n<e.length;n++)i=e[n],i.ref.impl=i.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&r!==null){e=void 0,n=t,i=r.memoizedProps,r=r.memoizedState,a=n.stateNode;try{var g=Xr(n.type,i);e=a.getSnapshotBeforeUpdate(g,r),a.__reactInternalSnapshotBeforeUpdate=e}catch(p){St(n,n.return,p)}}break;case 3:if((e&1024)!==0){if(e=t.stateNode.containerInfo,n=e.nodeType,n===9)Uh(e);else if(n===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":Uh(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(Ee(163))}if(e=t.sibling,e!==null){e.return=t.return,gn=e;break}gn=t.return}}function L1(e,t,n){var a=n.flags;switch(n.tag){case 0:case 11:case 15:mi(e,n),a&4&&zs(5,n);break;case 1:if(mi(e,n),a&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(o){St(n,n.return,o)}else{var i=Xr(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(o){St(n,n.return,o)}}a&64&&M1(n),a&512&&os(n,n.return);break;case 3:if(mi(e,n),a&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{Ov(e,t)}catch(o){St(n,n.return,o)}}break;case 27:t===null&&a&4&&C1(n);case 26:case 5:mi(e,n),t===null&&a&4&&_1(n),a&512&&os(n,n.return);break;case 12:mi(e,n);break;case 31:mi(e,n),a&4&&z1(e,n);break;case 13:mi(e,n),a&4&&O1(e,n),a&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=lM.bind(null,n),MM(e,n))));break;case 22:if(a=n.memoizedState!==null||bi,!a){t=t!==null&&t.memoizedState!==null||on,i=bi;var r=on;bi=a,(on=t)&&!r?pi(e,n,(n.subtreeFlags&8772)!==0):mi(e,n),bi=i,on=r}break;case 30:break;default:mi(e,n)}}function D1(e){var t=e.alternate;t!==null&&(e.alternate=null,D1(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Qh(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Ut=null,Kn=!1;function hi(e,t,n){for(n=n.child;n!==null;)k1(e,t,n),n=n.sibling}function k1(e,t,n){if(fa&&typeof fa.onCommitFiberUnmount=="function")try{fa.onCommitFiberUnmount(As,n)}catch{}switch(n.tag){case 26:on||Ja(n,t),hi(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:on||Ja(n,t);var a=Ut,i=Kn;fr(n.type)&&(Ut=n.stateNode,Kn=!1),hi(e,t,n),cs(n.stateNode),Ut=a,Kn=i;break;case 5:on||Ja(n,t);case 6:if(a=Ut,i=Kn,Ut=null,hi(e,t,n),Ut=a,Kn=i,Ut!==null)if(Kn)try{(Ut.nodeType===9?Ut.body:Ut.nodeName==="HTML"?Ut.ownerDocument.body:Ut).removeChild(n.stateNode)}catch(r){St(n,t,r)}else try{Ut.removeChild(n.stateNode)}catch(r){St(n,t,r)}break;case 18:Ut!==null&&(Kn?(e=Ut,Tb(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),nl(e)):Tb(Ut,n.stateNode));break;case 4:a=Ut,i=Kn,Ut=n.stateNode.containerInfo,Kn=!0,hi(e,t,n),Ut=a,Kn=i;break;case 0:case 11:case 14:case 15:sr(2,n,t),on||sr(4,n,t),hi(e,t,n);break;case 1:on||(Ja(n,t),a=n.stateNode,typeof a.componentWillUnmount=="function"&&A1(n,t,a)),hi(e,t,n);break;case 21:hi(e,t,n);break;case 22:on=(a=on)||n.memoizedState!==null,hi(e,t,n),on=a;break;default:hi(e,t,n)}}function z1(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{nl(e)}catch(n){St(t,t.return,n)}}}function O1(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{nl(e)}catch(n){St(t,t.return,n)}}function $E(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new sb),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new sb),t;default:throw Error(Ee(435,e.tag))}}function Iu(e,t){var n=$E(e);t.forEach(function(a){if(!n.has(a)){n.add(a);var i=sM.bind(null,e,a);a.then(i,i)}})}function Vn(e,t){var n=t.deletions;if(n!==null)for(var a=0;a<n.length;a++){var i=n[a],r=e,o=t,l=o;e:for(;l!==null;){switch(l.tag){case 27:if(fr(l.type)){Ut=l.stateNode,Kn=!1;break e}break;case 5:Ut=l.stateNode,Kn=!1;break e;case 3:case 4:Ut=l.stateNode.containerInfo,Kn=!0;break e}l=l.return}if(Ut===null)throw Error(Ee(160));k1(r,o,i),Ut=null,Kn=!1,r=i.alternate,r!==null&&(r.return=null),i.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)F1(t,e),t=t.sibling}var Wa=null;function F1(e,t){var n=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:Vn(t,e),jn(e),a&4&&(sr(3,e,e.return),zs(3,e),sr(5,e,e.return));break;case 1:Vn(t,e),jn(e),a&512&&(on||n===null||Ja(n,n.return)),a&64&&bi&&(e=e.updateQueue,e!==null&&(a=e.callbacks,a!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?a:n.concat(a))));break;case 26:var i=Wa;if(Vn(t,e),jn(e),a&512&&(on||n===null||Ja(n,n.return)),a&4){var r=n!==null?n.memoizedState:null;if(a=e.memoizedState,n===null)if(a===null)if(e.stateNode===null){e:{a=e.type,n=e.memoizedProps,i=i.ownerDocument||i;t:switch(a){case"title":r=i.getElementsByTagName("title")[0],(!r||r[Cs]||r[Sn]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=i.createElement(a),i.head.insertBefore(r,i.querySelector("head > title"))),En(r,a,n),r[Sn]=e,bn(r),a=r;break e;case"link":var o=Lb("link","href",i).get(a+(n.href||""));if(o){for(var l=0;l<o.length;l++)if(r=o[l],r.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&r.getAttribute("rel")===(n.rel==null?null:n.rel)&&r.getAttribute("title")===(n.title==null?null:n.title)&&r.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){o.splice(l,1);break t}}r=i.createElement(a),En(r,a,n),i.head.appendChild(r);break;case"meta":if(o=Lb("meta","content",i).get(a+(n.content||""))){for(l=0;l<o.length;l++)if(r=o[l],r.getAttribute("content")===(n.content==null?null:""+n.content)&&r.getAttribute("name")===(n.name==null?null:n.name)&&r.getAttribute("property")===(n.property==null?null:n.property)&&r.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute("charset")===(n.charSet==null?null:n.charSet)){o.splice(l,1);break t}}r=i.createElement(a),En(r,a,n),i.head.appendChild(r);break;default:throw Error(Ee(468,a))}r[Sn]=e,bn(r),a=r}e.stateNode=a}else Db(i,e.type,e.stateNode);else e.stateNode=Cb(i,a,e.memoizedProps);else r!==a?(r===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):r.count--,a===null?Db(i,e.type,e.stateNode):Cb(i,a,e.memoizedProps)):a===null&&e.stateNode!==null&&Nd(e,e.memoizedProps,n.memoizedProps)}break;case 27:Vn(t,e),jn(e),a&512&&(on||n===null||Ja(n,n.return)),n!==null&&a&4&&Nd(e,e.memoizedProps,n.memoizedProps);break;case 5:if(Vn(t,e),jn(e),a&512&&(on||n===null||Ja(n,n.return)),e.flags&32){i=e.stateNode;try{jo(i,"")}catch(g){St(e,e.return,g)}}a&4&&e.stateNode!=null&&(i=e.memoizedProps,Nd(e,i,n!==null?n.memoizedProps:i)),a&1024&&(qd=!0);break;case 6:if(Vn(t,e),jn(e),a&4){if(e.stateNode===null)throw Error(Ee(162));a=e.memoizedProps,n=e.stateNode;try{n.nodeValue=a}catch(g){St(e,e.return,g)}}break;case 3:if(sc=null,i=Wa,Wa=Fc(t.containerInfo),Vn(t,e),Wa=i,jn(e),a&4&&n!==null&&n.memoizedState.isDehydrated)try{nl(t.containerInfo)}catch(g){St(e,e.return,g)}qd&&(qd=!1,B1(e));break;case 4:a=Wa,Wa=Fc(e.stateNode.containerInfo),Vn(t,e),jn(e),Wa=a;break;case 12:Vn(t,e),jn(e);break;case 31:Vn(t,e),jn(e),a&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,Iu(e,a)));break;case 13:Vn(t,e),jn(e),e.child.flags&8192&&e.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(Zc=ca()),a&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,Iu(e,a)));break;case 22:i=e.memoizedState!==null;var s=n!==null&&n.memoizedState!==null,c=bi,u=on;if(bi=c||i,on=u||s,Vn(t,e),on=u,bi=c,jn(e),a&8192)e:for(t=e.stateNode,t._visibility=i?t._visibility&-2:t._visibility|1,i&&(n===null||s||bi||on||zr(e)),n=null,t=e;;){if(t.tag===5||t.tag===26){if(n===null){s=n=t;try{if(r=s.stateNode,i)o=r.style,typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none";else{l=s.stateNode;var d=s.memoizedProps.style,f=d!=null&&d.hasOwnProperty("display")?d.display:null;l.style.display=f==null||typeof f=="boolean"?"":(""+f).trim()}}catch(g){St(s,s.return,g)}}}else if(t.tag===6){if(n===null){s=t;try{s.stateNode.nodeValue=i?"":s.memoizedProps}catch(g){St(s,s.return,g)}}}else if(t.tag===18){if(n===null){s=t;try{var h=s.stateNode;i?Eb(h,!0):Eb(s.stateNode,!1)}catch(g){St(s,s.return,g)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;n===t&&(n=null),t=t.return}n===t&&(n=null),t.sibling.return=t.return,t=t.sibling}a&4&&(a=e.updateQueue,a!==null&&(n=a.retryQueue,n!==null&&(a.retryQueue=null,Iu(e,n))));break;case 19:Vn(t,e),jn(e),a&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,Iu(e,a)));break;case 30:break;case 21:break;default:Vn(t,e),jn(e)}}function jn(e){var t=e.flags;if(t&2){try{for(var n,a=e.return;a!==null;){if(R1(a)){n=a;break}a=a.return}if(n==null)throw Error(Ee(160));switch(n.tag){case 27:var i=n.stateNode,r=Hd(e);_c(e,r,i);break;case 5:var o=n.stateNode;n.flags&32&&(jo(o,""),n.flags&=-33);var l=Hd(e);_c(e,l,o);break;case 3:case 4:var s=n.stateNode.containerInfo,c=Hd(e);Ch(e,c,s);break;default:throw Error(Ee(161))}}catch(u){St(e,e.return,u)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function B1(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;B1(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function mi(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)L1(e,t.alternate,t),t=t.sibling}function zr(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:sr(4,t,t.return),zr(t);break;case 1:Ja(t,t.return);var n=t.stateNode;typeof n.componentWillUnmount=="function"&&A1(t,t.return,n),zr(t);break;case 27:cs(t.stateNode);case 26:case 5:Ja(t,t.return),zr(t);break;case 22:t.memoizedState===null&&zr(t);break;case 30:zr(t);break;default:zr(t)}e=e.sibling}}function pi(e,t,n){for(n=n&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var a=t.alternate,i=e,r=t,o=r.flags;switch(r.tag){case 0:case 11:case 15:pi(i,r,n),zs(4,r);break;case 1:if(pi(i,r,n),a=r,i=a.stateNode,typeof i.componentDidMount=="function")try{i.componentDidMount()}catch(c){St(a,a.return,c)}if(a=r,i=a.updateQueue,i!==null){var l=a.stateNode;try{var s=i.shared.hiddenCallbacks;if(s!==null)for(i.shared.hiddenCallbacks=null,i=0;i<s.length;i++)zv(s[i],l)}catch(c){St(a,a.return,c)}}n&&o&64&&M1(r),os(r,r.return);break;case 27:C1(r);case 26:case 5:pi(i,r,n),n&&a===null&&o&4&&_1(r),os(r,r.return);break;case 12:pi(i,r,n);break;case 31:pi(i,r,n),n&&o&4&&z1(i,r);break;case 13:pi(i,r,n),n&&o&4&&O1(i,r);break;case 22:r.memoizedState===null&&pi(i,r,n),os(r,r.return);break;case 30:break;default:pi(i,r,n)}t=t.sibling}}function Rm(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Ds(n))}function Cm(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Ds(e))}function Ia(e,t,n,a){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)P1(e,t,n,a),t=t.sibling}function P1(e,t,n,a){var i=t.flags;switch(t.tag){case 0:case 11:case 15:Ia(e,t,n,a),i&2048&&zs(9,t);break;case 1:Ia(e,t,n,a);break;case 3:Ia(e,t,n,a),i&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Ds(e)));break;case 12:if(i&2048){Ia(e,t,n,a),e=t.stateNode;try{var r=t.memoizedProps,o=r.id,l=r.onPostCommit;typeof l=="function"&&l(o,t.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(s){St(t,t.return,s)}}else Ia(e,t,n,a);break;case 31:Ia(e,t,n,a);break;case 13:Ia(e,t,n,a);break;case 23:break;case 22:r=t.stateNode,o=t.alternate,t.memoizedState!==null?r._visibility&2?Ia(e,t,n,a):ls(e,t):r._visibility&2?Ia(e,t,n,a):(r._visibility|=2,Mo(e,t,n,a,(t.subtreeFlags&10256)!==0||!1)),i&2048&&Rm(o,t);break;case 24:Ia(e,t,n,a),i&2048&&Cm(t.alternate,t);break;default:Ia(e,t,n,a)}}function Mo(e,t,n,a,i){for(i=i&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var r=e,o=t,l=n,s=a,c=o.flags;switch(o.tag){case 0:case 11:case 15:Mo(r,o,l,s,i),zs(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState!==null?u._visibility&2?Mo(r,o,l,s,i):ls(r,o):(u._visibility|=2,Mo(r,o,l,s,i)),i&&c&2048&&Rm(o.alternate,o);break;case 24:Mo(r,o,l,s,i),i&&c&2048&&Cm(o.alternate,o);break;default:Mo(r,o,l,s,i)}t=t.sibling}}function ls(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,a=t,i=a.flags;switch(a.tag){case 22:ls(n,a),i&2048&&Rm(a.alternate,a);break;case 24:ls(n,a),i&2048&&Cm(a.alternate,a);break;default:ls(n,a)}t=t.sibling}}var Zl=8192;function Eo(e,t,n){if(e.subtreeFlags&Zl)for(e=e.child;e!==null;)G1(e,t,n),e=e.sibling}function G1(e,t,n){switch(e.tag){case 26:Eo(e,t,n),e.flags&Zl&&e.memoizedState!==null&&PM(n,Wa,e.memoizedState,e.memoizedProps);break;case 5:Eo(e,t,n);break;case 3:case 4:var a=Wa;Wa=Fc(e.stateNode.containerInfo),Eo(e,t,n),Wa=a;break;case 22:e.memoizedState===null&&(a=e.alternate,a!==null&&a.memoizedState!==null?(a=Zl,Zl=16777216,Eo(e,t,n),Zl=a):Eo(e,t,n));break;default:Eo(e,t,n)}}function U1(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Il(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var a=t[n];gn=a,H1(a,e)}U1(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)N1(e),e=e.sibling}function N1(e){switch(e.tag){case 0:case 11:case 15:Il(e),e.flags&2048&&sr(9,e,e.return);break;case 3:Il(e);break;case 12:Il(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,oc(e)):Il(e);break;default:Il(e)}}function oc(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var a=t[n];gn=a,H1(a,e)}U1(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:sr(8,t,t.return),oc(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,oc(t));break;default:oc(t)}e=e.sibling}}function H1(e,t){for(;gn!==null;){var n=gn;switch(n.tag){case 0:case 11:case 15:sr(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var a=n.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:Ds(n.memoizedState.cache)}if(a=n.child,a!==null)a.return=n,gn=a;else e:for(n=e;gn!==null;){a=gn;var i=a.sibling,r=a.return;if(D1(a),a===n){gn=null;break e}if(i!==null){i.return=r,gn=i;break e}gn=r}}}var eM={getCacheForType:function(e){var t=Tn(ln),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Tn(ln).controller.signal}},tM=typeof WeakMap=="function"?WeakMap:Map,gt=0,_t=null,lt=null,ut=0,xt=0,oa=null,ji=!1,ll=!1,Lm=!1,Ri=0,jt=0,ur=0,Gr=0,Dm=0,ua=0,Jo=0,ss=null,Qn=null,Lh=!1,Zc=0,q1=0,Rc=1/0,Cc=null,tr=null,dn=0,nr=null,$o=null,Ti=0,Dh=0,kh=null,X1=null,us=0,zh=null;function ha(){return(gt&2)!==0&&ut!==0?ut&-ut:Ke.T!==null?zm():Jb()}function I1(){if(ua===0)if((ut&536870912)===0||ft){var e=Ou;Ou<<=1,(Ou&3932160)===0&&(Ou=262144),ua=e}else ua=536870912;return e=pa.current,e!==null&&(e.flags|=32),ua}function Zn(e,t,n){(e===_t&&(xt===2||xt===9)||e.cancelPendingCommit!==null)&&(el(e,0),Ki(e,ut,ua,!1)),Rs(e,n),((gt&2)===0||e!==_t)&&(e===_t&&((gt&2)===0&&(Gr|=n),jt===4&&Ki(e,ut,ua,!1)),ti(e))}function W1(e,t,n){if((gt&6)!==0)throw Error(Ee(327));var a=!n&&(t&127)===0&&(t&e.expiredLanes)===0||_s(e,t),i=a?iM(e,t):Xd(e,t,!0),r=a;do{if(i===0){ll&&!a&&Ki(e,t,0,!1);break}else{if(n=e.current.alternate,r&&!nM(n)){i=Xd(e,t,!1),r=!1;continue}if(i===2){if(r=t,e.errorRecoveryDisabledLanes&r)var o=0;else o=e.pendingLanes&-536870913,o=o!==0?o:o&536870912?536870912:0;if(o!==0){t=o;e:{var l=e;i=ss;var s=l.current.memoizedState.isDehydrated;if(s&&(el(l,o).flags|=256),o=Xd(l,o,!1),o!==2){if(Lm&&!s){l.errorRecoveryDisabledLanes|=r,Gr|=r,i=4;break e}r=Qn,Qn=i,r!==null&&(Qn===null?Qn=r:Qn.push.apply(Qn,r))}i=o}if(r=!1,i!==2)continue}}if(i===1){el(e,0),Ki(e,t,0,!0);break}e:{switch(a=e,r=i,r){case 0:case 1:throw Error(Ee(345));case 4:if((t&4194048)!==t)break;case 6:Ki(a,t,ua,!ji);break e;case 2:Qn=null;break;case 3:case 5:break;default:throw Error(Ee(329))}if((t&62914560)===t&&(i=Zc+300-ca(),10<i)){if(Ki(a,t,ua,!ji),Nc(a,0,!0)!==0)break e;Ti=t,a.timeoutHandle=fy(ub.bind(null,a,n,Qn,Cc,Lh,t,ua,Gr,Jo,ji,r,"Throttled",-0,0),i);break e}ub(a,n,Qn,Cc,Lh,t,ua,Gr,Jo,ji,r,null,-0,0)}}break}while(!0);ti(e)}function ub(e,t,n,a,i,r,o,l,s,c,u,d,f,h){if(e.timeoutHandle=-1,d=t.subtreeFlags,d&8192||(d&16785408)===16785408){d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:yi},G1(t,r,d);var g=(r&62914560)===r?Zc-ca():(r&4194048)===r?q1-ca():0;if(g=GM(d,g),g!==null){Ti=r,e.cancelPendingCommit=g(fb.bind(null,e,t,r,n,a,i,o,l,s,u,d,null,f,h)),Ki(e,r,o,!c);return}}fb(e,t,r,n,a,i,o,l,s)}function nM(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var a=0;a<n.length;a++){var i=n[a],r=i.getSnapshot;i=i.value;try{if(!ma(r(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Ki(e,t,n,a){t&=~Dm,t&=~Gr,e.suspendedLanes|=t,e.pingedLanes&=~t,a&&(e.warmLanes|=t),a=e.expirationTimes;for(var i=t;0<i;){var r=31-da(i),o=1<<r;a[r]=-1,i&=~o}n!==0&&Kb(e,n,t)}function Jc(){return(gt&6)===0?(Os(0,!1),!1):!0}function km(){if(lt!==null){if(xt===0)var e=lt.return;else e=lt,xi=jr=null,bm(e),Xo=null,bs=0,e=lt;for(;e!==null;)E1(e.alternate,e),e=e.return;lt=null}}function el(e,t){var n=e.timeoutHandle;n!==-1&&(e.timeoutHandle=-1,xM(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Ti=0,km(),_t=e,lt=n=Si(e.current,null),ut=t,xt=0,oa=null,ji=!1,ll=_s(e,t),Lm=!1,Jo=ua=Dm=Gr=ur=jt=0,Qn=ss=null,Lh=!1,(t&8)!==0&&(t|=t&32);var a=e.entangledLanes;if(a!==0)for(e=e.entanglements,a&=t;0<a;){var i=31-da(a),r=1<<i;t|=e[i],a&=~r}return Ri=t,Ic(),n}function Y1(e,t){tt=null,Ke.H=ys,t===ol||t===Yc?(t=Hg(),xt=3):t===cm?(t=Hg(),xt=4):xt=t===Am?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,oa=t,lt===null&&(jt=1,Mc(e,ka(t,e.current)))}function V1(){var e=pa.current;return e===null?!0:(ut&4194048)===ut?Oa===null:(ut&62914560)===ut||(ut&536870912)!==0?e===Oa:!1}function j1(){var e=Ke.H;return Ke.H=ys,e===null?ys:e}function K1(){var e=Ke.A;return Ke.A=eM,e}function Lc(){jt=4,ji||(ut&4194048)!==ut&&pa.current!==null||(ll=!0),(ur&134217727)===0&&(Gr&134217727)===0||_t===null||Ki(_t,ut,ua,!1)}function Xd(e,t,n){var a=gt;gt|=2;var i=j1(),r=K1();(_t!==e||ut!==t)&&(Cc=null,el(e,t)),t=!1;var o=jt;e:do try{if(xt!==0&&lt!==null){var l=lt,s=oa;switch(xt){case 8:km(),o=6;break e;case 3:case 2:case 9:case 6:pa.current===null&&(t=!0);var c=xt;if(xt=0,oa=null,Go(e,l,s,c),n&&ll){o=0;break e}break;default:c=xt,xt=0,oa=null,Go(e,l,s,c)}}aM(),o=jt;break}catch(u){Y1(e,u)}while(!0);return t&&e.shellSuspendCounter++,xi=jr=null,gt=a,Ke.H=i,Ke.A=r,lt===null&&(_t=null,ut=0,Ic()),o}function aM(){for(;lt!==null;)Q1(lt)}function iM(e,t){var n=gt;gt|=2;var a=j1(),i=K1();_t!==e||ut!==t?(Cc=null,Rc=ca()+500,el(e,t)):ll=_s(e,t);e:do try{if(xt!==0&&lt!==null){t=lt;var r=oa;t:switch(xt){case 1:xt=0,oa=null,Go(e,t,r,1);break;case 2:case 9:if(Ng(r)){xt=0,oa=null,cb(t);break}t=function(){xt!==2&&xt!==9||_t!==e||(xt=7),ti(e)},r.then(t,t);break e;case 3:xt=7;break e;case 4:xt=5;break e;case 7:Ng(r)?(xt=0,oa=null,cb(t)):(xt=0,oa=null,Go(e,t,r,7));break;case 5:var o=null;switch(lt.tag){case 26:o=lt.memoizedState;case 5:case 27:var l=lt;if(o?gy(o):l.stateNode.complete){xt=0,oa=null;var s=l.sibling;if(s!==null)lt=s;else{var c=l.return;c!==null?(lt=c,$c(c)):lt=null}break t}}xt=0,oa=null,Go(e,t,r,5);break;case 6:xt=0,oa=null,Go(e,t,r,6);break;case 8:km(),jt=6;break e;default:throw Error(Ee(462))}}rM();break}catch(u){Y1(e,u)}while(!0);return xi=jr=null,Ke.H=a,Ke.A=i,gt=n,lt!==null?0:(_t=null,ut=0,Ic(),jt)}function rM(){for(;lt!==null&&!RT();)Q1(lt)}function Q1(e){var t=T1(e.alternate,e,Ri);e.memoizedProps=e.pendingProps,t===null?$c(e):lt=t}function cb(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=ab(n,t,t.pendingProps,t.type,void 0,ut);break;case 11:t=ab(n,t,t.pendingProps,t.type.render,t.ref,ut);break;case 5:bm(t);default:E1(n,t),t=lt=Ev(t,Ri),t=T1(n,t,Ri)}e.memoizedProps=e.pendingProps,t===null?$c(e):lt=t}function Go(e,t,n,a){xi=jr=null,bm(t),Xo=null,bs=0;var i=t.return;try{if(VE(e,i,t,n,ut)){jt=1,Mc(e,ka(n,e.current)),lt=null;return}}catch(r){if(i!==null)throw lt=i,r;jt=1,Mc(e,ka(n,e.current)),lt=null;return}t.flags&32768?(ft||a===1?e=!0:ll||(ut&536870912)!==0?e=!1:(ji=e=!0,(a===2||a===9||a===3||a===6)&&(a=pa.current,a!==null&&a.tag===13&&(a.flags|=16384))),Z1(t,e)):$c(t)}function $c(e){var t=e;do{if((t.flags&32768)!==0){Z1(t,ji);return}e=t.return;var n=QE(t.alternate,t,Ri);if(n!==null){lt=n;return}if(t=t.sibling,t!==null){lt=t;return}lt=t=e}while(t!==null);jt===0&&(jt=5)}function Z1(e,t){do{var n=ZE(e.alternate,e);if(n!==null){n.flags&=32767,lt=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){lt=e;return}lt=e=n}while(e!==null);jt=6,lt=null}function fb(e,t,n,a,i,r,o,l,s){e.cancelPendingCommit=null;do ef();while(dn!==0);if((gt&6)!==0)throw Error(Ee(327));if(t!==null){if(t===e.current)throw Error(Ee(177));if(r=t.lanes|t.childLanes,r|=am,GT(e,n,r,o,l,s),e===_t&&(lt=_t=null,ut=0),$o=t,nr=e,Ti=n,Dh=r,kh=i,X1=a,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,uM(mc,function(){return ny(),null})):(e.callbackNode=null,e.callbackPriority=0),a=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||a){a=Ke.T,Ke.T=null,i=bt.p,bt.p=2,o=gt,gt|=4;try{JE(e,t,n)}finally{gt=o,bt.p=i,Ke.T=a}}dn=1,J1(),$1(),ey()}}function J1(){if(dn===1){dn=0;var e=nr,t=$o,n=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||n){n=Ke.T,Ke.T=null;var a=bt.p;bt.p=2;var i=gt;gt|=4;try{F1(t,e);var r=Ph,o=gv(e.containerInfo),l=r.focusedElem,s=r.selectionRange;if(o!==l&&l&&l.ownerDocument&&pv(l.ownerDocument.documentElement,l)){if(s!==null&&nm(l)){var c=s.start,u=s.end;if(u===void 0&&(u=c),"selectionStart"in l)l.selectionStart=c,l.selectionEnd=Math.min(u,l.value.length);else{var d=l.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var h=f.getSelection(),g=l.textContent.length,p=Math.min(s.start,g),y=s.end===void 0?p:Math.min(s.end,g);!h.extend&&p>y&&(o=y,y=p,p=o);var m=zg(l,p),b=zg(l,y);if(m&&b&&(h.rangeCount!==1||h.anchorNode!==m.node||h.anchorOffset!==m.offset||h.focusNode!==b.node||h.focusOffset!==b.offset)){var v=d.createRange();v.setStart(m.node,m.offset),h.removeAllRanges(),p>y?(h.addRange(v),h.extend(b.node,b.offset)):(v.setEnd(b.node,b.offset),h.addRange(v))}}}}for(d=[],h=l;h=h.parentNode;)h.nodeType===1&&d.push({element:h,left:h.scrollLeft,top:h.scrollTop});for(typeof l.focus=="function"&&l.focus(),l=0;l<d.length;l++){var S=d[l];S.element.scrollLeft=S.left,S.element.scrollTop=S.top}}Gc=!!Bh,Ph=Bh=null}finally{gt=i,bt.p=a,Ke.T=n}}e.current=t,dn=2}}function $1(){if(dn===2){dn=0;var e=nr,t=$o,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=Ke.T,Ke.T=null;var a=bt.p;bt.p=2;var i=gt;gt|=4;try{L1(e,t.alternate,t)}finally{gt=i,bt.p=a,Ke.T=n}}dn=3}}function ey(){if(dn===4||dn===3){dn=0,CT();var e=nr,t=$o,n=Ti,a=X1;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?dn=5:(dn=0,$o=nr=null,ty(e,e.pendingLanes));var i=e.pendingLanes;if(i===0&&(tr=null),Kh(n),t=t.stateNode,fa&&typeof fa.onCommitFiberRoot=="function")try{fa.onCommitFiberRoot(As,t,void 0,(t.current.flags&128)===128)}catch{}if(a!==null){t=Ke.T,i=bt.p,bt.p=2,Ke.T=null;try{for(var r=e.onRecoverableError,o=0;o<a.length;o++){var l=a[o];r(l.value,{componentStack:l.stack})}}finally{Ke.T=t,bt.p=i}}(Ti&3)!==0&&ef(),ti(e),i=e.pendingLanes,(n&261930)!==0&&(i&42)!==0?e===zh?us++:(us=0,zh=e):us=0,Os(0,!1)}}function ty(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Ds(t)))}function ef(){return J1(),$1(),ey(),ny()}function ny(){if(dn!==5)return!1;var e=nr,t=Dh;Dh=0;var n=Kh(Ti),a=Ke.T,i=bt.p;try{bt.p=32>n?32:n,Ke.T=null,n=kh,kh=null;var r=nr,o=Ti;if(dn=0,$o=nr=null,Ti=0,(gt&6)!==0)throw Error(Ee(331));var l=gt;if(gt|=4,N1(r.current),P1(r,r.current,o,n),gt=l,Os(0,!1),fa&&typeof fa.onPostCommitFiberRoot=="function")try{fa.onPostCommitFiberRoot(As,r)}catch{}return!0}finally{bt.p=i,Ke.T=a,ty(e,t)}}function db(e,t,n){t=ka(n,t),t=Ah(e.stateNode,t,2),e=er(e,t,2),e!==null&&(Rs(e,2),ti(e))}function St(e,t,n){if(e.tag===3)db(e,e,n);else for(;t!==null;){if(t.tag===3){db(t,e,n);break}else if(t.tag===1){var a=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(tr===null||!tr.has(a))){e=ka(n,e),n=b1(2),a=er(t,n,2),a!==null&&(v1(n,a,t,e),Rs(a,2),ti(a));break}}t=t.return}}function Id(e,t,n){var a=e.pingCache;if(a===null){a=e.pingCache=new tM;var i=new Set;a.set(t,i)}else i=a.get(t),i===void 0&&(i=new Set,a.set(t,i));i.has(n)||(Lm=!0,i.add(n),e=oM.bind(null,e,t,n),t.then(e,e))}function oM(e,t,n){var a=e.pingCache;a!==null&&a.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,_t===e&&(ut&n)===n&&(jt===4||jt===3&&(ut&62914560)===ut&&300>ca()-Zc?(gt&2)===0&&el(e,0):Dm|=n,Jo===ut&&(Jo=0)),ti(e)}function ay(e,t){t===0&&(t=jb()),e=Vr(e,t),e!==null&&(Rs(e,t),ti(e))}function lM(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),ay(e,n)}function sM(e,t){var n=0;switch(e.tag){case 31:case 13:var a=e.stateNode,i=e.memoizedState;i!==null&&(n=i.retryLane);break;case 19:a=e.stateNode;break;case 22:a=e.stateNode._retryCache;break;default:throw Error(Ee(314))}a!==null&&a.delete(t),ay(e,n)}function uM(e,t){return Vh(e,t)}var Dc=null,Ao=null,Oh=!1,kc=!1,Wd=!1,Qi=0;function ti(e){e!==Ao&&e.next===null&&(Ao===null?Dc=Ao=e:Ao=Ao.next=e),kc=!0,Oh||(Oh=!0,fM())}function Os(e,t){if(!Wd&&kc){Wd=!0;do for(var n=!1,a=Dc;a!==null;){if(!t)if(e!==0){var i=a.pendingLanes;if(i===0)var r=0;else{var o=a.suspendedLanes,l=a.pingedLanes;r=(1<<31-da(42|e)+1)-1,r&=i&~(o&~l),r=r&201326741?r&201326741|1:r?r|2:0}r!==0&&(n=!0,hb(a,r))}else r=ut,r=Nc(a,a===_t?r:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(r&3)===0||_s(a,r)||(n=!0,hb(a,r));a=a.next}while(n);Wd=!1}}function cM(){iy()}function iy(){kc=Oh=!1;var e=0;Qi!==0&&yM()&&(e=Qi);for(var t=ca(),n=null,a=Dc;a!==null;){var i=a.next,r=ry(a,t);r===0?(a.next=null,n===null?Dc=i:n.next=i,i===null&&(Ao=n)):(n=a,(e!==0||(r&3)!==0)&&(kc=!0)),a=i}dn!==0&&dn!==5||Os(e,!1),Qi!==0&&(Qi=0)}function ry(e,t){for(var n=e.suspendedLanes,a=e.pingedLanes,i=e.expirationTimes,r=e.pendingLanes&-62914561;0<r;){var o=31-da(r),l=1<<o,s=i[o];s===-1?((l&n)===0||(l&a)!==0)&&(i[o]=PT(l,t)):s<=t&&(e.expiredLanes|=l),r&=~l}if(t=_t,n=ut,n=Nc(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a=e.callbackNode,n===0||e===t&&(xt===2||xt===9)||e.cancelPendingCommit!==null)return a!==null&&a!==null&&xd(a),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||_s(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(a!==null&&xd(a),Kh(n)){case 2:case 8:n=Yb;break;case 32:n=mc;break;case 268435456:n=Vb;break;default:n=mc}return a=oy.bind(null,e),n=Vh(n,a),e.callbackPriority=t,e.callbackNode=n,t}return a!==null&&a!==null&&xd(a),e.callbackPriority=2,e.callbackNode=null,2}function oy(e,t){if(dn!==0&&dn!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(ef()&&e.callbackNode!==n)return null;var a=ut;return a=Nc(e,e===_t?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),a===0?null:(W1(e,a,t),ry(e,ca()),e.callbackNode!=null&&e.callbackNode===n?oy.bind(null,e):null)}function hb(e,t){if(ef())return null;W1(e,t,!0)}function fM(){SM(function(){(gt&6)!==0?Vh(Wb,cM):iy()})}function zm(){if(Qi===0){var e=Ko;e===0&&(e=zu,zu<<=1,(zu&261888)===0&&(zu=256)),Qi=e}return Qi}function mb(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Zu(""+e)}function pb(e,t){var n=t.ownerDocument.createElement("input");return n.name=t.name,n.value=t.value,e.id&&n.setAttribute("form",e.id),t.parentNode.insertBefore(n,t),e=new FormData(e),n.parentNode.removeChild(n),e}function dM(e,t,n,a,i){if(t==="submit"&&n&&n.stateNode===i){var r=mb((i[Jn]||null).action),o=a.submitter;o&&(t=(t=o[Jn]||null)?mb(t.formAction):o.getAttribute("formAction"),t!==null&&(r=t,o=null));var l=new Hc("action","action",null,a,i);e.push({event:l,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(Qi!==0){var s=o?pb(i,o):new FormData(i);Eh(n,{pending:!0,data:s,method:i.method,action:r},null,s)}}else typeof r=="function"&&(l.preventDefault(),s=o?pb(i,o):new FormData(i),Eh(n,{pending:!0,data:s,method:i.method,action:r},r,s))},currentTarget:i}]})}}for(Wu=0;Wu<dh.length;Wu++)Yu=dh[Wu],gb=Yu.toLowerCase(),bb=Yu[0].toUpperCase()+Yu.slice(1),Ya(gb,"on"+bb);var Yu,gb,bb,Wu;Ya(vv,"onAnimationEnd");Ya(yv,"onAnimationIteration");Ya(xv,"onAnimationStart");Ya("dblclick","onDoubleClick");Ya("focusin","onFocus");Ya("focusout","onBlur");Ya(LE,"onTransitionRun");Ya(DE,"onTransitionStart");Ya(kE,"onTransitionCancel");Ya(Sv,"onTransitionEnd");Vo("onMouseEnter",["mouseout","mouseover"]);Vo("onMouseLeave",["mouseout","mouseover"]);Vo("onPointerEnter",["pointerout","pointerover"]);Vo("onPointerLeave",["pointerout","pointerover"]);Ir("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ir("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ir("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ir("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ir("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ir("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var xs="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),hM=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(xs));function ly(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var a=e[n],i=a.event;a=a.listeners;e:{var r=void 0;if(t)for(var o=a.length-1;0<=o;o--){var l=a[o],s=l.instance,c=l.currentTarget;if(l=l.listener,s!==r&&i.isPropagationStopped())break e;r=l,i.currentTarget=c;try{r(i)}catch(u){gc(u)}i.currentTarget=null,r=s}else for(o=0;o<a.length;o++){if(l=a[o],s=l.instance,c=l.currentTarget,l=l.listener,s!==r&&i.isPropagationStopped())break e;r=l,i.currentTarget=c;try{r(i)}catch(u){gc(u)}i.currentTarget=null,r=s}}}}function ot(e,t){var n=t[ih];n===void 0&&(n=t[ih]=new Set);var a=e+"__bubble";n.has(a)||(sy(t,e,2,!1),n.add(a))}function Yd(e,t,n){var a=0;t&&(a|=4),sy(n,e,a,t)}var Vu="_reactListening"+Math.random().toString(36).slice(2);function Om(e){if(!e[Vu]){e[Vu]=!0,$b.forEach(function(n){n!=="selectionchange"&&(hM.has(n)||Yd(n,!1,e),Yd(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Vu]||(t[Vu]=!0,Yd("selectionchange",!1,t))}}function sy(e,t,n,a){switch(Sy(t)){case 2:var i=HM;break;case 8:i=qM;break;default:i=Gm}n=i.bind(null,t,n,e),i=void 0,!uh||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(i=!0),a?i!==void 0?e.addEventListener(t,n,{capture:!0,passive:i}):e.addEventListener(t,n,!0):i!==void 0?e.addEventListener(t,n,{passive:i}):e.addEventListener(t,n,!1)}function Vd(e,t,n,a,i){var r=a;if((t&1)===0&&(t&2)===0&&a!==null)e:for(;;){if(a===null)return;var o=a.tag;if(o===3||o===4){var l=a.stateNode.containerInfo;if(l===i)break;if(o===4)for(o=a.return;o!==null;){var s=o.tag;if((s===3||s===4)&&o.stateNode.containerInfo===i)return;o=o.return}for(;l!==null;){if(o=Co(l),o===null)return;if(s=o.tag,s===5||s===6||s===26||s===27){a=r=o;continue e}l=l.parentNode}}a=a.return}lv(function(){var c=r,u=Jh(n),d=[];e:{var f=wv.get(e);if(f!==void 0){var h=Hc,g=e;switch(e){case"keypress":if($u(n)===0)break e;case"keydown":case"keyup":h=sE;break;case"focusin":g="focus",h=Md;break;case"focusout":g="blur",h=Md;break;case"beforeblur":case"afterblur":h=Md;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":h=Eg;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":h=QT;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":h=fE;break;case vv:case yv:case xv:h=$T;break;case Sv:h=hE;break;case"scroll":case"scrollend":h=jT;break;case"wheel":h=pE;break;case"copy":case"cut":case"paste":h=tE;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":h=Ag;break;case"toggle":case"beforetoggle":h=bE}var p=(t&4)!==0,y=!p&&(e==="scroll"||e==="scrollend"),m=p?f!==null?f+"Capture":null:f;p=[];for(var b=c,v;b!==null;){var S=b;if(v=S.stateNode,S=S.tag,S!==5&&S!==26&&S!==27||v===null||m===null||(S=ds(b,m),S!=null&&p.push(Ss(b,S,v))),y)break;b=b.return}0<p.length&&(f=new h(f,g,null,n,u),d.push({event:f,listeners:p}))}}if((t&7)===0){e:{if(f=e==="mouseover"||e==="pointerover",h=e==="mouseout"||e==="pointerout",f&&n!==sh&&(g=n.relatedTarget||n.fromElement)&&(Co(g)||g[al]))break e;if((h||f)&&(f=u.window===u?u:(f=u.ownerDocument)?f.defaultView||f.parentWindow:window,h?(g=n.relatedTarget||n.toElement,h=c,g=g?Co(g):null,g!==null&&(y=Ms(g),p=g.tag,g!==y||p!==5&&p!==27&&p!==6)&&(g=null)):(h=null,g=c),h!==g)){if(p=Eg,S="onMouseLeave",m="onMouseEnter",b="mouse",(e==="pointerout"||e==="pointerover")&&(p=Ag,S="onPointerLeave",m="onPointerEnter",b="pointer"),y=h==null?f:Kl(h),v=g==null?f:Kl(g),f=new p(S,b+"leave",h,n,u),f.target=y,f.relatedTarget=v,S=null,Co(u)===c&&(p=new p(m,b+"enter",g,n,u),p.target=v,p.relatedTarget=y,S=p),y=S,h&&g)t:{for(p=mM,m=h,b=g,v=0,S=m;S;S=p(S))v++;S=0;for(var x=b;x;x=p(x))S++;for(;0<v-S;)m=p(m),v--;for(;0<S-v;)b=p(b),S--;for(;v--;){if(m===b||b!==null&&m===b.alternate){p=m;break t}m=p(m),b=p(b)}p=null}else p=null;h!==null&&vb(d,f,h,p,!1),g!==null&&y!==null&&vb(d,y,g,p,!0)}}e:{if(f=c?Kl(c):window,h=f.nodeName&&f.nodeName.toLowerCase(),h==="select"||h==="input"&&f.type==="file")var T=Lg;else if(Cg(f))if(hv)T=_E;else{T=ME;var w=EE}else h=f.nodeName,!h||h.toLowerCase()!=="input"||f.type!=="checkbox"&&f.type!=="radio"?c&&Zh(c.elementType)&&(T=Lg):T=AE;if(T&&(T=T(e,c))){dv(d,T,n,u);break e}w&&w(e,f,c),e==="focusout"&&c&&f.type==="number"&&c.memoizedProps.value!=null&&lh(f,"number",f.value)}switch(w=c?Kl(c):window,e){case"focusin":(Cg(w)||w.contentEditable==="true")&&(ko=w,ch=c,es=null);break;case"focusout":es=ch=ko=null;break;case"mousedown":fh=!0;break;case"contextmenu":case"mouseup":case"dragend":fh=!1,Og(d,n,u);break;case"selectionchange":if(CE)break;case"keydown":case"keyup":Og(d,n,u)}var E;if(tm)e:{switch(e){case"compositionstart":var M="onCompositionStart";break e;case"compositionend":M="onCompositionEnd";break e;case"compositionupdate":M="onCompositionUpdate";break e}M=void 0}else Do?cv(e,n)&&(M="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(M="onCompositionStart");M&&(uv&&n.locale!=="ko"&&(Do||M!=="onCompositionStart"?M==="onCompositionEnd"&&Do&&(E=sv()):(Vi=u,$h="value"in Vi?Vi.value:Vi.textContent,Do=!0)),w=zc(c,M),0<w.length&&(M=new Mg(M,e,null,n,u),d.push({event:M,listeners:w}),E?M.data=E:(E=fv(n),E!==null&&(M.data=E)))),(E=yE?xE(e,n):SE(e,n))&&(M=zc(c,"onBeforeInput"),0<M.length&&(w=new Mg("onBeforeInput","beforeinput",null,n,u),d.push({event:w,listeners:M}),w.data=E)),dM(d,e,c,n,u)}ly(d,t)})}function Ss(e,t,n){return{instance:e,listener:t,currentTarget:n}}function zc(e,t){for(var n=t+"Capture",a=[];e!==null;){var i=e,r=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||r===null||(i=ds(e,n),i!=null&&a.unshift(Ss(e,i,r)),i=ds(e,t),i!=null&&a.push(Ss(e,i,r))),e.tag===3)return a;e=e.return}return[]}function mM(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function vb(e,t,n,a,i){for(var r=t._reactName,o=[];n!==null&&n!==a;){var l=n,s=l.alternate,c=l.stateNode;if(l=l.tag,s!==null&&s===a)break;l!==5&&l!==26&&l!==27||c===null||(s=c,i?(c=ds(n,r),c!=null&&o.unshift(Ss(n,c,s))):i||(c=ds(n,r),c!=null&&o.push(Ss(n,c,s)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var pM=/\r\n?/g,gM=/\u0000|\uFFFD/g;function yb(e){return(typeof e=="string"?e:""+e).replace(pM,`
`).replace(gM,"")}function uy(e,t){return t=yb(t),yb(e)===t}function Et(e,t,n,a,i,r){switch(n){case"children":typeof a=="string"?t==="body"||t==="textarea"&&a===""||jo(e,a):(typeof a=="number"||typeof a=="bigint")&&t!=="body"&&jo(e,""+a);break;case"className":Bu(e,"class",a);break;case"tabIndex":Bu(e,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":Bu(e,n,a);break;case"style":ov(e,a,r);break;case"data":if(t!=="object"){Bu(e,"data",a);break}case"src":case"href":if(a===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(n);break}a=Zu(""+a),e.setAttribute(n,a);break;case"action":case"formAction":if(typeof a=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof r=="function"&&(n==="formAction"?(t!=="input"&&Et(e,t,"name",i.name,i,null),Et(e,t,"formEncType",i.formEncType,i,null),Et(e,t,"formMethod",i.formMethod,i,null),Et(e,t,"formTarget",i.formTarget,i,null)):(Et(e,t,"encType",i.encType,i,null),Et(e,t,"method",i.method,i,null),Et(e,t,"target",i.target,i,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){e.removeAttribute(n);break}a=Zu(""+a),e.setAttribute(n,a);break;case"onClick":a!=null&&(e.onclick=yi);break;case"onScroll":a!=null&&ot("scroll",e);break;case"onScrollEnd":a!=null&&ot("scrollend",e);break;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(Ee(61));if(n=a.__html,n!=null){if(i.children!=null)throw Error(Ee(60));e.innerHTML=n}}break;case"multiple":e.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":e.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){e.removeAttribute("xlink:href");break}n=Zu(""+a),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,""+a):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":a===!0?e.setAttribute(n,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?e.setAttribute(n,a):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?e.setAttribute(n,a):e.removeAttribute(n);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?e.removeAttribute(n):e.setAttribute(n,a);break;case"popover":ot("beforetoggle",e),ot("toggle",e),Qu(e,"popover",a);break;case"xlinkActuate":fi(e,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":fi(e,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":fi(e,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":fi(e,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":fi(e,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":fi(e,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":fi(e,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":fi(e,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":fi(e,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":Qu(e,"is",a);break;case"innerText":case"textContent":break;default:(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(n=YT.get(n)||n,Qu(e,n,a))}}function Fh(e,t,n,a,i,r){switch(n){case"style":ov(e,a,r);break;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(Ee(61));if(n=a.__html,n!=null){if(i.children!=null)throw Error(Ee(60));e.innerHTML=n}}break;case"children":typeof a=="string"?jo(e,a):(typeof a=="number"||typeof a=="bigint")&&jo(e,""+a);break;case"onScroll":a!=null&&ot("scroll",e);break;case"onScrollEnd":a!=null&&ot("scrollend",e);break;case"onClick":a!=null&&(e.onclick=yi);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!ev.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(i=n.endsWith("Capture"),t=n.slice(2,i?n.length-7:void 0),r=e[Jn]||null,r=r!=null?r[n]:null,typeof r=="function"&&e.removeEventListener(t,r,i),typeof a=="function")){typeof r!="function"&&r!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(t,a,i);break e}n in e?e[n]=a:a===!0?e.setAttribute(n,""):Qu(e,n,a)}}}function En(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ot("error",e),ot("load",e);var a=!1,i=!1,r;for(r in n)if(n.hasOwnProperty(r)){var o=n[r];if(o!=null)switch(r){case"src":a=!0;break;case"srcSet":i=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(Ee(137,t));default:Et(e,t,r,o,n,null)}}i&&Et(e,t,"srcSet",n.srcSet,n,null),a&&Et(e,t,"src",n.src,n,null);return;case"input":ot("invalid",e);var l=r=o=i=null,s=null,c=null;for(a in n)if(n.hasOwnProperty(a)){var u=n[a];if(u!=null)switch(a){case"name":i=u;break;case"type":o=u;break;case"checked":s=u;break;case"defaultChecked":c=u;break;case"value":r=u;break;case"defaultValue":l=u;break;case"children":case"dangerouslySetInnerHTML":if(u!=null)throw Error(Ee(137,t));break;default:Et(e,t,a,u,n,null)}}av(e,r,l,s,c,o,i,!1);return;case"select":ot("invalid",e),a=o=r=null;for(i in n)if(n.hasOwnProperty(i)&&(l=n[i],l!=null))switch(i){case"value":r=l;break;case"defaultValue":o=l;break;case"multiple":a=l;default:Et(e,t,i,l,n,null)}t=r,n=o,e.multiple=!!a,t!=null?No(e,!!a,t,!1):n!=null&&No(e,!!a,n,!0);return;case"textarea":ot("invalid",e),r=i=a=null;for(o in n)if(n.hasOwnProperty(o)&&(l=n[o],l!=null))switch(o){case"value":a=l;break;case"defaultValue":i=l;break;case"children":r=l;break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(Ee(91));break;default:Et(e,t,o,l,n,null)}rv(e,a,i,r);return;case"option":for(s in n)n.hasOwnProperty(s)&&(a=n[s],a!=null)&&(s==="selected"?e.selected=a&&typeof a!="function"&&typeof a!="symbol":Et(e,t,s,a,n,null));return;case"dialog":ot("beforetoggle",e),ot("toggle",e),ot("cancel",e),ot("close",e);break;case"iframe":case"object":ot("load",e);break;case"video":case"audio":for(a=0;a<xs.length;a++)ot(xs[a],e);break;case"image":ot("error",e),ot("load",e);break;case"details":ot("toggle",e);break;case"embed":case"source":case"link":ot("error",e),ot("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(c in n)if(n.hasOwnProperty(c)&&(a=n[c],a!=null))switch(c){case"children":case"dangerouslySetInnerHTML":throw Error(Ee(137,t));default:Et(e,t,c,a,n,null)}return;default:if(Zh(t)){for(u in n)n.hasOwnProperty(u)&&(a=n[u],a!==void 0&&Fh(e,t,u,a,n,void 0));return}}for(l in n)n.hasOwnProperty(l)&&(a=n[l],a!=null&&Et(e,t,l,a,n,null))}function bM(e,t,n,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var i=null,r=null,o=null,l=null,s=null,c=null,u=null;for(h in n){var d=n[h];if(n.hasOwnProperty(h)&&d!=null)switch(h){case"checked":break;case"value":break;case"defaultValue":s=d;default:a.hasOwnProperty(h)||Et(e,t,h,null,a,d)}}for(var f in a){var h=a[f];if(d=n[f],a.hasOwnProperty(f)&&(h!=null||d!=null))switch(f){case"type":r=h;break;case"name":i=h;break;case"checked":c=h;break;case"defaultChecked":u=h;break;case"value":o=h;break;case"defaultValue":l=h;break;case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(Ee(137,t));break;default:h!==d&&Et(e,t,f,h,a,d)}}oh(e,o,l,s,c,u,r,i);return;case"select":h=o=l=f=null;for(r in n)if(s=n[r],n.hasOwnProperty(r)&&s!=null)switch(r){case"value":break;case"multiple":h=s;default:a.hasOwnProperty(r)||Et(e,t,r,null,a,s)}for(i in a)if(r=a[i],s=n[i],a.hasOwnProperty(i)&&(r!=null||s!=null))switch(i){case"value":f=r;break;case"defaultValue":l=r;break;case"multiple":o=r;default:r!==s&&Et(e,t,i,r,a,s)}t=l,n=o,a=h,f!=null?No(e,!!n,f,!1):!!a!=!!n&&(t!=null?No(e,!!n,t,!0):No(e,!!n,n?[]:"",!1));return;case"textarea":h=f=null;for(l in n)if(i=n[l],n.hasOwnProperty(l)&&i!=null&&!a.hasOwnProperty(l))switch(l){case"value":break;case"children":break;default:Et(e,t,l,null,a,i)}for(o in a)if(i=a[o],r=n[o],a.hasOwnProperty(o)&&(i!=null||r!=null))switch(o){case"value":f=i;break;case"defaultValue":h=i;break;case"children":break;case"dangerouslySetInnerHTML":if(i!=null)throw Error(Ee(91));break;default:i!==r&&Et(e,t,o,i,a,r)}iv(e,f,h);return;case"option":for(var g in n)f=n[g],n.hasOwnProperty(g)&&f!=null&&!a.hasOwnProperty(g)&&(g==="selected"?e.selected=!1:Et(e,t,g,null,a,f));for(s in a)f=a[s],h=n[s],a.hasOwnProperty(s)&&f!==h&&(f!=null||h!=null)&&(s==="selected"?e.selected=f&&typeof f!="function"&&typeof f!="symbol":Et(e,t,s,f,a,h));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var p in n)f=n[p],n.hasOwnProperty(p)&&f!=null&&!a.hasOwnProperty(p)&&Et(e,t,p,null,a,f);for(c in a)if(f=a[c],h=n[c],a.hasOwnProperty(c)&&f!==h&&(f!=null||h!=null))switch(c){case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(Ee(137,t));break;default:Et(e,t,c,f,a,h)}return;default:if(Zh(t)){for(var y in n)f=n[y],n.hasOwnProperty(y)&&f!==void 0&&!a.hasOwnProperty(y)&&Fh(e,t,y,void 0,a,f);for(u in a)f=a[u],h=n[u],!a.hasOwnProperty(u)||f===h||f===void 0&&h===void 0||Fh(e,t,u,f,a,h);return}}for(var m in n)f=n[m],n.hasOwnProperty(m)&&f!=null&&!a.hasOwnProperty(m)&&Et(e,t,m,null,a,f);for(d in a)f=a[d],h=n[d],!a.hasOwnProperty(d)||f===h||f==null&&h==null||Et(e,t,d,f,a,h)}function xb(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function vM(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),a=0;a<n.length;a++){var i=n[a],r=i.transferSize,o=i.initiatorType,l=i.duration;if(r&&l&&xb(o)){for(o=0,l=i.responseEnd,a+=1;a<n.length;a++){var s=n[a],c=s.startTime;if(c>l)break;var u=s.transferSize,d=s.initiatorType;u&&xb(d)&&(s=s.responseEnd,o+=u*(s<l?1:(l-c)/(s-c)))}if(--a,t+=8*(r+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Bh=null,Ph=null;function Oc(e){return e.nodeType===9?e:e.ownerDocument}function Sb(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function cy(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function Gh(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var jd=null;function yM(){var e=window.event;return e&&e.type==="popstate"?e===jd?!1:(jd=e,!0):(jd=null,!1)}var fy=typeof setTimeout=="function"?setTimeout:void 0,xM=typeof clearTimeout=="function"?clearTimeout:void 0,wb=typeof Promise=="function"?Promise:void 0,SM=typeof queueMicrotask=="function"?queueMicrotask:typeof wb<"u"?function(e){return wb.resolve(null).then(e).catch(wM)}:fy;function wM(e){setTimeout(function(){throw e})}function fr(e){return e==="head"}function Tb(e,t){var n=t,a=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8)if(n=i.data,n==="/$"||n==="/&"){if(a===0){e.removeChild(i),nl(t);return}a--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")a++;else if(n==="html")cs(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,cs(n);for(var r=n.firstChild;r;){var o=r.nextSibling,l=r.nodeName;r[Cs]||l==="SCRIPT"||l==="STYLE"||l==="LINK"&&r.rel.toLowerCase()==="stylesheet"||n.removeChild(r),r=o}}else n==="body"&&cs(e.ownerDocument.body);n=i}while(n);nl(t)}function Eb(e,t){var n=e;e=0;do{var a=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),a&&a.nodeType===8)if(n=a.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=a}while(n)}function Uh(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":Uh(n),Qh(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function TM(e,t,n,a){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!a&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(a){if(!e[Cs])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(r=e.getAttribute("rel"),r==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(r!==i.rel||e.getAttribute("href")!==(i.href==null||i.href===""?null:i.href)||e.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute("title")!==(i.title==null?null:i.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(r=e.getAttribute("src"),(r!==(i.src==null?null:i.src)||e.getAttribute("type")!==(i.type==null?null:i.type)||e.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin))&&r&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var r=i.name==null?null:""+i.name;if(i.type==="hidden"&&e.getAttribute("name")===r)return e}else return e;if(e=Fa(e.nextSibling),e===null)break}return null}function EM(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Fa(e.nextSibling),e===null))return null;return e}function dy(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Fa(e.nextSibling),e===null))return null;return e}function Nh(e){return e.data==="$?"||e.data==="$~"}function Hh(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function MM(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var a=function(){t(),n.removeEventListener("DOMContentLoaded",a)};n.addEventListener("DOMContentLoaded",a),e._reactRetry=a}}function Fa(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var qh=null;function Mb(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return Fa(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function Ab(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function hy(e,t,n){switch(t=Oc(n),e){case"html":if(e=t.documentElement,!e)throw Error(Ee(452));return e;case"head":if(e=t.head,!e)throw Error(Ee(453));return e;case"body":if(e=t.body,!e)throw Error(Ee(454));return e;default:throw Error(Ee(451))}}function cs(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Qh(e)}var Ba=new Map,_b=new Set;function Fc(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var Ci=bt.d;bt.d={f:AM,r:_M,D:RM,C:CM,L:LM,m:DM,X:zM,S:kM,M:OM};function AM(){var e=Ci.f(),t=Jc();return e||t}function _M(e){var t=il(e);t!==null&&t.tag===5&&t.type==="form"?o1(t):Ci.r(e)}var sl=typeof document>"u"?null:document;function my(e,t,n){var a=sl;if(a&&typeof t=="string"&&t){var i=Da(t);i='link[rel="'+e+'"][href="'+i+'"]',typeof n=="string"&&(i+='[crossorigin="'+n+'"]'),_b.has(i)||(_b.add(i),e={rel:e,crossOrigin:n,href:t},a.querySelector(i)===null&&(t=a.createElement("link"),En(t,"link",e),bn(t),a.head.appendChild(t)))}}function RM(e){Ci.D(e),my("dns-prefetch",e,null)}function CM(e,t){Ci.C(e,t),my("preconnect",e,t)}function LM(e,t,n){Ci.L(e,t,n);var a=sl;if(a&&e&&t){var i='link[rel="preload"][as="'+Da(t)+'"]';t==="image"&&n&&n.imageSrcSet?(i+='[imagesrcset="'+Da(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(i+='[imagesizes="'+Da(n.imageSizes)+'"]')):i+='[href="'+Da(e)+'"]';var r=i;switch(t){case"style":r=tl(e);break;case"script":r=ul(e)}Ba.has(r)||(e=Bt({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),Ba.set(r,e),a.querySelector(i)!==null||t==="style"&&a.querySelector(Fs(r))||t==="script"&&a.querySelector(Bs(r))||(t=a.createElement("link"),En(t,"link",e),bn(t),a.head.appendChild(t)))}}function DM(e,t){Ci.m(e,t);var n=sl;if(n&&e){var a=t&&typeof t.as=="string"?t.as:"script",i='link[rel="modulepreload"][as="'+Da(a)+'"][href="'+Da(e)+'"]',r=i;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":r=ul(e)}if(!Ba.has(r)&&(e=Bt({rel:"modulepreload",href:e},t),Ba.set(r,e),n.querySelector(i)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Bs(r)))return}a=n.createElement("link"),En(a,"link",e),bn(a),n.head.appendChild(a)}}}function kM(e,t,n){Ci.S(e,t,n);var a=sl;if(a&&e){var i=Uo(a).hoistableStyles,r=tl(e);t=t||"default";var o=i.get(r);if(!o){var l={loading:0,preload:null};if(o=a.querySelector(Fs(r)))l.loading=5;else{e=Bt({rel:"stylesheet",href:e,"data-precedence":t},n),(n=Ba.get(r))&&Fm(e,n);var s=o=a.createElement("link");bn(s),En(s,"link",e),s._p=new Promise(function(c,u){s.onload=c,s.onerror=u}),s.addEventListener("load",function(){l.loading|=1}),s.addEventListener("error",function(){l.loading|=2}),l.loading|=4,lc(o,t,a)}o={type:"stylesheet",instance:o,count:1,state:l},i.set(r,o)}}}function zM(e,t){Ci.X(e,t);var n=sl;if(n&&e){var a=Uo(n).hoistableScripts,i=ul(e),r=a.get(i);r||(r=n.querySelector(Bs(i)),r||(e=Bt({src:e,async:!0},t),(t=Ba.get(i))&&Bm(e,t),r=n.createElement("script"),bn(r),En(r,"link",e),n.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},a.set(i,r))}}function OM(e,t){Ci.M(e,t);var n=sl;if(n&&e){var a=Uo(n).hoistableScripts,i=ul(e),r=a.get(i);r||(r=n.querySelector(Bs(i)),r||(e=Bt({src:e,async:!0,type:"module"},t),(t=Ba.get(i))&&Bm(e,t),r=n.createElement("script"),bn(r),En(r,"link",e),n.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},a.set(i,r))}}function Rb(e,t,n,a){var i=(i=Zi.current)?Fc(i):null;if(!i)throw Error(Ee(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(t=tl(n.href),n=Uo(i).hoistableStyles,a=n.get(t),a||(a={type:"style",instance:null,count:0,state:null},n.set(t,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=tl(n.href);var r=Uo(i).hoistableStyles,o=r.get(e);if(o||(i=i.ownerDocument||i,o={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},r.set(e,o),(r=i.querySelector(Fs(e)))&&!r._p&&(o.instance=r,o.state.loading=5),Ba.has(e)||(n={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},Ba.set(e,n),r||FM(i,e,n,o.state))),t&&a===null)throw Error(Ee(528,""));return o}if(t&&a!==null)throw Error(Ee(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(t=ul(n),n=Uo(i).hoistableScripts,a=n.get(t),a||(a={type:"script",instance:null,count:0,state:null},n.set(t,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(Ee(444,e))}}function tl(e){return'href="'+Da(e)+'"'}function Fs(e){return'link[rel="stylesheet"]['+e+"]"}function py(e){return Bt({},e,{"data-precedence":e.precedence,precedence:null})}function FM(e,t,n,a){e.querySelector('link[rel="preload"][as="style"]['+t+"]")?a.loading=1:(t=e.createElement("link"),a.preload=t,t.addEventListener("load",function(){return a.loading|=1}),t.addEventListener("error",function(){return a.loading|=2}),En(t,"link",n),bn(t),e.head.appendChild(t))}function ul(e){return'[src="'+Da(e)+'"]'}function Bs(e){return"script[async]"+e}function Cb(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var a=e.querySelector('style[data-href~="'+Da(n.href)+'"]');if(a)return t.instance=a,bn(a),a;var i=Bt({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return a=(e.ownerDocument||e).createElement("style"),bn(a),En(a,"style",i),lc(a,n.precedence,e),t.instance=a;case"stylesheet":i=tl(n.href);var r=e.querySelector(Fs(i));if(r)return t.state.loading|=4,t.instance=r,bn(r),r;a=py(n),(i=Ba.get(i))&&Fm(a,i),r=(e.ownerDocument||e).createElement("link"),bn(r);var o=r;return o._p=new Promise(function(l,s){o.onload=l,o.onerror=s}),En(r,"link",a),t.state.loading|=4,lc(r,n.precedence,e),t.instance=r;case"script":return r=ul(n.src),(i=e.querySelector(Bs(r)))?(t.instance=i,bn(i),i):(a=n,(i=Ba.get(r))&&(a=Bt({},n),Bm(a,i)),e=e.ownerDocument||e,i=e.createElement("script"),bn(i),En(i,"link",a),e.head.appendChild(i),t.instance=i);case"void":return null;default:throw Error(Ee(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(a=t.instance,t.state.loading|=4,lc(a,n.precedence,e));return t.instance}function lc(e,t,n){for(var a=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),i=a.length?a[a.length-1]:null,r=i,o=0;o<a.length;o++){var l=a[o];if(l.dataset.precedence===t)r=l;else if(r!==i)break}r?r.parentNode.insertBefore(e,r.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Fm(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Bm(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var sc=null;function Lb(e,t,n){if(sc===null){var a=new Map,i=sc=new Map;i.set(n,a)}else i=sc,a=i.get(n),a||(a=new Map,i.set(n,a));if(a.has(e))return a;for(a.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var r=n[i];if(!(r[Cs]||r[Sn]||e==="link"&&r.getAttribute("rel")==="stylesheet")&&r.namespaceURI!=="http://www.w3.org/2000/svg"){var o=r.getAttribute(t)||"";o=e+o;var l=a.get(o);l?l.push(r):a.set(o,[r])}}return a}function Db(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function BM(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;return t.rel==="stylesheet"?(e=t.disabled,typeof t.precedence=="string"&&e==null):!0;case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function gy(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function PM(e,t,n,a){if(n.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var i=tl(a.href),r=t.querySelector(Fs(i));if(r){t=r._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=Bc.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=r,bn(r);return}r=t.ownerDocument||t,a=py(a),(i=Ba.get(i))&&Fm(a,i),r=r.createElement("link"),bn(r);var o=r;o._p=new Promise(function(l,s){o.onload=l,o.onerror=s}),En(r,"link",a),n.instance=r}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=Bc.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var Kd=0;function GM(e,t){return e.stylesheets&&e.count===0&&uc(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var a=setTimeout(function(){if(e.stylesheets&&uc(e,e.stylesheets),e.unsuspend){var r=e.unsuspend;e.unsuspend=null,r()}},6e4+t);0<e.imgBytes&&Kd===0&&(Kd=62500*vM());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&uc(e,e.stylesheets),e.unsuspend)){var r=e.unsuspend;e.unsuspend=null,r()}},(e.imgBytes>Kd?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(a),clearTimeout(i)}}:null}function Bc(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)uc(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Pc=null;function uc(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Pc=new Map,t.forEach(UM,e),Pc=null,Bc.call(e))}function UM(e,t){if(!(t.state.loading&4)){var n=Pc.get(e);if(n)var a=n.get(null);else{n=new Map,Pc.set(e,n);for(var i=e.querySelectorAll("link[data-precedence],style[data-precedence]"),r=0;r<i.length;r++){var o=i[r];(o.nodeName==="LINK"||o.getAttribute("media")!=="not all")&&(n.set(o.dataset.precedence,o),a=o)}a&&n.set(null,a)}i=t.instance,o=i.getAttribute("data-precedence"),r=n.get(o)||a,r===a&&n.set(null,i),n.set(o,i),this.count++,a=Bc.bind(this),i.addEventListener("load",a),i.addEventListener("error",a),r?r.parentNode.insertBefore(i,r.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var ws={$$typeof:vi,Provider:null,Consumer:null,_currentValue:Or,_currentValue2:Or,_threadCount:0};function NM(e,t,n,a,i,r,o,l,s){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Sd(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Sd(0),this.hiddenUpdates=Sd(null),this.identifierPrefix=a,this.onUncaughtError=i,this.onCaughtError=r,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=s,this.incompleteTransitions=new Map}function by(e,t,n,a,i,r,o,l,s,c,u,d){return e=new NM(e,t,n,o,s,c,u,d,l),t=1,r===!0&&(t|=24),r=sa(3,null,null,t),e.current=r,r.stateNode=e,t=sm(),t.refCount++,e.pooledCache=t,t.refCount++,r.memoizedState={element:a,isDehydrated:n,cache:t},fm(r),e}function vy(e){return e?(e=Fo,e):Fo}function yy(e,t,n,a,i,r){i=vy(i),a.context===null?a.context=i:a.pendingContext=i,a=$i(t),a.payload={element:n},r=r===void 0?null:r,r!==null&&(a.callback=r),n=er(e,a,t),n!==null&&(Zn(n,e,t),ns(n,e,t))}function kb(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Pm(e,t){kb(e,t),(e=e.alternate)&&kb(e,t)}function xy(e){if(e.tag===13||e.tag===31){var t=Vr(e,67108864);t!==null&&Zn(t,e,67108864),Pm(e,67108864)}}function zb(e){if(e.tag===13||e.tag===31){var t=ha();t=jh(t);var n=Vr(e,t);n!==null&&Zn(n,e,t),Pm(e,t)}}var Gc=!0;function HM(e,t,n,a){var i=Ke.T;Ke.T=null;var r=bt.p;try{bt.p=2,Gm(e,t,n,a)}finally{bt.p=r,Ke.T=i}}function qM(e,t,n,a){var i=Ke.T;Ke.T=null;var r=bt.p;try{bt.p=8,Gm(e,t,n,a)}finally{bt.p=r,Ke.T=i}}function Gm(e,t,n,a){if(Gc){var i=Xh(a);if(i===null)Vd(e,t,a,Uc,n),Ob(e,a);else if(IM(i,e,t,n,a))a.stopPropagation();else if(Ob(e,a),t&4&&-1<XM.indexOf(e)){for(;i!==null;){var r=il(i);if(r!==null)switch(r.tag){case 3:if(r=r.stateNode,r.current.memoizedState.isDehydrated){var o=Dr(r.pendingLanes);if(o!==0){var l=r;for(l.pendingLanes|=2,l.entangledLanes|=2;o;){var s=1<<31-da(o);l.entanglements[1]|=s,o&=~s}ti(r),(gt&6)===0&&(Rc=ca()+500,Os(0,!1))}}break;case 31:case 13:l=Vr(r,2),l!==null&&Zn(l,r,2),Jc(),Pm(r,2)}if(r=Xh(a),r===null&&Vd(e,t,a,Uc,n),r===i)break;i=r}i!==null&&a.stopPropagation()}else Vd(e,t,a,null,n)}}function Xh(e){return e=Jh(e),Um(e)}var Uc=null;function Um(e){if(Uc=null,e=Co(e),e!==null){var t=Ms(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=Nb(t),e!==null)return e;e=null}else if(n===31){if(e=Hb(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Uc=e,null}function Sy(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(LT()){case Wb:return 2;case Yb:return 8;case mc:case DT:return 32;case Vb:return 268435456;default:return 32}default:return 32}}var Ih=!1,ar=null,ir=null,rr=null,Ts=new Map,Es=new Map,Wi=[],XM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Ob(e,t){switch(e){case"focusin":case"focusout":ar=null;break;case"dragenter":case"dragleave":ir=null;break;case"mouseover":case"mouseout":rr=null;break;case"pointerover":case"pointerout":Ts.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Es.delete(t.pointerId)}}function Wl(e,t,n,a,i,r){return e===null||e.nativeEvent!==r?(e={blockedOn:t,domEventName:n,eventSystemFlags:a,nativeEvent:r,targetContainers:[i]},t!==null&&(t=il(t),t!==null&&xy(t)),e):(e.eventSystemFlags|=a,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function IM(e,t,n,a,i){switch(t){case"focusin":return ar=Wl(ar,e,t,n,a,i),!0;case"dragenter":return ir=Wl(ir,e,t,n,a,i),!0;case"mouseover":return rr=Wl(rr,e,t,n,a,i),!0;case"pointerover":var r=i.pointerId;return Ts.set(r,Wl(Ts.get(r)||null,e,t,n,a,i)),!0;case"gotpointercapture":return r=i.pointerId,Es.set(r,Wl(Es.get(r)||null,e,t,n,a,i)),!0}return!1}function wy(e){var t=Co(e.target);if(t!==null){var n=Ms(t);if(n!==null){if(t=n.tag,t===13){if(t=Nb(n),t!==null){e.blockedOn=t,bg(e.priority,function(){zb(n)});return}}else if(t===31){if(t=Hb(n),t!==null){e.blockedOn=t,bg(e.priority,function(){zb(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function cc(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Xh(e.nativeEvent);if(n===null){n=e.nativeEvent;var a=new n.constructor(n.type,n);sh=a,n.target.dispatchEvent(a),sh=null}else return t=il(n),t!==null&&xy(t),e.blockedOn=n,!1;t.shift()}return!0}function Fb(e,t,n){cc(e)&&n.delete(t)}function WM(){Ih=!1,ar!==null&&cc(ar)&&(ar=null),ir!==null&&cc(ir)&&(ir=null),rr!==null&&cc(rr)&&(rr=null),Ts.forEach(Fb),Es.forEach(Fb)}function ju(e,t){e.blockedOn===t&&(e.blockedOn=null,Ih||(Ih=!0,hn.unstable_scheduleCallback(hn.unstable_NormalPriority,WM)))}var Ku=null;function Bb(e){Ku!==e&&(Ku=e,hn.unstable_scheduleCallback(hn.unstable_NormalPriority,function(){Ku===e&&(Ku=null);for(var t=0;t<e.length;t+=3){var n=e[t],a=e[t+1],i=e[t+2];if(typeof a!="function"){if(Um(a||n)===null)continue;break}var r=il(n);r!==null&&(e.splice(t,3),t-=3,Eh(r,{pending:!0,data:i,method:n.method,action:a},a,i))}}))}function nl(e){function t(s){return ju(s,e)}ar!==null&&ju(ar,e),ir!==null&&ju(ir,e),rr!==null&&ju(rr,e),Ts.forEach(t),Es.forEach(t);for(var n=0;n<Wi.length;n++){var a=Wi[n];a.blockedOn===e&&(a.blockedOn=null)}for(;0<Wi.length&&(n=Wi[0],n.blockedOn===null);)wy(n),n.blockedOn===null&&Wi.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(a=0;a<n.length;a+=3){var i=n[a],r=n[a+1],o=i[Jn]||null;if(typeof r=="function")o||Bb(n);else if(o){var l=null;if(r&&r.hasAttribute("formAction")){if(i=r,o=r[Jn]||null)l=o.formAction;else if(Um(i)!==null)continue}else l=o.action;typeof l=="function"?n[a+1]=l:(n.splice(a,3),a-=3),Bb(n)}}}function Ty(){function e(r){r.canIntercept&&r.info==="react-transition"&&r.intercept({handler:function(){return new Promise(function(o){return i=o})},focusReset:"manual",scroll:"manual"})}function t(){i!==null&&(i(),i=null),a||setTimeout(n,20)}function n(){if(!a&&!navigation.transition){var r=navigation.currentEntry;r&&r.url!=null&&navigation.navigate(r.url,{state:r.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,i=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){a=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),i!==null&&(i(),i=null)}}}function Nm(e){this._internalRoot=e}tf.prototype.render=Nm.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(Ee(409));var n=t.current,a=ha();yy(n,a,e,t,null,null)};tf.prototype.unmount=Nm.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;yy(e.current,2,null,e,null,null),Jc(),t[al]=null}};function tf(e){this._internalRoot=e}tf.prototype.unstable_scheduleHydration=function(e){if(e){var t=Jb();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Wi.length&&t!==0&&t<Wi[n].priority;n++);Wi.splice(n,0,e),n===0&&wy(e)}};var Pb=Gb.version;if(Pb!=="19.2.6")throw Error(Ee(527,Pb,"19.2.6"));bt.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(Ee(188)):(e=Object.keys(e).join(","),Error(Ee(268,e)));return e=TT(t),e=e!==null?qb(e):null,e=e===null?null:e.stateNode,e};var YM={bundleType:0,version:"19.2.6",rendererPackageName:"react-dom",currentDispatcherRef:Ke,reconcilerVersion:"19.2.6"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Yl=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Yl.isDisabled&&Yl.supportsFiber))try{As=Yl.inject(YM),fa=Yl}catch{}var Yl;nf.createRoot=function(e,t){if(!Ub(e))throw Error(Ee(299));var n=!1,a="",i=m1,r=p1,o=g1;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(a=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(r=t.onCaughtError),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),t=by(e,1,!1,null,null,n,a,null,i,r,o,Ty),e[al]=t.current,Om(e),new Nm(t)};nf.hydrateRoot=function(e,t,n){if(!Ub(e))throw Error(Ee(299));var a=!1,i="",r=m1,o=p1,l=g1,s=null;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(i=n.identifierPrefix),n.onUncaughtError!==void 0&&(r=n.onUncaughtError),n.onCaughtError!==void 0&&(o=n.onCaughtError),n.onRecoverableError!==void 0&&(l=n.onRecoverableError),n.formState!==void 0&&(s=n.formState)),t=by(e,1,!0,t,n??null,a,i,s,r,o,l,Ty),t.context=vy(null),n=t.current,a=ha(),a=jh(a),i=$i(a),i.callback=null,er(n,i,a),n=a,t.current.lanes=n,Rs(t,n),ti(t),e[al]=t.current,Om(e),new tf(t)};nf.version="19.2.6"});var _y=ja((E_,Ay)=>{"use strict";function My(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(My)}catch(e){console.error(e)}}My(),Ay.exports=Ey()});var Oy=ja(rf=>{"use strict";var a3=Symbol.for("react.transitional.element"),i3=Symbol.for("react.fragment");function zy(e,t,n){var a=null;if(n!==void 0&&(a=""+n),t.key!==void 0&&(a=""+t.key),"key"in t){n={};for(var i in t)i!=="key"&&(n[i]=t[i])}else n=t;return t=n.ref,{$$typeof:a3,type:e,key:a,ref:t!==void 0?t:null,props:n}}rf.Fragment=i3;rf.jsx=zy;rf.jsxs=zy});var vt=ja((D_,Fy)=>{"use strict";Fy.exports=Oy()});var Eu=Ye(fn()),Iw=Ye(_y());var Fp={};eT(Fp,{ChromaticButton:()=>vS,FanGallery:()=>D2,FractalGlass:()=>XS,LiquidGlassLogo:()=>OS,LiquidGlassOrb:()=>Mf,RefractedText:()=>VS,ShapePhysics:()=>sS,ShowcasePointer:()=>nw,SoapBubbleButton:()=>Zf,SoapBubbleIconButton:()=>Hw,SoapBubbleMaterial:()=>Fw,SoapBubbleMenu:()=>Xw,SoapBubbleSearch:()=>qw,SoapBubbleSlider:()=>Nw,SoapBubbleSurface:()=>Qf,SoapBubbleToggle:()=>Uw,TopographicFlow:()=>uS,TopographicTerrain:()=>g2,chromaticButtonDefaults:()=>un,chromaticButtonEntrances:()=>bS,chromaticButtonProjectionScale:()=>dp,chromaticColorModes:()=>cp,chromaticDefaults:()=>Rl,chromaticHoverEffects:()=>fp,defaultCursorMotion:()=>zl,fanDefaults:()=>Va,fanMotionDefaults:()=>Tr,fractalGlassDefaults:()=>Qe,fractalGlassEases:()=>mp,fractalGlassPresets:()=>BS,liquidGlassLogoDefaults:()=>hu,liquidGlassLogoDuration:()=>Cl,liquidGlassLogoNoteLogo:()=>_S,liquidGlassLogoReferenceMark:()=>RS,liquidGlassLogoThemes:()=>Gf,liquidGlassOrbDefaults:()=>hr,liquidGlassOrbPresets:()=>Gs,liquidGlassOrbStates:()=>Kr,shapeDefaults:()=>Rn,soapBubbleDefaults:()=>kp,soapBubbleEnvironments:()=>Su,soapBubbleGlintShapes:()=>jf,soapBubbleLightings:()=>zw,soapBubbleSystemDefaults:()=>Fl,soapBubbleTwinShapes:()=>Kf,soapBubbleWindowStyles:()=>Vf,solidKinds:()=>Mr,solidPalette:()=>Df,solidRadiusScale:()=>G2,topographicDefaults:()=>wa,topographicPresets:()=>uo,topographicTerrainDefaults:()=>nu,topographicTerrainPresets:()=>au});var Xn=Ye(fn(),1);var Pa=Ye(fn(),1);var VM=`//
// psrdnoise2.glsl
//
// Authors: Stefan Gustavson (stefan.gustavson@gmail.com)
// and Ian McEwan (ijm567@gmail.com)
// Version 2021-12-02, published under the MIT license (see below)
//
// Copyright (c) 2021 Stefan Gustavson and Ian McEwan.
//
// Permission is hereby granted, free of charge, to any person obtaining a
// copy of this software and associated documentation files (the "Software"),
// to deal in the Software without restriction, including without limitation
// the rights to use, copy, modify, merge, publish, distribute, sublicense,
// and/or sell copies of the Software, and to permit persons to whom the
// Software is furnished to do so, subject to the following conditions:
//
// The above copyright notice and this permission notice shall be included
// in all copies or substantial portions of the Software.
//
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
// IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
// FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL
// THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
// LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
// FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER
// DEALINGS IN THE SOFTWARE.
//

//
// Periodic (tiling) 2-D simplex noise (hexagonal lattice gradient noise)
// with rotating gradients and analytic derivatives.
//
// This is (yet) another variation on simplex noise. Unlike previous
// implementations, the grid is axis-aligned and slightly stretched in
// the y direction to permit rectangular tiling.
// The noise pattern can be made to tile seamlessly to any integer period
// in x and any even integer period in y. Odd periods may be specified
// for y, but then the actual tiling period will be twice that number.
//
// The rotating gradients give the appearance of a swirling motion, and
// can serve a similar purpose for animation as motion along z in 3-D
// noise. The rotating gradients in conjunction with the analytic
// derivatives allow for "flow noise" effects as presented by Ken
// Perlin and Fabrice Neyret.
//


//
// 2-D tiling simplex noise with rotating gradients and analytical derivative.
// "vec2 x" is the point (x,y) to evaluate,
// "vec2 period" is the desired periods along x and y, and
// "float alpha" is the rotation (in radians) for the swirling gradients.
// The "float" return value is the noise value, and
// the "out vec2 gradient" argument returns the x,y partial derivatives.
//
// Setting either period to 0.0 or a negative value will skip the wrapping
// along that dimension. Setting both periods to 0.0 makes the function
// execute about 15% faster.
//
// Not using the return value for the gradient will make the compiler
// eliminate the code for computing it. This speeds up the function
// by 10-15%.
//
// The rotation by alpha uses one single addition. Unlike the 3-D version
// of psrdnoise(), setting alpha == 0.0 gives no speedup.
//
float psrdnoise(vec2 x, vec2 period, float alpha, out vec2 gradient) {

	// Transform to simplex space (axis-aligned hexagonal grid)
	vec2 uv = vec2(x.x + x.y*0.5, x.y);

	// Determine which simplex we're in, with i0 being the "base"
	vec2 i0 = floor(uv);
	vec2 f0 = fract(uv);
	// o1 is the offset in simplex space to the second corner
	float cmp = step(f0.y, f0.x);
	vec2 o1 = vec2(cmp, 1.0-cmp);

	// Enumerate the remaining simplex corners
	vec2 i1 = i0 + o1;
	vec2 i2 = i0 + vec2(1.0, 1.0);

	// Transform corners back to texture space
	vec2 v0 = vec2(i0.x - i0.y * 0.5, i0.y);
	vec2 v1 = vec2(v0.x + o1.x - o1.y * 0.5, v0.y + o1.y);
	vec2 v2 = vec2(v0.x + 0.5, v0.y + 1.0);

	// Compute vectors from v to each of the simplex corners
	vec2 x0 = x - v0;
	vec2 x1 = x - v1;
	vec2 x2 = x - v2;

	vec3 iu, iv;
	vec3 xw, yw;

	// Wrap to periods, if desired
	if(any(greaterThan(period, vec2(0.0)))) {
		xw = vec3(v0.x, v1.x, v2.x);
		yw = vec3(v0.y, v1.y, v2.y);
		if(period.x > 0.0)
			xw = mod(vec3(v0.x, v1.x, v2.x), period.x);
		if(period.y > 0.0)
			yw = mod(vec3(v0.y, v1.y, v2.y), period.y);
		// Transform back to simplex space and fix rounding errors
		iu = floor(xw + 0.5*yw + 0.5);
		iv = floor(yw + 0.5);
	} else { // Shortcut if neither x nor y periods are specified
		iu = vec3(i0.x, i1.x, i2.x);
		iv = vec3(i0.y, i1.y, i2.y);
	}

	// Compute one pseudo-random hash value for each corner
	vec3 hash = mod(iu, 289.0);
	hash = mod((hash*51.0 + 2.0)*hash + iv, 289.0);
	hash = mod((hash*34.0 + 10.0)*hash, 289.0);

	// Pick a pseudo-random angle and add the desired rotation
	vec3 psi = hash * 0.07482 + alpha;
	vec3 gx = cos(psi);
	vec3 gy = sin(psi);

	// Reorganize for dot products below
	vec2 g0 = vec2(gx.x,gy.x);
	vec2 g1 = vec2(gx.y,gy.y);
	vec2 g2 = vec2(gx.z,gy.z);

	// Radial decay with distance from each simplex corner
	vec3 w = 0.8 - vec3(dot(x0, x0), dot(x1, x1), dot(x2, x2));
	w = max(w, 0.0);
	vec3 w2 = w * w;
	vec3 w4 = w2 * w2;

	// The value of the linear ramp from each of the corners
	vec3 gdotx = vec3(dot(g0, x0), dot(g1, x1), dot(g2, x2));

	// Multiply by the radial decay and sum up the noise value
	float n = dot(w4, gdotx);

	// Compute the first order partial derivatives
	vec3 w3 = w2 * w;
	vec3 dw = -8.0 * w3 * gdotx;
	vec2 dn0 = w4.x * g0 + dw.x * x0;
	vec2 dn1 = w4.y * g1 + dw.y * x1;
	vec2 dn2 = w4.z * g2 + dw.z * x2;
	gradient = 10.9 * (dn0 + dn1 + dn2);

	// Scale the return value to fit nicely into the range [-1,1]
	return 10.9 * n;
}
`,Ry=`
const float fullTurn = 6.28318530718;
const float hashResolution = 4096.;

struct MoteProfile {
  float spacingPx;
  float radiusPx;
  float exposureGain;
};

MoteProfile moteProfile(float style) {
  if (style < .5) return MoteProfile(1.35, .27, .7);
  if (style < 1.5) return MoteProfile(4., .72, .65);
  return MoteProfile(2.5, .5, .9);
}

vec3 moteRandom(vec2 cell, float seed) {
  // Irrational axis strides separate the lattice coordinates. The power of
  // two fixes the sampling precision.
  float phase = dot(cell, vec2(sqrt(2.), sqrt(3.))) + seed * sqrt(5.);
  return fract(sin(phase + vec3(0., 1., 2.)) * hashResolution);
}

float sampleFilmGrain(vec2 pixels, float seed, float style, float size, float pixelRatio) {
  vec2 cssPixels = pixels / pixelRatio;
  if (style > 2.5) {
    // Monochrome uses centered cell noise with no brightness offset.
    float phase = fullTurn * moteRandom(floor(cssPixels / size), seed).z;
    return .5 * sin(phase);
  }
  MoteProfile profile = moteProfile(style);
  float cellSpan = size * profile.spacingPx;
  float radius = profile.radiusPx / profile.spacingPx;
  vec2 point = cssPixels / cellSpan;
  vec2 home = floor(point);
  float exposure = 0.;
  // Adjacent cells contribute through their Gaussian footprints without seams.
  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      vec2 cell = home + vec2(float(x), float(y));
      vec3 random = moteRandom(cell, seed);
      vec2 center = cell + random.xy;
      vec2 offset = point - center;
      float footprint = exp(-dot(offset, offset) / (2. * radius * radius));
      // Exponential exposure distributes most energy into sparse bright cores.
      float peak = -log(max(1. / hashResolution, 1. - random.z));
      exposure += footprint * peak;
    }
  }
  return profile.exposureGain * exposure;
}
`,Cy=`
precision highp float;
uniform float uSalt, uGrainMode, uFleckSpan, uPixelScale;
${Ry}
void main() {
  float fleck = sampleFilmGrain(gl_FragCoord.xy,
    uSalt, uGrainMode, uFleckSpan, uPixelScale);
  gl_FragColor = vec4(fleck, 0., 0., 1.);
}`,Hm=`
attribute vec2 aSpan;
varying vec2 vSheet;
void main() {
  vSheet = aSpan * .5 + .5;
  gl_Position = vec4(aSpan, 0., 1.);
}`,jM=`
#ifdef USE_GLASS_DERIVATIVES
#extension GL_OES_standard_derivatives : enable
#endif
precision highp float;
varying vec2 vSheet;
uniform vec2 uSpan;
uniform float uElapsed, uWarpElapsed, uZoom, uSpotSize, uBend, uTwist, uEase, uDistribution;
uniform float uClusterCount, uClusterIntensity, uClusterSize;
uniform float uRelief, uRefraction, uRoughness;
uniform float uReliefFade, uReliefFadeSide, uReliefFadeAmount, uReliefFadeWidth;
uniform float uReflection, uCaustics, uDispersion;
uniform float uFleck, uFleckSpan, uSalt, uPixelScale;
uniform float uFlowType, uGrainMode, uPointerActive;
uniform vec2 uPointer;
uniform vec3 uBase, uTintA, uTintB, uTintC;
#ifdef USE_GRAIN_CACHE
uniform highp sampler2D uGrainCache;
#endif

${VM}
${Ry}

vec2 seedPosition(float seed) {
  return vec2(seed * 2.17, seed * -1.43);
}

// A closed cycle keeps position and velocity continuous at the seam.
const float morphRadiansPerSecond = .02;
float morphPhase(float time) {
  return mod(time, fullTurn / morphRadiansPerSecond) * morphRadiansPerSecond;
}

float pigmentPhase(float time) {
  return uFlowType < .5 ? morphPhase(time) : time * .06;
}

// Centered samples keep cluster directions continuous across noise cells.
float clusterPotential(vec2 position, float phase) {
  vec2 unused;
  return psrdnoise(position, vec2(0.), phase, unused);
}

float clusterFrequency();

// Cluster curls share the pigment seed and cycle. Normalize travel by their
// spacing so broader coverage keeps the same deformation within each cluster.
vec2 clusterDeformation(vec2 position, float time) {
  if (uClusterCount <= 0. || uClusterIntensity <= 0. || uBend <= 0.) return position;
  float frequency = clusterFrequency();
  // A closed orbit carries concentrations through the pigment field.
  float phase = pigmentPhase(time);
  vec2 transport = uFlowType < .5
    ? .28 * vec2(cos(phase) - 1., sin(phase)) : vec2(0.);
  vec2 p = frequency * position + seedPosition(uSalt) + vec2(-7., 3.) + transport;
  float angle = uSalt * .1435 + phase;
  float field = clusterPotential(p, angle);
  const float footprint = .02;
  vec2 gradient = vec2(
    clusterPotential(p + vec2(footprint, 0.), angle) - clusterPotential(p - vec2(footprint, 0.), angle),
    clusterPotential(p + vec2(0., footprint), angle) - clusterPotential(p - vec2(0., footprint), angle)
  ) / (2. * footprint);
  float concentration = smoothstep(-.05, .65, field);
  vec2 curl = vec2(gradient.y, -gradient.x) / sqrt(1. + dot(gradient, gradient));
  float reach = .24 * uBend / sqrt(1. + .12 * uBend * uBend);
  float amount = smoothstep(0., 1., uClusterCount) * uClusterIntensity;
  return position + amount * reach * concentration * curl / frequency;
}

// Each shear varies perpendicular to its direction, keeping its determinant at one.
vec2 openDeformation(vec2 position, float strength) {
  vec2 unused;
  vec2 mapped = position;
  vec2 seed = seedPosition(uSalt);
  float frequency = .5 / sqrt(1. + .09 * strength * strength);
  // Bound the shear reach to keep color pools broad.
  float reach = .65 * strength / sqrt(1. + .15 * strength * strength);
  vec2 directions[4];
  directions[0] = vec2(1., 0.);
  directions[1] = vec2(0., 1.);
  directions[2] = vec2(.6, .8);
  directions[3] = vec2(-.8, .6);
  for (int index = 0; index < 4; index++) {
    float id = float(index);
    vec2 direction = directions[index];
    vec2 normal = vec2(-direction.y, direction.x);
    vec2 samplePoint = vec2(frequency * dot(mapped, normal) + .5 * dot(seed, normal), id * 7.3 + uSalt * .19);
    float shift = psrdnoise(samplePoint, vec2(0.), uSalt * (.23 + id * .13), unused);
    mapped += reach * shift * direction;
  }
  return mapped;
}

// A logarithmic response adds detail on large canvases without scaling it
// directly with their pixel count. Pace uses the same density calibration.
float canvasDensity() {
  const float referenceExtentPx = 320.;
  const float minimumDensity = .18;
  const float densityPerDoubling = .27;
  float extent = max(uSpan.x, uSpan.y) / uPixelScale;
  return minimumDensity + densityPerDoubling * log2(1. + extent / referenceExtentPx);
}

// Keep enough cluster samples across the visible area, even when large sizes
// or a low pattern scale would otherwise leave most of the screen in one pool.
// Combine scales smoothly; the original curl, reach and height profile remain.
float clusterFrequency() {
  vec2 cssSize = max(uSpan / max(.001, uPixelScale), vec2(1.));
  vec2 span = cssSize / min(cssSize.x, cssSize.y);
  float surfaceSpan = 1.85 * canvasDensity() * uZoom * (uFlowType < .5 ? 1.75 : 1.);
  float count = sqrt(max(1., uClusterCount));
  float sized = .62 * count / sqrt(uClusterSize);
  float coverage = .8 * count / (sqrt(span.x * span.y) * max(.001, surfaceSpan));
  return sqrt(sized * sized + coverage * coverage);
}

float canvasPace() {
  const float referenceDensity = .63;
  return canvasDensity() / referenceDensity;
}

float flowTime() { return uElapsed * canvasPace(); }
float warpTime() { return uWarpElapsed * canvasPace(); }

// Shared surface deformation for Wave and Vortex.
vec2 deformSurface(vec2 position) {
  float strength = .95 * uBend / sqrt(1. + .06 * uBend * uBend);
  float freeStrength = 1.1 * strength / sqrt(1. + .18 * strength * strength);
  float extraBend = max(0., uBend - 4.);
  float boost = 1. + .18 * extraBend * extraBend / (1. + extraBend);
  return openDeformation(position, freeStrength * boost);
}

// Bounded cross-axis shears keep Wave's map from reversing or collapsing.
vec2 waveMotion(vec2 position, float time) {
  float reach = .12 * uBend / sqrt(1. + .16 * uBend * uBend);
  position.x += reach * sin(1.2 * position.y - time * .12);
  position.y += .65 * reach * sin(.9 * position.x + time * .09);
  return position;
}

// A rotated sample at the same frequency breaks up shared lattice junctions.
const float morphFrequency = 1.25;
float morphNoise(vec2 p, float phase) {
  vec2 unused;
  float a = psrdnoise(p, vec2(0.), .3 * sin(phase), unused);
  float b = psrdnoise(mat2(.8, -.6, .6, .8) * p + vec2(29., -17.), vec2(0.), .3 * cos(phase), unused);
  return .96 * a + .12 * b;
}

// Two evolving fields bend the domain sampled by the pigment.
vec2 localDeformation(vec2 position, float phase) {
  vec2 bend = vec2(0.);
  vec2 seed = seedPosition(uSalt);
  float reach = .23 * uBend;
  for (int i = 0; i < 2; i++) {
    float layer = float(i);
    vec2 orbit = vec2(cos(phase * (layer + 1.)), sin(phase * (layer + 1.)));
    vec2 p = position * morphFrequency + bend + seed + vec2(17., -9.) * layer;
    bend = reach * vec2(
      morphNoise(p + .55 * orbit, phase + .7 * layer),
      morphNoise(mat2(.6, -.8, .8, .6) * p + vec2(-13., 8.) - .42 * orbit, phase - 1.3));
  }
  return position + bend / morphFrequency;
}

vec2 flowMap(vec2 position) {
  float time = warpTime();
  vec2 mapped = uFlowType < .5 ? localDeformation(position, morphPhase(time)) : deformSurface(position);
  if (uFlowType > 1.5) {
    mapped = waveMotion(mapped, time);
  } else if (uFlowType > .5) {
    vec2 center = vec2(.75, .9);
    vec2 radius = mapped - center;
    // Oscillate the vortex angle around a fixed center.
    float angle = uBend * exp(-dot(radius, radius) * .25) * sin(.8)
      + .18 * uBend / sqrt(1. + uBend * uBend) * sin(time * .09);
    float spin = cos(angle), crossSpin = sin(angle);
    mapped = center + mat2(spin, -crossSpin, crossSpin, spin) * radius;
  }
  // Add translation to Wave and Vortex.
  if (uFlowType > .5) mapped += vec2(.18 * sin(time * .06), .16 * sin(time * .05));
  if (uPointerActive > .5) {
    vec2 offset = vSheet - uPointer;
    float focus = exp(-dot(offset, offset) * 10.);
    mapped += .32 * uBend * focus * (offset + vec2(.25, -.2));
  }
  return clusterDeformation(mapped, time);
}

vec2 surfacePoint() {
  vec2 cssSize = uSpan / uPixelScale;
  vec2 span = cssSize / min(cssSize.x, cssSize.y);
  vec2 centered = (vSheet - .5) * span;
  float c = cos(uTwist), s = sin(uTwist);
  centered = mat2(c, -s, s, c) * centered;
  float density = canvasDensity();
  return (centered + span * .5) * (1.85 * density * uZoom * (uFlowType < .5 ? 1.75 : 1.));
}

// A screen-anchored height envelope, including its analytic surface gradient.
// The quintic ramp has zero slope and curvature at both shoulders.
vec3 reliefEnvelope(vec2 surface) {
  if (uReliefFade < .5 || uReliefFadeAmount <= 0.) return vec3(1., 0., 0.);
  if (uReliefFadeAmount >= 1.) return vec3(0.);
  float density = 1.85 * canvasDensity() * uZoom * (uFlowType < .5 ? 1.75 : 1.);
  vec2 span = uSpan / min(uSpan.x, uSpan.y);
  float c = cos(uTwist), s = sin(uTwist);
  // Finite-difference queries must also move through the height envelope.
  vec2 sheet = vSheet + mat2(c, s, -s, c) * (surface - surfacePoint())
    / max(.001, density) / span;
  vec2 axis = vec2(1., 0.);
  float distance = sheet.x;
  if (uReliefFadeSide > 2.5) {
    axis = vec2(0., 1.); distance = sheet.y;
  } else if (uReliefFadeSide > 1.5) {
    axis = vec2(0., -1.); distance = 1. - sheet.y;
  } else if (uReliefFadeSide > .5) {
    axis = vec2(-1., 0.); distance = 1. - sheet.x;
  }
  float pixels = abs(axis.x) > .5 ? uSpan.x : uSpan.y;
  float width = max(uPixelScale / pixels, min(uReliefFadeWidth, 1. - uReliefFadeAmount));
  float t = clamp((distance - uReliefFadeAmount) / width, 0., 1.);
  float weight = t * t * t * (t * (6. * t - 15.) + 10.);
  float derivative = 30. * t * t * (t - 1.) * (t - 1.) / width;
  vec2 gradient = mat2(c, -s, s, c) * (axis / span) * derivative / max(.001, density);
  return vec3(weight, gradient);
}

// Smooth shoulders turn the flowing scalar field into convex glass relief.
float glassHeight(float field) {
  float value = field * exp2(-.8 * uDistribution);
  return .24 * uRelief * smoothstep(-.65 - .2 * uEase, .75 + .2 * uEase, value);
}

vec2 glassPosition(vec2 surface) {
  // Blend the original flow into the relief, preserving its flowing folds.
  return mix(surface, flowMap(surface), mix(.26, .08, uEase));
}

vec3 reliefSample(vec2 position, float time) {
  float phase = pigmentPhase(time);
  vec2 samplePoint = position / uSpotSize;
  vec2 gradientA, gradientB;
  float broad;
  vec2 broadGradient;
  if (uFlowType < .5) {
    vec2 orbit = .32 * vec2(cos(2. * phase) - 1., sin(2. * phase));
    vec2 p = samplePoint * morphFrequency + seedPosition(uSalt) + orbit;
    float a = psrdnoise(p, vec2(0.), .3 * sin(phase), gradientA);
    float b = psrdnoise(mat2(.8, -.6, .6, .8) * p + vec2(29., -17.),
      vec2(0.), .3 * cos(phase), gradientB);
    broad = .96 * a + .12 * b;
    broadGradient = (.96 * gradientA + .12 * mat2(.8, .6, -.6, .8) * gradientB) * morphFrequency / uSpotSize;
  } else {
    broad = psrdnoise(samplePoint + seedPosition(uSalt) + vec2(-7., 3.),
      vec2(0.), uSalt * .1435 + phase, gradientA);
    broadGradient = gradientA / uSpotSize;
  }
  float frequency = clusterFrequency();
  float pools = psrdnoise(samplePoint * frequency + seedPosition(uSalt) + vec2(-7., 3.),
    vec2(0.), phase + uSalt * .1435, gradientB);
  vec2 poolGradient = gradientB * frequency / uSpotSize;
  float amount = .8 * smoothstep(0., 1., uClusterCount) * uClusterIntensity / (1. + uClusterIntensity);
  // Clusters contribute rounded volumes as well as the flow's deformation.
  // Blending fields avoids stacking thin pigment folds into an opaque surface.
  return vec3(mix(broad, pools, amount), mix(broadGradient, poolGradient, amount));
}

float reliefField(vec2 position, float time) {
  return reliefSample(position, time).x;
}

vec2 heightGradient(vec3 sampleValue) {
  float spread = 1.4 + .4 * uEase;
  float distribution = exp2(-.8 * uDistribution);
  float t = clamp((sampleValue.x * distribution + .65 + .2 * uEase) / spread, 0., 1.);
  return sampleValue.yz * (.24 * uRelief * 6. * t * (1. - t) * distribution / spread);
}

float heightAt(vec2 surface) {
  return glassHeight(reliefField(glassPosition(surface), warpTime())) * reliefEnvelope(surface).x;
}

vec3 glassNormal(vec2 surface, vec2 position, vec2 gradient, vec2 envelopeSlope) {
  float density = 1.85 * canvasDensity() * uZoom * (uFlowType < .5 ? 1.75 : 1.);
  vec2 slope;
#ifdef USE_GLASS_DERIVATIVES
  // Convert pixel derivatives to surface units so DPR and resizing do not
  // change the relief. The rotation is already present in the sampled height.
  // Analytic noise gradients avoid the 2x2 constant slopes of height
  // derivatives. Only the domain Jacobian needs pixel derivatives.
  slope = vec2(dot(gradient, dFdx(position)) + dot(envelopeSlope, dFdx(surface)),
    dot(gradient, dFdy(position)) + dot(envelopeSlope, dFdy(surface)))
    * min(uSpan.x, uSpan.y) / max(.001, density);
#else
  // Match the surface-to-screen basis when derivatives are unavailable.
  float angle = uTwist;
  vec2 dx = .003 * vec2(cos(angle), -sin(angle));
  vec2 dy = .003 * vec2(sin(angle), cos(angle));
  slope = vec2(heightAt(surface + dx) - heightAt(surface - dx),
    heightAt(surface + dy) - heightAt(surface - dy)) / .006;
#endif
  // Bound grazing angles at the expanded cluster settings without flattening
  // the surface or introducing a threshold in its shape.
  slope /= sqrt(1. + .08 * dot(slope, slope));
  return normalize(vec3(-slope, 1.));
}

// A local optical slope estimates light concentration behind the relief.
// It contains no pixel derivatives, so its ray Jacobian uses first derivatives
// only, including on devices that need finite differences for glass normals.
vec2 causticOffset(vec2 gradient) {
  vec3 normal = normalize(vec3(-gradient, 1.));
  vec3 ray = refract(normalize(vec3(-.35, .4, -1.)), normal, 1. / 1.46);
  return ray.xy / max(.25, abs(ray.z)) * .3 * uRefraction;
}

#ifndef USE_GLASS_DERIVATIVES
vec2 causticOffsetAt(vec2 surface) {
  vec3 sampleValue = reliefSample(glassPosition(surface), warpTime());
  vec3 envelope = reliefEnvelope(surface);
  return causticOffset(heightGradient(sampleValue) * envelope.x
    + glassHeight(sampleValue.x) * envelope.yz);
}
#endif

float causticFocus(vec2 surface, vec2 gradient) {
  vec2 dx, dy;
#ifdef USE_GLASS_DERIVATIVES
  vec2 offset = causticOffset(gradient);
  float density = 1.85 * canvasDensity() * uZoom * (uFlowType < .5 ? 1.75 : 1.);
  float pixelToSurface = min(uSpan.x, uSpan.y) / max(.001, density);
  dx = dFdx(offset) * pixelToSurface;
  dy = dFdy(offset) * pixelToSurface;
#else
  vec2 axisX = .003 * vec2(cos(uTwist), -sin(uTwist));
  vec2 axisY = .003 * vec2(sin(uTwist), cos(uTwist));
  dx = (causticOffsetAt(surface + axisX) - causticOffsetAt(surface - axisX)) / .006;
  dy = (causticOffsetAt(surface + axisY) - causticOffsetAt(surface - axisY)) / .006;
#endif
  float area = (1. + dx.x) * (1. + dy.y) - dx.y * dy.x;
  return clamp(1. / max(.35, abs(area)) - 1., -.3, 1.8);
}

// A broad colored backdrop remains visible through the glass. Refraction
// changes where it is sampled, rather than painting a white outline on top.
vec3 glassBackdrop(vec2 surface, float time) {
  vec2 unused;
  float phase = pigmentPhase(time);
  vec2 travel = .25 * vec2(sin(phase), cos(phase) - 1.);
  float pool = psrdnoise(surface * 2.4 + seedPosition(uSalt) + travel, vec2(0.), phase, unused);
  float wash = psrdnoise(surface * 1.1 + seedPosition(uSalt) + vec2(19., -11.), vec2(0.), .35 * sin(phase), unused);
  vec3 tint = mix(uTintA, uTintB, smoothstep(-.65, .65, pool));
  tint = mix(tint, uTintC, .45 * smoothstep(-.7, .8, wash));
  // Let color pools reach their pigment instead of diluting every region with
  // 42\u201362% of the base. The base still appears in the low parts of the field.
  return mix(uBase, tint, smoothstep(-.75, .15, pool - .4 * uDistribution));
}

// Soft studio lights reflected by the surface normal. Roughness broadens the
// highlights and reduces their peaks; they follow the glass, not screen masks.
vec3 glassEnvironment(vec3 direction, float normalVariation) {
  float width = mix(.075, .48, uRoughness);
  float band = direction.x + .4 * direction.y + .18;
  float footprint = 0.;
#ifdef USE_GLASS_DERIVATIVES
  // Integrate every studio light over its pixel footprint. Filtering only
  // the key leaves the fill and sharp softbox rims unresolved on tight bends.
  footprint = .35 * normalVariation * normalVariation;
#endif
  float resolvedWidth = sqrt(width * width + footprint);
  float key = exp(-pow(band / resolvedWidth, 2.)) * width / resolvedWidth;
  key *= smoothstep(-.35, .5, direction.z);
  float fillWidth = .17 + .5 * uRoughness;
  float resolvedFillWidth = sqrt(fillWidth * fillWidth + footprint);
  float fill = exp(-pow((direction.y - .35 * direction.z - .28) / resolvedFillWidth, 2.))
    * fillWidth / resolvedFillWidth;
  float studio = .12 + .2 * smoothstep(-.6, .8, direction.y);
  vec3 environment = mix(uTintA * .2, uBase * .6, studio);
  environment += vec3(1., .99, .97) * key * mix(4.5, 1.2, uRoughness);
  environment += mix(uBase, vec3(1.), .7) * fill * mix(1.5, .65, uRoughness);
  float power = mix(72., 6., uRoughness);
  float resolvedPower = power / (1. + 2. * power * footprint);
  float softbox = pow(max(0., dot(direction, normalize(vec3(-.45, .55, 1.)))), resolvedPower)
    * resolvedPower / power;
  environment += vec3(1.) * softbox * mix(8., 1.5, uRoughness);
  return environment;
}

`,af=`${jM}void main() {
  vec2 surface = surfacePoint();
  vec2 position = glassPosition(surface);
  vec3 surfaceSample = reliefSample(position, warpTime());
  float field = surfaceSample.x;
  vec3 envelope = reliefEnvelope(surface);
  float rawHeight = glassHeight(field);
  float height = rawHeight * envelope.x;
  vec2 gradient = heightGradient(surfaceSample) * envelope.x;
  vec2 envelopeSlope = rawHeight * envelope.yz;
  vec2 opticalGradient = gradient + envelopeSlope;
  vec3 normal = glassNormal(surface, position, gradient, envelopeSlope);
  float normalVariation = 0.;
#ifdef USE_GLASS_DERIVATIVES
  // Use first derivatives of the analytic gradient for the highlight footprint.
  // Differentiating the derived normal would require undefined second derivatives.
  normalVariation = .5 * (length(dFdx(opticalGradient)) + length(dFdy(opticalGradient)));
#endif
  vec3 incident = vec3(0., 0., -1.);
  vec3 ray = refract(incident, normal, 1. / 1.46);
  vec2 displacement = ray.xy / max(.25, abs(ray.z)) * (.12 + height) * uRefraction;
  vec3 transmission = glassBackdrop(surface + displacement, flowTime());
  if (uDispersion > 0. && uRefraction > 0.) {
    float spread = .24 * uDispersion;
    vec3 red = glassBackdrop(surface + displacement * (1. + spread), flowTime());
    vec3 blue = glassBackdrop(surface + displacement * (1. - spread), flowTime());
    transmission = vec3(red.r, transmission.g, blue.b);
  }
  if (uCaustics > 0. && uRefraction > 0.) {
    transmission *= 1. + .25 * uCaustics * causticFocus(surface, opticalGradient);
  }
  // Thickness absorbs a little of the palette and gives raised regions body.
  transmission *= exp(-height * .7 * (vec3(1.) - uTintA));
  float facing = clamp(normal.z, 0., 1.);
  float fresnel = clamp((.035 + .965 * pow(1. - facing, 5.)) * uReflection, 0., 1.);
  vec3 reflection = glassEnvironment(reflect(incident, normal), normalVariation);
  vec3 color = transmission * (1. - fresnel) + reflection * fresnel;
  float sideLight = dot(normal, normalize(vec3(-.55, .65, .9)));
  color *= .88 + .12 * max(0., sideLight);

#ifdef USE_GRAIN_CACHE
  float fleck = uFleck > 0. ? texture2D(uGrainCache, gl_FragCoord.xy / uSpan).r : 0.;
#else
  float fleck = sampleFilmGrain(gl_FragCoord.xy,
    uSalt, uGrainMode, uFleckSpan, uPixelScale);
#endif
  float brightnessResponse = sqrt(dot(color, color) / 3.);
  color += vec3(fleck * uFleck * brightnessResponse);
  gl_FragColor = vec4(clamp(color, 0., 1.), 1.);
}`;var cl={tide:{baseColor:"#e7f3f1",colorA:"#1f6669",colorB:"#5fa8a6",colorC:"#a8d7d0",seed:119,startTime:18},cobalt:{baseColor:"#e4e9f8",colorA:"#3c6bc8",colorB:"#9cc8dc",colorC:"#7d9ee7",seed:154,startTime:0},"cobalt-dark":{baseColor:"#000000",colorA:"#3c6bc8",colorB:"#5f7b88",colorC:"#364567",colorDistribution:0,seed:154,startTime:0},lilac:{baseColor:"#f1e9f5",colorA:"#70458f",colorB:"#9d6bb0",colorC:"#c9a3d5",seed:118,startTime:0},dune:{baseColor:"#f0ece4",colorA:"#756a5b",colorB:"#aa9a85",colorC:"#d2c6b3",seed:176,startTime:0},honey:{baseColor:"#fff1bd",colorA:"#b74308",colorB:"#f47e0b",colorC:"#ffd13b",seed:89,startTime:0},berry:{baseColor:"#f9e8ef",colorA:"#a63f67",colorB:"#d27e9e",colorC:"#e8b4c8",seed:48,startTime:0},frost:{baseColor:"#e9f3f6",colorA:"#4b758a",colorB:"#89b4c4",colorC:"#bfdce5",seed:36,startTime:0},aqua:{baseColor:"#ffffff",colorA:"#007f79",colorB:"#0eb9ad",colorC:"#defcf7",seed:107,startTime:0},red:{baseColor:"#ffffff",colorA:"#b41438",colorB:"#f13559",colorC:"#ffe4e9",seed:68,startTime:0},monochrome:{baseColor:"#ffffff",colorA:"#000000",colorB:"#4d4d4d",colorC:"#a9a9a9",seed:145,startTime:18}},fl={...cl.tide,seed:113,startTime:46,speed:1.5,distortion:2.4,clusterCount:7.2,clusterIntensity:3,clusterSize:22.5,scale:.23,spotSize:1.15,rotation:0,softness:.31,relief:2.94,reliefFade:!1,reliefFadeSide:"left",reliefFadeAmount:35,reliefFadeWidth:25,refraction:.65,roughness:0,reflection:1.3,caustics:0,dispersion:1,colorDistribution:0,grain:.02,grainSize:1,paused:!1,animatedGrain:!1,animateDistortion:!0,interactive:!1,grainMode:"fine",flowType:"drift"};function Kt(e,t,n,a){return Number.isFinite(e)?Math.max(n,Math.min(a,e)):t}function Ly(e){let t=fl;return{...e,interactive:e.interactive===!0,animateDistortion:e.animateDistortion!==!1,reliefFade:e.reliefFade===!0,reliefFadeSide:["left","right","top","bottom"].includes(e.reliefFadeSide)?e.reliefFadeSide:t.reliefFadeSide,grainMode:["fine","coarse","rough","monochrome"].includes(e.grainMode)?e.grainMode:t.grainMode,flowType:["drift","vortex","wave"].includes(e.flowType)?e.flowType:t.flowType,startTime:Kt(e.startTime,t.startTime,0,86400),speed:Kt(e.speed,t.speed,0,3),distortion:Kt(e.distortion,t.distortion,0,8),clusterCount:Kt(e.clusterCount,t.clusterCount,0,64),clusterIntensity:Kt(e.clusterIntensity,t.clusterIntensity,0,12),clusterSize:Kt(e.clusterSize,t.clusterSize,.25,32),spotSize:Kt(e.spotSize,t.spotSize,.1,5),scale:Kt(e.scale,t.scale,.01,5),rotation:Kt(e.rotation,t.rotation,-360,360),colorDistribution:Kt(e.colorDistribution,t.colorDistribution,-1,1),softness:Kt(e.softness,t.softness,0,1),relief:Kt(e.relief,t.relief,0,3),reliefFadeAmount:Kt(e.reliefFadeAmount,t.reliefFadeAmount,0,100),reliefFadeWidth:Kt(e.reliefFadeWidth,t.reliefFadeWidth,0,100),refraction:Kt(e.refraction,t.refraction,0,2),roughness:Kt(e.roughness,t.roughness,0,1),reflection:Kt(e.reflection,t.reflection,0,2),caustics:Kt(e.caustics,t.caustics,0,2),dispersion:Kt(e.dispersion,t.dispersion,0,1),grain:Kt(e.grain,t.grain,0,.5),grainSize:Kt(e.grainSize,t.grainSize,.5,5),seed:Kt(e.seed,t.seed,0,200)}}function Dy(e,t,n){if(n!=="drift")return e;let a=(.18+.27*Math.log2(1+t/320))/.63,i=2*Math.PI/.02/a;return e%i}function KM(e,t){if(!e.getExtension("OES_texture_float")||!e.getExtension("WEBGL_color_buffer_float"))return null;let n=e.createProgram(),a=e.createTexture(),i=e.createFramebuffer(),r=e.createBuffer(),o=[],l=1,s=1,c="";function u(){for(let d of o)e.deleteShader(d);e.deleteProgram(n),e.deleteTexture(a),e.deleteFramebuffer(i),e.deleteBuffer(r)}try{if(!n||!a||!i||!r)throw new Error("Grain cache unavailable");for(let[h,g]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,Cy]]){let p=e.createShader(h);if(!p)throw new Error("Grain shader unavailable");if(o.push(p),e.shaderSource(p,g),e.compileShader(p),!e.getShaderParameter(p,e.COMPILE_STATUS))throw new Error("Grain shader compilation failed");e.attachShader(n,p)}if(e.linkProgram(n),!e.getProgramParameter(n,e.LINK_STATUS))throw new Error("Grain shader link failed");let d=e.getAttribLocation(n,"aSpan"),f={seed:e.getUniformLocation(n,"uSalt"),style:e.getUniformLocation(n,"uGrainMode"),size:e.getUniformLocation(n,"uFleckSpan"),pixelRatio:e.getUniformLocation(n,"uPixelScale")};if(e.bindBuffer(e.ARRAY_BUFFER,r),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,a),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.FLOAT,null),e.bindFramebuffer(e.FRAMEBUFFER,i),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,a,0),e.getError()!==e.NO_ERROR||e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw new Error("Float grain target unavailable");return e.bindFramebuffer(e.FRAMEBUFFER,null),{prepare(h,g){if(e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,a),!g)return!0;let p=[h.width,h.height,h.pixelRatio,h.size,h.seed,h.style].join(":");if(p===c)return!0;try{if(l!==h.width||s!==h.height){if(e.texImage2D(e.TEXTURE_2D,0,e.RGBA,h.width,h.height,0,e.RGBA,e.FLOAT,null),l=h.width,s=h.height,e.bindFramebuffer(e.FRAMEBUFFER,i),e.getError()!==e.NO_ERROR||e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)return!1}else e.bindFramebuffer(e.FRAMEBUFFER,i);e.bindTexture(e.TEXTURE_2D,null),e.viewport(0,0,l,s),e.useProgram(n),e.bindBuffer(e.ARRAY_BUFFER,r),e.enableVertexAttribArray(d),e.vertexAttribPointer(d,2,e.FLOAT,!1,0,0);for(let y of Object.keys(f))e.uniform1f(f[y],h[y]);return e.drawArrays(e.TRIANGLES,0,3),c=p,!0}finally{e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindTexture(e.TEXTURE_2D,a)}},dispose:u}}catch{return e.bindFramebuffer(e.FRAMEBUFFER,null),u(),null}}var QM=2,ZM=8294400,JM=4096,$M={drift:0,vortex:1,wave:2},e3={fine:0,coarse:1,rough:2,monochrome:3},t3={left:0,right:1,top:2,bottom:3},n3=["uSpan","uElapsed","uWarpElapsed","uZoom","uSpotSize","uBend","uClusterCount","uClusterIntensity","uClusterSize","uTwist","uEase","uRelief","uReliefFade","uReliefFadeSide","uReliefFadeAmount","uReliefFadeWidth","uRefraction","uRoughness","uReflection","uCaustics","uDispersion","uDistribution","uFleck","uFleckSpan","uSalt","uPixelScale","uFlowType","uGrainMode","uPointer","uPointerActive","uBase","uTintA","uTintB","uTintC","uGrainCache"];function ky(e,t,n,a){let i=e.parentElement,r=e.ownerDocument,o=r.defaultView;if(!i||!o)return null;let l=i,s=o,c=e.getContext("webgl",{alpha:!1,antialias:!1,depth:!1,stencil:!1});if(!c)return null;let u=c,d=s.matchMedia("(prefers-reduced-motion: reduce)"),f=Ly(t),h=null,g=null,p=0,y=null,m=!0,b={},v={},S=0,x=0,T=0,w=0,E=1,M=!0,A=!1,G=!1,C=.5,B=.5,k=!1,F=r.createElement("canvas");F.width=F.height=1;let Y=F.getContext("2d",{willReadFrequently:!0}),H=new Map;function K(L){let U=H.get(L);if(U)return U;if(!Y)return[1,1,1];Y.clearRect(0,0,1,1),Y.fillStyle="#ffffff",Y.fillStyle=L,Y.fillRect(0,0,1,1);let P=Y.getImageData(0,0,1,1).data,re=[P[0]/255,P[1]/255,P[2]/255];return H.set(L,re),re}function oe(){s.cancelAnimationFrame(S),S=0,x=0}function I(){A||G||!M||r.visibilityState==="hidden"||S||(S=s.requestAnimationFrame(N))}function N(L){if(S=0,A||G||!h||!M||r.visibilityState==="hidden"){x=0;return}let U=!f.paused&&!d.matches;if(n?.(f,L,U&&f.speed>0,x?Math.max(0,(L-x)/1e3):0,l),U&&x){let ee=Math.max(0,(L-x)/1e3)*f.speed;T+=ee,f.animateDistortion&&(w+=ee)}x=L;let P=Math.max(e.width,e.height)/E,re=T+f.startTime,pe={uElapsed:Dy(re,P,f.flowType),uWarpElapsed:Dy(w+f.startTime,P,f.flowType),uZoom:f.scale,uSpotSize:f.spotSize,uBend:f.distortion,uClusterCount:f.clusterCount,uClusterIntensity:f.clusterIntensity,uClusterSize:f.clusterSize,uTwist:f.rotation*Math.PI/180,uEase:f.softness,uRelief:f.relief,uReliefFade:f.reliefFade?1:0,uReliefFadeSide:t3[f.reliefFadeSide],uReliefFadeAmount:f.reliefFadeAmount/100,uReliefFadeWidth:f.reliefFadeWidth/100,uRefraction:f.refraction,uRoughness:f.roughness,uReflection:f.reflection,uCaustics:f.caustics,uDispersion:f.dispersion,uDistribution:f.colorDistribution,uFleck:f.grain,uFleckSpan:f.grainSize,uSalt:f.seed,uPixelScale:E,uFlowType:$M[f.flowType],uGrainMode:e3[f.grainMode],uPointerActive:f.interactive&&k?1:0},ye={uBase:f.baseColor,uTintA:f.colorA,uTintB:f.colorB,uTintC:f.colorC};if(y&&!y.prepare({width:e.width,height:e.height,pixelRatio:E,size:f.grainSize,seed:f.seed,style:pe.uGrainMode},f.grain>0)){m=!1,D();return}u.useProgram(h),u.bindBuffer(u.ARRAY_BUFFER,g),u.enableVertexAttribArray(p),u.vertexAttribPointer(p,2,u.FLOAT,!1,0,0),y&&u.uniform1i(b.uGrainCache,0),u.uniform2f(b.uSpan,e.width,e.height);for(let ee of Object.keys(pe))u.uniform1f(b[ee],pe[ee]);u.uniform2f(b.uPointer,C,B);for(let ee of Object.keys(ye))u.uniform3fv(b[ee],K(ye[ee]));if(a)for(let[ee,ne]of Object.entries(a.uniforms()))typeof ne=="number"?u.uniform1f(v[ee],ne):u.uniform4fv(v[ee],ne);u.drawArrays(u.TRIANGLES,0,3),l.dataset.flowReady="true",U&&f.speed>0?I():x=0}function le(){if(A||G)return;let L=l.clientWidth,U=l.clientHeight,P=Math.min(JM,u.getParameter(u.MAX_RENDERBUFFER_SIZE),u.getParameter(u.MAX_TEXTURE_SIZE));E=Math.min(s.devicePixelRatio||1,QM,Math.sqrt(ZM/Math.max(L*U,1)),P/Math.max(L,U,1));let re=Math.max(1,Math.round(L*E)),pe=Math.max(1,Math.round(U*E));e.width!==re&&(e.width=re),e.height!==pe&&(e.height=pe),u.viewport(0,0,e.width,e.height),I()}function $(){h&&u.deleteProgram(h),g&&u.deleteBuffer(g),y?.dispose(),y=null,h=null,g=null}function D(){let L=[],U=null,P=null,re=null;try{re=m?KM(u,Hm):null;let pe=(u.getExtension("OES_standard_derivatives")?`#define USE_GLASS_DERIVATIVES
`:"")+(re?`#define USE_GRAIN_CACHE
`:"");for(let[ee,ne]of[[u.VERTEX_SHADER,Hm],[u.FRAGMENT_SHADER,pe+(a?.fragment??af)]]){let be=u.createShader(ee);if(!be)throw new Error("Shader unavailable");if(L.push(be),u.shaderSource(be,ne),u.compileShader(be),!u.getShaderParameter(be,u.COMPILE_STATUS))throw new Error("Shader compilation failed")}if(U=u.createProgram(),!U)throw new Error("Program unavailable");for(let ee of L)u.attachShader(U,ee);if(u.linkProgram(U),!u.getProgramParameter(U,u.LINK_STATUS))throw new Error("Program link failed");if(P=u.createBuffer(),!P)throw new Error("Buffer unavailable");u.useProgram(U),u.bindBuffer(u.ARRAY_BUFFER,P),u.bufferData(u.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),u.STATIC_DRAW);let ye=u.getAttribLocation(U,"aSpan");u.enableVertexAttribArray(ye),u.vertexAttribPointer(ye,2,u.FLOAT,!1,0,0);for(let ee of n3)b[ee]=u.getUniformLocation(U,ee);for(let ee of a?.uniformNames??[])v[ee]=u.getUniformLocation(U,ee);$(),h=U,g=P,p=ye,y=re,G=!1,le()}catch{U&&u.deleteProgram(U),P&&u.deleteBuffer(P),re?.dispose(),$(),G=!0,delete l.dataset.flowReady}finally{for(let pe of L)u.deleteShader(pe)}}function Q(){oe(),I()}function de(L){if(!f.interactive)return;let U=l.getBoundingClientRect();C=Math.max(0,Math.min(1,(L.clientX-U.left)/Math.max(U.width,1))),B=Math.max(0,Math.min(1,1-(L.clientY-U.top)/Math.max(U.height,1))),k=!0,I()}function te(){k&&(k=!1,I())}function W(L){L.preventDefault(),G=!0,oe(),delete l.dataset.flowReady}function Z(){A||D()}let R=new ResizeObserver(le);R.observe(l);let q=typeof IntersectionObserver<"u"?new IntersectionObserver(([L])=>{M=L.isIntersecting,oe(),I()}):null;return q?.observe(l),s.addEventListener("pageshow",Q),s.addEventListener("focus",Q),s.addEventListener("resize",le),r.addEventListener("visibilitychange",Q),d.addEventListener("change",Q),l.addEventListener("pointermove",de),l.addEventListener("pointerleave",te),e.addEventListener("webglcontextlost",W),e.addEventListener("webglcontextrestored",Z),D(),{invalidate:I,update(L){let U=Ly(L);U.startTime!==f.startTime&&(T=w=0),f=U,f.interactive||(k=!1),H.clear(),oe(),I()},reset(){T=w=0,oe(),I()},dispose(){A=!0,oe(),R.disconnect(),q?.disconnect(),s.removeEventListener("pageshow",Q),s.removeEventListener("focus",Q),s.removeEventListener("resize",le),r.removeEventListener("visibilitychange",Q),d.removeEventListener("change",Q),l.removeEventListener("pointermove",de),l.removeEventListener("pointerleave",te),e.removeEventListener("webglcontextlost",W),e.removeEventListener("webglcontextrestored",Z),$(),delete l.dataset.flowReady,H.clear()}}}var qm=Ye(vt(),1),of=(0,Pa.forwardRef)(function({preset:t,onFrame:n,materialAnimation:a,"aria-hidden":i,"data-state":r,shape:o="background",size:l=480,aspectRatio:s=1,borderRadius:c=24,className:u="",style:d,"aria-label":f,...h},g){let p=(0,Pa.useRef)(null),y=(0,Pa.useRef)(null),m=(0,Pa.useRef)(null),b=(0,Pa.useRef)(n);b.current=n;let v={...fl,...t?cl[t]:{},...h},S=JSON.stringify(v);(0,Pa.useImperativeHandle)(g,()=>({get element(){return p.current},reset:()=>m.current?.reset(),invalidate:()=>m.current?.invalidate()}),[]),(0,Pa.useEffect)(()=>{let A=y.current;if(!A)return;let G=ky(A,v,n?(C,B,k,F,Y)=>b.current?.(C,B,k,F,Y):void 0,a);return m.current=G,()=>{G?.dispose(),m.current=null}},[]),(0,Pa.useEffect)(()=>{m.current?.update(v)},[S]);let x=o==="background",T=Number.isFinite(l)?Math.max(40,l):480,w=o==="circle"?1:Number.isFinite(s)?Math.max(.2,Math.min(5,s)):1,E=o==="circle"?"50%":o==="rounded"?Math.max(0,c):0,M={width:x?"100%":`min(100%, ${T}px)`,aspectRatio:x?void 0:w,borderRadius:E,"--gradient-base":v.baseColor,"--gradient-a":v.colorA,"--gradient-b":v.colorB,"--gradient-c":v.colorC,...d};return(0,qm.jsx)("div",{ref:p,className:`fluid-glass-gradient ${u}`.trim(),"data-shape":o,"data-state":r,role:f?"img":void 0,"aria-label":f,"aria-hidden":i??(f?void 0:!0),style:M,children:(0,qm.jsx)("canvas",{ref:y,"aria-hidden":"true"})})});var Kr=["idle","listening","thinking","searching","speaking","success","error"],Xm={idle:"Ready to talk",listening:"Listening",thinking:"Thinking",searching:"Searching",speaking:"Speaking",success:"Complete",error:"Needs attention"};function Ps(e){return Number.isFinite(e)?Math.max(0,Math.min(1,e)):0}var r3={...cl,honey:{...cl.honey,seed:58},azure:{baseColor:"#3898ff",colorA:"#5d027e",colorB:"#fff0f0",colorC:"#e0d7ea"},indigo:{baseColor:"#386aff",colorA:"#69027e",colorB:"#fff0f0",colorC:"#e9d7ea"},mint:{baseColor:"#38ffbd",colorA:"#73008a",colorB:"#e5cde5",colorC:"#b6ecba"},coral:{baseColor:"#ff6038",colorA:"#7e1402",colorB:"#fff0f0",colorC:"#ecb6b6"},scarlet:{baseColor:"#ff3838",colorA:"#7e0202",colorB:"#fff0f0",colorC:"#e0d7ea"},fuchsia:{baseColor:"#ff38ee",colorA:"#69027e",colorB:"#fff0f0",colorC:"#e9d7ea"}},Gs=Object.fromEntries(Object.entries(r3).map(([e,t])=>[e,{...t,clusterCount:e==="tide"||e==="monochrome"?fl.clusterCount:3}])),lf=["spiral","ripples","scan"];var Im=["lens","small-lens"];var dr={duration:2.83,easing:"custom",bezier:[.167,.723,.448,.924],position:1.5},hr={...fl,...Gs.monochrome,grain:.3,distortion:.8,state:"idle",thinkingAnimation:"ripples",searchingAnimation:"lens",intensity:1,preserveWhites:!0,animateEntrance:!0,shape:"circle",size:250,aspectRatio:1,borderRadius:24};function By(e){return e&&Kr.includes(e)?e:"idle"}function Py(e){return e&&lf.includes(e)?e:hr.thinkingAnimation}function Gy(e){return e&&Im.includes(e)?e:"lens"}function Uy(e,t){if(e<=0)return 0;if(e>=1)return 1;let n=(r,o,l)=>3*(1-r)**2*r*o+3*(1-r)*r*r*l+r**3,a=0,i=1;for(let r=0;r<20;r++){let o=(a+i)/2;n(o,t[0],t[2])<e?a=o:i=o}return n((a+i)/2,t[1],t[3])}function o3(e,t){return .5*(1+Uy(e,t)-Uy(1-e,t))}function Ny(e){let n=new Float64Array(257);for(let a=1;a<=256;a++){let i=a/256;n[a]=.4*i+.6*o3(i,e)}return a=>{let i=Math.max(0,Math.min(1,a))*256,r=Math.min(255,Math.floor(i));return n[r]+(n[r+1]-n[r])*(i-r)}}function Hy(e){let t=0,n=0,a=dr.duration*1.5,i=dr.position,r=0,o=0,l=0,s=0,c=0,u=1,d=1,f=!1,h="1",g="0px",p=new Float32Array(7),y,m,b=new Float32Array(4),v=new Float32Array(4),S=new Float32Array(4),x=new Float32Array([1,0,0,0]),T=new Float32Array([a,1,2,6]),w=[...dr.bezier],E,M=(A,G,C,B)=>A!==void 0&&Number.isFinite(A)?Math.max(C,Math.min(B,A)):G;return p[0]=b[0]=1,S[lf.indexOf(hr.thinkingAnimation)]=1,{reset(){t=c=o=l=s=n=0,y=void 0,f=!1},frame(A,G,C,B,k){let F=e(),Y=F.searchingCurve,H=1.5*M(Y?.duration,dr.duration,.8,6);H!==a&&(n=(t+n)*(H/a)-t,a=H),T[0]=H;let K=Y?.easing??dr.easing;T[1]=K==="custom"?1:.7,T[3]=K==="custom"?6:K==="linear"?1:K==="power2.out"?3:K==="power4.out"?5:4,i=M(Y?.position,dr.position,0,12),y!==A.startTime&&(o=l=0,y=A.startTime);let oe=C?B:0;if(t+=oe*A.speed,K==="custom"){let W=!1;for(let R=0;R<4;R++){let q=M(Y?.bezier?.[R],dr.bezier[R],0,1);W||(W=q!==w[R]),w[R]=q}(W||!E)&&(E=Ny(w));let Z=((t+n)/a%1+1)%1;r=E(Z)}let I=Ps(F.audioLevel),N=C&&f?1-Math.exp(-oe/(I>c?.065:.22)):1;c+=(I-c)*N,u=Number.isFinite(F.intensity)?Math.max(0,Math.min(2,F.intensity)):1,d=F.preserveWhites===!1?0:1;let le=Kr.indexOf(F.state),$=C&&f?1-Math.exp(-oe/.24):1;for(let W=0;W<p.length;W++){let Z=W===le?1:0;p[W]+=(Z-p[W])*$,Math.abs(p[W]-Z)<1e-4&&(p[W]=Z)}let D=lf.indexOf(F.thinkingAnimation);for(let W=0;W<3;W++){let Z=W===D?1:0;S[W]+=(Z-S[W])*$,Math.abs(S[W]-Z)<1e-4&&(S[W]=Z)}let Q=Im.indexOf(F.searchingAnimation);for(let W=0;W<2;W++){let Z=W===Q?1:0;x[W]+=(Z-x[W])*$,Math.abs(x[W]-Z)<1e-4&&(x[W]=Z)}b.set(p.subarray(0,4)),v.set(p.subarray(4,7)),m??(m=k.ownerDocument.defaultView?.matchMedia("(prefers-reduced-motion: reduce)")),s=m?.matches?0:c*u*p[4],A.animateDistortion&&(o+=oe*A.speed*.1*Math.min(1,s),l=(l+oe*A.speed*.4*s)%256);let de=(1+Math.min(.24,.16*u)*c*p[4]).toFixed(4);de!==h&&(k.style.setProperty("--agent-voice-scale",de),h=de);let te=`${(-4*u*c*p[4]).toFixed(3)}px`;te!==g&&(k.style.setProperty("--agent-voice-shift",te),g=te),f=!0},uniforms(){return{uAgentModesA:b,uAgentModesB:v,uAgentThinkingModes:S,uAgentSearchingModes:x,uAgentClock:t,uAgentLensCurve:T,uAgentLensOffset:n,uAgentLensPosition:i,uAgentLensCustomPhase:r,uAgentVoice:c,uAgentIntensity:u,uAgentPreserveWhites:d,uAgentWarpOffset:o,uAgentWrinkleTime:l,uAgentSpeech:s}}}}var l3=`
uniform vec4 uAgentModesA, uAgentModesB, uAgentThinkingModes, uAgentSearchingModes;
uniform vec4 uAgentLensCurve;
uniform float uAgentLensOffset, uAgentLensPosition;
uniform float uAgentLensCustomPhase;
uniform float uAgentClock, uAgentVoice, uAgentIntensity, uAgentWarpOffset, uAgentWrinkleTime, uAgentSpeech, uAgentPreserveWhites;
`,s3=`
float agentWhiteAmount(vec3 pigment) {
  float low=min(pigment.r,min(pigment.g,pigment.b));
  float high=max(pigment.r,max(pigment.g,pigment.b));
  return smoothstep(.91,.935,low)*(1.-smoothstep(.08,.15,high-low));
}
`,u3=`
float agentSpeechReliefScale() {
  return 1.+.18*uAgentSpeech;
}
float glassHeight(float field) {
  return nativeGlassHeight(field)*agentSpeechReliefScale();
}
float agentOrganicWeight() {
  // Idle and Speaking keep the native organic folds through every transition.
  return clamp(1.-dot(uAgentModesA.yzw,vec3(1.))-uAgentModesB.y-uAgentModesB.z,0.,1.);
}
vec2 glassPosition(vec2 surface) {
  float organic=agentOrganicWeight();
  if(organic>=1.) return nativeGlassPosition(surface);
  if(organic<=0.) return surface;
  return mix(surface,nativeGlassPosition(surface),organic);
}
`,c3=`
vec3 agentSpeechWrinkles(vec2 position) {
  // Positive cubic B-spline weights renew four stationary organic fields.
  // Heights, normals and their temporal velocity stay continuous at renewals;
  // there is no translating domain, turning orbit or reversing phase.
  float t=fract(uAgentWrinkleTime),s=1.-t;
  vec4 weights=vec4(s*s*s,3.*t*t*t-6.*t*t+4.,
    -3.*t*t*t+3.*t*t+3.*t+1.,t*t*t)/6.;
  weights/=sqrt(dot(weights,weights));
  float frequency=1.35*clusterFrequency()/uSpotSize;
  vec2 p=position*frequency+seedPosition(uSalt)+vec2(8.7,-12.3);
  vec3 wrinkles=vec3(0.);
  for(int layer=0;layer<4;layer++) {
    float id=mod(floor(uAgentWrinkleTime)+float(layer)-1.,256.);
    vec2 gradient;
    float height=psrdnoise(p+id*vec2(13.7,19.3),vec2(0.),
      mod(.37*id+uSalt*.1435,fullTurn),gradient);
    wrinkles+=weights[layer]*vec3(height,frequency*gradient);
  }
  return wrinkles;
}
vec3 agentOrganicSample(vec2 position,float time) {
  vec3 sampleValue=nativeReliefSample(position,time);
  if(uAgentSpeech>0. && uBend>0.)
    sampleValue+=.28*uAgentSpeech*smoothstep(0.,1.,uBend)*agentSpeechWrinkles(position);
  return sampleValue;
}
vec3 agentRidge(float distance,vec2 gradient,float sharpness) {
  float ridge=exp(-sharpness*distance*distance);
  return vec3(ridge,-2.*sharpness*distance*ridge*gradient);
}
vec2 agentWave(float phase) {
  // Evaluate each slow spatial wave and its derivative together. This avoids
  // mismatched hardware sin/cos approximations in very shallow glass normals.
  const float pi=3.14159265359;
  float x=phase-2.*pi*floor(phase/(2.*pi)+.5),direction=1.;
  if(x>.5*pi) { x=pi-x; direction=-1.; }
  else if(x<-.5*pi) { x=-pi-x; direction=-1.; }
  float z=x*x;
  float value=x*(1.+z*(-1./6.+z*(1./120.+z*(-1./5040.+z*(1./362880.
    +z*(-1./39916800.+z/6227020800.))))));
  float slope=1.+z*(-.5+z*(1./24.+z*(-1./720.+z*(1./40320.
    +z*(-1./3628800.+z/479001600.)))));
  return vec2(value,direction*slope);
}
vec3 agentCapsule(vec2 p,vec2 start,vec2 end,float sharpness) {
  float halfLength=.5*length(end-start);
  vec2 axis=(end-start)/max(.0001,2.*halfLength);
  vec2 normal=vec2(-axis.y,axis.x),q=p-.5*(start+end);
  float along=dot(q,axis),across=dot(q,normal);
  float a=along-halfLength,b=along+halfLength;
  float ra=sqrt(a*a+.000625),rb=sqrt(b*b+.000625);
  // Smooth distance to the segment keeps curvature continuous at its caps.
  // Analytic normals and the finite-difference fallback see the same surface.
  float cap=.5*(ra+rb)-halfLength,capSlope=.5*(a/ra+b/rb);
  float ridge=exp(-sharpness*(across*across+cap*cap));
  return vec3(ridge,-2.*sharpness*ridge*(across*normal+cap*capSlope*axis));
}
vec3 agentUnion(vec3 a,vec3 b) {
  return vec3(a.x+b.x-a.x*b.x,a.yz*(1.-b.x)+b.yz*(1.-a.x));
}
vec3 agentMark(vec3 shape) {
  return vec3(-.62+1.25*shape.x,1.25*shape.yz);
}
vec3 agentSearchLens(vec2 p,vec2 center,float size) {
  vec2 q=(p-center)/size;
  float radius=sqrt(dot(q,q)+.004);
  vec3 lens=agentRidge(radius-.245,q/radius,210.);
  vec3 handle=agentCapsule(q,vec2(.155,-.155),vec2(.355,-.355),230.);
  vec3 shape=agentMark(agentUnion(lens,handle));
  return vec3(shape.x,shape.yz/size);
}
float agentLensEaseOut(float t) {
  float remaining=1.-t,squared=remaining*remaining;
  if(uAgentLensCurve.w<2.) return t;
  if(uAgentLensCurve.w<3.5) return 1.-remaining*squared;
  if(uAgentLensCurve.w>4.5) return 1.-remaining*squared*squared;
  return 1.-squared*squared;
}
float agentLensOrbitPhase() {
  float lap=uAgentLensCurve.x;
  float t=mod(uAgentClock+uAgentLensOffset,lap)/lap;
  if(uAgentLensCurve.w>5.5) return fullTurn*uAgentLensCustomPhase;
  if(uAgentLensCurve.y<=0. || uAgentLensCurve.w<=1.) return fullTurn*t;
  // Overlap the next power3.out pickup before the current curve reaches its
  // stationary tail. Both quartics use 70% of their range, retaining a gentle
  // slowdown with positive speed and a matching velocity across the seam.
  float extent=max(.001,uAgentLensCurve.y),travel=agentLensEaseOut(extent);
  float outgoing=agentLensEaseOut(extent*t),incoming=agentLensEaseOut(extent*(1.-t));
  float eased=.5*(1.+(outgoing-incoming)/travel);
  // Localize the easing around the slowest pass. Squaring this bell keeps
  // the same minimum speed but narrows the slow arc; speed and acceleration
  // also match at the seam. The next pickup still begins halfway through.
  float window=4.*t*(1.-t);
  float localized=uAgentLensCurve.z<=0.?1.:pow(max(0.,window),uAgentLensCurve.z);
  return fullTurn*mix(t,eased,localized);
}
vec2 agentLensOrbitCenter() {
  const float major=.045,minor=.03,tilt=.125*fullTurn;
  // Convert the clock position to an ellipse parameter, so the slowest pass
  // stays at the selected clock direction after tilting the orbit 45 degrees.
  float direction=(.25-uAgentLensPosition/12.)*fullTurn-tilt;
  float anchor=atan(major*sin(direction),minor*cos(direction));
  float phase=agentLensOrbitPhase()-.5*fullTurn+anchor;
  vec2 orbit=vec2(major*cos(phase),minor*sin(phase));
  float c=cos(tilt-uTwist),s=sin(tilt-uTwist);
  return vec2(-.075,.075)+mat2(c,s,-s,c)*orbit;
}
vec3 agentOrbitSearchLens(vec2 p,vec2 center,float amount) {
  // Deform the glass around the moving lens, never around the orb origin.
  // Its center follows the fixed tilted ellipse even at maximum Distortion.
  vec2 q=p-center;
  float denominator=dot(q,q)+.2;
  float stretch=1.+amount*(1.-.2/denominator);
  vec2 slope=.4*amount*q/(denominator*denominator);
  vec2 dx=vec2(stretch,0.)+q*slope.x;
  vec2 dy=vec2(0.,stretch)+q*slope.y;
  vec3 lens=agentSearchLens(q*stretch,vec2(0.),1.);
  return vec3(lens.x,vec2(dot(lens.yz,dx),dot(lens.yz,dy)));
}
vec2 agentSearchPoint(float index) {
  float point=mod(index,6.);
  if(point<.5) return vec2(-.22,.10);
  if(point<1.5) return vec2(-.02,.18);
  if(point<2.5) return vec2(.16,.10);
  if(point<3.5) return vec2(.14,-.10);
  if(point<4.5) return vec2(-.06,-.18);
  return vec2(-.22,-.06);
}
vec2 agentSmallSearchCenter() {
  float tick=.5*uAgentClock;
  float point=floor(tick),t=fract(tick);
  // A positive pace slows gently at each interval without a stationary tail.
  // Its first two derivatives match across intervals and the loop seam.
  float eased=t*t*t*(10.+t*(-15.+6.*t));
  float u=.55*t+.45*eased,s=1.-u;
  // A rounded C2 path carries the lens through direction changes continuously.
  // Positive spline weights keep the whole route inside the waypoint bounds.
  vec4 weights=vec4(s*s*s,3.*u*u*u-6.*u*u+4.,
    -3.*u*u*u+3.*u*u+3.*u+1.,u*u*u)/6.;
  return weights.x*agentSearchPoint(point-1.)+weights.y*agentSearchPoint(point)
    +weights.z*agentSearchPoint(point+1.)+weights.w*agentSearchPoint(point+2.);
}
// State motifs deform only the glass surface. Their analytic derivatives
// use the native height curve and material, with Relief controlled by uRelief.
vec3 agentFolds(vec2 position) {
  float density=1.85*canvasDensity()*uZoom*(uFlowType<.5?1.75:1.);
  float scale=2.*uZoom/.42/max(.001,density);
  vec2 p=(position-.5*density)*scale;
  vec2 unwarped=p;
  // Symmetric radial deformation keeps marks facing forward. Cross-axis
  // shears would tilt their stems, bars and rows even with Rotation set to 0.
  float amount=.035*uBend/(1.+.15*uBend);
  float denominator=dot(p,p)+.2;
  float stretch=1.+amount*(1.-.2/denominator);
  vec2 stretchSlope=.4*amount*p/(denominator*denominator);
  vec2 dx=vec2(stretch,0.)+p*stretchSlope.x;
  vec2 dy=vec2(0.,stretch)+p*stretchSlope.y;
  p*=stretch;
  vec3 folds=vec3(0.);
  vec3 orbital=vec3(0.);
  if(uAgentModesA.y>0.) {
    // Listening: a microphone receives voice. Its capsule widens with input;
    // the cradle, stem and base are continuous folds in the same glass field.
    float response=uAgentVoice*uAgentIntensity;
    float width=.067+.028*response;
    vec3 microphone=agentCapsule(p,vec2(0.,.015),vec2(0.,.255),1./(width*width));
    vec2 q=p-vec2(0.,.08);
    float radius=sqrt(dot(q,q)+.004);
    vec3 cradle=agentRidge(radius-(.225+.028*response),q/radius,220.);
    float open=1./(1.+exp(clamp(55.*(p.y-.12),-40.,40.)));
    vec2 openSlope=vec2(0.,-55.*open*(1.-open));
    cradle=vec3(cradle.x*open,cradle.yz*open+cradle.x*openSlope);
    microphone=agentUnion(microphone,cradle);
    microphone=agentUnion(microphone,agentCapsule(p,vec2(0.,-.15),vec2(0.,-.31),280.));
    microphone=agentUnion(microphone,agentCapsule(p,vec2(-.13,-.31),vec2(.13,-.31),280.));
    folds+=uAgentModesA.y*agentMark(microphone);
  }
  if(uAgentModesA.z>0.) {
    float r2=dot(p,p),radius=sqrt(r2+.004);
    vec3 thinking=vec3(0.);
    if(uAgentThinkingModes.x>0.) {
      // The original two-arm spiral. Radial spacing breathes slowly while
      // the Cartesian form keeps its center and normals smooth.
      float winding=11.+.7*sin(.3*uAgentClock);
      float phase=winding*radius;
      vec2 phaseSlope=winding*p/radius;
      vec2 sine=agentWave(phase),cosine=agentWave(phase+1.57079632679);
      float a=p.x*p.x-p.y*p.y,b=2.*p.x*p.y;
      float numerator=a*sine.x+b*cosine.x;
      vec2 numeratorSlope=2.*vec2(p.x,-p.y)*sine.x
        +2.*vec2(p.y,p.x)*cosine.x+(a*sine.y+b*cosine.y)*phaseSlope;
      float denominator=r2+.025;
      float spiral=numerator/denominator;
      vec2 spiralSlope=(numeratorSlope-2.*p*spiral)/denominator;
      thinking+=uAgentThinkingModes.x*.68*vec3(spiral,spiralSlope);
    }
    if(uAgentThinkingModes.y>0.) {
      // The former Listening surface: broad concentric waves pass through
      // the glass, with a smooth radial center and a slower Thinking pace.
      vec2 wave=agentWave(17.*radius-.55*uAgentClock);
      thinking+=uAgentThinkingModes.y*.62*vec3(wave.x,wave.y*17.*p/radius);
    }
    if(uAgentThinkingModes.z>0.) {
      // The former Searching surface: curved scan folds flow horizontally.
      // A fixed axis preserves the frontal orientation of the circle.
      vec2 wave=agentWave(15.*p.x+2.*p.y*p.y-.55*uAgentClock);
      thinking+=uAgentThinkingModes.z*.62*vec3(wave.x,wave.y*vec2(15.,4.*p.y));
    }
    folds+=uAgentModesA.z*thinking;
  }
  if(uAgentModesA.w>0.) {
    vec3 searching=vec3(0.);
    if(uAgentSearchingModes.x>0.) {
      orbital=uAgentModesA.w*uAgentSearchingModes.x*
        agentOrbitSearchLens(unwarped,agentLensOrbitCenter(),amount);
    }
    if(uAgentSearchingModes.y>0.)
      searching+=uAgentSearchingModes.y*agentSearchLens(p,agentSmallSearchCenter(),.58);
    folds+=uAgentModesA.w*searching;
  }
  if(uAgentModesB.y>0.) {
    // State marks keep their relief independent of voice Responsiveness.
    // Success: a rounded check, sculpted from two joined glass folds.
    float width=.065+.004*sin(.7*uAgentClock);
    float sharpness=1./(width*width);
    vec3 shortLeg=agentCapsule(p,vec2(-.285,-.015),vec2(-.085,-.205),sharpness);
    vec3 longLeg=agentCapsule(p,vec2(-.085,-.205),vec2(.30,.25),sharpness);
    folds+=uAgentModesB.y*agentMark(agentUnion(shortLeg,longLeg));
  }
  if(uAgentModesB.z>0.) {
    // Error holds a stationary cross after the normal state transition.
    vec3 a=agentCapsule(p,vec2(-.255,-.255),vec2(.255,.255),250.);
    vec3 b=agentCapsule(p,vec2(-.255,.255),vec2(.255,-.255),250.);
    folds+=uAgentModesB.z*agentMark(agentUnion(a,b));
  }
  return vec3(folds.x+orbital.x,scale*(vec2(dot(folds.yz,dx),dot(folds.yz,dy))+orbital.yz));
}
vec3 reliefSample(vec2 position,float time) {
  float weight=agentOrganicWeight();
  if(weight>=1.) return agentOrganicSample(position,time);
  vec3 organic=vec3(0.);
  if(weight>0.) organic=weight*agentOrganicSample(position,time);
  return organic+agentFolds(position);
}
`,qy=af.replace("uniform vec2 uSpan;",`uniform vec2 uSpan;
`+l3).replace("float warpTime() { return uWarpElapsed * canvasPace(); }","float warpTime() { return (uWarpElapsed+uAgentWarpOffset)*canvasPace(); }").replace("float glassHeight(float field) {","float nativeGlassHeight(float field) {").replace("vec2 glassPosition(vec2 surface) {","vec2 nativeGlassPosition(vec2 surface) {").replace("vec3 reliefSample(vec2 position, float time) {",u3+`
vec3 nativeReliefSample(vec2 position, float time) {`).replace("float reliefField(vec2 position, float time) {",c3+`
float reliefField(vec2 position, float time) {`).replace("vec2 heightGradient(vec3 sampleValue) {","vec2 nativeHeightGradient(vec3 sampleValue) {").replace("float heightAt(vec2 surface) {",`vec2 heightGradient(vec3 sampleValue) {
      return nativeHeightGradient(sampleValue)*agentSpeechReliefScale();
    }
    float heightAt(vec2 surface) {`).replace("vec3 glassBackdrop(vec2 surface, float time) {",s3+`
vec4 agentBackdropSample(vec2 surface, float time) {`).replace("tint = mix(tint, uTintC, .45 * smoothstep(-.7, .8, wash));",`float whiteTint=mix(agentWhiteAmount(uTintA),agentWhiteAmount(uTintB),smoothstep(-.65,.65,pool));
    float accent=.45*smoothstep(-.7,.8,wash)*(1.-uAgentPreserveWhites*whiteTint);
    tint=mix(tint,uTintC,accent);
    whiteTint=mix(whiteTint,agentWhiteAmount(uTintC),accent);`).replace("return mix(uBase, tint, smoothstep(-.75, .15, pool - .4 * uDistribution));",`float blend=smoothstep(-.75,.15,pool-.4*uDistribution);
    return vec4(mix(uBase,tint,blend),uAgentPreserveWhites*mix(agentWhiteAmount(uBase),whiteTint,blend));`).replace("environment += vec3(1., .99, .97) * key","environment += mix(vec3(1., .99, .97),vec3(1.),uAgentPreserveWhites) * key").replace("vec3 transmission = glassBackdrop(surface + displacement, flowTime());",`vec4 backdrop=agentBackdropSample(surface+displacement,flowTime());
    vec3 transmission=backdrop.rgb,whiteAmount=vec3(backdrop.a);`).replace("vec3 red = glassBackdrop(surface + displacement * (1. + spread), flowTime());",`vec4 redSample=agentBackdropSample(surface+displacement*(1.+spread),flowTime());
    vec3 red=redSample.rgb;`).replace("vec3 blue = glassBackdrop(surface + displacement * (1. - spread), flowTime());",`vec4 blueSample=agentBackdropSample(surface+displacement*(1.-spread),flowTime());
    vec3 blue=blueSample.rgb;
    whiteAmount=vec3(redSample.a,whiteAmount.g,blueSample.a);`).replace("transmission *= exp(-height * .7 * (vec3(1.) - uTintA));","transmission *= mix(exp(-height*.7*(vec3(1.)-uTintA)),vec3(1.),whiteAmount);").replace("vec3 reflection = glassEnvironment(reflect(incident, normal), normalVariation);",`float whiteReflection=dot(whiteAmount,vec3(1./3.));
    vec3 reflection=glassEnvironment(reflect(incident,normal),normalVariation);
    reflection=mix(reflection,vec3(max(reflection.r,max(reflection.g,reflection.b))),whiteReflection);`).replace("color *= .88 + .12 * max(0., sideLight);","color *= mix(vec3(.88+.12*max(0.,sideLight)),vec3(1.),whiteAmount);"),Xy=["uAgentModesA","uAgentModesB","uAgentThinkingModes","uAgentSearchingModes","uAgentClock","uAgentLensCurve","uAgentLensOffset","uAgentLensPosition","uAgentLensCustomPhase","uAgentVoice","uAgentIntensity","uAgentPreserveWhites","uAgentWarpOffset","uAgentWrinkleTime","uAgentSpeech"];function Li(e){if(e===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function Jy(e,t){e.prototype=Object.create(t.prototype),e.prototype.constructor=e,e.__proto__=t}var aa={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Is={duration:.5,overwrite:!1,delay:0},s0,Mn,Nt,Ua=1e8,Ct=1/Ua,Jm=Math.PI*2,f3=Jm/4,d3=0,$y=Math.sqrt,h3=Math.cos,m3=Math.sin,mn=function(t){return typeof t=="string"},Qt=function(t){return typeof t=="function"},ki=function(t){return typeof t=="number"},bf=function(t){return typeof t>"u"},ii=function(t){return typeof t=="object"},na=function(t){return t!==!1},u0=function(){return typeof window<"u"},sf=function(t){return Qt(t)||mn(t)},ex=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},On=Array.isArray,p3=/random\([^)]+\)/g,g3=/,\s*/g,Iy=/(?:-?\.?\d|\.)+/gi,c0=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,$r=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Wm=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,f0=/[+-]=-?[.\d]+/,b3=/[^,'"\[\]\s]+/gi,v3=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Xt,ni,$m,d0,ba={},df={},tx,nx=function(t){return(df=hl(t,ba))&&Fn},vf=function(t,n){return console.warn("Invalid property",t,"set to",n,"Missing plugin? gsap.registerPlugin()")},Ws=function(t,n){return!n&&console.warn(t)},ax=function(t,n){return t&&(ba[t]=n)&&df&&(df[t]=n)||ba},Ys=function(){return 0},y3={suppressEvents:!0,isStart:!0,kill:!1},uf={suppressEvents:!0,kill:!1},x3={suppressEvents:!0},h0={},pr=[],e0={},ix,ea={},Ym={},Wy=30,cf=[],m0="",p0=function(t){var n=t[0],a,i;if(ii(n)||Qt(n)||(t=[t]),!(a=(n._gsap||{}).harness)){for(i=cf.length;i--&&!cf[i].targetTest(n););a=cf[i]}for(i=t.length;i--;)t[i]&&(t[i]._gsap||(t[i]._gsap=new y0(t[i],a)))||t.splice(i,1);return t},gr=function(t){return t._gsap||p0(Na(t))[0]._gsap},g0=function(t,n,a){return(a=t[n])&&Qt(a)?t[n]():bf(a)&&t.getAttribute&&t.getAttribute(n)||a},Nn=function(t,n){return(t=t.split(",")).forEach(n)||t},Zt=function(t){return Math.round(t*1e5)/1e5||0},qt=function(t){return Math.round(t*1e7)/1e7||0},eo=function(t,n){var a=n.charAt(0),i=parseFloat(n.substr(2));return t=parseFloat(t),a==="+"?t+i:a==="-"?t-i:a==="*"?t*i:t/i},S3=function(t,n){for(var a=n.length,i=0;t.indexOf(n[i])<0&&++i<a;);return i<a},hf=function(){var t=pr.length,n=pr.slice(0),a,i;for(e0={},pr.length=0,a=0;a<t;a++)i=n[a],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},b0=function(t){return!!(t._initted||t._startAt||t.add)},rx=function(t,n,a,i){pr.length&&!Mn&&hf(),t.render(n,a,i||!!(Mn&&n<0&&b0(t))),pr.length&&!Mn&&hf()},ox=function(t){var n=parseFloat(t);return(n||n===0)&&(t+"").match(b3).length<2?n:mn(t)?t.trim():t},lx=function(t){return t},va=function(t,n){for(var a in n)a in t||(t[a]=n[a]);return t},w3=function(t){return function(n,a){for(var i in a)i in n||i==="duration"&&t||i==="ease"||(n[i]=a[i])}},hl=function(t,n){for(var a in n)t[a]=n[a];return t},Yy=function e(t,n){for(var a in n)a!=="__proto__"&&a!=="constructor"&&a!=="prototype"&&(t[a]=ii(n[a])?e(t[a]||(t[a]={}),n[a]):n[a]);return t},mf=function(t,n){var a={},i;for(i in t)i in n||(a[i]=t[i]);return a},Hs=function(t){var n=t.parent||Xt,a=t.keyframes?w3(On(t.keyframes)):va;if(na(t.inherit))for(;n;)a(t,n.vars.defaults),n=n.parent||n._dp;return t},T3=function(t,n){for(var a=t.length,i=a===n.length;i&&a--&&t[a]===n[a];);return a<0},sx=function(t,n,a,i,r){a===void 0&&(a="_first"),i===void 0&&(i="_last");var o=t[i],l;if(r)for(l=n[r];o&&o[r]>l;)o=o._prev;return o?(n._next=o._next,o._next=n):(n._next=t[a],t[a]=n),n._next?n._next._prev=n:t[i]=n,n._prev=o,n.parent=n._dp=t,n},yf=function(t,n,a,i){a===void 0&&(a="_first"),i===void 0&&(i="_last");var r=n._prev,o=n._next;r?r._next=o:t[a]===n&&(t[a]=o),o?o._prev=r:t[i]===n&&(t[i]=r),n._next=n._prev=n.parent=null},br=function(t,n){t.parent&&(!n||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},Qr=function(t,n){if(t&&(!n||n._end>t._dur||n._start<0))for(var a=t;a;)a._dirty=1,a=a.parent;return t},E3=function(t){for(var n=t.parent;n&&n.parent;)n._dirty=1,n.totalDuration(),n=n.parent;return t},t0=function(t,n,a,i){return t._startAt&&(Mn?t._startAt.revert(uf):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(n,!0,i))},M3=function e(t){return!t||t._ts&&e(t.parent)},Vy=function(t){return t._repeat?ml(t._tTime,t=t.duration()+t._rDelay)*t:0},ml=function(t,n){var a=Math.floor(t=qt(t/n));return t&&a===t?a-1:a},pf=function(t,n){return(t-n._start)*n._ts+(n._ts>=0?0:n._dirty?n.totalDuration():n._tDur)},xf=function(t){return t._end=qt(t._start+(t._tDur/Math.abs(t._ts||t._rts||Ct)||0))},Sf=function(t,n){var a=t._dp;return a&&a.smoothChildTiming&&t._ts&&(t._start=qt(a._time-(t._ts>0?n/t._ts:((t._dirty?t.totalDuration():t._tDur)-n)/-t._ts)),xf(t),a._dirty||Qr(a,t)),t},ux=function(t,n){var a;if((n._time||!n._dur&&n._initted||n._start<t._time&&(n._dur||!n.add))&&(a=pf(t.rawTime(),n),(!n._dur||Ks(0,n.totalDuration(),a)-n._tTime>Ct)&&n.render(a,!0)),Qr(t,n)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(a=t;a._dp;)a.rawTime()>=0&&a.totalTime(a._tTime),a=a._dp;t._zTime=-Ct}},ai=function(t,n,a,i){return n.parent&&br(n),n._start=qt((ki(a)?a:a||t!==Xt?Ga(t,a,n):t._time)+n._delay),n._end=qt(n._start+(n.totalDuration()/Math.abs(n.timeScale())||0)),sx(t,n,"_first","_last",t._sort?"_start":0),n0(n)||(t._recent=n),i||ux(t,n),t._ts<0&&Sf(t,t._tTime),t},cx=function(t,n){return(ba.ScrollTrigger||vf("scrollTrigger",n))&&ba.ScrollTrigger.create(n,t)},fx=function(t,n,a,i,r){if(w0(t,n,r),!t._initted)return 1;if(!a&&t._pt&&!Mn&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&ix!==ta.frame)return pr.push(t),t._lazy=[r,i],1},A3=function e(t){var n=t.parent;return n&&n._ts&&n._initted&&!n._lock&&(n.rawTime()<0||e(n))},n0=function(t){var n=t.data;return n==="isFromStart"||n==="isStart"},_3=function(t,n,a,i){var r=t.ratio,o=n<0||!n&&(!t._start&&A3(t)&&!(!t._initted&&n0(t))||(t._ts<0||t._dp._ts<0)&&!n0(t))?0:1,l=t._rDelay,s=0,c,u,d;if(l&&t._repeat&&(s=Ks(0,t._tDur,n),u=ml(s,l),t._yoyo&&u&1&&(o=1-o),u!==ml(t._tTime,l)&&(r=1-o,t.vars.repeatRefresh&&t._initted&&t.invalidate())),o!==r||Mn||i||t._zTime===Ct||!n&&t._zTime){if(!t._initted&&fx(t,n,i,a,s))return;for(d=t._zTime,t._zTime=n||(a?Ct:0),a||(a=n&&!d),t.ratio=o,t._from&&(o=1-o),t._time=0,t._tTime=s,c=t._pt;c;)c.r(o,c.d),c=c._next;n<0&&t0(t,n,a,!0),t._onUpdate&&!a&&ga(t,"onUpdate"),s&&t._repeat&&!a&&t.parent&&ga(t,"onRepeat"),(n>=t._tDur||n<0)&&t.ratio===o&&(o&&br(t,1),!a&&!Mn&&(ga(t,o?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=n)},R3=function(t,n,a){var i;if(a>n)for(i=t._first;i&&i._start<=a;){if(i.data==="isPause"&&i._start>n)return i;i=i._next}else for(i=t._last;i&&i._start>=a;){if(i.data==="isPause"&&i._start<n)return i;i=i._prev}},pl=function(t,n,a,i){var r=t._repeat,o=qt(n)||0,l=t._tTime/t._tDur;return l&&!i&&(t._time*=o/t._dur),t._dur=o,t._tDur=r?r<0?1e10:qt(o*(r+1)+t._rDelay*r):o,l>0&&!i&&Sf(t,t._tTime=t._tDur*l),t.parent&&xf(t),a||Qr(t.parent,t),t},jy=function(t){return t instanceof zn?Qr(t):pl(t,t._dur)},C3={_start:0,endTime:Ys,totalDuration:Ys},Ga=function e(t,n,a){var i=t.labels,r=t._recent||C3,o=t.duration()>=Ua?r.endTime(!1):t._dur,l,s,c;return mn(n)&&(isNaN(n)||n in i)?(s=n.charAt(0),c=n.substr(-1)==="%",l=n.indexOf("="),s==="<"||s===">"?(l>=0&&(n=n.replace(/=/,"")),(s==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(n.substr(1))||0)*(c?(l<0?r:a).totalDuration()/100:1)):l<0?(n in i||(i[n]=o),i[n]):(s=parseFloat(n.charAt(l-1)+n.substr(l+1)),c&&a&&(s=s/100*(On(a)?a[0]:a).totalDuration()),l>1?e(t,n.substr(0,l-1),a)+s:o+s)):n==null?o:+n},qs=function(t,n,a){var i=ki(n[1]),r=(i?2:1)+(t<2?0:1),o=n[r],l,s;if(i&&(o.duration=n[1]),o.parent=a,t){for(l=o,s=a;s&&!("immediateRender"in l);)l=s.vars.defaults||{},s=na(s.vars.inherit)&&s.parent;o.immediateRender=na(l.immediateRender),t<2?o.runBackwards=1:o.startAt=n[r-1]}return new nn(n[0],o,n[r+1])},vr=function(t,n){return t||t===0?n(t):n},Ks=function(t,n,a){return a<t?t:a>n?n:a},An=function(t,n){return!mn(t)||!(n=v3.exec(t))?"":n[1]},L3=function(t,n,a){return vr(a,function(i){return Ks(t,n,i)})},a0=[].slice,dx=function(t,n){return t&&ii(t)&&"length"in t&&(!n&&!t.length||t.length-1 in t&&ii(t[0]))&&!t.nodeType&&t!==ni},D3=function(t,n,a){return a===void 0&&(a=[]),t.forEach(function(i){var r;return mn(i)&&!n||dx(i,1)?(r=a).push.apply(r,Na(i)):a.push(i)})||a},Na=function(t,n,a){return Nt&&!n&&Nt.selector?Nt.selector(t):mn(t)&&!a&&($m||!gl())?a0.call((n||d0).querySelectorAll(t),0):On(t)?D3(t,a):dx(t)?a0.call(t,0):t?[t]:[]},i0=function(t){return t=Na(t)[0]||Ws("Invalid scope")||{},function(n){var a=t.current||t.nativeElement||t;return Na(n,a.querySelectorAll?a:a===t?Ws("Invalid scope")||d0.createElement("div"):t)}},hx=function(t){return t.sort(function(){return .5-Math.random()})},mx=function(t){if(Qt(t))return t;var n=ii(t)?t:{each:t},a=Zr(n.ease),i=n.from||0,r=parseFloat(n.base)||0,o={},l=i>0&&i<1,s=isNaN(i)||l,c=n.axis,u=i,d=i;return mn(i)?u=d={center:.5,edges:.5,end:1}[i]||0:!l&&s&&(u=i[0],d=i[1]),function(f,h,g){var p=(g||n).length,y=o[p],m,b,v,S,x,T,w,E,M;if(!y){if(M=n.grid==="auto"?0:(n.grid||[1,Ua])[1],!M){for(w=-Ua;w<(w=g[M++].getBoundingClientRect().left)&&M<p;);M<p&&M--}for(y=o[p]=[],m=s?Math.min(M,p)*u-.5:i%M,b=M===Ua?0:s?p*d/M-.5:i/M|0,w=0,E=Ua,T=0;T<p;T++)v=T%M-m,S=b-(T/M|0),y[T]=x=c?Math.abs(c==="y"?S:v):$y(v*v+S*S),x>w&&(w=x),x<E&&(E=x);i==="random"&&hx(y),y.max=w-E,y.min=E,y.v=p=(parseFloat(n.amount)||parseFloat(n.each)*(M>p?p-1:c?c==="y"?p/M:M:Math.max(M,p/M))||0)*(i==="edges"?-1:1),y.b=p<0?r-p:r,y.u=An(n.amount||n.each)||0,a=a&&p<0?I3(a):a}return p=(y[f]-y.min)/y.max||0,qt(y.b+(a?a(p):p)*y.v)+y.u}},r0=function(t){var n=Math.pow(10,((t+"").split(".")[1]||"").length);return function(a){var i=qt(Math.round(parseFloat(a)/t)*t*n);return(i-i%1)/n+(ki(a)?0:An(a))}},px=function(t,n){var a=On(t),i,r;return!a&&ii(t)&&(i=a=t.radius||Ua,t.values?(t=Na(t.values),(r=!ki(t[0]))&&(i*=i)):t=r0(t.increment)),vr(n,a?Qt(t)?function(o){return r=t(o),Math.abs(r-o)<=i?r:o}:function(o){for(var l=parseFloat(r?o.x:o),s=parseFloat(r?o.y:0),c=Ua,u=0,d=t.length,f,h;d--;)r?(f=t[d].x-l,h=t[d].y-s,f=f*f+h*h):f=Math.abs(t[d]-l),f<c&&(c=f,u=d);return u=!i||c<=i?t[u]:o,r||u===o||ki(o)?u:u+An(o)}:r0(t))},gx=function(t,n,a,i){return vr(On(t)?!n:a===!0?!!(a=0):!i,function(){return On(t)?t[~~(Math.random()*t.length)]:(a=a||1e-5)&&(i=a<1?Math.pow(10,(a+"").length-2):1)&&Math.floor(Math.round((t-a/2+Math.random()*(n-t+a*.99))/a)*a*i)/i})},k3=function(){for(var t=arguments.length,n=new Array(t),a=0;a<t;a++)n[a]=arguments[a];return function(i){return n.reduce(function(r,o){return o(r)},i)}},z3=function(t,n){return function(a){return t(parseFloat(a))+(n||An(a))}},O3=function(t,n,a){return vx(t,n,0,1,a)},bx=function(t,n,a){return vr(a,function(i){return t[~~n(i)]})},F3=function e(t,n,a){var i=n-t;return On(t)?bx(t,e(0,t.length),n):vr(a,function(r){return(i+(r-t)%i)%i+t})},B3=function e(t,n,a){var i=n-t,r=i*2;return On(t)?bx(t,e(0,t.length-1),n):vr(a,function(o){return o=(r+(o-t)%r)%r||0,t+(o>i?r-o:o)})},bl=function(t){return t.replace(p3,function(n){var a=n.indexOf("[")+1,i=n.substring(a||7,a?n.indexOf("]"):n.length-1).split(g3);return gx(a?i:+i[0],a?0:+i[1],+i[2]||1e-5)})},vx=function(t,n,a,i,r){var o=n-t,l=i-a;return vr(r,function(s){return a+((s-t)/o*l||0)})},P3=function e(t,n,a,i){var r=isNaN(t+n)?0:function(h){return(1-h)*t+h*n};if(!r){var o=mn(t),l={},s,c,u,d,f;if(a===!0&&(i=1)&&(a=null),o)t={p:t},n={p:n};else if(On(t)&&!On(n)){for(u=[],d=t.length,f=d-2,c=1;c<d;c++)u.push(e(t[c-1],t[c]));d--,r=function(g){g*=d;var p=Math.min(f,~~g);return u[p](g-p)},a=n}else i||(t=hl(On(t)?[]:{},t));if(!u){for(s in n)x0.call(l,t,s,"get",n[s]);r=function(g){return M0(g,l)||(o?t.p:t)}}}return vr(a,r)},Ky=function(t,n,a){var i=t.labels,r=Ua,o,l,s;for(o in i)l=i[o]-n,l<0==!!a&&l&&r>(l=Math.abs(l))&&(s=o,r=l);return s},ga=function(t,n,a){var i=t.vars,r=i[n],o=Nt,l=t._ctx,s,c,u;if(r)return s=i[n+"Params"],c=i.callbackScope||t,a&&pr.length&&hf(),l&&(Nt=l),u=s?r.apply(c,s):r.call(c),Nt=o,u},Us=function(t){return br(t),t.scrollTrigger&&t.scrollTrigger.kill(!!Mn),t.progress()<1&&ga(t,"onInterrupt"),t},dl,yx=[],xx=function(t){if(t)if(t=!t.name&&t.default||t,u0()||t.headless){var n=t.name,a=Qt(t),i=n&&!a&&t.init?function(){this._props=[]}:t,r={init:Ys,render:M0,add:x0,kill:e5,modifier:$3,rawVars:0},o={targetTest:0,get:0,getSetter:wf,aliases:{},register:0};if(gl(),t!==i){if(ea[n])return;va(i,va(mf(t,r),o)),hl(i.prototype,hl(r,mf(t,o))),ea[i.prop=n]=i,t.targetTest&&(cf.push(i),h0[n]=1),n=(n==="css"?"CSS":n.charAt(0).toUpperCase()+n.substr(1))+"Plugin"}ax(n,i),t.register&&t.register(Fn,i,Hn)}else yx.push(t)},Rt=255,Ns={aqua:[0,Rt,Rt],lime:[0,Rt,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Rt],navy:[0,0,128],white:[Rt,Rt,Rt],olive:[128,128,0],yellow:[Rt,Rt,0],orange:[Rt,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Rt,0,0],pink:[Rt,192,203],cyan:[0,Rt,Rt],transparent:[Rt,Rt,Rt,0]},Vm=function(t,n,a){return t+=t<0?1:t>1?-1:0,(t*6<1?n+(a-n)*t*6:t<.5?a:t*3<2?n+(a-n)*(2/3-t)*6:n)*Rt+.5|0},Sx=function(t,n,a){var i=t?ki(t)?[t>>16,t>>8&Rt,t&Rt]:0:Ns.black,r,o,l,s,c,u,d,f,h,g;if(!i){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),Ns[t])i=Ns[t];else if(t.charAt(0)==="#"){if(t.length<6&&(r=t.charAt(1),o=t.charAt(2),l=t.charAt(3),t="#"+r+r+o+o+l+l+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return i=parseInt(t.substr(1,6),16),[i>>16,i>>8&Rt,i&Rt,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),i=[t>>16,t>>8&Rt,t&Rt]}else if(t.substr(0,3)==="hsl"){if(i=g=t.match(Iy),!n)s=+i[0]%360/360,c=+i[1]/100,u=+i[2]/100,o=u<=.5?u*(c+1):u+c-u*c,r=u*2-o,i.length>3&&(i[3]*=1),i[0]=Vm(s+1/3,r,o),i[1]=Vm(s,r,o),i[2]=Vm(s-1/3,r,o);else if(~t.indexOf("="))return i=t.match(c0),a&&i.length<4&&(i[3]=1),i}else i=t.match(Iy)||Ns.transparent;i=i.map(Number)}return n&&!g&&(r=i[0]/Rt,o=i[1]/Rt,l=i[2]/Rt,d=Math.max(r,o,l),f=Math.min(r,o,l),u=(d+f)/2,d===f?s=c=0:(h=d-f,c=u>.5?h/(2-d-f):h/(d+f),s=d===r?(o-l)/h+(o<l?6:0):d===o?(l-r)/h+2:(r-o)/h+4,s*=60),i[0]=~~(s+.5),i[1]=~~(c*100+.5),i[2]=~~(u*100+.5)),a&&i.length<4&&(i[3]=1),i},wx=function(t){var n=[],a=[],i=-1;return t.split(Di).forEach(function(r){var o=r.match($r)||[];n.push.apply(n,o),a.push(i+=o.length+1)}),n.c=a,n},Qy=function(t,n,a){var i="",r=(t+i).match(Di),o=n?"hsla(":"rgba(",l=0,s,c,u,d;if(!r)return t;if(r=r.map(function(f){return(f=Sx(f,n,1))&&o+(n?f[0]+","+f[1]+"%,"+f[2]+"%,"+f[3]:f.join(","))+")"}),a&&(u=wx(t),s=a.c,s.join(i)!==u.c.join(i)))for(c=t.replace(Di,"1").split($r),d=c.length-1;l<d;l++)i+=c[l]+(~s.indexOf(l)?r.shift()||o+"0,0,0,0)":(u.length?u:r.length?r:a).shift());if(!c)for(c=t.split(Di),d=c.length-1;l<d;l++)i+=c[l]+r[l];return i+c[d]},Di=(function(){var e="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in Ns)e+="|"+t+"\\b";return new RegExp(e+")","gi")})(),G3=/hsl[a]?\(/,v0=function(t){var n=t.join(" "),a;if(Di.lastIndex=0,Di.test(n))return a=G3.test(n),t[1]=Qy(t[1],a),t[0]=Qy(t[0],a,wx(t[1])),!0},Vs,ta=(function(){var e=Date.now,t=500,n=33,a=e(),i=a,r=1e3/240,o=r,l=[],s,c,u,d,f,h,g=function p(y){var m=e()-i,b=y===!0,v,S,x,T;if((m>t||m<0)&&(a+=m-n),i+=m,x=i-a,v=x-o,(v>0||b)&&(T=++d.frame,f=x-d.time*1e3,d.time=x=x/1e3,o+=v+(v>=r?4:r-v),S=1),b||(s=c(p)),S)for(h=0;h<l.length;h++)l[h](x,f,T,y)};return d={time:0,frame:0,tick:function(){g(!0)},deltaRatio:function(y){return f/(1e3/(y||60))},wake:function(){tx&&(!$m&&u0()&&(ni=$m=window,d0=ni.document||{},ba.gsap=Fn,(ni.gsapVersions||(ni.gsapVersions=[])).push(Fn.version),nx(df||ni.GreenSockGlobals||!ni.gsap&&ni||{}),yx.forEach(xx)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,s&&d.sleep(),c=u||function(y){return setTimeout(y,o-d.time*1e3+1|0)},Vs=1,g(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(s),Vs=0,c=Ys},lagSmoothing:function(y,m){t=y||1/0,n=Math.min(m||33,t)},fps:function(y){r=1e3/(y||240),o=d.time*1e3+r},add:function(y,m,b){var v=m?function(S,x,T,w){y(S,x,T,w),d.remove(v)}:y;return d.remove(y),l[b?"unshift":"push"](v),gl(),v},remove:function(y,m){~(m=l.indexOf(y))&&l.splice(m,1)&&h>=m&&h--},_listeners:l},d})(),gl=function(){return!Vs&&ta.wake()},dt={},U3=/^[\d.\-M][\d.\-,\s]/,N3=/["']/g,H3=function(t){for(var n={},a=t.substr(1,t.length-3).split(":"),i=a[0],r=1,o=a.length,l,s,c;r<o;r++)s=a[r],l=r!==o-1?s.lastIndexOf(","):s.length,c=s.substr(0,l),n[i]=isNaN(c)?c.replace(N3,"").trim():+c,i=s.substr(l+1).trim();return n},q3=function(t){var n=t.indexOf("(")+1,a=t.indexOf(")"),i=t.indexOf("(",n);return t.substring(n,~i&&i<a?t.indexOf(")",a+1):a)},X3=function(t){var n=(t+"").split("("),a=dt[n[0]];return a&&n.length>1&&a.config?a.config.apply(null,~t.indexOf("{")?[H3(n[1])]:q3(t).split(",").map(ox)):dt._CE&&U3.test(t)?dt._CE("",t):a},I3=function(t){return function(n){return 1-t(1-n)}},Zr=function(t,n){return t&&(Qt(t)?t:dt[t]||X3(t))||n},to=function(t,n,a,i){a===void 0&&(a=function(s){return 1-n(1-s)}),i===void 0&&(i=function(s){return s<.5?n(s*2)/2:1-n((1-s)*2)/2});var r={easeIn:n,easeOut:a,easeInOut:i},o;return Nn(t,function(l){dt[l]=ba[l]=r,dt[o=l.toLowerCase()]=a;for(var s in r)dt[o+(s==="easeIn"?".in":s==="easeOut"?".out":".inOut")]=dt[l+"."+s]=r[s]}),r},Tx=function(t){return function(n){return n<.5?(1-t(1-n*2))/2:.5+t((n-.5)*2)/2}},jm=function e(t,n,a){var i=n>=1?n:1,r=(a||(t?.3:.45))/(n<1?n:1),o=r/Jm*(Math.asin(1/i)||0),l=function(u){return u===1?1:i*Math.pow(2,-10*u)*m3((u-o)*r)+1},s=t==="out"?l:t==="in"?function(c){return 1-l(1-c)}:Tx(l);return r=Jm/r,s.config=function(c,u){return e(t,c,u)},s},Km=function e(t,n){n===void 0&&(n=1.70158);var a=function(o){return o?--o*o*((n+1)*o+n)+1:0},i=t==="out"?a:t==="in"?function(r){return 1-a(1-r)}:Tx(a);return i.config=function(r){return e(t,r)},i};Nn("Linear,Quad,Cubic,Quart,Quint,Strong",function(e,t){var n=t<5?t+1:t;to(e+",Power"+(n-1),t?function(a){return Math.pow(a,n)}:function(a){return a},function(a){return 1-Math.pow(1-a,n)},function(a){return a<.5?Math.pow(a*2,n)/2:1-Math.pow((1-a)*2,n)/2})});dt.Linear.easeNone=dt.none=dt.Linear.easeIn;to("Elastic",jm("in"),jm("out"),jm());(function(e,t){var n=1/t,a=2*n,i=2.5*n,r=function(l){return l<n?e*l*l:l<a?e*Math.pow(l-1.5/t,2)+.75:l<i?e*(l-=2.25/t)*l+.9375:e*Math.pow(l-2.625/t,2)+.984375};to("Bounce",function(o){return 1-r(1-o)},r)})(7.5625,2.75);to("Expo",function(e){return Math.pow(2,10*(e-1))*e+e*e*e*e*e*e*(1-e)});to("Circ",function(e){return-($y(1-e*e)-1)});to("Sine",function(e){return e===1?1:-h3(e*f3)+1});to("Back",Km("in"),Km("out"),Km());dt.SteppedEase=dt.steps=ba.SteppedEase={config:function(t,n){t===void 0&&(t=1);var a=1/t,i=t+(n?0:1),r=n?1:0,o=1-Ct;return function(l){return((i*Ks(0,o,l)|0)+r)*a}}};Is.ease=dt["quad.out"];Nn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(e){return m0+=e+","+e+"Params,"});var y0=function(t,n){this.id=d3++,t._gsap=this,this.target=t,this.harness=n,this.get=n?n.get:g0,this.set=n?n.getSetter:wf},js=(function(){function e(n){this.vars=n,this._delay=+n.delay||0,(this._repeat=n.repeat===1/0?-2:n.repeat||0)&&(this._rDelay=n.repeatDelay||0,this._yoyo=!!n.yoyo||!!n.yoyoEase),this._ts=1,pl(this,+n.duration,1,1),this.data=n.data,Nt&&(this._ctx=Nt,Nt.data.push(this)),Vs||ta.wake()}var t=e.prototype;return t.delay=function(a){return a||a===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+a-this._delay),this._delay=a,this):this._delay},t.duration=function(a){return arguments.length?this.totalDuration(this._repeat>0?a+(a+this._rDelay)*this._repeat:a):this.totalDuration()&&this._dur},t.totalDuration=function(a){return arguments.length?(this._dirty=0,pl(this,this._repeat<0?a:(a-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(a,i){if(gl(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(Sf(this,a),!r._dp||r.parent||ux(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&a<this._tDur||this._ts<0&&a>0||!this._tDur&&!a)&&ai(this._dp,this,this._start-this._delay)}return(this._tTime!==a||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===Ct||!this._initted&&this._dur&&a||!a&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=a),rx(this,a,i)),this},t.time=function(a,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),a+Vy(this))%(this._dur+this._rDelay)||(a?this._dur:0),i):this._time},t.totalProgress=function(a,i){return arguments.length?this.totalTime(this.totalDuration()*a,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(a,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-a:a)+Vy(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(a,i){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(a-1)*r,i):this._repeat?ml(this._tTime,r)+1:1},t.timeScale=function(a,i){if(!arguments.length)return this._rts===-Ct?0:this._rts;if(this._rts===a)return this;var r=this.parent&&this._ts?pf(this.parent._time,this):this._tTime;return this._rts=+a||0,this._ts=this._ps||a===-Ct?0:this._rts,this.totalTime(Ks(-Math.abs(this._delay),this.totalDuration(),r),i!==!1),xf(this),E3(this)},t.paused=function(a){return arguments.length?(this._ps!==a&&(this._ps=a,a?(this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0):(gl(),this._ts=this._rts,this.totalTime(this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,this.progress()===1&&Math.abs(this._zTime)!==Ct&&(this._tTime-=Ct)))),this):this._ps},t.startTime=function(a){if(arguments.length){this._start=qt(a);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&ai(i,this,this._start-this._delay),this}return this._start},t.endTime=function(a){return this._start+(na(a)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(a){var i=this.parent||this._dp;return i?a&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?pf(i.rawTime(a),this):this._tTime:this._tTime},t.revert=function(a){a===void 0&&(a=x3);var i=Mn;return Mn=a,b0(this)&&(this.timeline&&this.timeline.revert(a),this.totalTime(-.01,a.suppressEvents)),this.data!=="nested"&&a.kill!==!1&&this.kill(),Mn=i,this},t.globalTime=function(a){for(var i=this,r=arguments.length?a:i.rawTime();i;)r=i._start+r/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(a):r},t.repeat=function(a){return arguments.length?(this._repeat=a===1/0?-2:a,jy(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(a){if(arguments.length){var i=this._time;return this._rDelay=a,jy(this),i?this.time(i):this}return this._rDelay},t.yoyo=function(a){return arguments.length?(this._yoyo=a,this):this._yoyo},t.seek=function(a,i){return this.totalTime(Ga(this,a),na(i))},t.restart=function(a,i){return this.play().totalTime(a?-this._delay:0,na(i)),this._dur||(this._zTime=-Ct),this},t.play=function(a,i){return a!=null&&this.seek(a,i),this.reversed(!1).paused(!1)},t.reverse=function(a,i){return a!=null&&this.seek(a||this.totalDuration(),i),this.reversed(!0).paused(!1)},t.pause=function(a,i){return a!=null&&this.seek(a,i),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(a){return arguments.length?(!!a!==this.reversed()&&this.timeScale(-this._rts||(a?-Ct:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-Ct,this},t.isActive=function(){var a=this.parent||this._dp,i=this._start,r;return!!(!a||this._ts&&this._initted&&a.isActive()&&(r=a.rawTime(!0))>=i&&r<this.endTime(!0)-Ct)},t.eventCallback=function(a,i,r){var o=this.vars;return arguments.length>1?(i?(o[a]=i,r&&(o[a+"Params"]=r),a==="onUpdate"&&(this._onUpdate=i)):delete o[a],this):o[a]},t.then=function(a){var i=this,r=i._prom;return new Promise(function(o){var l=Qt(a)?a:lx,s=function(){var u=i.then;i.then=null,r&&r(),Qt(l)&&(l=l(i))&&(l.then||l===i)&&(i.then=u),o(l),i.then=u};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?s():i._prom=s})},t.kill=function(){Us(this)},e})();va(js.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Ct,_prom:0,_ps:!1,_rts:1});var zn=(function(e){Jy(t,e);function t(a,i){var r;return a===void 0&&(a={}),r=e.call(this,a)||this,r.labels={},r.smoothChildTiming=!!a.smoothChildTiming,r.autoRemoveChildren=!!a.autoRemoveChildren,r._sort=na(a.sortChildren),Xt&&ai(a.parent||Xt,Li(r),i),a.reversed&&r.reverse(),a.paused&&r.paused(!0),a.scrollTrigger&&cx(Li(r),a.scrollTrigger),r}var n=t.prototype;return n.to=function(i,r,o){return qs(0,arguments,this),this},n.from=function(i,r,o){return qs(1,arguments,this),this},n.fromTo=function(i,r,o,l){return qs(2,arguments,this),this},n.set=function(i,r,o){return r.duration=0,r.parent=this,Hs(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new nn(i,r,Ga(this,o),1),this},n.call=function(i,r,o){return ai(this,nn.delayedCall(0,i,r),o)},n.staggerTo=function(i,r,o,l,s,c,u){return o.duration=r,o.stagger=o.stagger||l,o.onComplete=c,o.onCompleteParams=u,o.parent=this,new nn(i,o,Ga(this,s)),this},n.staggerFrom=function(i,r,o,l,s,c,u){return o.runBackwards=1,Hs(o).immediateRender=na(o.immediateRender),this.staggerTo(i,r,o,l,s,c,u)},n.staggerFromTo=function(i,r,o,l,s,c,u,d){return l.startAt=o,Hs(l).immediateRender=na(l.immediateRender),this.staggerTo(i,r,l,s,c,u,d)},n.render=function(i,r,o){var l=this._time,s=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=i<=0?0:qt(i),d=this._zTime<0!=i<0&&(this._initted||!c),f,h,g,p,y,m,b,v,S,x,T,w;if(this!==Xt&&u>s&&i>=0&&(u=s),u!==this._tTime||o||d){if(l!==this._time&&c&&(u+=this._time-l,i+=this._time-l),f=u,S=this._start,v=this._ts,m=!v,d&&(c||(l=this._zTime),(i||!r)&&(this._zTime=i)),this._repeat){if(T=this._yoyo,y=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(y*100+i,r,o);if(f=qt(u%y),u===s?(p=this._repeat,f=c):(x=qt(u/y),p=~~x,p&&p===x&&(f=c,p--),f>c&&(f=c)),x=ml(this._tTime,y),!l&&this._tTime&&x!==p&&this._tTime-x*y-this._dur<=0&&(x=p),T&&p&1&&(f=c-f,w=1),p!==x&&!this._lock){var E=T&&x&1,M=E===(T&&p&1);if(p<x&&(E=!E),l=E?0:u%c?c:u,this._lock=1,this.render(l||(w?0:qt(p*y)),r,!c)._lock=0,this._tTime=u,!r&&this.parent&&ga(this,"onRepeat"),this.vars.repeatRefresh&&!w&&(this.invalidate()._lock=1,x=p),l&&l!==this._time||m!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,s=this._tDur,M&&(this._lock=2,l=E?c:-1e-4,this.render(l,!0),this.vars.repeatRefresh&&!w&&this.invalidate()),this._lock=0,!this._ts&&!m)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(b=R3(this,qt(l),qt(f)),b&&(u-=f-(f=b._start))),this._tTime=u,this._time=f,this._act=!!v,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,l=0),!l&&u&&c&&!r&&!x&&(ga(this,"onStart"),this._tTime!==u))return this;if(f>=l&&i>=0)for(h=this._first;h;){if(g=h._next,(h._act||f>=h._start)&&h._ts&&b!==h){if(h.parent!==this)return this.render(i,r,o);if(h.render(h._ts>0?(f-h._start)*h._ts:(h._dirty?h.totalDuration():h._tDur)+(f-h._start)*h._ts,r,o),f!==this._time||!this._ts&&!m){b=0,g&&(u+=this._zTime=-Ct);break}}h=g}else{h=this._last;for(var A=i<0?i:f;h;){if(g=h._prev,(h._act||A<=h._end)&&h._ts&&b!==h){if(h.parent!==this)return this.render(i,r,o);if(h.render(h._ts>0?(A-h._start)*h._ts:(h._dirty?h.totalDuration():h._tDur)+(A-h._start)*h._ts,r,o||Mn&&b0(h)),f!==this._time||!this._ts&&!m){b=0,g&&(u+=this._zTime=A?-Ct:Ct);break}}h=g}}if(b&&!r&&(this.pause(),b.render(f>=l?0:-Ct)._zTime=f>=l?1:-1,this._ts))return this._start=S,xf(this),this.render(i,r,o);this._onUpdate&&!r&&ga(this,"onUpdate",!0),(u===s&&this._tTime>=this.totalDuration()||!u&&l)&&(S===this._start||Math.abs(v)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(u===s&&this._ts>0||!u&&this._ts<0)&&br(this,1),!r&&!(i<0&&!l)&&(u||l||!s)&&(ga(this,u===s&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<s&&this.timeScale()>0)&&this._prom())))}return this},n.add=function(i,r){var o=this;if(ki(r)||(r=Ga(this,r,i)),!(i instanceof js)){if(On(i))return i.forEach(function(l){return o.add(l,r)}),this;if(mn(i))return this.addLabel(i,r);if(Qt(i))i=nn.delayedCall(0,i);else return this}return this!==i?ai(this,i,r):this},n.getChildren=function(i,r,o,l){i===void 0&&(i=!0),r===void 0&&(r=!0),o===void 0&&(o=!0),l===void 0&&(l=-Ua);for(var s=[],c=this._first;c;)c._start>=l&&(c instanceof nn?r&&s.push(c):(o&&s.push(c),i&&s.push.apply(s,c.getChildren(!0,r,o)))),c=c._next;return s},n.getById=function(i){for(var r=this.getChildren(1,1,1),o=r.length;o--;)if(r[o].vars.id===i)return r[o]},n.remove=function(i){return mn(i)?this.removeLabel(i):Qt(i)?this.killTweensOf(i):(i.parent===this&&yf(this,i),i===this._recent&&(this._recent=this._last),Qr(this))},n.totalTime=function(i,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=qt(ta.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),e.prototype.totalTime.call(this,i,r),this._forcing=0,this):this._tTime},n.addLabel=function(i,r){return this.labels[i]=Ga(this,r),this},n.removeLabel=function(i){return delete this.labels[i],this},n.addPause=function(i,r,o){var l=nn.delayedCall(0,r||Ys,o);return l.data="isPause",this._hasPause=1,ai(this,l,Ga(this,i))},n.removePause=function(i){var r=this._first;for(i=Ga(this,i);r;)r._start===i&&r.data==="isPause"&&br(r),r=r._next},n.killTweensOf=function(i,r,o){for(var l=this.getTweensOf(i,o),s=l.length;s--;)mr!==l[s]&&l[s].kill(i,r);return this},n.getTweensOf=function(i,r){for(var o=[],l=Na(i),s=this._first,c=ki(r),u;s;)s instanceof nn?S3(s._targets,l)&&(c?(!mr||s._initted&&s._ts)&&s.globalTime(0)<=r&&s.globalTime(s.totalDuration())>r:!r||s.isActive())&&o.push(s):(u=s.getTweensOf(l,r)).length&&o.push.apply(o,u),s=s._next;return o},n.tweenTo=function(i,r){r=r||{};var o=this,l=Ga(o,i),s=r,c=s.startAt,u=s.onStart,d=s.onStartParams,f=s.immediateRender,h,g=nn.to(o,va({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:l,overwrite:"auto",duration:r.duration||Math.abs((l-(c&&"time"in c?c.time:o._time))/o.timeScale())||Ct,onStart:function(){if(o.pause(),!h){var y=r.duration||Math.abs((l-(c&&"time"in c?c.time:o._time))/o.timeScale());g._dur!==y&&pl(g,y,0,1).render(g._time,!0,!0),h=1}u&&u.apply(g,d||[])}},r));return f?g.render(0):g},n.tweenFromTo=function(i,r,o){return this.tweenTo(r,va({startAt:{time:Ga(this,i)}},o))},n.recent=function(){return this._recent},n.nextLabel=function(i){return i===void 0&&(i=this._time),Ky(this,Ga(this,i))},n.previousLabel=function(i){return i===void 0&&(i=this._time),Ky(this,Ga(this,i),1)},n.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+Ct)},n.shiftChildren=function(i,r,o){o===void 0&&(o=0);var l=this._first,s=this.labels,c;for(i=qt(i);l;)l._start>=o&&(l._start+=i,l._end+=i),l=l._next;if(r)for(c in s)s[c]>=o&&(s[c]+=i);return Qr(this)},n.invalidate=function(i){var r=this._first;for(this._lock=0;r;)r.invalidate(i),r=r._next;return e.prototype.invalidate.call(this,i)},n.clear=function(i){i===void 0&&(i=!0);for(var r=this._first,o;r;)o=r._next,this.remove(r),r=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),Qr(this)},n.totalDuration=function(i){var r=0,o=this,l=o._last,s=Ua,c,u,d;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(d=o.parent;l;)c=l._prev,l._dirty&&l.totalDuration(),u=l._start,u>s&&o._sort&&l._ts&&!o._lock?(o._lock=1,ai(o,l,u-l._delay,1)._lock=0):s=u,u<0&&l._ts&&(r-=u,(!d&&!o._dp||d&&d.smoothChildTiming)&&(o._start+=qt(u/o._ts),o._time-=u,o._tTime-=u),o.shiftChildren(-u,!1,-1/0),s=0),l._end>r&&l._ts&&(r=l._end),l=c;pl(o,o===Xt&&o._time>r?o._time:r,1,1),o._dirty=0}return o._tDur},t.updateRoot=function(i){if(Xt._ts&&(rx(Xt,pf(i,Xt)),ix=ta.frame),ta.frame>=Wy){Wy+=aa.autoSleep||120;var r=Xt._first;if((!r||!r._ts)&&aa.autoSleep&&ta._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||ta.sleep()}}},t})(js);va(zn.prototype,{_lock:0,_hasPause:0,_forcing:0});var W3=function(t,n,a,i,r,o,l){var s=new Hn(this._pt,t,n,0,1,E0,null,r),c=0,u=0,d,f,h,g,p,y,m,b;for(s.b=a,s.e=i,a+="",i+="",(m=~i.indexOf("random("))&&(i=bl(i)),o&&(b=[a,i],o(b,t,n),a=b[0],i=b[1]),f=a.match(Wm)||[];d=Wm.exec(i);)g=d[0],p=i.substring(c,d.index),h?h=(h+1)%5:p.substr(-5)==="rgba("&&(h=1),g!==f[u++]&&(y=parseFloat(f[u-1])||0,s._pt={_next:s._pt,p:p||u===1?p:",",s:y,c:g.charAt(1)==="="?eo(y,g)-y:parseFloat(g)-y,m:h&&h<4?Math.round:0},c=Wm.lastIndex);return s.c=c<i.length?i.substring(c,i.length):"",s.fp=l,(f0.test(i)||m)&&(s.e=0),this._pt=s,s},x0=function(t,n,a,i,r,o,l,s,c,u){Qt(i)&&(i=i(r||0,t,o));var d=t[n],f=a!=="get"?a:Qt(d)?c?t[n.indexOf("set")||!Qt(t["get"+n.substr(3)])?n:"get"+n.substr(3)](c):t[n]():d,h=Qt(d)?c?Q3:Ax:T0,g;if(mn(i)&&(~i.indexOf("random(")&&(i=bl(i)),i.charAt(1)==="="&&(g=eo(f,i)+(An(f)||0),(g||g===0)&&(i=g))),!u||f!==i||o0)return!isNaN(f*i)&&i!==""?(g=new Hn(this._pt,t,n,+f||0,i-(f||0),typeof d=="boolean"?J3:_x,0,h),c&&(g.fp=c),l&&g.modifier(l,this,t),this._pt=g):(!d&&!(n in t)&&vf(n,i),W3.call(this,t,n,f,i,h,s||aa.stringFilter,c))},Y3=function(t,n,a,i,r){if(Qt(t)&&(t=Xs(t,r,n,a,i)),!ii(t)||t.style&&t.nodeType||On(t)||ex(t))return mn(t)?Xs(t,r,n,a,i):t;var o={},l;for(l in t)o[l]=Xs(t[l],r,n,a,i);return o},S0=function(t,n,a,i,r,o){var l,s,c,u;if(ea[t]&&(l=new ea[t]).init(r,l.rawVars?n[t]:Y3(n[t],i,r,o,a),a,i,o)!==!1&&(a._pt=s=new Hn(a._pt,r,t,0,1,l.render,l,0,l.priority),a!==dl))for(c=a._ptLookup[a._targets.indexOf(r)],u=l._props.length;u--;)c[l._props[u]]=s;return l},mr,o0,w0=function e(t,n,a){var i=t.vars,r=i.ease,o=i.startAt,l=i.immediateRender,s=i.lazy,c=i.onUpdate,u=i.runBackwards,d=i.yoyoEase,f=i.keyframes,h=i.autoRevert,g=t._dur,p=t._startAt,y=t._targets,m=t.parent,b=m&&m.data==="nested"?m.vars.targets:y,v=t._overwrite==="auto"&&!s0,S=t.timeline,x=i.easeReverse||d,T,w,E,M,A,G,C,B,k,F,Y,H,K;if(S&&(!f||!r)&&(r="none"),t._ease=Zr(r,Is.ease),t._rEase=x&&(Zr(x)||t._ease),t._from=!S&&!!i.runBackwards,t._from&&(t.ratio=1),!S||f&&!i.stagger){if(B=y[0]?gr(y[0]).harness:0,H=B&&i[B.prop],T=mf(i,h0),p&&(p._zTime<0&&p.progress(1),n<0&&u&&l&&!h?p.render(-1,!0):p.revert(u&&g?uf:y3),p._lazy=0),o){if(br(t._startAt=nn.set(y,va({data:"isStart",overwrite:!1,parent:m,immediateRender:!0,lazy:!p&&na(s),startAt:null,delay:0,onUpdate:c&&function(){return ga(t,"onUpdate")},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,n<0&&(Mn||!l&&!h)&&t._startAt.revert(uf),l&&g&&n<=0&&a<=0){n&&(t._zTime=n);return}}else if(u&&g&&!p){if(n&&(l=!1),E=va({overwrite:!1,data:"isFromStart",lazy:l&&!p&&na(s),immediateRender:l,stagger:0,parent:m},T),H&&(E[B.prop]=H),br(t._startAt=nn.set(y,E)),t._startAt._dp=0,t._startAt._sat=t,n<0&&(Mn?t._startAt.revert(uf):t._startAt.render(-1,!0)),t._zTime=n,!l)e(t._startAt,Ct,Ct);else if(!n)return}for(t._pt=t._ptCache=0,s=g&&na(s)||s&&!g,w=0;w<y.length;w++){if(A=y[w],C=A._gsap||p0(y)[w]._gsap,t._ptLookup[w]=F={},e0[C.id]&&pr.length&&hf(),Y=b===y?w:b.indexOf(A),B&&(k=new B).init(A,H||T,t,Y,b)!==!1&&(t._pt=M=new Hn(t._pt,A,k.name,0,1,k.render,k,0,k.priority),k._props.forEach(function(oe){F[oe]=M}),k.priority&&(G=1)),!B||H)for(E in T)ea[E]&&(k=S0(E,T,t,Y,A,b))?k.priority&&(G=1):F[E]=M=x0.call(t,A,E,"get",T[E],Y,b,0,i.stringFilter);t._op&&t._op[w]&&t.kill(A,t._op[w]),v&&t._pt&&(mr=t,Xt.killTweensOf(A,F,t.globalTime(n)),K=!t.parent,mr=0),t._pt&&s&&(e0[C.id]=1)}G&&A0(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!K,f&&n<=0&&S.render(Ua,!0,!0)},V3=function(t,n,a,i,r,o,l,s){var c=(t._pt&&t._ptCache||(t._ptCache={}))[n],u,d,f,h;if(!c)for(c=t._ptCache[n]=[],f=t._ptLookup,h=t._targets.length;h--;){if(u=f[h][n],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==n&&u.fp!==n;)u=u._next;if(!u)return o0=1,t.vars[n]="+=0",w0(t,l),o0=0,s?Ws(n+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(h=c.length;h--;)d=c[h],u=d._pt||d,u.s=(i||i===0)&&!r?i:u.s+(i||0)+o*u.c,u.c=a-u.s,d.e&&(d.e=Zt(a)+An(d.e)),d.b&&(d.b=u.s+An(d.b))},j3=function(t,n){var a=t[0]?gr(t[0]).harness:0,i=a&&a.aliases,r,o,l,s;if(!i)return n;r=hl({},n);for(o in i)if(o in r)for(s=i[o].split(","),l=s.length;l--;)r[s[l]]=r[o];return r},K3=function(t,n,a,i){var r=n.ease||i||"power1.inOut",o,l;if(On(n))l=a[t]||(a[t]=[]),n.forEach(function(s,c){return l.push({t:c/(n.length-1)*100,v:s,e:r})});else for(o in n)l=a[o]||(a[o]=[]),o==="ease"||l.push({t:parseFloat(t),v:n[o],e:r})},Xs=function(t,n,a,i,r){return Qt(t)?t.call(n,a,i,r):mn(t)&&~t.indexOf("random(")?bl(t):t},Ex=m0+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",Mx={};Nn(Ex+",id,stagger,delay,duration,paused,scrollTrigger",function(e){return Mx[e]=1});var nn=(function(e){Jy(t,e);function t(a,i,r,o){var l;typeof i=="number"&&(r.duration=i,i=r,r=null),l=e.call(this,o?i:Hs(i))||this;var s=l.vars,c=s.duration,u=s.delay,d=s.immediateRender,f=s.stagger,h=s.overwrite,g=s.keyframes,p=s.defaults,y=s.scrollTrigger,m=i.parent||Xt,b=(On(a)||ex(a)?ki(a[0]):"length"in i)?[a]:Na(a),v,S,x,T,w,E,M,A;if(l._targets=b.length?p0(b):Ws("GSAP target "+a+" not found. https://gsap.com",!aa.nullTargetWarn)||[],l._ptLookup=[],l._overwrite=h,g||f||sf(c)||sf(u)){i=l.vars;var G=i.easeReverse||i.yoyoEase;if(v=l.timeline=new zn({data:"nested",defaults:p||{},targets:m&&m.data==="nested"?m.vars.targets:b}),v.kill(),v.parent=v._dp=Li(l),v._start=0,f||sf(c)||sf(u)){if(T=b.length,M=f&&mx(f),ii(f))for(w in f)~Ex.indexOf(w)&&(A||(A={}),A[w]=f[w]);for(S=0;S<T;S++)x=mf(i,Mx),x.stagger=0,G&&(x.easeReverse=G),A&&hl(x,A),E=b[S],x.duration=+Xs(c,Li(l),S,E,b),x.delay=(+Xs(u,Li(l),S,E,b)||0)-l._delay,!f&&T===1&&x.delay&&(l._delay=u=x.delay,l._start+=u,x.delay=0),v.to(E,x,M?M(S,E,b):0),v._ease=dt.none;v.duration()?c=u=0:l.timeline=0}else if(g){Hs(va(v.vars.defaults,{ease:"none"})),v._ease=Zr(g.ease||i.ease||"none");var C=0,B,k,F;if(On(g))g.forEach(function(Y){return v.to(b,Y,">")}),v.duration();else{x={};for(w in g)w==="ease"||w==="easeEach"||K3(w,g[w],x,g.easeEach);for(w in x)for(B=x[w].sort(function(Y,H){return Y.t-H.t}),C=0,S=0;S<B.length;S++)k=B[S],F={ease:k.e,duration:(k.t-(S?B[S-1].t:0))/100*c},F[w]=k.v,v.to(b,F,C),C+=F.duration;v.duration()<c&&v.to({},{duration:c-v.duration()})}}c||l.duration(c=v.duration())}else l.timeline=0;return h===!0&&!s0&&(mr=Li(l),Xt.killTweensOf(b),mr=0),ai(m,Li(l),r),i.reversed&&l.reverse(),i.paused&&l.paused(!0),(d||!c&&!g&&l._start===qt(m._time)&&na(d)&&M3(Li(l))&&m.data!=="nested")&&(l._tTime=-Ct,l.render(Math.max(0,-u)||0)),y&&cx(Li(l),y),l}var n=t.prototype;return n.render=function(i,r,o){var l=this._time,s=this._tDur,c=this._dur,u=i<0,d=i>s-Ct&&!u?s:i<Ct?0:i,f,h,g,p,y,m,b,v;if(!c)_3(this,i,r,o);else if(d!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(f=d,v=this.timeline,this._repeat){if(p=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(p*100+i,r,o);if(f=qt(d%p),d===s?(g=this._repeat,f=c):(y=qt(d/p),g=~~y,g&&g===y?(f=c,g--):f>c&&(f=c)),m=this._yoyo&&g&1,m&&(f=c-f),y=ml(this._tTime,p),f===l&&!o&&this._initted&&g===y)return this._tTime=d,this;g!==y&&this.vars.repeatRefresh&&!m&&!this._lock&&f!==p&&this._initted&&(this._lock=o=1,this.render(qt(p*g),!0).invalidate()._lock=0)}if(!this._initted){if(fx(this,u?i:f,o,r,d))return this._tTime=0,this;if(l!==this._time&&!(o&&this.vars.repeatRefresh&&g!==y))return this;if(c!==this._dur)return this.render(i,r,o)}if(this._rEase){var S=f<l;if(S!==this._inv){var x=S?l:c-l;this._inv=S,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=l,this._invRecip=x?(S?-1:1)/x:0,this._invScale=S?-this.ratio:1-this.ratio,this._invEase=S?this._rEase:this._ease}this.ratio=b=this._invRatio+this._invScale*this._invEase((f-this._invTime)*this._invRecip)}else this.ratio=b=this._ease(f/c);if(this._from&&(this.ratio=b=1-b),this._tTime=d,this._time=f,!this._act&&this._ts&&(this._act=1,this._lazy=0),!l&&d&&!r&&!y&&(ga(this,"onStart"),this._tTime!==d))return this;for(h=this._pt;h;)h.r(b,h.d),h=h._next;v&&v.render(i<0?i:v._dur*v._ease(f/this._dur),r,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!r&&(u&&t0(this,i,r,o),ga(this,"onUpdate")),this._repeat&&g!==y&&this.vars.onRepeat&&!r&&this.parent&&ga(this,"onRepeat"),(d===this._tDur||!d)&&this._tTime===d&&(u&&!this._onUpdate&&t0(this,i,!0,!0),(i||!c)&&(d===this._tDur&&this._ts>0||!d&&this._ts<0)&&br(this,1),!r&&!(u&&!l)&&(d||l||m)&&(ga(this,d===s?"onComplete":"onReverseComplete",!0),this._prom&&!(d<s&&this.timeScale()>0)&&this._prom()))}return this},n.targets=function(){return this._targets},n.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),e.prototype.invalidate.call(this,i)},n.resetTo=function(i,r,o,l,s){Vs||ta.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||w0(this,c),u=this._ease(c/this._dur),V3(this,i,r,o,l,u,c,s)?this.resetTo(i,r,o,l,1):(Sf(this,0),this.parent||sx(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},n.kill=function(i,r){if(r===void 0&&(r="all"),!i&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?Us(this):this.scrollTrigger&&this.scrollTrigger.kill(!!Mn),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,r,mr&&mr.vars.overwrite!==!0)._first||Us(this),this.parent&&o!==this.timeline.totalDuration()&&pl(this,this._dur*this.timeline._tDur/o,0,1),this}var l=this._targets,s=i?Na(i):l,c=this._ptLookup,u=this._pt,d,f,h,g,p,y,m;if((!r||r==="all")&&T3(l,s))return r==="all"&&(this._pt=0),Us(this);for(d=this._op=this._op||[],r!=="all"&&(mn(r)&&(p={},Nn(r,function(b){return p[b]=1}),r=p),r=j3(l,r)),m=l.length;m--;)if(~s.indexOf(l[m])){f=c[m],r==="all"?(d[m]=r,g=f,h={}):(h=d[m]=d[m]||{},g=r);for(p in g)y=f&&f[p],y&&((!("kill"in y.d)||y.d.kill(p)===!0)&&yf(this,y,"_pt"),delete f[p]),h!=="all"&&(h[p]=1)}return this._initted&&!this._pt&&u&&Us(this),this},t.to=function(i,r){return new t(i,r,arguments[2])},t.from=function(i,r){return qs(1,arguments)},t.delayedCall=function(i,r,o,l){return new t(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:r,onReverseComplete:r,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:l})},t.fromTo=function(i,r,o){return qs(2,arguments)},t.set=function(i,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new t(i,r)},t.killTweensOf=function(i,r,o){return Xt.killTweensOf(i,r,o)},t})(js);va(nn.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Nn("staggerTo,staggerFrom,staggerFromTo",function(e){nn[e]=function(){var t=new zn,n=a0.call(arguments,0);return n.splice(e==="staggerFromTo"?5:4,0,0),t[e].apply(t,n)}});var T0=function(t,n,a){return t[n]=a},Ax=function(t,n,a){return t[n](a)},Q3=function(t,n,a,i){return t[n](i.fp,a)},Z3=function(t,n,a){return t.setAttribute(n,a)},wf=function(t,n){return Qt(t[n])?Ax:bf(t[n])&&t.setAttribute?Z3:T0},_x=function(t,n){return n.set(n.t,n.p,Math.round((n.s+n.c*t)*1e6)/1e6,n)},J3=function(t,n){return n.set(n.t,n.p,!!(n.s+n.c*t),n)},E0=function(t,n){var a=n._pt,i="";if(!t&&n.b)i=n.b;else if(t===1&&n.e)i=n.e;else{for(;a;)i=a.p+(a.m?a.m(a.s+a.c*t):Math.round((a.s+a.c*t)*1e4)/1e4)+i,a=a._next;i+=n.c}n.set(n.t,n.p,i,n)},M0=function(t,n){for(var a=n._pt;a;)a.r(t,a.d),a=a._next},$3=function(t,n,a,i){for(var r=this._pt,o;r;)o=r._next,r.p===i&&r.modifier(t,n,a),r=o},e5=function(t){for(var n=this._pt,a,i;n;)i=n._next,n.p===t&&!n.op||n.op===t?yf(this,n,"_pt"):n.dep||(a=1),n=i;return!a},t5=function(t,n,a,i){i.mSet(t,n,i.m.call(i.tween,a,i.mt),i)},A0=function(t){for(var n=t._pt,a,i,r,o;n;){for(a=n._next,i=r;i&&i.pr>n.pr;)i=i._next;(n._prev=i?i._prev:o)?n._prev._next=n:r=n,(n._next=i)?i._prev=n:o=n,n=a}t._pt=r},Hn=(function(){function e(n,a,i,r,o,l,s,c,u){this.t=a,this.s=r,this.c=o,this.p=i,this.r=l||_x,this.d=s||this,this.set=c||T0,this.pr=u||0,this._next=n,n&&(n._prev=this)}var t=e.prototype;return t.modifier=function(a,i,r){this.mSet=this.mSet||this.set,this.set=t5,this.m=a,this.mt=r,this.tween=i},e})();Nn(m0+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(e){return h0[e]=1});ba.TweenMax=ba.TweenLite=nn;ba.TimelineLite=ba.TimelineMax=zn;Xt=new zn({sortChildren:!1,defaults:Is,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});aa.stringFilter=v0;var Jr=[],ff={},n5=[],Zy=0,a5=0,Qm=function(t){return(ff[t]||n5).map(function(n){return n()})},l0=function(){var t=Date.now(),n=[];t-Zy>2&&(Qm("matchMediaInit"),Jr.forEach(function(a){var i=a.queries,r=a.conditions,o,l,s,c;for(l in i)o=ni.matchMedia(i[l]).matches,o&&(s=1),o!==r[l]&&(r[l]=o,c=1);c&&(a.revert(),s&&n.push(a))}),Qm("matchMediaRevert"),n.forEach(function(a){return a.onMatch(a,function(i){return a.add(null,i)})}),Zy=t,Qm("matchMedia"))},Rx=(function(){function e(n,a){this.selector=a&&i0(a),this.data=[],this._r=[],this.isReverted=!1,this.id=a5++,n&&this.add(n)}var t=e.prototype;return t.add=function(a,i,r){Qt(a)&&(r=i,i=a,a=Qt);var o=this,l=function(){var c=Nt,u=o.selector,d;return c&&c!==o&&c.data.push(o),r&&(o.selector=i0(r)),Nt=o,d=i.apply(o,arguments),Qt(d)&&o._r.push(d),Nt=c,o.selector=u,o.isReverted=!1,d};return o.last=l,a===Qt?l(o,function(s){return o.add(null,s)}):a?o[a]=l:l},t.ignore=function(a){var i=Nt;Nt=null,a(this),Nt=i},t.getTweens=function(){var a=[];return this.data.forEach(function(i){return i instanceof e?a.push.apply(a,i.getTweens()):i instanceof nn&&!(i.parent&&i.parent.data==="nested")&&a.push(i)}),a},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(a,i){var r=this;if(a?(function(){for(var l=r.getTweens(),s=r.data.length,c;s--;)c=r.data[s],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return l.splice(l.indexOf(u),1)}));for(l.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,d){return d.g-u.g||-1/0}).forEach(function(u){return u.t.revert(a)}),s=r.data.length;s--;)c=r.data[s],c instanceof zn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof nn)&&c.revert&&c.revert(a);r._r.forEach(function(u){return u(a,r)}),r.isReverted=!0})():this.data.forEach(function(l){return l.kill&&l.kill()}),this.clear(),i)for(var o=Jr.length;o--;)Jr[o].id===this.id&&Jr.splice(o,1)},t.revert=function(a){this.kill(a||{})},e})(),i5=(function(){function e(n){this.contexts=[],this.scope=n,Nt&&Nt.data.push(this)}var t=e.prototype;return t.add=function(a,i,r){ii(a)||(a={matches:a});var o=new Rx(0,r||this.scope),l=o.conditions={},s,c,u;Nt&&!o.selector&&(o.selector=Nt.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=a;for(c in a)c==="all"?u=1:(s=ni.matchMedia(a[c]),s&&(Jr.indexOf(o)<0&&Jr.push(o),(l[c]=s.matches)&&(u=1),s.addListener?s.addListener(l0):s.addEventListener("change",l0)));return u&&i(o,function(d){return o.add(null,d)}),this},t.revert=function(a){this.kill(a||{})},t.kill=function(a){this.contexts.forEach(function(i){return i.kill(a,!0)})},e})(),gf={registerPlugin:function(){for(var t=arguments.length,n=new Array(t),a=0;a<t;a++)n[a]=arguments[a];n.forEach(function(i){return xx(i)})},timeline:function(t){return new zn(t)},getTweensOf:function(t,n){return Xt.getTweensOf(t,n)},getProperty:function(t,n,a,i){mn(t)&&(t=Na(t)[0]);var r=gr(t||{}).get,o=a?lx:ox;return a==="native"&&(a=""),t&&(n?o((ea[n]&&ea[n].get||r)(t,n,a,i)):function(l,s,c){return o((ea[l]&&ea[l].get||r)(t,l,s,c))})},quickSetter:function(t,n,a){if(t=Na(t),t.length>1){var i=t.map(function(u){return Fn.quickSetter(u,n,a)}),r=i.length;return function(u){for(var d=r;d--;)i[d](u)}}t=t[0]||{};var o=ea[n],l=gr(t),s=l.harness&&(l.harness.aliases||{})[n]||n,c=o?function(u){var d=new o;dl._pt=0,d.init(t,a?u+a:u,dl,0,[t]),d.render(1,d),dl._pt&&M0(1,dl)}:l.set(t,s);return o?c:function(u){return c(t,s,a?u+a:u,l,1)}},quickTo:function(t,n,a){var i,r=Fn.to(t,va((i={},i[n]="+=0.1",i.paused=!0,i.stagger=0,i),a||{})),o=function(s,c,u){return r.resetTo(n,s,c,u)};return o.tween=r,o},isTweening:function(t){return Xt.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=Zr(t.ease,Is.ease)),Yy(Is,t||{})},config:function(t){return Yy(aa,t||{})},registerEffect:function(t){var n=t.name,a=t.effect,i=t.plugins,r=t.defaults,o=t.extendTimeline;(i||"").split(",").forEach(function(l){return l&&!ea[l]&&!ba[l]&&Ws(n+" effect requires "+l+" plugin.")}),Ym[n]=function(l,s,c){return a(Na(l),va(s||{},r),c)},o&&(zn.prototype[n]=function(l,s,c){return this.add(Ym[n](l,ii(s)?s:(c=s)&&{},this),c)})},registerEase:function(t,n){dt[t]=Zr(n)},parseEase:function(t,n){return arguments.length?Zr(t,n):dt},getById:function(t){return Xt.getById(t)},exportRoot:function(t,n){t===void 0&&(t={});var a=new zn(t),i,r;for(a.smoothChildTiming=na(t.smoothChildTiming),Xt.remove(a),a._dp=0,a._time=a._tTime=Xt._time,i=Xt._first;i;)r=i._next,(n||!(!i._dur&&i instanceof nn&&i.vars.onComplete===i._targets[0]))&&ai(a,i,i._start-i._delay),i=r;return ai(Xt,a,0),a},context:function(t,n){return t?new Rx(t,n):Nt},matchMedia:function(t){return new i5(t)},matchMediaRefresh:function(){return Jr.forEach(function(t){var n=t.conditions,a,i;for(i in n)n[i]&&(n[i]=!1,a=1);a&&t.revert()})||l0()},addEventListener:function(t,n){var a=ff[t]||(ff[t]=[]);~a.indexOf(n)||a.push(n)},removeEventListener:function(t,n){var a=ff[t],i=a&&a.indexOf(n);i>=0&&a.splice(i,1)},utils:{wrap:F3,wrapYoyo:B3,distribute:mx,random:gx,snap:px,normalize:O3,getUnit:An,clamp:L3,splitColor:Sx,toArray:Na,selector:i0,mapRange:vx,pipe:k3,unitize:z3,interpolate:P3,shuffle:hx},install:nx,effects:Ym,ticker:ta,updateRoot:zn.updateRoot,plugins:ea,globalTimeline:Xt,core:{PropTween:Hn,globals:ax,Tween:nn,Timeline:zn,Animation:js,getCache:gr,_removeLinkedListItem:yf,reverting:function(){return Mn},context:function(t){return t&&Nt&&(Nt.data.push(t),t._ctx=Nt),Nt},suppressOverwrites:function(t){return s0=t}}};Nn("to,from,fromTo,delayedCall,set,killTweensOf",function(e){return gf[e]=nn[e]});ta.add(zn.updateRoot);dl=gf.to({},{duration:0});var r5=function(t,n){for(var a=t._pt;a&&a.p!==n&&a.op!==n&&a.fp!==n;)a=a._next;return a},o5=function(t,n){var a=t._targets,i,r,o;for(i in n)for(r=a.length;r--;)o=t._ptLookup[r][i],o&&(o=o.d)&&(o._pt&&(o=r5(o,i)),o&&o.modifier&&o.modifier(n[i],t,a[r],i))},Zm=function(t,n){return{name:t,headless:1,rawVars:1,init:function(i,r,o){o._onInit=function(l){var s,c;if(mn(r)&&(s={},Nn(r,function(u){return s[u]=1}),r=s),n){s={};for(c in r)s[c]=n(r[c]);r=s}o5(l,r)}}}},Fn=gf.registerPlugin({name:"attr",init:function(t,n,a,i,r){var o,l,s;this.tween=a;for(o in n)s=t.getAttribute(o)||"",l=this.add(t,"setAttribute",(s||0)+"",n[o],i,r,0,0,o),l.op=o,l.b=s,this._props.push(o)},render:function(t,n){for(var a=n._pt;a;)Mn?a.set(a.t,a.p,a.b,a):a.r(t,a.d),a=a._next}},{name:"endArray",headless:1,init:function(t,n){for(var a=n.length;a--;)this.add(t,a,t[a]||0,n[a],0,0,0,0,0,1)}},Zm("roundProps",r0),Zm("modifiers"),Zm("snap",px))||gf;nn.version=zn.version=Fn.version="3.15.0";tx=1;u0()&&gl();var l5=dt.Power0,s5=dt.Power1,u5=dt.Power2,c5=dt.Power3,f5=dt.Power4,d5=dt.Linear,h5=dt.Quad,m5=dt.Cubic,p5=dt.Quart,g5=dt.Quint,b5=dt.Strong,v5=dt.Elastic,y5=dt.Back,x5=dt.SteppedEase,S5=dt.Bounce,w5=dt.Sine,T5=dt.Expo,E5=dt.Circ;var Cx,yr,yl,k0,ro,M5,Lx,z0,A5=function(){return typeof window<"u"},Oi={},io=180/Math.PI,xl=Math.PI/180,vl=Math.atan2,Dx=1e8,O0=/([A-Z])/g,_5=/(left|right|width|margin|padding|x)/i,R5=/[\s,\(]\S/,ri={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},R0=function(t,n){return n.set(n.t,n.p,Math.round((n.s+n.c*t)*1e4)/1e4+n.u,n)},C5=function(t,n){return n.set(n.t,n.p,t===1?n.e:Math.round((n.s+n.c*t)*1e4)/1e4+n.u,n)},L5=function(t,n){return n.set(n.t,n.p,t?Math.round((n.s+n.c*t)*1e4)/1e4+n.u:n.b,n)},D5=function(t,n){return n.set(n.t,n.p,t===1?n.e:t?Math.round((n.s+n.c*t)*1e4)/1e4+n.u:n.b,n)},k5=function(t,n){var a=n.s+n.c*t;n.set(n.t,n.p,~~(a+(a<0?-.5:.5))+n.u,n)},Ux=function(t,n){return n.set(n.t,n.p,t?n.e:n.b,n)},Nx=function(t,n){return n.set(n.t,n.p,t!==1?n.b:n.e,n)},z5=function(t,n,a){return t.style[n]=a},O5=function(t,n,a){return t.style.setProperty(n,a)},F5=function(t,n,a){return t._gsap[n]=a},B5=function(t,n,a){return t._gsap.scaleX=t._gsap.scaleY=a},P5=function(t,n,a,i,r){var o=t._gsap;o.scaleX=o.scaleY=a,o.renderTransform(r,o)},G5=function(t,n,a,i,r){var o=t._gsap;o[n]=a,o.renderTransform(r,o)},It="transform",ia=It+"Origin",U5=function e(t,n){var a=this,i=this.target,r=i.style,o=i._gsap;if(t in Oi&&r){if(this.tfm=this.tfm||{},t!=="transform")t=ri[t]||t,~t.indexOf(",")?t.split(",").forEach(function(l){return a.tfm[l]=zi(i,l)}):this.tfm[t]=o.x?o[t]:zi(i,t),t===ia&&(this.tfm.zOrigin=o.zOrigin);else return ri.transform.split(",").forEach(function(l){return e.call(a,l,n)});if(this.props.indexOf(It)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(ia,n,"")),t=It}(r||n)&&this.props.push(t,n,r[t])},Hx=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},N5=function(){var t=this.props,n=this.target,a=n.style,i=n._gsap,r,o;for(r=0;r<t.length;r+=3)t[r+1]?t[r+1]===2?n[t[r]](t[r+2]):n[t[r]]=t[r+2]:t[r+2]?a[t[r]]=t[r+2]:a.removeProperty(t[r].substr(0,2)==="--"?t[r]:t[r].replace(O0,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),n.setAttribute("data-svg-origin",this.svgo||"")),r=z0(),(!r||!r.isStart)&&!a[It]&&(Hx(a),i.zOrigin&&a[ia]&&(a[ia]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},qx=function(t,n){var a={target:t,props:[],revert:N5,save:U5};return t._gsap||Fn.core.getCache(t),n&&t.style&&t.nodeType&&n.split(",").forEach(function(i){return a.save(i)}),a},Xx,C0=function(t,n){var a=yr.createElementNS?yr.createElementNS((n||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):yr.createElement(t);return a&&a.style?a:yr.createElement(t)},ya=function e(t,n,a){var i=getComputedStyle(t);return i[n]||i.getPropertyValue(n.replace(O0,"-$1").toLowerCase())||i.getPropertyValue(n)||!a&&e(t,Sl(n)||n,1)||""},kx="O,Moz,ms,Ms,Webkit".split(","),Sl=function(t,n,a){var i=n||ro,r=i.style,o=5;if(t in r&&!a)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);o--&&!(kx[o]+t in r););return o<0?null:(o===3?"ms":o>=0?kx[o]:"")+t},L0=function(){A5()&&window.document&&(Cx=window,yr=Cx.document,yl=yr.documentElement,ro=C0("div")||{style:{}},M5=C0("div"),It=Sl(It),ia=It+"Origin",ro.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Xx=!!Sl("perspective"),z0=Fn.core.reverting,k0=1)},zx=function(t){var n=t.ownerSVGElement,a=C0("svg",n&&n.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=t.cloneNode(!0),r;i.style.display="block",a.appendChild(i),yl.appendChild(a);try{r=i.getBBox()}catch{}return a.removeChild(i),yl.removeChild(a),r},Ox=function(t,n){for(var a=n.length;a--;)if(t.hasAttribute(n[a]))return t.getAttribute(n[a])},Ix=function(t){var n,a;try{n=t.getBBox()}catch{n=zx(t),a=1}return n&&(n.width||n.height)||a||(n=zx(t)),n&&!n.width&&!n.x&&!n.y?{x:+Ox(t,["x","cx","x1"])||0,y:+Ox(t,["y","cy","y1"])||0,width:0,height:0}:n},Wx=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&Ix(t))},Sr=function(t,n){if(n){var a=t.style,i;n in Oi&&n!==ia&&(n=It),a.removeProperty?(i=n.substr(0,2),(i==="ms"||n.substr(0,6)==="webkit")&&(n="-"+n),a.removeProperty(i==="--"?n:n.replace(O0,"-$1").toLowerCase())):a.removeAttribute(n)}},xr=function(t,n,a,i,r,o){var l=new Hn(t._pt,n,a,0,1,o?Nx:Ux);return t._pt=l,l.b=i,l.e=r,t._props.push(a),l},Fx={deg:1,rad:1,turn:1},H5={grid:1,flex:1},wr=function e(t,n,a,i){var r=parseFloat(a)||0,o=(a+"").trim().substr((r+"").length)||"px",l=ro.style,s=_5.test(n),c=t.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(s?"Width":"Height"),d=100,f=i==="px",h=i==="%",g,p,y,m;if(i===o||!r||Fx[i]||Fx[o])return r;if(o!=="px"&&!f&&(r=e(t,n,a,"px")),m=t.getCTM&&Wx(t),(h||o==="%")&&(Oi[n]||~n.indexOf("adius")))return g=m?t.getBBox()[s?"width":"height"]:t[u],Zt(h?r/g*d:r/100*g);if(l[s?"width":"height"]=d+(f?o:i),p=i!=="rem"&&~n.indexOf("adius")||i==="em"&&t.appendChild&&!c?t:t.parentNode,m&&(p=(t.ownerSVGElement||{}).parentNode),(!p||p===yr||!p.appendChild)&&(p=yr.body),y=p._gsap,y&&h&&y.width&&s&&y.time===ta.time&&!y.uncache)return Zt(r/y.width*d);if(h&&(n==="height"||n==="width")){var b=t.style[n];t.style[n]=d+i,g=t[u],b?t.style[n]=b:Sr(t,n)}else(h||o==="%")&&!H5[ya(p,"display")]&&(l.position=ya(t,"position")),p===t&&(l.position="static"),p.appendChild(ro),g=ro[u],p.removeChild(ro),l.position="absolute";return s&&h&&(y=gr(p),y.time=ta.time,y.width=p[u]),Zt(f?g*r/d:g&&r?d/g*r:0)},zi=function(t,n,a,i){var r;return k0||L0(),n in ri&&n!=="transform"&&(n=ri[n],~n.indexOf(",")&&(n=n.split(",")[0])),Oi[n]&&n!=="transform"?(r=Js(t,i),r=n!=="transformOrigin"?r[n]:r.svg?r.origin:Ef(ya(t,ia))+" "+r.zOrigin+"px"):(r=t.style[n],(!r||r==="auto"||i||~(r+"").indexOf("calc("))&&(r=Tf[n]&&Tf[n](t,n,a)||ya(t,n)||g0(t,n)||(n==="opacity"?1:0))),a&&!~(r+"").trim().indexOf(" ")?wr(t,n,r,a)+a:r},q5=function(t,n,a,i){if(!a||a==="none"){var r=Sl(n,t,1),o=r&&ya(t,r,1);o&&o!==a?(n=r,a=o):n==="borderColor"&&(a=ya(t,"borderTopColor"))}var l=new Hn(this._pt,t.style,n,0,1,E0),s=0,c=0,u,d,f,h,g,p,y,m,b,v,S,x;if(l.b=a,l.e=i,a+="",i+="",i.substring(0,6)==="var(--"&&(i=ya(t,i.substring(4,i.indexOf(")")))),i==="auto"&&(p=t.style[n],t.style[n]=i,i=ya(t,n)||i,p?t.style[n]=p:Sr(t,n)),u=[a,i],v0(u),a=u[0],i=u[1],f=a.match($r)||[],x=i.match($r)||[],x.length){for(;d=$r.exec(i);)y=d[0],b=i.substring(s,d.index),g?g=(g+1)%5:(b.substr(-5)==="rgba("||b.substr(-5)==="hsla(")&&(g=1),y!==(p=f[c++]||"")&&(h=parseFloat(p)||0,S=p.substr((h+"").length),y.charAt(1)==="="&&(y=eo(h,y)+S),m=parseFloat(y),v=y.substr((m+"").length),s=$r.lastIndex-v.length,v||(v=v||aa.units[n]||S,s===i.length&&(i+=v,l.e+=v)),S!==v&&(h=wr(t,n,p,v)||0),l._pt={_next:l._pt,p:b||c===1?b:",",s:h,c:m-h,m:g&&g<4||n==="zIndex"?Math.round:0});l.c=s<i.length?i.substring(s,i.length):""}else l.r=n==="display"&&i==="none"?Nx:Ux;return f0.test(i)&&(l.e=0),this._pt=l,l},Bx={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},X5=function(t){var n=t.split(" "),a=n[0],i=n[1]||"50%";return(a==="top"||a==="bottom"||i==="left"||i==="right")&&(t=a,a=i,i=t),n[0]=Bx[a]||a,n[1]=Bx[i]||i,n.join(" ")},I5=function(t,n){if(n.tween&&n.tween._time===n.tween._dur){var a=n.t,i=a.style,r=n.u,o=a._gsap,l,s,c;if(r==="all"||r===!0)i.cssText="",s=1;else for(r=r.split(","),c=r.length;--c>-1;)l=r[c],Oi[l]&&(s=1,l=l==="transformOrigin"?ia:It),Sr(a,l);s&&(Sr(a,It),o&&(o.svg&&a.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",Js(a,1),o.uncache=1,Hx(i)))}},Tf={clearProps:function(t,n,a,i,r){if(r.data!=="isFromStart"){var o=t._pt=new Hn(t._pt,n,a,0,0,I5);return o.u=i,o.pr=-10,o.tween=r,t._props.push(a),1}}},Zs=[1,0,0,1,0,0],Yx={},Vx=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},Px=function(t){var n=ya(t,It);return Vx(n)?Zs:n.substr(7).match(c0).map(Zt)},F0=function(t,n){var a=t._gsap||gr(t),i=t.style,r=Px(t),o,l,s,c;return a.svg&&t.getAttribute("transform")?(s=t.transform.baseVal.consolidate().matrix,r=[s.a,s.b,s.c,s.d,s.e,s.f],r.join(",")==="1,0,0,1,0,0"?Zs:r):(r===Zs&&!t.offsetParent&&t!==yl&&!a.svg&&(s=i.display,i.display="block",o=t.parentNode,(!o||!t.offsetParent&&!t.getBoundingClientRect().width)&&(c=1,l=t.nextElementSibling,yl.appendChild(t)),r=Px(t),s?i.display=s:Sr(t,"display"),c&&(l?o.insertBefore(t,l):o?o.appendChild(t):yl.removeChild(t))),n&&r.length>6?[r[0],r[1],r[4],r[5],r[12],r[13]]:r)},D0=function(t,n,a,i,r,o){var l=t._gsap,s=r||F0(t,!0),c=l.xOrigin||0,u=l.yOrigin||0,d=l.xOffset||0,f=l.yOffset||0,h=s[0],g=s[1],p=s[2],y=s[3],m=s[4],b=s[5],v=n.split(" "),S=parseFloat(v[0])||0,x=parseFloat(v[1])||0,T,w,E,M;a?s!==Zs&&(w=h*y-g*p)&&(E=S*(y/w)+x*(-p/w)+(p*b-y*m)/w,M=S*(-g/w)+x*(h/w)-(h*b-g*m)/w,S=E,x=M):(T=Ix(t),S=T.x+(~v[0].indexOf("%")?S/100*T.width:S),x=T.y+(~(v[1]||v[0]).indexOf("%")?x/100*T.height:x)),i||i!==!1&&l.smooth?(m=S-c,b=x-u,l.xOffset=d+(m*h+b*p)-m,l.yOffset=f+(m*g+b*y)-b):l.xOffset=l.yOffset=0,l.xOrigin=S,l.yOrigin=x,l.smooth=!!i,l.origin=n,l.originIsAbsolute=!!a,t.style[ia]="0px 0px",o&&(xr(o,l,"xOrigin",c,S),xr(o,l,"yOrigin",u,x),xr(o,l,"xOffset",d,l.xOffset),xr(o,l,"yOffset",f,l.yOffset)),t.setAttribute("data-svg-origin",S+" "+x)},Js=function(t,n){var a=t._gsap||new y0(t);if("x"in a&&!n&&!a.uncache)return a;var i=t.style,r=a.scaleX<0,o="px",l="deg",s=getComputedStyle(t),c=ya(t,ia)||"0",u,d,f,h,g,p,y,m,b,v,S,x,T,w,E,M,A,G,C,B,k,F,Y,H,K,oe,I,N,le,$,D,Q;return u=d=f=p=y=m=b=v=S=0,h=g=1,a.svg=!!(t.getCTM&&Wx(t)),s.translate&&((s.translate!=="none"||s.scale!=="none"||s.rotate!=="none")&&(i[It]=(s.translate!=="none"?"translate3d("+(s.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(s.rotate!=="none"?"rotate("+s.rotate+") ":"")+(s.scale!=="none"?"scale("+s.scale.split(" ").join(",")+") ":"")+(s[It]!=="none"?s[It]:"")),i.scale=i.rotate=i.translate="none"),w=F0(t,a.svg),a.svg&&(a.uncache?(K=t.getBBox(),c=a.xOrigin-K.x+"px "+(a.yOrigin-K.y)+"px",H=""):H=!n&&t.getAttribute("data-svg-origin"),D0(t,H||c,!!H||a.originIsAbsolute,a.smooth!==!1,w)),x=a.xOrigin||0,T=a.yOrigin||0,w!==Zs&&(G=w[0],C=w[1],B=w[2],k=w[3],u=F=w[4],d=Y=w[5],w.length===6?(h=Math.sqrt(G*G+C*C),g=Math.sqrt(k*k+B*B),p=G||C?vl(C,G)*io:0,b=B||k?vl(B,k)*io+p:0,b&&(g*=Math.abs(Math.cos(b*xl))),a.svg&&(u-=x-(x*G+T*B),d-=T-(x*C+T*k))):(Q=w[6],$=w[7],I=w[8],N=w[9],le=w[10],D=w[11],u=w[12],d=w[13],f=w[14],E=vl(Q,le),y=E*io,E&&(M=Math.cos(-E),A=Math.sin(-E),H=F*M+I*A,K=Y*M+N*A,oe=Q*M+le*A,I=F*-A+I*M,N=Y*-A+N*M,le=Q*-A+le*M,D=$*-A+D*M,F=H,Y=K,Q=oe),E=vl(-B,le),m=E*io,E&&(M=Math.cos(-E),A=Math.sin(-E),H=G*M-I*A,K=C*M-N*A,oe=B*M-le*A,D=k*A+D*M,G=H,C=K,B=oe),E=vl(C,G),p=E*io,E&&(M=Math.cos(E),A=Math.sin(E),H=G*M+C*A,K=F*M+Y*A,C=C*M-G*A,Y=Y*M-F*A,G=H,F=K),y&&Math.abs(y)+Math.abs(p)>359.9&&(y=p=0,m=180-m),h=Zt(Math.sqrt(G*G+C*C+B*B)),g=Zt(Math.sqrt(Y*Y+Q*Q)),E=vl(F,Y),b=Math.abs(E)>2e-4?E*io:0,S=D?1/(D<0?-D:D):0),a.svg&&(H=t.getAttribute("transform"),a.forceCSS=t.setAttribute("transform","")||!Vx(ya(t,It)),H&&t.setAttribute("transform",H))),Math.abs(b)>90&&Math.abs(b)<270&&(r?(h*=-1,b+=p<=0?180:-180,p+=p<=0?180:-180):(g*=-1,b+=b<=0?180:-180)),n=n||a.uncache,a.x=u-((a.xPercent=u&&(!n&&a.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-u)?-50:0)))?t.offsetWidth*a.xPercent/100:0)+o,a.y=d-((a.yPercent=d&&(!n&&a.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-d)?-50:0)))?t.offsetHeight*a.yPercent/100:0)+o,a.z=f+o,a.scaleX=Zt(h),a.scaleY=Zt(g),a.rotation=Zt(p)+l,a.rotationX=Zt(y)+l,a.rotationY=Zt(m)+l,a.skewX=b+l,a.skewY=v+l,a.transformPerspective=S+o,(a.zOrigin=parseFloat(c.split(" ")[2])||!n&&a.zOrigin||0)&&(i[ia]=Ef(c)),a.xOffset=a.yOffset=0,a.force3D=aa.force3D,a.renderTransform=a.svg?Y5:Xx?jx:W5,a.uncache=0,a},Ef=function(t){return(t=t.split(" "))[0]+" "+t[1]},_0=function(t,n,a){var i=An(n);return Zt(parseFloat(n)+parseFloat(wr(t,"x",a+"px",i)))+i},W5=function(t,n){n.z="0px",n.rotationY=n.rotationX="0deg",n.force3D=0,jx(t,n)},no="0deg",Qs="0px",ao=") ",jx=function(t,n){var a=n||this,i=a.xPercent,r=a.yPercent,o=a.x,l=a.y,s=a.z,c=a.rotation,u=a.rotationY,d=a.rotationX,f=a.skewX,h=a.skewY,g=a.scaleX,p=a.scaleY,y=a.transformPerspective,m=a.force3D,b=a.target,v=a.zOrigin,S="",x=m==="auto"&&t&&t!==1||m===!0;if(v&&(d!==no||u!==no)){var T=parseFloat(u)*xl,w=Math.sin(T),E=Math.cos(T),M;T=parseFloat(d)*xl,M=Math.cos(T),o=_0(b,o,w*M*-v),l=_0(b,l,-Math.sin(T)*-v),s=_0(b,s,E*M*-v+v)}y!==Qs&&(S+="perspective("+y+ao),(i||r)&&(S+="translate("+i+"%, "+r+"%) "),(x||o!==Qs||l!==Qs||s!==Qs)&&(S+=s!==Qs||x?"translate3d("+o+", "+l+", "+s+") ":"translate("+o+", "+l+ao),c!==no&&(S+="rotate("+c+ao),u!==no&&(S+="rotateY("+u+ao),d!==no&&(S+="rotateX("+d+ao),(f!==no||h!==no)&&(S+="skew("+f+", "+h+ao),(g!==1||p!==1)&&(S+="scale("+g+", "+p+ao),b.style[It]=S||"translate(0, 0)"},Y5=function(t,n){var a=n||this,i=a.xPercent,r=a.yPercent,o=a.x,l=a.y,s=a.rotation,c=a.skewX,u=a.skewY,d=a.scaleX,f=a.scaleY,h=a.target,g=a.xOrigin,p=a.yOrigin,y=a.xOffset,m=a.yOffset,b=a.forceCSS,v=parseFloat(o),S=parseFloat(l),x,T,w,E,M;s=parseFloat(s),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,s+=u),s||c?(s*=xl,c*=xl,x=Math.cos(s)*d,T=Math.sin(s)*d,w=Math.sin(s-c)*-f,E=Math.cos(s-c)*f,c&&(u*=xl,M=Math.tan(c-u),M=Math.sqrt(1+M*M),w*=M,E*=M,u&&(M=Math.tan(u),M=Math.sqrt(1+M*M),x*=M,T*=M)),x=Zt(x),T=Zt(T),w=Zt(w),E=Zt(E)):(x=d,E=f,T=w=0),(v&&!~(o+"").indexOf("px")||S&&!~(l+"").indexOf("px"))&&(v=wr(h,"x",o,"px"),S=wr(h,"y",l,"px")),(g||p||y||m)&&(v=Zt(v+g-(g*x+p*w)+y),S=Zt(S+p-(g*T+p*E)+m)),(i||r)&&(M=h.getBBox(),v=Zt(v+i/100*M.width),S=Zt(S+r/100*M.height)),M="matrix("+x+","+T+","+w+","+E+","+v+","+S+")",h.setAttribute("transform",M),b&&(h.style[It]=M)},V5=function(t,n,a,i,r){var o=360,l=mn(r),s=parseFloat(r)*(l&&~r.indexOf("rad")?io:1),c=s-i,u=i+c+"deg",d,f;return l&&(d=r.split("_")[1],d==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),d==="cw"&&c<0?c=(c+o*Dx)%o-~~(c/o)*o:d==="ccw"&&c>0&&(c=(c-o*Dx)%o-~~(c/o)*o)),t._pt=f=new Hn(t._pt,n,a,i,c,C5),f.e=u,f.u="deg",t._props.push(a),f},Gx=function(t,n){for(var a in n)t[a]=n[a];return t},j5=function(t,n,a){var i=Gx({},a._gsap),r="perspective,force3D,transformOrigin,svgOrigin",o=a.style,l,s,c,u,d,f,h,g;i.svg?(c=a.getAttribute("transform"),a.setAttribute("transform",""),o[It]=n,l=Js(a,1),Sr(a,It),a.setAttribute("transform",c)):(c=getComputedStyle(a)[It],o[It]=n,l=Js(a,1),o[It]=c);for(s in Oi)c=i[s],u=l[s],c!==u&&r.indexOf(s)<0&&(h=An(c),g=An(u),d=h!==g?wr(a,s,c,g):parseFloat(c),f=parseFloat(u),t._pt=new Hn(t._pt,l,s,d,f-d,R0),t._pt.u=g||0,t._props.push(s));Gx(l,i)};Nn("padding,margin,Width,Radius",function(e,t){var n="Top",a="Right",i="Bottom",r="Left",o=(t<3?[n,a,i,r]:[n+r,n+a,i+a,i+r]).map(function(l){return t<2?e+l:"border"+l+e});Tf[t>1?"border"+e:e]=function(l,s,c,u,d){var f,h;if(arguments.length<4)return f=o.map(function(g){return zi(l,g,c)}),h=f.join(" "),h.split(f[0]).length===5?f[0]:h;f=(u+"").split(" "),h={},o.forEach(function(g,p){return h[g]=f[p]=f[p]||f[(p-1)/2|0]}),l.init(s,h,d)}});var B0={name:"css",register:L0,targetTest:function(t){return t.style&&t.nodeType},init:function(t,n,a,i,r){var o=this._props,l=t.style,s=a.vars.startAt,c,u,d,f,h,g,p,y,m,b,v,S,x,T,w,E,M;k0||L0(),this.styles=this.styles||qx(t),E=this.styles.props,this.tween=a;for(p in n)if(p!=="autoRound"&&(u=n[p],!(ea[p]&&S0(p,n,a,i,t,r)))){if(h=typeof u,g=Tf[p],h==="function"&&(u=u.call(a,i,t,r),h=typeof u),h==="string"&&~u.indexOf("random(")&&(u=bl(u)),g)g(this,t,p,u,a)&&(w=1);else if(p.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(p)+"").trim(),u+="",Di.lastIndex=0,Di.test(c)||(y=An(c),m=An(u),m?y!==m&&(c=wr(t,p,c,m)+m):y&&(u+=y)),this.add(l,"setProperty",c,u,i,r,0,0,p),o.push(p),E.push(p,0,l[p]);else if(h!=="undefined"){if(s&&p in s?(c=typeof s[p]=="function"?s[p].call(a,i,t,r):s[p],mn(c)&&~c.indexOf("random(")&&(c=bl(c)),An(c+"")||c==="auto"||(c+=aa.units[p]||An(zi(t,p))||""),(c+"").charAt(1)==="="&&(c=zi(t,p))):c=zi(t,p),f=parseFloat(c),b=h==="string"&&u.charAt(1)==="="&&u.substr(0,2),b&&(u=u.substr(2)),d=parseFloat(u),p in ri&&(p==="autoAlpha"&&(f===1&&zi(t,"visibility")==="hidden"&&d&&(f=0),E.push("visibility",0,l.visibility),xr(this,l,"visibility",f?"inherit":"hidden",d?"inherit":"hidden",!d)),p!=="scale"&&p!=="transform"&&(p=ri[p],~p.indexOf(",")&&(p=p.split(",")[0]))),v=p in Oi,v){if(this.styles.save(p),M=u,h==="string"&&u.substring(0,6)==="var(--"){if(u=ya(t,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var A=t.style.perspective;t.style.perspective=u,u=ya(t,"perspective"),A?t.style.perspective=A:Sr(t,"perspective")}d=parseFloat(u)}if(S||(x=t._gsap,x.renderTransform&&!n.parseTransform||Js(t,n.parseTransform),T=n.smoothOrigin!==!1&&x.smooth,S=this._pt=new Hn(this._pt,l,It,0,1,x.renderTransform,x,0,-1),S.dep=1),p==="scale")this._pt=new Hn(this._pt,x,"scaleY",x.scaleY,(b?eo(x.scaleY,b+d):d)-x.scaleY||0,R0),this._pt.u=0,o.push("scaleY",p),p+="X";else if(p==="transformOrigin"){E.push(ia,0,l[ia]),u=X5(u),x.svg?D0(t,u,0,T,0,this):(m=parseFloat(u.split(" ")[2])||0,m!==x.zOrigin&&xr(this,x,"zOrigin",x.zOrigin,m),xr(this,l,p,Ef(c),Ef(u)));continue}else if(p==="svgOrigin"){D0(t,u,1,T,0,this);continue}else if(p in Yx){V5(this,x,p,f,b?eo(f,b+u):u);continue}else if(p==="smoothOrigin"){xr(this,x,"smooth",x.smooth,u);continue}else if(p==="force3D"){x[p]=u;continue}else if(p==="transform"){j5(this,u,t);continue}}else p in l||(p=Sl(p)||p);if(v||(d||d===0)&&(f||f===0)&&!R5.test(u)&&p in l)y=(c+"").substr((f+"").length),d||(d=0),m=An(u)||(p in aa.units?aa.units[p]:y),y!==m&&(f=wr(t,p,c,m)),this._pt=new Hn(this._pt,v?x:l,p,f,(b?eo(f,b+d):d)-f,!v&&(m==="px"||p==="zIndex")&&n.autoRound!==!1?k5:R0),this._pt.u=m||0,v&&M!==u?(this._pt.b=c,this._pt.e=M,this._pt.r=D5):y!==m&&m!=="%"&&(this._pt.b=c,this._pt.r=L5);else if(p in l)q5.call(this,t,p,c,b?b+u:u);else if(p in t)this.add(t,p,c||t[p],b?b+u:u,i,r);else if(p!=="parseTransform"){vf(p,u);continue}v||(p in l?E.push(p,0,l[p]):typeof t[p]=="function"?E.push(p,2,t[p]()):E.push(p,1,c||t[p])),o.push(p)}}w&&A0(this)},render:function(t,n){if(n.tween._time||!z0())for(var a=n._pt;a;)a.r(t,a.d),a=a._next;else n.styles.revert()},get:zi,aliases:ri,getSetter:function(t,n,a){var i=ri[n];return i&&i.indexOf(",")<0&&(n=i),n in Oi&&n!==ia&&(t._gsap.x||zi(t,"x"))?a&&Lx===a?n==="scale"?B5:F5:(Lx=a||{})&&(n==="scale"?P5:G5):t.style&&!bf(t.style[n])?z5:~n.indexOf("-")?O5:wf(t,n)},core:{_removeProperty:Sr,_getMatrix:F0}};Fn.utils.checkPrefix=Sl;Fn.core.getStyleSaver=qx;(function(e,t,n,a){var i=Nn(e+","+t+","+n,function(r){Oi[r]=1});Nn(t,function(r){aa.units[r]="deg",Yx[r]=1}),ri[i[13]]=e+","+t,Nn(a,function(r){var o=r.split(":");ri[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Nn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(e){aa.units[e]="px"});Fn.registerPlugin(B0);var qn=Fn.registerPlugin(B0)||Fn,$_=qn.core.Tween;function Kx(e){let t=e.ownerDocument.defaultView.matchMedia("(prefers-reduced-motion: reduce)"),n=qn.context(()=>{},e),a,i,r=typeof IntersectionObserver>"u",o=!1,l=!1;delete e.dataset.orbEntered;let s=()=>{a?.disconnect(),i?.disconnect(),e.ownerDocument.removeEventListener("visibilitychange",u)},c=()=>{l||(o=!0,s(),e.dataset.orbEntered="true",n.revert())};function u(){l||o||!r||e.dataset.flowReady!=="true"||e.ownerDocument.visibilityState==="hidden"||(o=!0,s(),n.add(()=>{qn.to(e,{"--agent-entrance-scale":1,opacity:1,duration:1.2,delay:.15,ease:"power4.out",onComplete:c})}))}let d=()=>{t.matches&&c()};return t.matches?c():(n.add(()=>{qn.set(e,{"--agent-entrance-scale":.08,opacity:0})}),i=new MutationObserver(u),i.observe(e,{attributes:!0,attributeFilter:["data-flow-ready"]}),r||(a=new IntersectionObserver(([f])=>{r=f?.isIntersecting??!1,u()},{threshold:.15}),a.observe(e)),e.ownerDocument.addEventListener("visibilitychange",u),t.addEventListener("change",d),u()),()=>{l=!0,s(),t.removeEventListener("change",d),n.revert(),delete e.dataset.orbEntered}}var Qx=Ye(vt(),1),{state:fR,thinkingAnimation:dR,searchingAnimation:hR,intensity:mR,preserveWhites:pR,animateEntrance:gR,...K5}=hr,Mf=(0,Xn.forwardRef)(function({state:t,thinkingAnimation:n,searchingAnimation:a,searchingCurve:i,intensity:r=1,preserveWhites:o=!0,audioLevel:l=.55,getAudioLevel:s,animateEntrance:c=hr.animateEntrance,shape:u,interactive:d,preset:f,className:h="","aria-label":g,...p},y){let m=By(t),b=Py(n),v=Gy(a),S=(0,Xn.useRef)(null),x=(0,Xn.useRef)(null),T=(0,Xn.useRef)({state:m,thinkingAnimation:b,searchingAnimation:v,searchingCurve:i,intensity:r,preserveWhites:o,audioLevel:l,getAudioLevel:s});T.current={state:m,thinkingAnimation:b,searchingAnimation:v,searchingCurve:i,intensity:r,preserveWhites:o,audioLevel:l,getAudioLevel:s};let w=(0,Xn.useMemo)(()=>Hy(()=>({state:T.current.state,thinkingAnimation:T.current.thinkingAnimation,searchingAnimation:T.current.searchingAnimation,searchingCurve:T.current.searchingCurve,intensity:T.current.intensity,preserveWhites:T.current.preserveWhites,audioLevel:T.current.getAudioLevel?.()??x.current??T.current.audioLevel})),[]),E=(0,Xn.useMemo)(()=>({fragment:qy,uniformNames:Xy,uniforms:w.uniforms}),[w]);return(0,Xn.useImperativeHandle)(y,()=>({setAudioLevel(M){x.current=Ps(M),S.current?.invalidate()},reset(){w.reset(),S.current?.reset()}}),[w]),(0,Xn.useEffect)(()=>{let M=S.current?.element;if(c&&M)return Kx(M)},[c]),(0,Xn.useEffect)(()=>{x.current=null,S.current?.invalidate()},[l]),(0,Xn.useEffect)(()=>{S.current?.invalidate()},[m,b,v,i,r,o,s]),(0,Qx.jsx)(of,{ref:S,...K5,...f?Gs[f]:{},...p,interactive:!1,shape:"circle",className:`fluid-agent-orb${c?" fluid-agent-orb--entrance":""} ${h}`.trim(),"aria-label":g??`AI assistant: ${Xm[m]}`,"data-state":m,onFrame:w.frame,materialAnimation:E})});var _n=Ye(fn(),1);var Q5=`#version 300 es
precision highp float;
uniform float uSeed, uPixelRatio;
out vec4 color;
vec4 randomMote(vec2 p) {
  vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)+uSeed*.013);
  q+=dot(q,q.yzx+33.33);
  return fract(vec4((q.x+q.y)*q.z,(q.x+q.z)*q.y,(q.y+q.z)*q.x,q.x*q.y*q.z)*vec4(1.,1.13,1.37,1.71));
}
void main() {
  const float spacing=1.15;
  vec2 pixels=gl_FragCoord.xy/uPixelRatio, home=floor(pixels/spacing);
  float exposure=0.;
  for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++) {
    vec2 cell=home+vec2(x,y);
    vec4 r=randomMote(cell);
    vec2 offset=pixels-(cell+r.xy)*spacing;
    float angle=r.w*6.2831853;
    vec2 local=mat2(cos(angle),-sin(angle),sin(angle),cos(angle))*offset;
    vec2 radius=mix(vec2(.22,.27),vec2(.31,.40),r.zw);
    // Integrate approximately over a device pixel rather than enlarging noise
    // texels. Conserved energy gives soft footprints at both DPR 1 and 2.
    vec2 filtered=sqrt(radius*radius+vec2(1./(12.*uPixelRatio*uPixelRatio)));
    float energy=(radius.x*radius.y)/(filtered.x*filtered.y);
    vec2 distance=local/filtered;
    float peak=.3+.65*r.z;
    exposure+=exp(-.5*dot(distance,distance))*peak*energy;
  }
  float grain=1.-exp(-2.2*exposure);
  color=vec4(grain,0.,0.,1.);
}`;function Zx(e,t,n){let a=e.createProgram(),i=e.createTexture(),r=e.createFramebuffer(),o=[],l,s,c,u,d=()=>{for(let f of o)e.deleteShader(f);e.deleteProgram(a),e.deleteTexture(i),e.deleteFramebuffer(r)};try{if(!a||!i||!r)throw new Error("Grain cache unavailable");for(let[g,p]of[[e.VERTEX_SHADER,t],[e.FRAGMENT_SHADER,Q5]]){let y=e.createShader(g);if(!y)throw new Error("Grain shader unavailable");if(o.push(y),e.shaderSource(y,p),e.compileShader(y),!e.getShaderParameter(y,e.COMPILE_STATUS))throw new Error(e.getShaderInfoLog(y)??"Grain compilation failed");e.attachShader(a,y)}if(e.linkProgram(a),!e.getProgramParameter(a,e.LINK_STATUS))throw new Error(e.getProgramInfoLog(a)??"Grain linking failed");let f=e.getUniformLocation(a,"uSeed"),h=e.getUniformLocation(a,"uPixelRatio");return e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,i),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texImage2D(e.TEXTURE_2D,0,e.R8,1,1,0,e.RED,e.UNSIGNED_BYTE,null),{prepare(g,p,y,m,b){if(!(!b||l===g&&s===p&&Object.is(c,y)&&Object.is(u,m))){if(e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,i),e.texImage2D(e.TEXTURE_2D,0,e.R8,g,p,0,e.RED,e.UNSIGNED_BYTE,null),e.bindFramebuffer(e.FRAMEBUFFER,r),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,i,0),e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw e.bindFramebuffer(e.FRAMEBUFFER,null),new Error("Grain framebuffer unavailable");e.useProgram(a),e.bindBuffer(e.ARRAY_BUFFER,n),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.viewport(0,0,g,p),e.uniform1f(f,m),e.uniform1f(h,y),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),l=g,s=p,c=y,u=m}},destroy:d}}catch(f){throw d(),f}}function Jx(e,t,n,a){let i=document.createElement("canvas");i.width=Math.max(1,Math.round(e*n)),i.height=Math.max(1,Math.round(t*n));let r=i.getContext("2d");if(!r)return i;let o=r.createImageData(i.width,i.height),l=new Float32Array(i.width*i.height),s=(Math.round(a)^2654435769)>>>0,c=()=>(s^=s<<13,s^=s>>>17,s^=s<<5,(s>>>0)/4294967296),u=new Float32Array(16);for(let d=0;d<t;d+=1.15)for(let f=0;f<e;f+=1.15){let h=(f+c()*1.15)*n,g=(d+c()*1.15)*n,p=(.22+.09*c())*n,y=(.27+.13*c())*n,m=Math.sqrt(p*p+1/12),b=Math.sqrt(y*y+1/12),v=(.3+.65*c())*p*y/(m*b),S=Math.max(0,Math.floor(h-3*m)),x=Math.min(i.width-1,Math.ceil(h+3*m)),T=Math.max(0,Math.floor(g-3*b)),w=Math.min(i.height-1,Math.ceil(g+3*b));for(let E=S;E<=x;E++){let M=(E+.5-h)/m;u[E-S]=Math.exp(-.5*M*M)}for(let E=T;E<=w;E++){let M=(E+.5-g)/b,A=v*Math.exp(-.5*M*M);for(let G=S;G<=x;G++)l[E*i.width+G]+=A*u[G-S]}}for(let d=0;d<l.length;d++)o.data[d*4]=o.data[d*4+1]=o.data[d*4+2]=255,o.data[d*4+3]=Math.round(255*(1-Math.exp(-2.2*l[d])));return r.putImageData(o,0,0),i}function P0(e,t){let n=l=>e[t?(l+e.length)%e.length:Math.max(0,Math.min(e.length-1,l))],a=(l,s,c)=>({x:(l.x+4*s.x+c.x)/6,y:(l.y+4*s.y+c.y)/6}),i=t?0:-1,r=a(n(i-1),n(i),n(i+1)),o=[];for(let l=i;l<e.length;l++){let s=n(l),c=n(l+1),u=n(l+2);o.push({control1:{x:(2*s.x+c.x)/3,y:(2*s.y+c.y)/3},control2:{x:(s.x+2*c.x)/3,y:(s.y+2*c.y)/3},end:a(s,c,u)})}return{start:r,segments:o}}function $x(e,t,n,a,i=wl(a)){let r=(Math.round(a)*.61803398875%1+1)%1*Math.PI*2,o=u=>e.points[e.closed?(u+e.points.length)%e.points.length:Math.max(0,Math.min(e.points.length-1,u))],l=e.points.map((u,d)=>{let f=o(d-1),h=o(d+1),g=Math.hypot(h.x-f.x,h.y-f.y);return{x:g>1e-8?-(h.y-f.y)/g:0,y:g>1e-8?(h.x-f.x)/g:0}}),s=e.points.map((u,d)=>{let f=o(d-1),h=o(d+1),g=h.x-f.x,p=h.y-f.y,y=Math.hypot(g,p);if(y<1e-8)return{cosine:{x:0,y:0},sine:{x:0,y:0}};let m=-p/y,b=g/y,v=u.x-f.x,S=u.y-f.y,x=h.x-u.x,T=h.y-u.y,w=Math.abs(v*T-S*x),E=w<1e-8?1/0:Math.hypot(v,S)*Math.hypot(x,T)*y/(2*w),M=u.x/t,A=u.y/t,G=2/t,C=(i(M+m*G,A+b*G,0,n)-i(M-m*G,A-b*G,0,n))/(2*G),B=-t*C/(C*C+.25),k=(.11+.02*n)*(.7+.3*Math.cos(.6*M-.4*A+r)),F=.035*Math.sin(.3*M+.55*A+r+.7),Y=Math.abs(B)*(Math.abs(k)+2*Math.abs(F)),H=Math.min(t*.14,E*.22);for(let N=0;N<e.points.length;N++){let le=Math.abs(d-N);if(e.closed&&(le=Math.min(le,e.points.length-le)),le<5||m*l[N].x+b*l[N].y>-.7)continue;let $=e.points[N];H=Math.min(H,.18*Math.hypot(u.x-$.x,u.y-$.y))}let K=Y>0?Math.min(1,H/Y):0,oe=B*k*K,I=B*F*K;return{cosine:{x:m*I,y:b*I},sine:{x:m*oe,y:b*oe}}}),c=Math.max(4,Math.min(18,Math.round(2*(t*.035/8)**2)));for(let u=0;u<c;u++)s=s.map((d,f)=>{if(!e.closed&&(f===0||f===s.length-1))return d;let h=s[(f+s.length-1)%s.length],g=s[(f+1)%s.length];return{cosine:{x:(h.cosine.x+2*d.cosine.x+g.cosine.x)/4,y:(h.cosine.y+2*d.cosine.y+g.cosine.y)/4},sine:{x:(h.sine.x+2*d.sine.x+g.sine.x)/4,y:(h.sine.y+2*d.sine.y+g.sine.y)/4}}});return{rest:P0(e.points,e.closed),cosine:P0(s.map(u=>u.cosine),e.closed),sine:P0(s.map(u=>u.sine),e.closed)}}function U0(e,t,n=0){let a=[],i=0,r=!1,o=(t??0)+n,l=(c,u,d)=>[c.x,c.y,u.x,u.y,d.x,d.y],s=(c,u)=>{let d=(b,v)=>b.map((S,x)=>S+(v[x]-S)*u),f=d(c[0],c[1]),h=d(c[1],c[2]),g=d(c[2],c[3]),p=d(f,h),y=d(h,g),m=d(p,y);return[[c[0],f,p,m],[m,y,g,c[3]]]};for(let c=0;c<e.rest.segments.length;c++){let u=[l(c?e.rest.segments[c-1].end:e.rest.start,c?e.cosine.segments[c-1].end:e.cosine.start,c?e.sine.segments[c-1].end:e.sine.start),...["control1","control2","end"].map(m=>l(e.rest.segments[c][m],e.cosine.segments[c][m],e.sine.segments[c][m]))];if(t===void 0){a.push(...u.flat(),c===0?1:0);continue}let d=[0],f=u[0];for(let m=1;m<=16;m++){let b=m/16,v=1-b,S=[0,1].map(x=>v**3*u[0][x]+3*v*v*b*u[1][x]+3*v*b*b*u[2][x]+b**3*u[3][x]);d.push(d.at(-1)+Math.hypot(S[0]-f[0],S[1]-f[1])),f=S}let h=d.at(-1),g=m=>{if(m>=h)return 1;let b=1;for(;d[b]<m;)b++;return(b-1+(m-d[b-1])/Math.max(1e-12,d[b]-d[b-1]))/16},p=0,y=0;for(;p<h-1e-9;){let m=(i+p+1e-9)%o,b=m<t,v=(b?t:o)-m,S=Math.min(h,p+v),x=g(S);if(b){let T=x===1?u:s(u,x)[0],w=y===0?T:s(T,y/x)[1];a.push(...w.flat(),r?0:1)}r=b,p=S,y=x}i+=h}return new Float64Array(a)}function e2(e,t,n,a=n){let i=[0],r=e.length+(t?1:0);for(let f=1;f<r;f++){let h=e[f-1],g=e[f%e.length];i.push(i[f-1]+Math.hypot(g.x-h.x,g.y-h.y))}let o=i.at(-1);if(o<.01)return e;let l=Math.max(t?8:2,Math.ceil(o/n)),s=[],c=1;for(let f=0;f<l+(t?0:1);f++){let h=f/l*o;for(;c<i.length-1&&i[c]<h;)c++;let g=e[c-1],p=e[c%e.length],y=(h-i[c-1])/Math.max(1e-10,i[c]-i[c-1]);s.push({x:g.x+(p.x-g.x)*y,y:g.y+(p.y-g.y)*y})}let u=s,d=Math.max(2,Math.min(128,Math.round(2*(a/n)**2)));for(let f=0;f<d;f++)u=u.map((h,g,p)=>{if(!t&&(g===0||g===p.length-1))return h;let y=p[(g+p.length-1)%p.length],m=p[(g+1)%p.length];return{x:(y.x+2*h.x+m.x)/4,y:(y.y+2*h.y+m.y)/4}});return u}var G0=e=>e*e*e*(e*(e*6-15)+10),$s=(e,t,n)=>e+(t-e)*n;function wl(e){let t=new Uint8Array(512),n=Array.from({length:256},(T,w)=>w),a=(Math.round(e)^2654435769)>>>0,i=()=>{a+=1831565813;let T=Math.imul(a^a>>>15,a|1);return T^=T+Math.imul(T^T>>>7,T|61),((T^T>>>14)>>>0)/4294967296};for(let T=255;T>0;T--){let w=Math.floor(i()*(T+1));[n[T],n[w]]=[n[w],n[T]]}for(let T=0;T<512;T++)t[T]=n[T&255];let r=new Float64Array(256),o=new Float64Array(256);for(let T=0;T<256;T++){let w=i()*Math.PI*2;r[T]=Math.cos(w),o[T]=Math.sin(w)}let l=(T,w,E,M,A)=>{let G=r[T],C=o[T];return(G*M-C*A)*w+(G*A+C*M)*E},s=(T,w,E,M)=>{let A=Math.floor(T),G=Math.floor(w),C=T-A,B=w-G,k=t[A&255]+(G&255),F=t[A+1&255]+(G&255);return $s($s(l(t[k],C,B,E,M),l(t[F],C-1,B,E,M),G0(C)),$s(l(t[k+1],C,B-1,E,M),l(t[F+1],C-1,B-1,E,M),G0(C)),G0(B))},c=T=>{let w=.3*Math.sin(T),E=.3*Math.cos(T);return[Math.cos(w),Math.sin(w),Math.cos(E),Math.sin(E)]},u=NaN,d=0,f=c(0),h=c(.7),g=c(-1.3),p=0,y=0,m=0,b=0,v=0,S=0,x=(T,w,E)=>.96*s(T,w,E[0],E[1])+.12*s(.8*T-.6*w+29,.6*T+.8*w-17,E[2],E[3]);return(T,w,E,M)=>{E!==u&&(u=E,d=(E+18)*.02%(Math.PI*2),f=c(d),h=c(d+.7),g=c(d-1.3),p=Math.cos(d),y=Math.sin(d),m=Math.cos(2*d),b=Math.sin(2*d),v=.32*(m-1),S=.32*b);let A=1.25,G=.23*M,C=0,B=0;for(let k=0;k<2;k++){let F=T*A+C+17*k,Y=w*A+B-9*k,H=k?m:p,K=k?b:y;C=G*x(F+.55*H,Y+.55*K,k?h:f),B=G*x(.6*F-.8*Y-13-.42*H,.8*F+.6*Y+8-.42*K,g)}return 1.6*x(T*A+C+v,w*A+B+S,f)}}function Af(e,t,n,a,i,r){let o=[],l=a/(t-1),s=i/(n-1),c=(t-1)*n,u=1/r,d=new Float32Array((t-1)*(n-1)*2);for(let f=0;f<n-1;f++)for(let h=0;h<t-1;h++){let g=f*t+h,p=e[g],y=e[g+1],m=e[g+t+1],b=e[g+t],v=(f*(t-1)+h)*2;d[v]=Math.min(p,y,m,b),d[v+1]=Math.max(p,y,m,b)}for(let f=-Math.ceil(r);f<=Math.ceil(r);f++){let h=f*u+.037,g=new Map,p=(b,v)=>{g.get(b).neighbors.push(v),g.get(v).neighbors.push(b)};for(let b=0;b<n-1;b++)for(let v=0;v<t-1;v++){let S=(b*(t-1)+v)*2;if(h<=d[S]||h>d[S+1])continue;let x=b*t+v,T=[e[x],e[x+1],e[x+t+1],e[x+t]],w=[b*(t-1)+v,c+b*t+v+1,(b+1)*(t-1)+v,c+b*t+v],E=[[v,b],[v+1,b],[v+1,b+1],[v,b+1]],M=[];for(let A=0;A<4;A++){let G=(A+1)%4;if(T[A]>=h==T[G]>=h)continue;let C=w[A];if(M.push(C),!g.has(C)){let B=(h-T[A])/(T[G]-T[A]);g.set(C,{point:{x:$s(E[A][0],E[G][0],B)*l,y:$s(E[A][1],E[G][1],B)*s},neighbors:[]})}}M.length===2?p(M[0],M[1]):M.length===4&&((T[0]-h)*(T[2]-h)-(T[1]-h)*(T[3]-h)>=0?(p(M[0],M[1]),p(M[2],M[3])):(p(M[0],M[3]),p(M[1],M[2])))}let y=new Set,m=b=>{let v=[],S=b,x=!1;for(;S!==void 0&&!y.has(S);){y.add(S);let T=g.get(S);if(v.push(T.point),v.length>2&&T.neighbors.includes(b)){x=!0;break}S=T.neighbors.find(w=>!y.has(w))}if(v.length>2){if(x){let T=0;for(let w=0;w<v.length;w++){let E=v[w],M=v[(w+1)%v.length];T+=E.x*M.y-M.x*E.y}T<0&&v.reverse()}o.push({points:v,closed:x,level:f})}};for(let[b,v]of g)v.neighbors.length===1&&!y.has(b)&&m(b);for(let b of g.keys())y.has(b)||m(b)}return o}var N0=`mat2 warpJacobian;
vec2 pointerWarp(vec2 point, float strength) {
  warpJacobian=mat2(1.);
  if(uStampCount==0||strength==0.) return point;
  vec2 toPointer=point-uStamps[0].xy;
  float spread=uPointerRadius*uPointerRadius, distance2=dot(toPointer,toPointer);
  // Beyond three radii the pointer moves the terrain by under 1e-4.
  if(distance2>9.*spread) return point;
  float weight=strength*uStamps[0].z*exp(-distance2/spread);
  warpJacobian=mat2(1.-weight)+outerProduct(toPointer,toPointer)*(2.*weight/spread);
  return point-weight*toPointer;
}
`,t2=`#version 300 es
layout(location=0) in vec2 aPosition;
void main() { gl_Position = vec4(aPosition, 0., 1.); }`,Z5=`#version 300 es
precision highp float;
precision highp sampler2D;
precision highp sampler2DArray;
uniform sampler2D uHeight, uGrain;
uniform sampler2DArray uCuts;
uniform vec2 uGrid, uExtent, uCanvasSize;
uniform float uGrainAmount;
uniform float uGradientDiffusion;
uniform float uMargin, uRatio, uCosine, uSine, uDensity, uWidth, uOpacity;
uniform float uDashLength, uDashGap;
uniform vec4 uStamps[1];
uniform highp int uStampCount;
uniform float uPointerRadius, uPointerLift, uHoverTime;
uniform highp int uHoverEffect;
uniform vec2 uPointerDrag;
uniform int uStyle, uLevelOffset, uLayers[41], uGradientEnabled, uGradientStops;
uniform vec3 uLineColor, uAccentColor, uGradientColors[8];
out vec4 color;
vec4 weights(float t) {
  float t2=t*t, t3=t2*t;
  return vec4(1.-3.*t+3.*t2-t3, 4.-6.*t2+3.*t3, 1.+3.*t+3.*t2-3.*t3, t3)/6.;
}
// Four hardware bilinear taps evaluate a tensor cubic B-spline exactly.
// The height and its first two spatial derivatives stay continuous at cells.
vec3 surface(vec2 uv) {
  vec2 p=uv*(uGrid-1.), cell=floor(p), f=fract(p);
  vec4 x=weights(f.x), y=weights(f.y);
  vec2 gx=vec2(x.x+x.y,x.z+x.w), gy=vec2(y.x+y.y,y.z+y.w);
  vec2 px=cell.x+vec2(-1.+x.y/gx.x,1.+x.w/gx.y);
  vec2 py=cell.y+vec2(-1.+y.y/gy.x,1.+y.w/gy.y);
  vec3 a=texture(uHeight,(vec2(px.x,py.x)+.5)/uGrid).rgb;
  vec3 b=texture(uHeight,(vec2(px.y,py.x)+.5)/uGrid).rgb;
  vec3 c=texture(uHeight,(vec2(px.x,py.y)+.5)/uGrid).rgb;
  vec3 d=texture(uHeight,(vec2(px.y,py.y)+.5)/uGrid).rgb;
  return mix(mix(a,b,gx.y),mix(c,d,gx.y),gy.y);
}
// Reconstruct the material phase smoothly too; bilinear derivatives would
// make cut strength flicker at atlas texel boundaries during deformation.
vec2 cutPhase(vec2 uv, float layer) {
  vec2 grid=vec2(textureSize(uCuts,0).xy), p=uv*grid-.5;
  vec2 cell=floor(p), f=fract(p);
  vec4 x=weights(f.x), y=weights(f.y);
  vec2 gx=vec2(x.x+x.y,x.z+x.w), gy=vec2(y.x+y.y,y.z+y.w);
  vec2 px=cell.x+vec2(-1.+x.y/gx.x,1.+x.w/gx.y);
  vec2 py=cell.y+vec2(-1.+y.y/gy.x,1.+y.w/gy.y);
  vec2 a=texture(uCuts,vec3((vec2(px.x,py.x)+.5)/grid,layer)).rg;
  vec2 b=texture(uCuts,vec3((vec2(px.y,py.x)+.5)/grid,layer)).rg;
  vec2 c=texture(uCuts,vec3((vec2(px.x,py.y)+.5)/grid,layer)).rg;
  vec2 d=texture(uCuts,vec3((vec2(px.y,py.y)+.5)/grid,layer)).rg;
  return mix(mix(a,b,gx.y),mix(c,d,gx.y),gy.y)*2.-1.;
}
vec3 elevationColor(float height) {
  float intervals=float(uGradientStops-1);
  if (uGradientDiffusion<=0.) {
    float position=height*intervals;
    int segment=min(int(floor(position)),uGradientStops-2);
    return mix(uGradientColors[segment],uGradientColors[segment+1],
      smoothstep(0.,1.,position-float(segment)));
  }
  // Widen transitions in elevation space. Their overlapping weights blend
  // neighboring colors while retaining the exact terrain and contour height.
  float halfWidth=(1.+3.*uGradientDiffusion)/intervals*.5;
  vec3 terrain=uGradientColors[0];
  for (int i=0; i<7; i++) {
    if (i>=uGradientStops-1) break;
    float center=(float(i)+.5)/intervals;
    terrain+=(uGradientColors[i+1]-uGradientColors[i])
      *smoothstep(center-halfWidth,center+halfWidth,height);
  }
  return terrain;
}
void main() {
  // Canvas coordinates are top-down; the cached terrain covers overscan too.
  vec2 pixels=vec2(gl_FragCoord.x/uRatio, (uExtent.y-2.*uMargin)-gl_FragCoord.y/uRatio);
  // The pointer reshapes the contours; heights and colors follow. Every
  // effect fades with distance and none can fold the terrain over itself.
  float raise=0.;
  if(uStampCount>0) {
    vec2 toPointer=pixels-uStamps[0].xy;
    float spread=uPointerRadius*uPointerRadius, distance2=dot(toPointer,toPointer);
    if(distance2<9.*spread) {
      float weight=uStamps[0].z*exp(-distance2/spread);
      if(uHoverEffect==1) {
        // Swirl: rotate about the pointer. Distances are kept, so no folds.
        float angle=uPointerLift*2.*weight, c=cos(angle), s=sin(angle);
        pixels=uStamps[0].xy+mat2(c,s,-s,c)*toPointer;
      } else if(uHoverEffect==2) {
        // Ripple: waves travel outward; small amplitude per wavelength.
        float distance=sqrt(distance2);
        float wave=sin(6.2831853*distance/(uPointerRadius*.6)-uHoverTime*4.);
        pixels-=uPointerLift*.09*uPointerRadius*wave*weight*toPointer/max(distance,.001);
      } else if(uHoverEffect==3) {
        // Rings: a hill under the pointer adds concentric contours.
        raise=uPointerLift*weight;
      } else if(uHoverEffect==4) {
        // Drag: contours follow the pointer's motion, then settle back.
        pixels-=weight*uPointerDrag;
      } else {
        // Spread: contours move away from the pointer.
        pixels-=uPointerLift*weight*toPointer;
      }
    }
  }
  vec2 uv=(pixels+uMargin)/uExtent;
  vec3 h=surface(uv);
  float altitude=h.x+h.y*uCosine+h.z*uSine+raise;
  float elevation=(altitude-.037)*uDensity;
  float level=floor(elevation+.5);
  vec2 slope=vec2(dFdx(elevation),dFdy(elevation));
  float gradient=max(length(slope),.00001);
  float distance=abs(elevation-level)/gradient;
  bool major=mod(abs(level),4.)<.5;
  float width=uWidth*uRatio;
  float ink=1.-smoothstep(max(0.,width*.5-.6),width*.5+.6,distance);
  bool broken=uStyle==2 || (uStyle==1 && major);
  if (broken) {
    int index=clamp(int(level)+uLevelOffset,0,40);
    int layer=uLayers[index];
    float period=uDashLength+uDashGap;
    float arc;
    vec2 arcGradient;
    float phaseQuality=1.;
    if (layer>=0) {
      vec2 phase=cutPhase(uv,float(layer));
      arc=atan(phase.y,phase.x)*period/6.28318530718;
      // Differentiate the complex phase, avoiding atan's wrap discontinuity.
      vec2 dx=dFdx(phase), dy=dFdy(phase);
      arcGradient=vec2(phase.x*dx.y-phase.y*dx.x,phase.x*dy.y-phase.y*dy.x)
        *period/(6.28318530718*max(dot(phase,phase),.001));
      phaseQuality=smoothstep(.15,.5,length(phase));
    } else {
      // New summit levels inherit a fixed material cut pattern as they emerge.
      arc=pixels.x*.70710678+pixels.y*.70710678;
      arcGradient=vec2(.70710678,-.70710678)/uRatio;
    }
    vec2 tangent=vec2(-slope.y,slope.x)/gradient;
    float materialSpeed=abs(dot(arcGradient,tangent))*uRatio;
    // A collapsed rest-coordinate projection must never stretch a small gap
    // into an empty summit arc. Fade unreliable cuts into a continuous stroke.
    // Both gates are spatial and continuous: no clock or moving dash offset.
    float cutStrength=phaseQuality*smoothstep(.45,.75,materialSpeed)
      *(1.-smoothstep(1.6,2.4,materialSpeed));
    float dashDistance=abs(mod(arc+period*.5,period)-period*.5);
    float aa=.55*max(materialSpeed,.7)/uRatio;
    float dash=1.-smoothstep(uDashLength*.5-aa,uDashLength*.5+aa,dashDistance);
    ink*=mix(1.,dash,cutStrength);
  }
  float alpha=ink*uOpacity;
  vec3 pigment=major?uAccentColor:uLineColor;
  float fleck=uGrainAmount>0.?texture(uGrain,gl_FragCoord.xy/uCanvasSize).r:0.;
  float grain=uGrainAmount*fleck;
  float white=uGrainAmount*.7*fleck*fleck*(1.-alpha);
  // The same stationary mote exposure textures the color and the contour ink.
  // Coverage still comes from the smooth elevation field, without a CSS mask.
  if (uGradientEnabled==1) {
    // The same altitude creates the color and the contour. Fixed elevation
    // bounds preserve the palette when density changes, without auto exposure.
    float height=clamp((altitude+.65)/1.3,0.,1.);
    vec3 terrain=elevationColor(height);
    terrain=mix(terrain,vec3(1.),uGrainAmount*.7*fleck*fleck);
    color=vec4(mix(terrain,pigment*(1.-grain*.4),alpha),1.);
  } else {
    color=vec4(pigment*(1.-grain*.4)*alpha+vec3(white),alpha+white);
  }
}`,yn=(e,t,n,a)=>Math.min(n,Math.max(t,Number.isFinite(e)?e:a));function J5(e,t,n,a,i){let r=Math.max(32,Math.min(384,Math.ceil(t/3))),o=Math.max(32,Math.min(384,Math.ceil(n/3))),l=new Map;if(i!=="solid")for(let f of e){if(i==="mixed"&&f.level%4!==0)continue;let h=l.get(f.level)??[];h.push(f),l.set(f.level,h)}let s=[...l.keys()],c=Math.max(1,s.length),u=r*o,d=new Uint8Array(u*c*2);for(let f=0;f<s.length;f++){let h=new Int32Array(u).fill(-1),g=[];for(let p of l.get(s[f])){let y=0,m=p.points.length-(p.closed?0:1);for(let b=0;b<m;b++){let v=p.points[b],S=p.points[(b+1)%p.points.length],x=Math.hypot(S.x-v.x,S.y-v.y),T=Math.max(1,Math.ceil(x/2));for(let w=0;w<T;w++){let E=w/T,M=(v.x+(S.x-v.x)*E)/t*(r-1),A=(v.y+(S.y-v.y)*E)/n*(o-1),G=(y+x*E)/a*Math.PI*2,C=g.length;g.push({x:M,y:A,cosine:Math.cos(G),sine:Math.sin(G)});let B=Math.max(0,Math.min(r-1,Math.round(M))),k=Math.max(0,Math.min(o-1,Math.round(A))),F=k*r+B,Y=h[F];(Y<0||(g[Y].x-B)**2+(g[Y].y-k)**2>(M-B)**2+(A-k)**2)&&(h[F]=C)}y+=x}}for(let p=0;p<2;p++)for(let y of[!0,!1])for(let m=0;m<u;m++){let b=y?m:u-1-m,v=b%r,S=Math.floor(b/r),x=h[b],T=x<0?1/0:(g[x].x-v)**2+(g[x].y-S)**2,w=y?-1:1;for(let E=0;E<4;E++){let M=E===1?0:E===3?-w:w,A=E===0?0:w,G=v+M,C=S+A;if(G<0||G>=r||C<0||C>=o)continue;let B=h[C*r+G];if(B<0)continue;let k=g[B],F=(k.x-v)**2+(k.y-S)**2;F<T&&(x=B,T=F)}h[b]=x}for(let p=0;p<u;p++){let y=g[h[p]];d[(f*u+p)*2]=y?Math.round((y.cosine*.5+.5)*255):255,d[(f*u+p)*2+1]=y?Math.round((y.sine*.5+.5)*255):128}}return{columns:r,rows:o,layers:c,layerLevels:s,data:d}}function n2(e,t,n,a,i){let r=!!a,o=e.getContext("webgl2",{alpha:!0,antialias:!1,premultipliedAlpha:!0,preserveDrawingBuffer:!r,depth:!1,stencil:!1});if(!o)return null;let l=n,s=0,c=0,u=1,d=0,f=0,h=0,g=0,p=!0,y=!1,m=!1,b=[],v=1,S=1,x=0,T=null,w=null,E=null,M=null,A=null,G=null,C=null,B=1,k=1,F=0,Y=null,H=0,K=0,oe=(ve,De)=>{if(!Y||B<2||k<2)return 0;let Pe=Math.min(B-1,Math.max(0,(ve+s/2+x)/v*(B-1))),He=Math.min(k-1,Math.max(0,(c/2-De+x)/S*(k-1))),qe=Math.min(B-2,Math.floor(Pe)),Xe=Math.min(k-2,Math.floor(He)),nt=Pe-qe,st=He-Xe,pt=(kt,cn)=>{let ht=(cn*B+kt)*4;return Y[ht]+Y[ht+1]*H+Y[ht+2]*K},yt=pt(qe,Xe)+(pt(qe+1,Xe)-pt(qe,Xe))*nt,$t=pt(qe,Xe+1)+(pt(qe+1,Xe+1)-pt(qe,Xe+1))*nt;return yt+($t-yt)*st},I=[],N={},le=matchMedia("(prefers-reduced-motion: reduce)"),$=0,D=0,Q=0,de=0,te=0,W=0,Z=0,R=0,q=!1,L=0,U=0,P=new Float32Array(4),re=()=>yn(l.hoverFade??.8,.05,5,.8),pe=()=>ye()===0||te<=.003?0:(P[0]=$,P[1]=D,P[2]=te,P[3]=0,1),ye=()=>yn(l.hover??0,-1.5,.9,0),ee=()=>yn(l.hoverRadius??200,20,1200,200),ne=["spread","swirl","ripple","rings","drag"],be=()=>ne.includes(l.hoverEffect)?l.hoverEffect:"rings",he=()=>ye()!==0&&!y&&!m&&p&&!document.hidden&&s>0&&c>0&&!le.matches&&(Math.abs(te-(q?1:0))+Math.abs(R)>.002||Math.abs(Q-$)+Math.abs(de-D)>.2||Math.abs(W)+Math.abs(Z)>2||!r&&be()==="ripple"&&te>.003),ce=(ve,De,Pe,He,qe)=>{let Xe=2/He,nt=ve-Pe,st=Math.exp(-Xe*qe),pt=(De+Xe*nt)*qe;return[Pe+(nt+pt)*st,(De-Xe*pt)*st]},we=ve=>{let De=L?Math.min(.1,Math.max(0,(ve-L)/1e3)):0;if(L=ve,!De)return;U+=De;let Pe=yn(l.hoverFollow??.16,.01,2,.16),He=re()/2.5;[$,W]=ce($,W,Q,Pe,De),[D,Z]=ce(D,Z,de,Pe,De),[te,R]=ce(te,R,q?1:0,q?Pe:He,De),te=Math.min(1,Math.max(0,te))},Te=ve=>typeof ve=="string"&&/^#(?:[\da-f]{3}|[\da-f]{4}|[\da-f]{6}|[\da-f]{8})$/i.test(ve),se=ve=>[ve.lineColor,ve.accentColor,ve.surfaceColor??"#f4f3f0",ve.backgroundColor,ve.shadowColor??"#000000"].concat(ve.gradientColors??[]).every(Te),Ce=(ve,De)=>{let Pe=document.createElement("span");Pe.style.color=ve,Pe.hidden=!0,t.append(Pe);let He=Pe.style.color?getComputedStyle(Pe).color:De;Pe.remove();let qe=document.createElement("canvas");qe.width=qe.height=1;let Xe=qe.getContext("2d");return Xe?(Xe.fillStyle=He,Xe.fillRect(0,0,1,1),Array.from(Xe.getImageData(0,0,1,1).data.slice(0,3),nt=>nt/255)):[0,0,0]},Ae=Ce(l.lineColor,"#000000"),ze=Ce(l.accentColor,"#000000"),X=l.shadowColor===void 0?null:Ce(l.shadowColor,"#000000"),z=Ce(l.surfaceColor??"#f4f3f0","#f4f3f0"),me=Ce(l.backgroundColor??getComputedStyle(t).backgroundColor,"#ffffff"),j=()=>{let ve=l.gradientColors?.slice(0,8)??[],De=new Float32Array(24);return ve.forEach((Pe,He)=>De.set(Ce(Pe,"#000000"),He*3)),{count:ve.length>=2?ve.length:0,data:De}},ge=j(),xe=(ve,De)=>{let Pe=ve.gradientColors??[],He=De.gradientColors??[],qe=Math.min(8,Pe.length);if(qe!==Math.min(8,He.length))return!1;for(let Xe=0;Xe<qe;Xe++)if(!Te(Pe[Xe])||Pe[Xe]!==He[Xe])return!1;return!0},Me=()=>{G?.destroy(),G=null,A?.destroy(),A=null;for(let ve of I)o.deleteShader(ve);I=[],o.deleteProgram(T),o.deleteBuffer(w),o.deleteTexture(E),o.deleteTexture(M)},fe=()=>{if(w=o.createBuffer(),E=o.createTexture(),!w||!E)throw new Error("Topographic surface resources unavailable");if(o.bindBuffer(o.ARRAY_BUFFER,w),o.bufferData(o.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),o.STATIC_DRAW),!r){if(T=o.createProgram(),M=o.createTexture(),!T||!M)throw new Error("Topographic surface resources unavailable");for(let[De,Pe]of[[o.VERTEX_SHADER,t2],[o.FRAGMENT_SHADER,Z5]]){let He=o.createShader(De);if(!He)throw new Error("Topographic shader unavailable");if(I.push(He),o.shaderSource(He,Pe),o.compileShader(He),!o.getShaderParameter(He,o.COMPILE_STATUS))throw new Error(o.getShaderInfoLog(He)??"Topographic shader compilation failed");o.attachShader(T,He)}if(o.linkProgram(T),!o.getProgramParameter(T,o.LINK_STATUS))throw new Error(o.getProgramInfoLog(T)??"Topographic program linking failed");o.useProgram(T);let ve=o.getAttribLocation(T,"aPosition");o.enableVertexAttribArray(ve),o.vertexAttribPointer(ve,2,o.FLOAT,!1,0,0),N={};for(let De of["uHeight","uGrain","uCanvasSize","uGrainAmount","uCuts","uGrid","uExtent","uMargin","uRatio","uCosine","uSine","uDensity","uWidth","uOpacity","uDashLength","uDashGap","uStyle","uLevelOffset","uLayers[0]","uLineColor","uAccentColor","uGradientEnabled","uGradientStops","uGradientDiffusion","uGradientColors[0]","uStamps[0]","uStampCount","uPointerRadius","uPointerLift","uHoverTime","uHoverEffect","uPointerDrag"])N[De]=o.getUniformLocation(T,De);o.uniform1i(N.uHeight,0),o.uniform1i(N.uGrain,2),o.uniform1i(N.uCuts,1)}o.pixelStorei(o.UNPACK_ALIGNMENT,1),A=Zx(o,t2,w)},Fe=()=>{if(r)return;let ve=J5(b,v,S,yn(l.dashLength,1,50,7)+yn(l.dashGap,1,50,8),l.lineStyle);o.activeTexture(o.TEXTURE1),o.bindTexture(o.TEXTURE_2D_ARRAY,M),o.texParameteri(o.TEXTURE_2D_ARRAY,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D_ARRAY,o.TEXTURE_MAG_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D_ARRAY,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D_ARRAY,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE),o.texImage3D(o.TEXTURE_2D_ARRAY,0,o.RG8,ve.columns,ve.rows,ve.layers,0,o.RG,o.UNSIGNED_BYTE,ve.data);let De=new Int32Array(41).fill(-1),Pe=Math.ceil(yn(l.density,2,20,5));ve.layerLevels.forEach((He,qe)=>{De[He+Pe]=qe}),o.uniform1iv(N["uLayers[0]"],De),o.uniform1i(N.uLevelOffset,Pe)},ae=()=>{r||o.useProgram(T);let ve=yn(l.scale,80,1200,480),De=yn(l.density,2,20,5),Pe=yn(l.distortion,0,3,2.4);if(r){let ht=Math.hypot(s,c),wt=ht*4+960,Se=.5,_=Math.sqrt(3)/2,O=s/(2*.6),V=c/(2*.6),ie=480,J=Se*wt-V*_,Ge=(V*wt+ie*(_*wt+V*Se))/J,Le=O*(Se*wt+ie)/J,Ue=Math.hypot(Le,Ge)-Math.min(s,c)*.5+32;x=Math.max(ve*.45,ht*2.5,Ue)}else x=ve*.45;v=s+2*x,S=c+2*x;let He=Math.max(4,Math.sqrt(v*S/(r?1e5:6e4)),Math.max(v,S)/510),qe=Math.ceil(v/He)+3,Xe=Math.ceil(S/He)+3;B=qe,k=Xe,C&&(C.grid=[qe,Xe],C.extent=[v,S],C.margin=x);let nt=r?null:new Float32Array(qe*Xe),st=new Float32Array(qe*Xe*4),pt=wl(l.seed),yt=(Math.round(l.seed)*.61803398875%1+1)%1*Math.PI*2,$t=.13+.02*Pe;for(let ht=0;ht<Xe;ht++)for(let wt=0;wt<qe;wt++){let Se=(wt/(qe-1)*v-x)/ve,_=(ht/(Xe-1)*S-x)/ve,O=ht*qe+wt,V=pt(Se,_,0,Pe);nt&&(nt[O]=V),st[O*4]=V,st[O*4+1]=$t*.8*Math.sin(.85*Se-.4*_+yt)*Math.cos(.7*_+yt*.6),st[O*4+2]=$t*1.15*Math.cos(.65*Se+.8*_+yt*.8)*Math.sin(.9*_-.35*Se+yt+1.1),st[O*4+3]=1}b=nt?Af(nt,qe,Xe,v,S,De):[],o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,E);let kt=r?o.NEAREST:o.LINEAR;o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,kt),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAG_FILTER,kt),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE);let cn=r||o.getExtension("OES_texture_float_linear")?o.RGBA32F:o.RGBA16F;o.texImage2D(o.TEXTURE_2D,0,cn,qe,Xe,0,o.RGBA,o.FLOAT,st),Y=r?st:null,F++,r||(o.uniform2f(N.uGrid,qe,Xe),o.uniform2f(N.uExtent,v,S),o.uniform1f(N.uMargin,x),Fe())},Oe=!1,Be=()=>{Oe||(Oe=!0,i?.())},ue=()=>{if(!s||!c||y||m)return;let ve=yn(l.grain??0,0,1,0);A?.prepare(r?Math.max(1,Math.round(s*u)):e.width,r?Math.max(1,Math.round(c*u)):e.height,u,l.seed,ve>0);let De=(.18+.27*Math.log2(1+Math.max(s,c)/320))/.63,Pe=d*De*.1;if(a){G??(G=a(o)),o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,E),C??(C={width:s,height:c,ratio:u,cosine:0,sine:0,elapsedSeconds:0,heightTexture:E,heightRevision:F,grid:[B,k],extent:[v,S],margin:x,config:l,line:Ae,accent:ze,surface:z,shadow:X,background:me,gradient:ge,pointerLift:0,pointerStamps:P,pointerStampCount:0,pointerRadius:200,altitudeAt:oe}),C.width=s,C.height=c,C.ratio=u,C.cosine=H=Math.cos(Pe)-1,C.sine=K=Math.sin(Pe),C.elapsedSeconds=f,C.heightTexture=E,C.heightRevision=F,C.config=l,C.line=Ae,C.accent=ze,C.surface=z,C.shadow=X,C.background=me,C.gradient=ge,C.pointerLift=ye(),C.pointerStampCount=pe(),C.pointerRadius=ee(),G.draw(C),Be();return}o.useProgram(T),o.uniform2f(N.uCanvasSize,e.width,e.height),o.uniform1f(N.uGrainAmount,ve),o.viewport(0,0,e.width,e.height),o.uniform1f(N.uCosine,Math.cos(Pe)-1),o.uniform1f(N.uSine,Math.sin(Pe)),o.uniform1f(N.uRatio,u),o.uniform1f(N.uDensity,yn(l.density,2,20,5)),o.uniform1f(N.uWidth,yn(l.lineWidth,.25,5,1)),o.uniform1f(N.uOpacity,yn(l.opacity,0,1,1)),o.uniform1f(N.uDashLength,yn(l.dashLength,1,50,7)),o.uniform1f(N.uDashGap,yn(l.dashGap,1,50,8));let He=pe();if(o.uniform1i(N.uStampCount,He),He){o.uniform4fv(N["uStamps[0]"],P,0,He*4),o.uniform1f(N.uPointerRadius,ee()),o.uniform1f(N.uPointerLift,ye()),o.uniform1i(N.uHoverEffect,ne.indexOf(be())),o.uniform1f(N.uHoverTime,U);let qe=ee(),Xe=W*ye()*.12,nt=Z*ye()*.12,st=Math.min(1,qe*.8/Math.max(1e-6,Math.hypot(Xe,nt)));o.uniform2f(N.uPointerDrag,Xe*st,nt*st)}o.uniform1i(N.uStyle,l.lineStyle==="dashed"?2:l.lineStyle==="mixed"?1:0),o.uniform3fv(N.uLineColor,Ae),o.uniform3fv(N.uAccentColor,ze),o.uniform1i(N.uGradientEnabled,ge.count>=2?1:0),o.uniform1i(N.uGradientStops,ge.count),o.uniform1f(N.uGradientDiffusion,yn(l.gradientDiffusion??0,0,1,0)),ge.count>=2&&o.uniform3fv(N["uGradientColors[0]"],ge.data),o.drawArrays(o.TRIANGLES,0,3),Be()},Re=()=>!y&&!m&&p&&!document.hidden&&!le.matches&&!l.paused&&l.speed>0&&s>0&&c>0,_e=ve=>{g=0;let De=Re(),Pe=he();if(!De&&!Pe){h=0,L=0;return}if(De){if(h){let He=Math.min(.05,Math.max(0,(ve-h)/1e3));d+=He*yn(l.speed,0,4,1.5),f+=He}h=ve}else h=0;Pe?we(ve):L=0,ue(),g=requestAnimationFrame(_e)},ke=()=>{Re()||he()?g||(h=0,g=requestAnimationFrame(_e)):(cancelAnimationFrame(g),g=0,h=0,L=0)},Ve=ve=>{let De=t.getBoundingClientRect();Q=ve.clientX-De.left,de=ve.clientY-De.top,!q&&te<.05&&($=Q,D=de,W=Z=0),q=!0,le.matches&&($=Q,D=de,W=Z=0,te=1,R=0,m||ue()),ke()},je=()=>{q=!1,le.matches&&(te=0,R=0,m||ue()),ke()},Ze=()=>{let ve=s!==t.clientWidth||c!==t.clientHeight,De=u;s=t.clientWidth,c=t.clientHeight,u=Math.min(devicePixelRatio||1,2);let Pe=Math.max(1,Math.round(s*u)),He=Math.max(1,Math.round(c*u));if(a&&s&&c){if(m){ke();return}G??(G=a(o));let qe=G.presentationSize?.(s,c,u);qe&&([Pe,He]=qe)}if(r&&!ve&&u===De&&e.width===Pe&&e.height===He&&B>1){ke();return}(!r||e.width!==Pe)&&(e.width=Pe),(!r||e.height!==He)&&(e.height=He),s&&c&&!m&&((ve||B<=1)&&ae(),ue()),ke()},rt=()=>{ue(),ke()},it=ve=>{ve.preventDefault(),m=!0,G?.destroy(),G=null,ke()},We=()=>{m=!1,fe(),r?(B=1,Ze()):(ae(),ue(),ke())};try{fe()}catch(ve){throw Me(),ve}let Je=new ResizeObserver(Ze);Je.observe(t);let mt=typeof IntersectionObserver>"u"?null:new IntersectionObserver(([ve])=>{p=ve.isIntersecting,ke()});return mt?.observe(t),le.addEventListener("change",rt),document.addEventListener("visibilitychange",ke),window.addEventListener("resize",Ze),e.addEventListener("webglcontextlost",it),e.addEventListener("webglcontextrestored",We),t.addEventListener("pointermove",Ve),t.addEventListener("pointerdown",Ve),t.addEventListener("pointerleave",je),t.addEventListener("pointercancel",je),Ze(),{update(ve){if(r&&ve===l&&se(ve))return;let De=l,Pe=ve.seed!==l.seed||ve.scale!==l.scale||ve.density!==l.density&&!a||ve.distortion!==l.distortion,He=ve.lineStyle!==l.lineStyle||ve.dashLength!==l.dashLength||ve.dashGap!==l.dashGap;l=ve,(!r||l.lineColor!==De.lineColor||!Te(l.lineColor))&&(Ae=Ce(l.lineColor,"#000000")),(!r||l.accentColor!==De.accentColor||!Te(l.accentColor))&&(ze=Ce(l.accentColor,"#000000")),(!r||l.surfaceColor!==De.surfaceColor||!Te(l.surfaceColor??"#f4f3f0"))&&(z=Ce(l.surfaceColor??"#f4f3f0","#f4f3f0")),(l.shadowColor!==De.shadowColor||l.shadowColor!==void 0&&!Te(l.shadowColor))&&(X=l.shadowColor===void 0?null:Ce(l.shadowColor,"#000000")),(!r||l.backgroundColor!==De.backgroundColor||!Te(l.backgroundColor))&&(me=Ce(l.backgroundColor??getComputedStyle(t).backgroundColor,"#ffffff")),(!r||!xe(l,De))&&(ge=j()),m||(r||o.useProgram(T),Pe?ae():He&&Fe(),ue()),ke()},reset(){d=0,f=0,h=0,ue(),ke()},destroy(){y=!0,cancelAnimationFrame(g),Je.disconnect(),mt?.disconnect(),le.removeEventListener("change",rt),document.removeEventListener("visibilitychange",ke),window.removeEventListener("resize",Ze),e.removeEventListener("webglcontextlost",it),e.removeEventListener("webglcontextrestored",We),t.removeEventListener("pointermove",Ve),t.removeEventListener("pointerdown",Ve),t.removeEventListener("pointerleave",je),t.removeEventListener("pointercancel",je),Me(),b=[],e.width=e.height=1}}}var Ha=(e,t,n,a)=>Math.min(n,Math.max(t,Number.isFinite(e)?e:a)),eu=4096;function tu(e,t,n,a,i){let r=n2(e,t,n,a,i);if(r)return r;let o=e.getContext("2d");if(!o)return{update:P=>{},reset:()=>{},destroy:()=>{}};let l=n,s=wl(l.seed),c=(P,re)=>{let pe=document.createElement("span");pe.style.color=P,pe.style.display="none",t.append(pe);let ye=pe.style.color?getComputedStyle(pe).color:re;return pe.remove(),ye},u=c(l.lineColor,"#000000"),d=c(l.accentColor,"#000000"),f=P=>{if(!P||P.length<2)return null;let re=document.createElement("canvas");re.width=re.height=1;let pe=re.getContext("2d");return pe?(pe.globalCompositeOperation="copy",P.slice(0,8).map(ye=>(pe.fillStyle=c(ye,"#000000"),pe.fillRect(0,0,1,1),Array.from(pe.getImageData(0,0,1,1).data.slice(0,3))))):null},h=f(l.gradientColors),g=0,p=0,y=1,m=0,b=0,v=0,S=null,x="",T=null,w=null,E=null,M=null,A=null,G="",C=new Float32Array(0),B=new Float32Array(0),k=new Float32Array(0),F=null,Y="",H=!0,K=!1,oe=[],I=()=>{let P=Ha(l.dashLength,1,50,7),re=Ha(l.dashGap,1,50,8);for(let pe of oe)pe.broken=null;if(l.lineStyle!=="solid")for(let pe of oe)(l.lineStyle==="dashed"||pe.level%4===0)&&(pe.broken=U0(pe.basis,P,re))},N=window.matchMedia("(prefers-reduced-motion: reduce)"),le=()=>!K&&H&&!document.hidden&&!N.matches&&!l.paused&&l.speed>0&&g>0&&p>0,$=()=>{let P=Ha(l.gradientDiffusion??0,0,1,0);if(!h||P===0){F=null,Y="";return}let re=`${P}:${h.map(ee=>ee.join(",")).join(";")}`;if(re===Y)return;let pe=h.length-1,ye=(1+3*P)/pe;F=new Float32Array((eu+1)*3);for(let ee=0;ee<=eu;ee++){let ne=ee/eu,be=ee*3;for(let he=0;he<3;he++)F[be+he]=h[0][he];for(let he=0;he<pe;he++){let ce=(he+.5)/pe,we=Math.min(1,Math.max(0,(ne-ce+ye*.5)/ye)),Te=we*we*(3-2*we);for(let se=0;se<3;se++)F[be+se]+=(h[he+1][se]-h[he][se])*Te}}Y=re};$();let D=()=>{if(!h||!g||!p)return;let P=Ha(l.scale,80,1200,300),re=Ha(l.distortion,0,3,2.4),pe=`${g}:${p}:${P}:${re}:${l.seed}`;if(G===pe)return;let ye=Math.max(3,Math.sqrt(g*p/45e3)),ee=Math.max(2,Math.ceil(g/ye)),ne=Math.max(2,Math.ceil(p/ye)),be=ee*ne,he=(Math.round(l.seed)*.61803398875%1+1)%1*Math.PI*2;if(E=document.createElement("canvas"),E.width=ee,E.height=ne,M=E.getContext("2d"),!!M){A=M.createImageData(ee,ne),C=new Float32Array(be),B=new Float32Array(be),k=new Float32Array(be);for(let ce=0;ce<ne;ce++)for(let we=0;we<ee;we++){let Te=(we+.5)/ee*g/P,se=(ce+.5)/ne*p/P,Ce=ce*ee+we;C[Ce]=s(Te,se,0,re),B[Ce]=.035*Math.sin(.3*Te+.55*se+he+.7),k[Ce]=(.11+.02*re)*(.7+.3*Math.cos(.6*Te-.4*se+he)),A.data[Ce*4+3]=255}G=pe}},Q=()=>{if(!g||!p)return;let P=Ha(l.scale,80,1200,300),re=P*.45,pe=g+re*2,ye=p+re*2,ee=Math.max(3,Math.sqrt(pe*ye/6e4)),ne=Math.max(2,Math.ceil(pe/ee)+1),be=Math.max(2,Math.ceil(ye/ee)+1),he=new Float32Array(ne*be),ce=Ha(l.distortion,0,3,2.4);for(let we=0;we<be;we++)for(let Te=0;Te<ne;Te++)he[we*ne+Te]=s((Te*pe/(ne-1)-re)/P,(we*ye/(be-1)-re)/P,0,ce);oe=Af(he,ne,be,pe,ye,Ha(l.density,2,20,9)).map(we=>{let Te={...we,points:e2(we.points.map(Ce=>({x:Ce.x-re,y:Ce.y-re})),we.closed,8,Math.min(16,Math.max(8,P*.035)))},se=$x(Te,P,ce,l.seed,s);return{basis:se,solid:U0(se),broken:null,closed:we.closed,level:we.level}}),I(),D()},de=!1,te=()=>{if(!g||!p||K)return;o.setTransform(y,0,0,y,0,0),o.clearRect(0,0,g,p);let P=(.18+.27*Math.log2(1+Math.max(g,p)/320))/.63,re=m*P*.12,pe=Math.cos(re)-1,ye=Math.sin(re),ee=Ha(l.grain??0,0,1,0);if(ee>0){let Te=`${g}:${p}:${y}:${l.seed}`;Te!==x&&(S=Jx(g,p,y,l.seed),x=Te)}if(h&&A&&M&&E){let Te=A.data;for(let se=0;se<C.length;se++){let Ce=C[se]+B[se]*pe+k[se]*ye,Ae=Math.min(1,Math.max(0,(Ce+.65)/1.3));if(F){let ze=Ae*eu,X=Math.min(eu-1,Math.floor(ze)),z=ze-X,me=X*3;for(let j=0;j<3;j++)Te[se*4+j]=Math.round(F[me+j]+(F[me+3+j]-F[me+j])*z)}else{let ze=Ae*(h.length-1),X=Math.min(h.length-2,Math.floor(ze)),z=ze-X,me=z*z*(3-2*z),j=h[X],ge=h[X+1];for(let xe=0;xe<3;xe++)Te[se*4+xe]=Math.round(j[xe]+(ge[xe]-j[xe])*me)}}M.putImageData(A,0,0),o.imageSmoothingEnabled=!0,o.drawImage(E,0,0,g,p)}let ne=o;h&&S&&ee>0&&(T||(T=document.createElement("canvas"),w=T.getContext("2d")),w&&((T.width!==e.width||T.height!==e.height)&&(T.width=e.width,T.height=e.height),o.globalAlpha=ee*.36,o.drawImage(S,0,0,g,p),o.globalAlpha=1,w.setTransform(y,0,0,y,0,0),w.clearRect(0,0,g,p),ne=w)),ne.lineCap="round",ne.lineJoin="round",ne.setLineDash([]);let be=!!a,he=Ha(l.lineWidth,.25,5,1),ce=Math.max(be?.35:0,Ha(l.opacity,0,1,1)),we=(Te,se)=>Te[se]+Te[se+2]*pe+Te[se+4]*ye;for(let Te of oe){let se=Te.level%4===0;ne.strokeStyle=se?d:u,ne.lineWidth=he,ne.globalAlpha=ce;let Ce=be?Te.solid:Te.broken??Te.solid;ne.beginPath();for(let Ae=0;Ae<Ce.length;Ae+=25)Ce[Ae+24]&&ne.moveTo(we(Ce,Ae),we(Ce,Ae+1)),ne.bezierCurveTo(we(Ce,Ae+6),we(Ce,Ae+7),we(Ce,Ae+12),we(Ce,Ae+13),we(Ce,Ae+18),we(Ce,Ae+19));Te.closed&&(be||!Te.broken)&&ne.closePath(),ne.stroke()}ne.globalAlpha=1,S&&ee>0&&((!h||ne!==o)&&(ne.globalCompositeOperation="destination-out",ne.globalAlpha=ee*.4,ne.drawImage(S,0,0,g,p),ne.globalCompositeOperation="source-over",ne.globalAlpha=1),ne!==o&&T?o.drawImage(T,0,0,g,p):(o.globalAlpha=ee*.36,o.drawImage(S,0,0,g,p),o.globalAlpha=1)),de||(de=!0,i?.())},W=P=>{if(v=0,!le()){b=0;return}b&&(m+=Math.min(.05,Math.max((P-b)/1e3,0))*Ha(l.speed,0,4,1.5)),b=P,te(),v=requestAnimationFrame(W)},Z=()=>{le()?v||(b=0,v=requestAnimationFrame(W)):(cancelAnimationFrame(v),v=0,b=0)},R=()=>{let P=g!==t.clientWidth||p!==t.clientHeight;g=t.clientWidth,p=t.clientHeight,y=Math.min(window.devicePixelRatio||1,2),e.width=Math.max(1,Math.round(g*y)),e.height=Math.max(1,Math.round(p*y)),(P||!oe.length)&&Q(),te(),Z()},q=new ResizeObserver(R);q.observe(t);let L=typeof IntersectionObserver>"u"?null:new IntersectionObserver(([P])=>{H=P.isIntersecting,Z()});L?.observe(t);let U=()=>{te(),Z()};return N.addEventListener("change",U),document.addEventListener("visibilitychange",Z),window.addEventListener("resize",R),R(),{update(P){let re=P.seed!==l.seed||P.scale!==l.scale||P.density!==l.density||P.distortion!==l.distortion;P.seed!==l.seed&&(s=wl(P.seed));let pe=P.lineStyle!==l.lineStyle||P.dashLength!==l.dashLength||P.dashGap!==l.dashGap;l=P,u=c(l.lineColor,"#000000"),d=c(l.accentColor,"#000000"),h=f(l.gradientColors),$(),re?Q():pe&&I(),D(),te(),Z()},reset(){m=0,b=0,te(),Z()},destroy(){K=!0,cancelAnimationFrame(v),q.disconnect(),L?.disconnect(),N.removeEventListener("change",U),document.removeEventListener("visibilitychange",Z),window.removeEventListener("resize",R),oe=[],S=null,T=null,w=null,E=null,M=null,A=null,F=null,C=B=k=new Float32Array(0),e.width=e.height=1}}}var H0=`
float terraceBevel(float position) {
  float t=clamp((position-(.5-uSoftness*.5))/uSoftness,0.,1.);
  return t*t*t*(t*(t*6.-15.)+10.);
}
float terraceBevelGain(float position) {
  float t=clamp((position-(.5-uSoftness*.5))/uSoftness,0.,1.);
  return 30.*t*t*(1.-t)*(1.-t)/uSoftness;
}
float terraceProfile(float phase) {
  float position=fract(phase), bevel=terraceBevel(position);
  if(uSoftness>1.)
    bevel+=terraceBevel(position+1.)-1.+terraceBevel(position-1.);
  return floor(phase)+bevel;
}
float terraceGain(float phase) {
  float position=fract(phase), gain=terraceBevelGain(position);
  if(uSoftness>1.)
    gain+=terraceBevelGain(position+1.)+terraceBevelGain(position-1.);
  return gain;
}`,a2=`vec4 weights(float t) {
  float t2=t*t, t3=t2*t;
  return vec4(1.-3.*t+3.*t2-t3,4.-6.*t2+3.*t3,1.+3.*t+3.*t2-3.*t3,t3)/6.;
}
vec4 derivatives(float t) {
  float t2=t*t;
  return vec4(-.5+t-.5*t2,-2.*t+1.5*t2,.5+t-1.5*t2,.5*t2);
}
// Ray corrections usually stay in one height-cache cell. Retain its sixteen
// scalar samples for this fragment, reloading only when a cell boundary is
// crossed. Heights and analytic C2 derivatives keep their exact evaluation.
ivec2 patchCell=ivec2(-1000000);
mat4 heightPatch;
vec3 elevationSurface(vec2 uv) {
  vec2 p=uv*(uGrid-1.), cell=floor(p), f=fract(p);
  ivec2 nextCell=ivec2(cell);
  if(any(notEqual(nextCell,patchCell))) {
    ivec2 size=ivec2(uGrid), origin=nextCell-1;
    for(int j=0;j<4;j++) for(int i=0;i<4;i++) {
      vec3 h=texelFetch(uHeight,clamp(origin+ivec2(i,j),ivec2(0),size-1),0).rgb;
      heightPatch[j][i]=dot(h,vec3(1.,uCosine,uSine));
    }
    // Convert each row once to its cubic polynomial. Subsequent ray
    // corrections in this cell evaluate values and slopes using Horner form.
    for(int j=0;j<4;j++) {
      vec4 h=heightPatch[j];
      heightPatch[j]=vec4(h.x+4.*h.y+h.z,3.*(h.z-h.x),3.*(h.x-2.*h.y+h.z),-h.x+3.*h.y-3.*h.z+h.w)/6.;
    }
    heightPatch=transpose(heightPatch);
    patchCell=nextCell;
  }
  vec4 y=weights(f.y), dy=derivatives(f.y);
  vec4 rows=((heightPatch[3]*f.x+heightPatch[2])*f.x+heightPatch[1])*f.x+heightPatch[0];
  vec4 slopes=(3.*heightPatch[3]*f.x+2.*heightPatch[2])*f.x+heightPatch[1];
  vec3 result=vec3(dot(rows,y),dot(slopes,y),dot(rows,dy));
  result.yz*=vec2(uGrid.x-1.,-(uGrid.y-1.))/uExtent;
  return result;
}
`,i2=`vec3 elevationColor(float height) {
  if(uGradientStops<2) return uSurfaceColor;
  float intervals=float(uGradientStops-1);
  if(uGradientDiffusion<=0.) {
    float position=height*intervals;
    int segment=min(int(floor(position)),uGradientStops-2);
    return mix(uGradientColors[segment],uGradientColors[segment+1],smoothstep(0.,1.,position-float(segment)));
  }
  float halfWidth=(1.+3.*uGradientDiffusion)/intervals*.5;
  vec3 result=uGradientColors[0];
  for(int i=0;i<7;i++) {
    if(i>=uGradientStops-1) break;
    float center=(float(i)+.5)/intervals;
    result+=(uGradientColors[i+1]-uGradientColors[i])*smoothstep(center-halfWidth,center+halfWidth,height);
  }
  return result;
}
`,r2=`  // A restrained local crease shade suggests stacked paper. It is spatial,
  // without a shadow-map pass or a second animated noise clock.
  float cavity=1.-.1*(1.-normal.z);
  vec3 base=elevationColor(clamp((altitude+.65)/1.3,0.,1.));
  vec3 material;
  // Hemisphere shading is azimuth-independent: plateaus keep their exact
  // selected color, while every bevel retains volume. Reuse the filtered
  // normal and cavity; no extra samples, targets or geometry are needed.
  float direct=max(dot(normal,uLight),0.);
  float lighting=clamp(.54+uLightIntensity*.48*direct,.3,1.22);
  // Very dark materials need reflected edge light instead of a darker shade.
  // The flat plateau still retains the exact selected color, including black.
  float darkMaterial=1.-smoothstep(0.,.12,max(base.r,max(base.g,base.b)));
  // Both chosen colors are endpoints: flat plateaus retain the surface RGB,
  // pronounced bevels reach the shadow RGB, and C1 easing connects them.
  // Reuse the filtered normal so the transition stays smooth during morph.
  float relief=smoothstep(.4,1.,normal.z);
  vec3 shadow=uCustomShadow ? uShadowColor : vec3(darkMaterial);
  vec3 pure=mix(shadow,base,relief);
  vec3 directional=base*lighting*cavity
    +shadow*((1.-darkMaterial)*(1.-min(lighting*cavity,1.))
      +darkMaterial*(1.-normal.z)*.35*clamp(uLightIntensity*direct,0.,1.));
  material=mix(pure,directional,uLightingBlend);
  float fleck=uGrainAmount>0.?texture(uGrain,gl_FragCoord.xy/uCanvasSize).r:0.;
  // White grain fades with the existing material brightness instead of
  // adding gray to a selected black shadow. Exact black remains exact black.
  material=mix(material,vec3(1.),uGrainAmount*.45*fleck*fleck
    *clamp(max(material.r,max(material.g,material.b)),0.,1.));
  if(uOpacity>0.) {
    float level=floor(q);
    float rim=abs(fract(q)-.5)/max(length(screenSlope),.00001);
    float ink=1.-smoothstep(max(0.,uWidth*uRatio*.5-.65),uWidth*uRatio*.5+.65,rim);
    vec3 pigment=mod(abs(level),4.)<.5?uAccentColor:uLineColor;
    pigment*=1.-uGrainAmount*.32*fleck;
    material=mix(material,pigment,ink*uOpacity*.72);
  }
  color=vec4(material,1.);`;var o2=2,l2=8388608,$5=`#version 300 es
precision highp float;
precision highp sampler2D;
uniform ivec2 uMesh;
uniform sampler2D uHeight;
uniform vec2 uGrid, uExtent, uViewport;
uniform vec4 uCamera;
uniform float uMargin, uCosine, uSine, uDensity, uElevation, uSoftness;
uniform float uZoom, uDistance, uOverscan;
uniform vec4 uStamps[1];
uniform highp int uStampCount;
uniform float uPointerRadius, uPointerLift;
out vec2 vField;
out vec3 vWorld;
${N0}
${H0}
vec4 weights(float t) {
  float t2=t*t, t3=t2*t;
  return vec4(1.-3.*t+3.*t2-t3,4.-6.*t2+3.*t3,1.+3.*t+3.*t2-3.*t3,t3)/6.;
}
float elevationHeight(vec2 uv) {
  vec2 p=uv*(uGrid-1.), cell=floor(p), f=fract(p);
  vec4 x=weights(f.x), y=weights(f.y);
  float result=0.;
  ivec2 size=ivec2(uGrid), origin=ivec2(cell)-1;
  // Mesh vertices only need height. The fragment shader recovers slope at
  // the corrected intersection, so vertex derivative work would be unused.
  for(int j=0;j<4;j++) for(int i=0;i<4;i++) {
    vec3 h=texelFetch(uHeight,clamp(origin+ivec2(i,j),ivec2(0),size-1),0).rgb;
    float altitude=dot(h,vec3(1.,uCosine,uSine));
    result+=altitude*(x[i]*y[j]);
  }
  return result;
}
void main() {
  // Indexed vertex IDs locate the regular grid without a position buffer.
  int row=gl_VertexID/(uMesh.x+1), column=gl_VertexID-row*(uMesh.x+1);
  vec2 aScreen=vec2(column,row)/vec2(uMesh);
  // A fixed screen grid intersects the camera's ground plane. This puts mesh
  // detail in the visible footprint instead of wasting it across huge overscan.
  vec2 screen=(aScreen*2.-1.)*uViewport*.5*uOverscan/uZoom;
  float st=uCamera.x, ct=uCamera.y, sr=uCamera.z, cr=uCamera.w;
  float denominator=max(ct*uDistance-screen.y*st,uDistance*.025);
  float ry=screen.y*uDistance/denominator;
  float rx=screen.x*(1.+st*ry/uDistance);
  vec2 ground=vec2(cr*rx+sr*ry,-sr*rx+cr*ry);
  vField=(vec2(ground.x+uViewport.x*.5,uViewport.y*.5-ground.y)+uMargin)/uExtent;
  // The pointer deforms the terrain horizontally: the ground spreads outward
  // on its own plane (heights unchanged), so the tilted camera shows the
  // layers themselves moving aside. Sample where the spread moved this from.
  vec2 spread=pointerWarp(ground,uPointerLift);
  float altitude=elevationHeight(
    (vec2(spread.x+uViewport.x*.5,uViewport.y*.5-spread.y)+uMargin)/uExtent);
  // The riser is centered on the original contour level. Quintic easing keeps
  // height, velocity and acceleration continuous as a vertex crosses a level.
  float q=(altitude-.037)*uDensity+.5;
  float terrace=terraceProfile(q)-.5;
  float z=(terrace/uDensity+.037)*uElevation;
  vWorld=vec3(ground,z);
  float viewY=ct*ry+st*z, depth=-st*ry+ct*z;
  float w=1.-depth/uDistance;
  // Reversed floating-point depth keeps a compact depth range independent
  // of the heightfield's oversized cache and its changing camera footprint.
  gl_Position=vec4(vec2(rx,viewY)*2./uViewport*uZoom,.0002-w,w);
}`,eA=`#version 300 es
precision highp float;
precision highp sampler2D;
uniform sampler2D uHeight, uGrain;
uniform vec2 uGrid, uExtent, uCanvasSize, uViewport;
uniform vec4 uCamera;
uniform float uDistance, uMargin, uZoom;
uniform float uCosine, uSine, uDensity, uElevation, uSoftness, uRatio;
uniform float uWidth, uOpacity, uGrainAmount, uLightingBlend, uLightIntensity, uGradientDiffusion;
uniform vec3 uLineColor, uAccentColor, uSurfaceColor, uShadowColor, uLight, uGradientColors[8];
uniform int uGradientStops;
uniform vec4 uStamps[1];
uniform highp int uStampCount;
uniform float uPointerRadius, uPointerLift;
in vec2 vField;
in vec3 vWorld;
uniform bool uCustomShadow;
out vec4 color;
${N0}${a2}${i2}${H0}
vec2 fieldAt(vec3 position) {
  return (vec2(position.x+uViewport.x*.5,uViewport.y*.5-position.y)+uMargin)/uExtent;
}
// Height and world-space slope through the ground expansion; its Jacobian
// carries the slope back so lighting follows the spread terrain exactly.
vec3 surfaceAt(vec2 ground) {
  vec2 spread=pointerWarp(ground,uPointerLift);
  vec3 surface=elevationSurface(fieldAt(vec3(spread,0.)));
  surface.yz=transpose(warpJacobian)*surface.yz;
  return surface;
}
void main() {
  vec3 camera=vec3(-uCamera.z*uCamera.x*uDistance,-uCamera.w*uCamera.x*uDistance,uCamera.y*uDistance);
  vec3 position=vWorld;
  vec3 ray=normalize(position-camera);
  vec3 sampled=surfaceAt(position.xy);
  // Rasterization supplies a close initial intersection. Correct it along
  // the camera ray so lighting and depth follow the same smooth surface,
  // rather than the mesh's piecewise-linear approximation of each bevel.
  vec3 origin=position;
  float travel=0., positive=0., negative=0.;
  bool hasPositive=false, hasNegative=false;
  for(int i=0;i<12;i++) {
    float phase=(sampled.x-.037)*uDensity+.5;
    float height=((terraceProfile(phase)-.5)/uDensity+.037)*uElevation;
    float residual=position.z-height;
    // A 1/200 CSS-pixel height residual is already far below the raster
    // footprint; avoid another spline evaluation for invisible corrections.
    if(abs(residual)<.005) break;
    if(residual>0.) { positive=travel; hasPositive=true; }
    else { negative=travel; hasNegative=true; }
    vec2 slope=sampled.yz*uElevation*terraceGain(phase);
    float denominator=ray.z-dot(slope,ray.xy);
    // Small hills have steep, closely spaced walls. A free Newton step can
    // jump to the next layer and oscillate; limit its contour-phase travel.
    float maxStep=min(8.,.15/max(uDensity*abs(dot(sampled.yz,ray.xy)),.00001));
    float next=travel-(abs(denominator)>.025?clamp(residual/denominator,-maxStep,maxStep):0.);
    // A narrow riser can fall entirely between two Newton samples. Retain
    // the samples above and below it; bisect whenever Newton would escape
    // that bracket, instead of bouncing between the neighboring plateaus.
    // Either orientation is valid: back-facing intersections still converge
    // before the visibility test below rejects them.
    float lower=min(positive,negative), upper=max(positive,negative);
    if(hasPositive&&hasNegative&&(next<=lower||next>=upper)) next=(lower+upper)*.5;
    position=origin+ray*next;
    travel=next;
    sampled=surfaceAt(position.xy);
  }
  float altitude=sampled.x;
  float q=(altitude-.037)*uDensity+.5;
  vec2 slope=sampled.yz*uElevation*terraceGain(q);
  if(dot(vec3(-slope,1.),ray)>0.) discard;
  // Different visible branches meet at occlusion boundaries. Screen-space
  // derivatives of their interpolated positions jump there; the analytic
  // projection Jacobian gives a stable pixel footprint on either surface.
  vec2 right=vec2(uCamera.w,-uCamera.z), forward=vec2(uCamera.z,uCamera.w);
  float rx=dot(right,position.xy), ry=dot(forward,position.xy);
  float depth=-uCamera.x*ry+uCamera.y*position.z;
  float w=1.-depth/uDistance;
  // Height slope is a scalar multiple of the field slope. Reducing the
  // projection inverse along that slope avoids constructing its 2x2 matrix.
  vec2 fieldCamera=vec2(dot(sampled.yz,right),dot(sampled.yz,forward));
  float cameraHeight=uCamera.y*uDistance-position.z;
  float projectionDenominator=cameraHeight+dot(slope,position.xy-camera.xy);
  // det(J)=zoom^2*denominator/(w^3*distance). Preserve the original signed
  // abs(det)>=1e-5 floor by expressing it in this denominator's units.
  float minimumDenominator=.00001*w*w*w*uDistance/(uZoom*uZoom);
  projectionDenominator=sign(projectionDenominator)*max(abs(projectionDenominator),minimumDenominator);
  vec2 screenSlope=vec2(fieldCamera.x*cameraHeight,
    fieldCamera.y*w*uDistance+fieldCamera.x*rx*uCamera.x)
    *(uDensity*w/(uZoom*uRatio*projectionDenominator));
  float footprint=max(abs(screenSlope.x)+abs(screenSlope.y),.0001);
  float gain=(terraceProfile(q+footprint*.5)-terraceProfile(q-footprint*.5))/footprint;
  vec3 normal=normalize(vec3(-sampled.yz*uElevation*gain,1.));
  gl_FragDepth=.0001/w;
${r2}
}`,q0=e=>{let t=Math.max(0,Math.min(1,e));return t*t*(3-2*t)},pn=(e,t,n,a)=>Math.min(n,Math.max(t,Number.isFinite(e)?e:a)),tA=`#version 300 es
void main() {
  vec2 position=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);
  gl_Position=vec4(position,0.,1.);
}`,nA=`#version 300 es
precision highp float;
precision highp sampler2D;
uniform sampler2D uHeight;
uniform float uCosine, uSine;
out float altitude;
void main() {
  vec3 h=texelFetch(uHeight,ivec2(gl_FragCoord.xy),0).rgb;
  altitude=dot(h,vec3(1.,uCosine,uSine));
}`;function s2(e,t){let n=new Float32Array(4),a=new Float32Array(4),i=NaN,r=NaN,o=NaN,l=null,s=null,c=null,u=null,d=null,f=null,h=null,g=null,p=null,y=[],m={},b=0,v=1,S=!1,x=0,T=0,w=0,E=0,M=[e.COLOR_ATTACHMENT0,e.DEPTH_ATTACHMENT],A=null,G=!1,C=0,B=0,k=-1,F=NaN,Y=NaN,H={},K=()=>{y.forEach(D=>e.deleteShader(D)),y.length=0,e.deleteProgram(l),e.deleteVertexArray(s),e.deleteBuffer(c),e.deleteFramebuffer(u),e.deleteRenderbuffer(d),e.deleteRenderbuffer(f),e.deleteProgram(h),e.deleteFramebuffer(g),e.deleteTexture(p),l=s=c=u=d=f=null,h=g=p=null,m={},x=T=w=E=0,A=null,C=B=0,k=-1,F=Y=NaN,H={},b=0},oe=()=>{if(S)return;let D=e.getInternalformatParameter(e.RENDERBUFFER,e.RGBA8,e.SAMPLES),Q=e.getInternalformatParameter(e.RENDERBUFFER,e.DEPTH_COMPONENT32F,e.SAMPLES);v=[4,2].find(de=>D.includes(de)&&Q.includes(de))??0,S=!0},I=()=>{if(i=r=o=NaN,oe(),G=!!e.getExtension("EXT_color_buffer_float"),l=e.createProgram(),s=e.createVertexArray(),c=e.createBuffer(),u=e.createFramebuffer(),d=e.createRenderbuffer(),f=e.createRenderbuffer(),!l||!s||!c||!u||!d||!f)throw new Error("Terrace resources unavailable");for(let[D,Q]of[[e.VERTEX_SHADER,t?.vertex??$5],[e.FRAGMENT_SHADER,t?.fragment??eA]]){let de=G?Q.replaceAll("dot(h,vec3(1.,uCosine,uSine))","h.r"):Q,te=e.createShader(D);if(!te)throw new Error("Terrace shader unavailable");y.push(te),e.shaderSource(te,de),e.compileShader(te),e.attachShader(l,te)}if(e.linkProgram(l),!e.getProgramParameter(l,e.LINK_STATUS))throw new Error(e.getProgramInfoLog(l)??"Terrace linking failed");for(let D of["uHeight","uMesh","uGrain","uGrid","uExtent","uViewport","uCanvasSize","uMargin","uCosine","uSine","uDensity","uElevation","uSoftness","uCamera","uZoom","uDistance","uOverscan","uRatio","uWidth","uOpacity","uGrainAmount","uLightingBlend","uLightIntensity","uLineColor","uAccentColor","uSurfaceColor","uShadowColor","uCustomShadow","uLight","uGradientStops","uGradientColors[0]","uGradientDiffusion","uStamps[0]","uStampCount","uPointerRadius","uPointerLift"])m[D]=e.getUniformLocation(l,D);if(e.useProgram(l),e.uniform1i(m.uHeight,0),e.uniform1i(m.uGrain,2),G){if(h=e.createProgram(),g=e.createFramebuffer(),!h||!g)throw new Error("Terrain scalar cache unavailable");for(let[D,Q]of[[e.VERTEX_SHADER,tA],[e.FRAGMENT_SHADER,nA]]){let de=e.createShader(D);if(!de)throw new Error("Terrain height shader unavailable");y.push(de),e.shaderSource(de,Q),e.compileShader(de),e.attachShader(h,de)}if(e.linkProgram(h),!e.getProgramParameter(h,e.LINK_STATUS))throw new Error(e.getProgramInfoLog(h)??"Terrain height linking failed");for(let D of["uHeight","uCosine","uSine"])H[D]=e.getUniformLocation(h,D);e.useProgram(h),e.uniform1i(H.uHeight,0)}},N=D=>{if(!G)return;let[Q,de]=D.grid;if(Q!==C||de!==B){if(e.deleteTexture(p),p=e.createTexture(),!p)throw new Error("Terrain scalar texture unavailable");if(e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,p),e.texStorage2D(e.TEXTURE_2D,1,e.R32F,Q,de),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.bindFramebuffer(e.FRAMEBUFFER,g),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,p,0),e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw new Error("Terrain scalar framebuffer unavailable");C=Q,B=de,k=-1}(k!==D.heightRevision||F!==D.cosine||Y!==D.sine)&&(e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,D.heightTexture),e.bindFramebuffer(e.FRAMEBUFFER,g),e.viewport(0,0,Q,de),e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE),e.bindVertexArray(null),e.useProgram(h),e.uniform1f(H.uCosine,D.cosine),e.uniform1f(H.uSine,D.sine),e.drawArrays(e.TRIANGLES,0,3),k=D.heightRevision,F=D.cosine,Y=D.sine),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,p)},le=(D,Q,de)=>{let te=D<520?de<240?640:512:de<240?1280:1024,W=Math.max(D,Q),Z=t?.meshSize?.(D,Q)[0]??Math.max(192,Math.round(te*D/W)),R=t?.meshSize?.(D,Q)[1]??Math.max(192,Math.round(te*Q/W));if(Z===x&&R===T)return;let q=new Uint32Array(R*((Z+1)*2+1)-1),L=0;for(let U=0;U<R;U++){for(let P=0;P<=Z;P++){let re=U*(Z+1)+P;q[L++]=re,q[L++]=re+Z+1}U<R-1&&(q[L++]=4294967295)}e.bindVertexArray(s),e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,c),e.bufferData(e.ELEMENT_ARRAY_BUFFER,q,e.STATIC_DRAW),b=q.length,x=Z,T=R},$=(D,Q)=>{if(!(D===w&&Q===E)){if(e.bindRenderbuffer(e.RENDERBUFFER,f),e.renderbufferStorageMultisample(e.RENDERBUFFER,v,e.DEPTH_COMPONENT32F,D,Q),e.bindRenderbuffer(e.RENDERBUFFER,d),e.renderbufferStorageMultisample(e.RENDERBUFFER,v,e.RGBA8,D,Q),e.bindFramebuffer(e.FRAMEBUFFER,u),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,d),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,f),e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw new Error("Terrace framebuffer unavailable");w=D,E=Q}};return{presentationSize(D,Q,de){oe();let te=Math.min(de,o2,Math.sqrt(l2/(Math.max(2,v)*D*Q)));return[Math.max(1,Math.round(D*te)),Math.max(1,Math.round(Q*te))]},draw(D){let{width:Q,height:de,ratio:te,config:W}=D;if(!(!Q||!de||e.isContextLost()))try{l||I(),le(Q,de,pn(W.scale,120,900,480));let Z=Math.min(te,o2,Math.sqrt(l2/(Math.max(2,v)*Q*de))),R=Math.max(1,Math.round(Q*Z)),q=Math.max(1,Math.round(de*Z));$(R,q),N(D),e.bindFramebuffer(e.FRAMEBUFFER,u),e.viewport(0,0,R,q),e.enable(e.DEPTH_TEST),e.disable(e.CULL_FACE),e.depthFunc(e.GEQUAL),e.depthMask(!0),e.clearDepth(0),e.clearColor(t?.clearAlpha===0?0:D.background[0]??0,t?.clearAlpha===0?0:D.background[1]??0,t?.clearAlpha===0?0:D.background[2]??0,t?.clearAlpha??1),e.clear(e.COLOR_BUFFER_BIT|e.DEPTH_BUFFER_BIT),e.useProgram(l),e.bindVertexArray(s);let L=A;if(!L||L.config!==W||L.width!==Q||L.height!==de||L.ratio!==te||L.margin!==D.margin||L.grid[0]!==D.grid[0]||L.grid[1]!==D.grid[1]||L.extent[0]!==D.extent[0]||L.extent[1]!==D.extent[1]||L.line!==D.line||L.accent!==D.accent||L.surface!==D.surface||L.shadow!==D.shadow||L.gradient!==D.gradient){let U=pn(W.elevation,0,240,120),P=pn(W.cameraTilt,0,60,48)*Math.PI/180,re=pn(W.cameraRotation,-180,180,-20)*Math.PI/180,pe=pn(W.lightDirection,-360,360,315)*Math.PI/180,ye=Math.hypot(Q,de)*4+U*4;e.uniform2i(m.uMesh,x,T),e.uniform2f(m.uGrid,D.grid[0],D.grid[1]),e.uniform2f(m.uExtent,D.extent[0],D.extent[1]),e.uniform2f(m.uViewport,Q,de),e.uniform2f(m.uCanvasSize,R,q),e.uniform1f(m.uMargin,D.margin),e.uniform1f(m.uDensity,pn(W.density,2,20,5)),e.uniform1f(m.uElevation,U),e.uniform1f(m.uSoftness,pn(W.terraceSoftness,.08,3,.6)),e.uniform4f(m.uCamera,Math.sin(P),Math.cos(P),Math.sin(re),Math.cos(re)),e.uniform1f(m.uZoom,pn(W.cameraZoom,.6,2,1)),e.uniform1f(m.uDistance,ye),e.uniform1f(m.uOverscan,Math.min(2.5,1.2+U/Math.max(120,Math.min(Q,de))*1.8)),e.uniform1f(m.uRatio,Z),e.uniform1f(m.uWidth,pn(W.lineWidth,.25,5,1)),e.uniform1f(m.uOpacity,pn(W.opacity,0,1,1)),e.uniform1f(m.uGrainAmount,pn(W.grain,0,1,0)),e.uniform1f(m.uLightingBlend,pn(W.lightingBlend,0,1,0)),e.uniform1f(m.uLightIntensity,pn(W.lightIntensity,0,2,1)),e.uniform3f(m.uLight,Math.cos(pe)*.56,Math.sin(pe)*.56,.82849),e.uniform3f(m.uLineColor,D.line[0],D.line[1],D.line[2]),e.uniform3f(m.uAccentColor,D.accent[0],D.accent[1],D.accent[2]),e.uniform3f(m.uSurfaceColor,D.surface[0],D.surface[1],D.surface[2]),e.uniform1i(m.uCustomShadow,D.shadow||W.shadowAnimation==="rgb"?1:0),e.uniform3f(m.uShadowColor,D.shadow?.[0]??0,D.shadow?.[1]??0,D.shadow?.[2]??0),e.uniform1i(m.uGradientStops,D.gradient.count),e.uniform1f(m.uGradientDiffusion,pn(W.gradientDiffusion,0,1,0)),D.gradient.count>=2&&e.uniform3fv(m["uGradientColors[0]"],D.gradient.data),A={...D,grid:[...D.grid],extent:[...D.extent]}}if(W.shadowAnimation==="rgb"){let U=pn(W.shadowCycleDuration,1,30,6),P=D.elapsedSeconds/U%1*6;e.uniform3f(m.uShadowColor,q0(Math.abs(P-3)-1),q0(2-Math.abs(P-2)),q0(2-Math.abs(P-4)))}G||(e.uniform1f(m.uCosine,D.cosine),e.uniform1f(m.uSine,D.sine));{let U=D.pointerLift,P=U!==0?Math.min(1,D.pointerStampCount):0;if(P){let re=pn(W.elevation,0,240,120),pe=pn(W.cameraTilt,0,60,48)*Math.PI/180,ye=pn(W.cameraRotation,-180,180,-20)*Math.PI/180,ee=pn(W.cameraZoom,.6,2,1),ne=Math.hypot(Q,de)*4+re*4,be=Math.sin(pe),he=Math.cos(pe),ce=Math.sin(ye),we=Math.cos(ye);for(let se=0;se<P;se++){let Ce=(D.pointerStamps[se*4]-Q/2)/ee,Ae=(de/2-D.pointerStamps[se*4+1])/ee,ze=0,X=0,z=0;for(let me=0;me<8;me++){let j=(Ae*(1-he*ze/ne)-be*ze)/Math.max(he-Ae*be/ne,.025),ge=Ce*(1+(be*j-he*ze)/ne);X=we*ge+ce*j,z=-ce*ge+we*j;let xe=D.altitudeAt(X,z)*re;ze=me?(ze+xe)/2:xe}n[se*4]=X,n[se*4+1]=z,n[se*4+2]=D.pointerStamps[se*4+2],n[se*4+3]=D.pointerStamps[se*4+3]}let Te=P!==i;for(let se=0;!Te&&se<P*4;se++)Te=n[se]!==a[se];Te&&(a.set(n.subarray(0,P*4)),e.uniform4fv(m["uStamps[0]"],n,0,P*4)),U!==o&&(o=U,e.uniform1f(m.uPointerLift,U)),D.pointerRadius!==r&&(r=D.pointerRadius,e.uniform1f(m.uPointerRadius,D.pointerRadius))}P!==i&&(i=P,e.uniform1i(m.uStampCount,P))}t?.updateUniforms?.(e,l),e.drawElements(e.TRIANGLE_STRIP,b,e.UNSIGNED_INT,0),e.bindFramebuffer(e.READ_FRAMEBUFFER,u),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.blitFramebuffer(0,0,R,q,0,0,R,q,e.COLOR_BUFFER_BIT,e.NEAREST),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,M)}catch(Z){throw K(),Z}finally{e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindRenderbuffer(e.RENDERBUFFER,null),e.disable(e.DEPTH_TEST),e.disable(e.CULL_FACE),e.bindVertexArray(null),e.activeTexture(e.TEXTURE0)}},destroy:K}}var nu={animateEntrance:!0,scale:400,density:6,speed:1.5,distortion:2.4,lineWidth:.5,opacity:0,seed:42,gradientDiffusion:0,surfaceColor:"#ffffff",shadowColor:"#737373",shadowAnimation:"none",shadowCycleDuration:6,elevation:160,cameraTilt:38,cameraRotation:-20,cameraZoom:1,terraceSoftness:.6,lightingBlend:0,lightDirection:315,lightIntensity:1,hover:.45,hoverRadius:200,hoverFollow:.16,hoverFade:.8,grain:.2,paused:!1,backgroundColor:"#ffffff",backgroundImage:"none",gradientColors:[],lineColor:"#000000",accentColor:"#000000"},X0={...nu},I0={...X0,backgroundColor:"#000000",surfaceColor:"#000000",shadowColor:"#9d9d9d",lineColor:"#ffffff",accentColor:"#ffffff"},oo=(e,t="none")=>({...I0,shadowColor:e,shadowAnimation:t}),u2=oo("#ff0000"),c2=oo("#0000ff"),f2=oo("#00ffff"),d2=oo("#00ff00"),h2=oo("#ff00ff"),m2=oo("#ffff00"),p2=oo("#ff0000","rgb"),au={terraced:X0,slate:I0,"terraced-top":{...X0,cameraTilt:0},"slate-top":{...I0,cameraTilt:0},"slate-red":u2,"slate-red-top":{...u2,cameraTilt:0},"slate-blue":c2,"slate-blue-top":{...c2,cameraTilt:0},"slate-cyan":f2,"slate-cyan-top":{...f2,cameraTilt:0},"slate-green":d2,"slate-green-top":{...d2,cameraTilt:0},"slate-magenta":h2,"slate-magenta-top":{...h2,cameraTilt:0},"slate-yellow":m2,"slate-yellow-top":{...m2,cameraTilt:0},"slate-rgb":p2,"slate-rgb-top":{...p2,cameraTilt:0}};var iu=Ye(vt(),1),g2=(0,_n.forwardRef)(function({animateEntrance:t=nu.animateEntrance,preset:n="terraced",height:a,children:i,className:r="",style:o,scale:l,density:s,speed:c,distortion:u,lineWidth:d,opacity:f,seed:h,paused:g,lineColor:p,accentColor:y,grain:m,gradientColors:b,gradientDiffusion:v,backgroundColor:S,backgroundImage:x,surfaceColor:T,shadowColor:w,shadowAnimation:E,shadowCycleDuration:M,elevation:A,cameraTilt:G,cameraRotation:C,cameraZoom:B,terraceSoftness:k,lightingBlend:F,lightDirection:Y,lightIntensity:H,hover:K,hoverRadius:oe,hoverFollow:I,hoverFade:N},le){let $=(0,_n.useRef)(null),D=(0,_n.useRef)(null),[Q,de]=(0,_n.useState)(!1),te=(0,_n.useRef)(null),W=au[n]??au.terraced,Z=n==="terraced"||n==="terraced-top",R=(0,_n.useMemo)(()=>({scale:l??W.scale,density:s??W.density,speed:c??W.speed,distortion:u??W.distortion,lineWidth:d??W.lineWidth,opacity:f??W.opacity,seed:h??W.seed,paused:g??W.paused,lineColor:p??(Z?"var(--topographic-terrain-ink)":W.lineColor),accentColor:y??(Z?"var(--topographic-terrain-ink)":W.accentColor),lineStyle:"solid",dashLength:7,dashGap:8,grain:m??W.grain,gradientColors:b??W.gradientColors,gradientDiffusion:v??W.gradientDiffusion,surfaceColor:T??(Z?"var(--topographic-terrain-material)":W.surfaceColor),backgroundColor:o?.backgroundColor??S??(Z?"var(--topographic-terrain-material)":W.backgroundColor),shadowColor:w??(T===void 0&&!(b??W.gradientColors).length?Z?"var(--topographic-terrain-shadow)":W.shadowColor:void 0),shadowAnimation:E??W.shadowAnimation,shadowCycleDuration:M??W.shadowCycleDuration,elevation:A??W.elevation,cameraTilt:G??W.cameraTilt,cameraRotation:C??W.cameraRotation,cameraZoom:B??W.cameraZoom,terraceSoftness:k??W.terraceSoftness,lightingBlend:F??W.lightingBlend,lightDirection:Y??W.lightDirection,lightIntensity:H??W.lightIntensity,hover:K??W.hover,hoverRadius:oe??W.hoverRadius,hoverFollow:I??W.hoverFollow,hoverFade:N??W.hoverFade}),[W,n,Z,l,s,c,u,d,f,h,g,p,y,m,b,v,T,w,E,M,o?.backgroundColor,S,A,G,C,B,k,F,Y,H,K,oe,I,N]),q=(0,_n.useRef)(R);return q.current=R,(0,_n.useImperativeHandle)(le,()=>({reset:()=>te.current?.reset()}),[]),(0,_n.useEffect)(()=>{if(!D.current||!$.current)return;let L=tu(D.current,$.current,q.current,s2,()=>de(!0));return te.current=L,()=>{L.destroy(),te.current=null}},[]),(0,_n.useEffect)(()=>te.current?.update(R),[R]),(0,_n.useEffect)(()=>{let L=()=>te.current?.update(q.current),U=new MutationObserver(L);U.observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme","class"]});let P=matchMedia("(prefers-color-scheme: dark)");return P.addEventListener("change",L),()=>{U.disconnect(),P.removeEventListener("change",L)}},[]),(0,iu.jsxs)("div",{ref:$,"data-ready":Q,"data-animate-entrance":t,className:`topographic-terrain ${r}`,style:{height:a,backgroundColor:S??(Z?"var(--topographic-terrain-material)":W.backgroundColor),backgroundImage:x??W.backgroundImage,...o},children:[(0,iu.jsx)("canvas",{ref:D,className:"topographic-terrain-canvas","aria-hidden":"true"}),i&&(0,iu.jsx)("div",{className:"topographic-terrain-content",children:i})]})});var Bn=Ye(fn(),1);var Va={cardWidth:162,aspectRatio:.8,spacing:.69,curve:.14,tilt:14.5,lift:42,spread:.2,stackFrom:"left"},_f=(e,t,n)=>Math.min(n,Math.max(t,e)),Rf=Math.PI/180;function Cf(e,t,n){let a=n.cardWidth,i=a/n.aspectRatio,r=(t-1)/2,o=e-r,l=o/Math.max(1,r);return{x:o*Math.max(0,n.spacing)*a,y:Math.max(0,n.curve)*i*l*l,rotation:n.tilt*l}}var b2=new Float64Array(4),ru=new Float64Array(4),v2=new Float64Array(4),ou=new Float64Array(4),y2=[[-1,-1],[1,-1],[1,1],[-1,1]];function x2(e,t,n,a,i){let r=Math.cos(e.rotation*Rf),o=Math.sin(e.rotation*Rf);for(let l=0;l<4;l++){let s=y2[l][0]*t/2,c=y2[l][1]*n/2;a[l]=e.x+s*r-c*o,i[l]=e.y+s*o+c*r}}function S2(e,t,n,a){let i=a>0?-1/0:1/0;for(let r=0;r<4;r++){let o=r+1&3,l=t[r],s=t[o];if((l-n)*(s-n)>0||l===s)continue;let c=e[r]+(n-l)/(s-l)*(e[o]-e[r]);i=a>0?Math.max(i,c):Math.min(i,c)}return i}function w2(e,t,n,a){x2(e,n,a,b2,ru),x2(t,n,a,v2,ou);let i=Math.max(Math.min(...ru),Math.min(...ou)),r=Math.min(Math.max(...ru),Math.max(...ou));if(i>=r)return-1/0;let o=-1/0,l=s=>{if(s<i||s>r)return;let c=S2(b2,ru,s,1),u=S2(v2,ou,s,-1);Number.isFinite(c)&&Number.isFinite(u)&&(o=Math.max(o,c-u))};l(i),l(r);for(let s=0;s<4;s++)l(ru[s]),l(ou[s]);return o}var T2=new WeakMap;function aA(e,t){let n=T2.get(t);if(n&&n.count===e)return n;let a=t.cardWidth,i=a/t.aspectRatio,r=Math.max(0,t.spread)*a,o=new Float64Array(e),l=new Float64Array(e);for(let c=0;c<e;c++){let u={...Cf(c,e,t),rotation:0};u.y-=t.lift;let d=0,f=0;for(let h=0;h<e;h++){if(h===c)continue;let g=Cf(h,e,t);h>c?f=Math.max(f,w2(u,g,a,i)):d=Math.max(d,w2(g,u,a,i))}o[c]=d+r,l[c]=f+r}let s={count:e,left:o,right:l};return T2.set(t,s),s}function Tl(e,t,n,a=-1){let i=Cf(e,t,n);if(a<0||a>=t)return i;if(e===a)return{x:i.x,y:i.y-n.lift,rotation:0};let r=aA(t,n);return i.x+=e>a?r.right[a]:-r.left[a],i}function M2(e,t){return _f(Math.floor(_f(e,0,.9999)*t),0,Math.max(0,t-1))}function A2(e,t,n){return n.stackFrom==="right"?e:t-1-e}function E2(e,t,n){let a=Math.abs(Math.cos(e*Rf)),i=Math.abs(Math.sin(e*Rf));return{x:(a*t+i*n)/2,y:(i*t+a*n)/2}}function W0(e,t,n){let a=Math.max(40,n.cardWidth),i=_f(n.aspectRatio,.3,3),r=a/i,o=16,l=Math.max(1,e-o*2),s=(t-1)/2,c=Math.max(0,n.spacing),u=c;for(let m=0;m<t;m++){let b=Math.abs(m-s);if(!b)continue;let v=E2(n.tilt*((m-s)/Math.max(1,s)),a,r).x;u=Math.min(u,(l/2-v)/(b*a))}u=_f(u,c*.4,c);let d={...n,cardWidth:a,aspectRatio:i,spacing:u},f=1,h=0,g=1/0,p=0;for(let m=0;m<t;m++){let b=Cf(m,t,d),v=E2(b.rotation,a,r);f=Math.max(f,Math.abs(b.x)+v.x),g=Math.min(g,b.y-v.y),h=Math.min(h,b.y-v.y,b.y-d.lift-r/2),p=Math.max(p,b.y+v.y)}t||(g=0);let y=Math.min(1,l/(f*2));return{fit:y,width:a*y,height:r*y,originX:e/2,originY:-h*y+o,stageHeight:(p-h)*y+o*2,bandTop:o+(g-h)*y,bandBottom:o+(p-h)*y,spacing:u,options:d}}function iA(e,t){let n=t?.top??0,a=t?.bottom??innerHeight;for(let i=e.parentElement;i;i=i.parentElement){if(!/^(auto|scroll|hidden|clip)$/.test(getComputedStyle(i).overflowY))continue;let r=i.getBoundingClientRect(),o=i.offsetHeight?r.height/i.offsetHeight:1,l=r.top+i.clientTop*o;n=Math.max(n,l),a=Math.min(a,l+i.clientHeight*o)}return{top:n,bottom:a}}function _2(e,{viewportStart:t=85,viewportStartUp:n,once:a=!0,played:i=!1,play:r,reset:o,finish:l,isPlaying:s=()=>!1,entryElement:c=e,entrySide:u=null}){let d=matchMedia("(prefers-reduced-motion: reduce)"),f=i,h=!i,g=!1,p=u,y=0,m=0,b=[],v=()=>{m++,cancelAnimationFrame(y),b.forEach(w=>w.disconnect()),b=[]},S=()=>{f=!0,h=!1},x=()=>{if(v(),g||d.matches||a&&f)return;if(typeof IntersectionObserver>"u"){S(),r();return}let w=Number.isFinite(t)?Math.min(100,Math.max(1,t)):85,E=typeof n=="number"&&Number.isFinite(n)?Math.min(100,Math.max(0,n)):100-w,M=m,A={},G=()=>{if(!(g||d.matches||M!==m))if(A.visible===!1){if(!a){let B=!h||f||s();f=!1,h=!0,B&&o()}}else A.visible&&h&&p&&A[p]&&!s()&&(S(),r(),a&&v())},C=(B,k)=>{let F=new IntersectionObserver(Y=>{if(g||M!==m)return;let H=Y.at(-1);if(H){if(A[B]=H.isIntersecting,B==="visible")if(H.isIntersecting)p||(p="below");else{let{top:K,bottom:oe}=iA(e,H.rootBounds);H.boundingClientRect.bottom<=K?p="above":H.boundingClientRect.top>=oe&&(p="below")}cancelAnimationFrame(y),y=requestAnimationFrame(G)}},{rootMargin:k,threshold:0});b.push(F),F.observe(B==="visible"?e:c)};C("visible","0px"),C("below",`0px 0px -${innerHeight*(1-w/100)}px 0px`),C("above",`-${innerHeight*E/100}px 0px 0px 0px`)},T=()=>{d.matches?(v(),l()):x()};return window.addEventListener("resize",x),d.addEventListener("change",T),d.matches?l():x(),{markPlayed:S,getEntrySide:()=>p,disconnect:()=>{g=!0,v(),window.removeEventListener("resize",x),d.removeEventListener("change",T)}}}function R2(e,t,n){if(e<=0)return 0;let a=1-.68*Math.max(0,Math.min(1,n)),i=6.6/Math.max(.05,t);if(a>=.999)return 1-(1+i*e)*Math.exp(-i*e);let r=i*Math.sqrt(1-a*a);return 1-Math.exp(-a*i*e)*(Math.cos(r*e)+a*i/r*Math.sin(r*e))}function j0(e,t){let n=1-.68*Math.max(0,Math.min(1,t)),a=6.6/Math.max(.05,e),i=.001;if(n>=.999){let r=Math.log(1/i)/a;for(let o=0;o<8;o++)r=(Math.log(1+a*r)+Math.log(1/i))/a;return r}return Math.log(1/(i*Math.sqrt(1-n*n)))/(n*a)}var Y0=Math.PI/180;function V0(e,t,n,a){let i=Math.exp(-n*a),r=e.x-t,o=(e.v+n*r)*a;e.x=t+(r+o)*i,e.v=(e.v-n*o)*i}function C2(e,t,n,a){let{stage:i,cards:r,heading:o}=e,l=r.length,s=i.closest(".fan-gallery"),c=t,u=W0(i.clientWidth,l,c),d=-1,f=[],h=0,g=()=>{f=r.map((D,Q)=>c.stackFrom==="right"?l-1-Q:Q),h=(l-1)*Math.max(0,c.stagger)+j0(c.speed,c.bounce)};g();let p=null,y=0,m=null,b=-1,v=r.map(()=>({x:{x:0,v:0},y:{x:0,v:0},r:{x:0,v:0},tx:0,ty:0,tr:0})),S=()=>{for(let D=0;D<l;D++){let Q=Tl(D,l,u.options),de=Tl(D,l,u.options,b),te=v[D];te.tx=(de.x-Q.x)*u.fit,te.ty=(de.y-Q.y)*u.fit,te.tr=de.rotation-Q.rotation}},x=()=>{for(let D of v)D.x.x=D.tx,D.y.x=D.ty,D.r.x=D.tr,D.x.v=D.y.v=D.r.v=0},T=0,w=0,E=r.map(()=>({transform:"",z:-1,opacity:-1})),M=-1,A=(D,Q,de)=>{let te=u.fit,W=Tl(D,l,u.options),Z=W.x*te,R=W.y*te,q=W.rotation,L=0,U=1,P=Q;if(P<1||P>1){let pe=u.height,ye=pe*3.2,ee=(he,ce)=>({angle:Math.atan2(he,ye-ce)/Y0,reach:Math.hypot(he,ye-ce)}),ne=(he,ce)=>{Z=Math.sin(he*Y0)*ce,R=ye-Math.cos(he*Y0)*ce},be=c.stackFrom==="right"?1:-1;if(c.entrance==="stack"){let he=ee(Z,R);ne(he.angle*P,he.reach),q*=P}else if(c.entrance==="deal"){let he=be*(u.originX+u.width*1.2),ce=u.stageHeight-u.originY+pe*.4,we=(he+Z)/2,Te=Math.min(ce,R)-pe*.9,se=1-P;Z=se*se*he+2*se*P*we+P*P*Z,R=se*se*ce+2*se*P*Te+P*P*R,q=be*-75+(q-be*-75)*P}else if(c.entrance==="circular"||c.entrance==="deck"){let he=be*100,ce=ee(Z,R),we;if(c.entrance==="circular")we=he+(ce.angle-he)*P;else{let Te=c.stackFrom==="right"?l-1:0,se=Tl(Te,l,u.options),Ce=ee(se.x*te,se.y*te).angle,Ae=Math.max(0,Math.min(1,(P-.55)/.45)),ze=Ae*Ae*(3-2*Ae);we=he+(Ce-he)*de+(ce.angle-Ce)*ze}ne(we,ce.reach),q+=we-ce.angle}else if(c.entrance==="rise"){let he=u.stageHeight-u.originY+pe*.9,ce=D*37%11-5;R=he+(R-he)*P,q=q+ce*4*(1-P)}else L=90*(1-P),U=Math.max(0,Math.min(1,P*3))}let re=v[D];return{x:Z+re.x.x,y:R+re.y.x,rotation:q+re.r.x,rotateY:L,opacity:U}},G=D=>{let Q=p,de=Q===null?0:Q===1/0?1:R2(Q,c.speed,c.bounce);for(let te=0;te<l;te++){if(D&&!D[te])continue;let W=f[te]*Math.max(0,c.stagger),Z=Q===null?0:Q===1/0?1:R2(Q-W,c.speed,c.bounce),R=A(te,Z,de),q=u.originX+R.x-u.width/2,L=u.originY+R.y-u.height/2,U=`translate(${q.toFixed(2)}px,${L.toFixed(2)}px) rotate(${R.rotation.toFixed(3)}deg)`+(R.rotateY?` perspective(1400px) rotateY(${R.rotateY.toFixed(2)}deg)`:""),P=1+A2(te,l,u.options)+(te===b?l:0),re=E[te],pe=r[te].style;re.transform!==U&&(pe.transform=re.transform=U),re.z!==P&&(pe.zIndex=String(re.z=P));let ye=Math.round(R.opacity*1e3)/1e3;re.opacity!==ye&&(pe.opacity=String(re.opacity=ye))}if(o){let te=Q===null?0:Q===1/0?1:Math.min(1,Math.max(0,Q/(c.speed*.8)));te!==M&&(o.style.opacity=String(M=te))}},C=(D,Q)=>Math.abs(D.x-Q)<.02&&Math.abs(D.v)<.05,B=D=>!C(D.x,D.tx)||!C(D.y,D.ty)||!C(D.r,D.tr),k=()=>p!==null&&p!==1/0,F=()=>k()||v.some(B),Y=new Uint8Array(l),H=!0,K=D=>{T=0;let Q=w?Math.min(.05,(D-w)/1e3):1/60;w=D;let de=6.6/Math.max(.05,c.hoverSpeed);Y.fill(0);for(let W=0;W<l;W++){let Z=v[W];B(Z)&&(V0(Z.x,Z.tx,de,Q),V0(Z.y,Z.ty,de,Q),V0(Z.r,Z.tr,de,Q),B(Z)||(Z.x.x=Z.tx,Z.y.x=Z.ty,Z.r.x=Z.tr,Z.x.v=Z.y.v=Z.r.v=0),Y[W]=1)}if(k()){if(p=(D-y)/1e3,p>=h){p=1/0;let W=m;m=null,W?.()}H=!0}G(H?void 0:Y),H=!1;let te=!F();I(!te),te?w=0:T=requestAnimationFrame(K)},oe=!1,I=D=>{D!==oe&&(oe=D,i.classList.toggle("is-moving",D),s?.classList.toggle("is-animating",D))},N=()=>{I(!0),T||(T=requestAnimationFrame(K))},le=D=>D===b?!1:(b>=0&&r[b]?.removeAttribute("aria-current"),b=D,b>=0&&r[b]?.setAttribute("aria-current","true"),s?.classList.toggle("is-active",b>=0),!0),$=()=>{d=i.clientWidth,u=W0(i.clientWidth,l,c),S(),i.style.height=`${u.stageHeight}px`;let D=Math.max(0,c.radius)*u.fit;for(let Q of r)Q.style.width=`${u.width}px`,Q.style.height=`${u.height}px`,Q.style.borderRadius=`${D}px`;a?.({spacing:u.spacing,requestedSpacing:Math.max(0,c.spacing),scale:u.fit})};return{measure(){return d===i.clientWidth?!1:($(),x(),G(),!0)},update(D){c=D,g(),$(),H=!0,n.matches?(x(),G()):(G(),N())},reset(){p=null,m=null,T||I(!1),G()},play(D){p=0,y=performance.now(),w=0,m=D,G(),N()},finish(){p=1/0,m=null,T||I(!1),G()},focusCard(D){le(D===null?-1:Math.round(D))&&(S(),H=!0,n.matches?(x(),G()):N())},focusPoint(D,Q){let de=i.getBoundingClientRect(),te=Q-de.top,W=b>=0?Math.max(0,c.lift)*u.fit:0;if(te<u.bandTop-W-8||te>u.bandBottom+8){this.focusCard(null);return}let Z=Math.max(.001,u.options.spacing*u.options.cardWidth*u.fit),R=u.originX+Tl(0,l,u.options).x*u.fit-Z/2;this.focusCard(M2((D-de.left-R)/(Z*l),l))},cancel(){cancelAnimationFrame(T),T=0,w=0,m=null,I(!1)},destroy(){this.cancel(),le(-1)}}}function L2(e,t,n,a,i,r){let o=a,l=window.matchMedia("(prefers-reduced-motion: reduce)"),s=C2({stage:t,cards:n,heading:e.querySelector(".fan-gallery-heading")},o,l,r),c="idle",u=!1,d=!1,f=!1,h,g=k=>{e.dataset.state=c=k},p=()=>{s.cancel(),s.finish(),g("finished")},y=()=>{if(l.matches){p();return}s.cancel(),s.reset(),g("idle")},m=()=>{if(!f){if(u=!0,h?.markPlayed(),l.matches||j0(o.speed,o.bounce)<=0){p();return}s.cancel(),g("playing"),s.play(()=>g("finished"))}},b=k=>{c!=="idle"&&s.focusCard(k<0?null:k)},v=(k,F)=>{c!=="idle"&&s.focusPoint(k,F)},S=k=>{o=k,s.update(k)},x=k=>{if(!d){i.current=k;return}i.current=null,k==="play"?m():k==="reset"?y():p()},T=()=>{s.measure()&&(e.dataset.ready="true")};T();let w,E=new ResizeObserver(()=>{w===void 0&&(w=requestAnimationFrame(()=>{w=void 0,f||T()}))});E.observe(t);let M=()=>{o.trigger==="hover"&&c!=="playing"&&m()},A=k=>{(!k.relatedTarget||!e.contains(k.relatedTarget))&&M()},G=k=>{k.pointerType!=="mouse"&&M()},C=()=>{l.matches&&p()};return e.addEventListener("pointerenter",M),e.addEventListener("focusin",A),e.addEventListener("pointerdown",G),l.addEventListener("change",C),Promise.resolve().then(()=>{f||(d=!0,i.current?x(i.current):l.matches?p():o.trigger==="auto"?m():y(),o.trigger==="scroll"&&(h=_2(e,{viewportStart:o.viewportStart,viewportStartUp:o.viewportStartUp,once:o.once,played:u,play:m,reset:y,finish:p,isPlaying:()=>c==="playing"})))}),{dispatch:x,activate:b,point:v,update:S,destroy:()=>{f=!0,h?.disconnect(),E.disconnect(),w!==void 0&&cancelAnimationFrame(w),l.removeEventListener("change",C),e.removeEventListener("pointerenter",M),e.removeEventListener("focusin",A),e.removeEventListener("pointerdown",G),s.destroy(),delete e.dataset.state,delete e.dataset.ready}}}var oi=Ye(vt(),1),Tr={entrance:"stack",radius:18,speed:.7,stagger:.09,bounce:.35,hoverSpeed:.28},D2=(0,Bn.forwardRef)(function({items:t,entrance:n=Tr.entrance,cardWidth:a=Va.cardWidth,aspectRatio:i=Va.aspectRatio,spacing:r=Va.spacing,curve:o=Va.curve,tilt:l=Va.tilt,lift:s=Va.lift,spread:c=Va.spread,stackFrom:u=Va.stackFrom,radius:d=Tr.radius,speed:f=Tr.speed,stagger:h=Tr.stagger,bounce:g=Tr.bounce,hoverSpeed:p=Tr.hoverSpeed,title:y="",subtitle:m="",showTitle:b=!1,trigger:v="scroll",viewportStart:S=75,viewportStartUp:x,once:T=!0,ariaLabel:w="Fan gallery",onLayout:E,className:M="",style:A},G){let C=(0,Bn.useRef)(null),B=(0,Bn.useRef)(null),k=(0,Bn.useRef)([]),F=(0,Bn.useRef)(null),Y=(0,Bn.useRef)(null);(0,Bn.useImperativeHandle)(G,()=>{let $=D=>{Y.current=D,F.current?.dispatch(D)};return{play:()=>$("play"),reset:()=>$("reset"),finish:()=>$("finish"),replay:()=>$("play")}},[]);let H={entrance:n,cardWidth:a,aspectRatio:i,spacing:r,curve:o,tilt:l,lift:s,spread:c,stackFrom:u,radius:d,speed:f,stagger:h,bounce:g,hoverSpeed:p,trigger:v,viewportStart:S,viewportStartUp:x,once:T},K=(0,Bn.useRef)(H);K.current=H;let oe=(0,Bn.useRef)(E);oe.current=E;let I=t.map($=>$.href?"a":"b").join("");(0,Bn.useEffect)(()=>{let $=C.current,D=B.current;if(!$||!D||!t.length)return;let Q=k.current.slice(0,t.length).filter(te=>!!te),de=L2($,D,Q,K.current,Y,te=>oe.current?.(te));return F.current=de,()=>{de.destroy(),F.current=null}},[I,b,y,m,v,S,x,T]);let N=JSON.stringify(H),le=(0,Bn.useRef)(N);return(0,Bn.useEffect)(()=>{le.current!==N&&(le.current=N,F.current?.update(K.current))},[N]),(0,oi.jsxs)("section",{ref:C,className:`fan-gallery ${M}`,style:A,"aria-label":w,children:[b&&(y||m)&&(0,oi.jsxs)("header",{className:"fan-gallery-heading",children:[y&&(0,oi.jsx)("h2",{children:y}),m&&(0,oi.jsx)("p",{children:m})]}),(0,oi.jsx)("div",{ref:B,className:"fan-gallery-stage",onPointerMove:$=>{$.pointerType!=="touch"&&F.current?.point($.clientX,$.clientY)},onPointerLeave:()=>{let $=k.current.findIndex(D=>D===document.activeElement);F.current?.activate($)},onBlur:$=>{$.currentTarget.contains($.relatedTarget)||F.current?.activate(-1)},children:t.map(($,D)=>{let Q={className:"fan-gallery-card",ref:te=>{k.current[D]=te},"aria-label":$.alt||`Image ${D+1}`,onFocus:()=>F.current?.activate(D),onKeyDown:te=>{let W=te.key==="ArrowRight"?(D+1)%t.length:te.key==="ArrowLeft"?(D-1+t.length)%t.length:te.key==="Home"?0:te.key==="End"?t.length-1:-1;W>=0&&(te.preventDefault(),k.current[W]?.focus({preventScroll:!0})),te.key==="Escape"&&(F.current?.activate(-1),te.currentTarget instanceof HTMLElement&&te.currentTarget.blur())}},de=(0,oi.jsx)("img",{src:$.src,alt:$.alt,draggable:!1,loading:"lazy",decoding:"async"});return $.href?(0,oi.jsx)("a",{...Q,href:$.href,children:de},D):(0,oi.jsx)("button",{...Q,type:"button",onClick:()=>F.current?.activate(D),children:de},D)})})]})});var Sa=Ye(fn(),1);var Mr=["circle","triangle","square","cloud","teardrop","puff"],Q0=e=>Mr.includes(e),Df=["#3c82f6","#eb4699","#f19c38","#ea4044","#8a5cf6","#54b9a7","#906a44","#ed712e","#5bc67a"],rA={circle:[0,6],triangle:[1,7],square:[2],cloud:[5,8,2],teardrop:[4],puff:[3]};function P2(e,t,n){let a=rA[e];return a[Math.abs(Math.floor(t))%a.length]%Math.max(1,n)}var Al=Math.PI*2;function oA(e,t,n,a,i){return Array.from({length:i},(r,o)=>{let l=o/i*Al;return[e+Math.cos(l)*a,t,n+Math.sin(l)*a]})}function k2(e,t,n,a,i){return Array.from({length:i},(r,o)=>{let l=o/i*Al;return[e+Math.cos(l)*a,t+Math.sin(l)*a,n]})}var lA=1,sA={circle:()=>({pieces:[{points:[[0,0,0]],radius:1}],face:{type:"curved",c:[0,0,0],r:[1,1,1],maxTurn:.75},eye:{halfWidth:.14,halfHeight:.28,spread:.24},areaScale:1}),triangle:()=>({pieces:[{points:oA(0,.575,0,1.14-.16,40),balls:[[[0,-.575,0],.49]],radius:.16}],view:{pitch:-.315,yaw:0},face:{type:"curved",c:[0,.2,.15],r:[.78,.66,.66],maxTurn:.6},eye:{halfWidth:.12,halfHeight:.27,spread:.21},areaScale:1.05}),square:()=>{let n=[];for(let l of[-.88,.88])for(let s of[-.88,.88])for(let c of[-.88,.88])n.push([l,s,c]);let a=.19,i=.48,r=.3,o=.13;return{pieces:[{points:n,radius:.12}],view:{pitch:-.32,yaw:-.5},face:{type:"flat",o:[0,0,1],u:[1,0,0],v:[0,1,0],maxU:1-o-r-a,maxV:1-o-i},eye:{halfWidth:a,halfHeight:i,spread:r},areaScale:1.1}},cloud:()=>({pieces:[{points:[[-.228,-.376,-.12]],radius:.582},{points:[[.395,-.328,.12]],radius:.46},{points:[[-.627,.132,.1]],radius:.538},{points:[[.551,.239,-.08]],radius:.508},{points:[[-.057,.371,.12]],radius:.49},{points:[[0,0,0]],radius:.5,collide:!1}],face:{type:"curved",c:[0,.05,0],r:[.8,.62,.5],maxTurn:.55},eye:{halfWidth:.13,halfHeight:.29,spread:.22},areaScale:1.12}),teardrop:()=>({pieces:[{points:[[0,-.845,0]],balls:[[[0,.1,0],.992]],radius:.349}],face:{type:"curved",c:[0,.1,0],r:[.92,.92,.92],maxTurn:.7},eye:{halfWidth:.13,halfHeight:.26,spread:.24},areaScale:1}),puff:()=>{let t=lA/2,n=(a,i,r,o=!0)=>({points:[...k2(a,i,t-.05,r-.05,18),...k2(a,i,-t+.05,r-.05,18)],radius:.05,collide:o});return{pieces:[...Array.from({length:6},(a,i)=>{let r=-Math.PI/2+i*Al/6;return n(Math.cos(r)*.57,Math.sin(r)*.57,.42)}),n(0,0,.6,!1)],view:{pitch:.42,yaw:-.28},face:{type:"flat",o:[0,0,t],u:[1,0,0],v:[0,1,0],maxU:.2,maxV:.2},eye:{halfWidth:.13,halfHeight:.32,spread:.26},areaScale:1.05}}};function Z0(e,t,n=new Float64Array(9)){let a=Math.cos(e),i=Math.sin(e),r=Math.cos(t),o=Math.sin(t);return n[0]=r,n[1]=0,n[2]=o,n[3]=i*o,n[4]=a,n[5]=-i*r,n[6]=-a*o,n[7]=i,n[8]=a*r,n}var li=new Float64Array(256),si=new Float64Array(256),z2=new Int32Array(256),Er=new Int32Array(512),Ml=28,uA=Float64Array.from({length:Ml},(e,t)=>Math.cos(t/Ml*Al)),cA=Float64Array.from({length:Ml},(e,t)=>Math.sin(t/Ml*Al));function su(e,t,n){let a=e.count;n.radius=e.radius;for(let u=0;u<a;u++){let d=e.x[u],f=e.y[u],h=e.z[u];li[u]=t?t[0]*d+t[1]*f+t[2]*h:d,si[u]=t?t[3]*d+t[4]*f+t[5]*h:f}for(let u=0;u<e.balls;u++){let d=e.bx[u],f=e.by[u],h=e.bz[u],g=t?t[0]*d+t[1]*f+t[2]*h:d,p=t?t[3]*d+t[4]*f+t[5]*h:f,y=e.br[u]-e.radius;for(let m=0;m<Ml;m++)li[a]=g+uA[m]*y,si[a]=p+cA[m]*y,a++}if(a===1){n.x[0]=li[0],n.y[0]=si[0],n.count=1,K0(n);return}for(let u=0;u<a;u++)z2[u]=u;let i=z2.subarray(0,a);i.sort((u,d)=>li[u]-li[d]||si[u]-si[d]);let r=(u,d,f)=>(li[d]-li[u])*(si[f]-si[u])-(si[d]-si[u])*(li[f]-li[u]),o=0;for(let u=0;u<a;u++){let d=i[u];for(;o>=2&&r(Er[o-2],Er[o-1],d)<=1e-10;)o--;Er[o++]=d}let l=o+1;for(let u=a-2;u>=0;u--){let d=i[u];for(;o>=l&&r(Er[o-2],Er[o-1],d)<=1e-10;)o--;Er[o++]=d}o=Math.max(1,o-1);let s=0;for(let u=0;u<o;u++){let d=li[Er[u]],f=si[Er[u]];s&&Math.abs(d-n.x[s-1])<1e-9&&Math.abs(f-n.y[s-1])<1e-9||(n.x[s]=d,n.y[s]=f,s++)}n.count=s;let c=0;for(let u=0;u<s;u++){let d=u+1===s?0:u+1;c+=n.x[u]*n.y[d]-n.x[d]*n.y[u]}if(c<0)for(let u=0,d=s-1;u<d;u++,d--){let f=n.x[u],h=n.y[u];n.x[u]=n.x[d],n.y[u]=n.y[d],n.x[d]=f,n.y[d]=h}K0(n)}function kf(e){let t=Math.max(1,e.count+e.balls*Ml);return{x:new Float64Array(t),y:new Float64Array(t),nx:new Float64Array(t),ny:new Float64Array(t),count:0,radius:e.radius,cx:0,cy:0,bound:0}}function K0(e){let{count:t,x:n,y:a}=e,i=0,r=0;for(let l=0;l<t;l++)if(i+=n[l],r+=a[l],t>1){let s=l+1===t?0:l+1,c=n[s]-n[l],u=a[s]-a[l],d=Math.hypot(c,u)||1;e.nx[l]=u/d,e.ny[l]=-c/d}i/=t,r/=t;let o=0;for(let l=0;l<t;l++)o=Math.max(o,Math.hypot(n[l]-i,a[l]-r));e.cx=i,e.cy=r,e.bound=o+e.radius}function fA(e,t,n){let{x:a,y:i,count:r,radius:o}=e;if(r===1)return Math.hypot(t-a[0],n-i[0])-o;let l=!0,s=1/0;for(let c=0;c<r;c++){let u=c+1===r?0:c+1,d=a[u]-a[c],f=i[u]-i[c],h=Math.max(0,Math.min(1,((t-a[c])*d+(n-i[c])*f)/(d*d+f*f)));s=Math.min(s,Math.hypot(t-a[c]-d*h,n-i[c]-f*h)),(t-a[c])*e.nx[c]+(n-i[c])*e.ny[c]>0&&(l=!1)}return(l?-s:s)-o}function J0(e,t,n){let a=1/0;for(let i of e)a=Math.min(a,fA(i,t,n));return a}function El(e,t){return t?[t[0]*e[0]+t[1]*e[1]+t[2]*e[2],t[3]*e[0]+t[4]*e[1]+t[5]*e[2],t[6]*e[0]+t[7]*e[1]+t[8]*e[2]]:e}function dA(e){let t=sA[e](),n=t.view?Z0(t.view.pitch,t.view.yaw):null,a=t.pieces.map(w=>{let E=w.points.map(A=>El(A,n)),M=(w.balls??[]).map(([A,G])=>[El(A,n),G]);return{x:Float64Array.from(E,A=>A[0]),y:Float64Array.from(E,A=>A[1]),z:Float64Array.from(E,A=>A[2]),count:E.length,bx:Float64Array.from(M,A=>A[0][0]),by:Float64Array.from(M,A=>A[0][1]),bz:Float64Array.from(M,A=>A[0][2]),br:Float64Array.from(M,A=>A[1]),balls:M.length,radius:w.radius,collide:w.collide!==!1}}),i=t.face.type==="curved"?{...t.face,c:El(t.face.c,n)}:{...t.face,o:El(t.face.o,n),u:El(t.face.u,n),v:El(t.face.v,n)},r=()=>a.map(w=>{let E=kf(w);return su(w,null,E),E}),o=w=>{let E=1/0,M=1/0,A=-1/0,G=-1/0;for(let K of w)E=Math.min(E,K.cx-K.bound),A=Math.max(A,K.cx+K.bound),M=Math.min(M,K.cy-K.bound),G=Math.max(G,K.cy+K.bound);let C=Math.max(A-E,G-M)/160,B=C*C,k=0,F=0,Y=0,H=0;for(let K=M+C/2;K<G;K+=C)for(let oe=E+C/2;oe<A;oe+=C)J0(w,oe,K)<=0&&(k+=B,F+=oe*B,Y+=K*B,H+=(oe*oe+K*K)*B);return{area:k,cx:F/k,cy:Y/k,sxx:H}},l=o(r()),s=0,c=0;for(let w of a)for(let E=0;E<w.count;E++)s+=w.z[E],c++;let u=s/c,d=Math.sqrt(Math.PI*t.areaScale/l.area),f=w=>[(w[0]-l.cx)*d,(w[1]-l.cy)*d,(w[2]-u)*d];a=a.map(w=>{for(let E=0;E<w.count;E++)[w.x[E],w.y[E],w.z[E]]=f([w.x[E],w.y[E],w.z[E]]);for(let E=0;E<w.balls;E++)[w.bx[E],w.by[E],w.bz[E]]=f([w.bx[E],w.by[E],w.bz[E]]),w.br[E]*=d;return w.radius*=d,w}),i=i.type==="curved"?{...i,c:f(i.c),r:[i.r[0]*d,i.r[1]*d,i.r[2]*d]}:{...i,o:f(i.o),u:[i.u[0]*d,i.u[1]*d,i.u[2]*d],v:[i.v[0]*d,i.v[1]*d,i.v[2]*d]};let h=r(),g=o(h),p=g.sxx-g.area*(g.cx*g.cx+g.cy*g.cy),y=0,m=0,b=0,v=0,S=0,x=0;for(let w of h)for(let E=0;E<w.count;E++)y=Math.max(y,Math.hypot(w.x[E],w.y[E])+w.radius),b=Math.min(b,w.x[E]-w.radius),v=Math.max(v,w.x[E]+w.radius),S=Math.min(S,w.y[E]-w.radius),x=Math.max(x,w.y[E]+w.radius);for(let w of a){for(let E=0;E<w.count;E++)m=Math.max(m,Math.hypot(w.x[E],w.y[E],w.z[E])+w.radius);for(let E=0;E<w.balls;E++)m=Math.max(m,Math.hypot(w.bx[E],w.by[E],w.bz[E])+w.br[E])}let T=a.flatMap((w,E)=>w.collide?[E]:[]);return{kind:e,pieces:a,colliderIndex:T,parts:h,colliders:T.map(w=>h[w]),area:Math.PI*t.areaScale,inertia:p,bound:y,bound3:m,left:b,right:v,top:S,bottom:x,face:i,eye:{...t.eye}}}var O2=new Map;function lo(e){let t=O2.get(e);return t||O2.set(e,t=dA(e)),t}var G2=e=>1;function $0(e,t,n,a=0,i=0){let{x:r,y:o,nx:l,ny:s,count:c}=t,u=t.radius*n;if(c===1){let p=r[0]*n+a,y=o[0]*n+i;e.moveTo(p+u,y),e.arc(p,y,u,0,Al);return}if(c===2){let p=Math.atan2(s[1],l[1]),y=Math.atan2(s[0],l[0]);e.moveTo(r[0]*n+a+Math.cos(p)*u,o[0]*n+i+Math.sin(p)*u),e.arc(r[0]*n+a,o[0]*n+i,u,p,y),e.arc(r[1]*n+a,o[1]*n+i,u,y,p),e.closePath();return}let d=p=>r[p]*n+a,f=p=>o[p]*n+i,h=p=>{let y=p+1===c?0:p+1;return(d(p)+d(y))/2+l[p]*u},g=p=>{let y=p+1===c?0:p+1;return(f(p)+f(y))/2+s[p]*u};e.moveTo(h(0),g(0));for(let p=1;p<=c;p++){let y=p===c?0:p,m=p-1,b=l[m]*l[y]+s[m]*s[y],v=y+1===c?0:y+1,S=Math.hypot(r[y]-r[m],o[y]-o[m])<F2&&Math.hypot(r[v]-r[y],o[v]-o[y])<F2;if(b>hA&&S){let x=u/(1+b);e.quadraticCurveTo(d(y)+(l[m]+l[y])*x,f(y)+(s[m]+s[y])*x,h(y),g(y))}else e.lineTo(d(y)+l[m]*u,f(y)+s[m]*u),e.arc(d(y),f(y),u,Math.atan2(s[m],l[m]),Math.atan2(s[y],l[y])),e.lineTo(h(y),g(y))}e.closePath()}var hA=Math.cos(.44),F2=.3,Lf=7;function mA(e,t){let n=Math.max(0,t-e),a=[];for(let i=0;i<=Lf;i++){let r=Math.PI+Math.PI*i/Lf;a.push(Math.cos(r)*e,-n+Math.sin(r)*e)}for(let i=0;i<=Lf;i++){let r=Math.PI*i/Lf;a.push(Math.cos(r)*e,n+Math.sin(r)*e)}return a}var B2=new Map;function pA(e){let t=B2.get(e.kind);return t||(t=Float64Array.from(mA(e.eye.halfWidth,e.eye.halfHeight)),B2.set(e.kind,t)),t}var lu=3;function U2(e,t,n,a,i,r=null){let o=pA(e),l=o.length/2,{spread:s}=e.eye,c=e.face,u=Math.hypot(t,n);if(u>1&&(t/=u,n/=u),lu=3,c.type==="flat"){let v=t*c.maxU,S=n*c.maxV,{o:x,u:T,v:w}=c;if(r){let E=T[1]*w[2]-T[2]*w[1],M=T[2]*w[0]-T[0]*w[2],A=T[0]*w[1]-T[1]*w[0];(r[6]*E+r[7]*M+r[8]*A)*Math.sign(A||1)<.08*Math.hypot(E,M,A)&&(lu=0)}for(let E=0;E<2;E++){let M=E?1:-1;for(let A=0;A<l;A++){let G=v+M*s+o[A*2],C=S+o[A*2+1]*a,B=x[0]+T[0]*G+w[0]*C,k=x[1]+T[1]*G+w[1]*C,F=x[2]+T[2]*G+w[2]*C,Y=(E*l+A)*2;i[Y]=r?r[0]*B+r[1]*k+r[2]*F:B,i[Y+1]=r?r[3]*B+r[4]*k+r[5]*F:k}}return l}let d=Math.min(1,Math.hypot(t,n))*c.maxTurn,f=Math.sin(d),h=Math.cos(d),g=Math.hypot(t,n)||1,p=-n/g,y=t/g,{c:m,r:b}=c;for(let v=0;v<2;v++){let S=v?1:-1;for(let x=-1;x<l;x++){let T=(S*s+(x<0?0:o[x*2]))/b[0],w=(x<0?0:o[x*2+1])*a/b[1],E=Math.hypot(T,w),M=E>1e-9?Math.sin(E)/E:1,A=T*M,G=w*M,C=Math.cos(E),B=p*A+y*G,k=A*h+y*C*f+p*B*(1-h),F=G*h-p*C*f+y*B*(1-h),Y=C*h+(p*G-y*A)*f;if(x<0){r&&r[6]*k+r[7]*F+r[8]*Y<.12&&(lu&=v?1:2);continue}let H=m[0]+b[0]*k,K=m[1]+b[1]*F,oe=m[2]+b[2]*Y,I=(v*l+x)*2;i[I]=r?r[0]*H+r[1]*K+r[2]*oe:H,i[I+1]=r?r[3]*H+r[4]*K+r[5]*oe:K}}return l}function gA(e,t,n,a,i,r){e.beginPath();for(let o of t)$0(e,o,a,i,r);e.fillStyle=n,e.fill()}function bA(e){if(typeof OffscreenCanvas<"u")return new OffscreenCanvas(e,e);let t=document.createElement("canvas");return t.width=t.height=e,t}function N2(e,t,n){let a=e.bound+.04,i=Math.max(4,Math.ceil(a*2*n)+2),r=bA(i),o=r.getContext("2d");return o&&gA(o,e.parts,t,n,i/2,i/2),{image:r,extent:i/2/n,radius:n}}var Rn={variant:"solids",shape:"mixed",depth:"3d",faces:!0,faceColor:"#ffffff",followCursor:!0,cursorFollowRatio:.4,count:22,size:50,sizeVariation:.15,spawnRate:14,appearanceDuration:.55,gravity:1600,wind:0,restitution:.42,friction:.45,damping:0,spin:1,seed:52490,paused:!1,interactive:!0,colors:Df,background:"var(--theme-background, Canvas)"},vA=400,xa=(e,t,n,a)=>Math.max(t,Math.min(n,Number.isFinite(e)?e:a));function H2(e){return{...e,variant:"solids",shape:e.shape==="mixed"||Mr.includes(e.shape)?e.shape:"mixed",depth:e.depth==="2d"?"2d":"3d",followCursor:e.followCursor!==!1,cursorFollowRatio:xa(e.cursorFollowRatio,0,1,Rn.cursorFollowRatio),count:Math.round(xa(e.count,0,vA,Rn.count)),size:xa(e.size,8,80,Rn.size),sizeVariation:xa(e.sizeVariation,0,.8,Rn.sizeVariation),spawnRate:xa(e.spawnRate,.2,30,Rn.spawnRate),appearanceDuration:xa(e.appearanceDuration,0,5,Rn.appearanceDuration),gravity:xa(e.gravity,-4e3,4e3,Rn.gravity),wind:xa(e.wind,-600,600,0),restitution:xa(e.restitution,0,.95,Rn.restitution),friction:xa(e.friction,0,1,Rn.friction),damping:xa(e.damping,0,5,Rn.damping),spin:xa(e.spin,0,4,Rn.spin),seed:Math.round(xa(e.seed,0,1e5,Rn.seed)),colors:e.colors?.length?e.colors.slice(0,12):Rn.colors}}function ep(e){let t=e>>>0;return()=>{t+=1831565813;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}var q2=4,yA=420,Ff=.5,tp=3,xA=7,SA=.45,np=4200,X2=1048575,wA=9,I2=55,W2=13,zf=14,TA=5,EA=1.6,Y2=()=>({id:0,ax:0,ay:0,bx:0,by:0,separation:0,normalImpulse:0,tangentImpulse:0,maxNormalImpulse:0,normalMass:0,tangentMass:0,relativeVelocity:0}),J2=()=>({key:0,a:null,b:null,nx:0,ny:0,count:0,points:[Y2(),Y2()],touching:!1,fresh:!0});function $2(e,t,n,a,i){let r={id:e,shape:t,x:a,y:i,angle:0,vx:0,vy:0,w:0,radius:n,growth:1,inverseMass:0,inverseInertia:0,awake:!0,sleepTime:0,island:0,entered:!1,outside:0,leaving:0,skipped:!1,touching:!1,pitch:0,yaw:0,pitchRate:0,yawRate:0,turned:!1,rotation:new Float64Array(9),paint:[],local:[],dx:0,dy:0,da:0,root:0,minX:0,minY:0,maxX:0,maxY:0,parts:[]};return ip(r,t),so(r,n),r}function ip(e,t){e.shape=t,e.paint=t.pieces.map(n=>{let a=kf(n);return su(n,null,a),a}),e.local=t.colliderIndex.map(n=>e.paint[n]),e.parts=t.colliderIndex.map(n=>kf(t.pieces[n])),e.turned=!1,e.pitch=e.yaw=0}function eS(e){let t=Math.abs(e.pitch)+Math.abs(e.yaw)>.002;if(!t&&!e.turned)return;e.turned=t;let n=e.shape.pieces;if(t){Z0(e.pitch,e.yaw,e.rotation);for(let a=0;a<n.length;a++)su(n[a],e.rotation,e.paint[a])}else{e.pitch=e.yaw=0;for(let a=0;a<n.length;a++)su(n[a],null,e.paint[a])}}function so(e,t){e.radius=t;let n=t*Math.max(.05,e.growth),a=e.shape.area*n*n/1e3;e.inverseMass=1/a,e.inverseInertia=1/(e.shape.inertia*n**4/1e3)}function tS(e,t,n){let{count:a,radius:i}=e,r=NaN,o=l=>{(Number.isNaN(r)||(n>0?l<r:l>r))&&(r=l)};for(let l=0;l<a;l++){let s=t-e.x[l];if(Math.abs(s)<=i){let g=Math.sqrt(i*i-s*s);o(e.y[l]-n*g)}if(a===1)break;let c=e.ny[l];if(n>0?c>=0:c<=0)continue;let u=l+1===a?0:l+1,d=e.x[l]+e.nx[l]*i,f=e.x[u]+e.nx[l]*i;if((t-d)*(t-f)>0||d===f)continue;let h=(t-d)/(f-d);o(e.y[l]+(e.y[u]-e.y[l])*h+c*i)}return r}function Fi(e,t=0){let n=e.radius*e.growth,a=Math.cos(e.angle),i=Math.sin(e.angle),r=1/0,o=1/0,l=-1/0,s=-1/0,c=e.local;for(let u=0;u<c.length;u++){let d=c[u],f=e.parts[u],h=d.radius*n;f.count=d.count;for(let y=0;y<d.count;y++){let m=d.x[y]*n,b=d.y[y]*n,v=e.x+m*a-b*i,S=e.y+m*i+b*a;f.x[y]=v,f.y[y]=S,f.nx[y]=d.nx[y]*a-d.ny[y]*i,f.ny[y]=d.nx[y]*i+d.ny[y]*a,v-h<r&&(r=v-h),v+h>l&&(l=v+h),S-h<o&&(o=S-h),S+h>s&&(s=S+h)}f.radius=h;let g=d.cx*n,p=d.cy*n;f.cx=e.x+g*a-p*i,f.cy=e.y+g*i+p*a,f.bound=d.bound*n}e.minX=r-t,e.minY=o-t,e.maxX=l+t,e.maxY=s+t}function _l(e,t,n,a,i,r){let o=e.points[t];o.ax=n,o.ay=a,o.separation=i,o.id=r}function MA(e,t,n,a){let i=t.x[0]-e.x[0],r=t.y[0]-e.y[0],o=Math.hypot(i,r),l=o-e.radius-t.radius;if(l>n)return 0;let s=o>1e-9?i/o:0,c=o>1e-9?r/o:1;a.nx=s,a.ny=c;let u=e.radius+l/2;return _l(a,0,e.x[0]+s*u,e.y[0]+c*u,l,0),1}function V2(e,t,n,a,i){let r=t.x[0],o=t.y[0],l=e.radius+t.radius,s=-1/0,c=0;for(let w=0;w<e.count;w++){let E=e.nx[w]*(r-e.x[w])+e.ny[w]*(o-e.y[w]);E>s&&(s=E,c=w)}if(s-l>n)return 0;let u=c+1===e.count?0:c+1,d=e.x[c],f=e.y[c],h=e.x[u],g=e.y[u],p=e.nx[c],y=e.ny[c],m=s,b=r-p*s,v=o-y*s;if(s>0){let w=(r-d)*(h-d)+(o-f)*(g-f),E=(r-h)*(d-h)+(o-g)*(f-g);if(w<0||E<0){b=w<0?d:h,v=w<0?f:g;let M=r-b,A=o-v;if(m=Math.hypot(M,A),m-l>n)return 0;p=M/m,y=A/m}}let S=m-l,x=b+p*(e.radius+S/2),T=v+y*(e.radius+S/2);return a.nx=i?-p:p,a.ny=i?-y:y,_l(a,0,x,T,S,0),1}var ap=0;function j2(e,t){let n=-1/0;for(let a=0;a<e.count;a++){let i=e.nx[a],r=e.ny[a],o=e.x[a],l=e.y[a],s=1/0;for(let c=0;c<t.count;c++){let u=i*(t.x[c]-o)+r*(t.y[c]-l);u<s&&(s=u)}s>n&&(n=s,ap=a)}return n}var nS=0,aS=0;function AA(e,t,n,a,i,r,o,l){let s=n-e,c=a-t,u=o-i,d=l-r,f=e-i,h=t-r,g=s*s+c*c,p=u*u+d*d,y=u*f+d*h,m=s*f+c*h,b=s*u+c*d,v=g*p-b*b,S=v>1e-12?Math.max(0,Math.min(1,(b*y-m*p)/v)):0,x=(b*S+y)/p;x<0?(x=0,S=Math.max(0,Math.min(1,-m/g))):x>1&&(x=1,S=Math.max(0,Math.min(1,(b-m)/g))),nS=S,aS=x}function _A(e,t,n,a){let i=e.radius+t.radius,r=j2(e,t),o=ap;if(r-i>n)return 0;let l=j2(t,e),s=ap;if(l-i>n)return 0;let c=l>r+.1*Ff,u=c?t:e,d=c?e:t,f=c?s:o,h=f+1===u.count?0:f+1,g=u.nx[f],p=u.ny[f],y=0,m=1/0;for(let R=0;R<d.count;R++){let q=g*d.nx[R]+p*d.ny[R];q<m&&(m=q,y=R)}let b=y+1===d.count?0:y+1,v=u.x[f],S=u.y[f],x=u.x[h],T=u.y[h],w=d.x[y],E=d.y[y],M=d.x[b],A=d.y[b];if(Math.max(r,l)>.1*Ff){AA(v,S,x,T,w,E,M,A);let R=nS,q=aS;if((R===0||R===1)&&(q===0||q===1)){let L=v+(x-v)*R,U=S+(T-S)*R,P=w+(M-w)*q,re=E+(A-E)*q,pe=P-L,ye=re-U,ee=Math.hypot(pe,ye);if(ee-i>n||ee<1e-9)return 0;let ne=pe/ee,be=ye/ee,he=ee-i,ce=L+ne*(u.radius+he/2),we=U+be*(u.radius+he/2);return c&&(ne=-ne,be=-be),a.nx=ne,a.ny=be,_l(a,0,ce,we,he,f<<8|y<<1|1),1}}let C=x-v,B=T-S,k=Math.hypot(C,B),F=C/k,Y=B/k,H=k,K=(w-v)*F+(E-S)*Y,oe=(M-v)*F+(A-S)*Y,I=M,N=A,le=w,$=E,D=K-oe;if(D>1e-9){if(oe<0){let R=-oe/D;I=M+(w-M)*R,N=A+(E-A)*R}if(K>H){let R=(H-oe)/D;le=M+(w-M)*R,$=A+(E-A)*R}}let Q=(I-v)*g+(N-S)*p,de=(le-v)*g+($-S)*p;a.nx=c?-g:g,a.ny=c?-p:p;let te=0,W=(u.radius-d.radius-Q)/2,Z=(u.radius-d.radius-de)/2;return Q-i<=n&&_l(a,te++,I+g*W,N+p*W,Q-i,f<<8|b<<1),de-i<=n&&_l(a,te++,le+g*Z,$+p*Z,de-i,f<<8|y<<1|65536),te}function K2(e,t,n,a){return e.count===1&&t.count===1?MA(e,t,n,a):t.count===1?V2(e,t,n,a,!1):e.count===1?V2(t,e,n,a,!0):_A(e,t,n,a)}function Of(e,t,n,a,i,r){let o=-1,l=-1,s=1/0,c=1/0;for(let d=0;d<e.count;d++){let f=a-(t*e.x[d]+n*e.y[d])-e.radius;f<s?(l=o,c=s,o=d,s=f):f<c&&(l=d,c=f)}if(s>i)return 0;r.nx=t,r.ny=n;let u=0;for(let[d,f]of[[o,s],[l,c]]){if(d<0||f>i)continue;let h=e.radius+f/2;_l(r,u++,e.x[d]+t*h,e.y[d]+n*h,f,d)}return u}function iS(){let e=[],t=[],n=[],a=new Map,i=new Map,r=[],o=0,l=0,s=0,c=1,u=null,d=()=>{let x=r.pop()??J2();return x.fresh=!0,x};function f(x){if(x)for(let T of e)!T.awake&&T.island===x&&(T.awake=!0,T.sleepTime=0,T.island=0)}function h(x){if(x.awake){x.sleepTime=0;return}f(x.island)}function g(){for(let x of e)x.awake=!0,x.sleepTime=0,x.island=0}function p(x,T,w,E){let M=T?T.id&X2:E;return((x.id&X2)*1048576+M)*1024+w*32+(T?E:31)}function y(x,T,w,E,M){x.key=E,x.a=T,x.b=w,x.count=M,x.touching=!1;let A=a.get(E);for(let G=0;G<M;G++){let C=x.points[G],B=C.ax,k=C.ay;if(C.ax=B-T.x,C.ay=k-T.y,C.bx=w?B-w.x:0,C.by=w?k-w.y:0,C.normalImpulse=0,C.tangentImpulse=0,C.maxNormalImpulse=0,C.separation<Ff&&(x.touching=!0),A){for(let F=0;F<A.count;F++)if(A.points[F].id===C.id){C.normalImpulse=A.points[F].normalImpulse,C.tangentImpulse=A.points[F].tangentImpulse;break}}}x.fresh=!A,i.set(E,x),n.push(x)}function m(x,T,w){for(let E=0;E<x.parts.length;E++){let M=x.parts[E];for(let A=0;A<T.parts.length;A++){let G=T.parts[A],C=G.cx-M.cx,B=G.cy-M.cy,k=M.bound+G.bound+w;if(C*C+B*B>k*k)continue;let F=d(),Y=K2(M,G,w,F);if(!Y){r.push(F);continue}y(F,x,T,p(x,T,E,A),Y),(F.fresh&&F.touching||u&&(u.body===x||u.body===T))&&(x.awake||h(x),T.awake||h(T))}}}function b(x,T){let w=!x.entered&&c===1,E=!x.entered&&c===-1;for(let M=0;M<x.parts.length;M++){let A=x.parts[M],G=[A.cy+A.bound+T>=s&&!E?0:-1,A.cy-A.bound-T<=0&&!w?1:-1,A.cx-A.bound-T<=0?2:-1,A.cx+A.bound+T>=l?3:-1];for(let C of G){if(C<0)continue;let B=d(),k=C===0?Of(A,0,1,s,T,B):C===1?Of(A,0,-1,0,T,B):C===2?Of(A,-1,0,0,T,B):Of(A,1,0,l,T,B);if(!k){r.push(B);continue}y(B,x,null,p(x,null,M,C),k)}}}function v(x){let T=x;for(;e[T.root]!==T;)T=e[T.root];return T}function S(x,T){let w=T.depth!=="2d";if(!l||!s||!e.reduce((R,q)=>R+(q.awake?1:0),0))return;let M=x/q2,A=1/M;for(let R of e){if(!R.awake)continue;let q=Math.hypot(R.vx,R.vy)+Math.abs(R.w)*R.radius;Fi(R,tp+q*x)}let G=a;a=i,i=G,i.clear();let C=n;n=[];for(let R of e)R.skipped=!R.awake;for(let R=1;R<t.length;R++){let q=t[R],L=R-1;for(;L>=0&&t[L].minX>q.minX;)t[L+1]=t[L],L--;t[L+1]=q}for(let R=0;R<t.length;R++){let q=t[R];for(let L=R+1;L<t.length;L++){let U=t[L];if(U.minX>q.maxX)break;if(U.minY>q.maxY||U.maxY<q.minY||!q.awake&&!U.awake)continue;let P=tp+(Math.hypot(q.vx-U.vx,q.vy-U.vy)+Math.abs(q.w)*q.radius+Math.abs(U.w)*U.radius)*x;q.id<U.id?m(q,U,P):m(U,q,P)}q.awake&&b(q,tp+Math.hypot(q.vx,q.vy)*x)}let B=new Set;for(let R of a.values())!R.a.skipped||R.b&&!R.b.skipped||i.has(R.key)||(i.set(R.key,R),B.add(R),(R.a.awake||R.b&&R.b.awake)&&n.push(R));for(let R of C)B.has(R)||r.push(R);for(let R of e)R.touching=!1;for(let R of n){R.touching&&(R.a.touching=!0,R.b&&(R.b.touching=!0));let q=R.a,L=R.b,U=q.awake?q.inverseMass:0,P=q.awake?q.inverseInertia:0,re=L&&L.awake?L.inverseMass:0,pe=L&&L.awake?L.inverseInertia:0,ye=R.nx,ee=R.ny,ne=ee,be=-ye;for(let he=0;he<R.count;he++){let ce=R.points[he],we=ce.ax*ee-ce.ay*ye,Te=ce.bx*ee-ce.by*ye,se=U+re+P*we*we+pe*Te*Te;ce.normalMass=se>0?1/se:0;let Ce=ce.ax*be-ce.ay*ne,Ae=ce.bx*be-ce.by*ne,ze=U+re+P*Ce*Ce+pe*Ae*Ae;ce.tangentMass=ze>0?1/ze:0;let X=q.vx-q.w*ce.ay,z=q.vy+q.w*ce.ax,me=L?L.vx-L.w*ce.by:0,j=L?L.vy+L.w*ce.bx:0;ce.relativeVelocity=(me-X)*ye+(j-z)*ee,ce.maxNormalImpulse=0}}let k=(R,q=10)=>{let L=2*Math.PI*R,U=2*q+M*L,P=M*L*U,re=1/(1+P);return{biasRate:L/U,massScale:P*re,impulseScale:re}},F=Math.min(60,.25*A),Y=k(F),H=k(2*F),K=T.gravity,oe=T.wind,I=1/(1+M*T.damping),N=1/(1+M*(T.damping+.35)),le=T.friction;for(let R of e)R.dx=R.dy=R.da=0;let $=k(18,1);for(let R=0;R<q2;R++){for(let q of e)if(q.awake&&(q.vx=(q.vx+M*oe)*I,q.vy=(q.vy+M*K)*I,q.w*=N,u?.body!==q)){let L=q.touching?TA:wA;q.w+=M*(-L*Math.sin(q.angle)-(q.touching?0:EA*q.w))}if(u){let q=u,L=q.body,U=Math.cos(L.angle),P=Math.sin(L.angle),re=q.localX*U-q.localY*P,pe=q.localX*P+q.localY*U,ye=L.x+re-q.targetX,ee=L.y+pe-q.targetY,ne=L.inverseMass,be=L.inverseInertia,he=ne+be*pe*pe,ce=-be*re*pe,we=ne+be*re*re,Te=he*we-ce*ce||1,se=L.vx-L.w*pe+$.biasRate*ye,Ce=L.vy+L.w*re+$.biasRate*ee,Ae=-$.massScale*((we*se-ce*Ce)/Te),ze=-$.massScale*((he*Ce-ce*se)/Te),X=M*400*Math.max(400,Math.abs(K))/ne,z=Math.hypot(Ae,ze);z>X&&(Ae*=X/z,ze*=X/z),L.vx+=ne*Ae,L.vy+=ne*ze,L.w+=be*(re*ze-pe*Ae),L.w*=.9}for(let q of n){let L=q.a,U=q.b,P=L.awake?L.inverseMass:0,re=L.awake?L.inverseInertia:0,pe=U&&U.awake?U.inverseMass:0,ye=U&&U.awake?U.inverseInertia:0;for(let ee=0;ee<q.count;ee++){let ne=q.points[ee],be=ne.normalImpulse*q.nx+ne.tangentImpulse*q.ny,he=ne.normalImpulse*q.ny-ne.tangentImpulse*q.nx;L.vx-=P*be,L.vy-=P*he,L.w-=re*(ne.ax*he-ne.ay*be),U&&(U.vx+=pe*be,U.vy+=pe*he,U.w+=ye*(ne.bx*he-ne.by*be))}}Q(!0);for(let q of e){if(!q.awake)continue;let L=Math.hypot(q.vx,q.vy);L>np&&(q.vx*=np/L,q.vy*=np/L),q.x+=M*q.vx,q.y+=M*q.vy,q.angle+=M*q.w,q.angle>Math.PI?q.angle-=2*Math.PI:q.angle<-Math.PI&&(q.angle+=2*Math.PI),q.dx+=M*q.vx,q.dy+=M*q.vy,q.da+=M*q.w}Q(!1)}let D=T.restitution;if(D>0)for(let R of n){let q=R.a,L=R.b,U=q.awake?q.inverseMass:0,P=q.awake?q.inverseInertia:0,re=L&&L.awake?L.inverseMass:0,pe=L&&L.awake?L.inverseInertia:0;for(let ye=0;ye<R.count;ye++){let ee=R.points[ye];if(ee.relativeVelocity>-60||ee.maxNormalImpulse===0)continue;let ne=q.vx-q.w*ee.ay,be=q.vy+q.w*ee.ax,he=L?L.vx-L.w*ee.by:0,ce=L?L.vy+L.w*ee.bx:0,we=(he-ne)*R.nx+(ce-be)*R.ny;w&&(Z2(q,ee.ax,ee.ay,-ee.relativeVelocity),L&&Z2(L,ee.bx,ee.by,-ee.relativeVelocity));let Te=-ee.normalMass*(we+D*ee.relativeVelocity),se=Math.max(ee.normalImpulse+Te,0);Te=se-ee.normalImpulse,ee.normalImpulse=se;let Ce=Te*R.nx,Ae=Te*R.ny;q.vx-=U*Ce,q.vy-=U*Ae,q.w-=P*(ee.ax*Ae-ee.ay*Ce),L&&(L.vx+=re*Ce,L.vy+=re*Ae,L.w+=pe*(ee.bx*Ae-ee.by*Ce))}}function Q(R){for(let q of n){let L=q.a,U=q.b,P=L.awake?L.inverseMass:0,re=L.awake?L.inverseInertia:0,pe=U&&U.awake?U.inverseMass:0,ye=U&&U.awake?U.inverseInertia:0,ee=U&&U.awake&&L.awake?Y:H,ne=q.nx,be=q.ny,he=0;for(let Te=0;Te<q.count;Te++){let se=q.points[Te],Ce=L.dx-L.da*se.ay,Ae=L.dy+L.da*se.ax,ze=U?U.dx-U.da*se.by:0,X=U?U.dy+U.da*se.bx:0,z=(ze-Ce)*ne+(X-Ae)*be+se.separation,me=0,j=1,ge=0;z>0?me=z*A:R&&(me=Math.max(ee.biasRate*Math.min(0,z+Ff),-yA),j=ee.massScale,ge=ee.impulseScale);let xe=L.vx-L.w*se.ay,Me=L.vy+L.w*se.ax,fe=U?U.vx-U.w*se.by:0,Fe=U?U.vy+U.w*se.bx:0,ae=(fe-xe)*ne+(Fe-Me)*be,Oe=-se.normalMass*j*(ae+me)-ge*se.normalImpulse,Be=Math.max(se.normalImpulse+Oe,0);Oe=Be-se.normalImpulse,se.normalImpulse=Be,Oe>se.maxNormalImpulse&&(se.maxNormalImpulse=Oe),he+=Be;let ue=Oe*ne,Re=Oe*be;L.vx-=P*ue,L.vy-=P*Re,L.w-=re*(se.ax*Re-se.ay*ue),U&&(U.vx+=pe*ue,U.vy+=pe*Re,U.w+=ye*(se.bx*Re-se.by*ue))}let ce=be,we=-ne;for(let Te=0;Te<q.count;Te++){let se=q.points[Te],Ce=L.vx-L.w*se.ay,Ae=L.vy+L.w*se.ax,ze=U?U.vx-U.w*se.by:0,X=U?U.vy+U.w*se.bx:0,z=(ze-Ce)*ce+(X-Ae)*we,me=le*se.normalImpulse,j=-se.tangentMass*z,ge=Math.max(-me,Math.min(me,se.tangentImpulse+j));j=ge-se.tangentImpulse,se.tangentImpulse=ge;let xe=j*ce,Me=j*we;L.vx-=P*xe,L.vy-=P*Me,L.w-=re*(se.ax*Me-se.ay*xe),U&&(U.vx+=pe*xe,U.vy+=pe*Me,U.w+=ye*(se.bx*Me-se.by*xe))}if(he>0){let Te=.004*he*Math.min(L.radius,U?U.radius:L.radius),se=(U?U.w:0)-L.w,Ce=re+ye;if(Ce>0){let Ae=Math.max(-Te,Math.min(Te,-se/Ce));L.w-=re*Ae,U&&(U.w+=ye*Ae)}}}}for(let R of e)if(!(!R.awake||R.growth<1)){if(!w){rp(R);continue}(R.touching||u?.body===R)&&(R.pitch=Q2(R.pitch),R.yaw=Q2(R.yaw),R.pitchRate+=x*(-I2*R.pitch-W2*R.pitchRate),R.yawRate+=x*(-I2*R.yaw-W2*R.yawRate)),R.pitchRate=Math.max(-zf,Math.min(zf,R.pitchRate)),R.yawRate=Math.max(-zf,Math.min(zf,R.yawRate)),R.pitch+=x*R.pitchRate,R.yaw+=x*R.yawRate,R.touching&&Math.abs(R.pitch)+Math.abs(R.yaw)<.002&&Math.abs(R.pitchRate)+Math.abs(R.yawRate)<.05&&(R.pitch=R.yaw=R.pitchRate=R.yawRate=0),eS(R)}for(let R of e)R.awake&&(Fi(R),!R.entered&&R.minY>=-1&&R.maxY<=s+1&&(R.entered=!0));for(let R=0;R<e.length;R++)e[R].root=R;let de=(R,q)=>{let L=v(R),U=v(q);L!==U&&(U.root=L.root)};for(let R of n)R.b&&R.a.awake&&R.b.awake&&R.touching&&de(R.a,R.b);let te=new Map;for(let R of e){if(!R.awake)continue;let q=Math.hypot(R.vx,R.vy)+Math.abs(R.w)*R.radius,L=u?.body===R||R.leaving>0||R.growth<1||!R.entered||R.turned||R.pitchRate!==0||R.yawRate!==0;R.sleepTime=q<xA&&!L?R.sleepTime+x:0;let U=v(R);te.set(U,Math.min(te.get(U)??1/0,R.sleepTime))}let W=new Map;for(let[R,q]of te)q>=SA&&W.set(R,++o);if(!W.size)return;let Z=new Map;for(let R of i.values()){if(!R.b||!R.touching)continue;let q=R.a.awake?R.a:R.b.awake?R.b:null,L=q===R.a?R.b:R.a;if(!q||L.awake||!L.island)continue;let U=W.get(v(q));U&&Z.set(L.island,U)}for(let R of e)if(R.awake){let q=W.get(v(R));if(!q)continue;R.awake=!1,R.island=q,R.vx=R.vy=R.w=0}else Z.has(R.island)&&(R.island=Z.get(R.island))}return{bodies:e,get awakeCount(){let x=0;for(let T of e)T.awake&&x++;return x},get contactCount(){return n.length},setBounds(x,T,w){l=x,s=T,c=w},add(x){Fi(x),e.push(x),t.push(x)},remove(x){let T=e.indexOf(x);if(!(T<0)){e.splice(T,1),t.splice(t.indexOf(x),1),u?.body===x&&(u=null);for(let w of[a,i])for(let[E,M]of w)M.a!==x&&M.b!==x||(M.a===x&&M.b&&h(M.b),M.b===x&&h(M.a),w.delete(E));n=n.filter(w=>w.a!==x&&w.b!==x)}},clear(){e.length=0,t.length=0;for(let x of n)r.push(x);n=[],a.clear(),i.clear(),u=null},wake:h,wakeAll:g,step:S,grab(x,T,w){h(x);let E=Math.cos(x.angle),M=Math.sin(x.angle),A=T-x.x,G=w-x.y;u={body:x,localX:A*E+G*M,localY:G*E-A*M,targetX:T,targetY:w}},drag(x,T){u&&(u.targetX=x,u.targetY=T,h(u.body))},release(){u=null},get dragging(){return u?.body??null},overlaps(x,T=0){if(Fi(x),x.minX<-T||x.maxX>l+T||x.minY<-T||x.maxY>s+T)return!0;let w=RA;for(let E of e)if(!(E.minX>x.maxX||E.maxX<x.minX||E.minY>x.maxY||E.maxY<x.minY))for(let M of x.parts)for(let A of E.parts){let G=K2(M,A,0,w);for(let C=0;C<G;C++)if(w.points[C].separation<-T)return!0}return!1}}}var RA=J2();function rp(e){e.pitch=e.yaw=e.pitchRate=e.yawRate=0,eS(e)}var Q2=e=>e-Math.round(e/(2*Math.PI))*2*Math.PI;function Z2(e,t,n,a){if(!e.awake||a<120)return;let i=Math.max(1,e.radius),r=Math.min(6,(a-120)*.012);e.pitchRate+=r*n/i,e.yawRate-=r*t/i}var CA=.8,rS=60,oS=.16;function lS(e,t,n,a){let i=e.getContext("2d"),r=e.parentElement;if(!i||!r)return null;let o=H2,l=o(t),s=[],c="#fff",u="#fff",d=()=>{let _=document.createElement("span");_.style.display="none",r.appendChild(_);let O=(ie,J)=>(_.style.color=J,CSS.supports("color",ie)&&(_.style.color=ie),getComputedStyle(_).color),V=l.colors.map(ie=>O(ie,"#3c82f6"));c=O(l.background,"Canvas"),u=O(l.faceColor,"#ffffff"),V.join()!==s.join()&&f.clear(),s=V,_.remove()},f=new Map,h=iS(),g=h.bodies,p=matchMedia("(prefers-reduced-motion: reduce)"),y=ep(l.seed),m=0,b=0,v=1,S=0,x=0,T=0,w=0,E=0,M=0,A=0,G=1,C=0,B=0,k=!1,F=!1,Y=!1,H=!1,K=!0,oe=!1,I=[],N=null,le=-1,$=null,D=_=>l.size*(1-_*l.sizeVariation),Q=()=>{let _=0;for(let O of g)O.leaving||(_+=O.shape.area*O.radius*O.radius);return _},de=()=>m*b*CA,te=()=>l.gravity>20?1:l.gravity<-20?-1:0,W=new Map,Z=()=>{let _=R(),O=W.get(_)??Math.floor(y()*6);return W.set(_,O+1),{kind:_,variation:y(),color:O}},R=()=>{if(l.shape!=="mixed")return Q0(l.shape)?l.shape:"circle";if(!I.length){I=[...Mr];for(let _=I.length-1;_>0;_--){let O=Math.floor(y()*(_+1));[I[_],I[O]]=[I[O],I[_]]}}return I.pop()},q=new Float64Array(2048),L=new Float64Array(2048),U=new Int32Array(2048);function P(_,O){let V=lo(_),ie=te(),J=(V.right-V.left)*O*1.04,Ge=(V.bottom-V.top)*O;if(J>m||Ge>b)return null;let Le=Math.max(4,Math.min(24,l.size*.25)),Ue=Math.min(q.length,Math.ceil(m/Le));q.fill(b,0,Ue);for(let Yt of g){if(Yt.leaving)continue;let Ww=Math.max(0,Math.floor(Yt.minX/Le)),Yw=Math.min(Ue-1,Math.floor(Yt.maxX/Le));for(let Rr=Ww;Rr<=Yw;Rr++){let Jf=q[Rr];for(let Vw of Yt.parts)for(let jw of[Rr*Le,(Rr+.5)*Le,(Rr+1)*Le]){let $f=tS(Vw,jw,ie);if(Number.isNaN($f))continue;let Pp=ie===-1?b-$f:$f;Pp<Jf&&(Jf=Pp)}q[Rr]=Jf}}let Ie=Math.min(Ue,Math.ceil(J/Le)),ct=0,at=0,Wt=0;for(let Yt=0;Yt<Ue;Yt++){for(;at>ct&&q[U[at-1]]>=q[Yt];)at--;U[at++]=Yt,U[ct]<=Yt-Ie&&ct++,Yt>=Ie-1&&(L[Wt++]=q[U[ct]])}let Tt=Ge+4,an=0;for(let Yt=0;Yt<Wt;Yt++)L[Yt]>=Tt&&(an+=L[Yt]-Tt+Le);if(!an)return null;let Ln=y()*an,Dn=0;for(let Yt=0;Yt<Wt&&!(!(L[Yt]<Tt)&&(Ln-=L[Yt]-Tt+Le,Dn=Yt,Ln<=0));Yt++);let Yn=Math.max(0,Ie*Le-J),Xa=Math.min(m-J,Dn*Le+y()*Yn)-V.left*O*1.02,Au=ie===-1?b-V.top*O+1:-V.bottom*O-1;return{x:Xa,y:Au}}function re(_,O,V,ie,J){let Ge=lo(_),Le=D(O),Ue=$2(G++,Ge,Le,ie,J),Ie=y()*Math.PI*2,ct=.2+y()*.6;return Object.assign(Ue,{kind:_,colorIndex:P2(_,V,s.length),variation:O,idleX:Math.cos(Ie)*ct,idleY:Math.sin(Ie)*ct,follow:y(),blinkPeriod:2.8+y()*4,blinkPhase:y()*7,age:0,eyes:new Float64Array(128),eyeCount:0,eyeVisible:0,eyeState:new Float64Array(5).fill(NaN),painted:new Float64Array(8).fill(NaN),pose:new Float64Array(4).fill(NaN)}),Ue}function pe(_=!1){if(!m||!b)return!1;N??(N=Z());let O=Q(),V=lo(N.kind);for(let ie of l.sizeVariation>0?[N.variation,1]:[0]){let J=D(ie);if(O+V.area*J*J>de())continue;let Ge=te(),Le=0,Ue=0;if(Ge){let ct=P(N.kind,J);if(!ct)continue;({x:Le,y:Ue}=ct)}else{let ct=re(N.kind,ie,N.color,0,0);G--;let at=!1;for(let Wt=0;Wt<24&&!at;Wt++)ct.x=J+y()*Math.max(0,m-J*2),ct.y=J+y()*Math.max(0,b-J*2),at=!h.overlaps(ct);if(!at)continue;({x:Le,y:Ue}=ct)}let Ie=re(N.kind,ie,N.color,Le,Ue);return Ie.vx=(y()-.5)*40,Ie.vy=Ge*60,Ie.w=(y()-.5)*l.spin*2,l.depth!=="2d"&&(Ie.pitchRate=(y()-.5)*l.spin*7,Ie.yawRate=(y()-.5)*l.spin*7),Ie.angle=(y()-.5)*.5,Ie.entered=Ge===0,h.add(Ie),N=null,H=!1,K=!0,ne(),!0}return _&&ne(),!1}function ye(_,O){N??(N=Z());let V=D(N.variation),ie=lo(N.kind);if(Q()+ie.area*V*V>de())return!1;let J=re(N.kind,N.variation,N.color,_,O);return J.entered=!0,h.overlaps(J)?(G--,!1):(J.growth=l.appearanceDuration>0&&!p.matches&&!l.paused?.02:1,so(J,J.radius),h.add(J),N=null,K=!0,ne(),!0)}function ee(){let _=Q(),O=de();if(_<=O)return;let V=te()||1,ie=g.filter(J=>!J.leaving).sort((J,Ge)=>V===1?J.minY-Ge.minY:Ge.maxY-J.maxY);for(let J of ie){if(_<=O)break;J.leaving=1e-6,_-=J.shape.area*J.radius*J.radius}h.wakeAll()}function ne(){if(!m||!b)return;let _=Q(),O=de(),V=80;for(let Le of Mr){let Ue=lo(Le);V=Math.min(V,m/(Ue.right-Ue.left)/1.05,b/(Ue.bottom-Ue.top)/1.05)}_>0&&(V=Math.min(V,l.size*Math.sqrt(O/_)));let ie=Math.max(Math.min(l.size,8),Math.floor(V*10)/10),J=D(l.sizeVariation>0?1:0);_+Math.PI*.9*J*J>O&&(H=!0),e.dataset.shapeMaxSize=String(ie),e.dataset.shapeFull=String(H),e.dataset.shapeCount=String(g.length),ie!==le&&(le=ie,n?.(ie)),H!==$&&($=H,a?.(H))}let be=null,he=null,ce=null,we=_=>{let O=e.getBoundingClientRect();return{x:(_.clientX-O.left)/Math.max(1,O.width)*m,y:(_.clientY-O.top)/Math.max(1,O.height)*b}},Te=()=>{he=be?we(be):null,l.followCursor&&he&&(!ce||l.paused||p.matches)&&(ce={...he,weight:1}),K=!0},se=()=>!ce||he!==null&&Math.abs(ce.x-he.x)<.3&&Math.abs(ce.y-he.y)<.3&&ce.weight>.995;function Ce(_){if(l.followCursor&&he){ce??(ce={...he,weight:1});let O=1-Math.exp(-10*_);ce.x+=(he.x-ce.x)*O,ce.y+=(he.y-ce.y)*O,ce.weight+=(1-ce.weight)*O}else ce&&(ce.weight*=Math.exp(-8*_),ce.weight<.002&&(ce=null))}function Ae(_){let O=_.radius*v,V=Math.ceil(Math.log2(Math.max(2,O))*4),ie=`${_.kind}|${_.colorIndex}|${V}`,J=f.get(ie);return J||(J=N2(_.shape,s[_.colorIndex%s.length]??"#3c82f6",2**(V/4)),f.set(ie,J)),J}let ze=_=>{let O=(E+_.blinkPhase)%_.blinkPeriod;return O<oS?Math.sin(Math.PI*O/oS):0},X=(_,O)=>O!==null&&(_.maxX<O.x0||_.minX>O.x1||_.maxY<O.y0||_.minY>O.y1),z=(_,O)=>({x0:_[O],y0:_[O+1],x1:_[O+2],y1:_[O+3]}),me=[];function j(_=null){if(_||(K=!1),!(!m||!b)){i.setTransform(v,0,0,v,0,0),_&&(i.save(),i.beginPath(),i.rect(_.x0,_.y0,_.x1-_.x0,_.y1-_.y0),i.clip()),i.fillStyle=c,_?i.fillRect(_.x0,_.y0,_.x1-_.x0,_.y1-_.y0):i.fillRect(0,0,m,b);for(let O of g){if(X(O,_))continue;let V=O.radius*O.growth;if(V<.5)continue;let ie=Math.cos(O.angle)*v,J=Math.sin(O.angle)*v;if(O.turned){i.setTransform(ie*V,J*V,-J*V,ie*V,O.x*v,O.y*v),i.beginPath();for(let Ue of O.paint)$0(i,Ue,1);i.fillStyle=s[O.colorIndex%s.length]??"#3c82f6",i.fill();continue}let Ge=Ae(O);i.setTransform(ie,J,-J,ie,O.x*v,O.y*v);let Le=Ge.extent*V;i.drawImage(Ge.image,-Le,-Le,Le*2,Le*2)}l.faces&&Me(_),_&&i.restore()}}function ge(_){let O=_.radius*_.growth,V=_.idleX,ie=_.idleY,J=l.followCursor&&ce?ce:null;if(J&&_.follow<l.cursorFollowRatio){let Ie=Math.cos(_.angle),ct=Math.sin(_.angle),at=J.x-_.x,Wt=J.y-_.y,Tt=at*Ie+Wt*ct,an=Wt*Ie-at*ct,Ln=Math.hypot(Tt,an)||1,Dn=Math.min(1,Ln/(Math.max(1,O)*2.6)),Yn=J.weight??1;V+=(Tt/Ln*Dn-V)*Yn,ie+=(an/Ln*Dn-ie)*Yn}let Ge=1-.92*ze(_),Le=_.eyeState;return Math.abs(Le[0]-V)>1e-4||Math.abs(Le[1]-ie)>1e-4||Math.abs(Le[2]-Ge)>1e-4||Le[3]!==_.pitch||Le[4]!==_.yaw?(Le[0]=V,Le[1]=ie,Le[2]=Ge,Le[3]=_.pitch,Le[4]=_.yaw,_.eyeCount=U2(_.shape,V,ie,Ge,_.eyes,_.turned?_.rotation:null),_.eyeVisible=lu,!0):!1}function xe(_,O){let V=_.radius*_.growth,ie=Math.cos(_.angle),J=Math.sin(_.angle),Ge=1/0,Le=1/0,Ue=-1/0,Ie=-1/0,ct=_.eyeCount;for(let at=0;at<2;at++)if(_.eyeVisible&1<<at)for(let Wt=0;Wt<ct;Wt++){let Tt=(at*ct+Wt)*2,an=_.eyes[Tt]*V,Ln=_.eyes[Tt+1]*V,Dn=_.x+an*ie-Ln*J,Yn=_.y+an*J+Ln*ie;Dn<Ge&&(Ge=Dn),Dn>Ue&&(Ue=Dn),Yn<Le&&(Le=Yn),Yn>Ie&&(Ie=Yn)}O[4]=Ge-2,O[5]=Le-2,O[6]=Ue+2,O[7]=Ie+2,Ge===1/0&&(O[4]=O[5]=O[6]=O[7]=NaN)}function Me(_){i.beginPath();for(let O of g){let V=O.radius*O.growth;if(V<4||!O.eyeVisible||X(O,_))continue;let ie=Math.cos(O.angle),J=Math.sin(O.angle),Ge=ie*v*V,Le=J*v*V;i.setTransform(Ge,Le,-Le,Ge,O.x*v,O.y*v);let Ue=O.eyeCount;for(let Ie=0;Ie<2;Ie++){if(!(O.eyeVisible&1<<Ie))continue;let ct=Ie*Ue*2;i.moveTo(O.eyes[ct],O.eyes[ct+1]);for(let at=1;at<Ue;at++)i.lineTo(O.eyes[ct+at*2],O.eyes[ct+at*2+1]);i.closePath()}}i.setTransform(1,0,0,1,0,0),i.fillStyle=u,i.fill()}let fe=new Float64Array(8);function Fe(_){if(!m||!b)return;let O=me.splice(0),V=J=>{Number.isNaN(J.x0)||O.push(J)};for(let J of g){let Ge=l.faces&&ge(J);fe[0]=J.minX-2,fe[1]=J.minY-2,fe[2]=J.maxX+2,fe[3]=J.maxY+2;let Le=J.painted,Ue=J.pose,Ie=Number.isNaN(Le[0])||Math.abs(Ue[0]-J.x)>.04||Math.abs(Ue[1]-J.y)>.04||Math.abs(Ue[2]-J.angle)>8e-4||Ue[3]!==J.growth||J.turned;Ie&&(Ue[0]=J.x,Ue[1]=J.y,Ue[2]=J.angle,Ue[3]=J.growth),!Ie&&!_&&(fe[0]=Le[0],fe[1]=Le[1],fe[2]=Le[2],fe[3]=Le[3]),l.faces&&(Ge||Ie||_)?xe(J,fe):(fe[4]=Le[4],fe[5]=Le[5],fe[6]=Le[6],fe[7]=Le[7]),_||(Ie?(V(z(Le,0)),V(z(fe,0))):Ge&&(V(z(Le,4)),V(z(fe,4)))),Le.set(fe)}if(_||K){j();return}if(!O.length)return;for(let J=!0;J;){J=!1;for(let Ge=0;Ge<O.length&&!J;Ge++)for(let Le=Ge+1;Le<O.length;Le++){let Ue=O[Ge],Ie=O[Le];if(!(Ue.x1<Ie.x0||Ie.x1<Ue.x0||Ue.y1<Ie.y0||Ie.y1<Ue.y0)){Ue.x0=Math.min(Ue.x0,Ie.x0),Ue.y0=Math.min(Ue.y0,Ie.y0),Ue.x1=Math.max(Ue.x1,Ie.x1),Ue.y1=Math.max(Ue.y1,Ie.y1),O.splice(Le,1),J=!0;break}}}let ie=0;for(let J of O)J.x0=Math.max(0,Math.floor(J.x0*v)/v),J.y0=Math.max(0,Math.floor(J.y0*v)/v),J.x1=Math.min(m,Math.ceil(J.x1*v)/v),J.y1=Math.min(b,Math.ceil(J.y1*v)/v),ie+=Math.max(0,J.x1-J.x0)*Math.max(0,J.y1-J.y0);if(ie>m*b*.55){j();return}for(let J of O)J.x1>J.x0&&J.y1>J.y0&&j(J)}let ae=()=>!l.paused&&!p.matches,Oe=()=>!F&&k&&!document.hidden,Be=()=>ae()&&!Y&&!H&&A<l.count&&l.count>0,ue=()=>{cancelAnimationFrame(S),clearTimeout(x),S=x=0,T=0,w=0},Re=()=>{Oe()&&(clearTimeout(x),x=0,S||(S=requestAnimationFrame(Ve)))};function _e(_){if(E+=_,Be()){M+=_;let ie=1/l.spawnRate;for(;M>=ie&&A<l.count;){if(!pe()){M=ie-.12,h.awakeCount||(H=!0,ne());break}A++,e.dataset.shapeEmitted=String(A),M-=ie}}else M=0;for(let ie=g.length-1;ie>=0;ie--){let J=g[ie];if(J.leaving){if(J.leaving+=_,J.growth=Math.max(0,1-J.leaving/.28),J.growth<=0){h.remove(J),Number.isNaN(J.painted[0])||me.push(z(J.painted,0)),ne();continue}so(J,J.radius),h.wake(J)}else if(J.growth<1){J.age+=_;let Ge=Math.min(1,J.age/Math.max(.01,l.appearanceDuration));J.growth=Math.max(.02,1-(1-Ge)**3),so(J,J.radius),h.wake(J)}!J.entered&&!J.leaving&&(J.outside+=_,J.outside>2.5&&(J.leaving=1e-6,ne()))}w+=_;let O=1/rS,V=0;for(;w>=O&&V<3;)h.step(O,l),w-=O,V++;V===3&&(w=0)}function ke(){if(h.dragging||!se())return!0;if(!ae())return!1;if(h.awakeCount||Be())return!0;for(let _ of g)if(_.leaving||_.growth<1||ze(_)>0)return!0;return!1}function Ve(_){if(S=0,!Oe()){T=0;return}let O=performance.now(),V=T?Math.min(.1,(_-T)/1e3):1/60;if(T=_,ae()&&_e(V),Ce(V),Fe(!1),je(V*1e3,performance.now()-O),ke()){S=requestAnimationFrame(Ve);return}if(T=0,!ae()||!l.faces||!g.length)return;let ie=1/0;for(let Ge of g){let Le=(E+Ge.blinkPhase)%Ge.blinkPeriod;ie=Math.min(ie,Ge.blinkPeriod-Le)}let J=performance.now();x=window.setTimeout(()=>{x=0,E+=(performance.now()-J)/1e3-1/60,Re()},Math.max(16,ie*1e3-16))}function je(_,O){oe||v<=1||!h.awakeCount||(C+=Math.max(_,O),!(++B<40)&&(C/B>24&&(oe=!0,it()),C=B=0))}function Ze(){let _=performance.now()+300,O=1/rS;for(let V=0;V<2400&&performance.now()<_&&(!Y&&!H&&A<l.count&&V%4===0&&(pe()?A++:h.awakeCount||(H=!0)),h.step(O,l),!((H||A>=l.count)&&!h.awakeCount));V++);for(let V of g)V.growth=1,so(V,V.radius);ne()}function rt(){ue(),h.clear(),y=ep(l.seed),I=[],W.clear(),N=null,G=1,A=0,M=1/l.spawnRate,Y=!1,H=!1,E=0,e.dataset.shapeEmitted="0",p.matches&&Ze(),ne(),K=!0,Fe(!0),Re()}function it(){let _=r.clientWidth,O=r.clientHeight;if(!_||!O){ue();return}let V=oe?1:Math.min(devicePixelRatio||1,2);if(V!==v&&f.clear(),v=V,m&&b&&(m!==_||b!==O)){for(let ie of g)ie.x=ie.x/m*_,ie.y=ie.y/b*O,Fi(ie);ce&&(ce.x=ce.x/m*_,ce.y=ce.y/b*O),h.wakeAll()}m=_,b=O,h.setBounds(m,b,te()),e.dataset.shapeRatio=String(v),e.width=Math.round(m*v),e.height=Math.round(b*v),H=!1,ee(),ne(),Te(),p.matches&&g.length<l.count&&!Y&&Ze(),Fe(!0),Re()}let We=null,Je=(_,O)=>{for(let V=g.length-1;V>=0;V--){let ie=g[V];if(ie.leaving)continue;let J=ie.radius*ie.growth,Ge=_-ie.x,Le=O-ie.y;if(Ge*Ge+Le*Le>(ie.shape.bound3*J)**2)continue;let Ue=Math.cos(ie.angle),Ie=Math.sin(ie.angle);if(J0(ie.paint,(Ge*Ue+Le*Ie)/J,(Le*Ue-Ge*Ie)/J)<=.03)return ie}return null},mt=_=>{if(!l.interactive||We||_.button!==0)return;let O=we(_),V=Je(O.x,O.y);We={id:_.pointerId,figure:V,...O,ox:0,oy:0,moved:!1},V&&(We.ox=O.x-V.x,We.oy=O.y-V.y,ae()&&h.grab(V,O.x,O.y),e.dataset.dragging="true"),e.setPointerCapture(_.pointerId),Re()},ve=_=>{if(!We||We.id!==_.pointerId)return;let O=we(_);Math.hypot(O.x-We.x,O.y-We.y)>3&&(We.moved=!0);let V=We.figure;V&&(ae()?h.drag(O.x,O.y):(V.x=Math.max(0,Math.min(m,O.x-We.ox)),V.y=Math.max(0,Math.min(b,O.y-We.oy)),Fi(V),K=!0,Fe(!0))),Re()},De=()=>{let _=We;We=null,h.release(),_&&e.hasPointerCapture(_.id)&&e.releasePointerCapture(_.id),e.dataset.dragging="false"},Pe=_=>{if(!(!We||We.id!==_.pointerId)){if(!We.figure&&!We.moved&&_.type==="pointerup"){let O=we(_);ye(O.x,O.y)}De(),H=!1,ne(),K=!0,ae()||Fe(!0),Re()}},He=_=>{F||!["mouse","pen"].includes(_.pointerType)||(be={clientX:_.clientX,clientY:_.clientY},Te(),l.followCursor&&(ae()||Fe(!0),Re()))},qe=_=>{_.relatedTarget!==null||!["mouse","pen"].includes(_.pointerType)||(be=he=null,(p.matches||!l.followCursor)&&(ce=null),K=!0,ae()||Fe(!0),Re())},Xe=()=>{be&&(Te(),ae()||Fe(!0),Re())},nt=()=>{be=he=null,De(),ue(),K=!0,Fe(!0),Re()},st=()=>{ue(),rt()},pt=0,yt=()=>{cancelAnimationFrame(pt),pt=requestAnimationFrame(()=>{pt=0,!F&&(d(),Fe(!0))})},$t=new MutationObserver(yt);for(let _=r;_;_=_.parentElement)$t.observe(_,{attributes:!0,attributeFilter:["data-theme","class","style"]});let kt=matchMedia("(prefers-color-scheme: dark)");kt.addEventListener("change",yt);let cn=_=>{_.target instanceof Element&&_.target.contains(r)&&/^(--|color|background)/.test(_.propertyName)&&yt()};document.addEventListener("transitionend",cn,!0);let ht=[["pointerdown",mt],["pointermove",ve],["pointerup",Pe],["pointercancel",Pe],["lostpointercapture",Pe]];ht.forEach(([_,O])=>e.addEventListener(_,O));let wt=new ResizeObserver(it);wt.observe(r);let Se=new IntersectionObserver(([_])=>{k=_.isIntersecting,k||De(),ue(),Re()});return Se.observe(r),document.addEventListener("visibilitychange",nt),window.addEventListener("blur",nt),window.addEventListener("pointermove",He,{passive:!0}),window.addEventListener("pointerout",qe,{passive:!0}),window.addEventListener("scroll",Xe,{passive:!0,capture:!0}),p.addEventListener("change",st),d(),it(),rt(),{reset:rt,add(){if(p.matches||l.paused){let O=ye(m*(.15+y()*.7),b*(.1+y()*.5));return O&&Fe(!0),O}let _=pe(!0);return Re(),_},clear(){De(),h.clear(),Y=!0,H=!1,ne(),Fe(!0)},shake(){if(!p.matches){h.wakeAll();for(let _ of g)_.vx+=(y()-.5)*450,_.vy-=Math.sign(l.gravity||1)*(170+y()*200),_.w+=(y()-.5)*8;Re()}},update(_){let O=l;if(l=o(_),g.length&&l.size>O.size&&le>0&&(l.size=Math.min(l.size,Math.max(O.size,le))),d(),l.followCursor?Te():ce=null,l.interactive||De(),e.dataset.interactive=String(l.interactive),l.seed!==O.seed){rt();return}h.setBounds(m,b,te());let V=l.shape!==O.shape;for(let ie of g){if(V&&l.shape!=="mixed"){let J=Q0(l.shape)?l.shape:"circle";J!==ie.kind&&(ie.kind=J,ip(ie,lo(J)))}ie.colorIndex=ie.colorIndex%Math.max(1,s.length),so(ie,D(ie.variation)),Fi(ie)}if(V&&(I=[]),l.depth==="2d")for(let ie of g)rp(ie),Fi(ie);N=null,h.wakeAll(),H=!1,ee(),ne(),p.matches&&!Y&&A<l.count&&Ze(),K=!0,Fe(!0),l.paused&&ue(),Re()},destroy(){F=!0,cancelAnimationFrame(pt),$t.disconnect(),kt.removeEventListener("change",yt),document.removeEventListener("transitionend",cn,!0),De(),ue(),wt.disconnect(),Se.disconnect(),ht.forEach(([_,O])=>e.removeEventListener(_,O)),document.removeEventListener("visibilitychange",nt),window.removeEventListener("blur",nt),window.removeEventListener("pointermove",He),window.removeEventListener("pointerout",qe),window.removeEventListener("scroll",Xe,!0),p.removeEventListener("change",st),h.clear(),f.clear()}}}var op=Ye(vt(),1),sS=(0,Sa.forwardRef)(function({height:t,onSizeLimitChange:n,onFullChange:a,className:i="",style:r,"aria-label":o="Playful shapes with gravity. Drag a shape or click empty space to add one.",...l},s){let c=(0,Sa.useRef)(null),u=(0,Sa.useRef)(null),d={...Rn,...l},f=(0,Sa.useRef)(d);f.current=d;let h=(0,Sa.useRef)(n);h.current=n;let g=(0,Sa.useRef)(a);g.current=a;let p=JSON.stringify(d);return(0,Sa.useImperativeHandle)(s,()=>({replay:()=>u.current?.reset(),clear:()=>u.current?.clear(),addShape:()=>u.current?.add(),shake:()=>u.current?.shake()}),[]),(0,Sa.useEffect)(()=>{if(!c.current)return;let y=lS(c.current,f.current,m=>h.current?.(m),m=>g.current?.(m));return u.current=y,()=>{y?.destroy(),u.current=null}},[]),(0,Sa.useEffect)(()=>u.current?.update(d),[p]),(0,op.jsx)("div",{className:`shape-physics ${i}`.trim(),style:{height:t,background:d.background,...r},children:(0,op.jsx)("canvas",{ref:c,role:"img","aria-label":o,tabIndex:d.interactive?0:void 0,"data-interactive":d.interactive,onKeyDown:y=>{!d.interactive||y.metaKey||y.ctrlKey||y.altKey||(y.key==="Enter"&&(y.preventDefault(),u.current?.add()),y.key.toLowerCase()==="r"&&u.current?.reset())}})})});var Cn=Ye(fn(),1);var wa={animateEntrance:!0,scale:480,density:5,speed:1.5,distortion:2.4,lineWidth:1,opacity:1,dashLength:7,dashGap:8,seed:42,gradientDiffusion:0,paused:!1,hover:.6,hoverRadius:200,hoverFollow:.16,hoverFade:.8,hoverEffect:"rings"},uo={terrain:{backgroundColor:"#292e30",backgroundImage:"none",gradientColors:[],gradientDiffusion:0,grain:0,lineColor:"#e8ebc5",accentColor:"#dfb991",lineStyle:"solid",scale:300,density:5,lineWidth:2,opacity:.95,hoverEffect:"rings"},survey:{backgroundColor:"#080909",backgroundImage:"none",gradientColors:[],gradientDiffusion:0,grain:0,lineColor:"#b9bcba",accentColor:"#eeeeeb",lineStyle:"mixed",scale:265,density:5,lineWidth:1,opacity:.8,hoverEffect:"rings"},aurora:{backgroundColor:"#6557f7",backgroundImage:"linear-gradient(115deg, #7147f5 0%, #6557f7 50%, #537bf5 100%)",gradientColors:["#7147f5","#6557f7","#537bf5"],gradientDiffusion:.35,grain:.55,lineColor:"#ffffff",accentColor:"#ffffff",lineStyle:"solid",scale:140,density:5,lineWidth:1.25,opacity:.9,hoverEffect:"rings"},dune:{backgroundColor:"#f5ead8",backgroundImage:"none",gradientColors:[],gradientDiffusion:0,grain:0,lineColor:"#9e7750",accentColor:"#9e7750",lineStyle:"solid",scale:400,density:5,lineWidth:1,opacity:.9,hoverEffect:"rings"},moss:{backgroundColor:"#102b24",backgroundImage:"none",gradientColors:[],gradientDiffusion:0,grain:0,lineColor:"#a5c8b5",accentColor:"#a5c8b5",lineStyle:"mixed",scale:340,density:5,lineWidth:1,opacity:.9,hoverEffect:"rings"},ocean:{backgroundColor:"#06354c",backgroundImage:"linear-gradient(125deg, #0d3c5d 0%, #075778 50%, #3088ae 100%)",gradientColors:["#0d3c5d","#075778","#3088ae"],gradientDiffusion:0,grain:.55,lineColor:"#d9fff5",accentColor:"#d9fff5",lineStyle:"solid",scale:220,density:5,lineWidth:1.25,opacity:.9,hoverEffect:"rings"},ember:{backgroundColor:"#f55e42",backgroundImage:"linear-gradient(120deg, #e34a42 0%, #f55e42 50%, #ff8047 100%)",gradientColors:["#e34a42","#f55e42","#ff8047"],gradientDiffusion:.35,grain:.55,lineColor:"#fff1dc",accentColor:"#fff1dc",lineStyle:"solid",scale:140,density:5,lineWidth:1.25,opacity:.9,hoverEffect:"rings"},relief:{backgroundColor:"#12c4eb",backgroundImage:"linear-gradient(120deg, #2359eb 0%, #12c4eb 20%, #14c87f 40%, #ffe22e 60%, #ff932f 80%, #f53f42 100%)",gradientColors:["#2359eb","#12c4eb","#14c87f","#ffe22e","#ff932f","#f53f42"],gradientDiffusion:.5,grain:.55,lineColor:"#ffffff",accentColor:"#ffffff",lineStyle:"solid",scale:140,density:10,lineWidth:1,opacity:.8,hoverEffect:"rings"},midnight:{backgroundColor:"#0b1026",backgroundImage:"none",gradientColors:[],gradientDiffusion:0,grain:0,lineColor:"#7f96e8",accentColor:"#e3e9ff",lineStyle:"mixed",scale:360,density:6,lineWidth:1,opacity:.9,hoverEffect:"swirl"},blueprint:{backgroundColor:"#123a7a",backgroundImage:"none",gradientColors:[],gradientDiffusion:0,grain:0,lineColor:"#cfe3ff",accentColor:"#ffffff",lineStyle:"dashed",scale:220,density:6,lineWidth:1,opacity:.85,hoverEffect:"drag"},neon:{backgroundColor:"#05010d",backgroundImage:"none",gradientColors:[],gradientDiffusion:0,grain:0,lineColor:"#ff3fd8",accentColor:"#3ff2ff",lineStyle:"solid",scale:300,density:7,lineWidth:1.5,opacity:1,hoverEffect:"ripple"},sunset:{backgroundColor:"#ff8a5b",backgroundImage:"linear-gradient(120deg, #ff5f6d 0%, #ff8a5b 50%, #ffc371 100%)",gradientColors:["#ff5f6d","#ff8a5b","#ffc371"],gradientDiffusion:.4,grain:.5,lineColor:"#fff6e8",accentColor:"#fff6e8",lineStyle:"solid",scale:160,density:5,lineWidth:1.25,opacity:.9,hoverEffect:"rings"},sage:{backgroundColor:"#e8eee3",backgroundImage:"none",gradientColors:[],gradientDiffusion:0,grain:0,lineColor:"#4f6b4a",accentColor:"#2f4a2b",lineStyle:"mixed",scale:420,density:5,lineWidth:1,opacity:.9,hoverEffect:"spread"},graphite:{backgroundColor:"#1c1f24",backgroundImage:"none",gradientColors:[],gradientDiffusion:0,grain:0,lineColor:"#6e7681",accentColor:"#c9d1d9",lineStyle:"solid",scale:260,density:8,lineWidth:.75,opacity:.95,hoverEffect:"rings"},paper:{backgroundColor:"#ffffff",backgroundImage:"none",gradientColors:[],gradientDiffusion:0,grain:0,lineColor:"#000000",accentColor:"#000000",lineStyle:"solid",scale:480,density:5,lineWidth:1,opacity:1,hoverEffect:"rings"}};var uu=Ye(vt(),1),uS=(0,Cn.forwardRef)(function({animateEntrance:t=wa.animateEntrance,preset:n="paper",backgroundColor:a,backgroundImage:i,gradientColors:r,gradientDiffusion:o,grain:l,height:s,children:c,className:u="",style:d,scale:f,density:h,speed:g,distortion:p,lineWidth:y,opacity:m,dashLength:b,dashGap:v,seed:S,paused:x,lineColor:T,accentColor:w,lineStyle:E,hover:M,hoverRadius:A,hoverFollow:G,hoverFade:C,hoverEffect:B},k){let F=(0,Cn.useRef)(null),Y=(0,Cn.useRef)(null),[H,K]=(0,Cn.useState)(!1),oe=(0,Cn.useRef)(null),I=uo[n]??uo.paper,N=d?.backgroundImage??i,le=N??I.backgroundImage,$=N==="none"?uo.paper.gradientColors:r??(N===void 0||N===I.backgroundImage?I.gradientColors:uo.paper.gradientColors),D=Math.max(0,Math.min(1,Number.isFinite(l??I.grain)?l??I.grain:I.grain)),Q=($.length>=2||le!=="none")&&D>0,de=(0,Cn.useMemo)(()=>({scale:f??I.scale,density:h??I.density,speed:g??wa.speed,distortion:p??wa.distortion,lineWidth:y??I.lineWidth,opacity:m??I.opacity,dashLength:b??wa.dashLength,dashGap:v??wa.dashGap,seed:S??wa.seed,paused:x??!1,lineColor:T??(n==="paper"?"var(--topographic-flow-ink)":I.lineColor),accentColor:w??(n==="paper"?"var(--topographic-flow-ink)":I.accentColor),lineStyle:E??I.lineStyle,hover:M??wa.hover,hoverRadius:A??wa.hoverRadius,hoverFollow:G??wa.hoverFollow,hoverFade:C??wa.hoverFade,hoverEffect:B??I.hoverEffect,grain:Q?D:0,gradientColors:$,gradientDiffusion:o??I.gradientDiffusion,backgroundColor:d?.backgroundColor??a??(n==="paper"?"var(--topographic-flow-background)":I.backgroundColor)}),[I,n,Q,D,$,o,a,d?.backgroundColor,f,h,g,p,y,m,b,v,S,x,T,w,E,M,A,G,C,B]),te=(0,Cn.useRef)(de);return te.current=de,(0,Cn.useImperativeHandle)(k,()=>({reset:()=>oe.current?.reset()}),[]),(0,Cn.useEffect)(()=>{if(!Y.current||!F.current)return;let W=tu(Y.current,F.current,te.current,void 0,()=>K(!0));return oe.current=W,()=>{W.destroy(),oe.current=null}},[tu]),(0,Cn.useEffect)(()=>oe.current?.update(de),[de]),(0,Cn.useEffect)(()=>{let W=()=>oe.current?.update(te.current),Z=new MutationObserver(W);Z.observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme","class"]});let R=matchMedia("(prefers-color-scheme: dark)");return R.addEventListener("change",W),()=>{Z.disconnect(),R.removeEventListener("change",W)}},[]),(0,uu.jsxs)("div",{ref:F,"data-ready":H,"data-animate-entrance":t,className:`topographic-flow ${u}`,style:{height:s,backgroundColor:a??(n==="paper"?"var(--topographic-flow-background)":I.backgroundColor),backgroundImage:i??I.backgroundImage,...d},children:[(0,uu.jsx)("canvas",{ref:Y,className:"topographic-flow-canvas","aria-hidden":"true"}),c&&(0,uu.jsx)("div",{className:"topographic-flow-content",children:c})]})});var Bi=Ye(fn(),1);var co=Ye(fn(),1);var cS=`
attribute vec2 a_position;
varying vec2 v_uv;
void main() {
  v_uv = a_position * .5 + .5;
  gl_Position = vec4(a_position, 0., 1.);
}`,fS=`
#ifdef USE_CHROMATIC_DERIVATIVES
#extension GL_OES_standard_derivatives : enable
#endif
#ifdef USE_CHROMATIC_TEXTURE_LOD
#extension GL_EXT_shader_texture_lod : enable
#endif
precision highp float;
varying vec2 v_uv;
uniform vec2 u_size;
uniform vec2 u_resolution;
uniform vec2 u_grid;
uniform float u_gap;
uniform float u_time;
uniform float u_phase;
uniform float u_feather;
uniform float u_projectionScale;
uniform float u_centerProjectionScale;
uniform float u_borderRadius;
uniform float u_intensity;
uniform float u_grain;
uniform float u_spread;
uniform float u_seed;
uniform vec3 u_color;
uniform float u_colorMode;
uniform vec3 u_color2;
uniform vec3 u_color3;
uniform sampler2D u_field;
uniform float u_hover;
uniform float u_hoverEffect;
uniform vec2 u_hoverPosition;

float hash(vec3 p) {
  p = fract(p * .1031);
  p += dot(p, p.yzx + 33.33);
  return fract((p.x + p.y) * p.z);
}
vec3 hsv(vec3 c) {
  vec3 p = abs(fract(c.xxx + vec3(0., 2./3., 1./3.)) * 6. - 3.);
  return c.z * mix(vec3(1.), clamp(p - 1., 0., 1.), c.y);
}
vec3 rgbToHsv(vec3 c) {
  vec4 k = vec4(0., -1./3., 2./3., -1.);
  vec4 p = mix(vec4(c.bg, k.wz), vec4(c.gb, k.xy), step(c.b, c.g));
  vec4 q = mix(vec4(p.xyw, c.r), vec4(c.r, p.yzx), step(p.x, c.r));
  float d = q.x - min(q.w, q.y);
  return vec3(abs(q.z + (q.w - q.y) / (6. * d + 1.e-8)), d / (q.x + 1.e-8), q.x);
}
mat2 rotate(float a) { return mat2(cos(a), -sin(a), sin(a), cos(a)); }

vec3 rotatedField(vec2 source, float t, float tile) {
  vec2 uv = source * vec2(3.14159265, 1.57079633);
  vec3 sphere = vec3(cos(uv.y) * sin(uv.x), sin(uv.y), cos(uv.y) * cos(uv.x));
  sphere.xy = rotate(sin(t * .22 + tile * 3.1) * .55) * sphere.xy;
  sphere.yz = rotate(sin(t * .18 + tile * 2.4) * .55) * sphere.yz;
  sphere.xz = rotate(t * .16 + tile * 6.28) * sphere.xz;
  vec2 fieldUv = vec2(atan(sphere.x, sphere.z) / 6.283185 + .5, asin(clamp(sphere.y, -1., 1.)) / 3.141593 + .5);
#ifdef USE_CHROMATIC_TEXTURE_LOD
  // Longitude wraps from 1 to 0 on the back meridian. Implicit derivatives see
  // that as a full-texture jump and pick the smallest mip, drawing dotted seams,
  // so select the mip from the wrapped (true) longitude change instead.
  vec2 dx = dFdx(fieldUv);
  vec2 dy = dFdy(fieldUv);
  dx.x -= floor(dx.x + .5);
  dy.x -= floor(dy.x + .5);
  return texture2DGradEXT(u_field, fieldUv, dx, dy).rgb;
#else
  return texture2D(u_field, fieldUv).rgb;
#endif
}
vec3 blurredField(vec2 source, float t, float tile) {
  // Blur the rotated field in the unprojected plane so compressed edges
  // remain soft after projection.
  float b = .045;
  vec3 c = rotatedField(source, t, tile) * .28;
  c += (rotatedField(source + vec2(b,0), t, tile) + rotatedField(source - vec2(b,0), t, tile)
    + rotatedField(source + vec2(0,b), t, tile) + rotatedField(source - vec2(0,b), t, tile)) * .12;
  c += (rotatedField(source + vec2(b,b), t, tile) + rotatedField(source - vec2(b,b), t, tile)
    + rotatedField(source + vec2(b,-b), t, tile) + rotatedField(source + vec2(-b,b), t, tile)) * .06;
  return c;
}
vec2 projectedSource(vec2 p, float fov) {
  vec2 angle = p * fov;
  float longitude = clamp(angle.x, -1.565, 1.565);
  float latitude = clamp(angle.y, -1.565, 1.565);
  return vec2(tan(longitude), tan(latitude) / max(.005, cos(longitude))) / tan(fov);
}
vec2 contourExtent() {
  vec2 halfSize = max(vec2(2.), (u_size / u_grid - u_gap) * .5);
  return halfSize / min(halfSize.x, halfSize.y);
}
float contourRadius(vec2 p) {
  // Intersect a ray with circular corners in physical coordinates. A wide
  // button retains straight sides and round end caps instead of becoming an ellipse.
  vec2 direction = abs(p) / max(length(p), .000001);
  vec2 extent = contourExtent();
  vec2 center = extent - u_borderRadius;
  if (direction.y * extent.x <= direction.x * center.y)
    return extent.x / max(direction.x, .000001);
  if (direction.x * extent.y <= direction.y * center.x)
    return extent.y / max(direction.y, .000001);
  float cross = direction.x * center.y - direction.y * center.x;
  return dot(direction, center)
    + sqrt(max(u_borderRadius * u_borderRadius - cross * cross, 0.));
}
float contourBoundary(vec2 p) {
  if (u_borderRadius < 0.) return max(abs(p.x), abs(p.y));
  vec2 physical = p * contourExtent();
  return length(physical) / max(contourRadius(physical), .000001);
}
vec2 materialSource(vec2 p, float fov, float centerFov) {
  if (u_borderRadius >= 0.) {
    // Project from the actual contour instead of clipping a square field.
    // Every point on the rounded/circular edge reaches the same source rim.
    float radius = contourBoundary(p);
    float angle = mix(centerFov, fov, smoothstep(.8, .95, radius));
    float projected = tan(min(radius * angle, 1.565)) / tan(angle);
    return p / max(length(p), .000001) * projected;
  }
  // The face can keep its own projection, which sets how the central gradient
  // moves, while the rim reflections keep the outer projection.
  float rim = smoothstep(.8, .95, max(abs(p.x), abs(p.y)));
  return mix(projectedSource(p, centerFov), projectedSource(p, fov), rim);
}
float projectedBoundary(vec2 p, float fov, float centerFov) {
  vec2 source = materialSource(p, fov, centerFov);
  return u_borderRadius < 0. ? max(abs(source.x), abs(source.y)) : length(source);
}
void main() {
  vec2 cellSize = u_size / u_grid;
  vec2 pixel = vec2(v_uv.x, 1. - v_uv.y) * u_size;
  vec2 id = floor(pixel / cellSize);
  vec2 halfSize = max(vec2(2.), (cellSize - u_gap) * .5);
  vec2 p = (mod(pixel, cellSize) - cellSize * .5) / halfSize;
  float tile = fract(dot(id, vec2(.754877666, .569840296)) + u_seed * .1031);
  float t = u_time + u_phase * 6.283185;
  if (u_hoverEffect > 1.5 && u_hoverEffect < 2.5) t += u_hover * 1.25;

  // Inverse of AE's Plane to Sphere: a 174 degree flat plane is mapped into
  // an equirectangular 360 x 180 degree frame. Most source pixels compress
  // into the perimeter; the colored rim is the projected field itself.
  float fov = radians(u_projectionScale * .5);
  float centerFov = radians(u_centerProjectionScale * .5);
  vec2 source = materialSource(p, fov, centerFov);
  float boundary = u_borderRadius < 0. ? max(abs(source.x), abs(source.y)) : length(source);
  float boxBoundary = contourBoundary(p);
  float edgeWidth;
  float boxWidth;
#ifdef USE_CHROMATIC_DERIVATIVES
  edgeWidth = fwidth(boundary);
  boxWidth = fwidth(boxBoundary);
#else
  // Match one framebuffer pixel even on devices without shader derivatives.
  vec2 dp = u_size / u_resolution / halfSize;
  vec2 dx = vec2(dp.x * .5, 0.);
  vec2 dy = vec2(0., dp.y * .5);
  edgeWidth = abs(projectedBoundary(p + dx, fov, centerFov) - projectedBoundary(p - dx, fov, centerFov))
    + abs(projectedBoundary(p + dy, fov, centerFov) - projectedBoundary(p - dy, fov, centerFov));
  boxWidth = abs(contourBoundary(p + dx) - contourBoundary(p - dx))
    + abs(contourBoundary(p + dy) - contourBoundary(p - dy));
#endif
  edgeWidth = max(edgeWidth, .0001);
  boxWidth = max(boxWidth, .0001);
  float feather = clamp(u_feather / 360., .001, 1.);
  // Integrate coverage across the pixel footprint instead of cutting a
  // subpixel contour. Feather still controls the material's inner softness.
  float opacity = 1. - smoothstep(1. - feather - edgeWidth * .5, 1. + edgeWidth * .5, boundary);
  opacity *= 1. - smoothstep(1. - boxWidth * .5, 1. + boxWidth * .5, boxBoundary);

  // Rotate the already colored, softened source as a panoramic field, just
  // as VR Rotate Sphere precedes the Plane to Sphere adjustment layer.
  vec2 sampleSource = source;
  if (u_hoverEffect > 2.5) sampleSource -= u_hoverPosition * u_hover * .18;
  vec3 sourceColor = blurredField(sampleSource, t, tile);
  float intensity = u_intensity;
  if (u_hoverEffect > .5 && u_hoverEffect < 1.5) intensity *= 1. + u_hover * .3;
  if (u_hoverEffect > 2.5) {
    vec2 light = p - u_hoverPosition;
    intensity *= 1. + u_hover * .4 * exp(-dot(light, light) * 3.);
  }
  vec3 sourceHsv = rgbToHsv(sourceColor);
  vec3 base = rgbToHsv(u_color);
  float hue = sourceHsv.x + base.x - .81 + tile * u_spread + t * .075;
  vec3 color = hsv(vec3(hue, sourceHsv.y * base.y, min(1., sourceHsv.z * 1.75 * intensity * base.z)));
  if (u_colorMode < 2.5) {
    vec3 palette = u_color;
    if (u_colorMode > .5) {
      // Change the whole material's tint over time. Spatial coordinates
      // affect the reflections, never the selected palette's color.
      float flow = .5 - .5 * cos((tile * u_spread + t * .075) * 6.283185);
      palette = mix(u_color, u_color2, flow);
      if (u_colorMode > 1.5) {
        palette = flow < .5
          ? mix(u_color, u_color2, flow * 2.)
          : mix(u_color2, u_color3, flow * 2. - 1.);
      }
    }
    vec3 paletteHsv = rgbToHsv(palette);
    color = hsv(vec3(paletteHsv.xy, min(1., sourceHsv.z * 1.75 * intensity * paletteHsv.z)));
  }
  color += (hash(vec3(floor(pixel * 1.5), u_seed)) - .5) * u_grain * (.1 + length(color) * .15);
  gl_FragColor = vec4(max(color, 0.) * opacity, opacity);
}`;var cu={hue:{mean:.83,deviation:.05},saturation:{mean:.988,deviation:.03},value:[[0,.024],[.05,.078],[.25,.157],[.5,.243],[.75,.325],[.9,.4],[.97,.459],[.995,.506],[1,.533]]};function Bf(e,t,n){let a=e*374761393+t*668265263+n*2147483647|0;return a=Math.imul(a^a>>>13,1274126177),a^=a>>>16,(a>>>0)/4294967295}function LA(e,t,n,a){let i=Math.floor(e),r=Math.floor(t),o=e-i,l=t-r,s=o*o*o*(o*(o*6-15)+10),c=l*l*l*(l*(l*6-15)+10),u=p=>(p%n+n)%n,d=Bf(u(i),r,a),f=Bf(u(i+1),r,a),h=Bf(u(i),r+1,a),g=Bf(u(i+1),r+1,a);return d+(f-d)*s+(h-d)*c+(d-f-h+g)*s*c}function lp(e,t,n,a){let i=new Float32Array(e*e);for(let r=0;r<e;r++)for(let o=0;o<e;o++){let l=0,s=1,c=0;for(let u=0;u<n;u++){let d=t<<u;l+=s*LA(o/e*d,r/e*(d/2),d,a+u*97),c+=s,s*=.5}i[r*e+o]=l/c}return i}function DA(e,t){let n=Array.from(e.keys()).sort((i,r)=>e[i]-e[r]),a=new Float32Array(e.length);return n.forEach((i,r)=>{let o=r/(e.length-1),l=1;for(;l<t.length-1&&t[l][0]<o;)l++;let[s,c]=t[l-1],[u,d]=t[l];a[i]=c+(o-s)/Math.max(1e-6,u-s)*(d-c)}),a}function dS(e,t,n){let a=0;for(let l of e)a+=l;let i=a/e.length,r=0;for(let l of e)r+=(l-i)**2;let o=Math.sqrt(r/e.length)||1;return e.map(l=>t+(l-i)/o*n)}function kA(e,t,n){let a=Math.floor(e*6),i=e*6-a,r=n*(1-t),o=n*(1-i*t),l=n*(1-(1-i)*t);switch((a%6+6)%6){case 0:return[n,l,r];case 1:return[o,n,r];case 2:return[r,n,l];case 3:return[r,o,n];case 4:return[l,r,n];default:return[n,r,o]}}var sp=null;function hS(){if(sp)return sp;let e=128,t=DA(lp(e,4,4,11),cu.value),n=dS(lp(e,3,3,29),cu.hue.mean,cu.hue.deviation),a=dS(lp(e,5,2,53),cu.saturation.mean,cu.saturation.deviation),i=new Uint8Array(e*e*4);for(let r=0;r<e*e;r++){let[o,l,s]=kA((n[r]%1+1)%1,Math.min(1,Math.max(.8,a[r])),t[r]);i[r*4]=Math.round(o*255),i[r*4+1]=Math.round(l*255),i[r*4+2]=Math.round(s*255),i[r*4+3]=255}return sp=i,i}var gS=Ye(vt(),1),cp=["fixed","gradient-2","gradient-3","spectrum"],fp=["none","brighten","flow","spotlight"],Rl={color:"#b126ff",colorMode:"spectrum",color2:"#ff177c",color3:"#35d3ff",fixedColor:!1,speed:.7,paused:!1,phase:0,feather:95,projectionScale:174,intensity:1.15,grain:.035,seed:7},Ta=(e,t,n,a)=>Math.min(a,Math.max(n,Number.isFinite(e)?e:t)),up=e=>{let t=e.replace(/^#/,"");return/^[\da-f]{3}$/i.test(t)&&(t=Array.from(t,n=>n+n).join("")),/^[\da-f]{6}$/i.test(t)||(t="b126ff"),[0,2,4].map(n=>parseInt(t.slice(n,n+2),16)/255)};function pS({columns:e=1,rows:t=1,gap:n=0,colorSpread:a=0,centerProjectionScale:i,borderRadius:r,hoverEffect:o="none",...l}){let s=(0,co.useRef)(null),c=(0,co.useRef)(null),u=()=>({...Rl,...Object.fromEntries(Object.entries(l).filter(([,f])=>f!==void 0)),colorMode:l.colorMode??(l.fixedColor?"fixed":"spectrum"),columns:e,rows:t,gap:n,colorSpread:a,centerProjectionScale:i,borderRadius:r,hoverEffect:o}),d=(0,co.useRef)(u());return(0,co.useEffect)(()=>{d.current=u(),c.current?.()}),(0,co.useEffect)(()=>{let f=s.current,h=f.parentElement instanceof HTMLButtonElement?f.parentElement:null,g=f.getContext("webgl",{alpha:!0,premultipliedAlpha:!0,antialias:!1});if(!g)return;let p=null,y=null,m=null,b=null,v=null,S=!1,x={},T=0,w=0,E=0,M=0,A=0,G=!1,C=!1,B=[0,0],k=!0,F=!1,Y=!1,H=1,K=1,oe=matchMedia("(prefers-reduced-motion: reduce)"),I=(be,he)=>{let ce=g.createShader(be);return g.shaderSource(ce,he),g.compileShader(ce),g.getShaderParameter(ce,g.COMPILE_STATUS)?ce:(g.deleteShader(ce),null)},N=()=>{g.deleteBuffer(y),g.deleteProgram(p),g.deleteShader(m),g.deleteShader(b),g.deleteTexture(v),y=null,p=null,m=null,b=null,v=null},le=()=>{m=I(g.VERTEX_SHADER,cS);let be=!!g.getExtension("OES_standard_derivatives");Y=be&&!!g.getExtension("EXT_shader_texture_lod");let he=(be?`#define USE_CHROMATIC_DERIVATIVES
`:"")+(Y?`#define USE_CHROMATIC_TEXTURE_LOD
`:"");if(b=I(g.FRAGMENT_SHADER,he+fS),!m||!b){N();return}if(p=g.createProgram(),g.attachShader(p,m),g.attachShader(p,b),g.linkProgram(p),!g.getProgramParameter(p,g.LINK_STATUS)){N();return}g.useProgram(p),y=g.createBuffer(),g.bindBuffer(g.ARRAY_BUFFER,y),g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),g.STATIC_DRAW);let ce=g.getAttribLocation(p,"a_position");g.enableVertexAttribArray(ce),g.vertexAttribPointer(ce,2,g.FLOAT,!1,0,0),v=g.createTexture(),g.bindTexture(g.TEXTURE_2D,v),g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR),g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR),g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.REPEAT),g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE),g.texImage2D(g.TEXTURE_2D,0,g.RGBA,1,1,0,g.RGBA,g.UNSIGNED_BYTE,new Uint8Array([20,0,35,255])),x=Object.fromEntries(["size","resolution","grid","gap","time","phase","feather","projectionScale","centerProjectionScale","borderRadius","intensity","grain","spread","seed","color","colorMode","color2","color3","field","hover","hoverEffect","hoverPosition"].map(we=>[we,g.getUniformLocation(p,`u_${we}`)])),ye()},$=()=>!!p&&!F&&k&&!document.hidden&&!oe.matches&&(!d.current.paused&&d.current.speed!==0||Math.abs(A-M)>.001),D=()=>{if(!p||F)return;let be=d.current,he=Math.round(Ta(be.columns,1,1,24)),ce=Math.round(Ta(be.rows,1,1,24));g.viewport(0,0,f.width,f.height),g.uniform2f(x.size,H,K),g.uniform2f(x.resolution,f.width,f.height),g.uniform2f(x.grid,he,ce),g.uniform1f(x.gap,Ta(be.gap,0,0,Math.max(0,Math.min(H/he,K/ce)-4))),g.uniform1f(x.time,E),g.uniform1f(x.hover,h?.disabled||be.hoverEffect==="none"?0:M),g.uniform1f(x.hoverEffect,Math.max(0,fp.indexOf(be.hoverEffect))),g.uniform2f(x.hoverPosition,...B),g.uniform1f(x.phase,Ta(be.phase,0,-1e3,1e3)),g.uniform1f(x.feather,Ta(be.feather,95,0,100));let we=Ta(be.projectionScale,174,90,179.5);g.uniform1f(x.projectionScale,we),g.uniform1f(x.centerProjectionScale,Ta(be.centerProjectionScale??we,we,90,179.5)),g.uniform1f(x.borderRadius,be.borderRadius===void 0?-1:Ta(be.borderRadius,50,0,50)/50),g.uniform1f(x.intensity,Ta(be.intensity,1.15,0,3)),g.uniform1f(x.grain,Ta(be.grain,.035,0,.5)),g.uniform1f(x.spread,Ta(be.colorSpread,0,0,2)),g.uniform1f(x.seed,Ta(be.seed,7,0,65535)),g.uniform3fv(x.color,up(be.color)),g.uniform1f(x.colorMode,cp.indexOf(be.colorMode)),g.uniform3fv(x.color2,up(be.color2)),g.uniform3fv(x.color3,up(be.color3)),g.activeTexture(g.TEXTURE0),g.bindTexture(g.TEXTURE_2D,v),g.uniform1i(x.field,0),g.drawArrays(g.TRIANGLES,0,6)},Q=be=>{if(T=0,!$()){w=0;return}if(w){let he=Math.min((be-w)/1e3,.1);d.current.paused||(E+=he*Ta(d.current.speed,.7,0,4)),M+=(A-M)*(1-Math.exp(-he*14)),Math.abs(A-M)<=.001&&(M=A)}w=be,D(),$()&&(T=requestAnimationFrame(Q))},de=()=>{A=h&&!h.disabled&&d.current.hoverEffect!=="none"&&(G||C)?1:0,(oe.matches||d.current.hoverEffect==="none"||h?.disabled)&&(M=A)},te=()=>{de(),T||(w=0,D(),$()&&(T=requestAnimationFrame(Q)))},W=be=>{be.pointerType!=="touch"&&(G=!0,te())},Z=()=>{G=!1,te()},R=()=>{C=!!h?.matches(":focus-visible"),C&&(B=[0,0]),te()},q=()=>{C=!1,te()},L=be=>{if(!h||h.disabled||be.pointerType==="touch"||d.current.hoverEffect!=="spotlight")return;let he=h.getBoundingClientRect();B=[Math.max(-1,Math.min(1,(be.clientX-he.left)/Math.max(1,he.width)*2-1)),Math.max(-1,Math.min(1,(be.clientY-he.top)/Math.max(1,he.height)*2-1))],T||D()},U=()=>{cancelAnimationFrame(T),T=0,w=0,de(),D(),$()&&(T=requestAnimationFrame(Q))},P=()=>{H=Math.max(1,f.clientWidth),K=Math.max(1,f.clientHeight);let be=Math.min(devicePixelRatio||1,2,Math.sqrt(15e5/(H*K)));f.width=Math.max(1,Math.round(H*be)),f.height=Math.max(1,Math.round(K*be)),U()},re=be=>{be.preventDefault(),F=!0,cancelAnimationFrame(T),delete f.dataset.renderer},pe=()=>{F=!1,N(),le(),P()};function ye(){S||F||!p||!v||(g.bindTexture(g.TEXTURE_2D,v),g.texImage2D(g.TEXTURE_2D,0,g.RGBA,128,128,0,g.RGBA,g.UNSIGNED_BYTE,hS()),Y&&(g.generateMipmap(g.TEXTURE_2D),g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR)),f.dataset.renderer="webgl",U())}le(),h?.addEventListener("pointerenter",W),h?.addEventListener("pointerleave",Z),h?.addEventListener("pointercancel",Z),h?.addEventListener("pointermove",L),h?.addEventListener("focus",R),h?.addEventListener("blur",q);let ee=new ResizeObserver(P);ee.observe(f);let ne=new IntersectionObserver(([be])=>{k=be.isIntersecting,U()});return ne.observe(f),document.addEventListener("visibilitychange",U),oe.addEventListener("change",U),f.addEventListener("webglcontextlost",re),f.addEventListener("webglcontextrestored",pe),c.current=U,P(),()=>{S=!0,c.current=null,cancelAnimationFrame(T),ee.disconnect(),ne.disconnect(),document.removeEventListener("visibilitychange",U),oe.removeEventListener("change",U),f.removeEventListener("webglcontextlost",re),f.removeEventListener("webglcontextrestored",pe),delete f.dataset.renderer,N(),h?.removeEventListener("pointerenter",W),h?.removeEventListener("pointerleave",Z),h?.removeEventListener("pointercancel",Z),h?.removeEventListener("pointermove",L),h?.removeEventListener("focus",R),h?.removeEventListener("blur",q)}},[]),(0,gS.jsx)("canvas",{ref:s,className:"chromatic-surface","aria-hidden":"true"})}var fu=Ye(vt(),1),bS=["blur-up","zoom","none"],un={...Rl,feather:100,projectionScale:174.7,intensity:1.4,grain:.105,borderRadius:50,hoverEffect:"brighten",entrance:"blur-up",entranceSpeed:1,entranceBlur:10,entranceDistance:20,entranceScale:.65};function dp(e,t,n=!1){let a=Math.min(50,Math.max(0,Number.isFinite(t)?t:un.borderRadius)),i=l=>Math.SQRT2*(1-l/50)+l/50,r=i(a)/i(un.borderRadius),o=Math.min(179.5,Math.max(90,Number.isFinite(e)?e:174.7))*Math.PI/360;return Math.min(179.5,Math.max(90,Math.atan(Math.tan(o)*(n?1/r:r))*360/Math.PI))}var vS=(0,Bi.forwardRef)(function({children:t="Get started",className:n="",type:a="button",color:i=un.color,colorMode:r,color2:o=un.color2,color3:l=un.color3,fixedColor:s,speed:c,paused:u,phase:d,feather:f=un.feather,projectionScale:h=un.projectionScale,intensity:g=un.intensity,grain:p=un.grain,borderRadius:y=un.borderRadius,hoverEffect:m=un.hoverEffect,entrance:b=un.entrance,entranceSpeed:v=un.entranceSpeed,entranceBlur:S=un.entranceBlur,entranceDistance:x=un.entranceDistance,entranceScale:T=un.entranceScale,seed:w,style:E,...M},A){let G=(0,Bi.useRef)(null);(0,Bi.useImperativeHandle)(A,()=>G.current,[]),(0,Bi.useEffect)(()=>{let F=G.current,Y=()=>{F.style.setProperty("--chromatic-button-short-side",`${Math.min(F.clientWidth,F.clientHeight)}px`)};Y();let H=new ResizeObserver(Y);return H.observe(F),()=>H.disconnect()},[]),(0,Bi.useEffect)(()=>{if(m!=="spotlight"||M.disabled)return;let F=G.current,Y=matchMedia("(prefers-reduced-motion: reduce)"),H=[0,0],K=[0,0],oe=[0,0],I=0,N=0,le=!1,$=()=>Math.min(10,Math.min(F.clientWidth,F.clientHeight)*.18),D=()=>{cancelAnimationFrame(I),I=N=0,H.fill(0),K.fill(0),oe.fill(0),F.style.removeProperty("--chromatic-pointer-transform")},Q=L=>{if(I=0,Y.matches||F.disabled||document.hidden){D();return}let U=N?Math.min((L-N)/1e3,1/30):1/60;N=L;let P=Math.max(1,Math.ceil(U*120)),re=U/P;for(let ee=0;ee<P;ee++)for(let ne=0;ne<2;ne++)K[ne]+=((oe[ne]-H[ne])*220-K[ne]*16)*re,H[ne]+=K[ne]*re;let pe=H.every((ee,ne)=>Math.abs(ee-oe[ne])<.01&&Math.abs(K[ne])<.05);if(pe&&(H.splice(0,2,...oe),K.fill(0),oe.every(ee=>ee===0))){D();return}let ye=Math.max(-1,Math.min(1,(Math.abs(H[0])-Math.abs(H[1]))/Math.max(1,$())));F.style.setProperty("--chromatic-pointer-transform",`translate(${H[0]}px, ${H[1]}px) scale(${1+ye*.025}, ${1-ye*.025})`),pe?N=0:I=requestAnimationFrame(Q)},de=()=>{I||(I=requestAnimationFrame(Q))},te=L=>{L.pointerType!=="touch"&&!Y.matches&&(le=!0)},W=L=>{if(!le||L.pointerType==="touch"||Y.matches||F.disabled)return;let U=F.getBoundingClientRect(),P=[U.left+U.width/2-H[0],U.top+U.height/2-H[1]];oe[0]=Math.max(-1,Math.min(1,(L.clientX-P[0])/Math.max(1,F.clientWidth/2)))*$(),oe[1]=Math.max(-1,Math.min(1,(L.clientY-P[1])/Math.max(1,F.clientHeight/2)))*$(),de()},Z=()=>{le=!1,oe.fill(0),de()},R=()=>{le=!1,D()},q=()=>{document.hidden&&R()};return F.addEventListener("pointerenter",te),F.addEventListener("pointermove",W),F.addEventListener("pointerleave",Z),F.addEventListener("pointercancel",Z),Y.addEventListener("change",R),document.addEventListener("visibilitychange",q),()=>{D(),F.removeEventListener("pointerenter",te),F.removeEventListener("pointermove",W),F.removeEventListener("pointerleave",Z),F.removeEventListener("pointercancel",Z),Y.removeEventListener("change",R),document.removeEventListener("visibilitychange",q)}},[m,M.disabled]);let C=Math.min(50,Math.max(0,Number.isFinite(y)?y:un.borderRadius)),B=dp(h,C),k=(F,Y,H,K)=>Math.min(K,Math.max(H,Number.isFinite(F)?F:Y));return(0,fu.jsxs)("button",{...M,ref:G,type:a,"data-hover-effect":m,"data-entrance":b,className:`chromatic-button ${n}`.trim(),style:{"--chromatic-button-color":i,"--chromatic-button-radius":C/100,"--chromatic-entrance-speed":k(v,1,.1,4),"--chromatic-entrance-blur":`${k(S,10,0,40)}px`,"--chromatic-entrance-distance":`${k(x,20,0,120)}px`,"--chromatic-entrance-scale":k(T,.65,.05,1),...E},children:[(0,fu.jsx)(pS,{color:i,colorMode:r,color2:o,color3:l,fixedColor:s,speed:c,paused:u,phase:d,feather:f,projectionScale:B,borderRadius:C,hoverEffect:m,centerProjectionScale:B-(un.projectionScale-Rl.projectionScale),intensity:g,grain:p,seed:w}),(0,fu.jsx)("span",{className:"chromatic-button-content",children:t})]})});var Wn=Ye(fn(),1);var yS=`#version 300 es
in vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`,xS=`#version 300 es
precision highp float;
uniform sampler2D uLogo;
uniform sampler2D uText;
uniform vec2 uResolution;
uniform float uDpr;
uniform float uUnit;
uniform vec2 uLogoBox;
uniform vec2 uTextBox;
uniform float uTextWidth;
uniform float uTime;
uniform float uSettle;
uniform float uArtScale;
uniform float uWordmarkEnabled;
uniform vec3 uTile;
uniform float uTileEnabled;
// 0 on a dark page, 1 on a pale one.
uniform float uPageLight;
uniform float uDepth;
uniform float uDispersion;
uniform float uRelief;
uniform float uCaustics;
uniform float uHighlights;
// How much the faint line outside the rim takes the plate color.
uniform float uEchoTint;
// 0 draws the full inner wall; 1 keeps it to the upper-left and lower-right arcs.
uniform float uInnerWallFocus;
uniform float uDropSize;
uniform float uDropStrength;
uniform float uDecay;
// Second drop: radius, core radius, rim stretch, center factor (negative inverts).
uniform vec4 uDrop;
// Second drop: core edge magnification, profile exponent, ripple amplitude, wavelength.
uniform vec4 uDropLens;
// Second drop: ripple phase, share of ripples inside the core, dispersion, unused.
uniform vec4 uDropWave;
out vec4 outColor;
const float PI = 3.14159265359;
const int BANDS = 32;

float sq(float x) { return x * x; }
float bell(float x, float width) { return exp(-sq(x / max(width, 0.001))); }
float ease(float a, float b, float x) { return smoothstep(a, b, x); }

// Smooth overlapping spectral sensitivities, normalized in the integration below.
vec3 spectrum(float s) {
  float wavelength = 400.0 + 300.0 * s;
  vec3 rgb = vec3(0.0);
  if (wavelength < 440.0) rgb = vec3((440.0 - wavelength) / 120.0, 0.0, 1.0);
  else if (wavelength < 490.0) rgb = vec3(0.0, (wavelength - 440.0) / 50.0, 1.0);
  else if (wavelength < 510.0) rgb = vec3(0.0, 1.0, (510.0 - wavelength) / 20.0);
  else if (wavelength < 580.0) rgb = vec3((wavelength - 510.0) / 70.0, 1.0, 0.0);
  else if (wavelength < 645.0) rgb = vec3(1.0, (645.0 - wavelength) / 65.0, 0.0);
  else rgb = vec3(1.0, 0.0, 0.0);
  return rgb * mix(0.2, 1.0, ease(400.0, 430.0, wavelength)) * mix(1.0, 0.65, ease(650.0, 700.0, wavelength));
}
float glassIor(float s, float spread) {
  float wavelength = 0.4 + 0.3 * s;
  return 1.38 + (0.04 / (wavelength * wavelength) - 0.12) * spread;
}

vec4 imageAt(sampler2D image, vec2 p, vec2 box) {
  vec2 uv = 0.5 + p / box;
  // Transparent outside the image, including images that touch their texture edges.
  // Explicit LOD is stable inside the back-face branch; implicit derivatives are
  // undefined there and can make the same sought frame change after another draw.
  vec2 footprint = vec2(textureSize(image, 0)) / max(box * uDpr, vec2(1.0));
  float lod = max(0.0, log2(max(footprint.x, footprint.y)));
  // The first sphere comes into focus as it flattens into a plate.
  lod += (1.0 - ease(0.20, 0.36, uTime)) * 2.2;
  vec4 ink = textureLod(image, uv, lod);
  return ink * step(0.0, uv.x) * step(0.0, uv.y) * step(uv.x, 1.0) * step(uv.y, 1.0);
}

float superRadius(vec2 p, float n) {
  vec2 a = max(abs(p), vec2(0.00001));
  return pow(pow(a.x, n) + pow(a.y, n), 1.0 / n);
}
vec2 superNormal(vec2 p, float n) {
  return normalize(sign(p) * pow(max(abs(p), vec2(0.00001)), vec2(n - 1.0)) + vec2(0.000001));
}

float hash1(float n) { return fract(sin(n * 127.1 + 311.7) * 43758.5453); }

// Real glass is not a perfect stroke. Along an edge (u = arc length in pixels) its
// light varies slowly and breaks into short glints where the surface is uneven.
float contourNoise(float u) {
  float i = floor(u);
  float f = fract(u);
  f = f * f * (3.0 - 2.0 * f);
  return mix(hash1(i), hash1(i + 1.0), f);
}
float specks(float u, float d, float size, float seed) {
  float spacing = size * 22.0;
  float cell = floor(u / spacing);
  float on = step(0.7, hash1(cell + seed));
  float center = (cell + 0.2 + 0.6 * hash1(cell + seed + 17.0)) * spacing;
  float offset = (hash1(cell + seed + 31.0) - 0.5) * size * 0.6;
  // Glints are dashes along the edge, several times longer than they are wide.
  float dash = size * (2.5 + 4.0 * hash1(cell + seed + 53.0));
  return on * bell(u - center, dash) * bell(d - offset, size * 0.35);
}
// The same glints as particles held by the liquid: each one bobs across the edge
// on its own period and barely sways along it, so nothing slides sideways.
// Neighboring cells are included so a moving glint is not clipped at its cell.
float driftingSpecks(float u, float d, float size, float seed, float t) {
  float spacing = size * 22.0;
  float cell = floor(u / spacing);
  float glints = 0.0;
  for (int j = -1; j <= 1; j++) {
    float id = cell + float(j);
    float on = step(0.7, hash1(id + seed));
    float rate = 2.5 + 3.0 * hash1(id + seed + 71.0);
    float phase = 6.2832 * hash1(id + seed + 89.0);
    float center = (id + 0.2 + 0.6 * hash1(id + seed + 17.0)) * spacing + sin(t * rate * 0.5 + phase) * spacing * 0.05;
    float offset = (hash1(id + seed + 31.0) - 0.5) * size * 0.6 + sin(t * rate + phase) * size * 1.6;
    float dash = size * (2.5 + 4.0 * hash1(id + seed + 53.0));
    glints += on * bell(u - center, dash) * bell(d - offset, size * 0.35);
  }
  return min(glints, 1.0);
}

// Material-space relief: neighboring glass walls share the slow undulation but
// have different fine thickness variations. It stays attached as the lens grows.
float edgeWarp(float arc, float seed) {
  float broad = contourNoise(arc / (uUnit * 0.037) + seed) - 0.5;
  float fine = contourNoise(arc / (uUnit * 0.008) + seed + 29.0) - 0.5;
  return uUnit * (broad * 0.0017 + fine * 0.0008);
}

// Small flattened air pockets in the glass channel. x is the dark cavity;
// y is its light-catching lip. Three cells avoid popping at cell boundaries.
vec2 glassPores(float arc, float d, float seed) {
  if (abs(d) > uUnit * 0.011) return vec2(0.0);
  float pitch = uUnit * 0.022;
  float cell = floor(arc / pitch);
  vec2 pores = vec2(0.0);
  for (int j = -1; j <= 1; j++) {
    float id = cell + float(j) + seed;
    float visible = step(0.63, hash1(id));
    float center = (cell + float(j) + 0.15 + 0.7 * hash1(id + 17.0)) * pitch;
    float across = (hash1(id + 31.0) - 0.5) * uUnit * 0.009;
    float span = uUnit * (0.0022 + 0.0035 * hash1(id + 53.0));
    float height = max(0.35 / uDpr, uUnit * (0.0007 + 0.0012 * hash1(id + 71.0)));
    vec2 q = vec2((arc - center) / span, (d - across) / height);
    // A slight skew keeps the cavities from forming identical ellipses.
    q.x += q.y * (hash1(id + 89.0) - 0.5) * 0.55;
    float radius = length(q);
    float aa = max(0.18, 0.4 / (uDpr * height));
    float cavity = bell(radius, 0.65);
    float lip = bell(radius - 1.0, aa);
    float glint = 0.25 + 0.75 * max(dot(q / max(radius, 0.001), normalize(vec2(-0.4, 0.8))), 0.0);
    pores += vec2(cavity, lip * glint) * visible;
  }
  return min(pores, vec2(1.0));
}

// Light reflected off the ripples outside the glass is invisible on a pale page.
// There the same ripples bend the page away and read as cool shadows, as in the
// light reference. Coverage is unchanged, so a dark page renders as before.
vec3 exteriorColor(vec3 light, float coverage) {
  // The shadow leans toward the plate's own tone, a little deeper, so it belongs
  // to the glass instead of reading as a gray smudge on the page.
  vec3 shade = mix(vec3(0.40, 0.46, 0.56), uTile * 0.86, uEchoTint);
  return mix(light, shade * coverage, uPageLight);
}

// Per-channel coverage of the last refracted image. Each wavelength band lands
// on the artwork at its own offset, so a dark logo over a light plate blocks red,
// green and blue at slightly different places and its edges split into color.
vec3 refractedCoverage;

// A refracted image behind a glass lens, with a little light focused onto its ink.
vec4 refractedLogo(vec2 p, vec2 normalXY, float lensScale, float glass, float chromaticScale, float surfaceDistance) {
  vec3 normal = normalize(vec3(normalXY, 1.0));
  vec3 color = vec3(0.0);
  vec3 weights = vec3(0.0);
  float alpha = 0.0;
  float minCoverage = 1.0;
  float maxCoverage = 0.0;
  refractedCoverage = vec3(0.0);
  float spread = uDispersion * chromaticScale * mix(0.85, mix(2.2, 1.5, ease(0.28, 0.9, uTime)), ease(0.25, 0.33, uTime));
  vec3 neutralRay = refract(vec3(0.0, 0.0, -1.0), normal, 1.0 / glassIor(0.5, spread));
  vec2 neutralOffset = neutralRay.xy / max(-neutralRay.z, 0.25) * uUnit * uDepth * 0.80 * lensScale;
  for (int i = 0; i < BANDS; i++) {
    float s = float(i) / float(BANDS - 1);
    // Shorter wavelengths bend more. Dispersion is intentionally visible at the bevel.
    // The young sphere splits light only at its rim; the settled bevel splits it strongly.
    float ior = glassIor(s, spread);
    vec3 ray = refract(vec3(0.0, 0.0, -1.0), normal, 1.0 / ior);
    vec2 offset = ray.xy / max(-ray.z, 0.25) * uUnit * uDepth * 0.80 * lensScale;
    // Measured artwork scale over time; see artworkScale in the renderer.
    float artworkScale = uArtScale;
    float magnification = 1.0;
    // The opening focus folds the edge of the image into a partial crescent.
    // It opens into barrel distortion before the sphere flattens into the plate.
    float sphereRadius = uUnit * lensScale * 0.5;
    float sphereFocus = 1.0 - ease(0.225, 0.335, uTime);
    float bubbleQ = min(length(p) / max(sphereRadius, 1.0), 1.0);
    float openingFocus = 1.0 - ease(0.19, 0.265, uTime);
    float focusProfile = mix(0.7 + 0.6 * sq(bubbleQ), 1.0 - 0.9 * sq(bubbleQ), openingFocus);
    vec2 bubbleSample = p * focusProfile + offset * mix(0.35, 0.12, openingFocus);
    bubbleSample += vec2(0.025, 0.10) * uUnit * openingFocus;
    bubbleSample += (offset - neutralOffset) * openingFocus * 1.6;
    vec2 sourcePoint = mix(p + offset, bubbleSample, sphereFocus);
    vec4 ink = imageAt(uLogo, sourcePoint, uLogoBox * artworkScale * magnification);
    // Focus is inside the young dome, leaving clear glass between the enlarged
    // fragment and the rim. The aperture opens as the rest of the logo appears.
    ink *= mix(1.0, 1.0 - ease(0.72, 0.86, bubbleQ), openingFocus);
    // The rim is an optical aperture too. Giving each wavelength its own boundary
    // creates a red/yellow outer edge and cyan/blue inner edge without tinting the ink.
    float edgeShift = (s - 0.5) * uUnit * lensScale * 0.018 * uDispersion * chromaticScale;
    ink *= 1.0 - smoothstep(-0.8 / uDpr, 0.8 / uDpr, surfaceDistance - edgeShift);
    minCoverage = min(minCoverage, ink.a);
    maxCoverage = max(maxCoverage, ink.a);
    vec3 w = spectrum(s);
    color += ink.rgb * w;
    alpha += ink.a * (w.r + w.g + w.b);
    refractedCoverage += ink.a * w;
    weights += w;
  }
  color /= weights;
  refractedCoverage /= weights;
  // A coated glass shoulder has a cooler spectral response at a split image edge.
  // Coverage variance keeps solid areas and original-color artwork free of a tint.
  float coating = ease(-uUnit * lensScale * 0.022, 0.0, surfaceDistance);
  color.g *= 1.0 - 0.65 * coating * (maxCoverage - minCoverage);
  // The young curved face catches a violet interference fringe at internal ink
  // edges. Its outer lip stays cyan; opaque artwork keeps its original color.
  float youngFilm = (maxCoverage - minCoverage) * (1.0 - ease(0.19, 0.30, uTime));
  youngFilm *= 1.0 - ease(-uUnit * lensScale * 0.08, -uUnit * lensScale * 0.025, surfaceDistance);
  color.r += color.b * youngFilm * 0.80;
  color.b += color.r * youngFilm * 0.60;
  color.g *= 1.0 - youngFilm * 0.55;
  alpha /= weights.r + weights.g + weights.b;
  // This lift belongs to the image's edges, not a painted rainbow on the lens.
  float diffuse = max(dot(normal, normalize(vec3(-0.4, 0.6, 1.0))), 0.0);
  vec3 earlyWhite = mix(vec3(0.90, 0.93, 0.95), vec3(0.84, 0.86, 0.89), ease(0.21, 0.40, uTime));
  vec3 whiteBalance = mix(earlyWhite, vec3(0.87, 0.88, 0.885), ease(0.75, 1.22, uTime));
  color *= whiteBalance * ((0.90 + 0.10 * diffuse + glass * uCaustics * 0.04) * ((0.975 + 0.025 * sin(p.y / uUnit * PI)) * (1.0 + 0.09 * ease(0.75, 1.22, uTime) + 0.03 * (1.0 - ease(0.2, 0.5, uTime)))));
  return vec4(color, alpha);
}

vec4 iconLens(vec2 p) {
  float t = uTime;
  float settle = ease(0.0, 1.0, uSettle);
  float enter = ease(0.025, 0.16, t);
  vec4 source = imageAt(uLogo, p, uLogoBox * uArtScale);
  if (t > 1.58) return source * settle;
  if (enter < 0.001) return vec4(0.0);
  float shape = 2.0 + 3.0 * ease(0.29, 0.36, t);
  // The sphere appears quickly, then the glass continues expanding after the
  // corners have squared off. Completing both motions at once feels abrupt.
  float expand = enter * (0.64 + 0.41 * (1.0 - exp(-max(t - 0.16, 0.0) * 5.8)));
  float collapse = 1.0 - ease(1.33, 1.52, t);
  float lensScale = max(0.001, mix(expand * mix(0.48, 1.0, collapse), 1.0, settle));
  float halfSize = uUnit * 0.5 * lensScale;
  float radius = superRadius(p / halfSize, shape);
  float sd = (radius - 1.0) * halfSize;
  float aa = max(fwidth(sd), 0.65);
  float mask = (1.0 - smoothstep(-aa, aa, sd));
  float glass = (1.0 - ease(1.05, 1.4, t)) * collapse * (1.0 - settle);
  float shown = ease(0.12, 0.165, t) * (1.0 - ease(1.39, 1.53, t));
  // Nothing is drawn beyond the thin echo just outside the rim.
  if (sd > uUnit * 0.10) return vec4(0.0);
  vec2 outward = superNormal(p / halfSize, shape);
  // A flat center rolls into a thick, curved shoulder. The normal continuously bends
  // source rays into the plate and folds them at its rim, whatever the source image.
  vec2 radial = normalize(p + vec2(0.001));
  float diagonal = max(0.0, 2.0 * radial.x * radial.y);
  float shoulderStart = 0.6 + 0.18 * ease(0.66, 1.15, t) * (1.0 - diagonal) + 0.16 * ease(1.0, 1.22, t) * diagonal;
  float shoulder = ease(shoulderStart, 1.0, radius);
  float slope = (0.04 * radius + (0.85 + 0.2 * (1.0 - ease(0.28, 0.75, t))) * shoulder * shoulder) * glass * uDropStrength;
  // The early sphere is rounder and more strongly magnifying than the settled tile.
  slope += (1.0 - ease(0.18, 0.42, t)) * radius * 0.32 * uDropStrength;
  vec2 opticalDirection = normalize(mix(outward, normalize(p + vec2(0.001)), 0.95));
  // A mild astigmatic shoulder carries the image into opposite corners.
  float astigmatism = 0.8 + 0.4 * radial.x * radial.y;
  vec2 n = opticalDirection * slope * astigmatism * (1.0 - settle);
  vec4 ink = refractedLogo(p, n, lensScale, glass, 1.0, sd);
  float illumination = 0.5 + 0.5 * dot(outward, normalize(vec2(-0.5, 0.9)));
  vec3 inkCoverage = refractedCoverage;
  // A dark plate deepens toward its rim; a pale frosted plate stays nearly even.
  float plateLight = ease(0.3, 0.8, dot(uTile, vec3(0.299, 0.587, 0.114)));
  vec3 body = uTile * (mix(0.55, 0.96, plateLight) + mix(0.45, 0.04, plateLight) * (1.0 - min(radius, 1.0)));
  body += vec3(0.004, 0.007, 0.01) * bell(radius - 0.75, 0.5);
  vec3 color = ink.rgb + body * (1.0 - inkCoverage) * glass * uTileEnabled;
  // On a pale page the plate's coverage follows the glass exactly, so its color
  // keeps the same hue while it melts into the page instead of dipping and
  // flaring. A dark page keeps its original fade.
  float plateFade = mix((1.0 - ease(1.08, 1.36, t)) * (1.0 - settle), glass, uPageLight);
  float alpha = max(ink.a, plateFade * uTileEnabled);
  // A broad studio light is reflected by the curved front face of the sphere.
  // It fades as the face flattens, revealing the dark glass beneath the artwork.
  vec2 spherePoint = p / halfSize;
  vec3 sphereNormal = normalize(vec3(spherePoint, sqrt(max(0.001, 1.0 - dot(spherePoint, spherePoint)))));
  vec3 sphereRay = reflect(vec3(0.0, 0.0, -1.0), sphereNormal);
  float lightTravel = mix(-0.12, 0.20, ease(0.13, 0.30, t));
  float softbox = bell(sphereRay.x - lightTravel, 1.05) * bell(sphereRay.y - 0.56, 0.52);
  float sphericalLight = softbox * (1.0 - ease(0.245, 0.36, t)) * glass * uHighlights * 0.70;
  color += vec3(0.50, 0.61, 0.72) * sphericalLight * (1.0 - ink.a * 0.85);
  alpha = max(alpha, sphericalLight);

  // Thin nested surface reflections, with asymmetric key light and a dim cool fill.
  // Material coordinates stay fixed during expansion and deterministic seeking.
  float arc = atan(p.y, p.x) * uUnit * 0.5;
  float grainScale = uUnit * 0.03;
  float developed = ease(0.23, 0.48, t);
  float cornerExposure = ease(0.12, 0.8, -2.0 * radial.x * radial.y);
  float reliefScale = lensScale * developed * (0.2 + 0.8 * cornerExposure);
  float sharedWarp = edgeWarp(arc, 0.0) * reliefScale;
  float rimSd = sd + sharedWarp;
  float innerSd = sd + sharedWarp * 0.7 + edgeWarp(arc, 41.0) * reliefScale * 0.4;
  float inner2Sd = sd + sharedWarp * 0.45 + edgeWarp(arc, 83.0) * reliefScale * 0.6;
  float thickness = 0.75 + 0.5 * contourNoise(arc / (uUnit * 0.013) + 13.0);
  // The bright rim line is a liquid edge, not an etched one. Its segments shimmer
  // in place and it bobs slightly across the edge as standing waves, so nothing
  // slides along it; its glints move as separate particles.
  float around = arc / (uUnit * 0.5);
  float rimBob = uUnit * 0.0025 * developed * (0.6 * sin(7.0 * around + 0.4) * sin(t * 6.3 + 1.0) + 0.4 * sin(3.0 * around + 2.0) * sin(t * 4.1));
  float rimLineSd = rimSd + rimBob;
  float shimmer = mix(contourNoise(arc / grainScale), contourNoise(arc / grainScale + 211.0), 0.5 + 0.5 * sin(t * 5.0 + 6.2832 * contourNoise(arc / (grainScale * 3.0) + 7.0)));
  float rim = bell(rimLineSd + uUnit * 0.002, uUnit * 0.0018 * thickness + aa * 0.3) * (0.6 + 0.8 * shimmer);
  // The nested lines nearer the center clear first; the outer rim lingers.
  float centerFade = 1.0 - ease(0.62, 0.92, t);
  float inner = centerFade * bell(innerSd + uUnit * 0.012, uUnit * 0.0025 / thickness + aa * 0.2) * (0.55 + 0.9 * contourNoise(arc / grainScale + 41.0));
  float inner2 = centerFade * bell(inner2Sd + uUnit * 0.022, uUnit * 0.0018 * thickness + aa * 0.1) * (0.5 + contourNoise(arc / grainScale + 83.0));
  float key = pow(illumination, 5.0);
  float rimVisibility = 1.0 - 0.55 * ease(0.75, 1.22, t);
  float lowerRight = pow(0.5 + 0.5 * dot(outward, normalize(vec2(0.8, -0.6))), 5.0);
  lowerRight *= ease(-0.25, -0.05, p.x / uUnit) * (1.0 - ease(-0.22, -0.02, p.y / uUnit));
  // Two separated walls, not two strokes at the same edge. The back wall is
  // inset by 7% of a tile edge, leaving a curved transmission channel between them.
  vec2 insetPoint = p - vec2(0.002, -0.002) * uUnit * lensScale;
  float wallGap = (0.055 - 0.023 * ease(0.18, 0.34, t)) + 0.050 * ease(0.14, 0.50, t) * (1.0 - 0.5 * ease(0.80, 1.22, t));
  float insetHalf = halfSize - wallGap * uUnit * lensScale;
  // The back face rounds off slightly later, giving the sphere and tile two visible
  // moving boundaries rather than scaling a second outline with the front face.
  float insetShape = max(2.0, 2.0 + (shape - 2.0) * ease(0.20, 0.55, t) - 0.45);
  float insetRadius = superRadius(insetPoint / insetHalf, insetShape);
  float insetSd = (insetRadius - 1.0) * insetHalf + sharedWarp * 0.4 + edgeWarp(arc, 151.0) * reliefScale * 0.7;
  float channel = ease(-uUnit * 0.008, uUnit * 0.025, insetSd) * mask;
  float echoMask = channel * lowerRight * glass * (1.0 - settle);
  vec3 backFace = vec3(0.0);
  float logoLight = 0.0;
  if (echoMask * uRelief > 0.002) {
    vec2 backNormal = normalize(mix(superNormal(insetPoint / insetHalf, insetShape), radial, 0.6));
    float backSlope = ease(0.90, 1.10, insetRadius) * 1.55 * glass * uDropStrength;
    // Sample a separate transmitted image across the whole bevel channel. Its
    // changing normal pulls a second, chromatically split copy of the logo into it.
    // A thick rim magnifies whatever lies closest behind it. Walk inward from the
    // wall until the ray meets ink and refract from there, so every logo lights
    // this corner from its own nearest shape; a logo with ink at the corner (like
    // X) is found on the first step and keeps its direct image.
    // The search starts where the wall already sends the ray, not at the wall.
    vec2 inward = -normalize(insetPoint + vec2(0.001));
    vec3 backRay = refract(vec3(0.0, 0.0, -1.0), normalize(vec3(backNormal * backSlope, 1.0)), 1.0 / 1.38);
    vec2 landing = insetPoint + backRay.xy / max(-backRay.z, 0.25) * uUnit * uDepth * 0.80 * lensScale;
    float reach = 0.0;
    for (int i = 0; i < 20; i++) {
      reach = float(i) * uUnit * lensScale * 0.03;
      if (imageAt(uLogo, landing + inward * reach, uLogoBox * uArtScale).a > 0.2) break;
    }
    vec4 backImage = refractedLogo(insetPoint + inward * reach, backNormal * backSlope, lensScale, glass, 1.6, sd);
    backFace = backImage.rgb * vec3(0.03, 0.65, 1.0) * echoMask * 0.48 * uRelief * (1.0 - 0.70 * ease(0.75, 1.12, t));
    // The lower-right light is this same refracted image, not a fixed lamp: it
    // only lights where the back wall bends logo ink into the bevel, and takes
    // that ink's shape as the logo or the refraction changes.
    logoLight = ease(0.05, 0.6, backImage.a);
  }
  lowerRight *= logoLight;
  float wallRim = centerFade * bell(insetSd, uUnit * 0.0028 + aa * 0.25);
  float wallShadow = centerFade * bell(insetSd + uUnit * 0.008, uUnit * 0.005);
  vec2 pores = vec2(0.0);
  if (developed * cornerExposure > 0.001) {
    pores = glassPores(arc, (rimSd + uUnit * 0.003) / lensScale, 313.0);
    pores += glassPores(arc, insetSd / lensScale, 617.0) * 0.6 * centerFade;
    pores += glassPores(arc, (inner2Sd + uUnit * 0.027) / lensScale, 919.0) * 0.8 * centerFade;
    pores *= developed * cornerExposure;
  }
  float angle = atan(p.y, p.x);
  float upperSliver = 0.12 + 1.15 * bell(angle - 2.18, 0.32);
  float lowerSliver = 0.12 + 1.10 * bell(angle + 0.85, 0.30);
  // The inner wall holds a brighter line around the upper-left and lower-right
  // corners, whatever the key light does. Each arc runs farther along the top or
  // bottom edge than down the side: its window is wider toward the horizontal.
  float tlOffset = angle - 0.75 * PI;
  float brOffset = angle + 0.25 * PI;
  float tlReach = tlOffset < 0.0 ? 0.65 : 0.42;
  float brReach = brOffset < 0.0 ? 0.65 : 0.42;
  float wallCorner = max(
    1.0 - ease(0.6 * tlReach, tlReach, abs(tlOffset)),
    1.0 - ease(0.6 * brReach, brReach, abs(brOffset))
  );
  vec3 insetLight = vec3(0.60, 0.78, 0.91) * wallRim * (key * key * 0.8 * upperSliver + lowerRight * lowerRight * 0.75 * lowerSliver + 0.005 + 0.35 * wallCorner * uInnerWallFocus);
  // The caustic follows the curved channel: a white-cyan core with blue lips, streaked
  // by the glass it passes through.
  // Filaments run parallel to the edge; their brightness drifts slowly along it.
  float drift = 0.7 + 0.6 * contourNoise(arc / (uUnit * 0.09) + 7.0);
  float filaments = (bell(innerSd + uUnit * 0.021, uUnit * 0.0035 * thickness) * 0.9 + bell(inner2Sd + uUnit * 0.028, uUnit * 0.004 / thickness) * 0.7) * centerFade + bell(rimSd + uUnit * 0.035, uUnit * 0.003 * thickness) * 0.5;
  vec3 lowerRelief = (
    vec3(0.03, 0.32, 1.0) * bell(sd + uUnit * 0.038, uUnit * 0.022 + aa * 0.2) * 0.55 +
    vec3(0.22, 0.62, 1.0) * bell(sd + uUnit * 0.027, uUnit * 0.012 + aa * 0.1) * 0.7 +
    vec3(0.75, 0.97, 1.0) * filaments * 1.35
  ) * drift * lowerRight * glass * uHighlights * uRelief * (1.0 - 0.85 * ease(0.6, 1.0, t)) * (1.0 - settle);
  lowerRelief *= 1.0 - pores.x * 0.22;
  lowerRelief += vec3(0.45, 0.85, 1.0) * pores.y * 0.10 * lowerRight * glass * uHighlights * uRelief * (1.0 - settle);
  // With focus at 0 the inner wall is drawn whole. Raising it keeps the wall on a
  // pale plate to its strongly lit segments and its upper-left and lower-right
  // arcs, since there its weak light clips to white and its shadow would
  // otherwise outline the full contour.
  float wallLit = clamp(key * key * 0.8 * upperSliver + lowerRight * lowerRight * 0.75 * lowerSliver, 0.0, 1.0);
  float wallGate = mix(1.0, max(ease(0.2, 0.7, wallLit), wallCorner), uPageLight * uInnerWallFocus);
  color *= 1.0 - wallShadow * wallGate * uRelief * 0.12 * (1.0 - ink.a);
  color += backFace + lowerRelief + insetLight * wallGate * glass * uHighlights * uRelief * (1.0 - ink.a) * mix(rimVisibility, 0.9, key);
  alpha = max(alpha, max(lowerRelief.r, max(lowerRelief.g, lowerRelief.b)));
  float rimLight = rim * (0.07 + key * 0.55) + inner * (0.025 + key * 0.16) + inner2 * 0.025;
  // Micro-bubbles along the lit edges, strongest where the key and the lower fill land.
  float speckSize = max(uUnit * 0.0042, 0.8 / uDpr);
  float bubbles = driftingSpecks(arc, rimLineSd + uUnit * 0.002, speckSize, 0.0, t) * 0.9;
  bubbles += specks(arc, innerSd + uUnit * 0.012, speckSize * 0.8, 97.0) * 0.6 * centerFade;
  bubbles += specks(arc, insetSd, speckSize * 0.9, 191.0) * 0.5 * centerFade;
  rimLight += bubbles * (0.04 + key * 0.5 + lowerRight * 0.45);
  rimLight = rimLight * (1.0 - pores.x * 0.35) + pores.y * (key * 0.16 + lowerRight * 0.12);
  vec3 spectralRim = vec3(0.0);
  vec3 spectralWeights = vec3(0.0);
  for (int i = 0; i < BANDS; i++) {
    float s = float(i) / float(BANDS - 1);
    vec3 w = spectrum(s);
    spectralRim += w * bell(rimSd + (s - 0.5) * uUnit * 0.011 * uDispersion + uUnit * 0.003, uUnit * 0.002 * thickness);
    spectralWeights += w;
  }
  spectralRim /= spectralWeights;
  vec3 reflection = (vec3(0.6, 0.76, 0.9) * rimLight * 1.15 + spectralRim * (0.02 + ink.a * 0.32)) * uHighlights * glass * mix(rimVisibility, 1.2, key);
  float sphericalRim = (
    bell(sd + uUnit * lensScale * 0.008, uUnit * lensScale * 0.009) * 0.60 +
    bell(insetSd, uUnit * lensScale * 0.008) * 0.40
  ) * (0.25 + 0.75 * abs(outward.y)) * (1.0 - ease(0.235, 0.34, t));
  reflection += vec3(0.65, 0.80, 0.90) * sphericalRim * 1.4 * uHighlights * glass;
  float cyanKey = pow(max(0.0, -outward.x), 8.0) * (1.0 - ease(0.235, 0.34, t));
  float cyanLip = bell(sd + uUnit * lensScale * 0.020, uUnit * lensScale * 0.009);
  cyanLip += bell(insetSd, uUnit * lensScale * 0.005) * 0.35;
  reflection += vec3(0.015, 0.68, 1.0) * cyanLip * cyanKey * glass * uHighlights * 0.85;
  // The young drop is full of scattered light: a milky glow behind the artwork.
  float youth = 1.0 - ease(0.25, 0.37, t);
  reflection += vec3(0.78, 0.84, 0.9) * youth * 0.07 * (0.5 + 0.5 * radius) * (1.0 - ink.a) * glass;
  vec3 film = mix(vec3(0.32, 0.0, 0.20), vec3(0.32, 0.08, 0.02), ease(0.75, 1.12, t)) * bell(sd + uUnit * 0.001, uUnit * 0.002) * ink.a * glass * uHighlights;
  color += reflection + film;
  alpha = max(alpha, max(reflection.r, max(reflection.g, reflection.b)));
  vec4 result = vec4(color * mask, alpha * mask);

  // Reflections outside the body are faint glass echoes, not solid colored outlines.
  float outer = bell(rimSd - uUnit * 0.012, uUnit * 0.0028 * thickness) * (0.04 + key * 0.2) * (0.5 + contourNoise(arc / grainScale + 131.0));
  outer += specks(arc, rimSd - uUnit * 0.012, speckSize, 277.0) * (0.03 + key * 0.3 + lowerRight * 0.25);
  // A single wave leaves the rim as the plate forms, stays close to it and fades.
  float waveAge = ease(0.36, 1.1, t);
  float wave = bell(sd - uUnit * (0.014 + 0.03 * waveAge), uUnit * 0.004 + aa * 0.3) * 0.05 * ease(0.34, 0.42, t) * (1.0 - waveAge);
  // The echo is lit through the plate, so it can carry the plate's hue and, on a
  // dark page, stay quieter than the rim it echoes.
  vec3 echoTint = mix(vec3(0.43, 0.62, 0.79), uTile + (1.0 - uTile) * 0.4, 0.5 * uEchoTint);
  float echoLevel = mix(1.0, mix(0.6, 1.0, uPageLight), uEchoTint);
  // The echo line runs around all four sides. The wave stays faint on the left
  // and right, where a full ring would read as streaks beside the glass.
  float waveSides = mix(1.0, 0.10, ease(0.25, 0.80, abs(outward.x)));
  vec3 ghost = (echoTint + ink.rgb * 0.6) * (outer + wave * waveSides) * glass * uHighlights * rimVisibility * echoLevel;
  float exterior = max(ghost.r, max(ghost.g, ghost.b)) * 1.8;
  result.rgb += exteriorColor(ghost * 1.8, exterior);
  result.a = max(result.a, exterior);
  // Resolve directly to the source, retaining its full size after the glass fades.
  return mix(result * shown, source, settle);
}

// The second drop is a radial lens with spherical aberration. Its core magnifies the
// wordmark (inverting it while the drop is tall), so between center and edge the image
// runs through focus and floods the drop; across its rim a thin ring of the image is
// stretched outward, and ripples crossing the rim repeat that ring in bands.
vec4 wordmarkLens(vec2 p) {
  float t = uTime;
  if (uWordmarkEnabled < 0.5) return vec4(0.0);
  if (t < 1.46) return vec4(0.0);
  if (t >= 3.3) return imageAt(uText, p, uTextBox);
  float radius = max(uDrop.x, 1.0);
  float r = length(p);
  if (r > radius + uUnit * 0.6) return vec4(0.0);
  vec2 outward = p / max(r, 0.001);
  float q = r / radius;
  float aa = 1.0 / uDpr;
  float edge = radius - r;
  float mask = ease(-aa, aa, edge);
  float young = 1.0 - ease(1.72, 2.02, t);

  float core = min(uDrop.y, radius);
  float coreQ = r / max(core, 1.0);
  float edgeLanding = core / max(uDropLens.x, 0.01);
  float center = uDrop.w;
  float landing = r < core
    ? edgeLanding * coreQ * (center + (1.0 - center) * pow(coreQ, uDropLens.y))
    : edgeLanding + (r - core) * uDrop.z;
  float rimZone = ease(core * 0.9, core, r);
  float k = 2.0 * PI / max(uDropLens.w, 1.0);
  landing += uDropLens.z * sin(k * r - uDropWave.x) * ease(0.0, uDropLens.w, r) * mix(uDropWave.y, 1.0, rimZone);
  vec2 bend = outward * (landing - r);
  float spread = uDropWave.z * uDispersion * (0.15 + 0.85 * rimZone);

  vec3 color = vec3(0.0);
  vec3 weights = vec3(0.0);
  float alpha = 0.0;
  float opacity = ease(1.46, 1.49, t);
  for (int i = 0; i < BANDS; i++) {
    float s = float(i) / float(BANDS - 1);
    vec2 source = p + bend * (1.0 + spread * (s - 0.5));
    vec4 ink = imageAt(uText, source, uTextBox);
    vec3 w = spectrum(s);
    color += ink.rgb * w;
    alpha += ink.a * (w.r + w.g + w.b);
    weights += w;
  }
  color /= weights;
  alpha /= weights.r + weights.g + weights.b;
  color *= 1.0 + uCaustics * bell(edge, uUnit * 0.06) * 0.15;
  color *= mask;
  alpha *= mask;
  // A fresh drop is full of scattered light: overexposed ink, a milky body and a cool
  // spill around it, all fading as it flattens.
  float fresh = 1.0 - ease(1.62, 1.95, t);
  color = min(color * (1.0 + 0.6 * fresh), vec3(1.0));
  float milk = mask * fresh * 0.30 * (0.6 + 0.4 * q) * uCaustics;
  color += vec3(0.75, 0.82, 0.9) * milk * (1.0 - alpha);
  float spill = exp(-max(r - radius, 0.0) / (uUnit * 0.17)) * (1.0 - mask) * fresh * 0.12;
  // As it spreads, the drop keeps a faint blue haze that dies with the waves.
  spill += exp(-max(r - radius, 0.0) / (uUnit * 0.4)) * (1.0 - fresh) * 0.035 * exp(-max(t - 1.95, 0.0) / 0.45) * (1.0 - ease(2.8, 3.1, t));
  color += vec3(0.32, 0.6, 1.0) * spill;
  alpha = max(alpha, max(milk, spill));
  vec3 sphereNormal = normalize(vec3(p / radius, sqrt(max(0.005, 1.0 - q * q))));
  vec3 reflected = reflect(vec3(0.0, 0.0, -1.0), sphereNormal);
  float softbox = bell(reflected.x + 0.3, 0.2) * bell(reflected.y - 0.55, 0.15);
  float smallLight = bell(reflected.x - 0.25, 0.14) * bell(reflected.y - 0.65, 0.08);
  float broadLight = bell(reflected.x + 0.35, 0.65) * bell(reflected.y - 0.6, 0.45);
  float surface = (softbox * 0.8 + smallLight * 0.6 + broadLight * 0.22) * young * uHighlights * mask;
  color += vec3(0.85, 0.95, 1.0) * surface;
  alpha = max(alpha, surface);

  float key = pow(0.5 + 0.5 * dot(outward, normalize(vec2(-0.6, 0.8))), 7.0);
  float rings = 0.0;
  for (int i = 0; i < 4; i++) {
    float j = float(i);
    float ringRadius = radius + (j - 1.0) * uUnit * 0.022 * (1.0 + 0.55 * ease(1.8, 3.1, t));
    rings += bell(r - ringRadius, uUnit * (0.003 + j * 0.001)) * (0.11 / (1.0 + j));
  }
  float age = max(0.0, t - 1.46);
  float fade = exp(-age / max(uDecay, 0.1)) * (1.0 - ease(2.65, 3.3, t));
  // Only the drop's own nested rims are lit; no broad glow or crest travels out
  // beyond it.
  float sideLight = pow(abs(outward.x), 10.0) * mix(1.0, 0.72, step(0.0, p.x));
  vec3 reflection = vec3(0.4, 0.62, 0.79) * rings * (0.3 + key * 2.0 + sideLight * 1.8) * fade * uHighlights;
  color += reflection;
  alpha = max(alpha, max(reflection.r, max(reflection.g, reflection.b)));
  return vec4(color, alpha) * opacity;
}

void main() {
  vec2 p = (gl_FragCoord.xy - uResolution * 0.5) / uDpr;
  vec4 icon = iconLens(p);
  vec4 wordmark = wordmarkLens(p);
  vec4 result = wordmark + icon * (1.0 - wordmark.a);
  // RGB and alpha use the same coverage; preserve saturated spectral fringes when
  // compositing onto transparent or colored backgrounds.
  result.a = clamp(max(result.a, max(result.r, max(result.g, result.b))), 0.0, 1.0);
  float dither = (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0;
  outColor = vec4(clamp(result.rgb + dither * result.a, vec3(0.0), vec3(result.a)), result.a);
}
`,SS=`#version 300 es
precision highp float;
uniform sampler2D uScene;
uniform vec2 uResolution;
uniform float uDpr;
uniform float uUnit;
uniform float uSettle;
uniform float uBloom;
uniform float uTime;
uniform float uFinish;
uniform float uPageLight;
out vec4 outColor;

// Filter premultiplied color and coverage together. The footprint is in CSS
// pixels, so the glass has the same optical softness on normal and retina screens.
vec4 softenedWaves(vec2 uv, float lod) {
  vec2 d = vec2(uDpr * 0.90) / uResolution;
  vec4 blurred = textureLod(uScene, uv, lod) * 0.25;
  blurred += textureLod(uScene, uv + vec2(d.x, 0.0), lod) * 0.125;
  blurred += textureLod(uScene, uv - vec2(d.x, 0.0), lod) * 0.125;
  blurred += textureLod(uScene, uv + vec2(0.0, d.y), lod) * 0.125;
  blurred += textureLod(uScene, uv - vec2(0.0, d.y), lod) * 0.125;
  blurred += textureLod(uScene, uv + d, lod) * 0.0625;
  blurred += textureLod(uScene, uv - d, lod) * 0.0625;
  blurred += textureLod(uScene, uv + vec2(d.x, -d.y), lod) * 0.0625;
  blurred += textureLod(uScene, uv + vec2(-d.x, d.y), lod) * 0.0625;
  return blurred;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uResolution;
  vec4 base = textureLod(uScene, uv, 0.0);
  float offset = log2(max(uDpr, 0.5));
  // Only the exterior liquid is softened. The artwork and its final resting
  // silhouette retain their native sharpness and original coverage.
  float wavePhase = smoothstep(0.29, 0.41, uTime) * (1.0 - smoothstep(1.25, 1.50, uTime));
  float waveMask = 0.0;
  if (wavePhase > 0.001) {
    float enter = smoothstep(0.025, 0.16, uTime);
    float expand = enter * (0.64 + 0.41 * (1.0 - exp(-max(uTime - 0.16, 0.0) * 5.8)));
    float collapse = 1.0 - smoothstep(1.33, 1.52, uTime);
    float lensScale = mix(expand * mix(0.48, 1.0, collapse), 1.0, smoothstep(0.0, 1.0, uSettle));
    float halfSize = max(0.001, uUnit * lensScale * 0.5);
    float shape = 2.0 + 3.0 * smoothstep(0.29, 0.36, uTime);
    vec2 p = abs((gl_FragCoord.xy - uResolution * 0.5) / uDpr) / halfSize;
    float radius = pow(pow(p.x, shape) + pow(p.y, shape), 1.0 / shape);
    float distance = (radius - 1.0) * halfSize;
    waveMask = smoothstep(0.0, max(0.75, uUnit * 0.004), distance) * wavePhase;
    if (waveMask > 0.001) {
      base = mix(base, softenedWaves(uv, max(0.0, offset + 0.15)), waveMask * 0.94);
    }
  }
  vec3 diffused = textureLod(uScene, uv, offset + 2.5).rgb * 0.50;
  diffused += textureLod(uScene, uv, offset + 4.1).rgb * 0.32;
  diffused += textureLod(uScene, uv, offset + 5.4).rgb * 0.18;
  float light = max(base.r, max(base.g, base.b));
  // Bright ink retains its calibrated color; light diffuses into its surroundings.
  float effect = 1.0 - smoothstep(0.0, 1.0, uFinish);
  // Bloom is light spilling onto a dark page. A pale page already holds that
  // light, and adding it where the plate thins out reads as a flash.
  vec3 glow = diffused * uBloom * 0.20 * (1.0 - min(1.0, light * 1.2)) * effect * (1.0 - uPageLight);
  float alpha = clamp(max(base.a, max(glow.r, max(glow.g, glow.b))), 0.0, 1.0);
  float grain = fract(sin(dot(gl_FragCoord.xy + floor(uTime * 24.0), vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
  vec3 color = base.rgb + glow + grain * 0.009 * base.a * clamp(light * 3.0 + 0.05, 0.05, 1.0) * effect * (1.0 - waveMask * 0.85);
  outColor = vec4(clamp(color, vec3(0.0), vec3(alpha)), alpha);
}
`;var MS=`data:image/svg+xml;utf8,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 104"><path fill="#fff" d="M35 24c0-2.6 1.7-4.8 4.2-5.5L79.6 7.6C82.6 6.8 85 9 85 12.1V64c0 8.9-7.3 17-16.5 19.2C59.3 85.4 52 81 52 73.2c0-9 7.5-16.9 16.7-19.1 3.3-.8 6.3-.9 8.3-.2V28.8L43 38.1V77c0 8.9-7.3 17-16.5 19.2C17.3 98.4 10 94 10 86.2c0-9 7.5-16.9 16.7-19.1 3.3-.8 6.3-.9 8.3-.2V24Z"/></svg>')}`,AS=`data:image/svg+xml;utf8,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#fff"><path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"/></svg>')}`,hu={logo:MS,mark:AS,text:"music",ending:"logo",logoSize:256,logoScale:.72,finalLogoScale:1,tile:!0,fontSize:64,fontFamily:'system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif',fontWeight:850,fontStretch:"expanded",letterSpacing:-.01,markGap:.12,theme:"dark",logoColor:"#ffffff",logoRelief:1,textColor:"#e2e6ee",tileColor:"#060c18",background:"#000000",depth:1.2,dispersion:1,relief:1,caustics:1,highlights:1,bloom:.55,dropSize:.32,dropStrength:1,echoTint:.5,innerWallFocus:0,decay:1.4,speed:1,loop:!1,loopDelay:1.6,paused:!1,maxDpr:2},_S=MS,RS=AS,Cl=3.3,du=1.8;function fo(e,t){if(t<=e[0][0])return e[0][1];let n=e[e.length-1];if(t>=n[0])return n[1];let a=0;for(;t>e[a+1][0];)a++;let[i,r]=e[a],[o,l]=e[a+1],[s,c]=e[a-1]??[i-(o-i),r],[u,d]=e[a+2]??[o+(o-i),l],f=o-i,h=(l-c)/(o-s)*f,g=(d-r)/(u-i)*f,p=(t-i)/f,y=p*p,m=y*p;return(2*m-3*y+1)*r+(m-2*y+p)*h+(-2*m+3*y)*l+(m-y)*g}var wS=[[.12,1.4],[.33,1.45],[.46,1.44],[.63,1.33],[.79,1.24],[.96,1.2],[1.13,1.11],[1.25,1],[1.335,.865],[1.376,.81],[1.418,.735],[1.46,.41]],zA=[[1.46,.32],[1.55,.36],[1.67,.49],[1.75,.52],[1.84,.56],[1.92,.68],[2,.88],[2.15,.95],[2.4,1.06],[2.95,1.3]],OA=[[1.46,1.5],[1.84,1.5],[1.92,.55],[2,.6],[2.09,.68],[2.17,.78],[2.3,.85],[2.5,.9],[2.75,.93],[2.95,.97],[3.02,1.03]],FA=[[1.46,.3],[1.84,.3],[2,.25],[2.1,.2],[2.2,.2],[2.4,.25],[2.7,.3],[2.85,.45],[2.95,.8],[3.02,1]],BA=[[1.46,-.6],[1.6,-.5],[1.75,-.3],[1.8,.4],[1.84,1]],PA=[[1.46,1.5],[1.6,1.5],[1.75,2.2],[1.84,1.4],[1.92,1.2],[2,1.05],[2.1,1]],Pi=(e,t,n)=>{let a=Math.min(1,Math.max(0,(n-e)/(t-e)));return a*a*(3-2*a)},Gf={dark:{logoColor:"#ffffff",textColor:"#e2e6ee",tileColor:"#060c18",background:"#000000"},light:{logoColor:"#09111b",textColor:"#09111b",tileColor:"#e4e6ea",background:"#e2e2e5"}};function CS(e){let t=(a,i,r,o)=>Number.isFinite(a)?Math.min(o,Math.max(r,a)):i,n=hu;return{...e,ending:e.ending==="wordmark"?"wordmark":"logo",theme:e.theme==="light"?"light":"dark",logoSize:t(e.logoSize,n.logoSize,24,1024),logoScale:t(e.logoScale,n.logoScale,.1,1),finalLogoScale:t(e.finalLogoScale,n.finalLogoScale,.1,1),fontSize:t(e.fontSize,n.fontSize,8,400),fontWeight:t(e.fontWeight,n.fontWeight,100,1e3),letterSpacing:t(e.letterSpacing,n.letterSpacing,-.3,1),markGap:t(e.markGap,n.markGap,0,2),depth:t(e.depth,n.depth,0,6),dispersion:t(e.dispersion,n.dispersion,0,4),relief:t(e.relief,n.relief,0,3),caustics:t(e.caustics,n.caustics,0,4),highlights:t(e.highlights,n.highlights,0,4),bloom:t(e.bloom,n.bloom,0,2),dropSize:t(e.dropSize,n.dropSize,.05,1.5),dropStrength:t(e.dropStrength,n.dropStrength,0,4),echoTint:t(e.echoTint,n.echoTint,0,1),logoRelief:t(e.logoRelief,n.logoRelief,0,1),innerWallFocus:t(e.innerWallFocus,n.innerWallFocus,0,1),decay:t(e.decay,n.decay,.1,10),speed:t(e.speed,n.speed,.1,4),loopDelay:t(e.loopDelay,n.loopDelay,0,30),maxDpr:t(e.maxDpr,n.maxDpr,.5,4)}}function TS(e){return new Promise(t=>{if(!e)return t(null);let n=new Image;n.crossOrigin="anonymous",n.decoding="async",n.onload=()=>t(n),n.onerror=()=>t(null),n.src=e})}var hp=e=>2**Math.ceil(Math.log2(Math.max(2,e)));function LS(e,t,n,a,i,r,o){if(o==="original"){e.drawImage(t,n,a,i,r);return}let l=document.createElement("canvas");l.width=Math.max(1,Math.ceil(i)),l.height=Math.max(1,Math.ceil(r));let s=l.getContext("2d");s.drawImage(t,0,0,l.width,l.height),s.globalCompositeOperation="source-in",s.fillStyle=o,s.fillRect(0,0,l.width,l.height),e.drawImage(l,n,a,i,r)}function DS(e){let t=e.naturalWidth||e.width||1,n=e.naturalHeight||e.height||1;return{width:t,height:n}}function kS(e,t,n){if(n<=0)return;let a=e.getContext("2d"),{width:i,height:r}=e,o=a.getImageData(0,0,i,r),l=o.data,s=new Float32Array(i*r);for(let u=0;u<s.length;u++)s[u]=l[u*4+3]>127?1e6:0;let c=Math.SQRT2;for(let u=1;u<r-1;u++)for(let d=1;d<i-1;d++){let f=u*i+d;s[f]=Math.min(s[f],s[f-1]+1,s[f-i]+1,s[f-i-1]+c,s[f-i+1]+c)}for(let u=r-2;u>0;u--)for(let d=i-2;d>0;d--){let f=u*i+d;s[f]=Math.min(s[f],s[f+1]+1,s[f+i]+1,s[f+i-1]+c,s[f+i+1]+c)}for(let u=0;u<s.length;u++){let d=Math.max(0,1-s[u]/t);s[u]=Math.sqrt(Math.max(0,1-d*d))*t*.4}for(let u=1;u<r-1;u++)for(let d=1;d<i-1;d++){let f=u*i+d;if(!l[f*4+3])continue;let h=(s[f-1]-s[f+1])*.5,g=(s[f-i]-s[f+i])*.5,m=1+((.74+Math.max(0,(-h*.45-g*.6+.8)/Math.hypot(h,g,1))*.26)/(.74+.8*.26)-1)*n;for(let b=0;b<3;b++)l[f*4+b]*=m}a.putImageData(o,0,0)}function GA(e,t,n){let a=Math.min(2048,hp(t.logoSize*n*2)),i=document.createElement("canvas");i.width=i.height=a;let r=i.getContext("2d");if(e){let{width:o,height:l}=DS(e),s=a*t.logoScale/Math.max(o,l),c=o*s,u=l*s;LS(r,e,(a-c)/2,(a-u)/2,c,u,t.logoColor)}return e&&t.logoColor!=="original"&&kS(i,i.width*.03,t.logoRelief),{canvas:i,box:[t.logoSize,t.logoSize]}}function Pf(e){return`${e.fontWeight} ${e.fontSize}px ${e.fontFamily}`}function UA(e,t,n){let a=document.createElement("canvas").getContext("2d");a.font=Pf(t),a.fontStretch=t.fontStretch;let i=t.letterSpacing*t.fontSize;a.letterSpacing=`${i}px`;let r=`${t.fontWeight2??t.fontWeight} ${t.fontSize}px ${t.fontFamily2??t.fontFamily}`,o=t.text2?a.measureText(" ").width:0,l=Math.max(0,a.measureText(t.text).width);a.font=r;let s=t.text2?a.measureText(t.text2).width:0;a.font=Pf(t);let c=l+o+s,u=a.measureText(t.text||"x"),d=u.actualBoundingBoxAscent||t.fontSize*.72,f=u.actualBoundingBoxDescent||t.fontSize*.2,h=a.measureText("x").actualBoundingBoxAscent||t.fontSize*.52,g=0,p=0;if(e){let{width:M,height:A}=DS(e);p=Math.max(d,h*1.3),g=M/A*p}let y=e&&t.text.length?t.markGap*t.fontSize:0,m=g+y+c,b=t.fontSize*.5,v=[m+b*2,t.fontSize*2],S=Math.min(n*2,4096/v[0],4096/v[1]),x=document.createElement("canvas");x.width=Math.min(4096,hp(v[0]*S)),x.height=Math.min(4096,hp(v[1]*S));let T=x.getContext("2d");T.scale(x.width/v[0],x.height/v[1]);let w=v[1]/2+(d-f)/2,E=b;if(e){let M=t.logoColor==="original"?"original":t.textColor;LS(T,e,E,w-p,g,p,M),E+=g+y}return T.font=Pf(t),T.fontStretch=t.fontStretch,T.fillStyle=t.textColor,T.textBaseline="alphabetic",T.letterSpacing=`${i}px`,T.textAlign="left",T.fillText(t.text,E,w),t.text2&&(T.font=r,T.fillText(t.text2,E+l+o,w)),t.logoColor!=="original"&&kS(x,t.fontSize*.04*x.height/v[1],t.logoRelief),{canvas:x,box:v,contentWidth:m}}function ES(e){let t=document.createElement("canvas").getContext("2d");t.fillStyle="#000",t.fillStyle=e;let n=String(t.fillStyle);if(n.startsWith("#")){let i=parseInt(n.slice(1,7),16);return[(i>>16)/255,(i>>8&255)/255,(i&255)/255]}let a=n.match(/[\d.]+/g)?.map(Number)??[0,0,0];return[a[0]/255,a[1]/255,a[2]/255]}function zS(e,t,n){let a=e.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,antialias:!1});if(!a)return null;let i=(L,U)=>{let P=a.createShader(L);if(a.shaderSource(P,U),a.compileShader(P),!a.getShaderParameter(P,a.COMPILE_STATUS)){let re=a.getShaderInfoLog(P);throw a.deleteShader(P),new Error(re??"Liquid Glass Logo shader failed to compile.")}return P},r=L=>{let U=a.createProgram(),P=i(a.VERTEX_SHADER,yS),re=i(a.FRAGMENT_SHADER,L);if(a.attachShader(U,P),a.attachShader(U,re),a.bindAttribLocation(U,0,"aPosition"),a.linkProgram(U),a.deleteShader(P),a.deleteShader(re),!a.getProgramParameter(U,a.LINK_STATUS)){let pe=a.getProgramInfoLog(U);throw a.deleteProgram(U),new Error(pe??"Liquid Glass Logo program failed to link.")}return U},o=r(xS),l=r(SS),s=Object.fromEntries(["uScene","uResolution","uDpr","uUnit","uSettle","uBloom","uTime","uFinish","uPageLight"].map(L=>[L,a.getUniformLocation(l,L)])),c=new Map,u=L=>(c.has(L)||c.set(L,a.getUniformLocation(o,L)),c.get(L)),d=a.createVertexArray();a.bindVertexArray(d);let f=a.createBuffer();a.bindBuffer(a.ARRAY_BUFFER,f),a.bufferData(a.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),a.STATIC_DRAW),a.enableVertexAttribArray(0),a.vertexAttribPointer(0,2,a.FLOAT,!1,0,0);let h=()=>{let L=a.createTexture();return a.bindTexture(a.TEXTURE_2D,L),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,new Uint8Array(4)),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR_MIPMAP_LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),L},g=h(),p=h(),y=h(),m=a.createFramebuffer();a.bindFramebuffer(a.FRAMEBUFFER,m),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,y,0),a.bindFramebuffer(a.FRAMEBUFFER,null);let b=0,v=0,S=()=>{b===e.width&&v===e.height||(b=e.width,v=e.height,a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,y),a.texImage2D(a.TEXTURE_2D,0,a.RGBA8,b,v,0,a.RGBA,a.UNSIGNED_BYTE,null))},x=(L,U)=>{a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,L),a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,!0),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),a.texImage2D(a.TEXTURE_2D,0,a.RGBA,a.RGBA,a.UNSIGNED_BYTE,U),a.generateMipmap(a.TEXTURE_2D)},T=t,w=1,E=1,M=1,A=[1,1],G=0,C=!1,B=!1,k="",F=0,Y=null,H=0,K=0,oe=!t.paused,I=!0,N=0,le=window.matchMedia?.("(prefers-reduced-motion: reduce)"),$=()=>Math.min(1,E/Math.max(T.logoSize*1.9,T.ending==="wordmark"?G*1.22:0),M/(T.logoSize*1.5)),D=()=>{if(!C||B)return;let L=$();S(),a.bindFramebuffer(a.FRAMEBUFFER,m),a.viewport(0,0,e.width,e.height),a.useProgram(o),a.bindVertexArray(d),[g,p].forEach((ze,X)=>{a.activeTexture(a.TEXTURE0+X),a.bindTexture(a.TEXTURE_2D,ze)}),a.uniform1i(u("uLogo"),0),a.uniform1i(u("uText"),1),a.uniform2f(u("uResolution"),e.width,e.height),a.uniform1f(u("uDpr"),e.width/E),a.uniform1f(u("uUnit"),T.logoSize*L),a.uniform2f(u("uLogoBox"),T.logoSize*L,T.logoSize*L),a.uniform2f(u("uTextBox"),A[0]*L,A[1]*L),a.uniform1f(u("uTextWidth"),G*L);let U=T.ending==="logo"?du:Cl,P=le?.matches?U:H,re=T.ending==="logo"?Math.min(du,P):P;a.uniform1f(u("uTime"),re),a.uniform1f(u("uWordmarkEnabled"),T.ending==="wordmark"?1:0);let pe=T.ending==="logo"?Math.max(0,Math.min(1,(P-1.16)/(1.4-1.16))):0,ye=T.logoSize*L,ee=Math.max(G*L/2,ye*.3),ne=re,be=1-Pi(2.85,3.02,ne);a.uniform4f(u("uDrop"),ee*fo(zA,ne),ee*fo(OA,ne),Math.max(.02,Math.min(1,fo(FA,ne))),1+(fo(BA,ne)-1)*T.dropStrength),a.uniform4f(u("uDropLens"),1+(fo(PA,ne)-1)*T.dropStrength,2+4*Pi(1.74,1.84,ne),ye*(.009*Math.exp(-Math.max(ne-1.46,0)/.5)*(1-Pi(1.85,1.95,ne))+.012*Pi(2.2,2.4,ne))*be,ye*(.07+(.03-.07)*Pi(1.9,2.4,ne))),a.uniform4f(u("uDropWave"),(ne-1.45)*42,1-Pi(1.85,2,ne),2*(.12+1.6*Pi(1.86,2,ne)-.9*Pi(2.25,2.5,ne))*be,0);let he=Pi(1.13,1.28,P),ce=T.ending==="logo"&&P>1.13?fo(wS,1.13)*(1-he)+T.finalLogoScale*he:fo(wS,re);a.uniform1f(u("uArtScale"),ce),a.uniform1f(u("uSettle"),pe),a.uniform3fv(u("uTile"),ES(T.tileColor));let[we,Te,se]=ES(T.background),Ce=.299*we+.587*Te+.114*se,Ae=Math.min(1,Math.max(0,(Ce-.35)/.4));a.uniform1f(u("uPageLight"),Ae),a.uniform1f(u("uTileEnabled"),T.tile?1:0),a.uniform1f(u("uDepth"),T.depth),a.uniform1f(u("uDispersion"),T.dispersion),a.uniform1f(u("uRelief"),T.relief),a.uniform1f(u("uCaustics"),T.caustics),a.uniform1f(u("uHighlights"),T.highlights),a.uniform1f(u("uEchoTint"),T.echoTint),a.uniform1f(u("uInnerWallFocus"),T.innerWallFocus),a.uniform1f(u("uDropSize"),T.dropSize),a.uniform1f(u("uDropStrength"),T.dropStrength),a.uniform1f(u("uDecay"),T.decay),a.drawArrays(a.TRIANGLES,0,3),a.bindFramebuffer(a.FRAMEBUFFER,null),a.useProgram(l),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,y),a.generateMipmap(a.TEXTURE_2D),a.uniform1i(s.uScene,0),a.uniform2f(s.uResolution,e.width,e.height),a.uniform1f(s.uDpr,e.width/E),a.uniform1f(s.uUnit,ye),a.uniform1f(s.uSettle,pe),a.uniform1f(s.uBloom,T.bloom),a.uniform1f(s.uPageLight,Ae),a.uniform1f(s.uTime,re),a.uniform1f(s.uFinish,T.ending==="logo"?Math.max(0,Math.min(1,(P-1.05)/(du-1.05))):Math.max(0,Math.min(1,(P-2.8)/(Cl-2.8)))),a.drawArrays(a.TRIANGLES,0,3)},Q=async()=>{let L=JSON.stringify([T.logo,T.mark,T.text,T.text2,T.fontFamily2,T.fontWeight2,T.logoSize,T.logoScale,T.fontSize,T.fontFamily,T.fontWeight,T.fontStretch,T.letterSpacing,T.markGap,T.logoColor,T.logoRelief,T.textColor,w]);if(L===k)return;k=L;let U=++F,P={...T},re=P.mark==="logo"?P.logo:P.mark,[pe,ye]=await Promise.all([TS(P.logo),re===P.logo?null:TS(re),document.fonts?.load(Pf(P),P.text||"x").catch(()=>{}),P.text2?document.fonts?.load(`${P.fontWeight2??P.fontWeight} ${P.fontSize}px ${P.fontFamily2??P.fontFamily}`,P.text2).catch(()=>{}):void 0]);if(B||U!==F)return;let ee=re===P.logo?pe:ye,ne=JSON.stringify([P.logo,P.logoSize,P.logoScale,P.logoColor,P.logoRelief,w]),be=Y?.key===ne?Y.raster:GA(pe,P,w);Y={key:ne,raster:be};let he=UA(re?ee:null,P,w);x(g,be.canvas),x(p,he.canvas),A=he.box,G=he.contentWidth,C||(C=!0,K=0,n?.()),D(),te()},de=L=>{N=0;let U=K?Math.min(.05,(L-K)/1e3):0;K=L;let P=oe&&I&&!le?.matches&&C;if(P){H+=U*T.speed;let re=(T.ending==="logo"?du:Cl)+T.loopDelay;T.loop&&H>=re&&(H%=re)}D(),P&&(T.loop||H<(T.ending==="logo"?du:Cl))?te():K=0};function te(){!N&&!B&&(N=requestAnimationFrame(de))}let W=()=>{let L=getComputedStyle(e);E=Math.max(1,Number.parseFloat(L.width)||e.clientWidth),M=Math.max(1,Number.parseFloat(L.height)||e.clientHeight);let U=Math.min(window.devicePixelRatio||1,T.maxDpr);e.width=Math.max(1,Math.round(E*U)),e.height=Math.max(1,Math.round(M*U)),U!==w&&(w=U,Q()),D(),te()},Z=new ResizeObserver(W);Z.observe(e);let R=new IntersectionObserver(([L])=>{I=L?.isIntersecting??!0,K=0,I&&te()});R.observe(e);let q=()=>{K=0,te()};return le?.addEventListener?.("change",q),W(),Q(),{update(L){let U=oe;T=L,oe=!L.paused,!U&&oe&&(K=0),W(),Q()},replay(){H=0,K=0,D(),te()},seek(L){H=Number.isFinite(L)?Math.max(0,Math.min(3600,L)):0,K=0,D()},pause(){oe=!1,K=0},play(){oe=!0,K=0,te()},dispose(){B=!0,Y=null,cancelAnimationFrame(N),Z.disconnect(),R.disconnect(),le?.removeEventListener?.("change",q),a.deleteTexture(g),a.deleteTexture(p),a.deleteTexture(y),a.deleteFramebuffer(m),a.deleteBuffer(f),a.deleteVertexArray(d),a.deleteProgram(o),a.deleteProgram(l)}}}var In=Ye(vt(),1),OS=(0,Wn.forwardRef)(function({height:t,backgroundImage:n,backgroundX:a=0,backgroundY:i=0,backgroundScale:r=1,backgroundTint:o="#000000",backgroundTintOpacity:l=0,className:s="",style:c,"aria-label":u,...d},f){let h=(0,Wn.useRef)(null),g=(0,Wn.useRef)(null),[p,y]=(0,Wn.useState)(!1),[m,b]=(0,Wn.useState)(!1),v=Gf[d.theme==="light"?"light":"dark"],S=CS({...hu,...v,...d,...n?{tile:!1}:{}}),x=JSON.stringify(S),T=(0,Wn.useRef)(S);T.current=S,(0,Wn.useImperativeHandle)(f,()=>({replay:()=>g.current?.replay(),seek:E=>g.current?.seek(E),pause:()=>g.current?.pause(),play:()=>g.current?.play()}),[]),(0,Wn.useEffect)(()=>{if(!h.current)return;let E=null;try{E=zS(h.current,T.current,()=>y(!0))}catch{E=null}return E||b(!0),g.current=E,()=>{E?.dispose(),g.current=null}},[]),(0,Wn.useLayoutEffect)(()=>g.current?.update(T.current),[x]);let w=S.mark==="logo"?S.logo:S.mark;return(0,In.jsxs)("div",{className:`liquid-glass-logo ${s}`.trim(),style:{height:t,background:S.background,...c},role:"img","aria-label":u??(S.ending==="logo"?"Logo":S.text),"data-liquid-glass-ready":p||void 0,children:[n&&(0,In.jsxs)(In.Fragment,{children:[(0,In.jsx)("div",{className:"liquid-glass-logo-background","aria-hidden":"true",style:{background:`url(${JSON.stringify(n)}) center / cover no-repeat`,transform:`translate(${Math.max(-100,Math.min(100,a))}%, ${Math.max(-100,Math.min(100,i))}%) scale(${Math.max(1,Math.min(3,r))})`}}),(0,In.jsx)("div",{className:"liquid-glass-logo-background","aria-hidden":"true",style:{backgroundColor:o,opacity:Math.max(0,Math.min(1,l))}})]}),(0,In.jsx)("canvas",{ref:h,"aria-hidden":"true"}),m&&(0,In.jsx)("span",{className:"liquid-glass-logo-fallback","aria-hidden":"true",style:{color:S.textColor,fontFamily:S.fontFamily,fontWeight:S.fontWeight,fontSize:S.fontSize,letterSpacing:`${S.letterSpacing}em`,gap:`${S.markGap}em`},children:S.ending==="logo"?(0,In.jsx)("img",{src:S.logo,alt:"",style:{width:S.logoSize*S.logoScale*S.finalLogoScale,height:S.logoSize*S.logoScale*S.finalLogoScale,maxWidth:"80%",maxHeight:"80%",objectFit:"contain"}}):(0,In.jsxs)(In.Fragment,{children:[w&&(0,In.jsx)("img",{src:w,alt:""}),S.text,S.text2&&(0,In.jsxs)("span",{style:{fontFamily:S.fontFamily2,fontWeight:S.fontWeight2},children:[" ",S.text2]})]})})]})});var Ht=Ye(fn(),1);var mp=["power4.out","power3.out","power2.out","power1.out","power4.inOut","power3.inOut","sine.out","sine.inOut","expo.out","smoothstep","none"],Qe={animateEntrance:!0,mode:"default",stripes:26,distortion:24,refractionBias:-.1,blur:20,grain:.005,smoothness:7.3,textureScale:103,blackPoint:0,whitePoint:232,gamma:.78,edgeWidth:0,relief:1.25,refraction:1.1,roughness:.08,reflection:1.15,dispersion:.25,caustics:0,coverage:.55,coverageMode:"stripes",side:"left",direction:"vertical",hoverEffect:!0,hoverPreset:"reveal-on-hover",recoveryDirection:"same",hoverAnimation:"procedural",hoverDuration:880,hoverRadius:120,hoverFeather:16,transitionBlend:.5,duration:570,ease:"power4.out",disabled:!1,maxDpr:2,maxPixels:2e6},FS={hoverEffect:!0,hoverAnimation:Qe.hoverAnimation,hoverDuration:Qe.hoverDuration,transitionBlend:Qe.transitionBlend,duration:Qe.duration,ease:Qe.ease,disabled:Qe.disabled,recoveryDirection:"reverse"},BS={"glass-on-hover":{...FS,hoverPreset:"glass-on-hover",coverage:.44,side:Qe.side},"reveal-on-hover":{...FS,hoverPreset:"reveal-on-hover",coverage:1,side:"right"},"circular-glass":{hoverEffect:!0,hoverAnimation:"circle",hoverDuration:1720,hoverRadius:191,hoverFeather:241,ease:"power4.out",disabled:!1}},Pt=(e,t,n,a)=>Number.isFinite(e)?Math.min(a,Math.max(n,e)):t;function mu(e){let t=Qe;return{...e,animateEntrance:e.animateEntrance!==!1,stripes:Math.round(Pt(e.stripes,t.stripes,1,200)),distortion:Pt(e.distortion,t.distortion,0,300),refractionBias:Pt(e.refractionBias,t.refractionBias,-1,1),blur:Pt(e.blur,t.blur,0,80),grain:Pt(e.grain,t.grain,0,.15),smoothness:Pt(e.smoothness,t.smoothness,0,15),textureScale:Pt(e.textureScale,t.textureScale,25,400),blackPoint:Pt(e.blackPoint,t.blackPoint,0,254),whitePoint:Pt(e.whitePoint,t.whitePoint,1,255),gamma:Pt(e.gamma,t.gamma,.1,3),edgeWidth:Pt(e.edgeWidth,t.edgeWidth,0,12),relief:Pt(e.relief,t.relief,0,4),refraction:Pt(e.refraction,t.refraction,0,2),roughness:Pt(e.roughness,t.roughness,0,1),reflection:Pt(e.reflection,t.reflection,0,2),dispersion:Pt(e.dispersion,t.dispersion,0,2),caustics:Pt(e.caustics,t.caustics,0,2),coverage:Pt(e.coverage,t.coverage,0,1),coverageMode:e.coverageMode==="stripes"?"stripes":"continuous",hoverAnimation:["transition","circle"].includes(e.hoverAnimation)?e.hoverAnimation:"procedural",hoverPreset:e.hoverPreset==="reveal-on-hover"?"reveal-on-hover":"glass-on-hover",recoveryDirection:["reverse","same","left-to-right","right-to-left"].includes(e.recoveryDirection)?e.recoveryDirection:t.recoveryDirection,hoverDuration:Pt(e.hoverDuration,t.hoverDuration,0,2e3),hoverRadius:Pt(e.hoverRadius,t.hoverRadius,10,600),hoverFeather:Pt(e.hoverFeather,t.hoverFeather,0,300),transitionBlend:Pt(e.transitionBlend,t.transitionBlend,0,1),duration:Pt(e.duration,t.duration,0,3e3),ease:mp.includes(e.ease)?e.ease:t.ease,maxDpr:Pt(e.maxDpr,t.maxDpr,.5,3),maxPixels:Pt(e.maxPixels,t.maxPixels,1024,8e6),side:e.side==="right"?"right":"left",direction:e.direction==="horizontal"?"horizontal":"vertical",mode:e.mode==="optical"?"optical":"default"}}function Ll(e,t){let n=Math.max(0,Math.min(1,e));if(n===0||n===1)return n;switch(t){case"none":return n;case"smoothstep":return n*n*(3-2*n);case"power1.out":return 1-(1-n)**2;case"power2.out":return 1-(1-n)**3;case"power3.out":return 1-(1-n)**4;case"power4.inOut":return n<.5?(2*n)**5/2:1-(2*(1-n))**5/2;case"power3.inOut":return n<.5?(2*n)**4/2:1-(2*(1-n))**4/2;case"sine.out":return Math.sin(n*Math.PI/2);case"sine.inOut":return(1-Math.cos(n*Math.PI))/2;case"expo.out":return 1-2**(-10*n)*(1-n)-(1-n)**6*n;default:return 1-(1-n)**5}}function pp(e){let t=0,n=1;for(let a=0;a<16;a++){let i=(t+n)/2;Ll(i,e)<.5?t=i:n=i}return Math.min(1,t+n)}function Uf(e,t=e.coverage,n=!1){let{coverageMode:a,mode:i,stripes:r,textureScale:o,side:l,direction:s}=e;if(a==="continuous"||t<=0||t>=1)return t;let c=r*(i==="default"?100/o:1),u=l==="right"!=(s==="horizontal"),d=u!==n?Math.ceil:Math.floor,f=u!==n?-1e-7:1e-7,h=u?1-d((1-t)*c+f)/c:d(t*c+f)/c;return Math.max(0,Math.min(1,h))}function PS(e,t,n,a){if(a===0)return[0,0];let i=256,r=0,o=0,l=e.stripes*(e.mode==="default"?100/e.textureScale:1),s=(e.direction==="horizontal"?n:t)/l,c=Math.max(.008,e.smoothness/Math.max(1,1080/l)),u=s*.42*e.relief*a,d=Math.sqrt(1.035)-Math.sqrt(.035),f=1/1.46;for(let h=0;h<i;h++){let g=(h+.5)/i,p;if(e.mode==="default"){let y=1;for(let m=1;m<=12;m++)y-=2*Math.cos(2*Math.PI*m*g)*Math.exp(-2*Math.PI*Math.PI*m*m*c*c);p=Math.max(-6,Math.min(2,y))*e.distortion*2*a/1080}else{let y=g*2-1,m=Math.sqrt(Math.max(.035,1.035-y*y)),b=(m-Math.sqrt(.035))/d,v=u*(.14+.86*b),S=-u*.86*2*y/(s*m*d),x=1/Math.sqrt(1+S*S),T=-S*x,w=-f*x+Math.sqrt(1-f*f*(1-x*x)),E=-w*T,M=-f-w*x,A=E/Math.max(.25,Math.abs(M))*(s*.22+v)*e.refraction;p=(g-.5)*e.distortion*a*e.refraction+A}r+=p,o+=Math.abs(p)}return[r/i,o/i]}function gp(e,t,n,a){let i=e/t/(n/a);return[Math.min(1,i),Math.min(1,1/i)]}var Nf=`
attribute vec2 a_position;
varying vec2 v_uv;
void main() {
  v_uv = a_position * 0.5 + 0.5;
  gl_Position = vec4(a_position, 0.0, 1.0);
}`,GS=`
precision highp float;
varying vec2 v_uv;
uniform sampler2D u_image;
uniform sampler2D u_blurred;
uniform float u_defaultMode;
uniform float u_smoothness;
uniform float u_textureScale;
uniform float u_blackPoint;
uniform float u_whitePoint;
uniform float u_gamma;
uniform float u_edgeWidth;
uniform vec2 u_size;
uniform vec2 u_pixelSize;
uniform vec2 u_cover;
uniform float u_stripes;
uniform float u_distortion;
uniform float u_refractionBias;
uniform vec2 u_refractionMean;
uniform float u_blur;
uniform float u_grain;
uniform float u_relief;
uniform float u_refraction;
uniform float u_roughness;
uniform float u_reflection;
uniform float u_dispersion;
uniform float u_caustics;
uniform float u_coverage;
uniform sampler2D u_stripeProgress;
uniform float u_stripeTextureWidth;
uniform float u_coverageStripes;
uniform float u_proceduralHover;
uniform float u_hoverReveal;
uniform float u_hoverReverse;
uniform float u_transitionBlend;
uniform float u_coverageHorizontal;
uniform float u_side;
uniform float u_horizontal;
uniform float u_amount;
uniform float u_circleHover;
uniform vec2 u_hoverCenter;
uniform float u_hoverRadius;
uniform float u_hoverFeather;
uniform sampler2D u_glassCache;
uniform float u_cachePass;
uniform float u_useGlassCache;

float circleDistance(vec2 uv) {
  return length((uv - u_hoverCenter) * u_size);
}
float circleMask(vec2 uv) {
  float distance = circleDistance(uv);
  float feather = min(u_hoverFeather, u_hoverRadius);
  if (feather <= 0.0) return step(distance, u_hoverRadius);
  return 1.0 - smoothstep(u_hoverRadius - feather, u_hoverRadius, distance);
}

float coveragePosition(vec2 uv) {
  float coordinate = mix(uv.x, 1.0 - uv.y, u_coverageHorizontal);
  return mix(coordinate, 1.0 - coordinate, u_side);
}
float coverageSize() { return mix(u_size.x, u_size.y, u_coverageHorizontal); }
// A wide travelling gradient reveals each strip from left to right, while opacity
// brings in the entire strip. Explicit endpoints preserve exact clear/full frames.
float hybridReveal(float progress, float along) {
  if (progress <= 0.0) return 0.0;
  if (progress >= 1.0) return 1.0;
  float feather = 0.25;
  float front = mix(-feather, 1.0 + feather, progress);
  float sweep = 1.0 - smoothstep(front - feather, front + feather, along);
  return mix(sweep, progress, u_transitionBlend);
}
float stripeLeftToRight(vec2 uv, float band, float count) {
  float left = u_horizontal > 0.5 ? 0.0 : band / count;
  float right = u_horizontal > 0.5 ? 1.0 : min(1.0, (band + 1.0) / count);
  // Normalize against the visible width, including clipped edge divisions and
  // horizontal flutes inside a continuous panel on either side of the image.
  if (u_coverageHorizontal < 0.5) {
    left = max(left, mix(0.0, 1.0 - u_coverage, u_side));
    right = min(right, mix(u_coverage, 1.0, u_side));
  }
  return clamp((uv.x - left) / max(0.00001, right - left), 0.0, 1.0);
}
float stripeHoverProgress(float band) {
  float index = clamp(band, 0.0, u_stripeTextureWidth - 1.0);
  vec2 encoded = texture2D(u_stripeProgress, vec2((index + 0.5) / u_stripeTextureWidth, 0.5)).ba;
  return dot(encoded, vec2(256.0, 1.0)) / 257.0;
}
// Coverage and procedural hover share a left-to-right sweep/opacity blend.
// Interpolate hover clocks, then soften the local sweep at the grooves so the
// repeating reveal does not introduce hard opacity seams between divisions.
float coverageReveal(vec2 uv) {
  if (u_coverageStripes < 0.5 && u_proceduralHover < 0.5) return 1.0;
  float count = u_stripes * mix(1.0, 100.0 / u_textureScale, u_defaultMode);
  float coordinate = mix(uv.x, uv.y, u_horizontal);
  float phase = coordinate * count;
  float band = min(u_stripeTextureWidth - 1.0, floor(phase));
  float along = stripeLeftToRight(uv, band, count);
  float reveal = 1.0;
  if (u_coverageStripes > 0.5) {
    vec2 encoded = texture2D(u_stripeProgress, vec2((band + 0.5) / u_stripeTextureWidth, 0.5)).rg;
    float progress = dot(encoded, vec2(256.0, 1.0)) / 257.0;
    reveal = hybridReveal(progress, along);
    if (reveal <= 0.0) return 0.0;
  }
  if (u_proceduralHover > 0.5) {
    float index = floor(phase - 0.5);
    float blend = smoothstep(0.0, 1.0, fract(phase - 0.5));
    float progress = mix(stripeHoverProgress(index), stripeHoverProgress(index + 1.0), blend);
    float groove = u_horizontal > 0.5 ? 1.0
      : smoothstep(0.0, 0.24, min(along, 1.0 - along));
    float sweep = mix(hybridReveal(progress, along), hybridReveal(progress, 1.0 - along),
      u_hoverReverse);
    float hover = mix(progress, sweep, groove);
    // Recovery can select its own direction without changing the glass texture.
    reveal *= mix(hover, 1.0 - hover, u_hoverReveal);
  }
  return reveal;
}

vec4 imageAt(vec2 uv) {
  return texture2D(u_image, clamp((uv - 0.5) * u_cover + 0.5, 0.0, 1.0));
}
`,US=`${GS}
void main() {
  vec4 original = imageAt(v_uv);
  float position = coveragePosition(v_uv);
  float mask = u_coverage <= 0.0 ? 0.0 : step(position, u_coverage);
  float reveal = mask * coverageReveal(v_uv);
  float amount = mask * u_amount;
  if (u_circleHover > 0.5) {
    reveal = circleMask(v_uv) * u_amount;
    amount = 1.0;
  }
  if (amount <= 0.00001 || reveal <= 0.00001) { gl_FragColor = original; return; }
  gl_FragColor = mix(original, texture2D(u_glassCache, v_uv), reveal);
}`,NS=`${GS}
float noise(vec2 p) {
  return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
}
vec3 toLinear(vec3 color) {
  return mix(pow((color + 0.055) / 1.055, vec3(2.4)), color / 12.92,
    step(color, vec3(0.04045)));
}
vec3 toSrgb(vec3 color) {
  color = max(vec3(0.0), color);
  return mix(1.055 * pow(color, vec3(1.0 / 2.4)) - 0.055, color * 12.92,
    step(color, vec3(0.0031308)));
}
vec4 blurredImage(vec2 uv, float radius) {
  if (radius <= 0.01) return imageAt(uv);
  vec2 b = vec2(radius) / u_size;
  return imageAt(uv) * 0.4
    + (imageAt(uv + vec2(b.x, 0.0)) + imageAt(uv - vec2(b.x, 0.0))
    + imageAt(uv + vec2(0.0, b.y)) + imageAt(uv - vec2(0.0, b.y))) * 0.15;
}
float smoothSlope(float distance, float width) {
  float t = clamp(distance / width, 0.0, 1.0);
  return 6.0 * t * (1.0 - t) / width;
}
// Height and its analytic gradient, measured in CSS pixels. Rounded flutes and
// the clipped panel bevel share one surface, so lighting follows the geometry.
vec3 surface(vec2 uv, vec2 axis, float stripeWidth, float amount) {
  float phase = fract(dot(uv, axis) * u_stripes);
  // An elliptical cross-section has steep walls at the groove and a rounded
  // crown. A cosine profile flattens at the seam and loses the glass rim.
  float across = phase * 2.0 - 1.0;
  float root = sqrt(max(0.035, 1.035 - across * across));
  float profileScale = sqrt(1.035) - sqrt(0.035);
  float profile = (root - sqrt(0.035)) / profileScale;
  float thickness = stripeWidth * 0.42 * u_relief * amount;
  float height = thickness * (0.14 + 0.86 * profile);
  vec2 slope = axis * (-thickness * 0.86 * 2.0 * across
    / (stripeWidth * root * profileScale));
  float position = coveragePosition(uv);
  float enter = position * coverageSize();
  float leave = (u_coverage - position) * coverageSize();
  float bevel = clamp(stripeWidth * 0.18, 1.5, 6.0);
  float a = smoothstep(0.0, bevel, enter);
  float b = smoothstep(0.0, bevel, leave);
  float edgeSlope = (smoothSlope(enter, bevel) * b
    - a * smoothSlope(leave, bevel)) * mix(1.0, -1.0, u_side);
  vec2 coverageAxis = mix(vec2(1.0, 0.0), vec2(0.0, -1.0), u_coverageHorizontal);
  return vec3(slope * a * b + coverageAxis * height * edgeSlope, height * a * b);
}
vec3 surfaceNormal(vec3 field) {
  return normalize(vec3(-field.xy, 1.0));
}
vec2 rayOffset(vec3 field, float stripeWidth) {
  vec3 ray = refract(vec3(0.0, 0.0, -1.0), surfaceNormal(field), 1.0 / 1.46);
  return ray.xy / max(0.25, abs(ray.z))
    * (stripeWidth * 0.22 + field.z) * u_refraction;
}
// Orient each strip's refraction without translating the texture or the mask.
// Offset the source by the field's mean, keeping the image anchored while
// individual strips change direction.
vec2 directedRefraction(vec2 displacement, vec2 axis) {
  float across = dot(displacement, axis);
  float centered = across - u_refractionMean.x;
  float directed = -sign(u_refractionBias)
    * (abs(across) - u_refractionMean.y) * mix(1.0, -1.0, u_horizontal);
  return displacement + axis * (mix(centered, directed, abs(u_refractionBias)) - across);
}
float refractionDerivative(float across) {
  float directedSlope = -sign(u_refractionBias) * sign(across) * mix(1.0, -1.0, u_horizontal);
  return mix(1.0, directedSlope, abs(u_refractionBias));
}
// A broad, dim environment gives the curved surface body without drawing a
// white streak. Roughness and the pixel footprint soften the angular shading.
vec3 environment(vec3 direction, vec2 uv, vec2 axis, float normalVariation) {
  vec2 along = vec2(-axis.y, axis.x);
  vec3 light = normalize(vec3(-0.45 * axis + 0.3 * along, 1.0));
  float exponent = mix(5.0, 1.0, u_roughness);
  exponent /= 1.0 + normalVariation;
  float softLight = pow(max(0.0, dot(direction, light)), exponent);
  float lengthwise = dot(uv, vec2(-axis.y, axis.x));
  float window = 0.35 + 0.65 * exp(-pow((lengthwise - mix(0.72, -0.28, u_horizontal)
    + 0.13 * dot(direction.xy, axis)) / 0.62, 2.0));
  vec3 room = mix(vec3(0.025, 0.035, 0.055), vec3(0.13, 0.16, 0.2),
    max(0.0, direction.z));
  return room + vec3(0.32, 0.35, 0.38) * softLight * window;
}
// The texture is a repeated black-to-white gradient. Smooth its height
// before taking the slope, so the reset becomes a rounded refracting groove.
// Refract the blurred source through the repeated gradient texture.
float textureSlope(float phase, float stripeWidth) {
  float sigma = max(0.008, u_smoothness / max(1.0, stripeWidth));
  float slope = 1.0;
  for (int i = 1; i <= 12; i++) {
    float k = float(i);
    slope -= 2.0 * cos(6.28318530718 * k * phase)
      * exp(-19.73920880218 * k * k * sigma * sigma);
  }
  return clamp(slope, -6.0, 2.0);
}
vec4 defaultGlass(vec4 original, float position, float amount) {
  vec2 axis = mix(vec2(1.0, 0.0), vec2(0.0, 1.0), u_horizontal);
  float stripes = u_stripes * 100.0 / u_textureScale;
  float referenceWidth = 1080.0 / stripes;
  float phase = fract(dot(v_uv, axis) * stripes);
  float slope = textureSlope(phase, referenceWidth);
  // Displacement scales with the image using a 1080px base width.
  vec2 displacement = directedRefraction(axis * slope * u_distortion * 2.0 * amount / 1080.0, axis);
  vec2 uv = clamp(v_uv + displacement, 0.0, 1.0);
  vec4 glass = u_blur > 0.0 ? texture2D(u_blurred, uv) : imageAt(uv);
  // Add Noise: Uniform, Monochromatic, after Glass and before Levels.
  glass.rgb += noise(floor(v_uv * u_size)) * 2.0 * u_grain;
  float black = u_blackPoint / 255.0;
  float white = max(black + 1.0 / 255.0, u_whitePoint / 255.0);
  glass.rgb = pow(clamp((glass.rgb - black) / (white - black), 0.0, 1.0),
    vec3(1.0 / u_gamma));
  // The rectangle's 2px inside stroke (#3b3b3b), including the clipping edge.
  float along = mix(v_uv.y, v_uv.x, u_coverageHorizontal);
  float alongSize = mix(u_size.y, u_size.x, u_coverageHorizontal);
  float edge = min(min(position, u_coverage - position) * coverageSize(),
    min(along, 1.0 - along) * alongSize);
  if (u_circleHover > 0.5) edge = u_hoverRadius - circleDistance(v_uv);
  float strokeWidth = u_edgeWidth * u_size.x / 1080.0;
  float stroke = u_edgeWidth <= 0.0 ? 0.0
    : 1.0 - smoothstep(max(0.0, strokeWidth - u_pixelSize.x), strokeWidth, edge);
  glass.rgb = mix(glass.rgb, vec3(59.0 / 255.0), stroke);
  return mix(original, glass, amount);
}
void main() {
  vec4 original = imageAt(v_uv);
  float position = coveragePosition(v_uv);
  float mask = u_coverage <= 0.0 ? 0.0 : step(position, u_coverage);
  float reveal = u_cachePass > 0.5 ? 1.0 : mask * coverageReveal(v_uv);
  float amount = u_cachePass > 0.5 ? 1.0 : mask * u_amount;
  // Composite the same full glass texture through a circular mask in CSS pixels.
  // Pointer position changes only the mask; the image and refraction stay anchored.
  if (u_circleHover > 0.5) {
    reveal = u_cachePass > 0.5 ? 1.0 : circleMask(v_uv) * u_amount;
    amount = 1.0;
  }
  // The clear region is an exact source sample, without blur, noise or lighting.
  if (amount <= 0.00001 || reveal <= 0.00001) { gl_FragColor = original; return; }
  if (u_useGlassCache > 0.5) {
    gl_FragColor = mix(original, texture2D(u_glassCache, v_uv), reveal); return;
  }
  if (u_defaultMode > 0.5) {
    gl_FragColor = mix(original, defaultGlass(original, position, amount), reveal); return;
  }
  // Preserve an exact identity frame when every optical contribution is off,
  // including avoiding the quantization of an unnecessary sRGB round trip.
  if (u_relief <= 0.00001 && u_distortion * u_refraction <= 0.00001
      && u_blur <= 0.00001 && u_roughness <= 0.00001
      && u_reflection <= 0.00001 && u_grain <= 0.00001) {
    gl_FragColor = original; return;
  }
  vec2 axis = mix(vec2(1.0, 0.0), vec2(0.0, 1.0), u_horizontal);
  float stripeWidth = dot(u_size, axis) / u_stripes;
  float coordinate = dot(v_uv, axis);
  float phase = fract(coordinate * u_stripes);
  // Preserve the optical displacement at the grooves, but taper their color
  // overlay to zero. Grazing Fresnel reflections must not paint dark dividers.
  float shading = smoothstep(0.025, 0.22, min(phase, 1.0 - phase));
  float clipDistance = min(position, u_coverage - position) * coverageSize();
  shading *= smoothstep(0.0, clamp(stripeWidth * 0.18, 1.5, 6.0), clipDistance);
  vec3 field = surface(v_uv, axis, stripeWidth, amount);
  vec3 normal = surfaceNormal(field);
  // Keep the repeated gradient ramp, then trace transmission through the
  // rounded surface with Snell's law, as in Fluid Glass Gradient.
  vec2 displacement = axis * ((phase - 0.5) * u_distortion * amount * u_refraction)
    + rayOffset(field, stripeWidth);
  float rayDerivative = refractionDerivative(dot(displacement, axis));
  displacement = directedRefraction(displacement, axis);
  vec2 uv = v_uv + displacement / u_size;
  float radius = (u_blur + u_roughness * u_roughness * (0.5 + field.z * 0.35)) * amount;
  vec4 color = blurredImage(uv, radius);
  if (u_dispersion > 0.00001) {
    vec2 spread = displacement * (0.12 * u_dispersion) / u_size;
    color.r = blurredImage(uv + spread, radius).r;
    color.b = blurredImage(uv - spread, radius).b;
  }
  // Flat transmission needs no lighting or color-space conversion. In this
  // mode an undisplaced channel retains the original texture precision.
  if (u_relief <= 0.00001 && u_reflection <= 0.00001 && u_caustics <= 0.00001) {
    color.rgb += noise(floor(v_uv * u_size)) * u_grain * amount;
    gl_FragColor = mix(original, vec4(clamp(color.rgb, 0.0, 1.0), color.a), reveal); return;
  }
  float normalVariation = 0.0;
  float focus = 0.0;
  // Neighboring normals are only needed for reflections; the four additional
  // refracted rays and Jacobian are only needed when caustics contribute light.
  if (u_reflection > 0.0 || u_caustics > 0.0) {
    vec2 stepSize = max(vec2(0.5), u_pixelSize);
    vec2 stepUV = stepSize / u_size;
    vec3 left = surface(v_uv - vec2(stepUV.x, 0.0), axis, stripeWidth, amount);
    vec3 right = surface(v_uv + vec2(stepUV.x, 0.0), axis, stripeWidth, amount);
    vec3 below = surface(v_uv - vec2(0.0, stepUV.y), axis, stripeWidth, amount);
    vec3 above = surface(v_uv + vec2(0.0, stepUV.y), axis, stripeWidth, amount);
    if (u_reflection > 0.0) {
      normalVariation = 0.5 * (
        length(surfaceNormal(right) - surfaceNormal(left)) * u_pixelSize.x / (2.0 * stepSize.x)
        + length(surfaceNormal(above) - surfaceNormal(below)) * u_pixelSize.y / (2.0 * stepSize.y));
    }
    if (u_caustics > 0.0) {
      float rampSlope = u_distortion * amount * u_refraction / stripeWidth;
      vec2 rayDx = (rayOffset(right, stripeWidth) - rayOffset(left, stripeWidth))
        / (2.0 * stepSize.x) + axis * axis.x * rampSlope;
      vec2 rayDy = (rayOffset(above, stripeWidth) - rayOffset(below, stripeWidth))
        / (2.0 * stepSize.y) + axis * axis.y * rampSlope;
      rayDx += axis * dot(rayDx, axis) * (rayDerivative - 1.0);
      rayDy += axis * dot(rayDy, axis) * (rayDerivative - 1.0);
      float area = abs((1.0 + rayDx.x) * (1.0 + rayDy.y) - rayDx.y * rayDy.x);
      focus = clamp(1.0 / max(0.4, area) - 1.0, -0.25, 1.5);
    }
  }
  // Add light and absorb transmission in linear space, then encode the image.
  color.rgb = toLinear(color.rgb);
  color.rgb *= 1.0 + focus * u_caustics * amount * shading;
  color.rgb *= exp(-vec3(0.08, 0.045, 0.025) * field.z / stripeWidth * shading);
  if (u_reflection > 0.0) {
    float fresnel = clamp((0.035 + 0.965 * pow(1.0 - max(0.0, normal.z), 5.0))
      * u_reflection * amount * shading, 0.0, 1.0);
    vec3 reflected = reflect(vec3(0.0, 0.0, -1.0), normal);
    color.rgb = color.rgb * (1.0 - fresnel)
      + environment(reflected, v_uv, axis, normalVariation) * fresnel;
  }
  color.rgb = toSrgb(color.rgb);
  color.rgb += noise(floor(v_uv * u_size)) * u_grain * amount;
  gl_FragColor = mix(original, vec4(clamp(color.rgb, 0.0, 1.0), color.a), reveal);
}`,HS=`
precision highp float;
varying vec2 v_uv;
uniform sampler2D u_source;
uniform vec2 u_cover;
uniform vec2 u_step;
vec4 sampleAt(vec2 uv) {
  return texture2D(u_source, clamp((uv - 0.5) * u_cover + 0.5, 0.0, 1.0));
}
void main() {
  vec4 color = vec4(0.0);
  float total = 0.0;
  for (int i = -12; i <= 12; i++) {
    float x = float(i) / 4.0;
    float weight = exp(-0.5 * x * x);
    color += sampleAt(v_uv + u_step * x) * weight;
    total += weight;
  }
  gl_FragColor = color / total;
}`;function qS(e,t,n,a,i){let r=e.getContext("webgl",{alpha:!0,antialias:!1,depth:!1,stencil:!1});if(!r)return i(!1),null;let o=mu(n),l=pp(o.ease),s=!1,c=!1,u=!0,d=!1,f=0,h=null,g=null,p=null,y=null,m={},b={},v={},S=null,x={},T={},w={},E=(Se,_)=>{b[Se]!==_&&(r.uniform1f(m[Se],_),b[Se]=_)},M=(Se,_,O)=>{let V=v[Se];V?.[0]===_&&V[1]===O||(r.uniform2f(m[Se],_,O),v[Se]=[_,O])},A="",G=[0,0],C=null,B={},k=0,F=0,Y=[],H=[],K="",oe=0,I=null,N=null,le="",$=0,D=0,Q=!1,de=1,te=1,W=matchMedia("(prefers-reduced-motion: reduce)"),Z=()=>o.hoverEffect&&o.hoverAnimation==="circle",R=()=>Z()?1:Uf(o),q=()=>Z()?o.hoverDuration:o.duration,L=.5,U=.5,P=()=>o.hoverEffect&&o.hoverAnimation==="procedural",re=()=>P()&&!o.disabled&&!W.matches&&o.hoverDuration>0&&o.duration>0,pe=()=>o.disabled?0:Z()?Number(a):P()?1:o.hoverEffect?Number(o.hoverPreset==="reveal-on-hover"?!a:a):1,ye=pe(),ee=ye,ne=ye,be=0,he=R(),ce=1,we=[],Te=new Uint8Array(0),se=null,Ce=0,Ae=!0,ze=performance.now(),X=()=>o.side==="right"!=(o.direction==="horizontal"),z=()=>P()&&o.hoverPreset==="reveal-on-hover",me=()=>{switch(o.recoveryDirection){case"same":return o.side==="right";case"left-to-right":return!1;case"right-to-left":return!0;default:return o.side!=="right"}},j=()=>o.direction==="vertical"?me():o.recoveryDirection==="reverse"?!X():X(),ge=()=>z()?+(a?o.side==="right":!me()):0,xe=ge(),Me=xe,fe=xe,Fe=0,ae=Se=>X()?1-Se/ce:Math.min(1,(Se+1)/ce),Oe=Se=>+(o.coverageMode==="continuous"||he>0&&ae(Se)<=he+1e-7),Be=()=>{ce=o.stripes*(o.mode==="default"?100/o.textureScale:1),we=!Z()&&(o.coverageMode==="stripes"||P())?Array.from({length:Math.ceil(ce)},(Se,_)=>{let O=Oe(_),V=P()?Number(a):1;return{value:O,start:O,target:O,started:0,hover:V,hoverStart:V}}):[],Te=new Uint8Array(we.length*4),Ae=!0};Be();let ue=()=>{I&&r.deleteTexture(I),N&&r.deleteFramebuffer(N),I=null,N=null,le="",$=D=0},Re=()=>{C&&r.deleteProgram(C);for(let Se of Y)r.deleteTexture(Se);for(let Se of H)r.deleteFramebuffer(Se);C=null,Y.length=H.length=0,B={},k=F=0,K=""},_e=()=>{ue(),Re(),h&&r.deleteProgram(h),S&&r.deleteProgram(S),g&&r.deleteBuffer(g),p&&r.deleteTexture(p),se&&r.deleteTexture(se),h=null,S=null,x={},T={},w={},g=null,p=null,se=null,Ce=0,Ae=!0,b={},v={},d=!1},ke=(Se,_)=>{let O=r.createShader(Se);if(!O)throw new Error("Shader unavailable");if(r.shaderSource(O,_),r.compileShader(O),!r.getShaderParameter(O,r.COMPILE_STATUS))throw r.deleteShader(O),new Error("Shader compilation failed");return O},Ve=()=>{let Se=[];try{if(Se.push(ke(r.VERTEX_SHADER,Nf)),Se.push(ke(r.FRAGMENT_SHADER,NS)),h=r.createProgram(),g=r.createBuffer(),p=r.createTexture(),!h||!g||!p)throw new Error("GPU allocation failed");for(let _ of Se)r.attachShader(h,_);if(r.bindAttribLocation(h,0,"a_position"),r.linkProgram(h),!r.getProgramParameter(h,r.LINK_STATUS))throw new Error("GPU link failed");return r.useProgram(h),r.bindBuffer(r.ARRAY_BUFFER,g),r.bufferData(r.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),r.STATIC_DRAW),r.enableVertexAttribArray(0),r.vertexAttribPointer(0,2,r.FLOAT,!1,0,0),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,p),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),m=Object.fromEntries(["image","blurred","defaultMode","smoothness","textureScale","blackPoint","whitePoint","gamma","edgeWidth","size","pixelSize","cover","stripes","distortion","refractionBias","refractionMean","blur","grain","relief","refraction","roughness","reflection","dispersion","caustics","coverage","stripeProgress","stripeTextureWidth","coverageStripes","proceduralHover","hoverReveal","hoverReverse","transitionBlend","coverageHorizontal","side","horizontal","amount","circleHover","hoverCenter","hoverRadius","hoverFeather"].map(_=>[_,r.getUniformLocation(h,`u_${_}`)])),r.uniform1i(m.image,0),r.uniform1i(m.blurred,1),r.uniform1i(m.stripeProgress,2),m.glassCache=r.getUniformLocation(h,"u_glassCache"),m.cachePass=r.getUniformLocation(h,"u_cachePass"),m.useGlassCache=r.getUniformLocation(h,"u_useGlassCache"),r.uniform1i(m.glassCache,3),Q=!!(r.getExtension("OES_texture_float")&&r.getExtension("WEBGL_color_buffer_float")),!0}catch{return _e(),i(!1),!1}finally{for(let _ of Se)r.deleteShader(_)}},je=Se=>{r.useProgram(Se)},Ze=()=>{if(S)return;let Se=[];try{if(Se.push(ke(r.VERTEX_SHADER,Nf)),Se.push(ke(r.FRAGMENT_SHADER,US)),S=r.createProgram(),!S)throw new Error("Composite allocation failed");for(let _ of Se)r.attachShader(S,_);if(r.bindAttribLocation(S,0,"a_position"),r.linkProgram(S),!r.getProgramParameter(S,r.LINK_STATUS))throw new Error("Composite link failed");x=Object.fromEntries(Object.keys(m).map(_=>[_,r.getUniformLocation(S,`u_${_}`)])),r.useProgram(S),r.uniform1i(x.image,0),r.uniform1i(x.stripeProgress,2),r.uniform1i(x.glassCache,3)}catch(_){throw S&&r.deleteProgram(S),S=null,_}finally{for(let _ of Se)r.deleteShader(_);r.useProgram(h)}},rt=()=>{if(o.mode!=="default"||o.blur===0||!y)return;let Se=`${oe}:${e.width}:${e.height}:${o.blur}:${de}:${te}`;if(K===Se)return;if(!C){let V=[];try{if(V.push(ke(r.VERTEX_SHADER,Nf)),V.push(ke(r.FRAGMENT_SHADER,HS)),C=r.createProgram(),!C)throw new Error("Blur program unavailable");for(let ie of V)r.attachShader(C,ie);if(r.bindAttribLocation(C,0,"a_position"),r.linkProgram(C),!r.getProgramParameter(C,r.LINK_STATUS))throw new Error("Blur link failed");B=Object.fromEntries(["source","cover","step"].map(ie=>[ie,r.getUniformLocation(C,`u_${ie}`)]))}finally{for(let ie of V)r.deleteShader(ie)}}je(C),r.viewport(0,0,e.width,e.height),r.activeTexture(r.TEXTURE0);let _=gp(de,te,y.naturalWidth,y.naturalHeight),O=o.blur*de/1080;for(let V=0;V<2;V++){if(!Y[V]){let ie=r.createTexture(),J=r.createFramebuffer();if(ie&&Y.push(ie),J&&H.push(J),!ie||!J)throw new Error("Blur allocation failed")}if(r.bindTexture(r.TEXTURE_2D,Y[V]),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),(k!==e.width||F!==e.height)&&r.texImage2D(r.TEXTURE_2D,0,r.RGBA,e.width,e.height,0,r.RGBA,r.UNSIGNED_BYTE,null),r.bindFramebuffer(r.FRAMEBUFFER,H[V]),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Y[V],0),r.checkFramebufferStatus(r.FRAMEBUFFER)!==r.FRAMEBUFFER_COMPLETE)throw new Error("Blur framebuffer unavailable");r.bindTexture(r.TEXTURE_2D,V===0?p:Y[0]),r.uniform1i(B.source,0),r.uniform2f(B.cover,...V===0?_:[1,1]),r.uniform2f(B.step,V===0?O/de:0,V===1?O/te:0),r.drawArrays(r.TRIANGLES,0,6)}k=e.width,F=e.height,K=Se},it=()=>{if(!we.length)return;if(!se){if(se=r.createTexture(),!se)throw new Error("Stripe texture unavailable");r.activeTexture(r.TEXTURE2),r.bindTexture(r.TEXTURE_2D,se),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.NEAREST),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}if(!Ae)return;let Se=Ce!==we.length;for(let _=0;_<we.length;_++){let O=Math.round(we[_].value*65535),V=Math.round(we[_].hover*65535),ie=_*4;Se||(Se=Te[ie]!==O>>8||Te[ie+1]!==(O&255)||Te[ie+2]!==V>>8||Te[ie+3]!==(V&255)),Te[_*4]=O>>8,Te[_*4+1]=O&255,Te[_*4+2]=V>>8,Te[_*4+3]=V&255}Ae=!1,Se&&(r.activeTexture(r.TEXTURE2),r.bindTexture(r.TEXTURE_2D,se),Ce!==we.length?(r.texImage2D(r.TEXTURE_2D,0,r.RGBA,we.length,1,0,r.RGBA,r.UNSIGNED_BYTE,Te),Ce=we.length):r.texSubImage2D(r.TEXTURE_2D,0,0,0,we.length,1,r.RGBA,r.UNSIGNED_BYTE,Te))},We=Se=>{if(!(Z()||P()||!o.hoverEffect&&o.coverageMode==="stripes")||Z()&&o.mode==="default"&&o.edgeWidth>0||!Q)return ue(),!1;if(!Z()&&ye!==1)return!1;let _=[oe,e.width,e.height,de,te,o.mode,o.stripes,o.distortion,o.refractionBias,o.blur,o.grain,o.smoothness,o.textureScale,o.blackPoint,o.whitePoint,o.gamma,o.edgeWidth,o.relief,o.refraction,o.roughness,o.reflection,o.dispersion,o.caustics,o.coverageMode,o.side,o.direction,Number(Z()),Z()||o.mode==="default"&&o.edgeWidth===0?1:Se].join(":");if(le===_)return!0;try{if(Ze(),I||(I=r.createTexture()),N||(N=r.createFramebuffer()),!I||!N)throw new Error("Glass cache unavailable");if(r.activeTexture(r.TEXTURE3),r.bindTexture(r.TEXTURE_2D,I),($!==e.width||D!==e.height)&&(r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.NEAREST),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,e.width,e.height,0,r.RGBA,r.FLOAT,null),$=e.width,D=e.height),r.bindFramebuffer(r.FRAMEBUFFER,N),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,I,0),r.checkFramebufferStatus(r.FRAMEBUFFER)!==r.FRAMEBUFFER_COMPLETE)throw new Error("Glass cache target unavailable");return r.bindTexture(r.TEXTURE_2D,p),E("useGlassCache",0),E("cachePass",1),r.drawArrays(r.TRIANGLES,0,6),le=_,!0}catch{return ue(),Q=!1,!1}finally{r.bindFramebuffer(r.FRAMEBUFFER,null),E("cachePass",0)}},Je=()=>{if(s||c||!d||!h||!y)return;try{rt(),it()}catch{r.bindFramebuffer(r.FRAMEBUFFER,null),Re(),d=!1,i(!1);return}r.bindFramebuffer(r.FRAMEBUFFER,null),je(h),r.activeTexture(r.TEXTURE2),r.bindTexture(r.TEXTURE_2D,se??p),r.activeTexture(r.TEXTURE1),r.bindTexture(r.TEXTURE_2D,Y[1]??p),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,p),r.viewport(0,0,e.width,e.height),M("size",de,te),M("pixelSize",de/e.width,te/e.height),M("cover",...gp(de,te,y.naturalWidth,y.naturalHeight));for(let V of["stripes","distortion","refractionBias","blur","grain","relief","refraction","roughness","reflection","dispersion","caustics","smoothness","textureScale","blackPoint","whitePoint","gamma","edgeWidth"])E(V,o[V]);let Se=o.coverageMode==="stripes"?we.reduce((V,ie,J)=>ie.value>0||ie.target>0?Math.max(V,ae(J)):V,he):he;E("coverage",Se),E("stripeTextureWidth",Math.max(1,we.length)),E("coverageStripes",+(!Z()&&o.coverageMode==="stripes")),E("proceduralHover",Number(P())),E("hoverReveal",+(o.hoverPreset==="reveal-on-hover")),E("hoverReverse",xe),E("transitionBlend",o.transitionBlend),E("coverageHorizontal",+(o.coverageMode==="stripes"&&o.direction==="horizontal")),E("side",+(o.side==="right")),E("horizontal",+(o.direction==="horizontal")),E("amount",ye),E("circleHover",Number(Z())),M("hoverCenter",L,U),E("hoverRadius",o.hoverRadius),E("hoverFeather",o.hoverFeather),E("defaultMode",+(o.mode==="default")),E("cachePass",0);let _=Z()?1:ye;if(_!==0){let V=o.mode==="default"?1:_,ie=[o.mode,o.stripes,o.textureScale,o.smoothness,o.distortion,o.relief,o.refraction,o.direction,de,te,V].join(":");ie!==A&&(G=PS(o,de,te,V),A=ie);let J=o.mode==="default"?_:1;M("refractionMean",G[0]*J,G[1]*J)}else M("refractionMean",0,0);let O=We(Se);if(r.activeTexture(r.TEXTURE3),r.bindTexture(r.TEXTURE_2D,O?I:p),E("useGlassCache",Number(O)),O&&S){je(S);for(let[V,ie]of Object.entries(b)){let J=x[V];J&&T[V]!==ie&&(r.uniform1f(J,ie),T[V]=ie)}for(let[V,ie]of Object.entries(v)){let J=x[V],Ge=w[V];J&&(Ge?.[0]!==ie[0]||Ge[1]!==ie[1])&&(r.uniform2f(J,ie[0],ie[1]),w[V]=ie)}}r.drawArrays(r.TRIANGLES,0,6),O&&S&&je(h)},mt=()=>!s&&!c&&d&&u&&!document.hidden,ve=()=>{cancelAnimationFrame(f),f=0},De=()=>{ye=ne,ee=ne,be=0;for(let Se of we)Se.value=Se.start=Se.target,Se.started=0,Se.hover=Se.hoverStart=P()?Number(a):1;ze=performance.now(),xe=Me=fe=ge(),Fe=0,Ae=!0},Pe=()=>ye!==ne||we.some(Se=>Se.value!==Se.target)||re()&&he>0&&(we.some(Se=>Se.hover!==Number(a))||xe!==fe),He=Se=>{if(!P())return;let _=!1;if(re()){if(xe!==fe){let Tt=Math.min(1,Math.max(0,(Se-Fe)/Math.min(120,o.hoverDuration)));xe=Me+(fe-Me)*Ll(Tt,o.ease),Tt===1&&(xe=Me=fe)}let O=o.coverageMode==="continuous"&&o.direction==="horizontal"?we.length:we.reduce((Tt,an,Ln)=>{let Dn=X()?1-Math.min(1,(Ln+1)/ce):Ln/ce;return Tt+ +(Dn<he-1e-7)},0),V=o.hoverDuration,ie=Math.max(1,O-1),J=Math.min(.02,.22/ie),Ge=Math.min(.12,.6/ie),Le=Math.max(0,Math.min(1,(he-.5)*2)),Ue=Le*Le*(3-2*Le),Ie=V*l*(J+(Ge-J)*Ue),ct=Number(a),at=X()?we.length-O:0,Wt=!a&&z()?j():X();for(let Tt=0;Tt<we.length;Tt++){let an=we[Tt];if(an.hover===ct)continue;let Ln=Math.min(Math.max(0,O-1),Math.max(0,Wt?at+O-1-Tt:Tt-at)),Dn=a||z()?Ln*Ie:0,Yn=Math.min(1,Math.max(0,(Se-ze-Dn)/V)),Mu=Ll(Yn,o.ease),Xa=Yn===1?ct:an.hoverStart+(ct-an.hoverStart)*Mu,Au=a?Math.max(an.hover,Xa):Math.min(an.hover,Xa);_||(_=an.hover!==Au),an.hover=Au}}else{for(let O of we)_||(_=O.hover!==Number(a)),O.hover=O.hoverStart=Number(a);xe=Me=fe=ge()}Ae||(Ae=_)},qe=Se=>{if(W.matches||o.disabled){De();return}if(ye!==ne){let _=q(),O=_===0?1:Math.min(1,Math.max(0,(Se-be)/_)),V=Ll(O,o.ease),ie=ee+(ne-ee)*V;ye=ne>ye?Math.max(ye,ie):Math.min(ye,ie),O===1&&(ye=ee=ne)}for(let _ of we){if(_.value===_.target)continue;let O=o.duration===0?1:Math.min(1,Math.max(0,(Se-_.started)/o.duration)),V=Ll(O,o.ease),ie=_.start+(_.target-_.start)*V;_.value=_.target>_.value?Math.max(_.value,ie):Math.min(_.value,ie),O===1&&(_.value=_.start=_.target),Ae=!0}He(Se)},Xe=Se=>{f=0,mt()&&(Pe()&&qe(Se),Je(),Pe()&&(f=requestAnimationFrame(Xe)))},nt=()=>{mt()&&!f&&(f=requestAnimationFrame(Xe))},st=()=>{let Se=t.getBoundingClientRect();de=Math.max(1,Se.width),te=Math.max(1,Se.height);let _=r.getParameter(r.MAX_RENDERBUFFER_SIZE),O=Math.min(window.devicePixelRatio||1,o.maxDpr,Math.sqrt(o.maxPixels/(de*te)),_/de,_/te),V=Math.max(1,Math.floor(de*O)),ie=Math.max(1,Math.floor(te*O));(e.width!==V||e.height!==ie)&&(e.width=V,e.height=ie),nt()},pt=()=>{if(!(s||c||!h||!y?.complete||!y.naturalWidth))try{let Se=r.getParameter(r.MAX_TEXTURE_SIZE),_=y;if(y.naturalWidth>Se||y.naturalHeight>Se){let O=document.createElement("canvas"),V=Se/Math.max(y.naturalWidth,y.naturalHeight);O.width=Math.max(1,Math.floor(y.naturalWidth*V)),O.height=Math.max(1,Math.floor(y.naturalHeight*V));let ie=O.getContext("2d");if(!ie)throw new Error("Image resize unavailable");ie.drawImage(y,0,0,O.width,O.height),_=O}if(r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,p),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!0),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,_),r.getError()!==r.NO_ERROR)throw new Error("Image upload failed");d=!0,oe++,Je(),i(d),nt()}catch{d=!1,i(!1),ve()}},yt=Se=>{Se.preventDefault(),c=!0,ve(),_e(),i(!1)},$t=()=>{c=!1,!(s||!Ve())&&(De(),st(),pt())},kt=()=>{mt()?(De(),nt()):ve()},cn=()=>{ve(),De(),nt()},ht=new ResizeObserver(st),wt=new IntersectionObserver(Se=>{u=Se[0]?.isIntersecting??!0,kt()});return ht.observe(t),wt.observe(t),window.addEventListener("resize",st),document.addEventListener("visibilitychange",kt),W.addEventListener("change",cn),e.addEventListener("webglcontextlost",yt),e.addEventListener("webglcontextrestored",$t),Ve(),st(),{captureFrame(){if(s||c||!d||(Pe()&&qe(performance.now()),Je(),!d))return null;let Se=document.createElement("canvas");Se.width=e.width,Se.height=e.height;let _=Se.getContext("2d");if(!_)throw new Error("Image export is unavailable in this browser.");return _.drawImage(e,0,0),Se},update(Se,_){let O=performance.now();Pe()&&qe(O);let V=o,ie=a,J=P(),Ge=Z();o=mu(Se),V.ease!==o.ease&&(l=pp(o.ease)),a=_;let Le=pe();Le!==ne&&(ee=ye,ne=Le,be=O);let Ue=R(),Ie=V.coverageMode===o.coverageMode&&V.mode===o.mode&&V.stripes===o.stripes&&V.textureScale===o.textureScale&&V.side===o.side&&V.direction===o.direction&&J===P()&&Ge===Z();if(he=Ue,!Ie)Be(),De();else for(let at=0;at<we.length;at++){let Wt=we[at],Tt=Oe(at);Wt.target!==Tt&&(Wt.start=Wt.value,Wt.target=Tt,Wt.started=O,Ae=!0)}if(ie!==a&&P()){ze=O;for(let at of we)at.hoverStart=at.hover}let ct=ge();ct!==fe&&(Me=xe,fe=ct,Fe=O,(we.every(at=>at.hover===0)||we.every(at=>at.hover===1))&&(xe=Me=fe)),W.matches||o.disabled||!mt()||q()===0&&!re()||ne===0&&ye===0?De():qe(O),(V.maxDpr!==o.maxDpr||V.maxPixels!==o.maxPixels)&&st(),nt()},setPointer(Se,_){if(!Number.isFinite(Se)||!Number.isFinite(_))return;let O=Math.max(0,Math.min(1,Se)),V=Math.max(0,Math.min(1,_));L===O&&U===V||(L=O,U=V,Z()&&(a||ye>0)&&nt())},setSource(Se){y&&(y.onload=null,y.onerror=null),ve(),d=!1,i(!1),y=new Image,y.crossOrigin="anonymous",y.decoding="async",y.onload=pt,y.onerror=()=>{d=!1,i(!1),ve()},Se&&(y.src=Se)},destroy(){s||(s=!0,ve(),ht.disconnect(),wt.disconnect(),y&&(y.onload=null,y.onerror=null,y=null),window.removeEventListener("resize",st),document.removeEventListener("visibilitychange",kt),W.removeEventListener("change",cn),e.removeEventListener("webglcontextlost",yt),e.removeEventListener("webglcontextrestored",$t),_e(),e.isConnected===!1&&r.getExtension("WEBGL_lose_context")?.loseContext())}}}var Dl=Ye(vt(),1),XS=(0,Ht.forwardRef)(function({src:t,alt:n,children:a,height:i,borderRadius:r=0,className:o="",style:l,animateEntrance:s=Qe.animateEntrance,mode:c=Qe.mode,smoothness:u=Qe.smoothness,textureScale:d=Qe.textureScale,blackPoint:f=Qe.blackPoint,whitePoint:h=Qe.whitePoint,gamma:g=Qe.gamma,edgeWidth:p=Qe.edgeWidth,stripes:y=Qe.stripes,distortion:m=Qe.distortion,refractionBias:b=Qe.refractionBias,blur:v=Qe.blur,grain:S=Qe.grain,relief:x=Qe.relief,refraction:T=Qe.refraction,roughness:w=Qe.roughness,reflection:E=Qe.reflection,dispersion:M=Qe.dispersion,caustics:A=Qe.caustics,coverage:G=Qe.coverage,coverageMode:C=Qe.coverageMode,side:B=Qe.side,direction:k=Qe.direction,hoverEffect:F=Qe.hoverEffect,hoverPreset:Y=Qe.hoverPreset,recoveryDirection:H=Qe.recoveryDirection,hoverAnimation:K=Qe.hoverAnimation,hoverDuration:oe=Qe.hoverDuration,hoverRadius:I=Qe.hoverRadius,hoverFeather:N=Qe.hoverFeather,transitionBlend:le=Qe.transitionBlend,duration:$=Qe.duration,ease:D=Qe.ease,disabled:Q=!1,maxDpr:de=Qe.maxDpr,maxPixels:te=Qe.maxPixels,tabIndex:W,onPointerEnter:Z,onPointerMove:R,onPointerLeave:q,onPointerDown:L,onPointerUp:U,onPointerCancel:P,onFocus:re,onBlur:pe,...ye},ee){let ne=(0,Ht.useRef)(null),be=(0,Ht.useRef)(null),he=(0,Ht.useRef)(null);(0,Ht.useImperativeHandle)(ee,()=>({async exportImage(){let ue=he.current?.captureFrame(),Re=ne.current;if(!ue||!Re)throw new Error("The glass image is not ready. Use an uploaded image or a URL that allows CORS.");let _e=document.createElement("canvas");_e.width=ue.width,_e.height=ue.height;let ke=_e.getContext("2d");if(!ke)throw new Error("Image export is unavailable in this browser.");let Ve=getComputedStyle(Re),je=Ze=>{let[rt,it=rt]=Ze.split(" "),We=(Je,mt,ve)=>(parseFloat(Je)||0)*(Je.endsWith("%")?mt/100:mt/Math.max(1,ve));return{x:We(rt,_e.width,Re.clientWidth),y:We(it,_e.height,Re.clientHeight)}};return ke.beginPath(),ke.roundRect(0,0,_e.width,_e.height,[Ve.borderTopLeftRadius,Ve.borderTopRightRadius,Ve.borderBottomRightRadius,Ve.borderBottomLeftRadius].map(je)),ke.clip(),ke.drawImage(ue,0,0),new Promise((Ze,rt)=>{_e.toBlob(it=>it?Ze(it):rt(new Error("Could not encode the PNG image.")),"image/png")})}}),[]);let[ce,we]=(0,Ht.useState)(!1),[Te,se]=(0,Ht.useState)(null),[Ce,Ae]=(0,Ht.useState)(!1),[ze,X]=(0,Ht.useState)(!1),[z,me]=(0,Ht.useState)(!1),j=(0,Ht.useRef)(null),ge=(0,Ht.useRef)(null),xe=(0,Ht.useRef)(""),Me=mu({animateEntrance:s,mode:c,smoothness:u,textureScale:d,blackPoint:f,whitePoint:h,gamma:g,edgeWidth:p,stripes:y,distortion:m,refractionBias:b,blur:v,grain:S,relief:x,refraction:T,roughness:w,reflection:E,dispersion:M,caustics:A,coverage:G,coverageMode:C,side:B,direction:k,hoverEffect:F,hoverPreset:Y,recoveryDirection:H,hoverAnimation:K,hoverDuration:oe,hoverRadius:I,hoverFeather:N,transitionBlend:le,duration:$,ease:D,disabled:Q,maxDpr:de,maxPixels:te}),fe=Ce||ze||z,Fe=(0,Ht.useRef)({settings:Me,active:fe});Fe.current={settings:Me,active:fe};let ae=(ue,Re,_e=ne.current?.getBoundingClientRect())=>{let ke=Fe.current.settings,Ve=Uf(ke);if(!_e||_e.width<=0||_e.height<=0||ke.disabled||ue<_e.left||ue>_e.right||Re<_e.top||Re>_e.bottom)return!1;if(ke.hoverEffect&&ke.hoverAnimation==="circle")return!0;if(Ve<=0)return!1;let je=ke.coverageMode==="stripes"&&ke.direction==="horizontal";return(je?ke.side==="right"?_e.bottom-Re:Re-_e.top:ke.side==="right"?_e.right-ue:ue-_e.left)<=(je?_e.height:_e.width)*Ve},Oe=(ue,Re,_e=ne.current?.getBoundingClientRect())=>{!_e||_e.width<=0||_e.height<=0||he.current?.setPointer((ue-_e.left)/_e.width,1-(Re-_e.top)/_e.height)},Be=(ue,Re)=>{ge.current={x:ue,y:Re};let _e=ne.current?.getBoundingClientRect();Oe(ue,Re,_e);let ke=ae(ue,Re,_e);Ae(ke)};return(0,Ht.useLayoutEffect)(()=>{if(ge.current){let{x:ue,y:Re}=ge.current,_e=ne.current?.getBoundingClientRect();Ae(ae(ue,Re,_e))}},[G,C,y,d,c,k,B,Q,F,K,i,l?.width,l?.height]),(0,Ht.useEffect)(()=>{if(!be.current||!ne.current)return;let ue=!0,Re=qS(be.current,ne.current,Fe.current.settings,Fe.current.active,_e=>{ue&&we(_e)});return he.current=Re,()=>{ue=!1,Re?.destroy(),he.current=null}},[]),(0,Ht.useEffect)(()=>{he.current?.setSource(t)},[t]),(0,Ht.useLayoutEffect)(()=>{he.current?.update(Fe.current.settings,Fe.current.active)},[c,u,d,f,h,g,p,y,m,b,v,S,x,T,w,E,M,A,G,C,B,k,F,Y,H,K,oe,I,N,le,$,D,Q,de,te,fe]),(0,Dl.jsxs)("div",{...ye,ref:ne,className:`fractal-glass ${o}`.trim(),style:{height:i,borderRadius:r,aspectRatio:(l?.height??i)===void 0?void 0:"auto",...l},"data-renderer":ce?"webgl":"native","data-animate-entrance":s,"data-image-ready":Te===t,"data-glass-mode":Q?"disabled":F?"hover":"always","data-hover-preset":Y,"data-hover-animation":K,tabIndex:W??(F&&!Q?0:void 0),onPointerEnter:ue=>{ue.pointerType!=="touch"&&Be(ue.clientX,ue.clientY),Z?.(ue)},onPointerMove:ue=>{ue.pointerType!=="touch"&&Be(ue.clientX,ue.clientY),R?.(ue)},onPointerLeave:ue=>{Ae(!1),ge.current=null,j.current=null,q?.(ue)},onPointerDown:ue=>{xe.current=ue.pointerType,ue.pointerType==="touch"&&ae(ue.clientX,ue.clientY)&&(j.current={x:ue.clientX,y:ue.clientY},Oe(ue.clientX,ue.clientY)),L?.(ue)},onPointerUp:ue=>{let Re=j.current;j.current=null,F&&!Q&&ue.pointerType==="touch"&&Re&&ae(ue.clientX,ue.clientY)&&Math.hypot(ue.clientX-Re.x,ue.clientY-Re.y)<8&&me(_e=>!_e),U?.(ue)},onPointerCancel:ue=>{j.current=null,ge.current=null,Ae(!1),P?.(ue)},onFocus:ue=>{xe.current!=="touch"&&ue.target.matches(":focus-visible")&&(he.current?.setPointer(.5,.5),X(!0)),re?.(ue)},onBlur:ue=>{ue.currentTarget.contains(ue.relatedTarget)||(X(!1),xe.current=""),pe?.(ue)},children:[(0,Dl.jsx)("img",{className:"fractal-glass-image",src:t||void 0,alt:n,decoding:"async",onLoad:ue=>{let Re=ue.currentTarget;Re.decode().catch(()=>{}).then(()=>{Re.isConnected&&Re.getAttribute("src")===t&&se(t)})}}),(0,Dl.jsx)("canvas",{ref:be,className:"fractal-glass-canvas","aria-hidden":"true"}),a!==void 0&&(0,Dl.jsx)("div",{className:"fractal-glass-content",children:a})]})});var Ea=Ye(fn(),1);function IS(e,t,n,a,i){if(!Number.isFinite(a)||!Number.isFinite(i)||Math.min(a,i)<=.5)return;let r=t,o=-1,l=n,s=-1;for(let B=0;B<n;B++)for(let k=0;k<t;k++)e[(B*t+k)*4+3]<128||(r=Math.min(r,k),o=Math.max(o,k),l=Math.min(l,B),s=Math.max(s,B));if(o<r)return;let c=Math.min(1,(o-r+1)/(a*4),(s-l+1)/(i*4));a*=c,i*=c,r=Math.max(0,r-Math.ceil(a)-2),o=Math.min(t-1,o+Math.ceil(a)+2),l=Math.max(0,l-Math.ceil(i)-2),s=Math.min(n-1,s+Math.ceil(i)+2);let u=o-r+1,d=s-l+1,f=u*d,h=new Uint8Array(f),g=new Uint8Array(f),p=0;for(let B=0;B<d;B++)for(let k=0;k<u;k++){let Y=e[((B+l)*t+k+r)*4+3]>=128?1:0;h[B*u+k]=Y,p+=Y}let y=new Float64Array(f),m=new Float64Array(f),b=Math.max(u,d),v=new Float64Array(b),S=new Float64Array(b),x=new Int32Array(b),T=new Float64Array(b+1);function w(B,k){let F=-1;for(let H=0;H<B;H++){if(!Number.isFinite(v[H]))continue;let K=-1/0;for(;F>=0;){let oe=x[F];if(K=(v[H]-v[oe]+k*(H*H-oe*oe))/(2*k*(H-oe)),K>T[F])break;F--}F++,x[F]=H,T[F]=F===0?-1/0:K,T[F+1]=1/0}if(F<0){S.fill(1/0,0,B);return}let Y=0;for(let H=0;H<B;H++){for(;T[Y+1]<H;)Y++;let K=x[Y];S[H]=v[K]+k*(H-K)**2}}function E(B){for(let k=0;k<d;k++){let F=k*u;for(let Y=0;Y<u;Y++)v[Y]=h[F+Y]===B?0:1/0;w(u,1/(a*a)),y.set(S.subarray(0,u),F)}for(let k=0;k<u;k++){for(let F=0;F<d;F++)v[F]=y[F*u+k];w(d,1/(i*i));for(let F=0;F<d;F++)m[F*u+k]=S[F]}}function M(B,k){E(B?1:0);let F=k*k;for(let Y=0;Y<f;Y++)g[Y]=(B?m[Y]<=F:m[Y]>F)?1:0;[h,g]=[g,h]}M(!0,.35),M(!1,.35),M(!1,1),E(1);let A=new Uint8Array(f),G=Math.min(a,i),C=0;for(let B=0;B<f;B++)A[B]=Math.round(Math.max(0,Math.min(1,.5+(1-Math.sqrt(m[B]))*G))*255),A[B]>=128&&C++;if(!(C<p*.65))for(let B=0;B<d;B++)for(let k=0;k<u;k++)e[((B+l)*t+k+r)*4+3]=A[B*u+k]}var NA=`#version 300 es
in vec2 aPosition;
out vec2 vUv;
void main() {
  vUv = aPosition * .5 + .5;
  gl_Position = vec4(aPosition, 0., 1.);
}`,HA=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 outColor;
uniform sampler2D uMask;
uniform sampler2D uGlowMask;
uniform vec2 uResolution;
uniform float uVirtualWidth;
uniform float uGlyphCount;
uniform float uTime;
uniform float uDuration;
uniform float uOpeningDuration;
uniform float uLiftFlow;
uniform float uRevealGlyph;
uniform float uRevealLift;
uniform float uBeamFollowsLift;
uniform float uIntensity;
uniform float uDispersion;
uniform float uColorIntensity;
uniform float uBeamPosition;
uniform float uFixedBeam;
uniform vec2 uPointer;
uniform float uPointerInfluence;
uniform float uCursorMovesBeam;
uniform float uLightTheme;
uniform vec4 uTopColor;
uniform vec4 uBottomColor;
uniform vec4 uBeamColor;
uniform vec4 uSpectrumWarmColor;
uniform vec4 uSpectrumMiddleColor;
uniform vec4 uSpectrumCoolColor;

float gaussian(float x, float width) {
  float d = x / width;
  return exp(-.5 * d * d);
}

// Tint only the incident light, retaining its brightness variation and geometry.
// Zero alpha keeps the original spectrum and highlights exactly.
vec3 beamTint(vec3 light) {
  return mix(light, uBeamColor.rgb * max(light.r, max(light.g, light.b)), uBeamColor.a);
}

// Preserve the original ray overlap and palette at any spectral coordinate.
vec4 spectralProfile(float y, float dispersion, float edgeResponse, float violetModulation) {
  float redRay = gaussian(y - dispersion, .062 + .055 * edgeResponse);
  float greenRay = gaussian(y - dispersion * .18, .078 + .055 * edgeResponse);
  float blueRay = gaussian(y + dispersion * .92, .062 + .055 * edgeResponse);
  vec3 refracted = vec3(.39, .46, .53) + vec3(.61, .50, .48) * vec3(redRay, greenRay, blueRay);
  refracted.r += .25 * gaussian(y + dispersion * 1.45, .052) * violetModulation;
  // Shift warm hues toward champagne (#cbae8f) at the same luminance,
  // with a smooth fade back into neutral and cool wavelengths.
  float warmWeight = smoothstep(0., .10, refracted.r - refracted.b)
    * smoothstep(0., .06, refracted.g - refracted.b);
  vec3 champagne = vec3(203., 174., 143.) / 255.;
  vec3 lumaWeights = vec3(.2126, .7152, .0722);
  vec3 champagneChroma = (champagne - vec3(dot(champagne, lumaWeights))) / (60. / 255.);
  float chromaRange = max(refracted.r, max(refracted.g, refracted.b))
    - min(refracted.r, min(refracted.g, refracted.b));
  vec3 warmReflection = vec3(dot(refracted, lumaWeights)) + champagneChroma * chromaRange * .85;
  refracted = mix(refracted, warmReflection, warmWeight);
  refracted = beamTint(refracted);
  // Custom rays replace chroma only. Keep neutral light at its original
  // width so color separation never stretches the beam's bright core.
  vec3 weights = vec3(redRay * uSpectrumWarmColor.a,
    greenRay * uSpectrumMiddleColor.a, blueRay * uSpectrumCoolColor.a);
  float weight = weights.r + weights.g + weights.b;
  if (weight > 0.) {
    vec3 palette = (uSpectrumWarmColor.rgb * weights.r
      + uSpectrumMiddleColor.rgb * weights.g + uSpectrumCoolColor.rgb * weights.b) / weight;
    vec3 chroma = palette - vec3(dot(palette, lumaWeights));
    vec3 tinted = vec3(dot(refracted, lumaWeights)) + chroma * .75;
    refracted = mix(refracted, tinted, max(weights.r, max(weights.g, weights.b)));
  }
  return vec4(refracted, max(redRay, max(greenRay, blueRay)));
}

vec3 spectralChroma(vec3 color) {
  return color - vec3(dot(color, vec3(.2126, .7152, .0722)));
}

float sectionHash(float cell) {
  return clamp(.5 + .34 * sin(cell * 2.3 + .3)
    + .12 * sin(cell * 4.7 + 1.4), .05, .95);
}

float sectionLight(float x) {
  float cell = floor(x);
  float blend = fract(x);
  blend = blend * blend * blend * (blend * (blend * 6. - 15.) + 10.);
  return mix(sectionHash(cell), sectionHash(cell + 1.), blend);
}

float maskAt(vec2 uv) { return texture(uMask, uv).a; }

void main() {
  // Sample each glyph from its original mask position while drawing it lower
  // in the same canvas. The canvas edge clips the lift without fading it.
  vec2 uv = vUv + vec2(0., uRevealLift);
  if (uv.y > 1.) discard;
  vec4 maskSample = texture(uMask, uv);
  float alpha = maskSample.a;
  vec4 glowSample = texture(uGlowMask, uv);
  float softMask = glowSample.r;
  vec2 pixel = 1. / uResolution;
  if (alpha < .002) {
    // Fine spill extends a few pixels beneath the exterior baseline.
    // Counter holes and side contours stay clear.
    vec4 inkAbove = texture(uMask, uv + vec2(0., pixel.y * 3.));
    float inkBelow = maskAt(uv - vec2(0., pixel.y * 3.));
    float exterior = glowSample.g;
    float aboveGlyph = floor(inkAbove.b / max(inkAbove.a, .01)
      * max(1., uGlyphCount - 1.) + .5);
    if (uRevealGlyph >= 0. && abs(aboveGlyph - uRevealGlyph) > .5) discard;
    float lowerSpill = exterior * max(0., inkAbove.a - inkBelow)
      * smoothstep(.04, .54, softMask) * mix(.16, .05, uLightTheme);
    float spillGlyph = clamp(inkAbove.b / max(inkAbove.a, .01), 0., 1.);
    vec3 spillColor = mix(vec3(.88, .89, .93), vec3(.66, .72, .91), spillGlyph);
    outColor = vec4(spillColor, lowerSpill);
    return;
  }

  float y = 1. - uv.y;
  // The glass material travels with the glyph. The incident beam stays in
  // canvas space unless the material-attached lift mode is selected.
  float beamY = 1. - mix(vUv.y, uv.y, uBeamFollowsLift);
  float glyphPosition = clamp(maskSample.b / max(alpha, .01), 0., 1.);
  float glyphIndex = floor(glyphPosition * max(1., uGlyphCount - 1.) + .5);
  if (uRevealGlyph >= 0. && abs(glyphIndex - uRevealGlyph) > .5) discard;
  // One clock drives the opening pass across the whole word. The character
  // stagger affects only the lift, so the beam's easing never restarts on a
  // later glyph.
  float flowTime = uTime;
  float openingTime = .60 + flowTime;
  // The opening incidence rotates quickly, then loses speed before joining
  // the calm regular cycle. The rightmost glyph leads the same light source;
  // each neighbor receives a smaller, slightly later optical turn.
  // The small cyclic glint also eases to a stop in lift mode; otherwise it
  // would visibly snap to a halt when the entrance clock reaches its end.
  float phaseDuration = uOpeningDuration;
  float phaseProgress = clamp(uTime / phaseDuration, 0., 1.);
  float easedPhaseTime = phaseDuration * .2
    * (1. - pow(1. - phaseProgress, 5.));
  float phase = mix(uTime, easedPhaseTime, uLiftFlow)
    * 6.2831853 / max(.1, uDuration);
  float opticalGlyph = mix(uv.x, glyphPosition, alpha);
  // One light enters across the word. Its grazing point accelerates across
  // each silhouette, then settles.
  float surgeAge = max(0., openingTime - .48 * (1. - opticalGlyph));
  float entryTravel = smoothstep(.13, .58, surgeAge);
  float recovery = smoothstep(.58, 1.05, surgeAge);
  float openingSweep = -(.02 + .08 * opticalGlyph)
    * (entryTravel - .15 * recovery);
  float entryLead = .48 * pow(1. - opticalGlyph, 1.5);
  float entryAge = max(0., openingTime - entryLead);
  float entryDecay = exp(-entryAge * 4.6);
  float entryTurn = (.9 + 2.3 * pow(opticalGlyph, 1.35)) * entryDecay;
  // The center facet bends the shared incident light toward the cool side.
  // This is a phase offset, so the light still travels in one direction.
  float middleFacet = 2.65 * gaussian(opticalGlyph - .5, .16);
  float opticalFlow = phase + uv.x * 3.2 + entryTurn + middleFacet;
  float letterDelay = .12 + .68 * pow(1. - glyphPosition, .8);
  float entryGlint = gaussian(openingTime - letterDelay, .21);
  // A broad grazing reflection travels across neighboring letters while
  // each side catches the brief opening movement of the incident light.
  float lightPass = .5 + .5 * cos(opticalFlow - .6);

  // Distance is measured against each glyph's outer silhouette. Counters do
  // not restart the field, so no rectangular patch appears around a hole.
  vec4 rowAbove = texture(uMask, uv + vec2(0., pixel.y * 7.));
  vec4 rowBelow = texture(uMask, uv - vec2(0., pixel.y * 7.));
  vec2 edgeDistances = (maskSample.rg * 2. + rowAbove.rg * rowAbove.a
    + rowBelow.rg * rowBelow.a) / (2. + rowAbove.a + rowBelow.a);
  float nearLeft = exp(-edgeDistances.r / .16);
  float nearRight = exp(-edgeDistances.g / .16);
  float rightAnchor = smoothstep(.60, .95, glyphPosition);
  // P and R catch the grazing light in a thin outer rim. On O the same
  // reflection spreads farther around the round side.
  float rightWhite = exp(-edgeDistances.g / mix(.075, .105, rightAnchor));
  float whiteEdge = nearLeft + .55 * rightWhite - .55 * nearLeft * rightWhite;
  // The right edge of the leading glyph starts chromatic; its white core
  // catches up over the first few frames instead of appearing fully lit.
  float ignition = 1. - .9 * glyphPosition * nearRight
    * (1. - smoothstep(.035, .067, openingTime));
  // A narrow ridge a few pixels inside each glass edge catches the source
  // before its softer color spreads through the rest of the letter.
  float fineLeft = gaussian(edgeDistances.r - .042, .038);
  float fineRight = gaussian(edgeDistances.g - mix(.024, .030, rightAnchor),
    mix(.022, .027, rightAnchor));
  float fineEdge = clamp(fineLeft + .6 * fineRight, 0., 1.);
  // Blend both sides into one continuous field. A max() makes a visible
  // vertical seam halfway across a stroke, especially in C, T and J.
  float edgeResponse = nearLeft + nearRight - nearLeft * nearRight;
  // Normalize against the ink span on this row, which can be a single stem
  // (J, C) instead of the full width of the glyph's cell.
  float span = edgeDistances.r + edgeDistances.g;
  float rowPosition = span > .002 ? clamp(edgeDistances.r / span, 0., 1.) : .5;
  float singleStem = 1. - smoothstep(.55, 1.25, span);
  // Open C/G contours and the separated arms of E/F collapse the row span.
  // Keep beam geometry on its original row field; use a stable glyph-wide x
  // only for the opening animation's changing light sections.
  float openCoordinate = glowSample.b / max(alpha, .002);
  float openContour = smoothstep(.45, .5, openCoordinate);
  float stemGlyph = smoothstep(.13, .22, openCoordinate)
    * (1. - smoothstep(.34, .44, openCoordinate));
  float stemShape = smoothstep(.28, .68, singleStem);
  float stemFlow = stemGlyph * stemShape;
  float entryShear = 1.15 * entryGlint * (rowPosition - .5);
  float surfaceFacing = .5 + .5 * cos(opticalFlow + entryShear
    + (rowPosition - .5) * 1.1);
  // The shared opening ray bends and changes intensity across the word.
  // Spatial differences remain, but every glyph samples the same clock.
  float openingEnvelope = 1. - smoothstep(uOpeningDuration * (1.35 / 2.1), uOpeningDuration, flowTime);
  float openingEnergy = 0.;
  float openingBrightness = 0.;
  float openingWave = 0.;
  // Once the opening envelope is zero, all of its section lighting is zero.
  // Avoid evaluating its many sine/hash samples on every settled pixel.
  if (openingEnvelope > 0.) {
    float openingAge = openingTime - (.04 + .28 * (1. - glyphPosition));
    float openingProgress = clamp(openingAge / 1.2, 0., 1.);
    float openingTravel = 1. - pow(1. - openingProgress, 2.4);
    float longProgress = clamp(flowTime / uOpeningDuration, 0., 1.);
    // The lifted entrance finishes with power4.out. Keep the initial travel
    // speed when the shorter path settles; the static preset retains its
    // original opening curve and distance.
    float travelPower = mix(4., 5., uLiftFlow);
    float travelDistance = mix(4.4, 3.52, uLiftFlow)
      * (uOpeningDuration / 2.1);
    float longTravel = travelDistance
      * (1. - pow(1. - longProgress, travelPower));
    float lightTravel = openingTravel * 2.2 + longTravel;
    float sectionPhase = lightTravel + glyphIndex * 3.7;
    float openingSections = sectionLight(rowPosition * 2.45 + sectionPhase);
    float openFlowX = clamp((openCoordinate - .5) * 2., 0., 1.);
    if (openContour > 0.) openingSections = mix(openingSections,
      sectionLight(openFlowX * 2.45 + sectionPhase), openContour);
    // Widen the opening blotch only enough for narrow uprights to carry the
    // same traveling variation as the other glyphs, with a softer transition.
    if (stemFlow > 0.) {
      float broadStemX = .5 + (rowPosition - .5) * .62;
      float stemPhase = broadStemX * 2.45 + sectionPhase;
      float broadStemLight = (sectionLight(stemPhase - .18)
        + 2. * sectionLight(stemPhase) + sectionLight(stemPhase + .18)) * .25;
      openingSections = mix(openingSections, broadStemLight, .75 * stemFlow);
    }
    openingEnergy = (openingSections * 2. - 1.) * openingEnvelope;
    // Narrow upright strokes (I/i, T/t, L/l and 1) expose the dark half of the
    // opening modulation as a conspicuous vertical stripe. Keep their moving
    // ray, but let the dimming roll off inside the stem instead of blacking it.
    float shadowFraction = 1. - smoothstep(-.10, .10, openingEnergy);
    openingBrightness = openingEnergy
      * (1. - .22 * stemFlow * shadowFraction);
    float localX = rowPosition - .5;
    float openingTilt = sectionLight(glyphIndex * 3.7
      + lightTravel + .7) * 2. - 1.;
    float openingArch = sectionLight(glyphIndex * 3.7
      + lightTravel + 2.1) * 2. - 1.;
    float openingLift = sectionHash(glyphIndex * 2.5) * 2. - 1.;
    openingWave = .052 * openingEnergy + openingEnvelope
      * (.08 * openingLift + .048 * openingTilt * localX * 2.
        + .025 * openingArch * (1. - 4. * localX * localX));
  }
  float localGlint = entryGlint;
  float entryStrength = .55 * entryGlint;

  // Charcoal glass retains contrast against a light surface. Keep the dark
  // palette and the refracted highlights intact.
  vec3 dark = mix(vec3(.105, .11, .116), vec3(.029, .0325, .0385), uLightTheme);
  vec3 middle = mix(vec3(.43, .43, .44), vec3(.1175, .1275, .145), uLightTheme);
  vec3 lower = mix(vec3(.79, .79, .80), vec3(.22, .24, .27), uLightTheme);
  // Tint the material vertically; the ray and contour highlights keep their
  // own lighting. Zero alpha preserves the original theme palette exactly.
  dark = mix(dark, uTopColor.rgb, uTopColor.a);
  lower = mix(lower, uBottomColor.rgb, uBottomColor.a);
  middle = mix(middle, mix(dark, lower, .47), max(uTopColor.a, uBottomColor.a));
  vec3 color = mix(dark, middle, smoothstep(.29, .59, y));
  color = mix(color, lower, smoothstep(.62, .99, y));
  // The glass crown stays charcoal-gray; saturated color comes from the
  // narrower refracted ray rather than a blue wash over every letter.
  float crown = gaussian(y - .30, .15)
    * smoothstep(.015, .14, y);
  color += crown * (.25 + .75 * edgeResponse) * vec3(.085, .09, .10)
    * (.84 + .24 * lightPass);
  color += gaussian(y - .38, .38) * lightPass * surfaceFacing
    * (.018 + .052 * edgeResponse) * vec3(.94, .96, 1.);
  color += gaussian(y - .38, .36) * entryStrength
    * (.045 + .075 * edgeResponse) * vec3(.97, .95, .92);
  // The band stays steady after entry; the opening sweep briefly moves the
  // grazing highlight along each letter's side contour.
  float localAnchor = mix(.25, .85, rightAnchor);
  float cursorSteering = uPointerInfluence * uCursorMovesBeam;
  float steering = max(uFixedBeam, cursorSteering);
  float cursorLens = 0.;
  if (uPointerInfluence > 0. && uCursorMovesBeam < 1.)
    cursorLens = uPointerInfluence * (1. - uCursorMovesBeam)
      * gaussian((uv.x - uPointer.x) * uVirtualWidth / 394., .5);
  float localReflection = gaussian(rowPosition - localAnchor, .42);
  float sourceLight = .78 + .17 * edgeResponse + .14 * singleStem
    + .13 * localReflection + .25 * lightPass
    + .08 * edgeResponse * surfaceFacing + .6 * entryStrength
    + cursorLens * (.28 + .18 * edgeResponse);
  sourceLight *= 1. + .70 * openingBrightness;
  // A soft cap keeps the white core bright without a flat rectangular plateau.
  float over = sourceLight - 1.75;
  sourceLight = .5 * (sourceLight + 1.75 - sqrt(over * over + .01)) * uIntensity;
  sourceLight *= mix(1., ignition, .72);
  // Each glass shape redirects the grazing light at its own edges. The broad
  // source remains shared, while the bright crossbar steps and curves through
  // the individual letters instead of drawing a ruler-straight strip.
  float bend = .022 * edgeResponse;
  float facetCurve = (.043 + .028 * entryGlint) * (nearRight - nearLeft)
    * (.7 + .3 * surfaceFacing);
  float bandY = .35 + .07 * glyphPosition + bend + facetCurve;
  float fixedPointerY = mix(uBeamPosition, uPointer.y, cursorSteering);
  float pointerY = clamp(fixedPointerY + bend * .7 + facetCurve * .5, .12, .88);
  // The cursor acts as a local lens: it pulls a smooth arc out of the ray,
  // while the refraction keeps flowing across the word. Full steering remains
  // an explicit opt-in mode.
  float pointerPull = clamp(uPointer.y - bandY, -.22, .22);
  float lineY = mix(bandY, pointerY, steering)
    + cursorLens * pointerPull * .7
    + openingWave * (1. - .5 * steering)
    + edgeResponse * openingSweep
    - .07 * nearRight * (1. - rightAnchor);
  // Keep the stem blotch slightly broad without washing out its light band.
  color *= 1. + .19 * openingBrightness
    * gaussian(beamY - lineY, .27 + .04 * stemFlow * openingEnvelope);

  // RGB rays separate by wavelength, then recombine into white. Their
  // changing separation produces cyan, gold, violet and peach in addition
  // to blue and amber, particularly along the O's outer edge.
  float dispersion = (.026 + .085 * edgeResponse)
    * sin(opticalFlow + entryShear + .95) * (1. + .35 * cursorLens)
    + .055 * cursorLens * pointerPull
    + .016 * openingEnergy;
  // Keep the original neutral reflection at its original width. Only its
  // chromatic part is replaced by a stretched profile; extending the colors
  // must not extend the white/gray light produced by overlapping wavelengths.
  float spectralY = beamY - lineY;
  float spectralCoverage = .25 + .75 * uDispersion;
  float violetModulation = edgeResponse * (.5 + .5 * sin(opticalFlow + entryShear - .9));
  vec4 originalSpectrum = spectralProfile(spectralY, dispersion, edgeResponse, violetModulation);
  // The default coverage samples the very same profile. Reuse it rather
  // than computing the four spectral Gaussians and warm hue mapping twice.
  vec4 extendedSpectrum = originalSpectrum;
  if (uDispersion != 1. && uColorIntensity > 0.)
    extendedSpectrum = spectralProfile(spectralY / spectralCoverage, dispersion, edgeResponse, violetModulation);
  float spectralLight = sourceLight * (.25 + .60 * edgeResponse);
  float originalAmount = clamp(originalSpectrum.a * spectralLight, 0., mix(.94, .72, uLightTheme));
  float extendedAmount = clamp(extendedSpectrum.a * spectralLight, 0., mix(.94, .72, uLightTheme));
  color = mix(color, originalSpectrum.rgb, originalAmount);
  color += spectralChroma(extendedSpectrum.rgb) * extendedAmount * uColorIntensity
    - spectralChroma(originalSpectrum.rgb) * originalAmount;
  float whiteBloom = gaussian(beamY - lineY, .058 + .026 * whiteEdge)
    * sourceLight * (.06 + .34 * whiteEdge + .12 * fineEdge)
    * (.72 + .28 * surfaceFacing) * ignition;
  float white = gaussian(beamY - lineY, .022 + .010 * whiteEdge)
    * sourceLight * (.025 + .38 * whiteEdge + .16 * fineEdge)
    * (.65 + .35 * surfaceFacing) * ignition;
  color = mix(color, beamTint(vec3(.96, .97, 1.)), clamp(whiteBloom * .33, 0., .50));
  color = mix(color, beamTint(vec3(1., .998, .97)), clamp(white * .9, 0., .70));
  float entrySheen = entryStrength * gaussian(beamY - lineY, .11)
    * (.06 + .13 * edgeResponse);
  color = mix(color, beamTint(vec3(1., .99, .965)), clamp(entrySheen, 0., .22));
  float sideGlint = (nearLeft + .55 * rightWhite) * gaussian(beamY - lineY, .14)
    * (.10 + .15 * surfaceFacing) * (lightPass + 1.15 * entryStrength)
    * ignition;
  color = mix(color, beamTint(vec3(.97, .975, .98)), clamp(sideGlint, 0., .38));
  float leftCore = pow(nearLeft, 2.2) * gaussian(beamY - lineY, .075) * .43;
  float rightCore = pow(rightWhite, 2.2) * gaussian(beamY - lineY, .10) * .25;
  float sideCore = (leftCore + rightCore) * uIntensity * ignition;
  color = mix(color, beamTint(vec3(.99, .995, 1.)), clamp(sideCore, 0., .91));

  // The blurred silhouette supplies a continuous normal and distance-like
  // falloff. One bevel follows every contour of every glyph, including the
  // rounded shoulders, without switching on at sampled pixel thresholds.
  float softLeft = texture(uGlowMask, uv - vec2(pixel.x * 3., 0.)).r;
  float softRight = texture(uGlowMask, uv + vec2(pixel.x * 3., 0.)).r;
  float softUp = texture(uGlowMask, uv + vec2(0., pixel.y * 3.)).r;
  float softDown = texture(uGlowMask, uv - vec2(0., pixel.y * 3.)).r;
  vec2 softGradient = vec2(softLeft - softRight, softDown - softUp);
  vec2 softNormal = softGradient / max(length(softGradient), .0001);
  float topFacingSoft = max(0., softNormal.y);
  float bottomFacingSoft = max(0., -softNormal.y);
  float sideFacingSoft = abs(softNormal.x);
  float innerBevel = alpha * pow(max(0., 1. - softMask), 1.05);
  float bevelGain = .05 + (.22 + .08 * edgeResponse) * topFacingSoft
    + .07 * sideFacingSoft + .13 * bottomFacingSoft;
  float openingIncidence = 1. + .27 * openingBrightness;
  color += innerBevel * bevelGain * (.86 + .22 * lightPass)
    * openingIncidence
    * vec3(.86, .94, 1.);
  // The brightest part of the bevel sits just inside the glass boundary.
  // This broader shoulder carries light into the letter instead of drawing
  // a hard white line on the silhouette.
  float innerRidge = alpha * gaussian(softMask - .64, .10);
  float ridgeGain = .17 * topFacingSoft + .09 * sideFacingSoft
    + .11 * bottomFacingSoft;
  color += innerRidge * ridgeGain * (.92 + .16 * lightPass)
    * openingIncidence
    * vec3(.82, .91, 1.);
  // A thin directional bevel replaces the uniform neon outline.
  float up = maskAt(uv + vec2(0., pixel.y * 2.));
  float down = maskAt(uv - vec2(0., pixel.y * 2.));
  float left = maskAt(uv - vec2(pixel.x * 2., 0.));
  float right = maskAt(uv + vec2(pixel.x * 2., 0.));
  float topEdge = max(0., down - up) * alpha;
  float bottomEdge = max(0., up - down) * alpha;
  float sideEdge = abs(right - left) * alpha;
  float edge = clamp(topEdge * .72 + bottomEdge * .36 + sideEdge * .70, 0., 1.);
  float rimIncidence = gaussian(beamY - lineY - dispersion * .16, .074);
  float ridgeLight = (fineLeft + fineRight * .5)
    * gaussian(beamY - lineY, .075)
    * sourceLight * (.42 + .10 * localGlint) * ignition;
  color = mix(color, vec3(1., .995, .985), clamp(ridgeLight, 0., .55));
  float rimSpark = rimIncidence * sourceLight
    * (.72 + .28 * surfaceFacing + .42 * localGlint) * ignition;
  float edgeLight = clamp(.11 + .16 * lightPass + .76 * rimSpark
    + .16 * entryStrength * rimIncidence, 0., .87);
  vec3 rimBase = mix(vec3(.71, .73, .77), vec3(.42, .46, .51), uLightTheme);
  vec3 rimColor = mix(rimBase, vec3(1., .995, .975),
    clamp((rimIncidence * 1.8 + .25 * entryStrength)
      * (1. - .23 * nearLeft - .52 * rightAnchor * nearRight), 0., 1.));
  color = mix(color, rimColor, edge * edgeLight);
  color += topEdge * (.025 + .012 * edgeResponse)
    * vec3(.86, .94, 1.);
  // Keep the thin contour visible without clipping its side highlight to a
  // solid white patch. The color wash beneath it can remain much longer.
  color *= 1. - (.035 + .035 * rightAnchor) * edgeResponse
    * gaussian(beamY - lineY, .16);
  // The narrow lower highlight follows the actual contour of every glyph.
  // It remains part of the same inner bevel on straight and curved bases.
  float lowerRim = bottomEdge * (.30 + .10 * lightPass) * uIntensity;
  color = mix(color, beamTint(vec3(.99, .995, 1.)), clamp(lowerRim, 0., .44));
  // The refracted light belongs to the glass. Keep the surrounding black
  // transparent so the bright falloff stays inside each silhouette.
  outColor = vec4(color, alpha);
}`;function WS(e,t,n){let a=e.createShader(t);return a?(e.shaderSource(a,n),e.compileShader(a),e.getShaderParameter(a,e.COMPILE_STATUS)?a:(e.deleteShader(a),null)):null}function qA(e,t,n){let a=t*n,i=new Uint8Array(a),r=new Int32Array(Math.min(a,2*(t+n))),o=0,l=0,s=(c,u)=>{let d=u*t+c;if(!(i[d]||e[d*4+3]>=128)){if(i[d]=2,l===r.length){let f=new Int32Array(Math.min(a,r.length*2));f.set(r),r=f}r[l++]=d}};for(let c=0;c<t;c++)s(c,0),s(c,n-1);for(let c=1;c<n-1;c++)s(0,c),s(t-1,c);for(;o<l;){let c=r[o++];if(i[c]===1)continue;let u=Math.floor(c/t),d=u*t,f=d+t,h=c;for(;h>d&&i[h-1]!==1&&e[(h-1)*4+3]<128;)h--;let g=!1,p=!1;for(let y=h;y<f&&i[y]!==1&&e[y*4+3]<128;y++){if(i[y]=1,u>0){let m=y-t,b=i[m]!==1&&e[m*4+3]<128;b&&!g&&s(y-d,u-1),g=b}if(u+1<n){let m=y+t,b=i[m]!==1&&e[m*4+3]<128;b&&!p&&s(y-d,u+1),p=b}}}return i}function kl(){let e=null,t,n=[0,0,0,0];return(a="auto")=>{if(a===t||(t=a,n=[0,0,0,0],!a.trim()||a.trim().toLowerCase()==="auto"))return n;if(!e){let o=document.createElement("canvas");o.width=o.height=1,e=o.getContext("2d",{willReadFrequently:!0})}if(!e)return n;e.fillStyle="#000000",e.fillStyle=a;let i=e.fillStyle;if(e.fillStyle="#ffffff",e.fillStyle=a,e.fillStyle!==i)return n;e.clearRect(0,0,1,1),e.fillRect(0,0,1,1);let r=e.getImageData(0,0,1,1).data;return n=[r[0]/255,r[1]/255,r[2]/255,r[3]/255],n}}function XA(e,t){switch(t){case"power4.out":return 1-(1-e)**5;case"power3.out":return 1-(1-e)**4;case"power2.out":return 1-(1-e)**3;case"power1.out":return 1-(1-e)**2;case"expo.out":return 1-2**(-10*e)*(1-e)-(1-e)**6*e;case"sine.out":return Math.sin(e*Math.PI/2);case"sine.inOut":return(1-Math.cos(e*Math.PI))/2;case"none":return e;default:return 1-(1-e)**5}}function YS(e,t,n,a,i,r=0,o=0){let l=e.getContext("webgl2",{alpha:!0,antialias:!1,premultipliedAlpha:!1});if(!l)return null;let s=l,c=WS(s,s.VERTEX_SHADER,NA),u=WS(s,s.FRAGMENT_SHADER,HA),d=s.createProgram(),f=s.createBuffer(),h=s.createTexture(),g=s.createTexture(),p=!1;if(!c||!u||!d||!f||!h||!g||(s.attachShader(d,c),s.attachShader(d,u),s.linkProgram(d),!s.getProgramParameter(d,s.LINK_STATUS)))return ce(),null;s.useProgram(d),s.bindBuffer(s.ARRAY_BUFFER,f),s.bufferData(s.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),s.STATIC_DRAW);let y=s.getAttribLocation(d,"aPosition");s.enableVertexAttribArray(y),s.vertexAttribPointer(y,2,s.FLOAT,!1,0,0),s.activeTexture(s.TEXTURE1),s.bindTexture(s.TEXTURE_2D,h),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!0),s.uniform1i(s.getUniformLocation(d,"uMask"),1),s.activeTexture(s.TEXTURE2),s.bindTexture(s.TEXTURE_2D,g),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),s.uniform1i(s.getUniformLocation(d,"uGlowMask"),2);let m=Array.from(t),b=Math.max(1,m.length*394),v=we=>{let Te=s.getUniformLocation(d,we),se;return Ce=>{Ce!==se&&(s.uniform1f(Te,Ce),se=Ce)}},S=we=>{let Te=s.getUniformLocation(d,we),se;return Ce=>{Ce!==se&&(s.uniform4fv(Te,Ce),se=Ce)}},x=s.getUniformLocation(d,"uResolution"),T=v("uTime"),w=v("uDuration"),E=v("uOpeningDuration"),M=v("uLiftFlow"),A=v("uRevealGlyph"),G=v("uRevealLift"),C=v("uBeamFollowsLift"),B=v("uIntensity"),k=v("uDispersion"),F=v("uColorIntensity"),Y=v("uBeamPosition"),H=v("uFixedBeam"),K=s.getUniformLocation(d,"uPointer"),oe,I,N=v("uPointerInfluence"),le=v("uCursorMovesBeam"),$=v("uLightTheme"),D=S("uTopColor"),Q=S("uBottomColor"),de=S("uBeamColor"),te=kl(),W=S("uSpectrumWarmColor"),Z=kl(),R=S("uSpectrumMiddleColor"),q=kl(),L=S("uSpectrumCoolColor"),U=kl(),P=kl(),re=kl();s.uniform1f(s.getUniformLocation(d,"uVirtualWidth"),b),s.uniform1f(s.getUniformLocation(d,"uGlyphCount"),m.length);let pe=[],ye=0,ee=0;function ne(we,Te,se,Ce,Ae=0,ze=0){p||we===t&&Te===n&&se===a&&Ce===i&&Ae===r&&ze===o||(t=we,n=Te,a=se,i=Ce,r=Ae,o=ze,m=Array.from(t),b=Math.max(1,m.length*394),ye=ee=0,s.useProgram(d),s.uniform1f(s.getUniformLocation(d,"uVirtualWidth"),b),s.uniform1f(s.getUniformLocation(d,"uGlyphCount"),m.length))}function be(we=!1){if(p||s.isContextLost())return;let Te=e.clientWidth,se=e.clientHeight;if(!Te||!se)return;let Ce=Math.min(2,window.devicePixelRatio||1),Ae=Math.max(1,Math.round(Te*Ce)),ze=Math.max(1,Math.round(se*Ce));if(!we&&ye===Ae&&ee===ze&&e.width===Ae&&e.height===ze)return;e.width!==Ae&&(e.width=Ae),e.height!==ze&&(e.height=ze);let X=document.createElement("canvas");X.width=Ae,X.height=ze;let z=X.getContext("2d",{willReadFrequently:!0});if(!z)return;z.scale(Ae/b,ze/318),z.fillStyle="#fff",z.font=`${a} 342px ${n}`,z.fontKerning="normal",z.letterSpacing=i;let me=z.measureText(t),j=z.measureText("H").actualBoundingBoxAscent,ge=Math.max(j,me.actualBoundingBoxAscent),xe=Math.max(0,me.actualBoundingBoxDescent),Me=(ge+xe)*(Number.isFinite(r)?Math.max(0,Math.min(6,r)):0)/100,fe=(ge+xe)*(Number.isFinite(o)?Math.max(0,Math.min(8,o)):0)/100;z.strokeStyle="#fff",z.lineJoin="miter",z.miterLimit=10,z.lineWidth=Me*2;let Fe=278/Math.max(1,ge+xe+Me*2),ae=20+(ge+Me)*Fe,Oe=me.actualBoundingBoxLeft+me.actualBoundingBoxRight+Me*2,Be=(b-60)/Math.max(1,Oe),ue=30+(me.actualBoundingBoxLeft+Me)*Be,Re=z.createImageData(Ae,ze),_e=Re.data,ke=new Uint8Array(Ae*ze),Ve=b/(Ae*394)*510,je=Math.max(2,Math.round(ze*.055)),Ze=[],rt="";for(let De=0;De<m.length;De++){let Pe=m[De],He=Pe==="C"||Pe==="G"||Pe==="c"||Pe==="g"||Pe==="E"||Pe==="F",qe=/[IiTtLl1]/.test(Pe);rt+=Pe;let Xe=z.measureText(Pe),nt=z.measureText(rt).width-Xe.width;z.clearRect(0,0,b,318),z.save(),z.translate(ue+nt*Be,ae),z.scale(Be,Fe),Me>0&&z.strokeText(Pe,0,0),z.fillText(Pe,0,0),z.restore();let st=Math.max(0,Math.min(Ae-1,Math.floor((ue+(nt-Xe.actualBoundingBoxLeft-Me*10)*Be)*Ae/b)-2)),pt=Math.min(Ae,Math.ceil((ue+(nt+Xe.actualBoundingBoxRight+Me*10)*Be)*Ae/b)+2),yt=Math.max(1,pt-st),$t=z.getImageData(st,0,yt,ze).data;IS($t,yt,ze,fe*Be*Ae/b,fe*Fe*ze/318);let kt=new Int32Array(ze).fill(-1),cn=new Int32Array(ze).fill(-1),ht=Ae,wt=-1,Se=ze,_=-1;for(let O=0;O<ze;O++){for(let V=0;V<yt;V++){if($t[(O*yt+V)*4+3]===0)continue;let ie=st+V;kt[O]<0&&(kt[O]=ie),cn[O]=ie,ht=Math.min(ht,ie),wt=Math.max(wt,ie)}kt[O]>=0&&(Se=Math.min(Se,O),_=O)}Ze.push({left:ht,right:wt,top:Se,bottom:_});for(let O=0;O<ze;O++){if(kt[O]<0)continue;let V=0,ie=0,J=0;for(let Ge=-je;Ge<=je;Ge++){let Le=O+Ge;if(Le<0||Le>=ze||kt[Le]<0)continue;let Ue=je+1-Math.abs(Ge);V+=kt[Le]*Ue,ie+=cn[Le]*Ue,J+=Ue}V/=J,ie/=J;for(let Ge=kt[O];Ge<=cn[O];Ge++){let Le=(O*Ae+Ge)*4,Ue=$t[(O*yt+Ge-st)*4+3];Ue<=_e[Le+3]||(_e[Le]=Math.min(255,Math.round(Math.max(0,Ge-V)*Ve)),_e[Le+1]=Math.min(255,Math.round(Math.max(0,ie-Ge)*Ve)),_e[Le+2]=Math.round(De/Math.max(1,m.length-1)*255),_e[Le+3]=Ue,ke[O*Ae+Ge]=He?Math.round(Ue*(.5+.5*(Ge-ht)/Math.max(1,wt-ht))):qe?Math.round(Ue*.28):0)}}}let it=qA(_e,Ae,ze);z.putImageData(Re,0,0);let We=document.createElement("canvas");We.width=Ae,We.height=ze;let Je=We.getContext("2d");if(!Je)return;Je.filter=`blur(${Math.max(2,Math.round(ze*.018))}px)`,Je.drawImage(X,0,0);let mt=Je.getImageData(0,0,Ae,ze),ve=mt.data;for(let De=0;De<Ae*ze;De++)ve[De*4]=ve[De*4+3],ve[De*4+1]=it[De]*255,ve[De*4+2]=ke[De],ve[De*4+3]=255;Je.filter="none",Je.putImageData(mt,0,0),s.activeTexture(s.TEXTURE1),s.bindTexture(s.TEXTURE_2D,h),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,s.RGBA,s.UNSIGNED_BYTE,X),s.activeTexture(s.TEXTURE2),s.bindTexture(s.TEXTURE_2D,g),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,s.RGBA,s.UNSIGNED_BYTE,We),s.viewport(0,0,Ae,ze),s.uniform2f(x,Ae,ze),pe=Ze,ye=Ae,ee=ze}function he(we,Te,se,Ce,Ae,ze,X,z,me,j,ge,xe,Me,fe,Fe,ae,Oe="auto",Be="auto",ue=1,Re=1,_e="auto",ke="auto",Ve="auto",je="auto"){if(p||!e.width||!e.height||s.isContextLost())return;s.useProgram(d),T(we),w(Te),E(Number.isFinite(se)?Math.max(2.1,Math.min(12,se)):4.9),M(Number.isFinite(xe)?1:0),B(Ce),k(Number.isFinite(ue)?Math.max(0,Math.min(3,ue)):1),F(Number.isFinite(Re)?Math.max(0,Math.min(2,Re)):1),Y(Number.isFinite(Ae)?Math.max(0,Math.min(1,Ae)):.5),H(ze?1:0),(X!==oe||z!==I)&&(s.uniform2f(K,X,z),oe=X,I=z),N(me),le(j?1:0),$(ge),D(P(Oe)),Q(re(Be)),de(te(_e)),W(Z(ke)),R(q(Ve)),L(U(je)),C(ae?1:0);let Ze=Number.isFinite(Me)?Math.max(.2,Math.min(5,Me)):1.75,rt=Number.isFinite(fe)?Math.max(0,Math.min(1,fe)):.55,it=m.length>1?Math.min(rt,Ze-.1):0,We=Ze-it;if(xe>=Ze){A(-1),G(0),s.drawArrays(s.TRIANGLE_STRIP,0,4);return}s.clearColor(0,0,0,0),s.clear(s.COLOR_BUFFER_BIT),s.enable(s.SCISSOR_TEST);for(let Je=0;Je<pe.length;Je++){let{left:mt,right:ve,top:De,bottom:Pe}=pe[Je];if(ve<mt)continue;let He=m.length>1?Je/(m.length-1)*it:0,qe=Math.max(0,Math.min(1,(xe-He)/We));if(qe===0)continue;let Xe=1-XA(qe,Fe),nt=Math.max(0,mt-3),st=Math.min(e.width,ve+4),pt=Math.max(0,Math.floor(De+Xe*e.height)-4),yt=Math.min(e.height,Math.ceil(Pe+Xe*e.height)+5);yt<=pt||(s.scissor(nt,e.height-yt,st-nt,yt-pt),A(Je),G(Xe),s.drawArrays(s.TRIANGLE_STRIP,0,4))}s.disable(s.SCISSOR_TEST)}function ce(){p||(p=!0,s.deleteTexture(h),s.deleteTexture(g),s.deleteBuffer(f),s.deleteProgram(d),s.deleteShader(c),s.deleteShader(u),e.isConnected===!1&&s.getExtension("WEBGL_lose_context")?.loseContext())}return{setTypography:ne,resize:be,render:he,dispose:ce}}var pu=Ye(vt(),1);function bp(e){return e*.35}function VS({text:e,theme:t="dark",topColor:n="auto",bottomColor:a="auto",beamColor:i="auto",spectrumWarmColor:r="auto",spectrumMiddleColor:o="auto",spectrumCoolColor:l="auto",reveal:s=!0,stagger:c=.55,liftDuration:u=1.75,ease:d="power4.out",beamFollowsLift:f=!1,animateBeam:h=!0,openingDuration:g=6.9,duration:p=13.2,intensity:y=1.2,dispersion:m=1,colorIntensity:b=1,beamPosition:v=.5,fixedBeam:S=!1,paused:x=!1,cursorMovesBeam:T=!1,fontSize:w="400px",fontFamily:E="'ReactDrops Square Display', 'Arial Black', sans-serif",fontWeight:M=900,letterSpacing:A="normal",extraBold:G=2.25,fontHeight:C=80,cornerRounding:B=1,className:k="",style:F,...Y}){let H=(0,Ea.useRef)(null),K=(0,Ea.useRef)(null),oe=(0,Ea.useRef)(()=>{}),[I,N]=(0,Ea.useState)({text:e,fontSize:w,fontFamily:E,fontWeight:M,letterSpacing:A,extraBold:G,fontHeight:C,cornerRounding:B});(0,Ea.useEffect)(()=>{if(e===I.text&&w===I.fontSize&&E===I.fontFamily&&M===I.fontWeight&&A===I.letterSpacing&&G===I.extraBold&&C===I.fontHeight&&B===I.cornerRounding)return;let W=window.setTimeout(()=>{N({text:e,fontSize:w,fontFamily:E,fontWeight:M,letterSpacing:A,extraBold:G,fontHeight:C,cornerRounding:B})},350);return()=>window.clearTimeout(W)},[e,w,E,M,A,G,C,B,I]);let le=(0,Ea.useRef)({theme:t,topColor:n,bottomColor:a,beamColor:i,spectrumWarmColor:r,spectrumMiddleColor:o,spectrumCoolColor:l,reveal:s,stagger:c,liftDuration:u,ease:d,beamFollowsLift:f,animateBeam:h,openingDuration:g,duration:p,intensity:y,dispersion:m,colorIntensity:b,beamPosition:v,fixedBeam:S,paused:x,cursorMovesBeam:T}),[$,D]=(0,Ea.useState)(!1);le.current={theme:t,topColor:n,bottomColor:a,beamColor:i,spectrumWarmColor:r,spectrumMiddleColor:o,spectrumCoolColor:l,reveal:s,stagger:c,liftDuration:u,ease:d,beamFollowsLift:f,animateBeam:h,openingDuration:g,duration:p,intensity:y,dispersion:m,colorIntensity:b,beamPosition:v,fixedBeam:S,paused:x,cursorMovesBeam:T};let Q=Array.from(I.text),de=Math.max(1,Q.length*394),te={...F,fontSize:I.fontSize,fontFamily:I.fontFamily,fontWeight:I.fontWeight,letterSpacing:I.letterSpacing,aspectRatio:`${de} / 318`,"--refracted-width":`${Q.length*1.28}em`};return(0,Ea.useEffect)(()=>{let{text:W,fontFamily:Z,fontWeight:R,letterSpacing:q,extraBold:L,fontHeight:U,cornerRounding:P}=I,re=H.current;if(!re)return;let pe=re.parentElement,ye=K.current??YS(re,W,String(Z),R,String(q),L,P);if(!ye){D(!0);return}K.current&&ye.setTypography(W,String(Z),R,String(q),L,P),K.current=ye,D(!1);let ee=window.matchMedia("(prefers-reduced-motion: reduce)"),ne=window.matchMedia("(prefers-color-scheme: dark)"),be=()=>{let ve=window.getComputedStyle(re).colorScheme.trim();return ve==="light"?!0:ve==="dark"?!1:!ne.matches},he=be(),ce=t==="light"||t==="auto"&&he?1:0,we=()=>{let ve=be();ve!==he&&(he=ve,le.current.theme==="auto"&&_e())},Te=()=>!!pe?.closest('[inert], [aria-hidden="true"]'),se=Te(),Ce=new MutationObserver(()=>{let ve=Te();ve||we(),ve!==se&&(se=ve,ve||Je(),_e())});for(let ve=re.parentElement;ve;ve=ve.parentElement)Ce.observe(ve,{attributes:!0,attributeFilter:["data-theme","class","style","inert","aria-hidden"]});ne.addEventListener("change",we);let Ae=0,ze=0,X=0,z=x?bp(p):0,me=h,j=0,ge=!1,xe=!0,Me=!document.fonts,fe={x:.5,y:.435,influence:0,targetX:.5,targetY:.435,targetInfluence:0},Fe=0,ae=0,Oe=!1,Be=ve=>{Fe=ve.clientX,ae=ve.clientY,Oe=!0,_e()},ue=()=>{Oe=!1,fe.targetInfluence=0,_e()};pe?.addEventListener("pointerenter",Be),pe?.addEventListener("pointermove",Be),pe?.addEventListener("pointerdown",Be),pe?.addEventListener("pointerleave",ue);let Re=ve=>{if(Ae=0,ge||Te()||!xe||document.hidden||!Me)return;if(Oe){Oe=!1;let Xa=re.getBoundingClientRect();Xa.width&&Xa.height&&(fe.targetX=Math.max(0,Math.min(1,(Fe-Xa.left)/Xa.width)),fe.targetY=Math.max(0,Math.min(1,(ae-Xa.top)/Xa.height)),fe.targetInfluence=1)}let{theme:De,topColor:Pe,bottomColor:He,beamColor:qe,spectrumWarmColor:Xe,spectrumMiddleColor:nt,spectrumCoolColor:st,reveal:pt,stagger:yt,liftDuration:$t,ease:kt,beamFollowsLift:cn,animateBeam:ht,openingDuration:wt,duration:Se,intensity:_,dispersion:O,colorIntensity:V,beamPosition:ie,fixedBeam:J,paused:Ge,cursorMovesBeam:Le}=le.current,Ue=X?Math.min(.05,Math.max(0,(ve-X)/1e3)):1/60;ht&&!me&&(z=Ge?bp(Se):0),me=ht,Me&&X&&ht&&!Ge&&!ee.matches&&document.visibilityState==="visible"&&(z+=Ue),Me&&X&&!ee.matches&&document.visibilityState==="visible"&&(j+=Ue),X=ve;let Ie=ee.matches?1:1-Math.exp(-Ue*20),ct=ee.matches?1:1-Math.exp(-Ue*(fe.targetInfluence>fe.influence?16:8));fe.x+=(fe.targetX-fe.x)*Ie,fe.y+=(fe.targetY-fe.y)*Ie,fe.influence+=(fe.targetInfluence-fe.influence)*ct,Math.abs(fe.targetX-fe.x)<1e-4&&(fe.x=fe.targetX),Math.abs(fe.targetY-fe.y)<1e-4&&(fe.y=fe.targetY),Math.abs(fe.targetInfluence-fe.influence)<1e-4&&(fe.influence=fe.targetInfluence);let at=De==="light"||De==="auto"&&he?1:0;ce+=(at-ce)*(ee.matches?1:1-Math.exp(-Ue*9)),Math.abs(at-ce)<1e-4&&(ce=at);let Tt=Number.isFinite(wt)?Math.max(2.1,Math.min(12,wt)):4.9,an=ht?ee.matches?bp(Se):pt?Math.min(z,Tt):z:Tt;Me&&ye.render(an,Se,wt,_,ie,J,fe.x,fe.y,fe.influence,Le,ce,ee.matches||!pt?1/0:j,$t,yt,kt,cn,Pe,He,O,V,qe,Xe,nt,st);let Ln=Number.isFinite($t)?Math.max(.2,Math.min(5,$t)):1.75,Dn=ht&&!Ge&&(!pt||z<Tt),Yn=pt&&j<Ln,Mu=fe.x!==fe.targetX||fe.y!==fe.targetY||fe.influence!==fe.targetInfluence;!ee.matches&&(Dn||Yn)||Mu||ce!==at?Ae=window.requestAnimationFrame(Re):X=0},_e=()=>{ge||Te()||!xe||document.hidden||!Me?(window.clearTimeout(it),window.cancelAnimationFrame(Ae),Ae=0,X=0):Ae||(Ae=window.requestAnimationFrame(Re))};oe.current=_e;let ke=typeof IntersectionObserver>"u"?null:new IntersectionObserver(([ve])=>{xe=ve.isIntersecting,_e()});ke?.observe(re),document.addEventListener("visibilitychange",_e),ee.addEventListener("change",_e);let Ve=!1,je=(ve=!1)=>{if(!ge&&!Te()&&Me){if(pe&&(!Ve||ve)){let De=document.createElement("canvas").getContext("2d");if(De){De.font=`${R} 342px ${Z}`,De.fontKerning="normal",De.letterSpacing=String(q);let Pe=De.measureText(W),He=Math.max(De.measureText("H").actualBoundingBoxAscent,Pe.actualBoundingBoxAscent)+Math.max(0,Pe.actualBoundingBoxDescent),qe=He*(Number.isFinite(L)?Math.max(0,Math.min(6,L)):0)/100,Xe=Math.max(1,Pe.actualBoundingBoxLeft+Pe.actualBoundingBoxRight+qe*2),nt=(de-60)*(He+qe*2)/Xe*318/278*(Number.isFinite(U)?Math.max(40,Math.min(100,U)):100)/100;pe.style.aspectRatio=`${de} / ${Math.max(1,nt)}`,Ve=!0}}We=`${re.clientWidth}x${re.clientHeight}`,ye.resize(ve),_e()}},Ze=String(Z).split(",").map(ve=>ve.trim().replace(/^['"]|['"]$/g,"").toLowerCase()),rt=ve=>{ve.fontfaces.some(De=>Ze.includes(De.family.replace(/^['"]|['"]$/g,"").toLowerCase()))&&Me&&(window.cancelAnimationFrame(ze),ze=window.requestAnimationFrame(()=>je(!0)))},it=0,We=`${re.clientWidth}x${re.clientHeight}`,Je=()=>{if(Te())return;let ve=`${re.clientWidth}x${re.clientHeight}`;ve!==We&&(We=ve,window.clearTimeout(it),it=window.setTimeout(()=>je(),120))},mt=typeof ResizeObserver>"u"?null:new ResizeObserver(Je);return mt?mt.observe(re):window.addEventListener("resize",Je),je(),_e(),document.fonts&&(document.fonts.addEventListener("loadingdone",rt),document.fonts.load(`${R} 342px ${Z}`,W).catch(()=>[]).then(async()=>{await document.fonts.ready,!ge&&(window.cancelAnimationFrame(ze),ze=window.requestAnimationFrame(()=>{ge||(Me=!0,je(!0),_e())}))})),()=>{ge=!0,oe.current=()=>{},window.cancelAnimationFrame(Ae),window.cancelAnimationFrame(ze),window.clearTimeout(it),document.fonts?.removeEventListener("loadingdone",rt),mt?.disconnect(),ke?.disconnect(),document.removeEventListener("visibilitychange",_e),ee.removeEventListener("change",_e),Ce.disconnect(),ne.removeEventListener("change",we),window.removeEventListener("resize",Je),pe?.removeEventListener("pointerenter",Be),pe?.removeEventListener("pointermove",Be),pe?.removeEventListener("pointerdown",Be),pe?.removeEventListener("pointerleave",ue)}},[I.text,I.fontFamily,I.fontWeight,I.letterSpacing,I.extraBold,I.fontHeight,I.cornerRounding]),(0,Ea.useEffect)(()=>()=>{K.current?.dispose(),K.current=null},[]),(0,Ea.useEffect)(()=>{oe.current()},[t,n,a,i,r,o,l,s,c,u,d,f,h,g,p,y,m,b,v,S,x,T]),(0,pu.jsxs)("span",{...Y,role:"img","aria-label":I.text,className:`refracted-text${k?` ${k}`:""}`,style:te,children:[(0,pu.jsx)("canvas",{ref:H,"aria-hidden":"true"}),$&&(0,pu.jsx)("span",{className:"refracted-text__fallback","aria-hidden":"true",children:I.text})]})}var Lt=Ye(fn(),1);var Ar=Ye(fn(),1),ui=Ye(vt(),1),ho="power4.out";function IA({text:e}){return(0,ui.jsx)(ui.Fragment,{children:Array.from(e).map((t,n)=>(0,ui.jsx)("span",{className:"showcase-pointer-cursor-char","data-char":!0,children:t===" "?" ":t},n))})}function jS({text:e,animation:t,reducedMotion:n,style:a}){let i=(0,Ar.useRef)(null),r=(0,Ar.useRef)(0),o=(0,Ar.useRef)(0),[l,s]=(0,Ar.useState)(()=>[{key:0,text:e,entering:!0}]),c=l[l.length-1],u=t!=="none"&&!n;if(c.text!==e){let d=++o.current;s(u?[{...c,entering:!1},{key:d,text:e,entering:!0}]:[{key:d,text:e,entering:!1}])}return(0,Ar.useLayoutEffect)(()=>{let d=i.current;if(!d)return;let f=d.querySelector('[data-layer="in"]'),h=d.querySelector('[data-layer="out"]'),g=r.current;qn.set(d,{clearProps:"width"});let p=d.getBoundingClientRect().width;r.current=p;let y=qn.context(()=>{if(!u)return;g&&Math.abs(g-p)>.5&&qn.fromTo(d,{width:g},{width:p,duration:.7,ease:ho,clearProps:"width"});let m=()=>s(b=>b.filter(v=>v.entering));if(t==="roll"){let b=f?.querySelectorAll("[data-char]")??[];qn.fromTo(b,{rotationX:-100,yPercent:70,opacity:0},{rotationX:0,yPercent:0,opacity:1,duration:.9,ease:ho,stagger:.028}),h&&qn.to(h.querySelectorAll("[data-char]"),{rotationX:100,yPercent:-70,opacity:0,duration:.6,ease:ho,stagger:.02,onComplete:m})}else if(t==="fade")f&&qn.fromTo(f,{opacity:0,scale:.82,filter:"blur(4px)"},{opacity:1,scale:1,filter:"blur(0px)",duration:.6,ease:ho}),h&&qn.to(h,{opacity:0,scale:1.08,filter:"blur(4px)",duration:.35,ease:ho,onComplete:m});else if(t==="masked-lift"){let b=f?.querySelector("[data-lift-line]");b&&qn.fromTo(b,{yPercent:110},{yPercent:0,duration:.9,ease:ho}),h&&qn.to(h,{yPercent:-110,duration:.6,ease:ho,onComplete:m})}},d);return()=>y.revert()},[c.key,t,u]),(0,ui.jsx)("span",{ref:i,className:"showcase-pointer-cursor-label",style:a,children:l.map(d=>{let f=d.entering||l.length===1?"in":"out";return(0,ui.jsx)("span",{className:"showcase-pointer-cursor-label-text","data-layer":f,"aria-hidden":f==="out"||void 0,children:u&&t==="masked-lift"&&f==="in"?(0,ui.jsx)("span",{className:"showcase-pointer-cursor-label-mask",children:(0,ui.jsx)("span",{"data-lift-line":!0,children:d.text})}):u&&t==="roll"?(0,ui.jsx)(IA,{text:d.text}):d.text},d.key)})})}function KS(e){let t=Math.min(1,Math.max(0,e));return t*t*t*(10+t*(6*t-15))}function QS(e){let t=e>>>0||1;return()=>(t^=t<<13,t^=t>>>17,t^=t<<5,(t>>>0)/4294967296)}function ZS(e){let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}var zl={reachTime:240,reachScale:150,maxReach:1500,curvature:1,overshoot:1,easing:"human",landingSpread:1,dragPace:1.45},WA={human:KS,"ease-in-out":e=>e<.5?4*e*e*e:1-(-2*e+2)**3/2,"ease-out":e=>1-(1-e)**3,linear:e=>e};function JS(e,t,n,a,i=1,r=zl){let o=t.x-e.x,l=t.y-e.y,s=Math.hypot(o,l);if(s<.5)return{duration:0,at:()=>t};let c=Math.max(18,n),u=Math.min(r.maxReach,(r.reachTime+r.reachScale*Math.log2(1+s/c))*i),d=o/s,f=l/s,h=WA[r.easing]??KS,p=(a()<.5?-1:1)*(.06+a()*.12)*s*r.curvature,y=.6+a()*.4,m=s>160?Math.min(12,s*.035)*y*r.overshoot:0,b={x:t.x+d*m,y:t.y+f*m},v={x:(e.x+b.x)/2-f*p,y:(e.y+b.y)/2+d*p},S=m>.01?.84:1;return{duration:u,at(x){if(x<S){let w=h(x/S),E=1-w;return{x:E*E*e.x+2*E*w*v.x+w*w*b.x,y:E*E*e.y+2*E*w*v.y+w*w*b.y}}if(S===1)return{...t};let T=h((x-S)/(1-S));return{x:b.x+(t.x-b.x)*T,y:b.y+(t.y-b.y)*T}}}}function $S(e,t){let n=e/1e3+t;return{x:Math.sin(n*1.3)*.6+Math.sin(n*2.9+1.7)*.3+Math.sin(n*.7+4.1)*.4,y:Math.sin(n*1.1+2.3)*.55+Math.sin(n*2.3+.4)*.3+Math.sin(n*.5)*.35}}function vp(e,t,n,a,i){let r=e-n,o=Math.exp(-a*i),l=(r+(t+a*r)*i)*o,s=(t-a*(t+a*r)*i)*o;return[n+l,s]}function ew(e){let t=e.trim().replace(/^#/,"");if(!/^[\da-f]{3}([\da-f]{3})?$/i.test(t))return"#ffffff";let n=t.length===3?[...t].map(r=>r+r).join(""):t,a=r=>{let o=parseInt(n.slice(r,r+2),16)/255;return o<=.03928?o/12.92:((o+.055)/1.055)**2.4};return 1.05/(.2126*a(0)+.7152*a(2)+.0722*a(4)+.05)>=2.2?"#ffffff":"#141414"}var Ma=Ye(vt(),1),Ol=class extends Error{},yp=new WeakMap;function tw(e,t){return typeof e=="number"?e:parseFloat(e)/100*t}var nw=(0,Lt.forwardRef)(function({cursors:t,children:n,playing:a=!0,loop:i=!0,loopDelay:r=1400,speed:o=1,labelAnimation:l="fade",showLabels:s=!0,clickEffect:c=!0,idleDrift:u=1.5,labelLag:d=.35,motion:f,trail:h=0,trailWidth:g=3,cursorSize:p=1,onCycle:y,onCursorPress:m,height:b,className:v="",style:S},x){let T=(0,Lt.useRef)(null),w=(0,Lt.useRef)(null),E=(0,Lt.useRef)(new Map),M=(0,Lt.useRef)(new Set),A=(0,Lt.useRef)({time:0,last:0,frame:0,visible:!0}),G={...zl,...f},C=(0,Lt.useRef)({playing:a,speed:o,clickEffect:c,idleDrift:u,labelLag:d,loop:i,loopDelay:r,rules:G,trail:h});C.current={playing:a,speed:o,clickEffect:c,idleDrift:u,labelLag:d,loop:i,loopDelay:r,rules:G,trail:h};let B=(0,Lt.useRef)(y);B.current=y;let k=(0,Lt.useRef)(m);k.current=m;let F=(0,Lt.useRef)(t);F.current=t;let[Y,H]=(0,Lt.useState)({}),[K,oe]=(0,Lt.useState)({}),[I,N]=(0,Lt.useState)(!1),le=(0,Lt.useRef)(!1);le.current=I;let[$,D]=(0,Lt.useState)(0);(0,Lt.useEffect)(()=>{let X=window.matchMedia("(prefers-reduced-motion: reduce)"),z=()=>N(X.matches);return z(),X.addEventListener("change",z),()=>X.removeEventListener("change",z)},[]);let Q=X=>{let z=E.current.get(X);if(!z){let me=E.current.size,j=ZS(X);z={id:X,index:me,position:{x:0,y:0},label:{x:0,y:0},labelVelocity:{x:0,y:0},drift:0,driftTarget:1,phase:j%1e3/37,visible:!1,pressed:!1,hovered:null,random:QS(j),element:null,trailElement:null,history:[],sayTimer:0,selections:[],marked:new Set},E.current.set(X,z)}return z},de=(X,z,me,j)=>{let ge=X.trailElement;if(!ge)return;let xe=C.current.trail,Me=X.history;if(xe>0&&X.visible&&!le.current){let ae=Me[Me.length-1];for((!ae||Math.abs(ae.x-z)>.3||Math.abs(ae.y-me)>.3)&&Me.push({x:z,y:me,t:j});Me.length&&j-Me[0].t>xe;)Me.shift()}else Me.length=0;let fe=ge.children,Fe=fe.length;for(let ae=0;ae<Fe;ae++){let Oe=j-xe*(Fe-ae)/Fe,Be=j-xe*(Fe-ae-1)/Fe,ue="";for(let Re=0;Re<Me.length;Re++){let _e=Me[Re],ke=Me[Re+1];if(!(_e.t<Oe&&!(ke&&ke.t>=Oe))){if(_e.t>Be)break;ue+=`${ue?"L":"M"}${_e.x.toFixed(1)} ${_e.y.toFixed(1)}`}}ae===Fe-1&&Me.length&&(ue+=`${ue?"L":"M"}${z.toFixed(1)} ${me.toFixed(1)}`),fe[ae].setAttribute("d",ue)}},te=X=>{let z=A.current,me=Math.min(.05,z.last?(X-z.last)/1e3:0);z.last=X;let j=C.current.playing&&z.visible,ge=j?me*1e3*C.current.speed:0;j&&(z.time+=ge);for(let fe of[...M.current])fe(z.time,ge)===!1&&M.current.delete(fe);let xe=70-52*Math.min(1,Math.max(0,C.current.labelLag)),Me=le.current?0:C.current.idleDrift;for(let fe of E.current.values()){let Fe=fe.element;if(!Fe)continue;fe.drift+=(fe.driftTarget-fe.drift)*Math.min(1,me*2.5);let ae=$S(z.time,fe.phase),Oe=fe.position.x+ae.x*Me*fe.drift,Be=fe.position.y+ae.y*Me*fe.drift;if(le.current)fe.label={x:Oe,y:Be},fe.labelVelocity={x:0,y:0};else{let[ue,Re]=vp(fe.label.x,fe.labelVelocity.x,Oe,xe,me),[_e,ke]=vp(fe.label.y,fe.labelVelocity.y,Be,xe,me);fe.label={x:ue,y:_e},fe.labelVelocity={x:Re,y:ke}}de(fe,Oe,Be,X),Fe.style.setProperty("--cursor-x",`${Oe.toFixed(2)}px`),Fe.style.setProperty("--cursor-y",`${Be.toFixed(2)}px`),Fe.style.setProperty("--label-dx",`${(fe.label.x-Oe).toFixed(2)}px`),Fe.style.setProperty("--label-dy",`${(fe.label.y-Be).toFixed(2)}px`)}z.frame=requestAnimationFrame(te)};(0,Lt.useEffect)(()=>{let X=A.current;X.last=0,X.frame=requestAnimationFrame(te);let z=T.current,me=z&&"IntersectionObserver"in window?new IntersectionObserver(([ge])=>{X.visible=ge.isIntersecting}):void 0;z&&me?.observe(z);let j=()=>{document.hidden?cancelAnimationFrame(X.frame):(X.last=0,cancelAnimationFrame(X.frame),X.frame=requestAnimationFrame(te))};return document.addEventListener("visibilitychange",j),()=>{cancelAnimationFrame(X.frame),me?.disconnect(),document.removeEventListener("visibilitychange",j)}},[]);let W=()=>T.current?.getBoundingClientRect()??new DOMRect,Z=X=>typeof X=="string"?T.current?.querySelector(X):X,R=(X,z,me=!0)=>{let j=W();if(typeof z=="object"&&!(z instanceof Element)&&!("target"in z))return{point:{x:tw(z.x,j.width),y:tw(z.y,j.height)},size:40,element:null};let ge=typeof z=="string"||z instanceof Element?{target:z}:z,xe=Z(ge.target);if(!xe)throw new Error(`ShowcasePointer: no element for ${String(ge.target)}`);let Me=xe.getBoundingClientRect(),fe=C.current.rules.landingSpread,Fe=ge.x??.5+(me?(X.random()-.5)*.28*fe:0),ae=ge.y??.5+(me?(X.random()-.5)*.24*fe:0);return{point:{x:Me.left-j.left+Me.width*Fe,y:Me.top-j.top+Me.height*ae},size:Math.min(Me.width,Me.height),element:xe}},q=(X,z,me,j=!0)=>new Promise((ge,xe)=>{if(X.cancelled)return xe(new Ol);if(z<=0||j&&le.current)return me(1),ge();let Me=-1;M.current.add(fe=>{if(X.cancelled)return xe(new Ol),!1;Me<0&&(Me=fe);let Fe=Math.min(1,(fe-Me)/z);try{me(Fe)}catch(ae){return xe(ae),!1}if(Fe>=1)return ge(),!1})}),L=(X,z)=>q(X,z,()=>{},!1),U=(X,z,me,j,ge={})=>{if(!T.current)return;let xe=W(),Me={bubbles:!0,cancelable:!0,composed:!0,clientX:xe.left+j.x,clientY:xe.top+j.y,view:window,...ge};for(let fe of me){let Fe=fe.startsWith("pointer"),ae=Fe&&"PointerEvent"in window?new PointerEvent(fe,{...Me,pointerId:9e3+X.index,pointerType:"mouse",isPrimary:!1,bubbles:!fe.endsWith("enter")&&!fe.endsWith("leave")}):Fe?null:new MouseEvent(fe,{...Me,bubbles:!fe.endsWith("enter")&&!fe.endsWith("leave")});ae&&z.dispatchEvent(ae)}},P=(X,z)=>{let me=W(),j=document.elementFromPoint(me.left+X.x,me.top+X.y);return j&&T.current?.contains(j)&&!w.current?.contains(j)?j:z},re=(X,z)=>{if(X.hovered===z)return;let me=X.hovered;if(me){let j=yp.get(me);j?.delete(X.id),j?.size||me.removeAttribute("data-cursor-hover"),U(X,me,["pointerout","pointerleave","mouseout","mouseleave"],X.position,{relatedTarget:z})}if(X.hovered=z,z){let j=yp.get(z)??new Set;j.add(X.id),yp.set(z,j),z.setAttribute("data-cursor-hover",X.id),z.style?.setProperty("--showcase-pointer-cursor-color",F.current.find(ge=>ge.id===X.id)?.color??""),U(X,z,["pointerover","pointerenter","mouseover","mouseenter"],X.position,{relatedTarget:me})}},pe=async(X,z,me,j,ge={})=>{let xe={...z.position},Me=JS(xe,me,j,z.random,ge.pace,C.current.rules);z.driftTarget=0,await q(X,ge.duration??Me.duration,fe=>{z.position=Me.at(fe),ge.onMove?.(z.position)}),z.position={...me},z.driftTarget=1},ye=X=>{let z=X.element;if(!z||!C.current.clickEffect)return;let me=z.querySelector(".showcase-pointer-cursor-arrow");if(le.current)return;me?.animate([{transform:"scale(1)"},{transform:"scale(0.82)",offset:.35},{transform:"scale(1)"}],{duration:320/C.current.speed,easing:"cubic-bezier(0.2, 0.8, 0.2, 1)"});let j=document.createElement("span");j.className="showcase-pointer-cursor-ripple",z.append(j),j.animate([{transform:"translate(-50%, -50%) scale(0.2)",opacity:.55},{transform:"translate(-50%, -50%) scale(1)",opacity:0}],{duration:620/C.current.speed,easing:"cubic-bezier(0.16, 1, 0.3, 1)"}).finished.finally(()=>j.remove())},ee=(X,z)=>{X.pressed=z,X.element?.toggleAttribute("data-pressed",z&&C.current.clickEffect)},ne=X=>F.current.find(z=>z.id===X.id)?.color??"#0d99ff",be=(X,z,me)=>{let j=W(),ge=[...z.getClientRects()].filter(xe=>xe.width>.5);me.replaceChildren(...ge.map(xe=>{let Me=document.createElement("span");return Me.className="showcase-pointer-cursor-highlight",Me.style.cssText=`left:${xe.left-j.left}px;top:${xe.top-j.top}px;width:${xe.width}px;height:${xe.height}px;--showcase-pointer-cursor-color:${ne(X)}`,Me}))},he=X=>{for(let z of X.selections)z.layer.remove();X.selections=[];for(let z of X.marked)z.removeAttribute("data-cursor-selected");X.marked.clear()},ce=async(X,z,me)=>{me&&(z.position=R(z,me,!1).point),z.label={...z.position},z.visible=!0,oe(j=>({...j,[z.id]:Math.abs(j[z.id]??0)+1})),await L(X,450)},we=async(X,z)=>{re(z,null),z.visible=!1,oe(me=>({...me,[z.id]:-Math.abs(me[z.id]??1)})),await L(X,300)},Te=async(X,z,me)=>{if(X.cancelled)throw new Ol;switch(!z.visible&&me.action!=="enter"&&me.action!=="wait"&&me.action!=="call"&&await ce(X,z),me.action){case"enter":return ce(X,z,me.at);case"leave":return we(X,z);case"wait":return L(X,me.duration);case"call":return me.run();case"clear":return he(z);case"say":{let j=me.text;H(xe=>({...xe,[z.id]:j}));let ge=++z.sayTimer;me.duration&&L(X,me.duration).then(()=>{z.sayTimer===ge&&H(xe=>({...xe,[z.id]:void 0}))}).catch(()=>{});return}case"move":{let{point:j,size:ge}=R(z,me.to);return re(z,null),pe(X,z,j,ge,me)}case"hover":case"click":{let{point:j,size:ge,element:xe}=R(z,me.target);if(await pe(X,z,j,ge,me),re(z,P(j,xe)),me.action==="hover")return;await L(X,120+z.random()*120);let Me=P(j,xe)??xe;if(!Me)return;ee(z,!0),Me.setAttribute("data-cursor-press",z.id),ye(z);try{await L(X,90)}finally{Me.removeAttribute("data-cursor-press"),ee(z,!1)}k.current?.({cursorId:z.id,target:Me});return}case"drag":{let j=R(z,me.from);await pe(X,z,j.point,j.size,me);let ge=P(j.point,j.element)??j.element;if(re(z,ge),await L(X,140),!ge)return;ee(z,!0),ge.setAttribute("data-cursor-press",z.id),U(z,ge,["pointerdown","mousedown"],j.point,{button:0,buttons:1}),await L(X,160);let xe=R(z,me.to);await pe(X,z,xe.point,Math.max(60,xe.size),{pace:C.current.rules.dragPace,onMove:Me=>U(z,ge,["pointermove","mousemove"],Me,{buttons:1})}),await L(X,120),U(z,ge,["pointerup","mouseup"],xe.point,{button:0}),ge.removeAttribute("data-cursor-press"),ee(z,!1);return}case"select":{let j=Z(me.target);if(!j)return;let ge=document.createTreeWalker(j,NodeFilter.SHOW_TEXT),xe=[];for(;ge.nextNode();)xe.push(ge.currentNode);let Me=xe.reduce((Ve,je)=>Ve+je.length,0),fe=Math.max(0,Math.min(Me,me.start??0)),Fe=Math.max(fe,Math.min(Me,me.end??Me)),ae=Ve=>{let je=Ve;for(let Ze of xe){if(je<=Ze.length)return[Ze,je];je-=Ze.length}return[xe[xe.length-1],xe[xe.length-1].length]},Oe=(Ve,je)=>{let Ze=document.createRange(),[rt,it]=ae(Ve),We=je==="start"?it:Math.max(0,it-1);Ze.setStart(rt,We),Ze.setEnd(rt,Math.min(rt.length,We+1));let Je=Ze.getBoundingClientRect(),mt=W();return{x:(je==="start"?Je.left:Je.right)-mt.left,y:Je.top-mt.top+Je.height*.62}},Be=Oe(fe,"start");await pe(X,z,Be,16),re(z,j),await L(X,120),ee(z,!0);let ue=document.createElement("div");ue.className="showcase-pointer-cursor-selection",w.current?.prepend(ue);let Re=document.createRange();Re.setStart(...ae(fe)),Re.setEnd(...ae(fe)),z.selections.push({range:Re,layer:ue});let _e=Array.from({length:Fe-fe},(Ve,je)=>Oe(fe+je+1,"end"));z.driftTarget=0;let ke=fe;await q(X,me.duration??Math.min(1800,260+(Fe-fe)*38),Ve=>{let Ze=(1-(1-Ve)**3)*_e.length,rt=Math.min(_e.length-1,Math.floor(Ze)),it=rt>0?_e[rt-1]:Be,We=_e[rt]??Be,Je=Ze-rt;z.position=Math.abs(We.y-it.y)>4&&Je<.5?it:{x:it.x+(We.x-it.x)*Je,y:it.y+(We.y-it.y)*Je};let mt=fe+Math.min(_e.length,Math.round(Ze));mt!==ke&&(ke=mt,Re.setEnd(...ae(mt)),be(z,Re,ue))}),Re.setEnd(...ae(Fe)),be(z,Re,ue),z.driftTarget=1,ee(z,!1);return}case"marquee":{let j=R(z,me.from,!1);await pe(X,z,j.point,30),re(z,null),await L(X,120),ee(z,!0);let ge=document.createElement("div");ge.className="showcase-pointer-cursor-marquee",ge.style.setProperty("--showcase-pointer-cursor-color",ne(z)),w.current?.prepend(ge);let xe=me.items?[...T.current?.querySelectorAll(me.items)??[]]:[],Me=R(z,me.to,!1),fe=Fe=>{let ae=Math.min(j.point.x,Fe.x),Oe=Math.min(j.point.y,Fe.y),Be=Math.abs(Fe.x-j.point.x),ue=Math.abs(Fe.y-j.point.y);ge.style.cssText+=`;left:${ae}px;top:${Oe}px;width:${Be}px;height:${ue}px`;let Re=W();for(let _e of xe){let ke=_e.getBoundingClientRect(),Ve=ke.right-Re.left>ae&&ke.left-Re.left<ae+Be&&ke.bottom-Re.top>Oe&&ke.top-Re.top<Oe+ue;Ve&&!z.marked.has(_e)?(z.marked.add(_e),_e.setAttribute("data-cursor-selected",z.id),_e.style?.setProperty("--showcase-pointer-cursor-color",ne(z))):!Ve&&z.marked.has(_e)&&(z.marked.delete(_e),_e.removeAttribute("data-cursor-selected"))}};fe(j.point),await pe(X,z,Me.point,80,{pace:C.current.rules.dragPace*.93,onMove:fe}),await L(X,160),ee(z,!1),await q(X,220,Fe=>{ge.style.opacity=String(1-Fe)}),ge.remove();return}case"type":{let j=Z(me.target);if(!(j instanceof HTMLInputElement||j instanceof HTMLTextAreaElement))return;let{point:ge,size:xe}=R(z,j);await pe(X,z,ge,xe),re(z,j),ye(z),j.setAttribute("data-cursor-focus",z.id),j.style.setProperty("--showcase-pointer-cursor-color",ne(z));let Me=Object.getPrototypeOf(j),fe=Object.getOwnPropertyDescriptor(Me,"value")?.set;for(let Fe of me.text)await L(X,(me.delay??70)*(.6+z.random()*.9)),fe?.call(j,j.value+Fe),j.dispatchEvent(new Event("input",{bubbles:!0}));await L(X,300),j.removeAttribute("data-cursor-focus");return}}},se=(X,z={cancelled:!1})=>{let me=Q(X),j=ge=>Te(z,me,ge);return{enter:ge=>j({action:"enter",at:ge}),leave:()=>j({action:"leave"}),moveTo:(ge,xe)=>j({action:"move",to:ge,...xe}),hover:(ge,xe)=>j({action:"hover",target:ge,...xe}),click:(ge,xe)=>j({action:"click",target:ge,...xe}),drag:(ge,xe,Me)=>j({action:"drag",from:ge,to:xe,...Me}),select:(ge,xe)=>j({action:"select",target:ge,...xe}),marquee:(ge,xe,Me)=>j({action:"marquee",from:ge,to:xe,...Me}),type:(ge,xe,Me)=>j({action:"type",target:ge,text:xe,delay:Me}),say:(ge,xe)=>j({action:"say",text:ge,duration:xe}),wait:ge=>j({action:"wait",duration:ge}),clear:()=>j({action:"clear"})}},Ce=(X,z,me)=>{let j=Q(X.id),ge=W();j.position=X.start?R(j,X.start,!1).point:{x:ge.width*((z+1)/(me+1)),y:ge.height*(.72+z%2*.1)},j.label={...j.position},j.labelVelocity={x:0,y:0}},Ae=()=>{for(let X of E.current.values())he(X),re(X,null),ee(X,!1),X.sayTimer++;H({})},ze=JSON.stringify(t.map(({id:X,start:z,script:me})=>({id:X,start:z,script:me})),(X,z)=>typeof Element<"u"&&z instanceof Element?"[element]":z);return(0,Lt.useLayoutEffect)(()=>{if(!T.current)return;let X={cancelled:!1},z=F.current;return Ae(),z.forEach((j,ge)=>{Ce(j,ge,z.length),Q(j.id).visible=!j.script?.length||j.script[0].action!=="enter"}),oe(Object.fromEntries(z.map(j=>[j.id,Q(j.id).visible?1:0]))),(async()=>{for(;!X.cancelled;){if(await Promise.all(F.current.map(async ge=>{let xe=Q(ge.id);for(let Me of ge.script??[])await Te(X,xe,Me)})),!C.current.loop)return;await L(X,C.current.loopDelay),Ae(),B.current?.();let j=F.current;j.forEach((ge,xe)=>{let Me=Q(ge.id);ge.script?.[0]?.action==="enter"&&Me.visible&&(Me.visible=!1,oe(fe=>({...fe,[ge.id]:-Math.abs(fe[ge.id]??1)}))),Me.visible||Ce(ge,xe,j.length)}),await L(X,300)}})().catch(j=>{j instanceof Ol||console.error(j)}),()=>{X.cancelled=!0}},[ze,$]),(0,Lt.useEffect)(()=>{let X=T.current;if(!X||typeof ResizeObserver>"u")return;let z=new ResizeObserver(()=>{for(let me of E.current.values())for(let j of me.selections)be(me,j.range,j.layer)});return z.observe(X),()=>z.disconnect()},[]),(0,Lt.useEffect)(()=>()=>{for(let X of E.current.values())he(X),re(X,null)},[]),(0,Lt.useImperativeHandle)(x,()=>({cursor:X=>se(X),run:async(X,z)=>{let me={cancelled:!1};for(let j of z)await Te(me,Q(X),j)},restart:()=>D(X=>X+1)}),[]),(0,Ma.jsxs)("div",{ref:T,className:`showcase-pointer ${v}`.trim(),style:{...S,...b!==void 0?{height:b}:null},children:[n,(0,Ma.jsxs)("div",{ref:w,className:"showcase-pointer-overlay","aria-hidden":"true",children:[h>0&&t.map(X=>(0,Ma.jsx)("svg",{ref:z=>{Q(X.id).trailElement=z},className:"showcase-pointer-cursor-trail",style:{color:X.color},children:Array.from({length:8},(z,me)=>(0,Ma.jsx)("path",{strokeWidth:g*(.3+.7*(me+1)/8),strokeOpacity:.6*(me+1)/8},me))},`trail-${X.id}`)),t.map(X=>{let z=K[X.id]??0;return(0,Ma.jsx)("div",{ref:me=>{Q(X.id).element=me},className:"showcase-pointer-cursor","data-visible":z>0||void 0,style:{"--showcase-pointer-cursor-color":X.color,"--showcase-pointer-cursor-text":X.textColor??ew(X.color),"--showcase-pointer-cursor-scale":p},children:(0,Ma.jsxs)("div",{className:"showcase-pointer-cursor-body",children:[(0,Ma.jsxs)("svg",{className:"showcase-pointer-cursor-arrow",viewBox:"0 0 24 24",width:"28",height:"28",children:[(0,Ma.jsx)("path",{className:"showcase-pointer-cursor-arrow-edge",d:"M4.2 3.3 20.1 9.6 13.3 12.3 10.6 19.2Z"}),(0,Ma.jsx)("path",{className:"showcase-pointer-cursor-arrow-fill",d:"M4.2 3.3 20.1 9.6 13.3 12.3 10.6 19.2Z"})]}),s&&(0,Ma.jsx)("div",{className:"showcase-pointer-cursor-label-anchor",children:z!==0&&(0,Ma.jsx)(jS,{text:Y[X.id]??X.name,animation:l,reducedMotion:I},Math.abs(z))})]})},X.id)})]})]})});var Ne=Ye(fn(),1);var Jt=Ye(fn(),1);var gu=[768,48],xp=8,bu=64,aw=`#version 300 es
layout(location = 0) in vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`,Hf=`#version 300 es
precision highp float;

#define FILM_MAX ${3e3.toFixed(1)}
#define NOISE_PERIOD ${xp.toFixed(1)}
#define PI 3.14159265

uniform vec2 uResolution;      // drawing buffer, device pixels
uniform vec2 uCenter;          // bubble centre, device pixels from the bottom left
uniform float uRadius;         // short half side, device pixels
uniform vec2 uExtent;          // half size in radii (x >= 1 for a pill)
uniform float uCorner;         // corner radius in radii (1 is fully round)
uniform float uBevel;          // glass bevel width in radii
uniform vec4 uModeBasis;       // l=2 amplitude \xD7 (cos, sin) of twice its angle, l=3 \xD7 thrice its
uniform vec2 uSquash;          // press squash and stretch
uniform float uTime;
uniform float uFlow;           // film flow clock
uniform float uThickness;
uniform float uIridescence;
uniform float uOilOpacity;
uniform float uDrainage;
uniform float uSwirl;
uniform float uFilmScale;      // size of the film's colour bands
uniform float uReflectivity;
uniform float uMirage;
uniform float uSeeThrough;     // share of the covered bubbles seen through the film
uniform float uCoveredBend;    // how far they bend, relative to the backdrop's refraction
uniform bool uHasCovered;
uniform sampler2D uCovered;    // the backdrop with its bubbles in it
uniform float uFloorLight;
uniform float uReach;         // radius of the reflected surroundings, in radii
uniform float uRefraction;
uniform float uGlass;          // 0 soap film, 1 liquid glass
uniform float uDispersion;
uniform float uSeed;
uniform int uEnvironment;      // 0 studio, 1 window, 2 sky, 3 soft
uniform mat3 uEnvRotation;
// Interference reflectance precomputed over thickness (x, 0 to FILM_MAX nm)
// and the cosine of incidence (y): the spectral integral costs one lookup.
uniform sampler2D uFilmTable;
uniform mediump sampler3D uNoise;
uniform float uOilCoverage;    // share of the film that shows oil colours
uniform float uOilEdge;        // device px from the rim the oil reaches; 0 is everywhere
uniform float uOilLarge;       // 0 for small controls, 1 for large panels and bars
uniform float uClearCenter;    // where the oil fades, also drop the reflected haze
uniform vec4 uTint;            // CSS colour and opacity, applied under the film
uniform vec4 uSoapColor;       // film palette; resolved from tint when auto
uniform bool uCustomSoapPalette;
uniform vec4 uSoapPaletteRed;
uniform vec4 uSoapPaletteGold;
uniform vec4 uSoapPaletteGreen;
uniform vec4 uSoapPaletteCyan;
uniform vec4 uSoapPaletteBlue;
uniform vec4 uSoapPaletteViolet;
uniform vec4 uSoapShadeColor;  // darker faces, inner reflection and shade
uniform vec4 uSoapHighlightColor; // reflected room, bevel and window light
uniform bool uLightTheme;      // keep the original oil rendering in dark themes
uniform bool uWindowLight;     // the intro's window, along the top edge
uniform float uSpark;          // which small glint this bubble's window has, 0\u20131
uniform float uWindowSize;     // thickness of the window and its glint, 1 as drawn
uniform float uWindowIntensity;// brightness of the window and its twin
uniform int uWindowStyle;      // 0 runs along the edge, 1 the intro's bean as it first was
uniform float uWindowLength;   // how far the window runs, 1 as drawn
uniform float uWindowMargin;   // how far in from the edge it sits, 1 as drawn
uniform float uWindowBend;     // how closely it follows a long shape's curve, 0 straight to 1 the edge
uniform float uTopLength;      // how far the overhead light's highlight runs, 1 as drawn
uniform float uTopTail;        // how its far end thins to a point or stays blunt, 1 as drawn
uniform float uTopFade;        // how long the overhead light's highlight along a top edge fades
uniform float uWindowGradient; // how much the window fades towards its right end, 0.24 as drawn
uniform float uWindowWidth;    // thickness of the window band alone, 1 as drawn
uniform float uWindowHead;     // thickness of its thick left end against the rest, 1 as drawn
uniform float uWindowTail;     // thickness of its far end: low is pointed, high is blunt
uniform int uGlintShape;       // 0 auto, 1 dot, 2 dash, 3 pair, 4 none
uniform float uGlintSize;
uniform float uGlintIntensity;
uniform vec2 uGlintOffset;     // along the window and inwards, 0 as drawn
uniform bool uWindowTwin;      // the window's inverted twin on the far wall
uniform int uTwinShape;        // 0 arc, 1 crescent, 2 streak, 3 dot, 4 mirror
uniform bool uKeyLight;        // the room's key light (window, softbox or sun)
uniform bool uBottomShade;     // soft band on the far, lower wall
uniform vec4 uShadeColor;      // its straight RGBA colour; alpha below 0 follows the theme
uniform float uOilFade;        // 0\u20131 clears the middle of large panels, above 1 also narrows the rim band

uniform sampler2D uBackdrop;
uniform bool uHasBackdrop;
uniform vec2 uBackdropOrigin;  // bubble centre in backdrop UV
uniform vec2 uBackdropScale;   // one radius in backdrop UV
uniform vec2 uBackdropSize;    // texels

// A flat coloured layer under the bubble, such as a switch or slider track,
// in radii around the bubble centre: centre, half size, corner radius and the
// x where the fill ends. Thumbs refract it like any other backdrop.
uniform bool uHasLayer;
uniform vec4 uLayerRect;       // centre xy, half size zw
uniform float uLayerCorner;
uniform float uLayerFill;
uniform vec4 uLayerTrack;      // straight RGBA
uniform vec4 uLayerFrom;
uniform vec4 uLayerTo;


out vec4 outColor;

const float WATER = 1.333;

// ---------------------------------------------------------------- noise

// Gradient noise in [-1, 1], baked into a tiling 3D texture that repeats
// every NOISE_PERIOD units: one lookup instead of eight hashed gradients.
float noise(vec3 p) {
  return textureLod(uNoise, p / NOISE_PERIOD, 0.0).r * 2.0 - 1.0;
}

float fbm(vec3 p) {
  float sum = 0.0;
  float amplitude = 0.55;
  for (int i = 0; i < 3; i++) {
    sum += amplitude * noise(p);
    p = p * 2.03 + vec3(1.7, -3.1, 2.3);
    amplitude *= 0.5;
  }
  return sum;
}

vec3 rotateY(vec3 p, float a) {
  float c = cos(a), s = sin(a);
  return vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z);
}

// ---------------------------------------------------------------- film

// Thickness of the film at a point of the shell. Gravity drains water to the
// bottom, so the cap thins towards black film while the base stays thick and
// pale. Marangoni flow stirs the film into swirls that drift around the
// vertical axis and rise as thin patches.
float filmThickness(vec3 p, float scale, float seed) {
  float t = uFlow;
  float below = clamp(0.5 - 0.5 * p.y, 0.0, 1.0);
  float profile = mix(1.0, 0.18 + 1.9 * pow(below, 1.6), uDrainage);
  vec3 q = rotateY(p, t * 0.11 + seed) * (1.35 / uFilmScale) + vec3(seed * 3.1, -t * 0.06, uSeed);
  vec3 warp = vec3(noise(q + vec3(0.0, t * 0.05, 0.0)), noise(q + vec3(5.2, 1.3, -t * 0.04)),
                   noise(q + vec3(-3.7, 9.2, 2.8)));
  q += warp * (0.45 + 1.1 * uSwirl);
  // Bands stay roughly horizontal: gravity stratifies the film.
  float swirl = fbm(q * vec3(1.0, 1.0 + 1.6 * uDrainage, 1.0));
  float cells = noise(q * 3.1 + vec3(0.0, -t * 0.18, 0.0));
  float variation = swirl * (0.35 + 0.55 * uSwirl) + cells * 0.12 * uSwirl;
  return max(0.0, uThickness * scale * profile * (1.0 + variation));
}

// Reflectance of the film in linear sRGB. oil (0\u20131) is how much of the
// interference shows at this point; elsewhere the film reflects without
// colour, like clear water between oil slicks.
vec3 film(float thickness, float cosI, float oil) {
  cosI = clamp(cosI, 1e-4, 1.0);
  float sin2 = 1.0 - cosI * cosI;
  float cosT = sqrt(max(0.0, 1.0 - sin2 / (WATER * WATER)));
  float rs = (cosI - WATER * cosT) / (cosI + WATER * cosT);
  float rp = (WATER * cosI - cosT) / (WATER * cosI + cosT);
  float rs2 = rs * rs, rp2 = rp * rp;
  vec2 cell = vec2(${gu.join(".0, ")}.0);
  vec2 uv = (vec2(clamp(thickness / FILM_MAX, 0.0, 1.0), cosI) * (cell - 1.0) + 0.5) / cell;
  vec3 interference = textureLod(uFilmTable, uv, 0.0).rgb;
  float incoherent = 0.5 * (2.0 * rs2 / (1.0 + rs2) + 2.0 * rp2 / (1.0 + rp2));
  float strength = uIridescence * oil * uOilOpacity;
  vec3 colour = mix(vec3(incoherent), interference, clamp(strength, 0.0, 1.0));
  float luma = dot(colour, vec3(0.2126, 0.7152, 0.0722));
  colour = max(vec3(0.0), luma + (colour - luma) * max(1.0, strength));
  return min(colour * uReflectivity, vec3(1.0));
}

// Where the oil colours show. Coverage below 1 leaves clear film between
// broad slicks the size of the film's bands.
float oilMask(vec3 p, float seed) {
  if (uOilCoverage >= 0.999) return 1.0;
  vec3 q = rotateY(p, uFlow * 0.05 + seed) * (0.9 / uFilmScale) + vec3(uSeed * 1.3, -uFlow * 0.03, seed);
  float n = 0.5 + 0.5 * (noise(q) * 0.7 + noise(q * 2.1 + 4.2) * 0.3);
  float edge = 1.0 - uOilCoverage;
  return smoothstep(edge - 0.12, edge + 0.12, n);
}

// ---------------------------------------------------------------- lighting

float roundedRect(vec2 p, vec2 halfSize, float r) {
  vec2 d = abs(p) - halfSize + r;
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - r;
}

// A light panel seen in direction dir: axis is where it hangs, its plane is
// spanned by right and up, size is the gnomonic half extent.
float panel(vec3 dir, vec3 axis, vec2 size, float panes, float soft, float tail) {
  float facing = dot(dir, axis);
  if (facing <= 0.05) return 0.0;
  vec3 right = normalize(cross(vec3(0.0, 1.0, 0.0), axis));
  vec3 up = cross(axis, right);
  vec2 q = vec2(dot(dir, right), dot(dir, up)) / facing;
  // soft draws the panel's ends out sideways into a long, gentle falloff,
  // for diffusers whose light fades away; its top and bottom stay crisp.
  vec2 reach = size + vec2(soft * 0.6, 0.0);
  // tail narrows (below 1) or widens (above 1) the panel towards its ends,
  // so the highlight it lays along a top edge thins to a point or stays blunt.
  float taper = clamp((abs(q.x) - size.x * 0.3) / max(reach.x - size.x * 0.3, 1e-4), 0.0, 1.0);
  reach.y *= mix(1.0, tail, taper);
  float edge = roundedRect(q, reach, min(size.x, reach.y) * 0.18);
  float body = 1.0 - smoothstep(-0.02, 0.02, edge);
  if (soft > 0.0) {
    float beyond = clamp((abs(q.x) - (size.x - soft * 0.6)) / (soft * 1.2), 0.0, 1.0);
    body *= 1.0 - beyond * beyond * (3.0 - 2.0 * beyond);
  }
  if (panes > 0.0) {
    // Window bars between the panes.
    vec2 cell = (0.5 - abs(fract(q / size * panes * 0.5) - 0.5)) * size * 2.0 / panes;
    float bars = smoothstep(0.012, 0.022, min(cell.x, cell.y));
    body *= mix(1.0, bars, step(edge, -0.03));
    // Daylight is brighter towards the top of the window.
    body *= 0.75 + 0.35 * clamp(q.y / size.y, -1.0, 1.0);
  } else {
    body *= 0.85 + 0.15 * smoothstep(0.0, -0.25, edge);
  }
  return body;
}

// Radiance of the surroundings. Directions with z > 0 point at the room in
// front of the screen, where the lights are; z < 0 points behind the bubble.
vec3 environment(vec3 dir) {
  dir = uEnvRotation * dir;
  float up = dir.y;
  if (uEnvironment == 2) {
    vec3 zenith = vec3(0.12, 0.32, 0.85);
    vec3 horizon = vec3(0.78, 0.86, 0.98);
    vec3 ground = vec3(0.16, 0.2, 0.12);
    vec3 sky = mix(horizon, zenith, pow(clamp(up, 0.0, 1.0), 0.55));
    vec3 colour = up > 0.0 ? sky : mix(horizon * 0.55, ground, smoothstep(0.0, 0.25, -up));
    vec3 sun = normalize(vec3(-0.55, 0.62, 0.56));
    float s = max(dot(dir, sun), 0.0);
    if (uKeyLight) colour += vec3(1.0, 0.92, 0.78) * (pow(s, 900.0) * 40.0 + pow(s, 24.0) * 0.6);
    // Soft clouds.
    float cloud = smoothstep(0.1, 0.6, fbm(vec3(dir.xz / max(up, 0.08) * 0.9, 3.0)) + 0.1);
    colour = mix(colour, vec3(1.15), cloud * 0.55 * smoothstep(0.02, 0.2, up));
    return colour;
  }
  vec3 colour;
  if (uEnvironment == 3) {
    // A bright, diffuse room for light interfaces: pale walls and floor as
    // light as the page, so no dark line traces the lower rim, and a soft key
    // panel overhead.
    colour = mix(vec3(0.86, 0.87, 0.9), vec3(1.0, 1.0, 1.02), smoothstep(-0.7, 0.6, up));
    // The overhead panel is a broad diffuser: its light fades out towards
    // its border, so the long highlight it lays along a top edge does too.
    colour += vec3(1.4) * panel(dir, normalize(vec3(-0.3, 0.75, 0.6)), vec2(0.5 * uTopLength, 0.32), 0.0, uTopFade, uTopTail);
    // The mirror inner reflection turns this highlight round too, fainter,
    // along the bottom edge.
    if (uWindowLight && uWindowTwin && uTwinShape == 4)
      colour += vec3(0.6) * panel(dir, normalize(vec3(0.3, -0.75, 0.6)), vec2(0.5 * uTopLength, 0.32), 0.0, uTopFade, uTopTail);
    colour += vec3(0.5, 0.55, 0.65) * panel(dir, normalize(vec3(0.8, 0.1, 0.5)), vec2(0.08, 0.6), 0.0, 0.0, 1.0);
    // The bright window and its small companion that give bubbles their
    // crisp white highlights: radiant enough that even a thin film's few
    // percent of reflectance clips to white, with oil colours at the edges.
    if (uKeyLight) colour += vec3(48.0) * panel(dir, normalize(vec3(-0.6, 0.6, 0.53)), vec2(0.22, 0.16), 2.0, 0.0, 1.0);
    colour += vec3(28.0) * panel(dir, normalize(vec3(0.5, -0.38, 0.78)), vec2(0.08, 0.06), 0.0, 0.0, 1.0);
    return colour;
  }
  if (uEnvironment == 1) {
    // A bright room with one large window.
    colour = mix(vec3(0.22, 0.2, 0.19), vec3(0.42, 0.42, 0.44), smoothstep(-0.6, 0.8, up));
    colour = mix(colour, vec3(0.12, 0.1, 0.09), smoothstep(-0.1, -0.6, up));
    if (uKeyLight) colour += vec3(2.8, 2.95, 3.2) * panel(dir, normalize(vec3(-0.46, 0.4, 0.79)), vec2(0.36, 0.46), 2.0, 0.0, 1.0);
    colour += vec3(0.9, 0.85, 0.8) * panel(dir, normalize(vec3(0.82, 0.05, 0.35)), vec2(0.22, 0.6), 0.0, 0.0, 1.0);
    return colour;
  }
  // Studio: dark cyclorama, a large key softbox, a strip light and a kicker.
  colour = mix(vec3(0.018, 0.02, 0.026), vec3(0.06, 0.065, 0.08), smoothstep(-0.8, 0.9, up));
  if (uKeyLight) colour += vec3(4.0) * panel(dir, normalize(vec3(-0.5, 0.48, 0.72)), vec2(0.3, 0.24), 0.0, 0.0, 1.0);
  if (uKeyLight && uWindowLight && uWindowTwin && uTwinShape == 4)
    colour += vec3(1.6) * panel(dir, normalize(vec3(0.5, -0.48, 0.72)), vec2(0.3, 0.24), 0.0, 0.0, 1.0);
  colour += vec3(1.8, 1.9, 2.05) * panel(dir, normalize(vec3(0.7, 0.05, 0.71)), vec2(0.06, 0.55), 0.0, 0.0, 1.0);
  colour += uFloorLight * vec3(0.45, 0.5, 0.6) * panel(dir, normalize(vec3(0.1, -0.8, 0.3)), vec2(0.7, 0.2), 0.0, 0.0, 1.0);
  return colour;
}

vec3 toLinear(vec3 c) { return pow(c, vec3(2.2)); }

// Recolour an optical contribution without flattening its light/dark detail.
// A transparent palette is an exact no-op, preserving the original material.
vec3 soapPalette(vec3 source, vec4 palette) {
  float peak = max(max(source.r, source.g), source.b);
  return mix(source, toLinear(palette.rgb) * peak, palette.a);
}

// A soap film is a spectrum, not a painted fill. Grade its wavelengths with
// a gentle colour filter instead of replacing every pixel with the same hue.
// Even an opaque palette keeps every spectral channel and the moving bands.
vec3 soapSpectrum(vec3 source, vec4 palette) {
  if (palette.a <= 0.0) return source;
  vec3 colourFilter = mix(vec3(1.0), vec3(0.85) + 0.15 * toLinear(palette.rgb), palette.a);
  vec3 graded = source * colourFilter;
  float peak = max(max(source.r, source.g), source.b);
  float gradedPeak = max(max(graded.r, graded.g), graded.b);
  return graded * (peak / max(gradedPeak, 1e-5));
}

// Remap the existing spectral hue families, keeping the film's spatial
// bands and optical shading. Natural mode bypasses the palette exactly.
vec3 soapFilmPalette(vec3 source) {
  if (!uCustomSoapPalette) return soapSpectrum(source, uSoapColor);
  float peak = max(max(source.r, source.g), source.b);
  float low = min(min(source.r, source.g), source.b);
  float chroma = peak - low;
  if (chroma < 1e-5) return soapSpectrum(source, uSoapColor);
  float hue = source.r == peak ? (source.g - source.b) / chroma
            : source.g == peak ? 2.0 + (source.b - source.r) / chroma
            : 4.0 + (source.r - source.g) / chroma;
  hue = mod(hue + 6.0, 6.0);
  float t = fract(hue);
  vec4 palette = hue < 1.0 ? mix(uSoapPaletteRed, uSoapPaletteGold, t)
               : hue < 2.0 ? mix(uSoapPaletteGold, uSoapPaletteGreen, t)
               : hue < 3.0 ? mix(uSoapPaletteGreen, uSoapPaletteCyan, t)
               : hue < 4.0 ? mix(uSoapPaletteCyan, uSoapPaletteBlue, t)
               : hue < 5.0 ? mix(uSoapPaletteBlue, uSoapPaletteViolet, t)
               : mix(uSoapPaletteViolet, uSoapPaletteRed, t);
  vec3 chosen = toLinear(palette.rgb);
  vec3 mapped = mix(vec3(peak), chosen * peak, chroma / max(peak, 1e-5));
  return soapSpectrum(mix(source, mapped, palette.a), uSoapColor);
}

// What a ray from a point of the bubble sees. Rays heading into the page
// meet the things around the bubble, modelled as a dome of radius uReach
// standing on the page: a grazing reflection at the rim sees the page right
// behind it, and the reflection reaches further out towards the horizon.
// Texture lookups run after a per-pixel early exit, where implicit
// derivatives are undefined, so every lookup chooses its level explicitly:
// spread is how many radii of page one radius of shell sweeps over.
float backdropLod(float spread) {
  float texels = uBackdropScale.x * uBackdropSize.x / uRadius;
  return log2(max(texels * spread, 1.0));
}

vec3 radiance(vec3 origin, vec3 dir, float mirage, float spread) {
  vec3 room = environment(dir);
  if (!uHasBackdrop || dir.z > -0.005) return room;
  vec2 hit = origin.xy + dir.xy * uReach;
  vec2 uv = uBackdropOrigin + vec2(hit.x, -hit.y) * uBackdropScale;
  vec2 inside = step(vec2(0.0), uv) * step(uv, vec2(1.0));
  vec2 edge = min(uv, 1.0 - uv);
  float fade = inside.x * inside.y * smoothstep(0.0, 0.03, min(edge.x, edge.y));
  // Grazing rays meet the page far away and at a shallow angle.
  fade *= smoothstep(0.0, 0.2, -dir.z) * min(mirage, 1.0);
  vec3 page = toLinear(textureLod(uBackdrop, clamp(uv, 0.0, 1.0), backdropLod(spread)).rgb) *
              max(mirage, 1.0);
  return mix(room, page, clamp(fade, 0.0, 1.0));
}

// The layer at a point, premultiplied.
vec4 layerAt(vec2 xy) {
  if (!uHasLayer) return vec4(0.0);
  vec2 local = xy - uLayerRect.xy;
  float r = min(uLayerCorner, min(uLayerRect.z, uLayerRect.w));
  float edge = 0.75 / uRadius;
  float track = roundedRect(local, uLayerRect.zw, r);
  vec4 colour = uLayerTrack;
  float left = uLayerRect.x - uLayerRect.z;
  float fillHalf = max(0.0, 0.5 * (uLayerFill - left));
  // The fill is a pill of its own that ends in a round cap.
  float fill = roundedRect(xy - vec2(left + fillHalf, uLayerRect.y), vec2(fillHalf, uLayerRect.w),
                           min(r, fillHalf));
  float along = clamp((xy.x - left) / max(2.0 * uLayerRect.z, 1e-4), 0.0, 1.0);
  vec4 tint = mix(uLayerFrom, uLayerTo, along);
  colour = mix(colour, tint, clamp(0.5 - fill / edge, 0.0, 1.0) * step(1e-4, fillHalf));
  float a = colour.a * clamp(0.5 - track / edge, 0.0, 1.0);
  return vec4(colour.rgb * a, a);
}

vec3 pageThrough(vec2 xy) {
  vec2 uv = uBackdropOrigin + vec2(xy.x, -xy.y) * uBackdropScale;
  return toLinear(textureLod(uBackdrop, clamp(uv, 0.0, 1.0), backdropLod(1.0)).rgb);
}

// What lies behind a point of the bubble, in linear light. Over a captured
// backdrop it is opaque; over the live page only the layer is known, so the
// result is premultiplied with the layer's coverage as alpha.
vec4 behindAt(vec2 xy) {
  vec4 layer = layerAt(xy);
  vec3 tint = layer.a > 0.0 ? toLinear(layer.rgb / layer.a) : vec3(0.0);
  if (uHasBackdrop) return vec4(mix(pageThrough(xy), tint, layer.a), 1.0);
  return vec4(tint * layer.a, layer.a);
}

// ---------------------------------------------------------------- shape

// A point in the shape's rest frame, after undoing wobble and squash.
// The modes' cos(2(\u03B8 - a)) and cos(3(\u03B8 - b)) come from the direction's own
// double and triple angle, which need no atan or cos; at rest there is no
// wobble to undo.
vec2 restPoint(vec2 p) {
  p /= uSquash;
  if (uModeBasis == vec4(0.0)) return p;
  vec2 d = p * inversesqrt(max(dot(p, p), 1e-30));
  vec2 d2 = vec2(d.x * d.x - d.y * d.y, 2.0 * d.x * d.y);
  vec2 d3 = vec2(d2.x * d.x - d2.y * d.y, d2.y * d.x + d2.x * d.y);
  float wobble = 1.0 + dot(d2, uModeBasis.xy) + dot(d3, uModeBasis.zw);
  return p / wobble;
}

/* CUSTOM_OUTLINE */

// Signed distance to the outline, in radii, after wobble and squash.
float outline(vec2 p) {
  return /* OUTLINE_DISTANCE */ roundedRect(restPoint(p), uExtent, clamp(uCorner, 0.0, 1.0));
}

// A film stretched over a rounded frame bulges only as far in as its corner
// radius: a sphere for a circle, a pillow edge for a panel. Glass narrows
// that into a bevel.
float bevelWidth() {
  float soap = clamp(uCorner, 0.04, 1.0);
  return mix(soap, min(soap, clamp(uBevel, 0.04, 1.0)), uGlass);
}

float shellInset(float sdf) {
  return clamp(-sdf / bevelWidth(), 0.0, 1.0);
}

// Height of the shell across its edge, 0 at the rim and 1 where the face
// turns flat. A free film is a sphere (circular arc). Glass follows the
// squircle that liquid glass uses, flatter where it meets the face so the
// bevel reads thinner.
float profile(float x) {
  x = clamp(x, 0.0, 1.0);
  float circle = sqrt(max(0.0, 1.0 - (1.0 - x) * (1.0 - x)));
  float r = 1.0 - x;
  float squircle = sqrt(sqrt(max(0.0, 1.0 - r * r * r * r)));
  return mix(circle, squircle, uGlass);
}

float shellLift(float inset) {
  return bevelWidth() * profile(inset);
}

// Outward-facing normal of the shell: the profile's slope by central
// difference, turned into a tilt along the outline gradient.
vec3 shellNormal(float inset, vec2 gradient, float side) {
  float d = 0.002;
  float slope = (profile(inset + d) - profile(max(inset - d, 0.0))) / (inset + d - max(inset - d, 0.0));
  return normalize(vec3(gradient * slope, side));
}

// Blend the soap film towards a glass surface: Schlick Fresnel for n = 1.5
// carrying the film's colour variation as an oil coating.
vec3 surface(vec3 soap, float cosI) {
  if (uGlass <= 0.0) return soap;
  float fresnel = 0.04 + 0.96 * pow(1.0 - cosI, 5.0);
  float luma = dot(soap, vec3(0.2126, 0.7152, 0.0722));
  vec3 coated = max(vec3(0.0), fresnel * uReflectivity + (soap - luma) * 0.8);
  return min(mix(soap, coated, uGlass), vec3(1.0));
}

// The glint past the window, as a distance in its own units (about 0.09
// across): a dot, a short dash, a pair of dots, or none.
float glintShape(vec2 local, int shape) {
  if (shape == 1) return (length(local / vec2(0.09, 0.07)) - 1.0) * 0.07;
  if (shape == 2) {
    vec2 dash = vec2(clamp(local.x, -0.12, 0.08), 0.0);
    return length(local - dash) - mix(0.05, 0.03, (local.x + 0.12) / 0.2);
  }
  if (shape == 3) {
    vec2 second = local - vec2(0.15, 0.05);
    return min(length(local / vec2(0.07, 0.055)) - 1.0, length(second / vec2(0.045, 0.04)) - 1.0) * 0.05;
  }
  return 1.0;
}

// The window of the promo's intro bubbles, seen in a shape's top-left edge:
// a band with round ends set in from that edge and following it, with a
// small spark past its end. q is in radii, in the shape's rest frame; side
// is +1 for the window and -1 for its inverted twin on the far wall, which
// is seen through the film: blurred, without frame or glint.
// Returns its light and how far across the band the point lies.
vec2 windowLight(vec2 q, float rc, float pixel, float side) {
  // The mirror twin is the front window itself, turned round: it takes the
  // same shape, gradient and motion rather than the twin's blurred arc.
  bool twin = side < 0.0 && uTwinShape != 4;
  q *= side;
  // It follows the shape's own curve: an arc on a round bubble, a pill's
  // rounded end and then its top, a panel's corner.
  float depth = -roundedRect(q, uExtent, rc);
  float left = -uExtent.x;
  float straight = max(0.0, 2.0 * (uExtent.x - rc));
  // On a round bubble it spans the cartoon's arc, from 126 to 72 degrees.
  // On a long shape its tip reaches further round the rounded end, down
  // towards the left; a round bubble keeps the cartoon's arc.
  float elongated = clamp((uExtent.x / uExtent.y - 1.0) * 2.0, 0.0, 1.0);
  float from = left + mix(0.59, 0.5, elongated) * rc;
  float to = from + ((1.22 - 0.59) * rc + min(straight * 0.3, 1.2 * rc)) * uWindowLength;
  // Light moves along a glossy surface, not across it: as the room turns the
  // window slides along the edge, keeping to its curve, and draws in or out
  // a little; the twin, on the far wall, moves the other way.
  vec3 facing = uEnvRotation * vec3(0.0, 0.0, 1.0);
  float slide = -facing.x * 0.9 * rc * side;
  from += slide;
  to += slide;
  // The twin can take another shape: a thin crescent near the rim, a short
  // straight streak, or a soft dot.
  int style = twin ? uTwinShape : 0;
  // On a long shape the window keeps clear of the rim's curve: its depth is
  // partly measured from the straight top instead, so it bends less.
  float flatDepth = uExtent.y - q.y;
  float windowDepth = mix(depth, flatDepth, twin ? 0.0 : (1.0 - uWindowBend) * elongated);
  vec2 here = vec2(q.x, style == 2 ? flatDepth : windowDepth);
  float h = clamp((here.x - from) / max(to - from, 1e-4), 0.0, 1.0);
  // Set in a little further from the edge than the cartoon, for margin.
  float inward = facing.y * 0.15 * side;
  vec2 core = vec2(mix(from, to, h), (style == 1 ? 0.13 : twin ? 0.3 : 0.35 * uWindowMargin + inward) * rc);
  // Thick at the left, where it faces the light, thinner along the tail and
  // foreshortened at both ends, where the surface turns away.
  float ends = 1.0 - 0.25 * pow(abs(h * 2.0 - 1.0), 3.0);
  float halfWidth = (style == 1 ? 0.055 : style == 2 ? 0.07 : twin ? mix(0.17, 0.12, h)
      : mix(0.14 * uWindowHead, 0.1 * uWindowTail, h) * uWindowSize * uWindowWidth) * rc * ends;
  if (style == 3) {
    core = vec2(mix(from, to, 0.45), 0.3 * rc);
    halfWidth = 0.11 * rc;
  }
  float offset = length(here - core);
  float band = offset - halfWidth;
  // The small glint past the window. On auto it differs from bubble to
  // bubble: a dot, a short dash along the window, a pair of dots, or none.
  // Smaller than the cartoon's, so it does not read as a dot first.
  vec2 sparkAt = vec2(to + (0.22 + 0.3 * uGlintOffset.x) * rc, (0.4 + 0.15 * uGlintOffset.y) * rc);
  float sparkScale = 0.75 * rc * uWindowSize * uGlintSize;
  int sparkShape = uGlintShape != 0 ? uGlintShape
      : uSpark < 0.35 ? 1 : uSpark < 0.7 ? 2 : uSpark < 0.86 ? 3 : 4;
  float spark = glintShape((here - sparkAt) / sparkScale, sparkShape) * sparkScale;
  // Crisp towards the rim, where the surface turns away fast; melting
  // towards the middle of the face.
  float feather = max(pixel, (twin ? (style == 0 ? 0.09 : 0.05) : 0.03) * rc);
  float edge = feather * mix(1.0, 3.0, step(core.y, here.y));
  float shape = 1.0 - smoothstep(-edge, edge * 0.6, band);
  float across = clamp(offset / halfWidth, 0.0, 1.0);
  float glow = 1.0 - 0.28 * across * across;
  // A faint, soft frame bar part way along.
  float run = abs(h - 0.42) * (to - from) / rc;
  float bar = twin ? 1.0 : 1.0 - 0.15 * (1.0 - smoothstep(0.0, 0.05, run));
  // Towards its right end the window dims by the gradient: 0 keeps it even.
  float pane = shape * glow * bar * 0.92 * (1.0 - (twin ? 0.24 : uWindowGradient) * h);
  float glint = twin ? 0.0 : min(1.0, (1.0 - smoothstep(-feather * 0.6, feather * 0.6, spark)) * 0.6 * uGlintIntensity);
  return vec2(max(pane, glint), across);
}

// The window as it first was: the intro's bean and its round glint, drawn
// on a dome so it slides with the room and rides the wobble. The drawing is
// the original's, unchanged; only the circle it was drawn on is wrapped
// round the shape's real outline: round the top-left rounding by angle and
// along a straight top by distance, so on a round bubble it is exactly the
// original and on a pill it bends with the pill. Returns its light and how
// far across the bean the point lies.
vec2 bubbleWindow(vec2 rest, float rc, float pixel) {
  vec2 corner = vec2(-(uExtent.x - rc), uExtent.y - rc);
  vec2 fromCorner = rest - corner;
  // Round the rounding: angle about its centre and depth in from its rim.
  float angle = atan(fromCorner.y, fromCorner.x);
  float depth = 1.0 - length(fromCorner) / rc;
  // Over the straight part of the top: distance along it stands for angle,
  // and depth is measured down from the top edge.
  if (rest.x > corner.x && rest.x < uExtent.x - rc) {
    // Held at the bottom once past the bean, so it never comes round again.
    angle = max(0.5 * PI - (rest.x - corner.x) / rc, -0.5 * PI);
    depth = (uExtent.y - rest.y) / rc;
  }
  vec2 curve = (1.0 - depth) * vec2(cos(angle), sin(angle));
  const float flatness = 0.6;
  vec2 tilt = curve * flatness;
  vec3 dome = vec3(tilt, sqrt(max(0.0, 1.0 - dot(tilt, tilt))));
  vec3 ray = uEnvRotation * reflect(vec3(0.0, 0.0, -1.0), dome);
  vec2 u = ray.xy / max(ray.z + 1.0, 0.05) / flatness;
  float px = pixel / rc;
  vec2 d = u - vec2(-0.05, -0.22);
  // Length opens the arch about its middle; margin draws it inwards.
  float span = 0.15 * PI * uWindowLength;
  float radius = 0.8 - 0.12 * (uWindowMargin - 1.0);
  float a = clamp(atan(d.y, d.x), 0.55 * PI - span, 0.55 * PI + span);
  float toward = (a - (0.55 * PI - span)) / max(2.0 * span, 1e-4);
  float thick = 0.17 * uWindowSize * uWindowWidth * mix(uWindowTail, uWindowHead, toward);
  float offset = length(d - radius * vec2(cos(a), sin(a)));
  float arch = offset - thick;
  // Its glint is the original dot unless another shape is chosen; distance
  // moves it on round the arch and height in towards the middle.
  float sparkScale = uWindowSize * uGlintSize;
  vec2 sparkAt = vec2(0.5 + 0.25 * uGlintOffset.x, 0.42 - 0.12 * uGlintOffset.y);
  vec2 s = (u - sparkAt) / sparkScale;
  s = mat2(cos(0.6), -sin(0.6), sin(0.6), cos(0.6)) * s;
  float spark = glintShape(s, uGlintShape == 0 ? 1 : uGlintShape) * sparkScale;
  float feather = max(px, 0.04);
  float head = (a - (0.55 * PI - span)) / max(2.0 * span, 1e-4);
  // Towards its right end it dims by the gradient: 0 keeps it even.
  float window = (1.0 - smoothstep(-feather, feather, arch)) * 0.96 * (1.0 - uWindowGradient * 1.04 * (1.0 - head));
  float glint = min(1.0, (1.0 - smoothstep(-feather * 0.6, feather * 0.6, spark)) * 0.85 * uGlintIntensity);
  // Only near the top-left, inside the outline.
  float inside = 1.0 - smoothstep(0.95, 1.05, length(curve));
  return vec2(max(window, glint) * inside, clamp(offset / thick, 0.0, 1.0));
}

void main() {
  vec2 frag = gl_FragCoord.xy;
  vec2 p = (frag - uCenter) / uRadius;
  float pixel = 1.0 / uRadius;
  float sdf = outline(p);
  float coverage = clamp(0.5 - sdf / pixel, 0.0, 1.0);
  // Around the bubble only the layer is drawn, flat and unrefracted.
  vec4 outside = layerAt(p);
  if (coverage <= 0.0) {
    outColor = outside;
    return;
  }
  vec2 e = vec2(pixel * 0.75, 0.0);
  vec2 gradient = vec2(outline(p + e.xy) - outline(p - e.xy), outline(p + e.yx) - outline(p - e.yx));
  gradient /= max(length(gradient), 1e-5);
  // The shell is the dome over the outline: an exact sphere for a circle.
  // Towards liquid glass the dome becomes a slab with a flat face and the
  // curvature gathers into a bevel around the edge.
  float inset = shellInset(sdf);
  float lift = shellLift(inset);
  vec3 front = shellNormal(inset, gradient, 1.0);
  vec3 back = vec3(front.xy, -front.z);
  vec3 frontPoint = vec3(p, lift);
  vec3 backPoint = vec3(p, -lift);
  vec3 view = vec3(0.0, 0.0, -1.0);
  float cosI = max(front.z, 0.0);

  // Film colour at both walls of the shell; glass trades the film for the
  // Fresnel reflectance of a solid surface, keeping the film's hues as an
  // oily coating when Oil film is up.
  // On large panels and bars the oil gathers near the rim and the middle
  // stays clear; small controls keep it all over.
  float band = uOilEdge / max(1.0, uOilFade);
  float rimOil = uOilEdge > 0.0
      ? mix(1.0, 1.0 - smoothstep(band * 0.5, band * 1.5, -sdf * uRadius),
            uOilLarge * min(uOilFade, 1.0))
      : 1.0;
  float frontOil = oilMask(frontPoint, 0.0) * rimOil;
  vec3 naturalSoap = film(filmThickness(frontPoint, 1.0, 0.0), cosI, frontOil);
  vec3 frontSoap = soapFilmPalette(naturalSoap);
  float paletteBrightness = uCustomSoapPalette
      ? max(max(frontSoap.r, frontSoap.g), frontSoap.b) /
        max(max(max(naturalSoap.r, naturalSoap.g), naturalSoap.b), 1e-5)
      : 1.0;
  vec3 frontFilm = surface(frontSoap, cosI);
  vec3 backFilm = surface(soapFilmPalette(film(filmThickness(backPoint, 1.0, 0.0), cosI, oilMask(backPoint, 0.0) * rimOil)), cosI);
  // Clear centre also works on small controls and with Oil edge at zero.
  // A radius-relative window keeps the oily rim at every scale; large panels
  // retain their existing, narrower pixel-sized oil band.
  float clearRim = min(rimOil, 1.0 - smoothstep(0.12, 0.55, -sdf));
  float clarity = mix(1.0, clearRim, uClearCenter);
  frontFilm *= clarity;
  backFilm *= clarity;

  // Outer wall: convex mirror, upright image. Inner wall: concave mirror seen
  // through the front film, inverted image. Solid glass has no thin back
  // wall to mirror, so that image fades with the glass.
  vec3 frontRay = reflect(view, front);
  vec3 backRay = reflect(view, -back);
  // The reflected direction turns twice as fast as the normal, which turns
  // as 1 / n.z towards the rim.
  float spread = 2.0 * uReach / max(front.z, 0.03);
  vec3 frontReflection = frontFilm * radiance(frontPoint, frontRay, uMirage, spread);
  vec3 backReflection = backFilm * (1.0 - frontFilm) * (1.0 - frontFilm) * (1.0 - 0.7 * uGlass) *
                        radiance(backPoint, backRay, uMirage, spread);
  frontReflection = soapSpectrum(frontReflection, uSoapHighlightColor);
  backReflection = soapSpectrum(backReflection, uSoapShadeColor);

  // Light from behind, refracted only if the film is given body. The ray is
  // followed across the shell to where it meets the back wall, so rays near
  // the rim cross a long chord just as they do in a ball lens.
  vec3 behind = vec3(0.0);
  float behindAlpha = uHasBackdrop ? 1.0 : 0.0;
  vec3 covered = vec3(0.0);
  float coveredWeight = 0.0;
  if (uHasBackdrop || uHasLayer) {
    vec2 exitXY = p;
    vec3 outward = view;
    float exitZ = -lift;
    float eta = 1.0 + 0.333 * uRefraction + 0.25 * uGlass;
    // A flat face passes light straight through: only the bevel is traced.
    if (eta > 1.0003 && inset < 0.999) {
      vec3 ray = refract(view, front, 1.0 / eta);
      // Distance along the ray at which it leaves through the back wall.
      float near = 0.0;
      float far = (lift + 1.0) / max(-ray.z, 0.05);
      for (int i = 0; i < 10; i++) {
        float mid = 0.5 * (near + far);
        vec3 x = frontPoint + ray * mid;
        float sd = outline(x.xy);
        if (x.z > -shellLift(shellInset(sd)) && sd < 0.0) near = mid; else far = mid;
      }
      vec3 x = frontPoint + ray * near;
      exitXY = x.xy;
      exitZ = x.z;
      vec2 exitGradient = vec2(outline(x.xy + e.xy) - outline(x.xy - e.xy),
                               outline(x.xy + e.yx) - outline(x.xy - e.yx));
      exitGradient /= max(length(exitGradient), 1e-5);
      float exitInset = shellInset(outline(x.xy));
      vec3 exitNormal = shellNormal(exitInset, exitGradient, -1.0);
      outward = refract(ray, -exitNormal, eta);
      if (dot(outward, outward) < 1e-4) outward = reflect(ray, -exitNormal);
    }
    float t = (-1.3 - exitZ) / min(outward.z, -0.05);
    vec2 target = exitXY + outward.xy * t;
    // Glass disperses: red bends less than blue.
    vec2 shift = target - p;
    float split = 0.12 * uGlass * uDispersion;
    vec4 green = behindAt(target);
    behind = green.rgb;
    behindAlpha = green.a;
    if (split > 1e-4 && dot(shift, shift) > 1e-8) {
      behind.r = behindAt(p + shift * (1.0 - split)).r;
      behind.b = behindAt(p + shift * (1.0 + split)).b;
    }
    // The bubbles this one covers, which the backdrop leaves out, seen along
    // the same ray bent as far as asked.
    if (uHasCovered) {
      vec2 bent = p + shift * uCoveredBend;
      vec2 uv = uBackdropOrigin + vec2(bent.x, -bent.y) * uBackdropScale;
      covered = toLinear(textureLod(uCovered, clamp(uv, 0.0, 1.0), 0.0).rgb);
      // Only where a bubble lies: over the bare page the film stays whole.
      vec3 page = toLinear(textureLod(uBackdrop, clamp(uv, 0.0, 1.0), 0.0).rgb);
      vec3 apart = abs(covered - page);
      coveredWeight = smoothstep(0.01, 0.06, max(max(apart.r, apart.g), apart.b));
    }
  }
  // User-controlled tint under the film, independent of the page theme.
  // Premultiplied compositing also works without a captured backdrop.
  behind = behind * (1.0 - uTint.a) + toLinear(uTint.rgb) * uTint.a;
  behindAlpha = behindAlpha * (1.0 - uTint.a) + uTint.a;

  // Back wall and whatever lies behind it.
  vec3 colour = behind * (1.0 - backFilm) + backReflection;
  vec3 through = 1.0 - backFilm;

  colour = colour * (1.0 - frontFilm) + frontReflection;
  through *= 1.0 - frontFilm;

  // The oil is an outer coating, separate from the base tint. Give that
  // coating its own spectral colour so an opaque tint cannot fill its colour
  // bands away. Only light themes use this extra coating: dark themes keep
  // their original spectral reflections and transmission unchanged.
  if (uLightTheme) {
    float oilCoat = min(uIridescence * 0.3, 0.65) * uGlass * frontOil * clarity * uOilOpacity;
    float oilPeak = max(max(frontSoap.r, frontSoap.g), frontSoap.b);
    vec3 oilHue = frontSoap / max(oilPeak, 1e-4);
    float baseLight = max(0.1, dot(colour, vec3(0.2126, 0.7152, 0.0722)));
    colour = mix(colour, oilHue * baseLight * paletteBrightness, oilCoat);
    through *= 1.0 - oilCoat;
  }

  // Liquid glass catches light along its bevel: a bright upper-left rim and
  // a fainter one opposite.
  if (uGlass > 0.0) {
    float bevel = pow(1.0 - cosI, 3.0) * smoothstep(0.0, 0.08, inset);
    vec2 side = normalize(front.xy + 1e-5);
    float lit = pow(max(dot(side, normalize(vec2(-0.6, 0.8))), 0.0), 2.0) +
                0.45 * pow(max(dot(side, normalize(vec2(0.6, -0.8))), 0.0), 2.0);
    colour += soapPalette(vec3(0.9, 0.95, 1.0), uSoapHighlightColor) * uGlass * uReflectivity * 0.55 * bevel * lit;
  }

  // Roll off reflected highlights, leaving a cleared centre's page colours intact.
  colour = colour / (1.0 + max(colour - 0.85, 0.0) * 0.6 * clarity);
  float darkFace = (1.0 - smoothstep(0.08, 0.6, max(max(colour.r, colour.g), colour.b))) * clarity;
  colour = mix(colour, soapSpectrum(colour, uSoapShadeColor), darkFace);

  // The bubbles of the promo's intro: a soft band where the far, lower wall
  // catches the light (a shade on light pages, a glow on dark ones), and
  // the room's key light mirrored large across the top.
  if (uBottomShade) {
    // Measured from the shape's own rounding, raised a little: a crescent
    // inside a round bubble, a band along the whole bottom of a pill.
    float rc = clamp(uCorner, 0.05, 1.0);
    vec2 raised = restPoint(p) - vec2(0.0, 0.4 * rc);
    vec2 inner = max(uExtent - rc, 0.0);
    float t = length(raised - clamp(raised, -inner, inner)) / (1.35 * rc);
    float band = t < 0.6 ? 0.0
      : t < 0.88 ? (t - 0.6) / 0.28
      : mix(1.0, 0.35, (t - 0.88) / 0.12);
    band = clamp(band, 0.0, 1.0);
    // The theme's shade, a soft shadow on light pages and a glow on dark
    // ones, unless a colour is given; its opacity sets the strength.
    bool themed = uShadeColor.a < 0.0;
    vec3 shade = themed ? (uLightTheme ? vec3(0.0) : vec3(1.0)) : toLinear(uShadeColor.rgb);
    shade = mix(shade, toLinear(uSoapShadeColor.rgb), uSoapShadeColor.a);
    float strength = themed ? (uLightTheme ? 0.16 : 0.2) : uShadeColor.a * 0.35;
    colour = mix(colour, shade, band * strength);
    through *= 1.0 - band * strength;
  }
  // Keep the spectral coating above an opaque base and its coloured shades.
  // Oil opacity, not Tint alpha or spectral saturation, controls its opacity.
  // Coverage and Clear centre keep defining where the spectrum lies.
  // An explicitly transparent soap colour keeps legacy base-only accents
  // (such as the green +) from gaining an additional spectral coating.
  float tintPresent = uCustomSoapPalette ? 1.0 : smoothstep(0.0, 0.2, uSoapColor.a);
  float tintedOil = tintPresent * smoothstep(0.0, 0.05, uIridescence) * 0.95 *
                    uOilOpacity * frontOil * clarity;
  if (tintedOil > 0.0) {
    vec3 spectrum = frontSoap;
    float peak = max(max(spectrum.r, spectrum.g), spectrum.b);
    vec3 hue = spectrum / max(peak, 1e-4);
    float baseLight = max(0.1, dot(colour, vec3(0.2126, 0.7152, 0.0722)));
    colour = mix(colour, hue * baseLight * paletteBrightness, tintedOil);
    through *= 1.0 - tintedOil;
  }
  if (uWindowLight) {
    // The intro's window, set in from and following the top-left edge (an
    // arc on a round bubble, the end and then the top of a pill, a panel's
    // corner), and its inverted twin, small and faint, on the far wall at
    // the bottom right, as on a real bubble. Both slide as the pointer turns
    // the room and ride the wobble, so they read as reflections.
    float rc = clamp(uCorner, 0.05, 1.0);
    // The edge window and its twin move along the edge themselves; only the
    // wobble moves the shape under them.
    vec2 q = restPoint(p);
    vec2 near = uWindowStyle == 1 ? bubbleWindow(q, rc, pixel) : windowLight(q, rc, pixel, 1.0);
    vec2 far = windowLight(uTwinShape == 4 ? q : q * 1.35, rc, pixel, -1.0);
    float light = min(1.0, near.x * uWindowIntensity) * smoothstep(0.05, 0.35, gradient.y);
    // Thin shapes need more light to read at all.
    float twinStrength = uTwinShape == 0 ? 0.16 : uTwinShape == 2 ? 0.26 : uTwinShape == 4 ? 0.45 : 0.3;
    float twin = uWindowTwin ? min(1.0, far.x * twinStrength * uWindowIntensity) * smoothstep(0.05, 0.35, -gradient.y) : 0.0;
    // The film's oil colours show at the window's edges, as on a bubble.
    float peak = max(max(frontSoap.r, frontSoap.g), frontSoap.b);
    vec3 hue = frontSoap / max(peak, 1e-4);
    float fringe = clamp(near.y * 1.2 - 0.3, 0.0, 1.0) * min(uIridescence, 1.5) * 0.3;
    vec3 reflected = mix(vec3(1.0), hue, fringe) * light + vec3(twin);
    reflected = soapPalette(reflected, uSoapHighlightColor);
    // Reflected light adds to what is there rather than covering it.
    colour = 1.0 - (1.0 - colour) * (1.0 - min(reflected, vec3(1.0)));
    through *= 1.0 - max(light, twin);
  }
  // Laid over the film rather than under it, so See-through reads the same
  // on a light page, where the film's bright reflections would bury it.
  if (uHasCovered) {
    // What lies behind, so a solid body (Opacity) hides it as it hides the page.
    colour = mix(colour, covered, uSeeThrough * coveredWeight * (1.0 - uTint.a));
  }
  vec3 encoded = pow(max(colour, 0.0), vec3(1.0 / 2.2));
  vec4 bubble;
  if (uHasBackdrop) {
    bubble = vec4(encoded, 1.0);
  } else {
    // Over live page content: the page is seen undistorted through the film,
    // dimmed by what the film reflects away.
    float alpha = 1.0 - dot(through, vec3(0.2126, 0.7152, 0.0722)) * (1.0 - behindAlpha);
    bubble = vec4(encoded, clamp(alpha, 0.0, 1.0));
    bubble.a = max(bubble.a, max(max(bubble.r, bubble.g), bubble.b));
  }
  outColor = bubble * coverage + outside * (1.0 - coverage);
}
`;function jA(e){let t=(n,a,i)=>{let r=(e-n)*(e<n?a:i);return Math.exp(-.5*r*r)};return[.362*t(442,.0624,.0374)+1.056*t(599.8,.0264,.0323)-.065*t(501.1,.049,.0382),.821*t(568.8,.0213,.0247)+.286*t(530.9,.0613,.0322),1.217*t(437,.0845,.0278)+.681*t(459,.0385,.0725)]}function KA(){let e=16,t=385,a=(715-t)/e,i=new Float32Array(e),r=new Float32Array(e),o=new Float32Array(e*3),l=[0,0,0];for(let s=0;s<e;s++){let c=t+(s+.5)*a,[u,d,f]=jA(c),h=[3.2406*u-1.5372*d-.4986*f,-.9689*u+1.8758*d+.0415*f,.0557*u-.204*d+1.057*f];i[s]=c,r[s]=a/c;for(let g=0;g<3;g++)o[s*3+g]=h[g],l[g]+=h[g]}for(let s=0;s<e;s++)for(let c=0;c<3;c++)o[s*3+c]/=l[c];return{lambda:i,bandwidth:r,weights:o}}var mo=1.333,iw=(e,t)=>2*e*(1-t)/(1+e*e-2*e*t);function QA(){let{lambda:e,bandwidth:t,weights:n}=KA(),[a,i]=gu,r=e.length,o=new Float32Array(a*i*4),l=new Float64Array(r),s=new Float64Array(r),c=new Float64Array(r),u=new Float64Array(r),d=new Float64Array(r),f=new Float64Array(r),h=new Float64Array(r),g=new Float64Array(r),p=new Float64Array(r);for(let y=0;y<i;y++){let m=Math.max(1e-4,y/(i-1)),b=1-m*m,v=Math.sqrt(Math.max(0,1-b/(mo*mo))),S=(m-mo*v)/(m+mo*v),x=(mo*m-v)/(mo*m+v),T=S*S,w=x*x,E=4*Math.PI*mo*3e3*v/(a-1);for(let A=0;A<r;A++){let G=E/e[A],C=.5*G*t[A];l[A]=1,s[A]=0,c[A]=Math.cos(G),u[A]=Math.sin(G),d[A]=1,f[A]=0,h[A]=Math.cos(C),g[A]=Math.sin(C),p[A]=C}let M=y*a*4;for(let A=0;A<a;A++){let G=0,C=0,B=0;for(let k=0;k<r;k++){let F=A*p[k],Y=F<.001?1:f[k]/F,H=l[k]*Y,K=.5*(iw(T,H)+iw(w,H));G+=K*n[k*3],C+=K*n[k*3+1],B+=K*n[k*3+2];let oe=l[k];l[k]=oe*c[k]-s[k]*u[k],s[k]=s[k]*c[k]+oe*u[k];let I=d[k];d[k]=I*h[k]-f[k]*g[k],f[k]=f[k]*h[k]+I*g[k]}o[M++]=Math.max(0,G),o[M++]=Math.max(0,C),o[M++]=Math.max(0,B),o[M++]=1}}return o}function ZA(){let e=xp,t=bu,n=625341585,a=()=>(n^=n<<13,n^=n>>>17,n^=n<<5,(n>>>0)/4294967296),i=new Float64Array(e**3*3);for(let f=0;f<i.length;f+=3){let h=a()*2-1,g=a()*Math.PI*2,p=Math.sqrt(1-h*h);i[f]=p*Math.cos(g),i[f+1]=p*Math.sin(g),i[f+2]=h}let r=f=>f*f*f*(f*(f*6-15)+10),o=e/t,l=new Int32Array(t*2),s=new Float64Array(t*2),c=new Float64Array(t*2);for(let f=0;f<t;f++){let h=f*o,g=Math.floor(h),p=h-g,y=r(p);for(let m=0;m<2;m++)l[f*2+m]=((g+m)%e+e)%e,s[f*2+m]=p-m,c[f*2+m]=m?y:1-y}let u=new Uint8Array(t**3),d=0;for(let f=0;f<t;f++)for(let h=0;h<t;h++)for(let g=0;g<t;g++){let p=0;for(let y=0;y<8;y++){let m=g*2+(y&1),b=h*2+(y>>1&1),v=f*2+(y>>2&1),S=3*(l[m]+e*(l[b]+e*l[v])),x=i[S]*s[m]+i[S+1]*s[b]+i[S+2]*s[v];p+=x*(c[m]*c[b]*c[v])}u[d++]=Math.round(Math.min(1,Math.max(0,.5+.5*p*1.6))*255)}return u}var JA=["uCenter","uRadius","uExtent","uCorner","uBevel","uModeBasis","uSquash","uTime","uFlow","uThickness","uIridescence","uDrainage","uSwirl","uOilCoverage","uOilOpacity","uOilEdge","uOilLarge","uOilFade","uClearCenter","uTint","uSoapColor","uCustomSoapPalette","uSoapPaletteRed","uSoapPaletteGold","uSoapPaletteGreen","uSoapPaletteCyan","uSoapPaletteBlue","uSoapPaletteViolet","uSoapShadeColor","uSoapHighlightColor","uLightTheme","uWindowLight","uKeyLight","uWindowTwin","uWindowWidth","uWindowGradient","uTopFade","uTopTail","uTopLength","uWindowHead","uWindowTail","uGlintShape","uGlintSize","uGlintIntensity","uGlintOffset","uWindowStyle","uWindowLength","uWindowMargin","uWindowBend","uWindowSize","uWindowIntensity","uTwinShape","uSpark","uBottomShade","uShadeColor","uFilmScale","uReflectivity","uMirage","uSeeThrough","uCoveredBend","uHasCovered","uFloorLight","uReach","uRefraction","uGlass","uDispersion","uSeed","uEnvironment","uEnvRotation","uBackdrop","uHasBackdrop","uBackdropOrigin","uBackdropScale","uBackdropSize","uHasLayer","uLayerRect","uLayerCorner","uLayerFill","uLayerTrack","uLayerFrom","uLayerTo"];function $A(e){let t=new Map,n=(i,r)=>{let o=t.get(i);return o||t.set(i,o=new Float64Array(r).fill(Number.NaN)),o},a=(i,r,o,l,s)=>{if(!i)return;let c=n(i,4);c[0]===r&&c[1]===o&&c[2]===l&&c[3]===s||(c[0]=r,c[1]=o,c[2]=l,c[3]=s,e.uniform4f(i,r,o,l,s))};return{f1(i,r){if(!i)return;let o=n(i,1);o[0]!==r&&(o[0]=r,e.uniform1f(i,r))},f2(i,r,o){if(!i)return;let l=n(i,2);l[0]===r&&l[1]===o||(l[0]=r,l[1]=o,e.uniform2f(i,r,o))},f4:a,v4:(i,r)=>a(i,r[0],r[1],r[2],r[3]),i1(i,r){if(!i)return;let o=n(i,1);o[0]!==r&&(o[0]=r,e.uniform1i(i,r))},m3(i,r){if(!i)return;let o=n(i,9),l=!0;for(let s=0;s<9;s++)o[s]!==r[s]&&(l=!1,o[s]=r[s]);l||e.uniformMatrix3fv(i,!1,Array.from(r))}}}var vu,wp=new Map;function sw(e){let t=wp.get(e);return t||wp.set(e,t=e.getBoundingClientRect()),t}function uw(){return vu===void 0&&(vu=hw(Hf,{paced:!0})),vu}var e_=typeof navigator<"u"&&(/iP(hone|ad|od)/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1),t_=12,yu=new Map,Tp=0,n_=typeof FinalizationRegistry=="function"?new FinalizationRegistry(()=>{Tp--}):null;function cw(e){let t=yu.get(e);if(t){yu.delete(e);for(let n of go.values())n.uploads.delete(t.gl);t.gl.getExtension("WEBGL_lose_context")?.loseContext()}}function fw(e){if(!e_)return null;let t=yu.get(e);if(t)return t;for(let a of yu.keys())a.isConnected||cw(a);if(Tp>=t_)return null;let n=hw(Hf,{surface:e});return n?(yu.set(e,n),Tp++,n_?.register(n.gl,null),n):null}function dw(e){window.setTimeout(()=>{e.isConnected||cw(e)})}function hw(e=Hf,{paced:t=!1,surface:n}={}){let a=n??(typeof OffscreenCanvas=="function"?new OffscreenCanvas(1024,512):Object.assign(document.createElement("canvas"),{width:1024,height:512})),i=a.getContext("webgl2",{premultipliedAlpha:!0,alpha:!0,antialias:!1,preserveDrawingBuffer:!t||!!n});if(!i)return null;let r=t||n?i.getExtension("KHR_parallel_shader_compile"):null,o=(C,B)=>{let k=i.createShader(C);return i.shaderSource(k,B),i.compileShader(k),k},l=i.createProgram(),s=o(i.VERTEX_SHADER,aw),c=o(i.FRAGMENT_SHADER,e);i.attachShader(l,s),i.attachShader(l,c),i.linkProgram(l);let u=i.createTexture();i.activeTexture(i.TEXTURE1),i.bindTexture(i.TEXTURE_2D,u),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),i.texImage2D(i.TEXTURE_2D,0,i.RGBA16F,gu[0],gu[1],0,i.RGBA,i.FLOAT,QA());let d=i.createTexture();i.activeTexture(i.TEXTURE2),i.bindTexture(i.TEXTURE_3D,d),i.texParameteri(i.TEXTURE_3D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_3D,i.TEXTURE_MAG_FILTER,i.LINEAR);for(let C of[i.TEXTURE_WRAP_S,i.TEXTURE_WRAP_T,i.TEXTURE_WRAP_R])i.texParameteri(i.TEXTURE_3D,C,i.REPEAT);i.pixelStorei(i.UNPACK_ALIGNMENT,1),i.texImage3D(i.TEXTURE_3D,0,i.R8,bu,bu,bu,0,i.RED,i.UNSIGNED_BYTE,ZA()),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.activeTexture(i.TEXTURE0);let f={},h=!1,g=!1,p=()=>{if(!i.getProgramParameter(l,i.LINK_STATUS)){let C=[s,c].map(B=>i.getShaderParameter(B,i.COMPILE_STATUS)?"":i.getShaderInfoLog(B)).find(Boolean)||i.getProgramInfoLog(l);throw i.deleteShader(s),i.deleteShader(c),i.deleteProgram(l),new Error(C||"Soap Bubble program failed to link.")}i.deleteShader(s),i.deleteShader(c),i.useProgram(l);for(let C of JA)f[C]=i.getUniformLocation(l,C);i.uniform1i(f.uBackdrop,0),i.uniform1i(i.getUniformLocation(l,"uFilmTable"),1),i.uniform1i(i.getUniformLocation(l,"uNoise"),2),i.uniform1i(i.getUniformLocation(l,"uCovered"),3),h=!0};r||p();let y=i.createVertexArray();i.bindVertexArray(y),i.bindBuffer(i.ARRAY_BUFFER,i.createBuffer()),i.bufferData(i.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),i.STATIC_DRAW),i.enableVertexAttribArray(0),i.vertexAttribPointer(0,2,i.FLOAT,!1,0,0);let m=bw(i);i.texImage2D(i.TEXTURE_2D,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,new Uint8Array(4)),i.generateMipmap(i.TEXTURE_2D);let b={gl:i,canvas:a,u:f,set:$A(i),emptyTexture:m,flush:()=>G(),ready(){if(h)return!0;if(g||!i.getProgramParameter(l,r.COMPLETION_STATUS_KHR))return!1;try{p()}catch{g=!0}return h},inFlight(C){for(;M.length&&(i.isContextLost()?i.SIGNALED:i.getSyncParameter(M[0].sync,i.SYNC_STATUS))===i.SIGNALED;){let k=M.shift();i.deleteSync(k.sync),l_(C-k.at)}return M.length},begin(C,B,k){if(n)return i.viewport(0,0,C,B),k?(i.enable(i.SCISSOR_TEST),i.scissor(k.x,B-k.y-k.height,k.width,k.height)):i.disable(i.SCISSOR_TEST),[0,0];let F=k??{x:0,y:0,width:C,height:B},[Y,H]=A(F.width,F.height),K=Y-F.x,oe=H-(B-F.y-F.height);return i.viewport(K,oe,C,B),k?(i.enable(i.SCISSOR_TEST),i.scissor(Y,H,F.width,F.height)):i.disable(i.SCISSOR_TEST),w={x:Y,y:H,width:F.width,height:F.height,left:F.x,top:F.y},[K,oe]},present(C){C&&v.push({target:C,...w}),E||(E=!0,queueMicrotask(G))}},v=[],S={x:0,y:0,shelf:0,right:0},x={width:0,height:0,frames:0},T=(C,B)=>{let k=F=>Math.min(8192,Math.max(64,Math.ceil(F/64)*64));a.width!==k(C)&&(a.width=k(C)),a.height!==k(B)&&(a.height=k(B))},w={x:0,y:0,width:0,height:0,left:0,top:0},E=!1,M=[],A=(C,B)=>{if(S.x+C>a.width&&(S.x=0,S.y+=S.shelf,S.shelf=0),S.y+B>a.height||C>a.width){let F=S.y+B;G(),T(Math.max(a.width,C),Math.max(a.height,F))}let k=[S.x,S.y];return S.x+=C,S.shelf=Math.max(S.shelf,B),S.right=Math.max(S.right,S.x),k},G=()=>{E=!1,wp.clear();let C=S.right,B=S.y+S.shelf;if(S.x=0,S.y=0,S.shelf=0,S.right=0,!!v.length){if(t&&M.length<4){let k=i.fenceSync(i.SYNC_GPU_COMMANDS_COMPLETE,0);k&&M.push({sync:k,at:performance.now()})}for(let{target:k,x:F,y:Y,width:H,height:K,left:oe,top:I}of v)k.clearRect(oe,I,H,K),k.drawImage(a,F,a.height-Y-K,H,K,oe,I,H,K);v.length=0,x.width=Math.max(x.width,C),x.height=Math.max(x.height,B),!(++x.frames<60)&&(x.width*x.height*2<a.width*a.height&&T(x.width,x.height),x.width=0,x.height=0,x.frames=0)}};return b}function mw(e,t){let n=t;return gw(e,n.uploads,n.source,n.version,!0)}function pw(e,t,n){let a=t.covered.get(n);return a?.canvas?gw(e,a.uploads,a.canvas,a.version,!1):null}function xu(e,t,n){let a=e,i=a.covered.get(t);if(!i){if(!n)return;a.covered.set(t,i={canvas:null,version:0,uploads:new Map,wanted:0}),a.layer.canvas&&Tw(a,t,i),Lp(a)}i.wanted+=n?1:-1,!(i.wanted>0)&&(Ep(i.uploads),a.covered.delete(t))}function Ep(e){for(let[t,n]of e)t.isContextLost()||t.deleteTexture(n.texture)}function gw(e,t,n,a,i){let r=t.get(e);return r||t.set(e,r={texture:bw(e,i),version:0}),n&&r.version!==a&&(e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,r.texture),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,n),i&&e.generateMipmap(e.TEXTURE_2D),r.version=a),r.texture}function bw(e,t=!0){let n=e.createTexture();return e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,n),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,t?e.LINEAR_MIPMAP_LINEAR:e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),n}var go=new Map,vw="[data-soap-bubble], [data-soap-bubble-group]",a_=e=>(e instanceof Element?e:e.parentElement)?.closest(vw)!=null,yw="[data-soap-bubble-group]",i_=e=>(e instanceof Element?e:e.parentElement)?.closest(yw)!=null;function xw(e,t){let n=go.get(e);if(!n){let r={element:e,source:null,version:0,uploads:new Map,covered:new Map,layer:{canvas:null,stale:!0,capturing:!1,timer:0},fontEmbedCSS:null,size:null,failed:!1,listeners:new Set,capturing:!1,dirty:!1,timer:0,mutations:new MutationObserver(o=>{o.some(l=>!a_(l.target))&&Mp(r),o.some(l=>!i_(l.target)&&l.attributeName!=="data-backdrop")&&Ap(r)}),resize:new ResizeObserver(()=>{Mp(r),Ap(r)})};r.mutations.observe(e,{subtree:!0,childList:!0,characterData:!0,attributes:!0}),r.resize.observe(e),go.set(e,r),n=r,Sw(r)}let a=n,i=()=>t(a);return a.listeners.add(i),(a.size||a.failed)&&i(),()=>{if(a.listeners.delete(i),!a.listeners.size){window.clearTimeout(a.timer),a.mutations.disconnect(),a.resize.disconnect(),Ep(a.uploads),window.clearTimeout(a.layer.timer);for(let r of a.covered.values())Ep(r.uploads);go.delete(e)}}}function Mp(e){window.clearTimeout(e.timer),e.timer=window.setTimeout(()=>{Sw(e)},180)}async function Sw(e){if(e.capturing){e.dirty=!0;return}e.capturing=!0,e.dirty=!1;let{element:t}=e;try{let n=t.getBoundingClientRect();if(n.width<1||n.height<1)throw new Error("Empty backdrop");let a;if(t instanceof HTMLImageElement)await t.decode(),a=t;else if(t instanceof HTMLCanvasElement)a=t;else{await document.fonts?.ready;let{toCanvas:i}=await import("html-to-image");a=await i(t,{width:n.width,height:n.height,pixelRatio:Math.min(1.5,window.devicePixelRatio||1),includeQueryParams:!0,fontEmbedCSS:await ww(e),style:{transform:"none"},filter:r=>!(r instanceof Element&&r.matches(vw))})}if(go.get(t)!==e)return;e.source=a,e.version++,e.size=a instanceof HTMLImageElement?[a.naturalWidth,a.naturalHeight]:[a.width,a.height],e.failed=!1,Ap(e)}catch{e.failed=!e.size}finally{e.capturing=!1,e.listeners.forEach(n=>n()),e.dirty&&go.get(t)===e&&Mp(e)}}function ww(e){return e.fontEmbedCSS??(e.fontEmbedCSS=import("html-to-image").then(({getFontEmbedCSS:t})=>t(e.element)).catch(()=>"")),e.fontEmbedCSS}function Ap(e){e.layer.stale=!0,Lp(e)}function Lp(e){let{layer:t}=e;!e.covered.size||!t.stale||!e.source||(window.clearTimeout(t.timer),t.timer=window.setTimeout(()=>{r_(e)},700))}async function r_(e){let{element:t,layer:n}=e;if(!(n.capturing||!e.covered.size||!e.source)){n.capturing=!0,n.stale=!1;try{let a=t.getBoundingClientRect();if(a.width<1||a.height<1)return;let i;if(t instanceof HTMLImageElement||t instanceof HTMLCanvasElement)i=Object.assign(document.createElement("canvas"),{width:e.size[0],height:e.size[1]});else{let{toCanvas:r}=await import("html-to-image");i=await r(t,{width:a.width,height:a.height,pixelRatio:Math.min(1.5,window.devicePixelRatio||1),includeQueryParams:!0,fontEmbedCSS:await ww(e),style:{transform:"none",background:"transparent"},filter:o=>!(o instanceof Element&&o.localName==="canvas")})}if(go.get(t)!==e)return;n.canvas=i;for(let[r,o]of e.covered)Tw(e,r,o);e.listeners.forEach(r=>r())}catch{}finally{n.capturing=!1,n.stale&&Lp(e)}}}function Tw(e,t,n){let{element:a,layer:i}=e;if(!i.canvas||!e.source)return;let r=a.getBoundingClientRect(),o=i.canvas.width/Math.max(1,r.width),l=Object.assign(document.createElement("canvas"),{width:i.canvas.width,height:i.canvas.height}),s=l.getContext("2d");if(!s)return;s.drawImage(i.canvas,0,0);let c=[...a.querySelectorAll(yw),...t?[t]:[]];for(let u of c)o_(s,u,r,o);s.globalCompositeOperation="destination-over";for(let u of a.querySelectorAll("[data-soap-bubble] canvas")){if(!u.width||c.some(f=>f.contains(u)))continue;let d=u.getBoundingClientRect();s.drawImage(u,(d.left-r.left)*o,(d.top-r.top)*o,d.width*o,d.height*o)}s.drawImage(e.source,0,0,l.width,l.height),n.canvas=l,n.version++}function o_(e,t,n,a){let i=document.createTreeWalker(t,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT),r=document.createRange();for(let o=i.currentNode;o;o=i.nextNode()){let l;if(o.nodeType===Node.TEXT_NODE){if(!o.textContent?.trim())continue;r.selectNodeContents(o),l=r.getClientRects()}else if(o instanceof SVGSVGElement||o instanceof HTMLImageElement)l=[o.getBoundingClientRect()];else continue;for(let s of l)e.clearRect((s.left-n.left)*a-1,(s.top-n.top)*a-1,s.width*a+2,s.height*a+2)}}var Wf=new Set,Yf=0;function Ew(e){Wf.add(e),Yf||(Yf=requestAnimationFrame(Lw))}function Mw(e){Wf.delete(e)}var rw=new Set,ow=0,_p=!1,Aw=()=>_p,_w=[1,.8,.65,.5],Rp=0,Cp=new Set,Rw=()=>_w[Rp];function Cw(e){return Cp.add(e),()=>{Cp.delete(e)}}var po=[],Sp=0,lw=0,qf=0,Xf=0,If=0;function l_(e){po.push(e)}function s_(e,t){if(e-lw>250&&(Sp=e,qf=0,Xf=0,po.length=0),lw=e,Xf++,t&&qf++,e-Sp<1e3)return;po.sort((i,r)=>i-r),If=(po.length>=8?po[po.length>>1]:0)>34||qf*3>Xf?If+1:0,Sp=e,qf=0,Xf=0,po.length=0,If>=2&&Rp<_w.length-1&&(If=0,Rp++,Cp.forEach(i=>i()))}function Lw(e){Yf=0;let t=(vu?.inFlight(e)??0)>=2;if(vu&&s_(e,t),t){Yf=requestAnimationFrame(Lw);return}_p=e-ow>=31,_p&&(ow=e);let n=Wf;Wf=rw,rw=n;for(let a of n)a(e);n.clear()}var Su=["studio","window","sky","soft"],zw=[...Su,"auto"],Vf=["edge","bubble"],jf=["auto","dot","dash","pair","none"],Kf=["arc","crescent","streak","dot","mirror"],kp={radius:9999,bevel:24,thickness:520,iridescence:1,drainage:.6,swirl:.65,filmScale:1,oilOpacity:1,oilCoverage:1,oilEdge:0,oilEdgeFade:1,clearCenter:0,tint:"#ffffff00",soapColor:"auto",soapPalette:"natural",soapPaletteRed:"#ff6685",soapPaletteGold:"#f6d365",soapPaletteGreen:"#83e8a9",soapPaletteCyan:"#60dce9",soapPaletteBlue:"#7799ff",soapPaletteViolet:"#c084fc",soapShadeColor:"auto",soapHighlightColor:"auto",reflectivity:1.6,mirage:1,seeThrough:0,seeThroughBend:.3,opacity:-1,floorLight:1,windowLight:!1,windowStyle:"edge",windowLength:1,windowMargin:1,windowBend:.6,windowSize:1,windowWidth:1,windowGradient:.24,topFade:.4,topTail:1,topLength:1,windowHead:1,windowTail:1,glintShape:"auto",glintSize:1,glintIntensity:1,glintDistance:0,glintHeight:0,windowIntensity:1,windowTwin:!0,windowTwinShape:"mirror",keyLight:!0,bottomShade:!1,bottomShadeColor:"auto",reach:2.6,refraction:.08,glass:0,dispersion:1,environment:"studio",tilt:1,wobble:1,speed:1,paused:!1,seed:7,maxDpr:2},et=(e,t,n,a)=>Math.min(n,Math.max(t,Number.isFinite(e)?e:a)),Dp=["soapPaletteRed","soapPaletteGold","soapPaletteGreen","soapPaletteCyan","soapPaletteBlue","soapPaletteViolet"],Dw=["uSoapPaletteRed","uSoapPaletteGold","uSoapPaletteGreen","uSoapPaletteCyan","uSoapPaletteBlue","uSoapPaletteViolet"];function zp(e){let t=kp,n={...t,...e};return{radius:et(n.radius,0,9999,t.radius),bevel:et(n.bevel,2,200,t.bevel),thickness:et(n.thickness,0,2400,t.thickness),iridescence:et(n.iridescence,0,3,t.iridescence),drainage:et(n.drainage,0,1,t.drainage),swirl:et(n.swirl,0,1,t.swirl),filmScale:et(n.filmScale,.2,6,t.filmScale),oilOpacity:et(n.oilOpacity,0,1,t.oilOpacity),oilCoverage:et(n.oilCoverage,0,1,t.oilCoverage),oilEdge:et(n.oilEdge,0,400,t.oilEdge),oilEdgeFade:et(n.oilEdgeFade,0,3,t.oilEdgeFade),clearCenter:et(n.clearCenter,0,1,t.clearCenter),tint:typeof n.tint=="string"&&n.tint.trim()?n.tint:t.tint,soapColor:typeof n.soapColor=="string"&&n.soapColor.trim()?n.soapColor:t.soapColor,soapPalette:n.soapPalette==="custom"?"custom":"natural",...Object.fromEntries(Dp.map(a=>[a,typeof n[a]=="string"&&n[a].trim()?n[a]:t[a]])),soapShadeColor:typeof n.soapShadeColor=="string"&&n.soapShadeColor.trim()?n.soapShadeColor:t.soapShadeColor,soapHighlightColor:typeof n.soapHighlightColor=="string"&&n.soapHighlightColor.trim()?n.soapHighlightColor:t.soapHighlightColor,reflectivity:et(n.reflectivity,0,6,t.reflectivity),mirage:et(n.mirage,0,3,t.mirage),seeThrough:et(n.seeThrough,0,1,t.seeThrough),seeThroughBend:et(n.seeThroughBend,0,2,t.seeThroughBend),opacity:et(n.opacity,-1,1,t.opacity),floorLight:et(n.floorLight,0,1,t.floorLight),windowLight:!!n.windowLight,windowStyle:Vf.includes(n.windowStyle)?n.windowStyle:t.windowStyle,windowLength:et(n.windowLength,.3,2,t.windowLength),windowMargin:et(n.windowMargin,.4,2.2,t.windowMargin),windowBend:et(n.windowBend,0,1,t.windowBend),windowSize:et(n.windowSize,.4,2,t.windowSize),windowWidth:et(n.windowWidth,.3,2.5,t.windowWidth),windowGradient:et(n.windowGradient,0,1,t.windowGradient),topFade:et(n.topFade,0,1,t.topFade),topTail:et(n.topTail,.05,2,t.topTail),topLength:et(n.topLength,.2,2.5,t.topLength),windowHead:et(n.windowHead,.3,2,t.windowHead),windowTail:et(n.windowTail,.05,2.5,t.windowTail),glintShape:jf.includes(n.glintShape)?n.glintShape:t.glintShape,glintSize:et(n.glintSize,0,3,t.glintSize),glintIntensity:et(n.glintIntensity,0,2,t.glintIntensity),glintDistance:et(n.glintDistance,-1,2,t.glintDistance),glintHeight:et(n.glintHeight,-1.5,1.5,t.glintHeight),windowIntensity:et(n.windowIntensity,0,2,t.windowIntensity),windowTwin:n.windowTwin!==!1,windowTwinShape:Kf.includes(n.windowTwinShape)?n.windowTwinShape:t.windowTwinShape,keyLight:n.keyLight!==!1,bottomShade:!!n.bottomShade,bottomShadeColor:typeof n.bottomShadeColor=="string"&&n.bottomShadeColor.trim()?n.bottomShadeColor:t.bottomShadeColor,reach:et(n.reach,.5,8,t.reach),refraction:et(n.refraction,0,1,t.refraction),glass:et(n.glass,0,1,t.glass),dispersion:et(n.dispersion,0,3,t.dispersion),environment:Su.includes(n.environment)?n.environment:t.environment,tilt:et(n.tilt,0,2,t.tilt),wobble:et(n.wobble,0,3,t.wobble),speed:et(n.speed,0,4,t.speed),paused:!!n.paused,seed:et(n.seed,0,9999,t.seed),maxDpr:et(n.maxDpr,.5,3,t.maxDpr)}}var ra=null,kw=new Map;function _r(e){let t=kw.get(e);if(t)return t;if(ra??(ra=document.createElement("canvas").getContext("2d",{willReadFrequently:!0})),!ra)return[0,0,0,0];ra.clearRect(0,0,1,1),ra.fillStyle="#000",ra.fillStyle=e,ra.fillRect(0,0,1,1);let[n,a,i,r]=ra.getImageData(0,0,1,1).data,o=[n/255,a/255,i/255,r/255];return kw.set(e,o),o}var u_=[0,0,0,0];function c_(e){if(ra??(ra=document.createElement("canvas").getContext("2d",{willReadFrequently:!0})),!ra)return[1,1,1];ra.fillStyle="#000",ra.fillStyle=e;let t=String(ra.fillStyle),n=t.match(/^#([\da-f]{2})([\da-f]{2})([\da-f]{2})/i);if(n)return[1,2,3].map(i=>parseInt(n[i],16)/255);let a=t.match(/[\d.]+/g)?.map(Number)??[255,255,255];return[a[0]/255,a[1]/255,a[2]/255]}function Ow(e,t,n,a){let i=fw(e),r=i??uw(),o=i?null:e.getContext("2d");if(!r||!i&&!o)return null;let{gl:l,u:s,set:c}=r,u=n,d=ae=>ae.tint.trim().toLowerCase()==="auto"?[...T?[1,1,1]:[0,0,0],Math.max(0,ae.opacity)]:ae.opacity<0?_r(ae.tint):[...c_(ae.tint),ae.opacity],f=ae=>ae.trim().toLowerCase()==="auto"?u_:_r(ae),h=f(n.soapColor),g=f(n.soapShadeColor),p=f(n.soapHighlightColor),y=Dp.map(ae=>_r(n[ae])),m=ae=>({glintShape:jf.indexOf(ae.glintShape),windowStyle:Vf.indexOf(ae.windowStyle),twinShape:Kf.indexOf(ae.windowTwinShape),environment:Su.indexOf(ae.environment)}),b=ae=>ae.bottomShadeColor.trim().toLowerCase()==="auto"?[0,0,0,-1]:_r(ae.bottomShadeColor),v=m(n),S=b(n),x=t.closest("[data-theme]")?.getAttribute("data-theme"),T=x==="light"||x!=="dark"&&!matchMedia("(prefers-color-scheme: dark)").matches,w=d(n),E=!1,M=!1,A=!0,G=0,C=0,B=0,k=Math.random(),F=!0,Y=!1,H=1,K=1,oe=1,I=null,N=1,le=1,$=1,D=null,Q=1,de=1,te=window.matchMedia?.("(prefers-reduced-motion: reduce)"),W=te?.matches??!1,Z=Array.from({length:4},()=>({value:0,velocity:0})),R={value:0,velocity:0},q=!1,L=[0,0],U=[0,0],P={x:0,y:0,inside:!1,time:0},re=()=>{let ae=Math.min(N,de);return[N/ae,de/ae]},pe=ae=>{let Oe=2*Math.PI*2.1,Be=Oe*Math.sqrt(30/12),ue=.09;Z.forEach((ke,Ve)=>{let je=Ve<2?Oe:Be;ke.velocity+=(-je*je*ke.value-2*ue*je*ke.velocity)*ae,ke.value+=ke.velocity*ae});let Re=2*Math.PI*3.2,_e=q?.075*u.wobble:0;R.velocity+=(-Re*Re*(R.value-_e)-2*.22*Re*R.velocity)*ae,R.value+=R.velocity*ae;for(let ke=0;ke<2;ke++)U[ke]+=(L[ke]-U[ke])*Math.min(1,ae*4)},ye=new Float32Array(9),ee=null,ne=null,be=()=>{},he=e.closest("[data-soap-bubble]")??t,ce,we=ae=>{let Oe=he.getBoundingClientRect();for(let Be of ae.querySelectorAll("[data-soap-bubble]")){if(Be===he||Be.contains(he)||he.contains(Be)||!Be.querySelector("canvas"))continue;let ue=Be.getBoundingClientRect(),Re=Math.max(Oe.left,ue.left),_e=Math.min(Oe.right,ue.right),ke=Math.max(Oe.top,ue.top),Ve=Math.min(Oe.bottom,ue.bottom);if(Re>=_e||ke>=Ve)continue;let je=document.elementsFromPoint((Re+_e)/2,(ke+Ve)/2),Ze=je.findIndex(it=>he.contains(it)),rt=je.findIndex(it=>Be.contains(it));if(Ze>=0&&(rt<0||Ze<rt))return!0}return!1},Te=()=>{let ae;ee&&u.seeThrough>0&&(he.closest("[data-soap-bubble-group]")?ae=null:we(ee.element)&&(ae=he)),ae!==ce&&(ee&&ce!==void 0&&xu(ee,ce,!1),ce=ae,ee&&ce!==void 0&&xu(ee,ce,!0))},se=(ae=!1)=>{if(E)return!1;if(!r.ready())return z(),!1;let[Oe,Be]=re(),ue=Math.min(N,de)/2,Re=ue*H,_e=e.getBoundingClientRect(),ke=t.getBoundingClientRect(),Ve=_e.width?K/_e.width:1,je=ke.width/le,Ze=ke.height/$,rt=D?D.x+D.width/2:le/2,it=D?D.y+D.height/2:$/2,We=(ke.left+rt*je-_e.left)*Ve,Je=(ke.top+it*Ze-_e.top)*Ve,mt=null;if(ae){let O=2*H,V=Math.max(0,Math.floor((We-N/2)*H-O)),ie=Math.max(0,Math.floor((Je-de/2)*H-O)),J=Math.min(e.width,Math.ceil((We+N/2)*H+O)),Ge=Math.min(e.height,Math.ceil((Je+de/2)*H+O));J>V&&Ge>ie&&(mt={x:V,y:ie,width:J-V,height:Ge-ie})}let[ve,De]=r.begin(e.width,e.height,mt);c.f2(s.uCenter,ve+We*H,De+e.height-Je*H),c.f1(s.uRadius,Re),c.f2(s.uExtent,Oe,Be),c.f1(s.uCorner,Math.min(1,u.radius*Q/ue)),c.f1(s.uBevel,u.bevel*Q/ue),c.f1(s.uFilmScale,u.filmScale),c.f1(s.uOilOpacity,u.oilOpacity),c.f1(s.uOilCoverage,u.oilCoverage),c.f1(s.uOilEdge,u.oilEdge*Q*H),c.f1(s.uOilFade,u.oilEdgeFade),c.f1(s.uClearCenter,u.clearCenter),c.v4(s.uTint,w),c.v4(s.uSoapColor,h),c.v4(s.uSoapShadeColor,g),c.v4(s.uSoapHighlightColor,p),c.i1(s.uCustomSoapPalette,u.soapPalette==="custom"?1:0);for(let O=0;O<Dw.length;O++)c.v4(s[Dw[O]],y[O]);c.i1(s.uLightTheme,T?1:0),c.i1(s.uWindowLight,u.windowLight?1:0),c.i1(s.uKeyLight,u.keyLight?1:0),c.i1(s.uWindowTwin,u.windowTwin?1:0),c.f1(s.uWindowSize,u.windowSize),c.f1(s.uWindowWidth,u.windowWidth),c.f1(s.uWindowGradient,u.windowGradient),c.f1(s.uTopFade,u.topFade),c.f1(s.uTopTail,u.topTail),c.f1(s.uTopLength,u.topLength),c.f1(s.uWindowHead,u.windowHead),c.f1(s.uWindowTail,u.windowTail),c.i1(s.uGlintShape,v.glintShape),c.f1(s.uGlintSize,u.glintSize),c.f1(s.uGlintIntensity,u.glintIntensity),c.f2(s.uGlintOffset,u.glintDistance,u.glintHeight),c.i1(s.uWindowStyle,v.windowStyle),c.f1(s.uWindowLength,u.windowLength),c.f1(s.uWindowMargin,u.windowMargin),c.f1(s.uWindowBend,u.windowBend),c.f1(s.uWindowIntensity,u.windowIntensity),c.i1(s.uTwinShape,v.twinShape),c.f1(s.uSpark,k),c.i1(s.uBottomShade,u.bottomShade?1:0),c.v4(s.uShadeColor,S);let Pe=Math.max(N,de)/(16*Q),He=Math.min(1,Math.max(0,(Pe-8)/6));c.f1(s.uOilLarge,He*He*(3-2*He));let qe=Math.hypot(Z[0].value,Z[1].value),Xe=Math.hypot(Z[2].value,Z[3].value),nt=qe>0?Math.min(.12,qe)/qe:0,st=Xe>0?Math.min(.08,Xe)/Xe:0;c.f4(s.uModeBasis,Z[0].value*nt,Z[1].value*nt,Z[2].value*st,Z[3].value*st);let pt=R.value;c.f2(s.uSquash,1+pt*.7,1-pt),c.f1(s.uTime,C),c.f1(s.uFlow,B),c.f1(s.uThickness,u.thickness),c.f1(s.uIridescence,u.iridescence),c.f1(s.uDrainage,u.drainage),c.f1(s.uSwirl,u.swirl),c.f1(s.uReflectivity,u.reflectivity),c.f1(s.uMirage,u.mirage),c.f1(s.uSeeThrough,u.seeThrough),c.f1(s.uFloorLight,u.floorLight),c.f1(s.uReach,u.reach),c.f1(s.uRefraction,u.refraction),c.f1(s.uGlass,u.glass),c.f1(s.uDispersion,u.dispersion),c.f1(s.uSeed,u.seed%97*.731),c.i1(s.uEnvironment,v.environment);let yt=(U[0]*.35+Math.sin(C*.13)*.05)*u.tilt,$t=(U[1]*.25+Math.cos(C*.11)*.03)*u.tilt,kt=Math.cos(yt),cn=Math.sin(yt),ht=Math.cos($t),wt=Math.sin($t);ye[0]=kt,ye[1]=cn*wt,ye[2]=-cn*ht,ye[3]=0,ye[4]=ht,ye[5]=wt,ye[6]=cn,ye[7]=-kt*wt,ye[8]=kt*ht,c.m3(s.uEnvRotation,ye);let Se=ee?.size?ee:null;c.i1(s.uHasBackdrop,Se?1:0);let _=Se&&ce!==void 0?pw(l,Se,ce):null;if(c.i1(s.uHasCovered,_?1:0),_&&(c.f1(s.uCoveredBend,u.seeThroughBend),l.activeTexture(l.TEXTURE3),l.bindTexture(l.TEXTURE_2D,_)),l.activeTexture(l.TEXTURE0),l.bindTexture(l.TEXTURE_2D,Se?mw(l,Se):r.emptyTexture),Se){let O=sw(Se.element);c.f2(s.uBackdropOrigin,(ke.left+rt*je-O.left)/Math.max(1,O.width),(ke.top+it*Ze-O.top)/Math.max(1,O.height)),c.f2(s.uBackdropSize,Se.size[0],Se.size[1]),c.f2(s.uBackdropScale,ue/Math.max(1,O.width),ue/Math.max(1,O.height))}return c.i1(s.uHasLayer,I?1:0),I&&(c.f4(s.uLayerRect,(I.x+I.width/2-We)/ue,-(I.y+I.height/2-Je)/ue,I.width/2/ue,I.height/2/ue),c.f1(s.uLayerCorner,I.radius/ue),c.f1(s.uLayerFill,(I.x+I.width*Math.min(1,Math.max(0,I.fill))-We)/ue),c.v4(s.uLayerTrack,_r(I.track)),c.v4(s.uLayerFrom,_r(I.from)),c.v4(s.uLayerTo,_r(I.to??I.from))),l.drawArrays(l.TRIANGLES,0,3),r.present(o),Y||(Y=!0,a?.()),!0},Ce=()=>F&&!W&&!document.hidden,Ae=()=>!u.paused&&Ce(),ze=()=>Ce()&&(q||Math.abs(R.value)+Math.abs(R.velocity)>1e-4||Z.some(ae=>Math.abs(ae.value)+Math.abs(ae.velocity)*.1>1e-4)||U.some((ae,Oe)=>Math.abs(ae-L[Oe])>.001)),X=ae=>{M=!1;let Oe=Ae(),Be=ze();if(Oe&&!Be&&!A&&!Aw()){z();return}let ue=G?Math.min(1/20,(ae-G)/1e3):1/60;if(G=ae,Oe&&(C+=ue*u.speed,B+=ue*u.speed),Be){let Re=Math.max(1,Math.ceil(ue*240)),_e=u.paused?1:Math.max(.25,u.speed);for(let ke=0;ke<Re;ke++)pe(ue*_e/Re)}se(Oe&&!Be&&!A)&&(A=!1),Oe||ze()?z():G=0};function z(){M||E||(M=!0,Ew(X))}let me=()=>{let ae=getComputedStyle(e);K=Math.max(1,Number.parseFloat(ae.width)||e.clientWidth),oe=Math.max(1,Number.parseFloat(ae.height)||e.clientHeight),le=Math.max(1,t.clientWidth),$=Math.max(1,t.clientHeight),N=D?D.width:le,de=D?D.height:$,Q=(Number.parseFloat(getComputedStyle(t).fontSize)||16)/16;let Oe=Math.min(window.devicePixelRatio||1,u.maxDpr);H=Math.max(Math.min(1,Oe),Oe*Rw()),H=Math.min(H,Math.sqrt(8e5/(K*oe)));let Be=Math.max(1,Math.round(K*H)),ue=Math.max(1,Math.round(oe*H));e.width!==Be&&(e.width=Be),e.height!==ue&&(e.height=ue),Te(),se(),z()},j=new ResizeObserver(me);j.observe(e),j.observe(t);let ge=new IntersectionObserver(([ae])=>{F=ae?.isIntersecting??!0,G=0,F&&z()});ge.observe(e);let xe=Cw(me),Me=()=>{W=te?.matches??!1,G=0,z()},fe=()=>{(ee?.size||I)&&z()};te?.addEventListener?.("change",Me),document.addEventListener("visibilitychange",Me),window.addEventListener("scroll",fe,{passive:!0,capture:!0}),me();let Fe=(ae,Oe)=>{if(W)return;let Be=ae*u.wobble;Z[0].velocity+=Math.cos(Oe*2)*Be,Z[1].velocity+=Math.sin(Oe*2)*Be,Z[2].velocity+=Math.cos(Oe*3)*Be*.5,Z[3].velocity+=Math.sin(Oe*3)*Be*.5,z()};return{update(ae){u=ae,Te(),w=d(ae),h=f(ae.soapColor),g=f(ae.soapShadeColor),p=f(ae.soapHighlightColor),y=Dp.map(Oe=>_r(ae[Oe])),v=m(ae),S=b(ae),G=0,me()},setBackdrop(ae){ae!==ne&&(ee&&ce!==void 0&&xu(ee,ce,!1),ce=void 0,be(),ne=ae,ee=null,delete e.dataset.backdrop,be=ae?xw(ae,Oe=>{ee=Oe,Te();let Be=Oe.size?"captured":"failed";e.dataset.backdrop!==Be&&(e.dataset.backdrop=Be),se(),z()}):()=>{},se(),z())},setLightTheme(ae){T!==ae&&(T=ae,w=d(u),A=!0,z())},setLayer(ae){I=ae,se()},invalidate(){A=!0,z()},pointer(ae,Oe,Be){let ue=performance.now();if(Be){let Re=Math.max(16,ue-P.time)/1e3,_e=P.inside?(ae-P.x)/Re:0,ke=P.inside?(Oe-P.y)/Re:0;if(!P.inside)Fe(.35,Math.atan2(Oe,ae));else{let Ve=Math.min(6,Math.hypot(_e,ke));Ve>.2&&Fe(Ve*.02,Math.atan2(ke,_e))}L[0]=ae,L[1]=Oe}else P.inside&&Fe(.25,Math.atan2(P.y,P.x)),L[0]=0,L[1]=0;P.x=ae,P.y=Oe,P.inside=Be,P.time=ue,z()},motion(){return{time:C,spark:k,flow:B,modes:Z.map(ae=>({...ae})),squash:{...R},tilt:[U[0],U[1]]}},adopt(ae){C=ae.time,k=ae.spark,B=ae.flow,ae.modes.forEach((Oe,Be)=>Object.assign(Z[Be],Oe)),Object.assign(R,ae.squash),U[0]=ae.tilt[0],U[1]=ae.tilt[1],A=!0,z()},setShape(ae){D=ae,N=Math.max(1,ae?ae.width:le),de=Math.max(1,ae?ae.height:$),se(),z()},rebound(){W||(Fe(1.4,Math.PI/5),R.velocity-=.7*u.wobble,z())},press(ae){ae!==q&&(q=ae,ae||Fe(.6,Math.PI/2),z())},dispose(){E=!0,i&&dw(e),Mw(X),ee&&ce!==void 0&&xu(ee,ce,!1),be(),j.disconnect(),ge.disconnect(),xe(),te?.removeEventListener?.("change",Me),document.removeEventListener("visibilitychange",Me),window.removeEventListener("scroll",fe,{capture:!0})}}}var Bw=Ye(vt(),1),f_=["radius","bevel","thickness","iridescence","drainage","swirl","filmScale","oilOpacity","oilCoverage","oilEdge","oilEdgeFade","clearCenter","tint","soapColor","soapPalette","soapPaletteRed","soapPaletteGold","soapPaletteGreen","soapPaletteCyan","soapPaletteBlue","soapPaletteViolet","soapShadeColor","soapHighlightColor","reflectivity","mirage","seeThrough","seeThroughBend","opacity","floorLight","reach","refraction","glass","dispersion","environment","tilt","wobble","speed","paused","windowLight","keyLight","windowStyle","windowLength","windowMargin","windowBend","windowSize","windowWidth","windowGradient","topFade","topTail","topLength","windowHead","windowTail","glintShape","glintSize","glintIntensity","glintDistance","glintHeight","windowIntensity","windowTwin","windowTwinShape","bottomShade","bottomShadeColor","seed","maxDpr"],d_=new Set([...f_,"backdrop"]);function bo(e){let t={},n={};for(let[a,i]of Object.entries(e))d_.has(a)?i!==void 0&&(t[a]=i):n[a]=i;return[t,n]}var Op=(0,Jt.createContext)({});function Fw({children:e,...t}){let n=(0,Jt.useContext)(Op),[a]=bo(t);return(0,Bw.jsx)(Op.Provider,{value:{...n,...a},children:e})}function h_(e){let[t,n]=(0,Jt.useState)("light");return(0,Jt.useEffect)(()=>{let a=matchMedia("(prefers-color-scheme: dark)"),i=()=>{let o=e.current?.closest("[data-theme]")?.getAttribute("data-theme");n(o==="dark"||o!=="light"&&a.matches?"dark":"light")};i();let r=new MutationObserver(i);return r.observe(document.documentElement,{attributes:!0,subtree:!0,attributeFilter:["data-theme"]}),a.addEventListener("change",i),()=>{r.disconnect(),a.removeEventListener("change",i)}},[e]),t}function wu({host:e,canvas:t,defaults:n,material:a,interactive:i=!0,pointerTarget:r,adjust:o}){let l=(0,Jt.useContext)(Op),{backdrop:s,...c}=a,{backdrop:u,...d}=l,f=h_(e),h={...n,...d,...c},g=zp({...h,environment:h.environment==="auto"?f==="dark"?"studio":"soft":h.environment}),p=o?zp({...g,...o(g)}):g,y=s!==void 0?s:u,m=(0,Jt.useRef)(null),[b,v]=(0,Jt.useState)(!1),S=(0,Jt.useRef)(p);S.current=p;let x=JSON.stringify(p);(0,Jt.useLayoutEffect)(()=>{e.current?.style.setProperty("--soap-bubble-tint",p.tint.trim().toLowerCase()==="auto"?"transparent":p.tint);for(let[w,E]of[["soap-color",p.soapColor],["soap-shade-color",p.soapShadeColor],["soap-highlight-color",p.soapHighlightColor]])e.current?.style.setProperty(`--soap-bubble-${w}`,E.trim().toLowerCase()==="auto"?"transparent":E)},[e,p.tint,p.soapColor,p.soapShadeColor,p.soapHighlightColor]),(0,Jt.useLayoutEffect)(()=>{let w=[p.soapPaletteRed,p.soapPaletteGold,p.soapPaletteGreen,p.soapPaletteCyan,p.soapPaletteBlue,p.soapPaletteViolet],E=[...w,w[0]].map(M=>`color-mix(in srgb, ${M} ${p.oilOpacity*60}%, transparent)`);e.current?.style.setProperty("--soap-bubble-custom-palette",p.soapPalette==="custom"?`conic-gradient(from 45deg, ${E.join(", ")})`:"linear-gradient(transparent, transparent)")},[e,p.soapPalette,p.oilOpacity,p.soapPaletteRed,p.soapPaletteGold,p.soapPaletteGreen,p.soapPaletteCyan,p.soapPaletteBlue,p.soapPaletteViolet]),(0,Jt.useLayoutEffect)(()=>{e.current?.style.setProperty("--soap-bubble-wobble",String(p.wobble))},[e,p.wobble]),(0,Jt.useEffect)(()=>{if(!t.current||!e.current)return;let w=null;try{w=Ow(t.current,e.current,S.current,()=>v(!0))}catch{w=null}return m.current=w,()=>{w?.dispose(),m.current=null}},[t,e]),(0,Jt.useEffect)(()=>{let w=e.current?.closest("[data-theme]")?.getAttribute("data-theme"),E=w==="light"||w!=="dark"&&!matchMedia("(prefers-color-scheme: dark)").matches;m.current?.setLightTheme(E)},[f,e]),(0,Jt.useLayoutEffect)(()=>m.current?.update(S.current),[x]);let T=y&&"current"in y?y.current:y??null;return(0,Jt.useEffect)(()=>{m.current?.setBackdrop(T)}),(0,Jt.useEffect)(()=>{if(!i)return;let w=(r??e).current,E=e.current;if(!w||!E)return;let M=I=>{let N=E.getBoundingClientRect(),le=Math.max(1,Math.min(E.clientWidth,E.clientHeight)/2);return[(I.clientX-N.left-N.width/2)/le,-(I.clientY-N.top-N.height/2)/le]},A=()=>w.disabled===!0,G=I=>{let[N,le]=M(I);m.current?.pointer(N,le,!0)},C=I=>{let[N,le]=M(I);m.current?.pointer(N,le,!1),m.current?.press(!1)},B=()=>{A()||m.current?.press(!0)},k=()=>m.current?.press(!1),F=I=>I.target?.matches?.("input, textarea, [contenteditable]")===!0,oe=[["pointermove",G],["pointerenter",G],["pointerleave",C],["pointercancel",C],["pointerdown",B],["pointerup",k],["keydown",I=>{F(I)||(I.key===" "||I.key==="Enter")&&!I.repeat&&!A()&&m.current?.press(!0)}],["keyup",I=>{F(I)||(I.key===" "||I.key==="Enter")&&m.current?.press(!1)}],["blur",()=>m.current?.press(!1)]];return oe.forEach(([I,N])=>w.addEventListener(I,N)),()=>oe.forEach(([I,N])=>w.removeEventListener(I,N))},[i,e,r]),{ready:b,tuning:p,engine:m,setLayer:w=>m.current?.setLayer(w)}}var At=Ye(vt(),1),Fl={glass:.95,iridescence:2,filmScale:4.85,oilCoverage:1,oilEdge:18,thickness:480,drainage:.35,swirl:.5,refraction:.15,dispersion:1,reflectivity:1.3,mirage:.7,seeThrough:.3,seeThroughBend:.3,reach:2,bevel:14,environment:"auto",wobble:.4},Pw=e=>e/.8;function Gw(e){let t=(0,Ne.useRef)(0),n=(0,Ne.useRef)(0);return(0,Ne.useEffect)(()=>()=>cancelAnimationFrame(n.current),[]),(0,Ne.useCallback)((a=600)=>{if(t.current=performance.now()+a,n.current)return;let i=()=>{e.current?.invalidate(),n.current=performance.now()<t.current?requestAnimationFrame(i):0};n.current=requestAnimationFrame(i)},[e])}var qa=e=>`${e}px`,Qf=(0,Ne.forwardRef)(function({as:t="div",interactive:n=!1,reboundKey:a,rendererRef:i,className:r="",style:o,children:l,...s},c){let[u,d]=bo(s),f=(0,Ne.useRef)(null),h=(0,Ne.useRef)(null);(0,Ne.useImperativeHandle)(c,()=>f.current,[]);let{ready:g,tuning:p,engine:y}=wu({host:f,canvas:h,material:u,interactive:n!==!1&&n!==0,defaults:{...Fl,radius:24},adjust:typeof n=="number"?v=>({wobble:v.wobble*n}):void 0});(0,Ne.useEffect)(()=>{if(i)return i.current=y.current,()=>{i.current=null}},[i,y]);let m=(0,Ne.useRef)(a);return(0,Ne.useEffect)(()=>{m.current!==a&&(m.current=a,y.current?.rebound())},[a,y]),(0,At.jsxs)(t,{...d,ref:f,"data-soap-bubble":"","data-soap-bubble-ready":g||void 0,className:`soap-bubble-surface ${r}`.trim(),style:{"--soap-bubble-radius":`${p.radius/16}em`,...o},children:[(0,At.jsx)("canvas",{ref:h,className:"soap-bubble-surface-canvas","aria-hidden":"true"}),l]})}),Zf=(0,Ne.forwardRef)(function({className:t="",type:n="button",radius:a=9999,...i},r){return(0,At.jsx)(Qf,{...i,ref:r,as:"button",type:n,radius:a,interactive:!0,className:`soap-bubble-button ${t}`.trim()})}),Uw=(0,Ne.forwardRef)(function({checked:t,defaultChecked:n=!1,onCheckedChange:a,color:i="#34c759",scale:r=1,className:o="",style:l,onClick:s,onPointerDown:c,...u},d){let[f,h]=bo(u),[g,p]=(0,Ne.useState)(n),y=t??g,m=(0,Ne.useRef)(null),b=(0,Ne.useRef)(null),v=(0,Ne.useRef)(null);(0,Ne.useImperativeHandle)(d,()=>m.current,[]);let[S,x]=(0,Ne.useState)(!1),[T,w]=(0,Ne.useState)(!1),E=S||T,M=Math.min(12,Math.max(.5,r)),{ready:A,engine:G,setLayer:C,tuning:B}=wu({host:b,canvas:v,material:f,pointerTarget:m,defaults:{...Fl,bevel:9}}),k=Gw(G),F=(0,Ne.useRef)(1);F.current=Pw(B.wobble);let Y={width:64*M,height:28*M},H={width:38*M,height:24*M},K=(Y.height-H.height)/2,oe=14*M,I=Y.width-H.width-K*2,N=(0,Ne.useRef)({position:y?1:0,velocity:0,frame:0}),le=(0,Ne.useCallback)(()=>{let{position:$}=N.current,D=K+H.width/2+$*I;b.current&&(b.current.style.transform=`translate(${D}px, -50%) translateX(-50%)`),C({x:oe,y:oe,width:Y.width,height:Y.height,radius:Y.height/2,fill:Math.min(1,Math.max(0,$)),track:"rgb(120 120 128 / 0.22)",from:i})},[K,H.width,I,oe,Y.width,Y.height,i,C]);return(0,Ne.useLayoutEffect)(le,[le,A]),(0,Ne.useEffect)(()=>k(450),[E,k]),(0,Ne.useEffect)(()=>{if(!S)return;let $=()=>x(!1);return window.addEventListener("pointerup",$),window.addEventListener("pointercancel",$),()=>{window.removeEventListener("pointerup",$),window.removeEventListener("pointercancel",$)}},[S]),(0,Ne.useEffect)(()=>{let $=N.current,D=y?1:0;if(matchMedia("(prefers-reduced-motion: reduce)").matches||Math.abs(D-$.position)+Math.abs($.velocity)<.001){$.position=D,$.velocity=0,le();return}w(!0);let Q=0,de=te=>{let W=Q?Math.min(.03333333333333333,(te-Q)/1e3):.016666666666666666;Q=te;let Z=Math.max(10,32-12*F.current);if($.velocity+=((D-$.position)*260-$.velocity*Z)*W,$.position+=$.velocity*W,le(),Math.abs(D-$.position)<.02&&Math.abs($.velocity)<.35&&w(!1),Math.abs(D-$.position)+Math.abs($.velocity)<.001){$.position=D,$.velocity=0,le(),$.frame=0,w(!1);return}$.frame=requestAnimationFrame(de)};return cancelAnimationFrame($.frame),$.frame=requestAnimationFrame(de),()=>cancelAnimationFrame($.frame)},[y,le]),(0,At.jsxs)("button",{...h,ref:m,type:"button",role:"switch","aria-checked":y,"data-soap-bubble":"","data-soap-bubble-ready":A||void 0,"data-lens":E||void 0,className:`soap-bubble-toggle ${o}`.trim(),style:{width:Y.width,height:Y.height,fontSize:qa(16*M),"--soap-bubble-control-bleed":qa(oe),"--soap-bubble-toggle-color":i,"--soap-bubble-thumb-width":qa(H.width),"--soap-bubble-thumb-height":qa(H.height),...l},onPointerDown:$=>{c?.($),!$.defaultPrevented&&!u.disabled&&x(!0)},onClick:$=>{s?.($),!$.defaultPrevented&&(t===void 0&&p(!y),a?.(!y))},children:[(0,At.jsx)("canvas",{ref:v,className:"soap-bubble-control-canvas","aria-hidden":"true"}),(0,At.jsx)("span",{ref:b,className:"soap-bubble-toggle-thumb"})]})}),Nw=(0,Ne.forwardRef)(function({value:t,defaultValue:n=50,min:a=0,max:i=100,step:r=1,onValueChange:o,from:l="#0a84ff",to:s,disabled:c,label:u="Value",scale:d=1,className:f="",style:h,...g},p){let[y,m]=bo(g),[b,v]=(0,Ne.useState)(n),S=Math.min(i,Math.max(a,t??b)),x=(0,Ne.useRef)(null),T=(0,Ne.useRef)(null),w=(0,Ne.useRef)(null);(0,Ne.useImperativeHandle)(p,()=>x.current,[]);let[E,M]=(0,Ne.useState)(0),[A,G]=(0,Ne.useState)(!1),C=Math.min(12,Math.max(.5,d)),{ready:B,engine:k,setLayer:F}=wu({host:T,canvas:w,material:y,pointerTarget:x,defaults:{...Fl,bevel:8}}),Y=Gw(k),H={width:38*C,height:26*C},K=6*C,oe=44*C,I=16*C,N=i>a?(S-a)/(i-a):0,le=H.width/2+N*Math.max(0,E-H.width);return(0,Ne.useLayoutEffect)(()=>{let $=x.current,D=new ResizeObserver(()=>M($.clientWidth));return D.observe($),M($.clientWidth),()=>D.disconnect()},[]),(0,Ne.useLayoutEffect)(()=>{E&&(F({x:I,y:I+(oe-K)/2,width:E,height:K,radius:K/2,fill:le/E,track:"rgb(120 120 128 / 0.2)",from:l,to:s}),Y(A?400:250))},[E,le,l,s,oe,K,I,F,B,Y,A]),(0,Ne.useEffect)(()=>{if(!A)return;Y(400);let $=()=>G(!1);return window.addEventListener("pointerup",$),window.addEventListener("pointercancel",$),()=>{window.removeEventListener("pointerup",$),window.removeEventListener("pointercancel",$)}},[A,Y]),(0,At.jsxs)("div",{...m,ref:x,"data-soap-bubble":"","data-soap-bubble-ready":B||void 0,"data-active":A||void 0,"data-disabled":c||void 0,className:`soap-bubble-slider ${f}`.trim(),style:{height:oe,fontSize:qa(16*C),"--soap-bubble-control-bleed":qa(I),"--soap-bubble-thumb-width":qa(H.width),"--soap-bubble-thumb-height":qa(H.height),...h},children:[(0,At.jsx)("canvas",{ref:w,className:"soap-bubble-control-canvas","aria-hidden":"true"}),(0,At.jsx)("span",{ref:T,className:"soap-bubble-slider-thumb",style:{left:le}}),(0,At.jsx)("input",{type:"range",className:"soap-bubble-slider-input","aria-label":u,min:a,max:i,step:r,value:S,disabled:c,onChange:$=>{let D=Number($.target.value);t===void 0&&v(D),o?.(D)},onPointerDown:()=>G(!0),onPointerUp:()=>G(!1),onPointerCancel:()=>G(!1),onBlur:()=>G(!1)})]})}),Hw=(0,Ne.forwardRef)(function({className:t="",...n},a){return(0,At.jsx)(Zf,{...n,ref:a,className:`soap-bubble-icon-button ${t}`.trim()})}),qw=(0,Ne.forwardRef)(function({className:t="",style:n,placeholder:a="Search","aria-label":i,...r},o){let[l,s]=bo(r);return(0,At.jsxs)(Qf,{...l,radius:l.radius??9999,interactive:.4,className:`soap-bubble-search ${t}`.trim(),style:n,children:[(0,At.jsxs)("svg",{className:"soap-bubble-search-icon",viewBox:"0 0 24 24","aria-hidden":"true",children:[(0,At.jsx)("circle",{cx:"10.5",cy:"10.5",r:"6.5"}),(0,At.jsx)("path",{d:"m15.5 15.5 5 5"})]}),(0,At.jsx)("input",{...s,ref:o,type:"search",placeholder:a,"aria-label":i??a,className:"soap-bubble-search-input"})]})});function Xw({label:e,triggerLabel:t,round:n=!1,items:a,align:i="start",className:r="",style:o,...l}){let[s]=bo(l),[c,u]=(0,Ne.useState)(!1),[d,f]=(0,Ne.useState)(!1),[h,g]=(0,Ne.useState)(-1),p=(0,Ne.useRef)(null),y=(0,Ne.useRef)(null),m=(0,Ne.useRef)(null),b=(0,Ne.useRef)(null),v=(0,Ne.useRef)(null),S=(0,Ne.useRef)(null),x=(0,Ne.useRef)(null),T=(0,Ne.useRef)([]),w=(0,Ne.useRef)({progress:0,velocity:0,frame:0,from:{width:0,height:0,x:0,y:0},to:{width:0,height:0}}),E=(0,Ne.useRef)(null),M=(0,Ne.useRef)(1),A=(0,Ne.useId)(),G={...s,radius:s.radius??26},{ready:C,tuning:B,engine:k}=wu({host:y,canvas:m,material:G,interactive:!1,defaults:Fl});M.current=Pw(B.wobble),(0,Ne.useEffect)(()=>{if(!c)return;let N=le=>{p.current?.contains(le.target)||u(!1)};return document.addEventListener("pointerdown",N),()=>document.removeEventListener("pointerdown",N)},[c]),(0,Ne.useEffect)(()=>{c&&h>=0&&T.current[h]?.focus()},[c,h]);let F=(0,Ne.useCallback)(()=>{let N=x.current;if(!N)return;let{width:le,height:$}=N.getBoundingClientRect();w.current.from={width:le,height:$,x:(le-N.offsetWidth)/2,y:($-N.offsetHeight)/2}},[]),Y=(0,Ne.useCallback)(()=>{let N=w.current;if(!(!x.current||!v.current||!y.current)&&(F(),N.to={width:v.current.offsetWidth,height:v.current.offsetHeight},y.current.style.width=qa(N.to.width),y.current.style.height=qa(N.to.height),S.current)){let{from:le}=N;S.current.style.width=qa(le.width),S.current.style.height=qa(le.height),S.current.style.translate=`${i==="end"?le.x:-le.x}px ${-le.y}px`}},[i,F]),H=(0,Ne.useCallback)(()=>{let{progress:N,from:le,to:$}=w.current;if(!$.width||!$.height)return;let D=Math.max(1,le.width+($.width-le.width)*N),Q=Math.max(1,le.height+($.height-le.height)*N),de=N===1,te=1-N,W=i==="end"?$.width-D+le.x*te:-le.x*te;k.current?.setShape(de?null:{x:W,y:-le.y*te,width:D,height:Q});let Z=D/$.width,R=Q/$.height;b.current&&(b.current.style.transform=de?"":`scale(${Z}, ${R})`),v.current&&(v.current.style.transform=de?"":`scale(${1/Z}, ${1/R})`)},[i,k]);(0,Ne.useLayoutEffect)(()=>{c&&f(!0)},[c]),(0,Ne.useLayoutEffect)(()=>{if(!d)return;let N=w.current,le=c?1:0,$=()=>{N.progress=le,N.velocity=0,N.frame=0,H(),c||f(!1)};if(c&&N.progress===0){Y();let Z=E.current?.motion();Z&&k.current?.adopt(Z)}c||F();let D=()=>{if($(),!c){let Z=k.current?.motion();Z&&E.current?.adopt(Z)}};if(matchMedia("(prefers-reduced-motion: reduce)").matches)return D();H(),c&&k.current?.rebound();let Q=0,de=c?420:640,te=c?Math.max(11,46-31*M.current):46,W=Z=>{let R=Q?Math.min(.03333333333333333,(Z-Q)/1e3):.016666666666666666;if(Q=Z,N.velocity+=((le-N.progress)*de-N.velocity*te)*R,N.progress+=N.velocity*R,Math.abs(le-N.progress)+Math.abs(N.velocity)<.002)return D();H(),N.frame=requestAnimationFrame(W)};return cancelAnimationFrame(N.frame),N.frame=requestAnimationFrame(W),()=>cancelAnimationFrame(N.frame)},[c,d,H,Y,F,k]);let K=N=>{let le=a.map((D,Q)=>D.disabled?-1:Q).filter(D=>D>=0);if(!le.length)return;let $=le.indexOf(h);g(le[($+N+le.length)%le.length])},oe=()=>{u(!1),g(-1),x.current?.focus()},I=h>=0?T.current[h]:null;return(0,At.jsxs)("div",{ref:p,className:`soap-bubble-menu ${r}`.trim(),"data-align":i,"data-open":d||void 0,"data-state":c?"open":d?"closing":void 0,"data-soap-bubble-group":"",style:o,children:[(0,At.jsx)(Zf,{...s,ref:x,"aria-label":t,"aria-haspopup":"menu","aria-expanded":c,"aria-controls":A,rendererRef:E,className:n?"soap-bubble-icon-button":void 0,onClick:()=>{u(!c),g(-1)},onKeyDown:N=>{(N.key==="ArrowDown"||N.key==="ArrowUp")&&(N.preventDefault(),u(!0),g(N.key==="ArrowDown"?0:a.length-1))},children:e}),(0,At.jsxs)("div",{ref:y,id:A,role:"menu","aria-label":t,"data-soap-bubble":"","data-soap-bubble-ready":C||void 0,className:"soap-bubble-surface soap-bubble-menu-panel",style:{"--soap-bubble-radius":`${B.radius/16}em`},onKeyDown:N=>{N.key==="Escape"?(N.preventDefault(),oe()):N.key==="ArrowDown"||N.key==="ArrowUp"?(N.preventDefault(),K(N.key==="ArrowDown"?1:-1)):N.key==="Tab"&&u(!1)},onPointerLeave:()=>g(-1),"aria-hidden":!d||void 0,children:[(0,At.jsx)("canvas",{ref:m,className:"soap-bubble-surface-canvas","aria-hidden":"true"}),(0,At.jsx)("span",{ref:S,className:`soap-bubble-menu-echo ${n?"soap-bubble-icon-button":""}`.trim(),"aria-hidden":"true",children:e}),(0,At.jsx)("div",{ref:b,className:"soap-bubble-menu-clip",children:(0,At.jsxs)("div",{ref:v,className:"soap-bubble-menu-content",children:[(0,At.jsx)("span",{className:"soap-bubble-menu-highlight","aria-hidden":"true",style:I?{height:I.offsetHeight,transform:`translateY(${I.offsetTop}px)`}:{opacity:0}}),a.map((N,le)=>(0,At.jsxs)("button",{ref:$=>{T.current[le]=$},type:"button",role:"menuitem",tabIndex:le===h?0:-1,disabled:N.disabled,className:"soap-bubble-menu-item",onPointerEnter:()=>!N.disabled&&g(le),onClick:()=>{N.onSelect?.(),oe()},children:[N.icon&&(0,At.jsx)("span",{className:"soap-bubble-menu-icon",children:N.icon}),N.label]},le))]})})]})]})}var Bp={...Fp,FluidAgentOrb:Mf,FluidGlassGradient:of},Tu=new WeakMap;function m_(e,t,n={},a){let i=Bp[t];if(!i)throw new Error(`ReactDrops: no component ${t}`);let r=(0,Eu.createRef)(),o=Tu.get(e);o||(o=(0,Iw.createRoot)(e),Tu.set(e,o));let l=a==null?n.children:Eu.default.createElement("div",{className:"rd-inner",dangerouslySetInnerHTML:{__html:a}});return o.render(Eu.default.createElement(i,{...n,ref:r},l)),{ref:r,unmount:()=>{o.unmount(),Tu.delete(e)}}}function p_(e=document){e.querySelectorAll("[data-rd]").forEach(t=>{let n=Tu.get(t);n&&(n.unmount(),Tu.delete(t))})}window.RD={mount:m_,unmountAll:p_,names:Object.keys(Bp).filter(e=>/^[A-Z]/.test(e)&&typeof Bp[e]!="string")};})();
/*! Bundled license information:

react/cjs/react.production.js:
  (**
   * @license React
   * react.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.js:
  (**
   * @license React
   * scheduler.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.js:
  (**
   * @license React
   * react-dom.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom-client.production.js:
  (**
   * @license React
   * react-dom-client.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.js:
  (**
   * @license React
   * react-jsx-runtime.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

gsap/gsap-core.js:
  (*!
   * GSAP 3.15.0
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/CSSPlugin.js:
  (*!
   * CSSPlugin 3.15.0
   * https://gsap.com
   *
   * Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)
*/
