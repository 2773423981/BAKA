import katex from "katex";

import {
	REVIEW_INTERVALS,
	type StudySubject,
} from "../constants/study";

/** 只依赖 data 字段，方便页面、脚本共用 */
export interface StudyEntryLike {
	id: string;
	data: {
		title: string;
		question: string;
		subject: StudySubject;
		chapter?: string;
		date: Date;
		source?: string;
		tags?: string[];
		reviews?: Date[];
		fails?: Date[];
	};
}

const DAY_MS = 24 * 60 * 60 * 1000;

/** Date -> YYYY-MM-DD。内容里的日期都落在 UTC 零点，取 ISO 前 10 位最稳 */
export function toDateKey(date: Date | string): string {
	if (typeof date === "string") return date.slice(0, 10);
	return new Date(date).toISOString().slice(0, 10);
}

/**
 * 站点时区的「今天」。
 * siteConfig.timeZone 是数字偏移（例如 8 表示 UTC+8），不是 IANA 字符串。
 */
export function todayKey(offsetHours: number): string {
	return new Date(Date.now() + offsetHours * 60 * 60 * 1000)
		.toISOString()
		.slice(0, 10);
}

export function addDays(key: string, days: number): string {
	return new Date(Date.parse(`${key}T00:00:00Z`) + days * DAY_MS)
		.toISOString()
		.slice(0, 10);
}

/** 从最后一次复习往前数，连续「想起来了」多少次（同一天只算一次） */
export function reviewStreak(entry: StudyEntryLike): number {
	const fails = new Set((entry.data.fails ?? []).map(toDateKey));
	const reviews = [
		...new Set((entry.data.reviews ?? []).map(toDateKey)),
	].sort();
	let streak = 0;
	for (const key of reviews) {
		streak = fails.has(key) ? 0 : streak + 1;
	}
	return streak;
}

/** 下次该复习的日期（YYYY-MM-DD） */
export function nextReviewKey(entry: StudyEntryLike): string {
	const reviews = (entry.data.reviews ?? []).map(toDateKey).sort();
	const lastTouched =
		reviews.length > 0 ? reviews[reviews.length - 1] : toDateKey(entry.data.date);
	const stage = Math.min(reviewStreak(entry), REVIEW_INTERVALS.length - 1);
	return addDays(lastTouched, REVIEW_INTERVALS[stage]);
}

export function isDue(entry: StudyEntryLike, today: string): boolean {
	return nextReviewKey(entry) <= today;
}

export function dueCount(entries: StudyEntryLike[], today: string): number {
	return entries.filter((entry) => isDue(entry, today)).length;
}

/** 待复习的排前面，然后按下次复习日期由近到远 */
export function sortByReview<T extends StudyEntryLike>(
	entries: T[],
	today: string,
): T[] {
	return [...entries].sort((a, b) => {
		const dueRank = Number(!isDue(a, today)) - Number(!isDue(b, today));
		if (dueRank !== 0) return dueRank;
		return nextReviewKey(a).localeCompare(nextReviewKey(b));
	});
}

export function countBySubject(entries: StudyEntryLike[]): Map<StudySubject, number> {
	const counts = new Map<StudySubject, number>();
	for (const entry of entries) {
		counts.set(entry.data.subject, (counts.get(entry.data.subject) ?? 0) + 1);
	}
	return counts;
}

function escapeHtml(value: string): string {
	return value.replace(
		/[&<>"']/g,
		(ch) =>
			({
				"&": "&amp;",
				"<": "&lt;",
				">": "&gt;",
				'"': "&quot;",
				"'": "&#39;",
			})[ch] ?? ch,
	);
}

/** 把 frontmatter 里的 $...$ / $$...$$ 渲染成 KaTeX HTML，其余文本转义 */
export function renderStudyMath(text: string): string {
	const pattern = /\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g;
	let result = "";
	let lastIndex = 0;

	for (const match of text.matchAll(pattern)) {
		const index = match.index ?? 0;
		const displayMode = match[1] !== undefined;
		const expression = displayMode ? match[1] : match[2];

		result += escapeHtml(text.slice(lastIndex, index));

		try {
			result += katex.renderToString(expression, {
				throwOnError: false,
				displayMode,
			});
		} catch {
			result += escapeHtml(match[0]);
		}

		lastIndex = index + match[0].length;
	}

	result += escapeHtml(text.slice(lastIndex));
	return result;
}
