# 详细解答 - R096

### 器件模型

使用表 2.1 的 $\lambda_n=0.1\,\mathrm{V^{-1}}$、$\lambda_p=0.2\,\mathrm{V^{-1}}$，$V_{DD}=3\,\mathrm V$。

令 $u$ 为过驱动电压，$d\ge0$ 为漏源电压幅值，$\beta=\mu C_{ox}W/L$。Level 1 模型的电流幅值为
$$
I(u,d)=
\begin{cases}
0 & u\le0,\\
\beta(ud-d^2/2)(1+\lambda d) & 0\le d<u,\\
\tfrac12\beta u^2(1+\lambda d) & d\ge u>0.
\end{cases}
$$

对源极电位升高且 $s=V_{SB}$ 的 NMOS，采用
$$V_{TH}(s)=0.7\,\mathrm V+0.45\,\mathrm{V^{1/2}}\big(\sqrt{0.9\,\mathrm V+s}-\sqrt{0.9\,\mathrm V}\big).$$

### 求直流工作点

将 NMOS 源极电压记作 $V_S$。电流由 PMOS 流经 NMOS，再经过 $R_S$ 流入输入源，故 $V_S=V_{in}+IR_S$。PMOS 的源极和衬底均接 3 V，过驱动为 $2.2-V_{b2}$，电压以 V 计。试取 $v=V_{out}$，先求 $I=|I_{D2}(2.2-V_{b2},3-v)|$，再算 $V_S$ 和 $V_{TH}(V_S)$。调整 $v$，使 $I_{D1}(V_{b1}-V_S-V_{TH}(V_S),v-V_S)=I$。支路有电流时取 $V_S\le v\le3$ V。

NMOS 的饱和条件是 $v\ge V_{b1}-V_{TH}(V_S)$，PMOS 的饱和条件是 $v\le V_{b2}+0.8$ V。分别将边界代入等流方程，只保留实际到达的转折。只有两个不等式在实际解上重叠，才有双饱和区。若扫描中边界反序，则可能经过双线性区。若 PMOS 可导通且 $V_{b1}\le V_{in}+V_{TH}(V_{in})$，则 $I=0$、$V_S=V_{in}$、$V_{out}=3$ V。若 PMOS 被偏置截止，则没有上拉电流，此时导通的 NMOS 使输出等于输入。两管均截止时，理想模型下输出浮置。

### 增益与理想极限

在导通区，先展开 $M_1$ 的小信号漏极电流。

$$\delta I_{D1}=g_{m1}\delta v_{gs1}+g_{mb1}\delta v_{bs1}+g_{ds1}\delta v_{ds1}.$$

栅极和衬底电压固定，故 $\delta v_{gs1}=\delta v_{bs1}=-\delta V_S$，而 $\delta v_{ds1}=\delta v-\delta V_S$。由源极电阻得 $\delta V_S=\delta V_{in}+R_S\delta I$。代入并令 $G=g_{m1}+g_{mb1}+g_{ds1}$，得下列第一式。PMOS 的栅极和源极电压固定，其电流仅通过漏端电导随输出变化。

$$\delta I=g_{ds1}\delta v-G(\delta V_{in}+R_S\delta I),\qquad \delta I=-g_{ds2}\delta v.$$

消去 $\delta I$ 可得
$$A_v=\frac{G}{g_{ds1}+(1+R_SG)g_{ds2}}.$$
其中 $g_{m1}$、$g_{mb1}$ 为栅极和衬底跨导，$g_{ds1}$、$g_{ds2}$ 为漏端电导。$\lambda>0$ 时增益为有限正值。在双饱和区，$A_v\approx r_{o2}/R_S$ 同时要求 $R_SG\gg1$ 和 $(1+R_SG)r_{o1}\gg r_{o2}$，其中 $r_{oj}=1/g_{dsj}$。

在 $\lambda=0$ 的理想极限下，PMOS 过驱动为正时的饱和电流为 $I_2=\beta_2(2.2-V_{b2})^2/2$。令两管饱和电流相等，对过驱动取正根。

$$V_{b1}-V_S-V_{TH}(V_S)=\sqrt{2I_2/\beta_1}.$$

左边随 $V_S$ 严格递减，因此若有物理解，$V_S$ 唯一。再由 $V_S=V_{in}+I_2R_S$ 得 $V_{in}^*=V_S-I_2R_S$。若在此输入处两个饱和区有交集，其间所有输出电平都满足理想直流方程，图上的竖直段代表这组平衡态。

### 数值草图

取 $(V_{b1},V_{b2})=(2.0,1.5)$ V、$(\beta_1,\beta_2)=(2,1)\,\mathrm{mA/V^2}$、$R_S=1\,\mathrm{k}\Omega$。在 $M_2$ 边界，$v=2.300$ V，故 $I=\tfrac12(1)(0.7)^2(1+0.2\times0.7)=0.2793$ mA。令饱和的 $M_1$ 流过该电流，求得 $V_S=0.6725$ V、$V_{in}=0.3932$ V。$M_1$ 过驱动为 $V_{b1}-V_S-V_{TH}(V_S)\approx0.490\,\mathrm V$，小于 $v-V_S=1.628$ V。在 $M_1$ 边界，$V_S=0.6110$ V，$v=2-V_{TH}(0.6110)=1.174$ V，低于 PMOS 的边界电压。

| $V_{in}$ (V) | 0 | 0.277 | 0.350 | 0.393 | 0.500 | 1.092–3.000 |
|---|---:|---:|---:|---:|---:|---:|
| $V_{out}$ (V) | 0.602 | 1.174 | 1.880 | 2.300 | 2.584 | 3.000 |

双饱和区宽约 0.117 V，在 0.350 V 处 $A_v\approx9.69$。两处边界的相邻公式均给出相同的直流解。同一示例若取 $\lambda=0$，则 $V_{in}^*=0.423$ V，其竖直平衡段由 1.163 V 到 2.300 V。

![数值示例曲线](/q/R096/solution-plot.zh.svg)
