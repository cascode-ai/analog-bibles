# G028 解答

## 参考答案

当 $V_{GS}\le V_{t0}=0.7\ \mathrm V$（忽略亚阈值导电）时，$\sqrt{I_D}=0$。在 $V_t=0.7\ \mathrm V$ 以上，$1\ \mu\mathrm m$ 曲线以与图 1.44(a) 长沟道直线相同的初始斜率（$5.20\ \sqrt{\mu\mathrm A}/\mathrm V$）起步并向下弯曲（下凹），在 $V_{GS}=5\ \mathrm V$ 处达到 $\sqrt{I_D}\approx 11.4\ \sqrt{\mu\mathrm A}$（$I_D\approx 129\ \mu\mathrm A$），远低于平方律直线的 $\approx 22.3\ \sqrt{\mu\mathrm A}$（$I_D\approx 499\ \mu\mathrm A$）。

### 方程与工作区

由 $V_{SB}=0$ 得 $V_t=0.7\ \mathrm V$，$\lambda=0$，$K=\tfrac{k'}{2}(W/L)=27\ \mu\mathrm{A/V^2}$（$\sqrt{K}=5.20\ \sqrt{\mu\mathrm A}/\mathrm V$），$V_c=\mathcal E_c L=1.50\ \mathrm V$。采用本章分段速度饱和模型（$\mathcal E\le\mathcal E_c$ 时 $v_d(\mathcal E)=\mu_n\mathcal E/(1+\mathcal E/\mathcal E_c)$，$\mathcal E\ge\mathcal E_c$ 时封顶于 $v_{scl}=\mu_n\mathcal E_c/2$），漏端在 $V_{DS(act)}=V_c V_{ov}/(V_c+V_{ov})\le 1.11\ \mathrm V<V_{DS}=5\ \mathrm V$ 处达到临界电场，故器件在 $0.7\ \mathrm V<V_{GS}\le 5\ \mathrm V$ 全程处于有源区：

$$
\sqrt{I_D}=\frac{5.20\,V_{ov}}{\sqrt{1+V_{ov}/V_c}}\ \sqrt{\mu\mathrm A}\quad\text{（速度饱和）},\qquad
\sqrt{I_D}=5.20\,V_{ov}\ \sqrt{\mu\mathrm A}\quad\text{（平方律）}.
$$

### 关键点数值

| $V_{GS}$（V） | 1.0 | 1.5 | 2.0 | 3.0 | 4.0 | 5.0 |
|---|---|---|---|---|---|---|
| 短沟道 $\sqrt{I_D}$（$\sqrt{\mu\mathrm A}$） | 1.42 | 3.36 | 4.94 | 7.51 | 9.59 | 11.4 |
| 平方律 $\sqrt{I_D}$（$\sqrt{\mu\mathrm A}$） | 1.56 | 4.16 | 6.76 | 11.95 | 17.1 | 22.3 |

### 与图 1.44(a) 的比较

- 局部斜率：$d\sqrt{I_D}/dV_{GS}=5.20\,\bigl(1+V_{ov}/(2V_c)\bigr)/\bigl(1+V_{ov}/V_c\bigr)^{3/2}$ 由阈值处的 $5.20\ \sqrt{\mu\mathrm A}/\mathrm V$ 降至 $V_{ov}=1\ \mathrm V$ 时的 $3.22$ 及 $V_{ov}=4.3\ \mathrm V$ 时的 $1.66\ \sqrt{\mu\mathrm A}/\mathrm V$。
- 大 $V_{GS}$ 时的主要差别：图 1.44(a) 器件为 $W=L=20\ \mu\mathrm m$（同为 $W/L=1$、$V_{DS}=5\ \mathrm V$、$V_t=0.7\ \mathrm V$），$\mathcal E_c L=30\ \mathrm V\gg V_{ov}$，速度饱和可忽略。而 $L=1\ \mu\mathrm m$ 时 $\mathcal E_c L=1.50\ \mathrm V$ 与 $V_{ov}$ 可比，速度饱和使 $I_D$ 趋近与 $V_{ov}$ 成线性（$\sqrt{I_D}\propto\sqrt{V_{ov}}$），从而使曲线下凹。
- 对短沟道曲线做直线拟合会低估 $k'$ 并使外推阈值产生偏差。

![W = L = 1 μm 含速度饱和（实线）与图 1.44(a) 平方律直线（虚线）的 √ID–VGS 曲线比较](/q/G028/solution-curves.zh.svg)

## 评分说明

- +2 分：曲线在 $V_{GS}\le 0.7\ \mathrm V$ 为零，从 $V_t=0.7\ \mathrm V$ 以长沟道斜率起步并向下弯曲，$V_{GS}=5\ \mathrm V$ 处达到 $\sqrt{I_D}\approx 10.8$–$11.9\ \sqrt{\mu\mathrm A}$（或 $I_D\approx 116$–$142\ \mu\mathrm A$），并将大 $V_{GS}$ 处的差别归因于速度饱和（电流低于平方律、趋近与过驱动电压成线性）。
- +1 分：曲线形状与物理解释正确但数值仅大致准确（$\pm 15\%$），包括采用光滑外推求极值变体 $I_D=K V_{DS(act)}^2$、$V_{DS(act)}=V_c(\sqrt{1+2V_{ov}/V_c}-1)$（$5\ \mathrm V$ 处 $\sqrt{I_D}\approx 12.4\ \sqrt{\mu\mathrm A}$）。
- 0 分：数值正确但缺少或写错物理解释，或解释正确但未给出曲线特征。
- -2 分（作为事实断言）：短沟道曲线画在长沟道直线上方；声称该 $1\ \mu\mathrm m$ 器件呈直线；或把差别归因于亚阈值导电（题设已明确忽略）或 $W/L$ 不同（两个器件的 $W/L$ 均为 1）。
