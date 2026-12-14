# 参考答案 - G021

## 参考答案

采用标准硅与氧化层物理常数（$\epsilon_{ox} = 3.45\times10^{-13}\,\mathrm{F/cm}$，$\epsilon_{Si} = 1.04\times10^{-12}\,\mathrm{F/cm}$，$q = 1.6\times10^{-19}\,\mathrm{C}$）：$C_{ox} = 4.31\,\mathrm{fF/\mu m^2}$，$\gamma = \sqrt{2q\epsilon_{Si}N_A}/C_{ox} = 0.0946\,\mathrm{V^{1/2}}$，$V_t = V_{t0} + \gamma(\sqrt{2\phi_f+V_{SB}} - \sqrt{2\phi_f}) = 0.646\,\mathrm{V}$，$V_{ov} = V_{GS} - V_t = 0.354\,\mathrm{V}$。因 $V_{DS} = 2\,\mathrm{V} > V_{ov}$，晶体管处于有源区（饱和区），$I_{D0} = \tfrac{1}{2}k'(W/L)V_{ov}^2 = 121.3\,\mu\mathrm{A}$（计入 $1+\lambda V_{DS}$ 时 $I_D = 127.1\,\mu\mathrm{A}$）。

| 元件 | 关系式 | 数值 |
|---|---|---|
| $g_m$ | $k'(W/L)V_{ov}(1+\lambda V_{DS})$ | $0.719\,\mathrm{mA/V}$（不计 CLM 为 $0.686\,\mathrm{mA/V}$） |
| $g_{mb}$ | $\chi g_m$，$\chi = \gamma/(2\sqrt{2\phi_f+V_{SB}}) = 0.0374$ | $26.9\,\mu\mathrm{A/V}$（不计 CLM 为 $25.7\,\mu\mathrm{A/V}$） |
| $r_o$ | $1/(\lambda I_{D0})$ | $343\,\mathrm{k\Omega}$（$I_D$ 计 CLM 时为 $328\,\mathrm{k\Omega}$） |
| $C_{gs}$ | $\tfrac{2}{3}WLC_{ox} + C_{ol}$ | $30.8\,\mathrm{fF}$（$28.8\,\mathrm{fF} + 2\,\mathrm{fF}$） |
| $C_{gd}$、$C_{gb}$ | 有源区仅交叠电容；题给 | $2\,\mathrm{fF}$、$5\,\mathrm{fF}$ |
| $C_{sb}$ | $C_{sb0}/\sqrt{1 + V_{SB}/\psi_0}$（$V_{SB} = 1\,\mathrm{V}$） | $12.8\,\mathrm{fF}$ |
| $C_{db}$ | $C_{db0}/\sqrt{1 + V_{DB}/\psi_0}$（$V_{DB} = V_{DS}+V_{SB} = 3\,\mathrm{V}$） | $8.7\,\mathrm{fF}$ |

![VGS = 1 V、VDS = 2 V、VSB = 1 V 时的四端 NMOS 小信号等效电路](/q/G021/solution-small-signal.zh.svg)

## 评分说明

- +2：拓扑正确；$V_t \approx 0.646\,\mathrm{V}$；$g_m$ 在 $0.68$–$0.73\,\mathrm{mA/V}$，$g_{mb}$ 在 $24$–$28\,\mu\mathrm{A/V}$，$r_o$ 在 $320$–$350\,\mathrm{k\Omega}$，$C_{gs}$ 在 $30$–$32\,\mathrm{fF}$，$C_{gd} = 2\,\mathrm{fF}$，$C_{gb} = 5\,\mathrm{fF}$，$C_{sb}$ 在 $12.3$–$13.4\,\mathrm{fF}$，$C_{db}$ 在 $8.3$–$9.1\,\mathrm{fF}$。
- +1：因小疏漏算错一个元件，或误用 $V_{DS}$ 代替 $V_{DB}$ 计算 $C_{db}$（约得 $10.1\,\mathrm{fF}$）。
- 0：拓扑正确但有两到三个元件错误（例如同时漏掉交叠电容且忽略 $V_t$ 的体效应）；或方法本身正确但发生单位/算术疏漏（如将 $80\,\text{Å}$ 误换算为 $8\times10^{-6}\,\mathrm{cm}$，得 $\gamma \approx 0.95\,\mathrm{V^{1/2}}$、$V_t \approx 1.06\,\mathrm{V}$），导致误判器件截止并省去 $g_m$、$g_{mb}$、$r_o$，而结电容、交叠电容和 $C_{gb}$ 正确，按计算疏漏记 0 分（不扣至 −2）。
- −2（当作确定结果断言时）：未加计算直接假定典型 $\gamma$（导致 $g_{mb}$ 偏大数倍）、在有源区误用线性区电容公式（$C_{gd} = WLC_{ox}/2$）、计算 $C_{gs} = WLC_{ox}$ 时漏掉 $2/3$、拓扑错误，或误判器件处于线性区。
