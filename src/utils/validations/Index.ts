import {
  z, ZodObject, ZodRawShape
} from "zod";

export const castToValOrNull = <T extends Parameters<typeof z.preprocess>[1]>(
  schema: T
) => z.preprocess((val) => {
    if (typeof val === "string") {
      const trimmedVal = val.trim();
      return trimmedVal.length > 0 ? trimmedVal : "";
    }
    return val;
  }, schema);

export const getSchemaOptions = (schema: ZodObject<ZodRawShape>) => {
  const options: { [key: string]: { value: string; label: string }[] } = {};

  // Iterate over the schema shape keys
  Object.keys(schema.shape).forEach((key) => {
    const field = schema.shape[key];
    if (field?._def?.schema?._def) {
      const { innerType } = field._def.schema._def;
      if (innerType && innerType.options !== undefined) {
        const rawOptions: string[] = Object.values(innerType.options);
        options[key] = rawOptions.map((option) => ({
          value: option,
          label: option
        }));
      }
    }
  });

  return { options };
};

export const Regexp = {
  isAlphaNumeric: (value: string) => /^[a-zA-Z0-9\s]+$/.test(value),
  isNumeric: (value: string) => /^[0-9]{10}$/.test(value),
  isValidDate: (value: string) => /^\d{4}-\d{2}-\d{2}$/.test(value)
};
