///<reference types="jquery"/>
interface JQueryStatic {
    validator: any;
    reject(options: Object): any;
    urlParam(str: any): any;
    ajax(obj: any);
}

interface JQuery {
    collapse(options: Object): any;
    dataItem(elem: JQuery): any;
    draggable: any;
    getKendoCalendar(): any;
    gridster(options: Object): any;
    hide(duration?: number | string, easing?: any, complete?: any): JQuery;
    kendoAutoComplete(options?: Object): any;
    kendoButton(options: Object): any;
    kendoDatePicker(options: Object): any;
    kendoDateTimePicker(options: Object): any;
    kendoDialog(options?: Object): any;
    kendoEditor(options: Object): any;
    kendoGrid(options: any): any;
    kendoMaskedTextBox(options?: Object): any;
    kendoNotification(options?: Object): any;
    kendoNumericTextBox(options: Object): any;
    kendoSortable(options: Object): any;
    kendoSwitch(options: Object): any;
    kendoTimePicker(options: Object): any;
    kendoUpload(options: Object): any;
    kendoValidator(options?: Object): any;
    kendoWindow(options: Object): any;
    kendoDropDownList(options: Object): any;
    kendoDropDownTree(options: Object): any;
    kendoGrid(options: Object): any;
    kendoWindow(options: Object): any;
    kendoTreeView(options: Object): any;
    kendoMultiSelect(options: Object): any;
    kendoQRCode(options: Object): any;
    kendoBarcode(options: Object): any;
    kendoPanelBar(options: Object): any;
    kendoPager(options: Object): any;
    kendoColorPicker(options: Object): any;
    kendoDraggable(options: Object): any;
    kendoTooltip(options: Object): any;
    getEQTranslations: any;
    modal(options?: any): any;
    metisMenu(options: Object): any;
    reverse(): any;
    resizable(options: Object): any;
    show(duration?: number | string, easing?: any, complete?: any): JQuery;
    tab(options: Object): any;
    validate(): any;
    widgetInstance(options: any): any;
    packery(options: Object): any;
    EqfilterCustom(context: any, timezone: any, offset: any);
    urlParam(str: any): any;
    localizedContent: LocalizedContent; // check this
}

interface LocalizedContent {
    [key: string]: string; // Example: "Error": "Something went wrong"
    Error?: string;
}

interface Date {
    toGMTString(locales?: string | string[], options?: Intl.DateTimeFormatOptions): string;
}

 interface IApp {
    EQConfigSearch(serviceUrl, modelName, gridSelector, widget?: string, showQuerySaver?: boolean, filter?: Array<any>, sort?: Array<any>): void
}

interface Window {
    EQ: any;
    easyQuerySettings: any;
    EqGridSelector: any;
    eqIsPaging: any;
    eqObject: any;
    EqWidgetSelector: any;
    EqView: any;
    open(options: Object): any;
    open(obj1: any, obj2: any): any;
    open(obj1: any, obj2: any, obj3: any): any;
    //location: any;
    //document: any;
    close();
//    navigator: any;
//    matchMedia: any;
//    history: any;
}
