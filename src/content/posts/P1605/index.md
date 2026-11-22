---
title: "P1605题解"
published: 2026-11-22
pinned: false
category: 椛的题解
description: "这是一篇题解"
tags: [椛的题解]
author: "椛"
draft: false
date: 2026-11-22
image: './1.jpg'
pubDate: 2026-11-22
---

正在复习dfs

---

# P1605 迷宫

## 题目描述

给定一个 $N \times M$ 方格的迷宫，迷宫里有 $T$ 处障碍，障碍处不可通过。

在迷宫中移动有上下左右四种方式，每次只能移动一个方格。数据保证起点上没有障碍。

给定起点坐标和终点坐标，每个方格最多经过一次，问有多少种从起点坐标到终点坐标的方案。

## 输入格式

第一行为三个正整数 $N,M,T$，分别表示迷宫的长宽和障碍总数。

第二行为四个正整数 $SX,SY,FX,FY$。$SX,SY$ 代表起点坐标，$FX,FY$ 代表终点坐标。

接下来 $T$ 行，每行两个正整数，表示障碍点的坐标。

## 输出格式

输出从起点坐标到终点坐标的方案总数。

## 输入输出样例 #1

### 输入 #1

```
2 2 1
1 1 2 2
1 2

```

### 输出 #1

```
1
```

## 说明/提示

对于 $100\%$ 的数据，$1 \le N,M \le 5$，$1 \le T \le 10$，$1 \le SX,FX \le N$，$1 \le SY,FY \le M$。

---

# 妙妙小题解

都走迷宫了当然直接用搜索就行了（  

先万能头+声明命名空间为std起手

~~~cpp
#include <bits/stdc++.h>
using namespace std;
~~~

然后根据题目要求创建n,m,t,sx,sy,tmp1,tmp2变量存储图的大小,障碍物的数量和起始位置,tmp1和tmp2就用来写终点位置和障碍物位置,哦对别忘了建图（

~~~cpp
const int MAX = 114;
int n,m,t;
int sx,sy,tmp1,tmp2;
int M[MAX][MAX];
~~~

接下来先来个~~优雅的~~输入
~~~cpp
cin >> n >> m >> t;
for(int i=1;i<=n;i++)
{
    for(int j=1;j<=m;j++)
    {
        M[i][j]=-1;
    }
}
cin >> sx >> sy;
cin >> tmp1 >> tmp2;
M[tmp1][tmp2]=-2;
for(int i = 0;i<t;i++)
{
    cin >> tmp1 >> tmp2;
    M[tmp1][tmp2]=114;
}
~~~

前期流程就这样做完了，然后就是DFS函数

咱的思路是main里面传入sx和sy之后先无脑向着右边走，每一次判断自己在的地方是不是障碍物或边界又或着是这次已经走过的路，如果是那就换方向，如果四个方向都没路走了就证明这一步已经到头啦...然后回到上一步继续找，如果这一步已经到终点了那就ans++，然后回到上一步走其他路（太暴力了）
~~~cpp
void dfs(int n,int m)
{
    if(M[n][m]==0 || M[n][m]==114)  return;
    if(M[n][m]==-2)
    {
        ans++;
        return;
    }
    M[n][m]=0;
    dfs(n,m+1);
    dfs(n+1,m);
    dfs(n,m-1);
    dfs(n-1,m);
    M[n][m]=-1; //有人一开始读错题了，读成每个格子只能走一次就没复原，咱不说是谁（悲
}
~~~

最后输出ans就完活了:spoiler[我去咱真是天才]

# 完整代码
~~~cpp
#include <bits/stdc++.h>

using namespace std;

const int MAX = 114;

int n,m,t,ans;
int sx,sy,tmp1,tmp2;
int M[MAX][MAX];

void dfs(int x,int y)
{
    if(M[x][y]==0 || M[x][y]==114)  return;
    if(M[x][y]==-2)
    {
        ans++;
        return;
    }
    M[x][y]=0;
    dfs(x,y+1);
    dfs(x+1,y);
    dfs(x,y-1);
    dfs(x-1,y);
    M[x][y]=-1;
}

int main()
{
    cin >> n >> m >> t;
    for(int i=1;i<=n;i++)
    {
        for(int j=1;j<=m;j++)
        {
            M[i][j]=-1;
        }
    }
    cin >> sx >> sy;
    M[sx][sy]=-1;
    cin >> tmp1 >> tmp2;
    M[tmp1][tmp2]=-2;
    for(int i = 0;i<t;i++)
    {
        cin >> tmp1 >> tmp2;
        M[tmp1][tmp2]=114;
    }
    dfs(sx,sy);
    printf("%d",ans);
    return 0;
}
~~~