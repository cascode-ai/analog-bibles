# 详细步骤 - grsim-03-15

在 $v_i=0$ 时于 $M_2$ 漏极加测试电压 $v_x$，跟踪测试电流 $i_x$ 经 $M_2$ 流入 $r_{o1}$ 的过程。反馈放大器 $M_3$ 检测 $M_2$ 的源极并反向驱动其栅极，使通常的共源共栅提升再乘以 $(1+g_{m3}r_{o3})$。由工艺数据计算 $g_m$ 和 $r_o$，求出 $R_o$，并用 ngspice 的 `.tf` 分析验证。

### 第 1 步 — 小信号参数

有效沟道长度与沟道长度调制参数为

$$
L_{\mathrm{eff}}=0.4-2(0.09)-0.1=0.12\ \mu\mathrm m,\qquad
\lambda=\frac{dX_d/dV_{DS}}{L_{\mathrm{eff}}}=\frac{0.02\ \mu\mathrm m/\mathrm V}{0.12\ \mu\mathrm m}=\frac{1}{6}\approx0.167\ \mathrm{V^{-1}}.
$$

三个晶体管均在有源区流过 $I_D=100\ \mu\mathrm{A}$，宽长比 $W/L_{\mathrm{eff}}=10/0.12=83.33$：

$$
r_o=\frac{1}{\lambda I_D}=\frac{1}{(1/6\ \mathrm{V^{-1}})(100\ \mu\mathrm A)}=60.0\ \mathrm{k\Omega},\qquad
g_m=\sqrt{2k'_n\frac{W}{L_{\mathrm{eff}}}I_D}=\sqrt{2(194\ \mu\mathrm{A/V^2})(83.33)(100\ \mu\mathrm A)}=1.798\ \mathrm{mA/V}\approx1.80\ \mathrm{mA/V},
$$

故 $g_mr_o=107.9\approx108$，$1+g_mr_o=108.9\approx109$（若直接代入舍入后的 $\lambda=0.167\ \mathrm{V^{-1}}$，则 $r_o=59.9\ \mathrm{k\Omega}$，$g_mr_o=107.7$）。

### 第 2 步 — 有源反馈下的输出电阻

$v_i=0$ 且忽略体效应（$g_{mb}=0$）时，$M_1$ 只相当于 $r_{o1}$，因此 $M_2$ 的源极变化 $v_{s2}=i_xr_{o1}$。$M_3$ 是以 $v_{s2}$ 为输入、以理想电流源 $I$（对小信号开路）为负载的共源放大器，因此 $M_2$ 的栅极变化 $v_{g2}=-g_{m3}r_{o3}v_{s2}$：

$$
v_{gs2}=v_{g2}-v_{s2}=-(1+g_{m3}r_{o3})\,i_xr_{o1}.
$$

在 $M_2$ 漏极（不计 $R$）列 KCL：

$$
i_x=g_{m2}v_{gs2}+\frac{v_x-v_{s2}}{r_{o2}}
\;\Rightarrow\;
v_x=i_x\left[r_{o1}+r_{o2}+g_{m2}r_{o1}r_{o2}(1+g_{m3}r_{o3})\right],
$$

$$
R_o=r_{o1}+r_{o2}+g_{m2}r_{o1}r_{o2}(1+g_{m3}r_{o3})
=0.12\ \mathrm{M\Omega}+(1.798\ \mathrm{mA/V})(60.0\ \mathrm{k\Omega})^2(108.9)=7.05\times10^{8}\ \Omega\approx0.705\ \mathrm{G\Omega}.
$$

（若代入舍入后的 $\lambda=0.167\ \mathrm{V^{-1}}$，得 $7.01\times10^{8}\ \Omega$。）普通共源共栅（$M_2$ 栅极接固定偏置）给出 $r_{o1}+r_{o2}+g_{m2}r_{o1}r_{o2}=6.59\ \mathrm{M\Omega}\approx6.6\ \mathrm{M\Omega}$。有源反馈使共源共栅主项乘以 $1+g_{m3}r_{o3}\approx109$（总输出电阻提高约 $107$ 倍），达到约 $0.705$ GΩ。

### 第 3 步 — SPICE 设置

用输出端的理想直流源 $V_{OUT}=2$ V 代替电阻 $R$，这样 `.tf` 报告的该源所见小信号电阻就是 $R_o$。输入 $V_I$ 由精细直流扫描确定，使 $V_{OUT}$ 提供 100 μA；$M_3$ 由理想的 100 μA 电流源偏置。由于 level-1 的 `.model` 未指定 `gamma`（默认值为 0），即使 $M_2$ 衬底接 `0` 节点也不存在体效应（$g_{mb2}=0$）。

```spice
* grsim-03-15 active cascode output resistance
VDD  vdd 0 3
I1   vdd g2 100u
VOUT out 0 2
VI   vi  0 0.705243
M1 x   vi 0 0 nch W=10u L=0.12u
M2 out g2 x 0 nch W=10u L=0.12u
M3 g2  x  0 0 nch W=10u L=0.12u
.model nch nmos level=1 kp=194u vto=0.6 lambda=0.167
.control
op
print v(x) v(g2) @m1[id] @m2[id] @m3[id]
print @m1[gds] @m2[gds] @m3[gds] @m2[gm] @m3[gm]
tf v(x) VOUT
print all
.endc
.end
```

### 第 4 步 — SPICE 结果及比较

工作点为 $V_X=0.700$ V、$V_{G2}=1.401$ V，三个器件均在有源区流过 $100.0\ \mu\mathrm{A}$：$V_{DS1}=0.700\ \mathrm{V}>V_{ov1}=0.105\ \mathrm{V}$，$V_{DS2}=1.300\ \mathrm{V}>V_{ov2}=0.101\ \mathrm{V}$，$V_{DS3}=1.401\ \mathrm{V}>V_{ov3}=0.100\ \mathrm{V}$。$V_{OUT}$ 看到的输入电阻为

$$
R_{o,\mathrm{SPICE}}=1.43\times10^{9}\ \Omega .
$$

| 量 | 手算 | ngspice |
|---|---|---|
| $r_{o1}$、$r_{o2}$、$r_{o3}$ | 各 60.0 kΩ | 66.9、72.9、73.9 kΩ |
| $g_{m2}$、$g_{m3}$ | 1.80 mA/V | 1.98、2.00 mA/V |
| $1+g_{m3}r_{o3}$ | 109 | 149 |
| $R_o$ | 0.705 GΩ（$705$ MΩ） | 1.43 GΩ |

level-1 模型的饱和区方程为 $I_D=\tfrac{1}{2}k'(W/L)V_{ov}^2(1+\lambda V_{DS})$。在固定电流 $I_D=100\ \mu\mathrm{A}$ 下：

- $r_o=(1+\lambda V_{DS})/(\lambda I_D)$ 比 $1/(\lambda I_D)$ 增大 $(1+\lambda V_{DS})$ 倍，在 $V_{DS}=0.70$、$1.30$、$1.40\ \mathrm{V}$ 处分别偏大 $12\%$–$23\%$（$r_{o1}r_{o2}r_{o3}$ 乘积增大 $1.68\times$）；
- $g_m=\sqrt{2k'(W/L)I_D(1+\lambda V_{DS})}$ 比 $\sqrt{2k'(W/L)I_D}$ 增大 $\sqrt{1+\lambda V_{DS}}$ 倍，对 $M_2$、$M_3$ 分别偏大 $10\%$–$11\%$（$g_{m2}g_{m3}$ 乘积增大 $1.23\times$）。

由于 $R_o\approx g_{m2}g_{m3}r_{o1}r_{o2}r_{o3}\propto(1+\lambda V_{DS1})(1+\lambda V_{DS2})^{3/2}(1+\lambda V_{DS3})^{3/2}$，两项综合放大 $1.68\times1.23=2.06\times$，使结果相对手算值（$\lambda=0.167\ \mathrm{V^{-1}}$ 时为 $701\ \mathrm{M\Omega}$）翻倍。将 SPICE 自身未舍入的 $g_m$ 和 $r_o$ 代入第 2 步公式，得 $1.437\times10^{9}\ \Omega$；并联输出节点上 ngspice 默认的漏–衬底电导 `gmin` $=10^{-12}\ \mathrm{S}$（$1\ \mathrm{T\Omega}$）后为 $1.435\times10^{9}\ \Omega\approx1.43\times10^{9}\ \Omega$，与 `.tf` 精确一致。（在其余合理的有源区输出偏置 $V_{OUT}=0.9$–$3.3\ \mathrm{V}$ 下，拓扑使 $V_{DS1}\approx0.70\ \mathrm{V}$、$V_{DS3}\approx1.40\ \mathrm{V}$ 基本保持不变，level-1 给出 $R_o\approx1.1$–$1.8\ \mathrm{G\Omega}$。）手算与仿真均证实输出电阻约为 1 GΩ 量级，超过普通共源共栅的 100 倍。
