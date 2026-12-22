# 参考答案 - G074

## 参考答案

取 $R_C=2.50\,\mathrm{M\Omega}$、$R_{\text{TAIL}}\approx1.241\,\mathrm{M\Omega}$。正电源的下限为 $V_{CC}=13.0\,\mathrm V$，达到所需偏置时，负电源 $-V_{EE}$ 的幅值为 $V_{EE}\approx13.67\,\mathrm V$。

### 偏置与集电极电阻

两只匹配的 NPN 管共用一个发射极节点，每个集电极各经一个 $R_C$ 接至 $+V_{CC}$。忽略 $r_b$、$r_\mu$ 和 $r_o$，由差模对称性得 $R_{id}=2r_\pi$，图示两集电极之间的差模输出增益为 $A_{dm}=v_{od}/v_{id}=-g_mR_C$。

$$
r_\pi=\frac{R_{id}}{2}=1.00\,\mathrm{M\Omega},\qquad
g_m=\frac{\beta_0}{r_\pi}=0.200\,\mathrm{mS},\qquad
I_C=g_mV_T=5.20\,\mathrm{\mu A},\qquad
R_C=\frac{500}{g_m}=2.50\,\mathrm{M\Omega}.
$$

### 尾电阻

CMRR 采用差分输出增益 $A_{dm}$ 和任一集电极相对地的共模增益 $A_{cm}$。共模激励下，两股相等的发射极增量电流流过同一个 $R_{\text{TAIL}}$，故每侧的等效发射极电阻为 $2R_{\text{TAIL}}$。由 $i_e=(1+1/\beta_0)g_mv_\pi$，其中 $v_\pi$ 为基极与发射极之间的小信号电压，得

$$
A_{cm}=\frac{-g_mR_C}{1+2g_m(1+1/\beta_0)R_{\text{TAIL}}},\qquad
R_{\text{TAIL}}
=\frac{\mathrm{CMRR}-1}{2g_m(1+1/\beta_0)}
=\frac{499}{2(0.200\,\mathrm{mS})(201/200)}
\approx1.241\,\mathrm{M\Omega}.
$$

### 电源电压

零信号时 $V_B=0$、$V_C=V_{CC}-I_CR_C$。集电结零偏边界为 $V_C=V_B$，由此得
$$
V_{CC,\min}=I_CR_C=(5.20\,\mathrm{\mu A})(2.50\,\mathrm{M\Omega})=13.0\,\mathrm V.
$$
若要求集电结严格反偏，取 $V_{CC}>13.0\,\mathrm V$。

公共发射极电位为 $-V_{BE(\mathrm{on})}$，两管的直流发射极电流均流过 $R_{\text{TAIL}}$，因此
$$
V_{EE}=V_{BE(\mathrm{on})}+2I_C(1+1/\beta_F)R_{\text{TAIL}}
\approx 0.70\,\mathrm V+(10.452\,\mathrm{\mu A})(1.241\,\mathrm{M\Omega})
\approx 13.67\,\mathrm V.
$$
电阻选定后，该电源幅值建立所需的偏置电流。

## 评分说明

- +2 分：关系式正确，得 $I_C\approx5.2\,\mathrm{\mu A}$、$R_C\approx2.5\,\mathrm{M\Omega}$、$R_{\text{TAIL}}\approx1.24$–$1.25\,\mathrm{M\Omega}$、$V_{CC,\min}\approx13\,\mathrm V$、$V_{EE,\min}\approx13.5$–$13.8\,\mathrm V$。尾电阻采用高 $\beta$ 近似可接受。若明确说明并合理解释另一种偏置判据，例如按饱和压降近似取最小 $V_{CE}$ 为 $0.2$–$0.3\,\mathrm V$，则 $V_{CC,\min}\approx12.5$–$12.7\,\mathrm V$ 亦可接受。
- +1 分：一个量有小错，或计算 $V_{EE}$ 时漏掉 $V_{BE}$ 项。
- 0 分：电阻值正确，但电源电压错误或缺失。
- −2 分：断言 $R_{id}=r_\pi$（得 $I_C=2.6\,\mathrm{\mu A}$）、将差分输出增益的幅值写为 $g_mR_C/2$、写成 $\mathrm{CMRR}=g_mR_{\text{TAIL}}$，或因这类错误使电源电压差一个 2 倍因子。
