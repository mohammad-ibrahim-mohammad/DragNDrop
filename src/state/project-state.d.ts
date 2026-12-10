import { ProjectStatus } from "../models/project";
import { Project } from "../models/project";
type Listener<T> = (items: T[]) => void;
declare class State<T> {
    protected listeners: Listener<T>[];
    addListener(listener: Listener<T>): void;
}
declare class ProjectState extends State<Project> {
    private projects;
    private static instance;
    private constructor();
    static getInstance(): ProjectState;
    get getInstanse(): Project[];
    addProject(title: string, description: string, people: number): void;
    moveProject(projectId: string, newStatus: ProjectStatus): void;
    private updateListeners;
    increaseQuantity(id: string): void;
    decreaseQuantity(id: string): void;
}
export declare const projectState: ProjectState;
export {};
//# sourceMappingURL=project-state.d.ts.map