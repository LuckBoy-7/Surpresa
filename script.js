document.addEventListener('DOMContentLoaded', function () {

    const btnRevelar = document.getElementById('btnRevelar')
    const surpresa = document.getElementById('surpresa')
    const coracao = document.querySelector('.coracao')

    //Variavel para controlar o estado
    let revelado = false

    btnRevelar.addEventListener('click', function () {
        if (!revelado) {
            revelarSurpresa()
        } else {
            esconderSurpresa()
        }
    })
    
    function revelarSurpresa() {
        surpresa.classList.remove('escondido')

        btnRevelar.textContent = '💕 Esconder Surpresa'
        btnRevelar.style.background = 'linear-gradient(135deg, #ff6b6b, #c0392b)'

        btnRevelar.style.animation = 'pulsar 0.5s ease-in-out'
        setTimeout(() => {
            btnRevelar.style.animation = ''
        }, 500)

        revelado = true

        criarParticulas()
    }

    function esconderSurpresa() {
        surpresa.classList.add('escondido')

        btnRevelar.textContent = '💝 Revelar Surpresa'
        btnRevelar.style.background = 'linear-gradient(135deg, #e74c3c, #c0392b)'
        btnRevelar.style.animation = ''

        revelado = false
    }

    function criarParticulas() {
        const particulasContainer = document.querySelector('.particulas')
        const emojis = ['❤️', '💕', '💗', '💖', '💝', '✨', '💫']

        for (let i = 0; i < 10; i++) {
            setTimeout(() => {
                const particula = document.createElement('span')
                particula.textContent = emojis[Math.floor(Math.random() * emojis.length)]
                particula.style.cssText = `
                position: absolute;
                font-size: ${Math.random() * 20 + 15}px;
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 100}%;
                animation: particulaFlutuante ${Math.random() * 2 + 1.5}s ease-in-out infinite;
                animation-delay: ${Math.random() * 2}s;
                pointer-events: none;
                opacity: 0.8;
                `
                particulasContainer.appendChild(particula)

                setTimeout(() => {
                    particula.remove()
                }, 3000)
            }, i * 200)
        }
    }
})