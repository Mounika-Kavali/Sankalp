/* eslint-disable @typescript-eslint/no-explicit-any */
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { stripHtmlTags } from "../commonUtils";

export const competencySchema = z.object({
  proficiency: z
    .string()
    .min(1, { message: "Proficiency is required!" })
    .optional()
});

export const comSelfPerformanceEvalSchema = z.object({
  rating: z.enum(["5", "4", "3", "2", "1", "0"], {
    required_error: "Rating is required!",
    invalid_type_error: "Please select a rating."
  }),
  comments: z
    .string()
    .refine((val) => stripHtmlTags(val).length > 0, {
      message: "Comments are required!"
    })
    .refine((val) => stripHtmlTags(val).length >= 5, {
      message: "Length is too short!"
    })
});

export const comAppraiserPerformanceEvalSchema = z.object({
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

export type CompetencyFormSchema = z.infer<typeof competencySchema>;

export type ComSelfPerformanceEvalSchema = z.infer< typeof comSelfPerformanceEvalSchema>;
export type ComAppraiserPerformanceEvalSchema = z.infer< typeof comAppraiserPerformanceEvalSchema>;

export const comFormResolvers: Record<number, any> = {
  5: zodResolver(comSelfPerformanceEvalSchema),
  6: zodResolver(comAppraiserPerformanceEvalSchema)
};
