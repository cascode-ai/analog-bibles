## 参考答案

跨导 $g_{m1}$ 采用一阶平方律，输出电阻取 $r_{Oi}\approx1/(\lambda_iI_D)$，小信号增益为
$$A_v=-g_{m1}(r_{O1}\parallel r_{O2})\approx-48.8.$$

- $g_{m1}=\sqrt{2\mu_nC_{ox}(W/L)_1 I_D}\approx3.66\ \mathrm{mS}$。
- 以 $0.5\ \mu\mathrm m$ 为表 2.1 中系数的参考长度，由 $\lambda\propto1/L$ 得 $\lambda_1=0.1\ \mathrm{V^{-1}}$、$\lambda_2=0.2(0.5/2)=0.05\ \mathrm{V^{-1}}$。
- $r_{O1}\approx1/(\lambda_1 I_D)=20\ \mathrm{k\Omega}$，$r_{O2}=40\ \mathrm{k\Omega}$，且 $r_{O1}\parallel r_{O2}\approx13.33\ \mathrm{k\Omega}$。
- 因此 $A_v=-(3.66\ \mathrm{mS})(13.33\ \mathrm{k\Omega})\approx-48.8$。

若在饱和区电流式中保留 $1+\lambda |V_{DS}|$，则 $g_{m1}$ 和两个输出电阻均取决于题目未给出的静态输出电压 $V_{out,Q}$。

## 评分说明

- +2：一阶增益为 $-48.8$（容差 ±3%），且 $\lambda_2=0.05\ \mathrm{V^{-1}}$。若保留有限 $\lambda$ 的电流因子，正确缩放 $\lambda_2$、指出缺少 $V_{out,Q}$ 并给出相应的条件化增益，也可得满分。
- +1：方法正确，有一处算术错误。
- 0：正确写出 $-g_{m1}(r_{O1}\parallel r_{O2})$，但有多处算术错误。
- −2（明确作为结论）：未按 2 μm 的长度缩放 $\lambda_2$（得到约 −24.4），误用 PMOS 的跨导，只计入一个输出电阻，或得出正增益。
