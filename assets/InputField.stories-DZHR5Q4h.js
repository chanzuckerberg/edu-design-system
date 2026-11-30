import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{r as t}from"./react-DYrPrLM4.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{n as r,t as i}from"./FpoBlock-Dkmup5h-.js";import{n as a,r as o}from"./modes-Ct0L9w7r.js";import{n as s,t as c}from"./Button-Cm_Ctvog.js";import{n as l,t as u}from"./InputField-CCSAyehS.js";var d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V;function H(){return(H=e((()=>{t(),l(),r(),a(),s(),d=n(),{userEvent:f,within:p}=__STORYBOOK_MODULE_TEST__,m={title:`Components/InputField`,component:u,parameters:{docs:{subtitle:`Input fields are used to gather text-based input. They are represented by a rectangular box where the user can enter and edit their input.`},layout:`centered`,backgrounds:{default:`background-utility-inverse-high-emphasis`}},args:{className:`w-[384px]`,subLabel:`Additional descriptive text for the field.`},argTypes:{type:{control:`select`,options:[`text`,`password`,`datetime-local`,`date`,`month`,`time`,`week`,`number`,`email`,`url`,`search`,`tel`]}},decorators:[e=>(0,d.jsx)(`div`,{className:`p-spacing-size-4`,children:e()})],tags:[`autodocs`,`version:3.0.0`]},h={parameters:{chromatic:{modes:o}},args:{label:`Default input field`,subLabel:``}},g={args:{label:`Default input field`,fieldNote:`Field validation description.`}},_={args:{label:`Default input field`,fieldNote:`This is a fieldnote.`,defaultValue:`Text value`}},v={args:{label:`Default input field`}},y={args:{label:`Error input field`,status:`critical`,fieldNote:`This is a fieldnote with an error.`}},b={args:{label:`Warning input field`,status:`warning`,fieldNote:`This uses the warning treatment and also applies to the field note`}},x={args:{label:`Read-only field`,readOnly:!0,defaultValue:`some read-only information`,fieldNote:`This will show up like text, but not be interactive`}},S={args:{label:`Disabled input field`,disabled:!0,fieldNote:`This InputField is disabled`,defaultValue:`Text in disabled field`},parameters:{a11y:{config:{rules:[{id:`color-contrast`,enabled:!1}]}}}},C={args:{leadingContent:`search`,"aria-label":`search field`,placeholder:`Search...`}},w={args:{label:`Input field with fieldNote`,showHint:!0,required:!0,fieldNote:`This is a fieldnote for a required input field.`}},T={args:{label:`Input field with fieldNote`,showHint:!0,required:!0,disabled:!0,fieldNote:`This is a fieldnote for a required input field.`},parameters:{a11y:{config:{rules:[{id:`color-contrast`,enabled:!1}]}}}},E={args:{"aria-label":`Input for no visible label`,fieldNote:`This input field has no visible label`,required:!0}},D={args:{label:`Password`,type:`password`,defaultValue:`secret123`},parameters:{snapshot:{skip:!0}}},O={args:{...D.args},parameters:{...D.parameters},play:async({canvasElement:e})=>{let t=await p(e).findByRole(`button`);await f.click(t)}},k={args:{...h.args,type:`date`},argTypes:{type:{control:`select`,options:[`datetime-local`,`date`,`month`,`time`,`week`]}}},A={args:{...h.args,type:`time`},argTypes:{type:{control:`select`,options:[`datetime-local`,`date`,`month`,`time`,`week`]}}},j={args:{label:`Field with Optional Hint`,showHint:!0}},M={parameters:{chromatic:{disableSnapshot:!0},docs:{source:{type:`dynamic`}}},render:()=>(0,d.jsx)(u,{inputWithin:(0,d.jsx)(c,{rank:`secondary`,size:`sm`,children:`Copy`}),label:`Input field with button inside`,type:`text`})},N={parameters:{chromatic:{disableSnapshot:!0},docs:{source:{type:`dynamic`}}},render:()=>(0,d.jsx)(u,{defaultValue:`Text that runs up against the button`,inputWithin:(0,d.jsx)(c,{icon:`open-in-new`,iconLayout:`left`,rank:`secondary`,size:`sm`,children:`Button with extra text`}),label:`Input field with button inside`,type:`text`})},P={parameters:{chromatic:{disableSnapshot:!0},docs:{source:{type:`dynamic`}}},render:()=>(0,d.jsx)(u,{defaultValue:`Text that stops at the reserved space`,inputWithin:(0,d.jsx)(c,{rank:`secondary`,size:`sm`,children:`Copy`}),label:`Input field with a fixed reservation`,style:{"--input-field__input-within-width":`120px`},type:`text`})},F={args:{defaultValue:`Some initial text`,label:`Test Label`,maxLength:30,required:!0}},I={args:{value:`Some initial text`,defaultValue:void 0,label:`Test Label`,maxLength:30,required:!0}},L={args:{defaultValue:`Some initial text`,label:`test label`,maxLength:15,required:!0},render:e=>(0,d.jsx)(u,{...e})},R={args:{defaultValue:`Some initial text`,label:`Shortened Length Field`,recommendedMaxLength:15,required:!0},render:e=>(0,d.jsx)(u,{...e})},z={args:{label:`test label`,defaultValue:`Some initial text`,fieldNote:`Longer Field Description`,maxLength:20,recommendedMaxLength:15,required:!0},render:e=>(0,d.jsx)(u,{...e})},B={args:{leadingContent:(0,d.jsx)(i,{size:24}),"aria-label":`assignee field`,placeholder:`Assign to...`}},V=`Default.WithFullDescription.WithText.NoFieldnote.Error.Warning.ReadOnly.Disabled.LeadingIcon.Required.RequiredDisabled.NoVisibleLabel.Password.PasswordWithShownText.DateHandling.TimeHandling.ShowHint.InputWithin.LongInputWithin.InputWithinFixedWidth.WithinMaxLength.ControlledWithinMaxLength.WithAMaxLength.WithARecommendedLength.WithBothMaxAndRecommendedLength.LeadingContent`.split(`.`),h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  parameters: {
    chromatic: {
      modes: themeModes
    }
  },
  args: {
    label: 'Default input field',
    subLabel: ''
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Default input field',
    fieldNote: 'Field validation description.'
  }
}`,...g.parameters?.docs?.source},description:{story:`An input field can have both a footnote (describing how the field is validated), and a subLabel
(a longer description to elaborate on the label)`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Default input field',
    fieldNote: 'This is a fieldnote.',
    defaultValue: 'Text value'
  }
}`,..._.parameters?.docs?.source},description:{story:`Fields, when containing text, have a theme matching the rest of the UI.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Default input field'
  }
}`,...v.parameters?.docs?.source},description:{story:"Fields do not required a `fieldNote`.",...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Error input field',
    status: 'critical',
    fieldNote: 'This is a fieldnote with an error.'
  }
}`,...y.parameters?.docs?.source},description:{story:`Fields can have an error state.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Warning input field',
    status: 'warning',
    fieldNote: 'This uses the warning treatment and also applies to the field note'
  }
}`,...b.parameters?.docs?.source},description:{story:`Fields can have a warning state.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Read-only field',
    readOnly: true,
    defaultValue: 'some read-only information',
    fieldNote: 'This will show up like text, but not be interactive'
  }
}`,...x.parameters?.docs?.source},description:{story:`Read-only fields can have a value and are not editable, but are different from disabled fields.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Disabled input field',
    disabled: true,
    fieldNote: 'This InputField is disabled',
    defaultValue: 'Text in disabled field'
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
}`,...S.parameters?.docs?.source},description:{story:`Fields can be marked as disabled (and contain a value in such cases).`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    leadingContent: 'search',
    'aria-label': 'search field',
    placeholder: 'Search...'
  }
}`,...C.parameters?.docs?.source},description:{story:`Fields can have a leading icon, indicating what kind of content can go into the field.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Input field with fieldNote',
    showHint: true,
    required: true,
    fieldNote: 'This is a fieldnote for a required input field.'
  }
}`,...w.parameters?.docs?.source},description:{story:'Fields can be marked as required. When required, consumers should implement error state handling on the associated `<form>` element. This should\nmake use of the `status="critical"` and `fieldNote` properties to signal that the field requirement is unmet.\n\nConsumers must implement this to avoid the fallback tooltip which can show up in some browsers upon submit.\n\nSee <https://developer.mozilla.org/en-US/docs/Web/API/HTMLFormElement/noValidate> for a possible method of suppressing this behavior.',...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Input field with fieldNote',
    showHint: true,
    required: true,
    disabled: true,
    fieldNote: 'This is a fieldnote for a required input field.'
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
}`,...T.parameters?.docs?.source},description:{story:`Fields can be marked as required.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'Input for no visible label',
    fieldNote: 'This input field has no visible label',
    required: true
  }
}`,...E.parameters?.docs?.source},description:{story:"When not using a visible label with `InputField`, you must apply some time of ARIA label to the component, like `aria-label`.",...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Password',
    type: 'password',
    defaultValue: 'secret123'
  },
  parameters: {
    snapshot: {
      skip: true
    }
  }
}`,...D.parameters?.docs?.source},description:{story:`Password fields show dots instead of characters, to help with security. They allow for show/hide of the field
contents.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    ...Password.args
  },
  parameters: {
    ...Password.parameters
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const showHideButton = await canvas.findByRole('button');
    await userEvent.click(showHideButton);
  }
}`,...O.parameters?.docs?.source},description:{story:`Password fields show dots instead of characters, to help with security. They allow for show/hide of the field
contents, and resetting.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    type: 'date'
  },
  argTypes: {
    type: {
      control: 'select',
      options: ['datetime-local', 'date', 'month', 'time', 'week']
    }
  }
}`,...k.parameters?.docs?.source},description:{story:`You can specify dates of varying details (including full date, month and year, etc.).
It uses the built-in browser UI to handle date/time input.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    type: 'time'
  },
  argTypes: {
    type: {
      control: 'select',
      options: ['datetime-local', 'date', 'month', 'time', 'week']
    }
  }
}`,...A.parameters?.docs?.source},description:{story:`You can specify time as well, which uses a different internal glyph to trigger the browser UI.`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Field with Optional Hint',
    showHint: true
  }
}`,...j.parameters?.docs?.source},description:{story:`Fields can have an optional field hint added, for extra clarity.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  parameters: {
    chromatic: {
      disableSnapshot: true
    },
    docs: {
      source: {
        type: 'dynamic'
      }
    }
  },
  render: () => <InputField inputWithin={<Button rank="secondary" size="sm">
          Copy
        </Button>} label="Input field with button inside" type="text" />
}`,...M.parameters?.docs?.source},description:{story:`You can render certain components **within** an \`InputField\`, such as a button, icon, or other
small component. This facility is used to implement controls that should appear visibly nested
within the field, at the trailing edge.

The field measures the content you pass and reserves matching space, so the text area always
clears it.`,...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  parameters: {
    chromatic: {
      disableSnapshot: true
    },
    docs: {
      source: {
        type: 'dynamic'
      }
    }
  },
  render: () => <InputField defaultValue="Text that runs up against the button" inputWithin={<Button icon="open-in-new" iconLayout="left" rank="secondary" size="sm">
          Button with extra text
        </Button>} label="Input field with button inside" type="text" />
}`,...N.parameters?.docs?.source},description:{story:`Content in the slot is free to be as wide as it needs. The text area shrinks to match, so a
longer button label is not trimmed.

