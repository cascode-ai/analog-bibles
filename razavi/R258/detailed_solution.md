# Detailed solution - R258

### Write the two stack equations

Assume matched pairs ($M_1=M_2$ and $M_3=M_4$), a fixed gate bias $V_b>V_{TH0}$, default $V_{DD}=3\ \mathrm{V}$, and $I_{REF}\ge0$. Let $\beta_{12}$ and $\beta_{34}$ be $\mu_n C_{ox}(W/L)$ for the lower and upper pairs. With the bulks grounded, the threshold depends on the source-to-bulk voltage, with Table 2.1 values $V_{TH0}=0.7\ \mathrm{V}$, $\gamma=0.45\ \mathrm{V}^{1/2}$, and $2|\phi_F|=0.9\ \mathrm{V}$.

$$V_{TH}(V_{SB})=V_{TH0}+\gamma\left(\sqrt{2|\phi_F|+V_{SB}}-\sqrt{2|\phi_F|}\right).$$

For the first-order sketch, neglect Table 2.1 channel-length modulation ($\lambda=0$ instead of $\lambda=0.1\ \mathrm{V}^{-1}$). For $V_{DS}\ge0$ and $\lambda=0$, the square-law equations are

$$
I_D=
\begin{cases}
0, & V_{GS}\le V_{TH},\\
\beta[(V_{GS}-V_{TH})V_{DS}-V_{DS}^2/2], & 0\le V_{DS}<V_{GS}-V_{TH},\\
\tfrac{\beta}{2}(V_{GS}-V_{TH})^2, & V_{DS}\ge V_{GS}-V_{TH}>0.
\end{cases}
$$

The lower gates share X, and the upper gates share $V_b$. Use the following voltages in the current law.

| Device | $V_{GS}$ | $V_{DS}$ | $V_{SB}$ |
|---|---|---|---|
| $M_2$ | $V_X$ | $V_A$ | $0$ |
| $M_4$ | $V_b-V_A$ | $V_X-V_A$ | $V_A$ |
| $M_1$ | $V_X$ | $V_B$ | $0$ |
| $M_3$ | $V_b-V_B$ | $V_{DD}-V_B$ | $V_B$ |

Apply current continuity as $I_{REF}=I_{D,2}=I_{D,4}$ and $I_{out}=I_{D,1}=I_{D,3}$, where $I_{D,k}$ is the drain current of $M_k$.

### Find the branches with both upper devices saturated

For positive current, the saturation inequalities for $M_4$ and $M_3$ are $V_X\ge V_b-V_{TH}(V_A)$ and $V_{DD}\ge V_b-V_{TH}(V_B)$, respectively. With both satisfied, the upper currents are independent of the drain voltages. At fixed $V_X$ the upper current decreases as its source voltage rises, while the lower current is nondecreasing with that node voltage. Both stacks therefore share the same current-balance root. Taking the positive overdrive from the upper saturation law gives

$$V_A=V_B,\qquad V_A+V_{TH}(V_A)=V_b-\sqrt{2I_{REF}/\beta_{34}},\qquad I_{out}=I_{REF}.$$

Since $V_A+V_{TH}(V_A)$ increases with $V_A$, raising $I_{REF}$ lowers both $V_A$ and $V_B$. Including Table 2.1 channel-length modulation ($\lambda=0.1\ \mathrm{V}^{-1}$) while both upper devices are saturated causes only a small, cascode-attenuated second-order difference between $V_B$ and $V_A$ (and between $I_{out}$ and $I_{REF}$, of order $1/(g_m r_O)$) because $V_{DS3}=V_{DD}-V_B$ differs from $V_{DS4}=V_X-V_A$, leaving the four curves qualitatively unchanged.

When $V_A\ge\sqrt{2I_{REF}/\beta_{12}}$, the lower pair is saturated and $V_X=V_{TH0}+\sqrt{2I_{REF}/\beta_{12}}$. When $0<V_A<\sqrt{2I_{REF}/\beta_{12}}$, rearrange the lower triode equation as follows.

$$
\begin{aligned}
I_{REF}&=\beta_{12}\left[(V_X-V_{TH0})V_A-\frac{V_A^2}{2}\right],\\
\frac{I_{REF}}{\beta_{12}}+\frac{V_A^2}{2}&=(V_X-V_{TH0})V_A,\\
V_X&=V_{TH0}+\frac{I_{REF}}{\beta_{12}V_A}+\frac{V_A}{2}.
\end{aligned}
$$

