import { defineCollection, z } from "astro:content";

// Jogi dokumentumok sémája
const jogiCollection = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    version: z.string(),
    date: z.string(), // Formátum: ÉYYY-MM-DD
    dateexp: z.string(), // Formátum: ÉYYY-MM-DD
    pdf: z.string().optional(),
    status: z.enum(["current", "archived"]), // Csak ez a két érték lehet
    order: z.number().optional(), // Ha kézzel is akarnád finomhangolni a sorrendet
  }),
});

// Projektek sémája (eredeti változatod)
const projectsCollection = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.string(),
    cover: z.string(),
    date: z.string().optional(),
    conceptLink: z.string().optional(),
    gallery: z.array(z.string()).optional(),
    seoTitle: z.string().optional(),
    seoDescription: z.string().optional(),
  }),
});

export const collections = {
  projects: projectsCollection,
  jogi: jogiCollection, // Itt regisztráljuk az új kollekciót
};