
function mostrarLista(array, id){
    let lista = document.getElementById(id)
    lista.innerHTML = ""

    for(let i = 0; i < array.length; i++){
        lista.innerHTML += "<li>" + array[i] + "</li>"
    }
}

let ropa = []
let xs = []
let s = []
let m = []
let l = []
let xl = []
let xxl = []
let xxxl = []



function agregarstock(){
    let ropita =document.getElementById("ropa")
    let ropa1 = ropita.value.toLowerCase().trim()
    if(ropa1 === ""){
        return
    }
    let palabras = ropa1.split(" ")
    let talla = palabras[palabras.length - 1]
    ropa.push(ropa1)
    mostrarLista(ropa, "stock")
    ropita.value = ""
    if(talla === "xs"){
        xs.push(ropa1)
        mostrarLista(xs, "xs")
    }
    else if(talla === "s"){
        s.push(ropa1)
        mostrarLista(s, "s")
    }
    else if(talla === "m"){
        m.push(ropa1)
        mostrarLista(m, "m")
    }
    else if(talla === "xxxl"){
        xxxl.push(ropa1)
        mostrarLista(xxxl, "xxxl")
    }
    else if(talla === "xxl"){
        xxl.push(ropa1)
        mostrarLista(xxl, "xxl")
    }
    else if(talla === "xl"){
        xl.push(ropa1)
        mostrarLista(xl, "xl")
    }
    else if(talla === "l"){
        l.push(ropa1)
        mostrarLista(l, "l")
    }
    guardar()
}

let mes = []


function vender(){
    let vendido =document.getElementById("vendi")
    let vendido1 = vendido.value.toLowerCase().trim()

    if(vendido1 === ""){
        return
    }

    let palabras = vendido1.split(" ")
    let talla = palabras[palabras.length - 1]

    let eliminar = ropa.indexOf(vendido1)

    if(eliminar === -1){
        document.getElementById("no").textContent = "Esa prenda no existe"
    }
    else{
        ropa.splice(eliminar,1)
        document.getElementById("no").textContent = ""
        mes.push(vendido1)
        mostrarLista(mes, "vendio")
    }

    mostrarLista(ropa, "stock")
    vendido.value = ""

    if(talla === "xxxl"){
    let ta1 = xxxl.indexOf(vendido1)
        if(ta1 !== -1){
            xxxl.splice(ta1,1)
        }
    mostrarLista(xxxl, "xxxl")
    }
    else if(talla === "xxl"){
    let ta2 = xxl.indexOf(vendido1)
        if(ta2 !== -1){
            xxl.splice(ta2,1)
        }
    mostrarLista(xxl, "xxl")
    }
    else if(talla === "xl"){
    let ta3 = xl.indexOf(vendido1)
        if(ta3 !== -1){
            xl.splice(ta3,1)
        }
    mostrarLista(xl, "xl")
    }
    else if(talla === "xs"){
    let ta4 = xs.indexOf(vendido1)
        if(ta4 !== -1){
            xs.splice(ta4,1)
        }
    mostrarLista(xs, "xs")
    }
    else if(talla === "s"){
    let ta5 = s.indexOf(vendido1)
        if(ta5 !== -1){
            s.splice(ta5,1)
        }
    mostrarLista(s, "s")
    }
    else if(talla === "m"){
    let ta6 = m.indexOf(vendido1)
        if(ta6 !== -1){
            m.splice(ta6,1)
        }
    mostrarLista(m, "m")
    }
    else if(talla === "l"){
    let ta7 = l.indexOf(vendido1)
        if(ta7 !== -1){
            l.splice(ta7,1)
        }
    mostrarLista(l, "l")
    }
    guardar()
}

let fil = document.getElementById("buscar")
function filtrar(){
    let filtra = fil.value.toLowerCase()
    let resultado = []
    

    if(filtra === ""){
        mostrarLista(ropa, "stock")
        return
    }

    for(let i=0;i<ropa.length;i++){
        let rebuscar=ropa[i].includes(filtra)

        if(rebuscar){
            resultado.push(ropa[i])
        }
    }
    mostrarLista(resultado, "stock")
}


