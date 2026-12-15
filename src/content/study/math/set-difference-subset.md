---
title: '差集 $P-Q=\varnothing$ 就是 $P\subseteq Q$'
question: '集合差集怎么理解？$P-Q=\varnothing$ 能翻译成什么？'
subject: math
chapter: '必修一·集合'
date: 2026-12-15
source: '必刷题'
tags: [数学, 集合, 差集, 子集]
reviews: []
fails: []
draft: false
---

## 答

差集：

$$A-B=\{x\mid x\in A,\ x\notin B\}$$

从 $A$ 里去掉 $B$ 中的元素，剩下的部分。

$P-Q=\varnothing$ 表示 $P$ 里没有任何元素落在 $Q$ 外面，也就是：

$$P\subseteq Q$$

例：$P=[1,2]$，$Q=(a,a+4]$。要让 $P\subseteq Q$，需要：

$$a<1,\qquad a+4\ge2$$

合起来：

$$-2\le a<1$$

## 坑

- 把差集方向弄反；
- 区间左开右闭，左端点不能取等号；
- 看到 $P-Q=\varnothing$ 忘了翻译成 $P\subseteq Q$。
