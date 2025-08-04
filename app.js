"use strict"

const botaoTrocarCor = document.getElementById('trocar-cor')

botaoTrocarCor.addEventListener('click', trocarCor)

function trocarCor() {
    const cor = document.getElementById('cor').value
    document.documentElement.style.setProperty('--bg-color', cor)
}