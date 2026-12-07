# 详细步骤 - R030

**思路：** 由电容电压求节点初值，检查截止条件，再用 KCL 判断电压是否变化。

### 初值换算与截止判据

约定每个电容的电压为上极板电位减下极板电位。把 $C_1$ 与 $C_2$ 的公共节点记为 S。$C_2$ 接于 S 与地之间，$C_1$ 接于 X 与 S 之间，因此

$$V_S(0)=3\ \mathrm{V},\qquad V_X(0)-V_S(0)=1\ \mathrm{V},\qquad V_X(0)=4\ \mathrm{V}.$$

沟道电位较低的一端是 S。栅极接 2 V，衬底接地，所以 $V_{GS}=-1\ \mathrm{V}$、$V_{SB}=3\ \mathrm{V}$。一级模型的体效应方程为

$V_{TH}=V_{TH0}+\gamma\left(\sqrt{2\Phi_F+V_{SB}}-\sqrt{2\Phi_F}\right).$

代入 $V_{TH0}=0.7\,\mathrm V$、$\gamma=0.45\,\mathrm{V^{1/2}}$、$2\Phi_F=0.9\,\mathrm V$ 和 $V_{SB}=3\,\mathrm V$，得到

$$V_{TH}=0.7\ \mathrm{V}+(0.45\ \mathrm{V}^{1/2})\big(\sqrt{0.9\ \mathrm{V}+3\ \mathrm{V}}-\sqrt{0.9\ \mathrm{V}}\big)\approx1.162\ \mathrm{V}.$$

由于 $V_{GS}<V_{TH}$，沟道截止。$\lambda$ 只影响导通电流。两个体结均反偏。

### 节点电压保持恒定

按图取 $I_X$ 从 X 流入沟道为正，令 $i_{C1}=C_1\,d(V_X-V_S)/dt$ 从 X 流向 S。忽略未画出的电容和端口漏电。在理想模型中，$I_G=I_B=0$，因此从 X 流入晶体管的电流也从晶体管流入 S。在 X 和 S 两点列 KCL，得到

$$I_X+i_{C1}=0,\qquad C_2\frac{dV_S}{dt}=I_X+i_{C1}=0.$$

因此 $C_2$ 将 S 保持在初值 3 V。沟道截止时 $I_X=0$，故 $i_{C1}=0$，$V_X-V_S$ 也保持 1 V。整个理想波形都满足起初的截止条件。

$$V_X(t)=4\ \mathrm{V},\qquad I_X(t)=0\qquad(t\ge0).$$

若将未标注的 $C_1$ 极性反取，而 $C_2$ 仍按上述约定，则 $V_X(0)=2\,\mathrm V$，X 成为电位较低的沟道端。此时 $V_{GS}=0<V_{TH}$，所以电流仍为零，$V_X$ 保持在 2 V。

实际反偏漏电可能使电压随时间变化。理想结果没有放电时间常数。

![节点 X 电压随时间变化](/q/R030/solution-vx.zh.svg)

![晶体管支路电流随时间变化](/q/R030/solution-ix.zh.svg)
