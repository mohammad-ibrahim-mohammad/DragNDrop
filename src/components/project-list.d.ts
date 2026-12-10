import Component from "./base-component";
import { type DragTarget } from "../models/drag-drop";
import { Project } from "../models/project";
export declare class ProjectList extends Component<HTMLDivElement, HTMLElement> implements DragTarget {
    private type;
    assignedProjects: Project[];
    constructor(type: "active" | "finished");
    dragOverHandler(event: DragEvent): void;
    dragLeaverHandler(event: DragEvent): void;
    dropHandler(event: DragEvent): void;
    configure(): void;
    renderContent(): void;
    private renderProjects;
}
//# sourceMappingURL=project-list.d.ts.map