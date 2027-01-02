import{$n as e,Cn as t,Cr as n,En as r,Er as i,Hn as a,Hr as o,Ir as s,Jn as c,Kr as l,Mr as u,Or as d,Pn as f,Qn as p,Rr as m,Sr as h,Tr as g,Un as _,Ur as v,Wr as y,Xn as b,Yr as x,Yt as S,Z as C,Zn as w,_n as T,an as E,et as D,fn as O,gr as k,in as ee,it as A,jr as j,kr as M,mn as N,mr as P,ot as F,pn as te,qn as I,vn as L,yn as R,yr as z}from"./index-C3Mrvuli.js";import{n as B,r as ne,t as V}from"./cssr-DdMtMx-Q.js";import{t as re}from"./use-merged-state-DlF6OCD9.js";import{t as ie}from"./use-compitable-MGge99gB.js";import{n as H,t as U}from"./now-Cm9D9B0E.js";var W=V(`.v-x-scroll`,{overflow:`auto`,scrollbarWidth:`none`},[V(`&::-webkit-scrollbar`,{width:0,height:0})]),G=i({name:`XScroll`,props:{disabled:Boolean,onScroll:Function},setup(){let e=l(null),t=r();return W.mount({id:`vueuc/x-scroll`,head:!0,anchorMetaName:B,ssr:t}),Object.assign({selfRef:e,handleWheel:function(e){e.currentTarget.offsetWidth<e.currentTarget.scrollWidth&&e.deltaY!==0&&(e.currentTarget.scrollLeft+=e.deltaY+e.deltaX,e.preventDefault())}},{scrollTo(...t){var n;(n=e.value)==null||n.scrollTo(...t)}})},render(){return d(`div`,{ref:`selfRef`,onScroll:this.onScroll,onWheel:this.disabled?void 0:this.handleWheel,class:`v-x-scroll`},this.$slots)}}),K=`Expected a function`,q=Math.max,J=Math.min;function ae(e,t,n){var r,i,a,o,s,c,l=0,u=!1,d=!1,f=!0;if(typeof e!=`function`)throw TypeError(K);t=H(t)||0,S(n)&&(u=!!n.leading,d=`maxWait`in n,a=d?q(H(n.maxWait)||0,t):a,f=`trailing`in n?!!n.trailing:f);function p(t){var n=r,a=i;return r=i=void 0,l=t,o=e.apply(a,n)}function m(e){var n=e-c,r=e-l;return c===void 0||n>=t||n<0||d&&r>=a}function h(){var e=U();if(m(e))return g(e);s=setTimeout(h,function(e){var n=e-c,r=e-l,i=t-n;return d?J(i,a-r):i}(e))}function g(e){return s=void 0,f&&r?p(e):(r=i=void 0,o)}function _(){var e=U(),n=m(e);if(r=arguments,i=this,c=e,n){if(s===void 0)return function(e){return l=e,s=setTimeout(h,t),u?p(e):o}(c);if(d)return clearTimeout(s),s=setTimeout(h,t),p(c)}return s===void 0&&(s=setTimeout(h,t)),o}return _.cancel=function(){s!==void 0&&clearTimeout(s),l=0,r=c=i=s=void 0},_.flush=function(){return s===void 0?o:g(U())},_}var Y=`Expected a function`,oe=i({name:`Add`,render(){return d(`svg`,{width:`512`,height:`512`,viewBox:`0 0 512 512`,fill:`none`,xmlns:`http://www.w3.org/2000/svg`},d(`path`,{d:`M256 112V400M400 256H112`,stroke:`currentColor`,"stroke-width":`32`,"stroke-linecap":`round`,"stroke-linejoin":`round`}))}}),X={tabFontSizeSmall:`14px`,tabFontSizeMedium:`14px`,tabFontSizeLarge:`16px`,tabGapSmallLine:`36px`,tabGapMediumLine:`36px`,tabGapLargeLine:`36px`,tabGapSmallLineVertical:`8px`,tabGapMediumLineVertical:`8px`,tabGapLargeLineVertical:`8px`,tabPaddingSmallLine:`6px 0`,tabPaddingMediumLine:`10px 0`,tabPaddingLargeLine:`14px 0`,tabPaddingVerticalSmallLine:`6px 12px`,tabPaddingVerticalMediumLine:`8px 16px`,tabPaddingVerticalLargeLine:`10px 20px`,tabGapSmallBar:`36px`,tabGapMediumBar:`36px`,tabGapLargeBar:`36px`,tabGapSmallBarVertical:`8px`,tabGapMediumBarVertical:`8px`,tabGapLargeBarVertical:`8px`,tabPaddingSmallBar:`4px 0`,tabPaddingMediumBar:`6px 0`,tabPaddingLargeBar:`10px 0`,tabPaddingVerticalSmallBar:`6px 12px`,tabPaddingVerticalMediumBar:`8px 16px`,tabPaddingVerticalLargeBar:`10px 20px`,tabGapSmallCard:`4px`,tabGapMediumCard:`4px`,tabGapLargeCard:`4px`,tabGapSmallCardVertical:`4px`,tabGapMediumCardVertical:`4px`,tabGapLargeCardVertical:`4px`,tabPaddingSmallCard:`8px 16px`,tabPaddingMediumCard:`10px 20px`,tabPaddingLargeCard:`12px 24px`,tabPaddingSmallSegment:`4px 0`,tabPaddingMediumSegment:`6px 0`,tabPaddingLargeSegment:`8px 0`,tabPaddingVerticalLargeSegment:`0 8px`,tabPaddingVerticalSmallCard:`8px 12px`,tabPaddingVerticalMediumCard:`10px 16px`,tabPaddingVerticalLargeCard:`12px 20px`,tabPaddingVerticalSmallSegment:`0 4px`,tabPaddingVerticalMediumSegment:`0 6px`,tabGapSmallSegment:`0`,tabGapMediumSegment:`0`,tabGapLargeSegment:`0`,tabGapSmallSegmentVertical:`0`,tabGapMediumSegmentVertical:`0`,tabGapLargeSegmentVertical:`0`,panePaddingSmall:`8px 0 0 0`,panePaddingMedium:`12px 0 0 0`,panePaddingLarge:`16px 0 0 0`,closeSize:`18px`,closeIconSize:`14px`},se={name:`Tabs`,common:C,self:function(e){let{textColor2:t,primaryColor:n,textColorDisabled:r,closeIconColor:i,closeIconColorHover:a,closeIconColorPressed:o,closeColorHover:s,closeColorPressed:c,tabColor:l,baseColor:u,dividerColor:d,fontWeight:f,textColor1:p,borderRadius:m,fontSize:h,fontWeightStrong:g}=e;return Object.assign(Object.assign({},X),{colorSegment:l,tabFontSizeCard:h,tabTextColorLine:p,tabTextColorActiveLine:n,tabTextColorHoverLine:n,tabTextColorDisabledLine:r,tabTextColorSegment:p,tabTextColorActiveSegment:t,tabTextColorHoverSegment:t,tabTextColorDisabledSegment:r,tabTextColorBar:p,tabTextColorActiveBar:n,tabTextColorHoverBar:n,tabTextColorDisabledBar:r,tabTextColorCard:p,tabTextColorHoverCard:p,tabTextColorActiveCard:n,tabTextColorDisabledCard:r,barColor:n,closeIconColor:i,closeIconColorHover:a,closeIconColorPressed:o,closeColorHover:s,closeColorPressed:c,closeBorderRadius:m,tabColor:l,tabColorSegment:u,tabBorderColor:d,tabFontWeightActive:f,tabFontWeight:f,tabBorderRadius:m,paneTextColor:t,fontWeightStrong:g})}},Z=f(`n-tabs`),Q={tab:[String,Number,Object,Function],name:{type:[String,Number],required:!0},disabled:Boolean,displayDirective:{type:String,default:`if`},closable:{type:Boolean,default:void 0},tabProps:Object,label:[String,Number,Object,Function]},ce=i({__TAB_PANE__:!0,name:`TabPane`,alias:[`TabPanel`],props:Q,slots:Object,setup(e){let t=M(Z,null);return t||R(`tab-pane`,"`n-tab-pane` must be placed inside `n-tabs`."),{style:t.paneStyleRef,class:t.paneClassRef,mergedClsPrefix:t.mergedClsPrefixRef}},render(){return d(`div`,{class:[`${this.mergedClsPrefix}-tab-pane`,this.class],style:this.style},this.$slots)}}),le=Object.assign({internalLeftPadded:Boolean,internalAddable:Boolean,internalCreatedByPane:Boolean},N(Q,[`displayDirective`])),$=i({__TAB__:!0,inheritAttrs:!1,name:`Tab`,props:le,setup(e){let{mergedClsPrefixRef:t,valueRef:r,typeRef:i,closableRef:a,tabStyleRef:o,addTabStyleRef:s,tabClassRef:c,addTabClassRef:l,tabChangeIdRef:u,onBeforeLeaveRef:d,triggerRef:f,handleAdd:p,activateTab:m,handleClose:h}=M(Z);return{trigger:f,mergedClosable:n(()=>{if(e.internalAddable)return!1;let{closable:t}=e;return t===void 0?a.value:t}),style:o,addStyle:s,tabClass:c,addTabClass:l,clsPrefix:t,value:r,type:i,handleClose(t){t.stopPropagation(),e.disabled||h(e.name)},activateTab(){if(e.disabled)return;if(e.internalAddable){p();return}let{name:t}=e,n=++u.id;if(t!==r.value){let{value:i}=d;i?Promise.resolve(i(e.name,r.value)).then(e=>{e&&u.id===n&&m(t)}):m(t)}}}},render(){let{internalAddable:e,clsPrefix:t,name:n,disabled:r,label:i,tab:a,value:o,mergedClosable:s,trigger:c,$slots:{default:l}}=this,u=i??a;return d(`div`,{class:`${t}-tabs-tab-wrapper`},this.internalLeftPadded?d(`div`,{class:`${t}-tabs-tab-pad`}):null,d(`div`,Object.assign({key:n,"data-name":n,"data-disabled":r?!0:void 0},j({class:[`${t}-tabs-tab`,o===n&&`${t}-tabs-tab--active`,r&&`${t}-tabs-tab--disabled`,s&&`${t}-tabs-tab--closable`,e&&`${t}-tabs-tab--addable`,e?this.addTabClass:this.tabClass],onClick:c===`click`?this.activateTab:void 0,onMouseenter:c===`hover`?this.activateTab:void 0,style:e?this.addStyle:this.style},this.internalCreatedByPane?this.tabProps||{}:this.$attrs)),d(`span`,{class:`${t}-tabs-tab__label`},e?d(z,null,d(`div`,{class:`${t}-tabs-tab__height-placeholder`},`\xA0`),d(A,{clsPrefix:t},{default:()=>d(oe,null)})):l?l():typeof u==`object`?u:te(u??n)),s&&this.type===`card`?d(D,{clsPrefix:t,class:`${t}-tabs-tab__close`,onClick:this.handleClose,disabled:r}):null))}}),ue=c(`tabs`,`
 box-sizing: border-box;
 width: 100%;
 display: flex;
 flex-direction: column;
 transition:
 background-color .3s var(--n-bezier),
 border-color .3s var(--n-bezier);
`,[w(`segment-type`,[c(`tabs-rail`,[I(`&.transition-disabled`,[c(`tabs-capsule`,`
 transition: none;
 `)])])]),w(`top`,[c(`tab-pane`,`
 padding: var(--n-pane-padding-top) var(--n-pane-padding-right) var(--n-pane-padding-bottom) var(--n-pane-padding-left);
 `)]),w(`left`,[c(`tab-pane`,`
 padding: var(--n-pane-padding-right) var(--n-pane-padding-bottom) var(--n-pane-padding-left) var(--n-pane-padding-top);
 `)]),w(`left, right`,`
 flex-direction: row;
 `,[c(`tabs-bar`,`
 width: 2px;
 right: 0;
 transition:
 top .2s var(--n-bezier),
 max-height .2s var(--n-bezier),
 background-color .3s var(--n-bezier);
 `),c(`tabs-tab`,`
 padding: var(--n-tab-padding-vertical); 
 `)]),w(`right`,`
 flex-direction: row-reverse;
 `,[c(`tab-pane`,`
 padding: var(--n-pane-padding-left) var(--n-pane-padding-top) var(--n-pane-padding-right) var(--n-pane-padding-bottom);
 `),c(`tabs-bar`,`
 left: 0;
 `)]),w(`bottom`,`
 flex-direction: column-reverse;
 justify-content: flex-end;
 `,[c(`tab-pane`,`
 padding: var(--n-pane-padding-bottom) var(--n-pane-padding-right) var(--n-pane-padding-top) var(--n-pane-padding-left);
 `),c(`tabs-bar`,`
 top: 0;
 `)]),c(`tabs-rail`,`
 position: relative;
 padding: 3px;
 border-radius: var(--n-tab-border-radius);
 width: 100%;
 background-color: var(--n-color-segment);
 transition: background-color .3s var(--n-bezier);
 display: flex;
 align-items: center;
 `,[c(`tabs-capsule`,`
 border-radius: var(--n-tab-border-radius);
 position: absolute;
 pointer-events: none;
 background-color: var(--n-tab-color-segment);
 box-shadow: 0 1px 3px 0 rgba(0, 0, 0, .08);
 transition: transform 0.3s var(--n-bezier);
 `),c(`tabs-tab-wrapper`,`
 flex-basis: 0;
 flex-grow: 1;
 display: flex;
 align-items: center;
 justify-content: center;
 `,[c(`tabs-tab`,`
 overflow: hidden;
 border-radius: var(--n-tab-border-radius);
 width: 100%;
 display: flex;
 align-items: center;
 justify-content: center;
 `,[w(`active`,`
 font-weight: var(--n-font-weight-strong);
 color: var(--n-tab-text-color-active);
 `),I(`&:hover`,`
 color: var(--n-tab-text-color-hover);
 `)])])]),w(`flex`,[c(`tabs-nav`,`
 width: 100%;
 position: relative;
 `,[c(`tabs-wrapper`,`
 width: 100%;
 `,[c(`tabs-tab`,`
 margin-right: 0;
 `)])])]),c(`tabs-nav`,`
 box-sizing: border-box;
 line-height: 1.5;
 display: flex;
 transition: border-color .3s var(--n-bezier);
 `,[b(`prefix, suffix`,`
 display: flex;
 align-items: center;
 `),b(`prefix`,`padding-right: 16px;`),b(`suffix`,`padding-left: 16px;`)]),w(`top, bottom`,[I(`>`,[c(`tabs-nav`,[c(`tabs-nav-scroll-wrapper`,[I(`&::before`,`
 top: 0;
 bottom: 0;
 left: 0;
 width: 20px;
 `),I(`&::after`,`
 top: 0;
 bottom: 0;
 right: 0;
 width: 20px;
 `),w(`shadow-start`,[I(`&::before`,`
 box-shadow: inset 10px 0 8px -8px rgba(0, 0, 0, .12);
 `)]),w(`shadow-end`,[I(`&::after`,`
 box-shadow: inset -10px 0 8px -8px rgba(0, 0, 0, .12);
 `)])])])])]),w(`left, right`,[c(`tabs-nav-scroll-content`,`
 flex-direction: column;
 `),I(`>`,[c(`tabs-nav`,[c(`tabs-nav-scroll-wrapper`,[I(`&::before`,`
 top: 0;
 left: 0;
 right: 0;
 height: 20px;
 `),I(`&::after`,`
 bottom: 0;
 left: 0;
 right: 0;
 height: 20px;
 `),w(`shadow-start`,[I(`&::before`,`
 box-shadow: inset 0 10px 8px -8px rgba(0, 0, 0, .12);
 `)]),w(`shadow-end`,[I(`&::after`,`
 box-shadow: inset 0 -10px 8px -8px rgba(0, 0, 0, .12);
 `)])])])])]),c(`tabs-nav-scroll-wrapper`,`
 flex: 1;
 position: relative;
 overflow: hidden;
 `,[c(`tabs-nav-y-scroll`,`
 height: 100%;
 width: 100%;
 overflow-y: auto; 
 scrollbar-width: none;
 `,[I(`&::-webkit-scrollbar, &::-webkit-scrollbar-track-piece, &::-webkit-scrollbar-thumb`,`
 width: 0;
 height: 0;
 display: none;
 `)]),I(`&::before, &::after`,`
 transition: box-shadow .3s var(--n-bezier);
 pointer-events: none;
 content: "";
 position: absolute;
 z-index: 1;
 `)]),c(`tabs-nav-scroll-content`,`
 display: flex;
 position: relative;
 min-width: 100%;
 min-height: 100%;
 width: fit-content;
 box-sizing: border-box;
 `),c(`tabs-wrapper`,`
 display: inline-flex;
 flex-wrap: nowrap;
 position: relative;
 `),c(`tabs-tab-wrapper`,`
 display: flex;
 flex-wrap: nowrap;
 flex-shrink: 0;
 flex-grow: 0;
 `),c(`tabs-tab`,`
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
 `,[w(`disabled`,{cursor:`not-allowed`}),b(`close`,`
 margin-left: 6px;
 transition:
 background-color .3s var(--n-bezier),
 color .3s var(--n-bezier);
 `),b(`label`,`
 display: flex;
 align-items: center;
 z-index: 1;
 `)]),c(`tabs-bar`,`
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
 `,[I(`&.transition-disabled`,`
 transition: none;
 `),w(`disabled`,`
 background-color: var(--n-tab-text-color-disabled)
 `)]),c(`tabs-pane-wrapper`,`
 position: relative;
 overflow: hidden;
 transition: max-height .2s var(--n-bezier);
 `),c(`tab-pane`,`
 color: var(--n-pane-text-color);
 width: 100%;
 transition:
 color .3s var(--n-bezier),
 background-color .3s var(--n-bezier),
 opacity .2s var(--n-bezier);
 left: 0;
 right: 0;
 top: 0;
 `,[I(`&.next-transition-leave-active, &.prev-transition-leave-active, &.next-transition-enter-active, &.prev-transition-enter-active`,`
 transition:
 color .3s var(--n-bezier),
 background-color .3s var(--n-bezier),
 transform .2s var(--n-bezier),
 opacity .2s var(--n-bezier);
 `),I(`&.next-transition-leave-active, &.prev-transition-leave-active`,`
 position: absolute;
 `),I(`&.next-transition-enter-from, &.prev-transition-leave-to`,`
 transform: translateX(32px);
 opacity: 0;
 `),I(`&.next-transition-leave-to, &.prev-transition-enter-from`,`
 transform: translateX(-32px);
 opacity: 0;
 `),I(`&.next-transition-leave-from, &.next-transition-enter-to, &.prev-transition-leave-from, &.prev-transition-enter-to`,`
 transform: translateX(0);
 opacity: 1;
 `)]),c(`tabs-tab-pad`,`
 box-sizing: border-box;
 width: var(--n-tab-gap);
 flex-grow: 0;
 flex-shrink: 0;
 `),w(`line-type, bar-type`,[c(`tabs-tab`,`
 font-weight: var(--n-tab-font-weight);
 box-sizing: border-box;
 vertical-align: bottom;
 `,[I(`&:hover`,{color:`var(--n-tab-text-color-hover)`}),w(`active`,`
 color: var(--n-tab-text-color-active);
 font-weight: var(--n-tab-font-weight-active);
 `),w(`disabled`,{color:`var(--n-tab-text-color-disabled)`})])]),c(`tabs-nav`,[w(`line-type`,[w(`top`,[b(`prefix, suffix`,`
 border-bottom: 1px solid var(--n-tab-border-color);
 `),c(`tabs-nav-scroll-content`,`
 border-bottom: 1px solid var(--n-tab-border-color);
 `),c(`tabs-bar`,`
 bottom: -1px;
 `)]),w(`left`,[b(`prefix, suffix`,`
 border-right: 1px solid var(--n-tab-border-color);
 `),c(`tabs-nav-scroll-content`,`
 border-right: 1px solid var(--n-tab-border-color);
 `),c(`tabs-bar`,`
 right: -1px;
 `)]),w(`right`,[b(`prefix, suffix`,`
 border-left: 1px solid var(--n-tab-border-color);
 `),c(`tabs-nav-scroll-content`,`
 border-left: 1px solid var(--n-tab-border-color);
 `),c(`tabs-bar`,`
 left: -1px;
 `)]),w(`bottom`,[b(`prefix, suffix`,`
 border-top: 1px solid var(--n-tab-border-color);
 `),c(`tabs-nav-scroll-content`,`
 border-top: 1px solid var(--n-tab-border-color);
 `),c(`tabs-bar`,`
 top: -1px;
 `)]),b(`prefix, suffix`,`
 transition: border-color .3s var(--n-bezier);
 `),c(`tabs-nav-scroll-content`,`
 transition: border-color .3s var(--n-bezier);
 `),c(`tabs-bar`,`
 border-radius: 0;
 `)]),w(`card-type`,[b(`prefix, suffix`,`
 transition: border-color .3s var(--n-bezier);
 `),c(`tabs-pad`,`
 flex-grow: 1;
 transition: border-color .3s var(--n-bezier);
 `),c(`tabs-tab-pad`,`
 transition: border-color .3s var(--n-bezier);
 `),c(`tabs-tab`,`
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
 `,[w(`addable`,`
 padding-left: 8px;
 padding-right: 8px;
 font-size: 16px;
 justify-content: center;
 `,[b(`height-placeholder`,`
 width: 0;
 font-size: var(--n-tab-font-size);
 `),p(`disabled`,[I(`&:hover`,`
 color: var(--n-tab-text-color-hover);
 `)])]),w(`closable`,`padding-right: 8px;`),w(`active`,`
 background-color: #0000;
 font-weight: var(--n-tab-font-weight-active);
 color: var(--n-tab-text-color-active);
 `),w(`disabled`,`color: var(--n-tab-text-color-disabled);`)])]),w(`left, right`,`
 flex-direction: column; 
 `,[b(`prefix, suffix`,`
 padding: var(--n-tab-padding-vertical);
 `),c(`tabs-wrapper`,`
 flex-direction: column;
 `),c(`tabs-tab-wrapper`,`
 flex-direction: column;
 `,[c(`tabs-tab-pad`,`
 height: var(--n-tab-gap-vertical);
 width: 100%;
 `)])]),w(`top`,[w(`card-type`,[c(`tabs-scroll-padding`,`border-bottom: 1px solid var(--n-tab-border-color);`),b(`prefix, suffix`,`
 border-bottom: 1px solid var(--n-tab-border-color);
 `),c(`tabs-tab`,`
 border-top-left-radius: var(--n-tab-border-radius);
 border-top-right-radius: var(--n-tab-border-radius);
 `,[w(`active`,`
 border-bottom: 1px solid #0000;
 `)]),c(`tabs-tab-pad`,`
 border-bottom: 1px solid var(--n-tab-border-color);
 `),c(`tabs-pad`,`
 border-bottom: 1px solid var(--n-tab-border-color);
 `)])]),w(`left`,[w(`card-type`,[c(`tabs-scroll-padding`,`border-right: 1px solid var(--n-tab-border-color);`),b(`prefix, suffix`,`
 border-right: 1px solid var(--n-tab-border-color);
 `),c(`tabs-tab`,`
 border-top-left-radius: var(--n-tab-border-radius);
 border-bottom-left-radius: var(--n-tab-border-radius);
 `,[w(`active`,`
 border-right: 1px solid #0000;
 `)]),c(`tabs-tab-pad`,`
 border-right: 1px solid var(--n-tab-border-color);
 `),c(`tabs-pad`,`
 border-right: 1px solid var(--n-tab-border-color);
 `)])]),w(`right`,[w(`card-type`,[c(`tabs-scroll-padding`,`border-left: 1px solid var(--n-tab-border-color);`),b(`prefix, suffix`,`
 border-left: 1px solid var(--n-tab-border-color);
 `),c(`tabs-tab`,`
 border-top-right-radius: var(--n-tab-border-radius);
 border-bottom-right-radius: var(--n-tab-border-radius);
 `,[w(`active`,`
 border-left: 1px solid #0000;
 `)]),c(`tabs-tab-pad`,`
 border-left: 1px solid var(--n-tab-border-color);
 `),c(`tabs-pad`,`
 border-left: 1px solid var(--n-tab-border-color);
 `)])]),w(`bottom`,[w(`card-type`,[c(`tabs-scroll-padding`,`border-top: 1px solid var(--n-tab-border-color);`),b(`prefix, suffix`,`
 border-top: 1px solid var(--n-tab-border-color);
 `),c(`tabs-tab`,`
 border-bottom-left-radius: var(--n-tab-border-radius);
 border-bottom-right-radius: var(--n-tab-border-radius);
 `,[w(`active`,`
 border-top: 1px solid #0000;
 `)]),c(`tabs-tab-pad`,`
 border-top: 1px solid var(--n-tab-border-color);
 `),c(`tabs-pad`,`
 border-top: 1px solid var(--n-tab-border-color);
 `)])])])]),de=function(e,t,n){var r=!0,i=!0;if(typeof e!=`function`)throw TypeError(Y);return S(n)&&(r=`leading`in n?!!n.leading:r,i=`trailing`in n?!!n.trailing:i),ae(e,t,{leading:r,maxWait:t,trailing:i})},et=Object.assign(Object.assign({},F.props),{value:[String,Number],defaultValue:[String,Number],trigger:{type:String,default:`click`},type:{type:String,default:`bar`},closable:Boolean,justifyContent:String,size:{type:String,default:`medium`},placement:{type:String,default:`top`},tabStyle:[String,Object],tabClass:String,addTabStyle:[String,Object],addTabClass:String,barWidth:Number,paneClass:String,paneStyle:[String,Object],paneWrapperClass:String,paneWrapperStyle:[String,Object],addable:[Boolean,Object],tabsPadding:{type:Number,default:0},animated:Boolean,onBeforeLeave:Function,onAdd:Function,"onUpdate:value":[Function,Array],onUpdateValue:[Function,Array],onClose:[Function,Array],labelSize:String,activeName:[String,Number],onActiveNameChange:[Function,Array]}),tt=i({name:`Tabs`,props:et,slots:Object,setup(t,{slots:r}){let{mergedClsPrefixRef:i,inlineThemeDisabled:c}=E(t),d=F(`Tabs`,`-tabs`,ue,se,t,i),f=l(null),p=l(null),h=l(null),g=l(null),y=l(null),b=l(null),S=l(!0),C=l(!0),w=ie(t,[`labelSize`,`size`]),D=ie(t,[`activeName`,`value`]),O=l(D.value??t.defaultValue??(r.default?T(r.default())[0]?.props?.name:null)),k=re(D,O),A={id:0},j=n(()=>{if(t.justifyContent&&t.type!==`card`)return{display:`flex`,justifyContent:t.justifyContent}});o(k,()=>{A.id=0,I(),R()});function M(){let{value:e}=k;return e===null?null:f.value?.querySelector(`[data-name="${e}"]`)}function N(e){if(t.type===`card`)return;let{value:n}=p;if(!n)return;let r=n.style.opacity===`0`;if(e){let a=`${i.value}-tabs-bar--disabled`,{barWidth:o,placement:s}=t;if(e.dataset.disabled===`true`?n.classList.add(a):n.classList.remove(a),[`top`,`bottom`].includes(s)){if(te([`top`,`maxHeight`,`height`]),typeof o==`number`&&e.offsetWidth>=o){let t=Math.floor((e.offsetWidth-o)/2)+e.offsetLeft;n.style.left=`${t}px`,n.style.maxWidth=`${o}px`}else n.style.left=`${e.offsetLeft}px`,n.style.maxWidth=`${e.offsetWidth}px`;n.style.width=`8192px`,r&&(n.style.transition=`none`),n.offsetWidth,r&&(n.style.transition=``,n.style.opacity=`1`)}else{if(te([`left`,`maxWidth`,`width`]),typeof o==`number`&&e.offsetHeight>=o){let t=Math.floor((e.offsetHeight-o)/2)+e.offsetTop;n.style.top=`${t}px`,n.style.maxHeight=`${o}px`}else n.style.top=`${e.offsetTop}px`,n.style.maxHeight=`${e.offsetHeight}px`;n.style.height=`8192px`,r&&(n.style.transition=`none`),n.offsetHeight,r&&(n.style.transition=``,n.style.opacity=`1`)}}}function P(){if(t.type===`card`)return;let{value:e}=p;e&&(e.style.opacity=`0`)}function te(e){let{value:t}=p;if(t)for(let n of e)t.style[n]=``}function I(){if(t.type===`card`)return;let e=M();e?N(e):P()}function R(){let e=y.value?.$el;if(!e)return;let t=M();if(!t)return;let{scrollLeft:n,offsetWidth:r}=e,{offsetLeft:i,offsetWidth:a}=t;n>i?e.scrollTo({top:0,left:i,behavior:`smooth`}):i+a>n+r&&e.scrollTo({top:0,left:i+a-r,behavior:`smooth`})}let z=l(null),B=0,V=null,H={value:[]},U=l(`next`),W=!0;function G(){let{value:e}=p;if(!e)return;W||=!1;let t=`transition-disabled`;e.classList.add(t),I(),e.classList.remove(t)}let K=l(null);function q({transitionDisabled:e}){let t=f.value;if(!t)return;e&&t.classList.add(`transition-disabled`);let n=M();n&&K.value&&(K.value.style.width=`${n.offsetWidth}px`,K.value.style.height=`${n.offsetHeight}px`,K.value.style.transform=`translateX(${n.offsetLeft-a(getComputedStyle(t).paddingLeft)}px)`,e&&K.value.offsetWidth),e&&t.classList.remove(`transition-disabled`)}o([k],()=>{t.type===`segment`&&u(()=>{q({transitionDisabled:!1})})}),s(()=>{t.type===`segment`&&q({transitionDisabled:!0})});let J=0,ae=de(function(e){if(e.contentRect.width===0&&e.contentRect.height===0||J===e.contentRect.width)return;J=e.contentRect.width;let{type:n}=t;if((n===`line`||n===`bar`)&&(W||t.justifyContent?.startsWith(`space`))&&G(),n!==`segment`){let{placement:e}=t;X((e===`top`||e===`bottom`?y.value?.$el:b.value)||null)}},64);o([()=>t.justifyContent,()=>t.size],()=>{u(()=>{let{type:e}=t;(e===`line`||e===`bar`)&&G()})});let Y=l(!1),oe=de(function(e){let{target:n,contentRect:{width:r,height:i}}=e,a=n.parentElement.parentElement.offsetWidth,o=n.parentElement.parentElement.offsetHeight,{placement:s}=t;if(!Y.value)s===`top`||s===`bottom`?a<r&&(Y.value=!0):o<i&&(Y.value=!0);else{let{value:e}=g;if(!e)return;s===`top`||s===`bottom`?a-r>e.$el.offsetWidth&&(Y.value=!1):o-i>e.$el.offsetHeight&&(Y.value=!1)}X(y.value?.$el||null)},64);function X(e){if(!e)return;let{placement:n}=t;if(n===`top`||n===`bottom`){let{scrollLeft:t,scrollWidth:n,offsetWidth:r}=e;S.value=t<=0,C.value=t+r>=n}else{let{scrollTop:t,scrollHeight:n,offsetHeight:r}=e;S.value=t<=0,C.value=t+r>=n}}let Q=de(e=>{X(e.target)},64);m(Z,{triggerRef:x(t,`trigger`),tabStyleRef:x(t,`tabStyle`),tabClassRef:x(t,`tabClass`),addTabStyleRef:x(t,`addTabStyle`),addTabClassRef:x(t,`addTabClass`),paneClassRef:x(t,`paneClass`),paneStyleRef:x(t,`paneStyle`),mergedClsPrefixRef:i,typeRef:x(t,`type`),closableRef:x(t,`closable`),valueRef:k,tabChangeIdRef:A,onBeforeLeaveRef:x(t,`onBeforeLeave`),activateTab:function(e){let n=k.value,r=`next`;for(let t of H.value){if(t===n)break;if(t===e){r=`prev`;break}}U.value=r,function(e){let{onActiveNameChange:n,onUpdateValue:r,"onUpdate:value":i}=t;n&&L(n,e),r&&L(r,e),i&&L(i,e),O.value=e}(e)},handleClose:function(e){let{onClose:n}=t;n&&L(n,e)},handleAdd:function(){let{onAdd:e}=t;e&&e(),u(()=>{let e=M(),{value:t}=y;e&&t&&t.scrollTo({left:e.offsetLeft,top:0,behavior:`smooth`})})}}),ne(()=>{I(),R()}),v(()=>{let{value:e}=h;if(!e)return;let{value:t}=i,n=`${t}-tabs-nav-scroll-wrapper--shadow-start`,r=`${t}-tabs-nav-scroll-wrapper--shadow-end`;S.value?e.classList.remove(n):e.classList.add(n),C.value?e.classList.remove(r):e.classList.add(r)});let ce={syncBarPosition:()=>{I()}},le=()=>{q({transitionDisabled:!0})},$=n(()=>{let{value:n}=w,{type:r}=t,i=`${n}${{card:`Card`,bar:`Bar`,line:`Line`,segment:`Segment`}[r]}`,{self:{barColor:a,closeIconColor:o,closeIconColorHover:s,closeIconColorPressed:c,tabColor:l,tabBorderColor:u,paneTextColor:f,tabFontWeight:p,tabBorderRadius:m,tabFontWeightActive:h,colorSegment:g,fontWeightStrong:v,tabColorSegment:y,closeSize:b,closeIconSize:x,closeColorHover:S,closeColorPressed:C,closeBorderRadius:T,[e(`panePadding`,n)]:E,[e(`tabPadding`,i)]:D,[e(`tabPaddingVertical`,i)]:O,[e(`tabGap`,i)]:k,[e(`tabGap`,`${i}Vertical`)]:ee,[e(`tabTextColor`,r)]:A,[e(`tabTextColorActive`,r)]:j,[e(`tabTextColorHover`,r)]:M,[e(`tabTextColorDisabled`,r)]:N,[e(`tabFontSize`,n)]:P},common:{cubicBezierEaseInOut:F}}=d.value;return{"--n-bezier":F,"--n-color-segment":g,"--n-bar-color":a,"--n-tab-font-size":P,"--n-tab-text-color":A,"--n-tab-text-color-active":j,"--n-tab-text-color-disabled":N,"--n-tab-text-color-hover":M,"--n-pane-text-color":f,"--n-tab-border-color":u,"--n-tab-border-radius":m,"--n-close-size":b,"--n-close-icon-size":x,"--n-close-color-hover":S,"--n-close-color-pressed":C,"--n-close-border-radius":T,"--n-close-icon-color":o,"--n-close-icon-color-hover":s,"--n-close-icon-color-pressed":c,"--n-tab-color":l,"--n-tab-font-weight":p,"--n-tab-font-weight-active":h,"--n-tab-padding":D,"--n-tab-padding-vertical":O,"--n-tab-gap":k,"--n-tab-gap-vertical":ee,"--n-pane-padding-left":_(E,`left`),"--n-pane-padding-right":_(E,`right`),"--n-pane-padding-top":_(E,`top`),"--n-pane-padding-bottom":_(E,`bottom`),"--n-font-weight-strong":v,"--n-tab-color-segment":y}}),et=c?ee(`tabs`,n(()=>`${w.value[0]}${t.type[0]}`),$,t):void 0;return Object.assign({mergedClsPrefix:i,mergedValue:k,renderedNames:new Set,segmentCapsuleElRef:K,tabsPaneWrapperRef:z,tabsElRef:f,barElRef:p,addTabInstRef:g,xScrollInstRef:y,scrollWrapperElRef:h,addTabFixed:Y,tabWrapperStyle:j,handleNavResize:ae,mergedSize:w,handleScroll:Q,handleTabsResize:oe,cssVars:c?void 0:$,themeClass:et?.themeClass,animationDirection:U,renderNameListRef:H,yScrollElRef:b,handleSegmentResize:le,onAnimationBeforeLeave:function(e){let t=z.value;if(t){B=e.getBoundingClientRect().height;let n=`${B}px`,r=()=>{t.style.height=n,t.style.maxHeight=n};V?(r(),V(),V=null):V=r}},onAnimationEnter:function(e){let t=z.value;if(t){let n=e.getBoundingClientRect().height,r=()=>{document.body.offsetHeight,t.style.maxHeight=`${n}px`,t.style.height=`${Math.max(B,n)}px`};V?(V(),V=null,r()):V=r}},onAnimationAfterEnter:function(){let e=z.value;if(e){e.style.maxHeight=``,e.style.height=``;let{paneWrapperStyle:n}=t;if(typeof n==`string`)e.style.cssText=n;else if(n){let{maxHeight:t,height:r}=n;t!==void 0&&(e.style.maxHeight=t),r!==void 0&&(e.style.height=r)}}},onRender:et?.onRender},ce)},render(){let{mergedClsPrefix:e,type:n,placement:r,addTabFixed:i,addable:a,mergedSize:o,renderNameListRef:s,onRender:c,paneWrapperClass:l,paneWrapperStyle:u,$slots:{default:f,prefix:p,suffix:m}}=this;c?.();let h=f?T(f()).filter(e=>e.type.__TAB_PANE__===!0):[],g=f?T(f()).filter(e=>e.type.__TAB__===!0):[],_=!g.length,v=n===`card`,y=n===`segment`,b=!v&&!y&&this.justifyContent;s.value=[];let x=()=>{let n=d(`div`,{style:this.tabWrapperStyle,class:`${e}-tabs-wrapper`},b?null:d(`div`,{class:`${e}-tabs-scroll-padding`,style:r===`top`||r===`bottom`?{width:`${this.tabsPadding}px`}:{height:`${this.tabsPadding}px`}}),_?h.map((e,t)=>(s.value.push(e.props.name),at(d($,Object.assign({},e.props,{internalCreatedByPane:!0,internalLeftPadded:t!==0&&(!b||b===`center`||b===`start`||b===`end`)}),e.children?{default:e.children.tab}:void 0)))):g.map((e,t)=>(s.value.push(e.props.name),at(t!==0&&!b?it(e):e))),!i&&a&&v?rt(a,(_?h.length:g.length)!==0):null,b?null:d(`div`,{class:`${e}-tabs-scroll-padding`,style:{width:`${this.tabsPadding}px`}}));return d(`div`,{ref:`tabsElRef`,class:`${e}-tabs-nav-scroll-content`},v&&a?d(t,{onResize:this.handleTabsResize},{default:()=>n}):n,v?d(`div`,{class:`${e}-tabs-pad`}):null,v?null:d(`div`,{ref:`barElRef`,class:`${e}-tabs-bar`}))},S=y?`top`:r;return d(`div`,{class:[`${e}-tabs`,this.themeClass,`${e}-tabs--${n}-type`,`${e}-tabs--${o}-size`,b&&`${e}-tabs--flex`,`${e}-tabs--${S}`],style:this.cssVars},d(`div`,{class:[`${e}-tabs-nav--${n}-type`,`${e}-tabs-nav--${S}`,`${e}-tabs-nav`]},O(p,t=>t&&d(`div`,{class:`${e}-tabs-nav__prefix`},t)),y?d(t,{onResize:this.handleSegmentResize},{default:()=>d(`div`,{class:`${e}-tabs-rail`,ref:`tabsElRef`},d(`div`,{class:`${e}-tabs-capsule`,ref:`segmentCapsuleElRef`},d(`div`,{class:`${e}-tabs-wrapper`},d(`div`,{class:`${e}-tabs-tab`}))),_?h.map((e,t)=>(s.value.push(e.props.name),d($,Object.assign({},e.props,{internalCreatedByPane:!0,internalLeftPadded:t!==0}),e.children?{default:e.children.tab}:void 0))):g.map((e,t)=>(s.value.push(e.props.name),t===0?e:it(e))))}):d(t,{onResize:this.handleNavResize},{default:()=>d(`div`,{class:`${e}-tabs-nav-scroll-wrapper`,ref:`scrollWrapperElRef`},[`top`,`bottom`].includes(S)?d(G,{ref:`xScrollInstRef`,onScroll:this.handleScroll},{default:x}):d(`div`,{class:`${e}-tabs-nav-y-scroll`,onScroll:this.handleScroll,ref:`yScrollElRef`},x()))}),i&&a&&v?rt(a,!0):null,O(m,t=>t&&d(`div`,{class:`${e}-tabs-nav__suffix`},t))),_&&(this.animated&&(S===`top`||S===`bottom`)?d(`div`,{ref:`tabsPaneWrapperRef`,style:u,class:[`${e}-tabs-pane-wrapper`,l]},nt(h,this.mergedValue,this.renderedNames,this.onAnimationBeforeLeave,this.onAnimationEnter,this.onAnimationAfterEnter,this.animationDirection)):nt(h,this.mergedValue,this.renderedNames)))}});function nt(e,t,n,r,i,a,o){let s=[];return e.forEach(e=>{let{name:r,displayDirective:i,"display-directive":a}=e.props,o=e=>i===e||a===e,c=t===r;if(e.key!==void 0&&(e.key=r),c||o(`show`)||o(`show:lazy`)&&n.has(r)){n.has(r)||n.add(r);let t=!o(`if`);s.push(t?y(e,[[k,c]]):e)}}),o?d(P,{name:`${o}-transition`,onBeforeLeave:r,onEnter:i,onAfterEnter:a},{default:()=>s}):s}function rt(e,t){return d($,{ref:`addTabInstRef`,key:`__addable`,name:`__addable`,internalCreatedByPane:!0,internalAddable:!0,internalLeftPadded:t,disabled:typeof e==`object`&&e.disabled})}function it(e){let t=h(e);return t.props?t.props.internalLeftPadded=!0:t.props={internalLeftPadded:!0},t}function at(e){return Array.isArray(e.dynamicProps)?e.dynamicProps.includes(`internalLeftPadded`)||e.dynamicProps.push(`internalLeftPadded`):e.dynamicProps=[`internalLeftPadded`],e}var ot={"basic-layout":`_basic-layout_2gn58_1`,"layout-left":`_layout-left_2gn58_11`,"layout-right":`_layout-right_2gn58_20`},st=i({name:`BiLayout`,setup(e,{slots:t}){return()=>g(`div`,{class:ot[`basic-layout`]},[g(`div`,{class:ot[`layout-left`]},[t.left?.()]),g(`div`,{class:ot[`layout-right`]},[t.right?.()])])}});export{tt as n,ce as r,st as t};