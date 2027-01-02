import{Dr as e,Jn as t,Qn as n,Xn as r,Z as i,Zn as a,an as o,br as s,in as c,kr as l,ot as u,wr as d}from"./index-f8v6UHPY.js";var f={name:`Divider`,common:i,self:function(e){let{textColor1:t,dividerColor:n,fontWeightStrong:r}=e;return{textColor:t,color:n,fontWeight:r}}},p=t(`divider`,`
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
 `)]),r(`title`,`
 display: flex;
 align-items: center;
 margin-left: 12px;
 margin-right: 12px;
 white-space: nowrap;
 font-weight: var(--n-font-weight);
 `),a(`title-position-left`,[r(`line`,[a(`left`,{width:`28px`})])]),a(`title-position-right`,[r(`line`,[a(`right`,{width:`28px`})])]),a(`dashed`,[r(`line`,`
 background-color: #0000;
 height: 0px;
 width: 100%;
 border-style: dashed;
 border-width: 1px 0 0;
 `)]),a(`vertical`,`
 display: inline-block;
 height: 1em;
 margin: 0 8px;
 vertical-align: middle;
 width: 1px;
 `),r(`line`,`
 border: none;
 transition: background-color .3s var(--n-bezier), border-color .3s var(--n-bezier);
 height: 1px;
 width: 100%;
 margin: 0;
 `),n(`dashed`,[r(`line`,{backgroundColor:`var(--n-color)`})]),a(`dashed`,[r(`line`,{borderColor:`var(--n-color)`})]),a(`vertical`,{backgroundColor:`var(--n-color)`})]),m=Object.assign(Object.assign({},u.props),{titlePlacement:{type:String,default:`center`},dashed:Boolean,vertical:Boolean}),h=e({name:`Divider`,props:m,setup(e){let{mergedClsPrefixRef:t,inlineThemeDisabled:n}=o(e),r=u(`Divider`,`-divider`,p,f,e,t),i=d(()=>{let{common:{cubicBezierEaseInOut:e},self:{color:t,textColor:n,fontWeight:i}}=r.value;return{"--n-bezier":e,"--n-color":t,"--n-text-color":n,"--n-font-weight":i}}),a=n?c(`divider`,void 0,i,e):void 0;return{mergedClsPrefix:t,cssVars:n?void 0:i,themeClass:a?.themeClass,onRender:a?.onRender}},render(){var e;let{$slots:t,titlePlacement:n,vertical:r,dashed:i,cssVars:a,mergedClsPrefix:o}=this;return(e=this.onRender)==null||e.call(this),l(`div`,{role:`separator`,class:[`${o}-divider`,this.themeClass,{[`${o}-divider--vertical`]:r,[`${o}-divider--no-title`]:!t.default,[`${o}-divider--dashed`]:i,[`${o}-divider--title-position-${n}`]:t.default&&n}],style:a},r?null:l(`div`,{class:`${o}-divider__line ${o}-divider__line--left`}),!r&&t.default?l(s,null,l(`div`,{class:`${o}-divider__title`},this.$slots),l(`div`,{class:`${o}-divider__line ${o}-divider__line--right`})):null)}});export{h as t};