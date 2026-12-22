// Fixed singleton IDs match studio/structure. Exact IDs also exclude drafts
// and release versions; projects exclude them explicitly. Both locales are retrieved for this small static site.
export const siteContentQuery = `{
  "siteSettings": *[_type == "siteSettings" && _id == "siteSettings"][0]{
    name, professionalTitle{en, tr}, email, githubUrl, linkedinUrl
  },
  "homePage": *[_type == "homePage" && _id == "homePage"][0]{
    heroDescription{en, tr},
    currently{studying{en, tr}, learning{en, tr}, workingOn{en, tr}},
    contactCtaDescription{en, tr}
  },
  "aboutPage": *[_type == "aboutPage" && _id == "aboutPage"][0]{
    introduction{en, tr},
    education[]{institution{en, tr}, program{en, tr}, startYear, endYear}
  },
  "contactPage": *[_type == "contactPage" && _id == "contactPage"][0]{
    description{en, tr}
  },
  "projects": *[_type == "project" && !(_id in path("drafts.**")) && !(_id in path("versions.**"))] | order(order asc, _id asc){
    title{en, tr}, "slug": slug.current, summary{en, tr}, role{en, tr}, period{en, tr}, status,
    technologies[]{en, tr}, about{en, tr}, contribution{en, tr}, outcome{en, tr},
    "cover": cover{alt{en, tr}, "url": asset->url, "width": asset->metadata.dimensions.width, "height": asset->metadata.dimensions.height},
    gallery[]{alt{en, tr}, "url": asset->url, "width": asset->metadata.dimensions.width, "height": asset->metadata.dimensions.height},
    links[]{label{en, tr}, url}
  }
}`;
