---
title: "Adams operation과 Hopf invariant"
description: "Exterior power로부터 K-theory의 Adams operation을 정의하고 그 성질을 splitting principle로 증명한다. 이를 사용하여 Hopf invariant one 정리를 보이고, real division algebra의 차원과 parallelizable sphere를 결정한다."
excerpt: "Adams operation, Hopf invariant one 정리, real division algebra와 parallelizable sphere"

categories: [Math / K-Theory]
permalink: /ko/math/k-theory/adams_operations
sidebar: 
    nav: "k-theory-ko"

date: 2026-12-22
weight: 5

published: false

---

두 공간의 $K^0$이 ring으로서 isomorphic하더라도 그 사이의 isomorphism이 연속함수에서 온다는 보장은 없다. 연속함수가 유도하는 homomorphism은 vector bundle에 대한 모든 자연스러운 연산과 호환되어야 하므로, 이러한 연산을 많이 알수록 더 강한 제약을 얻는다. 이 글에서는 exterior power로부터 정의되는 Adams operation을 소개하고, 그 간단한 대수적 성질만으로 $\mathbb{R}^m$ 위의 multiplication의 존재성에 대한 고전적인 문제를 해결한다. 앞 글들과 마찬가지로 $K^0(X)$를 생각할 때의 $X$는 compact Hausdorff space이다.

## Adams operation

Exterior power $\lambda^k$는 vector bundle의 덧셈을 보존하지 않으므로 그 자체로는 다루기 불편하다. 그러나 $\lambda_t(E)=\sum_i[\lambda^i(E)]t^i$는 덧셈을 multiplication으로 옮기므로, 여기에 logarithmic derivative를 취하면 덧셈을 보존하는 연산을 얻는다. Line bundle $L$에 대한 결과가 $[L]$의 거듭제곱이 되도록 부호를 맞춘 것이 다음의 Adams operation이다.

::: 정리 1 (Adams operation)
각각의 정수 $k\geq 1$에 대하여, 다음을 만족하는 ring homomorphism $\psi^k:K^0(X)\rightarrow K^0(X)$들이 유일하게 존재한다.

1. $X$ 위의 임의의 line bundle $L$에 대하여 $\psi^k([L])=[L]^k$이다.
2. 임의의 연속함수 $f:X\rightarrow Y$에 대하여 $\psi^k\circ f^\ast=f^\ast\circ\psi^k$이다.

더 나아가, 모든 $k,l\geq 1$에 대하여 $\psi^k\circ\psi^l=\psi^{kl}$이고, prime $p$와 $\alpha\in K^0(X)$에 대하여 $\psi^p(\alpha)-\alpha^p\in pK^0(X)$이다.
:::
::: 증명
$X$의 vector bundle은 rank가 상수인 clopen subset들 위의 bundle로 나누어지고 $K^0$은 disjoint union을 곱으로 보내므로, 아래에서 bundle의 rank는 상수라 가정해도 된다.

