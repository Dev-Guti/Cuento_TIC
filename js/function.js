function mostrarParte2(){

    document.getElementById('parte2').classList.remove('ocultar');
    document.getElementById('parte1').classList.add('ocultar');
    document.getElementById('btn-siguiente').classList.add('ocultar');
    document.getElementById('btn-inicio').classList.add('ocultar');
    document.getElementById('btn-final').classList.remove('ocultar');
}

function mostrarParte3(){

    document.getElementById('parte3').classList.remove('ocultar');
    document.getElementById('parte1').classList.add('ocultar');
    document.getElementById('parte2').classList.add('ocultar');
    document.getElementById('btn-inicio').classList.remove('ocultar');
    document.getElementById('btn-final').classList.add('ocultar');
    
}

function mostrarInicio(){

    document.getElementById('parte1').classList.remove('ocultar');
    document.getElementById('parte3').classList.add('ocultar');
    document.getElementById('btn-inicio').classList.add('ocultar');
    document.getElementById('btn-siguiente').classList.remove('ocultar')
    document.getElementById('btn-final').classList.add('ocultar');
}