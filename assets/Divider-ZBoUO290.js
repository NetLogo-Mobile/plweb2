import{Er as e,_r as t,ar as n,fn as r,ir as i,nr as a,or as o,pn as s,st as c,tt as l,wr as u,xr as d}from"./index-DWKv4UO3.js";var f={name:`Divider`,common:l,self:function(e){let{textColor1:t,dividerColor:n,fontWeightStrong:r}=e;return{textColor:t,color:n,fontWeight:r}}},p=a(`divider`,`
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
 `)]),i(`title`,`
 display: flex;
 align-items: center;
 margin-left: 12px;
 margin-right: 12px;
 white-space: nowrap;
 font-weight: var(--n-font-weight);
 `),n(`title-position-left`,[i(`line`,[n(`left`,{width:`28px`})])]),n(`title-position-right`,[i(`line`,[n(`right`,{width:`28px`})])]),n(`dashed`,[i(`line`,`
 background-color: #0000;
 height: 0px;
 width: 100%;
 border-style: dashed;
 border-width: 1px 0 0;
 `)]),n(`vertical`,`
 display: inline-block;
 height: 1em;
 margin: 0 8px;
 vertical-align: middle;
 width: 1px;
 `),i(`line`,`
 border: none;
 transition: background-color .3s var(--n-bezier), border-color .3s var(--n-bezier);
 height: 1px;
 width: 100%;
 margin: 0;
 `),o(`dashed`,[i(`line`,{backgroundColor:`var(--n-color)`})]),n(`dashed`,[i(`line`,{borderColor:`var(--n-color)`})]),n(`vertical`,{backgroundColor:`var(--n-color)`})]),m=Object.assign(Object.assign({},c.props),{titlePlacement:{type:String,default:`center`},dashed:Boolean,vertical:Boolean}),h=u({name:`Divider`,props:m,setup(e){let{mergedClsPrefixRef:t,inlineThemeDisabled:n}=s(e),i=c(`Divider`,`-divider`,p,f,e,t),a=d(()=>{let{common:{cubicBezierEaseInOut:e},self:{color:t,textColor:n,fontWeight:r}}=i.value;return{"--n-bezier":e,"--n-color":t,"--n-text-color":n,"--n-font-weight":r}}),o=n?r(`divider`,void 0,a,e):void 0;return{mergedClsPrefix:t,cssVars:n?void 0:a,themeClass:o?.themeClass,onRender:o?.onRender}},render(){var n;let{$slots:r,titlePlacement:i,vertical:a,dashed:o,cssVars:s,mergedClsPrefix:c}=this;return(n=this.onRender)==null||n.call(this),e(`div`,{role:`separator`,class:[`${c}-divider`,this.themeClass,{[`${c}-divider--vertical`]:a,[`${c}-divider--no-title`]:!r.default,[`${c}-divider--dashed`]:o,[`${c}-divider--title-position-${i}`]:r.default&&i}],style:s},a?null:e(`div`,{class:`${c}-divider__line ${c}-divider__line--left`}),!a&&r.default?e(t,null,e(`div`,{class:`${c}-divider__title`},this.$slots),e(`div`,{class:`${c}-divider__line ${c}-divider__line--right`})):null)}});export{h as t};