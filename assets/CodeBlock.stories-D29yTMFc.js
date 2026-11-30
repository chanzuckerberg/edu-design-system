import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{r as t}from"./react-DYrPrLM4.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{n as r,t as i}from"./CodeBlock-NmzCyxwM.js";import{n as a,t as o}from"./IconProvider-B21XM39p.js";import{n as s,t as c}from"./semanticIconOverrides-DR0LTV8c.js";import{n as l,r as u}from"./modes-Ct0L9w7r.js";var d,f,p,m,h,g,_,v,y,b,x,S,C;function w(){return(w=e((()=>{t(),r(),s(),l(),a(),d=n(),{userEvent:f}=__STORYBOOK_MODULE_TEST__,p={title:`Components/CodeBlock`,component:i,tags:[`version:1.1.0`],parameters:{docs:{subtitle:`Component used to render a block of code for use alongside other components. Allows for copying code.`},a11y:{config:{rules:[{id:`color-contrast`,enabled:!1}]}}}},m={parameters:{chromatic:{modes:u}},args:{children:`This is the code block without any syntax highlighting applied`}},h={args:{language:`ts`,children:`/**
 * Sorts an array of numbers using the Bubble Sort algorithm.
 * @param arr - The array of numbers to be sorted.
 * @returns A new sorted array of numbers.
 */
export function bubbleSort(arr: number[]): number[] {
    // Create a shallow copy to keep the function pure and avoid mutating the input
    const sortedArray = [...arr];
    const n = sortedArray.length;
    let swapped: boolean;

    for (let i = 0; i < n - 1; i++) {
        swapped = false;

        // Inner loop shrinks because the largest elements "bubble" to the end
        for (let j = 0; j < n - 1 - i; j++) {
            if (sortedArray[j] > sortedArray[j + 1]) {
                // Swap elements using destructuring assignment
                [sortedArray[j], sortedArray[j + 1]] = [sortedArray[j + 1], sortedArray[j]];
                swapped = true;
            }
        }

        // Optimization: If no elements were swapped, the array is already sorted
        if (!swapped) {
            break;
        }
    }

    return sortedArray;
}
`}},h.storyName=`TypeScript`,g={args:{...h.args,copyStyle:`icon`},play:async()=>{await f.tab()}},g.storyName=`TypeScript With Copy Icon`,_={args:{...h.args,copyStyle:`text`},play:async()=>{await f.tab()}},_.storyName=`TypeScript With Copy Text`,v={args:{children:`$ curl -X GET 'http://api.example.org/v1/testapikey' -H 'apikey: my_key'`,language:`bash`,className:`w-[350px]`,copyStyle:`icon`},tags:[`code-only`],play:async()=>{await f.tab()}},y={args:{...m.args,copyStyle:`icon`},play:async()=>{await f.tab()}},b={args:{language:`python`,children:`"""
Sorts an array of numbers using the Bubble Sort Algorithm.
* @param arr - the array of numbers to be sorted.
* @returns A new sorted array of numbers
"""
def bubble_sort(arr):
  n = len(arr)
  for i in range(n - 1):
      for j in range(n - i - 1):
          if arr[j] > arr[j + 1]:
              arr[j], arr[j + 1] = arr[j + 1], arr[j]
