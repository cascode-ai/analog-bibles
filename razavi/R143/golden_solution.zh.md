证明：栅极不吸取电流，因此向下流过 $R_D$ 进入漏极的小信号电流 $i_d$，恰好就是从源极流出、向下流过 $R_S$ 的电流——无论晶体管模型如何（$g_m$、$g_{mb}$、$r_O$ 只改变 $i_d$ 的大小）。于是 $v_{out1} = -i_dR_D$（$V_{DD}$ 为交流地），$v_{out2} = i_dR_S$，因此 $v_{out1}/v_{out2} = -R_D/R_S$，与 $\lambda$ 和 $\gamma$ 无关。
（用显式增益验证：$v_{out1}/v_{in} = -g_mr_OR_D/[R_D + r_O + R_S + (g_m+g_{mb})R_Sr_O]$，$v_{out2}/v_{in} = g_mr_OR_S/[\ldots]$，两者分母相同。）
