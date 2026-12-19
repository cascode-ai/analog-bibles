# Detailed solution - G036

### 1. Epitaxial base doping

The collector ring lies beside the emitter, with the $n$-type epi between the two $p$ diffusions. Electron conduction in the epi gives $\rho=1/(q\mu_nN_D)$, where $q=1.6\times10^{-19}\ \mathrm C$ and $\mu_n$ is electron mobility. Using a representative room-temperature mobility of $1250\ \mathrm{cm^2/(V\,s)}$ for silicon near this resistivity gives

$$
N_D=\frac1{q\mu_n\rho}
=\frac1{(1.6\times10^{-19}\ \mathrm C)(1250\ \mathrm{cm^2/(V\,s)})(0.5\ \Omega\,\mathrm{cm})}
\approx1.0\times10^{16}\ \mathrm{cm^{-3}}.
$$

### 2. Injection level at the onset of gain roll-off

Let $x$ run from the emitter edge ($x=0$) to the collector edge ($x=W_B$) and let $\Delta p$ be the excess hole concentration in the base. In forward-active operation the reverse-biased collector junction sweeps holes out of the base, so take $\Delta p(W_B)\approx 0$. Neglecting recombination across the base gives an approximately linear profile. The outward hole diffusion current density is then

$$
J_p=-q\bar D_p\frac{d\Delta p}{dx}\approx\frac{q\bar D_p\Delta p(0)}{W_B}.
$$

Once $\Delta p(0)$ becomes comparable to $N_D$, charge neutrality requires the electron concentration to rise appreciably as well. The low-injection current law starts to break down and the gain begins to fall. Extrapolate the diffusion estimate to $\Delta p(0)\approx N_D$ to obtain $I_C\approx AJ_p\approx qA\bar D_pN_D/W_B$.

### 3. Lateral area and current

Use the sidewall facing the collector ring as the effective injection area. In this lateral transport model, holes injected downward toward the buried layer are outside the estimated lateral collector current. The emitter perimeter is $4\ell$, where $\ell=30\ \mu\mathrm m$. For a quarter-cylindrical wall the arc length is $(\pi/2)x_j$, where $x_j=3\ \mu\mathrm m$, so

$$
A=4\ell x_j\frac\pi2\approx565\ \mu\mathrm m^2=5.65\times10^{-6}\ \mathrm{cm^2}.
$$

Substituting into the onset relation from step 2 gives

$$
I_C\approx\frac{(1.6\times10^{-19}\ \mathrm C)(5.65\times10^{-6}\ \mathrm{cm^2})(10\ \mathrm{cm^2/s})(1.0\times10^{16}\ \mathrm{cm^{-3}})}{8\times10^{-4}\ \mathrm{cm}}
=113\ \mu\mathrm A.
$$

A vertical sidewall gives $A=4\ell x_j=360\ \mu\mathrm m^2$ and hence $I_C\approx72\ \mu\mathrm A$. The result is an onset estimate of roughly $0.1\ \mathrm{mA}$.
