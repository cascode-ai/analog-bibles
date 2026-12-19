# 详细解答 - G036

### 1. 外延基区的掺杂浓度

集电极环位于发射区侧面，两个 $p$ 型扩散区之间的 $n$ 型外延层是基区。外延层由电子导电，故 $\rho=1/(q\mu_nN_D)$，其中 $q=1.6\times10^{-19}\ \mathrm C$，$\mu_n$ 为电子迁移率。取此电阻率附近室温硅的代表值 $1250\ \mathrm{cm^2/(V\,s)}$，得

$$
N_D=\frac1{q\mu_n\rho}
=\frac1{(1.6\times10^{-19}\ \mathrm C)(1250\ \mathrm{cm^2/(V\,s)})(0.5\ \Omega\,\mathrm{cm})}
\approx1.0\times10^{16}\ \mathrm{cm^{-3}}.
$$

### 2. 增益开始下降时的注入水平

取 $x$ 沿发射结边缘（$x=0$）指向集电结边缘（$x=W_B$），以 $\Delta p$ 表示基区内的过剩空穴浓度。正向放大时，反偏集电结将空穴扫出基区，故取 $\Delta p(W_B)\approx0$。忽略基区复合时，空穴浓度近似线性分布，沿集电区方向的空穴扩散电流密度为

$$
J_p=-q\bar D_p\frac{d\Delta p}{dx}\approx\frac{q\bar D_p\Delta p(0)}{W_B}.
$$

当 $\Delta p(0)$ 与 $N_D$ 相当时，为维持电中性，电子浓度也须明显上升。低注入电流关系开始失效，增益随之下降。将扩散电流估算外推至 $\Delta p(0)\approx N_D$，得到 $I_C\approx AJ_p\approx qA\bar D_pN_D/W_B$。

### 3. 横向注入面积与集电极电流

有效注入面积取朝向集电极环的发射区侧壁。在这一横向输运模型中，向下方埋层注入的空穴不计入所估算的横向集电极电流。发射区周长为 $4\ell$，其中 $\ell=30\ \mu\mathrm m$。侧壁取四分之一圆柱面时，弧长为 $(\pi/2)x_j$，其中 $x_j=3\ \mu\mathrm m$，故

$$
A=4\ell x_j\frac\pi2\approx565\ \mu\mathrm m^2=5.65\times10^{-6}\ \mathrm{cm^2}.
$$

代入第 2 步的起始电流关系，得

$$
I_C\approx\frac{(1.6\times10^{-19}\ \mathrm C)(5.65\times10^{-6}\ \mathrm{cm^2})(10\ \mathrm{cm^2/s})(1.0\times10^{16}\ \mathrm{cm^{-3}})}{8\times10^{-4}\ \mathrm{cm}}
=113\ \mu\mathrm A.
$$

若按竖直侧壁计算，$A=4\ell x_j=360\ \mu\mathrm m^2$，得 $I_C\approx72\ \mu\mathrm A$。因此增益开始下降的电流约为 $0.1\ \mathrm{mA}$。
