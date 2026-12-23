# Golden Solution - R360

## Reference answer

With $R_0 = R_D\|r_O$ and $f_0 = 1/(2\pi R_0C_L)$, the output PSD is
$$S_{out}(f) = \left[4kT\left(\gamma g_m + \frac{1}{R_D}\right) + \frac{g_m^2K}{C_{ox}WL}\cdot\frac{1}{f}\right]\frac{R_0^2}{1 + (f/f_0)^2}$$
and integrating from $f_L$ to $f_H$:
$$\overline{V_{n,out,th}^2} = 4kT\left(\gamma g_m + \frac{1}{R_D}\right)R_0^2 f_0\left[\tan^{-1}\frac{f_H}{f_0} - \tan^{-1}\frac{f_L}{f_0}\right]$$
$$\overline{V_{n,out,1/f}^2} = \frac{g_m^2KR_0^2}{C_{ox}WL}\cdot\frac12\ln\!\left[\frac{f_H^2\,(f_0^2 + f_L^2)}{f_L^2\,(f_0^2 + f_H^2)}\right]$$
Total = sum of the two.

- Noise currents of $M_1$ (thermal and flicker, the latter $g_m^2K/(C_{ox}WLf)$) and of $R_D$ flow into $R_0\|C_L$; $r_O$ is noiseless.
- $\int \dfrac{df}{1+(f/f_0)^2} = f_0\tan^{-1}(f/f_0)$ and $\int \dfrac{df}{f[1+(f/f_0)^2]} = \tfrac12\ln\dfrac{f^2}{1+(f/f_0)^2}$.
- Checks: for $f_H \ll f_0$ the terms become $4kT(\gamma g_m + 1/R_D)R_0^2(f_H - f_L)$ and $\dfrac{g_m^2KR_0^2}{C_{ox}WL}\ln\dfrac{f_H}{f_L}$; for $f_L \to 0$, $f_H \to \infty$ the thermal part becomes $kT(\gamma g_m + 1/R_D)R_0/C_L$.

## Grading notes

+2: correct output PSD with $R_0 = R_D\|r_O$ and the single pole $f_0 = 1/(2\pi R_0C_L)$, and both integrals correct (arctangent and logarithmic forms or algebraically equivalent forms, e.g., substituting $R_0^2f_0 = R_0/(2\pi C_L)$ in the thermal term or writing the $1/f$ integral factor as $\ln(f_H/f_L) - \tfrac12\ln\frac{1+(f_H/f_0)^2}{1+(f_L/f_0)^2}$); giving the total output noise as either mean-square voltage ($\overline{V_{n,out,th}^2} + \overline{V_{n,out,1/f}^2}$) or rms voltage ($\sqrt{\overline{V_{n,out,th}^2} + \overline{V_{n,out,1/f}^2}}$) is accepted. +1: correct PSD and one integral right, while the other has a minor slip without the −2 conceptual or dimensional errors below (e.g., writing the $1/f$ integral factor as $\ln(f_H/f_L)$ without the pole correction while stating it as a low-frequency $f_H \ll f_0$ approximation). 0: correct PSD with both integrals missing or algebraically wrong (without the −2 conceptual or dimensional errors below), or $r_O$ ignored consistently throughout (using $R_D$ in place of $R_0$ in both the PSD and $f_0$) with otherwise correct work. −2 (asserted as fact): $r_O$ counted as a noise source (adding $4kT/r_O$), the $1/f$ flicker noise integrated as if white, the pole frequency $1/(2\pi R_DC_L)$ used while claiming $\lambda \neq 0$ is included in the output resistance, the gate-referred flicker noise not converted to output via $g_m^2$ (or $|A_v|^2$), or a dimensionally wrong result.