function eliminar(){
    let olvidar = document.getElementById("elimi")
    let olvi = olvidar.value.toLowerCase().trim()

    let destruir = ropa.indexOf(olvi)

    if(destruir > -1){

        let palabras = olvi.split(" ")
        let talla = palabras[palabras.length - 1]

        ropa.splice(destruir,1)
        mostrarLista(ropa,"stock")

        if(talla === "xs"){
            let i = xs.indexOf(olvi)
            if(i !== -1) xs.splice(i,1)
            mostrarLista(xs,"xs")
        }
        else if(talla === "s"){
            let i = s.indexOf(olvi)
            if(i !== -1) s.splice(i,1)
            mostrarLista(s,"s")
        }
        else if(talla === "m"){
            let i = m.indexOf(olvi)
            if(i !== -1) m.splice(i,1)
            mostrarLista(m,"m")
        }
        else if(talla === "l"){
            let i = l.indexOf(olvi)
            if(i !== -1) l.splice(i,1)
            mostrarLista(l,"l")
        }
        else if(talla === "xl"){
            let i = xl.indexOf(olvi)
            if(i !== -1) xl.splice(i,1)
            mostrarLista(xl,"xl")
        }
        else if(talla === "xxl"){
            let i = xxl.indexOf(olvi)
            if(i !== -1) xxl.splice(i,1)
            mostrarLista(xxl,"xxl")
        }
        else if(talla === "xxxl"){
            let i = xxxl.indexOf(olvi)
            if(i !== -1) xxxl.splice(i,1)
            mostrarLista(xxxl,"xxxl")
        }
    }

    olvidar.value = ""
    guardar()
}

function guardar(){
    localStorage. setItem("ropa", JSON.stringify(ropa))
    localStorage. setItem("xs", JSON.stringify(xs))
    localStorage. setItem("s", JSON.stringify(s))
    localStorage. setItem("m", JSON.stringify(m))
    localStorage. setItem("l", JSON.stringify(l))
    localStorage. setItem("xl", JSON.stringify(xl))
    localStorage. setItem("xxl", JSON.stringify(xxl))
    localStorage. setItem("xxxl", JSON.stringify(xxxl))
    localStorage. setItem("mes", JSON.stringify(mes))
}

function cargar(){

    let dataRopa = localStorage.getItem("ropa")
    if(dataRopa){
        ropa = JSON.parse(dataRopa)
        mostrarLista(ropa, "stock")
    }

    let dataXs = localStorage.getItem("xs")
    if(dataXs){
        xs = JSON.parse(dataXs)
        mostrarLista(xs, "xs")
    }

    let dataS = localStorage.getItem("s")
    if(dataS){
        s = JSON.parse(dataS)
        mostrarLista(s, "s")
    }

    let dataM = localStorage.getItem("m")
    if(dataM){
        m = JSON.parse(dataM)
        mostrarLista(m, "m")
    }

    let dataL = localStorage.getItem("l")
    if(dataL){
        l = JSON.parse(dataL)
        mostrarLista(l, "l")
    }

    let dataXl = localStorage.getItem("xl")
    if(dataXl){
        xl = JSON.parse(dataXl)
        mostrarLista(xl, "xl")
    }

    let dataXxl = localStorage.getItem("xxl")
    if(dataXxl){
        xxl = JSON.parse(dataXxl)
        mostrarLista(xxl, "xxl")
    }

    let dataXxxl = localStorage.getItem("xxxl")
    if(dataXxxl){
        xxxl = JSON.parse(dataXxxl)
        mostrarLista(xxxl, "xxxl")
    }

    let dataMes = localStorage.getItem("mes")
    if(dataMes){
        mes = JSON.parse(dataMes)
        mostrarLista(mes, "vendio")
    }
}
function verificarAcceso(){
    let claveCorrecta = "010928"
    let clave

    while(clave !== claveCorrecta){
        clave = prompt("Ingresa el código de acceso")

        if(clave !== claveCorrecta){
            alert("Código incorrecto")
        }
    }

    cargar()
}
verificarAcceso()
function reiniciar(){

    let confirmar = confirm("¿Seguro que quieres borrar todo?")

    if(confirmar){

        ropa = []
        xs = []
        s = []
        m = []
        l = []
        xl = []
        xxl = []
        xxxl = []
        mes = []

        localStorage.clear()

        mostrarLista(ropa, "stock")
        mostrarLista(xs, "xs")
        mostrarLista(s, "s")
        mostrarLista(m, "m")
        mostrarLista(l, "l")
        mostrarLista(xl, "xl")
        mostrarLista(xxl, "xxl")
        mostrarLista(xxxl, "xxxl")
        mostrarLista(mes, "vendio")
    }
}