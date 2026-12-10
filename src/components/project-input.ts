import Component from "./base-component";
import { validate } from "../utils/validation";
import { autobind } from "../decorators/autobind";
import { projectState } from "../state/project-state";

export class ProjectInput extends Component<HTMLDivElement, HTMLFormElement> {
  titleInputElement: HTMLInputElement;
  descriptionInputElement: HTMLInputElement;
  peopleInputElement: HTMLInputElement;

  constructor() {
    super("project-input", "app", true, "user-input");

    this.titleInputElement = this.element.querySelector(
      "#title",
    )! as HTMLInputElement;
    this.descriptionInputElement = this.element.querySelector(
      "#description",
    )! as HTMLInputElement;
    this.peopleInputElement = this.element.querySelector(
      "#people",
    )! as HTMLInputElement;

    this.configure();
  }

  configure() {
    this.element.addEventListener("submit", this.submitForm);
  }

  renderContent() {}

  private gatherUserInputs(): [string, string, number] | void {
    const title = this.titleInputElement.value;
    const description = this.descriptionInputElement.value;
    const people = this.peopleInputElement.value;

    const titleValidatable = {
      value: title,
      required: true,
    };
    const descriptionValidatable = {
      value: description,
      required: true,
      minLength: 5,
    };
    const peopleValidatable = {
      value: +people,
      required: true,
      min: 1,
      max: 5,
    };

    if (
      !validate(titleValidatable) ||
      !validate(descriptionValidatable) ||
      !validate(peopleValidatable)
    ) {
      alert("Invalid input. please try again!.");
      return;
    }

    return [title, description, +people];
  }

  /*
  When this decorator is applied:
  1. The getter is called whenever we access submitForm.
  2. Inside the getter, `this` refers to the current instance.
  3. We use bind(this) to ensure submitForm always uses
  the correct instance, even when passed as an event handler.
  
  get() => submitForm.bind(this)
  */
  @autobind
  submitForm(event: Event) {
    event.preventDefault();

    const userInputs = this.gatherUserInputs();
    if (Array.isArray(userInputs)) {
      const [title, description, people] = userInputs;
      projectState.addProject(title, description, people);
    }
  }
}
