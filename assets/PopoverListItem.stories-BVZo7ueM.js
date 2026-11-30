import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{r as t}from"./react-DYrPrLM4.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{n as r,t as i}from"./Icon-w8ZrJIHv.js";import{n as a,t as o}from"./FpoBlock-Dkmup5h-.js";import{n as s,r as c}from"./modes-Ct0L9w7r.js";import{n as l,t as u}from"./Avatar-CA2NJ7r6.js";import{n as d,t as f}from"./PopoverListItem-Dl_-YqcF.js";var p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k;function A(){return(A=e((()=>{t(),d(),a(),s(),l(),r(),p=n(),m={title:`Components/PopoverListItem`,component:f,parameters:{docs:{subtitle:`Structure and styles for an individual item in a popover that contains a list of items.`},layout:`centered`},tags:[`autodocs`,`version:2.1.1`],argTypes:{leadingContent:{control:!1},__type:{table:{disable:!0}},trailingContent:{control:!1}}},h={parameters:{chromatic:{modes:c}},args:{children:`Favorite`,leadingContent:(0,p.jsx)(i,{name:`heart-filled`,purpose:`decorative`,size:`24px`}),subLabel:`Save posts for later`}},g={args:{children:`Favorite`,leadingContent:(0,p.jsx)(i,{name:`heart-filled`,purpose:`decorative`,size:`24px`}),trailingContent:`5`,subLabel:`Save posts for later`}},_={args:{...h.args,leadingContent:void 0,children:`Favorite`,subLabel:`Save posts for later`,__type:`listitem`}},v={args:{children:`Print`,leadingContent:(0,p.jsx)(i,{name:`print`,purpose:`decorative`,size:`24px`}),isDisabled:!0,__type:`listitem`}},y={args:{children:`Delete`,leadingContent:(0,p.jsx)(i,{name:`trash`,purpose:`decorative`,size:`24px`}),isDestructiveAction:!0}},b={args:{...v.args,...y.args,subLabel:`Permanently remove this item`}},x={args:{children:`Switch account`,leadingContent:(0,p.jsx)(u,{icon:`arrows-circular`,size:`sm`,variant:`icon`})}},S={args:{children:`Add comment`,leadingContent:(0,p.jsx)(i,{name:`document-blank`,purpose:`decorative`,size:`24px`}),trailingContent:`5`}},C={args:{children:`Add comment`,leadingContent:(0,p.jsx)(i,{name:`document-blank`,purpose:`decorative`,size:`24px`}),trailingContent:(0,p.jsx)(i,{name:`check`,purpose:`decorative`,size:`24px`})}},w={args:{...S.args,trailingContent:`⌘K`}},T={args:{__type:`separator`}},E={args:{__type:`caption`,children:`Copyright 2005 Logo Ipsum Inc. All rights reserved.`}},D={args:{__type:`label`,children:`Account`}},O={args:{...C.args,leadingContent:(0,p.jsx)(o,{size:24}),trailingContent:(0,p.jsx)(o,{size:24})}},k=[`Default`,`DefaultWithTrailingContent`,`WithNoIcon`,`Disabled`,`Destructive`,`DisabledAndDestructive`,`WithLeadingAvatar`,`WithLeadingAndTrailingContent`,`WithLeadingAndTrailingIcons`,`WithKeyboardShortcut`,`Separator`,`Caption`,`Label`,`WithFpoContentSlots`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  parameters: {
    chromatic: {
      modes: themeModes
    }
  },
  args: {
    children: 'Favorite',
    leadingContent: <Icon name={'heart-filled'} purpose="decorative" size="24px" />,
    subLabel: 'Save posts for later'
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'Favorite',
    leadingContent: <Icon name={'heart-filled'} purpose="decorative" size="24px" />,
    trailingContent: '5',
    subLabel: 'Save posts for later'
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    leadingContent: undefined,
    children: 'Favorite',
    subLabel: 'Save posts for later',
    __type: 'listitem'
  }
}`,..._.parameters?.docs?.source},description:{story:"Note: using `__type` list item b/c there is no leading content to display. Other types preserve that space for checkboxes.",..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'Print',
    leadingContent: <Icon name={'print'} purpose="decorative" size="24px" />,
    isDisabled: true,
    __type: 'listitem'
  }
}`,...v.parameters?.docs?.source},description:{story:`Popover list items can be disabled, and ignore all user interaction.

Note: using \`__type\` list item b/c there is no leading content to display`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'Delete',
    leadingContent: <Icon name="trash" purpose="decorative" size="24px" />,
    isDestructiveAction: true
  }
}`,...y.parameters?.docs?.source},description:{story:`Popover list items can be marked as destructive, with support for all of the other options.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    ...Disabled.args,
    ...Destructive.args,
    subLabel: 'Permanently remove this item'
  }
}`,...b.parameters?.docs?.source},description:{story:`Popover list items can be marked as destructive while disabled. In such cases, it should appear as disabled.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'Switch account',
    leadingContent: <Avatar icon="arrows-circular" size="sm" variant="icon" />
  }
}`,...x.parameters?.docs?.source},description:{story:"Leading content is a flexible slot, and can contain many elements, including `Avatar`s.",...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'Add comment',
    leadingContent: <Icon name="document-blank" purpose="decorative" size="24px" />,
    trailingContent: '5'
  }
}`,...S.parameters?.docs?.source},description:{story:`List items can also have trailing content. By default this is plain text, but can also function as a flexible slot.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'Add comment',
    leadingContent: <Icon name="document-blank" purpose="decorative" size="24px" />,
    trailingContent: <Icon name="check" purpose="decorative" size="24px" />
  }
}`,...C.parameters?.docs?.source},description:{story:`List items can also have trailing content. By default this is plain text, but can also function as a flexible slot.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    ...WithLeadingAndTrailingContent.args,
    trailingContent: '⌘K'
  }
}`,...w.parameters?.docs?.source},description:{story:`This includes displaying keyboard shortcuts using system glyphs.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    __type: 'separator'
  }
}`,...T.parameters?.docs?.source},description:{story:`Separators exist to improve the appearance of related/grouped menu items.

Note: uses \`__type="separator"\`.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    __type: 'caption',
    children: 'Copyright 2005 Logo Ipsum Inc. All rights reserved.'
  }
}`,...E.parameters?.docs?.source},description:{story:`Captions can be used to display non-interactive, supplementary text in a menu (e.g., a copyright footer).

Note: uses \`__type="caption"\`.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    __type: 'label',
    children: 'Account'
  }
}`,...D.parameters?.docs?.source},description:{story:`Labels can help label the content within a popover list item section.

Note: uses \`__type="label"\`.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    ...WithLeadingAndTrailingIcons.args,
    leadingContent: <FpoBlock size={24} />,
    trailingContent: <FpoBlock size={24} />
  }
}`,...O.parameters?.docs?.source},description:{story:`Both slots take arbitrary content, not only an icon. The blocks below stand in for
whatever you supply, so the slot itself is the subject rather than the icon that
happened to be picked.`,...O.parameters?.docs?.description}}}})))()}A();export{E as Caption,h as Default,g as DefaultWithTrailingContent,y as Destructive,v as Disabled,b as DisabledAndDestructive,D as Label,T as Separator,O as WithFpoContentSlots,w as WithKeyboardShortcut,S as WithLeadingAndTrailingContent,C as WithLeadingAndTrailingIcons,x as WithLeadingAvatar,_ as WithNoIcon,k as __namedExportsOrder,m as default};