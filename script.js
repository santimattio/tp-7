class Estudiante {
    constructor(nombre, apellido, curso ,nota1, nota2, nota3){
        this.nombre = nombre
        this.apellido = apellido
        this.curso = curso
        this.nota1 = nota1
        this.nota2 = nota2
        this.nota3 = nota3

    }
    getNombre(){
        return this.nombre
    }
    getApellido(){
        return this.apellido
    }
    getCurso(){
        return this.curso
    }

    getPromedio(){
        var promedio = (this.nota1 + this.nota2 + this.nota3) / 3
        return promedio
    }
    getMejorNota(){
        if (this.nota1 > this.nota2 && this.nota1 > this.nota3){
            return this.nota1
        }

        else if (this.nota2 > this.nota1 && this.nota2 > this.nota3){
            return this.nota2
        }
    
        else{
            return this.nota3
        }
    }
    getPeorNota(){
        if (this.nota1 < this.nota2 && this.nota1 < this.nota3){
            return this.nota1
        }

        else if (this.nota2 < this.nota1 && this.nota2 < this.nota3){
            return this.nota2
        }
    
        else{
            return this.nota3
        }
    }
}

class Escuela{
    constructor(){
        this.estudiantes = []
    }
    agregarEstudiante(estudiante){
        this.estudiantes.push(estudiante)
    }

    getEstudiantes(){
        return this.estudiantes
    }
    listarPorCurso(curso){
        var lista = []
        for (var i = 0; i < this.estudiantes.length; i++){
            var estudiante = this.estudiantes[i]
            if (estudiante.getCurso() === curso){
                lista.push(estudiante)
            }
        }

        return lista
    }
    listarPorPromedio(prom){
        var lista = []
        for (var i = 0; i < this.estudiantes.length; i++){
            var estudiante = this.estudiantes[i]
            if (estudiante.getPromedio() >= prom){
                lista.push(estudiante)
            }
        }

        return lista
    }

    getMejorNota(){
        var MejorEstu = this.estudiantes[0]
        for (var i = 0; i < this.estudiantes.length; i ++){
            var estudiante = this.estudiantes[i]
            if (estudiante.getMejorNota() > MejorEstu.getMejorNota()){
                MejorEstu=estudiante
            }
        }
        return MejorEstu
    }
    


    getPeorNota(){
        var peorEstu = this.estudiantes[0]
        for (var i = 0; i < this.estudiantes.length; i++){
            var estudiante = this.estudiantes[i]
            if (estudiante.getPeorNota() < peorEstu.getPeorNota()){
                peorEstu=estudiante
            }
        }
        return peorEstu
    }
    getPromedioGeneral(){
        var suma = 0
        for (var i = 0; i < this.estudiantes.length; i++){
            var estudiante = this.estudiantes[i]
            suma += estudiante.getPromedio()
        }
        var promedioGeneral = suma/this.estudiantes.length
        return promedioGeneral
    }
    buscarPorNombre(nombre){
        for (var i = 0; i < this.estudiantes.length; i++){
            var estudiante = this.estudiantes[i]
            if (estudiante.getNombre() == nombre){
                return estudiante
            }
        }

        return "No se encuentra"
    }
}

var escuela = new Escuela()
var alumno;



function enviar(){
    
    var nombre = document.getElementById("nombre").value;
    var apellido = document.getElementById("apellido").value;
    var curso = document.getElementById("curso").value;
    var nota1 = parseInt(document.getElementById("nota1").value);
    var nota2 = parseInt(document.getElementById("nota2").value);
    var nota3 = parseInt(document.getElementById("nota3").value);
    

    var alumno = new Estudiante(nombre, apellido, curso, nota1, nota2, nota3);
    escuela.agregarEstudiante(alumno)
    listarAlumnos()
}

function listarAlumnos(){
    document.getElementById("result").innerHTML = "";
    var lista = escuela.getEstudiantes()
    for(var i = 0; i < lista.length; i++){
        t = lista[i]
        document.getElementById("result").innerHTML += "Alumno: " + t.nombre + " " + t.curso+ " " + t.nota1
        + " " + t.nota2+ " " + t.nota3;
        
    }
}


function crear(){
    document.getElementById("crear").style.display = "block"
    document.getElementById("listar").style.display = "none"
    document.getElementById("buscar").style.display = "none"

    document.getElementById("mPromedio").style.display = "none"
}

function listar(){
    document.getElementById("crear").style.display = "none"
    document.getElementById("listar").style.display = "block"

    document.getElementById("mPromedio").style.display = "none"
    document.getElementById("buscar").style.display = "none"
    /*
    var estudiantes = escuela.getEstudiantes()
    if(estudiantes.length > 0){
        document.getElementById("listar").innerHTML = ""
        for (var i = 0; i < estudiantes.length; i++){
            var estudiante = estudiantes[i]
            document.getElementById("listar").innerHTML += estudiante.getNombre() + "," + estudiante.getApellido() + "," +"curso:" + estudiante.getCurso() + "<br>"
        }
    }else{
        document.getElementById("listar").innerHTML = "no hay alumnos"
    }    
    */
}
function buscar(){
    document.getElementById("crear").style.display = "none"
    document.getElementById("listar").style.display = "none"
    document.getElementById("buscar").style.display = "block"


    document.getElementById("mPromedio").style.display = "none"
}

