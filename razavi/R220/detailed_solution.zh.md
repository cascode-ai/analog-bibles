# 详细解答 - R220

### 右栅极接交流地，求右管源端阻抗

用 $v_{in}$ 表示小信号幅度 $V_{in1}$。匹配的两管具有相同的 $g_m$ 和有限的 $r_O$。理想尾源在小信号下开路，$V_{DD}$ 为交流地，且 $\gamma=0$。任一管从漏极流向源极的电流增量为 $i_d=g_m v_{gs}+(v_d-v_s)/r_O$。

将 $M_2$ 的栅极接交流地，在源端施加测试电压 $v_t$，令 $i_t$ 流入源端。此时 $v_Y=i_tR_D$，因此
$$i_t=g_m v_t+\frac{v_t-v_Y}{r_O},\qquad R_S=\frac{v_t}{i_t}=\frac{R_D+r_O}{1+g_mr_O}.$$

<!-- diagram: diagram-01.cir -->

测试电流流经 $R_D$，因此 $r_O$ 有限时，漏端负载会影响源端阻抗。

### 用带源极负反馈的共源级求左输出

用 $+v_{in}$ 驱动 $M_1$。其电流增量 $i$ 在 P 点流入 $R_S$。于是 $v_X=-iR_D$、$v_P=iR_S$，且
$$
i=g_m(v_{in}-iR_S)+\frac{-iR_D-iR_S}{r_O},\qquad
i[R_D+r_O+(1+g_mr_O)R_S]=g_mr_Ov_{in}.
$$

<!-- diagram: diagram-02.cir -->

由于 $(1+g_mr_O)R_S=R_D+r_O$，得 $v_X=-\tfrac12g_m(R_D\parallel r_O)v_{in}$。

### 用共栅级求右输出

$M_1$ 源端开路时小信号电流为零，故 $v_X=0$。其电流方程为 $0=g_m(v_{in}-V_T)-V_T/r_O$，于是戴维南电压 $V_T=g_mr_Ov_{in}/(1+g_mr_O)$。将左栅极接地后，用与 $M_2$ 相同的测试法得到串联电阻 $R_T=R_S$。

<!-- diagram: diagram-03.cir -->

共栅级的输入电阻为 $R_S$，因此 $v_P=V_TR_S/(R_T+R_S)=V_T/2$。流入共栅级源端并流经漏端电阻的电流为 $v_P/R_S$，从而
$$v_Y=\frac{V_T R_D}{2R_S}=+\tfrac12g_m(R_D\parallel r_O)v_{in}.$$
单边驱动时，源节点 P 的电压增量为 $V_T/2$。

### 叠加右输入的贡献

仅用 $-v_{in}$ 驱动右栅极，相当于交换 $X$ 与 $Y$，同时使单边电压增量反号。因此它在 $X$、$Y$ 上的贡献各与仅左侧驱动时相同，在 P 上的贡献为 $-V_T/2$。叠加后得到
$$
v_X-v_Y=-2g_m(R_D\parallel r_O)v_{in},\qquad
\frac{v_X-v_Y}{2v_{in}}=-g_m(R_D\parallel r_O).
$$
当 $r_O\to\infty$ 时，源端阻抗趋于 $1/g_m$，增益趋于 $-g_m R_D$。
