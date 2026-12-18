// Cada par testa duas decisões diferentes. O exemplo usa outros valores.
type Task = [string, number, string, string];
export function transfer(node: string, seed: number) {
  const n = 3 + ((Math.imul(seed, 2654435761) >>> 0) % 17);
  const bank: Record<string, [Task, Task]> = {
    "t0-arithmetic-fluency": [
      [
        `Um lote de ${n} caixas com 24 sensores por caixa perdeu 3 sensores de cada caixa e mais 5 no transporte. Quantos kits completos de 8 sensores podem ser montados?`,
        Math.floor((21 * n - 5) / 8),
        "Separe as perdas por caixa da perda única. O que fazer com o resto?",
        "Com 4 caixas de 12, perdendo 2 por caixa e 3 no total, sobram 4 × (12 − 2) − 3 = 37. Para kits de 6, cabem 6 kits e sobra 1.",
      ],
      [
        `Um registrador numera pulsos de 0 a 59 e recomeça em 0. Ele marca 47. Após ${37 * n + 13} novos pulsos, qual número estará no visor?`,
        (60 + 37 * n) % 60,
        "Inclua o valor inicial antes de retirar os ciclos completos.",
        "Em um ciclo de 10 posições, partir de 8 e avançar 25 leva ao resto de 33 por 10, isto é, 3.",
      ],
    ],
    "t0-fractions-ratios": [
      [
        `Após gastar 1/4 da carga inicial e depois 1/3 do restante, uma bateria tem ${n * 9} Wh. Qual era a carga inicial em Wh?`,
        18 * n,
        "As duas frações usam bases diferentes. Trabalhe de trás para a frente.",
        "Se você usa metade e depois 1/5 do restante, conserva 1/2 × 4/5 = 2/5. Se restam 8, a quantidade inicial era 8 ÷ (2/5) = 20.",
      ],
      [
        `Uma mistura contém A e B na razão 2 para 3. Após acrescentar ${n * 2} litros de A, os volumes se igualam. Qual era o volume inicial total em litros?`,
        10 * n,
        "Quantas partes da razão representam a diferença?",
        "Na razão 3 para 5, uma diferença de 6 corresponde a 2 partes. Cada parte vale 3 e o total vale 8 × 3 = 24.",
      ],
    ],
    "t0-powers-roots": [
      [
        `Uma imagem quadrada ocupa ${2 ** (2 * n + 1)} bytes, sem cabeçalho, com 16 bits por pixel. Quantos pixels há em cada lado? Considere 8 bits por byte.`,
        2 ** n,
        "Converta bytes em pixels antes de recuperar a dimensão linear.",
        "Com 400 bytes e 4 bytes por pixel há 100 pixels. Em um quadrado, cada lado tem √100 = 10 pixels.",
      ],
      [
        `Um arquivo de 2^${n + 5} bytes é comprimido para 1/4 do tamanho e dividido em blocos de 2^${n - 1} bytes. Quantos blocos são necessários se houver mais ${n} blocos de controle?`,
        16 + n,
        "Escreva o fator de compressão como potência de base 2.",
        "Para 2¹⁰ bytes reduzidos à metade e blocos de 2⁶, a divisão dá 2^(10−1−6) = 8 blocos antes do controle.",
      ],
    ],
    "t0-algebraic-expressions": [
      [
        `Um quadrado de lado x recebe uma moldura externa de largura ${n}. A área só da moldura é ax + b. Quanto vale a + b?`,
        4 * n + 4 * n * n,
        "A moldura aumenta cada lado nas duas extremidades.",
        "Com largura 2, a área adicional é (x + 4)² − x² = 8x + 16. Somar coeficientes equivale a avaliar em x = 1.",
      ],
      [
        `Ao substituir (x² − ${n * n})/(x − ${n}) por um polinômio, um programa passou a aceitar uma entrada proibida. Qual é o valor do polinômio nessa entrada?`,
        2 * n,
        "O cancelamento preserva os valores apenas no domínio original.",
        "A expressão (x² − 4)/(x − 2) coincide com x + 2 para x ≠ 2. O polinômio vale 4 em 2, mas a fração é indefinida ali.",
      ],
    ],
    "t0-linear-equations": [
      [
        `Dois planos custam 12 + 7x e ${12 + 4 * n} + 3x reais. Para quantas horas inteiras de uso o segundo passa a ser estritamente mais barato pela primeira vez?`,
        n + 1,
        "A igualdade é apenas o ponto de empate.",
        "Se 5x > 12 + 2x, então x > 4. A primeira hora inteira possível é 5.",
      ],
      [
        `Duas leituras consecutivas, x e x + 6, entram em uma média ponderada com pesos 2 e 3, respectivamente. O resultado é ${n + 3}.6. Qual foi a primeira leitura?`,
        n,
        "Multiplique a média pela soma dos pesos antes de isolar a incógnita.",
        "Para leituras x e x + 4 com pesos 1 e 3, a média é (x + 3(x + 4))/4 = x + 3.",
      ],
    ],
    "t0-cartesian-functions": [
      [
        `Um ponto no eixo x está à mesma distância de (0,0) e (${2 * n},${2 * n}). Qual é sua abscissa?`,
        2 * n,
        "Iguale os quadrados das distâncias para eliminar as raízes.",
        "Com A=(0,0), B=(4,2) e P=(x,0), temos x²=(x−4)²+4. Cancelando x², vem 8x=20.",
      ],
      [
        `O ponto médio de AB é (${n},${2 * n}). Se A=(0,0), qual a soma das coordenadas de B?`,
        6 * n,
        "Recupere separadamente cada coordenada do extremo.",
        "Se a média de duas abscissas é 7 e a primeira é 4, a outra é 2 × 7 − 4 = 10.",
      ],
    ],
    "t0-linear-functions": [
      [
        `Um sensor linear marca 2 V a −10 °C e 6 V a 70 °C. Qual a temperatura em °C para ${2 + n / 5} V?`,
        4 * n - 10,
        "Use a variação por volt e inclua o deslocamento da origem.",
        "Entre (1 V, 5 °C) e (3 V, 25 °C), a taxa é 10 °C/V. A função inversa é T = 5 + 10(V − 1).",
      ],
      [
        `Uma calibração afim envia 2 para ${2 * n + 7} e 5 para ${5 * n + 7}. Qual entrada produz saída ${n * n + 7}?`,
        n,
        "Determine a inclinação e o intercepto antes de inverter a função.",
        "Se f(1)=8 e f(3)=14, a inclinação é 3 e f(x)=3x+5. Para f(x)=20, x=5.",
      ],
    ],
    "t0-quadratic-functions": [
      [
        `Com ${4 * n} metros de cerca, um jardim retangular usa um muro como um dos lados. Qual é a área máxima em m², cercando só os outros três lados?`,
        2 * n * n,
        "Se a largura aparece duas vezes, quanto sobra para o comprimento?",
        "Com 8 metros, A(x)=x(8−2x)=8−2(x−2)². O máximo é 8, pois o quadrado é sempre não negativo.",
      ],
      [
        `Uma trajetória tem altura h(t)=−t²+${2 * n}t. Por quantas unidades de tempo a altura fica acima de ${n * n - (n - 1) ** 2}?`,
        2 * (n - 1),
        "Encontre os dois instantes de cruzamento e calcule o intervalo.",
        "Se h=9−(t−3)², então h>8 equivale a |t−3|<1. Entre 2 e 4 decorrem 2 unidades.",
      ],
    ],
    "t0-exp-log-functions": [
      [
        `Um sinal perde metade da intensidade a cada 3 minutos. Começa em ${2 ** (n + 2)} unidades. Após quantos minutos completos fica estritamente abaixo de 4 pela primeira vez? Considere decaimento contínuo.`,
        3 * n + 1,
        "Distingua o instante em que o sinal é igual ao limite do primeiro minuto inteiro posterior.",
        "Se a intensidade cai de 16 para 2 em três meias-vidas de 2 minutos, ela chega a 2 em 6 minutos e fica abaixo no minuto 7.",
      ],
      [
        `Determine o menor inteiro x no domínio de ln(x − ${n}) + ln(${n + 5} − x).`,
        n + 1,
        "Os dois argumentos precisam ser positivos ao mesmo tempo.",
        "Para ln(x−2)+ln(6−x), a interseção é 2<x<6. O primeiro inteiro é 3.",
      ],
    ],
    "t0-trigonometry": [
      [
        `Uma rampa sobe ${3 * n} m ao longo de ${5 * n} m de percurso inclinado. Qual é a projeção horizontal em metros?`,
        4 * n,
        "Use o cosseno do ângulo da rampa. Ele é positivo neste triângulo.",
        "Se sen θ = 5/13, então cos θ = √(1−25/169) = 12/13. Multiplique pela hipotenusa para obter a projeção.",
      ],
      [
        `Um sinal y(t)=${n} cos(πt/${n + 1}) começa no máximo. Em que instante positivo atinge pela primeira vez o valor −${n}?`,
        n + 1,
        "Do máximo ao mínimo decorre metade do período.",
        "Para cos(πt/4), o primeiro mínimo ocorre quando πt/4 = π, ou seja, em t = 4.",
      ],
    ],
    "t0-complex-numbers": [
      [
        `Um sinal z = ${n} + 2i é multiplicado por 1 − i. Qual a parte imaginária do resultado?`,
        2 - n,
        "Distribua o produto e separe os termos com i dos termos reais.",
        "Em (3+i)(2−i)=6−3i+2i−i²=7−i, a parte imaginária é −1.",
      ],
      [
        `Um sinal z = ${n} + i é amplificado por 2i. Qual o quadrado do módulo do sinal resultante?`,
        4 * (n * n + 1),
        "Ao multiplicar números complexos, seus módulos se multiplicam.",
        "Se |z|²=5 e o ganho é 3i, o novo módulo ao quadrado é 9 × 5 = 45.",
      ],
    ],
    "t0-vectors-2d": [
      [
        `Um robô percorre (${3 * n},${4 * n}) e depois (0,−${4 * n}). Quantas unidades a distância total excede o módulo do deslocamento?`,
        6 * n,
        "Compare a soma das normas com a norma da soma.",
        "Para (3,4) e (−3,0), a distância é 5+3=8 e o deslocamento tem norma 4. A diferença é 4.",
      ],
      [
        `Uma força (${n},−2) realiza trabalho nulo em um deslocamento (4,y). Determine y.`,
        2 * n,
        "Trabalho nulo indica produto escalar zero.",
        "Se (5,−1)·(2,y)=0, então 10−y=0 e y=10.",
      ],
    ],
  };
  return (bank[node] ?? []).map(([promptPtBR, value, hint, example], i) => ({
    promptPtBR,
    promptEn: promptPtBR,
    expectedLatex: String(value),
    form: "equivalent" as const,
    paramSignature: "transfer:" + i + ":" + n,
    hint,
    example,
  }));
}
