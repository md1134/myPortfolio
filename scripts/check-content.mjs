// Lists what is still missing before launch. Run with: npm run check:content
import { existsSync } from "node:fs";
import { experienceToAdd } from "../content/profile.ts";
import { projects } from "../content/projects.ts";
import { site } from "../content/site.ts";

const missing = [];

if (!site.email) missing.push("Contact: professional email");
if (!site.linkedin) missing.push("Contact: LinkedIn URL");
if (!site.cv) missing.push("Contact: CV (public/cv.pdf, then set cv in content/site.ts)");

const files = [site.cv, site.photo, ...projects.flatMap((p) => p.screenshots.map((s) => s.src))];
for (const file of files.filter(Boolean)) {
  if (!existsSync(`public${file}`)) missing.push(`Broken file path: public${file} does not exist`);
}

for (const project of projects) {
  for (const item of project.toAdd) missing.push(`${project.name}: ${item}`);
}
for (const item of experienceToAdd) missing.push(`Experience: ${item}`);

console.log(
  missing.length ? `${missing.length} items to finish before launch:\n` : "Nothing listed.",
);
for (const item of missing) console.log(`  - ${item}`);
console.log("\nRemove an item from its toAdd list once you have dealt with it.");
