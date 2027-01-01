import type { Service } from "./service";

/** Applications of my-portfolio. Update this list as each one evolves. */
export const services: readonly Service[] = [
  {
    id: "gui",
    name: "my-portfolio-gui",
    technology: "Next.js",
    status: "inDevelopment",
  },
  { id: "api", name: "my-portfolio-api", status: "planned" },
  { id: "staticServer", name: "my-portfolio-static-server", status: "planned" },
  { id: "websocket", status: "planned" },
  { id: "webhook", status: "planned" },
  { id: "integration", status: "planned" },
  { id: "ai", status: "planned" },
];
