import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{G as n,nt as r}from"./iframe-DxT2znWy.js";import{n as i,t as a}from"./clsx-IgXmugU6.js";import{r as o,t as s}from"./transition-2gsV-7BD.js";import{i as c,t as l}from"./logging-D6GpupKm.js";import{n as u,r as d,t as f}from"./IconSlot-CZlQqhUr.js";import{n as p,r as m,t as h}from"./IconProvider-DqdhT-_f.js";import{n as g,r as _}from"./Text-BCt9D9vA.js";import{n as v,t as y}from"./semanticIconOverrides-RL7_uyRy.js";import{n as b,r as x}from"./modes-Df1zTR4R.js";import{n as S,t as C}from"./Button-BFhzKXr5.js";var w,T,E,D;function O(){return(O=t((()=>{w=`_toast_mk0ct_7`,T=`_toast__icon_mk0ct_21`,E=`_toast__body_mk0ct_54`,D={toast:w,toast__icon:T,"toast--status-critical":`_toast--status-critical_mk0ct_31`,"toast--status-warning":`_toast--status-warning_mk0ct_35`,"toast--status-favorable":`_toast--status-favorable_mk0ct_39`,"toast--status-informational":`_toast--status-informational_mk0ct_43`,toast__body:E,"toast__dismiss-button":`_toast__dismiss-button_mk0ct_58`}})))()}var k,A,j;function M(){return(M=t((()=>{i(),k=e(r()),c(),S(),d(),p(),_(),O(),A=n(),j=({className:e,dismissType:t=`manual`,onDismiss:n,status:r=`favorable`,timeout:i=8e3,title:o,...s})=>{let c=a(D.toast,r&&D[`toast--status-${r}`],e);l([!!i&&n===void 0&&t===`auto`],`When using dismissType=auto, an onDismiss method must be defined`,`error`);let d=m(r),p=m(`close`);return(0,k.useEffect)(()=>{let e=t===`auto`?setTimeout(()=>{n&&n()},i):void 0;return()=>clearTimeout(e)},[n,t,i]),(0,A.jsxs)(`div`,{className:c,...s,children:[u(d)&&(0,A.jsx)(f,{className:D.toast__icon,content:d,purpose:`decorative`,size:`24px`}),(0,A.jsx)(`div`,{className:D.toast__body,children:(0,A.jsx)(g,{as:`span`,preset:`body-md`,children:o})}),n&&(0,A.jsx)(C,{"aria-label":`close`,className:D[`toast__dismiss-button`],context:`default`,icon:p,iconLayout:`icon-only`,onClick:n,rank:`tertiary`,size:`md`,variant:`inverse`})]})},j.displayName=`ToastNotification`;try{j.displayName=`ToastNotification`,j.__docgenInfo={description:`## Usage

| Type/Use | Description | Example |
|----------|-------------|---------|
| Success | Confirms a successful action. | Form submitted, settings saved, message sent. |
| Error | Alerts the user to a failure or problem. | Failed save, API error, input validation failure. |
| Warning | Warns about potential issues without blocking progress. | Unsaved changes, feature deprecation, connectivity issues. |
| Info | Shares neutral or contextual information. | Tip or hint, background updates, non-critical status. |

## Interaction

Toast notifications can be manually dismissed or auto-dismissed using the \`dismissType\` prop; auto toasts are automatically dismissed after 8 seconds. When building with \`ToastNotification\`, each should slide in and out from the top right of the screen, placed 16px from the bottom and right side of the viewport, fading in with the \`eds-anim-fade-long\` token and out with the \`eds-anim-fade-quick\` token.

## Content & Accessibility

### Do's

* Keep the toast to a single, simple message such as a confirmation ("Project created").
* Use simple phrases or sentence fragments, in sentence case ("Copied to clipboard").
* Aim for 1 line of text or less, about 10 words ("Q3 report deleted").
* Name the specific item, not a generic noun ("Q3 report deleted", not "Item deleted").
* End full sentences with a period ("This invitation has expired.").
* Save exclamation points for real milestones ("Nice! You created your first project."; a routine save is just "Saved").
* When an action works for some items and not others, give the count and say what happened to the rest ("Uploaded 18 of 20 files. The rest are over 10MB.").
* For downloads and exports, use "Downloading [name] as [format]…" every time ("Downloading Q3 report as CSV…").

### Don'ts

* Don't use more than 2 lines of text; if more is required, find another way to provide the information (a long explanation belongs in an \`InlineNotification\`).
* Don't include any information in a toast that may be needed again (a new API key goes in a \`Modal\`, not a toast).
* Don't punctuate incomplete sentences, and don't rely on color to convey meaning ("Saved", not "Saved."; an error toast says "Couldn't save" in words, not just red).`,displayName:`ToastNotification`,filePath:`/home/runner/work/edu-design-system/edu-design-system/src/components/ToastNotification/ToastNotification.tsx`,methods:[],props:{className:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/ToastNotification/ToastNotification.tsx`,name:`TypeLiteral`}],description:`Additional class names that can be appended to the component, passed in for styling.`,name:`className`,required:!1,tags:{},type:{name:`string`}},onDismiss:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/ToastNotification/ToastNotification.tsx`,name:`TypeLiteral`}],description:`Callback when notification is dismissed. When passed in, renders banner with a close icon in the top right.`,name:`onDismiss`,required:!1,tags:{},type:{name:`(() => void)`}},style:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/ToastNotification/ToastNotification.tsx`,name:`TypeLiteral`}],description:`CSS properties defined for the HTML element.`,name:`style`,required:!1,tags:{},type:{name:`ToastNotificationCSSProperties`}},timeout:{defaultValue:{value:`8000`},declarations:[{fileName:`edu-design-system/src/components/ToastNotification/ToastNotification.tsx`,name:`TypeLiteral`}],description:"Length of time to wait until `onDismiss` is called",name:`timeout`,required:!1,tags:{},type:{name:`number`}},dismissType:{defaultValue:{value:`manual`},declarations:[{fileName:`edu-design-system/src/components/ToastNotification/ToastNotification.tsx`,name:`TypeLiteral`}],description:'Determines whether the toast notification will dismiss on its own, or due to user action. When set to `"auto"`,\nit will dismiss after 8 seconds.\n\n**Default is `"manual"`**.',name:`dismissType`,required:!1,tags:{},type:{name:`enum`,raw:`"auto" | "manual"`,value:[{value:`"auto"`},{value:`"manual"`}]}},status:{defaultValue:{value:`favorable`},declarations:[{fileName:`edu-design-system/src/components/ToastNotification/ToastNotification.tsx`,name:`TypeLiteral`}],description:`Keyword to characterize the state of the notification`,name:`status`,required:!1,tags:{},type:{name:`enum`,raw:`Status`,value:[{value:`"critical"`},{value:`"informational"`},{value:`"warning"`},{value:`"favorable"`}]}},title:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/ToastNotification/ToastNotification.tsx`,name:`TypeLiteral`}],description:`The title/heading of the notification`,name:`title`,required:!0,tags:{},type:{name:`string`}}},tags:{}}}catch{}})))()}var N,P,F,I,L,R,z,B,V,H,U,W,G,K,q;function J(){return(J=t((()=>{o(),N=e(r()),M(),v(),b(),S(),p(),P=n(),F={title:`Components/ToastNotification`,component:j,parameters:{docs:{subtitle:`A brief, temporary notification. They're meant to be noticed without disrupting a user's experience or requiring an action to be taken.`},layout:`centered`},argTypes:{onDismiss:{action:`trigger dismiss`},timeout:{table:{disable:!0}}},args:{title:`A toast should not exceed two lines of text.`},tags:[`autodocs`,`version:2.2.0`]},I={parameters:{chromatic:{modes:x}}},L={args:{status:`informational`}},R={args:{status:`favorable`}},z={args:{status:`warning`}},B={args:{status:`critical`}},V={args:{...I.args,onDismiss:void 0}},H={args:{...I.args,dismissType:`auto`,timeout:500,onDismiss:()=>console.log(`trigger onDismiss`)}},U=0,W=e=>{let[t,n]=N.useState([]);return(0,P.jsxs)(`div`,{className:`flex h-[90vh] w-[90vw] items-center justify-center`,children:[(0,P.jsx)(C,{onClick:()=>{n([...t,{id:U++,text:`New Toast`,show:!0}])},children:`Trigger A Toast Notification`}),(0,P.jsx)(`div`,{className:`m-spacing-size-1 gap-spacing-size-2 absolute bottom-0 right-0 flex max-h-full flex-col overflow-scroll`,id:`toast-container`,children:t.map(r=>(0,P.jsx)(s,{appear:!0,as:`div`,enter:`transition-all duration-long`,enterFrom:`opacity-0 transform-gpu translate-x-[100%] h-0`,enterTo:`opacity-100 transform-gpu translate-x-[0px] h-spacing-size-9`,leave:`ease-in-out transition-all duration-quick`,leaveFrom:`opacity-100 transform-gpu translate-x-[0px] h-spacing-size-9`,leaveTo:`opacity-0 transform-gpu translate-x-[100%] h-0`,show:r.show,children:(0,P.jsx)(j,{...e,onDismiss:()=>{n(t.map(e=>e.id===r.id?{...e,show:!1}:e))},title:`You got a new toast: `+r.text+r.id})},r.id))})]})},G={args:{dismissType:`auto`},render:e=>(0,P.jsx)(W,{...e}),parameters:{chromatic:{disableSnapshot:!0},snapshot:{skip:!0}}},K={args:{...B.args,onDismiss:()=>{}},decorators:[e=>(0,P.jsx)(h,{icons:y,children:e()})]},q=[`Default`,`Informational`,`Favorable`,`Warning`,`Critical`,`NotDismissable`,`AutoDismiss`,`ExampleDismissingToasts`,`WithProvidedIcons`],I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  parameters: {
    chromatic: {
      modes: themeModes
    }
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    status: 'informational'
  }
}`,...L.parameters?.docs?.source},description:{story:`Informational toasts indicate additional information for the user, and may be related to generic notifications or reminders.`,...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    status: 'favorable'
  }
}`,...R.parameters?.docs?.source},description:{story:`Favorable toasts indicate a successful completion of an action.`,...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: {
    status: 'warning'
  }
}`,...z.parameters?.docs?.source},description:{story:`Warning toasts indicate an action that may have undesirable consequences.`,...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: {
    status: 'critical'
  }
}`,...B.parameters?.docs?.source},description:{story:`Critical toasts signal failuser to the user, where an action may not have completed fully/successfully.`,...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    onDismiss: undefined
  }
}`,...V.parameters?.docs?.source},description:{story:"We can restrict the ability to dismiss the notification by not specifying the `onDismiss` method.",...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    dismissType: 'auto',
    timeout: 500,
    onDismiss: () => console.log('trigger onDismiss')
  }
}`,...H.parameters?.docs?.source},description:{story:"Tooltips can be instructed to auto-close after a certain period. After the timeout, the component will call the defined\n`onDismiss` method. The behavior of the dissmisal is left up to the user, which allows for complete control.",...H.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  args: {
    dismissType: 'auto'
  },
  render: args => <ToastNotificationManager {...args} />,
  parameters: {
    // For interactive use, low value in snap testing again since already covered in other stories.
    chromatic: {
      disableSnapshot: true
    },
    snapshot: {
      skip: true
    }
  }
}`,...G.parameters?.docs?.source},description:{story:`This implementation example shows how you can use toasts with state to handle multiple, stacking notifications.

