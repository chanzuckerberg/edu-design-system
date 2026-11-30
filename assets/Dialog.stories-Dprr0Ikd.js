import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{r as n}from"./react-DYrPrLM4.js";import{t as r}from"./jsx-runtime-MKhVqBIO.js";import{n as i,r as a}from"./iframe-BA9O93Nj.js";import{i as o,n as s,r as c,t as l}from"./Modal-BeZWoCdr.js";import{i as u,n as d,r as f}from"./modes-Ct0L9w7r.js";import{n as p}from"./isChromatic-kEXqBFHh.js";import{n as m,t as h}from"./Button-Cm_Ctvog.js";import{n as g,t as _}from"./ButtonGroup-idF4k8g9.js";import{n as v,t as y}from"./InputField-CCSAyehS.js";function b(e){let[t,n]=(0,x.useState)(!1);return(0,S.jsxs)(`div`,{className:`p-spacing-size-3 flex justify-center`,children:[(0,S.jsx)(h,{onClick:()=>n(!0),rank:`primary`,children:`Open the dialog`}),(0,S.jsx)(c,{...e,onCancel:()=>n(!1),onConfirm:()=>n(!1),open:t})]})}var x,S,C,w,T,E,D,O,k,A,j,M,N,P,F;function I(){return(I=t((()=>{x=e(n()),o(),d(),a(),m(),g(),v(),s(),S=r(),{userEvent:C,within:w}=__STORYBOOK_MODULE_TEST__,T={layout:`centered`,snapshot:{skip:!0}},E={title:`Components/Dialog`,component:c,parameters:{...T,docs:{subtitle:`Dialogs ask the user to confirm or cancel a single action. They replace the browser’s built-in confirm prompt.`},chromatic:{delay:500,prefersReducedMotion:`reduce`,modes:f},layout:`fullscreen`},args:{children:`Your edits to this lesson plan haven’t been saved. If you leave now, they’ll be lost.`,confirmLabel:`Discard changes`,title:`Discard your changes?`},tags:[`autodocs`,`beta`,`version:1.0.1`]},D=async({canvasElement:e})=>{if(p()){let t=w(e);await C.click(await t.findByRole(`button`))}},O={render:e=>(0,S.jsx)(b,{...e}),play:D},k={...O,parameters:{chromatic:{modes:{...u(i.googlePixel2,i.ipadMini,i.ipadPro,i.chromebook,i.macbookPro)}}}},A={args:{children:`This removes the file for everyone in your class.`,confirmLabel:`Delete file`,confirmVariant:`critical`,title:`Delete “Unit 3 notes”?`},render:O.render,play:D},j={args:{children:(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(`strong`,{children:`3 students`}),` haven’t submitted yet. Closing the assignment marks their work as missing.`]}),confirmLabel:`Close assignment`,title:`Close this assignment?`},render:O.render,play:D},M={args:{cancelLabel:`Keep editing`},render:O.render,play:D},N=async({canvasElement:e})=>{if(p()){let t=w(e);await C.click(await t.findByRole(`button`,{name:`Open the modal`}));let n=w(document.body);await C.type(await n.findByLabelText(`Note`),`Follow up with the team`),await C.click(n.getByRole(`button`,{name:`close`})),await n.findByRole(`alertdialog`)}},P={parameters:T,render:()=>{function e(){let[e,t]=(0,x.useState)(!1),[n,r]=(0,x.useState)(!1),[i,a]=(0,x.useState)(``),o=()=>{r(!1),t(!1),a(``)},s=()=>i===``?o():r(!0);return(0,S.jsxs)(`div`,{className:`p-spacing-size-3 flex justify-center`,children:[(0,S.jsx)(h,{onClick:()=>t(!0),rank:`primary`,children:`Open the modal`}),(0,S.jsxs)(l,{onClose:s,open:e,size:`sm`,children:[(0,S.jsx)(l.Header,{children:(0,S.jsx)(l.Title,{children:`Add a note`})}),(0,S.jsxs)(l.Body,{children:[(0,S.jsx)(y,{label:`Note`,onChange:e=>a(e.target.value),value:i}),(0,S.jsx)(c,{confirmLabel:`Discard note`,confirmVariant:`critical`,onCancel:()=>r(!1),onConfirm:o,open:n,title:`Discard your note?`,children:`Closing clears the note you started.`})]}),(0,S.jsx)(l.Footer,{children:(0,S.jsxs)(_,{children:[(0,S.jsx)(h,{onClick:o,rank:`primary`,children:`Save note`}),(0,S.jsx)(h,{onClick:s,rank:`secondary`,children:`Cancel`})]})})]})]})}return(0,S.jsx)(e,{})},play:N},F=[`Default`,`Responsive`,`Critical`,`FormattedBody`,`CustomCancelLabel`,`ConfirmingModalClose`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: args => <InteractiveExample {...args} />,
  play: openInChromatic
}`,...O.parameters?.docs?.source},description:{story:`Clicking on a trigger item (in this case \`Button\`) opens the dialog. Focus starts on the
primary button, so Enter takes the default action. The secondary button, ESC, and a click on
the overlay all cancel.

In Chromatic this snapshots at every available viewport: the dialog fills the viewport at the
smallest breakpoint, floats at half the viewport width at tablet widths, and a quarter at
desktop widths.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  ...Default,
  parameters: {
    chromatic: {
      modes: {
        ...viewportModes(chromaticViewports.googlePixel2, chromaticViewports.ipadMini, chromaticViewports.ipadPro, chromaticViewports.chromebook, chromaticViewports.macbookPro)
      }
    }
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'This removes the file for everyone in your class.',
    confirmLabel: 'Delete file',
    confirmVariant: 'critical',
    title: 'Delete “Unit 3 notes”?'
  },
  render: Default.render,
  play: openInChromatic
}`,...A.parameters?.docs?.source},description:{story:'Use `confirmVariant="critical"` when the default action destroys something or can\'t be undone.',...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    children: <>
        <strong>3 students</strong> haven’t submitted yet. Closing the
        assignment marks their work as missing.
      </>,
    confirmLabel: 'Close assignment',
    title: 'Close this assignment?'
  },
  render: Default.render,
  play: openInChromatic
}`,...j.parameters?.docs?.source},description:{story:`The body takes any React node, so it can carry formatted text.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    cancelLabel: 'Keep editing'
  },
  render: Default.render,
  play: openInChromatic
}`,...M.parameters?.docs?.source},description:{story:"`cancelLabel` relabels the secondary button, for example to translate it.",...M.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  parameters: sharedParameters,
  render: () => {
    function ConfirmingModalCloseExample() {
      const [modalOpen, setModalOpen] = useState(false);
      const [dialogOpen, setDialogOpen] = useState(false);
      const [draft, setDraft] = useState('');
      const closeModal = () => {
        setDialogOpen(false);
        setModalOpen(false);
        // closing discards the draft, which is what makes the dialog worth showing
        setDraft('');
      };
      // the close button, ESC, overlay clicks, and the footer's Cancel all ask first
      const requestClose = () => draft === '' ? closeModal() : setDialogOpen(true);
      return <div className="p-spacing-size-3 flex justify-center">
          <Button onClick={() => setModalOpen(true)} rank="primary">
            Open the modal
          </Button>
          <Modal onClose={requestClose} open={modalOpen} size="sm">
            <Modal.Header>
              <Modal.Title>Add a note</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <InputField label="Note" onChange={event => setDraft(event.target.value)} value={draft} />
              <Dialog confirmLabel="Discard note" confirmVariant="critical" onCancel={() => setDialogOpen(false)} onConfirm={closeModal} open={dialogOpen} title="Discard your note?">
                Closing clears the note you started.
              </Dialog>
            </Modal.Body>
            <Modal.Footer>
              <ButtonGroup>
                <Button onClick={closeModal} rank="primary">
                  Save note
                </Button>
                <Button onClick={requestClose} rank="secondary">
                  Cancel
                </Button>
              </ButtonGroup>
            </Modal.Footer>
          </Modal>
        </div>;
    }
    return <ConfirmingModalCloseExample />;
  },
  play: openNoteAndClose
}`,...P.parameters?.docs?.source},description:{story:"A `Dialog` in place of `Modal`'s `warnOnClose`. Type in the field, then try to close the modal\nwith the close button, ESC, or a click on the overlay. Closing clears the note, so the modal\nasks first while there's one to lose; an empty modal closes straight away.\n\n`warnOnClose` stays off. The modal's `onClose` decides instead, and the footer's Cancel\nbutton goes through the same check. The `Dialog` renders inside `Modal.Body` so it stacks\nabove the modal.",...P.parameters?.docs?.description}}}})))()}I();export{P as ConfirmingModalClose,A as Critical,M as CustomCancelLabel,O as Default,j as FormattedBody,k as Responsive,F as __namedExportsOrder,E as default};