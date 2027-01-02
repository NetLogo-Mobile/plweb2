import{$n as e,Bn as t,Dr as n,Jn as r,Pn as i,Qn as a,Un as o,Xn as s,Xr as c,Z as l,Zn as u,an as d,ct as f,et as p,fn as m,in as h,kr as g,ot as _,qn as v,qr as y,vn as b,wr as x,xn as S,zr as C}from"./index-BNHBC4ik.js";var w={closeIconSizeTiny:`12px`,closeIconSizeSmall:`12px`,closeIconSizeMedium:`14px`,closeIconSizeLarge:`14px`,closeSizeTiny:`16px`,closeSizeSmall:`16px`,closeSizeMedium:`18px`,closeSizeLarge:`18px`,padding:`0 7px`,closeMargin:`0 0 0 4px`},T={name:`Tag`,common:l,self:function(e){let{textColor2:n,primaryColorHover:r,primaryColorPressed:i,primaryColor:a,infoColor:o,successColor:s,warningColor:c,errorColor:l,baseColor:u,borderColor:d,opacityDisabled:f,tagColor:p,closeIconColor:m,closeIconColorHover:h,closeIconColorPressed:g,borderRadiusSmall:_,fontSizeMini:v,fontSizeTiny:y,fontSizeSmall:b,fontSizeMedium:x,heightMini:S,heightTiny:C,heightSmall:T,heightMedium:E,closeColorHover:D,closeColorPressed:O,buttonColor2Hover:k,buttonColor2Pressed:A,fontWeightStrong:j}=e;return Object.assign(Object.assign({},w),{closeBorderRadius:_,heightTiny:S,heightSmall:C,heightMedium:T,heightLarge:E,borderRadius:_,opacityDisabled:f,fontSizeTiny:v,fontSizeSmall:y,fontSizeMedium:b,fontSizeLarge:x,fontWeightStrong:j,textColorCheckable:n,textColorHoverCheckable:n,textColorPressedCheckable:n,textColorChecked:u,colorCheckable:`#0000`,colorHoverCheckable:k,colorPressedCheckable:A,colorChecked:a,colorCheckedHover:r,colorCheckedPressed:i,border:`1px solid ${d}`,textColor:n,color:p,colorBordered:`rgb(250, 250, 252)`,closeIconColor:m,closeIconColorHover:h,closeIconColorPressed:g,closeColorHover:D,closeColorPressed:O,borderPrimary:`1px solid ${t(a,{alpha:.3})}`,textColorPrimary:a,colorPrimary:t(a,{alpha:.12}),colorBorderedPrimary:t(a,{alpha:.1}),closeIconColorPrimary:a,closeIconColorHoverPrimary:a,closeIconColorPressedPrimary:a,closeColorHoverPrimary:t(a,{alpha:.12}),closeColorPressedPrimary:t(a,{alpha:.18}),borderInfo:`1px solid ${t(o,{alpha:.3})}`,textColorInfo:o,colorInfo:t(o,{alpha:.12}),colorBorderedInfo:t(o,{alpha:.1}),closeIconColorInfo:o,closeIconColorHoverInfo:o,closeIconColorPressedInfo:o,closeColorHoverInfo:t(o,{alpha:.12}),closeColorPressedInfo:t(o,{alpha:.18}),borderSuccess:`1px solid ${t(s,{alpha:.3})}`,textColorSuccess:s,colorSuccess:t(s,{alpha:.12}),colorBorderedSuccess:t(s,{alpha:.1}),closeIconColorSuccess:s,closeIconColorHoverSuccess:s,closeIconColorPressedSuccess:s,closeColorHoverSuccess:t(s,{alpha:.12}),closeColorPressedSuccess:t(s,{alpha:.18}),borderWarning:`1px solid ${t(c,{alpha:.35})}`,textColorWarning:c,colorWarning:t(c,{alpha:.15}),colorBorderedWarning:t(c,{alpha:.12}),closeIconColorWarning:c,closeIconColorHoverWarning:c,closeIconColorPressedWarning:c,closeColorHoverWarning:t(c,{alpha:.12}),closeColorPressedWarning:t(c,{alpha:.18}),borderError:`1px solid ${t(l,{alpha:.23})}`,textColorError:l,colorError:t(l,{alpha:.1}),colorBorderedError:t(l,{alpha:.08}),closeIconColorError:l,closeIconColorHoverError:l,closeIconColorPressedError:l,closeColorHoverError:t(l,{alpha:.12}),closeColorPressedError:t(l,{alpha:.18})})}},E={color:Object,type:{type:String,default:`default`},round:Boolean,size:{type:String,default:`medium`},closable:Boolean,disabled:{type:Boolean,default:void 0}},D=r(`tag`,`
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
`,[u(`strong`,`
 font-weight: var(--n-font-weight-strong);
 `),s(`border`,`
 pointer-events: none;
 position: absolute;
 left: 0;
 right: 0;
 top: 0;
 bottom: 0;
 border-radius: inherit;
 border: var(--n-border);
 transition: border-color .3s var(--n-bezier);
 `),s(`icon`,`
 display: flex;
 margin: 0 4px 0 0;
 color: var(--n-text-color);
 transition: color .3s var(--n-bezier);
 font-size: var(--n-avatar-size-override);
 `),s(`avatar`,`
 display: flex;
 margin: 0 6px 0 0;
 `),s(`close`,`
 margin: var(--n-close-margin);
 transition:
 background-color .3s var(--n-bezier),
 color .3s var(--n-bezier);
 `),u(`round`,`
 padding: 0 calc(var(--n-height) / 3);
 border-radius: calc(var(--n-height) / 2);
 `,[s(`icon`,`
 margin: 0 4px 0 calc((var(--n-height) - 8px) / -2);
 `),s(`avatar`,`
 margin: 0 6px 0 calc((var(--n-height) - 8px) / -2);
 `),u(`closable`,`
 padding: 0 calc(var(--n-height) / 4) 0 calc(var(--n-height) / 3);
 `)]),u(`icon, avatar`,[u(`round`,`
 padding: 0 calc(var(--n-height) / 3) 0 calc(var(--n-height) / 2);
 `)]),u(`disabled`,`
 cursor: not-allowed !important;
 opacity: var(--n-opacity-disabled);
 `),u(`checkable`,`
 cursor: pointer;
 box-shadow: none;
 color: var(--n-text-color-checkable);
 background-color: var(--n-color-checkable);
 `,[a(`disabled`,[v(`&:hover`,`background-color: var(--n-color-hover-checkable);`,[a(`checked`,`color: var(--n-text-color-hover-checkable);`)]),v(`&:active`,`background-color: var(--n-color-pressed-checkable);`,[a(`checked`,`color: var(--n-text-color-pressed-checkable);`)])]),u(`checked`,`
 color: var(--n-text-color-checked);
 background-color: var(--n-color-checked);
 `,[a(`disabled`,[v(`&:hover`,`background-color: var(--n-color-checked-hover);`),v(`&:active`,`background-color: var(--n-color-checked-pressed);`)])])])]),O=Object.assign(Object.assign(Object.assign({},_.props),E),{bordered:{type:Boolean,default:void 0},checked:Boolean,checkable:Boolean,strong:Boolean,triggerClickOnClose:Boolean,onClose:[Array,Function],onMouseenter:Function,onMouseleave:Function,"onUpdate:checked":Function,onUpdateChecked:Function,internalCloseFocusable:{type:Boolean,default:!0},internalCloseIsButtonTag:{type:Boolean,default:!0},onCheckedChange:Function}),k=i(`n-tag`),A=n({name:`Tag`,props:O,slots:Object,setup(t){let n=y(null),{mergedBorderedRef:r,mergedClsPrefixRef:i,inlineThemeDisabled:a,mergedRtlRef:s}=d(t),l=_(`Tag`,`-tag`,D,T,t,i);C(k,{roundRef:c(t,`round`)});let u={setTextContent(e){let{value:t}=n;t&&(t.textContent=e)}},p=f(`Tag`,s,i),m=x(()=>{let{type:n,size:i,color:{color:a,textColor:s}={}}=t,{common:{cubicBezierEaseInOut:c},self:{padding:u,closeMargin:d,borderRadius:f,opacityDisabled:p,textColorCheckable:m,textColorHoverCheckable:h,textColorPressedCheckable:g,textColorChecked:_,colorCheckable:v,colorHoverCheckable:y,colorPressedCheckable:b,colorChecked:x,colorCheckedHover:S,colorCheckedPressed:C,closeBorderRadius:w,fontWeightStrong:T,[e(`colorBordered`,n)]:E,[e(`closeSize`,i)]:D,[e(`closeIconSize`,i)]:O,[e(`fontSize`,i)]:k,[e(`height`,i)]:A,[e(`color`,n)]:j,[e(`textColor`,n)]:M,[e(`border`,n)]:N,[e(`closeIconColor`,n)]:P,[e(`closeIconColorHover`,n)]:F,[e(`closeIconColorPressed`,n)]:I,[e(`closeColorHover`,n)]:L,[e(`closeColorPressed`,n)]:R}}=l.value,z=o(d);return{"--n-font-weight-strong":T,"--n-avatar-size-override":`calc(${A} - 8px)`,"--n-bezier":c,"--n-border-radius":f,"--n-border":N,"--n-close-icon-size":O,"--n-close-color-pressed":R,"--n-close-color-hover":L,"--n-close-border-radius":w,"--n-close-icon-color":P,"--n-close-icon-color-hover":F,"--n-close-icon-color-pressed":I,"--n-close-icon-color-disabled":P,"--n-close-margin-top":z.top,"--n-close-margin-right":z.right,"--n-close-margin-bottom":z.bottom,"--n-close-margin-left":z.left,"--n-close-size":D,"--n-color":a||(r.value?E:j),"--n-color-checkable":v,"--n-color-checked":x,"--n-color-checked-hover":S,"--n-color-checked-pressed":C,"--n-color-hover-checkable":y,"--n-color-pressed-checkable":b,"--n-font-size":k,"--n-height":A,"--n-opacity-disabled":p,"--n-padding":u,"--n-text-color":s||M,"--n-text-color-checkable":m,"--n-text-color-checked":_,"--n-text-color-hover-checkable":h,"--n-text-color-pressed-checkable":g}}),g=a?h(`tag`,x(()=>{let e=``,{type:n,size:i,color:{color:a,textColor:o}={}}=t;return e+=n[0],e+=i[0],a&&(e+=`a${S(a)}`),o&&(e+=`b${S(o)}`),r.value&&(e+=`c`),e}),m,t):void 0;return Object.assign(Object.assign({},u),{rtlEnabled:p,mergedClsPrefix:i,contentRef:n,mergedBordered:r,handleClick:function(){if(!t.disabled&&t.checkable){let{checked:e,onCheckedChange:n,onUpdateChecked:r,"onUpdate:checked":i}=t;r&&r(!e),i&&i(!e),n&&n(!e)}},handleCloseClick:function(e){if(t.triggerClickOnClose||e.stopPropagation(),!t.disabled){let{onClose:n}=t;n&&b(n,e)}},cssVars:a?void 0:m,themeClass:g?.themeClass,onRender:g?.onRender})},render(){var e;let{mergedClsPrefix:t,rtlEnabled:n,closable:r,color:{borderColor:i}={},round:a,onRender:o,$slots:s}=this;o?.();let c=m(s.avatar,e=>e&&g(`div`,{class:`${t}-tag__avatar`},e)),l=m(s.icon,e=>e&&g(`div`,{class:`${t}-tag__icon`},e));return g(`div`,{class:[`${t}-tag`,this.themeClass,{[`${t}-tag--rtl`]:n,[`${t}-tag--strong`]:this.strong,[`${t}-tag--disabled`]:this.disabled,[`${t}-tag--checkable`]:this.checkable,[`${t}-tag--checked`]:this.checkable&&this.checked,[`${t}-tag--round`]:a,[`${t}-tag--avatar`]:c,[`${t}-tag--icon`]:l,[`${t}-tag--closable`]:r}],style:this.cssVars,onClick:this.handleClick,onMouseenter:this.onMouseenter,onMouseleave:this.onMouseleave},l||c,g(`span`,{class:`${t}-tag__content`,ref:`contentRef`},(e=this.$slots).default?.call(e)),!this.checkable&&r?g(p,{clsPrefix:t,class:`${t}-tag__close`,disabled:this.disabled,onClick:this.handleCloseClick,focusable:this.internalCloseFocusable,round:a,isButtonTag:this.internalCloseIsButtonTag,absolute:!0}):null,!this.checkable&&this.mergedBordered?g(`div`,{class:`${t}-tag__border`,style:{borderColor:i}}):null)}});export{A as t};