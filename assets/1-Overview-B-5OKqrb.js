import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{C as t,G as n,S as r,h as i,y as a}from"./iframe-DxT2znWy.js";function o(e){let n={a:`a`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(i,{title:`Documentation/Content Guidelines/(1) Overview`}),`
`,(0,c.jsx)(n.h1,{id:`content-guidelines`,children:`Content Guidelines`}),`
`,(0,c.jsx)(n.p,{children:`These guidelines cover the words inside an interface built with EDS: button labels, error messages, empty states,
placeholders, tooltips, toasts, badges, banners, modals, page titles, and instructions. They don't cover docs,
marketing, or long-form prose.`}),`
`,(0,c.jsx)(n.p,{children:`Use them when you write copy for a design, review copy in a pull request, or pick the text that goes into an EDS
component's props.`}),`
`,(0,c.jsx)(n.h2,{id:`how-the-guidelines-are-organized`,children:`How the guidelines are organized`}),`
`,(0,c.jsxs)(n.ul,{children:[`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.a,{href:`/?path=/docs/documentation-content-guidelines-2-voice-and-grammar--summary-docs`,children:`Voice and grammar`}),` applies to every
string: voice and tone, grammar, capitalization, punctuation, terminology, numbers, and dates.`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.a,{href:`/?path=/docs/documentation-content-guidelines-3-component-patterns--summary-docs`,children:`Component patterns`}),` covers copy for
specific components, each with a length ceiling, examples, and a list of things to avoid.`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.a,{href:`/?path=/docs/documentation-content-guidelines-4-page-structure--summary-docs`,children:`Page structure`}),` covers page titles, section
headings, descriptive text, and step-by-step instructions.`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.a,{href:`/?path=/docs/documentation-content-guidelines-5-accessibility-and-ethics--summary-docs`,children:`Accessibility and ethics`}),` covers
link and button text, alt text, color-only status, naming, and dark patterns. It applies to every string.`]}),`
`,(0,c.jsxs)(n.li,{children:[`Each component's own docs page has a `,(0,c.jsx)(n.strong,{children:`Content & Accessibility`}),` section with the rules for that component's text:
word limits, case, end punctuation, accessible names, and examples. Check it alongside the matching pattern here.`]}),`
`]}),`
`,(0,c.jsx)(n.p,{children:`Voice and grammar always applies underneath a component pattern. When the two seem to conflict, the more specific
rule wins: a component's own Content & Accessibility section over a component pattern, a component pattern over the
general grammar rule, and the destructive-action rules over the general button rules.`}),`
`,(0,c.jsx)(n.h2,{id:`length-ceilings-are-limits-not-targets`,children:`Length ceilings are limits, not targets`}),`
`,(0,c.jsx)(n.p,{children:`Most patterns give a numeric ceiling, such as "3 words" for a button or "20 words" for descriptive text. Shorter
than the ceiling is fine. Longer isn't. When copy can't fit, that's usually a sign it belongs in a different
pattern: a tooltip that needs two sentences is body text, and a modal that needs 60 words is a page.`}),`
`,(0,c.jsx)(n.h2,{id:`product-terminology`,children:`Product terminology`}),`
`,(0,c.jsxs)(n.p,{children:[`These guidelines are product-agnostic. Each product should keep its own list of preferred, avoided, and internal-only
terms (product names, feature names, role names, status names) and check new copy against it. The
`,(0,c.jsx)(n.a,{href:`/?path=/docs/documentation-content-guidelines-2-voice-and-grammar--summary-docs#terminology`,children:`terminology`}),` section shows the
shape such a list takes, and lists the terms that apply across products.`]}),`
`,(0,c.jsx)(n.h2,{id:`when-nothing-here-fits`,children:`When nothing here fits`}),`
`,(0,c.jsx)(n.p,{children:`For a string that doesn't match any pattern, don't guess wildly and don't skip it. Hold it to these four standards,
on top of the voice and grammar rules:`}),`
`,(0,c.jsxs)(n.ul,{children:[`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Purposeful.`}),` It says what the person needs to know or do right now. No hedging, and no filler sentence added to
make the copy feel complete.`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Clear.`}),` Plain language that follows the grammar and punctuation rules. No jargon unless the audience is
developers and the term is the precise one.`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`On voice.`}),` It sounds like a helpful expert with calm authority, even without a specific pattern to follow.`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Right-sized.`}),` As short as the content allows. If a similar pattern exists (the new string is close to a toast,
say), use that pattern's length ceiling as a reference.`]}),`
`]}),`
`,(0,c.jsx)(n.p,{children:`If a content type keeps coming up without a pattern, propose one by opening an issue or pull request on this
repository.`}),`
`,(0,c.jsx)(n.h2,{id:`not-yet-covered`,children:`Not yet covered`}),`
`,(0,c.jsxs)(n.ul,{children:[`
`,(0,c.jsxs)(n.li,{children:[`Consent and permission copy beyond a consent checkbox label (see
`,(0,c.jsx)(n.a,{href:`/?path=/docs/components-checkbox--summary-docs`,children:`Checkbox`}),`), such as data-sharing summaries. The
`,(0,c.jsx)(n.a,{href:`/?path=/docs/documentation-content-guidelines-5-accessibility-and-ethics--summary-docs#dark-patterns`,children:`dark pattern rules`}),`
apply, but there's no guidance yet on the phrasing itself. Use the four standards above and treat the result as
provisional.`]}),`
`,(0,c.jsx)(n.li,{children:`Localization. These guidelines assume English-only copy for now.`}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?(0,c.jsx)(n,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=n(),r(),a()})))()}l();export{s as default};