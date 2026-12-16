import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{G as n,nt as r}from"./iframe-DxT2znWy.js";import{n as i,t as a}from"./clsx-IgXmugU6.js";import{n as o,r as s}from"./Text-BCt9D9vA.js";import{n as c,r as l}from"./modes-Df1zTR4R.js";import{n as u,t as d}from"./FieldLabel-CSuv891c.js";import{n as f,t as p}from"./FieldNote-DJwtyyIV.js";import{n as m,t as h}from"./Counter-CaqdIaLn.js";import{t as g}from"./getMinValue-DgOesgsU.js";var _,v,y,b;function x(){return(x=t((()=>{_=`_textarea_exmlq_10`,v=`_error_exmlq_66`,y=`_warning_exmlq_66`,b={textarea:_,error:v,warning:y,"textarea-field__overline":`_textarea-field__overline_exmlq_22`,"textarea-field__overline--no-label":`_textarea-field__overline--no-label_exmlq_30`,"textarea-field__hint":`_textarea-field__hint_exmlq_34`,"textarea-field__hint--disabled":`_textarea-field__hint--disabled_exmlq_38`,"textarea-field__footer":`_textarea-field__footer_exmlq_42`,"textarea-field__field-note":`_textarea-field__field-note_exmlq_47`,"textarea-field__character-counter":`_textarea-field__character-counter_exmlq_54`,"textarea-field__subLabel":`_textarea-field__subLabel_exmlq_59`,"textarea-field__label--disabled":`_textarea-field__label--disabled_exmlq_64`}})))()}var S,C,w,T;function E(){return(E=t((()=>{i(),S=e(r()),m(),u(),f(),s(),x(),C=n(),w=(0,S.forwardRef)(({className:e,disabled:t,status:n=`default`,...r},i)=>{let o=a(b.textarea,n===`critical`&&b.error,n===`warning`&&b.warning,e);return(0,C.jsx)(`textarea`,{className:o,disabled:t,ref:i,...r})}),T=(0,S.forwardRef)(({"aria-describedby":e,children:t,className:n,defaultValue:r,disabled:i,fieldNote:s,id:c,label:l,maxLength:u,onChange:f,readOnly:m,recommendedMaxLength:_,required:v,showHint:y,status:x=`default`,subLabel:T,value:E,...D},O)=>{let[k,A]=(0,S.useState)(r),j=!!(l||v),M=k?.toString().length??0,N=x===`critical`||u!==void 0&&M>u||_!==void 0&&M>_,P=a(b[`textarea-field__overline`],!l&&b[`textarea-field__overline--no-label`]),F=a(i&&b[`textarea-field__label--disabled`]),I=a(b[`textarea-field__subLabel`],i&&b[`textarea-field__label--disabled`]),L=a(b[`textarea-field__hint`],i&&b[`textarea-field__hint--disabled`]),R=S.useId(),z=c||R,B=S.useId(),V=S.useId(),H=e||`${T?V:``}${s?` `+B:``}`,U=g(u,_);return(0,C.jsxs)(`div`,{className:n,children:[j&&(0,C.jsxs)(`div`,{className:P,children:[l&&(0,C.jsx)(d,{className:F,htmlFor:z,size:`md`,children:l}),v&&y&&(0,C.jsx)(o,{as:`span`,className:L,preset:`body-sm`,children:`(Required)`}),!v&&y&&(0,C.jsx)(o,{as:`span`,className:L,preset:`body-sm`,children:`(Optional)`}),U&&(0,C.jsx)(h,{className:b[`textarea-field__character-counter`],count:M,total:U}),l&&T&&(0,C.jsx)(`div`,{className:I,children:(0,C.jsx)(o,{as:`span`,id:V,preset:`body-sm`,children:T})})]}),(0,C.jsx)(w,{"aria-describedby":H??void 0,"aria-disabled":i,defaultValue:r,disabled:i,id:z,maxLength:u,onChange:e=>{A(e.target.value),f&&f(e)},readOnly:m,ref:O,required:v,status:N?`critical`:x,value:E,...D,children:t}),(s||U)&&(0,C.jsx)(`div`,{className:b[`textarea-field__footer`],children:s&&(0,C.jsx)(p,{className:b[`textarea-field__field-note`],disabled:i,id:B,status:N?`critical`:x,children:s})})]})}),T.displayName=`TextareaField`,w.displayName=`TextareaField.TextArea`,T.TextArea=w,T.Label=d;try{T.displayName=`TextareaField`,T.__docgenInfo={description:`## Usage

| Type/Use | Description | Example |
|----------|-------------|---------|
| Standard | Multi-line input field for entering extended text. | Comments, descriptions, notes fields. |
| Auto-resizing | Expands vertically as the user types. | Messaging apps, forms with flexible input length. |
| Fixed-size | Has a set number of rows and does not resize. | Forms with a consistent layout, limited-screen environments. |
| Read-only | Displays pre-filled content that cannot be edited. | Code blocks, audit logs, view-only mode. |
| Disabled | Grayed out and non-editable; indicates inaccessibility. | Conditional logic states, feature restrictions. |
| Monospaced | Uses a monospaced font, often for structured text or code. | Code snippets, JSON input, command editors. |

**NOTE**: This component requires a \`label\` or \`aria-label\` prop to support accessibility.

## Interaction

When the amount of text exceeds the available space, the text scrolls to show the end of the string.

## Content & Accessibility

### Do's

* Always have a visible label when adding a hint ("Description" above a field note "Shown on your public profile.").
* Use short, instructional labels when necessary, 3 words or fewer, and use sentence case ("Project description", not "Describe Your Project Here").
* Use \`fieldNote\` helper text when necessary, and use examples rather than instructions whenever possible ("e.g., Grade 3 fractions unit", not "Write a good description").
* For errors, provide instructions for fixing the issue and explain what is happening ("Description must be 500 characters or fewer.", not "Too long").
* Set \`maxLength\` on every textarea so there's a hard cap on what can be entered. Use \`recommendedMaxLength\` alongside it to show a lower, soft limit. Enforce the same limit on the server, since \`maxLength\` only constrains the browser (\`maxLength={2000} recommendedMaxLength={500}\`).

### Don'ts

* Don't use colons or periods at the end of labels, and don't omit labels ("Notes", not "Notes:").
* Don't have a hint without a visible label (a field note with no label above it).
* Don't force the use of helper text; there is frequently no need for it ("Notes" needs no note).
* Don't place placeholder text within the field, as it can cause accessibility issues ("e.g., Grade 3 fractions unit" goes in the field note, not the field).`,displayName:`TextareaField`,filePath:`/home/runner/work/edu-design-system/edu-design-system/src/components/TextareaField/TextareaField.tsx`,methods:[],props:{fieldNote:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/TextareaField/TextareaField.tsx`,name:`TypeLiteral`}],description:`Text under the textarea used to provide validation hints or error message to describe the input error.`,name:`fieldNote`,required:!1,tags:{},type:{name:`ReactNode`}},recommendedMaxLength:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/TextareaField/TextareaField.tsx`,name:`TypeLiteral`}],description:"Behaves similar to `maxLength` but allows the user to continue typing more text.\nShould not be larger than `maxLength`, if present.",name:`recommendedMaxLength`,required:!1,tags:{},type:{name:`number`}},showHint:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/TextareaField/TextareaField.tsx`,name:`TypeLiteral`}],description:`Whether it should show the field hint or not

**Default is \`"false"\`**.`,name:`showHint`,required:!1,tags:{},type:{name:`boolean`}},status:{defaultValue:{value:`default`},declarations:[{fileName:`edu-design-system/src/components/TextareaField/TextareaField.tsx`,name:`TypeLiteral`}],description:`Status for the field state

**Default is \`"default"\`**.`,name:`status`,required:!1,tags:{},type:{name:`enum`,raw:`"default" | "critical" | "warning"`,value:[{value:`"default"`},{value:`"critical"`},{value:`"warning"`}]}},subLabel:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/TextareaField/TextareaField.tsx`,name:`TypeLiteral`}],description:`Add additional descriptive text for the field name.`,name:`subLabel`,required:!1,tags:{},type:{name:`ReactNode`}},label:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/TextareaField/TextareaField.tsx`,name:`TypeLiteral`},{fileName:`edu-design-system/src/components/TextareaField/TextareaField.tsx`,name:`TypeLiteral`},{fileName:`edu-design-system/src/components/TextareaField/TextareaField.tsx`,name:`TypeLiteral`}],description:`Visible text label for the component.`,name:`label`,required:!1,tags:{},type:{name:`string`}}},tags:{}}}catch{}})))()}var D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U;function W(){return(W=t((()=>{r(),E(),c(),D=n(),O={title:`Components/TextareaField`,component:T,args:{className:`w-[384px]`,placeholder:`Enter long-form text here`,defaultValue:`Lorem ipsum, dolor sit amet consectetur adipisicing elit. Id neque nemo
dicta rerum commodi et fugiat quo optio veniam! Ea odio corporis nemo
praesentium, commodi eligendi asperiores quis dolorum porro.`,label:`Textarea Field`,subLabel:`Additional descriptive text for the field.`,rows:5,fieldNote:`Validation information or error details about the input.`,spellCheck:!1},parameters:{docs:{subtitle:`A text area lets a user input more text than a standard text field.`},layout:`centered`},decorators:[e=>(0,D.jsx)(`div`,{className:`p-spacing-size-4`,children:e()})],tags:[`autodocs`,`version:2.1.4`]},k={parameters:{chromatic:{modes:l}},args:{subLabel:``,fieldNote:``}},A={args:{defaultValue:void 0,fieldNote:void 0}},j={args:{defaultValue:void 0,value:`Lorem ipsum, dolor sit amet consectetur adipisicing elit. Id neque nemo
dicta rerum commodi et fugiat quo optio veniam! Ea odio corporis nemo
praesentium, commodi eligendi asperiores quis dolorum porro.`,fieldNote:void 0}},M={args:{disabled:!0,showHint:!0,rows:2},parameters:{a11y:{config:{rules:[{id:`color-contrast`,enabled:!1}]}}}},N={args:{readOnly:!0,rows:2},parameters:{a11y:{config:{rules:[{id:`color-contrast`,enabled:!1}]}}}},P={args:{status:`default`,fieldNote:`Text should be at least 100 characters`}},F={args:{status:`critical`,fieldNote:`Text should be at least 100 characters`}},I={args:{status:`warning`,fieldNote:`Text should be at least 100 characters`}},L={args:{required:!0,showHint:!0}},R={args:{required:!1,showHint:!0}},z={args:{rows:10}},B={args:{rows:10,maxLength:144,required:!0},render:e=>(0,D.jsx)(T,{...e})},V={args:{rows:10,recommendedMaxLength:144,required:!0},render:e=>(0,D.jsx)(T,{...e})},H={args:{rows:10,maxLength:256,recommendedMaxLength:144,required:!0},render:e=>(0,D.jsx)(T,{...e})},U=[`Default`,`WhenNoDefaultValue`,`WhenUsingValue`,`WhenDisabled`,`WhenReadOnly`,`WhenDefaultStatus`,`WhenError`,`WhenWarning`,`WhenRequired`,`WhenOptional`,`WithADifferentSize`,`WithAMaxLength`,`WithARecommendedLength`,`WithBothRecommendedAndMaxLengths`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  parameters: {
    chromatic: {
      modes: themeModes
    }
  },
  args: {
    subLabel: '',
    fieldNote: ''
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    defaultValue: undefined,
    fieldNote: undefined
  }
}`,...A.parameters?.docs?.source},description:{story:"`TextareaField` does not require any initial content. It will display the placeholder text if specified via `placeholder`.",...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    defaultValue: undefined,
    value: \`Lorem ipsum, dolor sit amet consectetur adipisicing elit. Id neque nemo
dicta rerum commodi et fugiat quo optio veniam! Ea odio corporis nemo
praesentium, commodi eligendi asperiores quis dolorum porro.\`,
    fieldNote: undefined
  }
}`,...j.parameters?.docs?.source},description:{story:"`TextareaField` can use `defaultValue` or `value` for the field contents.\n\nSee https://react.dev/reference/react-dom/components/textarea#providing-an-initial-value-for-a-text-area for more information.",...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true,
    showHint: true,
    rows: 2
  },
  parameters: {
    a11y: {
      config: {
        rules: [
        // Disabled input does not need to meet color contrast
        {
          id: 'color-contrast',
          enabled: false
        }]
      }
    }
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    readOnly: true,
    rows: 2
  },
  parameters: {
    a11y: {
      config: {
        rules: [
        // Disabled input does not need to meet color contrast
        {
          id: 'color-contrast',
          enabled: false
        }]
      }
    }
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    status: 'default',
    fieldNote: 'Text should be at least 100 characters'
  }
}`,...P.parameters?.docs?.source},description:{story:`The default status isn't really anything, but exists to allow a value to be set if needed. This applies
the neutral styles.`,...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: {
    status: 'critical',
    fieldNote: 'Text should be at least 100 characters'
  }
}`,...F.parameters?.docs?.source},description:{story:`When in an error state, this is the status to use. It matches other components which have a critical status.`,...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    status: 'warning',
    fieldNote: 'Text should be at least 100 characters'
  }
}`,...I.parameters?.docs?.source},description:{story:`You can also apply a warning status.`,...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    required: true,
    showHint: true
  }
}`,...L.parameters?.docs?.source},description:{story:`Textarea components can be set as required.`,...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    required: false,
    showHint: true
  }
}`,...R.parameters?.docs?.source},description:{story:`... or optional.`,...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: {
    rows: 10
  }
}`,...z.parameters?.docs?.source},description:{story:"You can size `TextareaField` by specifying `row` attribute, inherited from\n[textarea](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/textarea).",...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: {
    rows: 10,
    maxLength: 144,
    required: true
  },
  render: args => <TextareaField {...args} />
}`,...B.parameters?.docs?.source},description:{story:"You can lock the maximum length of the text content of `TextareaField`. When setting `maxLength`,\nthe field will reuse the browser's [textarea](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/textarea)\nbehavior (e.g., prevent further text from being typed, prevent keydown events, etc.).",...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: {
    rows: 10,
    recommendedMaxLength: 144,
    required: true
  },
  render: args => <TextareaField {...args} />
}`,...V.parameters?.docs?.source},description:{story:"If you want to signal that a field has reached a maximum length but want to allow more text to be typed, you can use\n`recommendedMaxLength`. This will show a similar UI to using `maxLength` but will allow more text to be typed, and\nemit any appropriate events.",...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  args: {
    rows: 10,
    maxLength: 256,
    recommendedMaxLength: 144,
    required: true
  },
  render: args => <TextareaField {...args} />
}`,...H.parameters?.docs?.source},description:{story:"Both `maxLength` and `recommendedMaxLength` can be specified at the same time. Text length between `recommendedMaxLength`\nand `maxLength` will show the treatment warning the user about the text length being violated.",...H.parameters?.docs?.description}}}})))()}W();export{k as Default,P as WhenDefaultStatus,M as WhenDisabled,F as WhenError,A as WhenNoDefaultValue,R as WhenOptional,N as WhenReadOnly,L as WhenRequired,j as WhenUsingValue,I as WhenWarning,z as WithADifferentSize,B as WithAMaxLength,V as WithARecommendedLength,H as WithBothRecommendedAndMaxLengths,U as __namedExportsOrder,O as default};