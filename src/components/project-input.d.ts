import Component from "./base-component";
export declare class ProjectInput extends Component<HTMLDivElement, HTMLFormElement> {
    titleInputElement: HTMLInputElement;
    descriptionInputElement: HTMLInputElement;
    peopleInputElement: HTMLInputElement;
    constructor();
    configure(): void;
    renderContent(): void;
    private gatherUserInputs;
    submitForm(event: Event): void;
}
//# sourceMappingURL=project-input.d.ts.map