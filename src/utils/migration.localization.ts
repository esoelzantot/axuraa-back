/**
 * Migration script to convert existing string fields to ILocalizedText format
 *
 * This file contains a MongoDB shell script that can be run directly in MongoDB shell
 * or MongoDB Compass to migrate existing data from string fields to localized text objects.
 *
 * Usage:
 * 1. Connect to your MongoDB database
 * 2. Copy the migration script below
 * 3. Run it in MongoDB shell or MongoDB Compass
 *
 * The script will convert all string fields to { en: <original_value>, ar: undefined } format
 */

/**
 * MongoDB Migration Script for Localization
 * Run this in MongoDB shell or MongoDB Compass
 */

///////////////////* Don't Edit or using this file in your project *////////////////////'

export const migrationScript = `
// MongoDB Migration Script for Localization
// Run this in MongoDB shell or MongoDB Compass

// Migrate Features
db.features.updateMany(
  {},
  [
    {
      $set: {
        title: { en: "$title", ar: null },
        description: { en: "$description", ar: null }
      }
    }
  ]
);

// Migrate Projects
db.projects.updateMany(
  {},
  [
    {
      $set: {
        title: { en: "$title", ar: null },
        overview: {
          $cond: {
            if: { $ne: ["$overview", ""] },
            then: { en: "$overview", ar: null },
            else: null
          }
        },
        "key_features.description": {
          $cond: {
            if: { $ne: ["$key_features.description", ""] },
            then: { en: "$key_features.description", ar: null },
            else: { en: "", ar: null }
          }
        },
        "technology_stack.description": {
          $cond: {
            if: { $ne: ["$technology_stack.description", ""] },
            then: { en: "$technology_stack.description", ar: null },
            else: { en: "", ar: null }
          }
        }
      }
    }
  ]
);

// Migrate case_study_results array
db.projects.updateMany(
  { "case_study_results": { $exists: true, $ne: [] } },
  [
    {
      $set: {
        "case_study_results": {
          $map: {
            input: "$case_study_results",
            as: "result",
            in: {
              value: { en: "$$result.value", ar: null },
              description: {
                $cond: {
                  if: { $and: [{ $ne: ["$$result.description", null] }, { $ne: ["$$result.description", ""] }] },
                  then: { en: "$$result.description", ar: null },
                  else: null
                }
              }
            }
          }
        }
      }
    }
  ]
);

// Migrate Services
db.services.updateMany(
  {},
  [
    {
      $set: {
        title: { en: "$title", ar: null },
        subtitle: {
          $cond: {
            if: { $and: [{ $ne: ["$subtitle", null] }, { $ne: ["$subtitle", ""] }] },
            then: { en: "$subtitle", ar: null },
            else: null
          }
        },
        description: { en: "$description", ar: null },
        "what_we_do.description": {
          $cond: {
            if: { $ne: ["$what_we_do.description", ""] },
            then: { en: "$what_we_do.description", ar: null },
            else: { en: "", ar: null }
          }
        },
        description_features: {
          $cond: {
            if: { $and: [{ $ne: ["$description_features", null] }, { $ne: ["$description_features", ""] }] },
            then: { en: "$description_features", ar: null },
            else: null
          }
        },
        description_stories: {
          $cond: {
            if: { $and: [{ $ne: ["$description_stories", null] }, { $ne: ["$description_stories", ""] }] },
            then: { en: "$description_stories", ar: null },
            else: null
          }
        }
      }
    }
  ]
);

// Migrate Testimonials
db.testimonials.updateMany(
  { message: { $exists: true, $ne: null, $ne: "" } },
  [
    {
      $set: {
        message: { en: "$message", ar: null }
      }
    }
  ]
);

// Migrate Clients
db.clients.updateMany(
  {},
  [
    {
      $set: {
        name: {
          $cond: {
            if: { $ne: ["$name", null] },
            then: { en: "$name", ar: null },
            else: { en: "", ar: null }
          }
        },
        company_name: {
          $cond: {
            if: { $and: [{ $ne: ["$company_name", null] }, { $ne: ["$company_name", ""] }] },
            then: { en: "$company_name", ar: null },
            else: null
          }
        },
        description: {
          $cond: {
            if: { $and: [{ $ne: ["$description", null] }, { $ne: ["$description", ""] }] },
            then: { en: "$description", ar: null },
            else: null
          }
        }
      }
    }
  ]
);

// Migrate Team Members
db.teammembers.updateMany(
  {},
  [
    {
      $set: {
        name: { en: "$name", ar: null },
        bio: {
          $cond: {
            if: { $and: [{ $ne: ["$bio", null] }, { $ne: ["$bio", ""] }] },
            then: { en: "$bio", ar: null },
            else: null
          }
        }
      }
    }
  ]
);

// Migrate Technologies
db.technologies.updateMany(
  {},
  [
    {
      $set: {
        name: { en: "$name", ar: null },
        description: {
          $cond: {
            if: { $and: [{ $ne: ["$description", null] }, { $ne: ["$description", ""] }] },
            then: { en: "$description", ar: null },
            else: null
          }
        }
      }
    }
  ]
);

print("Migration completed successfully!");
`
