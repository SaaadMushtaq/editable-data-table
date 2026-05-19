import type { Row } from "../types";

export function validate(colId: keyof Row, value: string): string {
  const trimmed = value.trim();

  if (trimmed === "") return "This field is required.";

  switch (colId) {
    case "email": {
      const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRe.test(trimmed)) return "Enter a valid email address.";
      break;
    }
    case "age": {
      const n = Number(trimmed);
      if (!Number.isInteger(n) || n < 1 || n > 120)
        return "Age must be a whole number between 1 and 120.";
      break;
    }
    case "salary": {
      const n = Number(trimmed);
      if (isNaN(n) || n <= 0) return "Salary must be greater than 0.";
      break;
    }
    case "joinDate": {
      if (!trimmed) return "Join date is required.";
      break;
    }
  }

  return "";
}

export function validateDraft(
  row: Row,
  draft: Partial<Record<keyof Row, string>>,
): Partial<Record<keyof Row, string>> {
  const errors: Partial<Record<keyof Row, string>> = {};

  const editableFields: (keyof Row)[] = [
    "name",
    "email",
    "department",
    "role",
    "salary",
    "age",
    "country",
    "joinDate",
    "status",
  ];

  for (const field of editableFields) {
    const value =
      draft[field] !== undefined
        ? String(draft[field])
        : String(row[field] ?? "");
    const error = validate(field, value);
    if (error) errors[field] = error;
  }

  return errors;
}
