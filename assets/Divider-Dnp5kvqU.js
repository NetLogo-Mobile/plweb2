import{Er as e,_r as t,dn as n,er as r,ft as i,ir as a,nr as o,rr as s,rt as c,un as l,wr as u,xr as d}from"./index-CUGSz-yh.js";var f={name:`Divider`,common:c,self:function(e){let{textColor1:t,dividerColor:n,fontWeightStrong:r}=e;return{textColor:t,color:n,fontWeight:r}}},p=r(`divider`,`
 position: relative;
 display: flex;
 width: 100%;
 box-sizing: border-box;
 font-size: 16px;
 color: var(--n-text-color);
 transition:
 color .3s var(--n-bezier),
 background-color .3s var(--n-bezier);
`,[a(`vertical`,`
 margin-top: 24px;
 margin-bottom: 24px;
 `,[a(`no-title`,`
 display: flex;
 align-items: center;
 `)]),o(`title`,`
 display: flex;
 align-items: center;
 margin-left: 12px;
 margin-right: 12px;
 white-space: nowrap;
 font-weight: var(--n-font-weight);
 `),s(`title-position-left`,[o(`line`,[s(`left`,{width:`28px`})])]),s(`title-position-right`,[o(`line`,[s(`right`,{width:`28px`})])]),s(`dashed`,[o(`line`,`
 background-color: #0000;
 height: 0px;
 width: 100%;
 border-style: dashed;
 border-width: 1px 0 0;
 `)]),s(`vertical`,`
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
 `),a(`dashed`,[o(`line`,{backgroundColor:`var(--n-color)`})]),s(`dashed`,[o(`line`,{borderColor:`var(--n-color)`})]),s(`vertical`,{backgroundColor:`var(--n-color)`})]),m=Object.assign(Object.assign({},i.props),{titlePlacement:{type:String,default:`center`},dashed:Boolean,vertical:Boolean}),h=u({name:`Divider`,props:m,setup(e){let{mergedClsPrefixRef:t,inlineThemeDisabled:r}=n(e),a=i(`Divider`,`-divider`,p,f,e,t),o=d(()=>{let{common:{cubicBezierEaseInOut:e},self:{color:t,textColor:n,fontWeight:r}}=a.value;return{"--n-bezier":e,"--n-color":t,"--n-text-color":n,"--n-font-weight":r}}),s=r?l(`divider`,void 0,o,e):void 0;return{mergedClsPrefix:t,cssVars:r?void 0:o,themeClass:s?.themeClass,onRender:s?.onRender}},render(){var n;let{$slots:r,titlePlacement:i,vertical:a,dashed:o,cssVars:s,mergedClsPrefix:c}=this;return(n=this.onRender)==null||n.call(this),e(`div`,{role:`separator`,class:[`${c}-divider`,this.themeClass,{[`${c}-divider--vertical`]:a,[`${c}-divider--no-title`]:!r.default,[`${c}-divider--dashed`]:o,[`${c}-divider--title-position-${i}`]:r.default&&i}],style:s},a?null:e(`div`,{class:`${c}-divider__line ${c}-divider__line--left`}),!a&&r.default?e(t,null,e(`div`,{class:`${c}-divider__title`},this.$slots),e(`div`,{class:`${c}-divider__line ${c}-divider__line--right`})):null)}});export{h as t};