import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { defineCollection } from "astro:content";

const postsCollection = defineCollection({
	loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/posts" }),
	schema: z.object({
		title: z.string(),
		published: z.date(),
		updated: z.date().optional(),
		draft: z.boolean().optional().default(false),
		description: z.string().optional().default(""),
		image: z.string().optional().default(""),
		tags: z.array(z.string()).optional().default([]),
		category: z.string().optional().nullable().default(""),
		lang: z.string().optional().default(""),
		pinned: z.boolean().optional().default(false),
		comment: z.boolean().optional().default(true),
		priority: z.number().optional(),
		author: z.string().optional().default(""),
		sourceLink: z.string().optional().default(""),
		licenseName: z.string().optional().default(""),
		licenseUrl: z.string().optional().default(""),

		/* Page encryption fields */
		encrypted: z.boolean().optional().default(false),
		password: z.string().optional().default(""),
		passwordHint: z.string().optional().default(""),

		/* Posts alias */
		alias: z.string().optional(),

		/* 隐藏文章 - 不在列表中显示 但可通过直接链接访问 */
		hidden: z.boolean().optional().default(false),

		/* Custom permalink - 自定义固定链接，优先级高于 alias */
		permalink: z.string().optional(),

		/* For internal use */
		prevTitle: z.string().default(""),
		prevSlug: z.string().default(""),
		nextTitle: z.string().default(""),
		nextSlug: z.string().default(""),
	}),
});
const specCollection = defineCollection({
	loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/spec" }),
	schema: z.object({
		title: z.string().optional().default(""),
		description: z.string().optional().default(""),
	}).passthrough(),
});
/**
 * 学习记录集合
 * 一条记录 = 一个知识点 + 一个能自测的问题
 * 复习日期写在 reviews 里，没想起来的日期同时记到 fails 里
 */
const studyCollection = defineCollection({
	loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/study" }),
	schema: z.object({
		title: z.string(),
		question: z.string(),
		subject: z.enum(["math", "physics", "chemistry", "biology", "algo"]),
		chapter: z.string().optional().default(""),
		date: z.coerce.date(),
		source: z.string().optional().default(""),
		tags: z.array(z.string()).optional().default([]),
		reviews: z.array(z.coerce.date()).optional().default([]),
		fails: z.array(z.coerce.date()).optional().default([]),
		draft: z.boolean().optional().default(false),
	}),
});

export const collections = {
	posts: postsCollection,
	spec: specCollection,
	study: studyCollection,
};
