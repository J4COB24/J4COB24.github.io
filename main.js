document.addEventListener('DOMContentLoaded', () => {
        const klienci = document.querySelectorAll('.klient');
        const opiniaTekst = document.getElementById('opinia-tekst');
        const gwiazdki = document.querySelector('.gwiazdki');
        const ocenaTekst = document.querySelector('.ocena-tekst');

        klienci.forEach(klient => {
            klient.addEventListener('click', () => {
                klienci.forEach(k => k.classList.remove('aktywny'));
                klient.classList.add('aktywny');

                opiniaTekst.style.opacity = '0';
                setTimeout(() => {
                    opiniaTekst.textContent = klient.getAttribute('data-tekst');
                    gwiazdki.textContent = klient.getAttribute('data-gwiazdki');
                    ocenaTekst.textContent = klient.getAttribute('data-ocena');
                    opiniaTekst.style.opacity = '1';
                }, 150);
            });
        });
    });