import { z } from "zod"

export const customerStatusEnum = z.enum(["active", "inactive", "lead", "prospect", "churned"])
export const customerPriorityEnum = z.enum(["vip", "regular", "new"])

export const customerSchema = z.object({
  id: z.string(),
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().optional(),
  company: z.string().optional(),
  status: customerStatusEnum,
  priority: customerPriorityEnum,
  notes: z.string().optional(),
  createdAt: z.string().optional(),
})

export type CustomerStatus = z.infer<typeof customerStatusEnum>
export type CustomerPriority = z.infer<typeof customerPriorityEnum>
export type Customer = z.infer<typeof customerSchema>
