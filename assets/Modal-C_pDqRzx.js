import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{G as n,n as r,nt as i,t as a}from"./iframe-DxT2znWy.js";import{n as o,t as s}from"./clsx-IgXmugU6.js";import{C as c,D as l,S as u,_ as d,b as f,c as p,g as m,i as h,n as g,o as _,p as v,r as y,u as b,x as ee}from"./use-sync-refs-DUtnanXV.js";import{_ as x,b as S,g as C,n as te,o as w,p as ne,t as T,u as E,v as re}from"./keyboard-CwHZTn1g.js";import{n as ie,r as D,t as ae}from"./description-BADBj-LX.js";import{n as O,r as k,t as A}from"./hidden-DDMDI0ko.js";import{n as oe,t as se}from"./close-provider-CZ4lzK1y.js";import{A as ce,B as le,F as ue,H as de,I as j,L as M,M as N,P as fe,R as pe,S as P,a as me,c as he,f as ge,h as _e,i as ve,j as F,k as I,l as ye,m as be,n as xe,o as Se,p as Ce,r as we,s as Te,t as Ee,u as De,z as Oe}from"./portal-D11YBmov.js";import{n as ke,t as Ae}from"./use-inert-others-lGN_ocnV.js";import{n as je,t as Me}from"./use-event-listener-Bs69yJYk.js";import{a as Ne,i as Pe,n as Fe,r as Ie}from"./open-closed-CidXmdfQ.js";import{i as Le,n as Re,r as ze,t as Be}from"./active-element-history-D6NZ53OU.js";import{n as Ve,t as He}from"./use-server-handoff-complete-C48-0uEE.js";import{a as Ue,i as We,n as Ge,o as Ke,r as qe,s as Je,t as L}from"./use-tab-direction-BFskDAY8.js";import{a as Ye,i as Xe,n as Ze,r as Qe,t as $e}from"./transition-2gsV-7BD.js";import{i as et,r as tt,t as nt}from"./logging-D6GpupKm.js";import{n as rt,t as it}from"./Heading-Dc9cf_SV.js";import{n as at,r as ot}from"./IconProvider-DqdhT-_f.js";import{n as st,r as ct}from"./Text-BCt9D9vA.js";import{n as lt,t as ut}from"./Button-BFhzKXr5.js";import{n as dt,t as ft}from"./ButtonGroup-Cvuo6uSa.js";import{n as pt,t as mt}from"./ScrollWrapper-bmJpMzj3.js";function ht(e,t=typeof document<`u`?document.defaultView:null,n){let r=j(e,`escape`);Me(t,`keydown`,e=>{r&&(e.defaultPrevented||e.key===te.Escape&&n(e))})}function gt(){return(gt=t((()=>{T(),je(),M()})))()}function _t(){let[e]=(0,vt.useState)(()=>typeof window<`u`&&typeof window.matchMedia==`function`?window.matchMedia(`(pointer: coarse)`):null),[t,n]=(0,vt.useState)(e?.matches??!1);return ee(()=>{if(!e)return;function t(e){n(e.matches)}return e.addEventListener(`change`,t),()=>e.removeEventListener(`change`,t)},[e]),t}var vt;function yt(){return(yt=t((()=>{vt=i(),f()})))()}function bt(e){if(!e)return new Set;if(typeof e==`function`)return new Set(e());let t=new Set;for(let n of e.current)ne(n.current)&&t.add(n.current);return t}function xt(e,t){let n=(0,R.useRef)(null),r=y(n,t),{initialFocus:i,initialFocusFallback:a,containers:o,features:s=15,...l}=e;Ve()||(s=0);let u=Ce(n.current);Ct(s,{ownerDocument:u});let f=wt(s,{ownerDocument:u,container:n,initialFocus:i,initialFocusFallback:a});Tt(s,{ownerDocument:u,container:n,containers:o,previousActiveElement:f});let p=qe(),m=d(e=>{if(!E(n.current))return;let t=n.current;(e=>e())(()=>{v(p.current,{[L.Forwards]:()=>{F(t,I.First,{skipElements:[e.relatedTarget,a]})},[L.Backwards]:()=>{F(t,I.Last,{skipElements:[e.relatedTarget,a]})}})})}),h=j(!!(s&2),`focus-trap#tab-lock`),g=c(),b=(0,R.useRef)(!1),ee={ref:r,onKeyDown(e){e.key==`Tab`&&(b.current=!0,g.requestAnimationFrame(()=>{b.current=!1}))},onBlur(e){if(!(s&4))return;let t=bt(o);E(n.current)&&t.add(n.current);let r=e.relatedTarget;w(r)&&r.dataset.headlessuiFocusGuard!==`true`&&(Et(t,r)||(b.current?F(n.current,v(p.current,{[L.Forwards]:()=>I.Next,[L.Backwards]:()=>I.Previous})|I.WrapAround,{relativeTo:e.target}):w(e.target)&&N(e.target)))}},x=_();return R.createElement(R.Fragment,null,h&&R.createElement(A,{as:`button`,type:`button`,"data-headlessui-focus-guard":!0,onFocus:m,features:k.Focusable}),x({ourProps:ee,theirProps:l,defaultTag:Dt,name:`FocusTrap`}),h&&R.createElement(A,{as:`button`,type:`button`,"data-headlessui-focus-guard":!0,onFocus:m,features:k.Focusable}))}function St(e=!0){let t=(0,R.useRef)(Re.slice());return Le(([e],[n])=>{n===!0&&e===!1&&l(()=>{t.current.splice(0)}),n===!1&&e===!0&&(t.current=Re.slice())},[e,Re,t]),d(()=>t.current.find(e=>e!=null&&e.isConnected)??null)}function Ct(e,{ownerDocument:t}){let n=!!(e&8),r=St(n);Le(()=>{n||re(t?.body)&&N(r())},[n]),Te(()=>{n&&N(r())})}function wt(e,{ownerDocument:t,container:n,initialFocus:r,initialFocusFallback:i}){let a=(0,R.useRef)(null),o=j(!!(e&1),`focus-trap#initial-focus`),s=Xe();return Le(()=>{if(e===0)return;if(!o){i!=null&&i.current&&N(i.current);return}let c=n.current;c&&l(()=>{if(!s.current)return;let n=t?.activeElement;if(r!=null&&r.current){if(r?.current===n){a.current=n;return}}else if(c.contains(n)){a.current=n;return}if(r!=null&&r.current)N(r.current);else{if(e&16){if(F(c,I.First|I.AutoFocus)!==P.Error)return}else if(F(c,I.First)!==P.Error)return;if(i!=null&&i.current&&(N(i.current),t?.activeElement===i.current))return;console.warn(`There are no focusable elements inside the <FocusTrap />`)}a.current=t?.activeElement})},[i,o,e]),a}function Tt(e,{ownerDocument:t,container:n,containers:r,previousActiveElement:i}){let a=Xe(),o=!!(e&4);Me(t?.defaultView,`focus`,e=>{if(!o||!a.current)return;let t=bt(r);E(n.current)&&t.add(n.current);let s=i.current;if(!s)return;let c=e.target;E(c)?Et(t,c)?(i.current=c,N(c)):(e.preventDefault(),e.stopPropagation(),N(s)):N(i.current)},!0)}function Et(e,t){for(let n of e)if(n.contains(t))return!0;return!1}var R,Dt,z,Ot,kt;function At(){return(At=t((()=>{R=e(i(),1),u(),m(),je(),Ye(),M(),he(),ge(),He(),g(),Ge(),ze(),O(),Be(),ce(),S(),b(),Dt=`div`,z=(e=>(e[e.None=0]=`None`,e[e.InitialFocus=1]=`InitialFocus`,e[e.TabLock=2]=`TabLock`,e[e.FocusLock=4]=`FocusLock`,e[e.RestoreFocus=8]=`RestoreFocus`,e[e.AutoFocus=16]=`AutoFocus`,e))(z||{}),Ot=p(xt),kt=Object.assign(Ot,{features:z})})))()}function B(e){let t=(0,V.useContext)(H);if(t===null){let t=Error(`<${e} /> is missing a parent <Dialog /> component.`);throw Error.captureStackTrace&&Error.captureStackTrace(t,B),t}return t}function jt(e,t){return v(t.type,Rt,e,t)}function Mt(e,t){let{transition:n=!1,open:r,...i}=e,a=Ne(),o=e.hasOwnProperty(`open`)||a!==null,s=e.hasOwnProperty(`onClose`);if(!o&&!s)throw Error("You have to provide an `open` and an `onClose` prop to the `Dialog` component.");if(!o)throw Error("You provided an `onClose` prop to the `Dialog`, but forgot an `open` prop.");if(!s)throw Error("You provided an `open` prop to the `Dialog`, but forgot an `onClose` prop.");if(!a&&typeof e.open!=`boolean`)throw Error(`You provided an \`open\` prop to the \`Dialog\`, but the value is not a boolean. Received: ${e.open}`);if(typeof e.onClose!=`function`)throw Error(`You provided an \`onClose\` prop to the \`Dialog\`, but the value is not a function. Received: ${e.onClose}`);return(r!==void 0||n)&&!i.static?V.createElement(Ke,null,V.createElement($e,{show:r,transition:n,unmount:i.unmount},V.createElement(zt,{ref:t,...i}))):V.createElement(Ke,null,V.createElement(zt,{ref:t,open:r,...i}))}function Nt(e,t){let n=(0,a.useId)(),{id:r=`headlessui-dialog-panel-${n}`,transition:i=!1,...o}=e,[{dialogState:s,unmount:c},l]=B(`Dialog.Panel`),u=y(t,l.panelRef),f=x({open:s===0}),p={ref:u,id:r,onClick:d(e=>{e.stopPropagation()})},m=i?Ze:V.Fragment,h=i?{unmount:c}:{},g=_();return V.createElement(m,{...h},g({ourProps:p,theirProps:o,slot:f,defaultTag:Ht,name:`Dialog.Panel`}))}function Pt(e,t){let{transition:n=!1,...r}=e,[{dialogState:i,unmount:a}]=B(`Dialog.Backdrop`),o=x({open:i===0}),s={ref:t,"aria-hidden":!0},c=n?Ze:V.Fragment,l=n?{unmount:a}:{},u=_();return V.createElement(c,{...l},u({ourProps:s,theirProps:r,slot:o,defaultTag:Ut,name:`Dialog.Backdrop`}))}function Ft(e,t){let n=(0,a.useId)(),{id:r=`headlessui-dialog-title-${n}`,...i}=e,[{dialogState:o,setTitleId:s}]=B(`Dialog.Title`),c=y(t);(0,V.useEffect)(()=>(s(r),()=>s(null)),[r,s]);let l=x({open:o===0}),u={ref:c,id:r};return _()({ourProps:u,theirProps:i,slot:l,defaultTag:Wt,name:`Dialog.Title`})}var V,It,Lt,Rt,H,zt,Bt,Vt,Ht,Ut,Wt,Gt,U,W,Kt;function qt(){return(qt=t((()=>{V=e(i(),1),gt(),m(),r(),Ae(),yt(),f(),fe(),be(),ge(),Ue(),De(),He(),C(),g(),oe(),Ie(),me(),le(),Oe(),b(),D(),At(),xe(),Qe(),It=(e=>(e[e.Open=0]=`Open`,e[e.Closed=1]=`Closed`,e))(It||{}),Lt=(e=>(e[e.SetTitleId=0]=`SetTitleId`,e))(Lt||{}),Rt={0(e,t){return e.titleId===t.id?e:{...e,titleId:t.id}}},H=(0,V.createContext)(null),H.displayName=`DialogContext`,zt=p(function(e,t){let n=(0,a.useId)(),{id:r=`headlessui-dialog-${n}`,open:i,onClose:o,initialFocus:s,role:c=`dialog`,autoFocus:l=!0,__demoMode:u=!1,unmount:f=!1,...p}=e,m=(0,V.useRef)(!1);c=function(){return c===`dialog`||c===`alertdialog`?c:(m.current||(m.current=!0,console.warn(`Invalid role [${c}] passed to <Dialog />. Only \`dialog\` and and \`alertdialog\` are supported. Using \`dialog\` instead.`)),`dialog`)}();let h=Ne();i===void 0&&h!==null&&(i=(h&Fe.Open)===Fe.Open);let g=(0,V.useRef)(null),v=y(g,t),b=Ce(g.current),S=+!i,[C,te]=(0,V.useReducer)(jt,{titleId:null,descriptionId:null,panelRef:(0,V.createRef)()}),w=d(()=>o(!1)),ne=d(e=>te({type:0,id:e})),T=Ve()?S===0:!1,[E,re]=ve(),ie={get current(){return C.panelRef.current??g.current}},D=Je(),{resolveContainers:O}=We({mainTreeNode:D,portals:E,defaultContainers:[ie]}),k=h!==null&&(h&Fe.Closing)===Fe.Closing;ke(u||k?!1:T,{allowed:d(()=>[g.current?.closest(`[data-headlessui-portal]`)??null]),disallowed:d(()=>[D?.closest(`body > *:not(#headlessui-portal-root)`)??null])});let A=de.get(null);ee(()=>{if(T)return A.actions.push(r),()=>A.actions.pop(r)},[A,r,T]);let oe=pe(A,(0,V.useCallback)(e=>A.selectors.isTop(e,r),[A,r]));_e(oe,O,e=>{e.preventDefault(),w()}),ht(oe,b?.defaultView,e=>{e.preventDefault(),e.stopPropagation(),document.activeElement&&`blur`in document.activeElement&&typeof document.activeElement.blur==`function`&&document.activeElement.blur(),w()}),ye(u||k?!1:T,b,O),ue(T,g,w);let[ce,le]=ae(),j=(0,V.useMemo)(()=>[{dialogState:S,close:w,setTitleId:ne,unmount:f},C],[S,w,ne,f,C]),M=x({open:S===0}),N={ref:v,id:r,role:c,tabIndex:-1,"aria-modal":u?void 0:S===0||void 0,"aria-labelledby":C.titleId,"aria-describedby":ce,unmount:f},fe=!_t(),P=z.None;T&&!u&&(P|=z.RestoreFocus,P|=z.TabLock,l&&(P|=z.AutoFocus),fe&&(P|=z.InitialFocus));let me=_();return V.createElement(Pe,null,V.createElement(Se,{force:!0},V.createElement(we,null,V.createElement(H.Provider,{value:j},V.createElement(Ee,{target:g},V.createElement(Se,{force:!1},V.createElement(le,{slot:M},V.createElement(re,null,V.createElement(kt,{initialFocus:s,initialFocusFallback:g,containers:O,features:P},V.createElement(se,{value:w},me({ourProps:N,theirProps:p,slot:M,defaultTag:Bt,features:Vt,visible:S===0,name:`Dialog`})))))))))))}),Bt=`div`,Vt=h.RenderStrategy|h.Static,Ht=`div`,Ut=`div`,Wt=`h2`,Gt=p(Mt),U=p(Nt),p(Pt),W=p(Ft),Kt=Object.assign(Gt,{Panel:U,Title:W,Description:ie})})))()}var Jt,Yt,Xt,Zt,Qt,$t,G;function en(){return(en=t((()=>{Jt=`_dialog_r69sw_10`,Yt=`_dialog__overlay_r69sw_11`,Xt=`_dialog__content_r69sw_49`,Zt=`_dialog__title_r69sw_80`,Qt=`_dialog__body_r69sw_87`,$t=`_dialog__footer_r69sw_93`,G={dialog:Jt,dialog__overlay:Yt,dialog__content:Xt,dialog__title:Zt,dialog__body:Qt,dialog__footer:$t,"dialog__transition--enter":`_dialog__transition--enter_r69sw_100`,"dialog__transition--enterFrom":`_dialog__transition--enterFrom_r69sw_108`,"dialog__transition--enterTo":`_dialog__transition--enterTo_r69sw_112`,"dialog__transition--leave":`_dialog__transition--leave_r69sw_116`,"dialog__transition--leaveFrom":`_dialog__transition--leaveFrom_r69sw_124`,"dialog__transition--leaveTo":`_dialog__transition--leaveTo_r69sw_128`}})))()}var K,q,tn,J;function nn(){return(nn=t((()=>{D(),qt(),Qe(),o(),K=e(i()),lt(),dt(),rt(),ct(),en(),q=n(),tn=`button, input[type="button"], input[type="image"], input[type="reset"], input[type="submit"], a[href], textarea, select, summary, [contenteditable]:not([contenteditable="false"])`,J=({cancelLabel:e=`Cancel`,children:t,className:n,confirmLabel:r,confirmVariant:i=`default`,onCancel:a,onConfirm:o,open:c,title:l})=>{let u=K.useRef(null);return(0,q.jsx)($e,{as:K.Fragment,enter:G[`dialog__transition--enter`],enterFrom:G[`dialog__transition--enterFrom`],enterTo:G[`dialog__transition--enterTo`],leave:G[`dialog__transition--leave`],leaveFrom:G[`dialog__transition--leaveFrom`],leaveTo:G[`dialog__transition--leaveTo`],show:c,children:(0,q.jsxs)(Kt,{className:G.dialog,initialFocus:u,onClose:a,role:`alertdialog`,children:[(0,q.jsx)(`div`,{className:G.dialog__overlay}),(0,q.jsxs)(U,{className:s(G.dialog__content,n),onKeyDown:e=>{e.key!==`Enter`||e.defaultPrevented||e.nativeEvent.isComposing||e.target.closest(tn)||(e.preventDefault(),o())},children:[(0,q.jsx)(W,{as:K.Fragment,children:(0,q.jsx)(it,{as:`h2`,className:G.dialog__title,preset:`title-md`,children:l})}),(0,q.jsx)(ie,{as:K.Fragment,children:(0,q.jsx)(st,{as:`div`,className:G.dialog__body,preset:`body-md`,children:t})}),(0,q.jsxs)(ft,{className:G.dialog__footer,children:[(0,q.jsx)(ut,{onClick:o,rank:`primary`,ref:u,size:`md`,variant:i,children:r}),(0,q.jsx)(ut,{onClick:a,rank:`secondary`,size:`md`,children:e})]})]})]})})},J.displayName=`Dialog`;try{J.displayName=`Dialog`,J.__docgenInfo={description:`BETA: This component is still a work in progress and is subject to change.

\`import {Dialog} from "@chanzuckerberg/eds";\`

A small, focused prompt that asks the user to confirm or cancel an action. Use it in place of
the browser's \`window.confirm()\`, which can't be styled or given formatted content.

## Usage

* Ask one question with one default action. For anything with more content or more choices,
  use \`Modal\`.
* The primary button runs the default action and receives focus when the dialog opens, so
  Enter confirms. The secondary button cancels, as do ESC and a click on the overlay.
* Set \`confirmVariant="critical"\` when the action is destructive.

### Confirming before a \`Modal\` closes

\`Modal\`'s \`warnOnClose\` uses \`window.confirm()\`. To ask with a \`Dialog\` instead, leave
\`warnOnClose\` off and decide in the modal's \`onClose\`: close straight away when nothing would
be lost, otherwise open the \`Dialog\`. Render the \`Dialog\` inside \`Modal.Body\` so it stacks
above the modal.

## Content & Accessibility

* Use a verb-noun question for the title, and a primary label that names the action.
* Keep the body to a sentence or two that says what happens next.
* The dialog is announced as an \`alertdialog\`, named by its title and described by its body.`,displayName:`Dialog`,filePath:`/home/runner/work/edu-design-system/edu-design-system/src/components/Dialog/Dialog.tsx`,methods:[],props:{children:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/Dialog/Dialog.tsx`,name:`TypeLiteral`}],description:`The question or message the dialog asks the user to respond to. Accepts formatted content,
such as text with emphasis or a short list.`,name:`children`,required:!0,tags:{},type:{name:`ReactNode`}},className:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/Dialog/Dialog.tsx`,name:`TypeLiteral`}],description:`Additional classnames passed in for styling.

This is applied to the dialog's surface, not the overlay behind it.`,name:`className`,required:!1,tags:{},type:{name:`string`}},cancelLabel:{defaultValue:{value:`Cancel`},declarations:[{fileName:`edu-design-system/src/components/Dialog/Dialog.tsx`,name:`TypeLiteral`}],description:`Label for the secondary button, which cancels.

**Default is \`"Cancel"\`**.`,name:`cancelLabel`,required:!1,tags:{},type:{name:`string`}},confirmLabel:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/Dialog/Dialog.tsx`,name:`TypeLiteral`}],description:'Label for the primary button, which runs the default action. Name the action, for example\n`"Discard changes"` or `"Delete file"`, rather than `"OK"` or `"Yes"`.',name:`confirmLabel`,required:!0,tags:{},type:{name:`string`}},onCancel:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/Dialog/Dialog.tsx`,name:`TypeLiteral`}],description:`Called when the user cancels: the secondary button, the ESC key, or a click on the overlay.
Use this to hide the dialog.`,name:`onCancel`,required:!0,tags:{},type:{name:`() => void`}},onConfirm:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/Dialog/Dialog.tsx`,name:`TypeLiteral`}],description:`Called when the user takes the default action: the primary button, or the Enter key while
focus isn't on another button or a link. Use this to act and hide the dialog.`,name:`onConfirm`,required:!0,tags:{},type:{name:`() => void`}},open:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/Dialog/Dialog.tsx`,name:`TypeLiteral`}],description:`Whether the dialog is visible.`,name:`open`,required:!0,tags:{},type:{name:`boolean`}},title:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/Dialog/Dialog.tsx`,name:`TypeLiteral`}],description:'Short title for the dialog, which also names it for screen readers. Use a verb-noun question\nor statement, for example `"Discard your changes?"`.',name:`title`,required:!0,tags:{},type:{name:`string`}},confirmVariant:{defaultValue:{value:`default`},declarations:[{fileName:`edu-design-system/src/components/Dialog/Dialog.tsx`,name:`TypeLiteral`}],description:`Status (color) of the primary button. Use \`"critical"\` when the default action destroys
something or can't be undone.

**Default is \`"default"\`**.`,name:`confirmVariant`,required:!1,tags:{},type:{name:`enum`,raw:`"default" | "critical"`,value:[{value:`"default"`},{value:`"critical"`}]}}},tags:{}}}catch{}})))()}var rn,an,on,sn,Y;function cn(){return(cn=t((()=>{rn=`_modal_1svbx_10`,an=`_modal__overlay_1svbx_11`,on=`_modal__panel_1svbx_47`,sn=`_modal__content_1svbx_75`,Y={modal:rn,modal__overlay:an,"fade-in":`_fade-in_1svbx_339`,modal__panel:on,"rotate-panel":`_rotate-panel_1svbx_339`,modal__content:sn,"modal__content--is-open":`_modal__content--is-open_1svbx_108`,"modal-header":`_modal-header_1svbx_115`,"modal-title":`_modal-title_1svbx_121`,"modal-sub-title":`_modal-sub-title_1svbx_125`,"modal-body":`_modal-body_1svbx_132`,"modal-footer":`_modal-footer_1svbx_151`,"modal__transition--enter":`_modal__transition--enter_1svbx_163`,"modal__transition--enterFrom":`_modal__transition--enterFrom_1svbx_171`,"modal__transition--enterTo":`_modal__transition--enterTo_1svbx_175`,"modal__transition--leave":`_modal__transition--leave_1svbx_179`,"modal__transition--leaveFrom":`_modal__transition--leaveFrom_1svbx_187`,"modal__transition--leaveTo":`_modal__transition--leaveTo_1svbx_191`,"modal__content-transition--enter":`_modal__content-transition--enter_1svbx_195`,"modal__content-transition--enterFrom":`_modal__content-transition--enterFrom_1svbx_203`,"modal__content-transition--enterTo":`_modal__content-transition--enterTo_1svbx_207`,"modal__content-transition--leave":`_modal__content-transition--leave_1svbx_211`,"modal__content-transition--leaveFrom":`_modal__content-transition--leaveFrom_1svbx_219`,"modal__content-transition--leaveTo":`_modal__content-transition--leaveTo_1svbx_223`,"modal__content--full":`_modal__content--full_1svbx_227`,"modal__content--lg":`_modal__content--lg_1svbx_241`,"modal__content--sm":`_modal__content--sm_1svbx_286`,"modal__close-button":`_modal__close-button_1svbx_324`}})))()}function ln(e){return X.Children.toArray(e).some(e=>{if(typeof e!=`object`||!(`props`in e))return!1;let{children:t}=e.props;return e.type&&typeof e.type!=`string`&&(e.type?.name===`ModalTitle`||e.type?.name===`Modal.Title`)?!0:t?ln(t):!1})}function un(e){return X.Children.toArray(e).some(e=>X.isValidElement(e)?e.type===X.Fragment?un(e.props.children):e.type!==mn&&e.type!==pn&&e.type!==$:!0)}var X,Z,dn,fn,Q,pn,$,mn,hn,gn;function _n(){return(_n=t((()=>{qt(),Qe(),o(),X=e(i()),et(),lt(),rt(),at(),pt(),ct(),cn(),Z=n(),dn=`600px`,fn=e=>{let{children:t,className:n,hideCloseButton:r=!1,open:i,onClose:a,size:o=`lg`,height:c,overlayEmphasis:l,...u}=e;tt(`Modal/.Content`,`height`,`It manages its own height now: the body scrolls once the content outgrows the space the header and footer leave over.`,c),tt(`Modal/.Content`,`overlayEmphasis`,`Every modal draws the low-emphasis overlay now.`,l),nt([un(t)],`Modal only takes Modal.Header, Modal.Body, and Modal.Footer as direct children. The modal lays out and scrolls those three sections, so anything else placed alongside them breaks that layout. Move the content into one of the sections, usually Modal.Body.`,`error`);let d=s(Y.modal__content,o&&Y[`modal__content--${o}`],i&&Y[`modal__content--is-open`],n),f=ot(`close`),p=X.useRef(null),m=u.style?.maxHeight;return X.useEffect(()=>{let e=p.current;if(!e||o!==`lg`||m!==void 0)return;let t=Array.from(e.querySelectorAll(`:scope > .${Y[`modal-header`]}, :scope > .${Y[`modal-footer`]}`)),n=e.querySelector(`:scope > .${Y[`modal-body`]} > * > *`),r=``,i=t=>{r=t,e.style.maxHeight=t},a=e=>{let t=Array.from(e.children).filter(e=>e.getClientRects().length>0),n=t[0],r=t[t.length-1];if(!n){let t=document.createRange();return t.selectNodeContents(e),t.getBoundingClientRect().height}return r.getBoundingClientRect().bottom-n.getBoundingClientRect().top+parseFloat(getComputedStyle(n).marginTop)+parseFloat(getComputedStyle(r).marginBottom)},s=()=>{if(!window.matchMedia(`(min-width: ${dn})`).matches){i(``);return}let r=n?e.offsetHeight-n.clientHeight:t.reduce((e,t)=>{let{marginTop:n,marginBottom:r}=getComputedStyle(t);return e+t.offsetHeight+parseFloat(n)+parseFloat(r)},0)+e.offsetHeight-e.clientHeight,o=n?a(n):0,s=e.querySelector(`:scope > .${Y[`modal__close-button`]}`),c=s?s.offsetTop+s.offsetHeight+e.offsetHeight-e.clientHeight:0,l=Math.max(r+o+4,c),u=window.innerHeight-parseFloat(getComputedStyle(document.documentElement).getPropertyValue(`--eds-spacing-size-12`));i(l<u?`${l}px`:``)};s();let c=typeof ResizeObserver>`u`?void 0:new ResizeObserver(s),l=()=>[e,...t,...n?[n,...Array.from(n.children)]:[]].forEach(e=>c?.observe(e));l();let u=new MutationObserver(()=>{c?.disconnect(),l(),s()});return n&&u.observe(n,{attributeFilter:[`class`,`style`],characterData:!0,childList:!0,subtree:!0}),window.addEventListener(`resize`,s),()=>{c?.disconnect(),u.disconnect(),window.removeEventListener(`resize`,s),e.style.maxHeight===r&&(e.style.maxHeight=``)}},[t,m,o]),(0,Z.jsxs)(`div`,{className:d,ref:p,...u,children:[!r&&(0,Z.jsx)(ut,{"aria-label":`close`,className:Y[`modal__close-button`],context:`default`,icon:f,iconLayout:`icon-only`,onClick:a,rank:`tertiary`,variant:`neutral`}),t]})},Q=e=>{let{"aria-label":t,initialFocus:n,modalContainerClassName:r,onClose:i,open:a,warnOnClose:o=!1,warnOnCloseMessage:c=`You have unsaved changes. Close anyway?`,...l}=e,u=()=>{(typeof o==`function`?o():o)&&!window.confirm(c)||i()};nt([!ln(l.children)&&!t],`You must use the Modal.Title helper component or pass in an aria-label when using the Modal. The Modal uses the Modal.Title to describe the modal to screen readers using aria-labelledby. If you're not using the Modal.Title component, you can pass in an aria-label instead.`,`error`);let d=s(Y.modal,r);return(0,Z.jsx)($e,{as:X.Fragment,enter:Y[`modal__transition--enter`],enterFrom:Y[`modal__transition--enterFrom`],enterTo:Y[`modal__transition--enterTo`],leave:Y[`modal__transition--leave`],leaveFrom:Y[`modal__transition--leaveFrom`],leaveTo:Y[`modal__transition--leaveTo`],show:a,children:(0,Z.jsxs)(Kt,{"aria-label":t,className:d,initialFocus:n,onClose:u,children:[(0,Z.jsx)(`div`,{className:Y.modal__overlay}),(0,Z.jsx)(U,{className:Y.modal__panel,children:(0,Z.jsx)(fn,{onClose:u,open:a,...l})})]})})},pn=e=>{let{children:t,className:n,height:r,...i}=e;return tt(`Modal.Body`,`height`,`The body scrolls its own content, at every modal size.`,r),(0,Z.jsx)(`div`,{className:s(Y[`modal-body`],n),...i,children:(0,Z.jsx)(mt,{shadowType:`cover`,children:t})})},$=({children:e,className:t,...n})=>(0,Z.jsx)(`div`,{className:s(Y[`modal-footer`],t),...n,children:e}),mn=({children:e,className:t,...n})=>{let r=s(Y[`modal-header`],t);return(0,Z.jsx)(`div`,{className:r,...n,children:e})},hn=({children:e,className:t,preset:n=`title-lg`,...r})=>{let i=s(Y[`modal-title`],t);return(0,Z.jsx)(W,{as:X.Fragment,children:(0,Z.jsx)(it,{as:`h2`,className:i,preset:n,...r,children:e})})},gn=({children:e,className:t,preset:n=`body-md`,...r})=>{let i=s(Y[`modal-sub-title`],t);return(0,Z.jsx)(st,{as:`div`,className:i,preset:n,...r,children:e})},Q.displayName=`Modal`,hn.displayName=`Modal.Title`,gn.displayName=`Modal.SubTitle`,pn.displayName=`Modal.Body`,$.displayName=`Modal.Footer`,mn.displayName=`Modal.Header`,fn.displayName=`Modal.Content`,Q.Header=mn,Q.Content=fn,Q.Title=hn,Q.SubTitle=gn,Q.Body=pn,Q.Footer=$;try{Q.displayName=`Modal`,Q.__docgenInfo={description:`## Usage

| Type/Use | Description | Example |
|----------|-------------|---------|
| Standard | Central overlay with focus trap, used for focused tasks or messages. | Form entry; settings dialogs; confirmations. |
| Confirmation | Asks the user to confirm or cancel a critical action. | Deletion prompts; submitting irreversible actions. |
| Alert | Displays an important message, usually with a single dismiss button. | Error notifications; access denied messages. |
| Full-screen | Takes up the entire viewport for complex or immersive tasks. | Onboarding; mobile workflows; media viewers. |
| Success/Feedback | Provides positive feedback after a completed action. | Success confirmation; "Thanks for submitting" messages. |

### Best Practices

* Modals are disruptive and should be used sparingly.
* Use a modal to request minimal amounts of information from a user. Don't request large forms of information inside a modal.
* Don't use a modal when a separate, designated URL is desired.
* Show one modal at a time. Don't place a modal on top of another modal. This can create usability issues.
* For important error notifications, use Inline Notification or Banner.
* For short messaging confirming successful interactions, such as "Email sent", use Inline Notification or Toast.

### Warning on close

\`warnOnClose\` asks the user to confirm before the modal closes. Use it only when closing throws work away.

* Warn when the modal's state resets on close, like a partly filled form that comes back empty on reopening.
* Don't warn when the state survives closing and reopening. Nothing is lost, so the prompt is only friction.
* Pass a function that checks for changes, so a modal the user hasn't touched closes without asking.
* Footer buttons that discard work, like Cancel, call your own handler. Check there too.

## Content & Accessibility

### Do's

* Use a primary title, body text, and a primary CTA. All other modal content is optional ("Save changes before leaving?" / one sentence / "Save changes").
* Use a verb-noun question or statement for the primary title ("Delete project?", "Name this folder").
* Ensure people can scan the heading and CTAs and know what to do even if they skip the body text ("Delete project?" with "Delete project" / "Keep project").
* Keep primary titles and subtitles to a max of 2 lines each, and titles to 8 words or fewer ("Save changes before leaving?").
* Use sentence case for titles ("Invite collaborators", not "Invite Collaborators").
* Use either a short phrase or a full sentence for subtitles ("Changes apply to new reports only.").
* Keep section titles to less than 1 line; preferably a short phrase ("Permissions").
* Break up information with section titles for scanability ("Details", "Permissions").
* Try to avoid scrolling text within a modal; keep the body to about 30 words (if it needs more, use a page).
* Label buttons so each makes sense read alone ("Save changes" / "Discard changes", not "OK" / "Cancel").

### Don'ts

* Don't include long headings or body text. The more words, the less likely people are to read any of it ("Delete project?", not "Are you sure you want to permanently delete this project and everything in it?").
* Don't include long passages of informative text in a modal. Use a short summary and then link to a help article, FAQ etc. ("See how scoring works" link instead of three paragraphs).
* Avoid applying inline stylistic modifications to the Modal.Title sub-component. Use the defaults or preset props where present (no \`style={{ fontSize: 24 }}\` on \`Modal.Title\`).
* Don't use end punctuation on the title, unless it's a question ("Name this folder", not "Name this folder.").
* Don't title a modal "Confirm" or "Are you sure?"; neither says what's being decided ("Delete project?", not "Are you sure?").

### Destructive confirmations

* Say plainly when an action can't be undone, and only then ("Delete file? This can't be undone."; archiving gets no warning).
* Use "Delete" when something is destroyed and "Remove" when it's taken out of a context and can come back ("Delete project" / "Remove Alex from this project").
* For actions that affect other people or data, list the consequences and ask people to type the item's name to confirm ("This will remove access for all 6 collaborators. Type the project name to confirm.").
* In bulk actions, name how many can't be restored ("Delete 5 projects? 2 of them can't be restored.").

## Resources

* https://headlessui.dev/react/dialog`,displayName:`Modal`,filePath:`/home/runner/work/edu-design-system/edu-design-system/src/components/Modal/Modal.tsx`,methods:[],props:{"aria-label":{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/Modal/Modal.tsx`,name:`TypeLiteral`}],description:`Optional aria-label for the modal.

If undefined, the headingText of the Modal.Header will be used.
If there is no Modal.Header, an aria-label is required.`,name:`aria-label`,required:!1,tags:{},type:{name:`string`}},className:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/Modal/Modal.tsx`,name:`TypeLiteral`}],description:`Additional classnames passed in for styling.`,name:`className`,required:!1,tags:{},type:{name:`string`}},children:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/Modal/Modal.tsx`,name:`TypeLiteral`}],description:"Contents of the modal. Only `Modal.Header`, `Modal.Body`, and `Modal.Footer` are allowed\nas direct children; anything else logs an error.",name:`children`,required:!0,tags:{},type:{name:`ReactNode`}},hideCloseButton:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/Modal/Modal.tsx`,name:`TypeLiteral`}],description:`Hides the close button in the top right of the modal.

**Default is \`false\`**.`,name:`hideCloseButton`,required:!1,tags:{},type:{name:`boolean`}},initialFocus:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/Modal/Modal.tsx`,name:`TypeLiteral`}],description:`A ref to an element that should receive focus when the modal first opens.

If undefined, the first focusable element (usually the close button) will be used.

\`\`\`
const inputFieldRef = useRef();

<Modal initialFocus={inputFieldRef}>
  ...
  <InputField ref={inputFieldRef} />
</Modal>
\`\`\``,name:`initialFocus`,required:!1,tags:{},type:{name:`MutableRefObject<HTMLElement | null>`}},onClose:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/Modal/Modal.tsx`,name:`TypeLiteral`}],description:`Method called when the close button is clicked. Use this to hide the modal.
This should be used to also reset the \`open\` state.

This is required even if you don't have a close button so the ESC key can close the modal.

Closing is cancellable by passing in a function that returns \`void\` or by not altering the state.

\`\`\`
const [isOpen, setIsOpen] = useState(true);
// ....

<Modal open={isOpen} onClose={() => setIsOpen(false)}>
 ...
</Modal>
\`\`\``,name:`onClose`,required:!0,tags:{},type:{name:`() => void`}},style:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/Modal/Modal.tsx`,name:`TypeLiteral`}],description:`CSS properties defined for the modal's content element. Includes the component's CSS Custom Properties:

- \`--modal-content__border\``,name:`style`,required:!1,tags:{},type:{name:`ModalContentCSSProperties`}},open:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/Modal/Modal.tsx`,name:`TypeLiteral`},{fileName:`edu-design-system/src/components/Modal/Modal.tsx`,name:`TypeLiteral`}],description:"Whether or not the modal is visible. Recommend using `useState` to set this\nvariable instead of a boolean literal, to avoid component control issues.",name:`open`,required:!1,tags:{see:`https://headlessui.com/react/dialog

