// import { object } from "astro:schema";
import { defineConfig } from "tinacms";

// Your hosting provider likely exposes this as an environment variable
const branch =
  process.env.GITHUB_BRANCH ||
  process.env.VERCEL_GIT_COMMIT_REF ||
  process.env.HEAD ||
  "main";

export default defineConfig({
  branch,

  // Get this from tina.io
  clientId: process.env.NEXT_PUBLIC_TINA_CLIENT_ID,
  // Get this from tina.io
  token: process.env.TINA_TOKEN,

  build: {
    outputFolder: "admin",
    publicFolder: "public",
  },
  // Uncomment to allow cross-origin requests from non-localhost origins
  // during local development (e.g. GitHub Codespaces, Gitpod, Docker).
  // Use 'private' to allow all private-network IPs (WSL2, Docker, etc.)
  // server: {
  //   allowedOrigins: ['https://your-codespace.github.dev'],
  // },
  media: {
    tina: {
      mediaRoot: "",
      publicFolder: "public",
    },
  },
  // See docs on content modeling for more info on how to setup new content models: https://tina.io/docs/r/content-modelling-collections/
  schema: {
    collections: [
      {
        name: "post",
        label: "Blogs",
        path: "content/blog",
        fields: [
          {
            type: "string",
            name: "eyebrow",
            label: "Eyebrow",
          },
          {
            type: "string",
            name: "title",
            label: "Headline",
            isTitle: true,
            required: true,
          },
          {
            type: "rich-text",
            name: "body",
            label: "Tagline",
            isBody: true,
          },
          {
            type: "object",
            name: "ctaPrimary",
            label: "Primary button",
            fields: [
              { type: "string", name: "label", label: "Label" },
              { type: "string", name: "href", label: "Link" },
            ],
          },
          {
            type: "object",
            name: "ctaSecondary",
            label: "Secondary button",
            fields: [
              { type: "string", name: "label", label: "Label" },
              { type: "string", name: "href", label: "Link" },
            ],
          },
        ],
        ui: {
          // Opens the /tinacms-demo page for visual editing. Change or remove to fit your site.
          router: () => "/tinacms-demo",
        },
      },
      {
         name: "page",
         label: "Service Pages",
         path: "content/pages",
         format: "mdx",
         fields: [
           {
            type: "string",
            name: "title",
            label: "Page name",
            isTitle: true,
            required: true,
           },
           {
            type: "string",
            name: "slug",
            label: "URL Slug",
            // required: true,
           },
           {
            type: "string",
            name: "metaDescription",
            label: "Meta description",
            // required: true
           },
           {
            name: "blocks",
            label: "Blocks",
            type: "object",
            list: true,
                 templates:[{
                   name: "HeroTwoColumn",
                   label: "Hero block",
                   fields:[
                  {
                      name: "heading",
                      label: "Heading",
                      type: "string",
                   },
                  {
                    name: "introduction",
                    label: "Introduction",
                    type: "rich-text",
                  },
                  {
                    name: "links",
                    label: "Links",
                    type: "object",
                    list: true,
                    fields:[
                      {type:"string", name:"label", label:"Label"},
                      {type:"string", name:"href", label:"Link"},]
                  },
                  {
                    name: "backgroundImage",
                    label: "Background image",
                    type: "image",
                  },
                  {
                    name: "frontImage",
                    label: "Front image",
                    type: "image",
                  }
                ]
                 },
                {
                  name:"ThreeColumnBlock",
                  label: "Card link section",
                  fields:[
                    {
                      name: "heading",
                      label: "heading",
                      type: "string",
                  },
                  {
                      name: "cards",
                      label: "Cards",
                      type: "object",
                      list: true,
                      fields:[
                          {name:"heading", label:"Heading", type:"string"},
                          {name:"description", label:"Description",type:"rich-text"},
                          {name:"href", label:"CTA Button", type:"string"}]
                  }]
                },
                {
                  name: "TwoColumnOneColumnBlock",
                  label:"Large image & CTAs",
                  fields:[
                    {
                    name: "image", 
                    label:"Image",
                    type: "image"
                  },
                  {
                    name: "heading",
                    label: "Heading",
                    type: "string"
                  },
                  {
                    name: "description",
                    label: "Description",
                    type: "rich-text"
                  },
                  {
                    name: "links",
                    label: "Links",
                    type: "object",
                    list: true,
                    fields:[
                          {name: "label", label: "Label", type: "string"},
                          {name: "href", label:"Link", type: "string"}
                    ]
                  }
                ]
                },
                {
                  name: "ContactFormBlock",
                  label: "Contact Form Block",
                  fields:[
                    {
                      name: "heading",
                      label: "Heading",
                      type: "string"
                    },
                    {
                      name: "description",
                      label: "Description",
                      type: "rich-text"
                    },
                    {
                      name: "contactForm",
                      label: "Contact Form",
                      type: "string",
                      options: ['Simple' , 'Detailed']
                    }

                  ]
                }],  
           }
        ]
      },],
  },
});