function curso(){
    document.getElementById("mTodo").style.display = "none"
    document.getElementById("mPromedio").style.display = "none"
    document.getElementById("mCurso").style.display = "block"

    document.getElementById("mPromedio").style.display = "none"
}

function promedio(){
    document.getElementById("mTodo").style.display = "none"
    document.getElementById("mPromedio").style.display = "block"
    document.getElementById("mCurso").style.display = "none"
}

function todo(){
    document.getElementById("mTodo").style.display = "block"
    document.getElementById("mPromedio").style.display = "none"
    document.getElementById("mCurso").style.display = "none"

    

    var estudiantes = escuela.getEstudiantes()
    if(estudiantes.length > 0){
        document.getElementById("listado2").innerHTML = ""
        for (var i = 0; i < estudiantes.length; i++){
            var estudiante = estudiantes[i]
            document.getElementById("listado2").innerHTML += estudiante.getNombre() + "," + estudiante.getApellido() + "," +"curso:" + estudiante.getCurso() + "<br>"
        }
    }else{
        document.getElementById("listado2").innerHTML = "no hay alumnos"
    }  
}

function mostrarCurso(){
    var estudiantes = escuela.listarPorCurso(document.getElementById("buscarcurso").value)
    if(estudiantes.length > 0){
        document.getElementById("listado2").innerHTML = ""
        for (var i = 0; i < estudiantes.length; i++){
            var estudiante = estudiantes[i]
            document.getElementById("listado2").innerHTML += estudiante.getNombre() + "," + estudiante.getApellido() + "," +"curso:" + estudiante.getCurso() + "<br>"
        }
    }else{
        document.getElementById("listado2").innerHTML = "no hay alumnos"
    }   
}

function buscarPorPromedio(){
    var estudiantes = escuela.listarPorPromedio(document.getElementById("busPromedio").value)
    if(estudiantes.length > 0){
        document.getElementById("listado2").innerHTML = ""
        for (var i = 0; i < estudiantes.length; i++){
            var estudiante = estudiantes[i]
            document.getElementById("listado2").innerHTML += estudiante.getNombre() + "," + estudiante.getApellido() + "," +"curso:" + estudiante.getCurso() + "<br>"
        }
    }else{
        document.getElementById("listado2").innerHTML = "no hay alumnos"
    }   
}


function mejPromedio() {
    document.getElementById("conPorNombre").style.display = "none";
    if (escuela.getEstudiantes().length == 0) {
      document.getElementById("resultado").innerHTML = "No hay alumnos cargados";
      return;
    }
  
    var mejor = escuela.getEstudiantes()[0];
    for (var i = 1; i < escuela.getEstudiantes().length; i++) {
      var alumno = escuela.getEstudiantes()[i];
      if (alumno.getPromedio() > mejor.getPromedio()) {
        mejor = alumno;
      }
    }
  
    document.getElementById("resultado").innerHTML ="Mejor promedio:<br>" + mejor.getNombre() + " " + mejor.getApellido() + "<br>Curso: " + mejor.getCurso() + "<br>Promedio: " + mejor.getPromedio();
  }
  

  function mostrarNombre() {
    document.getElementById("conPorNombre").style.display = "block";
    document.getElementById("resultado").innerHTML = "";
  }



  function porNombre() {
    
    var nombreBuscado = document.getElementById("busNombre").value;
    var alumno = escuela.buscarPorNombre(nombreBuscado);
  
    if (alumno == "No se encuentra") {
      document.getElementById("resultado").innerHTML = "No se encontró ese alumno";
    } else {
      document.getElementById("resultado").innerHTML = "Nombre: " + alumno.getNombre() + " " + alumno.getApellido() +"<br>Curso: " + alumno.getCurso() + "<br>Promedio: " + alumno.getPromedio();
    }
  }
  

  function gen() {
    document.getElementById("conPorNombre").style.display = "none";
    var lista = escuela.getEstudiantes();
    var mostrar = document.getElementById("resultado");
  
    if (lista.length == 0) {
      mostrar.innerHTML = "No hay alumnos cargados";
      return;
    }
  
    var promedio = escuela.getPromedioGeneral()
    var mejor = escuela.getMejorNota()
    var peor = escuela.getPeorNota()
  
    mostrar.innerHTML = "Promedio general: " + promedio+ "<br>" + "Mejor promedio: " + 
                      mejor.getNombre() + " " + mejor.getApellido() + " " + mejor.getPromedio() + "<br>" +
                        "Peor promedio: " + peor.getNombre() + " " + peor.getApellido() + " " + peor.getPromedio() + "";
  }
  

  