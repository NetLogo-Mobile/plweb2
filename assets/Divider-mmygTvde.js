import{$n as e,Cr as t,Q as n,it as r,ln as i,mr as a,nr as o,rr as s,tr as c,un as l,vr as u,xr as d}from"./index-DDnpIM-d.js";function f(e){let{textColor1:t,dividerColor:n,fontWeightStrong:r}=e;return{textColor:t,color:n,fontWeight:r}}var p={name:`Divider`,common:n,self:f},m=e(`divider`,`
 position: relative;
 display: flex;
 width: 100%;
 box-sizing: border-box;
 font-size: 16px;
 color: var(--n-text-color);
 transition:
 color .3s var(--n-bezier),
 background-color .3s var(--n-bezier);
`,[s(`vertical`,`
 margin-top: 24px;
 margin-bottom: 24px;
 `,[s(`no-title`,`
 display: flex;
 align-items: center;
 `)]),c(`title`,`
 display: flex;
 align-items: center;
 margin-left: 12px;
 margin-right: 12px;
 white-space: nowrap;
 font-weight: var(--n-font-weight);
 `),o(`title-position-left`,[c(`line`,[o(`left`,{width:`28px`})])]),o(`title-position-right`,[c(`line`,[o(`right`,{width:`28px`})])]),o(`dashed`,[c(`line`,`
 background-color: #0000;
 height: 0px;
 width: 100%;
 border-style: dashed;
 border-width: 1px 0 0;
 `)]),o(`vertical`,`
 display: inline-block;
 height: 1em;
 margin: 0 8px;
 vertical-align: middle;
 width: 1px;
 `),c(`line`,`
 border: none;
 transition: background-color .3s var(--n-bezier), border-color .3s var(--n-bezier);
 height: 1px;
 width: 100%;
 margin: 0;
 `),s(`dashed`,[c(`line`,{backgroundColor:`var(--n-color)`})]),o(`dashed`,[c(`line`,{borderColor:`var(--n-color)`})]),o(`vertical`,{backgroundColor:`var(--n-color)`})]),h=Object.assign(Object.assign({},r.props),{titlePlacement:{type:String,default:`center`},dashed:Boolean,vertical:Boolean}),g=d({name:`Divider`,props:h,setup(e){let{mergedClsPrefixRef:t,inlineThemeDisabled:n}=l(e),a=r(`Divider`,`-divider`,m,p,e,t),o=u(()=>{let{common:{cubicBezierEaseInOut:e},self:{color:t,textColor:n,fontWeight:r}}=a.value;return{"--n-bezier":e,"--n-color":t,"--n-text-color":n,"--n-font-weight":r}}),s=n?i(`divider`,void 0,o,e):void 0;return{mergedClsPrefix:t,cssVars:n?void 0:o,themeClass:s?.themeClass,onRender:s?.onRender}},render(){var e;let{$slots:n,titlePlacement:r,vertical:i,dashed:o,cssVars:s,mergedClsPrefix:c}=this;return(e=this.onRender)==null||e.call(this),t(`div`,{role:`separator`,class:[`${c}-divider`,this.themeClass,{[`${c}-divider--vertical`]:i,[`${c}-divider--no-title`]:!n.default,[`${c}-divider--dashed`]:o,[`${c}-divider--title-position-${r}`]:n.default&&r}],style:s},i?null:t(`div`,{class:`${c}-divider__line ${c}-divider__line--left`}),!i&&n.default?t(a,null,t(`div`,{class:`${c}-divider__title`},this.$slots),t(`div`,{class:`${c}-divider__line ${c}-divider__line--right`})):null)}});export{g as t};