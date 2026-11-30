import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{r as t}from"./react-DYrPrLM4.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{n as r,t as i}from"./FpoBlock-Dkmup5h-.js";import{n as a,r as o}from"./modes-Ct0L9w7r.js";import{n as s,t as c}from"./Button-Cm_Ctvog.js";function l(e){return(0,u.jsx)(c,{...e,onClick:()=>alert(`handle to value: ${e.to}`)})}var u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{t(),s(),r(),a(),u=n(),{userEvent:d}=__STORYBOOK_MODULE_TEST__,f={title:`Components/Button`,component:c,args:{children:`Button`,isFullWidth:!1,size:`lg`,isLoading:!1},argTypes:{isFullWidth:{control:`boolean`},isLoading:{control:`boolean`}},parameters:{docs:{subtitle:`Buttons are used to initialize an action. Button labels express what action will occur when the user interacts with it. Also known as action, call to action or CTA.`},layout:`centered`},tags:[`autodocs`,`version:3.0.0`],decorators:[e=>(0,u.jsx)(`div`,{className:`p-1`,children:e()})]},p={parameters:{chromatic:{modes:o}},args:{children:`Button`}},m={args:{...p.args},render:e=>(0,u.jsxs)(`div`,{className:`flex gap-1`,children:[(0,u.jsx)(c,{...e,className:`btn-primary`,rank:`primary`,children:`Primary`}),(0,u.jsx)(c,{...e,className:`btn-secondary`,rank:`secondary`,children:`Secondary`}),(0,u.jsx)(c,{...e,className:`btn-tertiary`,rank:`tertiary`,children:`Tertiary`})]})},h={args:{icon:`menu`,iconLayout:`left`,rank:`tertiary`,size:`sm`},play:async()=>{await d.tab()}},g={args:{...m.args,isDisabled:!0},render:m.render},_={args:{...m.args,disabled:!0},render:m.render},v={args:{rank:`tertiary`,context:`standalone`}},y={args:{...m.args,variant:`critical`},render:m.render},b={args:{...m.args,variant:`neutral`},render:m.render},x={args:{...m.args,variant:`inverse`},render:m.render,globals:{backgrounds:{value:`background-utility-default-high-emphasis`}}},S={args:{...m.args,variant:`inverse`,isDisabled:!0},render:m.render,globals:{backgrounds:{value:`background-utility-default-high-emphasis`}}},C={args:{...p.args},render:e=>(0,u.jsxs)(`div`,{className:`flex items-center gap-1`,children:[(0,u.jsx)(c,{...e,"aria-label":`Large button`,size:`lg`,children:`Large`}),(0,u.jsx)(c,{...e,"aria-label":`Medium button`,size:`md`,children:`Medium`}),(0,u.jsx)(c,{...e,"aria-label":`Small button`,size:`sm`,children:`Small`})]})},w={args:{...C.args,icon:`menu`,iconLayout:`left`},render:C.render},T={args:{...C.args,icon:`menu`,iconLayout:`right`},render:C.render},E={args:{...C.args,icon:`menu`,iconLayout:`icon-only`},render:C.render},D={args:{...C.args,isFullWidth:!0},parameters:{layout:`padded`},render:C.render},O={args:{...C.args,isFullWidth:!0,isDisabled:!0},parameters:{layout:`padded`},render:C.render},k={args:{...C.args,isLoading:!0},render:C.render},A={args:{...p.args,children:void 0,icon:`open-in-new`},render:e=>(0,u.jsxs)(`div`,{className:`flex items-center gap-1`,children:[(0,u.jsx)(c,{...e,iconLayout:`left`,children:`Left`}),(0,u.jsx)(c,{...e,iconLayout:`right`,children:`Right`}),(0,u.jsx)(c,{...e,"aria-label":`Label must be applied with icon-only layout`,iconLayout:`icon-only`})]})},j={render:e=>(0,u.jsxs)(`div`,{children:[`Lorem ipsum dolor sit amet, . Morbi porta at ante quis molestie. Nam scelerisque id diam at iaculis. Nullam sit amet iaculis erat. Nulla id tellus ante.`,` `,(0,u.jsx)(l,{...e,to:`test`,children:`consectetur adipiscing elit`})]})},M={args:{...C.args,iconLayout:`left`},render:e=>(0,u.jsxs)(`div`,{className:`flex items-center gap-1`,children:[(0,u.jsx)(c,{...e,"aria-label":`Large button`,icon:(0,u.jsx)(i,{size:24}),size:`lg`,children:`Large`}),(0,u.jsx)(c,{...e,"aria-label":`Medium button`,icon:(0,u.jsx)(i,{size:16}),size:`md`,children:`Medium`}),(0,u.jsx)(c,{...e,"aria-label":`Small button`,icon:(0,u.jsx)(i,{size:16}),size:`sm`,children:`Small`})]})},N={args:{...M.args,iconLayout:`icon-only`},render:M.render},P=[`Default`,`DefaultRanks`,`Tertiary`,`Disabled`,`JustDisabledProp`,`TertiaryStandalone`,`CriticalRanks`,`NeutralRanks`,`InverseRanks`,`InverseDisabledRanks`,`Sizes`,`LeftIconSizes`,`RightIconSizes`,`IconOnlySizes`,`FullWidths`,`DisabledFullWidths`,`LoadingStates`,`IconLayouts`,`UsingExtendedLink`,`WithFpoIconContent`,`WithFpoIconOnlyContent`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  parameters: {
    chromatic: {
      modes: themeModes
    }
  },
  args: {
    children: 'Button'
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args
  },
  render: args => {
    return <div className="flex gap-1">
        <Button {...args} className="btn-primary" rank="primary">
          Primary
        </Button>
        <Button {...args} className="btn-secondary" rank="secondary">
          Secondary
        </Button>
        <Button {...args} className="btn-tertiary" rank="tertiary">
          Tertiary
        </Button>
      </div>;
  }
}`,...m.parameters?.docs?.source},description:{story:`Each button can come in a set of ranks, denoting the importance of the button to the surrounding UI.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    icon: 'menu',
    iconLayout: 'left',
    rank: 'tertiary',
    size: 'sm'
  },
  play: async () => {
    await userEvent.tab();
  }
}`,...h.parameters?.docs?.source},description:{story:`Tertiary buttons have no border, but will on hover/focus`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    ...DefaultRanks.args,
    isDisabled: true
  },
  render: DefaultRanks.render
}`,...g.parameters?.docs?.source},description:{story:"Buttons can be disabled for each rank using `isDisabled`",...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    ...DefaultRanks.args,
    disabled: true
  },
  render: DefaultRanks.render
}`,..._.parameters?.docs?.source},description:{story:"Since `isDisabled` will set the form's proper disabled state, don't use just `disabled`. This will show a visual error.",..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    rank: 'tertiary',
    context: 'standalone'
  }
}`,...v.parameters?.docs?.source},description:{story:`Tertiary buttons can have an additional level of emphasis when stood by themselves. Use this case sparingly.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    ...DefaultRanks.args,
    variant: 'critical'
  },
  render: DefaultRanks.render
}`,...y.parameters?.docs?.source},description:{story:`Each button has variants denoting criticality, like for changes that are permanent, deletions, etc.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    ...DefaultRanks.args,
    variant: 'neutral'
  },
  render: DefaultRanks.render
}`,...b.parameters?.docs?.source},description:{story:`There is also a neutral variant, to combine into other components, or provide a muted appearance.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    ...DefaultRanks.args,
    variant: 'inverse'
  },
  render: DefaultRanks.render,
  globals: {
    backgrounds: {
      value: 'background-utility-default-high-emphasis'
    }
  }
}`,...x.parameters?.docs?.source},description:{story:`Each rank also includes an inverse variant, for use on dark backgrounds.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    ...DefaultRanks.args,
    variant: 'inverse',
    isDisabled: true
  },
  render: DefaultRanks.render,
  globals: {
    backgrounds: {
      value: 'background-utility-default-high-emphasis'
    }
  }
}`,...S.parameters?.docs?.source},description:{story:`Inverse buttons can be disabled as well`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args
  },
  render: args => {
    return <div className="flex items-center gap-1">
        <Button {...args} aria-label="Large button" size="lg">
          Large
        </Button>
        <Button {...args} aria-label="Medium button" size="md">
          Medium
        </Button>
        <Button {...args} aria-label="Small button" size="sm">
          Small
        </Button>
      </div>;
  }
}`,...C.parameters?.docs?.source},description:{story:`Buttons come in three sizes`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    ...Sizes.args,
    icon: 'menu',
    iconLayout: 'left'
  },
  render: Sizes.render
}`,...w.parameters?.docs?.source},description:{story:`Each si can have icons on the left ...`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    ...Sizes.args,
    icon: 'menu',
    iconLayout: 'right'
  },
  render: Sizes.render
}`,...T.parameters?.docs?.source},description:{story:`... or right ...`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    ...Sizes.args,
    icon: 'menu',
    iconLayout: 'icon-only'
  },
  render: Sizes.render
}`,...E.parameters?.docs?.source},description:{story:`... or an icon all by itself.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    ...Sizes.args,
    isFullWidth: true
  },
  parameters: {
    layout: 'padded'
  },
  render: Sizes.render
}`,...D.parameters?.docs?.source},description:{story:`Buttons can come with full width set, which will expand the button to its maximum width (diferent for each size)`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    ...Sizes.args,
    isFullWidth: true,
    isDisabled: true
  },
  parameters: {
    layout: 'padded'
  },
  render: Sizes.render
}`,...O.parameters?.docs?.source},description:{story:`Buttons can come with full width set, which will expand the button to its maximum width (diferent for each size). Respects Disabled`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    ...Sizes.args,
    isLoading: true
  },
  render: Sizes.render
}`,...k.parameters?.docs?.source},description:{story:`When in the loading state, a button will show a loading indicator in place of the normal button text, maintaining the initial size.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    children: undefined,
    icon: 'open-in-new'
  },
  render: args => {
    return <div className="flex items-center gap-1">
        <Button {...args} iconLayout="left">
          Left
        </Button>
        <Button {...args} iconLayout="right">
          Right
        </Button>
        <Button {...args} aria-label="Label must be applied with icon-only layout" iconLayout="icon-only" />
      </div>;
  }
}`,...A.parameters?.docs?.source},description:{story:'`iconLayout` lets you place the icons adjacent to button text, or as the only visible element.\nWhen using `"icon-only"`, you **must** include a label (e.g., via `aria-label`).',...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: args => <div>
      Lorem ipsum dolor sit amet, . Morbi porta at ante quis molestie. Nam
      scelerisque id diam at iaculis. Nullam sit amet iaculis erat. Nulla id
      tellus ante.{' '}
      <ExtendedButton {...args} to="test">
        consectetur adipiscing elit
      </ExtendedButton>
    </div>
}`,...j.parameters?.docs?.source},description:{story:`You can extend a component's props for use with libraries that aid navigation, e.g., react-dom-router, et al.

