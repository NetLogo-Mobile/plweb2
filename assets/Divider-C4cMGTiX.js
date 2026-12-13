import{Qn as e,Sr as t,Z as n,_r as r,br as i,cn as a,er as o,ln as s,nr as c,pr as l,rt as u,tr as d}from"./index-CFIsdDjY.js";function f(e){let{textColor1:t,dividerColor:n,fontWeightStrong:r}=e;return{textColor:t,color:n,fontWeight:r}}var p={name:`Divider`,common:n,self:f},m=e(`divider`,`
 position: relative;
 display: flex;
 width: 100%;
 box-sizing: border-box;
 font-size: 16px;
 color: var(--n-text-color);
 transition:
 color .3s var(--n-bezier),
 background-color .3s var(--n-bezier);
`,[c(`vertical`,`
 margin-top: 24px;
 margin-bottom: 24px;
 `,[c(`no-title`,`
 display: flex;
 align-items: center;
 `)]),o(`title`,`
 display: flex;
 align-items: center;
 margin-left: 12px;
 margin-right: 12px;
 white-space: nowrap;
 font-weight: var(--n-font-weight);
 `),d(`title-position-left`,[o(`line`,[d(`left`,{width:`28px`})])]),d(`title-position-right`,[o(`line`,[d(`right`,{width:`28px`})])]),d(`dashed`,[o(`line`,`
 background-color: #0000;
 height: 0px;
 width: 100%;
 border-style: dashed;
 border-width: 1px 0 0;
 `)]),d(`vertical`,`
 display: inline-block;
 height: 1em;
 margin: 0 8px;
 vertical-align: middle;
 width: 1px;
 `),o(`line`,`
 border: none;
 transition: background-color .3s var(--n-bezier), border-color .3s var(--n-bezier);
 height: 1px;
 width: 100%;
 margin: 0;
 `),c(`dashed`,[o(`line`,{backgroundColor:`var(--n-color)`})]),d(`dashed`,[o(`line`,{borderColor:`var(--n-color)`})]),d(`vertical`,{backgroundColor:`var(--n-color)`})]),h=Object.assign(Object.assign({},u.props),{titlePlacement:{type:String,default:`center`},dashed:Boolean,vertical:Boolean}),g=i({name:`Divider`,props:h,setup(e){let{mergedClsPrefixRef:t,inlineThemeDisabled:n}=s(e),i=u(`Divider`,`-divider`,m,p,e,t),o=r(()=>{let{common:{cubicBezierEaseInOut:e},self:{color:t,textColor:n,fontWeight:r}}=i.value;return{"--n-bezier":e,"--n-color":t,"--n-text-color":n,"--n-font-weight":r}}),c=n?a(`divider`,void 0,o,e):void 0;return{mergedClsPrefix:t,cssVars:n?void 0:o,themeClass:c?.themeClass,onRender:c?.onRender}},render(){var e;let{$slots:n,titlePlacement:r,vertical:i,dashed:a,cssVars:o,mergedClsPrefix:s}=this;return(e=this.onRender)==null||e.call(this),t(`div`,{role:`separator`,class:[`${s}-divider`,this.themeClass,{[`${s}-divider--vertical`]:i,[`${s}-divider--no-title`]:!n.default,[`${s}-divider--dashed`]:a,[`${s}-divider--title-position-${r}`]:n.default&&r}],style:o},i?null:t(`div`,{class:`${s}-divider__line ${s}-divider__line--left`}),!i&&n.default?t(l,null,t(`div`,{class:`${s}-divider__title`},this.$slots),t(`div`,{class:`${s}-divider__line ${s}-divider__line--right`})):null)}});export{g as t};