import { TemplateData, ReviewTemplate } from "@/lib/review-templates-schema";

/**
 * Maps template data from a source template to a target template.
 * Fields are matched by ID (exact match).
 * Only fields that exist in both templates are migrated.
 */
export function mapTemplateData(
  sourceData: TemplateData,
  sourceTemplate: ReviewTemplate,
  targetTemplate: ReviewTemplate
): TemplateData {
  const result: TemplateData = {};

  // Map fields by ID (exact match)
  for (const targetField of targetTemplate.fields) {
    if (sourceData[targetField.id] !== undefined) {
      result[targetField.id] = sourceData[targetField.id];
    }
  }

  return result;
}