Steps to use:

* import \`ButtonProps\`
* use the type param. to augment the types for \`Button\` with the library's type
* Now export a new function component that uses the new prop type and returns a composed function

When using this pattern, you likely want to also specify the library's Button component using \`as\`

\`\`\`tsx
type CustomLinkProps = React.ComponentProps<typeof CustomLink>;
type ExtendedProps = LinkProps<CustomLinkProps>;

export default function Button({children, ...other}: ExtendedProps) {
  return (
   <Button as={CustomButton} {...other}>
     {children}
   </Button>
  );
}
\`\`\``,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    ...Sizes.args,
    iconLayout: 'left'
  },
  render: args => <div className="flex items-center gap-1">
      <Button {...args} aria-label="Large button" icon={<FpoBlock size={24} />} size="lg">
        Large
      </Button>
      <Button {...args} aria-label="Medium button" icon={<FpoBlock size={16} />} size="md">
        Medium
      </Button>
      <Button {...args} aria-label="Small button" icon={<FpoBlock size={16} />} size="sm">
        Small
      </Button>
    </div>
}`,...M.parameters?.docs?.source},description:{story:`The icon slot takes arbitrary content, not only an EDS icon name. The blocks below stand
in for whatever you supply, so the slot itself is the subject rather than the icon that
happened to be picked.

\`Button\` renders a 24px icon at \`size="lg"\` and 16px below it, so each block matches its
own button.`,...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    ...WithFpoIconContent.args,
    iconLayout: 'icon-only'
  },
  render: WithFpoIconContent.render
}`,...N.parameters?.docs?.source},description:{story:'`iconLayout="icon-only"` takes content the same way. The button still gets its accessible\nname from `aria-label`, since the slot is decorative either way.',...N.parameters?.docs?.description}}}})))()}F();export{y as CriticalRanks,p as Default,m as DefaultRanks,g as Disabled,O as DisabledFullWidths,D as FullWidths,A as IconLayouts,E as IconOnlySizes,S as InverseDisabledRanks,x as InverseRanks,_ as JustDisabledProp,w as LeftIconSizes,k as LoadingStates,b as NeutralRanks,T as RightIconSizes,C as Sizes,h as Tertiary,v as TertiaryStandalone,j as UsingExtendedLink,M as WithFpoIconContent,N as WithFpoIconOnlyContent,P as __namedExportsOrder,f as default};