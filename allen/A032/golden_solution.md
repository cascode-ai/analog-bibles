# Golden Solution - A032

## Reference answer

$f_{\max} \approx 1.59$ MHz ($1.587$ MHz), $f_{\min} \approx 0.70$ MHz ($0.699$ MHz).

- Scaling: $f_{-3\mathrm{dB}} = 1/(2\pi RC)$ with fixed layout geometry ($R = N R_\square$, $C = A_C C_A$), so $f_{-3\mathrm{dB}} = f_{\mathrm{nom}}(R_{\mathrm{nom}}/R)(C_{\mathrm{nom}}/C)$ where $f_{\mathrm{nom}} = 1$ MHz, $R \in [0.7, 1.3]R_{\mathrm{nom}}$ ($\pm 30\%$) and $C \in [0.9, 1.1]C_{\mathrm{nom}}$ ($\pm 10\%$).
- Maximum $-3$ dB frequency (both low, $R = 0.7R_{\mathrm{nom}}$, $C = 0.9C_{\mathrm{nom}}$): $f_{\max} = 1\ \mathrm{MHz}/(0.7\times 0.9) = 1\ \mathrm{MHz}/0.63 = 1.587\ \mathrm{MHz} \approx 1.59$ MHz.
- Minimum $-3$ dB frequency (both high, $R = 1.3R_{\mathrm{nom}}$, $C = 1.1C_{\mathrm{nom}}$): $f_{\min} = 1\ \mathrm{MHz}/(1.3\times 1.1) = 1\ \mathrm{MHz}/1.43 = 0.699\ \mathrm{MHz} \approx 0.70$ MHz.

## Grading notes

+2: 1.59 MHz ($\pm 2\%$) and 0.70 MHz ($\pm 2\%$), with the worst-case combinations (both low / both high). +1: correct combinations with one arithmetic slip, or values given as 1.6 and 0.7 MHz without stating which tolerance extremes produce them. 0: only one component's tolerance used ($\approx 1.43$ and $0.77$ MHz from the resistor alone), or the tolerances added linearly ($\pm 40\%$: $\approx 1.67$ and $0.71$ MHz, or $1.4$ and $0.6$ MHz) with otherwise correct reasoning. −2 (asserted as fact): the maximum frequency attributed to the high $R$ and $C$ values, or the tolerances treated as cancelling (both extremes $\approx 1$ MHz).
