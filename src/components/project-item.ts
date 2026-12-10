import Component from "./base-component";
import { Project } from "../models/project";
import { autobind } from "../decorators/autobind";
import { type Draggable } from "../models/drag-drop";
import { projectState } from "../state/project-state";

export class ProjectItem
  extends Component<HTMLUListElement, HTMLLIElement>
  implements Draggable
{
  private project: Project;

  get persons() {
    if (this.project.people > 1) return `${this.project.people} persons`;
    return `${this.project.people} person`;
  }
  constructor(hostId: string, project: Project) {
    super("single-project", hostId, false, project.id);
    this.project = project;

    this.configure();
    this.renderContent();
  }

  @autobind
  dragStartHandler(event: DragEvent) {
    event.dataTransfer!.setData("text/plain", this.project.id);
    event.dataTransfer!.effectAllowed = "move";
  }

  dragEndHandler(_: DragEvent) {
    console.log("Dragend");
  }

  configure(): void {
    this.element.addEventListener("dragstart", this.dragStartHandler);
    this.element.addEventListener("dragend", this.dragEndHandler);
  }
  @autobind
  handleIncreaseQuantity() {
    projectState.increaseQuantity(this.project.id);

    console.log(this.project);
  }
  @autobind
  handleDecreaseQuantity() {
    projectState.decreaseQuantity(this.project.id);

    console.log(this.project);
  }

  renderContent(): void {
    this.element.querySelector("h2")!.textContent = this.project.title;
    this.element.querySelector("h3")!.textContent = this.persons + " assigned";
    this.element.querySelector("p")!.textContent = this.project.description;
    this.element.querySelector("h4")!.textContent =
      `items: ${this.project.quantity}`;
    this.element
      .querySelector("#increase-btn")!
      .addEventListener("click", this.handleIncreaseQuantity);
    this.element
      .querySelector("#decrease-btn")!
      .addEventListener("click", this.handleDecreaseQuantity);
  }
}
