---
title: "타원곡선의 moduli stack"
description: "표수가 2와 3이 아닐 때 marked point를 하나 갖는 genus 1의 stable curve의 moduli stack이 weight 4와 6의 weighted projective line임을 증명한다. 이로부터 Picard group과 Hodge bundle의 degree 1/24를 계산하고, Hodge bundle의 거듭제곱의 section이 modular form과 같음을 보인다."
excerpt: "Weierstrass equation과 weighted projective line, Picard group, modular form"

categories: [Math / Moduli of Curves]
permalink: /ko/math/moduli_of_curves/elliptic_curves
sidebar: 
    nav: "moduli_of_curves-ko"

date: 2026-12-23
weight: 16

published: false
---

$\overline{\mathcal{M}}_{g,n}$ 가운데 방정식으로 완전히 적을 수 있으면서 stack의 구조가 드러나는 가장 작은 것은 $\overline{\mathcal{M}}_{1,1}$이다. [\[스택\] §모듈라이 공간, ⁋예시 9](/ko/math/stacks/moduli_spaces#ex9){: data-lid="kw7eh" }에서는 표수 $0$에서 $\mathcal{M}_{1,1}$을 Weierstrass equation의 계수들의 공간을 $\mathbb{G}_m$으로 나눈 quotient stack으로 적었다. 이번 글에서는 이를 임의의 base 위의 family에 대하여 증명하고 node를 갖는 곡선까지 넓혀 $\overline{\mathcal{M}}_{1,1}$이 weighted projective line임을 보인다. 그럼 line bundle, 그 section, 적분이 모두 두 변수의 weighted homogeneous polynomial에 대한 계산이 된다. 

이번 글에서 $T$는 $\mathbb{K}$ 위의 locally Noetherian scheme이고, 별도의 언급이 없으면 $\operatorname{char}\mathbb{K}\neq2,3$이라 가정한다. 적분과 modular form을 다룰 때에는 $\mathbb{K}=\mathbb{C}$로 둔다. Marked point를 하나 갖는 genus $1$의 stable curve의 family를 $(\pi:\mathcal{C}\rightarrow T,\sigma)$로 적는다. 

## Weierstrass equation

$(C,p)$를 marked point를 하나 갖는 genus $1$의 stable curve라 하자. [§Stable curve, ⁋따름정리 5](/ko/math/moduli_of_curves/stable_curves#cor5){: data-lid="lzq36" }에 의하여 $\sum_v\ell_v=2g-2+n=1$이고 각 $\ell_v$는 양의 정수이므로 $C$는 irreducible이다. 즉 $C$는 smooth이거나, $\mathbb{P}^1$의 두 점을 붙인 rational curve이다. $\omega_C$는 degree가 $0$이고 $h^0(C,\omega_C)=1$이므로 ([§Nodal curve와 dualizing sheaf, ⁋명제 8](/ko/math/moduli_of_curves/nodal_curves#prop8){: data-lid="0fcug" }), $0$이 아닌 section은 integral curve $C$ 위에서 영점을 갖지 않고 $\omega_C\cong\mathcal{O}_C$이다. 

Family $(\pi:\mathcal{C}\rightarrow T,\sigma)$에 대하여 $\mathbb{E}=\pi_\ast\omega_\pi$라 하자. [§Nodal curve와 dualizing sheaf, ⁋정리 9](/ko/math/moduli_of_curves/nodal_curves#thm9){: data-lid="f6mg5" }에 의하여 이는 line bundle이고 base change와 교환되며, 따라서 $\overline{\mathcal{M}}_{1,1}$ 위의 line bundle을 정의한다. 이를 *Hodge bundle*이라 부르고 $\lambda=c_1(\mathbb{E})$라 한다. 방금 본 것에 의하여 canonical morphism $\pi^\ast\mathbb{E}\rightarrow\omega_\pi$는 각 fiber에서 isomorphism이므로 isomorphism이고, 이를 $\sigma$로 pullback하면 

$$\mathbb{E}\cong\sigma^\ast\omega_\pi\tag{1}$$

을 얻는다. 우변은 [§Universal curve와 stabilization, ⁋명제 7](/ko/math/moduli_of_curves/universal_curves#prop7){: data-lid="gz1k7" }의 cotangent line bundle $L_1$이므로, $\overline{\mathcal{M}}_{1,1}$에서는 $\lambda=\psi_1$이다. 

Weierstrass equation은 $\sigma$에서만 pole을 갖는 함수들의 관계식이다. 이 때 $\mathbb{E}$의 generator를 하나 고르면 함수들의 leading coefficient가 고정되어 방정식이 유일해진다. 

::: 명제 1
$(\pi:\mathcal{C}\rightarrow T,\sigma)$를 genus $1$의 stable curve의 family라 하고, $\eta$를 $\mathbb{E}$의 nowhere vanishing section이라 하자. 그럼 $a,b\in\mathcal{O}_T(T)$와 $x\in H^0(\mathcal{C},\mathcal{O}(2\sigma))$, $y\in H^0(\mathcal{C},\mathcal{O}(3\sigma))$가 유일하게 존재하여 $[x:y:1]$이 $\mathcal{C}$에서

$$\y^2=\x^3+a\x+b\tag{2}$$

가 정의하는 $\mathbb{P}^2_T$의 closed subscheme으로의 isomorphism이고, $\sigma$는 무한대의 점 $[0:1:0]$이며, $\pi$의 smooth locus에서 $\eta=\dd{x}/2y$이다. $a$와 $b$는 $T$의 어떤 점에서도 동시에 $0$이 되지 않는다. 
:::
::: 증명
유일성에 의하여 $T$에서 local하게 보이면 충분하므로, $T$가 affine이고 $\sigma$의 근방에서 $\sigma$를 정의하는 함수 $z$가 있어 $\sigma^\ast\eta=\sigma^\ast\dd{z}$라 하자. $n\geq1$이면 fiber $C$에서 $h^1(C,\mathcal{O}(np))=h^0(C,\omega_C(-np))=0$이고 $h^0(C,\mathcal{O}(np))=n$이므로, [§Cohomology와 base change, ⁋따름정리 8](/ko/math/moduli_of_curves/cohomology_and_base_change#cor8){: data-lid="67pwt" }에 의하여 $\pi_\ast\mathcal{O}(n\sigma)$는 rank $n$의 vector bundle이고 base change와 교환되며 $R^1\pi_\ast\mathcal{O}(n\sigma)=0$이다. $\pi_\ast\mathcal{O}(\sigma)$는 각 fiber에서 $1$이 생성하므로 $\mathcal{O}_T$이고, $n\geq2$이면 

$$0\rightarrow\pi_\ast\mathcal{O}((n-1)\sigma)\rightarrow\pi_\ast\mathcal{O}(n\sigma)\rightarrow\sigma^\ast\mathcal{O}(n\sigma)\rightarrow0$$

이 exact이다. 셋째 항은 $z^{-n}$의 class가 생성하는 free module이고, 함수의 image는 그 $z^{-n}$의 계수이다. 이 계수를 leading coefficient라 부르자. 

이제 leading coefficient가 $1$인 $x\in H^0(\mathcal{O}(2\sigma))$와 $-1$인 $y\in H^0(\mathcal{O}(3\sigma))$를 택하자. $1,x,y,x^2,xy,x^3$은 leading coefficient가 $\pm1$이고 pole의 order가 각각 $0,2,3,4,5,6$이므로 $\pi_\ast\mathcal{O}(6\sigma)$의 basis이다. $y^2$과 $x^3$의 leading coefficient는 모두 $1$이므로 $y^2-x^3$은 $1,x,y,x^2,xy$의 linear combination이다. $x$와 $y$의 선택은 $r,s,t\in\mathcal{O}_T(T)$에 대하여 $x+r$과 $y+sx+t$로 바꾸는 만큼의 여지를 가지며, $2$가 invertible이므로 $y$를 바꾸어 $xy$와 $y$의 항을, $3$이 invertible이므로 이어서 $x$를 바꾸어 $x^2$의 항을 없앨 수 있다. 거꾸로 두 쌍이 모두 (2)의 꼴의 관계식을 만족하면 $xy$와 $y$의 계수를 비교하여 $s=t=0$을, $x^2$의 계수를 비교하여 $r=0$을 얻으므로 이러한 $x,y$와 $a,b$는 유일하다. 

(2)가 정의하는 closed subscheme을 $\mathcal{W}\subseteq\mathbb{P}^2_T$라 하자. $\mathcal{W}$는 $T$ 위에서 flat이다. $\sigma$의 근방에서는 $y$가, 그 밖에서는 $1$이 $\mathcal{O}(3\sigma)$를 생성하므로 $x,y,1$은 morphism $\mathcal{C}\rightarrow\mathcal{W}$를 정의한다. 한 fiber에서 이를 $\varphi:C\rightarrow W$라 하면, $W$는 integral인 plane cubic이고 $\varphi^\ast\mathcal{O}(1)=\mathcal{O}_C(3p)$는 ample이므로 $\varphi$는 finite이고, 양변의 degree가 $3$이므로 $\varphi$는 birational이다. 따라서 $\mathcal{O}_W\rightarrow\varphi_\ast\mathcal{O}_C$는 injective이고 cokernel의 support는 유한하며, $\rchi(\mathcal{O}_W)=0=\rchi(\mathcal{O}_C)$이므로 cokernel은 $0$이다. 즉 $\varphi$는 isomorphism이고, [§Cohomology와 base change, ⁋보조정리 12](/ko/math/moduli_of_curves/cohomology_and_base_change#lem12){: data-lid="qctdt" }에 의하여 $\mathcal{C}\rightarrow\mathcal{W}$도 isomorphism이다. $a$와 $b$가 어떤 점에서 모두 $0$이면 그 fiber는 cusp을 갖는 $\y^2=\x^3$이므로 stable이 아니다. 

마지막으로 $\dd{x}/2y=\dd{y}/(3x^2+a)$는 $W$의 smooth인 affine 부분에서 $\Omega$의 generator이다. $\sigma$의 근방에서는 $x=z^{-2}(1+\cdots)$, $y=-z^{-3}(1+\cdots)$이므로 $\dd{x}/2y=(1+\cdots)\dd{z}$이고, 역시 generator이다. 한편 $\eta$는 $\omega_\pi$의 generator이므로 $\pi$의 smooth locus $\mathcal{C}^\mathrm{sm}$에서 $\dd{x}/2y=u\eta$인 unit $u$가 있고 $\sigma^\ast u=1$이다. $W$가 $x=r$에서 node를 가지면 $W$는 $y^2=(x-r)^2(x+2r)$이고 $r\neq0$이므로, 두 branch에서 $\dd{x}/2y$는 residue가 $\pm1/(2\sqrt{3r})$인 simple pole을 갖는다. [§Nodal curve와 dualizing sheaf, ⁋정리 6](/ko/math/moduli_of_curves/nodal_curves#thm6){: data-lid="11w3e" }에 의하여 $\dd{x}/2y$는 모든 fiber에서 $\omega_C$의 generator이다. 특히 $\mathcal{W}$를 $a,b$를 좌표로 갖는 $\mathbb{A}^2\setminus\{0\}$ 위의 family로 보면, total space는 smooth이고 node들의 집합의 codimension은 $2$이다. Normal domain은 codimension $1$ prime에서의 localization들의 교집합이므로 ([\[가환대수학\] §정칙국소환, ⁋명제 7](/ko/math/commutative_algebra/regular_local_rings#prop7){: data-lid="u9jns" }, [\[가환대수학\] §정칙국소환, ⁋정리 10](/ko/math/commutative_algebra/regular_local_rings#thm10){: data-lid="3fhtk" }) $\dd{x}/2y$는 $\omega_\pi$의 section으로 확장되고, 그 zero locus는 비어 있거나 codimension이 $1$이므로 확장된 section은 nowhere vanishing이다. $\mathcal{C}$는 이 family의 pullback이므로 $\mathcal{C}$에서도 같고, $u$는 $\mathcal{C}$ 전체의 unit이 되어 $\pi_\ast\mathcal{O}_\mathcal{C}=\mathcal{O}_T$의 원소이다. $\sigma^\ast u=1$이므로 $u=1$이다. 

거꾸로 진술의 조건을 만족하는 $x,y$가 주어졌다 하고, 그 leading coefficient를 각각 $\alpha,\beta$라 하자. $\sigma$는 $[0:1:0]$이므로 $x,y$는 각 fiber에서 상수가 아니고, (2)에 의하여 $p$에서의 pole의 order는 각각 $2$와 $3$이다. 따라서 $\alpha,\beta$는 unit이고 $\beta^2=\alpha^3$이며, $\sigma$에서 $\eta=\dd{x}/2y$를 비교하면 $\beta=-\alpha$이다. 그러므로 $\alpha=1$, $\beta=-1$이고, 앞의 유일성에 의하여 이러한 $x,y$와 $a,b$는 하나뿐이다. 
:::

증명에서 total space가 smooth라는 것은 $\mathbb{A}^2\setminus\{0\}$ 위의 family의 affine 부분이 $b=\y^2-\x^3-a\x$에 의하여 $a,\x,\y$를 좌표로 갖는 $\mathbb{A}^3$의 open subset이기 때문이다. Node는 이 가운데 $\y=0$과 $3\x^2+a=0$으로 주어지므로 codimension이 $2$이다. 

## Weighted projective line

$\eta$를 $u^{-1}\eta$로 바꾸면 $(u^2x,u^3y)$가 새로운 $x,y$이고, 계수는 $(u^4a,u^6b)$이다. 따라서 $\mathbb{G}_m$을

$$u\cdot(a,b)=(u^4a,u^6b)\tag{3}$$

으로 $\mathbb{A}^2$에 act하게 하면 $\eta$의 선택이 이 action으로 바뀐다. 

::: 정리 2
$\operatorname{char}\mathbb{K}\neq2,3$이라 하자. 그럼 (3)의 action에 대하여

$$\overline{\mathcal{M}}_{1,1}\cong[(\mathbb{A}^2\setminus\{0\})/\mathbb{G}_m]$$

이고, $\mathcal{M}_{1,1}$은 $4a^3+27b^2\neq0$인 open substack이다. $T$ 위의 stable curve의 family를 주는 것은 line bundle $\mathcal{L}$과 공통의 영점을 갖지 않는 $A\in H^0(T,\mathcal{L}^{\otimes4})$, $B\in H^0(T,\mathcal{L}^{\otimes6})$를 주는 것과 같고, 이 대응에서 $\mathcal{L}=\mathbb{E}$이다. 
:::
::: 증명
[\[스택\] §대수적 스택, ⁋정의 7](/ko/math/stacks/algebraic_stacks#def7){: data-lid="rlkx5" }에 의하여 우변의 $T$ 위의 object는 $\mathbb{G}_m$-torsor $P\rightarrow T$와 equivariant morphism $P\rightarrow\mathbb{A}^2\setminus\{0\}$이다. Family $(\mathcal{C},\sigma)$에 대하여 $P$를 $\mathbb{E}$의 nowhere vanishing section들의 torsor라 하고 $u\in\mathbb{G}_m$이 $\eta$를 $u^{-1}\eta$로 옮긴다고 하자. [명제 1](#prop1){: data-lid="d2w7h" }의 $a,b$는 morphism $P\rightarrow\mathbb{A}^2\setminus\{0\}$을 정의하고, 앞의 계산에 의하여 이는 (3)에 대하여 equivariant이다. 같은 말로 $A=a\eta^{\otimes4}$와 $B=b\eta^{\otimes6}$은 $\eta$의 선택과 무관한 $\mathbb{E}^{\otimes4}$와 $\mathbb{E}^{\otimes6}$의 section이다. 

두 family 사이의 isomorphism은 $\mathbb{E}$ 사이의 isomorphism을 유도하고 [명제 1](#prop1){: data-lid="p9vfa" }의 유일성에 의하여 $A,B$를 보존한다. 거꾸로 $A,B$를 보존하는 $\mathbb{E}$ 사이의 isomorphism은 (2)의 $x,y$를 $x,y$로 옮기는 곡선 사이의 isomorphism을 유일하게 정한다. 따라서 이 functor는 fully faithful이다. 

이제 $a$와 $b$가 동시에 $0$이 되지 않는 $T$ 위의 함수라 하고 (2)가 정의하는 family를 생각하자. 각 fiber $W$는 무한대에서 smooth이고, affine 부분에서 singular인 점은 $y=0$이고 $x$가 $\x^3+a\x+b$의 중근인 점이다. $(a,b)\neq(0,0)$이므로 삼중근은 없고, 중근 $r$이 있으면 $W$는 $y^2=(x-r)^2(x+2r)$이며 $r\neq0$이므로 이 점은 node이다. 따라서 $W$는 arithmetic genus가 $1$이고 많아야 하나의 node를 갖는 integral curve이며, 무한대의 점을 marked point로 하면 $\omega_W(p)$의 degree는 $1$이므로 stable이다. 이 family에 $\eta=\dd{x}/2y$를 택하면 [명제 1](#prop1){: data-lid="59i22" }의 계수는 $a,b$이다. 임의의 $\mathcal{L},A,B$는 $T$에서 local하게 이 꼴이므로 이로부터 얻는 family들은 붙고, functor는 essentially surjective이다. $W$가 smooth인 것은 $\x^3+a\x+b$의 discriminant $-4a^3-27b^2$이 $0$이 아닌 것과 동치이다. 
:::

(3)의 geometric point의 stabilizer는 $ab\neq0$이면 $\mu_2$, $a=0$이면 $\mu_6$, $b=0$이면 $\mu_4$이다. $a\neq0$인 점들은 $a=1$로 옮길 수 있고 이를 보존하는 $u$는 $\mu_4$의 원소이므로, $\overline{\mathcal{M}}_{1,1}$은 두 open substack 

$$\{a\neq0\}\cong[\mathbb{A}^1_b/\mu_4],\quad u\cdot b=u^2b,\qquad\{b\neq0\}\cong[\mathbb{A}^1_a/\mu_6],\quad u\cdot a=u^4a$$

의 합집합이다. $\operatorname{char}\mathbb{K}\neq2,3$이므로 $\mu_4$와 $\mu_6$은 étale이고 $\mathbb{A}^1_b$와 $\mathbb{A}^1_a$는 étale chart이다. 두 invariant ring은 각각 $\mathbb{K}[b^2]$과 $\mathbb{K}[a^3]$이므로, coarse moduli space는 두 affine line을 $b^2=a^{-3}$으로 붙인 $\mathbb{P}^1$이다. 이로의 morphism은

$$j=1728\cdot\frac{4a^3}{4a^3+27b^2}:\overline{\mathcal{M}}_{1,1}\rightarrow\mathbb{P}^1$$

으로 적을 수 있고, $j=\infty$는 node를 갖는 유일한 곡선에 대응한다. 그 $\mathcal{M}_{1,1}$로의 restriction은 [\[스택\] §모듈라이 공간, ⁋예시 9](/ko/math/stacks/moduli_spaces#ex9){: data-lid="k5zrr" }의 $j$-invariant이다. 

$\operatorname{char}\mathbb{K}$가 $2$나 $3$이면 이러한 표현은 존재하지 않는다. $\mathbb{G}_m$의 유한한 subgroup은 cyclic이지만, $j=0$인 타원곡선의 automorphism group은 표수 $2$에서 order가 $24$, 표수 $3$에서 order가 $12$인 non-abelian group이기 때문이다. $\overline{\mathcal{M}}_{1,1}$이 smooth proper Deligne–Mumford stack이라는 것은 이 두 표수에서도 성립한다. ([§Stable curve의 stack, ⁋정리 7](/ko/math/moduli_of_curves/stack_of_stable_curves#thm7){: data-lid="pf4hz" }, [§Stable curve의 stack, ⁋정리 8](/ko/math/moduli_of_curves/stack_of_stable_curves#thm8){: data-lid="4qmg5" })

## Picard group

Quotient stack 위의 line bundle은 atlas 위의 line bundle에 group action을 들어 올린 것이다. $\mathbb{A}^2\setminus\{0\}$ 위에는 nontrivial line bundle이 없으므로 남는 것은 $\mathbb{G}_m$의 character뿐이다. 이를 이용하여 $\overline{\mathcal{M}}_{1,1}$ 위의 모든 line bundle을 찾을 수 있다. 

::: 정리 3
$\operatorname{char}\mathbb{K}\neq2,3$이라 하자. 

1. $\Pic(\overline{\mathcal{M}}_{1,1})=\mathbb{Z}\lambda\cong\mathbb{Z}$이다. $H^0(\overline{\mathcal{M}}_{1,1},\mathbb{E}^{\otimes k})$는 $\mathbb{K}[a,b]$에서 $a$의 weight를 $4$, $b$의 weight를 $6$으로 두었을 때의 weight $k$인 부분이다. 
2. $\Pic(\mathcal{M}_{1,1})\cong\mathbb{Z}/12$이고 $\lambda$가 generator이다. 
3. $\operatorname{disc}=-16(4a^3+27b^2)$은 $\mathbb{E}^{\otimes12}$의 section이고 그 zero locus는 scheme으로서 boundary $\Delta$이다. 따라서 $\Pic(\overline{\mathcal{M}}_{1,1})$에서 

    $$12\lambda=\delta_0$$
    
    이다. 
:::
::: 증명
$U=\mathbb{A}^2\setminus\{0\}$이라 하자. $U$는 factorial이고 $\mathbb{A}^2$에서 codimension이 $2$인 점을 뺀 것이므로 $\Pic(U)=0$이고 $\mathcal{O}_U(U)=\mathbb{K}[a,b]$이다. ([\[가환대수학\] §정칙국소환, ⁋명제 7](/ko/math/commutative_algebra/regular_local_rings#prop7){: data-lid="nn925" }, [\[가환대수학\] §정칙국소환, ⁋정리 10](/ko/math/commutative_algebra/regular_local_rings#thm10){: data-lid="b6239" }) 따라서 $[U/\mathbb{G}_m]$ 위의 line bundle은 trivial line bundle $U\times\mathbb{A}^1$ 위의 action $u\cdot(m,v)=(u\cdot m,c(u,m)v)$로 주어지고, 여기서 $c$는 $\mathbb{G}_m\times U$ 위의 unit으로서

$$c(uu',m)=c(u,u'\cdot m)c(u',m)$$

을 만족한다. $\mathbb{G}_m\times U$ 위의 unit은 $\alpha u^k$ ($\alpha\in\mathbb{K}^\times$, $k\in\mathbb{Z}$)뿐이고 위의 식에 의하여 $\alpha=1$이다. $c=u^k$에 대응하는 line bundle의 section은 $F(u\cdot m)=u^kF(m)$인 $F\in\mathbb{K}[a,b]$이다. [정리 2](#thm2){: data-lid="97l4f" }의 증명에서 $a\eta^{\otimes4}$가 $\mathbb{E}^{\otimes4}$의 section이므로 $k=1$에 대응하는 line bundle은 $\mathbb{E}$이다. $\mathbb{E}^{\otimes k}$가 trivial이면 weight가 $k$인 nowhere vanishing function, 즉 상수가 존재하므로 $k=0$이다. 이로부터 첫째 주장을 얻는다. 

$D=4a^3+27b^2$이라 하고 $U'=\{D\neq0\}$이라 하자. $-4a^3/27$은 $\mathbb{K}(a)$에서 제곱이 아니므로 $D$는 irreducible이고, $U'$ 위의 unit은 $\alpha D^l$, $\mathbb{G}_m\times U'$ 위의 unit은 $\alpha u^kD^l$이다. $U'$은 $\mathbb{A}^2$의 open subset이므로 $\Pic(U')=0$이고, line bundle은 $c=\alpha u^kD^l$로 주어진다. $u=u'=1$에서 $c(1,m)=1$이므로 $\alpha=1$, $l=0$이고, 모든 line bundle은 $\mathbb{E}^{\otimes k}$의 꼴이다. $\mathbb{E}^{\otimes k}$가 trivial인 것은 weight가 $k$인 unit이 존재하는 것과 동치이고, $D^l$의 weight는 $12l$이므로 이는 $12\mid k$와 동치이다. 

$\operatorname{disc}$의 weight는 $12$이므로 이는 $\mathbb{E}^{\otimes12}$의 section이다. 그 편미분 $-192a^2$과 $-864b$는 $\operatorname{char}\mathbb{K}\neq2,3$일 때 $U$에서 동시에 $0$이 되지 않으므로 $\{\operatorname{disc}=0\}\subseteq U$는 smooth이고, 특히 reduced이다. [정리 2](#thm2){: data-lid="lnvx8" }에 의하여 이는 집합으로서 $\Delta$의 preimage이고 $\Delta$도 reduced이므로 둘은 같은 closed substack이다. 
:::

$\Pic(\mathcal{M}_{1,1})$이 유한하다는 것은 $\mathcal{M}_{1,1}$에서 $\mathbb{E}^{\otimes12}$가 $\operatorname{disc}$에 의하여 trivial이 된다는 것이고, 그보다 작은 거듭제곱이 trivial이 될 수 없는 것은 stabilizer에서도 볼 수 있다. $\mathbb{E}^{\otimes k}$가 trivial이면 각 점의 automorphism group은 그 fiber에 trivial하게 act하여야 하는데, $\mu_4$와 $\mu_6$은 $\mathbb{E}$의 fiber에 faithful하게 act하므로 $4\mid k$이고 $6\mid k$이다. 

$\overline{\mathcal{M}}_{1,1}$의 tangent bundle도 같은 방법으로 계산된다. (3)의 action의 stabilizer들은 étale이므로 $\mathbb{A}^2$의 tangent bundle에서 orbit의 방향을 나누면 exact sequence 

$$0\rightarrow\mathcal{O}\rightarrow\mathbb{E}^{\otimes4}\oplus\mathbb{E}^{\otimes6}\rightarrow\mathcal{T}_{\overline{\mathcal{M}}_{1,1}}\rightarrow0$$

을 얻고, 따라서 $\mathcal{T}_{\overline{\mathcal{M}}_{1,1}}\cong\mathbb{E}^{\otimes10}$이다. 이를 [정리 3](#thm3){: data-lid="l49zc" }과 함께 쓰면 

$$\Omega_{\overline{\mathcal{M}}_{1,1}}(\Delta)\cong\mathbb{E}^{\otimes(-10)}\otimes\mathbb{E}^{\otimes12}=\mathbb{E}^{\otimes2}\tag{4}$$

이다. 

이제 $\mathbb{K}=\mathbb{C}$라 하고 [\[스택\] §Deligne–Mumford 스택 위의 적분, ⁋정의 4](/ko/math/stacks/integration_on_deligne_mumford_stacks#def4){: data-lid="r23em" }의 적분을 계산하자. 

::: 따름정리 4
$\mathbb{K}=\mathbb{C}$라 하면 

$$\int_{\overline{\mathcal{M}}_{1,1}}\lambda=\int_{\overline{\mathcal{M}}_{1,1}}\psi_1=\frac{1}{24},\qquad\int_{\overline{\mathcal{M}}_{1,1}}\delta_0=\frac{1}{2}$$

이다. 
:::
::: 증명
$a$는 $\mathbb{E}^{\otimes4}$의 section이고, 그 zero locus는 $b\neq0$인 점들이 이루는 하나의 orbit의 quotient이므로 reduced이고 $[\Spec\mathbb{C}/\mu_6]$이다. [\[스택\] §Deligne–Mumford 스택 위의 적분, ⁋보조정리 3](/ko/math/stacks/integration_on_deligne_mumford_stacks#lem3){: data-lid="7masl" }에 의하여 $4\int\lambda=1/6$이다. $\psi_1=\lambda$는 (1)이고, $\int\delta_0=12\int\lambda$이다. 
:::

$b$의 zero locus는 $[\Spec\mathbb{C}/\mu_4]$이므로 $6\int\lambda=1/4$이고 같은 값을 준다. $\int\delta_0=1/2$은 [§Boundary의 stratification, ⁋예시 7](/ko/math/moduli_of_curves/boundary_strata#ex7){: data-lid="fvfbv" }에서 $\Delta\cong[\Spec\mathbb{K}/(\mathbb{Z}/2)]$로부터 얻은 값이다. Coarse space에서는 같은 계산이 $j$의 ramification으로 나타난다. $j$는 $a^3/\operatorname{disc}$의, $j-1728$은 $b^2/\operatorname{disc}$의 상수배이므로

$$j^\ast[\infty]=\delta_0,\qquad j^\ast[0]=3[\{a=0\}],\qquad j^\ast[1728]=2[\{b=0\}]$$

이고, 세 class의 degree는 $1/2$, $3\cdot(1/6)$, $2\cdot(1/4)$로 모두 같다. 이 공통의 값 $1/2$은 $\overline{\mathcal{M}}_{1,1}$의 일반적인 점의 stabilizer가 $\mu_2$라는 것을 나타낸다. ([\[스택\] §Deligne–Mumford 스택 위의 적분, ⁋예시 6](/ko/math/stacks/integration_on_deligne_mumford_stacks#ex6){: data-lid="fpbpr" })

::: 예시 5
$\mathbb{K}=\mathbb{C}$라 하자. 일반적인 plane cubic 둘을 택하여 그 linear combination들이 이루는 pencil을 생각하자. 두 cubic은 아홉 점에서 만나고, 이 점들에서 $\mathbb{P}^2$를 blowup한 surface $S$는 pencil의 parameter를 주는 $\pi:S\rightarrow\mathbb{P}^1$을 갖는다. Plane cubic들의 공간 $\mathbb{P}^9$에서 reducible cubic들과 cusp을 갖는 cubic들은 모두 $7$차원 이하의 집합을 이루므로 일반적인 직선은 이들을 만나지 않는다. 따라서 pencil이 일반적이면 모든 fiber는 irreducible이고 많아야 하나의 node를 가지며, exceptional curve $E$는 $\pi$의 section $\sigma$를 정의하므로 $(\pi,\sigma)$는 stable curve의 family이다. $E^2=-1$이므로 [§Nodal curve와 dualizing sheaf, ⁋명제 10](/ko/math/moduli_of_curves/nodal_curves#prop10){: data-lid="narly" }과 (1)에 의하여 

$$\deg\mathbb{E}=-\deg\sigma^\ast\mathcal{O}_S(\sigma)=-E^2=1$$

이고, [정리 3](#thm3){: data-lid="22ve3" }에 의하여 $\deg\delta_0=12$이다. $S$가 smooth이므로 각 node의 local equation은 $xy=s$이고 ($s$는 $\mathbb{P}^1$의 local coordinate), 따라서 node를 갖는 fiber는 정확히 $12$개이다. 이는 [\[교차이론\] §Dual variety와 class formula, ⁋예시 7](/ko/math/intersection_theory/dual_varieties#ex7){: data-lid="q1wfz" }에서 얻은 수와 같다. 실제로 $S$의 topological Euler characteristic은 $3+9=12$이고, smooth인 fiber의 것은 $0$, node를 하나 갖는 fiber의 것은 $1$이므로 두 계산이 일치한다. 이 family가 정의하는 morphism $\mathbb{P}^1\rightarrow\overline{\mathcal{M}}_{1,1}$의 degree는 $1/(1/24)=24$이고, $j$와 합성하여 얻는 $\mathbb{P}^1\rightarrow\mathbb{P}^1$의 degree는 $12$이다. 

특수한 pencil에서는 $12$가 다르게 나누어진다. $\x^3+\y^3+\z^3=3t\x\y\z$의 pencil에서 section을 $[1:-1:0]$으로 택하면 그 Weierstrass equation은 

$$a=-27t(t^3+8),\qquad b=54(t^6-20t^3-8),\qquad\operatorname{disc}=2^{12}3^9(t^3-1)^3$$

으로 주어지고, $a$와 $b$는 $\mathcal{O}_{\mathbb{P}^1}(4)$와 $\mathcal{O}_{\mathbb{P}^1}(6)$의 section이므로 $\deg\mathbb{E}=1$이다. $t^3=1$과 $t=\infty$의 네 점에서 cubic은 세 직선의 합집합이 되고, marked point를 지나지 않는 두 직선을 contract하면 node를 하나 갖는 stable curve가 된다. $\operatorname{disc}$는 이 네 점에서 각각 order $3$으로 소멸하므로 $12=3+3+3+3$이고, 이 점들에서 stable family의 total space는 $xy=s^3$의 singularity를 갖는다. 
:::

## Modular form

$\mathbb{K}=\mathbb{C}$라 하자. 상반평면 $\mathbb{H}$의 점 $\tau$에 대하여 $E_\tau=\mathbb{C}/(\mathbb{Z}+\mathbb{Z}\tau)$라 하고 $0$을 marked point로 두자. $\mathbb{C}$ 위의 모든 타원곡선은 $E_\tau$의 꼴이고, $E_\tau\cong E_{\tau'}$인 것은 $\tau'=\gamma\tau$인 $\gamma\in\SL_2(\mathbb{Z})$가 존재하는 것과 동치이다. ([\[리만 곡면\] §Abel 정리와 Jacobian, ⁋따름정리 11](/ko/math/riemann_surfaces/abel_theorem#cor11){: data-lid="zld8z" }) $z$를 $\mathbb{C}$의 좌표라 하면 $2\pi i\dd{z}$는 $\mathbb{H}$ 위의 family $E_\tau$의 Hodge bundle의 nowhere vanishing section이므로, $\mathcal{M}_{1,1}$ 위의 $\mathbb{E}^{\otimes k}$의 holomorphic section $s$는 $\mathbb{H}$ 위의 holomorphic function $f$를

$$s\vert_{E_\tau}=f(\tau)(2\pi i\dd{z})^{\otimes k}$$

으로 정의한다. $\gamma\tau=(p\tau+p')/(r\tau+r')$이라 하면 $z\mapsto z/(r\tau+r')$이 isomorphism $E_\tau\cong E_{\gamma\tau}$를 주고, $s$가 이 isomorphism과 호환되므로 

$$f(\gamma\tau)=(r\tau+r')^kf(\tau)\tag{5}$$

이다. 특히 $f(\tau+1)=f(\tau)$이므로 $f$는 $q=e^{2\pi i\tau}$의 함수이고 $0<\lvert q\rvert<1$에서 holomorphic이다. (5)를 만족하는 holomorphic function $f$가 $q=0$에서도 holomorphic이면 이를 weight $k$의 *modular form<sub>모듈러 형식</sub>*이라 하고, $q=0$에서의 값이 $0$이면 *cusp form<sub>첨점 형식</sub>*이라 한다. $q=0$에서의 조건은 $s$가 $\overline{\mathcal{M}}_{1,1}$로 확장된다는 조건이다. 이를 보이기 위해 $q$를 좌표로 갖는 $\Delta$의 근방을 만들자. 

::: 명제 6
Eisenstein series 

$$E_4=1+240\sum_{n\geq1}\frac{n^3q^n}{1-q^n},\qquad E_6=1-504\sum_{n\geq1}\frac{n^5q^n}{1-q^n}$$

에 대하여, $(E_\tau,2\pi i\dd{z})$에 대응하는 [명제 1](#prop1){: data-lid="ka6en" }의 계수는 

$$a=-\frac{E_4}{48},\qquad b=\frac{E_6}{864},\qquad\operatorname{disc}=\frac{E_4^3-E_6^2}{1728}=q+O(q^2)$$

이다. 이들이 $\lvert q\rvert<1$ 위에 정의하는 stable curve의 family는 $q=0$에서 node를 갖고, 그 classifying morphism은 $q=0$에서 étale이다. 
:::
::: 증명
Lattice $\mathbb{Z}+\mathbb{Z}\tau$에 대한 Weierstrass의 함수 $\wp$에 대하여 $\wp=z^{-2}+O(z^2)$이고 $\wp'^2=4\wp^3-g_2\wp-g_3$이며 $g_2=(4\pi^4/3)E_4$, $g_3=(8\pi^6/27)E_6$이라는 고전적인 결과를 증명 없이 사용하자. $x=\wp(z)$, $y=\wp'(z)/2$라 하면 $y^2=x^3-(g_2/4)x-g_3/4$이고 $\dd{x}/2y=\dd{z}$이다. (3)에 의하여 differential에 $2\pi i$를 곱하면 $a$와 $b$는 각각 $(2\pi i)^{-4}$과 $(2\pi i)^{-6}$배가 되므로 

$$a=-\frac{1}{4}\cdot\frac{4\pi^4}{3}\cdot\frac{E_4}{16\pi^4}=-\frac{E_4}{48},\qquad b=-\frac{1}{4}\cdot\frac{8\pi^6}{27}\cdot\frac{E_6}{-64\pi^6}=\frac{E_6}{864}$$

이다. 따라서

$$\operatorname{disc}=-64a^3-432b^2=\frac{64E_4^3}{48^3}-\frac{432E_6^2}{864^2}=\frac{E_4^3-E_6^2}{1728}$$

이고, $E_4^3-E_6^2=(3\cdot240+2\cdot504)q+O(q^2)=1728q+O(q^2)$이다. $0<\lvert q\rvert<1$에서 $E_\tau$는 smooth이고 $q=0$에서 $(a,b)=(-1/48,1/864)\neq(0,0)$이므로 이는 stable curve의 family이다. [정리 3](#thm3){: data-lid="t0jfo" }에 의하여 $\Delta$의 pullback은 $\operatorname{disc}=0$이고, $\operatorname{disc}$가 $q=0$에서 order $1$로 소멸하므로 classifying morphism은 $1$차원의 smooth인 공간들 사이에서 differential이 $0$이 아니다. 
:::

::: 정리 7
$s\mapsto f$는 $H^0(\overline{\mathcal{M}}_{1,1},\mathbb{E}^{\otimes k})$와 weight $k$의 modular form들의 공간 사이의 isomorphism이고, cusp form은 $\Delta$에서 소멸하는 section에 대응한다. 따라서 modular form들의 graded ring은 $\mathbb{C}[E_4,E_6]$이고, $E_4$와 $E_6$은 algebraically independent이다. 
:::
::: 증명
$s$가 weight $k$의 polynomial $F(a,b)$로 주어지면 [명제 6](#prop6){: data-lid="5ffod" }에 의하여 $f=F(-E_4/48,E_6/864)$이므로 $f$는 $q=0$에서 holomorphic이고 modular form이다. $f=0$이면 $s$는 모든 smooth curve에서 $0$이므로 $s=0$이다. 

거꾸로 weight $k$의 modular form $f$를 택하자. (5)에 의하여 $f(\tau)(2\pi i\dd{z})^{\otimes k}$는 $\mathcal{M}_{1,1}$ 위의 $\mathbb{E}^{\otimes k}$의 holomorphic section을 정의하고, 이는 $U'=\{4a^3+27b^2\neq0\}\subseteq\mathbb{C}^2$ 위의 holomorphic function $F$로서 $F(u^4a,u^6b)=u^kF(a,b)$를 만족하는 것이다. 실제로 $U'$의 점은 [명제 1](#prop1){: data-lid="olrxu" }에 의하여 타원곡선과 그 위의 $0$이 아닌 holomorphic 1-form의 쌍이고, 이는 그 주기들의 lattice로 결정된다. ([\[리만 곡면\] §Abel 정리와 Jacobian, ⁋정리 10](/ko/math/riemann_surfaces/abel_theorem#thm10){: data-lid="zlh0x" }) $\mathbb{H}\times\mathbb{C}^\times$를 lattice의 oriented basis들의 공간으로 보면 $\SL_2(\mathbb{Z})$는 여기에 free하고 properly discontinuous하게 act하므로, $(\tau,u)$를 $(E_\tau,u^{-1}\cdot2\pi i\dd{z})$로 보내는 $\mathbb{H}\times\mathbb{C}^\times\rightarrow U'$은 같은 차원의 complex manifold 사이의 bijective holomorphic map $(\mathbb{H}\times\mathbb{C}^\times)/\SL_2(\mathbb{Z})\rightarrow U'$을 유도하고, 이는 biholomorphism이다. (5)에 의하여 $u^kf(\tau)$는 이 quotient 위의 holomorphic function이고, 이것이 $F$이다. 

Holomorphic map 

$$\Psi:\{\lvert q\rvert<1\}\times\mathbb{C}^\times\rightarrow\mathbb{C}^2\setminus\{0\},\qquad\Psi(q,u)=(u^4a(q),u^6b(q))$$

을 생각하면 $F(\Psi(q,u))=u^kf(q)$이고, 이는 $q=0$에서도 holomorphic이다. $\operatorname{disc}(\Psi(q,u))=u^{12}(q+O(q^2))$이므로 $q=0$에서 $\partial_q\Psi$는 $\{\operatorname{disc}=0\}$에 tangent가 아니고, $\partial_u\Psi$는 $0$이 아니면서 tangent이다. 따라서 $\Psi$는 $q=0$인 점들에서 local isomorphism이다. 또 $4a^3+27b^2=0$이고 $(a,b)\neq0$인 점들은 $(-3r^2,2r^3)$ ($r\neq0$)의 꼴이고 하나의 orbit을 이루므로 모두 $\Psi(0,u)$의 꼴이다. 그러므로 $F$는 $\mathbb{C}^2\setminus\{0\}$으로 확장되고, Hartogs의 정리에 의하여 $\mathbb{C}^2$ 전체의 holomorphic function으로 확장된다. 원점에서의 power series에서 $F(u^4a,u^6b)=u^kF(a,b)$를 비교하면 $4i+6j=k$인 $a^ib^j$만 남으므로 $F$는 weight $k$의 polynomial이다. 이는 [정리 3](#thm3){: data-lid="d5lln" }에 의하여 $H^0(\overline{\mathcal{M}}_{1,1},\mathbb{E}^{\otimes k})$의 원소이다. $f$의 $q=0$에서의 값은 $s$의 $\Delta$에서의 값이므로 cusp form에 대한 주장도 성립한다. 
:::

[정리 3](#thm3){: data-lid="k0zqp" }에 의하여 $\Delta$에서 소멸하는 section은 $\operatorname{disc}$의 배수이므로, weight $k$의 cusp form은 weight $k-12$의 modular form에 $(E_4^3-E_6^2)/1728$을 곱한 것이다. 이것이 $0$이 아닌 가장 작은 weight는 $12$이다. (4)는 weight $2$의 modular form이 boundary에서 simple pole을 허용한 $\overline{\mathcal{M}}_{1,1}$ 위의 $1$-form과 같음을 뜻하는데, $4i+6j=2$의 해가 없으므로 이러한 $1$-form은 $0$뿐이다. 

---

**참고문헌**

**[DM]** P. Deligne, D. Mumford, *The irreducibility of the space of curves of given genus*, Publications Mathématiques de l'IHÉS, 1969.  
**[Mum]** D. Mumford, *Picard groups of moduli problems*, in *Arithmetical algebraic geometry*, Harper & Row, 1965.  
**[FO]** W. Fulton, M. Olsson, *The Picard group of $\mathcal{M}_{1,1}$*, Algebra & Number Theory, 2010.  
**[HM]** J. Harris, I. Morrison, *Moduli of curves*, Springer, 1998.
