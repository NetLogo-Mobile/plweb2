import{$n as e,X as t,Zn as n,cn as r,er as i,fr as a,gr as o,nt as s,sn as c,tr as l,xr as u,yr as d}from"./index-D2Amt1wy.js";function f(e){let{textColor1:t,dividerColor:n,fontWeightStrong:r}=e;return{textColor:t,color:n,fontWeight:r}}var p={name:`Divider`,common:t,self:f},m=n(`divider`,`
 position: relative;
 display: flex;
 width: 100%;
 box-sizing: border-box;
 font-size: 16px;
 color: var(--n-text-color);
 transition:
 color .3s var(--n-bezier),
 background-color .3s var(--n-bezier);
`,[l(`vertical`,`
 margin-top: 24px;
 margin-bottom: 24px;
 `,[l(`no-title`,`
 display: flex;
 align-items: center;
 `)]),e(`title`,`
 display: flex;
 align-items: center;
 margin-left: 12px;
 margin-right: 12px;
 white-space: nowrap;
 font-weight: var(--n-font-weight);
 `),i(`title-position-left`,[e(`line`,[i(`left`,{width:`28px`})])]),i(`title-position-right`,[e(`line`,[i(`right`,{width:`28px`})])]),i(`dashed`,[e(`line`,`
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
 `),e(`line`,`
 border: none;
 transition: background-color .3s var(--n-bezier), border-color .3s var(--n-bezier);
 height: 1px;
 width: 100%;
 margin: 0;
 `),l(`dashed`,[e(`line`,{backgroundColor:`var(--n-color)`})]),i(`dashed`,[e(`line`,{borderColor:`var(--n-color)`})]),i(`vertical`,{backgroundColor:`var(--n-color)`})]),h=Object.assign(Object.assign({},s.props),{titlePlacement:{type:String,default:`center`},dashed:Boolean,vertical:Boolean}),g=d({name:`Divider`,props:h,setup(e){let{mergedClsPrefixRef:t,inlineThemeDisabled:n}=r(e),i=s(`Divider`,`-divider`,m,p,e,t),a=o(()=>{let{common:{cubicBezierEaseInOut:e},self:{color:t,textColor:n,fontWeight:r}}=i.value;return{"--n-bezier":e,"--n-color":t,"--n-text-color":n,"--n-font-weight":r}}),l=n?c(`divider`,void 0,a,e):void 0;return{mergedClsPrefix:t,cssVars:n?void 0:a,themeClass:l?.themeClass,onRender:l?.onRender}},render(){var e;let{$slots:t,titlePlacement:n,vertical:r,dashed:i,cssVars:o,mergedClsPrefix:s}=this;return(e=this.onRender)==null||e.call(this),u(`div`,{role:`separator`,class:[`${s}-divider`,this.themeClass,{[`${s}-divider--vertical`]:r,[`${s}-divider--no-title`]:!t.default,[`${s}-divider--dashed`]:i,[`${s}-divider--title-position-${n}`]:t.default&&n}],style:o},r?null:u(`div`,{class:`${s}-divider__line ${s}-divider__line--left`}),!r&&t.default?u(a,null,u(`div`,{class:`${s}-divider__title`},this.$slots),u(`div`,{class:`${s}-divider__line ${s}-divider__line--right`})):null)}});export{g as t};