import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{G as t,nt as n}from"./iframe-DxT2znWy.js";import{n as r,t as i}from"./clsx-IgXmugU6.js";import{n as a,t as o}from"./Heading-Dc9cf_SV.js";import{n as s,r as c,t as l}from"./IconSlot-CZlQqhUr.js";import{n as u,r as d,t as f}from"./IconProvider-DqdhT-_f.js";import{n as p,r as m}from"./Text-BCt9D9vA.js";import{n as h,t as g}from"./semanticIconOverrides-RL7_uyRy.js";import{n as _,r as v}from"./modes-Df1zTR4R.js";import{n as y,t as b}from"./Button-BFhzKXr5.js";var x;function S(){return(S=e((()=>{x={"page-notification":`_page-notification_1313e_10`,"page-notification--status-informational":`_page-notification--status-informational_1313e_21`,"page-notification--status-critical":`_page-notification--status-critical_1313e_25`,"page-notification--status-favorable":`_page-notification--status-favorable_1313e_29`,"page-notification--status-warning":`_page-notification--status-warning_1313e_33`,"page-notification__icon":`_page-notification__icon_1313e_38`,"page-notification__body":`_page-notification__body_1313e_54`,"page-notification--has-vertical-cta":`_page-notification--has-vertical-cta_1313e_58`,"page-notification--has-horizontal-cta":`_page-notification--has-horizontal-cta_1313e_62`,"page-notification__call-to-action":`_page-notification__call-to-action_1313e_68`,"page-notification--with-subTitle":`_page-notification--with-subTitle_1313e_74`,"page-notification__text":`_page-notification__text_1313e_78`,"page-notification__close-button":`_page-notification__close-button_1313e_87`}})))()}var C,w;function T(){return(T=e((()=>{r(),n(),y(),a(),c(),u(),m(),S(),C=t(),w=({buttonLayout:e=`vertical`,callToAction:t,className:n,subTitle:r,onDismiss:a,status:c=`informational`,title:u,...f})=>{let m=i(x[`page-notification`],c&&x[`page-notification--status-${c}`],n),h=d(c),g=d(`close`);return(0,C.jsxs)(`aside`,{className:m,...f,children:[s(h)&&(0,C.jsx)(l,{className:x[`page-notification__icon`],content:h,purpose:`decorative`,size:`24px`}),(0,C.jsxs)(`div`,{className:i(x[`page-notification__body`],e&&x[`page-notification--has-${e}-cta`]),children:[(0,C.jsxs)(`div`,{className:i(x[`page-notification__text`],r&&x[`page-notification--with-subTitle`]),children:[u&&(0,C.jsx)(o,{as:`h3`,preset:`title-md`,children:u}),r&&(0,C.jsx)(p,{as:`p`,preset:`body-sm`,children:r})]}),t&&(0,C.jsx)(`div`,{className:x[`page-notification__call-to-action`],children:t})]}),a&&(0,C.jsx)(b,{"aria-label":`Dismiss the notification`,className:x[`page-notification__close-button`],icon:g,iconLayout:`icon-only`,onClick:a,rank:`tertiary`,size:`lg`,variant:`neutral`})]})},w.displayName=`PageNotification`;try{w.displayName=`PageNotification`,w.__docgenInfo={description:`## Usage

* Notifications related to a section of a page (like a card, popover, or modal) should use an Inline Notification.
* Page Notifications are intended to display short messages. Ideally, a max of 3 lines.

## Interaction

Designers can specify whether the notification is dismissible or not. A dismissible notification renders with a close icon in the top right.

## Content & Accessibility

### Do's

* Focus on a single message or piece of information ("Your organization isn't verified yet").
* Ensure users can get the basic message and take action by scanning just the heading and CTA(s) ("Verification pending" + "Check status").
* Title: be short and descriptive, communicate the main message, and use sentence case ("Verification pending").
* Body: keep to 1–2 sentences and use sentence case ("We'll email you when it's done. This usually takes 2 business days.").

### Don'ts

* Don't rely on color to convey meaning (a warning also says "Action needed" in words).
* Don't punctuate the end of the title ("Verification pending", not "Verification pending.").
* Don't repeat or paraphrase information from the heading in the body ("Verification pending" over "Your verification is pending.").
* Don't truncate content; if more information is needed, link to it or consider a different component ("See verification steps" link).`,displayName:`PageNotification`,filePath:`/home/runner/work/edu-design-system/edu-design-system/src/components/PageNotification/PageNotification.tsx`,methods:[],props:{onDismiss:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/PageNotification/PageNotification.tsx`,name:`TypeLiteral`}],description:`Callback when notification is dismissed. When passed in, renders banner with a close icon in the top right.`,name:`onDismiss`,required:!1,tags:{},type:{name:`(() => void)`}},style:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/PageNotification/PageNotification.tsx`,name:`TypeLiteral`}],description:"CSS properties defined for the HTML element. Includes the component's CSS Custom Properties:\n\n- `--page-notification__bg`\n- `--page-notification__fg`",name:`style`,required:!1,tags:{},type:{name:`PageNotificationCSSProperties`}},buttonLayout:{defaultValue:{value:`vertical`},declarations:[{fileName:`edu-design-system/src/components/PageNotification/PageNotification.tsx`,name:`TypeLiteral`}],description:`Whether the button layout for the call to action is vertical or horizontal.`,name:`buttonLayout`,required:!1,tags:{},type:{name:`enum`,raw:`"horizontal" | "vertical"`,value:[{value:`"horizontal"`},{value:`"vertical"`}]}},callToAction:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/PageNotification/PageNotification.tsx`,name:`TypeLiteral`}],description:`Slot for a button or other interactive element to direct a user to a follow-up action`,name:`callToAction`,required:!1,tags:{},type:{name:`ReactNode`}},status:{defaultValue:{value:`informational`},declarations:[{fileName:`edu-design-system/src/components/PageNotification/PageNotification.tsx`,name:`TypeLiteral`}],description:`Keyword to characterize the state of the notification

**Default is \`"informational"\`**.`,name:`status`,required:!1,tags:{},type:{name:`enum`,raw:`Status`,value:[{value:`"critical"`},{value:`"informational"`},{value:`"warning"`},{value:`"favorable"`}]}},subTitle:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/PageNotification/PageNotification.tsx`,name:`TypeLiteral`}],description:`Secondary text used to describe the content in more detail`,name:`subTitle`,required:!1,tags:{},type:{name:`ReactNode`}}},tags:{}}}catch{}})))()}var E,D,O,k,A,j,M,N,P,F,I,L,R;function z(){return(z=e((()=>{n(),T(),h(),_(),y(),u(),E=t(),D={title:`Components/PageNotification`,component:w,parameters:{docs:{subtitle:`A page notification communicates a message about the page it appears on.`},layout:`centered`},args:{title:`Alert title which communicates info to the user`,callToAction:(0,E.jsx)(b,{rank:`secondary`,size:`sm`,variant:`neutral`,children:`Call to Action`}),className:`w-[627px]`,onDismiss:()=>{}},argTypes:{subTitle:{control:{type:`text`}},callToAction:{control:!1}},tags:[`autodocs`,`version:2.2.0`]},O={parameters:{chromatic:{modes:v}},args:{subTitle:`Body text which provides additional detail`,"aria-label":`Default alert title`,onDismiss:void 0}},k={args:{"aria-label":`Default alert title`,status:`informational`}},A={args:{status:`critical`,"aria-label":`Critical title which communicates info to the user`}},j={args:{status:`warning`,"aria-label":`Warning title which communicates info to the user`}},M={args:{status:`favorable`,"aria-label":`Favorable title which communicates info to the user`}},N={args:{"aria-label":`Default alert title`,title:`Alert title which communicates info to the user that is kind of long and wraps to multiple lines`,subTitle:`Body text which provides additional detail`}},P={args:{"aria-label":`Default alert title`,title:`Alert title which communicates info to the user that is kind of long and wraps to multiple lines`}},F={args:{"aria-label":`Default alert title`,title:`Shorter alert title`,subTitle:`Body text which provides additional detail`,buttonLayout:`horizontal`}},I={render:e=>(0,E.jsxs)(`div`,{className:`gap-spacing-size-1 flex flex-col`,children:[(0,E.jsx)(w,{...e,"aria-label":`Notification 1 of 2`,status:`critical`,subTitle:`Subtitle which provides additional detail`,title:`Test Critical Title`}),(0,E.jsx)(w,{...e,"aria-label":`Notification 2 of 2`,status:`favorable`,subTitle:`Subtitle which provides additional detail`,title:`Test Favorable Title`})]})},L={args:{...A.args},decorators:[e=>(0,E.jsx)(f,{icons:g,children:e()})]},R=[`Default`,`Informational`,`Critical`,`Warning`,`Favorable`,`WithTitleWrapping`,`WithTitleWrappingAndNoSubTitle`,`WithHorizontalLayout`,`MultipleNotifications`,`WithProvidedIcons`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  parameters: {
    chromatic: {
      modes: themeModes
    }
  },
  args: {
    subTitle: 'Body text which provides additional detail',
    'aria-label': 'Default alert title',
    onDismiss: undefined
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Default alert title',
    status: 'informational'
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    status: 'critical',
    'aria-label': 'Critical title which communicates info to the user'
  }
}`,...A.parameters?.docs?.source},description:{story:"When using critical, make sure `Button` has a matching variant specified.",...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    status: 'warning',
    'aria-label': 'Warning title which communicates info to the user'
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    status: 'favorable',
    'aria-label': 'Favorable title which communicates info to the user'
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Default alert title',
    title: 'Alert title which communicates info to the user that is kind of long and wraps to multiple lines',
    subTitle: 'Body text which provides additional detail'
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Default alert title',
    title: 'Alert title which communicates info to the user that is kind of long and wraps to multiple lines'
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Default alert title',
    title: 'Shorter alert title',
    subTitle: 'Body text which provides additional detail',
    buttonLayout: 'horizontal'
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: args => <div className="gap-spacing-size-1 flex flex-col">
      <PageNotification {...args} aria-label="Notification 1 of 2" status="critical" subTitle="Subtitle which provides additional detail" title="Test Critical Title" />
      <PageNotification {...args} aria-label="Notification 2 of 2" status="favorable" subTitle="Subtitle which provides additional detail" title="Test Favorable Title" />
    </div>
}`,...I.parameters?.docs?.source},description:{story:`When having multiple notifications on screen at once, make sure they are labeled uniquely, so that assistive technologies can tell them apart.`,...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    ...Critical.args
  },
  decorators: [Story => <IconProvider icons={alternativeSemanticIcons}>{Story()}</IconProvider>]
}`,...L.parameters?.docs?.source},description:{story:"Both icons here come from `IconProvider`: the status icon carrying the notification's\nseverity, and the dismiss button, which is the same close affordance used everywhere else.\n\nHere `critical` becomes the outline version of the icon, and the close button a minus.",...L.parameters?.docs?.description}}}})))()}z();export{A as Critical,O as Default,M as Favorable,k as Informational,I as MultipleNotifications,j as Warning,F as WithHorizontalLayout,L as WithProvidedIcons,N as WithTitleWrapping,P as WithTitleWrappingAndNoSubTitle,R as __namedExportsOrder,D as default};