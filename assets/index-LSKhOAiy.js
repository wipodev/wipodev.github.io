(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var Y,nn,$,r,i,a,o,s,c,l,u=Symbol.for(`pv`),d={},f=[],p=/^m(i|n|o|s|text|space)$/,m=Array.isArray,h=f.slice,g=Object.assign;function _(e){e&&e.parentNode&&e.remove()}function v(e,t,n,r,i){var a={type:e,props:t,key:n,ref:r,__k:null,__:null,__b:0,__e:null,__c:null,constructor:u,__v:i||++nn,__i:-1,__u:0};return!i&&Y.vnode&&Y.vnode(a),a}function y(e){return e.children}function b(e,t){this.props=e,this.context=t,this.__g=0}function x(e,t){if(t!=null){for(var n;t<e.__k.length;t++)if((n=e.__k[t])&&n.__e)return n.__e;if(typeof e.type!=`function`||e.props.__P)return null}return e.__&&x(e.__,e.__i+1)}function S(e){(8&e.__g||(e.__g|=8,$.push(e),i++))&&r==Y.debounceRendering||((r=Y.debounceRendering)||queueMicrotask)(C)}function C(){try{for(var e,t,n,o,s,c,l,d=1;$.length;)if(Y.__k&&Y.__k(),$.length>d&&$.sort(a),e=$.shift(),d=$.length,e&&8&e.__g&&(s=e.__P)&&(o=(t=e.__v).__e,c=[],l=[],(n=g({constructor:u},t)).__v=t.__v+1,Y.vnode&&Y.vnode(n),A(s,n,t,e.__n,s.namespaceURI,32&t.__u?[o]:null,c,o||x(t),32&t.__u,l),n.__v=t.__v,n.__.__k[n.__i]=n,M(c,n,l),t.__=t.__e=null,n.__e!=o))for(;(n=n.__)&&n.__c&&!n.props.__P;)n.__e=null,n.__k.some(function(e){return e&&(n.__e=e.__e)})}finally{(i=$.length)&&(r||queueMicrotask)(C)}}function ee(e,t,n,r,i,a,o,s,c,l,u){var p,h,g,_,v,y,b,x=r.__k||f;for(m(t)||(t=[t]),c=w(n,t,x,c,y=t.length),p=0;p<y;p++)(g=n.__k[p])!=null&&(h=~g.__i&&x[g.__i]||d,g.__i=p,b=A(e,g,h,i,a,o,s,c,l,u),_=g.__e,(h.ref!=g.ref||8&h.__u)&&(h.ref&&N(h.ref,null,g,h),g.ref&&u.push(g.ref,g.__c||_,g)),v||=_,!(4&g.__u)||g.__v&&c&&c==h.__e&&typeof g.type==`function`?typeof g.type==`function`&&b!==void 0?c=b:_&&(c=_.nextSibling):c=T(g,c,e,!h.__v),h.__&&(h.__=h.__e=null),g.__u&=-21);return n.__e=v,c}function w(e,t,n,r,i){var a,o,s,c,l,d,f,p,h,g=n.length,_=g,b=0,S=0,C=e.__k=Array(i);for(a=0;a<i;a++)(o=t[a])!=null&&typeof o!=`boolean`&&typeof o!=`function`?(typeof o!=`object`||o.constructor===String?o=C[a]=v(null,o):m(o)?o=C[a]=v(y,{children:o}):o.constructor===u&&o.__b?o=C[a]=v(o.type,o.props,o.key,o.ref,o.__v):C[a]=o,c=a+b,o.__=e,o.__b=e.__b+1,s=null,~(l=o.__i=E(o,n,c,_))&&(_--,(s=n[l])&&(s.__u|=2)),s&&s.__v?(o.__u|=16,l==c-1?b--:l==c+1?b++:l!=c&&(l>c?b--:b++,S=1)):(~l||(i>g?b--:i<g&&b++),typeof o.type!=`function`&&(o.__u|=4))):C[a]=null;if(S){for(d=[],f=[],a=0;a<i;a++)if((o=C[a])&&16&o.__u){for(b=0,p=d.length;b<p;)d[h=b+p>>1]<o.__i?b=h+1:p=h;d[b]=o.__i,f[a]=b+1}for(b=d.length;a--;)f[a]&&(f[a]==b?b--:C[a].__u|=4)}if(_)for(a=0;a<g;a++)!(s=n[a])||2&s.__u||(s.__e==r&&(r=x(s)),P(s,s));return r}function T(e,t,n,r){var i,a,o,s,c;if(typeof e.type==`function`){if(e.props.__P)return t;if(i=e.__k)for(a=0;a<i.length;a++)(o=i[a])&&(o.__=e,t=T(o,t,n,!1));return t}for(t&&!t.parentNode&&(t=x(e))&&!t.parentNode&&(t=null),s=e.__e,c=t;c&&c.nodeType==8;)c=c.nextSibling;for(s!=c&&(!r&&n.moveBefore&&s.parentNode?n.moveBefore(s,t):n.insertBefore(s,t||null)),t=s;(t&&=t.nextSibling)&&t.nodeType==8&&!t.data.startsWith(`$s`););return t}function E(e,t,n,r){var i,a=e.key,o=e.type,s=t[n],c=s&&!(2&s.__u);if(s===null&&a==null||c&&a==s.key&&o==s.type)return n;if(r>+!!c){for(i=n-1;i>=0;i--)if((s=t[i])&&!(2&s.__u)&&a==s.key&&o==s.type)return i;for(i=n+1;i<t.length;i++)if((s=t[i])&&!(2&s.__u)&&a==s.key&&o==s.type)return i}return-1}function D(e,t,n){n??=``,t[0]==`-`?e.setProperty(t,n):e[t]=n}function O(e,t,n,r,i){var a,o;if(t==`style`){if(typeof n==`string`)e.style.cssText=n;else{if(typeof r==`string`&&(e.style.cssText=r=``),r)for(t in r)n&&t in n||D(e.style,t);if(n)for(t in n)r&&n[t]===r[t]||D(e.style,t,n[t])}}else if(t[0]==`o`&&t[1]==`n`)typeof n!=`function`&&(n=null),(e.__e||={})[t]=n,n&&typeof r==`function`||(o=l[t]||(l[t]=k(t)),(e.__a||={})[t]=c,a=t!=(t=t.replace(s,`$1`)),(t=t.slice(2))[0]<`a`&&(t=t.toLowerCase()),n?e.addEventListener(t,o,a):e.removeEventListener(t,o,a));else{if(i==`http://www.w3.org/2000/svg`)t=t.replace(/xlink(H|:h)/,`h`).replace(/sName$/,`s`);else if(t!=`width`&&t!=`height`&&t!=`href`&&t!=`list`&&t!=`form`&&t!=`tabIndex`&&t!=`download`&&t!=`rowSpan`&&t!=`colSpan`&&t!=`role`&&t!=`popover`&&t in e)try{e[t]=n??``;return}catch{}if(typeof n==`function`)return;n==null||!1===n&&t[4]!=`-`?e.removeAttribute(t):e.setAttribute(t,t==`popover`&&n==1?``:n)}}function k(e){return function(t){var n=this.__e;if(n){if(n=n[e],t[o]==null)t[o]=c++;else if(t[o]<this.__a[e])return;return n(Y.event?Y.event(t):t)}}}function A(e,t,n,r,i,a,o,s,c,l){var d,p,m,h,v,S,C,w,T,E,D,O,k,A,M,N,F,I,L=t.type;if(t.constructor!==u)return null;128&n.__u&&(c=32&n.__u,d=n.__c.__z)&&(t.__u|=c,p=a=[],d.nodeType==8?s=j(d,a):a.push(d),s=a[0]||s),(d=Y.__b)&&d(t);e:if(typeof L==`function`){m=o.length;try{if(w=t.props,T=(d=L.prototype)&&d.render,E=(d=L.contextType)&&r[d.__c],D=d?E?E.props.value:d.__:r,(h=n.__c)?(t.__c=h,2&h.__g&&(h.__g|=1)):(T?t.__c=h=new L(w,D):(t.__c=h=new b(w,D),h.constructor=L,h.render=re),E&&E.sub(h),h.state||(h.state={}),h.__n=r,h.__g|=8,h.__h=[],h.__k=[]),T&&(h.__s||(h.__s=h.state),L.getDerivedStateFromProps&&(h.__s==h.state&&(h.__s=g({},h.__s)),g(h.__s,L.getDerivedStateFromProps(w,h.__s)))),v=h.props,S=h.state,h.__v=t,n.__c){if(w!==v&&T&&!L.getDerivedStateFromProps&&h.componentWillReceiveProps&&h.componentWillReceiveProps(w,D),t.__v==n.__v&&!(8&h.__g)||!(4&h.__g)&&h.shouldComponentUpdate&&!1===h.shouldComponentUpdate(w,h.__s,D)){t.__v!=n.__v&&(h.props=w,h.state=h.__s,h.__g&=-9),t.__e=n.__e,t.__k=n.__k,t.__k.some(function(e){e&&(e.__=t)}),f.push.apply(h.__h,h.__k),h.__k=[],h.__h.length&&o.push(h),s=x(n);break e}h.componentWillUpdate&&h.componentWillUpdate(w,h.__s,D),T&&h.componentDidUpdate&&h.__h.push(function(){h.componentDidUpdate(v,S,C)})}else T&&!L.getDerivedStateFromProps&&h.componentWillMount&&h.componentWillMount(),T&&h.componentDidMount&&h.__h.push(h.componentDidMount);h.context=D,h.props=w,h.__P=e,h.__g&=-5,O=Y.__r,k=T?1:25;do h.__g&=-9,O&&O(t),d=h.render(h.props,h.state=h.__s,h.context);while(8&h.__g&&--k);T&&(f.push.apply(h.__h,h.__k),h.__k=[]),h.state=h.__s,h.getChildContext&&(r=g({},r,h.getChildContext())),T&&n.__c&&h.getSnapshotBeforeUpdate&&(C=h.getSnapshotBeforeUpdate(v,S)),A=d&&d.type===y&&d.key==null?d.props.children:d,w.__P&&(d=s,i=(e=w.__P).namespaceURI,c=a=null,n.props&&n.props.__P!=e&&(n.__k.some(function(e){e&&P(e,e)}),n.__k=null),s=n.__k&&x(n,0)),s=ee(e,A,t,n,r,i,a,o,s,c,l),w.__P&&(t.__e=null,s=d),t.__u&=-161,p&&p.some(_),h.__h.length&&o.push(h),1&h.__g&&(h.__g&=-4)}catch(e){if(o.length=m,t.__v=null,c||a){if(e&&e.then){if(t.__u|=128|c,a){for(~(F=a.indexOf(s||void 0))||(F=a.length);(I=a[F-1])&&I.nodeType==8;)F--;for(;F<a.length;F++)if(I=a[F]){if(a[F]=null,M){if(I==N)break}else{if(I.nodeType!=8)break;I.data.startsWith(`$s`)&&(N=j(M=I))}}}if(!M){for(;s&&s.nodeType==8&&s.nextSibling;)s=s.nextSibling;M=s}(d=j(M=t.__c.__z||(t.__c.__z=M)))?(t.__e=M,s=d):t.__e=s,s&&=s.nextSibling}else a&&a.some(_)}else t.__e=n.__e;t.__k||=n.__k||[],t.__k.some(function(e){e&&(e.__=t)}),e&&e.then||te(t),(d=n.__c)&&d.__v!=t&&((t.__c=d).__v=t),Y.__e(e,t,n)}}else s=t.__e=ne(n.__e,t,n,r,i,a,o,c,l,e);return(d=Y.diffed)&&d(t),s}function j(e,t){if(e&&e.nodeType==8&&e.data.startsWith(`$s`))for(var n=1;e=e.nextSibling;){if(e.nodeType==8){if(e.data.startsWith(`$s`))n++;else if(e.data.startsWith(`/$s`)&&!--n)return e}t&&t.push(e)}}function te(e){e&&(e.__c&&(e.__c.__g|=4),e.__k&&e.__k.some(te))}function M(e,t,n){for(var r=0;r<n.length;)N(n[r++],n[r++],n[r++]);Y.__c&&Y.__c(t,e),e.some(function(t){try{e=t.__h,t.__h=[],e.some(function(e){e.call(t)})}catch(e){Y.__e(e,t.__v)}})}function ne(e,t,n,r,i,a,o,s,c,l){var u,f,m,g,v,y,b,S,C=n.props||d,w=t.props,T=t.type;if(T==`svg`?i=`http://www.w3.org/2000/svg`:T==`math`?i=`http://www.w3.org/1998/Math/MathML`:i||=`http://www.w3.org/1999/xhtml`,a){for(u=0;u<a.length;u++)if((v=a[u])&&(T?v.localName==T:v.nodeType==3)){e=v,a[u]=null;break}}if(!e){if(S=l.ownerDocument||document,!T)return S.createTextNode(w);e=S.createElementNS(i,T,w.is?w:l),s&&=(Y.__m&&Y.__m(t,a),!1),a=null}if(T){if(l=T==`template`&&e.content||e,a=T==`textarea`&&w.defaultValue!=null?null:a&&h.call(l.childNodes),!s&&a)for(C={},u=0;u<e.attributes.length;u++)C[(v=e.attributes[u]).name]=v.value;for(u in C)v=C[u],u==`dangerouslySetInnerHTML`?m=v:u==`children`||u in w||u==`value`&&`defaultValue`in w||u==`checked`&&`defaultChecked`in w||O(e,u,null,v,i);for(u in w)v=w[u],u==`children`?g=v:u==`dangerouslySetInnerHTML`?f=v:u==`value`?y=v:u==`checked`?b=v:s&&typeof v!=`function`||C[u]===v||O(e,u,v,C[u],i);f?(s||m&&(f.__html==m.__html||f.__html==e.innerHTML)||(e.innerHTML=f.__html),t.__k=[]):(m&&(e.textContent=``),(T==`foreignObject`||i==`http://www.w3.org/1998/Math/MathML`&&p.test(T))&&(i=`http://www.w3.org/1999/xhtml`),ee(l,g,t,n,r,i,a,o,a?a[0]:n.__k&&x(n,0),s,c),a&&a.some(_)),s&&T!=`textarea`||(u=`value`,T==`progress`&&y==null?e.removeAttribute(u):y==null||y===e[u]&&(T!=`progress`||y)||O(e,u,y,C[u],i),u=`checked`,b!=null&&b!=e[u]&&O(e,u,b,C[u],i))}else C===w||s&&e.data==w||(e.data=w);return e}function N(e,t,n,r){try{typeof e==`function`?t?t.__x=e(t)||1:(r&&=r.__c||r.__e)&&(t=r.__x)&&(r.__x=null,typeof t==`function`?t():e(null)):e.current=t}catch(e){Y.__e(e,n)}}function P(e,t,n){var r,i,a,o;if(Y.unmount&&Y.unmount(e),!(r=e.ref)||r.current&&r.current!=e.__e||N(r,null,t,e),r=e.__c){if(r.componentWillUnmount)try{r.componentWillUnmount()}catch(e){Y.__e(e,t)}r.__P=r.__n=null}if(r=e.__k)for(o=0;o<r.length;o++)r[o]&&P(r[o],t,typeof e.type!=`function`||n&&!e.props.__P);n||((r=e.__c)&&(r=r.__z)&&(i=j(r,a=[]))&&(r==e.__e&&a.some(_),_(i),_(r)),_(e.__e)),e.__e=e.__c=e.__=null}function re(e,t,n){return this.constructor(e,n)}function F(e,t){var n,r,i,a;Y.__&&Y.__(e,t),t.nodeType==9&&(t=t.documentElement),r=(n=e&&32&e.__u)?null:t.__k,t.__k=v(y,{children:[e]}),i=[],a=[],A(t,t.__k,r||d,d,t.namespaceURI,r?null:t.firstChild?h.call(t.childNodes):null,i,r?r.__e:t.firstChild,n,a),M(i,t.__k,a),t.__k.props.children=null}Y={__e:function(e,t,n,r){for(var a,o,s;t=t.__;)if((a=t.__c)&&(t=a.__v)&&!(1&a.__g)){a.__g|=4;try{if((s=(o=a.constructor)&&o.getDerivedStateFromError)&&a.setState(o.getDerivedStateFromError(e)),a.componentDidCatch&&(a.componentDidCatch(e,r||{}),s=1),s&&8&a.__g)return void(a.__g|=2)}catch(t){e=t}}throw i=0,e}},nn=0,b.prototype.setState=function(e,t){var n=this.__s;n&&n!=this.state||(n=this.__s=g({},this.state)),typeof e==`function`&&(e=e(g({},n),this.props)),e&&(g(n,e),this.__v&&(t&&this.__k.push(t),S(this)))},b.prototype.forceUpdate=function(e){this.__v&&(this.__g|=4,e&&this.__h.push(e),S(this))},b.prototype.render=y,$=[],i=0,a=function(e,t){return e.__v.__b-t.__v.__b},o=Symbol(),s=/(PointerCapture)$|Capture$/i,c=0,l={};var I,L,ie,R=Object.is,z=0,B=[],V=[],H=Y,ae=H.__r,oe=H.diffed,se=H.__c,U=H.unmount;function W(e){var t=I++;H.__h&&H.__h(L,t,z||e),z=0;var n=L.__H||(L.__H={__:[],__h:[]});return n.__[t]||(n.__[t]={})}function G(e){return z=1,function(e,t,n){var r,i=W(2);return i.t=e,i.__c||(i.__=[et(void 0,t),function(e){var t=(i.__N||i.__)[0],n=i.t(t,e);R(t,n)||(i.__N=[n,i.__[1]],i.__c.setState({}))}],i.__c=L,L.__f||(L.__f=!0,L.shouldComponentUpdate=(r=L.shouldComponentUpdate,function(e,t,n){var i=this.__H;if(!i)return!0;var a=!1,o=this.props!=e;if(i.__.some(function(e){e.__N&&(a=!0,R(e.__[0],e.__N[0])||(o=!0))}),r){var s=r.call(this,e,t,n);return a?s||o:s}return!a||o}))),i.__}(et,e)}function K(e){for(var t,n=[],r=function(){try{q(t)}catch(r){e?H.__e(r,{__:(t=t.__P)&&t.__v}):(t.__c=function(){throw r},n.push(t))}};t=V.shift();)r();V=n}function ce(){var e;do for(K(1);e=B.shift();){var t=e.__H;if(e.__P&&t)try{t.__h.some(q),t.__h.some(J),t.__h=[]}catch(n){t.__h=[],H.__e(n,e.__v)}}while(V.length)}H.__k=K,H.__r=function(e){ae&&ae(e);var t=e.__c,n=t.__H;n&&(L==t?t.__h=[]:(n.__h.some(q),n.__h.some(J)),n.__h=[],n.__.some(function(e){e.__N&&(e.__=e.__N),e.u=e.__N=void 0})),L=t,I=0},H.diffed=function(e){oe&&oe(e);var t=e.__c;t&&t.__H&&(t.__H.__h.length&&de(B.push(t)),t.__H.__.some(function(e){e.u&&(e.__H=e.u)})),L=null},H.__c=function(e,t){t.some(function(e){try{e.__h.some(q),e.__h=e.__h.filter(function(e){return!e.__||J(e)})}catch(t){e.__h=[function(){throw t}]}}),se&&se(e,t)},H.unmount=function(e){U&&U(e);var t,n,r=e.__c;r&&r.__H&&(r.__H.__.some(function(r){try{if(r.__P&&r.__c){if(n===void 0){for(n=e.__;n&&(!n.__c||!n.__c.__P);)n=n.__;n&&=n.__c}r.__P=n,de(V.push(r))}else q(r)}catch(e){t=e}}),r.__H=void 0,t&&H.__e(t,r.__v))};var le=typeof requestAnimationFrame==`function`;function ue(e){var t=function(){clearTimeout(n),le&&cancelAnimationFrame(r),setTimeout(e)},n=setTimeout(t,35),r=le&&requestAnimationFrame(t)}function de(e){e!=1&&ie==H.requestAnimationFrame||((ie=H.requestAnimationFrame)||ue)(ce)}function q(e){var t=e.__c;typeof t==`function`&&(e.__c=void 0,t())}function J(e){e.__c=e.__()}function et(e,t){return typeof t==`function`?t(e):t}var tt=Object.assign({"../content/mods/cursedvillager_en.md":{title:`Cursed Villager`,image:`/img/mods/cursedvillager.webp`,description:`A mutated villager that hunts its own kind. Step into its path and it comes for you.`,versions:[`1.19.2`,`1.20.1`,`1.21`,`1.21.1`],status:`Release`,link:`https://www.curseforge.com/minecraft/mc-mods/cursed-villager`,lang:`en`,html:`<h2>Overview</h2><p><strong>Cursed Villager</strong> adds a mutated villager that relentlessly hunts down and slaughters villagers across your world. If you step into its path, it turns its wrath on you with devastating special attacks.</p>
<p>It climbs and swims, so nowhere is safe once it locks onto its prey.</p>
<blockquote>
<p>Do you dare to defend the village?</p>
</blockquote>
<h2>Features</h2><ul>
<li><strong>Relentless villager hunter:</strong> searches for and chases villagers across any terrain.</li>
<li><strong>Brutal special attacks:</strong> a <strong>Ground Slam</strong> shockwave and a close-quarters <strong>Head Crush</strong>.</li>
<li><strong>Unstoppable mobility:</strong> climbs walls and swims to reach its target.</li>
<li><strong>Cursed Leg:</strong> carried by the creature, dropped when knocked out, usable like a sword and craftable.</li>
<li><strong>Built-in configuration:</strong> adjust spawning, health, knockout, attacks and block breaking from Forge&#39;s menu.</li>
</ul>
<h2>Mechanics &amp; Behavior</h2><h3>The hunt</h3><p>Villagers are its priority, wherever they are. Any player who interferes becomes an immediate target.</p>
<h3>Combat and knockout</h3><ul>
<li>Combines ranged Ground Slam strikes with a lethal Head Crush.</li>
<li>When its health drops below the configured threshold, it is <strong>knocked out</strong> and drops its Cursed Leg.</li>
<li>If you don&#39;t finish it off, it recovers.</li>
</ul>
<h2>Crafting</h2><p>To craft the <strong>Cursed Leg</strong>, place <strong>3 Rotten Flesh</strong> in the left column, <strong>3 Bones</strong> in the middle column and <strong>3 Rotten Flesh</strong> in the right column.</p>
<p><img src="/img/mods/cursedvillager_crafting.webp" alt="Cursed Leg recipe: rotten flesh on the sides and bones in the middle" loading="lazy"></p>
<h2>How to Use</h2><ol>
<li>Install <strong>Forge</strong> and <strong>GeckoLib</strong> for your Minecraft version.</li>
<li>Place the mod&#39;s <code>.jar</code> file in your <code>mods</code> folder.</li>
<li>Explore the world and watch the villages, where you may find it.</li>
<li>Defend the villagers and knock it out to claim its leg.</li>
<li>Customize everything in <strong>Mods &gt; Cursed Villager &gt; Config</strong>.</li>
</ol>
<p><img src="/img/mods/cursedvillager_settings.webp" alt="Mod configuration screen" loading="lazy"></p>
<h2>Compatibility</h2><ul>
<li>Compatible with <strong>Minecraft 1.19.2</strong>, <strong>1.20.1</strong>, <strong>1.21</strong> and <strong>1.21.1</strong> on Forge.</li>
<li>Requires the <strong>GeckoLib</strong> version matching your Minecraft version.</li>
</ul>
<h2>Gallery</h2><p><img src="/img/mods/cursedvillager_gallery1.webp" alt="The Cursed Villager at night facing the player" loading="lazy"></p>
<p><img src="/img/mods/cursedvillager_gallery2.webp" alt="Player holding the Cursed Leg" loading="lazy"></p>
`},"../content/mods/cursedvillager_es.md":{title:`Cursed Villager`,image:`/img/mods/cursedvillager.webp`,description:`Un aldeano mutado que caza a los suyos. Si te cruzas en su camino, irá por ti.`,versions:[`1.19.2`,`1.20.1`,`1.21`,`1.21.1`],status:`Release`,link:`https://www.curseforge.com/minecraft/mc-mods/cursed-villager`,lang:`es`,html:`<h2>Descripción General</h2><p><strong>Cursed Villager</strong> añade un aldeano mutado que persigue y masacra a los aldeanos de tu mundo. Si te interpones, descargará su furia contra ti con ataques especiales devastadores.</p>
<p>Trepa y nada, así que ningún lugar es seguro cuando ya eligió a su presa.</p>
<blockquote>
<p>¿Te atreves a defender la aldea?</p>
</blockquote>
<h2>Características</h2><ul>
<li><strong>Cazador de aldeanos:</strong> los busca y los persigue por cualquier terreno.</li>
<li><strong>Ataques brutales:</strong> un <strong>golpe al suelo</strong> con onda expansiva y un ataque cuerpo a cuerpo que <strong>aplasta cabezas</strong>.</li>
<li><strong>Movilidad total:</strong> trepa paredes y nada para alcanzar a su objetivo.</li>
<li><strong>Pierna Sangrienta (Cursed Leg):</strong> la lleva consigo, la suelta al quedar noqueado, se usa como espada y también se puede fabricar.</li>
<li><strong>Configuración incluida:</strong> ajusta la aparición, la vida, el noqueo, los ataques y la destrucción de bloques desde el menú de Forge.</li>
</ul>
<h2>Mecánicas y Comportamiento</h2><h3>La cacería</h3><p>Su prioridad son los aldeanos, estén donde estén. Cualquier jugador que interfiera se convierte en su objetivo inmediato.</p>
<h3>Combate y noqueo</h3><ul>
<li>Combina el golpe al suelo a distancia con el letal aplastamiento de cabeza.</li>
<li>Cuando su vida baja del umbral configurado, queda <strong>noqueado</strong> y suelta la Pierna Sangrienta.</li>
<li>Si no lo rematas, se recupera.</li>
</ul>
<h2>Crafteo</h2><p>Para fabricar la <strong>Pierna Sangrienta</strong>, coloca <strong>3 carnes podridas</strong> en la columna izquierda, <strong>3 huesos</strong> en la del centro y <strong>3 carnes podridas</strong> en la derecha.</p>
<p><img src="/img/mods/cursedvillager_crafting.webp" alt="Receta de la Pierna Sangrienta: carne podrida a los lados y huesos en el centro" loading="lazy"></p>
<h2>Cómo Usarlo</h2><ol>
<li>Instala <strong>Forge</strong> y <strong>GeckoLib</strong> para tu versión de Minecraft.</li>
<li>Coloca el archivo <code>.jar</code> del mod en la carpeta <code>mods</code>.</li>
<li>Explora el mundo y vigila las aldeas: ahí puedes encontrarlo.</li>
<li>Defiende a los aldeanos y noquéalo para quedarte con su pierna.</li>
<li>Ajusta todo desde <strong>Mods &gt; Cursed Villager &gt; Config</strong>.</li>
</ol>
<p><img src="/img/mods/cursedvillager_settings.webp" alt="Pantalla de configuración del mod" loading="lazy"></p>
<h2>Compatibilidad</h2><ul>
<li>Compatible con <strong>Minecraft 1.19.2</strong>, <strong>1.20.1</strong>, <strong>1.21</strong> y <strong>1.21.1</strong> en Forge.</li>
<li>Requiere la versión de <strong>GeckoLib</strong> que corresponda a tu Minecraft.</li>
</ul>
<h2>Galería</h2><p><img src="/img/mods/cursedvillager_gallery1.webp" alt="El Cursed Villager de noche frente al jugador" loading="lazy"></p>
<p><img src="/img/mods/cursedvillager_gallery2.webp" alt="Jugador con la Pierna Sangrienta en la mano" loading="lazy"></p>
`},"../content/mods/omedweller_en.md":{title:`Omedweller`,image:`/img/mods/omedweller.webp`,description:`A loyal companion with a dark side. Forget to feed him, and his monstrous form will awaken.`,versions:[`1.19.2`],status:`Release`,link:`https://www.curseforge.com/minecraft/mc-mods/omedweller`,lang:`en`,html:`<h2>Overview</h2><p><strong>Omedweller</strong> introduces a dual creature: the loyal <strong>Omebuddy</strong> and his terrifying alter ego, the <strong>Omedweller</strong>, who emerges when hunger takes over.
Inspired by content creator <strong>Omenaso</strong>, this mod blends companionship and horror into one dynamic emotional experience.</p>
<blockquote>
<p>A story of loyalty, friendship… and fear — all within a single mod.</p>
</blockquote>
<h2>Features</h2><ul>
<li><strong>Dual Entity System:</strong> Switches between Omebuddy (friendly) and Omedweller (hostile).</li>
<li><strong>Emotional AI:</strong> Behavior changes depending on mood and hunger.</li>
<li><strong>Combat Assistance:</strong> Can wield a sword and fight alongside you.</li>
<li><strong>Block Destruction:</strong> The Omedweller breaks blocks while chasing you.</li>
<li><strong>Advanced Animations:</strong> Powered by <strong>Geckolib</strong> for smooth and detailed motion.</li>
<li><strong>Transformation Items:</strong> Use an <em>Ometeddy</em> to trigger a controlled transformation.</li>
</ul>
<h2>Mechanics &amp; Behavior</h2><h3>Evolution</h3><ul>
<li><p><strong>Omebuddy</strong> starts as your friendly companion.</p>
<ul>
<li>Feed him <strong>two cookies a day</strong> — one in the morning and one in the evening.</li>
<li>If you forget, he transforms into <strong>Omedweller</strong> at noon or midnight.</li>
</ul>
</li>
<li><p><strong>Omedweller</strong> is a powerful, relentless creature.</p>
<ul>
<li>Hunts down the player who neglected him.</li>
<li>Disappears after one minute or upon death, allowing <strong>Omebuddy</strong> to return.</li>
</ul>
</li>
</ul>
<h3>Environment Interaction</h3><ul>
<li>Reacts differently based on the time of day.</li>
<li>Nighttime increases his ambient growls and tension.</li>
<li>Can destroy blocks in his path to reach the player.</li>
</ul>
<h2>How to Use</h2><ol>
<li>Install <strong>Forge 1.19.2</strong> and <strong>Geckolib</strong>.</li>
<li>Place the <code>.jar</code> file into your <code>mods</code> folder.</li>
<li>Start your world.</li>
<li>Give him a sword and remember to feed him cookies regularly.</li>
<li>If he transforms… you better run or fight.</li>
</ol>
<h2>Compatibility</h2><ul>
<li>Compatible with <strong>Minecraft 1.19.2</strong>.</li>
<li>Requires <strong>Geckolib</strong> for animations.</li>
<li>Works with <strong>EverMod Base</strong>, but can also run standalone.</li>
</ul>
<h2>Gallery</h2><p><img src="/img/mods/omedweller_gallery1.webp" alt="Omedweller awakening at night" loading="lazy">
<em>“When hunger takes over, the Omedweller rises.”</em></p>
<p><img src="/img/mods/omedweller_gallery2.webp" alt="Omebuddy protecting the player" loading="lazy">
<em>“Loyal to the end… if you keep him well fed.”</em></p>
<h2>Notes</h2><div class="note warning" role="alert">
<p>⚠️ This mod is under active development.</p>
<p>Upcoming updates will add new evolutionary stages, ambient effects, and a <strong>resource collection system</strong> for Omebuddy.</p>
</div>
`},"../content/mods/omedweller_es.md":{title:`Omedweller`,image:`/img/mods/omedweller.webp`,description:`Un compañero leal con un lado oscuro. Si olvidas alimentarlo, su forma monstruosa despertará.`,versions:[`1.19.2`],status:`Release`,link:`https://www.curseforge.com/minecraft/mc-mods/omedweller`,lang:`es`,html:`<h2>Descripción General</h2><p><strong>Omedweller</strong> es un mod que introduce una criatura dual: el <strong>Omebuddy</strong>, un compañero fiel, y su alter ego, el <strong>Omedweller</strong>, una bestia desatada que aparece cuando el hambre lo consume.
Inspirado en el creador de contenido <strong>Omenaso</strong>, este mod combina la ternura de una mascota con la tensión de un horror latente, ofreciendo una experiencia emocional y dinámica.</p>
<blockquote>
<p>Una historia de amistad, lealtad… y terror, todo en un solo mod.</p>
</blockquote>
<h2>Características</h2><ul>
<li><strong>Sistema de Entidad Dual:</strong> alterna entre Omebuddy (amigable) y Omedweller (hostil).</li>
<li><strong>IA Emocional:</strong> su comportamiento depende de su estado de ánimo y alimentación.</li>
<li><strong>Asistencia en Combate:</strong> puede empuñar armas y luchar a tu lado.</li>
<li><strong>Destrucción de Bloques:</strong> el Omedweller destruye el entorno al perseguirte.</li>
<li><strong>Animaciones Avanzadas:</strong> modelos y animaciones realistas gracias a <strong>Geckolib</strong>.</li>
<li><strong>Objetos de Transformación:</strong> usa un <em>Ometeddy</em> para forzar su evolución.</li>
</ul>
<h2>Mecánicas y Comportamiento</h2><h3>Evolución</h3><ul>
<li><p><strong>Omebuddy</strong> inicia como tu aliado.</p>
<ul>
<li>Dale <strong>dos galletas al día</strong>: una en la mañana y otra en la noche.</li>
<li>Si olvidas alimentarlo, se transformará automáticamente en <strong>Omedweller</strong> al mediodía o medianoche.</li>
</ul>
</li>
<li><p><strong>Omedweller</strong> es agresivo, destructivo y difícil de detener.</p>
<ul>
<li>Persigue sin descanso al jugador que lo descuidó.</li>
<li>Desaparece tras un minuto o al morir, permitiendo que <strong>Omebuddy</strong> resurja.</li>
</ul>
</li>
</ul>
<h3>Interacción con el Entorno</h3><ul>
<li>Reacciona de forma distinta según la hora del día.</li>
<li>Durante la noche, sus gruñidos y sonidos ambientales se intensifican.</li>
<li>Puede romper bloques para llegar hasta el jugador.</li>
</ul>
<h2>Cómo Usarlo</h2><ol>
<li>Instala <strong>Forge 1.19.2</strong> y <strong>Geckolib</strong>.</li>
<li>Coloca el archivo <code>.jar</code> del mod en la carpeta <code>mods</code>.</li>
<li>Inicia tu mundo.</li>
<li>Dale una espada para que te proteja y no olvides alimentarlo con galletas.</li>
<li>Si se transforma, corre… o enfréntalo.</li>
</ol>
<h2>Compatibilidad</h2><ul>
<li>Compatible con <strong>Minecraft 1.19.2</strong>.</li>
<li>Requiere <strong>Geckolib</strong> para las animaciones.</li>
</ul>
<h2>Galería</h2><p><img src="/img/mods/omedweller_gallery1.webp" alt="Omedweller despertando en la noche" loading="lazy">
<em>“Cuando el hambre domina, nace el Omedweller.”</em></p>
<p><img src="/img/mods/omedweller_gallery2.webp" alt="Omebuddy protegiendo al jugador" loading="lazy">
<em>“Fiel hasta el final... si lo mantienes bien alimentado.”</em></p>
<h2>Notas</h2><div class="note warning" role="alert">
<p>⚠️ El mod está en desarrollo activo.</p>
<p>Próximas versiones incluirán nuevas fases evolutivas, más sonidos y el sistema de <strong>recolección de recursos</strong> del Omebuddy.</p>
</div>
`},"../content/mods/playerclone_en.md":{title:`Player Clone`,image:`/img/mods/playerclone.webp`,description:`Create player clones and unleash epic battles. Fight against yourself.`,versions:[`1.19.2`,`1.20.1`,`1.21`],status:`Stable`,link:`https://www.curseforge.com/minecraft/mc-mods/player-clone`,lang:`en`,html:`<h2>Overview</h2><p>Have you ever wondered what it would be like to fight alongside yourself… or against yourself?
<strong>Player Clone</strong> brings that fantasy to life. With just a few simple commands, you can summon clones of any player and throw them into epic battles — free-for-all or team-based.
Perfect for custom PvP arenas, strategy testing, or just chaotic fun.</p>
<blockquote>
<p>Your greatest enemy… might just be yourself.</p>
</blockquote>
<h2>Features</h2><ul>
<li><strong>Instant Cloning:</strong> Create clones of any player with a single command.</li>
<li><strong>Dynamic Battles:</strong> Launch Free-For-All (FFA) or team-based combat modes.</li>
<li><strong>Full Control:</strong> Start, stop, or remove clones at any time.</li>
<li><strong>Multiplayer Support:</strong> Works seamlessly in multiplayer environments.</li>
<li><strong>Perfect for YouTubers &amp; Mapmakers:</strong> Ideal for recording, events, or AI combat testing.</li>
</ul>
<h2>Mechanics &amp; Commands</h2><h3>Main Commands</h3><div class="scroll"><table>
<thead>
<tr>
<th>Command</th>
<th>Description</th>
</tr>
</thead>
<tbody><tr>
<td><code>/playerclone &lt;username&gt;</code></td>
<td>Creates a single clone of the specified player.</td>
</tr>
<tr>
<td><code>/playerclone &lt;username&gt; &lt;amount&gt;</code></td>
<td>Creates multiple clones of that player.</td>
</tr>
<tr>
<td><code>/playerclone &lt;username&gt; remove</code></td>
<td>Removes all clones with the given username.</td>
</tr>
<tr>
<td><code>/playerclone ffa</code></td>
<td>Starts a <strong>Free-For-All</strong> battle among all clones.</td>
</tr>
<tr>
<td><code>/playerclone team</code></td>
<td>Starts a <strong>Team Battle</strong> where each username fights as a group.</td>
</tr>
<tr>
<td><code>/playerclone stop</code></td>
<td>Stops the current battle.</td>
</tr>
<tr>
<td><code>/playerclone help</code></td>
<td>Displays all available commands.</td>
</tr>
</tbody></table></div>
<h2>How to Use</h2><ol>
<li>Install <strong>Forge</strong> for your compatible Minecraft version.</li>
<li>Place the <code>.jar</code> file into your <code>mods</code> folder.</li>
<li>Launch your world or server.</li>
<li>Use <code>/playerclone</code> commands to create, manage, and remove clones.</li>
<li>Enjoy battling against your own army or leading them to victory.</li>
</ol>
<h2>Compatibility</h2><ul>
<li>Compatible with <strong>Minecraft 1.19.2</strong>, <strong>1.20.1</strong>, and <strong>1.21</strong>.</li>
<li>Works in <strong>singleplayer</strong> and <strong>multiplayer</strong> modes.</li>
<li>No additional dependencies required.</li>
</ul>
<h2>Gallery</h2><p><img src="/img/mods/playerclone_gallery1.webp" alt="Player Clone Battle Arena" loading="lazy">
<em>“Your army awaits the fight.”</em></p>
<p><img src="/img/mods/playerclone.webp" alt="Multiple clones fighting" loading="lazy">
<em>“When everyone is you… no one is safe.”</em></p>
<h2>Notes</h2><div class="note warning" role="alert">
<p>⚠️ This mod is under active development.</p>
<p>Future versions will include advanced battle settings and custom training modes.</p>
</div>
`},"../content/mods/playerclone_es.md":{title:`Player Clone`,image:`/img/mods/playerclone.webp`,description:`Crea clones de jugadores y enfréntalos en combates épicos. Pelea contra ti mismo.`,versions:[`1.19.2`,`1.20.1`,`1.21`],status:`Stable`,link:`https://www.curseforge.com/minecraft/mc-mods/player-clone`,lang:`es`,html:`<h2>Descripción General</h2><p>¿Alguna vez te has preguntado cómo sería luchar junto a ti mismo… o contra ti mismo?
<strong>Player Clone</strong> convierte esa fantasía en realidad. Con unos pocos comandos, puedes crear clones de cualquier jugador y lanzarlos a batallas épicas: todos contra todos o por equipos.
Perfecto para arenas PvP personalizadas, pruebas de estrategias o simplemente para divertirte en un caos total.</p>
<blockquote>
<p>Tu mayor enemigo… podrías ser tú mismo.</p>
</blockquote>
<h2>Características</h2><ul>
<li><strong>Clonación Instantánea:</strong> crea clones de cualquier jugador con un solo comando.</li>
<li><strong>Batallas Dinámicas:</strong> organiza combates libres (FFA) o por equipos.</li>
<li><strong>Control Total:</strong> inicia, detén o elimina clones cuando quieras.</li>
<li><strong>Soporte Multijugador:</strong> todos los jugadores del servidor pueden participar.</li>
<li><strong>Ideal para Youtubers y Mapmakers:</strong> perfecto para grabar contenido, crear eventos o probar IA de combate.</li>
</ul>
<h2>Mecánicas y Comandos</h2><h3>Comandos Principales</h3><div class="scroll"><table>
<thead>
<tr>
<th>Comando</th>
<th>Descripción</th>
</tr>
</thead>
<tbody><tr>
<td><code>/playerclone &lt;usuario&gt;</code></td>
<td>Crea un solo clon del jugador especificado.</td>
</tr>
<tr>
<td><code>/playerclone &lt;usuario&gt; &lt;cantidad&gt;</code></td>
<td>Crea varios clones del mismo jugador.</td>
</tr>
<tr>
<td><code>/playerclone &lt;usuario&gt; remove</code></td>
<td>Elimina todos los clones de ese jugador.</td>
</tr>
<tr>
<td><code>/playerclone ffa</code></td>
<td>Inicia una batalla <strong>todos contra todos</strong> entre todos los clones.</td>
</tr>
<tr>
<td><code>/playerclone team</code></td>
<td>Inicia una batalla por equipos según el nombre de usuario.</td>
</tr>
<tr>
<td><code>/playerclone stop</code></td>
<td>Detiene la batalla actual.</td>
</tr>
<tr>
<td><code>/playerclone help</code></td>
<td>Muestra la lista de comandos disponibles.</td>
</tr>
</tbody></table></div>
<h2>Cómo Usarlo</h2><ol>
<li>Instala <strong>Forge</strong> en la versión compatible de Minecraft.</li>
<li>Coloca el archivo <code>.jar</code> del mod en la carpeta <code>mods</code>.</li>
<li>Inicia tu mundo o servidor.</li>
<li>Usa los comandos <code>/playerclone</code> para crear, controlar o eliminar clones.</li>
<li>Disfruta el caos de pelear contra ti mismo… o liderar tu propio ejército.</li>
</ol>
<h2>Compatibilidad</h2><ul>
<li>Compatible con <strong>Minecraft 1.19.2</strong>, <strong>1.20.1</strong> y <strong>1.21</strong>.</li>
<li>Funciona tanto en <strong>modo un jugador</strong> como en <strong>servidores multijugador</strong>.</li>
<li>No requiere dependencias adicionales.</li>
</ul>
<h2>Galería</h2><p><img src="/img/mods/playerclone_gallery1.webp" alt="Player Clone Battle Arena" loading="lazy">
<em>“Tu ejército está listo para la batalla.”</em></p>
<p><img src="/img/mods/playerclone.webp" alt="Multiple clones fighting" loading="lazy">
<em>“Cuando todos son tú… nadie está a salvo.”</em></p>
<h2>Notas</h2><div class="note warning" role="alert">
<p>⚠️ Este mod está en desarrollo activo.</p>
<p>Próximas versiones añadirán soporte para configuraciones avanzadas de combate y modos personalizados de entrenamiento.</p>
</div>
`},"../content/mods/silentmask_en.md":{title:`Silent Mask`,image:`/img/mods/silentmask.webp`,description:`A mask that makes you invisible to monsters. Silence, tension, and pure stealth.`,versions:[`1.19.2`],status:`Release`,link:`https://www.curseforge.com/minecraft/mc-mods/silent-mask`,lang:`en`,html:`<h2>Overview</h2><p><strong>Silent Mask</strong> is a Minecraft mod that adds stealth mechanics inspired by <em>Five Nights at Freddy’s</em>.
When you wear the special mask, hostile mobs completely ignore you — as if you don’t exist.
Perfect for horror maps, stealth gameplay, or FNaF-inspired experiences.</p>
<blockquote>
<p>“Put it on… and they’ll think you’re one of them.”</p>
</blockquote>
<h2>Features</h2><ul>
<li><strong>Stealth Mode:</strong> All hostile mobs stop targeting you when the mask is equipped.</li>
<li><strong>Target Reset:</strong> Clears mob aggression if they had already detected you.</li>
<li><strong>Total Immunity:</strong> Walk freely among monsters without being attacked.</li>
<li><strong>Immersive Overlay:</strong> Adds a visual mask effect with reduced field of view for realism.</li>
<li><strong>FNaF-Inspired Aesthetics:</strong> Dark tones, eerie atmosphere, and emotional tension.</li>
</ul>
<h2>Mechanics &amp; Behavior</h2><h3>When Equipped</h3><ul>
<li>All hostile mobs lose their current target.</li>
<li>They cannot re-target the player while the mask remains equipped.</li>
<li>A first-person overlay simulates wearing a real mask, restricting visibility for immersion.</li>
</ul>
<h3>Environment Interaction</h3><ul>
<li>Works in all biomes and lighting conditions.</li>
<li>May not affect mobs from mods with custom AI systems.</li>
</ul>
<h2>How to Use</h2><ol>
<li>Install <strong>Forge 1.19.2</strong>.</li>
<li>Place the <code>.jar</code> file in your <code>mods</code> folder.</li>
<li>Launch the game and find the mask under the <strong>Tools</strong> tab in Creative Mode.</li>
<li>Equip it in the helmet slot to activate stealth mode.</li>
</ol>
<h3>Crafting Recipe</h3><p>To craft it in Survival Mode, use this shaped recipe:</p>
<p><img src="https://media.forgecdn.net/attachments/1204/82/recipe-jpeg.jpeg" alt="Silent Mask Recipe" loading="lazy"></p>
<h2>Compatibility</h2><ul>
<li>Compatible with <strong>Minecraft 1.19.2</strong>.</li>
<li>No additional dependencies required.</li>
<li>May not affect mobs from mods that bypass standard targeting mechanics.</li>
</ul>
<h2>Gallery</h2><p><img src="/img/mods/silentmask_gallery1.webp" alt="Player wearing the Silent Mask" loading="lazy">
<em>“Walk among them… unseen.”</em></p>
<p><img src="/img/mods/silentmask_gallery2.webp" alt="First-person view with mask overlay" loading="lazy">
<em>“Total immersion: darkness, tension, and silence.”</em></p>
<h2>Notes</h2><div class="note warning" role="alert">
<p>⚠️ This mod is under active development.</p>
<p>Future updates will include custom equip animations, mask variants, and ambient sound effects.</p>
</div>
`},"../content/mods/silentmask_es.md":{title:`Silent Mask`,image:`/img/mods/silentmask.webp`,description:`Una máscara que te vuelve invisible ante los monstruos. Silencio, tensión y sigilo absoluto.`,versions:[`1.19.2`],status:`Release`,link:`https://www.curseforge.com/minecraft/mc-mods/silent-mask`,lang:`es`,html:`<h2>Descripción General</h2><p><strong>Silent Mask</strong> es un mod para Minecraft que introduce mecánicas de sigilo inspiradas en <em>Five Nights at Freddy’s</em>.
Al usar la máscara especial, los monstruos te ignoran por completo, como si no existieras.
Perfecto para mapas de terror, misiones de infiltración o experiencias tipo FNaF.</p>
<blockquote>
<p>“Póntela… y ellos creerán que eres uno de ellos.”</p>
</blockquote>
<h2>Características</h2><ul>
<li><strong>Invisibilidad ante enemigos:</strong> todos los mobs hostiles dejan de atacarte al usar la máscara.</li>
<li><strong>Anulación de objetivos:</strong> si ya te habían detectado, pierden el enfoque y te ignoran.</li>
<li><strong>Interacción total:</strong> puedes caminar entre ellos sin recibir daño.</li>
<li><strong>Experiencia inmersiva:</strong> incluye un filtro visual y reducción del campo de visión al ponértela.</li>
<li><strong>Diseño inspirado en FNaF:</strong> estética oscura, sensación de tensión y aislamiento.</li>
</ul>
<h2>Mecánicas y Comportamiento</h2><h3>Efectos al Equiparla</h3><ul>
<li>Todos los mobs hostiles pierden su objetivo de ataque.</li>
<li>No pueden volver a detectarte mientras la lleves puesta.</li>
<li>El jugador obtiene un efecto visual desde primera persona, simulando la visión desde dentro de una máscara.</li>
</ul>
<h3>Interacción con el Entorno</h3><ul>
<li>Funciona en cualquier bioma o condición de luz.</li>
<li>No afecta a mobs que usen sistemas de detección personalizados de otros mods.</li>
</ul>
<h2>Cómo Usarla</h2><ol>
<li>Instala <strong>Forge 1.19.2</strong>.</li>
<li>Coloca el archivo <code>.jar</code> del mod en la carpeta <code>mods</code>.</li>
<li>Entra al juego y busca la máscara en el inventario creativo (pestaña de herramientas).</li>
<li>Equípala en la ranura del casco para activar el efecto de sigilo.</li>
</ol>
<h3>Crafteo</h3><p>En modo supervivencia, utiliza esta receta para crear la máscara:</p>
<p><img src="https://media.forgecdn.net/attachments/1204/82/recipe-jpeg.jpeg" alt="Receta de la Silent Mask" loading="lazy"></p>
<h2>Compatibilidad</h2><ul>
<li>Compatible con <strong>Minecraft 1.19.2</strong>.</li>
<li>No requiere dependencias adicionales.</li>
<li>Puede no afectar mobs de otros mods que ignoren la lógica estándar de IA.</li>
</ul>
<h2>Galería</h2><p><img src="/img/mods/silentmask_gallery1.webp" alt="Jugador con la máscara puesta" loading="lazy">
<em>“Camina entre ellos… sin ser visto.”</em></p>
<p><img src="/img/mods/silentmask_gallery2.webp" alt="Vista en primera persona con el filtro activo" loading="lazy">
<em>“La inmersión es total: oscuridad, tensión y silencio.”</em></p>
<h2>Notas</h2><div class="note warning" role="alert">
<p>⚠️ Este mod está en desarrollo activo.</p>
<p>Futuras versiones incluirán animaciones de colocación, variantes de máscara y efectos de sonido personalizados.</p>
</div>
`},"../content/mods/tungtungdweller_en.md":{title:`Tung Tung Dweller`,image:`/img/mods/tungtungdweller.webp`,description:`An entity that lurks in the dark and feeds on fear. If you ever see it… it’s already too late.`,versions:[`1.19.2`],status:`Release`,link:`https://www.curseforge.com/minecraft/mc-mods/tungtungdweller`,lang:`en`,html:`<h2>Overview</h2><p>The <strong>Tung Tung Dweller</strong> is an environmental horror entity inspired by the <em>Brainrot – Tung Tung Saur</em> phenomenon.
It emerges only when night falls… and the moment you dare to look directly at it, it awakens.
Its haunting metallic “Tung Tung” sound marks the end of silence — a blend of psychological horror and pure suspense.</p>
<blockquote>
<p><em>“At night you’ll hear it… during the day, you’ll feel it’s still there.”</em></p>
</blockquote>
<h2>Features</h2><ul>
<li><strong>Visual &amp; Audio Horror:</strong> activates only when seen.</li>
<li><strong>Fast, deadly reaction:</strong> once spotted, it releases the “Tung Tung” sound and rushes the player.</li>
<li><strong>Instant disappearance:</strong> vanishes right after attacking, leaving no trace.</li>
<li><strong>Daytime passive form:</strong> the <strong>Tung Tung Sahur</strong> appears during daylight, distorted and harmless, but ever-present.</li>
<li><strong>Immersive tension:</strong> environmental sounds and visual effects keep you constantly on edge.</li>
</ul>
<h2>Mechanics &amp; Behavior</h2><h3>Night Activation</h3><ul>
<li>Appears <strong>only at night</strong>.</li>
<li>Remains perfectly still and silent until <strong>eye contact</strong> is made.</li>
<li>Upon being seen, it emits its signature “Tung Tung” sound, <strong>charges toward the player</strong>, strikes once, and disappears instantly.</li>
<li>Leaves behind no drops or signs — only the echo of its presence.</li>
</ul>
<h3>Daytime Variant: Tung Tung Sahur</h3><ul>
<li>During the day, a passive version may spawn.</li>
<li>It does not attack but emits <strong>distorted ambient sounds</strong> that grow in intensity.</li>
<li>Slowly fades away as its echo dies out, leaving the world eerily quiet again.</li>
</ul>
<h2>How to Use</h2><ol>
<li>Install <strong>Forge 1.19.2</strong> and <strong>Geckolib</strong>.</li>
<li>Place the <code>.jar</code> file in your <code>mods</code> folder.</li>
<li>Create or load a world, then use <code>/summon tungtung:tungtung_dweller</code> to bring it forth.</li>
<li>Wait for nightfall… and try not to look too long.</li>
</ol>
<h2>Compatibility</h2><ul>
<li>Compatible with <strong>Minecraft 1.19.2</strong>.</li>
<li>Requires <strong>Geckolib</strong> for model and animations.</li>
<li>No additional mods required.</li>
</ul>
<h2>Gallery</h2><p><img src="/img/mods/tungtungdweller_gallery1.webp" alt="Tung Tung Dweller lurking in the dark" loading="lazy">
<em>“The sound begins before you even see it.”</em></p>
<p><img src="/img/mods/tungtungdweller_gallery2.webp" alt="Daytime variant Tung Tung Sahur" loading="lazy">
<em>“By day, only the echo remains.”</em></p>
<h2>Notes</h2><div class="note warning" role="alert">
<p>⚠️ This mod focuses on <strong>atmospheric and psychological horror</strong>, not jump scares.</p>
<p>Upcoming updates will expand sound variety, add new visual effects, and enhance ambient behavior.</p>
</div>
`},"../content/mods/tungtungdweller_es.md":{title:`Tung Tung Dweller`,image:`/img/mods/tungtungdweller.webp`,description:`Una entidad que acecha en la oscuridad y se alimenta del miedo. Si lo llegas a ver… ya es demasiado tarde.`,versions:[`1.19.2`],status:`Release`,link:`https://www.curseforge.com/minecraft/mc-mods/tungtungdweller`,lang:`es`,html:`<h2>Descripción General</h2><p>El <strong>Tung Tung Dweller</strong> es una entidad de terror ambiental inspirada en el fenómeno <em>Brainrot – Tung Tung Saur</em>.
Aparece solo cuando cae la noche… y cuando lo miras directamente, despierta.
Su sonido metálico y repetitivo anuncia el fin de la calma: una mezcla entre horror psicológico y suspenso puro.</p>
<blockquote>
<p><em>“De noche lo oirás... de día, sentirás que aún está cerca.”</em></p>
</blockquote>
<h2>Características</h2><ul>
<li><strong>Horror Visual y Sonoro:</strong> se activa únicamente al ser observado.</li>
<li><strong>Ataques rápidos:</strong> al verte, emite su característico sonido “Tung Tung” y se lanza hacia ti.</li>
<li><strong>Desaparición instantánea:</strong> tras atacar, se desvanece sin dejar rastro.</li>
<li><strong>Versión diurna pasiva:</strong> el <strong>Tung Tung Sahur</strong> aparece durante el día, emitiendo sonidos distorsionados sin causar daño.</li>
<li><strong>Efectos inmersivos:</strong> sonidos, visión distorsionada y tensión constante.</li>
</ul>
<h2>Mecánicas y Comportamiento</h2><h3>Activación Nocturna</h3><ul>
<li>Solo aparece <strong>de noche</strong>.</li>
<li>Permanece inmóvil y en silencio hasta que un jugador <strong>hace contacto visual directo</strong>.</li>
<li>En ese instante, emite su sonido característico, <strong>corre hacia el jugador</strong>, lo golpea y desaparece.</li>
<li>No deja botín ni pistas… solo el eco del “Tung Tung”.</li>
</ul>
<h3>Versión Diurna: Tung Tung Sahur</h3><ul>
<li>Durante el día, puede aparecer una versión pasiva.</li>
<li>No ataca, pero <strong>emite sonidos distorsionados</strong> para recordarte su presencia.</li>
<li>Su cuerpo desaparece lentamente mientras su eco se desvanece en el ambiente.</li>
</ul>
<h2>Cómo Usarlo</h2><ol>
<li>Instala <strong>Forge 1.19.2</strong> y <strong>Geckolib</strong>.</li>
<li>Coloca el archivo <code>.jar</code> en la carpeta <code>mods</code>.</li>
<li>Crea un nuevo mundo o usa el comando <code>/summon tungtung:tungtung_dweller</code> para invocarlo.</li>
<li>Espera la noche… y no lo mires por mucho tiempo.</li>
</ol>
<h2>Compatibilidad</h2><ul>
<li>Compatible con <strong>Minecraft 1.19.2</strong>.</li>
<li>Requiere <strong>Geckolib</strong> para animaciones.</li>
<li>No necesita mods adicionales.</li>
</ul>
<h2>Galería</h2><p><img src="/img/mods/tungtungdweller_gallery1.webp" alt="Tung Tung Dweller en la oscuridad" loading="lazy">
<em>“Suena en la noche… antes de que puedas reaccionar.”</em></p>
<p><img src="/img/mods/tungtungdweller_gallery2.webp" alt="Versión diurna Tung Tung Sahur" loading="lazy">
<em>“De día, solo queda el eco.”</em></p>
<h2>Notas</h2><div class="note warning" role="alert">
<p>⚠️ Este mod busca recrear un <strong>terror ambiental y psicológico</strong>, sin depender de jumpscares.</p>
<p>Próximas actualizaciones incluirán variaciones sonoras, apariciones dinámicas y soporte para nuevos biomas.</p>
</div>
`}}),nt=[{id:`omedweller`,color:`#a8101c`,cover:`omedweller_gallery1`,focus:`62% 30%`},{id:`playerclone`,color:`#0b7570`,cover:`playerclone`,focus:`36% 30%`},{id:`silentmask`,color:`#7d4214`,cover:`silentmask_gallery1`,focus:`42% 40%`,light:1.9},{id:`tungtungdweller`,color:`#2c4796`,cover:`tungtungdweller_gallery2`,focus:`56% 30%`},{id:`cursedvillager`,color:`#4a6a1c`,cover:`cursedvillager_gallery1`,focus:`52% 30%`}],e=e=>nt.map(t=>({...t,cover:`/img/mods/${t.cover}.webp`,...tt[`../content/mods/${t.id}_${e}.md`]})),X={es:e(`es`),en:e(`en`)},rt=[{title:`3D Tuber`,image:`/img/apps/3dtuber.webp`,link:`https://3dtuber.wipodev.com`,platform:{es:`App para Windows`,en:`Windows app`},es:`Usa lentes de Snapchat en tus directos. Controla la cámara y los efectos en una ventana y captura la otra con OBS o Streamlabs.`,en:`Use Snapchat lenses in your streams. Control the camera and effects in one window and capture the other with OBS or Streamlabs.`},{title:`XuperDown`,image:`/img/apps/xuperdown.webp`,link:`https://xuperdown.com`,platform:{es:`Web`,en:`Web`},es:`Convierte un archivo de Google Drive o un enlace en un código de 6 dígitos, fácil de abrir en Android TV o en la web.`,en:`Turns a Google Drive file or a link into a 6-digit code that is easy to open on Android TV or the web.`},{title:`DownHub`,image:`/img/apps/downhub.webp`,link:`https://github.com/wipodev/downhub/releases`,platform:{es:`Extensión de Chrome + Windows`,en:`Chrome extension + Windows`},es:`Añade un botón de descarga a los videos de YouTube, Kick y Twitch, con progreso y cancelación en un clic.`,en:`Adds a download button to YouTube, Kick and Twitch videos, with progress and one-click cancel.`}],it={discord:`https://discord.gg/dznFddZN`,telegram:`https://t.me/wipodev_bot`,github:`https://github.com/wipodev`},at={es:{meta:{home:[`Wipodev · Mods de Minecraft y apps`,`Mods de Minecraft y apps creados por Wipodev. Descárgalos gratis o pide el tuyo.`],mods:[`Mods de Minecraft · Wipodev`,`Criaturas, máscaras y clones: todos los mods de Minecraft de Wipodev.`],apps:[`Apps · Wipodev`,`Aplicaciones de escritorio y web programadas por Wipodev.`],contact:[`Contacto · Wipodev`,`Escríbeme para pedir un mod o una app a medida.`],404:[`Página no encontrada · Wipodev`,`Esta página no existe.`]},skip:`Saltar al contenido`,nav:{mods:`Mods`,apps:`Apps`,contact:`Contacto`},other:[`en`,`English`],hero:{title:`Modding sin límites`,text:`Soy Wipodev. Creo mods de Minecraft y programo apps.`,pick:`Elige un mod`,open:`Ver mod`},mods:{title:`Mods de Minecraft`,text:`Criaturas, máscaras y clones para cambiar tu mundo.`,filter:`Versión de Minecraft`,all:`Todas`},apps:{title:`También hago apps`,text:`Herramientas de escritorio y web que he programado.`,open:`Ver app`},contact:{title:`¿Tienes una idea? Hagámosla`,text:`Cuéntame qué mod o app necesitas y trabajemos juntos.`,discord:`Entra al servidor`,telegram:`Escríbeme por el bot`,github:`Mira mi código`},mod:{get:`Descargar en CurseForge`,version:`Minecraft`,status:`Estado`,loader:`Requiere`,more:`Más mods`,back:`Todos los mods`},lost:{title:`Este bloque no existe`,text:`La página que buscas se rompió o nunca se colocó.`,back:`Volver al inicio`},rights:`Todos los derechos reservados.`,legal:`Sitio no oficial, sin relación con Mojang ni Microsoft.`},en:{meta:{home:[`Wipodev · Minecraft mods and apps`,`Minecraft mods and apps made by Wipodev. Download them for free or request your own.`],mods:[`Minecraft mods · Wipodev`,`Creatures, masks and clones: every Minecraft mod by Wipodev.`],apps:[`Apps · Wipodev`,`Desktop and web apps built by Wipodev.`],contact:[`Contact · Wipodev`,`Get in touch to request a custom mod or app.`],404:[`Page not found · Wipodev`,`This page does not exist.`]},skip:`Skip to content`,nav:{mods:`Mods`,apps:`Apps`,contact:`Contact`},other:[`es`,`Español`],hero:{title:`Modding without limits`,text:`I'm Wipodev. I make Minecraft mods and build apps.`,pick:`Pick a mod`,open:`View mod`},mods:{title:`Minecraft mods`,text:`Creatures, masks and clones to change your world.`,filter:`Minecraft version`,all:`All`},apps:{title:`I build apps too`,text:`Desktop and web tools I have programmed.`,open:`View app`},contact:{title:`Got an idea? Let's build it`,text:`Tell me which mod or app you need and let's work together.`,discord:`Join the server`,telegram:`Message me via the bot`,github:`See my code`},mod:{get:`Download on CurseForge`,version:`Minecraft`,status:`Status`,loader:`Requires`,more:`More mods`,back:`All mods`},lost:{title:`This block doesn't exist`,text:`The page you want broke or was never placed.`,back:`Back to home`},rights:`All rights reserved.`,legal:`Unofficial site, not affiliated with Mojang or Microsoft.`}},Z=(e,t)=>e===`en`?`/en${t}`:t;[`es`,`en`].flatMap(e=>[`/`,`/mods/`,`/apps/`,`/contact/`,...X[e].map(e=>`/mod/${e.id}/`)].map(t=>Z(e,t)));var ot=Symbol.for(`pv`),st=0;function Q(e,t,n,r,i,a){t||={};var o,s,c=t;if(`ref`in c&&typeof e!=`function`)for(s in c={},t)s==`ref`?o=t[s]:c[s]=t[s];var l={type:e,props:c,key:n,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:ot,__v:--st,__i:-1,__u:0};return(i||a)&&(l.__source=i,l.__self=a),Y.vnode&&Y.vnode(l),l}function ct({t:e,lang:t,list:n}){let[r,i]=G(0),[a,o]=G(!1),s=n[r];return function(e,t){var n=W(3);!H.__s&&function(e,t){return!e||e.length!=t.length||t.some(function(t,n){return!R(t,e[n])})}(n.__H,t)&&(n.__P=!0,n.__=e,n.u=t,L.__H.__h.push(n))}(()=>{o(!0);let e=e=>{e.ctrlKey||e.metaKey||e.altKey||n[e.key-1]&&i(e.key-1)};return addEventListener(`keydown`,e),()=>removeEventListener(`keydown`,e)},[]),Q(`section`,{class:`hero`,style:{"--c":s.color},children:[Q(`div`,{class:`scene`,"aria-hidden":`true`,children:n.map((e,t)=>(t===0||a)&&Q(`img`,{class:t===r?`on`:``,src:e.cover,alt:``,style:{objectPosition:e.focus,filter:e.light&&`brightness(${e.light})`}},e.id))}),Q(`div`,{class:`say`,children:[Q(`h1`,{children:e.hero.title}),Q(`p`,{children:e.hero.text})]}),Q(`div`,{class:`pick`,children:[Q(`div`,{class:`now`,"aria-live":`polite`,children:[Q(`h2`,{children:s.title}),Q(`p`,{children:s.description})]}),Q(`div`,{class:`row`,children:[Q(`div`,{class:`hotbar`,role:`group`,"aria-label":e.hero.pick,children:n.map((e,t)=>Q(`button`,{type:`button`,"aria-pressed":t===r,"aria-label":e.title,onClick:()=>i(t),children:Q(`img`,{src:e.image,style:{filter:e.light&&`brightness(${e.light})`},alt:``,width:`56`,height:`56`})}))}),Q(`a`,{class:`btn`,href:Z(t,`/mod/${s.id}/`),children:e.hero.open})]})]})]})}var lt=({mod:e,lang:t,H:n=`h3`})=>Q(`a`,{class:`card`,href:Z(t,`/mod/${e.id}/`),style:{"--c":e.color},children:[Q(`img`,{src:e.image,style:{filter:e.light&&`brightness(${e.light})`},alt:``,loading:`lazy`,width:`800`,height:`450`}),Q(`div`,{children:[Q(n,{children:e.title}),Q(`p`,{children:e.description}),Q(`small`,{children:[`Minecraft `,e.versions.join(`, `)]})]})]});function ut({t:e,lang:t,list:n,full:r}){let[i,a]=G(``),o=[...new Set(n.flatMap(e=>e.versions))],s=n.filter(e=>!i||e.versions.includes(i));return Q(`section`,{class:`band ${r?`first`:``}`,children:[Q(r?`h1`:`h2`,{children:e.mods.title}),Q(`p`,{class:`lead`,children:e.mods.text}),r&&Q(`div`,{class:`filter`,role:`group`,"aria-label":e.mods.filter,children:[``,...o].map(t=>Q(`button`,{type:`button`,"aria-pressed":t===i,onClick:()=>a(t),children:t||e.mods.all}))}),Q(`div`,{class:`cards`,children:s.map(e=>Q(lt,{mod:e,lang:t,H:r?`h2`:`h3`},e.id))})]})}function dt({t:e,lang:t,full:n}){let r=n?`h1`:`h2`,i=n?`h2`:`h3`;return Q(`section`,{class:`band apps ${n?`first`:``}`,children:[Q(r,{children:e.apps.title}),Q(`p`,{class:`lead`,children:e.apps.text}),Q(`div`,{class:`trio`,children:rt.map(n=>Q(`article`,{children:[Q(`img`,{src:n.image,alt:``,loading:`lazy`,width:`800`,height:`500`}),Q(i,{children:n.title}),Q(`p`,{children:n[t]}),Q(`small`,{children:n.platform[t]}),Q(`a`,{class:`btn`,href:n.link,target:`_blank`,rel:`noopener`,"aria-label":`${e.apps.open}: ${n.title}`,children:e.apps.open})]}))})]})}function en({t:e,full:t}){return Q(`section`,{class:`band contact ${t?`first`:``}`,children:[Q(`div`,{children:[Q(t?`h1`:`h2`,{children:e.contact.title}),Q(`p`,{class:`lead`,children:e.contact.text})]}),Q(`ul`,{children:Object.entries(it).map(([t,n])=>Q(`li`,{children:Q(`a`,{href:n,target:`_blank`,rel:`noopener`,children:[Q(`b`,{children:{discord:`Discord`,telegram:`Telegram`,github:`GitHub`}[t]}),Q(`span`,{children:e.contact[t]})]})}))})]})}function tn({t:e,lang:t,list:n,mod:r}){let i=/geckolib/i.test(r.html)?`Forge + Geckolib`:`Forge`;return Q(`article`,{class:`mod`,style:{"--c":r.color},children:[Q(`header`,{class:`cover`,children:[Q(`img`,{src:r.cover,alt:``,style:{objectPosition:r.focus,filter:r.light&&`brightness(${r.light})`}}),Q(`div`,{children:[Q(`a`,{class:`back`,href:Z(t,`/mods/`),children:[`← `,e.mod.back]}),Q(`h1`,{children:r.title}),Q(`p`,{children:r.description})]})]}),Q(`div`,{class:`band body`,children:[Q(`aside`,{children:[Q(`dl`,{children:[Q(`div`,{children:[Q(`dt`,{children:e.mod.version}),Q(`dd`,{children:r.versions.join(`, `)})]}),Q(`div`,{children:[Q(`dt`,{children:e.mod.loader}),Q(`dd`,{children:i})]}),Q(`div`,{children:[Q(`dt`,{children:e.mod.status}),Q(`dd`,{children:r.status})]})]}),r.link&&Q(`a`,{class:`btn`,href:r.link,target:`_blank`,rel:`noopener`,children:e.mod.get})]}),Q(`div`,{class:`prose`,dangerouslySetInnerHTML:{__html:r.html}})]}),Q(`section`,{class:`band more`,children:[Q(`h2`,{children:e.mod.more}),Q(`div`,{class:`cards others`,children:n.filter(e=>e!==r).map(e=>Q(lt,{mod:e,lang:t}))})]})]})}var t=document.getElementById(`app`),n=Q(function({path:e}){let{lang:t,page:n,id:r,rest:i}=function(e){let t=e.split(`/`).filter(Boolean),n=t[0]===`en`?t.shift():`es`,[r=`home`,i]=t,a=r===`mod`?t.length===2&&X[n].some(e=>e.id===i):t.length<2&&[`home`,`mods`,`apps`,`contact`].includes(r);return{lang:n,page:a?r:`404`,id:i,rest:a&&t.length?`/${t.join(`/`)}/`:`/`}}(e),a=at[t],o={t:a,lang:t,list:X[t]},[s,c]=a.other;return Q(y,{children:[Q(`a`,{class:`skip`,href:`#main`,children:a.skip}),Q(`header`,{class:`top`,children:[Q(`a`,{class:`logo`,href:Z(t,`/`),children:[Q(`img`,{src:`/img/avatar.webp`,alt:``,width:`40`,height:`40`}),`Wipodev`]}),Q(`nav`,{children:[[`mods`,`apps`,`contact`].map(e=>Q(`a`,{href:Z(t,`/${e}/`),"aria-current":n===e?`page`:void 0,children:a.nav[e]})),Q(`a`,{class:`lang`,href:Z(s,i),lang:s,"aria-label":c,children:s.toUpperCase()})]})]}),Q(`main`,{id:`main`,children:[n===`home`&&Q(y,{children:[Q(ct,{...o}),Q(ut,{...o}),Q(dt,{...o})]}),n===`mods`&&Q(ut,{...o,full:!0}),n===`apps`&&Q(dt,{...o,full:!0}),n===`mod`&&Q(tn,{...o,mod:o.list.find(e=>e.id===r)}),n===`404`&&Q(`section`,{class:`band lost`,children:[Q(`h1`,{children:a.lost.title}),Q(`p`,{children:a.lost.text}),Q(`a`,{class:`btn`,href:Z(t,`/`),children:a.lost.back})]}),n!==`404`&&Q(en,{t:a,full:n===`contact`})]}),Q(`footer`,{class:`band`,children:[Q(`p`,{children:[`© `,new Date().getFullYear(),` Wipodev. `,a.rights]}),Q(`p`,{children:a.legal})]})]})},{path:location.pathname});t.firstElementChild?function(e,t){e&&typeof e==`object`&&(e.__u|=32),F(e,t)}(n,t):F(n,t);