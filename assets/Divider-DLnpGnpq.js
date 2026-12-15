import{$ as e,Sr as t,at as n,dn as r,er as i,hr as a,ir as o,nr as s,rr as c,un as l,wr as u,yr as d}from"./index-opdysDQm.js";function f(e){let{textColor1:t,dividerColor:n,fontWeightStrong:r}=e;return{textColor:t,color:n,fontWeight:r}}var p={name:`Divider`,common:e,self:f},m=i(`divider`,`
 position: relative;
 display: flex;
 width: 100%;
 box-sizing: border-box;
 font-size: 16px;
 color: var(--n-text-color);
 transition:
 color .3s var(--n-bezier),
 background-color .3s var(--n-bezier);
`,[o(`vertical`,`
 margin-top: 24px;
 margin-bottom: 24px;
 `,[o(`no-title`,`
 display: flex;
 align-items: center;
 `)]),s(`title`,`
 display: flex;
 align-items: center;
 margin-left: 12px;
 margin-right: 12px;
 white-space: nowrap;
 font-weight: var(--n-font-weight);
 `),c(`title-position-left`,[s(`line`,[c(`left`,{width:`28px`})])]),c(`title-position-right`,[s(`line`,[c(`right`,{width:`28px`})])]),c(`dashed`,[s(`line`,`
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
 `),s(`line`,`
 border: none;
 transition: background-color .3s var(--n-bezier), border-color .3s var(--n-bezier);
 height: 1px;
 width: 100%;
 margin: 0;
 `),o(`dashed`,[s(`line`,{backgroundColor:`var(--n-color)`})]),c(`dashed`,[s(`line`,{borderColor:`var(--n-color)`})]),c(`vertical`,{backgroundColor:`var(--n-color)`})]),h=Object.assign(Object.assign({},n.props),{titlePlacement:{type:String,default:`center`},dashed:Boolean,vertical:Boolean}),g=t({name:`Divider`,props:h,setup(e){let{mergedClsPrefixRef:t,inlineThemeDisabled:i}=r(e),a=n(`Divider`,`-divider`,m,p,e,t),o=d(()=>{let{common:{cubicBezierEaseInOut:e},self:{color:t,textColor:n,fontWeight:r}}=a.value;return{"--n-bezier":e,"--n-color":t,"--n-text-color":n,"--n-font-weight":r}}),s=i?l(`divider`,void 0,o,e):void 0;return{mergedClsPrefix:t,cssVars:i?void 0:o,themeClass:s?.themeClass,onRender:s?.onRender}},render(){var e;let{$slots:t,titlePlacement:n,vertical:r,dashed:i,cssVars:o,mergedClsPrefix:s}=this;return(e=this.onRender)==null||e.call(this),u(`div`,{role:`separator`,class:[`${s}-divider`,this.themeClass,{[`${s}-divider--vertical`]:r,[`${s}-divider--no-title`]:!t.default,[`${s}-divider--dashed`]:i,[`${s}-divider--title-position-${n}`]:t.default&&n}],style:o},r?null:u(`div`,{class:`${s}-divider__line ${s}-divider__line--left`}),!r&&t.default?u(a,null,u(`div`,{class:`${s}-divider__title`},this.$slots),u(`div`,{class:`${s}-divider__line ${s}-divider__line--right`})):null)}});export{g as t};