우선 존재성을 보이자. $\lambda_t(E)$의 상수항은 $1$이므로 이는 멱급수의 ring $K^0(X)[[t]]$에서 가역이고, [§Splitting principle과 Thom isomorphism, §§사영다발의 K-이론](/ko/math/k-theory/thom_isomorphism#사영다발의-k-이론){: data-lid="x4gr2" }의 식 $\lambda_t(E\oplus E')=\lambda_t(E)\lambda_t(E')$과 [\[대수적 구조\] §Grothendieck 군, ⁋명제 5](/ko/math/algebraic_structures/Grothendieck_groups#prop5){: data-lid="pz3xj" }에 의하여 $\lambda_t$는 $K^0(X)$에서 상수항이 $1$인 멱급수들의 multiplicative group으로의 homomorphism으로 확장된다. 이제 $\Lambda_\alpha(t)=\lambda_{-t}(\alpha)$라 하고, 그 formal derivative를 $\Lambda_\alpha'(t)$라 하여

$$\sum_{k\geq 1}\psi^k(\alpha)t^k=-t\frac{\Lambda_\alpha'(t)}{\Lambda_\alpha(t)}\in K^0(X)[[t]]$$

로 정의하자. $\Lambda_{\alpha+\beta}=\Lambda_\alpha\Lambda_\beta$이므로 우변은 $\alpha$에 대해 additive이고, 따라서 각각의 $\psi^k$는 group homomorphism이다. $\lambda^i$가 pullback과 호환되므로 둘째 조건이 성립한다. Line bundle $L$에 대해서는 $\Lambda_{[L]}(t)=1-[L]t$이므로

$$-t\frac{-[L]}{1-[L]t}=\sum_{k\geq 1}[L]^kt^k$$

이고 첫째 조건이 성립한다.

나머지 성질은 [§Splitting principle과 Thom isomorphism, ⁋정리 4](/ko/math/k-theory/thom_isomorphism#thm4){: data-lid="gahdv" }로 보인다. $\psi^k(\alpha\beta)=\psi^k(\alpha)\psi^k(\beta)$의 양변은 $\alpha$와 $\beta$ 각각에 대해 additive이므로 $\alpha=[E]$, $\beta=[E']$이라 해도 되고, $E$와 $E'$이 모두 line bundle들의 direct sum이 되는 공간으로의 단사인 pullback을 취하면 다시 additivity에 의하여 $E$와 $E'$이 line bundle인 경우만 보이면 된다. 이 경우 $[E\otimes E']^k=[E]^k[E']^k$이므로 성립한다. 또 $\psi^k(1)=1$은 $\varepsilon^1$이 line bundle이기 때문이다. $\psi^k\circ\psi^l=\psi^{kl}$도 양변이 additive이므로 line bundle의 경우로 환원되고, 이 때 양변은 모두 $[L]^{kl}$이다. 두 조건을 만족하는 다른 ring homomorphism들이 있다면 이들은 line bundle 위에서 $\psi^k$와 같으므로, 같은 논증에 의하여 모든 원소에서 $\psi^k$와 같다. 즉 유일성이 성립한다.

마지막 주장을 보이자. $E$가 rank $n$ vector bundle이고 $\rho^\ast E\cong L_1\oplus\cdots\oplus L_n$이라 하자. 정수계수 polynomial

$$(\x_1+\cdots+\x_n)^p-(\x_1^p+\cdots+\x_n^p)$$

의 계수들은 모두 $p$의 배수이므로 이를 $pg(\x_1,\ldots,\x_n)$으로 쓸 수 있다. $g$는 정수계수 symmetric polynomial이므로, elementary symmetric polynomial $e_i$들과 적당한 정수계수 polynomial $G$에 대하여 $g=G(e_1,\ldots,e_n)$이다. ([\[다중선형대수학\] §대칭텐서, §§대칭함수](/ko/math/multilinear_algebra/symmetric_tensors#대칭함수){: data-lid="64v2v" }) $\rho^\ast[\lambda^i(E)]=e_i([L_1],\ldots,[L_n])$이고 $\rho^\ast$가 단사이므로

$$[E]^p-\psi^p([E])=pG\bigl([\lambda^1(E)],\ldots,[\lambda^n(E)]\bigr)$$

이다. 일반적인 $\alpha=[E]-[F]$에 대해서는 $\alpha^p\equiv[E]^p+(-1)^p[F]^p\pmod{p}$이고, $p$가 홀수이면 $(-1)^p=-1$이며 $p=2$이면 $1\equiv-1\pmod{2}$이므로 $\alpha^p\equiv[E]^p-[F]^p\equiv\psi^p(\alpha)\pmod{p}$이다.
:::

$\psi^k$는 restriction과 호환되므로 $\widetilde{K}^0(X)$를 보존하고, $\boxtimes$와도 호환되므로 $\alpha\in\widetilde{K}^0(X)$와 $\beta\in\widetilde{K}^0(Y)$에 대하여 $\psi^k(\alpha\ast\beta)=\psi^k(\alpha)\ast\psi^k(\beta)$이다. Sphere 위에서 $\psi^k$는 다음과 같이 주어진다.

::: 명제 2
$\widetilde{K}^0(S^{2n})\cong\mathbb{Z}$ 위에서 $\psi^k$는 $k^n$을 곱하는 homomorphism이다.
:::
::: 증명
$b=[H]-1$이고 $b^2=0$이므로 $\psi^k(b)=[H]^k-1=(1+b)^k-1=kb$이다. [§Bott 주기성, ⁋따름정리 18](/ko/math/k-theory/bott_periodicity#cor18){: data-lid="ej2a3" }에 의하여 $\widetilde{K}^0(S^{2n})$은 $n$개의 $b$의 곱 $b\ast\cdots\ast b$로 생성되고, $\psi^k(b\ast\cdots\ast b)=kb\ast\cdots\ast kb=k^n(b\ast\cdots\ast b)$이다.
:::

[명제 2](#prop2){: data-lid="sf1wi" }는 $k\geq 2$일 때 $\psi^k$가 $\widetilde{K}^0(S^{2n})$이 어느 차원의 sphere에서 왔는지를 기억한다는 것을 뜻한다. $K$-group만 보면 Bott periodicity에 의하여 이들은 모두 $\mathbb{Z}$로 구별되지 않으며, 실제로 $\psi^k(\beta\ast b)=k\psi^k(\beta)\ast b$이므로 이러한 $\psi^k$는 Bott periodicity의 isomorphism과 호환되지 않는다.

## Hopf invariant

이제 $n\geq 1$이라 하고, 연속함수 $f:S^{4n-1}\rightarrow S^{2n}$이 주어졌다 하자. $f$를 통해 $D^{4n}$의 boundary를 $S^{2n}$에 붙여 얻어지는 공간을

$$C_f=S^{2n}\cup_fD^{4n}$$

이라 하자. $C_f/S^{2n}\cong S^{4n}$이고 $K^{-1}(S^{2n})=0$, $\widetilde{K}^{-1}(S^{4n})=0$이므로, [§K-이론의 코호몰로지적 구조, ⁋정리 6](/ko/math/k-theory/k_theory_as_cohomology#thm6){: data-lid="f2oju" }은 다음의 short exact sequence

$$0\rightarrow\widetilde{K}^0(S^{4n})\rightarrow\widetilde{K}^0(C_f)\rightarrow\widetilde{K}^0(S^{2n})\rightarrow 0\tag{1}$$

을 준다. $2n$개의 $b$의 곱 $b\ast\cdots\ast b\in\widetilde{K}^0(S^{4n})$의 image를 $\alpha$라 하고, $\widetilde{K}^0(S^{2n})$의 generator인 $n$개의 $b$의 곱을 lift하는 원소 $\beta\in\widetilde{K}^0(C_f)$를 하나 고르자. 그럼 $\widetilde{K}^0(C_f)$는 $\alpha,\beta$를 basis로 갖는 free abelian group이다. $\beta^2$의 $S^{2n}$으로의 restriction은 $0$이므로 $\beta^2$은 $\alpha$의 정수배이다.

::: 정의 3
위의 상황에서 $\beta^2=h(f)\alpha$를 만족하는 정수 $h(f)$를 $f$의 *Hopf invariant*라 부른다.
:::

이것이 $\beta$의 선택에 의존하지 않음을 확인하자. $\widetilde{K}^0(S^{4n})$에서 임의의 두 원소의 곱이 $0$이므로 $\alpha^2=0$이다. 또 $\alpha\beta$의 $S^{2n}$으로의 restriction은 $0$이므로 적당한 정수 $m$에 대하여 $\alpha\beta=m\alpha$이고,

$$m^2\alpha=m\alpha\beta=\alpha\beta^2=h(f)\alpha^2=0$$

이므로 $m=0$, 즉 $\alpha\beta=0$이다. 따라서 다른 선택 $\beta+l\alpha$에 대해서도 $(\beta+l\alpha)^2=\beta^2$이다. Hopf invariant를 정의하는 데에는 이와 같이 ring 구조만이 필요하지만, 그 가능한 값을 제한하는 것은 $\psi^k$이다. 다음의 초등적인 사실을 먼저 준비한다.

::: 보조정리 4
$n\geq 1$에 대하여, $2^n$이 $3^n-1$을 나누는 것은 $n=1,2,4$인 것과 동치이다.
:::
::: 증명
$3^n-1$을 나누는 $2$의 최대 거듭제곱을 $2^{v(n)}$이라 하자. $n$이 홀수이면 $3^n\equiv 3\pmod{8}$이므로 $v(n)=1$이다. $n=2^am$이고 $a\geq 1$, $m$이 홀수이면

$$3^n-1=(3^m-1)(3^m+1)\prod_{j=1}^{a-1}(3^{2^jm}+1)$$

이다. $3^m\equiv 3\pmod{8}$이므로 처음 두 factor를 나누는 $2$의 최대 거듭제곱은 각각 $2$와 $4$이고, 나머지 $a-1$개의 factor는 $3^{2^jm}\equiv 1\pmod{8}$이므로 각각 $2$이다. 따라서 $v(n)=a+2$이다.

이제 $n\leq v(n)$인 $n$을 찾으면 된다. $n$이 홀수이면 $n=1$이다. $n=2^am$이 짝수이면 $2^am\leq a+2$이고, $a\geq 3$이면 $2^a>a+2$이므로 $a\leq 2$이다. $a=1$이면 $2m\leq 3$에서 $n=2$이고, $a=2$이면 $4m\leq 4$에서 $n=4$이다.
:::

::: 정리 5 (Hopf invariant one)
연속함수 $f:S^{4n-1}\rightarrow S^{2n}$의 Hopf invariant $h(f)$가 홀수라면 $n=1,2,4$이다.
:::
::: 증명
$\psi^k$는 (1)의 homomorphism들과 호환되므로, [명제 2](#prop2){: data-lid="fomve" }에 의하여 적당한 정수 $\mu_k$에 대하여

$$\psi^k(\alpha)=k^{2n}\alpha,\qquad\psi^k(\beta)=k^n\beta+\mu_k\alpha$$

이다. [정리 1](#thm1){: data-lid="t3lir" }에 의하여 $\psi^2(\beta)-\beta^2=2^n\beta+(\mu_2-h(f))\alpha$는 $2$의 배수이므로, $h(f)$가 홀수이면 $\mu_2$도 홀수이다. 한편

$$\psi^k(\psi^l(\beta))=\psi^k(l^n\beta+\mu_l\alpha)=k^nl^n\beta+(l^n\mu_k+k^{2n}\mu_l)\alpha$$

이고, [정리 1](#thm1){: data-lid="by8ra" }에 의하여 $\psi^2\circ\psi^3=\psi^6=\psi^3\circ\psi^2$이므로 $\alpha$의 계수를 비교하면 $3^n\mu_2+2^{2n}\mu_3=2^n\mu_3+3^{2n}\mu_2$, 즉

$$2^n(2^n-1)\mu_3=3^n(3^n-1)\mu_2\tag{2}$$

이다. $\mu_2$와 $3^n$이 홀수이므로 $2^n$은 $3^n-1$을 나누고, [보조정리 4](#lem4){: data-lid="xnt2j" }에 의하여 $n=1,2,4$이다.
:::

::: 예시 6
처음 두 경우에 식 (2)를 직접 확인해 보자.

1. $n=1$이고 $f$가 [\[대수적 위상수학\] §호모토피의 계산, ⁋예시 14](/ko/math/algebraic_topology/fibrations#ex14){: data-lid="cfk3n" }의 함수 $S^3\rightarrow\CP^1\cong S^2$이면, $D^4$를 $\mathbb{C}^2$의 단위공으로 볼 때 함수 $D^4\rightarrow\CP^2$, $v\mapsto[v:\sqrt{1-\lvert v\rvert^2}]$은 $S^3$ 위에서 $f$와 같고 $D^4$의 내부에서 $\CP^2\setminus\CP^1$로의 homeomorphism이므로 $C_f\cong\CP^2$이다. [§K-이론의 코호몰로지적 구조, ⁋정리 14](/ko/math/k-theory/k_theory_as_cohomology#thm14){: data-lid="y5zsn" }에 의하여 $\beta=x$로 둘 수 있고 $x^2$은 $\pm\alpha$이므로 $h(f)=\pm 1$이다. $x^3=0$으로부터

    $$\psi^2(x)=(1+x)^2-1=2x+x^2,\qquad\psi^3(x)=(1+x)^3-1=3x+3x^2$$

    이다. $x^2$의 계수는 각각 $1$과 $3$이고, 식 (2)의 양변은 $2\cdot 1\cdot 3=3\cdot 2\cdot 1$이다.
2. Quaternion algebra $\mathbb{H}$의 projective plane $\mathbb{P}_\mathbb{H}^2$는 같은 방법으로 $\mathbb{P}_\mathbb{H}^1\cong S^4$에 $D^8$을 붙인 것이고, 이를 붙이는 함수 $f:S^7\rightarrow S^4$는 $S^7\subseteq\mathbb{H}^2$의 점을 그것이 span하는 $\mathbb{H}$-line으로 보낸다. $V$를 $\mathbb{P}_\mathbb{H}^2$의 tautological $\mathbb{H}$-line bundle을 rank $2$ complex vector bundle로 본 것이라 하면, $\mathbb{H}^3\cong\mathbb{C}^6$의 complex line을 그것이 span하는 $\mathbb{H}$-line으로 보내는 $\pi:\CP^5\rightarrow\mathbb{P}_\mathbb{H}^2$는 $V$의 projective bundle이다. Quaternion $j$를 곱하는 것은 $V$ 위에서 conjugate linear이다. $V$의 fiber의 $0$이 아닌 $v$와 $c\in\mathbb{C}$에 대하여 $jv=cv$라면 $-v=j(cv)=\overline{c}jv=\lvert c\rvert^2v$가 되어 모순이므로, complex line $\ell$과 $j\ell$은 $0$에서만 만난다. 그러므로 $\pi^\ast V=H\oplus jH\cong H\oplus\overline{H}\cong H\oplus H^\vee$이고, 따라서 $y=[V]-2$에 대하여

    $$\pi^\ast y=[H]+[H]^{-1}-2=\frac{x^2}{1+x}=x^2-x^3+x^4-x^5,\qquad\pi^\ast y^2=x^4-2x^5$$

    이고 $\pi^\ast y^3=0$이다. [§Splitting principle과 Thom isomorphism, ⁋정리 2](/ko/math/k-theory/thom_isomorphism#thm2){: data-lid="685cu" }에 의하여 $\pi^\ast$는 단사이다. $y=m\beta+l\alpha$로 쓰면 $y^2=m^2h(f)\alpha$인데, $\pi^\ast y^2$의 $x^4$의 계수가 $1$이므로 $m^2h(f)=\pm 1$이고, 즉 $m=\pm 1$, $h(f)=\pm 1$이다. 이제 $\psi^k$를 $[H]^k+[H]^{-k}-2$를 통해 계산하면

    $$\psi^2(y)=y^2+4y,\qquad\psi^3(y)=y^3+6y^2+9y=6y^2+9y$$

    이다. $y^2$의 계수는 각각 $1$과 $6$이고, 식 (2)의 양변은 $4\cdot 3\cdot 6=9\cdot 8\cdot 1$이다.
:::

## H-space와 Hopf construction

Base point $e$가 주어진 공간 $Y$와 연속함수 $g:Y\times Y\rightarrow Y$가 모든 $y\in Y$에 대하여 $g(y,e)=g(e,y)=y$를 만족할 때, $(Y,g)$를 *H-space*라 부른다. Topological group은 모두 H-space이지만 여기서는 associativity나 역원의 존재를 요구하지 않는다. Sphere 위의 이러한 multiplication은 Hopf invariant를 통해 [정리 5](#thm5){: data-lid="vuxy8" }와 연결된다. 짝수 차원의 sphere는 $K^0$의 ring 구조만으로도 제외된다.

::: 명제 7
$k\geq 1$이면 $S^{2k}$는 H-space의 구조를 갖지 않는다.
:::
::: 증명
$g:S^{2k}\times S^{2k}\rightarrow S^{2k}$가 이러한 구조라 하고, $\gamma$를 $\widetilde{K}^0(S^{2k})$의 generator라 하자. [§K-이론의 코호몰로지적 구조, ⁋명제 13](/ko/math/k-theory/k_theory_as_cohomology#prop13){: data-lid="bsqrf" }에 의하여 $K^0(S^{2k}\times S^{2k})$는 $\gamma_1=\pr_1^\ast\gamma$와 $\gamma_2=\pr_2^\ast\gamma$에 대하여 $1,\gamma_1,\gamma_2,\gamma_1\gamma_2$를 basis로 갖고 $\gamma_1^2=\gamma_2^2=0$이다. $g$를 $S^{2k}\times\{e\}$와 $\{e\}\times S^{2k}$로 제한한 것이 항등함수이므로 적당한 정수 $m$에 대하여 $g^\ast\gamma=\gamma_1+\gamma_2+m\gamma_1\gamma_2$이고, 이로부터

$$0=g^\ast(\gamma^2)=(\gamma_1+\gamma_2+m\gamma_1\gamma_2)^2=2\gamma_1\gamma_2$$

이므로 모순이다.
:::

홀수 차원의 sphere $S^{2n-1}$ 위의 연속함수 $g:S^{2n-1}\times S^{2n-1}\rightarrow S^{2n-1}$이 주어졌다 하자. 고정된 점 $e$에 대하여 $g(-,e)$와 $g(e,-)$가 $K^{-1}(S^{2n-1})\cong\mathbb{Z}$ 위에 유도하는 homomorphism은 각각 어떤 정수 $d_1,d_2$를 곱하는 것이고, $S^{2n-1}$이 path-connected이므로 이들은 $e$의 선택에 의존하지 않는다. 이 때 $(d_1,d_2)$를 $g$의 *bidegree*라 부르자. H-space의 bidegree는 $(1,1)$이다.

$D=D^{2n}$이라 하고, $S^{2n}$을 $S^{2n-1}$을 boundary로 공유하는 두 closed hemisphere $D_+,D_-$의 합집합으로 보자. $D_+$와 $D_-$는 각각 $D$와 동일시한다. 또 $S^{4n-1}$을 $\partial(D\times D)=(\partial D\times D)\cup(D\times\partial D)$로 보고, $\widehat{g}:S^{4n-1}\rightarrow S^{2n}$을

$$\widehat{g}(x,y)=\begin{cases}\lvert y\rvert g(x,y/\lvert y\rvert)\in D_+&\text{if $(x,y)\in\partial D\times D$}\\\lvert x\rvert g(x/\lvert x\rvert,y)\in D_-&\text{if $(x,y)\in D\times\partial D$}\end{cases}$$

로 정의한다. 여기서 $y=0$이거나 $x=0$이면 그 값은 $0$이다. $\partial D\times\partial D$ 위에서 두 식의 값은 모두 $g(x,y)\in\partial D_+=\partial D_-$이므로 이는 잘 정의된 연속함수이다. $\widehat{g}$를 $g$의 *Hopf construction*이라 부른다. $D$를 구간 $[-1,1]$로, $g$를 $g(x,y)=xy$로 바꾸어 같은 식으로 정의한 함수는 다음과 같다.

{% diagram Math/K_Theory/Adams_Operations-1.svg width="31.38em" alt="정사각형의 네 변이 D_+와 D_-로 번갈아 가는 Hopf construction" %}

::: 명제 8
연속함수 $g:S^{2n-1}\times S^{2n-1}\rightarrow S^{2n-1}$의 bidegree가 $(d_1,d_2)$라면 $h(\widehat{g})=\pm d_1d_2$이다.
:::
::: 증명
$f=\widehat{g}$라 하고, $D^{4n}=D\times D$의 characteristic map을 $\Phi:D\times D\rightarrow C_f$라 하자. $\Phi$는 $\partial D\times D$를 $D_+$로, $D\times\partial D$를 $D_-$로 보내고, homeomorphism $(D\times D)/\partial(D\times D)\cong C_f/S^{2n}$을 유도한다. 따라서 relative product의 naturality에 의하여 다음의 commutative diagram

{% diagram Math/K_Theory/Adams_Operations-2.svg width="45.52em" alt="Hopf construction과 relative product" %}

을 얻는다. $D_\pm$가 contractible이므로 $K^0(C_f,D_\pm)\cong\widetilde{K}^0(C_f)$이고, $\beta$에 대응하는 원소를 $\beta_\pm\in K^0(C_f,D_\pm)$라 하면 $\beta^2$은 $\beta_+\beta_-\in K^0(C_f,S^{2n})$의 image이다. $K^0(C_f,S^{2n})=\widetilde{K}^0(S^{4n})\cong\mathbb{Z}$의 generator의 image가 $\pm\alpha$이므로, $\Phi^\ast\beta_+\cdot\Phi^\ast\beta_-$가 $K^0(D\times D,\partial(D\times D))\cong\mathbb{Z}$의 generator의 $\pm d_1d_2$배임을 보이면 된다.

$e\in\partial D$를 고정하자. $D$가 contractible이므로 $\pr_1:(D\times D,\partial D\times D)\rightarrow(D,\partial D)$는 $x\mapsto(x,e)$를 역으로 갖는 pair의 homotopy equivalence이다. 따라서 $\Phi_1(x)=\Phi(x,e)$에 대하여 $\Phi^\ast\beta_+=\pr_1^\ast(\Phi_1^\ast\beta_+)$이다. $e\in\partial D$이므로 $\Phi_1$의 image는 $D_-$에 포함되고

$$\Phi_1:(D,\partial D)\rightarrow(D_-,\partial D_-);\qquad\Phi_1(x)=\lvert x\rvert g(x/\lvert x\rvert,e)$$

이다. $\beta_+$를 $(D_-,\partial D_-)$로 제한한 것은 isomorphism

$$K^0(D_-,\partial D_-)\cong K^0(S^{2n},D_+)\cong\widetilde{K}^0(S^{2n})$$

을 통해 $\beta\vert_{S^{2n}}$에 대응하므로 $K^0(D_-,\partial D_-)\cong\mathbb{Z}$의 generator이다. 한편 $D$가 contractible이므로 connecting homomorphism $K^{-1}(\partial D)\rightarrow K^0(D,\partial D)$는 isomorphism이고, 그 naturality에 의하여 $\Phi_1^\ast$는 $K^{-1}(S^{2n-1})$ 위에서 $\Phi_1\vert_{\partial D}=g(-,e)$가 유도하는 homomorphism, 즉 $d_1$을 곱하는 것과 같다. 따라서 $K^0(D,\partial D)$의 generator $c$에 대하여 $\Phi^\ast\beta_+=\pm d_1\pr_1^\ast c$이다. 두 coordinate의 역할을 바꾸면 같은 논증으로 $\Phi^\ast\beta_-=\pm d_2\pr_2^\ast c$를 얻는다. 그럼

$$\Phi^\ast\beta_+\cdot\Phi^\ast\beta_-=\pm d_1d_2(\pr_1^\ast c\cdot\pr_2^\ast c)=\pm d_1d_2(c\ast c)$$

이고, [§Bott 주기성, ⁋따름정리 18](/ko/math/k-theory/bott_periodicity#cor18){: data-lid="vp3ny" }에 의하여 $c\ast c$는 $\widetilde{K}^0(S^{2n}\wedge S^{2n})=\widetilde{K}^0(S^{4n})$의 generator이다.
:::

[정리 5](#thm5){: data-lid="cq1un" }에서 홀수라는 가정은 제거할 수 없다.

::: 예시 9
모든 $n\geq 1$에 대하여 Hopf invariant가 $\pm 2$인 연속함수 $S^{4n-1}\rightarrow S^{2n}$이 존재한다. $S^{2n-1}\subseteq\mathbb{R}^{2n}$에 대하여

$$g(x,y)=x-2\langle x,y\rangle y$$

라 하자. $g(-,e)$는 $e$에 수직인 hyperplane에 대한 reflection이다. 이 hyperplane 위의 unit vector 하나를 $\infty$로 보내는 stereographic projection으로 $S^{2n-1}$을 $\mathbb{R}^{2n-1}\cup\{\infty\}$로 보면 이는 $\mathbb{R}^{2n-1}$의 reflection이므로, $K^{-1}(S^{2n-1})=\widetilde{K}^0(S^{2n-1}\wedge S^1)$에 [§K-이론의 코호몰로지적 구조, ⁋보조정리 8](/ko/math/k-theory/k_theory_as_cohomology#lem8){: data-lid="k1a26" }을 적용하여 $d_1=-1$을 얻는다.

$d_2$를 계산하기 위해 $S^{2n-1}$의 점을 $e$에 수직인 unit vector $w$와 $0\leq\theta\leq\pi$에 대하여 $y=\cos\theta e+\sin\theta w$로 쓰면

$$g(e,y)=e-2\cos\theta(\cos\theta e+\sin\theta w)=-\cos 2\theta e-\sin 2\theta w$$

이다. 이는 $\theta=\pi/2$에서 $e$이므로, $g(e,-)$는 $\theta=\pi/2$인 점들을 한 점으로 보내는 quotient map $S^{2n-1}\rightarrow S^{2n-1}\vee S^{2n-1}$을 지난다. $\theta$를 $\min(2\theta,\pi)$와 $\max(2\theta-\pi,0)$으로 바꾸는 $S^{2n-1}$의 함수를 각각 $q_1,q_2$라 하면 이들은 모두 항등함수와 homotopic하고, $g(e,-)$는 $\theta\leq\pi/2$에서 $-q_1$, $\theta\geq\pi/2$에서 $q_2$와 같다. 따라서 [§K-이론의 코호몰로지적 구조, ⁋보조정리 8](/ko/math/k-theory/k_theory_as_cohomology#lem8){: data-lid="zffbk" }의 증명과 같은 방법으로, $d_2$는 antipodal map $y\mapsto-y$와 항등함수가 $K^{-1}(S^{2n-1})$ 위에서 곱하는 정수의 합이다. $\mathbb{R}^{2n}=\mathbb{C}^n$에서 $y\mapsto e^{\pi it}y$는 항등함수와 antipodal map 사이의 homotopy이므로 $d_2=1+1=2$이고, [명제 8](#prop8){: data-lid="cirqi" }에 의하여 $h(\widehat{g})=\pm 2$이다.
:::

## 실수 위의 나눗셈 대수

$\mathbb{R}^m$ 위의 bilinear map $\mathbb{R}^m\times\mathbb{R}^m\rightarrow\mathbb{R}^m$, $(x,y)\mapsto xy$가 zero divisor를 갖지 않을 때, 즉 $xy=0$이면 $x=0$이거나 $y=0$일 때 이를 $\mathbb{R}^m$ 위의 *division algebra*의 구조라 부르자. Associativity와 항등원의 존재는 가정하지 않는다. 지금까지의 결과를 모으면 이러한 구조를 갖는 $m$을 모두 찾을 수 있다.

::: 정리 10
정수 $m\geq 1$에 대하여 다음이 모두 동치이다.

1. $\mathbb{R}^m$은 division algebra의 구조를 갖는다.
2. $S^{m-1}$은 parallelizable이다. 즉 tangent bundle $TS^{m-1}$이 trivial이다.
3. $S^{m-1}$은 H-space의 구조를 갖는다.
4. $m=1,2,4,8$이다.
:::
::: 증명
첫째 조건을 가정하고 $\mathbb{R}^m$의 basis $e_1,\ldots,e_m$을 고정하자. $r(x)=xe_1$은 단사인 선형사상이므로 가역이고, multiplication을 $x\circ y=r^{-1}(x)y$로 바꾸면 이는 여전히 zero divisor를 갖지 않으며 $x\circ e_1=x$를 만족한다. $x\in S^{m-1}$이면 $y\mapsto x\circ y$가 가역이므로 $x=x\circ e_1,x\circ e_2,\ldots,x\circ e_m$은 linearly independent이다. 따라서 $x\circ e_2,\ldots,x\circ e_m$을 $x$에 수직인 부분공간 $T_xS^{m-1}$로 orthogonal projection한 것들은 $T_xS^{m-1}$의 basis이고, 이들은 $x$에 연속적으로 의존하므로 $TS^{m-1}$은 trivial이다.

둘째 조건을 가정하면, Gram–Schmidt process에 의하여 모든 점 $x$에서 $T_xS^{m-1}$의 orthonormal basis를 이루는 연속인 벡터장 $v_1,\ldots,v_{m-1}$이 존재한다. $x,v_1(x),\ldots,v_{m-1}(x)$를 열로 갖는 행렬을 $M_x\in\operatorname{O}(m)$이라 하고, 첫째 standard basis vector $e_1\in S^{m-1}$에 대하여 $g(x,y)=M_xM_{e_1}^{-1}y$로 정의하자. $M_xe_1=x$이고 특히 $M_{e_1}^{-1}e_1=e_1$이므로 $g(x,e_1)=M_xe_1=x$이고, $g(e_1,y)=y$는 분명하다. 따라서 $S^{m-1}$은 $e_1$을 항등원으로 갖는 H-space이다.

셋째 조건을 가정하자. $m$이 홀수이면 [명제 7](#prop7){: data-lid="lgcgb" }에 의하여 $m=1$이다. $m=2n$이면 이 H-space의 bidegree가 $(1,1)$이므로 [명제 8](#prop8){: data-lid="o59n2" }에 의하여 Hopf invariant가 $\pm 1$인 연속함수 $S^{4n-1}\rightarrow S^{2n}$이 존재하고, [정리 5](#thm5){: data-lid="d31zh" }에 의하여 $n=1,2,4$이다.

마지막으로 $m=1,2,4$이면 각각 $\mathbb{R}$, $\mathbb{C}$, [\[환론\] §나눗셈환, ⁋정의 7](/ko/math/ring_theory/division_rings#def7){: data-lid="ry9ol" }의 quaternion algebra $\mathbb{H}$가 division algebra이다. $m=8$이면 $\mathbb{H}\oplus\mathbb{H}$ 위에

$$(p,q)(r,s)=(pr-\bar{s}q,sp+q\bar{r})$$

로 곱을 정의하자. 이는 octonion의 multiplication이다. $\mathbb{H}$에서 $\lvert pq\rvert=\lvert p\rvert\lvert q\rvert$이고 실수부에 대하여 $\Real(pq)=\Real(qp)$이므로

$$\begin{aligned}\lvert pr-\bar{s}q\rvert^2+\lvert sp+q\bar{r}\rvert^2&=\lvert p\rvert^2\lvert r\rvert^2+\lvert s\rvert^2\lvert q\rvert^2-2\Real(pr\bar{q}s)+\lvert s\rvert^2\lvert p\rvert^2+\lvert q\rvert^2\lvert r\rvert^2+2\Real(spr\bar{q})\\&=(\lvert p\rvert^2+\lvert q\rvert^2)(\lvert r\rvert^2+\lvert s\rvert^2)\end{aligned}$$

이다. 따라서 이 곱은 zero divisor를 갖지 않는다.
:::

---

**참고문헌**

**[Ada]** J. F. Adams, *On the non-existence of elements of Hopf invariant one*, Annals of Mathematics 72, 1960.  
**[AA]** J. F. Adams and M. F. Atiyah, *K-theory and the Hopf invariant*, The Quarterly Journal of Mathematics 17, 1966.  
**[Hat]** A. Hatcher, *Vector Bundles and K-Theory*, online notes, 2017.
