//Carga automatica imagenes de logo de marcas 

(function(){

    let flagBloqueo = false;
    let flagPageCarrito = false;
    //#region Functions
    
    function bloquearButton(button) {
        flagBloqueo = true;
        button.style.background = 'red'
        button.innerText = 'Productos en 0'
        button.addEventListener('click', function(event) {
            // Evita que el enlace siga la URL
            event.preventDefault();
        });
    }

    function desbloquearButton(button) {
        flagBloqueo = false;
        button.style.background = '#1d1d1b'
        button.innerText = 'Finalizar compra'
    }

    function controlarButton() {
        console.log('carrito flotante');
        const carrito = document.querySelector("ul.cart-products");
        const button = document.querySelector('a.btn.btn-primary.btn-block.btn-lg.mb-2')
        carrito.querySelectorAll('li').forEach(item => {
            const tr = item.querySelector('div.row.align-items-center.mt-2.no-gutters').querySelectorAll('div')[2].querySelectorAll('span')[1].innerText;
            const cant = tr.split('$')[1].trim();
            if (Number(cant) === 0  && !flagBloqueo) {
                // console.log()
                bloquearButton(button);
                // return;
            }
        });
    }

    function controlarButtonCarrito() {
        console.log('page carrito');
        const carrito = document.querySelector("ul.cart-items");
        const buttons = document.querySelectorAll('a.btn.btn-primary.btn-lg.btn-block')
        carrito.querySelectorAll('li').forEach(item => {
            const tr = item.querySelector('div.col.col-auto.col-md.price').querySelector('strong').innerText;
            const cant = tr.split('$')[1].trim();
            if (Number(cant) === 0) {
                // console.log()
                bloquearButton(buttons[0]);
                bloquearButton(buttons[1]);
                return;
            }
        });
    }
    
    //#endregion



    //#region Logica

    let targetNode = null;

    try {
        if(document.querySelector("div.cart-container")){
            targetNode = document.querySelector("div.cart-container"); 
            flagPageCarrito = true;
        }else if (document.getElementById("blockcart-content")) {
            targetNode = document.getElementById("blockcart-content"); 
        }
    } catch (error) {
        console.log(error)
    }

    console.log(targetNode)
    if (!targetNode) return;
    const observer = new MutationObserver(function() {
        if(document.querySelector("div.cart-container")){
            controlarButtonCarrito(); 
        }else if (document.getElementById("blockcart-content")) {
            controlarButton();
        } 
    });

    observer.observe(targetNode, { childList: true, subtree: true }); //en cada cambio del table, se ejecuta

    if(document.querySelector("div.cart-container")){
        controlarButtonCarrito(); 
    }else if (document.getElementById("blockcart-content")) {
        controlarButton();
    } 

    //#endregion
})();
