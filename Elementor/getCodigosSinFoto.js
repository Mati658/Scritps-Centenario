(function(){

    function fixImageTable(img, table) {
        let codigo = (table.querySelector('.codigo')).textContent.trim(); //agarro el codigo
        const marca = (table.querySelector('.marca')).textContent.trim(); //agarro el codigo
        // console.log(codigo)
        img.onerror = null;
        img.addEventListener("error", function() {
            this.onerror = null;
            // codigo = codigo.replace('/','_')
            codigo = codigo.replace('GR','')
            codigo = codigo.replace('IC','')
            // codigo = codigo.replace('LG','')
            codigo = codigo.replace('ML','')
            codigo = codigo.replace('PF','')
            codigo = codigo.replace('PY','')
            console.log(`${codigo},${marca}`);
        });

        if (img.complete && img.naturalWidth === 0) {
            // codigo = codigo.replace('/','_')
            codigo = codigo.replace('GR','')
            codigo = codigo.replace('IC','')
            // codigo = codigo.replace('LG','')
            codigo = codigo.replace('ML','')
            codigo = codigo.replace('PF','')
            codigo = codigo.replace('PY','')
            console.log(`${codigo},${marca.toLowerCase()}`);
        }
    }


    function setDefaultImagesTable() {
        console.log('Filtro')
        document.querySelectorAll("img.product-img").forEach(img => {
            const tr = img.closest('tr'); //subo al elemento tr que contiene la imagen
            fixImageTable(img, tr); //mando la imagen y el tr que contienen todo el td donde estàn las marcas
        });
    }

    let targetNode = null;

    if (document.querySelector("div.result-container")) {
        targetNode = document.querySelector("div.result-container"); 
    }

    console.log(targetNode)
    if (!targetNode) return; //si no hay ninguna table, no se ejecuta nada
    const observer = new MutationObserver(function() {
        if (document.querySelector("table")) {
             setDefaultImagesTable();
        }
    });

    observer.observe(targetNode, { childList: true, subtree: true }); //en cada cambio del table, se ejecuta

    if (document.querySelector("table")) {
        setDefaultImagesTable();
    }

})();