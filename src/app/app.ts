import { Component, ViewChild } from '@angular/core';
import {
  DocumentEditorContainerModule,
  DocumentEditorContainerComponent,
  ToolbarService,
  RibbonService
} from '@syncfusion/ej2-angular-documenteditor';

const CUSTOM = 'Custom';
const FONT_FAMILY_ID = 'custom_font_family';
const FONT_SIZE_ID = 'custom_font_size';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [DocumentEditorContainerModule],
  providers: [ToolbarService, RibbonService],
  template: `
    <!-- Use the following service URL only for demo purposes -->
    <ejs-documenteditorcontainer
      #container
      serviceUrl="https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/"
      height="600px"
      style="display: block"
      [enableToolbar]="true"
      toolbarMode="Ribbon"
      (created)="onCreated()"
      (selectionChange)="onSelectionChange()">
    </ejs-documenteditorcontainer>
  `
})
export class App {
  @ViewChild('container') container!: DocumentEditorContainerComponent;

  // Configurable predefined lists. 'Custom' is always appended.
  fontFamilies: string[] = ['Calibri', 'Arial', 'Times New Roman'];
  fontSizes: number[] = [10, 11, 12, 14];

  // True while dropdowns are updated from the selection, so no formatting is applied.
  private updatingProgrammatically = false;

  onCreated(): void {
    const container = this.container;
    container.documentEditor.setDefaultCharacterFormat({ fontFamily: 'Calibri', fontSize: 11 });

    // Hide only the built-in Font Family and Font Size dropdowns of the Font group.
    container.ribbon.showItems({ tabId: 'Home', groupIndex: 2, itemIndexes: [0, 1] }, false);

    const group = { tabId: 'Home', index: 2 };
    container.ribbon.addItem(group, {
      id: FONT_FAMILY_ID,
      type: 'ComboBox',
      comboBoxSettings: {
        dataSource: [...this.fontFamilies, CUSTOM],
        value: 'Calibri',
        width: '150px',
        allowFiltering: false,
        change: (args: any) => this.onFontFamilyChange(args)
      }
    }, 0);
    container.ribbon.addItem(group, {
      id: FONT_SIZE_ID,
      type: 'ComboBox',
      comboBoxSettings: {
        dataSource: [...this.fontSizes.map(String), CUSTOM],
        value: '11',
        width: '80px',
        allowFiltering: false,
        change: (args: any) => this.onFontSizeChange(args)
      }
    }, 1);
  }

  onSelectionChange(): void {
    const format = this.container.documentEditor.selection?.characterFormat;
    if (!format) {
      return;
    }
    const family = format.fontFamily;
    const size = format.fontSize;

    this.updatingProgrammatically = true;
    try {
      // Mixed: family undefined / size 0 -> blank. Unlisted -> Custom.
      this.setDropdown(FONT_FAMILY_ID,
        family === undefined || family === null ? null :
        this.fontFamilies.includes(family) ? family : CUSTOM);
      this.setDropdown(FONT_SIZE_ID,
        !size ? null :
        this.fontSizes.includes(size) ? String(size) : CUSTOM);
    } finally {
      this.updatingProgrammatically = false;
    }
  }

  private setDropdown(id: string, value: string | null): void {
    const element = document.getElementById(id) as any;
    const combo = element?.ej2_instances?.[0];
    if (combo && combo.value !== value) {
      combo.value = value;
    }
  }

  private onFontFamilyChange(args: any): void {
    if (this.updatingProgrammatically || !args.isInteracted) {
      return;
    }
    const value = args.value as string | null;
    if (value && value !== CUSTOM && this.fontFamilies.includes(value)) {
      this.container.documentEditor.selection.characterFormat.fontFamily = value;
    }
    this.container.documentEditor.focusIn();
  }

  private onFontSizeChange(args: any): void {
    if (this.updatingProgrammatically || !args.isInteracted) {
      return;
    }
    const size = Number(args.value);
    if (args.value !== CUSTOM && this.fontSizes.includes(size)) {
      this.container.documentEditor.selection.characterFormat.fontSize = size;
    }
    this.container.documentEditor.focusIn();
  }
}