return arr 
`}},x={args:{...g.args},decorators:[e=>(0,d.jsx)(o,{icons:c,children:e()})]},S={args:{...h.args,copyStyle:`icon`},decorators:[e=>(0,d.jsx)(`div`,{style:{colorScheme:`dark`},children:e()})]},C=[`Default`,`TypeScript`,`TypeScriptWithCopyIcon`,`TypeScriptWithCopyText`,`CurlExample`,`SingleLineWithCopyIcon`,`Python`,`WithProvidedIcons`,`DarkColorScheme`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  parameters: {
    chromatic: {
      modes: themeModes
    }
  },
  args: {
    children: 'This is the code block without any syntax highlighting applied'
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    language: 'ts',
    children: \`/**
 * Sorts an array of numbers using the Bubble Sort algorithm.
 * @param arr - The array of numbers to be sorted.
 * @returns A new sorted array of numbers.
 */
export function bubbleSort(arr: number[]): number[] {
    // Create a shallow copy to keep the function pure and avoid mutating the input
    const sortedArray = [...arr];
    const n = sortedArray.length;
    let swapped: boolean;

    for (let i = 0; i < n - 1; i++) {
        swapped = false;

        // Inner loop shrinks because the largest elements "bubble" to the end
        for (let j = 0; j < n - 1 - i; j++) {
            if (sortedArray[j] > sortedArray[j + 1]) {
                // Swap elements using destructuring assignment
                [sortedArray[j], sortedArray[j + 1]] = [sortedArray[j + 1], sortedArray[j]];
                swapped = true;
            }
        }

        // Optimization: If no elements were swapped, the array is already sorted
        if (!swapped) {
            break;
        }
    }

    return sortedArray;
}
\`
  }
}`,...h.parameters?.docs?.source},description:{story:`Many languages are supported, including TypeScript`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    ...TypeScript.args,
    copyStyle: 'icon'
  },
  play: async () => {
    await userEvent.tab();
  }
}`,...g.parameters?.docs?.source},description:{story:`You can enable a copy button to show as an icon for the code block. It will copy the contents of the code block to the clipboard.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    ...TypeScript.args,
    copyStyle: 'text'
  },
  play: async () => {
    await userEvent.tab();
  }
}`,..._.parameters?.docs?.source},description:{story:`The copy button can also use standardized text instead of just an icon. In all cases, an accessible text marks the button to screen readers.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    children: \`$ curl -X GET 'http://api.example.org/v1/testapikey' -H 'apikey: my_key'\`,
    language: 'bash',
    className: 'w-[350px]',
    copyStyle: 'icon'
  },
  tags: ['code-only'],
  play: async () => {
    await userEvent.tab();
  }
}`,...v.parameters?.docs?.source},description:{story:`When using smaller code examples, you may resize the horizontal space of the container.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    copyStyle: 'icon'
  },
  play: async () => {
    await userEvent.tab();
  }
}`,...y.parameters?.docs?.source},description:{story:`The copy button fits within a single-line code block.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    language: 'python',
    children: \`"""
Sorts an array of numbers using the Bubble Sort Algorithm.
* @param arr - the array of numbers to be sorted.
* @returns A new sorted array of numbers
"""
def bubble_sort(arr):
  n = len(arr)
  for i in range(n - 1):
      for j in range(n - i - 1):
          if arr[j] > arr[j + 1]:
              arr[j], arr[j + 1] = arr[j + 1], arr[j]
return arr 
\`
  }
}`,...b.parameters?.docs?.source},description:{story:`Python is also supported.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    ...TypeScriptWithCopyIcon.args
  },
  decorators: [Story => <IconProvider icons={alternativeSemanticIcons}>{Story()}</IconProvider>]
}`,...x.parameters?.docs?.source},description:{story:`The copy affordance comes from \`IconProvider\`, so a block's copy button carries the same
mark as every other copy button in the app.

The checkmark shown for three seconds after a copy is not part of that. It is a transient
confirmation rather than a role, so it stays a checkmark whatever the provider says.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    ...TypeScript.args,
    copyStyle: 'icon'
  },
  decorators: [Story => <div style={{
    colorScheme: 'dark'
  }}>{Story()}</div>]
}`,...S.parameters?.docs?.source},description:{story:'The block follows the page color scheme. With `<html data-theme="dark">`, or an operating\nsystem dark preference when no `data-theme` is set, each `light-dark()` color in the Prism\ntheme resolves to its dark value, which mirrors the light one across the tier-1 scale.',...S.parameters?.docs?.description}}}})))()}w();export{v as CurlExample,S as DarkColorScheme,m as Default,b as Python,y as SingleLineWithCopyIcon,h as TypeScript,g as TypeScriptWithCopyIcon,_ as TypeScriptWithCopyText,x as WithProvidedIcons,C as __namedExportsOrder,p as default};