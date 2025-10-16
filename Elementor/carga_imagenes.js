//Carga automatica imagenes de logo de marcas 

(function(){
    const imagenDefaul = 'https://www.centenarioglobal.com.ar/img/p/es-default-home_default.jpg';

    const marcas = {
        Ag: 'https://www.centenarioglobal.com.ar/img/m/303-small_default.jpg',
        Anaerobicos: 'https://dcdn-us.mitiendanube.com/stores/001/489/377/products/logo-anaerobicos1-4963f1537e6ee3764916717521368150-640-0.png',
        Armetal: 'https://armetal.com.ar/img/logo.svg',
        Clevers: 'https://autopartesweb.s3-sa-east-1.amazonaws.com/logos/clevers.png',
        Dauer: 'https://www.dauer.com.ar/wp-content/uploads/2021/05/Logo_ancho800.png',
        Dexco: 'https://http2.mlstatic.com/D_NQ_NP_605667-MLA53591430231_022023-O.webp',
        Dolz: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtJ14g4E0DQ1x3LCT8936Jxk9utUforgYrQA&s',
        Etma: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbtpYC0bCmlgVvz2eGS-nfX8sPlXJbpdSl9A&s',
        Fmg: 'https://www.centenarioglobal.com.ar/img/m/305-small_default.jpg',
        Fremax: 'https://etman.com.ar/wp-content/uploads/617.png',
        Gl10: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2bwCgecx3YTdG3xxF2uzDQiDrO6qSNmr4qw&s',
        Griffo: 'https://http2.mlstatic.com/storage/mshops-appearance-api/images/86/213614986/logo-2022092709461667900.png',
        Hutchinson: 'https://cdn.worldvectorlogo.com/logos/hutchinson-logo.svg',
        Icsa: 'https://lh3.googleusercontent.com/proxy/F_Bi8vuePvCJE070Hxgtz-2AyJWDvwMuoeXLV12SMszOBbBWUSN0TQnijyVFT56goRlFoY365oF46NUa4oppIemeOUh2OsV1dJrmsaGKv2htgdk',
        Kobla: 'https://vlautopartes.com.ar/wp-content/uploads/2023/11/Kobla.png',
        'Lista General': 'https://www.centenarioglobal.com.ar/img/m/270-small_default.jpg',
        Lumamec: 'https://www.centenarioglobal.com.ar/img/m/283-small_default.jpg',
        Mattioli: 'https://etman.com.ar/wp-content/uploads/135.png',
        Millgom: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVM4QpT0l7OLj30UUBb1N1tHJBQ4qkp10hLw&s',
        Nacional: 'https://www.centenarioglobal.com.ar/img/m/287-small_default.jpg',
        Nakata: 'https://etman.com.ar/wp-content/uploads/575.png',
        Paulucci: 'https://etman.com.ar/wp-content/uploads/626.png',
        Penetrit: 'https://www.martinmorris.ar/images/brand/penetrit.png',
        Plasbestos: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtUIXFuGyZPB_ChSrMdIGwEo_lU4M0ZduAig&s',
        'Power Engine': 'https://www.centenarioglobal.com.ar/img/m/292-small_default.jpg',
        Pruyer: 'https://etman.com.ar/wp-content/uploads/578.png',
        Purflux: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS842Yvj_miusZuSkYobNkFA_DDRIwksidu5Q&s',
        Raybestos: 'https://e7.pngegg.com/pngimages/790/366/png-clipart-logo-raybestos-brake-pad-set-brand-discount-auto-parts-text-trademark.png',
        'Rey Goma': 'https://autopartesweb.s3.sa-east-1.amazonaws.com/logos/rey-goma.png',
        Sadar: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRp7dSM-T4cAdVqsf_Njcuto4_vi0fJibteWg&s',
        Tensa: 'https://etman.com.ar/wp-content/uploads/225.png',
        Traxion: 'https://etman.com.ar/wp-content/uploads/126.png',
        Viemar: 'https://www.viemar.com/image/resize_crop?w=1600&h=900&q=100&src=https://img.youtube.com/vi/-Dh8sek_TXQ/maxresdefault.jpg',
        Vth: 'https://etman.com.ar/wp-content/uploads/516.png',
        Wagnerlockheed: 'https://etman.com.ar/wp-content/uploads/069.png',
    };

    function fixImageTable(img, table) {
        const marca = (table.querySelector('.marca')).textContent.trim(); //agarro la marca
        img.onerror = null;
        img.addEventListener("error", function() {
            this.onerror = null;
            this.src = marcas[marca]; //pongo la imagen default de la marca
        });

        // Si ya falló la carga de antes y no se cambiaron las imagenes
        if (img.complete && img.naturalWidth === 0) {
            img.src = marcas[marca]; //pongo la imagen default de la marca
        }
    }

    function fixImageHome(img, table) {
        let marca = (table.querySelector('.product-brand.text-muted')); //agarro la marca
        marca = (marca.querySelector('a')).textContent.trim(); //agarro la marca
        img.onerror = null;
        img.addEventListener("error", function() {
            this.onerror = null;
            this.src = marcas[marca]; //pongo la imagen default de la marca
        });

        // Si ya falló la carga de antes y no se cambiaron las imagenes
        if ((img.complete && img.naturalWidth === 0) || img.src === "https://www.centenarioglobal.com.ar/img/p/es-default-home_default.jpg" ) {
            img.src = marcas[marca]; //pongo la imagen default de la marca
            img.className = 'img-fluid.swiper-lazy.lazy-product-image.product-thumbnail-first.loaded'       
        }
    }

    function fixImagePageProducto(img, table) {
        // console.log(img)
        let marca = "";
        if (table.querySelector('div.product-brand.text-muted')) {
            // console.log("Page producto: " + table)
            marca = (table.querySelector('div.product-brand.text-muted')); //agarro la marca
            marca = (marca.querySelector('a')).textContent.trim(); //agarro la marca
        }else{
            marca = imagenDefaul;
        }
        img.onerror = null;
        img.addEventListener("error", function() {
            this.onerror = null;
            this.src = marcas[marca]; //pongo la imagen default de la marca
        });

        // Si ya falló la carga de antes y no se cambiaron las imagenes
        if ((img.complete && img.naturalWidth === 0) || img.src === "https://www.centenarioglobal.com.ar/img/p/es-default-home_default.jpg" ) {
            img.src = marcas[marca]; //pongo la imagen default de la marca
            img.className = 'img-fluid.swiper-lazy.lazy-product-image.product-thumbnail-first.loaded'
        }
    }
    
    function fixImage(img, table) {
        try {
            const elemento = (table.querySelector('div.product-brand.text-muted'));
            const marca = (elemento.querySelector('a')).textContent.trim(); //agarro la marca
            img.onerror = null;
            img.addEventListener("error", function() {
                this.onerror = null;
                this.src = marcas[marca]; //pongo la imagen default de la marca
            });
    
            // Si ya falló la carga de antes y no se cambiaron las imagenes
            if ((img.complete && img.naturalWidth === 0) || img.src === "https://www.centenarioglobal.com.ar/img/p/es-default-home_default.jpg" ) {
                img.src = marcas[marca]; //pongo la imagen default de la marca
            }
        } catch (error) {
            console.log(error);
        }
    }

    function setDefaultImagesTable() {
        console.log('Filtro')
        document.querySelectorAll("img.product-img").forEach(img => {
            const tr = img.closest('tr'); //subo al elemento tr que contiene la imagen
            fixImageTable(img, tr); //mando la imagen y el tr que contienen todo el td donde estàn las marcas
        });
    }

    function setDefaultImagesHome() {
        console.log('Home')
        const elementoPadre = document.querySelector('div.swiper-container-wrapper.swiper-overflow.swiper-arrows-middle');
        elementoPadre.querySelectorAll("img.img-fluid.swiper-lazy.lazy-product-image.product-thumbnail-first.loaded").forEach(img => {
            const tr = img.closest('article.product-miniature.product-miniature-default.product-miniature-grid.product-miniature-layout-1.js-product-miniature'); //subo al elemento que contiene la imagen
            fixImageHome(img, tr); //mando la imagen y el tr que contienen todo el td donde estàn las marcas
        });
        elementoPadre.querySelectorAll("img.img-fluid.product-thumbnail-first").forEach(img => {
            const tr = img.closest('article.product-miniature.product-miniature-default.product-miniature-grid.product-miniature-layout-1.js-product-miniature'); //subo al elemento que contiene la imagen
            fixImage(img, tr); //mando la imagen y el tr que contienen todo el td donde estàn las marcas
        });
    }

    function setDefaultImagePageProducto() {
        console.log('Página producto')
        document.querySelectorAll("img.img-fluid.product-thumbnail-first").forEach(img => {
            const tr = img.closest('article.product-miniature.product-miniature-default.product-miniature-grid.product-miniature-layout-1.js-product-miniature'); //subo al elemento tr que contiene la imagen
            fixImagePageProducto(img, tr); //mando la imagen y el tr que contienen todo el td donde estàn las marcas
        });
    }

    function setDefaultImages() {
        console.log('marcas')
        document.querySelectorAll("img.img-fluid.js-lazy-product-image.lazy-product-image.product-thumbnail-first.entered.error").forEach(img => {
            const tr = img.closest('div.row.medium-gutters.product-miniature-list-row'); //subo al elemento que contiene la imagen
            fixImage(img, tr); //mando la imagen y el tr que contienen todo el td donde estàn las marcas
        });
        document.querySelectorAll("img.img-fluid.product-thumbnail-first").forEach(img => {
            const tr = img.closest('div.row.medium-gutters.product-miniature-list-row'); //subo al elemento tr que contiene la imagen
            fixImage(img, tr); //mando la imagen y el tr que contienen todo el td donde estàn las marcas
        });
    }

    let targetNode = null;

    try {
        if (document.querySelector("div.result-container")) {
            targetNode = document.querySelector("div.result-container"); 
        }else if (document.querySelector("div.swiper-container-wrapper.swiper-overflow.swiper-arrows-middle")) {
            targetNode = document.querySelector("div.swiper-container-wrapper.swiper-overflow.swiper-arrows-middle"); 
        }else if(document.querySelector('div.block-content.swiper-container-wrapper')){
            targetNode = document.querySelector('div.block-content.swiper-container-wrapper');
        }
        else if(document.getElementById('js-product-list')){
            targetNode = document.getElementById('js-product-list');
        }
    } catch (error) {
        console.log(error)
    }

    console.log(targetNode)
    if (!targetNode) return; //si no hay ninguna table, no se ejecuta nada
    const observer = new MutationObserver(function() {
        if (document.querySelector("table")) {
             setDefaultImagesTable();
        }else if(document.querySelector("div.swiper-container-wrapper.swiper-overflow.swiper-arrows-middle")){
            setDefaultImagesHome();
        }else if(document.querySelector("div.block-content.swiper-container-wrapper")){
            setDefaultImagePageProducto();
        }
        else{
            setDefaultImages()  ;
        }
    });

    observer.observe(targetNode, { childList: true, subtree: true }); //en cada cambio del table, se ejecuta

    if (document.querySelector("table")) {
        setDefaultImagesTable();
    }else if(document.querySelector("div.swiper-container-wrapper.swiper-overflow.swiper-arrows-middle")){        
        setDefaultImagesHome();
    }else if(document.querySelector("div.block-content.swiper-container-wrapper")){
        setDefaultImagePageProducto();
    }else{
        targetNode = document.querySelector("js-product-list"); 
        setDefaultImages()  ;
    }

})();