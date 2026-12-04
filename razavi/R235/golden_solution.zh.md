# 参考答案 - R235

当 $P$ 点固定且输出支路两管均饱和时，$V_b$ 偏高 $100\ \mathrm{mV}$ 使 $I_{out}$ 增加约 $2.7\ \mu\mathrm A$（0.9%），偏低 $100\ \mathrm{mV}$ 使其减少约同样的量。

$M_3$ 的源极近似跟随 $V_b$，所以 $\Delta V_Y\approx\Delta V_b$。电流镜的栅极固定在 $V_X$。由 $V_Y=V_X$ 的标称点出发，
$$
\frac{I_{out}-I_{REF}}{I_{REF}}
=\frac{\lambda\Delta V_Y}{1+\lambda V_X}.
$$
取 $V_X\approx0.937\ \mathrm V$ 得约 $\pm0.91\%$。计入跟随器的衰减时约为 $\pm0.89\%$。

## 评分说明

- +2：由 $\Delta V_{DS2}\approx\pm100\ \mathrm{mV}$ 和沟道长度调制因子得到约 0.9–1.0%（约 2.7–3 μA） 的失配。
- +1：机制正确且倍率误差在 ±30% 以内，或只给出百分比。
- 0：机制正确，但无依据地将 $\Delta V_Y$ 取为远小于 100 mV。
- -2（当作正确结论给出时）：把 $V_{GS2}$ 改变 100 mV、认为共源共栅结构消除了失配，或误用 PMOS 的 $\lambda$。