For a full, production-ready implementation, clean up any toasts with show=false after the animation has completed.
- Consider using lodash.debounce to time the re-render, and useEffect that watches the list of toasts
- Any debouncing should map to whatever duration is used in \`Transition\`

Here, we use \`<Transition>\` provided by [HeadlessUI](https://github.com/chanzuckerberg/edu-design-system/blob/main/package.json#L91-L93).`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  args: {
    ...Critical.args,
    // Set here rather than left to the \`onDismiss\` action, which is applied in the browser
    // but not when the stories are rendered for snapshots, so the dismiss button this story
    // is partly about would be missing there.
    onDismiss: () => {}
  },
  decorators: [Story => <IconProvider icons={alternativeSemanticIcons}>{Story()}</IconProvider>]
}`,...K.parameters?.docs?.source},description:{story:"Both icons here come from `IconProvider`: the status icon carrying the toast's severity,\nand the dismiss button, which is the same close affordance used everywhere else.\n\nHere `critical` becomes the outline version of the icon, and the close button a minus.",...K.parameters?.docs?.description}}}})))()}J();export{H as AutoDismiss,B as Critical,I as Default,G as ExampleDismissingToasts,R as Favorable,L as Informational,V as NotDismissable,z as Warning,K as WithProvidedIcons,q as __namedExportsOrder,F as default};