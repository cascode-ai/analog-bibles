# Detailed solution - R023

**Approach:** Use the fixed gate overdrive to select the initial region, then solve the capacitor equation in each region.

### Model and initial region

The source and body are at ground potential, so $V_{GS}=V_b$, $V_{DS}=V_X$, and $V_{TH}=0.7\,\mathrm V$. Define $U=V_b-V_{TH}$, $V_0=V_X(0)=3\,\mathrm V$, and $\beta=\mu_nC_{ox}W/L$ in $\mathrm{A/V^2}$. Use the Table 2.1 Level-1 model with $\lambda=0.1\,\mathrm{V^{-1}}$ and zero leakage.

$$I_X=\begin{cases}
0,&U\le0,\\
\dfrac{\beta U^2}{2}(1+\lambda V_X),&U>0,\ V_X\ge U,\\
\beta(UV_X-V_X^2/2)(1+\lambda V_X),&U>0,\ 0\le V_X<U.
\end{cases}$$

The arrow points from the capacitor toward the drain, so $C_1\,dV_X/dt=-I_X$. For $U\le0$, the voltage remains at 3 V. For $0<U<V_0$, the initial voltage exceeds the saturation boundary $V_X=U$. For $U\ge V_0$, use the triode law for all $t>0$.

### Initial saturation when $0<U<V_0$

In saturation, $I_X=I_0(1+\lambda V_X)$. Substitute this into the capacitor equation and separate the factor $1+\lambda V_X$ to obtain

$$1+\lambda V_X(t)=(1+\lambda V_0)e^{-\lambda I_0t/C_1},\qquad I_X(t)=I_0[1+\lambda V_X(t)],\qquad I_0=\frac{\beta U^2}{2}.$$

Setting $V_X(t_1)=U$ gives

$$t_1=\frac{C_1}{\lambda I_0}\ln\!\left(\frac{1+\lambda V_0}{1+\lambda U}\right).$$

The initial current is $I_0(1+\lambda V_0)$ and the current at the boundary is $I_0(1+\lambda U)$. As $V_X$ falls, the current decreases and the voltage slope becomes less negative. In the limit $\lambda\to0$, this segment approaches constant current and a straight voltage ramp.

### Triode and the late-time limit

For saturation followed by triode, use the entry point $(t_a,V_a)=(t_1,U)$. For initial triode or a start at the boundary, use $(t_a,V_a)=(0,V_0)$. Separating the capacitor equation with the triode current gives

$$\frac{\beta(t-t_a)}{C_1}=\int_{V_X(t)}^{V_a}\frac{dv}{(Uv-v^2/2)(1+\lambda v)}.$$

Solve this equation for $V_X(t)$, then substitute into the current law. The integrand is positive on $0<v\le V_a$, so the voltage decreases. At $V_X=U$, both current laws give $I_0(1+\lambda U)$ and both give $dI_X/dV_X=\lambda I_0$. Together with KCL, this makes the voltage and current slopes continuous. At small $V_X$, $I_X\approx\beta U V_X$, so the voltage and current have exponential tails with time constant $\tau=C_1/(\beta U)$ and both tend to zero.

### Sketches and representative values

Use $\beta=1\,\mathrm{mA/V^2}$ and $C_1=1\,\mathrm{pF}$ for the plots. With $V_b=1.7\,\mathrm V$, $U=1\,\mathrm V$ and $I_0=0.5\,\mathrm{mA}$. The switching time is $(20\,\mathrm{ns})\ln(1.30/1.10)=3.34108\,\mathrm{ns}$. At 5 ns the separated triode equation gives $V_X\approx0.29383\,\mathrm V$, which gives $I_X\approx0.25802\,\mathrm{mA}$ from the current law.

| $t$ (ns) | $V_X$ (V) | $I_X$ (mA) |
| --- | --- | --- |
| 0 | 3.00000 | 0.65000 |
| 2.00000 | 1.76289 | 0.58814 |
| 3.34108 ($t_1$) | 1.00000 | 0.55000 |
| 5.00000 | 0.29383 | 0.25802 |

The additional $V_b$ examples show cutoff (0.7 V), a start at the region boundary (3.7 V), and initial triode (4.7 V). The gate bias is independent of the 3 V initial capacitor voltage. The cutoff sketch uses the model's zero-leakage assumption.

![Answer plot: voltage](/q/R023/solution-voltage.svg)

![Answer plot: current](/q/R023/solution-current.svg)
