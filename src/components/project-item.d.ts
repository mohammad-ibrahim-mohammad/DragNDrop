import Component from "./base-component";
import { Project } from "../models/project";
import { type Draggable } from "../models/drag-drop";
export declare class ProjectItem extends Component<HTMLUListElement, HTMLLIElement> implements Draggable {
    private project;
    get persons(): string;
    constructor(hostId: string, project: Project);
    dragStartHandler(event: DragEvent): void;
    dragEndHandler(_: DragEvent): void;
    configure(): void;
    handleIncreaseQuantity(): void;
    handleDecreaseQuantity(): void;
    renderContent(): void;
}
//# sourceMappingURL=project-item.d.ts.map