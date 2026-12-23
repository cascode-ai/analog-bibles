# 详细步骤 - G275

以受控源 $g_mv_{gs}$ 为参考元件。在输入电流源置零（开路）时求其回归比，再求渐近增益 $A_\infty$（$g_m\to\infty$）和直接馈通 $d$（$g_m=0$），并用布莱克曼阻抗公式求两个端口的电阻。回归比分析对任意线性电路都是精确的；本题中由于栅极不取电流且 $r_o=\infty$，每个量都有简洁的闭式表达。

### 第 1 步 — 跨导

假设 NMOS 晶体管工作在饱和区：

$$
g_m=\sqrt{2k'(W/L)I_D}=\sqrt{2\left(180\ \mu\mathrm{A/V^2}\right)(100)(0.5\ \mathrm{mA})}=4.243\ \mathrm{mA/V}.
$$

（未舍入值：$g_m = 3\sqrt{2}\ \mathrm{mA/V} \approx 4.2426\ \mathrm{mA/V}$。）

### 第 2 步 — 回归比

$i_i=0$（输入开路）时，栅极节点只与 $R_F$ 相连，因此 $R_F$ 中没有电流，$v_g=v_d$。断开受控源 $g_mv_{gs}$（方向从漏极到地），用从漏极节点抽出到地的独立测试电流 $i_t$ 代替。它只流过 $R_L$，故 $v_d=-i_tR_L$，$v_{gs}=v_g=v_d=-i_tR_L$。返回电流为 $i_r=g_mv_{gs}=-g_mR_L\,i_t$，因此

$$
\mathcal R=-\frac{i_r}{i_t}=g_mR_L=(4.2426\ \mathrm{mA/V})(15\ \mathrm{k\Omega})=63.64 \approx 63.6 .
$$

它大于二端口环路增益（$g_m(R_L\|R_F)\approx 55.3$），因为输入开路时 $R_F$ 不构成漏极负载。

### 第 3 步 — 渐近增益、馈通与跨阻

当 $g_m\to\infty$ 时，有限漏极电流要求 $v_{gs}\to0$，栅极为虚地，$i_i$ 全部流过 $R_F$：$A_\infty=-R_F=-100\ \mathrm{k\Omega}$。

当 $g_m=0$ 时，晶体管等效开路（$r_o=\infty$），$i_i$ 经 $R_F$ 流入 $R_L$，故 $d=v_o/i_i|_{g_m=0}=+R_L=15\ \mathrm{k\Omega}$。

代入渐近增益公式 $A = A_\infty\frac{\mathcal R}{1+\mathcal R}+\frac{d}{1+\mathcal R}$：

$$
\frac{v_o}{i_i}=(-100\ \mathrm{k\Omega})\frac{63.64}{64.64}+\frac{15\ \mathrm{k\Omega}}{64.64}=-98{,}453\ \Omega+232\ \Omega=-98{,}221\ \Omega\approx-98.2\ \mathrm{k\Omega},
$$

与精确闭式 $R_L(1-g_mR_F)/(1+g_mR_L)$ 相等。

### 第 4 步 — 输入电阻与输出电阻（布莱克曼公式）

布莱克曼阻抗公式为 $R_{\text{port}} = R_{\text{port}}(g_m=0)\,\dfrac{1+\mathcal R(\text{short})}{1+\mathcal R(\text{open})}$：

- 输入端：$g_m=0$ 时，$i_i$ 看到 $R_F+R_L=115\ \mathrm{k\Omega}$。输入端短路迫使 $v_{gs}=0$，故 $\mathcal R(\text{short})=0$；输入端开路（$i_i=0$）时，$\mathcal R(\text{open})=\mathcal R=63.64$。

$$
R_{in}=\frac{R_F+R_L}{1+\mathcal R}=\frac{115\ \mathrm{k\Omega}}{1+63.64}=1.779\ \mathrm{k\Omega}\approx 1.78\ \mathrm{k\Omega}.
$$

- 输出端：$i_i=0$ 且 $g_m=0$ 时，从 $R_L$ 两端看入输出端仅看到 $R_L$（$R_F$ 只通向开路的栅极）。输出端短路使 $v_g=v_d=0$，故 $\mathcal R(\text{short})=0$；输出端口开路（保留 $R_L$）时，$\mathcal R(\text{open})=\mathcal R=63.64$。

$$
R_{out}=\frac{R_L}{1+\mathcal R}=\frac{15\ \mathrm{k\Omega}}{1+63.64}=232.1\ \Omega\approx 232\ \Omega .
$$

闭环跨阻与两个端口电阻均与直接节点分析一致；回归比方法计入了经 $R_F$ 的前馈（即 $d$ 项），而二端口方法忽略了它。
