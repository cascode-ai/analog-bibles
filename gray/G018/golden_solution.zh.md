# 参考答案 - G018

## 参考答案

室温下取热电压 $V_T = 26\,\mathrm{mV}$，在 $I_C = 2\,\mathrm{mA}$ 处采用正向放大区混合 $\pi$ 模型（控制电压 $v_1 = v_{B'} - v_E$，受控电流源 $g_m v_1$ 由 C′ 指向 E；题目未给出 $r_\mu$ 和 $r_{ex}$，故 $r_\mu$ 视为开路、$r_{ex} = 0$）：

| 元件 | 关系式 | $I_C = 2\,\mathrm{mA}$ 时数值 |
|---|---|---|
| $g_m$ | $I_C / V_T$ | $76.9\,\mathrm{mA/V}$（$76.9\,\mathrm{mS}$） |
| $r_\pi$ | $\beta_0 / g_m$ | $1.30\,\mathrm{k\Omega}$ |
| $r_o$ | $V_A / I_C$ | $20.0\,\mathrm{k\Omega}$ |
| $C_\pi$ | $\tau_F g_m + C_{je}$（$C_b = 19.2\,\mathrm{pF}$，$C_{je} \approx 3.4\,\mathrm{pF}$） | $22.6\,\mathrm{pF}$ |
| $C_\mu$、$C_{cs}$ | 题给偏置电压下数值 | $0.6\,\mathrm{pF}$、$2\,\mathrm{pF}$ |
| $r_b$、$r_c$ | 题给寄生电阻 | $150\,\Omega$、$150\,\Omega$ |

- 由 1 mA 测量值（$f = 50\,\mathrm{MHz}$ 时 $|\beta| = 9 \ll \beta_0 = 100$）：$f_T \approx |\beta|f = 450\,\mathrm{MHz}$（精确单极点式得 $452\,\mathrm{MHz}$）。
- 由 $\tau_T = \dfrac{1}{2\pi f_T} = \tau_F + \dfrac{C_{je}+C_\mu}{g_{m1}}$，1 mA 时 $1/g_{m1} = 26\,\Omega$：$C_{je}+C_\mu = (353.7 - 250)\,\mathrm{ps}/26\,\Omega = 3.99\,\mathrm{pF}$，得 $C_{je} = 3.39\,\mathrm{pF}$（在 2 mA 处近似保持不变）。
- 2 mA 时：$C_b = \tau_F g_m = 19.2\,\mathrm{pF}$，$C_\pi = C_b + C_{je} = 22.6\,\mathrm{pF}$（对应 $f_T \approx 527\,\mathrm{MHz}$）。

![IC = 2 mA 时的完整混合 π 小信号等效电路](/q/G018/solution-hybrid-pi.zh.svg)

## 评分说明

- +2：$C_\pi$ 在 22.0–23.2 pF 范围内（由 $f_T \approx 450$ MHz 提取并扣除 $C_\mu$ 得到 $C_{je} \approx 3.3$–3.4 pF），$g_m$、$r_\pi$、$r_o$ 正确，且题给的 $r_b$、$r_c$、$C_\mu$、$C_{cs}$ 连接位置正确。
- +1：有一处计算疏漏；或在提取 $C_{je}$ 时忽略 $C_\mu$（将 1 mA 处的 $C_\pi$ 直接取为 $g_m/(2\pi f_T)$，得 $C_{je} \approx 3.9$–4.0 pF、$C_\pi \approx 23.2$ pF），即使数值落入 +2 区间内仍属轻微不精确；或将 $C_{cs}$ 接在 $r_c$ 外侧的外部集电极端 C 而非 C′（集电极-衬底结沿 $r_c$ 分布，属次要建模差异，不算拓扑错误）。同时出现后两项偏差仍给 +1，不扣至 −2。
- 0：忽略 $C_{je}$（取 $C_\pi = C_b = 19.2$ pF，即未使用 50 MHz 测量值）且已说明该忽略；或因 $f_T$ 提取错误（如取 $f_T = 50$ MHz 或 $4.5$ GHz）导致 $C_\pi$ 错误，而其余元件正确。
- −2（当作确定结果断言时）：$C_\pi$ 仍保持 1 mA 处的数值、$r_o$ 或 $r_\pi$ 未随电流缩放、拓扑错误（如 $C_\mu$ 未接在 B′ 与 C′ 之间、遗漏或错接 $g_m v_1$ 或 $r_o$、$r_b$/$r_c$ 接错支路），或将自行编造的 $r_\mu$/$r_{ex}$ 数值当作题给参数。
