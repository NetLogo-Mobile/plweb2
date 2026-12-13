import{Cr as e,Tr as t,ar as n,br as r,dn as i,et as a,fn as o,gr as s,ir as c,ot as l,rr as u,tr as d}from"./index-c0fIApk7.js";function f(e){let{textColor1:t,dividerColor:n,fontWeightStrong:r}=e;return{textColor:t,color:n,fontWeight:r}}var p={name:`Divider`,common:a,self:f},m=d(`divider`,`
 position: relative;
 display: flex;
 width: 100%;
 box-sizing: border-box;
 font-size: 16px;
 color: var(--n-text-color);
 transition:
 color .3s var(--n-bezier),
 background-color .3s var(--n-bezier);
`,[n(`vertical`,`
 margin-top: 24px;
 margin-bottom: 24px;
 `,[n(`no-title`,`
 display: flex;
 align-items: center;
 `)]),u(`title`,`
 display: flex;
 align-items: center;
 margin-left: 12px;
 margin-right: 12px;
 white-space: nowrap;
 font-weight: var(--n-font-weight);
 `),c(`title-position-left`,[u(`line`,[c(`left`,{width:`28px`})])]),c(`title-position-right`,[u(`line`,[c(`right`,{width:`28px`})])]),c(`dashed`,[u(`line`,`
 background-color: #0000;
 height: 0px;
 width: 100%;
 border-style: dashed;
 border-width: 1px 0 0;
 `)]),c(`vertical`,`
 display: inline-block;
 height: 1em;
 margin: 0 8px;
 vertical-align: middle;
 width: 1px;
 `),u(`line`,`
 border: none;
 transition: background-color .3s var(--n-bezier), border-color .3s var(--n-bezier);
 height: 1px;
 width: 100%;
 margin: 0;
 `),n(`dashed`,[u(`line`,{backgroundColor:`var(--n-color)`})]),c(`dashed`,[u(`line`,{borderColor:`var(--n-color)`})]),c(`vertical`,{backgroundColor:`var(--n-color)`})]),h=Object.assign(Object.assign({},l.props),{titlePlacement:{type:String,default:`center`},dashed:Boolean,vertical:Boolean}),g=e({name:`Divider`,props:h,setup(e){let{mergedClsPrefixRef:t,inlineThemeDisabled:n}=o(e),a=l(`Divider`,`-divider`,m,p,e,t),s=r(()=>{let{common:{cubicBezierEaseInOut:e},self:{color:t,textColor:n,fontWeight:r}}=a.value;return{"--n-bezier":e,"--n-color":t,"--n-text-color":n,"--n-font-weight":r}}),c=n?i(`divider`,void 0,s,e):void 0;return{mergedClsPrefix:t,cssVars:n?void 0:s,themeClass:c?.themeClass,onRender:c?.onRender}},render(){var e;let{$slots:n,titlePlacement:r,vertical:i,dashed:a,cssVars:o,mergedClsPrefix:c}=this;return(e=this.onRender)==null||e.call(this),t(`div`,{role:`separator`,class:[`${c}-divider`,this.themeClass,{[`${c}-divider--vertical`]:i,[`${c}-divider--no-title`]:!n.default,[`${c}-divider--dashed`]:a,[`${c}-divider--title-position-${r}`]:n.default&&r}],style:o},i?null:t(`div`,{class:`${c}-divider__line ${c}-divider__line--left`}),!i&&n.default?t(s,null,t(`div`,{class:`${c}-divider__title`},this.$slots),t(`div`,{class:`${c}-divider__line ${c}-divider__line--right`})):null)}});export{g as t};