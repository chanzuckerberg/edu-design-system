import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{C as t,G as n,S as r,h as i,y as a}from"./iframe-DxT2znWy.js";function o(e){let n={a:`a`,code:`code`,em:`em`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...t(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(i,{title:`Documentation/Content Guidelines/(3) Component Patterns`}),`
`,(0,c.jsx)(n.h1,{id:`component-patterns`,children:`Component Patterns`}),`
`,(0,c.jsxs)(n.p,{children:[`Copy guidance for specific kinds of UI text. Each pattern is self-contained, and each links to the EDS components it
usually lands in. The `,(0,c.jsx)(n.a,{href:`/?path=/docs/documentation-content-guidelines-2-voice-and-grammar--summary-docs`,children:`voice and grammar`}),`
rules apply underneath all of them.`]}),`
`,(0,c.jsxs)(n.ul,{children:[`
`,(0,c.jsx)(n.li,{children:(0,c.jsx)(n.a,{href:`#destructive-actions`,children:`Destructive actions`})}),`
`,(0,c.jsx)(n.li,{children:(0,c.jsx)(n.a,{href:`#error-messages`,children:`Error messages`})}),`
`,(0,c.jsx)(n.li,{children:(0,c.jsx)(n.a,{href:`#empty-states`,children:`Empty states`})}),`
`,(0,c.jsx)(n.li,{children:(0,c.jsx)(n.a,{href:`#form-fields-and-placeholders`,children:`Form fields and placeholders`})}),`
`,(0,c.jsx)(n.li,{children:(0,c.jsx)(n.a,{href:`#tooltips`,children:`Tooltips`})}),`
`,(0,c.jsx)(n.li,{children:(0,c.jsx)(n.a,{href:`#toasts`,children:`Toasts`})}),`
`,(0,c.jsx)(n.li,{children:(0,c.jsx)(n.a,{href:`#loading-states`,children:`Loading states`})}),`
`,(0,c.jsx)(n.li,{children:(0,c.jsx)(n.a,{href:`#buttons`,children:`Buttons`})}),`
`,(0,c.jsx)(n.li,{children:(0,c.jsx)(n.a,{href:`#status-badges-and-tags`,children:`Status badges and tags`})}),`
`,(0,c.jsx)(n.li,{children:(0,c.jsx)(n.a,{href:`#notifications`,children:`Notifications`})}),`
`,(0,c.jsx)(n.li,{children:(0,c.jsx)(n.a,{href:`#modals`,children:`Modals`})}),`
`,(0,c.jsx)(n.li,{children:(0,c.jsx)(n.a,{href:`#onboarding`,children:`Onboarding`})}),`
`,(0,c.jsx)(n.li,{children:(0,c.jsx)(n.a,{href:`#search-and-filter`,children:`Search and filter`})}),`
`,(0,c.jsx)(n.li,{children:(0,c.jsx)(n.a,{href:`#banners-and-alerts`,children:`Banners and alerts`})}),`
`]}),`
`,(0,c.jsx)(n.h2,{id:`destructive-actions`,children:`Destructive actions`}),`
`,(0,c.jsxs)(n.p,{children:[`Components: `,(0,c.jsx)(n.a,{href:`/?path=/docs/components-modal--summary-docs`,children:`Modal`}),`, `,(0,c.jsx)(n.a,{href:`/?path=/docs/components-button--summary-docs`,children:`Button`})]}),`
`,(0,c.jsx)(n.p,{children:(0,c.jsx)(n.strong,{children:`1. Is the action reversible?`})}),`
`,(0,c.jsxs)(n.ul,{children:[`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Reversible`}),` (archiving, moving to trash with a recovery window): don't mention reversibility. Don't create
tension that isn't there.`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Irreversible`}),` (permanent delete, no recovery): say so, plainly. Never let someone assume they can undo something
they can't.`]}),`
`]}),`
`,(0,c.jsx)(n.p,{children:(0,c.jsx)(n.strong,{children:`2. How far does it reach?`})}),`
`,(0,c.jsxs)(n.ul,{children:[`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`One item, low impact:`}),` a standard confirmation is enough. Open with a direct question, "Delete [item]?",
optionally followed by one sentence of consequence ("Anyone with this link will lose access immediately.").`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`High impact or cascading`}),` (affects other items, people, or data downstream): require typing to confirm (the item's
name, for example) as well as plain irreversibility language. Skip the question framing, since a list of
consequences doesn't fit inside one question. Use a statement ("This can't be undone. This will:") followed by a
bulleted list of what happens.`]}),`
`]}),`
`,(0,c.jsxs)(n.p,{children:[(0,c.jsx)(n.strong,{children:`3. Always name the object on the confirm button,`}),` even when the title and body already name it: "Delete key,"
"Remove member," never bare "Delete" or "Remove." This overrides the verb-only allowance in `,(0,c.jsx)(n.a,{href:`#buttons`,children:`Buttons`}),`.`]}),`
`,(0,c.jsxs)(n.ul,{children:[`
`,(0,c.jsx)(n.li,{children:`"Delete" is direct. Use it when the permanence is real and should feel real (an account, a project).`}),`
`,(0,c.jsx)(n.li,{children:`"Remove" is softer. Use it when the action disconnects something or takes it out of context (a collaborator, an item
in a list) rather than destroying it.`}),`
`]}),`
`,(0,c.jsxs)(n.p,{children:[(0,c.jsx)(n.strong,{children:`Bulk actions with mixed reversibility:`}),` write to the irreversible items and say how many. "Delete 5 projects? 2 of
them can't be restored." Saying "This can't be undone" is untrue for the rest, and saying nothing hides the permanent
ones.`]}),`
`,(0,c.jsxs)(n.table,{children:[(0,c.jsx)(n.thead,{children:(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.th,{children:`Situation`}),(0,c.jsx)(n.th,{children:`Copy`})]})}),(0,c.jsxs)(n.tbody,{children:[(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:`Reversible: move to trash`}),(0,c.jsx)(n.td,{children:`"Move to trash" / "Moved to trash. You can restore it within 30 days."`})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:`Irreversible, one item`}),(0,c.jsx)(n.td,{children:`"Delete file? This can't be undone."`})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:`Irreversible and cascading`}),(0,c.jsx)(n.td,{children:`"Delete project? This will remove access for all 6 collaborators and can't be undone. Type the project name to confirm."`})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:`Removing, not destroying`}),(0,c.jsx)(n.td,{children:`"Remove [name] from this project?" (no irreversibility language, since they can be added back)`})]})]})]}),`
`,(0,c.jsx)(n.p,{children:(0,c.jsx)(n.strong,{children:`Don't:`})}),`
`,(0,c.jsxs)(n.ul,{children:[`
`,(0,c.jsx)(n.li,{children:`Say "remove" when the action is permanent deletion. It undersells the stakes.`}),`
`,(0,c.jsx)(n.li,{children:`Add "This can't be undone" to reversible actions. It's a false alarm, and it wears down trust in the warning when it
matters.`}),`
`]}),`
`,(0,c.jsx)(n.h2,{id:`error-messages`,children:`Error messages`}),`
`,(0,c.jsxs)(n.p,{children:[`Components: `,(0,c.jsx)(n.a,{href:`/?path=/docs/components-inputfield--summary-docs`,children:`InputField`}),`,
`,(0,c.jsx)(n.a,{href:`/?path=/docs/components-fieldnote--summary-docs`,children:`FieldNote`}),`,
`,(0,c.jsx)(n.a,{href:`/?path=/docs/components-inlinenotification--summary-docs`,children:`InlineNotification`}),`,
`,(0,c.jsx)(n.a,{href:`/?path=/docs/components-toastnotification--summary-docs`,children:`ToastNotification`})]}),`
`,(0,c.jsxs)(n.ul,{children:[`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Technical detail`}),` (error codes, system or API terms) belongs only in developer-facing or advanced admin contexts.
Everywhere else, describe the problem in plain language.`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Next step:`}),` include one only when it exists and you know it. Don't invent a suggestion to fill space.`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Errors people caused:`}),` say what happened ("The file couldn't upload") without blaming them ("You uploaded an
invalid file").`]}),`
`]}),`
`,(0,c.jsxs)(n.table,{children:[(0,c.jsx)(n.thead,{children:(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.th,{children:`Situation`}),(0,c.jsx)(n.th,{children:`Copy`})]})}),(0,c.jsxs)(n.tbody,{children:[(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:`System error, no clear cause`}),(0,c.jsx)(n.td,{children:`"Something went wrong. Try again."`})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:`Input problem, stated as fact`}),(0,c.jsx)(n.td,{children:`"The file couldn't upload. Files must be under 10MB."`})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:`Known cause and a real next step`}),(0,c.jsx)(n.td,{children:`"Your session expired. Sign in again to continue."`})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:`Developer-facing`}),(0,c.jsx)(n.td,{children:`"Upload failed (Error 413: Payload Too Large)."`})]})]})]}),`
`,(0,c.jsxs)(n.p,{children:[(0,c.jsx)(n.strong,{children:`Form validation`}),` uses exactly two shapes:`]}),`
`,(0,c.jsxs)(n.ul,{children:[`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Empty required field:`}),` "[Field] is required." ("Organization name is required.")`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Invalid value:`}),` "[Field] must be [condition]." ("Password must be at least 8 characters.")`]}),`
`]}),`
`,(0,c.jsx)(n.p,{children:`Don't use other phrasings ("Please enter…," "Select one to continue," "Oops!…") for either case. They feel natural one
at a time and drift apart fast across forms. Show one error per invalid field, not one combined message.`}),`
`,(0,c.jsxs)(n.p,{children:[(0,c.jsx)(n.strong,{children:`Length:`}),` one sentence, about 12 words or fewer. Developer-facing errors can append a code, but the plain-language
part stays one short sentence.`]}),`
`,(0,c.jsx)(n.p,{children:(0,c.jsx)(n.strong,{children:`Don't:`})}),`
`,(0,c.jsxs)(n.ul,{children:[`
`,(0,c.jsx)(n.li,{children:`Say "You made an error" or otherwise imply blame.`}),`
`,(0,c.jsx)(n.li,{children:`Put an error code or technical term in a standard user-facing error.`}),`
`,(0,c.jsx)(n.li,{children:`Suggest "Try again" when there's no reason retrying would help.`}),`
`]}),`
`,(0,c.jsx)(n.h2,{id:`empty-states`,children:`Empty states`}),`
`,(0,c.jsx)(n.p,{children:`Empty states come in three types. Don't treat them the same.`}),`
`,(0,c.jsxs)(n.p,{children:[(0,c.jsx)(n.strong,{children:`Nothing here yet`}),` (a new or unused feature)`]}),`
`,(0,c.jsxs)(n.ul,{children:[`
`,(0,c.jsx)(n.li,{children:`Tone: encouraging and action-oriented, with no exclamation point. Encouraging isn't celebrating. Save the
exclamation point for the success that follows.`}),`
`,(0,c.jsx)(n.li,{children:`Pattern: name what's missing and prompt the first action.`}),`
`,(0,c.jsx)(n.li,{children:`Examples: "Create your first project to get started." / "No tasks yet. Add one to begin."`}),`
`]}),`
`,(0,c.jsxs)(n.p,{children:[(0,c.jsx)(n.strong,{children:`Nothing found`}),` (a search or filter returned nothing): see `,(0,c.jsx)(n.a,{href:`#search-and-filter`,children:`Search and filter`}),`.`]}),`
`,(0,c.jsxs)(n.p,{children:[(0,c.jsx)(n.strong,{children:`Blocked or waiting`}),` (the person has done their part and is waiting on something outside their control)`]}),`
`,(0,c.jsxs)(n.ul,{children:[`
`,(0,c.jsx)(n.li,{children:`Tone: informational and patient. There's nothing to encourage and nothing to search-fix.`}),`
`,(0,c.jsx)(n.li,{children:`Pattern: say what's done, what's pending, and who or what it's waiting on, if known. Don't imply there's an action
to take when there isn't.`}),`
`,(0,c.jsx)(n.li,{children:`Example: "Submitted. Waiting on approval from your admin. No action needed right now."`}),`
`]}),`
`,(0,c.jsxs)(n.p,{children:[(0,c.jsx)(n.strong,{children:`Don't rely on an illustration.`}),` Illustrations are optional, so the text alone has to explain the state.`]}),`
`,(0,c.jsxs)(n.p,{children:[(0,c.jsx)(n.strong,{children:`Length:`}),` main line under 10 words. An optional second line stays under 12 words. Two short lines, not one long
one.`]}),`
`,(0,c.jsx)(n.p,{children:(0,c.jsx)(n.strong,{children:`Don't:`})}),`
`,(0,c.jsxs)(n.ul,{children:[`
`,(0,c.jsx)(n.li,{children:`Use the "nothing yet" tone for "nothing found."`}),`
`,(0,c.jsx)(n.li,{children:`Frame a waiting state as if the person has something to do.`}),`
`]}),`
`,(0,c.jsx)(n.h2,{id:`form-fields-and-placeholders`,children:`Form fields and placeholders`}),`
`,(0,c.jsxs)(n.p,{children:[`Components: `,(0,c.jsx)(n.a,{href:`/?path=/docs/components-inputfield--summary-docs`,children:`InputField`}),`,
`,(0,c.jsx)(n.a,{href:`/?path=/docs/components-fieldnote--summary-docs`,children:`FieldNote`})]}),`
`,(0,c.jsxs)(n.p,{children:[(0,c.jsx)(n.strong,{children:`A field is a unit: label, placeholder, and accessible name.`}),` Write the three together, because most field-copy
mistakes are mistakes in how they relate.`]}),`
`,(0,c.jsxs)(n.ul,{children:[`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Label:`}),` sentence case, naming the data rather than the action ("Email address," not "Enter your email"). Every
field gets one. A placeholder can stand in for a label only in a lone, self-evident field such as a search bar.`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Placeholder:`}),` only when it adds something the label can't, such as a format or a real example. If it would
restate the label as a sentence, leave it out. A field labeled "Password" needs no placeholder.`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Accessible name:`}),` when a visible label exists, don't add an `,(0,c.jsx)(n.code,{children:`aria-label`}),`. It overrides the visible label for
screen reader users, so the two drift apart silently. Add one only where there's no visible label, and make it say
what the visible label would have said.`]}),`
`]}),`
`,(0,c.jsx)(n.p,{children:(0,c.jsx)(n.strong,{children:`Placeholder rules:`})}),`
`,(0,c.jsxs)(n.ol,{children:[`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Leave it out when the label is enough.`}),` "First name," "Email," and "Company" don't need one. A clear label with
no placeholder is often the better default.`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`With a visible label,`}),` the placeholder shows a format or example only ("MM/DD/YYYY," "`,(0,c.jsx)(n.a,{href:`mailto:name@example.com`,children:`name@example.com`}),`").`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Without a visible label`}),` (simple single-field forms only), the placeholder has to work as a label ("Search
projects").`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Keep it minimal and functional.`}),` Placeholders are scaffolding, not a place for personality.`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Follow the rule in every state.`}),` If the placeholder changes after a value is entered, or when someone adds
another item to a multi-value field, it's still a format hint. Don't let it drift into instructions ("Add another
one…").`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Use "e.g.," only when the example could be mistaken for a default.`}),` A single, obvious example
("`,(0,c.jsx)(n.a,{href:`mailto:name@example.com`,children:`name@example.com`}),`" in an email field) doesn't need it. A list or a less obvious sample does ("e.g.,
teachers, parents, students"). Always include the comma: "e.g., " not "e.g. ".`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Length:`}),` 6 words or fewer, including "e.g.," Anything longer belongs in the label or a field note. Placeholders
disappear once someone starts typing, so nothing important should live only there.`]}),`
`]}),`
`,(0,c.jsxs)(n.table,{children:[(0,c.jsx)(n.thead,{children:(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.th,{children:`Situation`}),(0,c.jsx)(n.th,{children:`Copy`})]})}),(0,c.jsxs)(n.tbody,{children:[(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:`Label "First name"`}),(0,c.jsx)(n.td,{children:(0,c.jsx)(n.em,{children:`(no placeholder)`})})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:`Label "Date of birth"`}),(0,c.jsx)(n.td,{children:`"MM/DD/YYYY"`})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:`Label "Email"`}),(0,c.jsxs)(n.td,{children:[`"`,(0,c.jsx)(n.a,{href:`mailto:name@example.com`,children:`name@example.com`}),`" (no "e.g.," since it's self-evident)`]})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:`Label "Who is this for?"`}),(0,c.jsx)(n.td,{children:`"e.g., teachers, parents, students"`})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:`Lone search bar, no label`}),(0,c.jsx)(n.td,{children:`"Search projects"`})]})]})]}),`
`,(0,c.jsx)(n.p,{children:(0,c.jsx)(n.strong,{children:`Don't:`})}),`
`,(0,c.jsxs)(n.ul,{children:[`
`,(0,c.jsx)(n.li,{children:`Write a placeholder that repeats the label as a sentence.`}),`
`,(0,c.jsx)(n.li,{children:`Put instructions in a placeholder ("Type your password in this box").`}),`
`,(0,c.jsxs)(n.li,{children:[`Add an `,(0,c.jsx)(n.code,{children:`aria-label`}),` that duplicates or contradicts a visible label.`]}),`
`,(0,c.jsx)(n.li,{children:`Add a placeholder because a field looks empty without one.`}),`
`]}),`
`,(0,c.jsx)(n.h2,{id:`tooltips`,children:`Tooltips`}),`
`,(0,c.jsxs)(n.p,{children:[`Components: `,(0,c.jsx)(n.a,{href:`/?path=/docs/components-tooltip--summary-docs`,children:`Tooltip`})]}),`
`,(0,c.jsx)(n.p,{children:`Use tooltips sparingly, as a last resort when the UI itself can't be clearer, such as an icon-only control with no
room for a label.`}),`
`,(0,c.jsxs)(n.ul,{children:[`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Labeling`}),` an icon-only control: a short phrase, no punctuation, 3 words or fewer. "Duplicate project"`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Explaining`}),` a behavior or a non-obvious consequence: one sentence, about 20 words or fewer. If it takes more, the
information belongs in visible body text. "Archived projects are hidden from your dashboard but not deleted."`]}),`
`]}),`
`,(0,c.jsx)(n.p,{children:`Tooltips carry one clear fact, not persuasion. The exception is onboarding, where a tooltip can briefly say why a
feature is useful.`}),`
`,(0,c.jsx)(n.p,{children:(0,c.jsx)(n.strong,{children:`Don't:`})}),`
`,(0,c.jsxs)(n.ul,{children:[`
`,(0,c.jsx)(n.li,{children:`Add a tooltip to a control that already has a clear visible label.`}),`
`,(0,c.jsxs)(n.li,{children:[`Put information people need in a tooltip on a disabled control. Many disabled controls can't take focus, so keyboard
users never see it (see `,(0,c.jsx)(n.a,{href:`#buttons`,children:`Buttons`}),`).`]}),`
`]}),`
`,(0,c.jsx)(n.h2,{id:`toasts`,children:`Toasts`}),`
`,(0,c.jsxs)(n.p,{children:[`Components: `,(0,c.jsx)(n.a,{href:`/?path=/docs/components-toastnotification--summary-docs`,children:`ToastNotification`})]}),`
`,(0,c.jsxs)(n.ul,{children:[`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`When to show one:`}),` when people need confirmation beyond what's already visible. It's a judgment call.`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Tone:`}),` routine toasts ("Saved," "Copied to clipboard") are plain, with no exclamation point. When it's unclear
whether a moment is significant, default to plain. An exclamation point is earned.`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Actions:`}),` rare. Add one (such as "Undo") only when it's the clearest way to offer a time-sensitive recovery.`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Name the item:`}),` "Q3 report deleted," not "Item deleted." The name confirms the right thing happened.`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Partial results:`}),` give the count and say what happened to the rest. "Uploaded 18 of 20 files. The rest are over
10MB."`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Punctuation:`}),` fragments take no period ("Saved," "Copied to clipboard"). Every full-sentence toast ends with
one, including error toasts ("This invitation has expired.").`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Downloads and exports`}),` use one shape everywhere: "Downloading [name] as [format]…" ("Downloading Q3 report as
CSV…"). Don't alternate with "Preparing your download" or "Q3 report is downloading."`]}),`
`]}),`
`,(0,c.jsxs)(n.p,{children:[(0,c.jsx)(n.strong,{children:`Length:`}),` under 10 words for routine toasts, under 15 for milestones.`]}),`
`,(0,c.jsxs)(n.table,{children:[(0,c.jsx)(n.thead,{children:(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.th,{children:`Situation`}),(0,c.jsx)(n.th,{children:`Copy`})]})}),(0,c.jsxs)(n.tbody,{children:[(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:`Routine save`}),(0,c.jsx)(n.td,{children:`"Saved"`})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:`Copy action`}),(0,c.jsx)(n.td,{children:`"Copied to clipboard"`})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:`Destructive action`}),(0,c.jsx)(n.td,{children:`"Q3 report deleted"`})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:`First-time milestone`}),(0,c.jsx)(n.td,{children:`"Nice! You created your first project."`})]})]})]}),`
`,(0,c.jsx)(n.h2,{id:`loading-states`,children:`Loading states`}),`
`,(0,c.jsxs)(n.p,{children:[`Components: `,(0,c.jsx)(n.a,{href:`/?path=/docs/components-loadingindicator--summary-docs`,children:`LoadingIndicator`}),`,
`,(0,c.jsx)(n.a,{href:`/?path=/docs/components-skeleton--summary-docs`,children:`Skeleton`})]}),`
`,(0,c.jsxs)(n.ul,{children:[`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`When copy is needed:`}),` a spinner or skeleton can stand alone when the wait is short and the context is obvious.
Add copy when the wait is longer or it isn't clear what's happening.`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Name what's loading`}),` when you know it: "Loading projects…" rather than "Loading…".`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`When you don't know, "Loading…" is correct.`}),` Don't invent a plausible noun. A confidently wrong message is worse
than a generic one.`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Long waits:`}),` acknowledge the delay only past a real threshold, such as 10 seconds: "This is taking longer than
usual."`]}),`
`]}),`
`,(0,c.jsxs)(n.p,{children:[(0,c.jsx)(n.strong,{children:`Length:`}),` 4 words or fewer. Delay messages stay under 8 words.`]}),`
`,(0,c.jsx)(n.h2,{id:`buttons`,children:`Buttons`}),`
`,(0,c.jsxs)(n.p,{children:[`Components: `,(0,c.jsx)(n.a,{href:`/?path=/docs/components-button--summary-docs`,children:`Button`}),`, `,(0,c.jsx)(n.a,{href:`/?path=/docs/components-buttongroup--summary-docs`,children:`ButtonGroup`})]}),`
`,(0,c.jsxs)(n.ul,{children:[`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Verb only`}),` ("Save," "Submit") is fine when the context is unambiguous.`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Verb and object`}),` ("Save draft," "Create task") is required when similar buttons sit nearby, such as several
"Save" buttons in a list.`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Destructive actions`}),` always name the object (see `,(0,c.jsx)(n.a,{href:`#destructive-actions`,children:`Destructive actions`}),`).`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`The secondary button names the alternative,`}),` not a generic "Cancel." If the primary is "Delete project," the
secondary is "Keep project."`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Avoid "Yes" / "No" and "OK" / "Cancel" pairs.`}),` Skimmed on their own, they carry no information. Keep them for
short, low-stakes confirmations where either choice is trivial.`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Disabled buttons say why.`}),` Say what's missing or how to make the action available: "Add a name to create the
key." Put it in visible helper text next to the control rather than a tooltip. The same goes for an option left out
of a list people will look for.`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Length:`}),` 3 words or fewer for action buttons. Skip or decline links ("I don't recognize this invite") aren't held
to this, since forcing them into 3 words strips the context that makes them clear.`]}),`
`]}),`
`,(0,c.jsxs)(n.table,{children:[(0,c.jsx)(n.thead,{children:(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.th,{children:`Situation`}),(0,c.jsx)(n.th,{children:`Copy`})]})}),(0,c.jsxs)(n.tbody,{children:[(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:`Single action, clear context`}),(0,c.jsx)(n.td,{children:`"Save"`})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:`Destructive confirm`}),(0,c.jsx)(n.td,{children:`"Delete project"`})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:`Several similar buttons in a list`}),(0,c.jsx)(n.td,{children:`"Move to folder" (not "Move")`})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:`Confirmation pair`}),(0,c.jsx)(n.td,{children:`"Delete project" / "Keep project" (not "Yes" / "No")`})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:`Decline link`}),(0,c.jsx)(n.td,{children:`"I don't recognize this invite"`})]})]})]}),`
`,(0,c.jsxs)(n.p,{children:[(0,c.jsx)(n.strong,{children:`Standard labels.`}),` Use these for their action rather than writing a new phrasing each time.`]}),`
`,(0,c.jsxs)(n.table,{children:[(0,c.jsx)(n.thead,{children:(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.th,{children:`Action`}),(0,c.jsx)(n.th,{children:`Label`})]})}),(0,c.jsxs)(n.tbody,{children:[(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:`Save a form or settings change`}),(0,c.jsx)(n.td,{children:`"Save"`})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:`Dismiss a low-stakes, non-destructive dialog or panel`}),(0,c.jsx)(n.td,{children:`"Cancel"`})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:`Submit a completed form (not mid-flow)`}),(0,c.jsx)(n.td,{children:`"Submit"`})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:`Move forward in a multi-step flow`}),(0,c.jsx)(n.td,{children:`"Next"`})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:`Finish the last content step of a flow`}),(0,c.jsx)(n.td,{children:`"Continue"`})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:`Finish a flow, including a one-step modal`}),(0,c.jsx)(n.td,{children:`"Done"`})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:`Move backward in a multi-step flow`}),(0,c.jsx)(n.td,{children:`"Back"`})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:`Dismiss an informational modal with one action`}),(0,c.jsx)(n.td,{children:`"Got it"`})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:`Add an item to a list`}),(0,c.jsx)(n.td,{children:`"Add [item]" ("Add member")`})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:`Edit an item`}),(0,c.jsx)(n.td,{children:`"Edit"`})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:`Duplicate an item`}),(0,c.jsx)(n.td,{children:`"Duplicate"`})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:`Archive an item (reversible)`}),(0,c.jsx)(n.td,{children:`"Archive"`})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:`Restore an archived or trashed item`}),(0,c.jsx)(n.td,{children:`"Restore"`})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:`Download a file`}),(0,c.jsx)(n.td,{children:`"Download"`})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:`Download a specific format`}),(0,c.jsx)(n.td,{children:`"Download [format]" ("Download CSV")`})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:`Export data to a new file or report`}),(0,c.jsx)(n.td,{children:`"Export"`})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:`Copy a value`}),(0,c.jsx)(n.td,{children:`"Copy"`})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:`Clear a search or filter`}),(0,c.jsx)(n.td,{children:`"Clear"`})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:`Clear all input in a form`}),(0,c.jsx)(n.td,{children:`"Clear all"`})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:`Apply selected filters`}),(0,c.jsx)(n.td,{children:`"Apply filters"`})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:`Show all items (default filter option)`}),(0,c.jsx)(n.td,{children:`"All"`})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:`Sign out`}),(0,c.jsx)(n.td,{children:`"Sign out"`})]})]})]}),`
`,(0,c.jsx)(n.p,{children:`Don't invent a synonym for an action on this list, such as "Get started" for "Continue," or "Remove" for a reversible
"Archive." For an action that isn't listed, follow the button rules above.`}),`
`,(0,c.jsx)(n.h2,{id:`status-badges-and-tags`,children:`Status badges and tags`}),`
`,(0,c.jsxs)(n.p,{children:[`Components: `,(0,c.jsx)(n.a,{href:`/?path=/docs/components-tag--summary-docs`,children:`Tag`})]}),`
`,(0,c.jsxs)(n.ul,{children:[`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Status badges`}),` describe a state, with a past participle or a simple adjective: "Submitted," "In review,"
"Approved," "Not approved," "On hold."`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Category badges`}),` describe what something is: "Early access," "Beta."`]}),`
`]}),`
`,(0,c.jsx)(n.p,{children:(0,c.jsx)(n.strong,{children:`Format:`})}),`
`,(0,c.jsxs)(n.ul,{children:[`
`,(0,c.jsx)(n.li,{children:`Sentence case ("In review," not "In Review").`}),`
`,(0,c.jsx)(n.li,{children:`2 words or fewer. A badge that needs a third word is doing a tooltip's job.`}),`
`,(0,c.jsx)(n.li,{children:`No punctuation.`}),`
`]}),`
`,(0,c.jsxs)(n.p,{children:[(0,c.jsx)(n.strong,{children:`Write related statuses as a set.`}),` When statuses appear together (a request's lifecycle: submitted, in review,
approved or not approved), write them in one pass so they share a grammatical shape. Don't pair "Approved" with
"Currently being reviewed."`]}),`
`,(0,c.jsxs)(n.p,{children:[(0,c.jsx)(n.strong,{children:`Check the product's existing set first.`}),` A near-synonym is almost always wrong: "Finished" and "Complete" describe
one state, and shipping both makes people learn two words for it. When nothing fits, write a new badge to these rules
and call it out as new.`]}),`
`,(0,c.jsx)(n.h2,{id:`notifications`,children:`Notifications`}),`
`,(0,c.jsx)(n.p,{children:`Push, email, and in-app notifications. A toast can lean on what just happened, because the person clicked something a
second ago. A notification can't. It arrives hours later, next to notifications from everything else, so it has to
carry its own context.`}),`
`,(0,c.jsxs)(n.ul,{children:[`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Name the product.`}),` "Saved" is a fine toast and a useless notification.`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Name the specific thing.`}),` Not "Your report finished" but "Your Q3 budget report finished." Someone with
several in progress needs to know which one.`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Say what changed, not that something changed.`}),` "3 files failed to upload" beats "There are updates to
review."`]}),`
`,(0,c.jsx)(n.li,{children:(0,c.jsx)(n.strong,{children:`Only send one when there's something to do or know.`})}),`
`]}),`
`,(0,c.jsxs)(n.p,{children:[(0,c.jsx)(n.strong,{children:`Length:`}),` title 8 words or fewer, body 20 words or fewer. Push notifications truncate unpredictably, so put the
specific detail first. Email subject lines follow the title rule.`]}),`
`,(0,c.jsxs)(n.table,{children:[(0,c.jsx)(n.thead,{children:(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.th,{children:`Situation`}),(0,c.jsx)(n.th,{children:`Title`}),(0,c.jsx)(n.th,{children:`Body`})]})}),(0,c.jsxs)(n.tbody,{children:[(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:`Job finished`}),(0,c.jsx)(n.td,{children:`"Your Q3 budget report is ready"`}),(0,c.jsx)(n.td,{children:`"42 rows included. 3 are missing data."`})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:`Something failed`}),(0,c.jsx)(n.td,{children:`"3 files failed to upload"`}),(0,c.jsx)(n.td,{children:`"Open the project to see which ones."`})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:`Nothing actionable`}),(0,c.jsx)(n.td,{children:(0,c.jsx)(n.em,{children:`(don't send)`})}),(0,c.jsx)(n.td,{})]})]})]}),`
`,(0,c.jsx)(n.p,{children:(0,c.jsx)(n.strong,{children:`Don't:`})}),`
`,(0,c.jsxs)(n.ul,{children:[`
`,(0,c.jsx)(n.li,{children:`Write a notification that only makes sense if the person is already looking at the product.`}),`
`,(0,c.jsx)(n.li,{children:`Put the only useful detail at the end, where truncation removes it.`}),`
`]}),`
`,(0,c.jsx)(n.h2,{id:`modals`,children:`Modals`}),`
`,(0,c.jsxs)(n.p,{children:[`Components: `,(0,c.jsx)(n.a,{href:`/?path=/docs/components-modal--summary-docs`,children:`Modal`}),`, `,(0,c.jsx)(n.a,{href:`/?path=/docs/components-dialog--summary-docs`,children:`Dialog`})]}),`
`,(0,c.jsxs)(n.p,{children:[`For confirming a non-destructive action, collecting a little input, or conveying something that must be acknowledged.
Destructive confirmations follow the stricter `,(0,c.jsx)(n.a,{href:`#destructive-actions`,children:`Destructive actions`}),` rules.`]}),`
`,(0,c.jsxs)(n.ul,{children:[`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Title:`}),` the decision or task, not the fact that a dialog opened. "Save changes before leaving?" not "Confirm" or
"Are you sure?"`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Body:`}),` only what the title can't carry. If the title states the decision, skip the body. When there is one, say
what happens next rather than repeating the question.`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Buttons:`}),` both labels make sense alone. The primary names the action from the title, and the secondary names the
alternative: "Save changes" / "Discard changes," not "OK" / "Cancel." Bare "Cancel" is fine only when dismissing
does nothing.`]}),`
`]}),`
`,(0,c.jsxs)(n.p,{children:[(0,c.jsx)(n.strong,{children:`Length:`}),` title 8 words or fewer, body 30 words or fewer. A modal that needs more is usually a page.`]}),`
`,(0,c.jsxs)(n.table,{children:[(0,c.jsx)(n.thead,{children:(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.th,{children:`Situation`}),(0,c.jsx)(n.th,{children:`Copy`})]})}),(0,c.jsxs)(n.tbody,{children:[(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:`Unsaved work`}),(0,c.jsx)(n.td,{children:`"Save changes before leaving?" / "Save changes" / "Discard changes"`})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:`Informational, one action`}),(0,c.jsx)(n.td,{children:`"Your share link is ready" / "Copy link" / "Got it"`})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:`Small input`}),(0,c.jsx)(n.td,{children:`"Name this folder," a labeled field, then "Save folder" / "Cancel"`})]})]})]}),`
`,(0,c.jsx)(n.p,{children:(0,c.jsx)(n.strong,{children:`Don't:`})}),`
`,(0,c.jsxs)(n.ul,{children:[`
`,(0,c.jsx)(n.li,{children:`Title a modal "Confirm" or "Are you sure?"`}),`
`,(0,c.jsx)(n.li,{children:`Pair a specific primary with a generic secondary. With "Save changes" / "Cancel," people have to guess what cancel
keeps.`}),`
`,(0,c.jsx)(n.li,{children:`Repeat the title in the body.`}),`
`]}),`
`,(0,c.jsx)(n.h2,{id:`onboarding`,children:`Onboarding`}),`
`,(0,c.jsx)(n.p,{children:`Tours, coach marks, and first-run hints. This copy is easy to overwrite: it's written by people who know the product,
for people who don't, with no feedback that it's too long.`}),`
`,(0,c.jsxs)(n.ul,{children:[`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`One idea per step.`}),` If a step needs "and," it's two steps, or one half isn't worth saying.`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Only explain what isn't visible.`}),` A coach mark on a button labeled "Upload file" shouldn't say "Select Upload file to upload a file." Say what the interface can't: when to use it, what it costs, what happens after.`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Earn each step.`}),` Every step stands between someone and the work they came to do. Three good steps beat seven
complete ones.`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Steps and checklist items are a set.`}),` Use `,(0,c.jsx)(n.a,{href:`/?path=/docs/documentation-content-guidelines-2-voice-and-grammar--summary-docs#parallel-structure`,children:`parallel structure`}),`,
and let each body continue its heading rather than restate it.`]}),`
`]}),`
`,(0,c.jsxs)(n.p,{children:[(0,c.jsx)(n.strong,{children:`Length:`}),` 20 words or fewer per step, or 25 including a heading.`]}),`
`,(0,c.jsxs)(n.table,{children:[(0,c.jsx)(n.thead,{children:(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.th,{children:`Situation`}),(0,c.jsx)(n.th,{children:`Copy`})]})}),(0,c.jsxs)(n.tbody,{children:[(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:`Coach mark on a non-obvious control`}),(0,c.jsx)(n.td,{children:`"Changes here apply to every project in this folder."`})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:`Restating the label`}),(0,c.jsx)(n.td,{children:`❌ "Select Upload file to upload your file."`})]})]})]}),`
`,(0,c.jsx)(n.p,{children:(0,c.jsx)(n.strong,{children:`Don't:`})}),`
`,(0,c.jsxs)(n.ul,{children:[`
`,(0,c.jsx)(n.li,{children:`Narrate the interface back to the person.`}),`
`,(0,c.jsx)(n.li,{children:`Write a tour step for something discoverable in one click.`}),`
`,(0,c.jsx)(n.li,{children:`Use exclamation points to manufacture enthusiasm for a setup task.`}),`
`]}),`
`,(0,c.jsx)(n.h2,{id:`search-and-filter`,children:`Search and filter`}),`
`,(0,c.jsxs)(n.p,{children:[`Components: `,(0,c.jsx)(n.a,{href:`/?path=/docs/components-inputfield--summary-docs`,children:`InputField`}),`, `,(0,c.jsx)(n.a,{href:`/?path=/docs/components-select--summary-docs`,children:`Select`}),`,
`,(0,c.jsx)(n.a,{href:`/?path=/docs/components-selectionchip--summary-docs`,children:`SelectionChip`})]}),`
`,(0,c.jsxs)(n.ul,{children:[`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Search placeholder:`}),` name the scope, not the action. "Search projects," not "Search" or "Type to search." The
6-word placeholder ceiling applies.`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`No results isn't an empty state.`}),` Say what was searched and offer a way back: "No projects match 'budget.'
Clear filters to see all 24." Never a bare "No results found."`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Suggest a fix only when there's a likely cause,`}),` such as active filters. With several filters active, name them:
"No projects match your filters. Try adjusting the owner, date, or status filters."`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Filter labels`}),` name the dimension, not the verb: "Status," "Owner," "Last updated," not "Filter by
status."`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Applied-filter chips`}),` show the value, not the field and value, when the field is already visible: "Active," not "Status: Active."`]}),`
`]}),`
`,(0,c.jsxs)(n.p,{children:[(0,c.jsx)(n.strong,{children:`Length:`}),` no-results message 15 words or fewer, including the way back. Filter labels 3 words or fewer.`]}),`
`,(0,c.jsxs)(n.table,{children:[(0,c.jsx)(n.thead,{children:(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.th,{children:`Situation`}),(0,c.jsx)(n.th,{children:`Copy`})]})}),(0,c.jsxs)(n.tbody,{children:[(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:`Search placeholder`}),(0,c.jsx)(n.td,{children:`"Search projects"`})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:`No matches, filters applied`}),(0,c.jsx)(n.td,{children:`"No projects match 'budget.' Clear filters to see all 24."`})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:`No matches, nothing to clear`}),(0,c.jsx)(n.td,{children:`"No projects match 'budget.'"`})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:`Filter label`}),(0,c.jsx)(n.td,{children:`"Owner"`})]})]})]}),`
`,(0,c.jsx)(n.p,{children:(0,c.jsx)(n.strong,{children:`Don't:`})}),`
`,(0,c.jsxs)(n.ul,{children:[`
`,(0,c.jsx)(n.li,{children:`Write "No results found." It says nothing about what was searched or what to do next.`}),`
`,(0,c.jsx)(n.li,{children:`Reuse empty-state copy for no results. The way back is different.`}),`
`]}),`
`,(0,c.jsx)(n.h2,{id:`banners-and-alerts`,children:`Banners and alerts`}),`
`,(0,c.jsxs)(n.p,{children:[`Components: `,(0,c.jsx)(n.a,{href:`/?path=/docs/components-pagenotification--summary-docs`,children:`PageNotification`}),`,
`,(0,c.jsx)(n.a,{href:`/?path=/docs/components-appnotification--summary-docs`,children:`AppNotification`}),`,
`,(0,c.jsx)(n.a,{href:`/?path=/docs/components-inlinenotification--summary-docs`,children:`InlineNotification`})]}),`
`,(0,c.jsx)(n.p,{children:(0,c.jsx)(n.strong,{children:`When to use one:`})}),`
`,(0,c.jsxs)(n.ul,{children:[`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Page-wide banner:`}),` something that affects the whole product and stays true for a while, like maintenance, a
policy change, or a launch.`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Inline alert:`}),` something about this page, section, or form that stays true until the situation changes.`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Not a banner:`}),` confirming something that just happened is a `,(0,c.jsx)(n.a,{href:`#toasts`,children:`toast`}),`. A problem with one field is a
`,(0,c.jsx)(n.a,{href:`#error-messages`,children:`field error`}),`. Something that needs a decision is a `,(0,c.jsx)(n.a,{href:`#modals`,children:`modal`}),`. Something that happened while
someone was away is a `,(0,c.jsx)(n.a,{href:`#notifications`,children:`notification`}),`.`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Errors:`}),` a problem with the whole submission (the save failed) gets a critical alert at the top of the form. A
problem with one field goes on that field. Never show both for the same problem.`]}),`
`]}),`
`,(0,c.jsxs)(n.p,{children:[(0,c.jsx)(n.strong,{children:`Pick the status by meaning, then say it in words.`}),` The words carry the severity on their own, never the color
alone.`]}),`
`,(0,c.jsxs)(n.table,{children:[(0,c.jsx)(n.thead,{children:(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.th,{children:(0,c.jsx)(n.code,{children:`status`})}),(0,c.jsx)(n.th,{children:`Use for`})]})}),(0,c.jsxs)(n.tbody,{children:[(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:(0,c.jsx)(n.code,{children:`informational`})}),(0,c.jsx)(n.td,{children:`Context people need, with nothing wrong`})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:(0,c.jsx)(n.code,{children:`warning`})}),(0,c.jsx)(n.td,{children:`Something will go wrong unless they act`})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:(0,c.jsx)(n.code,{children:`critical`})}),(0,c.jsx)(n.td,{children:`Something failed or is blocked now`})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:(0,c.jsx)(n.code,{children:`favorable`})}),(0,c.jsx)(n.td,{children:`A success that lasts, like "Account connected"`})]})]})]}),`
`,(0,c.jsx)(n.p,{children:(0,c.jsx)(n.strong,{children:`Structure:`})}),`
`,(0,c.jsxs)(n.ul,{children:[`
`,(0,c.jsx)(n.li,{children:`Lead with what's happening and what it means for them, then what to do.`}),`
`,(0,c.jsx)(n.li,{children:`With a title and a body, the body adds only what the title can't carry.`}),`
`,(0,c.jsx)(n.li,{children:`Titles take no end punctuation ("Query failed"). If the title needs to be a full sentence, it belongs in the body.`}),`
`,(0,c.jsx)(n.li,{children:`No exclamation points, including on favorable alerts. Those states last, so they're routine.`}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Length:`}),` aim for 25 words or fewer, title and body together. 3 sentences is the hard limit. Anything longer
belongs on the page or in docs, with the alert linking to it.`]}),`
`]}),`
`,(0,c.jsx)(n.p,{children:(0,c.jsx)(n.strong,{children:`Links and actions:`})}),`
`,(0,c.jsxs)(n.ul,{children:[`
`,(0,c.jsx)(n.li,{children:`At most one action.`}),`
`,(0,c.jsx)(n.li,{children:`Link the words that say what people will get: "Sharing opens in Fall 2026. See which plans include it." with "See which plans include it" as the link.`}),`
`,(0,c.jsx)(n.li,{children:`Avoid a bare "Learn more." Link the relevant phrase instead, so people know what they'll get before they select it.`}),`
`]}),`
`,(0,c.jsx)(n.p,{children:(0,c.jsx)(n.strong,{children:`Time:`})}),`
`,(0,c.jsxs)(n.ul,{children:[`
`,(0,c.jsx)(n.li,{children:`Use a real date when you know it ("Oct 15, 2026"), not "soon." If you only know the season, "Fall 2026" is fine.
Don't invent a date.`}),`
`,(0,c.jsx)(n.li,{children:`A time-limited banner (maintenance, a deadline) names the date and time it applies to.`}),`
`]}),`
`,(0,c.jsx)(n.p,{children:(0,c.jsx)(n.strong,{children:`Dismissal:`})}),`
`,(0,c.jsxs)(n.ul,{children:[`
`,(0,c.jsx)(n.li,{children:`Critical alerts stay until the problem is fixed. Never make people dismiss an error.`}),`
`,(0,c.jsx)(n.li,{children:`A dismissible banner can't be the only place for information people need later. Repeat it where it's needed.`}),`
`]}),`
`,(0,c.jsxs)(n.p,{children:[(0,c.jsx)(n.strong,{children:`One at a time:`}),` at most one banner per area. If two compete, show the more severe one, or combine them. No upsells
or marketing in banners.`]}),`
`,(0,c.jsxs)(n.table,{children:[(0,c.jsx)(n.thead,{children:(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.th,{children:`Instead of`}),(0,c.jsx)(n.th,{children:`Write`})]})}),(0,c.jsxs)(n.tbody,{children:[(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:`"Double-check this information before continuing. Changes require contacting support."`}),(0,c.jsx)(n.td,{children:`"Check these details before you continue. To change them later, contact support."`})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:`"We couldn't save your project. Please try again."`}),(0,c.jsx)(n.td,{children:`"We couldn't save your project. Try again."`})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:`"Invalid request."`}),(0,c.jsx)(n.td,{children:`Name what was wrong. If the cause is unknown: "We couldn't create your project. Try again."`})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:`"Availability and functionality vary by plan and settings."`}),(0,c.jsx)(n.td,{children:`Say which plans or settings. If you don't know, ask.`})]}),(0,c.jsxs)(n.tr,{children:[(0,c.jsx)(n.td,{children:`"Sharing opens in Fall 2026. Learn more"`}),(0,c.jsx)(n.td,{children:`"Sharing opens in Fall 2026. See which plans include it." (linked phrase)`})]})]})]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?(0,c.jsx)(n,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=n(),r(),a()})))()}l();export{s as default};