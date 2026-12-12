import{$ as e,$n as t,Fn as n,Kn as r,Un as i,Vr as a,X as o,Xn as s,Zn as c,_n as l,bn as u,cn as d,er as f,gr as p,jr as m,nr as h,nt as g,pn as _,rt as v,sn as y,tr as b,xr as x,yr as S,zr as C}from"./index-D2Amt1wy.js";var w={closeIconSizeTiny:`12px`,closeIconSizeSmall:`12px`,closeIconSizeMedium:`14px`,closeIconSizeLarge:`14px`,closeSizeTiny:`16px`,closeSizeSmall:`16px`,closeSizeMedium:`18px`,closeSizeLarge:`18px`,padding:`0 7px`,closeMargin:`0 0 0 4px`};function T(e){let{textColor2:t,primaryColorHover:n,primaryColorPressed:r,primaryColor:a,infoColor:o,successColor:s,warningColor:c,errorColor:l,baseColor:u,borderColor:d,opacityDisabled:f,tagColor:p,closeIconColor:m,closeIconColorHover:h,closeIconColorPressed:g,borderRadiusSmall:_,fontSizeMini:v,fontSizeTiny:y,fontSizeSmall:b,fontSizeMedium:x,heightMini:S,heightTiny:C,heightSmall:T,heightMedium:E,closeColorHover:D,closeColorPressed:O,buttonColor2Hover:k,buttonColor2Pressed:A,fontWeightStrong:j}=e;return Object.assign(Object.assign({},w),{closeBorderRadius:_,heightTiny:S,heightSmall:C,heightMedium:T,heightLarge:E,borderRadius:_,opacityDisabled:f,fontSizeTiny:v,fontSizeSmall:y,fontSizeMedium:b,fontSizeLarge:x,fontWeightStrong:j,textColorCheckable:t,textColorHoverCheckable:t,textColorPressedCheckable:t,textColorChecked:u,colorCheckable:`#0000`,colorHoverCheckable:k,colorPressedCheckable:A,colorChecked:a,colorCheckedHover:n,colorCheckedPressed:r,border:`1px solid ${d}`,textColor:t,color:p,colorBordered:`rgb(250, 250, 252)`,closeIconColor:m,closeIconColorHover:h,closeIconColorPressed:g,closeColorHover:D,closeColorPressed:O,borderPrimary:`1px solid ${i(a,{alpha:.3})}`,textColorPrimary:a,colorPrimary:i(a,{alpha:.12}),colorBorderedPrimary:i(a,{alpha:.1}),closeIconColorPrimary:a,closeIconColorHoverPrimary:a,closeIconColorPressedPrimary:a,closeColorHoverPrimary:i(a,{alpha:.12}),closeColorPressedPrimary:i(a,{alpha:.18}),borderInfo:`1px solid ${i(o,{alpha:.3})}`,textColorInfo:o,colorInfo:i(o,{alpha:.12}),colorBorderedInfo:i(o,{alpha:.1}),closeIconColorInfo:o,closeIconColorHoverInfo:o,closeIconColorPressedInfo:o,closeColorHoverInfo:i(o,{alpha:.12}),closeColorPressedInfo:i(o,{alpha:.18}),borderSuccess:`1px solid ${i(s,{alpha:.3})}`,textColorSuccess:s,colorSuccess:i(s,{alpha:.12}),colorBorderedSuccess:i(s,{alpha:.1}),closeIconColorSuccess:s,closeIconColorHoverSuccess:s,closeIconColorPressedSuccess:s,closeColorHoverSuccess:i(s,{alpha:.12}),closeColorPressedSuccess:i(s,{alpha:.18}),borderWarning:`1px solid ${i(c,{alpha:.35})}`,textColorWarning:c,colorWarning:i(c,{alpha:.15}),colorBorderedWarning:i(c,{alpha:.12}),closeIconColorWarning:c,closeIconColorHoverWarning:c,closeIconColorPressedWarning:c,closeColorHoverWarning:i(c,{alpha:.12}),closeColorPressedWarning:i(c,{alpha:.18}),borderError:`1px solid ${i(l,{alpha:.23})}`,textColorError:l,colorError:i(l,{alpha:.1}),colorBorderedError:i(l,{alpha:.08}),closeIconColorError:l,closeIconColorHoverError:l,closeIconColorPressedError:l,closeColorHoverError:i(l,{alpha:.12}),closeColorPressedError:i(l,{alpha:.18})})}var E={name:`Tag`,common:o,self:T},D={color:Object,type:{type:String,default:`default`},round:Boolean,size:{type:String,default:`medium`},closable:Boolean,disabled:{type:Boolean,default:void 0}},O=c(`tag`,`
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
`,[f(`strong`,`
 font-weight: var(--n-font-weight-strong);
 `),t(`border`,`
 pointer-events: none;
 position: absolute;
 left: 0;
 right: 0;
 top: 0;
 bottom: 0;
 border-radius: inherit;
 border: var(--n-border);
 transition: border-color .3s var(--n-bezier);
 `),t(`icon`,`
 display: flex;
 margin: 0 4px 0 0;
 color: var(--n-text-color);
 transition: color .3s var(--n-bezier);
 font-size: var(--n-avatar-size-override);
 `),t(`avatar`,`
 display: flex;
 margin: 0 6px 0 0;
 `),t(`close`,`
 margin: var(--n-close-margin);
 transition:
 background-color .3s var(--n-bezier),
 color .3s var(--n-bezier);
 `),f(`round`,`
 padding: 0 calc(var(--n-height) / 3);
 border-radius: calc(var(--n-height) / 2);
 `,[t(`icon`,`
 margin: 0 4px 0 calc((var(--n-height) - 8px) / -2);
 `),t(`avatar`,`
 margin: 0 6px 0 calc((var(--n-height) - 8px) / -2);
 `),f(`closable`,`
 padding: 0 calc(var(--n-height) / 4) 0 calc(var(--n-height) / 3);
 `)]),f(`icon, avatar`,[f(`round`,`
 padding: 0 calc(var(--n-height) / 3) 0 calc(var(--n-height) / 2);
 `)]),f(`disabled`,`
 cursor: not-allowed !important;
 opacity: var(--n-opacity-disabled);
 `),f(`checkable`,`
 cursor: pointer;
 box-shadow: none;
 color: var(--n-text-color-checkable);
 background-color: var(--n-color-checkable);
 `,[b(`disabled`,[s(`&:hover`,`background-color: var(--n-color-hover-checkable);`,[b(`checked`,`color: var(--n-text-color-hover-checkable);`)]),s(`&:active`,`background-color: var(--n-color-pressed-checkable);`,[b(`checked`,`color: var(--n-text-color-pressed-checkable);`)])]),f(`checked`,`
 color: var(--n-text-color-checked);
 background-color: var(--n-color-checked);
 `,[b(`disabled`,[s(`&:hover`,`background-color: var(--n-color-checked-hover);`),s(`&:active`,`background-color: var(--n-color-checked-pressed);`)])])])]),k=Object.assign(Object.assign(Object.assign({},g.props),D),{bordered:{type:Boolean,default:void 0},checked:Boolean,checkable:Boolean,strong:Boolean,triggerClickOnClose:Boolean,onClose:[Array,Function],onMouseenter:Function,onMouseleave:Function,"onUpdate:checked":Function,onUpdateChecked:Function,internalCloseFocusable:{type:Boolean,default:!0},internalCloseIsButtonTag:{type:Boolean,default:!0},onCheckedChange:Function}),A=n(`n-tag`),j=S({name:`Tag`,props:k,slots:Object,setup(e){let t=C(null),{mergedBorderedRef:n,mergedClsPrefixRef:i,inlineThemeDisabled:o,mergedRtlRef:s}=d(e),c=g(`Tag`,`-tag`,O,E,e,i);m(A,{roundRef:a(e,`round`)});function f(){if(!e.disabled&&e.checkable){let{checked:t,onCheckedChange:n,onUpdateChecked:r,"onUpdate:checked":i}=e;r&&r(!t),i&&i(!t),n&&n(!t)}}function _(t){if(e.triggerClickOnClose||t.stopPropagation(),!e.disabled){let{onClose:n}=e;n&&l(n,t)}}let b={setTextContent(e){let{value:n}=t;n&&(n.textContent=e)}},x=v(`Tag`,s,i),S=p(()=>{let{type:t,size:i,color:{color:a,textColor:o}={}}=e,{common:{cubicBezierEaseInOut:s},self:{padding:l,closeMargin:u,borderRadius:d,opacityDisabled:f,textColorCheckable:p,textColorHoverCheckable:m,textColorPressedCheckable:g,textColorChecked:_,colorCheckable:v,colorHoverCheckable:y,colorPressedCheckable:b,colorChecked:x,colorCheckedHover:S,colorCheckedPressed:C,closeBorderRadius:w,fontWeightStrong:T,[h(`colorBordered`,t)]:E,[h(`closeSize`,i)]:D,[h(`closeIconSize`,i)]:O,[h(`fontSize`,i)]:k,[h(`height`,i)]:A,[h(`color`,t)]:j,[h(`textColor`,t)]:M,[h(`border`,t)]:N,[h(`closeIconColor`,t)]:P,[h(`closeIconColorHover`,t)]:F,[h(`closeIconColorPressed`,t)]:I,[h(`closeColorHover`,t)]:L,[h(`closeColorPressed`,t)]:R}}=c.value,z=r(u);return{"--n-font-weight-strong":T,"--n-avatar-size-override":`calc(${A} - 8px)`,"--n-bezier":s,"--n-border-radius":d,"--n-border":N,"--n-close-icon-size":O,"--n-close-color-pressed":R,"--n-close-color-hover":L,"--n-close-border-radius":w,"--n-close-icon-color":P,"--n-close-icon-color-hover":F,"--n-close-icon-color-pressed":I,"--n-close-icon-color-disabled":P,"--n-close-margin-top":z.top,"--n-close-margin-right":z.right,"--n-close-margin-bottom":z.bottom,"--n-close-margin-left":z.left,"--n-close-size":D,"--n-color":a||(n.value?E:j),"--n-color-checkable":v,"--n-color-checked":x,"--n-color-checked-hover":S,"--n-color-checked-pressed":C,"--n-color-hover-checkable":y,"--n-color-pressed-checkable":b,"--n-font-size":k,"--n-height":A,"--n-opacity-disabled":f,"--n-padding":l,"--n-text-color":o||M,"--n-text-color-checkable":p,"--n-text-color-checked":_,"--n-text-color-hover-checkable":m,"--n-text-color-pressed-checkable":g}}),w=o?y(`tag`,p(()=>{let t=``,{type:r,size:i,color:{color:a,textColor:o}={}}=e;return t+=r[0],t+=i[0],a&&(t+=`a${u(a)}`),o&&(t+=`b${u(o)}`),n.value&&(t+=`c`),t}),S,e):void 0;return Object.assign(Object.assign({},b),{rtlEnabled:x,mergedClsPrefix:i,contentRef:t,mergedBordered:n,handleClick:f,handleCloseClick:_,cssVars:o?void 0:S,themeClass:w?.themeClass,onRender:w?.onRender})},render(){var t;let{mergedClsPrefix:n,rtlEnabled:r,closable:i,color:{borderColor:a}={},round:o,onRender:s,$slots:c}=this;s?.();let l=_(c.avatar,e=>e&&x(`div`,{class:`${n}-tag__avatar`},e)),u=_(c.icon,e=>e&&x(`div`,{class:`${n}-tag__icon`},e));return x(`div`,{class:[`${n}-tag`,this.themeClass,{[`${n}-tag--rtl`]:r,[`${n}-tag--strong`]:this.strong,[`${n}-tag--disabled`]:this.disabled,[`${n}-tag--checkable`]:this.checkable,[`${n}-tag--checked`]:this.checkable&&this.checked,[`${n}-tag--round`]:o,[`${n}-tag--avatar`]:l,[`${n}-tag--icon`]:u,[`${n}-tag--closable`]:i}],style:this.cssVars,onClick:this.handleClick,onMouseenter:this.onMouseenter,onMouseleave:this.onMouseleave},u||l,x(`span`,{class:`${n}-tag__content`,ref:`contentRef`},(t=this.$slots).default?.call(t)),!this.checkable&&i?x(e,{clsPrefix:n,class:`${n}-tag__close`,disabled:this.disabled,onClick:this.handleCloseClick,focusable:this.internalCloseFocusable,round:o,isButtonTag:this.internalCloseIsButtonTag,absolute:!0}):null,!this.checkable&&this.mergedBordered?x(`div`,{class:`${n}-tag__border`,style:{borderColor:a}}):null)}});export{j as t};