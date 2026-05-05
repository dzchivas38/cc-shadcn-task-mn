import { getFirestoreCollection } from "@/lib/firebase/firestore-query"
import { customerMockData } from "./customer-mock-data"
import type { Customer } from "./types/customer-types"

export async function getCustomers(): Promise<Customer[]> {
  return getFirestoreCollection<Customer>("customers", customerMockData)
}

export function getCustomerStats(customers: Customer[]) {
  const total = customers.length

  return {
    total,
    active: customers.filter((c) => c.status === "active").length,
    prospects: customers.filter((c) => c.status === "prospect").length,
    leads: customers.filter((c) => c.status === "lead").length,
    vip: customers.filter((c) => c.priority === "vip").length,
    churned: customers.filter((c) => c.status === "churned").length,
  }
}
