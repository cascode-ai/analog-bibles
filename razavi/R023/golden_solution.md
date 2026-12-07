# Golden Solution - R023

## Reference answer

Use $V_0=3\,\mathrm V$, $U=V_b-0.7\,\mathrm V$, $\beta=\mu_nC_{ox}W/L$, and $\lambda=0.1\,\mathrm{V^{-1}}$. The current arrow gives $I_X=-C_1\,dV_X/dt$.

- $U\le0$. The ideal device is off, so $V_X=V_0$ and $I_X=0$.
- $0<U<V_0$. The device starts in saturation with $I_X=I_0(1+\lambda V_X)$, where $I_0=\beta U^2/2$. Both quantities decrease. The transition to triode occurs at $V_X=U$ and
  $t_1=(C_1/\lambda I_0)\ln[(1+\lambda V_0)/(1+\lambda U)]$.
- $U\ge V_0$. The discharge is in triode for $t>0$, starting at the boundary if $U=V_0$.

In triode,

$$I_X=\beta(UV_X-V_X^2/2)(1+\lambda V_X).$$

For every conducting case, $V_X$ and $I_X$ approach zero, with late time constant $C_1/(\beta U)$. The waveforms and their slopes join continuously at a saturation-to-triode transition. The figures use example bias, capacitance, and device size.

![Answer plot: voltage](/q/R023/solution-voltage.svg)

![Answer plot: current](/q/R023/solution-current.svg)

## Grading notes

+2: Use the current-arrow sign and Table 2.1 model, identify the relevant regions for the stated gate bias, and sketch both waveforms with their limiting values. A correctly labeled conditional sketch is acceptable. For an initial saturation interval, show decreasing current. A clearly labeled $\lambda=0$ sketch can support the answer if it also explains the nonzero-$\lambda$ correction.

+1: Identify the discharge mechanism but omit a waveform, a region condition, or the correction to an ideal constant-current approximation.

0: Give an unconditional waveform despite the unspecified $V_b$, or give an incorrect tail with otherwise sound KCL.

−2: Claim a nonzero stopping voltage for an on channel, a rising discharge voltage, or increasing current during discharge.
