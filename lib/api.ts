// lib/api.ts
import { apiClient } from "./api-client"
import { ApiClient, ApiClient_Singleton } from "./api-client"

// ✅ صدّر apiClient كـ named export
export { ApiClient, ApiClient_Singleton, apiClient }  

// ✅ صدّر الباقي
export * from "./api-types"
export * from "./hooks/use-api"

// ✅ كمان خليه default عشان اللي عايز يستورده كـ default
export default apiClient