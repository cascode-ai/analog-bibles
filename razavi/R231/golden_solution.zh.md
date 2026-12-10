# 参考答案 - R231

## 参考答案

在教材常规全饱和假设下（取 $M_1,M_2$ 尺寸为 $(W/L)_N$，$M_3$–$M_6$ 及基准 PMOS 尺寸为 $(W/L)_P$，NMOS 衬底接地、PMOS 衬底接 $V_{DD}$），$V_P=0.1368\ \mathrm{V}$，$V_{D3}=V_{D4}=1.839\ \mathrm{V}$，PMOS 基准二极管漏极电压为 $1.478\ \mathrm{V}$。

由表 2.1（`UO`、`TOX`）换算得 $\mu_n C_{ox}\approx134\ \mu\mathrm{A/V^2}$、$\mu_p C_{ox}\approx38.4\ \mu\mathrm{A/V^2}$，故 $\beta_n=\mu_n C_{ox}(W/L)_N=2.68\ \mathrm{mA/V^2}$、$\beta_p=\mu_p C_{ox}(W/L)_P=0.768\ \mathrm{mA/V^2}$。镜像关系给出 $I_T=5I_{REF}=500\ \mu\mathrm A$ 和 $I_{D5}=I_{D6}=2I_{REF}=200\ \mu\mathrm A$，所以每只二极管负载流过 $I_T/2-2I_{REF}=50\ \mu\mathrm A$。将含体效应的阈值代入 $V_{in,CM}-V_P=V_{TH1}(V_P)+\sqrt{I_T/\beta_n}$ 求 $V_P$。各 PMOS 二极管用 $V_D=V_{DD}-|V_{THP}|-\sqrt{2I_D/\beta_p}$ 求漏压。

工作区校验表明，尾管饱和要求 $V_P\ge0.2732\ \mathrm{V}$，因此实际尾管处于线性区。改用自洽的线性区尾管方程求得 $V_P=0.1655\ \mathrm{V}$、$V_{D3}=V_{D4}=2.030\ \mathrm{V}$，基准漏压仍为 $1.478\ \mathrm{V}$。

## 评分说明

- +2：500/200/50 μA 的电流分配正确，按正确体效应模型得到 $V_P=0.130$–$0.145\ \mathrm{V}$，负载漏压为 $1.82$–$1.86\ \mathrm{V}$，若给出基准漏压则在 $1.46$–$1.50\ \mathrm{V}$ 内。若给出自洽的线性区尾管解，约 $0.165\ \mathrm{V}$ 和 $2.03\ \mathrm{V}$，也给满分。
- +1：忽略体效应或体效应公式错误，其余结果正确，或漏掉一个所求电压。若体效应公式错误，即使 $V_P$ 落入容差也至多 +1。
- 0：电流分配正确，但有一个电压的计算失误超出容差。
- -2（当作确定结论时）：将二极管负载电流取为 $250\ \mu\mathrm A$ 或 $0.4I_T$，取 $I_T=I_{REF}$ 或 $2I_{REF}$，或求 $V_P$ 时弄反 $V_{GS}$ 的符号。