\`\`\`
const [isOpen, setIsOpen] = useState(true);
// ....

<Modal open={isOpen}>
...
</Modal>
\`\`\``},type:{name:`boolean`}},size:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/Modal/Modal.tsx`,name:`TypeLiteral`}],description:`The modal's footprint at each breakpoint:
- \`"sm"\` is a compact floating surface that sizes to its content, up to 480px tall
- \`"lg"\` fills the viewport at the smallest breakpoint. Above it, it sizes to its content,
  up to the viewport height less a margin
- \`"full"\` takes the whole viewport at every breakpoint

Height is managed for you at all three. The body takes whatever space the header and
footer leave over and scrolls once the content outgrows it, so the actions stay on screen
however long the content runs. The exception is a viewport under 320px tall, too short to
seat the header and footer and still leave a body worth scrolling, where the modal scrolls
as a whole instead and the footer does go off screen.

**Default is \`"lg"\`**.`,name:`size`,required:!1,tags:{},type:{name:`enum`,raw:`"sm" | "lg" | "full"`,value:[{value:`"sm"`},{value:`"lg"`},{value:`"full"`}]}},modalContainerClassName:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/Modal/Modal.tsx`,name:`TypeLiteral`}],description:`Additional classnames passed in for the modal container.`,name:`modalContainerClassName`,required:!1,tags:{},type:{name:`string`}},warnOnClose:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/Modal/Modal.tsx`,name:`TypeLiteral`}],description:`Asks the user to confirm before the modal closes, so unsaved work in it isn't lost to a
stray ESC key, overlay click, or close button click. Uses the browser's \`window.confirm\`.

- \`true\` always asks
- a function is called at close time, and asks only when it returns \`true\`. Use it to check
  whether the modal's state is dirty

Only warn when closing actually loses something. Check how the modal's state is held:

- **State resets on close** (it lives inside the modal's children, which unmount, or
  \`onClose\` clears it): closing is destructive, so warn
- **State survives close** (it is held above the modal and not cleared): reopening brings
  the fields back, so closing loses nothing. Don't warn; the prompt only adds friction

To warn, the state has to be readable where \`Modal\` renders. Lift it out of the modal's
children, clear it in \`onClose\`, and pass a function that compares it against its starting
values. A function keeps an untouched modal closing without a prompt; \`true\` asks every
time, and fits only when any open modal holds work worth keeping.

This covers only the closes the modal triggers itself: ESC, an overlay click, and the close
button. A button you put in \`Modal.Footer\` calls your own handler, so check there too if it
discards work.

\`\`\`
const [draft, setDraft] = useState('');
const handleClose = () => {
  setIsOpen(false);
  setDraft(''); // closing discards the draft, so warn while there is one
};
// ....

<Modal warnOnClose={() => draft !== ''} onClose={handleClose} open={isOpen}>
 ...
</Modal>
\`\`\`

**Default is \`false\`**.`,name:`warnOnClose`,required:!1,tags:{},type:{name:`boolean | (() => boolean)`}},warnOnCloseMessage:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/Modal/Modal.tsx`,name:`TypeLiteral`}],description:'The question `window.confirm` asks when `warnOnClose` applies. Name what will be lost, for\nexample `"Discard this note?"`, so the user can answer without guessing.\n\n**Default is `"You have unsaved changes. Close anyway?"`**.',name:`warnOnCloseMessage`,required:!1,tags:{},type:{name:`string`}}},tags:{}}}catch{}try{Q.Header.displayName=`Modal.Header`,Q.Header.__docgenInfo={description:`Component defines the Header section of the modal.`,displayName:`Modal.Header`,filePath:`/home/runner/work/edu-design-system/edu-design-system/src/components/Modal/Modal.tsx`,methods:[],props:{children:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/Modal/Modal.tsx`,name:`TypeLiteral`}],description:`Child node(s) to place inside the Modal header.
Should include the <Modal.Title>`,name:`children`,required:!0,tags:{},type:{name:`ReactNode`}},className:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/Modal/Modal.tsx`,name:`TypeLiteral`}],description:`CSS class names that can be appended to the component.`,name:`className`,required:!1,tags:{},type:{name:`string`}}},tags:{}}}catch{}try{Q.Content.displayName=`Modal.Content`,Q.Content.__docgenInfo={description:`The actual modal, without the dark overlay behind it.

