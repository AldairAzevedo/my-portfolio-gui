import packageJson from "../../../package.json";

/** Identity of the project. A project created from this template starts here. */
export const site = {
  name: "my-portfolio",
  owner: "Aldair Azevedo",
  version: packageJson.version,
  links: {
    github: "https://github.com/AldairAzevedo",
    linkedin: "https://www.linkedin.com/in/aldair-azevedo/",
  },
} as const;
