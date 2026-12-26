import{Dr as e,Sr as t,Tr as n,ar as r,ct as i,mn as a,nt as o,or as s,pn as c,rr as l,sr as u,vr as d}from"./index-aozHOh6r.js";var f={name:`Divider`,common:o,self:function(e){let{textColor1:t,dividerColor:n,fontWeightStrong:r}=e;return{textColor:t,color:n,fontWeight:r}}},p=l(`divider`,`
 position: relative;
 display: flex;
 width: 100%;
 box-sizing: border-box;
 font-size: 16px;
 color: var(--n-text-color);
 transition:
 color .3s var(--n-bezier),
 background-color .3s var(--n-bezier);
`,[u(`vertical`,`
 margin-top: 24px;
 margin-bottom: 24px;
 `,[u(`no-title`,`
 display: flex;
 align-items: center;
 `)]),r(`title`,`
 display: flex;
 align-items: center;
 margin-left: 12px;
 margin-right: 12px;
 white-space: nowrap;
 font-weight: var(--n-font-weight);
 `),s(`title-position-left`,[r(`line`,[s(`left`,{width:`28px`})])]),s(`title-position-right`,[r(`line`,[s(`right`,{width:`28px`})])]),s(`dashed`,[r(`line`,`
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
 `),r(`line`,`
 border: none;
 transition: background-color .3s var(--n-bezier), border-color .3s var(--n-bezier);
 height: 1px;
 width: 100%;
 margin: 0;
 `),u(`dashed`,[r(`line`,{backgroundColor:`var(--n-color)`})]),s(`dashed`,[r(`line`,{borderColor:`var(--n-color)`})]),s(`vertical`,{backgroundColor:`var(--n-color)`})]),m=Object.assign(Object.assign({},i.props),{titlePlacement:{type:String,default:`center`},dashed:Boolean,vertical:Boolean}),h=n({name:`Divider`,props:m,setup(e){let{mergedClsPrefixRef:n,inlineThemeDisabled:r}=a(e),o=i(`Divider`,`-divider`,p,f,e,n),s=t(()=>{let{common:{cubicBezierEaseInOut:e},self:{color:t,textColor:n,fontWeight:r}}=o.value;return{"--n-bezier":e,"--n-color":t,"--n-text-color":n,"--n-font-weight":r}}),l=r?c(`divider`,void 0,s,e):void 0;return{mergedClsPrefix:n,cssVars:r?void 0:s,themeClass:l?.themeClass,onRender:l?.onRender}},render(){var t;let{$slots:n,titlePlacement:r,vertical:i,dashed:a,cssVars:o,mergedClsPrefix:s}=this;return(t=this.onRender)==null||t.call(this),e(`div`,{role:`separator`,class:[`${s}-divider`,this.themeClass,{[`${s}-divider--vertical`]:i,[`${s}-divider--no-title`]:!n.default,[`${s}-divider--dashed`]:a,[`${s}-divider--title-position-${r}`]:n.default&&r}],style:o},i?null:e(`div`,{class:`${s}-divider__line ${s}-divider__line--left`}),!i&&n.default?e(d,null,e(`div`,{class:`${s}-divider__title`},this.$slots),e(`div`,{class:`${s}-divider__line ${s}-divider__line--right`})):null)}});export{h as t};