import { z } from "zod";

export type UserRole = "employee" | "manager";

export const oneOnOneQuesSchema = (role: UserRole) => z.object({
  questions: z.array(
    z.object({
      empEventResponseId: z.string().min(1, "Response ID is required"),
      empNotes: role === "employee"
        ? z.string().min(1, "Employee notes are required").max(3000, "Employee notes must be less than 3000 characters")
        : z.string().optional()
    })
  ),
  employeeFeedback: role === "employee"
    ? z.string().min(1, "Employee feedback is required").max(3000, "Employee feedback must be less than 3000 characters")
    : z.string().optional().refine(
      (val) => !val || val.length <= 2000,
      { message: "Employee feedback must be less than 2000 characters" }
    ),
  managerFeedback: role === "manager"
    ? z.string().min(1, "Manager feedback is required").max(3000, "Manager feedback must be less than 3000 characters")
    : z.string().optional().refine(
      (val) => !val || val.length <= 2000,
      { message: "Manager feedback must be less than 2000 characters" }
    )
});

export type OneOnOneQuesSchema = z.infer<ReturnType<typeof oneOnOneQuesSchema>>;
