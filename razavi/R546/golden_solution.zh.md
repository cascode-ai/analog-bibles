TC 在整个范围内都为负，并随 $T$ 升高而变得更负；曲线几乎是线性的，但斜率逐渐变缓（呈 $-\ln T$ 关系）：
200 K 时 ≈ −1.36 mV/K，250 K 时 −1.41，300 K 时 −1.45，350 K 时 −1.48，400 K 时 −1.51 mV/K。曲线的斜率为 $d(\mathrm{TC})/dT = -(4+m)k/(qT)$：200 K 时为 −1.08 μV/K²，300 K 时为 −0.72，400 K 时为 −0.54。曲线向上凹（concave up）。

推导：
- 该公式是关于 $V_{BE}(T)$ 的微分方程。其解（等价于按 $V_{BE}(T + \Delta T) = V_{BE}(T) + \mathrm{TC}\cdot\Delta T$ 逐步迭代）为 $V_{BE}(T) = E_g/q + (T/T_0)(V_{BE0} - E_g/q) - (4+m)(kT/q)\ln(T/T_0)$，其中 $T_0 = 300$ K，$V_{BE0} = 0.75$ V。
- 200 K 时 $V_{BE}$ ≈ 0.891 V，300 K 时为 0.750 V，400 K 时为 0.602 V。
- 代回得 $\mathrm{TC}(T) = [V_{BE0} - (4+m)V_{T0} - E_g/q]/T_0 - (4+m)(k/q)\ln(T/T_0)$，即 $-1.449\ \mathrm{mV/K} - 0.215\ \mathrm{mV/K}\cdot\ln(T/300\ \mathrm{K})$。
- 若把 $V_{BE}$ 固定为 750 mV，会错误地得到 200 K 时 TC 为 −2.07 mV/K、400 K 时为 −1.14 mV/K（趋势相反）；这就是必须更新 $V_{BE}$ 的原因。

![200 K 到 400 K 内 V_BE 的温度系数及 V_BE](/q/R546/solution-curves.zh.svg)
