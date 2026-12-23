$\dfrac{v_{out}(s)}{v_{in}(s)} = \dfrac{1}{1 + s R_{on1} C_{tot}} = \dfrac{1}{1 + s/\omega_p}$：具有单位直流增益、无有限零点的单极点低通响应，按完整的一级（Level-1）小信号模型（按题意忽略未给出几何尺寸的 M1 源/漏结电容），

$$\frac{v_{out}(s)}{v_{in}(s)} = \frac{1}{1 + s/(1.17\times10^{10}\ \mathrm{rad/s})}, \qquad \omega_p = \frac{1}{R_{on1}C_{tot}} = 1.17\times10^{10}\ \mathrm{rad/s}\ (f_p = 1.86\ \mathrm{GHz}),$$

其中 $R_{on1} = 1.84\ \mathrm{k\Omega}$，$C_{tot} = 46.5\ \mathrm{fF}$（时间常数 $\tau = R_{on1}C_{tot} = 85.5\ \mathrm{ps}$）。

- **直流工作点**：M2 的栅极不取直流电流，因此 $I_{D1} = 0$、$V_{DS1} = 0$、$V_{OUT} = V_{IN} = 2\ \mathrm{V}$。M1（$V_{G1} = 5\ \mathrm{V}$，$V_{GS1} = 3\ \mathrm{V}$，$V_{SB1} = 2\ \mathrm{V}$）工作在非饱和区的 $V_{DS1} = 0$ 边缘；M2（$V_{GS2} = 2\ \mathrm{V} > V_{T0}$，$V_{DS2} = 0$，$V_{SB2} = 0$）沟道强反型（非饱和区），源、漏和衬底均接地。
- **M1 的小信号电阻**：计入体效应后 $V_{T1} = 0.7 + 0.4(\sqrt{2.7} - \sqrt{0.7}) = 1.023\ \mathrm{V}$（$V_{GS1} - V_{T1} = 1.977\ \mathrm{V}$）。在 $V_{DS1} = 0$ 处 $g_{m1} = 0$ 且 $g_{mbs1} = 0$，M1 等效为接在 $v_{in}$ 与 $v_{out}$ 之间的纯电导：
  $$g_{ds1} = K'\frac{W_1}{L_1}(V_{GS1} - V_{T1}) = (110\ \mu\mathrm{A/V^2})(2.5)(1.9774\ \mathrm{V}) = 543.8\ \mu\mathrm{S} \implies R_{on1} = r_{ds1} = 1.839\ \mathrm{k\Omega} \approx 1.84\ \mathrm{k\Omega}.$$
- **$v_{out}$ 节点的全部小信号电容**：非饱和区（$L_{eff} = L$）有 $C_{gs} = \tfrac{1}{2}C_{ox}WL + \mathrm{CGSO}\cdot W$、$C_{gd} = \tfrac{1}{2}C_{ox}WL + \mathrm{CGDO}\cdot W$、$C_{gb} = \mathrm{CGBO}\cdot L$。
  - M2（三项栅电容均接到地）：$C_{g2} = C_{ox}W_2L_2 + (\mathrm{CGSO}+\mathrm{CGDO})W_2 + \mathrm{CGBO}\cdot L_2 = 39.52 + 1.76 + 2.80 = 44.08\ \mathrm{fF}$。
  - M1（栅极接 $5\ \mathrm{V}$ 直流即交流地）：$C_{gd1} = \tfrac{1}{2}C_{ox}W_1L_1 + \mathrm{CGDO}\cdot W_1 = 1.976 + 0.44 = 2.416\ \mathrm{fF}$，直接并联在 $v_{out}$ 与交流地之间（$C_{gs1}$ 跨接在理想电压源 $v_{in}$ 与交流地之间，不影响传递函数；$C_{gb1}$ 短接于交流地与地之间；$C_{bs1}, C_{bd1}$ 按题意忽略）。
  - 节点总电容：$C_{tot} = C_{g2} + C_{gd1} = 44.08 + 2.416 = 46.50\ \mathrm{fF}$。
- **常见手算近似下的结果**（均以未舍入的 $R_{on1} = 1.839\ \mathrm{k\Omega}$ 计算）：

| $v_{out}$ 处电容模型 | $C$ (fF) | $\omega_p$ (rad/s) | $f_p$ (GHz) |
|---|---:|---:|---:|
| 完整一级小信号模型（$C_{g2} + C_{gd1}$） | $46.50$ | $1.17\times10^{10}$ | $1.86$ |
| 仅计 M2 栅电容（$C_{g2}$，忽略 $C_{gd1}$） | $44.08$ | $1.23\times10^{10}$ | $1.96$ |
| 仅计 M2 栅氧与源/漏交叠电容（忽略 $C_{gd1}$ 与 $\mathrm{CGBO}$） | $41.28$ | $1.32\times10^{10}$ | $2.10$ |
| 仅计 M2 栅氧电容（$C_{ox}W_2L_2$） | $39.52$ | $1.38\times10^{10}$ | $2.19$ |

## 评分说明

- **+2 分**：给出直流增益为 1 的一阶低通传递函数 $1/(1 + sR_{on1}C)$；将 M1 识别为工作在非饱和区（$V_{DS1} = 0$）的电阻并计入体效应（$V_{T1} \approx 1.02\ \mathrm{V}$，$R_{on1} \approx 1.84\ \mathrm{k\Omega}$）；正确由反型后的 M2 栅电容计算 $v_{out}$ 处总电容，无论是否计入交叠电容和 M1 的 $C_{gd1}$（$C \approx 39.5\text{–}46.5\ \mathrm{fF}$，允许轻微舍入至 $39\text{–}47\ \mathrm{fF}$），得到 $\omega_p \approx 1.15\text{–}1.45\times10^{10}\ \mathrm{rad/s}$（$1.8\text{–}2.3\ \mathrm{GHz}$）。将 $V_{DS1} = 0$ 表述为三极管区（线性区）的边缘是准确的，只要按线性区电导 $g_{ds1}$ 建模即不扣分。
- **+1 分**：其余均正确但忽略了 M1 的体效应（$V_{T1} = 0.7\ \mathrm{V}$，$R_{on1} \approx 1.58\ \mathrm{k\Omega}$，按所保留的电容项不同给出 $\omega_p \approx 1.36\text{–}1.60\times10^{10}\ \mathrm{rad/s}$）；或出现一处轻微算术/舍入失误但最终 $\omega_p$ 仍落在 +2 分范围内。
- **0 分**：电路结构正确（直流增益为 1 的一阶 RC 低通），但 $R_{on1}$ 或 $C$ 的计算错误使 $\omega_p$ 偏离 +2 分范围（例如将 M1 氧化层电容算大 10 倍得到 $C \approx 58\text{–}64\ \mathrm{fF}$、$\omega_p \approx 0.9\times10^{10}\ \mathrm{rad/s}$，或 $R_{on1}$、$C$ 约差 2 倍）。
- **−1 分**：低通结构概念正确，但同时存在多处主要参数错误（例如既忽略体效应又算错 $C$），或仅给出通用符号形式而未计算 $R_{on1}$ 与 $C$ 的数值。
- **−2 分**（作为事实断言）：将 M1 当作饱和区放大器或源极跟随器分析、得到高通响应或非 1 的直流增益、仅将 M2 电容算作几 fF 的交叠电容（漏掉反型沟道氧化层电容 $C_{ox}W_2L_2$），或 $\omega_p$ 偏离一个数量级及以上。
