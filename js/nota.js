function calcular(){

    
    let notas = [
        [
            Number(document.getElementById("n11").value),
            Number(document.getElementById("n12").value),
            Number(document.getElementById("n13").value)
        ],
        [
            Number(document.getElementById("n21").value),
            Number(document.getElementById("n22").value),
            Number(document.getElementById("n23").value)
        ],
        [
            Number(document.getElementById("n31").value),
            Number(document.getElementById("n32").value),
            Number(document.getElementById("n33").value)
        ],
        [
            Number(document.getElementById("n41").value),
            Number(document.getElementById("n42").value),
            Number(document.getElementById("n43").value)
        ]
    ];

   
    let finales = [];

    for (let i = 0; i < 4; i++) {

        let n1 = notas[i][0] * 0.30;
        let n2 = notas[i][1] * 0.30;
        let n3 = notas[i][2] * 0.40;

        let definitiva = n1 + n2 + n3;

        finales[i] = definitiva;

        document.getElementById("total" + (i + 1)).innerText = definitiva.toFixed(2);
    }

    
    let promedioCurso = finales.reduce((a, b) => a + b, 0) / finales.length;

    
    document.getElementById("subtotal").innerText = promedioCurso.toFixed(2);
    document.getElementById("total").innerText = promedioCurso.toFixed(2);
}
