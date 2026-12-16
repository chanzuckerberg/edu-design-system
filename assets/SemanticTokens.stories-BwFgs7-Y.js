import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{G as t,_ as n,d as r,g as i,nt as a,v as o,y as s}from"./iframe-DxT2znWy.js";import{i as c,n as l,r as u,t as d}from"./TokenList-CzHTFHwr.js";var f,p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{s(),a(),c(),f=t(),p={title:`Design Tokens/(2) Semantic`,component:d,args:{caption:`Tokens`,size:`md`},parameters:{chromatic:{diffThreshold:.75,delay:100},controls:{disable:!0},docs:{description:{component:`This page documents all of the semantic token values, mapped to primitive tokens. These tokens are meant to be used both inside internal EDS components, and within custom components.`},page:()=>(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(o,{}),(0,f.jsx)(n,{}),(0,f.jsx)(r,{}),(0,f.jsx)(i,{})]})},a11y:{test:`off`}}},m={args:{caption:`Text Utility Tokens`,listItems:u(`eds-theme-color-text-utility`,`color`,(e,t,n)=>t===`figma`?`→ text/utility/`+l(e,n):`text-utility-`+l(e,n))}},h={args:{caption:`Background Utility Tokens`,listItems:u(`eds-theme-color-background-utility`,`color`,(e,t,n)=>t===`figma`?`→ background/utility/`+l(e,n):`bg-utility-`+l(e,n))}},g={args:{caption:`Border Utility Tokens`,listItems:u(`eds-theme-color-border-utility`,`color`,(e,t,n)=>t===`figma`?`→ border/utility/`+l(e,n):`border-utility-`+l(e,n))}},_={args:{caption:`Border Radius Tokens`,subCaption:`Border radii can be used internally in components, and with custom components, except for -tab- and -notification- tokens.`,listItems:u(`eds-theme-border-radius`,`size`,(e,t,n)=>t===`figma`?`→ border-radius/`+l(e,n):`rounded-`+l(e,n))}},v={args:{caption:`Background Visualization Tokens`,subCaption:`Background visualization tokens fill the marks in graphical presentations of data (bar charts, line charts, heatmaps, etc.)`,listItems:u(`eds-theme-color-background-visualization`,`color`,(e,t,n)=>t===`figma`?`→ background/visualization/`+l(e,n):`bg-visualization-`+l(e,n))}},y={args:{caption:`Text Visualization Tokens`,listItems:u(`eds-theme-color-text-visualization`,`color`,(e,t,n)=>t===`figma`?`→ text/visualization/`+l(e,n):`text-visualization-`+l(e,n))}},b={args:{caption:`Icon Visualization Tokens`,listItems:u(`eds-theme-color-icon-visualization`,`color`,(e,t,n)=>t===`figma`?`→ icon/visualization/`+l(e,n):`text-visualization-`+l(e,n))}},x=[`TextUtility`,`BackgroundUtility`,`BorderUtility`,`BorderRadii`,`BackgroundVisualization`,`TextVisualization`,`IconVisualization`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    caption: 'Text Utility Tokens',
    listItems: getTokenListItems('eds-theme-color-text-utility', 'color', (name, column, filterTerm) => {
      if (column === 'figma') {
        return '→ text/utility/' + getSpecifier(name, filterTerm);
      } else {
        return 'text-utility-' + getSpecifier(name, filterTerm);
      }
    })
  }
}`,...m.parameters?.docs?.source},description:{story:`Text utility tokens can be used to add color to individual custom elements.

- Do not use state tokens (e.g., ending with \`-(hover|active|visited)\`) for non-interactive elements`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    caption: 'Background Utility Tokens',
    listItems: getTokenListItems('eds-theme-color-background-utility', 'color', (name, column, filterTerm) => {
      if (column === 'figma') {
        return '→ background/utility/' + getSpecifier(name, filterTerm);
      } else {
        return 'bg-utility-' + getSpecifier(name, filterTerm);
      }
    })
  }
}`,...h.parameters?.docs?.source},description:{story:`Background utility tokens can be used to add color to individual custom elements.