This is only exported for testing purposes; please do not import and use this directly.`,displayName:`Modal.Content`,filePath:`/home/runner/work/edu-design-system/edu-design-system/src/components/Modal/Modal.tsx`,methods:[],props:{"aria-label":{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/Modal/Modal.tsx`,name:`TypeLiteral`}],description:`Optional aria-label for the modal.

If undefined, the headingText of the Modal.Header will be used.
If there is no Modal.Header, an aria-label is required.`,name:`aria-label`,required:!1,tags:{},type:{name:`string`}},className:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/Modal/Modal.tsx`,name:`TypeLiteral`}],description:`Additional classnames passed in for styling.`,name:`className`,required:!1,tags:{},type:{name:`string`}},children:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/Modal/Modal.tsx`,name:`TypeLiteral`}],description:"Contents of the modal. Only `Modal.Header`, `Modal.Body`, and `Modal.Footer` are allowed\nas direct children; anything else logs an error.",name:`children`,required:!0,tags:{},type:{name:`ReactNode`}},hideCloseButton:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/Modal/Modal.tsx`,name:`TypeLiteral`}],description:`Hides the close button in the top right of the modal.

**Default is \`false\`**.`,name:`hideCloseButton`,required:!1,tags:{},type:{name:`boolean`}},initialFocus:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/Modal/Modal.tsx`,name:`TypeLiteral`}],description:`A ref to an element that should receive focus when the modal first opens.

