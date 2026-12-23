# 详细步骤 - G140

$V_o=0$ V（负载 $R_L$ 电流为零）时，二极管 $Q_5$、$Q_6$ 使 npn 射极跟随器 $Q_2$ 与复合 pnp 管 $Q_3$–$Q_4$ 处于微导通。先假设所有晶体管工作在正向放大区（第 4 步验算），由三个关系确定各电流：从 $Q_2$ 基极到 $Q_3$ 基极的回路 KVL、输出节点 KCL，以及 $Q_2$ 基极处的 KCL（$Q_7$ 的集电极电流在 $Q_2$ 基极与二极管之间分配）。使用 $|I_C|=I_S\exp(|V_{BE}|/V_T)$，其中 $I_{Sn}=10^{-14}$ A，$I_{Sp}=10^{-15}$ A，$V_T=26$ mV，$\beta_{Fn}=150$，$\beta_{Fp}=30$。

### 第 1 步 — 回路方程

两个二极管连接的 npn 管 $Q_5$、$Q_6$ 跨接在 $Q_2$ 基极与 $Q_3$ 基极之间，支路电流为 $I_D$（其集电极电流为 $I_{C5}=I_{C6}=\alpha_{Fn}I_D=\frac{150}{151}I_D\approx I_D$，近似误差在 $0.66\%$ 以内）。结电压 $V_{BE2}$（$Q_2$ 基极到输出）与 $|V_{BE3}|$（输出到 $Q_3$ 基极）也跨接在这两点之间：

$$
V_{BE6}+V_{BE5}=V_{BE2}+|V_{BE3}|\ \Rightarrow\ \left(\frac{I_D}{I_{Sn}}\right)^2=\frac{I_{C2}}{I_{Sn}}\cdot\frac{|I_{C3}|}{I_{Sp}}
\ \Rightarrow\ I_{C2}|I_{C3}|=I_D^2\frac{I_{Sp}}{I_{Sn}}=\frac{I_D^2}{10}.
$$

### 第 2 步 — 复合 pnp 管与输出 KCL

在复合 pnp 管（$Q_3$–$Q_4$）中，$Q_3$ 的集电极电流就是 $Q_4$ 的基极电流，故 $I_{C4}=\beta_{Fn}|I_{C3}|=150|I_{C3}|$。$V_o=0$ V 无负载电流时，$Q_2$ 的发射极电流等于在输出端进入复合管的电流 $|I_{E3}|+I_{C4}$：

$$
I_{C2}\frac{151}{150}=|I_{C3}|\left(\frac{31}{30}+150\right)\ \Rightarrow\ |I_{C3}|=\frac{I_{C2}}{150.03}\approx\frac{I_{C2}}{150},
$$

从而 $I_{C4}=150|I_{C3}|\approx I_{C2}$。由于 $Q_3$ 的发射结决定了复合管的端电压（$V_{EB,\text{comp}}=|V_{BE3}|$），而 $Q_3$ 仅承载复合管电流的约 $1/\beta_{Fn}$（$I_{C,\text{comp}}\approx I_{C4}=\beta_{Fn}|I_{C3}|=\beta_{Fn}I_{Sp}\exp(|V_{BE3}|/V_T)$），因此 $Q_3$–$Q_4$ 复合管相当于一只电流增益约为 $\beta_{Fp}\beta_{Fn}$、**有效饱和电流**为 $I_{S,\text{comp}}\approx\beta_{Fn}I_{Sp}=1.5\times 10^{-13}\ \mathrm{A}=15\,I_{Sn}$ 的单只 pnp 管（而不是取 $I_{Sp}$）。

### 第 3 步 — 计入 $Q_2$ 基极电流求解

把 $|I_{C3}|=I_{C2}/150$ 代入回路方程：

$$
\frac{I_{C2}^2}{150}=\frac{I_D^2}{10}\ \Rightarrow\ I_{C2}=\sqrt{15}\,I_D=3.873\,I_D .
$$

$Q_7$ 的 0.15 mA 集电极电流供给 $Q_2$ 的基极和二极管，$I_D=0.15\ \mathrm{mA}-I_{C2}/150$。保留未舍入中间值计算：

$$
I_D=\frac{0.15\ \mathrm{mA}}{1+\sqrt{15}/150}=0.1462\ \mathrm{mA},\qquad I_{C2}=\sqrt{15}\,I_D=0.5663\ \mathrm{mA}\approx 0.566\ \mathrm{mA},
$$
$$
|I_{C3}|=\frac{0.5663\ \mathrm{mA}}{150}=3.78\ \mu\mathrm A,\qquad I_{C4}=150|I_{C3}|=0.566\ \mathrm{mA}.
$$

KVL 验算：$V_{BE2}=V_T\ln(I_{C2}/I_{Sn})=0.6438$ V，$|V_{BE3}|=V_T\ln(|I_{C3}|/I_{Sp})=0.5733$ V，二者之和 $1.2171$ V 与 $2V_D=1.2171$ V 一致（其中 $V_D=V_T\ln(I_D/I_{Sn})=0.60855$ V）。

*（精确值校验：若保留 $I_{C5}=I_{C6}=\frac{150}{151}I_D$ 以及精确输出 KCL 比例 $150.03$，$I_{C2}$ 与 $I_{C4}$ 仅变化 $0.6\%$，得 $I_D=0.1462$ mA，$I_{C5}=I_{C6}=0.1453$ mA，$I_{C2}=I_{C4}=0.563$ mA，$|I_{C3}|=3.75\ \mu$A。）*

### 第 4 步 — $Q_1$、工作区检验与小结

$Q_3$ 为 pnp 管，其基极电流 $|I_{B3}|=|I_{C3}|/\beta_{Fp}=3.776\ \mu\mathrm{A}/30=0.126\ \mu$A 从基极流出并汇入 $Q_1$ 的集电极，与 $I_D$ 相加：

$$
I_{C1}=I_D+|I_{B3}|=0.1462\ \mathrm{mA}+0.126\ \mu\mathrm A\approx 0.146\ \mathrm{mA}.
$$

**工作区检验**：$V_o=0$ V 且 $\pm V_{CC}=\pm 15$ V 时，$V_{B2}=V_{BE2}\approx +0.644$ V，$V_{B3}=V_{C1}=-|V_{BE3}|\approx -0.573$ V，$V_{C3}=V_{B4}=-15\ \mathrm{V}+V_{BE4}\approx -14.36$ V（$V_{BE4}\approx 0.644$ V）。由此得 $V_{CE2}=15.0$ V，$V_{CE4}=15.0$ V，$V_{EC3}\approx 14.36$ V，$V_{CE1}\approx 14.43$ V，$V_{EC7}\approx 14.36$ V，均远大于 $V_{CE(\text{sat})}=0.2$ V；二极管连接的 $Q_5$、$Q_6$ 满足 $V_{BC}=0$（正向放大区边界）。

| 器件 | 静态电流 |
|---|---|
| $Q_7$ | 0.15 mA |
| $Q_5$、$Q_6$ | 0.146 mA（$I_D$） |
| $Q_2$ | 0.566 mA |
| $Q_3$ | 3.78 µA |
| $Q_4$ | 0.566 mA |
| $Q_1$ | 0.146 mA |

输出器件的静态电流约为二极管电流的 3.9 倍：pnp 管 $Q_3$ 较小的 $I_S$ 被 $Q_4$ 的电流增益 $\beta_{Fn}$ 抵消有余（$I_{S,\text{comp}}\approx 15\,I_{Sn}$），因此复合管只需要较小的 $|V_{BE3}|$。
