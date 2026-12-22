# 参考答案 - G058

$$
R_o=\frac{r_\pi}{r_e}(r_o+r_e)
   =(\beta_0+1)(r_o+r_e)
   =(\beta_0+1)r_o+r_\pi.
$$

当 $r_o\gg r_e$ 时，$R_o\approx(\beta_0+1)r_o$。若同时满足 $\beta_0\gg1$，则 $R_o\approx\beta_0r_o$。

进行小信号测试时，将理想输入电流源置零而开路，将 $R_C$ 视为开路，并忽略 $r_b$ 和 $r_\mu$。基极接地，$r_e$ 接在发射极与地之间，$r_o$ 接在发射极与集电极之间。在集电极施加测试电压 $v_x$，令 $i_x$ 为测试源流入集电极的电流，$v_e$ 为发射极对地电压。图 2 中受控源的箭头由地指向集电极。发射极与集电极的节点方程给出

$$
\frac{v_x-v_e}{r_o}=\frac{v_e}{r_e},
\qquad
i_x=\frac{v_x-v_e}{r_o}-g_mv_e
   =v_e\left(\frac{1}{r_e}-g_m\right)
   =\frac{v_e}{r_\pi}.
$$

最后一步用到 $r_e=\alpha_0/g_m$、$\alpha_0=\beta_0/(\beta_0+1)$ 和 $r_\pi=\beta_0/g_m$。由 $v_x=v_e(1+r_o/r_e)$ 和 $r_\pi/r_e=\beta_0+1$，取比值 $v_x/i_x$ 即得上述结果。

## 评分说明

- +2 分：给出 $R_o=(\beta_0+1)(r_o+r_e)$ 或等价的精确表达式，或者在所述近似条件下正确推得 $R_o\approx(\beta_0+1)r_o\approx\beta_0r_o$。
- +1 分：结论正确但中间有符号笔误，或者仅给出 $R_o\approx\beta_0r_o$，并附有简略但有效的论证。
- 0 分：测试电路设置正确，即输入电流源置零后开路，发射极经 $r_e$ 接地、经 $r_o$ 接集电极，但未完成代数推导。
- −2 分：断言 $R_o=r_o$、$R_o=\infty$、$R_o=r_o(1+g_mr_e)\approx2r_o$，或因模型接线错误而得出 $R_o=g_mr_or_e$ 一类的结果。
