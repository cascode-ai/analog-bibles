# 详细解答 - G074

图 1 中，两只匹配的 NPN 管各经一个 $R_C$ 将集电极接至 $+V_{CC}$，并共用一个发射极节点。尾电流源置零后，该节点只经 $R_{\text{TAIL}}$ 接至 $-V_{EE}$。采用正向放大区的混合 $\pi$ 小信号模型，按题意忽略 $r_b$、$r_\mu$ 和 $r_o$。先由小信号指标求偏置电流和电阻，再检查直流工作点。

### 1. 由输入电阻求偏置电流

差模激励在 $Q_1$ 的基极施加 $+v_{id}/2$，在 $Q_2$ 的基极施加 $-v_{id}/2$。由对称性，两管的发射极增量电流大小相等、方向相反，经尾电阻的增量电流之和为零，因此公共发射极节点在差模下为交流地。若 $i_b$ 为流入 $Q_1$ 基极的增量电流，则 $i_b=(v_{id}/2)/r_\pi$，故 $R_{id}=2r_\pi$。

模型给出 $r_\pi=\beta_0/g_m$ 和 $g_m=I_C/V_T$，其中 $I_C$ 为每管的静态集电极电流。因此
$$
r_\pi=\frac{R_{id}}{2}=\frac{2\,\mathrm{M\Omega}}{2}=1.00\,\mathrm{M\Omega},\qquad
g_m=\frac{\beta_0}{r_\pi}=\frac{200}{1.00\,\mathrm{M\Omega}}=0.200\,\mathrm{mS},
$$
$$
I_C=g_mV_T=(0.200\,\mathrm{mS})(26\,\mathrm{mV})=5.20\,\mathrm{\mu A}.
$$

### 2. 由差模增益求集电极电阻

每个集电极的电压增量为 $-g_mR_Cv_\pi$，其中 $v_\pi$ 是该管基极与发射极之间的小信号电压。发射极节点为交流地，故 $v_{c1}=-g_mR_Cv_{id}/2$、$v_{c2}=+g_mR_Cv_{id}/2$。按图 1 标出的输出极性，
$$
A_{dm}=\frac{v_{c1}-v_{c2}}{v_{id}}=-g_mR_C,\qquad
R_C=\frac{|A_{dm}|}{g_m}=\frac{500}{0.200\,\mathrm{mS}}=2.50\,\mathrm{M\Omega}.
$$

### 3. 由 CMRR 求尾电阻

计算题设的有限 CMRR 时，采用第 2 步的差分输出增益 $A_{dm}$，并将 $A_{cm}$ 定义为从共模输入到任一集电极相对地的电压增益。理想匹配时，两个集电极的共模电压增量相等，在差分输出中相消。

在两个基极施加相同的小信号电压 $v_{cm}$。两管的发射极增量电流相等，以 $i_e$ 表示其中任一支路的电流，以 $v_e$ 表示公共发射极电压的增量。由基尔霍夫电流定律，
$$
v_e=2R_{\text{TAIL}}i_e,\qquad
i_e=i_c+i_b=g_m\left(1+\frac{1}{\beta_0}\right)v_\pi,\qquad
v_\pi=v_{cm}-v_e.
$$
因两股电流均流过同一个尾电阻，第一式中出现因子 2。将前两式代入最后一式，再用任一集电极的关系 $v_c=-g_mR_Cv_\pi$，得到
$$
A_{cm}=\frac{v_c}{v_{cm}}
=\frac{-g_mR_C}{1+2g_m(1+1/\beta_0)R_{\text{TAIL}}}.
$$
由增益之比确定尾电阻：
$$
\mathrm{CMRR}=1+2g_m(1+1/\beta_0)R_{\text{TAIL}},\qquad
R_{\text{TAIL}}
=\frac{\mathrm{CMRR}-1}{2g_m(1+1/\beta_0)}
=\frac{499}{2(0.200\,\mathrm{mS})(201/200)}
\approx1.241\,\mathrm{M\Omega}.
$$
将 $1+1/\beta_0$ 近似为 1 时，得到 $R_{\text{TAIL}}\approx1.25\,\mathrm{M\Omega}$。

### 4. 求正电源电压的下限

零信号时两基极均为 $V_B=0$。每个集电极的电位为 $V_C=V_{CC}-I_CR_C$，电阻压降为 $(5.20\,\mathrm{\mu A})(2.50\,\mathrm{M\Omega})=13.0\,\mathrm V$。对发射结已正偏的 NPN 管，集电结反偏的边界为 $V_{CB}=V_C-V_B=0$，所以
$$
V_{CC,\min}=V_B+I_CR_C=13.0\,\mathrm V.
$$
在此下限处 $V_C=V_B=0$。取 $V_{CC}>13.0\,\mathrm V$ 可使两管的集电结严格反偏。

### 5. 求建立所需偏置电流的负电源电压

直流偏置采用题给的 $V_{BE(\mathrm{on})}\approx0.70\,\mathrm V$，故公共发射极电位为 $V_E=V_B-V_{BE(\mathrm{on})}\approx-0.70\,\mathrm V$。两管的直流发射极电流均流过尾电阻，每管的电流为 $I_E=I_C+I_C/\beta_F$。尾电阻从发射极节点到负电源端的压降为 $V_E+V_{EE}$，所以
$$
\frac{V_E+V_{EE}}{R_{\text{TAIL}}}=2I_C(1+1/\beta_F),\qquad
V_{EE}=V_{BE(\mathrm{on})}+2I_C(1+1/\beta_F)R_{\text{TAIL}}.
$$
两管的发射极总电流为 $2(5.20\,\mathrm{\mu A})(201/200)=10.452\,\mathrm{\mu A}$。代入第 3 步的尾电阻，得到
$$
V_{EE}\approx0.70\,\mathrm V+(10.452\,\mathrm{\mu A})(1.241\,\mathrm{M\Omega})
\approx13.67\,\mathrm V.
$$
电阻值固定后，该负电源幅值建立输入电阻指标所要求的偏置电流。两管的发射结均正偏，集电结的反偏条件由第 4 步确定。
