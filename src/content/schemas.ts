import { z } from 'zod';
export const schemas = {
  pages: {
    home: z.object({
      "hero": z.object({
        "eyebrow": z.string(),
        "name1": z.string(),
        "name2": z.string(),
        "subtitle": z.string(),
        "description": z.string(),
        "ctaPrimary": z.string(),
        "ctaSecondary": z.string(),
        "statusLabel": z.string(),
        "statusValue": z.string()
      }),
      "projects": z.object({
        "eyebrow": z.string(),
        "heading": z.string(),
        "viewAll": z.string(),
        "items": z.array(z.object({
          "id": z.string(),
          "title": z.string(),
          "description": z.string(),
          "tags": z.array(z.string()),
          "image": z.string()
        }))
      }),
      "skills": z.object({
        "eyebrow": z.string(),
        "items": z.array(z.object({
          "id": z.string(),
          "name": z.string()
        }))
      }),
      "cta": z.object({
        "eyebrow": z.string(),
        "heading": z.string(),
        "description": z.string(),
        "ctaPrimary": z.string(),
        "ctaSecondary": z.string()
      }),
      "stats": z.array(z.object({
        "id": z.string(),
        "value": z.string(),
        "label": z.string()
      }))
    }),
    about: z.object({
      "hero": z.object({
        "eyebrow": z.string(),
        "name": z.string(),
        "title": z.string(),
        "school": z.string(),
        "location": z.string(),
        "summary": z.string(),
        "gpa": z.string(),
        "credits": z.string(),
        "expected": z.string()
      }),
      "education": z.object({
        "heading": z.string(),
        "degree": z.string(),
        "school": z.string(),
        "location": z.string(),
        "expected": z.string(),
        "gpa": z.string(),
        "credits": z.string(),
        "coursework": z.array(z.string())
      }),
      "experience": z.object({
        "heading": z.string(),
        "items": z.array(z.object({
          "id": z.string(),
          "role": z.string(),
          "org": z.string(),
          "location": z.string(),
          "period": z.string(),
          "bullets": z.array(z.string())
        }))
      }),
      "volunteer": z.object({
        "heading": z.string(),
        "items": z.array(z.object({
          "id": z.string(),
          "label": z.string()
        }))
      }),
      "cta": z.object({
        "heading": z.string(),
        "body": z.string(),
        "resumeLabel": z.string(),
        "contactLabel": z.string()
      })
    }),
    skills: z.object({
      "hero": z.object({
        "eyebrow": z.string(),
        "heading": z.string(),
        "subheading": z.string()
      }),
      "categories": z.array(z.object({
        "id": z.string(),
        "label": z.string(),
        "icon": z.string(),
        "skills": z.array(z.object({
          "id": z.string(),
          "name": z.string(),
          "detail": z.string()
        }))
      })),
      "coursework": z.object({
        "heading": z.string(),
        "items": z.array(z.object({
          "id": z.string(),
          "name": z.string()
        }))
      })
    }),
    resume: z.object({
      "hero": z.object({
        "eyebrow": z.string(),
        "heading": z.string(),
        "subheading": z.string()
      }),
      "download": z.object({
        "label": z.string(),
        "file": z.string()
      }),
      "summary": z.string(),
      "education": z.object({
        "degree": z.string(),
        "school": z.string(),
        "location": z.string(),
        "period": z.string(),
        "gpa": z.string(),
        "credits": z.string()
      }),
      "skills": z.object({
        "design": z.string(),
        "fabrication": z.string(),
        "electromechanical": z.string()
      })
    }),
    contact: z.object({
      "hero": z.object({
        "eyebrow": z.string(),
        "heading": z.string(),
        "subheading": z.string()
      }),
      "details": z.object({
        "email": z.string(),
        "phone": z.string(),
        "location": z.string(),
        "linkedin": z.string(),
        "linkedinUrl": z.string()
      }),
      "availability": z.string(),
      "resumeLabel": z.string(),
      "resumeFile": z.string()
    })
  },
  data: {
    projects: z.array(z.object({
      "id": z.string(),
      "slug": z.string(),
      "title": z.string(),
      "tagline": z.string(),
      "description": z.string(),
      "longDescription": z.string(),
      "tags": z.array(z.string()),
      "category": z.string(),
      "featured": z.boolean(),
      "status": z.string(),
      "coverImage": z.string(),
      "videoUrl": z.string(),
      "projectDescription": z.string(),
      "photoSections": z.array(z.object({
        "id": z.string(),
        "label": z.string(),
        "sectionDescription": z.string(),
        "videoUrl": z.string(),
        "videoCaption": z.string(),
        "photos": z.array(z.object({
          "id": z.string(),
          "src": z.string(),
          "caption": z.string()
        }))
      }))
    }))
  }
};
export type Schemas = typeof schemas;