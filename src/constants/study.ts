/**
 * 学习记录相关的领域常量
 *
 * 只放科目元信息和复习间隔；具体日期计算在 utils/study-utils.ts
 */

export type StudySubject = "math" | "physics" | "chemistry" | "biology" | "algo";

export interface StudySubjectMeta {
	id: StudySubject;
	label: string;
	icon: string;
	/** 仅用于科目点缀色，不参与主题色计算 */
	color: string;
}

export const STUDY_SUBJECTS: StudySubjectMeta[] = [
	{
		id: "math",
		label: "数学",
		icon: "material-symbols:functions",
		color: "#6366f1",
	},
	{
		id: "physics",
		label: "物理",
		icon: "material-symbols:science",
		color: "#0ea5e9",
	},
	{
		id: "chemistry",
		label: "化学",
		icon: "material-symbols:experiment",
		color: "#f59e0b",
	},
	{
		id: "biology",
		label: "生物",
		icon: "material-symbols:genetics",
		color: "#10b981",
	},
	{
		id: "algo",
		label: "算法",
		icon: "material-symbols:code",
		color: "#ec4899",
	},
];

/**
 * 复习间隔（天）：连续答对 n 次，就隔 REVIEW_INTERVALS[n] 天再复习。
 * 只要有一次没想起来（fails），连续次数归零，第二天重来。
 */
export const REVIEW_INTERVALS = [1, 3, 7, 14, 30, 60, 120];

export function getStudySubject(id: string): StudySubjectMeta {
	return STUDY_SUBJECTS.find((item) => item.id === id) ?? STUDY_SUBJECTS[0];
}
