import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{r as n}from"./react-DYrPrLM4.js";import{t as r}from"./jsx-runtime-MKhVqBIO.js";import{n as i,t as a}from"./Menu-Cb4T1rVX.js";import{i as o,n as s,r as c,t as l}from"./Icon-w8ZrJIHv.js";import{n as u,t as d}from"./IconProvider-B21XM39p.js";import{n as f,t as p}from"./semanticIconOverrides-DR0LTV8c.js";import{n as m,r as h}from"./modes-Ct0L9w7r.js";import{n as g,t as _}from"./Avatar-CA2NJ7r6.js";import{n as v,t as y}from"./Button-Cm_Ctvog.js";var b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F;function I(){return(I=t((()=>{b=e(n()),i(),o(),f(),m(),g(),v(),u(),s(),x=r(),{userEvent:S}=__STORYBOOK_MODULE_TEST__,C={title:`Components/Menu`,component:a,parameters:{docs:{subtitle:`A dropdown that reveals or hides a list of actions.`},layout:`centered`,chromatic:{delay:500,prefersReducedMotion:`reduce`}},argTypes:{children:{control:!1},__demoMode:{table:{disable:!0}},__type:{table:{disable:!0}}},decorators:[e=>(0,x.jsx)(`div`,{className:`p-spacing-size-4`,children:(0,x.jsx)(e,{})})],tags:[`autodocs`,`version:4.0.0`]},w=(0,x.jsxs)(a.Items,{"data-testid":`menu-content`,children:[(0,x.jsxs)(a.Section,{children:[(0,x.jsx)(a.Item,{leadingContent:(0,x.jsx)(l,{name:`heart-filled`,purpose:`decorative`,size:`24px`}),trailingContent:`5`,children:`Favorite`}),(0,x.jsx)(a.Item,{leadingContent:(0,x.jsx)(l,{name:`ballot`,purpose:`decorative`,size:`24px`}),subLabel:`Everyone can see comments`,children:`Add comment`}),(0,x.jsx)(a.Item,{leadingContent:(0,x.jsx)(l,{name:`lock`,purpose:`decorative`,size:`24px`}),children:`Protect with password`})]}),(0,x.jsx)(a.Separator,{}),(0,x.jsxs)(a.Section,{children:[(0,x.jsx)(a.Item,{leadingContent:(0,x.jsx)(l,{name:`print`,purpose:`decorative`,size:`24px`}),children:`Print`}),(0,x.jsx)(a.Item,{isDestructiveAction:!0,leadingContent:(0,x.jsx)(l,{name:`trash`,purpose:`decorative`,size:`24px`}),children:`Destructive`})]}),(0,x.jsx)(a.Separator,{}),(0,x.jsxs)(a.Section,{children:[(0,x.jsx)(a.Heading,{children:`Account`}),(0,x.jsx)(a.Item,{leadingContent:(0,x.jsx)(_,{size:`sm`}),children:`Switch account`}),(0,x.jsx)(a.Item,{leadingContent:(0,x.jsx)(l,{name:`settings`,purpose:`decorative`,size:`24px`}),children:`Settings`})]}),(0,x.jsx)(a.Item,{__type:`caption`,children:`© 2026 Your Company Here, Inc.`})]}),T={parameters:{chromatic:{modes:h}},args:{children:(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(a.Button,{children:`Actions`}),w]})}},E={args:{children:(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(a.Button,{children:`Long Trigger Button Text to Demonstrate Popover Matching`}),(0,x.jsxs)(a.Items,{"data-testid":`menu-content`,children:[(0,x.jsx)(a.Item,{href:`https://headlessui.com/react/menu#menu-button`,children:`Headless UI Docs`}),(0,x.jsx)(a.Item,{href:`https://developer.mozilla.org/en-US/docs/Web/HTML/Element/menu`,children:`MDN: Menu`}),(0,x.jsx)(a.Item,{onClick:()=>console.log(`item clicked`),children:`Trigger Action`}),(0,x.jsx)(a.Item,{disabled:!0,href:`https://example.org/`,children:`Not Possible (disabled)`})]})]})}},D={args:{children:(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(a.Button,{children:`Menu`}),(0,x.jsxs)(a.Items,{"data-testid":`menu-content`,children:[(0,x.jsx)(a.Item,{href:`https://headlessui.com/react/menu#menu-button`,leadingContent:`link`,children:`Headless UI Docs`}),(0,x.jsx)(a.Item,{href:`https://developer.mozilla.org/en-US/docs/Web/HTML/Element/menu`,leadingContent:`link`,children:`MDN: Menu`}),(0,x.jsx)(a.Item,{disabled:!0,href:`https://example.org/`,leadingContent:`warning-filled`,children:`Not Possible (disabled)`})]})]})}},O={args:{children:(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(a.PlainButton,{children:(0,x.jsx)(`div`,{className:`fpo`,children:`Menu Button`})}),w]})}},k={args:{children:(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(a.PlainButton,{as:b.Fragment,children:(0,x.jsx)(y,{rank:`secondary`,children:`Secondary Button`})}),w]})}},A={tags:[`code-only`],args:{children:(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(a.PlainButton,{children:(0,x.jsx)(_,{isInteractive:!0,user:{fullName:`Josie Sandberg`}})}),w]})}},j={...T,parameters:{...T.parameters,chromatic:{delay:300},snapshot:{skip:!0}},play:async()=>{await S.tab(),await S.keyboard(` `,{delay:300})}},M={...E,parameters:{...E.parameters,chromatic:{delay:300},snapshot:{skip:!0}},play:async()=>{await S.tab(),await S.keyboard(` `,{delay:300})}},N={argTypes:{iconName:{control:`radio`,options:Object.keys(c)}},args:{iconName:`dots-vertical`},tags:[`code-only`],render:({iconName:e})=>(0,x.jsxs)(a,{children:[(0,x.jsx)(a.PlainButton,{children:(0,x.jsx)(l,{name:e,purpose:`informative`,size:`32px`,title:`show more`})}),w]})},P={args:{...T.args},decorators:[e=>(0,x.jsx)(d,{icons:p,children:e()})]},F=[`Default`,`WithLongButtonText`,`WithShortButtonText`,`WithCustomButton`,`WithCustomSecondaryButton`,`MenuWithAvatarButton`,`Opened`,`IconlessOpened`,`MenuWithIconButton`,`WithProvidedIcons`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  parameters: {
    chromatic: {
      modes: themeModes
    }
  },
  args: {
    children: <>
        <Menu.Button>Actions</Menu.Button>
        {menuItems}
      </>
  }
}`,...T.parameters?.docs?.source},description:{story:'The Default `Menu` allows for clickable menu items, and provides a default trigger\nbutton that applies `Button` with `rank` as `"primary"`, `iconLayout` as `"right"`, the\n`expand` semantic icon, and a configurable text label.',...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    children: <>
        <Menu.Button>
          Long Trigger Button Text to Demonstrate Popover Matching
        </Menu.Button>
        <Menu.Items data-testid="menu-content">
          <Menu.Item href="https://headlessui.com/react/menu#menu-button">
            Headless UI Docs
          </Menu.Item>
          <Menu.Item href="https://developer.mozilla.org/en-US/docs/Web/HTML/Element/menu">
            MDN: Menu
          </Menu.Item>
          {}
          <Menu.Item onClick={() => console.log('item clicked')}>
            Trigger Action
          </Menu.Item>
          <Menu.Item disabled href="https://example.org/">
            Not Possible (disabled)
          </Menu.Item>
        </Menu.Items>
      </>
  }
}`,...E.parameters?.docs?.source},description:{story:`Be careful when using a lot of text for a menu trigger. The UI will force the text out of the button container. Use brief text for menu triggers.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    children: <>
        <Menu.Button>Menu</Menu.Button>
        <Menu.Items data-testid="menu-content">
          <Menu.Item href="https://headlessui.com/react/menu#menu-button" leadingContent="link">
            Headless UI Docs
          </Menu.Item>
          <Menu.Item href="https://developer.mozilla.org/en-US/docs/Web/HTML/Element/menu" leadingContent="link">
            MDN: Menu
          </Menu.Item>
          <Menu.Item disabled href="https://example.org/" leadingContent="warning-filled">
            Not Possible (disabled)
          </Menu.Item>
        </Menu.Items>
      </>
  }
}`,...D.parameters?.docs?.source},description:{story:"`Menu.Button` instances can, of course, use shorter text for the trigger, which is preferred.",...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    children: <>
        <Menu.PlainButton>
          <div className="fpo">Menu Button</div>
        </Menu.PlainButton>
        {menuItems}
      </>
  }
}`,...O.parameters?.docs?.source},description:{story:"`Menu` allows for using various contents in a `PlainButton` wrapper. This lets you specify\nthe component to use as the clickable target, which includes other non-interactive components,\nor a separate `Button` component.\n\nUse `Button` if the UI requires using other treatments than what is provided by `Menu.Button`.",...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    children: <>
        <Menu.PlainButton as={React.Fragment}>
          <Button rank="secondary">Secondary Button</Button>
        </Menu.PlainButton>
        {menuItems}
      </>
  }
}`,...k.parameters?.docs?.source},description:{story:"When using `.PlainButton`, you can also use a `Button` instance within it to specify any other\nbutton details, including alternative icon/text combinations, ranks, etc.\n\n**Note**: here we use `React.Fragment` to avoid nesting `<button>` tags within a `<button>` tag.",...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  tags: ['code-only'],
  args: {
    children: <>
        <Menu.PlainButton>
          <Avatar isInteractive user={{
          fullName: 'Josie Sandberg'
        }} />
        </Menu.PlainButton>
        {menuItems}
      </>
  }
}`,...A.parameters?.docs?.source},description:{story:"Use an interactive `Avatar` component within `.PlainButton` to achieve a clickable avatar with menu attached.\n\nThis will dynamically add the focus ring to the wrapper component since it is needed to make the `Avatar`-based trigger accessible",...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  ...Default,
  parameters: {
    ...Default.parameters,
    // Sets the delay (in milliseconds) for a specific story.
    chromatic: {
      delay: 300
    },
    snapshot: {
      skip: true
    }
  },
  play: async () => {
    await userEvent.tab();
    await userEvent.keyboard(' ', {
      delay: 300
    });
  }
}`,...j.parameters?.docs?.source},description:{story:`For testing purposes: This triggers an open menu.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  ...WithLongButtonText,
  parameters: {
    ...WithLongButtonText.parameters,
    // Sets the delay (in milliseconds) for a specific story.
    chromatic: {
      delay: 300
    },
    snapshot: {
      skip: true
    }
  },
  play: async () => {
    await userEvent.tab();
    await userEvent.keyboard(' ', {
      delay: 300
    });
  }
}`,...M.parameters?.docs?.source},description:{story:`For testing purposes: This triggers an open menu with the leading slot left empty.`,...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  argTypes: {
    iconName: {
      control: 'radio',
      options: Object.keys(icons)
    }
  },
  args: {
    iconName: 'dots-vertical'
  },
  tags: ['code-only'],
  render: ({
    iconName
  }) => <Menu>
        <Menu.PlainButton>
          <Icon name={iconName} purpose="informative" size="32px" title="show more" />
        </Menu.PlainButton>
        {menuItems}
      </Menu>
}`,...N.parameters?.docs?.source},description:{story:"This Implementation Example shows how to use a menu using an `Icon` for the clickable target.",...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args
  },
  decorators: [Story => <IconProvider icons={alternativeSemanticIcons}>{Story()}</IconProvider>]
}`,...P.parameters?.docs?.source},description:{story:"The chevron on `Menu.Button` marks it as the thing that opens the menu, which is a role\nrather than a decoration, so it comes from `IconProvider` and not from a prop on the\nbutton. An `Accordion` row expanding carries the same mark.\n\nA trigger built with `Menu.PlainButton` renders whatever you put in it, so it is yours to\nset and the provider leaves it alone.",...P.parameters?.docs?.description}}}})))()}I();export{T as Default,M as IconlessOpened,A as MenuWithAvatarButton,N as MenuWithIconButton,j as Opened,O as WithCustomButton,k as WithCustomSecondaryButton,E as WithLongButtonText,P as WithProvidedIcons,D as WithShortButtonText,F as __namedExportsOrder,C as default};