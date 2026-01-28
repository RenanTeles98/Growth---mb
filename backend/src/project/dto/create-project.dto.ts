import { z } from 'zod';

export const CreateProjectSchema = z.object({
    name: z.string().min(3, "Nome deve ter no mínimo 3 caracteres"),
    businessType: z.enum(["local", "ecommerce", "services", "b2b", "infoproduct", "other"]).optional(),
    segment: z.string().optional(),
    companyName: z.string().optional(),
    website: z.string().url("URL inválida").optional().or(z.literal("")),
    city: z.string().optional(),
    salesModel: z.enum(["presencial", "online", "hibrido"]).optional(),
    acquisitionChannels: z.array(z.string()).default([]),
    engagementChannels: z.array(z.string()).default([]),
    conversionChannels: z.array(z.string()).default([]),
    goalNext3Months: z.string().optional(),
    mainChannel: z.string().optional(),
    onboardingCompleted: z.boolean().default(false),
    onboardingStep: z.number().int().min(0).max(8).default(0)
});

export type CreateProjectDto = z.infer<typeof CreateProjectSchema>;
