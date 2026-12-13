取所有晶体管偏置于饱和区。Y 是 $M_3$ 的栅漏节点，$s$ 是复频率，测试电流以流入输入端为正。

忽略沟道长度调制（channel-length modulation）时：$Z_{in} = -\dfrac{g_{m3} + sC_1}{g_{m1}g_{m2}} = -\dfrac{g_{m3}}{g_{m1}g_{m2}} - s\dfrac{C_1}{g_{m1}g_{m2}}$，即负电阻（negative resistance）$-g_{m3}/(g_{m1}g_{m2})$（若 $M_2$ 与 $M_3$ 相同，则 = $-1/g_{m1}$）与负电感 $L = -C_1/(g_{m1}g_{m2})$ 串联。

- 加在输入端的测试电压 $v_{in}$ 驱动 $M_1$ 的栅极；其电流 $g_{m1}v_{in}$ 取自节点 Y，而节点 Y 的负载是二极管连接（diode-connected）的 $M_3$ 和 $C_1$：$v_Y = -g_{m1}v_{in}/(g_{m3} + sC_1)$。
- $M_2$（栅极接 Y）向输入节点注入电流 $-g_{m2}v_Y$。由于 $I_1$ 是理想的，输入电流为 $i_{in} = g_{m2}v_Y = -\dfrac{g_{m1}g_{m2}}{g_{m3}+sC_1}v_{in}$：正反馈使直流输入电导为负。
- 计入 $r_O$ 时：$Z_{in} = r_{O2}\,\Big\|\,\Big[-\dfrac{g_{m3} + 1/r_{O1} + 1/r_{O3} + sC_1}{g_{m1}g_{m2}}\Big]$。

负电感 $-C_1/B$ 属于串联支路。令 $B=g_{m1}g_{m2}$, $G=g_{m3}+1/r_{O1}+1/r_{O3}$, $g=1/r_{O2}$。将并联式通分并取虚部得

$$Z_{in}=\frac{G+sC_1}{g(G+sC_1)-B},\qquad \frac{\operatorname{Im}Z_{in}(j\omega)}{\omega}=\frac{-BC_1}{(gG-B)^2+(g\omega C_1)^2}.$$

当 $gG\ne B$ 时，端口低频等效电感为 $-BC_1/(gG-B)^2$。
