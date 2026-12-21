import {mediaImage} from './objects/mediaImage'
import {siteSettings} from './siteSettings'
import {homePage} from './homePage'
import {aboutPage} from './aboutPage'
import {servicesPage} from './servicesPage'
import {infrastructurePage} from './infrastructurePage'
import {materialsPage} from './materialsPage'
import {portfolioPage} from './portfolioPage'
import {portfolioCategory} from './portfolioCategory'
import {portfolioProject} from './portfolioProject'
import {contactPage} from './contactPage'

export const schemaTypes = [
  // Objects
  mediaImage,
  // Singletons
  siteSettings,
  homePage,
  aboutPage,
  servicesPage,
  infrastructurePage,
  materialsPage,
  portfolioPage,
  contactPage,
  // Collections
  portfolioCategory,
  portfolioProject,
]
