---
title: "看到 $B\\subseteq A$，先想 $B=\\varnothing$"
question: "已知 $B=\\{x\\mid m+1\\le x\\le 2m-1\\}$，讨论 $B\\subseteq A$ 时为什么要先看 $m<2$？"
subject: math
chapter: "必修一·集合"
date: 2026-11-29
source: "必修一复习"
tags: [数学, 集合, 空集, 子集]
reviews: []
fails: []
draft: false
---

## 答

当：

$$m+1>2m-1 \Rightarrow m<2$$

时，$B$ 是空集。

空集是任何集合的子集，所以只要 $A$ 非空，就有：

$$B=\varnothing \subseteq A$$

这一段 $m<2$ 必须单独讨论。只讨论 $B\ne\varnothing$ 的情况，会漏掉一整段答案。

## 坑

- 默认 $B$ 非空，直接只写 $m\ge2$ 的情况；
- 觉得“空集没有元素，所以不满足子集”，正好反了；
- 端点取不取等号判断错，比如 $A$ 是 $x<-2$ 或 $x>5$，端点 $-2,5$ 都不能取。
