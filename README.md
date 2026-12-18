# Custom Font Family and Font Size dropdowns in the Angular Document Editor

This sample replaces the built-in Font Family and Font Size dropdowns in the Home tab of the Syncfusion Angular Document Editor ribbon. The custom dropdowns handle fonts that are not in your predefined lists, and selections that mix several fonts or sizes.

## What the sample does

- Starts the Document Editor in Ribbon mode with Calibri 11 as the default format.
- Hides the built-in Font Family and Font Size dropdowns with `ribbon.showItems`.
- Adds two custom dropdowns to the Font group of the Home tab with `ribbon.addItem`. They sit in the same place as the built-in ones.
- Updates both dropdowns each time the selection changes.

## What the dropdowns show

Each dropdown is checked on its own, using the selection's character format.

| Selection | Dropdown shows |
|---|---|
| Value is in the predefined list | That value |
| Value is not in the list, for example Papyrus or 13 pt | `Custom` |
| Several values in the selection (font family `null` or `undefined`, font size `0`) | Blank |

For example, text in Papyrus 13 pt shows `Custom` in both dropdowns. The text stays Papyrus 13 pt.

## When formatting changes

The sample changes the document only when a user picks a predefined value, such as Verdana or 12.

- Picking `Custom` does nothing to the text.
- Showing `Custom` or a blank value after a selection change does nothing to the text.
- Unlisted formatting is never replaced by the default, so it survives paste, save and reopen.

The code tells a user pick from an automatic update with two checks: the `isInteracted` flag on the dropdown `change` event, and a flag that is set while the selection handler updates the dropdowns.

After a user picks `Custom`, the dropdown keeps showing `Custom` until the selection changes. This is intended.

## Change the predefined lists

Edit these properties in [src/app/app.ts](src/app/app.ts). `Custom` is always added to the end of each list.

```ts
fontFamilies: string[] = ['Calibri', 'Verdana', 'Times New Roman'];
fontSizes: number[] = [10, 11, 12, 14];
```

## Where the dropdowns are inserted

The dropdowns are inserted before the Grow Font button, using its item ID. A numeric index puts them in the wrong row after you switch between the Simplified and Classic layouts.

## Run the sample

```bash
npm install
npm start
```

Open the address that `npm start` prints. The sample uses Syncfusion Document Editor 34.2.8 and Angular 21. The Document Editor needs a Syncfusion license key for production use.
