import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{G as t,nt as n}from"./iframe-DxT2znWy.js";import{n as r,t as i}from"./clsx-IgXmugU6.js";import{n as a,r as o}from"./Text-BCt9D9vA.js";var s;function c(){return(c=e((()=>{s={"number-icon":`_number-icon_ccpso_11`,"number-icon--is-interactive":`_number-icon--is-interactive_ccpso_26`,"number-icon--size-md":`_number-icon--size-md_ccpso_38`,"number-icon--size-lg":`_number-icon--size-lg_ccpso_44`,"number-icon--status-default":`_number-icon--status-default_ccpso_55`,"number-icon--status-completed":`_number-icon--status-completed_ccpso_73`,"number-icon--status-incomplete":`_number-icon--status-incomplete_ccpso_91`}})))()}var l,u;function d(){return(d=e((()=>{r(),n(),o(),c(),l=t(),u=({className:e,isInteractive:t=!1,number:n,status:r=`default`,size:o=`lg`,...c})=>{let u=i(e,s[`number-icon`],t&&s[`number-icon--is-interactive`],o&&s[`number-icon--size-${o}`],r&&s[`number-icon--status-${r}`]);return(0,l.jsx)(a,{as:`span`,className:u,preset:o===`md`?`label-md`:`label-lg`,role:`img`,tabIndex:t?0:-1,...c,children:n})},u.displayName=`NumberIcon`;try{u.displayName=`NumberIcon`,u.__docgenInfo={description:`## Usage

| Type/Use | Description | Example |
|----------|-------------|---------|
| Progress indicator | Shows where you are in a process that contains multiple distinct steps. | Filter selectors; user profile actions; navigation inside buttons. |
| Steps | Emphasizes steps in a procedure that is outlined on screen. | Process steps. |

### Best Practices

* Be sure the number icon size is consistent throughout your application.
* When used next to text, the number icon should be center-aligned.
* Adding adequate space around the icon allows for legibility and touch. A minimum touch target area of 48px is recommended.

## Content & Accessibility

### Do's

* Pair every \`NumberIcon\` with visible text that says what the step is ("2" next to "Add collaborators").
* Give it an accessible name that includes the total when it shows progress ("Step 2 of 5").
* Number steps in the order people need to do them (1 "Create organization", 2 "Verify domain").

### Don'ts

* Don't use \`NumberIcon\` on its own to carry meaning; the number alone doesn't tell people what the step is (a "3" with no label).
* Don't use it to show a count of items, like unread messages; that's a badge, not a step ("3" unread on an inbox icon).`,displayName:`NumberIcon`,filePath:`/home/runner/work/edu-design-system/edu-design-system/src/components/NumberIcon/NumberIcon.tsx`,methods:[],props:{"aria-label":{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/NumberIcon/NumberIcon.tsx`,name:`TypeLiteral`}],description:`(Required) Screen-reader text for the number icon.`,name:`aria-label`,required:!0,tags:{},type:{name:`string`}},className:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/NumberIcon/NumberIcon.tsx`,name:`TypeLiteral`}],description:`CSS class names that can be appended to the component.`,name:`className`,required:!1,tags:{},type:{name:`string`}},style:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/NumberIcon/NumberIcon.tsx`,name:`TypeLiteral`}],description:"CSS properties defined for the HTML element. Includes the component's CSS Custom Properties:\n\n- `--number-icon__bg`\n- `--number-icon__border`\n- `--number-icon__fg`",name:`style`,required:!1,tags:{},type:{name:`NumberIconCSSProperties`}},isInteractive:{defaultValue:{value:`false`},declarations:[{fileName:`edu-design-system/src/components/NumberIcon/NumberIcon.tsx`,name:`TypeLiteral`}],description:"Whether `NumberIcon` can be focused on, clicked, etc.",name:`isInteractive`,required:!1,tags:{},type:{name:`boolean`}},number:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/NumberIcon/NumberIcon.tsx`,name:`TypeLiteral`}],description:`Number to be shown as the icon. Maximum of two digits.`,name:`number`,required:!1,tags:{},type:{name:`number`}},size:{defaultValue:{value:`lg`},declarations:[{fileName:`edu-design-system/src/components/NumberIcon/NumberIcon.tsx`,name:`TypeLiteral`}],description:`The size of the icon.

**Default is \`"lg"\`**.`,name:`size`,required:!1,tags:{},type:{name:`enum`,raw:`"md" | "lg"`,value:[{value:`"md"`},{value:`"lg"`}]}},status:{defaultValue:{value:`default`},declarations:[{fileName:`edu-design-system/src/components/NumberIcon/NumberIcon.tsx`,name:`TypeLiteral`}],description:`Indication of the status of the referenced item`,name:`status`,required:!1,tags:{},type:{name:`enum`,raw:`"default" | "completed" | "incomplete"`,value:[{value:`"default"`},{value:`"completed"`},{value:`"incomplete"`}]}}},tags:{}}}catch{}})))()}export{d as n,u as t};