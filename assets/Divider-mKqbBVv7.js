import{Cr as e,Er as t,Jn as n,Or as r,Qn as i,Xn as a,Z as o,Zn as s,an as c,in as l,ot as u,yr as d}from"./index-Cry21Dk1.js";var f={name:`Divider`,common:o,self:function(e){let{textColor1:t,dividerColor:n,fontWeightStrong:r}=e;return{textColor:t,color:n,fontWeight:r}}},p=n(`divider`,`
 position: relative;
 display: flex;
 width: 100%;
 box-sizing: border-box;
 font-size: 16px;
 color: var(--n-text-color);
 transition:
 color .3s var(--n-bezier),
 background-color .3s var(--n-bezier);
`,[i(`vertical`,`
 margin-top: 24px;
 margin-bottom: 24px;
 `,[i(`no-title`,`
 display: flex;
 align-items: center;
 `)]),a(`title`,`
 display: flex;
 align-items: center;
 margin-left: 12px;
 margin-right: 12px;
 white-space: nowrap;
 font-weight: var(--n-font-weight);
 `),s(`title-position-left`,[a(`line`,[s(`left`,{width:`28px`})])]),s(`title-position-right`,[a(`line`,[s(`right`,{width:`28px`})])]),s(`dashed`,[a(`line`,`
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
 `),a(`line`,`
 border: none;
 transition: background-color .3s var(--n-bezier), border-color .3s var(--n-bezier);
 height: 1px;
 width: 100%;
 margin: 0;
 `),i(`dashed`,[a(`line`,{backgroundColor:`var(--n-color)`})]),s(`dashed`,[a(`line`,{borderColor:`var(--n-color)`})]),s(`vertical`,{backgroundColor:`var(--n-color)`})]),m=Object.assign(Object.assign({},u.props),{titlePlacement:{type:String,default:`center`},dashed:Boolean,vertical:Boolean}),h=t({name:`Divider`,props:m,setup(t){let{mergedClsPrefixRef:n,inlineThemeDisabled:r}=c(t),i=u(`Divider`,`-divider`,p,f,t,n),a=e(()=>{let{common:{cubicBezierEaseInOut:e},self:{color:t,textColor:n,fontWeight:r}}=i.value;return{"--n-bezier":e,"--n-color":t,"--n-text-color":n,"--n-font-weight":r}}),o=r?l(`divider`,void 0,a,t):void 0;return{mergedClsPrefix:n,cssVars:r?void 0:a,themeClass:o?.themeClass,onRender:o?.onRender}},render(){var e;let{$slots:t,titlePlacement:n,vertical:i,dashed:a,cssVars:o,mergedClsPrefix:s}=this;return(e=this.onRender)==null||e.call(this),r(`div`,{role:`separator`,class:[`${s}-divider`,this.themeClass,{[`${s}-divider--vertical`]:i,[`${s}-divider--no-title`]:!t.default,[`${s}-divider--dashed`]:a,[`${s}-divider--title-position-${n}`]:t.default&&n}],style:o},i?null:r(`div`,{class:`${s}-divider__line ${s}-divider__line--left`}),!i&&t.default?r(d,null,r(`div`,{class:`${s}-divider__title`},this.$slots),r(`div`,{class:`${s}-divider__line ${s}-divider__line--right`})):null)}});export{h as t};