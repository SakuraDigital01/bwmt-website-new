// import { object } from "astro:schema";
// import { boolean } from "astro:schema";
// import TinaMarkdown from "@tinacms/astro/TinaMarkdown.astro";
// import { date } from "astro:schema";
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
        format: "mdx",
                 ui: {
            router: ({ document }) => `/blog/${document._sys.filename}`,
            //router: ({ document }) => `/blog/test-1`,
            filename: {
              readonly: false,
              slugify: (values) => {
                return `${values?.slug || values?.title || ""}`
                  .toLowerCase()
                  .trim()
                  .replace(/[^a-z0-9]+/g, "-")
                  .replace(/(^-|-$)/g, "");
              },
            },
          },
        path: "content/blog",
        fields: [
          {
            type: "string",
            name: "title",
            label: "Page name",
            isTitle: true,
            required: true,
            description: "The name of the page, used for internal purposes. This is what you will see the page called in the backend"

           },
           {
            type: "string",
            name: "slug",
            label: "URL Slug",
            //required: true,
            description: "the traling URL for this page. Make sure this is accurate to the page, has hyphens for spaces and doesn't include upper cases"
           },
           {
            type: "string",
            name: "metaTitle",
            label: "Meta title",
            //required: true,
            description: "The public name of the page seen in search engines. Try to include the focus keyword for SEO purposes here (e.g Home | Ben Warner Maths Tutoring)...max limit is 60 characters"
           },
           {
            type: "string",
            name: "metaDescription",
            label: "Meta description",
            //required: true,
            ui:{component: "textarea"},
            description: "Descrive what your page is about. Try to include the focus keyword for SEO purposes here - max limit is 160 characters"
           },
          {
            type: "datetime",
            name: "postedDate",
            label: "Date posted",
          },
          {
            type: "datetime",
            name: "updatedDate",
            label: "Last updated"
          },
          {
            type: "string",
            name: "tags",
            label: "Tags",
            list: true,
            ui:{
              max: 3,
            },
            options:[
              {
                value: "GCSE",
                label: "GCSE"
              },
              {
                value: "A-Level",
                label: "A-Level"
              },
              {
                value: "Advanced",
                label: "Advanced",
              },
            ]

          },
          {
            type: "image",
            name: "featuredImage",
            label: "Featured image",
          },
          {
            type: "rich-text",
            name: "body",
            label: "Blog post",
            isBody: true,
            templates: [
              {
                name: "TikTokEmbed",
                label: "TikTok Video Embed",
                fields:[{
                    name: "videoID",
                    label: "Video ID",
                    type: "string",
                  },
                ]
              },
              {
                name: "FAQ",
                label: "FAQ section",
                fields: [
                  {
                    name: "heading",
                    label: "Heading",
                    type: "string"
                  },
                  {
                    name: "items",
                    label: "Questions",
                    type: "object",
                    list: true,
                    ui: { itemProps: (item) => ({ label: item?.faqHeading }) },
                        fields: [
                        { type: "string", name: "faqHeading", label: "Question" },
                        { type: "string", name: "faqText", label: "Answer", ui: { component: "textarea" } },
                      ]
                    }]
              },
           ],
          },
        ],
      },
      {
         name: "page",
         label: "Service Pages",
         path: "content/pages",
         format: "mdx",
         ui: {
          router: ({ document }) => 
            document._sys.filename === 'home' ? '/' : `/${document._sys.filename}`,
            filename: {
              readonly: false,
              slugify: (values) => {
                return `${values?.slug || values?.title || ""}`
                  .toLowerCase()
                  .trim()
                  .replace(/[^a-z0-9]+/g, "-")
                  .replace(/(^-|-$)/g, "");
              },
            },
          },
         fields: [
           {
            type: "string",
            name: "title",
            label: "Page name",
            isTitle: true,
            required: true,
            description: "The name of the page, used for internal purposes. This is what you will see the page called in the backend"

           },
           {
            type: "string",
            name: "slug",
            label: "URL Slug",
            //required: true,
            description: "the traling URL for this page. Make sure this is accurate to the page, has hyphens for spaces and doesn't include upper cases"
           },
           {
            type: "string",
            name: "metaTitle",
            label: "Meta title",
            //required: true,
            description: "The public name of the page seen in search engines. Try to include the focus keyword for SEO purposes here (e.g Home | Ben Warner Maths Tutoring)...max limit is 60 characters"
           },
           {
            type: "string",
            name: "metaDescription",
            label: "Meta description",
            //required: true,
            ui:{component: "textarea"},
            description: "Descrive what your page is about. Try to include the focus keyword for SEO purposes here - max limit is 160 characters"
           },
           {
            name: "blocks",
            label: "Blocks",
            type: "object",
            list: true,
                 templates:[
                  {                  
                   name: "HeroOneColumn",
                   label: "Hero block (no images)",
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
                  ],
                  },
                  {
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
                      name: "removeLinks",
                      label: "Remove links",
                      type: "boolean",
                    },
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
                          {name:"cardHeading", label:"Heading", type:"string"},
                          {name:"cardDescription", label:"Description",type:"rich-text"},
                          {name:"cardLink", label:"CTA button link", type:"string"},
                          {name:"cardLinkName", label:"CTA button text", type:"string"}],
                       ui:{
                         min: 3,
                         max: 3,
                         validate: (value) => {
                          if (!value || value.length !== 3) {
                            return "Please add exactly 3 cards";
                          }
                         }
                        
                       },
                  },
                ],

                },
                {
                  name: "TwoColOneColBlock",
                  label:"Large image & CTAs",
                  fields:[
                    {
                    name: "frontImage", 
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
                      fields: [
                        { name: "label", label: "Label", type: "string" },
                        { name: "href", label: "Link", type: "string" },
                      ],
                      ui: {
                        validate: (value) => {
                          if (!value || value.length < 1 || value.length > 3) {
                            return "Please add between 1 and 3 links";
                          }
                        },
                      },
                    },
                  ],
                },
                {
                  name:"ImageTextBlock",
                  label: "Image and text",
                  fields:[
                    {
                      name: "image",
                      label: "Image",
                      type: "image",
                    },
                    {
                      name: "heading",
                      label: "Heading",
                      type: "string"
                    },
                    {
                      name: "text",
                      label: "Text",
                      type: "rich-text"
                    },
                    {
                      name: "ctaButton",
                      label: "Button",
                      type: "object",
                      fields:[
                        {name: "ctaButtonText", label: "button text", type: "string"},
                        {name: "ctaButtonLink", label: "button link", type: "string"}
                      ]
                    },
                    {
                      name: "reverseLayout",
                      label: "Swap text and image",
                      type: "boolean"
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
                    },
                    {
                      name: "whiteBackground",
                      label: "White background",
                      type: "boolean"
                      
                    }

                  ]
                },
                {
                  name: "faqBlock",
                  label: "FAQ Block",
                  fields:[
                    {
                      name: "heading",
                      label: "Heading",
                      type: "string",
                    },
                    {
                      name: "items",
                      label: "FAQs",
                      type: "object",
                      list: true,
                      fields:[
                        {name: "faqHeading", label: "Question", type: "string"},
                        {name: "faqText", label: "Anwser", type: "string"}
                      ],
                      ui:{component: "textarea"}
                    }
                  ]
                },
                {
                  name: "PlainTextBlock",
                  label: "Plain text block",
                  fields:[
                    {
                      name: "heading",
                      label: "Heading",
                      type: "string"
                    },
                    {
                      name: "content",
                      label: "Content",
                      type: "rich-text"
                    }
                  ]
                }],  
           }
        ]
      },],
  },
});
