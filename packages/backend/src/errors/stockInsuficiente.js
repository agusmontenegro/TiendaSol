export class StockInsuficiente extends Error {
    constructor() {
        super();
        this.message = "Uno o más productos no tienen stock suficiente";
    }
}