The two expressions for $V_X$ meet at $V_A=\sqrt{2I_{REF}/\beta_{12}}$ with the same slope. In the triode region $V_X$ rises more steeply. Positive current on this branch requires $V_b>V_{TH0}$ and $V_A>0$. As $I_{REF}$ approaches $I_{\max}=\beta_{34}(V_b-V_{TH0})^2/2$ from below, $V_A\to0^+$ and $V_X$ diverges. The model has no finite dc solution at or above this limit.

### Evaluate the example and check headroom

Use illustrative parameters $\beta_{12}=\beta_{34}=5.36\ \mathrm{mA/V^2}$ (not given in the stem) and $V_b=1.50\ \mathrm V$. As $I_{REF}\to0^+$, solve $V_A+V_{TH}(V_A)=V_b$ to get $V_A=0.66412$ V. At the lower-pair transition, substitute $V_A=\sqrt{2I_{REF}/\beta_{12}}$ into the upper saturation relation. With equal $\beta$ values, $2V_A+V_{TH}(V_A)=V_b$ gives $V_A=0.36081$ V and $I_{REF}=\beta_{12}V_A^2/2\approx0.34889$ mA.

At $I_{REF}=0.600$ mA, first solve the monotone equation

$$V_A+V_{TH}(V_A)=1.50\ \mathrm V-\sqrt{\frac{2(0.600\ \mathrm{mA})}{5.36\ \mathrm{mA/V^2}}}\approx1.02684\ \mathrm V.$$

The root lies between 0.26751 V and 0.26752 V. To check the rounded value, substitute it into the left side.

$$0.26752\ \mathrm V+0.70000\ \mathrm V+
(0.45\ \mathrm{V^{1/2}})\bigl(\sqrt{1.16752\ \mathrm V}-\sqrt{0.90000\ \mathrm V}\bigr)
\approx1.02685\ \mathrm V.$$

Now test the lower pair.

$$\sqrt{\frac{2I_{REF}}{\beta_{12}}}=
\sqrt{\frac{2(0.600\ \mathrm{mA})}{5.36\ \mathrm{mA/V^2}}}\approx0.47316\ \mathrm V>0.26752\ \mathrm V=V_A.$$

The lower pair is therefore in triode. Substituting in its inverted equation gives

$$V_X\approx0.70000\ \mathrm V+\frac{0.600\ \mathrm{mA}}{(5.36\ \mathrm{mA/V^2})(0.26752\ \mathrm V)}
+\frac{0.26752\ \mathrm V}{2}\approx1.25220\ \mathrm V.$$

To verify the assumed region of $M_4$, the saturated lower branch gives $V_X=V_{TH0}+\sqrt{2I_{REF}/\beta_{12}}$. In the triode branch, completing the square gives

$$V_X-V_{TH0}-\sqrt{2I_{REF}/\beta_{12}}
=\frac{(V_A-\sqrt{2I_{REF}/\beta_{12}})^2}{2V_A}\ge0.$$

Because this example uses $\beta_{12}=\beta_{34}$, the upper-device relation then gives $V_X-[V_b-V_{TH}(V_A)]\ge V_{TH0}-V_A>0$, since $V_A$ starts below 0.7 V and falls. The output upper device also remains saturated because $V_{DD}=3$ V and $V_b-V_{TH}(V_B)\le0.8$ V for $V_B\ge0$. The ideal branch reaches $V_X=3$ V at $I_{REF}\approx1.222$ mA and has the finite-solution limit $I_{\max}=1.7152$ mA. A supply-fed reference source cannot sustain the plotted continuation with $V_X>V_{DD}$.

![Example current transfer and node voltages with the compliance boundary](/q/R258/solution-sweep.svg)

### Other bias choices

At larger $V_b$, test the saturation inequalities instead of extending the equal-node solution automatically. If $M_4$ is in triode and $V_X<V_{DD}$, then at $V_B=V_A$ the upper output device can supply at least the reference current. The output stack balances at $V_B\ge V_A$. If the lower reference device is saturated, the two currents are still equal. If it is in triode and $V_B>V_A$, the output current is larger. The two stack equations determine the extent of this region for the specified sizes and bias.
