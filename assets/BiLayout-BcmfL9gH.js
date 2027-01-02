import{$n as e,Ar as t,Cr as n,Dn as r,Dr as i,Er as a,Fn as o,Gr as s,Jn as c,Lr as l,Mr as u,Nr as d,Q as f,Qn as p,Un as m,Ur as h,Wn as g,Wr as _,Xr as v,Xt as y,Yn as b,Zn as x,_r as S,an as ee,at as C,bn as w,br as T,er as E,hn as D,hr as O,kr as k,mn as A,on as te,pn as j,qr as M,st as N,tt as P,vn as F,wn as I,wr as L,yn as R,zr as ne}from"./index-BJlsaHLS.js";import{n as z,r as re,t as B}from"./cssr-CJl1QtnX.js";import{t as ie}from"./use-merged-state-Bd34LmnC.js";import{t as ae}from"./use-compitable-D1PH4EJu.js";import{n as V,t as H}from"./now-CyMLohhs.js";var U=B(`.v-x-scroll`,{overflow:`auto`,scrollbarWidth:`none`},[B(`&::-webkit-scrollbar`,{width:0,height:0})]),W=i({name:`XScroll`,props:{disabled:Boolean,onScroll:Function},setup(){let e=M(null),t=r();return U.mount({id:`vueuc/x-scroll`,head:!0,anchorMetaName:z,ssr:t}),Object.assign({selfRef:e,handleWheel:function(e){e.currentTarget.offsetWidth<e.currentTarget.scrollWidth&&e.deltaY!==0&&(e.currentTarget.scrollLeft+=e.deltaY+e.deltaX,e.preventDefault())}},{scrollTo(...t){var n;(n=e.value)==null||n.scrollTo(...t)}})},render(){return k(`div`,{ref:`selfRef`,onScroll:this.onScroll,onWheel:this.disabled?void 0:this.handleWheel,class:`v-x-scroll`},this.$slots)}}),G=`Expected a function`,K=Math.max,q=Math.min;function oe(e,t,n){var r,i,a,o,s,c,l=0,u=!1,d=!1,f=!0;if(typeof e!=`function`)throw TypeError(G);t=V(t)||0,y(n)&&(u=!!n.leading,d=`maxWait`in n,a=d?K(V(n.maxWait)||0,t):a,f=`trailing`in n?!!n.trailing:f);function p(t){var n=r,a=i;return r=i=void 0,l=t,o=e.apply(a,n)}function m(e){var n=e-c,r=e-l;return c===void 0||n>=t||n<0||d&&r>=a}function h(){var e=H();if(m(e))return g(e);s=setTimeout(h,function(e){var n=e-c,r=e-l,i=t-n;return d?q(i,a-r):i}(e))}function g(e){return s=void 0,f&&r?p(e):(r=i=void 0,o)}function _(){var e=H(),n=m(e);if(r=arguments,i=this,c=e,n){if(s===void 0)return function(e){return l=e,s=setTimeout(h,t),u?p(e):o}(c);if(d)return clearTimeout(s),s=setTimeout(h,t),p(c)}return s===void 0&&(s=setTimeout(h,t)),o}return _.cancel=function(){s!==void 0&&clearTimeout(s),l=0,r=c=i=s=void 0},_.flush=function(){return s===void 0?o:g(H())},_}var J=`Expected a function`,se=i({name:`Add`,render(){return k(`svg`,{width:`512`,height:`512`,viewBox:`0 0 512 512`,fill:`none`,xmlns:`http://www.w3.org/2000/svg`},k(`path`,{d:`M256 112V400M400 256H112`,stroke:`currentColor`,"stroke-width":`32`,"stroke-linecap":`round`,"stroke-linejoin":`round`}))}}),Y={tabFontSizeSmall:`14px`,tabFontSizeMedium:`14px`,tabFontSizeLarge:`16px`,tabGapSmallLine:`36px`,tabGapMediumLine:`36px`,tabGapLargeLine:`36px`,tabGapSmallLineVertical:`8px`,tabGapMediumLineVertical:`8px`,tabGapLargeLineVertical:`8px`,tabPaddingSmallLine:`6px 0`,tabPaddingMediumLine:`10px 0`,tabPaddingLargeLine:`14px 0`,tabPaddingVerticalSmallLine:`6px 12px`,tabPaddingVerticalMediumLine:`8px 16px`,tabPaddingVerticalLargeLine:`10px 20px`,tabGapSmallBar:`36px`,tabGapMediumBar:`36px`,tabGapLargeBar:`36px`,tabGapSmallBarVertical:`8px`,tabGapMediumBarVertical:`8px`,tabGapLargeBarVertical:`8px`,tabPaddingSmallBar:`4px 0`,tabPaddingMediumBar:`6px 0`,tabPaddingLargeBar:`10px 0`,tabPaddingVerticalSmallBar:`6px 12px`,tabPaddingVerticalMediumBar:`8px 16px`,tabPaddingVerticalLargeBar:`10px 20px`,tabGapSmallCard:`4px`,tabGapMediumCard:`4px`,tabGapLargeCard:`4px`,tabGapSmallCardVertical:`4px`,tabGapMediumCardVertical:`4px`,tabGapLargeCardVertical:`4px`,tabPaddingSmallCard:`8px 16px`,tabPaddingMediumCard:`10px 20px`,tabPaddingLargeCard:`12px 24px`,tabPaddingSmallSegment:`4px 0`,tabPaddingMediumSegment:`6px 0`,tabPaddingLargeSegment:`8px 0`,tabPaddingVerticalLargeSegment:`0 8px`,tabPaddingVerticalSmallCard:`8px 12px`,tabPaddingVerticalMediumCard:`10px 16px`,tabPaddingVerticalLargeCard:`12px 20px`,tabPaddingVerticalSmallSegment:`0 4px`,tabPaddingVerticalMediumSegment:`0 6px`,tabGapSmallSegment:`0`,tabGapMediumSegment:`0`,tabGapLargeSegment:`0`,tabGapSmallSegmentVertical:`0`,tabGapMediumSegmentVertical:`0`,tabGapLargeSegmentVertical:`0`,panePaddingSmall:`8px 0 0 0`,panePaddingMedium:`12px 0 0 0`,panePaddingLarge:`16px 0 0 0`,closeSize:`18px`,closeIconSize:`14px`},ce={name:`Tabs`,common:f,self:function(e){let{textColor2:t,primaryColor:n,textColorDisabled:r,closeIconColor:i,closeIconColorHover:a,closeIconColorPressed:o,closeColorHover:s,closeColorPressed:c,tabColor:l,baseColor:u,dividerColor:d,fontWeight:f,textColor1:p,borderRadius:m,fontSize:h,fontWeightStrong:g}=e;return Object.assign(Object.assign({},Y),{colorSegment:l,tabFontSizeCard:h,tabTextColorLine:p,tabTextColorActiveLine:n,tabTextColorHoverLine:n,tabTextColorDisabledLine:r,tabTextColorSegment:p,tabTextColorActiveSegment:t,tabTextColorHoverSegment:t,tabTextColorDisabledSegment:r,tabTextColorBar:p,tabTextColorActiveBar:n,tabTextColorHoverBar:n,tabTextColorDisabledBar:r,tabTextColorCard:p,tabTextColorHoverCard:p,tabTextColorActiveCard:n,tabTextColorDisabledCard:r,barColor:n,closeIconColor:i,closeIconColorHover:a,closeIconColorPressed:o,closeColorHover:s,closeColorPressed:c,closeBorderRadius:m,tabColor:l,tabColorSegment:u,tabBorderColor:d,tabFontWeightActive:f,tabFontWeight:f,tabBorderRadius:m,paneTextColor:t,fontWeightStrong:g})}},X=o(`n-tabs`),Z={tab:[String,Number,Object,Function],name:{type:[String,Number],required:!0},disabled:Boolean,displayDirective:{type:String,default:`if`},closable:{type:Boolean,default:void 0},tabProps:Object,label:[String,Number,Object,Function]},le=i({__TAB_PANE__:!0,name:`TabPane`,alias:[`TabPanel`],props:Z,slots:Object,setup(e){let n=t(X,null);return n||w(`tab-pane`,"`n-tab-pane` must be placed inside `n-tabs`."),{style:n.paneStyleRef,class:n.paneClassRef,mergedClsPrefix:n.mergedClsPrefixRef}},render(){return k(`div`,{class:[`${this.mergedClsPrefix}-tab-pane`,this.class],style:this.style},this.$slots)}}),ue=Object.assign({internalLeftPadded:Boolean,internalAddable:Boolean,internalCreatedByPane:Boolean},D(Z,[`displayDirective`])),Q=i({__TAB__:!0,inheritAttrs:!1,name:`Tab`,props:ue,setup(e){let{mergedClsPrefixRef:n,valueRef:r,typeRef:i,closableRef:a,tabStyleRef:o,addTabStyleRef:s,tabClassRef:c,addTabClassRef:l,tabChangeIdRef:u,onBeforeLeaveRef:d,triggerRef:f,handleAdd:p,activateTab:m,handleClose:h}=t(X);return{trigger:f,mergedClosable:L(()=>{if(e.internalAddable)return!1;let{closable:t}=e;return t===void 0?a.value:t}),style:o,addStyle:s,tabClass:c,addTabClass:l,clsPrefix:n,value:r,type:i,handleClose(t){t.stopPropagation(),e.disabled||h(e.name)},activateTab(){if(e.disabled)return;if(e.internalAddable){p();return}let{name:t}=e,n=++u.id;if(t!==r.value){let{value:i}=d;i?Promise.resolve(i(e.name,r.value)).then(e=>{e&&u.id===n&&m(t)}):m(t)}}}},render(){let{internalAddable:e,clsPrefix:t,name:n,disabled:r,label:i,tab:a,value:o,mergedClosable:s,trigger:c,$slots:{default:l}}=this,d=i??a;return k(`div`,{class:`${t}-tabs-tab-wrapper`},this.internalLeftPadded?k(`div`,{class:`${t}-tabs-tab-pad`}):null,k(`div`,Object.assign({key:n,"data-name":n,"data-disabled":r?!0:void 0},u({class:[`${t}-tabs-tab`,o===n&&`${t}-tabs-tab--active`,r&&`${t}-tabs-tab--disabled`,s&&`${t}-tabs-tab--closable`,e&&`${t}-tabs-tab--addable`,e?this.addTabClass:this.tabClass],onClick:c===`click`?this.activateTab:void 0,onMouseenter:c===`hover`?this.activateTab:void 0,style:e?this.addStyle:this.style},this.internalCreatedByPane?this.tabProps||{}:this.$attrs)),k(`span`,{class:`${t}-tabs-tab__label`},e?k(T,null,k(`div`,{class:`${t}-tabs-tab__height-placeholder`},`\xA0`),k(C,{clsPrefix:t},{default:()=>k(se,null)})):l?l():typeof d==`object`?d:A(d??n)),s&&this.type===`card`?k(P,{clsPrefix:t,class:`${t}-tabs-tab__close`,onClick:this.handleClose,disabled:r}):null))}}),de=b(`tabs`,`
 box-sizing: border-box;
 width: 100%;
 display: flex;
 flex-direction: column;
 transition:
 background-color .3s var(--n-bezier),
 border-color .3s var(--n-bezier);
`,[p(`segment-type`,[b(`tabs-rail`,[c(`&.transition-disabled`,[b(`tabs-capsule`,`
 transition: none;
 `)])])]),p(`top`,[b(`tab-pane`,`
 padding: var(--n-pane-padding-top) var(--n-pane-padding-right) var(--n-pane-padding-bottom) var(--n-pane-padding-left);
 `)]),p(`left`,[b(`tab-pane`,`
 padding: var(--n-pane-padding-right) var(--n-pane-padding-bottom) var(--n-pane-padding-left) var(--n-pane-padding-top);
 `)]),p(`left, right`,`
 flex-direction: row;
 `,[b(`tabs-bar`,`
 width: 2px;
 right: 0;
 transition:
 top .2s var(--n-bezier),
 max-height .2s var(--n-bezier),
 background-color .3s var(--n-bezier);
 `),b(`tabs-tab`,`
 padding: var(--n-tab-padding-vertical); 
 `)]),p(`right`,`
 flex-direction: row-reverse;
 `,[b(`tab-pane`,`
 padding: var(--n-pane-padding-left) var(--n-pane-padding-top) var(--n-pane-padding-right) var(--n-pane-padding-bottom);
 `),b(`tabs-bar`,`
 left: 0;
 `)]),p(`bottom`,`
 flex-direction: column-reverse;
 justify-content: flex-end;
 `,[b(`tab-pane`,`
 padding: var(--n-pane-padding-bottom) var(--n-pane-padding-right) var(--n-pane-padding-top) var(--n-pane-padding-left);
 `),b(`tabs-bar`,`
 top: 0;
 `)]),b(`tabs-rail`,`
 position: relative;
 padding: 3px;
 border-radius: var(--n-tab-border-radius);
 width: 100%;
 background-color: var(--n-color-segment);
 transition: background-color .3s var(--n-bezier);
 display: flex;
 align-items: center;
 `,[b(`tabs-capsule`,`
 border-radius: var(--n-tab-border-radius);
 position: absolute;
 pointer-events: none;
 background-color: var(--n-tab-color-segment);
 box-shadow: 0 1px 3px 0 rgba(0, 0, 0, .08);
 transition: transform 0.3s var(--n-bezier);
 `),b(`tabs-tab-wrapper`,`
 flex-basis: 0;
 flex-grow: 1;
 display: flex;
 align-items: center;
 justify-content: center;
 `,[b(`tabs-tab`,`
 overflow: hidden;
 border-radius: var(--n-tab-border-radius);
 width: 100%;
 display: flex;
 align-items: center;
 justify-content: center;
 `,[p(`active`,`
 font-weight: var(--n-font-weight-strong);
 color: var(--n-tab-text-color-active);
 `),c(`&:hover`,`
 color: var(--n-tab-text-color-hover);
 `)])])]),p(`flex`,[b(`tabs-nav`,`
 width: 100%;
 position: relative;
 `,[b(`tabs-wrapper`,`
 width: 100%;
 `,[b(`tabs-tab`,`
 margin-right: 0;
 `)])])]),b(`tabs-nav`,`
 box-sizing: border-box;
 line-height: 1.5;
 display: flex;
 transition: border-color .3s var(--n-bezier);
 `,[x(`prefix, suffix`,`
 display: flex;
 align-items: center;
 `),x(`prefix`,`padding-right: 16px;`),x(`suffix`,`padding-left: 16px;`)]),p(`top, bottom`,[c(`>`,[b(`tabs-nav`,[b(`tabs-nav-scroll-wrapper`,[c(`&::before`,`
 top: 0;
 bottom: 0;
 left: 0;
 width: 20px;
 `),c(`&::after`,`
 top: 0;
 bottom: 0;
 right: 0;
 width: 20px;
 `),p(`shadow-start`,[c(`&::before`,`
 box-shadow: inset 10px 0 8px -8px rgba(0, 0, 0, .12);
 `)]),p(`shadow-end`,[c(`&::after`,`
 box-shadow: inset -10px 0 8px -8px rgba(0, 0, 0, .12);
 `)])])])])]),p(`left, right`,[b(`tabs-nav-scroll-content`,`
 flex-direction: column;
 `),c(`>`,[b(`tabs-nav`,[b(`tabs-nav-scroll-wrapper`,[c(`&::before`,`
 top: 0;
 left: 0;
 right: 0;
 height: 20px;
 `),c(`&::after`,`
 bottom: 0;
 left: 0;
 right: 0;
 height: 20px;
 `),p(`shadow-start`,[c(`&::before`,`
 box-shadow: inset 0 10px 8px -8px rgba(0, 0, 0, .12);
 `)]),p(`shadow-end`,[c(`&::after`,`
 box-shadow: inset 0 -10px 8px -8px rgba(0, 0, 0, .12);
 `)])])])])]),b(`tabs-nav-scroll-wrapper`,`
 flex: 1;
 position: relative;
 overflow: hidden;
 `,[b(`tabs-nav-y-scroll`,`
 height: 100%;
 width: 100%;
 overflow-y: auto; 
 scrollbar-width: none;
 `,[c(`&::-webkit-scrollbar, &::-webkit-scrollbar-track-piece, &::-webkit-scrollbar-thumb`,`
 width: 0;
 height: 0;
 display: none;
 `)]),c(`&::before, &::after`,`
 transition: box-shadow .3s var(--n-bezier);
 pointer-events: none;
 content: "";
 position: absolute;
 z-index: 1;
 `)]),b(`tabs-nav-scroll-content`,`
 display: flex;
 position: relative;
 min-width: 100%;
 min-height: 100%;
 width: fit-content;
 box-sizing: border-box;
 `),b(`tabs-wrapper`,`
 display: inline-flex;
 flex-wrap: nowrap;
 position: relative;
 `),b(`tabs-tab-wrapper`,`
 display: flex;
 flex-wrap: nowrap;
 flex-shrink: 0;
 flex-grow: 0;
 `),b(`tabs-tab`,`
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
 `,[p(`disabled`,{cursor:`not-allowed`}),x(`close`,`
 margin-left: 6px;
 transition:
 background-color .3s var(--n-bezier),
 color .3s var(--n-bezier);
 `),x(`label`,`
 display: flex;
 align-items: center;
 z-index: 1;
 `)]),b(`tabs-bar`,`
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
 `,[c(`&.transition-disabled`,`
 transition: none;
 `),p(`disabled`,`
 background-color: var(--n-tab-text-color-disabled)
 `)]),b(`tabs-pane-wrapper`,`
 position: relative;
 overflow: hidden;
 transition: max-height .2s var(--n-bezier);
 `),b(`tab-pane`,`
 color: var(--n-pane-text-color);
 width: 100%;
 transition:
 color .3s var(--n-bezier),
 background-color .3s var(--n-bezier),
 opacity .2s var(--n-bezier);
 left: 0;
 right: 0;
 top: 0;
 `,[c(`&.next-transition-leave-active, &.prev-transition-leave-active, &.next-transition-enter-active, &.prev-transition-enter-active`,`
 transition:
 color .3s var(--n-bezier),
 background-color .3s var(--n-bezier),
 transform .2s var(--n-bezier),
 opacity .2s var(--n-bezier);
 `),c(`&.next-transition-leave-active, &.prev-transition-leave-active`,`
 position: absolute;
 `),c(`&.next-transition-enter-from, &.prev-transition-leave-to`,`
 transform: translateX(32px);
 opacity: 0;
 `),c(`&.next-transition-leave-to, &.prev-transition-enter-from`,`
 transform: translateX(-32px);
 opacity: 0;
 `),c(`&.next-transition-leave-from, &.next-transition-enter-to, &.prev-transition-leave-from, &.prev-transition-enter-to`,`
 transform: translateX(0);
 opacity: 1;
 `)]),b(`tabs-tab-pad`,`
 box-sizing: border-box;
 width: var(--n-tab-gap);
 flex-grow: 0;
 flex-shrink: 0;
 `),p(`line-type, bar-type`,[b(`tabs-tab`,`
 font-weight: var(--n-tab-font-weight);
 box-sizing: border-box;
 vertical-align: bottom;
 `,[c(`&:hover`,{color:`var(--n-tab-text-color-hover)`}),p(`active`,`
 color: var(--n-tab-text-color-active);
 font-weight: var(--n-tab-font-weight-active);
 `),p(`disabled`,{color:`var(--n-tab-text-color-disabled)`})])]),b(`tabs-nav`,[p(`line-type`,[p(`top`,[x(`prefix, suffix`,`
 border-bottom: 1px solid var(--n-tab-border-color);
 `),b(`tabs-nav-scroll-content`,`
 border-bottom: 1px solid var(--n-tab-border-color);
 `),b(`tabs-bar`,`
 bottom: -1px;
 `)]),p(`left`,[x(`prefix, suffix`,`
 border-right: 1px solid var(--n-tab-border-color);
 `),b(`tabs-nav-scroll-content`,`
 border-right: 1px solid var(--n-tab-border-color);
 `),b(`tabs-bar`,`
 right: -1px;
 `)]),p(`right`,[x(`prefix, suffix`,`
 border-left: 1px solid var(--n-tab-border-color);
 `),b(`tabs-nav-scroll-content`,`
 border-left: 1px solid var(--n-tab-border-color);
 `),b(`tabs-bar`,`
 left: -1px;
 `)]),p(`bottom`,[x(`prefix, suffix`,`
 border-top: 1px solid var(--n-tab-border-color);
 `),b(`tabs-nav-scroll-content`,`
 border-top: 1px solid var(--n-tab-border-color);
 `),b(`tabs-bar`,`
 top: -1px;
 `)]),x(`prefix, suffix`,`
 transition: border-color .3s var(--n-bezier);
 `),b(`tabs-nav-scroll-content`,`
 transition: border-color .3s var(--n-bezier);
 `),b(`tabs-bar`,`
 border-radius: 0;
 `)]),p(`card-type`,[x(`prefix, suffix`,`
 transition: border-color .3s var(--n-bezier);
 `),b(`tabs-pad`,`
 flex-grow: 1;
 transition: border-color .3s var(--n-bezier);
 `),b(`tabs-tab-pad`,`
 transition: border-color .3s var(--n-bezier);
 `),b(`tabs-tab`,`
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
 `,[p(`addable`,`
 padding-left: 8px;
 padding-right: 8px;
 font-size: 16px;
 justify-content: center;
 `,[x(`height-placeholder`,`
 width: 0;
 font-size: var(--n-tab-font-size);
 `),e(`disabled`,[c(`&:hover`,`
 color: var(--n-tab-text-color-hover);
 `)])]),p(`closable`,`padding-right: 8px;`),p(`active`,`
 background-color: #0000;
 font-weight: var(--n-tab-font-weight-active);
 color: var(--n-tab-text-color-active);
 `),p(`disabled`,`color: var(--n-tab-text-color-disabled);`)])]),p(`left, right`,`
 flex-direction: column; 
 `,[x(`prefix, suffix`,`
 padding: var(--n-tab-padding-vertical);
 `),b(`tabs-wrapper`,`
 flex-direction: column;
 `),b(`tabs-tab-wrapper`,`
 flex-direction: column;
 `,[b(`tabs-tab-pad`,`
 height: var(--n-tab-gap-vertical);
 width: 100%;
 `)])]),p(`top`,[p(`card-type`,[b(`tabs-scroll-padding`,`border-bottom: 1px solid var(--n-tab-border-color);`),x(`prefix, suffix`,`
 border-bottom: 1px solid var(--n-tab-border-color);
 `),b(`tabs-tab`,`
 border-top-left-radius: var(--n-tab-border-radius);
 border-top-right-radius: var(--n-tab-border-radius);
 `,[p(`active`,`
 border-bottom: 1px solid #0000;
 `)]),b(`tabs-tab-pad`,`
 border-bottom: 1px solid var(--n-tab-border-color);
 `),b(`tabs-pad`,`
 border-bottom: 1px solid var(--n-tab-border-color);
 `)])]),p(`left`,[p(`card-type`,[b(`tabs-scroll-padding`,`border-right: 1px solid var(--n-tab-border-color);`),x(`prefix, suffix`,`
 border-right: 1px solid var(--n-tab-border-color);
 `),b(`tabs-tab`,`
 border-top-left-radius: var(--n-tab-border-radius);
 border-bottom-left-radius: var(--n-tab-border-radius);
 `,[p(`active`,`
 border-right: 1px solid #0000;
 `)]),b(`tabs-tab-pad`,`
 border-right: 1px solid var(--n-tab-border-color);
 `),b(`tabs-pad`,`
 border-right: 1px solid var(--n-tab-border-color);
 `)])]),p(`right`,[p(`card-type`,[b(`tabs-scroll-padding`,`border-left: 1px solid var(--n-tab-border-color);`),x(`prefix, suffix`,`
 border-left: 1px solid var(--n-tab-border-color);
 `),b(`tabs-tab`,`
 border-top-right-radius: var(--n-tab-border-radius);
 border-bottom-right-radius: var(--n-tab-border-radius);
 `,[p(`active`,`
 border-left: 1px solid #0000;
 `)]),b(`tabs-tab-pad`,`
 border-left: 1px solid var(--n-tab-border-color);
 `),b(`tabs-pad`,`
 border-left: 1px solid var(--n-tab-border-color);
 `)])]),p(`bottom`,[p(`card-type`,[b(`tabs-scroll-padding`,`border-top: 1px solid var(--n-tab-border-color);`),x(`prefix, suffix`,`
 border-top: 1px solid var(--n-tab-border-color);
 `),b(`tabs-tab`,`
 border-bottom-left-radius: var(--n-tab-border-radius);
 border-bottom-right-radius: var(--n-tab-border-radius);
 `,[p(`active`,`
 border-top: 1px solid #0000;
 `)]),b(`tabs-tab-pad`,`
 border-top: 1px solid var(--n-tab-border-color);
 `),b(`tabs-pad`,`
 border-top: 1px solid var(--n-tab-border-color);
 `)])])])]),$=function(e,t,n){var r=!0,i=!0;if(typeof e!=`function`)throw TypeError(J);return y(n)&&(r=`leading`in n?!!n.leading:r,i=`trailing`in n?!!n.trailing:i),oe(e,t,{leading:r,maxWait:t,trailing:i})},et=Object.assign(Object.assign({},N.props),{value:[String,Number],defaultValue:[String,Number],trigger:{type:String,default:`click`},type:{type:String,default:`bar`},closable:Boolean,justifyContent:String,size:{type:String,default:`medium`},placement:{type:String,default:`top`},tabStyle:[String,Object],tabClass:String,addTabStyle:[String,Object],addTabClass:String,barWidth:Number,paneClass:String,paneStyle:[String,Object],paneWrapperClass:String,paneWrapperStyle:[String,Object],addable:[Boolean,Object],tabsPadding:{type:Number,default:0},animated:Boolean,onBeforeLeave:Function,onAdd:Function,"onUpdate:value":[Function,Array],onUpdateValue:[Function,Array],onClose:[Function,Array],labelSize:String,activeName:[String,Number],onActiveNameChange:[Function,Array]}),tt=i({name:`Tabs`,props:et,slots:Object,setup(e,{slots:t}){let{mergedClsPrefixRef:n,inlineThemeDisabled:r}=te(e),i=N(`Tabs`,`-tabs`,de,ce,e,n),a=M(null),o=M(null),s=M(null),c=M(null),u=M(null),f=M(null),p=M(!0),y=M(!0),b=ae(e,[`labelSize`,`size`]),x=ae(e,[`activeName`,`value`]),S=M(x.value??e.defaultValue??(t.default?F(t.default())[0]?.props?.name:null)),C=ie(x,S),w={id:0},T=L(()=>{if(e.justifyContent&&e.type!==`card`)return{display:`flex`,justifyContent:e.justifyContent}});h(C,()=>{w.id=0,j(),P()});function D(){let{value:e}=C;return e===null?null:a.value?.querySelector(`[data-name="${e}"]`)}function O(t){if(e.type===`card`)return;let{value:r}=o;if(!r)return;let i=r.style.opacity===`0`;if(t){let a=`${n.value}-tabs-bar--disabled`,{barWidth:o,placement:s}=e;if(t.dataset.disabled===`true`?r.classList.add(a):r.classList.remove(a),[`top`,`bottom`].includes(s)){if(A([`top`,`maxHeight`,`height`]),typeof o==`number`&&t.offsetWidth>=o){let e=Math.floor((t.offsetWidth-o)/2)+t.offsetLeft;r.style.left=`${e}px`,r.style.maxWidth=`${o}px`}else r.style.left=`${t.offsetLeft}px`,r.style.maxWidth=`${t.offsetWidth}px`;r.style.width=`8192px`,i&&(r.style.transition=`none`),r.offsetWidth,i&&(r.style.transition=``,r.style.opacity=`1`)}else{if(A([`left`,`maxWidth`,`width`]),typeof o==`number`&&t.offsetHeight>=o){let e=Math.floor((t.offsetHeight-o)/2)+t.offsetTop;r.style.top=`${e}px`,r.style.maxHeight=`${o}px`}else r.style.top=`${t.offsetTop}px`,r.style.maxHeight=`${t.offsetHeight}px`;r.style.height=`8192px`,i&&(r.style.transition=`none`),r.offsetHeight,i&&(r.style.transition=``,r.style.opacity=`1`)}}}function k(){if(e.type===`card`)return;let{value:t}=o;t&&(t.style.opacity=`0`)}function A(e){let{value:t}=o;if(t)for(let n of e)t.style[n]=``}function j(){if(e.type===`card`)return;let t=D();t?O(t):k()}function P(){let e=u.value?.$el;if(!e)return;let t=D();if(!t)return;let{scrollLeft:n,offsetWidth:r}=e,{offsetLeft:i,offsetWidth:a}=t;n>i?e.scrollTo({top:0,left:i,behavior:`smooth`}):i+a>n+r&&e.scrollTo({top:0,left:i+a-r,behavior:`smooth`})}let I=M(null),z=0,B=null,V={value:[]},H=M(`next`),U=!0;function W(){let{value:e}=o;if(!e)return;U||=!1;let t=`transition-disabled`;e.classList.add(t),j(),e.classList.remove(t)}let G=M(null);function K({transitionDisabled:e}){let t=a.value;if(!t)return;e&&t.classList.add(`transition-disabled`);let n=D();n&&G.value&&(G.value.style.width=`${n.offsetWidth}px`,G.value.style.height=`${n.offsetHeight}px`,G.value.style.transform=`translateX(${n.offsetLeft-m(getComputedStyle(t).paddingLeft)}px)`,e&&G.value.offsetWidth),e&&t.classList.remove(`transition-disabled`)}h([C],()=>{e.type===`segment`&&d(()=>{K({transitionDisabled:!1})})}),l(()=>{e.type===`segment`&&K({transitionDisabled:!0})});let q=0,oe=$(function(t){if(t.contentRect.width===0&&t.contentRect.height===0||q===t.contentRect.width)return;q=t.contentRect.width;let{type:n}=e;if((n===`line`||n===`bar`)&&(U||e.justifyContent?.startsWith(`space`))&&W(),n!==`segment`){let{placement:t}=e;Y((t===`top`||t===`bottom`?u.value?.$el:f.value)||null)}},64);h([()=>e.justifyContent,()=>e.size],()=>{d(()=>{let{type:t}=e;(t===`line`||t===`bar`)&&W()})});let J=M(!1),se=$(function(t){let{target:n,contentRect:{width:r,height:i}}=t,a=n.parentElement.parentElement.offsetWidth,o=n.parentElement.parentElement.offsetHeight,{placement:s}=e;if(!J.value)s===`top`||s===`bottom`?a<r&&(J.value=!0):o<i&&(J.value=!0);else{let{value:e}=c;if(!e)return;s===`top`||s===`bottom`?a-r>e.$el.offsetWidth&&(J.value=!1):o-i>e.$el.offsetHeight&&(J.value=!1)}Y(u.value?.$el||null)},64);function Y(t){if(!t)return;let{placement:n}=e;if(n===`top`||n===`bottom`){let{scrollLeft:e,scrollWidth:n,offsetWidth:r}=t;p.value=e<=0,y.value=e+r>=n}else{let{scrollTop:e,scrollHeight:n,offsetHeight:r}=t;p.value=e<=0,y.value=e+r>=n}}let Z=$(e=>{Y(e.target)},64);ne(X,{triggerRef:v(e,`trigger`),tabStyleRef:v(e,`tabStyle`),tabClassRef:v(e,`tabClass`),addTabStyleRef:v(e,`addTabStyle`),addTabClassRef:v(e,`addTabClass`),paneClassRef:v(e,`paneClass`),paneStyleRef:v(e,`paneStyle`),mergedClsPrefixRef:n,typeRef:v(e,`type`),closableRef:v(e,`closable`),valueRef:C,tabChangeIdRef:w,onBeforeLeaveRef:v(e,`onBeforeLeave`),activateTab:function(t){let n=C.value,r=`next`;for(let e of V.value){if(e===n)break;if(e===t){r=`prev`;break}}H.value=r,function(t){let{onActiveNameChange:n,onUpdateValue:r,"onUpdate:value":i}=e;n&&R(n,t),r&&R(r,t),i&&R(i,t),S.value=t}(t)},handleClose:function(t){let{onClose:n}=e;n&&R(n,t)},handleAdd:function(){let{onAdd:t}=e;t&&t(),d(()=>{let e=D(),{value:t}=u;e&&t&&t.scrollTo({left:e.offsetLeft,top:0,behavior:`smooth`})})}}),re(()=>{j(),P()}),_(()=>{let{value:e}=s;if(!e)return;let{value:t}=n,r=`${t}-tabs-nav-scroll-wrapper--shadow-start`,i=`${t}-tabs-nav-scroll-wrapper--shadow-end`;p.value?e.classList.remove(r):e.classList.add(r),y.value?e.classList.remove(i):e.classList.add(i)});let le={syncBarPosition:()=>{j()}},ue=()=>{K({transitionDisabled:!0})},Q=L(()=>{let{value:t}=b,{type:n}=e,r=`${t}${{card:`Card`,bar:`Bar`,line:`Line`,segment:`Segment`}[n]}`,{self:{barColor:a,closeIconColor:o,closeIconColorHover:s,closeIconColorPressed:c,tabColor:l,tabBorderColor:u,paneTextColor:d,tabFontWeight:f,tabBorderRadius:p,tabFontWeightActive:m,colorSegment:h,fontWeightStrong:_,tabColorSegment:v,closeSize:y,closeIconSize:x,closeColorHover:S,closeColorPressed:ee,closeBorderRadius:C,[E(`panePadding`,t)]:w,[E(`tabPadding`,r)]:T,[E(`tabPaddingVertical`,r)]:D,[E(`tabGap`,r)]:O,[E(`tabGap`,`${r}Vertical`)]:k,[E(`tabTextColor`,n)]:A,[E(`tabTextColorActive`,n)]:te,[E(`tabTextColorHover`,n)]:j,[E(`tabTextColorDisabled`,n)]:M,[E(`tabFontSize`,t)]:N},common:{cubicBezierEaseInOut:P}}=i.value;return{"--n-bezier":P,"--n-color-segment":h,"--n-bar-color":a,"--n-tab-font-size":N,"--n-tab-text-color":A,"--n-tab-text-color-active":te,"--n-tab-text-color-disabled":M,"--n-tab-text-color-hover":j,"--n-pane-text-color":d,"--n-tab-border-color":u,"--n-tab-border-radius":p,"--n-close-size":y,"--n-close-icon-size":x,"--n-close-color-hover":S,"--n-close-color-pressed":ee,"--n-close-border-radius":C,"--n-close-icon-color":o,"--n-close-icon-color-hover":s,"--n-close-icon-color-pressed":c,"--n-tab-color":l,"--n-tab-font-weight":f,"--n-tab-font-weight-active":m,"--n-tab-padding":T,"--n-tab-padding-vertical":D,"--n-tab-gap":O,"--n-tab-gap-vertical":k,"--n-pane-padding-left":g(w,`left`),"--n-pane-padding-right":g(w,`right`),"--n-pane-padding-top":g(w,`top`),"--n-pane-padding-bottom":g(w,`bottom`),"--n-font-weight-strong":_,"--n-tab-color-segment":v}}),et=r?ee(`tabs`,L(()=>`${b.value[0]}${e.type[0]}`),Q,e):void 0;return Object.assign({mergedClsPrefix:n,mergedValue:C,renderedNames:new Set,segmentCapsuleElRef:G,tabsPaneWrapperRef:I,tabsElRef:a,barElRef:o,addTabInstRef:c,xScrollInstRef:u,scrollWrapperElRef:s,addTabFixed:J,tabWrapperStyle:T,handleNavResize:oe,mergedSize:b,handleScroll:Z,handleTabsResize:se,cssVars:r?void 0:Q,themeClass:et?.themeClass,animationDirection:H,renderNameListRef:V,yScrollElRef:f,handleSegmentResize:ue,onAnimationBeforeLeave:function(e){let t=I.value;if(t){z=e.getBoundingClientRect().height;let n=`${z}px`,r=()=>{t.style.height=n,t.style.maxHeight=n};B?(r(),B(),B=null):B=r}},onAnimationEnter:function(e){let t=I.value;if(t){let n=e.getBoundingClientRect().height,r=()=>{document.body.offsetHeight,t.style.maxHeight=`${n}px`,t.style.height=`${Math.max(z,n)}px`};B?(B(),B=null,r()):B=r}},onAnimationAfterEnter:function(){let t=I.value;if(t){t.style.maxHeight=``,t.style.height=``;let{paneWrapperStyle:n}=e;if(typeof n==`string`)t.style.cssText=n;else if(n){let{maxHeight:e,height:r}=n;e!==void 0&&(t.style.maxHeight=e),r!==void 0&&(t.style.height=r)}}},onRender:et?.onRender},le)},render(){let{mergedClsPrefix:e,type:t,placement:n,addTabFixed:r,addable:i,mergedSize:a,renderNameListRef:o,onRender:s,paneWrapperClass:c,paneWrapperStyle:l,$slots:{default:u,prefix:d,suffix:f}}=this;s?.();let p=u?F(u()).filter(e=>e.type.__TAB_PANE__===!0):[],m=u?F(u()).filter(e=>e.type.__TAB__===!0):[],h=!m.length,g=t===`card`,_=t===`segment`,v=!g&&!_&&this.justifyContent;o.value=[];let y=()=>{let t=k(`div`,{style:this.tabWrapperStyle,class:`${e}-tabs-wrapper`},v?null:k(`div`,{class:`${e}-tabs-scroll-padding`,style:n===`top`||n===`bottom`?{width:`${this.tabsPadding}px`}:{height:`${this.tabsPadding}px`}}),h?p.map((e,t)=>(o.value.push(e.props.name),at(k(Q,Object.assign({},e.props,{internalCreatedByPane:!0,internalLeftPadded:t!==0&&(!v||v===`center`||v===`start`||v===`end`)}),e.children?{default:e.children.tab}:void 0)))):m.map((e,t)=>(o.value.push(e.props.name),at(t!==0&&!v?it(e):e))),!r&&i&&g?rt(i,(h?p.length:m.length)!==0):null,v?null:k(`div`,{class:`${e}-tabs-scroll-padding`,style:{width:`${this.tabsPadding}px`}}));return k(`div`,{ref:`tabsElRef`,class:`${e}-tabs-nav-scroll-content`},g&&i?k(I,{onResize:this.handleTabsResize},{default:()=>t}):t,g?k(`div`,{class:`${e}-tabs-pad`}):null,g?null:k(`div`,{ref:`barElRef`,class:`${e}-tabs-bar`}))},b=_?`top`:n;return k(`div`,{class:[`${e}-tabs`,this.themeClass,`${e}-tabs--${t}-type`,`${e}-tabs--${a}-size`,v&&`${e}-tabs--flex`,`${e}-tabs--${b}`],style:this.cssVars},k(`div`,{class:[`${e}-tabs-nav--${t}-type`,`${e}-tabs-nav--${b}`,`${e}-tabs-nav`]},j(d,t=>t&&k(`div`,{class:`${e}-tabs-nav__prefix`},t)),_?k(I,{onResize:this.handleSegmentResize},{default:()=>k(`div`,{class:`${e}-tabs-rail`,ref:`tabsElRef`},k(`div`,{class:`${e}-tabs-capsule`,ref:`segmentCapsuleElRef`},k(`div`,{class:`${e}-tabs-wrapper`},k(`div`,{class:`${e}-tabs-tab`}))),h?p.map((e,t)=>(o.value.push(e.props.name),k(Q,Object.assign({},e.props,{internalCreatedByPane:!0,internalLeftPadded:t!==0}),e.children?{default:e.children.tab}:void 0))):m.map((e,t)=>(o.value.push(e.props.name),t===0?e:it(e))))}):k(I,{onResize:this.handleNavResize},{default:()=>k(`div`,{class:`${e}-tabs-nav-scroll-wrapper`,ref:`scrollWrapperElRef`},[`top`,`bottom`].includes(b)?k(W,{ref:`xScrollInstRef`,onScroll:this.handleScroll},{default:y}):k(`div`,{class:`${e}-tabs-nav-y-scroll`,onScroll:this.handleScroll,ref:`yScrollElRef`},y()))}),r&&i&&g?rt(i,!0):null,j(f,t=>t&&k(`div`,{class:`${e}-tabs-nav__suffix`},t))),h&&(this.animated&&(b===`top`||b===`bottom`)?k(`div`,{ref:`tabsPaneWrapperRef`,style:l,class:[`${e}-tabs-pane-wrapper`,c]},nt(p,this.mergedValue,this.renderedNames,this.onAnimationBeforeLeave,this.onAnimationEnter,this.onAnimationAfterEnter,this.animationDirection)):nt(p,this.mergedValue,this.renderedNames)))}});function nt(e,t,n,r,i,a,o){let c=[];return e.forEach(e=>{let{name:r,displayDirective:i,"display-directive":a}=e.props,o=e=>i===e||a===e,l=t===r;if(e.key!==void 0&&(e.key=r),l||o(`show`)||o(`show:lazy`)&&n.has(r)){n.has(r)||n.add(r);let t=!o(`if`);c.push(t?s(e,[[S,l]]):e)}}),o?k(O,{name:`${o}-transition`,onBeforeLeave:r,onEnter:i,onAfterEnter:a},{default:()=>c}):c}function rt(e,t){return k(Q,{ref:`addTabInstRef`,key:`__addable`,name:`__addable`,internalCreatedByPane:!0,internalAddable:!0,internalLeftPadded:t,disabled:typeof e==`object`&&e.disabled})}function it(e){let t=n(e);return t.props?t.props.internalLeftPadded=!0:t.props={internalLeftPadded:!0},t}function at(e){return Array.isArray(e.dynamicProps)?e.dynamicProps.includes(`internalLeftPadded`)||e.dynamicProps.push(`internalLeftPadded`):e.dynamicProps=[`internalLeftPadded`],e}var ot={"basic-layout":`_basic-layout_2gn58_1`,"layout-left":`_layout-left_2gn58_11`,"layout-right":`_layout-right_2gn58_20`},st=i({name:`BiLayout`,setup(e,{slots:t}){return()=>a(`div`,{class:ot[`basic-layout`]},[a(`div`,{class:ot[`layout-left`]},[t.left?.()]),a(`div`,{class:ot[`layout-right`]},[t.right?.()])])}});export{tt as n,le as r,st as t};