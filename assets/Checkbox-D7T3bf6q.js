import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{G as n,nt as r}from"./iframe-DxT2znWy.js";import{n as i,t as a}from"./clsx-IgXmugU6.js";import{n as o,r as s}from"./Text-BCt9D9vA.js";import{n as c,t as l}from"./Label-BNZVrLea.js";var u,d,f,p,m;function h(){return(h=t((()=>{u=`_checkbox_1y022_3`,d=`_checkbox__input_1y022_8`,f=`_checkbox__labels_1y022_69`,p=`_checkbox__label_1y022_69`,m={checkbox:u,checkbox__input:d,checkbox__labels:f,checkbox__label:p,"checkbox__sub-label":`_checkbox__sub-label_1y022_78`,"checkbox--is-disabled":`_checkbox--is-disabled_1y022_86`,"checkbox--error":`_checkbox--error_1y022_108`}})))()}function g(e){let t=(0,_.useRef)(null);return(0,_.useEffect)(()=>{if(e)typeof e==`function`?e(t.current):e.current=t.current;else return},[e]),t}var _,v,y,b;function x(){return(x=t((()=>{i(),_=e(r()),c(),s(),h(),v=n(),y=_.forwardRef(({checked:e,className:t,disabled:n,indeterminate:r,...i},o)=>{let s=g(o);return(0,_.useEffect)(()=>{s.current&&(s.current.indeterminate=!!r)},[s,r]),(0,v.jsx)(`input`,{checked:e,className:a(t,m.checkbox__input),disabled:n,ref:s,type:`checkbox`,...i})}),b=Object.assign((0,_.forwardRef)((e,t)=>{let{className:n,id:r,isError:i,label:s,disabled:c,subLabel:u,...d}=e,f=_.useId(),p=r||f;return(0,v.jsxs)(`div`,{className:a(n,m.checkbox,i&&m[`checkbox--error`]),children:[(0,v.jsx)(y,{disabled:c,id:p,ref:t,...d}),(s||u)&&(0,v.jsxs)(`div`,{className:m.checkbox__labels,children:[s&&(0,v.jsx)(l,{className:m.checkbox__label,disabled:c,htmlFor:p,text:s}),u&&(0,v.jsx)(o,{as:`span`,className:a(m[`checkbox__sub-label`],c&&m[`checkbox--is-disabled`]),preset:`body-sm`,children:u})]})]})}),{Input:y,Label:l}),b.displayName=`Checkbox`,y.displayName=`Checkbox.Input`;try{b.displayName=`Checkbox`,b.__docgenInfo={description:`## Usage

| Type/Use | Description | Example |
|----------|-------------|---------|
| Standard | Basic binary control (checked/unchecked). | Accept terms and conditions. Enable/disable a setting. |
| Multi-select | Used in a group to select multiple items independently. | Filter lists. Select options in forms. |
| Tri-state | Supports three states: checked, unchecked, and indeterminate. | Parent checkbox for nested options. |
| Nested | A parent checkbox controls its children; the parent reflects checked, unchecked, or indeterminate. | Selections within categories. |
| Inline | Placed within text or small UI elements. | Inline acknowledgement text. Compact forms. |
| Disabled | Non-interactive checkbox indicating a fixed or unavailable state. | Unavailable options. Permissions indicator. |
| Table | Selects lines or entries in a table. | Rows to perform an action on. |

### Best Practices

* By default, checkboxes should have labels.
* Checkboxes may have no visible label if they are part of another component, such as a table row.
* Checkbox group labels can include an "optional" or "required" hint.

## Interaction

Both the checkbox and its label(s) can trigger the interaction; do not limit the touch target to
the checkbox alone. Checks work independently of one another—selecting one does not deselect the
others unless they have a parent-child relationship. Consider using a radio button if checking one
option should deselect all others.

## Content & Accessibility

### Do's

* Use group labels to describe the action taken within a group of checkboxes ("Choose the grades this covers").
* Keep labels to 5 words or fewer and use sentence case ("Email me when exports finish", not "Email Notifications When Exports Finish Processing").
* Write labels so checking the box makes the statement true ("Include archived projects").
* Use the first person when a checkbox indicates the user accepting something ("I agree to the terms of use"). Consent labels can run past 5 words.
* Only use helper text when necessary to explain the action or its results ("You can change this later in Settings.").
* In error messages, describe the issue and what to do about it ("Accept the terms of use to continue.", not "Required").

### Don'ts

* Don't use helper text by default; consider better group labels first ("Notify me about" as the group label instead of a note under each box).
* Don't use end punctuation on group labels or option labels ("Grades", not "Grades:").
* Don't truncate labels; rewrite them shorter ("Email me weekly", not "Email me a weekly summary of…").
* Don't write labels in the negative ("Email me updates", not "Don't email me updates").
* Don't use a single checkbox for a setting that takes effect right away; use \`Toggle\` ("Dark mode" is a toggle).`,displayName:`Checkbox`,filePath:`/home/runner/work/edu-design-system/edu-design-system/src/components/Checkbox/Checkbox.tsx`,methods:[],props:{checked:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/Checkbox/Checkbox.tsx`,name:`TypeLiteral`}],description:`Whether checkbox is checked.`,name:`checked`,required:!1,tags:{},type:{name:`boolean`}},isError:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/Checkbox/Checkbox.tsx`,name:`TypeLiteral`}],description:`Whether the radio button is in an error state`,name:`isError`,required:!1,tags:{},type:{name:`boolean`}},subLabel:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/Checkbox/Checkbox.tsx`,name:`TypeLiteral`}],description:`Additional descriptive text below the primary label, adding additional detail`,name:`subLabel`,required:!1,tags:{},type:{name:`ReactNode`}},indeterminate:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/Checkbox/Checkbox.tsx`,name:`TypeLiteral`}],description:`Whether the checkbox is "indeterminate". Neither checked nor unchecked. The most common use
case for this is when a checkbox has sub-checkboxes, to represent a "partially checked" state.`,name:`indeterminate`,required:!1,tags:{},type:{name:`boolean`}},id:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/Checkbox/Checkbox.tsx`,name:`TypeLiteral`}],description:`HTML id attribute. If not passed, this component
will generate an id to use for accessibility.`,name:`id`,required:!1,tags:{},type:{name:`string`}},label:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/Checkbox/Checkbox.tsx`,name:`TypeLiteral`},{fileName:`edu-design-system/src/components/Checkbox/Checkbox.tsx`,name:`TypeLiteral`},{fileName:`edu-design-system/src/components/Checkbox/Checkbox.tsx`,name:`TypeLiteral`}],description:`Visible text label for the component.`,name:`label`,required:!1,tags:{},type:{name:`ReactNode`}}},tags:{}}}catch{}})))()}export{x as n,b as t};