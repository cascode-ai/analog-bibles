# 详细步骤 - G021

先求工作点：由工艺参数求 $\gamma$，再求 $V_{SB}=1\,\mathrm{V}$ 处计入体效应的阈值电压、过驱动电压与工作区。然后由平方律模型计算跨导和输出电阻，由沟道电荷和交叠求栅电容，由各结的反偏电压求结电容，并组装为四端小信号等效电路。

### 第 1 步 — 阈值与工作区

采用标准硅与氧化层物理常数 $\epsilon_{ox}=3.45\times10^{-13}\,\mathrm{F/cm}$、$\epsilon_{Si}=1.04\times10^{-12}\,\mathrm{F/cm}$、$q=1.6\times10^{-19}\,\mathrm{C}$（$t_{ox}=80\,\text{Å}=80\times10^{-8}\,\mathrm{cm}$）：

$$
C_{ox}=\frac{\epsilon_{ox}}{t_{ox}}=\frac{3.45\times10^{-13}\,\mathrm{F/cm}}{80\times10^{-8}\,\mathrm{cm}}=4.31\times10^{-7}\,\mathrm{F/cm^2}=4.31\,\mathrm{fF/\mu m^2},
$$
$$
\gamma=\frac{\sqrt{2q\epsilon_{Si}N_A}}{C_{ox}}=\frac{\sqrt{2(1.6\times10^{-19}\,\mathrm{C})(1.04\times10^{-12}\,\mathrm{F/cm})(5\times10^{15}\,\mathrm{cm^{-3}})}}{4.31\times10^{-7}\,\mathrm{F/cm^2}}=0.0946\,\mathrm{V^{1/2}}.
$$

在 $V_{SB}=1\,\mathrm{V}$ 处：

$$
V_t=V_{t0}+\gamma\left(\sqrt{2\phi_f+V_{SB}}-\sqrt{2\phi_f}\right)=0.6\,\mathrm{V}+(0.0946\,\mathrm{V^{1/2}})\left(\sqrt{1.6}-\sqrt{0.6}\right)\mathrm{V^{1/2}}=0.646\,\mathrm{V}.
$$

故 $V_{ov}=V_{GS}-V_t=1-0.646=0.354\,\mathrm{V}$；由于 $V_{DS}=2\,\mathrm{V}>V_{ov}$，器件处于有源区（饱和区）。记不计沟道长度调制时的平方律电流为 $I_{D0}$：

$$
I_{D0}=\frac{k'}{2}\frac{W}{L}V_{ov}^2=\frac{1}{2}(194\,\mu\mathrm{A/V^2})(10)(0.354\,\mathrm{V})^2=121.3\,\mu\mathrm{A},
$$

计入沟道长度调制因子 $1+\lambda V_{DS}=1+0.024(2)=1.048$ 时，漏极电流为 $I_D=I_{D0}(1+\lambda V_{DS})=127.1\,\mu\mathrm{A}$。

### 第 2 步 — $g_m$、$g_{mb}$ 和 $r_o$

对 $I_D=\tfrac{1}{2}k'(W/L)(V_{GS}-V_t)^2(1+\lambda V_{DS})$ 关于 $V_{GS}$ 求偏导：

$$
g_m=\frac{\partial I_D}{\partial V_{GS}}=k'\frac{W}{L}V_{ov}(1+\lambda V_{DS})=(1.94\,\mathrm{mA/V^2})(0.354\,\mathrm{V})(1.048)=0.719\,\mathrm{mA/V}
$$

（不计 CLM 因子时为 $0.686\,\mathrm{mA/V}$）。衬底通过 $V_t$ 起背栅（back gate）作用；记 $\chi=\partial V_t/\partial V_{SB}=\gamma/(2\sqrt{2\phi_f+V_{SB}})$，

$$
\chi=\frac{0.0946}{2\sqrt{1.6}}=\frac{0.0946}{2(1.265)}=0.0374,\qquad g_{mb}=\chi g_m=(0.0374)(0.719\,\mathrm{mA/V})=26.9\,\mu\mathrm{A/V}.
$$

对 $I_D$ 关于 $V_{DS}$ 求偏导得输出电导 $g_o=\partial I_D/\partial V_{DS}=\lambda I_{D0}$，因此

$$
r_o=\frac{1}{\lambda I_{D0}}=\frac{1}{(0.024\,\mathrm{V^{-1}})(121.3\,\mu\mathrm{A})}=343\,\mathrm{k\Omega}
$$

（若采用近似式 $r_o \approx 1/(\lambda I_D)$ 并代入 $I_D=127.1\,\mu\mathrm{A}$，则得 $328\,\mathrm{k\Omega}$）。

### 第 3 步 — 电容

在有源区沟道于漏端夹断，沟道电荷向 $C_{gs}$ 贡献 $\tfrac{2}{3}WLC_{ox}$、向 $C_{gd}$ 贡献为零；交叠电容 $C_{ol}=2\,\mathrm{fF}$ 分别叠加在两者上：

$$
C_{gs}=\frac{2}{3}(10\,\mu\mathrm{m})(1\,\mu\mathrm{m})(4.31\,\mathrm{fF/\mu m^2})+2\,\mathrm{fF}=28.8\,\mathrm{fF}+2\,\mathrm{fF}=30.8\,\mathrm{fF},\qquad C_{gd}=2\,\mathrm{fF},\qquad C_{gb}=5\,\mathrm{fF}.
$$

源-衬底结反偏电压为 $V_{SB}=1\,\mathrm{V}$，漏-衬底结反偏电压为 $V_{DB}=V_{DS}+V_{SB}=3\,\mathrm{V}$。采用单边突变结公式 $C=C_0/\sqrt{1+V_R/\psi_0}$（$\psi_0=0.7\,\mathrm{V}$）：

$$
C_{sb}=\frac{20\,\mathrm{fF}}{\sqrt{1+1/0.7}}=12.8\,\mathrm{fF},\qquad
C_{db}=\frac{20\,\mathrm{fF}}{\sqrt{1+3/0.7}}=8.7\,\mathrm{fF}.
$$

### 第 4 步 — 等效电路

- $C_{gs}=30.8\,\mathrm{fF}$ 接在 G 与 S 之间，$C_{gd}=2\,\mathrm{fF}$ 接在 G 与 D 之间，$C_{gb}=5\,\mathrm{fF}$ 接在 G 与 B 之间；
- 受控电流源 $g_mv_{gs}$（$g_m=0.719\,\mathrm{mA/V}$）与 $g_{mb}v_{bs}$（$g_{mb}=26.9\,\mu\mathrm{A/V}$）并联接在 D 与 S 之间，箭头均由 D 指向 S；
- $r_o=343\,\mathrm{k\Omega}$ 接在 D 与 S 之间；
- $C_{sb}=12.8\,\mathrm{fF}$ 接在 S 与 B 之间，$C_{db}=8.7\,\mathrm{fF}$ 接在 D 与 B 之间。

![VGS = 1 V、VDS = 2 V、VSB = 1 V 时的四端 NMOS 小信号等效电路](/q/G021/solution-small-signal.zh.svg)
