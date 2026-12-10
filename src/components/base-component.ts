export default abstract class Component<
  T extends HTMLElement,
  U extends HTMLElement,
> {
  template: HTMLTemplateElement;
  hostElement: T;
  element: U;

  constructor(
    templateId: string,
    hostElementId: string,
    insertAtStart: boolean,
    elementId?: string,
  ) {
    this.template = <HTMLTemplateElement>document.getElementById(templateId)!;
    this.hostElement = <T>document.getElementById(hostElementId)!;

    const importedNode = document.importNode(this.template.content, true);
    this.element = <U>importedNode.firstElementChild;
    if (elementId) this.element.id = elementId;

    this.attach(insertAtStart);
  }

  abstract configure?(): void;

  abstract renderContent(): void;

  private attach(insertAtStart: boolean) {
    this.hostElement.insertAdjacentElement(
      insertAtStart ? "afterbegin" : "beforeend",
      this.element,
    );
  }
}
