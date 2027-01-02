import{$n as e,Ar as t,Cn as n,Cr as r,Dr as i,En as a,Er as o,Gr as s,Hn as c,Jn as l,Lr as u,Mr as d,Nr as f,Pn as p,Qn as m,Un as h,Ur as g,Wr as _,Xn as v,Xr as y,Yt as b,Z as x,Zn as S,_n as C,_r as w,an as ee,br as T,et as E,fn as D,hr as O,in as te,it as k,kr as A,mn as j,ot as M,pn as N,qn as P,qr as F,vn as I,wr as L,yn as R,zr as ne}from"./index-BD5HXpMT.js";import{n as z,r as re,t as B}from"./cssr-cPN7Yjlz.js";import{t as ie}from"./use-merged-state-iohNNPDy.js";import{t as ae}from"./use-compitable-B-cdgMN_.js";import{n as V,t as H}from"./now-CRZj8zEv.js";var U=B(`.v-x-scroll`,{overflow:`auto`,scrollbarWidth:`none`},[B(`&::-webkit-scrollbar`,{width:0,height:0})]),W=i({name:`XScroll`,props:{disabled:Boolean,onScroll:Function},setup(){let e=F(null),t=a();return U.mount({id:`vueuc/x-scroll`,head:!0,anchorMetaName:z,ssr:t}),Object.assign({selfRef:e,handleWheel:function(e){e.currentTarget.offsetWidth<e.currentTarget.scrollWidth&&e.deltaY!==0&&(e.currentTarget.scrollLeft+=e.deltaY+e.deltaX,e.preventDefault())}},{scrollTo(...t){var n;(n=e.value)==null||n.scrollTo(...t)}})},render(){return A(`div`,{ref:`selfRef`,onScroll:this.onScroll,onWheel:this.disabled?void 0:this.handleWheel,class:`v-x-scroll`},this.$slots)}}),G=`Expected a function`,K=Math.max,q=Math.min;function oe(e,t,n){var r,i,a,o,s,c,l=0,u=!1,d=!1,f=!0;if(typeof e!=`function`)throw TypeError(G);t=V(t)||0,b(n)&&(u=!!n.leading,d=`maxWait`in n,a=d?K(V(n.maxWait)||0,t):a,f=`trailing`in n?!!n.trailing:f);function p(t){var n=r,a=i;return r=i=void 0,l=t,o=e.apply(a,n)}function m(e){var n=e-c,r=e-l;return c===void 0||n>=t||n<0||d&&r>=a}function h(){var e=H();if(m(e))return g(e);s=setTimeout(h,function(e){var n=e-c,r=e-l,i=t-n;return d?q(i,a-r):i}(e))}function g(e){return s=void 0,f&&r?p(e):(r=i=void 0,o)}function _(){var e=H(),n=m(e);if(r=arguments,i=this,c=e,n){if(s===void 0)return function(e){return l=e,s=setTimeout(h,t),u?p(e):o}(c);if(d)return clearTimeout(s),s=setTimeout(h,t),p(c)}return s===void 0&&(s=setTimeout(h,t)),o}return _.cancel=function(){s!==void 0&&clearTimeout(s),l=0,r=c=i=s=void 0},_.flush=function(){return s===void 0?o:g(H())},_}var J=`Expected a function`,se=i({name:`Add`,render(){return A(`svg`,{width:`512`,height:`512`,viewBox:`0 0 512 512`,fill:`none`,xmlns:`http://www.w3.org/2000/svg`},A(`path`,{d:`M256 112V400M400 256H112`,stroke:`currentColor`,"stroke-width":`32`,"stroke-linecap":`round`,"stroke-linejoin":`round`}))}}),Y={tabFontSizeSmall:`14px`,tabFontSizeMedium:`14px`,tabFontSizeLarge:`16px`,tabGapSmallLine:`36px`,tabGapMediumLine:`36px`,tabGapLargeLine:`36px`,tabGapSmallLineVertical:`8px`,tabGapMediumLineVertical:`8px`,tabGapLargeLineVertical:`8px`,tabPaddingSmallLine:`6px 0`,tabPaddingMediumLine:`10px 0`,tabPaddingLargeLine:`14px 0`,tabPaddingVerticalSmallLine:`6px 12px`,tabPaddingVerticalMediumLine:`8px 16px`,tabPaddingVerticalLargeLine:`10px 20px`,tabGapSmallBar:`36px`,tabGapMediumBar:`36px`,tabGapLargeBar:`36px`,tabGapSmallBarVertical:`8px`,tabGapMediumBarVertical:`8px`,tabGapLargeBarVertical:`8px`,tabPaddingSmallBar:`4px 0`,tabPaddingMediumBar:`6px 0`,tabPaddingLargeBar:`10px 0`,tabPaddingVerticalSmallBar:`6px 12px`,tabPaddingVerticalMediumBar:`8px 16px`,tabPaddingVerticalLargeBar:`10px 20px`,tabGapSmallCard:`4px`,tabGapMediumCard:`4px`,tabGapLargeCard:`4px`,tabGapSmallCardVertical:`4px`,tabGapMediumCardVertical:`4px`,tabGapLargeCardVertical:`4px`,tabPaddingSmallCard:`8px 16px`,tabPaddingMediumCard:`10px 20px`,tabPaddingLargeCard:`12px 24px`,tabPaddingSmallSegment:`4px 0`,tabPaddingMediumSegment:`6px 0`,tabPaddingLargeSegment:`8px 0`,tabPaddingVerticalLargeSegment:`0 8px`,tabPaddingVerticalSmallCard:`8px 12px`,tabPaddingVerticalMediumCard:`10px 16px`,tabPaddingVerticalLargeCard:`12px 20px`,tabPaddingVerticalSmallSegment:`0 4px`,tabPaddingVerticalMediumSegment:`0 6px`,tabGapSmallSegment:`0`,tabGapMediumSegment:`0`,tabGapLargeSegment:`0`,tabGapSmallSegmentVertical:`0`,tabGapMediumSegmentVertical:`0`,tabGapLargeSegmentVertical:`0`,panePaddingSmall:`8px 0 0 0`,panePaddingMedium:`12px 0 0 0`,panePaddingLarge:`16px 0 0 0`,closeSize:`18px`,closeIconSize:`14px`},ce={name:`Tabs`,common:x,self:function(e){let{textColor2:t,primaryColor:n,textColorDisabled:r,closeIconColor:i,closeIconColorHover:a,closeIconColorPressed:o,closeColorHover:s,closeColorPressed:c,tabColor:l,baseColor:u,dividerColor:d,fontWeight:f,textColor1:p,borderRadius:m,fontSize:h,fontWeightStrong:g}=e;return Object.assign(Object.assign({},Y),{colorSegment:l,tabFontSizeCard:h,tabTextColorLine:p,tabTextColorActiveLine:n,tabTextColorHoverLine:n,tabTextColorDisabledLine:r,tabTextColorSegment:p,tabTextColorActiveSegment:t,tabTextColorHoverSegment:t,tabTextColorDisabledSegment:r,tabTextColorBar:p,tabTextColorActiveBar:n,tabTextColorHoverBar:n,tabTextColorDisabledBar:r,tabTextColorCard:p,tabTextColorHoverCard:p,tabTextColorActiveCard:n,tabTextColorDisabledCard:r,barColor:n,closeIconColor:i,closeIconColorHover:a,closeIconColorPressed:o,closeColorHover:s,closeColorPressed:c,closeBorderRadius:m,tabColor:l,tabColorSegment:u,tabBorderColor:d,tabFontWeightActive:f,tabFontWeight:f,tabBorderRadius:m,paneTextColor:t,fontWeightStrong:g})}},X=p(`n-tabs`),Z={tab:[String,Number,Object,Function],name:{type:[String,Number],required:!0},disabled:Boolean,displayDirective:{type:String,default:`if`},closable:{type:Boolean,default:void 0},tabProps:Object,label:[String,Number,Object,Function]},le=i({__TAB_PANE__:!0,name:`TabPane`,alias:[`TabPanel`],props:Z,slots:Object,setup(e){let n=t(X,null);return n||R(`tab-pane`,"`n-tab-pane` must be placed inside `n-tabs`."),{style:n.paneStyleRef,class:n.paneClassRef,mergedClsPrefix:n.mergedClsPrefixRef}},render(){return A(`div`,{class:[`${this.mergedClsPrefix}-tab-pane`,this.class],style:this.style},this.$slots)}}),ue=Object.assign({internalLeftPadded:Boolean,internalAddable:Boolean,internalCreatedByPane:Boolean},j(Z,[`displayDirective`])),Q=i({__TAB__:!0,inheritAttrs:!1,name:`Tab`,props:ue,setup(e){let{mergedClsPrefixRef:n,valueRef:r,typeRef:i,closableRef:a,tabStyleRef:o,addTabStyleRef:s,tabClassRef:c,addTabClassRef:l,tabChangeIdRef:u,onBeforeLeaveRef:d,triggerRef:f,handleAdd:p,activateTab:m,handleClose:h}=t(X);return{trigger:f,mergedClosable:L(()=>{if(e.internalAddable)return!1;let{closable:t}=e;return t===void 0?a.value:t}),style:o,addStyle:s,tabClass:c,addTabClass:l,clsPrefix:n,value:r,type:i,handleClose(t){t.stopPropagation(),e.disabled||h(e.name)},activateTab(){if(e.disabled)return;if(e.internalAddable){p();return}let{name:t}=e,n=++u.id;if(t!==r.value){let{value:i}=d;i?Promise.resolve(i(e.name,r.value)).then(e=>{e&&u.id===n&&m(t)}):m(t)}}}},render(){let{internalAddable:e,clsPrefix:t,name:n,disabled:r,label:i,tab:a,value:o,mergedClosable:s,trigger:c,$slots:{default:l}}=this,u=i??a;return A(`div`,{class:`${t}-tabs-tab-wrapper`},this.internalLeftPadded?A(`div`,{class:`${t}-tabs-tab-pad`}):null,A(`div`,Object.assign({key:n,"data-name":n,"data-disabled":r?!0:void 0},d({class:[`${t}-tabs-tab`,o===n&&`${t}-tabs-tab--active`,r&&`${t}-tabs-tab--disabled`,s&&`${t}-tabs-tab--closable`,e&&`${t}-tabs-tab--addable`,e?this.addTabClass:this.tabClass],onClick:c===`click`?this.activateTab:void 0,onMouseenter:c===`hover`?this.activateTab:void 0,style:e?this.addStyle:this.style},this.internalCreatedByPane?this.tabProps||{}:this.$attrs)),A(`span`,{class:`${t}-tabs-tab__label`},e?A(T,null,A(`div`,{class:`${t}-tabs-tab__height-placeholder`},`\xA0`),A(k,{clsPrefix:t},{default:()=>A(se,null)})):l?l():typeof u==`object`?u:N(u??n)),s&&this.type===`card`?A(E,{clsPrefix:t,class:`${t}-tabs-tab__close`,onClick:this.handleClose,disabled:r}):null))}}),de=l(`tabs`,`
 box-sizing: border-box;
 width: 100%;
 display: flex;
 flex-direction: column;
 transition:
 background-color .3s var(--n-bezier),
 border-color .3s var(--n-bezier);
`,[S(`segment-type`,[l(`tabs-rail`,[P(`&.transition-disabled`,[l(`tabs-capsule`,`
 transition: none;
 `)])])]),S(`top`,[l(`tab-pane`,`
 padding: var(--n-pane-padding-top) var(--n-pane-padding-right) var(--n-pane-padding-bottom) var(--n-pane-padding-left);
 `)]),S(`left`,[l(`tab-pane`,`
 padding: var(--n-pane-padding-right) var(--n-pane-padding-bottom) var(--n-pane-padding-left) var(--n-pane-padding-top);
 `)]),S(`left, right`,`
 flex-direction: row;
 `,[l(`tabs-bar`,`
 width: 2px;
 right: 0;
 transition:
 top .2s var(--n-bezier),
 max-height .2s var(--n-bezier),
 background-color .3s var(--n-bezier);
 `),l(`tabs-tab`,`
 padding: var(--n-tab-padding-vertical); 
 `)]),S(`right`,`
 flex-direction: row-reverse;
 `,[l(`tab-pane`,`
 padding: var(--n-pane-padding-left) var(--n-pane-padding-top) var(--n-pane-padding-right) var(--n-pane-padding-bottom);
 `),l(`tabs-bar`,`
 left: 0;
 `)]),S(`bottom`,`
 flex-direction: column-reverse;
 justify-content: flex-end;
 `,[l(`tab-pane`,`
 padding: var(--n-pane-padding-bottom) var(--n-pane-padding-right) var(--n-pane-padding-top) var(--n-pane-padding-left);
 `),l(`tabs-bar`,`
 top: 0;
 `)]),l(`tabs-rail`,`
 position: relative;
 padding: 3px;
 border-radius: var(--n-tab-border-radius);
 width: 100%;
 background-color: var(--n-color-segment);
 transition: background-color .3s var(--n-bezier);
 display: flex;
 align-items: center;
 `,[l(`tabs-capsule`,`
 border-radius: var(--n-tab-border-radius);
 position: absolute;
 pointer-events: none;
 background-color: var(--n-tab-color-segment);
 box-shadow: 0 1px 3px 0 rgba(0, 0, 0, .08);
 transition: transform 0.3s var(--n-bezier);
 `),l(`tabs-tab-wrapper`,`
 flex-basis: 0;
 flex-grow: 1;
 display: flex;
 align-items: center;
 justify-content: center;
 `,[l(`tabs-tab`,`
 overflow: hidden;
 border-radius: var(--n-tab-border-radius);
 width: 100%;
 display: flex;
 align-items: center;
 justify-content: center;
 `,[S(`active`,`
 font-weight: var(--n-font-weight-strong);
 color: var(--n-tab-text-color-active);
 `),P(`&:hover`,`
 color: var(--n-tab-text-color-hover);
 `)])])]),S(`flex`,[l(`tabs-nav`,`
 width: 100%;
 position: relative;
 `,[l(`tabs-wrapper`,`
 width: 100%;
 `,[l(`tabs-tab`,`
 margin-right: 0;
 `)])])]),l(`tabs-nav`,`
 box-sizing: border-box;
 line-height: 1.5;
 display: flex;
 transition: border-color .3s var(--n-bezier);
 `,[v(`prefix, suffix`,`
 display: flex;
 align-items: center;
 `),v(`prefix`,`padding-right: 16px;`),v(`suffix`,`padding-left: 16px;`)]),S(`top, bottom`,[P(`>`,[l(`tabs-nav`,[l(`tabs-nav-scroll-wrapper`,[P(`&::before`,`
 top: 0;
 bottom: 0;
 left: 0;
 width: 20px;
 `),P(`&::after`,`
 top: 0;
 bottom: 0;
 right: 0;
 width: 20px;
 `),S(`shadow-start`,[P(`&::before`,`
 box-shadow: inset 10px 0 8px -8px rgba(0, 0, 0, .12);
 `)]),S(`shadow-end`,[P(`&::after`,`
 box-shadow: inset -10px 0 8px -8px rgba(0, 0, 0, .12);
 `)])])])])]),S(`left, right`,[l(`tabs-nav-scroll-content`,`
 flex-direction: column;
 `),P(`>`,[l(`tabs-nav`,[l(`tabs-nav-scroll-wrapper`,[P(`&::before`,`
 top: 0;
 left: 0;
 right: 0;
 height: 20px;
 `),P(`&::after`,`
 bottom: 0;
 left: 0;
 right: 0;
 height: 20px;
 `),S(`shadow-start`,[P(`&::before`,`
 box-shadow: inset 0 10px 8px -8px rgba(0, 0, 0, .12);
 `)]),S(`shadow-end`,[P(`&::after`,`
 box-shadow: inset 0 -10px 8px -8px rgba(0, 0, 0, .12);
 `)])])])])]),l(`tabs-nav-scroll-wrapper`,`
 flex: 1;
 position: relative;
 overflow: hidden;
 `,[l(`tabs-nav-y-scroll`,`
 height: 100%;
 width: 100%;
 overflow-y: auto; 
 scrollbar-width: none;
 `,[P(`&::-webkit-scrollbar, &::-webkit-scrollbar-track-piece, &::-webkit-scrollbar-thumb`,`
 width: 0;
 height: 0;
 display: none;
 `)]),P(`&::before, &::after`,`
 transition: box-shadow .3s var(--n-bezier);
 pointer-events: none;
 content: "";
 position: absolute;
 z-index: 1;
 `)]),l(`tabs-nav-scroll-content`,`
 display: flex;
 position: relative;
 min-width: 100%;
 min-height: 100%;
 width: fit-content;
 box-sizing: border-box;
 `),l(`tabs-wrapper`,`
 display: inline-flex;
 flex-wrap: nowrap;
 position: relative;
 `),l(`tabs-tab-wrapper`,`
 display: flex;
 flex-wrap: nowrap;
 flex-shrink: 0;
 flex-grow: 0;
 `),l(`tabs-tab`,`
 cursor: pointer;
 white-space: nowrap;
 flex-wrap: nowrap;
 display: inline-flex;
 align-items: center;
 color: var(--n-tab-text-color);
 font-size: var(--n-tab-font-size);
 background-clip: padding-box;
 padding: var(--n-tab-padding);
 transition:
 box-shadow .3s var(--n-bezier),
 color .3s var(--n-bezier),
 background-color .3s var(--n-bezier),
 border-color .3s var(--n-bezier);
 `,[S(`disabled`,{cursor:`not-allowed`}),v(`close`,`
 margin-left: 6px;
 transition:
 background-color .3s var(--n-bezier),
 color .3s var(--n-bezier);
 `),v(`label`,`
 display: flex;
 align-items: center;
 z-index: 1;
 `)]),l(`tabs-bar`,`
 position: absolute;
 bottom: 0;
 height: 2px;
 border-radius: 1px;
 background-color: var(--n-bar-color);
 transition:
 left .2s var(--n-bezier),
 max-width .2s var(--n-bezier),
 opacity .3s var(--n-bezier),
 background-color .3s var(--n-bezier);
 `,[P(`&.transition-disabled`,`
 transition: none;
 `),S(`disabled`,`
 background-color: var(--n-tab-text-color-disabled)
 `)]),l(`tabs-pane-wrapper`,`
 position: relative;
 overflow: hidden;
 transition: max-height .2s var(--n-bezier);
 `),l(`tab-pane`,`
 color: var(--n-pane-text-color);
 width: 100%;
 transition:
 color .3s var(--n-bezier),
 background-color .3s var(--n-bezier),
 opacity .2s var(--n-bezier);
 left: 0;
 right: 0;
 top: 0;
 `,[P(`&.next-transition-leave-active, &.prev-transition-leave-active, &.next-transition-enter-active, &.prev-transition-enter-active`,`
 transition:
 color .3s var(--n-bezier),
 background-color .3s var(--n-bezier),
 transform .2s var(--n-bezier),
 opacity .2s var(--n-bezier);
 `),P(`&.next-transition-leave-active, &.prev-transition-leave-active`,`
 position: absolute;
 `),P(`&.next-transition-enter-from, &.prev-transition-leave-to`,`
 transform: translateX(32px);
 opacity: 0;
 `),P(`&.next-transition-leave-to, &.prev-transition-enter-from`,`
 transform: translateX(-32px);
 opacity: 0;
 `),P(`&.next-transition-leave-from, &.next-transition-enter-to, &.prev-transition-leave-from, &.prev-transition-enter-to`,`
 transform: translateX(0);
 opacity: 1;
 `)]),l(`tabs-tab-pad`,`
 box-sizing: border-box;
 width: var(--n-tab-gap);
 flex-grow: 0;
 flex-shrink: 0;
 `),S(`line-type, bar-type`,[l(`tabs-tab`,`
 font-weight: var(--n-tab-font-weight);
 box-sizing: border-box;
 vertical-align: bottom;
 `,[P(`&:hover`,{color:`var(--n-tab-text-color-hover)`}),S(`active`,`
 color: var(--n-tab-text-color-active);
 font-weight: var(--n-tab-font-weight-active);
 `),S(`disabled`,{color:`var(--n-tab-text-color-disabled)`})])]),l(`tabs-nav`,[S(`line-type`,[S(`top`,[v(`prefix, suffix`,`
 border-bottom: 1px solid var(--n-tab-border-color);
 `),l(`tabs-nav-scroll-content`,`
 border-bottom: 1px solid var(--n-tab-border-color);
 `),l(`tabs-bar`,`
 bottom: -1px;
 `)]),S(`left`,[v(`prefix, suffix`,`
 border-right: 1px solid var(--n-tab-border-color);
 `),l(`tabs-nav-scroll-content`,`
 border-right: 1px solid var(--n-tab-border-color);
 `),l(`tabs-bar`,`
 right: -1px;
 `)]),S(`right`,[v(`prefix, suffix`,`
 border-left: 1px solid var(--n-tab-border-color);
 `),l(`tabs-nav-scroll-content`,`
 border-left: 1px solid var(--n-tab-border-color);
 `),l(`tabs-bar`,`
 left: -1px;
 `)]),S(`bottom`,[v(`prefix, suffix`,`
 border-top: 1px solid var(--n-tab-border-color);
 `),l(`tabs-nav-scroll-content`,`
 border-top: 1px solid var(--n-tab-border-color);
 `),l(`tabs-bar`,`
 top: -1px;
 `)]),v(`prefix, suffix`,`
 transition: border-color .3s var(--n-bezier);
 `),l(`tabs-nav-scroll-content`,`
 transition: border-color .3s var(--n-bezier);
 `),l(`tabs-bar`,`
 border-radius: 0;
 `)]),S(`card-type`,[v(`prefix, suffix`,`
 transition: border-color .3s var(--n-bezier);
 `),l(`tabs-pad`,`
 flex-grow: 1;
 transition: border-color .3s var(--n-bezier);
 `),l(`tabs-tab-pad`,`
 transition: border-color .3s var(--n-bezier);
 `),l(`tabs-tab`,`
 font-weight: var(--n-tab-font-weight);
 border: 1px solid var(--n-tab-border-color);
 background-color: var(--n-tab-color);
 box-sizing: border-box;
 position: relative;
 vertical-align: bottom;
 display: flex;
 justify-content: space-between;
 font-size: var(--n-tab-font-size);
 color: var(--n-tab-text-color);
 `,[S(`addable`,`
 padding-left: 8px;
 padding-right: 8px;
 font-size: 16px;
 justify-content: center;
 `,[v(`height-placeholder`,`
 width: 0;
 font-size: var(--n-tab-font-size);
 `),m(`disabled`,[P(`&:hover`,`
 color: var(--n-tab-text-color-hover);
 `)])]),S(`closable`,`padding-right: 8px;`),S(`active`,`
 background-color: #0000;
 font-weight: var(--n-tab-font-weight-active);
 color: var(--n-tab-text-color-active);
 `),S(`disabled`,`color: var(--n-tab-text-color-disabled);`)])]),S(`left, right`,`
 flex-direction: column; 
 `,[v(`prefix, suffix`,`
 padding: var(--n-tab-padding-vertical);
 `),l(`tabs-wrapper`,`
 flex-direction: column;
 `),l(`tabs-tab-wrapper`,`
 flex-direction: column;
 `,[l(`tabs-tab-pad`,`
 height: var(--n-tab-gap-vertical);
 width: 100%;
 `)])]),S(`top`,[S(`card-type`,[l(`tabs-scroll-padding`,`border-bottom: 1px solid var(--n-tab-border-color);`),v(`prefix, suffix`,`
 border-bottom: 1px solid var(--n-tab-border-color);
 `),l(`tabs-tab`,`
 border-top-left-radius: var(--n-tab-border-radius);
 border-top-right-radius: var(--n-tab-border-radius);
 `,[S(`active`,`
 border-bottom: 1px solid #0000;
 `)]),l(`tabs-tab-pad`,`
 border-bottom: 1px solid var(--n-tab-border-color);
 `),l(`tabs-pad`,`
 border-bottom: 1px solid var(--n-tab-border-color);
 `)])]),S(`left`,[S(`card-type`,[l(`tabs-scroll-padding`,`border-right: 1px solid var(--n-tab-border-color);`),v(`prefix, suffix`,`
 border-right: 1px solid var(--n-tab-border-color);
 `),l(`tabs-tab`,`
 border-top-left-radius: var(--n-tab-border-radius);
 border-bottom-left-radius: var(--n-tab-border-radius);
 `,[S(`active`,`
 border-right: 1px solid #0000;
 `)]),l(`tabs-tab-pad`,`
 border-right: 1px solid var(--n-tab-border-color);
 `),l(`tabs-pad`,`
 border-right: 1px solid var(--n-tab-border-color);
 `)])]),S(`right`,[S(`card-type`,[l(`tabs-scroll-padding`,`border-left: 1px solid var(--n-tab-border-color);`),v(`prefix, suffix`,`
 border-left: 1px solid var(--n-tab-border-color);
 `),l(`tabs-tab`,`
 border-top-right-radius: var(--n-tab-border-radius);
 border-bottom-right-radius: var(--n-tab-border-radius);
 `,[S(`active`,`
 border-left: 1px solid #0000;
 `)]),l(`tabs-tab-pad`,`
 border-left: 1px solid var(--n-tab-border-color);
 `),l(`tabs-pad`,`
 border-left: 1px solid var(--n-tab-border-color);
 `)])]),S(`bottom`,[S(`card-type`,[l(`tabs-scroll-padding`,`border-top: 1px solid var(--n-tab-border-color);`),v(`prefix, suffix`,`
 border-top: 1px solid var(--n-tab-border-color);
 `),l(`tabs-tab`,`
 border-bottom-left-radius: var(--n-tab-border-radius);
 border-bottom-right-radius: var(--n-tab-border-radius);
 `,[S(`active`,`
 border-top: 1px solid #0000;
 `)]),l(`tabs-tab-pad`,`
 border-top: 1px solid var(--n-tab-border-color);
 `),l(`tabs-pad`,`
 border-top: 1px solid var(--n-tab-border-color);
 `)])])])]),$=function(e,t,n){var r=!0,i=!0;if(typeof e!=`function`)throw TypeError(J);return b(n)&&(r=`leading`in n?!!n.leading:r,i=`trailing`in n?!!n.trailing:i),oe(e,t,{leading:r,maxWait:t,trailing:i})},et=Object.assign(Object.assign({},M.props),{value:[String,Number],defaultValue:[String,Number],trigger:{type:String,default:`click`},type:{type:String,default:`bar`},closable:Boolean,justifyContent:String,size:{type:String,default:`medium`},placement:{type:String,default:`top`},tabStyle:[String,Object],tabClass:String,addTabStyle:[String,Object],addTabClass:String,barWidth:Number,paneClass:String,paneStyle:[String,Object],paneWrapperClass:String,paneWrapperStyle:[String,Object],addable:[Boolean,Object],tabsPadding:{type:Number,default:0},animated:Boolean,onBeforeLeave:Function,onAdd:Function,"onUpdate:value":[Function,Array],onUpdateValue:[Function,Array],onClose:[Function,Array],labelSize:String,activeName:[String,Number],onActiveNameChange:[Function,Array]}),tt=i({name:`Tabs`,props:et,slots:Object,setup(t,{slots:n}){let{mergedClsPrefixRef:r,inlineThemeDisabled:i}=ee(t),a=M(`Tabs`,`-tabs`,de,ce,t,r),o=F(null),s=F(null),l=F(null),d=F(null),p=F(null),m=F(null),v=F(!0),b=F(!0),x=ae(t,[`labelSize`,`size`]),S=ae(t,[`activeName`,`value`]),w=F(S.value??t.defaultValue??(n.default?C(n.default())[0]?.props?.name:null)),T=ie(S,w),E={id:0},D=L(()=>{if(t.justifyContent&&t.type!==`card`)return{display:`flex`,justifyContent:t.justifyContent}});g(T,()=>{E.id=0,N(),P()});function O(){let{value:e}=T;return e===null?null:o.value?.querySelector(`[data-name="${e}"]`)}function k(e){if(t.type===`card`)return;let{value:n}=s;if(!n)return;let i=n.style.opacity===`0`;if(e){let a=`${r.value}-tabs-bar--disabled`,{barWidth:o,placement:s}=t;if(e.dataset.disabled===`true`?n.classList.add(a):n.classList.remove(a),[`top`,`bottom`].includes(s)){if(j([`top`,`maxHeight`,`height`]),typeof o==`number`&&e.offsetWidth>=o){let t=Math.floor((e.offsetWidth-o)/2)+e.offsetLeft;n.style.left=`${t}px`,n.style.maxWidth=`${o}px`}else n.style.left=`${e.offsetLeft}px`,n.style.maxWidth=`${e.offsetWidth}px`;n.style.width=`8192px`,i&&(n.style.transition=`none`),n.offsetWidth,i&&(n.style.transition=``,n.style.opacity=`1`)}else{if(j([`left`,`maxWidth`,`width`]),typeof o==`number`&&e.offsetHeight>=o){let t=Math.floor((e.offsetHeight-o)/2)+e.offsetTop;n.style.top=`${t}px`,n.style.maxHeight=`${o}px`}else n.style.top=`${e.offsetTop}px`,n.style.maxHeight=`${e.offsetHeight}px`;n.style.height=`8192px`,i&&(n.style.transition=`none`),n.offsetHeight,i&&(n.style.transition=``,n.style.opacity=`1`)}}}function A(){if(t.type===`card`)return;let{value:e}=s;e&&(e.style.opacity=`0`)}function j(e){let{value:t}=s;if(t)for(let n of e)t.style[n]=``}function N(){if(t.type===`card`)return;let e=O();e?k(e):A()}function P(){let e=p.value?.$el;if(!e)return;let t=O();if(!t)return;let{scrollLeft:n,offsetWidth:r}=e,{offsetLeft:i,offsetWidth:a}=t;n>i?e.scrollTo({top:0,left:i,behavior:`smooth`}):i+a>n+r&&e.scrollTo({top:0,left:i+a-r,behavior:`smooth`})}let R=F(null),z=0,B=null,V={value:[]},H=F(`next`),U=!0;function W(){let{value:e}=s;if(!e)return;U||=!1;let t=`transition-disabled`;e.classList.add(t),N(),e.classList.remove(t)}let G=F(null);function K({transitionDisabled:e}){let t=o.value;if(!t)return;e&&t.classList.add(`transition-disabled`);let n=O();n&&G.value&&(G.value.style.width=`${n.offsetWidth}px`,G.value.style.height=`${n.offsetHeight}px`,G.value.style.transform=`translateX(${n.offsetLeft-c(getComputedStyle(t).paddingLeft)}px)`,e&&G.value.offsetWidth),e&&t.classList.remove(`transition-disabled`)}g([T],()=>{t.type===`segment`&&f(()=>{K({transitionDisabled:!1})})}),u(()=>{t.type===`segment`&&K({transitionDisabled:!0})});let q=0,oe=$(function(e){if(e.contentRect.width===0&&e.contentRect.height===0||q===e.contentRect.width)return;q=e.contentRect.width;let{type:n}=t;if((n===`line`||n===`bar`)&&(U||t.justifyContent?.startsWith(`space`))&&W(),n!==`segment`){let{placement:e}=t;Y((e===`top`||e===`bottom`?p.value?.$el:m.value)||null)}},64);g([()=>t.justifyContent,()=>t.size],()=>{f(()=>{let{type:e}=t;(e===`line`||e===`bar`)&&W()})});let J=F(!1),se=$(function(e){let{target:n,contentRect:{width:r,height:i}}=e,a=n.parentElement.parentElement.offsetWidth,o=n.parentElement.parentElement.offsetHeight,{placement:s}=t;if(!J.value)s===`top`||s===`bottom`?a<r&&(J.value=!0):o<i&&(J.value=!0);else{let{value:e}=d;if(!e)return;s===`top`||s===`bottom`?a-r>e.$el.offsetWidth&&(J.value=!1):o-i>e.$el.offsetHeight&&(J.value=!1)}Y(p.value?.$el||null)},64);function Y(e){if(!e)return;let{placement:n}=t;if(n===`top`||n===`bottom`){let{scrollLeft:t,scrollWidth:n,offsetWidth:r}=e;v.value=t<=0,b.value=t+r>=n}else{let{scrollTop:t,scrollHeight:n,offsetHeight:r}=e;v.value=t<=0,b.value=t+r>=n}}let Z=$(e=>{Y(e.target)},64);ne(X,{triggerRef:y(t,`trigger`),tabStyleRef:y(t,`tabStyle`),tabClassRef:y(t,`tabClass`),addTabStyleRef:y(t,`addTabStyle`),addTabClassRef:y(t,`addTabClass`),paneClassRef:y(t,`paneClass`),paneStyleRef:y(t,`paneStyle`),mergedClsPrefixRef:r,typeRef:y(t,`type`),closableRef:y(t,`closable`),valueRef:T,tabChangeIdRef:E,onBeforeLeaveRef:y(t,`onBeforeLeave`),activateTab:function(e){let n=T.value,r=`next`;for(let t of V.value){if(t===n)break;if(t===e){r=`prev`;break}}H.value=r,function(e){let{onActiveNameChange:n,onUpdateValue:r,"onUpdate:value":i}=t;n&&I(n,e),r&&I(r,e),i&&I(i,e),w.value=e}(e)},handleClose:function(e){let{onClose:n}=t;n&&I(n,e)},handleAdd:function(){let{onAdd:e}=t;e&&e(),f(()=>{let e=O(),{value:t}=p;e&&t&&t.scrollTo({left:e.offsetLeft,top:0,behavior:`smooth`})})}}),re(()=>{N(),P()}),_(()=>{let{value:e}=l;if(!e)return;let{value:t}=r,n=`${t}-tabs-nav-scroll-wrapper--shadow-start`,i=`${t}-tabs-nav-scroll-wrapper--shadow-end`;v.value?e.classList.remove(n):e.classList.add(n),b.value?e.classList.remove(i):e.classList.add(i)});let le={syncBarPosition:()=>{N()}},ue=()=>{K({transitionDisabled:!0})},Q=L(()=>{let{value:n}=x,{type:r}=t,i=`${n}${{card:`Card`,bar:`Bar`,line:`Line`,segment:`Segment`}[r]}`,{self:{barColor:o,closeIconColor:s,closeIconColorHover:c,closeIconColorPressed:l,tabColor:u,tabBorderColor:d,paneTextColor:f,tabFontWeight:p,tabBorderRadius:m,tabFontWeightActive:g,colorSegment:_,fontWeightStrong:v,tabColorSegment:y,closeSize:b,closeIconSize:S,closeColorHover:C,closeColorPressed:w,closeBorderRadius:ee,[e(`panePadding`,n)]:T,[e(`tabPadding`,i)]:E,[e(`tabPaddingVertical`,i)]:D,[e(`tabGap`,i)]:O,[e(`tabGap`,`${i}Vertical`)]:te,[e(`tabTextColor`,r)]:k,[e(`tabTextColorActive`,r)]:A,[e(`tabTextColorHover`,r)]:j,[e(`tabTextColorDisabled`,r)]:M,[e(`tabFontSize`,n)]:N},common:{cubicBezierEaseInOut:P}}=a.value;return{"--n-bezier":P,"--n-color-segment":_,"--n-bar-color":o,"--n-tab-font-size":N,"--n-tab-text-color":k,"--n-tab-text-color-active":A,"--n-tab-text-color-disabled":M,"--n-tab-text-color-hover":j,"--n-pane-text-color":f,"--n-tab-border-color":d,"--n-tab-border-radius":m,"--n-close-size":b,"--n-close-icon-size":S,"--n-close-color-hover":C,"--n-close-color-pressed":w,"--n-close-border-radius":ee,"--n-close-icon-color":s,"--n-close-icon-color-hover":c,"--n-close-icon-color-pressed":l,"--n-tab-color":u,"--n-tab-font-weight":p,"--n-tab-font-weight-active":g,"--n-tab-padding":E,"--n-tab-padding-vertical":D,"--n-tab-gap":O,"--n-tab-gap-vertical":te,"--n-pane-padding-left":h(T,`left`),"--n-pane-padding-right":h(T,`right`),"--n-pane-padding-top":h(T,`top`),"--n-pane-padding-bottom":h(T,`bottom`),"--n-font-weight-strong":v,"--n-tab-color-segment":y}}),et=i?te(`tabs`,L(()=>`${x.value[0]}${t.type[0]}`),Q,t):void 0;return Object.assign({mergedClsPrefix:r,mergedValue:T,renderedNames:new Set,segmentCapsuleElRef:G,tabsPaneWrapperRef:R,tabsElRef:o,barElRef:s,addTabInstRef:d,xScrollInstRef:p,scrollWrapperElRef:l,addTabFixed:J,tabWrapperStyle:D,handleNavResize:oe,mergedSize:x,handleScroll:Z,handleTabsResize:se,cssVars:i?void 0:Q,themeClass:et?.themeClass,animationDirection:H,renderNameListRef:V,yScrollElRef:m,handleSegmentResize:ue,onAnimationBeforeLeave:function(e){let t=R.value;if(t){z=e.getBoundingClientRect().height;let n=`${z}px`,r=()=>{t.style.height=n,t.style.maxHeight=n};B?(r(),B(),B=null):B=r}},onAnimationEnter:function(e){let t=R.value;if(t){let n=e.getBoundingClientRect().height,r=()=>{document.body.offsetHeight,t.style.maxHeight=`${n}px`,t.style.height=`${Math.max(z,n)}px`};B?(B(),B=null,r()):B=r}},onAnimationAfterEnter:function(){let e=R.value;if(e){e.style.maxHeight=``,e.style.height=``;let{paneWrapperStyle:n}=t;if(typeof n==`string`)e.style.cssText=n;else if(n){let{maxHeight:t,height:r}=n;t!==void 0&&(e.style.maxHeight=t),r!==void 0&&(e.style.height=r)}}},onRender:et?.onRender},le)},render(){let{mergedClsPrefix:e,type:t,placement:r,addTabFixed:i,addable:a,mergedSize:o,renderNameListRef:s,onRender:c,paneWrapperClass:l,paneWrapperStyle:u,$slots:{default:d,prefix:f,suffix:p}}=this;c?.();let m=d?C(d()).filter(e=>e.type.__TAB_PANE__===!0):[],h=d?C(d()).filter(e=>e.type.__TAB__===!0):[],g=!h.length,_=t===`card`,v=t===`segment`,y=!_&&!v&&this.justifyContent;s.value=[];let b=()=>{let t=A(`div`,{style:this.tabWrapperStyle,class:`${e}-tabs-wrapper`},y?null:A(`div`,{class:`${e}-tabs-scroll-padding`,style:r===`top`||r===`bottom`?{width:`${this.tabsPadding}px`}:{height:`${this.tabsPadding}px`}}),g?m.map((e,t)=>(s.value.push(e.props.name),at(A(Q,Object.assign({},e.props,{internalCreatedByPane:!0,internalLeftPadded:t!==0&&(!y||y===`center`||y===`start`||y===`end`)}),e.children?{default:e.children.tab}:void 0)))):h.map((e,t)=>(s.value.push(e.props.name),at(t!==0&&!y?it(e):e))),!i&&a&&_?rt(a,(g?m.length:h.length)!==0):null,y?null:A(`div`,{class:`${e}-tabs-scroll-padding`,style:{width:`${this.tabsPadding}px`}}));return A(`div`,{ref:`tabsElRef`,class:`${e}-tabs-nav-scroll-content`},_&&a?A(n,{onResize:this.handleTabsResize},{default:()=>t}):t,_?A(`div`,{class:`${e}-tabs-pad`}):null,_?null:A(`div`,{ref:`barElRef`,class:`${e}-tabs-bar`}))},x=v?`top`:r;return A(`div`,{class:[`${e}-tabs`,this.themeClass,`${e}-tabs--${t}-type`,`${e}-tabs--${o}-size`,y&&`${e}-tabs--flex`,`${e}-tabs--${x}`],style:this.cssVars},A(`div`,{class:[`${e}-tabs-nav--${t}-type`,`${e}-tabs-nav--${x}`,`${e}-tabs-nav`]},D(f,t=>t&&A(`div`,{class:`${e}-tabs-nav__prefix`},t)),v?A(n,{onResize:this.handleSegmentResize},{default:()=>A(`div`,{class:`${e}-tabs-rail`,ref:`tabsElRef`},A(`div`,{class:`${e}-tabs-capsule`,ref:`segmentCapsuleElRef`},A(`div`,{class:`${e}-tabs-wrapper`},A(`div`,{class:`${e}-tabs-tab`}))),g?m.map((e,t)=>(s.value.push(e.props.name),A(Q,Object.assign({},e.props,{internalCreatedByPane:!0,internalLeftPadded:t!==0}),e.children?{default:e.children.tab}:void 0))):h.map((e,t)=>(s.value.push(e.props.name),t===0?e:it(e))))}):A(n,{onResize:this.handleNavResize},{default:()=>A(`div`,{class:`${e}-tabs-nav-scroll-wrapper`,ref:`scrollWrapperElRef`},[`top`,`bottom`].includes(x)?A(W,{ref:`xScrollInstRef`,onScroll:this.handleScroll},{default:b}):A(`div`,{class:`${e}-tabs-nav-y-scroll`,onScroll:this.handleScroll,ref:`yScrollElRef`},b()))}),i&&a&&_?rt(a,!0):null,D(p,t=>t&&A(`div`,{class:`${e}-tabs-nav__suffix`},t))),g&&(this.animated&&(x===`top`||x===`bottom`)?A(`div`,{ref:`tabsPaneWrapperRef`,style:u,class:[`${e}-tabs-pane-wrapper`,l]},nt(m,this.mergedValue,this.renderedNames,this.onAnimationBeforeLeave,this.onAnimationEnter,this.onAnimationAfterEnter,this.animationDirection)):nt(m,this.mergedValue,this.renderedNames)))}});function nt(e,t,n,r,i,a,o){let c=[];return e.forEach(e=>{let{name:r,displayDirective:i,"display-directive":a}=e.props,o=e=>i===e||a===e,l=t===r;if(e.key!==void 0&&(e.key=r),l||o(`show`)||o(`show:lazy`)&&n.has(r)){n.has(r)||n.add(r);let t=!o(`if`);c.push(t?s(e,[[w,l]]):e)}}),o?A(O,{name:`${o}-transition`,onBeforeLeave:r,onEnter:i,onAfterEnter:a},{default:()=>c}):c}function rt(e,t){return A(Q,{ref:`addTabInstRef`,key:`__addable`,name:`__addable`,internalCreatedByPane:!0,internalAddable:!0,internalLeftPadded:t,disabled:typeof e==`object`&&e.disabled})}function it(e){let t=r(e);return t.props?t.props.internalLeftPadded=!0:t.props={internalLeftPadded:!0},t}function at(e){return Array.isArray(e.dynamicProps)?e.dynamicProps.includes(`internalLeftPadded`)||e.dynamicProps.push(`internalLeftPadded`):e.dynamicProps=[`internalLeftPadded`],e}var ot={"basic-layout":`_basic-layout_53nf1_1`,"layout-left":`_layout-left_53nf1_11`,"layout-right":`_layout-right_53nf1_20`},st=i({name:`BiLayout`,setup(e,{slots:t}){return()=>o(`div`,{class:ot[`basic-layout`]},[o(`div`,{class:ot[`layout-left`]},[t.left?.()]),o(`div`,{class:ot[`layout-right`]},[t.right?.()])])}});export{tt as n,le as r,st as t};