- Do not use state tokens (e.g., ending with \`-(hover|active|visited)\`) for non-interactive elements`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    caption: 'Border Utility Tokens',
    listItems: getTokenListItems('eds-theme-color-border-utility', 'color', (name, column, filterTerm) => {
      if (column === 'figma') {
        return '→ border/utility/' + getSpecifier(name, filterTerm);
      } else {
        return 'border-utility-' + getSpecifier(name, filterTerm);
      }
    })
  }
}`,...g.parameters?.docs?.source},description:{story:`Border utility tokens can be used to add color to individual custom elements.

- Do not use state tokens (e.g., ending with \`-(hover|active|visited)\`) for non-interactive elements`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    caption: 'Border Radius Tokens',
    subCaption: 'Border radii can be used internally in components, and with custom components, except for -tab- and -notification- tokens.',
    listItems: getTokenListItems('eds-theme-border-radius', 'size', (name, column, filterTerm) => {
      if (column === 'figma') {
        return '→ border-radius/' + getSpecifier(name, filterTerm);
      } else {
        return 'rounded-' + getSpecifier(name, filterTerm);
      }
    })
  }
}`,..._.parameters?.docs?.source},description:{story:`Border radii can be used internally in components, and with custom components.

Do **not** use any of the component radii in custom components.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    caption: 'Background Visualization Tokens',
    subCaption: 'Background visualization tokens fill the marks in graphical presentations of data (bar charts, line charts, heatmaps, etc.)',
    listItems: getTokenListItems('eds-theme-color-background-visualization', 'color', (name, column, filterTerm) => {
      if (column === 'figma') {
        return '→ background/visualization/' + getSpecifier(name, filterTerm);
      } else {
        return 'bg-visualization-' + getSpecifier(name, filterTerm);
      }
    })
  }
}`,...v.parameters?.docs?.source},description:{story:`Background visualization tokens fill the marks in charts, graphs, heatmaps, and other custom data visualization components.

- Use them only where a color stands for a value in the data. For interface roles (status, emphasis, interactivity), use the utility tokens instead`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    caption: 'Text Visualization Tokens',
    listItems: getTokenListItems('eds-theme-color-text-visualization', 'color', (name, column, filterTerm) => {
      if (column === 'figma') {
        return '→ text/visualization/' + getSpecifier(name, filterTerm);
      } else {
        return 'text-visualization-' + getSpecifier(name, filterTerm);
      }
    })
  }
}`,...y.parameters?.docs?.source},description:{story:"Text visualization tokens color labels that sit on a background visualization fill.\n\n- Pair a fill with the text token of the same palette and step (`categorical-1-highEmphasis`, `scalar-2`, `divergent-minus-1`). Each one meets 4.5:1 on its fill in both light and dark\n- `default` and `inverse` are deprecated and will be removed in the next major version. Use the per-step token instead",...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    caption: 'Icon Visualization Tokens',
    listItems: getTokenListItems('eds-theme-color-icon-visualization', 'color', (name, column, filterTerm) => {
      if (column === 'figma') {
        return '→ icon/visualization/' + getSpecifier(name, filterTerm);
      } else {
        return 'text-visualization-' + getSpecifier(name, filterTerm);
      }
    })
  }
}`,...b.parameters?.docs?.source},description:{story:`Icon visualization tokens color icons that sit on a background visualization fill.

- Each one resolves to the same color as the text visualization token of the same palette and step
- We currently use the text tokens for any uses in utility classes (e.g., Tailwind)`,...b.parameters?.docs?.description}}}})))()}S();export{h as BackgroundUtility,v as BackgroundVisualization,_ as BorderRadii,g as BorderUtility,b as IconVisualization,m as TextUtility,y as TextVisualization,x as __namedExportsOrder,p as default};