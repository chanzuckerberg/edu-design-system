import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{G as t,nt as n}from"./iframe-DxT2znWy.js";import{n as r,t as i}from"./clsx-IgXmugU6.js";import{n as a,r as o,t as s}from"./IconProvider-DqdhT-_f.js";import{n as c,r as l}from"./Text-BCt9D9vA.js";import{n as u,t as d}from"./semanticIconOverrides-RL7_uyRy.js";import{n as f,r as p}from"./modes-Df1zTR4R.js";import{n as m,t as h}from"./Link-HZG07TRr.js";import{n as g,t as _}from"./Button-BFhzKXr5.js";import{n as v,t as y}from"./ButtonGroup-Cvuo6uSa.js";var b;function x(){return(x=e((()=>{b={"app-notification":`_app-notification_h8lyp_8`,"app-notification--variant-default":`_app-notification--variant-default_h8lyp_11`,"app-notification--variant-inverse":`_app-notification--variant-inverse_h8lyp_16`,"app-notification__content":`_app-notification__content_h8lyp_27`,"app-notification__title":`_app-notification__title_h8lyp_33`,"app-notification__actions":`_app-notification__actions_h8lyp_37`,"app-notification__close-btn":`_app-notification__close-btn_h8lyp_51`}})))()}var S,C;function w(){return(w=e((()=>{r(),n(),g(),a(),l(),x(),S=t(),C=({className:e,children:t,onDismiss:n,subTitle:r,title:a,variant:s=`default`,...l})=>{let u=i(b[`app-notification`],s&&b[`app-notification--variant-${s}`],e),d=o(`close`);return(0,S.jsx)(`div`,{className:u,role:`status`,...l,children:(0,S.jsxs)(`div`,{className:b[`app-notification__content`],children:[(0,S.jsxs)(`section`,{children:[(0,S.jsx)(c,{as:`div`,className:b[`app-notification__title`],preset:`title-md`,children:a}),(0,S.jsx)(c,{as:`span`,preset:`body-sm`,children:r}),t&&(0,S.jsx)(`div`,{className:b[`app-notification__actions`],children:t})]}),n&&(0,S.jsx)(_,{"aria-label":`close`,className:b[`app-notification__close-btn`],context:`default`,icon:d,iconLayout:`icon-only`,onClick:n,rank:`tertiary`,variant:s===`inverse`?`neutral`:`inverse`})]})})},C.displayName=`AppNotification`;try{C.displayName=`AppNotification`,C.__docgenInfo={description:`## Usage

* Use app notifications sparingly for global messages that affect an entire system.
* Don't use them for engagement messaging, upselling a new feature, or feedback messaging. Use an inline notification or a toast notification instead.
* Don't use for quick confirmation messages. Use a toast component instead because they appear and disappear with little disruption.

### Best Practices

* Do use for a global condition required for the website or app to function, for example, maintenance updates.
* Don't use for quick confirmation messages.

## Interaction

App notifications follow users from screen to screen and remain until dismissed or until the state that caused the notification is resolved. Designers can specify whether the notification is dismissable or persistent. When dismissable, an "X" appears in the top right corner.

## Content & Accessibility

App notification titles should be concise, ideally no more than two lines long.

### Do's

* Focus on a single message or piece of information ("Scheduled maintenance on Oct 15").
* Ensure users can get the basic message and take action by scanning just the heading and CTA(s) ("Sharing opens in Fall 2026" + "See which plans include it").
* Keep the title short and descriptive, communicating the main message in sentence case ("New report types available").
* Keep the body to 1–2 sentences, using sentence case ("Reports will be unavailable from 9–10 PM PT.").
* Use a real date when one is known ("Oct 15, 2026", not "soon").
* Include at most one action, and link the words that say what people will get ("See which plans include it", not "Click here").
* Show one banner at a time; if two compete, show the more severe one or combine them (a maintenance notice waits while an outage banner is up).

### Don'ts

* Don't rely on color to convey meaning (a red banner also says "Service outage" in words).
* Don't punctuate the end of the title ("Maintenance on Oct 15", not "Maintenance on Oct 15.").
* Don't repeat or paraphrase information in the heading ("Maintenance tonight" over "There will be maintenance tonight.").
* Don't truncate content; if more information is needed, link to it or consider a different component ("See the full schedule" link).
* Don't use more than 3 sentences, title and body together (move the detail to a help page).`,displayName:`AppNotification`,filePath:`/home/runner/work/edu-design-system/edu-design-system/src/components/AppNotification/AppNotification.tsx`,methods:[],props:{title:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/AppNotification/AppNotification.tsx`,name:`TypeLiteral`}],description:`The title/heading of the notification`,name:`title`,required:!0,tags:{},type:{name:`string`}},subTitle:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/AppNotification/AppNotification.tsx`,name:`TypeLiteral`}],description:`Secondary text used to describe the notification in more detail`,name:`subTitle`,required:!0,tags:{},type:{name:`ReactNode`}},variant:{defaultValue:{value:`default`},declarations:[{fileName:`edu-design-system/src/components/AppNotification/AppNotification.tsx`,name:`TypeLiteral`}],description:`Treatment for component (whether it is dark on light text, or light on dark text)`,name:`variant`,required:!1,tags:{},type:{name:`enum`,raw:`"default" | "inverse"`,value:[{value:`"default"`},{value:`"inverse"`}]}},children:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/AppNotification/AppNotification.tsx`,name:`TypeLiteral`}],description:'Contents of the component below the title and sub-title (used mainly for `ButtonGroup` containing ranked, `size="sm"` `Buttons`)',name:`children`,required:!1,tags:{},type:{name:`ReactNode`}},className:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/AppNotification/AppNotification.tsx`,name:`TypeLiteral`}],description:`CSS class names that can be appended to the component.`,name:`className`,required:!1,tags:{},type:{name:`string`}},onDismiss:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/AppNotification/AppNotification.tsx`,name:`TypeLiteral`}],description:`Callback when banner is dismissed. When passed in, renders banner with a close icon in the top right.`,name:`onDismiss`,required:!1,tags:{},type:{name:`(() => void)`}}},tags:{}}}catch{}})))()}var T,E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{n(),w(),u(),f(),g(),v(),a(),m(),T=t(),E={title:`Components/AppNotification`,component:C,parameters:{docs:{subtitle:`A global alert that persists across pages.`},chromatic:{modes:p},layout:`centered`},args:{title:`This is an AppNotification title`,subTitle:`Lorem ipsum dolor sit amet consectetur. At et vitae quis amet felis mollis in vitae. Eget in neque et molestie. Luctus sed id commodo volutpat. In a eu in id molestie consectetur pellentesque.`},argTypes:{children:{control:!1},subTitle:{control:`text`}},tags:[`autodocs`,`version:3.0.2`]},D={args:{}},O={render:e=>(0,T.jsx)(C,{...e,children:(0,T.jsxs)(y,{buttonLayout:`horizontal`,className:`!flex-row`,children:[(0,T.jsx)(_,{rank:`secondary`,size:`sm`,variant:e.variant===`inverse`?void 0:`inverse`,children:`Call To Action`}),(0,T.jsx)(_,{rank:`tertiary`,size:`sm`,variant:e.variant===`inverse`?void 0:`inverse`,children:`Other action`})]})})},k={args:{subTitle:(0,T.jsxs)(T.Fragment,{children:[`Some text with a`,` `,(0,T.jsx)(h,{href:`https://example.com/`,variant:`inverse`,children:`link`}),` `,`in.`]})}},A={args:{variant:`inverse`},render:e=>(0,T.jsx)(C,{...e,children:(0,T.jsxs)(y,{buttonLayout:`horizontal`,className:`!flex-row`,children:[(0,T.jsx)(_,{rank:`secondary`,size:`sm`,variant:e.variant===`inverse`?void 0:`inverse`,children:`Call To Action`}),(0,T.jsx)(_,{rank:`tertiary`,size:`sm`,variant:e.variant===`inverse`?void 0:`inverse`,children:`Other action`})]})})},j={args:{...O.args,subTitle:`Limited subTitle text`,onDismiss:()=>{console.log(`dismissing!`)}},render:O.render},M={args:{...A.args,onDismiss:()=>{console.log(`dismissing!`)}},render:A.render},N={args:{...D.args,onDismiss:()=>{}},decorators:[e=>(0,T.jsx)(s,{icons:d,children:e()})]},P=[`Default`,`WithControls`,`WithLinkInSubtitle`,`InverseVariant`,`WithDismissAndControls`,`InverseWithDismissAndControls`,`WithProvidedIcons`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {}
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: args => <AppNotification {...args}>
      <ButtonGroup buttonLayout="horizontal" className="!flex-row">
        <Button rank="secondary" size="sm" variant={args.variant === 'inverse' ? undefined : 'inverse'}>
          Call To Action
        </Button>
        <Button rank="tertiary" size="sm" variant={args.variant === 'inverse' ? undefined : 'inverse'}>
          Other action
        </Button>
      </ButtonGroup>
    </AppNotification>
}`,...O.parameters?.docs?.source},description:{story:'`AppNotification`s can contain children that represent actions related to the notification.\nThese should be composed in a `ButtonGroup` component using `size="sm"` `Button`s, and put the primary `Button` / CTA on the left-hand side.',...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    subTitle: <>
        Some text with a{' '}
        <Link href="https://example.com/" variant="inverse">
          link
        </Link>{' '}
        in.
      </>
  }
}`,...k.parameters?.docs?.source},description:{story:"Subtitles in `AppNotification` can be formatted and also contain links. While light formatting is allowed, contents of subTitle should remain as prose.",...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'inverse'
  },
  render: args => <AppNotification {...args}>
      <ButtonGroup buttonLayout="horizontal" className="!flex-row">
        <Button rank="secondary" size="sm" variant={args.variant === 'inverse' ? undefined : 'inverse'}>
          Call To Action
        </Button>
        <Button rank="tertiary" size="sm" variant={args.variant === 'inverse' ? undefined : 'inverse'}>
          Other action
        </Button>
      </ButtonGroup>
    </AppNotification>
}`,...A.parameters?.docs?.source},description:{story:"`AppNotification` components can have an inverse variant",...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    ...WithControls.args,
    subTitle: 'Limited subTitle text',
    onDismiss: () => {
      console.log('dismissing!');
    }
  },
  render: WithControls.render
}`,...j.parameters?.docs?.source},description:{story:"When dismissed, `AppNotification` can trigger an action on dismissal.",...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    ...InverseVariant.args,
    onDismiss: () => {
      console.log('dismissing!');
    }
  },
  render: InverseVariant.render
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    onDismiss: () => {}
  },
  decorators: [Story => <IconProvider icons={alternativeSemanticIcons}>{Story()}</IconProvider>]
}`,...N.parameters?.docs?.source},description:{story:"The dismiss button comes from `IconProvider`, so it carries the same mark as the close\nbutton on a `Modal`, an `InputChip`, or any other notification.",...N.parameters?.docs?.description}}}})))()}F();export{D as Default,A as InverseVariant,M as InverseWithDismissAndControls,O as WithControls,j as WithDismissAndControls,k as WithLinkInSubtitle,N as WithProvidedIcons,P as __namedExportsOrder,E as default};