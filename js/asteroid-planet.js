(()=>{var UE=Object.create;var Qv=Object.defineProperty;var OE=Object.getOwnPropertyDescriptor;var IE=Object.getOwnPropertyNames;var PE=Object.getPrototypeOf,BE=Object.prototype.hasOwnProperty;var ua=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}};var zE=(e,t,n,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of IE(t))!BE.call(e,s)&&s!==n&&Qv(e,s,{get:()=>t[s],enumerable:!(i=OE(t,s))||i.enumerable});return e};var xp=(e,t,n)=>(n=e!=null?UE(PE(e)):{},zE(t||!e||!e.__esModule?Qv(n,"default",{value:e,enumerable:!0}):n,e));var u_=ua(Wt=>{"use strict";var bp=Symbol.for("react.transitional.element"),FE=Symbol.for("react.portal"),HE=Symbol.for("react.fragment"),GE=Symbol.for("react.strict_mode"),VE=Symbol.for("react.profiler"),kE=Symbol.for("react.consumer"),XE=Symbol.for("react.context"),WE=Symbol.for("react.forward_ref"),qE=Symbol.for("react.suspense"),YE=Symbol.for("react.memo"),n_=Symbol.for("react.lazy"),ZE=Symbol.for("react.activity"),JE=Symbol.for("react.view_transition"),jv=Symbol.iterator;function KE(e){return e===null||typeof e!="object"?null:(e=jv&&e[jv]||e["@@iterator"],typeof e=="function"?e:null)}var i_={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},s_=Object.assign,a_={};function Jr(e,t,n){this.props=e,this.context=t,this.refs=a_,this.updater=n||i_}Jr.prototype.isReactComponent={};Jr.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};Jr.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function r_(){}r_.prototype=Jr.prototype;function Ep(e,t,n){this.props=e,this.context=t,this.refs=a_,this.updater=n||i_}var Tp=Ep.prototype=new r_;Tp.constructor=Ep;s_(Tp,Jr.prototype);Tp.isPureReactComponent=!0;var $v=Array.isArray;function Mp(){}var Ie={H:null,A:null,T:null,S:null},o_=Object.prototype.hasOwnProperty;function Ap(e,t,n){var i=n.ref;return{$$typeof:bp,type:e,key:t,ref:i!==void 0?i:null,props:n}}function QE(e,t){return Ap(e.type,t,e.props)}function wp(e){return typeof e=="object"&&e!==null&&e.$$typeof===bp}function jE(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var t_=/\/+/g;function Sp(e,t){return typeof e=="object"&&e!==null&&e.key!=null?jE(""+e.key):t.toString(36)}function $E(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(Mp,Mp):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function Zr(e,t,n,i,s){var a=typeof e;(a==="undefined"||a==="boolean")&&(e=null);var r=!1;if(e===null)r=!0;else switch(a){case"bigint":case"string":case"number":r=!0;break;case"object":switch(e.$$typeof){case bp:case FE:r=!0;break;case n_:return r=e._init,Zr(r(e._payload),t,n,i,s)}}if(r)return s=s(e),r=i===""?"."+Sp(e,0):i,$v(s)?(n="",r!=null&&(n=r.replace(t_,"$&/")+"/"),Zr(s,t,n,"",function(c){return c})):s!=null&&(wp(s)&&(s=QE(s,n+(s.key==null||e&&e.key===s.key?"":(""+s.key).replace(t_,"$&/")+"/")+r)),t.push(s)),1;r=0;var o=i===""?".":i+":";if($v(e))for(var l=0;l<e.length;l++)i=e[l],a=o+Sp(i,l),r+=Zr(i,t,n,a,s);else if(l=KE(e),typeof l=="function")for(e=l.call(e),l=0;!(i=e.next()).done;)i=i.value,a=o+Sp(i,l++),r+=Zr(i,t,n,a,s);else if(a==="object"){if(typeof e.then=="function")return Zr($E(e),t,n,i,s);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return r}function Cu(e,t,n){if(e==null)return e;var i=[],s=0;return Zr(e,i,"","",function(a){return t.call(n,a,s++)}),i}function tT(e){if(e._status===-1){var t=e._result,n=t();n.then(function(i){(e._status===0||e._status===-1)&&(e._status=1,e._result=i,n.status===void 0&&(n.status="fulfilled",n.value=i))},function(i){(e._status===0||e._status===-1)&&(e._status=2,e._result=i,n.status===void 0&&(n.status="rejected",n.reason=i))}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var e_=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function l_(e){var t=Ie.T,n={};n.types=t!==null?t.types:null,Ie.T=n;try{var i=e(),s=Ie.S;s!==null&&s(n,i),typeof i=="object"&&i!==null&&typeof i.then=="function"&&i.then(Mp,e_)}catch(a){e_(a)}finally{t!==null&&n.types!==null&&(t.types=n.types),Ie.T=t}}function c_(e){var t=Ie.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else l_(c_.bind(null,e))}var eT={map:Cu,forEach:function(e,t,n){Cu(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return Cu(e,function(){t++}),t},toArray:function(e){return Cu(e,function(t){return t})||[]},only:function(e){if(!wp(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};Wt.Activity=ZE;Wt.Children=eT;Wt.Component=Jr;Wt.Fragment=HE;Wt.Profiler=VE;Wt.PureComponent=Ep;Wt.StrictMode=GE;Wt.Suspense=qE;Wt.ViewTransition=JE;Wt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Ie;Wt.__COMPILER_RUNTIME={__proto__:null,c:function(e){return Ie.H.useMemoCache(e)}};Wt.addTransitionType=c_;Wt.cache=function(e){return function(){return e.apply(null,arguments)}};Wt.cacheSignal=function(){return null};Wt.cloneElement=function(e,t,n){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var i=s_({},e.props),s=e.key;if(t!=null)for(a in t.key!==void 0&&(s=""+t.key),t)!o_.call(t,a)||a==="key"||a==="__self"||a==="__source"||a==="ref"&&t.ref===void 0||(i[a]=t[a]);var a=arguments.length-2;if(a===1)i.children=n;else if(1<a){for(var r=Array(a),o=0;o<a;o++)r[o]=arguments[o+2];i.children=r}return Ap(e.type,s,i)};Wt.createContext=function(e){return e={$$typeof:XE,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:kE,_context:e},e};Wt.createElement=function(e,t,n){var i,s={},a=null;if(t!=null)for(i in t.key!==void 0&&(a=""+t.key),t)o_.call(t,i)&&i!=="key"&&i!=="__self"&&i!=="__source"&&(s[i]=t[i]);var r=arguments.length-2;if(r===1)s.children=n;else if(1<r){for(var o=Array(r),l=0;l<r;l++)o[l]=arguments[l+2];s.children=o}if(e&&e.defaultProps)for(i in r=e.defaultProps,r)s[i]===void 0&&(s[i]=r[i]);return Ap(e,a,s)};Wt.createRef=function(){return{current:null}};Wt.forwardRef=function(e){return{$$typeof:WE,render:e}};Wt.isValidElement=wp;Wt.lazy=function(e){return{$$typeof:n_,_payload:{_status:-1,_result:e},_init:tT}};Wt.memo=function(e,t){return{$$typeof:YE,type:e,compare:t===void 0?null:t}};Wt.startTransition=l_;Wt.unstable_useCacheRefresh=function(){return Ie.H.useCacheRefresh()};Wt.use=function(e){return Ie.H.use(e)};Wt.useActionState=function(e,t,n){return Ie.H.useActionState(e,t,n)};Wt.useCallback=function(e,t){return Ie.H.useCallback(e,t)};Wt.useContext=function(e){return Ie.H.useContext(e)};Wt.useDebugValue=function(){};Wt.useDeferredValue=function(e,t){return Ie.H.useDeferredValue(e,t)};Wt.useEffect=function(e,t){return Ie.H.useEffect(e,t)};Wt.useEffectEvent=function(e){return Ie.H.useEffectEvent(e)};Wt.useId=function(){return Ie.H.useId()};Wt.useImperativeHandle=function(e,t,n){return Ie.H.useImperativeHandle(e,t,n)};Wt.useInsertionEffect=function(e,t){return Ie.H.useInsertionEffect(e,t)};Wt.useLayoutEffect=function(e,t){return Ie.H.useLayoutEffect(e,t)};Wt.useMemo=function(e,t){return Ie.H.useMemo(e,t)};Wt.useOptimistic=function(e,t){return Ie.H.useOptimistic(e,t)};Wt.useReducer=function(e,t,n){return Ie.H.useReducer(e,t,n)};Wt.useRef=function(e){return Ie.H.useRef(e)};Wt.useState=function(e){return Ie.H.useState(e)};Wt.useSyncExternalStore=function(e,t,n){return Ie.H.useSyncExternalStore(e,t,n)};Wt.useTransition=function(){return Ie.H.useTransition()};Wt.version="19.3.1"});var Cl=ua((sL,h_)=>{"use strict";h_.exports=u_()});var S_=ua(ke=>{"use strict";function Dp(e,t){var n=e.length;e.push(t);t:for(;0<n;){var i=n-1>>>1,s=e[i];if(0<Nu(s,t))e[i]=t,e[n]=s,n=i;else break t}}function ls(e){return e.length===0?null:e[0]}function Lu(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;t:for(var i=0,s=e.length,a=s>>>1;i<a;){var r=2*(i+1)-1,o=e[r],l=r+1,c=e[l];if(0>Nu(o,n))l<s&&0>Nu(c,o)?(e[i]=c,e[l]=n,i=l):(e[i]=o,e[r]=n,i=r);else if(l<s&&0>Nu(c,n))e[i]=c,e[l]=n,i=l;else break t}}return t}function Nu(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}ke.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(f_=performance,ke.unstable_now=function(){return f_.now()}):(Rp=Date,d_=Rp.now(),ke.unstable_now=function(){return Rp.now()-d_});var f_,Rp,d_,Ds=[],ha=[],nT=1,Ui=null,Hn=3,Lp=!1,Nl=!1,Dl=!1,Up=!1,g_=typeof setTimeout=="function"?setTimeout:null,v_=typeof clearTimeout=="function"?clearTimeout:null,p_=typeof setImmediate<"u"?setImmediate:null;function Du(e){for(var t=ls(ha);t!==null;){if(t.callback===null)Lu(ha);else if(t.startTime<=e)Lu(ha),t.sortIndex=t.expirationTime,Dp(Ds,t);else break;t=ls(ha)}}function Op(e){if(Dl=!1,Du(e),!Nl)if(ls(Ds)!==null)Nl=!0,Qr||(Qr=!0,Kr());else{var t=ls(ha);t!==null&&Ip(Op,t.startTime-e)}}var Qr=!1,Ll=-1,__=5,y_=-1;function x_(){return Up?!0:!(ke.unstable_now()-y_<__)}function Cp(){if(Up=!1,Qr){var e=ke.unstable_now();y_=e;var t=!0;try{t:{Nl=!1,Dl&&(Dl=!1,v_(Ll),Ll=-1),Lp=!0;var n=Hn;try{e:{for(Du(e),Ui=ls(Ds);Ui!==null&&!(Ui.expirationTime>e&&x_());){var i=Ui.callback;if(typeof i=="function"){Ui.callback=null,Hn=Ui.priorityLevel;var s=i(Ui.expirationTime<=e);if(e=ke.unstable_now(),typeof s=="function"){Ui.callback=s,Du(e),t=!0;break e}Ui===ls(Ds)&&Lu(Ds),Du(e)}else Lu(Ds);Ui=ls(Ds)}if(Ui!==null)t=!0;else{var a=ls(ha);a!==null&&Ip(Op,a.startTime-e),t=!1}}break t}finally{Ui=null,Hn=n,Lp=!1}t=void 0}}finally{t?Kr():Qr=!1}}}var Kr;typeof p_=="function"?Kr=function(){p_(Cp)}:typeof MessageChannel<"u"?(Np=new MessageChannel,m_=Np.port2,Np.port1.onmessage=Cp,Kr=function(){m_.postMessage(null)}):Kr=function(){g_(Cp,0)};var Np,m_;function Ip(e,t){Ll=g_(function(){e(ke.unstable_now())},t)}ke.unstable_IdlePriority=5;ke.unstable_ImmediatePriority=1;ke.unstable_LowPriority=4;ke.unstable_NormalPriority=3;ke.unstable_Profiling=null;ke.unstable_UserBlockingPriority=2;ke.unstable_cancelCallback=function(e){e.callback=null};ke.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):__=0<e?Math.floor(1e3/e):5};ke.unstable_getCurrentPriorityLevel=function(){return Hn};ke.unstable_next=function(e){switch(Hn){case 1:case 2:case 3:var t=3;break;default:t=Hn}var n=Hn;Hn=t;try{return e()}finally{Hn=n}};ke.unstable_requestPaint=function(){Up=!0};ke.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=Hn;Hn=e;try{return t()}finally{Hn=n}};ke.unstable_scheduleCallback=function(e,t,n){var i=ke.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?i+n:i):n=i,e){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=n+s,e={id:nT++,callback:t,priorityLevel:e,startTime:n,expirationTime:s,sortIndex:-1},n>i?(e.sortIndex=n,Dp(ha,e),ls(Ds)===null&&e===ls(ha)&&(Dl?(v_(Ll),Ll=-1):Dl=!0,Ip(Op,n-i))):(e.sortIndex=s,Dp(Ds,e),Nl||Lp||(Nl=!0,Qr||(Qr=!0,Kr()))),e};ke.unstable_shouldYield=x_;ke.unstable_wrapCallback=function(e){var t=Hn;return function(){var n=Hn;Hn=t;try{return e.apply(this,arguments)}finally{Hn=n}}}});var b_=ua((rL,M_)=>{"use strict";M_.exports=S_()});var A_=ua(Gn=>{"use strict";var iT=Cl();function T_(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function fa(){}var Jn={d:{f:fa,r:function(){throw Error(T_(522))},D:fa,C:fa,L:fa,m:fa,X:fa,S:fa,M:fa},p:0,findDOMNode:null},sT=Symbol.for("react.portal"),aT=Symbol.for("react.recoverable"),E_=Symbol.for("react.optimistic_key");function rT(e,t,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:sT,key:i==null?null:i===E_?E_:""+i,children:e,containerInfo:t,implementation:n}}var Ul=iT.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Uu(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}Gn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Jn;Gn.browser=function(e){return{$$typeof:aT,_reason:e}};Gn.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(T_(299));return rT(e,t,null,n)};Gn.flushSync=function(e){var t=Ul.T,n=Jn.p;try{if(Ul.T=null,Jn.p=2,e)return e()}finally{Ul.T=t,Jn.p=n,Jn.d.f()}};Gn.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,Jn.d.C(e,t))};Gn.prefetchDNS=function(e){typeof e=="string"&&Jn.d.D(e)};Gn.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var n=t.as,i=Uu(n,t.crossOrigin),s=typeof t.integrity=="string"?t.integrity:void 0,a=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;n==="style"?Jn.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:i,integrity:s,fetchPriority:a}):n==="script"&&Jn.d.X(e,{crossOrigin:i,integrity:s,fetchPriority:a,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};Gn.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var n=Uu(t.as,t.crossOrigin);Jn.d.M(e,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}}else t==null&&Jn.d.M(e)};Gn.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var n=t.as,i=Uu(n,t.crossOrigin);Jn.d.L(e,n,{crossOrigin:i,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};Gn.preloadModule=function(e,t){if(typeof e=="string")if(t){var n=Uu(t.as,t.crossOrigin);Jn.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}else Jn.d.m(e)};Gn.requestFormReset=function(e){Jn.d.r(e)};Gn.unstable_batchedUpdates=function(e,t){return e(t)};Gn.useFormState=function(e,t,n){return Ul.H.useFormState(e,t,n)};Gn.useFormStatus=function(){return Ul.H.useHostTransitionStatus()};Gn.version="19.3.1"});var C_=ua((lL,R_)=>{"use strict";function w_(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(w_)}catch(e){console.error(e)}}w_(),R_.exports=A_()});var mb=ua(mf=>{"use strict";var _n=b_(),px=Cl(),oT=C_();function et(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function mx(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function xc(e){for(var t=e,n=t;n&&!n.alternate;)t=n,(t.flags&4098)!==0&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function gx(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function vx(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function N_(e){if(xc(e)!==e)throw Error(et(188))}function lT(e){var t=e.alternate;if(!t){if(t=xc(e),t===null)throw Error(et(188));return t!==e?null:e}for(var n=e,i=t;;){var s=n.return;if(s===null)break;var a=s.alternate;if(a===null){if(i=s.return,i!==null){n=i;continue}break}if(s.child===a.child){for(a=s.child;a;){if(a===n)return N_(s),e;if(a===i)return N_(s),t;a=a.sibling}throw Error(et(188))}if(n.return!==i.return)n=s,i=a;else{for(var r=!1,o=s.child;o;){if(o===n){r=!0,n=s,i=a;break}if(o===i){r=!0,i=s,n=a;break}o=o.sibling}if(!r){for(o=a.child;o;){if(o===n){r=!0,n=a,i=s;break}if(o===i){r=!0,i=a,n=s;break}o=o.sibling}if(!r)throw Error(et(189))}}if(n.alternate!==i)throw Error(et(190))}if(n.tag!==3)throw Error(et(188));return n.stateNode.current===n?e:t}function _x(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=_x(e),t!==null)return t;e=e.sibling}return null}function ui(e,t,n,i,s,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,i,s,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&ui(e.child,t,n,i,s,a))return!0;e=e.sibling}return!1}function wr(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function D_(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function yx(e){var t=[null,null],n=wr(e);return n===null||xx(t,e,n.child,{foundSelf:!1}),t}function xx(e,t,n,i){for(;n!==null;){if(n===t)i.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(i.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&xx(e,t,n.child,i))return!0;n=n.sibling}return!1}function vn(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(et(559))}}var so=null,dm=null;function cT(e,t,n){return e===n?!0:e===t?(so=e,!0):!1}function uT(e,t,n){return e===n?(dm=e,!1):e===t?(dm!==null&&(so=e),!0):!1}function L_(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function pm(e,t,n){for(var i=0,s=e;s;s=n(s))i++;s=0;for(var a=t;a;a=n(a))s++;for(;0<i-s;)e=n(e),i--;for(;0<s-i;)t=n(t),s--;for(;i--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var Ne=Object.assign,hT=Symbol.for("react.element"),Ou=Symbol.for("react.transitional.element"),Hl=Symbol.for("react.portal"),ao=Symbol.for("react.fragment"),Sx=Symbol.for("react.strict_mode"),mm=Symbol.for("react.profiler"),Mx=Symbol.for("react.consumer"),ps=Symbol.for("react.context"),E0=Symbol.for("react.forward_ref"),gm=Symbol.for("react.suspense"),vm=Symbol.for("react.suspense_list"),T0=Symbol.for("react.memo"),ga=Symbol.for("react.lazy"),_m=Symbol.for("react.activity"),fT=Symbol.for("react.legacy_hidden"),dT=Symbol.for("react.memo_cache_sentinel"),ym=Symbol.for("react.view_transition"),pT=Symbol.for("react.recoverable"),U_=Symbol.iterator;function Ol(e){return e===null||typeof e!="object"?null:(e=U_&&e[U_]||e["@@iterator"],typeof e=="function"?e:null)}var mT=Symbol.for("react.client.reference");function xm(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===mT?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case ao:return"Fragment";case mm:return"Profiler";case Sx:return"StrictMode";case gm:return"Suspense";case vm:return"SuspenseList";case _m:return"Activity";case ym:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case Hl:return"Portal";case ps:return e.displayName||"Context";case Mx:return(e._context.displayName||"Context")+".Consumer";case E0:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case T0:return t=e.displayName||null,t!==null?t:xm(e.type)||"Memo";case ga:t=e._payload,e=e._init;try{return xm(e(t))}catch{}}return null}var Gl=Array.isArray,Gt=px.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ve=oT.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,pr={pending:!1,data:null,method:null,action:null},Sm=[],ro=-1;function Ss(e){return{current:e}}function Un(e){0>ro||(e.current=Sm[ro],Sm[ro]=null,ro--)}function ze(e,t){ro++,Sm[ro]=e.current,e.current=t}var _s=Ss(null),sc=Ss(null),Ta=Ss(null),xh=Ss(null);function Sh(e,t){switch(ze(Ta,t),ze(sc,e),ze(_s,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Yy(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Yy(t),e=XM(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Un(_s),ze(_s,e)}function wo(){Un(_s),Un(sc),Un(Ta)}function Mm(e){var t=e.memoizedState;t!==null&&(Bo._currentValue=t.memoizedState,ze(xh,e)),t=_s.current;var n=XM(t,e.type);t!==n&&(ze(sc,e),ze(_s,n))}function Mh(e){sc.current===e&&(Un(_s),Un(sc)),xh.current===e&&(Un(xh),Bo._currentValue=pr)}var Pp,O_;function pa(e){if(Pp===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);Pp=t&&t[1]||"",O_=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Pp+e+O_}var Bp=!1;function zp(e,t){if(!e||Bp)return"";Bp=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(t){var p=function(){throw Error()};if(Object.defineProperty(p.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(p,[])}catch(v){var u=v}Reflect.construct(e,[],p)}else{try{p.call()}catch(v){u=v}p=!1;try{var d=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),p=!0,new e}finally{p&&(d!==void 0?Object.defineProperty(e.prototype,"props",d):delete e.prototype.props)}}}else{try{throw Error()}catch(v){u=v}(p=e())&&typeof p.catch=="function"&&p.catch(function(){})}}catch(v){if(v&&u&&typeof v.stack=="string")return[v.stack,u.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var s=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");s&&s.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var a=i.DetermineComponentFrameRoot(),r=a[0],o=a[1];if(r&&o){var l=r.split(`
`),c=o.split(`
`);for(s=i=0;i<l.length&&!l[i].includes("DetermineComponentFrameRoot");)i++;for(;s<c.length&&!c[s].includes("DetermineComponentFrameRoot");)s++;if(i===l.length||s===c.length)for(i=l.length-1,s=c.length-1;1<=i&&0<=s&&l[i]!==c[s];)s--;for(;1<=i&&0<=s;i--,s--)if(l[i]!==c[s]){if(i!==1||s!==1)do if(i--,s--,0>s||l[i]!==c[s]){var f=`
`+l[i].replace(" at new "," at ");return e.displayName&&f.includes("<anonymous>")&&(f=f.replace("<anonymous>",e.displayName)),f}while(1<=i&&0<=s);break}}}finally{Bp=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?pa(n):""}function gT(e,t){switch(e.tag){case 26:case 27:case 5:return pa(e.type);case 16:return pa("Lazy");case 13:return e.child!==t&&t!==null?pa("Suspense Fallback"):pa("Suspense");case 19:return pa("SuspenseList");case 0:case 15:return zp(e.type,!1);case 11:return zp(e.type.render,!1);case 1:return zp(e.type,!0);case 31:return pa("Activity");case 30:return pa("ViewTransition");default:return""}}function I_(e){try{var t="",n=null;do t+=gT(e,n),n=e,e=e.return;while(e);return t}catch(i){return`
Error generating stack: `+i.message+`
`+i.stack}}var bm=Object.prototype.hasOwnProperty,A0=_n.unstable_scheduleCallback,Fp=_n.unstable_cancelCallback,vT=_n.unstable_shouldYield,_T=_n.unstable_requestPaint,Mi=_n.unstable_now,yT=_n.unstable_getCurrentPriorityLevel,bx=_n.unstable_ImmediatePriority,Ex=_n.unstable_UserBlockingPriority,bh=_n.unstable_NormalPriority,xT=_n.unstable_LowPriority,Tx=_n.unstable_IdlePriority,ST=_n.log,MT=_n.unstable_setDisableYieldValue,Sc=null,bi=null;function ya(e){if(typeof ST=="function"&&MT(e),bi&&typeof bi.setStrictMode=="function")try{bi.setStrictMode(Sc,e)}catch{}}var Ei=Math.clz32?Math.clz32:TT,bT=Math.log,ET=Math.LN2;function TT(e){return e>>>=0,e===0?32:31-(bT(e)/ET|0)|0}var Iu=256,Pu=262144,Bu=4194304;function cr(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Jh(e,t,n){var i=e.pendingLanes;if(i===0)return 0;var s=0,a=e.suspendedLanes,r=e.pingedLanes;e=e.warmLanes;var o=i&134217727;return o!==0?(i=o&~a,i!==0?s=cr(i):(r&=o,r!==0?s=cr(r):n||(n=o&~e,n!==0&&(s=cr(n))))):(o=i&~a,o!==0?s=cr(o):r!==0?s=cr(r):n||(n=i&~e,n!==0&&(s=cr(n)))),s===0?0:t!==0&&t!==s&&(t&a)===0&&(a=s&-s,n=t&-t,a>=n||a===32&&(n&4194048)!==0)?t:s}function Mc(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function Ax(e,t){(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var i=31-Ei(n),s=1<<i;t|=e[i],n&=~s}return t}function AT(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function wx(){var e=Bu;return Bu<<=1,(Bu&62914560)===0&&(Bu=4194304),e}function Hp(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function bc(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function wT(e,t,n,i,s,a){var r=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var o=e.entanglements,l=e.expirationTimes,c=e.hiddenUpdates;for(n=r&~n;0<n;){var f=31-Ei(n),p=1<<f;o[f]=0,l[f]=-1;var u=c[f];if(u!==null)for(c[f]=null,f=0;f<u.length;f++){var d=u[f];d!==null&&(d.lane&=-536870913)}n&=~p}i!==0&&Rx(e,i,0),a!==0&&s===0&&e.tag!==0&&(e.suspendedLanes|=a&~(r&~t))}function Rx(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var i=31-Ei(t);e.entangledLanes|=t,e.entanglements[i]=e.entanglements[i]|1073741824|n&261930}function Cx(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var i=31-Ei(n),s=1<<i;s&t|e[i]&t&&(e[i]|=t),n&=~s}}function Nx(e,t){var n=t&-t;return n=(n&42)!==0?1:w0(n),(n&(e.suspendedLanes|t))!==0?0:n}function w0(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function R0(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Dx(){var e=ve.p;return e!==0?e:(e=window.event,e===void 0?32:fb(e.type))}function P_(e,t){var n=ve.p;try{return ve.p=e,t()}finally{ve.p=n}}var Xs=Math.random().toString(36).slice(2),Dn="__reactFiber$"+Xs,hi="__reactProps$"+Xs,Ho="__reactContainer$"+Xs,B_="__reactEvents$"+Xs,RT="__reactListeners$"+Xs,CT="__reactHandles$"+Xs,z_="__reactResources$"+Xs,Ec="__reactMarker$"+Xs,Eh="__reactLoad$"+Xs;function Kh(e){delete e[Dn],delete e[hi],delete e[RT],delete e[CT]}function fr(e){var t;if(t=e[Dn])return t;for(var n=e.parentNode;n;){if(t=n[Ho]||n[Dn]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=ex(e);e!==null;){if(n=e[Dn])return n;e=ex(e)}return t}e=n,n=e.parentNode}return null}function Go(e){if(e=e[Dn]||e[Ho]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Vl(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(et(33))}function vo(e){var t=e[z_];return t||(t=e[z_]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function En(e){e[Ec]=!0}function Lx(e){e[Eh]=void 0}var Ux=new Set,Ox={};function Rr(e,t){Ro(e,t),Ro(e+"Capture",t)}function Ro(e,t){for(Ox[e]=t,e=0;e<t.length;e++)Ux.add(t[e])}var NT=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),F_={},H_={};function DT(e){return bm.call(H_,e)?!0:bm.call(F_,e)?!1:NT.test(e)?H_[e]=!0:(F_[e]=!0,!1)}var de=!1;function G_(){var e=de;return de=!1,e}function eh(e,t,n){if(DT(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var i=t.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,n)}}function zu(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,n)}}function Ls(e,t,n,i){if(i===null)e.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,i)}}function _i(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Ix(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function LT(e,t,n){var i=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof i<"u"&&typeof i.get=="function"&&typeof i.set=="function"){var s=i.get,a=i.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return s.call(this)},set:function(r){n=""+r,a.call(this,r)}}),Object.defineProperty(e,t,{enumerable:i.enumerable}),{getValue:function(){return n},setValue:function(r){n=""+r},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Em(e){if(!e._valueTracker){var t=Ix(e)?"checked":"value";e._valueTracker=LT(e,t,""+e[t])}}function Px(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),i="";return e&&(i=Ix(e)?e.checked?"true":"false":e.value),e=i,e!==n?(t.setValue(e),!0):!1}var UT=/[\n"\\]/g;function zi(e){return e.replace(UT,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Tm(e,t,n,i,s,a,r,o){e.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?e.type=r:e.removeAttribute("type"),t!=null?r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+_i(t)):e.value!==""+_i(t)&&(e.value=""+_i(t)):r!=="submit"&&r!=="reset"||e.removeAttribute("value"),t!=null?r==="number"&&e.value==t?Gp(e,_i(e.value)):Gp(e,_i(t)):n!=null?Gp(e,_i(n)):i!=null&&e.removeAttribute("value"),s==null&&a!=null&&(e.defaultChecked=!!a),s!=null&&(e.checked=s&&typeof s!="function"&&typeof s!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.name=""+_i(o):e.removeAttribute("name")}function Bx(e,t,n,i,s,a,r,o){if(a!=null&&typeof a!="function"&&typeof a!="symbol"&&typeof a!="boolean"&&(e.type=a),t!=null||n!=null){if(!(a!=="submit"&&a!=="reset"||t!=null)){Em(e);return}n=n!=null?""+_i(n):"",t=t!=null?""+_i(t):n,o||t===e.value||(e.value=t),e.defaultValue=t}i=i??s,i=typeof i!="function"&&typeof i!="symbol"&&!!i,e.checked=o?e.checked:!!i,e.defaultChecked=!!i,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.name=r),Em(e)}function Gp(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function _o(e,t,n,i){if(e=e.options,t){t={};for(var s=0;s<n.length;s++)t["$"+n[s]]=!0;for(n=0;n<e.length;n++)s=t.hasOwnProperty("$"+e[n].value),e[n].selected!==s&&(e[n].selected=s),s&&i&&(e[n].defaultSelected=!0)}else{for(n=""+_i(n),t=null,s=0;s<e.length;s++){if(e[s].value===n){e[s].selected=!0,i&&(e[s].defaultSelected=!0);return}t!==null||e[s].disabled||(t=e[s])}t!==null&&(t.selected=!0)}}function zx(e,t,n){if(t!=null&&(t=""+_i(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+_i(n):""}function Fx(e,t,n,i){if(t==null){if(i!=null){if(n!=null)throw Error(et(92));if(Gl(i)){if(1<i.length)throw Error(et(93));i=i[0]}n=i}n==null&&(n=""),t=n}n=_i(t),e.defaultValue=n,i=e.textContent,i===n&&i!==""&&i!==null&&(e.value=i),Em(e)}function Co(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var OT=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function V_(e,t,n){var i=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?i?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":i?e.setProperty(t,n):typeof n!="number"||n===0||OT.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function Hx(e,t,n){if(t!=null&&typeof t!="object")throw Error(et(62));if(e=e.style,n!=null){for(var i in n)!n.hasOwnProperty(i)||t!=null&&t.hasOwnProperty(i)||(i.indexOf("--")===0?e.setProperty(i,""):i==="float"?e.cssFloat="":e[i]="",de=!0);for(var s in t)i=t[s],t.hasOwnProperty(s)&&n[s]!==i&&(V_(e,s,i),de=!0)}else for(var a in t)t.hasOwnProperty(a)&&V_(e,a,t[a])}function C0(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var IT=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),PT=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function nh(e){return PT.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function ms(){}var Am=null;function N0(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var oo=null,yo=null;function k_(e){var t=Go(e);if(t&&(e=t.stateNode)){var n=e[hi]||null;t:switch(e=t.stateNode,t.type){case"input":if(Tm(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+zi(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var i=n[t];if(i!==e&&i.form===e.form){var s=i[hi]||null;if(!s)throw Error(et(90));Tm(i,s.value,s.defaultValue,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name)}}for(t=0;t<n.length;t++)i=n[t],i.form===e.form&&Px(i)}break t;case"textarea":zx(e,n.value,n.defaultValue);break t;case"select":t=n.value,t!=null&&_o(e,!!n.multiple,t,!1)}}}var Vp=!1;function Gx(e,t,n){if(Vp)return e(t,n);Vp=!0;try{var i=e(t);return i}finally{if(Vp=!1,(oo!==null||yo!==null)&&(hf(),oo&&(t=oo,e=yo,yo=oo=null,k_(t),e)))for(t=0;t<e.length;t++)k_(e[t])}}function ac(e,t){var n=e.stateNode;if(n===null)return null;var i=n[hi]||null;if(i===null)return null;n=i[t];t:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(e=e.type,i=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!i;break t;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(et(231,t,typeof n));return n}var zs=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),wm=!1;if(zs)try{jr={},Object.defineProperty(jr,"passive",{get:function(){wm=!0}}),window.addEventListener("test",jr,jr),window.removeEventListener("test",jr,jr)}catch{wm=!1}var jr,xa=null,D0=null,ih=null;function Vx(){if(ih)return ih;var e,t=D0,n=t.length,i,s="value"in xa?xa.value:xa.textContent,a=s.length;for(e=0;e<n&&t[e]===s[e];e++);var r=n-e;for(i=1;i<=r&&t[n-i]===s[a-i];i++);return ih=s.slice(e,1<i?1-i:void 0)}function sh(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Fu(){return!0}function X_(){return!1}function $n(e){function t(n,i,s,a,r){this._reactName=n,this._targetInst=s,this.type=i,this.nativeEvent=a,this.target=r,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(n=e[o],this[o]=n?n(a):a[o]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?Fu:X_,this.isPropagationStopped=X_,this}return Ne(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Fu)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Fu)},persist:function(){},isPersistent:Fu}),t}var Ha={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Qh=$n(Ha),Tc=Ne({},Ha,{view:0,detail:0}),BT=$n(Tc),kp,Xp,Il,jh=Ne({},Tc,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:L0,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Il&&(Il&&e.type==="mousemove"?(kp=e.screenX-Il.screenX,Xp=e.screenY-Il.screenY):Xp=kp=0,Il=e),kp)},movementY:function(e){return"movementY"in e?e.movementY:Xp}}),W_=$n(jh),zT=Ne({},jh,{dataTransfer:0}),FT=$n(zT),HT=Ne({},Tc,{relatedTarget:0}),Wp=$n(HT),GT=Ne({},Ha,{animationName:0,elapsedTime:0,pseudoElement:0}),VT=$n(GT),kT=Ne({},Ha,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),XT=$n(kT),WT=Ne({},Ha,{data:0}),q_=$n(WT),qT={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},YT={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},ZT={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function JT(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=ZT[e])?!!t[e]:!1}function L0(){return JT}var KT=Ne({},Tc,{key:function(e){if(e.key){var t=qT[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=sh(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?YT[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:L0,charCode:function(e){return e.type==="keypress"?sh(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?sh(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),QT=$n(KT),jT=Ne({},jh,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Y_=$n(jT),$T=Ne({},Ha,{submitter:0}),tA=$n($T),eA=Ne({},Tc,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:L0}),nA=$n(eA),iA=Ne({},Ha,{propertyName:0,elapsedTime:0,pseudoElement:0}),sA=$n(iA),aA=Ne({},jh,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),rA=$n(aA),oA=Ne({},Ha,{newState:0,oldState:0,source:0}),lA=$n(oA),cA=[9,13,27,32],U0=zs&&"CompositionEvent"in window,Wl=null;zs&&"documentMode"in document&&(Wl=document.documentMode);var uA=zs&&"TextEvent"in window&&!Wl,kx=zs&&(!U0||Wl&&8<Wl&&11>=Wl),Z_=" ",J_=!1;function Xx(e,t){switch(e){case"keyup":return cA.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Wx(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var lo=!1;function hA(e,t){switch(e){case"compositionend":return Wx(t);case"keypress":return t.which!==32?null:(J_=!0,Z_);case"textInput":return e=t.data,e===Z_&&J_?null:e;default:return null}}function fA(e,t){if(lo)return e==="compositionend"||!U0&&Xx(e,t)?(e=Vx(),ih=D0=xa=null,lo=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return kx&&t.locale!=="ko"?null:t.data;default:return null}}var dA={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function K_(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!dA[e.type]:t==="textarea"}function qx(e,t,n,i){oo?yo?yo.push(i):yo=[i]:oo=i,t=qh(t,"onChange"),0<t.length&&(n=new Qh("onChange","change",null,n,i),e.push({event:n,listeners:t}))}var ql=null,rc=null;function pA(e){GM(e,0)}function $h(e){var t=Vl(e);if(Px(t))return e}function Q_(e,t){if(e==="change")return t}var Yx=!1;zs&&(zs?(Gu="oninput"in document,Gu||(qp=document.createElement("div"),qp.setAttribute("oninput","return;"),Gu=typeof qp.oninput=="function"),Hu=Gu):Hu=!1,Yx=Hu&&(!document.documentMode||9<document.documentMode));var Hu,Gu,qp;function j_(){ql&&(ql.detachEvent("onpropertychange",Zx),rc=ql=null)}function Zx(e){if(e.propertyName==="value"&&$h(rc)){var t=[];qx(t,rc,e,N0(e)),Gx(pA,t)}}function mA(e,t,n){e==="focusin"?(j_(),ql=t,rc=n,ql.attachEvent("onpropertychange",Zx)):e==="focusout"&&j_()}function gA(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return $h(rc)}function vA(e,t){if(e==="click")return $h(t)}function _A(e,t){if(e==="input"||e==="change")return $h(t)}function yA(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Ai=typeof Object.is=="function"?Object.is:yA;function oc(e,t){if(Ai(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),i=Object.keys(t);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var s=n[i];if(!bm.call(t,s)||!Ai(e[s],t[s]))return!1}return!0}function Rm(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function $_(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function ty(e,t){var n=$_(e);e=0;for(var i;n;){if(n.nodeType===3){if(i=e+n.textContent.length,e<=t&&i>=t)return{node:n,offset:t-e};e=i}t:{for(;n;){if(n.nextSibling){n=n.nextSibling;break t}n=n.parentNode}n=void 0}n=$_(n)}}function Jx(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Jx(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Kx(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Rm(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Rm(e.document)}return t}function O0(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var xA=zs&&"documentMode"in document&&11>=document.documentMode,co=null,Cm=null,Yl=null,Nm=!1;function ey(e,t,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Nm||co==null||co!==Rm(i)||(i=co,"selectionStart"in i&&O0(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Yl&&oc(Yl,i)||(Yl=i,i=qh(Cm,"onSelect"),0<i.length&&(t=new Qh("onSelect","select",null,t,n),e.push({event:t,listeners:i}),t.target=co)))}function or(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var uo={animationend:or("Animation","AnimationEnd"),animationiteration:or("Animation","AnimationIteration"),animationstart:or("Animation","AnimationStart"),transitionrun:or("Transition","TransitionRun"),transitionstart:or("Transition","TransitionStart"),transitioncancel:or("Transition","TransitionCancel"),transitionend:or("Transition","TransitionEnd")},Yp={},Qx={};zs&&(Qx=document.createElement("div").style,"AnimationEvent"in window||(delete uo.animationend.animation,delete uo.animationiteration.animation,delete uo.animationstart.animation),"TransitionEvent"in window||delete uo.transitionend.transition);function Cr(e){if(Yp[e])return Yp[e];if(!uo[e])return e;var t=uo[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Qx)return Yp[e]=t[n];return e}var jx=Cr("animationend"),$x=Cr("animationiteration"),tS=Cr("animationstart"),SA=Cr("transitionrun"),MA=Cr("transitionstart"),bA=Cr("transitioncancel"),eS=Cr("transitionend"),nS=new Map,Dm="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Dm.push("scrollEnd");function es(e,t){nS.set(e,t),Rr(t,[e])}var EA=0;function Fs(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=ts.identifierPrefix;var n=EA++;return e="_"+e+"t_"+n.toString(32)+"_",t.autoName=e}function ny(e){if(e==null||typeof e=="string")return e;var t=null,n=Ao;if(n!==null)for(var i=0;i<n.length;i++){var s=e[n[i]];if(s!=null){if(s==="none")return"none";t=t==null?s:t+(" "+s)}}return t??e.default}function Ws(e,t){return e=ny(e),t=ny(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var Th=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Ii=[],ho=0,I0=0;function tf(){for(var e=ho,t=I0=ho=0;t<e;){var n=Ii[t];Ii[t++]=null;var i=Ii[t];Ii[t++]=null;var s=Ii[t];Ii[t++]=null;var a=Ii[t];if(Ii[t++]=null,i!==null&&s!==null){var r=i.pending;r===null?s.next=s:(s.next=r.next,r.next=s),i.pending=s}a!==0&&iS(n,s,a)}}function ef(e,t,n,i){Ii[ho++]=e,Ii[ho++]=t,Ii[ho++]=n,Ii[ho++]=i,I0|=i,e.lanes|=i,e=e.alternate,e!==null&&(e.lanes|=i)}function P0(e,t,n,i){return ef(e,t,n,i),Ah(e)}function Nr(e,t){return ef(e,null,null,t),Ah(e)}function iS(e,t,n){e.lanes|=n;var i=e.alternate;i!==null&&(i.lanes|=n);for(var s=!1,a=e.return;a!==null;)a.childLanes|=n,i=a.alternate,i!==null&&(i.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(s=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,s&&t!==null&&(s=31-Ei(n),e=a.hiddenUpdates,i=e[s],i===null?e[s]=[t]:i.push(t),t.lane=n|536870912),a):null}function Ah(e){if(50<ic)throw ic=0,ph=null,Error(et(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var fo={};function TA(e,t,n,i){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function li(e,t,n,i){return new TA(e,t,n,i)}function B0(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ps(e,t){var n=e.alternate;return n===null?(n=li(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function sS(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function ah(e,t,n,i,s,a){var r=0;if(i=e,typeof i=="function")B0(i)&&(r=1);else if(typeof i=="string")r=Qw(e,n,_s.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(i){case _m:return e=li(31,n,t,s),e.elementType=_m,e.lanes=a,e;case ao:return mr(n.children,s,a,t);case Sx:r=8,s|=24;break;case mm:return e=li(12,n,t,s|2),e.elementType=mm,e.lanes=a,e;case gm:return e=li(13,n,t,s),e.elementType=gm,e.lanes=a,e;case vm:return e=li(19,n,t,s),e.elementType=vm,e.lanes=a,e;case fT:case ym:return e=s|32,e=li(30,n,t,e),e.elementType=ym,e.lanes=a,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof i=="object"&&i!==null)switch(i.$$typeof){case ps:r=10;break t;case Mx:r=9;break t;case E0:r=11;break t;case T0:r=14;break t;case ga:r=16,i=null;break t}r=29,n=Error(et(130,e===null?"null":typeof e,"")),i=null}return t=li(r,n,t,s),t.elementType=e,t.type=i,t.lanes=a,t}function mr(e,t,n,i){return e=li(7,e,i,t),e.lanes=n,e}function Zp(e,t,n){return e=li(6,e,null,t),e.lanes=n,e}function aS(e){var t=li(18,null,null,0);return t.stateNode=e,t}function Jp(e,t,n){return t=li(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var iy=new WeakMap;function Fi(e,t){if(typeof e=="object"&&e!==null){var n=iy.get(e);return n!==void 0?n:(t={value:e,source:t,stack:I_(t)},iy.set(e,t),t)}return{value:e,source:t,stack:I_(t)}}var po=[],mo=0,wh=null,lc=0,Pi=[],Bi=0,Ia=null,gs=1,vs="";function Os(e,t){po[mo++]=lc,po[mo++]=wh,wh=e,lc=t}function rS(e,t,n){Pi[Bi++]=gs,Pi[Bi++]=vs,Pi[Bi++]=Ia,Ia=e;var i=gs;e=vs;var s=32-Ei(i)-1;i&=~(1<<s),n+=1;var a=32-Ei(t)+s;if(30<a){var r=s-s%5;a=(i&(1<<r)-1).toString(32),i>>=r,s-=r,gs=1<<32-Ei(t)+s|n<<s|i,vs=a+e}else gs=1<<a|n<<s|i,vs=e}function nf(e){e.return!==null&&(Os(e,1),rS(e,1,0))}function z0(e){for(;e===wh;)wh=po[--mo],po[mo]=null,lc=po[--mo],po[mo]=null;for(;e===Ia;)Ia=Pi[--Bi],Pi[Bi]=null,vs=Pi[--Bi],Pi[Bi]=null,gs=Pi[--Bi],Pi[Bi]=null}function oS(e,t){Pi[Bi++]=gs,Pi[Bi++]=vs,Pi[Bi++]=Ia,gs=t.id,vs=t.overflow,Ia=e}var Tn=null,Be=null,jt=!1,Aa=null,Hi=!1,Lm=Error(et(519));function Pa(e){var t=Error(et(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw cc(Fi(t,e)),Lm}function sy(e){var t=e.stateNode,n=e.type,i=e.memoizedProps;switch(t[Dn]=e,t[hi]=i,n){case"dialog":$t("cancel",t),$t("close",t);break;case"iframe":case"object":case"embed":$t("load",t);break;case"video":case"audio":for(n=0;n<dc.length;n++)$t(dc[n],t);break;case"source":$t("error",t);break;case"img":case"image":case"link":$t("error",t),$t("load",t);break;case"details":$t("toggle",t);break;case"input":$t("invalid",t),Bx(t,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0);break;case"select":$t("invalid",t);break;case"textarea":$t("invalid",t),Fx(t,i.value,i.defaultValue,i.children)}n=i.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||i.suppressHydrationWarning===!0||kM(t.textContent,n)?(i.popover!=null&&($t("beforetoggle",t),$t("toggle",t)),i.onScroll!=null&&$t("scroll",t),i.onScrollEnd!=null&&$t("scrollend",t),i.onClick!=null&&(t.onclick=ms),t=!0):t=!1,t||Pa(e,!0)}function Rh(e){for(Tn=e.return;Tn;)switch(Tn.tag){case 5:case 31:case 13:Hi=!1;return;case 27:case 3:Hi=!0;return;default:Tn=Tn.return}}function $r(e){if(e!==Tn)return!1;if(!jt)return Rh(e),jt=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||g0(e.type,e.memoizedProps)),n=!n),n&&Be&&Pa(e),Rh(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(et(317));Be=tx(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(et(317));Be=tx(e)}else t===27?(t=Be,Ga(e.type)?(e=x0,x0=null,Be=e):Be=t):Be=Tn?Gi(e.stateNode.nextSibling):null;return!0}function yr(){Be=Tn=null,jt=!1}function Kp(){var e=Aa;return e!==null&&(ri===null?ri=e:ri.push.apply(ri,e),Aa=null),e}function cc(e){Aa===null?Aa=[e]:Aa.push(e)}var Um=Ss(null),Dr=null,Is=null;function Sa(e,t,n){ze(Um,t._currentValue),t._currentValue=n}function Bs(e){e._currentValue=Um.current,Un(Um)}function rh(e,t,n){for(;e!==null;){var i=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,i!==null&&(i.childLanes|=t)):i!==null&&(i.childLanes&t)!==t&&(i.childLanes|=t),e===n)break;e=e.return}}function Om(e,t,n,i){var s=e.child;for(s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){var r=s.child;a=a.firstContext;t:for(;a!==null;){var o=a;a=s;for(var l=0;l<t.length;l++)if(o.context===t[l]){a.lanes|=n,o=a.alternate,o!==null&&(o.lanes|=n),rh(a.return,n,e),i||(r=null);break t}a=o.next}}else if(s.tag===18){if(r=s.return,r===null)throw Error(et(341));r.lanes|=n,a=r.alternate,a!==null&&(a.lanes|=n),rh(r,n,e),r=null}else s.tag===13&&s.memoizedState!==null&&s.memoizedState.dehydrated===null?(s.lanes|=n,r=s.alternate,r!==null&&(r.lanes|=n),rh(s.return,n,e),r=s.child,r=r!==null?r.sibling:null):r=s.child;if(r!==null)r.return=s;else for(r=s;r!==null;){if(r===e){r=null;break}if(s=r.sibling,s!==null){s.return=r.return,r=s;break}r=r.return}s=r}}function xr(e,t,n,i){e=null;for(var s=t,a=!1;s!==null;){if(!a){if((s.flags&524288)!==0)a=!0;else if((s.flags&262144)!==0)break}if(s.tag===10){var r=s.alternate;if(r===null)throw Error(et(387));if(r=r.memoizedProps,r!==null){var o=s.type;Ai(s.pendingProps.value,r.value)||(e!==null?e.push(o):e=[o])}}else if(s===xh.current){if(r=s.alternate,r===null)throw Error(et(387));r.memoizedState.memoizedState!==s.memoizedState.memoizedState&&(e!==null?e.push(Bo):e=[Bo])}s=s.return}return e!==null&&Om(t,e,n,i),t.flags|=262144,e!==null}function Ch(e){for(e=e.firstContext;e!==null;){if(!Ai(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Sr(e){Dr=e,Is=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Ln(e){return lS(Dr,e)}function Vu(e,t){return Dr===null&&Sr(e),lS(e,t)}function lS(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Is===null){if(e===null)throw Error(et(308));Is=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Is=Is.next=t;return n}var AA=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,i){e.push(i)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},wA=_n.unstable_scheduleCallback,RA=_n.unstable_NormalPriority,un={$$typeof:ps,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function F0(){return{controller:new AA,data:new Map,refCount:0}}function Ac(e){e.refCount--,e.refCount===0&&wA(RA,function(){e.controller.abort()})}function ay(e,t){if((e.pendingLanes&4194048)!==0){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var i=t[e];n.indexOf(i)===-1&&n.push(i)}}}var kl=null;function CA(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Zl=null,Im=0,Mr=0,xo=null;function NA(e,t){if(Zl===null){var n=Zl=[];Im=0,Mr=dg(),xo={status:"pending",value:void 0,then:function(i){n.push(i)}}}return Im++,t.then(ry,ry),t}function ry(){if(--Im===0&&(kl=null,Zl!==null)){xo!==null&&(xo.status="fulfilled");var e=Zl;Zl=null,Mr=0,xo=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function DA(e,t){var n=[],i={status:"pending",value:null,reason:null,then:function(s){n.push(s)}};return e.then(function(){i.status="fulfilled",i.value=t;for(var s=0;s<n.length;s++)(0,n[s])(t)},function(s){for(i.status="rejected",i.reason=s,s=0;s<n.length;s++)(0,n[s])(void 0)}),i}var oy=Gt.S;Gt.S=function(e,t){if(AM=Mi(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&NA(e,t),kl!==null)for(var n=Oo;n!==null;)ay(n,kl),n=n.next;if(n=e.types,n!==null){for(var i=Oo;i!==null;)ay(i,n),i=i.next;if(Mr!==0){i=kl,i===null&&(i=kl=[]);for(var s=0;s<n.length;s++){var a=n[s];i.indexOf(a)===-1&&i.push(a)}}}oy!==null&&oy(e,t)};var gr=Ss(null);function H0(){var e=gr.current;return e!==null?e:Ce.pooledCache}function oh(e,t){t===null?ze(gr,gr.current):ze(gr,t.pool)}function cS(){var e=H0();return e===null?null:{parent:un._currentValue,pool:e}}var Vo=Error(et(460)),G0=Error(et(474)),sf=Error(et(542)),Nh={then:function(){}};function ly(e){return e=e.status,e==="fulfilled"||e==="rejected"}function uS(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(ms,ms),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,uy(e),e===void 0&&!("reason"in t)?Error(et(600)):e;default:if(typeof t.status=="string")t.then(ms,ms);else{if(e=Ce,e!==null&&100<e.shellSuspendCounter)throw Error(et(482));e=t,e.status="pending",e.then(function(i){if(t.status==="pending"){var s=t;s.status="fulfilled",s.value=i}},function(i){if(t.status==="pending"){var s=t;s.status="rejected",s.reason=i}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,uy(e),e}throw vr=t,Vo}}function ur(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(vr=n,Vo):n}}var vr=null;function cy(){if(vr===null)throw Error(et(459));var e=vr;return vr=null,e}function uy(e){if(e===Vo||e===sf)throw Error(et(483))}var So=null,uc=0;function ku(e){var t=uc;return uc+=1,So===null&&(So=[]),uS(So,e,t)}function da(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Xu(e,t){throw t.$$typeof===hT?Error(et(525)):(e=Object.prototype.toString.call(t),Error(et(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function hS(e){function t(h,m){if(e){var x=h.deletions;x===null?(h.deletions=[m],h.flags|=16):x.push(m)}}function n(h,m){if(!e)return null;for(;m!==null;)t(h,m),m=m.sibling;return null}function i(h){for(var m=new Map;h!==null;)h.key===null?m.set(h.index,h):m.set(h.key,h),h=h.sibling;return m}function s(h,m){return h=Ps(h,m),h.index=0,h.sibling=null,h}function a(h,m,x){return h.index=x,e?(x=h.alternate,x!==null?(x=x.index,x<m?(h.flags|=2,m):x):(h.flags|=134217730,m)):(h.flags|=1048576,m)}function r(h){return e&&h.alternate===null&&(h.flags|=134217730),h}function o(h,m,x,y){return m===null||m.tag!==6?(m=Zp(x,h.mode,y),m.return=h,m):(m=s(m,x),m.return=h,m)}function l(h,m,x,y){var T=x.type;return T===ao?(h=f(h,m,x.props.children,y,x.key),da(h,x),h):m!==null&&(m.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===ga&&ur(T)===m.type)?(m=s(m,x.props),da(m,x),m.return=h,m):(m=ah(x.type,x.key,x.props,null,h.mode,y),da(m,x),m.return=h,m)}function c(h,m,x,y){return m===null||m.tag!==4||m.stateNode.containerInfo!==x.containerInfo||m.stateNode.implementation!==x.implementation?(m=Jp(x,h.mode,y),m.return=h,m):(m=s(m,x.children||[]),m.return=h,m)}function f(h,m,x,y,T){return m===null||m.tag!==7?(m=mr(x,h.mode,y,T),m.return=h,m):(m=s(m,x),m.return=h,m)}function p(h,m,x){if(typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint")return m=Zp(""+m,h.mode,x),m.return=h,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case Ou:return x=ah(m.type,m.key,m.props,null,h.mode,x),da(x,m),x.return=h,x;case Hl:return m=Jp(m,h.mode,x),m.return=h,m;case ga:return m=ur(m),p(h,m,x)}if(Gl(m)||Ol(m))return m=mr(m,h.mode,x,null),m.return=h,m;if(typeof m.then=="function")return p(h,ku(m),x);if(m.$$typeof===ps)return p(h,Vu(h,m),x);Xu(h,m)}return null}function u(h,m,x,y){var T=m!==null?m.key:null;if(typeof x=="string"&&x!==""||typeof x=="number"||typeof x=="bigint")return T!==null?null:o(h,m,""+x,y);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case Ou:return x.key===T?l(h,m,x,y):null;case Hl:return x.key===T?c(h,m,x,y):null;case ga:return x=ur(x),u(h,m,x,y)}if(Gl(x)||Ol(x))return T!==null?null:f(h,m,x,y,null);if(typeof x.then=="function")return u(h,m,ku(x),y);if(x.$$typeof===ps)return u(h,m,Vu(h,x),y);Xu(h,x)}return null}function d(h,m,x,y,T){if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return h=h.get(x)||null,o(m,h,""+y,T);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Ou:return h=h.get(y.key===null?x:y.key)||null,l(m,h,y,T);case Hl:return h=h.get(y.key===null?x:y.key)||null,c(m,h,y,T);case ga:return y=ur(y),d(h,m,x,y,T)}if(Gl(y)||Ol(y))return h=h.get(x)||null,f(m,h,y,T,null);if(typeof y.then=="function")return d(h,m,x,ku(y),T);if(y.$$typeof===ps)return d(h,m,x,Vu(m,y),T);Xu(m,y)}return null}function v(h,m,x,y){for(var T=null,A=null,_=m,E=m=0,L=null;_!==null&&E<x.length;E++){_.index>E?(L=_,_=null):L=_.sibling;var R=u(h,_,x[E],y);if(R===null){_===null&&(_=L);break}e&&_&&R.alternate===null&&t(h,_),m=a(R,m,E),A===null?T=R:A.sibling=R,A=R,_=L}if(E===x.length)return n(h,_),jt&&Os(h,E),T;if(_===null){for(;E<x.length;E++)_=p(h,x[E],y),_!==null&&(m=a(_,m,E),A===null?T=_:A.sibling=_,A=_);return jt&&Os(h,E),T}for(_=i(_);E<x.length;E++)L=d(_,h,E,x[E],y),L!==null&&(e&&(R=L.alternate,R!==null&&_.delete(R.key===null?E:R.key)),m=a(L,m,E),A===null?T=L:A.sibling=L,A=L);return e&&_.forEach(function(O){return t(h,O)}),jt&&Os(h,E),T}function M(h,m,x,y){if(x==null)throw Error(et(151));for(var T=null,A=null,_=m,E=m=0,L=null,R=x.next();_!==null&&!R.done;E++,R=x.next()){_.index>E?(L=_,_=null):L=_.sibling;var O=u(h,_,R.value,y);if(O===null){_===null&&(_=L);break}e&&_&&O.alternate===null&&t(h,_),m=a(O,m,E),A===null?T=O:A.sibling=O,A=O,_=L}if(R.done)return n(h,_),jt&&Os(h,E),T;if(_===null){for(;!R.done;E++,R=x.next())R=p(h,R.value,y),R!==null&&(m=a(R,m,E),A===null?T=R:A.sibling=R,A=R);return jt&&Os(h,E),T}for(_=i(_);!R.done;E++,R=x.next())R=d(_,h,E,R.value,y),R!==null&&(e&&(L=R.alternate,L!==null&&_.delete(L.key===null?E:L.key)),m=a(R,m,E),A===null?T=R:A.sibling=R,A=R);return e&&_.forEach(function(P){return t(h,P)}),jt&&Os(h,E),T}function g(h,m,x,y){if(typeof x=="object"&&x!==null&&x.type===ao&&x.key===null&&x.props.ref===void 0&&(x=x.props.children),typeof x=="object"&&x!==null){switch(x.$$typeof){case Ou:t:{for(var T=x.key;m!==null;){if(m.key===T){if(T=x.type,T===ao){if(m.tag===7){n(h,m.sibling),y=s(m,x.props.children),da(y,x),y.return=h,h=y;break t}}else if(m.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===ga&&ur(T)===m.type){n(h,m.sibling),y=s(m,x.props),da(y,x),y.return=h,h=y;break t}n(h,m);break}else t(h,m);m=m.sibling}x.type===ao?(y=mr(x.props.children,h.mode,y,x.key),da(y,x),y.return=h,h=y):(y=ah(x.type,x.key,x.props,null,h.mode,y),da(y,x),y.return=h,h=y)}return r(h);case Hl:t:{for(T=x.key;m!==null;){if(m.key===T)if(m.tag===4&&m.stateNode.containerInfo===x.containerInfo&&m.stateNode.implementation===x.implementation){n(h,m.sibling),y=s(m,x.children||[]),y.return=h,h=y;break t}else{n(h,m);break}else t(h,m);m=m.sibling}y=Jp(x,h.mode,y),y.return=h,h=y}return r(h);case ga:return x=ur(x),g(h,m,x,y)}if(Gl(x))return v(h,m,x,y);if(Ol(x)){if(T=Ol(x),typeof T!="function")throw Error(et(150));return x=T.call(x),M(h,m,x,y)}if(typeof x.then=="function")return g(h,m,ku(x),y);if(x.$$typeof===ps)return g(h,m,Vu(h,x),y);Xu(h,x)}return typeof x=="string"&&x!==""||typeof x=="number"||typeof x=="bigint"?(x=""+x,m!==null&&m.tag===6?(n(h,m.sibling),y=s(m,x),y.return=h,h=y):(n(h,m),y=Zp(x,h.mode,y),y.return=h,h=y),r(h)):n(h,m)}return function(h,m,x,y){try{uc=0;var T=g(h,m,x,y);return So=null,T}catch(_){if(_===Vo||_===sf)throw _;var A=li(29,_,null,h.mode);return A.lanes=y,A.return=h,A}}}var br=hS(!0),fS=hS(!1),va=!1;function V0(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Pm(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function wa(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Ra(e,t,n){var i=e.updateQueue;if(i===null)return null;if(i=i.shared,(ge&2)!==0){var s=i.pending;return s===null?t.next=t:(t.next=s.next,s.next=t),i.pending=t,t=Ah(e),iS(e,null,n),t}return ef(e,i,t,n),Ah(e)}function Jl(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,Cx(e,n)}}function Qp(e,t){var n=e.updateQueue,i=e.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var s=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var r={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?s=a=r:a=a.next=r,n=n.next}while(n!==null);a===null?s=a=t:a=a.next=t}else s=a=t;n={baseState:i.baseState,firstBaseUpdate:s,lastBaseUpdate:a,shared:i.shared,callbacks:i.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var Bm=!1;function Kl(){if(Bm){var e=xo;if(e!==null)throw e}}function Ql(e,t,n,i){Bm=!1;var s=e.updateQueue;va=!1;var a=s.firstBaseUpdate,r=s.lastBaseUpdate,o=s.shared.pending;if(o!==null){s.shared.pending=null;var l=o,c=l.next;l.next=null,r===null?a=c:r.next=c,r=l;var f=e.alternate;f!==null&&(f=f.updateQueue,o=f.lastBaseUpdate,o!==r&&(o===null?f.firstBaseUpdate=c:o.next=c,f.lastBaseUpdate=l))}if(a!==null){var p=s.baseState;r=0,f=c=l=null,o=a;do{var u=o.lane&-536870913,d=u!==o.lane;if(d?(ie&u)===u:(i&u)===u){u!==0&&u===Mr&&(Bm=!0),f!==null&&(f=f.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});t:{var v=e,M=o;u=t;var g=n;switch(M.tag){case 1:if(v=M.payload,typeof v=="function"){p=v.call(g,p,u);break t}p=v;break t;case 3:v.flags=v.flags&-65537|128;case 0:if(v=M.payload,u=typeof v=="function"?v.call(g,p,u):v,u==null)break t;p=Ne({},p,u);break t;case 2:va=!0}}u=o.callback,u!==null&&(e.flags|=64,d&&(e.flags|=8192),d=s.callbacks,d===null?s.callbacks=[u]:d.push(u))}else d={lane:u,tag:o.tag,payload:o.payload,callback:o.callback,next:null},f===null?(c=f=d,l=p):f=f.next=d,r|=u;if(o=o.next,o===null){if(o=s.shared.pending,o===null)break;d=o,o=d.next,d.next=null,s.lastBaseUpdate=d,s.shared.pending=null}}while(!0);f===null&&(l=p),s.baseState=l,s.firstBaseUpdate=c,s.lastBaseUpdate=f,a===null&&(s.shared.lanes=0),Fa|=r,e.lanes=r,e.memoizedState=p}}function dS(e,t){if(typeof e!="function")throw Error(et(191,e));e.call(t)}function pS(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)dS(n[e],t)}var Ba=Ss(null),Dh=Ss(0);function hy(e,t){e=ks,ze(Dh,e),ze(Ba,t),ks=e|t.baseLanes}function zm(){ze(Dh,ks),ze(Ba,Ba.current)}function k0(){ks=Dh.current,Un(Ba),Un(Dh)}var Pn=Ss(null),Vn=null;function Ca(e){var t=e.alternate;ze(On,On.current&1),ze(Pn,e),Vn===null&&(t===null||Ba.current!==null||t.memoizedState!==null)&&(Vn=e)}function Fm(e){ze(On,On.current),ze(Pn,e),Vn===null&&(Vn=e)}function mS(e){e.tag===22?(ze(On,On.current),ze(Pn,e),Vn===null&&(Vn=e)):Na()}function Na(){ze(On,On.current),ze(Pn,Pn.current)}function yi(e){Un(Pn),Vn===e&&(Vn=null),Un(On)}var On=Ss(0);function hc(e,t){ze(Pn,Pn.current),ze(On,t)}function X0(e){Un(On),Un(Pn),Vn===e&&(Vn=null)}function Lh(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||y0(n)||vg(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Hs=0,Zt=null,we=null,cn=null,Uh=!1,Mo=!1,Er=!1,Oh=0,fc=0,bo=null,LA=0;function $e(){throw Error(et(321))}function W0(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Ai(e[n],t[n]))return!1;return!0}function q0(e,t,n,i,s,a){return Hs=a,Zt=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Gt.H=e===null||e.memoizedState===null?qS:YS,Er=!1,a=n(i,s),Er=!1,Mo&&(a=vS(t,n,i,s)),gS(e),a}function gS(e){Gt.H=Ih;var t=we!==null&&we.next!==null;if(Hs=0,cn=we=Zt=null,Uh=!1,fc=0,bo=null,t)throw Error(et(300));e===null||hn||(e=e.dependencies,e!==null&&Ch(e)&&(hn=!0))}function vS(e,t,n,i){Zt=e;var s=0;do{if(Mo&&(bo=null),fc=0,Mo=!1,25<=s)throw Error(et(301));if(s+=1,cn=we=null,e.updateQueue!=null){var a=e.updateQueue;a.lastEffect=null,a.events=null,a.stores=null,a.memoCache!=null&&(a.memoCache.index=0)}Gt.H=HA,a=t(n,i)}while(Mo);return a}function UA(){var e=Gt.H,t=e.useState()[0];return t=typeof t.then=="function"?wc(t):t,e=e.useState()[0],(we!==null?we.memoizedState:null)!==e&&(Zt.flags|=1024),t}function Y0(){var e=Oh!==0;return Oh=0,e}function Z0(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function J0(e){if(Uh){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Uh=!1}Hs=0,cn=we=Zt=null,Mo=!1,fc=Oh=0,bo=null}function jn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return cn===null?Zt.memoizedState=cn=e:cn=cn.next=e,cn}function sn(){if(we===null){var e=Zt.alternate;e=e!==null?e.memoizedState:null}else e=we.next;var t=cn===null?Zt.memoizedState:cn.next;if(t!==null)cn=t,we=e;else{if(e===null)throw Zt.alternate===null?Error(et(467)):Error(et(310));we=e,e={memoizedState:we.memoizedState,baseState:we.baseState,baseQueue:we.baseQueue,queue:we.queue,next:null},cn===null?Zt.memoizedState=cn=e:cn=cn.next=e}return cn}function af(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function wc(e){var t=fc;return fc+=1,bo===null&&(bo=[]),e=uS(bo,e,t),t=Zt,(cn===null?t.memoizedState:cn.next)===null&&(t=t.alternate,Gt.H=t===null||t.memoizedState===null?qS:YS),e}function rf(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return wc(e);if(e.$$typeof===pT)return;if(e.$$typeof===ps)return Ln(e)}throw Error(et(438,String(e)))}function K0(e){var t=null,n=Zt.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var i=Zt.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(t={data:i.data.map(function(s){return s.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=af(),Zt.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),i=0;i<e;i++)n[i]=dT;return t.index++,n}function Gs(e,t){return typeof t=="function"?t(e):t}function lh(e){var t=sn();return Q0(t,we,e)}function Q0(e,t,n){var i=e.queue;if(i===null)throw Error(et(311));i.lastRenderedReducer=n;var s=e.baseQueue,a=i.pending;if(a!==null){if(s!==null){var r=s.next;s.next=a.next,a.next=r}t.baseQueue=s=a,i.pending=null}if(a=e.baseState,s===null)e.memoizedState=a;else{t=s.next;var o=r=null,l=null,c=t,f=!1;do{var p=c.lane&-536870913;if(p!==c.lane?(ie&p)===p:(Hs&p)===p){var u=c.revertLane;if(u===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),p===Mr&&(f=!0);else if((Hs&u)===u){c=c.next,u===Mr&&(f=!0);continue}else p={lane:0,revertLane:c.revertLane,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=p,r=a):l=l.next=p,Zt.lanes|=u,Fa|=u;p=c.action,Er&&n(a,p),a=c.hasEagerState?c.eagerState:n(a,p)}else u={lane:p,revertLane:c.revertLane,gesture:c.gesture,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=u,r=a):l=l.next=u,Zt.lanes|=p,Fa|=p;c=c.next}while(c!==null&&c!==t);if(l===null?r=a:l.next=o,!Ai(a,e.memoizedState)&&(hn=!0,f&&(n=xo,n!==null)))throw n;e.memoizedState=a,e.baseState=r,e.baseQueue=l,i.lastRenderedState=a}return s===null&&(i.lanes=0),[e.memoizedState,i.dispatch]}function jp(e){var t=sn(),n=t.queue;if(n===null)throw Error(et(311));n.lastRenderedReducer=e;var i=n.dispatch,s=n.pending,a=t.memoizedState;if(s!==null){n.pending=null;var r=s=s.next;do a=e(a,r.action),r=r.next;while(r!==s);Ai(a,t.memoizedState)||(hn=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),n.lastRenderedState=a}return[a,i]}function _S(e,t,n){var i=Zt,s=sn(),a=jt;if(a){if(n===void 0)throw Error(et(407));n=n()}else n=t();var r=!Ai((we||s).memoizedState,n);if(r&&(s.memoizedState=n,hn=!0),s=s.queue,j0(SS.bind(null,i,s,e),[e]),e=s.getSnapshot!==t||r||cn!==null&&(cn.memoizedState.tag&1)!==0,No(e?9:8,{destroy:void 0},xS.bind(null,i,s,n,t),null),e){if(i.flags|=2048,Ce===null)throw Error(et(349));a||(Hs&127)!==0||yS(i,t,n)}return n}function yS(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=Zt.updateQueue,t===null?(t=af(),Zt.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function xS(e,t,n,i){t.value=n,t.getSnapshot=i,MS(t)&&bS(e)}function SS(e,t,n){return n(function(){MS(t)&&bS(e)})}function MS(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Ai(e,n)}catch{return!0}}function bS(e){var t=Nr(e,2);t!==null&&ci(t,e,2)}function Hm(e){var t=jn();if(typeof e=="function"){var n=e;if(e=n(),Er){ya(!0);try{n()}finally{ya(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Gs,lastRenderedState:e},t}function ES(e,t,n,i){return e.baseState=n,Q0(e,we,typeof i=="function"?i:Gs)}function OA(e,t,n,i,s){if(lf(e))throw Error(et(485));if(e=t.action,e!==null){var a={payload:s,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){a.listeners.push(r)}};Gt.T!==null?n(!0):a.isTransition=!1,i(a),n=t.pending,n===null?(a.next=t.pending=a,TS(t,a)):(a.next=n.next,t.pending=n.next=a)}}function TS(e,t){var n=t.action,i=t.payload,s=e.state;if(t.isTransition){var a=Gt.T,r={};r.types=a!==null?a.types:null,Gt.T=r;try{var o=n(s,i),l=Gt.S;l!==null&&l(r,o),fy(e,t,o)}catch(c){Gm(e,t,c)}finally{a!==null&&r.types!==null&&(a.types=r.types),Gt.T=a}}else try{a=n(s,i),fy(e,t,a)}catch(c){Gm(e,t,c)}}function fy(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(i){dy(e,t,i)},function(i){return Gm(e,t,i)}):dy(e,t,n)}function dy(e,t,n){t.status="fulfilled",t.value=n,AS(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,TS(e,n)))}function Gm(e,t,n){var i=e.pending;if(e.pending=null,i!==null){i=i.next;do t.status="rejected",t.reason=n,AS(t),t=t.next;while(t!==i)}e.action=null}function AS(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function wS(e,t){return t}function py(e,t){if(jt){var n=Ce.formState;if(n!==null){t:{var i=Zt;if(jt){if(Be){e:{for(var s=Be,a=Hi;s.nodeType!==8;){if(!a){s=null;break e}if(s=Gi(s.nextSibling),s===null){s=null;break e}}a=s.data,s=a==="F!"||a==="F"?s:null}if(s){Be=Gi(s.nextSibling),i=s.data==="F!";break t}}Pa(i)}i=!1}i&&(t=n[0])}}return n=jn(),n.memoizedState=n.baseState=t,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:wS,lastRenderedState:t},n.queue=i,n=kS.bind(null,Zt,i),i.dispatch=n,i=Hm(!1),a=ng.bind(null,Zt,!1,i.queue),i=jn(),s={state:t,dispatch:null,action:e,pending:null},i.queue=s,n=OA.bind(null,Zt,s,a,n),s.dispatch=n,i.memoizedState=e,[t,n,!1]}function my(e){var t=sn();return RS(t,we,e)}function RS(e,t,n){if(t=Q0(e,t,wS)[0],e=lh(Gs)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var i=wc(t)}catch(r){throw r===Vo?sf:r}else i=t;t=sn();var s=t.queue,a=s.dispatch;return n!==t.memoizedState&&(Zt.flags|=2048,No(9,{destroy:void 0},IA.bind(null,s,n),null)),[i,a,e]}function IA(e,t){e.action=t}function gy(e){var t=sn(),n=we;if(n!==null)return RS(t,n,e);sn(),t=t.memoizedState,n=sn();var i=n.queue.dispatch;return n.memoizedState=e,[t,i,!1]}function No(e,t,n,i){return e={tag:e,create:n,deps:i,inst:t,next:null},t=Zt.updateQueue,t===null&&(t=af(),Zt.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(i=n.next,n.next=e,e.next=i,t.lastEffect=e),e}function CS(){return sn().memoizedState}function ch(e,t,n,i){var s=jn();Zt.flags|=e,s.memoizedState=No(1|t,{destroy:void 0},n,i===void 0?null:i)}function of(e,t,n,i){var s=sn();i=i===void 0?null:i;var a=s.memoizedState.inst;we!==null&&i!==null&&W0(i,we.memoizedState.deps)?s.memoizedState=No(t,a,n,i):(Zt.flags|=e,s.memoizedState=No(1|t,a,n,i))}function vy(e,t){ch(8390656,8,e,t)}function j0(e,t){of(2048,8,e,t)}function PA(e){Zt.flags|=4;var t=Zt.updateQueue;if(t===null)t=af(),Zt.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function NS(e){var t=sn().memoizedState;return PA({ref:t,nextImpl:e}),function(){if((ge&2)!==0)throw Error(et(440));return t.impl.apply(void 0,arguments)}}function DS(e,t){return of(4,2,e,t)}function LS(e,t){return of(4,4,e,t)}function US(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function OS(e,t,n){n=n!=null?n.concat([e]):null,of(4,4,US.bind(null,t,e),n)}function $0(){}function IS(e,t){var n=sn();t=t===void 0?null:t;var i=n.memoizedState;return t!==null&&W0(t,i[1])?i[0]:(n.memoizedState=[e,t],e)}function PS(e,t){var n=sn();t=t===void 0?null:t;var i=n.memoizedState;if(t!==null&&W0(t,i[1]))return i[0];if(i=e(),Er){ya(!0);try{e()}finally{ya(!1)}}return n.memoizedState=[i,t],i}function tg(e,t,n){return n===void 0||(Hs&1073741824)!==0&&(ie&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=RM(),Zt.lanes|=e,Fa|=e,n)}function BS(e,t,n,i){return Ai(n,t)?n:Ba.current!==null?(e=tg(e,n,i),Ai(e,t)||(hn=!0),e):(Hs&106)===0||(Hs&1073741824)!==0&&(ie&261930)===0?(hn=!0,e.memoizedState=n):(e=RM(),Zt.lanes|=e,Fa|=e,t)}function zS(e,t,n,i,s){var a=ve.p;ve.p=a!==0&&8>a?a:8;var r=Gt.T,o={};o.types=r!==null?r.types:null,Gt.T=o,ng(e,!1,t,n);try{var l=s(),c=Gt.S;if(c!==null&&c(o,l),l!==null&&typeof l=="object"&&typeof l.then=="function"){var f=DA(l,i);jl(e,t,f,Ti(e))}else jl(e,t,i,Ti(e))}catch(p){jl(e,t,{then:function(){},status:"rejected",reason:p},Ti())}finally{ve.p=a,r!==null&&o.types!==null&&(r.types=o.types),Gt.T=r}}function BA(){}function Vm(e,t,n,i){if(e.tag!==5)throw Error(et(476));var s=FS(e).queue;zS(e,s,t,pr,n===null?BA:function(){return HS(e),n(i)})}function FS(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:pr,baseState:pr,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Gs,lastRenderedState:pr},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Gs,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function HS(e){var t=FS(e);t.next===null&&(t=e.alternate.memoizedState),jl(e,t.next.queue,{},Ti())}function eg(){return Ln(Bo)}function GS(){return sn().memoizedState}function VS(){return sn().memoizedState}function zA(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=Ti();e=wa(n);var i=Ra(t,e,n);i!==null&&(ci(i,t,n),Jl(i,t,n)),t={cache:F0()},e.payload=t;return}t=t.return}}function FA(e,t,n){var i=Ti();n={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},lf(e)?XS(t,n):(n=P0(e,t,n,i),n!==null&&(ci(n,e,i),WS(n,t,i)))}function kS(e,t,n){var i=Ti();jl(e,t,n,i)}function jl(e,t,n,i){var s={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(lf(e))XS(t,s);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var r=t.lastRenderedState,o=a(r,n);if(s.hasEagerState=!0,s.eagerState=o,Ai(o,r))return ef(e,t,s,0),Ce===null&&tf(),!1}catch{}if(n=P0(e,t,s,i),n!==null)return ci(n,e,i),WS(n,t,i),!0}return!1}function ng(e,t,n,i){if(i={lane:2,revertLane:dg(),gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},lf(e)){if(t)throw Error(et(479))}else t=P0(e,n,i,2),t!==null&&ci(t,e,2)}function lf(e){var t=e.alternate;return e===Zt||t!==null&&t===Zt}function XS(e,t){Mo=Uh=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function WS(e,t,n){if((n&4194048)!==0){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,Cx(e,n)}}var Ih={readContext:Ln,use:rf,useCallback:$e,useContext:$e,useEffect:$e,useImperativeHandle:$e,useLayoutEffect:$e,useInsertionEffect:$e,useMemo:$e,useReducer:$e,useRef:$e,useState:$e,useDebugValue:$e,useDeferredValue:$e,useTransition:$e,useSyncExternalStore:$e,useId:$e,useHostTransitionStatus:$e,useFormState:$e,useActionState:$e,useOptimistic:$e,useMemoCache:$e,useCacheRefresh:$e,useEffectEvent:$e},qS={readContext:Ln,use:rf,useCallback:function(e,t){return jn().memoizedState=[e,t===void 0?null:t],e},useContext:Ln,useEffect:vy,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,ch(4194308,4,US.bind(null,t,e),n)},useLayoutEffect:function(e,t){return ch(4194308,4,e,t)},useInsertionEffect:function(e,t){ch(4,2,e,t)},useMemo:function(e,t){var n=jn();t=t===void 0?null:t;var i=e();if(Er){ya(!0);try{e()}finally{ya(!1)}}return n.memoizedState=[i,t],i},useReducer:function(e,t,n){var i=jn();if(n!==void 0){var s=n(t);if(Er){ya(!0);try{n(t)}finally{ya(!1)}}}else s=t;return i.memoizedState=i.baseState=s,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:s},i.queue=e,e=e.dispatch=FA.bind(null,Zt,e),[i.memoizedState,e]},useRef:function(e){var t=jn();return e={current:e},t.memoizedState=e},useState:function(e){e=Hm(e);var t=e.queue,n=kS.bind(null,Zt,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:$0,useDeferredValue:function(e,t){var n=jn();return tg(n,e,t)},useTransition:function(){var e=Hm(!1);return e=zS.bind(null,Zt,e.queue,!0,!1),jn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var i=Zt,s=jn();if(jt){if(n===void 0)throw Error(et(407));n=n()}else{if(n=t(),Ce===null)throw Error(et(349));(ie&127)!==0||yS(i,t,n)}s.memoizedState=n;var a={value:n,getSnapshot:t};return s.queue=a,vy(SS.bind(null,i,a,e),[e]),i.flags|=2048,No(9,{destroy:void 0},xS.bind(null,i,a,n,t),null),n},useId:function(){var e=jn(),t=Ce.identifierPrefix;if(jt){var n=vs,i=gs;n=(i&~(1<<32-Ei(i)-1)).toString(32)+n,t="_"+t+"R_"+n,n=Oh++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=LA++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:eg,useFormState:py,useActionState:py,useOptimistic:function(e){var t=jn();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=ng.bind(null,Zt,!0,n),n.dispatch=t,[e,t]},useMemoCache:K0,useCacheRefresh:function(){return jn().memoizedState=zA.bind(null,Zt)},useEffectEvent:function(e){var t=jn(),n={impl:e};return t.memoizedState=n,function(){if((ge&2)!==0)throw Error(et(440));return n.impl.apply(void 0,arguments)}}},YS={readContext:Ln,use:rf,useCallback:IS,useContext:Ln,useEffect:j0,useImperativeHandle:OS,useInsertionEffect:DS,useLayoutEffect:LS,useMemo:PS,useReducer:lh,useRef:CS,useState:function(){return lh(Gs)},useDebugValue:$0,useDeferredValue:function(e,t){var n=sn();return BS(n,we.memoizedState,e,t)},useTransition:function(){var e=lh(Gs)[0],t=sn().memoizedState;return[typeof e=="boolean"?e:wc(e),t]},useSyncExternalStore:_S,useId:GS,useHostTransitionStatus:eg,useFormState:my,useActionState:my,useOptimistic:function(e,t){var n=sn();return ES(n,we,e,t)},useMemoCache:K0,useCacheRefresh:VS,useEffectEvent:NS},HA={readContext:Ln,use:rf,useCallback:IS,useContext:Ln,useEffect:j0,useImperativeHandle:OS,useInsertionEffect:DS,useLayoutEffect:LS,useMemo:PS,useReducer:jp,useRef:CS,useState:function(){return jp(Gs)},useDebugValue:$0,useDeferredValue:function(e,t){var n=sn();return we===null?tg(n,e,t):BS(n,we.memoizedState,e,t)},useTransition:function(){var e=jp(Gs)[0],t=sn().memoizedState;return[typeof e=="boolean"?e:wc(e),t]},useSyncExternalStore:_S,useId:GS,useHostTransitionStatus:eg,useFormState:gy,useActionState:gy,useOptimistic:function(e,t){var n=sn();return we!==null?ES(n,we,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:K0,useCacheRefresh:VS,useEffectEvent:NS};function $p(e,t,n,i){t=e.memoizedState,n=n(i,t),n=n==null?t:Ne({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var km={enqueueSetState:function(e,t,n){e=e._reactInternals;var i=Ti(),s=wa(i);s.payload=t,n!=null&&(s.callback=n),t=Ra(e,s,i),t!==null&&(ci(t,e,i),Jl(t,e,i))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var i=Ti(),s=wa(i);s.tag=1,s.payload=t,n!=null&&(s.callback=n),t=Ra(e,s,i),t!==null&&(ci(t,e,i),Jl(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Ti(),i=wa(n);i.tag=2,t!=null&&(i.callback=t),t=Ra(e,i,n),t!==null&&(ci(t,e,n),Jl(t,e,n))}};function _y(e,t,n,i,s,a,r){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(i,a,r):t.prototype&&t.prototype.isPureReactComponent?!oc(n,i)||!oc(s,a):!0}function yy(e,t,n,i){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,i),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,i),t.state!==e&&km.enqueueReplaceState(t,t.state,null)}function Tr(e,t){var n=t;if("ref"in t){n={};for(var i in t)i!=="ref"&&(n[i]=t[i])}if(e=e.defaultProps){n===t&&(n=Ne({},n));for(var s in e)n[s]===void 0&&(n[s]=e[s])}return n}function ZS(e){Th(e)}function JS(e){console.error(e)}function KS(e){Th(e)}function Ph(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(i){setTimeout(function(){throw i})}}function xy(e,t,n){try{var i=e.onCaughtError;i(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(s){setTimeout(function(){throw s})}}function Xm(e,t,n){return n=wa(n),n.tag=3,n.payload={element:null},n.callback=function(){Ph(e,t)},n}function QS(e){return e=wa(e),e.tag=3,e}function jS(e,t,n,i){var s=n.type.getDerivedStateFromError;if(typeof s=="function"){var a=i.value;e.payload=function(){return s(a)},e.callback=function(){xy(t,n,i)}}var r=n.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(e.callback=function(){xy(t,n,i),typeof s!="function"&&(Da===null?Da=new Set([this]):Da.add(this));var o=i.stack;this.componentDidCatch(i.value,{componentStack:o!==null?o:""})})}function GA(e,t,n,i,s){if(n.flags|=32768,i!==null&&typeof i=="object"&&typeof i.then=="function"){if(t=n.alternate,t!==null&&xr(t,n,s,!0),n=Pn.current,n!==null){switch(n.tag){case 31:case 13:case 19:return Vn===null?Xh():n.alternate===null&&tn===0&&(tn=3),n.flags&=-257,n.flags|=65536,n.lanes=s,i===Nh?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([i]):t.add(i),rm(e,i,s)),!1;case 22:return n.flags|=65536,i===Nh?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([i])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([i]):n.add(i)),rm(e,i,s)),!1}throw Error(et(435,n.tag))}return rm(e,i,s),Xh(),!1}if(jt)return t=Pn.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=s,i!==Lm&&(e=Error(et(422),{cause:i}),cc(Fi(e,n)))):(i!==Lm&&(t=Error(et(423),{cause:i}),cc(Fi(t,n))),e=e.current.alternate,e.flags|=65536,s&=-s,e.lanes|=s,i=Fi(i,n),s=Xm(e.stateNode,i,s),Qp(e,s),tn!==4&&(tn=2)),!1;var a=Error(et(520),{cause:i});if(a=Fi(a,n),nc===null?nc=[a]:nc.push(a),tn!==4&&(tn=2),t===null)return!0;i=Fi(i,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=s&-s,n.lanes|=e,e=Xm(n.stateNode,i,e),Qp(n,e),!1;case 1:if(t=n.type,a=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||a!==null&&typeof a.componentDidCatch=="function"&&(Da===null||!Da.has(a))))return n.flags|=65536,s&=-s,n.lanes|=s,s=QS(s),jS(s,e,n,i),Qp(n,s),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var ig=Error(et(461)),hn=!1;function gn(e,t,n,i){t.child=e===null?fS(t,null,n,i):br(t,e.child,n,i)}function Sy(e,t,n,i,s){n=n.render;var a=t.ref;if("ref"in i){var r={};for(var o in i)o!=="ref"&&(r[o]=i[o])}else r=i;return Sr(t),i=q0(e,t,n,r,a,s),o=Y0(),e!==null&&!hn?(Z0(e,t,s),Vs(e,t,s)):(jt&&o&&nf(t),t.flags|=1,gn(e,t,i,s),t.child)}function My(e,t,n,i,s){if(e===null){var a=n.type;return typeof a=="function"&&!B0(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,$S(e,t,a,i,s)):(e=ah(n.type,null,i,t,t.mode,s),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!ag(e,s)){var r=a.memoizedProps;if(n=n.compare,n=n!==null?n:oc,n(r,i)&&e.ref===t.ref)return Vs(e,t,s)}return t.flags|=1,e=Ps(a,i),e.ref=t.ref,e.return=t,t.child=e}function $S(e,t,n,i,s){if(e!==null){var a=e.memoizedProps;if(oc(a,i)&&e.ref===t.ref)if(hn=!1,t.pendingProps=i=a,ag(e,s))(e.flags&131072)!==0&&(hn=!0);else return t.lanes=e.lanes,Vs(e,t,s)}return Wm(e,t,n,i,s)}function tM(e,t,n,i){var s=i.children,a=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.mode==="hidden"){if((t.flags&128)!==0){if(a=a!==null?a.baseLanes|n:n,e!==null){for(i=t.child=e.child,s=0;i!==null;)s=s|i.lanes|i.childLanes,i=i.sibling;i=s&~a}else i=0,t.child=null;return by(e,t,a,n,i)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&oh(t,a!==null?a.cachePool:null),a!==null?hy(t,a):zm(),mS(t);else return i=t.lanes=536870912,by(e,t,a!==null?a.baseLanes|n:n,n,i)}else a!==null?(oh(t,a.cachePool),hy(t,a),Na(),t.memoizedState=null):(e!==null&&oh(t,null),zm(),Na());return gn(e,t,s,n),t.child}function $l(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function by(e,t,n,i,s){var a=H0();return a=a===null?null:{parent:un._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&oh(t,null),zm(),mS(t),e!==null&&xr(e,t,i,!0),t.childLanes=s,null}function uh(e,t){return t=cf({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Ey(e,t,n){return br(t,e.child,null,n),e=uh(t,t.pendingProps),e.flags|=2,yi(t),t.memoizedState=null,e}function VA(e,t,n){var i=t.pendingProps,s=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(jt){if(i.mode==="hidden")return e=uh(t,i),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},$l(null,e);if(Fm(t),(e=Be)?(e=tb(e,Hi),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ia!==null?{id:gs,overflow:vs}:null,retryLane:536870912,hydrationErrors:null},n=aS(e),n.return=t,t.child=n,Tn=t,Be=null)):e=null,e===null)throw Pa(t);return t.lanes=536870912,null}return uh(t,i)}var a=e.memoizedState;if(a!==null){var r=a.dehydrated;if(Fm(t),s)if(t.flags&256)t.flags&=-257,t=Ey(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(et(558));else if(hn||xr(e,t,n,!1),s=(n&e.childLanes)!==0,hn||s){if(Ba.current===null){if(i=Ce,i!==null&&(r=Nx(i,n),r!==0&&r!==a.retryLane))throw a.retryLane=r,Nr(e,r),ci(i,e,r),ig;Xh()}t=Ey(e,t,n)}else e=a.treeContext,Be=Gi(r.nextSibling),Tn=t,jt=!0,Aa=null,Hi=!1,e!==null&&oS(t,e),t=uh(t,i),t.flags|=134221824;return t}return e=Ps(e.child,{mode:i.mode,children:i.children}),e.ref=t.ref,t.child=e,e.return=t,e}function eo(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(et(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Wm(e,t,n,i,s){return Sr(t),n=q0(e,t,n,i,void 0,s),i=Y0(),e!==null&&!hn?(Z0(e,t,s),Vs(e,t,s)):(jt&&i&&nf(t),t.flags|=1,gn(e,t,n,s),t.child)}function Ty(e,t,n,i,s,a){return Sr(t),t.updateQueue=null,n=vS(t,i,n,s),gS(e),i=Y0(),e!==null&&!hn?(Z0(e,t,a),Vs(e,t,a)):(jt&&i&&nf(t),t.flags|=1,gn(e,t,n,a),t.child)}function Ay(e,t,n,i,s){if(Sr(t),t.stateNode===null){var a=fo,r=n.contextType;typeof r=="object"&&r!==null&&(a=Ln(r)),a=new n(i,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=km,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=i,a.state=t.memoizedState,a.refs={},V0(t),r=n.contextType,a.context=typeof r=="object"&&r!==null?Ln(r):fo,a.state=t.memoizedState,r=n.getDerivedStateFromProps,typeof r=="function"&&($p(t,n,r,i),a.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof a.getSnapshotBeforeUpdate=="function"||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(r=a.state,typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount(),r!==a.state&&km.enqueueReplaceState(a,a.state,null),Ql(t,i,a,s),Kl(),a.state=t.memoizedState),typeof a.componentDidMount=="function"&&(t.flags|=4194308),i=!0}else if(e===null){a=t.stateNode;var o=t.memoizedProps,l=Tr(n,o);a.props=l;var c=a.context,f=n.contextType;r=fo,typeof f=="object"&&f!==null&&(r=Ln(f));var p=n.getDerivedStateFromProps;f=typeof p=="function"||typeof a.getSnapshotBeforeUpdate=="function",o=t.pendingProps!==o,f||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o||c!==r)&&yy(t,a,i,r),va=!1;var u=t.memoizedState;a.state=u,Ql(t,i,a,s),Kl(),c=t.memoizedState,o||u!==c||va?(typeof p=="function"&&($p(t,n,p,i),c=t.memoizedState),(l=va||_y(t,n,l,i,u,c,r))?(f||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(t.flags|=4194308)):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=i,t.memoizedState=c),a.props=i,a.state=c,a.context=r,i=l):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),i=!1)}else{a=t.stateNode,Pm(e,t),r=t.memoizedProps,f=Tr(n,r),a.props=f,p=t.pendingProps,u=a.context,c=n.contextType,l=fo,typeof c=="object"&&c!==null&&(l=Ln(c)),o=n.getDerivedStateFromProps,(c=typeof o=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(r!==p||u!==l)&&yy(t,a,i,l),va=!1,u=t.memoizedState,a.state=u,Ql(t,i,a,s),Kl();var d=t.memoizedState;r!==p||u!==d||va||e!==null&&e.dependencies!==null&&Ch(e.dependencies)?(typeof o=="function"&&($p(t,n,o,i),d=t.memoizedState),(f=va||_y(t,n,f,i,u,d,l)||e!==null&&e.dependencies!==null&&Ch(e.dependencies))?(c||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,d,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,d,l)),typeof a.componentDidUpdate=="function"&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof a.componentDidUpdate!="function"||r===e.memoizedProps&&u===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&u===e.memoizedState||(t.flags|=1024),t.memoizedProps=i,t.memoizedState=d),a.props=i,a.state=d,a.context=l,i=f):(typeof a.componentDidUpdate!="function"||r===e.memoizedProps&&u===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&u===e.memoizedState||(t.flags|=1024),i=!1)}return a=i,eo(e,t),i=(t.flags&128)!==0,a||i?(a=t.stateNode,n=i&&typeof n.getDerivedStateFromError!="function"?null:a.render(),t.flags|=1,e!==null&&i?(t.child=br(t,e.child,null,s),t.child=br(t,null,n,s)):gn(e,t,n,s),t.memoizedState=a.state,e=t.child):e=Vs(e,t,s),e}function wy(e,t,n,i){return yr(),t.flags|=256,gn(e,t,n,i),t.child}var qm={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Ym(e){return{baseLanes:e,cachePool:cS()}}function Zm(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=Si),e}function eM(e,t,n){var i=t.pendingProps,s=!1,a=(t.flags&128)!==0,r;if((r=a)||(r=e!==null&&e.memoizedState===null?!1:(On.current&2)!==0),r&&(s=!0,t.flags&=-129),r=(t.flags&32)!==0,t.flags&=-33,e===null){if(jt){if(s?Ca(t):Na(),(e=Be)?(e=tb(e,Hi),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ia!==null?{id:gs,overflow:vs}:null,retryLane:536870912,hydrationErrors:null},n=aS(e),n.return=t,t.child=n,Tn=t,Be=null)):e=null,e===null)throw Pa(t);return vg(e)?t.lanes=32:t.lanes=536870912,null}return a=i.children,i=i.fallback,s?(Na(),s=t.mode,a=cf({mode:"hidden",children:a},s),i=mr(i,s,n,null),a.return=t,i.return=t,a.sibling=i,t.child=a,i=t.child,i.memoizedState=Ym(n),i.childLanes=Zm(e,r,n),t.memoizedState=qm,$l(null,i)):(Ca(t),sg(t,a))}var o=e.memoizedState;if(o!==null){var l=o.dehydrated;if(l!==null)return kA(e,t,a,r,i,l,o,n)}return s?(Na(),s=i.fallback,a=t.mode,o=e.child,l=o.sibling,i=Ps(o,{mode:"hidden",children:i.children}),i.subtreeFlags=o.subtreeFlags&1206910976,l!==null?s=Ps(l,s):(s=mr(s,a,n,null),s.flags|=2),s.return=t,i.return=t,i.sibling=s,t.child=i,$l(null,i),i=t.child,s=e.child.memoizedState,s===null?s=Ym(n):(a=s.cachePool,a!==null?(o=un._currentValue,a=a.parent!==o?{parent:o,pool:o}:a):a=cS(),s={baseLanes:s.baseLanes|n,cachePool:a}),i.memoizedState=s,i.childLanes=Zm(e,r,n),t.memoizedState=qm,$l(e.child,i)):(Ca(t),n=e.child,e=n.sibling,n=Ps(n,{mode:"visible",children:i.children}),n.return=t,n.sibling=null,e!==null&&(r=t.deletions,r===null?(t.deletions=[e],t.flags|=16):r.push(e)),t.child=n,t.memoizedState=null,n)}function sg(e,t){return t=cf({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function cf(e,t){return e=li(22,e,null,t),e.lanes=0,e}function Wu(e,t,n){return br(t,e.child,null,n),e=sg(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function kA(e,t,n,i,s,a,r,o){if(n)return t.flags&256?(Ca(t),t.flags&=-257,Wu(e,t,o)):t.memoizedState!==null?(Na(),t.child=e.child,t.flags|=128,null):(Na(),a=s.fallback,r=t.mode,s=cf({mode:"visible",children:s.children},r),a=mr(a,r,o,null),a.flags|=2,s.return=t,a.return=t,s.sibling=a,t.child=s,br(t,e.child,null,o),s=t.child,s.memoizedState=Ym(o),s.childLanes=Zm(e,i,o),t.memoizedState=qm,$l(null,s));if(Ca(t),vg(a)){if(i=a.nextSibling&&a.nextSibling.dataset,i)var l=i.dgst;return i=l,i!==""&&(s=Error(et(419)),s.stack="",s.digest=i,cc({value:s,source:null,stack:null})),Wu(e,t,o)}if(hn||xr(e,t,o,!1),i=(o&e.childLanes)!==0,hn||i){if(Ba.current!==null)return Wu(e,t,o);if(i=Ce,i!==null&&(s=Nx(i,o),s!==0&&s!==r.retryLane))throw r.retryLane=s,Nr(e,s),ci(i,e,s),ig;return y0(a)||Xh(),Wu(e,t,o)}return y0(a)?(t.flags|=192,t.child=e.child,null):(e=r.treeContext,Be=Gi(a.nextSibling),Tn=t,jt=!0,Aa=null,Hi=!1,e!==null&&oS(t,e),t=sg(t,s.children),t.flags|=134221824,t)}function Ry(e,t,n){e.lanes|=t;var i=e.alternate;i!==null&&(i.lanes|=t),rh(e.return,t,n)}function Cy(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&Lh(n)===null&&(t=e),e=e.sibling}return t}function qu(e,t,n,i,s,a){var r=e.memoizedState;r===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:s,treeForkCount:a}:(r.isBackwards=t,r.rendering=null,r.renderingStartTime=0,r.last=i,r.tail=n,r.tailMode=s,r.treeForkCount=a)}function tm(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function Jm(e,t,n){var i=t.pendingProps,s=i.revealOrder,a=i.tail;i=i.children;var r=On.current;if(t.flags&128)return hc(t,r),null;var o=(r&2)!==0;if(o?(r=r&1|2,t.flags|=128):r&=1,hc(t,r),s==="backwards"&&e!==null?(tm(e),gn(e,t,i,n),tm(e)):gn(e,t,i,n),i=jt?lc:0,!o&&e!==null&&(e.flags&128)!==0)t:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Ry(e,n,t);else if(e.tag===19)Ry(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break t;for(;e.sibling===null;){if(e.return===null||e.return===t)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(s){case"backwards":n=Cy(t.child),n===null?(s=t.child,t.child=null):(s=n.sibling,n.sibling=null,tm(t)),qu(t,!0,s,null,a,i);break;case"unstable_legacy-backwards":for(n=null,s=t.child,t.child=null;s!==null;){if(e=s.alternate,e!==null&&Lh(e)===null){t.child=s;break}e=s.sibling,s.sibling=n,n=s,s=e}qu(t,!0,n,null,a,i);break;case"together":qu(t,!1,null,null,void 0,i);break;case"independent":t.memoizedState=null;break;default:n=Cy(t.child),n===null?(s=t.child,t.child=null):(s=n.sibling,n.sibling=null),qu(t,!1,s,n,a,i)}return t.child}function Ny(e,t,n){var i=t.pendingProps;return Sa(t,t.type,i.value),gn(e,t,i.children,n),t.child}function Vs(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Fa|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(xr(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(et(153));if(t.child!==null){for(e=t.child,n=Ps(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Ps(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function ag(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Ch(e)))}function XA(e,t,n){switch(t.tag){case 3:Sh(t,t.stateNode.containerInfo),Sa(t,un,e.memoizedState.cache),yr();break;case 27:case 5:Mm(t);break;case 4:Sh(t,t.stateNode.containerInfo);break;case 10:Sa(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Fm(t),null;break;case 13:var i=t.memoizedState;if(i!==null){if(i.dehydrated!==null)return Ca(t),t.flags|=128,null;i=xr(e,t,n,!1);var s=t.child.childLanes;return i||(n&s)!==0?eM(e,t,n):(Ca(t),e=Vs(e,t,n),e!==null?e.sibling:null)}Ca(t);break;case 19:if(t.flags&128)return Jm(e,t,n);if(s=(e.flags&128)!==0,i=(n&t.childLanes)!==0,i||(xr(e,t,n,!1),i=(n&t.childLanes)!==0),s){if(i)return Jm(e,t,n);t.flags|=128}if(s=t.memoizedState,s!==null&&(s.rendering=null,s.tail=null,s.lastEffect=null),hc(t,On.current),i)break;return null;case 22:return t.lanes=0,tM(e,t,n,t.pendingProps);case 24:Sa(t,un,e.memoizedState.cache)}return Vs(e,t,n)}function nM(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)hn=!0;else{if(!ag(e,n)&&(t.flags&128)===0)return hn=!1,XA(e,t,n);hn=(e.flags&131072)!==0}else hn=!1,jt&&(t.flags&1048576)!==0&&rS(t,lc,t.index);switch(t.lanes=0,t.tag){case 16:t:{var i=t.pendingProps;if(e=ur(t.elementType),t.type=e,typeof e=="function")B0(e)?(i=Tr(e,i),t.tag=1,t=Ay(null,t,e,i,n)):(t.tag=0,t=Wm(null,t,e,i,n));else{if(e!=null){var s=e.$$typeof;if(s===E0){t.tag=11,t=Sy(null,t,e,i,n);break t}else if(s===T0){t.tag=14,t=My(null,t,e,i,n);break t}else if(s===ps){t.tag=10,t.type=e,t=Ny(null,t,n);break t}}throw t=xm(e)||e,Error(et(306,t,""))}}return t;case 0:return Wm(e,t,t.type,t.pendingProps,n);case 1:return i=t.type,s=Tr(i,t.pendingProps),Ay(e,t,i,s,n);case 3:t:{if(Sh(t,t.stateNode.containerInfo),e===null)throw Error(et(387));i=t.pendingProps;var a=t.memoizedState;s=a.element,Pm(e,t),Ql(t,i,null,n);var r=t.memoizedState;if(i=r.cache,Sa(t,un,i),i!==a.cache&&Om(t,[un],n,!0),Kl(),i=r.element,a.isDehydrated)if(a={element:i,isDehydrated:!1,cache:r.cache},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){t=wy(e,t,i,n);break t}else if(i!==s){s=Fi(Error(et(424)),t),cc(s),t=wy(e,t,i,n);break t}else for(e=t.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,Be=Gi(e.firstChild),Tn=t,jt=!0,Aa=null,Hi=!0,n=fS(t,null,i,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling;else{if(yr(),i===s){t=Vs(e,t,n);break t}gn(e,t,i,n)}t=t.child}return t;case 26:return eo(e,t),e===null?(n=ix(t.type,null,t.pendingProps,null))?t.memoizedState=n:jt||(t.stateNode=WM(t.type,t.pendingProps,Ta.current,t)):t.memoizedState=ix(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Mm(t),e===null&&jt&&(i=t.stateNode=eb(t.type,t.pendingProps,Ta.current),Tn=t,Hi=!0,s=Be,Ga(t.type)?(x0=s,Be=Gi(i.firstChild)):Be=s),gn(e,t,t.pendingProps.children,n),eo(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&jt&&((s=i=Be)&&(i=Pw(i,t.type,t.pendingProps,Hi),i!==null?(t.stateNode=i,Tn=t,Be=Gi(i.firstChild),Hi=!1,s=!0):s=!1),s||Pa(t)),Mm(t),s=t.type,a=t.pendingProps,r=e!==null?e.memoizedProps:null,i=a.children,g0(s,a)?i=null:r!==null&&g0(s,r)&&(t.flags|=32),t.memoizedState!==null&&(s=q0(e,t,UA,null,null,n),Bo._currentValue=s),eo(e,t),gn(e,t,i,n),t.child;case 6:return e===null&&jt&&((e=n=Be)&&(n=Bw(n,t.pendingProps,Hi),n!==null?(t.stateNode=n,Tn=t,Be=null,e=!0):e=!1),e||Pa(t)),null;case 13:return eM(e,t,n);case 4:return Sh(t,t.stateNode.containerInfo),i=t.pendingProps,e===null?t.child=br(t,null,i,n):gn(e,t,i,n),t.child;case 11:return Sy(e,t,t.type,t.pendingProps,n);case 7:return i=t.pendingProps,eo(e,t),gn(e,t,i,n),t.child;case 8:return gn(e,t,t.pendingProps.children,n),t.child;case 12:return gn(e,t,t.pendingProps.children,n),t.child;case 10:return Ny(e,t,n);case 9:return s=t.type._context,i=t.pendingProps.children,Sr(t),s=Ln(s),i=i(s),t.flags|=1,gn(e,t,i,n),t.child;case 14:return My(e,t,t.type,t.pendingProps,n);case 15:return $S(e,t,t.type,t.pendingProps,n);case 19:return Jm(e,t,n);case 31:return VA(e,t,n);case 22:return tM(e,t,n,t.pendingProps);case 24:return Sr(t),i=Ln(un),e===null?(s=H0(),s===null&&(s=Ce,a=F0(),s.pooledCache=a,a.refCount++,a!==null&&(s.pooledCacheLanes|=n),s=a),t.memoizedState={parent:i,cache:s},V0(t),Sa(t,un,s)):((e.lanes&n)!==0&&(Pm(e,t),Ql(t,null,null,n),Kl()),s=e.memoizedState,a=t.memoizedState,s.parent!==i?(s={parent:i,cache:i},t.memoizedState=s,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=s),Sa(t,un,i)):(i=a.cache,Sa(t,un,i),i!==s.cache&&Om(t,[un],n,!0))),gn(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),i=t.pendingProps,i.name!=null&&i.name!=="auto"?t.flags|=e===null?18882560:18874368:jt&&nf(t),e!==null&&e.memoizedProps.name!==i.name?t.flags|=4194816:eo(e,t),gn(e,t,i.children,n),t.child;case 29:throw t.pendingProps}throw Error(et(156,t.tag))}function Us(e){e.flags|=4}function em(e,t,n,i,s){var a;if((a=(e.mode&32)!==0)&&(a=n===null?rx(t,i):rx(t,i)&&(i.src!==n.src||i.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(s&335544128)===s)if(e.stateNode.complete)e.flags|=8192;else if(DM())e.flags|=8192;else throw vr=Nh,G0}else e.flags&=-16777217}function Dy(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!ab(t))if(DM())e.flags|=8192;else throw vr=Nh,G0}function Yu(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?wx():536870912,e.lanes|=t,Do|=t)}function Pl(e,t){if(!jt)switch(e.tailMode){case"visible":break;case"collapsed":for(var n=e.tail,i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:i.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function Pe(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,i=0;if(t)for(var s=e.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags&1206910976,i|=s.flags&1206910976,s.return=e,s=s.sibling;else for(s=e.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags,i|=s.flags,s.return=e,s=s.sibling;return e.subtreeFlags|=i,e.childLanes=n,t}function WA(e,t,n){var i=t.pendingProps;switch(z0(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Pe(t),null;case 1:return Pe(t),null;case 3:return n=t.stateNode,i=null,e!==null&&(i=e.memoizedState.cache),t.memoizedState.cache!==i&&(t.flags|=2048),Bs(un),wo(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&($r(t)?Us(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Kp())),Pe(t),null;case 26:var s=t.type,a=t.memoizedState;return e===null?(Us(t),a!==null?(Pe(t),Dy(t,a)):(Pe(t),em(t,s,null,i,n))):a?a!==e.memoizedState?(Us(t),Pe(t),Dy(t,a)):(Pe(t),t.flags&=-16777217):(e=e.memoizedProps,e!==i&&Us(t),Pe(t),em(t,s,e,i,n)),null;case 27:if(Mh(t),n=Ta.current,s=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&Us(t);else{if(!i){if(t.stateNode===null)throw Error(et(166));return Pe(t),t.subtreeFlags&=-33554433,null}e=_s.current,$r(t)?sy(t,e):(e=eb(s,i,n),t.stateNode=e,Us(t))}return Pe(t),t.subtreeFlags&=-33554433,null;case 5:if(Mh(t),s=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&Us(t);else{if(!i){if(t.stateNode===null)throw Error(et(166));return Pe(t),t.subtreeFlags&=-33554433,null}if(a=_s.current,$r(t))sy(t,a);else{var r=mc(Ta.current);switch(a){case 1:a=r.createElementNS("http://www.w3.org/2000/svg",s);break;case 2:a=r.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;default:switch(s){case"svg":a=r.createElementNS("http://www.w3.org/2000/svg",s);break;case"math":a=r.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;case"script":a=r.createElement("div"),a.innerHTML="<script><\/script>",a=a.removeChild(a.firstChild);break;case"select":a=typeof i.is=="string"?r.createElement("select",{is:i.is}):r.createElement("select"),i.multiple?a.multiple=!0:i.size&&(a.size=i.size);break;default:a=typeof i.is=="string"?r.createElement(s,{is:i.is}):r.createElement(s)}}a[Dn]=t,a[hi]=i;t:for(r=t.child;r!==null;){if(r.tag===5||r.tag===6)a.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===t)break t;for(;r.sibling===null;){if(r.return===null||r.return===t)break t;r=r.return}r.sibling.return=r.return,r=r.sibling}t.stateNode=a;t:switch(In(a,s,i),s){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break t;case"img":i=!0;break t;default:i=!1}i&&Us(t)}}return Pe(t),t.subtreeFlags&=-33554433,em(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==i&&Us(t);else{if(typeof i!="string"&&t.stateNode===null)throw Error(et(166));if(e=Ta.current,$r(t)){if(e=t.stateNode,n=t.memoizedProps,i=null,s=Tn,s!==null)switch(s.tag){case 27:case 5:i=s.memoizedProps}e[Dn]=t,e=!!(e.nodeValue===n||i!==null&&i.suppressHydrationWarning===!0||kM(e.nodeValue,n)),e||Pa(t,!0)}else e=mc(e).createTextNode(i),e[Dn]=t,t.stateNode=e}return Pe(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(i=$r(t),n!==null){if(e===null){if(!i)throw Error(et(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(et(557));e[Dn]=t}else yr(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Pe(t),e=!1}else n=Kp(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(yi(t),t):(yi(t),null);if((t.flags&128)!==0)throw Error(et(558))}return Pe(t),null;case 13:if(i=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(s=$r(t),i!==null&&i.dehydrated!==null){if(e===null){if(!s)throw Error(et(318));if(s=t.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(et(317));s[Dn]=t}else yr(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Pe(t),s=!1}else s=Kp(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=s),s=!0;if(!s)return t.flags&256?(yi(t),t):(yi(t),null)}return yi(t),(t.flags&128)!==0?(t.lanes=n,t):(n=i!==null,e=e!==null&&e.memoizedState!==null,n&&(i=t.child,s=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(s=i.alternate.memoizedState.cachePool.pool),a=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(a=i.memoizedState.cachePool.pool),a!==s&&(i.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),Yu(t,t.updateQueue),Pe(t),null);case 4:return wo(),e===null&&pg(t.stateNode.containerInfo),t.flags|=67108864,Pe(t),null;case 10:return Bs(t.type),Pe(t),null;case 19:if(X0(t),i=t.memoizedState,i===null)return Pe(t),null;if(s=(t.flags&128)!==0,a=i.rendering,a===null)if(s)Pl(i,!1);else{if(tn!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(a=Lh(e),a!==null){for(t.flags|=128,Pl(i,!1),e=a.updateQueue,t.updateQueue=e,Yu(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)sS(n,e),n=n.sibling;return hc(t,On.current&1|2),jt&&Os(t,i.treeForkCount),t.child}e=e.sibling}i.tail!==null&&Mi()>Vh&&(t.flags|=128,s=!0,Pl(i,!1),t.lanes=4194304)}else{if(!s)if(e=Lh(a),e!==null){if(t.flags|=128,s=!0,e=e.updateQueue,t.updateQueue=e,Yu(t,e),Pl(i,!0),i.tail===null&&i.tailMode!=="collapsed"&&i.tailMode!=="visible"&&!a.alternate&&!jt)return Pe(t),null}else 2*Mi()-i.renderingStartTime>Vh&&n!==536870912&&(t.flags|=128,s=!0,Pl(i,!1),t.lanes=4194304);i.isBackwards?(a.sibling=t.child,t.child=a):(e=i.last,e!==null?e.sibling=a:t.child=a,i.last=a)}if(i.tail!==null){e=i.tail;t:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break t}n=n.sibling}n=!0}return i.rendering=e,i.tail=e.sibling,i.renderingStartTime=Mi(),e.sibling=null,a=On.current,a=s?a&1|2:a&1,i.tailMode==="visible"||i.tailMode==="collapsed"||!n||jt?hc(t,a):(n=a,ze(Pn,t),ze(On,n),Vn===null&&(Vn=t)),jt&&Os(t,i.treeForkCount),e}return Pe(t),null;case 22:case 23:return yi(t),k0(),i=t.memoizedState!==null,e!==null?e.memoizedState!==null!==i&&(t.flags|=8192):i&&(t.flags|=8192),i?(n&536870912)!==0&&(t.flags&128)===0&&(Pe(t),t.subtreeFlags&6&&(t.flags|=8192)):Pe(t),n=t.updateQueue,n!==null&&Yu(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),i=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),i!==n&&(t.flags|=2048),e!==null&&Un(gr),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Bs(un),Pe(t),null;case 25:return null;case 30:return t.flags|=33554432,Pe(t),null}throw Error(et(156,t.tag))}function qA(e,t){switch(z0(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Bs(un),wo(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Mh(t),null;case 31:if(t.memoizedState!==null){if(yi(t),t.alternate===null)throw Error(et(340));yr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(yi(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(et(340));yr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return X0(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return wo(),null;case 10:return Bs(t.type),null;case 22:case 23:return yi(t),k0(),e!==null&&Un(gr),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Bs(un),null;case 25:return null;default:return null}}function iM(e,t){switch(z0(t),t.tag){case 3:Bs(un),wo();break;case 26:case 27:case 5:Mh(t);break;case 4:wo();break;case 31:t.memoizedState!==null&&yi(t);break;case 13:yi(t);break;case 19:X0(t);break;case 10:Bs(t.type);break;case 22:case 23:yi(t),k0(),e!==null&&Un(gr);break;case 24:Bs(un)}}function Rc(e,t){try{var n=t.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var s=i.next;n=s;do{if((n.tag&e)===e){i=void 0;var a=n.create,r=n.inst;i=a(),r.destroy=i}n=n.next}while(n!==s)}}catch(o){Te(t,t.return,o)}}function za(e,t,n){try{var i=t.updateQueue,s=i!==null?i.lastEffect:null;if(s!==null){var a=s.next;i=a;do{if((i.tag&e)===e){var r=i.inst,o=r.destroy;if(o!==void 0){r.destroy=void 0,s=t;var l=n,c=o;try{c()}catch(f){Te(s,l,f)}}}i=i.next}while(i!==a)}}catch(f){Te(t,t.return,f)}}function sM(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{pS(t,n)}catch(i){Te(e,e.return,i)}}}function aM(e,t,n){n.props=Tr(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(i){Te(e,t,i)}}function fs(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var i=e.stateNode;break;case 30:var s=e.stateNode,a=Fs(e.memoizedProps,s);(s.ref===null||s.ref.name!==a)&&(s.ref=JM(a)),i=s.ref;break;case 7:if(e.stateNode===null){var r=new wi(e);ui(e.child,!1,Ow,r,void 0,void 0),e.stateNode=r}i=e.stateNode;break;default:i=e.stateNode}typeof n=="function"?e.refCleanup=n(i):n.current=i}}catch(o){Te(e,t,o)}}function Nn(e,t){var n=e.ref,i=e.refCleanup;if(n!==null)if(typeof i=="function")try{i()}catch(s){Te(e,t,s)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(s){Te(e,t,s)}else n.current=null}function Bh(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)$M(e.stateNode,t[n])}function Ly(e){for(var t=e.return;t!==null&&(og(t)&&$M(e.stateNode,t.stateNode),!rg(t));)t=t.return}function tc(e){for(var t=e.return;t!==null&&(og(t)&&Iw(e.stateNode,t.stateNode),!rg(t));)t=t.return}function rg(e){return e.tag===5||e.tag===3||e.tag===27}function og(e){return e&&e.tag===7&&e.stateNode!==null}function Km(e){var t=e.type,n=e.memoizedProps,i=e.stateNode;try{t:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&i.focus();break t;case"img":n.src?i.src=n.src:n.srcSet&&(i.srcset=n.srcSet)}}catch(s){Te(e,e.return,s)}}function nm(e,t,n){try{var i=e.stateNode;gw(i,e.type,n,t),i[hi]=t}catch(s){Te(e,e.return,s)}}function rM(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Ga(e.type)||e.tag===4}function im(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||rM(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Ga(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Qm(e,t,n,i){var s=e.tag;if(s===5||s===6)s=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(s,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(s),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=ms)),Bh(e,i),de=!0;else if(s!==4&&(s===27&&(Bh(e,i),i=null,Ga(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(Qm(e,t,n,i),e=e.sibling;e!==null;)Qm(e,t,n,i),e=e.sibling}function zh(e,t,n,i){var s=e.tag;if(s===5||s===6)s=e.stateNode,t?n.insertBefore(s,t):n.appendChild(s),Bh(e,i),de=!0;else if(s!==4&&(s===27&&(Bh(e,i),i=null,Ga(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(zh(e,t,n,i),e=e.sibling;e!==null;)zh(e,t,n,i),e=e.sibling}function oM(e){var t=e.stateNode,n=e.memoizedProps;try{for(var i=e.type,s=t.attributes;s.length;)t.removeAttributeNode(s[0]);In(t,i,n),t[Dn]=e,t[hi]=n}catch(a){Te(e,e.return,a)}}var Fh=!1,xi=null;function Uy(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Fh=!0)}var ds=null;function Oy(){var e=ds;return ds=null,e}var oi=0;function ko(e,t,n,i,s){return oi=0,lM(e.child,t,n,i,s)}function lM(e,t,n,i,s){for(var a=!1;e!==null;){if(e.tag===5){var r=e.stateNode;if(i!==null){var o=v0(r);i.push(o),o.view&&(a=!0)}else a||v0(r).view&&(a=!0);Fh=!0,qM(r,oi===0?t:t+"_"+oi,n),oi++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&s||lM(e.child,t,n,i,s)&&(a=!0));e=e.sibling}return a}function xs(e,t){for(;e!==null;)e.tag===5?YM(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||xs(e.child,t)),e=e.sibling}function hh(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(hh(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(et(544));var n=t.name;t=Ws(t.default,t.share),t!=="none"&&(ko(e,n,t,null,!1)||xs(e.child,!1))}e=e.sibling}}function jm(e,t){if(e.tag===30){var n=e.stateNode,i=e.memoizedProps,s=Fs(i,n),a=Ws(i.default,n.paired?i.share:i.enter);a!=="none"?ko(e,s,a,null,!1)?(hh(e),n.paired||t||Lo(e,i.onEnter)):xs(e.child,!1):hh(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)jm(e,t),e=e.sibling;else hh(e)}function $m(e){if(xi!==null&&xi.size!==0){var t=xi;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.memoizedProps,i=n.name;if(i!=null&&i!=="auto"){var s=t.get(i);if(s!==void 0){var a=Ws(n.default,n.share);if(a!=="none"&&(ko(e,i,a,null,!1)?(a=e.stateNode,s.paired=a,a.paired=s,Lo(e,n.onShare)):xs(e.child,!1)),t.delete(i),t.size===0)break}}}$m(e)}e=e.sibling}}}function t0(e){if(e.tag===30){var t=e.memoizedProps,n=Fs(t,e.stateNode),i=xi!==null?xi.get(n):void 0,s=Ws(t.default,i!==void 0?t.share:t.exit);s!=="none"&&(ko(e,n,s,null,!1)?i!==void 0?(s=e.stateNode,i.paired=s,s.paired=i,xi.delete(n),Lo(e,t.onShare)):Lo(e,t.onExit):xs(e.child,!1)),xi!==null&&$m(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)t0(e),e=e.sibling;else xi!==null&&$m(e)}function cM(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=Fs(t,e.stateNode);t=Ws(t.default,t.update),e.flags&=-5,t!=="none"&&ko(e,n,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&cM(e);e=e.sibling}}function e0(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,xs(e.child,!1))}e0(e)}e=e.sibling}}function fh(e){if(e.tag===30)e.stateNode.paired=null,xs(e.child,!1),e0(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)fh(e),e=e.sibling;else e0(e)}function uM(e){for(e=e.child;e!==null;)e.tag===30?xs(e.child,!1):(e.subtreeFlags&33554432)!==0&&uM(e),e=e.sibling}function lg(e,t,n,i,s,a,r){for(var o=!1;t!==null;){if(t.tag===5){var l=t.stateNode;if(a!==null&&oi<a.length){var c=a[oi],f=v0(l);(c.view||f.view)&&(o=!0);var p;if(p=(e.flags&4)===0)if(f.clip)p=!0;else{p=c.rect;var u=f.rect;p=p.y!==u.y||p.x!==u.x||p.height!==u.height||p.width!==u.width}p&&(e.flags|=4),f.abs?f=!c.abs:(c=c.rect,f=f.rect,f=c.height!==f.height||c.width!==f.width),f&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&qM(l,oi===0?n:n+"_"+oi,s),o&&(e.flags&4)!==0||(ds===null&&(ds=[]),ds.push(l,oi===0?i:i+"_"+oi,t.memoizedProps)),oi++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&r?e.flags|=t.flags&32:lg(e,t.child,n,i,s,a,r)&&(o=!0));t=t.sibling}return o}function hM(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,i=e.stateNode,s=Fs(n,i),a=Ws(n.default,n.update);if(t){i=i.clones;var r=i===null?null:i.map(Mw)}else r=e.memoizedState,e.memoizedState=null;i=e;var o=e.child;oi=0,s=lg(i,o,s,s,a,r,!1),(e.flags&4)!==0&&s&&(t||Lo(e,n.onUpdate))}else(e.subtreeFlags&33554432)!==0&&hM(e,t);e=e.sibling}}var Mn=!1,Se=!1,cs=!1,sm=!1,Iy=typeof WeakSet=="function"?WeakSet:Set,bn=null,us=!1,Xl=!1,Hh=!1,n0=!1;function YA(e,t,n){if(e=e.containerInfo,p0=zo,e=Kx(e),O0(e)){if("selectionStart"in e)var i={start:e.selectionStart,end:e.selectionEnd};else t:{i=(i=e.ownerDocument)&&i.defaultView||window;var s=i.getSelection&&i.getSelection();if(s&&s.rangeCount!==0){i=s.anchorNode;var a=s.anchorOffset,r=s.focusNode;s=s.focusOffset;try{i.nodeType,r.nodeType}catch{i=null;break t}var o=0,l=-1,c=-1,f=0,p=0,u=e,d=null;e:for(;;){for(var v;u!==i||a!==0&&u.nodeType!==3||(l=o+a),u!==r||s!==0&&u.nodeType!==3||(c=o+s),u.nodeType===3&&(o+=u.nodeValue.length),(v=u.firstChild)!==null;)d=u,u=v;for(;;){if(u===e)break e;if(d===i&&++f===a&&(l=o),d===r&&++p===s&&(c=o),(v=u.nextSibling)!==null)break;u=d,d=u.parentNode}u=v}i=l===-1||c===-1?null:{start:l,end:c}}else i=null}i=i||{start:0,end:0}}else i=null;for(m0={focusedElem:e,selectionRange:i},zo=!1,n=(n&335544064)===n,bn=t,t=n?9270:1024;bn!==null;){if(e=bn,n&&(i=e.deletions,i!==null))for(a=0;a<i.length;a++)n&&t0(i[a]);if(e.alternate===null&&(e.flags&2)!==0)n&&Uy(e),Zu(n);else{if(e.tag===22){if(i=e.alternate,e.memoizedState!==null){i!==null&&i.memoizedState===null&&n&&t0(i),Zu(n);continue}else if(i!==null&&i.memoizedState!==null){n&&Uy(e),Zu(n);continue}}i=e.child,(e.subtreeFlags&t)!==0&&i!==null?(i.return=e,bn=i):(n&&cM(e),Zu(n))}}xi=null}function Zu(e){for(;bn!==null;){var t=bn,n=e,i=t.alternate,s=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((s&1024)!==0&&i!==null){n=void 0,s=i.memoizedProps,i=i.memoizedState;var a=t.stateNode;try{var r=Tr(t.type,s);n=a.getSnapshotBeforeUpdate(r,i),a.__reactInternalSnapshotBeforeUpdate=n}catch(o){Te(t,t.return,o)}}break;case 3:if((s&1024)!==0){if(i=t.stateNode.containerInfo,n=i.nodeType,n===9)_0(i);else if(n===1)switch(i.nodeName){case"HEAD":case"HTML":case"BODY":_0(i);break;default:i.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&i!==null&&(n=Fs(i.memoizedProps,i.stateNode),s=t.memoizedProps,s=Ws(s.default,s.update),s!=="none"&&ko(i,n,s,i.memoizedState=[],!0));break;default:if((s&1024)!==0)throw Error(et(163))}if(i=t.sibling,i!==null){i.return=t.return,bn=i;break}bn=t.return}}function fM(e,t,n){var i=n.flags;switch(n.tag){case 0:case 11:case 15:hs(e,n),i&4&&Rc(5,n);break;case 1:if(hs(e,n),i&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(r){Te(n,n.return,r)}else{var s=Tr(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(s,t,e.__reactInternalSnapshotBeforeUpdate)}catch(r){Te(n,n.return,r)}}i&64&&sM(n),i&512&&fs(n,n.return);break;case 3:if(hs(e,n),i&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{pS(e,t)}catch(r){Te(n,n.return,r)}}break;case 27:t===null&&i&4&&oM(n);case 26:case 5:hs(e,n),t===null&&i&4&&Km(n),i&512&&fs(n,n.return);break;case 12:hs(e,n);break;case 31:hs(e,n),i&4&&gM(e,n);break;case 13:hs(e,n),i&4&&vM(e,n),i&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=aw.bind(null,n),zw(e,n))));break;case 22:if(i=n.memoizedState!==null||Mn,!i){var a=t!==null&&t.memoizedState!==null||Se;t=Mn,s=Se,Mn=i,(Se=a)&&!s?(i=2,(n.subtreeFlags&8772)!==0&&(i|=1),Qi(e,n,i)):hs(e,n),Mn=t,Se=s}break;case 30:hs(e,n),i&512&&fs(n,n.return);break;case 7:i&512&&fs(n,n.return);default:hs(e,n)}}function i0(e,t){for(e=e.child;e!==null;)dM(e,t),e=e.sibling}function dM(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var i=n.style;typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"}else{var s=e.stateNode,a=e.memoizedProps.style,r=a!=null&&a.hasOwnProperty("display")?a.display:null;s.style.display=r==null||typeof r=="boolean"?"":(""+r).trim()}}catch(l){Te(e,e.return,l)}s0(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,de=!0}catch(l){Te(e,e.return,l)}break;case 18:try{var o=e.stateNode;t?Qy(o,!0):Qy(e.stateNode,!1)}catch(l){Te(e,e.return,l)}break;case 22:case 23:e.memoizedState===null&&i0(e,t);break;default:i0(e,t)}}function s0(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){t:{var n=e,i=t;switch(n.tag){case 4:dM(n,i);break t;case 22:n.memoizedState===null&&s0(n,i);break t;default:s0(n,i)}}e=e.sibling}}function pM(e){var t=e.alternate;t!==null&&(e.alternate=null,pM(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Kh(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Xe=null,ai=!1;function Ki(e,t,n){for(n=n.child;n!==null;)mM(e,t,n),n=n.sibling}function mM(e,t,n){if(bi&&typeof bi.onCommitFiberUnmount=="function")try{bi.onCommitFiberUnmount(Sc,n)}catch{}switch(n.tag){case 26:Se||Nn(n,t),Ki(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!Se&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:Se||Nn(n,t),tc(n);var i=Xe,s=ai;Ga(n.type)&&(Xe=n.stateNode,ai=!1),Ki(e,t,n),nb(n.stateNode,n.type,n.memoizedProps),Xe=i,ai=s;break;case 5:Se||Nn(n,t),tc(n);case 6:if(n.tag===6&&tc(n),i=Xe,s=ai,Xe=null,Ki(e,t,n),Xe=i,ai=s,Xe!==null)if(ai)try{(Xe.nodeType===9?Xe.body:Xe.nodeName==="HTML"?Xe.ownerDocument.body:Xe).removeChild(n.stateNode),de=!0}catch(a){Te(n,t,a)}else try{Xe.removeChild(n.stateNode),de=!0}catch(a){Te(n,t,a)}break;case 18:Xe!==null&&(ai?(e=Xe,Ky(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),Fo(e)):Ky(Xe,n.stateNode));break;case 4:i=Xe,s=ai,Xe=n.stateNode.containerInfo,ai=!0,Ki(e,t,n),Xe=i,ai=s;break;case 0:case 11:case 14:case 15:za(2,n,t),Se||za(4,n,t),Ki(e,t,n);break;case 1:Se||(Nn(n,t),i=n.stateNode,typeof i.componentWillUnmount=="function"&&aM(n,t,i)),Ki(e,t,n);break;case 21:Ki(e,t,n);break;case 22:Se=(i=Se)||n.memoizedState!==null,Ki(e,t,n),Se=i;break;case 30:Nn(n,t),Ki(e,t,n);break;case 7:Se||Nn(n,t),Ki(e,t,n);break;default:Ki(e,t,n)}}function gM(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Fo(e)}catch(n){Te(t,t.return,n)}}}function vM(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Fo(e)}catch(n){Te(t,t.return,n)}}function ZA(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Iy),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Iy),t;default:throw Error(et(435,e.tag))}}function Ju(e,t){var n=ZA(e);t.forEach(function(i){if(!n.has(i)){n.add(i);var s=rw.bind(null,e,i);i.then(s,s)}})}function Kn(e,t,n){var i=t.deletions;if(i!==null)for(var s=0;s<i.length;s++){var a=i[s],r=e,o=t,l=o;t:for(;l!==null;){switch(l.tag){case 27:if(Ga(l.type)){Xe=l.stateNode,ai=!1;break t}break;case 5:Xe=l.stateNode,ai=!1;break t;case 3:case 4:Xe=l.stateNode.containerInfo,ai=!0;break t}l=l.return}if(Xe===null)throw Error(et(160));mM(r,o,a),Xe=null,ai=!1,r=a.alternate,r!==null&&(r.return=null),a.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)_M(t,e,n),t=t.sibling}var ji=null;function _M(e,t,n){var i=e.alternate,s=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(s&4&&(i=e.updateQueue,i=i!==null?i.events:null,i!==null))for(var a=0;a<i.length;a++){var r=i[a];r.ref.impl=r.nextImpl}Kn(t,e,n),Qn(e),s&4&&(za(3,e,e.return),Rc(3,e),za(5,e,e.return));break;case 1:Kn(t,e,n),Qn(e),s&512&&(Se||i===null||Nn(i,i.return)),s&64&&Mn&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(a=ji,Kn(t,e,n),Qn(e),s&512&&(Se||i===null||Nn(i,i.return)),s&4)if(s=i!==null?i.memoizedState:null,n=e.memoizedState,i===null)if(n===null)if(e.stateNode===null)if(Mn)e.stateNode=WM(e.type,e.memoizedProps,t.containerInfo,e);else{t:{t=e.type,n=e.memoizedProps,s=a.ownerDocument||a;e:switch(t){case"title":i=s.getElementsByTagName("title")[0],(!i||i[Ec]||i[Dn]||i.namespaceURI==="http://www.w3.org/2000/svg"||i.hasAttribute("itemprop"))&&(i=s.createElement(t),s.head.insertBefore(i,s.querySelector("head > title"))),In(i,t,n),i[Dn]=e,En(i),t=i;break t;case"link":if(a=ax("link","href",s).get(t+(n.href||""))){for(r=0;r<a.length;r++)if(i=a[r],i.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&i.getAttribute("rel")===(n.rel==null?null:n.rel)&&i.getAttribute("title")===(n.title==null?null:n.title)&&i.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){a.splice(r,1);break e}}i=s.createElement(t),In(i,t,n),s.head.appendChild(i);break;case"meta":if(a=ax("meta","content",s).get(t+(n.content||""))){for(r=0;r<a.length;r++)if(i=a[r],i.getAttribute("content")===(n.content==null?null:""+n.content)&&i.getAttribute("name")===(n.name==null?null:n.name)&&i.getAttribute("property")===(n.property==null?null:n.property)&&i.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&i.getAttribute("charset")===(n.charSet==null?null:n.charSet)){a.splice(r,1);break e}}i=s.createElement(t),In(i,t,n),s.head.appendChild(i);break;default:throw Error(et(468,t))}i[Dn]=e,En(i),t=i}e.stateNode=t}else Mn||S0(a,e.type,e.stateNode);else e.stateNode=sx(a,n,e.memoizedProps);else s!==n?(s===null?(t=i.stateNode,t===null||Se||t.parentNode.removeChild(t)):s.count--,n===null?Mn||S0(a,e.type,e.stateNode):sx(a,n,e.memoizedProps)):n===null&&e.stateNode!==null&&nm(e,e.memoizedProps,i.memoizedProps);break;case 27:Kn(t,e,n),Qn(e),s&512&&(Se||i===null||Nn(i,i.return)),i!==null&&s&4&&nm(e,e.memoizedProps,i.memoizedProps);break;case 5:if(a=cs,cs=!1,Kn(t,e,n),cs=a,Qn(e),s&512&&(Se||i===null||Nn(i,i.return)),e.flags&32){t=e.stateNode;try{Co(t,""),de=!0}catch(f){Te(e,e.return,f)}}s&4&&e.stateNode!=null&&(t=e.memoizedProps,nm(e,t,i!==null?i.memoizedProps:t)),s&1024&&(sm=!0);break;case 6:if(Kn(t,e,n),Qn(e),s&4){if(e.stateNode===null)throw Error(et(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,de=!0}catch(f){Te(e,e.return,f)}}break;case 3:if(de=!1,gh=null,a=ji,ji=gc(t.containerInfo),Kn(t,e,n),ji=a,Qn(e),s&4&&i!==null&&i.memoizedState.isDehydrated)try{Fo(t.containerInfo)}catch(f){Te(e,e.return,f)}sm&&(sm=!1,yM(e)),de=!1;break;case 4:s=cs,cs=Mn,i=G_(),a=ji,ji=gc(e.stateNode.containerInfo),Kn(t,e,n),Qn(e),ji=a,de&&Xl&&(Hh=!0),de=i,cs=s;break;case 12:Kn(t,e,n),Qn(e);break;case 31:Kn(t,e,n),Qn(e),s&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Ju(e,t)));break;case 13:Kn(t,e,n),Qn(e),e.child.flags&8192&&e.memoizedState!==null!=(i!==null&&i.memoizedState!==null)&&(uf=Mi()),s&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Ju(e,t)));break;case 22:a=e.memoizedState!==null,r=i!==null&&i.memoizedState!==null;var o=Mn,l=Se,c=cs;Mn=o||a,cs=c||a,Se=l||r,Kn(t,e,n),Se=l,cs=c,Mn=o,Qn(e),s&8192&&(t=e.stateNode,t._visibility=a?t._visibility&-2:t._visibility|1,!a||i===null||r||Mn||Se||(t=r||Se,n=Mn,i=Se,Mn=a||Mn,Se=t,ma(e,2),Mn=n,Se=i),!a&&cs||i0(e,a)),s&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,Ju(e,n))));break;case 19:Kn(t,e,n),Qn(e),s&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Ju(e,t)));break;case 30:s&512&&(Se||i===null||Nn(i,i.return)),s=G_(),a=Xl,r=(n&335544064)===n,o=e.memoizedProps,Xl=r&&Ws(o.default,o.update)!=="none",Kn(t,e,n),Qn(e),r&&i!==null&&de&&(e.flags|=4),Xl=a,de=s;break;case 21:break;case 7:s&512&&(Se||i===null||Nn(i,i.return)),i&&i.stateNode!==null&&(i.stateNode._fragmentFiber=e);default:Kn(t,e,n),Qn(e)}}function Qn(e){var t=e.flags;if(t&2){try{for(var n,i=e.return;i!==null;){if(rM(i)){n=i;break}i=i.return}i=null;for(var s=e.return;s!==null;){if(og(s)){var a=s.stateNode;i===null?i=[a]:i.push(a)}if(rg(s))break;s=s.return}var r=i;if(n==null)throw Error(et(160));switch(n.tag){case 27:var o=n.stateNode,l=im(e);zh(e,l,o,r);break;case 5:var c=n.stateNode;n.flags&32&&(Co(c,""),n.flags&=-33);var f=im(e);zh(e,f,c,r);break;case 3:case 4:var p=n.stateNode.containerInfo,u=im(e);Qm(e,u,p,r);break;default:throw Error(et(161))}}catch(d){Te(e,e.return,d)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function yM(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;yM(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,zo=!0,t.reset(),zo=!1),e=e.sibling}}function to(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)xM(t,e),t=t.sibling;else hM(t,!1)}function xM(e,t){var n=e.alternate;if(n===null)jm(e,!1);else switch(e.tag){case 3:if(n0=us=!1,Oy(),to(t,e),!us&&!Hh){if(e=ds,e!==null)for(var i=0;i<e.length;i+=3){n=e[i];var s=e[i+1];YM(n,e[i+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+s+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),n0=!0}ds=null;break;case 5:to(t,e);break;case 4:i=us,us=!1,to(t,e),us&&(Hh=!0),us=i;break;case 22:e.memoizedState===null&&(n.memoizedState!==null?jm(e,!1):to(t,e));break;case 30:i=us,s=Oy(),us=!1,to(t,e),us&&(e.flags|=4);var a=e.memoizedProps,r=e.stateNode;t=Fs(a,r),r=Fs(n.memoizedProps,r);var o=Ws(a.default,a.update);o==="none"?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,oi=0,t=lg(e,n,t,r,o,a,!0),oi!==(a===null?0:a.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(Lo(e,e.memoizedProps.onUpdate),ds=s):s!==null&&(s.push.apply(s,ds),ds=s),us=(e.flags&32)!==0?!0:i;break;default:to(t,e)}}function hs(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)fM(e,t.alternate,t),t=t.sibling}function ma(e,t){for(e=e.child;e!==null;){var n=e,i=t;switch(n.tag){case 0:case 11:case 14:case 15:za(4,n,n.return),ma(n,i);break;case 1:Nn(n,n.return);var s=n.stateNode;typeof s.componentWillUnmount=="function"&&aM(n,n.return,s),ma(n,i);break;case 27:(i&2)!==0&&nb(n.stateNode,n.type,n.memoizedProps);case 5:Nn(n,n.return),n.tag!==5&&n.tag!==27||tc(n),ma(n,i);break;case 6:tc(n);break;case 26:Nn(n,n.return),s=n.stateNode,n.memoizedState!==null||s===null||Se||s.parentNode.removeChild(s),ma(n,i);break;case 22:n.memoizedState===null&&ma(n,i);break;case 30:Nn(n,n.return),ma(n,i);break;case 7:Nn(n,n.return);default:ma(n,i)}e=e.sibling}}function Qi(e,t,n){for(n=(t.subtreeFlags&8772)!==0?n:n&-2,t=t.child;t!==null;){var i=t.alternate,s=e,a=t,r=a.flags,o=(n&1)!==0;switch(a.tag){case 0:case 11:case 15:Qi(s,a,n),Rc(4,a);break;case 1:if(Qi(s,a,n),i=a,s=i.stateNode,typeof s.componentDidMount=="function")try{s.componentDidMount()}catch(f){Te(i,i.return,f)}if(i=a,s=i.updateQueue,s!==null){var l=i.stateNode;try{var c=s.shared.hiddenCallbacks;if(c!==null)for(s.shared.hiddenCallbacks=null,s=0;s<c.length;s++)dS(c[s],l)}catch(f){Te(i,i.return,f)}}o&&r&64&&sM(a),fs(a,a.return);break;case 27:(n&2)!==0&&oM(a);case 5:a.tag!==5&&a.tag!==27||Ly(a),Qi(s,a,n),o&&i===null&&r&4&&Km(a),fs(a,a.return);break;case 6:Ly(a);break;case 26:l=a.stateNode,a.memoizedState!==null||l===null||Mn||S0(gc(l.ownerDocument),a.type,l),Qi(s,a,n),o&&i===null&&r&4&&Km(a),fs(a,a.return);break;case 12:Qi(s,a,n);break;case 31:Qi(s,a,n),o&&r&4&&gM(s,a);break;case 13:Qi(s,a,n),o&&r&4&&vM(s,a);break;case 22:a.memoizedState===null&&Qi(s,a,n),fs(a,a.return);break;case 30:Qi(s,a,n),fs(a,a.return);break;case 7:fs(a,a.return);default:Qi(s,a,n)}t=t.sibling}}function cg(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Ac(n))}function ug(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Ac(e))}function Oi(e,t,n,i){var s=(n&335544064)===n;if(t.subtreeFlags&(s?10262:10256))for(t=t.child;t!==null;)SM(e,t,n,i),t=t.sibling;else s&&uM(t)}function SM(e,t,n,i){var s=(n&335544064)===n;s&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&fh(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:Oi(e,t,n,i),a&2048&&Rc(9,t);break;case 1:Oi(e,t,n,i);break;case 3:Oi(e,t,n,i),s&&n0&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==a&&(t.refCount++,a!=null&&Ac(a)));break;case 12:if(a&2048){Oi(e,t,n,i),a=t.stateNode;try{var r=t.memoizedProps,o=r.id,l=r.onPostCommit;typeof l=="function"&&l(o,t.alternate===null?"mount":"update",a.passiveEffectDuration,-0)}catch(c){Te(t,t.return,c)}}else Oi(e,t,n,i);break;case 31:Oi(e,t,n,i);break;case 13:Oi(e,t,n,i);break;case 23:break;case 22:r=t.stateNode,o=t.alternate,t.memoizedState!==null?(s&&o!==null&&o.memoizedState===null&&fh(o),r._visibility&2?Oi(e,t,n,i):ec(e,t)):(s&&o!==null&&o.memoizedState!==null&&fh(t),r._visibility&2?Oi(e,t,n,i):(r._visibility|=2,no(e,t,n,i,(t.subtreeFlags&10256)!==0||!1))),a&2048&&cg(o,t);break;case 24:Oi(e,t,n,i),a&2048&&ug(t.alternate,t);break;case 30:s&&(a=t.alternate,a!==null&&(xs(a.child,!0),xs(t.child,!0))),Oi(e,t,n,i);break;default:Oi(e,t,n,i)}}function no(e,t,n,i,s){for(s=s&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var a=e,r=t,o=n,l=i,c=r.flags;switch(r.tag){case 0:case 11:case 15:no(a,r,o,l,s),Rc(8,r);break;case 23:break;case 22:var f=r.stateNode;r.memoizedState!==null?f._visibility&2?no(a,r,o,l,s):ec(a,r):(f._visibility|=2,no(a,r,o,l,s)),s&&c&2048&&cg(r.alternate,r);break;case 24:no(a,r,o,l,s),s&&c&2048&&ug(r.alternate,r);break;default:no(a,r,o,l,s)}t=t.sibling}}function ec(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,i=t,s=i.flags;switch(i.tag){case 22:ec(n,i),s&2048&&cg(i.alternate,i);break;case 24:ec(n,i),s&2048&&ug(i.alternate,i);break;default:ec(n,i)}t=t.sibling}}var hr=8192;function lr(e,t,n){if(e.subtreeFlags&hr)for(e=e.child;e!==null;)MM(e,t,n),e=e.sibling}function MM(e,t,n){switch(e.tag){case 26:lr(e,t,n),e.flags&hr&&(e.memoizedState!==null?jw(n,ji,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&ox(n,e)));break;case 5:lr(e,t,n),e.flags&hr&&(e=e.stateNode,(t&335544128)===t&&ox(n,e));break;case 3:case 4:var i=ji;ji=gc(e.stateNode.containerInfo),lr(e,t,n),ji=i;break;case 22:e.memoizedState===null&&(i=e.alternate,i!==null&&i.memoizedState!==null?(i=hr,hr=16777216,lr(e,t,n),hr=i):lr(e,t,n));break;case 30:if((e.flags&hr)!==0&&(i=e.memoizedProps.name,i!=null&&i!=="auto")){var s=e.stateNode;s.paired=null,xi===null&&(xi=new Map),xi.set(i,s)}lr(e,t,n);break;default:lr(e,t,n)}}function bM(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Bl(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];bn=i,TM(i,e)}bM(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)EM(e),e=e.sibling}function EM(e){switch(e.tag){case 0:case 11:case 15:Bl(e),e.flags&2048&&za(9,e,e.return);break;case 3:Bl(e);break;case 12:Bl(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,dh(e)):Bl(e);break;default:Bl(e)}}function dh(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];bn=i,TM(i,e)}bM(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:za(8,t,t.return),dh(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,dh(t));break;default:dh(t)}e=e.sibling}}function TM(e,t){for(;bn!==null;){var n=bn;switch(n.tag){case 0:case 11:case 15:za(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var i=n.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:Ac(n.memoizedState.cache)}if(i=n.child,i!==null)i.return=n,bn=i;else t:for(n=e;bn!==null;){i=bn;var s=i.sibling,a=i.return;if(pM(i),i===n){bn=null;break t}if(s!==null){s.return=a,bn=s;break t}bn=a}}}var JA={getCacheForType:function(e){var t=Ln(un),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Ln(un).controller.signal}},KA=typeof WeakMap=="function"?WeakMap:Map,ge=0,Ce=null,te=null,ie=0,be=0,vi=null,Ma=!1,Xo=!1,hg=!1,ks=0,tn=0,Fa=0,_r=0,Gh=0,Si=0,Do=0,nc=null,ri=null,a0=!1,uf=0,AM=0,Vh=1/0,kh=null,Da=null,Je=0,ts=null,Ar=null,ys=0,r0=0,o0=null,wM=null,Eo=null,To=null,Ao=null,ic=0,ph=null;function Ti(){return(ge&2)!==0&&ie!==0?ie&-ie:Gt.T!==null?dg():Dx()}function RM(){if(Si===0)if((ie&536870912)===0||jt){var e=Pu;Pu<<=1,(Pu&3932160)===0&&(Pu=262144),Si=e}else Si=536870912;return e=Pn.current,e!==null&&(e.flags|=32),Si}function Lo(e,t){if(t!=null){var n=e.stateNode,i=n.ref;i===null&&(i=n.ref=JM(Fs(e.memoizedProps,n))),To===null&&(To=[]),To.push(t.bind(null,i))}}function ci(e,t,n){(e===Ce&&(be===2||be===9)||e.cancelPendingCommit!==null)&&(Uo(e,0),ba(e,ie,Si,!1)),bc(e,n),((ge&2)===0||e!==Ce)&&(e===Ce&&((ge&2)===0&&(_r|=n),tn===4&&ba(e,ie,Si,!1)),Ms(e))}function CM(e,t,n){if((ge&6)!==0)throw Error(et(327));var i=!n&&(t&127)===0&&(t&e.expiredLanes)===0||Mc(e,t),s=i?$A(e,t):am(e,t,!0),a=i;do{if(s===0){Xo&&!i&&ba(e,t,0,!1);break}else{if(n=e.current.alternate,a&&!QA(n)){s=am(e,t,!1),a=!1;continue}if(s===2){if(a=t,e.errorRecoveryDisabledLanes&a)var r=0;else r=e.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){t=r;t:{var o=e;s=nc;var l=o.current.memoizedState.isDehydrated;if(l&&(Uo(o,r).flags|=256),r=am(o,r,!1),r!==2&&r!==6){if(hg&&!l){o.errorRecoveryDisabledLanes|=a,_r|=a,s=4;break t}a=ri,ri=s,a!==null&&(ri===null?ri=a:ri.push.apply(ri,a))}s=r}if(a=!1,s!==2)continue}}if(s===1){Uo(e,0),ba(e,t,0,!0);break}t:{switch(i=e,a=s,a){case 0:case 1:throw Error(et(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:ba(i,t,Si,!Ma);break t;case 2:ri=null;break;case 3:case 5:break;default:throw Error(et(329))}if((t&62914560)===t&&(s=uf+300-Mi(),10<s)){if(ba(i,t,Si,!Ma),Jh(i,0,!0)!==0)break t;ys=t,i.timeoutHandle=mg(Py.bind(null,i,n,ri,kh,a0,t,Si,_r,Do,Ma,a,"Throttled",-0,0),s);break t}Py(i,n,ri,kh,a0,t,Si,_r,Do,Ma,a,null,-0,0)}}break}while(!0);Ms(e)}function Py(e,t,n,i,s,a,r,o,l,c,f,p,u,d){e.timeoutHandle=-1;var v=t.subtreeFlags,M=(a&335544064)===a;if(p=null,(M||v&8192||(v&16785408)===16785408)&&(p={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ms},xi=null,MM(t,a,p),M&&(v=p,M=e.containerInfo,M=(M.nodeType===9?M:M.ownerDocument).__reactViewTransition,M!=null&&(v.count++,v.waitingForViewTransition=!0,v=vc.bind(v),M.finished.then(v,v))),v=(a&62914560)===a?uf-Mi():(a&4194048)===a?AM-Mi():0,v=$w(p,v),v!==null)){ys=a,e.cancelPendingCommit=v(zy.bind(null,e,t,a,n,i,s,r,o,l,c,f,p,null,u,d)),ba(e,a,r,!c);return}zy(e,t,a,n,i,s,r,o,l,c,f,p)}function QA(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var i=0;i<n.length;i++){var s=n[i],a=s.getSnapshot;s=s.value;try{if(!Ai(a(),s))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function ba(e,t,n,i){t=Ax(e,t),t&=~Gh,t&=~_r,e.suspendedLanes|=t,e.pingedLanes&=~t,i&&(e.warmLanes|=t),i=e.expirationTimes;for(var s=t;0<s;){var a=31-Ei(s),r=1<<a;i[a]=-1,s&=~r}n!==0&&Rx(e,n,t)}function hf(){return(ge&6)===0?(Cc(0,!1),!1):!0}function fg(){if(te!==null){if(be===0)var e=te.return;else e=te,Is=Dr=null,J0(e),So=null,uc=0,e=te;for(;e!==null;)iM(e.alternate,e),e=e.return;te=null}}function Uo(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,yw(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),ys=0,fg(),Ce=e,te=n=Ps(e.current,null),ie=t,be=0,vi=null,Ma=!1,Xo=Mc(e,t),hg=!1,Do=Si=Gh=_r=Fa=tn=0,ri=nc=null,a0=!1,ks=Ax(e,t),tf(),n}function NM(e,t){Zt=null,Gt.H=Ih,t===Vo||t===sf?(t=cy(),be=3):t===G0?(t=cy(),be=4):be=t===ig?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,vi=t,te===null&&(tn=1,Ph(e,Fi(t,e.current)))}function DM(){var e=Pn.current;return e===null?!0:(ie&4194048)===ie?Vn===null:(ie&62914560)===ie||(ie&536870912)!==0?e===Vn:!1}function LM(){var e=Gt.H;return Gt.H=Ih,e===null?Ih:e}function UM(){var e=Gt.A;return Gt.A=JA,e}function Xh(){tn=4,Ma||(ie&4194048)!==ie&&Pn.current!==null||(Xo=!0),(Fa&134217727)===0&&(_r&134217727)===0||Ce===null||ba(Ce,ie,Si,!1)}function am(e,t,n){var i=ge;ge|=2;var s=LM(),a=UM();(Ce!==e||ie!==t)&&(kh=null,Uo(e,t)),t=!1;var r=tn;t:do try{if(be!==0&&te!==null){var o=te,l=vi;switch(be){case 8:fg(),r=6;break t;case 3:case 2:case 9:case 6:Pn.current===null&&(t=!0);var c=be;if(be=0,vi=null,go(e,o,l,c),n&&Xo){r=0;break t}break;default:c=be,be=0,vi=null,go(e,o,l,c)}}jA(),r=tn;break}catch(f){NM(e,f)}while(!0);return t&&e.shellSuspendCounter++,Is=Dr=null,ge=i,Gt.H=s,Gt.A=a,te===null&&(Ce=null,ie=0,tf()),r}function jA(){for(;te!==null;)OM(te)}function $A(e,t){var n=ge;ge|=2;var i=LM(),s=UM();Ce!==e||ie!==t?(kh=null,Vh=Mi()+500,Uo(e,t)):Xo=Mc(e,t);t:do try{if(be!==0&&te!==null){t=te;var a=vi;e:switch(be){case 1:be=0,vi=null,go(e,t,a,1);break;case 2:case 9:if(ly(a)){be=0,vi=null,By(t);break}t=function(){be!==2&&be!==9||Ce!==e||(be=7),Ms(e)},a.then(t,t);break t;case 3:be=7;break t;case 4:be=5;break t;case 7:ly(a)?(be=0,vi=null,By(t)):(be=0,vi=null,go(e,t,a,7));break;case 5:var r=null;switch(te.tag){case 26:r=te.memoizedState;case 5:case 27:var o=te;if(r?ab(r):o.stateNode.complete){be=0,vi=null;var l=o.sibling;if(l!==null)te=l;else{var c=o.return;c!==null?(te=c,ff(c)):te=null}break e}}be=0,vi=null,go(e,t,a,5);break;case 6:be=0,vi=null,go(e,t,a,6);break;case 8:fg(),tn=6;break t;default:throw Error(et(462))}}tw();break}catch(f){NM(e,f)}while(!0);return Is=Dr=null,Gt.H=i,Gt.A=s,ge=n,te!==null?0:(Ce=null,ie=0,tf(),tn)}function tw(){for(;te!==null&&!vT();)OM(te)}function OM(e){var t=nM(e.alternate,e,ks);e.memoizedProps=e.pendingProps,t===null?ff(e):te=t}function By(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Ty(n,t,t.pendingProps,t.type,void 0,ie);break;case 11:t=Ty(n,t,t.pendingProps,t.type.render,t.ref,ie);break;case 5:J0(t);var i=t;i===Tn&&(jt?(Rh(i),i.tag===5&&i.stateNode!=null&&(Be=i.stateNode)):(Rh(i),jt=!0));default:iM(n,t),t=te=sS(t,ks),t=nM(n,t,ks)}e.memoizedProps=e.pendingProps,t===null?ff(e):te=t}function go(e,t,n,i){Is=Dr=null,J0(t),So=null,uc=0;var s=t.return;try{if(GA(e,s,t,n,ie)){tn=1,Ph(e,Fi(n,e.current)),te=null;return}}catch(a){if(s!==null)throw te=s,a;tn=1,Ph(e,Fi(n,e.current)),te=null;return}t.flags&32768?(jt||i===1?e=!0:Xo||(ie&536870912)!==0?e=!1:(Ma=e=!0,(i===2||i===9||i===3||i===6)&&(i=Pn.current,i!==null&&i.tag===13&&(i.flags|=16384))),IM(t,e)):ff(t)}function ff(e){var t=e;do{if((t.flags&32768)!==0){IM(t,Ma);return}e=t.return;var n=WA(t.alternate,t,ks);if(n!==null){te=n;return}if(t=t.sibling,t!==null){te=t;return}te=t=e}while(t!==null);tn===0&&(tn=5)}function IM(e,t){do{var n=qA(e.alternate,e);if(n!==null){n.flags&=32767,te=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){te=e;return}te=e=n}while(e!==null);tn=6,te=null}function zy(e,t,n,i,s,a,r,o,l,c,f,p){e.cancelPendingCommit=null;do df();while(Je!==0);if((ge&6)!==0)throw Error(et(327));if(t!==null){if(t===e.current)throw Error(et(177));e===Ce&&(te=Ce=null,ie=0),Ar=t,ts=e,ys=n,o0=s,wM=i,ew(e,t,n,r,o,l,p)}}function ew(e,t,n,i,s,a,r){var o=t.lanes|t.childLanes;if(r0=o,o|=I0,wT(e,n,o,i,s,a),To=null,(n&335544064)===n?(Ao=CA(e),i=10262):(Ao=null,i=10256),(t.subtreeFlags&i)!==0||(t.flags&i)!==0?(e.callbackNode=null,e.callbackPriority=0,ow(bh,function(){return h0(),null})):(e.callbackNode=null,e.callbackPriority=0),Fh=!1,i=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||i){i=Gt.T,Gt.T=null,s=ve.p,ve.p=2,a=ge,ge|=4;try{YA(e,t,n)}finally{ge=a,ve.p=s,Gt.T=i}}Je=1,Fh?Eo=Tw(r,e.containerInfo,Ao,l0,c0,iw,u0,h0,nw,null,null):(l0(),c0(),u0())}function nw(e){if(Je!==0){var t=ts.onRecoverableError;t(e,{componentStack:null})}}function iw(){Je===3&&(Je=0,xM(Ar,ts),Je=4)}function l0(){if(Je===1){Je=0;var e=ts,t=Ar,n=ys,i=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||i){i=Gt.T,Gt.T=null;var s=ve.p;ve.p=2;var a=ge;ge|=4;try{Xl=Hh=!1,_M(t,e,n),n=m0;var r=Kx(e.containerInfo),o=n.focusedElem,l=n.selectionRange;if(r!==o&&o&&o.ownerDocument&&Jx(o.ownerDocument.documentElement,o)){if(l!==null&&O0(o)){var c=l.start,f=l.end;if(f===void 0&&(f=c),"selectionStart"in o)o.selectionStart=c,o.selectionEnd=Math.min(f,o.value.length);else{var p=o.ownerDocument||document,u=p&&p.defaultView||window;if(u.getSelection){var d=u.getSelection(),v=o.textContent.length,M=Math.min(l.start,v),g=l.end===void 0?M:Math.min(l.end,v);!d.extend&&M>g&&(r=g,g=M,M=r);var h=ty(o,M),m=ty(o,g);if(h&&m&&(d.rangeCount!==1||d.anchorNode!==h.node||d.anchorOffset!==h.offset||d.focusNode!==m.node||d.focusOffset!==m.offset)){var x=p.createRange();x.setStart(h.node,h.offset),d.removeAllRanges(),M>g?(d.addRange(x),d.extend(m.node,m.offset)):(x.setEnd(m.node,m.offset),d.addRange(x))}}}}for(p=[],d=o;d=d.parentNode;)d.nodeType===1&&p.push({element:d,left:d.scrollLeft,top:d.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<p.length;o++){var y=p[o];y.element.scrollLeft=y.left,y.element.scrollTop=y.top}}zo=!!p0,m0=p0=null}finally{ge=a,ve.p=s,Gt.T=i}}e.current=t,Je=2}}function c0(){if(Je===2){Je=0;var e=ts,t=Ar,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=Gt.T,Gt.T=null;var i=ve.p;ve.p=2;var s=ge;ge|=4;try{fM(e,t.alternate,t)}finally{ge=s,ve.p=i,Gt.T=n}}Je=3}}function u0(){if(Je===4||Je===3){Je=0;var e=Eo;Eo=null,_T();var t=ts,n=Ar,i=ys,s=wM,a=(i&335544064)===i?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?Je=5:(Je=0,Ar=ts=null,PM(t,t.pendingLanes)),a=t.pendingLanes,a===0&&(Da=null),R0(i),n=n.stateNode,bi&&typeof bi.onCommitFiberRoot=="function")try{bi.onCommitFiberRoot(Sc,n,void 0,(n.current.flags&128)===128)}catch{}if(s!==null){n=Gt.T,a=ve.p,ve.p=2,Gt.T=null;try{for(var r=t.onRecoverableError,o=0;o<s.length;o++){var l=s[o];r(l.value,{componentStack:l.stack})}}finally{Gt.T=n,ve.p=a}}if(s=To,r=Ao,Ao=null,s!==null&&(To=null,r===null&&(r=[]),e!==null))for(l=0;l<s.length;l++)n=(0,s[l])(r),n!==void 0&&e.finished.finally(n);(ys&3)!==0&&df(),Ms(t),a=t.pendingLanes,(i&261930)!==0&&(a&42)!==0?t===ph?ic++:(ic=0,ph=t):(ic=0,ph=null),Cc(0,!1)}}function PM(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Ac(t)))}function df(){return Eo!==null&&(Eo.skipTransition(),Eo=null),l0(),c0(),u0(),h0()}function h0(){if(Je!==5)return!1;var e=ts,t=r0;r0=0;var n=R0(ys),i=Gt.T,s=ve.p;try{ve.p=32>n?32:n,Gt.T=null,n=o0,o0=null;var a=ts,r=ys;if(Je=0,Ar=ts=null,ys=0,(ge&6)!==0)throw Error(et(331));var o=ge;if(ge|=4,EM(a.current),SM(a,a.current,r,n),ge=o,Cc(0,!1),bi&&typeof bi.onPostCommitFiberRoot=="function")try{bi.onPostCommitFiberRoot(Sc,a)}catch{}return!0}finally{ve.p=s,Gt.T=i,PM(e,t)}}function Fy(e,t,n){t=Fi(n,t),t=Xm(e.stateNode,t,2),e=Ra(e,t,2),e!==null&&(bc(e,2),Ms(e))}function Te(e,t,n){if(e.tag===3)Fy(e,e,n);else for(;t!==null;){if(t.tag===3){Fy(t,e,n);break}else if(t.tag===1){var i=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Da===null||!Da.has(i))){e=Fi(n,e),n=QS(2),i=Ra(t,n,2),i!==null&&(jS(n,i,t,e),bc(i,2),Ms(i));break}}t=t.return}}function rm(e,t,n){var i=e.pingCache;if(i===null){i=e.pingCache=new KA;var s=new Set;i.set(t,s)}else s=i.get(t),s===void 0&&(s=new Set,i.set(t,s));s.has(n)||(hg=!0,s.add(n),e=sw.bind(null,e,t,n),t.then(e,e))}function sw(e,t,n){var i=e.pingCache;i!==null&&i.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,Ce===e&&(ie&n)===n&&((tn===4||tn===3&&(ie&62914560)===ie&&300>Mi()-uf)&&(ge&2)===0?Uo(e,0):Gh|=n,Do===ie&&(Do=0)),Ms(e)}function BM(e,t){t===0&&(t=wx()),e=Nr(e,t),e!==null&&(bc(e,t),Ms(e))}function aw(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),BM(e,n)}function rw(e,t){var n=0;switch(e.tag){case 31:case 13:var i=e.stateNode,s=e.memoizedState;s!==null&&(n=s.retryLane);break;case 19:i=e.stateNode;break;case 22:i=e.stateNode._retryCache;break;default:throw Error(et(314))}i!==null&&i.delete(t),BM(e,n)}function ow(e,t){return A0(e,t)}var Oo=null,io=null,f0=!1,Wh=!1,om=!1,Ea=0;function Ms(e){e!==io&&e.next===null&&(io===null?Oo=io=e:io=io.next=e),Wh=!0,f0||(f0=!0,cw())}function Cc(e,t){if(!om&&Wh){om=!0;do for(var n=!1,i=Oo;i!==null;){if(!t)if(e!==0){var s=i.pendingLanes;if(s===0)var a=0;else{var r=i.suspendedLanes,o=i.pingedLanes;a=(1<<31-Ei(42|e)+1)-1,a&=s&~(r&~o),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,Hy(i,a))}else a=ie,a=Jh(i,i===Ce?a:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),(a&3)===0||Mc(i,a)||(n=!0,Hy(i,a));i=i.next}while(n);om=!1}}function lw(){zM()}function zM(){Wh=f0=!1;var e=0;Ea!==0&&_w()&&(e=Ea);for(var t=Mi(),n=null,i=Oo;i!==null;){var s=i.next,a=FM(i,t);a===0?(i.next=null,n===null?Oo=s:n.next=s,s===null&&(io=n)):(n=i,(e!==0||(a&3)!==0)&&(Wh=!0)),i=s}Je!==0&&Je!==5||Cc(e,!1),Ea!==0&&(Ea=0)}function FM(e,t){for(var n=e.suspendedLanes,i=e.pingedLanes,s=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var r=31-Ei(a),o=1<<r,l=s[r];l===-1?((o&n)===0||(o&i)!==0)&&(s[r]=AT(o,t)):l<=t&&(e.expiredLanes|=o),a&=~o}if(t=Ce,n=ie,n=Jh(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i=e.callbackNode,n===0||e===t&&(be===2||be===9)||e.cancelPendingCommit!==null)return i!==null&&i!==null&&Fp(i),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||Mc(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(i!==null&&Fp(i),R0(n)){case 2:case 8:n=Ex;break;case 32:n=bh;break;case 268435456:n=Tx;break;default:n=bh}return i=HM.bind(null,e),n=A0(n,i),e.callbackPriority=t,e.callbackNode=n,t}return i!==null&&i!==null&&Fp(i),e.callbackPriority=2,e.callbackNode=null,2}function HM(e,t){if(Je!==0&&Je!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(df()&&e.callbackNode!==n)return null;var i=ie;return i=Jh(e,e===Ce?i:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i===0?null:(CM(e,i,t),FM(e,Mi()),e.callbackNode!=null&&e.callbackNode===n?HM.bind(null,e):null)}function Hy(e,t){if(df())return null;CM(e,t,!0)}function cw(){xw(function(){(ge&6)!==0?A0(bx,lw):zM()})}function dg(){if(Ea===0){var e=Mr;e===0&&(e=Iu,Iu<<=1,(Iu&261888)===0&&(Iu=256)),Ea=e}return Ea}function Gy(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:nh(e)}function uw(e,t,n,i,s){if(t==="submit"&&n&&n.stateNode===s){var a=Gy((s[hi]||null).action),r=i.submitter;r&&(t=(t=r[hi]||null)?Gy(t.formAction):r.getAttribute("formAction"),t!==null&&(a=t,r=null));var o=new Qh("action","action",null,i,s);e.push({event:o,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if(Ea!==0){var l=new FormData(s,r);Vm(n,{pending:!0,data:l,method:s.method,action:a},null,l)}}else typeof a=="function"&&(o.preventDefault(),l=new FormData(s,r),Vm(n,{pending:!0,data:l,method:s.method,action:a},a,l))},currentTarget:s}]})}}for(Ku=0;Ku<Dm.length;Ku++)Qu=Dm[Ku],Vy=Qu.toLowerCase(),ky=Qu[0].toUpperCase()+Qu.slice(1),es(Vy,"on"+ky);var Qu,Vy,ky,Ku;es(jx,"onAnimationEnd");es($x,"onAnimationIteration");es(tS,"onAnimationStart");es("dblclick","onDoubleClick");es("focusin","onFocus");es("focusout","onBlur");es(SA,"onTransitionRun");es(MA,"onTransitionStart");es(bA,"onTransitionCancel");es(eS,"onTransitionEnd");Ro("onMouseEnter",["mouseout","mouseover"]);Ro("onMouseLeave",["mouseout","mouseover"]);Ro("onPointerEnter",["pointerout","pointerover"]);Ro("onPointerLeave",["pointerout","pointerover"]);Rr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Rr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Rr("onBeforeInput",["compositionend","keypress","textInput","paste"]);Rr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Rr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Rr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var dc="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),hw=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(dc));function GM(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var i=e[n],s=i.event;i=i.listeners;t:{var a=void 0;if(t)for(var r=i.length-1;0<=r;r--){var o=i[r],l=o.instance,c=o.currentTarget;if(o=o.listener,l!==a&&s.isPropagationStopped())break t;a=o,s.currentTarget=c;try{a(s)}catch(f){Th(f)}s.currentTarget=null,a=l}else for(r=0;r<i.length;r++){if(o=i[r],l=o.instance,c=o.currentTarget,o=o.listener,l!==a&&s.isPropagationStopped())break t;a=o,s.currentTarget=c;try{a(s)}catch(f){Th(f)}s.currentTarget=null,a=l}}}}function $t(e,t){var n=t[B_];n===void 0&&(n=t[B_]=new Set);var i=e+"__bubble";n.has(i)||(VM(t,e,2,!1),n.add(i))}function lm(e,t,n){var i=0;t&&(i|=4),VM(n,e,i,t)}var ju="_reactListening"+Math.random().toString(36).slice(2);function pg(e){if(!e[ju]){e[ju]=!0,Ux.forEach(function(n){n!=="selectionchange"&&(hw.has(n)||lm(n,!1,e),lm(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[ju]||(t[ju]=!0,lm("selectionchange",!1,t))}}function VM(e,t,n,i){switch(fb(t)){case 2:var s=iR;break;case 8:s=sR;break;default:s=Sg}n=s.bind(null,t,n,e),s=void 0,!wm||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(s=!0),i?s!==void 0?e.addEventListener(t,n,{capture:!0,passive:s}):e.addEventListener(t,n,!0):s!==void 0?e.addEventListener(t,n,{passive:s}):e.addEventListener(t,n,!1)}function cm(e,t,n,i,s){var a=i;if((t&1)===0&&(t&2)===0&&i!==null)t:for(;;){if(i===null)return;var r=i.tag;if(r===3||r===4){var o=i.stateNode.containerInfo;if(o===s)break;if(r===4)for(r=i.return;r!==null;){var l=r.tag;if((l===3||l===4)&&r.stateNode.containerInfo===s)return;r=r.return}for(;o!==null;){if(r=fr(o),r===null)return;if(l=r.tag,l===5||l===6||l===26||l===27){i=a=r;continue t}o=o.parentNode}}i=i.return}Gx(function(){var c=a,f=N0(n),p=[];t:{var u=nS.get(e);if(u!==void 0){var d=Qh,v=e;switch(e){case"keypress":if(sh(n)===0)break t;case"keydown":case"keyup":d=QT;break;case"focusin":v="focus",d=Wp;break;case"focusout":v="blur",d=Wp;break;case"beforeblur":case"afterblur":d=Wp;break;case"click":if(n.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":d=W_;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":d=FT;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":d=nA;break;case jx:case $x:case tS:d=VT;break;case eS:d=sA;break;case"scroll":case"scrollend":d=BT;break;case"wheel":d=rA;break;case"copy":case"cut":case"paste":d=XT;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":d=Y_;break;case"submit":d=tA;break;case"toggle":case"beforetoggle":d=lA}var M=(t&4)!==0,g=!M&&(e==="scroll"||e==="scrollend"),h=M?u!==null?u+"Capture":null:u;M=[];for(var m=c,x;m!==null;){var y=m;if(x=y.stateNode,y=y.tag,y!==5&&y!==26&&y!==27||x===null||h===null||(y=ac(m,h),y!=null&&M.push(pc(m,y,x))),g)break;m=m.return}0<M.length&&(u=new d(u,v,null,n,f),p.push({event:u,listeners:M}))}}if((t&7)===0){t:{if(d=e==="mouseover"||e==="pointerover",u=e==="mouseout"||e==="pointerout",d&&n!==Am&&(v=n.relatedTarget||n.fromElement)&&(fr(v)||v[Ho]))break t;(u||d)&&(v=f.window===f?f:(d=f.ownerDocument)?d.defaultView||d.parentWindow:window,u?(d=n.relatedTarget||n.toElement,u=c,d=d?fr(d):null,d!==null&&(g=xc(d),M=d.tag,d!==g||M!==5&&M!==27&&M!==6)&&(d=null)):(u=null,d=c),u!==d&&(M=W_,y="onMouseLeave",h="onMouseEnter",m="mouse",(e==="pointerout"||e==="pointerover")&&(M=Y_,y="onPointerLeave",h="onPointerEnter",m="pointer"),g=u==null?v:Vl(u),x=d==null?v:Vl(d),v=new M(y,m+"leave",u,n,f),v.target=g,v.relatedTarget=x,y=null,fr(f)===c&&(M=new M(h,m+"enter",d,n,f),M.target=x,M.relatedTarget=g,y=M),g=y,M=u&&d?pm(u,d,fw):null,u!==null&&Xy(p,v,u,M,!1),d!==null&&g!==null&&Xy(p,g,d,M,!0)))}t:{if(u=c?Vl(c):window,d=u.nodeName&&u.nodeName.toLowerCase(),d==="select"||d==="input"&&u.type==="file")var T=Q_;else if(K_(u))if(Yx)T=_A;else{T=gA;var A=mA}else d=u.nodeName,!d||d.toLowerCase()!=="input"||u.type!=="checkbox"&&u.type!=="radio"?c&&C0(c.elementType)&&(T=Q_):T=vA;if(T&&(T=T(e,c))){qx(p,T,n,f);break t}A&&A(e,u,c)}switch(A=c?Vl(c):window,e){case"focusin":(K_(A)||A.contentEditable==="true")&&(co=A,Cm=c,Yl=null);break;case"focusout":Yl=Cm=co=null;break;case"mousedown":Nm=!0;break;case"contextmenu":case"mouseup":case"dragend":Nm=!1,ey(p,n,f);break;case"selectionchange":if(xA)break;case"keydown":case"keyup":ey(p,n,f)}var _;if(U0)t:{switch(e){case"compositionstart":var E="onCompositionStart";break t;case"compositionend":E="onCompositionEnd";break t;case"compositionupdate":E="onCompositionUpdate";break t}E=void 0}else lo?Xx(e,n)&&(E="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(E="onCompositionStart");E&&(kx&&n.locale!=="ko"&&(lo||E!=="onCompositionStart"?E==="onCompositionEnd"&&lo&&(_=Vx()):(xa=f,D0="value"in xa?xa.value:xa.textContent,lo=!0)),A=qh(c,E),0<A.length&&(E=new q_(E,e,null,n,f),p.push({event:E,listeners:A}),_?E.data=_:(_=Wx(n),_!==null&&(E.data=_)))),(_=uA?hA(e,n):fA(e,n))&&(E=qh(c,"onBeforeInput"),0<E.length&&(A=new q_("onBeforeInput","beforeinput",null,n,f),p.push({event:A,listeners:E}),A.data=_)),uw(p,e,c,n,f)}GM(p,t)})}function pc(e,t,n){return{instance:e,listener:t,currentTarget:n}}function qh(e,t){for(var n=t+"Capture",i=[];e!==null;){var s=e,a=s.stateNode;if(s=s.tag,s!==5&&s!==26&&s!==27||a===null||(s=ac(e,n),s!=null&&i.unshift(pc(e,s,a)),s=ac(e,t),s!=null&&i.push(pc(e,s,a))),e.tag===3)return i;e=e.return}return[]}function fw(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Xy(e,t,n,i,s){for(var a=t._reactName,r=[];n!==null&&n!==i;){var o=n,l=o.alternate,c=o.stateNode;if(o=o.tag,l!==null&&l===i)break;o!==5&&o!==26&&o!==27||c===null||(l=c,s?(c=ac(n,a),c!=null&&r.unshift(pc(n,c,l))):s||(c=ac(n,a),c!=null&&r.push(pc(n,c,l)))),n=n.return}r.length!==0&&e.push({event:t,listeners:r})}var dw=/\r\n?/g,pw=/\u0000|\uFFFD/g;function Wy(e){return(typeof e=="string"?e:""+e).replace(dw,`
`).replace(pw,"")}function kM(e,t){return t=Wy(t),Wy(e)===t}function Ee(e,t,n,i,s,a){switch(n){case"children":if(typeof i=="string")t==="body"||t==="textarea"&&i===""||Co(e,i);else if(typeof i=="number"||typeof i=="bigint")t!=="body"&&Co(e,""+i);else return;break;case"className":zu(e,"class",i);break;case"tabIndex":zu(e,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":zu(e,n,i);break;case"style":Hx(e,i,a);return;case"data":if(t!=="object"){zu(e,"data",i);break}case"src":case"href":if(i===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(i==null||typeof i=="function"||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=nh(i),e.setAttribute(n,i);break;case"action":case"formAction":if(typeof i=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof a=="function"&&(n==="formAction"?(t!=="input"&&Ee(e,t,"name",s.name,s,null),Ee(e,t,"formEncType",s.formEncType,s,null),Ee(e,t,"formMethod",s.formMethod,s,null),Ee(e,t,"formTarget",s.formTarget,s,null)):(Ee(e,t,"encType",s.encType,s,null),Ee(e,t,"method",s.method,s,null),Ee(e,t,"target",s.target,s,null)));if(i==null||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=nh(i),e.setAttribute(n,i);break;case"onClick":i!=null&&(e.onclick=ms);return;case"onScroll":i!=null&&$t("scroll",e);return;case"onScrollEnd":i!=null&&$t("scrollend",e);return;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(et(61));if(n=i.__html,n!=null){if(s.children!=null)throw Error(et(60));a?.__html!==n&&(e.innerHTML=n)}}break;case"multiple":e.multiple=i&&typeof i!="function"&&typeof i!="symbol";break;case"muted":e.muted=i&&typeof i!="function"&&typeof i!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i=="function"||typeof i=="boolean"||typeof i=="symbol"){e.removeAttribute("xlink:href");break}n=nh(i),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":i===!0?e.setAttribute(n,""):i!==!1&&i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!="function"&&typeof i!="symbol"&&!isNaN(i)&&1<=i?e.setAttribute(n,i):e.removeAttribute(n);break;case"rowSpan":case"start":i==null||typeof i=="function"||typeof i=="symbol"||isNaN(i)?e.removeAttribute(n):e.setAttribute(n,i);break;case"popover":$t("beforetoggle",e),$t("toggle",e),eh(e,"popover",i);break;case"xlinkActuate":Ls(e,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":Ls(e,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":Ls(e,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":Ls(e,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":Ls(e,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":Ls(e,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":Ls(e,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":Ls(e,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":Ls(e,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":eh(e,"is",i);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=IT.get(n)||n,eh(e,n,i);else return}de=!0}function d0(e,t,n,i,s,a){switch(n){case"style":Hx(e,i,a);return;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(et(61));if(n=i.__html,n!=null){if(s.children!=null)throw Error(et(60));a?.__html!==n&&(e.innerHTML=n)}}break;case"children":if(typeof i=="string")Co(e,i);else if(typeof i=="number"||typeof i=="bigint")Co(e,""+i);else return;break;case"onScroll":i!=null&&$t("scroll",e);return;case"onScrollEnd":i!=null&&$t("scrollend",e);return;case"onClick":i!=null&&(e.onclick=ms);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Ox.hasOwnProperty(n))t:{if(n[0]==="o"&&n[1]==="n"&&(s=n.endsWith("Capture"),a=n.slice(2,s?n.length-7:void 0),t=e[hi]||null,t=t!=null?t[n]:null,typeof t=="function"&&e.removeEventListener(a,t,s),typeof i=="function")){typeof t!="function"&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(a,i,s);break t}de=!0,n in e?e[n]=i:i===!0?e.setAttribute(n,""):eh(e,n,i)}return}de=!0}function In(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":$t("error",e),$t("load",e);var i=!1,s=!1,a;for(a in n)if(n.hasOwnProperty(a)){var r=n[a];if(r!=null)switch(a){case"src":i=!0;break;case"srcSet":s=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(et(137,t));default:Ee(e,t,a,r,n,null)}}s&&Ee(e,t,"srcSet",n.srcSet,n,null),i&&Ee(e,t,"src",n.src,n,null);return;case"input":$t("invalid",e);var o=a=r=s=null,l=null,c=null;for(i in n)if(n.hasOwnProperty(i)){var f=n[i];if(f!=null)switch(i){case"name":s=f;break;case"type":r=f;break;case"checked":l=f;break;case"defaultChecked":c=f;break;case"value":a=f;break;case"defaultValue":o=f;break;case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(et(137,t));break;default:Ee(e,t,i,f,n,null)}}Bx(e,a,o,l,c,r,s,!1);return;case"select":$t("invalid",e),i=r=a=null;for(s in n)if(n.hasOwnProperty(s)&&(o=n[s],o!=null))switch(s){case"value":a=o;break;case"defaultValue":r=o;break;case"multiple":i=o;default:Ee(e,t,s,o,n,null)}t=a,n=r,e.multiple=!!i,t!=null?_o(e,!!i,t,!1):n!=null&&_o(e,!!i,n,!0);return;case"textarea":$t("invalid",e),a=s=i=null;for(r in n)if(n.hasOwnProperty(r)&&(o=n[r],o!=null))switch(r){case"value":i=o;break;case"defaultValue":s=o;break;case"children":a=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(et(91));break;default:Ee(e,t,r,o,n,null)}Fx(e,i,s,a);return;case"option":for(l in n)n.hasOwnProperty(l)&&(i=n[l],i!=null)&&(l==="selected"?e.selected=i&&typeof i!="function"&&typeof i!="symbol":Ee(e,t,l,i,n,null));return;case"dialog":$t("beforetoggle",e),$t("toggle",e),$t("cancel",e),$t("close",e);break;case"iframe":case"object":$t("load",e);break;case"video":case"audio":for(i=0;i<dc.length;i++)$t(dc[i],e);break;case"image":$t("error",e),$t("load",e);break;case"details":$t("toggle",e);break;case"embed":case"source":case"link":$t("error",e),$t("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(c in n)if(n.hasOwnProperty(c)&&(i=n[c],i!=null))switch(c){case"children":case"dangerouslySetInnerHTML":throw Error(et(137,t));default:Ee(e,t,c,i,n,null)}return;default:if(C0(t)){for(f in n)n.hasOwnProperty(f)&&(i=n[f],i!==void 0&&d0(e,t,f,i,n,void 0));return}}for(o in n)n.hasOwnProperty(o)&&(i=n[o],i!=null&&Ee(e,t,o,i,n,null))}var mw={};function gw(e,t,n,i){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var s=null,a=null,r=null,o=null,l=null,c=null,f=null;for(d in n){var p=n[d];if(n.hasOwnProperty(d)&&p!=null)switch(d){case"checked":break;case"value":break;case"defaultValue":l=p;default:i.hasOwnProperty(d)||Ee(e,t,d,null,i,p)}}for(var u in i){var d=i[u];if(p=n[u],i.hasOwnProperty(u)&&(d!=null||p!=null))switch(u){case"type":d!==p&&(de=!0),a=d;break;case"name":d!==p&&(de=!0),s=d;break;case"checked":d!==p&&(de=!0),c=d;break;case"defaultChecked":d!==p&&(de=!0),f=d;break;case"value":d!==p&&(de=!0),r=d;break;case"defaultValue":d!==p&&(de=!0),o=d;break;case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(et(137,t));break;default:d!==p&&Ee(e,t,u,d,i,p)}}Tm(e,r,o,l,c,f,a,s);return;case"select":d=r=o=u=null;for(a in n)if(l=n[a],n.hasOwnProperty(a)&&l!=null)switch(a){case"value":break;case"multiple":d=l;default:i.hasOwnProperty(a)||Ee(e,t,a,null,i,l)}for(s in i)if(a=i[s],l=n[s],i.hasOwnProperty(s)&&(a!=null||l!=null))switch(s){case"value":a!==l&&(de=!0),u=a;break;case"defaultValue":a!==l&&(de=!0),o=a;break;case"multiple":a!==l&&(de=!0),r=a;default:a!==l&&Ee(e,t,s,a,i,l)}t=o,n=r,i=d,u!=null?_o(e,!!n,u,!1):!!i!=!!n&&(t!=null?_o(e,!!n,t,!0):_o(e,!!n,n?[]:"",!1));return;case"textarea":d=u=null;for(o in n)if(s=n[o],n.hasOwnProperty(o)&&s!=null&&!i.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:Ee(e,t,o,null,i,s)}for(r in i)if(s=i[r],a=n[r],i.hasOwnProperty(r)&&(s!=null||a!=null))switch(r){case"value":s!==a&&(de=!0),u=s;break;case"defaultValue":s!==a&&(de=!0),d=s;break;case"children":break;case"dangerouslySetInnerHTML":if(s!=null)throw Error(et(91));break;default:s!==a&&Ee(e,t,r,s,i,a)}zx(e,u,d);return;case"option":for(var v in n)u=n[v],n.hasOwnProperty(v)&&u!=null&&!i.hasOwnProperty(v)&&(v==="selected"?e.selected=!1:Ee(e,t,v,null,i,u));for(l in i)u=i[l],d=n[l],i.hasOwnProperty(l)&&u!==d&&(u!=null||d!=null)&&(l==="selected"?(u!==d&&(de=!0),e.selected=u&&typeof u!="function"&&typeof u!="symbol"):Ee(e,t,l,u,i,d));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var M in n)u=n[M],n.hasOwnProperty(M)&&u!=null&&!i.hasOwnProperty(M)&&Ee(e,t,M,null,i,u);for(c in i)if(u=i[c],d=n[c],i.hasOwnProperty(c)&&u!==d&&(u!=null||d!=null))switch(c){case"children":case"dangerouslySetInnerHTML":if(u!=null)throw Error(et(137,t));break;default:Ee(e,t,c,u,i,d)}return;default:if(C0(t)){for(var g in n)u=n[g],n.hasOwnProperty(g)&&u!==void 0&&!i.hasOwnProperty(g)&&d0(e,t,g,void 0,i,u);for(f in i)u=i[f],d=n[f],!i.hasOwnProperty(f)||u===d||u===void 0&&d===void 0||d0(e,t,f,u,i,d);return}}for(var h in n)u=n[h],n.hasOwnProperty(h)&&u!=null&&!i.hasOwnProperty(h)&&Ee(e,t,h,null,i,u);for(p in i)u=i[p],d=n[p],!i.hasOwnProperty(p)||u===d||u==null&&d==null||Ee(e,t,p,u,i,d)}function qy(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function vw(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),i=0;i<n.length;i++){var s=n[i],a=s.transferSize,r=s.initiatorType,o=s.duration;if(a&&o&&qy(r)){for(r=0,o=s.responseEnd,i+=1;i<n.length;i++){var l=n[i],c=l.startTime;if(c>o)break;var f=l.transferSize,p=l.initiatorType;f&&qy(p)&&(l=l.responseEnd,r+=f*(l<o?1:(o-c)/(l-c)))}if(--i,t+=8*(a+r)/(s.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var p0=null,m0=null;function mc(e){return e.nodeType===9?e:e.ownerDocument}function Yy(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function XM(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function WM(e,t,n,i){return n=mc(n).createElement(e),n[Dn]=i,n[hi]=t,In(n,e,t),En(n),n}function g0(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var um=null;function _w(){var e=window.event;return e&&e.type==="popstate"?e===um?!1:(um=e,!0):(um=null,!1)}var mg=typeof setTimeout=="function"?setTimeout:void 0,yw=typeof clearTimeout=="function"?clearTimeout:void 0,Zy=typeof Promise=="function"?Promise:void 0,Jy=typeof requestAnimationFrame=="function"?requestAnimationFrame:mg,xw=typeof queueMicrotask=="function"?queueMicrotask:typeof Zy<"u"?function(e){return Zy.resolve(null).then(e).catch(Sw)}:mg;function Sw(e){setTimeout(function(){throw e})}function Ga(e){return e==="head"}function Ky(e,t){var n=t,i=0;do{var s=n.nextSibling;if(e.removeChild(n),s&&s.nodeType===8)if(n=s.data,n==="/$"||n==="/&"){if(i===0){e.removeChild(s),Fo(t);return}i--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")i++;else if(n==="html")fm(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,fm(n);for(var a=n.firstChild;a;){var r=a.nextSibling,o=a.nodeName;a[Ec]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&a.rel.toLowerCase()==="stylesheet"||n.removeChild(a),a=r}}else n==="body"&&fm(e.ownerDocument.body);n=s}while(n);Fo(t)}function Qy(e,t){var n=e;e=0;do{var i=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=i}while(n)}function qM(e,t,n){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display==="inline"){if(t=e.getClientRects(),t.length===1)var i=1;else for(var s=i=0;s<t.length;s++){var a=t[s];0<a.width&&0<a.height&&i++}i===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+n.paddingTop,e.marginBottom="-"+n.paddingBottom)}}function YM(e,t){e=e.style,t=t.style;var n=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(n=t.display,e.display=n==null||typeof n=="boolean"?"":n,n=t.margin,n!=null?e.margin=n:(n=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=n==null||typeof n=="boolean"?"":n,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function ZM(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function v0(e){var t=e.getBoundingClientRect(),n=getComputedStyle(e);return ZM(t,n,e)}function Mw(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return ZM(t,n,e)}function bw(e){return e.documentElement.clientHeight}function Ew(e){this.addEventListener("load",e),this.addEventListener("error",e)}function Tw(e,t,n,i,s,a,r,o,l){var c=t.nodeType===9?t:t.ownerDocument;try{var f=c.startViewTransition({update:function(){var u=c.defaultView,d=u.navigation&&u.navigation.transition,v=c.fonts.status;i();var M=[];if(v==="loaded"&&(bw(c),c.fonts.status==="loading"&&M.push(c.fonts.ready)),v=M.length,e!==null)for(var g=e.suspenseyImages,h=0,m=0;m<g.length;m++){var x=g[m];if(!x.complete){var y=x.getBoundingClientRect();if(0<y.bottom&&0<y.right&&y.top<u.innerHeight&&y.left<u.innerWidth){if(h+=rb(x),h>vh){M.length=v;break}x=new Promise(Ew.bind(x)),M.push(x)}}}if(0<M.length)return u=Promise.race([Promise.all(M),new Promise(function(T){return setTimeout(T,500)})]).then(s,s),(d?Promise.allSettled([d.finished,u]):u).then(a,a);if(s(),d)return d.finished.then(a,a);a()},types:n});c.__reactViewTransition=f;var p=[];return f.ready.then(function(){for(var u=c.documentElement.getAnimations({subtree:!0}),d=0;d<u.length;d++){var v=u[d],M=v.effect,g=M.pseudoElement;if(g!=null&&g.startsWith("::view-transition")){p.push(v),v=M.getKeyframes();for(var h=g=void 0,m=!0,x=0;x<v.length;x++){var y=v[x],T=y.width;if(g===void 0)g=T;else if(g!==T){m=!1;break}if(T=y.height,h===void 0)h=T;else if(h!==T){m=!1;break}delete y.width,delete y.height,y.transform==="none"&&delete y.transform}m&&g!==void 0&&h!==void 0&&(M.setKeyframes(v),m=getComputedStyle(M.target,M.pseudoElement),m.width!==g||m.height!==h)&&(m=v[0],m.width=g,m.height=h,m=v[v.length-1],m.width=g,m.height=h,M.setKeyframes(v))}}r()},function(u){c.__reactViewTransition===f&&(c.__reactViewTransition=null);try{typeof u=="object"&&u!==null&&u.name==="InvalidStateError"&&(u.message==="View transition was skipped because document visibility state is hidden."||u.message==="Skipping view transition because document visibility state has become hidden."||u.message==="Skipping view transition because viewport size changed."||u.message==="Transition was aborted because of invalid state")&&(u=null),u!==null&&l(u)}finally{i(),s(),r()}}),f.finished.finally(function(){for(var u=0;u<p.length;u++)p[u].cancel();c.__reactViewTransition===f&&(c.__reactViewTransition=null),o()}),f}catch{return i(),s(),r(),null}}function dr(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}dr.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:Ne({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)};dr.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),i=[],s=0;s<n.length;s++){var a=n[s].effect;a!==null&&a.target===e&&a.pseudoElement===t&&i.push(n[s])}return i};dr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function JM(e){return{name:e,group:new dr("group",e),imagePair:new dr("image-pair",e),old:new dr("old",e),new:new dr("new",e)}}function wi(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}wi.prototype.addEventListener=function(e,t,n){var i=null,s=null;if(!(n!=null&&typeof n!="boolean"&&(i=n.signal||null,i!==null&&i.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(KM(a,e,t,n)===-1){var r=this,o=t;n!=null&&typeof n!="boolean"&&n.once===!0&&(o=function(l){r.removeEventListener(e,t,n),typeof t=="function"?t.call(this,l):t.handleEvent(l)}),i!==null&&(s=r.removeEventListener.bind(r,e,t,n),i.addEventListener("abort",s,{once:!0}),s=i.removeEventListener.bind(i,"abort",s)),i=Io(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:o,cleanup:s}),ui(this._fragmentFiber.child,!1,Aw,e,o,i)}this._eventListeners=a}};function Aw(e,t,n,i){return vn(e).addEventListener(t,n,i),!1}wi.prototype.removeEventListener=function(e,t,n){var i=this._eventListeners;if(i!==null&&(t=KM(i,e,t,n),t!==-1)){var s=i[t];n=s.attachedListener;var a=s.cleanup;s=Io(s.optionsOrUseCapture),ui(this._fragmentFiber.child,!1,ww,e,n,s),i.splice(t,1),a!==null&&a()}};function ww(e,t,n,i){return vn(e).removeEventListener(t,n,i),!1}function Io(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function jy(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function KM(e,t,n,i){if(e.length===0)return-1;i=jy(i);for(var s=0;s<e.length;s++){var a=e[s];if(a.type===t&&a.listener===n&&jy(a.optionsOrUseCapture)===i)return s}return-1}wi.prototype.dispatchEvent=function(e){var t=wr(this._fragmentFiber);if(t===null)return!0;t=vn(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var i=t.nodeType===9?t.createComment(""):document.createTextNode("");if(n)for(var s=0;s<n.length;s++){var a=n[s];i.addEventListener(a.type,a.attachedListener,Io(a.optionsOrUseCapture))}if(t.appendChild(i),e=i.dispatchEvent(e),n)for(s=0;s<n.length;s++)a=n[s],i.removeEventListener(a.type,a.attachedListener,Io(a.optionsOrUseCapture));return t.removeChild(i),e}return t.dispatchEvent(e)};wi.prototype.focus=function(e){ui(this._fragmentFiber.child,!0,QM,e,void 0,void 0)};function QM(e,t){return e.tag===6?!1:(e=vn(e),Fw(e,t))}wi.prototype.focusLast=function(e){var t=[];ui(this._fragmentFiber.child,!0,gg,t,void 0,void 0);for(var n=t.length-1;0<=n&&!QM(t[n],e);n--);};function gg(e,t){return t.push(e),!1}wi.prototype.blur=function(){var e=wr(this._fragmentFiber);e!==null&&(e=vn(e),e=mc(e).activeElement,e!==null&&ui(this._fragmentFiber.child,!1,Rw,e,void 0,void 0))};function Rw(e,t){return e.tag===6?!1:(e=vn(e),e===t||e.contains(t)?(t.blur(),!0):!1)}wi.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),ui(this._fragmentFiber.child,!1,Cw,e,void 0,void 0)};function Cw(e,t){return e.tag===6||(e=vn(e),t.observe(e)),!1}wi.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),ui(this._fragmentFiber.child,!1,Nw,e,void 0,void 0);for(var n=t=0;n<$i.length;n++){var i=$i[n];i.fragmentInstance===this&&i.observer===e?e.unobserve(i.instance):$i[t++]=i}$i.length=t}};function Nw(e,t){return e.tag===6||(e=vn(e),t.unobserve(e)),!1}var $i=[],hm=!1;function Dw(e,t,n){$i.push({fragmentInstance:e,observer:t,instance:n}),hm||(hm=!0,Hw(function(){hm=!1;var i=$i;$i=[];for(var s=0;s<i.length;s++){var a=i[s];a.observer.unobserve(a.instance)}}))}wi.prototype.getClientRects=function(){var e=[];return ui(this._fragmentFiber.child,!1,Lw,e,void 0,void 0),e};function Lw(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=vn(e),t.push.apply(t,e.getClientRects());return!1}wi.prototype.getRootNode=function(e){var t=wr(this._fragmentFiber);return t===null?this:vn(t).getRootNode(e)};wi.prototype.compareDocumentPosition=function(e){var t=wr(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];ui(this._fragmentFiber.child,!1,gg,n,void 0,void 0);var i=vn(t);if(n.length===0){if(n=i,D_(this._fragmentFiber)){t:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break t}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var s=i=n.compareDocumentPosition(e);return n===e?s=Node.DOCUMENT_POSITION_CONTAINS:i&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=yx(t)[1],n===null?s=Node.DOCUMENT_POSITION_PRECEDING:(e=vn(n).compareDocumentPosition(e),s=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),s|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=vn(n[0]),s=vn(n[n.length-1]);var a=D_(this._fragmentFiber)?t.parentElement:i;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;i=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(s)&Node.DOCUMENT_POSITION_CONTAINED_BY;var r=t.compareDocumentPosition(e),o=s.compareDocumentPosition(e),l=r&Node.DOCUMENT_POSITION_CONTAINED_BY||o&Node.DOCUMENT_POSITION_CONTAINED_BY;return o=i&&a&&r&Node.DOCUMENT_POSITION_FOLLOWING&&o&Node.DOCUMENT_POSITION_PRECEDING,t=i&&t===e||a&&s===e||l||o?Node.DOCUMENT_POSITION_CONTAINED_BY:!i&&t===e||!a&&s===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:r,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Uw(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Uw(e,t,n,i,s){var a=fr(s);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)t:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break t}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=s.ownerDocument,s===a||s===a.documentElement||s===a.body;t:{for(a=t,t=wr(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break t}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&(t=pm(n,a,L_),t===null?t=!1:(ui(t,!0,cT,a,n),a=so,so=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===i)&&(t=pm(i,a,L_),t===null?t=!1:(ui(t,!0,uT,a,i),a=so,dm=so=null,t=a!==null)),t):!1}function $y(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}wi.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(et(566));var t=[];ui(this._fragmentFiber.child,!1,gg,t,void 0,void 0);var n=e!==!1;if(t.length===0){var i=yx(this._fragmentFiber);if(i=n?i[1]||i[0]||wr(this._fragmentFiber):i[0]||i[1],i===null)return;if(i.tag===6){e=vn(i),$y(e,n);return}if(i=vn(i),i.nodeType!==9){if(i.nodeType===11){n="host"in i?i.host:null,n!==null&&n.scrollIntoView(e);return}i.scrollIntoView(e)}}for(i=n?t.length-1:0;i!==(n?-1:t.length);){var s=t[i];s.tag===6?(s=vn(s),$y(s,n)):vn(s).scrollIntoView(e),i+=n?-1:1}};function Ow(e,t){return e=vn(e),jM(e,t),!1}function jM(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function $M(e,t){var n=t._eventListeners;if(n!==null)for(var i=0;i<n.length;i++){var s=n[i];e.addEventListener(s.type,s.attachedListener,Io(s.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(a){for(var r=0,o=0;o<$i.length;o++){var l=$i[o];(l.fragmentInstance!==t||l.observer!==a||l.instance!==e)&&($i[r++]=l)}$i.length=r,a.observe(e)}),jM(e,t))}function Iw(e,t){var n=t._eventListeners;if(n!==null)for(var i=0;i<n.length;i++){var s=n[i];e.removeEventListener(s.type,s.attachedListener,Io(s.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(a){typeof a.rootMargin=="string"?Dw(t,a,e):a.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function _0(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":_0(n),Kh(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function Pw(e,t,n,i){for(;e.nodeType===1;){var s=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!i&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(i){if(!e[Ec])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(a=e.getAttribute("rel"),a==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(a!==s.rel||e.getAttribute("href")!==(s.href==null||s.href===""?null:s.href)||e.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin)||e.getAttribute("title")!==(s.title==null?null:s.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(a=e.getAttribute("src"),(a!==(s.src==null?null:s.src)||e.getAttribute("type")!==(s.type==null?null:s.type)||e.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin))&&a&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var a=s.name==null?null:""+s.name;if(s.type==="hidden"&&e.getAttribute("name")===a)return e}else return e;if(e=Gi(e.nextSibling),e===null)break}return null}function Bw(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Gi(e.nextSibling),e===null))return null;return e}function tb(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Gi(e.nextSibling),e===null))return null;return e}function y0(e){return e.data==="$?"||e.data==="$~"}function vg(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function zw(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var i=function(){t(),n.removeEventListener("DOMContentLoaded",i)};n.addEventListener("DOMContentLoaded",i),e._reactRetry=i}}function Gi(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var x0=null;function tx(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return Gi(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function ex(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function Fw(e,t){function n(){i=!0}if(e.ownerDocument.activeElement===e)return!0;var i=!1;try{e.ownerDocument.addEventListener("focus",n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",n,!0)}return i}function Hw(e){Jy(function(){Jy(function(t){return e(t)})})}function eb(e,t,n){switch(t=mc(n),e){case"html":if(e=t.documentElement,!e)throw Error(et(452));return e;case"head":if(e=t.head,!e)throw Error(et(453));return e;case"body":if(e=t.body,!e)throw Error(et(454));return e;default:throw Error(et(451))}}function nb(e,t,n){for(var i in n){var s=n[i];n.hasOwnProperty(i)&&s!=null&&Ee(e,t,i,null,mw,s)}n.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===ms&&(e.onclick=null),Kh(e)}function fm(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Kh(e)}var Vi=new Map,nx=new Set;function gc(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var qs=ve.d;ve.d={f:Gw,r:Vw,D:kw,C:Xw,L:Ww,m:qw,X:Zw,S:Yw,M:Jw};function Gw(){var e=qs.f(),t=hf();return e||t}function Vw(e){var t=Go(e);t!==null&&t.tag===5&&t.type==="form"?HS(t):qs.r(e)}var Wo=typeof document>"u"?null:document;function ib(e,t,n){var i=Wo;if(i&&typeof t=="string"&&t){var s=zi(t);s='link[rel="'+e+'"][href="'+s+'"]',typeof n=="string"&&(s+='[crossorigin="'+n+'"]'),nx.has(s)||(nx.add(s),e={rel:e,crossOrigin:n,href:t},i.querySelector(s)===null&&(t=i.createElement("link"),In(t,"link",e),En(t),i.head.appendChild(t)))}}function kw(e){qs.D(e),ib("dns-prefetch",e,null)}function Xw(e,t){qs.C(e,t),ib("preconnect",e,t)}function Ww(e,t,n){qs.L(e,t,n);var i=Wo;if(i&&e&&t){var s='link[rel="preload"][as="'+zi(t)+'"]';t==="image"&&n&&n.imageSrcSet?(s+='[imagesrcset="'+zi(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(s+='[imagesizes="'+zi(n.imageSizes)+'"]')):s+='[href="'+zi(e)+'"]';var a=s;switch(t){case"style":a=Po(e);break;case"script":a=qo(e)}if(!(Vi.has(a)||(e=Ne({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),Vi.set(a,e),i.querySelector(s)!==null||t==="style"&&i.querySelector(Nc(a))||t==="script"&&i.querySelector(Dc(a))))){var r=i.createElement("link");In(r,"link",e),t==="style"&&(r[Eh]=!0,r.onload=r.onerror=function(){Lx(r)}),En(r),i.head.appendChild(r)}}}function qw(e,t){qs.m(e,t);var n=Wo;if(n&&e){var i=t&&typeof t.as=="string"?t.as:"script",s='link[rel="modulepreload"][as="'+zi(i)+'"][href="'+zi(e)+'"]',a=s;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":a=qo(e)}if(!Vi.has(a)&&(e=Ne({rel:"modulepreload",href:e},t),Vi.set(a,e),n.querySelector(s)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Dc(a)))return}i=n.createElement("link"),In(i,"link",e),En(i),n.head.appendChild(i)}}}function Yw(e,t,n){qs.S(e,t,n);var i=Wo;if(i&&e){var s=vo(i).hoistableStyles,a=Po(e);t=t||"default";var r=s.get(a);if(!r){var o={loading:0,preload:null};if(r=i.querySelector(Nc(a)))o.loading=5;else{e=Ne({rel:"stylesheet",href:e,"data-precedence":t},n),(n=Vi.get(a))&&_g(e,n);var l=r=i.createElement("link");En(l),In(l,"link",e),l._p=new Promise(function(c,f){l.onload=c,l.onerror=f}),l.addEventListener("load",function(){o.loading|=1}),l.addEventListener("error",function(){o.loading|=2}),o.loading|=4,mh(r,t,i)}r={type:"stylesheet",instance:r,count:1,state:o},s.set(a,r)}}}function Zw(e,t){qs.X(e,t);var n=Wo;if(n&&e){var i=vo(n).hoistableScripts,s=qo(e),a=i.get(s);a||(a=n.querySelector(Dc(s)),a||(e=Ne({src:e,async:!0},t),(t=Vi.get(s))&&yg(e,t),a=n.createElement("script"),En(a),In(a,"link",e),n.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},i.set(s,a))}}function Jw(e,t){qs.M(e,t);var n=Wo;if(n&&e){var i=vo(n).hoistableScripts,s=qo(e),a=i.get(s);a||(a=n.querySelector(Dc(s)),a||(e=Ne({src:e,async:!0,type:"module"},t),(t=Vi.get(s))&&yg(e,t),a=n.createElement("script"),En(a),In(a,"link",e),n.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},i.set(s,a))}}function ix(e,t,n,i){var s=(s=Ta.current)?gc(s):null;if(!s)throw Error(et(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=Po(n.href),t=vo(s).hoistableStyles,i=t.get(n),i||(i={type:"style",instance:null,count:0,state:null},t.set(n,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=Po(n.href);var a=vo(s).hoistableStyles,r=a.get(e);if(r||(s=s.ownerDocument||s,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},a.set(e,r),(a=s.querySelector(Nc(e)))?a._p||(r.instance=a,r.state.loading=5):(a=Vi.get(e),a||(a={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},Vi.set(e,a)),Kw(s,e,a,r.state))),t&&i===null)throw Error(et(528,""));return r}if(t&&i!==null)throw Error(et(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(n=qo(n),t=vo(s).hoistableScripts,i=t.get(n),i||(i={type:"script",instance:null,count:0,state:null},t.set(n,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error(et(444,e))}}function Po(e){return'href="'+zi(e)+'"'}function Nc(e){return'link[rel="stylesheet"]['+e+"]"}function sb(e){return Ne({},e,{"data-precedence":e.precedence,precedence:null})}function Kw(e,t,n,i){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[Eh]!==!0){i.loading=1;return}}else t=e.createElement("link"),t[Eh]=!0,t.onload=t.onerror=Lx.bind(null,t),In(t,"link",n),En(t),e.head.appendChild(t);i.preload=t,t.addEventListener("load",function(){return i.loading|=1}),t.addEventListener("error",function(){return i.loading|=2})}function qo(e){return'[src="'+zi(e)+'"]'}function Dc(e){return"script[async]"+e}function sx(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var i=e.querySelector('style[data-href~="'+zi(n.href)+'"]');if(i)return t.instance=i,En(i),i;var s=Ne({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return i=(e.ownerDocument||e).createElement("style"),En(i),In(i,"style",s),mh(i,n.precedence,e),t.instance=i;case"stylesheet":s=Po(n.href);var a=e.querySelector(Nc(s));if(a)return t.state.loading|=4,t.instance=a,En(a),a;i=sb(n),(s=Vi.get(s))&&_g(i,s),a=(e.ownerDocument||e).createElement("link"),En(a);var r=a;return r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),In(a,"link",i),t.state.loading|=4,mh(a,n.precedence,e),t.instance=a;case"script":return a=qo(n.src),(s=e.querySelector(Dc(a)))?(t.instance=s,En(s),s):(i=n,(s=Vi.get(a))&&(i=Ne({},n),yg(i,s)),e=e.ownerDocument||e,s=e.createElement("script"),En(s),In(s,"link",i),e.head.appendChild(s),t.instance=s);case"void":return null;default:throw Error(et(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(i=t.instance,t.state.loading|=4,mh(i,n.precedence,e));return t.instance}function mh(e,t,n){for(var i=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),s=i.length?i[i.length-1]:null,a=s,r=0;r<i.length;r++){var o=i[r];if(o.dataset.precedence===t)a=o;else if(a!==s)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function _g(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function yg(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var gh=null;function ax(e,t,n){if(gh===null){var i=new Map,s=gh=new Map;s.set(n,i)}else s=gh,i=s.get(n),i||(i=new Map,s.set(n,i));if(i.has(e))return i;for(i.set(e,null),n=n.getElementsByTagName(e),s=0;s<n.length;s++){var a=n[s];if(!(a[Ec]||a[Dn]||e==="link"&&a.getAttribute("rel")==="stylesheet")&&a.namespaceURI!=="http://www.w3.org/2000/svg"){var r=a.getAttribute(t)||"";r=e+r;var o=i.get(r);o?o.push(a):i.set(r,[a])}}return i}function S0(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function Qw(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;return t.rel==="stylesheet"?(e=t.disabled,typeof t.precedence=="string"&&e==null):!0;case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function rx(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function ab(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function rb(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function ox(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=rb(t),e.suspenseyImages.push(t)),e=tR.bind(e),t.decode().then(e,e))}function jw(e,t,n,i){if(n.type==="stylesheet"&&(typeof i.media!="string"||matchMedia(i.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var s=Po(i.href),a=t.querySelector(Nc(s));if(a){t=a._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=vc.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,En(a);return}a=t.ownerDocument||t,i=sb(i),(s=Vi.get(s))&&_g(i,s),a=a.createElement("link"),En(a);var r=a;r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),In(a,"link",i),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=vc.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var vh=0;function $w(e,t){return e.stylesheets&&e.count===0&&_h(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var i=setTimeout(function(){if(e.stylesheets&&_h(e,e.stylesheets),e.unsuspend){var a=e.unsuspend;e.unsuspend=null,a()}},6e4+t);0<e.imgBytes&&vh===0&&(vh=62500*vw());var s=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&_h(e,e.stylesheets),e.unsuspend)){var a=e.unsuspend;e.unsuspend=null,a()}},(e.imgBytes>vh?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(i),clearTimeout(s)}}:null}function ob(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)_h(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function vc(){this.count--,ob(this)}function tR(){this.imgCount--,ob(this)}var Yh=null;function _h(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Yh=new Map,t.forEach(eR,e),Yh=null,vc.call(e))}function eR(e,t){if(!(t.state.loading&4)){var n=Yh.get(e);if(n)var i=n.get(null);else{n=new Map,Yh.set(e,n);for(var s=e.querySelectorAll("link[data-precedence],style[data-precedence]"),a=0;a<s.length;a++){var r=s[a];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(n.set(r.dataset.precedence,r),i=r)}i&&n.set(null,i)}s=t.instance,r=s.getAttribute("data-precedence"),a=n.get(r)||i,a===i&&n.set(null,s),n.set(r,s),this.count++,i=vc.bind(this),s.addEventListener("load",i),s.addEventListener("error",i),a?a.parentNode.insertBefore(s,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(s,e.firstChild)),t.state.loading|=4}}var Bo={$$typeof:ps,Provider:null,Consumer:null,_currentValue:pr,_currentValue2:pr,_threadCount:0};function nR(e,t,n,i,s,a,r,o,l){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Hp(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Hp(0),this.hiddenUpdates=Hp(null),this.identifierPrefix=i,this.onUncaughtError=s,this.onCaughtError=a,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=l,this.transitionTypes=null,this.incompleteTransitions=new Map}function lb(e,t,n,i,s,a,r,o,l,c,f,p){return e=new nR(e,t,n,r,l,c,f,p,o),t=1,a===!0&&(t|=24),a=li(3,null,null,t),e.current=a,a.stateNode=e,t=F0(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:i,isDehydrated:n,cache:t},V0(a),e}function cb(e){return e?(e=fo,e):fo}function ub(e,t,n,i,s,a){s=cb(s),i.context===null?i.context=s:i.pendingContext=s,i=wa(t),i.payload={element:n},a=a===void 0?null:a,a!==null&&(i.callback=a),n=Ra(e,i,t),n!==null&&(ci(n,e,t),Jl(n,e,t))}function lx(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function xg(e,t){lx(e,t),(e=e.alternate)&&lx(e,t)}function hb(e){if(e.tag===13||e.tag===31){var t=Nr(e,67108864);t!==null&&ci(t,e,67108864),xg(e,67108864)}}function cx(e){if(e.tag===13||e.tag===31){var t=Ti();t=w0(t);var n=Nr(e,t);n!==null&&ci(n,e,t),xg(e,t)}}var zo=!0;function iR(e,t,n,i){var s=Gt.T;Gt.T=null;var a=ve.p;try{ve.p=2,Sg(e,t,n,i)}finally{ve.p=a,Gt.T=s}}function sR(e,t,n,i){var s=Gt.T;Gt.T=null;var a=ve.p;try{ve.p=8,Sg(e,t,n,i)}finally{ve.p=a,Gt.T=s}}function Sg(e,t,n,i){if(zo){var s=M0(i);if(s===null)cm(e,t,i,Zh,n),ux(e,i);else if(rR(s,e,t,n,i))i.stopPropagation();else if(ux(e,i),t&4&&-1<aR.indexOf(e)){for(;s!==null;){var a=Go(s);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var r=cr(a.pendingLanes);if(r!==0){var o=a;for(o.pendingLanes|=2,o.entangledLanes|=2;r;){var l=1<<31-Ei(r);o.entanglements[1]|=l,r&=~l}Ms(a),(ge&6)===0&&(Vh=Mi()+500,Cc(0,!1))}}break;case 31:case 13:o=Nr(a,2),o!==null&&ci(o,a,2),hf(),xg(a,2)}if(a=M0(i),a===null&&cm(e,t,i,Zh,n),a===s)break;s=a}s!==null&&i.stopPropagation()}else cm(e,t,i,null,n)}}function M0(e){return e=N0(e),Mg(e)}var Zh=null;function Mg(e){if(Zh=null,e=fr(e),e!==null){var t=xc(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=gx(t),e!==null)return e;e=null}else if(n===31){if(e=vx(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Zh=e,null}function fb(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(yT()){case bx:return 2;case Ex:return 8;case bh:case xT:return 32;case Tx:return 268435456;default:return 32}default:return 32}}var b0=!1,La=null,Ua=null,Oa=null,_c=new Map,yc=new Map,_a=[],aR="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function ux(e,t){switch(e){case"focusin":case"focusout":La=null;break;case"dragenter":case"dragleave":Ua=null;break;case"mouseover":case"mouseout":Oa=null;break;case"pointerover":case"pointerout":_c.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":yc.delete(t.pointerId)}}function zl(e,t,n,i,s,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:i,nativeEvent:a,targetContainers:[s]},t!==null&&(t=Go(t),t!==null&&hb(t)),e):(e.eventSystemFlags|=i,t=e.targetContainers,s!==null&&t.indexOf(s)===-1&&t.push(s),e)}function rR(e,t,n,i,s){switch(t){case"focusin":return La=zl(La,e,t,n,i,s),!0;case"dragenter":return Ua=zl(Ua,e,t,n,i,s),!0;case"mouseover":return Oa=zl(Oa,e,t,n,i,s),!0;case"pointerover":var a=s.pointerId;return _c.set(a,zl(_c.get(a)||null,e,t,n,i,s)),!0;case"gotpointercapture":return a=s.pointerId,yc.set(a,zl(yc.get(a)||null,e,t,n,i,s)),!0}return!1}function db(e){var t=fr(e.target);if(t!==null){var n=xc(t);if(n!==null){if(t=n.tag,t===13){if(t=gx(n),t!==null){e.blockedOn=t,P_(e.priority,function(){cx(n)});return}}else if(t===31){if(t=vx(n),t!==null){e.blockedOn=t,P_(e.priority,function(){cx(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function yh(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=M0(e.nativeEvent);if(n===null){n=e.nativeEvent;var i=new n.constructor(n.type,n);Am=i,n.target.dispatchEvent(i),Am=null}else return t=Go(n),t!==null&&hb(t),e.blockedOn=n,!1;t.shift()}return!0}function hx(e,t,n){yh(e)&&n.delete(t)}function oR(){b0=!1,La!==null&&yh(La)&&(La=null),Ua!==null&&yh(Ua)&&(Ua=null),Oa!==null&&yh(Oa)&&(Oa=null),_c.forEach(hx),yc.forEach(hx)}function $u(e,t){e.blockedOn===t&&(e.blockedOn=null,b0||(b0=!0,_n.unstable_scheduleCallback(_n.unstable_NormalPriority,oR)))}var th=null;function fx(e){th!==e&&(th=e,_n.unstable_scheduleCallback(_n.unstable_NormalPriority,function(){th===e&&(th=null);for(var t=0;t<e.length;t+=3){var n=e[t],i=e[t+1],s=e[t+2];if(typeof i!="function"){if(Mg(i||n)===null)continue;break}var a=Go(n);a!==null&&(e.splice(t,3),t-=3,Vm(a,{pending:!0,data:s,method:n.method,action:i},i,s))}}))}function Fo(e){function t(l){return $u(l,e)}La!==null&&$u(La,e),Ua!==null&&$u(Ua,e),Oa!==null&&$u(Oa,e),_c.forEach(t),yc.forEach(t);for(var n=0;n<_a.length;n++){var i=_a[n];i.blockedOn===e&&(i.blockedOn=null)}for(;0<_a.length&&(n=_a[0],n.blockedOn===null);)db(n),n.blockedOn===null&&_a.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(i=0;i<n.length;i+=3){var s=n[i],a=n[i+1],r=s[hi]||null;if(typeof a=="function")r||fx(n);else if(r){var o=null;if(a&&a.hasAttribute("formAction")){if(s=a,r=a[hi]||null)o=r.formAction;else if(Mg(s)!==null)continue}else o=r.action;typeof o=="function"?n[i+1]=o:(n.splice(i,3),i-=3),fx(n)}}}function pb(){function e(a){a.canIntercept&&a.info==="react-transition"&&a.intercept({handler:function(){return new Promise(function(r){return s=r})},focusReset:"manual",scroll:"manual"})}function t(){s!==null&&(s(),s=null),i||setTimeout(n,20)}function n(){if(!i&&!navigation.transition){var a=navigation.currentEntry;a&&a.url!=null&&navigation.navigate(a.url,{state:a.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var i=!1,s=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){i=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),s!==null&&(s(),s=null)}}}function bg(e){this._internalRoot=e}pf.prototype.render=bg.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(et(409));var n=t.current,i=Ti();ub(n,i,e,t,null,null)};pf.prototype.unmount=bg.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;ub(e.current,2,null,e,null,null),hf(),t[Ho]=null}};function pf(e){this._internalRoot=e}pf.prototype.unstable_scheduleHydration=function(e){if(e){var t=Dx();e={blockedOn:null,target:e,priority:t};for(var n=0;n<_a.length&&t!==0&&t<_a[n].priority;n++);_a.splice(n,0,e),n===0&&db(e)}};var dx=px.version;if(dx!=="19.3.1")throw Error(et(527,dx,"19.3.1"));ve.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(et(188)):(e=Object.keys(e).join(","),Error(et(268,e)));return e=lT(t),e=e!==null?_x(e):null,e=e===null?null:e.stateNode,e};var lR={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Gt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Fl=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Fl.isDisabled&&Fl.supportsFiber))try{Sc=Fl.inject(lR),bi=Fl}catch{}var Fl;mf.createRoot=function(e,t){if(!mx(e))throw Error(et(299));var n=!1,i="",s=ZS,a=JS,r=KS;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(i=t.identifierPrefix),t.onUncaughtError!==void 0&&(s=t.onUncaughtError),t.onCaughtError!==void 0&&(a=t.onCaughtError),t.onRecoverableError!==void 0&&(r=t.onRecoverableError)),t=lb(e,1,!1,null,null,n,i,null,s,a,r,pb),e[Ho]=t.current,pg(e),new bg(t)};mf.hydrateRoot=function(e,t,n){if(!mx(e))throw Error(et(299));var i=!1,s="",a=ZS,r=JS,o=KS,l=null;return n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(a=n.onUncaughtError),n.onCaughtError!==void 0&&(r=n.onCaughtError),n.onRecoverableError!==void 0&&(o=n.onRecoverableError),n.formState!==void 0&&(l=n.formState)),t=lb(e,1,!0,t,n??null,i,s,l,a,r,o,pb),t.context=cb(null),n=t.current,i=Ti(),i=w0(i),s=wa(i),s.callback=null,Ra(n,s,i),n=i,t.current.lanes=n,bc(t,n),Ms(t),e[Ho]=t.current,pg(e),new pf(t)};mf.version="19.3.1"});var _b=ua((uL,vb)=>{"use strict";function gb(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(gb)}catch(e){console.error(e)}}gb(),vb.exports=mb()});var Wr=xp(Cl()),LE=xp(_b());var rn=xp(Cl());var Kb=0,ev=1,Qb=2;var du=1,jb=2,bl=3,er=0,ii=1,si=2,Fr=0,El=1,nr=2,nv=3,iv=4,$b=5;var Hr=100,t1=101,e1=102,n1=103,i1=104,s1=200,a1=201,r1=202,o1=203,sv=204,av=205,l1=206,c1=207,u1=208,h1=209,f1=210,d1=211,p1=212,m1=213,g1=214,Wf=0,qf=1,Yf=2,dl=3,Zf=4,Jf=5,Kf=6,Qf=7,rv=0,v1=1,_1=2,As=0,ov=1,lv=2,cv=3,uv=4,hv=5,fv=6,dv=7;var pv=300,Gr=301,Tl=302,bd=303,Ed=304,Ya=1e3,Xi=1001,jf=1002,wn=1003,y1=1004;var pu=1005;var Rn=1006,Td=1007;var aa=1008;var pi=1009,mv=1010,gv=1011,Al=1012,Ad=1013,rs=1014,Yi=1015,mi=1016,wd=1017,Rd=1018,Vr=1020,vv=35902,_v=35899,yv=1021,xv=1022,os=1023,ta=1026,ra=1027,Cd=1028,Nd=1029,ir=1030,Dd=1031;var Ld=1033,mu=33776,gu=33777,vu=33778,_u=33779,Ud=35840,Od=35841,Id=35842,Pd=35843,Bd=36196,zd=37492,Fd=37496,Hd=37488,Gd=37489,yu=37490,Vd=37491,kd=37808,Xd=37809,Wd=37810,qd=37811,Yd=37812,Zd=37813,Jd=37814,Kd=37815,Qd=37816,jd=37817,$d=37818,tp=37819,ep=37820,np=37821,ip=36492,sp=36494,ap=36495,rp=36283,op=36284,xu=36285,lp=36286;var Vc=2300,$f=2301,Vf=2302,Yg=2303,Zg=2400,Jg=2401,Kg=2402;var x1=3200;var Sv=0,S1=1,oa="",ei="srgb",kc="srgb-linear",Xc="linear",Me="srgb";var kf=7680;var M1=519,b1=512,E1=513,T1=514,Mv=515,A1=516,w1=517,bv=518,Ev=519,Tv=35044,Su=35048;var Av="300 es",Wi=2e3,pl=2001;function cR(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function uR(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function ml(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function R1(){let e=ml("canvas");return e.style.display="block",e}var yb={},gl=null;function Wc(...e){let t="THREE."+e.shift();gl?gl("log",t,...e):console.log(t,...e)}function C1(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let n=e[1];n&&n.isStackTrace?e[0]+=" "+n.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Ht(...e){e=C1(e);let t="THREE."+e.shift();if(gl)gl("warn",t,...e);else{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function Vt(...e){e=C1(e);let t="THREE."+e.shift();if(gl)gl("error",t,...e);else{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Gc(...e){let t=e.join(" ");t in yb||(yb[t]=!0,Ht(...e))}function N1(e,t,n){return new Promise(function(i,s){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:i()}}setTimeout(a,n)})}var D1={[Wf]:Wf,[Yf]:Kf,[Zf]:Zf,[dl]:Jf,[qf]:qf,[Kf]:Yf,[Qf]:Qf,[Jf]:dl},Es=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let a=s.indexOf(n);a!==-1&&s.splice(a,1)}}dispatchEvent(t){let n=this._listeners;if(n===void 0)return;let i=n[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,t);t.target=null}}},kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Eg=Math.PI/180,td=180/Math.PI;function kr(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(kn[e&255]+kn[e>>8&255]+kn[e>>16&255]+kn[e>>24&255]+"-"+kn[t&255]+kn[t>>8&255]+"-"+kn[t>>16&15|64]+kn[t>>24&255]+"-"+kn[n&63|128]+kn[n>>8&255]+"-"+kn[n>>16&255]+kn[n>>24&255]+kn[i&255]+kn[i>>8&255]+kn[i>>16&255]+kn[i>>24&255]).toLowerCase()}function re(e,t,n){return Math.max(t,Math.min(n,e))}function hR(e,t){return(e%t+t)%t}function Tg(e,t,n){return(1-n)*e+n*t}function L1(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function cp(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function U1(e,t){if(t.constructor===Float32Array)return e;let n=cp(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function O1(e,t){if(t.constructor===Float32Array)return e;let n=cp(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}var Dv=class Dv{constructor(t=0,n=0){this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=re(this.x,t.x,n.x),this.y=re(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=re(this.x,t,n),this.y=re(this.y,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),s=Math.sin(n),a=this.x-t.x,r=this.y-t.y;return this.x=a*i-r*s+t.x,this.y=a*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Dv.prototype.isVector2=!0;var Xt=Dv,fi=class{constructor(t=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=s}static slerpFlat(t,n,i,s,a,r,o){let l=i[s+0],c=i[s+1],f=i[s+2],p=i[s+3],u=a[r+0],d=a[r+1],v=a[r+2],M=a[r+3];if(p!==M||l!==u||c!==d||f!==v){let g=l*u+c*d+f*v+p*M;g<0&&(u=-u,d=-d,v=-v,M=-M,g=-g);let h=1-o;if(g<.9995){let m=Math.acos(g),x=Math.sin(m);h=Math.sin(h*m)/x,o=Math.sin(o*m)/x,l=l*h+u*o,c=c*h+d*o,f=f*h+v*o,p=p*h+M*o}else{l=l*h+u*o,c=c*h+d*o,f=f*h+v*o,p=p*h+M*o;let m=1/Math.sqrt(l*l+c*c+f*f+p*p);l*=m,c*=m,f*=m,p*=m}}t[n]=l,t[n+1]=c,t[n+2]=f,t[n+3]=p}static multiplyQuaternionsFlat(t,n,i,s,a,r){let o=i[s],l=i[s+1],c=i[s+2],f=i[s+3],p=a[r],u=a[r+1],d=a[r+2],v=a[r+3];return t[n]=o*v+f*p+l*d-c*u,t[n+1]=l*v+f*u+c*p-o*d,t[n+2]=c*v+f*d+o*u-l*p,t[n+3]=f*v-o*p-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,s){return this._x=t,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,s=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(i/2),f=o(s/2),p=o(a/2),u=l(i/2),d=l(s/2),v=l(a/2);switch(r){case"XYZ":this._x=u*f*p+c*d*v,this._y=c*d*p-u*f*v,this._z=c*f*v+u*d*p,this._w=c*f*p-u*d*v;break;case"YXZ":this._x=u*f*p+c*d*v,this._y=c*d*p-u*f*v,this._z=c*f*v-u*d*p,this._w=c*f*p+u*d*v;break;case"ZXY":this._x=u*f*p-c*d*v,this._y=c*d*p+u*f*v,this._z=c*f*v+u*d*p,this._w=c*f*p-u*d*v;break;case"ZYX":this._x=u*f*p-c*d*v,this._y=c*d*p+u*f*v,this._z=c*f*v-u*d*p,this._w=c*f*p+u*d*v;break;case"YZX":this._x=u*f*p+c*d*v,this._y=c*d*p+u*f*v,this._z=c*f*v-u*d*p,this._w=c*f*p-u*d*v;break;case"XZY":this._x=u*f*p-c*d*v,this._y=c*d*p-u*f*v,this._z=c*f*v+u*d*p,this._w=c*f*p+u*d*v;break;default:Ht("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],s=n[4],a=n[8],r=n[1],o=n[5],l=n[9],c=n[2],f=n[6],p=n[10],u=i+o+p;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(f-l)*d,this._y=(a-c)*d,this._z=(r-s)*d}else if(i>o&&i>p){let d=2*Math.sqrt(1+i-o-p);this._w=(f-l)/d,this._x=.25*d,this._y=(s+r)/d,this._z=(a+c)/d}else if(o>p){let d=2*Math.sqrt(1+o-i-p);this._w=(a-c)/d,this._x=(s+r)/d,this._y=.25*d,this._z=(l+f)/d}else{let d=2*Math.sqrt(1+p-i-o);this._w=(r-s)/d,this._x=(a+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,s=t._y,a=t._z,r=t._w,o=n._x,l=n._y,c=n._z,f=n._w;return this._x=i*f+r*o+s*c-a*l,this._y=s*f+r*l+a*o-i*c,this._z=a*f+r*c+i*l-s*o,this._w=r*f-i*o-s*l-a*c,this._onChangeCallback(),this}slerp(t,n){let i=t._x,s=t._y,a=t._z,r=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,a=-a,r=-r,o=-o);let l=1-n;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,n=Math.sin(n*c)/f,this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+a*n,this._w=this._w*l+r*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+a*n,this._w=this._w*l+r*n,this.normalize();return this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(n),a*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Lv=class Lv{constructor(t=0,n=0,i=0){this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(xb.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(xb.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*n+a[3]*i+a[6]*s,this.y=a[1]*n+a[4]*i+a[7]*s,this.z=a[2]*n+a[5]*i+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,a=t.elements,r=1/(a[3]*n+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*n+a[4]*i+a[8]*s+a[12])*r,this.y=(a[1]*n+a[5]*i+a[9]*s+a[13])*r,this.z=(a[2]*n+a[6]*i+a[10]*s+a[14])*r,this}applyQuaternion(t){let n=this.x,i=this.y,s=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*s-o*i),f=2*(o*n-a*s),p=2*(a*i-r*n);return this.x=n+l*c+r*p-o*f,this.y=i+l*f+o*c-a*p,this.z=s+l*p+a*f-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*n+a[4]*i+a[8]*s,this.y=a[1]*n+a[5]*i+a[9]*s,this.z=a[2]*n+a[6]*i+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=re(this.x,t.x,n.x),this.y=re(this.y,t.y,n.y),this.z=re(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=re(this.x,t,n),this.y=re(this.y,t,n),this.z=re(this.z,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,s=t.y,a=t.z,r=n.x,o=n.y,l=n.z;return this.x=s*l-a*o,this.y=a*r-i*l,this.z=i*o-s*r,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ag.copy(this).projectOnVector(t),this.sub(Ag)}reflect(t){return this.sub(Ag.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return n*n+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let s=Math.sin(n)*t;return this.x=s*Math.sin(i),this.y=Math.cos(n)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Lv.prototype.isVector3=!0;var B=Lv,Ag=new B,xb=new fi,Uv=class Uv{constructor(t,n,i,s,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,s,a,r,o,l,c)}set(t,n,i,s,a,r,o,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=n,f[4]=a,f[5]=l,f[6]=i,f[7]=r,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,a=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],f=i[4],p=i[7],u=i[2],d=i[5],v=i[8],M=s[0],g=s[3],h=s[6],m=s[1],x=s[4],y=s[7],T=s[2],A=s[5],_=s[8];return a[0]=r*M+o*m+l*T,a[3]=r*g+o*x+l*A,a[6]=r*h+o*y+l*_,a[1]=c*M+f*m+p*T,a[4]=c*g+f*x+p*A,a[7]=c*h+f*y+p*_,a[2]=u*M+d*m+v*T,a[5]=u*g+d*x+v*A,a[8]=u*h+d*y+v*_,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],f=t[8];return n*r*f-n*o*c-i*a*f+i*o*l+s*a*c-s*r*l}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],f=t[8],p=f*r-o*c,u=o*l-f*a,d=c*a-r*l,v=n*p+i*u+s*d;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/v;return t[0]=p*M,t[1]=(s*c-f*i)*M,t[2]=(o*i-s*r)*M,t[3]=u*M,t[4]=(f*n-s*l)*M,t[5]=(s*a-o*n)*M,t[6]=d*M,t[7]=(i*l-c*n)*M,t[8]=(r*n-i*a)*M,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,s,a,r,o){let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*r+c*o)+r+t,-s*c,s*l,-s*(-c*r+l*o)+o+n,0,0,1),this}scale(t,n){return Gc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(wg.makeScale(t,n)),this}rotate(t){return Gc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(wg.makeRotation(-t)),this}translate(t,n){return Gc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(wg.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Uv.prototype.isMatrix3=!0;var kt=Uv,wg=new kt,Sb=new kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mb=new kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fR(){let e={enabled:!0,workingColorSpace:kc,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===Me&&(s.r=$s(s.r),s.g=$s(s.g),s.b=$s(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Me&&(s.r=fl(s.r),s.g=fl(s.g),s.b=fl(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===oa?Xc:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[kc]:{primaries:t,whitePoint:i,transfer:Xc,toXYZ:Sb,fromXYZ:Mb,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ei},outputColorSpaceConfig:{drawingBufferColorSpace:ei}},[ei]:{primaries:t,whitePoint:i,transfer:Me,toXYZ:Sb,fromXYZ:Mb,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ei}}}),e}var se=fR();function $s(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function fl(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Yo,ed=class{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Yo===void 0&&(Yo=ml("canvas")),Yo.width=t.width,Yo.height=t.height;let s=Yo.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Yo}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=ml("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=$s(a[r]/255)*255;return i.putImageData(s,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor($s(n[i]/255)*255):n[i]=$s(n[i]);return{data:n,width:t.width,height:t.height}}else return Ht("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},dR=0,vl=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:dR++}),this.uuid=kr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?t.set(n.displayWidth,n.displayHeight,0):n!==null?t.set(n.width||0,n.height||0,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(Rg(s[r].image)):a.push(Rg(s[r]))}else a=Rg(s);i.url=a}return n||(t.images[this.uuid]=i),i}};function Rg(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?ed.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Ht("Texture: Unable to serialize Texture."),{})}var pR=0,Cg=new B,Wn=class e extends Es{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=Xi,s=Xi,a=Rn,r=aa,o=os,l=pi,c=e.DEFAULT_ANISOTROPY,f=oa){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pR++}),this.uuid=kr(),this.name="",this.source=new vl(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Xt(0,0),this.repeat=new Xt(1,1),this.center=new Xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Cg).x}get height(){return this.source.getSize(Cg).y}get depth(){return this.source.getSize(Cg).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let n in t){let i=t[n];if(i===void 0){Ht(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){Ht(`Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==pv)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ya:t.x=t.x-Math.floor(t.x);break;case Xi:t.x=t.x<0?0:1;break;case jf:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ya:t.y=t.y-Math.floor(t.y);break;case Xi:t.y=t.y<0?0:1;break;case jf:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=pv;Wn.DEFAULT_ANISOTROPY=1;var Ov=class Ov{constructor(t=0,n=0,i=0,s=1){this.x=t,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,s){return this.x=t,this.y=n,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,a=this.w,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*s+r[12]*a,this.y=r[1]*n+r[5]*i+r[9]*s+r[13]*a,this.z=r[2]*n+r[6]*i+r[10]*s+r[14]*a,this.w=r[3]*n+r[7]*i+r[11]*s+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,s,a,l=t.elements,c=l[0],f=l[4],p=l[8],u=l[1],d=l[5],v=l[9],M=l[2],g=l[6],h=l[10];if(Math.abs(f-u)<.01&&Math.abs(p-M)<.01&&Math.abs(v-g)<.01){if(Math.abs(f+u)<.1&&Math.abs(p+M)<.1&&Math.abs(v+g)<.1&&Math.abs(c+d+h-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let x=(c+1)/2,y=(d+1)/2,T=(h+1)/2,A=(f+u)/4,_=(p+M)/4,E=(v+g)/4;return x>y&&x>T?x<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(x),s=A/i,a=_/i):y>T?y<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(y),i=A/s,a=E/s):T<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(T),i=_/a,s=E/a),this.set(i,s,a,n),this}let m=Math.sqrt((g-v)*(g-v)+(p-M)*(p-M)+(u-f)*(u-f));return Math.abs(m)<.001&&(m=1),this.x=(g-v)/m,this.y=(p-M)/m,this.z=(u-f)/m,this.w=Math.acos((c+d+h-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=re(this.x,t.x,n.x),this.y=re(this.y,t.y,n.y),this.z=re(this.z,t.z,n.z),this.w=re(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=re(this.x,t,n),this.y=re(this.y,t,n),this.z=re(this.z,t,n),this.w=re(this.w,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ov.prototype.isVector4=!0;var We=Ov,nd=class extends Es{constructor(t=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=i.depth,this.scissor=new We(0,0,t,n),this.scissorTest=!1,this.viewport=new We(0,0,t,n),this.textures=[];let s=i.count;for(let a=0;a<s;a++)this.textures[a]=new Wn({width:t,height:n,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let n={minFilter:Rn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=t,this.textures[s].image.height=n,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let s=Object.assign({},t.textures[n].image);this.textures[n].source=new vl(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let n=t.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},qn=class extends nd{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}},qc=class extends Wn{constructor(t=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var id=class extends Wn{constructor(t=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Md=class Md{constructor(t,n,i,s,a,r,o,l,c,f,p,u,d,v,M,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,s,a,r,o,l,c,f,p,u,d,v,M,g)}set(t,n,i,s,a,r,o,l,c,f,p,u,d,v,M,g){let h=this.elements;return h[0]=t,h[4]=n,h[8]=i,h[12]=s,h[1]=a,h[5]=r,h[9]=o,h[13]=l,h[2]=c,h[6]=f,h[10]=p,h[14]=u,h[3]=d,h[7]=v,h[11]=M,h[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Md().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return this.determinantAffine()===0?(t.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let n=this.elements,i=t.elements,s=1/Zo.setFromMatrixColumn(t,0).length(),a=1/Zo.setFromMatrixColumn(t,1).length(),r=1/Zo.setFromMatrixColumn(t,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*a,n[5]=i[5]*a,n[6]=i[6]*a,n[7]=0,n[8]=i[8]*r,n[9]=i[9]*r,n[10]=i[10]*r,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,s=t.y,a=t.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),f=Math.cos(a),p=Math.sin(a);if(t.order==="XYZ"){let u=r*f,d=r*p,v=o*f,M=o*p;n[0]=l*f,n[4]=-l*p,n[8]=c,n[1]=d+v*c,n[5]=u-M*c,n[9]=-o*l,n[2]=M-u*c,n[6]=v+d*c,n[10]=r*l}else if(t.order==="YXZ"){let u=l*f,d=l*p,v=c*f,M=c*p;n[0]=u+M*o,n[4]=v*o-d,n[8]=r*c,n[1]=r*p,n[5]=r*f,n[9]=-o,n[2]=d*o-v,n[6]=M+u*o,n[10]=r*l}else if(t.order==="ZXY"){let u=l*f,d=l*p,v=c*f,M=c*p;n[0]=u-M*o,n[4]=-r*p,n[8]=v+d*o,n[1]=d+v*o,n[5]=r*f,n[9]=M-u*o,n[2]=-r*c,n[6]=o,n[10]=r*l}else if(t.order==="ZYX"){let u=r*f,d=r*p,v=o*f,M=o*p;n[0]=l*f,n[4]=v*c-d,n[8]=u*c+M,n[1]=l*p,n[5]=M*c+u,n[9]=d*c-v,n[2]=-c,n[6]=o*l,n[10]=r*l}else if(t.order==="YZX"){let u=r*l,d=r*c,v=o*l,M=o*c;n[0]=l*f,n[4]=M-u*p,n[8]=v*p+d,n[1]=p,n[5]=r*f,n[9]=-o*f,n[2]=-c*f,n[6]=d*p+v,n[10]=u-M*p}else if(t.order==="XZY"){let u=r*l,d=r*c,v=o*l,M=o*c;n[0]=l*f,n[4]=-p,n[8]=c*f,n[1]=u*p+M,n[5]=r*f,n[9]=d*p-v,n[2]=v*p-d,n[6]=o*f,n[10]=M*p+u}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(mR,t,gR)}lookAt(t,n,i){let s=this.elements;return Ri.subVectors(t,n),Ri.lengthSq()===0&&(Ri.z=1),Ri.normalize(),Va.crossVectors(i,Ri),Va.lengthSq()===0&&(Math.abs(i.z)===1?Ri.x+=1e-4:Ri.z+=1e-4,Ri.normalize(),Va.crossVectors(i,Ri)),Va.normalize(),gf.crossVectors(Ri,Va),s[0]=Va.x,s[4]=gf.x,s[8]=Ri.x,s[1]=Va.y,s[5]=gf.y,s[9]=Ri.y,s[2]=Va.z,s[6]=gf.z,s[10]=Ri.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,a=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],f=i[1],p=i[5],u=i[9],d=i[13],v=i[2],M=i[6],g=i[10],h=i[14],m=i[3],x=i[7],y=i[11],T=i[15],A=s[0],_=s[4],E=s[8],L=s[12],R=s[1],O=s[5],P=s[9],U=s[13],C=s[2],F=s[6],k=s[10],V=s[14],st=s[3],W=s[7],tt=s[11],nt=s[15];return a[0]=r*A+o*R+l*C+c*st,a[4]=r*_+o*O+l*F+c*W,a[8]=r*E+o*P+l*k+c*tt,a[12]=r*L+o*U+l*V+c*nt,a[1]=f*A+p*R+u*C+d*st,a[5]=f*_+p*O+u*F+d*W,a[9]=f*E+p*P+u*k+d*tt,a[13]=f*L+p*U+u*V+d*nt,a[2]=v*A+M*R+g*C+h*st,a[6]=v*_+M*O+g*F+h*W,a[10]=v*E+M*P+g*k+h*tt,a[14]=v*L+M*U+g*V+h*nt,a[3]=m*A+x*R+y*C+T*st,a[7]=m*_+x*O+y*F+T*W,a[11]=m*E+x*P+y*k+T*tt,a[15]=m*L+x*U+y*V+T*nt,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],s=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],f=t[2],p=t[6],u=t[10],d=t[14],v=t[3],M=t[7],g=t[11],h=t[15],m=l*d-c*u,x=o*d-c*p,y=o*u-l*p,T=r*d-c*f,A=r*u-l*f,_=r*p-o*f;return n*(M*m-g*x+h*y)-i*(v*m-g*T+h*A)+s*(v*x-M*T+h*_)-a*(v*y-M*A+g*_)}determinantAffine(){let t=this.elements,n=t[0],i=t[4],s=t[8],a=t[1],r=t[5],o=t[9],l=t[2],c=t[6],f=t[10];return n*(r*f-o*c)-i*(a*f-o*l)+s*(a*c-r*l)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=n,s[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],f=t[8],p=t[9],u=t[10],d=t[11],v=t[12],M=t[13],g=t[14],h=t[15],m=n*o-i*r,x=n*l-s*r,y=n*c-a*r,T=i*l-s*o,A=i*c-a*o,_=s*c-a*l,E=f*M-p*v,L=f*g-u*v,R=f*h-d*v,O=p*g-u*M,P=p*h-d*M,U=u*h-d*g,C=m*U-x*P+y*O+T*R-A*L+_*E;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/C;return t[0]=(o*U-l*P+c*O)*F,t[1]=(s*P-i*U-a*O)*F,t[2]=(M*_-g*A+h*T)*F,t[3]=(u*A-p*_-d*T)*F,t[4]=(l*R-r*U-c*L)*F,t[5]=(n*U-s*R+a*L)*F,t[6]=(g*y-v*_-h*x)*F,t[7]=(f*_-u*y+d*x)*F,t[8]=(r*P-o*R+c*E)*F,t[9]=(i*R-n*P-a*E)*F,t[10]=(v*A-M*y+h*m)*F,t[11]=(p*y-f*A-d*m)*F,t[12]=(o*L-r*O-l*E)*F,t[13]=(n*O-i*L+s*E)*F,t[14]=(M*x-v*T-g*m)*F,t[15]=(f*T-p*x+u*m)*F,this}scale(t){let n=this.elements,i=t.x,s=t.y,a=t.z;return n[0]*=i,n[4]*=s,n[8]*=a,n[1]*=i,n[5]*=s,n[9]*=a,n[2]*=i,n[6]*=s,n[10]*=a,n[3]*=i,n[7]*=s,n[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),s=Math.sin(n),a=1-i,r=t.x,o=t.y,l=t.z,c=a*r,f=a*o;return this.set(c*r+i,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+i,f*l-s*r,0,c*l-s*o,f*l+s*r,a*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,s,a,r){return this.set(1,i,a,0,t,1,r,0,n,s,1,0,0,0,0,1),this}compose(t,n,i){let s=this.elements,a=n._x,r=n._y,o=n._z,l=n._w,c=a+a,f=r+r,p=o+o,u=a*c,d=a*f,v=a*p,M=r*f,g=r*p,h=o*p,m=l*c,x=l*f,y=l*p,T=i.x,A=i.y,_=i.z;return s[0]=(1-(M+h))*T,s[1]=(d+y)*T,s[2]=(v-x)*T,s[3]=0,s[4]=(d-y)*A,s[5]=(1-(u+h))*A,s[6]=(g+m)*A,s[7]=0,s[8]=(v+x)*_,s[9]=(g-m)*_,s[10]=(1-(u+M))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,n,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let a=this.determinantAffine();if(a===0)return i.set(1,1,1),n.identity(),this;let r=Zo.set(s[0],s[1],s[2]).length(),o=Zo.set(s[4],s[5],s[6]).length(),l=Zo.set(s[8],s[9],s[10]).length();a<0&&(r=-r),ns.copy(this);let c=1/r,f=1/o,p=1/l;return ns.elements[0]*=c,ns.elements[1]*=c,ns.elements[2]*=c,ns.elements[4]*=f,ns.elements[5]*=f,ns.elements[6]*=f,ns.elements[8]*=p,ns.elements[9]*=p,ns.elements[10]*=p,n.setFromRotationMatrix(ns),i.x=r,i.y=o,i.z=l,this}makePerspective(t,n,i,s,a,r,o=Wi,l=!1){let c=this.elements,f=2*a/(n-t),p=2*a/(i-s),u=(n+t)/(n-t),d=(i+s)/(i-s),v,M;if(l)v=a/(r-a),M=r*a/(r-a);else if(o===Wi)v=-(r+a)/(r-a),M=-2*r*a/(r-a);else if(o===pl)v=-r/(r-a),M=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=p,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,n,i,s,a,r,o=Wi,l=!1){let c=this.elements,f=2/(n-t),p=2/(i-s),u=-(n+t)/(n-t),d=-(i+s)/(i-s),v,M;if(l)v=1/(r-a),M=r/(r-a);else if(o===Wi)v=-2/(r-a),M=-(r+a)/(r-a);else if(o===pl)v=-1/(r-a),M=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=p,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=v,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}};Md.prototype.isMatrix4=!0;var ce=Md,Zo=new B,ns=new ce,mR=new B(0,0,0),gR=new B(1,1,1),Va=new B,gf=new B,Ri=new B,bb=new ce,Eb=new fi,Za=class e{constructor(t=0,n=0,i=0,s=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,s=this._order){return this._x=t,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let s=t.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],f=s[9],p=s[2],u=s[6],d=s[10];switch(n){case"XYZ":this._y=Math.asin(re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-re(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,a),this._z=0);break;case"ZXY":this._x=Math.asin(re(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-re(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-p,a)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-re(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-f,d),this._y=0);break;default:Ht("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return bb.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bb,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return Eb.setFromEuler(this),this.setFromQuaternion(Eb,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Za.DEFAULT_ORDER="XYZ";var Yc=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},vR=0,Tb=new B,Jo=new fi,Ys=new ce,vf=new B,Lc=new B,_R=new B,yR=new fi,Ab=new B(1,0,0),wb=new B(0,1,0),Rb=new B(0,0,1),Cb={type:"added"},xR={type:"removed"},Ko={type:"childadded",child:null},Ng={type:"childremoved",child:null},Bn=class e extends Es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vR++}),this.uuid=kr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new B,n=new Za,i=new fi,s=new B(1,1,1);function a(){i.setFromEuler(n,!1)}function r(){n.setFromQuaternion(i,void 0,!1)}n._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ce},normalMatrix:{value:new kt}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return Jo.setFromAxisAngle(t,n),this.quaternion.multiply(Jo),this}rotateOnWorldAxis(t,n){return Jo.setFromAxisAngle(t,n),this.quaternion.premultiply(Jo),this}rotateX(t){return this.rotateOnAxis(Ab,t)}rotateY(t){return this.rotateOnAxis(wb,t)}rotateZ(t){return this.rotateOnAxis(Rb,t)}translateOnAxis(t,n){return Tb.copy(t).applyQuaternion(this.quaternion),this.position.add(Tb.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(Ab,t)}translateY(t){return this.translateOnAxis(wb,t)}translateZ(t){return this.translateOnAxis(Rb,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ys.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?vf.copy(t):vf.set(t,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Lc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ys.lookAt(Lc,vf,this.up):Ys.lookAt(vf,Lc,this.up),this.quaternion.setFromRotationMatrix(Ys),s&&(Ys.extractRotation(s.matrixWorld),Jo.setFromRotationMatrix(Ys),this.quaternion.premultiply(Jo.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(Vt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Cb),Ko.child=t,this.dispatchEvent(Ko),Ko.child=null):Vt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(xR),Ng.child=t,this.dispatchEvent(Ng),Ng.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ys.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ys.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ys),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Cb),Ko.child=t,this.dispatchEvent(Ko),Ko.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let r=this.children[i].getObjectByProperty(t,n);if(r!==void 0)return r}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lc,t,_R),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lc,yR,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let n=t.x,i=t.y,s=t.z,a=this.matrix.elements;a[12]+=n-a[0]*n-a[4]*i-a[8]*s,a[13]+=i-a[1]*n-a[5]*i-a[9]*s,a[14]+=s-a[2]*n-a[6]*i-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){let a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,i)}}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let p=l[c];a(t.shapes,p)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));s.material=o}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(a(t.animations,l))}}if(n){let o=r(t.geometries),l=r(t.materials),c=r(t.textures),f=r(t.images),p=r(t.shapes),u=r(t.skeletons),d=r(t.animations),v=r(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),p.length>0&&(i.shapes=p),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),v.length>0&&(i.nodes=v)}return i.object=s,i;function r(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Bn.DEFAULT_UP=new B(0,1,0);Bn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qi=class extends Bn{constructor(){super(),this.isGroup=!0,this.type="Group"}},SR={type:"move"},_l=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let s=null,a=null,r=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(let M of t.hand.values()){let g=n.getJointPose(M,i),h=this._getHandJoint(c,M);g!==null&&(h.matrix.fromArray(g.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=g.radius),h.visible=g!==null}let f=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],u=f.position.distanceTo(p.position),d=.02,v=.005;c.inputState.pinching&&u>d+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=n.getPose(t.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=n.getPose(t.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(SR)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new qi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}},I1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ka={h:0,s:0,l:0},_f={h:0,s:0,l:0};function Dg(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var ae=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=ei){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.colorSpaceToWorking(this,n),this}setRGB(t,n,i,s=se.workingColorSpace){return this.r=t,this.g=n,this.b=i,se.colorSpaceToWorking(this,s),this}setHSL(t,n,i,s=se.workingColorSpace){if(t=hR(t,1),n=re(n,0,1),i=re(i,0,1),n===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+n):i+n-i*n,r=2*i-a;this.r=Dg(r,a,t+1/3),this.g=Dg(r,a,t),this.b=Dg(r,a,t-1/3)}return se.colorSpaceToWorking(this,s),this}setStyle(t,n=ei){function i(a){a!==void 0&&parseFloat(a)<1&&Ht("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,n);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,n);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,n);break;default:Ht("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,n);if(r===6)return this.setHex(parseInt(a,16),n);Ht("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=ei){let i=I1[t.toLowerCase()];return i!==void 0?this.setHex(i,n):Ht("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=$s(t.r),this.g=$s(t.g),this.b=$s(t.b),this}copyLinearToSRGB(t){return this.r=fl(t.r),this.g=fl(t.g),this.b=fl(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ei){return se.workingToColorSpace(Xn.copy(this),t),Math.round(re(Xn.r*255,0,255))*65536+Math.round(re(Xn.g*255,0,255))*256+Math.round(re(Xn.b*255,0,255))}getHexString(t=ei){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=se.workingColorSpace){se.workingToColorSpace(Xn.copy(this),n);let i=Xn.r,s=Xn.g,a=Xn.b,r=Math.max(i,s,a),o=Math.min(i,s,a),l,c,f=(o+r)/2;if(o===r)l=0,c=0;else{let p=r-o;switch(c=f<=.5?p/(r+o):p/(2-r-o),r){case i:l=(s-a)/p+(s<a?6:0);break;case s:l=(a-i)/p+2;break;case a:l=(i-s)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,n=se.workingColorSpace){return se.workingToColorSpace(Xn.copy(this),n),t.r=Xn.r,t.g=Xn.g,t.b=Xn.b,t}getStyle(t=ei){se.workingToColorSpace(Xn.copy(this),t);let n=Xn.r,i=Xn.g,s=Xn.b;return t!==ei?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,n,i){return this.getHSL(ka),this.setHSL(ka.h+t,ka.s+n,ka.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(ka),t.getHSL(_f);let i=Tg(ka.h,_f.h,n),s=Tg(ka.s,_f.s,n),a=Tg(ka.l,_f.l,n);return this.setHSL(i,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,s=this.b,a=t.elements;return this.r=a[0]*n+a[3]*i+a[6]*s,this.g=a[1]*n+a[4]*i+a[7]*s,this.b=a[2]*n+a[5]*i+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xn=new ae;ae.NAMES=I1;var Pr=class extends Bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Za,this.environmentIntensity=1,this.environmentRotation=new Za,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}},is=new B,Zs=new B,Lg=new B,Js=new B,Qo=new B,jo=new B,Nb=new B,Ug=new B,Og=new B,Ig=new B,Pg=new We,Bg=new We,zg=new We,js=class e{constructor(t=new B,n=new B,i=new B){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,s){s.subVectors(i,n),is.subVectors(t,n),s.cross(is);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,n,i,s,a){is.subVectors(s,n),Zs.subVectors(i,n),Lg.subVectors(t,n);let r=is.dot(is),o=is.dot(Zs),l=is.dot(Lg),c=Zs.dot(Zs),f=Zs.dot(Lg),p=r*c-o*o;if(p===0)return a.set(0,0,0),null;let u=1/p,d=(c*l-o*f)*u,v=(r*f-o*l)*u;return a.set(1-d-v,v,d)}static containsPoint(t,n,i,s){return this.getBarycoord(t,n,i,s,Js)===null?!1:Js.x>=0&&Js.y>=0&&Js.x+Js.y<=1}static getInterpolation(t,n,i,s,a,r,o,l){return this.getBarycoord(t,n,i,s,Js)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Js.x),l.addScaledVector(r,Js.y),l.addScaledVector(o,Js.z),l)}static getInterpolatedAttribute(t,n,i,s,a,r){return Pg.setScalar(0),Bg.setScalar(0),zg.setScalar(0),Pg.fromBufferAttribute(t,n),Bg.fromBufferAttribute(t,i),zg.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Pg,a.x),r.addScaledVector(Bg,a.y),r.addScaledVector(zg,a.z),r}static isFrontFacing(t,n,i,s){return is.subVectors(i,n),Zs.subVectors(t,n),is.cross(Zs).dot(s)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,s){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,n,i,s){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return is.subVectors(this.c,this.b),Zs.subVectors(this.a,this.b),is.cross(Zs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,s,a){return e.getInterpolation(t,this.a,this.b,this.c,n,i,s,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,s=this.b,a=this.c,r,o;Qo.subVectors(s,i),jo.subVectors(a,i),Ug.subVectors(t,i);let l=Qo.dot(Ug),c=jo.dot(Ug);if(l<=0&&c<=0)return n.copy(i);Og.subVectors(t,s);let f=Qo.dot(Og),p=jo.dot(Og);if(f>=0&&p<=f)return n.copy(s);let u=l*p-f*c;if(u<=0&&l>=0&&f<=0&&l-f>0)return r=l/(l-f),n.copy(i).addScaledVector(Qo,r);Ig.subVectors(t,a);let d=Qo.dot(Ig),v=jo.dot(Ig);if(v>=0&&d<=v)return n.copy(a);let M=d*c-l*v;if(M<=0&&c>=0&&v<=0)return o=c/(c-v),n.copy(i).addScaledVector(jo,o);let g=f*v-d*p;if(g<=0&&p-f>=0&&d-v>=0)return Nb.subVectors(a,s),o=(p-f)/(p-f+(d-v)),n.copy(s).addScaledVector(Nb,o);let h=1/(g+M+u);return r=M*h,o=u*h,n.copy(i).addScaledVector(Qo,r).addScaledVector(jo,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ts=class{constructor(t=new B(1/0,1/0,1/0),n=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(ss.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(ss.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=ss.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let a=i.getAttribute("position");if(n===!0&&a!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,ss):ss.fromBufferAttribute(a,r),ss.applyMatrix4(t.matrixWorld),this.expandByPoint(ss);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),yf.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),yf.copy(i.boundingBox)),yf.applyMatrix4(t.matrixWorld),this.union(yf)}let s=t.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ss),ss.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Uc),xf.subVectors(this.max,Uc),$o.subVectors(t.a,Uc),tl.subVectors(t.b,Uc),el.subVectors(t.c,Uc),Xa.subVectors(tl,$o),Wa.subVectors(el,tl),Lr.subVectors($o,el);let n=[0,-Xa.z,Xa.y,0,-Wa.z,Wa.y,0,-Lr.z,Lr.y,Xa.z,0,-Xa.x,Wa.z,0,-Wa.x,Lr.z,0,-Lr.x,-Xa.y,Xa.x,0,-Wa.y,Wa.x,0,-Lr.y,Lr.x,0];return!Fg(n,$o,tl,el,xf)||(n=[1,0,0,0,1,0,0,0,1],!Fg(n,$o,tl,el,xf))?!1:(Sf.crossVectors(Xa,Wa),n=[Sf.x,Sf.y,Sf.z],Fg(n,$o,tl,el,xf))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ss).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ss).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ks[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ks[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ks[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ks[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ks[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ks[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ks[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ks[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ks),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ks=[new B,new B,new B,new B,new B,new B,new B,new B],ss=new B,yf=new Ts,$o=new B,tl=new B,el=new B,Xa=new B,Wa=new B,Lr=new B,Uc=new B,xf=new B,Sf=new B,Ur=new B;function Fg(e,t,n,i,s){for(let a=0,r=e.length-3;a<=r;a+=3){Ur.fromArray(e,a);let o=s.x*Math.abs(Ur.x)+s.y*Math.abs(Ur.y)+s.z*Math.abs(Ur.z),l=t.dot(Ur),c=n.dot(Ur),f=i.dot(Ur);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var fn=new B,Mf=new Xt,MR=0,Ke=class extends Es{constructor(t,n,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:MR++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=Tv,this.updateRanges=[],this.gpuType=Yi,this.version=0,this._normalizationScale=t!==void 0?cp(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=n.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Mf.fromBufferAttribute(this,n),Mf.applyMatrix3(t),this.setXY(n,Mf.x,Mf.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)fn.fromBufferAttribute(this,n),fn.applyMatrix3(t),this.setXYZ(n,fn.x,fn.y,fn.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)fn.fromBufferAttribute(this,n),fn.applyMatrix4(t),this.setXYZ(n,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)fn.fromBufferAttribute(this,n),fn.applyNormalMatrix(t),this.setXYZ(n,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)fn.fromBufferAttribute(this,n),fn.transformDirection(t),this.setXYZ(n,fn.x,fn.y,fn.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,n,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,s){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,n,i,s,a){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s),a=this._normalize(a)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let n=this._normalizationScale;return n!==void 0?Math.max(t/n,-1):U1(t,this.array)}_normalize(t){let n=this._normalizationScale;return n!==void 0?Math.round(t*n):O1(t,this.array)}};var Zc=class extends Ke{constructor(t,n,i){super(new Uint16Array(t),n,i)}};var Jc=class extends Ke{constructor(t,n,i){super(new Uint32Array(t),n,i)}};var an=class extends Ke{constructor(t,n,i){super(new Float32Array(t),n,i)}},bR=new Ts,Oc=new B,Hg=new B,ea=class{constructor(t=new B,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;n!==void 0?i.copy(n):bR.setFromPoints(t).getCenter(i);let s=0;for(let a=0,r=t.length;a<r;a++)s=Math.max(s,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Oc.subVectors(t,this.center);let n=Oc.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(Oc,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Hg.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Oc.copy(t.center).add(Hg)),this.expandByPoint(Oc.copy(t.center).sub(Hg))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ER=0,ki=new ce,Gg=new Bn,nl=new B,Ci=new Ts,Ic=new Ts,An=new B,en=class e extends Es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ER++}),this.uuid=kr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(cR(t)?Jc:Zc)(t,1):this.index=t,this}setIndirect(t,n=0){return this.indirect=t,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new kt().getNormalMatrix(t);i.applyNormalMatrix(a),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ki.makeRotationFromQuaternion(t),this.applyMatrix4(ki),this}rotateX(t){return ki.makeRotationX(t),this.applyMatrix4(ki),this}rotateY(t){return ki.makeRotationY(t),this.applyMatrix4(ki),this}rotateZ(t){return ki.makeRotationZ(t),this.applyMatrix4(ki),this}translate(t,n,i){return ki.makeTranslation(t,n,i),this.applyMatrix4(ki),this}scale(t,n,i){return ki.makeScale(t,n,i),this.applyMatrix4(ki),this}lookAt(t){return Gg.lookAt(t),Gg.updateMatrix(),this.applyMatrix4(Gg.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(nl).negate(),this.translate(nl.x,nl.y,nl.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,a=t.length;s<a;s++){let r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new an(i,3))}else{let i=Math.min(t.length,n.count);for(let s=0;s<i;s++){let a=t[s];n.setXYZ(s,a.x,a.y,a.z||0)}t.length>n.count&&Ht("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ts);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,s=n.length;i<s;i++){let a=n[i];Ci.setFromBufferAttribute(a),this.morphTargetsRelative?(An.addVectors(this.boundingBox.min,Ci.min),this.boundingBox.expandByPoint(An),An.addVectors(this.boundingBox.max,Ci.max),this.boundingBox.expandByPoint(An)):(this.boundingBox.expandByPoint(Ci.min),this.boundingBox.expandByPoint(Ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Vt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ea);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let i=this.boundingSphere.center;if(Ci.setFromBufferAttribute(t),n)for(let a=0,r=n.length;a<r;a++){let o=n[a];Ic.setFromBufferAttribute(o),this.morphTargetsRelative?(An.addVectors(Ci.min,Ic.min),Ci.expandByPoint(An),An.addVectors(Ci.max,Ic.max),Ci.expandByPoint(An)):(Ci.expandByPoint(Ic.min),Ci.expandByPoint(Ic.max))}Ci.getCenter(i);let s=0;for(let a=0,r=t.count;a<r;a++)An.fromBufferAttribute(t,a),s=Math.max(s,i.distanceToSquared(An));if(n)for(let a=0,r=n.length;a<r;a++){let o=n[a],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)An.fromBufferAttribute(o,c),l&&(nl.fromBufferAttribute(t,c),An.add(nl)),s=Math.max(s,i.distanceToSquared(An))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Vt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){Vt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,a=n.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new Ke(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));let o=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new B,l[L]=new B;let f=new B,p=new B,u=new B,d=new Xt,v=new Xt,M=new Xt,g=new B,h=new B;function m(L,R,O){c[L]=c[R]=c[O]=1,f.fromBufferAttribute(i,L),p.fromBufferAttribute(i,R),u.fromBufferAttribute(i,O),d.fromBufferAttribute(a,L),v.fromBufferAttribute(a,R),M.fromBufferAttribute(a,O),p.sub(f),u.sub(f),v.sub(d),M.sub(d);let P=1/(v.x*M.y-M.x*v.y);isFinite(P)&&(g.copy(p).multiplyScalar(M.y).addScaledVector(u,-v.y).multiplyScalar(P),h.copy(u).multiplyScalar(v.x).addScaledVector(p,-M.x).multiplyScalar(P),o[L].add(g),o[R].add(g),o[O].add(g),l[L].add(h),l[R].add(h),l[O].add(h))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let L=0,R=x.length;L<R;++L){let O=x[L],P=O.start,U=O.count;for(let C=P,F=P+U;C<F;C+=3)m(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let y=new B,T=new B,A=new B,_=new B;function E(L){A.fromBufferAttribute(s,L),_.copy(A);let R=o[L];y.copy(R),y.sub(A.multiplyScalar(A.dot(R))).normalize(),T.crossVectors(_,R);let P=T.dot(l[L])<0?-1:1;r.setXYZW(L,y.x,y.y,y.z,P)}for(let L=0,R=i.count;L<R;++L)c[L]&&E(L);this._transformed=!0}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new Ke(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new B,a=new B,r=new B,o=new B,l=new B,c=new B,f=new B,p=new B;if(t)for(let u=0,d=t.count;u<d;u+=3){let v=t.getX(u+0),M=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(n,v),a.fromBufferAttribute(n,M),r.fromBufferAttribute(n,g),f.subVectors(r,a),p.subVectors(s,a),f.cross(p),o.fromBufferAttribute(i,v),l.fromBufferAttribute(i,M),c.fromBufferAttribute(i,g),o.add(f),l.add(f),c.add(f),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=n.count;u<d;u+=3)s.fromBufferAttribute(n,u+0),a.fromBufferAttribute(n,u+1),r.fromBufferAttribute(n,u+2),f.subVectors(r,a),p.subVectors(s,a),f.cross(p),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)An.fromBufferAttribute(t,n),An.normalize(),t.setXYZ(n,An.x,An.y,An.z)}toNonIndexed(){function t(o,l){let c=o.array,f=o.itemSize,p=o.normalized,u=new c.constructor(l.length*f),d=0,v=0;for(let M=0,g=l.length;M<g;M++){o.isInterleavedBufferAttribute?d=l[M]*o.data.stride+o.offset:d=l[M]*f;for(let h=0;h<f;h++)u[v++]=c[d++]}return new Ke(u,f,p)}if(this.index===null)return Ht("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new e,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);n.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let f=0,p=c.length;f<p;f++){let u=c[f],d=t(u,i);l.push(d)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let c=r[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let p=0,u=c.length;p<u;p++){let d=c[p];f.push(d.toJSON(t.data))}f.length>0&&(s[l]=f,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(n))}let a=t.morphAttributes;for(let c in a){let f=[],p=a[c];for(let u=0,d=p.length;u<d;u++)f.push(p[u].clone(n));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let c=0,f=r.length;c<f;c++){let p=r[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},sd=class{constructor(t,n){this.isInterleavedBuffer=!0,this.array=t,this.stride=n,this.count=t!==void 0?t.length/n:0,this.usage=Tv,this.updateRanges=[],this.version=0,this.uuid=kr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,n,i){t*=this.stride,i*=n.stride;for(let s=0,a=this.stride;s<a;s++)this.array[t+s]=n.array[i+s];return this}set(t,n=0){return this.array.set(t,n),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let n=Db(this.array);t.arrayBuffers[n]===void 0&&(t.arrayBuffers[n]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[n]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let n=Db(this.array);t.arrayBuffers[n]===void 0&&(t.arrayBuffers[n]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:n,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Db(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=kr()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+":"+e.byteOffset+":"+e.byteLength}var ti=new B,Kc=class e{constructor(t,n,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=n,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?cp(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let n=0,i=this.data.count;n<i;n++)ti.fromBufferAttribute(this,n),ti.applyMatrix4(t),this.setXYZ(n,ti.x,ti.y,ti.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)ti.fromBufferAttribute(this,n),ti.applyNormalMatrix(t),this.setXYZ(n,ti.x,ti.y,ti.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)ti.fromBufferAttribute(this,n),ti.transformDirection(t),this.setXYZ(n,ti.x,ti.y,ti.z);return this}getComponent(t,n){let i=this.array[t*this.data.stride+this.offset+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,n,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+n]=i,this}setX(t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset]=n,this}setY(t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+1]=n,this}setZ(t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+2]=n,this}setW(t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+3]=n,this}getX(t){let n=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(n=this._denormalize(n)),n}getY(t){let n=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(n=this._denormalize(n)),n}getZ(t){let n=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(n=this._denormalize(n)),n}getW(t){let n=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(n=this._denormalize(n)),n}setXY(t,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=n,this.data.array[t+1]=i,this}setXYZ(t,n,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=n,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,n,i,s,a){return t=t*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s),a=this._normalize(a)),this.data.array[t+0]=n,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=a,this}clone(t){if(t===void 0){Wc("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)n.push(this.data.array[s+a])}return new Ke(new this.array.constructor(n),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Wc("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)n.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let n=this._normalizationScale;return n!==void 0?Math.max(t/n,-1):U1(t,this.data.array)}_normalize(t){let n=this._normalizationScale;return n!==void 0?Math.round(t*n):O1(t,this.data.array)}},Vg=new B,TR=new B,AR=new kt,as=class{constructor(t=new B(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,s){return this.normal.set(t,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let s=Vg.subVectors(i,n).cross(TR.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n,i=!0){let s=t.delta(Vg),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/a;return i===!0&&(r<0||r>1)?null:n.copy(t.start).addScaledVector(s,r)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||AR.getNormalMatrix(t),s=this.coplanarPoint(Vg).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},wR=0,na=class extends Es{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wR++}),this.uuid=kr(),this.name="",this.type="Material",this.blending=El,this.side=er,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sv,this.blendDst=av,this.blendEquation=Hr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ae(0,0,0),this.blendAlpha=0,this.depthFunc=dl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=M1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=kf,this.stencilZFail=kf,this.stencilZPass=kf,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let i=t[n];if(i===void 0){Ht(`Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){Ht(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){let r=[];for(let o in a){let l=a[o];delete l.metadata,r.push(l)}return r}if(n){let a=s(t.textures),r=s(t.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}fromJSON(t,n){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ae().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new as().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=n[t.map]||null),t.matcap!==void 0&&(this.matcap=n[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=n[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=n[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=n[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Xt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=n[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=n[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=n[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=n[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=n[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=n[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=n[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=n[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=n[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=n[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=n[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Xt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=n[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=n[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=n[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=n[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=n[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=n[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},yl=class extends na{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ae(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},il,Pc=new B,sl=new B,al=new B,rl=new Xt,Bc=new Xt,P1=new ce,bf=new B,zc=new B,Ef=new B,Lb=new Xt,kg=new Xt,Ub=new Xt,Qc=class extends Bn{constructor(t=new yl){if(super(),this.isSprite=!0,this.type="Sprite",il===void 0){il=new en;let n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new sd(n,5);il.setIndex([0,1,2,0,2,3]),il.setAttribute("position",new Kc(i,3,0,!1)),il.setAttribute("uv",new Kc(i,2,3,!1))}this.geometry=il,this.material=t,this.center=new Xt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,n){t.camera===null&&Vt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),sl.setFromMatrixScale(this.matrixWorld),P1.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),al.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&sl.multiplyScalar(-al.z);let i=this.material.rotation,s,a;i!==0&&(a=Math.cos(i),s=Math.sin(i));let r=this.center;Tf(bf.set(-.5,-.5,0),al,r,sl,s,a),Tf(zc.set(.5,-.5,0),al,r,sl,s,a),Tf(Ef.set(.5,.5,0),al,r,sl,s,a),Lb.set(0,0),kg.set(1,0),Ub.set(1,1);let o=t.ray.intersectTriangle(bf,zc,Ef,!1,Pc);if(o===null&&(Tf(zc.set(-.5,.5,0),al,r,sl,s,a),kg.set(0,1),o=t.ray.intersectTriangle(bf,Ef,zc,!1,Pc),o===null))return;let l=t.ray.origin.distanceTo(Pc);l<t.near||l>t.far||n.push({distance:l,point:Pc.clone(),uv:js.getInterpolation(Pc,bf,zc,Ef,Lb,kg,Ub,new Xt),face:null,object:this})}copy(t,n){return super.copy(t,n),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let n=super.toJSON(t);return n.object.center=this.center.toArray(),n}};function Tf(e,t,n,i,s,a){rl.subVectors(e,n).addScalar(.5).multiply(i),s!==void 0?(Bc.x=a*rl.x-s*rl.y,Bc.y=s*rl.x+a*rl.y):Bc.copy(rl),e.copy(t),e.x+=Bc.x,e.y+=Bc.y,e.applyMatrix4(P1)}var Qs=new B,Xg=new B,Af=new B,wf=new B,jc=class{constructor(t=new B,n=new B(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Qs)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=Qs.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(Qs.copy(this.origin).addScaledVector(this.direction,n),Qs.distanceToSquared(t))}distanceSqToSegment(t,n,i,s){Xg.copy(t).add(n).multiplyScalar(.5),Af.copy(n).sub(t).normalize(),wf.copy(this.origin).sub(Xg);let a=t.distanceTo(n)*.5,r=-this.direction.dot(Af),o=wf.dot(this.direction),l=-wf.dot(Af),c=wf.lengthSq(),f=Math.abs(1-r*r),p,u,d,v;if(f>0)if(p=r*l-o,u=r*o-l,v=a*f,p>=0)if(u>=-v)if(u<=v){let M=1/f;p*=M,u*=M,d=p*(p+r*u+2*o)+u*(r*p+u+2*l)+c}else u=a,p=Math.max(0,-(r*u+o)),d=-p*p+u*(u+2*l)+c;else u=-a,p=Math.max(0,-(r*u+o)),d=-p*p+u*(u+2*l)+c;else u<=-v?(p=Math.max(0,-(-r*a+o)),u=p>0?-a:Math.min(Math.max(-a,-l),a),d=-p*p+u*(u+2*l)+c):u<=v?(p=0,u=Math.min(Math.max(-a,-l),a),d=u*(u+2*l)+c):(p=Math.max(0,-(r*a+o)),u=p>0?a:Math.min(Math.max(-a,-l),a),d=-p*p+u*(u+2*l)+c);else u=r>0?-a:a,p=Math.max(0,-(r*u+o)),d=-p*p+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Xg).addScaledVector(Af,u),d}intersectSphere(t,n){if(t.radius<0)return null;Qs.subVectors(t.center,this.origin);let i=Qs.dot(this.direction),s=Qs.dot(Qs)-i*i,a=t.radius*t.radius;if(s>a)return null;let r=Math.sqrt(a-s),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,s,a,r,o,l,c=1/this.direction.x,f=1/this.direction.y,p=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),f>=0?(a=(t.min.y-u.y)*f,r=(t.max.y-u.y)*f):(a=(t.max.y-u.y)*f,r=(t.min.y-u.y)*f),i>r||a>s||((a>i||isNaN(i))&&(i=a),(r<s||isNaN(s))&&(s=r),p>=0?(o=(t.min.z-u.z)*p,l=(t.max.z-u.z)*p):(o=(t.max.z-u.z)*p,l=(t.min.z-u.z)*p),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(t){return this.intersectBox(t,Qs)!==null}intersectTriangle(t,n,i,s,a){let r=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,p=t.x-r.x,u=t.y-r.y,d=t.z-r.z,v=n.x-r.x,M=n.y-r.y,g=n.z-r.z,h=i.x-r.x,m=i.y-r.y,x=i.z-r.z,y=Math.abs(l),T=Math.abs(c),A=Math.abs(f),_,E,L,R,O,P,U,C,F,k,V,st;if(y>=T&&y>=A?(L=l,P=p,F=v,st=h,l>=0?(_=c,E=f,R=u,O=d,U=M,C=g,k=m,V=x):(_=f,E=c,R=d,O=u,U=g,C=M,k=x,V=m)):T>=A?(L=c,P=u,F=M,st=m,c>=0?(_=f,E=l,R=d,O=p,U=g,C=v,k=x,V=h):(_=l,E=f,R=p,O=d,U=v,C=g,k=h,V=x)):(L=f,P=d,F=g,st=x,f>=0?(_=l,E=c,R=p,O=u,U=v,C=M,k=h,V=m):(_=c,E=l,R=u,O=p,U=M,C=v,k=m,V=h)),L===0)return null;let W=_/L,tt=E/L,nt=1/L,At=R-W*P,Ft=O-tt*P,Q=U-W*F,ot=C-tt*F,St=k-W*st,Ut=V-tt*st,_t=St*ot-Ut*Q,zt=At*Ut-Ft*St,pe=Q*Ft-ot*At;if(s){if(_t<0||zt<0||pe<0)return null}else if((_t<0||zt<0||pe<0)&&(_t>0||zt>0||pe>0))return null;let Et=_t+zt+pe;if(Et===0)return null;let Kt=nt*(_t*P+zt*F+pe*st);return(Et>0?Kt<0:Kt>0)?null:this.at(Kt/Et,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ni=class extends na{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Za,this.combine=rv,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ob=new ce,Or=new jc,Rf=new ea,Ib=new B,Cf=new B,Nf=new B,Df=new B,Wg=new B,Lf=new B,Pb=new B,Uf=new B,De=class extends Bn{constructor(t=new en,n=new Ni){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,n){let i=this.geometry,s=i.attributes.position,a=i.morphAttributes.position,r=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(a&&o){Lf.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let f=o[l],p=a[l];f!==0&&(Wg.fromBufferAttribute(p,t),r?Lf.addScaledVector(Wg,f):Lf.addScaledVector(Wg.sub(n),f))}n.add(Lf)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,n){let i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Rf.copy(i.boundingSphere),Rf.applyMatrix4(a),Or.copy(t.ray).recast(t.near),!(Rf.containsPoint(Or.origin)===!1&&(Or.intersectSphere(Rf,Ib)===null||Or.origin.distanceToSquared(Ib)>(t.far-t.near)**2))&&(Ob.copy(a).invert(),Or.copy(t.ray).applyMatrix4(Ob),!(i.boundingBox!==null&&Or.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,Or)))}_computeIntersections(t,n,i){let s,a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,f=a.attributes.uv1,p=a.attributes.normal,u=a.groups,d=a.drawRange;if(o!==null)if(Array.isArray(r))for(let v=0,M=u.length;v<M;v++){let g=u[v],h=r[g.materialIndex],m=Math.max(g.start,d.start),x=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let y=m,T=x;y<T;y+=3){let A=o.getX(y),_=o.getX(y+1),E=o.getX(y+2);s=Of(this,h,t,i,c,f,p,A,_,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{let v=Math.max(0,d.start),M=Math.min(o.count,d.start+d.count);for(let g=v,h=M;g<h;g+=3){let m=o.getX(g),x=o.getX(g+1),y=o.getX(g+2);s=Of(this,r,t,i,c,f,p,m,x,y),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let v=0,M=u.length;v<M;v++){let g=u[v],h=r[g.materialIndex],m=Math.max(g.start,d.start),x=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let y=m,T=x;y<T;y+=3){let A=y,_=y+1,E=y+2;s=Of(this,h,t,i,c,f,p,A,_,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{let v=Math.max(0,d.start),M=Math.min(l.count,d.start+d.count);for(let g=v,h=M;g<h;g+=3){let m=g,x=g+1,y=g+2;s=Of(this,r,t,i,c,f,p,m,x,y),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}}};function RR(e,t,n,i,s,a,r,o){let l;if(t.side===ii?l=i.intersectTriangle(r,a,s,!0,o):l=i.intersectTriangle(s,a,r,t.side===er,o),l===null)return null;Uf.copy(o),Uf.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Uf);return c<n.near||c>n.far?null:{distance:c,point:Uf.clone(),object:e}}function Of(e,t,n,i,s,a,r,o,l,c){e.getVertexPosition(o,Cf),e.getVertexPosition(l,Nf),e.getVertexPosition(c,Df);let f=RR(e,t,n,i,Cf,Nf,Df,Pb);if(f){let p=new B;js.getBarycoord(Pb,Cf,Nf,Df,p),s&&(f.uv=js.getInterpolatedAttribute(s,o,l,c,p,new Xt)),a&&(f.uv1=js.getInterpolatedAttribute(a,o,l,c,p,new Xt)),r&&(f.normal=js.getInterpolatedAttribute(r,o,l,c,p,new B),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new B,materialIndex:0};js.getNormal(Cf,Nf,Df,u.normal),f.face=u,f.barycoord=p}return f}var $c=class extends Wn{constructor(t=null,n=1,i=1,s,a,r,o,l,c=wn,f=wn,p,u){super(null,r,o,l,c,f,s,a,p,u),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Di=class extends Ke{constructor(t,n,i,s=1){super(t,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ol=new ce,Bb=new ce,If=[],zb=new Ts,CR=new ce,Fc=new De,Hc=new ea,xl=class extends De{constructor(t,n,i){super(t,n),this.isInstancedMesh=!0,this.instanceMatrix=new Di(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,CR)}computeBoundingBox(){let t=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new Ts),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,ol),zb.copy(t.boundingBox).applyMatrix4(ol),this.boundingBox.union(zb)}computeBoundingSphere(){let t=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new ea),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,ol),Hc.copy(t.boundingSphere).applyMatrix4(ol),this.boundingSphere.union(Hc)}copy(t,n){return super.copy(t,n),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,n){return n.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,n){let i=n.morphTargetInfluences,s=this.morphTexture.source.data.data,a=i.length+1,r=t*a+1;for(let o=0;o<i.length;o++)i[o]=s[r+o]}raycast(t,n){let i=this.matrixWorld,s=this.count;if(Fc.geometry=this.geometry,Fc.material=this.material,Fc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hc.copy(this.boundingSphere),Hc.applyMatrix4(i),t.ray.intersectsSphere(Hc)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,ol),Bb.multiplyMatrices(i,ol),Fc.matrixWorld=Bb,Fc.raycast(t,If);for(let r=0,o=If.length;r<o;r++){let l=If[r];l.instanceId=a,l.object=this,n.push(l)}If.length=0}}setColorAt(t,n){return this.instanceColor===null&&(this.instanceColor=new Di(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,n){return n.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,n){let i=n.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new $c(new Float32Array(s*this.count),s,this.count,Cd,Yi));let a=this.morphTexture.source.data.data,r=0;for(let c=0;c<i.length;c++)r+=i[c];let o=this.geometry.morphTargetsRelative?1:1-r,l=s*t;return a[l]=o,a.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ir=new ea,NR=new Xt(.5,.5),Pf=new B,Ja=class{constructor(t=new as,n=new as,i=new as,s=new as,a=new as,r=new as){this.planes=[t,n,i,s,a,r]}set(t,n,i,s,a,r){let o=this.planes;return o[0].copy(t),o[1].copy(n),o[2].copy(i),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=Wi,i=!1){let s=this.planes,a=t.elements,r=a[0],o=a[1],l=a[2],c=a[3],f=a[4],p=a[5],u=a[6],d=a[7],v=a[8],M=a[9],g=a[10],h=a[11],m=a[12],x=a[13],y=a[14],T=a[15];if(s[0].setComponents(c-r,d-f,h-v,T-m).normalize(),s[1].setComponents(c+r,d+f,h+v,T+m).normalize(),s[2].setComponents(c+o,d+p,h+M,T+x).normalize(),s[3].setComponents(c-o,d-p,h-M,T-x).normalize(),i)s[4].setComponents(l,u,g,y).normalize(),s[5].setComponents(c-l,d-u,h-g,T-y).normalize();else if(s[4].setComponents(c-l,d-u,h-g,T-y).normalize(),n===Wi)s[5].setComponents(c+l,d+u,h+g,T+y).normalize();else if(n===pl)s[5].setComponents(l,u,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ir.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Ir.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ir)}intersectsSprite(t){Ir.center.set(0,0,0);let n=NR.distanceTo(t.center);return Ir.radius=.7071067811865476+n,Ir.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ir)}intersectsSphere(t){let n=this.planes,i=t.center,s=-t.radius;for(let a=0;a<6;a++)if(n[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(Pf.x=s.normal.x>0?t.max.x:t.min.x,Pf.y=s.normal.y>0?t.max.y:t.min.y,Pf.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Pf)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Fb=new ce,ad=class e{constructor(){this.coordinateSystem=Wi,this._frustums=[],this._count=0}setFromArrayCamera(t){let n=t.cameras,i=this._frustums;for(let s=0;s<n.length;s++){let a=n[s];Fb.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ja),i[s].setFromProjectionMatrix(Fb,a.coordinateSystem,a.reversedDepth)}return this._count=n.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(t))return!0;return!1}containsPoint(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let n=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)n[s]===void 0&&(n[s]=new Ja),n[s].copy(i[s]);return this._count=t._count,this}clone(){return new e().copy(this)}};var rd=class extends na{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Hb=new ce,Qg=new jc,Bf=new ea,zf=new B,Br=class extends Bn{constructor(t=new en,n=new rd){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,n){let i=this.geometry,s=this.matrixWorld,a=t.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Bf.copy(i.boundingSphere),Bf.applyMatrix4(s),Bf.radius+=a,t.ray.intersectsSphere(Bf)===!1)return;Hb.copy(s).invert(),Qg.copy(t.ray).applyMatrix4(Hb);let o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,p=i.attributes.position;if(c!==null){let u=Math.max(0,r.start),d=Math.min(c.count,r.start+r.count);for(let v=u,M=d;v<M;v++){let g=c.getX(v);zf.fromBufferAttribute(p,g),Gb(zf,g,l,s,t,n,this)}}else{let u=Math.max(0,r.start),d=Math.min(p.count,r.start+r.count);for(let v=u,M=d;v<M;v++)zf.fromBufferAttribute(p,v),Gb(zf,v,l,s,t,n,this)}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}};function Gb(e,t,n,i,s,a,r){let o=Qg.distanceSqToPoint(e);if(o<n){let l=new B;Qg.closestPointToPoint(e,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}var tu=class extends Wn{constructor(t=[],n=Gr,i,s,a,r,o,l,c,f){super(t,n,i,s,a,r,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},eu=class extends Wn{constructor(t,n,i,s,a,r,o,l,c){super(t,n,i,s,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ia=class extends Wn{constructor(t,n,i=rs,s,a,r,o=wn,l=wn,c,f=ta,p=1){if(f!==ta&&f!==ra)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:n,depth:p};super(u,s,a,r,o,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new vl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return n.compareFunction=this.compareFunction,n}},nu=class extends ia{constructor(t,n=rs,i=Gr,s,a,r=wn,o=wn,l,c=ta){let f={width:t,height:t,depth:1},p=[f,f,f,f,f,f];super(t,t,n,i,s,a,r,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},iu=class extends Wn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},sa=class e extends en{constructor(t=1,n=1,i=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:s,heightSegments:a,depthSegments:r};let o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);let l=[],c=[],f=[],p=[],u=0,d=0;v("z","y","x",-1,-1,i,n,t,r,a,0),v("z","y","x",1,-1,i,n,-t,r,a,1),v("x","z","y",1,1,t,i,n,s,r,2),v("x","z","y",1,-1,t,i,-n,s,r,3),v("x","y","z",1,-1,t,n,i,s,a,4),v("x","y","z",-1,-1,t,n,-i,s,a,5),this.setIndex(l),this.setAttribute("position",new an(c,3)),this.setAttribute("normal",new an(f,3)),this.setAttribute("uv",new an(p,2));function v(M,g,h,m,x,y,T,A,_,E,L){let R=y/_,O=T/E,P=y/2,U=T/2,C=A/2,F=_+1,k=E+1,V=0,st=0,W=new B;for(let tt=0;tt<k;tt++){let nt=tt*O-U;for(let At=0;At<F;At++){let Ft=At*R-P;W[M]=Ft*m,W[g]=nt*x,W[h]=C,c.push(W.x,W.y,W.z),W[M]=0,W[g]=0,W[h]=A>0?1:-1,f.push(W.x,W.y,W.z),p.push(At/_),p.push(1-tt/E),V+=1}}for(let tt=0;tt<E;tt++)for(let nt=0;nt<_;nt++){let At=u+nt+F*tt,Ft=u+nt+F*(tt+1),Q=u+(nt+1)+F*(tt+1),ot=u+(nt+1)+F*tt;l.push(At,Ft,ot),l.push(Ft,Q,ot),st+=6}o.addGroup(d,st,L),d+=st,u+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var su=class e extends en{constructor(t=1,n=1,i=1,s=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:i,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),a=Math.floor(a);let f=[],p=[],u=[],d=[],v=0,M=[],g=i/2,h=0;m(),r===!1&&(t>0&&x(!0),n>0&&x(!1)),this.setIndex(f),this.setAttribute("position",new an(p,3)),this.setAttribute("normal",new an(u,3)),this.setAttribute("uv",new an(d,2));function m(){let y=new B,T=new B,A=0,_=(n-t)/i;for(let E=0;E<=a;E++){let L=[],R=E/a,O=R*(n-t)+t;for(let P=0;P<=s;P++){let U=P/s,C=U*l+o,F=Math.sin(C),k=Math.cos(C);T.x=O*F,T.y=-R*i+g,T.z=O*k,p.push(T.x,T.y,T.z),y.set(F,_,k).normalize(),u.push(y.x,y.y,y.z),d.push(U,1-R),L.push(v++)}M.push(L)}for(let E=0;E<s;E++)for(let L=0;L<a;L++){let R=M[L][E],O=M[L+1][E],P=M[L+1][E+1],U=M[L][E+1];(t>0||L!==0)&&(f.push(R,O,U),A+=3),(n>0||L!==a-1)&&(f.push(O,P,U),A+=3)}c.addGroup(h,A,0),h+=A}function x(y){let T=v,A=new Xt,_=new B,E=0,L=y===!0?t:n,R=y===!0?1:-1;for(let P=1;P<=s;P++)p.push(0,g*R,0),u.push(0,R,0),d.push(.5,.5),v++;let O=v;for(let P=0;P<=s;P++){let C=P/s*l+o,F=Math.cos(C),k=Math.sin(C);_.x=L*k,_.y=g*R,_.z=L*F,p.push(_.x,_.y,_.z),u.push(0,R,0),A.x=F*.5+.5,A.y=k*.5*R+.5,d.push(A.x,A.y),v++}for(let P=0;P<s;P++){let U=T+P,C=O+P;y===!0?f.push(C,C+1,U):f.push(C+1,C,U),E+=3}c.addGroup(h,E,y===!0?1:2),h+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var au=class e extends en{constructor(t=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:s};let a=t/2,r=n/2,o=Math.floor(i),l=Math.floor(s),c=o+1,f=l+1,p=t/o,u=n/l,d=[],v=[],M=[],g=[];for(let h=0;h<f;h++){let m=h*u-r;for(let x=0;x<c;x++){let y=x*p-a;v.push(y,-m,0),M.push(0,0,1),g.push(x/o),g.push(1-h/l)}}for(let h=0;h<l;h++)for(let m=0;m<o;m++){let x=m+c*h,y=m+c*(h+1),T=m+1+c*(h+1),A=m+1+c*h;d.push(x,y,A),d.push(y,T,A)}this.setIndex(d),this.setAttribute("position",new an(v,3)),this.setAttribute("normal",new an(M,3)),this.setAttribute("uv",new an(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Ka=class e extends en{constructor(t=.5,n=1,i=32,s=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:n,thetaSegments:i,phiSegments:s,thetaStart:a,thetaLength:r},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],f=[],p=t,u=(n-t)/s,d=new B,v=new Xt;for(let M=0;M<=s;M++){for(let g=0;g<=i;g++){let h=a+g/i*r;d.x=p*Math.cos(h),d.y=p*Math.sin(h),l.push(d.x,d.y,d.z),c.push(0,0,1),v.x=(d.x/n+1)/2,v.y=(d.y/n+1)/2,f.push(v.x,v.y)}p+=u}for(let M=0;M<s;M++){let g=M*(i+1);for(let h=0;h<i;h++){let m=h+g,x=m,y=m+i+1,T=m+i+2,A=m+1;o.push(x,y,A),o.push(y,T,A)}}this.setIndex(o),this.setAttribute("position",new an(l,3)),this.setAttribute("normal",new an(c,3)),this.setAttribute("uv",new an(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Qa=class e extends en{constructor(t=1,n=32,i=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:i,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let l=Math.min(r+o,Math.PI),c=0,f=[],p=new B,u=new B,d=[],v=[],M=[],g=[];for(let h=0;h<=i;h++){let m=[],x=h/i,y=r+x*o,T=t*Math.cos(y),A=Math.sqrt(t*t-T*T),_=0;h===0&&r===0?_=.5/n:h===i&&l===Math.PI&&(_=-.5/n);for(let E=0;E<=n;E++){let L=E/n,R=s+L*a;p.x=-A*Math.cos(R),p.y=T,p.z=A*Math.sin(R),v.push(p.x,p.y,p.z),u.copy(p).normalize(),M.push(u.x,u.y,u.z),g.push(L+_,1-x),m.push(c++)}f.push(m)}for(let h=0;h<i;h++)for(let m=0;m<n;m++){let x=f[h][m+1],y=f[h][m],T=f[h+1][m],A=f[h+1][m+1];(h!==0||r>0)&&d.push(x,y,A),(h!==i-1||l<Math.PI)&&d.push(y,T,A)}this.setIndex(d),this.setAttribute("position",new an(v,3)),this.setAttribute("normal",new an(M,3)),this.setAttribute("uv",new an(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Xr(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(Vb(s))s.isRenderTargetTexture?(Ht("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=s.clone();else if(Array.isArray(s))if(Vb(s[0])){let a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();t[n][i]=a}else t[n][i]=s.slice();else t[n][i]=s}}return t}function Yn(e){let t={};for(let n=0;n<e.length;n++){let i=Xr(e[n]);for(let s in i)t[s]=i[s]}return t}function Vb(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function DR(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function wv(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}var B1={clone:Xr,merge:Yn},LR=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,UR=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,di=class extends na{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=LR,this.fragmentShader=UR,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Xr(t.uniforms),this.uniformsGroups=DR(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?n.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?n.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?n.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?n.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?n.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?n.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?n.uniforms[s]={type:"m4",value:r.toArray()}:n.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(t,n){if(super.fromJSON(t,n),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=n[s.value]||null;break;case"c":this.uniforms[i].value=new ae().setHex(s.value);break;case"v2":this.uniforms[i].value=new Xt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new B().fromArray(s.value);break;case"v4":this.uniforms[i].value=new We().fromArray(s.value);break;case"m3":this.uniforms[i].value=new kt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ce().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},od=class extends di{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ld=class extends na{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=x1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},cd=class extends na{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ll(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function Ff(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var ja=class{constructor(t,n,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],a=n[i-1];t:{e:{let r;n:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<a)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=s,s=n[++i],t<s)break e}r=n.length;break n}if(!(t>=a)){let o=n[1];t<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=a,a=n[--i-1],t>=a)break e}r=i,i=0;break n}break t}for(;i<r;){let o=i+r>>>1;t<n[o]?r=o:i=o+1}if(s=n[i],a=n[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,s)}return this.interpolate_(i,a,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,a=t*s;for(let r=0;r!==s;++r)n[r]=i[a+r];return n}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ud=class extends ja{constructor(t,n,i,s){super(t,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zg,endingEnd:Zg}}intervalChanged_(t,n,i){let s=this.parameterPositions,a=t-2,r=t+1,o=s[a],l=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case Jg:a=t,o=2*n-i;break;case Kg:a=s.length-2,o=n+s[a]-s[a+1];break;default:a=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Jg:r=t,l=2*i-n;break;case Kg:r=1,l=i+s[1]-s[0];break;default:r=t-1,l=n}let c=(i-n)*.5,f=this.valueSize;this._weightPrev=c/(n-o),this._weightNext=c/(l-i),this._offsetPrev=a*f,this._offsetNext=r*f}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,d=this._weightNext,v=(i-n)/(s-n),M=v*v,g=M*v,h=-u*g+2*u*M-u*v,m=(1+u)*g+(-1.5-2*u)*M+(-.5+u)*v+1,x=(-1-d)*g+(1.5+d)*M+.5*v,y=d*g-d*M;for(let T=0;T!==o;++T)a[T]=h*r[f+T]+m*r[c+T]+x*r[l+T]+y*r[p+T];return a}},hd=class extends ja{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=(i-n)/(s-n),p=1-f;for(let u=0;u!==o;++u)a[u]=r[c+u]*p+r[l+u]*f;return a}},fd=class extends ja{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},dd=class extends ja{interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this.inTangents,p=this.outTangents;if(!f||!p){let v=(i-n)/(s-n),M=1-v;for(let g=0;g!==o;++g)a[g]=r[c+g]*M+r[l+g]*v;return a}let u=o*2,d=t-1;for(let v=0;v!==o;++v){let M=r[c+v],g=r[l+v],h=d*u+v*2,m=p[h],x=p[h+1],y=t*u+v*2,T=f[y],A=f[y+1],_=IR(i,n,m,T,s);a[v]=z1(_,M,x,A,g)}return a}};function z1(e,t,n,i,s){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*i+e*e*e*s}function OR(e,t,n,i,s){let a=1-e;return 3*a*a*(n-t)+6*a*e*(i-n)+3*e*e*(s-i)}function IR(e,t,n,i,s){let a=(e-t)/(s-t);for(let r=0;r<8;r++){let o=z1(a,t,n,i,s)-e;if(Math.abs(o)<1e-10)break;let l=OR(a,t,n,i,s);if(Math.abs(l)<1e-10)break;a=Math.max(0,Math.min(1,a-o/l))}return a}var Li=class{constructor(t,n,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ll(n,this.TimeBufferType),this.values=ll(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:ll(t.times,Array),values:ll(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Ff(t.settings)&&(i.settings={inTangents:ll(t.settings.inTangents,Array),outTangents:ll(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new fd(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new hd(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ud(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let n=new dd(this.times,this.values,this.getValueSize(),t);return this.settings&&(n.inTangents=this.settings.inTangents,n.outTangents=this.settings.outTangents),n}setInterpolation(t){let n;switch(t){case Vc:n=this.InterpolantFactoryMethodDiscrete;break;case $f:n=this.InterpolantFactoryMethodLinear;break;case Vf:n=this.InterpolantFactoryMethodSmooth;break;case Yg:n=this.InterpolantFactoryMethodBezier;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ht("KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vc;case this.InterpolantFactoryMethodLinear:return $f;case this.InterpolantFactoryMethodSmooth:return Vf;case this.InterpolantFactoryMethodBezier:return Yg}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=t;Ff(this.settings)&&(kb(this.settings.inTangents,t),kb(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=t;Ff(this.settings)&&(Xb(this.settings.inTangents,t),Xb(this.settings.outTangents,t))}return this}trim(t,n){let i=this.times,s=i.length,a=0,r=s-1;for(;a!==s&&i[a]<t;)++a;for(;r!==-1&&i[r]>n;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);let o=this.getValueSize();this.times=i.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(Vt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,a=i.length;a===0&&(Vt("KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Vt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(r!==null&&r>l){Vt("KeyframeTrack: Out of order keys.",this,o,l,r),t=!1;break}r=l}if(s!==void 0&&uR(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Vt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Vf,a=t.length-1,r=1;for(let o=1;o<a;++o){let l=!1,c=t[o],f=t[o+1];if(c!==f&&(o!==1||c!==t[0]))if(s)l=!0;else{let p=o*i,u=p-i,d=p+i;for(let v=0;v!==i;++v){let M=n[p+v];if(M!==n[u+v]||M!==n[d+v]){l=!0;break}}}if(l){if(o!==r){t[r]=t[o];let p=o*i,u=r*i;for(let d=0;d!==i;++d)n[u+d]=n[p+d]}++r}}if(a>0){t[r]=t[a];for(let o=a*i,l=r*i,c=0;c!==i;++c)n[l+c]=n[o+c];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=n.slice(0,r*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,t,n);return s.createInterpolant=this.createInterpolant,Ff(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function kb(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function Xb(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}Li.prototype.ValueTypeName="";Li.prototype.TimeBufferType=Float32Array;Li.prototype.ValueBufferType=Float32Array;Li.prototype.DefaultInterpolation=$f;var $a=class extends Li{constructor(t,n,i){super(t,n,i)}};$a.prototype.ValueTypeName="bool";$a.prototype.ValueBufferType=Array;$a.prototype.DefaultInterpolation=Vc;$a.prototype.InterpolantFactoryMethodLinear=void 0;$a.prototype.InterpolantFactoryMethodSmooth=void 0;var pd=class extends Li{constructor(t,n,i,s){super(t,n,i,s)}};pd.prototype.ValueTypeName="color";var md=class extends Li{constructor(t,n,i,s){super(t,n,i,s)}};md.prototype.ValueTypeName="number";var gd=class extends ja{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(i-n)/(s-n),c=t*o;for(let f=c+o;c!==f;c+=4)fi.slerpFlat(a,0,r,c-o,r,c,l);return a}},ru=class extends Li{constructor(t,n,i,s){super(t,n,i,s)}InterpolantFactoryMethodLinear(t){return new gd(this.times,this.values,this.getValueSize(),t)}};ru.prototype.ValueTypeName="quaternion";ru.prototype.InterpolantFactoryMethodSmooth=void 0;var tr=class extends Li{constructor(t,n,i){super(t,n,i)}};tr.prototype.ValueTypeName="string";tr.prototype.ValueBufferType=Array;tr.prototype.DefaultInterpolation=Vc;tr.prototype.InterpolantFactoryMethodLinear=void 0;tr.prototype.InterpolantFactoryMethodSmooth=void 0;var vd=class extends Li{constructor(t,n,i,s){super(t,n,i,s)}};vd.prototype.ValueTypeName="vector";var Xf={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(Wb(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!Wb(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Wb(e){try{let t=e.slice(e.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var _d=class{constructor(t,n,i){let s=this,a=!1,r=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(f){o++,a===!1&&s.onStart!==void 0&&s.onStart(f,r,o),a=!0},this.itemEnd=function(f){r++,s.onProgress!==void 0&&s.onProgress(f,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,p){return c.push(f,p),this},this.removeHandler=function(f){let p=c.indexOf(f);return p!==-1&&c.splice(p,2),this},this.getHandler=function(f){for(let p=0,u=c.length;p<u;p+=2){let d=c[p],v=c[p+1];if(d.global&&(d.lastIndex=0),d.test(f))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},F1=new _d,Sl=class{constructor(t){this.manager=t!==void 0?t:F1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,n){let i=this;return new Promise(function(s,a){i.load(t,s,n,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Sl.DEFAULT_MATERIAL_NAME="__DEFAULT";var cl=new WeakMap,yd=class extends Sl{constructor(t){super(t)}load(t,n,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let a=this,r=Xf.get(`image:${t}`);if(r!==void 0){if(r.complete===!0)a.manager.itemStart(t),setTimeout(function(){n&&n(r),a.manager.itemEnd(t)},0);else{let p=cl.get(r);p===void 0&&(p=[],cl.set(r,p)),p.push({onLoad:n,onError:s})}return r}let o=ml("img");function l(){f(),n&&n(this);let p=cl.get(this)||[];for(let u=0;u<p.length;u++){let d=p[u];d.onLoad&&d.onLoad(this)}cl.delete(this),a.manager.itemEnd(t)}function c(p){f(),s&&s(p),Xf.remove(`image:${t}`);let u=cl.get(this)||[];for(let d=0;d<u.length;d++){let v=u[d];v.onError&&v.onError(p)}cl.delete(this),a.manager.itemError(t),a.manager.itemEnd(t)}function f(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Xf.add(`image:${t}`,o),a.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var ou=class extends Sl{constructor(t){super(t)}load(t,n,i,s){let a=new Wn,r=new yd(this.manager);return r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(o){a.image=o,a.needsUpdate=!0,n!==void 0&&n(a)},i,s),a}},lu=class extends Bn{static registerNode(t){this.prototype._lightNode=t}constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new ae(t),this.intensity=n}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}};var qg=new ce,qb=new B,Yb=new B,xd=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xt(512,512),this.mapType=pi,this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ja,this._frameExtents=new Xt(1,1),this._viewportCount=1,this._viewports=[new We(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let n=this.camera;qb.setFromMatrixPosition(t.matrixWorld),n.position.copy(qb),Yb.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(Yb),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(t,n,i,s){qg.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(qg,t.coordinateSystem,t.reversedDepth);let a=this._frameExtents,r=s?s.z/a.x:1,o=s?s.w/a.y:1,l=s?s.x/a.x:0,c=s?s.y/a.y:0;t.coordinateSystem===pl||t.reversedDepth?n.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):n.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),n.multiply(qg)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Hf=new B,Gf=new fi,bs=new B,cu=class extends Bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=Wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Hf,Gf,bs),bs.x===1&&bs.y===1&&bs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hf,Gf,bs.set(1,1,1)).invert()}updateWorldMatrix(t,n,i=!1){super.updateWorldMatrix(t,n,i),this.matrixWorld.decompose(Hf,Gf,bs),bs.x===1&&bs.y===1&&bs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hf,Gf,bs.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},qa=new B,Zb=new Xt,Jb=new Xt,ni=class extends cu{constructor(t=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=td*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Eg*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return td*2*Math.atan(Math.tan(Eg*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){qa.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qa.x,qa.y).multiplyScalar(-t/qa.z),qa.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(qa.x,qa.y).multiplyScalar(-t/qa.z)}getViewSize(t,n){return this.getViewBounds(t,Zb,Jb),n.subVectors(Jb,Zb)}setViewOffset(t,n,i,s,a,r){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(Eg*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,a=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,n-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}let o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,n,n-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}};var zr=class extends cu{constructor(t=-1,n=1,i=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=i-t,r=i+t,o=s+n,l=s-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},jg=class extends xd{constructor(){super(new zr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},uu=class extends lu{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bn.DEFAULT_UP),this.updateMatrix(),this.target=new Bn,this.shadow=new jg}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let n=super.toJSON(t);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}},hu=class extends lu{constructor(t,n){super(t,n),this.isAmbientLight=!0,this.type="AmbientLight"}};var fu=class extends en{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var ul=-90,hl=1,Ml=class extends Bn{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ni(ul,hl,t,n);s.layers=this.layers,this.add(s);let a=new ni(ul,hl,t,n);a.layers=this.layers,this.add(a);let r=new ni(ul,hl,t,n);r.layers=this.layers,this.add(r);let o=new ni(ul,hl,t,n);o.layers=this.layers,this.add(o);let l=new ni(ul,hl,t,n);l.layers=this.layers,this.add(l);let c=new ni(ul,hl,t,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,s,a,r,o,l]=n;for(let c of n)this.remove(c);if(t===Wi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===pl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of n)this.add(c),c.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[a,r,o,l,c,f]=this.children,p=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let M=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,a),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,r),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,o),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,c),i.texture.mipmapsAutoUpdate=M,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,f),t.setRenderTarget(p,u,d),t.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},Sd=class extends ni{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Rv="\\[\\]\\.:\\/",PR=new RegExp("["+Rv+"]","g"),Cv="[^"+Rv+"]",BR="[^"+Rv.replace("\\.","")+"]",zR=/((?:WC+[\/:])*)/.source.replace("WC",Cv),FR=/(WCOD+)?/.source.replace("WCOD",BR),HR=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cv),GR=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cv),VR=new RegExp("^"+zR+FR+HR+GR+"$"),kR=["material","materials","bones","map"],$g=class{constructor(t,n,i){let s=i||Ge.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,s)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=i.length;s!==a;++s)i[s].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}},Ge=class e{constructor(t,n,i){this.path=n,this.parsedPath=i||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,i):new e(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(PR,"")}static parseTrackName(t){let n=VR.exec(t);if(n===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=i.nodeName.substring(s+1);kR.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(a){for(let r=0;r<a.length;r++){let o=a[r];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)t[n++]=i[s]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ht("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!t.material){Vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Vt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Vt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Vt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Vt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Vt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let r=t[s];if(r===void 0){let c=n.nodeName;Vt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ge.Composite=$g;Ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ge.prototype.GetterByBindingType=[Ge.prototype._getValue_direct,Ge.prototype._getValue_array,Ge.prototype._getValue_arrayElement,Ge.prototype._getValue_toArray];Ge.prototype.SetterByBindingTypeAndVersioning=[[Ge.prototype._setValue_direct,Ge.prototype._setValue_direct_setNeedsUpdate,Ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_array,Ge.prototype._setValue_array_setNeedsUpdate,Ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_arrayElement,Ge.prototype._setValue_arrayElement_setNeedsUpdate,Ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_fromArray,Ge.prototype._setValue_fromArray_setNeedsUpdate,Ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hL=new Float32Array(1);var Iv=class Iv{constructor(t,n,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,n,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,n=0){for(let i=0;i<4;i++)this.elements[i]=t[i+n];return this}set(t,n,i,s){let a=this.elements;return a[0]=t,a[2]=n,a[1]=i,a[3]=s,this}};Iv.prototype.isMatrix2=!0;var tv=Iv;function Nv(e,t,n,i){let s=XR(i);switch(n){case yv:return e*t;case Cd:return e*t/s.components*s.byteLength;case Nd:return e*t/s.components*s.byteLength;case ir:return e*t*2/s.components*s.byteLength;case Dd:return e*t*2/s.components*s.byteLength;case xv:return e*t*3/s.components*s.byteLength;case os:return e*t*4/s.components*s.byteLength;case Ld:return e*t*4/s.components*s.byteLength;case mu:case gu:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case vu:case _u:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Od:case Pd:return Math.max(e,16)*Math.max(t,8)/4;case Ud:case Id:return Math.max(e,8)*Math.max(t,8)/2;case Bd:case zd:case Hd:case Gd:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Fd:case yu:case Vd:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case kd:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Xd:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Wd:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case qd:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Yd:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Zd:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Jd:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Kd:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Qd:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case jd:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case $d:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case tp:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case ep:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case np:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ip:case sp:case ap:return Math.ceil(e/4)*Math.ceil(t/4)*16;case rp:case op:return Math.ceil(e/4)*Math.ceil(t/4)*8;case xu:case lp:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function XR(e){switch(e){case pi:case mv:return{byteLength:1,components:1};case Al:case gv:case mi:return{byteLength:2,components:1};case wd:case Rd:return{byteLength:2,components:4};case rs:case Ad:case Yi:return{byteLength:4,components:1};case vv:case _v:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ht("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function oE(){let e=null,t=!1,n=null,i=null;function s(a,r){i=e.requestAnimationFrame(s),n(a,r)}return{start:function(){t!==!0&&n!==null&&e!==null&&(i=e.requestAnimationFrame(s),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){n=a},setContext:function(a){e=a}}}function qR(e){let t=new WeakMap;function n(o,l){let c=o.array,f=o.usage,p=c.byteLength,u=e.createBuffer();e.bindBuffer(l,u),e.bufferData(l,c,f),o.onUploadCallback();let d;if(c instanceof Float32Array)d=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=e.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=e.HALF_FLOAT:d=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=e.SHORT;else if(c instanceof Uint32Array)d=e.UNSIGNED_INT;else if(c instanceof Int32Array)d=e.INT;else if(c instanceof Int8Array)d=e.BYTE;else if(c instanceof Uint8Array)d=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function i(o,l,c){let f=l.array,p=l.updateRanges;if(e.bindBuffer(c,o),p.length===0)e.bufferSubData(c,0,f);else{p.sort((d,v)=>d.start-v.start);let u=0;for(let d=1;d<p.length;d++){let v=p[u],M=p[d];M.start<=v.start+v.count+1?v.count=Math.max(v.count,M.start+M.count-v.start):(++u,p[u]=M)}p.length=u+1;for(let d=0,v=p.length;d<v;d++){let M=p[d];e.bufferSubData(c,M.start*f.BYTES_PER_ELEMENT,f,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=t.get(o);(!f||f.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:a,update:r}}var YR=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ZR=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,JR=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,KR=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,QR=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jR=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$R=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,t3=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,e3=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,n3=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,i3=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,s3=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,a3=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,r3=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,o3=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,l3=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,c3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,u3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,h3=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,f3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,d3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,p3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,m3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,g3=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,v3=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,_3=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,y3=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,x3=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,S3=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,M3="gl_FragColor = linearToOutputTexel( gl_FragColor );",b3=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,E3=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,T3=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,A3=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,w3=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,R3=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,C3=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,N3=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,D3=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,L3=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,U3=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,O3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,I3=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,P3=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,B3=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,z3=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,F3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,H3=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,G3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,V3=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,k3=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,X3=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,W3=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,q3=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Y3=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Z3=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,J3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,K3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Q3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tC=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,eC=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,nC=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,iC=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sC=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,aC=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rC=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,oC=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lC=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,cC=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uC=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,hC=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,fC=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dC=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pC=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,mC=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,gC=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vC=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_C=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yC=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xC=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,SC=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,MC=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bC=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,EC=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,TC=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,AC=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wC=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,RC=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,CC=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,NC=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,DC=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,LC=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,UC=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,OC=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,IC=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,PC=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,BC=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zC=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,FC=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,HC=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,GC=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,VC=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,kC=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,XC=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,WC=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,qC=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,YC=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ZC=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,JC=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,KC=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,QC=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jC=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,$C=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,t2=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,e2=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,n2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,i2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s2=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,a2=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,r2=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,o2=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,l2=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,c2=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,u2=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,h2=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,f2=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,d2=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,p2=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,m2=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,g2=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,v2=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_2=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,y2=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,x2=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,S2=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,M2=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,b2=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,E2=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,T2=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Qt={alphahash_fragment:YR,alphahash_pars_fragment:ZR,alphamap_fragment:JR,alphamap_pars_fragment:KR,alphatest_fragment:QR,alphatest_pars_fragment:jR,aomap_fragment:$R,aomap_pars_fragment:t3,batching_pars_vertex:e3,batching_vertex:n3,begin_vertex:i3,beginnormal_vertex:s3,bsdfs:a3,iridescence_fragment:r3,bumpmap_pars_fragment:o3,clipping_planes_fragment:l3,clipping_planes_pars_fragment:c3,clipping_planes_pars_vertex:u3,clipping_planes_vertex:h3,color_fragment:f3,color_pars_fragment:d3,color_pars_vertex:p3,color_vertex:m3,common:g3,defaultnormal_vertex:v3,displacementmap_pars_vertex:_3,displacementmap_vertex:y3,emissivemap_fragment:x3,emissivemap_pars_fragment:S3,colorspace_fragment:M3,colorspace_pars_fragment:b3,envmap_fragment:E3,envmap_common_pars_fragment:T3,envmap_pars_fragment:A3,envmap_pars_vertex:w3,envmap_physical_pars_fragment:z3,envmap_vertex:R3,fog_vertex:C3,fog_pars_vertex:N3,fog_fragment:D3,fog_pars_fragment:L3,gradientmap_pars_fragment:U3,lightmap_pars_fragment:O3,lights_lambert_fragment:I3,lights_lambert_pars_fragment:P3,lights_pars_begin:B3,lights_toon_fragment:F3,lights_toon_pars_fragment:H3,lights_phong_fragment:G3,lights_phong_pars_fragment:V3,lights_physical_fragment:k3,lights_physical_pars_fragment:X3,lights_fragment_begin:W3,lights_fragment_maps:q3,lights_fragment_end:Y3,lightprobes_pars_fragment:Z3,logdepthbuf_fragment:J3,logdepthbuf_pars_fragment:K3,logdepthbuf_pars_vertex:Q3,logdepthbuf_vertex:j3,map_fragment:$3,map_pars_fragment:tC,map_particle_fragment:eC,map_particle_pars_fragment:nC,metalnessmap_fragment:iC,metalnessmap_pars_fragment:sC,morphinstance_vertex:aC,morphcolor_vertex:rC,morphnormal_vertex:oC,morphtarget_pars_vertex:lC,morphtarget_vertex:cC,normal_fragment_begin:uC,normal_fragment_maps:hC,normal_pars_fragment:fC,normal_pars_vertex:dC,normal_vertex:pC,normalmap_pars_fragment:mC,clearcoat_normal_fragment_begin:gC,clearcoat_normal_fragment_maps:vC,clearcoat_pars_fragment:_C,iridescence_pars_fragment:yC,opaque_fragment:xC,packing:SC,premultiplied_alpha_fragment:MC,project_vertex:bC,dithering_fragment:EC,dithering_pars_fragment:TC,roughnessmap_fragment:AC,roughnessmap_pars_fragment:wC,shadowmap_pars_fragment:RC,shadowmap_pars_vertex:CC,shadowmap_vertex:NC,shadowmask_pars_fragment:DC,skinbase_vertex:LC,skinning_pars_vertex:UC,skinning_vertex:OC,skinnormal_vertex:IC,specularmap_fragment:PC,specularmap_pars_fragment:BC,tonemapping_fragment:zC,tonemapping_pars_fragment:FC,transmission_fragment:HC,transmission_pars_fragment:GC,uv_pars_fragment:VC,uv_pars_vertex:kC,uv_vertex:XC,worldpos_vertex:WC,background_vert:qC,background_frag:YC,backgroundCube_vert:ZC,backgroundCube_frag:JC,cube_vert:KC,cube_frag:QC,depth_vert:jC,depth_frag:$C,distance_vert:t2,distance_frag:e2,equirect_vert:n2,equirect_frag:i2,linedashed_vert:s2,linedashed_frag:a2,meshbasic_vert:r2,meshbasic_frag:o2,meshlambert_vert:l2,meshlambert_frag:c2,meshmatcap_vert:u2,meshmatcap_frag:h2,meshnormal_vert:f2,meshnormal_frag:d2,meshphong_vert:p2,meshphong_frag:m2,meshphysical_vert:g2,meshphysical_frag:v2,meshtoon_vert:_2,meshtoon_frag:y2,points_vert:x2,points_frag:S2,shadow_vert:M2,shadow_frag:b2,sprite_vert:E2,sprite_frag:T2},bt={common:{diffuse:{value:new ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kt}},envmap:{envMap:{value:null},envMapRotation:{value:new kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kt},normalScale:{value:new Xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new ae(16777215)},opacity:{value:1},center:{value:new Xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}}},Rs={basic:{uniforms:Yn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:Yn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new ae(0)},envMapIntensity:{value:1}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:Yn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new ae(0)},specular:{value:new ae(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:Yn([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:Yn([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new ae(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:Yn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:Yn([bt.points,bt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:Yn([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:Yn([bt.common,bt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:Yn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:Yn([bt.sprite,bt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distance:{uniforms:Yn([bt.common,bt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distance_vert,fragmentShader:Qt.distance_frag},shadow:{uniforms:Yn([bt.lights,bt.fog,{color:{value:new ae(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};Rs.physical={uniforms:Yn([Rs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kt},clearcoatNormalScale:{value:new Xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kt},sheen:{value:0},sheenColor:{value:new ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kt},transmissionSamplerSize:{value:new Xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kt},attenuationDistance:{value:0},attenuationColor:{value:new ae(0)},specularColor:{value:new ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kt},anisotropyVector:{value:new Xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};var up={r:0,b:0,g:0},A2=new ce,lE=new kt;lE.set(-1,0,0,0,1,0,0,0,1);function w2(e,t,n,i,s,a){let r=new ae(0),o=s===!0?0:1,l,c,f=null,p=0,u=null;function d(m){let x=m.isScene===!0?m.background:null;if(x&&x.isTexture){let y=m.backgroundBlurriness>0;x=t.get(x,y)}return x}function v(m){let x=!1,y=d(m);y===null?g(r,o):y&&y.isColor&&(g(y,1),x=!0);let T=e.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function M(m,x){let y=d(x);y&&y.isCubeTexture?(c===void 0&&(c=new De(new sa(1,1,1),new di({name:"BackgroundCubeMaterial",uniforms:Xr(Rs.backgroundCube.uniforms),vertexShader:Rs.backgroundCube.vertexShader,fragmentShader:Rs.backgroundCube.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,A,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(A2.makeRotationFromEuler(x.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(lE),c.material.toneMapped=se.getTransfer(y.colorSpace)!==Me,(f!==y||p!==y.version||u!==e.toneMapping)&&(c.material.needsUpdate=!0,f=y,p=y.version,u=e.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new De(new au(2,2),new di({name:"BackgroundMaterial",uniforms:Xr(Rs.background.uniforms),vertexShader:Rs.background.vertexShader,fragmentShader:Rs.background.fragmentShader,side:er,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=se.getTransfer(y.colorSpace)!==Me,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||p!==y.version||u!==e.toneMapping)&&(l.material.needsUpdate=!0,f=y,p=y.version,u=e.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function g(m,x){m.getRGB(up,wv(e)),n.buffers.color.setClear(up.r,up.g,up.b,x,a)}function h(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(m,x=1){r.set(m),o=x,g(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(m){o=m,g(r,o)},render:v,addToRenderList:M,dispose:h}}function R2(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=u(null),a=s,r=!1;function o(O,P,U,C,F){let k=!1,V=p(O,C,U,P);a!==V&&(a=V,c(a.object)),k=d(O,C,U,F),k&&v(O,C,U,F),F!==null&&t.update(F,e.ELEMENT_ARRAY_BUFFER),(k||r)&&(r=!1,y(O,P,U,C),F!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return e.createVertexArray()}function c(O){return e.bindVertexArray(O)}function f(O){return e.deleteVertexArray(O)}function p(O,P,U,C){let F=C.wireframe===!0,k=i[P.id];k===void 0&&(k={},i[P.id]=k);let V=O.isInstancedMesh===!0?O.id:0,st=k[V];st===void 0&&(st={},k[V]=st);let W=st[U.id];W===void 0&&(W={},st[U.id]=W);let tt=W[F];return tt===void 0&&(tt=u(l()),W[F]=tt),tt}function u(O){let P=[],U=[],C=[];for(let F=0;F<n;F++)P[F]=0,U[F]=0,C[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:U,attributeDivisors:C,object:O,attributes:{},index:null}}function d(O,P,U,C){let F=a.attributes,k=P.attributes,V=0,st=U.getAttributes();for(let W in st)if(st[W].location>=0){let nt=F[W],At=k[W];if(At===void 0&&(W==="instanceMatrix"&&O.instanceMatrix&&(At=O.instanceMatrix),W==="instanceColor"&&O.instanceColor&&(At=O.instanceColor)),nt===void 0||nt.attribute!==At||At&&nt.data!==At.data)return!0;V++}return a.attributesNum!==V||a.index!==C}function v(O,P,U,C){let F={},k=P.attributes,V=0,st=U.getAttributes();for(let W in st)if(st[W].location>=0){let nt=k[W];nt===void 0&&(W==="instanceMatrix"&&O.instanceMatrix&&(nt=O.instanceMatrix),W==="instanceColor"&&O.instanceColor&&(nt=O.instanceColor));let At={};At.attribute=nt,nt&&nt.data&&(At.data=nt.data),F[W]=At,V++}a.attributes=F,a.attributesNum=V,a.index=C}function M(){let O=a.newAttributes;for(let P=0,U=O.length;P<U;P++)O[P]=0}function g(O){h(O,0)}function h(O,P){let U=a.newAttributes,C=a.enabledAttributes,F=a.attributeDivisors;U[O]=1,C[O]===0&&(e.enableVertexAttribArray(O),C[O]=1),F[O]!==P&&(e.vertexAttribDivisor(O,P),F[O]=P)}function m(){let O=a.newAttributes,P=a.enabledAttributes;for(let U=0,C=P.length;U<C;U++)P[U]!==O[U]&&(e.disableVertexAttribArray(U),P[U]=0)}function x(O,P,U,C,F,k,V){V===!0?e.vertexAttribIPointer(O,P,U,F,k):e.vertexAttribPointer(O,P,U,C,F,k)}function y(O,P,U,C){M();let F=C.attributes,k=U.getAttributes(),V=P.defaultAttributeValues;for(let st in k){let W=k[st];if(W.location>=0){let tt=F[st];if(tt===void 0&&(st==="instanceMatrix"&&O.instanceMatrix&&(tt=O.instanceMatrix),st==="instanceColor"&&O.instanceColor&&(tt=O.instanceColor)),tt!==void 0){let nt=tt.normalized,At=tt.itemSize,Ft=t.get(tt);if(Ft===void 0)continue;let Q=Ft.buffer,ot=Ft.type,St=Ft.bytesPerElement,Ut=ot===e.INT||ot===e.UNSIGNED_INT||tt.gpuType===Ad;if(tt.isInterleavedBufferAttribute){let _t=tt.data,zt=_t.isInterleavedBuffer===!0?_t.stride:_t.itemSize,pe=tt.offset;if(_t.isInstancedInterleavedBuffer||_t.isInstancedBufferAttribute){for(let Et=0;Et<W.locationSize;Et++)h(W.location+Et,_t.meshPerAttribute);O.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let Et=0;Et<W.locationSize;Et++)g(W.location+Et);e.bindBuffer(e.ARRAY_BUFFER,Q);for(let Et=0;Et<W.locationSize;Et++)x(W.location+Et,At/W.locationSize,ot,nt,zt*St,(pe+At/W.locationSize*Et)*St,Ut)}else{if(tt.isInstancedBufferAttribute){for(let _t=0;_t<W.locationSize;_t++)h(W.location+_t,tt.meshPerAttribute);O.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let _t=0;_t<W.locationSize;_t++)g(W.location+_t);e.bindBuffer(e.ARRAY_BUFFER,Q);for(let _t=0;_t<W.locationSize;_t++)x(W.location+_t,At/W.locationSize,ot,nt,At*St,At/W.locationSize*_t*St,Ut)}}else if(V!==void 0){let nt=V[st];if(nt!==void 0)switch(nt.length){case 2:e.vertexAttrib2fv(W.location,nt);break;case 3:e.vertexAttrib3fv(W.location,nt);break;case 4:e.vertexAttrib4fv(W.location,nt);break;default:e.vertexAttrib1fv(W.location,nt)}}}}m()}function T(){L();for(let O in i){let P=i[O];for(let U in P){let C=P[U];for(let F in C){let k=C[F];for(let V in k)f(k[V].object),delete k[V];delete C[F]}}delete i[O]}}function A(O){if(i[O.id]===void 0)return;let P=i[O.id];for(let U in P){let C=P[U];for(let F in C){let k=C[F];for(let V in k)f(k[V].object),delete k[V];delete C[F]}}delete i[O.id]}function _(O){for(let P in i){let U=i[P];for(let C in U){let F=U[C];if(F[O.id]===void 0)continue;let k=F[O.id];for(let V in k)f(k[V].object),delete k[V];delete F[O.id]}}}function E(O){for(let P in i){let U=i[P],C=O.isInstancedMesh===!0?O.id:0,F=U[C];if(F!==void 0){for(let k in F){let V=F[k];for(let st in V)f(V[st].object),delete V[st];delete F[k]}delete U[C],Object.keys(U).length===0&&delete i[P]}}}function L(){R(),r=!0,a!==s&&(a=s,c(a.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfObject:E,releaseStatesOfProgram:_,initAttributes:M,enableAttribute:g,disableUnusedAttributes:m}}function C2(e,t,n){let i;function s(l){i=l}function a(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function r(l,c,f){f!==0&&(e.drawArraysInstanced(i,l,c,f),n.update(c,i,f))}function o(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,f);let u=0;for(let d=0;d<f;d++)u+=c[d];n.update(u,i,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function N2(e,t,n,i){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(_){return!(_!==os&&i.convert(_)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let E=_===mi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==pi&&_!==Yi&&!E&&i.convert(_)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",f=l(c);f!==c&&(Ht("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let p=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.logarithmicDepthBuffer===!0&&p===!1;n.reversedDepthBuffer===!0&&p===!1&&Ht("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&p===!0&&Ht("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),h=e.getParameter(e.MAX_VERTEX_ATTRIBS),m=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),x=e.getParameter(e.MAX_VARYING_VECTORS),y=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),T=e.getParameter(e.MAX_SAMPLES),A=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:v,maxTextureSize:M,maxCubemapSize:g,maxAttributes:h,maxVertexUniforms:m,maxVaryings:x,maxFragmentUniforms:y,maxSamples:T,samples:A}}function D2(e){let t=this,n=null,i=0,s=!1,a=!1,r=new as,o=new kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){let d=p.length!==0||u||i!==0||s;return s=u,i=p.length,d},this.beginShadows=function(){a=!0,f(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(p,u){n=f(p,u,0)},this.setState=function(p,u,d){let v=p.clippingPlanes,M=p.clipIntersection,g=p.clipShadows,h=e.get(p);if(!s||v===null||v.length===0||a&&!g)a?f(null):c();else{let m=a?0:i,x=m*4,y=h.clippingState||null;l.value=y,y=f(v,u,x,d);for(let T=0;T!==x;++T)y[T]=n[T];h.clippingState=y,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=m}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(p,u,d,v){let M=p!==null?p.length:0,g=null;if(M!==0){if(g=l.value,v!==!0||g===null){let h=d+M*4,m=u.matrixWorldInverse;o.getNormalMatrix(m),(g===null||g.length<h)&&(g=new Float32Array(h));for(let x=0,y=d;x!==M;++x,y+=4)r.copy(p[x]).applyMatrix4(m,o),r.normal.toArray(g,y),g[y+3]=r.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,g}}var Eu=class extends qn{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new tu(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new sa(5,5,5),a=new di({name:"CubemapFromEquirect",uniforms:Xr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ii,blending:Fr});a.uniforms.tEquirect.value=n;let r=new De(s,a),o=n.minFilter;return n.minFilter===aa&&(n.minFilter=Rn),new Ml(1,10,this).update(t,r),n.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,n=!0,i=!0,s=!0){let a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(n,i,s);t.setRenderTarget(a)}},H1=256,L2=3,U2=20,cE=256,uE=16,O2=3,I2=new B,P2=new ae,fp=class e{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ml(1,10,null),this._boxMesh=new De(new sa(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,n=0,i=.1,s=100,a={}){let{size:r=256,position:o=I2}=a,l=this._renderer;this._setSize(r);let c=this._allocateTarget(),f=this._getSourceTarget(!0);n>0&&(f.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,v=l.autoClearStencil,M=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(t.background=l.getClearColor(P2));let g=new Ml(i,s,f);return g.position.copy(o),g.update(l,t),l.autoClear=p,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=v,t.background=M,n>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,n)),this._applyPMREM(c),c}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=k1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=V1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,n){return n>0?1-Math.sqrt(1-t/n):0}_setSize(t){this._cubeSize=Math.max(H1,L1(t))}_fromTexture(t,n){t.mapping===Gr||t.mapping===Tl?this._setSize(t.image.length===0?H1:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=n||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,n=G1(t,!1,!1),i=Math.log2(t)-L2;for(let s=0;s<=i;s++)n.texture.mipmaps.push({width:t>>s,height:t>>s});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(t=!1){let n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=G1(n,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,n,i){let s=this._boxMesh,a=this._cubeCamera;s.material=i,a.renderTarget=t,a.activeMipmapLevel=n;let r=t.width>>n;t.viewport.set(0,0,r,r),a.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let n;t.mapping===Gr||t.mapping===Tl?(this._cubemapMaterial===null&&(this._cubemapMaterial=k1()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=V1()),n=this._equirectMaterial),n.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=B2(),this._integrationMaterial=z2());let n=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/uE);for(let r=0;r<=i;r++){let o=e.lodToRoughness(r,i);if(r>i-O2)a.roughness.value=o,this._renderCube(t,r,this._integrationMaterial);else{let l=o>0?Math.log2(n)+.5*Math.log2(6/(cE*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,r,this._ggxMaterial)}}}_blur(t,n){this._blurMaterial===null&&(this._blurMaterial=F2());let i=this._blurMaterial,s=i.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(a,0,i)}};function G1(e,t,n){return new Eu(e,{minFilter:aa,generateMipmaps:t,type:mi,colorSpace:kc,depthBuffer:n})}function Tu(e,t,n){return new di({name:e,uniforms:t,vertexShader:Qt.cube_vert,fragmentShader:n,side:ii,blending:Fr,depthTest:!1,depthWrite:!1})}function B2(){return Tu("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${cE}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function z2(){return Tu("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:uE}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function F2(){return Tu("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${U2}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function V1(){return Tu("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function k1(){return Tu("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function H2(e){let t=new WeakMap,n=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?r(u):a(u)}function a(u){if(u&&u.isTexture){let d=u.mapping;if(d===bd||d===Ed)if(t.has(u)){let v=t.get(u).texture;return o(v,u.mapping)}else{let v=u.image;if(v&&v.height>0){let M=new Eu(v.height);return M.fromEquirectangularTexture(e,u),t.set(u,M),u.addEventListener("dispose",c),o(M.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,v=d===bd||d===Ed,M=d===Gr||d===Tl;if(v||M){let g=n.get(u),h=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==h)return i===null&&(i=new fp(e)),g=v?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,n.set(u,g),g.texture;if(g!==void 0)return g.texture;{let m=u.image;return v&&m&&m.height>0||M&&m&&l(m)?(i===null&&(i=new fp(e)),g=v?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,n.set(u,g),u.addEventListener("dispose",f),g.texture):null}}}return u}function o(u,d){return d===bd?u.mapping=Gr:d===Ed&&(u.mapping=Tl),u}function l(u){let d=0,v=6;for(let M=0;M<v;M++)u[M]!==void 0&&d++;return d===v}function c(u){let d=u.target;d.removeEventListener("dispose",c);let v=t.get(d);v!==void 0&&(t.delete(d),v.dispose())}function f(u){let d=u.target;d.removeEventListener("dispose",f);let v=n.get(d);v!==void 0&&(n.delete(d),v.dispose())}function p(){t=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:p}}function G2(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&Gc("WebGLRenderer: "+i+" extension not supported."),s}}}function V2(e,t,n,i){let s={},a=new WeakMap,r=new FinalizationRegistry(v=>delete s[v]);function o(v){l(v.target)}function l(v){v.index!==null&&t.remove(v.index);for(let g in v.attributes)t.remove(v.attributes[g]);v.removeEventListener("dispose",o),delete s[v.id],r.unregister(v);let M=a.get(v);M&&(t.remove(M),a.delete(v)),i.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,n.memory.geometries--}function c(v,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),r.register(M,M.id,M),n.memory.geometries++),M}function f(v){let M=v.attributes;for(let g in M)t.update(M[g],e.ARRAY_BUFFER)}function p(v){let M=v.index,g=v.attributes.position,h=0;if(g===void 0)return;let m=M!==null?M.array.length:g.array.length/3-1,x=g.count>=65535?Jc:Zc,y=new x(Math.ceil(m/3)*6,1),T=y.array;if(M!==null){let _=M.array;h=M.version;for(let E=0,L=0;E<m;E+=3){let R=_[E+0],O=_[E+1],P=_[E+2];T[L++]=R,T[L++]=O,T[L++]=O,T[L++]=P,T[L++]=P,T[L++]=R}}else{h=g.version;for(let _=0,E=0;_<m;_+=3){let L=_+0,R=_+1,O=_+2;T[E++]=L,T[E++]=R,T[E++]=R,T[E++]=O,T[E++]=O,T[E++]=L}}y.version=h;let A=a.get(v);A&&t.remove(A),a.set(v,y)}function u(v){let M=a.get(v);if(M){let g=v.index;g!==null&&M.version<g.version&&p(v)}else p(v);return a.get(v)}function d(){for(let v in s){let M=s[v].deref();M!==void 0&&l(M)}}return{get:c,update:f,getWireframeAttribute:u,dispose:d}}function k2(e,t,n){let i;function s(p){i=p}let a,r;function o(p){a=p.type,r=p.bytesPerElement}function l(p,u){e.drawElements(i,u,a,p*r),n.update(u,i,1)}function c(p,u,d){d!==0&&(e.drawElementsInstanced(i,u,a,p*r,d),n.update(u,i,d))}function f(p,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,a,p,0,d);let M=0;for(let g=0;g<d;g++)M+=u[g];n.update(M,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function X2(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=o*(a/3);break;case e.LINES:n.lines+=o*(a/2);break;case e.LINE_STRIP:n.lines+=o*(a-1);break;case e.LINE_LOOP:n.lines+=o*a;break;case e.POINTS:n.points+=o*a;break;default:Vt("WebGLInfo: Unknown draw mode:",r);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function W2(e,t,n){let i=new WeakMap,s=new We;function a(r,o,l){let c=r.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=f!==void 0?f.length:0,u=i.get(o);if(u===void 0||u.count!==p){let L=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",L)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],m=o.morphAttributes.color||[],x=0;d===!0&&(x=1),v===!0&&(x=2),M===!0&&(x=3);let y=o.attributes.position.count*x,T=1;y>t.maxTextureSize&&(T=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let A=new Float32Array(y*T*4*p),_=new qc(A,y,T,p);_.type=Yi,_.needsUpdate=!0;let E=x*4;for(let R=0;R<p;R++){let O=g[R],P=h[R],U=m[R],C=y*T*4*R;for(let F=0;F<O.count;F++){let k=F*E;d===!0&&(s.fromBufferAttribute(O,F),A[C+k+0]=s.x,A[C+k+1]=s.y,A[C+k+2]=s.z,A[C+k+3]=0),v===!0&&(s.fromBufferAttribute(P,F),A[C+k+4]=s.x,A[C+k+5]=s.y,A[C+k+6]=s.z,A[C+k+7]=0),M===!0&&(s.fromBufferAttribute(U,F),A[C+k+8]=s.x,A[C+k+9]=s.y,A[C+k+10]=s.z,A[C+k+11]=U.itemSize===4?s.w:1)}}u={count:p,texture:_,size:new Xt(y,T)},i.set(o,u),o.addEventListener("dispose",L)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",r.morphTexture,n);else{let d=0;for(let M=0;M<c.length;M++)d+=c[M];let v=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(e,"morphTargetBaseInfluence",v),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:a}}function q2(e,t,n,i,s){let a=new WeakMap;function r(c){let f=s.render.frame,p=c.geometry,u=t.get(c,p);if(a.get(u)!==f&&(t.update(u),a.set(u,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==f&&(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,e.ARRAY_BUFFER),a.set(c,f))),c.isSkinnedMesh){let d=c.skeleton;a.get(d)!==f&&(d.update(),a.set(d,f))}return u}function o(){a=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),n.remove(f.instanceMatrix),f.instanceColor!==null&&n.remove(f.instanceColor)}return{update:r,dispose:o}}var Y2={[ov]:"LINEAR_TONE_MAPPING",[lv]:"REINHARD_TONE_MAPPING",[cv]:"CINEON_TONE_MAPPING",[uv]:"ACES_FILMIC_TONE_MAPPING",[fv]:"AGX_TONE_MAPPING",[dv]:"NEUTRAL_TONE_MAPPING",[hv]:"CUSTOM_TONE_MAPPING"};function Z2(e,t,n,i,s,a){let r=new qn(t,n,{type:e,depthBuffer:s,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,f=new en;f.setAttribute("position",new an([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new an([0,2,0,0,2,0],2));let p=new od({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new De(f,p),d=new zr(-1,1,1,-1,0,1),v=null,M=null,g=!1,h,m=null,x=[],y=!1;this.setSize=function(T,A){r.setSize(T,A),o!==null&&o.setSize(T,A),l!==null&&l.setSize(T,A);for(let _=0;_<x.length;_++){let E=x[_];E.setSize&&E.setSize(T,A)}},this.setEffects=function(T){x=T,y=x.length>0&&x[0].isRenderPass===!0;let A=r.width,_=r.height;x.length>0&&o===null&&(o=new qn(A,_,{type:mi,depthBuffer:!1,stencilBuffer:!1}),l=new qn(A,_,{type:mi,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&x.some(L=>L.needsDepthTexture===!0);E!==(r.depthTexture!==null)&&(E===!0&&c===null&&(c=new ia(A,_),a===!0&&(c.format=ra,c.type=Vr)),r.dispose(),r.depthTexture=E?c:null,r.resolveDepthBuffer=E,r.storeMultisampledDepthBuffer=E);for(let L=0;L<x.length;L++){let R=x[L];R.setSize&&R.setSize(A,_),E&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(T,A){if(g||T.toneMapping===As&&x.length===0)return!1;if(m=A,A!==null){let _=A.width,E=A.height;(r.width!==_||r.height!==E)&&this.setSize(_,E)}return y===!1&&T.setRenderTarget(r),h=T.toneMapping,T.toneMapping=As,!0},this.hasRenderPass=function(){return y},this.end=function(T,A){T.toneMapping=h,g=!0;let _=r,E=o;for(let L=0;L<x.length;L++){let R=x[L];R.enabled!==!1&&(R.render(T,E,_,A),R.needsSwap!==!1&&(_=E,E=E===o?l:o))}if(v!==T.outputColorSpace||M!==T.toneMapping){v=T.outputColorSpace,M=T.toneMapping,p.defines={},se.getTransfer(v)===Me&&(p.defines.SRGB_TRANSFER="");let L=Y2[M];L&&(p.defines[L]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=_.texture,T.setRenderTarget(m),T.render(u,d),m=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),f.dispose(),p.dispose()}}var hE=new Wn,fE=new ia(1,1),dE=new nu(1),pE=new qc,mE=new id,gE=new tu,X1=[],W1=[],q1=new Float32Array(16),Y1=new Float32Array(9),Z1=new Float32Array(4);function Rl(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,a=X1[s];if(a===void 0&&(a=new Float32Array(s),X1[s]=a),t!==0){i.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=n,e[r].toArray(a,o)}return a}function yn(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function xn(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function pp(e,t){let n=W1[t];n===void 0&&(n=new Int32Array(t),W1[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function J2(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function K2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(yn(n,t))return;e.uniform2fv(this.addr,t),xn(n,t)}}function Q2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(yn(n,t))return;e.uniform3fv(this.addr,t),xn(n,t)}}function j2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(yn(n,t))return;e.uniform4fv(this.addr,t),xn(n,t)}}function $2(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(yn(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),xn(n,t)}else{if(yn(n,i))return;Z1.set(i),e.uniformMatrix2fv(this.addr,!1,Z1),xn(n,i)}}function tN(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(yn(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),xn(n,t)}else{if(yn(n,i))return;Y1.set(i),e.uniformMatrix3fv(this.addr,!1,Y1),xn(n,i)}}function eN(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(yn(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),xn(n,t)}else{if(yn(n,i))return;q1.set(i),e.uniformMatrix4fv(this.addr,!1,q1),xn(n,i)}}function nN(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function iN(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(yn(n,t))return;e.uniform2iv(this.addr,t),xn(n,t)}}function sN(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(yn(n,t))return;e.uniform3iv(this.addr,t),xn(n,t)}}function aN(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(yn(n,t))return;e.uniform4iv(this.addr,t),xn(n,t)}}function rN(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function oN(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(yn(n,t))return;e.uniform2uiv(this.addr,t),xn(n,t)}}function lN(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(yn(n,t))return;e.uniform3uiv(this.addr,t),xn(n,t)}}function cN(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(yn(n,t))return;e.uniform4uiv(this.addr,t),xn(n,t)}}function mp(e){return e.version===0&&(e.compareFunction=Ev,e.needsUpdate=!0),e}function uN(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let a;this.type===e.SAMPLER_2D_SHADOW?a=mp(fE):a=hE,n.setTexture2D(t||a,s)}function hN(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(t||mE,s)}function fN(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let a;this.type===e.SAMPLER_CUBE_SHADOW?a=mp(dE):a=gE,n.setTextureCube(t||a,s)}function dN(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(t||pE,s)}function pN(e){switch(e){case 5126:return J2;case 35664:return K2;case 35665:return Q2;case 35666:return j2;case 35674:return $2;case 35675:return tN;case 35676:return eN;case 5124:case 35670:return nN;case 35667:case 35671:return iN;case 35668:case 35672:return sN;case 35669:case 35673:return aN;case 5125:return rN;case 36294:return oN;case 36295:return lN;case 36296:return cN;case 35678:case 36198:case 36298:case 36306:case 35682:return uN;case 35679:case 36299:case 36307:return hN;case 35680:case 36300:case 36308:case 36293:return fN;case 36289:case 36303:case 36311:case 36292:return dN}}function mN(e,t){e.uniform1fv(this.addr,t)}function gN(e,t){let n=Rl(t,this.size,2);e.uniform2fv(this.addr,n)}function vN(e,t){let n=Rl(t,this.size,3);e.uniform3fv(this.addr,n)}function _N(e,t){let n=Rl(t,this.size,4);e.uniform4fv(this.addr,n)}function yN(e,t){let n=Rl(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function xN(e,t){let n=Rl(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function SN(e,t){let n=Rl(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function MN(e,t){e.uniform1iv(this.addr,t)}function bN(e,t){e.uniform2iv(this.addr,t)}function EN(e,t){e.uniform3iv(this.addr,t)}function TN(e,t){e.uniform4iv(this.addr,t)}function AN(e,t){e.uniform1uiv(this.addr,t)}function wN(e,t){e.uniform2uiv(this.addr,t)}function RN(e,t){e.uniform3uiv(this.addr,t)}function CN(e,t){e.uniform4uiv(this.addr,t)}function NN(e,t,n){let i=this.cache,s=t.length,a=pp(n,s);yn(i,a)||(e.uniform1iv(this.addr,a),xn(i,a));let r;this.type===e.SAMPLER_2D_SHADOW?r=mp(fE):r=hE;for(let o=0;o!==s;++o)n.setTexture2D(t[o]||r,a[o])}function DN(e,t,n){let i=this.cache,s=t.length,a=pp(n,s);yn(i,a)||(e.uniform1iv(this.addr,a),xn(i,a));for(let r=0;r!==s;++r)n.setTexture3D(t[r]||mE,a[r])}function LN(e,t,n){let i=this.cache,s=t.length,a=pp(n,s);yn(i,a)||(e.uniform1iv(this.addr,a),xn(i,a));let r;this.type===e.SAMPLER_CUBE_SHADOW?r=mp(dE):r=gE;for(let o=0;o!==s;++o)n.setTextureCube(t[o]||r,a[o])}function UN(e,t,n){let i=this.cache,s=t.length,a=pp(n,s);yn(i,a)||(e.uniform1iv(this.addr,a),xn(i,a));for(let r=0;r!==s;++r)n.setTexture2DArray(t[r]||pE,a[r])}function ON(e){switch(e){case 5126:return mN;case 35664:return gN;case 35665:return vN;case 35666:return _N;case 35674:return yN;case 35675:return xN;case 35676:return SN;case 5124:case 35670:return MN;case 35667:case 35671:return bN;case 35668:case 35672:return EN;case 35669:case 35673:return TN;case 5125:return AN;case 36294:return wN;case 36295:return RN;case 36296:return CN;case 35678:case 36198:case 36298:case 36306:case 35682:return NN;case 35679:case 36299:case 36307:return DN;case 35680:case 36300:case 36308:case 36293:return LN;case 36289:case 36303:case 36311:case 36292:return UN}}var zv=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=pN(n.type)}},Fv=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=ON(n.type)}},Hv=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let s=this.seq;for(let a=0,r=s.length;a!==r;++a){let o=s[a];o.setValue(t,n[o.id],i)}}},Pv=/(\w+)(\])?(\[|\.)?/g;function J1(e,t){e.seq.push(t),e.map[t.id]=t}function IN(e,t,n){let i=e.name,s=i.length;for(Pv.lastIndex=0;;){let a=Pv.exec(i),r=Pv.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){J1(n,c===void 0?new zv(o,e,t):new Fv(o,e,t));break}else{let p=n.map[o];p===void 0&&(p=new Hv(o),J1(n,p)),n=p}}}var wl=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let o=t.getActiveUniform(n,r),l=t.getUniformLocation(n,o.name);IN(o,l,this)}let s=[],a=[];for(let r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(t,n,i,s){let a=this.map[n];a!==void 0&&a.setValue(t,i,s)}setOptional(t,n,i){let s=n[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,n,i,s){for(let a=0,r=n.length;a!==r;++a){let o=n[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,n){let i=[];for(let s=0,a=t.length;s!==a;++s){let r=t[s];r.id in n&&i.push(r)}return i}};function K1(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var PN=37297,BN=0;function zN(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let r=s;r<a;r++){let o=r+1;i.push(`${o===t?">":" "} ${o}: ${n[r]}`)}return i.join(`
`)}var Q1=new kt;function FN(e){se._getMatrix(Q1,se.workingColorSpace,e);let t=`mat3( ${Q1.elements.map(n=>n.toFixed(4))} )`;switch(se.getTransfer(e)){case Xc:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return Ht("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function j1(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(i&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let o=parseInt(r[1]);return n.toUpperCase()+`

`+a+`

`+zN(e.getShaderSource(t),o)}else return a}function HN(e,t){let n=FN(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var GN={[ov]:"Linear",[lv]:"Reinhard",[cv]:"Cineon",[uv]:"ACESFilmic",[fv]:"AgX",[dv]:"Neutral",[hv]:"Custom"};function VN(e,t){let n=GN[t];return n===void 0?(Ht("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var hp=new B;function kN(){se.getLuminanceCoefficients(hp);let e=hp.x.toFixed(4),t=hp.y.toFixed(4),n=hp.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function XN(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bu).join(`
`)}function WN(e){let t=[];for(let n in e){let i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function qN(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let a=e.getActiveAttrib(t,s),r=a.name,o=1;a.type===e.FLOAT_MAT2&&(o=2),a.type===e.FLOAT_MAT3&&(o=3),a.type===e.FLOAT_MAT4&&(o=4),n[r]={type:a.type,location:e.getAttribLocation(t,r),locationSize:o}}return n}function bu(e){return e!==""}function $1(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function tE(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var YN=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gv(e){return e.replace(YN,ZN)}function ZN(e,t){let n=Qt[t];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Gv(n)}var JN=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function eE(e){return e.replace(JN,KN)}function KN(e,t,n,i){let s="";for(let a=parseInt(t);a<parseInt(n);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function nE(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var QN={[du]:"SHADOWMAP_TYPE_PCF",[bl]:"SHADOWMAP_TYPE_VSM"};function jN(e){return QN[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var $N={[Tl]:"ENVMAP_MODE_REFRACTION"};function tD(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":$N[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var eD={[rv]:"ENVMAP_BLENDING_MULTIPLY",[v1]:"ENVMAP_BLENDING_MIX",[_1]:"ENVMAP_BLENDING_ADD"};function nD(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":eD[e.combine]||"ENVMAP_BLENDING_NONE"}function iD(e,t,n,i){let s=e.getContext(),a=n.defines,r=n.vertexShader,o=n.fragmentShader,l=jN(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=tD(n),p=nD(n),u=XN(n),d=WN(a),v=s.createProgram(),M,g,h=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(M=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d].filter(bu).join(`
`),M.length>0&&(M+=`
`),g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d].filter(bu).join(`
`),g.length>0&&(g+=`
`)):(M=[nE(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+f:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bu).join(`
`),g=[nE(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+f:"",n.envMap?"#define "+p:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==As?"#define TONE_MAPPING":"",n.toneMapping!==As?Qt.tonemapping_pars_fragment:"",n.toneMapping!==As?VN("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,HN("linearToOutputTexel",n.outputColorSpace),kN(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(bu).join(`
`)),r=Gv(r),r=$1(r,n),r=tE(r,n),o=Gv(o),o=$1(o,n),o=tE(o,n),r=eE(r),o=eE(o),n.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,M=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,g=["#define varying in",n.glslVersion===Av?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Av?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let m=h+M+r,x=h+g+o,y=K1(s,s.VERTEX_SHADER,m),T=K1(s,s.FRAGMENT_SHADER,x);s.attachShader(v,y),s.attachShader(v,T),n.index0AttributeName!==void 0?s.bindAttribLocation(v,0,n.index0AttributeName):n.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(R){if(e.debug.checkShaderErrors){let O=s.getProgramInfoLog(v)||"",P=s.getShaderInfoLog(y)||"",U=s.getShaderInfoLog(T)||"",C=O.trim(),F=P.trim(),k=U.trim(),V=!0,st=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(V=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,v,y,T);else{let W=j1(s,y,"vertex"),tt=j1(s,T,"fragment");Vt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+C+`
`+W+`
`+tt)}else C!==""?Ht("WebGLProgram: Program Info Log:",C):(F===""||k==="")&&(st=!1);st&&(R.diagnostics={runnable:V,programLog:C,vertexShader:{log:F,prefix:M},fragmentShader:{log:k,prefix:g}})}s.deleteShader(y),s.deleteShader(T),_=new wl(s,v),E=qN(s,v)}let _;this.getUniforms=function(){return _===void 0&&A(this),_};let E;this.getAttributes=function(){return E===void 0&&A(this),E};let L=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(v,PN)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=BN++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=y,this.fragmentShader=T,this}var sD=0,Vv=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,n,i){let s=this._getShaderCacheForMaterial(t);return s.has(n)===!1&&(s.add(n),n.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new kv(t),n.set(t,i)),i}},kv=class{constructor(t){this.id=sD++,this.code=t,this.usedTimes=0}};function aD(e){return e===ir||e===yu||e===xu}function rD(e,t,n,i,s,a){let r=new Yc,o=new Vv,l=new Set,c=[],f=new Map,p=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function v(_,E,L,R,O,P){let U=R.fog,C=O.geometry,F=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,k=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,V=t.get(_.envMap||F,k),st=u[_.type],W=i.precision;_.precision!==null&&(W=i.getMaxPrecision(_.precision),W!==_.precision&&Ht("WebGLProgram.getParameters:",_.precision,"not supported, using",W,"instead."));let tt=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,nt=tt!==void 0?tt.length:0,At=0;C.morphAttributes.position!==void 0&&(At=1),C.morphAttributes.normal!==void 0&&(At=2),C.morphAttributes.color!==void 0&&(At=3);let Ft,Q,ot,St;if(st){let K=Rs[st];Ft=K.vertexShader,Q=K.fragmentShader}else{Ft=_.vertexShader,Q=_.fragmentShader;let K=o.getVertexShaderStage(_),ct=o.getFragmentShaderStage(_);o.update(_,K,ct),ot=K.id,St=ct.id}let Ut=e.getRenderTarget(),_t=e.state.buffers.depth.getReversed(),zt=O.isInstancedMesh===!0,pe=O.isBatchedMesh===!0,Et=!!_.map,Kt=!!_.matcap,oe=!!V,it=oe&&V.isPMREMTexture===!0,Fe=!!_.aoMap,Le=!!_.lightMap,dn=!!_.bumpMap&&_.wireframe===!1,_e=!!_.normalMap,qe=!!_.displacementMap,ye=!!_.emissiveMap,he=!!_.metalnessMap,Ae=!!_.roughnessMap,pn=_.anisotropy>0,I=_.clearcoat>0,mn=_.diffuseRoughness>0,le=_.dispersion>0,fe=_.retroreflectivity>0,pt=_.iridescence>0,xe=_.sheen>0,Ot=_.transmission>0,vt=pn&&!!_.anisotropyMap,w=I&&!!_.clearcoatMap,S=I&&!!_.clearcoatNormalMap,z=I&&!!_.clearcoatRoughnessMap,at=mn&&!!_.diffuseRoughnessMap,$=pt&&!!_.iridescenceMap,rt=pt&&!!_.iridescenceThicknessMap,ut=xe&&!!_.sheenColorMap,Y=xe&&!!_.sheenRoughnessMap,J=!!_.specularMap,lt=!!_.specularColorMap,N=!!_.specularIntensityMap,j=Ot&&!!_.transmissionMap,q=Ot&&!!_.thicknessMap,gt=!!_.gradientMap,dt=!!_.alphaMap,mt=_.alphaTest>0,It=!!_.alphaHash,Jt=!!_.extensions,ht=As;_.toneMapped&&(Ut===null||Ut.isXRRenderTarget===!0)&&(ht=e.toneMapping);let Pt=it?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Z={shaderID:st,shaderType:_.type,shaderName:_.name,vertexShader:Ft,fragmentShader:Q,defines:_.defines,customVertexShaderID:ot,customFragmentShaderID:St,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:W,batching:pe,batchingColor:pe&&O._colorsTexture!==null,instancing:zt,instancingColor:zt&&O.instanceColor!==null,instancingMorph:zt&&O.morphTexture!==null,outputColorSpace:Ut===null?e.outputColorSpace:Ut.isXRRenderTarget===!0?Ut.texture.colorSpace:se.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Et,matcap:Kt,envMap:oe,envMapMode:oe&&V.mapping,envMapPMREM:it,envMapMaxLod:it?Pt.length-1:null,envMapSize:it?Pt[0].width:null,aoMap:Fe,lightMap:Le,bumpMap:dn,normalMap:_e,displacementMap:qe,emissiveMap:ye,normalMapObjectSpace:_e&&_.normalMapType===S1,normalMapTangentSpace:_e&&_.normalMapType===Sv,packedNormalMap:_e&&_.normalMapType===Sv&&aD(_.normalMap.format),metalnessMap:he,roughnessMap:Ae,anisotropy:pn,anisotropyMap:vt,clearcoat:I,clearcoatMap:w,clearcoatNormalMap:S,clearcoatRoughnessMap:z,diffuseRoughness:mn,diffuseRoughnessMap:at,dispersion:le,retroreflection:fe,iridescence:pt,iridescenceMap:$,iridescenceThicknessMap:rt,sheen:xe,sheenColorMap:ut,sheenRoughnessMap:Y,specularMap:J,specularColorMap:lt,specularIntensityMap:N,transmission:Ot,transmissionMap:j,thicknessMap:q,gradientMap:gt,opaque:_.transparent===!1&&_.blending===El&&_.alphaToCoverage===!1,alphaMap:dt,alphaTest:mt,alphaHash:It,combine:_.combine,mapUv:Et&&d(_.map.channel),aoMapUv:Fe&&d(_.aoMap.channel),lightMapUv:Le&&d(_.lightMap.channel),bumpMapUv:dn&&d(_.bumpMap.channel),normalMapUv:_e&&d(_.normalMap.channel),displacementMapUv:qe&&d(_.displacementMap.channel),emissiveMapUv:ye&&d(_.emissiveMap.channel),metalnessMapUv:he&&d(_.metalnessMap.channel),roughnessMapUv:Ae&&d(_.roughnessMap.channel),anisotropyMapUv:vt&&d(_.anisotropyMap.channel),clearcoatMapUv:w&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:S&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:$&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:Y&&d(_.sheenRoughnessMap.channel),specularMapUv:J&&d(_.specularMap.channel),specularColorMapUv:lt&&d(_.specularColorMap.channel),specularIntensityMapUv:N&&d(_.specularIntensityMap.channel),transmissionMapUv:j&&d(_.transmissionMap.channel),thicknessMapUv:q&&d(_.thicknessMap.channel),alphaMapUv:dt&&d(_.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(_e||pn),vertexNormals:!!C.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!C.attributes.uv&&(Et||dt),fog:!!U,useFog:_.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||C.attributes.normal===void 0&&_e===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:_t,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:At,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:P.filter(K=>K.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:e.shadowMap.enabled&&L.length>0,shadowMapType:e.shadowMap.type,toneMapping:ht,decodeVideoTexture:Et&&_.map.isVideoTexture===!0&&se.getTransfer(_.map.colorSpace)===Me,decodeVideoTextureEmissive:ye&&_.emissiveMap.isVideoTexture===!0&&se.getTransfer(_.emissiveMap.colorSpace)===Me,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===si,flipSided:_.side===ii,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Jt&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&_.extensions.multiDraw===!0||pe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Z.vertexUv1s=l.has(1),Z.vertexUv2s=l.has(2),Z.vertexUv3s=l.has(3),l.clear(),Z}function M(_){let E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(let L in _.defines)E.push(L),E.push(_.defines[L]);return _.isRawShaderMaterial===!1&&(g(E,_),h(E,_),E.push(e.outputColorSpace)),E.push(_.customProgramCacheKey),E.join()}function g(_,E){_.push(E.precision),_.push(E.outputColorSpace),_.push(E.envMapMode),_.push(E.envMapPMREM),_.push(E.envMapMaxLod),_.push(E.envMapSize),_.push(E.mapUv),_.push(E.alphaMapUv),_.push(E.lightMapUv),_.push(E.aoMapUv),_.push(E.bumpMapUv),_.push(E.normalMapUv),_.push(E.displacementMapUv),_.push(E.emissiveMapUv),_.push(E.metalnessMapUv),_.push(E.roughnessMapUv),_.push(E.anisotropyMapUv),_.push(E.clearcoatMapUv),_.push(E.clearcoatNormalMapUv),_.push(E.clearcoatRoughnessMapUv),_.push(E.diffuseRoughnessMapUv),_.push(E.iridescenceMapUv),_.push(E.iridescenceThicknessMapUv),_.push(E.sheenColorMapUv),_.push(E.sheenRoughnessMapUv),_.push(E.specularMapUv),_.push(E.specularColorMapUv),_.push(E.specularIntensityMapUv),_.push(E.transmissionMapUv),_.push(E.thicknessMapUv),_.push(E.combine),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.numSunLights),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numSunLightShadows),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.numLightProbes),_.push(E.numLightProbeGrids),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function h(_,E){r.disableAll(),E.instancing&&r.enable(0),E.instancingColor&&r.enable(1),E.instancingMorph&&r.enable(2),E.matcap&&r.enable(3),E.envMap&&r.enable(4),E.normalMapObjectSpace&&r.enable(5),E.normalMapTangentSpace&&r.enable(6),E.clearcoat&&r.enable(7),E.iridescence&&r.enable(8),E.alphaTest&&r.enable(9),E.vertexColors&&r.enable(10),E.vertexAlphas&&r.enable(11),E.vertexUv1s&&r.enable(12),E.vertexUv2s&&r.enable(13),E.vertexUv3s&&r.enable(14),E.vertexTangents&&r.enable(15),E.anisotropy&&r.enable(16),E.alphaHash&&r.enable(17),E.batching&&r.enable(18),E.dispersion&&r.enable(19),E.retroreflection&&r.enable(24),E.diffuseRoughness&&r.enable(25),E.batchingColor&&r.enable(20),E.gradientMap&&r.enable(21),E.packedNormalMap&&r.enable(22),E.vertexNormals&&r.enable(23),_.push(r.mask),r.disableAll(),E.fog&&r.enable(0),E.useFog&&r.enable(1),E.flatShading&&r.enable(2),E.logarithmicDepthBuffer&&r.enable(3),E.reversedDepthBuffer&&r.enable(4),E.skinning&&r.enable(5),E.morphTargets&&r.enable(6),E.morphNormals&&r.enable(7),E.morphColors&&r.enable(8),E.premultipliedAlpha&&r.enable(9),E.shadowMapEnabled&&r.enable(10),E.doubleSided&&r.enable(11),E.flipSided&&r.enable(12),E.useDepthPacking&&r.enable(13),E.dithering&&r.enable(14),E.transmission&&r.enable(15),E.sheen&&r.enable(16),E.opaque&&r.enable(17),E.pointsUvs&&r.enable(18),E.decodeVideoTexture&&r.enable(19),E.decodeVideoTextureEmissive&&r.enable(20),E.alphaToCoverage&&r.enable(21),E.numLightProbeGrids>0&&r.enable(22),E.hasPositionAttribute&&r.enable(23),_.push(r.mask)}function m(_){let E=u[_.type],L;if(E){let R=Rs[E];L=B1.clone(R.uniforms)}else L=_.uniforms;return L}function x(_,E){let L=f.get(E);return L!==void 0?++L.usedTimes:(L=new iD(e,E,_,s),c.push(L),f.set(E,L)),L}function y(_){if(--_.usedTimes===0){let E=c.indexOf(_);c[E]=c[c.length-1],c.pop(),f.delete(_.cacheKey),_.destroy()}}function T(_){o.remove(_)}function A(){o.dispose()}return{getParameters:v,getProgramCacheKey:M,getUniforms:m,acquireProgram:x,releaseProgram:y,releaseShaderCache:T,programs:c,dispose:A}}function oD(){let e=new WeakMap;function t(r){return e.has(r)}function n(r){let o=e.get(r);return o===void 0&&(o={},e.set(r,o)),o}function i(r){e.delete(r)}function s(r,o,l){e.get(r)[o]=l}function a(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:a}}function lD(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function iE(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function sE(){let e=[],t=0,n=[],i=[],s=[];function a(){t=0,n.length=0,i.length=0,s.length=0}function r(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,v,M,g,h){let m=e[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:v,materialVariant:r(u),groupOrder:M,renderOrder:u.renderOrder,z:g,group:h},e[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=v,m.materialVariant=r(u),m.groupOrder=M,m.renderOrder=u.renderOrder,m.z=g,m.group=h),t++,m}function l(u,d,v,M,g,h,m){m.reversedDepth===!0&&(g=-g);let x=o(u,d,v,M,g,h);v.transmission>0?i.push(x):v.transparent===!0?s.push(x):n.push(x)}function c(u,d,v,M,g,h){let m=o(u,d,v,M,g,h);v.transmission>0?i.unshift(m):v.transparent===!0?s.unshift(m):n.unshift(m)}function f(u,d){n.length>1&&n.sort(u||lD),i.length>1&&i.sort(d||iE),s.length>1&&s.sort(d||iE)}function p(){for(let u=t,d=e.length;u<d;u++){let v=e[u];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:n,transmissive:i,transparent:s,init:a,push:l,unshift:c,finish:p,sort:f}}function cD(){let e=new WeakMap;function t(i,s){let a=e.get(i),r;return a===void 0?(r=new sE,e.set(i,[r])):s>=a.length?(r=new sE,a.push(r)):r=a[s],r}function n(){e=new WeakMap}return{get:t,dispose:n}}function uD(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new B,color:new ae};break;case"SpotLight":n={position:new B,direction:new B,color:new ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new B,color:new ae,distance:0,decay:0};break;case"HemisphereLight":n={direction:new B,skyColor:new ae,groundColor:new ae};break;case"RectAreaLight":n={color:new ae,position:new B,halfWidth:new B,halfHeight:new B};break}return e[t.id]=n,n}}}function hD(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var fD=0;function dD(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function pD(e){let t=new uD,n=hD(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new B);let s=new B,a=new ce,r=new ce;function o(c){let f=0,p=0,u=0;for(let P=0;P<9;P++)i.probe[P].set(0,0,0);let d=0,v=0,M=0,g=0,h=0,m=0,x=0,y=0,T=0,A=0,_=0,E=0,L=0,R=0;c.sort(dD);for(let P=0,U=c.length;P<U;P++){let C=c[P],F=C.color,k=C.intensity,V=C.distance,st=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===ir?st=C.shadow.map.texture:st=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)f+=F.r*k,p+=F.g*k,u+=F.b*k;else if(C.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(C.sh.coefficients[W],k);R++}else if(C.isSunLight){let W=t.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let tt=C.shadow,nt=n.get(C);nt.shadowIntensity=tt.intensity,nt.shadowBias=tt.bias,nt.shadowNormalBias=tt.normalBias,nt.shadowRadius=tt.radius,nt.shadowMapSize.copy(tt.mapSize).multiply(tt.getFrameExtents()),i.sunShadow[v]=nt,i.sunShadowMap[v]=st;let At=tt.getViewportCount();for(let Ft=0;Ft<At;Ft++)i.sunShadowMatrix[M+Ft]=tt.getMatrix(Ft),i.sunShadowCascade[M+Ft]=tt._cascadeData[Ft];M+=At,v++}i.sun[d]=W,d++}else if(C.isDirectionalLight){let W=t.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let tt=C.shadow,nt=n.get(C);nt.shadowIntensity=tt.intensity,nt.shadowBias=tt.bias,nt.shadowNormalBias=tt.normalBias,nt.shadowRadius=tt.radius,nt.shadowMapSize=tt.mapSize,i.directionalShadow[g]=nt,i.directionalShadowMap[g]=st,i.directionalShadowMatrix[g]=C.shadow.matrix,T++}i.directional[g]=W,g++}else if(C.isSpotLight){let W=t.get(C);W.position.setFromMatrixPosition(C.matrixWorld),W.color.copy(F).multiplyScalar(k),W.distance=V,W.coneCos=Math.cos(C.angle),W.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),W.decay=C.decay,i.spot[m]=W;let tt=C.shadow;if(C.map&&(i.spotLightMap[E]=C.map,E++,tt.updateMatrices(C),C.castShadow&&L++),i.spotLightMatrix[m]=tt.matrix,C.castShadow){let nt=n.get(C);nt.shadowIntensity=tt.intensity,nt.shadowBias=tt.bias,nt.shadowNormalBias=tt.normalBias,nt.shadowRadius=tt.radius,nt.shadowMapSize=tt.mapSize,i.spotShadow[m]=nt,i.spotShadowMap[m]=st,_++}m++}else if(C.isRectAreaLight){let W=t.get(C);W.color.copy(F).multiplyScalar(k),W.halfWidth.set(C.width*.5,0,0),W.halfHeight.set(0,C.height*.5,0),i.rectArea[x]=W,x++}else if(C.isPointLight){let W=t.get(C);if(W.color.copy(C.color).multiplyScalar(C.intensity),W.distance=C.distance,W.decay=C.decay,C.castShadow){let tt=C.shadow,nt=n.get(C);nt.shadowIntensity=tt.intensity,nt.shadowBias=tt.bias,nt.shadowNormalBias=tt.normalBias,nt.shadowRadius=tt.radius,nt.shadowMapSize=tt.mapSize,nt.shadowCameraNear=tt.camera.near,nt.shadowCameraFar=tt.camera.far,i.pointShadow[h]=nt,i.pointShadowMap[h]=st,i.pointShadowMatrix[h]=C.shadow.matrix,A++}i.point[h]=W,h++}else if(C.isHemisphereLight){let W=t.get(C);W.skyColor.copy(C.color).multiplyScalar(k),W.groundColor.copy(C.groundColor).multiplyScalar(k),i.hemi[y]=W,y++}}x>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=bt.LTC_FLOAT_1,i.rectAreaLTC2=bt.LTC_FLOAT_2):(i.rectAreaLTC1=bt.LTC_HALF_1,i.rectAreaLTC2=bt.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=p,i.ambient[2]=u;let O=i.hash;(O.sunLength!==d||O.directionalLength!==g||O.pointLength!==h||O.spotLength!==m||O.rectAreaLength!==x||O.hemiLength!==y||O.numSunShadows!==v||O.numDirectionalShadows!==T||O.numPointShadows!==A||O.numSpotShadows!==_||O.numSpotMaps!==E||O.numLightProbes!==R)&&(i.sun.length=d,i.directional.length=g,i.spot.length=m,i.rectArea.length=x,i.point.length=h,i.hemi.length=y,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+E-L,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=R,O.sunLength=d,O.directionalLength=g,O.pointLength=h,O.spotLength=m,O.rectAreaLength=x,O.hemiLength=y,O.numSunShadows=v,O.numDirectionalShadows=T,O.numPointShadows=A,O.numSpotShadows=_,O.numSpotMaps=E,O.numLightProbes=R,i.version=fD++)}function l(c,f){let p=0,u=0,d=0,v=0,M=0,g=0,h=f.matrixWorldInverse;for(let m=0,x=c.length;m<x;m++){let y=c[m];if(y.isSunLight){let T=i.sun[p];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(h),p++}else if(y.isDirectionalLight){let T=i.directional[u];T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(h),u++}else if(y.isSpotLight){let T=i.spot[v];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(h),T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(h),v++}else if(y.isRectAreaLight){let T=i.rectArea[M];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(h),r.identity(),a.copy(y.matrixWorld),a.premultiply(h),r.extractRotation(a),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(r),T.halfHeight.applyMatrix4(r),M++}else if(y.isPointLight){let T=i.point[d];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(h),d++}else if(y.isHemisphereLight){let T=i.hemi[g];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(h),g++}}}return{setup:o,setupView:l,state:i}}function aE(e){let t=new pD(e),n=[],i=[],s=[];function a(p){f.camera=p,n.length=0,i.length=0,s.length=0}function r(p){p.isLightProbeGrid?s.push(p):n.push(p)}function o(p){i.push(p)}function l(){t.setup(n),s.sort((p,u)=>p.priority-u.priority||p.id-u.id)}function c(p){t.setupView(n,p)}let f={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:f,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function mD(e){let t=new WeakMap;function n(s,a=0){let r=t.get(s),o;return r===void 0?(o=new aE(e),t.set(s,[o])):a>=r.length?(o=new aE(e),r.push(o)):o=r[a],o}function i(){t=new WeakMap}return{get:n,dispose:i}}var gD=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vD=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,_D=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],yD=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],rE=new ce,Mu=new B,Bv=new B;function xD(e,t,n){let i=new Ja,s=new Xt,a=new Xt,r=new We,o=new ld,l=new cd,c={},f=n.maxTextureSize,p={[er]:ii,[ii]:er,[si]:si},u=new di({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xt},radius:{value:4}},vertexShader:gD,fragmentShader:vD}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let v=new en;v.setAttribute("position",new Ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new De(v,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=du;let h=this.type;this.render=function(A,_,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;this.type===jb&&(Ht("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=du);let L=e.getRenderTarget(),R=e.getActiveCubeFace(),O=e.getActiveMipmapLevel(),P=e.state;P.setBlending(Fr),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let U=h!==this.type;U&&_.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(F=>F.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,F=A.length;C<F;C++){let k=A[C],V=k.shadow;if(V===void 0){Ht("WebGLShadowMap:",k,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let st=V.getFrameExtents();s.multiply(st),a.copy(V.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(a.x=Math.floor(f/st.x),s.x=a.x*st.x,V.mapSize.x=a.x),s.y>f&&(a.y=Math.floor(f/st.y),s.y=a.y*st.y,V.mapSize.y=a.y));let W=e.state.buffers.depth.getReversed();if(V.camera._reversedDepth=W,V.map===null||U===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===bl){if(k.isPointLight){Ht("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new qn(s.x,s.y,{format:ir,type:mi,minFilter:Rn,magFilter:Rn,generateMipmaps:!1}),V.map.texture.name=k.name+".shadowMap",V.map.depthTexture=new ia(s.x,s.y,Yi),V.map.depthTexture.name=k.name+".shadowMapDepth",V.map.depthTexture.format=ta,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=wn,V.map.depthTexture.magFilter=wn}else k.isPointLight?(V.map=new Eu(s.x),V.map.depthTexture=new nu(s.x,rs)):(V.map=new qn(s.x,s.y),V.map.depthTexture=new ia(s.x,s.y,rs)),V.map.depthTexture.name=k.name+".shadowMap",V.map.depthTexture.format=ta,this.type===du?(V.map.depthTexture.compareFunction=W?bv:Mv,V.map.depthTexture.minFilter=Rn,V.map.depthTexture.magFilter=Rn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=wn,V.map.depthTexture.magFilter=wn);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let tt=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();k.isPointLight!==!0&&V.updateMatrices(k,E);let nt=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:E.layers;for(let At=0;At<tt;At++){let Ft=V.getCamera(At);if(k.isPointLight){let Q=V.camera,ot=V.matrix,St=k.distance||Q.far;St!==Q.far&&(Q.far=St,Q.updateProjectionMatrix()),Mu.setFromMatrixPosition(k.matrixWorld),Q.position.copy(Mu),Bv.copy(Q.position),Bv.add(_D[At]),Q.up.copy(yD[At]),Q.lookAt(Bv),Q.updateMatrixWorld(),ot.makeTranslation(-Mu.x,-Mu.y,-Mu.z),rE.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),V._frustum.setFromProjectionMatrix(rE,Q.coordinateSystem,Q.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)e.setRenderTarget(V.map,At),e.clear();else{At===0&&(e.setRenderTarget(V.map),e.clear());let Q=V.getViewport(At);r.set(a.x*Q.x,a.y*Q.y,a.x*Q.z,a.y*Q.w),P.viewport(r)}i=V.getFrustum(At),y(_,E,Ft,k,nt,this.type)}V.isPointLightShadow!==!0&&this.type===bl&&m(V,E),V.needsUpdate=!1}h=this.type,g.needsUpdate=!1,e.setRenderTarget(L,R,O)};function m(A,_){let E=t.update(M);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null?A.mapPass=new qn(s.x,s.y,{format:ir,type:mi}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,e.setRenderTarget(A.mapPass),e.clear(),e.renderBufferDirect(_,null,E,u,M,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,e.setRenderTarget(A.map),e.clear(),e.renderBufferDirect(_,null,E,d,M,null)}function x(A,_,E,L){let R=null,O=E.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(O!==void 0)R=O;else if(R=E.isPointLight===!0?l:o,e.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let P=R.uuid,U=_.uuid,C=c[P];C===void 0&&(C={},c[P]=C);let F=C[U];F===void 0&&(F=R.clone(),C[U]=F,_.addEventListener("dispose",T)),R=F}if(R.visible=_.visible,R.wireframe=_.wireframe,L===bl?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:p[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,E.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let P=e.properties.get(R);P.light=E}return R}function y(A,_,E,L,R,O){if(A.visible===!1)return;if(A.layers.test(R)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&O===bl)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,A.matrixWorld);let C=t.update(A),F=A.material;if(Array.isArray(F)){let k=C.groups;for(let V=0,st=k.length;V<st;V++){let W=k[V],tt=F[W.materialIndex];if(tt&&tt.visible){let nt=x(A,tt,L,O);A.onBeforeShadow(e,A,_,E,C,nt,W),e.renderBufferDirect(E,null,C,nt,A,W),A.onAfterShadow(e,A,_,E,C,nt,W)}}}else if(F.visible){let k=x(A,F,L,O);A.onBeforeShadow(e,A,_,E,C,k,null),e.renderBufferDirect(E,null,C,k,A,null),A.onAfterShadow(e,A,_,E,C,k,null)}}let U=A.children;for(let C=0,F=U.length;C<F;C++)y(U[C],_,E,L,R,O)}function T(A){A.target.removeEventListener("dispose",T);for(let E in c){let L=c[E],R=A.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function SD(e,t){function n(){let N=!1,j=new We,q=null,gt=new We(0,0,0,0);return{setMask:function(dt){q!==dt&&!N&&(e.colorMask(dt,dt,dt,dt),q=dt)},setLocked:function(dt){N=dt},setClear:function(dt,mt,It,Jt,ht){ht===!0&&(dt*=Jt,mt*=Jt,It*=Jt),j.set(dt,mt,It,Jt),gt.equals(j)===!1&&(e.clearColor(dt,mt,It,Jt),gt.copy(j))},reset:function(){N=!1,q=null,gt.set(-1,0,0,0)}}}function i(){let N=!1,j=!1,q=null,gt=null,dt=null;return{setReversed:function(mt){if(j!==mt){let It=t.get("EXT_clip_control");mt?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT),j=mt;let Jt=dt;dt=null,this.setClear(Jt)}},getReversed:function(){return j},setTest:function(mt){mt?_t(e.DEPTH_TEST):zt(e.DEPTH_TEST)},setMask:function(mt){q!==mt&&!N&&(e.depthMask(mt),q=mt)},setFunc:function(mt){if(j&&(mt=D1[mt]),gt!==mt){switch(mt){case Wf:e.depthFunc(e.NEVER);break;case qf:e.depthFunc(e.ALWAYS);break;case Yf:e.depthFunc(e.LESS);break;case dl:e.depthFunc(e.LEQUAL);break;case Zf:e.depthFunc(e.EQUAL);break;case Jf:e.depthFunc(e.GEQUAL);break;case Kf:e.depthFunc(e.GREATER);break;case Qf:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}gt=mt}},setLocked:function(mt){N=mt},setClear:function(mt){dt!==mt&&(dt=mt,j&&(mt=1-mt),e.clearDepth(mt))},reset:function(){N=!1,q=null,gt=null,dt=null,j=!1}}}function s(){let N=!1,j=null,q=null,gt=null,dt=null,mt=null,It=null,Jt=null,ht=null;return{setTest:function(Pt){N||(Pt?_t(e.STENCIL_TEST):zt(e.STENCIL_TEST))},setMask:function(Pt){j!==Pt&&!N&&(e.stencilMask(Pt),j=Pt)},setFunc:function(Pt,Z,K){(q!==Pt||gt!==Z||dt!==K)&&(e.stencilFunc(Pt,Z,K),q=Pt,gt=Z,dt=K)},setOp:function(Pt,Z,K){(mt!==Pt||It!==Z||Jt!==K)&&(e.stencilOp(Pt,Z,K),mt=Pt,It=Z,Jt=K)},setLocked:function(Pt){N=Pt},setClear:function(Pt){ht!==Pt&&(e.clearStencil(Pt),ht=Pt)},reset:function(){N=!1,j=null,q=null,gt=null,dt=null,mt=null,It=null,Jt=null,ht=null}}}let a=new n,r=new i,o=new s,l={},c=new WeakMap,f={},p={},u={},d=new WeakMap,v=[],M=null,g=!1,h=null,m=null,x=null,y=null,T=null,A=null,_=null,E=new ae(0,0,0),L=0,R=!1,O=null,P=null,U=null,C=null,F=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,st=0,W=e.getParameter(e.VERSION);W.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(W)[1]),V=st>=1):W.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),V=st>=2);let tt=null,nt={},At=e.getParameter(e.SCISSOR_BOX),Ft=e.getParameter(e.VIEWPORT),Q=new We().fromArray(At),ot=new We().fromArray(Ft);function St(N,j,q,gt){let dt=new Uint8Array(4),mt=e.createTexture();e.bindTexture(N,mt),e.texParameteri(N,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(N,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let It=0;It<q;It++)N===e.TEXTURE_3D||N===e.TEXTURE_2D_ARRAY?e.texImage3D(j,0,e.RGBA,1,1,gt,0,e.RGBA,e.UNSIGNED_BYTE,dt):e.texImage2D(j+It,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,dt);return mt}let Ut={};Ut[e.TEXTURE_2D]=St(e.TEXTURE_2D,e.TEXTURE_2D,1),Ut[e.TEXTURE_CUBE_MAP]=St(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ut[e.TEXTURE_2D_ARRAY]=St(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Ut[e.TEXTURE_3D]=St(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),_t(e.DEPTH_TEST),r.setFunc(dl),dn(!1),_e(ev),_t(e.CULL_FACE),Fe(Fr);function _t(N){f[N]!==!0&&(e.enable(N),f[N]=!0)}function zt(N){f[N]!==!1&&(e.disable(N),f[N]=!1)}function pe(N,j){return u[N]!==j?(e.bindFramebuffer(N,j),u[N]=j,N===e.DRAW_FRAMEBUFFER&&(u[e.FRAMEBUFFER]=j),N===e.FRAMEBUFFER&&(u[e.DRAW_FRAMEBUFFER]=j),!0):!1}function Et(N,j){let q=v,gt=!1;if(N){q=d.get(j),q===void 0&&(q=[],d.set(j,q));let dt=N.textures;if(q.length!==dt.length||q[0]!==e.COLOR_ATTACHMENT0){for(let mt=0,It=dt.length;mt<It;mt++)q[mt]=e.COLOR_ATTACHMENT0+mt;q.length=dt.length,gt=!0}}else q[0]!==e.BACK&&(q[0]=e.BACK,gt=!0);gt&&e.drawBuffers(q)}function Kt(N){return M!==N?(e.useProgram(N),M=N,!0):!1}let oe={[Hr]:e.FUNC_ADD,[t1]:e.FUNC_SUBTRACT,[e1]:e.FUNC_REVERSE_SUBTRACT};oe[n1]=e.MIN,oe[i1]=e.MAX;let it={[s1]:e.ZERO,[a1]:e.ONE,[r1]:e.SRC_COLOR,[sv]:e.SRC_ALPHA,[f1]:e.SRC_ALPHA_SATURATE,[u1]:e.DST_COLOR,[l1]:e.DST_ALPHA,[o1]:e.ONE_MINUS_SRC_COLOR,[av]:e.ONE_MINUS_SRC_ALPHA,[h1]:e.ONE_MINUS_DST_COLOR,[c1]:e.ONE_MINUS_DST_ALPHA,[d1]:e.CONSTANT_COLOR,[p1]:e.ONE_MINUS_CONSTANT_COLOR,[m1]:e.CONSTANT_ALPHA,[g1]:e.ONE_MINUS_CONSTANT_ALPHA};function Fe(N,j,q,gt,dt,mt,It,Jt,ht,Pt){if(N===Fr){g===!0&&(zt(e.BLEND),g=!1);return}if(g===!1&&(_t(e.BLEND),g=!0),N!==$b){if(N!==h||Pt!==R){if((m!==Hr||T!==Hr)&&(e.blendEquation(e.FUNC_ADD),m=Hr,T=Hr),Pt)switch(N){case El:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case nr:e.blendFunc(e.ONE,e.ONE);break;case nv:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case iv:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Vt("WebGLState: Invalid blending: ",N);break}else switch(N){case El:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case nr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case nv:Vt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case iv:Vt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Vt("WebGLState: Invalid blending: ",N);break}x=null,y=null,A=null,_=null,E.set(0,0,0),L=0,h=N,R=Pt}return}dt=dt||j,mt=mt||q,It=It||gt,(j!==m||dt!==T)&&(e.blendEquationSeparate(oe[j],oe[dt]),m=j,T=dt),(q!==x||gt!==y||mt!==A||It!==_)&&(e.blendFuncSeparate(it[q],it[gt],it[mt],it[It]),x=q,y=gt,A=mt,_=It),(Jt.equals(E)===!1||ht!==L)&&(e.blendColor(Jt.r,Jt.g,Jt.b,ht),E.copy(Jt),L=ht),h=N,R=!1}function Le(N,j){N.side===si?zt(e.CULL_FACE):_t(e.CULL_FACE);let q=N.side===ii;j&&(q=!q),dn(q),N.blending===El&&N.transparent===!1?Fe(Fr):Fe(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),r.setFunc(N.depthFunc),r.setTest(N.depthTest),r.setMask(N.depthWrite),a.setMask(N.colorWrite);let gt=N.stencilWrite;o.setTest(gt),gt&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ye(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?_t(e.SAMPLE_ALPHA_TO_COVERAGE):zt(e.SAMPLE_ALPHA_TO_COVERAGE)}function dn(N){O!==N&&(N?e.frontFace(e.CW):e.frontFace(e.CCW),O=N)}function _e(N){N!==Kb?(_t(e.CULL_FACE),N!==P&&(N===ev?e.cullFace(e.BACK):N===Qb?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):zt(e.CULL_FACE),P=N}function qe(N){N!==U&&(V&&e.lineWidth(N),U=N)}function ye(N,j,q){N?(_t(e.POLYGON_OFFSET_FILL),(C!==j||F!==q)&&(C=j,F=q,r.getReversed()&&(j=-j,q=-q),e.polygonOffset(j,q))):zt(e.POLYGON_OFFSET_FILL)}function he(N){N?_t(e.SCISSOR_TEST):zt(e.SCISSOR_TEST)}function Ae(N){N===void 0&&(N=e.TEXTURE0+k-1),tt!==N&&(e.activeTexture(N),tt=N)}function pn(N,j,q){q===void 0&&(tt===null?q=e.TEXTURE0+k-1:q=tt);let gt=nt[q];gt===void 0&&(gt={type:void 0,texture:void 0},nt[q]=gt),(gt.type!==N||gt.texture!==j)&&(tt!==q&&(e.activeTexture(q),tt=q),e.bindTexture(N,j||Ut[N]),gt.type=N,gt.texture=j)}function I(){let N=nt[tt];N!==void 0&&N.type!==void 0&&(e.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function mn(){try{e.compressedTexImage2D(...arguments)}catch(N){Vt("WebGLState:",N)}}function le(){try{e.compressedTexImage3D(...arguments)}catch(N){Vt("WebGLState:",N)}}function fe(){try{e.texSubImage2D(...arguments)}catch(N){Vt("WebGLState:",N)}}function pt(){try{e.texSubImage3D(...arguments)}catch(N){Vt("WebGLState:",N)}}function xe(){try{e.compressedTexSubImage2D(...arguments)}catch(N){Vt("WebGLState:",N)}}function Ot(){try{e.compressedTexSubImage3D(...arguments)}catch(N){Vt("WebGLState:",N)}}function vt(){try{e.texStorage2D(...arguments)}catch(N){Vt("WebGLState:",N)}}function w(){try{e.texStorage3D(...arguments)}catch(N){Vt("WebGLState:",N)}}function S(){try{e.texImage2D(...arguments)}catch(N){Vt("WebGLState:",N)}}function z(){try{e.texImage3D(...arguments)}catch(N){Vt("WebGLState:",N)}}function at(N){return p[N]!==void 0?p[N]:e.getParameter(N)}function $(N,j){p[N]!==j&&(e.pixelStorei(N,j),p[N]=j)}function rt(N){Q.equals(N)===!1&&(e.scissor(N.x,N.y,N.z,N.w),Q.copy(N))}function ut(N){ot.equals(N)===!1&&(e.viewport(N.x,N.y,N.z,N.w),ot.copy(N))}function Y(N,j){let q=c.get(j);q===void 0&&(q=new WeakMap,c.set(j,q));let gt=q.get(N);gt===void 0&&(gt=e.getUniformBlockIndex(j,N.name),e.uniformBlockBinding(j,gt,gt),q.set(N,gt))}function J(N,j,q){let dt=c.get(j).get(N);l[dt]!==q&&(e.bindBufferBase(e.UNIFORM_BUFFER,dt,q),l[dt]=q)}function lt(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),f={},p={},tt=null,nt={},u={},l={},d=new WeakMap,v=[],M=null,g=!1,h=null,m=null,x=null,y=null,T=null,A=null,_=null,E=new ae(0,0,0),L=0,R=!1,O=null,P=null,U=null,C=null,F=null,Q.set(0,0,e.canvas.width,e.canvas.height),ot.set(0,0,e.canvas.width,e.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:_t,disable:zt,bindFramebuffer:pe,drawBuffers:Et,useProgram:Kt,setBlending:Fe,setMaterial:Le,setFlipSided:dn,setCullFace:_e,setLineWidth:qe,setPolygonOffset:ye,setScissorTest:he,activeTexture:Ae,bindTexture:pn,unbindTexture:I,compressedTexImage2D:mn,compressedTexImage3D:le,texImage2D:S,texImage3D:z,pixelStorei:$,getParameter:at,updateUBOMapping:Y,uniformBlockBinding:J,texStorage2D:vt,texStorage3D:w,texSubImage2D:fe,texSubImage3D:pt,compressedTexSubImage2D:xe,compressedTexSubImage3D:Ot,scissor:rt,viewport:ut,reset:lt}}function MD(e,t,n,i,s,a,r){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Xt,f=new WeakMap,p=new Set,u,d=new WeakMap,v=new Set,M=new FinalizationRegistry(w=>v.delete(w)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(w,S){return g?new OffscreenCanvas(w,S):ml("canvas")}function m(w,S,z){let at=1,$=vt(w);if(($.width>z||$.height>z)&&(at=z/Math.max($.width,$.height)),at<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let rt=Math.floor(at*$.width),ut=Math.floor(at*$.height);u===void 0&&(u=h(rt,ut));let Y=S?h(rt,ut):u;return Y.width=rt,Y.height=ut,Y.getContext("2d").drawImage(w,0,0,rt,ut),Ht("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+rt+"x"+ut+")."),Y}else return"data"in w&&Ht("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),w;return w}function x(w){return w.generateMipmaps}function y(w){e.generateMipmap(w)}function T(w){return w.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?e.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function A(w,S,z,at,$,rt=!1){if(w!==null){if(e[w]!==void 0)return e[w];Ht("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ut;at&&(ut=t.get("EXT_texture_norm16"),ut||Ht("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=S;if(S===e.RED&&(z===e.FLOAT&&(Y=e.R32F),z===e.HALF_FLOAT&&(Y=e.R16F),z===e.UNSIGNED_BYTE&&(Y=e.R8),z===e.UNSIGNED_SHORT&&ut&&(Y=ut.R16_EXT),z===e.SHORT&&ut&&(Y=ut.R16_SNORM_EXT)),S===e.RED_INTEGER&&(z===e.UNSIGNED_BYTE&&(Y=e.R8UI),z===e.UNSIGNED_SHORT&&(Y=e.R16UI),z===e.UNSIGNED_INT&&(Y=e.R32UI),z===e.BYTE&&(Y=e.R8I),z===e.SHORT&&(Y=e.R16I),z===e.INT&&(Y=e.R32I)),S===e.RG&&(z===e.FLOAT&&(Y=e.RG32F),z===e.HALF_FLOAT&&(Y=e.RG16F),z===e.UNSIGNED_BYTE&&(Y=e.RG8),z===e.UNSIGNED_SHORT&&ut&&(Y=ut.RG16_EXT),z===e.SHORT&&ut&&(Y=ut.RG16_SNORM_EXT)),S===e.RG_INTEGER&&(z===e.UNSIGNED_BYTE&&(Y=e.RG8UI),z===e.UNSIGNED_SHORT&&(Y=e.RG16UI),z===e.UNSIGNED_INT&&(Y=e.RG32UI),z===e.BYTE&&(Y=e.RG8I),z===e.SHORT&&(Y=e.RG16I),z===e.INT&&(Y=e.RG32I)),S===e.RGB_INTEGER&&(z===e.UNSIGNED_BYTE&&(Y=e.RGB8UI),z===e.UNSIGNED_SHORT&&(Y=e.RGB16UI),z===e.UNSIGNED_INT&&(Y=e.RGB32UI),z===e.BYTE&&(Y=e.RGB8I),z===e.SHORT&&(Y=e.RGB16I),z===e.INT&&(Y=e.RGB32I)),S===e.RGBA_INTEGER&&(z===e.UNSIGNED_BYTE&&(Y=e.RGBA8UI),z===e.UNSIGNED_SHORT&&(Y=e.RGBA16UI),z===e.UNSIGNED_INT&&(Y=e.RGBA32UI),z===e.BYTE&&(Y=e.RGBA8I),z===e.SHORT&&(Y=e.RGBA16I),z===e.INT&&(Y=e.RGBA32I)),S===e.RGB&&(z===e.UNSIGNED_SHORT&&ut&&(Y=ut.RGB16_EXT),z===e.SHORT&&ut&&(Y=ut.RGB16_SNORM_EXT),z===e.UNSIGNED_INT_5_9_9_9_REV&&(Y=e.RGB9_E5),z===e.UNSIGNED_INT_10F_11F_11F_REV&&(Y=e.R11F_G11F_B10F)),S===e.RGBA){let J=rt?Xc:se.getTransfer($);z===e.FLOAT&&(Y=e.RGBA32F),z===e.HALF_FLOAT&&(Y=e.RGBA16F),z===e.UNSIGNED_BYTE&&(Y=J===Me?e.SRGB8_ALPHA8:e.RGBA8),z===e.UNSIGNED_SHORT&&ut&&(Y=ut.RGBA16_EXT),z===e.SHORT&&ut&&(Y=ut.RGBA16_SNORM_EXT),z===e.UNSIGNED_SHORT_4_4_4_4&&(Y=e.RGBA4),z===e.UNSIGNED_SHORT_5_5_5_1&&(Y=e.RGB5_A1)}return(Y===e.R16F||Y===e.R32F||Y===e.RG16F||Y===e.RG32F||Y===e.RGBA16F||Y===e.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function _(w,S){let z;return w?S===null||S===rs||S===Vr?z=e.DEPTH24_STENCIL8:S===Yi?z=e.DEPTH32F_STENCIL8:S===Al&&(z=e.DEPTH24_STENCIL8,Ht("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===rs||S===Vr?z=e.DEPTH_COMPONENT24:S===Yi?z=e.DEPTH_COMPONENT32F:S===Al&&(z=e.DEPTH_COMPONENT16),z}function E(w,S){return x(w)===!0||w.isFramebufferTexture&&w.minFilter!==wn&&w.minFilter!==Rn?Math.log2(Math.max(S.width,S.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?S.mipmaps.length:1}function L(w){let S=new WeakRef(w);i.get(w).__ref=S,v.add(S),M.register(w,S,S)}function R(w){let S=i.get(w).__ref;S!==void 0&&(v.delete(S),M.unregister(S))}function O(w){U(w.target)}function P(w){C(w.target)}function U(w){w.removeEventListener("dispose",O),R(w),k(w),w.isVideoTexture&&f.delete(w),w.isHTMLTexture&&p.delete(w)}function C(w){w.removeEventListener("dispose",P),R(w),st(w)}function F(){for(let w of v){let S=w.deref();S!==void 0&&(S.isRenderTarget===!0?C(S):U(S))}v.clear(),p.clear()}function k(w){let S=i.get(w);if(S.__webglInit===void 0)return;let z=w.source,at=d.get(z);if(at){let $=at[S.__cacheKey];$.usedTimes--,$.usedTimes===0&&V(w),Object.keys(at).length===0&&d.delete(z)}i.remove(w)}function V(w){let S=i.get(w);e.deleteTexture(S.__webglTexture);let z=w.source,at=d.get(z);delete at[S.__cacheKey],r.memory.textures--}function st(w){let S=i.get(w);S.__depthDisposeCallback&&S.__depthDisposeCallback();let z=w.depthTexture;if(z&&z.renderTarget===w&&U(z),w.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(S.__webglFramebuffer[$]))for(let rt=0;rt<S.__webglFramebuffer[$].length;rt++)e.deleteFramebuffer(S.__webglFramebuffer[$][rt]);else e.deleteFramebuffer(S.__webglFramebuffer[$]);S.__webglDepthbuffer&&e.deleteRenderbuffer(S.__webglDepthbuffer[$])}else{if(Array.isArray(S.__webglFramebuffer))for(let $=0;$<S.__webglFramebuffer.length;$++)e.deleteFramebuffer(S.__webglFramebuffer[$]);else e.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&e.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&e.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let $=0;$<S.__webglColorRenderbuffer.length;$++)S.__webglColorRenderbuffer[$]&&e.deleteRenderbuffer(S.__webglColorRenderbuffer[$]);S.__webglDepthRenderbuffer&&e.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let at=w.textures;for(let $=0,rt=at.length;$<rt;$++){let ut=i.get(at[$]);ut.__webglTexture&&(e.deleteTexture(ut.__webglTexture),r.memory.textures--),i.remove(at[$])}i.remove(w)}let W=0;function tt(){W=0}function nt(){return W}function At(w){W=w}function Ft(){let w=W;return w>=s.maxTextures&&Ht("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,w}function Q(w){let S=[];return S.push(w.wrapS),S.push(w.wrapT),S.push(w.wrapR||0),S.push(w.magFilter),S.push(w.minFilter),S.push(w.anisotropy),S.push(w.internalFormat),S.push(w.format),S.push(w.type),S.push(w.generateMipmaps),S.push(w.mipmapsAutoUpdate),S.push(w.premultiplyAlpha),S.push(w.flipY),S.push(w.unpackAlignment),S.push(w.colorSpace),S.join()}function ot(w,S){let z=i.get(w);if(w.isVideoTexture&&xe(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&z.__version!==w.version){let at=w.image;if(at===null)Ht("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)Ht("WebGLRenderer: Texture marked for update but image is incomplete");else{Le(z,w,S);return}}else w.isExternalTexture&&(z.__webglTexture=w.sourceTexture?w.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,z.__webglTexture,e.TEXTURE0+S)}function St(w,S){let z=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&z.__version!==w.version){Le(z,w,S);return}else w.isExternalTexture&&(z.__webglTexture=w.sourceTexture?w.sourceTexture:null);n.bindTexture(e.TEXTURE_2D_ARRAY,z.__webglTexture,e.TEXTURE0+S)}function Ut(w,S){let z=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&z.__version!==w.version){Le(z,w,S);return}n.bindTexture(e.TEXTURE_3D,z.__webglTexture,e.TEXTURE0+S)}function _t(w,S){let z=i.get(w);if(w.version>0&&z.__version!==w.version){dn(z,w,S);return}n.bindTexture(e.TEXTURE_CUBE_MAP,z.__webglTexture,e.TEXTURE0+S)}let zt={[Ya]:e.REPEAT,[Xi]:e.CLAMP_TO_EDGE,[jf]:e.MIRRORED_REPEAT},pe={[wn]:e.NEAREST,[y1]:e.NEAREST_MIPMAP_NEAREST,[pu]:e.NEAREST_MIPMAP_LINEAR,[Rn]:e.LINEAR,[Td]:e.LINEAR_MIPMAP_NEAREST,[aa]:e.LINEAR_MIPMAP_LINEAR},Et={[b1]:e.NEVER,[Ev]:e.ALWAYS,[E1]:e.LESS,[Mv]:e.LEQUAL,[T1]:e.EQUAL,[bv]:e.GEQUAL,[A1]:e.GREATER,[w1]:e.NOTEQUAL};function Kt(w,S){if(S.type===Yi&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Rn||S.magFilter===Td||S.magFilter===pu||S.magFilter===aa||S.minFilter===Rn||S.minFilter===Td||S.minFilter===pu||S.minFilter===aa)&&Ht("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(w,e.TEXTURE_WRAP_S,zt[S.wrapS]),e.texParameteri(w,e.TEXTURE_WRAP_T,zt[S.wrapT]),(w===e.TEXTURE_3D||w===e.TEXTURE_2D_ARRAY)&&e.texParameteri(w,e.TEXTURE_WRAP_R,zt[S.wrapR]),e.texParameteri(w,e.TEXTURE_MAG_FILTER,pe[S.magFilter]),e.texParameteri(w,e.TEXTURE_MIN_FILTER,pe[S.minFilter]),S.compareFunction&&(e.texParameteri(w,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(w,e.TEXTURE_COMPARE_FUNC,Et[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===wn||S.minFilter!==pu&&S.minFilter!==aa||S.type===Yi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");e.texParameterf(w,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function oe(w,S){let z=!1;w.__webglInit===void 0&&(w.__webglInit=!0,S.addEventListener("dispose",O),L(S));let at=S.source,$=d.get(at);$===void 0&&($={},d.set(at,$));let rt=Q(S);if(rt!==w.__cacheKey){$[rt]===void 0&&($[rt]={texture:e.createTexture(),usedTimes:0},r.memory.textures++,z=!0),$[rt].usedTimes++;let ut=$[w.__cacheKey];ut!==void 0&&($[w.__cacheKey].usedTimes--,ut.usedTimes===0&&V(S)),w.__cacheKey=rt,w.__webglTexture=$[rt].texture}return z}function it(w,S,z){return Math.floor(Math.floor(w/z)/S)}function Fe(w,S,z,at){let rt=w.updateRanges;if(rt.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,S.width,S.height,z,at,S.data);else{rt.sort((N,j)=>N.start-j.start);let ut=0;for(let N=1;N<rt.length;N++){let j=rt[ut],q=rt[N],gt=j.start+j.count,dt=it(q.start,S.width,4),mt=it(j.start,S.width,4);q.start<=gt+1&&dt===mt&&it(q.start+q.count-1,S.width,4)===dt?j.count=Math.max(j.count,q.start+q.count-j.start):(++ut,rt[ut]=q)}rt.length=ut+1;let Y=n.getParameter(e.UNPACK_ROW_LENGTH),J=n.getParameter(e.UNPACK_SKIP_PIXELS),lt=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,S.width);for(let N=0,j=rt.length;N<j;N++){let q=rt[N],gt=Math.floor(q.start/4),dt=Math.ceil(q.count/4),mt=gt%S.width,It=Math.floor(gt/S.width),Jt=dt,ht=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,mt),n.pixelStorei(e.UNPACK_SKIP_ROWS,It),n.texSubImage2D(e.TEXTURE_2D,0,mt,It,Jt,ht,z,at,S.data)}w.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,Y),n.pixelStorei(e.UNPACK_SKIP_PIXELS,J),n.pixelStorei(e.UNPACK_SKIP_ROWS,lt)}}function Le(w,S,z){let at=e.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(at=e.TEXTURE_2D_ARRAY),S.isData3DTexture&&(at=e.TEXTURE_3D);let $=oe(w,S),rt=S.source;n.bindTexture(at,w.__webglTexture,e.TEXTURE0+z);let ut=i.get(rt);if(rt.version!==ut.__version||$===!0){if(n.activeTexture(e.TEXTURE0+z),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let ht=se.getPrimaries(se.workingColorSpace),Pt=S.colorSpace===oa?null:se.getPrimaries(S.colorSpace),Z=S.colorSpace===oa||ht===Pt?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z)}n.pixelStorei(e.UNPACK_ALIGNMENT,S.unpackAlignment);let J=m(S.image,!1,s.maxTextureSize);J=Ot(S,J);let lt=a.convert(S.format,S.colorSpace),N=a.convert(S.type),j=A(S.internalFormat,lt,N,S.normalized,S.colorSpace,S.isVideoTexture);Kt(at,S);let q,gt=S.mipmaps,dt=S.isVideoTexture!==!0,mt=ut.__version===void 0||$===!0,It=rt.dataReady,Jt=E(S,J);if(S.isDepthTexture)j=_(S.format===ra,S.type),mt&&(dt?n.texStorage2D(e.TEXTURE_2D,1,j,J.width,J.height):n.texImage2D(e.TEXTURE_2D,0,j,J.width,J.height,0,lt,N,null));else if(S.isDataTexture)if(gt.length>0){dt&&mt&&n.texStorage2D(e.TEXTURE_2D,Jt,j,gt[0].width,gt[0].height);for(let ht=0,Pt=gt.length;ht<Pt;ht++)q=gt[ht],dt?It&&n.texSubImage2D(e.TEXTURE_2D,ht,0,0,q.width,q.height,lt,N,q.data):n.texImage2D(e.TEXTURE_2D,ht,j,q.width,q.height,0,lt,N,q.data);S.generateMipmaps=!1}else dt?(mt&&n.texStorage2D(e.TEXTURE_2D,Jt,j,J.width,J.height),It&&Fe(S,J,lt,N)):n.texImage2D(e.TEXTURE_2D,0,j,J.width,J.height,0,lt,N,J.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){dt&&mt&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Jt,j,gt[0].width,gt[0].height,J.depth);for(let ht=0,Pt=gt.length;ht<Pt;ht++)if(q=gt[ht],S.format!==os)if(lt!==null)if(dt){if(It)if(S.layerUpdates.size>0){let Z=Nv(q.width,q.height,S.format,S.type);for(let K of S.layerUpdates){let ct=q.data.subarray(K*Z/q.data.BYTES_PER_ELEMENT,(K+1)*Z/q.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ht,0,0,K,q.width,q.height,1,lt,ct)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ht,0,0,0,q.width,q.height,J.depth,lt,q.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ht,j,q.width,q.height,J.depth,0,q.data,0,0);else Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?It&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,ht,0,0,0,q.width,q.height,J.depth,lt,N,q.data):n.texImage3D(e.TEXTURE_2D_ARRAY,ht,j,q.width,q.height,J.depth,0,lt,N,q.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{dt&&mt&&n.texStorage2D(e.TEXTURE_2D,Jt,j,gt[0].width,gt[0].height);for(let ht=0,Pt=gt.length;ht<Pt;ht++)q=gt[ht],S.format!==os?lt!==null?dt?It&&n.compressedTexSubImage2D(e.TEXTURE_2D,ht,0,0,q.width,q.height,lt,q.data):n.compressedTexImage2D(e.TEXTURE_2D,ht,j,q.width,q.height,0,q.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?It&&n.texSubImage2D(e.TEXTURE_2D,ht,0,0,q.width,q.height,lt,N,q.data):n.texImage2D(e.TEXTURE_2D,ht,j,q.width,q.height,0,lt,N,q.data)}else if(S.isDataArrayTexture)if(dt){if(mt&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Jt,j,J.width,J.height,J.depth),It)if(S.layerUpdates.size>0){let ht=Nv(J.width,J.height,S.format,S.type);for(let Pt of S.layerUpdates){let Z=J.data.subarray(Pt*ht/J.data.BYTES_PER_ELEMENT,(Pt+1)*ht/J.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Pt,J.width,J.height,1,lt,N,Z)}S.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,lt,N,J.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,j,J.width,J.height,J.depth,0,lt,N,J.data);else if(S.isData3DTexture)dt?(mt&&n.texStorage3D(e.TEXTURE_3D,Jt,j,J.width,J.height,J.depth),It&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,lt,N,J.data)):n.texImage3D(e.TEXTURE_3D,0,j,J.width,J.height,J.depth,0,lt,N,J.data);else if(S.isFramebufferTexture){if(mt)if(dt)n.texStorage2D(e.TEXTURE_2D,Jt,j,J.width,J.height);else{let ht=J.width,Pt=J.height;for(let Z=0;Z<Jt;Z++)n.texImage2D(e.TEXTURE_2D,Z,j,ht,Pt,0,lt,N,null),ht>>=1,Pt>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in e){let ht=e.canvas;if(ht.hasAttribute("layoutsubtree")||ht.setAttribute("layoutsubtree","true"),J.parentNode!==ht){ht.appendChild(J),p.add(S),ht.onpaint=Pt=>{let Z=Pt.changedElements;for(let K of p)Z.includes(K.image)&&(K.needsUpdate=!0)},ht.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,J);else{let Z=e.RGBA,K=e.RGBA,ct=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,Z,K,ct,J)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(gt.length>0){if(dt&&mt){let ht=vt(gt[0]);n.texStorage2D(e.TEXTURE_2D,Jt,j,ht.width,ht.height)}for(let ht=0,Pt=gt.length;ht<Pt;ht++)q=gt[ht],dt?It&&n.texSubImage2D(e.TEXTURE_2D,ht,0,0,lt,N,q):n.texImage2D(e.TEXTURE_2D,ht,j,lt,N,q);S.generateMipmaps=!1}else if(dt){if(mt){let ht=vt(J);n.texStorage2D(e.TEXTURE_2D,Jt,j,ht.width,ht.height)}It&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,lt,N,J)}else n.texImage2D(e.TEXTURE_2D,0,j,lt,N,J);x(S)&&S.mipmapsAutoUpdate===!0&&y(at),ut.__version=rt.version,S.onUpdate&&S.onUpdate(S)}w.__version=S.version}function dn(w,S,z){if(S.image.length!==6)return;let at=oe(w,S),$=S.source;n.bindTexture(e.TEXTURE_CUBE_MAP,w.__webglTexture,e.TEXTURE0+z);let rt=i.get($);if($.version!==rt.__version||at===!0){n.activeTexture(e.TEXTURE0+z);let ut=se.getPrimaries(se.workingColorSpace),Y=S.colorSpace===oa?null:se.getPrimaries(S.colorSpace),J=S.colorSpace===oa||ut===Y?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let lt=S.isCompressedTexture||S.image[0].isCompressedTexture,N=S.image[0]&&S.image[0].isDataTexture,j=[];for(let K=0;K<6;K++)!lt&&!N?j[K]=m(S.image[K],!0,s.maxCubemapSize):j[K]=N?S.image[K].image:S.image[K],j[K]=Ot(S,j[K]);let q=j[0],gt=a.convert(S.format,S.colorSpace),dt=a.convert(S.type),mt=A(S.internalFormat,gt,dt,S.normalized,S.colorSpace),It=S.isVideoTexture!==!0,Jt=rt.__version===void 0||at===!0,ht=$.dataReady,Pt=E(S,q);Kt(e.TEXTURE_CUBE_MAP,S);let Z;if(S.isDepthTexture){if(mt=_(S.format===ra,S.type),Jt)if(It)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,mt,q.width,q.height);else for(let K=0;K<6;K++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,mt,q.width,q.height,0,gt,dt,null)}else if(lt){It&&Jt&&n.texStorage2D(e.TEXTURE_CUBE_MAP,Pt,mt,q.width,q.height);for(let K=0;K<6;K++){Z=j[K].mipmaps;for(let ct=0;ct<Z.length;ct++){let Rt=Z[ct];S.format!==os?gt!==null?It?ht&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,ct,0,0,Rt.width,Rt.height,gt,Rt.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,ct,mt,Rt.width,Rt.height,0,Rt.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):It?ht&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,ct,0,0,Rt.width,Rt.height,gt,dt,Rt.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,ct,mt,Rt.width,Rt.height,0,gt,dt,Rt.data)}}}else{if(Z=S.mipmaps,It&&Jt){Z.length>0&&Pt++;let K=vt(j[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Pt,mt,K.width,K.height)}for(let K=0;K<6;K++)if(N){It?ht&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,j[K].width,j[K].height,gt,dt,j[K].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,mt,j[K].width,j[K].height,0,gt,dt,j[K].data);for(let ct=0;ct<Z.length;ct++){let Mt=Z[ct].image[K].image;It?ht&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,ct+1,0,0,Mt.width,Mt.height,gt,dt,Mt.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,ct+1,mt,Mt.width,Mt.height,0,gt,dt,Mt.data)}}else{It?ht&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,gt,dt,j[K]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,mt,gt,dt,j[K]);for(let ct=0;ct<Z.length;ct++){let Rt=Z[ct];It?ht&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,ct+1,0,0,gt,dt,Rt.image[K]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+K,ct+1,mt,gt,dt,Rt.image[K])}}}x(S)&&S.mipmapsAutoUpdate===!0&&y(e.TEXTURE_CUBE_MAP),rt.__version=$.version,S.onUpdate&&S.onUpdate(S)}w.__version=S.version}function _e(w,S,z,at,$,rt){let ut=a.convert(z.format,z.colorSpace),Y=a.convert(z.type),J=A(z.internalFormat,ut,Y,z.normalized,z.colorSpace),lt=i.get(S),N=i.get(z);if(N.__renderTarget=S,!lt.__hasExternalTextures){let j=Math.max(1,S.width>>rt),q=Math.max(1,S.height>>rt);$===e.TEXTURE_3D||$===e.TEXTURE_2D_ARRAY?n.texImage3D($,rt,J,j,q,S.depth,0,ut,Y,null):n.texImage2D($,rt,J,j,q,0,ut,Y,null)}n.bindFramebuffer(e.FRAMEBUFFER,w),pt(S)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,at,$,N.__webglTexture,0,fe(S)):($===e.TEXTURE_2D||$>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,at,$,N.__webglTexture,rt),n.bindFramebuffer(e.FRAMEBUFFER,null)}function qe(w,S,z){if(e.bindRenderbuffer(e.RENDERBUFFER,w),S.depthBuffer){let at=S.depthTexture,$=at&&at.isDepthTexture?at.type:null,rt=_(S.stencilBuffer,$),ut=S.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;pt(S)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,fe(S),rt,S.width,S.height):z?e.renderbufferStorageMultisample(e.RENDERBUFFER,fe(S),rt,S.width,S.height):e.renderbufferStorage(e.RENDERBUFFER,rt,S.width,S.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,ut,e.RENDERBUFFER,w)}else{let at=S.textures;for(let $=0;$<at.length;$++){let rt=at[$],ut=a.convert(rt.format,rt.colorSpace),Y=a.convert(rt.type),J=A(rt.internalFormat,ut,Y,rt.normalized,rt.colorSpace);pt(S)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,fe(S),J,S.width,S.height):z?e.renderbufferStorageMultisample(e.RENDERBUFFER,fe(S),J,S.width,S.height):e.renderbufferStorage(e.RENDERBUFFER,J,S.width,S.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ye(w,S,z){let at=S.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,w),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=i.get(S.depthTexture);$.__renderTarget=S;let rt=at?S.depthTexture.image[0]:S.depthTexture.image;(!$.__webglTexture||rt.width!==S.width||rt.height!==S.height)&&(rt.width=S.width,rt.height=S.height,S.depthTexture.needsUpdate=!0),at?_t(S.depthTexture,0):ot(S.depthTexture,0);let ut=$.__webglTexture,Y=fe(S),J=at?e.TEXTURE_CUBE_MAP_POSITIVE_X+z:e.TEXTURE_2D,lt=S.depthTexture.format===ra?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(S.depthTexture.format===ta)pt(S)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,lt,J,ut,0,Y):e.framebufferTexture2D(e.FRAMEBUFFER,lt,J,ut,0);else if(S.depthTexture.format===ra)pt(S)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,lt,J,ut,0,Y):e.framebufferTexture2D(e.FRAMEBUFFER,lt,J,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function he(w){let S=i.get(w),z=w.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==w.depthTexture){let at=w.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),at){let $=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,at.removeEventListener("dispose",$)};at.addEventListener("dispose",$),S.__depthDisposeCallback=$}S.__boundDepthTexture=at}if(w.depthTexture&&!S.__autoAllocateDepthBuffer)if(z)for(let at=0;at<6;at++)ye(S.__webglFramebuffer[at],w,at);else w.texture.mipmaps.length>0?ye(S.__webglFramebuffer[0],w,0):ye(S.__webglFramebuffer,w,0);else if(z){S.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(n.bindFramebuffer(e.FRAMEBUFFER,S.__webglFramebuffer[at]),S.__webglDepthbuffer[at]===void 0)S.__webglDepthbuffer[at]=e.createRenderbuffer(),qe(S.__webglDepthbuffer[at],w,!1);else{let $=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,rt=S.__webglDepthbuffer[at];e.bindRenderbuffer(e.RENDERBUFFER,rt),e.framebufferRenderbuffer(e.FRAMEBUFFER,$,e.RENDERBUFFER,rt)}}else if(w.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,S.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=e.createRenderbuffer(),qe(S.__webglDepthbuffer,w,!1);else{let $=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,rt=S.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,rt),e.framebufferRenderbuffer(e.FRAMEBUFFER,$,e.RENDERBUFFER,rt)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ae(w,S,z){let at=i.get(w);S!==void 0&&_e(at.__webglFramebuffer,w,w.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),z!==void 0&&he(w)}function pn(w){let S=w.texture,z=i.get(w),at=i.get(S);w.addEventListener("dispose",P),L(w);let $=w.textures,rt=w.isWebGLCubeRenderTarget===!0,ut=$.length>1;if(ut||(at.__webglTexture===void 0&&(at.__webglTexture=e.createTexture()),at.__version=S.version,r.memory.textures++),rt){z.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(S.mipmaps.length>0){z.__webglFramebuffer[Y]=[];for(let J=0;J<S.mipmaps.length;J++)z.__webglFramebuffer[Y][J]=e.createFramebuffer()}else z.__webglFramebuffer[Y]=e.createFramebuffer()}else{if(S.mipmaps.length>0){z.__webglFramebuffer=[];for(let Y=0;Y<S.mipmaps.length;Y++)z.__webglFramebuffer[Y]=e.createFramebuffer()}else z.__webglFramebuffer=e.createFramebuffer();if(ut)for(let Y=0,J=$.length;Y<J;Y++){let lt=i.get($[Y]);lt.__webglTexture===void 0&&(lt.__webglTexture=e.createTexture(),r.memory.textures++)}if(w.samples>0&&pt(w)===!1){z.__webglMultisampledFramebuffer=e.createFramebuffer(),z.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let Y=0;Y<$.length;Y++){let J=$[Y];z.__webglColorRenderbuffer[Y]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,z.__webglColorRenderbuffer[Y]);let lt=a.convert(J.format,J.colorSpace),N=a.convert(J.type),j=A(J.internalFormat,lt,N,J.normalized,J.colorSpace,w.isXRRenderTarget===!0),q=fe(w);e.renderbufferStorageMultisample(e.RENDERBUFFER,q,j,w.width,w.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Y,e.RENDERBUFFER,z.__webglColorRenderbuffer[Y])}e.bindRenderbuffer(e.RENDERBUFFER,null),w.depthBuffer&&(z.__webglDepthRenderbuffer=e.createRenderbuffer(),qe(z.__webglDepthRenderbuffer,w,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(rt){n.bindTexture(e.TEXTURE_CUBE_MAP,at.__webglTexture),Kt(e.TEXTURE_CUBE_MAP,S);for(let Y=0;Y<6;Y++)if(S.mipmaps.length>0)for(let J=0;J<S.mipmaps.length;J++)_e(z.__webglFramebuffer[Y][J],w,S,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,J);else _e(z.__webglFramebuffer[Y],w,S,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);x(S)?y(e.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),n.unbindTexture()}else if(ut){for(let Y=0,J=$.length;Y<J;Y++){let lt=$[Y],N=i.get(lt),j=e.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(j=w.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(j,N.__webglTexture),Kt(j,lt),_e(z.__webglFramebuffer,w,lt,e.COLOR_ATTACHMENT0+Y,j,0),x(lt)&&y(j)}n.unbindTexture()}else{let Y=e.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(Y=w.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(Y,at.__webglTexture),Kt(Y,S),S.mipmaps.length>0)for(let J=0;J<S.mipmaps.length;J++)_e(z.__webglFramebuffer[J],w,S,e.COLOR_ATTACHMENT0,Y,J);else _e(z.__webglFramebuffer,w,S,e.COLOR_ATTACHMENT0,Y,0);x(S)?y(Y):S.mipmaps.length>0&&e.texParameteri(Y,e.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),n.unbindTexture()}w.depthBuffer&&he(w)}function I(w){let S=w.textures;for(let z=0,at=S.length;z<at;z++){let $=S[z];if(x($)&&$.mipmapsAutoUpdate===!0){let rt=T(w),ut=i.get($).__webglTexture;n.bindTexture(rt,ut),y(rt),n.unbindTexture()}}}let mn=[];function le(w){if(w.samples>0){if(pt(w)===!1){let S=w.textures,z=w.width,at=w.height,$=e.COLOR_BUFFER_BIT,rt=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ut=i.get(w),Y=S.length>1;if(Y)for(let lt=0;lt<S.length;lt++)n.bindFramebuffer(e.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+lt,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,ut.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+lt,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let lt=0;lt<S.length;lt++){if(w.resolveDepthBuffer&&(w.depthBuffer&&($|=e.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&($|=e.STENCIL_BUFFER_BIT)),Y){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ut.__webglColorRenderbuffer[lt]);let N=i.get(S[lt]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,N,0)}e.blitFramebuffer(0,0,z,at,0,0,z,at,$,e.NEAREST),l===!0&&(mn.length=0,mn.push(e.COLOR_ATTACHMENT0+lt),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&mn.push(rt),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,mn))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),Y)for(let lt=0;lt<S.length;lt++){n.bindFramebuffer(e.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+lt,e.RENDERBUFFER,ut.__webglColorRenderbuffer[lt]);let N=i.get(S[lt]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,ut.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+lt,e.TEXTURE_2D,N,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let S=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[S])}}}function fe(w){return Math.min(s.maxSamples,w.samples)}function pt(w){let S=i.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function xe(w){let S=r.render.frame;f.get(w)!==S&&(f.set(w,S),w.update())}function Ot(w,S){let z=w.colorSpace,at=w.format,$=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||z!==kc&&z!==oa&&(se.getTransfer(z)===Me?(at!==os||$!==pi)&&Ht("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Vt("WebGLTextures: Unsupported texture color space:",z)),S}function vt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=Ft,this.resetTextureUnits=tt,this.getTextureUnits=nt,this.setTextureUnits=At,this.setTexture2D=ot,this.setTexture2DArray=St,this.setTexture3D=Ut,this.setTextureCube=_t,this.rebindTextures=Ae,this.setupRenderTarget=pn,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=pt,this.dispose=F}function bD(e,t){function n(i,s=oa){let a,r=se.getTransfer(s);if(i===pi)return e.UNSIGNED_BYTE;if(i===wd)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Rd)return e.UNSIGNED_SHORT_5_5_5_1;if(i===vv)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===_v)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===mv)return e.BYTE;if(i===gv)return e.SHORT;if(i===Al)return e.UNSIGNED_SHORT;if(i===Ad)return e.INT;if(i===rs)return e.UNSIGNED_INT;if(i===Yi)return e.FLOAT;if(i===mi)return e.HALF_FLOAT;if(i===yv)return e.ALPHA;if(i===xv)return e.RGB;if(i===os)return e.RGBA;if(i===ta)return e.DEPTH_COMPONENT;if(i===ra)return e.DEPTH_STENCIL;if(i===Cd)return e.RED;if(i===Nd)return e.RED_INTEGER;if(i===ir)return e.RG;if(i===Dd)return e.RG_INTEGER;if(i===Ld)return e.RGBA_INTEGER;if(i===mu||i===gu||i===vu||i===_u)if(r===Me)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===mu)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===gu)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===vu)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===_u)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===mu)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===gu)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===vu)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===_u)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ud||i===Od||i===Id||i===Pd)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Ud)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Od)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Id)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Pd)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Bd||i===zd||i===Fd||i===Hd||i===Gd||i===yu||i===Vd)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Bd||i===zd)return r===Me?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Fd)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===Hd)return a.COMPRESSED_R11_EAC;if(i===Gd)return a.COMPRESSED_SIGNED_R11_EAC;if(i===yu)return a.COMPRESSED_RG11_EAC;if(i===Vd)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===kd||i===Xd||i===Wd||i===qd||i===Yd||i===Zd||i===Jd||i===Kd||i===Qd||i===jd||i===$d||i===tp||i===ep||i===np)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===kd)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Xd)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Wd)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===qd)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Yd)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Zd)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Jd)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Kd)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Qd)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===jd)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===$d)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===tp)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ep)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===np)return r===Me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ip||i===sp||i===ap)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===ip)return r===Me?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===sp)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ap)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===rp||i===op||i===xu||i===lp)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===rp)return a.COMPRESSED_RED_RGTC1_EXT;if(i===op)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===xu)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===lp)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Vr?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}var ED=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,TD=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Xv=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){let i=new iu(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,i=new di({vertexShader:ED,fragmentShader:TD,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new De(new au(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wv=class extends Es{constructor(t,n){super();let i=this,s=null,a=1,r=null,o="local-floor",l=1,c=null,f=null,p=null,u=null,d=null,v=null,M=typeof XRWebGLBinding<"u",g=new Xv,h={},m=n.getContextAttributes(),x=null,y=null,T=[],A=[],_=new Xt,E=null,L=null,R=new ni;R.viewport=new We;let O=new ni;O.viewport=new We;let P=[R,O],U=new Sd,C=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ot=T[Q];return ot===void 0&&(ot=new _l,T[Q]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(Q){let ot=T[Q];return ot===void 0&&(ot=new _l,T[Q]=ot),ot.getGripSpace()},this.getHand=function(Q){let ot=T[Q];return ot===void 0&&(ot=new _l,T[Q]=ot),ot.getHandSpace()};function k(Q){let ot=A.indexOf(Q.inputSource);if(ot===-1)return;let St=T[ot];St!==void 0&&(St.update(Q.inputSource,Q.frame,c||r),St.dispatchEvent({type:Q.type,data:Q.inputSource}))}function V(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",st);for(let Q=0;Q<T.length;Q++){let ot=A[Q];ot!==null&&(A[Q]=null,T[Q].disconnect(ot))}C=null,F=null,g.reset();for(let Q in h)delete h[Q];if(t.setRenderTarget(x),d=null,u=null,p=null,s=null,y=null,Ft.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(_.width,_.height,!1),L!==null){let Q=L.camera;Q.fov=L.fov,Q.zoom=L.zoom,Q.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){a=Q,i.isPresenting===!0&&Ht("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,i.isPresenting===!0&&Ht("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return p===null&&M&&(p=new XRWebGLBinding(s,n)),p},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(x=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",V),s.addEventListener("inputsourceschange",st),m.xrCompatible!==!0&&await n.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(_),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,Ut=null,_t=null;m.depth&&(_t=m.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,St=m.stencil?ra:ta,Ut=m.stencil?Vr:rs);let zt={colorFormat:n.RGBA8,depthFormat:_t,scaleFactor:a};p=this.getBinding(),u=p.createProjectionLayer(zt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new qn(u.textureWidth,u.textureHeight,{format:os,type:pi,depthTexture:new ia(u.textureWidth,u.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let St={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(s,n,St),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new qn(d.framebufferWidth,d.framebufferHeight,{format:os,type:pi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),Ft.setContext(s),Ft.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function st(Q){for(let ot=0;ot<Q.removed.length;ot++){let St=Q.removed[ot],Ut=A.indexOf(St);Ut>=0&&(A[Ut]=null,T[Ut].disconnect(St))}for(let ot=0;ot<Q.added.length;ot++){let St=Q.added[ot],Ut=A.indexOf(St);if(Ut===-1){for(let zt=0;zt<T.length;zt++)if(zt>=A.length){A.push(St),Ut=zt;break}else if(A[zt]===null){A[zt]=St,Ut=zt;break}if(Ut===-1)break}let _t=T[Ut];_t&&_t.connect(St)}}function W(Q,ot){ot===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ot.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let ot=Q.near,St=Q.far;g.texture!==null&&(g.depthNear>0&&(ot=g.depthNear),g.depthFar>0&&(St=g.depthFar)),U.near=O.near=R.near=ot,U.far=O.far=R.far=St,(C!==U.near||F!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),C=U.near,F=U.far),U.layers.mask=Q.layers.mask|6,R.layers.mask=U.layers.mask&-5,O.layers.mask=U.layers.mask&-3;let Ut=Q.parent,_t=U.cameras;W(U,Ut);for(let zt=0;zt<_t.length;zt++)W(_t[zt],Ut);U.projectionMatrix.copy(R.projectionMatrix),U.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&Q.isPerspectiveCamera&&(L={camera:Q,fov:Q.fov,zoom:Q.zoom}),tt(Q,U,Ut)};function tt(Q,ot,St){St===null?Q.matrix.copy(ot.matrixWorld):(Q.matrix.copy(St.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ot.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ot.projectionMatrix),Q.projectionMatrixInverse.copy(ot.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=td*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(Q){l=Q,u!==null&&(u.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)},this.getCameraTexture=function(Q){return h[Q]};let nt=null;function At(Q,ot){if(f=ot.getViewerPose(c||r),v=ot,f!==null){let St=f.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let Ut=!1;St.length!==U.cameras.length&&(U.cameras.length=0,Ut=!0);for(let Et=0;Et<St.length;Et++){let Kt=St[Et],oe=null;if(d!==null)oe=d.getViewport(Kt);else{let Fe=p.getViewSubImage(u,Kt);oe=Fe.viewport,Et===0&&(t.setRenderTargetTextures(y,Fe.colorTexture,Fe.depthStencilTexture),t.setRenderTarget(y))}let it=P[Et];it===void 0&&(it=new ni,it.layers.enable(Et),it.viewport=new We,P[Et]=it),it.matrix.fromArray(Kt.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(Kt.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(oe.x,oe.y,oe.width,oe.height),Et===0&&(U.matrix.copy(it.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ut===!0&&U.cameras.push(it)}let _t=s.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){p=i.getBinding();let Et=p.getDepthInformation(St[0]);Et&&Et.isValid&&Et.texture&&g.init(Et,s.renderState)}if(_t&&_t.includes("camera-access")&&M){t.state.unbindTexture(),p=i.getBinding();for(let Et=0;Et<St.length;Et++){let Kt=St[Et].camera;if(Kt){let oe=h[Kt];oe||(oe=new iu,h[Kt]=oe);let it=p.getCameraImage(Kt);oe.sourceTexture=it}}}}for(let St=0;St<T.length;St++){let Ut=A[St],_t=T[St];Ut!==null&&_t!==void 0&&_t.update(Ut,ot,c||r)}nt&&nt(Q,ot),ot.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ot}),v=null}let Ft=new oE;Ft.setAnimationLoop(At),this.setAnimationLoop=function(Q){nt=Q},this.dispose=function(){}}},AD=new ce,vE=new kt;vE.set(-1,0,0,0,1,0,0,0,1);function wD(e,t){function n(g,h){g.matrixAutoUpdate===!0&&g.updateMatrix(),h.value.copy(g.matrix)}function i(g,h){h.color.getRGB(g.fogColor.value,wv(e)),h.isFog?(g.fogNear.value=h.near,g.fogFar.value=h.far):h.isFogExp2&&(g.fogDensity.value=h.density)}function s(g,h,m,x,y){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?a(g,h):h.isMeshLambertMaterial?(a(g,h),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(a(g,h),p(g,h)):h.isMeshPhongMaterial?(a(g,h),f(g,h),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(a(g,h),u(g,h),h.isMeshPhysicalMaterial&&d(g,h,y)):h.isMeshMatcapMaterial?(a(g,h),v(g,h)):h.isMeshDepthMaterial?a(g,h):h.isMeshDistanceMaterial?(a(g,h),M(g,h)):h.isMeshNormalMaterial?a(g,h):h.isLineBasicMaterial?(r(g,h),h.isLineDashedMaterial&&o(g,h)):h.isPointsMaterial?l(g,h,m,x):h.isSpriteMaterial?c(g,h):h.isShadowMaterial?(g.color.value.copy(h.color),g.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function a(g,h){g.opacity.value=h.opacity,h.color&&g.diffuse.value.copy(h.color),h.emissive&&g.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(g.map.value=h.map,n(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,n(h.alphaMap,g.alphaMapTransform)),h.bumpMap&&(g.bumpMap.value=h.bumpMap,n(h.bumpMap,g.bumpMapTransform),g.bumpScale.value=h.bumpScale,h.side===ii&&(g.bumpScale.value*=-1)),h.normalMap&&(g.normalMap.value=h.normalMap,n(h.normalMap,g.normalMapTransform),g.normalScale.value.copy(h.normalScale),h.side===ii&&g.normalScale.value.negate()),h.displacementMap&&(g.displacementMap.value=h.displacementMap,n(h.displacementMap,g.displacementMapTransform),g.displacementScale.value=h.displacementScale,g.displacementBias.value=h.displacementBias),h.emissiveMap&&(g.emissiveMap.value=h.emissiveMap,n(h.emissiveMap,g.emissiveMapTransform)),h.specularMap&&(g.specularMap.value=h.specularMap,n(h.specularMap,g.specularMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest);let m=t.get(h),x=m.envMap,y=m.envMapRotation;x&&(g.envMap.value=x,g.envMapRotation.value.setFromMatrix4(AD.makeRotationFromEuler(y)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(vE),g.reflectivity.value=h.reflectivity,g.ior.value=h.ior,g.refractionRatio.value=h.refractionRatio),h.lightMap&&(g.lightMap.value=h.lightMap,g.lightMapIntensity.value=h.lightMapIntensity,n(h.lightMap,g.lightMapTransform)),h.aoMap&&(g.aoMap.value=h.aoMap,g.aoMapIntensity.value=h.aoMapIntensity,n(h.aoMap,g.aoMapTransform))}function r(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,h.map&&(g.map.value=h.map,n(h.map,g.mapTransform))}function o(g,h){g.dashSize.value=h.dashSize,g.totalSize.value=h.dashSize+h.gapSize,g.scale.value=h.scale}function l(g,h,m,x){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.size.value=h.size*m,g.scale.value=x*.5,h.map&&(g.map.value=h.map,n(h.map,g.uvTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,n(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function c(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.rotation.value=h.rotation,h.map&&(g.map.value=h.map,n(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,n(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function f(g,h){g.specular.value.copy(h.specular),g.shininess.value=Math.max(h.shininess,1e-4)}function p(g,h){h.gradientMap&&(g.gradientMap.value=h.gradientMap)}function u(g,h){g.metalness.value=h.metalness,h.metalnessMap&&(g.metalnessMap.value=h.metalnessMap,n(h.metalnessMap,g.metalnessMapTransform)),g.roughness.value=h.roughness,h.roughnessMap&&(g.roughnessMap.value=h.roughnessMap,n(h.roughnessMap,g.roughnessMapTransform)),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)}function d(g,h,m){g.ior.value=h.ior,h.diffuseRoughness>0&&(g.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=h.diffuseRoughnessMap,n(h.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),h.sheen>0&&(g.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),g.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(g.sheenColorMap.value=h.sheenColorMap,n(h.sheenColorMap,g.sheenColorMapTransform)),h.sheenRoughnessMap&&(g.sheenRoughnessMap.value=h.sheenRoughnessMap,n(h.sheenRoughnessMap,g.sheenRoughnessMapTransform))),h.clearcoat>0&&(g.clearcoat.value=h.clearcoat,g.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(g.clearcoatMap.value=h.clearcoatMap,n(h.clearcoatMap,g.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,n(h.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(g.clearcoatNormalMap.value=h.clearcoatNormalMap,n(h.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===ii&&g.clearcoatNormalScale.value.negate())),h.dispersion>0&&(g.dispersion.value=h.dispersion),h.retroreflectivity>0&&(g.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(g.iridescence.value=h.iridescence,g.iridescenceIOR.value=h.iridescenceIOR,g.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(g.iridescenceMap.value=h.iridescenceMap,n(h.iridescenceMap,g.iridescenceMapTransform)),h.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=h.iridescenceThicknessMap,n(h.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),h.transmission>0&&(g.transmission.value=h.transmission,g.transmissionSamplerMap.value=m.texture,g.transmissionSamplerSize.value.set(m.width,m.height),h.transmissionMap&&(g.transmissionMap.value=h.transmissionMap,n(h.transmissionMap,g.transmissionMapTransform)),g.thickness.value=h.thickness,h.thicknessMap&&(g.thicknessMap.value=h.thicknessMap,n(h.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=h.attenuationDistance,g.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(g.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(g.anisotropyMap.value=h.anisotropyMap,n(h.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=h.specularIntensity,g.specularColor.value.copy(h.specularColor),h.specularColorMap&&(g.specularColorMap.value=h.specularColorMap,n(h.specularColorMap,g.specularColorMapTransform)),h.specularIntensityMap&&(g.specularIntensityMap.value=h.specularIntensityMap,n(h.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,h){h.matcap&&(g.matcap.value=h.matcap)}function M(g,h){let m=t.get(h).light;g.referencePosition.value.setFromMatrixPosition(m.matrixWorld),g.nearDistance.value=m.shadow.camera.near,g.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function RD(e,t,n,i){let s={},a={};function r(m,x){let y=x.program;i.uniformBlockBinding(m,y,s[m.id])}function o(m,x){let y=s[m.id];y===void 0&&(v(m),y=l(m),s[m.id]=y,m.addEventListener("dispose",g));let T=x.program;i.updateUBOMapping(m,T);let A=t.render.frame;a[m.id]!==A&&(c(m),a[m.id]=A)}function l(m){let x=e.createBuffer(),y=m.__size,T=m.usage;return e.bindBuffer(e.UNIFORM_BUFFER,x),e.bufferData(e.UNIFORM_BUFFER,y,T),e.bindBuffer(e.UNIFORM_BUFFER,null),x}function c(m){let x=s[m.id],y=m.uniforms,T=m.__cache;e.bindBuffer(e.UNIFORM_BUFFER,x);for(let A=0,_=y.length;A<_;A++){let E=y[A];if(Array.isArray(E))for(let L=0,R=E.length;L<R;L++)f(E[L],A,L,T);else f(E,A,0,T)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function f(m,x,y,T){if(u(m,x,y,T)===!0){let A=m.__offset,_=m.value;if(Array.isArray(_)){let E=0;for(let L=0;L<_.length;L++){let R=_[L],O=M(R,!0);p(R,m.__data,E),E+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else p(_,m.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,A,m.__data)}}function p(m,x,y){typeof m=="number"||typeof m=="boolean"?x[y]=m:m.isMatrix3?(x[y]=m.elements[0],x[y+1]=m.elements[1],x[y+2]=m.elements[2],x[y+3]=0,x[y+4]=m.elements[3],x[y+5]=m.elements[4],x[y+6]=m.elements[5],x[y+7]=0,x[y+8]=m.elements[6],x[y+9]=m.elements[7],x[y+10]=m.elements[8],x[y+11]=0):ArrayBuffer.isView(m)?x.set(m.subarray(0,x.length-y),y):m.toArray(x,y)}function u(m,x,y,T){let A=m.value,_=x+"_"+y;if(Array.isArray(A)){T[_]===void 0&&(T[_]=[]);let E=T[_],L=!1;for(let R=0;R<A.length;R++)d(A[R],E,R)===!0&&(L=!0);return L}return d(A,T,_)}function d(m,x,y){if(x[y]===void 0)return typeof m=="number"||typeof m=="boolean"?x[y]=m:ArrayBuffer.isView(m)?x[y]=m.slice():x[y]=m.clone(),!0;{let T=x[y];if(typeof m=="number"||typeof m=="boolean"){if(T!==m)return x[y]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(T.equals(m)===!1)return T.copy(m),!0}}return!1}function v(m){let x=m.uniforms,y=0,T=16;for(let _=0,E=x.length;_<E;_++){let L=Array.isArray(x[_])?x[_]:[x[_]];for(let R=0,O=L.length;R<O;R++){let P=L[R],U=Array.isArray(P.value)?P.value:[P.value],C=Array.isArray(x[_])||Array.isArray(P.value),F=y;for(let V=0,st=U.length;V<st;V++){let W=U[V],tt=M(W,C),nt=y%T,At=nt%tt.boundary,Ft=nt+At;y+=At,Ft!==0&&T-Ft<tt.storage&&(y+=T-Ft),V===0&&(F=y),y+=tt.storage}let k=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new k((y-F)/Float32Array.BYTES_PER_ELEMENT),P.__offset=F}}let A=y%T;return A>0&&(y+=T-A),m.__size=y,m.__cache={},this}function M(m,x){let y={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(y.boundary=4,y.storage=4):m.isVector2?(y.boundary=8,y.storage=8):m.isVector3||m.isColor?(y.boundary=16,y.storage=12):m.isVector4?(y.boundary=16,y.storage=16):m.isMatrix3?(y.boundary=16,y.storage=48):m.isMatrix4?(y.boundary=16,y.storage=64):m.isTexture?Ht("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(y.boundary=16,y.storage=m.byteLength):Ht("WebGLRenderer: Unsupported uniform value type.",m),x===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(m){let x=m.target;x.removeEventListener("dispose",g),e.deleteBuffer(s[x.id]),delete s[x.id],delete a[x.id]}function h(){for(let m in s)e.deleteBuffer(s[m]);s={},a={}}return{bind:r,update:o,dispose:h}}var CD=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ws=null;function ND(){return ws===null&&(ws=new $c(CD,16,16,ir,mi),ws.name="DFG_LUT",ws.minFilter=Rn,ws.magFilter=Rn,ws.wrapS=Xi,ws.wrapT=Xi,ws.generateMipmaps=!1,ws.needsUpdate=!0),ws}var dp=class{constructor(t={}){let{canvas:n=R1(),context:i=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:u=!1,outputBufferType:d=pi}=t;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=r;let M=d,g=new Set([Ld,Dd,Nd]),h=new Set([pi,rs,Al,Vr,wd,Rd]),m=new Uint32Array(4),x=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},T=null,A=null,_=[],E=[],L=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=As,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,O=!1,P=null,U=null,C=null,F=null;this._outputColorSpace=ei;let k=0,V=0,st=null,W=-1,tt=null,nt=new We,At=new We,Ft=null,Q=new ae(0),ot=0,St=n.width,Ut=n.height,_t=1,zt=null,pe=null,Et=new We(0,0,St,Ut),Kt=new We(0,0,St,Ut),oe=!1,it=new Ja,Fe=new ad,Le=!1,dn=!1,_e=new ce,qe=new B,ye=new We,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ae=!1;function pn(){return st===null?_t:1}let I=i;function mn(b,D){return n.getContext(b,D)}let le,fe,pt,xe,Ot,vt,w,S,z,at,$,rt,ut,Y,J,lt,N,j,q,gt,dt,mt,It;try{let b={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:p};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"187"}`),n.addEventListener("webglcontextlost",Pt,!1),n.addEventListener("webglcontextrestored",Z,!1),n.addEventListener("webglcontextcreationerror",K,!1),I===null){let D="webgl2";if(I=mn(D,b),I===null)throw mn(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Jt()}catch(b){throw n.removeEventListener("webglcontextlost",Pt,!1),n.removeEventListener("webglcontextrestored",Z,!1),n.removeEventListener("webglcontextcreationerror",K,!1),Vt("WebGLRenderer: "+b.message),b}function Jt(){le=new G2(I),le.init(),dt=new bD(I,le),fe=new N2(I,le,t,dt),pt=new SD(I,le),fe.reversedDepthBuffer&&u&&pt.buffers.depth.setReversed(!0),U=I.createFramebuffer(),C=I.createFramebuffer(),F=I.createFramebuffer(),xe=new X2(I),Ot=new oD,vt=new MD(I,le,pt,Ot,fe,dt,xe),w=new H2(R),S=new qR(I),mt=new R2(I,S),z=new V2(I,S,xe,mt),at=new q2(I,z,S,mt,xe),j=new W2(I,fe,vt),J=new D2(Ot),$=new rD(R,w,le,fe,mt,J),rt=new wD(R,Ot),ut=new cD,Y=new mD(le),N=new w2(R,w,pt,at,v,l),lt=new xD(R,at,fe),It=new RD(I,xe,fe,pt),q=new C2(I,le,xe),gt=new k2(I,le,xe),xe.programs=$.programs,R.capabilities=fe,R.extensions=le,R.properties=Ot,R.renderLists=ut,R.shadowMap=lt,R.state=pt,R.info=xe}M!==pi&&(L=new Z2(M,n.width,n.height,o,s,a));let ht=new Wv(R,I);this.xr=ht,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let b=le.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=le.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return _t},this.setPixelRatio=function(b){b!==void 0&&(_t=b,this.setSize(St,Ut,!1))},this.getSize=function(b){return b.set(St,Ut)},this.setSize=function(b,D,X=!0){if(ht.isPresenting){Ht("WebGLRenderer: Can't change size while VR device is presenting.");return}St=b,Ut=D,n.width=Math.floor(b*_t),n.height=Math.floor(D*_t),X===!0&&(n.style.width=b+"px",n.style.height=D+"px"),L!==null&&L.setSize(n.width,n.height),this.setViewport(0,0,b,D)},this.getDrawingBufferSize=function(b){return b.set(St*_t,Ut*_t).floor()},this.setDrawingBufferSize=function(b,D,X){St=b,Ut=D,_t=X,n.width=Math.floor(b*X),n.height=Math.floor(D*X),this.setViewport(0,0,b,D)},this.setEffects=function(b){if(M===pi){Vt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let D=0;D<b.length;D++)if(b[D].isOutputPass===!0){Ht("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(nt)},this.getViewport=function(b){return b.copy(Et)},this.setViewport=function(b,D,X,H){b.isVector4?Et.set(b.x,b.y,b.z,b.w):Et.set(b,D,X,H),pt.viewport(nt.copy(Et).multiplyScalar(pn()).round())},this.getScissor=function(b){return b.copy(Kt)},this.setScissor=function(b,D,X,H){b.isVector4?Kt.set(b.x,b.y,b.z,b.w):Kt.set(b,D,X,H),pt.scissor(At.copy(Kt).multiplyScalar(pn()).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(b){pt.setScissorTest(oe=b)},this.setOpaqueSort=function(b){zt=b},this.setTransparentSort=function(b){pe=b},this.getClearColor=function(b){return b.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(b=!0,D=!0,X=!0){let H=0;if(b){let G=!1;if(st!==null){let xt=st.texture.format;G=g.has(xt)}if(G){let xt=st.texture.type,Ct=h.has(xt),yt=N.getClearColor(),Tt=N.getClearAlpha(),Lt=yt.r,Yt=yt.g,ee=yt.b;Ct?(m[0]=Lt,m[1]=Yt,m[2]=ee,m[3]=Tt,I.clearBufferuiv(I.COLOR,0,m)):(x[0]=Lt,x[1]=Yt,x[2]=ee,x[3]=Tt,I.clearBufferiv(I.COLOR,0,x))}else H|=I.COLOR_BUFFER_BIT}D&&(H|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(H|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&I.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),P=b},this.dispose=function(){n.removeEventListener("webglcontextlost",Pt,!1),n.removeEventListener("webglcontextrestored",Z,!1),n.removeEventListener("webglcontextcreationerror",K,!1),N.dispose(),ut.dispose(),Y.dispose(),vt.dispose(),Ot.dispose(),w.dispose(),at.dispose(),z.dispose(),mt.dispose(),It.dispose(),$.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",wt),ht.removeEventListener("sessionend",Qe),Ve.stop()};function Pt(b){b.preventDefault(),Wc("WebGLRenderer: Context Lost."),O=!0}function Z(){Wc("WebGLRenderer: Context Restored."),O=!1;let b=xe.autoReset,D=lt.enabled,X=lt.autoUpdate,H=lt.needsUpdate,G=lt.type;Jt(),xe.autoReset=b,lt.enabled=D,lt.autoUpdate=X,lt.needsUpdate=H,lt.type=G}function K(b){Vt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ct(b){let D=b.target;D.removeEventListener("dispose",ct),Rt(D)}function Rt(b){Mt(b),Ot.remove(b)}function Mt(b){let D=Ot.get(b).programs;D!==void 0&&(D.forEach(function(X){$.releaseProgram(X)}),b.isShaderMaterial&&$.releaseShaderCache(b))}this.renderBufferDirect=function(b,D,X,H,G,xt){D===null&&(D=he);let Ct=G.isMesh&&G.matrixWorld.determinantAffine()<0,yt=qr(b,D,X,H,G);pt.setMaterial(H,Ct);let Tt=X.index,Lt=1;if(H.wireframe===!0){if(Tt=z.getWireframeAttribute(X),Tt===void 0)return;Lt=2}let Yt=X.drawRange,ee=X.attributes.position,Nt=Yt.start*Lt,ne=(Yt.start+Yt.count)*Lt;xt!==null&&(Nt=Math.max(Nt,xt.start*Lt),ne=Math.min(ne,(xt.start+xt.count)*Lt)),Tt!==null?(Nt=Math.max(Nt,0),ne=Math.min(ne,Tt.count)):ee!=null&&(Nt=Math.max(Nt,0),ne=Math.min(ne,ee.count));let ln=ne-Nt;if(ln<0||ln===1/0)return;mt.setup(G,H,yt,X,Tt);let Oe,Re=q;if(Tt!==null&&(Oe=S.get(Tt),Re=gt,Re.setIndex(Oe)),G.isMesh)H.wireframe===!0?(pt.setLineWidth(H.wireframeLinewidth*pn()),Re.setMode(I.LINES)):Re.setMode(I.TRIANGLES);else if(G.isLine){let zn=H.linewidth;zn===void 0&&(zn=1),pt.setLineWidth(zn*pn()),G.isLineSegments?Re.setMode(I.LINES):G.isLineLoop?Re.setMode(I.LINE_LOOP):Re.setMode(I.LINE_STRIP)}else G.isPoints?Re.setMode(I.POINTS):G.isSprite&&Re.setMode(I.TRIANGLES);if(G.isBatchedMesh)if(le.get("WEBGL_multi_draw"))Re.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let zn=G._multiDrawStarts,Dt=G._multiDrawCounts,Zn=G._multiDrawCount,me=Tt?S.get(Tt).bytesPerElement:1,ar=Ot.get(H).currentProgram.getUniforms();for(let Fn=0;Fn<Zn;Fn++)ar.setValue(I,"_gl_DrawID",Fn),Re.render(zn[Fn]/me,Dt[Fn])}else if(G.isInstancedMesh)Re.renderInstances(Nt,ln,G.count);else if(X.isInstancedBufferGeometry){let zn=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Dt=Math.min(X.instanceCount,zn);Re.renderInstances(Nt,ln,Dt)}else Re.render(Nt,ln)};function ft(b,D,X,H){P!==null&&b.isNodeMaterial&&P.setObject(H,b),Le===!0&&J.setState(b,X,!1),b.transparent===!0&&b.side===si&&b.forceSinglePass===!1?(b.side=ii,b.needsUpdate=!0,Ue(b,D,H),b.side=er,b.needsUpdate=!0,Ue(b,D,H),b.side=si):Ue(b,D,H)}this.compile=function(b,D,X=null){X===null&&(X=b),P!==null&&P.renderStart(b,D,X),A=Y.get(X),A.init(D),E.push(A),X.traverseVisible(function(G){G.isLight&&G.layers.test(D.layers)&&(A.pushLight(G),G.castShadow&&A.pushShadow(G))}),b!==X&&b.traverseVisible(function(G){G.isLight&&G.layers.test(D.layers)&&(A.pushLight(G),G.castShadow&&A.pushShadow(G))}),A.setupLights(),P!==null&&P.updateLights(A.state.lightsArray),dn=this.localClippingEnabled,Le=J.init(this.clippingPlanes,dn),Le===!0&&J.setGlobalState(this.clippingPlanes,D),P!==null&&lt.render(A.state.shadowsArray,X,D);let H=new Set;return b.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let xt=G.material;if(xt)if(Array.isArray(xt))for(let Ct=0;Ct<xt.length;Ct++){let yt=xt[Ct];ft(yt,X,D,G),H.add(yt)}else ft(xt,X,D,G),H.add(xt)}),A=E.pop(),P!==null&&P.renderEnd(),H},this.compileAsync=function(b,D,X=null){let H=this.compile(b,D,X);return new Promise(G=>{function xt(){if(H.forEach(function(Ct){let Tt=Ot.get(Ct).currentProgram;(Tt===void 0||Tt.isReady())&&H.delete(Ct)}),H.size===0){G(b);return}setTimeout(xt,10)}le.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let qt=null;function Bt(b){qt&&qt(b)}function wt(){Ve.stop()}function Qe(){Ve.start()}let Ve=new oE;Ve.setAnimationLoop(Bt),typeof self<"u"&&Ve.setContext(self),this.setAnimationLoop=function(b){qt=b,ht.setAnimationLoop(b),b===null?Ve.stop():Ve.start()},ht.addEventListener("sessionstart",wt),ht.addEventListener("sessionend",Qe),this.render=function(b,D){if(D!==void 0&&D.isCamera!==!0){Vt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;P!==null&&P.renderStart(b,D);let X=ht.enabled===!0&&ht.isPresenting===!0,H=L!==null&&(st===null||X)&&L.begin(R,st);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(D),D=ht.getCamera()),b.isScene===!0&&b.onBeforeRender(R,b,D,st),A=Y.get(b,E.length),A.init(D),A.state.textureUnits=vt.getTextureUnits(),E.push(A),_e.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?Fe.setFromArrayCamera(D):it.setFromProjectionMatrix(_e,Wi,D.reversedDepth),dn=this.localClippingEnabled,Le=J.init(this.clippingPlanes,dn),T=ut.get(b,_.length),T.init(),_.push(T),this.info.render.frame++,ht.enabled===!0&&ht.isPresenting===!0){let Ct=R.xr.getDepthSensingMesh();Ct!==null&&He(Ct,D,-1/0,R.sortObjects)}He(b,D,0,R.sortObjects),T.finish(),P!==null&&P.updateLights(A.state.lightsArray),R.sortObjects===!0&&T.sort(zt,pe),Ae=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,Ae&&N.addToRenderList(T,b),this.info.autoReset===!0&&this.info.reset(),Le===!0&&J.beginShadows();let G=A.state.shadowsArray;if(lt.render(G,b,D),Le===!0&&J.endShadows(),(H&&L.hasRenderPass())===!1){let Ct=T.opaque,yt=T.transmissive;if(A.setupLights(),D.isArrayCamera){let Tt=D.cameras;if(yt.length>0)for(let Lt=0,Yt=Tt.length;Lt<Yt;Lt++){let ee=Tt[Lt];je(Ct,yt,b,ee)}Ae&&N.render(b);for(let Lt=0,Yt=Tt.length;Lt<Yt;Lt++){let ee=Tt[Lt];nn(T,b,ee,ee.viewport)}}else yt.length>0&&je(Ct,yt,b,D),Ae&&N.render(b),nn(T,b,D)}st!==null&&V===0&&(vt.updateMultisampleRenderTarget(st),vt.updateRenderTargetMipmap(st)),H&&L.end(R),b.isScene===!0&&b.onAfterRender(R,b,D),mt.resetDefaultState(),W=-1,tt=null,E.pop(),E.length>0?(A=E[E.length-1],vt.setTextureUnits(A.state.textureUnits),Le===!0&&J.setGlobalState(R.clippingPlanes,A.state.camera)):A=null,_.pop(),_.length>0?T=_[_.length-1]:T=null,P!==null&&P.renderEnd()};function He(b,D,X,H){if(b.visible===!1)return;if(b.layers.test(D.layers)){if(b.isGroup)X=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(D);else if(b.isLight)A.pushLight(b),b.castShadow&&A.pushShadow(b);else if(b.isSprite){let Ct=D.isArrayCamera?Fe:it;if(!b.frustumCulled||b.intersectsFrustum(Ct)){H&&ye.setFromMatrixPosition(b.matrixWorld).applyMatrix4(_e);let yt=at.update(b),Tt=b.material;Tt.visible&&T.push(b,yt,Tt,X,ye.z,null,D)}}else if(b.isMesh||b.isLine||b.isPoints){let Ct=D.isArrayCamera?Fe:it;if(!b.frustumCulled||b.intersectsFrustum(Ct)){let yt=at.update(b),Tt=b.material;if(H&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),ye.copy(b.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),ye.copy(yt.boundingSphere.center)),ye.applyMatrix4(b.matrixWorld).applyMatrix4(_e)),Array.isArray(Tt)){let Lt=yt.groups;for(let Yt=0,ee=Lt.length;Yt<ee;Yt++){let Nt=Lt[Yt],ne=Tt[Nt.materialIndex];ne&&ne.visible&&T.push(b,yt,ne,X,ye.z,Nt,D)}}else Tt.visible&&T.push(b,yt,Tt,X,ye.z,null,D)}}}let xt=b.children;for(let Ct=0,yt=xt.length;Ct<yt;Ct++)He(xt[Ct],D,X,H)}function nn(b,D,X,H){let{opaque:G,transmissive:xt,transparent:Ct}=b;A.setupLightsView(X),Le===!0&&J.setGlobalState(R.clippingPlanes,X),H&&pt.viewport(nt.copy(H)),G.length>0&&on(G,D,X),xt.length>0&&on(xt,D,X),Ct.length>0&&on(Ct,D,X),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function je(b,D,X,H){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[H.id]===void 0){let Nt=le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[H.id]=new qn(1,1,{generateMipmaps:!0,type:Nt?mi:pi,minFilter:aa,samples:Math.max(4,fe.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:se.workingColorSpace})}let xt=A.state.transmissionRenderTarget[H.id],Ct=H.viewport||nt;xt.setSize(Ct.z*R.transmissionResolutionScale,Ct.w*R.transmissionResolutionScale);let yt=R.getRenderTarget(),Tt=R.getActiveCubeFace(),Lt=R.getActiveMipmapLevel();R.setRenderTarget(xt),R.getClearColor(Q),ot=R.getClearAlpha(),ot<1&&R.setClearColor(16777215,.5),R.clear(),Ae&&N.render(X);let Yt=R.toneMapping;R.toneMapping=As;let ee=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),A.setupLightsView(H),Le===!0&&J.setGlobalState(R.clippingPlanes,H),on(b,X,H),vt.updateMultisampleRenderTarget(xt),vt.updateRenderTargetMipmap(xt),le.has("WEBGL_multisampled_render_to_texture")===!1){let Nt=!1;for(let ne=0,ln=D.length;ne<ln;ne++){let Oe=D[ne],{object:Re,geometry:zn,material:Dt,group:Zn}=Oe;if(Dt.side===si&&Re.layers.test(H.layers)){let me=Dt.side;Dt.side=ii,Dt.needsUpdate=!0,Ye(Re,X,H,zn,Dt,Zn),Dt.side=me,Dt.needsUpdate=!0,Nt=!0}}Nt===!0&&(vt.updateMultisampleRenderTarget(xt),vt.updateRenderTargetMipmap(xt))}R.setRenderTarget(yt,Tt,Lt),R.setClearColor(Q,ot),ee!==void 0&&(H.viewport=ee),R.toneMapping=Yt}function on(b,D,X){let H=D.isScene===!0?D.overrideMaterial:null;for(let G=0,xt=b.length;G<xt;G++){let Ct=b[G],{object:yt,geometry:Tt,group:Lt}=Ct,Yt=Ct.material;Yt.allowOverride===!0&&H!==null&&(Yt=H),yt.layers.test(X.layers)&&Ye(yt,D,X,Tt,Yt,Lt)}}function Ye(b,D,X,H,G,xt){P!==null&&G.isNodeMaterial&&P.setObject(b,G),b.onBeforeRender(R,D,X,H,G,xt),b.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),G.onBeforeRender(R,D,X,H,b,xt),G.transparent===!0&&G.side===si&&G.forceSinglePass===!1?(G.side=ii,G.needsUpdate=!0,R.renderBufferDirect(X,D,H,G,b,xt),G.side=er,G.needsUpdate=!0,R.renderBufferDirect(X,D,H,G,b,xt),G.side=si):R.renderBufferDirect(X,D,H,G,b,xt),b.onAfterRender(R,D,X,H,G,xt)}function Zi(b){let D=0;for(let X of b)X.texture!==null&&D++;return D}function Ue(b,D,X){D.isScene!==!0&&(D=he);let H=Ot.get(b),G=A.state.lights,xt=A.state.shadowsArray,Ct=G.state.version,yt=$.getParameters(b,G.state,xt,D,X,A.state.lightProbeGridArray),Tt=$.getProgramCacheKey(yt),Lt=H.programs;H.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?D.environment:null,H.fog=D.fog;let Yt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;H.envMap=w.get(b.envMap||H.environment,Yt),H.envMapRotation=H.environment!==null&&b.envMap===null?D.environmentRotation:b.envMapRotation,Lt===void 0&&(b.addEventListener("dispose",ct),Lt=new Map,H.programs=Lt,H.programVariants=new Map);let ee=Lt.get(Tt);if(ee!==void 0){if(H.currentProgram===ee&&H.lightsStateVersion===Ct)return sr(b,yt),ee}else yt.uniforms=$.getUniforms(b),P!==null&&b.isNodeMaterial&&P.build(b,X,yt),b.onBeforeCompile(yt,R),ee=$.acquireProgram(yt,Tt),Lt.set(Tt,ee),H.uniforms=yt.uniforms;let Nt=H.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Nt.clippingPlanes=J.uniform),sr(b,yt),H.needsLights=yp(b),H.lightsStateVersion=Ct,H.needsLights&&(Nt.ambientLightColor.value=G.state.ambient,Nt.lightProbe.value=G.state.probe,Nt.sunLights.value=G.state.sun,Nt.sunLightShadows.value=G.state.sunShadow,Nt.directionalLights.value=G.state.directional,Nt.directionalLightShadows.value=G.state.directionalShadow,Nt.spotLights.value=G.state.spot,Nt.spotLightShadows.value=G.state.spotShadow,Nt.rectAreaLights.value=G.state.rectArea,Nt.ltc_1.value=G.state.rectAreaLTC1,Nt.ltc_2.value=G.state.rectAreaLTC2,Nt.pointLights.value=G.state.point,Nt.pointLightShadows.value=G.state.pointShadow,Nt.hemisphereLights.value=G.state.hemi,Nt.sunShadowMatrix.value=G.state.sunShadowMatrix,Nt.sunShadowCascade.value=G.state.sunShadowCascade,Nt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Nt.spotLightMatrix.value=G.state.spotLightMatrix,Nt.spotLightMap.value=G.state.spotLightMap,Nt.pointShadowMatrix.value=G.state.pointShadowMatrix),H.numLightProbeGrids=Zi(A.state.lightProbeGridArray),H.currentProgram=ee,H.uniformsList=null,ee}function gi(b,D,X,H,G){let xt=Ot.get(b),Ct=xt.currentProgram.id+","+H+","+G,yt=xt.programVariants.get(Ct);return yt===void 0?(yt=Ue(b,D,X),xt.programVariants.set(Ct,yt)):(xt.currentProgram=yt,xt.uniformsList=null,xt.outputColorSpace=H,xt.toneMapping=G),yt}function Cs(b){if(b.uniformsList===null){let D=b.currentProgram.getUniforms();b.uniformsList=wl.seqWithValue(D.seq,b.uniforms)}return b.uniformsList}function sr(b,D){let X=Ot.get(b);X.outputColorSpace=D.outputColorSpace,X.batching=D.batching,X.batchingColor=D.batchingColor,X.instancing=D.instancing,X.instancingColor=D.instancingColor,X.instancingMorph=D.instancingMorph,X.skinning=D.skinning,X.morphTargets=D.morphTargets,X.morphNormals=D.morphNormals,X.morphColors=D.morphColors,X.morphTargetsCount=D.morphTargetsCount,X.numClippingPlanes=D.numClippingPlanes,X.numIntersection=D.numClipIntersection,X.vertexAlphas=D.vertexAlphas,X.vertexTangents=D.vertexTangents,X.toneMapping=D.toneMapping}function qr(b,D,X,H,G){D.isScene!==!0&&(D=he),vt.resetTextureUnits();let xt=D.fog,Ct=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?D.environment:null,yt=st===null?R.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:se.workingColorSpace,Tt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Lt=w.get(H.envMap||Ct,Tt),Yt=H.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,ee=!!X.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Nt=!!X.morphAttributes.position,ne=!!X.morphAttributes.normal,ln=!!X.morphAttributes.color,Oe=As;H.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(Oe=R.toneMapping);let Re=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,zn=Re!==void 0?Re.length:0,Dt=Ot.get(H),Zn=A.state.lights;if(Le===!0&&(dn===!0||b!==tt)){let Ze=b===tt&&H.id===W;J.setState(H,b,Ze)}let me=!1,ar=!1;H.version===Dt.__version?Dt.needsLights&&Dt.lightsStateVersion!==Zn.state.version||G.isBatchedMesh&&Dt.batching===!1||!G.isBatchedMesh&&Dt.batching===!0||G.isBatchedMesh&&Dt.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Dt.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Dt.instancing===!1||!G.isInstancedMesh&&Dt.instancing===!0||G.isSkinnedMesh&&Dt.skinning===!1||!G.isSkinnedMesh&&Dt.skinning===!0||G.isInstancedMesh&&Dt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Dt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Dt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Dt.instancingMorph===!1&&G.morphTexture!==null||Dt.envMap!==Lt||H.fog===!0&&Dt.fog!==xt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==J.numPlanes||Dt.numIntersection!==J.numIntersection)||Dt.vertexAlphas!==Yt||Dt.vertexTangents!==ee||Dt.morphTargets!==Nt||Dt.morphNormals!==ne||Dt.morphColors!==ln||Dt.morphTargetsCount!==zn||Dt.numLightProbeGrids!==Zi(A.state.lightProbeGridArray)?me=!0:(Dt.outputColorSpace!==yt||Dt.toneMapping!==Oe)&&(ar=!0):(me=!0,Dt.__version=H.version);let Fn=Dt.currentProgram;(me===!0||ar===!0)&&(Fn=ar===!0?gi(H,D,G,yt,Oe):Ue(H,D,G),P&&H.isNodeMaterial&&P.onUpdateProgram(H,Fn,Dt));let Ru=!1,ca=!1,rr=!1,ue=Fn.getUniforms(),Cn=Dt.uniforms;if(pt.useProgram(Fn.program)&&(Ru=!0,ca=!0,rr=!0),H.id!==W&&(W=H.id,ca=!0),Ru||tt!==b){pt.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),ue.setValue(I,"projectionMatrix",b.projectionMatrix),ue.setValue(I,"viewMatrix",b.matrixWorldInverse);let Sn=ue.map.cameraPosition;Sn!==void 0&&Sn.setValue(I,qe.setFromMatrixPosition(b.matrixWorld)),fe.logarithmicDepthBuffer&&ue.setValue(I,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ue.setValue(I,"isOrthographic",b.isOrthographicCamera===!0),tt!==b&&(tt=b,ca=!0,rr=!0)}if(Dt.needsLights&&(Zn.state.sunShadowMap.length>0&&ue.setValue(I,"sunShadowMap",Zn.state.sunShadowMap,vt),Zn.state.directionalShadowMap.length>0&&ue.setValue(I,"directionalShadowMap",Zn.state.directionalShadowMap,vt),Zn.state.spotShadowMap.length>0&&ue.setValue(I,"spotShadowMap",Zn.state.spotShadowMap,vt),Zn.state.pointShadowMap.length>0&&ue.setValue(I,"pointShadowMap",Zn.state.pointShadowMap,vt)),G.isSkinnedMesh){ue.setOptional(I,G,"bindMatrix"),ue.setOptional(I,G,"bindMatrixInverse");let Ze=G.skeleton;Ze&&(Ze.boneTexture===null&&Ze.computeBoneTexture(),ue.setValue(I,"boneTexture",Ze.boneTexture,vt))}G.isBatchedMesh&&(ue.setOptional(I,G,"batchingTexture"),ue.setValue(I,"batchingTexture",G._matricesTexture,vt),ue.setOptional(I,G,"batchingIdTexture"),ue.setValue(I,"batchingIdTexture",G._indirectTexture,vt),ue.setOptional(I,G,"batchingColorTexture"),G._colorsTexture!==null&&ue.setValue(I,"batchingColorTexture",G._colorsTexture,vt));let Ji=X.morphAttributes;if((Ji.position!==void 0||Ji.normal!==void 0||Ji.color!==void 0)&&j.update(G,X,Fn),(ca||Dt.receiveShadow!==G.receiveShadow)&&(Dt.receiveShadow=G.receiveShadow,ue.setValue(I,"receiveShadow",G.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&D.environment!==null&&(Cn.envMapIntensity.value=D.environmentIntensity),Cn.dfgLUT!==void 0&&(Cn.dfgLUT.value=ND()),ca){if(ue.setValue(I,"toneMappingExposure",R.toneMappingExposure),Dt.needsLights&&Yr(Cn,rr),xt&&H.fog===!0&&rt.refreshFogUniforms(Cn,xt),rt.refreshMaterialUniforms(Cn,H,_t,Ut,A.state.transmissionRenderTarget[b.id]),Dt.needsLights&&Dt.numLightProbeGrids>0){let Ze=y,Sn=0;for(let Ns of A.state.lightProbeGridArray)Ns.texture!==null&&(Ze.textures[Sn]=Ns.texture,Ze.min[Sn]=Ns.boundingBox.min,Ze.max[Sn]=Ns.boundingBox.max,Ze.resolution[Sn]=Ns.resolution,Sn++);for(let Ns in Ze)Ze[Ns].length=Sn;Cn.probesSH.value=Ze.textures,Cn.probesMin.value=Ze.min,Cn.probesMax.value=Ze.max,Cn.probesResolution.value=Ze.resolution}wl.upload(I,Cs(Dt),Cn,vt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(wl.upload(I,Cs(Dt),Cn,vt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ue.setValue(I,"center",G.center),ue.setValue(I,"modelViewMatrix",G.modelViewMatrix),ue.setValue(I,"normalMatrix",G.normalMatrix),ue.setValue(I,"modelMatrix",G.matrixWorld),H.uniformsGroups!==void 0){let Ze=H.uniformsGroups;for(let Sn=0,Ns=Ze.length;Sn<Ns;Sn++){let Kv=Ze[Sn];It.update(Kv,Fn),It.bind(Kv,Fn)}}return Fn}function Yr(b,D){b.ambientLightColor.needsUpdate=D,b.lightProbe.needsUpdate=D,b.sunLights.needsUpdate=D,b.sunLightShadows.needsUpdate=D,b.directionalLights.needsUpdate=D,b.directionalLightShadows.needsUpdate=D,b.pointLights.needsUpdate=D,b.pointLightShadows.needsUpdate=D,b.spotLights.needsUpdate=D,b.spotLightShadows.needsUpdate=D,b.rectAreaLights.needsUpdate=D,b.hemisphereLights.needsUpdate=D}function yp(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return st},this.setRenderTargetTextures=function(b,D,X){let H=Ot.get(b);H.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Ot.get(b.texture).__webglTexture=D,Ot.get(b.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:X,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,D){let X=Ot.get(b);X.__webglFramebuffer=D,X.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(b,D=0,X=0){st=b,k=D,V=X;let H=null,G=!1,xt=!1;if(b){let yt=Ot.get(b);if(yt.__useDefaultFramebuffer!==void 0){pt.bindFramebuffer(I.FRAMEBUFFER,yt.__webglFramebuffer),nt.copy(b.viewport),At.copy(b.scissor),Ft=b.scissorTest,pt.viewport(nt),pt.scissor(At),pt.setScissorTest(Ft),W=-1;return}else if(yt.__webglFramebuffer===void 0)vt.setupRenderTarget(b);else if(yt.__hasExternalTextures)vt.rebindTextures(b,Ot.get(b.texture).__webglTexture,Ot.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Yt=b.depthTexture;if(yt.__boundDepthTexture!==Yt){if(Yt!==null&&Ot.has(Yt)&&(b.width!==Yt.image.width||b.height!==Yt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");vt.setupDepthRenderbuffer(b)}}let Tt=b.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(xt=!0);let Lt=Ot.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Lt[D])?H=Lt[D][X]:H=Lt[D],G=!0):b.samples>0&&vt.useMultisampledRTT(b)===!1?H=Ot.get(b).__webglMultisampledFramebuffer:Array.isArray(Lt)?H=Lt[X]:H=Lt,nt.copy(b.viewport),At.copy(b.scissor),Ft=b.scissorTest}else nt.copy(Et).multiplyScalar(_t).floor(),At.copy(Kt).multiplyScalar(_t).floor(),Ft=oe;if(X!==0&&(H=U),pt.bindFramebuffer(I.FRAMEBUFFER,H)&&pt.drawBuffers(b,H),pt.viewport(nt),pt.scissor(At),pt.setScissorTest(Ft),G){let yt=Ot.get(b.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+D,yt.__webglTexture,X)}else if(xt){let yt=D;for(let Tt=0;Tt<b.textures.length;Tt++){let Lt=Ot.get(b.textures[Tt]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Tt,Lt.__webglTexture,X,yt)}}else if(b!==null&&X!==0){let yt=Ot.get(b.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,yt.__webglTexture,X)}W=-1};function wu(b){let D=Ot.get(b);return(D.__readFormat!==b.format||D.__readType!==b.type)&&(D.__readFormat=b.format,D.__readType=b.type,D.__formatReadable=fe.textureFormatReadable(b.format),D.__typeReadable=fe.textureTypeReadable(b.type)),D}this.readRenderTargetPixels=function(b,D,X,H,G,xt,Ct,yt=0){if(!(b&&b.isWebGLRenderTarget)){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=Ot.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ct!==void 0&&(Tt=Tt[Ct],Array.isArray(Tt)&&(Tt=Tt[0])),Tt){pt.bindFramebuffer(I.FRAMEBUFFER,Tt);try{let Lt=b.textures[yt],Yt=Lt.format,ee=Lt.type;b.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+yt);let Nt=wu(Lt);if(Nt.__formatReadable===!1){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Nt.__typeReadable===!1){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=b.width-H&&X>=0&&X<=b.height-G&&I.readPixels(D,X,H,G,dt.convert(Yt),dt.convert(ee),xt)}finally{let Lt=st!==null?Ot.get(st).__webglFramebuffer:null;pt.bindFramebuffer(I.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(b,D,X,H,G,xt,Ct,yt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=Ot.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ct!==void 0&&(Tt=Tt[Ct],Array.isArray(Tt)&&(Tt=Tt[0])),Tt)if(D>=0&&D<=b.width-H&&X>=0&&X<=b.height-G){pt.bindFramebuffer(I.FRAMEBUFFER,Tt);let Lt=b.textures[yt],Yt=Lt.format,ee=Lt.type;b.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+yt);let Nt=wu(Lt);if(Nt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Nt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ne=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,ne),I.bufferData(I.PIXEL_PACK_BUFFER,xt.byteLength,I.STREAM_READ),I.readPixels(D,X,H,G,dt.convert(Yt),dt.convert(ee),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);let ln=st!==null?Ot.get(st).__webglFramebuffer:null;pt.bindFramebuffer(I.FRAMEBUFFER,ln);let Oe=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await N1(I,Oe,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,ne),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,xt),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(ne),I.deleteSync(Oe),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,D=null,X=0){let H=Math.pow(2,-X),G=Math.floor(b.image.width*H),xt=Math.floor(b.image.height*H),Ct=D!==null?D.x:0,yt=D!==null?D.y:0;vt.setTexture2D(b,0),I.copyTexSubImage2D(I.TEXTURE_2D,X,0,0,Ct,yt,G,xt),pt.unbindTexture()},this.copyTextureToTexture=function(b,D,X=null,H=null,G=0,xt=0){let Ct,yt,Tt,Lt,Yt,ee,Nt,ne,ln,Oe=b.isCompressedTexture?b.mipmaps[xt]:b.image;if(X!==null)Ct=X.max.x-X.min.x,yt=X.max.y-X.min.y,Tt=X.isBox3?X.max.z-X.min.z:1,Lt=X.min.x,Yt=X.min.y,ee=X.isBox3?X.min.z:0;else{let ue=Math.pow(2,-G);Ct=Math.floor(Oe.width*ue),yt=Math.floor(Oe.height*ue),b.isDataArrayTexture?Tt=Oe.depth:b.isData3DTexture?Tt=Math.floor(Oe.depth*ue):Tt=1,Lt=0,Yt=0,ee=0}H!==null?(Nt=H.x,ne=H.y,ln=H.z):(Nt=0,ne=0,ln=0);let Re=dt.convert(D.format),zn=dt.convert(D.type),Dt;D.isData3DTexture?(vt.setTexture3D(D,0),Dt=I.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(vt.setTexture2DArray(D,0),Dt=I.TEXTURE_2D_ARRAY):(vt.setTexture2D(D,0),Dt=I.TEXTURE_2D),pt.activeTexture(I.TEXTURE0),pt.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,D.flipY),pt.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),pt.pixelStorei(I.UNPACK_ALIGNMENT,D.unpackAlignment);let Zn=pt.getParameter(I.UNPACK_ROW_LENGTH),me=pt.getParameter(I.UNPACK_IMAGE_HEIGHT),ar=pt.getParameter(I.UNPACK_SKIP_PIXELS),Fn=pt.getParameter(I.UNPACK_SKIP_ROWS),Ru=pt.getParameter(I.UNPACK_SKIP_IMAGES);pt.pixelStorei(I.UNPACK_ROW_LENGTH,Oe.width),pt.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Oe.height),pt.pixelStorei(I.UNPACK_SKIP_PIXELS,Lt),pt.pixelStorei(I.UNPACK_SKIP_ROWS,Yt),pt.pixelStorei(I.UNPACK_SKIP_IMAGES,ee);let ca=b.isDataArrayTexture||b.isData3DTexture,rr=D.isDataArrayTexture||D.isData3DTexture;if(b.isDepthTexture){let ue=Ot.get(b),Cn=Ot.get(D),Ji=Ot.get(ue.__renderTarget),Ze=Ot.get(Cn.__renderTarget);pt.bindFramebuffer(I.READ_FRAMEBUFFER,Ji.__webglFramebuffer),pt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Ze.__webglFramebuffer);for(let Sn=0;Sn<Tt;Sn++)ca&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ot.get(b).__webglTexture,G,ee+Sn),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ot.get(D).__webglTexture,xt,ln+Sn)),I.blitFramebuffer(Lt,Yt,Lt+Ct,Yt+yt,Nt,ne,Nt+Ct,ne+yt,I.DEPTH_BUFFER_BIT,I.NEAREST);pt.bindFramebuffer(I.READ_FRAMEBUFFER,null),pt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(G!==0||b.isRenderTargetTexture||Ot.has(b)){let ue=Ot.get(b),Cn=Ot.get(D);pt.bindFramebuffer(I.READ_FRAMEBUFFER,C),pt.bindFramebuffer(I.DRAW_FRAMEBUFFER,F);for(let Ji=0;Ji<Tt;Ji++)ca?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ue.__webglTexture,G,ee+Ji):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ue.__webglTexture,G),rr?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Cn.__webglTexture,xt,ln+Ji):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Cn.__webglTexture,xt),G!==0?I.blitFramebuffer(Lt,Yt,Lt+Ct,Yt+yt,Nt,ne,Nt+Ct,ne+yt,I.COLOR_BUFFER_BIT,I.NEAREST):rr?I.copyTexSubImage3D(Dt,xt,Nt,ne,ln+Ji,Lt,Yt,Ct,yt):I.copyTexSubImage2D(Dt,xt,Nt,ne,Lt,Yt,Ct,yt);pt.bindFramebuffer(I.READ_FRAMEBUFFER,null),pt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else rr?b.isDataTexture||b.isData3DTexture?I.texSubImage3D(Dt,xt,Nt,ne,ln,Ct,yt,Tt,Re,zn,Oe.data):D.isCompressedArrayTexture?I.compressedTexSubImage3D(Dt,xt,Nt,ne,ln,Ct,yt,Tt,Re,Oe.data):I.texSubImage3D(Dt,xt,Nt,ne,ln,Ct,yt,Tt,Re,zn,Oe):b.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,xt,Nt,ne,Ct,yt,Re,zn,Oe.data):b.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,xt,Nt,ne,Oe.width,Oe.height,Re,Oe.data):I.texSubImage2D(I.TEXTURE_2D,xt,Nt,ne,Ct,yt,Re,zn,Oe);pt.pixelStorei(I.UNPACK_ROW_LENGTH,Zn),pt.pixelStorei(I.UNPACK_IMAGE_HEIGHT,me),pt.pixelStorei(I.UNPACK_SKIP_PIXELS,ar),pt.pixelStorei(I.UNPACK_SKIP_ROWS,Fn),pt.pixelStorei(I.UNPACK_SKIP_IMAGES,Ru),xt===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&I.generateMipmap(Dt),pt.unbindTexture()},this.initRenderTarget=function(b){Ot.get(b).__webglFramebuffer===void 0&&vt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?vt.setTextureCube(b,0):b.isData3DTexture?vt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?vt.setTexture2DArray(b,0):vt.setTexture2D(b,0),pt.unbindTexture()},this.resetState=function(){k=0,V=0,st=null,pt.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=se._getDrawingBufferColorSpace(t),n.unpackColorSpace=se._getUnpackColorSpace()}};function yE(e,t){let n=[],i=U=>(n.push(U),U);e.add(new hu(14151154,1.1));let s=new uu(16777215,2.2);s.position.set(-4,5,7),e.add(s);let a=new qi,r=i(new Ni({color:15269887})),o=i(new Ni({color:4871772})),l=i(new Ni({color:1118481})),c=i(new Ni({color:10485759})),f=i(new Ni({color:16736133})),p=i(new sa(1.45,.28,2.35)),u=i(new sa(1.12,.34,1.05)),d=i(new su(.25,.25,.18,16)),v=i(new Qa(.075,10,8)),M=new De(p,r);M.position.y=.3,a.add(M);let g=new De(u,o);g.position.set(0,.59,-.12),a.add(g),[-.78,.78].forEach(U=>{[-.72,.72].forEach(C=>{let F=new De(d,l);F.rotation.z=Math.PI/2,F.position.set(U,.18,C),a.add(F)})}),[-.43,.43].forEach(U=>{let C=new De(v,c);C.position.set(U,.36,1.18),a.add(C);let F=new De(v,f);F.position.set(U,.34,-1.18),a.add(F)}),a.scale.setScalar(.14);let h=i(new Ka(1.55,1.72,40)),m=i(new Ni({color:15269887,transparent:!0,opacity:.7,side:si,depthWrite:!1})),x=new De(h,m);x.rotation.x=-Math.PI/2,x.position.y=.025,a.add(x),t.add(a);let y=new B,T=new B,A=new B,_=new ce,E=[{name:"\u6C34\u661F",file:"mercury.png",size:.16,pos:[-4,1.6,-1.5],spin:.18},{name:"\u91D1\u661F",file:"venus.png",size:.23,pos:[-3,2.5,-2.5],spin:-.08},{name:"\u5730\u7403",file:"earth.png",size:.25,pos:[-1.55,2.9,-3],spin:.24},{name:"\u706B\u661F",file:"mars.png",size:.19,pos:[-.1,2.95,-3.2],spin:.21},{name:"\u6728\u661F",file:"jupiter.png",size:.49,pos:[2.1,1.65,-2.5],spin:.34},{name:"\u571F\u661F",file:"saturn-body.png",size:.42,pos:[2.55,-.1,-1.6],spin:.28},{name:"\u5929\u738B\u661F",file:"uranus.png",size:.28,pos:[1.95,-1.75,-2],spin:.13},{name:"\u6D77\u738B\u661F",file:"neptune.png",size:.27,pos:[-2.7,-1.8,-2],spin:.15}],L=new ou,R=[],O=i(new Qa(1,40,28));function P(U){let C=document.createElement("canvas");C.width=160,C.height=48;let F=C.getContext("2d");F.textAlign="center",F.textBaseline="middle",F.font='500 22px "Microsoft YaHei", sans-serif',F.fillStyle="rgba(242,240,234,.72)",F.fillText(U,80,24);let k=i(new eu(C)),V=i(new yl({map:k,transparent:!0,depthWrite:!1,depthTest:!1,fog:!1})),st=new Qc(V);return st.scale.set(.62,.19,1),st}return E.forEach(U=>{let C=i(L.load("/img/planets/"+U.file));C.colorSpace=ei,C.wrapS=Ya;let F=i(new Ni({map:C,transparent:!0,fog:!1})),k=new De(O,F);k.position.set(U.pos[0],U.pos[1],U.pos[2]),k.scale.setScalar(U.size),e.add(k),R.push({mesh:k,spin:U.spin});let V=P(U.name);if(V.position.copy(k.position).add(new B(0,U.size+.18,0)),e.add(V),U.file==="saturn-body.png"){let st=i(new Ka(U.size*1.3,U.size*1.95,80)),W=i(new Ni({color:12893615,transparent:!0,opacity:.52,side:si,depthWrite:!1,fog:!1})),tt=new De(st,W);tt.position.copy(k.position),tt.rotation.set(Math.PI/2.45,.25,-.3),e.add(tt)}}),{update(U){let C=-.38+Math.sin(U*.07)*.18,F=.42+Math.sin(U*.17)*.04,k=Math.cos(F);y.set(Math.sin(C)*k,Math.sin(F),Math.cos(C)*k).normalize(),T.set(Math.cos(C),0,-Math.sin(C)).normalize(),A.crossVectors(y,T).normalize(),_.makeBasis(A,y,T),a.quaternion.setFromRotationMatrix(_),a.position.copy(y).multiplyScalar(1.025),R.forEach(V=>{V.mesh.rotation.y=U*V.spin})},dispose(){t.remove(a),n.forEach(U=>U.dispose())}}}var CE={ink:"#f2f0ea",background:"#000000",center:[.66,.47],size:.94,craters:1,relief:1,maria:.6,spin:1,lightAngle:140,lightFront:.22,beltInner:1.22,beltOuter:2.45,thickness:.13,tilt:22,roll:30,rocks:5200,rockSize:1,dust:1,haze:1,beltShadow:.85,speed:1,stipple:"dither",stippleSize:1,levels:4,stars:1,grain:1,exposure:1,seed:7};function Zv(e){let t=String(e).trim().replace(/^#/,"");if(/^[0-9a-f]{3}$/i.test(t)&&(t=t.replace(/./g,i=>i+i)),!/^[0-9a-f]{6}$/i.test(t))return[0,0,0];let n=parseInt(t,16);return[(n>>16&255)/255,(n>>8&255)/255,(n&255)/255]}function gp(e,t,n,i){let s=1-Math.exp(-Math.max(n,0)*i);return e+(t-e)*s}function DD(e,t,n){let i=r=>Math.max(-1,Math.min(1,r)),s=Math.max(n.width,1),a=Math.max(n.height,1);return[i((e-n.left)/s*2-1),i(1-(t-n.top)/a*2)]}function LD(e){return[.35*Math.sin(e*.11)+.12*Math.sin(e*.27+1.7),.25*Math.sin(e*.15+.6)]}function NE(e){let t=Math.floor(e*9973+2654435769)>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}var qv=.24;function vp(e,t,n){let i=(e-t)/Math.max(n-t,.001);if(i<0||i>1)return 0;let s=(r,o,l)=>{let c=Math.max(0,Math.min(1,(l-r)/(o-r)));return c*c*(3-2*c)},a=s(0,.12,i)*(1-s(.72,1,i));return a*=1-.45*Math.exp(-(((i-.38)/.035)**2)),a*=1-.3*Math.exp(-(((i-.63)/.02)**2)),a}function UD(e,t=.006,n=.13,i=1.55){let s=1-Math.pow(n/t,-i);return t*Math.pow(1-e*s,-1/i)}function OD(e,t,n,i,s){let a=Math.max(e,1),r=Math.max(t,1),o=Math.tan(s*Math.PI/360);return i*r/(o*Math.max(n,.05)*Math.min(a,r))}function ID(e,t,n,i){let s=Math.max(t,1),a=Math.max(n,1),r=s/a,o=Math.max(0,Math.min(1,(r-.75)/.6)),l=.5+(e[0]-.5)*o,c=i*Math.min(s,a)*.5/s;return c<.5?l=Math.max(c,Math.min(1-c,l)):l=.5,[l,e[1]]}var xE=60,SE=16;function PD(e,t,n,i){let s=Number.isFinite(e)?n+e*.35:n,a=Number.isFinite(t)?i+t*.09:i;return[Math.max(-xE,Math.min(xE,s)),Math.max(-SE,Math.min(SE,a))]}var DE=["dither","halftone","none"];function BD(e){let t=(s,a,r,o)=>Number.isFinite(s)?Math.max(a,Math.min(r,s)):o,n=CE,i=t(e.beltInner,1.05,4,n.beltInner);return{...e,center:[t(e.center?.[0],-.5,1.5,n.center[0]),t(e.center?.[1],-.5,1.5,n.center[1])],size:t(e.size,.2,2,n.size),craters:t(e.craters,0,2,n.craters),relief:t(e.relief,0,3,n.relief),maria:t(e.maria,0,1,n.maria),spin:t(e.spin,-10,10,n.spin),lightAngle:t(e.lightAngle,-360,360,n.lightAngle),lightFront:t(e.lightFront,0,2,n.lightFront),beltInner:i,beltOuter:t(e.beltOuter,i+.2,6,Math.max(n.beltOuter,i+.2)),thickness:t(e.thickness,0,.6,n.thickness),tilt:t(e.tilt,2,80,n.tilt),roll:t(e.roll,-180,180,n.roll),rocks:Math.round(t(e.rocks,0,2e4,n.rocks)),rockSize:t(e.rockSize,.2,3,n.rockSize),dust:t(e.dust,0,3,n.dust),haze:t(e.haze,0,3,n.haze),beltShadow:t(e.beltShadow,0,1,n.beltShadow),speed:t(e.speed,0,20,n.speed),stipple:DE.includes(e.stipple)?e.stipple:n.stipple,stippleSize:t(e.stippleSize,1,12,n.stippleSize),levels:Math.round(t(e.levels,2,8,n.levels)),stars:t(e.stars,0,4,n.stars),grain:t(e.grain,0,3,n.grain),exposure:t(e.exposure,.1,5,n.exposure),seed:t(e.seed,0,1e6,n.seed)}}function zD(e){let t=(1+Math.sqrt(5))/2,n=[[-1,t,0],[1,t,0],[-1,-t,0],[1,-t,0],[0,-1,t],[0,1,t],[0,-1,-t],[0,1,-t],[t,0,-1],[t,0,1],[-t,0,-1],[-t,0,1]].map(([s,a,r])=>{let o=Math.hypot(s,a,r);return[s/o,a/o,r/o]}),i=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]];for(let s=0;s<e;s++){let a=new Map,r=(l,c)=>{let f=l<c?l+"_"+c:c+"_"+l,p=a.get(f);if(p!==void 0)return p;let[u,d,v]=[0,1,2].map(g=>(n[l][g]+n[c][g])/2),M=Math.hypot(u,d,v);return n.push([u/M,d/M,v/M]),a.set(f,n.length-1),n.length-1},o=[];for(let[l,c,f]of i){let p=r(l,c),u=r(c,f),d=r(f,l);o.push([l,p,d],[c,u,p],[f,d,u],[p,u,d])}i=o}return{verts:n,faces:i}}function FD(e){let t=(i,s,a)=>{let r=i*374761393+s*668265263+a*1274126177+e*69069|0;return r=Math.imul(r^r>>>13,1274126177),((r^r>>>16)>>>0)/4294967296},n=i=>i*i*(3-2*i);return(i,s,a)=>{let r=Math.floor(i),o=Math.floor(s),l=Math.floor(a),c=n(i-r),f=n(s-o),p=n(a-l),u=(d,v,M)=>d+(v-d)*M;return u(u(u(t(r,o,l),t(r+1,o,l),c),u(t(r,o+1,l),t(r+1,o+1,l),c),f),u(u(t(r,o,l+1),t(r+1,o,l+1),c),u(t(r,o+1,l+1),t(r+1,o+1,l+1),c),f),p)}}function ME(e,t){let{verts:n,faces:i}=zD(e),s=FD(t*131+17),a=NE(t*7.31+3),r=[],o=4+Math.floor(a()*4);for(let f=0;f<o;f++){let p=a()*2-1,u=a()*Math.PI*2,d=Math.sqrt(1-p*p);r.push([d*Math.cos(u),d*Math.sin(u),p,.62+a()*.28])}let l=new Float32Array(n.length*3);n.forEach(([f,p,u],d)=>{let v=(x,y)=>s(f*x+y,p*x+y*1.7,u*x-y),M=1+.42*(v(1.1,3)-.5)+.2*(v(2.6,9)-.5)+.08*(v(6,21)-.5),g=f*M,h=p*M,m=u*M;for(let[x,y,T,A]of r){let _=g*x+h*y+m*T;if(_>A){let E=(_-A)*.92;g-=x*E,h-=y*E,m-=T*E}}l[d*3]=g,l[d*3+1]=h,l[d*3+2]=m});let c=new en;return c.setAttribute("position",new Ke(l,3)),c.setIndex(i.flat()),c.computeVertexNormals(),c}var Yv=`
uniform vec3 uLight;
uniform float uIn;
uniform float uOut;
float hash13(vec3 p3) {
  p3 = fract(p3 * 0.1031);
  p3 += dot(p3, p3.zyx + 31.32);
  return fract((p3.x + p3.y) * p3.z);
}
float noise3(vec3 p) {
  vec3 i = floor(p), f = fract(p);
  vec3 u = f * f * (3.0 - 2.0 * f);
  float a = mix(mix(hash13(i), hash13(i + vec3(1, 0, 0)), u.x), mix(hash13(i + vec3(0, 1, 0)), hash13(i + vec3(1, 1, 0)), u.x), u.y);
  float b = mix(mix(hash13(i + vec3(0, 0, 1)), hash13(i + vec3(1, 0, 1)), u.x), mix(hash13(i + vec3(0, 1, 1)), hash13(i + vec3(1, 1, 1)), u.x), u.y);
  return mix(a, b, u.z);
}
float beltDensity(float r) {
  float t = (r - uIn) / (uOut - uIn);
  if (t < 0.0 || t > 1.0) return 0.0;
  float e = smoothstep(0.0, 0.12, t) * (1.0 - smoothstep(0.72, 1.0, t));
  e *= 1.0 - 0.45 * exp(-pow((t - 0.38) / 0.035, 2.0));
  e *= 1.0 - 0.3 * exp(-pow((t - 0.63) / 0.02, 2.0));
  return e;
}
// 1 in sunlight, 0 in the planet's shadow (soft at the edge).
float planetShadow(vec3 p) {
  float b = dot(p, uLight);
  if (b > 0.0) return 1.0;
  float d = sqrt(max(dot(p, p) - b * b, 0.0));
  return smoothstep(0.96, 1.04, d);
}
`,HD=`
attribute vec4 aOrbit;
attribute vec4 aSpin;
attribute vec4 aShape;
uniform float uTime;
uniform float uOmega;
varying vec3 vWorld;
varying vec3 vNormal;
varying vec3 vLocal;
varying float vTone;
varying float vSize;
mat3 axisAngle(vec3 a, float t) {
  float c = cos(t), s = sin(t), k = 1.0 - c;
  return mat3(
    c + a.x * a.x * k, a.y * a.x * k + a.z * s, a.z * a.x * k - a.y * s,
    a.x * a.y * k - a.z * s, c + a.y * a.y * k, a.z * a.y * k + a.x * s,
    a.x * a.z * k + a.y * s, a.y * a.z * k - a.x * s, c + a.z * a.z * k);
}
void main() {
  float r = aOrbit.x;
  float ang = aOrbit.y + uTime * uOmega * pow(r, -1.5);
  vec3 c = vec3(cos(ang) * r, aOrbit.z, -sin(ang) * r);
  mat3 R = axisAngle(normalize(aSpin.xyz), aSpin.w * uTime + aOrbit.y * 7.0);
  vec3 lp = R * (position * aShape.xyz) * aOrbit.w;
  vec3 ln = normalize(R * (normal / aShape.xyz));
  vec4 world = modelMatrix * vec4(c + lp, 1.0);
  vWorld = world.xyz;
  vNormal = normalize(mat3(modelMatrix) * ln);
  vLocal = position * aShape.xyz * 2.2 + aOrbit.y * 13.0;
  vTone = aShape.w;
  vSize = aOrbit.w;
  gl_Position = projectionMatrix * viewMatrix * world;
}
`,bE=`
varying vec3 vWorld;
varying vec3 vNormal;
varying vec3 vLocal;
varying float vTone;
varying float vSize;
void main() {
  vec3 n = normalize(vNormal);
  // Grit: a bump from object-space noise, applied without tangents.
  float h = (noise3(vLocal * 3.0) * 0.6 + noise3(vLocal * 8.0) * 0.4) * vSize * 0.14;
  vec3 dpx = dFdx(vWorld), dpy = dFdy(vWorld);
  vec3 r1 = cross(dpy, n), r2 = cross(n, dpx);
  float det = dot(dpx, r1);
  vec3 grad = sign(det) * (dFdx(h) * r1 + dFdy(h) * r2);
  n = normalize(abs(det) * n - grad);
  float ndl = dot(n, uLight);
  float sun = planetShadow(vWorld);
  float lit = max(ndl, 0.0) * sun;
  // Planetshine: the lit planet throws a little light back onto the rocks.
  vec3 toPlanet = normalize(-vWorld);
  float shine = max(dot(n, toPlanet), 0.0) * max(dot(-toPlanet, uLight), 0.0) * 0.06;
  float lum = vTone * (1.7 * lit + 0.02 + shine);
  gl_FragColor = vec4(vec3(lum), 1.0);
}
`,GD=`
varying vec3 vObj;
varying vec3 vWorld;
void main() {
  vObj = position;
  vec4 w = modelMatrix * vec4(position, 1.0);
  vWorld = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,VD=`
uniform sampler2D uSurf;
uniform vec3 uBeltN;
uniform float uRelief;
uniform float uBeltShadow;
uniform mat3 uRot;
varying vec3 vObj;
varying vec3 vWorld;
const float PI = 3.14159265;
vec4 surf(vec3 d) {
  vec2 uv = vec2(atan(d.z, d.x) / (2.0 * PI) + 0.5, asin(clamp(d.y, -1.0, 1.0)) / PI + 0.5);
  return texture2D(uSurf, uv);
}
void main() {
  vec3 d = normalize(vObj);
  vec3 a = abs(d.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
  vec3 t1 = normalize(cross(a, d));
  vec3 t2 = cross(d, t1);
  float e = 0.0024;
  vec4 s0 = surf(d);
  float h1 = surf(normalize(d + t1 * e)).r;
  float h2 = surf(normalize(d + t2 * e)).r;
  vec3 g = ((h1 - s0.r) * t1 + (h2 - s0.r) * t2) / e;
  mat3 M = uRot;
  vec3 n = normalize(M * normalize(d - uRelief * g));
  vec3 ng = normalize(M * d);
  vec3 V = normalize(cameraPosition - vWorld);
  float cosi = max(dot(n, uLight), 0.0);
  float cosg = dot(ng, uLight);
  // The geometric terminator wins, so relief never lights the night side.
  cosi *= smoothstep(-0.06, 0.16, cosg);
  float coso = max(dot(ng, V), 0.0);
  float ls = 2.0 * cosi / (cosi + coso + 0.05);
  float lit = mix(cosi, 0.5 * ls, 0.3);
  // Shadow band: where the ray to the light crosses the belt plane.
  float shade = 1.0;
  float den = dot(uLight, uBeltN);
  if (abs(den) > 1e-3) {
    float t = -dot(vWorld, uBeltN) / den;
    if (t > 0.0) {
      vec3 q = vWorld + uLight * t;
      float rr = length(q);
      float grit = 0.55 + 0.45 * noise3(q * 9.0);
      shade = 1.0 - uBeltShadow * beltDensity(rr) * grit;
    }
  }
  float albedo = s0.g;
  float lum = albedo * (1.45 * lit * shade + 0.012);
  gl_FragColor = vec4(vec3(lum), 1.0);
}
`,kD=`
uniform vec2 uSize;
uniform float uSeed;
uniform float uCraters;
uniform float uMaria;
const float PI = 3.14159265;
vec4 hash43(vec3 p) {
  vec4 p4 = fract(vec4(p.xyzx) * vec4(0.1031, 0.1030, 0.0973, 0.1099));
  p4 += dot(p4, p4.wzxy + 33.33);
  return fract((p4.xxyz + p4.yzzw) * p4.zywx);
}
float smin(float a, float b, float k) { float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0); return mix(b, a, h) - k * h * (1.0 - h); }
float smax(float a, float b, float k) { return -smin(-a, -b, k); }
float craterLayer(vec3 p, float scale, float dens, float seed) {
  vec3 g = p * scale + seed;
  vec3 i = floor(g), f = g - i;
  float h = 0.0;
  for (int z = -1; z <= 1; z++)
  for (int y = -1; y <= 1; y++)
  for (int x = -1; x <= 1; x++) {
    vec3 o = vec3(float(x), float(y), float(z));
    vec4 rnd = hash43(i + o + seed * 1.37);
    if (rnd.w > dens) continue;
    float rad = 0.16 + 0.3 * fract(rnd.w * 91.7 + rnd.x * 3.1);
    vec3 c = o + 0.15 + rnd.xyz * 0.7;
    float q = length(f - c) / rad;
    if (q > 1.9) continue;
    float cav = q * q - 1.0;
    float rimX = min(q - 1.75, 0.0);
    float age = fract(rnd.x * 17.3 + rnd.y * 5.1);
    float rim = (0.18 + 0.3 * age) * rimX * rimX;
    float s = smax(cav, -0.3 - 0.2 * age, 0.3);
    s = smin(s, rim, 0.32);
    h += s * rad * (0.35 + 0.65 * age);
  }
  return h / scale;
}
float fbm(vec3 p) {
  float s = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) { s += a * noise3(p); p = p * 2.03 + 11.7; a *= 0.5; }
  return s;
}
void main() {
  vec2 uv = gl_FragCoord.xy / uSize;
  float lon = (uv.x - 0.5) * 2.0 * PI;
  float lat = (uv.y - 0.5) * PI;
  vec3 d = vec3(cos(lat) * cos(lon), sin(lat), cos(lat) * sin(lon));
  vec3 p = d + uSeed * 0.731;
  float mare = smoothstep(0.47, 0.6, fbm(p * 1.4 + 3.0)) * uMaria;
  float ridge = 1.0 - abs(fbm(p * 2.2 + 7.0) * 2.0 - 1.0);
  float terrain = (fbm(p * 4.0) - 0.5) * 0.07 + ridge * ridge * 0.035 + (fbm(p * 16.0) - 0.5) * 0.012;
  float k = uCraters;
  float cr = craterLayer(d, 2.6, 0.22 * k, uSeed) * 1.3
           + craterLayer(d, 6.0, 0.36 * k, uSeed + 7.0)
           + craterLayer(d, 13.0, 0.45 * k, uSeed + 13.0)
           + craterLayer(d, 29.0, 0.5 * k, uSeed + 29.0) * 0.9;
  float h = terrain * (1.0 - 0.7 * mare) + cr * (1.0 - 0.45 * mare) * 0.5;
  float albedo = 0.86 - 0.32 * mare + 0.1 * (fbm(p * 9.0) - 0.5) + 0.6 * clamp(-cr, 0.0, 0.05);
  gl_FragColor = vec4(h, clamp(albedo, 0.2, 1.0), 0.0, 1.0);
}
`,XD=`
attribute vec4 aOrbit;
attribute float aTone;
uniform float uTime;
uniform float uOmega;
uniform float uPx;
varying float vLum;
void main() {
  float r = aOrbit.x;
  float ang = aOrbit.y + uTime * uOmega * pow(r, -1.5);
  vec4 world = modelMatrix * vec4(cos(ang) * r, aOrbit.z, -sin(ang) * r, 1.0);
  vec4 mv = viewMatrix * world;
  float px = aOrbit.w * uPx / -mv.z;
  // Sub-pixel grains fade by area instead of fattening to one pixel.
  vLum = aTone * planetShadow(world.xyz) * min(px * px, 1.0);
  gl_PointSize = max(px, 1.0);
  gl_Position = projectionMatrix * mv;
}
`,EE=`
varying float vLum;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float a = smoothstep(0.5, 0.2, length(c));
  gl_FragColor = vec4(vec3(vLum * a), 1.0);
}
`,WD=`
varying vec3 vLocal;
varying vec3 vWorld;
void main() {
  vLocal = position;
  vec4 w = modelMatrix * vec4(position, 1.0);
  vWorld = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,qD=`
uniform float uTime;
uniform float uOmega;
uniform float uHaze;
uniform float uLayer;
varying vec3 vLocal;
varying vec3 vWorld;
void main() {
  float r = length(vLocal.xz);
  float ang = atan(-vLocal.z, vLocal.x) - uTime * uOmega * 0.3;
  vec3 q = vec3(cos(ang) * r, sin(ang) * r, uLayer) * 2.2;
  float n = noise3(q) * 0.6 + noise3(q * 2.7 + 5.0) * 0.4;
  float d = beltDensity(r) * smoothstep(0.22, 0.85, n);
  float lum = d * uHaze * 0.13 * (0.12 + 0.88 * planetShadow(vWorld));
  gl_FragColor = vec4(vec3(lum), 1.0);
}
`,YD=`
attribute vec4 aShape;
attribute vec2 aPh;
varying vec3 vWorld;
varying vec3 vNormal;
varying vec3 vLocal;
varying float vTone;
varying float vSize;
void main() {
  mat4 M = modelMatrix * instanceMatrix;
  vec4 world = M * vec4(position, 1.0);
  vWorld = world.xyz;
  vNormal = normalize(transpose(inverse(mat3(M))) * normal);
  vLocal = position * aShape.xyz * 2.2 + aPh.x * 13.0;
  vTone = aShape.w;
  vSize = aPh.y;
  gl_Position = projectionMatrix * viewMatrix * world;
}
`,ZD=`
attribute float aSize;
attribute float aTone;
uniform float uPx;
varying float vLum;
void main() {
  vec4 mv = viewMatrix * vec4(position, 1.0);
  float px = aSize * uPx / -mv.z;
  vLum = aTone * planetShadow(position) * min(px * px, 1.0) * 1.3;
  gl_PointSize = max(px, 1.0);
  gl_Position = projectionMatrix * mv;
}
`,JD=`
attribute vec2 aStar;
uniform float uDpr;
varying float vLum;
void main() {
  vLum = aStar.y;
  gl_PointSize = aStar.x * uDpr;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,KD=`
varying float vLum;
void main() {
  float a = smoothstep(0.5, 0.1, length(gl_PointCoord - 0.5));
  gl_FragColor = vec4(vec3(vLum * a), 1.0);
}
`,TE=`
void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }
`,QD=`
uniform sampler2D uScene;
uniform vec2 uRes;
uniform float uCell;
uniform float uMode;
uniform float uLevels;
uniform float uExposure;
uniform float uGrain;
uniform vec3 uInk;
uniform vec3 uBg;
float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float tone(vec2 uv) {
  float x = texture2D(uScene, uv).r;
  float l = 1.0 - exp(-x * uExposure * 2.6);
  return pow(clamp(l, 0.0, 1.0), 1.2);
}
void main() {
  vec2 fc = gl_FragCoord.xy;
  float v;
  if (uMode < 0.5) {
    // Dither: one tone per grain cell, thresholded against blue-ish noise.
    vec2 cell = floor(fc / uCell);
    float L = tone((cell + 0.5) * uCell / uRes);
    L += uGrain * 0.012 * step(0.985, hash12(cell + 3.1));
    float thr = mix(ign(cell), hash12(cell), 0.45);
    float n = uLevels - 1.0;
    v = clamp(floor(L * n + thr) / n, 0.0, 1.0);
  } else if (uMode < 1.5) {
    // Halftone: a 45-degree dot screen, dot area follows the tone.
    float p = uCell * 2.4;
    mat2 R = mat2(0.7071, 0.7071, -0.7071, 0.7071);
    vec2 g = R * fc / p;
    vec2 id = floor(g) + 0.5;
    vec2 ctr = transpose(R) * (id * p);
    float L = tone(ctr / uRes);
    float rad = sqrt(L) * 0.72;
    float dist = length(g - id);
    float aa = 0.7 / p;
    v = smoothstep(rad + aa, rad - aa, dist);
  } else {
    float L = tone(fc / uRes);
    v = clamp(L + uGrain * 0.03 * (hash12(fc) - 0.5), 0.0, 1.0);
  }
  gl_FragColor = vec4(mix(uBg, uInk, v), 1.0);
}
`,AE="a,button,input,textarea,select,label,summary,[role=button],[contenteditable]";function jD(e,t,n){let i=e.getBoundingClientRect(),s=Math.ceil(i.width)+4,a=Math.ceil(i.height)+4,r=[];if(s<3||a<3)return r;let o=document.createElement("canvas");o.width=s,o.height=a;let l=o.getContext("2d",{willReadFrequently:!0});if(!l)return r;l.fillStyle="#fff",l.textAlign="center",l.textBaseline="middle";let c=document.createTreeWalker(e,NodeFilter.SHOW_TEXT),f=document.createRange();for(let v=c.nextNode();v;v=c.nextNode()){let M=v.textContent||"",g=v.parentElement;if(!g)continue;let h=getComputedStyle(g);l.font=h.font||h.fontWeight+" "+h.fontSize+" "+h.fontFamily;for(let m=0;m<M.length;m++){if(!M[m].trim())continue;f.setStart(v,m),f.setEnd(v,m+1);let x=f.getBoundingClientRect();x.width&&l.fillText(M[m],x.left-i.left+x.width/2+2,x.top-i.top+x.height/2+2)}}let p=l.getImageData(0,0,s,a).data,u=0;for(let v=3;v<p.length;v+=4)p[v]>110&&u++;let d=Math.max(1.5,Math.sqrt(u/n));for(let v=0;v<a;v+=d)for(let M=0;M<s;M+=d){let g=M+Math.random()*d*.8,h=v+Math.random()*d*.8;p[(Math.min(a-1,Math.floor(h))*s+Math.min(s-1,Math.floor(g)))*4+3]>110&&r.push(i.left-t.left+g-2,i.top-t.top+h-2)}return r}var _p=28,wE=1536,RE=768;function $D(e){return[e.seed,e.rocks,e.rockSize,e.dust,e.beltInner,e.beltOuter,e.thickness,e.stars,e.craters,e.maria].join("|")}function tL(e,t,n,i=!1){let s=[],a=Z=>(s.push(Z),Z),r=NE(t.seed),o=()=>{let Z=Math.max(r(),1e-6);return Math.sqrt(-2*Math.log(Z))*Math.cos(2*Math.PI*r())},l={uLight:{value:new B(-.6,.55,.6).normalize()},uIn:{value:t.beltInner},uOut:{value:t.beltOuter},uTime:{value:0},uOmega:{value:qv}},c=(Z,K,ct,Rt={})=>a(new di({uniforms:{...l,...ct},vertexShader:Yv+Z,fragmentShader:Yv+K,...Rt})),f=new Pr,p=new ni(_p,1,.1,400),u=a(new qn(wE,RE,{type:mi,minFilter:Rn,magFilter:Rn,wrapS:Ya,wrapT:Xi,generateMipmaps:!1,depthBuffer:!1})),d=a(new en);d.setAttribute("position",new Ke(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let v=new zr(-1,1,1,-1,0,1);{let Z=new di({uniforms:{uSize:{value:new Xt(wE,RE)},uSeed:{value:t.seed%97*1.618},uCraters:{value:t.craters},uMaria:{value:t.maria},uIn:{value:0},uOut:{value:1},uLight:{value:new B}},vertexShader:TE,fragmentShader:Yv+kD}),K=new Pr,ct=new De(d,Z);ct.frustumCulled=!1,K.add(ct),e.setRenderTarget(u),e.render(K,v),e.setRenderTarget(null),Z.dispose()}let M=c(GD,VD,{uSurf:{value:u.texture},uBeltN:{value:new B(0,1,0)},uRelief:{value:t.relief},uBeltShadow:{value:t.beltShadow},uRot:{value:new kt}}),g=a(new Qa(1,192,128)),h=new qi;h.rotation.set(-.25,0,.38);let m=new De(g,M);h.add(m),f.add(h);let x=i?yE(f,m):null,y=new qi;f.add(y);let T=[],A=Array.from({length:26},()=>{let Z=0;for(let K=0;K<40&&(Z=t.beltInner+r()*(t.beltOuter-t.beltInner),!(r()<vp(Z,t.beltInner,t.beltOuter)));K++);return{r:Z,ph:r()*Math.PI*2}});for(let Z=0;Z<t.rocks;Z++){let K=0,ct=r()*Math.PI*2;if(r()<.3){let qt=A[Math.floor(r()*A.length)];K=qt.r+o()*.08,ct=qt.ph+o()*.22}else for(let qt=0;qt<40&&(K=t.beltInner+r()*(t.beltOuter-t.beltInner),!(r()<vp(K,t.beltInner,t.beltOuter)));qt++);let Rt=(K-t.beltInner)/(t.beltOuter-t.beltInner),Mt=UD(r())*t.rockSize,ft=o()*t.thickness*(.55+.8*Rt)*(Mt>.05?.5:1);T.push({r:K,ph:ct,y:ft,s:Mt})}let _=6,E=[{detail:1,test:Z=>Z<.016},{detail:2,test:Z=>Z>=.016&&Z<.045},{detail:3,test:Z=>Z>=.045}],L=c(HD,bE,{}),R=[],O=[];for(let Z of E){let K=T.filter(ct=>Z.test(ct.s));for(let ct=0;ct<_;ct++){let Rt=K.filter((He,nn)=>nn%_===ct);if(!Rt.length)continue;let Mt=a(ME(Z.detail,t.seed*10+ct));Z.detail===1&&O.push(Mt);let ft=a(new fu);ft.index=Mt.index,ft.setAttribute("position",Mt.getAttribute("position")),ft.setAttribute("normal",Mt.getAttribute("normal"));let qt=new Float32Array(Rt.length*4),Bt=new Float32Array(Rt.length*4),wt=new Float32Array(Rt.length*4);Rt.forEach((He,nn)=>{qt.set([He.r,He.ph,He.y,He.s],nn*4);let je=r()*2-1,on=r()*Math.PI*2,Ye=Math.sqrt(1-je*je),Zi=(.15+r()*.9)*(He.s>.05?.35:1)*(r()<.5?-1:1);Bt.set([Ye*Math.cos(on),Ye*Math.sin(on),je,Zi],nn*4);let Ue=.55+r()*.45;wt.set([1+r()*.6,Ue,.75+r()*.35,.5+r()*.5],nn*4)});let Qe=new Di(qt,4);Z.detail>1&&Rt.forEach((He,nn)=>{R.push({attr:Qe,i:nn,r:He.r,ph:He.ph,y:He.y,s:He.s,form:Array.from(wt.subarray(nn*4,nn*4+4)),spin:Array.from(Bt.subarray(nn*4,nn*4+4)),base:Mt})}),ft.setAttribute("aOrbit",Qe),ft.setAttribute("aSpin",new Di(Bt,4)),ft.setAttribute("aShape",new Di(wt,4)),ft.instanceCount=Rt.length;let Ve=new De(ft,L);Ve.frustumCulled=!1,y.add(Ve)}}let P={value:500},U=Math.round(42e3*t.dust);if(U>0){let Z=new Float32Array(U*4),K=new Float32Array(U);for(let ft=0;ft<U;ft++){let qt=0;for(let wt=0;wt<40&&(qt=t.beltInner*.97+r()*(t.beltOuter*1.06-t.beltInner*.97),!(r()<Math.max(vp(qt,t.beltInner,t.beltOuter),.04)));wt++);let Bt=(qt-t.beltInner)/(t.beltOuter-t.beltInner);Z.set([qt,r()*Math.PI*2,o()*t.thickness*(.7+.9*Bt),.003+r()*r()*.012],ft*4),K[ft]=.35+r()*.65}let ct=a(new en);ct.setAttribute("position",new Ke(new Float32Array(U*3),3)),ct.setAttribute("aOrbit",new Ke(Z,4)),ct.setAttribute("aTone",new Ke(K,1));let Rt=c(XD,EE,{uPx:P},{transparent:!0,depthWrite:!1,blending:nr}),Mt=new Br(ct,Rt);Mt.frustumCulled=!1,y.add(Mt)}let C=a(new Ka(t.beltInner*.95,t.beltOuter*1.04,256,16));C.rotateX(-Math.PI/2);let F=[];[-.55,0,.55].forEach((Z,K)=>{let ct=c(WD,qD,{uHaze:{value:1},uLayer:{value:K*3.7}},{transparent:!0,depthWrite:!1,blending:nr,side:si});F.push(ct);let Rt=new De(C,ct);Rt.position.y=Z*t.thickness,y.add(Rt)});let k=Math.round(700*t.stars),V=null;if(k>0){let Z=new Float32Array(k*3),K=new Float32Array(k*2);for(let Mt=0;Mt<k;Mt++){let ft=r()*2-1,qt=r()*Math.PI*2,Bt=Math.sqrt(1-ft*ft);Z.set([Bt*Math.cos(qt)*150,ft*150,Bt*Math.sin(qt)*150],Mt*3);let wt=Math.pow(r(),3);K.set([1+wt*1.6,.12+.75*wt],Mt*2)}let ct=a(new en);ct.setAttribute("position",new Ke(Z,3)),ct.setAttribute("aStar",new Ke(K,2)),V=c(JD,KD,{uDpr:{value:1}},{transparent:!0,depthWrite:!1,blending:nr});let Rt=new Br(ct,V);Rt.frustumCulled=!1,f.add(Rt)}let st=a(new qn(4,4,{type:mi,samples:4})),W=a(new di({uniforms:{uScene:{value:st.texture},uRes:{value:new Xt(1,1)},uCell:{value:2},uMode:{value:0},uLevels:{value:4},uExposure:{value:1},uGrain:{value:1},uInk:{value:new B},uBg:{value:new B}},vertexShader:TE,fragmentShader:QD,depthTest:!1,depthWrite:!1})),tt=new Pr,nt=new De(d,W);nt.frustumCulled=!1,tt.add(nt);let At=new B,Ft=c(YD,bE,{}),Q=new ce,ot=new B,St=new B,Ut=new fi,_t=new B,zt=Math.tan(_p*Math.PI/360),pe=Z=>qv*Math.pow(Z,-1.5),Et=(Z,K,ct,Rt,Mt,ft)=>{p.getWorldDirection(_t),ft.set(Z/ct*2-1,1-K/Rt*2,.5).unproject(p).sub(p.position).normalize();let qt=ft.dot(_t),Bt=Math.abs(qt)<1e-6?0:ot.copy(Mt).sub(p.position).dot(_t)/qt;return ft.multiplyScalar(Bt).add(p.position)},Kt=(Z,K,ct)=>{p.getWorldDirection(_t);let Rt=ot.copy(Z).sub(p.position).dot(_t);return ot.copy(Z).project(p),{x:(ot.x+1)/2*K,y:(1-ot.y)/2*ct,ppu:ct/(2*Math.max(Rt,.001)*zt),front:Rt>0}},oe=(Z,K)=>{let ct=ot.copy(Z).sub(p.position),Rt=ct.length();ct.divideScalar(Rt);let Mt=p.position.dot(ct),ft=Mt*Mt-(p.position.lengthSq()-1);return ft<0?!1:-Mt-Math.sqrt(ft)<Rt-K},it=null,Fe=[],Le=()=>{it&&(f.remove(it.mesh),it.mesh.dispose(),it.geo.dispose(),Fe.push({pick:it.pick,t:0}),it=null)},dn=(Z,K,ct,Rt)=>{if(it){let Ue=Kt(it.pos,ct,Rt);if(Math.hypot(Ue.x-Z,Ue.y-K)<Math.max(it.pick.s*1.6*Ue.ppu,22))return it.held=!0,it.offset.copy(it.pos).sub(Et(Z,K,ct,Rt,it.pos,new B)),it.goal.copy(it.pos),it.vel.set(0,0,0),!0;Le()}let Mt=l.uTime.value,ft=null,qt=1/0,Bt=new B;for(let Ue of R){if(Ue.attr.getW(Ue.i)<Ue.s*.99)continue;let gi=Ue.ph+Mt*pe(Ue.r);Bt.set(Math.cos(gi)*Ue.r,Ue.y,-Math.sin(gi)*Ue.r).applyMatrix4(y.matrixWorld);let Cs=Kt(Bt,ct,Rt);if(!Cs.front)continue;let sr=Ue.s*1.3*Cs.ppu,qr=Math.hypot(Cs.x-Z,Cs.y-K);if(qr>Math.max(sr*1.4,14)||oe(Bt,Ue.s))continue;let Yr=qr/Math.max(sr,4)-Ue.s*4;Yr<qt&&(qt=Yr,ft=Ue)}if(!ft)return!1;let wt=ft,Qe=wt.ph+Mt*pe(wt.r),Ve=new B(Math.cos(Qe)*wt.r,wt.y,-Math.sin(Qe)*wt.r).applyMatrix4(y.matrixWorld),He=new B(wt.spin[0],wt.spin[1],wt.spin[2]).normalize(),nn=new fi().setFromAxisAngle(He,-(wt.spin[3]*Mt+wt.ph*7)).premultiply(y.quaternion),je=new en;je.setIndex(wt.base.index),je.setAttribute("position",wt.base.getAttribute("position")),je.setAttribute("normal",wt.base.getAttribute("normal")),je.setAttribute("aShape",new Di(new Float32Array(wt.form),4)),je.setAttribute("aPh",new Di(new Float32Array([wt.ph,wt.s]),2));let on=new xl(je,Ft,1);on.frustumCulled=!1;let Ye=new B(wt.form[0],wt.form[1],wt.form[2]).multiplyScalar(wt.s);on.setMatrixAt(0,Q.compose(Ve,nn,Ye)),f.add(on),wt.attr.setW(wt.i,0),wt.attr.needsUpdate=!0;let Zi=Ve.clone().sub(Et(Z,K,ct,Rt,Ve,new B));return it={pick:wt,mesh:on,geo:je,pos:Ve,vel:new B,quat:nn,scale:Ye,axis:He.applyQuaternion(y.quaternion),rate:wt.spin[3]*2.5,held:!0,age:0,goal:Ve.clone(),offset:Zi},!0},_e=(Z,K,ct,Rt,Mt)=>{if(!it||!it.held)return;let ft=it.goal.clone();Et(Z,K,ct,Rt,it.pos,it.goal).add(it.offset),Mt>1e-4&&it.vel.lerp(ft.sub(it.goal).multiplyScalar(-1/Mt),.45)},qe=()=>{!it||!it.held||(it.held=!1,it.age=0,it.vel.length()>30&&it.vel.setLength(30))},ye=12e3,he=new Float32Array(ye*3),Ae=new Float32Array(ye*3),pn=new Float32Array(ye),I=new Float32Array(ye),mn=new Float32Array(ye),le=new Float32Array(ye*3),fe=0,pt=0,xe=a(new en),Ot=new Ke(he,3).setUsage(Su),vt=new Ke(pn,1).setUsage(Su),w=new Ke(I,1).setUsage(Su);xe.setAttribute("position",Ot),xe.setAttribute("aSize",vt),xe.setAttribute("aTone",w),xe.setDrawRange(0,0);let S=c(ZD,EE,{uPx:P},{transparent:!0,depthWrite:!1,blending:nr}),z=new Br(xe,S);z.frustumCulled=!1,f.add(z);let at=160,$=O[0]??a(ME(1,t.seed*10)),rt=a(new en);rt.setIndex($.index),rt.setAttribute("position",$.getAttribute("position")),rt.setAttribute("normal",$.getAttribute("normal"));let ut=new Float32Array(at*4),Y=new Float32Array(at*2);for(let Z=0;Z<at;Z++)ut.set([1+r()*.6,.55+r()*.45,.75+r()*.35,.6+r()*.4],Z*4),Y.set([r()*9,.02],Z*2);rt.setAttribute("aShape",new Di(ut,4));let J=new Di(Y,2);rt.setAttribute("aPh",J);let lt=a(new xl(rt,Ft,at));lt.frustumCulled=!1,lt.count=0,f.add(lt);let N=Array.from({length:at},()=>({slot:-1,q:new fi,axis:new B(0,1,0),rate:0,s:.02})),j=0,q=new B,gt=(Z,K,ct,Rt,Mt)=>{let ft=K+Rt*pe(Z);return Mt.set(Math.cos(ft)*Z,ct,-Math.sin(ft)*Z).applyMatrix4(y.matrixWorld)},dt=new ce,mt=(Z,K,ct)=>{let Rt=l.uTime.value,Mt=n.current;dt.copy(y.matrixWorld).invert();let ft=Z.length/3,qt=Math.max(18,Math.floor(ft/50));for(let Bt=0;Bt<ft;Bt++){let wt=fe;fe=(fe+1)%ye,pt=Math.min(ye,pt+1);let Qe=Z[Bt*3],Ve=Z[Bt*3+1],He=Z[Bt*3+2];he[wt*3]=Qe,he[wt*3+1]=Ve,he[wt*3+2]=He,ot.set(Qe-K.x,Ve-K.y,He-K.z);let nn=ot.length();ot.normalize();let je=(.35+r()*1.1)*Math.exp(-nn*.45)+.12;Ae[wt*3]=ot.x*je+ct.x*.22+(r()-.5)*.2,Ae[wt*3+1]=ot.y*je+ct.y*.22+(r()-.5)*.2,Ae[wt*3+2]=ot.z*je+ct.z*.22+(r()-.5)*.2,pn[wt]=.004+r()*r()*.016,I[wt]=.55+r()*.45,mn[wt]=0,St.set(Qe,Ve,He).applyMatrix4(dt);let on=Mt.beltInner;for(let Ye=0;Ye<30&&(on=Mt.beltInner+r()*(Mt.beltOuter-Mt.beltInner),!(r()<vp(on,Mt.beltInner,Mt.beltOuter)));Ye++);if(le[wt*3]=on,le[wt*3+1]=Math.atan2(-St.z,St.x)-Rt*pe(on)+o()*.12,le[wt*3+2]=o()*Mt.thickness*.8,Bt%qt===qt-1){for(let Zi of N)Zi.slot===wt&&(Zi.slot=-1);let Ye=N[j];Ye.slot=wt,Ye.s=.008+r()*.02,Ye.axis.set(r()-.5,r()-.5,r()-.5).normalize(),Ye.rate=(r()-.5)*6,Ye.q.setFromAxisAngle(Ye.axis,r()*6),Y[j*2+1]=Ye.s,pn[wt]=0,j=(j+1)%at,lt.count=Math.min(at,lt.count+1)}}J.needsUpdate=!0,vt.needsUpdate=!0,w.needsUpdate=!0,xe.setDrawRange(0,pt)};return{render:({time:Z,width:K,height:ct,dpr:Rt,par:Mt,quality:ft,tiltOffset:qt})=>{let Bt=n.current,wt=Math.min(Rt,1.5)/Rt*ft,Qe=Math.max(1,Math.round(K*wt)),Ve=Math.max(1,Math.round(ct*wt));(st.width!==Qe||st.height!==Ve)&&st.setSize(Qe,Ve);let He=Bt.lightAngle*Math.PI/180;l.uLight.value.set(Math.cos(He)*.9,Math.sin(He)*.9,Bt.lightFront).normalize(),l.uTime.value=Z,l.uOmega.value=qv;let nn=Math.max(2,Math.min(80,Bt.tilt+qt));y.rotation.set(nn*Math.PI/180,0,Bt.roll*Math.PI/180,"ZXY"),y.updateMatrixWorld(),At.set(0,1,0).applyQuaternion(y.quaternion),M.uniforms.uBeltN.value.copy(At),M.uniforms.uRelief.value=Bt.relief,M.uniforms.uBeltShadow.value=Bt.beltShadow,m.rotation.y=Z*.018*Bt.spin,m.updateMatrixWorld(!0),M.uniforms.uRot.value.setFromMatrix4(m.matrixWorld);for(let b of F)b.uniforms.uHaze.value=Bt.haze;V&&(V.uniforms.uDpr.value=Rt*wt),P.value=Ve/(2*Math.tan(_p*Math.PI/360)),it&&(it.mesh.setMatrixAt(0,Q.compose(it.pos,it.quat,it.scale)),it.mesh.instanceMatrix.needsUpdate=!0);let je=OD(K,ct,Bt.size,t.beltOuter,_p),on=Mt[0]*.13,Ye=Mt[1]*.08;p.position.set(Math.sin(on)*Math.cos(Ye)*je,Math.sin(Ye)*je,Math.cos(on)*Math.cos(Ye)*je),p.lookAt(0,0,0),p.aspect=K/ct,p.updateProjectionMatrix();let[Zi,Ue]=ID(Bt.center,K,ct,Bt.size);p.projectionMatrix.elements[8]=-(Zi-.5)*2,p.projectionMatrix.elements[9]=-(.5-Ue)*2,p.projectionMatrixInverse.copy(p.projectionMatrix).invert(),x&&x.update(Z),e.setRenderTarget(st),e.setClearColor(0,1),e.clear(),e.render(f,p),e.setRenderTarget(null);let gi=W.uniforms;gi.uRes.value.set(K,ct),gi.uCell.value=Math.max(1,Math.round(Bt.stippleSize*Rt)),gi.uMode.value=DE.indexOf(Bt.stipple),gi.uLevels.value=Bt.levels,gi.uExposure.value=Bt.exposure,gi.uGrain.value=Bt.grain;let[Cs,sr,qr]=Zv(Bt.ink),[Yr,yp,wu]=Zv(Bt.background);gi.uInk.value.set(Cs,sr,qr),gi.uBg.value.set(Yr,yp,wu),e.render(tt,v)},grab:dn,drag:_e,release:qe,step:(Z,K,ct)=>{let Rt=l.uTime.value;if(it)if(it.age+=Z,it.quat.premultiply(Ut.setFromAxisAngle(it.axis,it.rate*Z)),it.held)it.pos.lerp(it.goal,1-Math.exp(-Z*22));else{let Mt=Math.max(it.pos.lengthSq(),.3);it.vel.addScaledVector(it.pos,-1.2/(Mt*Math.sqrt(Mt))*Z),it.pos.addScaledVector(it.vel,Z);let ft=Kt(it.pos,K,ct),qt=!ft.front||ft.x<-200||ft.y<-200||ft.x>K+200||ft.y>ct+200;if(it.pos.length()<1+it.pick.s*.6){let Bt=[];for(let Qe=0;Qe<260;Qe++)St.set(r()-.5,r()-.5,r()-.5).normalize().multiplyScalar(it.pick.s*1.4*r()),Bt.push(it.pos.x+St.x,it.pos.y+St.y,it.pos.z+St.z);let wt=it.vel.clone().reflect(it.pos.clone().normalize()).multiplyScalar(.3);mt(Bt,it.pos.clone().multiplyScalar(.98),wt),Le()}else(qt||it.age>16)&&Le()}for(let Mt=Fe.length-1;Mt>=0;Mt--){let ft=Fe[Mt];ft.t+=Z;let qt=Math.max(0,Math.min(1,(ft.t-.6)/1.4));ft.pick.attr.setW(ft.pick.i,ft.pick.s*qt*qt*(3-2*qt)),ft.pick.attr.needsUpdate=!0,qt>=1&&Fe.splice(Mt,1)}if(pt){for(let Mt=0;Mt<pt;Mt++){let ft=Mt*3;gt(le[ft],le[ft+1],le[ft+2],Rt,q);let qt=mn[Mt]+=Z;if(qt>30){he[ft]=q.x,he[ft+1]=q.y,he[ft+2]=q.z;continue}let Bt=Math.max(0,Math.min(1,(qt-.4)/4)),wt=Bt*Bt*.55,Qe=.5+1*Bt;Ae[ft]+=((q.x-he[ft])*wt-Ae[ft]*Qe)*Z,Ae[ft+1]+=((q.y-he[ft+1])*wt-Ae[ft+1]*Qe)*Z,Ae[ft+2]+=((q.z-he[ft+2])*wt-Ae[ft+2]*Qe)*Z,he[ft]+=Ae[ft]*Z,he[ft+1]+=Ae[ft+1]*Z,he[ft+2]+=Ae[ft+2]*Z}Ot.needsUpdate=!0;for(let Mt=0;Mt<lt.count;Mt++){let ft=N[Mt];if(ft.slot<0){lt.setMatrixAt(Mt,Q.makeScale(0,0,0));continue}ft.q.premultiply(Ut.setFromAxisAngle(ft.axis,ft.rate*Z*Math.max(.15,1-mn[ft.slot]/10))),ot.set(he[ft.slot*3],he[ft.slot*3+1],he[ft.slot*3+2]),St.set(ut[Mt*4],ut[Mt*4+1],ut[Mt*4+2]).multiplyScalar(ft.s),lt.setMatrixAt(Mt,Q.compose(ot,ft.q,St))}lt.instanceMatrix.needsUpdate=!0}},rockCircle:(Z,K)=>{if(!it)return null;let ct=Kt(it.pos,Z,K);return ct.front?{x:ct.x,y:ct.y,r:it.pick.s*1.25*ct.ppu}:null},burstScreen:(Z,K,ct,Rt,Mt)=>{let ft=Et(K,ct,Rt,Mt,new B,new B),qt=[],Bt=new B;for(let wt=0;wt<Z.length;wt+=2)Et(Z[wt],Z[wt+1],Rt,Mt,ft,Bt),qt.push(Bt.x,Bt.y,Bt.z);mt(qt,ft,it?it.vel.clone():new B)},dispose:()=>{x&&x.dispose(),it&&(it.mesh.dispose(),it.geo.dispose());for(let Z of s)Z.dispose()}}}function Jv({height:e="100svh",params:t,interactive:n=!0,system:i=!1,shatter:s=!0,reform:a=9e3,time:r,renderScale:o=1,children:l,className:c="","aria-label":f="A cratered planet with a belt of asteroids revolving around it"}){let p=rn.useRef(null),u=rn.useRef(null),[d,v]=rn.useState(!1),[M,g]=rn.useState(0),[h,m]=rn.useState(!1);rn.useEffect(()=>{let P=window.matchMedia("(prefers-reduced-motion: reduce)"),U=()=>m(P.matches);return U(),P.addEventListener("change",U),()=>P.removeEventListener("change",U)},[]);let x=rn.useMemo(()=>BD({...CE,...t??{}}),[t]),y=$D(x),T=rn.useRef(x);T.current=x;let A=rn.useRef(r);A.current=r;let _=rn.useRef(()=>{});rn.useEffect(()=>{_.current()},[x,r]),rn.useEffect(()=>{let P=u.current,U=p.current;if(!P||!U)return;let C;try{C=new dp({canvas:P,antialias:!1,alpha:!1,powerPreference:"high-performance"})}catch{v(!0);return}C.setPixelRatio(1),C.autoClear=!0;let F=tL(C,T.current,T,i),k=r!==void 0||h,V=1,st=1,W=1,tt=1,nt=1,At=1,Ft=()=>{nt=Math.max(1,P.clientWidth),At=Math.max(1,P.clientHeight),tt=Math.min(window.devicePixelRatio||1,2)*Math.max(.25,o),st=Math.max(1,Math.floor(P.clientWidth*tt)),W=Math.max(1,Math.floor(P.clientHeight*tt)),C.setSize(st,W,!1)};Ft();let Q=18,ot=0,St=[0,0],Ut=null,_t=-1/0,zt=0,pe=0,Et=null,Kt=new Map,oe=()=>{F.render({time:A.current??Q,width:st,height:W,dpr:tt,par:St,quality:V,tiltOffset:pe})};_.current=()=>{k&&oe()};let it=new ResizeObserver(()=>{Ft(),k&&oe()});it.observe(P);let Fe=vt=>{if(!n)return;if(Et&&vt.pointerId===Et.id){if(Et.rock){let S=U.getBoundingClientRect(),z=performance.now();F.drag(vt.clientX-S.left,vt.clientY-S.top,nt,At,(z-Et.t)/1e3),Et.t=z}else{let S=PD(vt.clientX-Et.x,vt.clientY-Et.y,zt,pe);zt=S[0],pe=S[1]}Et.x=vt.clientX,Et.y=vt.clientY}let w=vt.target;w&&w.closest&&w.closest(AE)||(Ut=DD(vt.clientX,vt.clientY,U.getBoundingClientRect()),_t=ot)},Le=()=>{Et||(Ut=null)},dn=vt=>{if(!n||k||vt.button>0)return;let w=vt.target;if(w&&w.closest&&w.closest(AE))return;vt.preventDefault();let S=U.getBoundingClientRect(),z=F.grab(vt.clientX-S.left,vt.clientY-S.top,nt,At);Et={id:vt.pointerId,x:vt.clientX,y:vt.clientY,rock:z,t:performance.now()},U.setPointerCapture(vt.pointerId),U.style.cursor="grabbing"},_e=vt=>{!Et||vt.pointerId!==Et.id||(Et.rock&&F.release(),Et=null,U.style.cursor="",U.hasPointerCapture(vt.pointerId)&&U.releasePointerCapture(vt.pointerId))};U.addEventListener("pointermove",Fe),U.addEventListener("pointerleave",Le),U.addEventListener("pointerdown",dn),U.addEventListener("pointerup",_e),U.addEventListener("pointercancel",_e);let qe=0,ye=vt=>{vt.preventDefault(),cancelAnimationFrame(qe),qe=0},he=()=>g(vt=>vt+1);P.addEventListener("webglcontextlost",ye),P.addEventListener("webglcontextrestored",he);let Ae=!0,pn=()=>Ae&&!document.hidden&&!k,I=()=>{pn()&&!qe&&(fe=performance.now(),qe=requestAnimationFrame(Ot))},mn=new IntersectionObserver(([vt])=>{Ae=vt.isIntersecting,I()});mn.observe(U);let le=()=>{document.hidden?(cancelAnimationFrame(qe),qe=0):I()};document.addEventListener("visibilitychange",le);let fe=performance.now(),pt=0,xe=0,Ot=vt=>{if(qe=0,!pn())return;let w=vt-fe,S=Math.min(w/1e3,.05);fe=vt,ot+=S,Q+=S*(T.current.speed+zt),zt=gp(zt,0,S,Et?.6:.8),Et||(pe=gp(pe,0,S,.9)),F.step(S,nt,At);let z=s?F.rockCircle(nt,At):null;if(z){let rt=U.getBoundingClientRect();U.querySelectorAll("[data-shatter]").forEach(ut=>{let Y=ut;if(Kt.has(Y))return;let J=Y.getBoundingClientRect(),lt=Math.max(J.left-rt.left,Math.min(z.x,J.right-rt.left)),N=Math.max(J.top-rt.top,Math.min(z.y,J.bottom-rt.top));Math.hypot(lt-z.x,N-z.y)>z.r||(F.burstScreen(jD(Y,rt,4500),z.x,z.y,nt,At),Y.style.visibility="hidden",Kt.set(Y,ot))})}a>0&&Kt.forEach((rt,ut)=>{ot-rt<a/1e3||(Kt.delete(ut),ut.style.visibility="",ut.animate([{opacity:0,filter:"blur(6px)"},{opacity:1,filter:"blur(0px)"}],{duration:1400,easing:"ease-out"}))});let at=ot-_t>4,$=Ut&&!at?Ut:LD(ot);St=[gp(St[0],$[0],S,1.8),gp(St[1],$[1],S,1.8)],xe<300&&w<250&&(xe++,w>26&&pt++,xe%60===0&&(pt>30&&V>.55&&(V*=.8),pt=0)),oe(),qe=requestAnimationFrame(Ot)};return k?oe():qe=requestAnimationFrame(Ot),()=>{cancelAnimationFrame(qe),_.current=()=>{},it.disconnect(),mn.disconnect(),document.removeEventListener("visibilitychange",le),U.removeEventListener("pointermove",Fe),U.removeEventListener("pointerleave",Le),U.removeEventListener("pointerdown",dn),U.removeEventListener("pointerup",_e),U.removeEventListener("pointercancel",_e),U.style.cursor="",P.removeEventListener("webglcontextlost",ye),P.removeEventListener("webglcontextrestored",he),Kt.forEach((vt,w)=>w.style.visibility=""),F.dispose(),C.dispose()}},[n,i,s,a,h,o,M,y,r===void 0]);let[E,L,R]=Zv(x.ink).map(P=>Math.round(P*255)),O=typeof e=="number"?e+"px":e;return rn.createElement("section",{ref:p,className:"relative isolate w-full overflow-hidden "+c,style:{height:O,backgroundColor:x.background,color:x.ink,cursor:n&&!h?"grab":void 0,touchAction:n?"pan-y":void 0,userSelect:n&&!h?"none":void 0},"aria-label":f},d?rn.createElement("div",{"aria-hidden":"true",className:"absolute inset-0",style:{background:"radial-gradient(circle at "+(x.center[0]*100-3)+"% "+(x.center[1]*100-5)+"%, rgba("+E+","+L+","+R+",.85), rgba("+E+","+L+","+R+",.25) 14%, transparent 15%),radial-gradient(34% 9% at "+x.center[0]*100+"% "+x.center[1]*100+"%, rgba("+E+","+L+","+R+",.28), transparent 70%)"}}):rn.createElement("canvas",{ref:u,"aria-hidden":"true",className:"absolute inset-0 block",style:{maxWidth:"none",width:"100%",height:"100%"}}),l?rn.createElement("div",{className:"absolute inset-0 z-10"},l):null)}var la=null,Au=null;function eL(){return Wr.createElement(Jv,{height:"100%",system:!0,className:"asteroid-belt-planet-scene","aria-label":"\u5E26\u6709\u52A8\u6001\u9668\u77F3\u5E26\u7684\u9668\u51FB\u661F\u7403\uFF0C\u53EF\u62D6\u52A8\u9668\u77F3\u5E76\u6295\u63B7"},Wr.createElement("div",{className:"asteroid-planet-copy"},Wr.createElement("p",{"data-shatter":!0,className:"asteroid-planet-kicker"},"PERSONAL KNOWLEDGE BASE"),Wr.createElement("h1",{"data-shatter":!0,className:"asteroid-planet-title"},"\u5C0F\u6EAA\u5230\u5927\u201C\u4F55\u201D\u6F14\u5316\u8FC7\u7A0B"),Wr.createElement("p",{className:"asteroid-planet-sub"},"\u6280\u672F\u77E5\u8BC6\u79EF\u7D2F\u4E0E\u590D\u76D8 \u2014\u2014 \u628A\u8DD1\u901A\u8FC7\u4E00\u904D\u7684\u4E1C\u897F\uFF0C\u5199\u6210\u4E0B\u6B21\u80FD\u590D\u73B0\u7684\u6B65\u9AA4\u3002"),Wr.createElement("p",{className:"asteroid-planet-help"},"\u6EDA\u8F6E\u5411\u4E0A\u9A76\u5165\u5730\u8868 \xB7 \u6EDA\u8F6E\u5411\u4E0B\u9000\u51FA\u5B87\u5B99 \xB7 \u53EF\u6293\u53D6\u9668\u77F3\u5E76\u6295\u63B7")))}window.mountAsteroidPlanet=e=>{la&&Au&&Au!==e&&(la.unmount(),la=null),la||(Au=e,la=(0,LE.createRoot)(e),la.render(eL()));let t=e.querySelector(".asteroid-planet-loading");t&&t.remove()};window.unmountAsteroidPlanet=e=>{Au!==e||!la||(la.unmount(),la=null,Au=null)};})();
