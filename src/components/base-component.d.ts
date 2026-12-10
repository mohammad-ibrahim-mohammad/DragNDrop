export default abstract class Component<T extends HTMLElement, U extends HTMLElement> {
    template: HTMLTemplateElement;
    hostElement: T;
    element: U;
    constructor(templateId: string, hostElementId: string, insertAtStart: boolean, elementId?: string);
    abstract configure?(): void;
    abstract renderContent(): void;
    private attach;
}
//# sourceMappingURL=base-component.d.ts.map