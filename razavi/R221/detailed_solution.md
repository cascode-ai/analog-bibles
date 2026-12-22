# Detailed solution - R221

### Symmetric bias and tail-resistor KCL

With equal DC inputs $V_0$, both devices have the same control voltage $V_0-V_P$ and the same bias current $I_0=V_P/(2R_T)$. Their common incremental transconductance is $g_m$. Defining the incremental control voltages of Fig. 4.20 as $\Delta V_1=\Delta V_{in1}-\Delta V_P$ and $\Delta V_2=\Delta V_{in2}-\Delta V_P$, in the model where each current depends only on its control voltage, such as a saturated MOSFET with channel-length modulation and body effect omitted,
$$
\Delta I_1=g_m\Delta V_1=g_m(\Delta V_{in1}-\Delta V_P),\qquad
\Delta I_2=g_m\Delta V_2=g_m(\Delta V_{in2}-\Delta V_P).
$$

<!-- diagram: diagram-01.cir -->

The current through the tail resistor changes by $\Delta V_P/R_T$. Equating that current to the sum of the two branch increments gives
$$
(2g_m+1/R_T)\Delta V_P=g_m(\Delta V_{in1}+\Delta V_{in2}).
$$
The right side vanishes for equal and opposite input increments. Since $R_T>0$ and $g_m\ge0$, $\Delta V_P=0$. Consequently $\Delta I_1=-\Delta I_2=g_m\Delta V_{in}$, and the tail current increment is also zero. For equal common-mode increments $\Delta V_{CM}$ the same equation instead gives $\Delta V_P=2g_mR_T\Delta V_{CM}/(1+2g_mR_T)$.

### Why the result extends to matched linear devices

Let $H_1$ and $H_2$ be the gains from each input separately to P, with the other input held fixed. Exchanging the two branches interchanges the excitations and leaves P and its tail resistor in place, so $H_1=H_2$. Superposition gives $\Delta V_P=H_1\Delta V_{in1}+H_2\Delta V_{in2}=0$. This proof uses symmetry of the complete linear circuit, including any upper-terminal loads. It still applies when the devices have additional matched small-signal terms.

For a finite differential input, the square-law case illustrates the limit of the linear result. With $k=\mu_n C_{ox}(W/L)$ and $u=V_0-V_P-V_{TH}$, two conducting, saturated devices give $V_P/R_T=k(u^2+\Delta V_{in}^{\,2})$. The quadratic term can shift the bias, although the first-order shift vanishes.
