export const STORAGE_KEY = "taskflow.tasks.v1";

export const CATEGORIES = ["Work", "Personal", "Study"];

export const STATUS_FILTERS = [
  {
    label: "All Tasks",
    value: "all",
  },
  {
    label: "Active",
    value: "active",
  },
  {
    label: "Completed",
    value: "completed",
  },
];

export const EMPTY_TASK_FORM = {
  title: "",
  description: "",
  category: "Work",
  dueDate: "",
};

export const MAX_TITLE_LENGTH = 100;
export const MAX_DESCRIPTION_LENGTH = 500;
