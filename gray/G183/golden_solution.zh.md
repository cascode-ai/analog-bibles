# 参考答案 - G183

$$V_{OS} \simeq \Delta V_t + \frac{V_{ov}}{2}\left(\frac{\Delta I_{BIAS}}{I_{BIAS}} - \frac{\Delta(W/L)}{W/L}\right) - V_T\left(\frac{\Delta I_S}{I_S} + \frac{\Delta R}{R}\right)$$
其中 $\Delta V_t = V_{t3} - V_{t4}$，$\Delta I_{BIAS} = I_{BIAS3} - I_{BIAS4}$（$M_3$ 的电流源减去 $M_4$ 的电流源），$\Delta(W/L) = (W/L)_3 - (W/L)_4$，$\Delta I_S = I_{S1} - I_{S2}$，$\Delta R = R_1 - R_2$，分母取平均值。对于相互独立的失配，失调电压的标准差为
$$\sigma_{V_{OS}} = \sqrt{\sigma_{\Delta V_t}^2 + \left(\frac{V_{ov}}{2}\right)^2\left[\sigma_{\Delta I_{BIAS}/I_{BIAS}}^2 + \sigma_{\Delta(W/L)/(W/L)}^2\right] + V_T^2\left[\sigma_{\Delta I_S/I_S}^2 + \sigma_{\Delta R/R}^2\right]}.$$

- 从一个栅极经两个跟随器和公共发射极节点到另一个栅极列 KVL：$V_{ID} = (V_{GS3} + V_{BE1}) - (V_{GS4} + V_{BE2})$。
- MOS 跟随器（饱和区，忽略体效应和基极电流）：每个跟随器流过各自的偏置电流，因此 $V_{GS} = V_t + \sqrt{2I_{BIAS}/[k'(W/L)]}$，且 $\Delta V_{GS} \simeq \Delta V_t + \dfrac{V_{ov}}{2}\left(\dfrac{\Delta I_{BIAS}}{I_{BIAS}} - \dfrac{\Delta(W/L)}{W/L}\right)$。
- 双极型差分对（正向放大区）：$V_{OD} = 0$ 要求 $I_{C1}R_1 = I_{C2}R_2$，即 $I_{C1}/I_{C2} = R_2/R_1$。于是 $V_{BE1} - V_{BE2} = V_T\ln\!\left(\dfrac{I_{C1}}{I_{C2}}\cdot\dfrac{I_{S2}}{I_{S1}}\right) \simeq -V_T\left(\dfrac{\Delta R}{R} + \dfrac{\Delta I_S}{I_S}\right)$。
- 跟随器隔离了输入（栅极电流 $\approx 0$），而双极型差分对保持了其以 $V_T$ 为尺度的低失调。MOS 阈值失配直接叠加到失调上，因此通常占主导（几 mV），除非 $V_{ov}$ 很大。

## 评分说明

+2：给出全部五项贡献且权重正确（$\Delta V_t$ 权重为 $1$，$\Delta I_{BIAS}/I_{BIAS}$ 与 $\Delta(W/L)/(W/L)$ 权重为 $V_{ov}/2$ 且符号相反，$\Delta I_S/I_S$ 与 $\Delta R/R$ 权重为 $V_T$ 且符号相同），并给出平方和开方形式的标准差 $\sigma_{V_{OS}}$（若各项均正确而仅明示写作方差 $\sigma_{V_{OS}}^2$，视为轻微记号差异不扣分）；接受任意自洽的符号约定。+1：全部五项权重正确但符号与所给定义不自洽，或遗漏 $\sigma_{V_{OS}}$ 表达式。0：其中一级（MOS 跟随器或双极型差分对）正确，另一级缺失或相差系数（例如将 MOS 项写成 $V_{ov}$ 而非 $V_{ov}/2$）。-2（将错误结论当作确定结果）：声称偏置电流失配无影响、双极型项按 $V_{ov}$ 缩放、将 $\Delta V_t$ 除以增益，或在遗漏负载电阻失配的同时声称结果完整。
