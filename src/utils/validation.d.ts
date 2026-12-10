export interface Validatable {
    value: string | number;
    required?: boolean;
    minLength?: number;
    maxLength?: number;
    min?: number;
    max?: number;
}
export declare function validate(validatableInput: Validatable): boolean;
//# sourceMappingURL=validation.d.ts.map