import{Cr as e,Fr as t,Gr as n,Tr as r,Ur as i,Xn as a,_n as o,ar as s,br as c,dn as l,er as u,et as d,fn as f,ir as p,or as m,ot as h,qn as g,rr as _,rt as v,st as y,tr as b,wn as x,xn as S,zn as C}from"./index-c0fIApk7.js";var w={closeIconSizeTiny:`12px`,closeIconSizeSmall:`12px`,closeIconSizeMedium:`14px`,closeIconSizeLarge:`14px`,closeSizeTiny:`16px`,closeSizeSmall:`16px`,closeSizeMedium:`18px`,closeSizeLarge:`18px`,padding:`0 7px`,closeMargin:`0 0 0 4px`};function T(e){let{textColor2:t,primaryColorHover:n,primaryColorPressed:r,primaryColor:i,infoColor:a,successColor:o,warningColor:s,errorColor:c,baseColor:l,borderColor:u,opacityDisabled:d,tagColor:f,closeIconColor:p,closeIconColorHover:m,closeIconColorPressed:h,borderRadiusSmall:_,fontSizeMini:v,fontSizeTiny:y,fontSizeSmall:b,fontSizeMedium:x,heightMini:S,heightTiny:C,heightSmall:T,heightMedium:E,closeColorHover:D,closeColorPressed:O,buttonColor2Hover:k,buttonColor2Pressed:A,fontWeightStrong:j}=e;return Object.assign(Object.assign({},w),{closeBorderRadius:_,heightTiny:S,heightSmall:C,heightMedium:T,heightLarge:E,borderRadius:_,opacityDisabled:d,fontSizeTiny:v,fontSizeSmall:y,fontSizeMedium:b,fontSizeLarge:x,fontWeightStrong:j,textColorCheckable:t,textColorHoverCheckable:t,textColorPressedCheckable:t,textColorChecked:l,colorCheckable:`#0000`,colorHoverCheckable:k,colorPressedCheckable:A,colorChecked:i,colorCheckedHover:n,colorCheckedPressed:r,border:`1px solid ${u}`,textColor:t,color:f,colorBordered:`rgb(250, 250, 252)`,closeIconColor:p,closeIconColorHover:m,closeIconColorPressed:h,closeColorHover:D,closeColorPressed:O,borderPrimary:`1px solid ${g(i,{alpha:.3})}`,textColorPrimary:i,colorPrimary:g(i,{alpha:.12}),colorBorderedPrimary:g(i,{alpha:.1}),closeIconColorPrimary:i,closeIconColorHoverPrimary:i,closeIconColorPressedPrimary:i,closeColorHoverPrimary:g(i,{alpha:.12}),closeColorPressedPrimary:g(i,{alpha:.18}),borderInfo:`1px solid ${g(a,{alpha:.3})}`,textColorInfo:a,colorInfo:g(a,{alpha:.12}),colorBorderedInfo:g(a,{alpha:.1}),closeIconColorInfo:a,closeIconColorHoverInfo:a,closeIconColorPressedInfo:a,closeColorHoverInfo:g(a,{alpha:.12}),closeColorPressedInfo:g(a,{alpha:.18}),borderSuccess:`1px solid ${g(o,{alpha:.3})}`,textColorSuccess:o,colorSuccess:g(o,{alpha:.12}),colorBorderedSuccess:g(o,{alpha:.1}),closeIconColorSuccess:o,closeIconColorHoverSuccess:o,closeIconColorPressedSuccess:o,closeColorHoverSuccess:g(o,{alpha:.12}),closeColorPressedSuccess:g(o,{alpha:.18}),borderWarning:`1px solid ${g(s,{alpha:.35})}`,textColorWarning:s,colorWarning:g(s,{alpha:.15}),colorBorderedWarning:g(s,{alpha:.12}),closeIconColorWarning:s,closeIconColorHoverWarning:s,closeIconColorPressedWarning:s,closeColorHoverWarning:g(s,{alpha:.12}),closeColorPressedWarning:g(s,{alpha:.18}),borderError:`1px solid ${g(c,{alpha:.23})}`,textColorError:c,colorError:g(c,{alpha:.1}),colorBorderedError:g(c,{alpha:.08}),closeIconColorError:c,closeIconColorHoverError:c,closeIconColorPressedError:c,closeColorHoverError:g(c,{alpha:.12}),closeColorPressedError:g(c,{alpha:.18})})}var E={name:`Tag`,common:d,self:T},D={color:Object,type:{type:String,default:`default`},round:Boolean,size:{type:String,default:`medium`},closable:Boolean,disabled:{type:Boolean,default:void 0}},O=b(`tag`,`
 --n-close-margin: var(--n-close-margin-top) var(--n-close-margin-right) var(--n-close-margin-bottom) var(--n-close-margin-left);
 white-space: nowrap;
 position: relative;
 box-sizing: border-box;
 cursor: default;
 display: inline-flex;
 align-items: center;
 flex-wrap: nowrap;
 padding: var(--n-padding);
 border-radius: var(--n-border-radius);
 color: var(--n-text-color);
 background-color: var(--n-color);
 transition: 
 border-color .3s var(--n-bezier),
 background-color .3s var(--n-bezier),
 color .3s var(--n-bezier),
 box-shadow .3s var(--n-bezier),
 opacity .3s var(--n-bezier);
 line-height: 1;
 height: var(--n-height);
 font-size: var(--n-font-size);
`,[p(`strong`,`
 font-weight: var(--n-font-weight-strong);
 `),_(`border`,`
 pointer-events: none;
 position: absolute;
 left: 0;
 right: 0;
 top: 0;
 bottom: 0;
 border-radius: inherit;
 border: var(--n-border);
 transition: border-color .3s var(--n-bezier);
 `),_(`icon`,`
 display: flex;
 margin: 0 4px 0 0;
 color: var(--n-text-color);
 transition: color .3s var(--n-bezier);
 font-size: var(--n-avatar-size-override);
 `),_(`avatar`,`
 display: flex;
 margin: 0 6px 0 0;
 `),_(`close`,`
 margin: var(--n-close-margin);
 transition:
 background-color .3s var(--n-bezier),
 color .3s var(--n-bezier);
 `),p(`round`,`
 padding: 0 calc(var(--n-height) / 3);
 border-radius: calc(var(--n-height) / 2);
 `,[_(`icon`,`
 margin: 0 4px 0 calc((var(--n-height) - 8px) / -2);
 `),_(`avatar`,`
 margin: 0 6px 0 calc((var(--n-height) - 8px) / -2);
 `),p(`closable`,`
 padding: 0 calc(var(--n-height) / 4) 0 calc(var(--n-height) / 3);
 `)]),p(`icon, avatar`,[p(`round`,`
 padding: 0 calc(var(--n-height) / 3) 0 calc(var(--n-height) / 2);
 `)]),p(`disabled`,`
 cursor: not-allowed !important;
 opacity: var(--n-opacity-disabled);
 `),p(`checkable`,`
 cursor: pointer;
 box-shadow: none;
 color: var(--n-text-color-checkable);
 background-color: var(--n-color-checkable);
 `,[s(`disabled`,[u(`&:hover`,`background-color: var(--n-color-hover-checkable);`,[s(`checked`,`color: var(--n-text-color-hover-checkable);`)]),u(`&:active`,`background-color: var(--n-color-pressed-checkable);`,[s(`checked`,`color: var(--n-text-color-pressed-checkable);`)])]),p(`checked`,`
 color: var(--n-text-color-checked);
 background-color: var(--n-color-checked);
 `,[s(`disabled`,[u(`&:hover`,`background-color: var(--n-color-checked-hover);`),u(`&:active`,`background-color: var(--n-color-checked-pressed);`)])])])]),k=Object.assign(Object.assign(Object.assign({},h.props),D),{bordered:{type:Boolean,default:void 0},checked:Boolean,checkable:Boolean,strong:Boolean,triggerClickOnClose:Boolean,onClose:[Array,Function],onMouseenter:Function,onMouseleave:Function,"onUpdate:checked":Function,onUpdateChecked:Function,internalCloseFocusable:{type:Boolean,default:!0},internalCloseIsButtonTag:{type:Boolean,default:!0},onCheckedChange:Function}),A=C(`n-tag`),j=e({name:`Tag`,props:k,slots:Object,setup(e){let r=i(null),{mergedBorderedRef:o,mergedClsPrefixRef:s,inlineThemeDisabled:u,mergedRtlRef:d}=f(e),p=h(`Tag`,`-tag`,O,E,e,s);t(A,{roundRef:n(e,`round`)});function g(){if(!e.disabled&&e.checkable){let{checked:t,onCheckedChange:n,onUpdateChecked:r,"onUpdate:checked":i}=e;r&&r(!t),i&&i(!t),n&&n(!t)}}function _(t){if(e.triggerClickOnClose||t.stopPropagation(),!e.disabled){let{onClose:n}=e;n&&S(n,t)}}let v={setTextContent(e){let{value:t}=r;t&&(t.textContent=e)}},b=y(`Tag`,d,s),C=c(()=>{let{type:t,size:n,color:{color:r,textColor:i}={}}=e,{common:{cubicBezierEaseInOut:s},self:{padding:c,closeMargin:l,borderRadius:u,opacityDisabled:d,textColorCheckable:f,textColorHoverCheckable:h,textColorPressedCheckable:g,textColorChecked:_,colorCheckable:v,colorHoverCheckable:y,colorPressedCheckable:b,colorChecked:x,colorCheckedHover:S,colorCheckedPressed:C,closeBorderRadius:w,fontWeightStrong:T,[m(`colorBordered`,t)]:E,[m(`closeSize`,n)]:D,[m(`closeIconSize`,n)]:O,[m(`fontSize`,n)]:k,[m(`height`,n)]:A,[m(`color`,t)]:j,[m(`textColor`,t)]:M,[m(`border`,t)]:N,[m(`closeIconColor`,t)]:P,[m(`closeIconColorHover`,t)]:F,[m(`closeIconColorPressed`,t)]:I,[m(`closeColorHover`,t)]:L,[m(`closeColorPressed`,t)]:R}}=p.value,z=a(l);return{"--n-font-weight-strong":T,"--n-avatar-size-override":`calc(${A} - 8px)`,"--n-bezier":s,"--n-border-radius":u,"--n-border":N,"--n-close-icon-size":O,"--n-close-color-pressed":R,"--n-close-color-hover":L,"--n-close-border-radius":w,"--n-close-icon-color":P,"--n-close-icon-color-hover":F,"--n-close-icon-color-pressed":I,"--n-close-icon-color-disabled":P,"--n-close-margin-top":z.top,"--n-close-margin-right":z.right,"--n-close-margin-bottom":z.bottom,"--n-close-margin-left":z.left,"--n-close-size":D,"--n-color":r||(o.value?E:j),"--n-color-checkable":v,"--n-color-checked":x,"--n-color-checked-hover":S,"--n-color-checked-pressed":C,"--n-color-hover-checkable":y,"--n-color-pressed-checkable":b,"--n-font-size":k,"--n-height":A,"--n-opacity-disabled":d,"--n-padding":c,"--n-text-color":i||M,"--n-text-color-checkable":f,"--n-text-color-checked":_,"--n-text-color-hover-checkable":h,"--n-text-color-pressed-checkable":g}}),w=u?l(`tag`,c(()=>{let t=``,{type:n,size:r,color:{color:i,textColor:a}={}}=e;return t+=n[0],t+=r[0],i&&(t+=`a${x(i)}`),a&&(t+=`b${x(a)}`),o.value&&(t+=`c`),t}),C,e):void 0;return Object.assign(Object.assign({},v),{rtlEnabled:b,mergedClsPrefix:s,contentRef:r,mergedBordered:o,handleClick:g,handleCloseClick:_,cssVars:u?void 0:C,themeClass:w?.themeClass,onRender:w?.onRender})},render(){var e;let{mergedClsPrefix:t,rtlEnabled:n,closable:i,color:{borderColor:a}={},round:s,onRender:c,$slots:l}=this;c?.();let u=o(l.avatar,e=>e&&r(`div`,{class:`${t}-tag__avatar`},e)),d=o(l.icon,e=>e&&r(`div`,{class:`${t}-tag__icon`},e));return r(`div`,{class:[`${t}-tag`,this.themeClass,{[`${t}-tag--rtl`]:n,[`${t}-tag--strong`]:this.strong,[`${t}-tag--disabled`]:this.disabled,[`${t}-tag--checkable`]:this.checkable,[`${t}-tag--checked`]:this.checkable&&this.checked,[`${t}-tag--round`]:s,[`${t}-tag--avatar`]:u,[`${t}-tag--icon`]:d,[`${t}-tag--closable`]:i}],style:this.cssVars,onClick:this.handleClick,onMouseenter:this.onMouseenter,onMouseleave:this.onMouseleave},d||u,r(`span`,{class:`${t}-tag__content`,ref:`contentRef`},(e=this.$slots).default?.call(e)),!this.checkable&&i?r(v,{clsPrefix:t,class:`${t}-tag__close`,disabled:this.disabled,onClick:this.handleCloseClick,focusable:this.internalCloseFocusable,round:s,isButtonTag:this.internalCloseIsButtonTag,absolute:!0}):null,!this.checkable&&this.mergedBordered?r(`div`,{class:`${t}-tag__border`,style:{borderColor:a}}):null)}});export{j as t};