---
title: "Serre 관계식"
description: "Cartan matrix와 Serre 관계식으로 Lie algebra를 정의하고, 유한차원 semisimple Lie algebra의 분류를 완결하는 Serre 정리를 서술한다."
excerpt: "Serre 정리로 완결하는 semisimple Lie algebra 분류"

categories: [Math / Lie Theory]
permalink: /ko/math/lie_theory/serre_relations
sidebar: 
    nav: "lie_theory-ko"

date: 2026-06-21
weight: 14

published: false
---

유한차원 semisimple Lie algebra $\mathfrak{g}$는 Cartan subalgebra $\mathfrak{h}$를 고정할 때 root system $\Phi$를 낳고, simple root들을 택하면 $\Phi$의 모든 정보가 Cartan matrix $A=(a_{ij})$ 하나로 압축된다 ([§근계, ⁋정의 16](/ko/math/lie_theory/root_systems#def16){: data-lid="8h3g9" }). 자연스러운 물음은 그 역방향이다. 즉 Cartan matrix $A$만이 주어졌을 때, 그것을 root system으로 갖는 Lie algebra를 $A$로부터 직접 재구성할 수 있는가. 각 simple root $\alpha_i$가 $\mathfrak{g}$ 안에 $\sl_2$와 isomorphic인 subalgebra $\langle e_i,f_i,h_i\rangle$를 만들어내고, 서로 다른 두 simple root에 딸린 이 $\sl_2$들이 Cartan matrix가 지정하는 방식으로 얽힌다는 사실을 떠올리면, 이 얽힘을 generator와 relation으로 옮겨 적는 것이 답이 된다. 이 글에서 우리는 Cartan matrix $A$로부터 generator $e_i,f_i,h_i$와 *Serre 관계식*으로 표시되는 Lie algebra $\mathfrak{g}(A)$를 정의하고, $A$가 finite type일 때 $\mathfrak{g}(A)$가 정확히 그 Cartan matrix를 갖는 유한차원 semisimple Lie algebra임을, 그리고 모든 유한차원 semisimple Lie algebra가 이렇게 표시됨을 주장하는 Serre 정리를 서술한다. 이로써 Cartan matrix와 유한차원 semisimple Lie algebra 사이의 분류가 완결된다.

이 글 전체에서 $k$는 characteristic $0$의 algebraically closed field이고, Lie algebra는 별다른 언급이 없는 한 $k$ 위에서 생각한다. Cartan matrix·root system·simple root·Killing form 등은 앞선 글들에서 정의한 그대로 사용하며 ([§근계, ⁋정의 9](/ko/math/lie_theory/root_systems#def9){: data-lid="b8b05" }, [§근계, ⁋정의 16](/ko/math/lie_theory/root_systems#def16){: data-lid="90fy5" }), 보편 포락 대수와 그 안에서의 $\ad$ action에 대한 표기는 [§보편 포락 대수, ⁋정의 2](/ko/math/lie_theory/universal_enveloping_algebra#def2){: data-lid="kxbq3" }를 따른다.

## Cartan matrix와 그 type

먼저 출발점이 되는 행렬의 부류를 정리한다. Root system에서 얻은 Cartan matrix는 정수성과 대각성분 조건을 만족하였는데 ([§근계, ⁋정의 16](/ko/math/lie_theory/root_systems#def16){: data-lid="l0brn" } 이후의 논의), 추상적으로는 다음 조건을 만족하는 행렬을 generalized Cartan matrix라 부른다.

::: 정의 1
정수 성분 정방행렬 $A=(a_{ij})_{1\leq i,j\leq\ell}$가 *generalized Cartan matrix<sub>일반화 카르탕 행렬</sub>*라는 것은 다음 세 조건을 만족하는 것이다.

1. 모든 $i$에 대하여 $a_{ii}=2$이다.
2. $i\neq j$이면 $a_{ij}\leq 0$이다.
3. $a_{ij}=0$인 것과 $a_{ji}=0$인 것이 동치이다.

나아가 $A$가 *finite type<sub>유한형</sub>*이라는 것은, 양의 대각행렬 $D=\operatorname{diag}(d_1,\ldots,d_\ell)$가 존재하여 $DA$가 symmetric이고 positive definite가 되도록 할 수 있는 것이다.
:::

세 조건은 root system의 Cartan matrix가 만족하던 성질을 그대로 옮긴 것이다. 실제로 $a_{ij}=\langle\alpha_i,\alpha_j\rangle=2(\alpha_i,\alpha_j)/(\alpha_j,\alpha_j)$이므로 $a_{ii}=2$이고, 서로 다른 두 simple root는 $(\alpha_i,\alpha_j)\leq 0$을 만족하므로 ([§최고 무게 가군, §§Simple root의 성질](/ko/math/lie_theory/highest_weight_modules#simple-root의-성질){: data-lid="xzj7q" }) $a_{ij}\leq 0$이며, $a_{ij}=0$은 $(\alpha_i,\alpha_j)=0$과 동치이므로 $a_{ji}=0$과 동치이다. Finite type 조건의 $D$는 $d_i=2/(\alpha_i,\alpha_i)$로 택하면 $(DA)_{ij}=4(\alpha_i,\alpha_j)/\left((\alpha_i,\alpha_i)(\alpha_j,\alpha_j)\right)$가 되어, 벡터들 $2\alpha_i/(\alpha_i,\alpha_i)$의 Gram matrix이다. Simple root들이 일차독립이므로 ([§최고 무게 가군, §§Simple root의 성질](/ko/math/lie_theory/highest_weight_modules#simple-root의-성질){: data-lid="dazb5" }) 이는 symmetric이고 positive definite이다. 따라서 유한차원 semisimple Lie algebra에서 얻은 Cartan matrix는 항상 finite type이다. 이 글에서 우리가 관심을 두는 것은 정확히 이 finite type의 경우이며, generalized Cartan matrix를 도입한 것은 $\mathfrak{g}(A)$의 정의가 finite type 여부와 무관하게 똑같이 작동함을 분명히 하기 위함이다.

::: 참고 2
Finite type이 아닌 generalized Cartan matrix에 대해서도 아래 [정의 3](#def3){: data-lid="k6n56" }의 presentation은 그대로 의미를 가지며, 이때 얻어지는 $\mathfrak{g}(A)$는 일반적으로 무한차원인 Kac–Moody algebra이다. 우리는 finite type만을 다루므로 그 경우의 $\mathfrak{g}(A)$가 유한차원 semisimple임을 [정리 7](#thm7){: data-lid="216zh" }에서 서술하는 데 집중한다.
:::

## Lie algebra $\mathfrak{g}(A)$의 정의

이제 generator와 relation으로 Lie algebra를 구성한다. 자유 대상의 quotient라는 점에서 보편 포락 대수의 구성과 ([§보편 포락 대수, ⁋정의 2](/ko/math/lie_theory/universal_enveloping_algebra#def2){: data-lid="bbzig" }) 형식이 같으나, 여기에서는 결합대수가 아니라 Lie algebra 단계에서 quotient를 취한다. 집합 $X=\{e_i,f_i,h_i\mid 1\leq i\leq\ell\}$ 위의 *free Lie algebra<sub>자유 리 대수</sub>* $\mathfrak{F}(X)$를, $X$로부터 임의의 Lie algebra로 가는 모든 집합 사상이 유일한 Lie algebra homomorphism으로 확장되는 보편 대상으로 둔다. 구체적으로는 $X$ 위의 free vector space의 tensor algebra $\T(X)$ 안에서 $X$로 생성되는 가장 작은 Lie subalgebra가 $\mathfrak{F}(X)$이다. 실제로 Lie algebra $L$로의 집합 사상 $X\rightarrow L$이 주어지면, 이를 $\iota:L\rightarrow U(L)$과 합성한 것은 tensor algebra의 보편 성질에 의해 ([\[다중선형대수학\] §텐서대수, ⁋명제 2](/ko/math/multilinear_algebra/tensor_algebras#prop2){: data-lid="lsmn7" }) algebra homomorphism $\T(X)\rightarrow U(L)$로 확장된다. $\iota$가 단사이므로 ([§보편 포락 대수, ⁋따름정리 11](/ko/math/lie_theory/universal_enveloping_algebra#cor11){: data-lid="3e2en" }) $L$을 $U(L)$의 Lie subalgebra로 볼 수 있고, $X$의 image가 $L$에 속하므로 $\mathfrak{F}(X)$의 image도 $L$에 속한다. 이렇게 얻은 $\mathfrak{F}(X)\rightarrow L$이 유일한 것은 $X$가 $\mathfrak{F}(X)$를 생성하기 때문이다.

::: 정의 3
Generalized Cartan matrix $A=(a_{ij})_{1\leq i,j\leq\ell}$에 대하여, 기호들 $e_i,f_i,h_i$ ($1\leq i\leq\ell$) 위의 free Lie algebra $\mathfrak{F}$를 생각하고, 다음 관계식들로 생성되는 ideal $\mathfrak{R}\subseteq\mathfrak{F}$를 둔다.

$$[h_i,h_j]=0,\qquad [h_i,e_j]=a_{ji}e_j,\qquad [h_i,f_j]=-a_{ji}f_j,\qquad [e_i,f_j]=\delta_{ij}h_i,$$

$$(\ad e_i)^{1-a_{ji}}e_j=0\quad(i\neq j),\qquad (\ad f_i)^{1-a_{ji}}f_j=0\quad(i\neq j).$$

Quotient Lie algebra

$$\mathfrak{g}(A)=\mathfrak{F}/\mathfrak{R}$$

를 Cartan matrix $A$에 딸린 *Chevalley–Serre presentation<sub>슈발레-세르 표시</sub>*으로 표시되는 Lie algebra라 부르고, 위 관계식들을 *Serre 관계식<sub>Serre relations</sub>*이라 부른다. 마지막 두 종류의 관계식, 곧 $i\neq j$에 대한 $(\ad e_i)^{1-a_{ji}}e_j=0$과 $(\ad f_i)^{1-a_{ji}}f_j=0$을 특별히 *Serre relation<sub>세르 관계식</sub>*이라 한정해 부르기도 한다.
:::

여기에서 $\delta_{ij}$는 Kronecker delta이고, $(\ad x)^m y$는 $\ad x$를 $y$에 $m$번 반복 적용한 것 $[x,[x,\cdots[x,y]\cdots]]$를 뜻한다. 관계식의 의미를 하나씩 풀어 보면, $[h_i,h_j]=0$은 $h_i$들이 abelian 부분, 곧 Cartan subalgebra의 역할을 할 부분을 생성함을 강제하고, $[h_i,e_j]=a_{ji}e_j$와 $[h_i,f_j]=-a_{ji}f_j$는 $e_j,f_j$가 각각 weight $\alpha_j$, $-\alpha_j$의 root vector처럼 행동하게 하며, $[e_i,f_j]=\delta_{ij}h_i$는 같은 첨자의 $e_i,f_i,h_i$가 $\sl_2$의 표준 관계식 $[e,f]=h$를 만족하고 첨자가 다르면 $e_i,f_j$가 commute함을 말한다. 처음 네 종류의 관계식만 부과한 Lie algebra는 일반적으로 무한차원이며, finite type일 때 이를 유한차원으로 만드는 것이 마지막 두 종류의 관계식인 Serre relation이다.

이 presentation이 우리가 아는 예와 맞물리는지를 가장 작은 경우에서 확인한다.

::: 예시 4
$\ell=1$이고 $A=(2)$인 경우를 보자. Generator는 $e_1,f_1,h_1$ 셋뿐이고, $i\neq j$인 첨자쌍이 없으므로 Serre relation은 없으며, 남는 관계식은

$$[h_1,e_1]=2e_1,\qquad [h_1,f_1]=-2f_1,\qquad [e_1,f_1]=h_1$$

뿐이다. 이는 정확히 $\sl_2$의 commutation relation이므로 ([§근계, ⁋정의 8](/ko/math/lie_theory/root_systems#def8){: data-lid="1up45" } 이전의 $\sl(2;\mathbb{C})$ 분석) $\mathfrak{g}(A)\cong\sl_2$이다.
:::

::: 예시 5
$\ell=2$이고 $A=\left(\begin{smallmatrix}2&-1\\-1&2\end{smallmatrix}\right)$인 경우, 이는 root system $A_2$의 Cartan matrix이다. 여기에서 $1-a_{12}=1-a_{21}=2$이므로 Serre relation은

$$(\ad e_1)^2 e_2=[e_1,[e_1,e_2]]=0,\qquad (\ad e_2)^2 e_1=[e_2,[e_2,e_1]]=0$$

과 $f$에 대한 같은 꼴의 두 관계식이다. 이 presentation으로 얻어지는 $\mathfrak{g}(A)$는 $\sl_3$이며, $e_1,e_2$는 두 simple root에 딸린 root vector, $[e_1,e_2]$는 highest root에 딸린 root vector에 해당한다. Serre relation $[e_1,[e_1,e_2]]=0$은 root $2\alpha_1+\alpha_2$가 $A_2$의 root가 아니라는 사실, 곧 그 자리의 root space가 $0$임을 대수적으로 표현한 것이다.
:::

두 예시는 Serre relation의 지수 $1-a_{ji}$가 어떻게 결정되는지를 보여준다. $\sl_2$ 표현론에서 $e_j$를 $\sl_{2,\alpha_i}=\langle e_i,f_i,h_i\rangle$의 action에 대한 lowest weight vector로 보면 ($i\neq j$이므로 $[f_i,e_j]=0$이다), $\ad e_i$를 거듭 적용해 얻는 weight string $\alpha_j,\alpha_j+\alpha_i,\alpha_j+2\alpha_i,\ldots$이 더는 root가 되지 않고 끊기는 지점이 바로 $\alpha_j-a_{ji}\alpha_i$ 다음, 곧 $(\ad e_i)^{1-a_{ji}}e_j$ 자리이다. $h_i$가 $e_j$에 weight $\alpha_j(h_i)=a_{ji}$로 작용하므로 $\alpha_i$-string의 길이가 $1-a_{ji}$로 정해지는 것인데, 이는 [§근계, ⁋명제 7](/ko/math/lie_theory/root_systems#prop7){: data-lid="cjldq" }의 $\sl_2$ string 계산이 그대로 옮겨 온 것이다.

## 삼각 분해와 Cartan 부분의 통제

$\mathfrak{g}(A)$가 의도한 구조를 갖는지를 보려면 먼저 generator $h_i,e_i,f_i$들이 quotient에서 무너지지 않고 독립적으로 살아남는지, 그리고 $\mathfrak{g}(A)$가 $\sl_2$ 표현론을 적용할 수 있는 형태로 분해되는지를 확인해야 한다. 핵심은 처음 네 종류의 관계식만으로 이미 weight 구조가 강제된다는 점이다.

::: 명제 6
$A=(a_{ij})$가 $\det A\neq 0$인 generalized Cartan matrix라 하자. $\mathfrak{g}(A)$ 안에서 $h_1,\ldots,h_\ell$의 image는 일차독립이고, 이들이 생성하는 abelian subalgebra $\mathfrak{h}=\span_k\{h_1,\ldots,h_\ell\}$의 $\ad$ 작용에 대하여

$$\mathfrak{g}(A)=\mathfrak{n}^-\oplus\mathfrak{h}\oplus\mathfrak{n}^+$$

인 weight space 분해가 성립한다. 여기에서 $\mathfrak{n}^+$는 $e_i$들로 생성되는 subalgebra, $\mathfrak{n}^-$는 $f_i$들로 생성되는 subalgebra이며, $\mathfrak{n}^{\pm}$의 각 weight은 simple root $\alpha_1,\ldots,\alpha_\ell$의 음이 아닌(각각 양이 아닌) 정수계수 합이다.
:::
::: 증명
우선 [정의 3](#def3){: data-lid="luqdr" }의 관계식 가운데 Serre relation을 제외한 처음 네 종류만을 부과한 Lie algebra $\widetilde{\mathfrak{g}}$에 대해 같은 주장을 보인 뒤, Serre relation들이 생성하는 ideal이 $h_i$들의 span과 만나지 않음을 보인다.

$\widetilde{\mathfrak{g}}$에서 $h_i$들이 일차독립임을 보이기 위해 $\widetilde{\mathfrak{g}}$의 representation을 구성하자. 이는 $f_j$들 사이에 아무 관계식도 없는 경우의 Verma module로 ([§최고 무게 가군, ⁋정의 5](/ko/math/lie_theory/highest_weight_modules#def5){: data-lid="n3rjo" }), $1$을 weight $\lambda$의 highest weight vector로 두고 $f_j$를 왼쪽에서 곱하는 것으로 정하면 $e_i$의 작용은 $e_i\cdot 1=0$과 $[e_i,f_j]=\delta_{ij}h_i$에 의해 결정된다. $H_1,\ldots,H_\ell$을 basis로 갖는 $\ell$차원 벡터공간 $\mathfrak{h}_0$과 $\alpha_j(H_i)=a_{ji}$로 정의된 $\alpha_j\in\mathfrak{h}_0^\ast$, 그리고 임의의 $\lambda\in\mathfrak{h}_0^\ast$를 생각하고, $v_1,\ldots,v_\ell$을 basis로 갖는 벡터공간의 tensor algebra $T$ 위에 $f_j,h_i,e_i$를 각각

$$\begin{aligned}
f_j\cdot a&=v_ja,\\
h_i\cdot(v_{j_1}\cdots v_{j_r})&=\Bigl(\lambda-\sum_{s=1}^r\alpha_{j_s}\Bigr)(H_i)v_{j_1}\cdots v_{j_r},\\
e_i\cdot 1&=0,\qquad e_i\cdot(v_ja)=\delta_{ij}(h_i\cdot a)+v_j(e_i\cdot a)
\end{aligned}$$

로 작용하게 하자. $e_i$의 작용은 $r$에 대해 귀납적으로 정의된 것이다. $h_i$들은 동시에 대각화되어 있으므로 서로 commute하고, $f_j$는 $v_j$를 하나 덧붙이므로 $[h_i,f_j]=-a_{ji}f_j$이며, $e_i$의 정의에서 $[e_i,f_j]=\delta_{ij}h_i$이다. 또 $r$에 대한 귀납법에 의해 $e_j$는 $v_{j_1}\cdots v_{j_r}$을 여기에서 $v_j$ 하나를 뺀 단어들의 일차결합으로 보내므로 $[h_i,e_j]=a_{ji}e_j$이다. 따라서 $T$는 $\widetilde{\mathfrak{g}}$의 representation이다. 이제 $\widetilde{\mathfrak{g}}$에서 $\sum_ic_ih_i=0$이라 하고 이를 $1\in T$에 작용시키면 $\sum_ic_i\lambda(H_i)=0$이다. $\lambda$가 임의이므로 모든 $c_i$가 $0$이고, $\widetilde{\mathfrak{g}}$에서 $h_i$들은 일차독립이다. 그럼 이들의 span을 $\widetilde{\mathfrak{h}}$라 할 때, $\alpha_j\in\widetilde{\mathfrak{h}}^\ast$를 $\alpha_j(h_i)=a_{ji}$로 정의할 수 있고, $\det A\neq 0$이므로 $\alpha_1,\ldots,\alpha_\ell$은 일차독립이다.

$\widetilde{\mathfrak{g}}$에서 $e_i$들과 $f_i$들로 생성되는 subalgebra를 각각 $\widetilde{\mathfrak{n}}^+,\widetilde{\mathfrak{n}}^-$라 하자. 이들은 각각 $e_i$들의 반복 bracket $[e_{i_1},[e_{i_2},\cdots,e_{i_r}]]$과 $f_i$들의 반복 bracket들로 span된다. Weight은 bracket에 대해 더해지므로 ([§근계, ⁋명제 6](/ko/math/lie_theory/root_systems#prop6){: data-lid="khvk5" }) 이 원소들은 $\widetilde{\mathfrak{h}}$에 대한 weight vector이고, $\widetilde{\mathfrak{n}}^+$의 weight들은 $\alpha_i$들의 $0$이 아닌 음이 아닌 정수계수 합, $\widetilde{\mathfrak{n}}^-$의 weight들은 그 부호를 바꾼 것이다. 또 $[e_i,f_j]=\delta_{ij}h_i$와 Jacobi identity로부터, 반복 bracket의 길이에 대한 귀납법으로 $[e_i,\widetilde{\mathfrak{n}}^-]\subseteq\widetilde{\mathfrak{n}}^-+\widetilde{\mathfrak{h}}$와 $[f_i,\widetilde{\mathfrak{n}}^+]\subseteq\widetilde{\mathfrak{n}}^++\widetilde{\mathfrak{h}}$를 얻는다. 따라서 부분공간 $\widetilde{\mathfrak{n}}^-+\widetilde{\mathfrak{h}}+\widetilde{\mathfrak{n}}^+$는 모든 generator의 $\ad$ 작용에 대해 닫혀 있고 generator를 모두 포함하므로 $\widetilde{\mathfrak{g}}$ 전체이다. $\alpha_i$들이 일차독립이므로 세 부분공간에는 서로 같은 weight이 나타나지 않고, 따라서

$$\widetilde{\mathfrak{g}}=\widetilde{\mathfrak{n}}^-\oplus\widetilde{\mathfrak{h}}\oplus\widetilde{\mathfrak{n}}^+$$

이다.

이제 $i\neq j$에 대하여 $m=1-a_{ji}\geq 1$이라 하고, $\widetilde{\mathfrak{g}}$의 원소 $\theta_{ij}=(\ad e_i)^me_j$가 모든 $k$에 대해 $[f_k,\theta_{ij}]=0$을 만족함을 보인다. $k\neq i,j$이면 $f_k$가 $e_i,e_j$와 commute하므로 자명하다. $k=j$이면 $\ad f_j$와 $\ad e_i$가 commute하므로

$$[f_j,\theta_{ij}]=(\ad e_i)^m[f_j,e_j]=-(\ad e_i)^mh_j$$

인데, $[e_i,h_j]=-a_{ij}e_i$이므로 $m\geq 2$이면 이는 $0$이고, $m=1$이면 $a_{ji}=0$에서 $a_{ij}=0$이므로 역시 $0$이다. $k=i$이면 $[f_i,e_j]=0$이고 $[h_i,e_j]=a_{ji}e_j$이므로, $[e_i,f_i]=h_i$를 반복하여 적용하면

$$[f_i,(\ad e_i)^me_j]=-m(a_{ji}+m-1)(\ad e_i)^{m-1}e_j=0$$

이다. 이제 $e_k$들의 반복적인 $\ad$ 작용으로 $\theta_{ij}$들에서 얻어지는 원소들의 span을 $\mathfrak{r}^+$라 하자. $\mathfrak{r}^+\subseteq\widetilde{\mathfrak{n}}^+$이고, $\theta_{ij}$가 weight vector이므로 $\mathfrak{r}^+$는 $\ad h_k$에 대해 닫혀 있다. 또 $[f_k,\theta_{ij}]=0$과

$$[f_k,[e_l,y]]=-\delta_{kl}[h_k,y]+[e_l,[f_k,y]]$$

로부터, $e_l$이 작용한 횟수에 대한 귀납법으로 $\mathfrak{r}^+$는 $\ad f_k$에 대해서도 닫혀 있다. 그러므로 $\mathfrak{r}^+$는 $\theta_{ij}$들로 생성되는 $\widetilde{\mathfrak{g}}$의 ideal이다. $e_i\mapsto-f_i$, $f_i\mapsto-e_i$, $h_i\mapsto-h_i$는 처음 네 종류의 관계식을 보존하여 $\widetilde{\mathfrak{g}}$의 automorphism을 정의하므로, 원소 $(\ad f_i)^{1-a_{ji}}f_j$들로 생성되는 ideal $\mathfrak{r}^-$ 역시 $\widetilde{\mathfrak{n}}^-$에 포함된다. 정의에 의해 $\mathfrak{g}(A)=\widetilde{\mathfrak{g}}/(\mathfrak{r}^-\oplus\mathfrak{r}^+)$이므로

$$\mathfrak{g}(A)=(\widetilde{\mathfrak{n}}^-/\mathfrak{r}^-)\oplus\widetilde{\mathfrak{h}}\oplus(\widetilde{\mathfrak{n}}^+/\mathfrak{r}^+)=\mathfrak{n}^-\oplus\mathfrak{h}\oplus\mathfrak{n}^+$$

이고, 특히 $\mathfrak{g}(A)$에서도 $h_i$들은 일차독립이다.
:::

이 분해를 *triangular decomposition<sub>삼각 분해</sub>*이라 부른다. $\mathfrak{h}$를 $\mathfrak{g}(A)$의 Cartan 부분, $\mathfrak{n}^+,\mathfrak{n}^-$를 각각 위·아래 nilpotent part로 보는 관점이며, finite type일 때 이는 semisimple Lie algebra의 root decomposition $\mathfrak{g}=\mathfrak{n}^-\oplus\mathfrak{h}\oplus\mathfrak{n}^+$와 정확히 대응한다 ([§근계, ⁋정의 5](/ko/math/lie_theory/root_systems#def5){: data-lid="bdj2r" } 이후의 root decomposition). 처음 네 종류의 관계식만으로는 $\mathfrak{n}^{\pm}$가 무한차원일 수 있으나, Serre relation이 각 $\alpha_i$-string을 $1-a_{ji}$ 길이에서 끊어 weight space들을 유한하게 잘라낸다. Finite type에서 이 절단이 정확히 root system $\Phi$의 root들만 살아남게 만든다는 것이 다음 정리의 핵심이다.

## Serre의 정리

이제 finite type Cartan matrix에 대한 주 정리를 서술한다. 이 정리는 두 방향, 곧 presentation으로부터 semisimple Lie algebra를 얻는 방향과 임의의 semisimple Lie algebra가 이런 presentation을 가진다는 방향을 함께 담는다.

::: 정리 7 (Serre)
$A=(a_{ij})_{1\leq i,j\leq\ell}$가 finite type generalized Cartan matrix라 하자. 그럼 [정의 3](#def3){: data-lid="mi0fs" }의 $\mathfrak{g}(A)$는 유한차원 semisimple Lie algebra이고, $\mathfrak{h}=\span_k\{h_1,\ldots,h_\ell\}$은 그 Cartan subalgebra이며, 그에 딸린 root system의 Cartan matrix는 다시 $A$이다. 역으로 임의의 유한차원 semisimple Lie algebra $\mathfrak{g}$에 대하여, Cartan subalgebra와 simple root를 택해 얻은 Cartan matrix를 $A$라 하면, generator $e_i,f_i,h_i$를 각 simple root에 딸린 표준 원소로 보내는 morphism은 동형

$$\mathfrak{g}(A)\xrightarrow{\ \sim\ }\mathfrak{g}$$

를 정의한다.
:::
::: 증명
증명을 두 방향으로 나눈다.

(정방향) $A$가 finite type이라 하자. $D$와 $DA$의 determinant가 $0$이 아니므로 $\det A\neq 0$이고, [명제 6](#prop6){: data-lid="8raep" }에 의해 $\mathfrak{g}(A)=\mathfrak{n}^-\oplus\mathfrak{h}\oplus\mathfrak{n}^+$이다. $\alpha_j(h_i)=a_{ji}$로 정의된 $\alpha_1,\ldots,\alpha_\ell$은 $\mathfrak{h}^\ast$의 basis이다. Weight $\mu$의 weight space를 $\mathfrak{g}(A)_\mu$로 적으면, $0$이 아닌 weight은 $\alpha_i$들의 음이 아닌 정수계수 합이거나 그 부호를 바꾼 것이고, 이들을 각각 positive weight, negative weight이라 부르자.

$\alpha_i$들을 basis로 갖는 real vector space $E$ 위에 $(\alpha_i,\alpha_j)=a_{ij}/d_j$로 bilinear form을 정의하면, 그 Gram matrix는 $AD^{-1}=D^{-1}(DA)D^{-1}$이므로 이는 inner product이다. 또 $(\alpha_i,\alpha_i)=2/d_i$에서 $a_{ij}=2(\alpha_i,\alpha_j)/(\alpha_j,\alpha_j)$이고, 따라서 $s_i(\mu)=\mu-\mu(h_i)\alpha_i$는 $\alpha_i$에 수직인 hyperplane에 대한 대칭이동이다. $s_i$들로 생성되는 group을 $W$라 하자. $W$는 lattice $\bigoplus_i\mathbb{Z}\alpha_i$와 inner product를 보존하고, $W$의 원소는 길이가 정해진 lattice의 원소들인 $\alpha_i$들의 image로 결정되므로 $W$는 유한하다.

첫째로, $\ad e_i$와 $\ad f_i$는 $\mathfrak{g}(A)$ 위에서 locally nilpotent, 곧 각 원소가 이들의 충분히 큰 거듭제곱에 의해 $0$으로 간다. 실제로 $\ad e_i$의 어떤 거듭제곱에 의해 $0$이 되는 원소들은 Leibniz 규칙에 의해 subalgebra를 이루고, 관계식 $(\ad e_i)^2h_j=0$, $(\ad e_i)^3f_i=0$, $[e_i,f_j]=0$ ($j\neq i$)과 Serre relation에 의해 모든 generator를 포함한다. $\ad f_i$도 마찬가지이다. 이제 각 weight space를 $s_i$로 옮긴 weight space로 보내는 automorphism이 필요하다. 이를 위해 [§근계, ⁋명제 20](/ko/math/lie_theory/root_systems#prop20){: data-lid="c4tlg" }에서 $s_\alpha$를 주는 원소로 택한 $\exp(e_\alpha)\exp(-f_\alpha)\exp(e_\alpha)$의 adjoint action을 생각하면, 위의 locally nilpotent 성질에 의해 $\mathfrak{g}(A)$의 automorphism

$$\tau_i=\exp(\ad e_i)\exp(-\ad f_i)\exp(\ad e_i)$$

가 잘 정의된다.

둘째로, $\tau_i$는 $\mathfrak{g}(A)_\mu$를 $\mathfrak{g}(A)_{s_i\mu}$ 위로 isomorphic하게 보낸다. $\alpha_i(h)=0$인 $h\in\mathfrak{h}$는 $e_i,f_i$와 commute하므로 $\tau_i(h)=h$이다. 또

$$h_i\xmapsto{\exp(\ad e_i)}h_i-2e_i\xmapsto{\exp(-\ad f_i)}-h_i-2e_i\xmapsto{\exp(\ad e_i)}-h_i$$

이므로 $\tau_i(h_i)=-h_i$이고, 따라서 모든 $h\in\mathfrak{h}$에 대하여 $\tau_i(h)=h-\alpha_i(h)h_i$이며 $\tau_i^2(h)=h$이다. 그럼 $y\in\mathfrak{g}(A)_\mu$에 대하여

$$[h,\tau_i(y)]=\tau_i([\tau_i^{-1}(h),y])=\mu\bigl(h-\alpha_i(h)h_i\bigr)\tau_i(y)=(s_i\mu)(h)\tau_i(y)$$

이므로 $\tau_i(y)\in\mathfrak{g}(A)_{s_i\mu}$이고, $\tau_i^{-1}$에 대해서도 같다.

셋째로, 모든 $0$이 아닌 weight은 $W\{\alpha_1,\ldots,\alpha_\ell\}$에 속하고 그 weight space는 $1$차원이다. $\mathfrak{n}^+$는 $e_i$들의 반복 bracket으로 span되므로 $\mathfrak{g}(A)_{\alpha_i}=ke_i$이고 $m\geq 2$이면 $\mathfrak{g}(A)_{m\alpha_i}=0$이며, $[e_i,f_i]=h_i\neq 0$이므로 $e_i\neq 0$이다. 이제 positive weight $\mu=\sum_jc_j\alpha_j$에 대해 $\sum_jc_j$에 대한 귀납법을 쓰자. $(\mu,\mu)=\sum_jc_j(\mu,\alpha_j)>0$이므로 $(\mu,\alpha_i)>0$, 곧 $\mu(h_i)>0$인 $i$가 존재한다. $\mu$가 $\alpha_i$의 배수라면 $\mu=\alpha_i$이고 주장이 성립한다. 그렇지 않다면 $c_j>0$인 $j\neq i$가 있고, $s_i\mu=\mu-\mu(h_i)\alpha_i$는 둘째 결과에 의해 다시 weight이며 $\alpha_j$의 계수가 $c_j>0$이므로 positive weight이다. $s_i\mu$의 계수의 합은 $\mu$의 것보다 작으므로 귀납 가정에 의해 $s_i\mu\in W\{\alpha_1,\ldots,\alpha_\ell\}$이고 $\dim\mathfrak{g}(A)_\mu=\dim\mathfrak{g}(A)_{s_i\mu}=1$이다. Negative weight에 대해서도 $e_i$와 $f_i$의 역할을 바꾸면 같은 논증이 성립하고, $s_i\alpha_i=-\alpha_i$이므로 이들 역시 $W\{\alpha_1,\ldots,\alpha_\ell\}$에 속한다. 거꾸로 둘째 결과에 의해 $W\{\alpha_1,\ldots,\alpha_\ell\}$의 원소는 모두 weight이므로, $0$이 아닌 weight들의 집합은 정확히 $\Phi=W\{\alpha_1,\ldots,\alpha_\ell\}$이다. $W$가 유한하므로 $\Phi$도 유한하고, $\mathfrak{g}(A)$는 유한차원이다.

이제 $\mathfrak{g}(A)$가 semisimple임을 보이려면 $0$이 아닌 abelian ideal이 없음을 보이면 된다. ([§근계, ⁋명제 3](/ko/math/lie_theory/root_systems#prop3){: data-lid="xwao2" }) $\alpha=w\alpha_i\in\Phi$라 하고 $w$를 simple reflection들의 곱으로 써서 대응하는 $\tau_j$들을 합성하면, $\mathfrak{h}$를 보존하고 $\mathfrak{g}(A)_{\pm\alpha_i}$를 $\mathfrak{g}(A)_{\pm\alpha}$로 보내는 automorphism $\tau$를 얻는다. $x_\alpha=\tau(e_i)$, $x_{-\alpha}=\tau(f_i)$, $h_\alpha=\tau(h_i)\in\mathfrak{h}$로 두면 $[x_\alpha,x_{-\alpha}]=h_\alpha\neq 0$이고 $[h_\alpha,x_\alpha]=2x_\alpha$이다. 이제 $\mathfrak{a}$를 abelian ideal이라 하면, $\mathfrak{a}$는 $\ad\mathfrak{h}$에 대해 닫혀 있으므로 $\mathfrak{a}\cap\mathfrak{h}$와 $\mathfrak{a}\cap\mathfrak{g}(A)_\alpha$들의 direct sum이다. 만일 어떤 $\alpha\in\Phi$에 대해 $x_\alpha\in\mathfrak{a}$라면 $h_\alpha\in\mathfrak{a}$이고 $[h_\alpha,x_\alpha]=2x_\alpha\neq 0$이 되어 $\mathfrak{a}$가 abelian이라는 것에 모순이다. 따라서 $\mathfrak{a}\subseteq\mathfrak{h}$이고, 각 $i$에 대해 $[\mathfrak{a},e_i]\subseteq\mathfrak{a}\cap ke_i=0$이므로 $\alpha_i(\mathfrak{a})=0$이다. $\alpha_i$들이 $\mathfrak{h}^\ast$의 basis이므로 $\mathfrak{a}=0$이다.

마지막으로 $\mathfrak{h}$는 $\ad$ 작용이 diagonalizable인 abelian subalgebra이고, $\mathfrak{h}$와 commute하는 원소들의 모임이 weight $0$ 부분인 $\mathfrak{h}$ 자신이므로 그러한 것 중 maximal이다. 즉 $\mathfrak{h}$는 Cartan subalgebra이고 그 root들의 집합이 $\Phi$이다. 모든 root가 $\alpha_i$들의 음이 아닌 정수계수 합이거나 그 부호를 바꾼 것이므로, 전자를 positive root로 택하면 $\alpha_i$들이 simple root이다. $h_i\in[\mathfrak{g}(A)_{\alpha_i},\mathfrak{g}(A)_{-\alpha_i}]$와 $\alpha_i(h_i)=2$에서 $h_i$는 $\alpha_i$의 coroot이고, 따라서 Cartan matrix의 $(i,j)$ 성분은 $\langle\alpha_i,\alpha_j\rangle=\alpha_i(h_j)=a_{ij}$이다.

(역방향) $\mathfrak{g}$가 유한차원 semisimple이라 하자. Cartan subalgebra $\mathfrak{h}$와 root decomposition $\mathfrak{g}=\mathfrak{h}\oplus\bigoplus_{\alpha\in\Phi}\mathfrak{g}_\alpha$를 택하고 ([§근계, ⁋정의 5](/ko/math/lie_theory/root_systems#def5){: data-lid="1ahrq" }), positive root와 simple root $\Delta=\{\alpha_1,\ldots,\alpha_\ell\}$를 고정한다 ([§근계, ⁋정의 15](/ko/math/lie_theory/root_systems#def15){: data-lid="87jhr" }). 각 simple root $\alpha_i$에 대하여, [§근계, ⁋보조정리 11](/ko/math/lie_theory/root_systems#lem11){: data-lid="ufk8y" } 이후의 구성으로

$$[e_i,f_i]=h_i,\qquad [h_i,e_i]=2e_i,\qquad [h_i,f_i]=-2f_i$$

를 만족하는 표준 원소 $e_i\in\mathfrak{g}_{\alpha_i}$, $f_i\in\mathfrak{g}_{-\alpha_i}$, $h_i=h_{\alpha_i}\in\mathfrak{h}$를 택한다. 이때 $h_i$의 action은 $[h_i,e_j]=\alpha_j(h_i)e_j=a_{ji}e_j$이고 $[h_i,f_j]=-a_{ji}f_j$이며, $i\neq j$에 대하여 서로 다른 두 simple root의 ([§근계, ⁋정의 15](/ko/math/lie_theory/root_systems#def15){: data-lid="3sdlv" }) 차 $\alpha_i-\alpha_j$는 root가 아니고 ([§최고 무게 가군, §§Simple root의 성질](/ko/math/lie_theory/highest_weight_modules#simple-root의-성질){: data-lid="j40jj" }), 따라서 $[e_i,f_j]=0=\delta_{ij}h_i$이다. 또 $h_i$들이 commute하므로 처음 네 종류의 관계식이 모두 성립한다.

Serre relation은 $\alpha_i$-string의 길이로부터 따라온다. $\sl_{2,\alpha_i}=\langle e_i,f_i,h_i\rangle$의 action에서 $e_j$는 weight $\alpha_j(h_i)=a_{ji}$의 lowest weight vector로서 $[f_i,e_j]=0$을 만족하고 ([§근계, ⁋명제 7](/ko/math/lie_theory/root_systems#prop7){: data-lid="mbk9v" }), root $\alpha_j$를 지나는 $\alpha_i$-string은 $\alpha_j,\alpha_j+\alpha_i,\ldots,\alpha_j-a_{ji}\alpha_i$로 끝난다. 따라서 $\alpha_j+(1-a_{ji})\alpha_i$는 root가 아니어서 그 root space가 $0$이고, $(\ad e_i)^{1-a_{ji}}e_j\in\mathfrak{g}_{\alpha_j+(1-a_{ji})\alpha_i}=0$이다. $f$에 대한 관계식도 같다. 그러므로 generator $e_i,f_i,h_i$들이 [정의 3](#def3){: data-lid="oxpau" }의 모든 Serre 관계식을 만족하고, free Lie algebra의 보편 성질로 Lie algebra homomorphism $\pi:\mathfrak{g}(A)\rightarrow\mathfrak{g}$가 유일하게 정해진다. [§최고 무게 가군, ⁋정의 4](/ko/math/lie_theory/highest_weight_modules#def4){: data-lid="p0i2q" } 이후의 논의에 의해 각 positive root space는 $e_i$들의, negative root space는 $f_i$들의 반복 bracket으로 생성되고, $h_i$들은 $\mathfrak{h}$의 basis이다 ([§최고 무게 가군, ⁋정의 11](/ko/math/lie_theory/highest_weight_modules#def11){: data-lid="fx8nn" } 이후의 논의). 따라서 $\pi$는 전사이고, $\mathfrak{g}(A)$의 $h_i$들의 span을 $\mathfrak{g}$의 $\mathfrak{h}$ 위로 isomorphic하게 보낸다.

$\pi$의 단사성을 보이기 위해 $I=\ker\pi$라 하자. $I$는 ideal이므로 $h_i$들의 작용에 대해 닫혀 있고, 따라서 [명제 6](#prop6){: data-lid="cna2b" }의 weight space 분해에 대해 $I$는 $I$와 각 weight space의 교집합들의 direct sum이다. Weight $0$ 부분에서 $\pi$는 단사이므로 $I$의 weight $0$ 부분은 $0$이다. 한편 $\mathfrak{g}$의 Cartan matrix $A$는 finite type이므로 위의 결과를 적용하면, $\mathfrak{g}(A)$의 $0$이 아닌 weight $\alpha$의 weight space는 $1$차원이고 여기에 $[x_\alpha,x_{-\alpha}]=h_\alpha\neq 0$인 $\mathfrak{g}(A)_{\pm\alpha}$의 원소 $x_{\pm\alpha}$가 있다. 만일 $\mathfrak{g}(A)_\alpha\subseteq I$라면 $h_\alpha\in I$가 되어 모순이므로, $I=0$이고 $\pi$는 동형이다.
:::

증명의 두 방향은 같은 다리의 양 끝이다. 역방향은 임의의 semisimple Lie algebra가 그 Cartan matrix로부터 generator와 relation으로 복원됨을 말하고, 정방향은 finite type Cartan matrix가 항상 그러한 semisimple Lie algebra에서 비롯됨을 말한다. 둘을 합치면 finite type Cartan matrix와 유한차원 semisimple Lie algebra가 서로를 유일하게 결정한다. 한 가지 주의할 부호 관례는 $[h_i,e_j]=a_{ji}e_j$의 첨자 순서이다. $h_i$는 $\alpha_i$에 딸린 coroot이고 $e_j$는 weight $\alpha_j$이므로 그 weight은 $\alpha_j(h_i)=\langle\alpha_j,\alpha_i\rangle$인데, [§근계, ⁋정의 16](/ko/math/lie_theory/root_systems#def16){: data-lid="33fsy" }의 $a_{ij}=\langle\alpha_i,\alpha_j\rangle=2(\alpha_i,\alpha_j)/(\alpha_j,\alpha_j)$ 관례 아래에서 이 값은 $a_{ji}$이고, 따라서 본문은 $[h_i,e_j]=a_{ji}e_j$로 적었다. 그러므로 Serre relation의 지수 $1-a_{ji}$ 역시 이 관례 아래에서 $\alpha_j$를 지나는 $\alpha_i$-string의 길이로 읽힌다.

## 분류와 Chevalley basis

Serre 정리는 root system 이론과 결합하여 분류를 완성한다. [§근계, ⁋명제 12](/ko/math/lie_theory/root_systems#prop12){: data-lid="q5mdb" }에서 보았듯 유한차원 semisimple Lie algebra는 Cartan subalgebra를 거쳐 root system을 낳고, simple root를 택하면 Cartan matrix가, 따라서 Dynkin diagram이 결정된다 ([§Borel subgroup, ⁋정의 1](/ko/math/lie_theory/borel_subgroup#def1){: data-lid="muk0g" }). 거꾸로 Serre 정리는 finite type Cartan matrix로부터 그것을 실현하는 유한차원 semisimple Lie algebra를 직접 구성해 준다. 이 두 방향이 서로 역임을 합치면 다음을 얻는다.

::: 따름정리 8
유한차원 semisimple Lie algebra의 isomorphism class와 finite type Cartan matrix의 equivalence class, 곧 Dynkin diagram 사이에 자연스러운 일대일 대응이 있다. Simple Lie algebra는 connected Dynkin diagram, 곧 $A_\ell(\ell\geq 1),B_\ell(\ell\geq 2),C_\ell(\ell\geq 3),D_\ell(\ell\geq 4)$의 네 무한족과 다섯 예외형 $E_6,E_7,E_8,F_4,G_2$에 대응한다.
:::
::: 증명
[정리 7](#thm7){: data-lid="1vom7" }의 역방향은 각 유한차원 semisimple $\mathfrak{g}$에 finite type Cartan matrix $A$를 대응시키고, 정방향은 각 $A$에 $\mathfrak{g}(A)$를 대응시킨다. 이 때 $A$는 Cartan subalgebra와 simple root들, 그리고 이들의 번호를 택하여 얻어진 것이다. 여기에서 $\mathfrak{g}$의 임의의 두 Cartan subalgebra가 $\Aut(\mathfrak{g})$의 원소로 서로 옮겨진다는 것은 증명 없이 받아들인다. 한편 한 Cartan subalgebra의 root system에서 positive root들의 모임 $\Phi^+$와 $\Phi'^+$는 Weyl group의 원소로 서로 옮겨진다. $\Phi^+\neq\Phi'^+$이면 $\Phi^+$의 simple root 중 $-\Phi'^+$에 속하는 것 $\alpha_i$가 있다. 그렇지 않다면 $\Phi^+$의 원소는 모두 $\Phi'^+$에 속하는 simple root들의 합이므로 $\Phi^+\subseteq\Phi'^+$이고, 두 집합의 크기가 같아 $\Phi^+=\Phi'^+$이기 때문이다. $s_i$는 $\alpha_i$를 $-\alpha_i$로 보내고 $\Phi^+$의 나머지 원소들을 자기들끼리 치환하므로 ([§Bruhat decomposition, ⁋정의 3](/ko/math/lie_theory/bruhat_decomposition#def3){: data-lid="csqmn" } 이후의 논의) $s_i\Phi^+=(\Phi^+\setminus\{\alpha_i\})\cup\{-\alpha_i\}$이고, 따라서 $s_i\Phi^+\cap(-\Phi'^+)$은 $\Phi^+\cap(-\Phi'^+)$보다 원소가 하나 적다. 이를 반복하면 $w\Phi^+=\Phi'^+$인 $w$를 얻고, $w$는 $\Phi^+$의 simple root들을 $\Phi'^+$의 simple root들로 보낸다. 두 경우 모두 정수 $\langle\alpha_i,\alpha_j\rangle$들이 보존되므로, $A$는 번호 매김에 따른 동시치환을 제외하고 $\mathfrak{g}$의 isomorphism class로 결정된다. 두 대응이 서로 역임은 [정리 7](#thm7){: data-lid="sm3v8" }의 동형 $\mathfrak{g}(A)\cong\mathfrak{g}$와 $\mathfrak{g}(A)$의 Cartan matrix가 $A$라는 것이 정확히 말하는 바이다. 동시치환에 대한 Cartan matrix의 equivalence class는 Dynkin diagram과 일대일 대응한다 ([§Borel subgroup, ⁋정의 1](/ko/math/lie_theory/borel_subgroup#def1){: data-lid="immx9" } 이후의 논의). 마지막으로 $0$이 아닌 $\mathfrak{g}$가 simple인 것은 그 Dynkin diagram이 connected인 것과 동치이다. $\mathfrak{g}$가 simple이 아니면 $0$이 아닌 semisimple ideal들의 direct sum $\mathfrak{g}=\mathfrak{g}_1\oplus\mathfrak{g}_2$이다. ([§Killing 형식과 Cartan 판정법, ⁋정리 10](/ko/math/lie_theory/killing_form_and_cartan_criterion#thm10){: data-lid="wv205" }) 두 성분의 Cartan subalgebra의 direct sum은 $\mathfrak{g}$의 Cartan subalgebra이고, 이에 대한 root와 simple root들은 두 성분의 것을 합한 것이며, 서로 다른 성분의 simple root들은 직교한다. 따라서 $A$는 적당한 번호 매김에서 두 block의 direct sum이고 Dynkin diagram은 connected가 아니다. 거꾸로 Dynkin diagram이 connected가 아니면 적당한 번호 매김에서 $A$는 두 finite type Cartan matrix $A_1,A_2$의 direct sum이고, 방금 본 것에 의해 $\mathfrak{g}(A_1)\oplus\mathfrak{g}(A_2)$의 Cartan matrix가 $A$이다. 그럼 [정리 7](#thm7){: data-lid="cleq9" }에 의해 $\mathfrak{g}\cong\mathfrak{g}(A)\cong\mathfrak{g}(A_1)\oplus\mathfrak{g}(A_2)$이므로 $\mathfrak{g}$는 simple이 아니다. Connected finite type Dynkin diagram의 목록이 네 무한족과 다섯 예외형뿐이라는 것은 generalized Cartan matrix의 positive definite 조건을 그래프 조합론으로 분류하여 얻어지며 ([§Borel subgroup, ⁋정리 6](/ko/math/lie_theory/borel_subgroup#thm6){: data-lid="vdgdx" }), 이로써 대응이 완성된다.
:::

이 분류에서 한 가지 정밀화는 $\mathfrak{g}(A)$를 정수계수로 적을 수 있다는 점이다. Serre 정리가 주는 generator $e_i,f_i,h_i$로부터 모든 root vector를 정수계수 bracket으로 만들어 내면, $\mathfrak{g}$의 basis를 적절히 고를 수 있다.

::: 참고 9 (Chevalley basis)
유한차원 semisimple Lie algebra $\mathfrak{g}$는 다음 성질을 갖는 basis $\{h_i\mid 1\leq i\leq\ell\}\cup\{e_\alpha\mid\alpha\in\Phi\}$를 갖는다. 모든 구조 상수가 정수이며, 특히 $[h_i,e_\alpha]=\langle\alpha,\alpha_i^{\vee}\rangle e_\alpha$, $[e_\alpha,e_{-\alpha}]=h_\alpha$ ($h_\alpha$는 coroot $\alpha^{\vee}$에 대응하는 $h_i$들의 정수계수 합), 그리고 $\alpha+\beta\in\Phi$일 때 $[e_\alpha,e_\beta]=\pm(p+1)e_{\alpha+\beta}$이다. 여기에서 $p$는 $\beta$를 지나는 $\alpha$-string $\beta-p\alpha,\ldots,\beta+q\alpha$의 왼쪽 길이이다.
:::

이러한 basis를 *Chevalley basis<sub>슈발레 기저</sub>*라 부른다. 그 존재는 Serre 정리가 주는 generator로부터 출발해 각 root vector $e_\alpha$를 부호까지 일관되게 normalize함으로써 증명되며, 구조 상수가 모두 정수이므로 $\mathfrak{g}$의 정수형 $\mathbb{Z}$-subalgebra를 정의할 수 있다. 이 정수형 $\mathfrak{g}_{\mathbb{Z}}$는 임의의 field $\mathbb{F}$ 위의 Lie algebra $\mathfrak{g}_{\mathbb{Z}}\otimes_{\mathbb{Z}}\mathbb{F}$와 Chevalley group을 정의하는 출발점이 된다. $\mathbb{F}$의 characteristic이 작으면 $\mathfrak{g}_{\mathbb{Z}}\otimes_{\mathbb{Z}}\mathbb{F}$는 semisimple이 아닐 수 있다. 가령 $\mathfrak{g}=\sl_2$이고 $\mathbb{F}=\mathbb{F}_2$이면 $[h,e]=2e=0$이고 $[h,f]=-2f=0$이므로 $h$가 center에 속하는 nilpotent Lie algebra를 얻는다.

---

**참고문헌**

**[Hum]** J. E. Humphreys, *Introduction to Lie algebras and representation theory*, Graduate Texts in Mathematics, Springer, 1972.  
**[Ser]** J.-P. Serre, *Complex semisimple Lie algebras*, Springer, 1987.  
**[Kac]** V. G. Kac, *Infinite-dimensional Lie algebras*, 3rd ed., Cambridge University Press, 1990.  
**[Bou]** N. Bourbaki, *Lie groups and Lie algebras, Chapters 4–6*, Springer, 2002.
