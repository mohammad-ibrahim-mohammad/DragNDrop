import { ProjectStatus } from "../models/project";
import { Project } from "../models/project";

type Listener<T> = (items: T[]) => void;
class State<T> {
  protected listeners: Listener<T>[] = [];

  addListener(listener: Listener<T>) {
    this.listeners.push(listener);
  }
}
class ProjectState extends State<Project> {
  private projects: Project[] = [];
  private static instance: ProjectState;

  private constructor() {
    super();
  }

  static getInstance() {
    if (this.instance) {
      return this.instance;
    }
    this.instance = new ProjectState();
    return this.instance;
  }
  get getInstanse() {
    return this.projects;
  }

  addProject(title: string, description: string, people: number) {
    const newProject = new Project(
      `${Date.now()}-${Math.random()}-project`,
      title,
      description,
      people,
      ProjectStatus.Active,
      1,
    );

    this.projects.push(newProject);
    console.log(newProject);

    this.updateListeners();
  }

  moveProject(projectId: string, newStatus: ProjectStatus) {
    const project = this.projects.find((prj) => prj.id === projectId);
    if (project && project.status !== newStatus) {
      project.status = newStatus;
      this.updateListeners();
    }
  }

  private updateListeners() {
    for (const listenerFn of this.listeners) {
      listenerFn(this.projects.slice());
    }
    // this.listeners.forEach((listenerFn) => {
    //   listenerFn(this.projects);
    // });
  }

  increaseQuantity(id: string) {
    const project = this.projects.find((prj) => prj.id === id);

    if (project) {
      project.quantity += 1;
      this.updateListeners();
    }
  }
  decreaseQuantity(id: string) {
    const project = this.projects.find((prj) => prj.id === id);

    if (!project) return;

    if (project) {
      if (project.quantity === 1) {
        this.projects = this.projects.filter((prj) => prj.id !== project.id);
      } else {
        project.quantity -= 1;
      }
      this.updateListeners();
    }
  }
}
console.log("Running state file...");
export const projectState = ProjectState.getInstance();
