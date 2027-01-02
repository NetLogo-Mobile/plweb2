import{$n as e,Ar as t,Bn as n,Br as r,Cn as i,Cr as a,Dr as o,Er as s,Hr as c,Ir as l,Jn as u,Mn as d,Pr as f,Tn as p,Vr as m,Wr as h,Yn as g,_r as _,ar as v,bn as y,br as b,dn as x,er as S,fr as C,ft as ee,ir as w,kn as T,kr as E,mr as D,nr as O,ot as k,qr as A,rr as j,rt as M,tn as N,un as te,ut as P,vn as F,wn as I,wr as L,xr as R,yn as z}from"./index-D4f4Tdrw.js";import{n as B,r as ne,t as V}from"./cssr-Be6liSN7.js";import{t as re}from"./use-merged-state-_UNKPZ-9.js";import{t as ie}from"./use-compitable-Bg8Zmw0H.js";import{n as H,t as U}from"./now-DHNyiELs.js";var W=V(`.v-x-scroll`,{overflow:`auto`,scrollbarWidth:`none`},[V(`&::-webkit-scrollbar`,{width:0,height:0})]),G=L({name:`XScroll`,props:{disabled:Boolean,onScroll:Function},setup(){let e=h(null),t=d();return W.mount({id:`vueuc/x-scroll`,head:!0,anchorMetaName:B,ssr:t}),Object.assign({selfRef:e,handleWheel:function(e){e.currentTarget.offsetWidth<e.currentTarget.scrollWidth&&e.deltaY!==0&&(e.currentTarget.scrollLeft+=e.deltaY+e.deltaX,e.preventDefault())}},{scrollTo(...t){var n;(n=e.value)==null||n.scrollTo(...t)}})},render(){return s(`div`,{ref:`selfRef`,onScroll:this.onScroll,onWheel:this.disabled?void 0:this.handleWheel,class:`v-x-scroll`},this.$slots)}}),K=`Expected a function`,q=Math.max,J=Math.min;function ae(e,t,n){var r,i,a,o,s,c,l=0,u=!1,d=!1,f=!0;if(typeof e!=`function`)throw TypeError(K);t=H(t)||0,N(n)&&(u=!!n.leading,d=`maxWait`in n,a=d?q(H(n.maxWait)||0,t):a,f=`trailing`in n?!!n.trailing:f);function p(t){var n=r,a=i;return r=i=void 0,l=t,o=e.apply(a,n)}function m(e){var n=e-c,r=e-l;return c===void 0||n>=t||n<0||d&&r>=a}function h(){var e=U();if(m(e))return g(e);s=setTimeout(h,function(e){var n=e-c,r=e-l,i=t-n;return d?J(i,a-r):i}(e))}function g(e){return s=void 0,f&&r?p(e):(r=i=void 0,o)}function _(){var e=U(),n=m(e);if(r=arguments,i=this,c=e,n){if(s===void 0)return function(e){return l=e,s=setTimeout(h,t),u?p(e):o}(c);if(d)return clearTimeout(s),s=setTimeout(h,t),p(c)}return s===void 0&&(s=setTimeout(h,t)),o}return _.cancel=function(){s!==void 0&&clearTimeout(s),l=0,r=c=i=s=void 0},_.flush=function(){return s===void 0?o:g(U())},_}var Y=`Expected a function`,oe=L({name:`Add`,render(){return s(`svg`,{width:`512`,height:`512`,viewBox:`0 0 512 512`,fill:`none`,xmlns:`http://www.w3.org/2000/svg`},s(`path`,{d:`M256 112V400M400 256H112`,stroke:`currentColor`,"stroke-width":`32`,"stroke-linecap":`round`,"stroke-linejoin":`round`}))}}),X={tabFontSizeSmall:`14px`,tabFontSizeMedium:`14px`,tabFontSizeLarge:`16px`,tabGapSmallLine:`36px`,tabGapMediumLine:`36px`,tabGapLargeLine:`36px`,tabGapSmallLineVertical:`8px`,tabGapMediumLineVertical:`8px`,tabGapLargeLineVertical:`8px`,tabPaddingSmallLine:`6px 0`,tabPaddingMediumLine:`10px 0`,tabPaddingLargeLine:`14px 0`,tabPaddingVerticalSmallLine:`6px 12px`,tabPaddingVerticalMediumLine:`8px 16px`,tabPaddingVerticalLargeLine:`10px 20px`,tabGapSmallBar:`36px`,tabGapMediumBar:`36px`,tabGapLargeBar:`36px`,tabGapSmallBarVertical:`8px`,tabGapMediumBarVertical:`8px`,tabGapLargeBarVertical:`8px`,tabPaddingSmallBar:`4px 0`,tabPaddingMediumBar:`6px 0`,tabPaddingLargeBar:`10px 0`,tabPaddingVerticalSmallBar:`6px 12px`,tabPaddingVerticalMediumBar:`8px 16px`,tabPaddingVerticalLargeBar:`10px 20px`,tabGapSmallCard:`4px`,tabGapMediumCard:`4px`,tabGapLargeCard:`4px`,tabGapSmallCardVertical:`4px`,tabGapMediumCardVertical:`4px`,tabGapLargeCardVertical:`4px`,tabPaddingSmallCard:`8px 16px`,tabPaddingMediumCard:`10px 20px`,tabPaddingLargeCard:`12px 24px`,tabPaddingSmallSegment:`4px 0`,tabPaddingMediumSegment:`6px 0`,tabPaddingLargeSegment:`8px 0`,tabPaddingVerticalLargeSegment:`0 8px`,tabPaddingVerticalSmallCard:`8px 12px`,tabPaddingVerticalMediumCard:`10px 16px`,tabPaddingVerticalLargeCard:`12px 20px`,tabPaddingVerticalSmallSegment:`0 4px`,tabPaddingVerticalMediumSegment:`0 6px`,tabGapSmallSegment:`0`,tabGapMediumSegment:`0`,tabGapLargeSegment:`0`,tabGapSmallSegmentVertical:`0`,tabGapMediumSegmentVertical:`0`,tabGapLargeSegmentVertical:`0`,panePaddingSmall:`8px 0 0 0`,panePaddingMedium:`12px 0 0 0`,panePaddingLarge:`16px 0 0 0`,closeSize:`18px`,closeIconSize:`14px`},se={name:`Tabs`,common:M,self:function(e){let{textColor2:t,primaryColor:n,textColorDisabled:r,closeIconColor:i,closeIconColorHover:a,closeIconColorPressed:o,closeColorHover:s,closeColorPressed:c,tabColor:l,baseColor:u,dividerColor:d,fontWeight:f,textColor1:p,borderRadius:m,fontSize:h,fontWeightStrong:g}=e;return Object.assign(Object.assign({},X),{colorSegment:l,tabFontSizeCard:h,tabTextColorLine:p,tabTextColorActiveLine:n,tabTextColorHoverLine:n,tabTextColorDisabledLine:r,tabTextColorSegment:p,tabTextColorActiveSegment:t,tabTextColorHoverSegment:t,tabTextColorDisabledSegment:r,tabTextColorBar:p,tabTextColorActiveBar:n,tabTextColorHoverBar:n,tabTextColorDisabledBar:r,tabTextColorCard:p,tabTextColorHoverCard:p,tabTextColorActiveCard:n,tabTextColorDisabledCard:r,barColor:n,closeIconColor:i,closeIconColorHover:a,closeIconColorPressed:o,closeColorHover:s,closeColorPressed:c,closeBorderRadius:m,tabColor:l,tabColorSegment:u,tabBorderColor:d,tabFontWeightActive:f,tabFontWeight:f,tabBorderRadius:m,paneTextColor:t,fontWeightStrong:g})}},Z=n(`n-tabs`),ce={tab:[String,Number,Object,Function],name:{type:[String,Number],required:!0},disabled:Boolean,displayDirective:{type:String,default:`if`},closable:{type:Boolean,default:void 0},tabProps:Object,label:[String,Number,Object,Function]},le=L({__TAB_PANE__:!0,name:`TabPane`,alias:[`TabPanel`],props:ce,slots:Object,setup(e){let t=o(Z,null);return t||p(`tab-pane`,"`n-tab-pane` must be placed inside `n-tabs`."),{style:t.paneStyleRef,class:t.paneClassRef,mergedClsPrefix:t.mergedClsPrefixRef}},render(){return s(`div`,{class:[`${this.mergedClsPrefix}-tab-pane`,this.class],style:this.style},this.$slots)}}),ue=Object.assign({internalLeftPadded:Boolean,internalAddable:Boolean,internalCreatedByPane:Boolean},y(ce,[`displayDirective`])),Q=L({__TAB__:!0,inheritAttrs:!1,name:`Tab`,props:ue,setup(e){let{mergedClsPrefixRef:t,valueRef:n,typeRef:r,closableRef:i,tabStyleRef:a,addTabStyleRef:s,tabClassRef:c,addTabClassRef:l,tabChangeIdRef:u,onBeforeLeaveRef:d,triggerRef:f,handleAdd:p,activateTab:m,handleClose:h}=o(Z);return{trigger:f,mergedClosable:R(()=>{if(e.internalAddable)return!1;let{closable:t}=e;return t===void 0?i.value:t}),style:a,addStyle:s,tabClass:c,addTabClass:l,clsPrefix:t,value:n,type:r,handleClose(t){t.stopPropagation(),e.disabled||h(e.name)},activateTab(){if(e.disabled)return;if(e.internalAddable){p();return}let{name:t}=e,r=++u.id;if(t!==n.value){let{value:i}=d;i?Promise.resolve(i(e.name,n.value)).then(e=>{e&&u.id===r&&m(t)}):m(t)}}}},render(){let{internalAddable:e,clsPrefix:t,name:n,disabled:r,label:i,tab:a,value:o,mergedClosable:c,trigger:l,$slots:{default:u}}=this,d=i??a;return s(`div`,{class:`${t}-tabs-tab-wrapper`},this.internalLeftPadded?s(`div`,{class:`${t}-tabs-tab-pad`}):null,s(`div`,Object.assign({key:n,"data-name":n,"data-disabled":r?!0:void 0},E({class:[`${t}-tabs-tab`,o===n&&`${t}-tabs-tab--active`,r&&`${t}-tabs-tab--disabled`,c&&`${t}-tabs-tab--closable`,e&&`${t}-tabs-tab--addable`,e?this.addTabClass:this.tabClass],onClick:l===`click`?this.activateTab:void 0,onMouseenter:l===`hover`?this.activateTab:void 0,style:e?this.addStyle:this.style},this.internalCreatedByPane?this.tabProps||{}:this.$attrs)),s(`span`,{class:`${t}-tabs-tab__label`},e?s(_,null,s(`div`,{class:`${t}-tabs-tab__height-placeholder`},`\xA0`),s(P,{clsPrefix:t},{default:()=>s(oe,null)})):u?u():typeof d==`object`?d:z(d??n)),c&&this.type===`card`?s(k,{clsPrefix:t,class:`${t}-tabs-tab__close`,onClick:this.handleClose,disabled:r}):null))}}),de=S(`tabs`,`
 box-sizing: border-box;
 width: 100%;
 display: flex;
 flex-direction: column;
 transition:
 background-color .3s var(--n-bezier),
 border-color .3s var(--n-bezier);
`,[j(`segment-type`,[S(`tabs-rail`,[e(`&.transition-disabled`,[S(`tabs-capsule`,`
 transition: none;
 `)])])]),j(`top`,[S(`tab-pane`,`
 padding: var(--n-pane-padding-top) var(--n-pane-padding-right) var(--n-pane-padding-bottom) var(--n-pane-padding-left);
 `)]),j(`left`,[S(`tab-pane`,`
 padding: var(--n-pane-padding-right) var(--n-pane-padding-bottom) var(--n-pane-padding-left) var(--n-pane-padding-top);
 `)]),j(`left, right`,`
 flex-direction: row;
 `,[S(`tabs-bar`,`
 width: 2px;
 right: 0;
 transition:
 top .2s var(--n-bezier),
 max-height .2s var(--n-bezier),
 background-color .3s var(--n-bezier);
 `),S(`tabs-tab`,`
 padding: var(--n-tab-padding-vertical); 
 `)]),j(`right`,`
 flex-direction: row-reverse;
 `,[S(`tab-pane`,`
 padding: var(--n-pane-padding-left) var(--n-pane-padding-top) var(--n-pane-padding-right) var(--n-pane-padding-bottom);
 `),S(`tabs-bar`,`
 left: 0;
 `)]),j(`bottom`,`
 flex-direction: column-reverse;
 justify-content: flex-end;
 `,[S(`tab-pane`,`
 padding: var(--n-pane-padding-bottom) var(--n-pane-padding-right) var(--n-pane-padding-top) var(--n-pane-padding-left);
 `),S(`tabs-bar`,`
 top: 0;
 `)]),S(`tabs-rail`,`
 position: relative;
 padding: 3px;
 border-radius: var(--n-tab-border-radius);
 width: 100%;
 background-color: var(--n-color-segment);
 transition: background-color .3s var(--n-bezier);
 display: flex;
 align-items: center;
 `,[S(`tabs-capsule`,`
 border-radius: var(--n-tab-border-radius);
 position: absolute;
 pointer-events: none;
 background-color: var(--n-tab-color-segment);
 box-shadow: 0 1px 3px 0 rgba(0, 0, 0, .08);
 transition: transform 0.3s var(--n-bezier);
 `),S(`tabs-tab-wrapper`,`
 flex-basis: 0;
 flex-grow: 1;
 display: flex;
 align-items: center;
 justify-content: center;
 `,[S(`tabs-tab`,`
 overflow: hidden;
 border-radius: var(--n-tab-border-radius);
 width: 100%;
 display: flex;
 align-items: center;
 justify-content: center;
 `,[j(`active`,`
 font-weight: var(--n-font-weight-strong);
 color: var(--n-tab-text-color-active);
 `),e(`&:hover`,`
 color: var(--n-tab-text-color-hover);
 `)])])]),j(`flex`,[S(`tabs-nav`,`
 width: 100%;
 position: relative;
 `,[S(`tabs-wrapper`,`
 width: 100%;
 `,[S(`tabs-tab`,`
 margin-right: 0;
 `)])])]),S(`tabs-nav`,`
 box-sizing: border-box;
 line-height: 1.5;
 display: flex;
 transition: border-color .3s var(--n-bezier);
 `,[O(`prefix, suffix`,`
 display: flex;
 align-items: center;
 `),O(`prefix`,`padding-right: 16px;`),O(`suffix`,`padding-left: 16px;`)]),j(`top, bottom`,[e(`>`,[S(`tabs-nav`,[S(`tabs-nav-scroll-wrapper`,[e(`&::before`,`
 top: 0;
 bottom: 0;
 left: 0;
 width: 20px;
 `),e(`&::after`,`
 top: 0;
 bottom: 0;
 right: 0;
 width: 20px;
 `),j(`shadow-start`,[e(`&::before`,`
 box-shadow: inset 10px 0 8px -8px rgba(0, 0, 0, .12);
 `)]),j(`shadow-end`,[e(`&::after`,`
 box-shadow: inset -10px 0 8px -8px rgba(0, 0, 0, .12);
 `)])])])])]),j(`left, right`,[S(`tabs-nav-scroll-content`,`
 flex-direction: column;
 `),e(`>`,[S(`tabs-nav`,[S(`tabs-nav-scroll-wrapper`,[e(`&::before`,`
 top: 0;
 left: 0;
 right: 0;
 height: 20px;
 `),e(`&::after`,`
 bottom: 0;
 left: 0;
 right: 0;
 height: 20px;
 `),j(`shadow-start`,[e(`&::before`,`
 box-shadow: inset 0 10px 8px -8px rgba(0, 0, 0, .12);
 `)]),j(`shadow-end`,[e(`&::after`,`
 box-shadow: inset 0 -10px 8px -8px rgba(0, 0, 0, .12);
 `)])])])])]),S(`tabs-nav-scroll-wrapper`,`
 flex: 1;
 position: relative;
 overflow: hidden;
 `,[S(`tabs-nav-y-scroll`,`
 height: 100%;
 width: 100%;
 overflow-y: auto; 
 scrollbar-width: none;
 `,[e(`&::-webkit-scrollbar, &::-webkit-scrollbar-track-piece, &::-webkit-scrollbar-thumb`,`
 width: 0;
 height: 0;
 display: none;
 `)]),e(`&::before, &::after`,`
 transition: box-shadow .3s var(--n-bezier);
 pointer-events: none;
 content: "";
 position: absolute;
 z-index: 1;
 `)]),S(`tabs-nav-scroll-content`,`
 display: flex;
 position: relative;
 min-width: 100%;
 min-height: 100%;
 width: fit-content;
 box-sizing: border-box;
 `),S(`tabs-wrapper`,`
 display: inline-flex;
 flex-wrap: nowrap;
 position: relative;
 `),S(`tabs-tab-wrapper`,`
 display: flex;
 flex-wrap: nowrap;
 flex-shrink: 0;
 flex-grow: 0;
 `),S(`tabs-tab`,`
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
 `,[j(`disabled`,{cursor:`not-allowed`}),O(`close`,`
 margin-left: 6px;
 transition:
 background-color .3s var(--n-bezier),
 color .3s var(--n-bezier);
 `),O(`label`,`
 display: flex;
 align-items: center;
 z-index: 1;
 `)]),S(`tabs-bar`,`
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
 `,[e(`&.transition-disabled`,`
 transition: none;
 `),j(`disabled`,`
 background-color: var(--n-tab-text-color-disabled)
 `)]),S(`tabs-pane-wrapper`,`
 position: relative;
 overflow: hidden;
 transition: max-height .2s var(--n-bezier);
 `),S(`tab-pane`,`
 color: var(--n-pane-text-color);
 width: 100%;
 transition:
 color .3s var(--n-bezier),
 background-color .3s var(--n-bezier),
 opacity .2s var(--n-bezier);
 left: 0;
 right: 0;
 top: 0;
 `,[e(`&.next-transition-leave-active, &.prev-transition-leave-active, &.next-transition-enter-active, &.prev-transition-enter-active`,`
 transition:
 color .3s var(--n-bezier),
 background-color .3s var(--n-bezier),
 transform .2s var(--n-bezier),
 opacity .2s var(--n-bezier);
 `),e(`&.next-transition-leave-active, &.prev-transition-leave-active`,`
 position: absolute;
 `),e(`&.next-transition-enter-from, &.prev-transition-leave-to`,`
 transform: translateX(32px);
 opacity: 0;
 `),e(`&.next-transition-leave-to, &.prev-transition-enter-from`,`
 transform: translateX(-32px);
 opacity: 0;
 `),e(`&.next-transition-leave-from, &.next-transition-enter-to, &.prev-transition-leave-from, &.prev-transition-enter-to`,`
 transform: translateX(0);
 opacity: 1;
 `)]),S(`tabs-tab-pad`,`
 box-sizing: border-box;
 width: var(--n-tab-gap);
 flex-grow: 0;
 flex-shrink: 0;
 `),j(`line-type, bar-type`,[S(`tabs-tab`,`
 font-weight: var(--n-tab-font-weight);
 box-sizing: border-box;
 vertical-align: bottom;
 `,[e(`&:hover`,{color:`var(--n-tab-text-color-hover)`}),j(`active`,`
 color: var(--n-tab-text-color-active);
 font-weight: var(--n-tab-font-weight-active);
 `),j(`disabled`,{color:`var(--n-tab-text-color-disabled)`})])]),S(`tabs-nav`,[j(`line-type`,[j(`top`,[O(`prefix, suffix`,`
 border-bottom: 1px solid var(--n-tab-border-color);
 `),S(`tabs-nav-scroll-content`,`
 border-bottom: 1px solid var(--n-tab-border-color);
 `),S(`tabs-bar`,`
 bottom: -1px;
 `)]),j(`left`,[O(`prefix, suffix`,`
 border-right: 1px solid var(--n-tab-border-color);
 `),S(`tabs-nav-scroll-content`,`
 border-right: 1px solid var(--n-tab-border-color);
 `),S(`tabs-bar`,`
 right: -1px;
 `)]),j(`right`,[O(`prefix, suffix`,`
 border-left: 1px solid var(--n-tab-border-color);
 `),S(`tabs-nav-scroll-content`,`
 border-left: 1px solid var(--n-tab-border-color);
 `),S(`tabs-bar`,`
 left: -1px;
 `)]),j(`bottom`,[O(`prefix, suffix`,`
 border-top: 1px solid var(--n-tab-border-color);
 `),S(`tabs-nav-scroll-content`,`
 border-top: 1px solid var(--n-tab-border-color);
 `),S(`tabs-bar`,`
 top: -1px;
 `)]),O(`prefix, suffix`,`
 transition: border-color .3s var(--n-bezier);
 `),S(`tabs-nav-scroll-content`,`
 transition: border-color .3s var(--n-bezier);
 `),S(`tabs-bar`,`
 border-radius: 0;
 `)]),j(`card-type`,[O(`prefix, suffix`,`
 transition: border-color .3s var(--n-bezier);
 `),S(`tabs-pad`,`
 flex-grow: 1;
 transition: border-color .3s var(--n-bezier);
 `),S(`tabs-tab-pad`,`
 transition: border-color .3s var(--n-bezier);
 `),S(`tabs-tab`,`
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
 `,[j(`addable`,`
 padding-left: 8px;
 padding-right: 8px;
 font-size: 16px;
 justify-content: center;
 `,[O(`height-placeholder`,`
 width: 0;
 font-size: var(--n-tab-font-size);
 `),w(`disabled`,[e(`&:hover`,`
 color: var(--n-tab-text-color-hover);
 `)])]),j(`closable`,`padding-right: 8px;`),j(`active`,`
 background-color: #0000;
 font-weight: var(--n-tab-font-weight-active);
 color: var(--n-tab-text-color-active);
 `),j(`disabled`,`color: var(--n-tab-text-color-disabled);`)])]),j(`left, right`,`
 flex-direction: column; 
 `,[O(`prefix, suffix`,`
 padding: var(--n-tab-padding-vertical);
 `),S(`tabs-wrapper`,`
 flex-direction: column;
 `),S(`tabs-tab-wrapper`,`
 flex-direction: column;
 `,[S(`tabs-tab-pad`,`
 height: var(--n-tab-gap-vertical);
 width: 100%;
 `)])]),j(`top`,[j(`card-type`,[S(`tabs-scroll-padding`,`border-bottom: 1px solid var(--n-tab-border-color);`),O(`prefix, suffix`,`
 border-bottom: 1px solid var(--n-tab-border-color);
 `),S(`tabs-tab`,`
 border-top-left-radius: var(--n-tab-border-radius);
 border-top-right-radius: var(--n-tab-border-radius);
 `,[j(`active`,`
 border-bottom: 1px solid #0000;
 `)]),S(`tabs-tab-pad`,`
 border-bottom: 1px solid var(--n-tab-border-color);
 `),S(`tabs-pad`,`
 border-bottom: 1px solid var(--n-tab-border-color);
 `)])]),j(`left`,[j(`card-type`,[S(`tabs-scroll-padding`,`border-right: 1px solid var(--n-tab-border-color);`),O(`prefix, suffix`,`
 border-right: 1px solid var(--n-tab-border-color);
 `),S(`tabs-tab`,`
 border-top-left-radius: var(--n-tab-border-radius);
 border-bottom-left-radius: var(--n-tab-border-radius);
 `,[j(`active`,`
 border-right: 1px solid #0000;
 `)]),S(`tabs-tab-pad`,`
 border-right: 1px solid var(--n-tab-border-color);
 `),S(`tabs-pad`,`
 border-right: 1px solid var(--n-tab-border-color);
 `)])]),j(`right`,[j(`card-type`,[S(`tabs-scroll-padding`,`border-left: 1px solid var(--n-tab-border-color);`),O(`prefix, suffix`,`
 border-left: 1px solid var(--n-tab-border-color);
 `),S(`tabs-tab`,`
 border-top-right-radius: var(--n-tab-border-radius);
 border-bottom-right-radius: var(--n-tab-border-radius);
 `,[j(`active`,`
 border-left: 1px solid #0000;
 `)]),S(`tabs-tab-pad`,`
 border-left: 1px solid var(--n-tab-border-color);
 `),S(`tabs-pad`,`
 border-left: 1px solid var(--n-tab-border-color);
 `)])]),j(`bottom`,[j(`card-type`,[S(`tabs-scroll-padding`,`border-top: 1px solid var(--n-tab-border-color);`),O(`prefix, suffix`,`
 border-top: 1px solid var(--n-tab-border-color);
 `),S(`tabs-tab`,`
 border-bottom-left-radius: var(--n-tab-border-radius);
 border-bottom-right-radius: var(--n-tab-border-radius);
 `,[j(`active`,`
 border-top: 1px solid #0000;
 `)]),S(`tabs-tab-pad`,`
 border-top: 1px solid var(--n-tab-border-color);
 `),S(`tabs-pad`,`
 border-top: 1px solid var(--n-tab-border-color);
 `)])])])]),$=function(e,t,n){var r=!0,i=!0;if(typeof e!=`function`)throw TypeError(Y);return N(n)&&(r=`leading`in n?!!n.leading:r,i=`trailing`in n?!!n.trailing:i),ae(e,t,{leading:r,maxWait:t,trailing:i})},et=Object.assign(Object.assign({},ee.props),{value:[String,Number],defaultValue:[String,Number],trigger:{type:String,default:`click`},type:{type:String,default:`bar`},closable:Boolean,justifyContent:String,size:{type:String,default:`medium`},placement:{type:String,default:`top`},tabStyle:[String,Object],tabClass:String,addTabStyle:[String,Object],addTabClass:String,barWidth:Number,paneClass:String,paneStyle:[String,Object],paneWrapperClass:String,paneWrapperStyle:[String,Object],addable:[Boolean,Object],tabsPadding:{type:Number,default:0},animated:Boolean,onBeforeLeave:Function,onAdd:Function,"onUpdate:value":[Function,Array],onUpdateValue:[Function,Array],onClose:[Function,Array],labelSize:String,activeName:[String,Number],onActiveNameChange:[Function,Array]}),tt=L({name:`Tabs`,props:et,slots:Object,setup(e,{slots:n}){let{mergedClsPrefixRef:a,inlineThemeDisabled:o}=x(e),s=ee(`Tabs`,`-tabs`,de,se,e,a),c=h(null),d=h(null),p=h(null),_=h(null),y=h(null),b=h(null),S=h(!0),C=h(!0),w=ie(e,[`labelSize`,`size`]),T=ie(e,[`activeName`,`value`]),E=h(T.value??e.defaultValue??(n.default?i(n.default())[0]?.props?.name:null)),D=re(T,E),O={id:0},k=R(()=>{if(e.justifyContent&&e.type!==`card`)return{display:`flex`,justifyContent:e.justifyContent}});r(D,()=>{O.id=0,F(),L()});function j(){let{value:e}=D;return e===null?null:c.value?.querySelector(`[data-name="${e}"]`)}function M(t){if(e.type===`card`)return;let{value:n}=d;if(!n)return;let r=n.style.opacity===`0`;if(t){let i=`${a.value}-tabs-bar--disabled`,{barWidth:o,placement:s}=e;if(t.dataset.disabled===`true`?n.classList.add(i):n.classList.remove(i),[`top`,`bottom`].includes(s)){if(P([`top`,`maxHeight`,`height`]),typeof o==`number`&&t.offsetWidth>=o){let e=Math.floor((t.offsetWidth-o)/2)+t.offsetLeft;n.style.left=`${e}px`,n.style.maxWidth=`${o}px`}else n.style.left=`${t.offsetLeft}px`,n.style.maxWidth=`${t.offsetWidth}px`;n.style.width=`8192px`,r&&(n.style.transition=`none`),n.offsetWidth,r&&(n.style.transition=``,n.style.opacity=`1`)}else{if(P([`left`,`maxWidth`,`width`]),typeof o==`number`&&t.offsetHeight>=o){let e=Math.floor((t.offsetHeight-o)/2)+t.offsetTop;n.style.top=`${e}px`,n.style.maxHeight=`${o}px`}else n.style.top=`${t.offsetTop}px`,n.style.maxHeight=`${t.offsetHeight}px`;n.style.height=`8192px`,r&&(n.style.transition=`none`),n.offsetHeight,r&&(n.style.transition=``,n.style.opacity=`1`)}}}function N(){if(e.type===`card`)return;let{value:t}=d;t&&(t.style.opacity=`0`)}function P(e){let{value:t}=d;if(t)for(let n of e)t.style[n]=``}function F(){if(e.type===`card`)return;let t=j();t?M(t):N()}function L(){let e=y.value?.$el;if(!e)return;let t=j();if(!t)return;let{scrollLeft:n,offsetWidth:r}=e,{offsetLeft:i,offsetWidth:a}=t;n>i?e.scrollTo({top:0,left:i,behavior:`smooth`}):i+a>n+r&&e.scrollTo({top:0,left:i+a-r,behavior:`smooth`})}let z=h(null),B=0,V=null,H={value:[]},U=h(`next`),W=!0;function G(){let{value:e}=d;if(!e)return;W||=!1;let t=`transition-disabled`;e.classList.add(t),F(),e.classList.remove(t)}let K=h(null);function q({transitionDisabled:e}){let t=c.value;if(!t)return;e&&t.classList.add(`transition-disabled`);let n=j();n&&K.value&&(K.value.style.width=`${n.offsetWidth}px`,K.value.style.height=`${n.offsetHeight}px`,K.value.style.transform=`translateX(${n.offsetLeft-u(getComputedStyle(t).paddingLeft)}px)`,e&&K.value.offsetWidth),e&&t.classList.remove(`transition-disabled`)}r([D],()=>{e.type===`segment`&&t(()=>{q({transitionDisabled:!1})})}),f(()=>{e.type===`segment`&&q({transitionDisabled:!0})});let J=0,ae=$(function(t){if(t.contentRect.width===0&&t.contentRect.height===0||J===t.contentRect.width)return;J=t.contentRect.width;let{type:n}=e;if((n===`line`||n===`bar`)&&(W||e.justifyContent?.startsWith(`space`))&&G(),n!==`segment`){let{placement:t}=e;X((t===`top`||t===`bottom`?y.value?.$el:b.value)||null)}},64);r([()=>e.justifyContent,()=>e.size],()=>{t(()=>{let{type:t}=e;(t===`line`||t===`bar`)&&G()})});let Y=h(!1),oe=$(function(t){let{target:n,contentRect:{width:r,height:i}}=t,a=n.parentElement.parentElement.offsetWidth,o=n.parentElement.parentElement.offsetHeight,{placement:s}=e;if(!Y.value)s===`top`||s===`bottom`?a<r&&(Y.value=!0):o<i&&(Y.value=!0);else{let{value:e}=_;if(!e)return;s===`top`||s===`bottom`?a-r>e.$el.offsetWidth&&(Y.value=!1):o-i>e.$el.offsetHeight&&(Y.value=!1)}X(y.value?.$el||null)},64);function X(t){if(!t)return;let{placement:n}=e;if(n===`top`||n===`bottom`){let{scrollLeft:e,scrollWidth:n,offsetWidth:r}=t;S.value=e<=0,C.value=e+r>=n}else{let{scrollTop:e,scrollHeight:n,offsetHeight:r}=t;S.value=e<=0,C.value=e+r>=n}}let ce=$(e=>{X(e.target)},64);l(Z,{triggerRef:A(e,`trigger`),tabStyleRef:A(e,`tabStyle`),tabClassRef:A(e,`tabClass`),addTabStyleRef:A(e,`addTabStyle`),addTabClassRef:A(e,`addTabClass`),paneClassRef:A(e,`paneClass`),paneStyleRef:A(e,`paneStyle`),mergedClsPrefixRef:a,typeRef:A(e,`type`),closableRef:A(e,`closable`),valueRef:D,tabChangeIdRef:O,onBeforeLeaveRef:A(e,`onBeforeLeave`),activateTab:function(t){let n=D.value,r=`next`;for(let e of H.value){if(e===n)break;if(e===t){r=`prev`;break}}U.value=r,function(t){let{onActiveNameChange:n,onUpdateValue:r,"onUpdate:value":i}=e;n&&I(n,t),r&&I(r,t),i&&I(i,t),E.value=t}(t)},handleClose:function(t){let{onClose:n}=e;n&&I(n,t)},handleAdd:function(){let{onAdd:n}=e;n&&n(),t(()=>{let e=j(),{value:t}=y;e&&t&&t.scrollTo({left:e.offsetLeft,top:0,behavior:`smooth`})})}}),ne(()=>{F(),L()}),m(()=>{let{value:e}=p;if(!e)return;let{value:t}=a,n=`${t}-tabs-nav-scroll-wrapper--shadow-start`,r=`${t}-tabs-nav-scroll-wrapper--shadow-end`;S.value?e.classList.remove(n):e.classList.add(n),C.value?e.classList.remove(r):e.classList.add(r)});let le={syncBarPosition:()=>{F()}},ue=()=>{q({transitionDisabled:!0})},Q=R(()=>{let{value:t}=w,{type:n}=e,r=`${t}${{card:`Card`,bar:`Bar`,line:`Line`,segment:`Segment`}[n]}`,{self:{barColor:i,closeIconColor:a,closeIconColorHover:o,closeIconColorPressed:c,tabColor:l,tabBorderColor:u,paneTextColor:d,tabFontWeight:f,tabBorderRadius:p,tabFontWeightActive:m,colorSegment:h,fontWeightStrong:_,tabColorSegment:y,closeSize:b,closeIconSize:x,closeColorHover:S,closeColorPressed:C,closeBorderRadius:ee,[v(`panePadding`,t)]:T,[v(`tabPadding`,r)]:E,[v(`tabPaddingVertical`,r)]:D,[v(`tabGap`,r)]:O,[v(`tabGap`,`${r}Vertical`)]:k,[v(`tabTextColor`,n)]:A,[v(`tabTextColorActive`,n)]:j,[v(`tabTextColorHover`,n)]:M,[v(`tabTextColorDisabled`,n)]:N,[v(`tabFontSize`,t)]:te},common:{cubicBezierEaseInOut:P}}=s.value;return{"--n-bezier":P,"--n-color-segment":h,"--n-bar-color":i,"--n-tab-font-size":te,"--n-tab-text-color":A,"--n-tab-text-color-active":j,"--n-tab-text-color-disabled":N,"--n-tab-text-color-hover":M,"--n-pane-text-color":d,"--n-tab-border-color":u,"--n-tab-border-radius":p,"--n-close-size":b,"--n-close-icon-size":x,"--n-close-color-hover":S,"--n-close-color-pressed":C,"--n-close-border-radius":ee,"--n-close-icon-color":a,"--n-close-icon-color-hover":o,"--n-close-icon-color-pressed":c,"--n-tab-color":l,"--n-tab-font-weight":f,"--n-tab-font-weight-active":m,"--n-tab-padding":E,"--n-tab-padding-vertical":D,"--n-tab-gap":O,"--n-tab-gap-vertical":k,"--n-pane-padding-left":g(T,`left`),"--n-pane-padding-right":g(T,`right`),"--n-pane-padding-top":g(T,`top`),"--n-pane-padding-bottom":g(T,`bottom`),"--n-font-weight-strong":_,"--n-tab-color-segment":y}}),et=o?te(`tabs`,R(()=>`${w.value[0]}${e.type[0]}`),Q,e):void 0;return Object.assign({mergedClsPrefix:a,mergedValue:D,renderedNames:new Set,segmentCapsuleElRef:K,tabsPaneWrapperRef:z,tabsElRef:c,barElRef:d,addTabInstRef:_,xScrollInstRef:y,scrollWrapperElRef:p,addTabFixed:Y,tabWrapperStyle:k,handleNavResize:ae,mergedSize:w,handleScroll:ce,handleTabsResize:oe,cssVars:o?void 0:Q,themeClass:et?.themeClass,animationDirection:U,renderNameListRef:H,yScrollElRef:b,handleSegmentResize:ue,onAnimationBeforeLeave:function(e){let t=z.value;if(t){B=e.getBoundingClientRect().height;let n=`${B}px`,r=()=>{t.style.height=n,t.style.maxHeight=n};V?(r(),V(),V=null):V=r}},onAnimationEnter:function(e){let t=z.value;if(t){let n=e.getBoundingClientRect().height,r=()=>{document.body.offsetHeight,t.style.maxHeight=`${n}px`,t.style.height=`${Math.max(B,n)}px`};V?(V(),V=null,r()):V=r}},onAnimationAfterEnter:function(){let t=z.value;if(t){t.style.maxHeight=``,t.style.height=``;let{paneWrapperStyle:n}=e;if(typeof n==`string`)t.style.cssText=n;else if(n){let{maxHeight:e,height:r}=n;e!==void 0&&(t.style.maxHeight=e),r!==void 0&&(t.style.height=r)}}},onRender:et?.onRender},le)},render(){let{mergedClsPrefix:e,type:t,placement:n,addTabFixed:r,addable:a,mergedSize:o,renderNameListRef:c,onRender:l,paneWrapperClass:u,paneWrapperStyle:d,$slots:{default:f,prefix:p,suffix:m}}=this;l?.();let h=f?i(f()).filter(e=>e.type.__TAB_PANE__===!0):[],g=f?i(f()).filter(e=>e.type.__TAB__===!0):[],_=!g.length,v=t===`card`,y=t===`segment`,b=!v&&!y&&this.justifyContent;c.value=[];let x=()=>{let t=s(`div`,{style:this.tabWrapperStyle,class:`${e}-tabs-wrapper`},b?null:s(`div`,{class:`${e}-tabs-scroll-padding`,style:n===`top`||n===`bottom`?{width:`${this.tabsPadding}px`}:{height:`${this.tabsPadding}px`}}),_?h.map((e,t)=>(c.value.push(e.props.name),at(s(Q,Object.assign({},e.props,{internalCreatedByPane:!0,internalLeftPadded:t!==0&&(!b||b===`center`||b===`start`||b===`end`)}),e.children?{default:e.children.tab}:void 0)))):g.map((e,t)=>(c.value.push(e.props.name),at(t!==0&&!b?it(e):e))),!r&&a&&v?rt(a,(_?h.length:g.length)!==0):null,b?null:s(`div`,{class:`${e}-tabs-scroll-padding`,style:{width:`${this.tabsPadding}px`}}));return s(`div`,{ref:`tabsElRef`,class:`${e}-tabs-nav-scroll-content`},v&&a?s(T,{onResize:this.handleTabsResize},{default:()=>t}):t,v?s(`div`,{class:`${e}-tabs-pad`}):null,v?null:s(`div`,{ref:`barElRef`,class:`${e}-tabs-bar`}))},S=y?`top`:n;return s(`div`,{class:[`${e}-tabs`,this.themeClass,`${e}-tabs--${t}-type`,`${e}-tabs--${o}-size`,b&&`${e}-tabs--flex`,`${e}-tabs--${S}`],style:this.cssVars},s(`div`,{class:[`${e}-tabs-nav--${t}-type`,`${e}-tabs-nav--${S}`,`${e}-tabs-nav`]},F(p,t=>t&&s(`div`,{class:`${e}-tabs-nav__prefix`},t)),y?s(T,{onResize:this.handleSegmentResize},{default:()=>s(`div`,{class:`${e}-tabs-rail`,ref:`tabsElRef`},s(`div`,{class:`${e}-tabs-capsule`,ref:`segmentCapsuleElRef`},s(`div`,{class:`${e}-tabs-wrapper`},s(`div`,{class:`${e}-tabs-tab`}))),_?h.map((e,t)=>(c.value.push(e.props.name),s(Q,Object.assign({},e.props,{internalCreatedByPane:!0,internalLeftPadded:t!==0}),e.children?{default:e.children.tab}:void 0))):g.map((e,t)=>(c.value.push(e.props.name),t===0?e:it(e))))}):s(T,{onResize:this.handleNavResize},{default:()=>s(`div`,{class:`${e}-tabs-nav-scroll-wrapper`,ref:`scrollWrapperElRef`},[`top`,`bottom`].includes(S)?s(G,{ref:`xScrollInstRef`,onScroll:this.handleScroll},{default:x}):s(`div`,{class:`${e}-tabs-nav-y-scroll`,onScroll:this.handleScroll,ref:`yScrollElRef`},x()))}),r&&a&&v?rt(a,!0):null,F(m,t=>t&&s(`div`,{class:`${e}-tabs-nav__suffix`},t))),_&&(this.animated&&(S===`top`||S===`bottom`)?s(`div`,{ref:`tabsPaneWrapperRef`,style:d,class:[`${e}-tabs-pane-wrapper`,u]},nt(h,this.mergedValue,this.renderedNames,this.onAnimationBeforeLeave,this.onAnimationEnter,this.onAnimationAfterEnter,this.animationDirection)):nt(h,this.mergedValue,this.renderedNames)))}});function nt(e,t,n,r,i,a,o){let l=[];return e.forEach(e=>{let{name:r,displayDirective:i,"display-directive":a}=e.props,o=e=>i===e||a===e,s=t===r;if(e.key!==void 0&&(e.key=r),s||o(`show`)||o(`show:lazy`)&&n.has(r)){n.has(r)||n.add(r);let t=!o(`if`);l.push(t?c(e,[[D,s]]):e)}}),o?s(C,{name:`${o}-transition`,onBeforeLeave:r,onEnter:i,onAfterEnter:a},{default:()=>l}):l}function rt(e,t){return s(Q,{ref:`addTabInstRef`,key:`__addable`,name:`__addable`,internalCreatedByPane:!0,internalAddable:!0,internalLeftPadded:t,disabled:typeof e==`object`&&e.disabled})}function it(e){let t=b(e);return t.props?t.props.internalLeftPadded=!0:t.props={internalLeftPadded:!0},t}function at(e){return Array.isArray(e.dynamicProps)?e.dynamicProps.includes(`internalLeftPadded`)||e.dynamicProps.push(`internalLeftPadded`):e.dynamicProps=[`internalLeftPadded`],e}var ot={"basic-layout":`_basic-layout_2gn58_1`,"layout-left":`_layout-left_2gn58_11`,"layout-right":`_layout-right_2gn58_20`},st=L({name:`BiLayout`,setup(e,{slots:t}){return()=>a(`div`,{class:ot[`basic-layout`]},[a(`div`,{class:ot[`layout-left`]},[t.left?.()]),a(`div`,{class:ot[`layout-right`]},[t.right?.()])])}});export{tt as n,le as r,st as t};