import { z } from "zod";

export const internalCommentSchema = (isRatingRequired: boolean) => z.object({
  comment: z.string().min(1, "Comment is required"),
  overallRating: isRatingRequired
    ? z.enum(["5", "4", "3", "2", "1", "0"], {
      required_error: "Rating is required!",
      invalid_type_error: "Please select a rating."
    })
    : z.enum(["5", "4", "3", "2", "1", "0"]).optional()
});

export type InternalCommentSchema = z.infer< ReturnType<typeof internalCommentSchema>>;
