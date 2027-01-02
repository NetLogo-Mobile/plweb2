import{Er as e,Sr as t,_n as n,dr as r,ft as i,jr as a,kr as o,lr as s,ot as c,sr as l,ur as u,vn as d}from"./index-CozS19Ex.js";var f={name:`Divider`,common:c,self:function(e){let{textColor1:t,dividerColor:n,fontWeightStrong:r}=e;return{textColor:t,color:n,fontWeight:r}}},p=l(`divider`,`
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
 `)]),s(`title`,`
 display: flex;
 align-items: center;
 margin-left: 12px;
 margin-right: 12px;
 white-space: nowrap;
 font-weight: var(--n-font-weight);
 `),u(`title-position-left`,[s(`line`,[u(`left`,{width:`28px`})])]),u(`title-position-right`,[s(`line`,[u(`right`,{width:`28px`})])]),u(`dashed`,[s(`line`,`
 background-color: #0000;
 height: 0px;
 width: 100%;
 border-style: dashed;
 border-width: 1px 0 0;
 `)]),u(`vertical`,`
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
 `),r(`dashed`,[s(`line`,{backgroundColor:`var(--n-color)`})]),u(`dashed`,[s(`line`,{borderColor:`var(--n-color)`})]),u(`vertical`,{backgroundColor:`var(--n-color)`})]),m=Object.assign(Object.assign({},i.props),{titlePlacement:{type:String,default:`center`},dashed:Boolean,vertical:Boolean}),h=o({name:`Divider`,props:m,setup(t){let{mergedClsPrefixRef:r,inlineThemeDisabled:a}=d(t),o=i(`Divider`,`-divider`,p,f,t,r),s=e(()=>{let{common:{cubicBezierEaseInOut:e},self:{color:t,textColor:n,fontWeight:r}}=o.value;return{"--n-bezier":e,"--n-color":t,"--n-text-color":n,"--n-font-weight":r}}),c=a?n(`divider`,void 0,s,t):void 0;return{mergedClsPrefix:r,cssVars:a?void 0:s,themeClass:c?.themeClass,onRender:c?.onRender}},render(){var e;let{$slots:n,titlePlacement:r,vertical:i,dashed:o,cssVars:s,mergedClsPrefix:c}=this;return(e=this.onRender)==null||e.call(this),a(`div`,{role:`separator`,class:[`${c}-divider`,this.themeClass,{[`${c}-divider--vertical`]:i,[`${c}-divider--no-title`]:!n.default,[`${c}-divider--dashed`]:o,[`${c}-divider--title-position-${r}`]:n.default&&r}],style:s},i?null:a(`div`,{class:`${c}-divider__line ${c}-divider__line--left`}),!i&&n.default?a(t,null,a(`div`,{class:`${c}-divider__title`},this.$slots),a(`div`,{class:`${c}-divider__line ${c}-divider__line--right`})):null)}});export{h as t};