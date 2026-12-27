/*! For license information please see sports-live-card.bundle.js.LICENSE.txt */
(()=>{"use strict";const e=globalThis,t=e.ShadowRoot&&(void 0===e.ShadyCSS||e.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,a=Symbol(),i=new WeakMap;class s{constructor(e,t,i){if(this._$cssResult$=!0,i!==a)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o;const a=this.t;if(t&&void 0===e){const t=void 0!==a&&1===a.length;t&&(e=i.get(a)),void 0===e&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),t&&i.set(a,e))}return e}toString(){return this.cssText}}const n=(e,...t)=>{const i=1===e.length?e[0]:t.reduce(((t,a,i)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if("number"==typeof e)return e;throw Error("Value passed to 'css' function must be a 'css' function result: "+e+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(a)+e[i+1]),e[0]);return new s(i,e,a)},o=(a,i)=>{if(t)a.adoptedStyleSheets=i.map((e=>e instanceof CSSStyleSheet?e:e.styleSheet));else for(const t of i){const i=document.createElement("style"),s=e.litNonce;void 0!==s&&i.setAttribute("nonce",s),i.textContent=t.cssText,a.appendChild(i)}},r=t?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t="";for(const a of e.cssRules)t+=a.cssText;return(e=>new s("string"==typeof e?e:e+"",void 0,a))(t)})(e):e,{is:l,defineProperty:c,getOwnPropertyDescriptor:d,getOwnPropertyNames:p,getOwnPropertySymbols:h,getPrototypeOf:g}=Object,u=globalThis,f=u.trustedTypes,m=f?f.emptyScript:"",v=u.reactiveElementPolyfillSupport,b=(e,t)=>e,_={toAttribute(e,t){switch(t){case Boolean:e=e?m:null;break;case Object:case Array:e=null==e?e:JSON.stringify(e)}return e},fromAttribute(e,t){let a=e;switch(t){case Boolean:a=null!==e;break;case Number:a=null===e?null:Number(e);break;case Object:case Array:try{a=JSON.parse(e)}catch(e){a=null}}return a}},x=(e,t)=>!l(e,t),y={attribute:!0,type:String,converter:_,reflect:!1,hasChanged:x};Symbol.metadata??=Symbol("metadata"),u.litPropertyMetadata??=new WeakMap;class w extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=y){if(t.state&&(t.attribute=!1),this._$Ei(),this.elementProperties.set(e,t),!t.noAccessor){const a=Symbol(),i=this.getPropertyDescriptor(e,a,t);void 0!==i&&c(this.prototype,e,i)}}static getPropertyDescriptor(e,t,a){const{get:i,set:s}=d(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get(){return i?.call(this)},set(t){const n=i?.call(this);s.call(this,t),this.requestUpdate(e,n,a)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??y}static _$Ei(){if(this.hasOwnProperty(b("elementProperties")))return;const e=g(this);e.finalize(),void 0!==e.l&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(b("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(b("properties"))){const e=this.properties,t=[...p(e),...h(e)];for(const a of t)this.createProperty(a,e[a])}const e=this[Symbol.metadata];if(null!==e){const t=litPropertyMetadata.get(e);if(void 0!==t)for(const[e,a]of t)this.elementProperties.set(e,a)}this._$Eh=new Map;for(const[e,t]of this.elementProperties){const a=this._$Eu(e,t);void 0!==a&&this._$Eh.set(a,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const t=[];if(Array.isArray(e)){const a=new Set(e.flat(1/0).reverse());for(const e of a)t.unshift(r(e))}else void 0!==e&&t.push(r(e));return t}static _$Eu(e,t){const a=t.attribute;return!1===a?void 0:"string"==typeof a?a:"string"==typeof e?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise((e=>this.enableUpdating=e)),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach((e=>e(this)))}addController(e){(this._$EO??=new Set).add(e),void 0!==this.renderRoot&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){const e=new Map,t=this.constructor.elementProperties;for(const a of t.keys())this.hasOwnProperty(a)&&(e.set(a,this[a]),delete this[a]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return o(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach((e=>e.hostConnected?.()))}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach((e=>e.hostDisconnected?.()))}attributeChangedCallback(e,t,a){this._$AK(e,a)}_$EC(e,t){const a=this.constructor.elementProperties.get(e),i=this.constructor._$Eu(e,a);if(void 0!==i&&!0===a.reflect){const s=(void 0!==a.converter?.toAttribute?a.converter:_).toAttribute(t,a.type);this._$Em=e,null==s?this.removeAttribute(i):this.setAttribute(i,s),this._$Em=null}}_$AK(e,t){const a=this.constructor,i=a._$Eh.get(e);if(void 0!==i&&this._$Em!==i){const e=a.getPropertyOptions(i),s="function"==typeof e.converter?{fromAttribute:e.converter}:void 0!==e.converter?.fromAttribute?e.converter:_;this._$Em=i,this[i]=s.fromAttribute(t,e.type),this._$Em=null}}requestUpdate(e,t,a){if(void 0!==e){if(a??=this.constructor.getPropertyOptions(e),!(a.hasChanged??x)(this[e],t))return;this.P(e,t,a)}!1===this.isUpdatePending&&(this._$ES=this._$ET())}P(e,t,a){this._$AL.has(e)||this._$AL.set(e,t),!0===a.reflect&&this._$Em!==e&&(this._$Ej??=new Set).add(e)}async _$ET(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}const e=this.scheduleUpdate();return null!=e&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}const e=this.constructor.elementProperties;if(e.size>0)for(const[t,a]of e)!0!==a.wrapped||this._$AL.has(t)||void 0===this[t]||this.P(t,this[t],a)}let e=!1;const t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach((e=>e.hostUpdate?.())),this.update(t)):this._$EU()}catch(t){throw e=!1,this._$EU(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach((e=>e.hostUpdated?.())),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EU(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Ej&&=this._$Ej.forEach((e=>this._$EC(e,this[e]))),this._$EU()}updated(e){}firstUpdated(e){}}w.elementStyles=[],w.shadowRootOptions={mode:"open"},w[b("elementProperties")]=new Map,w[b("finalized")]=new Map,v?.({ReactiveElement:w}),(u.reactiveElementVersions??=[]).push("2.0.4");const $=globalThis,k=$.trustedTypes,z=k?k.createPolicy("lit-html",{createHTML:e=>e}):void 0,C="$lit$",S=`lit$${Math.random().toFixed(9).slice(2)}$`,E="?"+S,T=`<${E}>`,P=document,A=()=>P.createComment(""),N=e=>null===e||"object"!=typeof e&&"function"!=typeof e,j=Array.isArray,L="[ \t\n\f\r]",M=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,D=/-->/g,O=/>/g,F=RegExp(`>|${L}(?:([^\\s"'>=/]+)(${L}*=${L}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),V=/'/g,H=/"/g,B=/^(?:script|style|textarea|title)$/i,R=e=>(t,...a)=>({_$litType$:e,strings:t,values:a}),U=R(1),I=R(2),q=(R(3),Symbol.for("lit-noChange")),G=Symbol.for("lit-nothing"),W=new WeakMap,K=P.createTreeWalker(P,129);function Y(e,t){if(!j(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==z?z.createHTML(t):t}class Z{constructor({strings:e,_$litType$:t},a){let i;this.parts=[];let s=0,n=0;const o=e.length-1,r=this.parts,[l,c]=((e,t)=>{const a=e.length-1,i=[];let s,n=2===t?"<svg>":3===t?"<math>":"",o=M;for(let t=0;t<a;t++){const a=e[t];let r,l,c=-1,d=0;for(;d<a.length&&(o.lastIndex=d,l=o.exec(a),null!==l);)d=o.lastIndex,o===M?"!--"===l[1]?o=D:void 0!==l[1]?o=O:void 0!==l[2]?(B.test(l[2])&&(s=RegExp("</"+l[2],"g")),o=F):void 0!==l[3]&&(o=F):o===F?">"===l[0]?(o=s??M,c=-1):void 0===l[1]?c=-2:(c=o.lastIndex-l[2].length,r=l[1],o=void 0===l[3]?F:'"'===l[3]?H:V):o===H||o===V?o=F:o===D||o===O?o=M:(o=F,s=void 0);const p=o===F&&e[t+1].startsWith("/>")?" ":"";n+=o===M?a+T:c>=0?(i.push(r),a.slice(0,c)+C+a.slice(c)+S+p):a+S+(-2===c?t:p)}return[Y(e,n+(e[a]||"<?>")+(2===t?"</svg>":3===t?"</math>":"")),i]})(e,t);if(this.el=Z.createElement(l,a),K.currentNode=this.el.content,2===t||3===t){const e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;null!==(i=K.nextNode())&&r.length<o;){if(1===i.nodeType){if(i.hasAttributes())for(const e of i.getAttributeNames())if(e.endsWith(C)){const t=c[n++],a=i.getAttribute(e).split(S),o=/([.?@])?(.*)/.exec(t);r.push({type:1,index:s,name:o[2],strings:a,ctor:"."===o[1]?te:"?"===o[1]?ae:"@"===o[1]?ie:ee}),i.removeAttribute(e)}else e.startsWith(S)&&(r.push({type:6,index:s}),i.removeAttribute(e));if(B.test(i.tagName)){const e=i.textContent.split(S),t=e.length-1;if(t>0){i.textContent=k?k.emptyScript:"";for(let a=0;a<t;a++)i.append(e[a],A()),K.nextNode(),r.push({type:2,index:++s});i.append(e[t],A())}}}else if(8===i.nodeType)if(i.data===E)r.push({type:2,index:s});else{let e=-1;for(;-1!==(e=i.data.indexOf(S,e+1));)r.push({type:7,index:s}),e+=S.length-1}s++}}static createElement(e,t){const a=P.createElement("template");return a.innerHTML=e,a}}function Q(e,t,a=e,i){if(t===q)return t;let s=void 0!==i?a.o?.[i]:a.l;const n=N(t)?void 0:t._$litDirective$;return s?.constructor!==n&&(s?._$AO?.(!1),void 0===n?s=void 0:(s=new n(e),s._$AT(e,a,i)),void 0!==i?(a.o??=[])[i]=s:a.l=s),void 0!==s&&(t=Q(e,s._$AS(e,t.values),s,i)),t}class J{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:t},parts:a}=this._$AD,i=(e?.creationScope??P).importNode(t,!0);K.currentNode=i;let s=K.nextNode(),n=0,o=0,r=a[0];for(;void 0!==r;){if(n===r.index){let t;2===r.type?t=new X(s,s.nextSibling,this,e):1===r.type?t=new r.ctor(s,r.name,r.strings,this,e):6===r.type&&(t=new se(s,this,e)),this._$AV.push(t),r=a[++o]}n!==r?.index&&(s=K.nextNode(),n++)}return K.currentNode=P,i}p(e){let t=0;for(const a of this._$AV)void 0!==a&&(void 0!==a.strings?(a._$AI(e,a,t),t+=a.strings.length-2):a._$AI(e[t])),t++}}class X{get _$AU(){return this._$AM?._$AU??this.v}constructor(e,t,a,i){this.type=2,this._$AH=G,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=a,this.options=i,this.v=i?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode;const t=this._$AM;return void 0!==t&&11===e?.nodeType&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=Q(this,e,t),N(e)?e===G||null==e||""===e?(this._$AH!==G&&this._$AR(),this._$AH=G):e!==this._$AH&&e!==q&&this._(e):void 0!==e._$litType$?this.$(e):void 0!==e.nodeType?this.T(e):(e=>j(e)||"function"==typeof e?.[Symbol.iterator])(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==G&&N(this._$AH)?this._$AA.nextSibling.data=e:this.T(P.createTextNode(e)),this._$AH=e}$(e){const{values:t,_$litType$:a}=e,i="number"==typeof a?this._$AC(e):(void 0===a.el&&(a.el=Z.createElement(Y(a.h,a.h[0]),this.options)),a);if(this._$AH?._$AD===i)this._$AH.p(t);else{const e=new J(i,this),a=e.u(this.options);e.p(t),this.T(a),this._$AH=e}}_$AC(e){let t=W.get(e.strings);return void 0===t&&W.set(e.strings,t=new Z(e)),t}k(e){j(this._$AH)||(this._$AH=[],this._$AR());const t=this._$AH;let a,i=0;for(const s of e)i===t.length?t.push(a=new X(this.O(A()),this.O(A()),this,this.options)):a=t[i],a._$AI(s),i++;i<t.length&&(this._$AR(a&&a._$AB.nextSibling,i),t.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e&&e!==this._$AB;){const t=e.nextSibling;e.remove(),e=t}}setConnected(e){void 0===this._$AM&&(this.v=e,this._$AP?.(e))}}class ee{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,a,i,s){this.type=1,this._$AH=G,this._$AN=void 0,this.element=e,this.name=t,this._$AM=i,this.options=s,a.length>2||""!==a[0]||""!==a[1]?(this._$AH=Array(a.length-1).fill(new String),this.strings=a):this._$AH=G}_$AI(e,t=this,a,i){const s=this.strings;let n=!1;if(void 0===s)e=Q(this,e,t,0),n=!N(e)||e!==this._$AH&&e!==q,n&&(this._$AH=e);else{const i=e;let o,r;for(e=s[0],o=0;o<s.length-1;o++)r=Q(this,i[a+o],t,o),r===q&&(r=this._$AH[o]),n||=!N(r)||r!==this._$AH[o],r===G?e=G:e!==G&&(e+=(r??"")+s[o+1]),this._$AH[o]=r}n&&!i&&this.j(e)}j(e){e===G?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class te extends ee{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===G?void 0:e}}class ae extends ee{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==G)}}class ie extends ee{constructor(e,t,a,i,s){super(e,t,a,i,s),this.type=5}_$AI(e,t=this){if((e=Q(this,e,t,0)??G)===q)return;const a=this._$AH,i=e===G&&a!==G||e.capture!==a.capture||e.once!==a.once||e.passive!==a.passive,s=e!==G&&(a===G||i);i&&this.element.removeEventListener(this.name,this,a),s&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}}class se{constructor(e,t,a){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=a}get _$AU(){return this._$AM._$AU}_$AI(e){Q(this,e)}}const ne=$.litHtmlPolyfillSupport;ne?.(Z,X),($.litHtmlVersions??=[]).push("3.2.0");class oe extends w{constructor(){super(...arguments),this.renderOptions={host:this},this.o=void 0}createRenderRoot(){const e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){const t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this.o=((e,t,a)=>{const i=a?.renderBefore??t;let s=i._$litPart$;if(void 0===s){const e=a?.renderBefore??null;i._$litPart$=s=new X(t.insertBefore(A(),e),e,void 0,a??{})}return s._$AI(e),s})(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this.o?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this.o?.setConnected(!1)}render(){return q}}oe._$litElement$=!0,oe.finalized=!0,globalThis.litElementHydrateSupport?.({LitElement:oe});const re=globalThis.litElementPolyfillSupport;re?.({LitElement:oe}),(globalThis.litElementVersions??=[]).push("4.1.0");const le={en:{"card.bracket":"Bracket","card.lineup":"Lineups","card.timeline":"Timeline","card.news":"News","card.standings":"Standings","round.final":"Final","round.semifinals":"Semifinals","round.quarterfinals":"Quarterfinals","round.r16":"Round of 16","round.r32":"Round of 32","round.knockout_playoffs":"Knockout Playoffs","round.preliminary":"Preliminary Round","round.short.semifinals":"Semis","round.short.quarterfinals":"Quarters","round.short.r16":"R16","bracket.empty.title":"Bracket not available","bracket.empty.sub":"Knockout stage starts soon","bracket.tbd":"TBD","bracket.tied_agg":"Tied agg.","bracket.agg":"Agg.","picture.title":"Playoff picture","picture.if_today":"If the season ended today","picture.week_off":"Week off","picture.wild_card":"Wild card games","picture.home":"Home","picture.hunt":"In the hunt","picture.empty.title":"No playoff picture yet","picture.empty.sub":"It appears once ESPN gives the teams their places.","players.mvp":"MVP race","players.bookmakers":"Bookmakers' favourites","players.no_race":"No MVP list right now. The dashboard hides this card until there is one.","players.leaders":"Player leaders","players.empty":"No player numbers yet","leader.passingYards":"Passing yards","leader.passingTouchdowns":"Passing touchdowns","leader.rushingYards":"Rushing yards","leader.receivingYards":"Receiving yards","leader.sacks":"Sacks","leader.interceptions":"Interceptions","nfl.quarter":"Q{n}","nfl.final":"Final","nfl.week":"Week {n}","nfl.preseason_week":"Preseason week {n}","nfl.touchdown":"Touchdown","nfl.field_goal":"Field goal","nfl.extra_point":"Extra point","nfl.score":"Score","col.ties":"T","col.pf":"Points for","col.pa":"Points against","standings.by_conference":"By conference","standings.by_division":"By division","status.live":"Live","status.finished":"Finished","status.scheduled":"Scheduled","status.full_time":"Full Time","status.halftime":"Halftime","status.first_half":"1st Half","status.second_half":"2nd Half","status.kickoff":"Kickoff","status.end":"End","event.goal":"Goal","event.yellow_card":"Yellow Card","event.red_card":"Red Card","event.substitution":"Substitution","event.var":"VAR","event.header":"Header","event.shot":"Shot","event.penalty":"Penalty","event.free_kick":"Free kick","event.try":"Try","event.conversion":"Conversion","event.penalty_goal":"Penalty Goal","event.drop_goal":"Drop Goal","form.W":"W","form.D":"D","form.L":"L","team.details":"Details","team.possession":"Possession","team.shots":"Shots","team.on_target":"On target","team.fouls":"Fouls","team.win_prob":"Win Prob","team.timeouts":"Timeouts","team.spectators":"spectators","team.top_scorer":"Top scorer","team.next_match":"Next match","team.in":"In","team.no_match":"No match available","team.unknown_entity":"Unknown entity","time.today":"Today","time.yesterday":"Yesterday","time.tomorrow":"Tomorrow","time.now":"now","time.in_n_min":"in {n} min","time.in_n_h":"in {n} h","time.in_n_d":"in {n} d","time.n_min_ago":"{n} min ago","time.n_h_ago":"{n} h ago","time.n_d_ago":"{n} d ago","lineup.bench":"Bench","lineup.empty.title":"Lineups not available","lineup.empty.sub":"Lineups are published shortly before kick-off","timeline.empty.title":"No events yet","timeline.empty.sub":"Events appear during the match","timeline.event":"Event","timeline.penalty":"Penalty","news.empty":"No news available","news.articles":"{n} articles","zone.champions":"Champions","zone.europa":"Europa","zone.relegation":"Relegation","zone.conference":"Conference League","zone.qualified":"Qualified","zone.third_place_playoff":"Best 3rd","zone.eliminated":"Eliminated","hero.groups":"groups","hero.teams":"teams","hero.not_started":"Not started","phase.regular_season":"Regular season","phase.group_stage":"Group stage","phase.playoffs":"Playoffs","col.pos":"#","col.team":"Team","col.played":"P","col.wins":"W","col.draws":"D","col.losses":"L","col.gd":"+/-","col.points":"Pts","col.gf":"GF","col.ga":"GA","col.pct":"PCT","col.gb":"GB","col.streak":"Strk","col.otl":"OTL","standings.empty.title":"No standings yet","standings.empty.sub":"Standings appear once the season is under way.","team.form":"Form","team.last5":"Last 5","generic.no_match":"No match available","generic.matches_count":"{n} matches","generic.unknown_entity":"Unknown entity","generic.close":"Close","generic.unknown":"Unknown","popup.match_details":"Match details","popup.lineups":"Lineups","popup.scoring_plays":"Scoring Plays","popup.stat_leaders":"Stat Leaders","popup.timeline":"Timeline","popup.h2h":"Head-to-head","popup.no_events":"No events available","popup.venue":"Venue","popup.tv":"TV","popup.attendance":"Attendance","popup.odds":"Odds","popup.over_under":"Over/Under","popup.view_on_espn":"View on ESPN →","status.ft":"FT","status.aet":"AET","status.pens":"Pens","status.after_extra_time":"After extra time","status.after_penalties":"After penalties","status.extra_time":"Extra time","status.postponed":"Postponed","status.canceled":"Canceled","status.abandoned":"Abandoned","status.suspended":"Suspended","status.delayed":"Delayed","nhl.period":"P{n}","event.own_goal":"Own goal","event.volley":"Volley","event.penalty_try":"Penalty try","event.penalty_missed":"Missed penalty","event.run":"Run","event.penalties":"Penalties","event.shootout":"Penalty shootout","event.loading_shootout":"Loading the penalties…","col.bonus":"BP","popup.bonus_points":"Bonus points","popup.tries_for":"Tries for","popup.tries_against":"Tries against","popup.seed":"Seed #{n}","popup.status":"Status","popup.date":"Date","popup.events":"Events","popup.vs":"vs","game.tap_details":"Tap for details · Tap logo for ESPN team page","game.tap_espn":"Tap to view on ESPN →","countdown.days":"In {d}d {h}h","countdown.hours":"In {h}h {m}m","countdown.minutes":"In {m}m","standings.by_league":"By league","standings.stale":"ESPN has no table for this season yet. Its newest one is from {season}.","bracket.first_leg":"1st leg","bracket.second_leg":"2nd leg","bracket.aggregate":"Aggregate","bracket.advances":"advances","bracket.wins_final":"wins the final","bracket.wins_super_bowl":"wins the Super Bowl","bracket.on_penalties":"on penalties","idle.hidden":"Hidden on the dashboard while idle ({when}).","idle.always_show":"always shows the card.","idle.no_fixtures":"no fixtures scheduled","idle.next_in":"next match in {n} days","idle.switch":"Hide card when competition is idle","idle.after":"Idle after (days until next match). Blank: the integration's setting (180)","month.1":"Jan","month.2":"Feb","month.3":"Mar","month.4":"Apr","month.5":"May","month.6":"Jun","month.7":"Jul","month.8":"Aug","month.9":"Sep","month.10":"Oct","month.11":"Nov","month.12":"Dec"},nl:{"card.bracket":"Schema","card.lineup":"Opstellingen","card.timeline":"Tijdlijn","card.news":"Nieuws","card.standings":"Stand","round.final":"Finale","round.semifinals":"Halve finales","round.quarterfinals":"Kwartfinales","round.r16":"Achtste finales","round.r32":"Zestiende finales","round.knockout_playoffs":"Knock-out play-offs","round.preliminary":"Voorronde","round.short.semifinals":"Halve finales","round.short.quarterfinals":"Kwart","round.short.r16":"8e finale","bracket.empty.title":"Schema niet beschikbaar","bracket.empty.sub":"De knock-outfase begint binnenkort","bracket.tbd":"N.t.b.","bracket.tied_agg":"Gelijk totaal","bracket.agg":"Totaal","picture.title":"Play-offstand","picture.if_today":"Als het seizoen vandaag eindigde","picture.week_off":"Week vrij","picture.wild_card":"Wildcardwedstrijden","picture.home":"Thuis","picture.hunt":"Nog in de race","picture.empty.title":"Nog geen play-offstand","picture.empty.sub":"Die verschijnt zodra ESPN de teams een plaats geeft.","players.mvp":"MVP-race","players.bookmakers":"Favorieten van de bookmakers","players.no_race":"Nu geen MVP-lijst. Het dashboard verbergt deze kaart tot die er is.","players.leaders":"Beste spelers","players.empty":"Nog geen cijfers van spelers","leader.passingYards":"Passingyards","leader.passingTouchdowns":"Touchdownpasses","leader.rushingYards":"Rushingyards","leader.receivingYards":"Receivingyards","leader.sacks":"Sacks","leader.interceptions":"Intercepties","nfl.final":"Einde","nfl.week":"Week {n}","nfl.preseason_week":"Voorbereiding, week {n}","nfl.extra_point":"Extra punt","nfl.score":"Punten","col.ties":"G","col.pf":"Punten voor","col.pa":"Punten tegen","clinch.Clinched Division":"Divisie gewonnen","clinch.Clinched Playoff Berth":"Zeker van de play-offs","standings.by_conference":"Per conference","standings.by_division":"Per divisie","status.live":"Live","status.finished":"Afgelopen","status.scheduled":"Gepland","status.full_time":"Einde wedstrijd","status.halftime":"Rust","status.first_half":"1e helft","status.second_half":"2e helft","status.kickoff":"Aftrap","status.end":"Einde","event.goal":"Doelpunt","event.yellow_card":"Gele kaart","event.red_card":"Rode kaart","event.substitution":"Wissel","event.var":"VAR","event.header":"Kopbal","event.shot":"Schot","event.penalty":"Penalty","event.free_kick":"Vrije trap","event.try":"Try","event.conversion":"Conversie","event.penalty_goal":"Strafschop","event.drop_goal":"Dropgoal","form.W":"W","form.D":"G","form.L":"V","team.details":"Details","team.possession":"Balbezit","team.shots":"Schoten","team.on_target":"Op doel","team.fouls":"Overtredingen","team.win_prob":"Winkans","team.timeouts":"Time-outs","team.spectators":"toeschouwers","team.top_scorer":"Topscorer","team.next_match":"Volgende wedstrijd","team.in":"Over","team.no_match":"Geen wedstrijd beschikbaar","team.unknown_entity":"Onbekende entiteit","time.today":"Vandaag","time.yesterday":"Gisteren","time.tomorrow":"Morgen","time.now":"nu","time.in_n_min":"over {n} min","time.in_n_h":"over {n} uur","time.in_n_d":"over {n} dagen","time.n_min_ago":"{n} min geleden","time.n_h_ago":"{n} uur geleden","time.n_d_ago":"{n} dagen geleden","lineup.bench":"Bank","lineup.empty.title":"Opstellingen niet beschikbaar","lineup.empty.sub":"Opstellingen worden kort voor de aftrap gepubliceerd","timeline.empty.title":"Nog geen gebeurtenissen","timeline.empty.sub":"Gebeurtenissen verschijnen tijdens de wedstrijd","timeline.event":"Gebeurtenis","timeline.penalty":"Penalty","news.empty":"Geen nieuws beschikbaar","news.articles":"{n} artikelen","phase.regular_season":"Competitie","phase.group_stage":"Groepsfase","phase.playoffs":"Play-offs","zone.champions":"Champions League","zone.europa":"Europa League","zone.conference":"Conference League","zone.relegation":"Degradatie","zone.qualified":"Gekwalificeerd","zone.third_place_playoff":"Beste 3e","zone.eliminated":"Uitgeschakeld","hero.groups":"groepen","hero.teams":"teams","hero.not_started":"Niet gestart","col.pos":"#","col.team":"Team","col.played":"G","col.wins":"W","col.draws":"G","col.losses":"V","col.gd":"+/-","col.points":"Pnt","col.gf":"VD","col.ga":"TD","col.pct":"PCT","col.gb":"GB","col.streak":"Reeks","col.otl":"OTL","standings.empty.title":"Nog geen stand","standings.empty.sub":"De stand verschijnt zodra het seizoen begonnen is.","team.form":"Vorm","team.last5":"Laatste 5","generic.no_match":"Geen wedstrijd beschikbaar","generic.matches_count":"{n} wedstrijden","generic.unknown_entity":"Onbekende entiteit","generic.close":"Sluiten","generic.unknown":"Onbekend","popup.match_details":"Wedstrijddetails","popup.lineups":"Opstellingen","popup.scoring_plays":"Scorende acties","popup.stat_leaders":"Topspelers","popup.timeline":"Tijdlijn","popup.h2h":"Onderlinge duels","popup.no_events":"Geen gebeurtenissen beschikbaar","popup.venue":"Locatie","popup.tv":"TV","popup.attendance":"Toeschouwers","popup.odds":"Quoteringen","popup.over_under":"Over/Under","popup.view_on_espn":"Bekijk op ESPN →","status.ft":"Einde","status.aet":"N.V.","status.pens":"Pen.","status.after_extra_time":"Na verlenging","status.after_penalties":"Na strafschoppen","status.extra_time":"Verlenging","status.postponed":"Uitgesteld","status.canceled":"Afgelast","status.abandoned":"Gestaakt","status.suspended":"Onderbroken","status.delayed":"Vertraagd","event.own_goal":"Eigen doelpunt","event.volley":"Volley","event.penalty_try":"Penalty try","event.penalty_missed":"Gemiste penalty","event.run":"Punt","event.penalties":"Strafschoppen","event.shootout":"Strafschoppenserie","event.loading_shootout":"Strafschoppen laden…","col.bonus":"BP","popup.bonus_points":"Bonuspunten","popup.tries_for":"Tries voor","popup.tries_against":"Tries tegen","popup.seed":"Plaats #{n}","popup.status":"Status","popup.date":"Datum","popup.events":"Gebeurtenissen","popup.vs":"tegen","game.tap_details":"Tik voor details · Tik op het logo voor de teampagina van ESPN","game.tap_espn":"Tik om op ESPN te bekijken →","countdown.days":"Over {d}d {h}u","countdown.hours":"Over {h}u {m}m","countdown.minutes":"Over {m}m","standings.by_league":"Per league","standings.stale":"ESPN heeft nog geen stand van dit seizoen. De nieuwste is van {season}.","bracket.first_leg":"Heenwedstrijd","bracket.second_leg":"Terugwedstrijd","bracket.aggregate":"Totaal","bracket.advances":"gaat door","bracket.wins_final":"wint de finale","bracket.wins_super_bowl":"wint de Super Bowl","bracket.on_penalties":"na strafschoppen","idle.hidden":"Nu verborgen op het dashboard ({when}).","idle.always_show":"toont de kaart altijd.","idle.no_fixtures":"geen wedstrijden gepland","idle.next_in":"volgende wedstrijd over {n} dagen","idle.switch":"Kaart verbergen als er lang geen wedstrijden zijn","idle.after":"Verbergen vanaf (dagen tot de volgende wedstrijd). Leeg: instelling van de integratie (180)","month.1":"Jan","month.2":"Feb","month.3":"Mrt","month.4":"Apr","month.5":"Mei","month.6":"Jun","month.7":"Jul","month.8":"Aug","month.9":"Sep","month.10":"Okt","month.11":"Nov","month.12":"Dec"},it:{"card.bracket":"Tabellone","card.lineup":"Formazioni","card.timeline":"Cronologia","card.news":"Notizie","card.standings":"Classifica","round.final":"Finale","round.semifinals":"Semifinali","round.quarterfinals":"Quarti di finale","round.r16":"Ottavi di finale","round.r32":"Sedicesimi","round.knockout_playoffs":"Spareggi KO","round.preliminary":"Turno preliminare","round.short.semifinals":"Semi","round.short.quarterfinals":"Quarti","round.short.r16":"Ottavi","bracket.empty.title":"Tabellone non disponibile","bracket.empty.sub":"La fase a eliminazione diretta inizierà presto","bracket.tbd":"Da def.","bracket.tied_agg":"Pari aggreg.","bracket.agg":"Aggreg.","picture.title":"Quadro playoff","picture.if_today":"Se la stagione finisse oggi","picture.week_off":"Turno di riposo","picture.wild_card":"Partite wild card","picture.home":"Casa","picture.hunt":"Ancora in corsa","picture.empty.title":"Quadro playoff non ancora disponibile","picture.empty.sub":"Appare quando ESPN assegna i posti alle squadre.","players.mvp":"Corsa MVP","players.bookmakers":"Favoriti dei bookmaker","players.no_race":"Nessuna lista MVP al momento. La dashboard nasconde questa scheda finché non c'è.","players.leaders":"Migliori giocatori","players.empty":"Ancora nessun dato sui giocatori","leader.passingYards":"Yard su passaggio","leader.passingTouchdowns":"Touchdown su passaggio","leader.rushingYards":"Yard su corsa","leader.receivingYards":"Yard su ricezione","leader.sacks":"Sack","leader.interceptions":"Intercetti","nfl.final":"Finale","nfl.week":"Settimana {n}","nfl.preseason_week":"Preseason, settimana {n}","nfl.extra_point":"Punto extra","nfl.score":"Punti","col.ties":"N","col.pf":"Punti fatti","col.pa":"Punti subiti","clinch.Clinched Division":"Division vinta","clinch.Clinched Playoff Berth":"Playoff sicuri","standings.by_conference":"Per conference","standings.by_division":"Per division","status.live":"Diretta","status.finished":"Finita","status.scheduled":"Programmata","status.full_time":"Termine","status.halftime":"Intervallo","status.first_half":"Primo Tempo","status.second_half":"Secondo Tempo","status.kickoff":"Inizio","status.end":"Fine","event.goal":"Goal","event.yellow_card":"Cartellino giallo","event.red_card":"Cartellino rosso","event.substitution":"Sostituzione","event.var":"VAR","event.header":"Colpo di testa","event.shot":"Tiro","event.penalty":"Rigore","event.free_kick":"Calcio di punizione","event.try":"Meta","event.conversion":"Trasformazione","event.penalty_goal":"Calcio Piazzato","event.drop_goal":"Drop Goal","form.W":"V","form.D":"N","form.L":"P","team.details":"Dettagli","team.possession":"Possesso","team.shots":"Tiri","team.on_target":"In porta","team.fouls":"Falli","team.win_prob":"Prob. Vitt.","team.timeouts":"Timeout","team.spectators":"spettatori","team.top_scorer":"Capocannoniere","team.next_match":"Prossima partita","team.in":"A","team.no_match":"Nessuna partita disponibile","team.unknown_entity":"Entità sconosciuta","time.today":"Oggi","time.yesterday":"Ieri","time.tomorrow":"Domani","time.now":"ora","time.in_n_min":"tra {n} min","time.in_n_h":"tra {n} h","time.in_n_d":"tra {n} g","time.n_min_ago":"{n} min fa","time.n_h_ago":"{n} h fa","time.n_d_ago":"{n} g fa","lineup.bench":"Panchina","lineup.empty.title":"Formazioni non disponibili","lineup.empty.sub":"Le formazioni vengono pubblicate poco prima del fischio d'inizio","timeline.empty.title":"Nessun evento ancora","timeline.empty.sub":"Gli eventi compaiono durante la partita","timeline.event":"Evento","timeline.penalty":"Rigore","news.empty":"Nessuna notizia disponibile","news.articles":"{n} articoli","phase.regular_season":"Stagione regolare","phase.group_stage":"Fase a gironi","phase.playoffs":"Playoff","zone.champions":"Champions","zone.europa":"Europa","zone.conference":"Conference League","zone.relegation":"Retrocessione","zone.qualified":"Qualificate","zone.third_place_playoff":"Migliori 3°","zone.eliminated":"Eliminate","hero.groups":"gironi","hero.teams":"squadre","hero.not_started":"Non iniziato","col.pos":"#","col.team":"Squadra","col.played":"P","col.wins":"V","col.draws":"N","col.losses":"S","col.gd":"+/-","col.points":"Pt","col.gf":"GF","col.ga":"GS","col.pct":"PCT","col.gb":"GB","col.streak":"Serie","col.otl":"OTL","standings.empty.title":"Classifica non disponibile","standings.empty.sub":"La classifica appare a stagione iniziata.","team.form":"Forma","team.last5":"Ultime 5","generic.no_match":"Nessuna partita disponibile","generic.matches_count":"{n} partite","generic.unknown_entity":"Entità sconosciuta","generic.close":"Chiudi","generic.unknown":"Sconosciuto","popup.match_details":"Dettagli partita","popup.lineups":"Formazioni","popup.scoring_plays":"Marcature","popup.stat_leaders":"Migliori giocatori","popup.timeline":"Cronologia","popup.h2h":"Precedenti","popup.no_events":"Nessun evento disponibile","popup.venue":"Stadio","popup.tv":"TV","popup.attendance":"Spettatori","popup.odds":"Quote","popup.over_under":"Over/Under","popup.view_on_espn":"Vedi su ESPN →","status.ft":"Fine","status.aet":"d.t.s.","status.pens":"Rig.","status.after_extra_time":"Dopo i supplementari","status.after_penalties":"Dopo i rigori","status.extra_time":"Supplementari","status.postponed":"Rinviata","status.canceled":"Annullata","status.abandoned":"Interrotta","status.suspended":"Sospesa","status.delayed":"In ritardo","event.own_goal":"Autogol","event.volley":"Al volo","event.penalty_try":"Meta di punizione","event.penalty_missed":"Rigore sbagliato","event.run":"Punto","event.penalties":"Rigori","event.shootout":"Calci di rigore","event.loading_shootout":"Caricamento dei rigori…","col.bonus":"PB","popup.bonus_points":"Punti bonus","popup.tries_for":"Mete fatte","popup.tries_against":"Mete subite","popup.seed":"Posto #{n}","popup.status":"Stato","popup.date":"Data","popup.events":"Eventi","popup.vs":"contro","game.tap_details":"Tocca per i dettagli · Tocca il logo per la pagina ESPN della squadra","game.tap_espn":"Tocca per vedere su ESPN →","countdown.days":"Tra {d}g {h}h","countdown.hours":"Tra {h}h {m}m","countdown.minutes":"Tra {m}m","standings.by_league":"Per lega","standings.stale":"ESPN non ha ancora la classifica di questa stagione. L'ultima è del {season}.","bracket.first_leg":"Andata","bracket.second_leg":"Ritorno","bracket.aggregate":"Totale","bracket.advances":"passa il turno","bracket.wins_final":"vince la finale","bracket.wins_super_bowl":"vince il Super Bowl","bracket.on_penalties":"ai rigori","idle.hidden":"Ora nascosta nella dashboard ({when}).","idle.always_show":"mostra sempre la scheda.","idle.no_fixtures":"nessuna partita in programma","idle.next_in":"prossima partita tra {n} giorni","idle.switch":"Nascondi la scheda quando la competizione è ferma","idle.after":"Ferma dopo (giorni alla prossima partita). Vuoto: impostazione dell'integrazione (180)","month.1":"Gen","month.2":"Feb","month.3":"Mar","month.4":"Apr","month.5":"Mag","month.6":"Giu","month.7":"Lug","month.8":"Ago","month.9":"Set","month.10":"Ott","month.11":"Nov","month.12":"Dic"},fr:{"card.bracket":"Tableau","card.lineup":"Compositions","card.timeline":"Chronologie","card.news":"Actualités","card.standings":"Classement","round.final":"Finale","round.semifinals":"Demi-finales","round.quarterfinals":"Quarts de finale","round.r16":"Huitièmes de finale","round.r32":"Seizièmes","round.knockout_playoffs":"Barrages","round.preliminary":"Tour préliminaire","round.short.semifinals":"Demis","round.short.quarterfinals":"Quarts","round.short.r16":"8èmes","bracket.empty.title":"Tableau non disponible","bracket.empty.sub":"La phase à élimination directe commencera bientôt","bracket.tbd":"À déf.","bracket.tied_agg":"Score cumulé égal","bracket.agg":"Cumul","picture.title":"Tableau des playoffs","picture.if_today":"Si la saison se terminait aujourd'hui","picture.week_off":"Semaine de repos","picture.wild_card":"Matchs de wild card","picture.home":"Domicile","picture.hunt":"Encore en course","picture.empty.title":"Pas encore de tableau des playoffs","picture.empty.sub":"Il apparaît quand ESPN donne leur place aux équipes.","players.mvp":"Course au MVP","players.bookmakers":"Favoris des bookmakers","players.no_race":"Pas de liste MVP pour le moment. Le tableau de bord masque cette carte en attendant.","players.leaders":"Meilleurs joueurs","players.empty":"Pas encore de chiffres","leader.passingYards":"Yards à la passe","leader.passingTouchdowns":"Touchdowns à la passe","leader.rushingYards":"Yards à la course","leader.receivingYards":"Yards à la réception","leader.sacks":"Sacks","leader.interceptions":"Interceptions","nfl.final":"Terminé","nfl.week":"Semaine {n}","nfl.preseason_week":"Pré-saison, semaine {n}","nfl.extra_point":"Point supplémentaire","nfl.score":"Points","col.ties":"N","col.pf":"Points marqués","col.pa":"Points encaissés","clinch.Clinched Division":"Division gagnée","clinch.Clinched Playoff Berth":"Qualifié pour les playoffs","standings.by_conference":"Par conférence","standings.by_division":"Par division","status.live":"En direct","status.finished":"Terminé","status.scheduled":"Programmé","status.full_time":"Temps régl.","status.halftime":"Mi-temps","status.first_half":"1ère mi-temps","status.second_half":"2ème mi-temps","status.kickoff":"Coup d'envoi","status.end":"Fin","event.goal":"But","event.yellow_card":"Carton jaune","event.red_card":"Carton rouge","event.substitution":"Remplacement","event.var":"VAR","event.header":"Tête","event.shot":"Tir","event.penalty":"Penalty","event.free_kick":"Coup franc","event.try":"Essai","event.conversion":"Transformation","event.penalty_goal":"Pénalité","event.drop_goal":"Drop","form.W":"V","form.D":"N","form.L":"D","team.details":"Détails","team.possession":"Possession","team.shots":"Tirs","team.on_target":"Cadrés","team.fouls":"Fautes","team.win_prob":"Prob. Vict.","team.timeouts":"Temps morts","team.spectators":"spectateurs","team.top_scorer":"Meilleur buteur","team.next_match":"Prochain match","team.in":"À","team.no_match":"Aucun match disponible","team.unknown_entity":"Entité inconnue","time.today":"Aujourd'hui","time.yesterday":"Hier","time.tomorrow":"Demain","time.now":"maintenant","time.in_n_min":"dans {n} min","time.in_n_h":"dans {n} h","time.in_n_d":"dans {n} j","time.n_min_ago":"il y a {n} min","time.n_h_ago":"il y a {n} h","time.n_d_ago":"il y a {n} j","lineup.bench":"Banc","lineup.empty.title":"Compositions non disponibles","lineup.empty.sub":"Les compositions sont publiées peu avant le coup d'envoi","timeline.empty.title":"Aucun événement","timeline.empty.sub":"Les événements apparaissent pendant le match","timeline.event":"Événement","timeline.penalty":"Penalty","news.empty":"Aucune actualité disponible","news.articles":"{n} articles","phase.regular_season":"Saison régulière","phase.group_stage":"Phase de groupes","phase.playoffs":"Éliminatoires","zone.champions":"Champions","zone.europa":"Europa","zone.relegation":"Relégation","zone.qualified":"Qualifiées","zone.third_place_playoff":"Meilleurs 3es","zone.eliminated":"Éliminées","hero.groups":"groupes","hero.teams":"équipes","hero.not_started":"Pas commencé","col.pos":"#","col.team":"Équipe","col.played":"J","col.wins":"G","col.draws":"N","col.losses":"P","col.gd":"+/-","col.points":"Pts","col.gf":"BP","col.ga":"BC","col.pct":"PCT","col.gb":"GB","col.streak":"Série","col.otl":"OTL","standings.empty.title":"Classement indisponible","standings.empty.sub":"Le classement apparaît une fois la saison lancée.","team.form":"Forme","team.last5":"5 derniers","generic.no_match":"Aucun match disponible","generic.matches_count":"{n} matchs","generic.unknown_entity":"Entité inconnue","generic.close":"Fermer","generic.unknown":"Inconnu","popup.match_details":"Détails du match","popup.lineups":"Compositions","popup.scoring_plays":"Actions de score","popup.stat_leaders":"Meneurs","popup.timeline":"Chronologie","popup.h2h":"Confrontations","popup.no_events":"Aucun événement disponible","popup.venue":"Stade","popup.tv":"TV","popup.attendance":"Affluence","popup.odds":"Cotes","popup.over_under":"Over/Under","popup.view_on_espn":"Voir sur ESPN →","status.ft":"Fin","status.aet":"a.p.","status.pens":"T.a.b.","status.after_extra_time":"Après prolongation","status.after_penalties":"Après tirs au but","status.extra_time":"Prolongation","status.postponed":"Reporté","status.canceled":"Annulé","status.abandoned":"Arrêté","status.suspended":"Suspendu","status.delayed":"Retardé","event.own_goal":"But contre son camp","event.volley":"Volée","event.penalty_try":"Essai de pénalité","event.penalty_missed":"Penalty manqué","event.run":"Point","event.penalties":"Tirs au but","event.shootout":"Séance de tirs au but","event.loading_shootout":"Chargement des tirs au but…","col.bonus":"Bon.","popup.bonus_points":"Points de bonus","popup.tries_for":"Essais marqués","popup.tries_against":"Essais encaissés","popup.seed":"Place #{n}","popup.status":"Statut","popup.date":"Date","popup.events":"Événements","popup.vs":"contre","game.tap_details":"Touchez pour les détails · Touchez le logo pour la page ESPN de l'équipe","game.tap_espn":"Touchez pour voir sur ESPN →","countdown.days":"Dans {d}j {h}h","countdown.hours":"Dans {h}h {m}m","countdown.minutes":"Dans {m}m","standings.by_league":"Par ligue","standings.stale":"ESPN n'a pas encore de classement pour cette saison. Le dernier date de {season}.","bracket.first_leg":"Match aller","bracket.second_leg":"Match retour","bracket.aggregate":"Cumul","bracket.advances":"se qualifie","bracket.wins_final":"gagne la finale","bracket.wins_super_bowl":"gagne le Super Bowl","bracket.on_penalties":"aux tirs au but","idle.hidden":"Masquée sur le tableau de bord pour le moment ({when}).","idle.always_show":"affiche toujours la carte.","idle.no_fixtures":"aucun match prévu","idle.next_in":"prochain match dans {n} jours","idle.switch":"Masquer la carte quand la compétition est à l'arrêt","idle.after":"À l'arrêt après (jours avant le prochain match). Vide : réglage de l'intégration (180)","month.1":"Janv","month.2":"Févr","month.3":"Mars","month.4":"Avr","month.5":"Mai","month.6":"Juin","month.7":"Juil","month.8":"Août","month.9":"Sept","month.10":"Oct","month.11":"Nov","month.12":"Déc"},es:{"card.bracket":"Cuadro","card.lineup":"Alineaciones","card.timeline":"Cronología","card.news":"Noticias","card.standings":"Clasificación","round.final":"Final","round.semifinals":"Semifinales","round.quarterfinals":"Cuartos de final","round.r16":"Octavos de final","round.r32":"Dieciseisavos","round.knockout_playoffs":"Eliminatorias previas","round.preliminary":"Ronda preliminar","round.short.semifinals":"Semis","round.short.quarterfinals":"Cuartos","round.short.r16":"Octavos","bracket.empty.title":"Cuadro no disponible","bracket.empty.sub":"La fase eliminatoria comenzará pronto","bracket.tbd":"Por def.","bracket.tied_agg":"Empate global","bracket.agg":"Global","picture.title":"Panorama de playoffs","picture.if_today":"Si la temporada terminara hoy","picture.week_off":"Semana libre","picture.wild_card":"Partidos de comodín","picture.home":"Local","picture.hunt":"Aún con opciones","picture.empty.title":"Aún no hay panorama de playoffs","picture.empty.sub":"Aparece cuando ESPN da su puesto a los equipos.","players.mvp":"Carrera por el MVP","players.bookmakers":"Favoritos de las casas de apuestas","players.no_race":"Ahora no hay lista de MVP. El panel oculta esta tarjeta hasta que la haya.","players.leaders":"Mejores jugadores","players.empty":"Aún no hay cifras de jugadores","leader.passingYards":"Yardas por pase","leader.passingTouchdowns":"Touchdowns por pase","leader.rushingYards":"Yardas por carrera","leader.receivingYards":"Yardas por recepción","leader.sacks":"Capturas","leader.interceptions":"Intercepciones","nfl.final":"Final","nfl.week":"Semana {n}","nfl.preseason_week":"Pretemporada, semana {n}","nfl.field_goal":"Gol de campo","nfl.extra_point":"Punto extra","nfl.score":"Puntos","col.ties":"E","col.pf":"Puntos a favor","col.pa":"Puntos en contra","clinch.Clinched Division":"División ganada","clinch.Clinched Playoff Berth":"Clasificado a playoffs","standings.by_conference":"Por conferencia","standings.by_division":"Por división","status.live":"En vivo","status.finished":"Finalizado","status.scheduled":"Programado","status.full_time":"Final","status.halftime":"Descanso","status.first_half":"Primer tiempo","status.second_half":"Segundo tiempo","status.kickoff":"Saque inicial","status.end":"Fin","event.goal":"Gol","event.yellow_card":"Tarjeta amarilla","event.red_card":"Tarjeta roja","event.substitution":"Sustitución","event.var":"VAR","event.header":"Cabezazo","event.shot":"Disparo","event.penalty":"Penalti","event.free_kick":"Falta directa","event.try":"Ensayo","event.conversion":"Conversión","event.penalty_goal":"Golpe de castigo","event.drop_goal":"Drop Goal","form.W":"V","form.D":"E","form.L":"D","team.details":"Detalles","team.possession":"Posesión","team.shots":"Tiros","team.on_target":"Al arco","team.fouls":"Faltas","team.win_prob":"Prob. Victoria","team.timeouts":"Tiempos","team.spectators":"espectadores","team.top_scorer":"Goleador","team.next_match":"Próximo partido","team.in":"En","team.no_match":"Ningún partido disponible","team.unknown_entity":"Entidad desconocida","time.today":"Hoy","time.yesterday":"Ayer","time.tomorrow":"Mañana","time.now":"ahora","time.in_n_min":"en {n} min","time.in_n_h":"en {n} h","time.in_n_d":"en {n} d","time.n_min_ago":"hace {n} min","time.n_h_ago":"hace {n} h","time.n_d_ago":"hace {n} d","lineup.bench":"Banquillo","lineup.empty.title":"Alineaciones no disponibles","lineup.empty.sub":"Las alineaciones se publican poco antes del saque inicial","timeline.empty.title":"Aún no hay eventos","timeline.empty.sub":"Los eventos aparecen durante el partido","timeline.event":"Evento","timeline.penalty":"Penalti","news.empty":"No hay noticias disponibles","news.articles":"{n} artículos","phase.regular_season":"Temporada regular","phase.group_stage":"Fase de grupos","phase.playoffs":"Eliminatorias","zone.champions":"Champions","zone.europa":"Europa","zone.relegation":"Descenso","zone.qualified":"Clasificadas","zone.third_place_playoff":"Mejores 3°","zone.eliminated":"Eliminadas","hero.groups":"grupos","hero.teams":"equipos","hero.not_started":"No iniciado","col.pos":"#","col.team":"Equipo","col.played":"PJ","col.wins":"G","col.draws":"E","col.losses":"P","col.gd":"+/-","col.points":"Pts","col.gf":"GF","col.ga":"GC","col.pct":"PCT","col.gb":"GB","col.streak":"Racha","col.otl":"OTL","standings.empty.title":"Clasificación no disponible","standings.empty.sub":"La clasificación aparece al comenzar la temporada.","team.form":"Forma","team.last5":"Últimos 5","generic.no_match":"Ningún partido disponible","generic.matches_count":"{n} partidos","generic.unknown_entity":"Entidad desconocida","generic.close":"Cerrar","generic.unknown":"Desconocido","popup.match_details":"Detalles del partido","popup.lineups":"Alineaciones","popup.scoring_plays":"Anotaciones","popup.stat_leaders":"Líderes","popup.timeline":"Cronología","popup.h2h":"Enfrentamientos","popup.no_events":"Sin eventos disponibles","popup.venue":"Estadio","popup.tv":"TV","popup.attendance":"Asistencia","popup.odds":"Cuotas","popup.over_under":"Over/Under","popup.view_on_espn":"Ver en ESPN →","status.ft":"Final","status.aet":"Prórr.","status.pens":"Pen.","status.after_extra_time":"Tras la prórroga","status.after_penalties":"Tras los penaltis","status.extra_time":"Prórroga","status.postponed":"Aplazado","status.canceled":"Cancelado","status.abandoned":"Abandonado","status.suspended":"Suspendido","status.delayed":"Retrasado","event.own_goal":"Gol en propia puerta","event.volley":"Volea","event.penalty_try":"Ensayo de castigo","event.penalty_missed":"Penalti fallado","event.run":"Carrera","event.penalties":"Penaltis","event.shootout":"Tanda de penaltis","event.loading_shootout":"Cargando los penaltis…","col.bonus":"PB","popup.bonus_points":"Puntos de bonus","popup.tries_for":"Ensayos a favor","popup.tries_against":"Ensayos en contra","popup.seed":"Puesto #{n}","popup.status":"Estado","popup.date":"Fecha","popup.events":"Eventos","popup.vs":"contra","game.tap_details":"Toca para ver detalles · Toca el logo para la página del equipo en ESPN","game.tap_espn":"Toca para ver en ESPN →","countdown.days":"En {d}d {h}h","countdown.hours":"En {h}h {m}m","countdown.minutes":"En {m}m","standings.by_league":"Por liga","standings.stale":"ESPN aún no tiene la clasificación de esta temporada. La última es de {season}.","bracket.first_leg":"Ida","bracket.second_leg":"Vuelta","bracket.aggregate":"Global","bracket.advances":"se clasifica","bracket.wins_final":"gana la final","bracket.wins_super_bowl":"gana la Super Bowl","bracket.on_penalties":"en los penaltis","idle.hidden":"Ahora oculta en el panel ({when}).","idle.always_show":"muestra siempre la tarjeta.","idle.no_fixtures":"sin partidos programados","idle.next_in":"próximo partido en {n} días","idle.switch":"Ocultar la tarjeta cuando la competición está parada","idle.after":"Parada a partir de (días hasta el próximo partido). Vacío: ajuste de la integración (180)","month.1":"Ene","month.2":"Feb","month.3":"Mar","month.4":"Abr","month.5":"May","month.6":"Jun","month.7":"Jul","month.8":"Ago","month.9":"Sep","month.10":"Oct","month.11":"Nov","month.12":"Dic"}},ce=["en","it","fr","es","nl"];function de(e,t){const a=[];t&&"string"==typeof t.language&&a.push(t.language),e&&e.locale&&e.locale.language&&a.push(e.locale.language),e&&e.language&&a.push(e.language);for(const e of a){if(!e)continue;const t=String(e).toLowerCase().split("-")[0];if(ce.includes(t))return t}return"en"}function pe(e,t,a){let i=(le[t]||le.en)[e];return void 0===i&&(i=le.en[e]),void 0===i?e:(a&&Object.keys(a).forEach((e=>{i=i.replace(new RegExp("\\{"+e+"\\}","g"),a[e])})),i)}const he=n`
  :host {
    /* Accent palette — identica in dark e light */
    --cl-accent: #6366f1;
    --cl-accent-2: #ec4899;
    --cl-live: #ef4444;
    --cl-live-glow: rgba(239,68,68,0.5);
    --cl-green: #10b981;
    --cl-gold: #fbbf24;
    --cl-gold-glow: rgba(251,191,36,0.4);
    --cl-gold-text: #fde047;
    /* Zone classifica */
    --cl-cl: #6366f1;
    --cl-el: #f97316;
    --cl-rel: #ef4444;
    --cl-conf: #a855f7;
  }

  /* ---------- DARK (default) ---------- */
  :host,
  :host([data-skin="dark"]) {
    --cl-bg: #14182a;
    --cl-surface: rgba(255,255,255,0.05);
    --cl-surface-2: rgba(255,255,255,0.08);
    --cl-card-2: rgba(255,255,255,0.05);
    --cl-divider: rgba(255,255,255,0.08);
    --cl-glass-border: rgba(255,255,255,0.08);
    --cl-text: #f4f6fb;
    --cl-text-2: #aab2c5;
    --cl-shadow: rgba(0,0,0,0.30);
    --cl-overlay-strong: rgba(0,0,0,0.55);
    --cl-overlay-soft: rgba(0,0,0,0.25);
    --cl-chip-bg: rgba(255,255,255,0.10);
    --cl-chip-border: rgba(255,255,255,0.12);
    --cl-toast-bg: #0b0f1a;
    --cl-num-bg: #0b0f1a;
  }

  /* ---------- LIGHT ---------- */
  :host([data-skin="light"]) {
    --cl-bg: #ffffff;
    --cl-surface: rgba(15,23,42,0.04);
    --cl-surface-2: rgba(15,23,42,0.07);
    --cl-card-2: rgba(15,23,42,0.04);
    --cl-divider: rgba(15,23,42,0.10);
    --cl-glass-border: rgba(15,23,42,0.10);
    --cl-text: #14182a;
    --cl-text-2: #5b6577;
    --cl-shadow: rgba(15,23,42,0.12);
    --cl-overlay-strong: rgba(0,0,0,0.45);
    --cl-overlay-soft: rgba(0,0,0,0.18);
    --cl-chip-bg: rgba(15,23,42,0.06);
    --cl-chip-border: rgba(15,23,42,0.12);
    --cl-toast-bg: #1a1f33;
    --cl-num-bg: #1a1f33;
  }
`;function ge(e){return"light"===(e&&"string"==typeof e.skin?e.skin.toLowerCase():"dark")?"light":"dark"}function ue(e,t){const a=ge(t);return e&&e.setAttribute&&e.setAttribute("data-skin",a),a}const fe=e=>String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");function me(e,t,a){let i=document.getElementById(e);return i||(i=document.createElement("div"),i.id=e,i.setAttribute("role","dialog"),i.setAttribute("aria-modal","true"),i.style.cssText="position:fixed;inset:0;display:flex;justify-content:center;align-items:center;z-index:999999;background:rgba(0,0,0,0.7);backdrop-filter:blur(8px);overflow:auto;",document.body.appendChild(i)),i._spClickHandler&&i.removeEventListener("click",i._spClickHandler),i._spKeyHandler&&document.removeEventListener("keydown",i._spKeyHandler),i._spClickHandler=e=>{e.target===i&&a()},i._spKeyHandler=e=>{"Escape"===e.key&&a()},i.addEventListener("click",i._spClickHandler),document.addEventListener("keydown",i._spKeyHandler),function(e,t){e.style.setProperty("--p-bg",t?"#ffffff":"#1a1f2e"),e.style.setProperty("--p-panel",t?"rgba(15,23,42,0.05)":"rgba(255,255,255,0.04)"),e.style.setProperty("--p-text",t?"#14182a":"#f8fafc"),e.style.setProperty("--p-sub",t?"#5b6577":"#94a3b8"),e.style.setProperty("--p-border",t?"rgba(15,23,42,0.10)":"rgba(255,255,255,0.08)"),e.style.setProperty("--p-muted","#cbd5e1")}(i,t),i}function ve(e){const t=document.getElementById(e);t&&(t._spKeyHandler&&document.removeEventListener("keydown",t._spKeyHandler),t._spClickHandler&&t.removeEventListener("click",t._spClickHandler),t.remove())}const be="data:image/svg+xml;utf8,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M16 8 H48 V32 C48 46 40 54 32 58 C24 54 16 46 16 32 Z" fill="#9aa3af" stroke="#6b7280" stroke-width="2"/></svg>'),_e=/^(https:\/\/a\.espncdn\.com\/i\/teamlogos\/(?:nfl|nba|nhl|mlb|soccer|rugby\/teams)\/500)(\/(?:scoreboard\/)?[a-z0-9]+\.png)$/i;function xe(e){let t=arguments.length>1&&void 0!==arguments[1]&&arguments[1];return e&&String(e).trim()?t?String(e).replace(_e,"$1-dark$2"):e:be}const ye=`this.onerror=null;this.src='${be}'`;function we(e){let t=arguments.length>2&&void 0!==arguments[2]?arguments[2]:ye;return arguments.length>1&&void 0!==arguments[1]&&arguments[1]&&_e.test(e||"")?`this.onerror=function(){${t}};this.src='${e}'`:t}const $e=e=>"nfl"===e?.attributes?.sport,ke=e=>e&&"N/A"!==e?String(e):"";function ze(e,t){const a=parseInt(e.period,10);if(a>0)return a;const i=t.match(/(\d?)(?:st|nd|rd|th)?\s*(?:OT\b|overtime)/i);if(i)return 4+(Number(i[1])||1);const s=t.match(/([1-4])(?:st|nd|rd|th)\b/i);return s?Number(s[1]):0}const Ce=e=>e>5?e-4+"OT":"OT";function Se(e){return"in"===e.state||"post"===e.state&&/^final/i.test(ke(e.status_detail)||ke(e.status))}function Ee(e,t){return e.round?e.round:3===e.season_type?t("phase.playoffs"):e.week?t(1===e.season_type?"nfl.preseason_week":"nfl.week",{n:e.week}):""}const Te=e=>"pre"===e.state&&!String(e.date||"").includes(":");function Pe(e){const t=String(e||"").match(/\/i\/teamlogos\/(\w+)\/\d+\/(?:scoreboard\/)?([^./?]+)\.png/);return t?`https://www.espn.com/${t[1]}/team/_/${/^\d+$/.test(t[2])?"id":"name"}/${t[2]}`:""}const Ae=e=>String(e||"").toLowerCase().replace(/[^a-z]/g,""),Ne=e=>Ae(e)?`https://a.espncdn.com/i/teamlogos/nfl/500/${Ae(e)}.png`:be,je=e=>String(e?.attributes?.sport||""),Le={soccer:"⚽",nfl:"🏈",rugby:"🏉",nba:"🏀",nhl:"🏒",mlb:"⚾",cricket:"🏏",tennis:"🎾",mma:"🥊"},Me=e=>Le[e]||"⚽",De=e=>!e||"soccer"===e||"rugby"===e,Oe=e=>["nfl","nba","nhl","mlb"].includes(e),Fe=e=>null!=e&&"N/A"!==e?String(e).trim():"",Ve=[[/postpon/i,"status.postponed"],[/cancel/i,"status.canceled"],[/abandon/i,"status.abandoned"],[/suspend/i,"status.suspended"],[/delay/i,"status.delayed"]];function He(e){const t=`${Fe(e.status)} ${Fe(e.status_detail)}`,a=Ve.find((e=>{let[a]=e;return a.test(t)}));return a?a[1]:""}function Be(e,t){return"in"===e.state||"post"===e.state&&("nfl"===t?Se(e):!["status.postponed","status.canceled"].includes(He(e)))}function Re(e,t,a){const i=parseInt(e.period,10);return De(t)&&i>0&&!e.in_penalty_shootout?/half\s*-?time/i.test(`${Fe(e.status)} ${Fe(e.status_detail)}`)||i>4?"":a(1===i?"status.first_half":2===i?"status.second_half":"status.extra_time"):""}const Ue=e=>e>1?`${e}OT`:"OT";function Ie(e,t,a){let i=arguments.length>3&&void 0!==arguments[3]?arguments[3]:{};const s=He(e);if(s)return a(s);if("in"!==e.state&&"post"!==e.state)return"";if(De(t))return function(e,t,a,i){let{long:s,lastUpdated:n}=i;const o=Fe(e.status_detail)||Fe(e.status);if("post"===e.state)return e.decided_on_penalties||/\bpen(s|alt)/i.test(o)?a(s?"status.after_penalties":"status.pens"):/\baet\b|extra time/i.test(o)?a(s?"status.after_extra_time":"status.aet"):a(s?"status.full_time":"status.ft");if(/half\s*-?time|^ht$/i.test(o))return a("status.halftime");if(e.in_penalty_shootout)return a("event.penalties");const r=Fe(e.clock);return!r||"rugby"===t&&"1'"===r?Re(e,t,a)||a("status.live"):n?function(e,t,a,i){let s=arguments.length>4&&void 0!==arguments[4]?arguments[4]:Date.now();const n=e.match(/^(\d+)'$/),o=Math.floor((s-new Date(i).getTime())/1e3);if(!n||!(o>=0&&o<=300))return e;const r=Number(n[1]),l="rugby"===a?40:45,c=[l,2*l][Number(t)-1]??r;return`${Math.max(r,Math.min(c,r+Math.floor(o/60)))}'`}(r,e.period,t,n):r}(e,t,a,i);if("nfl"===t||"nba"===t)return function(e,t){const a=ke(e.status_detail),i=ke(e.status),s=a||i;if("post"===e.state){if(!Se(e))return i||a;const n=ze(e,s);return t("nfl.final")+(n>4?`/${Ce(n)}`:"")}if("in"!==e.state)return"";if(/half/i.test(s))return t("status.halftime");if(/delay|suspend/i.test(`${i} ${a}`))return i||a;const n=ze(e,s);if(!n)return s||t("status.live");const o=n>4?Ce(n):t("nfl.quarter",{n});return/^end/i.test(s)?`${t("status.end")} ${o}`:[o,ke(e.clock)].filter(Boolean).join(" ")}(e,a);if("nhl"===t)return function(e,t){const a=Fe(e.status_detail)||Fe(e.status),i=/\bSO\b|shootout/i.test(a),s=a.match(/(\d?)\s*OT\b/i),n=parseInt(e.period,10)||Number((a.match(/([1-3])(?:st|nd|rd)\b/i)||[])[1])||0,o=i?"SO":s?Ue(Number(s[1])||1):/overtime/i.test(a)||n>3?Ue(Math.max(1,n-3)):"";if("post"===e.state)return t("nfl.final")+(o?`/${o}`:"");if(i)return"SO";if(!n&&!o)return a||t("status.live");const r=o||t("nhl.period",{n});return/^end|intermission/i.test(a)?`${t("status.end")} ${r}`:[r,Fe(e.clock)].filter(Boolean).join(" ")}(e,a);if("mlb"===t)return function(e,t){const a=Fe(e.status_detail)||Fe(e.status);if("post"===e.state){const e=a.match(/final\s*\/\s*(\d+)/i);return t("nfl.final")+(e?`/${e[1]}`:"")}const i=a.match(/^(top|mid|bot|end)\w*\s+(?:of\s+)?(?:the\s+)?(\d+)/i);if(!i)return a||t("status.live");const s=i[1].toLowerCase(),n=`${"top"===s||"mid"===s?"▲":"▼"}${i[2]}`;return"mid"===s||"end"===s?`${t("status.end")} ${n}`:n}(e,a);if("post"===e.state)return a("nfl.final");const n=Fe(e.clock);return(n&&"0:00"!==n?n:Fe(e.status_detail))||a("status.live")}const qe={"group-stage":"phase.group_stage","knockout-round-playoffs":"round.knockout_playoffs","round-of-32":"round.r32","round-of-16":"round.r16",quarterfinals:"round.quarterfinals",semifinals:"round.semifinals",final:"round.final"};function Ge(e,t,a){if("nfl"===t)return((e,t)=>["NFL",Ee(e,t)].filter(Boolean).join(" · "))(e,a);const i=Oe(t)?t.toUpperCase():Fe(e.league_name),s=qe[Fe(e.season_info).toLowerCase()];return[i,s?a(s):""].filter(Boolean).join(" · ")}function We(e,t,a){if("nfl"===e)return function(e,t){const a=Number(e);return t(a>=6&&a<=8?"nfl.touchdown":3===a?"nfl.field_goal":1===a?"nfl.extra_point":"nfl.score")}(t,a);if("rugby"===e){const e=Number(t);return a(e>=5&&e<=7?"event.try":2===e?"event.conversion":"nfl.score")}return a("mlb"===e?"event.run":"nhl"===e||De(e)?"event.goal":"nfl.score")}const Ke=e=>/^[WLDT]+$/i.test(Fe(e))?"":Fe(e),Ye=e=>Fe(e).toUpperCase().replace(/T/g,"D").replace(/[^WDL]/g,"").slice(-5);function Ze(e){const t=String(e||"").toLowerCase();return t.includes("yellow card")?"yellow":t.includes("red card")?"red":t.includes("substitut")?"substitution":/miss|saved|disallow|no goal/.test(t)?t.includes("penalty")?"penalty_missed":"":t.includes("penalty try")?"penalty_try":/^try\b/.test(t)?"try":t.startsWith("conversion")?"conversion":t.startsWith("penalty goal")?"penalty_goal":t.startsWith("drop goal")?"drop_goal":t.includes("own goal")?"own_goal":/penalty.*scored/.test(t)?"penalty":t.includes("goal")?"goal":""}const Qe=[[/header/i,"event.header"],[/volley/i,"event.volley"],[/free.?kick/i,"event.free_kick"],[/own goal/i,"event.own_goal"],[/penalty try/i,"event.penalty_try"],[/penalty.*scored/i,"event.penalty"]];function Je(e,t){const a=String(e||"").match(/^(.*) - (\S+): (.*)$/);if(!a)return String(e||"").replace(/\bN\/A\b/g,t("generic.unknown"));const i=Qe.find((e=>{let[t]=e;return t.test(a[1])})),s="N/A"===a[3]?i?"":t("generic.unknown"):a[3];return["N/A"===a[2]?"":a[2],s,i?`(${t(i[1]).toLowerCase()})`:""].filter(Boolean).join(" ")}const Xe=e=>(String(e||"").match(/^(.*) - \S+: /)||[])[1]||String(e||""),et={goal:"goals",own_goal:"goals",penalty:"goals",yellow:"yellowCards",red:"redCards",try:"tries",penalty_try:"tries",conversion:"conversions",penalty_goal:"penaltyGoals",drop_goal:"dropGoals"};function tt(e,t){const a={goals:[],yellowCards:[],redCards:[],tries:[],conversions:[],penaltyGoals:[],dropGoals:[]};for(const i of e||[]){const e=et[Ze(Xe(i))];e&&a[e].push(Je(i,t))}return a}const at=e=>`event.${{yellow:"yellow_card",red:"red_card"}[e]||e}`;function it(e,t){const a=Ze(e.type_text)||Ze(e.type);return"yellow"===a?"🟨":"red"===a?"🟥":"substitution"===a?"🔄":"penalty_missed"===a?"✕":a||e.scoring_play?Me(t):""}const st=(e,t)=>Array.from({length:t-e+1},((t,a)=>e+a)),nt={serie_a:{match:(e,t)=>"ita.1"===e||t.includes("italian_serie_a"),champions:[1,2,3,4],europa:[5],conference:[6],relegation:"bottom3"},premier_league:{match:(e,t)=>"eng.1"===e||t.includes("english_premier"),champions:[1,2,3,4,5],europa:[6],conference:[7],relegation:"bottom3"},laliga:{match:(e,t)=>"esp.1"===e||t.includes("spanish_la_liga")||t.includes("spanish_laliga"),champions:[1,2,3,4],europa:[5],conference:[6],relegation:"bottom3"},bundesliga:{match:(e,t)=>"ger.1"===e||t.includes("german_bundesliga"),champions:[1,2,3,4],europa:[5],conference:[6],relegation:[17,18]},ligue_1:{match:(e,t)=>"fra.1"===e||t.includes("french_ligue_1"),champions:[1,2,3],europa:[4],conference:[5],relegation:[17,18]},eredivisie:{match:(e,t)=>"ned.1"===e||t.includes("dutch_eredivisie"),champions:[1,2],europa:[3],conference:[4,5],relegation:[17,18]},primeira_liga:{match:(e,t)=>"por.1"===e||t.includes("portuguese_primeira"),champions:[1,2],europa:[3],conference:[4],relegation:[17,18]},ucl_league_phase:{match:(e,t)=>"uefa.champions"===e||t.includes("uefa_champions_league"),champions:st(1,8),europa:st(9,24),conference:[],relegation:"bottom12"},uel_league_phase:{match:(e,t)=>"uefa.europa"===e||t.includes("uefa_europa_league"),champions:st(1,8),europa:st(9,24),conference:[],relegation:"bottom12"},uecl_league_phase:{match:(e,t)=>"uefa.europa.conf"===e||t.includes("uefa_conference"),champions:st(1,8),europa:st(9,24),conference:[],relegation:"bottom12"},world_cup:{match:(e,t)=>"fifa.world"===e||t.includes("fifa_world_cup")||t.includes("world_cup"),champions:[1,2],europa:[3],conference:[],relegation:"bottom1",kind:"cup_group",hero:{icon:"🏆",accent:"world_cup"},labels:{champions:"zone.qualified",europa:"zone.third_place_playoff",conference:null,relegation:"zone.eliminated"}},uefa_euro:{match:(e,t)=>"uefa.euro"===e||t.includes("uefa_euro")||t.includes("european_championship"),champions:[1,2],europa:[3],conference:[],relegation:"bottom1",kind:"cup_group",hero:{icon:"⭐",accent:"uefa_euro"},labels:{champions:"zone.qualified",europa:"zone.third_place_playoff",conference:null,relegation:"zone.eliminated"}},copa_america:{match:(e,t)=>"conmebol.america"===e||t.includes("copa_america")||t.includes("conmebol_america"),champions:[1,2],europa:[],conference:[],relegation:"bottom2",kind:"cup_group",hero:{icon:"🏆",accent:"copa_america"},labels:{champions:"zone.qualified",europa:null,conference:null,relegation:"zone.eliminated"}}};function ot(e){const t=[];for(const a of e||[]){const e={},i=(a.standings||[]).slice().sort(((e,t)=>e.rank-t.rank));for(const t of i){if(!t.division)continue;const a=e[t.division]=e[t.division]||[];a.push({...t,rank:a.length+1,games_behind:t.division_games_behind})}for(const i of Object.keys(e).sort())t.push({name:i,conference:a.name,standings:e[i]})}return t}customElements.define("sports-live-classifica",class extends oe{static get properties(){return{hass:{},_config:{},maxTeamsVisible:{type:Number},hideHeader:{type:Boolean},selectedGroup:{type:String},showPopup:{type:Boolean},activeTeam:{type:Object},_eventSubscriptions:{type:Array},_toastMessage:{type:String},_toastVisible:{type:Boolean},_toastVariant:{type:String}}}setConfig(e){if(!e.entity)throw new Error("Entity required");this._config=e,ue(this,e),this.maxTeamsVisible=e.max_teams_visible?e.max_teams_visible:10,this.hideHeader=e.hide_header||!1,this.compact=!0===e.compact,this.highlightTeam=e.highlight_team||"",this.selectedGroup=e.selected_group||"",this.view="division"===e.view?"division":"conference",this.showEventToasts=!0===e.show_event_toasts,this._toastMessage="",this._toastVisible=!1,this._toastVariant="goal",this._toastTimer=null,this.showPopup=!1,this.activeTeam=null}_t(e,t){return pe(e,de(this.hass,this._config),t)}connectedCallback(){super.connectedCallback(),this._subscribeToEvents()}disconnectedCallback(){super.disconnectedCallback(),ve("sports-live-standings-popup"),this._eventSubscriptions&&Array.isArray(this._eventSubscriptions)&&(this._eventSubscriptions.forEach((e=>{"function"==typeof e&&e()})),this._eventSubscriptions=[])}_subscribeToEvents(){this.hass?.connection&&(this._eventSubscriptions=[],["sports_live_score","sports_live_discipline","sports_live_match_finished"].forEach((e=>{this.hass.connection.subscribeEvents(this._handleSportsLiveEvent.bind(this),e).then((e=>{"function"==typeof e&&this._eventSubscriptions.push(e)})).catch((()=>{}))})))}_eventBelongsToThisCard(e){if(!this.hass||!this._config)return!1;const t=this._config.entity||"",a=e.competition_code;if(!a)return!1;const i=a.replace(/\./g,"_").toLowerCase();return t.toLowerCase().includes(i)}_handleSportsLiveEvent(e){const t=e.event_type,a=e.data;this._eventBelongsToThisCard(a)&&this.showEventToasts&&this._showEventToast(t,a)}_showEventToast(e,t){let a="",i="goal";const s=t.minute&&"N/A"!==t.minute?` (${t.minute}')`:"";if("sports_live_score"===e){const e=We(this._sport(),t.count,(e=>this._t(e))).toUpperCase();a=`<strong>${e}!</strong> ${t.player&&"N/A"!==t.player?`${t.player} · `:""}${t.home_team} ${t.home_score} - ${t.away_score} ${t.away_team}`,i="goal"}else if("sports_live_discipline"===e){const e=String(t.discipline_type||"").toUpperCase();"YELLOW"===e?(a=`🟨 <strong>${this._t("event.yellow_card")}</strong> · ${t.player}${s}`,i="yellow"):"RED"===e&&(a=`🟥 <strong>${this._t("event.red_card")}</strong> · ${t.player}${s}`,i="red")}else"sports_live_match_finished"===e&&(a=`<strong>${this._t(Oe(this._sport())?"nfl.final":"status.full_time")}</strong> ${t.home_team} ${t.home_score} - ${t.away_score} ${t.away_team}`,i="finished");a&&(this._toastMessage=a,this._toastVariant=i,this._toastVisible=!0,this._toastTimer&&clearTimeout(this._toastTimer),this._toastTimer=setTimeout((()=>{this._toastVisible=!1,this.requestUpdate()}),4e3),this.requestUpdate())}showTeamDetails(e){this.activeTeam=e,this.showPopup=!0}updated(e){(e.has("showPopup")||e.has("activeTeam"))&&this._renderTeamPopupToBody()}_renderTeamPopupToBody(){if(!this.showPopup||!this.activeTeam)return void ve("sports-live-standings-popup");const e=this.activeTeam,t=(e,t)=>this._t(e,t),a=this._sport(),i=Oe(a),s=e=>{const t=parseInt(String(e??"").replace("+",""),10);return isNaN(t)?null:t},n="light"===ge(this._config),o=me("sports-live-standings-popup",n,(()=>{this.showPopup=!1})),r=s(e.wins),l=s(e.draws),c=s(e.losses),d=null!==r&&null!==c?r+(l||0)+c:null,p=s(e.goal_difference),h=null===p?"—":p>0?`+${p}`:`${p}`,g=null===p?"var(--p-sub)":p>0?"#10b981":p<0?"#ef4444":"var(--p-sub)",u=e=>null==e||""===e||"N/A"===e?null:e,f=function(e,t){return`<div style="background:var(--p-panel);padding:12px 8px;border-radius:12px;text-align:center;">\n        <div style="font-size:18px;font-weight:900;color:${arguments.length>2&&void 0!==arguments[2]?arguments[2]:"var(--p-text)"};font-variant-numeric:tabular-nums;">${t??"—"}</div>\n        <div style="font-size:9px;font-weight:800;text-transform:uppercase;letter-spacing:0.1em;color:var(--p-sub);margin-top:3px;">${e}</div>\n      </div>`};let m;if("nfl"===a){const a=e=>`<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:18px;">${e.join("")}</div>`;m=a([f(t("col.wins"),r,"#10b981"),f(t("col.losses"),c,"#ef4444"),f(t("col.ties"),l||0)])+a([f(t("col.pct"),u(e.win_pct)),f(t("col.gb"),u(e.games_behind)),f(t("col.streak"),u(e.streak))])+a([f(t("col.pf"),u(e.goals_for)),f(t("col.pa"),u(e.goals_against)),f(t("col.gd"),null===p?null:h,g)])}else if(i){const i=u(e.playoff_seed)?`<div style="font-size:11px;font-weight:700;color:var(--p-sub);margin:0 0 14px;">${t("popup.seed",{n:e.playoff_seed})}</div>`:"";m=`\n        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:18px;">\n          ${f(t("col.wins"),r,"#10b981")}\n          ${f(t("col.losses"),c,"#ef4444")}\n          ${f(t("nhl"===a?"col.otl":"col.pct"),u("nhl"===a?e.ot_losses:e.win_pct))}\n        </div>\n        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:18px;">\n          ${f(t("col.gb"),u(e.games_behind))}\n          ${f(t("col.streak"),u(e.streak))}\n          ${f(t("nhl"===a?"col.points":"col.gd"),"nhl"===a?u(e.points):null===p?null:h,g)}\n        </div>\n        ${i}`}else{const i="rugby"===a;m=`\n        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:18px;">\n          ${f(t("col.played"),d)}\n          ${f(t("col.wins"),r,"#10b981")}\n          ${f(t("col.draws"),l,"#f59e0b")}\n          ${f(t("col.losses"),c,"#ef4444")}\n        </div>\n        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:18px;">\n          ${f(t(i?"col.pf":"col.gf"),u(e.goals_for))}\n          ${f(t(i?"col.pa":"col.ga"),u(e.goals_against))}\n          ${f(t("col.gd"),h,g)}\n          ${i?f(t("popup.bonus_points"),u(e.bonus_points))+f(t("popup.tries_for"),u(e.tries_for))+f(t("popup.tries_against"),u(e.tries_against)):""}\n        </div>`}const v=Ye(e.form),b={W:"#10b981",L:"#ef4444",D:"#f59e0b"},_=v?v.split("").map((e=>`<div style="width:22px;height:22px;border-radius:6px;background:${b[e]||"#475569"};color:white;display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:800;">${t("form."+e)}</div>`)).join(""):"",x=this._espnZones()?.[e.zone];o.innerHTML=`\n      <div style="background:var(--p-bg);padding:24px;border-radius:20px;width:90%;max-width:480px;max-height:85vh;overflow-y:auto;border:1px solid var(--p-border);box-shadow:0 24px 64px rgba(0,0,0,0.6);margin:auto;color:var(--p-text);font-family:-apple-system,BlinkMacSystemFont,'SF Pro Display',sans-serif;">\n        <div style="display:flex;align-items:center;gap:16px;margin-bottom:20px;">\n          <img src="${xe(e.team_logo,!n)}" onerror="${we(e.team_logo,!n)}" style="width:64px;height:64px;object-fit:contain;filter:drop-shadow(0 4px 12px rgba(0,0,0,0.4));" />\n          <div>\n            <div style="font-size:20px;font-weight:900;letter-spacing:-0.02em;">${e.team_name}</div>\n            <div style="font-size:11px;font-weight:700;color:var(--p-sub);margin-top:4px;">${t("col.pos")} #${e.rank} · ${i&&"nhl"!==a?this._cellFor(e,{key:"record"}).value:`${e.points??"—"} ${t("col.points")}`}</div>\n            ${x?`<div style="display:flex;align-items:center;gap:6px;font-size:11px;font-weight:700;color:var(--p-sub);margin-top:4px;"><span style="width:10px;height:10px;border-radius:3px;background:${fe(x.color)};"></span>${fe(x.text)}</div>`:""}\n          </div>\n        </div>\n\n        ${m}\n\n        ${_?`\n        <div style="margin-bottom:18px;padding:14px;background:var(--p-panel);border-radius:12px;">\n          <div style="font-size:10px;font-weight:800;text-transform:uppercase;letter-spacing:0.1em;color:var(--p-sub);margin-bottom:8px;">${t("team.form")} (${t("team.last5")})</div>\n          <div style="display:flex;gap:6px;">${_}</div>\n        </div>`:""}\n\n        <button id="standings-popup-close" style="background:linear-gradient(135deg,#6366f1,#ec4899);color:white;padding:12px 20px;border:none;border-radius:12px;cursor:pointer;margin-top:4px;font-weight:800;width:100%;font-size:14px;">${t("generic.close")}</button>\n      </div>`,o.querySelector("#standings-popup-close").onclick=()=>{this.showPopup=!1}}getCardSize(){return 5}static getConfigElement(){return document.createElement("sports-live-classifica-editor")}static getStubConfig(){return{entity:"",max_teams_visible:10,hide_header:!1,selected_group:"",show_event_toasts:!1}}_espnZones(){if(this._config.zone_config||this._config.zone_preset)return null;const e=this.hass?.states?.[this._config.entity]?.attributes?.zones;return Array.isArray(e)&&e.length?e:null}_zoneEdge(e){const t=this._espnZones()?.[e.zone]?.color;return/^#[0-9a-f]{6}$/i.test(t||"")?`box-shadow: inset 4px 0 0 ${t}`:""}_getZoneConfig(){if(this._config.zone_config)return this._config.zone_config;if(this._config.zone_preset&&nt[this._config.zone_preset])return nt[this._config.zone_preset];return this._inferPresetFromEntity()||{champions:[],europa:[],conference:[],relegation:null}}_getZoneLabels(){const e=this._getZoneConfig().labels||{};return{champions:void 0!==e.champions?e.champions:"zone.champions",europa:void 0!==e.europa?e.europa:"zone.europa",conference:void 0!==e.conference?e.conference:"zone.conference",relegation:void 0!==e.relegation?e.relegation:"zone.relegation"}}_hasZonePositions(e){return!!e&&(Array.isArray(e)?e.length>0:"string"==typeof e&&/^bottom\d+$/.test(e))}_inferPresetFromEntity(){if(this._sport()&&"soccer"!==this._sport())return null;const e=(this._config.entity||"").toLowerCase(),t=this.hass&&this._config.entity?this.hass.states[this._config.entity]:null,a=t&&t.attributes?String(t.attributes.competition_code||"").toLowerCase():"";for(const[,t]of Object.entries(nt))if(t.match&&t.match(a,e))return t;return null}_positionInZone(e,t,a){if(!a)return!1;const i=String(a).match(/^bottom(\d+)$/);if(i){const a=parseInt(i[1],10);return t&&e>t-a}return!!Array.isArray(a)&&a.includes(Number(e))}_translatePhase(e){return e?{"regular-season":this._t("phase.regular_season"),"group stage":this._t("phase.group_stage"),playoffs:this._t("phase.playoffs")}[String(e).toLowerCase()]||e:""}_shouldShowPhase(e){return!!e&&"regular-season"!==String(e).toLowerCase()}_isCupGroupStage(){const e=this._getZoneConfig();return e&&"cup_group"===e.kind}_groupHasNoMatches(e){if(!e||!e.length)return!1;const t=e=>{if(null==e||""===e)return 0;const t=parseInt(String(e).replace("+",""),10);return isNaN(t)?0:t};return e.every((e=>t(e.wins)+t(e.draws)+t(e.losses)===0))}_zoneClass(e,t){if(this._espnZones())return"zone-default";const a=this._getZoneConfig();return this._positionInZone(e,t,a.champions)?1!==e||this._isCupGroupStage()?"zone-cl":"zone-cl rank-first":this._positionInZone(e,t,a.europa)?"zone-el":this._positionInZone(e,t,a.conference)?"zone-conf":this._positionInZone(e,t,a.relegation)?"zone-rel":"zone-default"}_sortStandings(e,t){let a=(e||[]).filter((e=>null!=e.rank));return t.includes("MLS")?(a=a.slice().sort(((e,t)=>t.points!==e.points?t.points-e.points:t.goal_difference!==e.goal_difference?t.goal_difference-e.goal_difference:t.goals_for-e.goals_for)),a.forEach(((e,t)=>{e.rank=t+1}))):a=a.slice().sort(((e,t)=>e.rank-t.rank)),a}_currentGroup(e){return e.find((e=>e.name===this.selectedGroup))||e[0]}render(){if(!this.hass||!this._config)return U``;const e=this._config.entity,t=this.hass.states[e];if(!t)return U`<ha-card class="empty">${this._t("generic.unknown_entity")}: ${e}</ha-card>`;const a=t.attributes.season||"";let i=t.attributes.standings_groups||[],s=!1;if("division"===this.view){const e=ot(i),t=e.filter((e=>e.conference===this.selectedGroup));s=t.length>0,e.length&&(i=s?t:e)}const n=i.some((e=>(e.standings||[]).length>0));if(!n)return U`<ha-card class="empty">
        <div class="empty-icon">${this._sportIcon()}</div>
        <div class="empty-title">${this._t("standings.empty.title")}</div>
        <div class="empty-sub">${t.attributes.stale_season?this._t("standings.stale",{season:t.attributes.stale_season}):this._t("standings.empty.sub")}</div>
      </ha-card>`;const o=(!this.selectedGroup||s)&&i.length>1,r=this._currentGroup(i),l=this._sortStandings(r?r.standings:[],a),c=l.length,d=48*Math.min(this.maxTeamsVisible,c)+50;return U`
      <ha-card>
        ${this.showEventToasts&&this._toastVisible?U`
          <div class="event-toast variant-${this._toastVariant}" .innerHTML=${this._toastMessage}></div>
        `:""}

        ${this.hideHeader?"":this._renderHeader(t,a,r,i,o)}

        ${o?this._renderGroupsGrid(i,a):U`
            <div class="table-wrap" style="max-height: ${d}px;">
              ${this.compact?this._renderCompactTable(l,c):this._renderFullTable(l,c)}
            </div>
          `}

        ${this._renderLegend()}
      </ha-card>
    `}_sport(){const e=this.hass&&this._config.entity?this.hass.states[this._config.entity]:null;return e&&e.attributes?String(e.attributes.sport||""):""}_sportIcon(){return{soccer:"⚽",nfl:"🏈",rugby:"🏉",nba:"🏀",nhl:"🏒",mlb:"⚾",cricket:"🏏",tennis:"🎾",mma:"🥊"}[this._sport()]||"🏆"}_fullColumns(){const e=this._sport();return"nhl"===e?[{key:"wins",label:"col.wins"},{key:"losses",label:"col.losses"},{key:"ot_losses",label:"col.otl"},{key:"streak",label:"col.streak"},{key:"points",label:"col.points",cls:"points-cell"}]:"nba"===e||"mlb"===e||"nfl"===e?[{key:"wins",label:"col.wins"},{key:"losses",label:"col.losses"},..."nfl"===e?[{key:"draws",label:"col.ties"}]:[],{key:"games_behind",label:"col.gb"},{key:"streak",label:"col.streak"},{key:"win_pct",label:"col.pct",cls:"points-cell"}]:[{key:"played",label:"col.played"},{key:"wins",label:"col.wins"},{key:"draws",label:"col.draws"},{key:"losses",label:"col.losses"},{key:"gd",label:"col.gd"},..."rugby"===e?[{key:"bonus_points",label:"col.bonus"}]:[],{key:"points",label:"col.points",cls:"points-cell"}]}_compactColumns(){const e=this._sport();return"nhl"===e?[{key:"record",label:"col.wins"},{key:"points",label:"col.points",cls:"points-cell"}]:"nba"===e||"mlb"===e||"nfl"===e?[{key:"record",label:"col.wins"},{key:"win_pct",label:"col.pct",cls:"points-cell"}]:this._fullColumns()}_colTitle(e){let t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];return"record"!==e.key?this._t(e.label):["col.wins","col.losses",..."nfl"===this._sport()&&t.some((e=>Number(e.draws)>0))?["col.ties"]:[],..."nhl"===this._sport()?["col.otl"]:[]].map((e=>this._t(e))).join("-")}_cellFor(e,t){const a=e=>{if(null==e||""===e)return null;const t=parseInt(String(e).replace("+",""),10);return isNaN(t)?null:t};if("played"===t.key){const i=a(e.wins),s=a(e.draws),n=a(e.losses);return{value:(null!==i&&null!==n?i+(s||0)+n:null)??(e.games_played&&"N/A"!==e.games_played?e.games_played:"-"),cls:t.cls||""}}if("gd"===t.key){const t=a(e.goal_difference);return{value:null===t?"-":t>0?`+${t}`:`${t}`,cls:null===t?"":t>0?"gd-pos":t<0?"gd-neg":""}}if("record"===t.key){const i=e.wins,s=e.losses,n="nfl"===this._sport()&&a(e.draws)?`-${e.draws}`:"nhl"===this._sport()&&null!==a(e.ot_losses)?`-${e.ot_losses}`:"";return{value:null!=i&&"N/A"!==i&&null!=s&&"N/A"!==s?`${i}-${s}${n}`:"-",cls:t.cls||""}}const i=e[t.key];return{value:null==i||""===i||"N/A"===i?"-":i,cls:t.cls||""}}_renderTeamCell(e){const t="dark"===ge(this._config);return U`
      <td class="team-cell">
        <div class="team-box">
          <img src="${xe(e.team_logo,t)}" onerror="${we(e.team_logo,t)}" alt="${e.team_name}" />
          <span class="tname">${e.team_name}</span>
        </div>
      </td>
    `}_renderFullTable(e,t){const a=this._fullColumns();return U`
      <table class="standings-table">
        <thead>
          <tr>
            <th>${this._t("col.pos")}</th>
            <th class="team-col">${this._t("col.team")}</th>
            ${a.map((t=>U`<th>${this._colTitle(t,e)}</th>`))}
          </tr>
        </thead>
        <tbody>
          ${e.map((e=>{const i=this.highlightTeam&&e.team_name&&e.team_name.toLowerCase().includes(this.highlightTeam.toLowerCase());return U`
              <tr class="${this._zoneClass(e.rank,t)} clickable-row ${i?"highlighted":""}"
                  @click="${()=>this.showTeamDetails(e)}">
                <td style="${this._zoneEdge(e)}"><div class="rank-cell"><div class="rank-num">${e.rank}</div></div></td>
                ${this._renderTeamCell(e)}
                ${a.map((t=>{const a=this._cellFor(e,t);return U`<td class="${a.cls}">${a.value}</td>`}))}
              </tr>
            `}))}
        </tbody>
      </table>
    `}_renderCompactTable(e,t){const a=this._compactColumns();return U`
      <table class="standings-table compact">
        <thead>
          <tr>
            <th>${this._t("col.pos")}</th>
            <th class="team-col">${this._t("col.team")}</th>
            ${a.map((t=>U`<th>${this._colTitle(t,e)}</th>`))}
          </tr>
        </thead>
        <tbody>
          ${e.map((e=>U`
              <tr class="${this._zoneClass(e.rank,t)} clickable-row"
                  @click="${()=>this.showTeamDetails(e)}">
                <td style="${this._zoneEdge(e)}"><div class="rank-cell"><div class="rank-num">${e.rank}</div></div></td>
                ${this._renderTeamCell(e)}
                ${a.map((t=>{const a=this._cellFor(e,t);return U`<td class="${a.cls}">${a.value}</td>`}))}
              </tr>
          `))}
        </tbody>
      </table>
    `}_renderHeader(e,t,a,i,s){const n=this._getZoneConfig(),o=this._isCupGroupStage(),r=n&&n.hero?n.hero:null,l=this._sport(),c=i[0].conference?"standings.by_division":"mlb"===l?"standings.by_league":Oe(l)||i.every((e=>/conference/i.test(e.name||"")))?"standings.by_conference":"rugby"===l?"":"phase.group_stage",d=s?c&&this._t(c):this._shouldShowPhase(a&&a.name)?this._translatePhase(a.name).replace(`${t} `,""):"",p=[];t&&"n/a"!==t.toLowerCase()&&p.push(t),d&&p.push(d);let h=0;if(s)for(const e of i)h+=(e.standings||[]).filter((e=>null!=e.rank)).length;const g=this._sport()?this._sportIcon():"⚽";return U`
      <div class="top-bar ${o?"top-bar-cup":""} ${r?`accent-${r.accent}`:""}" data-icon="${g}">
        ${r&&r.icon?U`<div class="hero-icon">${r.icon}</div>`:""}
        <h2>${e.state}</h2>
        <div class="sub">${p.join(" · ")}</div>
        ${s&&o?U`
          <div class="hero-badges">
            <span class="badge">${i.length} ${this._t("hero.groups")}</span>
            <span class="badge">${h} ${this._t("hero.teams")}</span>
          </div>
        `:""}
      </div>
    `}_renderLegend(){const e=this._espnZones();if(e)return U`
        <div class="legend">
          ${e.map((e=>U`
            <div class="legend-item">
              <span class="legend-dot" style="background: ${e.color}"></span>${e.text}
            </div>
          `))}
        </div>
      `;const t=this._getZoneConfig(),a=this._getZoneLabels(),i=[{key:"champions",dot:"cl",positions:t.champions,label:a.champions},{key:"europa",dot:"el",positions:t.europa,label:a.europa},{key:"conference",dot:"conf",positions:t.conference,label:a.conference},{key:"relegation",dot:"rel",positions:t.relegation,label:a.relegation}].filter((e=>e.label&&this._hasZonePositions(e.positions)));return i.length?U`
      <div class="legend">
        ${i.map((e=>U`
          <div class="legend-item">
            <span class="legend-dot ${e.dot}"></span>${this._t(e.label)}
          </div>
        `))}
      </div>
    `:""}_renderGroupsGrid(e,t){const a=this._isCupGroupStage();return U`
      <div class="groups-grid ${a?"groups-grid-cup":""}">
        ${e.map((e=>{const a=this._sortStandings(e.standings||[],t),i=this._groupHasNoMatches(a);return U`
            <div class="group-cell ${i?"group-cell-pending":""}">
              <div class="group-title">
                <span>${e.name}</span>
                ${i?U`<span class="group-pending-badge">${this._t("hero.not_started")}</span>`:""}
              </div>
              ${this._renderCompactTable(a,a.length)}
            </div>
          `}))}
      </div>
    `}static get styles(){return[he,n`
      ha-card {
        position: relative;
        overflow: hidden;
        border-radius: 20px;
        padding: 0;
        background: var(--cl-bg);
        color: var(--cl-text);
        box-shadow: 0 4px 24px var(--cl-shadow);
      }
      ha-card.empty {
        padding: 36px 24px;
        text-align: center;
        color: var(--cl-text-2);
      }
      .empty-icon { font-size: 40px; line-height: 1; margin-bottom: 10px; opacity: 0.85; }
      .empty-title { font-size: 15px; font-weight: 800; color: var(--cl-text); margin-bottom: 4px; }
      .empty-sub { font-size: 12px; color: var(--cl-text-2); }

      .top-bar {
        position: relative;
        padding: 20px 18px;
        background:
          linear-gradient(135deg, rgba(99,102,241,0.15), rgba(236,72,153,0.10) 60%, transparent);
        border-bottom: 1px solid var(--cl-divider);
        overflow: hidden;
      }
      .top-bar::before {
        content: attr(data-icon);
        position: absolute;
        right: -10px; top: -10px;
        font-size: 90px;
        opacity: 0.06;
        transform: rotate(15deg);
      }
      .top-bar-cup {
        padding: 28px 22px 22px;
        background:
          radial-gradient(circle at 20% 20%, rgba(99,102,241,0.30), transparent 55%),
          radial-gradient(circle at 80% 60%, rgba(236,72,153,0.20), transparent 50%),
          linear-gradient(135deg, rgba(255,255,255,0.04), rgba(255,255,255,0));
      }
      .top-bar-cup::before { display: none; }
      .top-bar-cup .hero-icon {
        position: absolute;
        right: 14px; top: 14px;
        font-size: 56px;
        line-height: 1;
        opacity: 0.95;
        filter: drop-shadow(0 4px 12px rgba(0,0,0,0.45));
      }
      .top-bar-cup h2 {
        font-size: 24px;
        letter-spacing: -0.04em;
      }
      .top-bar-cup .sub {
        font-size: 13px;
        margin-top: 6px;
        letter-spacing: 0.02em;
      }
      .top-bar.accent-world_cup {
        background:
          radial-gradient(circle at 20% 20%, rgba(251,191,36,0.22), transparent 55%),
          radial-gradient(circle at 80% 60%, rgba(99,102,241,0.18), transparent 55%),
          linear-gradient(135deg, rgba(255,255,255,0.04), rgba(255,255,255,0));
      }
      .top-bar.accent-uefa_euro {
        background:
          radial-gradient(circle at 20% 20%, rgba(59,130,246,0.30), transparent 55%),
          radial-gradient(circle at 80% 60%, rgba(251,191,36,0.18), transparent 55%),
          linear-gradient(135deg, rgba(255,255,255,0.04), rgba(255,255,255,0));
      }
      .top-bar.accent-copa_america {
        background:
          radial-gradient(circle at 20% 20%, rgba(16,185,129,0.25), transparent 55%),
          radial-gradient(circle at 80% 60%, rgba(245,158,11,0.20), transparent 55%),
          linear-gradient(135deg, rgba(255,255,255,0.04), rgba(255,255,255,0));
      }
      .hero-badges {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-top: 12px;
      }
      .hero-badges .badge {
        font-size: 10px;
        font-weight: 800;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        padding: 4px 10px;
        border-radius: 999px;
        background: rgba(255,255,255,0.10);
        border: 1px solid rgba(255,255,255,0.12);
        color: var(--cl-text);
        backdrop-filter: blur(8px);
      }
      .top-bar h2 {
        margin: 0;
        font-size: 20px;
        font-weight: 900;
        letter-spacing: -0.03em;
        background: linear-gradient(135deg, var(--cl-text), var(--cl-accent));
        -webkit-background-clip: text;
        background-clip: text;
        -webkit-text-fill-color: transparent;
      }
      .top-bar .sub {
        color: var(--cl-text-2);
        font-size: 12px;
        margin-top: 4px;
        font-weight: 500;
      }

      .table-wrap {
        overflow-y: auto;
      }
      .standings-table {
        width: 100%;
        border-collapse: separate;
        border-spacing: 0;
        font-size: 13px;
      }
      .standings-table thead th {
        position: sticky;
        top: 0;
        background: var(--cl-card-2);
        backdrop-filter: blur(8px);
        padding: 10px 4px;
        text-align: center;
        font-size: 10px;
        font-weight: 800;
        color: var(--cl-text-2);
        text-transform: uppercase;
        letter-spacing: 0.1em;
        border-bottom: 1px solid var(--cl-divider);
        z-index: 1;
      }
      .standings-table thead th:first-child { padding-left: 14px; text-align: left; }
      .standings-table thead th:last-child { padding-right: 14px; }
      .standings-table thead th.team-col { text-align: left; }

      .standings-table tbody tr {
        transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
      }
      .standings-table tbody tr:hover {
        background: var(--cl-card-2);
      }
      .standings-table tbody tr.clickable-row {
        cursor: pointer;
      }
      .standings-table tbody tr.clickable-row:hover {
        background: var(--cl-card-2);
        transform: none;
      }
      .standings-table tbody td {
        padding: 10px 4px;
        text-align: center;
        border-bottom: 1px solid var(--cl-divider);
        font-variant-numeric: tabular-nums;
        font-weight: 600;
        color: var(--cl-text);
      }
      .standings-table tbody tr:last-child td { border-bottom: none; }
      .standings-table tbody td:first-child { padding-left: 14px; text-align: left; }
      .standings-table tbody td:last-child { padding-right: 14px; }

      .rank-cell {
        display: flex; align-items: center; gap: 6px;
        font-weight: 800;
      }
      .rank-num {
        width: 24px; height: 24px;
        border-radius: 7px;
        display: flex; align-items: center; justify-content: center;
        font-size: 11px;
        font-weight: 900;
      }
      .standings-table tbody tr.highlighted {
        background: rgba(99,102,241,0.08) !important;
        border-left: 3px solid var(--cl-accent);
      }
      .standings-table tbody tr.highlighted .tname { font-weight: 900; color: var(--cl-accent); }
      .zone-cl .rank-num {
        background: linear-gradient(135deg, var(--cl-cl), #4f46e5);
        color: white;
        box-shadow: 0 2px 12px rgba(99,102,241,0.4);
      }
      .zone-cl.rank-first .rank-num {
        background: linear-gradient(135deg, var(--cl-gold), #d97706);
        color: #1f1410;
        box-shadow: 0 2px 16px var(--cl-gold-glow);
        animation: gold-shimmer 3s ease-in-out infinite;
      }
      @keyframes gold-shimmer {
        0%, 100% { box-shadow: 0 2px 16px var(--cl-gold-glow); }
        50% { box-shadow: 0 2px 24px var(--cl-gold-glow), 0 0 32px var(--cl-gold-glow); }
      }
      .zone-el .rank-num {
        background: linear-gradient(135deg, var(--cl-el), #ea580c);
        color: white;
        box-shadow: 0 2px 12px rgba(249,115,22,0.4);
      }
      .zone-rel .rank-num {
        background: linear-gradient(135deg, var(--cl-rel), #b91c1c);
        color: white;
        box-shadow: 0 2px 12px rgba(239,68,68,0.4);
      }
      .zone-conf .rank-num {
        background: linear-gradient(135deg, var(--cl-conf), #7e22ce);
        color: white;
        box-shadow: 0 2px 12px rgba(168,85,247,0.4);
      }
      .zone-default .rank-num {
        background: var(--cl-card-2);
        color: var(--cl-text-2);
      }

      .team-cell { text-align: left !important; }
      .team-box { display: flex; align-items: center; gap: 10px; }
      .team-cell img {
        width: 24px; height: 24px;
        object-fit: contain;
        flex-shrink: 0;
      }
      .team-cell .tname {
        font-weight: 700;
        font-size: 13px;
        letter-spacing: -0.01em;
        /* long names take two lines on a narrow screen, never cut */
        line-height: 1.2;
      }
      /* A phone: less air between the numbers leaves room for the names */
      .table-wrap, .group-cell { container-type: inline-size; }
      @container (max-width: 420px) {
        .standings-table thead th { letter-spacing: 0; padding-left: 2px; padding-right: 2px; }
        .standings-table tbody td { padding-left: 2px; padding-right: 2px; }
        .standings-table thead th:first-child, .standings-table tbody td:first-child { padding-left: 10px; }
        .standings-table thead th:last-child, .standings-table tbody td:last-child { padding-right: 10px; }
        .team-box { gap: 6px; }
        .team-cell img { width: 20px; height: 20px; }
        .team-cell .tname { font-size: 12px; }
      }
      .points-cell {
        font-weight: 900 !important;
        font-size: 14px !important;
      }
      .gd-pos { color: var(--cl-green); font-weight: 800 !important; }
      .gd-neg { color: var(--cl-live); font-weight: 800 !important; }

      .groups-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
        gap: 12px;
        padding: 12px;
      }
      .group-cell {
        background: var(--cl-card-2);
        border: 1px solid var(--cl-divider);
        border-radius: 14px;
        overflow: hidden;
        display: flex;
        flex-direction: column;
      }
      .group-title {
        padding: 10px 14px;
        font-size: 11px;
        font-weight: 900;
        letter-spacing: 0.12em;
        text-transform: uppercase;
        color: var(--cl-text);
        background: linear-gradient(135deg, rgba(99,102,241,0.12), rgba(236,72,153,0.06));
        border-bottom: 1px solid var(--cl-divider);
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }
      .group-pending-badge {
        font-size: 9px;
        font-weight: 800;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        padding: 2px 7px;
        border-radius: 999px;
        background: rgba(255,255,255,0.08);
        color: var(--cl-text-2);
        border: 1px solid var(--cl-divider);
      }
      .groups-grid-cup .group-cell {
        border-left: 3px solid var(--cl-accent);
      }
      .groups-grid-cup .group-cell-pending {
        border-left-color: var(--cl-divider);
        opacity: 0.92;
      }
      .standings-table.compact {
        font-size: 12px;
      }
      .standings-table.compact thead th {
        padding: 8px 4px;
        font-size: 9px;
        letter-spacing: 0.08em;
      }
      .standings-table.compact tbody td {
        padding: 7px 4px;
        font-size: 12px;
      }
      /* room for the coloured edge of a zone */
      .standings-table.compact thead th:first-child,
      .standings-table.compact tbody td:first-child { padding-left: 10px; }
      .standings-table.compact .rank-num {
        width: 20px; height: 20px;
        font-size: 10px;
        border-radius: 6px;
      }
      .standings-table.compact .team-box { gap: 7px; }
      .standings-table.compact .team-cell img {
        width: 18px; height: 18px;
      }
      .standings-table.compact .team-cell .tname {
        font-size: 12px;
        font-weight: 700;
      }
      .standings-table.compact .points-cell {
        font-size: 13px !important;
      }

      .legend {
        display: flex; flex-wrap: wrap;
        gap: 12px;
        padding: 12px 16px;
        border-top: 1px solid var(--cl-divider);
        background: var(--cl-card-2);
      }
      .legend-item {
        display: flex; align-items: center; gap: 6px;
        font-size: 10px;
        color: var(--cl-text-2);
        font-weight: 700;
        letter-spacing: 0.04em;
      }
      .legend-dot {
        width: 10px; height: 10px; border-radius: 3px;
      }
      .legend-dot.cl { background: linear-gradient(135deg, var(--cl-cl), #4f46e5); }
      .legend-dot.el { background: linear-gradient(135deg, var(--cl-el), #ea580c); }
      .legend-dot.rel { background: linear-gradient(135deg, var(--cl-rel), #b91c1c); }
      .legend-dot.conf { background: linear-gradient(135deg, var(--cl-conf), #7e22ce); }

      /* Toast */
      .event-toast {
        position: absolute;
        top: 12px;
        left: 50%;
        transform: translateX(-50%);
        background: var(--cl-toast-bg);
        color: #ffffff;
        padding: 10px 18px;
        border-radius: 14px;
        font-size: 13px;
        font-weight: 800;
        z-index: 100;
        animation: toast-bounce 4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        pointer-events: none;
        max-width: 90%;
        text-align: center;
        letter-spacing: -0.01em;
        text-shadow: 0 1px 2px rgba(0,0,0,0.8);
      }
      .event-toast.variant-goal {
        box-shadow: 0 0 0 2px var(--cl-gold), 0 0 0 4px rgba(251,191,36,0.3),
                    0 12px 40px rgba(0,0,0,0.7), 0 0 60px rgba(251,191,36,0.4);
      }
      .event-toast.variant-goal strong { color: var(--cl-gold-text); }
      .event-toast.variant-yellow {
        box-shadow: 0 0 0 2px #f59e0b, 0 0 0 4px rgba(245,158,11,0.3), 0 12px 40px rgba(0,0,0,0.7);
      }
      .event-toast.variant-yellow strong { color: #fbbf24; }
      .event-toast.variant-red {
        box-shadow: 0 0 0 2px var(--cl-live), 0 0 0 4px rgba(239,68,68,0.3), 0 12px 40px rgba(0,0,0,0.7);
      }
      .event-toast.variant-red strong { color: #fca5a5; }
      .event-toast.variant-finished {
        box-shadow: 0 0 0 2px var(--cl-green), 0 0 0 4px rgba(16,185,129,0.3), 0 12px 40px rgba(0,0,0,0.7);
      }
      .event-toast.variant-finished strong { color: #6ee7b7; }
      @keyframes toast-bounce {
        0%   { opacity: 0; transform: translate(-50%, -20px) scale(0.7); }
        8%   { opacity: 1; transform: translate(-50%, 0) scale(1.08); }
        14%  { transform: translate(-50%, 0) scale(1); }
        90%  { opacity: 1; transform: translate(-50%, 0) scale(1); }
        100% { opacity: 0; transform: translate(-50%, -10px) scale(0.95); }
      }
    `]}}),window.customCards=window.customCards||[],window.customCards.push({type:"sports-live-classifica",name:"Sports Live Standings",description:"League standings table for any sport: soccer, rugby, NFL."}),customElements.define("sports-live-classifica-editor",class extends oe{static get properties(){return{_config:{type:Object},hass:{type:Object},entities:{type:Array},groups:{type:Array},hasDivisions:{type:Boolean}}}constructor(){super(),this.entities=[],this.groups=[],this.hasDivisions=!1}static get styles(){return n`
      .card-config {
        display: flex;
        flex-direction: column;
        gap: 16px;
      }
      .option {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
      }
      label {
        font-size: 14px;
        color: var(--primary-text-color);
      }
      .field-label {
        display: block;
        font-size: 12px;
        color: var(--secondary-text-color);
        margin-bottom: 4px;
        font-weight: 600;
      }
      input[type="text"],
      select, input[type="number"] {
        width: 100%;
        padding: 10px 12px;
        font-size: 14px;
        border-radius: 8px;
        border: 1px solid var(--divider-color, rgba(0,0,0,0.12));
        background: var(--card-background-color, #fff);
        color: var(--primary-text-color, #000);
        box-sizing: border-box;
      }
      select:focus, input:focus {
        outline: 2px solid var(--primary-color, #03a9f4);
        outline-offset: -1px;
      }
      h3 {
        margin: 8px 0 0;
        font-size: 13px;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        color: var(--secondary-text-color);
      }
    `}setConfig(e){if(!e)throw new Error("Invalid configuration");this._config={...e}}get config(){return this._config}updated(e){e.has("hass")&&this._fetchEntities(),(e.has("_config")||e.has("hass"))&&this._config&&this._config.entity&&this._fetchGroups()}_fireConfigChanged(e){this._config=e,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0})),this.requestUpdate()}_entityChanged(e){if(!this._config)return;const t=e.detail.value;t!==this._config.entity&&this._fireConfigChanged({...this._config,entity:t})}_groupChanged(e){if(!this._config)return;const t=e.target.value;t!==this._config.selected_group&&this._fireConfigChanged({...this._config,selected_group:t})}_switchChanged(e){if(!this._config)return;const t=e.target;if(!t.dataset||!t.dataset.configValue)return;const a=t.dataset.configValue,i=t.checked;this._config[a]!==i&&this._fireConfigChanged({...this._config,[a]:i})}_selectChanged(e){if(!this._config)return;const t=e.target;if(!t.dataset||!t.dataset.configValue)return;const a=t.dataset.configValue,i=t.value;this._config[a]!==i&&this._fireConfigChanged({...this._config,[a]:i})}_textChanged(e){if(!this._config)return;const t=e.target;if(!t.dataset||!t.dataset.configValue)return;const a=t.dataset.configValue,i=t.value;this._config[a]!==i&&this._fireConfigChanged({...this._config,[a]:i})}_numberChanged(e){if(!this._config)return;const t=e.target;if(!t.dataset||!t.dataset.configValue)return;const a=t.dataset.configValue,i=parseInt(t.value,10);isNaN(i)||this._config[a]!==i&&this._fireConfigChanged({...this._config,[a]:i})}_fetchEntities(){this.hass&&(this.entities=Object.keys(this.hass.states).filter((e=>{if(!e.startsWith("sensor."))return!1;const t=this.hass.states[e]?.attributes;return void 0!==t?.sport&&Array.isArray(t?.standings_groups)})).sort())}_fetchGroups(){const e=this._config&&this._config.entity;if(!this.hass||!e)return void(this.groups=[]);const t=this.hass.states[e];if(t&&t.attributes&&t.attributes.standings_groups){this.groups=t.attributes.standings_groups.map((e=>e.name));const e=ot(t.attributes.standings_groups);this.hasDivisions=e.length>0,"division"===this._config.view&&this.groups.push(...e.map((e=>e.name)))}else this.groups=[],this.hasDivisions=!1}_viewChanged(e){this._config&&this._fireConfigChanged({...this._config,view:e.target.value,selected_group:""})}render(){if(!this._config||!this.hass)return U``;const e=this._config.entity||"";return e&&this.entities.includes(e),U`
      <div class="card-config">
        <h3>Sensor</h3>
        <div>
          <label class="field-label">Entity</label>
          <ha-entity-picker
            .hass=${this.hass}
            .value=${e}
            .includeEntities=${this.entities}
            @value-changed=${this._entityChanged}
            allow-custom-entity
          ></ha-entity-picker>
        </div>

        <h3>Settings</h3>
        ${this.hasDivisions?U`
          <div>
            <label class="field-label">Tables</label>
            <select @change=${this._viewChanged}>
              <option value="conference" ?selected=${"division"!==this._config.view}>By conference</option>
              <option value="division" ?selected=${"division"===this._config.view}>By division</option>
            </select>
          </div>`:""}
        <div>
          <label class="field-label">Group</label>
          <select @change=${this._groupChanged}>
            <option value="" ?selected=${!this._config.selected_group}>— All —</option>
            ${this.groups.map((e=>U`
              <option value="${e}" ?selected=${e===this._config.selected_group}>${e}</option>
            `))}
          </select>
        </div>

        <div class="option">
          <label>Hide Header</label>
          <ha-switch
            .checked=${!0===this._config.hide_header}
            data-config-value="hide_header"
            @change=${this._switchChanged}
          ></ha-switch>
        </div>

        <div class="option">
          <label>Compact Table (fewer columns)</label>
          <ha-switch
            .checked=${!0===this._config.compact}
            data-config-value="compact"
            @change=${this._switchChanged}
          ></ha-switch>
        </div>

        <div class="option">
          <label>Show Event Toasts (in-card)</label>
          <ha-switch
            .checked=${!0===this._config.show_event_toasts}
            data-config-value="show_event_toasts"
            @change=${this._switchChanged}
          ></ha-switch>
        </div>

        <div>
          <label class="field-label">Highlight Team (partial name match)</label>
          <input
            type="text"
            placeholder="e.g. Arsenal"
            .value=${this._config.highlight_team||""}
            data-config-value="highlight_team"
            @change=${this._textChanged}
          />
        </div>

        <div>
          <label class="field-label">Max Teams Visible</label>
          <input
            type="number"
            min="1"
            max="50"
            .value=${this._config.max_teams_visible||10}
            data-config-value="max_teams_visible"
            @change=${this._numberChanged}
          />
        </div>
        <div>
          <label class="field-label">Skin</label>
          <select data-config-value="skin" @change=${this._selectChanged}>
            <option value="dark" ?selected=${"dark"===(this._config.skin||"dark")}>Dark</option>
            <option value="light" ?selected=${"light"===this._config.skin}>Light</option>
          </select>
        </div>
        <div>
          <label class="field-label">Language</label>
          <select data-config-value="language" @change=${this._selectChanged}>
            <option value="" ?selected=${!this._config.language}>Auto (HA locale)</option>
            <option value="en" ?selected=${"en"===this._config.language}>English</option>
            <option value="it" ?selected=${"it"===this._config.language}>Italiano</option>
            <option value="fr" ?selected=${"fr"===this._config.language}>Français</option>
            <option value="es" ?selected=${"es"===this._config.language}>Español</option>
            <option value="nl" ?selected=${"nl"===this._config.language}>Nederlands</option>
          </select>
        </div>
      </div>
    `}}),customElements.define("sports-live-matches",class extends oe{static get properties(){return{hass:{},_config:{},showPopup:{type:Boolean},activeMatch:{type:Object},_eventSubscriptions:{type:Array},_recentEventMatches:{type:Object},_toastMessage:{type:String},_toastVisible:{type:Boolean},_toastVariant:{type:String}}}constructor(){super(),this._recentEventMatches=new Map,this._eventSubscriptions=[],this._toastMessage="",this._toastVisible=!1,this._toastVariant="goal",this._toastTimer=null,this._pendingFocusKey=null,this._appliedFocusKey=void 0,this._lastScrollActivity=0,this._focusIdleTimer=null}setConfig(e){if(!e.entity)throw new Error("Entity required");this._config=e,ue(this,e),this.maxEventsVisible=e.max_events_visible?e.max_events_visible:5,this.maxEventsTotal=e.max_events_total?e.max_events_total:50,this.showFinishedMatches=void 0===e.show_finished_matches||e.show_finished_matches,this.hideHeader=void 0!==e.hide_header&&e.hide_header,this.hidePastDays=void 0!==e.hide_past_days?e.hide_past_days:0,this.reverseOrder=!0===e.reverse_order,this.showEventToasts=!0===e.show_event_toasts,this.showVenue=!0===e.show_venue,this.showOdds=!0===e.show_odds,this.activeMatch=null,this.showPopup=!1}_t(e,t){return pe(e,de(this.hass,this._config),t)}_nfl(){return $e(this.hass?.states?.[this._config?.entity])}_sport(){return je(this.hass?.states?.[this._config?.entity])}connectedCallback(){super.connectedCallback(),this._subscribeToEvents(),this._clockTick=setInterval((()=>{if("undefined"!=typeof document&&"hidden"===document.visibilityState)return;const e=this.hass?.states?.[this._config?.entity];(e?.attributes?.matches||[]).some((e=>"in"===e.state&&e.clock&&"N/A"!==e.clock))&&this.requestUpdate()}),1e3)}disconnectedCallback(){super.disconnectedCallback(),this._clockTick&&(clearInterval(this._clockTick),this._clockTick=null),this._focusIdleTimer&&(clearTimeout(this._focusIdleTimer),this._focusIdleTimer=null),ve("sports-live-matches-popup"),this._eventSubscriptions&&Array.isArray(this._eventSubscriptions)&&(this._eventSubscriptions.forEach((e=>{"function"==typeof e&&e()})),this._eventSubscriptions=[])}_subscribeToEvents(){if(!this.hass?.connection)return;this._eventSubscriptions=[];let e=!1;const t=t=>{this.hass.connection.subscribeEvents(this._handleSportsLiveEvent.bind(this),t).then((e=>{"function"==typeof e&&this._eventSubscriptions.push(e)})).catch((()=>{e||(e=!0,this._setupStateChangedFallback())}))};t("sports_live_score"),t("sports_live_discipline")}_setupStateChangedFallback(){this.hass?.connection&&this.hass.connection.subscribeEvents((e=>{if(e.data.entity_id!==this._config?.entity)return;const t=e.data.new_state?.attributes?.matches||[],a=e.data.old_state?.attributes?.matches||[];t.forEach((e=>{if("in"!==e.state)return;const t=a.find((t=>t.home_team===e.home_team&&t.away_team===e.away_team));if(!t)return;const i={home_team:e.home_team,away_team:e.away_team,home_score:e.home_score,away_score:e.away_score,player:"N/A",score_event_label:null};String(e.home_score)!==String(t.home_score)&&this._handleSportsLiveEvent({event_type:"sports_live_score",data:{...i,team:e.home_team,count:e.home_score-t.home_score}}),String(e.away_score)!==String(t.away_score)&&this._handleSportsLiveEvent({event_type:"sports_live_score",data:{...i,team:e.away_team,count:e.away_score-t.away_score}})}))}),"state_changed").then((e=>{"function"==typeof e&&this._eventSubscriptions.push(e)})).catch((()=>{}))}_eventBelongsToThisCard(e){if(!this.hass||!this._config)return!1;const t=this.hass.states[this._config.entity];return!!t&&(t.attributes.matches||[]).some((t=>t.home_team===e.home_team&&t.away_team===e.away_team))}_handleSportsLiveEvent(e){const t=e.event_type,a=e.data;if(!this._eventBelongsToThisCard(a))return;const i=`${a.home_team}_${a.away_team}`;this._recentEventMatches.set(i,"sports_live_score"===t?"goal":"card"),this.requestUpdate(),setTimeout((()=>{this._recentEventMatches.delete(i),this.requestUpdate()}),5e3),this.showEventToasts&&this._showEventToast(t,a)}_showEventToast(e,t){let a="",i="goal";if("sports_live_score"===e){const e=We(this._sport(),t.count,(e=>this._t(e))).toUpperCase();a=`<strong>${e}!</strong> ${t.player&&"N/A"!==t.player?`${t.player} · `:""}${t.home_team} ${t.home_score} - ${t.away_score} ${t.away_team}`,i="goal"}else if("sports_live_discipline"===e){const e=String(t.discipline_type||"").toUpperCase(),s=t.minute&&"N/A"!==t.minute?` (${t.minute}')`:"";"YELLOW"===e?(a=`🟨 <strong>${this._t("event.yellow_card")}</strong> · ${t.player}${s}`,i="yellow"):"RED"===e&&(a=`🟥 <strong>${this._t("event.red_card")}</strong> · ${t.player}${s}`,i="red")}a&&(this._toastMessage=a,this._toastVariant=i,this._toastVisible=!0,this._toastTimer&&clearTimeout(this._toastTimer),this._toastTimer=setTimeout((()=>{this._toastVisible=!1,this.requestUpdate()}),4e3),this.requestUpdate())}getCardSize(){return 4}static getConfigElement(){return document.createElement("sports-live-matches-editor")}static getStubConfig(){return{entity:"",max_events_visible:5,max_events_total:50,hide_past_days:0,show_finished_matches:!0,hide_header:!1,show_event_toasts:!1,show_venue:!1,show_odds:!1}}_parseMatchDate(e){if(!e)return null;const[t,a]=e.split(" "),[i,s,n]=t.split("/").map(Number),[o,r]=a?a.split(":").map(Number):[0,0];return new Date(n,s-1,i,o,r)}_gameTime(e){let t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};const a=this.hass?.states?.[this._config?.entity]?.last_updated;return Ie(e,this._sport(),((e,t)=>this._t(e,t)),{lastUpdated:a,...t})}_matchTimeLabel(e){const t=this._gameTime(e);if(t)return t;if(Te(e))return this._t("bracket.tbd");if(e.date){const t=e.date.split(" ");return t[1]||t[0]}return"—"}_matchScore(e,t){return Be(e,this._sport())?e["home"===t?"home_score":"away_score"]??"-":"-"}_penaltyScore(e,t){return e.decided_on_penalties?"home"===t?e.penalty_home_score:e.penalty_away_score:null}_isWinner(e,t){if("pre"===e.state)return null;const a=parseInt(e.home_score),i=parseInt(e.away_score);if(!isNaN(a)&&!isNaN(i)&&a!==i)return"home"===t?a>i:i>a;if(e.decided_on_penalties&&null!=e.penalty_home_score&&null!=e.penalty_away_score){const a=e.penalty_home_score,i=e.penalty_away_score;if(a!==i)return"home"===t?a>i:i>a}return null}_dayKey(e){if(!e.date)return"—";const t=this._parseMatchDate(e.date);if(!t)return e.date.split(" ")[0]||"—";const a=new Date;a.setHours(0,0,0,0);const i=new Date(t);i.setHours(0,0,0,0);const s=Math.round((i-a)/864e5);if(0===s)return"⚡ "+this._t("time.today");if(-1===s)return this._t("time.yesterday");if(1===s)return this._t("time.tomorrow");const n=this._t("month."+(i.getMonth()+1));return`${i.getDate()} ${n}`}showDetails(e){this.activeMatch=e,this.showPopup=!0}closePopup(){this.showPopup=!1}separateEvents(e){return tt(e,(e=>this._t(e)))}_getBroadcast(e){const t=this._config?.broadcast_region||"uk",a=e.broadcast_uk&&"N/A"!==e.broadcast_uk?e.broadcast_uk:"",i=e.broadcast&&"N/A"!==e.broadcast&&""!==e.broadcast?e.broadcast:"";return"us"===t?i||a:"both"===t?[a,i].filter(Boolean).join(" / ")||"":a||i}_getVenue(e){return e.venue&&"N/A"!==e.venue?e.venue:""}_matchKeyOf(e){return String(e.event_id||`${e.home_team}_${e.away_team}`)}_computeFocusMatch(e){const t=e.find((e=>"in"===e.state));if(t)return t;const a=e.filter((e=>"pre"===e.state)).map((e=>({m:e,d:this._parseMatchDate(e.date)}))).filter((e=>e.d)).sort(((e,t)=>e.d-t.d));return a.length?a[0].m:null}_windowAroundFocus(e,t,a){if(!a||e.length<=a)return e;const i=t?e.findIndex((e=>this._matchKeyOf(e)===this._matchKeyOf(t))):-1;if(-1===i)return e.slice(0,a);let s=Math.ceil((a-1)/2),n=a-1-s;const o=i,r=e.length-i-1;return s>o&&(n+=s-o,s=o),n>r&&(s+=n-r,n=r),s=Math.min(s,o),n=Math.min(n,r),e.slice(i-s,i+n+1)}_onUserScroll(){this._lastScrollActivity=Date.now(),this._focusIdleTimer&&clearTimeout(this._focusIdleTimer),this._focusIdleTimer=setTimeout((()=>{this._scrollToFocus(),this._appliedFocusKey=this._pendingFocusKey}),18e3)}_scrollToFocus(){let e=!(arguments.length>0&&void 0!==arguments[0])||arguments[0];if(!this.shadowRoot||!this._pendingFocusKey)return;const t=this.shadowRoot.querySelector(".scroll-content");let a;try{a=this.shadowRoot.querySelector(`[data-match-key="${CSS.escape(this._pendingFocusKey)}"]`)}catch(e){a=null}t&&a?requestAnimationFrame((()=>{requestAnimationFrame((()=>{const i=t.getBoundingClientRect(),s=a.getBoundingClientRect(),n=Math.max(0,t.scrollTop+(s.top-i.top)-4);t.scrollTo({top:n,behavior:e?"smooth":"auto"}),console.debug("[sports-live-matches] scrolled to focus",{key:this._pendingFocusKey,targetScrollTop:n,containerScrollTop:t.scrollTop,containerScrollHeight:t.scrollHeight,containerClientHeight:t.clientHeight})}))})):console.debug("[sports-live-matches] scroll-to-focus skipped: missing container or row",{hasContainer:!!t,hasRow:!!a,key:this._pendingFocusKey})}render(){if(!this.hass||!this._config)return U``;const e=this._config.entity,t=this.hass.states[e];if(!t)return U`<ha-card class="empty">${this._t("generic.unknown_entity")}: ${e}</ha-card>`;let a=t.attributes.matches||[];const i=t.attributes.league_info?t.attributes.league_info[0]:null,s=t.attributes.team_logo||null,n="dark"===ge(this._config);if(this.showFinishedMatches||(a=a.filter((e=>"post"!==e.state))),a=a.slice().sort(((e,t)=>(this._parseMatchDate(e.date)||new Date(0))-(this._parseMatchDate(t.date)||new Date(0)))),this.hidePastDays>0){const e=new Date;e.setDate(e.getDate()-this.hidePastDays),a=a.filter((t=>{const a=this._parseMatchDate(t.date);return!a||a>=e}))}const o=this._computeFocusMatch(a);let r=this._windowAroundFocus(a,o,this.maxEventsTotal);if(this.reverseOrder&&(r=r.slice().reverse()),0===r.length)return this._pendingFocusKey=null,U`<ha-card class="empty">${this._t("generic.no_match")}</ha-card>`;const l=r.filter((e=>"in"===e.state)).length,c=this._computeFocusMatch(r);this._pendingFocusKey=c?this._matchKeyOf(c):null;const d=[];let p=null;r.forEach((e=>{const t=this._nfl()?Ee(e,((e,t)=>this._t(e,t))):"",a=t?`${this._dayKey(e)} · ${t}`:this._dayKey(e);a!==p?(p=a,d.push({key:a,matches:[e]})):d[d.length-1].matches.push(e)}));const h=Math.max(80*this.maxEventsVisible,240);return U`
      <ha-card>
        <div class="hero-bg"></div>

        ${this.showEventToasts&&this._toastVisible?U`
          <div class="event-toast variant-${this._toastVariant}" .innerHTML=${this._toastMessage}></div>
        `:""}

        ${this.hideHeader?"":U`
          <div class="matches-header">
            ${i&&i.logo_href?U`<img class="league-logo" src="${i.logo_href}" alt="${i.abbreviation||""}" />`:s?U`<img class="league-logo" src="${xe(s,n)}" onerror="${we(s,n,"")}" alt="" />`:""}
            <div class="league-info">
              <div class="league-name">${i&&i.abbreviation||t.state||"Sports Live"}</div>
              <div class="league-dates">
                ${i&&i.startDate?`${i.startDate} → ${i.endDate}`:this._t("generic.matches_count",{n:r.length})}
              </div>
            </div>
            ${l>0?U`<span class="live-counter">${l} ${this._t("status.live").toUpperCase()}</span>`:""}
          </div>
        `}

        <div class="scroll-content" style="max-height: ${h}px;" @scroll="${this._onUserScroll}">
          ${d.map((e=>U`
            <div class="day-divider ${e.key.startsWith("⚡")?"today":""}">${e.key}</div>
            ${e.matches.map((e=>{const t=this._matchKeyOf(e),a="in"===e.state,i=Oe(this._sport())&&!a?void 0:this._recentEventMatches.get(`${e.home_team}_${e.away_team}`),s=this._isWinner(e,"home"),o=this._isWinner(e,"away"),r=this._getBroadcast(e),l=this.showVenue?this._getVenue(e):"",c="pre"===e.state,d=e.decided_on_penalties,p=e.in_penalty_shootout,h=this._penaltyScore(e,"home"),g=this._penaltyScore(e,"away"),u=r&&(c||a)||l||d||p;return U`
                <div class="match-row ${a?"live":""} ${"goal"===i?"goal-pulse":""} ${"card"===i?"card-pulse":""}"
                     data-match-key="${t}"
                     @click="${()=>this.showDetails(e)}">
                  <div class="match-time ${a?"live-time":""} ${"post"===e.state?"ft":""}">
                    ${this._matchTimeLabel(e)}
                  </div>
                  <div class="match-teams">
                    <div class="match-team">
                      <img src="${xe(e.home_logo,n)}" onerror="${we(e.home_logo,n)}" alt="${e.home_team}" />
                      <span class="name ${!0===s?"winner":!1===s?"loser":""}">${e.home_team}</span>
                      <span class="score ${!0===s?"winner":!1===s?"loser":""}">${this._matchScore(e,"home")}${null!=h?U`<span class="pen-score-inline">(${h}P)</span>`:""}</span>
                    </div>
                    <div class="match-team">
                      <img src="${xe(e.away_logo,n)}" onerror="${we(e.away_logo,n)}" alt="${e.away_team}" />
                      <span class="name ${!0===o?"winner":!1===o?"loser":""}">${e.away_team}</span>
                      <span class="score ${!0===o?"winner":!1===o?"loser":""}">${this._matchScore(e,"away")}${null!=g?U`<span class="pen-score-inline">(${g}P)</span>`:""}</span>
                    </div>
                    ${u?U`
                      <div class="row-extras">
                        ${r&&(c||a)?U`
                          <span class="tv-chip" title="${this._t("popup.tv")}">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="13" rx="2"/><polyline points="17 2 12 7 7 2"/></svg>
                            ${r}
                          </span>
                        `:""}
                        ${l?U`
                          <span class="venue-chip" title="${this._t("popup.venue")}">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s-7-7.2-7-12a7 7 0 1 1 14 0c0 4.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/></svg>
                            ${l}
                          </span>
                        `:""}
                        ${d?U`<span class="pen-chip">🎯 ${this._t("event.penalties")}</span>`:""}
                        ${p?U`<span class="pen-chip live-pen">🎯 ${this._t("event.shootout")}</span>`:""}
                      </div>
                    `:""}
                  </div>
                  <div class="match-status-icon">›</div>
                </div>
              `}))}
          `))}
        </div>
      </ha-card>
    `}updated(e){if((e.has("showPopup")||e.has("activeMatch"))&&this.renderPopupToBody(),this._pendingFocusKey!==this._appliedFocusKey){const e=void 0===this._appliedFocusKey,t=this._lastScrollActivity?Date.now()-this._lastScrollActivity:1/0;(e||t>=18e3)&&(this._scrollToFocus(!e),this._appliedFocusKey=this._pendingFocusKey)}}renderPopupToBody(){if(!this.showPopup||!this.activeMatch)return void ve("sports-live-matches-popup");const e=this.activeMatch,t=(e,t)=>this._t(e,t),a=this._sport(),i="light"===ge(this._config),s=me("sports-live-matches-popup",i,(()=>{this.showPopup=!1})),n=e.decided_on_penalties||!1,o=e.in_penalty_shootout||!1,r=e.penalty_home_score,l=e.penalty_away_score,c=n&&null!=r&&null!=l?`<div style="font-size:13px;color:#fbbf24;font-weight:800;margin-top:6px;letter-spacing:0.03em;">🎯 ${fe(t("event.penalties"))}: ${fe(String(r))} – ${fe(String(l))}</div>`:o?`<div style="font-size:13px;color:#ef4444;font-weight:800;margin-top:6px;animation:pulse 1s infinite;">🎯 ${fe(t("event.shootout"))}</div>`:"";let d=null;n&&null!=r&&null!=l&&(d=r>l?e.home_team:e.away_team);const p=d?`<div id="matches-advances-banner" style="margin-bottom:16px;padding:10px 16px;background:rgba(16,185,129,0.12);border:1px solid rgba(16,185,129,0.3);border-radius:10px;text-align:center;font-size:14px;font-weight:800;">\n           🏆 <strong>${fe(d)}</strong> ${fe(t(/^final$/i.test(e.season_info||"")?"bracket.wins_final":"bracket.advances"))} ${fe(t("bracket.on_penalties"))}\n         </div>`:"";s.innerHTML=`\n      <div style="background:var(--p-bg);padding:24px;border-radius:20px;width:90%;max-width:560px;max-height:85vh;overflow-y:auto;border:1px solid var(--p-border);box-shadow:0 24px 64px rgba(0,0,0,0.6);margin:auto;color:var(--p-text);font-family:-apple-system,BlinkMacSystemFont,'SF Pro Display',sans-serif;">\n        <h3 style="margin:0 0 20px;font-size:22px;font-weight:800;letter-spacing:-0.02em;background:linear-gradient(135deg,#6366f1,#ec4899);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;">${fe(t("popup.match_details"))}</h3>\n        <div style="display:flex;justify-content:center;align-items:center;gap:18px;margin-bottom:12px;">\n          <img style="width:64px;height:64px;object-fit:contain;" src="${fe(xe(e.home_logo,!i))}" onerror="${we(e.home_logo,!i)}" alt="${fe(e.home_team)}" />\n          <div style="text-align:center;">\n            <div style="font-size:38px;font-weight:900;letter-spacing:-0.04em;line-height:1;">${Be(e,a)?`${fe(e.home_score??"-")} <span style="opacity:0.4;">-</span> ${fe(e.away_score??"-")}`:fe(t("popup.vs"))}</div>\n            ${c}\n            <div style="font-size:12px;color:var(--p-sub);margin-top:8px;font-weight:600;">${fe([this._gameTime(e,{long:!0}),"in"===e.state?"":e.date].filter(Boolean).join(" · "))}</div>\n            <div style="font-size:12px;color:var(--p-sub);margin-top:2px;">${fe(Ge(e,a,t))}</div>\n          </div>\n          <img style="width:64px;height:64px;object-fit:contain;" src="${fe(xe(e.away_logo,!i))}" onerror="${we(e.away_logo,!i)}" alt="${fe(e.away_team)}" />\n        </div>\n        <p style="text-align:center;color:var(--p-muted);font-size:14px;margin:0 0 16px;"><strong>${fe(e.home_team)}</strong> ${fe(t("popup.vs"))} <strong>${fe(e.away_team)}</strong></p>\n        ${p}\n        <div id="matches-info-container"></div>\n        <div id="matches-shootout-container"></div>\n        <div id="matches-events-container"></div>\n        ${e.event_url?`\n          <button id="matches-popup-espn" style="background:var(--p-panel);color:var(--p-text);border:1px solid var(--p-border);padding:10px 20px;border-radius:12px;cursor:pointer;margin-top:8px;font-weight:700;width:100%;font-size:13px;">${fe(t("popup.view_on_espn"))}</button>\n        `:""}\n        <button id="matches-popup-close" style="background:linear-gradient(135deg,#6366f1,#ec4899);color:white;padding:12px 20px;border:none;border-radius:12px;cursor:pointer;margin-top:8px;font-weight:800;width:100%;font-size:14px;">${fe(t("generic.close"))}</button>\n      </div>\n    `,s.querySelector("#matches-popup-close").onclick=()=>{this.showPopup=!1};const h=s.querySelector("#matches-popup-espn");h&&(h.onclick=()=>{window.open(e.event_url,"_blank","noopener,noreferrer")});const g=s.querySelector("#matches-info-container"),u=(e,t)=>`\n      <div style="display:flex;justify-content:space-between;gap:12px;font-size:13px;padding:7px 0;border-bottom:1px solid var(--p-border);">\n        <span style="color:var(--p-sub);font-weight:600;">${fe(e)}</span>\n        <span style="color:var(--p-text);text-align:right;">${fe(t)}</span>\n      </div>\n    `;let f="";this._getVenue(e)&&(f+=u(t("popup.venue"),[e.venue,e.venue_city].filter((e=>e&&"N/A"!==e)).join(", ")));const m=this._getBroadcast(e);m&&(f+=u(t("popup.tv"),m)),e.attendance&&(f+=u(t("popup.attendance"),Number(e.attendance).toLocaleString())),Ke(e.home_record)&&(f+=u(e.home_abbrev||e.home_team,Ke(e.home_record))),Ke(e.away_record)&&(f+=u(e.away_abbrev||e.away_team,Ke(e.away_record))),this.showOdds&&e.odds_details&&(f+=u(t("popup.odds"),e.odds_details)),this.showOdds&&null!=e.over_under&&(f+=u(t("popup.over_under"),e.over_under)),g.innerHTML=f?`<div style="margin-bottom:16px;">${f}</div>`:"";const v=s.querySelector("#matches-shootout-container");if(n||o){const a=e.home_abbrev||e.home_team.slice(0,3).toUpperCase(),i=e.away_abbrev||e.away_team.slice(0,3).toUpperCase(),s=null!=r&&null!=l?r>l?e.home_team:e.away_team:null,c=e=>{if(!e)return'<div style="display:flex;flex-direction:column;align-items:center;gap:2px;"><div style="width:22px;height:22px;border-radius:50%;background:rgba(148,163,184,0.12);border:1.5px dashed rgba(148,163,184,0.25);"></div><div style="height:9px;"></div></div>';const t=e.scored?"#10b981":"#ef4444",a=e.scored?"rgba(16,185,129,0.4)":"rgba(239,68,68,0.4)",i=e.scored?"✓":"✕",s=(e.player||"").split(" ").slice(-1)[0]||"";return`<div style="display:flex;flex-direction:column;align-items:center;gap:2px;"><div title="${fe(e.player||"")}" style="width:22px;height:22px;border-radius:50%;background:${t};display:flex;align-items:center;justify-content:center;color:white;font-size:10px;font-weight:900;box-shadow:0 2px 6px ${a};">${i}</div><div style="font-size:7.5px;color:var(--p-sub);width:30px;text-align:center;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${fe(e.player||"")}">${fe(s)}</div></div>`},d=n=>{const d=n.filter((t=>t.team===e.home_team)),p=n.filter((t=>t.team===e.away_team)),h=Math.max(d.length,p.length),g=(e,t,a,i,s)=>{const n=Array.from({length:h},((e,t)=>a[t]||null)),o=s?"#10b981":"var(--p-text)";return`<div style="display:flex;align-items:flex-start;gap:10px;padding:10px 12px;border-radius:10px;${s?"background:rgba(16,185,129,0.08);border:1px solid rgba(16,185,129,0.22);":"background:rgba(255,255,255,0.03);border:1px solid transparent;"}"><img src="${fe(xe(t))}" onerror="${we(t)}" style="width:26px;height:26px;object-fit:contain;flex-shrink:0;margin-top:3px;" /><span style="font-size:11px;font-weight:900;letter-spacing:0.04em;min-width:34px;padding-top:5px;">${fe(e)}</span>${null!=i?`<span style="font-size:17px;font-weight:900;color:${o};min-width:22px;text-align:center;padding-top:2px;">[${i}]</span>`:'<span style="min-width:22px;padding-top:2px;"></span>'}<div style="display:flex;gap:5px;flex-wrap:wrap;">${n.map(c).join("")}</div>${s?'<span style="margin-left:auto;padding-top:2px;font-size:14px;flex-shrink:0;">🏆</span>':""}</div>`},u=o?"#ef4444":"#fbbf24",f=o?"animation:pulse 1s infinite;":"",m=`${o?"⬤":"🎯"} ${fe(t("event.shootout"))}`;v.innerHTML=`\n          <div style="margin-bottom:16px;background:rgba(251,191,36,0.05);border:1px solid rgba(251,191,36,0.18);border-radius:12px;padding:12px 14px;">\n            <div style="font-size:10px;font-weight:800;color:${u};text-transform:uppercase;letter-spacing:0.1em;margin-bottom:10px;${f}">${m}</div>\n            ${g(a,e.home_logo,d,r,s===e.home_team)}\n            <div style="height:5px;"></div>\n            ${g(i,e.away_logo,p,l,s===e.away_team)}\n          </div>\n        `},p=e.shootout_details||[],h=this.hass?.states?.[this._config?.entity]?.attributes||{},g=n&&e.event_id&&h.competition_code&&h.sport?`https://site.api.espn.com/apis/site/v2/sports/${h.sport}/${h.competition_code}/summary?event=${e.event_id}`:null;p.length>0?d(p):g?(v.innerHTML=`<div style="margin-bottom:16px;background:rgba(251,191,36,0.05);border:1px solid rgba(251,191,36,0.18);border-radius:12px;padding:12px 14px;text-align:center;font-size:12px;color:#fbbf24;font-weight:700;">🎯 ${fe(t("event.loading_shootout"))}</div>`,fetch(g).then((e=>e.json())).then((e=>{const t=[];for(const a of e.shootout||[])for(const e of a.shots||[])t.push({team:a.team,player:e.player||"",scored:!!e.didScore,_n:e.shotNumber||0});t.sort(((e,t)=>e._n-t._n)),d(t)})).catch((()=>d([])))):d([])}const b=s.querySelector("#matches-events-container"),{goals:_,yellowCards:x,redCards:y,tries:w,conversions:$,penaltyGoals:k,dropGoals:z}=this.separateEvents(e.match_details||[]),C=(e,t,a)=>t.length?`<div style="margin-bottom:14px;padding:14px;background:${a.bg};border-left:3px solid ${a.border};border-radius:10px;">\n        <h5 style="margin:0 0 8px;font-size:12px;text-transform:uppercase;letter-spacing:0.08em;color:${a.border};font-weight:800;">${fe(e)}</h5>\n        <ul style="margin:0;padding-left:18px;font-size:13px;color:var(--p-text);">${t.map((e=>`<li style="margin:4px 0;">${fe(e)}</li>`)).join("")}</ul>\n      </div>`:"";let S="";S+=C(t("event.goal"),_,{bg:"rgba(99,102,241,0.1)",border:"#6366f1"}),S+=C(t("event.yellow_card"),x,{bg:"rgba(245,158,11,0.1)",border:"#f59e0b"}),S+=C(t("event.red_card"),y,{bg:"rgba(239,68,68,0.1)",border:"#ef4444"}),S+=C(t("event.try"),w,{bg:"rgba(16,185,129,0.1)",border:"#10b981"}),S+=C(t("event.conversion"),$,{bg:"rgba(16,185,129,0.07)",border:"#34d399"}),S+=C(t("event.penalty_goal"),k,{bg:"rgba(251,191,36,0.1)",border:"#fbbf24"}),S+=C(t("event.drop_goal"),z,{bg:"rgba(99,102,241,0.07)",border:"#818cf8"}),b.innerHTML=S||Oe(a)||"pre"===e.state?S:`<p style="text-align:center;color:var(--p-sub);font-size:13px;">${fe(t("popup.no_events"))}</p>`}static get styles(){return[he,n`
      :host {
        --cl-accent: #6366f1;
        --cl-accent-2: #ec4899;
        --cl-live: #ef4444;
        --cl-live-glow: rgba(239,68,68,0.5);
        --cl-green: #10b981;
        --cl-gold: #fbbf24;
        --cl-gold-text: #fde047;
        --cl-card-2: rgba(255,255,255,0.05);
        --cl-divider: rgba(255,255,255,0.08);
        --cl-glass-border: rgba(255,255,255,0.08);
      }
      ha-card {
        position: relative;
        overflow: hidden;
        border-radius: 20px;
        padding: 0;
        box-shadow: 0 4px 24px rgba(0,0,0,0.15);
        background: var(--cl-bg);
        color: var(--cl-text);
      }
      ha-card.empty {
        padding: 24px;
        text-align: center;
        color: var(--cl-text-2);
      }
      .hero-bg {
        position: absolute;
        inset: 0;
        background:
          radial-gradient(ellipse at 0% 0%, rgba(99,102,241,0.10), transparent 50%),
          radial-gradient(ellipse at 100% 100%, rgba(236,72,153,0.10), transparent 50%);
        pointer-events: none;
        z-index: 0;
      }
      .matches-header {
        position: relative;
        z-index: 1;
        display: flex; align-items: center; gap: 14px;
        padding: 16px 16px 14px;
        border-bottom: 1px solid var(--cl-divider);
      }
      .matches-header::after {
        content: '';
        position: absolute;
        left: 14px; right: 14px; bottom: -1px;
        height: 1px;
        background: linear-gradient(90deg, transparent, var(--cl-accent), transparent);
        opacity: 0.4;
      }
      .league-logo {
        width: 42px; height: 42px;
        object-fit: contain;
        filter: drop-shadow(0 2px 8px rgba(99,102,241,0.3));
      }
      .league-info {
        flex: 1;
        min-width: 0;
      }
      .league-name {
        font-size: 16px;
        font-weight: 800;
        letter-spacing: -0.02em;
        color: var(--cl-text);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .league-dates {
        font-size: 11px;
        color: var(--cl-text-2);
        margin-top: 2px;
        font-weight: 500;
      }
      .live-counter {
        flex-shrink: 0;
        background: linear-gradient(135deg, var(--cl-live), #f97316);
        color: white;
        padding: 4px 10px;
        border-radius: 999px;
        font-size: 10px;
        font-weight: 800;
        letter-spacing: 0.06em;
        box-shadow: 0 2px 12px var(--cl-live-glow);
      }
      .scroll-content {
        position: relative;
        z-index: 1;
        overflow-y: auto;
        padding: 4px 4px 12px;
      }
      .day-divider {
        padding: 12px 12px 4px;
        font-size: 10px;
        text-transform: uppercase;
        letter-spacing: 0.15em;
        color: var(--cl-text-2);
        font-weight: 800;
        display: flex; align-items: center; gap: 8px;
      }
      .day-divider::after {
        content: '';
        flex: 1; height: 1px;
        background: linear-gradient(90deg, var(--cl-divider), transparent);
      }
      .day-divider.today { color: var(--cl-accent); }
      .day-divider.today::after {
        background: linear-gradient(90deg, var(--cl-accent), transparent);
        opacity: 0.4;
      }

      .match-row {
        display: grid;
        grid-template-columns: auto 1fr auto;
        align-items: center;
        gap: 12px;
        padding: 12px;
        border-radius: 14px;
        cursor: pointer;
        transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
        margin: 0 4px;
        position: relative;
      }
      .match-row:hover {
        background: var(--cl-card-2);
        transform: translateX(3px);
      }
      .match-row.live {
        background: linear-gradient(90deg, rgba(239,68,68,0.10), rgba(239,68,68,0.02) 60%);
        animation: live-row-glow 3s ease-in-out infinite;
      }
      .match-row.live::before {
        content: '';
        position: absolute;
        left: -2px; top: 50%;
        transform: translateY(-50%);
        width: 4px;
        height: 70%;
        background: linear-gradient(180deg, var(--cl-live), #f97316);
        border-radius: 0 4px 4px 0;
        box-shadow: 0 0 12px var(--cl-live-glow);
      }
      @keyframes live-row-glow {
        0%, 100% { background: linear-gradient(90deg, rgba(239,68,68,0.10), rgba(239,68,68,0.02) 60%); }
        50% { background: linear-gradient(90deg, rgba(239,68,68,0.18), rgba(239,68,68,0.05) 60%); }
      }
      .match-row.goal-pulse {
        animation: goal-pulse 1.6s cubic-bezier(0.16, 1, 0.3, 1);
      }
      @keyframes goal-pulse {
        0%   { box-shadow: none; transform: scale(1); }
        20%  { box-shadow: 0 0 0 3px var(--cl-gold), 0 0 24px var(--cl-gold); transform: scale(1.02); }
        100% { box-shadow: none; transform: scale(1); }
      }
      .match-row.card-pulse {
        animation: card-pulse-row 1s ease-out;
      }
      @keyframes card-pulse-row {
        0%   { box-shadow: none; }
        30%  { box-shadow: 0 0 0 2px #f59e0b; }
        100% { box-shadow: none; }
      }

      .match-time {
        font-size: 11px;
        color: var(--cl-text-2);
        font-weight: 700;
        font-variant-numeric: tabular-nums;
        min-width: 44px;
        text-align: center;
        padding: 6px 8px;
        background: var(--cl-card-2);
        border-radius: 8px;
      }
      .match-time.live-time {
        background: rgba(239,68,68,0.15);
        color: var(--cl-live);
      }
      .match-time.ft {
        background: rgba(16,185,129,0.12);
        color: var(--cl-green);
      }
      .match-teams {
        display: flex; flex-direction: column;
        gap: 4px;
        min-width: 0;
      }
      .match-team {
        display: flex; align-items: center; gap: 10px;
      }
      .match-team img { width: 22px; height: 22px; object-fit: contain; flex-shrink: 0; }
      .match-team .name {
        font-size: 13px;
        font-weight: 600;
        flex: 1;
        letter-spacing: -0.01em;
        color: var(--cl-text);
        line-height: 1.2; /* long names take two lines, never cut */
      }
      .match-team .name.winner { font-weight: 800; }
      .match-team .name.loser { color: var(--cl-text-2); }
      .match-team .score {
        font-size: 14px;
        font-weight: 800;
        font-variant-numeric: tabular-nums;
        min-width: 22px;
        text-align: right;
        color: var(--cl-text);
      }
      .match-team .score.winner { color: var(--cl-accent); }
      .match-team .score.loser { color: var(--cl-text-2); opacity: 0.6; }
      .row-extras {
        display: flex;
        gap: 6px;
        margin-top: 4px;
      }
      .tv-chip {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 2px 7px;
        background: rgba(99,102,241,0.12);
        border: 1px solid rgba(99,102,241,0.25);
        border-radius: 999px;
        font-size: 9px;
        font-weight: 700;
        color: var(--cl-accent);
        text-transform: uppercase;
        letter-spacing: 0.04em;
      }
      .tv-chip svg { width: 10px; height: 10px; }
      .venue-chip {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 2px 7px;
        background: var(--cl-card-2);
        border: 1px solid var(--cl-divider);
        border-radius: 999px;
        font-size: 9px;
        font-weight: 700;
        color: var(--cl-text-2);
        max-width: 160px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .venue-chip svg { width: 10px; height: 10px; flex-shrink: 0; }
      .pen-chip {
        display: inline-flex;
        align-items: center;
        gap: 3px;
        padding: 2px 7px;
        background: rgba(251,191,36,0.12);
        border: 1px solid rgba(251,191,36,0.3);
        border-radius: 999px;
        font-size: 9px;
        font-weight: 800;
        color: #fbbf24;
        text-transform: uppercase;
        letter-spacing: 0.04em;
      }
      .pen-chip.live-pen {
        background: rgba(239,68,68,0.12);
        border-color: rgba(239,68,68,0.35);
        color: var(--cl-live);
      }
      .pen-score-inline {
        font-size: 9px;
        font-weight: 800;
        color: #fbbf24;
        margin-left: 2px;
        opacity: 0.9;
      }
      .match-status-icon {
        color: var(--cl-text-2);
        font-size: 18px;
        opacity: 0.5;
        transition: all 0.2s;
      }
      .match-row:hover .match-status-icon {
        color: var(--cl-accent);
        opacity: 1;
        transform: translateX(3px);
      }

      /* Toast */
      .event-toast {
        position: absolute;
        top: 12px;
        left: 50%;
        transform: translateX(-50%);
        background: var(--cl-toast-bg);
        color: #ffffff;
        padding: 10px 18px;
        border-radius: 14px;
        font-size: 13px;
        font-weight: 800;
        z-index: 100;
        animation: toast-bounce 4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        pointer-events: none;
        max-width: 90%;
        text-align: center;
        letter-spacing: -0.01em;
        text-shadow: 0 1px 2px rgba(0,0,0,0.8);
      }
      .event-toast.variant-goal {
        box-shadow:
          0 0 0 2px var(--cl-gold),
          0 0 0 4px rgba(251, 191, 36, 0.3),
          0 12px 40px rgba(0, 0, 0, 0.7),
          0 0 60px rgba(251, 191, 36, 0.4);
      }
      .event-toast.variant-goal strong { color: var(--cl-gold-text); }
      .event-toast.variant-yellow {
        box-shadow: 0 0 0 2px #f59e0b, 0 0 0 4px rgba(245,158,11,0.3), 0 12px 40px rgba(0,0,0,0.7);
      }
      .event-toast.variant-yellow strong { color: #fbbf24; }
      .event-toast.variant-red {
        box-shadow: 0 0 0 2px var(--cl-live), 0 0 0 4px rgba(239,68,68,0.3), 0 12px 40px rgba(0,0,0,0.7);
      }
      .event-toast.variant-red strong { color: #fca5a5; }
      @keyframes toast-bounce {
        0%   { opacity: 0; transform: translate(-50%, -20px) scale(0.7); }
        8%   { opacity: 1; transform: translate(-50%, 0) scale(1.08); }
        14%  { transform: translate(-50%, 0) scale(1); }
        90%  { opacity: 1; transform: translate(-50%, 0) scale(1); }
        100% { opacity: 0; transform: translate(-50%, -10px) scale(0.95); }
      }
    `]}}),window.customCards=window.customCards||[],window.customCards.push({type:"sports-live-matches",name:"Sports Live Matches",description:"Match list for any sport: soccer, rugby, NFL. Supports competition and team mode."}),customElements.define("sports-live-matches-editor",class extends oe{static get properties(){return{_config:{type:Object},hass:{type:Object},entities:{type:Array}}}constructor(){super(),this.entities=[]}static get styles(){return n`
      .card-config {
        display: flex;
        flex-direction: column;
        gap: 16px;
      }
      .option {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
      }
      label {
        font-size: 14px;
        color: var(--primary-text-color);
      }
      .field-label {
        display: block;
        font-size: 12px;
        color: var(--secondary-text-color);
        margin-bottom: 4px;
        font-weight: 600;
      }
      select, input[type="number"] {
        width: 100%;
        padding: 10px 12px;
        font-size: 14px;
        border-radius: 8px;
        border: 1px solid var(--divider-color, rgba(0,0,0,0.12));
        background: var(--card-background-color, #fff);
        color: var(--primary-text-color, #000);
        box-sizing: border-box;
      }
      select:focus, input:focus {
        outline: 2px solid var(--primary-color, #03a9f4);
        outline-offset: -1px;
      }
      h3 {
        margin: 8px 0 0;
        font-size: 13px;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        color: var(--secondary-text-color);
      }
      .hint {
        font-size: 12px;
        color: var(--secondary-text-color);
        margin-top: -4px;
      }
    `}setConfig(e){if(!e)throw new Error("Invalid configuration");this._config={...e}}get config(){return this._config}updated(e){e.has("hass")&&this._fetchEntities()}_fireConfigChanged(e){this._config=e,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0})),this.requestUpdate()}_entityChanged(e){if(!this._config)return;const t=e.detail.value;t!==this._config.entity&&this._fireConfigChanged({...this._config,entity:t})}_switchChanged(e){if(!this._config)return;const t=e.target;if(!t.dataset||!t.dataset.configValue)return;const a=t.dataset.configValue,i=t.checked;this._config[a]!==i&&this._fireConfigChanged({...this._config,[a]:i})}_selectChanged(e){if(!this._config)return;const t=e.target;if(!t.dataset||!t.dataset.configValue)return;const a=t.dataset.configValue,i=t.value;this._config[a]!==i&&this._fireConfigChanged({...this._config,[a]:i})}_numberChanged(e){if(!this._config)return;const t=e.target;if(!t.dataset||!t.dataset.configValue)return;const a=t.dataset.configValue,i=parseInt(t.value,10);isNaN(i)||this._config[a]!==i&&this._fireConfigChanged({...this._config,[a]:i})}_fetchEntities(){this.hass&&(this.entities=Object.keys(this.hass.states).filter((e=>{if(!e.startsWith("sensor."))return!1;const t=this.hass.states[e]?.attributes;return void 0!==t?.sport&&Array.isArray(t?.matches)})).sort())}render(){if(!this._config||!this.hass)return U``;const e=this._config.entity||"";return e&&this.entities.includes(e),U`
      <div class="card-config">
        <h3>Sensor</h3>
        <div>
          <label class="field-label">Entity</label>
          <ha-entity-picker
            .hass=${this.hass}
            .value=${e}
            .includeEntities=${this.entities}
            @value-changed=${this._entityChanged}
            allow-custom-entity
          ></ha-entity-picker>
        </div>

        <h3>Settings</h3>

        <div class="option">
          <label>Show Finished Matches</label>
          <ha-switch
            .checked=${!1!==this._config.show_finished_matches}
            data-config-value="show_finished_matches"
            @change=${this._switchChanged}
          ></ha-switch>
        </div>

        <div class="option">
          <label>Hide Header</label>
          <ha-switch
            .checked=${!0===this._config.hide_header}
            data-config-value="hide_header"
            @change=${this._switchChanged}
          ></ha-switch>
        </div>

        <div class="option">
          <label>Newest Matches First</label>
          <ha-switch
            .checked=${!0===this._config.reverse_order}
            data-config-value="reverse_order"
            @change=${this._switchChanged}
          ></ha-switch>
        </div>

        <div class="option">
          <label>Show Event Toasts (in-card)</label>
          <ha-switch
            .checked=${!0===this._config.show_event_toasts}
            data-config-value="show_event_toasts"
            @change=${this._switchChanged}
          ></ha-switch>
        </div>

        <div class="option">
          <label>Show Venue/Stadium</label>
          <ha-switch
            .checked=${!0===this._config.show_venue}
            data-config-value="show_venue"
            @change=${this._switchChanged}
          ></ha-switch>
        </div>

        <div class="option">
          <label>Show Odds in Popup</label>
          <ha-switch
            .checked=${!0===this._config.show_odds}
            data-config-value="show_odds"
            @change=${this._switchChanged}
          ></ha-switch>
        </div>

        <div>
          <label class="field-label">Max Events Visible</label>
          <input
            type="number"
            min="1"
            max="100"
            .value=${this._config.max_events_visible||5}
            data-config-value="max_events_visible"
            @change=${this._numberChanged}
          />
        </div>

        <div>
          <label class="field-label">Max Events Total</label>
          <input
            type="number"
            min="1"
            max="500"
            .value=${this._config.max_events_total||50}
            data-config-value="max_events_total"
            @change=${this._numberChanged}
          />
        </div>

        <div>
          <label class="field-label">Hide Matches Older Than (Days)</label>
          <input
            type="number"
            min="0"
            max="365"
            .value=${this._config.hide_past_days||0}
            data-config-value="hide_past_days"
            @change=${this._numberChanged}
          />
          <div class="hint">"Show Finished Matches" must be enabled for this to work.</div>
        </div>
        <div>
          <label class="field-label">TV Broadcast Region</label>
          <select data-config-value="broadcast_region" @change=${this._selectChanged}>
            <option value="uk" ?selected=${"uk"===(this._config.broadcast_region||"uk")}>UK (default)</option>
            <option value="us" ?selected=${"us"===this._config.broadcast_region}>US</option>
            <option value="both" ?selected=${"both"===this._config.broadcast_region}>Both</option>
          </select>
        </div>
        <div>
          <label class="field-label">Skin</label>
          <select data-config-value="skin" @change=${this._selectChanged}>
            <option value="dark" ?selected=${"dark"===(this._config.skin||"dark")}>Dark</option>
            <option value="light" ?selected=${"light"===this._config.skin}>Light</option>
          </select>
        </div>
        <div>
          <label class="field-label">Language</label>
          <select data-config-value="language" @change=${this._selectChanged}>
            <option value="" ?selected=${!this._config.language}>Auto (HA locale)</option>
            <option value="en" ?selected=${"en"===this._config.language}>English</option>
            <option value="it" ?selected=${"it"===this._config.language}>Italiano</option>
            <option value="fr" ?selected=${"fr"===this._config.language}>Français</option>
            <option value="es" ?selected=${"es"===this._config.language}>Español</option>
            <option value="nl" ?selected=${"nl"===this._config.language}>Nederlands</option>
          </select>
        </div>
      </div>
    `}}),customElements.define("sports-live-team",class extends oe{static get properties(){return{hass:{},_config:{},showPopup:{type:Boolean},activeMatch:{type:Object},_eventSubscriptions:{type:Array},_toastMessage:{type:String},_toastVisible:{type:Boolean},_toastVariant:{type:String}}}setConfig(e){if(!e.entity)throw new Error("Entity required");this._config=e,ue(this,e);const t=["big","huge"].includes(e.score_size)?e.score_size:"normal";this.setAttribute("data-score",t),this.showPopup=!1,this.activeMatch=null,this.showEventToasts=!0===e.show_event_toasts,this.hideHeader=!0===e.hide_header,this.hideForm=!0===e.hide_form,this.hideRecords=!0===e.hide_records,this.hideTopScorer=!0===e.hide_top_scorer,this.hideVenue=!0===e.hide_venue,this._toastMessage="",this._toastVisible=!1,this._toastVariant="goal",this._toastTimer=null}_t(e,t){return pe(e,de(this.hass,this._config),t)}_sport(){return je(this.hass?.states?.[this._config?.entity])}_gameTime(e){let t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};const a=this.hass?.states?.[this._config?.entity]?.last_updated;return Ie(e,this._sport(),((e,t)=>this._t(e,t)),{lastUpdated:a,...t})}connectedCallback(){super.connectedCallback(),this._subscribeToEvents(),this._clockTick=setInterval((()=>{if("undefined"!=typeof document&&"hidden"===document.visibilityState)return;const e=this.hass?.states?.[this._config?.entity],t=e?.attributes?.matches?.[0];"in"===t?.state&&t?.clock&&"N/A"!==t.clock&&this.requestUpdate()}),1e3)}disconnectedCallback(){super.disconnectedCallback(),this._clockTick&&(clearInterval(this._clockTick),this._clockTick=null),ve("sports-live-team-popup"),this._eventSubscriptions&&Array.isArray(this._eventSubscriptions)&&(this._eventSubscriptions.forEach((e=>{"function"==typeof e&&e()})),this._eventSubscriptions=[])}_subscribeToEvents(){if(!this.hass?.connection)return;this._eventSubscriptions=[];let e=!1;const t=t=>{this.hass.connection.subscribeEvents(this._handleSportsLiveEvent.bind(this),t).then((e=>{"function"==typeof e&&this._eventSubscriptions.push(e)})).catch((()=>{e||(e=!0,this._setupStateChangedFallback())}))};t("sports_live_score"),t("sports_live_discipline")}_setupStateChangedFallback(){this.hass?.connection&&this.hass.connection.subscribeEvents((e=>{if(e.data.entity_id!==this._config?.entity)return;const t=e.data.new_state?.attributes?.matches?.[0],a=e.data.old_state?.attributes?.matches?.[0];if(!t||!a||"in"!==t.state)return;const i={home_team:t.home_team,away_team:t.away_team,home_score:t.home_score,away_score:t.away_score,player:"N/A",score_event_label:null};String(t.home_score)!==String(a.home_score)&&this._handleSportsLiveEvent({event_type:"sports_live_score",data:{...i,team:t.home_team,count:t.home_score-a.home_score}}),String(t.away_score)!==String(a.away_score)&&this._handleSportsLiveEvent({event_type:"sports_live_score",data:{...i,team:t.away_team,count:t.away_score-a.away_score}})}),"state_changed").then((e=>{"function"==typeof e&&this._eventSubscriptions.push(e)})).catch((()=>{}))}_eventBelongsToThisCard(e){if(!this.hass||!this._config)return!1;const t=this.hass.states[this._config.entity];if(!t)return!1;const a=t.attributes.matches||[];if(0===a.length)return!1;const i=a[0];return i.home_team===e.home_team&&i.away_team===e.away_team}_handleSportsLiveEvent(e){const t=e.event_type,a=e.data;if(this._eventBelongsToThisCard(a)&&this.showEventToasts)if("sports_live_score"===t){const e=a.team===a.home_team?"home":"away";requestAnimationFrame((()=>this._triggerGoalCelebration(e,a)))}else this._showEventToast(t,a)}_showEventToast(e,t){let a="",i="goal";if("sports_live_score"===e){const e=We(this._sport(),t.count,(e=>this._t(e))).toUpperCase();a=`<strong>${e}!</strong> ${t.player&&"N/A"!==t.player?`${t.player} · `:""}${t.home_team} ${t.home_score} - ${t.away_score} ${t.away_team}`,i="goal"}else if("sports_live_discipline"===e){const e=String(t.discipline_type||"").toUpperCase(),s=t.minute&&"N/A"!==t.minute?` (${t.minute}')`:"";"YELLOW"===e?(a=`🟨 <strong>${this._t("event.yellow_card")}</strong> · ${t.player}${s}`,i="yellow"):"RED"===e&&(a=`🟥 <strong>${this._t("event.red_card")}</strong> · ${t.player}${s}`,i="red")}a&&(this._toastMessage=a,this._toastVariant=i,this._toastVisible=!0,this._toastTimer&&clearTimeout(this._toastTimer),this._toastTimer=setTimeout((()=>{this._toastVisible=!1,this.requestUpdate()}),4e3),this.requestUpdate())}_triggerGoalCelebration(e,t){const a=this.shadowRoot&&this.shadowRoot.querySelector("ha-card");if(!a)return;a.querySelectorAll(".confetti, .goal-banner, .goal-flash-overlay").forEach((e=>e.remove())),a.classList.remove("goal-flash"),a.offsetWidth,a.classList.add("goal-flash"),setTimeout((()=>a.classList.remove("goal-flash")),1700);const i=document.createElement("div");i.className="goal-flash-overlay",a.appendChild(i),setTimeout((()=>i.remove()),1e3);const s=document.createElement("div");s.className="goal-banner";const n=We(this._sport(),t.count,(e=>this._t(e))).toUpperCase();s.innerHTML=`<div class="goal-banner-text"${n.length>5?' style="font-size:34px;text-align:center;"':""}>${n}!</div>`,a.appendChild(s),setTimeout((()=>s.remove()),1700);const o=a.querySelector(".score-numbers");o&&(o.classList.remove("goal-scored"),o.offsetWidth,o.classList.add("goal-scored"),setTimeout((()=>o.classList.remove("goal-scored")),1300));const r=a.querySelectorAll(".team-side .team-logo-big"),l="away"===e?r[1]:r[0];l&&(l.classList.remove("scorer-bounce"),l.offsetWidth,l.classList.add("scorer-bounce"),setTimeout((()=>l.classList.remove("scorer-bounce")),1300)),navigator.vibrate&&navigator.vibrate([180,80,180,80,280]),setTimeout((()=>this._showEventToast("sports_live_score",t)),600);const c=["#ec4899","#6366f1","#06b6d4","#fbbf24","#10b981","#ef4444"],d=[Me(this._sport()),"🎉","✨","🔥","⭐"];for(let e=0;e<36;e++){const e=document.createElement("div");e.className="confetti",Math.random()>.55?(e.textContent=d[Math.floor(Math.random()*d.length)],e.style.fontSize=14+10*Math.random()+"px",e.style.background="transparent"):(e.style.background=c[Math.floor(Math.random()*c.length)],e.style.borderRadius=Math.random()>.5?"50%":"2px");const t=380*(Math.random()-.5)+"px",i=240*Math.random()+100+"px";e.style.setProperty("--dx",t),e.style.setProperty("--dy",i),e.style.animationDelay=.3*Math.random()+"s",a.appendChild(e),setTimeout((()=>e.remove()),2e3)}}getCardSize(){return 4}static getConfigElement(){return document.createElement("sports-live-team-editor")}static getStubConfig(){return{entity:"",show_event_toasts:!1}}showDetails(e){this.activeMatch=e,this.showPopup=!0}closePopup(){this.showPopup=!1}separateEvents(e){return tt(e,(e=>this._t(e)))}_getBroadcast(e){const t=this._config?.broadcast_region||"uk",a=e.broadcast_uk&&"N/A"!==e.broadcast_uk?e.broadcast_uk:"",i=e.broadcast&&"N/A"!==e.broadcast&&""!==e.broadcast?e.broadcast:"";return"us"===t?i||a:"both"===t?[a,i].filter(Boolean).join(" / ")||"":a||i}_renderStatusBadge(e){const t=e.state;if("in"===t)return U`<span class="status-badge live"><span class="dot"></span>${this._t("status.live")}</span>`;if("post"===t){const t=De(this._sport())&&Be(e,this._sport());return U`<span class="status-badge finished">${t?this._t("status.finished"):this._gameTime(e)}</span>`}return U`<span class="status-badge scheduled">${this._gameTime(e)||e.date||this._t("status.scheduled")}</span>`}_renderClock(e){const t=this._gameTime(e,{long:!0});return t?U`<div class="clock ${"in"===e.state?"":"finished"}">
        ${"in"===e.state?U`<span class="dot"></span>`:""}${t}</div>`:U`<div class="clock upcoming">${e.date||""}</div>`}_renderRecord(e){const t=Ke(e);if(!t)return"";const a=t.split("-");return((e,t)=>De(t)&&/^\d+-\d+-\d+$/.test(e))(t,this._sport())?U`<div class="record">
        <span class="rec rec-w">${a[0]}${this._t("form.W")}</span>
        <span class="rec rec-d">${a[1]}${this._t("form.D")}</span>
        <span class="rec rec-l">${a[2]}${this._t("form.L")}</span>
      </div>`:U`<div class="record"><span class="rec">${t}</span></div>`}_renderTopScorer(e){if(!e||!e.name)return"";const t=e.short_name||e.name,a=this._t("team.top_scorer");return U`
      <div class="top-scorer" title="${a}: ${e.name} (${e.value})">
        <span class="ts-label">${Me(this._sport())} ${a}</span>
        <div class="ts-row">
          <span class="ts-name">${t}</span>
          <span class="ts-val">${e.value}<span class="ts-unit">★</span></span>
        </div>
      </div>
    `}_renderForm(e){const t=Ye(e).split("").filter(Boolean);if(!t.length)return"";const a=e=>this._t("form."+e);return U`
      <div class="form-pills">
        ${t.map((e=>U`<div class="form-pill ${e}">${a(e)}</div>`))}
      </div>
    `}_renderStatsRow(e){const t=this.hass?.states?.[this._config?.entity]?.attributes?.sport||"",a=e.home_statistics||{},i=e.away_statistics||{},s=[],n=e=>{const t=parseFloat(e);return isNaN(t)?null:t},o=function(e,t,a){let i=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"";const o=n(t),r=n(a);if(null===o||null===r)return;const l=o+r,c=l>0?o/l*100:50;s.push(U`
        <div class="stat-bar">
          <div class="stat-bar-label">
            <span class="home-val">${t}${i}</span>
            <span class="label-text">${e}</span>
            <span class="away-val">${a}${i}</span>
          </div>
          <div class="stat-bar-track">
            <div class="stat-bar-home" style="width: ${c.toFixed(1)}%;"></div>
            <div class="stat-bar-away" style="width: ${(100-c).toFixed(1)}%;"></div>
          </div>
        </div>
      `)};t&&"soccer"!==t&&"rugby"!==t||(o(this._t("team.possession"),a.possessionPct,i.possessionPct,"%"),o(this._t("team.shots"),a.totalShots,i.totalShots),o(this._t("team.on_target"),a.shotsOnTarget,i.shotsOnTarget));const r=n(e.home_win_probability),l=n(e.away_win_probability);null!==r&&null!==l&&r+l>0&&s.push(U`
        <div class="stat-bar">
          <div class="stat-bar-label">
            <span class="home-val">${Math.round(r)}%</span>
            <span class="label-text">${this._t("team.win_prob")}</span>
            <span class="away-val">${Math.round(l)}%</span>
          </div>
          <div class="stat-bar-track">
            <div class="stat-bar-home" style="width: ${r.toFixed(1)}%;"></div>
            <div class="stat-bar-away" style="width: ${l.toFixed(1)}%;"></div>
          </div>
        </div>
      `);const c=parseInt(e.home_timeouts,10),d=parseInt(e.away_timeouts,10);if(!isNaN(c)&&!isNaN(d)){const e=(e,t)=>Array.from({length:3},((a,i)=>U`<span class="timeout-dot ${t} ${i<e?"active":"spent"}"></span>`));s.push(U`
        <div class="stat-bar stat-bar-timeouts">
          <div class="stat-bar-label">
            <span class="home-val timeout-dots">${e(c,"home")}</span>
            <span class="label-text">${this._t("team.timeouts")}</span>
            <span class="away-val timeout-dots">${e(d,"away")}</span>
          </div>
        </div>
      `)}return 0===s.length?"":U`<div class="stats-row">${s}</div>`}render(){if(!this.hass||!this._config)return U``;const e=this._config.entity,t=this.hass.states[e];if(!t)return U`<ha-card class="empty">${this._t("generic.unknown_entity")}: ${e}</ha-card>`;if(!t.attributes.matches||0===t.attributes.matches.length)return U`<ha-card class="empty">${this._t("generic.no_match")}</ha-card>`;const a=t.attributes.matches[0],i="dark"===ge(this._config),s="in"===a.state,n=Be(a,this._sport()),o=Ge(a,this._sport(),((e,t)=>this._t(e,t))),r=a.venue&&"N/A"!==a.venue?a.venue:"",l=a.venue_city&&"N/A"!==a.venue_city?a.venue_city:"",c=r?l?`${r}, ${l}`:r:"—",d=this._getBroadcast(a),p=parseInt(a.attendance,10),h=!isNaN(p)&&p>0;return U`
      <ha-card class="${s?"live":""}">
        <div class="bg-logos">
          ${a.home_logo?U`<div class="bg-logo home"><img src="${a.home_logo}" alt="" loading="lazy"></div>`:""}
          ${a.away_logo?U`<div class="bg-logo away"><img src="${a.away_logo}" alt="" loading="lazy"></div>`:""}
        </div>
        <div class="hero-bg"></div>

        ${this.showEventToasts&&this._toastVisible?U`
          <div class="event-toast variant-${this._toastVariant}" .innerHTML=${this._toastMessage}></div>
        `:""}

        ${this.hideHeader?"":U`<div class="top-bar">
          <div class="competition">
            <span class="comp-icon">${Me(this._sport())}</span>
            <span class="comp-name">${o||" "}</span>
          </div>
          ${this._renderStatusBadge(a)}
        </div>`}

        <div class="scoreboard">
          <div class="team-side home">
            <div class="team-logo-wrap">
              <img class="team-logo-big" src="${xe(a.home_logo,i)}" onerror="${we(a.home_logo,i)}" alt="${a.home_team}" />
            </div>
            <div class="team-name-big">${a.home_team}</div>
            ${this.hideRecords?"":this._renderRecord(a.home_record)}
            ${this.hideForm?"":this._renderForm(a.home_form)}
            ${s||this.hideTopScorer?"":this._renderTopScorer(a.home_top_scorer)}
          </div>

          <div class="score-center">
            ${n?U`<div class="score-numbers">${a.home_score} <span class="dash">-</span> ${a.away_score}</div>`:U`<div class="score-vs">${this._t("popup.vs")}</div>`}
            ${this._renderClock(a)}
          </div>

          <div class="team-side away">
            <div class="team-logo-wrap">
              <img class="team-logo-big" src="${xe(a.away_logo,i)}" onerror="${we(a.away_logo,i)}" alt="${a.away_team}" />
            </div>
            <div class="team-name-big">${a.away_team}</div>
            ${this.hideRecords?"":this._renderRecord(a.away_record)}
            ${this.hideForm?"":this._renderForm(a.away_form)}
            ${s||this.hideTopScorer?"":this._renderTopScorer(a.away_top_scorer)}
          </div>
        </div>

        ${s?this._renderStatsRow(a):""}

        <div class="meta-row">
          ${this.hideVenue?"":U`<div class="meta-item venue-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
            <span>${c}</span>
          </div>`}
          ${n?U`<button class="info-btn" @click="${()=>this.showDetails(a)}">${this._t("team.details")} ›</button>`:U`
              <div class="meta-item">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                <span>${a.date||""}</span>
              </div>
            `}
        </div>

        ${d||h?U`
          <div class="extras-row">
            ${d?U`
              <div class="extra-chip broadcast">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="13" rx="2"/><polyline points="17 2 12 7 7 2"/></svg>
                <span>${d}</span>
              </div>
            `:""}
            ${h?U`
              <div class="extra-chip attendance">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>
                <span>${p.toLocaleString(de(this.hass,this._config))} ${this._t("team.spectators")}</span>
              </div>
            `:""}
          </div>
        `:""}
      </ha-card>
    `}updated(e){(e.has("showPopup")||e.has("activeMatch"))&&this.renderPopupToBody()}renderPopupToBody(){if(!this.showPopup||!this.activeMatch)return void ve("sports-live-team-popup");const e=this.activeMatch,t=(e,t)=>this._t(e,t),a=this._sport(),i="light"===ge(this._config),s=me("sports-live-team-popup",i,(()=>{this.showPopup=!1})),n=e.home_statistics||{},o=(e,a)=>`\n      <div style="background:var(--p-panel); padding:14px; border-radius:14px;">\n        <div style="font-size:10px; text-transform:uppercase; letter-spacing:0.1em; color:var(--p-sub); font-weight:700; margin-bottom:6px;">${e}</div>\n        <div style="font-size:13px;"><span style="color:var(--p-sub);">${t("team.possession")}:</span> <strong>${a?.possessionPct??"—"}%</strong></div>\n        <div style="font-size:13px;"><span style="color:var(--p-sub);">${t("team.shots")}:</span> <strong>${a?.totalShots??"—"}</strong></div>\n        <div style="font-size:13px;"><span style="color:var(--p-sub);">${t("team.on_target")}:</span> <strong>${a?.shotsOnTarget??"—"}</strong></div>\n        <div style="font-size:13px;"><span style="color:var(--p-sub);">${t("team.fouls")}:</span> <strong>${a?.foulsCommitted??"—"}</strong></div>\n      </div>`,r=null!=n.possessionPct||null!=n.totalShots||null!=n.shotsOnTarget?`\n        <div style="display:grid; grid-template-columns:1fr 1fr; gap:14px; margin-bottom:18px;">\n          ${o(e.home_team,e.home_statistics)}\n          ${o(e.away_team,e.away_statistics)}\n        </div>`:"";s.innerHTML=`\n      <div style="background:var(--p-bg);padding:24px;border-radius:20px;width:90%;max-width:560px;max-height:85vh;overflow-y:auto;border:1px solid var(--p-border);box-shadow:0 24px 64px rgba(0,0,0,0.6);margin:auto;color:var(--p-text);font-family:-apple-system,BlinkMacSystemFont,'SF Pro Display',sans-serif;">\n        <h3 style="margin:0 0 20px;font-size:22px;font-weight:800;letter-spacing:-0.02em;background:linear-gradient(135deg,#6366f1,#ec4899);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;">${fe(t("popup.match_details"))}</h3>\n        <div style="display:flex;justify-content:center;align-items:center;gap:18px;margin-bottom:24px;">\n          <img style="width:72px;height:72px;object-fit:contain;filter:drop-shadow(0 4px 12px rgba(0,0,0,0.4));" src="${fe(xe(e.home_logo,!i))}" onerror="${we(e.home_logo,!i)}" alt="${fe(e.home_team)}" />\n          <div style="text-align:center;">\n            <div style="font-size:42px;font-weight:900;letter-spacing:-0.04em;line-height:1;">${fe(e.home_score??"-")} <span style="opacity:0.4;">-</span> ${fe(e.away_score??"-")}</div>\n            <div style="font-size:12px;color:var(--p-sub);margin-top:8px;font-weight:600;">${fe(this._gameTime(e,{long:!0})||e.date||"")}</div>\n          </div>\n          <img style="width:72px;height:72px;object-fit:contain;filter:drop-shadow(0 4px 12px rgba(0,0,0,0.4));" src="${fe(xe(e.away_logo,!i))}" onerror="${we(e.away_logo,!i)}" alt="${fe(e.away_team)}" />\n        </div>\n        ${r}\n        <div id="team-events-container"></div>\n        <button id="popup-close-btn" style="background:linear-gradient(135deg,#6366f1,#ec4899);color:white;padding:12px 20px;border:none;border-radius:12px;cursor:pointer;margin-top:20px;font-weight:800;width:100%;font-size:14px;">${fe(t("generic.close"))}</button>\n      </div>\n    `;const l=s.querySelector("#popup-close-btn");l&&(l.onclick=()=>{this.showPopup=!1});const c=s.querySelector("#team-events-container"),{goals:d,yellowCards:p,redCards:h,tries:g,conversions:u,penaltyGoals:f,dropGoals:m}=this.separateEvents(e.match_details||[]),v=(e,t,a)=>t.length?`<div style="margin-bottom:14px; padding:14px; background:${a.bg}; border-left:3px solid ${a.border}; border-radius:10px;">\n        <h5 style="margin:0 0 8px; font-size:12px; text-transform:uppercase; letter-spacing:0.08em; color:${a.border}; font-weight:800;">${fe(e)}</h5>\n        <ul style="margin:0; padding-left:18px; font-size:13px; color:var(--p-text);">${t.map((e=>`<li style="margin:4px 0;">${fe(e)}</li>`)).join("")}</ul>\n      </div>`:"";let b="";b+=v(t("event.goal"),d,{bg:"rgba(99,102,241,0.1)",border:"#6366f1"}),b+=v(t("event.yellow_card"),p,{bg:"rgba(245,158,11,0.1)",border:"#f59e0b"}),b+=v(t("event.red_card"),h,{bg:"rgba(239,68,68,0.1)",border:"#ef4444"}),b+=v(t("event.try"),g,{bg:"rgba(16,185,129,0.1)",border:"#10b981"}),b+=v(t("event.conversion"),u,{bg:"rgba(16,185,129,0.07)",border:"#34d399"}),b+=v(t("event.penalty_goal"),f,{bg:"rgba(251,191,36,0.1)",border:"#fbbf24"}),b+=v(t("event.drop_goal"),m,{bg:"rgba(99,102,241,0.07)",border:"#818cf8"});const _=e.scoring_plays||[];if(_.length){const e=_.slice().reverse().slice(0,12).map((e=>`\n        <li style="display:grid; grid-template-columns:auto 1fr auto; gap:10px; align-items:start; padding:5px 0; border-bottom:1px solid var(--p-border); font-size:12px;">\n          <span style="font-weight:700; color:var(--p-sub); font-variant-numeric:tabular-nums; white-space:nowrap;">${fe([e.period,e.clock].filter(Boolean).join(" "))}</span>\n          <span style="color:var(--p-text);">${fe(e.text||"")}</span>\n          <span style="font-weight:800; color:var(--p-text); white-space:nowrap; font-variant-numeric:tabular-nums;">${fe(String(e.home_score??""))}-${fe(String(e.away_score??""))}</span>\n        </li>`)).join("");b+=`<div style="margin-bottom:14px; padding:14px; background:rgba(99,102,241,0.1); border-left:3px solid #6366f1; border-radius:10px;">\n        <h5 style="margin:0 0 8px; font-size:12px; text-transform:uppercase; letter-spacing:0.08em; color:#818cf8; font-weight:800;">${fe(t("popup.scoring_plays"))}</h5>\n        <ul style="margin:0; padding:0; list-style:none;">${e}</ul>\n      </div>`}const x=e.stat_leaders||[];if(x.length){const e=e=>`\n        <div style="flex:1; min-width:0;">\n          <div style="font-size:10px; text-transform:uppercase; letter-spacing:0.08em; color:var(--p-sub); font-weight:800; margin-bottom:6px;">${fe(e.team_name||"")}</div>\n          ${(e.categories||[]).slice(0,4).map((e=>`<div style="font-size:12px; color:var(--p-text); margin:3px 0;"><span style="color:var(--p-sub);">${fe(e.display_name)}:</span> ${fe(e.short_name||e.athlete)} <strong>${fe(String(e.value))}</strong></div>`)).join("")}\n        </div>`;b+=`<div style="margin-bottom:14px; padding:14px; background:rgba(251,191,36,0.08); border-left:3px solid #fbbf24; border-radius:10px;">\n        <h5 style="margin:0 0 10px; font-size:12px; text-transform:uppercase; letter-spacing:0.08em; color:#fbbf24; font-weight:800;">${fe(t("popup.stat_leaders"))}</h5>\n        <div style="display:flex; gap:16px;">${x.slice(0,2).map(e).join("")}</div>\n      </div>`}const y=e.lineup_home||[],w=e.lineup_away||[];if(y.length||w.length){const a=e.formation_home||"",i=e.formation_away||"",s=(e,t,a)=>{const i=(e||[]).filter((e=>e.starter));return i.length?`<div style="margin-bottom:8px;">\n          <div style="display:flex; justify-content:space-between; align-items:baseline; margin-bottom:6px;">\n            <span style="font-size:12px; font-weight:800; color:var(--p-text);">${fe(a)}</span>\n            ${t?`<span style="font-size:10px; font-weight:700; color:#6366f1; letter-spacing:0.1em;">${fe(t)}</span>`:""}\n          </div>\n          <div style="font-size:12px; color:var(--p-text); line-height:1.7;">\n            ${i.map((e=>`<span style="display:inline-block; padding:2px 8px; background:var(--p-panel); border-radius:6px; margin:2px;">${e.jersey?`<strong style="color:#fbbf24;">${fe(String(e.jersey))}</strong> `:""}${fe(e.short_name||e.name)}</span>`)).join("")}\n          </div>\n        </div>`:""};b+=`<div style="margin-bottom:14px; padding:14px; background:rgba(16,185,129,0.08); border-left:3px solid #10b981; border-radius:10px;">\n        <h5 style="margin:0 0 10px; font-size:12px; text-transform:uppercase; letter-spacing:0.08em; color:#10b981; font-weight:800;">${fe(t("popup.lineups"))}</h5>\n        ${s(y,a,e.home_team)}\n        ${s(w,i,e.away_team)}\n      </div>`}const $=e.key_events||[];if($.length){const e=e=>{const t=(e.type_text||"").toLowerCase();return it(e,a)||(t.includes("halftime")?"⏸":t.includes("kickoff")?"▶":t.includes("end")?"🏁":"·")};b+=`<div style="margin-bottom:14px; padding:14px; background:rgba(251,191,36,0.08); border-left:3px solid #fbbf24; border-radius:10px;">\n        <h5 style="margin:0 0 10px; font-size:12px; text-transform:uppercase; letter-spacing:0.08em; color:#fbbf24; font-weight:800;">${fe(t("popup.timeline"))}</h5>\n        <ul style="margin:0; padding:0; list-style:none;">\n          ${$.map((i=>`<li style="display:grid; grid-template-columns:36px 24px 1fr; gap:8px; align-items:start; padding:5px 0; border-bottom:1px solid rgba(255,255,255,0.04); font-size:12px; color:var(--p-text);">\n            <span style="text-align:right; font-weight:700; color:var(--p-sub); font-variant-numeric:tabular-nums;">${fe(i.clock||"")}</span>\n            <span style="text-align:center;">${e(i)}</span>\n            <span><strong style="color:var(--p-text);">${fe((i.athletes||[]).filter(Boolean).join(", ")||i.type_text||"")}</strong>${i.team?`<br><span style="color:var(--p-sub); font-size:11px;">${fe(i.team+(e=>"rugby"===a&&Ze(e.type_text)?` · ${t(at(Ze(e.type_text)))}`:"")(i))}</span>`:""}</span>\n          </li>`)).join("")}\n        </ul>\n      </div>`}const k=e.head_to_head||[];k.length&&(b+=`<div style="margin-bottom:14px; padding:14px; background:rgba(99,102,241,0.08); border-left:3px solid #6366f1; border-radius:10px;">\n        <h5 style="margin:0 0 10px; font-size:12px; text-transform:uppercase; letter-spacing:0.08em; color:#6366f1; font-weight:800;">${fe(t("popup.h2h"))} (${k.length})</h5>\n        <ul style="margin:0; padding:0; list-style:none;">\n          ${k.slice(0,8).map((e=>{const t=e.date?new Date(e.date).toLocaleDateString(de(this.hass,this._config)):"";return`<li style="display:flex; justify-content:space-between; padding:5px 0; border-bottom:1px solid rgba(255,255,255,0.04); font-size:12px; color:var(--p-text);">\n              <span>${fe(e.home_team)} <strong>${fe(String(e.home_score??"-"))}</strong> - <strong>${fe(String(e.away_score??"-"))}</strong> ${fe(e.away_team)}</span>\n              <span style="color:var(--p-sub);">${fe(t)}</span>\n            </li>`})).join("")}\n        </ul>\n      </div>`),c.innerHTML=b||Oe(a)?b:`<p style="text-align:center; color:var(--p-sub); font-size:13px;">${fe(t("popup.no_events"))}</p>`}static get styles(){return[he,n`
      :host {
        --cl-accent: #6366f1;
        --cl-accent-2: #ec4899;
        --cl-live: #ef4444;
        --cl-live-glow: rgba(239,68,68,0.5);
        --cl-green: #10b981;
        --cl-gold: #fbbf24;
        --cl-gold-text: #fde047;
        --cl-card-2: rgba(255,255,255,0.05);
        --cl-divider: rgba(255,255,255,0.08);
        --cl-glass-border: rgba(255,255,255,0.08);
      }

      ha-card {
        position: relative;
        overflow: hidden;
        border-radius: 20px;
        padding: 0;
        box-shadow: 0 4px 24px rgba(0,0,0,0.15);
        background: var(--cl-bg);
        color: var(--cl-text);
      }
      ha-card.empty {
        padding: 24px;
        text-align: center;
        color: var(--cl-text-2);
      }

      .bg-logos {
        position: absolute;
        inset: 0;
        display: flex;
        justify-content: space-between;
        align-items: center;
        pointer-events: none;
        overflow: hidden;
        z-index: 0;
      }
      .bg-logo {
        width: 60%;
        height: 140%;
        display: flex;
        align-items: center;
        opacity: 0.09;
      }
      .bg-logo.home {
        justify-content: flex-start;
        transform: translateX(-30%);
      }
      .bg-logo.away {
        justify-content: flex-end;
        transform: translateX(30%);
      }
      .bg-logo img {
        width: 100%;
        object-fit: contain;
      }

      .hero-bg {
        position: absolute;
        inset: 0;
        background:
          radial-gradient(ellipse at 0% 0%, rgba(99,102,241,0.20), transparent 50%),
          radial-gradient(ellipse at 100% 100%, rgba(236,72,153,0.20), transparent 50%);
        pointer-events: none;
        z-index: 1;
      }
      ha-card.live .hero-bg {
        background:
          radial-gradient(ellipse at 0% 0%, rgba(239,68,68,0.25), transparent 50%),
          radial-gradient(ellipse at 100% 100%, rgba(251,191,36,0.20), transparent 50%);
        animation: hero-pulse 3s ease-in-out infinite;
      }
      @keyframes hero-pulse {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.6; }
      }

      .top-bar, .scoreboard, .stats-row, .meta-row {
        position: relative;
        z-index: 2;
      }

      .top-bar {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 14px 18px;
        border-bottom: 1px solid var(--cl-divider);
      }
      .competition {
        display: flex;
        align-items: center;
        gap: 10px;
        font-size: 12px;
        font-weight: 700;
        color: var(--cl-text);
        letter-spacing: -0.01em;
        min-width: 0;
      }
      .comp-icon {
        flex-shrink: 0;
        width: 24px; height: 24px;
        border-radius: 8px;
        background: linear-gradient(135deg, var(--cl-accent), var(--cl-accent-2));
        display: flex; align-items: center; justify-content: center;
        font-size: 12px;
        box-shadow: 0 2px 8px rgba(99,102,241,0.4);
      }
      .comp-name {
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .status-badge {
        flex-shrink: 0;
        padding: 5px 11px;
        border-radius: 999px;
        font-size: 10px;
        font-weight: 800;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        display: inline-flex;
        align-items: center;
        gap: 6px;
      }
      .status-badge.live {
        background: linear-gradient(135deg, var(--cl-live), #f97316);
        color: white;
        box-shadow: 0 4px 16px var(--cl-live-glow);
        animation: badge-pulse 2s ease-in-out infinite;
      }
      .status-badge.live .dot {
        width: 6px; height: 6px; border-radius: 50%; background: white;
        animation: pulse-dot 1.2s ease-in-out infinite;
      }
      .status-badge.finished {
        background: linear-gradient(135deg, var(--cl-green), #059669);
        color: white;
      }
      .status-badge.scheduled {
        background: var(--cl-card-2);
        border: 1px solid var(--cl-glass-border);
        color: var(--cl-text);
      }
      @keyframes badge-pulse {
        0%, 100% { box-shadow: 0 4px 16px var(--cl-live-glow); }
        50% { box-shadow: 0 4px 24px var(--cl-live-glow), 0 0 32px var(--cl-live-glow); }
      }
      @keyframes pulse-dot {
        0%, 100% { opacity: 1; transform: scale(1); }
        50% { opacity: 0.3; transform: scale(0.7); }
      }

      .scoreboard {
        display: grid;
        grid-template-columns: 1fr auto 1fr;
        align-items: center;
        gap: 10px;
        padding: 28px 18px 22px;
      }
      .team-side {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 12px;
        text-align: center;
        min-width: 0;
      }
      .team-logo-wrap {
        position: relative;
        width: 80px; height: 80px;
        display: flex; align-items: center; justify-content: center;
      }
      .team-logo-wrap::before {
        content: '';
        position: absolute;
        inset: -8px;
        background: radial-gradient(circle, rgba(99,102,241,0.22), transparent 70%);
        border-radius: 50%;
        animation: logo-glow 4s ease-in-out infinite;
      }
      .team-logo-big {
        position: relative;
        width: 72px; height: 72px;
        object-fit: contain;
        filter: drop-shadow(0 6px 16px rgba(0,0,0,0.25));
        transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
      }
      .team-side:hover .team-logo-big { transform: scale(1.1) rotate(-3deg); }
      @keyframes logo-glow {
        0%, 100% { opacity: 0.6; transform: scale(1); }
        50% { opacity: 1; transform: scale(1.15); }
      }
      .team-name-big {
        font-size: 13px;
        font-weight: 700;
        line-height: 1.2;
        max-width: 110px;
        letter-spacing: -0.01em;
        color: var(--cl-text);
      }
      .form-pills {
        display: flex; gap: 3px;
        padding: 3px 7px;
        background: var(--cl-card-2);
        border: 1px solid var(--cl-glass-border);
        border-radius: 999px;
      }
      .record {
        display: flex; gap: 4px;
        font-size: 9px;
        font-weight: 800;
        letter-spacing: 0.04em;
      }
      .record .rec {
        padding: 2px 6px;
        border-radius: 4px;
        font-variant-numeric: tabular-nums;
      }
      .record .rec-w { background: rgba(16,185,129,0.18); color: var(--cl-green); }
      .record .rec-d { background: rgba(245,158,11,0.18); color: #f59e0b; }
      .record .rec-l { background: rgba(239,68,68,0.18); color: var(--cl-live); }
      .top-scorer {
        display: inline-flex;
        flex-direction: column;
        align-items: stretch;
        gap: 4px;
        padding: 5px 9px 6px;
        background: var(--cl-card-2);
        border: 1px solid var(--cl-glass-border);
        border-radius: 10px;
        font-size: 10px;
        font-weight: 700;
        color: var(--cl-text-2);
        max-width: 150px;
      }
      .top-scorer .ts-label {
        font-size: 8px;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.08em;
        color: var(--cl-gold);
        text-align: center;
        line-height: 1;
      }
      .top-scorer .ts-row {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
      }
      .top-scorer .ts-name {
        max-width: 90px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        color: var(--cl-text);
        font-size: 11px;
        font-weight: 700;
      }
      .top-scorer .ts-val {
        display: inline-flex;
        align-items: baseline;
        gap: 1px;
        color: var(--cl-gold);
        font-weight: 800;
        font-variant-numeric: tabular-nums;
        font-size: 12px;
      }
      .top-scorer .ts-unit {
        font-size: 9px;
        opacity: 0.85;
      }
      .form-pill {
        width: 14px; height: 14px;
        border-radius: 4px;
        font-size: 8px;
        font-weight: 800;
        color: white;
        display: flex; align-items: center; justify-content: center;
      }
      .form-pill.W { background: linear-gradient(135deg, #10b981, #059669); }
      .form-pill.L { background: linear-gradient(135deg, #ef4444, #dc2626); }
      .form-pill.D { background: linear-gradient(135deg, #f59e0b, #d97706); }

      .score-center {
        display: flex; flex-direction: column;
        align-items: center; gap: 8px;
        padding: 0 4px;
      }
      .score-numbers {
        font-size: 48px;
        font-weight: 900;
        letter-spacing: -0.04em;
        font-variant-numeric: tabular-nums;
        line-height: 0.95;
        background: linear-gradient(180deg, var(--cl-text) 30%, var(--cl-accent));
        -webkit-background-clip: text;
        background-clip: text;
        -webkit-text-fill-color: transparent;
        animation: score-pop 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) backwards;
      }
      .score-numbers .dash {
        opacity: 0.4;
        font-weight: 700;
        margin: 0 4px;
      }
      /* score_size: big / huge — ingrandisce il punteggio */
      :host([data-score="big"]) .score-numbers { font-size: 68px; }
      :host([data-score="huge"]) .score-numbers { font-size: 92px; }
      :host([data-score="big"]) .score-vs { font-size: 38px; }
      :host([data-score="huge"]) .score-vs { font-size: 48px; }
      .score-vs {
        font-size: 30px;
        font-weight: 800;
        letter-spacing: 0.08em;
        color: var(--cl-text-2);
        opacity: 0.6;
      }
      @keyframes score-pop {
        0% { opacity: 0; transform: scale(0.5); }
        70% { transform: scale(1.1); }
        100% { opacity: 1; transform: scale(1); }
      }
      .clock {
        font-size: 11px;
        font-weight: 700;
        font-variant-numeric: tabular-nums;
        display: inline-flex; align-items: center; gap: 5px;
        padding: 4px 10px;
        border-radius: 999px;
        color: var(--cl-live);
        background: rgba(239,68,68,0.12);
      }
      .clock .dot {
        width: 5px; height: 5px;
        border-radius: 50%;
        background: currentColor;
        animation: pulse-dot 1.4s ease-in-out infinite;
      }
      .clock.upcoming {
        color: var(--cl-accent);
        background: rgba(99,102,241,0.12);
      }
      .clock.upcoming .dot, .clock.finished .dot { animation: none; }
      .clock.finished {
        color: var(--cl-green);
        background: rgba(16,185,129,0.12);
      }

      .stats-row {
        padding: 0 18px 18px;
        display: flex; flex-direction: column; gap: 10px;
      }
      .stat-bar { display: flex; flex-direction: column; gap: 4px; }
      .stat-bar-label {
        display: flex; justify-content: space-between;
        font-size: 11px; font-weight: 700;
      }
      .stat-bar-label .home-val { color: var(--cl-accent); }
      .stat-bar-label .away-val { color: var(--cl-accent-2); }
      .stat-bar-label .label-text {
        text-transform: uppercase;
        letter-spacing: 0.1em;
        font-size: 9px;
        color: var(--cl-text-2);
      }
      .stat-bar-track {
        height: 6px;
        background: var(--cl-card-2);
        border-radius: 999px;
        overflow: hidden;
        display: flex;
      }
      .stat-bar-home {
        height: 100%;
        background: linear-gradient(90deg, var(--cl-accent), var(--cl-accent));
        border-radius: 999px 0 0 999px;
        transition: width 0.8s cubic-bezier(0.16, 1, 0.3, 1);
      }
      .stat-bar-away {
        height: 100%;
        background: linear-gradient(90deg, var(--cl-accent-2), var(--cl-accent-2));
        margin-left: auto;
        border-radius: 0 999px 999px 0;
        transition: width 0.8s cubic-bezier(0.16, 1, 0.3, 1);
      }

      .stat-bar-timeouts .stat-bar-label {
        align-items: center;
      }
      .timeout-dots {
        display: flex;
        align-items: center;
        gap: 4px;
        min-width: 0;
      }
      .timeout-dot {
        display: inline-block;
        width: 9px;
        height: 9px;
        border-radius: 50%;
        flex-shrink: 0;
      }
      .timeout-dot.home.active { background: var(--cl-accent); box-shadow: 0 0 5px var(--cl-accent); }
      .timeout-dot.away.active { background: var(--cl-accent-2); box-shadow: 0 0 5px var(--cl-accent-2); }
      .timeout-dot.spent { background: var(--cl-card-2); border: 1px solid var(--cl-glass-border); }

      .meta-row {
        display: flex; justify-content: space-between;
        align-items: center;
        gap: 12px;
        padding: 12px 18px;
        border-top: 1px solid var(--cl-divider);
        background: var(--cl-card-2);
      }
      .venue-item { min-width: 0; }
      .venue-item span {
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .extras-row {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        padding: 8px 18px 12px;
        background: var(--cl-card-2);
        position: relative;
        z-index: 2;
      }
      .extra-chip {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 4px 10px;
        background: rgba(99,102,241,0.12);
        border: 1px solid rgba(99,102,241,0.25);
        border-radius: 999px;
        font-size: 11px;
        font-weight: 700;
        color: var(--cl-accent);
      }
      .extra-chip svg { width: 12px; height: 12px; }
      .extra-chip.broadcast {
        background: rgba(99,102,241,0.12);
        border-color: rgba(99,102,241,0.3);
        color: var(--cl-accent);
      }
      .extra-chip.attendance {
        background: rgba(16,185,129,0.12);
        border-color: rgba(16,185,129,0.3);
        color: var(--cl-green);
      }
      .meta-item {
        display: flex; align-items: center; gap: 6px;
        color: var(--cl-text-2);
        font-size: 11px;
        font-weight: 600;
      }
      .meta-item svg { width: 14px; height: 14px; opacity: 0.7; }
      .info-btn {
        background: linear-gradient(135deg, var(--cl-accent), var(--cl-accent-2));
        color: white;
        border: none;
        padding: 7px 14px;
        border-radius: 999px;
        font-size: 11px;
        font-weight: 800;
        letter-spacing: 0.04em;
        cursor: pointer;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        box-shadow: 0 4px 12px rgba(99,102,241,0.4);
      }
      .info-btn:hover {
        transform: translateY(-1px) scale(1.04);
        box-shadow: 0 8px 20px rgba(99,102,241,0.6);
      }

      /* Toast */
      .event-toast {
        position: absolute;
        top: 12px;
        left: 50%;
        transform: translateX(-50%);
        background: var(--cl-toast-bg);
        color: #ffffff;
        padding: 10px 18px;
        border-radius: 14px;
        font-size: 13px;
        font-weight: 800;
        z-index: 100;
        animation: toast-bounce 4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        pointer-events: none;
        max-width: 90%;
        text-align: center;
        letter-spacing: -0.01em;
        text-shadow: 0 1px 2px rgba(0,0,0,0.8);
      }
      .event-toast.variant-goal {
        box-shadow:
          0 0 0 2px var(--cl-gold),
          0 0 0 4px rgba(251, 191, 36, 0.3),
          0 12px 40px rgba(0, 0, 0, 0.7),
          0 0 60px rgba(251, 191, 36, 0.4);
      }
      .event-toast.variant-goal strong { color: var(--cl-gold-text); }
      .event-toast.variant-yellow {
        box-shadow:
          0 0 0 2px #f59e0b,
          0 0 0 4px rgba(245, 158, 11, 0.3),
          0 12px 40px rgba(0, 0, 0, 0.7);
      }
      .event-toast.variant-yellow strong { color: #fbbf24; }
      .event-toast.variant-red {
        box-shadow:
          0 0 0 2px var(--cl-live),
          0 0 0 4px rgba(239, 68, 68, 0.3),
          0 12px 40px rgba(0, 0, 0, 0.7);
      }
      .event-toast.variant-red strong { color: #fca5a5; }
      @keyframes toast-bounce {
        0%   { opacity: 0; transform: translate(-50%, -20px) scale(0.7); }
        8%   { opacity: 1; transform: translate(-50%, 0) scale(1.08); }
        14%  { transform: translate(-50%, 0) scale(1); }
        90%  { opacity: 1; transform: translate(-50%, 0) scale(1); }
        100% { opacity: 0; transform: translate(-50%, -10px) scale(0.95); }
      }

      /* Goal celebration */
      ha-card.goal-flash {
        animation: card-goal-flash 1.6s cubic-bezier(0.16, 1, 0.3, 1);
      }
      @keyframes card-goal-flash {
        0%   { box-shadow: 0 4px 24px rgba(0,0,0,0.15); }
        20%  { box-shadow: 0 0 0 4px var(--cl-accent), 0 0 60px 20px var(--cl-accent), 0 4px 24px rgba(0,0,0,0.15); }
        50%  { box-shadow: 0 0 0 2px var(--cl-accent-2), 0 0 40px 10px var(--cl-accent-2), 0 4px 24px rgba(0,0,0,0.15); }
        100% { box-shadow: 0 4px 24px rgba(0,0,0,0.15); }
      }
      .score-numbers.goal-scored {
        animation: score-goal-pop 1.2s cubic-bezier(0.34, 1.56, 0.64, 1);
      }
      @keyframes score-goal-pop {
        0%   { transform: scale(1); }
        20%  { transform: scale(1.4); filter: drop-shadow(0 0 30px var(--cl-accent)); }
        40%  { transform: scale(0.95); }
        60%  { transform: scale(1.15); }
        100% { transform: scale(1); }
      }
      .team-logo-big.scorer-bounce {
        animation: scorer-bounce 1.2s cubic-bezier(0.34, 1.56, 0.64, 1);
      }
      @keyframes scorer-bounce {
        0%   { transform: scale(1) rotate(0deg); }
        25%  { transform: scale(1.3) rotate(-15deg); }
        50%  { transform: scale(1.1) rotate(10deg); }
        75%  { transform: scale(1.2) rotate(-5deg); }
        100% { transform: scale(1) rotate(0deg); }
      }
      .goal-banner {
        position: absolute;
        inset: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        pointer-events: none;
        z-index: 50;
        overflow: hidden;
      }
      .goal-banner::before {
        content: '';
        position: absolute;
        inset: 0;
        background: radial-gradient(ellipse at center, var(--cl-overlay-strong) 0%, var(--cl-overlay-soft) 40%, transparent 70%);
        animation: banner-backdrop 1.6s ease-out forwards;
      }
      @keyframes banner-backdrop {
        0%   { opacity: 0; }
        20%  { opacity: 1; }
        80%  { opacity: 1; }
        100% { opacity: 0; }
      }
      .goal-banner-text {
        position: relative;
        font-size: 84px;
        font-weight: 900;
        letter-spacing: -0.06em;
        color: var(--cl-gold-text);
        -webkit-text-stroke: 2px #1a0f00;
        text-shadow:
          0 0 24px rgba(251, 191, 36, 1),
          0 0 48px rgba(251, 191, 36, 0.7),
          0 6px 0 #b45309,
          0 8px 24px rgba(0, 0, 0, 0.6);
        animation: goal-text-blast 1.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        transform-origin: center;
      }
      @keyframes goal-text-blast {
        0%   { opacity: 0; transform: scale(0.3) rotate(-8deg); }
        20%  { opacity: 1; transform: scale(1.15) rotate(-3deg); }
        40%  { transform: scale(0.95) rotate(2deg); }
        60%  { transform: scale(1.05) rotate(0deg); }
        80%  { opacity: 1; transform: scale(1) rotate(0deg); }
        100% { opacity: 0; transform: scale(1.3) rotate(0deg); }
      }
      .goal-flash-overlay {
        position: absolute;
        inset: 0;
        background: radial-gradient(circle at center, rgba(251,191,36,0.25), transparent 70%);
        pointer-events: none;
        z-index: 49;
        animation: flash-overlay 1s ease-out forwards;
      }
      @keyframes flash-overlay {
        0%   { opacity: 0; }
        20%  { opacity: 1; }
        100% { opacity: 0; }
      }
      .confetti {
        position: absolute;
        top: 20px; left: 50%;
        width: 8px; height: 8px;
        pointer-events: none;
        z-index: 99;
        animation: confetti-fly 1.8s ease-out forwards;
      }
      @keyframes confetti-fly {
        0% {
          transform: translate(-50%, 0) rotate(0deg);
          opacity: 1;
        }
        100% {
          transform: translate(calc(-50% + var(--dx)), var(--dy)) rotate(720deg);
          opacity: 0;
        }
      }
    `]}}),window.customCards=window.customCards||[],window.customCards.push({type:"sports-live-team",name:"Sports Live Team",description:"Next match and live score for a tracked team."}),customElements.define("sports-live-team-editor",class extends oe{static get properties(){return{_config:{type:Object},hass:{type:Object},entities:{type:Array}}}constructor(){super(),this.entities=[]}static get styles(){return n`
      .card-config {
        display: flex;
        flex-direction: column;
        gap: 16px;
      }
      .option {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
      }
      label {
        font-size: 14px;
        color: var(--primary-text-color);
      }
      .field-label {
        display: block;
        font-size: 12px;
        color: var(--secondary-text-color);
        margin-bottom: 4px;
        font-weight: 600;
      }
      select {
        width: 100%;
        padding: 10px 12px;
        font-size: 14px;
        border-radius: 8px;
        border: 1px solid var(--divider-color, rgba(0,0,0,0.12));
        background: var(--card-background-color, #fff);
        color: var(--primary-text-color, #000);
        box-sizing: border-box;
      }
      select:focus {
        outline: 2px solid var(--primary-color, #03a9f4);
        outline-offset: -1px;
      }
      h3 {
        margin: 8px 0 0;
        font-size: 13px;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        color: var(--secondary-text-color);
      }
    `}setConfig(e){if(!e)throw new Error("Invalid configuration");this._config={...e}}get config(){return this._config}updated(e){e.has("hass")&&this._fetchEntities()}_fireConfigChanged(e){this._config=e,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0})),this.requestUpdate()}_entityChanged(e){if(!this._config)return;const t=e.detail.value;t!==this._config.entity&&this._fireConfigChanged({...this._config,entity:t})}_switchChanged(e){if(!this._config)return;const t=e.target;if(!t.dataset||!t.dataset.configValue)return;const a=t.dataset.configValue,i=t.checked;this._config[a]!==i&&this._fireConfigChanged({...this._config,[a]:i})}_selectChanged(e){if(!this._config)return;const t=e.target;if(!t.dataset||!t.dataset.configValue)return;const a=t.dataset.configValue,i=t.value;this._config[a]!==i&&this._fireConfigChanged({...this._config,[a]:i})}_fetchEntities(){this.hass&&(this.entities=Object.keys(this.hass.states).filter((e=>{if(!e.startsWith("sensor."))return!1;const t=this.hass.states[e]?.attributes;return void 0!==t?.sport&&"next_match"in t})).sort())}render(){if(!this._config||!this.hass)return U``;const e=this._config.entity||"";return e&&this.entities.includes(e),U`
      <div class="card-config">
        <h3>Sensor</h3>
        <div>
          <label class="field-label">Entity</label>
          <ha-entity-picker
            .hass=${this.hass}
            .value=${e}
            .includeEntities=${this.entities}
            @value-changed=${this._entityChanged}
            allow-custom-entity
          ></ha-entity-picker>
        </div>

        <h3>Settings</h3>
        <div class="option">
          <label>Hide Header</label>
          <ha-switch
            .checked=${!0===this._config.hide_header}
            data-config-value="hide_header"
            @change=${this._switchChanged}
          ></ha-switch>
        </div>
        <div class="option">
          <label>Show Event Toasts (in-card)</label>
          <ha-switch
            .checked=${!0===this._config.show_event_toasts}
            data-config-value="show_event_toasts"
            @change=${this._switchChanged}
          ></ha-switch>
        </div>
        <div class="option">
          <label>Hide Venue</label>
          <ha-switch
            .checked=${!0===this._config.hide_venue}
            data-config-value="hide_venue"
            @change=${this._switchChanged}
          ></ha-switch>
        </div>
        <div class="option">
          <label>Hide Form Badges</label>
          <ha-switch
            .checked=${!0===this._config.hide_form}
            data-config-value="hide_form"
            @change=${this._switchChanged}
          ></ha-switch>
        </div>
        <div class="option">
          <label>Hide W/D/L Records</label>
          <ha-switch
            .checked=${!0===this._config.hide_records}
            data-config-value="hide_records"
            @change=${this._switchChanged}
          ></ha-switch>
        </div>
        <div class="option">
          <label>Hide Top Scorer</label>
          <ha-switch
            .checked=${!0===this._config.hide_top_scorer}
            data-config-value="hide_top_scorer"
            @change=${this._switchChanged}
          ></ha-switch>
        </div>
        <div>
          <label class="field-label">TV Broadcast Region</label>
          <select data-config-value="broadcast_region" @change=${this._selectChanged}>
            <option value="uk" ?selected=${"uk"===(this._config.broadcast_region||"uk")}>UK (default)</option>
            <option value="us" ?selected=${"us"===this._config.broadcast_region}>US</option>
            <option value="both" ?selected=${"both"===this._config.broadcast_region}>Both</option>
          </select>
        </div>
        <div>
          <label class="field-label">Skin</label>
          <select data-config-value="skin" @change=${this._selectChanged}>
            <option value="dark" ?selected=${"dark"===(this._config.skin||"dark")}>Dark</option>
            <option value="light" ?selected=${"light"===this._config.skin}>Light</option>
          </select>
        </div>
        <div>
          <label class="field-label">Score Size</label>
          <select data-config-value="score_size" @change=${this._selectChanged}>
            <option value="normal" ?selected=${"normal"===(this._config.score_size||"normal")}>Normal</option>
            <option value="big" ?selected=${"big"===this._config.score_size}>Big</option>
            <option value="huge" ?selected=${"huge"===this._config.score_size}>Huge</option>
          </select>
        </div>
        <div>
          <label class="field-label">Language</label>
          <select data-config-value="language" @change=${this._selectChanged}>
            <option value="" ?selected=${!this._config.language}>Auto (HA locale)</option>
            <option value="en" ?selected=${"en"===this._config.language}>English</option>
            <option value="it" ?selected=${"it"===this._config.language}>Italiano</option>
            <option value="fr" ?selected=${"fr"===this._config.language}>Français</option>
            <option value="es" ?selected=${"es"===this._config.language}>Español</option>
            <option value="nl" ?selected=${"nl"===this._config.language}>Nederlands</option>
          </select>
        </div>
      </div>
    `}}),customElements.define("sports-live-news",class extends oe{static get properties(){return{hass:{},_config:{}}}setConfig(e){if(!e.entity)throw new Error("Entity required");this._config=e,ue(this,e),this.maxArticles=e.max_articles?e.max_articles:5,this.hideHeader=!0===e.hide_header,this.hideImages=!0===e.hide_images,this.hideDescription=!0===e.hide_description}_t(e,t){return pe(e,de(this.hass,this._config),t)}getCardSize(){return 4}static getConfigElement(){return document.createElement("sports-live-news-editor")}static getStubConfig(){return{entity:"",max_articles:5,hide_header:!1,hide_images:!1}}_formatDate(e){if(!e)return"";try{const t=new Date(e),a=(new Date-t)/1e3;if(a<60)return this._t("time.now");if(a<3600)return this._t("time.n_min_ago",{n:Math.floor(a/60)});if(a<86400)return this._t("time.n_h_ago",{n:Math.floor(a/3600)});if(a<604800)return this._t("time.n_d_ago",{n:Math.floor(a/86400)});const i=this._t("month."+(t.getMonth()+1));return`${t.getDate()} ${i}`}catch(e){return""}}_openLink(e){e&&window.open(e,"_blank","noopener,noreferrer")}render(){if(!this.hass||!this._config)return U``;const e=this.hass.states[this._config.entity];if(!e)return U`<ha-card class="empty">${this._t("generic.unknown_entity")}: ${this._config.entity}</ha-card>`;const t=(e.attributes.articles||[]).slice(0,this.maxArticles);return 0===t.length?U`<ha-card class="empty">${this._t("news.empty")}</ha-card>`:U`
      <ha-card>
        <div class="hero-bg"></div>
        ${this.hideHeader?"":U`
          <div class="news-header">
            <div class="header-icon">📰</div>
            <div class="header-text">
              <div class="title">${this._t("card.news")}</div>
              <div class="subtitle">${e.state}</div>
            </div>
          </div>
        `}
        <div class="news-list">
          ${t.map((e=>U`
            <article class="news-item ${this.hideImages||!e.image?"no-img":""}" @click="${()=>this._openLink(e.link)}">
              ${!this.hideImages&&e.image?U`
                <div class="news-img" style="background-image: url('${e.image}');"></div>
              `:""}
              <div class="news-body">
                <div class="news-meta">
                  ${e.category?U`<span class="cat">${e.category}</span>`:""}
                  <span class="date">${this._formatDate(e.published)}</span>
                </div>
                <div class="news-headline">${e.headline}</div>
                ${!this.hideDescription&&e.description?U`<div class="news-desc">${e.description}</div>`:""}
              </div>
            </article>
          `))}
        </div>
      </ha-card>
    `}static get styles(){return[he,n`
      :host {
        --cl-accent: #6366f1;
        --cl-accent-2: #ec4899;
        --cl-card-2: rgba(255,255,255,0.05);
        --cl-divider: rgba(255,255,255,0.08);
      }
      ha-card {
        position: relative;
        overflow: hidden;
        border-radius: 20px;
        padding: 0;
        box-shadow: 0 4px 24px rgba(0,0,0,0.15);
        background: var(--cl-bg);
        color: var(--cl-text);
      }
      ha-card.empty {
        padding: 24px;
        text-align: center;
        color: var(--cl-text-2);
      }
      .hero-bg {
        position: absolute; inset: 0; z-index: 0;
        background:
          radial-gradient(ellipse at 0% 0%, rgba(236,72,153,0.10), transparent 50%),
          radial-gradient(ellipse at 100% 0%, rgba(99,102,241,0.10), transparent 50%);
        pointer-events: none;
      }
      .news-header {
        position: relative; z-index: 1;
        display: flex; align-items: center; gap: 12px;
        padding: 16px 18px;
        border-bottom: 1px solid var(--cl-divider);
      }
      .news-header::after {
        content: '';
        position: absolute;
        left: 18px; right: 18px; bottom: -1px;
        height: 1px;
        background: linear-gradient(90deg, transparent, var(--cl-accent-2), transparent);
        opacity: 0.4;
      }
      .header-icon {
        width: 40px; height: 40px;
        border-radius: 12px;
        background: linear-gradient(135deg, var(--cl-accent), var(--cl-accent-2));
        display: flex; align-items: center; justify-content: center;
        font-size: 20px;
        box-shadow: 0 4px 16px rgba(236,72,153,0.4);
      }
      .header-text .title {
        font-size: 18px;
        font-weight: 900;
        letter-spacing: -0.02em;
        color: var(--cl-text);
      }
      .header-text .subtitle {
        font-size: 11px;
        color: var(--cl-text-2);
        margin-top: 2px;
        font-weight: 600;
      }

      .news-list {
        position: relative; z-index: 1;
        display: flex; flex-direction: column;
        padding: 6px;
      }
      .news-item {
        display: grid;
        grid-template-columns: 96px 1fr;
        gap: 14px;
        padding: 12px;
        border-radius: 14px;
        cursor: pointer;
        transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
      }
      .news-item.no-img {
        grid-template-columns: 1fr;
      }
      .news-item:hover {
        background: var(--cl-card-2);
        transform: translateX(3px);
      }
      .news-img {
        width: 96px;
        height: 72px;
        border-radius: 10px;
        background-size: cover;
        background-position: center;
        background-color: var(--cl-card-2);
        flex-shrink: 0;
        box-shadow: 0 4px 12px rgba(0,0,0,0.25);
      }
      .news-body {
        display: flex; flex-direction: column;
        gap: 4px;
        min-width: 0;
      }
      .news-meta {
        display: flex; gap: 8px;
        font-size: 10px;
        font-weight: 700;
        letter-spacing: 0.04em;
        text-transform: uppercase;
        color: var(--cl-text-2);
      }
      .news-meta .cat {
        color: var(--cl-accent);
      }
      .news-meta .date::before {
        content: '·';
        margin-right: 8px;
        opacity: 0.4;
      }
      .news-meta .cat + .date::before { content: '·'; }
      .news-headline {
        font-size: 14px;
        font-weight: 800;
        line-height: 1.3;
        color: var(--cl-text);
        letter-spacing: -0.01em;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }
      .news-desc {
        font-size: 12px;
        font-weight: 500;
        color: var(--cl-text-2);
        line-height: 1.4;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }
    `]}}),window.customCards=window.customCards||[],window.customCards.push({type:"sports-live-news",name:"Sports Live News",description:"Latest news feed for any sport competition."}),customElements.define("sports-live-news-editor",class extends oe{static get properties(){return{_config:{type:Object},hass:{type:Object},entities:{type:Array}}}constructor(){super(),this.entities=[]}static get styles(){return n`
      .card-config { display: flex; flex-direction: column; gap: 16px; }
      .option { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
      label { font-size: 14px; color: var(--primary-text-color); }
      .field-label { display: block; font-size: 12px; color: var(--secondary-text-color); margin-bottom: 4px; font-weight: 600; }
      select, input[type="number"] {
        width: 100%; padding: 10px 12px; font-size: 14px;
        border-radius: 8px;
        border: 1px solid var(--divider-color, rgba(0,0,0,0.12));
        background: var(--card-background-color, #fff);
        color: var(--primary-text-color, #000);
        box-sizing: border-box;
      }
      h3 { margin: 8px 0 0; font-size: 13px; text-transform: uppercase; letter-spacing: 0.05em; color: var(--secondary-text-color); }
    `}setConfig(e){if(!e)throw new Error("Invalid configuration");this._config={...e}}get config(){return this._config}updated(e){e.has("hass")&&this._fetchEntities()}_fireConfigChanged(e){this._config=e,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0})),this.requestUpdate()}_entityChanged(e){if(!this._config)return;const t=e.detail.value;t!==this._config.entity&&this._fireConfigChanged({...this._config,entity:t})}_switchChanged(e){if(!this._config)return;const t=e.target;if(!t.dataset||!t.dataset.configValue)return;const a=t.dataset.configValue,i=t.checked;this._config[a]!==i&&this._fireConfigChanged({...this._config,[a]:i})}_selectChanged(e){if(!this._config)return;const t=e.target;if(!t.dataset||!t.dataset.configValue)return;const a=t.dataset.configValue,i=t.value;this._config[a]!==i&&this._fireConfigChanged({...this._config,[a]:i})}_numberChanged(e){if(!this._config)return;const t=e.target;if(!t.dataset||!t.dataset.configValue)return;const a=t.dataset.configValue,i=parseInt(t.value,10);isNaN(i)||this._config[a]!==i&&this._fireConfigChanged({...this._config,[a]:i})}_fetchEntities(){this.hass&&(this.entities=Object.keys(this.hass.states).filter((e=>{if(!e.startsWith("sensor."))return!1;const t=this.hass.states[e]?.attributes;return void 0!==t?.sport&&Array.isArray(t?.articles)})).sort())}render(){if(!this._config||!this.hass)return U``;const e=this._config.entity||"";return e&&this.entities.includes(e),U`
      <div class="card-config">
        <h3>Sensor</h3>
        <div>
          <label class="field-label">Entity (news sensor)</label>
          <ha-entity-picker
            .hass=${this.hass}
            .value=${e}
            .includeEntities=${this.entities}
            @value-changed=${this._entityChanged}
            allow-custom-entity
          ></ha-entity-picker>
        </div>

        <h3>Settings</h3>
        <div class="option">
          <label>Hide Header</label>
          <ha-switch
            .checked=${!0===this._config.hide_header}
            data-config-value="hide_header"
            @change=${this._switchChanged}
          ></ha-switch>
        </div>
        <div class="option">
          <label>Hide Images</label>
          <ha-switch
            .checked=${!0===this._config.hide_images}
            data-config-value="hide_images"
            @change=${this._switchChanged}
          ></ha-switch>
        </div>
        <div class="option">
          <label>Hide Descriptions</label>
          <ha-switch
            .checked=${!0===this._config.hide_description}
            data-config-value="hide_description"
            @change=${this._switchChanged}
          ></ha-switch>
        </div>
        <div>
          <label class="field-label">Max Articles</label>
          <input type="number" min="1" max="20"
            .value=${this._config.max_articles||5}
            data-config-value="max_articles"
            @change=${this._numberChanged} />
        </div>
        <div>
          <label class="field-label">Skin</label>
          <select data-config-value="skin" @change=${this._selectChanged}>
            <option value="dark" ?selected=${"dark"===(this._config.skin||"dark")}>Dark</option>
            <option value="light" ?selected=${"light"===this._config.skin}>Light</option>
          </select>
        </div>
        <div>
          <label class="field-label">Language</label>
          <select data-config-value="language" @change=${this._selectChanged}>
            <option value="" ?selected=${!this._config.language}>Auto (HA locale)</option>
            <option value="en" ?selected=${"en"===this._config.language}>English</option>
            <option value="it" ?selected=${"it"===this._config.language}>Italiano</option>
            <option value="fr" ?selected=${"fr"===this._config.language}>Français</option>
            <option value="es" ?selected=${"es"===this._config.language}>Español</option>
            <option value="nl" ?selected=${"nl"===this._config.language}>Nederlands</option>
          </select>
        </div>
      </div>
    `}}),customElements.define("sports-live-lineup",class extends oe{static get properties(){return{hass:{},_config:{}}}setConfig(e){if(!e.entity)throw new Error("Entity required");this._config=e,ue(this,e),this.hideHeader=!0===e.hide_header,this.showBench=!1!==e.show_bench,this.showPhotos=!1!==e.show_photos}_t(e,t){return pe(e,de(this.hass,this._config),t)}getCardSize(){return 6}static getConfigElement(){return document.createElement("sports-live-lineup-editor")}static getStubConfig(){return{entity:"",hide_header:!1}}_starters(e){return(e||[]).filter((e=>!0===e.starter))}_bench(e){return(e||[]).filter((e=>!e.starter))}_renderPlayer(e){const t=(e.short_name||e.name||"").split(" ").map((e=>e[0])).slice(0,2).join("");return U`
      <div class="player" title="${e.name}">
        <div class="player-card">
          ${this.showPhotos&&e.headshot?U`<img class="player-img" src="${e.headshot}" alt="${e.name}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" />
                   <div class="player-init" style="display:none;">${t}</div>`:U`<div class="player-init">${t}</div>`}
          ${e.jersey?U`<div class="player-num">${e.jersey}</div>`:""}
        </div>
        <div class="player-name">${e.short_name||e.name}</div>
        ${e.position?U`<div class="player-pos">${e.position}</div>`:""}
      </div>
    `}render(){if(!this.hass||!this._config)return U``;const e=this.hass.states[this._config.entity];if(!e)return U`<ha-card class="empty">${this._t("generic.unknown_entity")}: ${this._config.entity}</ha-card>`;const t=e.attributes.matches||[];if(0===t.length)return U`<ha-card class="empty">${this._t("generic.no_match")}</ha-card>`;const a=t[0],i=a.lineup_home||e.attributes.lineup_home||[],s=a.lineup_away||e.attributes.lineup_away||[],n=a.formation_home||e.attributes.formation_home||"",o=a.formation_away||e.attributes.formation_away||"";if(0===i.length&&0===s.length)return U`
        <ha-card class="empty">
          <div class="hero-bg"></div>
          <div class="empty-state">
            <div class="empty-icon">👥</div>
            <div class="empty-title">${this._t("lineup.empty.title")}</div>
            <div class="empty-sub">${this._t("lineup.empty.sub")}</div>
          </div>
        </ha-card>
      `;const r=this._starters(i),l=this._bench(i),c=this._starters(s),d=this._bench(s);return U`
      <ha-card>
        <div class="hero-bg"></div>
        ${this.hideHeader?"":U`
          <div class="lineup-header">
            <div class="header-icon">👥</div>
            <div class="header-text">
              <div class="title">${this._t("card.lineup")}</div>
              <div class="subtitle">${a.home_team} vs ${a.away_team}</div>
            </div>
          </div>
        `}

        <div class="teams-row">
          <div class="team-block">
            <div class="team-block-head">
              <img src="${xe(a.home_logo)}" onerror="${ye}" alt="${a.home_team}" />
              <div class="team-block-info">
                <div class="team-block-name">${a.home_team}</div>
                ${n?U`<div class="formation">${n}</div>`:""}
              </div>
            </div>
            <div class="players-grid">
              ${r.map((e=>this._renderPlayer(e)))}
            </div>
            ${this.showBench&&l.length?U`
              <div class="bench-label">${this._t("lineup.bench")}</div>
              <div class="players-grid bench">
                ${l.map((e=>this._renderPlayer(e)))}
              </div>
            `:""}
          </div>

          <div class="team-block">
            <div class="team-block-head">
              <img src="${xe(a.away_logo)}" onerror="${ye}" alt="${a.away_team}" />
              <div class="team-block-info">
                <div class="team-block-name">${a.away_team}</div>
                ${o?U`<div class="formation">${o}</div>`:""}
              </div>
            </div>
            <div class="players-grid">
              ${c.map((e=>this._renderPlayer(e)))}
            </div>
            ${this.showBench&&d.length?U`
              <div class="bench-label">${this._t("lineup.bench")}</div>
              <div class="players-grid bench">
                ${d.map((e=>this._renderPlayer(e)))}
              </div>
            `:""}
          </div>
        </div>
      </ha-card>
    `}static get styles(){return[he,n`
      :host {
        --cl-accent: #6366f1;
        --cl-accent-2: #ec4899;
        --cl-card-2: rgba(255,255,255,0.05);
        --cl-divider: rgba(255,255,255,0.08);
        --cl-glass-border: rgba(255,255,255,0.08);
      }
      ha-card {
        position: relative;
        overflow: hidden;
        border-radius: 20px;
        padding: 0;
        box-shadow: 0 4px 24px rgba(0,0,0,0.15);
        background: var(--cl-bg);
        color: var(--cl-text);
      }
      ha-card.empty {
        padding: 24px;
        text-align: center;
        color: var(--cl-text-2);
      }
      .empty-state {
        display: flex; flex-direction: column;
        align-items: center; gap: 8px;
        padding: 24px;
      }
      .empty-icon { font-size: 38px; opacity: 0.4; }
      .empty-title { font-weight: 800; color: var(--cl-text); }
      .empty-sub { font-size: 12px; color: var(--cl-text-2); }

      .hero-bg {
        position: absolute; inset: 0; z-index: 0;
        background:
          radial-gradient(ellipse at 0% 0%, rgba(99,102,241,0.10), transparent 50%),
          radial-gradient(ellipse at 100% 100%, rgba(16,185,129,0.10), transparent 50%);
        pointer-events: none;
      }

      .lineup-header {
        position: relative; z-index: 1;
        display: flex; align-items: center; gap: 12px;
        padding: 16px 18px;
        border-bottom: 1px solid var(--cl-divider);
      }
      .header-icon {
        width: 40px; height: 40px;
        border-radius: 12px;
        background: linear-gradient(135deg, var(--cl-accent), #10b981);
        display: flex; align-items: center; justify-content: center;
        font-size: 20px;
        box-shadow: 0 4px 16px rgba(99,102,241,0.4);
      }
      .header-text .title {
        font-size: 18px; font-weight: 900;
        letter-spacing: -0.02em;
        color: var(--cl-text);
      }
      .header-text .subtitle {
        font-size: 11px;
        color: var(--cl-text-2);
        margin-top: 2px;
        font-weight: 600;
      }

      .teams-row {
        position: relative; z-index: 1;
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 0;
      }
      .team-block {
        padding: 16px 12px;
        border-right: 1px solid var(--cl-divider);
      }
      .team-block:last-child { border-right: none; }
      .team-block-head {
        display: flex; align-items: center; gap: 10px;
        padding-bottom: 12px;
        margin-bottom: 12px;
        border-bottom: 1px solid var(--cl-divider);
      }
      .team-block-head img {
        width: 32px; height: 32px;
        object-fit: contain;
        flex-shrink: 0;
      }
      .team-block-info { min-width: 0; flex: 1; }
      .team-block-name {
        font-size: 13px; font-weight: 800;
        white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
        color: var(--cl-text);
      }
      .formation {
        font-size: 10px;
        font-weight: 700;
        letter-spacing: 0.1em;
        color: var(--cl-accent);
        margin-top: 2px;
        font-variant-numeric: tabular-nums;
      }
      .players-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(56px, 1fr));
        gap: 10px;
      }
      .players-grid.bench { opacity: 0.85; }
      .player {
        display: flex; flex-direction: column;
        align-items: center;
        gap: 4px;
        text-align: center;
      }
      .player-card {
        position: relative;
        width: 48px; height: 48px;
      }
      .player-img {
        width: 48px; height: 48px;
        border-radius: 50%;
        object-fit: cover;
        background: var(--cl-card-2);
        border: 2px solid var(--cl-glass-border);
      }
      .player-init {
        width: 48px; height: 48px;
        border-radius: 50%;
        background: linear-gradient(135deg, var(--cl-accent), var(--cl-accent-2));
        color: white;
        display: flex; align-items: center; justify-content: center;
        font-size: 14px; font-weight: 800;
        letter-spacing: -0.02em;
      }
      .player-num {
        position: absolute;
        bottom: -3px; right: -4px;
        background: var(--cl-num-bg);
        color: white;
        border: 2px solid var(--cl-bg);
        font-size: 9px; font-weight: 800;
        min-width: 18px; height: 18px;
        border-radius: 50%;
        display: flex; align-items: center; justify-content: center;
        font-variant-numeric: tabular-nums;
        padding: 0 3px;
      }
      .player-name {
        font-size: 10px; font-weight: 700;
        line-height: 1.1;
        max-width: 64px;
        color: var(--cl-text);
        word-wrap: break-word;
        text-align: center;
      }
      .player-pos {
        font-size: 8px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        color: var(--cl-text-2);
        background: var(--cl-card-2);
        padding: 1px 5px;
        border-radius: 4px;
      }
      .bench-label {
        margin-top: 16px; margin-bottom: 8px;
        font-size: 10px; font-weight: 800;
        text-transform: uppercase; letter-spacing: 0.15em;
        color: var(--cl-text-2);
        display: flex; align-items: center; gap: 8px;
      }
      .bench-label::after {
        content: '';
        flex: 1; height: 1px;
        background: linear-gradient(90deg, var(--cl-divider), transparent);
      }

      @media (max-width: 480px) {
        .teams-row { grid-template-columns: 1fr; }
        .team-block { border-right: none; border-bottom: 1px solid var(--cl-divider); }
        .team-block:last-child { border-bottom: none; }
      }
    `]}}),window.customCards=window.customCards||[],window.customCards.push({type:"sports-live-lineup",name:"Sports Live Lineup",description:"Starting lineups for the next or current match."}),customElements.define("sports-live-lineup-editor",class extends oe{static get properties(){return{_config:{type:Object},hass:{type:Object},entities:{type:Array}}}constructor(){super(),this.entities=[]}static get styles(){return n`
      .card-config { display: flex; flex-direction: column; gap: 16px; }
      .option { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
      label { font-size: 14px; color: var(--primary-text-color); }
      .field-label { display: block; font-size: 12px; color: var(--secondary-text-color); margin-bottom: 4px; font-weight: 600; }
      select {
        width: 100%; padding: 10px 12px; font-size: 14px;
        border-radius: 8px;
        border: 1px solid var(--divider-color, rgba(0,0,0,0.12));
        background: var(--card-background-color, #fff);
        color: var(--primary-text-color, #000);
        box-sizing: border-box;
      }
      h3 { margin: 8px 0 0; font-size: 13px; text-transform: uppercase; letter-spacing: 0.05em; color: var(--secondary-text-color); }
      .hint { font-size: 12px; color: var(--secondary-text-color); }
    `}setConfig(e){if(!e)throw new Error("Invalid configuration");this._config={...e}}get config(){return this._config}updated(e){e.has("hass")&&this._fetchEntities()}_fireConfigChanged(e){this._config=e,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0})),this.requestUpdate()}_entityChanged(e){if(!this._config)return;const t=e.detail.value;t!==this._config.entity&&this._fireConfigChanged({...this._config,entity:t})}_switchChanged(e){if(!this._config)return;const t=e.target;if(!t.dataset||!t.dataset.configValue)return;const a=t.dataset.configValue,i=t.checked;this._config[a]!==i&&this._fireConfigChanged({...this._config,[a]:i})}_selectChanged(e){if(!this._config)return;const t=e.target;if(!t.dataset||!t.dataset.configValue)return;const a=t.dataset.configValue,i=t.value;this._config[a]!==i&&this._fireConfigChanged({...this._config,[a]:i})}_fetchEntities(){this.hass&&(this.entities=Object.keys(this.hass.states).filter((e=>{if(!e.startsWith("sensor."))return!1;const t=this.hass.states[e]?.attributes;return void 0!==t?.sport&&Array.isArray(t?.matches)})).sort())}render(){if(!this._config||!this.hass)return U``;const e=this._config.entity||"";return e&&this.entities.includes(e),U`
      <div class="card-config">
        <h3>Sensor</h3>
        <div>
          <label class="field-label">Entity (team next_match sensor)</label>
          <ha-entity-picker
            .hass=${this.hass}
            .value=${e}
            .includeEntities=${this.entities}
            @value-changed=${this._entityChanged}
            allow-custom-entity
          ></ha-entity-picker>
          <div class="hint" style="margin-top: 4px;">Lineups are published shortly before kick-off.</div>
        </div>

        <h3>Settings</h3>
        <div class="option">
          <label>Hide Header</label>
          <ha-switch
            .checked=${!0===this._config.hide_header}
            data-config-value="hide_header"
            @change=${this._switchChanged}
          ></ha-switch>
        </div>
        <div class="option">
          <label>Show Bench Players</label>
          <ha-switch
            .checked=${!1!==this._config.show_bench}
            data-config-value="show_bench"
            @change=${this._switchChanged}
          ></ha-switch>
        </div>
        <div class="option">
          <label>Show Player Photos</label>
          <ha-switch
            .checked=${!1!==this._config.show_photos}
            data-config-value="show_photos"
            @change=${this._switchChanged}
          ></ha-switch>
        </div>
        <div>
          <label class="field-label">Skin</label>
          <select data-config-value="skin" @change=${this._selectChanged}>
            <option value="dark" ?selected=${"dark"===(this._config.skin||"dark")}>Dark</option>
            <option value="light" ?selected=${"light"===this._config.skin}>Light</option>
          </select>
        </div>
        <div>
          <label class="field-label">Language</label>
          <select data-config-value="language" @change=${this._selectChanged}>
            <option value="" ?selected=${!this._config.language}>Auto (HA locale)</option>
            <option value="en" ?selected=${"en"===this._config.language}>English</option>
            <option value="it" ?selected=${"it"===this._config.language}>Italiano</option>
            <option value="fr" ?selected=${"fr"===this._config.language}>Français</option>
            <option value="es" ?selected=${"es"===this._config.language}>Español</option>
            <option value="nl" ?selected=${"nl"===this._config.language}>Nederlands</option>
          </select>
        </div>
      </div>
    `}}),customElements.define("sports-live-timeline",class extends oe{static get properties(){return{hass:{},_config:{}}}setConfig(e){if(!e.entity)throw new Error("Entity required");this._config=e,ue(this,e),this.hideHeader=!0===e.hide_header,this.reverseOrder=!0===e.reverse_order,this.showOnlyKey=!0===e.show_only_key,this.maxEvents=e.max_events?parseInt(e.max_events,10):0}_t(e,t){return pe(e,de(this.hass,this._config),t)}getCardSize(){return 5}static getConfigElement(){return document.createElement("sports-live-timeline-editor")}static getStubConfig(){return{entity:"",hide_header:!1,reverse_order:!0}}_eventMeta(e,t){const a=(e.type||"").toLowerCase(),i=(e.type_text||"").toLowerCase(),s=Ze(i)||Ze(a);if(s){const a={yellow:"yellow",red:"red",substitution:"sub",penalty_missed:"meta"}[s]||"goal";return{icon:it(e,t),label:this._t(at(s)),cls:a}}return i.includes("kickoff")||"kickoff"===a?{icon:Me(t),label:this._t("status.kickoff"),cls:"meta"}:i.includes("halftime")||i.includes("intervallo")?{icon:"⏸",label:this._t("status.halftime"),cls:"meta"}:i.includes("start 2nd")||i.includes("secondo tempo")?{icon:"▶",label:this._t("status.second_half"),cls:"meta"}:i.includes("end regular")||i.includes("full time")?{icon:"🏁",label:this._t("status.end"),cls:"meta"}:e.scoring_play?{icon:Me(t),label:e.type_text||this._t("nfl.score"),cls:"goal"}:i.includes("var")?{icon:"📺",label:this._t("event.var"),cls:"meta"}:{icon:"·",label:e.type_text||this._t("timeline.event"),cls:"meta"}}render(){if(!this.hass||!this._config)return U``;const e=this.hass.states[this._config.entity];if(!e)return U`<ha-card class="empty">${this._t("generic.unknown_entity")}: ${this._config.entity}</ha-card>`;const t=e.attributes.matches||[];if(0===t.length)return U`<ha-card class="empty">${this._t("generic.no_match")}</ha-card>`;const a=t[0],i=je(e),s="dark"===ge(this._config),n=Ie(a,i,((e,t)=>this._t(e,t)),{lastUpdated:e.last_updated}),o=a.key_events||e.attributes.key_events||[];if(0===o.length)return U`
        <ha-card class="empty">
          <div class="hero-bg"></div>
          <div class="empty-state">
            <div class="empty-icon">⏱</div>
            <div class="empty-title">${this._t("timeline.empty.title")}</div>
            <div class="empty-sub">${this._t("timeline.empty.sub")}</div>
          </div>
        </ha-card>
      `;let r=this.reverseOrder?[...o].reverse():o;return this.showOnlyKey&&(r=r.filter((e=>{const t=Ze(e.type_text)||Ze(e.type);return e.scoring_play||t&&"substitution"!==t}))),this.maxEvents>0&&(r=r.slice(0,this.maxEvents)),U`
      <ha-card>
        <div class="hero-bg"></div>
        ${this.hideHeader?"":U`
          <div class="tl-header">
            <div class="header-icon">⏱</div>
            <div class="header-text">
              <div class="title">${this._t("card.timeline")}</div>
              <div class="subtitle">
                <img class="mini-logo" src="${xe(a.home_logo,s)}" onerror="${we(a.home_logo,s)}" alt="" />
                <span>${Be(a,i)?`${a.home_score??"-"} - ${a.away_score??"-"}`:this._t("popup.vs")}</span>
                <img class="mini-logo" src="${xe(a.away_logo,s)}" onerror="${we(a.away_logo,s)}" alt="" />
                ${n?U`<span>· ${n}</span>`:""}
              </div>
            </div>
          </div>
        `}

        <div class="tl-body">
          ${r.map((e=>{const t=this._eventMeta(e,i),s=a.home_team&&e.team===a.home_team,n=a.away_team&&e.team===a.away_team,o=s?"home":n?"away":"meta",r=(e.athletes||[]).filter(Boolean);return U`
              <div class="tl-row side-${o} type-${t.cls}">
                <div class="tl-time">${e.clock||""}</div>
                <div class="tl-axis">
                  <div class="tl-dot ${t.cls}">${t.icon}</div>
                </div>
                <div class="tl-card">
                  <div class="tl-card-head">
                    <span class="tl-label">${t.label}</span>
                    ${e.team?U`<span class="tl-team">${e.team}</span>`:""}
                  </div>
                  ${r.length?U`
                    <div class="tl-athletes">${r.join(", ")}</div>
                  `:""}
                  ${e.short_text?U`<div class="tl-text">${e.short_text}</div>`:""}
                </div>
              </div>
            `}))}
        </div>
      </ha-card>
    `}static get styles(){return[he,n`
      :host {
        --cl-accent: #6366f1;
        --cl-accent-2: #ec4899;
        --cl-live: #ef4444;
        --cl-green: #10b981;
        --cl-gold: #fbbf24;
        --cl-card-2: rgba(255,255,255,0.05);
        --cl-divider: rgba(255,255,255,0.08);
        --cl-glass-border: rgba(255,255,255,0.08);
      }
      ha-card {
        position: relative;
        overflow: hidden;
        border-radius: 20px;
        padding: 0;
        box-shadow: 0 4px 24px rgba(0,0,0,0.15);
        background: var(--cl-bg);
        color: var(--cl-text);
      }
      ha-card.empty {
        padding: 24px;
        text-align: center;
        color: var(--cl-text-2);
      }
      .empty-state {
        display: flex; flex-direction: column;
        align-items: center; gap: 8px;
        padding: 24px;
      }
      .empty-icon { font-size: 38px; opacity: 0.4; }
      .empty-title { font-weight: 800; color: var(--cl-text); }
      .empty-sub { font-size: 12px; color: var(--cl-text-2); }

      .hero-bg {
        position: absolute; inset: 0; z-index: 0;
        background:
          radial-gradient(ellipse at 0% 0%, rgba(99,102,241,0.10), transparent 50%),
          radial-gradient(ellipse at 100% 100%, rgba(251,191,36,0.10), transparent 50%);
        pointer-events: none;
      }

      .tl-header {
        position: relative; z-index: 1;
        display: flex; align-items: center; gap: 12px;
        padding: 16px 18px;
        border-bottom: 1px solid var(--cl-divider);
      }
      .header-icon {
        width: 40px; height: 40px;
        border-radius: 12px;
        background: linear-gradient(135deg, var(--cl-accent), var(--cl-gold));
        display: flex; align-items: center; justify-content: center;
        font-size: 20px;
      }
      .header-text .title {
        font-size: 18px; font-weight: 900;
        letter-spacing: -0.02em;
        color: var(--cl-text);
      }
      .header-text .subtitle {
        display: flex; align-items: center; gap: 6px;
        font-size: 12px;
        color: var(--cl-text-2);
        margin-top: 2px;
        font-weight: 700;
      }
      .mini-logo { width: 16px; height: 16px; object-fit: contain; }

      .tl-body {
        position: relative; z-index: 1;
        padding: 16px 12px 20px;
      }
      .tl-row {
        display: grid;
        grid-template-columns: 44px 32px 1fr;
        gap: 10px;
        align-items: flex-start;
        position: relative;
      }
      .tl-row + .tl-row { margin-top: 4px; }
      .tl-time {
        text-align: right;
        font-size: 11px;
        font-weight: 700;
        color: var(--cl-text-2);
        font-variant-numeric: tabular-nums;
        padding: 8px 0;
      }
      .tl-axis {
        position: relative;
        display: flex; justify-content: center;
        padding: 4px 0;
      }
      .tl-axis::before {
        content: '';
        position: absolute;
        top: 0; bottom: 0;
        left: 50%;
        width: 2px;
        background: var(--cl-divider);
        transform: translateX(-50%);
      }
      .tl-row:first-child .tl-axis::before { top: 50%; }
      .tl-row:last-child .tl-axis::before { bottom: 50%; }
      .tl-dot {
        position: relative;
        z-index: 1;
        width: 26px; height: 26px;
        border-radius: 50%;
        background: var(--cl-bg);
        border: 2px solid var(--cl-divider);
        display: flex; align-items: center; justify-content: center;
        font-size: 12px;
      }
      .tl-dot.goal {
        background: linear-gradient(135deg, var(--cl-gold), #d97706);
        border-color: var(--cl-gold);
        box-shadow: 0 0 0 4px rgba(251,191,36,0.2);
      }
      .tl-dot.yellow {
        background: rgba(245,158,11,0.18);
        border-color: #f59e0b;
      }
      .tl-dot.red {
        background: rgba(239,68,68,0.18);
        border-color: var(--cl-live);
      }
      .tl-dot.sub {
        background: rgba(99,102,241,0.18);
        border-color: var(--cl-accent);
      }
      .tl-dot.meta {
        background: var(--cl-card-2);
      }
      .tl-card {
        background: var(--cl-card-2);
        border: 1px solid var(--cl-glass-border);
        border-radius: 12px;
        padding: 8px 12px;
      }
      .tl-row.type-goal .tl-card {
        background: linear-gradient(135deg, rgba(251,191,36,0.10), rgba(251,191,36,0.02));
        border-color: rgba(251,191,36,0.3);
      }
      .tl-row.type-red .tl-card {
        border-color: rgba(239,68,68,0.3);
      }
      .tl-row.type-yellow .tl-card {
        border-color: rgba(245,158,11,0.3);
      }
      .tl-card-head {
        display: flex; justify-content: space-between;
        align-items: baseline;
        gap: 8px;
      }
      .tl-label {
        font-size: 11px;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.06em;
        color: var(--cl-text);
      }
      .tl-row.type-goal .tl-label { color: var(--cl-gold); }
      .tl-row.type-yellow .tl-label { color: #f59e0b; }
      .tl-row.type-red .tl-label { color: var(--cl-live); }
      .tl-row.type-sub .tl-label { color: var(--cl-accent); }
      .tl-team {
        font-size: 10px;
        font-weight: 700;
        color: var(--cl-text-2);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        max-width: 50%;
      }
      .tl-athletes {
        font-size: 13px;
        font-weight: 700;
        color: var(--cl-text);
        margin-top: 3px;
        line-height: 1.3;
      }
      .tl-text {
        font-size: 11px;
        font-weight: 500;
        color: var(--cl-text-2);
        margin-top: 3px;
        line-height: 1.4;
      }
    `]}}),window.customCards=window.customCards||[],window.customCards.push({type:"sports-live-timeline",name:"Sports Live Timeline",description:"Minute-by-minute match event timeline."}),customElements.define("sports-live-timeline-editor",class extends oe{static get properties(){return{_config:{type:Object},hass:{type:Object},entities:{type:Array}}}constructor(){super(),this.entities=[]}static get styles(){return n`
      .card-config { display: flex; flex-direction: column; gap: 16px; }
      .option { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
      label { font-size: 14px; color: var(--primary-text-color); }
      .field-label { display: block; font-size: 12px; color: var(--secondary-text-color); margin-bottom: 4px; font-weight: 600; }
      select, input[type="number"] {
        width: 100%; padding: 10px 12px; font-size: 14px;
        border-radius: 8px;
        border: 1px solid var(--divider-color, rgba(0,0,0,0.12));
        background: var(--card-background-color, #fff);
        color: var(--primary-text-color, #000);
        box-sizing: border-box;
      }
      h3 { margin: 8px 0 0; font-size: 13px; text-transform: uppercase; letter-spacing: 0.05em; color: var(--secondary-text-color); }
      .hint { font-size: 12px; color: var(--secondary-text-color); }
    `}setConfig(e){if(!e)throw new Error("Invalid configuration");this._config={...e}}get config(){return this._config}updated(e){e.has("hass")&&this._fetchEntities()}_fireConfigChanged(e){this._config=e,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0})),this.requestUpdate()}_entityChanged(e){if(!this._config)return;const t=e.detail.value;t!==this._config.entity&&this._fireConfigChanged({...this._config,entity:t})}_switchChanged(e){if(!this._config)return;const t=e.target;if(!t.dataset||!t.dataset.configValue)return;const a=t.dataset.configValue,i=t.checked;this._config[a]!==i&&this._fireConfigChanged({...this._config,[a]:i})}_numberChanged(e){if(!this._config)return;const t=e.target;if(!t.dataset||!t.dataset.configValue)return;const a=t.dataset.configValue,i=parseInt(t.value,10);isNaN(i)||this._config[a]!==i&&this._fireConfigChanged({...this._config,[a]:i})}_selectChanged(e){if(!this._config)return;const t=e.target;if(!t.dataset||!t.dataset.configValue)return;const a=t.dataset.configValue,i=t.value;this._config[a]!==i&&this._fireConfigChanged({...this._config,[a]:i})}_fetchEntities(){this.hass&&(this.entities=Object.keys(this.hass.states).filter((e=>{if(!e.startsWith("sensor."))return!1;const t=this.hass.states[e]?.attributes;return void 0!==t?.sport&&Array.isArray(t?.matches)})).sort())}render(){if(!this._config||!this.hass)return U``;const e=this._config.entity||"";return e&&this.entities.includes(e),U`
      <div class="card-config">
        <h3>Sensor</h3>
        <div>
          <label class="field-label">Entity (team next_match sensor)</label>
          <ha-entity-picker
            .hass=${this.hass}
            .value=${e}
            .includeEntities=${this.entities}
            @value-changed=${this._entityChanged}
            allow-custom-entity
          ></ha-entity-picker>
          <div class="hint" style="margin-top: 4px;">Events are published during the match.</div>
        </div>

        <h3>Settings</h3>
        <div class="option">
          <label>Hide Header</label>
          <ha-switch
            .checked=${!0===this._config.hide_header}
            data-config-value="hide_header"
            @change=${this._switchChanged}
          ></ha-switch>
        </div>
        <div class="option">
          <label>Reverse order (most recent first)</label>
          <ha-switch
            .checked=${!0===this._config.reverse_order}
            data-config-value="reverse_order"
            @change=${this._switchChanged}
          ></ha-switch>
        </div>
        <div class="option">
          <label>Key Events Only (goals &amp; cards)</label>
          <ha-switch
            .checked=${!0===this._config.show_only_key}
            data-config-value="show_only_key"
            @change=${this._switchChanged}
          ></ha-switch>
        </div>
        <div>
          <label class="field-label">Max Events (0 = all)</label>
          <input type="number" min="0" max="100"
            .value=${this._config.max_events||0}
            data-config-value="max_events"
            @change=${this._numberChanged} />
        </div>
        <div>
          <label class="field-label">Skin</label>
          <select data-config-value="skin" @change=${this._selectChanged}>
            <option value="dark" ?selected=${"dark"===(this._config.skin||"dark")}>Dark</option>
            <option value="light" ?selected=${"light"===this._config.skin}>Light</option>
          </select>
        </div>
        <div>
          <label class="field-label">Language</label>
          <select data-config-value="language" @change=${this._selectChanged}>
            <option value="" ?selected=${!this._config.language}>Auto (HA locale)</option>
            <option value="en" ?selected=${"en"===this._config.language}>English</option>
            <option value="it" ?selected=${"it"===this._config.language}>Italiano</option>
            <option value="fr" ?selected=${"fr"===this._config.language}>Français</option>
            <option value="es" ?selected=${"es"===this._config.language}>Español</option>
            <option value="nl" ?selected=${"nl"===this._config.language}>Nederlands</option>
          </select>
        </div>
      </div>
    `}});const rt=["sports-live-classifica","sports-live-matches","sports-live-team","sports-live-news","sports-live-lineup","sports-live-timeline","sports-live-bracket","sports-live-game"],lt=/_(standings|news|bracket)$/;function ct(e){let t=e;for(;t;){const e=(t.tagName||"").toUpperCase();if("HUI-CARD-OPTIONS"===e||"HUI-CARD-PREVIEW"===e||e.startsWith("HUI-DIALOG"))return!0;t=t.parentNode||t.host||null}return!1}function dt(e,t){if(!t||!1===t.hide_when_idle)return null;const a=function(e,t){const a=e&&e.states;if(!a||!t)return null;const i=a[t];if(i&&i.attributes&&void 0!==i.attributes.season_status)return i.attributes;const s=a[t.replace(lt,"_matches")];return s&&s.attributes&&void 0!==s.attributes.season_status?s.attributes:null}(e,t.entity);if(!a)return null;if("live"===a.season_status||"recent"===a.season_status)return null;const i=Number(t.idle_days??a.idle_hide_days??180),s=a.days_until_next_match;return null==s||s>i?{days:s}:null}function pt(e){const t=e.prototype.render;e.prototype.render=function(){const e=dt(this.hass,this._config);return e?ct(this)?function(e,t){const a=null==e.days?pe("idle.no_fixtures",t):pe("idle.next_in",t,{n:Math.round(e.days)});return U`<ha-card style="padding:12px 16px;opacity:.6;font-size:13px">
    💤 ${pe("idle.hidden",t,{when:a})} <code>hide_when_idle: false</code> ${pe("idle.always_show",t)}
  </ha-card>`}(e,de(this.hass,this._config)):U``:t.call(this)};const a=e.prototype.updated;e.prototype.updated=function(e){a&&a.call(this,e);const t=!(!dt(this.hass,this._config)&&!0!==this.nothingToShow||ct(this));this.__idleHidden!==t&&(this.__idleHidden=t,this.hidden=t,this.style.display=t?"none":"",this.dispatchEvent(new CustomEvent("card-visibility-changed",{detail:{value:!t},bubbles:!0,composed:!0})))}}function ht(e){const t=e.prototype.render,a=(e,t)=>{const a={...e._config||{},...t};Object.keys(t).forEach((e=>void 0===t[e]&&delete a[e])),e._config=a,e.dispatchEvent(new CustomEvent("config-changed",{detail:{config:a},bubbles:!0,composed:!0})),e.requestUpdate()};e.prototype.render=function(){const e=this._config||{},i=de(this.hass,e);return U`${t.call(this)}
      <div style="margin-top:16px;display:flex;flex-direction:column;gap:12px">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px">
          <label>${pe("idle.switch",i)}</label>
          <ha-switch .checked=${!1!==e.hide_when_idle}
            @change=${e=>a(this,{hide_when_idle:!!e.target.checked&&void 0})}></ha-switch>
        </div>
        ${!1===e.hide_when_idle?"":U`
          <div>
            <span style="display:block;font-size:12px;font-weight:600;color:var(--secondary-text-color);margin-bottom:4px">
              ${pe("idle.after",i)}</span>
            <input type="number" min="1" placeholder="auto" .value=${e.idle_days??""}
              style="width:100%;padding:10px 12px;border-radius:8px;box-sizing:border-box;border:1px solid var(--divider-color);background:var(--card-background-color);color:var(--primary-text-color)"
              @change=${e=>a(this,{idle_days:""===e.target.value?void 0:Number(e.target.value)})}>
          </div>`}
      </div>`}}customElements.define("sports-live-bracket",class extends oe{static get properties(){return{hass:{},_config:{}}}setConfig(e){if(!e.entity)throw new Error("Entity required");this._config=e,ue(this,e),this.hideHeader=!0===e.hide_header,this.compactMode=!0===e.compact,this._cardStyle="tree"===e.style?"tree":"list",this.treeShowPlayoffs=!0===e.tree_show_playoffs,this.show=["mvp","leaders"].includes(e.show)?e.show:"bracket"}_stateObj(){return this.hass?.states?.[this._config?.entity]}_zone(){const e=this.hass?.config?.time_zone;return e?{timeZone:e}:{}}_legTime(e,t){return Ie(e,je(this._stateObj()),((e,t)=>this._t(e,t)),{long:t})}_t(e,t){return pe(e,de(this.hass,this._config),t)}_formatDate(e){if(!e)return"";try{const t=new Date(e),a=this._zone();if(a.timeZone){const e=e=>t.toLocaleDateString("en-US",{...e,...a});return`${e({day:"numeric"})} ${this._t("month."+e({month:"numeric"}))}`}const i=this._t("month."+(t.getMonth()+1));return`${t.getDate()} ${i}`}catch(e){return""}}_localizeRoundName(e){const t={Final:"round.final",Semifinals:"round.semifinals",Quarterfinals:"round.quarterfinals","Round of 16":"round.r16","Round of 32":"round.r32","Knockout Playoffs":"round.knockout_playoffs","Preliminary Round":"round.preliminary"}[e.name];return t?this._t(t):e.name}getCardSize(){return 6}static getConfigElement(){return document.createElement("sports-live-bracket-editor")}static getStubConfig(){return{entity:"",hide_header:!1,compact:!1,style:"list"}}_formatScore(e){return null==e?"-":String(e)}_isLight(){return"light"===ge(this._config)}_isDark(){return"dark"===ge(this._config)}_showTieDetail(e){const t=this._isDark(),a="this.style.display='none'",i=e.team_a||{},s=e.team_b||{},n=e.single,o=e.leg1,r=e.leg2,l=e.winner_team,c=e.decided_on_penalties||!1,d=e.penalty_score||null,p=e.penalty_details||[],h=e=>{if(!e)return"";try{return new Date(e).toLocaleString(de(this.hass,this._config),{weekday:"short",month:"short",day:"numeric",hour:"2-digit",minute:"2-digit",hourCycle:"h23",...this._zone()})}catch{return e}},g=e=>fe(this._t(e)),u=g("bracket.tbd"),f=(this._stateObj()?.attributes?.rounds||[]).some((t=>"Final"===t.name&&(t.ties||[]).includes(e))),m=(e,t,a)=>{if(!e)return"";const n="pre"===e.state,o=n?null:e.home_team===i.name?e.home_score:e.away_score,r=n?null:e.home_team===s.name?e.home_score:e.away_score,c=null!=o?o:"–",d=null!=r?r:"–",p="in"===e.state&&e.in_penalty_shootout,f="in"===e.state?`<span style="color:#ef4444;font-weight:800;">⬤ ${g("status.live").toUpperCase()} ${p?`🎯 ${g("event.shootout")}`:fe(this._legTime(e,!0))}</span>`:"post"===e.state?`<span style="color:#94a3b8;font-size:11px;">${fe(this._legTime(e,!0))}</span>`:`<span style="color:#94a3b8;font-size:11px;">${fe(h(e.date))}</span>`,m=e.venue?`<div style="color:#94a3b8;font-size:11px;margin-top:4px;">📍 ${fe(e.venue)}</div>`:"";return`\n        <div style="margin-bottom:12px;">\n          ${t?`<div style="font-size:10px;font-weight:700;color:#6366f1;text-transform:uppercase;letter-spacing:0.1em;margin-bottom:6px;">${fe(t)}</div>`:""}\n          <div style="display:flex;align-items:center;justify-content:center;gap:16px;margin-bottom:6px;">\n            <span style="font-weight:${l&&l===i.name?"900":"700"};font-size:15px;flex:1;text-align:right;color:${l&&l===i.name?"#10b981":"inherit"};">${l&&l===i.name?"🏆 ":""}${i.name?fe(i.name):u}</span>\n            <span style="font-size:22px;font-weight:900;font-variant-numeric:tabular-nums;letter-spacing:0.05em;background:rgba(255,255,255,0.07);padding:4px 14px;border-radius:8px;">${fe(String(c))} – ${fe(String(d))}</span>\n            <span style="font-weight:${l&&l===s.name?"900":"700"};font-size:15px;flex:1;text-align:left;color:${l&&l===s.name?"#10b981":"inherit"};">${l&&l===s.name?"🏆 ":""}${s.name?fe(s.name):u}</span>\n          </div>\n          <div style="text-align:center;">${f}</div>\n          ${m}\n        </div>`},v=l?`<div style="margin-top:14px;padding:10px 16px;background:rgba(16,185,129,0.12);border:1px solid rgba(16,185,129,0.3);border-radius:10px;text-align:center;">\n           🏆 <strong>${fe(l)}</strong> ${g(/super bowl/i.test(n&&n.note||"")?"bracket.wins_super_bowl":f?"bracket.wins_final":"bracket.advances")}${c?` (${g("bracket.on_penalties")})`:""}\n         </div>`:"";let b=null,_=null;if(d&&l){const e=d.split("-").map(Number);2===e.length&&(b=l===i.name?e[0]:e[1],_=l===s.name?e[0]:e[1])}const x=n&&n.in_penalty_shootout||o&&o.in_penalty_shootout||r&&r.in_penalty_shootout,y=e=>{if(!e)return'<div style="display:flex;flex-direction:column;align-items:center;gap:2px;"><div style="width:22px;height:22px;border-radius:50%;background:rgba(148,163,184,0.12);border:1.5px dashed rgba(148,163,184,0.25);"></div><div style="height:9px;"></div></div>';const t=e.scored?"#10b981":"#ef4444",a=e.scored?"rgba(16,185,129,0.4)":"rgba(239,68,68,0.4)",i=e.scored?"✓":"✕",s=(e.player||"").split(" ").slice(-1)[0]||"";return`<div style="display:flex;flex-direction:column;align-items:center;gap:2px;"><div title="${fe(e.player||"")}" style="width:22px;height:22px;border-radius:50%;background:${t};display:flex;align-items:center;justify-content:center;color:white;font-size:10px;font-weight:900;box-shadow:0 2px 6px ${a};">${i}</div><div style="font-size:7.5px;color:#94a3b8;width:30px;text-align:center;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${fe(e.player||"")}">${fe(s)}</div></div>`},w=e=>{if(!c&&!x)return"";const t=e.filter((e=>e.team===i.name)),a=e.filter((e=>e.team===s.name)),n=Math.max(t.length,a.length),o=(e,t,a,i,s,o)=>{const r=n>0?Array.from({length:n},((e,t)=>i[t]||null)):[],l=o?"#10b981":"inherit";return`<div style="display:flex;align-items:flex-start;gap:10px;padding:10px 12px;border-radius:10px;${o?"background:rgba(16,185,129,0.08);border:1px solid rgba(16,185,129,0.22);":"background:rgba(255,255,255,0.03);border:1px solid transparent;"}">${a?`<img src="${fe(a)}" onerror="this.style.display='none'" style="width:26px;height:26px;object-fit:contain;flex-shrink:0;margin-top:3px;" />`:'<div style="width:26px;"></div>'}<span style="font-size:11px;font-weight:900;letter-spacing:0.04em;min-width:34px;padding-top:5px;">${fe(t||e.slice(0,3).toUpperCase())}</span>${null!=s?`<span style="font-size:17px;font-weight:900;color:${l};min-width:22px;text-align:center;padding-top:2px;">[${s}]</span>`:'<span style="min-width:22px;"></span>'}<div style="display:flex;gap:5px;flex-wrap:wrap;">${r.map(y).join("")}</div>${o?'<span style="margin-left:auto;padding-top:2px;font-size:14px;flex-shrink:0;">🏆</span>':""}</div>`};return`<div style="margin-top:12px;background:rgba(251,191,36,0.05);border:1px solid rgba(251,191,36,0.18);border-radius:12px;padding:12px 14px;"><div style="font-size:10px;font-weight:800;color:${x?"#ef4444":"#fbbf24"};text-transform:uppercase;letter-spacing:0.1em;margin-bottom:10px;${x?"animation:pulse 1s infinite;":""}">${x?"⬤":"🎯"} ${g("event.shootout")}</div>${o(i.name||"",i.abbrev||"",i.logo,t,b,l===i.name)}<div style="height:5px;"></div>${o(s.name||"",s.abbrev||"",s.logo,a,_,l===s.name)}</div>`},$=w(p),k=e.aggregate?`<div style="text-align:center;font-size:12px;color:#94a3b8;margin-top:6px;">${g("bracket.aggregate")}: <strong>${fe(e.aggregate)}</strong></div>`:"",z=n&&n.note||o&&o.note||"",C=n?h(n.date):o?h(o.date):"",S=`\n      <div style="background:var(--p-bg);color:var(--p-text);border-radius:20px;padding:24px;width:min(92vw,420px);position:relative;box-shadow:0 20px 60px rgba(0,0,0,0.5);max-height:85vh;overflow-y:auto;">\n        <button onclick="document.getElementById('sl-bracket-popup').remove()" style="position:absolute;top:14px;right:14px;background:var(--p-panel);border:none;border-radius:50%;width:30px;height:30px;font-size:18px;cursor:pointer;color:var(--p-text);display:flex;align-items:center;justify-content:center;line-height:1;">×</button>\n        ${z?`<div style="font-size:11px;font-weight:800;color:#6366f1;text-transform:uppercase;letter-spacing:0.12em;margin-bottom:12px;">${fe(z)}</div>`:""}\n        <div style="display:flex;align-items:center;justify-content:center;gap:12px;margin-bottom:18px;">\n          ${i.logo?`<img src="${fe(xe(i.logo,t))}" style="width:40px;height:40px;object-fit:contain;" onerror="${we(i.logo,t,a)}" />`:""}\n          <div style="text-align:center;">\n            <div style="font-size:14px;font-weight:800;">${i.name?fe(i.name):u} ${g("popup.vs")} ${s.name?fe(s.name):u}</div>\n            ${C?`<div style="font-size:11px;color:var(--p-sub);margin-top:2px;">${fe(C)}</div>`:""}\n          </div>\n          ${s.logo?`<img src="${fe(xe(s.logo,t))}" style="width:40px;height:40px;object-fit:contain;" onerror="${we(s.logo,t,a)}" />`:""}\n        </div>\n        <div style="border-top:1px solid var(--p-border);padding-top:14px;">\n          ${n?m(n,""):m(o,this._t("bracket.first_leg"))+m(r,this._t("bracket.second_leg"))}\n        </div>\n        <div id="sl-bracket-shootout-placeholder">${$}</div>\n        ${k}\n        ${v}\n      </div>`,E=me("sl-bracket-popup",this._isLight(),(()=>ve("sl-bracket-popup")));E.innerHTML=S;const T=this.hass?.states?.[this._config?.entity]?.attributes||{},P=n||o||r||{},A=c&&P.event_id&&T.competition_code&&T.sport?`https://site.api.espn.com/apis/site/v2/sports/${T.sport}/${T.competition_code}/summary?event=${P.event_id}`:null;c&&!p.length&&A&&fetch(A).then((e=>e.json())).then((e=>{const t=[];for(const a of e.shootout||[])for(const e of a.shots||[])t.push({team:a.team,player:e.player||"",scored:!!e.didScore,_n:e.shotNumber||0});t.sort(((e,t)=>e._n-t._n));const a=E.querySelector("#sl-bracket-shootout-placeholder");a&&(a.innerHTML=w(t))})).catch((()=>{}))}_renderTie(e){const t=e.team_a||{},a=e.team_b||{},i=e.leg1,s=e.leg2,n=e.single,o=e.winner_team,r=o&&t.name&&o===t.name,l=o&&a.name&&o===a.name,c=e.decided_on_penalties||!1,d=e.penalty_score||null,p=this._isDark(),h=this._t("bracket.tbd"),g=(e,t)=>e&&t&&t.name&&"pre"!==e.state?e.home_team===t.name?e.home_score:e.away_team===t.name?e.away_score:null:null,u=g(i,t),f=g(i,a),m=g(s,t),v=g(s,a),b=g(n,t),_=g(n,a),x=i&&"in"===i.state||s&&"in"===s.state||n&&"in"===n.state,y=i&&i.in_penalty_shootout||s&&s.in_penalty_shootout||n&&n.in_penalty_shootout,w=!i&&!n,$=[n,s,i].find((e=>e&&"in"===e.state))||(n&&"post"===n.state?n:null),k=!$||y||c?"":this._legTime($);let z=null,C=null;if(c&&d){const e=d.split("-").map(Number);2!==e.length||isNaN(e[0])||isNaN(e[1])||(r?(z=e[0],C=e[1]):l&&(C=e[0],z=e[1]))}return U`
      <div class="tie ${x?"live":""} ${e.completed?"done":""} clickable" @click=${()=>this._showTieDetail(e)}>
        <div class="tie-row ${r?"winner":""} ${l?"loser":""}">
          <img src="${xe(t.logo,p)}" onerror="${we(t.logo,p)}" alt="${t.name}" />
          <span class="tname">${t.name||h}${r&&c?U`<span class="pen-crown"> ✓</span>`:""}</span>
          <span class="legs">
            ${n?U`
              <span class="leg">${this._formatScore(b)}${null!==z?U`<span class="pen-sub">(${z}P)</span>`:""}</span>
            `:U`
              <span class="leg">${this._formatScore(u)}</span>
              <span class="leg">${this._formatScore(m)}</span>
            `}
          </span>
        </div>
        <div class="tie-row ${l?"winner":""} ${r?"loser":""}">
          <img src="${xe(a.logo,p)}" onerror="${we(a.logo,p)}" alt="${a.name}" />
          <span class="tname">${a.name||h}${l&&c?U`<span class="pen-crown"> ✓</span>`:""}</span>
          <span class="legs">
            ${n?U`
              <span class="leg">${this._formatScore(_)}${null!==C?U`<span class="pen-sub">(${C}P)</span>`:""}</span>
            `:U`
              <span class="leg">${this._formatScore(f)}</span>
              <span class="leg">${this._formatScore(v)}</span>
            `}
          </span>
        </div>
        <div class="tie-foot">
          ${x?U`<span class="live-badge"><span class="dot"></span>${y?`🎯 ${this._t("event.penalties")}`:this._t("status.live")}</span>`:""}
          ${k?U`<span class="date">${k}</span>`:""}
          ${c?U`<span class="agg pen-badge">🎯 ${this._t("status.pens")}${d?` ${d}`:""}</span>`:""}
          ${e.aggregate?U`<span class="agg">${this._t("bracket.agg")} ${e.aggregate}</span>`:""}
          ${e.tied?U`<span class="agg tied">${this._t("bracket.tied_agg")}</span>`:""}
          ${e.completed||x||!e.first_leg_date?"":U`<span class="date">${this._formatDate(e.first_leg_date)}</span>`}
          ${w?U`<span class="date pending">${this._t("bracket.tbd")}</span>`:""}
        </div>
      </div>
    `}_aggregateFor(e,t){if(!t||!t.name)return null;const a=(e,t)=>e&&t&&t.name&&"pre"!==e.state?e.home_team===t.name?e.home_score:e.away_team===t.name?e.away_score:null:null;if(e.single)return a(e.single,t);let i=0,s=!1;const n=a(e.leg1,t),o=a(e.leg2,t);return null!=n&&(i+=n,s=!0),null!=o&&(i+=o,s=!0),s?i:null}_renderMiniTie(e){const t=e.team_a||{},a=e.team_b||{},i=this._aggregateFor(e,t),s=this._aggregateFor(e,a),n=e.winner_team,o=n&&t.name&&n===t.name,r=n&&a.name&&n===a.name,l=e.leg1&&"in"===e.leg1.state||e.leg2&&"in"===e.leg2.state||e.single&&"in"===e.single.state,c=e.leg1&&e.leg1.in_penalty_shootout||e.leg2&&e.leg2.in_penalty_shootout||e.single&&e.single.in_penalty_shootout,d=!e.leg1&&!e.single,p=e.decided_on_penalties||!1,h=t.abbrev||(t.name?t.name.substring(0,3).toUpperCase():this._t("bracket.tbd")),g=a.abbrev||(a.name?a.name.substring(0,3).toUpperCase():this._t("bracket.tbd")),u=this._isDark();return U`
      <div class="mini-tie ${l?"live":""} ${e.completed?"done":""} ${d?"pending":""} ${p?"penalties":""}" @click=${d?null:()=>this._showTieDetail(e)} style="${d?"":"cursor:pointer"}">
        <div class="mini-team ${o?"winner":""} ${r?"loser":""}">
          ${t.logo?U`<img src="${xe(t.logo,u)}" onerror="${we(t.logo,u)}" alt="${t.name}" />`:U`<div class="logo-ph"></div>`}
          <span class="abbr">${h}</span>
          <span class="agg-num">${null!==i?i:"-"}${o&&p?U`<span class="mini-pen-mark">P</span>`:""}</span>
        </div>
        <div class="mini-team ${r?"winner":""} ${o?"loser":""}">
          ${a.logo?U`<img src="${xe(a.logo,u)}" onerror="${we(a.logo,u)}" alt="${a.name}" />`:U`<div class="logo-ph"></div>`}
          <span class="abbr">${g}</span>
          <span class="agg-num">${null!==s?s:"-"}${r&&p?U`<span class="mini-pen-mark">P</span>`:""}</span>
        </div>
        ${l?U`<span class="mini-live"><span class="dot ${c?"shootout":""}"></span></span>`:""}
      </div>
    `}_renderTreeRound(e,t){return U`
      <div class="tree-col">
        <div class="tree-col-label">
          <span class="tree-col-label-en">${this._t(t)}</span>
        </div>
        <div class="tree-col-ties">
          ${e.map((e=>this._renderMiniTie(e)))}
        </div>
      </div>
    `}_renderArrows(e,t){if(e<=0)return"";const a=2*e,i=[],s="left"===t,n=`arrow-${t}`;for(let t=0;t<e;t++){const o=(2*t+.5)/a*100,r=(2*t+1.5)/a*100,l=(t+.5)/e*100;s?(i.push(I`<line x1="0" y1="${o}%" x2="50%" y2="${o}%" stroke-linecap="round" />`),i.push(I`<line x1="0" y1="${r}%" x2="50%" y2="${r}%" stroke-linecap="round" />`),i.push(I`<line x1="50%" y1="${o}%" x2="50%" y2="${r}%" />`),i.push(I`<line x1="50%" y1="${l}%" x2="100%" y2="${l}%" marker-end="url(#${n})" />`)):(i.push(I`<line x1="100%" y1="${o}%" x2="50%" y2="${o}%" stroke-linecap="round" />`),i.push(I`<line x1="100%" y1="${r}%" x2="50%" y2="${r}%" stroke-linecap="round" />`),i.push(I`<line x1="50%" y1="${o}%" x2="50%" y2="${r}%" />`),i.push(I`<line x1="50%" y1="${l}%" x2="0" y2="${l}%" marker-end="url(#${n})" />`))}const o=s?I`<marker id="${n}" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="7" markerHeight="7" markerUnits="strokeWidth" overflow="visible"><path d="M0,0 L10,5 L0,10 z" fill="var(--cl-accent)" /></marker>`:I`<marker id="${n}" viewBox="0 0 10 10" refX="0" refY="5" markerWidth="7" markerHeight="7" markerUnits="strokeWidth" overflow="visible"><path d="M10,0 L0,5 L10,10 z" fill="var(--cl-accent)" /></marker>`;return U`
      <div class="tree-arrows ${t}">
        <svg class="connector-svg ${t}" preserveAspectRatio="none">
          <defs>${o}</defs>
          ${i}
        </svg>
      </div>
    `}_renderTree(e){const t=t=>{const a=e.filter((e=>e.size===t));if(0===a.length)return null;return a.find((e=>"Knockout Playoffs"!==e.name&&"Preliminary Round"!==e.name))||a[a.length-1]},a=e.find((e=>"Knockout Playoffs"===e.name)),i=t(16),s=t(8),n=t(4),o=t(2),r=t(1),l=e=>{if(!e)return{left:[],right:[]};const t=e.ties||[],a=Math.ceil(t.length/2);return{left:t.slice(0,a),right:t.slice(a)}},c=l(i),d=l(s),p=l(n),h=l(o),g=this.treeShowPlayoffs?l(a):null,u=r?r.ties[0]:null;return U`
      <div class="tree-wrap">
        <div class="tree">
          <div class="tree-half left">
            ${c.left.length?U`
              ${this._renderTreeRound(c.left,"round.r32")}
              ${d.left.length?this._renderArrows(d.left.length,"left"):""}
            `:""}
            ${g&&g.left.length?U`
              ${this._renderTreeRound(g.left,"round.knockout_playoffs")}
              ${d.left.length?this._renderArrows(d.left.length,"left"):""}
            `:""}
            ${d.left.length?this._renderTreeRound(d.left,"round.r16"):""}
            ${d.left.length&&p.left.length?this._renderArrows(p.left.length,"left"):""}
            ${p.left.length?this._renderTreeRound(p.left,"round.quarterfinals"):""}
            ${p.left.length&&h.left.length?this._renderArrows(h.left.length,"left"):""}
            ${h.left.length?this._renderTreeRound(h.left,"round.semifinals"):""}
            ${h.left.length?this._renderArrows(1,"left"):""}
          </div>

          <div class="tree-center">
            <div class="trophy">🏆</div>
            <div class="trophy-label">${this._t("round.final")}</div>
            ${u?U`<div class="final-tie-wrap">${this._renderMiniTie(u)}</div>`:U`<div class="final-placeholder">${this._t("bracket.tbd")}</div>`}
          </div>

          <div class="tree-half right">
            ${h.right.length?this._renderArrows(1,"right"):""}
            ${h.right.length?this._renderTreeRound(h.right,"round.semifinals"):""}
            ${h.right.length&&p.right.length?this._renderArrows(h.right.length,"right"):""}
            ${p.right.length?this._renderTreeRound(p.right,"round.quarterfinals"):""}
            ${p.right.length&&d.right.length?this._renderArrows(p.right.length,"right"):""}
            ${d.right.length?this._renderTreeRound(d.right,"round.r16"):""}
            ${g&&g.right.length?U`
              ${d.right.length?this._renderArrows(d.right.length,"right"):""}
              ${this._renderTreeRound(g.right,"round.knockout_playoffs")}
            `:""}
            ${c.right.length?U`
              ${d.right.length?this._renderArrows(d.right.length,"right"):""}
              ${this._renderTreeRound(c.right,"round.r32")}
            `:""}
          </div>
        </div>
      </div>
    `}_clinchText(e){const t=`clinch.${e}`,a=this._t(t);return a===t?e:a}_renderPictureTeam(e,t){return U`
      <div class="pp-team">
        <span class="pp-seed">${e.seed}</span>
        <img src="${xe(e.logo,this._isDark())}" onerror="${we(e.logo,this._isDark())}" alt="" />
        <span class="pp-name">
          ${e.name}
          ${e.clinch_text?U`<span class="pp-clinch">${this._clinchText(e.clinch_text)}</span>`:""}
        </span>
        ${t?U`<span class="pp-badge">${t}</span>`:""}
        <span class="pp-record">${e.record}</span>
      </div>
    `}_renderPlayoffPicture(e){return U`
      <ha-card class="${this.compactMode?"compact":""}">
        <div class="hero-bg"></div>
        ${this.hideHeader?U`<div class="pp-today">${this._t("picture.if_today")}</div>`:U`
          <div class="bracket-header">
            <div class="header-icon">🏈</div>
            <div class="header-text">
              <div class="title">${this._t("picture.title")}</div>
              <div class="pp-today">${this._t("picture.if_today")}</div>
            </div>
          </div>
        `}
        <div class="pp">
          ${e.conferences.map((e=>U`
            <section class="pp-conf">
              <div class="round-name"><span class="round-name-en">${e.abbrev||e.name}</span></div>
              <div class="tie pp-bye">${this._renderPictureTeam(e.bye,this._t("picture.week_off"))}</div>
              <div class="pp-label">${this._t("picture.wild_card")}</div>
              ${e.games.map((e=>U`
                <div class="tie">
                  ${this._renderPictureTeam(e.home,this._t("picture.home"))}
                  ${this._renderPictureTeam(e.away)}
                </div>
              `))}
              ${e.hunt.length?U`
                <div class="pp-label pp-line">${this._t("picture.hunt")}</div>
                <div class="pp-hunt">${e.hunt.map((e=>this._renderPictureTeam(e)))}</div>
              `:""}
            </section>
          `))}
        </div>
      </ha-card>
    `}_renderPlayerHeader(e,t,a){return this.hideHeader?a?U`<div class="pp-today">${a}</div>`:"":U`
      <div class="bracket-header">
        <div class="header-icon">${e}</div>
        <div class="header-text">
          <div class="title">${t}</div>
          ${a?U`<div class="pp-today">${a}</div>`:""}
        </div>
      </div>
    `}_renderPlayer(e,t,a){return U`
      <div class="pp-team player">
        <span class="pp-seed">${e.place}</span>
        <img src="${((e,t)=>/^\d+$/.test(e.id||"")?`https://a.espncdn.com/i/headshots/nfl/players/full/${e.id}.png`:xe(Ne(e.abbrev),t))(e,this._isDark())}" onerror="${((e,t)=>{const a=Ne(e.abbrev);return`this.onerror=function(){${we(a,t)}};this.classList.add('is-logo');this.src='${xe(a,t)}'`})(e,this._isDark())}" alt="" />
        <span class="pp-name">${e.name}<span class="player-team">${t}</span></span>
        ${void 0===a?"":U`<span class="pp-record">${a}</span>`}
      </div>
    `}_renderMvpRace(e){return e.length?U`
      <ha-card>
        <div class="hero-bg"></div>
        ${this._renderPlayerHeader("🏅",this._t("players.mvp"),this._t("players.bookmakers"))}
        <div class="players-list">
          ${e.map((e=>this._renderPlayer(e,[e.position,e.team].filter(Boolean).join(" · "))))}
        </div>
      </ha-card>
    `:(this.nothingToShow=!0,ct(this)?U`<ha-card class="empty">${this._t("players.no_race")}</ha-card>`:U``)}_renderLeaders(e){const t=e?.categories||[];if(!t.length)return U`<ha-card class="empty">${this._t("players.empty")}</ha-card>`;const a=this._t(3===e.season_type?"phase.playoffs":"phase.regular_season"),i=de(this.hass,this._config);return U`
      <ha-card class="${this.compactMode?"compact":""}">
        <div class="hero-bg"></div>
        ${this._renderPlayerHeader("🏈",this._t("players.leaders"),[e.season,a].filter(Boolean).join(" · "))}
        <div class="pp">
          ${t.map((e=>{return U`
            <section class="pp-conf">
              <div class="pp-label">${this._t("leader."+e.name)}</div>
              <div class="tie">
                ${(t=e.players,t.map((e=>({...e,place:1+t.filter((t=>t.value>e.value)).length})))).map((e=>this._renderPlayer(e,e.team,e.value.toLocaleString(i))))}
              </div>
            </section>
          `;var t}))}
        </div>
      </ha-card>
    `}render(){if(!this.hass||!this._config)return U``;this.nothingToShow=!1;const e=this._stateObj();if(!e)return U`<ha-card class="empty">${this._t("generic.unknown_entity")}: ${this._config.entity}</ha-card>`;const t=$e(e);if(t&&"mvp"===this.show)return this._renderMvpRace(e.attributes.mvp_race||[]);if(t&&"leaders"===this.show)return this._renderLeaders(e.attributes.player_leaders);const a=t?"list":this._cardStyle,i=e.attributes.playoff_picture;if(i&&(i.conferences||[]).length)return this._renderPlayoffPicture(i);const s=e.attributes.rounds||[];return 0===s.length?U`
        <ha-card class="empty">
          <div class="hero-bg"></div>
          <div class="empty-state">
            <div class="empty-icon">🏆</div>
            <div class="empty-title">${this._t(t?"picture.empty.title":"bracket.empty.title")}</div>
            <div class="empty-sub">${this._t(t?"picture.empty.sub":"bracket.empty.sub")}</div>
          </div>
        </ha-card>
      `:U`
      <ha-card class="${this.compactMode?"compact":""} style-${a}">
        <div class="hero-bg"></div>
        ${this.hideHeader?"":U`
          <div class="bracket-header">
            <div class="header-icon">🏆</div>
            <div class="header-text">
              <div class="title">${this._t("card.bracket")}</div>
              <div class="subtitle">${e.state}</div>
            </div>
          </div>
        `}

        ${"tree"===a?this._renderTree(s):U`
          <div class="rounds-container">
            ${s.map((e=>U`
              <div class="round">
                <div class="round-name">
                  <span class="round-name-en">${this._localizeRoundName(e)}</span>
                </div>
                <div class="round-ties">
                  ${e.ties.map((e=>this._renderTie(e)))}
                </div>
              </div>
            `))}
          </div>
        `}
      </ha-card>
    `}static get styles(){return[he,n`
      :host {
        --cl-accent: #6366f1;
        --cl-accent-2: #ec4899;
        --cl-live: #ef4444;
        --cl-live-glow: rgba(239,68,68,0.5);
        --cl-green: #10b981;
        --cl-gold: #fbbf24;
        --cl-card-2: rgba(255,255,255,0.05);
        --cl-divider: rgba(255,255,255,0.08);
        --cl-glass-border: rgba(255,255,255,0.08);
      }
      ha-card {
        position: relative;
        overflow: hidden;
        border-radius: 20px;
        padding: 0;
        box-shadow: 0 4px 24px rgba(0,0,0,0.15);
        background: var(--cl-bg);
        color: var(--cl-text);
      }
      ha-card.empty {
        padding: 24px;
        text-align: center;
        color: var(--cl-text-2);
      }
      .empty-state {
        display: flex; flex-direction: column;
        align-items: center; gap: 8px;
        padding: 24px;
      }
      .empty-icon { font-size: 38px; opacity: 0.4; }
      .empty-title { font-weight: 800; color: var(--cl-text); }
      .empty-sub { font-size: 12px; color: var(--cl-text-2); }

      .hero-bg {
        position: absolute; inset: 0; z-index: 0;
        background:
          radial-gradient(ellipse at 0% 0%, rgba(99,102,241,0.10), transparent 50%),
          radial-gradient(ellipse at 100% 100%, rgba(251,191,36,0.10), transparent 50%);
        pointer-events: none;
      }

      .bracket-header {
        position: relative; z-index: 1;
        display: flex; align-items: center; gap: 12px;
        padding: 16px 18px;
        border-bottom: 1px solid var(--cl-divider);
      }
      .header-icon {
        width: 40px; height: 40px;
        border-radius: 12px;
        background: linear-gradient(135deg, var(--cl-gold), #d97706);
        display: flex; align-items: center; justify-content: center;
        font-size: 22px;
        box-shadow: 0 4px 16px rgba(251,191,36,0.4);
      }
      .header-text .title {
        font-size: 18px; font-weight: 900;
        letter-spacing: -0.02em;
        color: var(--cl-text);
      }
      .header-text .title-it {
        font-size: 13px;
        font-weight: 600;
        color: var(--cl-text-2);
        margin-left: 4px;
        opacity: 0.85;
      }
      .header-text .subtitle {
        font-size: 11px;
        color: var(--cl-text-2);
        margin-top: 2px;
        font-weight: 600;
      }

      .rounds-container {
        position: relative; z-index: 1;
        display: flex;
        gap: 16px;
        padding: 18px;
        overflow-x: auto;
      }
      .round {
        flex: 1 0 240px;
        min-width: 240px;
        display: flex; flex-direction: column;
        gap: 8px;
        justify-content: space-around;
      }
      .round-name {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 2px;
        text-align: center;
        padding: 6px 12px;
        border-radius: 12px;
        background: rgba(99,102,241,0.12);
        align-self: center;
        margin-bottom: 4px;
      }
      .round-name-en {
        font-size: 11px;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.12em;
        color: var(--cl-accent);
        line-height: 1;
      }
      .round-name-it {
        font-size: 9px;
        font-weight: 600;
        color: var(--cl-text-2);
        opacity: 0.85;
        line-height: 1;
      }
      .round-ties {
        display: flex; flex-direction: column;
        gap: 12px;
        justify-content: space-around;
        flex: 1;
      }

      .tie {
        background: var(--cl-card-2);
        border: 1px solid var(--cl-glass-border);
        border-radius: 12px;
        padding: 10px 12px;
        transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
        position: relative;
      }
      .tie.clickable {
        cursor: pointer;
      }
      .tie:hover {
        border-color: var(--cl-accent);
        transform: translateY(-2px);
      }
      .tie.live {
        border-color: var(--cl-live);
        box-shadow: 0 0 0 1px var(--cl-live), 0 0 20px var(--cl-live-glow);
        animation: tie-pulse 2s ease-in-out infinite;
      }
      @keyframes tie-pulse {
        0%, 100% { box-shadow: 0 0 0 1px var(--cl-live), 0 0 20px var(--cl-live-glow); }
        50% { box-shadow: 0 0 0 2px var(--cl-live), 0 0 30px var(--cl-live-glow); }
      }
      .tie.done {
        border-color: rgba(16,185,129,0.3);
      }

      .tie-row {
        display: grid;
        grid-template-columns: 22px 1fr auto;
        align-items: center;
        gap: 10px;
        padding: 5px 0;
      }
      .tie-row + .tie-row {
        border-top: 1px solid var(--cl-divider);
      }
      .tie-row img {
        width: 22px; height: 22px;
        object-fit: contain;
      }
      .tie-row .tname {
        font-size: 13px;
        font-weight: 600;
        line-height: 1.2;
        color: var(--cl-text);
        letter-spacing: -0.01em;
      }
      .tie-row.winner .tname { font-weight: 800; }
      .tie-row.loser .tname { color: var(--cl-text-2); }
      .tie-row.loser img { opacity: 0.55; }

      .legs {
        display: inline-flex;
        gap: 4px;
      }
      .leg {
        min-width: 22px;
        text-align: center;
        font-size: 13px;
        font-weight: 800;
        font-variant-numeric: tabular-nums;
        padding: 2px 6px;
        border-radius: 6px;
        background: rgba(255,255,255,0.06);
        color: var(--cl-text);
      }
      .tie-row.winner .leg {
        background: rgba(16,185,129,0.2);
        color: var(--cl-green);
      }
      .tie-row.loser .leg {
        opacity: 0.5;
      }

      .tie-foot {
        margin-top: 8px;
        padding-top: 8px;
        border-top: 1px dashed var(--cl-divider);
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 6px;
        flex-wrap: wrap;
      }
      .agg {
        font-size: 10px;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.06em;
        color: var(--cl-green);
        padding: 2px 8px;
        background: rgba(16,185,129,0.12);
        border-radius: 6px;
      }
      .agg.tied {
        color: var(--cl-gold);
        background: rgba(251,191,36,0.12);
      }
      .agg.pen-badge {
        color: var(--cl-gold);
        background: rgba(251,191,36,0.12);
      }
      .pen-crown {
        font-size: 10px;
        color: var(--cl-green);
        font-weight: 900;
        margin-left: 2px;
      }
      .pen-sub {
        font-size: 9px;
        font-weight: 700;
        color: var(--cl-gold);
        margin-left: 1px;
        opacity: 0.9;
      }
      .date {
        font-size: 10px;
        font-weight: 700;
        color: var(--cl-text-2);
        text-transform: uppercase;
        letter-spacing: 0.06em;
      }
      .date.pending {
        color: var(--cl-accent);
      }
      .live-badge {
        display: inline-flex; align-items: center; gap: 5px;
        background: linear-gradient(135deg, var(--cl-live), #f97316);
        color: white;
        padding: 2px 8px;
        border-radius: 999px;
        font-size: 9px;
        font-weight: 800;
        letter-spacing: 0.08em;
        text-transform: uppercase;
      }
      .live-badge .dot {
        width: 5px; height: 5px;
        border-radius: 50%;
        background: white;
        animation: dot-pulse 1.2s ease-in-out infinite;
      }
      @keyframes dot-pulse {
        0%, 100% { opacity: 1; transform: scale(1); }
        50% { opacity: 0.3; transform: scale(0.7); }
      }

      /* Compact mode (vertical, single column per round) */
      ha-card.compact .rounds-container {
        flex-direction: column;
        overflow-x: visible;
      }
      ha-card.compact .round {
        flex: none;
        min-width: 0;
      }

      @media (max-width: 600px) {
        ha-card.style-list .rounds-container {
          flex-direction: column;
        }
        ha-card.style-list .round {
          flex: none;
          min-width: 0;
        }
      }

      /* ============== NFL PLAYOFF PICTURE ============== */
      .pp {
        position: relative; z-index: 1;
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(min(100%, 270px), 1fr));
        gap: 24px 18px;
        padding: 16px;
      }
      ha-card.compact .pp { grid-template-columns: 1fr; }
      .pp-conf {
        display: flex; flex-direction: column;
        gap: 8px;
        min-width: 0;
      }
      .pp-conf .round-name-en { font-size: 14px; color: var(--cl-text); }
      .pp-conf .tie { padding: 4px 12px; }
      .pp-conf .tie:hover { transform: none; border-color: var(--cl-glass-border); }
      .pp-conf .pp-bye, .pp-conf .pp-bye:hover { border-color: var(--cl-gold); }
      .pp-today {
        position: relative; z-index: 1;
        font-size: 13px; font-weight: 700;
        color: var(--cl-text-2);
      }
      ha-card > .pp-today { padding: 14px 16px 0; }
      .pp-label {
        font-size: 12px; font-weight: 800;
        color: var(--cl-text-2);
        margin-top: 4px;
      }
      .pp-line {
        margin-top: 8px; padding-top: 12px;
        border-top: 2px dashed var(--cl-text-2);
      }
      .pp-team {
        display: flex; align-items: center;
        gap: 10px;
        min-height: 40px;
        padding: 3px 0;
        color: var(--cl-text);
      }
      .tie .pp-team + .pp-team { border-top: 1px solid var(--cl-divider); }
      .pp-seed {
        flex: 0 0 18px;
        text-align: center;
        font-size: 14px; font-weight: 900;
        font-variant-numeric: tabular-nums;
      }
      .pp-team img { flex: none; width: 28px; height: 28px; object-fit: contain; }
      .pp-name {
        flex: 1 1 auto; min-width: 0;
        font-size: 15px; font-weight: 700; line-height: 1.2;
      }
      .pp-clinch {
        display: block;
        margin-top: 1px;
        font-size: 12px; font-weight: 700;
        color: #34d399;
      }
      :host([data-skin="light"]) .pp-clinch { color: #047857; }
      .pp-badge {
        flex: none;
        font-size: 11px; font-weight: 800;
        padding: 2px 8px;
        border-radius: 999px;
        border: 1px solid var(--cl-chip-border);
        background: var(--cl-chip-bg);
      }
      .pp-record {
        flex: none;
        min-width: 44px;
        text-align: right;
        font-size: 14px; font-weight: 800;
        font-variant-numeric: tabular-nums;
      }
      .pp-hunt { padding: 0 12px; }
      .pp-hunt .pp-team { min-height: 34px; }

      /* ============== NFL PLAYERS ============== */
      .players-list { position: relative; z-index: 1; padding: 8px 16px 12px; }
      .players-list .player + .player { border-top: 1px solid var(--cl-divider); }
      .player { padding: 8px 0; }
      .pp-team.player img {
        width: 48px; height: 48px;
        border-radius: 50%;
        object-fit: cover; object-position: top;
        background: var(--cl-chip-bg);
      }
      .pp-team.player img.is-logo { border-radius: 0; object-fit: contain; background: none; }
      .player-team {
        display: block;
        margin-top: 2px;
        font-size: 13px; font-weight: 600;
        color: var(--cl-text-2);
      }

      /* ============== STYLE: TREE ============== */
      .tree-wrap {
        position: relative;
        z-index: 1;
        overflow-x: auto;
        padding: 24px 12px 24px;
      }
      .tree {
        display: flex;
        align-items: stretch;
        justify-content: center;
        min-height: 480px;
        gap: 0;
      }
      .tree-half {
        flex: 1;
        display: flex;
        align-items: stretch;
        min-width: 0;
      }
      /* Niente row-reverse: per la "specularità" del lato destro renderizziamo
         direttamente i figli nell'ordine SF→QF→R16 (vedi _renderTree). */

      .tree-col {
        flex: 1;
        display: flex;
        flex-direction: column;
        padding: 0 6px;
        min-width: 110px;
        max-width: 140px;
      }
      .tree-col-label {
        text-align: center;
        padding: 4px 8px;
        background: rgba(99,102,241,0.12);
        border-radius: 8px;
        margin-bottom: 10px;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 1px;
      }
      .tree-col-label-en {
        font-size: 9px;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.1em;
        color: var(--cl-accent);
        line-height: 1;
      }
      .tree-col-label-it {
        font-size: 8px;
        font-weight: 600;
        color: var(--cl-text-2);
        line-height: 1;
        opacity: 0.85;
      }
      .tree-col-ties {
        flex: 1;
        display: flex;
        flex-direction: column;
        justify-content: space-around;
        gap: 6px;
        position: relative;
      }

      /* SVG bracket arrow connectors — colonne più larghe e con frecce sempre visibili */
      .tree-arrows {
        flex: 0 0 36px;
        min-width: 36px;
        display: flex;
        align-items: stretch;
        padding-top: 44px; /* compensa la label dei round */
        padding-bottom: 0;
      }
      .connector-svg {
        width: 100%;
        height: 100%;
        stroke: var(--cl-accent);
        stroke-width: 2;
        fill: none;
        overflow: visible;
        display: block;
      }
      .connector-svg .arrow-head {
        fill: var(--cl-accent);
        stroke: none;
      }

      /* Mini tie card */
      .mini-tie {
        background: var(--cl-bg);
        border: 1.5px solid var(--cl-accent);
        border-radius: 10px;
        padding: 7px 9px;
        display: flex;
        flex-direction: column;
        gap: 2px;
        transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
        position: relative;
        box-shadow: 0 2px 8px rgba(99,102,241,0.15);
      }
      .mini-tie:hover {
        border-color: var(--cl-accent);
        transform: scale(1.04);
        z-index: 5;
      }
      .mini-tie.live {
        border-color: var(--cl-live);
        box-shadow: 0 0 0 1px var(--cl-live), 0 0 16px var(--cl-live-glow);
        animation: tie-pulse 2s ease-in-out infinite;
      }
      .mini-tie.done {
        border-color: rgba(16,185,129,0.3);
      }
      .mini-tie.pending {
        opacity: 0.55;
        background: transparent;
        border-style: dashed;
      }
      .mini-team {
        display: grid;
        grid-template-columns: 18px 1fr auto;
        align-items: center;
        gap: 6px;
        padding: 2px 0;
      }
      .mini-team img {
        width: 18px; height: 18px;
        object-fit: contain;
      }
      .mini-team .logo-ph {
        width: 18px; height: 18px;
        border-radius: 50%;
        background: var(--cl-card-2);
      }
      .mini-team .abbr {
        font-size: 11px;
        font-weight: 700;
        color: var(--cl-text);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        letter-spacing: -0.01em;
      }
      .mini-team .agg-num {
        font-size: 12px;
        font-weight: 800;
        font-variant-numeric: tabular-nums;
        min-width: 14px;
        text-align: right;
        color: var(--cl-text-2);
      }
      .mini-team.winner .abbr {
        font-weight: 800;
      }
      .mini-team.winner .agg-num {
        color: var(--cl-green);
      }
      .mini-team.loser .abbr {
        color: var(--cl-text-2);
      }
      .mini-team.loser img {
        opacity: 0.5;
      }
      .mini-team.loser .agg-num {
        opacity: 0.55;
      }
      .mini-live {
        position: absolute;
        top: -3px; right: -3px;
        width: 10px; height: 10px;
      }
      .mini-live .dot {
        display: block;
        width: 10px; height: 10px;
        border-radius: 50%;
        background: var(--cl-live);
        box-shadow: 0 0 8px var(--cl-live-glow);
        animation: dot-pulse 1.2s ease-in-out infinite;
      }
      .mini-live .dot.shootout {
        background: var(--cl-gold);
        box-shadow: 0 0 8px rgba(251,191,36,0.5);
      }
      .mini-pen-mark {
        font-size: 8px;
        font-weight: 900;
        color: var(--cl-gold);
        margin-left: 1px;
        vertical-align: super;
      }

      /* Tree center (trophy + final) */
      .tree-center {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 20px 16px;
        gap: 14px;
        min-width: 200px;
        flex: 0 0 200px;
        position: relative;
      }
      .tree-center::before {
        content: '';
        position: absolute;
        inset: 20% 8%;
        background:
          radial-gradient(circle at center, rgba(251,191,36,0.20), transparent 65%);
        pointer-events: none;
        border-radius: 50%;
      }
      .trophy {
        position: relative;
        font-size: 64px;
        line-height: 1;
        filter: drop-shadow(0 4px 24px rgba(251,191,36,0.7));
        animation: trophy-shine 4s ease-in-out infinite;
        z-index: 2;
      }
      @keyframes trophy-shine {
        0%, 100% { filter: drop-shadow(0 4px 24px rgba(251,191,36,0.7)); transform: scale(1); }
        50% { filter: drop-shadow(0 4px 36px rgba(251,191,36,1)) drop-shadow(0 0 12px #fbbf24); transform: scale(1.04); }
      }
      .trophy-label {
        position: relative;
        font-size: 12px;
        font-weight: 900;
        text-transform: uppercase;
        letter-spacing: 0.18em;
        background: linear-gradient(135deg, var(--cl-gold), #d97706);
        -webkit-background-clip: text;
        background-clip: text;
        -webkit-text-fill-color: transparent;
        text-align: center;
        z-index: 2;
      }
      .trophy-label-it {
        font-weight: 600;
        opacity: 0.85;
      }
      .final-tie-wrap {
        position: relative;
        width: 100%;
        max-width: 170px;
        z-index: 2;
      }
      .final-tie-wrap .mini-tie {
        background: linear-gradient(135deg, rgba(251,191,36,0.12), rgba(251,191,36,0.02));
        border-color: rgba(251,191,36,0.4);
        box-shadow: 0 4px 16px rgba(251,191,36,0.2);
      }
      .final-tie-wrap .mini-team.winner .agg-num {
        color: var(--cl-gold);
      }
      .final-placeholder {
        position: relative;
        font-size: 11px;
        font-weight: 800;
        color: var(--cl-text-2);
        padding: 8px 14px;
        background: var(--cl-card-2);
        border: 1px dashed var(--cl-glass-border);
        border-radius: 8px;
        letter-spacing: 0.1em;
      }

      /* Mobile per tree */
      @media (max-width: 720px) {
        ha-card.style-tree .tree-col {
          min-width: 100px;
        }
        ha-card.style-tree .tree-center {
          min-width: 140px;
        }
        ha-card.style-tree .trophy {
          font-size: 56px;
        }
      }
      @media (max-width: 520px) {
        ha-card.style-tree .tree {
          flex-direction: column;
          min-height: 0;
        }
        ha-card.style-tree .tree-half {
          flex-direction: row;
        }
        ha-card.style-tree .tree-half.right {
          flex-direction: row;
        }
        ha-card.style-tree .tree-center {
          order: -1;
          padding: 12px;
        }
      }
    `]}}),window.customCards=window.customCards||[],window.customCards.push({type:"sports-live-bracket",name:"Sports Live Bracket",description:"Knockout bracket for cup competitions; NFL playoff picture, MVP race and player leaders."}),customElements.define("sports-live-bracket-editor",class extends oe{static get properties(){return{_config:{type:Object},hass:{type:Object},entities:{type:Array}}}constructor(){super(),this.entities=[]}static get styles(){return n`
      .card-config { display: flex; flex-direction: column; gap: 16px; }
      .option { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
      label { font-size: 14px; color: var(--primary-text-color); }
      .field-label { display: block; font-size: 12px; color: var(--secondary-text-color); margin-bottom: 4px; font-weight: 600; }
      select {
        width: 100%; padding: 10px 12px; font-size: 14px;
        border-radius: 8px;
        border: 1px solid var(--divider-color, rgba(0,0,0,0.12));
        background: var(--card-background-color, #fff);
        color: var(--primary-text-color, #000);
        box-sizing: border-box;
      }
      h3 { margin: 8px 0 0; font-size: 13px; text-transform: uppercase; letter-spacing: 0.05em; color: var(--secondary-text-color); }
      .hint { font-size: 12px; color: var(--secondary-text-color); }
    `}setConfig(e){if(!e)throw new Error("Invalid configuration");this._config={...e}}get config(){return this._config}updated(e){e.has("hass")&&this._fetchEntities()}_fireConfigChanged(e){this._config=e,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0})),this.requestUpdate()}_entityChanged(e){if(!this._config)return;const t=e.detail.value;t!==this._config.entity&&this._fireConfigChanged({...this._config,entity:t})}_switchChanged(e){if(!this._config)return;const t=e.target;if(!t.dataset||!t.dataset.configValue)return;const a=t.dataset.configValue,i=t.checked;this._config[a]!==i&&this._fireConfigChanged({...this._config,[a]:i})}_selectChanged(e){if(!this._config)return;const t=e.target;if(!t.dataset||!t.dataset.configValue)return;const a=t.dataset.configValue,i=t.value;this._config[a]!==i&&this._fireConfigChanged({...this._config,[a]:i})}_fetchEntities(){this.hass&&(this.entities=Object.keys(this.hass.states).filter((e=>{if(!e.startsWith("sensor."))return!1;const t=this.hass.states[e]?.attributes;return void 0!==t?.sport&&Array.isArray(t?.rounds)})).sort())}render(){if(!this._config||!this.hass)return U``;const e=this._config.entity||"";return e&&this.entities.includes(e),U`
      <div class="card-config">
        <h3>Sensor</h3>
        <div>
          <label class="field-label">Entity (bracket sensor)</label>
          <ha-entity-picker
            .hass=${this.hass}
            .value=${e}
            .includeEntities=${this.entities}
            @value-changed=${this._entityChanged}
            allow-custom-entity
          ></ha-entity-picker>
          <div class="hint" style="margin-top: 4px;">Available for Champions League, Europa League, Conference League, FIFA World Cup, other cups and the NFL.</div>
        </div>

        <h3>Settings</h3>
        ${"nfl"===this.hass.states[e]?.attributes?.sport?U`
          <div>
            <label class="field-label">Show (NFL)</label>
            <select data-config-value="show" @change=${this._selectChanged}>
              <option value="bracket" ?selected=${!["mvp","leaders"].includes(this._config.show)}>Playoff picture and bracket (default)</option>
              <option value="mvp" ?selected=${"mvp"===this._config.show}>MVP race</option>
              <option value="leaders" ?selected=${"leaders"===this._config.show}>Player leaders</option>
            </select>
          </div>
        `:""}
        <div>
          <label class="field-label">Style</label>
          <select data-config-value="style" @change=${this._selectChanged}>
            <option value="list" ?selected=${"tree"!==this._config.style}>List (default)</option>
            <option value="tree" ?selected=${"tree"===this._config.style}>Tree (bracket with central trophy; not for the NFL)</option>
          </select>
        </div>
        <div class="option">
          <label>Hide Header</label>
          <ha-switch
            .checked=${!0===this._config.hide_header}
            data-config-value="hide_header"
            @change=${this._switchChanged}
          ></ha-switch>
        </div>
        <div class="option">
          <label>Compact (list mode: round in column)</label>
          <ha-switch
            .checked=${!0===this._config.compact}
            data-config-value="compact"
            @change=${this._switchChanged}
          ></ha-switch>
        </div>
        <div class="option">
          <label>Tree: include Playoffs</label>
          <ha-switch
            .checked=${!0===this._config.tree_show_playoffs}
            data-config-value="tree_show_playoffs"
            @change=${this._switchChanged}
          ></ha-switch>
        </div>
        <div>
          <label class="field-label">Skin</label>
          <select data-config-value="skin" @change=${this._selectChanged}>
            <option value="dark" ?selected=${"dark"===(this._config.skin||"dark")}>Dark</option>
            <option value="light" ?selected=${"light"===this._config.skin}>Light</option>
          </select>
        </div>
        <div>
          <label class="field-label">Language</label>
          <select data-config-value="language" @change=${this._selectChanged}>
            <option value="" ?selected=${!this._config.language}>Auto (HA locale)</option>
            <option value="en" ?selected=${"en"===this._config.language}>English</option>
            <option value="it" ?selected=${"it"===this._config.language}>Italiano</option>
            <option value="fr" ?selected=${"fr"===this._config.language}>Français</option>
            <option value="es" ?selected=${"es"===this._config.language}>Español</option>
            <option value="nl" ?selected=${"nl"===this._config.language}>Nederlands</option>
          </select>
        </div>
      </div>
    `}});const gt=e=>null!=e&&"N/A"!==e?e:"";customElements.define("sports-live-game",class extends oe{static get properties(){return{hass:{},_config:{}}}setConfig(e){if(!e.entity)throw new Error("Entity required");this._config=e,ue(this,e)}getCardSize(){return 3}static getConfigElement(){return document.createElement("sports-live-game-editor")}static getStubConfig(){return{entity:""}}_openLink(e){e&&window.open(e,"_blank","noopener,noreferrer")}_toHex(e){if(!e)return null;const t=String(e).replace(/^#/,"");return/^[0-9a-fA-F]{6}$/.test(t)?`#${t}`:null}_t(e,t){return pe(e,de(this.hass,this._config),t)}_countdown(e){if(!e)return"";const t=new Date(e)-Date.now();if(t<=0)return"";const a=Math.floor(t/1e3),i=Math.floor(a/86400),s=Math.floor(a%86400/3600),n=Math.floor(a%3600/60);return i>0?this._t("countdown.days",{d:i,h:s}):s>0?this._t("countdown.hours",{h:s,m:n}):this._t("countdown.minutes",{m:n})}_getBroadcast(e){const t=(this._config.broadcast_region||"uk").toLowerCase();return"us"===t?gt(e.broadcast):"both"===t?[e.broadcast,e.broadcast_uk].map(gt).filter(Boolean).join(" / "):gt(e.broadcast_uk)}_venue(e,t){return[e.venue,e.venue_city].map(gt).filter(Boolean).join(t)}_renderWinProb(e){const t=e.home_win_probability,a=e.away_win_probability;if(isNaN(parseFloat(t))||isNaN(parseFloat(a)))return"";const i=parseFloat(t).toFixed(0),s=parseFloat(a).toFixed(0);return U`
      <div class="win-prob">
        <div class="prob-labels">
          <span>${i}%</span>
          <span class="prob-mid">${this._t("team.win_prob")}</span>
          <span>${s}%</span>
        </div>
        <div class="prob-track">
          <div class="prob-home" style="width:${i}%"></div>
          <div class="prob-away" style="width:${s}%"></div>
        </div>
      </div>
    `}_renderDownDistance(e){return e.down_distance_text?U`<div class="down-distance">${e.down_distance_text}</div>`:""}_renderTimeouts(e){const t=e.home_timeouts,a=e.away_timeouts;if(null==t&&null==a)return"";const i=e=>{const t=parseInt(e,10)||0;return Array.from({length:3},((e,a)=>U`
        <span class="to-dot ${a<t?"on":""}"></span>
      `))};return U`
      <div class="timeouts-row">
        <div class="to-side">${i(t)}</div>
        <span class="to-label">TO</span>
        <div class="to-side">${i(a)}</div>
      </div>
    `}_renderBaseball(e){const{balls:t,strikes:a,outs:i,on_first:s,on_second:n,on_third:o}=e;return null==t&&null==a&&null==i?"":U`
      <div class="baseball-row">
        <div class="bso">
          <div class="bso-item"><span class="bso-num">${t??"-"}</span><span class="bso-key">B</span></div>
          <div class="bso-item"><span class="bso-num">${a??"-"}</span><span class="bso-key">S</span></div>
          <div class="bso-item"><span class="bso-num">${i??"-"}</span><span class="bso-key">O</span></div>
        </div>
        <div class="bases-diamond">
          <div class="bases-row top"><div class="base ${n?"occupied":""}"></div></div>
          <div class="bases-row mid">
            <div class="base ${o?"occupied":""}"></div>
            <div class="base home-plate"></div>
            <div class="base ${s?"occupied":""}"></div>
          </div>
        </div>
      </div>
    `}_renderLastPlay(e){return e.last_play?U`
      <div class="last-play-wrap">
        <span class="last-play-text">${e.last_play}</span>
      </div>
    `:""}_renderPeriodLabel(e,t,a){const i=Re(e,t,((e,t)=>this._t(e,t)));return i&&i!==a?U`<div class="period-label">${i}</div>`:""}_renderOdds(e){return this._config.show_odds&&(e.odds_details||null!=e.over_under)?U`
      <div class="odds-row">
        ${e.odds_details?U`<span class="odds-chip">${e.odds_details}</span>`:""}
        ${null!=e.over_under?U`<span class="odds-chip">O/U ${e.over_under}</span>`:""}
      </div>
    `:""}_showPopup(e,t,a,i){const s="light"===ge(this._config),n=(e,t)=>this._t(e,t),o=this.hass?.states?.[this._config.entity],r=je(o),l=Ie(e,r,n,{long:!0,lastUpdated:o?.last_updated})||n("status.scheduled"),c=Number(gt(e.attendance)),d=gt(e.home_abbrev)||e.home_team,p=gt(e.away_abbrev)||e.away_team,h=parseFloat(e.home_win_probability),g=this._getBroadcast(e),u=e.match_details||[],f="sl-game-popup",m=(e,t)=>t?`<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:5px 0;border-bottom:1px solid var(--p-border);">\n           <span style="font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:var(--p-sub);min-width:80px;flex-shrink:0;">${fe(e)}</span>\n           <span style="font-size:12px;color:var(--p-text);text-align:right;">${fe(String(t))}</span>\n         </div>`:"",v=u.length?`<div style="font-size:10px;font-weight:800;text-transform:uppercase;letter-spacing:0.08em;color:var(--p-sub);margin-top:10px;margin-bottom:4px;">${fe(n("popup.events"))}</div>\n         ${u.map((e=>`<div style="font-size:12px;color:var(--p-text);padding:2px 0;">${it({type_text:Xe(e)},r)} ${fe(Je(e,n)+(e=>"rugby"===r&&Ze(Xe(e))?` · ${n(at(Ze(Xe(e))))}`:"")(e))}</div>`)).join("")}`:"",b=t?`<button onclick="window.open('${fe(t)}','_blank','noopener,noreferrer');document.getElementById('${f}').remove();"\n           style="width:100%;margin-top:12px;background:linear-gradient(135deg,${fe(a)},${fe(i)});color:white;border:none;cursor:pointer;font-size:12px;font-weight:800;letter-spacing:0.04em;padding:10px 16px;border-radius:10px;">\n           ${fe(n("popup.view_on_espn"))}\n         </button>`:"",_=`\n      <div style="background:var(--p-bg);color:var(--p-text);border-radius:20px;width:min(92vw,400px);overflow:hidden;box-shadow:0 20px 60px rgba(0,0,0,0.5);">\n        <div style="background:linear-gradient(135deg,${fe(a)},${fe(i)});display:flex;justify-content:space-between;align-items:center;padding:12px 16px;">\n          <span style="font-size:13px;font-weight:800;color:white;line-height:1.25;">${fe(e.home_team)} ${fe(n("popup.vs"))} ${fe(e.away_team)}</span>\n          <button onclick="document.getElementById('${f}').remove();"\n            style="flex-shrink:0;background:rgba(255,255,255,0.2);border:none;cursor:pointer;color:white;font-size:18px;width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;line-height:1;margin-left:8px;">×</button>\n        </div>\n        <div style="padding:14px 16px 16px;display:flex;flex-direction:column;gap:2px;max-height:60vh;overflow-y:auto;">\n          ${m(n("popup.status"),l)}\n          ${m(n("popup.date"),gt(e.date))}\n          ${m(n("popup.venue"),this._venue(e,", "))}\n          ${c>0?m(n("popup.attendance"),c.toLocaleString(de(this.hass,this._config))):""}\n          ${m(n("popup.tv"),g)}\n          ${m(n("popup.odds"),gt(e.odds_details))}\n          ${m(n("popup.over_under"),gt(e.over_under))}\n          ${isNaN(h)?"":m(`${d} · ${n("team.win_prob")}`,h.toFixed(0)+"%")}\n          ${m(d,Ke(e.home_record))}\n          ${m(p,Ke(e.away_record))}\n          ${v}\n          ${b}\n        </div>\n      </div>`;me(f,s,(()=>ve(f))).innerHTML=_}render(){if(!this.hass||!this._config)return U``;const e=this.hass.states[this._config.entity];if(!e)return U`<ha-card class="empty">${this._t("generic.unknown_entity")}:${this._config.entity}</ha-card>`;const t=e.attributes.matches||[];if(!t.length)return U`<ha-card class="empty">${this._t("generic.no_match")}</ha-card>`;const a=t[0],i="dark"===ge(this._config),s="in"===a.state,n="post"===a.state,o=!s&&!n,r=je(e),l=(e,t)=>this._t(e,t),c=Ie(a,r,l,{lastUpdated:e.last_updated}),d=Ie(a,r,l,{long:!0,lastUpdated:e.last_updated}),p=Be(a,r),h=this._venue(a," · "),g=Ke(a.home_record),u=Ke(a.away_record),f=a.event_url||"",m=!1!==this._config.show_stadium,v=!1!==this._config.show_countdown,b=!1!==this._config.show_popup,_=this._toHex(a.home_color)||"#6366f1",x=this._toHex(a.away_color)||"#ec4899",y=Pe(a.home_logo),w=Pe(a.away_logo),$=this._config.score_size||"normal",k=v&&o&&!c&&!Te(a)?this._countdown(a.date_iso):"";return U`
      <ha-card
        class="${s?"live":n?"post":"pre"}"
        style="--hc: ${_}; --ac: ${x};"
        @click="${()=>{b?this._showPopup(a,f,_,x):f&&this._openLink(f)}}"
      >
        <div class="splash" aria-hidden="true"></div>
        <div class="bg-logos" aria-hidden="true">
          ${a.home_logo?U`<div class="bg-logo home"><img src="${a.home_logo}" alt="" /></div>`:""}
          ${a.away_logo?U`<div class="bg-logo away"><img src="${a.away_logo}" alt="" /></div>`:""}
        </div>

        <div class="top-bar">
          <span class="league">${Ge(a,r,l)}</span>
          ${s?U`<span class="badge live-badge"><span class="dot"></span>${this._t("status.live").toUpperCase()}</span>`:n?U`<span class="badge ft-badge">${c.toUpperCase()}</span>`:U`<span class="badge pre-badge">${c||a.date||this._t("status.scheduled")}</span>`}
        </div>

        <div class="scoreboard">
          <div class="team">
            <div class="logo-wrap home-glow"
              @click="${e=>{e.stopPropagation(),this._openLink(y||f)}}"
            >
              <img class="logo" src="${xe(a.home_logo,i)}" onerror="${we(a.home_logo,i)}" alt="${a.home_team}" />
            </div>
            <div class="team-name">${a.home_team}</div>
            ${g?U`<div class="record">${g}</div>`:""}
          </div>

          <div class="center">
            ${p?U`
                  <div class="score score-${$}">
                    <span>${a.home_score}</span>
                    <span class="dash">–</span>
                    <span>${a.away_score}</span>
                  </div>
                `:U`<div class="vs">${this._t("popup.vs").toUpperCase()}</div>`}
            <div class="clock-row">
              ${s?U`<span class="clock clk-live"><span class="dot"></span>${c}</span>`:n?U`<span class="clock clk-ft">${d}</span>`:U`<span class="clock clk-pre">${a.date||""}</span>`}
            </div>
            ${s?this._renderPeriodLabel(a,r,c):""}
          </div>

          <div class="team">
            <div class="logo-wrap away-glow"
              @click="${e=>{e.stopPropagation(),this._openLink(w||f)}}"
            >
              <img class="logo" src="${xe(a.away_logo,i)}" onerror="${we(a.away_logo,i)}" alt="${a.away_team}" />
            </div>
            <div class="team-name">${a.away_team}</div>
            ${u?U`<div class="record">${u}</div>`:""}
          </div>
        </div>

        ${o&&m&&h?U`<div class="stadium">${h}</div>`:""}
        ${o&&k?U`<div class="countdown">${k}</div>`:""}
        ${o?this._renderOdds(a):""}

        ${s?this._renderDownDistance(a):""}
        ${s?this._renderTimeouts(a):""}
        ${s?this._renderBaseball(a):""}
        ${s?this._renderLastPlay(a):""}
        ${s?this._renderWinProb(a):""}

        ${n&&m&&h?U`<div class="stadium">${h}</div>`:""}

        <div class="tap-hint">
          ${b?this._t("game.tap_details"):f?this._t("game.tap_espn"):""}
        </div>

      </ha-card>
    `}static get styles(){return[he,n`
        :host {
          display: block;
          --hc: #6366f1;
          --ac: #ec4899;
        }

        ha-card {
          position: relative; overflow: hidden; border-radius: 20px;
          background: var(--cl-bg, #0f172a);
          color: var(--cl-text, #f8fafc);
          font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif;
          cursor: pointer; user-select: none;
        }
        ha-card.empty {
          padding: 24px; text-align: center;
          color: var(--cl-text-2, #94a3b8); cursor: default;
        }

        /* ── Background ─────────────────────────────────────────────────────── */
        .splash {
          position: absolute; inset: 0;
          background:
            radial-gradient(ellipse 65% 100% at 0% 50%, var(--hc) 0%, transparent 70%),
            radial-gradient(ellipse 65% 100% at 100% 50%, var(--ac) 0%, transparent 70%);
          opacity: 0.22; pointer-events: none; z-index: 0;
        }
        ha-card.live .splash { opacity: 0.30; animation: splash-pulse 3s ease-in-out infinite; }
        @keyframes splash-pulse { 0%, 100% { opacity: 0.30; } 50% { opacity: 0.20; } }

        .bg-logos {
          position: absolute; inset: 0; display: flex; justify-content: space-between;
          pointer-events: none; z-index: 0; overflow: hidden;
        }
        .bg-logo { width: 55%; height: 100%; display: flex; align-items: center; opacity: 0.055; }
        .bg-logo.home { justify-content: flex-start; transform: translateX(-22%) scale(1.25); }
        .bg-logo.away { justify-content: flex-end; transform: translateX(22%) scale(1.25); }
        .bg-logo img { width: 100%; object-fit: contain; }

        .top-bar, .scoreboard, .down-distance, .timeouts-row,
        .baseball-row, .last-play-wrap, .win-prob, .tap-hint,
        .stadium, .countdown, .odds-row { position: relative; z-index: 2; }

        /* ── Top bar ────────────────────────────────────────────────────────── */
        .top-bar {
          display: flex; justify-content: space-between; align-items: center;
          padding: 12px 16px 6px; gap: 8px;
        }
        .league {
          font-size: 10px; font-weight: 700; letter-spacing: 0.08em;
          text-transform: uppercase; color: var(--cl-text-2);
          white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
        }
        .badge {
          flex-shrink: 0; font-size: 9px; font-weight: 900; letter-spacing: 0.1em;
          padding: 3px 10px; border-radius: 999px;
          display: inline-flex; align-items: center; gap: 5px;
        }
        .live-badge {
          background: #ef4444; color: white;
          box-shadow: 0 0 14px rgba(239,68,68,0.55);
          animation: live-glow 2s ease-in-out infinite;
        }
        .ft-badge { background: rgba(16,185,129,0.2); color: #10b981; }
        .pre-badge { background: var(--cl-surface); color: var(--cl-text-2); font-size: 10px; }
        .live-badge .dot, .clk-live .dot {
          width: 5px; height: 5px; border-radius: 50%; background: white;
          animation: blink-dot 1.3s ease-in-out infinite;
        }
        @keyframes live-glow {
          0%, 100% { box-shadow: 0 0 14px rgba(239,68,68,0.55); }
          50% { box-shadow: 0 0 24px rgba(239,68,68,0.85); }
        }
        @keyframes blink-dot { 0%, 100% { opacity: 1; } 50% { opacity: 0.2; } }

        /* ── Scoreboard ─────────────────────────────────────────────────────── */
        .scoreboard {
          display: grid; grid-template-columns: 1fr auto 1fr;
          align-items: center; gap: 8px; padding: 12px 16px 20px;
        }
        .team { display: flex; flex-direction: column; align-items: center; gap: 7px; text-align: center; }
        .logo-wrap {
          position: relative; width: 76px; height: 76px;
          display: flex; align-items: center; justify-content: center; cursor: pointer;
        }
        .logo-wrap::after {
          content: ""; position: absolute; inset: -8px; border-radius: 50%; opacity: 0; transition: opacity 0.3s;
        }
        .home-glow::after { background: radial-gradient(circle, var(--hc), transparent 70%); }
        .away-glow::after { background: radial-gradient(circle, var(--ac), transparent 70%); }
        ha-card.live .logo-wrap::after { opacity: 0.28; animation: logo-pulse 4s ease-in-out infinite; }
        @keyframes logo-pulse { 0%, 100% { opacity: 0.28; } 50% { opacity: 0.14; } }
        .logo {
          width: 68px; height: 68px; object-fit: contain;
          filter: drop-shadow(0 4px 12px rgba(0,0,0,0.45));
          transition: transform 0.35s cubic-bezier(0.34,1.56,0.64,1);
        }
        .logo-wrap:hover .logo { transform: scale(1.08); }
        .team-name { font-size: 12px; font-weight: 800; line-height: 1.2; max-width: 95px; color: var(--cl-text); }
        .record { font-size: 10px; color: var(--cl-text-2); font-weight: 600; }

        .center { display: flex; flex-direction: column; align-items: center; gap: 5px; min-width: 88px; }
        .score {
          display: flex; align-items: baseline; gap: 4px;
          font-size: 54px; font-weight: 900; line-height: 1;
          font-variant-numeric: tabular-nums; letter-spacing: -0.04em;
          color: var(--cl-text);
          text-shadow: 0 2px 16px rgba(0,0,0,0.4);
          animation: score-pop 0.5s cubic-bezier(0.34,1.56,0.64,1) backwards;
        }
        .score.score-big { font-size: 68px; }
        .score.score-huge { font-size: 82px; }
        @keyframes score-pop { from { transform: scale(0.6); opacity: 0; } }
        .dash { opacity: 0.3; font-size: 40px; font-weight: 700; margin: 0 2px; }
        .vs { font-size: 30px; font-weight: 800; color: var(--cl-text-2); letter-spacing: 0.12em; }
        .clock-row { display: flex; justify-content: center; }
        .clock {
          display: inline-flex; align-items: center; gap: 5px;
          font-size: 11px; font-weight: 700; padding: 3px 10px;
          border-radius: 999px; font-variant-numeric: tabular-nums;
        }
        .clk-live { color: #ef4444; background: rgba(239,68,68,0.14); }
        .clk-ft   { color: #10b981; background: rgba(16,185,129,0.14); }
        .clk-pre  { color: var(--cl-text-2); background: var(--cl-surface); font-size: 10px; }
        .period-label { font-size: 10px; font-weight: 700; color: var(--cl-text-2); letter-spacing: 0.05em; text-align: center; }

        /* ── Stadium / Countdown / Odds ─────────────────────────────────────── */
        .stadium {
          margin: 0 16px 4px; text-align: center;
          font-size: 11px; font-weight: 600; color: var(--cl-text-2); letter-spacing: 0.02em;
        }
        .countdown {
          margin: 0 16px 8px; text-align: center;
          font-size: 14px; font-weight: 900; color: var(--cl-text); letter-spacing: 0.03em;
        }
        .odds-row { display: flex; justify-content: center; gap: 8px; padding: 0 16px 10px; flex-wrap: wrap; }
        .odds-chip {
          font-size: 10px; font-weight: 700; padding: 3px 10px;
          background: var(--cl-surface); border-radius: 999px; color: var(--cl-text-2);
        }

        /* ── NFL down / distance ────────────────────────────────────────────── */
        .down-distance {
          margin: 0 16px 10px; padding: 5px 14px;
          background: var(--cl-surface); border-radius: 8px; text-align: center;
          font-size: 11px; font-weight: 800; color: var(--cl-text-2); letter-spacing: 0.04em;
        }

        /* ── NFL timeouts ───────────────────────────────────────────────────── */
        .timeouts-row {
          display: flex; justify-content: center; align-items: center;
          gap: 10px; padding: 0 16px 10px;
        }
        .to-side { display: flex; gap: 4px; }
        .to-dot {
          width: 7px; height: 7px; border-radius: 50%;
          border: 1.5px solid var(--cl-divider); background: transparent; transition: all 0.2s;
        }
        .to-dot.on { background: #fbbf24; border-color: #fbbf24; box-shadow: 0 0 5px rgba(251,191,36,0.6); }
        .to-label { font-size: 9px; font-weight: 800; letter-spacing: 0.1em; color: var(--cl-text-2); }

        /* ── MLB baseball ───────────────────────────────────────────────────── */
        .baseball-row {
          display: flex; justify-content: center; align-items: center;
          gap: 22px; padding: 0 16px 12px;
        }
        .bso { display: flex; gap: 10px; background: var(--cl-surface); border-radius: 10px; padding: 8px 14px; }
        .bso-item { display: flex; flex-direction: column; align-items: center; gap: 2px; }
        .bso-num { font-size: 22px; font-weight: 900; color: var(--cl-text); font-variant-numeric: tabular-nums; line-height: 1; }
        .bso-key { font-size: 9px; font-weight: 800; letter-spacing: 0.08em; color: var(--cl-text-2); text-transform: uppercase; }
        .bases-diamond { display: flex; flex-direction: column; align-items: center; gap: 3px; }
        .bases-row { display: flex; gap: 4px; align-items: center; justify-content: center; }
        .base {
          width: 14px; height: 14px; border: 2px solid var(--cl-divider);
          border-radius: 2px; transform: rotate(45deg); background: transparent; transition: all 0.2s;
        }
        .base.occupied { background: #fbbf24; border-color: #fbbf24; box-shadow: 0 0 8px rgba(251,191,36,0.7); }
        .base.home-plate { background: var(--cl-surface-2); border-color: var(--cl-divider); width: 10px; height: 10px; }

        /* ── Last play ──────────────────────────────────────────────────────── */
        .last-play-wrap {
          padding: 0 16px 10px; overflow: hidden;
          mask-image: linear-gradient(to right, transparent, black 12%, black 88%, transparent);
          -webkit-mask-image: linear-gradient(to right, transparent, black 12%, black 88%, transparent);
        }
        .last-play-text {
          display: inline-block; font-size: 11px; font-weight: 600; color: var(--cl-text-2);
          white-space: nowrap; animation: scroll-play 16s linear infinite;
        }
        @keyframes scroll-play { 0% { transform: translateX(100%); } 100% { transform: translateX(-100%); } }

        /* ── Win probability ────────────────────────────────────────────────── */
        .win-prob { padding: 0 16px 12px; }
        .prob-labels {
          display: flex; justify-content: space-between; align-items: center;
          font-size: 10px; font-weight: 700; color: var(--cl-text-2); margin-bottom: 4px;
        }
        .prob-mid { font-size: 8px; letter-spacing: 0.1em; text-transform: uppercase; opacity: 0.7; }
        .prob-track { height: 5px; border-radius: 999px; background: var(--cl-surface); display: flex; overflow: hidden; }
        .prob-home { height: 100%; background: var(--hc); border-radius: 999px 0 0 999px; transition: width 1s cubic-bezier(0.16,1,0.3,1); }
        .prob-away { height: 100%; background: var(--ac); margin-left: auto; border-radius: 0 999px 999px 0; transition: width 1s cubic-bezier(0.16,1,0.3,1); }

        /* ── Tap hint ───────────────────────────────────────────────────────── */
        .tap-hint {
          text-align: center; font-size: 9px; color: var(--cl-text-2); opacity: 0.5;
          padding: 3px 16px 10px; letter-spacing: 0.04em; position: relative; z-index: 2;
        }

      `]}}),window.customCards=window.customCards||[],window.customCards.push({type:"sports-live-game",name:"Sports Live Game Card",description:"Team-color game card with live sport-specific data, popup stats, and ESPN links.",preview:!1,documentationURL:"https://github.com/andrejkurlovic/ha-sports-live-card"}),customElements.define("sports-live-game-editor",class extends oe{static get properties(){return{_config:{type:Object},hass:{type:Object},entities:{type:Array}}}constructor(){super(),this.entities=[]}static get styles(){return n`
      .card-config { display: flex; flex-direction: column; gap: 16px; }
      .option { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
      label { font-size: 14px; color: var(--primary-text-color); }
      h3 {
        margin: 8px 0 0; font-size: 13px; text-transform: uppercase;
        letter-spacing: 0.05em; color: var(--secondary-text-color);
      }
      .field-label {
        display: block; font-size: 12px; font-weight: 600;
        color: var(--secondary-text-color); margin-bottom: 4px;
      }
      select {
        width: 100%; padding: 10px 12px; font-size: 14px;
        border-radius: 8px; border: 1px solid var(--divider-color, rgba(0,0,0,0.12));
        background: var(--card-background-color, #fff);
        color: var(--primary-text-color, #000); box-sizing: border-box;
      }
      select:focus { outline: 2px solid var(--primary-color, #03a9f4); outline-offset: -1px; }
    `}setConfig(e){if(!e)throw new Error("Invalid configuration");this._config={...e}}get config(){return this._config}updated(e){e.has("hass")&&this._fetchEntities()}_fetchEntities(){this.hass&&(this.entities=Object.keys(this.hass.states).filter((e=>{if(!e.startsWith("sensor."))return!1;const t=this.hass.states[e]?.attributes;return void 0!==t?.sport&&Array.isArray(t?.matches)})).sort())}_fire(e){this._config=e,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0})),this.requestUpdate()}_entityChanged(e){const t=e.detail.value;t!==this._config.entity&&this._fire({...this._config,entity:t})}_selectChanged(e){const t=e.target.dataset.configValue,a=e.target.value;t&&a!==String(this._config[t]??"")&&this._fire({...this._config,[t]:a})}_switchChanged(e){const t=e.target;if(!t.dataset?.configValue)return;const a=t.dataset.configValue,i=t.checked;this._config[a]!==i&&this._fire({...this._config,[a]:i})}render(){if(!this._config||!this.hass)return U``;const e=this._config.entity||"";return e&&this.entities.includes(e),U`
      <div class="card-config">
        <h3>Sensor</h3>
        <div>
          <label class="field-label">Entity (next_match or team sensor)</label>
          <ha-entity-picker
            .hass=${this.hass}
            .value=${e}
            .includeEntities=${this.entities}
            @value-changed=${this._entityChanged}
            allow-custom-entity
          ></ha-entity-picker>
        </div>

        <h3>Display</h3>

        <div class="option">
          <label>Show Stats Popup (on card tap)</label>
          <ha-switch
            .checked=${!1!==this._config.show_popup}
            data-config-value="show_popup"
            @change=${this._switchChanged}
          ></ha-switch>
        </div>

        <div class="option">
          <label>Show Stadium / Venue</label>
          <ha-switch
            .checked=${!1!==this._config.show_stadium}
            data-config-value="show_stadium"
            @change=${this._switchChanged}
          ></ha-switch>
        </div>

        <div class="option">
          <label>Show Kickoff Countdown</label>
          <ha-switch
            .checked=${!1!==this._config.show_countdown}
            data-config-value="show_countdown"
            @change=${this._switchChanged}
          ></ha-switch>
        </div>

        <div class="option">
          <label>Show Odds (pre-match)</label>
          <ha-switch
            .checked=${!0===this._config.show_odds}
            data-config-value="show_odds"
            @change=${this._switchChanged}
          ></ha-switch>
        </div>

        <div>
          <label class="field-label">Score Size</label>
          <select data-config-value="score_size" @change=${this._selectChanged}>
            <option value="normal" ?selected=${"normal"===(this._config.score_size||"normal")}>Normal</option>
            <option value="big" ?selected=${"big"===this._config.score_size}>Big</option>
            <option value="huge" ?selected=${"huge"===this._config.score_size}>Huge</option>
          </select>
        </div>

        <h3>Settings</h3>

        <div>
          <label class="field-label">TV Broadcast Region</label>
          <select data-config-value="broadcast_region" @change=${this._selectChanged}>
            <option value="uk" ?selected=${"uk"===(this._config.broadcast_region||"uk")}>UK (default)</option>
            <option value="us" ?selected=${"us"===this._config.broadcast_region}>US</option>
            <option value="both" ?selected=${"both"===this._config.broadcast_region}>Both</option>
          </select>
        </div>

        <div>
          <label class="field-label">Skin</label>
          <select data-config-value="skin" @change=${this._selectChanged}>
            <option value="dark" ?selected=${"dark"===(this._config.skin||"dark")}>Dark</option>
            <option value="light" ?selected=${"light"===this._config.skin}>Light</option>
          </select>
        </div>

        <div>
          <label class="field-label">Language</label>
          <select data-config-value="language" @change=${this._selectChanged}>
            <option value="" ?selected=${!this._config.language}>Auto (HA locale)</option>
            <option value="en" ?selected=${"en"===this._config.language}>English</option>
            <option value="it" ?selected=${"it"===this._config.language}>Italiano</option>
            <option value="fr" ?selected=${"fr"===this._config.language}>Français</option>
            <option value="es" ?selected=${"es"===this._config.language}>Español</option>
            <option value="nl" ?selected=${"nl"===this._config.language}>Nederlands</option>
          </select>
        </div>
      </div>
    `}}),function(){for(const e of rt){const t=customElements.get(e);t&&!t.prototype.__idlePatched&&(pt(t),t.prototype.__idlePatched=!0);const a=customElements.get(`${e}-editor`);a&&!a.prototype.__idlePatched&&(ht(a),a.prototype.__idlePatched=!0)}}()})();