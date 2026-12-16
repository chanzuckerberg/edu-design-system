import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{G as t,nt as n}from"./iframe-DxT2znWy.js";import{n as r,t as i}from"./clsx-IgXmugU6.js";var a;function o(){return(o=e((()=>{a={"button-group":`_button-group_20rcy_8`,"button-group--horizontal":`_button-group--horizontal_20rcy_16`,"button-group--vertical":`_button-group--vertical_20rcy_20`,"button-group--horizontal-progressive":`_button-group--horizontal-progressive_20rcy_25`,"button-group--horizontal-align-left":`_button-group--horizontal-align-left_20rcy_30`}})))()}function s({children:e,className:t,buttonLayout:n=`horizontal`}){let r=i(a[`button-group`],n&&a[`button-group--${n}`],t);return(0,c.jsx)(`div`,{className:r,children:e})}var c;function l(){return(l=e((()=>{r(),n(),o(),c=t(),s.displayName=`ButtonGroup`;try{s.displayName=`ButtonGroup`,s.__docgenInfo={description:`A container for buttons grouped together horizontally or vertically.

## Content & Accessibility

### Do's

* Write each button label so it makes sense on its own, without reading the others ("Save draft" / "Publish", not "Save" / "Save").
* Name the alternative in the secondary button, not a generic dismissal ("Save changes" / "Discard changes", not "Save changes" / "Cancel").
* Use parallel labels across the group: same pattern, similar length ("Approve" / "Deny" / "Clarify").
* Follow the \`Button\` content guidelines for each label ("Create API key", not "Create Key.").

### Don'ts

* Don't pair "Yes" / "No" or "OK" / "Cancel" unless the choice is trivial and the question is short ("Leave page?" with "Leave" / "Stay" is clearer than "OK" / "Cancel").
* Don't put two buttons with the same label in one group ("Save" twice in one footer).
* Don't group more than 3 buttons; put the rest in a \`Menu\` ("Edit", "Share", and a "More actions" menu).`,displayName:`ButtonGroup`,filePath:`/home/runner/work/edu-design-system/edu-design-system/src/components/ButtonGroup/ButtonGroup.tsx`,methods:[],props:{children:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/ButtonGroup/ButtonGroup.tsx`,name:`TypeLiteral`}],description:`The buttons. Should not be wrapped in another element – we just want the buttons.`,name:`children`,required:!0,tags:{},type:{name:`ReactNode`}},className:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/ButtonGroup/ButtonGroup.tsx`,name:`TypeLiteral`}],description:`Additional classnames passed in for styling.

This will be applied to the container we're placing around the buttons.`,name:`className`,required:!1,tags:{},type:{name:`string`}},buttonLayout:{defaultValue:{value:`horizontal`},declarations:[{fileName:`edu-design-system/src/components/ButtonGroup/ButtonGroup.tsx`,name:`TypeLiteral`}],description:"Whether the buttons should be laid out horizontally or stacked vertically (along with relative button position).\n\n(**Note**: `horizontal-align-left` should ONLY be used in combination with `AppNotification`)",name:`buttonLayout`,required:!1,tags:{},type:{name:`enum`,raw:`"horizontal" | "vertical" | "horizontal-progressive" | "horizontal-align-left"`,value:[{value:`"horizontal"`},{value:`"vertical"`},{value:`"horizontal-progressive"`},{value:`"horizontal-align-left"`}]}}},tags:{}}}catch{}})))()}export{l as n,s as t};