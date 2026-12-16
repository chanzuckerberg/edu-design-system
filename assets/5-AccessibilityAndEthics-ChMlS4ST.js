import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{C as t,G as n,S as r,h as i,y as a}from"./iframe-DxT2znWy.js";function o(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(i,{title:`Documentation/Content Guidelines/(5) Accessibility and Ethics`}),`
`,(0,c.jsx)(n.h1,{id:`accessibility-and-ethics`,children:`Accessibility and Ethics`}),`
`,(0,c.jsx)(n.p,{children:`These rules apply to every string, whatever component it sits in.`}),`
`,(0,c.jsxs)(n.ul,{children:[`
`,(0,c.jsx)(n.li,{children:(0,c.jsx)(n.a,{href:`#link-and-button-text`,children:`Link and button text`})}),`
`,(0,c.jsx)(n.li,{children:(0,c.jsx)(n.a,{href:`#alt-text`,children:`Alt text`})}),`
`,(0,c.jsx)(n.li,{children:(0,c.jsx)(n.a,{href:`#color-only-status`,children:`Color-only status`})}),`
`,(0,c.jsx)(n.li,{children:(0,c.jsx)(n.a,{href:`#naming`,children:`Naming`})}),`
`,(0,c.jsx)(n.li,{children:(0,c.jsx)(n.a,{href:`#dark-patterns`,children:`Dark patterns`})}),`
`]}),`
`,(0,c.jsx)(n.h2,{id:`link-and-button-text`,children:`Link and button text`}),`
`,(0,c.jsxs)(n.p,{children:[`Components: `,(0,c.jsx)(n.a,{href:`/?path=/docs/components-link--summary-docs`,children:`Link`}),`, `,(0,c.jsx)(n.a,{href:`/?path=/docs/components-button--summary-docs`,children:`Button`})]}),`
`,(0,c.jsx)(n.p,{children:`Link and button text describes its destination or action on its own. Screen reader users often move through a page by
its list of links, and a list of "Click here" and "Learn more" means nothing out of context. A list of "Update billing
info" and "View project settings" works on its own.`}),`
`,(0,c.jsx)(n.p,{children:`A shorter link is acceptable only when the surrounding text makes the destination unmistakable and the stakes are low.
When in doubt, make the link text descriptive.`}),`
`,(0,c.jsxs)(n.table,{children:[(0,c.jsx)(n.thead,{children:(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.th,{children:`Situation`}),(0,c.jsx)(n.th,{children:`Copy`})]})}),(0,c.jsxs)(n.tbody,{children:[(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:`Link to billing settings`}),(0,c.jsx)(n.td,{children:`"Update billing info" (not "Click here")`})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:`Link to docs from an error message`}),(0,c.jsx)(n.td,{children:`"See our upload guidelines" (not "Learn more")`})]})]})]}),`
`,(0,c.jsx)(n.h2,{id:`alt-text`,children:`Alt text`}),`
`,(0,c.jsxs)(n.p,{children:[`Components: `,(0,c.jsx)(n.a,{href:`/?path=/docs/components-icon--summary-docs`,children:`Icon`})]}),`
`,(0,c.jsx)(n.p,{children:`When an icon or image carries meaning, write its alt text as part of the copy. Don't leave it for whoever builds the
screen to fill in.`}),`
`,(0,c.jsxs)(n.ul,{children:[`
`,(0,c.jsxs)(n.li,{children:[`Describe the image's function or meaning in context, not what it looks like. For a linked icon, say what the link
does. In EDS, an informative `,(0,c.jsx)(n.code,{children:`Icon`}),` takes `,(0,c.jsx)(n.code,{children:`purpose="informative"`}),` and the alt text goes in its `,(0,c.jsx)(n.code,{children:`title`}),`.`]}),`
`,(0,c.jsxs)(n.li,{children:[`Mark decorative images and icons, the ones that add nothing beyond the visible text, as decorative, so they're
hidden from screen readers. In EDS, that's `,(0,c.jsx)(n.code,{children:`purpose="decorative"`}),` on `,(0,c.jsx)(n.code,{children:`Icon`}),`.`]}),`
`,(0,c.jsxs)(n.li,{children:[`For form fields with a visible label, don't add an `,(0,c.jsx)(n.code,{children:`aria-label`}),`. It overrides the visible label for screen reader
users, and the two drift apart silently (see
`,(0,c.jsx)(n.a,{href:`/?path=/docs/documentation-content-guidelines-3-component-patterns--summary-docs#form-fields-and-placeholders`,children:`Form fields and placeholders`}),`).`]}),`
`]}),`
`,(0,c.jsx)(n.h2,{id:`color-only-status`,children:`Color-only status`}),`
`,(0,c.jsx)(n.p,{children:`Pair color with text or an icon whenever the status matters to the task. A red border on a form field comes with error
text, not on its own. Purely decorative or low-stakes color doesn't need this, but default toward pairing.`}),`
`,(0,c.jsx)(n.h2,{id:`naming`,children:`Naming`}),`
`,(0,c.jsx)(n.p,{children:`For features and in-product things people create or return to (saved views, workspaces, custom fields), and anything
else with a name that appears repeatedly in the UI:`}),`
`,(0,c.jsxs)(n.ol,{children:[`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Write the name the same way everywhere:`}),` in navigation, body copy, empty states, and errors. A name that's
capitalized in one place and lowercase in another reads as two different things. When a product name is followed
by a generic word in a page title, such as "Acme Reports dashboard," the generic word stays lowercase (see
`,(0,c.jsx)(n.a,{href:`/?path=/docs/documentation-content-guidelines-4-page-structure--summary-docs#page-titles`,children:`Page titles`}),`).`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Check a new name against the product's terminology first.`}),` Don't introduce "Views" as a feature name if "view"
already means something else in the product.`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Flag likely collisions,`}),` including near-misses, and suggest a more distinct name. The content strategist makes
the final call, but shouldn't find out about the collision after the copy ships.`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Don't use one word for two things on the same screen,`}),` including generic action words. If a dialog's body says
"This will cancel your pending request," its dismiss button can't be "Cancel." Use "Keep request."`]}),`
`]}),`
`,(0,c.jsx)(n.h2,{id:`dark-patterns`,children:`Dark patterns`}),`
`,(0,c.jsx)(n.p,{children:`Never write copy that pushes someone toward a choice through guilt, confusion, or lopsided framing, even when asked
to. Dark patterns often show up only in how one screen relates to the next, so check whole flows, not just single
strings.`}),`
`,(0,c.jsxs)(n.ul,{children:[`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Confirmshaming:`}),` a decline option worded to guilt people ("No thanks, I don't want to save money"). Write the
neutral version: "No thanks."`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Default-framed consent:`}),` copy that implies opting in is already the default, or frames declining as the unusual
choice. Present both choices with equal neutrality.`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Weighted opt-out:`}),` a clear accept action paired with a vague or minimized decline ("Upgrade now" next to a faint,
unlabeled "later"). Both options say clearly what they do.`]}),`
`]}),`
`,(0,c.jsx)(n.p,{children:`When a request asks for one of these, write the neutral, honest version instead and say why.`})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?(0,c.jsx)(n,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=n(),r(),a()})))()}l();export{s as default};