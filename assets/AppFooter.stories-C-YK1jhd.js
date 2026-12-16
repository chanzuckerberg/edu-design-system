import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{G as t,a as n,i as r,nt as i}from"./iframe-DxT2znWy.js";import{n as a,t as o}from"./clsx-IgXmugU6.js";import{i as s,t as c}from"./logging-D6GpupKm.js";import{n as l,r as u}from"./Text-BCt9D9vA.js";import{i as d,n as f,r as p}from"./modes-Df1zTR4R.js";import{n as m,t as h}from"./Link-HZG07TRr.js";var g;function _(){return(_=e((()=>{g={"app-footer":`_app-footer_1syif_8`,"app-footer--emphasis-low":`_app-footer--emphasis-low_1syif_13`,"app-footer--emphasis-high":`_app-footer--emphasis-high_1syif_18`,"app-footer__home-link":`_app-footer__home-link_1syif_23`,"app-footer__title":`_app-footer__title_1syif_38`,"app-footer__wrapper":`_app-footer__wrapper_1syif_45`,"app-footer__copyright":`_app-footer__copyright_1syif_71`,"app-footer__colophon":`_app-footer__colophon_1syif_75`,"app-footer__nav-items":`_app-footer__nav-items_1syif_94`,"app-footer__nav-item":`_app-footer__nav-item_1syif_94`}})))()}var v,y;function b(){return(b=e((()=>{a(),i(),s(),m(),u(),_(),v=t(),y=({className:e,copyright:t,emphasis:n=`high`,href:r,navItems:i,onLinkClick:a,title:s,...u})=>{let d=o(g[`app-footer`],n&&g[`app-footer--emphasis-${n}`],e);return(0,v.jsx)(`footer`,{className:d,...u,children:(0,v.jsxs)(`div`,{className:g[`app-footer__wrapper`],children:[(s||t)&&(0,v.jsxs)(`div`,{className:g[`app-footer__colophon`],children:[r?typeof s==`string`?(0,v.jsx)(h,{context:`standalone`,emphasis:`low`,href:r,onClick:e=>{a&&a(e,{name:`EDS-footer-logo`,type:`link`,href:r})},size:`xs`,variant:n===`low`?void 0:`inverse`,children:s}):(0,v.jsx)(`a`,{"aria-label":`homepage`,className:g[`app-footer__home-link`],href:r,onClick:e=>{a&&a(e,{name:`EDS-footer-logo`,type:`link`,href:r})},children:(0,v.jsx)(`div`,{className:g[`app-footer__title`],children:s})}):(0,v.jsx)(`div`,{className:g[`app-footer__title`],children:s}),t&&(0,v.jsx)(l,{as:`div`,className:g[`app-footer__copyright`],preset:`body-xs`,children:t})]}),(0,v.jsx)(`menu`,{className:g[`app-footer__nav-items`],children:i?.map(e=>e.type===`link`?(0,v.jsx)(`li`,{className:g[`app-footer__nav-item`],children:(0,v.jsx)(h,{"aria-label":e.isExternal?`${e.name}, opens in a new tab`:void 0,context:`standalone`,emphasis:`low`,href:e.href,icon:e.isExternal?`open-in-new`:void 0,onClick:t=>{a&&a(t,e)},rel:e.isExternal?`noopener noreferrer`:void 0,size:`xs`,target:e.isExternal?`_blank`:void 0,variant:n===`low`?void 0:`inverse`,children:e.name})},e.name):(c([!0],`Problem with navItem data in footer: ${JSON.stringify(e)}`,`error`),(0,v.jsx)(`li`,{className:g[`app-footer__nav-item`],children:(0,v.jsx)(l,{as:`span`,preset:`body-xs`,children:`N/A`})},`error-unknown-nav-item-type-${e.name}`)))})]})})},y.displayName=`AppFooter`;try{y.displayName=`AppFooter`,y.__docgenInfo={description:`## Usage

A footer is a navigation component. It can hold links, buttons, company info, copyrights, forms, and many other elements.

### Best Practices

* Provide 3-5 important links, along with copyright information, for the footer content.
* Logos should be no wider than ~300px, and no taller than ~150px.

## Interaction

The links and content can guide users to other pages within the application, or to the marketing pages for the organization.

## Content & Accessibility

### Do's

* Include links with brief text ("Privacy policy").
* Include at most one logo, pointing to either the home page for the organization, or the application (one logo linking to the home page).
* Use sentence case for link text ("Terms of use", not "Terms Of Use").
* Name the destination in each link ("Contact support", not "Help").
* Set \`isExternal\` on links that leave the site. The footer opens them in a new tab, adds the \`open-in-new\` icon after the link text, and names the link for screen readers with the notice ("Privacy policy, opens in a new tab").

### Don'ts

* Don't use overly verbose text for any link; keep them to 1–3 words each ("Accessibility", not "Our commitment to accessibility").
* Don't use the AppFooter when working on a Single-page Application (SPA).
* Don't use a logo for any logged-in experience. Logos in \`AppFooter\` are just for landing/marketing pages (no logo in the footer of a signed-in dashboard).
* Don't use end punctuation on links ("Contact us", not "Contact us.").

## Resources

* https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/footer
* https://www.nngroup.com/articles/footers/`,displayName:`AppFooter`,filePath:`/home/runner/work/edu-design-system/edu-design-system/src/components/AppFooter/AppFooter.tsx`,methods:[],props:{href:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/AppFooter/AppFooter.tsx`,name:`TypeLiteral`}],description:`Web location for the home page. Use this to direct where the main page of the application lives.`,name:`href`,required:!1,tags:{},type:{name:`string`}},navItems:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/AppFooter/AppFooter.tsx`,name:`TypeLiteral`}],description:`Sets of navigation targets in the footer. Consider using four at maximum.`,name:`navItems`,required:!0,tags:{},type:{name:`NavLink[]`}},onLinkClick:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/AppFooter/AppFooter.tsx`,name:`TypeLiteral`}],description:"Handle the click event for a given clickable link nav item in the footer. Includes the data from the associated/clicked `NavItem` for reference\n(e.g., attaching events, tracking, etc.)",name:`onLinkClick`,required:!1,tags:{},type:{name:`AppFooterEventHandler`}},style:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/AppFooter/AppFooter.tsx`,name:`TypeLiteral`}],description:"CSS properties defined for the HTML element. Includes the component's CSS Custom Properties:\n\n- `--app-footer__bg`\n- `--app-footer__fg`",name:`style`,required:!1,tags:{},type:{name:`AppFooterCSSProperties`}},copyright:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/AppFooter/AppFooter.tsx`,name:`TypeLiteral`}],description:'Text slot for specifying the copyright information (e.g., "Copyright © ${YEAR}")',name:`copyright`,required:!1,tags:{},type:{name:`string`}},emphasis:{defaultValue:{value:`high`},declarations:[{fileName:`edu-design-system/src/components/AppFooter/AppFooter.tsx`,name:`TypeLiteral`}],description:`Determine the amount of emphasis applied to the component, e.g., low or high.

**Default is \`"high"\`**.`,name:`emphasis`,required:!1,tags:{},type:{name:`enum`,raw:`Emphasis`,value:[{value:`"low"`},{value:`"high"`}]}},title:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/AppFooter/AppFooter.tsx`,name:`TypeLiteral`}],description:`Element used for the application's logo (can be text or an image)`,name:`title`,required:!0,tags:{},type:{name:`ReactNode`}}},tags:{}}}catch{}})))()}var x,S,C,w,T,E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{i(),b(),f(),n(),x=t(),S={title:`Components/AppFooter`,component:y,parameters:{docs:{subtitle:`The persistent navigation element that appears at the bottom of a page, which provides sitemap links, space for a logo, and quick access to key actions and information. It anchors the user experience by ensuring consistent access to core functionality across all pages, which largely point to other company-wide resources. It also serves as the <footer> for accessibility landmarks.`},chromatic:{modes:{...p}}},args:{title:(0,x.jsx)(`div`,{className:`fpo h-[40px] w-[176px]`,children:`Logo goes here`}),navItems:[{type:`link`,name:`Support`,href:`#support`},{type:`link`,name:`Terms of Use`,href:`#tos`},{type:`link`,name:`Privacy Policy`,href:`#privacy`},{type:`link`,name:`Community Guidelines`,href:`#guidelines`}]},tags:[`autodocs`,`beta`,`version:2.1.0`]},C={args:{}},w={parameters:{chromatic:{modes:{...d(r.googlePixel2,r.ipadMini,r.chromebook)}}}},T={args:{title:`Logo Ipsum, Inc.`}},E={args:{copyright:`Copyright © 2026`}},D={args:{...E.args,href:`http://example.org/`}},O={args:{...T.args,...D.args}},k={args:{...C.args,title:void 0,emphasis:`low`}},A={args:{...E.args,navItems:[{type:`link`,name:`Support`,href:`#support`},{type:`link`,name:`Community forum`,href:`https://example.org/forum`,isExternal:!0}]}},j={args:{...E.args,emphasis:`high`}},M={args:{...E.args,style:{"--app-footer__bg":`light-dark(rebeccapurple, papayawhip)`,"--app-footer__fg":`light-dark(papayawhip, rebeccapurple)`}}},N=[`Default`,`Responsive`,`WithTextLogo`,`WithCopyright`,`WithFooterLink`,`WithTextLogoAndCopyright`,`LowEmphasis`,`WithExternalLinks`,`HighEmphasis`,`CustomColors`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {}
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  parameters: {
    chromatic: {
      modes: {
        ...viewportModes(chromaticViewports.googlePixel2, chromaticViewports.ipadMini, chromaticViewports.chromebook)
      }
    }
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Logo Ipsum, Inc.'
  }
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    copyright: 'Copyright © 2026'
  }
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    ...WithCopyright.args,
    href: 'http://example.org/'
  }
}`,...D.parameters?.docs?.source},description:{story:"Footers using the `href` prop get a link on the logo/text.",...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    ...WithTextLogo.args,
    ...WithFooterLink.args
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    title: undefined,
    emphasis: 'low'
  }
}`,...k.parameters?.docs?.source},description:{story:`When using the low emphasis footer, make sure not to include any logo or copyright elements.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    ...WithCopyright.args,
    navItems: [{
      type: 'link',
      name: 'Support',
      href: '#support'
    }, {
      type: 'link',
      name: 'Community forum',
      href: 'https://example.org/forum',
      isExternal: true
    }]
  }
}`,...A.parameters?.docs?.source},description:{story:"Links with `isExternal` open in a new tab and show the `open-in-new` icon after the link text.",...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    ...WithCopyright.args,
    emphasis: 'high'
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    ...WithCopyright.args,
    style: {
      '--app-footer__bg': 'light-dark(rebeccapurple, papayawhip)',
      '--app-footer__fg': 'light-dark(papayawhip, rebeccapurple)'
    }
  }
}`,...M.parameters?.docs?.source},description:{story:`Each emphasis sets its own colors, and \`--app-footer__bg\` / \`--app-footer__fg\` override those
for either one. Pass them through the \`style\` prop.

Wrap each value in \`light-dark()\` so the override follows the color mode, the same way the
emphasis defaults do. Here the two colors swap places in dark mode.

Reach for a theme token in real usage. The literal colors here are only to make the point
unmistakable: neither emphasis uses them, so the footer below is colored by the override
rather than by its emphasis.`,...M.parameters?.docs?.description}}}})))()}P();export{M as CustomColors,C as Default,j as HighEmphasis,k as LowEmphasis,w as Responsive,E as WithCopyright,A as WithExternalLinks,D as WithFooterLink,T as WithTextLogo,O as WithTextLogoAndCopyright,N as __namedExportsOrder,S as default};