If undefined, the first focusable element (usually the close button) will be used.

\`\`\`
const inputFieldRef = useRef();

<Modal initialFocus={inputFieldRef}>
  ...
  <InputField ref={inputFieldRef} />
</Modal>
\`\`\``,name:`initialFocus`,required:!1,tags:{},type:{name:`MutableRefObject<HTMLElement | null>`}},onClose:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/Modal/Modal.tsx`,name:`TypeLiteral`}],description:`Method called when the close button is clicked. Use this to hide the modal.
This should be used to also reset the \`open\` state.

This is required even if you don't have a close button so the ESC key can close the modal.

Closing is cancellable by passing in a function that returns \`void\` or by not altering the state.

\`\`\`
const [isOpen, setIsOpen] = useState(true);
// ....

<Modal open={isOpen} onClose={() => setIsOpen(false)}>
 ...
</Modal>
\`\`\``,name:`onClose`,required:!0,tags:{},type:{name:`() => void`}},style:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/Modal/Modal.tsx`,name:`TypeLiteral`}],description:`CSS properties defined for the modal's content element. Includes the component's CSS Custom Properties:

- \`--modal-content__border\``,name:`style`,required:!1,tags:{},type:{name:`ModalContentCSSProperties`}},open:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/Modal/Modal.tsx`,name:`TypeLiteral`}],description:``,name:`open`,required:!1,tags:{},type:{name:`boolean`}},size:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/Modal/Modal.tsx`,name:`TypeLiteral`}],description:`The modal's footprint at each breakpoint:
- \`"sm"\` is a compact floating surface that sizes to its content, up to 480px tall
- \`"lg"\` fills the viewport at the smallest breakpoint. Above it, it sizes to its content,
  up to the viewport height less a margin
- \`"full"\` takes the whole viewport at every breakpoint

Height is managed for you at all three. The body takes whatever space the header and
footer leave over and scrolls once the content outgrows it, so the actions stay on screen
however long the content runs. The exception is a viewport under 320px tall, too short to
seat the header and footer and still leave a body worth scrolling, where the modal scrolls
as a whole instead and the footer does go off screen.

**Default is \`"lg"\`**.`,name:`size`,required:!1,tags:{},type:{name:`enum`,raw:`"sm" | "lg" | "full"`,value:[{value:`"sm"`},{value:`"lg"`},{value:`"full"`}]}}},tags:{}}}catch{}try{Q.Title.displayName=`Modal.Title`,Q.Title.__docgenInfo={description:`Component defines the Title section of the modal.`,displayName:`Modal.Title`,filePath:`/home/runner/work/edu-design-system/edu-design-system/src/components/Modal/Modal.tsx`,methods:[],props:{as:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/Heading/Heading.tsx`,name:`TypeLiteral`}],description:'Which `h1`-`h6` tag renders. Pick it from the document structure, by the level\nthe page outline calls for, not by the size you want. Each level brings its own\ndefault preset, which `preset` can override.\n\n**Default is `"h1"`**.',name:`as`,required:!1,tags:{},type:{name:`enum`,raw:`HeadingElement`,value:[{value:`"h1"`},{value:`"h2"`},{value:`"h3"`},{value:`"h4"`},{value:`"h5"`},{value:`"h6"`}]}},preset:{defaultValue:{value:`body-md`},declarations:[{fileName:`edu-design-system/src/components/Heading/Heading.tsx`,name:`TypeLiteral`}],description:`Which typography treatment renders. Pick it from the design, and only when the
design asks for something other than the default for the level set by \`as\`. It
changes the treatment alone, never which tag renders.

For details, see https://chanzuckerberg.github.io/edu-design-system/?path=/story/design-tokens-tier-2-usage--typography`,name:`preset`,required:!1,tags:{},type:{name:`enum`,raw:`"headline-xl" | "headline-lg" | "headline-md" | "headline-sm" | "headline-decorative-md" | "title-xl" | "title-lg" | "title-md" | "title-sm" | "title-xs" | "body-xl" | "body-xl-bold" | ... 22 more ...`,value:[{value:`"headline-xl"`},{value:`"headline-lg"`},{value:`"headline-md"`},{value:`"headline-sm"`},{value:`"headline-decorative-md"`},{value:`"title-xl"`},{value:`"title-lg"`},{value:`"title-md"`},{value:`"title-sm"`},{value:`"title-xs"`},{value:`"body-xl"`},{value:`"body-xl-bold"`},{value:`"body-lg"`},{value:`"body-lg-bold"`},{value:`"body-md"`},{value:`"body-md-bold"`},{value:`"body-sm"`},{value:`"body-sm-bold"`},{value:`"body-xs"`},{value:`"body-xs-bold"`},{value:`"label-xl"`},{value:`"label-lg"`},{value:`"label-md"`},{value:`"label-sm"`},{value:`"overline-lg"`},{value:`"overline-md"`},{value:`"overline-sm"`},{value:`"caption-md"`},{value:`"caption-sm"`},{value:`"code-xl"`},{value:`"code-lg"`},{value:`"code-md"`},{value:`"code-sm"`},{value:`"code-xs"`}]}}},tags:{}}}catch{}try{Q.SubTitle.displayName=`Modal.SubTitle`,Q.SubTitle.__docgenInfo={description:``,displayName:`Modal.SubTitle`,filePath:`/home/runner/work/edu-design-system/edu-design-system/src/components/Modal/Modal.tsx`,methods:[],props:{as:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/Text/Text.tsx`,name:`TypeLiteral`}],description:'Controls which component to use when rendering copy: e.g., `p` or `span`.\n\n**Default is `"p"`**.',name:`as`,required:!1,tags:{},type:{name:`enum`,raw:`"div" | "p" | "span"`,value:[{value:`"div"`},{value:`"p"`},{value:`"span"`}]}},children:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/Text/Text.tsx`,name:`TypeLiteral`},{fileName:`edu-design-system/node_modules/@types/react/index.d.ts`,name:`DOMAttributes`},{fileName:`edu-design-system/src/components/Modal/Modal.tsx`,name:`TypeLiteral`}],description:`Contents for the modal title.`,name:`children`,required:!1,tags:{},type:{name:`ReactNode`}},className:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/Text/Text.tsx`,name:`TypeLiteral`},{fileName:`edu-design-system/node_modules/@types/react/index.d.ts`,name:`HTMLAttributes`},{fileName:`edu-design-system/src/components/Modal/Modal.tsx`,name:`TypeLiteral`}],description:`CSS class names that can be appended to the component.`,name:`className`,required:!1,tags:{},type:{name:`string`}},tabIndex:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/Text/Text.tsx`,name:`TypeLiteral`},{fileName:`edu-design-system/node_modules/@types/react/index.d.ts`,name:`HTMLAttributes`}],description:``,name:`tabIndex`,required:!1,tags:{},type:{name:`number`}},preset:{defaultValue:{value:`body-md`},declarations:[{fileName:`edu-design-system/src/components/Text/Text.tsx`,name:`TypeLiteral`}],description:`Prop to set the desired typography value used in design. Acceptable values
match those used across the design system.`,name:`preset`,required:!1,tags:{},type:{name:`enum`,raw:`"headline-xl" | "headline-lg" | "headline-md" | "headline-sm" | "headline-decorative-md" | "title-xl" | "title-lg" | "title-md" | "title-sm" | "title-xs" | "body-xl" | "body-xl-bold" | ... 22 more ...`,value:[{value:`"headline-xl"`},{value:`"headline-lg"`},{value:`"headline-md"`},{value:`"headline-sm"`},{value:`"headline-decorative-md"`},{value:`"title-xl"`},{value:`"title-lg"`},{value:`"title-md"`},{value:`"title-sm"`},{value:`"title-xs"`},{value:`"body-xl"`},{value:`"body-xl-bold"`},{value:`"body-lg"`},{value:`"body-lg-bold"`},{value:`"body-md"`},{value:`"body-md-bold"`},{value:`"body-sm"`},{value:`"body-sm-bold"`},{value:`"body-xs"`},{value:`"body-xs-bold"`},{value:`"label-xl"`},{value:`"label-lg"`},{value:`"label-md"`},{value:`"label-sm"`},{value:`"overline-lg"`},{value:`"overline-md"`},{value:`"overline-sm"`},{value:`"caption-md"`},{value:`"caption-sm"`},{value:`"code-xl"`},{value:`"code-lg"`},{value:`"code-md"`},{value:`"code-sm"`},{value:`"code-xs"`}]}}},tags:{}}}catch{}try{Q.Body.displayName=`Modal.Body`,Q.Body.__docgenInfo={description:`Component defines the body of the modal.

The body scrolls its content, so however long that content is, it does not push the header
and footer off the viewport. Below 320px of viewport height there is no room to scroll the
body within and the modal scrolls as a whole, which is the one case where the footer does
move off screen.

\`ScrollWrapper\` leaves the region it scrolls in the tab order, which is how a keyboard user
reaches the rest of it; this element only sizes that region, so it stays out of the tab
order itself.`,displayName:`Modal.Body`,filePath:`/home/runner/work/edu-design-system/edu-design-system/src/components/Modal/Modal.tsx`,methods:[],props:{children:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/Modal/Modal.tsx`,name:`TypeLiteral`}],description:"Child node(s) that can be nested inside component. `Modal.Header`,\n`Modal.Body`, and `Modal.Footer` are the only permissible children of the Modal.",name:`children`,required:!0,tags:{},type:{name:`ReactNode`}},className:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/Modal/Modal.tsx`,name:`TypeLiteral`}],description:`CSS class names that can be appended to the component.`,name:`className`,required:!1,tags:{},type:{name:`string`}}},tags:{}}}catch{}try{Q.Footer.displayName=`Modal.Footer`,Q.Footer.__docgenInfo={description:`Component defines the Footer section of the modal.`,displayName:`Modal.Footer`,filePath:`/home/runner/work/edu-design-system/edu-design-system/src/components/Modal/Modal.tsx`,methods:[],props:{children:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/Modal/Modal.tsx`,name:`TypeLiteral`}],description:`Child node(s) to place inside the Modal footer.`,name:`children`,required:!0,tags:{},type:{name:`ReactNode`}},className:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/Modal/Modal.tsx`,name:`TypeLiteral`}],description:`CSS class names that can be appended to the component.`,name:`className`,required:!1,tags:{},type:{name:`string`}}},tags:{}}}catch{}})))()}export{nn as i,_n as n,J as r,Q as t};