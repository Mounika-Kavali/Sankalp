/* eslint-disable @typescript-eslint/no-explicit-any */
import dayjs from "dayjs";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { stripHtmlTags } from "../commonUtils";

export const objectiveSchema = z.object({
  objectiveName: z
    .string()
    .min(1, { message: "Title is required!" })
    .min(10, { message: "Length is too short!" })
    .max(1000, { message: "Length exceeded!" })
    .transform((val) => val.trim()),
  planOfAction: z
    .string()
    .min(1, { message: "Plan of Action is required!" })
    .max(5000, { message: "Length exceeded!" })
    .transform((val) => val.trim())
    .optional(),
  successCriteria: z
    .string()
    .min(1, { message: "Success Criteria is required!" })
    .min(20, { message: "Length is too short!" })
    .max(5000, { message: "Length exceeded!" })
    .transform((val) => val.trim()),
  prerequisites: z
    .string()
    .max(5000, { message: "Length exceeded!" })
    .transform((val) => val.trim())
    .optional(),
  targetCompletionDate: z
    .string()
    .regex(/^\d{2}-\d{2}-\d{4}$/, "Invalid date format! Use DD-MM-YYYY")
    .refine((date) => dayjs(date, "DD-MM-YYYY").isValid(), { message: "Invalid date!" })
    .refine((date) => dayjs(date, "DD-MM-YYYY").isAfter(dayjs().subtract(1, "day")), {
      message: "Target Completion Date must be in the future!"
    })
});

export const objSelfPerformanceEvalSchema = (hasAppraiseeComments = false) => z.object({
  achievementDate: z
    .string()
    .regex(/^\d{2}-\d{2}-\d{4}$/, "Invalid date format! Use DD-MM-YYYY")
    .refine((date) => !date || dayjs(date, "DD-MM-YYYY").isValid(), {
      message: "Invalid Achievement Date!"
    }),
  howDidYouAchieve: hasAppraiseeComments
    ? z.string().optional()
    : z
      .string()
      .refine((val) => stripHtmlTags(val).length > 0, {
        message: "How Did You Achieve is required!"
      })
      .refine((val) => stripHtmlTags(val).length >= 2, {
        message: "Length is too short!"
      })
      .refine((val) => stripHtmlTags(val).length <= 5000, {
        message: "Length exceeded!"
      }),
  whatWentWell: hasAppraiseeComments
    ? z.string().optional()
    : z
      .string()
      .refine((val) => stripHtmlTags(val).length > 0, {
        message: "What Went Well is required!"
      })
      .refine((val) => stripHtmlTags(val).length >= 2, {
        message: "Length is too short!"
      })
      .refine((val) => stripHtmlTags(val).length <= 5000, {
        message: "Length exceeded!"
      }),
  whatCouldHaveGoneBetter: hasAppraiseeComments
    ? z.string().optional()
    : z
      .string()
      .refine((val) => stripHtmlTags(val).length > 0, {
        message: "What Could Have Gone Better is required!"
      })
      .refine((val) => stripHtmlTags(val).length >= 2, {
        message: "Length is too short!"
      })
      .refine((val) => stripHtmlTags(val).length <= 5000, {
        message: "Length exceeded!"
      }),
  rating: z.enum(["5", "4", "3", "2", "1", "0"], {
    required_error: "Rating is required!",
    invalid_type_error: "Please select a rating."
  }),
  comments: hasAppraiseeComments ? z
    .string()
    .refine((val) => stripHtmlTags(val).length > 0, {
      message: "Comments are required!"
    })
    .refine((val) => stripHtmlTags(val).length >= 5, {
      message: "Length is too short!"
    })
    : z.string().optional()
});

export const objAppraiserPerformanceEvalSchema = z.object({
  appraiserComments: z
    .string()
    .refine((val) => stripHtmlTags(val).length > 0, {
      message: "Appraiser Comments are required!"
    })
    .refine((val) => stripHtmlTags(val).length >= 2, {
      message: "Length is too short!"
    }),
  appraiserRating: z.enum(["5", "4", "3", "2", "1", "0"], {
    required_error: "Appraiser Rating is required!",
    invalid_type_error: "Please select a rating."
  })
});

export type ObjectiveFormSchema = z.infer<typeof objectiveSchema>;

export type ObjSelfPerformanceEvalSchema = z.infer<
  ReturnType<typeof objSelfPerformanceEvalSchema>
>;
export type ObjAppraiserPerformanceEvalSchema = z.infer< typeof objAppraiserPerformanceEvalSchema>;

export const objFormResolvers: Record<number, any> = {
  5: (hasAppraiseeComments = false) => zodResolver(
    objSelfPerformanceEvalSchema(hasAppraiseeComments)
  ),
  6: zodResolver(objAppraiserPerformanceEvalSchema)
};
