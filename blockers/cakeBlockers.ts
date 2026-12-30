import { type Blocker } from '../schemas/blocker'

export const cakeBlockerOptions: Blocker[] = [
  {
    description: '`/companies` 公司列表',
    exampleUrl: 'https://www.cake.me/companies?ref=navs_companies',
    itemsSelector: '[class*="CompanySearchItem-module-scss-module__"][class*="__wrapper"]',
    companyNameStrategy: '[class*="CompanySearchItem-module-scss-module__"][class*="__headerTitle"]',
  },
  {
    description: '`/companies/*` 公司頁下方職缺、 `/companies/*/jobs` 公司頁職缺頁籤',
    exampleUrl: 'https://www.cake.me/companies/Google',
    itemsSelector: '._7qDXLG_container',
    jobTitleStrategy: '[class*="_leftColumnMain"] [class*="_title"] a[href*="/jobs/"]',
    companyNameStrategy: {
      selectorTarget: 'document',
      selector: 'h1[class*="_companyName"]',
      textType: 'textContent',
    },
  },
  {
    description: '`/companies/*` 公司頁底部「看過這間公司的求職者也看了」',
    exampleUrl: 'https://www.cake.me/companies/Google',
    itemsSelector: '.KjwLza_container',
    companyNameStrategy: '[class*="_name"] h3',
    activatorPosition: {
      position: 'top-right',
      offset: [80, 16],
    },
  },
  {
    description: '`/companies/*/jobs/*` 職缺頁底部公司介紹職缺列表',
    itemsSelector: '.pS5acq_container',
    jobTitleStrategy: '[class*="_title"] > a[href*="/jobs/"]',
    companyNameStrategy: {
      selectorTarget: 'document',
      selector: '[class*="_companyInfo"] a[class*="_name"] h2',
      textType: 'textContent',
    },
    activatorPosition: {
      position: 'top-right',
      offset: [-44, 0],
    },
  },
  {
    description: '`/jobs` 職缺列表',
    exampleUrl: 'https://www.cake.me/jobs',
    itemsSelector: '._szW4W_container',
    jobTitleStrategy: 'a[class*="_jobTitle"]',
    companyNameStrategy: 'a[class*="_companyName"]',
    activatorPosition: 'bottom-right',
  },
  {
    description: '`/campaigns` Campaigns 職缺列表',
    exampleUrl: 'https://www.cake.me/campaigns/Summer-Tech-Career-Fair/jobs',
    itemsSelector: 'div.shadow-normal:has(a[href*="/companies/"][href*="/jobs/"])',
    jobTitleStrategy: 'a.text-h3[href*="/companies/"][href*="/jobs/"]',
    companyNameStrategy: 'a.text-h4[href*="/companies/"]:not([href*="/jobs/"])',
  },
  {
    description: '`/campaigns` Campaigns 左側精選企業',
    exampleUrl: 'https://www.cake.me/campaigns/Summer-Tech-Career-Fair',
    itemsSelector: '[class*="FeaturedCompanyListItem-module-scss-module__"][class*="__wrapper"]',
    companyNameStrategy: '[class*="FeaturedCompanyListItem-module-scss-module__"][class*="__companyTitle"]',
  },
]
