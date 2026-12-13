# 详细步骤 - G006

先由单边集电结的平面结击穿求出 $BV_{CBO}$。然后利用以下事实：基极开路时，雪崩产生的空穴充当基极电流并被晶体管放大；这一再生环路使击穿发生在 $M\alpha_F=1$ 处，远低于 $BV_{CBO}$。

### 第 1 步 — 集电结的 $BV_{CBO}$

基区掺杂远重于集电区，因此耗尽区位于集电区，掺杂浓度为 $N_D=6\times10^{15}\ \mathrm{cm^{-3}}$。由泊松方程（Poisson's equation）可得单边突变结的峰值电场 $|\mathcal E_{max}|=\sqrt{2qN_DV_R/\epsilon}$（$V_R$ 为反偏电压，在 $V_R\gg\psi_0$ 时忽略内建电势 $\psi_0$）。取 $\epsilon$ 为硅的介电常数、$q$ 为元电荷，令峰值电场达到 $\mathcal E_{crit}$ 得到下式。

$$
BV_{CBO}=\frac{\epsilon\,\mathcal E_{crit}^2}{2qN_D}
=\frac{(1.04\times10^{-12}\ \mathrm{F/cm})(3\times10^5\ \mathrm{V/cm})^2}{2(1.6\times10^{-19}\ \mathrm C)(6\times10^{15}\ \mathrm{cm^{-3}})}=48.75\ \mathrm V.
$$

### 第 2 步 — 基极开路的击穿条件

令 $\alpha_F=\beta_F/(\beta_F+1)$ 为正向共基极电流增益，$I_{CBO,0}$ 为倍增前的集电结漏电流。计入雪崩倍增后 $I_C=M(\alpha_F I_E+I_{CBO,0})$。用电流关系 $I_E=I_C+I_B$ 消去 $I_E$，得到

$$
(1-M\alpha_F)I_C=M\alpha_F I_B+M I_{CBO,0}.
$$

基极开路时 $I_B=0$，漏电流提供雪崩的起始电流。当 $M\alpha_F\to1$ 时，这个模型的集电电流迅速上升。将 $M^{-1}=1-(V_{CB}/BV_{CBO})^n$ 代入单位环路增益条件。取 $V_{CB}=V_{CE}-V_{BE}\approx V_{CE}$，因为 $V_{BE}$ 比击穿电压小，得到

$$
BV_{CEO}=BV_{CBO}(1-\alpha_F)^{1/n}
=BV_{CBO}(\beta_F+1)^{-1/n}
\approx \frac{BV_{CBO}}{\beta_F^{1/n}}.
$$

### 第 3 步 — 数值结果

取 $\beta_F=200$、$n=4$，$200^{1/4}=3.761$：

$$
BV_{CEO}\approx\frac{48.75\ \mathrm V}{3.761}=12.96\ \mathrm V\approx13\ \mathrm V.
$$

保留 $\beta_F+1$ 得 12.95 V，采用大 $\beta_F$ 近似得 12.96 V。按题目的精度，$BV_{CEO}\approx 13.0\,\mathrm V$。
