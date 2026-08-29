let siguienteId = 1;

export class Ingreso {

    public id: number;
    valor: number;

    constructor(public descripcion: string, valor: number) {
        this.id = siguienteId++;
        this.valor = valor;
    }

}