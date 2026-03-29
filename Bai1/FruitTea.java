public class FruitTea extends Drink {

    public FruitTea() {}

    public FruitTea(String id, String name, double price) {
        super(id, name, price);
    }

    // Override: cách pha chế Trà trái cây
    @Override
    public String prepare() {
        return "Lắc với đá và trái cây tươi";
    }
}
