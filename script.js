
    function dispararAlerta() {
              Swal.fire({
                title: 'Opa!',

                 html: `
                     <img src="izzy2.jpeg" style=" width: 100px; height: 100px;">

                   `,
                  confirmButtonText: 'Legal!'
              });
            }

    function desvia(btn) {
        // btn declarado na função
        btn.style.position = 'absolute';
        btn.style.bottom = geraPosicao(20, 70);
        btn.style.left = geraPosicao(20, 70);
        console.log('opa, desviei...');
    }

    function geraPosicao(min, max) {
        return (Math.random() * (max - min) + min) + "%";
    }

