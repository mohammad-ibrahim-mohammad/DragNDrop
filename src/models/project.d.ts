export declare enum ProjectStatus {
    Active = 0,
    Finished = 1
}
export declare class Project {
    id: string;
    title: string;
    description: string;
    people: number;
    status: ProjectStatus;
    quantity: number;
    constructor(id: string, title: string, description: string, people: number, status: ProjectStatus, quantity: number);
}
//# sourceMappingURL=project.d.ts.map