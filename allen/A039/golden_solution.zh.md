# 标准答案 - A039

## 参考答案

在室温默认条件下（$T = 300\ \mathrm{K}$，热电压 $V_t = kT/q = 0.0259\ \mathrm{V}$，硅外推至 $0\ \mathrm{K}$ 的带隙电压 $V_{G0} = 1.205\ \mathrm{V}$），采用 pn 结二极管模型 $I_s(T) = K T^3 \exp(-qV_{G0}/kT)$ 并在恒定正向电流 $i_D = I_D$ 下求导：

- $I_s$ 的相对温度系数：$TC_F(I_s) = \dfrac{1}{I_s}\dfrac{dI_s}{dT} \approx 0.165\ \mathrm{K^{-1}}$（$16.5\ \%/^\circ\mathrm{C}$）。
- $v_D$ 的相对温度系数：$TC_F(v_D) = \dfrac{1}{v_D}\dfrac{dv_D}{dT} \approx -2.77\times 10^{-3}\ \mathrm{K^{-1}}$（$\approx -2775\ \mathrm{ppm/^\circ C}$），对应 $\dfrac{dv_D}{dT} \approx -1.94\ \mathrm{mV/K}$。

关键公式与代入：

- 由 $\ln I_s = \ln K + 3\ln T - \dfrac{qV_{G0}}{kT}$ 得：$\dfrac{1}{I_s}\dfrac{dI_s}{dT} = \dfrac{3}{T} + \dfrac{V_{G0}}{T V_t} = \dfrac{3}{300} + \dfrac{1.205}{300\times 0.0259} = 0.0100 + 0.1551 = 0.165\ \mathrm{K^{-1}}$。
- 恒定 $I_D$ 下由 $v_D = V_t\ln(I_D/I_s)$ 得：$\dfrac{dv_D}{dT} = \dfrac{v_D}{T} - V_t\dfrac{1}{I_s}\dfrac{dI_s}{dT} = -\dfrac{V_{G0} - v_D + 3V_t}{T} = -\dfrac{0.505 + 0.0777}{300} = -1.942\ \mathrm{mV/K}$。
- 除以 $v_D = 0.7\ \mathrm{V}$ 得：$\dfrac{1}{v_D}\dfrac{dv_D}{dT} = \dfrac{-1.942\times 10^{-3}}{0.7} = -2.775\times 10^{-3}\ \mathrm{K^{-1}} \approx -2.77\times 10^{-3}\ \mathrm{K^{-1}}$。

## 评分说明

+2：给出 $I_s$ 的相对温度系数 ≈ 0.165 /K（0.16–0.17）以及 $v_D$ 的相对温度系数 ≈ −2.8×10⁻³ /K（容差 ±5%，必须为负号），并写出或体现 $dv_D/dT \approx -1.9\ \mathrm{mV/K}$（若前后一致采用 $E_g/q \approx 1.12\ \mathrm{V}$，则对应 $I_s$ 的相对温度系数 ≈ 0.154 /K、$v_D$ 的相对温度系数 ≈ −2.37×10⁻³ /K（容差 ±5%，必须为负号）及 $dv_D/dT \approx -1.66\ \mathrm{mV/K}$ 亦可）。+1：两个系数幅值正确，但漏写 $v_D$ 温度系数的负号，或漏掉 $3V_t/T$ 项（得 −2.40×10⁻³ /K）。0：两个系数仅答对其中一个，另一个错误或缺失。−2（作为事实断言）：宣称恒流下正向压降具有正温度系数、把 $I_s$ 的相对温度系数仅写成 $3/T$（0.01 /K），或未除以 $v_D$ 直接把 $dv_D/dT$（−1.94×10⁻³）声称为相对温度系数。
