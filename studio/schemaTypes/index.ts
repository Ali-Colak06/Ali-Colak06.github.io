import { siteSettings } from './documents/siteSettings.ts';
import { homePage } from './documents/homePage.ts';
import { aboutPage } from './documents/aboutPage.ts';
import { contactPage } from './documents/contactPage.ts';
import { project } from './documents/project.ts';
import { localizedString } from './objects/localizedString.ts';
import { localizedText } from './objects/localizedText.ts';
import { educationEntry } from './objects/educationEntry.ts';
import { projectImage } from './objects/projectImage.ts';
import { projectLink } from './objects/projectLink.ts';

export const schemaTypes = [
  siteSettings, homePage, aboutPage, contactPage, project,
  localizedString, localizedText, educationEntry, projectImage, projectLink,
];