Very wide content is still bounded, so that some usable text area always remains.`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  parameters: {
    chromatic: {
      disableSnapshot: true
    },
    docs: {
      source: {
        type: 'dynamic'
      }
    }
  },
  render: () => <InputField defaultValue="Text that stops at the reserved space" inputWithin={<Button rank="secondary" size="sm">
          Copy
        </Button>} label="Input field with a fixed reservation" style={{
    '--input-field__input-within-width': '120px'
  }} type="text" />
}`,...P.parameters?.docs?.source},description:{story:`The measured width can be overridden with the \`--input-field__input-within-width\` CSS custom
property, for cases where a fixed reservation is preferred (for instance, to keep a set of fields
aligned when their embedded buttons have differing labels).`,...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: {
    defaultValue: 'Some initial text',
    label: 'Test Label',
    maxLength: 30,
    required: true
  }
}`,...F.parameters?.docs?.source},description:{story:`Fields can show a counter displaying the maximum allowed character length. This will update as users enter more data. Once the
maximum is reached, further input is not allowed.`,...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    value: 'Some initial text',
    defaultValue: undefined,
    label: 'Test Label',
    maxLength: 30,
    required: true
  }
}`,...I.parameters?.docs?.source},description:{story:`Character counting is also true when the field is controlled.`,...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    defaultValue: 'Some initial text',
    label: 'test label',
    maxLength: 15,
    required: true
  },
  render: args => <InputField {...args} />
}`,...L.parameters?.docs?.source},description:{story:"You can lock the maximum length of the text content of `InputField`. When setting `maxLength`,\nthe field will reuse the browser's [textarea](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/textarea)\nbehavior (e.g., prevent further text from being typed, prevent keydown events, etc.).",...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    defaultValue: 'Some initial text',
    label: 'Shortened Length Field',
    recommendedMaxLength: 15,
    required: true
  },
  render: args => <InputField {...args} />
}`,...R.parameters?.docs?.source},description:{story:"If you want to signal that a field has reached a maximum length but want to allow more text to be typed, you can use\n`recommendedMaxLength`. This will show a similar UI to using `maxLength` but will allow more text to be typed, and\nemit any appropriate events.",...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'test label',
    defaultValue: 'Some initial text',
    fieldNote: 'Longer Field Description',
    maxLength: 20,
    recommendedMaxLength: 15,
    required: true
  },
  render: args => <InputField {...args} />
}`,...z.parameters?.docs?.source},description:{story:"Both `maxLength` and `recommendedMaxLength` can be specified at the same time. Text length between `recommendedMaxLength`\nand `maxLength` will show the treatment warning the user about the text length being violated.",...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: {
    leadingContent: <FpoBlock size={24} />,
    'aria-label': 'assignee field',
    placeholder: 'Assign to...'
  }
}`,...B.parameters?.docs?.source},description:{story:`The leading slot also takes arbitrary content, for cases an EDS icon does not cover.
The block below stands in for whatever you supply, so the slot itself is the subject
rather than the component that happened to be picked.`,...B.parameters?.docs?.description}}}})))()}H();export{I as ControlledWithinMaxLength,k as DateHandling,h as Default,S as Disabled,y as Error,M as InputWithin,P as InputWithinFixedWidth,B as LeadingContent,C as LeadingIcon,N as LongInputWithin,v as NoFieldnote,E as NoVisibleLabel,D as Password,O as PasswordWithShownText,x as ReadOnly,w as Required,T as RequiredDisabled,j as ShowHint,A as TimeHandling,b as Warning,L as WithAMaxLength,R as WithARecommendedLength,z as WithBothMaxAndRecommendedLength,g as WithFullDescription,_ as WithText,F as WithinMaxLength,V as __namedExportsOrder,m as default};