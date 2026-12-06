import{G as e,Jn as t,Kn as n,Xn as r,Yn as i,Z as a,dr as o,gr as s,mr as c,nn as l,rn as u,sr as d}from"./index-C39dcKuF.js";function f(e){let{textColor1:t,dividerColor:n,fontWeightStrong:r}=e;return{textColor:t,color:n,fontWeight:r}}var p={name:`Divider`,common:e,self:f},m=n(`divider`,`
 position: relative;
 display: flex;
 width: 100%;
 box-sizing: border-box;
 font-size: 16px;
 color: var(--n-text-color);
 transition:
 color .3s var(--n-bezier),
 background-color .3s var(--n-bezier);
`,[r(`vertical`,`
 margin-top: 24px;
 margin-bottom: 24px;
 `,[r(`no-title`,`
 display: flex;
 align-items: center;
 `)]),t(`title`,`
 display: flex;
 align-items: center;
 margin-left: 12px;
 margin-right: 12px;
 white-space: nowrap;
 font-weight: var(--n-font-weight);
 `),i(`title-position-left`,[t(`line`,[i(`left`,{width:`28px`})])]),i(`title-position-right`,[t(`line`,[i(`right`,{width:`28px`})])]),i(`dashed`,[t(`line`,`
 background-color: #0000;
 height: 0px;
 width: 100%;
 border-style: dashed;
 border-width: 1px 0 0;
 `)]),i(`vertical`,`
 display: inline-block;
 height: 1em;
 margin: 0 8px;
 vertical-align: middle;
 width: 1px;
 `),t(`line`,`
 border: none;
 transition: background-color .3s var(--n-bezier), border-color .3s var(--n-bezier);
 height: 1px;
 width: 100%;
 margin: 0;
 `),r(`dashed`,[t(`line`,{backgroundColor:`var(--n-color)`})]),i(`dashed`,[t(`line`,{borderColor:`var(--n-color)`})]),i(`vertical`,{backgroundColor:`var(--n-color)`})]),h=Object.assign(Object.assign({},a.props),{titlePlacement:{type:String,default:`center`},dashed:Boolean,vertical:Boolean}),g=c({name:`Divider`,props:h,setup(e){let{mergedClsPrefixRef:t,inlineThemeDisabled:n}=u(e),r=a(`Divider`,`-divider`,m,p,e,t),i=o(()=>{let{common:{cubicBezierEaseInOut:e},self:{color:t,textColor:n,fontWeight:i}}=r.value;return{"--n-bezier":e,"--n-color":t,"--n-text-color":n,"--n-font-weight":i}}),s=n?l(`divider`,void 0,i,e):void 0;return{mergedClsPrefix:t,cssVars:n?void 0:i,themeClass:s?.themeClass,onRender:s?.onRender}},render(){var e;let{$slots:t,titlePlacement:n,vertical:r,dashed:i,cssVars:a,mergedClsPrefix:o}=this;return(e=this.onRender)==null||e.call(this),s(`div`,{role:`separator`,class:[`${o}-divider`,this.themeClass,{[`${o}-divider--vertical`]:r,[`${o}-divider--no-title`]:!t.default,[`${o}-divider--dashed`]:i,[`${o}-divider--title-position-${n}`]:t.default&&n}],style:a},r?null:s(`div`,{class:`${o}-divider__line ${o}-divider__line--left`}),!r&&t.default?s(d,null,s(`div`,{class:`${o}-divider__title`},this.$slots),s(`div`,{class:`${o}-divider__line ${o}-divider__line--right`})):null)}});export{g as t};