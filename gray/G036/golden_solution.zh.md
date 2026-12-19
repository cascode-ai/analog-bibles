# 参考答案 - G036

按弧形发射区侧壁估算，增益约在 $I_C\approx113\ \mu\mathrm A$ 时开始下降。按竖直侧壁估算，起始电流为 $72\ \mu\mathrm A$。

- 室温电子迁移率取 $\mu_n\approx1250\ \mathrm{cm^2/(V\,s)}$，故 $N_D=1/(q\mu_n\rho)\approx10^{16}\ \mathrm{cm^{-3}}$。
- 高注入起点满足基区发射结边缘的过剩空穴浓度 $\Delta p(0)\approx N_D$。在宽 $8\ \mu\mathrm m$、通往集电极环的基区内取线性扩散分布，可得 $I_C\approx qA\bar D_p\Delta p(0)/W_B\approx qA\bar D_pN_D/W_B$。
- $A$ 取朝向横向集电区的发射区侧壁面积。设发射区正方形边长为 $\ell$、结深为 $x_j$，按四分之一圆柱面估算得 $A=4\ell x_j(\pi/2)\approx565\ \mu\mathrm m^2$，按竖直侧壁估算得 $4\ell x_j=360\ \mu\mathrm m^2$。

## 评分说明

- +2：$N_D \approx (0.9\text{–}1.2)\times10^{16}\ \mathrm{cm^{-3}}$，采用高注入判据 $\Delta p(0)\approx N_D$ 和 $I_C\approx qAN_D\bar D_p/W_B$，取发射区侧壁面积约 360–570 μm²（可计入或略去 $\pi/2$ 因子），结果为 70–150 μA。
- +1：判据和掺杂浓度正确，但明确说明计入了发射区底面（约 0.2–0.3 mA），或有一处计算疏漏。
- 0：方法正确但掺杂浓度偏差超过 50%，或给出结果却未说明注入水平判据。
- −2（当作确定结论给出）：把增益下降归因于其他机制并给出无关数值，取 $N_D=10^{15}\ \mathrm{cm^{-3}}$（对应 5 Ω·cm）或掺杂浓度错一个数量级，或在电流公式中颠倒 $W_B$ 与 $\bar D_p$。
