# 详细步骤 - R024

**思路：** 用二极管连接的饱和区电流公式，对电容方程分离变量，求得两条波形。

### 端电压与电流

栅极和漏极均接于节点 $X$。源极和衬底均为地电位，因此 $V_{GS}=V_{DS}=V_X$，$V_{TH}=0.7\,\mathrm V$。当 $V_X>V_{TH}$ 时，过驱动为正且 $V_{DS}\ge V_{GS}-V_{TH}$，故使用饱和区公式。定义 $\beta=\mu_n C_{ox}W/L$，单位为 $\mathrm{A/V^2}$，并取表 2.1 的 $\lambda=0.1\,\mathrm{V^{-1}}$。电流箭头从电容指向漏极，因此

$$C_1\frac{dV_X}{dt}=-I_X,\qquad I_X=\frac{\beta}{2}(V_X-0.7\,\mathrm V)^2(1+\lambda V_X).$$

### 对电容方程积分

令 $u=V_X-0.7\,\mathrm V$、$u_0=V_X(0)-0.7\,\mathrm V=2.3\,\mathrm V$，则 $I_X=\beta u^2(a+\lambda u)/2$。分离变量，并代入初始条件，得到

$$\frac{\beta t}{2C_1}=\int_{u(t)}^{u_0}\frac{dz}{z^2(a+\lambda z)},\qquad a=1+\lambda(0.7\,\mathrm V)=1.07.$$

在 $0<u<u_0$ 时积分为正。对被积函数作部分分式分解，得到可在此区间用二分法求 $u$ 的方程。

$$\frac{\beta t}{2C_1}=\frac{1}{a}\left(\frac1u-\frac1{u_0}\right)+\frac{\lambda}{a^2}\ln\!\left[\frac{u(a+\lambda u_0)}{u_0(a+\lambda u)}\right].$$

由于 $C_1$ 和 $W/L$ 未给出，令 $T=2C_1/(\beta u_0)$，用 $t/T$ 作图。初始 $I_X/\beta=(2.3\,\mathrm V)^2(1.30)/2=3.4385\,\mathrm V^2$。当 $t/T=1$ 时，积分方程左侧为 $1/u_0$。解得 $u\approx1.03632\,\mathrm V$，所以 $V_X\approx1.73632\,\mathrm V$，$I_X/\beta\approx0.63022\,\mathrm V^2$。

### 波形与晚期极限

只要 $u>0$，电流为正，电容电压就会下降，电流也随 $u$ 减小而下降。当 $u$ 趋于零时，表示时间的积分发散，因而任意有限时刻沟道都处于饱和区。接近极限时，$a+\lambda u\to a$，积分主导项为 $1/(au)$，所以

$$V_X-0.7\,\mathrm V\sim\frac{2C_1}{\beta a t},\qquad I_X\sim\frac{2C_1^2}{\beta a t^2}.$$

采用 $\lambda=0$ 近似时，$u$ 精确等于 $u_0/(1+t/T)$，电流正比于 $(1+t/T)^{-2}$。采用表中的 $\lambda$ 时，完整波形由积分给出，晚期幂次仍如上式。实际亚阈值电流或漏电可能使放电继续到 0.7 V 以下。

![答案曲线：电压](/q/R024/solution-voltage.zh.svg)

![答案曲线：电流](/q/R024/solution-current.zh.svg)
