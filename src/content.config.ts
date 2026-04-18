import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const dogs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/dogs' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      callName: z.string(),
      sex: z.enum(['female', 'male']),
      birthDate: z.string(), // YYYY-MM-DD or 'TBD'
      color: z.string(),
      origin: z.string(),
      status: z.enum(['active', 'retired', 'puppy-from-us', 'memorial']).default('active'),
      titles: z.array(z.string()).default([]),
      sire: z.object({
        name: z.string(),
        link: z.string().optional(),
      }),
      dam: z.object({
        name: z.string(),
        link: z.string().optional(),
      }),
      health: z.object({
        hd: z.string().default('Информация по запросу'),
        ed: z.string().default('Информация по запросу'),
        eyes: z.string().default('Информация по запросу'),
        patella: z.string().default('Информация по запросу'),
        dna: z.string().default('Информация по запросу'),
      }).optional(),
      heroImage: image().optional(),
      heroPlaceholder: z.string().optional(),
      gallery: z.array(image()).optional(),
      shortBio: z.string(),
      featured: z.boolean().default(false),
      pedigreeDB: z.string().optional(),
      order: z.number().default(0),
    }),
});

const litters = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/litters' }),
  schema: ({ image }) =>
    z.object({
      slug: z.string().optional(),
      letter: z.string(), // I, II, A, B...
      year: z.number(),
      name: z.string().optional(), // optional poetic name like "Asahi-litter"
      birthDate: z.string(), // YYYY-MM-DD or 'TBD'
      damRef: z.string(), // slug of dog
      sire: z.object({
        name: z.string(),
        kennel: z.string().optional(),
        link: z.string().optional(),
      }),
      pups: z.array(
        z.object({
          callName: z.string().default('TBD'),
          sex: z.enum(['female', 'male']),
          color: z.string(),
          status: z.enum(['available', 'reserved', 'taken', 'kept']).default('available'),
          photo: image().optional(),
          notes: z.string().optional(),
        })
      ).default([]),
      heroImage: image().optional(),
      shortDescription: z.string(),
      status: z.enum(['planned', 'expected', 'born', 'available', 'completed']).default('planned'),
    }),
});

export const collections = { dogs, litters };
