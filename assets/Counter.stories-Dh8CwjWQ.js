import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{r as n}from"./react-DYrPrLM4.js";import{t as r}from"./jsx-runtime-MKhVqBIO.js";import{n as i,r as a}from"./modes-Ct0L9w7r.js";import{n as o,t as s}from"./Counter-DbuRDHfv.js";import{n as c,t as l}from"./Input-Djakl09b.js";var u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E;function D(){return(D=t((()=>{u=e(n()),o(),i(),c(),d=r(),f=({count:e,...t})=>{let[n,r]=(0,u.useState)(`Some initial text`);return(0,d.jsxs)(`div`,{className:`gap-spacing-size-1 flex w-[384px] flex-col`,children:[(0,d.jsx)(l,{"aria-label":`Type to change the count`,onChange:e=>r(e.target.value),value:n}),(0,d.jsx)(s,{count:n.length,...t})]})},p={title:`Components/Counter`,component:s,parameters:{docs:{subtitle:`A current count against its total, as a fraction or a percentage. Internal to the components that show a counting construction; not exported from the package.`},layout:`centered`},args:{count:3,total:10},tags:[`autodocs`,`beta`,`ai`,`version:1.0.0`]},m={parameters:{chromatic:{modes:a}}},h={args:{count:0}},g={args:{count:10}},_={args:{count:12}},v={args:{count:3,total:0}},y={args:{count:3,total:-10}},b={render:e=>(0,d.jsx)(f,{...e}),args:{total:20}},x={args:{variant:`percentage`}},S={args:{count:1,total:3,variant:`percentage`}},C={args:{count:12,variant:`percentage`}},w={args:{total:0,variant:`percentage`}},T={render:e=>(0,d.jsx)(f,{...e}),args:{total:20,variant:`percentage`}},E=[`Default`,`EmptyCount`,`AtTotal`,`OverTotal`,`ZeroTotal`,`NegativeTotal`,`CountChanging`,`Percentage`,`PercentageRounded`,`PercentageOverTotal`,`PercentageZeroTotal`,`PercentageChanging`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  parameters: {
    chromatic: {
      modes: themeModes
    }
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    count: 0
  }
}`,...h.parameters?.docs?.source},description:{story:`A count of zero is still shown, so the total is visible before the user types anything.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    count: 10
  }
}`,...g.parameters?.docs?.source},description:{story:`Reaching the total is a valid state, so the count keeps the default treatment.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    count: 12
  }
}`,..._.parameters?.docs?.source},description:{story:`Once the count goes past the total, the count switches to the critical treatment. The total
stays as-is; it is the limit being violated, not the thing in error. Fields allow this when
they use \`recommendedMaxLength\`, which lets the user keep typing past the count shown.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    count: 3,
    total: 0
  }
}`,...v.parameters?.docs?.source},description:{story:`A total of zero leaves every count above it invalid. Fields avoid this by hiding the counter
when no length is set, but the counter still renders it consistently.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    count: 3,
    total: -10
  }
}`,...y.parameters?.docs?.source},description:{story:`A negative total is not a state a field can reach. The counter renders what it is given and
logs a development warning rather than guessing at a correction.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: args => <InteractiveCounter {...args} />,
  args: {
    total: 20
  }
}`,...b.parameters?.docs?.source},description:{story:`The count updates as the user types, and picks up the critical treatment as soon as it passes
the total.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'percentage'
  }
}`,...x.parameters?.docs?.source},description:{story:"The same `count` and `total` can be reported as a share of the total instead of a fraction,\nusing the whole-percentage format `ProgressBar` uses.",...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    count: 1,
    total: 3,
    variant: 'percentage'
  }
}`,...S.parameters?.docs?.source},description:{story:"Percentages carry no decimals, so a count that doesn't divide evenly rounds to the nearest\nwhole number (here, 1 of 3 reads as `33%`).",...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    count: 12,
    variant: 'percentage'
  }
}`,...C.parameters?.docs?.source},description:{story:`Going over the total reads as more than 100%, and takes the same critical treatment as the
fraction variant.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    total: 0,
    variant: 'percentage'
  }
}`,...w.parameters?.docs?.source},description:{story:`There is no percentage to report against a total of zero, so the counter logs a development
error and reads \`0%\` rather than rendering a non-finite value. Pass a total greater than zero
whenever you ask for this variant.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: args => <InteractiveCounter {...args} />,
  args: {
    total: 20,
    variant: 'percentage'
  }
}`,...T.parameters?.docs?.source},description:{story:`The percentage climbs as the user types, crossing 100% at the same point the fraction variant
goes over its total.`,...T.parameters?.docs?.description}}}})))()}D();export{g as AtTotal,b as CountChanging,m as Default,h as EmptyCount,y as NegativeTotal,_ as OverTotal,x as Percentage,T as PercentageChanging,C as PercentageOverTotal,S as PercentageRounded,w as PercentageZeroTotal,v as ZeroTotal,E as __namedExportsOrder,p as default};