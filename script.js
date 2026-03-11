import {calcularMedia, definirStatus} from './opc.js'

// Processar todos os alunos de uma vez (extrai as informações da tabela, calcula a média e define o status)
// index é a posição do aluno na tabela (0 para o primeiro, 1 para o segundo, etc)
// row é a linha da tabela correspondente ao aluno
// O código percorre cada linha da tabela, extrai as notas, calcula a média e atualiza a média e o status na tabela
// to fixed(2) é usado para limitar a média a duas casas decimais
// ${aluno} é usado para acessar as classes específicas de cada aluno (nota1_aluno1, nota2_aluno1, etc)

document.querySelectorAll('tbody tr').forEach((row, index) => {
        const aluno = index + 1 // Para começar a contagem dos alunos a partir de 1

        const nota1 = parseInt(document.querySelector(`.nota1_aluno${aluno}`).textContent)
        const nota2 = parseInt(document.querySelector(`.nota2_aluno${aluno}`).textContent)
        const nota3 = parseInt(document.querySelector(`.nota3_aluno${aluno}`).textContent)
        
        const media = calcularMedia(nota1, nota2, nota3)
        document.querySelector(`.media_aluno${aluno}`).textContent = media.toFixed(2)
        document.querySelector(`.status_aluno${aluno}`).textContent = definirStatus(media)
})

