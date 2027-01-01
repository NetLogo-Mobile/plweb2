import{Dr as e,ar as t,br as n,cr as r,gn as i,hn as a,it as o,kr as s,lr as c,sr as l,ut as u,wr as d}from"./index-C2BgtAuc.js";var f={name:`Divider`,common:o,self:function(e){let{textColor1:t,dividerColor:n,fontWeightStrong:r}=e;return{textColor:t,color:n,fontWeight:r}}},p=t(`divider`,`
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
 `)]),l(`title`,`
 display: flex;
 align-items: center;
 margin-left: 12px;
 margin-right: 12px;
 white-space: nowrap;
 font-weight: var(--n-font-weight);
 `),r(`title-position-left`,[l(`line`,[r(`left`,{width:`28px`})])]),r(`title-position-right`,[l(`line`,[r(`right`,{width:`28px`})])]),r(`dashed`,[l(`line`,`
 background-color: #0000;
 height: 0px;
 width: 100%;
 border-style: dashed;
 border-width: 1px 0 0;
 `)]),r(`vertical`,`
 display: inline-block;
 height: 1em;
 margin: 0 8px;
 vertical-align: middle;
 width: 1px;
 `),l(`line`,`
 border: none;
 transition: background-color .3s var(--n-bezier), border-color .3s var(--n-bezier);
 height: 1px;
 width: 100%;
 margin: 0;
 `),c(`dashed`,[l(`line`,{backgroundColor:`var(--n-color)`})]),r(`dashed`,[l(`line`,{borderColor:`var(--n-color)`})]),r(`vertical`,{backgroundColor:`var(--n-color)`})]),m=Object.assign(Object.assign({},u.props),{titlePlacement:{type:String,default:`center`},dashed:Boolean,vertical:Boolean}),h=e({name:`Divider`,props:m,setup(e){let{mergedClsPrefixRef:t,inlineThemeDisabled:n}=i(e),r=u(`Divider`,`-divider`,p,f,e,t),o=d(()=>{let{common:{cubicBezierEaseInOut:e},self:{color:t,textColor:n,fontWeight:i}}=r.value;return{"--n-bezier":e,"--n-color":t,"--n-text-color":n,"--n-font-weight":i}}),s=n?a(`divider`,void 0,o,e):void 0;return{mergedClsPrefix:t,cssVars:n?void 0:o,themeClass:s?.themeClass,onRender:s?.onRender}},render(){var e;let{$slots:t,titlePlacement:r,vertical:i,dashed:a,cssVars:o,mergedClsPrefix:c}=this;return(e=this.onRender)==null||e.call(this),s(`div`,{role:`separator`,class:[`${c}-divider`,this.themeClass,{[`${c}-divider--vertical`]:i,[`${c}-divider--no-title`]:!t.default,[`${c}-divider--dashed`]:a,[`${c}-divider--title-position-${r}`]:t.default&&r}],style:o},i?null:s(`div`,{class:`${c}-divider__line ${c}-divider__line--left`}),!i&&t.default?s(n,null,s(`div`,{class:`${c}-divider__title`},this.$slots),s(`div`,{class:`${c}-divider__line ${c}-divider__line--right`})):null)}});export{h as t};