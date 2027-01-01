type ServiceStatus = "inDevelopment" | "planned";

export interface Service {
  /** Also the key of its texts, in `services.roles`. */
  id:
    | "gui"
    | "api"
    | "staticServer"
    | "websocket"
    | "webhook"
    | "integration"
    | "ai";
  /** Name of the repository, when it is already defined. */
  name?: string;
  /** Main technology, when it is already defined. */
  technology?: string;
  status: ServiceStatus;
}

export const countByStatus = (services: readonly Service[]) => {
  const count: Record<ServiceStatus, number> = { inDevelopment: 0, planned: 0 };
  services.forEach(({ status }) => {
    count[status] += 1;
  });
  return count;
};
