// content-collections.ts
import { defineCollection, defineConfig } from "@content-collections/core";
import { compileMDX } from "@content-collections/mdx";
import rehypeShiki from "@shikijs/rehype";
import {
  transformerMetaHighlight,
  transformerMetaWordHighlight,
  transformerNotationDiff,
  transformerNotationFocus,
  transformerNotationHighlight,
  transformerNotationWordHighlight
} from "@shikijs/transformers";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypeSlug from "rehype-slug";
import { z } from "zod";
var pages = defineCollection({
  name: "pages",
  directory: "content",
  include: "**/*.mdx",
  schema: z.object({
    title: z.string(),
    description: z.string()
  }),
  transform: async (document, context) => {
    const body = await compileMDX(context, document, {
      rehypePlugins: [
        rehypeSlug,
        [
          rehypeShiki,
          {
            transformers: [
              transformerNotationDiff(),
              transformerNotationFocus(),
              transformerNotationHighlight(),
              transformerNotationWordHighlight(),
              transformerMetaHighlight(),
              transformerMetaWordHighlight()
            ],
            theme: "github-dark-default"
          }
        ],
        [
          rehypeAutolinkHeadings,
          {
            properties: {
              className: ["subheading-anchor"],
              ariaLabel: "Link to section"
            }
          }
        ]
      ]
    });
    const id = document._meta.fileName.replace(/\.mdx$/i, "");
    const rawPath = document._meta.path;
    const normalizedPath = rawPath.replace(/\\/g, "/").replace(/\.mdx$/i, "");
    const category = document._meta.directory.replace(/\\/g, "/");
    return {
      id,
      ...document,
      slug: normalizedPath,
      category,
      body
    };
  }
});
var content_collections_default = defineConfig({
  collections: [pages]
});
export {
  content_collections_default as default
};
